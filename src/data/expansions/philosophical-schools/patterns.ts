import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
} from '../../../types/philosophy.ts';
import { SF } from './concepts.ts';

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Value Restructuring: Moral Good vs. Selective Value',
    subfield: SF.HELLENISTIC,
    mechanics:
      'Schools resolve vulnerability to fortune by introducing a sharp lexical boundary between what genuinely constitutes flourishing (Stoic virtue/prohairesis; Epicurean aponia/ataraxia) and secondary things naturally selected when available (preferred indifferents; natural-unnecessary pleasures).',
    canonicalExamples: [
      'Chrysippus & Zeno: virtue as agathon vs. health/wealth as proegmena possessing axia',
      'Epicurus: katastematic baseline vs. kinetic/unnecessary culinary luxuries',
    ],
    recognitionCue:
      'Watch for two-tier vocabulary where an agent calmly selects A over B in daily life while denying A adds a single drop to ultimate happiness.',
    teachingHook:
      'Ask: "Why doesn’t the Stoic neglect health if health isn’t good?"—forcing students to articulate the agathon/axia split.',
    linkedConceptIds: ['stoic-dichotomy-assent', 'stoic-oikeiosis-cosmopolitanism', 'epicurean-tetrapharmakos-desires'],
  },
  {
    name: 'Compatibilism vs. Libertarian Break Under Cosmic Causality',
    subfield: SF.HELLENISTIC,
    mechanics:
      'Ancient determinism debates split into compatibilist layering of internal/external causes (Stoics) versus introducing physical indeterminacy to rescue voluntary agency (Epicureans)—both confronting the fatalistic Lazy Argument.',
    canonicalExamples: [
      'Chrysippus’s cylinder (proximate push vs. principal roundness) & co-fated confatalia',
      'Lucretius’s minimal uncaused clinamen swerve breaking causal chains for libera voluntas',
    ],
    recognitionCue:
      'Any text pairing "necessity/fate" with "how blame or voluntary effort still makes sense" invokes either internal-cause compatibilism or an indeterministic swerve.',
    teachingHook:
      'Place Chrysippus’s cylinder next to Lucretius’s swerving atom to show both major free-will moves were invented in Hellenistic antiquity.',
    linkedConceptIds: ['stoic-compatibilist-fate', 'epicurean-clinamen-atomism'],
  },
  {
    name: 'Self-Purging Skeptical Discourse',
    subfield: SF.HELLENISTIC,
    mechanics:
      'To defeat the self-refutation trap ("claiming nothing is certain is itself a certainty claim"), radical anti-dogmatists frame their formulas as diagnostic reports or therapeutic laxatives that cancel themselves along with dogmatic claims.',
    canonicalExamples: [
      'Sextus Empiricus’s cathartic drug & fire-consuming-fuel metaphors (PH I.14–15, 206)',
      'Wittgenstein’s ladder vs. Pyrrhonian non-assertive avowals (ou mallon)',
    ],
    recognitionCue:
      'Look for phrases like "I report how things appear to me right now, including about this very slogan."',
    teachingHook:
      'Compare a skeptic’s phrase to a broom sweeping dust out the door—and stepping out behind it rather than sitting in the living room as a new throne.',
    linkedConceptIds: ['pyrrhonian-equipollence', 'academic-vs-pyrrhonian-skepticism'],
  },
  {
    name: 'Dissolving Finite Causal Influx into Higher Coordination',
    subfield: SF.RATIONALISM_EMPIRICISM,
    mechanics:
      'When heterogeneous substances (mind and body) cannot coherently push one another, Early Modern rationalists abolish direct cross-substance causation and replace it with occasional divine action, attribute identity, or pre-established harmony.',
    canonicalExamples: [
      'Malebranche’s occasional causes triggered by God’s general laws',
      'Spinoza’s Ethics IIp7 attribute parallelism & Leibniz’s windowless synchronized clocks',
    ],
    recognitionCue:
      'Spot critiques of "physical influx" paired with twin-clock analogies, parallel languages, or occasional divine decrees.',
    teachingHook:
      'Have students map Descartes -> Princess Elisabeth’s critique -> three competing fixes (Malebranche, Spinoza, Leibniz) on one diagram.',
    linkedConceptIds: ['cartesian-methodic-doubt-cogito', 'malebranche-occasionalism-vision-in-god', 'spinoza-substance-monism-parallelism', 'leibniz-monads-psr-harmony'],
  },
  {
    name: 'The Empiricist Razor Against Hidden Substrata',
    subfield: SF.RATIONALISM_EMPIRICISM,
    mechanics:
      'Successive empiricists apply a strict sensory-origin test to delete residual metaphysical placeholders left standing by their predecessors: Locke deletes innate axioms, Berkeley deletes Lockean matter, and Hume deletes Berkeleyan spiritual substance and necessary power.',
    canonicalExamples: [
      'Berkeley dismantling Locke’s "I know not what" substratum & abstract general ideas',
      'Hume’s Copy Principle dissolving both material cause-power and substantial self',
    ],
    recognitionCue:
      'Watch an author ask: "Point to the exact sensory or reflective impression from which you copied that metaphysical word!"',
    teachingHook:
      'Show the relay race from Locke -> Berkeley -> Hume: each runner throws away one more unperceived coat-rack the previous runner tried to save.',
    linkedConceptIds: ['locke-berkeley-qualities-substratum', 'hume-causation-bundle-mill-induction', 'rationalism-vs-empiricism'],
  },
  {
    name: 'Dispositions vs. Tabula Rasa (Virtual Innatism)',
    subfield: SF.RATIONALISM_EMPIRICISM,
    mechanics:
      'Sophisticated rationalists evade naive caricature ("babies know Euclid from birth") by reinterpreting innate ideas as latent cognitive capacities or structural veins waiting for sensory triggers.',
    canonicalExamples: [
      'Leibniz’s veined marble block in New Essays responding to Locke’s blank paper',
      'Kant’s a priori forms and categories activated strictly on sensory manifolds',
    ],
    recognitionCue:
      'Whenever an author distinguishes *innate dispositions/capacities* from *explicitly conscious propositions*, watch for Leibniz or Kant answering Locke.',
    teachingHook:
      'Ask: "If Hercules isn’t born already sculpted out of marble, why aren’t all marble blocks equally suited to become Hercules?"',
    linkedConceptIds: ['leibniz-monads-psr-harmony', 'locke-berkeley-qualities-substratum', 'kant-copernican-aesthetic-analytics'],
  },
  {
    name: 'Transcendental Inversion (Copernican Conditions of Possibility)',
    subfield: SF.IDEALISM_CRITIQUE,
    mechanics:
      'Rather than assuming objects cause knowledge passively or inferring external reality probabilistically, a thinker asks what structural conditions *must already hold* for experience or self-consciousness to be possible at all.',
    canonicalExamples: [
      'Kant’s Transcendental Deduction & Second Analogy (causal rule required for objective time-order)',
      'Fichte’s Aufforderung (another free rational being required for individual self-awareness)',
    ],
    recognitionCue:
      'Look for the signature form: "Experience X is undeniably actual; X would be impossible without condition Y; therefore Y holds for all experience."',
    teachingHook:
      'Note how Kant’s Refutation of Idealism turns Descartes upside down: inner time-awareness presupposes outer space, not vice versa.',
    linkedConceptIds: ['kantian-transcendental-idealism', 'kant-copernican-aesthetic-analytics', 'fichte-self-positing-tathandlung'],
  },
  {
    name: 'Boundary Paradox: Critique of the Unknowable Beyond',
    subfield: SF.IDEALISM_CRITIQUE,
    mechanics:
      'Post-Kantians repeatedly prove that drawing a conceptual wall separating thought from an allegedly unthinkable "in-itself" immediately steps across that wall—turning the supposedly independent limit into thought’s own abstraction.',
    canonicalExamples: [
      'Jacobi’s dilemma on noumenal affection in Kant’s Critique',
      'Hegel’s Introduction to Phenomenology & Encyclopedia Logic §§41–44 on Ding an sich',
    ],
    recognitionCue:
      'Watch for the geometric taunt: "To know where a limit ends, your thinking has already seen both sides of the fence."',
    teachingHook:
      'Compare Hegel’s critique of Kant’s "instrument/medium" metaphor with Wittgenstein’s remark that drawing a limit to thought requires thinking both sides.',
    linkedConceptIds: ['kant-antinomies-practical-postulates', 'hegelian-dialectic', 'fichte-self-positing-tathandlung'],
  },
  {
    name: 'Socialization of Reason (From Ego to Institutions)',
    subfield: SF.IDEALISM_CRITIQUE,
    mechanics:
      'Nineteenth-century idealists expose isolated individual autonomy as abstract or self-contradictory, relocating genuine freedom inside intersubjective recognition, historical institutions (Sittlichkeit), and interpretive communities.',
    canonicalExamples: [
      'Hegel’s shift from Moralität to Philosophy of Right Sittlichkeit',
      'Josiah Royce’s Beloved Community & Peirce’s indefinite community of inquirers',
    ],
    recognitionCue:
      'Spot moves demonstrating that a lone consciousness cannot even validate error or duty without communal norms.',
    teachingHook:
      'Connect Fichte (1796) -> Hegel (1807/1820) -> Royce (1913) -> Habermas (1981) as one continuous intersubjective arc.',
    linkedConceptIds: ['hegel-sittlichkeit-recognition', 'fichte-self-positing-tathandlung', 'bradley-royce-absolute-idealism'],
  },
  {
    name: 'Regress Dissolution via Absolute Holism vs. Analytic Revolt',
    subfield: SF.IDEALISM_CRITIQUE,
    mechanics:
      'Argues that if items A and B stand in an external relation R, linking R to A and B spawns an infinite regress of glue-relations—forcing reality into an indivisible Absolute (Bradley) or triggering realist pluralist rebellion (Russell/Moore).',
    canonicalExamples: [
      'F.H. Bradley’s Appearance and Reality Ch. 2–3 relational regress',
      'G.E. Moore & Bertrand Russell’s turn toward external relations and logical atomism',
    ],
    recognitionCue:
      'Look for chain links connecting relation R to relata A and B, provoking the conclusion that predication falsifies wholeness.',
    teachingHook:
      'Use Bradley’s Regress as the exact historical hinge explaining why Analytic Philosophy rebelled against Hegelian Idealism around 1900.',
    linkedConceptIds: ['bradley-royce-absolute-idealism', 'hegelian-dialectic'],
  },
  {
    name: 'Doubt-Belief-Habit Inquiry Cycle',
    subfield: SF.PRAGMATISM_POSITIVISM,
    mechanics:
      'Replaces static Cartesian skepticism and spectator correspondence with an organic cycle: settled habit encounters surprising real resistance -> genuine irritation of doubt -> abductive hypothesis -> experimental testing -> provisionally settled habit.',
    canonicalExamples: [
      'Peirce’s "Fixation of Belief" & "How to Make Our Ideas Clear"',
      'Dewey’s "Reflex Arc" & Logic: indeterminate situation -> warranted assertibility',
    ],
    recognitionCue:
      'Notice the rejection of "paper doubt" in favor of real practical friction interrupting ongoing action.',
    teachingHook:
      'Ask students: "Why can’t you genuinely doubt gravity by simply typing ‘I doubt gravity’ in a seminar essay?"—contrasting paper doubt with living surprise.',
    linkedConceptIds: ['pragmatic-maxim', 'peirce-fixation-abduction-realism', 'dewey-addams-experimental-democracy'],
  },
  {
    name: 'Syntax-Masking Diagnosis of Metaphysical Pseudo-Problems',
    subfield: SF.PRAGMATISM_POSITIVISM,
    mechanics:
      'Translates seemingly deep metaphysical nouns ("Nothing," "Absolute," "Being," "Essence") into formal logical syntax or pragmatic framework choices—exposing grammatical illusions and separating internal factual questions from external tool decisions.',
    canonicalExamples: [
      'Carnap’s "Elimination of Metaphysics" dissecting Heidegger’s "Das Nichts nichtet"',
      'Carnap’s "Empiricism, Semantics, and Ontology" internal vs. external distinction',
    ],
    recognitionCue:
      'Look for logical symbolization revealing a quantifier or syncategorematic word masquerading as a substantive proper name.',
    teachingHook:
      'Pair Carnap’s logical dissection of "Nothing" with Derrida’s or Nishitani’s radically non-positivist treatments of nothingness to illuminate the Analytic/Continental split.',
    linkedConceptIds: ['carnap-internal-external-frameworks', 'vienna-circle-verificationism-protocols'],
  },
  {
    name: 'Anti-Foundationalist Ship Repair (Coherentist Fallibilism)',
    subfield: SF.PRAGMATISM_POSITIVISM,
    mechanics:
      'Abandons the quest for incorrigible empirical observation reports or timeless philosophical mirrors, treating knowledge as a fallible network revised piecemeal from inside ongoing practice.',
    canonicalExamples: [
      'Otto Neurath’s metaphor of rebuilding a wooden ship on the open sea ("Protocol Sentences")',
      'Rorty’s Mirror of Nature synthesis of Sellars, Quine, and Dewey',
    ],
    recognitionCue:
      'Any argument rejecting "incorrigible foundations" yet refusing total skepticism because parts anchor one another during repair.',
    teachingHook:
      'Contrast Descartes’s demolishing the whole house to bedrock vs. Neurath replacing rotten planks one by one while sailing.',
    linkedConceptIds: ['vienna-circle-verificationism-protocols', 'rorty-antirepresentationalism-ironism', 'dewey-addams-experimental-democracy'],
  },
  {
    name: 'Disclosure Through Breakdown & Ontological Dread',
    subfield: SF.EXISTENTIALISM,
    mechanics:
      'Ordinary absorbed living masks our fundamental situation beneath familiar roles and tools; sudden breakdown, boredom, or objectless anxiety (Angst) suspends everyday distractions and discloses freedom, mortality, or the absurd.',
    canonicalExamples: [
      'Kierkegaard’s Concept of Anxiety ("dizziness of freedom") & Either/Or despair',
      'Heidegger’s broken hammer (Zuhandenheit -> Vorhandenheit) & Angst tearing away Das Man',
      'Camus’s Myth of Sisyphus ("why?" interrupting mechanical routine)',
    ],
    recognitionCue:
      'Look for a sudden halt in automatic habit without any physical enemy—revealing the whole horizon of choice or finitude.',
    teachingHook:
      'Contrast Fear (specific object, adrenaline to run) with Angst/Breakdown (no specific threat, forcing reflection on how you live at all).',
    linkedConceptIds: ['heidegger-dasein-care-authenticity', 'kierkegaard-spheres-leap-subjectivity', 'camus-marcel-absurd-mystery'],
  },
  {
    name: 'Genealogical Unmasking of Universal Moral Claims',
    subfield: SF.EXISTENTIALISM,
    mechanics:
      'Instead of evaluating a value or norm by abstract consistency alone, asks *who* historically forged this ideal, from what physiological/social weakness or power struggle it emerged, and what kind of life it cultivates.',
    canonicalExamples: [
      'Nietzsche’s On the Genealogy of Morality Essay I (ressentiment & slave revolt)',
      'Foucault’s Discipline and Punish & History of Sexuality (penal & confessional origins of modern "normal" subjects)',
    ],
    recognitionCue:
      'Watch for the diagnostic question shifting from "Is norm X universally valid?" to "Under what historical conflict did norm X become self-evident?"',
    teachingHook:
      'Clarify why genealogy is NOT the crude genetic fallacy: exposing reactive or disciplinary origins destabilizes false claims of timeless neutrality.',
    linkedConceptIds: ['nietzsche-genealogy-ressentiment-amor-fati', 'foucault-episteme-genealogy-biopower'],
  },
  {
    name: 'Situated Ambiguity: Resisting Both Determinism and Disembodied Voluntarism',
    subfield: SF.EXISTENTIALISM,
    mechanics:
      'Refuses the false dichotomy between "I am a powerless biological/social product" and "I am a weightless sovereign will untouched by history"—insisting agency is simultaneously embodied, constrained, and free to reshape meaning.',
    canonicalExamples: [
      'Sartre’s double-arrow bad faith (facticity vs. transcendence)',
      'Beauvoir’s Ethics of Ambiguity & The Second Sex ("woman becomes Other" in historical situation)',
      'Gabriel Marcel’s embodied participation ("I am my body") vs. Cartesian ownership',
    ],
    recognitionCue:
      'Look for two paired errors being refuted simultaneously: rigid determinism on the left, airy hyper-voluntarism on the right.',
    teachingHook:
      'Use Beauvoir’s climbing metaphor: a mountain wall only exists as an obstacle *because* you project climbing it, yet your muscles and cliff angle strictly constrain every move.',
    linkedConceptIds: ['existential-freedom-ambiguity', 'sartre-for-itself-bad-faith-look', 'beauvoir-ambiguity-immanence-transcendence', 'camus-marcel-absurd-mystery'],
  },
  {
    name: 'Deconstructing Binary Hierarchies via the Excluded Supplement',
    subfield: SF.STRUCTURALISM_CRITICAL,
    mechanics:
      'Exposes how a privileged "pure origin" (speech, nature, health, identity) secretly relies upon the very subordinate foil it tries to banish (writing, culture, sickness, difference)—reversing and displacing the binary.',
    canonicalExamples: [
      'Derrida’s reading of pharmakon in Plato’s Phaedrus & dangerous supplement in Rousseau',
      'Deleuze’s elevation of difference-in-itself and rhizomes over arborescent identity-trees',
    ],
    recognitionCue:
      'Identify a hierarchical pair A > B, then watch the text show that A’s own identity already depends on B’s structure.',
    teachingHook:
      'Show how an author’s marginal footnote or metaphor ("writing is merely an external crutch") ends up describing how pure speech itself works.',
    linkedConceptIds: ['derrida-iterability-pharmakon-trace', 'poststructuralist-power-differance', 'deleuze-difference-rhizome-immanence'],
  },
  {
    name: 'Immanent Self-Critique of Enlightenment Rationality',
    subfield: SF.STRUCTURALISM_CRITICAL,
    mechanics:
      'Tracks how emancipatory modern institutions (science, media, welfare administration, legal rights) convert liberation into subtle standardization and lifeworld colonization—diagnosing the crisis using modernity’s own unrealized normative ideals.',
    canonicalExamples: [
      'Horkheimer & Adorno’s Dialectic of Enlightenment & Culture Industry',
      'Habermas’s colonization of the communicative lifeworld by money and administrative power',
    ],
    recognitionCue:
      'Look for a reversal where formal efficiency intended to liberate humans ends up administering them as standardized objects.',
    teachingHook:
      'Contrast Adorno’s bleak "the whole is the false" with Habermas’s "colonization thesis" to distinguish first- and second-generation Critical Theory.',
    linkedConceptIds: ['horkheimer-adorno-dialectic-enlightenment', 'habermas-communicative-rationality-lifeworld'],
  },
  {
    name: 'Non-Dual Inversion: From Substance/Subject to Self-Emptying Place (Basho / Śūnyatā)',
    subfield: SF.KYOTO_COMPARATIVE,
    mechanics:
      'Shows that reifying either positive entities (substance metaphysics) or negative voids (nihilism/ego-void) misses the open relational ground; authentic particularity arises only when absolute ground empties itself into mutual interdependence.',
    canonicalExamples: [
      'Nishida’s Logic of Basho reversing Aristotle’s hypokeimenon into Zettai Mu',
      'Tanabe’s Zangedō breaking autonomous jiriki into Pure Land tariki mediation',
      'Nishitani’s breakthrough from Field of Nihility to Field of Śūnyatā (egō)',
    ],
    recognitionCue:
      'Watch for a double negation ("emptiness must itself be emptied") so finite phenomena reappear vividly without substantial essences.',
    teachingHook:
      'Quote the Zen/Nishitani formula: "On the field of Śūnyatā, fire does not burn fire—and precisely thereby fire truly burns as fire."',
    linkedConceptIds: ['nishida-pure-experience-basho', 'tanabe-logic-of-species-metanoetics', 'nishitani-sunyata-nihilism-emptiness', 'comparative-hellenistic-kyoto-kenosis'],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'indian-philosophy',
    targetSuiteTitle: 'Indian Philosophy',
    bridgeConcept: 'Śūnyatā, Pratyaksa & Non-Substantial Skepticism',
    structuralParallel:
      'Pyrrhonian suspension of metaphysical essences parallels Nāgārjuna’s Madhyamaka dissolution of svabhāva, while Kyoto School thinkers directly synthesize Mahāyāna Śūnyatā and Pure Land tariki with Kantian and Hegelian dialectic.',
    keyContrast:
      'Pyrrhonism seeks passive conformity to everyday Greek custom without soteriological liberation, whereas Madhyamaka and Kyoto Śūnyatā aim at existential awakening overcoming samsaric clinging and modern nihilism.',
    teachingBridge:
      'Compare Sextus’s "purgative drug" (PH I.14) with Nāgārjuna’s "emptiness of emptiness" and Nishitani’s Field of Śūnyatā.',
  },
  {
    targetSuiteId: 'ethics',
    targetSuiteTitle: 'Ethics & Metaethics',
    bridgeConcept: 'Eudaimonia, Autonomy, Ressentiment & Emotivism',
    structuralParallel:
      'Schools directly anchor normative frameworks: Stoic virtue sufficiency vs. Epicurean katastematic calculus, Kantian moral autonomy vs. Hegelian Sittlichkeit, Ayer’s logical-positivist emotivism, and Habermas’s Discourse Ethics.',
    keyContrast:
      'While Ethics abstracts formal theories (deontology, consequentialism, virtue), Philosophical Schools ties each ethic directly to its backing ontology, psychology of assent, and historical diagnostic.',
    teachingBridge:
      'Show how Ayer’s Ch. 6 emotivism follows directly from Vienna Circle verifiability, whereas Dewey’s ethics arises from experimental problem-solving.',
  },
  {
    targetSuiteId: 'metaphysics',
    targetSuiteTitle: 'Metaphysics',
    bridgeConcept: 'Substance Monism, Monads, Modality & Absolute Nothingness',
    structuralParallel:
      'Spinoza’s Deus sive Natura, Leibniz’s PSR and PII, Bradley’s regress of external relations, Deleuze’s univocity of Being, and Nishida’s Zettai Mu construct competing ontologies of substance, relation, and ground.',
    keyContrast:
      'Contemporary analytic metaphysics typically evaluates modality and grounding via possible-worlds semantics, whereas historical schools embed metaphysics inside epistemological and existential therapies.',
    teachingBridge:
      'Contrast Spinoza’s single infinite substance, Leibniz’s infinite monads, and Nishida’s non-substantial Absolute Nothingness.',
  },
  {
    targetSuiteId: 'logic',
    targetSuiteTitle: 'Logic & Hetuvidya',
    bridgeConcept: 'Abduction, Stoic Lekta, Agrippan Modes & Logical Syntax',
    structuralParallel:
      'Chrysippus’s propositional logic of incorporeal lekta, Mill’s inductive canons, Peirce’s triad (abduction/deduction/induction), Carnap’s logical-syntax elimination of metaphysics, and Nishida’s predicate-logic inversion.',
    keyContrast:
      'Formal Logic isolates validity schemata, while Philosophical Schools uses logical architecture as a polemical scalpel against rival metaphysics (e.g., Carnap vs. Heidegger; Nishida vs. Aristotle).',
    teachingBridge:
      'Highlight that Stoics pioneered propositional logic (if-then conditionals) distinct from Aristotelian term syllogisms—tying directly into Chrysippus’s fate debates.',
  },
  {
    targetSuiteId: 'aesthetics',
    targetSuiteTitle: 'Aesthetics',
    bridgeConcept: 'Schellingian Art, Barthesian Myth & Adorno’s Culture Industry',
    structuralParallel:
      'Schelling treats artistic genius as the supreme organon uniting nature and freedom; Dewey’s Art as Experience heals subject-object dualism; Adorno and Barthes dissect mass culture, mythologies, and aesthetic autonomy.',
    keyContrast:
      'Classical Aesthetics examines disinterested taste and sublime judgment; Critical Theory and Post-Structuralism analyze how cultural form pacifies or destabilizes political ideology.',
    teachingBridge:
      'Pair Schelling’s ecstatic validation of art in System (1800) with Adorno’s stern critique of commodified art in Dialectic of Enlightenment.',
  },
  {
    targetSuiteId: 'axiology',
    targetSuiteTitle: 'Axiology',
    bridgeConcept: 'Indifferents, Intrinsic Value, Revaluation & Ambiguity',
    structuralParallel:
      'The Hellenistic axiological battle over whether pleasure (Epicurus), virtue alone (Stoics), or shameless naturalism (Cynics) constitutes intrinsic worth echoes in Nietzsche’s transvaluation and Beauvoir’s Ethics of Ambiguity.',
    keyContrast:
      'Analytic Axiology formalizes intrinsic vs. extrinsic value and fitting attitudes, whereas historical schools expose the psychological pathologies (pathe, empty desires, ressentiment) distorting human valuation.',
    teachingBridge:
      'Show how Nietzsche’s Genealogy transforms axiology from listing timeless goods into diagnosing the life-affirming or life-denying instincts behind every value table.',
  },
  {
    targetSuiteId: 'philosophy-of-science',
    targetSuiteTitle: 'Philosophy of Science',
    bridgeConcept: 'Humean Induction, Protocol Sentences, Neurath’s Boat & Carnap’s ESO',
    structuralParallel:
      'Lockean corpuscularianism, Hume’s problem of induction, Mill’s experimental canons, Peirce’s abductive convergence, Schlick vs. Neurath on protocol sentences, and Carnap’s pragmatic linguistic frameworks form the direct scaffolding of Philosophy of Science.',
    keyContrast:
      'Philosophy of Science zooms in on confirmation theory, realism/anti-realism, and paradigm shifts, while Philosophical Schools embeds Vienna Circle empiricism inside its broader war against speculative metaphysics.',
    teachingBridge:
      'Trace Hume -> Mill -> Peirce -> Carnap/Neurath as one escalating debate over whether scientific laws express real necessity, inductive habits, or conventional frameworks.',
  },
  {
    targetSuiteId: 'political-philosophy',
    targetSuiteTitle: 'Political Philosophy',
    bridgeConcept: 'Cosmopolis, Sittlichkeit, Biopower, Addams & Public Sphere',
    structuralParallel:
      'Cynic/Stoic cosmopolitanism, Hegel’s civil society vs. state, Dewey and Addams’s experimental democracy, Foucault’s disciplinary biopolitics, and Habermas’s communicative public sphere anchor normative political critique across epochs.',
    keyContrast:
      'Social-contract Political Philosophy centers on consent and justice metrics, whereas Philosophical Schools uncovers the deeper background ontology of selfhood, social recognition, and power constituting citizens before voting begins.',
    teachingBridge:
      'Contrast Stoic cosmopolis (inner rational law) with Foucault’s biopolitics (population management) and Habermas’s democratic lifeworld.',
  },
  {
    targetSuiteId: 'recent-philosophy',
    targetSuiteTitle: 'Recent Philosophy',
    bridgeConcept: 'Rorty’s Mirror Critique, Carnap vs. Quine, Deleuze & Habermas',
    structuralParallel:
      'Twentieth-century schools directly birth contemporary philosophy: Carnap’s linguistic frameworks spark Quine’s holism; Bradley’s Absolute provokes Russell/Moore; Rorty bridges analytic post-positivism to Dewey and Derrida; Habermas debates Foucault.',
    keyContrast:
      'Recent Philosophy examines fine-grained late-20th-century analytic and continental disputes separately, while Philosophical Schools traces the shared anti-foundational arc unifying them.',
    teachingBridge:
      'Use Rorty’s Philosophy and the Mirror of Nature to connect Dewey, Sellars, Quine, Carnap, and Derrida in a single anti-representationalist map.',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'trap-stoic-aristo-indifferents',
    trapName: 'The Aristo Total-Indifference Trap',
    subfield: SF.HELLENISTIC,
    severity: 'Lethal',
    confusedPair: 'Orthodox Stoic preferred indifferents (proegmena) vs. Aristo of Chios’s absolute indifference',
    whySmartLearnersFallForIt:
      'Hearing "virtue alone is good and externals are indifferent" naturally suggests Stoics have zero rational reason to pick health over sickness.',
    exactDistinction:
      'Aristo of Chios rejected all distinctions among indifferents; orthodox Stoics (Zeno, Chrysippus, Epictetus) insist indifferents possess selective value (axia) grounding appropriate action (kathekon), even though they never alter eudaimonia.',
    primarySourceDisproof:
      'Cicero, De Finibus III.50–55; Diogenes Laertius VII.102–107 & VII.160 (contrasting Zeno/Chrysippus with Aristo).',
    quickDiagnosticTest:
      'Does the passage call health "good" (Aristotelian/Peripatetic), "strictly indifferent with no preference" (Aristo), or "preferred indifferent with selective value" (Orthodox Stoic)?',
    argueToExposeIt:
      'Point out that if Stoics could never prefer food over poison or peace over war, practical agency (kathekon) would vanish—which is why Chrysippus explicitly expelled Aristo’s stance.',
  },
  {
    id: 'trap-stoic-propatheia',
    trapName: 'The Stone-Sage Propatheia Trap',
    subfield: SF.HELLENISTIC,
    severity: 'Subtle',
    confusedPair: 'Stoic passions (pathe) vs. involuntary pre-passions (propatheiai)',
    whySmartLearnersFallForIt:
      'If a Stoic sage feels zero irrational passions, readers assume even flinching in a storm or tearing up at sudden bad news marks moral failure.',
    exactDistinction:
      'Seneca (De Ira II.1–4) and Epictetus (Fragment 9 / Aulus Gellius XIX.1) distinguish involuntary physical/mental startles (propatheiai—turning pale, tearing up before judgment) from genuine passions (pathe), which arise only upon voluntary rational assent.',
    primarySourceDisproof:
      'Seneca, On Anger (De Ira) II.1–4; Aulus Gellius, Attic Nights XIX.1.',
    quickDiagnosticTest:
      'Check whether rational assent (synkatathesis) occurred: pre-assent shock is human physiology (even for the sage); post-assent outrage is a passion.',
    argueToExposeIt:
      'Cite Aulus Gellius’s Stoic philosopher growing pale during a shipwreck—explaining calmly that reflex alarm isn’t assenting to the judgment "death is an evil."',
  },
  {
    id: 'trap-stoic-fatalism',
    trapName: 'The Lazy Fatalism Trap',
    subfield: SF.HELLENISTIC,
    severity: 'Classic',
    confusedPair: 'Stoic causal determinism (heimarmenē) vs. passive fatalism ("no point trying")',
    whySmartLearnersFallForIt:
      'Both assert that every event unfolds according to fixed cosmic fate.',
    exactDistinction:
      'Passive fatalism claims outcomes happen regardless of your choices; Chrysippus’s compatibilist determinism holds that effort and result are co-fated (confatalia)—calling the doctor is fated as the causal link producing recovery.',
    primarySourceDisproof:
      'Cicero, De Fato 28–30 (the Lazy Argument / argos logos) & 41–43 (the cylinder analogy).',
    quickDiagnosticTest:
      'Does fate bypass human deliberation (fatalism), or operate *through* our internal character and choice (Stoic compatibilism)?',
    argueToExposeIt:
      'Ask the fatalist why they eat dinner if they’re fated to live—immediately proving Chrysippus’s co-fated nexus.',
  },
  {
    id: 'trap-cynic-nihilism',
    trapName: 'The Cynic Contrarian Nihilist Trap',
    subfield: SF.HELLENISTIC,
    severity: 'Classic',
    confusedPair: 'Ancient Cynic askēsis & cosmopolitanism vs. modern cynical distrust of virtue',
    whySmartLearnersFallForIt:
      'Modern English "cynic" means someone who sneers that all moral ideals are selfish hypocrisy.',
    exactDistinction:
      'Ancient Cynics (Diogenes, Crates, Hipparchia) were radical moral optimists about virtue’s sufficiency—enduring voluntary hardship (askēsis) precisely because they believed authentic virtue in accord with nature is real and attainable.',
    primarySourceDisproof:
      'Diogenes Laertius VI.20–38, VI.63, VI.70–71 (virtue requires training of body and soul; kosmopolitēs).',
    quickDiagnosticTest:
      'Does the thinker deny moral goodness exists (modern cynicism), or mock luxury and rank because *only* virtue matters (ancient Cynicism)?',
    argueToExposeIt:
      'Remind audiences that modern usage inverted Diogenes’s point: he mocked counterfeit money (*paracharattein to nomisma*) in order to uphold genuine gold virtue.',
  },
  {
    id: 'trap-descartes-wax-empiricism',
    trapName: 'The Wax-Argument Empiricist Trap',
    subfield: SF.RATIONALISM_EMPIRICISM,
    severity: 'Subtle',
    confusedPair: 'Descartes’s Meditation II wax example vs. sensory empiricism',
    whySmartLearnersFallForIt:
      'Descartes begins by describing melting wax’s smell, color, taste, and warmth, sounding temporarily like an empiricist observation.',
    exactDistinction:
      'Every sensory quality of the wax changes completely by the fire, yet we judge it is the same extended flexible thing—proving even bodies are known strictly through intellectual inspection (inspectio mentis), not sensation or imagination.',
    primarySourceDisproof:
      'Descartes, Meditations on First Philosophy II (AT VII 30–32).',
    quickDiagnosticTest:
      'Look at the conclusion of Meditation II: does Descartes trust senses to reveal essence, or prove intellect alone grasps extension?',
    argueToExposeIt:
      'Point out the exact punchline: even human vision of passing pedestrians ("hats and coats") is an intellectual judgment, not bare retinal input.',
  },
  {
    id: 'trap-spinoza-materialist',
    trapName: 'The Materialist Spinoza Trap',
    subfield: SF.RATIONALISM_EMPIRICISM,
    severity: 'Lethal',
    confusedPair: 'Spinoza’s Deus sive Natura attribute parallelism vs. reductive physicalism',
    whySmartLearnersFallForIt:
      'Spinoza denies a Cartesian immaterial soul surviving bodily death separately and calls God Nature, sounding like modern reductive materialism.',
    exactDistinction:
      'Spinoza holds Thought is an infinite, irreducible attribute of substance fully equal to—and causally independent of—Extension (IIp7, IIIp2); ideas cannot be explained by extended bodies nor vice versa.',
    primarySourceDisproof:
      'Spinoza, Ethics Part II Propositions 1–7; Part III Proposition 2.',
    quickDiagnosticTest:
      'Does the view reduce consciousness to physical particles (materialism), or treat Thought and Extension as two equal, non-interacting attributes of one substance (Spinoza)?',
    argueToExposeIt:
      'Quote Ethics IIIp2 directly: "The body cannot determine the mind to thinking, and the mind cannot determine the body to motion"—which eliminates physicalism on the spot.',
  },
  {
    id: 'trap-malebranche-leibniz-merge',
    trapName: 'The Occasionalism / Harmony Conflation Trap',
    subfield: SF.RATIONALISM_EMPIRICISM,
    severity: 'Lethal',
    confusedPair: 'Malebranche’s occasionalism vs. Leibniz’s pre-established harmony',
    whySmartLearnersFallForIt:
      'Both deny finite mind-body physical influx and credit God for the flawless coordination of mental and bodily events.',
    exactDistinction:
      'In Malebranche, finite things are causally impotent and God continuously produces physical effects at each occasion; in Leibniz, created monads possess genuine internal active force (appetition/entelchy) synchronized once at creation without perpetual divine intervention.',
    primarySourceDisproof:
      'Leibniz, "New System of the Nature of Substances" (1695) & Monadology §§11, 78–79 vs. Malebranche, Search After Truth VI.2.3.',
    quickDiagnosticTest:
      'Do created substances act from their own internal law set at creation (Leibniz), or does God alone exert efficacy on each finite occasion (Malebranche)?',
    argueToExposeIt:
      'Invoke Leibniz’s exact clockmaker rebuttal: Malebranche treats God like a watchmaker constantly resetting sluggish watches; Leibniz’s watches run harmoniously on their own built-in springs.',
  },
  {
    id: 'trap-berkeley-solipsism',
    trapName: 'The Illusionist Berkeley Trap',
    subfield: SF.RATIONALISM_EMPIRICISM,
    severity: 'Classic',
    confusedPair: 'Berkeley’s immaterialism vs. denying real tables, stones, and physical regularity',
    whySmartLearnersFallForIt:
      'Saying "to be is to be perceived" sounds like declaring physical objects are arbitrary private daydreams.',
    exactDistinction:
      'Berkeley preserves ordinary physical reality cleanly—distinguishing vivid, involuntary, law-governed "real things" sustained by God’s mind from faint, voluntary human fancies; he denies solely mindless unperceived philosophical "matter."',
    primarySourceDisproof:
      'Berkeley, Principles §§29–38 ("I do not argue against the existence of any one thing that we can apprehend...").',
    quickDiagnosticTest:
      'Check how the text distinguishes a real fire from an imagined fire: involuntary sensory order grounded in God (Berkeley) vs. total illusion.',
    argueToExposeIt:
      'Cite Principles §38: Dr. Johnson kicking the stone feels pain and resistance—which are *ideas*, confirming Berkeley rather than refuting him!',
  },
  {
    id: 'trap-kant-subjective-idealism',
    trapName: 'The Kantian Matrix-Illusion Trap',
    subfield: SF.IDEALISM_CRITIQUE,
    severity: 'Classic',
    confusedPair: 'Kant’s Transcendental Idealism vs. Berkeleyan empirical/subjective idealism',
    whySmartLearnersFallForIt:
      'Saying space and time exist "in us" as forms of intuition sounds identical to saying physical objects are mere private mental ideas.',
    exactDistinction:
      'Kant insists his system combines Transcendental Idealism (space/time/categories structure appearances, not noumena) with Empirical Realism (outer spatial objects exist genuinely outside our private inner thoughts, proved in B274–279).',
    primarySourceDisproof:
      'Kant, Critique of Pure Reason A369–373 & B274–279 ("Refutation of Idealism"); Prolegomena §13 Note III.',
    quickDiagnosticTest:
      'Ask whether spatial objects depend on *my private mind* (Berkeley/Descartes’s dream doubt) or on *universal a priori conditions grounding objective science* (Kant).',
    argueToExposeIt:
      'Read Kant’s B-edition Refutation of Idealism: inner self-awareness actually *depends* on perceiving permanent outer spatial objects—the exact opposite of subjective solipsism.',
  },
  {
    id: 'trap-fichte-solipsist-ego',
    trapName: 'The Fichtean Solipsistic-Ego Trap',
    subfield: SF.IDEALISM_CRITIQUE,
    severity: 'Lethal',
    confusedPair: 'Fichte’s Absolute Self-Positing I (Tathandlung) vs. private individual solipsism',
    whySmartLearnersFallForIt:
      'Reading "the I posits the Non-I" literally sounds as if Fichte believes his personal mind conjures mountains and other people out of thin air.',
    exactDistinction:
      'Fichte’s Absolute I is a universal normative principle of rational self-activity, requiring an un-deducible external check (Anstoß) and an actual interpersonal summons (Aufforderung) from another free rational agent to become individual self-consciousness.',
    primarySourceDisproof:
      'Fichte, Wissenschaftslehre (1794) Part I §1 & Part II (Anstoß); Foundations of Natural Right (1796) §3 (Aufforderung).',
    quickDiagnosticTest:
      'Check whether the text posits *individual* creative omnipotence (false caricature) or an indispensable external check and interpersonal summons (Fichte).',
    argueToExposeIt:
      'Point directly to 1796 Natural Right: Fichte literally proves *no solitary individual can become self-conscious without encountering another free human being*.',
  },
  {
    id: 'trap-hegel-statist',
    trapName: 'The Hegelian Totalitarian-Statism Trap',
    subfield: SF.IDEALISM_CRITIQUE,
    severity: 'Subtle',
    confusedPair: 'Hegel’s Sittlichkeit & Philosophy of Right vs. authoritarian worship of unchecked state power',
    whySmartLearnersFallForIt:
      'Karl Popper famously accused Hegel of inaugurating modern totalitarianism by calling the state "the march of God in the world."',
    exactDistinction:
      'In Philosophy of Right, Hegel defends constitutional monarchy, independent judiciary, freedom of conscience/press, poverty relief, and market-checking civil society—rejecting both atomistic individualism and arbitrary despotism ("what is rational is actual" critiques irrational tyranny).',
    primarySourceDisproof:
      'Hegel, Elements of the Philosophy of Right Preface & §§182–275 (especially §§209, 258, 260, 270).',
    quickDiagnosticTest:
      'Does the view submerge individual rights completely (totalitarianism), or synthesize subjective conscience and modern civil rights inside constitutional institutions (Hegel)?',
    argueToExposeIt:
      'Quote Philosophy of Right §209: "A human being counts as such because he is a human being, not because he is a Jew, Catholic, Protestant, German, Italian."',
  },
  {
    id: 'trap-peirce-james-conflation',
    trapName: 'The Peirce / James Truth Conflation Trap',
    subfield: SF.PRAGMATISM_POSITIVISM,
    severity: 'Lethal',
    confusedPair: 'Peirce’s communal-convergence "pragmaticism" vs. James’s individual cash-value pragmatism',
    whySmartLearnersFallForIt:
      'Both belong to Classical Pragmatism and cite Peirce’s 1878 Pragmatic Maxim.',
    exactDistinction:
      'Peirce was a scholastic realist defining truth strictly as the ultimate opinion fated to be agreed upon by an indefinite scientific community constrained by real generals; James treated truth plurally as particular experiential verifications happening to ideas in individual practice.',
    primarySourceDisproof:
      'Peirce, "What Pragmatism Is" (1905, CP 5.414) vs. James, Pragmatism Lectures II & VI (1907).',
    quickDiagnosticTest:
      'Test whether truth belongs to *an indefinite long-run community converging on real laws* (Peirce) or *concrete particular leading-experiences* (James).',
    argueToExposeIt:
      'Explain why Peirce invented the ugly word "pragmaticism" in 1905 specifically to rescue his realist logic of science from Jamesian popularizers.',
  },
  {
    id: 'trap-carnap-naive-verification',
    trapName: 'The Carnapian Anti-Math / Naive-Verificationist Trap',
    subfield: SF.PRAGMATISM_POSITIVISM,
    severity: 'Subtle',
    confusedPair: 'Carnap’s internal/external semantic framework pragmatism vs. naive empiricism rejecting abstract entities',
    whySmartLearnersFallForIt:
      'Readers remember Carnap’s 1932 war on Heidegger’s metaphysics and assume Carnap rejected numbers, properties, and scientific unobservables.',
    exactDistinction:
      'In "Empiricism, Semantics, and Ontology" (1950), Carnap explicitly validates abstract entity talk *internally* within adopted linguistic frameworks while treating *external* framework selection as purely pragmatic—never an anti-mathematical nominalist purge.',
    primarySourceDisproof:
      'Rudolf Carnap, "Empiricism, Semantics, and Ontology" (1950), §§2–4.',
    quickDiagnosticTest:
      'Check if the question is asked *inside* a calculus ("Are there numbers?") vs. *outside* ("Do numbers really exist metaphysically?").',
    argueToExposeIt:
      'Point out Carnap’s explicit plea in ESO: refusing abstract frameworks out of nominalist scruples harms physics and semantics without good pragmatic reason.',
  },
  {
    id: 'trap-rorty-anything-goes',
    trapName: 'The Rortyan "Facts Don’t Exist" Trap',
    subfield: SF.PRAGMATISM_POSITIVISM,
    severity: 'Subtle',
    confusedPair: 'Rorty’s anti-representationalism vs. denying physical causation or objective reality',
    whySmartLearnersFallForIt:
      'Saying "truth is made rather than found" sounds as if Rorty claims human opinion creates planets and physical laws.',
    exactDistinction:
      'In Contingency, Irony, and Solidarity Ch. 1, Rorty explicitly distinguishes the *world* (which exists independently and causally pushes us around) from *truth* (a property solely of human sentences inside evolving vocabularies).',
    primarySourceDisproof:
      'Richard Rorty, Contingency, Irony, and Solidarity (1989), Ch. 1 ("The world is out there, but descriptions of the world are not").',
    quickDiagnosticTest:
      'Does the claim deny physical world-causation (idealism), or deny that the world speaks human sentences to choose one privileged vocabulary (Rorty)?',
    argueToExposeIt:
      'Quote Rorty’s exact first-chapter line: "Truth cannot be out there... The world is out there, but descriptions of the world are not."',
  },
  {
    id: 'trap-kierkegaard-irrationalist',
    trapName: 'The Kierkegaardian Anti-Math Subjectivism Trap',
    subfield: SF.EXISTENTIALISM,
    severity: 'Classic',
    confusedPair: 'Kierkegaard’s "truth is subjectivity" vs. rejecting objective truth in math, history, or science',
    whySmartLearnersFallForIt:
      'Taken out of context, "truth is subjectivity" reads like radical epistemological subjectivism.',
    exactDistinction:
      'Johannes Climacus in Postscript affirms objective truth for mathematics and empirical science while insisting that *essential ethical-religious truth* demands existential inward appropriation rather than detached speculative neutrality.',
    primarySourceDisproof:
      'Kierkegaard, Concluding Unscientific Postscript, Part II, Section II, Ch. 2 ("Subjective Truth, Inwardness").',
    quickDiagnosticTest:
      'Check the domain: mathematical/historical approximation (objective) vs. how an individual stakes her life on an existential paradox (subjective).',
    argueToExposeIt:
      'Remind skeptics of Climacus’s explicit contrast: a Christian reciting correct dogma coldly misses subjective truth, whereas someone holding fast to uncertainty with infinite passion appropriates it existentially.',
  },
  {
    id: 'trap-nietzsche-relativism',
    trapName: 'The Nietzschean Relativist / Proto-Fascist Trap',
    subfield: SF.EXISTENTIALISM,
    severity: 'Lethal',
    confusedPair: 'Nietzsche’s perspectivism & self-overcoming vs. "all interpretations are equally true" or biological racism',
    whySmartLearnersFallForIt:
      'Both "no absolute facts, only interpretations" and Elizabeth Förster-Nietzsche’s forged posthumous distortions invite careless conflations.',
    exactDistinction:
      'In Genealogy III.12, Nietzsche explicitly states the *more* eyes and affects we bring to bear, the *more complete* our objectivity becomes—and he fiercely despised German nationalism and anti-Semitism throughout his published works.',
    primarySourceDisproof:
      'Nietzsche, On the Genealogy of Morality III.12; Beyond Good and Evil §251; Ecce Homo.',
    quickDiagnosticTest:
      'Does perspective mean "anything goes equally" (relativism), or "richer multi-perspectival scrutiny beats the myth of a view from nowhere" (Nietzsche)?',
    argueToExposeIt:
      'Read GM III.12 aloud: Nietzsche isn’t destroying objectivity; he’s rescuing rich, embodied, multi-perspectival objectivity from bloodless ascetic fiction.',
  },
  {
    id: 'trap-heidegger-sartre-humanist',
    trapName: 'The Heidegger-as-Humanist Trap',
    subfield: SF.EXISTENTIALISM,
    severity: 'Lethal',
    confusedPair: 'Heidegger’s fundamental ontology of Dasein vs. Sartrean existential humanism',
    whySmartLearnersFallForIt:
      'Sartre explicitly cited Heidegger’s Being and Time while proclaiming "Existentialism Is a Humanism," and both analyze anxiety, death, and authenticity.',
    exactDistinction:
      'In his 1947 "Letter on Humanism," Heidegger sharply repudiates Sartre’s reversal ("existence precedes essence") as remaining trapped inside Western subjectivist metaphysics—insisting Being and Time asks about the clearing of *Being* (Sein), not human willpower.',
    primarySourceDisproof:
      'Martin Heidegger, "Letter on Humanism" (Brief über den Humanismus, 1947).',
    quickDiagnosticTest:
      'Is human consciousness the sovereign project-creator (Sartre), or is Dasein the finite clearing/shepherd where Being unconceals itself (Heidegger)?',
    argueToExposeIt:
      'Quote Heidegger’s famous rebuttal to Sartre: "Man is not the lord of beings. Man is the shepherd of Being."',
  },
  {
    id: 'trap-camus-existentialist',
    trapName: 'The Camus-Existentialist Collapse Trap',
    subfield: SF.EXISTENTIALISM,
    severity: 'Subtle',
    confusedPair: 'Camus’s Absurdism & Rebel limits vs. Kierkegaardian leap or Sartrean political existentialism',
    whySmartLearnersFallForIt:
      'Textbooks universally group Camus alongside Sartre and Beauvoir in Paris 1940s existentialism.',
    exactDistinction:
      'Camus explicitly denied being an existentialist: in Myth of Sisyphus he brands existential leaps (Kierkegaard, Chestov, Jaspers) "philosophical suicide" for dodging the absurd, and in The Rebel he breaks sharply with Sartre over revolutionary historical messianism.',
    primarySourceDisproof:
      'Camus, The Myth of Sisyphus (1942), "Philosophical Suicide"; The Rebel (1951), Introduction & Part V.',
    quickDiagnosticTest:
      'Does the view escape the absurd via transcendent leap or historical absolute (existential leaps / Sartre’s later Marxism), or maintain lucid revolt and limits (Camus)?',
    argueToExposeIt:
      'Highlight Camus’s 1945 interview: "No, I am not an existentialist"—and trace the exact 1952 public rupture with Sartre over The Rebel.',
  },
  {
    id: 'trap-foucault-no-agency',
    trapName: 'The Foucault Fatalist Trap',
    subfield: SF.STRUCTURALISM_CRITICAL,
    severity: 'Subtle',
    confusedPair: 'Foucault’s constitutive power/knowledge vs. deterministic impossibility of resistance or freedom',
    whySmartLearnersFallForIt:
      'Emphasizing Bentham’s Panopticon and ubiquitous disciplinary norms makes subjects appear helplessly programmed.',
    exactDistinction:
      'Foucault insists in History of Sexuality Vol. 1 ("Where there is power, there is resistance") and late ethics interviews that power exists only over *free* subjects capable of reversal, counter-conduct, and self-fashioning.',
    primarySourceDisproof:
      'Foucault, History of Sexuality Vol. 1 (p. 95); "The Subject and Power" (1982); History of Sexuality Vol. 2–3 (1984).',
    quickDiagnosticTest:
      'Check whether power is depicted as total mechanical coercion (slavery/fatalism) or a relational strategic field always presupposing active resistance.',
    argueToExposeIt:
      'Quote Foucault’s 1982 essay "The Subject and Power": "Slavery is not a power relationship when man is in chains"—power intrinsically requires free agency that can push back.',
  },
  {
    id: 'trap-adorno-irrationalism',
    trapName: 'The Adorno Anti-Reason Irrationalism Trap',
    subfield: SF.STRUCTURALISM_CRITICAL,
    severity: 'Subtle',
    confusedPair: 'Horkheimer & Adorno’s Dialectic of Enlightenment vs. anti-rationalist rejection of science and freedom',
    whySmartLearnersFallForIt:
      'Saying "enlightenment is totalitarian" and "the whole is the false" sounds like reactionary hostility toward reason.',
    exactDistinction:
      'Horkheimer and Adorno write explicitly to *rescue* genuine self-reflective enlightenment by exposing how narrowing reason to purely instrumental calculation flips science and mass media into mythic conformity.',
    primarySourceDisproof:
      'Horkheimer & Adorno, Dialectic of Enlightenment, Preface ("The point is rather that the enlightenment must examine itself...").',
    quickDiagnosticTest:
      'Does the critique urge abandoning reason for instinct (irrationalism), or turning enlightenment’s self-criticism onto instrumental domination (Critical Theory)?',
    argueToExposeIt:
      'Cite the Preface directly: "We have no doubt—and herein lies our petitio principii—that freedom in society is inseparable from enlightenment thinking."',
  },
  {
    id: 'trap-kyoto-nihilism',
    trapName: 'The Zettai Mu = Nihilism Trap',
    subfield: SF.KYOTO_COMPARATIVE,
    severity: 'Lethal',
    confusedPair: 'Kyoto School Absolute Nothingness (Zettai Mu / Śūnyatā) vs. European nihilism or empty void (Sōtai Mu)',
    whySmartLearnersFallForIt:
      'Translating mu as "nothingness" immediately triggers Western associations of bleak ontological negation, Sartrean lack, or existential meaninglessness.',
    exactDistinction:
      'Nishida and Nishitani strictly contrast *relative* nothingness (mere absence opposed to being, or the abyssal field of nihility) with *Absolute Nothingness* (Zettai Mu / Śūnyatā)—the non-substantial open horizon allowing concrete phenomena to exist dynamically in interpenetration.',
    primarySourceDisproof:
      'Nishida, "Basho" (1926); Nishitani, Religion and Nothingness Ch. 3–4 (distinguishing Field of Nihility from Field of Śūnyatā).',
    quickDiagnosticTest:
      'Ask whether "nothingness" stands *against* beings as empty bleakness (nihility/Sōtai Mu), or empties itself so mountains and fires appear truly as themselves (Zettai Mu / Śūnyatā).',
    argueToExposeIt:
      'Show Nishitani’s exact sequence: European nihilism stops at Field 2 (nihility); Kyoto Śūnyatā is the *overcoming* of nihilism in Field 3.',
  },
  {
    id: 'trap-kyoto-monolith',
    trapName: 'The Monolithic Kyoto School / Spinoza Collapse Trap',
    subfield: SF.KYOTO_COMPARATIVE,
    severity: 'Subtle',
    confusedPair: 'Nishida’s intuitive Basho vs. Tanabe’s Metanoetics (and Spinoza’s positive Substance)',
    whySmartLearnersFallForIt:
      'Survey courses often treat Kyoto thinkers as interchangeable Zen commentators or equate Absolute Nothingness with Spinozistic monism.',
    exactDistinction:
      'Tanabe Hajime fiercely attacked Nishida’s Logic of Basho as overly contemplative and founded his own Pure Land tariki Philosophy as Metanoetics ("absolute mediation"), while both reject Spinoza’s positive self-subsisting *Substance* in favor of kenotic Absolute Nothingness.',
    primarySourceDisproof:
      'Tanabe Hajime, Philosophy as Metanoetics (1946) Preface & Ch. 1 (critique of Nishida and self-power metaphysics).',
    quickDiagnosticTest:
      'Does the thinker start from Zen-inflected immediate place/basho (Nishida) or Pure Land penitent self-shattering and historical mediation (Tanabe)—or positive Deus sive Natura substance (Spinoza)?',
    argueToExposeIt:
      'Point out the sharpest family debate in twentieth-century Japanese philosophy: Tanabe broke philosophically with his mentor Nishida precisely over mediation vs. basho intuition.',
  },
];
