import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
  TeachingScript,
} from '../../../types/philosophy.ts';
import { SF } from './concepts.ts';

export const addedChains: ConceptualChain[] = [
  {
    id: 'chain-brentano-to-categorial-intuition',
    title: 'Descriptive Intentionality → Content/Object Split → Anti-Psychologism → Categorial Intuition → Noema Debates',
    subfield: SF.brentanoEarlyHusserl,
    arcSummary:
      'Traces how phenomenology emerged out of 19th-century descriptive psychology and logic debates, culminating in Husserl’s semantic breakthroughs and modern disputes over what the noema actually is.',
    synthesisTakeaway:
      'Phenomenology did not begin as mystical introspection; it began by solving a precise semantic-logical puzzle—how mental acts reach objective ideal meanings and worldly states of affairs without retreating inside mental snapshots.',
    linkedConceptIds: [
      'brentano-intentional-inexistence',
      'twardowski-content-vs-object',
      'husserl-expression-vs-indication',
      'husserl-mereology-categorial-intuition',
      'west-vs-east-coast-noema',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Intentional Inexistence as Mark of the Mental',
        thinkerOrText: 'Franz Brentano, Psychology from an Empirical Standpoint (1874)',
        claim: 'Mental acts differ radically from physical qualities by pointing intentionally toward an object—whether real or non-existent.',
        transitionWhy: 'Left ambiguous whether the "in-existent" intentional object sits trapped inside consciousness or outside it.',
      },
      {
        stepNumber: 2,
        label: 'Separating Real Act, Content & Transcendent Object',
        thinkerOrText: 'Kasimir Twardowski (1894) & Bernard Bolzano, Wissenschaftslehre (1837)',
        claim: 'Splitting immanent mental content from the transcendent object shows two thinkers can share one ideal proposition while having distinct mental episodes.',
        transitionWhy: 'Demanded a systematic refutation of empiricist attempts to collapse ideal truth back into brain psychology.',
      },
      {
        stepNumber: 3,
        label: 'Prolegomena Against Logical Psychologism',
        thinkerOrText: 'Edmund Husserl, Logical Investigations Vol. I (1900)',
        claim: 'Necessary laws like non-contradiction cannot derive from contingent species-relative habits without self-refuting relativism.',
        transitionWhy: 'Once ideal logic is secured, Husserl must explain how concrete acts of speaking and judging actually grasp ideal meanings.',
      },
      {
        stepNumber: 4,
        label: 'Expression, Act Quality/Matter & Mereological Foundation',
        thinkerOrText: 'Husserl, Logical Investigations I, III & V (1901)',
        claim: 'Acts combine quality (attitude) and matter (sense), while wholes split into independent pieces and founded dependent moments.',
        transitionWhy: 'Raises the decisive epistemological puzzle: can formal logical words like "is" and "all" ever be intuitively fulfilled?',
      },
      {
        stepNumber: 5,
        label: 'Categorial Intuition of States of Affairs',
        thinkerOrText: 'Husserl, Logical Investigations VI §§40–52 (1901)',
        claim: 'Founded non-sensuous categorial intuition directly presents relational states of affairs ("that the paper IS white"), defeating Humean atomism.',
        transitionWhy: 'Sets up Husserl’s mature noesis–noema framework—and sparks the modern West vs. East Coast interpretive split.',
      },
      {
        stepNumber: 6,
        label: 'West Coast Fregean Sinn vs. East Coast Object-as-Intended',
        thinkerOrText: 'Dagfinn Føllesdal (1969) vs. John Drummond & Robert Sokolowski (1990)',
        claim: 'Debates whether the noema is an abstract semantic mediator or the transcendent worldly object itself viewed under epoché.',
        transitionWhy: 'Demonstrates that early phenomenological semantics directly shapes contemporary analytic vs. continental debates over representationalism.',
      },
    ],
  },
  {
    id: 'chain-static-to-generative-phenomenology',
    title: 'Static Correlation → Double Intentionality → Passive Synthesis → Ideas II Leib → Generative Lifeworld',
    subfield: SF.timePassiveLifeworld,
    arcSummary:
      'Follows Husserl’s decades-long deepening from cross-sectional act analysis to temporal genesis, affective pre-organization, embodied personalism, and inter-generational historical worlds.',
    synthesisTakeaway:
      'Mature Husserl dismantled the myth of a timeless, solitary, disembodied spectator—showing active judgment rests on passive temporal synthesis, kinesthetic embodiment, and sedimented cultural history.',
    linkedConceptIds: [
      'noesis-noema-correlation',
      'husserl-protention-and-double-intentionality',
      'husserl-passive-synthesis-affection',
      'husserl-habituality-sedimentation',
      'husserl-ideas-ii-personalistic-attitude',
      'husserl-static-genetic-generative',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Static Act–Object Correlation',
        thinkerOrText: 'Husserl, Ideas I (1913)',
        claim: 'Suspending the natural attitude exposes invariant noesis–noema structures at a single temporal slice.',
        transitionWhy: 'Leaves unexplained how those stable object-senses and ego-habits came into being across time.',
      },
      {
        stepNumber: 2,
        label: 'Double Intentionality in Internal Time-Consciousness',
        thinkerOrText: 'Husserl, Internal Time-Consciousness §39 (1928)',
        claim: 'Retention unifies both enduring objects (transverse) and the stream’s own pre-reflective self-continuity (longitudinal) without meta-regress.',
        transitionWhy: 'Reveals a deep pre-egoic temporal level continuously organizing sensations before active choice.',
      },
      {
        stepNumber: 3,
        label: 'Passive Synthesis & Affective Allure',
        thinkerOrText: 'Husserl, Analyses Concerning Passive and Active Synthesis (1918–26)',
        claim: 'Associative pairing, sensory contrast, and kinesthetic "I can" pre-constitute alluring figures before active predication turns toward them.',
        transitionWhy: 'Shows consciousness is already entangled with habits, bodily movement, and sedimented history.',
      },
      {
        stepNumber: 4,
        label: 'Egoic Habituality & Ideas II Personalistic Attitude',
        thinkerOrText: 'Husserl, Ideas II (1952) & Cartesian Meditations §32',
        claim: 'Localized sensations (Empfindnisse) constitute the lived body (Leib) as zero-point of motivated personal life prior to naturalistic physics.',
        transitionWhy: 'Opens the problem of how individual habits transmit across generations through language and scientific institutions.',
      },
      {
        stepNumber: 5,
        label: 'Sedimentation, Reactivation & Generative Phenomenology',
        thinkerOrText: 'Husserl, Crisis Appendix III ("Origin of Geometry", 1936) & Hua XV',
        claim: 'Written traditions preserve ideal truths across deaths yet risk empty technization unless reactivated inside a shared generative homeworld/alienworld.',
        transitionWhy: 'Establishes history and cultural normalities as essential dimensions of transcendental constitution.',
      },
    ],
  },
  {
    id: 'chain-intersubjective-constitution-social',
    title: 'Solipsism Challenge → Fifth Meditation Pairing → Stein’s Empathy → Scheler’s Sympathy → Schutz’s Social World',
    subfield: SF.intersubjectivitySocial,
    arcSummary:
      'Maps how classic phenomenologists refuted solipsism and transformed empathy into a rigorous foundation for social ontology, value theory, and interpretive sociology.',
    synthesisTakeaway:
      'Phenomenological intersubjectivity rejects both telepathic merger and detached mindreading inference—showing instead how bodily pairing, non-primordial empathy, and typified stocks of knowledge construct a shared world.',
    linkedConceptIds: [
      'husserl-eigenheitssphaere-pairing',
      'stein-empathy-three-stages',
      'scheler-sympathy-contagion',
      'scheler-material-value-ethics',
      'schutz-lifeworld-typifications',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'The Transcendental Solipsism Threat',
        thinkerOrText: 'Husserl, Cartesian Meditations V §§42–44 (1931)',
        claim: 'If epoché reduces worldly objectivity to my constituting consciousness, how can other subjects avoid collapsing into my private mental projections?',
        transitionWhy: 'Forces Husserl to step methodologically inside the "sphere of ownness" to test how genuine alterity enters.',
      },
      {
        stepNumber: 2,
        label: 'Apperceptive Pairing & Inaccessible Appresentation',
        thinkerOrText: 'Husserl, Cartesian Meditations V §§50–55',
        claim: 'My lived body pairs passively with another expressive organism, appresenting an alter ego whose interiority remains permanently inaccessible firsthand.',
        transitionWhy: 'Raises sharp questions about the exact internal steps of empathetic experience and its difference from emotional fusion.',
      },
      {
        stepNumber: 3,
        label: 'Edith Stein’s Three-Stage Non-Primordial Empathy',
        thinkerOrText: 'Edith Stein, On the Problem of Empathy (1917)',
        claim: 'Empathy moves from emergence to fulfilling explication to objectification—holding my primordial act distinct from the Other’s non-primordial grief.',
        transitionWhy: 'Prompts distinguishing genuine ethical fellow-feeling from blind psychological contagion and mystic fusion.',
      },
      {
        stepNumber: 4,
        label: 'Max Scheler’s Taxonomy of Sympathy & Ordo Amoris',
        thinkerOrText: 'Max Scheler, Nature of Sympathy (1923) & Formalism in Ethics (1913–16)',
        claim: 'Genuine Mitgefühl respects self-other distance unlike blind emotional contagion, while intentional Wertfühlen discloses an objective hierarchy of values.',
        transitionWhy: 'Extends from interpersonal emotion to large-scale anonymous social coordination across institutions and history.',
      },
      {
        stepNumber: 5,
        label: 'Alfred Schutz: Umwelt, Mitwelt & Social Typifications',
        thinkerOrText: 'Alfred Schutz, Phenomenology of the Social World (1932)',
        claim: 'Immediate face-to-face We-relations (Umwelt) differ structurally from anonymous contemporary typifications (Mitwelt) guided by in-order-to and because motives.',
        transitionWhy: 'Founds phenomenological sociology and modern social ontology.',
      },
    ],
  },
  {
    id: 'chain-dasein-care-aletheia',
    title: 'Seinsfrage → Workshop Worldhood → Das Man & Disclosedness → Angst & Death → Sorge, Temporality & Aletheia',
    subfield: SF.heideggerOntology,
    arcSummary:
      'Traces the complete architectural spine of Heidegger’s Being and Time from practical tool-coping through existential breakdown to ecstatic temporality and unconcealment.',
    synthesisTakeaway:
      'Every piece of Being and Time—tools, moods, public conformity, dread, death, and truth—interlocks to prove human intelligibility is temporal care rather than timeless Cartesian contemplation.',
    linkedConceptIds: [
      'heidegger-ontological-difference-seinsfrage',
      'heidegger-dasein-tools',
      'heidegger-das-man-falling',
      'heidegger-befindlichkeit-verstehen-rede',
      'heidegger-angst-care-death-conscience',
      'heidegger-aletheia-ecstatic-temporality',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Retrieving the Seinsfrage via Ontological Difference',
        thinkerOrText: 'Heidegger, Being and Time §§1–9 (1927)',
        claim: 'Traditional metaphysics forgot Being by treating it as a supreme entity; inquiry begins with Dasein, whose Being is an issue for it.',
        transitionWhy: 'Requires analyzing how Dasein first dwells in everyday practical existence before abstract theorizing.',
      },
      {
        stepNumber: 2,
        label: 'Being-in-the-World & Workshop Referential Totality',
        thinkerOrText: 'Heidegger, Being and Time §§12–24',
        claim: 'Dasein navigates meaningful networks of Zuhandenheit, where de-severance and directionality organize lived space prior to geometry.',
        transitionWhy: 'Raises who Dasein is in everyday absorbed coping—usually not an isolated individual, but a social conformist.',
      },
      {
        stepNumber: 3,
        label: 'Mitsein, Solicitude & Das Man’s Falling',
        thinkerOrText: 'Heidegger, Being and Time §§25–27, 35–38',
        claim: 'Thrown into Mitsein, everyday Dasein surrenders choice to anonymous das Man via idle talk, curiosity, and ambiguity.',
        transitionWhy: 'Must explain the structural capacities (Da) through which Dasein’s world is ever opened—both inauthentically and authentically.',
      },
      {
        stepNumber: 4,
        label: 'Equiprimordial Befindlichkeit, Verstehen & Rede',
        thinkerOrText: 'Heidegger, Being and Time §§28–34',
        claim: 'Thrown mood-attunement, projective hermeneutic understanding, and articulation co-constitute Dasein’s disclosedness.',
        transitionWhy: 'Requires a methodological crisis capable of pulling the scattered pieces of Dasein together as an authentic whole.',
      },
      {
        stepNumber: 5,
        label: 'Angst, Being-Toward-Death & Call of Conscience',
        thinkerOrText: 'Heidegger, Being and Time §§40, 46–62',
        claim: 'Angst collapses everyday significance, individualizing Dasein toward ownmost finite mortality and ontological null-basis guilt in anticipatory resoluteness.',
        transitionWhy: 'Reveals the unified ontological structure underlying all existential modes: Care (Sorge).',
      },
      {
        stepNumber: 6,
        label: 'Care, Ecstatic Temporality & Truth as Aletheia',
        thinkerOrText: 'Heidegger, Being and Time §§41, 44, 65',
        claim: 'Care’s three dimensions live out of unified future-led ecstatic temporality, founding propositional truth in prior world-unconcealment (aletheia).',
        transitionWhy: 'Exposes the Western metaphysics of constant presence (ousia) for positive Destruktion.',
      },
    ],
  },
  {
    id: 'chain-sartre-beauvoir-merleau-ponty',
    title: 'Non-Egological Freedom → Bad Faith & The Look → Beauvoir’s Ambiguity → Motor Intentionality → Flesh & Chiasm',
    subfield: SF.existentialEmbodied,
    arcSummary:
      'Charts the internal French dialectic moving from Sartre’s hyper-lucid nihilating freedom to Beauvoir’s ethical situationism and Merleau-Ponty’s radical ontology of embodied Flesh.',
    synthesisTakeaway:
      'French phenomenology progressively dismantled the solitary hero of absolute consciousness—discovering freedom is real only inside shared gendered situations, habitual motor skills, and the reversible Flesh of the world.',
    linkedConceptIds: [
      'sartre-transcendence-of-ego-freedom',
      'sartre-bad-faith-and-the-look',
      'beauvoir-ambiguity-situated-gender',
      'merleau-ponty-schneider-intentional-arc',
      'merleau-ponty-flesh-chiasm',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Expelling the Ego & Splitting En-Soi / Pour-Soi',
        thinkerOrText: 'Sartre, Transcendence of the Ego (1936) & Being and Nothingness (1943)',
        claim: 'Translucent non-egological consciousness introduces nothingness into inert being, manifesting radical anguish over unconditioned freedom.',
        transitionWhy: 'Forces asking why free humans persistently flee their freedom and how other subjects threaten it.',
      },
      {
        stepNumber: 2,
        label: 'Bad Faith & The Conflictual Look (Le Regard)',
        thinkerOrText: 'Sartre, Being and Nothingness I.2 & III.1',
        claim: 'Bad faith oscillates deceitfully between facticity and transcendence, while the Other’s gaze strips away my sovereignty in shame.',
        transitionWhy: 'Leaves unclear how ethical solidarity or genuine oppressed liberation can work if every gaze objectifies.',
      },
      {
        stepNumber: 3,
        label: 'Beauvoir’s Ethics of Ambiguity & Lived Situation',
        thinkerOrText: 'Simone de Beauvoir, Ethics of Ambiguity (1947) & The Second Sex (1949)',
        claim: 'Distinguishes ontological freedom from concrete worldly power—showing situated gendered oppression blocks open futures and demands willing others free.',
        transitionWhy: 'Deepens focus on the pre-reflective bodily habits and perceptual structures carrying social situations.',
      },
      {
        stepNumber: 4,
        label: 'Corps Propre, Schneider & Optimal Grip',
        thinkerOrText: 'Merleau-Ponty, Phenomenology of Perception (1945)',
        claim: 'Refutes empiricism and intellectualism alike—showing motor intentionality, the intentional arc, and situated freedom anchor cognition in bodily skill.',
        transitionWhy: 'Prompts Merleau-Ponty’s self-critique that "body-subject" and "tacit cogito" still retained echoes of subject-object philosophy.',
      },
      {
        stepNumber: 5,
        label: 'The Flesh (La Chair), Chiasm & Reversibility',
        thinkerOrText: 'Merleau-Ponty, The Visible and the Invisible (1964)',
        claim: 'Perceiver and world unfold out of one common elemental Flesh via touching-touched reversibility separated by productive écart.',
        transitionWhy: 'Completes the phenomenological escape from Sartrean dualism.',
      },
    ],
  },
  {
    id: 'chain-alterity-hermeneutics-givenness',
    title: 'Hermeneutic Horizons → Epistemic Trace → Face of Infinity → Saying/Said → Saturated Phenomenon',
    subfield: SF.alterityHermeneutics,
    arcSummary:
      'Maps how post-Heideggerian Continental philosophers questioned Husserl’s sovereign constituting subject through historical language, ethical alterity, deconstructive trace, and unconditional givenness.',
    synthesisTakeaway:
      'Across hermeneutics, deconstruction, ethics, and givenness, phenomenology pivots from a sovereign "I" constituting meaning toward a finite, receptive subject always already addressed by history, text, and the Other.',
    linkedConceptIds: [
      'gadamer-ricoeur-hermeneutic-phenomenology',
      'derrida-voice-presence-trace',
      'levinas-face-totality-infinity',
      'levinas-saying-vs-said-substitution',
      'marion-saturated-phenomenon',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Gadamer’s Fusion of Horizons',
        thinkerOrText: 'Hans-Georg Gadamer, Truth and Method (1960)',
        claim: 'Pre-judgments anchored in effective history enable understanding; interpreting traditions fuses horizons rather than reaching neutral zero-point.',
        transitionWhy: 'Invites balancing historical belonging with critical explanatory distance and ethical self-identity.',
      },
      {
        stepNumber: 2,
        label: 'Ricoeur’s Hermeneutic Arc & Ipse/Idem Selfhood',
        thinkerOrText: 'Paul Ricoeur, From Text to Action (1986) & Oneself as Another (1990)',
        claim: 'Textual distanciation enriches self-understanding via the hermeneutic arc, while promise-keeping ipse identity outlasts static idem sameness.',
        transitionWhy: 'Presses harder on whether self-present meaning in Husserl ever escapes temporal and linguistic deferral.',
      },
      {
        stepNumber: 3,
        label: 'Derrida’s Deconstruction of Voice & Auto-Affection',
        thinkerOrText: 'Jacques Derrida, Speech and Phenomena (1967)',
        claim: 'Even silent interior monologue depends on Husserlian retention and repeatability—inscribing differential trace inside the living present.',
        transitionWhy: 'Converges with Levinas’s challenge to whether Western ontology’s presence does violence to the stranger.',
      },
      {
        stepNumber: 4,
        label: 'Levinas: The Face Beyond Totality',
        thinkerOrText: 'Emmanuel Levinas, Totality and Infinity (1961)',
        claim: 'Ethics precedes ontology because the Other’s vulnerable Face ruptures conceptual mastery with infinite asymmetrical responsibility.',
        transitionWhy: 'Confronted by Derrida’s charge that anti-ontological critique still uses ontological grammar, Levinas radicalizes his account of language.',
      },
      {
        stepNumber: 5,
        label: 'Levinas: Saying (le Dire), Said (le Dit) & The Third',
        thinkerOrText: 'Emmanuel Levinas, Otherwise than Being (1974)',
        claim: 'Ethical Saying exposes the subject as hostage before propositional Said fixes concepts—while the Third necessitates courts and justice.',
        transitionWhy: 'Inspires Jean-Luc Marion to systematize all overwhelming phenomena under pure unconditional givenness.',
      },
      {
        stepNumber: 6,
        label: 'Marion’s Saturated Phenomenon & L’Adonné',
        thinkerOrText: 'Jean-Luc Marion, Being Given (1997) & In Excess (2001)',
        claim: 'Event, Idol, Flesh, and Icon swamp every conceptual horizon with excessive intuition, converting the constituting ego into the gifted receiver (l’adonné).',
        transitionWhy: 'Rewrites the Husserlian Principle of All Principles around unconditional givenness.',
      },
    ],
  },
  {
    id: 'chain-neurophenomenology-psychopathology',
    title: 'Naturalizing Dilemma → Varela’s Mutual Constraints → Autopoietic Enactivism → Front-Loaded Labs → Clinical EASE & Micro-Phenomenology',
    subfield: SF.neurophenomenologyMind,
    arcSummary:
      'Traces how phenomenology transitioned from critic of scientistic naturalism into an indispensable empirical partner across neuroscience, 4E cognitive science, micro-interviewing, and clinical psychiatry.',
    synthesisTakeaway:
      'Mutual enlightenment respects transcendental limits while transforming empirical science: refined first-person structures carve better neuroscientific hypotheses and detect pre-delusional psychopathology early.',
    linkedConceptIds: [
      'gallagher-ownership-agency-body-image',
      'varela-thompson-neurophenomenology-enaction',
      'gallagher-front-loaded-interaction-theory',
      'petitmengin-microphenomenology-carel',
      'sass-parnas-ipseity-hyperreflexivity',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'The Anti-Naturalism vs. Mutual Enlightenment Dilemma',
        thinkerOrText: 'Jean Petitot et al. (1999) & Dan Zahavi (2004)',
        claim: 'Reductive naturalism forgets the brain is an object constituted within experience; yet transcendental phenomenology can still learn reciprocally from empirical anomaly.',
        transitionWhy: 'Demands concrete experimental bridges honoring both first-person rigor and brain dynamics.',
      },
      {
        stepNumber: 2,
        label: 'Varela’s Neurophenomenology & Reciprocal Constraints',
        thinkerOrText: 'Francisco Varela, "Neurophenomenology" (1996); Lutz et al. (2002)',
        claim: 'Training participants in epoché reveals distinct attentional invariants that cleanly parse large-scale EEG gamma synchrony.',
        transitionWhy: 'Requires grounding mind-brain coordination biologically in self-organizing living organisms.',
      },
      {
        stepNumber: 3,
        label: 'Autopoiesis, Sense-Making & Life–Mind Continuity',
        thinkerOrText: 'Evan Thompson, Mind in Life (2007)',
        claim: 'Self-maintaining living cells already enact primitive value-laden sense-making, establishing deep continuity between biological life and phenomenological consciousness.',
        transitionWhy: 'Prompts scalable laboratory protocols that don’t require training every experimental participant like a contemplative monk.',
      },
      {
        stepNumber: 4,
        label: 'Front-Loaded Phenomenology, Agency/Ownership & Interaction Theory',
        thinkerOrText: 'Shaun Gallagher (2000, 2003, 2005)',
        claim: 'Validated phenomenological splits (agency vs. ownership, body schema vs. image, direct social interaction) get built directly into neuroimaging paradigms.',
        transitionWhy: 'Extends phenomenological method into fine-grained qualitative elicitation and clinical medicine.',
      },
      {
        stepNumber: 5,
        label: 'Micro-Phenomenology & Illness as Bodily Doubt',
        thinkerOrText: 'Claire Petitmengin (2006) & Havi Carel (2016)',
        claim: 'Second-person elicitation uncovers pre-reflective cognitive micro-gestures, while illness phenomenology exposes chronic breakdown of tacit bodily certainty.',
        transitionWhy: 'Reaches deepest clinical impact in dissecting severe disorders of minimal selfhood.',
      },
      {
        stepNumber: 6,
        label: 'Ipseity-Hyperreflexivity Model & EASE Psychiatry',
        thinkerOrText: 'Louis Sass & Josef Parnas (2003, 2005)',
        claim: 'Early schizophrenia manifests diminished pre-reflective for-me-ness paired with hyperreflexivity—predicting psychotic transitions clinically.',
        transitionWhy: 'Demonstrates phenomenological philosophy saving real diagnostic precision in contemporary medicine.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'arg-husserl-categorial-intuition',
    title: 'Husserl’s Argument for Categorial Intuition Over Sensualist Atomism',
    subfield: SF.brentanoEarlyHusserl,
    proponent: 'Edmund Husserl',
    sourceWork: 'Logical Investigations, Investigation VI (1901), §§40–48',
    premises: [
      '1. Genuine knowledge of empirical truth-claims (e.g., "This gold coin is heavier than that silver coin") requires intuitive fulfillment of the *entire* proposition—not merely of the nouns "gold" and "silver."',
      '2. Purely sensuous perception supplies colors, weights, and shapes, yet provides zero sensory impression corresponding to logical-relational forms like "is," "and," "all," "or," or "heavier-than."',
      '3. Treating those logical forms as mere arbitrary subjective mental habits (Hume) or unintuited mental glue destroys our direct perceptual grip on objective states of affairs (*Sachverhalte*).',
    ],
    bridgeRule:
      'If a propositional element is truth-apt and non-arbitrary yet admits no sensuous correlate, intuitive fulfillment demands a higher-order *founded* act directly presenting that relational form.',
    conclusion:
      'Therefore, human cognition possesses *categorial intuition*: non-sensuous acts founded upon sense-perception that intuitively fulfill states of affairs and logical categories.',
    steelmanVersion:
      'Even Kantian conceptual synthesis grants categories structure experience; Husserl steelmans realism by proving those categories aren’t imposed like blind subjective cookie-cutters onto raw chaos—they are intuitively read off structured reality via founded perception.',
    classicObjection:
      'Analytic empiricists object that logical words like "is" and "and" are merely syncategorematic linguistic connectives, requiring no mysterious quasi-perceptual intuition.',
    counterReply:
      'Husserl replies that you can *understand* the sentence "the paper is yellow" vacuously in the dark (empty signitive speech) versus *verifying* it by looking at the yellow paper—that difference in epistemic fulfillment proves the state of affairs itself becomes intuitively given.',
    seminarDebateMove:
      'Ask your opponent: "When you walk into a room and see that the coffee cup is *beside* the laptop, did you infer *beside-ness* via silent algebra, or see the spatial state of affairs directly?"',
    teachingAnalogy:
      'Think of musical harmony: ears register individual frequencies A and C-sharp, yet hearing the minor-third interval *itself* grasps a higher-order relation founded on, yet irreducible to, separate pitch atoms.',
  },
  {
    id: 'arg-husserl-world-annihilation',
    title: 'Husserl’s World-Annihilation Argument for Transcendental Consciousness',
    subfield: SF.transcendentalEidetic,
    proponent: 'Edmund Husserl',
    sourceWork: 'Ideas I (1913), §§46–49',
    premises: [
      '1. Every transcendent physical thing appears solely through incomplete, perspectival profiles (*Abschattungen*), leaving its future harmony eternally revisable and contingent.',
      '2. It is eidetically conceivable that harmonious perceptual experience suddenly disintegrates into chaotic, mutually cancelling bursts so no stable spatial world can be constituted anymore.',
      '3. Even in that imagined collapse of coherent worldly things, the immanent stream of conscious experiencing itself (*erlebendes Bewusstsein*) remains given non-perspectivally and cannot be doubted away in act.',
    ],
    bridgeRule:
      'Whatever can coherently persist without the other, while the other cannot be meaningfully conceived apart from constitutional correlation to it, holds asymmetric transcendental ontological priority.',
    conclusion:
      'Therefore, the being of transcendent spatial nature is *relative* and contingent upon constituting consciousness, whereas pure transcendental consciousness is *absolute* in the constitutional order.',
    steelmanVersion:
      'Husserl does NOT claim physical stars are literally fabricated out of human brain cells; his strict transcendental claim is that "being an object" gets its sole intelligible sense within possible evidential verification by a conscious stream.',
    classicObjection:
      'Sartre, Merleau-Ponty, and realist critics object that pure chaotic flashes with zero worldly coherence wouldn’t even count as *intentional consciousness* anymore—without transcendent objects, consciousness dissolves into nothing.',
    counterReply:
      'Later Husserl (in Genetic Phenomenology and Crisis) largely concedes that fully coherent personal ego-life requires a harmonious world and other subjects, treating §49 strictly as a hyperbolic limit-case highlighting constitutional asymmetry rather than advocating solitary cosmic disembodiment.',
    seminarDebateMove:
      'Immediately neutralize Berkeleyan caricatures: ask "Notice Husserl said *annihilating world coherence* still leaves *hyletic chaos*—not an empty soul floating without experience."',
    teachingAnalogy:
      'A cinema projector can keep running chaotic flickering static even when no recognizable movie plot holds together on screen—whereas a "film plot" without any possible projection is incoherent.',
  },
  {
    id: 'arg-husserl-time-anti-brentano',
    title: 'Husserl’s Refutation of Phantasy-Based Theories of Time-Consciousness',
    subfield: SF.timePassiveLifeworld,
    proponent: 'Edmund Husserl',
    sourceWork: 'On the Phenomenology of the Consciousness of Internal Time (1928), §§3–12',
    premises: [
      '1. Franz Brentano argued that to hear a melody rather than disconnected notes, imagination (*phantasy*) continuously produces fading present-tense mental images of past notes tagged with a conceptual "past" label.',
      '2. Any phantasy image occurring *right now* is an actual present experience—no matter how faint its intensity or what temporal tag is pasted onto it—and cannot explain how we originally know what "past" even means.',
      '3. Worse, if awareness itself existed only in a razor-thin present point containing present phantasy copies, we could never directly perceive temporal succession or duration itself—only simultaneous chords of present sensations plus fake echoes.',
    ],
    bridgeRule:
      'Direct experiential perception of change/melody requires an inherently temporally extended living present rather than instantaneous snapshots decorated with present images.',
    conclusion:
      'Therefore, the past edge of an ongoing experience is given directly via non-imaginative *retention* (primary memory) built into an extended primal-impression/retention/protention continuum.',
    steelmanVersion:
      'Even modern neurocognitive "working memory buffer" theories fall into Brentano’s trap if they treat remembered bits merely as simultaneous present activations inside a 0-ms snapshot rather than genuine temporal horizonality.',
    classicObjection:
      'Presentist analytic philosophers object that only the instantaneous present exists metaphysically, so storing recent signals in present short-term neural buffers *must* explain how we experience duration.',
    counterReply:
      'Husserl distinguishes physical neural storage (which indeed exists *now* at t2) from phenomenal *givenness*: a present trace inside a neuron wouldn’t feel *past* unless consciousness possessed intrinsic retentional intentionality pointing backward.',
    seminarDebateMove:
      'Challenge a Brentanian or naive buffer theorist: "If notes C, D, and E all sit together in a present mental buffer right now, why don’t you hear a simultaneous C-D-E piano chord instead of a melody?"',
    teachingAnalogy:
      'A shooting star’s visible luminous tail isn’t a collection of little photographs taped beside the head—it is the stretched fading comet-trail continuously marking where the star just passed.',
  },
  {
    id: 'arg-stein-empathy-non-fusion',
    title: 'Edith Stein’s Argument Against Emotional Fusion & Direct Inner Perception',
    subfield: SF.intersubjectivitySocial,
    proponent: 'Edith Stein',
    sourceWork: 'On the Problem of Empathy (1917), Ch. 2',
    premises: [
      '1. Theodor Lipps claims empathy occurs via motor mimicry and psychic *fusion* (merging my feeling with the acrobat’s on a tightrope), while Max Scheler posits direct *inner perception* equally open to self and others.',
      '2. If my awareness literally fused with your pain, there would be only *one* self suffering its own pain—destroying the very interpersonal duality required to recognize *your* distinct suffering.',
      '3. Conversely, if I perceived your grief with the exact same *primordial* immediacy as my own toothache, the fundamental asymmetry between firsthand livedness and foreignness would vanish.',
    ],
    bridgeRule:
      'Authentic empathy must preserve both genuine epistemic access to another subject’s experience AND clear experiential demarcation between self and other.',
    conclusion:
      'Therefore, empathy is a *sui generis* three-stage act whose *act* of empathizing is primordial to me, yet whose *content* remains irreducibly non-primordial (yours, not mine).',
    steelmanVersion:
      'Stein rescues empathy from both cold logical guesswork (analogical inference from behavior) and sloppy emotional boundary-collapse (contagion/fusion), grounding intersubjectivity in rigorous double-sided intentionality.',
    classicObjection:
      'Contemporary mirror-neuron and simulation theorists object that neural motor resonance *does* literally replicate the target’s state internally before attributing it.',
    counterReply:
      'Phenomenologists reply that subpersonal premotor mirroring may causally enable empathy, yet phenomenally you never undergo *your* anger and then project it—you perceive the clenched fist directly *as* your friend’s non-primordial anger.',
    seminarDebateMove:
      'Ask: "If a parent truly felt the *exact* same panic as a drowning child via total fusion, could the parent calmly rescue the child?"—proving empathy needs distance.',
    teachingAnalogy:
      'Reading a vivid score beside a violinist: your act of reading is happening right now inside your eyes (primordial act), while the melody being rendered belongs unmistakably to her strings across the room (non-primordial content).',
  },
  {
    id: 'arg-heidegger-vorhanden-derivative',
    title: 'Heidegger’s Argument That Vorhandenheit Is Derivative From Zuhandenheit',
    subfield: SF.heideggerOntology,
    proponent: 'Martin Heidegger',
    sourceWork: 'Being and Time (1927), §§15–18, 33',
    premises: [
      '1. Traditional ontology assumes entities are encountered first as neutral, meaningless physical chunks (*Vorhandenheit* / present-at-hand substances) onto which humans later paint subjective values or utility.',
      '2. However, detached theoretical staring and propositional assertion ("The hammer weighs 500g") can only single out an object *after* Dasein already dwells within a meaningful referential network (*Bewandtnisganzheit*) of practical tasks.',
      '3. Indeed, bare *Vorhandenheit* empirically surfaces chiefly when fluent practical equipmental coping breaks down (*conspicuousness, obtrusiveness, obstinacy*) or suspends practical involvement artificially.',
    ],
    bridgeRule:
      'If mode B cannot arise or become intelligible without presupposing prior immersion in mode A—and appears systematically via privative breakdown of A—then A is ontologically prior to B.',
    conclusion:
      'Therefore, practical readiness-to-hand (*Zuhandenheit*) and the pre-predicative hermeneutic "as" are ontologically primary; detached theoretical *Vorhandenheit* is a derivative modification.',
    steelmanVersion:
      'Heidegger never denies that chemical or physical measurements are objectively true of the broken hammer—he proves only that *meaningless raw matter* is an abstract epistemological achievement won by stripping away everyday worldhood, not the baseline fabric of experience.',
    classicObjection:
      'Scientific realists object that stars and tectonic plates existed as physical present-at-hand objects billions of years before human carpenters ever picked up hammers.',
    counterReply:
      'Heidegger distinguishes *ontic* causal history (of course stars predate humans!) from *ontological intelligibility* (Being as significance): entities *within* the world can show up as "stars existing billions of years prior" solely within Dasein’s disclosed temporal world-horizon.',
    seminarDebateMove:
      'Spring the standard realist trap cleanly: say "Wait—you’re confusing *entities* predating humans with *meaningful intelligibility* predating Dasein; Heidegger grants the first completely while explaining the second!"',
    teachingAnalogy:
      'Nobody listens to individual air-pressure sine waves first and constructs a friend’s joke afterward; you hear meaningful laughter immediately, and notice bare acoustic waveforms only when a bad microphone screeches.',
  },
  {
    id: 'arg-sartre-bad-faith-anti-freud',
    title: 'Sartre’s Translucency Critique of the Freudian Unconscious Censor',
    subfield: SF.existentialEmbodied,
    proponent: 'Jean-Paul Sartre',
    sourceWork: 'Being and Nothingness (1943), Part I, Ch. 2 ("Bad Faith")',
    premises: [
      '1. To explain how people deceive themselves without consciously lying, Freud splits the psyche into Id (repressed impulse), Ego, and a mediating Censor keeping painful truths out of awareness.',
      '2. Yet to block *precisely* threatening sexual or cowardly desires while letting harmless thoughts pass, the Censor must first recognize and evaluate what it is hiding—meaning the Censor itself must be *conscious* of the repressed truth.',
      '3. Placing a second hidden homunculus inside the psyche merely reproduces the paradox of knowing-and-not-knowing inside the Censor while falsely stripping the person of responsibility.',
    ],
    bridgeRule:
      'An explanatory mechanism that secretly re-imports the very intentional awareness it claims to eliminate into an unconscious sub-agent collapses into circularity.',
    conclusion:
      'Therefore, self-deception must be explained within *one* unified translucent consciousness as *bad faith* (*mauvaise foi*)—exploiting the ambiguous gap between facticity and transcendence.',
    steelmanVersion:
      'Sartre isn’t denying humans have unexamined pre-reflective behaviors or murky self-evasions—he replaces "blind mechanical Id-pushes" with an existential psychoanalysis tracing how unified freedom invents dishonest projects to evade anguish.',
    classicObjection:
      'Contemporary cognitive neuroscientists and psychoanalysts object that empirical split-brain and subliminal priming studies show genuine *non-conscious* subpersonal cognitive filtering without any conscious homunculus.',
    counterReply:
      'Phenomenologists concede subpersonal neural filtering exists causally, yet note Sartre targets *intentional, personal-level self-deception* (e.g., convincing oneself an unwanted romantic advance is "pure intellectual dialogue")—where moral ambiguity, not blind reflex, explains the evasion.',
    seminarDebateMove:
      'Pin the Freudian defender to the Censor’s dilemma: "How does your unconscious bouncer know whom to bounce at the nightclub door without inspecting every guest’s ID first?"',
    teachingAnalogy:
      'Trying to hide an awkward truth from yourself using an "unconscious censor" is like hiring a security guard inside your own brain and giving him the secret password so you can pretend you forgot it.',
  },
  {
    id: 'arg-beauvoir-situated-liberation',
    title: 'Beauvoir’s Argument That Moral Freedom Demands Willing Others Free',
    subfield: SF.existentialEmbodied,
    proponent: 'Simone de Beauvoir',
    sourceWork: 'The Ethics of Ambiguity (1947), Part I & II',
    premises: [
      '1. Human existence discloses the world as meaningful solely through an open-ended project toward future possibilities (transcendence) anchored in a concrete situation (facticity).',
      '2. My own projects and values achieve genuine objective reality and open future *only* insofar as other free subjects take up, recognize, and extend those meanings beyond my finite life.',
      '3. Treating other humans as inert tools or locking them inside oppressive immanence destroys the very free intersubjective world that gives my own freedom concrete significance and open horizon.',
    ],
    bridgeRule:
      'Because human meaning-disclosure is intersubjectively co-constituted rather than solipsistic, undermining the existential agency of others self-undermines one’s own moral freedom.',
    conclusion:
      'Therefore, to will oneself genuinely free in good faith logically and ethically entails willing the concrete liberation of all others (*power* alongside bare *freedom*).',
    steelmanVersion:
      'Unlike Kant’s purely formal universalization of maxims, Beauvoir derives universal solidarity directly from existential phenomenology: without an open community of free peers, a tyrant’s "freedom" ossifies into sterile egoistic stagnation.',
    classicObjection:
      'Egoists or early Sartrean individualists object that a clever master can enjoy rich creative projects at the expense of enslaved subjects without caring whether those subjects are free.',
    counterReply:
      'Beauvoir replies (echoing and transforming Hegel’s master-slave dialectic) that forced obedience produces hollow mimicry, not authentic recognition—and worse, the master lives in bad faith by ignoring the concrete *situational* fragility shared across all mortal human flesh.',
    seminarDebateMove:
      'Contrast Sartre 1943 with Beauvoir 1947 in debate: show how Beauvoir turns existentialism from solitary defiance into structural political responsibility without sacrificing personal agency.',
    teachingAnalogy:
      'An author writing a masterwork while burning every library and banning literacy destroys the very living readership capable of keeping the book alive as meaningful art.',
  },
  {
    id: 'arg-derrida-retention-autoaffection',
    title: 'Derrida’s Deconstruction of Pure Auto-Affection via Husserlian Retention',
    subfield: SF.alterityHermeneutics,
    proponent: 'Jacques Derrida',
    sourceWork: 'Speech and Phenomena (La Voix et le phénomène, 1967), Ch. 5–6',
    premises: [
      '1. In Logical Investigation I, Husserl attempts to isolate pure self-present ideal meaning (*Ausdruck*) inside solitary silent inner monologue (*s’entendre-parler*), completely shielded from worldly empirical signs (*Anzeichen*).',
      '2. Yet Husserl’s own *Internal Time-Consciousness* demonstrates that no "living present" exists as a self-contained instant: every present phase essentially incorporates *retention* of a non-present just-past and *protention* of an absent future.',
      '3. Moreover, for an ideal meaning to remain identical across repetitions, it must possess *iterability*—meaning repeatability in the absence of the original speaker or immediate sensory intuition.',
    ],
    bridgeRule:
      'If the very condition making silent self-presence possible (retentional spacing and ideal repeatability) constitutively introduces non-presence and alterity inside the "now," pure unmediated self-presence is impossible.',
    conclusion:
      'Therefore, silent *expression* is already structurally contaminated by indicative *trace* and temporal deferral (*différance*); Husserl’s voice fails to escape the metaphysics of presence.',
    steelmanVersion:
      'Derrida doesn’t arbitrarily bash Husserl from outside—he celebrates Husserl as the sharpest philosopher of presence precisely because Husserl’s own honest time-analyses supply the exact tools that undo pure instantaneous self-presence.',
    classicObjection:
      'Dan Zahavi and Husserlian scholars object that Derrida conflates *retention* (direct non-representational awareness of the fading past inside the living present) with *re-presentation* (*Vergegenwärtigung* / indicative sign-use).',
    counterReply:
      'Derridians respond that even if retention isn’t a photographic picture-sign, Husserl himself describes retention as introducing *alterity* ("non-now") directly into the living origin of presence—precisely what *différance* names.',
    seminarDebateMove:
      'Force clarity on *Speech and Phenomena* by noting both halves: Derrida relies heavily on Husserl’s 1905–1910 time lectures to undermine Husserl’s 1901 solitary-monologue boundary.',
    teachingAnalogy:
      'Try listening to the word "now" inside silent inner speech with zero temporal span: without holding the "n" as fading trace while arriving at "ow," there is no heard meaning at all—silence cannot hear itself without spacing.',
  },
  {
    id: 'arg-varela-mutual-constraints',
    title: 'Varela’s Mutual-Constraints Argument for Neurophenomenology',
    subfield: SF.neurophenomenologyMind,
    proponent: 'Francisco Varela',
    sourceWork: '"Neurophenomenology: A Methodological Remedy for the Hard Problem" (1996)',
    premises: [
      '1. Purely third-person neuroscientific reduction treats brain states as sole explanans while dismissing subtle first-person differences as noisy "anecdotal" bias—leaving an unbridged explanatory gap (Chalmers’s Hard Problem).',
      '2. Conversely, armchair phenomenology divorced from empirical brain dynamics misses how subpersonal oscillatory synchrony and embodied action physically constrain lived temporal invariants.',
      '3. When participants are systematically trained in phenomenological reduction/epoché, disciplined first-person experiential reports reliably partition noisy EEG/fMRI variance into lawful neural phase-synchrony signatures (and neural constraints refine phenomenological categories).',
    ],
    bridgeRule:
      'When first-person structural invariants and third-person dynamical brain patterns mutually illuminate and predict one another without collapsing either domain, a pragmatic methodological bridge dissolves theoretical paralysis.',
    conclusion:
      'Therefore, disciplined *reciprocal constraints* between first-person phenomenology and neurodynamics—not metaphysical reduction or dualist stalemate—offer the most productive remedy for consciousness science.',
    steelmanVersion:
      'Varela doesn’t pretend EEG synchrony *deduces* why red looks red metaphysically; instead, he argues the "Hard Problem" softens once we abandon crude static brain-state correlations and build rigorous first-person / dynamical-systems co-determination.',
    classicObjection:
      'Pure transcendental Husserlians warn that treating phenomenological invariants as empirical variables alongside EEG rhythms commits "transcendental psychologism," while hard reductionists dismiss trained introspection as demand-characteristic bias.',
    counterReply:
      'Varela and Thompson reply: (1) neuro-phenomenology deploys *empirical phenomenological psychology* explicitly in non-reductive dialogue without claiming neurons create ideal logical validity; (2) empirical trials (Lutz et al. 2002) predicted objective reaction-time and EEG synchrony *before* stimulus onset, proving phenomenological reports tracked real dynamical priors rather than post-hoc confabulation.',
    seminarDebateMove:
      'Cite the empirical punchline from Lutz, Lachaux, Martinerie & Varela (2002): trained first-person attentional categories explained trial-to-trial EEG variability scientists had thrown out as random noise for decades.',
    teachingAnalogy:
      'Training pilots in meteorological terminology transforms blurry static weather radar into precise predictions—pairing fine-tuned qualitative recognition with quantitative instrumentation.',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'proto-eidetic-variation-and-mereology',
    title: 'Eidetic Variation & Mereological Boundary Audit',
    subfield: SF.transcendentalEidetic,
    purpose:
      'A 5-phase Husserlian diagnostic workflow for separating contingent empirical accidents from essential a priori invariants (*eidos*) and exposing mereological category errors (dependent *moments* treated as separable *pieces*).',
    steps: [
      {
        phase: '1. Fix the Concrete Starting Exemplar',
        operation:
          'Select one clear, intuitively given instance of the phenomenon under investigation (e.g., a visual color patch, a moral promise, a musical melody, or a spatial solid).',
        edgeCaseFailure:
          'Starting from vague verbal hearsay or speculative theory instead of a vivid concrete intuition (violating Husserl’s Principle of All Principles).',
      },
      {
        phase: '2. Run Free Imaginative Variation',
        operation:
          'Systematically alter contingent attributes in phantasy—size, sensory medium, cultural setting, scale—while tracking whether the phenomenon remains recognizably that same kind.',
        edgeCaseFailure:
          'Mistaking familiar everyday statistical averages (empirical induction) for absolute imaginative limits.',
      },
      {
        phase: '3. Identify the Invariant Rupture Floor (Eidos)',
        operation:
          'Isolate the precise boundary where further variation annihilates the kind (e.g., removing temporal succession destroys melody; removing spatial profiles destroys spatial solids).',
        edgeCaseFailure:
          'Conflating *nonsense* (Unsinn—ungrammatical word salad) with *counter-sense* (Widersinn—grammatical yet eidetically impossible combinations like "round square").',
      },
      {
        phase: '4. Run the Mereological Piece-vs.-Moment Test',
        operation:
          'Ask whether the isolated features can exist detached on their own (*independent pieces*, like a chair leg) or require mutual grounding (*dependent moments* in *Fundierung*, like color and extension).',
        edgeCaseFailure:
          'Reifying a dependent moment (like conscious pain-feelings or redness) into a self-standing atomistic mental brick.',
      },
      {
        phase: '5. Check Historical & Cultural Sedimentation',
        operation:
          'Audit whether any claimed "universal necessity" merely reflects unexamined *Heimwelt* habits or linguistic sedimentations rather than true eidetic structure.',
        edgeCaseFailure:
          'Confusing provincial cultural familiarity ("how my group always does X") with timeless universal essence.',
      },
    ],
    workedCase: {
      scenario:
        'A philosopher of mind claims: "Color qualia are pure atomic mental bricks inside consciousness that could exist all by themselves in an empty void without any spatial extent, shape, or temporal horizon."',
      diagnosis:
        'Applying the protocol catches two immediate failures: (1) Under Step 2–3 (imaginative variation), try visualizing red stripped of *all* spatial extension, boundary, or figure-ground contrast—visual red collapses instantly, proving extension is an essential eidetic co-condition of color (Logical Investigations III); (2) Under Step 4 (mereological audit), color is a dependent *moment* (*Fundierung*) founded upon spatial extension and temporal retention, NEVER a detachable independent *piece*.',
    },
    applyInDebateOrTeaching:
      'Use this 5-step audit whenever someone floats "atomistic qualia" or "conceivable disembodied triangles"—test whether they confused *grammatical conceivability* with genuine *eidetic intuitability*.',
  },
  {
    id: 'proto-time-passive-genetic-excavation',
    title: 'Genetic Excavation of Time-Flow, Passive Allure & Sedimentation',
    subfield: SF.timePassiveLifeworld,
    purpose:
      'A 5-phase genetic-phenomenological protocol for uncovering how seemingly "instantaneous" conscious judgments rest upon hidden temporal retention/protention, passive associative salience, kinesthesia, and sedimented cultural habits.',
    steps: [
      {
        phase: '1. Deconstruct the Myth of the Isolated "Now"',
        operation:
          'Inspect the living present into its three interwoven vectors: primal impression (actual edge), passive retention (fading tail), and open protention (imminent anticipation).',
        edgeCaseFailure:
          'Confusing involuntary immediate retention with active explicit memory recall (Wiedererinnerung).',
      },
      {
        phase: '2. Trace Double Intentionality',
        operation:
          'Separate *Querintentionalität* (tracking the enduring worldly melody or sentence) from *Längsintentionalität* (the stream’s non-objectifying continuity with itself).',
        edgeCaseFailure:
          'Inventing a redundant higher-order meta-observer to glue successive moments together.',
      },
      {
        phase: '3. Excavate Passive Synthesis & Affection',
        operation:
          'Identify pre-egoic contrast, figure-ground prominence, and affective allure (*Affektion*) that pulled attention before any active judgment occurred.',
        edgeCaseFailure:
          'Assuming "passive" means blind unconscious neuron-firing rather than pre-reflective intentional allure.',
      },
      {
        phase: '4. Map Kinesthetic "If–Then" Covariation',
        operation:
          'Trace how bodily micro-movements (eye saccades, turning a cup, leaning closer) systematically motivate which unseen spatial horizons unfold next.',
        edgeCaseFailure:
          'Treating perception as motionless camera snapshots delivered to a passive spectator.',
      },
      {
        phase: '5. Audit Sedimentation vs. Reactivation',
        operation:
          'Determine whether the subject’s current grasp rests on living originary evidence or blind *sedimented* jargon/formulas needing Crisis-style reactivation.',
        edgeCaseFailure:
          'Reciting mathematical or theoretical labels (*Technisierung*) while forgetting the lifeworld evidence they depend upon.',
      },
    ],
    workedCase: {
      scenario:
        'An engineer insists: "Recognizing a red traffic light turning yellow is an instantaneous 0-millisecond computational snapshot followed by applying an explicit rational rule from memory."',
      diagnosis:
        'Genetic excavation exposes three layers the engineer missed: (1) *Time-flow*: seeing a light *change* from green to yellow requires continuous retention of green inside the yellow impression plus driving protention (otherwise you’d just see static yellow without "change"); (2) *Passive allure*: the sudden spectral shift triggers involuntary affective salience before deliberative rule-checking; (3) *Habitual sedimentation*: experienced drivers brake fluidly via sedimented motor-kinesthetic habits before reciting traffic code sentences.',
    },
    applyInDebateOrTeaching:
      'Deploy this protocol against static "mental snapshot" models in AI and cognitive science: challenge opponents to explain *change perception* (hearing music or watching motion) without retentional spread.',
  },
  {
    id: 'proto-intersubjective-empathy-look-audit',
    title: 'Empathy, Contagion, Typification & The Look Differential Protocol',
    subfield: SF.intersubjectivitySocial,
    purpose:
      'A 5-phase intersubjective diagnostic distinguishing genuine phenomenological empathy, emotional contagion, social typification, Sartrean objectification, and Levinasian ethical encounter.',
    steps: [
      {
        phase: '1. Separate Contagion/Fusion from Genuine Empathy',
        operation:
          'Test whether the subject preserves awareness of the boundary between self and other (Stein’s non-primordial content, Scheler’s *Mitgefühl*) or merely catches an anonymous mood (*Gefühlsansteckung*).',
        edgeCaseFailure:
          'Celebrating crowd panic, algorithmic rage-contagion, or boundary-erasing codependence as "high empathy."',
      },
      {
        phase: '2. Audit Direct Perception vs. Mindreading Inference',
        operation:
          'Check whether the Other’s distress or joy is read directly in expressive gesture/posture (Scheler, Gallagher’s Interaction Theory) or reconstructed via detached third-person guesswork.',
        edgeCaseFailure:
          'Assuming every social encounter runs hidden syllogistic "Theory of Mind" puzzles.',
      },
      {
        phase: '3. Locate the Schutzian Social Realm',
        operation:
          'Classify whether interaction occurs in concrete face-to-face reciprocal time (*Umwelt* We-relation) or via anonymous institutional roles (*Mitwelt* typifications).',
        edgeCaseFailure:
          'Forcing sterile bureaucratic typifications onto intimate face-to-face vulnerability, or assuming face-to-face warmth suffices for macro-justice.',
      },
      {
        phase: '4. Diagnose Sartrean Gaze vs. Beauvoirian Reciprocity',
        operation:
          'Detect whether another’s gaze freezes the subject into alienated shame (*le regard*) or opens mutual recognition supporting shared freedom (Beauvoir, Merleau-Ponty).',
        edgeCaseFailure:
          'Treating every interpersonal look as permanent zero-sum warfare (early Sartre) or denying power asymmetries (naive romanticism).',
      },
      {
        phase: '5. Test for Levinasian Ethical Interruption',
        operation:
          'Ask whether conceptual labels are swallowing the stranger into *Totality*—or whether the Face interrupts calculation with non-symmetrical responsibility balanced by *the Third*.',
        edgeCaseFailure:
          'Reducing ethics purely to reciprocal contractual bargaining while ignoring the vulnerable stranger.',
      },
    ],
    workedCase: {
      scenario:
        'A social media researcher claims: "Online outrage threads show hyper-empathy because thousands immediately feel furious watching one stranger’s short clip—giving everyone direct access to the poster’s inner psyche."',
      diagnosis:
        'Running the 5-step differential reveals: (1) Under Step 1, viral rage exhibits *Schelerian emotional contagion* (catching affective heat without tracking the specific Other’s distinct situation) rather than Steinian three-stage empathy; (2) Under Step 3, anonymous online feeds collapse *Umwelt* reciprocal correction into rigid *Mitwelt* caricatures/typifications; (3) Under Step 5, reducing strangers to partisan avatars exhibits Levinasian *Totality* rather than vulnerable Face-to-Face encounter.',
    },
    applyInDebateOrTeaching:
      'Use this checklist whenever tech pundits confuse "affective virality" or "AI chatbot simulation" with genuine phenomenological empathy.',
  },
  {
    id: 'proto-existential-tool-angst-audit',
    title: 'Heideggerian Breakdown, Das Man & Care-Structure Diagnosis',
    subfield: SF.heideggerOntology,
    purpose:
      'A 5-phase operational workflow for diagnosing human situations using Heidegger’s existential analytic—moving from workshop involvement and public conformity through mood/breakdown to Care and authenticity.',
    steps: [
      {
        phase: '1. Map the Equipmental Totality (Zuhandenheit)',
        operation:
          'Describe the practical "in-order-to" and "for-the-sake-of-which" web before abstracting objects into neutral geometric properties (*Vorhandenheit*).',
        edgeCaseFailure:
          'Starting from isolated physical nouns ("a metal cylinder") instead of lived workshop involvement.',
      },
      {
        phase: '2. Spot the Breakdown Mode',
        operation:
          'Classify any disruption across §16’s triad: *conspicuousness* (broken tool), *obtrusiveness* (missing tool), or *obstinacy* (stubborn obstacle blocking work).',
        edgeCaseFailure:
          'Blaming personal moodiness instead of seeing how breakdown reveals normally silent world-structures.',
      },
      {
        phase: '3. Audit Das Man & Solicitude Mode',
        operation:
          'Check whether language and choices merely echo anonymous *das Man* (*Gerede/Neugier*), and whether care for others operates as dominating *leaping-in* or liberating *leaping-ahead* (*Fürsorge*).',
        edgeCaseFailure:
          'Mistaking contrarian rebellion or hermit isolation for genuine Heideggerian authenticity.',
      },
      {
        phase: '4. Separate Specific Fear from Existential Angst',
        operation:
          'Test whether distress targets a specific inner-worldly threat (*Furcht*) or dissolves the entire meaningful network (*Angst*), exposing uncanny freedom (*Unheimlichkeit*).',
        edgeCaseFailure:
          'Medicalizing ontological *Angst* solely into neurotransmitter imbalance without examining existential collapse of significance.',
      },
      {
        phase: '5. Synthesize Ecstatic Care (Sorge) & Temporality',
        operation:
          'Trace how future projection (ahead-of-itself), thrown past heritage (already-in), and present absorption interlock—asking whether finite Being-toward-death clarifies resolute action.',
        edgeCaseFailure:
          'Flattening existential time into linear calendar deadlines ("vulgar now-time").',
      },
    ],
    workedCase: {
      scenario:
        'A burnout mentor tries to rescue an overwhelmed PhD student by rewriting her entire thesis outline for her, insisting: "You shouldn’t feel existential dread about your career—just memorize what everyone in the department calls a hot topic!"',
      diagnosis:
        'Heideggerian audit reveals three stacked errors: (1) Under Step 3, rewriting the student’s thesis exemplifies inauthentic *leaping-in solicitude* (*einspringend*), stealing her own Care rather than *leaping-ahead* (*vorausspringend*); (2) Recommending "what everyone calls hot" pushes deeper into *das Man* idle talk (*Gerede*); (3) Under Step 4, silencing existential *Angst* denies the exact uncanny clearing that could free her to confront finite choices authentically.',
    },
    applyInDebateOrTeaching:
      'Use this 5-phase map in pedagogy, AI-assistant design, and ethics—asking whether a helpful system *leaps in* (atrophying human agency) or *leaps ahead* (returning agency to the user).',
  },
  {
    id: 'proto-neurophenomenological-experimental-design',
    title: 'Neurophenomenological & Front-Loaded Experimental Design Protocol',
    subfield: SF.neurophenomenologyMind,
    purpose:
      'A 5-phase empirical-philosophical bridge protocol showing how to translate phenomenological invariants cleanly into testable cognitive neuroscience, psychiatric assessment, and micro-phenomenological interviews without reductive psychologism.',
    steps: [
      {
        phase: '1. Select a Validated Phenomenological Distinction',
        operation:
          'Isolate a crisp structural contrast from phenomenological analysis (e.g., sense of agency vs. ownership, retention vs. recollection, minimal ipseity vs. narrative self, *Greifen* vs. *Zeigen*).',
        edgeCaseFailure:
          'Importing vague pop-words ("vibes," "self-esteem") lacking clear structural criteria.',
      },
      {
        phase: '2. Choose Front-Loaded vs. Trained First-Person Strategy',
        operation:
          'Decide whether to embed the contrast directly into task design (*front-loaded phenomenology* per Gallagher) OR train subjects in micro-phenomenological evocation/epoché (Varela, Petitmengin).',
        edgeCaseFailure:
          'Forcing untrained subjects to speculate conceptually about *why* they acted ("satellite judgments") during post-trial questionnaires.',
      },
      {
        phase: '3. Establish Mutual Constraints With Dynamical Measures',
        operation:
          'Pair refined first-person clusters with time-resolved neurobehavioral signatures (EEG gamma synchrony, motor readiness potentials, kinematic trajectories, EASE clinical sub-scores).',
        edgeCaseFailure:
          'Collapsing individual trial heterogeneity into grand-average brain blobs that erase experiential differences.',
      },
      {
        phase: '4. Guard Against Transcendental Psychologism',
        operation:
          'Interpret neural findings as illuminating *empirical realization conditions* and *bodily vulnerabilities*—never claiming MRI voxels "refute" ideal logical validity or first-person reality.',
        edgeCaseFailure:
          'Claiming "since agency correlated with parietal cortex, conscious agency is an illusion" (eliminative category error).',
      },
      {
        phase: '5. Run Clinical & Embodied Feedback Verification',
        operation:
          'Cross-check findings against lesion dissociations (Schneider, Ian Waterman) or psychopathology (EASE prodromal schizophrenia, depressed desynchronization) to verify ecological validity.',
        edgeCaseFailure:
          'Building lab theories solely from immobile supine fMRI tasks that ignore active sensorimotor coupling.',
      },
    ],
    workedCase: {
      scenario:
        'A neuroimaging team plans an fMRI study on "Free Will and Selfhood" simply by telling untrained undergraduates to squeeze a rubber ball whenever they "feel a conscious urge" and subtracting baseline scans.',
      diagnosis:
        'Applying the protocol catches severe design flaws: (1) Under Step 1, "conscious urge" conflates *sense of ownership*, *sense of agency*, and retrospective narrative attribution; (2) Under Step 2, without either front-loaded contrasts (comparing passive hydraulic movement vs. active initiation) or Petitmengin-style elicitation separating genuine pre-reflective readiness from post-hoc guessing, subjects confabulate; (3) Under Step 4, finding neural precursors earlier than verbal report measures *doesn’t* abolish lived agency—it reflects temporal horizons and passive synthesis.',
    },
    applyInDebateOrTeaching:
      'Use this workflow whenever discussing Libet’s readiness potential, schizophrenia biomarkers, or AI consciousness tests—demonstrating how phenomenology upgrades empirical science from inside experimental design.',
  },
];

export const addedWisdom: string[] = [
  'Brentano’s "intentional in-existence" names mental object-directedness—Latin *in-esse* ("existing in" the act’s reference), never non-existence.',
  'Twardowski and Bolzano freed intentionality from mental containers: act, ideal content/sense, and intended object never collapse into one mini-picture in the skull.',
  'Husserlian mereology proves color is an inseparable dependent *moment* of extension, while categorial intuition lets us directly fulfill relational states of affairs ("the paper *is* white").',
  'The West vs. East Coast noema debate hinges on one pivot: is noema an abstract Fregean mediator standing before the world, or the worldly object itself inspected *strictly as intended* under epoché?',
  'Cartesian Meditations §6 splits indubitability from infallibility: transcendental self-evidence can be *apodictic* without being exhaustively *adequate*.',
  'Husserlian epoché puts the natural attitude’s naive existence-posit out of action to examine appearance—never negating or doubting reality like Descartes.',
  'Even God cannot see all six sides of a spatial die without *Abschattungen* (profiles): one-sided perspectival horizonality is an eidetic law of spatiality, not weak eyesight.',
  'Longitudinal intentionality (*Längsintentionalität*) in time-consciousness unifies the living stream from within, eliminating any infinite regress of meta-observers.',
  'Passive synthesis shows that before active judgment arrives, temporal flow, sensory contrast, and kinesthetic "I can" already organize an alluring world.',
  'Husserl’s *Ideas II* grounded Merleau-Ponty’s double-touch *Leib* analysis decades before Merleau-Ponty published—proving mature Husserl was neither disembodied nor ahistorical.',
  'Edith Stein and Max Scheler prove true empathy preserves the boundary between self and other—whereas crowd panic and viral outrage are blind *emotional contagion*.',
  'Alfred Schutz’s social phenomenology distinguishes immediate reciprocal *Umwelt* We-relations from anonymous *Mitwelt* institutional typifications.',
  'Heidegger’s ontological difference warns against turning Being into a big invisible super-entity: Being is the horizon of intelligibility, never one more *being* (*Seiendes*).',
  'Dasein’s *Befindlichkeit* (mood), *Verstehen* (projection), and *Rede* (discourse) are equiprimordial—moods are world-disclosing lenses, not private brain juice.',
  'Authenticity in Heidegger never means fleeing society into solitary heroism; it means owning up lucidly to thrown finitude, null-basis guilt, and shared *das Man* possibilities.',
  'Sartre refutes Freud’s unconscious censor with one question: how could a blind censor know *which* painful memory to hide without already consciously recognizing it?',
  'Simone de Beauvoir exposes early Sartre’s blind spot: internal *freedom* persists even in chains, yet structural oppression destroys concrete *power*—requiring us to will others free.',
  'Merleau-Ponty’s late ontology of *Flesh* (*la chair*) overcomes his own earlier subject-object traces through touching-touched reversibility separated by *écart*.',
  'Emmanuel Levinas’s *Otherwise than Being* shifts from *Totality*’s Face to the Saying (*le Dire*) interrupting the Said (*le Dit*)—and introduces *the Third* so infinite responsibility still yields justice.',
  'Varela, Gallagher, Sass, and Parnas prove phenomenology isn’t anti-science: front-loaded design and EASE minimal-self interviews sharpen both cognitive neuroscience and early psychiatric diagnosis.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'teach-brentano-categorial-intuition',
    topic: 'From Brentano’s Intentionality to Husserl’s Categorial Intuition',
    subfield: SF.brentanoEarlyHusserl,
    noviceExplanation:
      'Think of consciousness not as a locked storage chest stuffed with mental selfies, but as a beam of attention always aimed out at the world—looking at a mug, worrying about tomorrow’s flight, or thinking about prime numbers. Early Husserl asked two game-changing questions: first, why aren’t mathematical truths just accidental quirks of human brain wiring (anti-psychologism)? Second, when you see "that the coffee cup IS empty," your eyes have cones for black ceramic and empty air—but what perceives the word "IS"? Husserl answered that we have a higher-order relational grasp (*categorial intuition*) letting us directly register states of affairs, not just colored pixels.',
    expertDefense:
      'Against Humean/empiricist atomism and Fregean anti-psychologistic formalism alike, Husserl’s *Logical Investigations* (I, III, V, VI) accomplishes two structural breakthroughs: first, splitting real psychological *act* from ideal *act-matter/sense* and *object* (refining Twardowski and Bolzano) prevents immanent representationalism without collapsing truth into empirical neuropsychology; second, grounded mereological *Fundierung* and categorial intuition provide an epistemic theory of truth-fulfillment (*Evidenz*) showing how relational logical forms are intuited as *founded moments* upon sensibility—the exact breakthrough Heidegger praised for reopening the question of Being.',
    socraticSequence: [
      'When you imagine a golden mountain that doesn’t exist, must there be a tiny golden mountain hovering inside your skull—or can an intentional arrow aim without hitting an existing target?',
      'If logic like "nothing can be P and not-P" merely reported average human brain wiring, what happens to the truth of the claim "all logic is just human brain bias"?',
      'Look at a white sheet of paper: you can point to the white color and the flat sheet—where do you point for the *"is"* in "the paper *is* white"?',
    ],
    memorableAnalogy:
      'A telescope aimed at Jupiter has optical lenses inside the tube (*content/matter*), yet you aren’t looking *at* tiny glass moons inside the lens—you are looking *through* them at the planet; and seeing Jupiter *beside* its moon adds a spatial relation founded on both dots.',
    commonAudienceTrap:
      'Assuming Brentano’s "intentional inexistence" means objects literally exist inside the head, or assuming Husserl thought mathematical Platonism replaces empirical perception.',
  },
  {
    id: 'teach-epoche-and-reduction',
    topic: 'Epoché, Bracketing & Eidetic Variation Without Mysticism',
    subfield: SF.transcendentalEidetic,
    noviceExplanation:
      'People hear "phenomenological reduction" and picture shutting your eyes in a dark room to doubt whether chairs exist. That is Descartes, NOT Husserl! Performing the *epoché* simply means pausing our automatic everyday habit of taking physical existence for granted—putting that premise in brackets like a careful accountant—so we can inspect *how* a chair shows up as solid, 3D, usable, and familiar even though your eyes only ever capture one side at a time. Then, using imagination (*eidetic variation*), we test which features are merely accidental (wood vs. plastic) and which are essential to being a spatial object at all.',
    expertDefense:
      'Husserl’s *Ideas I* (§§24, 31–34, 41–44, 70) and *Crisis* (§§40–43) defend the transcendental reduction precisely against mundane empirical introspection: bracketing leaves every perceptual profile, value, and horizon intact while neutralizing the *general thesis of the natural attitude* so constitutive correlation becomes thematic. Crucially, distinguishing the *psychological reduction* (which still presupposes an embodied human brain inside nature) from the *transcendental reduction* protects philosophy from *transcendental psychologism*, while East Coast interpreters (Drummond, Sokolowski) confirm noema names the world-object strictly *as intended*, never a representational screen.',
    socraticSequence: [
      'Hold a coffee mug right in front of you: do your retinas literally receive all 360 degrees at once, or do you nonetheless see a solid hollow 3D mug instead of a curved 2D sticker?',
      'If you put your assumption "this mug is made of real ceramic" into brackets without denying it, do the mug’s color, shadows, and grab-affordances disappear?',
      'In imagination, change the mug’s color, size, and material—what happens if you try removing *all* spatial perspective profiles (*Abschattungen*) at once?',
    ],
    memorableAnalogy:
      'Epoché is like a cinematographer stepping out of being lost in a thriller’s plot—without turning off the projector—specifically to notice the camera angles, lighting horizons, and cuts making the scene feel real.',
    commonAudienceTrap:
      'Confusing Husserlian bracketing with Pyrrhonian or Cartesian doubt ("maybe I’m dreaming/brain-in-a-vat"), or equating eidetic variation with taking an opinion poll.',
  },
  {
    id: 'teach-time-passive-lifeworld',
    topic: 'Time-Consciousness, Passive Synthesis & The Forgotten Lifeworld',
    subfield: SF.timePassiveLifeworld,
    noviceExplanation:
      'Why do you hear a continuous three-note melody instead of three lonely disconnected beeps? Because your conscious "now" isn’t a zero-width razor blade—it carries a fading comet-tail of the note that just slipped past (*retention*) and leans silently toward the next note (*protention*). Even before you actively decide to think about anything, this temporal stream, bodily movement, and sensory contrast (*passive synthesis*) quietly weave a meaningful scene—the shared, everyday *Lifeworld* (*Lebenswelt*) that mathematical physics depends on yet often forgets when mistaking abstract equations for the whole of reality.',
    expertDefense:
      'Across *Internal Time-Consciousness* (§39), *Passive and Active Synthesis*, *Ideas II*, and *Crisis* (§§9, 33–38, 53), Husserl overturns static intellectualism from within: *Längsintentionalität* solves the self-unification of conscious streaming without Higher-Order Thought regresses; *Affektion* and kinesthetic motivation demonstrate pre-predicative bodily constitution; and Appendix III ("Origin of Geometry") reveals how ideal objectivity requires written *sedimentation* yet suffers *Technisierung* unless reactivated against the pre-scientific *Lebenswelt*—culminating in the Paradox of Subjectivity (§53) mediating empirical humanity and transcendental intersubjectivity.',
    socraticSequence: [
      'Listen to the first three notes of Beethoven’s Fifth: if your brain only held a frozen 0-millisecond slice at note three, could you ever experience *musical motion*—even with a photographic memory copy?',
      'Suppose a sudden loud clap pulls your head left before you form the thought "What was that?": was that pre-reflective pull meaningless reflex physics or already organized salience?',
      'When Galileo replaced rough tables and sunsets with frictionless triangles and wavelengths, could a physicist calibrate a single lab instrument without first trusting ordinary lived sight and touch?',
    ],
    memorableAnalogy:
      'Galilean science without the *Lebenswelt* is like building an ultra-detailed topographic map and then insisting the paper grid lines are real while mountains, rivers, and hikers are mere subjective illusions.',
    commonAudienceTrap:
      'Treating Husserlian *retention* as voluntary retrospective memory recall, or caricaturing Husserl’s *Crisis* as "anti-science" rather than a critique of forgetting science’s lived perceptual foundation.',
  },
  {
    id: 'teach-empathy-intersubjectivity',
    topic: 'Empathy, Emotional Contagion & Social Typifications',
    subfield: SF.intersubjectivitySocial,
    noviceExplanation:
      'We toss around the word "empathy" for everything from catching someone’s yawn to genuinely comforting a grieving friend—and critics accuse phenomenology of trapping us inside one lonely skull. Early phenomenologists actually sorted this out cleanly! Edith Stein showed true empathy preserves a healthy line between *my* act of understanding and *your* grief (unlike drowning in your panic), Max Scheler separated caring fellow-feeling from blind crowd panic (*contagion*), and Alfred Schutz mapped how face-to-face friendships (*Umwelt*) rely on shared living presence while modern society runs on social stereotypes and typifications (*Mitwelt*).',
    expertDefense:
      'From Husserl’s Fifth *Cartesian Meditation* (§§42–56) through Stein (1917), Scheler (1913–23), and Schutz (1932), phenomenology mounts a two-front answer to both solipsism and reductive Theory-of-Mind inference: Husserl’s *Eigenheitssphäre* thought-experiment proves an expressive foreign *Leib* triggers passive *pairing* (*Paarung*) and *appresentation* whose irreducible interior inaccessibility constitutes *genuine* alterity; Stein guards non-primordial content against Lippsian fusion; Scheler grounds direct perception of expressive value (*Wertfühlen*) while severing *Mitgefühl* from *Gefühlsansteckung*; and Schutz bridges micro-intersubjectivity to structural sociology via *in-order-to* vs. *because* motives.',
    socraticSequence: [
      'If two people panic together in a crowded theater without knowing why anyone is screaming, are they practicing high moral empathy—or catching *emotional contagion* like a sneeze?',
      'When you empathize deeply with a friend’s heartbreak, does her heartbreak become *your* autobiographical bereavement—or do you grasp it precisely *as hers*?',
      'How does interacting with an unnamed airline gate agent differ structurally from laughing with a close friend across a dinner table?',
    ],
    memorableAnalogy:
      'Looking at the front of a house makes its unseen rear garden co-present without turning the garden into the front porch; likewise, seeing a friend’s expressive face co-presents her interior mind *precisely as hers*, never fusing into mine.',
    commonAudienceTrap:
      'Equating Husserl’s *appresentation* with slow conscious inference-by-analogy ("I move when sad, she moves, therefore..."), or conflating blind emotional contagion with Schelerian fellow-feeling.',
  },
  {
    id: 'teach-heidegger-dasein-care',
    topic: 'Dasein, Tools, Das Man, Angst & Ecstatic Care',
    subfield: SF.heideggerOntology,
    noviceExplanation:
      'Descartes pictured us as ghostly minds locked inside skulls staring out at neutral chunks of matter. Heidegger flips that upside down: first and foremost, you aren’t a detached spectator staring at wood and iron—you are *Dasein*, immersed practically in meaningful projects, grabbing a doorknob without even thinking about its brass atoms (*ready-to-hand* / *Zuhandenheit*). You only stare at the doorknob like an alien scientist (*present-at-hand*) when the latch jams! Even moods, anxiety (*Angst*), and facing our own mortality (*Being-toward-death*) pull us out of conforming to what "everyone says" (*das Man*) and show us that our entire existence is structured as future-leaning *Care* (*Sorge*).',
    expertDefense:
      'Heidegger’s *Being and Time* integrates fundamental ontology (§§1–8, *Seinsfrage*, *Destruktion*) with an exhaustive existential analytic: Dasein’s *In-der-Welt-sein* establishes pragmatic worldhood (*Bewandtnisganzheit*), existential spatiality (*Ent-fernung*), and social *Mitsein*/*Fürsorge* prior to Cartesian substance dualism. Disclosedness weaves equiprimordial *Befindlichkeit*, *Verstehen* (hermeneutic *fore-structure* and hermeneutic "as" §33), and *Rede*, while *Angst* (§40), existential *Sterben* (§§46–53), and null-basis *Schuldigsein* (§58) unify Dasein in *Sorge* (§41)—whose meaning is future-led ecstatic temporality (§65) founding propositional truth in *aletheia* (§44).',
    socraticSequence: [
      'When you open your bedroom door every morning, do you first calculate the brass cylinder’s weight and friction coefficient—or do you notice the doorknob’s physical properties only when it sticks?',
      'How is fearing a venomous snake on a trail fundamentally different from sudden midnight dread (*Angst*) where nothing specific threatens you, yet your whole career or routine feels strangely hollow?',
      'If a mentor writes your entire essay for you versus asking three incisive questions that unlock your own voice, which one practices Heidegger’s *leaping-in* and which *leaping-ahead*?',
    ],
    memorableAnalogy:
      'A pair of eyeglasses sits closer to your skin than the painting across the gallery, yet phenomenologically the painting is "closer" while the glasses disappear completely—until a smudge breaks their transparency.',
    commonAudienceTrap:
      'Treating *Dasein* as a synonym for biological humans, thinking *Zuhandenheit* means "subjective feelings projected onto real dead matter," or thinking Heidegger’s *authenticity* recommends escaping society into hermit isolation.',
  },
  {
    id: 'teach-existential-embodied-arc',
    topic: 'Bad Faith, Situated Ambiguity, Body-Subject & The Flesh',
    subfield: SF.existentialEmbodied,
    noviceExplanation:
      'French phenomenology asked what happens when you put lived consciousness back into real social bodies and tough choices. Sartre showed we often duck our terrifying freedom through *bad faith*—pretending we’re mere robots stuck in social roles—yet feel instantly exposed under *the Look* of someone else’s judgment. Simone de Beauvoir added a crucial reality check: internal freedom isn’t enough if oppressive societies lock your concrete *power* and confine bodies to immanence. And Merleau-Ponty went all the way down to flesh and bone: perception isn’t inner brain calculations, it’s your skillful body (*corps propre*) reaching out into a shared sensible fabric (*the Flesh*) where touching and being touched overlap.',
    expertDefense:
      'The Sartre–Beauvoir–Merleau-Ponty triangle marks a progressive deepening of existential phenomenology: Sartre purifies intentionality in *Transcendence of the Ego* (expelling the ego-substance while preserving non-thetic *conscience (de) soi*) and exposes bad faith’s metastable oscillation between facticity and transcendence against Freudian homunculi; Beauvoir (*Ethics of Ambiguity*, *The Second Sex*) bridges ontology to political ethics by distinguishing *liberté* from concrete *power* and formulating gendered embodiment as *situation*; and Merleau-Ponty advances from *Phenomenology of Perception*’s critique of the constancy hypothesis, Schneider’s *Greifen/Zeigen* dissociation, and *optimal grip* to *The Visible and the Invisible*’s non-dualist ontology of *la chair*, *chiasm*, and *écart*.',
    socraticSequence: [
      'When a friend says "I can’t change, that’s just my zodiac sign / personality type," how are they treating human consciousness as if it were an *en-soi* stone?',
      'Does a prisoner locked in solitary confinement possess the same *concrete possibilities* (*power*) as a free citizen merely because both can daydream inside their heads?',
      'Press your left hand gently onto your right hand: can you make your left hand feel purely like a touched physical object and simultaneously feel purely as the touching subject—or does the flip always stop just shy of full coincidence?',
    ],
    memorableAnalogy:
      'Blindly using a walking cane turns wood into a live nerve ending at the sidewalk’s curb—showing the body schema expands into tools and space rather than stopping at the epidermis.',
    commonAudienceTrap:
      'Reducing Beauvoir to Sartre’s mere popularizer, claiming Sartre denies real constraints/situations completely, or mistaking Merleau-Ponty’s late *Flesh* (*la chair*) for biological muscle tissue.',
  },
  {
    id: 'teach-alterity-hermeneutics-givenness',
    topic: 'Fusion of Horizons, Trace, The Face & Saturated Phenomena',
    subfield: SF.alterityHermeneutics,
    noviceExplanation:
      'Classical phenomenology put the knowing "I" at center stage, shining its spotlight on objects. Thinkers after Heidegger flipped the spotlight around! Gadamer and Ricoeur showed we never interpret history from a neutral blank slate—we bring inherited horizons and keep moral selfhood across time through kept promises (*ipse* identity). Derrida proved even silent inner thought relies on faint temporal traces rather than pure instant presence. Levinas put ethics before knowledge: meeting a vulnerable stranger’s *Face* commands us before we classify them. And Marion argued overwhelming events—trauma, blinding art, loving gazes—flood our mental categories as *saturated phenomena*, turning us from masters into receivers.',
    expertDefense:
      'Post-Husserlian Continental phenomenology interrogates the sovereignty of transcendental constitution across four interlocking vectors: Gadamer’s *Wirkungsgeschichte* and Ricoeur’s *hermeneutic arc* mediate tradition with critical *distanciation* and *idem/ipse* selfhood; Derrida’s *Speech and Phenomena* turns Husserl’s retentional time-flow against *Ausdruck*’s pure *auto-affection*; Levinas shifts from *Totality and Infinity*’s ethical resistance of *le visage* to *Otherwise than Being*’s performative *Saying* (*le Dire*) unsaying ontological *Said* (*le Dit*) alongside *the Third* enabling justice; and Marion (*Being Given*) generalizes phenomenology under pure givenness—inverting Kantian categories across Event, Idol, Flesh, and Icon so *l’adonné* receives itself from what gives itself.',
    socraticSequence: [
      'If you claim you interpret an ancient philosophy text with "zero prejudices or background assumptions," where did your very language and questions come from?',
      'When a friend asks "Will you still keep your promise to me twenty years from now even though every cell and habit in you will change?", which sense of identity answers—sameness (*idem*) or fidelity (*ipse*)?',
      'Why does Levinas argue that categorizing a suffering stranger strictly as "one statistical instance of poverty" already commits ontological violence—yet why does he still admit *justice* needs concepts once a third person arrives?',
    ],
    memorableAnalogy:
      'Classical Husserlian intuition fills out an empty mental bucket neatly to the brim; Marion’s *saturated phenomenon* is stepping under Niagara Falls with a coffee mug—the surge overflows every conceptual rim and defines the stunned holder.',
    commonAudienceTrap:
      'Taking Levinas’s *Face* literally as visual facial anatomy, dismissing Derrida as anti-phenomenological wordplay rather than close internal Husserl scholarship, or conflating Gadamer’s *prejudice* with stubborn closed-minded bigotry.',
  },
  {
    id: 'teach-neurophenomenology-psychopathology',
    topic: 'Neurophenomenology, Agency vs. Ownership & Clinical Psychopathology',
    subfield: SF.neurophenomenologyMind,
    noviceExplanation:
      'Far from sitting inside dusty 1920s libraries, phenomenology today actively guides brain labs and hospital psychiatry! Francisco Varela discovered that teaching experimental subjects careful phenomenological attention turns "messy EEG brain noise" into crystal-clear neural patterns. Shaun Gallagher proved we can feel an arm movement as *ours* without feeling *we caused it* (imagine someone shoving your elbow!), and separated automatic muscle habits (*body schema*) from mental pictures of our body (*body image*). Meanwhile, Louis Sass and Josef Parnas used minimal selfhood to explain why early schizophrenia makes ordinary inner thoughts suddenly feel foreign or broadcast—helping doctors diagnose risk far earlier.',
    expertDefense:
      'Contemporary phenomenology navigates carefully between eliminative neuro-reductionism and anti-empirical isolationism via Zahavi’s *mutual enlightenment*, Varela’s *neurophenomenology* (reciprocal constraints confirmed in Lutz et al. 2002), Thompson’s autopoietic *Mind in Life*, Gallagher’s *front-loaded phenomenology* and *Interaction Theory* (challenging Theory-Theory/Simulation-Theory), Petitmengin’s content-free second-person *micro-phenomenology*, Carel’s *bodily doubt* in illness, and Sass & Parnas’s *ipseity-hyperreflexivity* model operationalized in the clinical *EASE* instrument—demonstrating empirically that pre-reflective *for-me-ness* fractures prior to explicit narrative delusions.',
    socraticSequence: [
      'If someone unexpectedly pushes your arm off a desk, do you doubt *whose* arm moved—or do you retain *sense of ownership* while lacking *sense of agency*?',
      'How could a patient with Ian Waterman’s sensory neuropathy manage to walk across a room while looking at his legs, yet collapse instantaneously if the room lights switch off?',
      'If someone suddenly says "thoughts are being inserted into my head," is their autobiographical life story broken—or has pre-reflective silent *for-me-ness* fractured underneath?',
    ],
    memorableAnalogy:
      'Asking an untrained subject "why did you miss that visual target?" while staring at raw EEG is like asking a tourist what caused turbulence while reading a blurry barometer; *neurophenomenology* calibrates both the pilot’s qualitative observation and the cockpit radar together.',
    commonAudienceTrap:
      'Assuming "naturalizing phenomenology" means neurons replace first-person truth (transcendental psychologism), or confusing schizophrenic *hyperreflexivity* with ordinary philosophical reflection.',
  },
];
