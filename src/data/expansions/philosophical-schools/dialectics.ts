import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
  TeachingScript,
} from '../../../types/philosophy.ts';
import { SF } from './concepts.ts';

export const addedChains: ConceptualChain[] = [
  {
    id: 'chain-hellenistic-ethics-physics',
    title: 'Physics as Moral Therapy: Cynicism, Stoicism, Epicureanism & Skepticism',
    subfield: SF.HELLENISTIC,
    arcSummary:
      'Traces how Hellenistic schools anchor ethics in radical views of nature, social convention, causality, and belief suspension—transforming physics and epistemology into daily medicine for anxiety.',
    synthesisTakeaway:
      'Every Hellenistic school connects how you live to what you take reality and knowledge to be: deface convention (Cynics), align with providential logos (Stoics), shed fear via atomism (Epicureans), or purge dogma altogether (Pyrrhonists).',
    linkedConceptIds: [
      'cynic-parrhesia-askesis',
      'stoic-oikeiosis-cosmopolitanism',
      'stoic-compatibilist-fate',
      'epicurean-tetrapharmakos-desires',
      'epicurean-clinamen-atomism',
      'academic-vs-pyrrhonian-skepticism',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Cynic Askēsis Against Nomos',
        thinkerOrText: 'Diogenes of Sinope & Crates (Diogenes Laertius VI)',
        claim: 'Civic vanity and wealth are counterfeit currency; self-sufficiency requires physical training and shameless honesty.',
        transitionWhy: 'Stripping away social illusions leaves open whether virtuous self-sufficiency needs any positive cosmology or civic engagement.',
      },
      {
        stepNumber: 2,
        label: 'Stoic Oikeiōsis & Cosmopolis',
        thinkerOrText: 'Zeno & Hierocles (Cicero, De Finibus III)',
        claim: 'Natural self-preservation matures into rational harmony with cosmic logos, re-admitting health and civic roles as preferred indifferents.',
        transitionWhy: 'If nature is governed by unbroken providential fate (heimarmenē), Stoics must defend moral responsibility.',
      },
      {
        stepNumber: 3,
        label: 'Compatibilist Cylinder & Co-Fated Action',
        thinkerOrText: 'Chrysippus (Cicero, De Fato 28–43)',
        claim: 'External impressions only trigger; internal prohairesis determines assent, and effort is co-fated with outcomes.',
        transitionWhy: 'Epicureans reject Stoic providence and unbroken determinism as both frightening and suffocating.',
      },
      {
        stepNumber: 4,
        label: 'Epicurean Atomism & Tetrapharmakos',
        thinkerOrText: 'Epicurus (Letter to Menoeceus) & Lucretius (De Rerum Natura II–III)',
        claim: 'Atoms, void, unconcerned gods, and the uncaused clinamen dispel fear of divine wrath, death, and ironclad fate.',
        transitionWhy: 'Both Stoics and Epicureans still advance sweeping dogmatic theories of hidden cosmic natures.',
      },
      {
        stepNumber: 5,
        label: 'Academic Critique & Pyrrhonian Purgative',
        thinkerOrText: 'Carneades (Academica II) & Sextus Empiricus (PH I)',
        claim: 'While Carneades acts on tested plausibility (pithanon), Sextus turns opposing dogmas to equipollence so ataraxia follows without hidden beliefs.',
        transitionWhy: 'Completes the therapeutic loop by showing tranquility can arise from relinquishing certainty rather than mastering physics.',
      },
    ],
  },
  {
    id: 'chain-early-modern-causation',
    title: 'The Causation Crisis: From Pineal Influx to Occasionalism, Harmony & Custom',
    subfield: SF.RATIONALISM_EMPIRICISM,
    arcSummary:
      'Follows the astonishing Early Modern cascade triggered by Descartes’s substance dualism—showing how rationalist critiques of finite causal influx paved the road directly to Hume’s skeptical empiricism.',
    synthesisTakeaway:
      'Malebranche, Spinoza, and Leibniz dismantled finite transeunt causation long before Hume; Hume kept their negative premise (no observed necessary connection) while dropping God as the metaphysical glue.',
    linkedConceptIds: [
      'cartesian-methodic-doubt-cogito',
      'malebranche-occasionalism-vision-in-god',
      'spinoza-substance-monism-parallelism',
      'leibniz-monads-psr-harmony',
      'locke-berkeley-qualities-substratum',
      'hume-causation-bundle-mill-induction',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Cartesian Interaction Impasse',
        thinkerOrText: 'Descartes (Meditations VI) & Princess Elisabeth (1643 Letters)',
        claim: 'Unextended thinking mind and extended body allegedly interact at the pineal gland, provoking Elisabeth’s objection about non-contact motion.',
        transitionWhy: 'Successors conclude genuinely heterogeneous substances cannot push or transmit properties across boundaries.',
      },
      {
        stepNumber: 2,
        label: 'Malebranche’s Occasionalism',
        thinkerOrText: 'Nicolas Malebranche (The Search After Truth VI.2.3)',
        claim: 'True causation requires perceived necessary connection; since neither minds nor billiard balls show any, God alone acts on each finite occasion.',
        transitionWhy: 'Critics object that occasionalism reduces God to performing perpetual piecemeal miracles.',
      },
      {
        stepNumber: 3,
        label: 'Spinoza’s Parallelism & Leibniz’s Harmony',
        thinkerOrText: 'Spinoza (Ethics IIp7) & Leibniz (Monadology §§7, 78)',
        claim: 'Spinoza absorbs mind and body as attributes of one substance; Leibniz replaces cross-monad influx with pre-established harmony.',
        transitionWhy: 'Empiricists ask how we even possess clear rational insight into substance or necessary power.',
      },
      {
        stepNumber: 4,
        label: 'Locke’s Substratum & Berkeley’s Purge',
        thinkerOrText: 'Locke (Essay II.xxi–xxiii) & Berkeley (Principles §§25–33)',
        claim: 'Locke concedes we have no clear idea of substance or active physical power; Berkeley denies inert matter can cause anything, leaving only minds.',
        transitionWhy: 'Hume extends Berkeley’s knife to mental substances and theological rescue bridges alike.',
      },
      {
        stepNumber: 5,
        label: 'Humean Constant Conjunction & Mill’s Canons',
        thinkerOrText: 'Hume (Enquiry VII) & J.S. Mill (System of Logic III.viii)',
        claim: 'We perceive succession and contiguity, never necessary power; habit projects expectation, which Mill later codifies into experimental inductive canons.',
        transitionWhy: 'Hume’s skeptical conclusion forces Kant’s transcendental turn to rescue natural science.',
      },
    ],
  },
  {
    id: 'chain-kant-to-absolute-idealism',
    title: 'From Transcendental Limits to Absolute Idealism: Kant to Bradley & Royce',
    subfield: SF.IDEALISM_CRITIQUE,
    arcSummary:
      'Maps how Kant’s unstable boundary between phenomenal appearances and unknowable things-in-themselves provoked Fichte, Schelling, Hegel, and Anglo-American Absolute Idealists to unify subjectivity, nature, and history.',
    synthesisTakeaway:
      'Post-Kantian idealists did not reject Kant’s Copernican breakthrough—they fought over how to eliminate the self-contradictory "unknowable thing-in-itself" without lapsing into subjective solipsism.',
    linkedConceptIds: [
      'kant-copernican-aesthetic-analytics',
      'kant-antinomies-practical-postulates',
      'fichte-self-positing-tathandlung',
      'schelling-naturphilosophie-identity',
      'hegel-sittlichkeit-recognition',
      'bradley-royce-absolute-idealism',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Kantian Dual-World Tension',
        thinkerOrText: 'Kant (Critique of Pure Reason) & F.H. Jacobi (1787)',
        claim: 'Kant restricts knowledge to phenomena while seemingly relying on noumenal things-in-themselves to "affect" sensibility—provoking Jacobi’s famous dilemma.',
        transitionWhy: 'To preserve transcendental philosophy without violating Kant’s own ban on noumenal causality, the thing-in-itself must go.',
      },
      {
        stepNumber: 2,
        label: 'Fichte’s Self-Positing Tathandlung',
        thinkerOrText: 'J.G. Fichte (Wissenschaftslehre 1794 & Natural Right 1796)',
        claim: 'Reason grounds itself in active self-positing (Tathandlung) encountering practical resistance (Anstoß) and interpersonal summons (Aufforderung).',
        transitionWhy: 'Schelling protests that Fichte reduces non-human nature to a mere obstacle for human moral striving.',
      },
      {
        stepNumber: 3,
        label: 'Schelling’s Naturphilosophie & Freedom',
        thinkerOrText: 'F.W.J. Schelling (System 1800 & Freedom Essay 1809)',
        claim: 'Nature is visible Spirit developing toward self-consciousness, yet concrete existence and evil exceed purely rational system.',
        transitionWhy: 'Hegel rejects Schelling’s intellectual intuition as "the night in which all cows are black," demanding conceptual articulation.',
      },
      {
        stepNumber: 4,
        label: 'Hegel’s Historical Geist & Sittlichkeit',
        thinkerOrText: 'G.W.F. Hegel (Phenomenology 1807 & Philosophy of Right 1820)',
        claim: 'Subject and object mediate each other through historical contradictions, mutual recognition, and institutional Sittlichkeit.',
        transitionWhy: 'Anglo-American thinkers absorb Hegelian holism against nineteenth-century British empiricism.',
      },
      {
        stepNumber: 5,
        label: 'Bradley’s Regress & Royce’s Community',
        thinkerOrText: 'F.H. Bradley (Appearance and Reality) & Josiah Royce (World and the Individual)',
        claim: 'Bradley dissolves external relations into Absolute Experience, while Royce integrates Hegelian totality with Peircean semiotic interpretation.',
        transitionWhy: 'In reaction against Bradleyan monism, Russell and Moore launch early analytic realism, while James champions pluralism.',
      },
    ],
  },
  {
    id: 'chain-pragmatism-positivism-arc',
    title: 'Meaning by Practice vs. Meaning by Verification: Peirce to Carnap & Rorty',
    subfield: SF.PRAGMATISM_POSITIVISM,
    arcSummary:
      'Compares the twin anti-metaphysical revolutions of Classical Pragmatism and Logical Positivism, showing how Vienna Circle foundationalism gradually curved back toward holistic pragmatism.',
    synthesisTakeaway:
      'While Positivism tried to draw a razor-sharp logical boundary around empirical meaning, internal tensions (protocol sentences, analyticity, framework tolerance) converged toward Dewey and Rorty’s anti-foundationalist pragmatism.',
    linkedConceptIds: [
      'peirce-fixation-abduction-realism',
      'james-radical-empiricism-will-to-believe',
      'dewey-addams-experimental-democracy',
      'vienna-circle-verificationism-protocols',
      'carnap-internal-external-frameworks',
      'rorty-antirepresentationalism-ironism',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Peirce’s Experimental Meaning & Realism',
        thinkerOrText: 'C.S. Peirce ("How to Make Our Ideas Clear", 1878)',
        claim: 'Conceptual meaning consists in conceivable experimental bearings, anchored by communal abductive-inductive inquiry.',
        transitionWhy: 'James broadens practical consequences to vital personal and moral contexts, while Dewey and Addams socialize inquiry.',
      },
      {
        stepNumber: 2,
        label: 'James, Dewey & Addams on Lived Inquiry',
        thinkerOrText: 'James (Pragmatism), Dewey (Logic) & Addams (Democracy and Social Ethics)',
        claim: 'Truth and value emerge dynamically inside problematic lived situations and democratic experimentation rather than timeless detachment.',
        transitionWhy: 'Across the Atlantic, Vienna Circle thinkers demand stricter symbolic-logic criteria to eradicate speculative metaphysics.',
      },
      {
        stepNumber: 3,
        label: 'Positivist Verificationism & Protocol Splits',
        thinkerOrText: 'Schlick ("Positivism and Realism"), Ayer (LTL) & Neurath ("Protocol Sentences")',
        claim: 'Non-analytic claims require empirical verifiability; yet Neurath denies Schlick’s incorrigible observation foundations ("rebuilding the ship at sea").',
        transitionWhy: 'Carnap generalizes verificationism into flexible choice among linguistic frameworks.',
      },
      {
        stepNumber: 4,
        label: 'Carnap’s Internal/External Tolerance',
        thinkerOrText: 'Rudolf Carnap ("Empiricism, Semantics, and Ontology", 1950)',
        claim: 'Existence questions inside a framework are logical or empirical; choosing a framework itself is strictly pragmatic.',
        transitionWhy: 'Once external ontology becomes pragmatic, analytic philosophy’s resistance to Dewey begins to dissolve.',
      },
      {
        stepNumber: 5,
        label: 'Rorty’s Neopragmatist Turn',
        thinkerOrText: 'Richard Rorty (Philosophy and the Mirror of Nature, 1979)',
        claim: 'Building on Sellars and Quine, Rorty drops representational foundations altogether, reuniting post-positivist analytic thought with Dewey.',
        transitionWhy: 'Shifts the debate from mirroring reality to negotiating vocabularies, solidarity, and public justification.',
      },
    ],
  },
  {
    id: 'chain-existential-revolt',
    title: 'From Lonely Anxiety to Situated Revolt & Fidelity: Kierkegaard to Marcel',
    subfield: SF.EXISTENTIALISM,
    arcSummary:
      'Charts the internal evolution of existential philosophy from Kierkegaard and Nietzsche’s nineteenth-century ruptures through Heideggerian ontology to French wartime dilemmas of ambiguity, revolt, and fidelity.',
    synthesisTakeaway:
      'Existentialism is not a single bleak creed: it moves from Kierkegaardian inwardness and Nietzschean revaluation into Heidegger’s care, Beauvoir’s intersubjective liberation, Camus’s measure, and Marcel’s participatory mystery.',
    linkedConceptIds: [
      'kierkegaard-spheres-leap-subjectivity',
      'nietzsche-genealogy-ressentiment-amor-fati',
      'heidegger-dasein-care-authenticity',
      'sartre-for-itself-bad-faith-look',
      'beauvoir-ambiguity-immanence-transcendence',
      'camus-marcel-absurd-mystery',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Kierkegaard’s Single Individual',
        thinkerOrText: 'Søren Kierkegaard (Postscript & Concept of Anxiety)',
        claim: 'Abstract Hegelian systems omit the existing individual confronting dread, uncertainty, and passionate decision.',
        transitionWhy: 'Nietzsche shares the critique of systemic herd conformity while rejecting Kierkegaard’s Christian paradox.',
      },
      {
        stepNumber: 2,
        label: 'Nietzsche’s Genealogy & Affirmation',
        thinkerOrText: 'Friedrich Nietzsche (Genealogy of Morality & Gay Science)',
        claim: 'Moral universals disguise ressentiment; after the Death of God, humans must forge life-affirming values under amor fati.',
        transitionWhy: 'Heidegger radicalizes existential themes into a formal ontological analytic of human Being (Dasein).',
      },
      {
        stepNumber: 3,
        label: 'Heidegger’s Dasein, Angst & Temporality',
        thinkerOrText: 'Martin Heidegger (Being and Time §§15–53)',
        claim: 'Anxiety tears Dasein from anonymous Das Man conformity into resolute, finite Being-toward-death and Care.',
        transitionWhy: 'Sartre translates Heideggerian themes into a dualism of free consciousness versus inert facticity.',
      },
      {
        stepNumber: 4,
        label: 'Sartre’s Bad Faith & Beauvoir’s Ambiguity',
        thinkerOrText: 'Sartre (Being and Nothingness) & Beauvoir (Ethics of Ambiguity)',
        claim: 'Freedom cannot hide behind fixed roles without bad faith; Beauvoir proves concrete freedom requires dismantling others’ oppression.',
        transitionWhy: 'Post-war debates test how rebellion avoids either suicidal despair or revolutionary terror.',
      },
      {
        stepNumber: 5,
        label: 'Camus’s Absurd Measure & Marcel’s Mystery',
        thinkerOrText: 'Camus (The Rebel) & Gabriel Marcel (Being and Having)',
        claim: 'Camus sets moral limits inside shared rebellion ("I rebel—therefore we exist"), while Marcel contrasts detached problems with relational mysteries.',
        transitionWhy: 'Demonstrates existentialism’s spectrum from secular measured solidarity to dialogical faith.',
      },
    ],
  },
  {
    id: 'chain-sign-power-critique',
    title: 'From Differential Signs to Power, Deconstruction & Communicative Critique',
    subfield: SF.STRUCTURALISM_CRITICAL,
    arcSummary:
      'Connects Saussure’s structural linguistics to post-structuralist critiques of centered subjectivity (Foucault, Derrida, Deleuze) and the Frankfurt School debate between Adorno’s negative dialectics and Habermas’s communicative reason.',
    synthesisTakeaway:
      'Twentieth-century continental critique divides over whether reason itself is irreversibly entangled with domination and deferral, or whether everyday speech holds emancipatory validity standards.',
    linkedConceptIds: [
      'saussure-levi-strauss-barthes',
      'foucault-episteme-genealogy-biopower',
      'derrida-iterability-pharmakon-trace',
      'deleuze-difference-rhizome-immanence',
      'horkheimer-adorno-dialectic-enlightenment',
      'habermas-communicative-rationality-lifeworld',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Saussure’s Differential System',
        thinkerOrText: 'Ferdinand de Saussure (Course in General Linguistics, 1916)',
        claim: 'Linguistic signs lack natural essence; meaning arises strictly from arbitrary differences within synchronic langue.',
        transitionWhy: 'Lévi-Strauss and Barthes extend differential structural analysis to kinship, myth, and ideological media.',
      },
      {
        stepNumber: 2,
        label: 'Structural Anthropology & Mythologies',
        thinkerOrText: 'Lévi-Strauss (The Savage Mind) & Barthes (Mythologies)',
        claim: 'Unconscious binary structures and second-order bourgeois myths manufacture apparent naturalness out of historical conventions.',
        transitionWhy: 'Post-structuralists break open static structural centers by injecting history, power, and irreducible difference.',
      },
      {
        stepNumber: 3,
        label: 'Derrida’s Trace & Deleuze’s Rhizome',
        thinkerOrText: 'Derrida (Of Grammatology) & Deleuze (Difference and Repetition)',
        claim: 'Derrida shows every binary rests on an iterable supplement/différance; Deleuze affirms productive multiplicity over Hegelian representation.',
        transitionWhy: 'Foucault shifts from purely linguistic structure to institutional genealogies of bodies and truth-regimes.',
      },
      {
        stepNumber: 4,
        label: 'Foucault’s Power/Knowledge & Frankfurt Critique',
        thinkerOrText: 'Foucault (Discipline and Punish) & Horkheimer/Adorno (Dialectic of Enlightenment)',
        claim: 'Disciplinary normalization and the Culture Industry manufacture compliant subjectivity inside modern rationality itself.',
        transitionWhy: 'Habermas intervenes to rescue normative critique from sliding into self-defeating skepticism about reason.',
      },
      {
        stepNumber: 5,
        label: 'Habermas’s Communicative Rescue',
        thinkerOrText: 'Jürgen Habermas (Theory of Communicative Action & Philosophical Discourse of Modernity)',
        claim: 'Distinguishing instrumental domination from communicative understanding grounds democratic critique of colonized lifeworlds.',
        transitionWhy: 'Establishes the defining late-modern fault line between deconstructive/genealogical suspicion and discourse ethics.',
      },
    ],
  },
  {
    id: 'chain-kyoto-overcoming-modernity',
    title: 'Subject, Nothingness & Śūnyatā: The Kyoto School Philosophical Trajectory',
    subfield: SF.KYOTO_COMPARATIVE,
    arcSummary:
      'Follows three generations of the Kyoto School as they confront Western dualism, Hegelian dialectic, and European nihilism through Pure Experience, Basho, Metanoetics, and Śūnyatā.',
    synthesisTakeaway:
      'The Kyoto School neither blindly copies Western philosophy nor isolates Buddhist scripture: it exposes where Western substance metaphysics hits nihilism and proposes non-reified Absolute Nothingness as a constructive logical-existential cure.',
    linkedConceptIds: [
      'nishida-pure-experience-basho',
      'tanabe-logic-of-species-metanoetics',
      'nishitani-sunyata-nihilism-emptiness',
      'comparative-hellenistic-kyoto-kenosis',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Pre-Reflective Pure Experience',
        thinkerOrText: 'Nishida Kitarō (An Inquiry into the Good, 1911)',
        claim: 'Direct experience (junsui keiken) precedes the secondary abstraction splitting knower from known.',
        transitionWhy: 'Critics warn "pure experience" still sounds psychological, prompting Nishida to build a logical ontology of place.',
      },
      {
        stepNumber: 2,
        label: 'Logic of Basho & Absolute Nothingness',
        thinkerOrText: 'Nishida ("Basho", 1926 & "Nothingness and the Religious Worldview", 1945)',
        claim: 'Inverting Aristotle’s subject-substance logic, Nishida situates beings and oppositional consciousness inside the unobjectifiable place (basho) of Zettai Mu.',
        transitionWhy: 'Tanabe worries contemplative basho neglects concrete historical conflict and collective socio-political mediation.',
      },
      {
        stepNumber: 3,
        label: 'Tanabe’s Species & Metanoetics',
        thinkerOrText: 'Tanabe Hajime (Logic of Species; Philosophy as Metanoetics, 1946)',
        claim: 'Absolute Nothingness operates strictly as dialectical mediation; post-war metanoia surrenders autonomous jiriki reason into tariki renewal.',
        transitionWhy: 'Nishitani turns to European nihilism (Nietzsche, Heidegger, Sartre) to show why modernity collapses without emptiness.',
      },
      {
        stepNumber: 4,
        label: 'Nishitani’s Field of Śūnyatā',
        thinkerOrText: 'Nishitani Keiji (Religion and Nothingness, 1961)',
        claim: 'Passing through the abyssal field of nihility empties emptiness itself, revealing dynamic circuminsessional interdependence (egō).',
        transitionWhy: 'Opens rigorous comparative bridges with Pyrrhonism, Spinoza, and contemporary critique without erasing ontological difference.',
      },
      {
        stepNumber: 5,
        label: 'Dialogical Cross-Traditional Critique',
        thinkerOrText: 'Kyoto School in Global Dialogue (vs. Spinoza, Hegel, Heidegger, Sextus)',
        claim: 'Absolute Nothingness offers a non-substantialist alternative to both Western onto-theology and despairing secular nihilism.',
        transitionWhy: 'Positions non-Western traditions as active conceptual interlocutors reshaping contemporary schools.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'arg-epicurus-death-symmetry',
    title: 'Epicurus & Lucretius on Why Death Is Nothing to Us (Plus Symmetry)',
    subfield: SF.HELLENISTIC,
    proponent: 'Epicurus & Lucretius',
    sourceWork: 'Epicurus, Letter to Menoeceus 124–127; Lucretius, De Rerum Natura III.830–977',
    premises: [
      '1. All good and evil consist in sensation (perception of pleasure or pain), because living awareness requires atomic soul-cohesion.',
      '2. Death is total deprivation of sensation: when we exist, death is not yet present; when death arrives, we no longer exist to feel anything.',
      '3. Lucretius adds the Symmetry Principle: infinite future post-mortem non-existence mirrors the infinite pre-natal eternity before our birth, which causes us zero retrospective horror.',
    ],
    bridgeRule:
      'Harm requires an extant conscious subject or an asymmetric deprivation that makes one state rationally worse than its structurally identical counterpart.',
    conclusion:
      'Therefore, death is neither good nor bad for the one who dies, and fear of being dead—or grieving infinite post-mortem oblivion—is irrational.',
    steelmanVersion:
      'Even granting we want more good experiences while alive, fearing the *state* of death (or eternal post-mortem non-being while overlooking pre-natal non-being) rests on illicitly smuggling a ghostly "spectator self" into one’s own coffin.',
    classicObjection:
      'Thomas Nagel and deprivation theorists object that death harms us comparatively—not by painful feeling, but by depriving us of future goods we would have enjoyed had we lived longer, whereas pre-natal earlier birth is metaphysically constrained by our genetic origin.',
    counterReply:
      'Epicureans reply that a mortal life’s highest good (ataraxia) is complete in quality rather than needing infinite duration (Principal Doctrine 19), and even deprivation worries presuppose an unfulfilled craving for immortality.',
    seminarDebateMove:
      'Separate clearly between fearing *dying* (which can involve pain), fearing *being dead* (Epicurus’s target), and regretting *missed future projects* (Nagel’s deprivation angle).',
    teachingAnalogy:
      'Ask students if they lie awake weeping over missing the Renaissance in 1490; Lucretius hands you a mirror showing pre-birth eternity and post-death eternity are the exact same dreamless void.',
  },
  {
    id: 'arg-carneades-pithanon',
    title: 'Carneades’ Criterion of the Persuasive (Pithanon) Against Stoic Katalepsis',
    subfield: SF.HELLENISTIC,
    proponent: 'Carneades (New Academy)',
    sourceWork: 'Sextus Empiricus, Against the Mathematicians VII.166–189; Cicero, Academica II.98–104',
    premises: [
      '1. No sensory impression possesses an intrinsic infallibility mark guaranteeing it could never arise from what is not (identical twins, wax pomegranates, vivid dreams).',
      '2. Therefore, the Stoic kataleptic impression fails as an absolute criterion of truth, and the wise person must withhold dogmatic assent (epoche).',
      '3. Yet practical life and deliberation do not collapse into paralysis (apraxia), because impressions still appear with varying degrees of subjective persuasiveness (pithanotes).',
    ],
    bridgeRule:
      'Practical guidance requires only graded subjective coherence and scrutiny, never infallible epistemic certainty.',
    conclusion:
      'Therefore, agents should guide action by impressions that are persuasive (pithanon), uncontradicted/concurring (aperispastos), and thoroughly tested (diexodeumenon), without asserting absolute truth.',
    steelmanVersion:
      'Carneades anticipates modern fallibilist probabilistic epistemology: you can cross a bridge after checking its planks and shadows without needing a Cartesian guarantee that an evil demon isn’t fooling you.',
    classicObjection:
      'Stoics charge that relying on "persuasiveness" already covertly assents to likelihood of truth, while Pyrrhonists like Sextus charge Carneades with sneaking back dogmatic epistemic ranking.',
    counterReply:
      'Clitomachus defends Carneades by distinguishing dogmatic assent (approving a claim as true) from merely "following" (sequi) an appearance practically—like an experienced sailor judging weather clues while admitting storm risk.',
    seminarDebateMove:
      'Draw the three-tier staircase of Carneades’ pithanon on the board: (1) merely plausible, (2) plausible + uncontradicted by context, (3) plausible + uncontradicted + systematically inspected.',
    teachingAnalogy:
      'Seeing a coiled shape in a dim storeroom: you hesitate (level 1), notice nothing moving and clear lighting (level 2), poke it gently with a stick to verify it’s rope, not a snake (level 3)—all without claiming infallible metaphysics.',
  },
  {
    id: 'arg-malebranche-occasionalism',
    title: 'Malebranche’s Necessary-Connection Argument for Occasionalism',
    subfield: SF.RATIONALISM_EMPIRICISM,
    proponent: 'Nicolas Malebranche',
    sourceWork: 'The Search After Truth (1674–1675), Book VI, Part 2, Ch. 3',
    premises: [
      '1. A true cause is one between which and its effect the mind perceives a necessary connection.',
      '2. When examining finite bodies (e.g., colliding billiard balls) or finite wills (e.g., my deciding to lift my arm without knowing muscle physiology), the mind perceives NO necessary connection to their alleged effects.',
      '3. Only between the will of an omnipotent, infinitely perfect Being (God) and the state God wills does a contradiction follow if the effect fails to occur.',
    ],
    bridgeRule:
      'Causal efficacy is identical with logically or metaphysically necessary efficacy of will.',
    conclusion:
      'Therefore, finite creatures possess zero genuine causal power; God is the sole true efficient cause, acting consistently on the "occasion" of finite events.',
    steelmanVersion:
      'Malebranche shows that Cartesian conservation of motion already implies continuous divine creation—making secondary finite "powers" an incoherent pagan residue incompatible with both mechanistic physics and divine sovereignty.',
    classicObjection:
      'Leibniz objects that emptying finite creatures of all active force reduces created substances to passive shadows and forces God into a perpetual miracle; Hume keeps Premise 2 while rejecting any rational proof of Premise 3.',
    counterReply:
      'Malebranche insists God acts by simple, uniform *general laws* rather than ad hoc miracles—and maintains that attributing genuine causal force to dead matter borders on idolatry.',
    seminarDebateMove:
      'Read Search VI.2.3 side-by-side with Hume’s Enquiry Section VII: watch students gasp as Malebranche gives Hume’s exact billiard-ball argument seventy years earlier.',
    teachingAnalogy:
      'Your finger pressing a piano key doesn’t physically sing; in Malebranche’s cosmos, finite events are strictly silent sheet-music cues for the one omnipotent Performer.',
  },
  {
    id: 'arg-berkeley-master-argument',
    title: 'Berkeley’s "Master Argument" Against Unconceived Matter',
    subfield: SF.RATIONALISM_EMPIRICISM,
    proponent: 'George Berkeley',
    sourceWork: 'A Treatise Concerning the Principles of Human Knowledge §§22–23; Three Dialogues I',
    premises: [
      '1. To prove that mind-independent material objects can exist unperceived, an opponent must at least be able to conceive such an unperceived object.',
      '2. Yet the moment you try to imagine a tree in a park or books in a closet with nobody perceiving them, you yourself are actively conceiving/imagining them in your mind.',
      '3. Thus, conceiving an unconceived thing is a pragmatic self-contradiction analogous to seeing something invisible.',
    ],
    bridgeRule:
      'What cannot even coherently be conceived without self-contradiction lacks intelligible possibility.',
    conclusion:
      'Therefore, the very notion of mind-independent, unperceived material substance is unintelligible, leaving esse est percipi.',
    steelmanVersion:
      'Berkeley isn’t playing a cheap verbal trick; he challenges Locke’s representational realism to state any determinate content for "material thing" once every sensory/conceived quality is stripped away.',
    classicObjection:
      'Critics (e.g., Bernard Williams, J.L. Mackie) point out the "representing-represented" confusion: imagining a tree untouched by human observers no more entails the tree is *in* my mind than painting an empty desert entails the painter stands inside the desert.',
    counterReply:
      'Sympathetic Berkeleyans reply that even to specify what counts as an "unseen tree" relies on sensory-phenomenal criteria (shape, green leaves) whose sole coherent meaning derives from perception—without perception, "matter" collapses into an empty word.',
    seminarDebateMove:
      'Grant the critic’s distinction between *vehicle* (my act of imagining) and *content* (an unseen tree) first, then press whether Locke’s bare substratum has any non-sensory content left.',
    teachingAnalogy:
      'Trying to photograph total darkness using a bright flash: the flash itself lights up the room, just as your mind’s act of conceiving immediately brings an alleged "unthought object" into thought.',
  },
  {
    id: 'arg-fichte-recognition',
    title: 'Fichte’s Transcendental Deduction of Mutual Recognition (Aufforderung)',
    subfield: SF.IDEALISM_CRITIQUE,
    proponent: 'J.G. Fichte',
    sourceWork: 'Foundations of Natural Right (1796), §§1–4',
    premises: [
      '1. A rational subject can become conscious of itself as a free, self-determining agent only if it finds its own efficacy as an object already determined to self-determination.',
      '2. Yet blind mechanical nature merely blocks action externally rather than inviting free self-determination, while an unmediated self-encounter presupposes the very awareness we want to explain (circularity).',
      '3. Only a "summons" (Aufforderung)—an address from another free rational being inviting me to act freely while leaving me room to choose—solves the circle.',
    ],
    bridgeRule:
      'Every transcendental condition necessary for the very possibility of self-consciousness must be posited as real whenever self-consciousness occurs.',
    conclusion:
      'Therefore, no human subject becomes a self-conscious individual alone; individuality is essentially relational and requires mutual recognition of equal rights.',
    steelmanVersion:
      'Years before Hegel’s Phenomenology, Fichte proves intersubjectivity is not an optional moral add-on to solitary Cartesian certainty—it is the transcendental prerequisite for even having an "I."',
    classicObjection:
      'Early critics objected that a transcendental deduction cannot guarantee actual empirical other minds exist rather than just an internal representation of a summons, and that Fichte’s state enforcement in Part II becomes paternalistic.',
    counterReply:
      'Fichte maintains that consciousness literally *cannot* originate its own summons without infinite regress, forcing an irreducibly external rational address—establishing mutual self-limitation as the strict foundation of legal right.',
    seminarDebateMove:
      'Show students that Fichte—not Hegel—invented the transcendental proof of mutual recognition in 1796, transforming Kantian autonomy into relational right.',
    teachingAnalogy:
      'A human infant only learns to speak because adults talk *to* it as a future speaker—not waiting passively like a tree; the rational "summons" wakes up free self-awareness.',
  },
  {
    id: 'arg-carnap-elimination-metaphysics',
    title: 'Carnap’s Logical-Syntax Critique of Metaphysical Pseudo-Statements',
    subfield: SF.PRAGMATISM_POSITIVISM,
    proponent: 'Rudolf Carnap',
    sourceWork: '"The Elimination of Metaphysics Through Logical Analysis of Language" (1932)',
    premises: [
      '1. A declarative sentence possesses cognitive meaning only if its constituent words have empirically specifiable truth-conditions (criteria of application) AND its syntax obeys logical formation rules.',
      '2. Metaphysical assertions (e.g., Heidegger’s "The Nothing itself nothings" / "Das Nichts nichtet") violate logical syntax by treating the quantifier-negation operator ("nothing") as a singular noun naming a mysterious entity.',
      '3. Even grammatically neat metaphysical terms like "Absolute" or "God-beyond-experience" lack empirical observation-criteria linking them to protocol sentences.',
    ],
    bridgeRule:
      'Statements failing both empirical-criterion semantics and valid logical syntax are pseudo-statements (Scheinsätze), expressing moods rather than truths or falsehoods.',
    conclusion:
      'Therefore, traditional metaphysics is not false theory but cognitively empty pseudo-discourse—expressive of an attitude toward life akin to poetry or music without logical cognitive content.',
    steelmanVersion:
      'Carnap does not dismiss existential longing or poetic depth; he honors Mozart and Nietzsche’s *Zarathustra* precisely because they don’t pretend lyrical moods are scientific propositions.',
    classicObjection:
      'Heidegger (in Introduction to Metaphysics) and later critics reply that Carnap begs the question by treating modern formal predicate logic as the supreme judge of Being, while verificationism itself is neither analytic nor empirically verifiable.',
    counterReply:
      'In later works ("Testability and Meaning" and ESO), Carnap replaces naive verificationism with gradual confirmation criteria and pragmatic linguistic tolerance—still insisting metaphysicians specify clear rules if they claim cognitive content.',
    seminarDebateMove:
      'Show how Carnap’s 1932 attack on Heidegger marks the historic split between Analytic and Continental philosophy—and ask whether Carnap’s own Principle of Tolerance later softened his verdict.',
    teachingAnalogy:
      'Saying "Nobody walked down the hall, and Nobody is wearing a red hat" turns a negative quantifier ("there does not exist anyone") into a fictional person named "Mr. Nobody"; Carnap diagnoses metaphysics as falling into the same grammatical trap.',
  },
  {
    id: 'arg-nietzsche-genealogy-slave-morality',
    title: 'Nietzsche’s Genealogical Derivation of "Good and Evil" from Ressentiment',
    subfield: SF.EXISTENTIALISM,
    proponent: 'Friedrich Nietzsche',
    sourceWork: 'On the Genealogy of Morality (1887), First Essay §§7–14',
    premises: [
      '1. Moral vocabularies are not timeless Platonic truths; they originate in concrete physiological, psychological, and socio-historical valuations.',
      '2. Noble morality evaluates spontaneously from overflowing strength: calling itself "good" and contrasting the low/common as "bad" (an afterthought without malice).',
      '3. Powerless oppressed classes ("priestly" rancor) unable to act outwardly turn hatred inward into creative ressentiment—rebranding noble strength as freely chosen "evil" and their own impotence as meritorious "goodness."',
    ],
    bridgeRule:
      'Where a moral dichotomy presupposes an imaginary detached "subject/soul" free to separate strength from its expression (like lightning choosing not to flash), the dichotomy serves reactive moralization rather than natural flourishing.',
    conclusion:
      'Therefore, universal "good vs. evil" morality is a historically contingent inversion born from slave ressentiment—requiring critical revaluation rather than unthinking reverence.',
    steelmanVersion:
      'Nietzsche’s genealogy isn’t a crude genetic fallacy ("bad origin = false"): by exposing the hidden reactive psychology powering modern egalitarian pity, it challenges us to ask whether those values foster human greatness or disguised revenge.',
    classicObjection:
      'Critics object that Nietzsche commits a genetic fallacy, idealizes brutal aristocratic domination, and offers no compelling reason why compassionate egalitarian morality cannot reflect genuine strength and mutual thriving.',
    counterReply:
      'Nietzsche explicitly notes in Essay I §16 and Essay II that "slave morality" also deepened human interiority and self-command ("making man an interesting animal"), aiming not at primitive barbarism but higher sublimated creativity.',
    seminarDebateMove:
      'Always test learners on the two pairs: Noble = Good/Bad (schlecht) vs. Slave = Good/Evil (böse)—notice that "Good" means completely opposite things in each pair!',
    teachingAnalogy:
      'A bird of prey naturally hunts; lambs saying "Birds are evil for hunting, whereas we lambs are noble saints because we choose not to hunt" moralizes sheer inability into cosmic virtue.',
  },
  {
    id: 'arg-adorno-horkheimer-enlightenment-myth',
    title: 'Horkheimer & Adorno on Why Enlightenment Reverts to Mythic Domination',
    subfield: SF.STRUCTURALISM_CRITICAL,
    proponent: 'Max Horkheimer & Theodor W. Adorno',
    sourceWork: 'Dialectic of Enlightenment (1944/1947), Essay I ("The Concept of Enlightenment")',
    premises: [
      '1. Enlightenment sets out to disenchant mythic fear by mastering nature through formal mathematical calculation and instrumental control.',
      '2. Yet pure formal-instrumental reason strips away objective qualitative ends, reducing everything—including human beings—to interchangeable, quantifiable raw material.',
      '3. Like myth, totalized instrumental mastery demands blind self-preservation and conformity to inescapable social laws (reproduced via the Culture Industry).',
    ],
    bridgeRule:
      'When critical reflection stops questioning ends and serves only calculative control, enlightenment behaves identically to the mythic fate it sought to conquer.',
    conclusion:
      'Therefore, myth is already enlightenment (explaining nature to control it), and unchecked enlightenment reverts into mythology—requiring self-critical reflection to rescue emancipation.',
    steelmanVersion:
      'Dialectic of Enlightenment is NOT anti-scientific romanticism: Horkheimer and Adorno write from exile after Auschwitz to explain how the world’s most scientifically rationalized societies engineered industrial barbarism.',
    classicObjection:
      'Habermas objects that Horkheimer and Adorno paint modernity with an overly totalizing brush—conflating technical-instrumental rationality with all reason, leaving themselves almost no rational standpoint from which to critique domination.',
    counterReply:
      'Adorno replies in Negative Dialectics that immanent critique works strictly from within modernity’s own broken promises of freedom and non-identity, avoiding any rosy reconciliatory illusion.',
    seminarDebateMove:
      'Pair the two-way chiasmus directly: "Myth is already enlightenment" (Homer’s Odyssey already calculates survival) AND "enlightenment reverts to mythology" (technocratic bureaucracy treats market/state power like blind fate).',
    teachingAnalogy:
      'Odysseus ties himself to the mast and plugs his crew’s ears with wax: he beats the Sirens’ ancient magic only by inventing alienated division of labor and repressing his own body’s longing.',
  },
  {
    id: 'arg-nishida-basho-contradictory-identity',
    title: 'Nishida’s Predicate-Logic Argument for the Basho of Absolute Nothingness',
    subfield: SF.KYOTO_COMPARATIVE,
    proponent: 'Nishida Kitarō',
    sourceWork: '"Basho" (1926); "The Logic of the Place of Nothingness and the Religious Worldview" (1945)',
    premises: [
      '1. Classical Western ontology (Aristotle) defines ultimate reality as the grammatical subject (hypokeimenon) that can never become a predicate—objectifying reality into fixed substances.',
      '2. Kant moves toward the transcendental subject unifying predicates, yet an objectified "I" or consciousness-in-general still leaves an unbridged dualism between knower and known.',
      '3. For both object-subject determinations and negations to arise in awareness without infinite regress, they must reside in an all-encompassing predicate-place (basho) that can never itself be turned into a fixed object-substance.',
    ],
    bridgeRule:
      'Whatever serves as the ultimate ground enabling all determinate beings and relative negations cannot itself be one determinate being alongside others.',
    conclusion:
      'Therefore, ultimate reality is "Absolute Nothingness" (Zettai Mu): the non-reified place in which every finite particular is itself through "absolutely contradictory self-identity."',
    steelmanVersion:
      'Nishida isn’t denying mountains or persons exist; he performs a logical-phenomenological inversion showing why the open horizon holding subject and object together cannot be stuffed inside either Aristotle’s substance box or Kant’s ego box.',
    classicObjection:
      'Tanabe Hajime objects that Nishida’s intuited basho risks collapsing dynamic historical-political conflict into aesthetic immediacy, lacking genuine dialectical mediation with socio-historical species.',
    counterReply:
      'Later Nishida explicitly integrates active historical embodiment ("acting-intuition" / kōiteki chokkan) and reciprocal negation ("inverse correspondence") so individual and historical world co-create one another.',
    seminarDebateMove:
      'Draw three nested circles on the board: (1) Place of Being (things), (2) Place of Relative Nothingness (reflecting ego), (3) Place of Absolute Nothingness (non-dual field embracing both).',
    teachingAnalogy:
      'A mirror shows every color and shape precisely because the mirror itself has no intrinsic color of its own; if the mirror were painted solid red (substantialized), nothing else could appear cleanly inside it.',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'protocol-hellenistic-assent-audit',
    title: 'Hellenistic Cognitive-Therapeutic Diagnostic Protocol',
    subfield: SF.HELLENISTIC,
    purpose:
      'A 5-phase operational method to dissect any distress, temptation, or dogmatic philosophical clash using Stoic, Epicurean, Cynic, and Pyrrhonian remedies cleanly without mixing school criteria.',
    steps: [
      {
        phase: '1. Separate Impression from Value Assent (Stoic Filter)',
        operation:
          'Strip the raw involuntary impression (phantasia)—including automatic flinches (propatheiai)—from the added value-judgment ("this external event is genuinely terrible").',
        edgeCaseFailure:
          'Confusing involuntary startle/grief onset (Seneca’s propatheiai) with full passionate assent (pathe), or denying preferred indifferents (Aristo’s error).',
      },
      {
        phase: '2. Classify the Desire Structure (Epicurean Filter)',
        operation:
          'Audit whether the craving targets a natural-necessary baseline (water, friendship, safety), natural-unnecessary embellishment, or unnatural-empty fixation (status, immortality).',
        edgeCaseFailure:
          'Confusing Epicurean static equilibrium (katastematic aponia/ataraxia) with maximizing sensory motion (Cyrenaic kinetic pleasure).',
      },
      {
        phase: '3. Audit Conventional Nomos vs. Physis (Cynic Filter)',
        operation:
          'Ask whether an alleged harm comes strictly from social convention (shame, rank, fashion) rather than genuine bodily or moral necessity.',
        edgeCaseFailure:
          'Reducing Cynic askēsis and parrhēsia to juvenile contrarianism rather than disciplined self-sufficiency and truth-telling.',
      },
      {
        phase: '4. Test Dogmatic Hidden Natures (Pyrrhonian-Academic Split)',
        operation:
          'Determine if distress stems from insisting on non-evident essences; apply Agrippan modes to achieve equipollence (Pyrrhonism) vs. weighing graded plausibility (Carneades).',
        edgeCaseFailure:
          'Collapsing Pyrrhonian adoxastic appearances into Carneadean probability or Academic negative dogmatism ("nothing can be known").',
      },
      {
        phase: '5. Verify Practical Action Coherence',
        operation:
          'Confirm how the agent acts smoothly without metaphysical paralysis: Stoic co-fated kathekon, Epicurean quiet contract, or Pyrrhonian fourfold observance.',
        edgeCaseFailure:
          'Falling for the Lazy Argument (thinking fate cancels effort) or the apraxia caricature (thinking skepticism freezes movement).',
      },
    ],
    workedCase: {
      scenario:
        'A philosopher loses civic office and public honor: a Stoic advisor, an Epicurean friend, and a Pyrrhonian companion offer distinct remedies.',
      diagnosis:
        'The Stoic notes office was only a preferred indifferent outside prohairesis—character remains intact and co-fated civic duties continue. The Epicurean notes civic rank was an unnatural-empty desire ("live unnoticed") whose loss actually lowers anxiety and restores simple Garden friendship. The Pyrrhonist withholds dogmatic judgment on whether losing office is "by nature evil," continuing daily customs calmly without ideological anguish.',
    },
    applyInDebateOrTeaching:
      'Run the 5-step audit on real-life cases (career setback, fear of death, political outrage) to force students to articulate *mechanism* differences rather than generic "stay calm" advice.',
  },
  {
    id: 'protocol-early-modern-substance-causation',
    title: 'Early Modern Substance, Quality & Causation Matrix Protocol',
    subfield: SF.RATIONALISM_EMPIRICISM,
    purpose:
      'A 5-phase diagnostic tool to locate any Early Modern philosopher on substance ontology, mind-body architecture, innate content, and causal necessity.',
    steps: [
      {
        phase: '1. Count & Classify Fundamental Substances',
        operation:
          'Identify whether the view posits two interacting finite substances + infinite God (Descartes), one infinite substance with infinite attributes (Spinoza), infinitely many windowless monads (Leibniz), unknown material substratum + spirit (Locke), only spirits + ideas (Berkeley), or bundle-perceptions without substance (Hume).',
        edgeCaseFailure:
          'Misreading Spinoza as reductive materialism or Berkeley as denying physical apples and stones.',
      },
      {
        phase: '2. Trace Concept Origins (Innate vs. Copy Principle)',
        operation:
          'Test whether the key concept (God, substance, cause, triangle) comes from pure clear-and-distinct rational inspection, Leibnizian veined-marble innate dispositions, or sensory/reflective impressions.',
        edgeCaseFailure:
          'Treating Leibniz’s New Essays as identical to Cartesian explicit innate axioms, or ignoring Hume’s missing-shade-of-blue nuance.',
      },
      {
        phase: '3. Diagnose Causal Efficacy',
        operation:
          'Check whether finite bodies truly transmit motion, serve as Malebranchean occasions for divine laws, express pre-established harmony, or show mere constant conjunction.',
        edgeCaseFailure:
          'Confusing Malebranche’s perpetual divine law occasionalism with Leibniz’s pre-established harmony set once at creation.',
      },
      {
        phase: '4. Audit Quality & Essence Distinctions',
        operation:
          'Test primary vs. secondary qualities (Locke vs. Berkeley’s inseparability critique) and real corpuscular essence vs. nominal sortal essence.',
        edgeCaseFailure:
          'Reversing Locke’s claim—claiming secondary qualities resemble bodies—or thinking Locke invented primary/secondary qualities from scratch without corpuscularianism.',
      },
      {
        phase: '5. Apply Hume’s Fork & Mill’s Empirical Push',
        operation:
          'Classify the disputed statement as relation of ideas (contradiction if denied), matter of fact (contingent), or Millian inductive uniformity.',
        edgeCaseFailure:
          'Assuming Hume accepts "causal necessity" as a relation of ideas, or missing how Mill extends empiricism even to arithmetic.',
      },
    ],
    workedCase: {
      scenario:
        'A passage states: "When fire heats wax, neither fire nor mind produces the effect by its own intrinsic force; nor do we observe any necessary power binding heat to melting."',
      diagnosis:
        'Apply Phase 3 carefully: *both* Malebranche and Hume endorse the negative observation ("we perceive no necessary power connecting fire and melting"). To tell them apart, look at the next sentence: if the text infers an omnipotent divine will acting via general laws, it is Malebranche’s occasionalism; if it attributes causal expectation solely to custom/habit, it is Hume’s Enquiry.',
    },
    applyInDebateOrTeaching:
      'Always test ambiguous causation quotes against Malebranche *and* Hume before attributing—this one check separates novice readers from graduate-level historians.',
  },
  {
    id: 'protocol-idealist-critique-audit',
    title: 'Critical & Dialectical Idealism Mediation Protocol',
    subfield: SF.IDEALISM_CRITIQUE,
    purpose:
      'A 5-phase protocol separating Kantian transcendental boundaries from post-Kantian Idealist moves (Fichte, Schelling, Hegel, Bradley, Royce) so learners never confuse critical limits with speculative identity.',
    steps: [
      {
        phase: '1. Distinguish Transcendental Idealism from Dogmatic/Subjective Idealism',
        operation:
          'Check whether space, time, and categories are universal a priori conditions enabling empirically real outer objects (Kant) vs. private psychological ideas (empirical idealism).',
        edgeCaseFailure:
          'Reading Kant’s phenomena as private mental illusions or failing to recall the B-edition Refutation of Idealism.',
      },
      {
        phase: '2. Test the Thing-in-Itself Boundary',
        operation:
          'Determine if the thinker preserves unknowable noumena as a limiting boundary (Kant), abolishes it via self-positing Tathandlung (Fichte), or dissolves it via immanent critique (Hegel).',
        edgeCaseFailure:
          'Assuming Kant allows constitutive scientific knowledge of noumena or claims the thing-in-itself causes appearances in the empirical category sense.',
      },
      {
        phase: '3. Locate the Engine of Mediation',
        operation:
          'Ask whether mediation occurs via practical striving and interpersonal Aufforderung (Fichte), art and nature-spirit identity (Schelling), or historical immanent contradiction and Aufhebung (Hegel).',
        edgeCaseFailure:
          'Projecting "thesis-antithesis-synthesis" onto Hegel or skipping Schelling’s 1809 Freedom Essay pivot.',
      },
      {
        phase: '4. Audit Moralität vs. Sittlichkeit',
        operation:
          'Verify whether normativity relies on formal universalizable maxims plus practical postulates (Kant) or embodied recognition inside family, civil society, and constitutional state (Hegel).',
        edgeCaseFailure:
          'Equating Hegel’s Sittlichkeit with blind obedience to any authoritarian state.',
      },
      {
        phase: '5. Check Anglo-American Absolute Extensions',
        operation:
          'Distinguish Bradley’s negative regress dissolving external relations into Absolute Experience from Royce’s Peircean Absolute Interpreter/Beloved Community.',
        edgeCaseFailure:
          'Lumping Bradley and Royce together as simple British Hegelians without noting Bradley’s anti-relational skepticism or Royce’s semiotics.',
      },
    ],
    workedCase: {
      scenario:
        'A student argues: "Hegel simply expanded Kant by applying the categories of causality and substance directly to things-in-themselves."',
      diagnosis:
        'Phase 2 and 3 catch the fatal mistake immediately: Hegel does NOT take fixed Kantian categories and naively apply them to transcendent things-in-themselves (which would regress into pre-critical rationalism). Instead, Hegel conducts an immanent critique showing the notion of an unconceptualized "in-itself" is incoherent and re-forms logical categories dialectically as self-determining determinations of thought and reality.',
    },
    applyInDebateOrTeaching:
      'Use this 5-step grid whenever tracing the 1781–1913 arc so students see *each* idealist solving a concrete technical crisis left by his immediate predecessor.',
  },
  {
    id: 'protocol-pragmatic-positivist-meaning',
    title: 'Pragmatic Consequences vs. Positivist Verification Protocol',
    subfield: SF.PRAGMATISM_POSITIVISM,
    purpose:
      'A 5-phase analytical procedure for evaluating any contested philosophical claim (ethical, mathematical, ontological, or social) through Peircean, Jamesian/Deweyan, Carnapian, and Rortyan filters.',
    steps: [
      {
        phase: '1. Apply Peirce’s Pragmatic Maxim',
        operation:
          'Ask what conceivable experimental difference or habit of conduct would follow if the statement were true rather than false.',
        edgeCaseFailure:
          'Equating conceivable experimental bearings with immediate personal emotional comfort.',
      },
      {
        phase: '2. Run the Logical Positivist Fork & Weak Verification Test',
        operation:
          'Check whether the statement is analytic (true by logical syntax/definition) or admits observation-sentences (protocol sentences) bearing on its truth (Ayer/Schlick).',
        edgeCaseFailure:
          'Using naive "conclusive verification" that accidentally eliminates universal scientific laws like "all metals expand when heated."',
      },
      {
        phase: '3. Separate Carnapian Internal vs. External Questions',
        operation:
          'Determine if an ontological claim ("Do numbers/universals exist?") is asked within an adopted linguistic framework (trivial internal truth) or as a pragmatic choice of framework (external).',
        edgeCaseFailure:
          'Treating Carnap as a reductive nominalist denying internal mathematical existence statements.',
      },
      {
        phase: '4. Audit Inquiry Foundations (Schlick vs. Neurath vs. Dewey)',
        operation:
          'Check whether observation claims rest on incorrigible immediate givenness (Schlick), fallible coherentist physicalism (Neurath’s Boat), or transactional experimental adjustment (Dewey/Addams).',
        edgeCaseFailure:
          'Missing how Neurath and Dewey already anticipate Quine and Rorty against foundationalist "protocol bedrock."',
      },
      {
        phase: '5. Assess Emotivism vs. Warranted Ethical Inquiry',
        operation:
          'Contrast Ayer’s non-cognitivist emotivism ("stealing is wrong" = "boo stealing!") against Dewey/Addams’s intelligent social valuation and Rorty’s anti-cruelty solidarity.',
        edgeCaseFailure:
          'Assuming Pragmatists endorse Positivist emotivism—when Dewey explicitly treats ethical value judgments as experimentally testable problem-solving.',
      },
    ],
    workedCase: {
      scenario:
        'Prompt: "Do abstract propositions or ethical values exist?" Evaluate how Carnap, Ayer, Peirce, and Dewey answer.',
      diagnosis:
        'Carnap (ESO) splits the ontological question: *internally* to a semantic framework, propositions exist trivially; *externally*, adopting that framework is a pragmatic tool choice—while Ayer treats ethical values as non-cognitive emotivist expressions. Peirce insists general laws ("Thirdness") are real because science converges on objective habits in nature, and Dewey grounds ethical values as warranted assertions resolving lived social conflicts.',
    },
    applyInDebateOrTeaching:
      'Keep Carnap’s ESO, Ayer’s LTL Ch. 6, and Dewey’s Theory of Valuation side-by-side in seminar debates to prove "anti-metaphysical" does NOT equal one uniform doctrine.',
  },
  {
    id: 'protocol-kyoto-existential-critical',
    title: 'Subjectivity, Decentering & Absolute Nothingness Audit',
    subfield: SF.KYOTO_COMPARATIVE,
    purpose:
      'A 5-phase cross-traditional diagnostic contrasting Existential freedom, Post-Structuralist/Critical decentering, and Kyoto School Absolute Nothingness without conflating Western nihilism with Śūnyatā.',
    steps: [
      {
        phase: '1. Identify the Status of the Sovereign Subject',
        operation:
          'Locate whether the text affirms pre-reflective free consciousness (Sartre), Dasein’s existential Care (Heidegger), historically/discursively constituted subject-positions (Foucault/Derrida), or pre-dualistic Pure Experience (Nishida).',
        edgeCaseFailure:
          'Calling Heidegger an anthropocentric Sartrean humanist or treating Foucault as eliminating resistance.',
      },
      {
        phase: '2. Diagnose What "Nothingness" Means in Context',
        operation:
          'Distinguish Sartre’s consciousness-gap (néant), Carnap’s syntactic pseudo-object ("das Nichts"), Nietzschean/European nihilism (sōtai mu), and Nishida/Nishitani’s non-reified Absolute Nothingness (Zettai Mu / Śūnyatā).',
        edgeCaseFailure:
          'Equating Kyoto Absolute Nothingness with Sartrean consciousness-negation or pessimistic existential void.',
      },
      {
        phase: '3. Trace How Reason Confronts Its Limit',
        operation:
          'Compare Kierkegaard’s Paradox, Adorno’s Negative Dialectics, Habermas’s communicative intersubjectivity, and Tanabe’s Metanoetics (reason shattering into tariki Other-power).',
        edgeCaseFailure:
          'Missing that Tanabe’s Metanoetics preserves strict self-critique rather than fleeing reason prematurely.',
      },
      {
        phase: '4. Audit Relationality & Non-Domination',
        operation:
          'Examine whether relations to others are conflictual ("The Look"), oppressive/liberating (Beauvoir), normalizing (Foucault), communicative (Habermas), or circuminsessional interpenetration (Nishitani’s egō).',
        edgeCaseFailure:
          'Reducing all intersubjectivity to Sartrean hostility or all non-Western thought to uncritical harmony.',
      },
      {
        phase: '5. Verify Both Shared Move and Irreducible Difference',
        operation:
          'State explicitly one genuine structural bridge (e.g., James’s pure experience & Nishida’s Junsui Keiken; Nietzsche’s nihilism & Nishitani’s Step 2) and one decisive doctrinal divergence.',
        edgeCaseFailure:
          'Performing lazy syncretism ("Nishida just repeats Heidegger/Spinoza") that erases Madhyamaka/Zen and Pure Land roots.',
      },
    ],
    workedCase: {
      scenario:
        'A comparativist writes: "Sartre’s Being and Nothingness and Nishitani’s Religion and Nothingness teach the exact same doctrine: human existence rests on absolute nothingness."',
      diagnosis:
        'Applying Phase 2 and Phase 5 immediately breaks the false equivalence: for Sartre, nothingness (néant) belongs strictly to conscious pour-soi negating inert en-soi—leaving human subjectivity isolated as a "useless passion" still stranded on what Nishitani calls the relative *field of nihility*. For Nishitani, true Absolute Nothingness (Śūnyatā) breaks *beyond* subjective consciousness and relative nihility alike, revealing interdependent reality where things exist non-substantially in mutual circuminsession.',
    },
    applyInDebateOrTeaching:
      'Use this protocol whenever comparing Continental existentialism/post-structuralism with Kyoto School texts to guarantee scholarly accuracy on both sides.',
  },
];

export const addedWisdom: string[] = [
  'Cynicism asks you to deface social counterfeit currency; Stoicism turns rational assent into your unassailable inner citadel.',
  'Stoic oikeiōsis pulls distant strangers into your inner concentric circle—universal citizenship rooted in shared logos.',
  'Chrysippus’s cylinder shows fate needs your character to turn, and co-fated action refutes the Lazy Argument.',
  'Epicurus’s highest pleasure isn’t sensory fireworks; it is katastematic equilibrium—zero bodily pain and zero mental dread.',
  'Carneades acts carefully on tested plausibility (pithanon); Sextus goes further and purges even probability with self-canceling tropes.',
  'Malebranche robbed billiard balls of causal power seventy years before Hume—only Malebranche kept God while Hume kept habit.',
  'Leibniz’s windowless monads harmonize without wires; his Principle of Sufficient Reason bans twin atoms in empty space.',
  'Locke strips innate axioms yet leaves an invisible material coat-rack; Berkeley asks what an unperceived coat-rack could mean.',
  'Hume’s Fork slices knowledge cleanly, yet admits the missing shade of blue and recommends mitigated skepticism for daily life.',
  'Kant’s synthetic a priori makes appearances empirically real and objectively causally ordered—while locking noumena outside speculative reach.',
  'Fichte turns Kant’s ego into a self-positing deed-act awakened by resistance and summoned into personhood by another free voice.',
  'Schelling refuses to shrink living nature or dark human freedom into Fichte’s moral obstacle or Hegel’s neat logical concept.',
  'Hegel’s freedom isn’t solitary caprice; it lives in mutual recognition and concrete Sittlichkeit—understood only at dusk.',
  'Bradley dissolves external relations into the Absolute, triggering the analytic revolt of Russell and Moore; Royce turns Absolute truth into Beloved Community.',
  'Peirce replaces Cartesian solitary chains with a multi-stranded cable of abduction, deduction, and long-run communal science.',
  'Dewey and Addams bring inquiry off the spectator balcony into neighborhood perplexity, democratic experiment, and sympathetic ethics.',
  'Carnap separates questions *inside* a useful linguistic framework from pragmatic choices *about* frameworks; Neurath rebuilds the ship at sea.',
  'Kierkegaard guards the single individual’s passionate appropriation; Nietzsche unmasks ressentiment so life can say yes under amor fati.',
  'Heidegger’s hammer vanishes in smooth use until breakdown exposes worldhood, while Angst tears Dasein from anonymous conformity.',
  'Nishida’s Absolute Nothingness is neither nihilistic void nor hidden substance—it is the open mirror-place where every unique thing shines.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'script-hellenistic-therapy',
    topic: 'Stoic Preferred Indifferents & Hellenistic Therapies vs. Caricatures',
    subfield: SF.HELLENISTIC,
    noviceExplanation:
      'Imagine playing a tournament where you genuinely try to win every point (health, friendship, fair weather), yet your actual dignity as a player rests strictly on how bravely and honestly you play—not whether a sudden rainstorm cancels the match. Stoics call health and wealth "preferred indifferents": rational to select when moral integrity isn’t compromised, yet never what makes your character good or ruined. Meanwhile, Epicureans keep things happy by shrinking cravings down to bread, water, and real friends, Cynics mock hollow status symbols on the street, and Pyrrhonists discover peace by letting go of ideological certainty.',
    expertDefense:
      'Against Aristotle’s Peripatetic hierarchy—and Antiochus’s charge that Stoics merely relabeled Peripatetic external goods—orthodox Stoics (Cicero, De Finibus III.50–55; DL VII.102–107) defend an unbridgeable qualitative gulf between moral *good* (kalon/agathon, which strictly benefits and always produces eudaimonia) and *selective value* (axia, guiding natural selection of preferred indifferents in kathekon). Paired with Chrysippus’s proximate-vs-principal causation (De Fato 41–43) and Seneca’s distinction between involuntary propatheiai and rational assent (De Ira II.1–4), Stoicism sustains moral agency, humane relationality (oikeiōsis), and civic participation without sacrificing ethical self-sufficiency.',
    socraticSequence: [
      'If two equally wise doctors try equally hard to save a patient, and one succeeds while an unforeseen earthquake stops the other, did one become morally worse than the other?',
      'If external outcomes don’t alter moral worth, why would a Stoic doctor still wash instruments carefully instead of neglecting patients altogether (preferred indifferent vs. Aristo)?',
      'Now switch perspectives: if Epicurus bans fear of gods and death, why did he still live on simple bread and water rather than throwing lavish banquets every night?',
    ],
    memorableAnalogy:
      'An archer controls drawing the bow cleanly and aiming true (prohairesis / virtue), never the gust of wind after the arrow leaves the string (external indifferents); hitting the target is preferred, shooting impeccably is the good.',
    commonAudienceTrap:
      'Learners routinely equate Stoicism with stone-faced repression (forgetting propatheiai and eupatheiai) or assume "indifferent" means "doesn’t matter at all for action" (Aristo’s rejected heresy).',
  },
  {
    id: 'script-rationalism-empiricism',
    topic: 'Causation & Substance Across Descartes, Malebranche, Spinoza, Leibniz, Locke, Berkeley & Hume',
    subfield: SF.RATIONALISM_EMPIRICISM,
    noviceExplanation:
      'Think of two big detective teams in the 1600s–1700s trying to explain why one billiard ball moves when another hits it. Rationalists look inward to pure reason: Descartes sees two separate substances (mind and matter), Malebranche decides finite balls have zero power and God moves them on cue, Spinoza merges everything into one infinite Nature, and Leibniz runs windowless synchronized monads. Empiricists look outward to sensory experience: Locke strips away innate ideas yet keeps a shadowy material coat-rack, Berkeley deletes the unperceived coat-rack, and Hume walks up to the billiard table and admits we never actually *see* necessary causal glue—only habit expecting ball B after ball A.',
    expertDefense:
      'The textbook "Reason vs. Senses" dichotomy obscures structural convergence across the divide. Malebranche’s Search After Truth VI.2.3 supplies the very epistemic test Hume later deploys in Enquiry VII—that inspecting finite events reveals zero necessary connection—while Leibniz’s New Essays rejects both Cartesian explicit innatism and Locke’s blank slate via virtual dispositions (veined marble). Furthermore, Spinoza’s attribute parallelism (Ethics IIp7) and Hume’s mitigated skepticism plus missing-shade-of-blue concession show each tradition wrestling rigorously with limits of explanation rather than repeating simplistic slogans.',
    socraticSequence: [
      'Watch one billiard ball strike another in slow motion: what three things do your eyes actually see (contiguity, succession, motion)—and do your eyes ever see an invisible force called "necessity"?',
      'If neither Malebranche nor Hume observes necessary causal power between physical balls, what single metaphysical premise leads Malebranche to say "God did it" while Hume says "custom expects it"?',
      'If you strip color, hardness, shape, and motion off an apple as mind-dependent perceptions, what concrete property remains in Locke’s material substratum for Berkeley to worry about?',
    ],
    memorableAnalogy:
      'Two synchronized wall clocks (Leibniz) vs. an electrician flipping bulbs whenever you touch a switch (Malebranche) vs. one reversible coin viewed from Thought and Extension (Spinoza) vs. watching clock hands move side by side and forming a habit (Hume).',
    commonAudienceTrap:
      'Students mistakenly believe Rationalists ignored empirical science (Descartes, Spinoza, and Leibniz were top physicists/mathematicians) or think Berkeley denied physical apples exist (he denied only unperceived philosophical "matter").',
  },
  {
    id: 'script-idealism-critique',
    topic: 'Kant’s Copernican Turn Through Fichte, Schelling & Hegel’s Concrete Sittlichkeit',
    subfield: SF.IDEALISM_CRITIQUE,
    noviceExplanation:
      'Before Kant, philosophers assumed our minds had to copy an external world like wax taking a stamp—which left Hume asking how we could ever prove causation holds tomorrow. Kant flipped the table: just as wearing rose-colored glasses explains why everything you see looks rose-tinted, our minds bring space, time, and cause-and-effect structure to experience before we ever inspect objects. That saves science, yet leaves an awkward mystery: what are "things-in-themselves" behind the glasses? Fichte, Schelling, and Hegel realized an unknowable "outside" makes no sense—replacing static mental glasses with active self-positing agency, living nature, and evolving social institutions.',
    expertDefense:
      'Kant’s Critical Idealism holds jointly that appearances are transcendentally ideal and empirically real (A369–373; B274–279), grounding synthetic a priori principles like the Second Analogy while restricting Reason’s Ideas to regulative inquiry and practical postulates. Post-Kantian idealists diagnosed the Jacobi dilemma—you cannot enter the Critique without the thing-in-itself, yet cannot stay inside it if noumenal affection violates categorical limits. Fichte’s Tathandlung and Aufforderung (1794/1796), Schelling’s Naturphilosophie and Freedom Essay (1800/1809), and Hegel’s immanent Aufhebung and Sittlichkeit systematically replace fixed subjective faculties with intersubjective historical mediation, culminating in Bradley’s relational critique and Royce’s semiotic Absolute.',
    socraticSequence: [
      'If space, time, and causation are conditions our cognition brings to experience, why doesn’t Kant collapse into claiming you can wish solid walls out of existence (transcendental vs. empirical realism)?',
      'Once Kant warns us never to apply "cause" beyond possible sensory experience, why did post-Kantians immediately spot a contradiction in saying "things-in-themselves cause our sensory manifold"?',
      'When Hegel critiques Kantian Moralität as empty without Sittlichkeit, is he abolishing individual conscience or explaining what social institutions conscience needs to be actual?',
    ],
    memorableAnalogy:
      'Think of Kantian cognition like built-in smartphone operating-system formatting: you can never inspect raw files apart from an OS format, yet files rendered inside the OS are genuinely real—and Hegel shows the OS itself updates through historical use rather than sitting frozen outside history.',
    commonAudienceTrap:
      'Summarizing Hegel with "thesis-antithesis-synthesis" (Fichte/Chalybäus terminology Hegel explicitly mocked) or assuming Kant thought things-in-themselves are illusions rather than boundary concepts.',
  },
  {
    id: 'script-pragmatism-positivism',
    topic: 'From Peirce’s Pragmatic Maxim to Carnap’s Tolerance & Neurath’s Boat',
    subfield: SF.PRAGMATISM_POSITIVISM,
    noviceExplanation:
      'Suppose two hikers argue passionately whether an invisible, weightless, silent unicorn sits in the middle of the tent. Both Pragmatists and Logical Positivists ask: "What testable difference does that claim make?" Positivists draw a razor-sharp logical line: either a claim is true by math/logic definitions, or some sensory observation checks it—otherwise it’s emotional poetry pretending to be physics. Pragmatists like Peirce, James, Dewey, and Jane Addams widen the test beyond laboratory gauges to lived habits, abductive problem-solving, and democratic social experiments, recognizing we always rebuild our ship while sailing on the open sea.',
    expertDefense:
      'Comparing Pragmatism and Logical Empiricism reveals productive tensions hidden by caricature. Peirce’s Pragmatic Maxim (1878) rests on scholastic realism about general habits and communal convergence—explaining his 1905 break ("pragmaticism") from Jamesian nominalism—while Jane Addams and John Dewey anchor truth in experimental reconstruction of social perplexity. Inside the Vienna Circle, Schlick’s foundational Konstatierungen clash with Neurath’s coherentist physicalism ("Neurath’s Boat"), and Carnap’s "Empiricism, Semantics, and Ontology" (1950) dissolves ontology into internal logical questions plus pragmatic external framework choices—paving the direct path toward Quine’s holism and Rorty’s neopragmatism.',
    socraticSequence: [
      'If someone calls a statement "empirically meaningless," how do Ayer’s weak verification principle and Peirce’s Pragmatic Maxim treat universal scientific laws or historical claims?',
      'Inside Carnap’s "Empiricism, Semantics, and Ontology," why can Carnap cheerfully agree "There are prime numbers between 10 and 20" while rejecting philosophical Platonism?',
      'If Neurath says we cannot step onto drydock to verify observation protocols once and for all, how does his metaphor of rebuilding the ship at sea converge with Dewey’s inquiry?',
    ],
    memorableAnalogy:
      'Carnap treats metaphysical frameworks like choosing metric vs. imperial measurements (pragmatic convenience, not discovering cosmic inches!), while Neurath reminds us we repair the planks of knowledge while still afloat on the ocean.',
    commonAudienceTrap:
      'Equating James’s "cash-value" truth with self-help wishful thinking, or assuming all Vienna Circle positivists held identical naive phenomenalism.',
  },
  {
    id: 'script-existentialism',
    topic: 'Existential Agency, Bad Faith & Ambiguity Across Kierkegaard, Nietzsche, Heidegger, Sartre & Beauvoir',
    subfield: SF.EXISTENTIALISM,
    noviceExplanation:
      'A carpenter draws blueprints for a chair before cutting the wood—the chair’s purpose comes first. Existentialists argue humans come backwards: first you show up in the world, thrown into a body and history you didn’t pick, and only through your commitments do you build who you become. Running away from that responsibility—hiding behind social labels ("I’m just following orders") or blaming biology—is bad faith. Yet existentialists disagree fiercely: Kierkegaard stakes life on Christian paradox, Nietzsche forges affirmative values after God’s death, Beauvoir insists freeing yourself demands dismantling oppression of others, and Camus refuses despair without comforting leaps.',
    expertDefense:
      'Careful textual precision separates distinct ontologies inside existentialism. Kierkegaard’s pseudonymous Concluding Unscientific Postscript defines "subjective truth" strictly for existential ethical-religious appropriation without denying objective math/science; Nietzsche’s perspectivism (GM III.12) deepens objectivity by multiplying embodied viewpoints rather than embracing relativism; Heidegger’s Being and Time pursues fundamental ontology of Dasein’s temporal Care (Sorge) and explicitly rejects Sartrean anthropological humanism in the 1947 Letter on Humanism; and Beauvoir’s Ethics of Ambiguity corrects early Sartrean voluntarism by tying concrete freedom to intersubjective liberation and structural situation, contrasted with Gabriel Marcel’s distinction between problem and participatory mystery.',
    socraticSequence: [
      'Why does Sartre say BOTH the person claiming "I’m helplessly wired to be a coward" AND the person ignoring past commitments ("I’m totally free right now, my past doesn’t count") are in bad faith?',
      'When Nietzsche urges you to test choices by the demon of Eternal Recurrence, is he proposing a cosmological physics theory or an existential criterion of life-affirmation?',
      'Why did Heidegger protest Sartre’s claim that "we are precisely in a situation where there are only human beings" in the Letter on Humanism?',
    ],
    memorableAnalogy:
      'Sartre’s café waiter moving stiffly like a wind-up mechanical toy tries to turn fluid freedom (pour-soi) into solid porcelain (en-soi)—forgetting that pretending not to choose is itself a choice.',
    commonAudienceTrap:
      'Assuming existentialism equals gloomy atheistic relativism—ignoring Kierkegaard’s Christian inwardness, Marcel’s creative fidelity, Nietzsche’s anti-nihilistic affirmation, and Beauvoir’s ethical solidarity.',
  },
  {
    id: 'script-structuralism-critical',
    topic: 'Differential Language, Power/Knowledge & Critical Theory: Saussure to Habermas',
    subfield: SF.STRUCTURALISM_CRITICAL,
    noviceExplanation:
      'Imagine walking onto a chessboard where the rules were already printed centuries before you were born: you still make real moves, yet what counts as a legal castle or checkmate depends on the whole game board—not your private inner intentions. Structuralists (Saussure, Lévi-Strauss, Barthes) show how language and cultural myths shape meaning before individuals speak. Post-structuralists (Foucault, Derrida, Deleuze) reveal how those systems shift through power, historical institutions, and shifting textual contexts—while Frankfurt School thinkers (Horkheimer, Adorno, Habermas) ask how society can break free from manipulative mass media and bureaucratic domination without throwing away critical reason.',
    expertDefense:
      'Precision prevents the standard caricature that post-structuralism denies material reality or agency. Saussure’s arbitrariness denotes unmotivated signifier-signified relations inside synchronic langue; Derrida’s "il n’y a pas de hors-texte" explicitly signifies "there is nothing outside context" (Limited Inc), exposing how logocentric hierarchies (speech/writing, nature/culture) rely on iterable supplements; Foucault’s shift from archaeological épistémès to genealogical biopower pairs productive normalization with pervasive resistance; Deleuze replaces Hegelian contradiction with affirmative univocity and rhizomatic difference; and Frankfurt Theory splits between Adorno’s negative-dialectical defense of the non-identical against the Culture Industry and Habermas’s communicative rescue of democratic validity claims against colonization of the lifeworld.',
    socraticSequence: [
      'If Foucault says power produces knowledge, norms, and subjects rather than merely saying "no," why doesn’t that make resistance impossible?',
      'In Derrida’s reading of Plato’s Phaedrus, why does calling writing a pharmakon (both poison and remedy) destabilize Plato’s hierarchy from the inside?',
      'Why does Habermas warn Adorno and Foucault that totalized suspicion of reason risks falling into a "performative contradiction"?',
    ],
    memorableAnalogy:
      'Structuralists inspect the chess rulebook; Derrida shows even the rulebook’s definitions refer infinitely to footnotes without a master rule outside the game; Foucault studies who built the chessboard and graded the players; Habermas asks how players can revise the rules through uncoerced fairness.',
    commonAudienceTrap:
      'Misreading Derrida’s "no outside-text" as denying physical stones exist, or collapsing Foucault’s productive power/knowledge into simple conspiracy control.',
  },
  {
    id: 'script-kyoto-comparative',
    topic: 'Absolute Nothingness, Metanoetics & Śūnyatā: Nishida, Tanabe & Nishitani',
    subfield: SF.KYOTO_COMPARATIVE,
    noviceExplanation:
      'When Western thinkers hear "Absolute Nothingness," they immediately picture an empty dark vacuum or bleak despair where nothing matters. The Kyoto School—Nishida, Tanabe, and Nishitani—means almost the exact opposite. Think of a spotless clear mirror or an open horizon: because the mirror isn’t itself painted red or square, it lets every unique red apple and mountain shine clearly just as it is. Walking straight through Western anxieties (Descartes’s isolated ego and Nietzsche’s nihilism), Kyoto thinkers show that letting go of a rigid ego-substance opens into relational interdependence—where fire truly burns as fire and each person mirrors every other.',
    expertDefense:
      'Far from syncretic mysticism, the Kyoto School executes rigorous logical and historical engagement with Western canons. Nishida’s Logic of Basho systematically criticizes Aristotle’s grammatical subject-logic (hypokeimenon) and Kantian transcendental consciousness, positing Zettai Mu as the unobjectifiable predicate-horizon sustaining "absolutely contradictory self-identity" and religious inverse correspondence (gyaku-taiō). Tanabe Hajime disrupts Nishida’s intuitive basho via dialectical mediation in the Logic of Species and post-war Philosophy as Metanoetics (Zangedō), pushing Kantian critique to reason’s self-breakdown in Pure Land tariki. Finally, Nishitani Keiji’s Religion and Nothingness traces Western modernity from the field of consciousness into the relative field of nihility (Nietzsche/Sartre) before breaking open onto dynamic Śūnyatā and circuminsessional interpenetration (egō).',
    socraticSequence: [
      'Why does Nishitani argue that Sartre’s "nothingness" (néant) and Nietzsche’s active nihilism are still stuck on the intermediate "field of nihility" rather than true Śūnyatā?',
      'How does Nishida’s "Logic of Basho" flip Aristotle’s definition of substance as an ultimate grammatical subject that cannot be predicated?',
      'Why did Tanabe Hajime criticize his mentor Nishida’s Absolute Nothingness for lacking active historical mediation—and how did Tanabe reinterpret Kant’s critique through tariki?',
    ],
    memorableAnalogy:
      'Aristotle hunts for the toughest solid marble block (substance); Sartre discovers an empty gap inside the marble block (nihility); Nishida and Nishitani step back and point to the infinite open clearing (basho / Śūnyatā) in which both marble blocks and gaps interdependently appear.',
    commonAudienceTrap:
      'Equating Zettai Mu with nihilistic non-existence (sōtai mu) or flattening Spinoza’s infinite Substance into Nishida’s non-substantial Absolute Nothingness.',
  },
];
