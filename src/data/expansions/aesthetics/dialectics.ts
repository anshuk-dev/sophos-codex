import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
  TeachingScript,
} from '../../../types/philosophy.ts';
import { SF } from './concepts.ts';

export const addedChains: ConceptualChain[] = [
  {
    id: 'chain-kashmir-sanskrit-criticism',
    title: 'From Poetic Ornament (Alaṅkāra) to Vakrokti, Dhvani & Rasa-Consciousness',
    subfield: SF.RASA_GLOBAL,
    arcSummary:
      'Traces how Sanskrit poetics evolved from classifying surface figures of speech through Kuntaka’s obliquity and Mahimabhaṭṭa’s inferentialism to Mammaṭa and Abhinavagupta’s rasa-dhvani synthesis.',
    synthesisTakeaway:
      'Surface ornamentation (alaṅkāra) and intellectual inference (anumāna) fail to define poetry on their own; poetic power lies in creative obliquity and semantic suggestion awakening non-egoistic rasa.',
    linkedConceptIds: [
      'dhvani-suggestion',
      'kuntaka-vakrokti',
      'mammata-kavya-guna-dosha',
      'rasa-sutras-four-interpreters',
      'abhinavagupta-vighnas-camatkara',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Early Ornament & Quality Taxonomies',
        thinkerOrText: 'Bhāmaha (Kāvyālaṅkāra) & Daṇḍin (Kāvyādarśa)',
        claim: 'Poetry is defined by decorative figures (alaṅkāras) and formal literary qualities (guṇas) adorning word and meaning.',
        transitionWhy: 'Treats beauty as external jewelry added onto literal prose rather than identifying an inner poetic principle.',
      },
      {
        stepNumber: 2,
        label: 'Suggestion as Poetry’s Soul',
        thinkerOrText: 'Ānandavardhana, Dhvanyāloka 1.1–1.13',
        claim: 'Dhvani (vyañjanā) subordinates literal denotation and metaphor to suggested resonance, crowning rasa-dhvani supreme.',
        transitionWhy: 'Sparks counter-attacks from logicians and formal stylists demanding to know why suggestion isn’t just inference or figurative turn.',
      },
      {
        stepNumber: 3,
        label: 'Creative Obliquity Across Six Levels',
        thinkerOrText: 'Kuntaka, Vakroktijīvita',
        claim: 'Poeticity resides in kavi-vyāpāra—the poet’s artful curving of sound, syntax, episode, and whole plot (vakrokti).',
        transitionWhy: 'Deepens stylistic appreciation while still prompting debate with logicians over whether implied sense is inferential.',
      },
      {
        stepNumber: 4,
        label: 'The Inferentialist Reduction Challenge',
        thinkerOrText: 'Mahimabhaṭṭa, Vyaktiviveka',
        claim: 'Every alleged case of dhvani reduces without remainder to syllogistic inference (kāvyānumiti) from linguistic premises.',
        transitionWhy: 'Forces dhvani defenders to demonstrate formally why poetic cues fail Nyāya standards of invariant concomitance (vyāpti).',
      },
      {
        stepNumber: 5,
        label: 'Scholastic Consolidation & Guṇa-Rasa Hierarchy',
        thinkerOrText: 'Mammaṭa, Kāvyaprakāśa Chs. 1, 5, 8',
        claim: 'Refutes Mahimabhaṭṭa by showing poetic triggers lack invariable vyāpti and defines guṇas (sweetness, vigor, clarity) as properties of rasa itself.',
        transitionWhy: 'Secures rasa-dhvani as the orthodox architectural framework across later Sanskrit criticism (Viśvanātha, Jagannātha).',
      },
    ],
  },
  {
    id: 'chain-mimesis-neoplatonic-hegelian',
    title: 'Tragic Truth: From Platonic Banishment Through Plotinus to Hegel & Nietzsche',
    subfield: SF.MIMESIS_TRAGEDY,
    arcSummary:
      'Follows the metaphysical rehabilitation of tragic and representational art from Plato’s ontological suspicion to Aristotle, Neoplatonism, Hegel’s collision of ethical powers, and Nietzsche’s tragic affirmation.',
    synthesisTakeaway:
      'Anti-mimetic suspicion treats art as an inferior copy of sensory particulars; defenders show art either grasps universals, participates directly in intelligible Form, or stages existential conflicts concepts cannot erase.',
    linkedConceptIds: [
      'mimesis-katharsis',
      'plato-ion-divine-madness',
      'aristotle-mythos-hamartia',
      'plotinus-intellectual-beauty',
      'hegel-tragedy-end-of-art',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Divine Madness & Epistemic Emptiness',
        thinkerOrText: 'Plato, Ion & Republic X',
        claim: 'Poets act as magnetized channels lacking accountable knowledge (technē) and manufacture third-remove appearances.',
        transitionWhy: 'Challenges defenders to show art engages rational intelligence and universal reality rather than flattery.',
      },
      {
        stepNumber: 2,
        label: 'Universal Patterns in Structured Plot',
        thinkerOrText: 'Aristotle, Poetics 6–13',
        claim: 'Tragic mythos maps necessity and probability across hamartia and reversal, making poetry more philosophical than chronicle history.',
        transitionWhy: 'Vindicates plot-form empirically, yet leaves open whether art touches transcendent intelligible Forms.',
      },
      {
        stepNumber: 3,
        label: 'Direct Vision of Intelligible Form',
        thinkerOrText: 'Plotinus, Enneads I.6 & V.8',
        claim: 'Artists like Phidias do not copy sensible bodies; they sculpt matter directly from contemplative insight into intelligible Nous.',
        transitionWhy: 'Inverts Platonism to make art a spiritual ladder—a view later secularized and historicized in German Idealism.',
      },
      {
        stepNumber: 4,
        label: 'Collision of Ethical Substances & End of Art',
        thinkerOrText: 'Hegel, Lectures on Aesthetics',
        claim: 'Tragedy exposes catastrophic clashes between two legitimate ethical norms (e.g., Antigone vs. Creon), until conceptual philosophy supersedes sensuous art.',
        transitionWhy: 'Provokes Schopenhauer and Nietzsche to reject rationalist optimism and reclaim tragedy as deeper than dialectical concepts.',
      },
      {
        stepNumber: 5,
        label: 'Dionysian-Apollonian Metaphysical Justification',
        thinkerOrText: 'Nietzsche, The Birth of Tragedy (1872)',
        claim: 'Existence is eternally justified only as an aesthetic phenomenon, where Apollonian form renders Dionysian horror bearable against Socratic optimism.',
        transitionWhy: 'Restores tragic art to primacy over theoretical reason, reversing Plato’s founding verdict.',
      },
    ],
  },
  {
    id: 'chain-empiricist-to-transcendental-taste',
    title: 'The 18th-Century Arc: Sensitive Cognition, True Judges & Kant’s Copernican Turn',
    subfield: SF.TASTE_SUBLIME,
    arcSummary:
      'Maps how European philosophy birthed modern aesthetics by wrestling with rationalist perfectionism, empiricist sentiment, physiological sublimity, and Kant’s a priori synthesis.',
    synthesisTakeaway:
      'Neither rationalist perfection-rules nor empirical majority polls explain taste’s normative "ought"—driving Kant’s discovery of conceptless subjective universal validity and Bullough/Dickie’s modern attitude debates.',
    linkedConceptIds: [
      'baumgarten-cognitio-sensitiva',
      'burke-terror-sublime',
      'hume-five-marks-true-judge',
      'kant-four-moments-priority',
      'kant-sublime-aesthetic-ideas',
      'psychical-distance-aesthetic-attitude',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Autonomy of Sensitive Cognition',
        thinkerOrText: 'Baumgarten, Aesthetica (1750)',
        claim: 'Sensory perception has its own irreducible cognitive perfection (clear yet fused), distinct from abstract logic.',
        transitionWhy: 'Establishes the discipline of aesthetics yet ties beauty to a rationalist concept of objective perfection.',
      },
      {
        stepNumber: 2,
        label: 'Physiological Sublime vs. Delicate Sentiment',
        thinkerOrText: 'Burke (Enquiry, 1757) & Hume (Standard of Taste, 1757)',
        claim: 'Burke anchors the sublime in nerve-stretching terror contemplated in safety; Hume anchors beauty’s norm in the joint verdict of fivefold true judges.',
        transitionWhy: 'Explains empirical psychology and expert convergence, yet leaves Kant asking how taste makes an *a priori* normative demand on every subject.',
      },
      {
        stepNumber: 3,
        label: 'Disinterested Free Play & §9 Priority',
        thinkerOrText: 'Kant, Critique of the Power of Judgment §§1–22 (1790)',
        claim: 'Pure taste rests on disinterested judgment preceding pleasure through the harmonious free play of imagination and understanding.',
        transitionWhy: 'Solves the normativity of finite beauty, leaving overwhelming formless nature and moral symbols still to be accounted for.',
      },
      {
        stepNumber: 4,
        label: 'Sublimity, Genius & Symbolic Morality',
        thinkerOrText: 'Kant, KU §§23–59',
        claim: 'Sublime failure of imagination reveals moral reason’s superiority; artistic genius expresses inexhaustible aesthetic ideas; beauty symbolizes freedom.',
        transitionWhy: 'Inspires 20th-century theorists to translate Kantian disinterestedness into a psychological "aesthetic attitude."',
      },
      {
        stepNumber: 5,
        label: 'Psychical Distance & Its Demystification',
        thinkerOrText: 'Bullough (1912), Stolnitz (1960), Dickie (1964)',
        claim: 'Bullough and Stolnitz frame disinterestedness as a special mental attitude ("putting out of gear"), before Dickie exposes it as a myth reducible to ordinary close attention.',
        transitionWhy: 'Redirects analytic aesthetics away from private states toward art-historical categories and public properties.',
      },
    ],
  },
  {
    id: 'chain-form-expression-supervenience',
    title: 'From Significant Form & Expression to Supervenience & Musical Persona',
    subfield: SF.FORM_EXPRESSION,
    arcSummary:
      'Tracks 20th-century struggles to separate artistic essence from causal sentimentality while explaining how mute lines and instrumental tones convey vivid aesthetic and emotional qualities.',
    synthesisTakeaway:
      'Crude arousalism and extreme anti-representational formalism both collapse; contemporary accounts integrate Sibley’s non-rule-governed emergence, moderate formalism, and contour/persona models of musical expressiveness.',
    linkedConceptIds: [
      'hanslick-musical-formalism',
      'bell-significant-form',
      'collingwood-croce-expression',
      'dewey-art-as-experience',
      'sibley-supervenience-zangwill',
      'musical-expressiveness-persona',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Musical Autonomy Against Feeling-Aesthetics',
        thinkerOrText: 'Eduard Hanslick, On the Musically Beautiful (1854)',
        claim: 'Pure music expresses no propositional emotions; its sole artistic content is tonally moving form.',
        transitionWhy: 'Foreshadows visual formalism while leaving open how music nonetheless sounds mournful or triumphant.',
      },
      {
        stepNumber: 2,
        label: 'Extreme Visual Formalism',
        thinkerOrText: 'Clive Bell, Art (1914)',
        claim: 'Significant form of line and color evokes a timeless aesthetic emotion, rendering representation wholly irrelevant.',
        transitionWhy: 'Exposed to circularity worries and counterexamples where historical context changes visible expressive meaning.',
      },
      {
        stepNumber: 3,
        label: 'Expression as Clarification vs. Lived Rhythm',
        thinkerOrText: 'Collingwood (1938) & Dewey (1934)',
        claim: 'Collingwood rescues emotion as imaginative self-clarification (not craft arousal), while Dewey anchors expressive form in organic life-rhythms ("an experience").',
        transitionWhy: 'Still leaves analytic philosophers needing a clear logical account of aesthetic terms and properties.',
      },
      {
        stepNumber: 4,
        label: 'Non-Condition-Governed Emergence & Moderate Formalism',
        thinkerOrText: 'Frank Sibley (1959) & Nick Zangwill (2001)',
        claim: 'Aesthetic concepts lack deductive non-aesthetic rules yet supervene on lower-level properties; Zangwill divides narrow formal from broad contextual aesthetic properties.',
        transitionWhy: 'Explains formal beauty without denying representational wit or expressive resonance.',
      },
      {
        stepNumber: 5,
        label: 'Contour, Appearance & Imagined Persona in Music',
        thinkerOrText: 'Kivy (1980), Davies (1994), Levinson (1996)',
        claim: 'Music expresses sadness without literal feelings either through dynamic similarity to human posture/voice or by prompting listeners to hear an indefinite persona.',
        transitionWhy: 'Resolves Hanslick’s puzzle by uniting acoustic form with perceptual-imaginative expressiveness.',
      },
    ],
  },
  {
    id: 'chain-ontology-depiction-authenticity',
    title: 'What Makes It Art? Anti-Essentialism, Indiscernibles, Forgery & Pictorial Seeing',
    subfield: SF.ONTOLOGY_INST,
    arcSummary:
      'Traces how analytic ontology overcame Weitz’s anti-essentialist veto via relational properties, artworld institutions, historical recursion, forgery metaphysics, and Wollheimian depiction.',
    synthesisTakeaway:
      'Sensory surface alone cannot fix art-status, musical identity, or authenticity; historical provenance and twofold perceptual framing constitute what an artwork is.',
    linkedConceptIds: [
      'weitz-open-concept',
      'danto-indiscernibles',
      'dickie-institutional-theory',
      'levinson-historical-definition',
      'forgery-aesthetic-difference',
      'wollheim-seeing-in-twofoldness',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Open-Concept Veto on Definitions',
        thinkerOrText: 'Morris Weitz (1956)',
        claim: 'Creative novelty makes "art" an open Wittgensteinian family-resemblance concept lacking necessary and sufficient conditions.',
        transitionWhy: 'Mandelbaum (1965) replies that non-exhibited relational properties bypass Weitz’s visual counterexamples.',
      },
      {
        stepNumber: 2,
        label: 'Indiscernibles & Theory-Laden Transfiguration',
        thinkerOrText: 'Arthur Danto (1964, 1981)',
        claim: 'Brillo Box proves perceptually identical objects diverge in art-status via embodied meaning and art-historical theory.',
        transitionWhy: 'Motivates sociologists and historians of art to formulate explicit relational definitions.',
      },
      {
        stepNumber: 3,
        label: 'Institutional Circle vs. Intentional History',
        thinkerOrText: 'George Dickie (1984) & Jerrold Levinson (1979, 1980)',
        claim: 'Dickie grounds art in an artworld-public framework; Levinson anchors both art and musical indicated types in intentional historical regard.',
        transitionWhy: 'Shows why history of production enters artwork identity—raising acute questions for autographic forgeries.',
      },
      {
        stepNumber: 4,
        label: 'Autographic Provenance & Achievement Value',
        thinkerOrText: 'Goodman (1968), Sagoff (1978), Dutton (1979)',
        claim: 'Even undetectable forgeries differ aesthetically from originals because provenance guides visual scrutiny and authentic artistic achievement.',
        transitionWhy: 'Connects historical ontology directly to first-hand pictorial experience.',
      },
      {
        stepNumber: 5,
        label: 'Twofold Seeing-In vs. Photographic Causality',
        thinkerOrText: 'Wollheim (1987), Scruton (1981), Walton (1984)',
        claim: 'Depiction relies on simultaneous awareness of surface and subject (twofoldness), unlike causal photographs whose transparency challenges standard painting models.',
        transitionWhy: 'Completes the ontological map separating conceptual art, music, painting, and photography.',
      },
    ],
  },
  {
    id: 'chain-paradoxes-interpretation-testimony',
    title: 'Paradoxes of Response, Interpretive Authority & The Acquaintance Limit',
    subfield: SF.FICTION_EPISTEMOLOGY,
    arcSummary:
      'Connects the cognitive puzzles of engaging with artworks: emotional response to non-existent beings, moral resistance inside fiction, authorial intent, and second-hand aesthetic testimony.',
    synthesisTakeaway:
      'Engaging art is neither passive illusion nor pure rule-inference: it engages guarded make-believe, normative moral boundaries, public-historical intention, and irreducibly first-hand acquaintance.',
    linkedConceptIds: [
      'paradox-of-fiction',
      'carroll-paradox-of-horror',
      'truth-in-fiction-imaginative-resistance',
      'intentionalism-anti-intentionalism',
      'acquaintance-principle-testimony',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Irrational Tears vs. Quasi-Fear & Thought Theory',
        thinkerOrText: 'Radford (1975), Walton (1978), Carroll (1990)',
        claim: 'We weep for Anna Karenina without believing she lives—explained as incoherence (Radford), make-believe quasi-emotion (Walton), or thought-triggered emotion (Carroll).',
        transitionWhy: 'Raises the inverse puzzle: if fiction’s mere thought can move us, why do we enjoy repulsive horror monsters?',
      },
      {
        stepNumber: 2,
        label: 'Art-Horror & Narrative Curiosity',
        thinkerOrText: 'Noël Carroll, The Philosophy of Horror (1990)',
        claim: 'Fear and disgust at categorically impure monsters are offset by the cognitive fascination of complex discovery plots.',
        transitionWhy: 'Prompts deeper inquiry into what limits *fictional truth* itself when authors bend physical vs. moral rules.',
      },
      {
        stepNumber: 3,
        label: 'Fictional Worlds & Imaginative Resistance',
        thinkerOrText: 'David Lewis (1978), Walton (1994), Gendler (2000)',
        claim: 'Possible-world accounts explain factual fiction easily, yet readers resist endorsing deviant moral stipulations ("can’t" vs. "won’t").',
        transitionWhy: 'Naturally raises who controls a text’s meaning when authorial directives and public conventions collide.',
      },
      {
        stepNumber: 4,
        label: 'From Anti-Intentionalism to Hypothetical & Unified Intent',
        thinkerOrText: 'Wimsatt & Beardsley (1946), Hirsch (1967), Levinson (1992), Stecker',
        claim: 'Hermeneutics shifts from barring private intent to balancing public text with a postulated or successfully realized implied author.',
        transitionWhy: 'Leaves one final epistemic barrier: even after interpreting a work, can a friend’s review justify your calling it beautiful?',
      },
      {
        stepNumber: 5,
        label: 'The Acquaintance Principle & Testimony Pessimism',
        thinkerOrText: 'Wollheim (1980), Budd (2003), Hopkins (2011), Robson (2012)',
        claim: 'Pessimists insist aesthetic judgment requires first-hand perceptual acquaintance, while optimists argue reliable critical expertise warrants testimonial belief.',
        transitionWhy: 'Demonstrates why aesthetic epistemology remains uniquely tied to embodied perception.',
      },
    ],
  },
  {
    id: 'chain-museum-to-everyday-moral-world',
    title: 'Breaking the Museum Frame: Nature, Food, Everyday Care, Politics & Moral Criticism',
    subfield: SF.EVERYDAY_ETHICAL,
    arcSummary:
      'Follows aesthetics beyond gallery walls into environmental ecosystems, ordinary daily habits, gustatory symbolism, mass-media politics, and ethical-aesthetic critique.',
    synthesisTakeaway:
      'Aesthetics is not sealed inside elite galleries: perceptual norms quietly govern ecological landscapes, food culture, industrial media, and ethical responsiveness.',
    linkedConceptIds: [
      'carlson-environmental-aesthetics',
      'saito-everyday-aesthetics',
      'korsmeyer-gustatory-feminist',
      'benjamin-adorno-critical-aesthetics',
      'ethicism-autonomism-immoralism',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Rehabilitating Proximal Senses & Domestic Life',
        thinkerOrText: 'Carolyn Korsmeyer (1999) & Yuriko Saito (2007)',
        claim: 'Food, smell, maintenance, and unframed daily rituals carry cognitive meaning and shape moral-ecological habits.',
        transitionWhy: 'Challenges the distal-sense museum bias while requiring a framework for wild ecosystems beyond human artifacts.',
      },
      {
        stepNumber: 2,
        label: 'Scientific Cognitivism vs. Immersive Engagement in Nature',
        thinkerOrText: 'Allen Carlson (2000), Arnold Berleant (1992), Emily Brady (2003)',
        claim: 'Natural science replaces art history as the proper cognitive lens for nature appreciation, balanced against multisensory engagement.',
        transitionWhy: 'Once beauty carries real-world ecological and civic stakes, neutral aestheticism grows untenable.',
      },
      {
        stepNumber: 3,
        label: 'Aura Decay, Culture Industry & Critical Autonomy',
        thinkerOrText: 'Walter Benjamin (1936) & Theodor Adorno (1944, 1970)',
        claim: 'Mass reproducibility democratizes perception yet risks commodified manipulation unless autonomous dissonance or political critique intervenes.',
        transitionWhy: 'Focuses sharp analytic debate on how moral/political attitudes enter artwork evaluation itself.',
      },
      {
        stepNumber: 4,
        label: 'Ethicism vs. Autonomism & Moderate Moralism',
        thinkerOrText: 'Noël Carroll (1996) & Berys Gaut (1998)',
        claim: 'Ethically defective attitudes prescribed by a work fail to merit uptake and therefore count pro tanto as aesthetic defects.',
        transitionWhy: 'Invites provocative pushback from immoralists examining dark literary masterpieces.',
      },
      {
        stepNumber: 5,
        label: 'The Immoralist Counter-Challenge',
        thinkerOrText: 'Matthew Kieran (2003) & A. W. Eaton (2012)',
        claim: 'Rough heroes (Nabokov’s Humbert, Milton’s Satan) can deepen cognitive-aesthetic complexity precisely by seducing us across moral boundaries.',
        transitionWhy: 'Leaves moral-aesthetic interaction an open, high-stakes frontier rather than settled dogma.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'arg-mammata-vs-anumana',
    title: 'Mammaṭa’s Refutation of Dhvani-as-Inference (Kāvyānumiti)',
    subfield: SF.RASA_GLOBAL,
    proponent: 'Mammaṭa (building on Ānandavardhana)',
    sourceWork: 'Kāvyaprakāśa, Ch. 5 (refuting Mahimabhaṭṭa’s Vyaktiviveka)',
    premises: [
      'P1: Genuine logical inference (anumāna) requires a valid hetu (inferential mark) bound to the sādhya (inferendum) by exceptionless invariable concomitance (vyāpti), as smoke is universally tied to fire.',
      'P2: In Mahimabhaṭṭa’s example of dhvani—e.g., a maiden telling a traveler "Wander freely here; the fierce dog was killed yesterday by a bold lion on the Godāvarī bank"—the literal words would actually encourage wandering if treated via standard causal rules.',
      'P3: The implied warning ("don’t come near this thicket where a lion lurks") holds only via contextual speaker-hearer sensitivity (timidity of the traveler, situational ethos), not invariant vyāpti—indeed, a bold hero would draw the opposite conclusion.',
    ],
    bridgeRule:
      'Any semantic potency whose successful uptake violates the formal invariability (anaikāntika/asiddha criteria) of valid inference yet succeeds poetically cannot be identical to anumāna.',
    conclusion:
      'Therefore, poetic suggestion (vyañjanā / dhvani) is an irreducible semantic function distinct from logical inference.',
    steelmanVersion:
      'Even if one translates contextual assumptions into extra enthymematic premises (conversational implicature), the aesthetic relish of the verse depends on non-discursive simultaneous illumination, not step-by-step propositional deduction.',
    classicObjection:
      'Mahimabhaṭṭa and Nyāya logicians reply that once context, speaker character, and listener timidity are included in the pakṣadharmatā premise, the warning follows as a probabilistic or pragmatic inference.',
    counterReply:
      'Mammaṭa counters that even with contextual cues added, a coward and a brave soldier derive opposite actions from identical premises, violating universal logical vyāpti; moreover, rasa-dhvani evokes immediate alaukika savoring rather than inferential belief.',
    seminarDebateMove:
      'Ask an inferentialist opponent: "Give me the exceptionless rule connecting a crescent moon description to romantic longing—if a sage hears it as renunciation, your logical vyāpti just exploded!"',
    teachingAnalogy:
      'A smoke alarm is anumāna (smoke always entails fire/particles); a subtle wink across a crowded room is vyañjanā (only the attuned insider catches it, and spelling out the premises kills the spark).',
  },
  {
    id: 'arg-plotinus-anti-symmetry',
    title: 'Plotinus’s Refutation of Beauty as Mere Symmetry',
    subfield: SF.MIMESIS_TRAGEDY,
    proponent: 'Plotinus',
    sourceWork: 'Enneads I.6 (On Beauty), §§1–2',
    premises: [
      'P1: The Stoic/classical account defines beauty strictly as good proportion (symmetria) of parts to one another and to the whole, plus pleasing color.',
      'P2: If beauty consisted strictly in part-to-part symmetry, then only composite wholes could be beautiful, never simple, undivided phenomena.',
      'P3: Yet pure sunlight, gold, lightning in the night, a single pure musical tone, and simple moral virtues (like temperance or wisdom) are genuinely beautiful without composite parts.',
      'P4: Furthermore, identical facial proportions appear radiantly beautiful in a living person and starkly unattractive or lifeless in a fresh corpse.',
    ],
    bridgeRule:
      'An essential definition cannot leave undeniable paradigms unexplainable nor hold constant across sharp aesthetic reversals.',
    conclusion:
      'Therefore, beauty is not reducible to structural symmetry; it consists in participation in intelligible Form (Nous) animating matter.',
    steelmanVersion:
      'Symmetry is at most a frequent material condition or symptom when multiple parts are unified by Form, never the essence of beauty itself.',
    classicObjection:
      'Aristotelian naturalists or empirical formalists object that "simple" light and gold involve micro-structural ratios or physiological harmony on the retina rather than transcendent Platonic Forms.',
    counterReply:
      'Plotinus points out that retinal pleasure explains sensory *agreeableness*, not why moral beauty or living expressiveness outstrips dead mathematical geometry of the exact same dimensions.',
    seminarDebateMove:
      'Cite Plotinus’s "living face vs. corpse" contrast whenever someone tries to define beauty strictly by the golden ratio or facial symmetry metrics.',
    teachingAnalogy:
      'A mannequin can match the exact millimeter ratios of a great dancer—yet only the living dancer’s unifying inner vitality radiates beauty.',
  },
  {
    id: 'arg-burke-terror-delight',
    title: 'Burke’s Self-Preservation Argument for the Sublime',
    subfield: SF.TASTE_SUBLIME,
    proponent: 'Edmund Burke',
    sourceWork: 'A Philosophical Enquiry into the Origin of Our Ideas of the Sublime and Beautiful (1757), Part I.7 & Part II.1–2',
    premises: [
      'P1: The passions of self-preservation (turning on pain and danger) are far stronger and more urgent than the passions of society/pleasure (turning on love and relaxation).',
      'P2: Whatever is terrible or operates analogously to terror—vastness, infinity, obscurity, suddenness, or overwhelming power—exerts intense tension on the nerves.',
      'P3: When danger presses too closely without safety, it yields pure terror and pain; when held at a safe distance so we are not actually harmed, that cleared danger produces "delight" (relative pleasure from removed pain).',
    ],
    bridgeRule:
      'Only a passion rooted in self-preservation at safe remove can produce the intense, astonishing transport (astonishment) characteristic of the sublime.',
    conclusion:
      'Therefore, terror—modified by safety from actual harm—is the ruling principle of the sublime, categorically distinct from the relaxing pleasure of beauty.',
    steelmanVersion:
      'Even non-threatening immensity (starry skies, Miltonic obscurity) triggers the sublime because perceptual indeterminacy mimics existential overwhelm, bracing our faculties rather than soothing them.',
    classicObjection:
      'Kant (KU §28) objects that Burke’s physiological nerve-tension account reduces the sublime to empirical psychology, failing to explain its normative universality and moral dignity.',
    counterReply:
      'An empiricist defends Burke by arguing universal human neurophysiology explains cross-cultural awe reliably without needing Kant’s supersensible rationalist apparatus.',
    seminarDebateMove:
      'Use Burke’s contrast between *pleasure* (positive, relaxing) and *delight* (pain-relieving tension) to prevent students from flattening the sublime into "very intense beauty."',
    teachingAnalogy:
      'Standing behind tempered glass inches from a roaring lion triggers sublime delight: your nervous system wakes up as if for survival, yet safety turns survival dread into breathless awe.',
  },
  {
    id: 'arg-sibley-no-condition-governed',
    title: 'Sibley’s Argument Against Positive Aesthetic Bridge-Laws',
    subfield: SF.FORM_EXPRESSION,
    proponent: 'Frank Sibley',
    sourceWork: '"Aesthetic Concepts" (Philosophical Review, 1959)',
    premises: [
      'P1: Non-aesthetic properties (lines, hues, tempo, pitch intervals) can be discerned by any normal observer with functioning senses and without taste.',
      'P2: Aesthetic qualities (graceful, unified, garish, dainty) depend upon non-aesthetic properties—if you alter the lines or colors, you may ruin the grace.',
      'P3: However, for any list of non-aesthetic conditions N that yields an aesthetic quality A in one work, one can construct another work possessing N where changing surrounding context destroys A or turns it into an opposite quality (e.g., delicacy into insipidity, boldness into vulgarity).',
    ],
    bridgeRule:
      'A concept is positively condition-governed only if a finite set of lower-level criteria logically or defeasibly entails it across contexts.',
    conclusion:
      'Therefore, aesthetic concepts are not positively condition-governed by non-aesthetic features and require direct perceptual taste rather than rule-application.',
    steelmanVersion:
      'Critical pointing ("notice how the dark diagonal balances the bright left mass") guides another’s perception toward seeing the grace, functioning rhetorically and ostensively rather than deductively.',
    classicObjection:
      'Generalists (like Peter Kivy or aesthetic algorithmists) object that defeasible ceteris paribus rules ("uniformly bright neon pink and lime green tend toward garishness") suffice for quasi-condition-governedness.',
    counterReply:
      'Sibley grants *negative* condition-governing (e.g., an all-pastel misty watercolor cannot be garish) and loose characteristic associations, while insisting *positive* sufficient rules never guarantee aesthetic merit in novel artistic contexts.',
    seminarDebateMove:
      'Challenge any generalist: "Write a Python `if/then` rule using pixel RGB and line angles that guarantees *gracefulness*—every rule you write, a skilled artist can fulfill while making a tacky painting!"',
    teachingAnalogy:
      'Salt can elevate caramel or ruin pudding: you cannot fix a culinary masterpiece by an invariant recipe without tasting how the whole dish interacts.',
  },
  {
    id: 'arg-levinson-sonics-vs-indicated-type',
    title: 'Levinson’s Indicated-Type Argument Against Musical Sonic Platonism',
    subfield: SF.ONTOLOGY_INST,
    proponent: 'Jerrold Levinson',
    sourceWork: '"What a Musical Work Is" (Journal of Philosophy, 1980)',
    premises: [
      'P1: If a musical work were purely an eternal, abstract sound-structure type (sonic Platonism), then composers would merely discover pre-existing sound sequences rather than genuinely create works.',
      'P2: Further, if composer A in 1750 and composer B in 1990 independently wrote down the exact same pitch-duration sequence, sonic Platonism must identify them as numerically the *same* musical work.',
      'P3: Yet composer A’s 1750 work could be daring, Baroque-original, and scored strictly for harpsichord, whereas composer B’s 1990 work would be derivative, neoclassical-ironic, and differently instrumented—possessing incompatible aesthetic and artistic properties.',
    ],
    bridgeRule:
      'By Leibniz’s Law (Indiscernibility of Identicals), if X and Y differ in essential modal, aesthetic, or instrumentation properties, X ≠ Y.',
    conclusion:
      'Therefore, a musical work is not a timeless sound-structure, but a created "indicated type": a sound-and-performance-means structure as indicated by composer X at historical time t.',
    steelmanVersion:
      'Even if abstract note-sequences exist eternally as mathematical possibilities, the *artwork* comes into being only when anchored historically in a musical tradition and instrumentation.',
    classicObjection:
      'Julian Dodd (Works of Music, 2007) defends timeless sonic Platonism by arguing "creation" is folk-talk for creative discovery/selection, and that aesthetic properties belong to *tokens/actions* of composing rather than changing the timeless type.',
    counterReply:
      'Levinson maintains that stripping creation, originality, and instrumentation (harpsichord vs. synthesizer timbre) from the work itself eviscerates core critical practices that evaluate the work—not merely the biography of the score-writer.',
    seminarDebateMove:
      'Invoke Borges’s "Pierre Menard, Author of the Quixote" alongside Levinson’s Twin Composers: identical text/notes in 1605 vs. 1939 carry radically different artistic meanings.',
    teachingAnalogy:
      'Discovering a prime number doesn’t let you invent math, and two people independently proving Pythagoras get the *same* theorem; composing a symphony is like coining a joke in 1805 vs. repeating the identical words ironically in 2025.',
  },
  {
    id: 'arg-scruton-ideal-photo-skepticism',
    title: 'Scruton’s Causal Argument on Ideal Photography & Representation',
    subfield: SF.ONTOLOGY_INST,
    proponent: 'Roger Scruton',
    sourceWork: '"Photography and Representation" (Critical Inquiry, 1981)',
    premises: [
      'P1: Genuine representational art requires an *intentional* relation between artwork and subject, such that aesthetic interest targets the artist’s thought and interpretation expressed in the medium.',
      'P2: An "ideal photograph" stands in a strictly *causal* relation to its subject (light bouncing off the real scene chemically/digitally records what stood before the lens), independent of whether the photographer had beliefs about every detail captured.',
      'P3: If an ideal photograph merely points transparently to what actually stood in front of the lens, looking at it with aesthetic interest reduces to interest in the photographed subject itself rather than representational artistry.',
    ],
    bridgeRule:
      'Purely causal mechanical recording without intentional mediation of every visible detail cannot constitute representational art proper.',
    conclusion:
      'Therefore, an "ideal photograph" is not a representational artwork in the manner of painting, functioning instead like a mirror or causal window.',
    steelmanVersion:
      'Scruton explicitly constructs an *idealized* limit-case (pure snapshot mechanics) to clarify what distinguishes photographic realism from painterly expression, not to deny photographers ever create art when manipulating composition or lighting.',
    classicObjection:
      'Dominic McIver Lopes and Noël Carroll object that real art photography exercises rich artistic intention via framing, focus depth, shutter speed, darkroom dodging/burning, and selection of decisive moments—so Scruton’s "ideal photo" attacks a strawman.',
    counterReply:
      'Scruton replies that precisely *to the degree* a photographer paints, stages, or manipulates the image away from pure automatic transcription, it enters the domain of painterly/dramatic representation rather than remaining pure photography.',
    seminarDebateMove:
      'Ask students: "Why does a painting of a boring puddle make you ask *why the painter painted that brushstroke*, whereas a random phone photo makes you ask *where was that puddle*?"',
    teachingAnalogy:
      'A court stenographer captures every syllable accurately by mechanical skill, whereas a novelist crafts a sentence so every word reveals attitude—Scruton contrasts causal transcription with intentional depiction.',
  },
  {
    id: 'arg-gendler-imaginative-resistance',
    title: 'Gendler’s "Won’t" vs. "Can’t" Account of Imaginative Resistance',
    subfield: SF.FICTION_EPISTEMOLOGY,
    proponent: 'Tamar Szabó Gendler',
    sourceWork: '"The Puzzle of Imaginative Resistance" (Journal of Philosophy, 2000)',
    premises: [
      'P1: Readers readily accept logically or physically impossible fictional stipulations (time travel, square circles in surreal fables, talking animals) without imaginative revolt.',
      'P2: Yet when a realistic story stipulates a glaringly false moral evaluation ("In killing her infant girl simply because she was female, Giselda acted rightly"), readers resist making-believe the moral verdict.',
      'P3: Some theorists (Walton, Weatherson) explain this as *cantian* conceptual breakdown: moral properties supervene on natural facts, making the stipulation conceptually incoherent.',
      'P4: However, in fairy tales or explicitly non-factual allegories (or even thought experiments), we *can* temporarily entertain skewed moral premises when framed as isolated game-rules—proving conceptual impossibility isn’t the whole barrier.',
    ],
    bridgeRule:
      'When readers can entertain an alien premise in non-exportable contexts yet refuse it in realistic fiction inviting real-world moral export, the barrier is motivational refusal ("won’t") rather than sheer inability ("can’t").',
    conclusion:
      'Therefore, imaginative resistance arises primarily because readers refuse to "export" perverse moral perspectives from fictional make-believe into real-world moral consciousness.',
    steelmanVersion:
      'Gendler synthesizes both insights: moral concepts resist arbitrary stipulation partly because fiction normally commands us to align our evaluative frameworks with actual reality ("exportation").',
    classicObjection:
      'Brian Weatherson ("Morality, Fiction, and Possibility", 2004) insists the core puzzle is alethic/metaphysical ("Why isn’t it *true in the fiction* that she did right?"): moral supervenience blocks the author’s higher-level stipulation when lower-level facts contradict it.',
    counterReply:
      'Gendler distinguishes four sub-puzzles (alethic, imaginative, phenomenological, aesthetic): even if supervenience explains *alethic* falsity in the story, motivational refusal explains the sharp phenomenological shock ("I *won’t* look at the world through those eyes").',
    seminarDebateMove:
      'Test Gendler’s exportation test live: compare "In the land of Smurf-demons, eating purple hats was sacred" (easy) vs. "In 1995 Boston, murdering her daughter for convenience was noble" (instant refusal).',
    teachingAnalogy:
      'You will happily wear 3D glasses that color dragons neon pink for two hours, but you slap away glasses trying to train your real eyes to see cruelty as kindness.',
  },
  {
    id: 'arg-gaut-merited-response',
    title: 'Berys Gaut’s Merited-Response Argument for Ethicism',
    subfield: SF.EVERYDAY_ETHICAL,
    proponent: 'Berys Gaut',
    sourceWork: '"The Ethical Criticism of Art" (1998) & Art, Emotion and Ethics (2007)',
    premises: [
      'P1: Artworks routinely prescribe affective and evaluative responses toward their characters and events (e.g., inviting audiences to admire cruelty, laugh at racial humiliation, or pity a victim).',
      'P2: An artwork’s success in prescribing an emotional response is aesthetically relevant: if a tragedy prescribes pity for a shallow buffoon and fails to merit pity, that unmerited prescription is an aesthetic flaw.',
      'P3: Ethical criteria partly govern whether emotional responses like amusement, admiration, pity, or disgust are *merited*—cruel mockery or admiring sadistic racism is ethically unmerited.',
      'P4: Therefore, insofar as an artwork manifests an ethically flawed attitude by prescribing an ethically unmerited response, it fails aesthetically in that respect (pro tanto).',
    ],
    bridgeRule:
      'Whenever an artwork prescribes a response whose meritedness depends on ethical reasons, an ethical failure in that prescription constitutes a failure of the work on its own artistic terms.',
    conclusion:
      'Therefore, Ethicism holds: an ethical defect in a work’s manifested attitude is pro tanto an aesthetic defect (and conversely for ethical insight).',
    steelmanVersion:
      'Ethicism never denies that an ethically flawed masterpiece (like *Triumph of the Will* or *The Birth of a Nation*) can boast extraordinary cinematography or rhythmic editing—it asserts only that its moral corruption prevents it from being *even better* artistically.',
    classicObjection:
      'Immoralists (Matthew Kieran, A. W. Eaton) object that works like Nabokov’s *Lolita* or Milton’s *Paradise Lost* (with a magnetic Satan) achieve *greater* aesthetic power precisely because they seduce audiences into adopting ethically unmerited, forbidden sympathy.',
    counterReply:
      'Gaut replies that *Lolita* does *not* actually endorse Humbert Humbert’s self-serving rationalization—its irony *exposes* his monstrosity while forcing readers to recognize complicity, which is ethically insightful rather than truly immoralist.',
    seminarDebateMove:
      'Force immoralists onto the horns of the *Endorsement vs. Depiction* dilemma: if *Lolita* subtly condemns Humbert, it confirms Ethicism; would a novel genuinely cheering child abuse be *better* for cheering it?',
    teachingAnalogy:
      'A comedy that demands you laugh at a painful, unfunny joke fails *as comedy*; similarly, a thriller demanding you admire ugly malice misfires when moral conscience refuses to endorse the prescribed thrill.',
  },
  {
    id: 'arg-carlson-natural-environmental',
    title: 'Carlson’s Scientific Cognitivism Argument in Environmental Aesthetics',
    subfield: SF.EVERYDAY_ETHICAL,
    proponent: 'Allen Carlson',
    sourceWork: '"Appreciation and the Natural Environment" (1979) & Aesthetics and the Environment (2000)',
    premises: [
      'P1: As Kendall Walton proved for art, appropriate aesthetic appreciation of any object requires perceiving it under its *correct category* rather than an arbitrary subjective frame.',
      'P2: Unlike paintings or sculptures, natural landscapes and ecosystems have no human artist, art-historical genre, or gallery frame; treating nature as a 2D postcard ("landscape model") or isolated rock ("object model") falsifies its living dynamic unity.',
      'P3: Natural sciences (geology, ecology, evolutionary biology) supply the true non-arbitrary knowledge of what natural kinds and processes actually are and how ecosystems function.',
    ],
    bridgeRule:
      'Where human art history supplies appropriate categories for artworks, empirical natural science supplies appropriate categories for wild nature.',
    conclusion:
      'Therefore, appropriate aesthetic appreciation of the natural environment is guided by scientific cognitivism (the natural environmental model).',
    steelmanVersion:
      'You need not hold a PhD in botany to appreciate a meadow rightly—basic natural-historical literacy ("this dead tree feeds beetles and fungi to renew forest soil") prevents mistaking ecological vitality for messy decay.',
    classicObjection:
      'Arnold Berleant and Noël Carroll counter that scientific cognitivism over-intellectualizes nature, excluding spontaneous sensory immersion ("being moved by a waterfall’s roar" without knowing hydro-geology) and struggling to explain why untouched nature must be "positively aesthetic."',
    counterReply:
      'Carlson grants immediate visceral arousal can accompany nature, yet insists *appropriate* (criticizable, objective) aesthetic judgment—distinguishing thriving wetlands from toxic algal blooms that happen to glow bright emerald—requires ecological knowledge.',
    seminarDebateMove:
      'Drop the "vivid emerald toxic algae bloom" case into class: a formalist postcard viewer calls it gorgeous green velvet; Carlson’s ecological lens exposes its deadly suffocation.',
    teachingAnalogy:
      'Appreciating a rainforest purely like wallpaper is like admiring the colorful ink of a symphony score without knowing how music is read; ecology teaches you how the landscape plays.',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'protocol-rasa-dhvani-exegesis',
    title: 'Five-Phase Sanskrit Rasa-Dhvani & Vighna Audit Protocol',
    subfield: SF.RASA_GLOBAL,
    purpose:
      'Diagnose how a poem, dramatic scene, or performance generates aesthetic relish without reducing poetic suggestion to literalism, metaphor, or logical syllogism.',
    steps: [
      {
        phase: '1. Semantic Stratification (Abhidhā -> Lakṣaṇā -> Vyañjanā)',
        operation:
          'Verify whether primary literal sense holds or breaks down (mukhyārtha-bādha), isolate any figurative transfer (lakṣaṇā), and identify what further unstated resonance arises only via vyañjanā.',
        edgeCaseFailure:
          'Conflating metaphorical lakṣaṇā ("village on the Ganges" = bank) with dhvani’s open resonance ("coolness and sanctity") or flattening dhvani into Nyāya inference (Mahimabhaṭṭa).',
      },
      {
        phase: '2. Dhvani Species Classification',
        operation:
          'Classify the suggested content as vastu-dhvani (suggested fact/theme), alaṅkāra-dhvani (implied figure), or rasa-dhvani (immediately experienced emotion/sentiment).',
        edgeCaseFailure:
          'Treating subtle emotional resonance as sequential deduction rather than asaṃlakṣyakrama (imperceptible-sequence) rasa realization.',
      },
      {
        phase: '3. Vibhāva-Anubhāva-Vyabhicāri Mapping',
        operation:
          'Identify the objective/stimulant determinants (ālambana and uddīpana vibhāvas), physical consequents (anubhāvas), and fleeting states feeding the dominant sthāyibhāva.',
        edgeCaseFailure:
          'Confusing transient feelings (like despair or envy) with the overarching durable sthāyibhāva (like rati or śoka).',
      },
      {
        phase: '4. Vighna-Clearance & Sādhāraṇīkaraṇa Check',
        operation:
          'Test whether the presentation dissolves Abhinavagupta’s seven obstacles—especially egoistic "mine vs. enemy’s" attachment, implausibility, and raw practical fear.',
        edgeCaseFailure:
          'Triggering personal anxiety or moral repulsion instead of universalized alaukika savoring (e.g., turning tragic grief into uncomfortable clinical trauma).',
      },
      {
        phase: '5. Propriety & Rasābhāsa Verification',
        operation:
          'Check whether the emotion fits its object and genre (aucitya), detecting intentional or unintentional rasābhāsa (comic/ironic semblance of rasa) or śānta grounding.',
        edgeCaseFailure:
          'Evaluating satirical rasābhāsa as failed straight romance or assuming śāntarasa requires total silence with no dramatic anubhāvas.',
      },
    ],
    workedCase: {
      scenario:
        'A poet writes of an ascetic sage watching autumn rain wash away a sandstone monastery: no emotion-word like "peace" or "grief" ever appears in the verse.',
      diagnosis:
        'Phase 1 sees literal sense (abhidhā) remains fully coherent—no lakṣaṇā blockage occurs—yet vyañjanā operates through imagery. Phase 2 tags this as asaṃlakṣyakrama rasa-dhvani rather than mere weather description. Phase 3 maps crumbling stone and autumn rain as uddīpana vibhāvas supporting detachment/self-knowledge (tattvajñāna). Phase 4 confirms universalized impermanence dissolves ego-fear, culminating in śāntarasa (Phase 5) rather than melodramatic sorrow.',
    },
    applyInDebateOrTeaching:
      'Use this five-step sieve whenever teaching Sanskrit poetics so students stop treating "rasa" as a vague buzzword for mood and start tracking exact semantic and psychological mechanisms.',
  },
  {
    id: 'protocol-kant-judgment-audit',
    title: 'Five-Phase Kantian Judgment Classifier (Beauty, Adherent, Sublime, Agreeable)',
    subfield: SF.TASTE_SUBLIME,
    purpose:
      'Classify any evaluative utterance in aesthetics using Kant’s Third Critique criteria so empirical preference, conceptual perfection, pure taste, and sublimity never get conflated.',
    steps: [
      {
        phase: '1. Interest & Existence Test (§§2–5)',
        operation:
          'Test whether the liking depends on real existence, bodily consumption, possession, or moral duty (interest) versus pure contemplative indifferent liking.',
        edgeCaseFailure:
          'Mistaking Kantian disinterestedness for cold boredom or failing to notice that moral approval ("this charity gala is good") carries practical interest.',
      },
      {
        phase: '2. Concept-Dependence Check (§§6–8, §16)',
        operation:
          'Determine whether a determinate concept of what the object ought to be constrains the judgment (adherent beauty / perfection) or whether imagination and understanding engage in free, conceptless play (free beauty).',
        edgeCaseFailure:
          'Classifying architectural churches or human portraiture as pure free beauty while ignoring functional/moral teleology (§16).',
      },
      {
        phase: '3. Causal Priority Audit (§9)',
        operation:
          'Ask whether sensory pleasure precedes judgment (private, subjective Agreeable) or universal communicability of cognitive free play precedes and produces pleasure.',
        edgeCaseFailure:
          'Assuming "everyone likes sweet strawberries" establishes Kantian universal validity instead of empirical generality.',
      },
      {
        phase: '4. Bounded Form vs. Formless Overwhelm (§§23–28)',
        operation:
          'Distinguish bounded purposive form (Beautiful) from overwhelming magnitude (Mathematical Sublime) or fearsome physical power viewed from safety (Dynamical Sublime).',
        edgeCaseFailure:
          'Calling a towering thunderstorm "very intense beauty" or locating sublimity in the external storm rather than the mind’s rational vocation (Subreption).',
      },
      {
        phase: '5. Normative & Symbolic Check (§§20–22, §42, §59)',
        operation:
          'Identify whether the claim invokes sensus communis ("everyone ought to agree"), signals immediate intellectual interest in natural beauty (§42), or functions as symbol of morality (§59).',
        edgeCaseFailure:
          'Turning Kant’s §59 symbol of morality into crude moral didacticism where art teaches explicit moral rules.',
      },
    ],
    workedCase: {
      scenario:
        'A critic declares: "This sleek minimalist hospital clinic is far lovelier than a gothic cathedral, though watching hurricanes tear across the ocean fills me with awful awe; also, this espresso is sublime."',
      diagnosis:
        'Phase 1–3 audit immediately strips "sublime" from the espresso: espresso pleasure precedes judgment via palate inclination, making it strictly *Agreeable* (§3). Phase 2 classifies the hospital clinic as *adherent beauty* (§16) constrained by medical utility and cleanliness concepts, unlike pure arabesques. Phase 4 diagnoses the hurricane experience as the *Dynamical Sublime* (§28)—provided the viewer stands in safety—revealing reason’s independence rather than bounded beauty.',
    },
    applyInDebateOrTeaching:
      'Have seminar students sort five sample reviews ("great cheesecake," "well-proportioned horse," "wild orchid," "raging volcano," "charitable documentary") through these five gates in five minutes.',
  },
  {
    id: 'protocol-ontology-authenticity-audit',
    title: 'Five-Phase Artwork Identity, Forgery & Medium Audit',
    subfield: SF.ONTOLOGY_INST,
    purpose:
      'Resolve metaphysical and critical puzzles surrounding readymades, forgeries, copies, musical arrangements, and digital/photographic works without equivocating on "the same work."',
    steps: [
      {
        phase: '1. Relational & Historical Definition Screen',
        operation:
          'Evaluate art-status beyond manifest surface properties via Danto’s aboutness/theory, Dickie’s artworld-public framework, and Levinson’s intended historical regard.',
        edgeCaseFailure:
          'Rejecting Warhol’s Brillo Box or Duchamp’s Fountain solely because they visually match non-art artifacts (empiricist trap).',
      },
      {
        phase: '2. Autographic vs. Allographic Test (Goodman)',
        operation:
          'Check whether compliance with a finite, disjoint, differentiated notation fixes work identity (allographic) or whether history of production fixes authenticity (autographic).',
        edgeCaseFailure:
          'Equating "multiple copies" with "allographic" and misclassifying numbered woodcuts or bronze castings as unforgeable.',
      },
      {
        phase: '3. Indicated-Type vs. Platonist Individuation (Levinson vs. Dodd)',
        operation:
          'Verify whether instrumentation, historical context, and creator timing enter essential work identity (indicated type) or whether only abstract sound/text structures matter.',
        edgeCaseFailure:
          'Treating a synthesizer arrangement of Bach’s Goldberg Variations as identical in authentic performance-means to a Baroque harpsichord.',
      },
      {
        phase: '4. Aesthetic & Achievement Difference of Provenance',
        operation:
          'Apply Goodman’s perceptual-training rule and Dutton’s performance-achievement standard to explain how forgery alters genuine aesthetic appraisal even prior to visible detection.',
        edgeCaseFailure:
          'Assuming "if my naked eye can’t see a difference today, provenance is mere snobbish market trivia."',
      },
      {
        phase: '5. Pictorial Twofoldness vs. Causal Transparency',
        operation:
          'Assess whether engagement entails Wollheimian simultaneous twofoldness (marked surface + subject) or Scruton/Walton-style causal/prosthetic photographic reference.',
        edgeCaseFailure:
          'Reducing all pictorial representation to Gombrichian illusionistic flip-flopping or ignoring intentional staging in fine-art photography.',
      },
    ],
    workedCase: {
      scenario:
        'A museum discovers a dazzling "Vermeer" (*Christ at Emmaus*) was actually forged in 1937 by Han van Meegeren, while simultaneously streaming a newly transcribed digital score of an unknown Bach flute sonata performed on electric guitar.',
      diagnosis:
        'Phase 2 marks the painting autographic: despite fooling experts initially, van Meegeren’s provenance invalidates its identity and (Phase 4) dismantles its supposed 17th-century expressive originality (Dutton/Goodman). By contrast, Bach’s sonata is allographic (Phase 2) so a printed/digital copy of the score is genuine—yet Phase 3 (Levinson) notes performing it on electric guitar violates essential historical performance-means, creating a transcription rather than an authentic work-instance.',
    },
    applyInDebateOrTeaching:
      'Ideal for AI-art, NFT, and cover-song seminar prompts: ask students which stage breaks down when an algorithm generates a painting style vs. an unannotated jazz improvisation.',
  },
  {
    id: 'protocol-fiction-hermeneutic-audit',
    title: 'Five-Phase Fiction, Emotion & Hermeneutic Diagnosis Protocol',
    subfield: SF.FICTION_EPISTEMOLOGY,
    purpose:
      'Analyze paradoxes of fictional engagement, narrative truth, moral imaginative resistance, and interpretive authority rigorously without conflating make-believe with delusion.',
    steps: [
      {
        phase: '1. Belief & Make-Believe Separation',
        operation:
          'Diagnose whether audience distress involves literal existential belief, Waltonian quasi-emotions inside make-believe props, or Carroll’s thought-triggered affect.',
        edgeCaseFailure:
          'Claiming weeping readers "temporarily forget the book is fiction" (false illusionism) or dismissing all emotional uptake as Radfordian irrationality.',
      },
      {
        phase: '2. Negative-Affect Offset Mechanism',
        operation:
          'Identify what redeems aversive elements—Humean conversion via eloquence, Aristotelian plot katharsis, or Carroll’s cognitive curiosity in horror disclosure.',
        edgeCaseFailure:
          'Conflating art-horror (categorical impurity + disgust) with realistic suspense tales lacking interstitial monsters.',
      },
      {
        phase: '3. Fictional Truth & Exportation Screen',
        operation:
          'Apply Lewis’s Reality vs. Mutual Belief Principles for empirical background, and test moral stipulations for Imaginative Resistance ("cantian" supervenience vs. "won’tian" export refusal).',
        edgeCaseFailure:
          'Assuming "anything the narrator says is automatically true in the fiction" without filtering unreliable narrators or moral resistance.',
      },
      {
        phase: '4. Interpretive Authority Calibration',
        operation:
          'Test whether meaning is fixed strictly by public linguistic evidence (Wimsatt/Beardsley), realized actual intent (Hirsch/Stecker), or best-fit hypothetical authorial intent (Levinson).',
        edgeCaseFailure:
          'Allowing private unactualized authorial tweets ("Humpty-Dumptyism") to override coherent textual meaning, or dismissing historical semantics altogether.',
      },
      {
        phase: '5. Acquaintance & Testimonial Justification Check',
        operation:
          'Audit whether a critic’s report transmits empirical/contextual facts (permissible) or seeks to replace first-hand aesthetic judgment (challenged by Wollheim/Budd’s Acquaintance Principle).',
        edgeCaseFailure:
          'Equating aesthetic testimony pessimism with radical skepticism about whether critics know art-historical facts.',
      },
    ],
    workedCase: {
      scenario:
        'A reader has never seen a gothic horror film, reads a glowing 5-star review praising its monster’s terrifying elegance, watches it, cries at a character’s death despite knowing it’s staged, yet refuses to root for the narrator when the narrator praises burning an orphanage as "purest virtue."',
      diagnosis:
        'Phase 5 notes that before watching, the Acquaintance Principle barred the reader from legitimately judging the film’s elegance purely on the review. Phase 1 resolves the tears via Walton’s quasi-sorrow or Carroll’s Thought Theory rather than delusion. Phase 2 notes categorical curiosity sustained viewing despite fear. Phase 3 diagnoses the orphanage-burning refusal as classic *Imaginative Resistance* (blocking perverse moral export), while Phase 4 checks whether the text frames the narrator ironically.',
    },
    applyInDebateOrTeaching:
      'Use this protocol on unreliable narrators like Humbert Humbert (*Lolita*) or Patrick Bateman to separate textual endorsement from narrator delusion.',
  },
  {
    id: 'protocol-everyday-moral-aesthetic-audit',
    title: 'Five-Phase Moral, Environmental & Everyday Aesthetic Evaluation Protocol',
    subfield: SF.EVERYDAY_ETHICAL,
    purpose:
      'Evaluate ethical-aesthetic entanglement, everyday environmental practices, and mass-media artifacts while avoiding both crude moral censorship and blind formalist evasion.',
    steps: [
      {
        phase: '1. Framing & Sense-Modality Expansion',
        operation:
          'Check whether the object sits inside an institutional art-frame or operates as unframed everyday/environmental/gustatory experience (Saito, Carlson, Korsmeyer).',
        edgeCaseFailure:
          'Judging a tidal wetland purely as a 2D picturesque postcard or dismissing culinary craft as incapable of symbolic meaning.',
      },
      {
        phase: '2. Category & Scientific-Care Contextualization',
        operation:
          'Apply ecological/scientific categories for natural environments (Carlson) or functional-repair and care ethics criteria for daily artifacts (Saito).',
        edgeCaseFailure:
          'Conflating unhealthy ecological devastation (e.g., vibrant toxic blooms) with Positive Aesthetics, or reducing everyday aesthetics to artificial gallery "aura."',
      },
      {
        phase: '3. Socio-Political & Reproduction Audit',
        operation:
          'Examine whether technological reproducibility alters cultic aura into exhibition value (Benjamin) or whether standardized tropes enforce conformist pseudo-pleasure (Adorno).',
        edgeCaseFailure:
          'Treating Benjamin’s aura-decay as pure loss or mistaking Adorno’s autonomous dissonance for political party propaganda.',
      },
      {
        phase: '4. Depiction vs. Endorsement Separation',
        operation:
          'Distinguish depicting moral evil (which can deepen tragic truth) from endorsing an unmerited ethical attitude or prescribing malicious responses.',
        edgeCaseFailure:
          'Censoring bleak tragedies under the mistake that representing vicious characters equals advocating vice.',
      },
      {
        phase: '5. Autonomism-Ethicism-Immoralism Weighing',
        operation:
          'Assess whether an ethical flaw blocks prescribed uptake (Carroll’s Moderate Moralism), counts pro tanto as an aesthetic blemish (Gaut’s Ethicism), or yields transgressive insight (Immoralism)—and weigh overall all-things-considered merit.',
        edgeCaseFailure:
          'Sliding from "ethically flawed pro tanto" to "therefore aesthetically worthless overall" (failing to keep pro tanto distinct from all-things-considered value).',
      },
    ],
    workedCase: {
      scenario:
        'A city replaces native wildflower meadows with brightly dyed turf and chemically manicured green lawns, while a glossy blockbuster film celebrates brutal vigilante torture using dazzling IMAX cinematography.',
      diagnosis:
        'Phase 1–2 expose the manicured turf under Saito’s world-making critique and Carlson’s ecological lens: visually neat yet ecologically impoverished and anti-care. For the blockbuster, Phase 3 flags Adornian culture-industry formula; Phase 4 confirms the film doesn’t merely *depict* brutality ironically, it *prescribes* cheering torture; Phase 5 applies Gaut’s Ethicism/Carroll’s Moderate Moralism—its visual craft remains technically strong, yet its unmerited moral attitude constitutes a genuine pro tanto aesthetic defect.',
    },
    applyInDebateOrTeaching:
      'Forces polarized debates ("cancel morally flawed art" vs. "art has zero relation to morality") onto disciplined tracks separating depiction, pro tanto flaws, and ecological consequences.',
  },
];

export const addedWisdom: string[] = [
  'Bharata names eight sthāyibhāvas and eight rasas; Abhinavagupta adds śānta-rasa (rooted in self-knowledge) as the peaceful ocean out of which all rasas rise and subside.',
  'Rasābhāsa marks inappropriate or one-sided emotion; recognizing it prevents mistaking Sanskrit irony for sentimental failure.',
  'Kuntaka’s vakrokti locates poetry not in decorative addons, but in the poet’s creative turn across phoneme, word, sentence, and whole plot.',
  'Mammaṭa defeats Mahimabhaṭṭa by proving poetic cues lack invariant logical concomitance (vyāpti): vyañjanā illuminates where syllogism breaks down.',
  'Mono no aware cherishes bittersweet transience without moral sermonizing; yūgen hints at abyssal grace behind restraint; wabi-sabi honors patina and imperfection.',
  'In Plato’s Ion, poets are magnetized rings channeling divine madness—inspired yet lacking accountable craft-knowledge (technē).',
  'Aristotelian hamartia is an intelligible error in ignorance of particulars, not a Victorian moral villainy—best paired with coinciding peripeteia and anagnōrisis.',
  'Longinus contrasts calm persuasion with sudden sublime transport (ekstasis), placing noble thought and fierce passion above timid flawless correctness.',
  'Plotinus refutes Stoic symmetry with living faces and simple sunlight: beauty shines from intelligible Form unifying matter, not dead geometric ratio.',
  'Hegel’s "End of Art" declares not that artists quit making works, but that conceptual philosophy supersedes sensuous form as Spirit’s supreme vehicle of truth.',
  'Baumgarten coined "aesthetics" in 1750 to vindicate clear yet fused sensory cognition (cognitio sensitiva) as an autonomous sister to logic.',
  'Burke divides the gentle, relaxing pleasure of smooth small beauty from the nerve-stretching delight of terrifying sublimity contemplated in safety.',
  'Dickie calls Stolnitz’s "disinterested attention" a myth: there is no special aesthetic way of attending, only attentive perception versus practical distraction.',
  'Bell’s Significant Form traps itself in circularity with Aesthetic Emotion; Zangwill’s Moderate Formalism separates narrow formal properties from broad content-dependent ones.',
  'Hanslick strips instrumental music of propositional grief or love, leaving "tonally moving forms" that mirror feeling’s dynamic contour without naming objects.',
  'Collingwood separates craft (means-end blueprint for pre-planned arousal) from art proper (discovering and clarifying emotion through imaginative expression).',
  'Dewey breaks the museum wall: art is concentrated "an experience" uniting active doing and receptive undergoing in rhythmic consummation.',
  'Weitz claimed creativity keeps "art" open and undefinable; Mandelbaum pointed out non-exhibited relational properties bypass visual counterexamples.',
  'Forgeries prove provenance changes aesthetic value even before detection: Goodman shows history trains future eye discrimination, and Dutton shows faking erases authentic achievement.',
  'Wollheim’s twofoldness lets you see painted brushstrokes and the depicted face simultaneously, refuting Gombrich’s duck-rabbit alternation.',
  'Scruton doubts ideal photographs express representational thought because light acts causally; Walton turns that same causal link into prosthetic "seeing-through."',
  'Gendler’s Imaginative Resistance separates "can’t" (moral supervenience clash) from "won’t" (refusing to export perverse moral lenses into reality).',
  'Gaut’s Ethicism stays strictly pro tanto: endorsing unethical responses mars aesthetic value, yet does not erase technical brilliance or conflate depicting evil with praising it.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'script-rasa-dhvani',
    topic: 'How Abhinavagupta’s Abhivyakti-vāda Solves the Paradox of Tragic Relish',
    subfield: SF.RASA_GLOBAL,
    noviceExplanation:
      'Suppose you lose someone dear in real life: your grief (śoka) hurts and drains you. Why, then, do you pay to watch a heartbreaking tragedy and leave feeling luminous rather than traumatized? Abhinavagupta answers that great drama removes the "mine vs. yours" ego tag (sādhāraṇīkaraṇa), turning personal pain into shared, contemplative wonder (karuṇa-rasa).',
    expertDefense:
      'Against Bhaṭṭa Lollaṭa (rasa generated in the character) and Śaṅkuka (spectator merely infers an imitation like a painted horse), Abhinavagupta proves neither explains first-person aesthetic bliss. Building on Bhaṭṭa Nāyaka’s universalization while replacing Nāyaka’s ad hoc powers with Ānandavardhana’s vyañjanā, he holds that dramaturgical cues clear seven obstacles (vighnas) so latent emotional impressions (vāsanās) manifest as unobstructed, non-ordinary consciousness-relish (alaukika camatkāra).',
    socraticSequence: [
      'When you cry at a tragic play, do you run onto the stage to call an ambulance? Why not?',
      'If the actor is only pretending and you know it’s fake, why doesn’t Śaṅkuka’s cold logical inference explain why tears feel strangely sweet?',
      'What disappears when grief loses its "this threatens *me* or *my* family" boundary—and why does Abhinavagupta link that obstacle-free clarity to śāntarasa?',
    ],
    memorableAnalogy:
      'Real-life grief is staring into blinding car headlights while crossing the street; karuṇa-rasa is watching lightning illuminate an entire mountain valley from a calm sanctuary.',
    commonAudienceTrap:
      'Students confuse sthāyibhāva with rasa (treating karuṇa-rasa as merely intense private sadness) or reduce Abhinavagupta to escapist anesthesia rather than luminous conscious savoring.',
  },
  {
    id: 'script-mimesis-tragedy',
    topic: 'Hamartia, Plot & Why Aristotle Called Poetry More Philosophical Than History',
    subfield: SF.MIMESIS_TRAGEDY,
    noviceExplanation:
      'History tells you what Alcibiades actually happened to do on Tuesday; poetry shows what a certain kind of person will plausibly or necessarily do under tragic pressure. That is why Aristotle puts plot (mythos) above character sketches—and why Oedipus falls not from cartoonish wickedness, but from a tragic error made in partial blindness (hamartia).',
    expertDefense:
      'In Poetics 6–13, Aristotle overturns Plato’s Republic X "three removes" charge by relocating imitation from copying static particulars to constructing unified probable causal action. Hamartia operates alongside peripeteia (reversal) and anagnōrisis (recognition) in complex plots to provoke pity (eleos toward undeserved suffering) and fear (phobos toward someone like us), accomplishing katharsis—whether read medically (Bernays), ethically (Nussbaum), or cognitively as emotional clarification (Golden).',
    socraticSequence: [
      'If Oedipus had been a sadistic villain who knew he was killing his father, would you pity his downfall?',
      'Why does a random string of historical accidents ("and then a roof tile fell on him") fail Aristotle’s test for tragedy even if it is 100% factual?',
      'When the Corinthian messenger tries to comfort Oedipus and accidentally seals his doom, how do peripeteia and anagnōrisis lock together?',
    ],
    memorableAnalogy:
      'History is a raw courtroom transcript of disconnected Tuesdays; Aristotelian tragedy is an engineering stress-test revealing universal patterns of human vulnerability.',
    commonAudienceTrap:
      'Translating hamartia as a "fatal moral sin/arrogance" rather than an intelligible error of judgment or factual ignorance, or assuming character depth outranks plot in Poetics 6.',
  },
  {
    id: 'script-taste-sublime',
    topic: 'Why Kant’s §9 ("Judging Precedes Pleasure") Unlocks the Third Critique',
    subfield: SF.TASTE_SUBLIME,
    noviceExplanation:
      'If I love spicy tacos and you hate them, neither of us insists the other *ought* to agree—because pleasure hits my taste buds first and judgment just reports "Yum!" In beauty, Kant flips the order: my mind plays freely with an object’s harmonious form, notices that any human cognitive mind could share that same harmony, and *that* shareability produces the disinterested delight we demand everyone appreciate.',
    expertDefense:
      'Kant calls §9 the "key to the critique of taste" because the Analytic’s universality requirement (§§6–8) would collapse into empirical psychology if sensory gratification preceded judging. Only when the universal communicability of the free, harmonious play of imagination and understanding (without a determinate concept) grounds the pleasure can taste claim exemplary necessity via sensus communis (§§20–22), while still separating beauty’s bounded form from the sublime’s negative pleasure of rational triumph (§§23–28).',
    socraticSequence: [
      'Why does saying "This vintage wine is agreeable to me" sound normal, while saying "Everyone ought to find this wine agreeable" sounds tyrannical?',
      'Suppose pleasure always came first like tasting sugar: could aesthetic judgment ever demand universal assent without cheating?',
      'How does free play differ from solving a geometry problem, and why does the Mathematical Sublime blow past free play into moral reason?',
    ],
    memorableAnalogy:
      'Agreeable pleasure is cash landing privately in your pocket; pure taste is discovering a musical harmony whose shareable beauty *causes* joy precisely because every rational mind is tuned to hear it.',
    commonAudienceTrap:
      'Misreading Kantian disinterestedness as dull emotional numbness, or assuming "everyone ought to agree" means polling neighbors empirically rather than making an exemplary normative demand.',
  },
  {
    id: 'script-form-expression',
    topic: 'From Sibley’s Non-Rule-Governed Taste to Musical Expressiveness Without Minds',
    subfield: SF.FORM_EXPRESSION,
    noviceExplanation:
      'How can a violin piece be genuinely "melancholic" when wooden boxes and horsehair strings have zero feelings—and why can’t an algorithm tell us which curves look "graceful"? Frank Sibley shows aesthetic traits emerge unpredictably from non-aesthetic lines and tones, while Stephen Davies explains music sounds sad the same way a weeping willow looks sad: it wears the dynamic posture of sorrow.',
    expertDefense:
      'Integrating Sibley (1959), Zangwill (2001), and musical expressiveness debates (Hanslick, Kivy, Davies, Levinson) refutes both deductive aesthetic generalism and crude emotional arousalism. Aesthetic concepts supervene asymmetrically on non-aesthetic bases without positive sufficient conditions. Zangwill preserves moderate formalism for narrow sensory properties while conceding broad historical/representational aesthetic traits; in music, contour/appearance emotionalism and Levinson’s persona theory rescue genuine expressiveness from Hanslick’s anti-arousal strictures.',
    socraticSequence: [
      'If I paint three neon stripes at 45 degrees and call it "daring," can I turn that exact geometry into a guaranteed recipe for daring art?',
      'Must a cheerful composer feel suicidal while writing a tragic funeral march—and must a listener leave weeping to recognize the march is mournful?',
      'How does Stephen Davies’s weeping willow analogy save musical sadness without attributing literal consciousness to a cello?',
    ],
    memorableAnalogy:
      'Sibley’s aesthetic qualities are like facial expressions emerging from nose angles and brow muscles: altering one millimeter ruins a warm smile into a sneer, yet no geometry formula guarantees warmth.',
    commonAudienceTrap:
      'Assuming "aesthetic properties aren’t rule-governed" means "anything goes subjectively," or conflating expression of emotion with arousing emotion in the audience.',
  },
  {
    id: 'script-ontology-inst',
    topic: 'Indiscernibles, Forgeries & Why Van Meegeren’s Vermeer Isn’t Just "Snobbery"',
    subfield: SF.ONTOLOGY_INST,
    noviceExplanation:
      'Suppose a master forger paints a "lost Vermeer" so skillfully that museum curators initially hail it as a masterpiece. Once X-rays expose modern paint from 1937, does only its dollar price drop—or does its artistic value genuinely change? Goodman, Danto, and Dutton show art isn’t mere retina candy: context, history, and genuine artistic achievement belong inside what the work *is* and *means*.',
    expertDefense:
      'Across Weitz’s anti-essentialist challenge, Danto’s indiscernibles (Brillo Box), Dickie’s institutional circle, and Levinson’s intentional-historical definition, analytic ontology proves non-exhibited relational properties are constitutive of artworks. In autographic arts (Goodman), provenance fixes identity and informs ongoing perceptual discrimination; paired with Dutton’s performance-achievement argument and Levinson’s indicated-type musical ontology, identical sensory surfaces produced in different historical contexts carry distinct modal, expressive, and artistic values.',
    socraticSequence: [
      'If two athletes clear 2.40m—one naturally, one wearing hidden spring implants—do you admire the achievement identically if the video looks indistinguishable?',
      'Why does printing a fresh paperback of Pride and Prejudice create a real instance of Austen’s novel, whereas painting an exact copy of the Mona Lisa creates a fake?',
      'Can a desert-island artist outside any museum satisfy Levinson’s historical definition more easily than Dickie’s Artworld circle?',
    ],
    memorableAnalogy:
      'Discovering a "1660 Vermeer" was forged in 1937 is like learning an astonishing live guitar solo was AI-mimicked playback: your ears receive identical airwaves, yet the human achievement you thought you admired vanishes.',
    commonAudienceTrap:
      'Assuming "autographic" means "single unique copy" (forgetting etchings and cast bronzes are multiple yet autographic) or confusing Danto’s meaning-centered artworld with Dickie’s sociological circle.',
  },
  {
    id: 'script-fiction-epistemology',
    topic: 'Paradox of Fiction, Imaginative Resistance & Why You Can’t Review Art Unseen',
    subfield: SF.FICTION_EPISTEMOLOGY,
    noviceExplanation:
      'Three everyday facts seem at war with our sanity: we feel real sorrow for Anna Karenina, real fear requires believing someone is in danger, yet we know Anna never existed! Meanwhile, we effortlessly imagine flying dragons in novels—yet freeze if a realistic story declares cold-blooded murder "morally admirable." How do philosophers untangle our fictional imaginations without calling readers crazy?',
    expertDefense:
      'This subfield bridges philosophy of mind, modal semantics, and epistemology across three tightly linked puzzles: (1) Radford’s Paradox of Fiction (resolved via Walton’s make-believe quasi-emotions or Carroll’s Thought Theory), (2) Imaginative Resistance (pitted between Weatherson’s moral-supervenience "can’t" and Gendler’s export-refusal "won’t"), and (3) the Acquaintance Principle (Wollheim/Budd/Hopkins questioning second-hand aesthetic testimony against Robson/Meskin optimism).',
    socraticSequence: [
      'When Charles screams at the Green Slime in Walton’s movie theater, why doesn’t he flee out the fire exit?',
      'Why will you happily pretend in a sci-fi story that time runs backward, yet refuse to pretend that torturing a baby is morally noble?',
      'If the most trustworthy critic alive swears a symphony is heartbreakingly delicate, do you know it *is* delicate before ever hearing a note?',
    ],
    memorableAnalogy:
      'Fiction is an emotional flight simulator: the cockpit dials shake your pulse genuinely (quasi-fear) without fooling you into thinking you’ll crash—and your moral safety lock refuses to load perverse flight-rules into real life.',
    commonAudienceTrap:
      'Reducing Walton’s quasi-emotions to fake pretending ("Charles acts scared"), or treating Acquaintance Principle pessimism as skepticism about factual art history.',
  },
  {
    id: 'script-everyday-moral',
    topic: 'From Lawns & Meals to Ethicism: Why Everyday and Moral Aesthetics Matter',
    subfield: SF.EVERYDAY_ETHICAL,
    noviceExplanation:
      'Most textbooks treat aesthetics as staring politely at gold-framed oil paintings. Yet Yuriko Saito asks how suburban lawn standards drive droughts, Allen Carlson shows ecological literacy transforms a "messy swamp" into awe-inspiring life, Carolyn Korsmeyer shows meals carry deep ritual meaning, and Berys Gaut shows morally cruel movies can fail artistically precisely by demanding ugly admiration.',
    expertDefense:
      'Contemporary aesthetics dismantles both the museum frame and radical autonomism. Carlson adapts Waltonian categorization to nature via scientific cognitivism; Saito pairs Japanese care ethics with everyday world-making; Korsmeyer dismantles Western philosophy’s gendered suppression of proximal senses; and Gaut’s Ethicism (versus Carroll’s Moderate Moralism, Bell’s Autonomism, and Kieran/Eaton’s Immoralism) grounds ethical criticism internally in whether prescribed artistic attitudes are *merited*—while Benjamin and Adorno situate media perception inside political economy.',
    socraticSequence: [
      'Why does a bright neon-green toxic algal lake look "prettier" on a postcard than a tangled decaying wetland—and which aesthetic lens exposes the mistake?',
      'Does calling a brilliant propaganda film *pro tanto* aesthetically flawed mean banning it, or denying its camera mastery?',
      'How can Nabokov’s *Lolita* invite close psychological fascination with Humbert without collapsing into genuine endorsement of child abuse?',
    ],
    memorableAnalogy:
      'Everyday and environmental aesthetics turn the spotlight off the gold frame and onto the water you drink, the street you repair, and the habits of admiration you rehearse every morning.',
    commonAudienceTrap:
      'Confusing *depicting* evil with *endorsing* evil, or thinking Gaut’s Ethicism claims any moral flaw makes an artwork utterly valueless overall.',
  },
];
