import type {
  CoreConcept,
  LexiconEntry,
  SubfieldOverview,
} from '../../../types/philosophy.ts';

export const SF = {
  CLASSICAL: 'Classical & Ancient Technē',
  SUBSTANTIVISM: 'Substantivism & Technological Critique',
  POLITICS: 'Constructivism, Politics & Critical Theory',
  POSTPHENOMENOLOGY: 'Postphenomenology & Mediation Theory',
  FRENCH_TECHNICS: 'French Technics, Individuation & Memory',
  ANT_ONTOLOGY: 'Actor-Network Theory & Artifact Ontology',
  INFRASTRUCTURE: 'Digital Infrastructures & Planetary Scale',
} as const;

export const addedPrimarySources: string[] = [
  'Aristotle, Nicomachean Ethics Book VI & Physics Book II (4th c. BCE)',
  'Plato, Phaedrus (274c–275b) & Protagoras (320c–322d)',
  'Ernst Kapp, Elements of a Philosophy of Technology (1877)',
  'Lewis Mumford, Technics and Civilization (1934) & The Myth of the Machine (1967)',
  'Martin Heidegger, Being and Time (1927) & Discourse on Thinking (1959)',
  'Herbert Marcuse, One-Dimensional Man (1964)',
  'Hans Jonas, The Imperative of Responsibility (1979)',
  'David Collingridge, The Social Control of Technology (1980)',
  'Trevor Pinch & Wiebe Bijker, "The Social Construction of Facts and Artefacts" (1984)',
  'Donna Haraway, "A Cyborg Manifesto" (1985)',
  'Melvin Kranzberg, "Technology and History: \'Kranzberg’s Laws\'" (1986)',
  'Madeleine Akrich, "The De-Scription of Technical Objects" (1992)',
  'Geoffrey Bowker & Susan Leigh Star, Sorting Things Out (1999)',
  'Peter Kroes & Anthonie Meijers, "The Dual Nature of Technical Artefacts" (2006)',
  'Luciano Floridi, The Fourth Revolution: How the Infosphere Is Reshaping Human Reality (2014)',
  'Yuk Hui, The Question Concerning Technology in China (2016)',
];

export const subfields: SubfieldOverview[] = [
  {
    id: 'classical-techne',
    name: SF.CLASSICAL,
    summary:
      'Traces technology’s philosophical prehistory from Aristotelian technē and Platonic pharmakon to Baconian mastery, Kapp’s organ projection, and Ortega y Gasset.',
    coreTension:
      'Does craft merely imitate and complete nature’s latent forms, or does human technical invention invent an artificial second nature that redefines humanity itself?',
    whyOftenOverlooked:
      'Modern courses often start with 1950s critiques of industrial factories, missing the Greek distinction between poiēsis and praxis and 19th-century German Technikphilosophie.',
  },
  {
    id: 'substantivism-critique',
    name: SF.SUBSTANTIVISM,
    summary:
      'Examines macro-critiques portraying modern technology as an ontological horizon or autonomous efficiency system (Heidegger, Ellul, Mumford, Marcuse, Jonas).',
    coreTension:
      'Can humanity steer technological development using external moral values, or does modern technological rationality predetermine what counts as rational and real?',
    whyOftenOverlooked:
      'Critics routinely caricature substantivism as anti-gadget Luddism rather than analyzing its structural account of instrumental reason, time-binding, and ethical foresight.',
  },
  {
    id: 'constructivism-politics',
    name: SF.POLITICS,
    summary:
      'Shows how social groups, power asymmetries, and political struggles co-shape artifact design and infrastructural norms (Winner, SCOT, Hughes, Feenberg, Haraway, Collingridge).',
    coreTension:
      'When artifacts materialize social power, how can democratic publics intervene before technical momentum locks designs into place?',
    whyOftenOverlooked:
      'Engineering curricula treat design choices as neutral optimizations, hiding interpretive flexibility and the historical controversies behind stabilized standards.',
  },
  {
    id: 'postphenomenology-mediation',
    name: SF.POSTPHENOMENOLOGY,
    summary:
      'Studies concrete human-technology-world relations, perceptual amplification/reduction, focal practices, and moral mediation (Ihde, Verbeek, Borgmann, Rosenberger, Vallor).',
    coreTension:
      'If tools actively co-shape human perception and moral choices, how do designers avoid both moral paternalism and unreflective technical deskilling?',
    whyOftenOverlooked:
      'Analytic ethics focuses on abstract decision principles while neglecting how physical ergonomics, interfaces, and ambient hardware silently sculpt attention and character.',
  },
  {
    id: 'french-technics-memory',
    name: SF.FRENCH_TECHNICS,
    summary:
      'Develops non-hylomorphic ontologies of technical individuation, exteriorized memory, and plural cosmotechnics (Simondon, Leroi-Gourhan, Stiegler, Yuk Hui).',
    coreTension:
      'How can technical culture harmonize human psychic individuation with exteriorized technical evolution when industrial algorithms capture attention and short-circuit memory?',
    whyOftenOverlooked:
      'Dense continental vocabulary—transduction, concretization, tertiary retention, cosmotechnics—is frequently bypassed in favor of simplified Anglo-American policy debates.',
  },
  {
    id: 'ant-artifact-ontology',
    name: SF.ANT_ONTOLOGY,
    summary:
      'Bridges Latourian Actor-Network scripts and analytic engineering philosophy’s dual-nature ontology, proper functions, malfunction normativity, and use-plans.',
    coreTension:
      'How do inert physical materials acquire normative technical functions, action scripts, and evaluative standards of working properly vs. malfunctioning?',
    whyOftenOverlooked:
      'Continental STS and analytic metaphysics rarely talk to each other, leaving the bridge between physical structure, designer intention, and sociological delegation fragmented.',
  },
  {
    id: 'infrastructure-planetary',
    name: SF.INFRASTRUCTURE,
    summary:
      'Investigates invisible classification infrastructures, digital re-ontologization, surveillance platforms, Jevons rebound effects, and planetary material extractivism.',
    coreTension:
      'How do seamless "frictionless" digital and ecological systems conceal massive physical labor, energy extraction, and normative sorting behind seemingly neutral automation?',
    whyOftenOverlooked:
      'Cloud metaphors and invisible background systems encourage users to forget the mines, cables, water cooling, and classification categories sustaining modern computing.',
  },
];

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Technē (τέχνη)',
    transliteration: 'tekhnē (productive reasoned know-how)',
    tradition: 'Classical Greek Philosophy',
    meaning:
      'A reasoned state of capacity to make (poiēsis) governed by true logos regarding contingent things whose origin lies in the maker rather than in the product itself.',
    source: 'Aristotle, Nicomachean Ethics VI.4 (1140a1–23)',
    contrastTerm: 'Phronēsis (practical wisdom in action / praxis)',
    teachingCue:
      'Remember: technē aims at a separate external product (a ship or house), whereas phronēsis aims at living well in the act itself.',
  },
  {
    term: 'Poiēsis (ποίησις)',
    transliteration: 'poiēsis (bringing-forth / making)',
    tradition: 'Aristotelian & Heideggerian Ontology',
    meaning:
      'A cooperative bringing-forth into presence (whether natural blossoming or artistic/craft production) that lets beings emerge from concealment without violent extraction.',
    source: 'Martin Heidegger, "The Question Concerning Technology" (1954)',
    contrastTerm: 'Herausfordern (challenging-forth under Gestell)',
    teachingCue:
      'Contrast the potter coaxing clay or windmill turning with wind (poiēsis) against strip-mining or hydroelectric damming (challenging-forth).',
  },
  {
    term: 'Physis (φύσις)',
    transliteration: 'phusis (nature as self-emerging origin)',
    tradition: 'Ancient Greek Physics',
    meaning:
      'Entities possessing an internal principle of motion and rest (growth, self-organization), as distinct from artifacts whose principle of assembly comes externally.',
    source: 'Aristotle, Physics II.1 (192b8–33)',
    contrastTerm: 'Technē / Artifact (externally imposed form)',
    teachingCue:
      'Aristotle’s famous bed test: bury a wooden bed and if anything sprouts, it is wood (physis), never another bed (technē).',
  },
  {
    term: 'Zuhandenheit (Ready-to-Hand)',
    transliteration: 'Zuhandenheit vs. Vorhandenheit',
    tradition: 'Heideggerian Phenomenology',
    meaning:
      'The primordial mode in which equipment (Zeug) withdraws from explicit thematic inspection during smooth, absorbed practical use—revealing itself explicitly only upon breakdown.',
    source: 'Martin Heidegger, Being and Time (1927), §§15–16',
    contrastTerm: 'Vorhandenheit (present-at-hand theoretical staring)',
    teachingCue:
      'Ask students when they first notice a hammer or keyboard: not while typing fluently, only when the spacebar jams.',
  },
  {
    term: 'Gelassenheit (Releasement)',
    transliteration: 'Gelassenheit zu den Dingen (releasement toward things)',
    tradition: 'Late Heideggerian Philosophy',
    meaning:
      'A meditative composure toward technical artifacts—simultaneously saying "yes" to their practical use and "no" to their claim to dictate the sole meaning of reality.',
    source: 'Martin Heidegger, Discourse on Thinking (1959)',
    contrastTerm: 'Calculative thinking / technological enslavement',
    teachingCue:
      'Summarize Gelassenheit in four words: "Use freely; withhold devotion."',
  },
  {
    term: 'Organprojektion (Organ Projection)',
    transliteration: 'Organprojektion',
    tradition: '19th-Century German Philosophy of Technology',
    meaning:
      'Ernst Kapp’s thesis that human tools are unconscious material projections of anatomical organs—hammer from fist, optical lens from eye, telegraph network from nervous system.',
    source: 'Ernst Kapp, Elements of a Philosophy of Technology (1877)',
    contrastTerm: 'Autonomous technical individuation (Simondon)',
    teachingCue:
      'Bridge anatomy to engineering: tools externalize organs first unconsciously, then reveal our own bodily structure back to self-knowledge.',
  },
  {
    term: 'Megamachine',
    tradition: 'American Cultural History of Technics',
    meaning:
      'Lewis Mumford’s term for vast hierarchical socio-technical complexes—from ancient pyramid-building bureaucracies to nuclear-industrial states—that mobilize human beings as standardized mechanical parts.',
    source: 'Lewis Mumford, The Myth of the Machine (1967/1970)',
    contrastTerm: 'Democratic polytechnics (biotechnics)',
    teachingCue:
      'Remind learners the first megamachine was built out of disciplined human bodies and paperwork long before steam engines existed.',
  },
  {
    term: 'Device Paradigm',
    tradition: 'Phenomenological Cultural Critique',
    meaning:
      'Albert Borgmann’s pattern wherein modern devices split an effortless, disposable foreground "commodity" (warmth, music, fast food) from hidden, complex background machinery.',
    source: 'Albert Borgmann, Technology and the Character of Contemporary Life (1984)',
    contrastTerm: 'Focal thing (e.g., wood-burning hearth or violin)',
    teachingCue:
      'Compare flipping a wall thermostat (device) with chopping wood, tending a hearth, and gathering family around it (focal thing).',
  },
  {
    term: 'Focal Practice',
    tradition: 'Phenomenological Cultural Critique',
    meaning:
      'A disciplined, bodily, communal engagement centered on a focal thing (running trails, cooking from scratch, ensemble music) that resists the passive consumption of the device paradigm.',
    source: 'Albert Borgmann, Technology and the Character of Contemporary Life (1984)',
    contrastTerm: 'Frictionless commodity consumption',
    teachingCue:
      'Clarify that Borgmann endorses using medical/industrial devices in the background so humans have space for focal practices, not primitivism.',
  },
  {
    term: 'Technical Code',
    tradition: 'Critical Theory of Technology',
    meaning:
      'A background rule or design norm (such as factory assembly-line pacing or accessible curb cuts) that translates hegemonic social values directly into seemingly neutral engineering specifications.',
    source: 'Andrew Feenberg, Questioning Technology (1999)',
    contrastTerm: 'Value-free physical necessity',
    teachingCue:
      'Point out how "one-size-fits-all" staircase entrances encoded able-bodied bias into concrete until disability activists rewrote building codes.',
  },
  {
    term: 'Subversive Rationalization',
    tradition: 'Critical Theory of Technology',
    meaning:
      'Democratic struggle from below—hacking, participatory design, regulatory reform, or user reappropriation—that redirects technical rationality toward egalitarian human values without sacrificing technical coherence.',
    source: 'Andrew Feenberg, Alternative Modernity (1995) & Transforming Technology (2002)',
    contrastTerm: 'Technocratic top-down rationalization',
    teachingCue:
      'Cite French Minitel users turning a state-built information terminal into an unscripted peer-to-peer chat network.',
  },
  {
    term: 'Interpretive Flexibility',
    tradition: 'Social Construction of Technology (SCOT)',
    meaning:
      'The principle that an early artifact has no single inevitable form or meaning; distinct social groups interpret its successes, problems, and proper designs differently prior to stabilization.',
    source: 'Trevor Pinch & Wiebe Bijker, Social Studies of Science (1984)',
    contrastTerm: 'Linear technological determinism',
    teachingCue:
      'Use the 1880s bicycle: young athletic men wanted high-wheeler speed, whereas women and older riders defined small air-tired frames as "working."',
  },
  {
    term: 'Reverse Adaptation',
    tradition: 'Political Philosophy of Technology',
    meaning:
      'The paradoxical inversion in which human ends, social institutions, and habits reshape themselves to fit the operational demands of large technical systems rather than vice versa.',
    source: 'Langdon Winner, Autonomous Technology (1977)',
    contrastTerm: 'Instrumental means-to-ends control',
    teachingCue:
      'Ask why urban schedules, schools, and hospital workflows bend around highway timetables or EHR software interfaces.',
  },
  {
    term: 'Script & Delegation',
    tradition: 'Actor-Network Theory (ANT)',
    meaning:
      'The embedding of behavioral expectations ("scripts") into non-human artifacts by delegating human moral duties or policing to physical materials like speed bumps or seatbelt buzzers.',
    source: 'Madeleine Akrich (1992); Bruno Latour, "Where Are the Missing Masses?" (1992)',
    contrastTerm: 'Purely linguistic law or moral exhortation',
    teachingCue:
      'Concrete speed bumps replace standing police officers: engineers translate "slow down near schools" into shock-absorber pain.',
  },
  {
    term: 'Black-Boxing',
    tradition: 'Science and Technology Studies (STS) / ANT',
    meaning:
      'The process whereby a complex, contested sociotechnical network achieves stability and becomes treated as an opaque, reliable input-output unit whose internal controversies are forgotten.',
    source: 'Bruno Latour, Science in Action (1987)',
    contrastTerm: 'Infrastructural inversion / opening controversies',
    teachingCue:
      'We treat GPS or smartphone chips as single black boxes until a satellite outage or supply-chain bottleneck cracks the lid open.',
  },
  {
    term: 'Hylomorphism',
    transliteration: 'hylē (matter) + morphē (form)',
    tradition: 'Metaphysics & French Philosophy of Technics',
    meaning:
      'The classical doctrine—critiqued by Simondon—that artifacts arise when a commanding mind imposes an external abstract form onto wholly passive, inert raw matter.',
    source: 'Gilbert Simondon, On the Mode of Existence of Technical Objects (1958)',
    contrastTerm: 'Allagmatic transduction & concretization',
    teachingCue:
      'Show Simondon’s brickmaker: wet clay already holds micro-structural plasticity and drying tensions that co-guide the mold.',
  },
  {
    term: 'Associated Milieu',
    transliteration: 'milieu associé',
    tradition: 'French Philosophy of Technics',
    meaning:
      'The recurrent environmental nexus—air, river current, magnetic field—that a concrete technical object actively integrates into its own internal functioning so that external conditions sustain rather than disrupt it.',
    source: 'Gilbert Simondon, On the Mode of Existence of Technical Objects (1958)',
    contrastTerm: 'Abstract isolation from environmental forces',
    teachingCue:
      'In the Guimbal turbine, surrounding river water cools the submerged generator while simultaneously driving its blades.',
  },
  {
    term: 'Pharmakon (φάρμακον)',
    transliteration: 'pharmakon (simultaneously poison, remedy, and scapegoat)',
    tradition: 'Platonic & Stieglerian Technics',
    meaning:
      'Plato’s ambivalent characterization of writing—revived by Derrida and Stiegler for all technics—as an external aid that both heals human fragility and poisons living memory or autonomous attention.',
    source: 'Plato, Phaedrus 274e–275b; Bernard Stiegler, What Makes Life Worth Living (2013)',
    contrastTerm: 'Purely toxic hazard or purely harmless cure',
    teachingCue:
      'Never ask whether smartphones or AI are "good or bad"; ask how to cultivate therapeutic practices inside an ambivalent pharmakon.',
  },
  {
    term: 'Tertiary Retention',
    tradition: 'Stieglerian Phenomenology of Technics',
    meaning:
      'Materially exteriorized collective memory (flint tools, books, film, digital databases) that pre-shapes both primary perception and secondary psychological recall.',
    source: 'Bernard Stiegler, Technics and Time, 3 (2001)',
    contrastTerm: 'Husserlian primary and secondary retention',
    teachingCue:
      'Why do two people watching the same movie notice different things? Previous recorded media (tertiary retentions) pre-tuned their perceptual filters.',
  },
  {
    term: 'Cosmotechnics',
    transliteration: 'yǔzhòu jìshù (宇宙技術)',
    tradition: 'Comparative Philosophy of Technology',
    meaning:
      'Yuk Hui’s proposal that technical activities across cultures unite cosmic order and moral order differently—refusing the assumption of one universal Western trajectory of "Technology."',
    source: 'Yuk Hui, The Question Concerning Technology in China (2016)',
    contrastTerm: 'Monocultural technological universalism',
    teachingCue:
      'Contrast Daoist-Confucian resonance between Qi and Dao in Chinese craft traditions against modern Western mastery over nature.',
  },
  {
    term: 'Infosphere & Onlife',
    tradition: 'Philosophy of Information',
    meaning:
      'Luciano Floridi’s terms for the total informational environment constituted by agents, artifacts, and data flows, wherein human experience increasingly blurs offline and online existence ("onlife").',
    source: 'Luciano Floridi, The Fourth Revolution (2014)',
    contrastTerm: 'Dualistic "cyberspace vs. real world" boundary',
    teachingCue:
      'Asking "are you online or offline right now?" makes no sense when ambient wearables, smart grids, and banking run continuously in the background.',
  },
  {
    term: 'Dual Nature of Artifacts',
    tradition: 'Analytic Philosophy of Technology (Delft School)',
    meaning:
      'The ontological thesis that every technical artifact combines a physical-structural nature governed by natural laws with an intentional-functional nature grounded in human use-plans and beliefs.',
    source: 'Peter Kroes & Anthonie Meijers, Studies in History and Philosophy of Science (2006)',
    contrastTerm: 'Purely physicalist or purely social-nominalist reduction',
    teachingCue:
      'Physics explains how a steel latch bends, yet only human intentions explain why a bent latch counts as "broken."',
  },
];

export const addedConcepts: CoreConcept[] = [
  // Subfield 1: Classical & Ancient Technē (5 concepts)
  {
    id: 'tech-aristotle-techne',
    name: 'Aristotle’s Technē vs. Physis & Epistēmē',
    tier: 'Basic',
    subfield: SF.CLASSICAL,
    definition:
      'Aristotle distinguishes technē (productive reasoned craft making external artifacts) from physis (self-moving natural organisms), epistēmē (demonstrative knowledge of necessary truths), and phronēsis (ethical deliberation in action).',
    intuitiveAnalogy:
      'An acorn grows into an oak tree on its own internal schedule (physis); lumber becomes a table only through a carpenter’s external blueprint and hands (technē).',
    mechanism:
      'In Nicomachean Ethics VI and Physics II, technē either imitates nature or brings to completion what nature leaves unfinished—yet remains subordinate to political phronēsis because craft knows how to build ships or cure bodies, not whether a voyage or life-extension serves eudaimonia.',
    nuanceAndEdgeCases:
      'Medicine sits on an intriguing borderline for Aristotle: a doctor healing herself accidentally mirrors natural self-restoration, yet medical craft remains an external productive logos rather than intrinsic biological form.',
    argueAndTeachPlaybook:
      'In debates against pure technocracy, cite Aristotle’s subordination of technē to phronēsis: engineering competence tells us how to optimize an engine or algorithm, never what end makes a city worth living in.',
    linkedConceptIds: ['tech-gestell', 'tech-plato-pharmakon', 'tech-vallor-virtues'],
    linkedSuiteIds: ['ethics', 'western-philosophy'],
    primarySource: 'Aristotle, Nicomachean Ethics VI.4–5 & Physics II.1, II.8',
    recallAnchor:
      'Physis grows from within; technē makes from without; phronēsis governs both for the human good.',
  },
  {
    id: 'tech-plato-pharmakon',
    name: 'Plato’s Writing Pharmakon & Epimethean Lack',
    tier: 'Intermediate',
    subfield: SF.CLASSICAL,
    definition:
      'Plato’s Phaedrus introduces writing as an ambiguous pharmakon (remedy-and-poison) that strengthens external reminders while weakening internal living memory, while Protagoras traces human technē to Epimetheus’s oversight leaving humans naked and unequipped.',
    intuitiveAnalogy:
      'GPS turn-by-turn voice prompts reliably save drivers from getting lost in unfamiliar cities while silently atrophying their innate mental map of neighborhoods.',
    mechanism:
      'In Phaedrus 274e–275b, King Thamus rejects Theuth’s boast that letters cure forgetfulness: external marks produce hypomnēsis (dead mechanical reminding) rather than anamnēsis (living dialectical understanding capable of answering questions). Meanwhile Protagoras frames stolen fire and craft as existential compensation for biological vulnerability.',
    nuanceAndEdgeCases:
      'Derrida’s "Plato’s Pharmacy" and Stiegler’s Technics and Time show Plato himself relies on written dialogues to preserve Socrates’s anti-writing critique—proving philosophy cannot step outside technical pharmaka.',
    argueAndTeachPlaybook:
      'Use Thamus vs. Theuth whenever evaluating generative AI tutoring or note-taking apps: ask whether a tool strengthens internal dialectical capacity or substitutes fluent external retrieval for understanding.',
    linkedConceptIds: ['tech-aristotle-techne', 'tech-stiegler-epiphylogenesis'],
    linkedSuiteIds: ['western-philosophy', 'epistemology'],
    primarySource: 'Plato, Phaedrus (274c–275b) & Protagoras (320c–322d)',
    recallAnchor:
      'Thamus’s verdict: external memory devices deliver reminders (hypomnēsis), not living wisdom (anamnēsis).',
  },
  {
    id: 'tech-bacon-dominion',
    name: 'Baconian Mastery & Cartesian Instrumentality',
    tier: 'Basic',
    subfield: SF.CLASSICAL,
    definition:
      'Early modern philosophers Francis Bacon and René Descartes broke from Aristotelian contemplation by uniting empirical science with mechanical arts to conquer natural scarcity and make humanity "masters and possessors of nature."',
    intuitiveAnalogy:
      'Medieval scholarship sat on a balcony admiring nature’s architecture; Bacon and Descartes handed humanity a surveyor’s toolkit and commanded it to remodel the house.',
    mechanism:
      'Bacon’s Novum Organum collapses the ancient hierarchy between theoretical epistēmē and manual technē ("human knowledge and human power meet in one"), arguing we command nature only by obeying its causal laws—setting the stage for industrial technoscience.',
    nuanceAndEdgeCases:
      'Critics like Horkheimer, Adorno, and Jonas argue Bacon’s "obey to command" ideal quietly normalized ecological domination once industrial extraction outran ancient moral restraints.',
    argueAndTeachPlaybook:
      'Pair Bacon’s New Atlantis ("enlarging the bounds of human empire") with Heidegger’s Gestell to show how the modern scientific revolution already prepared the world to appear as manipulable resource.',
    linkedConceptIds: ['tech-gestell', 'tech-jonas-responsibility', 'tech-aristotle-techne'],
    linkedSuiteIds: ['philosophy-of-science', 'western-philosophy'],
    primarySource: 'Francis Bacon, Novum Organum (1620); René Descartes, Discourse on Method VI (1637)',
    recallAnchor:
      'Bacon & Descartes fused knowing with making: science shifts from admiring nature to commanding it.',
  },
  {
    id: 'tech-kapp-projection',
    name: 'Ernst Kapp’s Organ Projection',
    tier: 'Basic',
    subfield: SF.CLASSICAL,
    definition:
      'Ernst Kapp coined "philosophy of technology" (Philosophie der Technik) in 1877 around Organprojektion: humans unconsciously project anatomical structures and physiological dynamics outward into mechanical artifacts.',
    intuitiveAnalogy:
      'A cupped hand turns into a bowl, a swinging forearm and fist become a hammer, and camera lenses recreate the cornea, iris, and retina outside the skull.',
    mechanism:
      'Kapp argues projection works reflexively: first humans blindly externalize organs into simple tools, and later studying advanced artifacts (like steam-engine valves or telegraph cables) helps anatomy and physiology understand the heart and nervous system.',
    nuanceAndEdgeCases:
      'While organ projection neatly fits early hand tools and optical lenses, modern quantum semiconductors, nuclear reactors, and transformer attention matrices exceed direct anatomical mimicry—prompting Simondon and Mumford to seek non-anatomical principles.',
    argueAndTeachPlaybook:
      'Contrast Kapp’s inward-outward biological projection with Simondon’s concretization: hammers look like fists, yet jet turbines and microchips obey autonomous physical-technical synergies rather than anatomy.',
    linkedConceptIds: ['tech-simondon', 'tech-leroi-gourhan', 'tech-ihde-relations'],
    linkedSuiteIds: ['philosophy-of-science', 'cognitive-science'],
    primarySource: 'Ernst Kapp, Grundlinien einer Philosophie der Technik (1877)',
    recallAnchor:
      'Tools mirror organs outward; machines then mirror science back onto the body.',
  },
  {
    id: 'tech-ortega-superfluous',
    name: 'Ortega y Gasset: Technics as Self-Invention',
    tier: 'Intermediate',
    subfield: SF.CLASSICAL,
    definition:
      'José Ortega y Gasset argues that technology is not merely biological survival adaptation—many animals survive without tools—but humanity’s effort to create the "superfluous" conditions for realizing an imaginative life-project.',
    intuitiveAnalogy:
      'A wolf adapts to winter by growing thicker fur; a human builds fireplaces, glass windows, and espresso bars to invent a way of dwelling that nature never pre-scripted.',
    mechanism:
      'In Meditación de la técnica (1939), Ortega traces three historical stages: technics of chance (prehistory), technics of the craftsman (guild skill), and technics of the technician (scientific engineering)—warning that modern humans risk enjoying effortless abundance while forgetting the imaginative effort that justifies technical means.',
    nuanceAndEdgeCases:
      'Unlike Heidegger’s passive destining, Ortega treats humans as fundamentally "ontological centaurs" who must invent their own existential program—making crisis in modernity a crisis of impoverished human desires, not machinery itself.',
    argueAndTeachPlaybook:
      'Deploy Ortega against purely utilitarian survival narratives of innovation: ask an audience why humans invented music instruments and cathedral stained glass long before efficient agriculture.',
    linkedConceptIds: ['tech-aristotle-techne', 'tech-borgmann-device', 'tech-kapp-projection'],
    linkedSuiteIds: ['philosophical-schools', 'phenomenology'],
    primarySource: 'José Ortega y Gasset, Meditación de la técnica (1939)',
    recallAnchor:
      'For Ortega, humanity begins not when we secure bare survival, but when technics invents the superfluous.',
  },

  // Subfield 2: Substantivism & Technological Critique (6 concepts)
  {
    id: 'tech-heidegger-zuhanden',
    name: 'Heidegger’s Tool Analysis & Breakdowns',
    tier: 'Basic',
    subfield: SF.SUBSTANTIVISM,
    definition:
      'In Being and Time, Heidegger shows that tools are encountered primarily as ready-to-hand (Zuhanden) inside a relational referential whole, appearing as isolated present-at-hand (Vorhanden) objects only when broken or missing.',
    intuitiveAnalogy:
      'A cyclist gliding downhill treats pedals, chain, and asphalt as transparent extensions of motion until a snapped chain suddenly reduces the bike to an awkward lump of metal.',
    mechanism:
      'Heidegger identifies three breakdown modes—conspicuousness (broken tool), obtrusiveness (missing part), and obstinacy (unyielding obstacle)—that interrupt absorbed coping (Umsicht) and disclose the latent background world of practical references (for-the-sake-of-which).',
    nuanceAndEdgeCases:
      'Early Being and Time (1927) analyzes craft workshops neutrally through equipmental readiness, whereas late Heidegger (1954) argues modern industrial Gestell collapses distinct equipmental worlds into uniform, replaceable Bestand.',
    argueAndTeachPlaybook:
      'Always link Being and Time §15 to Don Ihde’s embodiment relation: postphenomenology directly inherits Zuhandenheit’s insight that functional technology disappears from conscious focus.',
    linkedConceptIds: ['tech-gestell', 'tech-ihde-relations', 'tech-heidegger-gelassenheit'],
    linkedSuiteIds: ['phenomenology', 'cognitive-science'],
    primarySource: 'Martin Heidegger, Being and Time (1927), §§15–16',
    recallAnchor:
      'Smooth use = ready-to-hand withdrawal; breakdown = conspicuous, obtrusive, or obstinate exposure of the world.',
  },
  {
    id: 'tech-heidegger-gelassenheit',
    name: 'Saving Power & Gelassenheit (Releasement)',
    tier: 'Intermediate',
    subfield: SF.SUBSTANTIVISM,
    definition:
      'Heidegger rejects both technophilic surrender and nostalgic machine-smashing, urging Gelassenheit ("releasement toward things"): using technical devices when needed while maintaining inner detachment from their totalizing claim.',
    intuitiveAnalogy:
      'Using a smartphone strictly as a quiet pocket calendar rather than letting push-notifications colonize every silent minute of conversation or daydreaming.',
    mechanism:
      'Because Gestell is still a historical sending of Being (not a human error), recognizing Enframing as a contingent mode of revealing rather than absolute truth sparks Hölderlin’s "saving power"—opening space for meditative thinking (besinnliches Denken) alongside calculative planning.',
    nuanceAndEdgeCases:
      'Feenberg and critical theorists object that Gelassenheit remains politically toothless—counseling private spiritual poise while leaving unjust industrial and algorithmic structures intact.',
    argueAndTeachPlaybook:
      'When someone labels Heidegger a neo-Luddite, quote Discourse on Thinking verbatim: "It would be foolish to attack technology blindly... We can say both yes and no to technical devices."',
    linkedConceptIds: ['tech-gestell', 'tech-heidegger-zuhanden', 'tech-feenberg-rationalization'],
    linkedSuiteIds: ['phenomenology', 'philosophical-schools'],
    primarySource: 'Martin Heidegger, "The Question Concerning Technology" (1954) & Discourse on Thinking (1959)',
    recallAnchor:
      'Gelassenheit = simultaneous Yes (practical utility) and No (refusal to let efficiency define all reality).',
  },
  {
    id: 'tech-mumford-megamachine',
    name: 'Mumford’s Megamachine & Polytechnics',
    tier: 'Intermediate',
    subfield: SF.SUBSTANTIVISM,
    definition:
      'Lewis Mumford contrasts life-sustaining "democratic polytechnics" (diverse, human-scaled arts) against authoritarian "monotechnics" culminating in the Megamachine—where bureaucratic states organize humans themselves into standardized cogs.',
    intuitiveAnalogy:
      'A local artisan guild shares craft judgment across neighbors (polytechnics), whereas a 100,000-worker ancient pyramid workforce or hyper-surveilled warehouse runs humans as human gears (megamachine).',
    mechanism:
      'In Technics and Civilization (1934), Mumford argues the mechanical clock—not the steam engine—was the foundational machine of capitalism because it dissociated time from biological rhythms into abstract, measurable units; in Myth of the Machine (1967), he traces megamachines back to Bronze Age divine kingship.',
    nuanceAndEdgeCases:
      'Mumford distinguishes three Western technological waves—eotechnic (wind/water/wood), paleotechnic (coal/iron/steam), and neotechnic (electricity/alloys)—warning that paleotechnic power ethics often corrupt neotechnic inventions.',
    argueAndTeachPlaybook:
      'Start seminars with Mumford’s clock thesis: ask how standardizing minutes created synchronized factory labor centuries before microprocessors existed.',
    linkedConceptIds: ['tech-ellul', 'tech-winner-politics', 'tech-ellul-characteristics'],
    linkedSuiteIds: ['social-philosophy', 'political-philosophy'],
    primarySource: 'Lewis Mumford, Technics and Civilization (1934) & The Myth of the Machine (1967)',
    recallAnchor:
      'The clock preceded the steam engine; social organization can form a Megamachine without silicon or steel.',
  },
  {
    id: 'tech-ellul-characteristics',
    name: 'Ellul’s Five Marks of Autonomous Technique',
    tier: 'Intermediate',
    subfield: SF.SUBSTANTIVISM,
    definition:
      'Jacques Ellul argues modern Technique differs qualitatively from all pre-modern crafts through five structural traits: automatism of technical choice, self-augmentation, monism, universalism, and autonomy.',
    intuitiveAnalogy:
      'Once an algorithmic ad-auction outcompetes human editors, every newsroom must adopt automated analytics simply to survive—not because any editor loves analytics.',
    mechanism:
      'Automatism means "the one best efficient method" eliminates ethical deliberation; self-augmentation means solving technical side-effects always demands newer techniques; monism fuses "good" and "bad" uses into one indivisible complex; autonomy places Technique outside moral, religious, or political veto.',
    nuanceAndEdgeCases:
      'Ellul does not deny human engineers write code or sign budgets; his claim is sociological: modern humans internalize efficiency so deeply that political debates argue over *which* technique optimizes GDP rather than questioning efficiency itself.',
    argueAndTeachPlaybook:
      'Test any student claim that "tech is just a neutral hammer" against Ellul’s monism: nuclear power plants require police, centralized grids, and waste bureaucracies as one bundled package.',
    linkedConceptIds: ['tech-ellul', 'tech-mumford-megamachine', 'tech-winner-somnambulism'],
    linkedSuiteIds: ['social-philosophy', 'political-philosophy'],
    primarySource: 'Jacques Ellul, The Technological Society (1954), Ch. 2',
    recallAnchor:
      'Ellul’s 5 traits: Automatism, Self-Augmentation, Monism, Universalism, Autonomy.',
  },
  {
    id: 'tech-marcuse-rationality',
    name: 'Marcuse’s One-Dimensional Technological Rationality',
    tier: 'Advanced',
    subfield: SF.SUBSTANTIVISM,
    definition:
      'Frankfurt School theorist Herbert Marcuse argues that advanced industrial society converts political domination into seemingly objective "technological rationality," pacifying critique via consumer abundance and "repressive desublimation."',
    intuitiveAnalogy:
      'A slick productivity app convinces overworked employees that burnout is an individual time-management bug solvable by better calendar dashboards rather than unfair labor hours.',
    mechanism:
      'In One-Dimensional Man (1964), scientific-technical administration absorbs radical opposition by delivering real material comforts while restricting reason to operational means ("how to run the system smoothly"), rendering systemic alternatives literally unthinkable ("one-dimensional thought").',
    nuanceAndEdgeCases:
      'Unlike Heidegger and Ellul, Marcuse insists technology itself is historically malleable: under a liberated socialist aesthetics, science and machinery could be reconstructed to serve pacification of existence rather than domination—a bridge directly seized by Andrew Feenberg.',
    argueAndTeachPlaybook:
      'Use Marcuse as the crucial hinge between Heidegger/Ellul pessimism and Feenberg’s democratic constructivism: domination hides inside engineering efficiency, yet alternative technical designs remain possible.',
    linkedConceptIds: ['tech-feenberg', 'tech-ellul', 'tech-feenberg-rationalization'],
    linkedSuiteIds: ['social-philosophy', 'recent-philosophy'],
    primarySource: 'Herbert Marcuse, One-Dimensional Man (1964)',
    recallAnchor:
      'Marcuse: technical rationality disguises political domination as neutral comfort—yet can be redesigned.',
  },
  {
    id: 'tech-jonas-responsibility',
    name: 'Hans Jonas’s Imperative of Responsibility',
    tier: 'Advanced',
    subfield: SF.SUBSTANTIVISM,
    definition:
      'Hans Jonas argues that planetary-scale technologies—nuclear weapons, genetic engineering, biosphere disruption—shatter classical ethics focused on immediate neighbors, demanding an asymmetry-aware "heuristics of fear" to preserve future human existence.',
    intuitiveAnalogy:
      'You cannot treat betting the entire planetary ecosystem on an unproven technology like rolling dice at a casual weekend card table; irreversible existential stakes require asymmetric caution.',
    mechanism:
      'In The Imperative of Responsibility (1979), Jonas formulates a new categorical imperative: "Act so that the effects of your action are compatible with the permanence of genuine human life." Because predictive power lags behind technical potency, worst-case scenarios deserve extra epistemic and moral weight over utopian promises.',
    nuanceAndEdgeCases:
      'Techno-optimists accuse Jonas’s heuristics of fear of paralyzing life-saving innovation (e.g., biotechnology or clean geoengineering); Jonas responds that caution targets *irreversible apocalyptic gambles*, not incremental medical or social improvements.',
    argueAndTeachPlaybook:
      'Connect Jonas (1979) directly to contemporary AI existential-risk governance and precautionary environmental law: irreversible planetary power requires non-reciprocal duties to unborn generations.',
    linkedConceptIds: ['tech-collingridge-dilemma', 'tech-bacon-dominion', 'tech-jevons-extractivism'],
    linkedSuiteIds: ['ethics', 'applied-philosophy'],
    primarySource: 'Hans Jonas, The Imperative of Responsibility (1979)',
    recallAnchor:
      'When power outruns foresight on planetary scales, ethics requires a heuristics of fear to safeguard future humanity.',
  },

  // Subfield 3: Constructivism, Politics & Critical Theory (7 concepts)
  {
    id: 'tech-scot-flexibility',
    name: 'SCOT: Interpretive Flexibility & Closure',
    tier: 'Basic',
    subfield: SF.POLITICS,
    definition:
      'Social Construction of Technology (Pinch & Bijker) demonstrates that early technologies possess interpretive flexibility—multiple conflicting meanings and design trajectories across relevant social groups—until social negotiations produce closure and stabilization.',
    intuitiveAnalogy:
      'Before smartphones settled on rectangular glass slabs, early mobile handsets fractured across tiny fashion flip-phones, stylus PDAs, and thumb-keyboard Blackberries tailored to warring user groups.',
    mechanism:
      'SCOT uses a symmetrical method explaining both technical "successes" and "failures" via social dynamics rather than retrospective triumphalism: the ordinary high-wheeler bicycle succeeded for daring male racers while failing for women and elderly commuters until pneumatic tires and safety frames forged rhetorical closure.',
    nuanceAndEdgeCases:
      'Langdon Winner criticized SCOT in "Upon Opening the Black Box and Finding It Empty" (1993) for ignoring structural power imbalances: marginalized or excluded groups often lack a seat among "relevant social groups" shaping technical closure.',
    argueAndTeachPlaybook:
      'Pair Pinch & Bijker’s 1884 bicycle study with Winner’s 1993 critique to show both why technological determinism fails AND why pluralistic group-talk without power analysis falls short.',
    linkedConceptIds: ['tech-winner-politics', 'tech-hughes-momentum', 'tech-joerges-controversy'],
    linkedSuiteIds: ['philosophy-of-science', 'social-philosophy'],
    primarySource: 'Trevor Pinch & Wiebe Bijker, Social Studies of Science 14(3) (1984)',
    recallAnchor:
      'SCOT triad: Relevant Social Groups -> Interpretive Flexibility -> Rhetorical/Redefinition Closure.',
  },
  {
    id: 'tech-hughes-momentum',
    name: 'Thomas Hughes’s Technological Momentum',
    tier: 'Intermediate',
    subfield: SF.POLITICS,
    definition:
      'Historian Thomas Hughes proposes "technological momentum" as a middle path between naive social constructivism and rigid determinism: young technologies are pliable to social shaping, whereas mature large-scale systems acquire inertial power over society.',
    intuitiveAnalogy:
      'Pouring wet concrete lets engineers reshape sidewalks easily (social construction); once poured, dried, and built into interstate highways, concrete dictates how suburbs grow for a century (momentum).',
    mechanism:
      'In Networks of Power (1983), Hughes analyzes electrification via "system builders" (Edison, Insull) who coordinate hardware, finance, tariffs, and law, solving technical-institutional bottlenecks ("reverse salients") until the entire sociotechnical grid resists radical change.',
    nuanceAndEdgeCases:
      'Momentum is NOT metaphysical technological autonomy (Ellul); it is cumulative organizational, financial, educational, and physical path-dependence—meaning radical crises or political ruptures can still redirect even heavy systems.',
    argueAndTeachPlaybook:
      'Teach "reverse salient" alongside the Collingridge dilemma: system momentum grows slowly through capital lock-in and professional standards, explaining why late-stage regulation feels impossible.',
    linkedConceptIds: ['tech-scot-flexibility', 'tech-collingridge-dilemma', 'tech-winner-somnambulism'],
    linkedSuiteIds: ['philosophy-of-science', 'political-philosophy'],
    primarySource: 'Thomas P. Hughes, Networks of Power (1983) & "Technological Momentum" (1994)',
    recallAnchor:
      'Early systems bend to society; mature networks accumulate inertial momentum and steer society back.',
  },
  {
    id: 'tech-winner-somnambulism',
    name: 'Technological Somnambulism & Reverse Adaptation',
    tier: 'Basic',
    subfield: SF.POLITICS,
    definition:
      'Langdon Winner diagnoses modern citizens with "technological somnambulism"—sleepwalking through profound reorganizations of human life caused by artifacts—while institutions suffer "reverse adaptation" to technical system imperatives.',
    intuitiveAnalogy:
      'We inspect every clause of a municipal tax ordinance yet install smart doorbells, highway loops, and algorithmic grading platforms without once debating what community life they dismantle.',
    mechanism:
      'Because Western culture splits "making" (engineering) from "using" (consumer choice), societies overlook how adopting pervasive infrastructures constitutes tacit legislation shaping privacy, labor rhythms, and civic space.',
    nuanceAndEdgeCases:
      'Winner avoids fatalism: waking from somnambulism does not require banning innovation, only subjecting infrastructural architectures to constitutional public scrutiny before adoption.',
    argueAndTeachPlaybook:
      'Use "technological somnambulism" as an unforgettable opening hook: ask students why a minor constitutional amendment sparks national debate while a smartphone operating-system shift transforms childhood overnight unvoted.',
    linkedConceptIds: ['tech-winner-politics', 'tech-ellul-characteristics', 'tech-hughes-momentum'],
    linkedSuiteIds: ['political-philosophy', 'social-philosophy'],
    primarySource: 'Langdon Winner, Autonomous Technology (1977) & The Whale and the Reactor (1986)',
    recallAnchor:
      'Somnambulism = sleepwalking through material legislation; reverse adaptation = fitting human ends to machine needs.',
  },
  {
    id: 'tech-joerges-controversy',
    name: 'The Moses Bridges Controversy (Winner vs. Joerges)',
    tier: 'Advanced',
    subfield: SF.POLITICS,
    definition:
      'Bernward Joerges (1999) contested Langdon Winner’s claim that Robert Moses intentionally built low Long Island parkway overpasses to exclude bus-riding Black and low-income citizens—sparking a classic STS debate over historical evidence vs. structural artifact politics.',
    intuitiveAnalogy:
      'Finding out an architect used standard 1920s commercial-ban clearance codes rather than a secret racist memo does not change whether buses can actually fit under the stone arch.',
    mechanism:
      'Joerges showed that buses already operated on parallel Long Island parkways and standard American parkway clearances banned commercial vehicles everywhere. Woolgar and Cooper (1999) countered that Winner’s parable works analytically as an "urban legend" illustrating structural exclusion even if Moses’s individual motives were mixed.',
    nuanceAndEdgeCases:
      'Separating *deliberate designer intent* from *emergent structural exclusionary effect* actually strengthens Winner’s core thesis: artifacts can enforce class or racial segregation without needing a moustache-twirling villain.',
    argueAndTeachPlaybook:
      'Never cite Robert Moses’s bridges in an advanced seminar without immediately noting Joerges (1999) and Woolgar & Cooper (1999)—it separates textbook surface knowledge from primary-source mastery.',
    linkedConceptIds: ['tech-winner-politics', 'tech-scot-flexibility', 'tech-rosenberger-hostile'],
    linkedSuiteIds: ['social-philosophy', 'philosophy-of-science'],
    primarySource: 'Bernward Joerges, "Do Politics Have Artefacts?" (1999); Woolgar & Cooper (1999)',
    recallAnchor:
      'Joerges challenged Moses’s biography; Woolgar & structuralists preserved the lesson that design effects outrun intent.',
  },
  {
    id: 'tech-feenberg-rationalization',
    name: 'Feenberg’s Technical Code & Subversive Rationalization',
    tier: 'Advanced',
    subfield: SF.POLITICS,
    definition:
      'Andrew Feenberg unites critical theory and STS by proposing two-level instrumentalization: primary decontextualization breaks nature into functional affordances, while secondary recontextualization embeds hegemonic "technical codes" contestable via democratic "subversive rationalization."',
    intuitiveAnalogy:
      'Boiler metallurgy follows physics (primary); sizing boilers small and safe for local schools rather than sprawling dangerous factories reflects democratic struggle over safety codes (secondary).',
    mechanism:
      'Rejecting Jürgen Habermas’s claim that technical systems are inherently colonizing and unreformable from within, Feenberg argues technical designs are structurally underdetermined by physics ("ambivalent")—allowing marginalized users, labor unions, and patient groups to reshape technical codes inside a system’s "margin of maneuver."',
    nuanceAndEdgeCases:
      'Feenberg distinguishes real democratic redesign from mere consumer customization: adding color skins to an exploitative platform is superficial, whereas changing privacy architecture or algorithmic ownership rewrites the technical code.',
    argueAndTeachPlaybook:
      'Map Feenberg’s exact philosophical enemies: against instrumentalists (tech isn’t neutral), against Heidegger/Ellul (tech isn’t an unalterable destiny), and against Habermas (systems needn’t stay non-democratic).',
    linkedConceptIds: ['tech-feenberg', 'tech-marcuse-rationality', 'tech-heidegger-gelassenheit'],
    linkedSuiteIds: ['social-philosophy', 'political-philosophy'],
    primarySource: 'Andrew Feenberg, Questioning Technology (1999) & Transforming Technology (2002)',
    recallAnchor:
      'Primary = decontextualizing affordances; Secondary = value-laden technical codes rewritable from below.',
  },
  {
    id: 'tech-collingridge-dilemma',
    name: 'The Collingridge Dilemma of Control',
    tier: 'Intermediate',
    subfield: SF.POLITICS,
    definition:
      'David Collingridge formulated a fundamental governance double-bind: early in a technology’s life, redesign is cheap and easy yet social impacts cannot be predicted; once impacts become clear, the technology is entrenched and vastly expensive to change.',
    intuitiveAnalogy:
      'Steering an ocean liner inside harbor is effortless before you know which reefs lurk offshore; once you spot the iceberg ahead at full speed, turning the hull is nearly impossible.',
    mechanism:
      'In The Social Control of Technology (1980), Collingridge argues predictive technology assessment inevitably fails because emergent social consequences remain unknown until widespread deployment creates massive capital, infrastructural, and political lock-in.',
    nuanceAndEdgeCases:
      'Collingridge’s proposed escape is not impossibly perfect foresight, but designing inherently *flexible, reversible, small-scale, corrigible* technical architectures—prioritizing low lock-in costs over rigid mega-projects.',
    argueAndTeachPlaybook:
      'Apply Collingridge to generative AI and climate geoengineering: instead of demanding either "predict everything before launch" or "wait for harm," ask how modular, reversible governance lowers lock-in.',
    linkedConceptIds: ['tech-hughes-momentum', 'tech-jonas-responsibility', 'tech-winner-somnambulism'],
    linkedSuiteIds: ['ai-ethics', 'political-philosophy'],
    primarySource: 'David Collingridge, The Social Control of Technology (1980)',
    recallAnchor:
      'Information problem early (easy to change, unknown impact) vs. Power problem late (known impact, locked in).',
  },
  {
    id: 'tech-haraway-cyborg',
    name: 'Donna Haraway’s Cyborg Manifesto & Situated Knowledges',
    tier: 'Advanced',
    subfield: SF.POLITICS,
    definition:
      'Donna Haraway deploys the "cyborg"—a hybrid cybernetic organism—as a feminist ironic political myth challenging rigid Western boundaries between human/animal, organism/machine, and physical/non-physical.',
    intuitiveAnalogy:
      'Rather than longing for an Edenic natural wilderness free of vaccines, glasses, or networks, the cyborg embraces partial, accountable kinship with both biology and silicon.',
    mechanism:
      'Against essentialist ecofeminism that romanticizes pure "Goddess" nature against evil machinery, Haraway urges taking responsibility for material-semiotic technoscience ("I would rather be a cyborg than a goddess") alongside "situated knowledges"—replacing the illusory "god-trick" of disembodied neutrality with accountable, partial objectivity.',
    nuanceAndEdgeCases:
      'Haraway explicitly notes the cyborg has military-industrial origins ("the illegitimate offspring of militarism and patriarchal capitalism")—ironically making it treacherous toward its creators rather than naively celebratory.',
    argueAndTeachPlaybook:
      'Use Haraway to unsettle simple dualisms: both Silicon Valley transhumanist arrogance ("leave biology behind") and romantic anti-tech purity ("return to untouched nature") miss our hybrid reality.',
    linkedConceptIds: ['tech-verbeek-extension', 'tech-bowker-star-infra', 'tech-feenberg'],
    linkedSuiteIds: ['social-philosophy', 'philosophy-of-science'],
    primarySource: 'Donna Haraway, "A Cyborg Manifesto" (1985) & "Situated Knowledges" (1988)',
    recallAnchor:
      'Cyborg politics rejects both the disembodied "god-trick" and romantic organic purity in favor of accountable hybridity.',
  },

  // Subfield 4: Postphenomenology & Mediation Theory (6 concepts)
  {
    id: 'tech-ihde-multistability',
    name: 'Ihde’s Multistability & Amplification-Reduction',
    tier: 'Intermediate',
    subfield: SF.POSTPHENOMENOLOGY,
    definition:
      'Don Ihde establishes that artifacts lack fixed essences because they exhibit multistability (sustaining divergent cultural/practical trajectories), while every technological mediation follows an invariant amplification-reduction structure.',
    intuitiveAnalogy:
      'Just as a Necker cube wireframe flips perceptually between two distinct 3D orientations, SMS text messaging shifted from a neglected network-engineer diagnostic beep into global teen culture’s lifeline.',
    mechanism:
      'In Technology and the Lifeworld (1990), Ihde models perceptual transformation structurally: a telescope magnifies lunar craters (amplification) while simultaneously narrowing peripheral awareness and severing naked-eye sky context (reduction)—an unavoidable trade-off across all instrumentation.',
    nuanceAndEdgeCases:
      'Multistability is NOT "anything goes" relativism: physical geometry constrains stable possibilities—you can hammer with a wrench or use a chisel as a screwdriver, yet neither works smoothly as an ocean oar.',
    argueAndTeachPlaybook:
      'Always pair multistability with "material constraints": artifacts support *multiple* stable trajectories, not *infinite* arbitrary interpretations.',
    linkedConceptIds: ['tech-ihde-relations', 'tech-ihde-bodies', 'tech-rosenberger-hostile'],
    linkedSuiteIds: ['phenomenology', 'philosophy-of-science'],
    primarySource: 'Don Ihde, Technology and the Lifeworld (1990)',
    recallAnchor:
      'Tools never simply amplify: every magnification carries a structural reduction, and stability remains plural.',
  },
  {
    id: 'tech-ihde-bodies',
    name: 'Ihde’s Body One, Body Two & Instrumental Realism',
    tier: 'Advanced',
    subfield: SF.POSTPHENOMENOLOGY,
    definition:
      'In Bodies in Technology (2002), Don Ihde distinguishes "Body One" (lived sensory-motile phenomenological body) from "Body Two" (culturally inscribed social/discursive body), while arguing science achieves "instrumental realism" via technological mediation.',
    intuitiveAnalogy:
      'A stethoscope amplifies faint cardiac valves directly to a physician’s skilled ear (Body One) while simultaneously enforcing clinical norms of sterile distance and medical authority (Body Two).',
    mechanism:
      'Rejecting naive positivism ("instruments are transparent windows") and extreme social constructivism ("instruments hallucinate nature"), Ihde defends instrumental realism: microscopes, MRI scanners, and radio telescopes co-constitute real physical phenomena accessible only through embodied praxis.',
    nuanceAndEdgeCases:
      'Body Three—the contemporary technological mediation traversing both Body One’s sensorimotor habits and Body Two’s cultural identity—shows why virtual reality or fitness trackers simultaneously transform physiology and social norms.',
    argueAndTeachPlaybook:
      'Use Ihde’s instrumental realism in philosophy-of-science crossovers to mediate scientific realism vs. Kuhnian anti-realism: scientific entities are real *as technologically mediated disclosures*.',
    linkedConceptIds: ['tech-ihde-relations', 'tech-ihde-multistability', 'tech-verbeek'],
    linkedSuiteIds: ['phenomenology', 'philosophy-of-science'],
    primarySource: 'Don Ihde, Instrumental Realism (1991) & Bodies in Technology (2002)',
    recallAnchor:
      'Body One senses; Body Two encodes culture; instruments disclose real world structures through embodied mediation.',
  },
  {
    id: 'tech-verbeek-extension',
    name: 'Verbeek’s Cyborg, Immersion & Augmentation Relations',
    tier: 'Expert',
    subfield: SF.POSTPHENOMENOLOGY,
    definition:
      'Extending Ihde’s four classic schemas beyond external handheld devices, Peter-Paul Verbeek maps three intimate 21st-century configurations: cyborg (merged), immersion (interactive smart environment), and augmentation (bifurcated overlay).',
    intuitiveAnalogy:
      'Eyeglasses sit on your nose (embodiment); a cochlear implant merges into your auditory nerve (cyborg); smart lighting reacts to your mood (immersion); AR glasses overlay street navigation atop real buildings (augmentation).',
    mechanism:
      'In "Cyborg Intentionality" (2008), Verbeek formalizes fusion `(human/technology) -> world` (cyborgs), bidirectional interactive environments `human <-> technology/world` (smart rooms), and split dual attention `(human - technology) -> world + (technology - world)` (AR overlays combining embodiment and hermeneutic readouts).',
    nuanceAndEdgeCases:
      'Verbeek stresses these new schemas reshape moral agency: unlike passive external tools you can put down on a table, neural implants and ambient smart environments become constitutive backgrounds of identity and autonomy.',
    argueAndTeachPlaybook:
      'Test advanced students by asking them to formalize AR navigation glasses or deep-brain stimulators using Verbeek’s 2008 arrows instead of forcing them into Ihde’s 1990 quartet.',
    linkedConceptIds: ['tech-verbeek', 'tech-ihde-relations', 'tech-haraway-cyborg'],
    linkedSuiteIds: ['phenomenology', 'consciousness-studies'],
    primarySource: 'Peter-Paul Verbeek, "Cyborg Intentionality" (Phenomenology and the Cognitive Sciences, 2008)',
    recallAnchor:
      'Post-Ihde triad: Cyborg (merged fusion), Immersion (interactive surroundings), Augmentation (embodied + hermeneutic split).',
  },
  {
    id: 'tech-borgmann-device',
    name: 'Borgmann’s Device Paradigm & Focal Things',
    tier: 'Basic',
    subfield: SF.POSTPHENOMENOLOGY,
    definition:
      'Albert Borgmann diagnoses contemporary technological culture as dominated by the "device paradigm," which splits hidden complex machinery from an effortless, contextless commodity—threatening "focal things and practices" that demand bodily and social engagement.',
    intuitiveAnalogy:
      'A streaming music playlist delivers instant background audio at a tap (device commodity), whereas gathering friends around a tuned cello or campfire demands patience, skill, vulnerability, and shared presence (focal practice).',
    mechanism:
      'Unlike pre-modern "things" whose physical presence cannot be separated from social meaning and skill (a violin, a wood hearth), a "device" shrinks its physical interface into invisibility while making its output ubiquitous, instantaneous, safe, and disposable—eroding meaningful world-engagement.',
    nuanceAndEdgeCases:
      'Borgmann explicitly denies ascetic rejection of modern medicine, sanitation, or thermostats: the remedy is *reform*, keeping devices subordinate as background infrastructure so focal practices flourish in dedicated time and space.',
    argueAndTeachPlaybook:
      'Contrast Borgmann with Heidegger: while Gestell encompasses ontology wholesale, Borgmann gives an actionable, lived distinction (device vs. focal thing) students can immediately recognize in daily life.',
    linkedConceptIds: ['tech-gestell', 'tech-ortega-superfluous', 'tech-vallor-virtues'],
    linkedSuiteIds: ['phenomenology', 'axiology'],
    primarySource: 'Albert Borgmann, Technology and the Character of Contemporary Life (1984)',
    recallAnchor:
      'Devices hide machinery to serve instant commodities; focal things summon skill, body, and community.',
  },
  {
    id: 'tech-rosenberger-hostile',
    name: 'Rosenberger’s Callous Objects & Hostile Architecture',
    tier: 'Intermediate',
    subfield: SF.POSTPHENOMENOLOGY,
    definition:
      'Robert Rosenberger applies postphenomenological "variational cross-examination" to mundane urban objects—anti-homeless park benches, spiked ledges, fire hydrants—revealing how multistable designs materially exclude vulnerable populations.',
    intuitiveAnalogy:
      'A metal armrest bolted down the middle of a park bench looks like gentle ergonomic support to daytime tourists while functioning as an immovable nocturnal eviction barrier against unhoused sleepers.',
    mechanism:
      'In Callous Objects (2017), Rosenberger compares multiple stabilities of the same public object across different user bodies (elderly sitter vs. skater vs. unhoused sleeper) to expose how municipal design camouflages political hostility as neutral public safety or comfort.',
    nuanceAndEdgeCases:
      'Rosenberger bridges Winner’s artifact politics with Ihde’s multistability: an object’s political exclusion operates concretely through bodily invitation/inhibition rather than requiring overt legal prohibition signs.',
    argueAndTeachPlaybook:
      'Walk students around campus benches or subway seats as an instant field lab for Rosenberger’s variational cross-examination: "Who does this object invite, and whose body does it quietly repel?"',
    linkedConceptIds: ['tech-ihde-multistability', 'tech-winner-politics', 'tech-akrich-scripts'],
    linkedSuiteIds: ['social-philosophy', 'political-philosophy'],
    primarySource: 'Robert Rosenberger, Callous Objects: Designs Against the Homeless (2017)',
    recallAnchor:
      'Hostile design hides exclusion inside multistable affordances—comfort for one stability, blockade for another.',
  },
  {
    id: 'tech-vallor-virtues',
    name: 'Shannon Vallor’s Technomoral Virtues & Moral Deskilling',
    tier: 'Intermediate',
    subfield: SF.POSTPHENOMENOLOGY,
    definition:
      'Shannon Vallor synthesizes Aristotelian, Confucian, and Buddhist virtue traditions to diagnose how frictionless technological outsourcing causes "moral deskilling" and "acute technosocial opacity," proposing twelve cultivated technomoral virtues.',
    intuitiveAnalogy:
      'Replacing difficult apologetic conversations with auto-completed sympathetic texts is like hiring a robotic trainer to lift your weights while wondering why your muscles shrink.',
    mechanism:
      'In Technology and the Virtues (2016), Vallor argues that moral character—empathy, courage, patience, civility, practical wisdom (phronēsis)—is a habit forged through arduous social friction. When automated platforms optimize away moral struggle, human capacities for nuanced care and civic judgment atrophy.',
    nuanceAndEdgeCases:
      'Vallor’s critique is not anti-automation across the board: she evaluates designs by asking whether tools *scaffold and train* human moral attention ("moral upskilling") or substitute automated compliance for human discernment.',
    argueAndTeachPlaybook:
      'Pair Vallor’s moral deskilling with Borgmann’s focal practices and Verbeek’s moral mediation: character ethics asks not just "is the output safe?" but "what kind of humans does living with this tool train us to become?"',
    linkedConceptIds: ['tech-aristotle-techne', 'tech-borgmann-device', 'tech-verbeek'],
    linkedSuiteIds: ['ethics', 'ai-ethics'],
    primarySource: 'Shannon Vallor, Technology and the Virtues: A Philosophical Guide to a Future Worth Wanting (2016)',
    recallAnchor:
      'Virtues require practice; automating moral friction yields moral deskilling unless tools cultivate phronēsis.',
  },

  // Subfield 5: French Technics, Individuation & Memory (6 concepts)
  {
    id: 'tech-simondon-hylomorphism',
    name: 'Simondon’s Anti-Hylomorphism & Transduction',
    tier: 'Advanced',
    subfield: SF.FRENCH_TECHNICS,
    definition:
      'Gilbert Simondon dismantles the Aristotelian hylomorphic model—treating form as an active external command stamped onto passive matter—replacing it with "transduction," where form and matter exchange energetic tensions across an active interface.',
    intuitiveAnalogy:
      'Even a clay brick does not simply obey a wooden mold; the clay’s prepared colloidal moisture and the mold’s walls negotiate a shared energetic boundary ("allagmatic" exchange).',
    mechanism:
      'In On the Mode of Existence of Technical Objects (1958) and Individuation, Simondon argues hylomorphism reflects the social standpoint of an aristocratic slave-owner issuing orders from afar while ignoring the craftsman’s intimate negotiation with material singularities.',
    nuanceAndEdgeCases:
      'Transduction names an ongoing physical, biological, psychic, or social propagation in which one structural resolution becomes the operational germ for further differentiation—making Simondon’s philosophy of technics inseparable from his general ontology of individuation.',
    argueAndTeachPlaybook:
      'Explain hylomorphism’s social blind spot first: whoever writes blueprints from an air-conditioned office imagines matter is dumb clay, whereas machinists negotiate grain, thermal stress, and resonance.',
    linkedConceptIds: ['tech-simondon', 'tech-simondon-individuation', 'tech-aristotle-techne'],
    linkedSuiteIds: ['metaphysics', 'philosophy-of-science'],
    primarySource: 'Gilbert Simondon, On the Mode of Existence of Technical Objects (1958) & Individuation (1964)',
    recallAnchor:
      'Ditch master-imposes-form hylomorphism: technics operates by transductive dialogue with material potentials.',
  },
  {
    id: 'tech-simondon-individuation',
    name: 'Simondon’s Hypertely, Technical Ensembles & Alienation',
    tier: 'Expert',
    subfield: SF.FRENCH_TECHNICS,
    definition:
      'Simondon distinguishes technical elements, individuals (requiring an associated milieu), and open technical ensembles, diagnosing human alienation not solely as capitalist wage theft but as cultural ignorance treating living technical machines as dead slaves or idols.',
    intuitiveAnalogy:
      'A master machinist who tunes factory tools understands their internal logic (neither slave-master nor terrified mystic), whereas consumer users blinded by shiny black-boxed cases alternate between idolatry and resentment.',
    mechanism:
      'When an artifact becomes overspecialized to an artificial micro-environment ("hypertely"), it loses adaptive generality (like overly delicate luxury gear). Healthy technical culture places the human between machines as an interpretive "orchestra conductor" coordinating open ensembles rather than competing with automated individuals.',
    nuanceAndEdgeCases:
      'Simondon’s "human as orchestra conductor" famously critiques Norbert Wiener’s cybernetics for reducing technical ensembles to mere homeostatic feedback loops while overlooking genuine technical invention and individuation.',
    argueAndTeachPlaybook:
      'Use Simondon’s cultural alienation thesis to critique modern "user-friendly" black-boxing: hiding repairability and internal mechanism actually deepens alienation by severing users from technical reality.',
    linkedConceptIds: ['tech-simondon', 'tech-simondon-hylomorphism', 'tech-hui-cosmotechnics'],
    linkedSuiteIds: ['social-philosophy', 'philosophy-of-ai'],
    primarySource: 'Gilbert Simondon, On the Mode of Existence of Technical Objects (1958), Parts I & II',
    recallAnchor:
      'True technical alienation stems from black-boxed ignorance; humans belong as conductors of technical ensembles.',
  },
  {
    id: 'tech-leroi-gourhan',
    name: 'Leroi-Gourhan: Exteriorization & Liberation of the Hand',
    tier: 'Intermediate',
    subfield: SF.FRENCH_TECHNICS,
    definition:
      'Paleoanthropologist André Leroi-Gourhan demonstrated that upright bipedalism freed the human hand for tool-making and simultaneously freed the jaw/face for speech—initiating a co-evolutionary process of technical exteriorization.',
    intuitiveAnalogy:
      'Human intelligence did not evolve inside an isolated oversized brain first and then invent flint tools; stone flaking and vocal language co-sculpted the cortex from the outside in.',
    mechanism:
      'In Gesture and Speech (1964), Leroi-Gourhan traces evolutionary "liberation" stages: locomotion frees the hands, tool-use frees the mouth for phonation, and external memory media (notched bones, writing, punch cards) exteriorize nervous-system memory outside the biological skull.',
    nuanceAndEdgeCases:
      'Leroi-Gourhan’s paleontological discovery directly inspired Jacques Derrida’s grammatology and Bernard Stiegler’s epiphylogenesis, providing empirical grounding for claiming human nature is inherently technical.',
    argueAndTeachPlaybook:
      'Refute the "brain first, tools later" myth in one sentence using Leroi-Gourhan: bipedal feet freed hands, chipped flint freed jaws, and exteriorized memory coevolved with the human prefrontal cortex.',
    linkedConceptIds: ['tech-stiegler-epiphylogenesis', 'tech-kapp-projection', 'tech-plato-pharmakon'],
    linkedSuiteIds: ['cognitive-science', 'phenomenology'],
    primarySource: 'André Leroi-Gourhan, Gesture and Speech (Le Geste et la Parole, 1964)',
    recallAnchor:
      'Feet freed hands -> tools freed speech -> external memory co-evolved the human brain.',
  },
  {
    id: 'tech-stiegler-epiphylogenesis',
    name: 'Stiegler’s Epiphylogenesis & Tertiary Retention',
    tier: 'Advanced',
    subfield: SF.FRENCH_TECHNICS,
    definition:
      'Bernard Stiegler argues humanity originates from an irreducible technical lack ("fault of Epimetheus"), evolving through epiphylogenesis—accumulating non-genetic memory across generations in organized inorganic matter ("tertiary retention").',
    intuitiveAnalogy:
      'A bear passes hibernation instincts through DNA (epigenetic/phylogenetic); a musician inherits Beethoven scores, violins, and vinyl recordings (tertiary retention) across centuries without genetic change.',
    mechanism:
      'Rewriting Husserl’s On the Phenomenology of the Consciousness of Internal Time, Stiegler inserts technical "tertiary retention" (artifacts, texts, recordings) as the indispensable precondition shaping how consciousness synthesizes live perception (primary retention) and personal memory (secondary retention).',
    nuanceAndEdgeCases:
      'Because tertiary retention is always an ambivalent pharmakon, industrializing temporal media (cinema, social feeds, algorithmic recommendation) turns human consciousness into an industrially synchronized target of psychopower.',
    argueAndTeachPlaybook:
      'Map Husserl -> Stiegler crisply: Husserl had primary (now-perception) + secondary (recollection); Stiegler proves external recordings (tertiary) govern what both notice and recall.',
    linkedConceptIds: ['tech-plato-pharmakon', 'tech-leroi-gourhan', 'tech-stiegler-proletarianization'],
    linkedSuiteIds: ['phenomenology', 'cognitive-science'],
    primarySource: 'Bernard Stiegler, Technics and Time, 1 (1994) & 3 (2001)',
    recallAnchor:
      'Humans lack natural instincts; epiphylogenesis stores inherited experience in tools and external media.',
  },
  {
    id: 'tech-stiegler-proletarianization',
    name: 'Stiegler’s Proletarianization & Attention Capture',
    tier: 'Expert',
    subfield: SF.FRENCH_TECHNICS,
    definition:
      'Generalizing Karl Marx’s concept of the proletariat, Bernard Stiegler diagnoses three waves of "proletarianization"—the stripping of craft know-how (savoir-faire), lived wisdom (savoir-vivre), and theoretical judgment (savoir-théoriser) into automated machines and black-box algorithms.',
    intuitiveAnalogy:
      '19th-century looms absorbed weavers’ hand skills; 20th-century TV absorbed family storytelling; 21st-century recommendation and predictive engines risk absorbing both everyday navigation and scientific theorizing.',
    mechanism:
      'In For a New Critique of Political Economy (2010), Stiegler argues that whenever tertiary retention is monopolized by algorithmic "hyper-industrial" platforms without corresponding public critical literacy ("de-proletarianization"), cognitive short-circuiting destroys attention, intergenerational care, and democratic capacity.',
    nuanceAndEdgeCases:
      'Like Plato’s pharmakon, externalizing memory into computing is not inherently evil—open-source scientific software and collaborative encyclopedias can foster *de-proletarianization* if users learn to read, critique, and co-govern technical codes.',
    argueAndTeachPlaybook:
      'Connect Stiegler’s three proletarianizations directly to AI automation debates: the ethical crisis is not just lost jobs, but systemic deskilling of practical, cultural, and theoretical agency.',
    linkedConceptIds: ['tech-stiegler-epiphylogenesis', 'tech-vallor-virtues', 'tech-simondon-individuation'],
    linkedSuiteIds: ['social-philosophy', 'ai-ethics'],
    primarySource: 'Bernard Stiegler, For a New Critique of Political Economy (2010) & Taking Care of Youth and the Generations (2010)',
    recallAnchor:
      'Proletarianization = expropriating skill (savoir-faire), life-art (savoir-vivre), and theory (savoir-théoriser) into opaque machines.',
  },
  {
    id: 'tech-hui-cosmotechnics',
    name: 'Yuk Hui’s Cosmotechnics & Technodiversity',
    tier: 'Expert',
    subfield: SF.FRENCH_TECHNICS,
    definition:
      'Yuk Hui challenges Western philosophy’s assumption of one universal "Technology" (technē -> Gestell), defining "cosmotechnics" as the unification of cosmic order and moral order through diverse localized technical activities.',
    intuitiveAnalogy:
      'Just as ecology thrives on biodiversity rather than global monoculture wheat, planetary technical futures require plural "technodiversity" rather than one Silicon Valley computational paradigm.',
    mechanism:
      'In The Question Concerning Technology in China (2016) and Recursivity and Contingency (2019), Hui traces how ancient Chinese craft united Qi (utensil/instrumentality) and Dao (cosmic moral way)—a relation disrupted by Western modernization—urging contemporary designers to re-invent distinct regional cosmotechnics beyond homogeneous planetary synchronization.',
    nuanceAndEdgeCases:
      'Hui rejects reactionary ethno-nationalism ("return to ancient isolation"): cosmotechnics is a futuristic philosophical project appropriating cybernetics, AI, and recursive computation through plural non-Western epistemologies.',
    argueAndTeachPlaybook:
      'Use Yuk Hui to challenge Heidegger’s Eurocentrism: Greek *technē* is one regional cosmotechnics, not the sole timeless blueprint for human technical history.',
    linkedConceptIds: ['tech-gestell', 'tech-simondon-individuation', 'tech-feenberg-rationalization'],
    linkedSuiteIds: ['emerging-philosophy', 'western-philosophy'],
    primarySource: 'Yuk Hui, The Question Concerning Technology in China (2016) & Art and Cosmotechnics (2021)',
    recallAnchor:
      'There is no single neutral "Technology"; every culture invents a cosmotechnics uniting cosmos, ethics, and tools.',
  },

  // Subfield 6: Actor-Network Theory & Artifact Ontology (6 concepts)
  {
    id: 'tech-latour-delegation',
    name: 'Latour’s Delegation, Missing Masses & Symmetry',
    tier: 'Intermediate',
    subfield: SF.ANT_ONTOLOGY,
    definition:
      'Bruno Latour argues sociologists miss half of social cohesion ("the missing masses") by ignoring non-human actants—speed bumps, automatic door closers, heavy key fobs—onto which humans delegate moral enforcement and action.',
    intuitiveAnalogy:
      'A hotel manager’s polite sign ("Please return your room key!") fails daily; bolting a heavy brass weight onto the key ring delegates memory and civic honesty directly into tired pockets.',
    mechanism:
      'In "Where Are the Missing Masses?" (1992), Latour applies ANT’s generalized symmetry: analyze human and non-human actors ("actants") in the same descriptive vocabulary of translations, enrollments, programs of action, and counter-programs (or "anti-programs" like propping doors open with bricks).',
    nuanceAndEdgeCases:
      'Verbeek praises Latour’s non-human scripts yet critiques ANT’s flat symmetry for dissolving first-person phenomenal intentionality and moral accountability between human subjects and concrete objects.',
    argueAndTeachPlaybook:
      'Walk through Latour’s Berlin key or speed-bump example: moral norms don’t float in clouds—they survive through concrete, steel, and software "delegates."',
    linkedConceptIds: ['tech-akrich-scripts', 'tech-verbeek', 'tech-winner-politics'],
    linkedSuiteIds: ['social-philosophy', 'philosophy-of-science'],
    primarySource: 'Bruno Latour, "Where Are the Missing Masses?" (1992) & Aramis (1996)',
    recallAnchor:
      'Non-humans are the "missing masses" holding social morality together via material delegation.',
  },
  {
    id: 'tech-akrich-scripts',
    name: 'Akrich’s Scripts, Inscription & De-Scription',
    tier: 'Intermediate',
    subfield: SF.ANT_ONTOLOGY,
    definition:
      'Madeleine Akrich shows that designers "inscribe" a vision of the world and projected users into technical artifacts like a film script—while real users perform "de-scription" by subscribing to, negotiating, or subverting those scripts.',
    intuitiveAnalogy:
      'A microwave’s "popcorn" button scripts an obedient consumer buying standard bags; teenagers hacking the timer to dry wet sneakers enact an unscripted anti-program.',
    mechanism:
      'In "The De-Scription of Technical Objects" (1992), Akrich tracks three moments: designer inscription (building competencies and permissions into hardware), prescription (what the device demands back from users, like driver licenses or charging cords), and user de-scription/circumvention.',
    nuanceAndEdgeCases:
      'Akrich studied African photovoltaic lighting kits exported from France whose sealed plastic components prevented local repairs—illustrating how Western designers often inscribe false geographic assumptions into exported tools.',
    argueAndTeachPlaybook:
      'Pair Akrich’s "inscription/de-scription" with Ihde’s multistability: designers write an explicit script, yet material reality and user resistance continually rewrite the play.',
    linkedConceptIds: ['tech-latour-delegation', 'tech-rosenberger-hostile', 'tech-ihde-multistability'],
    linkedSuiteIds: ['social-philosophy', 'philosophy-of-ai'],
    primarySource: 'Madeleine Akrich, "The De-Scription of Technical Objects" (in Bijker & Law, 1992)',
    recallAnchor:
      'Designers inscribe projected users into hardware; real users obey, hack, or rewrite the script.',
  },
  {
    id: 'tech-delft-dual-nature',
    name: 'Delft Dual Nature of Technical Artifacts',
    tier: 'Expert',
    subfield: SF.ANT_ONTOLOGY,
    definition:
      'Analytic philosophers of technology (Peter Kroes, Anthonie Meijers, Pieter Vermaas) define technical artifacts as possessing an irreducible "dual nature": physical-structural structures governed by physics alongside intentional-functional teleology.',
    intuitiveAnalogy:
      'A chemical assay of steel and wood describes a screwdriver’s mass and hardness completely, yet cannot distinguish a screwdriver from an abstract metal paperweight without referencing human twisting intentions.',
    mechanism:
      'In "The Dual Nature of Technical Artefacts" (2006), Kroes and Meijers identify the "hard problem" of engineering ontology: neither physical reductionism nor pure social constructivism suffices because engineering design translates normative functional desires into causally reliable physical configurations.',
    nuanceAndEdgeCases:
      'Unlike biological hearts whose proper function stems from natural selection without conscious blueprints, artifactual functions depend on designer/user intentional histories—leading Lynne Rudder Baker to argue artifacts constitute distinct ontological kinds.',
    argueAndTeachPlaybook:
      'Ask philosophy-of-mind students to compare the Dual Nature problem with physicalism vs. intentionality: how do brute atoms compose a normative "good hammer" or "broken clock"?',
    linkedConceptIds: ['tech-malfunction-normativity', 'tech-houkes-use-plans', 'tech-aristotle-techne'],
    linkedSuiteIds: ['metaphysics', 'philosophy-of-science'],
    primarySource: 'Peter Kroes & Anthonie Meijers, Studies in History and Philosophy of Science 37(1) (2006)',
    recallAnchor:
      'Technical artifacts live simultaneously in physics (causal structure) and human intentionality (normative function).',
  },
  {
    id: 'tech-malfunction-normativity',
    name: 'Artifact Malfunction & Proper Function Normativity',
    tier: 'Advanced',
    subfield: SF.ANT_ONTOLOGY,
    definition:
      'Technical malfunction exposes the irreducibly normative status of artifacts: physics alone never calls a snapped bridge girder or jammed printer "broken"—normative malfunction presupposes a standard of proper function.',
    intuitiveAnalogy:
      'To physics, rust eating a bicycle chain obeys electrochemistry flawlessly; only human norms of pedal propulsion judge the corroded chain as "malfunctioning."',
    mechanism:
      'Analytic theorists (Beth Preston, Maarten Franssen, Ruth Millikan) debate whether an artifact’s proper function derives from original designer intentions, historical reproductive success across market generations (system vs. proper function), or current community use-plans.',
    nuanceAndEdgeCases:
      'Token malfunctions (an assembly-line toaster that never once worked out of the box) refute simple causal-role theories ("an artifact’s function is whatever it currently does")—proving proper function is historical and normative.',
    argueAndTeachPlaybook:
      'Use the "defective brand-new toaster" puzzle in seminars: a broken first-run toaster still *has* the function of toasting bread even though its causal disposition is zero.',
    linkedConceptIds: ['tech-delft-dual-nature', 'tech-houkes-use-plans', 'tech-heidegger-zuhanden'],
    linkedSuiteIds: ['metaphysics', 'epistemology'],
    primarySource: 'Maarten Franssen (2006); Beth Preston, A Philosophy of Material Culture (2013)',
    recallAnchor:
      'Nature knows no broken clocks; malfunction exists only because artifacts carry normative proper functions.',
  },
  {
    id: 'tech-houkes-use-plans',
    name: 'Houkes & Vermaas’s Use-Plan Analysis',
    tier: 'Expert',
    subfield: SF.ANT_ONTOLOGY,
    definition:
      'Wybo Houkes and Pieter Vermaas shift artifact ontology from static isolated objects to rational action sequences ("use-plans"), analyzing engineering design as designing and communicating credible physical plans for human goals.',
    intuitiveAnalogy:
      'A coffee maker without instructions, beans, outlets, and pouring steps is inert steel; what engineers actually design is a reliable action-plan integrating human gestures with heated water.',
    mechanism:
      'Under the ICE (Intentional-Causal-Evolutionary) framework and Action-Theoretical approach, a rational user attributes a technical function to an object only relative to a coherent, physically realizable use-plan justified by designer/user beliefs about physical capacities.',
    nuanceAndEdgeCases:
      'This explains creative improvisation ("using a butter knife as a flathead screwdriver"): users construct an alternative *epistemically justified use-plan* grounding a temporary accidental function alongside the designer’s proper function.',
    argueAndTeachPlaybook:
      'Compare Houkes & Vermaas’s rational "use-plan" with Ihde’s multistability and Akrich’s scripts—showing analytic action theory and continental STS converging on dynamic user-tool sequences.',
    linkedConceptIds: ['tech-delft-dual-nature', 'tech-malfunction-normativity', 'tech-akrich-scripts'],
    linkedSuiteIds: ['philosophy-of-science', 'logic'],
    primarySource: 'Wybo Houkes & Pieter E. Vermaas, Technical Functions: On the Use and Design of Artefacts (2010)',
    recallAnchor:
      'Engineers don’t just build standalone things; they build physical components inside communicable human use-plans.',
  },
  {
    id: 'tech-vsd-friedman',
    name: 'Value-Sensitive Design (Friedman & Kahn)',
    tier: 'Intermediate',
    subfield: SF.ANT_ONTOLOGY,
    definition:
      'Value-Sensitive Design (VSD) is a proactive engineering methodology developed by Batya Friedman and colleagues that integrates conceptual, empirical, and technical investigations to embed human values into software and systems during design.',
    intuitiveAnalogy:
      'Checking accessibility, privacy, and fairness only after launching an app is like adding fire escapes to a completed skyscraper; VSD drafts moral requirements into the initial blueprints.',
    mechanism:
      'VSD’s tripartite methodology balances: (1) Conceptual stakeholder identification (both *direct* users and *indirect* non-users affected by the system), (2) Empirical evaluation of how real users experience value tensions, and (3) Technical re-architecture resolving value trade-offs.',
    nuanceAndEdgeCases:
      'Peter-Paul Verbeek notes VSD sometimes assumes values sit stably prior to technology—missing how a newly designed artifact actively transforms or co-creates the very moral standards it mediates.',
    argueAndTeachPlaybook:
      'Always emphasize VSD’s killer insight: "indirect stakeholders"—bystanders captured by smart glasses or neighbors affected by delivery drones have standing even if they never click "Accept Terms."',
    linkedConceptIds: ['tech-verbeek', 'tech-feenberg', 'tech-akrich-scripts'],
    linkedSuiteIds: ['ai-ethics', 'applied-philosophy'],
    primarySource: 'Batya Friedman, Peter H. Kahn Jr., & Alan Borning (2002/2006); Value Sensitive Design (2019)',
    recallAnchor:
      'VSD tripartite loop: Conceptual (direct + indirect stakeholders) <-> Empirical <-> Technical redesign.',
  },

  // Subfield 7: Digital Infrastructures & Planetary Scale (4 concepts)
  {
    id: 'tech-bowker-star-infra',
    name: 'Bowker & Star: Infrastructural Inversion & Sorting',
    tier: 'Advanced',
    subfield: SF.INFRASTRUCTURE,
    definition:
      'Geoffrey Bowker and Susan Leigh Star examine how invisible technical standards and classification schemes (ICD disease codes, racial censuses, nursing taxonomies) silently sort human lives, prescribing "infrastructural inversion" to expose hidden infrastructures.',
    intuitiveAnalogy:
      'Like turning a theater stage inside out so the pulleys, cables, and lighting cues take center spotlight while actors step aside, infrastructural inversion foregrounds boring forms, cables, and databases.',
    mechanism:
      'In Sorting Things Out (1999), Bowker and Star show every classification creates "residual categories" ("Other / None of the Above") and "torque"—painful friction when messy biographical bodies are forced into rigid bureaucratic grids.',
    nuanceAndEdgeCases:
      'Far from advocating abolition of all categories—complex hospitals and air-traffic control collapse without standards—they advocate designing dynamic, democratically contestable "boundary infrastructures."',
    argueAndTeachPlaybook:
      'Connect Bowker & Star to AI training-dataset taxonomies: whenever a facial-recognition or medical AI breaks on minority bodies, look first at the invisible classification schema baked into the data infrastructure.',
    linkedConceptIds: ['tech-latour-delegation', 'tech-winner-politics', 'tech-haraway-cyborg'],
    linkedSuiteIds: ['social-philosophy', 'ai-ethics'],
    primarySource: 'Geoffrey C. Bowker & Susan Leigh Star, Sorting Things Out: Classification and Its Consequences (1999)',
    recallAnchor:
      'Every classification empowers some bodies and "torques" residual outliers; inversion flips background standards into focus.',
  },
  {
    id: 'tech-floridi-infosphere',
    name: 'Floridi’s Infosphere, Onlife & Enveloping',
    tier: 'Advanced',
    subfield: SF.INFRASTRUCTURE,
    definition:
      'Luciano Floridi argues digital ICTs constitute a "Fourth Revolution" (after Copernicus, Darwin, and Freud) that re-ontologizes human environments into an "infosphere" and succeeds by "enveloping" the physical world to fit robotic/AI limitations.',
    intuitiveAnalogy:
      'Dishwashers didn’t wash plates using clumsy human-like rubber hands; kitchens enveloped dishes into standardized racks and detergent packets so a dumb machine could excel.',
    mechanism:
      'In The Fourth Revolution (2014), Floridi diagnoses humanity as "inforgs" (informational organisms) inhabiting an "onlife" fusion of physical and digital reality—showing AI triumphs economically not by matching human dexterity, but by restructuring hospitals, warehouses, and roads into predictable digital envelopes.',
    nuanceAndEdgeCases:
      'Enveloping carries an unnoticed political price: human environments become homogenized, machine-legible grids ("smart cities") demanding human adaptation to sensor protocols (echoing Winner’s reverse adaptation).',
    argueAndTeachPlaybook:
      'Use Floridi’s "enveloping" concept to deflate sci-fi robot fears while sharpening governance insight: AI reshapes *our streets and institutions* into machine-friendly envelopes long before humanoid robots arrive.',
    linkedConceptIds: ['tech-winner-somnambulism', 'tech-bowker-star-infra', 'tech-gestell'],
    linkedSuiteIds: ['emerging-philosophy', 'philosophy-of-ai'],
    primarySource: 'Luciano Floridi, The Fourth Revolution (2014)',
    recallAnchor:
      'Fourth Revolution = humans as "inforgs" in an "onlife" infosphere shaped by robotic "enveloping."',
  },
  {
    id: 'tech-kranzberg-laws',
    name: 'Kranzberg’s Six Laws of Technology',
    tier: 'Basic',
    subfield: SF.INFRASTRUCTURE,
    definition:
      'Historian of technology Melvin Kranzberg distilled empirical STS insights into six classic laws—famously starting with Law 1: "Technology is neither good nor bad; nor is it neutral"—emphasizing context, scale, and unintended trade-offs.',
    intuitiveAnalogy:
      'Saying "air conditioning is neutral" ignores how AC transformed architecture, Sunbelt urban sprawl, afternoon work habits, and global peak-electricity demand.',
    mechanism:
      'Kranzberg’s Six Laws assert: (1) Non-neutrality in social impact, (2) Invention is the mother of necessity (every fix spawns new needs), (3) Technology comes in big and small packages, (4) Non-technical factors govern policy outcomes, (5) All history is relevant but tech history most so, (6) Technology is a very human activity.',
    nuanceAndEdgeCases:
      'Law 2 ("Invention is the mother of necessity") sharply flips the folk proverb: automobiles didn’t merely solve horse transport—they created suburban sprawl requiring highways, parking lots, and two-car households.',
    argueAndTeachPlaybook:
      'Quiz audiences on Kranzberg’s *Second* Law alongside the First Law—it instantly breaks naive problem-solution narratives in engineering ethics.',
    linkedConceptIds: ['tech-winner-politics', 'tech-ellul-characteristics', 'tech-jevons-extractivism'],
    linkedSuiteIds: ['philosophy-of-science', 'applied-philosophy'],
    primarySource: 'Melvin Kranzberg, "Technology and History: \'Kranzberg’s Laws\'" (Technology and Culture 27(3), 1986)',
    recallAnchor:
      'Not good, not bad, NEVER neutral (Law 1); invention creates new necessities (Law 2).',
  },
  {
    id: 'tech-jevons-extractivism',
    name: 'Jevons Paradox & Planetary Material Extractivism',
    tier: 'Intermediate',
    subfield: SF.INFRASTRUCTURE,
    definition:
      'William Stanley Jevons observed in 1865 that increasing energy efficiency often raises rather than lowers total resource consumption ("rebound effect")—illuminating contemporary critiques of cloud computing’s hidden planetary extractivism.',
    intuitiveAnalogy:
      'LED bulbs slashed electricity per lumen by 80%, yet cities responded by lighting building facades, billboards, and gardens all night long—causing total light-pollution and net usage to surge.',
    mechanism:
      'When efficiency cuts the marginal cost of a technical input (coal per horsepower, FLOPs per watt, bandwidth per bit), economic demand expands across countless new applications. Scholars like Kate Crawford (Atlas of AI) and Jussi Parikka trace how "immaterial" cloud AI remains anchored in lithium mining, freshwater cooling, and rare-earth waste.',
    nuanceAndEdgeCases:
      'Jevons Paradox refutes naive techno-solutionist claims that green engineering efficiency alone—without binding social, ecological, or political caps—will automatically decouple economic growth from ecological collapse.',
    argueAndTeachPlaybook:
      'Whenever someone promises "efficient AI data centers will cut carbon emissions automatically," invoke Jevons Paradox (1865) alongside Crawford’s mineral-water supply-chain realism.',
    linkedConceptIds: ['tech-jonas-responsibility', 'tech-kranzberg-laws', 'tech-floridi-infosphere'],
    linkedSuiteIds: ['applied-philosophy', 'ai-ethics'],
    primarySource: 'W. S. Jevons, The Coal Question (1865); Kate Crawford, Atlas of AI (2021)',
    recallAnchor:
      'Efficiency without limits triggers Jevons rebound; "cloud" intelligence still burns water, rock, and coal.',
  },
];
