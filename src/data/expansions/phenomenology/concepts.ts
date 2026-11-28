import type {
  CoreConcept,
  LexiconEntry,
  SubfieldOverview,
} from '../../../types/philosophy.ts';

export const SF = {
  brentanoEarlyHusserl: 'Brentano, Logic & Early Husserl',
  transcendentalEidetic: 'Transcendental & Eidetic Method',
  timePassiveLifeworld: 'Time-Consciousness, Passive Synthesis & Lifeworld',
  intersubjectivitySocial: 'Intersubjectivity, Empathy & Social World',
  heideggerOntology: 'Heidegger & Fundamental Ontology',
  existentialEmbodied: 'Existential & Embodied Phenomenology',
  alterityHermeneutics: 'Alterity, Hermeneutics & Radical Givenness',
  neurophenomenologyMind: 'Neurophenomenology, Selfhood & Psychopathology',
} as const;

export const SUBFIELDS: SubfieldOverview[] = [
  {
    id: 'brentano-early-husserl',
    name: SF.brentanoEarlyHusserl,
    summary:
      'Traces phenomenology’s birth from Franz Brentano’s descriptive psychology and Bernard Bolzano’s anti-psychologistic logic through Husserl’s Logical Investigations—covering intentionality, expression vs. indication, mereological foundation, categorial intuition, and the West vs. East Coast noema debates.',
    coreTension:
      'How can subjective temporal acts of consciousness grasp non-temporal, intersubjectively identical ideal meanings and objective states of affairs without collapsing logic into empirical psychology or sealing mind inside immanent pictures?',
    whyOftenOverlooked:
      'Introductory surveys leap straight to Heidegger’s hammers or Husserl’s epoché, skipping the rigorous semantic, mereological, and logical foundations of Investigations I–VI that originally drew Heidegger and Derrida into phenomenology.',
  },
  {
    id: 'transcendental-eidetic',
    name: SF.transcendentalEidetic,
    summary:
      'Examines Husserl’s mature transcendental turn in Ideas I and Cartesian Meditations: bracketing the natural attitude’s general thesis, separating transcendental from psychological reduction, isolating invariants via free imaginative variation, and analyzing profiles (Abschattungen), horizons, and sensory hyle.',
    coreTension:
      'Does the transcendental reduction open an unprejudiced access to how world-sense is constituted, or does it reintroduce a neo-Cartesian spectator and covertly slide into subjective idealism?',
    whyOftenOverlooked:
      'Epoché is routinely caricatured as Cartesian doubt or introspective detachment, obscuring Husserl’s distinction between mundane phenomenological psychology and transcendental constitution.',
  },
  {
    id: 'time-passive-lifeworld',
    name: SF.timePassiveLifeworld,
    summary:
      'Follows Husserl’s shift from static act-object cross-sections to genetic and generative phenomenology—analyzing double intentionality in internal time-consciousness, passive associative synthesis, habituality, the personalistic attitude of Ideas II, and the Crisis diagnosis of Galilean science forgetting the Lebenswelt.',
    coreTension:
      'How does pre-reflective temporal streaming and passive bodily synthesis silently constitute stable objects and historical traditions before the active ego ever makes an explicit judgment?',
    whyOftenOverlooked:
      'Readers fixated on Ideas I miss Husserl’s decades of genetic and generative manuscripts, wrongly assuming Husserlian consciousness is static, disembodied, and ahistorical.',
  },
  {
    id: 'intersubjectivity-social',
    name: SF.intersubjectivitySocial,
    summary:
      'Addresses how phenomenology grounds shared objectivity and sociality through Husserl’s Fifth Cartesian Meditation (apperceptive pairing), Edith Stein’s three-stage structure of empathy, Max Scheler’s distinction between fellow-feeling and emotional contagion plus material value-ethics, and Alfred Schutz’s social typifications.',
    coreTension:
      'Is intersubjectivity achieved by an initially solitary ego analogically appresenting another mind through bodily pairing, or are we always already immersed in shared social typifications and We-relations?',
    whyOftenOverlooked:
      'Textbook myths claim phenomenology is locked inside solipsism, ignoring Stein, Scheler, Schutz, and Husserl’s three-volume Nachlass on intersubjectivity (Hua XIII–XV).',
  },
  {
    id: 'heidegger-ontology',
    name: SF.heideggerOntology,
    summary:
      'Unpacks Martin Heidegger’s existential analytic of Dasein in Being and Time: the ontological difference, Being-in-the-world, equipmental breakdown, Mitsein and solicitude, das Man, equiprimordial disclosedness (Befindlichkeit, Verstehen, Rede), Angst, Care (Sorge), Being-toward-death, conscience, aletheia, and Destruktion.',
    coreTension:
      'Does anchoring all intelligibility in Dasein’s finite thrown projection overcome Cartesian subject-object metaphysics, or does early Being and Time still overly privilege Dasein’s resolute self-projection?',
    whyOftenOverlooked:
      'Popular summaries isolate "hammer" and "death" slogans while bypassing the tight architectural link uniting breakdown, spatiality, hermeneutic fore-structure, ontological guilt, and ecstatic temporality.',
  },
  {
    id: 'existential-embodied',
    name: SF.existentialEmbodied,
    summary:
      'Synthesizes French existential and embodied phenomenology: Sartre’s non-egological pre-reflective cogito, bad faith, and the Look; Simone de Beauvoir’s ethics of ambiguity and situated gendered embodiment; and Merleau-Ponty’s corps propre, Schneider case, optimal grip, and late ontology of the Flesh and chiasm.',
    coreTension:
      'Is consciousness an absolute nihilating gap of radical freedom (early Sartre), or is agency always already entangled in bodily habits, historical power structures, and reversible worldly Flesh (Beauvoir & Merleau-Ponty)?',
    whyOftenOverlooked:
      'Beauvoir is often sidelined as a mere follower of Sartre rather than an original phenomenologist of situated ambiguity, while Merleau-Ponty’s late Flesh ontology is confused with his earlier body-subject work.',
  },
  {
    id: 'alterity-hermeneutics',
    name: SF.alterityHermeneutics,
    summary:
      'Explores post-Husserlian and French theological-hermeneutic turns: Emmanuel Levinas’s asymmetrical Face, infinity, and Saying vs. Said; Hans-Georg Gadamer’s fusion of horizons; Paul Ricoeur’s hermeneutic arc and ipse/idem identity; Jacques Derrida’s deconstruction of voice and trace; and Jean-Luc Marion’s saturated phenomenon.',
    coreTension:
      'Can phenomenology remain faithful to the horizons of intentional consciousness and interpretive mediation, or do the Other’s ethical command and saturated excess shatter intentionality’s conditions altogether?',
    whyOftenOverlooked:
      'Analytic-leaning courses stop at Merleau-Ponty, missing how Levinas, Ricoeur, Derrida, and Marion transformed Husserl and Heidegger from within phenomenological methodology itself.',
  },
  {
    id: 'neurophenomenology-mind',
    name: SF.neurophenomenologyMind,
    summary:
      'Bridges classical phenomenology with contemporary neuroscience, enactivism, and psychiatry: Francisco Varela’s neurophenomenology, Evan Thompson’s autopoietic sense-making, Shaun Gallagher’s agency/ownership and front-loaded design, Dan Zahavi’s minimal self, Sass & Parnas’s ipseity-hyperreflexivity model, and Claire Petitmengin’s micro-phenomenology.',
    coreTension:
      'How can disciplined first-person phenomenological invariants mutually constrain empirical neurodynamics and psychiatric diagnosis without committing "transcendental psychologism"?',
    whyOftenOverlooked:
      'Phenomenology is still dismissed by some researchers as archaic armchair philosophy, overlooking its active experimental integration in 4E cognitive science and clinical EASE psychopathology.',
  },
];

export const addedPrimarySources: string[] = [
  'Franz Brentano, Psychology from an Empirical Standpoint (1874)',
  'Edmund Husserl, Ideas Pertaining to a Pure Phenomenology, Second Book (Ideas II, 1952)',
  'Edmund Husserl, Analyses Concerning Passive and Active Synthesis (1918–1926 / Hua XI)',
  'Edmund Husserl, Experience and Judgment (Erfahrung und Urteil, 1939)',
  'Edmund Husserl, Formal and Transcendental Logic (1929)',
  'Edith Stein, On the Problem of Empathy (Zum Problem der Einfühlung, 1917)',
  'Max Scheler, Formalism in Ethics and Non-Formal Ethics of Values (1913–1916)',
  'Max Scheler, The Nature of Sympathy (Wesen und Formen der Sympathie, 1923)',
  'Alfred Schutz, The Phenomenology of the Social World (Der sinnhafte Aufbau der sozialen Welt, 1932)',
  'Martin Heidegger, History of the Concept of Time: Prolegomena (1925 / GA 20)',
  'Martin Heidegger, The Basic Problems of Phenomenology (1927 / GA 24)',
  'Simone de Beauvoir, The Ethics of Ambiguity (Pour une morale de l’ambiguïté, 1947)',
  'Simone de Beauvoir, The Second Sex (Le Deuxième Sexe, 1949)',
  'Maurice Merleau-Ponty, The Structure of Behavior (1942)',
  'Emmanuel Levinas, Totality and Infinity (Totalité et Infini, 1961)',
  'Emmanuel Levinas, Otherwise than Being or Beyond Essence (Autrement qu’être, 1974)',
  'Hans-Georg Gadamer, Truth and Method (Wahrheit und Methode, 1960)',
  'Paul Ricoeur, Oneself as Another (Soi-même comme un autre, 1990) & From Text to Action (1986)',
  'Jacques Derrida, Speech and Phenomena (La Voix et le phénomène, 1967)',
  'Jean-Luc Marion, Being Given: Toward a Phenomenology of Givenness (Étant donné, 1997)',
  'Francisco Varela, "Neurophenomenology: A Methodological Remedy for the Hard Problem" (1996)',
  'Evan Thompson, Mind in Life: Biology, Phenomenology, and the Sciences of Mind (2007)',
];

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Intentional Inexistence',
    transliteration: 'intentionale Inexistenz (Brentano)',
    tradition: 'Descriptive Psychology (Brentano)',
    meaning:
      'Brentano’s hallmark criterion of mental phenomena: every psychical act bears an internal reference to an object (the "in-existence" of an immanent object-pole within the act, whether or not the external thing exists).',
    source: 'Franz Brentano, Psychology from an Empirical Standpoint (1874), Book II, Ch. 1',
    contrastTerm: 'Physical Phenomena (impenetrable sensory qualities lacking object-directedness)',
    teachingCue:
      'Clarify that "in-existence" comes from Latin in-esse ("existing within" the mental reference), NOT "non-existence."',
  },
  {
    term: 'Ausdruck vs. Anzeichen',
    transliteration: 'Expression vs. Indication',
    tradition: 'Early Husserl (Logical Investigations)',
    meaning:
      'Husserl’s First Investigation distinction between meaningful linguistic expressions animated by meaning-bestowing acts (Ausdruck) and mere empirical signs or symptoms pointing associatively to another fact (Anzeichen, like smoke indicating fire).',
    source: 'Edmund Husserl, Logical Investigations I (1901), §§1–8',
    contrastTerm: 'Anzeichen (empirical sign/symptom without intrinsic meaning-intention)',
    teachingCue:
      'Note how Derrida targets this boundary in Speech and Phenomena to argue even silent inner monologue requires indicative repeatability.',
  },
  {
    term: 'Categorial Intuition',
    transliteration: 'kategoriale Anschauung',
    tradition: 'Early Husserl (Logical Investigations)',
    meaning:
      'Founded, non-sensuous intuition through which formal and relational structures ("is," "and," "all," states of affairs) are directly given and fulfilled rather than fabricated subjectively over raw sensory pixels.',
    source: 'Edmund Husserl, Logical Investigations VI (1901), §§40–52',
    contrastTerm: 'Sensuous Intuition (direct perception of simple spatial or qualitative properties)',
    teachingCue:
      'Ask students: "You see white and paper, but which cone cell sees the IS in ‘the paper IS white’?"—that gap shows why Husserl needed categorial intuition.',
  },
  {
    term: 'Abschattungen',
    transliteration: 'Adumbrations / Profiles',
    tradition: 'Transcendental Phenomenology (Husserl)',
    meaning:
      'The perspectival one-sided appearances through which transcendent spatial objects necessarily present themselves slice-by-slice while co-intending unseen sides along open perceptual horizons.',
    source: 'Edmund Husserl, Ideas I (1913), §§41–44',
    contrastTerm: 'Immanent Perception (mental acts given non-perspectivally without hidden rear sides)',
    teachingCue:
      'Hold up a coffee mug: even God cannot perceive all 360 degrees of a spatial mug simultaneously without profiles—it is an eidetic law of spatiality, not eye weakness.',
  },
  {
    term: 'Wesensschau',
    transliteration: 'Eidetic Intuition (Essence-Insight)',
    tradition: 'Eidetic Phenomenology (Husserl)',
    meaning:
      'Direct intuitive grasp of an invariant a priori structure (eidos) achieved by freely varying accidental examples in imagination until hitting the limit beyond which the kind dissolves.',
    source: 'Edmund Husserl, Ideas I (1913), §§3–4, 70; Experience and Judgment §87',
    contrastTerm: 'Empirical Induction (contingent statistical generalization across observed samples)',
    teachingCue:
      'Compare varying a melody’s pitch and instruments in imagination: you can drop piano timbre, never temporal succession—yielding the eidos of melody.',
  },
  {
    term: 'Hyle & Morphē',
    transliteration: 'ὕλη / μορφή (Sensuous Matter & Intentional Form)',
    tradition: 'Constitutive Phenomenology (Husserl)',
    meaning:
      'Husserl’s distinction in Ideas I between non-intentional immanent sensuous stuff (hyle—bare color-sensations, kinesthetic feel) and the animating intentional act (noetic morphē) that construes them as properties of a worldly object.',
    source: 'Edmund Husserl, Ideas I (1913), §§85, 97',
    contrastTerm: 'Noetic Morphē (meaning-bestowing intentional animation)',
    teachingCue:
      'Emphasize that Merleau-Ponty and Sartre later repudiate hyletic data as a covert empiricist relic—meaningful form and sensation never exist raw and unorganized.',
  },
  {
    term: 'Längs- & Querintentionalität',
    transliteration: 'Longitudinal vs. Transverse Intentionality',
    tradition: 'Time-Consciousness (Husserl)',
    meaning:
      'The "double intentionality" of retention: transverse intentionality constitutes the enduring temporal object (e.g., the continuing tone), while longitudinal intentionality simultaneously binds the flow of consciousness itself into one unbroken stream.',
    source: 'Edmund Husserl, Phenomenology of the Consciousness of Internal Time (1928), §39',
    contrastTerm: 'Querintentionalität (object-constituting cross-section) vs. Längsintentionalität (stream-unifying flow)',
    teachingCue:
      'Use this to solve how consciousness unifies itself without needing a second meta-consciousness watching from above.',
  },
  {
    term: 'Einfühlung & Paarung',
    transliteration: 'Empathy & Apperceptive Pairing',
    tradition: 'Phenomenology of Intersubjectivity (Husserl, Stein)',
    meaning:
      'The passive associative synthesis (Paarung) linking my own felt lived body (Leib) with another expressive body appearing in my perceptual field, thereby appresenting (co-intending) an irreducible foreign subjectivity without direct telepathic fusion.',
    source: 'Edmund Husserl, Cartesian Meditations (1931), Meditation V §§50–52; Edith Stein (1917)',
    contrastTerm: 'Gefühlsansteckung (emotional contagion without awareness of the Other’s distinctness)',
    teachingCue:
      'Stress that the Other’s inner pain is *appresented* (like the back of a house), never experienced *firsthand*—preserving alterity.',
  },
  {
    term: 'Umwelt vs. Mitwelt',
    transliteration: 'World of Consociates vs. World of Contemporaries',
    tradition: 'Social Phenomenology (Alfred Schutz)',
    meaning:
      'Schutz’s structural division between face-to-face spatial-temporal sharing with concrete consociates in a vivid We-relation (Umwelt) and indirect social navigation among anonymous contemporaries via ideal-typical social scripts (Mitwelt).',
    source: 'Alfred Schutz, The Phenomenology of the Social World (1932), Ch. 4',
    contrastTerm: 'Vorwelt (predecessors) & Folgewelt (successors beyond direct reciprocal interaction)',
    teachingCue:
      'Contrast conversing with a barista across the counter (Umwelt) vs. mailing a tax return to "an IRS clerk" (Mitwelt typification).',
  },
  {
    term: 'Befindlichkeit',
    transliteration: 'Affectedness / Disposedness / Attunement',
    tradition: 'Fundamental Ontology (Heidegger)',
    meaning:
      'Dasein’s existential structure of always already finding itself attuned through moods (Stimmung) in a thrown world—disclosing how things matter before explicit cognition or voluntary choice.',
    source: 'Martin Heidegger, Being and Time (1927), §29',
    contrastTerm: 'Verstehen (existential projection toward possibilities)',
    teachingCue:
      'Warn against translating Befindlichkeit as "private inner feelings": a mood like boredom or dread colors the whole shared room, not just a private brain state.',
  },
  {
    term: 'Fürsorge',
    transliteration: 'Solicitude (Care-for-Others)',
    tradition: 'Fundamental Ontology (Heidegger)',
    meaning:
      'Dasein’s existential mode of caring for other Daseins—splitting between inauthentic "leaping-in" (einspringend, taking over their burden and dominating them) and authentic "leaping-ahead" (vorausspringend, handing back their own care freely).',
    source: 'Martin Heidegger, Being and Time (1927), §26',
    contrastTerm: 'Besorgen (concern directed toward non-Dasein equipment)',
    teachingCue:
      'Great pedagogy metaphor: doing a student’s homework is leaping-in; asking a question that unlocks their own agency is leaping-ahead.',
  },
  {
    term: 'Sorge',
    transliteration: 'Care (Existentiality–Facticity–Falling)',
    tradition: 'Fundamental Ontology (Heidegger)',
    meaning:
      'The unified ontological structure of Dasein’s Being: ahead-of-itself (existential projection), already-in-a-world (thrown facticity), alongside inner-worldly entities (absorption/falling)—grounded in ecstatic temporality.',
    source: 'Martin Heidegger, Being and Time (1927), §§41, 65',
    contrastTerm: 'Vulgar Now-Time (linear succession of present moments)',
    teachingCue:
      'Clarify that Sorge is NOT emotional worry or tenderness; it is the tripartite temporal structure of caring about what things mean.',
  },
  {
    term: 'Aletheia',
    transliteration: 'ἀλήθεια (Unconcealedness / Disclosedness)',
    tradition: 'Fundamental Ontology (Heidegger)',
    meaning:
      'Heidegger’s retrieval of the Greek truth-word as primordial "unconcealment"—the prior clearing/disclosure of entities within a world-horizon that makes propositional agreement or error (correspondence) possible.',
    source: 'Martin Heidegger, Being and Time (1927), §44',
    contrastTerm: 'Adaequatio / Correspondence (derivative agreement between assertion and object)',
    teachingCue:
      'Before checking if "the picture hangs crookedly" is true, the room, wall, and crookedness must already stand uncovered in a world.',
  },
  {
    term: 'Destruktion',
    transliteration: 'Destructuring / Deconstructive Retrieval',
    tradition: 'Hermeneutic Phenomenology (Heidegger)',
    meaning:
      'Positive historical dismantling of hardened ontological traditions (from Greek ousia to Descartes) to expose the concealed temporal assumptions and recover the original motivating experiences underneath.',
    source: 'Martin Heidegger, Being and Time (1927), §6',
    contrastTerm: 'Vandalistic Demolition (mere rejection or erasure of philosophical history)',
    teachingCue:
      'Point out directly that Heidegger explicitly calls Destruktion *positive*—like stripping layers of stale varnish off an old painting.',
  },
  {
    term: 'Mauvaise Foi',
    transliteration: 'Bad Faith',
    tradition: 'Existential Phenomenology (Sartre)',
    meaning:
      'Self-deception enabled by consciousness’s dual ontological structure (facticity + transcendence): pretending one is merely a fixed role/thing (like a waiter automating himself) OR pretending one is pure unanchored freedom untouched by past deeds.',
    source: 'Jean-Paul Sartre, Being and Nothingness (1943), Part I, Ch. 2',
    contrastTerm: 'Freudian Repression (unconscious censor split from conscious ego)',
    teachingCue:
      'Sartre’s razor: unlike Freud’s censor (which would have to know what it hides in order to hide it), bad faith happens within *one* unified translucent consciousness.',
  },
  {
    term: 'Le Regard',
    transliteration: 'The Look (The Gaze)',
    tradition: 'Existential Phenomenology (Sartre, Beauvoir)',
    meaning:
      'The traumatic ontological shift when another subjectivity observes me—catching me peering through a keyhole—suddenly turning me from world-organizing center into an object judged inside the Other’s freedom.',
    source: 'Jean-Paul Sartre, Being and Nothingness (1943), Part III, Ch. 1 §4',
    contrastTerm: 'Analogical Pairing (calm theoretical inference of an alter ego)',
    teachingCue:
      'Show why Sartre thinks Husserl misses the stakes: I know another subject exists not by calm bodily analogy, but by the sting of shame.',
  },
  {
    term: 'La Chair & Le Chiasme',
    transliteration: 'The Flesh & The Chiasm',
    tradition: 'Late Embodied Phenomenology (Merleau-Ponty)',
    meaning:
      'Merleau-Ponty’s posthumous non-dualist ontology in which perceiver and perceived are folded out of one common elemental tissue ("the Flesh"), exhibiting reversible intertwining (chiasm) with a slight non-coincidence (écart) as when one hand touches the other.',
    source: 'Maurice Merleau-Ponty, The Visible and the Invisible (1964), Ch. 4',
    contrastTerm: 'En-soi / Pour-soi Dualism (Sartre’s sharp chasm between inert being and pure nothingness)',
    teachingCue:
      'Have students press left hand on right hand: the felt boundary flips between touching and touched yet never collapses—that gap is écart.',
  },
  {
    term: 'Le Dire vs. Le Dit',
    transliteration: 'The Saying vs. The Said',
    tradition: 'Phenomenology of Alterity (Emmanuel Levinas)',
    meaning:
      'Levinas’s late distinction between pre-thematic, vulnerable ethical exposure to the Other before language stabilizes (Saying / le Dire) and fixed ontological propositions/identifications that inevitably betray yet remain needed for justice (Said / le Dit).',
    source: 'Emmanuel Levinas, Otherwise than Being or Beyond Essence (1974), Ch. 1–2',
    contrastTerm: 'Le Dit (thematized propositional ontology absorbing the Other into concepts)',
    teachingCue:
      'Think of "saying" as the exposed act of addressing a stranger face-to-face before any dictionary proposition fixes who they are.',
  },
  {
    term: 'Saturated Phenomenon',
    transliteration: 'phénomène saturé (Jean-Luc Marion)',
    tradition: 'Phenomenology of Givenness (Marion)',
    meaning:
      'A phenomenon in which intuitive givenness violently overflows every conceptual intention or Kantian category—manifesting as Event (quantity), Idol (quality), Flesh (relation), or Icon (modality)—constituting the subject as receiver (l’adonné).',
    source: 'Jean-Luc Marion, Being Given (1997), Book IV',
    contrastTerm: 'Poor or Common-Law Phenomenon (mathematics or tools where concept equals or exceeds intuition)',
    teachingCue:
      'Contrasts cleanly with Husserl: instead of empty signitive concepts waiting for sensory fulfillment, here intuition blinds and overwhelms concepts.',
  },
  {
    term: 'Ipseity-Hyperreflexivity',
    transliteration: 'Ipseity Disturbance (Minimal Self Disruption)',
    tradition: 'Phenomenological Psychopathology (Sass & Parnas)',
    meaning:
      'Empirical-phenomenological model of schizophrenia spectrum disorders uniting diminished pre-reflective self-affection (fading tacit mineness) with compensatory hyperreflexivity (compulsive explicit attention objectifying normally silent bodily and mental processes).',
    source: 'Louis A. Sass & Josef Parnas, "Schizophrenia, Consciousness, and the Self" (2003)',
    contrastTerm: 'Narrative-Self Deficit (autobiographical memory or storytelling disruption)',
    teachingCue:
      'Explain why patients report thoughts feeling "inserted" before forming paranoid theories: first-person *mineness* weakens at the pre-reflective level.',
  },
];

export const addedConcepts: CoreConcept[] = [
  // ============================================================================
  // SF 1: Brentano, Logic & Early Husserl (5)
  // ============================================================================
  {
    id: 'brentano-intentional-inexistence',
    name: 'Brentano’s Intentional Inexistence & Descriptive Psychology',
    tier: 'Basic',
    subfield: SF.brentanoEarlyHusserl,
    definition:
      'Franz Brentano’s foundational 1874 thesis that every mental phenomenon is uniquely marked by intentional inexistence—reference to a content or direction toward an object—and must be investigated first by pure descriptive psychology (Psychognosie) prior to causal physiology.',
    intuitiveAnalogy:
      'A photograph on paper has chemical pigment properties, whereas a mental desire or fear is inherently an arrow pointing at something—even if that something is a golden mountain or missed train.',
    mechanism:
      'Brentano classifies mental acts into presentations (foundational), judgments (affirming/denying), and phenomena of love/hate (affective valuing). All mental acts are accompanied inseparably by non-observational inner perception (innere Wahrnehmung) rather than distorted retrospective inner observation (innere Beobachtung).',
    nuanceAndEdgeCases:
      'Brentano’s early phrase "intentional in-existence" risked sounding as though we only ever intend an object trapped *inside* the mind; Brentano himself later rejected reifying "immanent objects" (reism), while Husserl broke with him by denying that sensations like pain-throbs are inherently intentional acts unless animated by interpretive apprehension.',
    argueAndTeachPlaybook:
      'When someone says "phenomenology is just introspection," deploy Brentano’s exact distinction between *innere Beobachtung* (impossible split-attention staring inside) and *innere Wahrnehmung* (direct incidental self-awareness while attending to the world).',
    linkedConceptIds: ['twardowski-content-vs-object', 'husserl-anti-psychologism'],
    linkedSuiteIds: ['philosophy-of-mind', 'consciousness-studies'],
    primarySource: 'Franz Brentano, Psychology from an Empirical Standpoint (1874), Book II, Ch. 1',
    recallAnchor: 'Intentionality separates mental arrows from physical stuff; inner perception ≠ inner staring.',
  },
  {
    id: 'twardowski-content-vs-object',
    name: 'Bolzano, Twardowski & Husserl’s Content–Object Split',
    tier: 'Intermediate',
    subfield: SF.brentanoEarlyHusserl,
    definition:
      'Kasimir Twardowski’s 1894 tripartite distinction—refined by Husserl via Bernard Bolzano’s "propositions in themselves"—separating the real mental *act*, the immanent *content* mediating how something is meant, and the *object* intended (which may exist, fail to exist, or be ideal).',
    intuitiveAnalogy:
      'Think of two lenses framing the same distant lighthouse ("Morning Star" vs. "Evening Star"): the lenses differ in descriptive content, yet both aim cleanly through themselves at Venus—not at a tiny miniature Venus locked inside your telescope.',
    mechanism:
      'If act-content and object were collapsed (as naive immanentism did), thinking of Jupiter or a round square would force an absurd mental Jupiter or mental contradiction inside your skull. Splitting real psychical act, ideal/intentional sense (content), and transcendent object frees intentionality from mental-container representationalism.',
    nuanceAndEdgeCases:
      'Husserl criticizes Twardowski for still modeling the *content* too much like an internal mental image-substitute, insisting instead in Logical Investigation V that the "intentional object" of an empty hallucination (e.g., Zeus) and a real perception are structurally one direct intended object—there is no second "immanent" double.',
    argueAndTeachPlaybook:
      'Resolve the "how can you think about unicorns if unicorns don’t exist?" paradox in 30 seconds by separating real psychological act, ideal sense-matter, and existential status of the object.',
    linkedConceptIds: ['brentano-intentional-inexistence', 'husserl-expression-vs-indication'],
    linkedSuiteIds: ['philosophy-of-mind', 'epistemology', 'logic'],
    primarySource: 'Kasimir Twardowski, On the Content and Object of Presentations (1894); Husserl, LU V Appendix',
    recallAnchor: 'Act ≠ Content ≠ Object: thinking of a unicorn needs no miniature mental unicorn.',
  },
  {
    id: 'husserl-expression-vs-indication',
    name: 'Ausdruck vs. Anzeichen & Act Quality / Matter (LU I & V)',
    tier: 'Intermediate',
    subfield: SF.brentanoEarlyHusserl,
    definition:
      'Husserl’s foundational semantic and act-structural distinctions in Logical Investigations I and V: isolating meaningful expressions (Ausdruck) from empirical signs (Anzeichen), and separating an act’s *quality* (asserting, questioning, wishing) from its *matter* (what object and under which sense it intends).',
    intuitiveAnalogy:
      'Smoke signals fire only by empirical causal association (indication), whereas a spoken sentence conveys a repeatable ideal meaning (expression); meanwhile, "The door is shut," "Is the door shut?," and "Shut the door!" share the same *matter* under three different *qualities*.',
    mechanism:
      'Every intentional act combines *act-quality* (positing, doubting, desiring) with *act-matter* (which fixes both *which* object is targeted and *as what* it is intended). Together they form the "intentional essence," while intuitive fullness separates empty signitive speech from genuine perceptual fulfillment (*Evidenz*).',
    nuanceAndEdgeCases:
      'In ordinary dialogue, speech functions simultaneously as expression (conveying ideal sense) and indication (revealing the speaker’s private mental state via facial cues and vocal sound). Only in solitary silent monologue does Husserl claim indication drops away—precisely the wedge Derrida pries open in Speech and Phenomena.',
    argueAndTeachPlaybook:
      'Use the "Morning Star / Evening Star" vs. "asserting / doubting" grid to show students how phenomenology analyzes both semantic sense (matter) and propositional attitude (quality) without psychologism.',
    linkedConceptIds: ['husserl-anti-psychologism', 'derrida-voice-presence-trace'],
    linkedSuiteIds: ['logic', 'epistemology'],
    primarySource: 'Husserl, Logical Investigations (1900–01), Inv. I §§1–8 & Inv. V §§20–21',
    recallAnchor: 'Quality = attitude toward content; Matter = *as what* object is meant; Ausdruck ≠ Anzeichen.',
  },
  {
    id: 'husserl-mereology-categorial-intuition',
    name: 'Husserlian Mereology & Categorial Intuition (LU III, IV & VI)',
    tier: 'Advanced',
    subfield: SF.brentanoEarlyHusserl,
    definition:
      'Husserl’s formal ontology of wholes and parts (distinguishing separable *pieces* from inseparable dependent *moments* and *Fundierung* relations) paired with his Sixth Investigation breakthrough that logical/relational forms ("is," "and," states of affairs) can be directly fulfilled in *categorial intuition*.',
    intuitiveAnalogy:
      'A table leg is a separable *piece* you can saw off and hold alone, whereas the table’s color cannot exist stripped of extension—it is a dependent *moment* founded on spatial shape; similarly, seeing "that the table IS brown" grasps an ontological relation founded on, yet irreducible to, sensory pixels.',
    mechanism:
      'Husserl distinguishes *nonsense* (Unsinn—ungrammatical word salad like "green is or") in Pure Logical Grammar (Inv. IV) from *counter-sense* or material absurdity (Widersinn—e.g., "round square" or "color without extension," which violates a priori material/mereological laws). Categorial intuition builds on sensuous intuition to present complex states of affairs (*Sachverhalte*) directly.',
    nuanceAndEdgeCases:
      'Heidegger explicitly credited Investigation VI’s doctrine of categorial intuition as the decisive spark behind his own question of Being: if "being" in "the paper *is* white" is genuinely given intuitively rather than invented by Kantian subjective synthesis, then Being itself shows up phenomenologically.',
    argueAndTeachPlaybook:
      'Refute Humean atomism cleanly: challenge an empiricist to find a separate sensory impression for "all" or "is" or "and"—then show how Husserl’s founded categorial intuition secures logical realism without Platonic mystery.',
    linkedConceptIds: ['husserl-anti-psychologism', 'heidegger-ontological-difference-seinsfrage'],
    linkedSuiteIds: ['metaphysics', 'logic', 'epistemology'],
    primarySource: 'Husserl, Logical Investigations (1900–01), Inv. III, IV & VI §§40–52',
    recallAnchor: 'Pieces detach, moments co-depend; categorial intuition lets us *intuit* "is" and states of affairs.',
  },
  {
    id: 'west-vs-east-coast-noema',
    name: 'West Coast (Fregean Sinn) vs. East Coast (Object-as-Intended) Noema',
    tier: 'Expert',
    subfield: SF.brentanoEarlyHusserl,
    definition:
      'The decisive Anglo-American debate over whether Husserl’s noema is an abstract Fregean intensional mediator distinct from the worldly object (West Coast: Føllesdal, Dreyfus, Smith & McIntyre) or simply the transcendent object itself considered strictly in its manner of givenness (East Coast: Sokolowski, Drummond, Zahavi).',
    intuitiveAnalogy:
      'Is the noema a transparent glass map sitting between your mind and Mount Fuji (West Coast), or is it Mount Fuji itself viewed through the bracketing lens of "how Mount Fuji shows up to you right now" (East Coast)?',
    mechanism:
      'West Coast interpreters cite Ideas I §§88–90 and Husserl’s claim that the tree in nature can burn while the noema cannot burn, treating the noema as an abstract intensional entity analogous to Frege’s *Sinn* (so hallucinations still have a noema without an external referent). East Coast scholars reply that Ideas I §90 and §129 reject multiplying entities: under epoché, we change *attitude*, shifting attention from naive object-positing to the object *precisely as intended*.',
    nuanceAndEdgeCases:
      'Hubert Dreyfus leveraged the West Coast reading to attack Husserl as an ancestor of cognitivist GOFAI (mental representations mediating behavior), pushing Heidegger as the anti-representational savior; Dan Zahavi and John Drummond counter that Dreyfus attacked a Fregean caricature, showing Husserl was already a direct perceptual realist under transcendental correlation.',
    argueAndTeachPlaybook:
      'When a critic dismisses Husserl as a Cartesian representationalist because of "noema," pivot immediately to Drummond’s East Coast reading: bracketing the tree doesn’t create a ghostly inner picture-tree; it inspects the *perceived tree qua perceived*.',
    linkedConceptIds: ['noesis-noema-correlation', 'twardowski-content-vs-object', 'heidegger-ontological-difference-seinsfrage'],
    linkedSuiteIds: ['philosophy-of-mind', 'epistemology', 'philosophy-of-ai'],
    primarySource: 'Dagfinn Føllesdal, "Husserl’s Notion of Noema" (1969); John J. Drummond, Husserlian Intentionality and Non-Foundational Realism (1990)',
    recallAnchor: 'West Coast = abstract Fregean mediator; East Coast = object itself strictly *as intended*.',
  },

  // ============================================================================
  // SF 2: Transcendental & Eidetic Method (5)
  // ============================================================================
  {
    id: 'husserl-principle-of-all-principles',
    name: 'Principle of All Principles, Evidenz & Adequacy vs. Apodicticity',
    tier: 'Basic',
    subfield: SF.transcendentalEidetic,
    definition:
      'Husserl’s foundational methodological norm in Ideas I §24—granting ultimate authority solely to originary presentive intuition within its exact limits of givenness—paired with his Cartesian Meditations distinction between *adequate* evidence (exhaustive, gapless) and *apodictic* evidence (unthinkable to be otherwise).',
    intuitiveAnalogy:
      'Seeing a snow-covered peak directly in crisp morning light beats memorizing a blurry postcard (originary *Evidenz*), yet you still only see the front slope—making the peak’s existence certain enough without exhaustive total omniscience.',
    mechanism:
      'In Cartesian Meditations §6, Husserl crucially detaches *apodicticity* (absolute indubitability) from *adequacy* (complete absence of unfulfilled horizons): even the transcendental ego’s "I am" is apodictically indubitable in the living present yet *inadequate* regarding its forgotten past and open future horizons.',
    nuanceAndEdgeCases:
      'Husserl rejects classical Cartesian foundationalism as well as crude positivist empiricism: *Evidenz* is not a mystical "aha!" feeling bolted onto a sentence, but the experienced self-giving of the thing itself; conversely, Husserl insists no finite empirical evidence is ever infallible against future revision.',
    argueAndTeachPlaybook:
      'Dispel the myth that Husserl claimed infallible Cartesian omniscience: cite *Cartesian Meditations* §6 to prove Husserl explicitly rejected *adequate* infallibility while retaining fallible, revisable phenomenological evidence.',
    linkedConceptIds: ['epoche-and-reductions', 'husserl-abschattungen-horizon-structure'],
    linkedSuiteIds: ['epistemology', 'western-philosophy'],
    primarySource: 'Husserl, Ideas I (1913), §24; Cartesian Meditations (1931), §§4–6',
    recallAnchor: 'Originary intuition rules; CM §6 splits apodictic indubitability from exhaustive adequacy.',
  },
  {
    id: 'husserl-epoche-vs-cartesian-doubt',
    name: 'Epoché vs. Cartesian Doubt & Psychological vs. Transcendental Reduction',
    tier: 'Basic',
    subfield: SF.transcendentalEidetic,
    definition:
      'The methodological discipline separating Husserl’s epoché (neutralizing the natural attitude’s general thesis without negating reality) from Descartes’s hyperbolic negation, while distinguishing *mundane phenomenological psychology* from the *transcendental reduction* itself.',
    intuitiveAnalogy:
      'Cartesian doubt flips a light switch from "ON" (belief) to "OFF" (universal skepticism/denial); Husserlian epoché steps behind the glass control room to inspect *how* the lighting circuit illuminates the stage while leaving the stage lights glowing intact.',
    mechanism:
      'In Crisis §§40–43, Husserl warns of a treacherous "psychological shortcut": descriptive phenomenological psychology describes conscious experiences inside a still-naturalized human brain/world, whereas the *transcendental reduction* brackets even one’s own status as a mundane human animal to reveal consciousness as the condition of world-sense.',
    nuanceAndEdgeCases:
      'Without distinguishing psychological from transcendental reduction, one collapses into what Husserl calls "transcendental psychologism"—claiming an empirical part of the world (the brain/psyche) constitutes the whole world that presupposes it (the Paradox of Subjectivity in Crisis §53).',
    argueAndTeachPlaybook:
      'If someone asks "Doesn’t bracketing mean doubting tables exist?," ask whether putting a math assumption in parentheses changes its truth-value: it merely refrains from using it as an unexamined premise.',
    linkedConceptIds: ['epoche-and-reductions', 'husserl-hyle-morphe-idealism'],
    linkedSuiteIds: ['epistemology', 'philosophical-schools'],
    primarySource: 'Husserl, Ideas I (1913), §§31–34; Crisis of European Sciences (1936), §§40–43, 53–54',
    recallAnchor: 'Epoché neutralizes without doubting; psychological reduction ≠ transcendental reduction.',
  },
  {
    id: 'husserl-abschattungen-horizon-structure',
    name: 'Adumbrations (Abschattungen), Horizons & Determinable X',
    tier: 'Intermediate',
    subfield: SF.transcendentalEidetic,
    definition:
      'Husserl’s structural account of perceptual transcendence: physical objects necessarily present themselves through one-sided profiles (*Abschattungen*) ringed by co-intended *inner* and *outer horizons*, unified as one identical object-pole (the *determinable X*).',
    intuitiveAnalogy:
      'Holding a red ceramic mug, your eye captures only one curved face, yet you immediately perceive a hollow 3D mug capable of holding coffee (*inner horizon*) sitting on a wooden desk inside a sunlit room (*outer horizon*) rather than a paper-thin red sticker.',
    mechanism:
      'Every perceptual noema contains a central *determinable X* (the bare referent-pole "this mug") clothed in variable predicates ("red," "chipped," "warm") plus motivational "if–then" kinesthetic horizons ("if I turn my head left, the handle profile will emerge"). Immanent experiences lack *Abschattungen*—a pain doesn’t have an unseen back side.',
    nuanceAndEdgeCases:
      'Horizons explain perceptual surprise and disappointment: when you pick up what looks like a solid shiny apple and discover a hollow wax prop, the exploding empty horizon forces noematic modalization ("not real, illusory") retroactively across the object-pole X.',
    argueAndTeachPlaybook:
      'Use the "hollow wax apple" test to refute flat sense-datum empiricism: surprise proves we already silently co-intended weight, crisp texture, and rear depth inside the very perception itself.',
    linkedConceptIds: ['noesis-noema-correlation', 'husserl-principle-of-all-principles'],
    linkedSuiteIds: ['epistemology', 'cognitive-science'],
    primarySource: 'Husserl, Ideas I (1913), §§41–44, 131; Cartesian Meditations §19',
    recallAnchor: 'Spatial objects show via *Abschattungen* + inner/outer horizons around a determinable X.',
  },
  {
    id: 'husserl-imaginative-variation-eidos',
    name: 'Eidetic Reduction & Free Imaginative Variation (Wesensschau)',
    tier: 'Intermediate',
    subfield: SF.transcendentalEidetic,
    definition:
      'The phenomenological method of passing from contingent factual examples (*Tatsachen*) to universal essential invariants (*eidos*) by playfully running variations in free fantasy until identifying what cannot be removed without destroying the phenomenon.',
    intuitiveAnalogy:
      'To discover the essence of "musical melody," imagine playing it on flute, synth, underwater, slowly, or at high pitch—it stays a melody; strip away temporal extension into one frozen instantaneous beep, and the melody collapses.',
    mechanism:
      'Husserl argues phantasy is phenomenology’s vital element (Ideas I §70) because free variation breaks the gravitational pull of accidental historical samples, uncovering synthetic a priori regional laws (e.g., color cannot appear without spatial extension; spatial things cannot appear without profiles).',
    nuanceAndEdgeCases:
      'Eidetic variation is neither Platonic mystical peeking at heavenly Forms nor empirical induction by survey; yet critics (Merleau-Ponty, Quine) warn that our imaginative boundaries remain subtly shaped by historical language and embodied habits—prompting Husserl to link variation back to lifeworld sedimentation.',
    argueAndTeachPlaybook:
      'Defend Husserl against "armchair speculation" charges by showing how eidetic variation operates like thought-experimental boundary testing in theoretical physics or mathematics.',
    linkedConceptIds: ['epoche-and-reductions', 'husserl-mereology-categorial-intuition'],
    linkedSuiteIds: ['epistemology', 'metaphysics', 'logic'],
    primarySource: 'Husserl, Ideas I (1913), §§3–4, 70; Experience and Judgment (1939), §87',
    recallAnchor: 'Vary accidents in imagination until the kind breaks -> that invariant floor is the *eidos*.',
  },
  {
    id: 'husserl-hyle-morphe-idealism',
    name: 'Hyletic Data, World-Annihilation (Ideas I §49) & Transcendental Idealism',
    tier: 'Expert',
    subfield: SF.transcendentalEidetic,
    definition:
      'Husserl’s controversial Ideas I doctrines pairing non-intentional sensory *hyle* with intentional *morphē*, culminating in the §49 "annihilation of the world" thought experiment establishing transcendental idealism—and later radicalized by Eugen Fink’s *Sixth Cartesian Meditation*.',
    intuitiveAnalogy:
      'Even if every harmonized pattern of sight and touch dissolved overnight into chaotic static (world-annihilation), Husserl argues streaming conscious experience itself would remain conceivable—showing worldly being depends asymmetrically on constitutional legibility rather than vice versa.',
    mechanism:
      'In Ideas I §49, Husserl contrasts contingent transcendent things (whose existence can always be negated by discordant profiles) with immanent consciousness (*nulla re indiget ad existendum*). Later, Husserl’s assistant Eugen Fink (1932) pushed this further into a "meontic" constructive phenomenology asking how the unconstituted "phenomenologizing onlooker" itself relates to mundane world-constitution.',
    nuanceAndEdgeCases:
      'Both §49 and hyletic data drew fierce internal critique: Sartre and Merleau-Ponty charged §49 with Cartesian isolationism (ignoring that consciousness without worldly resistance has nothing to intend) and rejected raw unorganized *hyle* as an empiricist myth; Dan Zahavi argues Husserl himself later softened §49 via genetic embodiment and intersubjectivity.',
    argueAndTeachPlaybook:
      'Avoid oversimplifying Husserl’s idealism as Berkeleyan "objects are inside my head": clarify that Husserl’s transcendental idealism means *being* and *conceivability* are strictly correlated with intersubjective constitutional access.',
    linkedConceptIds: ['west-vs-east-coast-noema', 'husserl-epoche-vs-cartesian-doubt'],
    linkedSuiteIds: ['metaphysics', 'epistemology'],
    primarySource: 'Husserl, Ideas I (1913), §§49, 85, 97; Eugen Fink, Sixth Cartesian Meditation (1932/1988)',
    recallAnchor: '§49 tests world-dissolution vs. stream invariance; hyle + morphē = early static constitution.',
  },

  // ============================================================================
  // SF 3: Time-Consciousness, Passive Synthesis & Lifeworld (5)
  // ============================================================================
  {
    id: 'husserl-protention-and-double-intentionality',
    name: 'Double Intentionality of Retention & Protentional Horizon',
    tier: 'Expert',
    subfield: SF.timePassiveLifeworld,
    definition:
      'Husserl’s solution in §39 of the Internal Time-Consciousness lectures to how the living present unifies both the enduring worldly object and its own self-streaming consciousness via *Querintentionalität* (transverse) and *Längsintentionalität* (longitudinal) intentionality without infinite meta-observer regress.',
    intuitiveAnalogy:
      'Watching a river carry a floating leaf, one and the same flowing awareness simultaneously tracks the leaf’s trajectory (*transverse*) AND preserves the continuity of the river’s own earlier-to-present current (*longitudinal*), needing no second spectator standing on the bank.',
    mechanism:
      'Against Franz Brentano’s early view that past notes survive via faint imaginative re-creations (which collapses real pastness into present fantasy), Husserl shows retention directly intends the *just-past-as-sinking*, while protention pre-sketches imminent musical or practical continuation. Longitudinal intentionality explains pre-reflective self-awareness directly within time-consciousness.',
    nuanceAndEdgeCases:
      'Protention is asymmetrical with retention: retention fixes an irreversible deterministic sink-profile of what just happened, whereas protention remains open, indeterminate, and vulnerable to surprise (a sudden wrong note ruptures protention, retroactively restructuring the musical phrase).',
    argueAndTeachPlaybook:
      'Link Husserl §39 directly to analytic Higher-Order Thought debates: longitudinal intentionality gives Zahavi and Sartre a rock-solid structural model of one-level self-manifestation.',
    linkedConceptIds: ['internal-time-consciousness', 'zahavi-minimal-self'],
    linkedSuiteIds: ['consciousness-studies', 'philosophy-of-mind'],
    primarySource: 'Husserl, On the Phenomenology of the Consciousness of Internal Time (1928), §§11–16, 39',
    recallAnchor: 'Transverse holds the melody; longitudinal holds the stream itself—zero meta-regress.',
  },
  {
    id: 'husserl-passive-synthesis-affection',
    name: 'Passive Synthesis, Affective Allure (Affektion) & Kinesthesia',
    tier: 'Advanced',
    subfield: SF.timePassiveLifeworld,
    definition:
      'Husserl’s genetic excavation of pre-egoic constitution—how temporal fusion, sensory contrast, bodily kinesthetic movement ("I can"), and affective allure (*Affektion*) automatically organize an intelligible perceptual field before active judgment turns toward it.',
    intuitiveAnalogy:
      'Even before you consciously decide to inspect a desk, a bright red siren flashing at the periphery of vision *pulls* your attention (*Affektion*) out of a pre-organized contrasting field rather than hitting your mind as unordered static.',
    mechanism:
      'Moving beyond static morphology, Husserl identifies three laws of passive genesis: primal temporal synthesis, associative pairing/similarity (homogeneity vs. prominence/contrast), and kinesthetic motivation (eye saccades and head turns systematically covarying with visual profiles). Active egoic predication ("This red siren is loud") presupposes this pre-given passive allure.',
    nuanceAndEdgeCases:
      'In Husserl, "passive" never means "unconscious mechanical causality" or lazy inactivity—it designates pre-reflective intentional life operating below the threshold of voluntary egoic fiat (*Ich-Tätigkeit*), directly prefiguring Merleau-Ponty’s body schema and contemporary predictive salience theories.',
    argueAndTeachPlaybook:
      'Use passive synthesis to bridge Husserl and Merleau-Ponty: refute the caricature that Husserl was a dry rationalist who thought explicit judgments build every perception from scratch.',
    linkedConceptIds: ['internal-time-consciousness', 'husserl-habituality-sedimentation', 'merleau-ponty-embodiment'],
    linkedSuiteIds: ['cognitive-science', 'neurophilosophy'],
    primarySource: 'Husserl, Analyses Concerning Passive and Active Synthesis (1918–26 / Hua XI), Parts I–II',
    recallAnchor: 'Before active egoic judgment arrives, passive time, contrast, and kinesthesia pull attention.',
  },
  {
    id: 'husserl-habituality-sedimentation',
    name: 'Egoic Habituality, Sedimentation & Reactivation (Origin of Geometry)',
    tier: 'Advanced',
    subfield: SF.timePassiveLifeworld,
    definition:
      'Husserl’s genetic and generative account of how active insights solidify into enduring personal convictions (*Habitualitäten*) and shared linguistic traditions (*sedimentation*) that can operate mechanically unless *reactivated* back to originary intuition.',
    intuitiveAnalogy:
      'Once you prove the Pythagorean theorem with genuine insight, you don’t re-prove it from scratch daily—it settles like geological sediment into an automatic symbolic shortcut; yet without occasional *reactivation*, future generations recite dead formulas blindly.',
    mechanism:
      'In Cartesian Meditations §32, the Ego is no bare empty pole—every decision leaves an abiding habituality defining "who I am" as a concrete monad. In "The Origin of Geometry" (Crisis Appendix III), written language enables ideal scientific truths to endure across deaths and centuries, yet simultaneously creates the Crisis hazard of empty technical manipulation divorced from lifeworld evidence.',
    nuanceAndEdgeCases:
      'Derrida’s celebrated 1962 *Introduction to the Origin of Geometry* fastens precisely on Husserl’s admission that ideal objectivity *needs* empirical written inscription to become permanent and intersubjective—arguing historical writing both constitutes and threatens pure living presence.',
    argueAndTeachPlaybook:
      'Connect sedimentation immediately to modern AI/LLM debates and STEM pedagogy: using formulas or AI outputs smoothly without reactivating why they hold is Husserlian "technization" (*Technisierung*) in action.',
    linkedConceptIds: ['crisis-lebenswelt', 'husserl-passive-synthesis-affection', 'derrida-voice-presence-trace'],
    linkedSuiteIds: ['philosophy-of-science', 'philosophy-of-technology', 'epistemology'],
    primarySource: 'Husserl, Cartesian Meditations §32; "The Origin of Geometry" (1936, Crisis Appendix III)',
    recallAnchor: 'Insights sediment into habits & written signs; Crisis demands reactivating their originary sense.',
  },
  {
    id: 'husserl-ideas-ii-personalistic-attitude',
    name: 'Ideas II: Naturalistic vs. Personalistic Attitude & Localized Sensations',
    tier: 'Advanced',
    subfield: SF.timePassiveLifeworld,
    definition:
      'Husserl’s groundbreaking unpublished 1912–1928 masterpiece contrasting the *naturalistic attitude* (viewing reality as causally closed physics) with the *personalistic attitude* (encountering motivated persons and expressive lived bodies, *Leib*, governed by localized sensations *Empfindnisse*).',
    intuitiveAnalogy:
      'Staring at a friend’s tear chemically as NaCl water droplets adopts the naturalistic attitude; seeing grief calling for comfort inhabits the personalistic attitude—and crucially, Husserl proves the personalistic world is primary, while the naturalistic frame is a deliberate abstraction.',
    mechanism:
      'In Ideas II §36, Husserl performs the original analysis of one hand touching the other (later immortalized by Merleau-Ponty), showing how tactile *Empfindnisse* (localized lived sensations) convert a physical *Körper* into an aesthesiological, voluntary *Leib* ("organ of will") situated at the spatial zero-point (*Nullpunkt*) of orientation.',
    nuanceAndEdgeCases:
      'Ideas II radically revises the caricature of Husserl as disembodied intellectualist: Merleau-Ponty read Ideas II in manuscript at Leuven in 1939 and explicitly credited it with inspiring his *Phenomenology of Perception* and late *Flesh* ontology.',
    argueAndTeachPlaybook:
      'When teaching Merleau-Ponty’s double-touch example, drop the archival bombshell: Merleau-Ponty lifted it straight from Husserl’s unpublished *Ideas II* §36.',
    linkedConceptIds: ['merleau-ponty-embodiment', 'merleau-ponty-flesh-chiasm', 'crisis-lebenswelt'],
    linkedSuiteIds: ['philosophy-of-mind', 'cognitive-science', 'social-philosophy'],
    primarySource: 'Husserl, Ideas Pertaining to a Pure Phenomenology, Second Book (Ideas II, 1952), §§36–64',
    recallAnchor: 'Personalistic motivation grounds naturalistic physics; *Ideas II* §36 pioneers *Leib* double-touch.',
  },
  {
    id: 'husserl-static-genetic-generative',
    name: 'Static, Genetic & Generative Phenomenology (Steinbock)',
    tier: 'Expert',
    subfield: SF.timePassiveLifeworld,
    definition:
      'The three-dimensional methodological architecture of Husserlian phenomenology—moving from static cross-sections of act-object correlation, to genetic histories of passive synthesis within one ego, to generative intersubjective transmission across birth, death, and homeworld/alienworld cultures.',
    intuitiveAnalogy:
      'Studying a city by inspecting architectural blueprints (static), tracing how one resident’s habits evolved from childhood (genetic), and analyzing multi-generational language, architecture, and border encounters between hometowns and strangers (generative).',
    mechanism:
      'Anthony Steinbock (1995) systematized Husserl’s late *Intersubjectivity* volumes (Hua XV) to demonstrate that generative phenomenology rejects any timeless isolated transcendental Ego: birth, death, language, and cultural normativity co-constitute our *Heimwelt* (homeworld) exclusively in dynamic liminal contrast with an *Fremdwelt* (alienworld).',
    nuanceAndEdgeCases:
      'Notice the methodological twist: generative phenomenology cannot pretend to occupy an absolute neutral "view from nowhere"—the phenomenologist is always already speaking from inside a historical homeworld whose normalities become visible through encounter with the alien.',
    argueAndTeachPlaybook:
      'Use this triad whenever an interlocutor says "Husserl ignored history and culture unlike Heidegger": cite Hua XV and Steinbock to show Husserl built a full generative phenomenology of inter-generational history.',
    linkedConceptIds: ['husserl-habituality-sedimentation', 'husserl-eigenheitssphaere-pairing', 'crisis-lebenswelt'],
    linkedSuiteIds: ['social-philosophy', 'philosophical-schools'],
    primarySource: 'Husserl, Hua XI & XV; Anthony Steinbock, Home and Beyond: Generative Phenomenology after Husserl (1995)',
    recallAnchor: 'Static = structural blueprint; Genetic = individual habit-flow; Generative = generational *Heimwelt/Fremdwelt*.',
  },

  // ============================================================================
  // SF 4: Intersubjectivity, Empathy & Social World (5)
  // ============================================================================
  {
    id: 'schutz-lifeworld-typifications',
    name: 'Alfred Schutz: Typifications, Motives & Social Realms (Umwelt / Mitwelt)',
    tier: 'Basic',
    subfield: SF.intersubjectivitySocial,
    definition:
      'Alfred Schutz’s phenomenological grounding of sociology—analyzing how we navigate social reality via shared *typifications* and "stocks of knowledge," distinguishing *in-order-to* vs. *because* motives, and stratifying social existence into *Umwelt*, *Mitwelt*, *Vorwelt*, and *Folgewelt*.',
    intuitiveAnalogy:
      'Dropping a stamped envelope in a red mailbox presupposes anonymous postal workers behaving according to typical institutional scripts (*Mitwelt*), whereas locking eyes with a neighbor laughing across the table shares immediate reciprocal lived time (*Umwelt*).',
    mechanism:
      'Critiquing Max Weber for leaving "subjective meaning" unanalyzed, Schutz distinguishes future-projected *in-order-to motives* (acting to achieve an end) from retrospective *because motives* (explaining why an action emerged from past history). Across *multiple realities* (dreams, theater, physics, everyday working world), the pragmatic *paramount reality* anchors shared social coordination.',
    nuanceAndEdgeCases:
      'Social typifications are double-edged: they make effortless coordination among strangers possible, yet rigidified typifications harden into cultural prejudice and blind us to the unique individual standing face-to-face in the We-relation.',
    argueAndTeachPlaybook:
      'Connect Schutz directly to modern social ontology and sociology (Berger & Luckmann’s *Social Construction of Reality* grew directly out of Schutz’s seminar at the New School).',
    linkedConceptIds: ['crisis-lebenswelt', 'husserl-eigenheitssphaere-pairing'],
    linkedSuiteIds: ['social-philosophy', 'political-philosophy'],
    primarySource: 'Alfred Schutz, The Phenomenology of the Social World (1932), Ch. 2–4; Collected Papers I (1962)',
    recallAnchor: 'Umwelt = face-to-face We-relation; Mitwelt = anonymous typifications; in-order-to ≠ because.',
  },
  {
    id: 'stein-empathy-three-stages',
    name: 'Edith Stein’s Three-Stage Phenomenology of Empathy (1917)',
    tier: 'Intermediate',
    subfield: SF.intersubjectivitySocial,
    definition:
      'Edith Stein’s classic doctoral dissertation under Husserl analyzing empathy (*Einfühlung*) as a *sui generis* experiential act unfolding across three phases—where the *act* of empathizing is primordial for me, while the *content* (your grief) remains non-primordially yours.',
    intuitiveAnalogy:
      'Hearing a friend’s voice crack with grief: (1) her sorrow hits you as an object across from you; (2) you imaginatively step alongside her interior perspective to explicate her pain; (3) you step back and comprehend the grief once more as *hers*, not your own.',
    mechanism:
      'Stein decisively rejects Theodor Lipps’s "inner imitation / fusion" model and Max Scheler’s claim of direct "inner perception" of others: if I merged into your grief, I would cease experiencing empathy and just suffer my own pain. Empathy requires holding primordial experiencing and non-primordial foreignness together simultaneously.',
    nuanceAndEdgeCases:
      'Stein also pioneers "reiterated empathy" (empathizing with how *you* empathize with *me*), showing how interpersonal validation corrects my blind spots and reveals my own character as an object seen from outside.',
    argueAndTeachPlaybook:
      'Distinguish Stein sharply from pop-psychology "feeling what you feel": true phenomenological empathy preserves the boundary between self and other rather than blurring into emotional contagion.',
    linkedConceptIds: ['scheler-sympathy-contagion', 'husserl-eigenheitssphaere-pairing'],
    linkedSuiteIds: ['ethics', 'social-philosophy', 'philosophy-of-mind'],
    primarySource: 'Edith Stein, On the Problem of Empathy (Zum Problem der Einfühlung, 1917), Ch. 2',
    recallAnchor: '3 stages (emergence -> explication -> objectification): primordial act, non-primordial content.',
  },
  {
    id: 'scheler-sympathy-contagion',
    name: 'Max Scheler: Fellow-Feeling vs. Contagion & Identification',
    tier: 'Basic',
    subfield: SF.intersubjectivitySocial,
    definition:
      'Max Scheler’s razor-sharp taxonomy in The Nature of Sympathy distinguishing genuine ethical *fellow-feeling* (*Mitgefühl*) and shared *community of feeling* (*Miteinanderfühlen*) from mindless *emotional contagion* (*Gefühlsansteckung*) and mystic *emotional identification* (*Einsfühlung*).',
    intuitiveAnalogy:
      'Two parents grieving beside a child’s grave share one sorrow (*Miteinanderfühlen*); a doctor calmly comforting a weeping patient understands and cares about her pain without weeping (*Mitgefühl*); a panicked crowd catching terror like flu germs undergoes *contagion*.',
    mechanism:
      'Emotional contagion transmits mood causally without intentional awareness of the Other as another person—meaning you can catch cheerfulness at a party without caring about anyone there. Genuine *Mitgefühl* preserves the distance between my empathetic awareness and the Other’s distinct suffering.',
    nuanceAndEdgeCases:
      'Scheler famously argued against Lipps and early Husserl that we perceive others’ joy or shame *directly* in their blush or laughter—not via slow analogical inference from our own mirror-muscles ("I know what blushing means inside me, therefore...").',
    argueAndTeachPlaybook:
      'Use Scheler’s taxonomy immediately in ethics or AI-empathy debates: viral outrage online is *emotional contagion*, NOT moral *fellow-feeling*.',
    linkedConceptIds: ['stein-empathy-three-stages', 'scheler-material-value-ethics'],
    linkedSuiteIds: ['ethics', 'social-philosophy'],
    primarySource: 'Max Scheler, The Nature of Sympathy (Wesen und Formen der Sympathie, 1923), Part I, Ch. 2',
    recallAnchor: 'Fellow-feeling (*Mitgefühl*) preserves self-other distance; crowd panic is blind contagion.',
  },
  {
    id: 'scheler-material-value-ethics',
    name: 'Max Scheler: Material Value-Ethics, Ordo Amoris & Ressentiment',
    tier: 'Advanced',
    subfield: SF.intersubjectivitySocial,
    definition:
      'Scheler’s phenomenological critique of Kantian formalism: arguing that values are objective a priori qualities disclosed directly through intentional *value-feeling* (*Wertfühlen*) ordered in an eternal hierarchy (*ordo amoris*)—and corrupted psychologically via *ressentiment*.',
    intuitiveAnalogy:
      'Just as color blindness misses red without disproving wavelengths, an embittered cynic who downgrades nobility into "mere hypocrisy" suffers value-blindness driven by *ressentiment* rather than proving values are subjective whims.',
    mechanism:
      'Kant assumed anything non-rational/emotional must be blind contingent sensory pleasure, leaving only empty formal duty. Scheler counters with a Pascalian "logic of the heart": intentional preferring (*Vorziehen*) ranks four ascending value-modalities—sensory (pleasant/unpleasant), vital (noble/vulgar), spiritual (beauty/truth/justice), and the holy/unholy.',
    nuanceAndEdgeCases:
      'Building on Nietzsche yet inverting him to defend Christian love against bourgeois calculation, Scheler defines *ressentiment* as self-poisoning emotional impotence that falsifies the entire value-scale by pretending unattainable goods are worthless.',
    argueAndTeachPlaybook:
      'Deploy Scheler against the Humean/Kantian false dilemma ("either cold logical calculation or blind subjective gut impulse"): intentional *Wertfühlen* makes emotional cognition value-tracking.',
    linkedConceptIds: ['scheler-sympathy-contagion', 'brentano-intentional-inexistence'],
    linkedSuiteIds: ['ethics', 'axiology'],
    primarySource: 'Max Scheler, Formalism in Ethics and Non-Formal Ethics of Values (1913–16); Ressentiment (1915)',
    recallAnchor: 'Intentional *Wertfühlen* grasps objective value ranks; *ressentiment* inverts the *ordo amoris*.',
  },
  {
    id: 'husserl-eigenheitssphaere-pairing',
    name: 'Fifth Cartesian Meditation: Sphere of Ownness, Pairing & Appresentation',
    tier: 'Advanced',
    subfield: SF.intersubjectivitySocial,
    definition:
      'Husserl’s methodological response to transcendental solipsism in Meditation V: abstracting temporarily to a pure "sphere of ownness" (*Eigenheitssphäre*) solely to trace how another expressive organism triggers passive *pairing* (*Paarung*) and *appresentation* of an irreducible *alter ego*.',
    intuitiveAnalogy:
      'Just as seeing the front facade of a brick house *appresents* (co-intends) an unseen back wall you could walk around to verify, seeing another smiling body pairs with your own lived body to appresent a foreign interiority—except *that* interiority can NEVER become firsthand present to you.',
    mechanism:
      'My lived body (*Leib*) sits at the absolute *Here* (*Nullpunkt*) of perception. When a structurally similar human body enters my perceptual field *There*, passive associative *pairing* transfers the sense "lived body" across, while its expressive behavior continuously harmonizes with an appresented *alter ego*—establishing an objective shared world (*Nature* as intersubjectively accessible).',
    nuanceAndEdgeCases:
      'Critics from Heidegger (§26) and Sartre to Levinas argued Husserl’s *Eigenheitssphäre* still assumes an artificially isolated starting ego. Dan Zahavi counters that Meditation V is only a *thought-experimental* abstraction (and that Husserl elsewhere insists transcendental subjectivity is *always already* intersubjective: "subjectivity is what it is only in intersubjectivity").',
    argueAndTeachPlaybook:
      'Highlight Husserl’s subtle stroke of genius: the *necessary inaccessibility* of the Other’s inner stream isn’t an epistemic failure—if I had direct firsthand access to your pain, you would simply be part of me, erasing genuine alterity.',
    linkedConceptIds: ['stein-empathy-three-stages', 'heidegger-mitsein-fursorge', 'levinas-face-totality-infinity'],
    linkedSuiteIds: ['epistemology', 'social-philosophy', 'philosophy-of-mind'],
    primarySource: 'Husserl, Cartesian Meditations (1931), Meditation V (§§42–56)',
    recallAnchor: 'Ownness abstraction -> bodily *Paarung* -> *appresentation* of an irreducibly foreign ego.',
  },

  // ============================================================================
  // SF 5: Heidegger & Fundamental Ontology (5)
  // ============================================================================
  {
    id: 'heidegger-ontological-difference-seinsfrage',
    name: 'The Seinsfrage, Ontological Difference & Formal Indication',
    tier: 'Basic',
    subfield: SF.heideggerOntology,
    definition:
      'Heidegger’s programmatic retrieval of the Question of Being (*Seinsfrage*) in Being and Time §§1–8: distinguishing *Being* (*Sein*—what lets entities show up as intelligible) from *beings* (*Seiendes*), via *formally indicative* phenomenology rather than static definitions.',
    intuitiveAnalogy:
      'Lighting inside a gallery isn’t one more painting hanging on the wall—yet without the lighting, no painting could appear as a painting; metaphysics stared at the grandest paintings (God, Substance, Atoms) while forgetting the lighting itself.',
    mechanism:
      'Heidegger overturns three traditional prejudices (that Being is "universal," "indefinable," and "self-evident"), arguing Dasein holds *ontic* priority (it exists by caring about Being) and *ontological* priority (understanding Being is built into its existence). Phenomenology (§7) means *apophainesthai ta phainomena*: letting what conceals itself (Being) show itself from itself.',
    nuanceAndEdgeCases:
      'Early Heidegger warns that existential terms ("Dasein," "Care") operate as *formal indications* (*formale Anzeige*): non-binding signposts pointing each listener toward concrete existential enactment, never rigid botanical classifications.',
    argueAndTeachPlaybook:
      'Expose the core error in asking "Is Being a big invisible thing?": remind listeners immediately of the *ontological difference*—Being is NOT a super-entity (*Seiendes*), any more than "meaningfulness" is a heavy rock.',
    linkedConceptIds: ['heidegger-dasein-tools', 'husserl-mereology-categorial-intuition', 'heidegger-aletheia-ecstatic-temporality'],
    linkedSuiteIds: ['metaphysics', 'western-philosophy'],
    primarySource: 'Heidegger, Being and Time (1927), §§1–7, 9',
    recallAnchor: 'Being ≠ super-entity; phenomenology lets concealed conditions of intelligibility appear.',
  },
  {
    id: 'heidegger-das-man-falling',
    name: 'Das Man ("The They"), Idle Talk & Structural Falling (Verfallen)',
    tier: 'Basic',
    subfield: SF.heideggerOntology,
    definition:
      'Heidegger’s existential diagnosis of everyday public conformity: Dasein’s initial absorption in the anonymous social standard (*das Man*), enacted through idle talk (*Gerede*), novelty-hunting curiosity (*Neugier*), and ambiguity (*Zweideutigkeit*) as structural falling (*Verfallen*).',
    intuitiveAnalogy:
      'Choosing books, jokes, and moral outrage strictly because "everybody is talking about them" lets an invisible crowd live your life for you while reassuring you that you chose freely.',
    mechanism:
      'In §§27 and 35–38, *das Man* performs "averageness" and "leveling down," disburdening Dasein of existential responsibility (*Seinsentlastung*). *Gerede* passes along clever slogans detached from originary encounter; *Neugier* hops restlessly from spectacle to spectacle without dwelling.',
    nuanceAndEdgeCases:
      'Heidegger insists *Verfallen* (falling) is NOT a moral sin, theological Fall from Eden, or contemptible mass-culture snobbery—it is a positive, structurally inevitable *existentiale* enabling shared language and norms, from which authenticity (*Eigentlichkeit*) is only ever an existential *modification*.',
    argueAndTeachPlaybook:
      'Correct the romantic-individualist misreading of authenticity: for Heidegger, being authentic never means fleeing society to live in a cabin; it means taking over your inherited *das Man* possibilities lucidly as your own.',
    linkedConceptIds: ['heidegger-dasein-tools', 'heidegger-mitsein-fursorge', 'heidegger-angst-care-death-conscience'],
    linkedSuiteIds: ['social-philosophy', 'philosophical-schools'],
    primarySource: 'Heidegger, Being and Time (1927), §§27, 35–38',
    recallAnchor: '*Das Man* disburdens Dasein via *Gerede*/*Neugier*; falling is structural, not moral sin.',
  },
  {
    id: 'heidegger-befindlichkeit-verstehen-rede',
    name: 'Equiprimordial Disclosedness: Befindlichkeit, Verstehen & Rede',
    tier: 'Intermediate',
    subfield: SF.heideggerOntology,
    definition:
      'The three co-original pillars composing Dasein’s "There" (*Da*) in §§28–34: *Befindlichkeit* (thrown attunement via moods), *Verstehen* (projective understanding of possibilities), and *Rede* (meaningful articulation underlying both speech and silence).',
    intuitiveAnalogy:
      'Stepping into a workshop, you are simultaneously tuned into an atmosphere like calm focus or dread (*Befindlichkeit*), already oriented toward what the tools allow you to build (*Verstehen*), and situated inside an articulated web of significance (*Rede*).',
    mechanism:
      '*Befindlichkeit* reveals thrownness (*Geworfenheit*)—you never design yourself from zero—while *Verstehen* sketches possibilities ("for-the-sake-of-which"). In §§32–33, explicit interpretation (*Auslegung*) unfolds pre-predicative understanding along the *hermeneutic circle* (fore-having, fore-sight, fore-conception), establishing the practical *hermeneutic "as"* prior to detached propositional *apophantic "as"*.',
    nuanceAndEdgeCases:
      'Because mood (*Stimmung*) and understanding are equiprimordial, Heidegger dissolves the artificial cognition-vs.-emotion split: moods are never blind internal chemistry coloring neutral facts—every understanding is already mood-attuned, and every mood carries world-disclosing understanding.',
    argueAndTeachPlaybook:
      'Use §33’s contrast between the *hermeneutic "as"* (grabbing a door handle *as* exit without saying a word) and the *apophantic "as"* ("The handle is brass") to debunk linguistic intellectualism.',
    linkedConceptIds: ['heidegger-dasein-tools', 'gadamer-ricoeur-hermeneutic-phenomenology'],
    linkedSuiteIds: ['epistemology', 'philosophy-of-mind'],
    primarySource: 'Heidegger, Being and Time (1927), §§28–34',
    recallAnchor: 'Mood (thrownness) + Understanding (projection) + Discourse = Dasein’s equiprimordial *Da*.',
  },
  {
    id: 'heidegger-angst-care-death-conscience',
    name: 'Angst, Care (Sorge), Being-Toward-Death & Call of Conscience',
    tier: 'Advanced',
    subfield: SF.heideggerOntology,
    definition:
      'Heidegger’s existential crisis-nexus uniting world-collapse (*Angst*), Dasein’s structural wholeness (*Sorge*), existential finitude (*Sein-zum-Tode*), and the silent call of conscience summoning Dasein to own up to its *Schuldigsein* (ontological guilt) in *anticipatory resoluteness*.',
    intuitiveAnalogy:
      'Sudden existential dread unhooks your everyday busyness like gravity turning off: nobody can die your death for you, revealing starkly that you were never the self-made author of your own thrown starting point—yet you must choose anyway.',
    mechanism:
      'Heidegger contrasts animal *perishing* (*Verenden*) and medical *demise* (*Ableben*) with existential *dying* (*Sterben*): death as the "ownmost, non-relational, certain, indefinite, and non-outstrippable" possibility of the impossibility of existence. Conscience calls silently from Dasein’s uncanny depths, disclosing existential *guilt* ("being the null basis of a nullity"—choosing one path necessarily excludes others from an unchosen thrown past).',
    nuanceAndEdgeCases:
      'Being-toward-death is NOT suicide or morbid obsession: anticipating death (*Vorlaufen*) frees Dasein from trivial herd-illusions so it can act resolutely inside finite historical situations rather than postponing existence endlessly.',
    argueAndTeachPlaybook:
      'Clarify why Heidegger defines *Schuldigsein* (guilt) ontologically rather than morally: even a saint is ontologically "guilty" because finite existence always rests on an unchosen thrown past and negates unchosen possibilities.',
    linkedConceptIds: ['heidegger-das-man-falling', 'heidegger-aletheia-ecstatic-temporality'],
    linkedSuiteIds: ['ethics', 'philosophical-schools'],
    primarySource: 'Heidegger, Being and Time (1927), §§40–41, 46–62',
    recallAnchor: 'Angst strips *das Man* -> death & null-basis guilt individualize -> anticipatory resoluteness.',
  },
  {
    id: 'heidegger-aletheia-ecstatic-temporality',
    name: 'Aletheia (§44), Ecstatic Temporality (§65) & Destruktion (§6)',
    tier: 'Expert',
    subfield: SF.heideggerOntology,
    definition:
      'The unifying ontological capstone of Being and Time: truth as unconcealment (*aletheia*) grounding propositional correspondence; *ecstatic temporality* (future-led unity of *Sorge*) displacing vulgar clock-time; and the positive *Destruktion* exposing Western metaphysics’ ancient bias toward constant presence (*ousia*).',
    intuitiveAnalogy:
      'A sequence of ticks on a stopwatch ("now, now, now") is a flattened shadow of how you actually live time—standing out simultaneously into future commitments (*ahead*), inherited habits (*having-been*), and present tools (*alongside*).',
    mechanism:
      'In §65, temporality (*Zeitlichkeit*) is the meaning of Care: the *future* (*Zukunft*—coming toward oneself via death/projection) holds primary existential weight over *having-been* (*Gewesenheit*) and *making-present* (*Gegenwart*). In §6, *Destruktion* traces how ancient Greek ontology read Being silently through one narrow temporal mode—present-at-hand presence (*parousia/ousia*)—sparking the entire Western tradition of substance metaphysics.',
    nuanceAndEdgeCases:
      'In later writings ("On the Essence of Truth" and "The End of Philosophy"), Heidegger famously retracted claiming *aletheia* literally meant "truth" in Homer/Parmenides, reframing *aletheia* more radically as the mysterious *clearing* (*Lichtung*) that simultaneously conceals and reveals—a move paralleling his *Kehre* toward technology (*Gestell*) and releasement (*Gelassenheit*).',
    argueAndTeachPlaybook:
      'Pinpoint the sharpest divergence between Husserl and Heidegger in one sentence: Husserl anchors time in the living *present* (*Urimpression*), whereas Heidegger anchors temporality in the existential *future* (*Zukunft*).',
    linkedConceptIds: ['heidegger-ontological-difference-seinsfrage', 'heidegger-angst-care-death-conscience', 'derrida-voice-presence-trace'],
    linkedSuiteIds: ['metaphysics', 'philosophy-of-technology', 'western-philosophy'],
    primarySource: 'Heidegger, Being and Time (1927), §§6, 44, 65, 78–82; The Question Concerning Technology (1954)',
    recallAnchor: '*Aletheia* precedes agreement; ecstatic future grounds Care; *Destruktion* unmasks *ousia*-presence.',
  },

  // ============================================================================
  // SF 6: Existential & Embodied Phenomenology (5)
  // ============================================================================
  {
    id: 'sartre-transcendence-of-ego-freedom',
    name: 'Sartre’s Non-Egological Consciousness, En-Soi/Pour-Soi & Nihilation',
    tier: 'Basic',
    subfield: SF.existentialEmbodied,
    definition:
      'Jean-Paul Sartre’s radical purification of Husserlian intentionality: expelling the transcendental "I" from unreflective consciousness (*The Transcendence of the Ego*), splitting inert *being-in-itself* (*en-soi*) from self-nihilating *being-for-itself* (*pour-soi*), and uncovering freedom in vertigo/anguish.',
    intuitiveAnalogy:
      'Walking a narrow cliff trail, you fear falling rocks (*fear*), then suddenly realize nothing physically stops you from stepping off (*anguish*)—exposing the hollow gap of freedom separating your past resolves from your next instant.',
    mechanism:
      'Because consciousness is pure translucent outward directedness with non-thetic *conscience (de) soi*, it lacks solid inner essence: the *pour-soi* "is what it is not (future possibilities) and is not what it is (fixed past)"—constantly introducing *nothingness* (such as Pierre’s felt absence in a café) into the opaque plenitude of *en-soi*.',
    nuanceAndEdgeCases:
      'Sartre’s early model in *The Emotions* (1939) and *The Imaginary* (1940) treats emotion as "magical transformation" when instrumental paths jam (fainting before an unavoidable threat) and distinguishes perceiving (open to infinite observation) from imagining (limited to "quasi-observation" of what consciousness put in).',
    argueAndTeachPlaybook:
      'Refute the pop slogan "existence precedes essence means you can be whatever you dream": clarify that for Sartre, it means consciousness has no pre-programmed essence *prior* to its concrete choices in a real situation.',
    linkedConceptIds: ['sartre-bad-faith-and-the-look', 'zahavi-minimal-self'],
    linkedSuiteIds: ['philosophical-schools', 'consciousness-studies', 'philosophy-of-mind'],
    primarySource: 'Sartre, The Transcendence of the Ego (1936); Being and Nothingness (1943), Intro & Part I Ch. 1',
    recallAnchor: 'No inner "I" behind unreflective flow; *pour-soi* introduces nothingness and dizzying freedom.',
  },
  {
    id: 'sartre-bad-faith-and-the-look',
    name: 'Bad Faith (Mauvaise Foi) & The Look (Le Regard)',
    tier: 'Intermediate',
    subfield: SF.existentialEmbodied,
    definition:
      'Sartre’s famous existential analyses of self-evasion (*bad faith*—manipulating the tension between facticity and transcendence within one translucent consciousness) and intersubjective exposure (*the Look*—when another’s gaze turns my free world inside out into an observed object).',
    intuitiveAnalogy:
      'The hyper-robotic café waiter acts like a wind-up doll to pretend he *is* "a waiter" the way an inkwell *is* an inkwell (denying transcendence); meanwhile, crouched at a keyhole, hearing footsteps instantly turns you from pure voyeur-subject into a shameful thing pinned under another’s judgment.',
    mechanism:
      'In *Being and Nothingness* I.2, bad faith relies on "metastable" concepts oscillating between facticity ("I am just what my past shows") and transcendence ("I am totally free of my past"). Even Sartre’s "Champion of Sincerity" falls into bad faith by demanding someone confess "I am a coward" as a fixed permanent stone rather than a revisable choice. In III.1, *le regard* proves the Other directly—not via cool bodily inference—through an internal "hemorrhage" of my world.',
    nuanceAndEdgeCases:
      'Note Sartre’s own footnote at the end of *Bad Faith*: escape requires a "radical conversion" (*authenticity*)—a self-recovery of corrupted being rather than impossible total sincerity.',
    argueAndTeachPlaybook:
      'Use Sartre’s *sincerity paradox* to hook students immediately: why does demanding "just admit what you essentially are!" sometimes push a person deeper into bad faith?',
    linkedConceptIds: ['sartre-transcendence-of-ego-freedom', 'beauvoir-ambiguity-situated-gender', 'husserl-eigenheitssphaere-pairing'],
    linkedSuiteIds: ['ethics', 'social-philosophy', 'philosophical-schools'],
    primarySource: 'Sartre, Being and Nothingness (1943), Part I Ch. 2 ("Bad Faith") & Part III Ch. 1 §4 ("The Look")',
    recallAnchor: 'Bad faith oscillates between facticity & transcendence; *le regard* objectifies me via shame.',
  },
  {
    id: 'beauvoir-ambiguity-situated-gender',
    name: 'Simone de Beauvoir: Ethics of Ambiguity & Situated Embodiment',
    tier: 'Intermediate',
    subfield: SF.existentialEmbodied,
    definition:
      'Simone de Beauvoir’s decisive revision of Sartrean existentialism: grounding ethics in our fundamental *ambiguity* (simultaneously free transcendent subject and vulnerable object for others), distinguishing ontological *freedom* from concrete *power*, and analyzing gendered embodiment as lived *situation* (*The Second Sex*).',
    intuitiveAnalogy:
      'A captive prisoner retains internal consciousness (*freedom*), yet systemic oppression locks the doors of concrete worldly *power*—proving individual liberation is hollow unless we actively dismantle oppressive situations blocking others’ open futures.',
    mechanism:
      'In *The Ethics of Ambiguity* (1947), Beauvoir diagnoses failures to inhabit ambiguity—the sub-man (apathy), serious man (idolizing fixed values like money or dogma), nihilist, adventurer, and passionate man—arguing genuine moral freedom requires willing *others’* freedom. In *The Second Sex* (1949), she deploys Husserl, Heidegger, and Merleau-Ponty to show how woman is socially constructed as the *Inessential Other*, confined to immanence rather than biological destiny.',
    nuanceAndEdgeCases:
      'Beauvoir’s maxim "One is not born, but rather becomes, woman" (*On ne naît pas femme: on le devient*) is NOT naive social-constructionist denial of physical bodies—she draws explicitly on Merleau-Ponty to treat the body itself as a *situation* mediating how biology is lived through social norms and possibilities.',
    argueAndTeachPlaybook:
      'Highlight Beauvoir’s exact correction of early Sartre: Sartre initially implied a slave in chains is just as free internally as a king; Beauvoir proves oppression shrinks concrete agency by closing off the open *future* (*power* vs. bare *freedom*).',
    linkedConceptIds: ['sartre-bad-faith-and-the-look', 'merleau-ponty-schneider-intentional-arc'],
    linkedSuiteIds: ['ethics', 'social-philosophy', 'political-philosophy'],
    primarySource: 'Simone de Beauvoir, The Ethics of Ambiguity (1947); The Second Sex (1949), Intro & Vol. II',
    recallAnchor: 'Freedom ≠ power; human ambiguity demands willing others free; lived body = gendered situation.',
  },
  {
    id: 'merleau-ponty-schneider-intentional-arc',
    name: 'Schneider’s Breakdown, Intentional Arc & Optimal Grip',
    tier: 'Advanced',
    subfield: SF.existentialEmbodied,
    definition:
      'Merleau-Ponty’s neuropsychological and perceptual syntheses in *Phenomenology of Perception*: exposing the split between concrete habitual grasping (*Greifen*) and abstract virtual pointing (*Zeigen*) in patient Schneider, unifying cognition via the *intentional arc*, and describing perception’s norm as *optimal grip*.',
    intuitiveAnalogy:
      'Stepping back inside an art gallery until a huge canvas stops looking blurred or cut off and suddenly "clicks" into clear visual equilibrium illustrates *optimal grip*—your body continuously resolves tiny tensions toward maximum perceptual clarity without running explicit equations.',
    mechanism:
      'Schneider retained fluent concrete workshop actions (stitching leather, swatting mosquitoes) yet failed abstract commands ("touch your nose with eyes closed") because his *intentional arc*—the embodied bridge projecting possible virtual scenarios over present situations—was damaged. Merleau-Ponty replaces Sartre’s absolute freedom with *situated freedom* anchored in sedimented habits and an unreflective *tacit cogito* supporting the *spoken cogito*.',
    nuanceAndEdgeCases:
      'In later notes (*The Visible and the Invisible*), Merleau-Ponty sharply criticized his own 1945 notion of the *tacit cogito* as still too indebted to a solitary philosophy of consciousness—pushing him toward *Flesh* and *Chiasm*.',
    argueAndTeachPlaybook:
      'Use Hubert Dreyfus’s favorite Merleau-Pontian example—the *optimal grip* in elevator spacing or museum viewing—to explain normativity in perception without mental rules.',
    linkedConceptIds: ['merleau-ponty-embodiment', 'merleau-ponty-flesh-chiasm', 'beauvoir-ambiguity-situated-gender'],
    linkedSuiteIds: ['cognitive-science', 'neurophilosophy', 'philosophy-of-ai'],
    primarySource: 'Merleau-Ponty, Phenomenology of Perception (1945), Part I Ch. 3, Part II Ch. 3, Part III Ch. 1 & 3',
    recallAnchor: 'Schneider separates *Greifen* from *Zeigen*; intentional arc + optimal grip = situated embodied agency.',
  },
  {
    id: 'merleau-ponty-flesh-chiasm',
    name: 'The Flesh (La Chair), Chiasm & Reversibility (Visible and Invisible)',
    tier: 'Expert',
    subfield: SF.existentialEmbodied,
    definition:
      'Merleau-Ponty’s unfinished late non-dualist ontology rethinking perception not as a subjective body facing an alien object-world, but as an elemental intertwining (*chiasm*) within one shared sensible fabric (*la chair* / the Flesh) marked by *reversibility* and slight *écart* (dehiscence).',
    intuitiveAnalogy:
      'Think of two facing mirrors—or pressing your left hand with your right: the perceiver can only see and touch because the perceiver is *made of the same visible, tangible stuff* as the world, creating a reciprocal fold rather than an immaterial spirit poking dead matter.',
    mechanism:
      'Expanding Husserl’s *Ideas II* §36 double-sensation, Merleau-Ponty notes that as my right hand explores my left hand touching a cup, my left hand nearly reverses into the *touching* subject—yet total coincidence always slips just out of reach (*écart*). That productive divergence opens perceptual depth, language, and intercorporeal empathy without needing Cartesian minds or Sartrean *pour-soi* negation.',
    nuanceAndEdgeCases:
      'Warn against confusing *la chair* (Flesh) with biological meat or hylozoism/panpsychism: Flesh is an ontological *element* (like Greek water/fire/air) naming the relational thickness between seer and seen.',
    argueAndTeachPlaybook:
      'Show how *The Visible and the Invisible* solves a major blind spot of 1945: in *Phenomenology of Perception*, "body-subject" risked sounding like a fleshy proxy for the Cartesian subject; *Flesh* dissolves the subject-object divide altogether.',
    linkedConceptIds: ['merleau-ponty-schneider-intentional-arc', 'husserl-ideas-ii-personalistic-attitude', 'levinas-saying-vs-said-substitution'],
    linkedSuiteIds: ['metaphysics', 'aesthetics', 'consciousness-studies'],
    primarySource: 'Merleau-Ponty, The Visible and the Invisible (1964), Ch. 4 ("The Intertwining—The Chiasm")',
    recallAnchor: 'Flesh = shared sensible medium; touching-touched *reversibility* stops just short of fusion (*écart*).',
  },

  // ============================================================================
  // SF 7: Alterity, Hermeneutics & Radical Givenness (5)
  // ============================================================================
  {
    id: 'levinas-face-totality-infinity',
    name: 'Emmanuel Levinas: Totality, Infinity & Epiphany of the Face',
    tier: 'Basic',
    subfield: SF.alterityHermeneutics,
    definition:
      'Levinas’s epochal ethical critique of Western ontology in *Totality and Infinity* (1961): attacking philosophies that reduce the stranger to a theme inside my concepts (*Totality*), grounding human life in bodily *enjoyment* (*jouissance*), and declaring *ethics as first philosophy* triggered by the *Face of the Other*.',
    intuitiveAnalogy:
      'If I classify every person I meet by psychological type, nationality, or tool-use, I swallow them into my mental empire (*Totality*); actually locking eyes with an unguarded stranger confronts me with an unmasterable ethical appeal ("Do not kill me") that shatters my self-sufficiency (*Infinity*).',
    mechanism:
      'Drawing on Descartes’s Third Meditation "Idea of the Infinite" (an idea exceeding my finite mind’s capacity to produce it), Levinas argues the *Face* (*visage*) is neither a physical portrait of eyes/nose nor a Sartrean hostile battle-gaze: it is ethical vulnerability commanding infinite, asymmetrical responsibility prior to mutual contracts.',
    nuanceAndEdgeCases:
      'Levinas directly challenges Heidegger twice: (1) our everyday relation to food, sunlight, and air is sensory *enjoyment* (*jouissance*), NOT grim utilitarian tool-coping (*Zuhandenheit*); (2) before Dasein worries about *its own* death, the Face confronts me with the Other’s mortality and commands my responsibility.',
    argueAndTeachPlaybook:
      'Preempt the biggest misreading of Levinas’s "Face": clarify that the Face isn’t literally biometric facial geometry—you encounter the Face equally in an outstretched hand or a crying voice begging mercy.',
    linkedConceptIds: ['levinas-saying-vs-said-substitution', 'husserl-eigenheitssphaere-pairing', 'heidegger-dasein-tools'],
    linkedSuiteIds: ['ethics', 'social-philosophy'],
    primarySource: 'Emmanuel Levinas, Totality and Infinity (1961), Sections I–III',
    recallAnchor: 'Ontology totalizes the Other into the Same; the Face interrupts via infinite ethical responsibility.',
  },
  {
    id: 'gadamer-ricoeur-hermeneutic-phenomenology',
    name: 'Gadamer & Ricoeur: Fusion of Horizons, Hermeneutic Arc & Ipse/Idem',
    tier: 'Intermediate',
    subfield: SF.alterityHermeneutics,
    definition:
      'The post-Heideggerian hermeneutic wing of phenomenology: Hans-Georg Gadamer’s *historically effected consciousness* and *fusion of horizons* (*Truth and Method* 1960), paired with Paul Ricoeur’s *hermeneutic arc* mediating distanciation and appropriation plus his *idem* vs. *ipse* identity (*Oneself as Another* 1990).',
    intuitiveAnalogy:
      'Understanding an ancient text or stranger isn’t erasing your own worldview (impossible) nor projecting your ego over theirs—it is weaving a widened horizon together; meanwhile, keeping a promise thirty years later despite changed habits shows *ipse* selfhood outlasting bare physical sameness (*idem*).',
    mechanism:
      'Gadamer rehabilitates *prejudice* (*Vorurteil*—pre-judgment) as our enabling foothold inside history (*Wirkungsgeschichte*), opposing naive Enlightenment hostility to tradition. Ricoeur bridges Gadamerian belonging and Habermasian critique via the *hermeneutic arc* (naive understanding -> structural explanation via textual *distanciation* -> enriched appropriation), and famously balances a *hermeneutics of suspicion* (Marx, Nietzsche, Freud) with a *hermeneutics of restoration*.',
    nuanceAndEdgeCases:
      'Ricoeur’s *Oneself as Another* solves Parfit’s personal-identity puzzles phenomenologically: genetic/biological sameness (*idem*) shifts across decades, yet ethical fidelity ("Here I stand; you can count on me") establishes narrative *ipse* identity through kept promises.',
    argueAndTeachPlaybook:
      'Show how Ricoeur’s *idem*/*ipse* distinction resolves analytic fission/teletransportation paradoxes by shifting focus from mere sameness-of-stuff to ethical promise-keeping.',
    linkedConceptIds: ['heidegger-befindlichkeit-verstehen-rede', 'zahavi-minimal-self'],
    linkedSuiteIds: ['ethics', 'recent-philosophy', 'philosophical-schools'],
    primarySource: 'Hans-Georg Gadamer, Truth and Method (1960); Paul Ricoeur, From Text to Action (1986) & Oneself as Another (1990)',
    recallAnchor: 'Gadamer fuses historical horizons; Ricoeur links suspicion/restoration & *ipse* promise vs. *idem* sameness.',
  },
  {
    id: 'levinas-saying-vs-said-substitution',
    name: 'Levinas’s Otherwise than Being: Saying (le Dire), Said (le Dit) & Substitution',
    tier: 'Expert',
    subfield: SF.alterityHermeneutics,
    definition:
      'Levinas’s mature linguistic-phenomenological turn in *Otherwise than Being* (1974): contrasting pre-thematic vulnerable ethical exposure (*le Dire* / Saying) with stabilized ontological language (*le Dit* / Said), radicalized as hostage *substitution* for the Other and balanced by the *Third* (*le Tiers*).',
    intuitiveAnalogy:
      'Trying to explain an unconditional promise inside static ontological nouns ("being," "essence") freezes the living act of addressing someone—just as writing down a breathless confession pins a butterfly to cardboard; yet once a *Third* stranger enters the room, calculation and justice (*le Dit*) become morally unavoidable.',
    mechanism:
      'Responding directly to Jacques Derrida’s 1964 critique ("Violence and Metaphysics" argued *Totality and Infinity* still spoke Greek ontological language against ontology), Levinas stops hunting an uncontaminated external standpoint and instead uses *unsaying* (*dédire*) inside philosophical language to gesture toward the *Saying*—describing the ethical subject as *hostage*, "one-for-the-other" (*substitution*) prior to egoic choice.',
    nuanceAndEdgeCases:
      'Without the *Third* (*le Tiers*), Levinas’s infinite asymmetry ("I owe the Other everything, even to my own skin") would collapse if two Others demanded mutually incompatible help. The Third introduces comparison, law, courts, and philosophy itself—justifying why *le Dit* is a necessary ethical betrayal.',
    argueAndTeachPlaybook:
      'Demonstrate the Derrida–Levinas dialogue in seminars: *Otherwise than Being* is Levinas’s disciplined response to Derrida—transforming how phenomenology handles language, passivity, and justice.',
    linkedConceptIds: ['levinas-face-totality-infinity', 'derrida-voice-presence-trace'],
    linkedSuiteIds: ['ethics', 'political-philosophy'],
    primarySource: 'Emmanuel Levinas, Otherwise than Being or Beyond Essence (1974), Ch. 1–5',
    recallAnchor: '*Saying* = exposed ethical address; *Said* = ontological statement; *the Third* forces justice.',
  },
  {
    id: 'derrida-voice-presence-trace',
    name: 'Derrida’s Speech and Phenomena: Auto-Affection, Retention & Trace',
    tier: 'Expert',
    subfield: SF.alterityHermeneutics,
    definition:
      'Jacques Derrida’s incisive 1967 deconstruction of Husserl inside *Speech and Phenomena*: proving that Husserl’s attempt to isolate pure self-present meaning (*Ausdruck*) inside silent internal voice (*s’entendre-parler*) collapses because Husserl’s own *retention* already introduces non-presence, repeatability (*iterability*), and *trace* into the living present.',
    intuitiveAnalogy:
      'Imagine claiming silent inner thought needs zero external signs because you hear yourself instantaneously with zero gap—yet Husserl’s own time lectures show that even hearing a syllable *requires* retaining a fading past trace and projecting a future syllable, smashing pure zero-delay presence.',
    mechanism:
      'Husserl relies on internal hearing-oneself-speak (*auto-affection*) as the model of absolute self-presence uncontaminated by spatial worldly indication (*Anzeichen*). Derrida turns Husserl’s own *Internal Time-Consciousness* (§§11–39) against *Logical Investigation I*: because the "living present" is structurally woven from non-present *retention* and *protention*, pure presence is always already split by spacing and deferral (*différance*).',
    nuanceAndEdgeCases:
      'Critics like Dan Zahavi and J. Claude Evans push back sharply: does Derrida confuse *representation* with *retention*? Husserl explicitly denies retention makes the just-past present via an indicative sign—and pre-reflective self-awareness may precede linguistic signs altogether.',
    argueAndTeachPlaybook:
      'Never dismiss Derrida as "playing word games outside phenomenology": show *Speech and Phenomena* is an ultra-close internal reading pitting Husserl’s 1905 time-lectures directly against Husserl’s 1901 semantic theory.',
    linkedConceptIds: ['husserl-expression-vs-indication', 'husserl-protention-and-double-intentionality', 'zahavi-minimal-self'],
    linkedSuiteIds: ['philosophical-schools', 'recent-philosophy', 'epistemology'],
    primarySource: 'Jacques Derrida, Speech and Phenomena (La Voix et le phénomène, 1967), Ch. 1–6',
    recallAnchor: 'Husserl’s own *retention* contaminates silent self-present *Ausdruck* with trace & *différance*.',
  },
  {
    id: 'marion-saturated-phenomenon',
    name: 'Jean-Luc Marion: Phenomenology of Givenness & Saturated Phenomena',
    tier: 'Expert',
    subfield: SF.alterityHermeneutics,
    definition:
      'Jean-Luc Marion’s radicalization of Husserlian phenomenology under the rule "so much reduction, so much givenness"—arguing that beyond *poor* and *common-law* objects, *saturated phenomena* overwhelm every Kantian conceptual horizon via excessive intuition across four types (Event, Idol, Flesh, Icon), dethroning the sovereign "I" into *l’adonné* (the gifted).',
    intuitiveAnalogy:
      'Normally, your mental cup holds more than the water poured in (poor concepts like numbers, or tools neatly matched by use); in a blinding trauma, overwhelming artwork, acute bodily agony, or another’s gaze, an ocean crashes over the tiny cup, inverting subject into awe-struck recipient.',
    mechanism:
      'Marion inverts Kant’s four categories of understanding where intuition *exceeds* intention: (1) *Event* (exceeds Quantity—unforeseeable historical/personal rupture, uncontainable by causes); (2) *Idol* (exceeds Quality—bedazzling artwork saturating the gaze); (3) *Flesh* (exceeds Relation—auto-affective suffering/pleasure admitting no external distance, drawing on Michel Henry); (4) *Icon* (exceeds Modality—the Other’s irreducible counter-gaze rendering me visible to them).',
    nuanceAndEdgeCases:
      'Secular phenomenologists (Dominique Janicaud in *The Theological Turn of French Phenomenology*, 1991) accused Marion and Levinas of smuggling theology past epoché; Marion replies that *possibility* of saturated givenness—including mundane trauma, birth, and artworks—is strictly phenomenological, leaving Revelation purely as a structural *possibility* rather than dogmatic proof.',
    argueAndTeachPlaybook:
      'Summarize Marion’s entire system via his famous inversion of Kant: Kant made objects obey the subject’s finite conceptual conditions; Marion restores phenomena to unconditional *givenness* (*donation*) constituting *l’adonné* after the event.',
    linkedConceptIds: ['levinas-face-totality-infinity', 'merleau-ponty-flesh-chiasm', 'husserl-principle-of-all-principles'],
    linkedSuiteIds: ['aesthetics', 'metaphysics', 'epistemology'],
    primarySource: 'Jean-Luc Marion, Being Given (1997), Books III–IV; In Excess (2001); Dominique Janicaud (1991)',
    recallAnchor: 'Intuition overflows concept across Event, Idol, Flesh, Icon -> sovereign "I" becomes *l’adonné*.',
  },

  // ============================================================================
  // SF 8: Neurophenomenology, Selfhood & Psychopathology (5)
  // ============================================================================
  {
    id: 'gallagher-ownership-agency-body-image',
    name: 'Sense of Ownership vs. Sense of Agency & Body Schema vs. Body Image',
    tier: 'Basic',
    subfield: SF.neurophenomenologyMind,
    definition:
      'Shaun Gallagher’s foundational distinctions separating pre-reflective *sense of ownership* (undergoing a movement/thought as mine) from *sense of agency* (initiating/causing it), alongside separating the automatic sensorimotor *body schema* from conscious perceptual/conceptual *body image*.',
    intuitiveAnalogy:
      'If a friend shoves your elbow unexpectedly, you still feel "my arm moved" (*ownership*) without feeling "I chose to move it" (*agency*); meanwhile, you type effortlessly via automatic finger trajectories (*body schema*) without picturing a visual diagram of your knuckles (*body image*).',
    mechanism:
      'Clinical dissociations prove these pairs are real and neurally distinct: in *anarchic hand syndrome* or schizophrenic *delusions of alien control*, ownership persists while sense of agency collapses. Conversely, Ian Waterman—who lost tactile and proprioceptive nerve feedback from the neck down—lost his automatic *body schema* yet remarkably learned to walk by consciously steering his limbs with visual *body image* attention.',
    nuanceAndEdgeCases:
      'Notice the warning: when Waterman’s lights go out in a dark room, he collapses immediately—confirming that conscious visual *body image* is an exhausting surrogate that never possesses the effortless automaticity of an intact *body schema*.',
    argueAndTeachPlaybook:
      'Use the unexpected-shove test and Ian Waterman’s real medical case to make Gallagher’s distinctions unforgettable in under 60 seconds.',
    linkedConceptIds: ['merleau-ponty-embodiment', 'zahavi-minimal-self', 'sass-parnas-ipseity-hyperreflexivity'],
    linkedSuiteIds: ['cognitive-science', 'neurophilosophy', 'consciousness-studies'],
    primarySource: 'Shaun Gallagher, "Philosophical conceptions of the self" (2000) & How the Body Shapes the Mind (2005)',
    recallAnchor: 'Unexpected push = Ownership without Agency; Waterman = Body Image compensating lost Body Schema.',
  },
  {
    id: 'varela-thompson-neurophenomenology-enaction',
    name: 'Francisco Varela & Evan Thompson: Neurophenomenology & Enactivism',
    tier: 'Intermediate',
    subfield: SF.neurophenomenologyMind,
    definition:
      'Francisco Varela’s 1996 *neurophenomenology*—pairing trained first-person phenomenological invariants with third-person neurodynamics via *reciprocal/mutual constraints*—extended by Evan Thompson’s *Mind in Life* (2007) into autopoietic *sense-making* across biology and consciousness.',
    intuitiveAnalogy:
      'Instead of staring blindly at noisy EEG waves hoping "pain" pops out, train observers via epoché to distinguish fine-grained attention shifts before scanning, using first-person experiential stages to decode large-scale neural synchrony—and vice versa.',
    mechanism:
      'Varela rejects both mystical dualism and naive neural reduction: in landmark visual-illusion/epilepsy studies (Lutz et al. 2002), subjects trained to report subtle *preparatory attentional states* unlocked sharp differences in gamma-band phase-synchrony across EEG trials previously dismissed as random noise. Thompson grounds intentionality biologically in *autopoiesis* (self-producing living organization) generating *sense-making* ("deep continuity of life and mind").',
    nuanceAndEdgeCases:
      'Strict Husserlians ask whether neurophenomenology risks collapsing transcendental constitution into empirical correlation; Thompson and Zahavi emphasize that Varela advocates *non-reductive mutual circulation* rather than eliminating first-person irreducible givenness.',
    argueAndTeachPlaybook:
      'Show why Varela titled his 1996 paper "A Methodological Remedy for the Hard Problem": he doesn’t invent a new metaphysical substance—he bridges the explanatory gap *pragmatically* by upgrading both first-person rigor and dynamical neural analysis.',
    linkedConceptIds: ['epoche-and-reductions', 'gallagher-front-loaded-interaction-theory', 'petitmengin-microphenomenology-carel'],
    linkedSuiteIds: ['cognitive-science', 'consciousness-studies', 'neurophilosophy'],
    primarySource: 'Francisco Varela, "Neurophenomenology" (1996); Evan Thompson, Mind in Life (2007)',
    recallAnchor: 'Trained epoché + dynamical EEG/fMRI = mutual constraints; autopoietic life = primitive sense-making.',
  },
  {
    id: 'gallagher-front-loaded-interaction-theory',
    name: 'Front-Loaded Phenomenology & Interaction Theory (IT vs. TT/ST)',
    tier: 'Advanced',
    subfield: SF.neurophenomenologyMind,
    definition:
      'Shaun Gallagher’s two major contributions to cognitive science: *front-loaded phenomenology* (building phenomenological contrasts directly into empirical lab design without training subjects in epoché) and *Interaction Theory* (explaining social understanding via direct embodied engagement rather than mindreading theories).',
    intuitiveAnalogy:
      'Rather than forcing lab participants to meditate for weeks before an fMRI scan (Varela), *front-loaded* design structures the experimental tasks directly around agency vs. ownership; meanwhile, *Interaction Theory* notes you directly *see* anger in a clenched jaw rather than secretly inferring invisible mental states.',
    mechanism:
      'Mainstream analytic cognitive science splits social cognition into *Theory-Theory* (TT: running folk-psychological causal theories about hidden minds) and *Simulation-Theory* (ST: simulating another’s brain inside one’s own). Drawing on Scheler, Stein, and Merleau-Ponty, Gallagher and Zahavi propose *Interaction Theory* (IT): primary intersubjectivity (infant gaze/mimicry) and secondary intersubjectivity (joint attention in shared practical contexts) give direct perceptual access to expressive intentions.',
    nuanceAndEdgeCases:
      'Gallagher concedes TT/ST-like explicit inference still enters late in life when behavior turns bizarre or opaque ("why is she staring at the ceiling silently?")—insisting only that detached third-person mindreading is *derivative*, never our baseline mode of encountering others.',
    argueAndTeachPlaybook:
      'Deploy Interaction Theory against standard "Theory of Mind" assumptions in developmental psychology: infants imitate tongues and coordinate joint attention long before passing false-belief Sally-Anne tests.',
    linkedConceptIds: ['gallagher-ownership-agency-body-image', 'scheler-sympathy-contagion', 'varela-thompson-neurophenomenology-enaction'],
    linkedSuiteIds: ['cognitive-science', 'philosophy-of-mind', 'social-philosophy'],
    primarySource: 'Shaun Gallagher, "Phenomenology and Experimental Design" (2003); Gallagher & Zahavi, The Phenomenological Mind (2008)',
    recallAnchor: 'Front-loaded = phenomenology built into lab tasks; Interaction Theory beats pure mindreading.',
  },
  {
    id: 'petitmengin-microphenomenology-carel',
    name: 'Micro-Phenomenology, Bodily Memory & Phenomenology of Illness',
    tier: 'Advanced',
    subfield: SF.neurophenomenologyMind,
    definition:
      'Applied contemporary phenomenological methods extending first-person precision into real life and medicine: Claire Petitmengin’s *micro-phenomenological elicitation interviews*, Thomas Fuchs’s *bodily resonance* in psychiatric disorders, and Havi Carel’s analysis of *bodily doubt* in chronic illness.',
    intuitiveAnalogy:
      'Asking "how did you solve that math insight?" usually yields abstract opinions ("I thought hard"); Petitmengin’s *micro-phenomenology* guides you back to the concrete lived micro-gesture—revealing a fleeting kinesthetic lightness or inner visual shift moments before words appeared.',
    mechanism:
      'Petitmengin (2006) trains interviewers to redirect subjects away from "satellite" beliefs/explanations toward pre-reflective *evocation* of a singular past instant—capturing subtle prodromes of epileptic seizures or contemplative breakthroughs. In medical phenomenology, Havi Carel (2016) shows illness shatters our tacit *bodily certainty* into uncanny *bodily doubt* (like a Heideggerian tool-breakdown inside our own lungs), while Thomas Fuchs diagnoses melancholic depression as *corporealization* and temporal *desynchronization* from shared social rhythm.',
    nuanceAndEdgeCases:
      'Critics ask whether Petitmengin’s retrospective interviews risk confabulating artifacts under questioning; micro-phenomenologists counter with rigorous content-free questioning protocols (*non-inductive* "how did that manifest?") corroborated across temporal neural markers.',
    argueAndTeachPlaybook:
      'Illustrate phenomenology’s urgent real-world relevance using Carel’s clinical epistemic injustice + Fuchs’s depressed *corporealization*: doctors who treat bodies strictly as *Körper* miss the patient’s transformed *Leib* and *Lebenswelt*.',
    linkedConceptIds: ['varela-thompson-neurophenomenology-enaction', 'merleau-ponty-embodiment'],
    linkedSuiteIds: ['applied-philosophy', 'cognitive-science', 'neurophilosophy'],
    primarySource: 'Claire Petitmengin (2006); Thomas Fuchs, Ecology of the Brain (2018); Havi Carel, Phenomenology of Illness (2016)',
    recallAnchor: 'Micro-phenomenology harvests pre-reflective micro-shifts; Carel/Fuchs map illness as *Leib* breakdown.',
  },
  {
    id: 'sass-parnas-ipseity-hyperreflexivity',
    name: 'Ipseity-Hyperreflexivity Model & EASE Psychopathology',
    tier: 'Expert',
    subfield: SF.neurophenomenologyMind,
    definition:
      'Louis Sass and Josef Parnas’s phenomenological model of schizophrenia spectrum disorders: identifying core pre-delusional anomalies as a dual disturbance of the minimal self (*ipseity*) combining *diminished self-affection* (fading tacit for-me-ness) with *hyperreflexivity* (compulsive objectification of normally silent experience).',
    intuitiveAnalogy:
      'Normally your breathing, swallowing, and quiet background thoughts carry silent "mineness" transparently so you attend to the street ahead; in ipseity disturbance, that background spotlight snaps onto your own thinking process as if a stranger were broadcasting words inside your ears.',
    mechanism:
      'Operationalized clinically via the *EASE* (*Examination of Anomalous Self-Experience*, Parnas et al. 2005), Sass and Parnas show that prior to flamboyant persecutory delusions or hallucinations, patients experience subtle *loss of common sense* (Heideggerian breakdown of natural practical orientation), spatialization of thought, and *hyperreflexive* self-monitoring—transforming silent pre-reflective thoughts into alien quasi-objects (*thought insertion*).',
    nuanceAndEdgeCases:
      'Crucially distinguishes *schizophrenia* from *mania* or *autism* or simple *narrative-identity confusion*: schizophrenic hyperreflexivity isn’t voluntary philosophical brooding—it is an involuntary structural fragmentation of Husserlian passive synthesis and Zahavi’s minimal *for-me-ness*.',
    argueAndTeachPlaybook:
      'Refute crude anti-phenomenology skepticism by pointing to the empirical predictive validity of EASE interviews in clinical psychiatry: phenomenological philosophy directly predicts transition risk from prodromal states to psychosis.',
    linkedConceptIds: ['zahavi-minimal-self', 'gallagher-ownership-agency-body-image', 'husserl-passive-synthesis-affection'],
    linkedSuiteIds: ['consciousness-studies', 'neurophilosophy', 'cognitive-science'],
    primarySource: 'Louis A. Sass & Josef Parnas, "Schizophrenia, Consciousness, and the Self" (2003); Parnas et al., EASE (2005)',
    recallAnchor: 'Diminished *for-me-ness* + involuntary *hyperreflexivity* -> minimal-self fracture precedes delusion.',
  },
];
