import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
  TeachingScript,
} from '../../../types/philosophy.ts';
import { SF } from './concepts.ts';

export const addedChains: ConceptualChain[] = [
  {
    id: 'tech-chain-ancient-modern',
    title: 'From Greek Technē and Platonic Pharmakon to Baconian Mastery',
    subfield: SF.CLASSICAL,
    arcSummary:
      'Traces how craft shifted from subordinate imitation of self-moving physis into modern science’s project of conquering nature.',
    synthesisTakeaway:
      'Modernity did not merely invent stronger tools; it inverted the Aristotelian hierarchy so making (technē) and knowing (epistēmē) fused into world-transforming mastery.',
    linkedConceptIds: [
      'tech-aristotle-techne',
      'tech-plato-pharmakon',
      'tech-bacon-dominion',
      'tech-kapp-projection',
      'tech-gestell',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Epimethean Lack & Promethean Theft',
        thinkerOrText: 'Plato, Protagoras (320c–322d)',
        claim:
          'Humanity enters nature biologically unequipped—lacking fur, claws, or hooves—requiring Prometheus’s gift of fire and craft alongside Zeus’s gift of civic justice (aidōs and dikē).',
        transitionWhy:
          'Established that technical skill alone cannot preserve a polis without political wisdom.',
      },
      {
        stepNumber: 2,
        label: 'The Ambiguous Pharmakon of Writing',
        thinkerOrText: 'Plato, Phaedrus (274e–275b)',
        claim:
          'King Thamus warns Theuth that external alphabetic writing produces mechanical reminders (hypomnēsis) rather than living inner understanding (anamnēsis).',
        transitionWhy:
          'Inaugurated philosophy’s enduring anxiety over whether cognitive artifacts strengthen or atrophy human memory.',
      },
      {
        stepNumber: 3,
        label: 'Subordination of Technē to Physis and Phronēsis',
        thinkerOrText: 'Aristotle, Nicomachean Ethics VI & Physics II',
        claim:
          'Technē either imitates or completes nature externally, remaining subordinate to ethical phronēsis regarding how made goods serve eudaimonia.',
        transitionWhy:
          'Held ancient craft within teleological natural boundaries for nearly two millennia.',
      },
      {
        stepNumber: 4,
        label: 'Unification of Science and Mechanical Mastery',
        thinkerOrText: 'Francis Bacon (1620) & René Descartes (1637)',
        claim:
          'Bacon equates knowledge with operative power ("obey nature to command her"), while Descartes projects science making humans "masters and possessors of nature."',
        transitionWhy:
          'Dissolved classical restraint and launched experimental technoscience.',
      },
      {
        stepNumber: 5,
        label: 'Organ Projection & Self-Knowledge',
        thinkerOrText: 'Ernst Kapp (1877)',
        claim:
          'Industrial hammers, optics, and telegraph networks unconsciously project human bodily organs outward, then illuminate anatomy in reverse.',
        transitionWhy:
          'Marked the self-conscious birth of "philosophy of technology" as a dedicated discipline.',
      },
    ],
  },
  {
    id: 'tech-chain-macro-critique',
    title: 'From Heidegger’s Equipmental Breakdown to Jonas’s Planetary Imperative',
    subfield: SF.SUBSTANTIVISM,
    arcSummary:
      'Follows 20th-century European critiques from workshop hammers and clockwork megamachines to industrial rationality and ecological survival.',
    synthesisTakeaway:
      'Macro-critics converge on one alarm: once efficiency eclipses substantive ends, modern power outstrips moral foresight unless an ethics of restraint intervenes.',
    linkedConceptIds: [
      'tech-heidegger-zuhanden',
      'tech-mumford-megamachine',
      'tech-ellul-characteristics',
      'tech-marcuse-rationality',
      'tech-jonas-responsibility',
      'tech-heidegger-gelassenheit',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Equipmental Withdrawal & Breakdown',
        thinkerOrText: 'Martin Heidegger, Being and Time (1927)',
        claim:
          'Smoothly functioning tools withdraw as ready-to-hand (Zuhanden); only malfunction forces theoretical reflection on the equipmental nexus.',
        transitionWhy:
          'Revealed human Dasein as inherently entangled with tool-worlds prior to abstract subject-object theory.',
      },
      {
        stepNumber: 2,
        label: 'Clock Synchronization & The Megamachine',
        thinkerOrText: 'Lewis Mumford (1934, 1967)',
        claim:
          'Mechanical clocks regimented abstract time into hierarchical organizational machines long before fossil engines proliferated.',
        transitionWhy:
          'Showed social discipline and technical hardware co-form centralized authoritarian monotechnics.',
      },
      {
        stepNumber: 3,
        label: 'Gestell & Autonomous Technique',
        thinkerOrText: 'Martin Heidegger (1954) & Jacques Ellul (1954)',
        claim:
          'Modern technology challenges forth nature as disposable standing-reserve (Bestand) while Technique becomes self-augmenting and autonomous.',
        transitionWhy:
          'Framed modernity as a single totalizing horizon, provoking charges of fatalism.',
      },
      {
        stepNumber: 4,
        label: 'One-Dimensional Technological Domination',
        thinkerOrText: 'Herbert Marcuse, One-Dimensional Man (1964)',
        claim:
          'Advanced technical abundance converts political injustice into seemingly objective administrative rationality that neutralizes dissent.',
        transitionWhy:
          'Linked technical control to Frankfurt School ideology critique while preserving hope for alternative design.',
      },
      {
        stepNumber: 5,
        label: 'Heuristics of Fear & Intergenerational Duty',
        thinkerOrText: 'Hans Jonas, The Imperative of Responsibility (1979)',
        claim:
          'Planetary irreversible hazards demand prioritizing worst-case futures over utopian promises to secure the permanence of genuine human life.',
        transitionWhy:
          'Transformed existential critique into actionable precautionary ethics for nuclear and ecological eras.',
      },
    ],
  },
  {
    id: 'tech-chain-sts-democratization',
    title: 'From SCOT Flexibility and Momentum to Democratic Rationalization',
    subfield: SF.POLITICS,
    arcSummary:
      'Traces how empirical STS opened the "black box" of design choices and evolved into normative frameworks for democratic technical politics.',
    synthesisTakeaway:
      'Because physics underdetermines final artifacts, social groups and entrenched systems write political rules into steel and code—creating real openings for democratic intervention.',
    linkedConceptIds: [
      'tech-scot-flexibility',
      'tech-hughes-momentum',
      'tech-collingridge-dilemma',
      'tech-joerges-controversy',
      'tech-feenberg-rationalization',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Interpretive Flexibility Across Social Groups',
        thinkerOrText: 'Trevor Pinch & Wiebe Bijker (1984)',
        claim:
          'Contested early artifacts (like 1880s bicycles) have multiple viable definitions of "working" across distinct user communities prior to closure.',
        transitionWhy:
          'Shattered linear stories in which the "objectively best" design simply wins automatically.',
      },
      {
        stepNumber: 2,
        label: 'Technological Momentum & Reverse Salients',
        thinkerOrText: 'Thomas Hughes, Networks of Power (1983)',
        claim:
          'As regional electric or transport networks solve bottlenecks and attract capital, plastic inventions harden into high-inertia sociotechnical systems.',
        transitionWhy:
          'Explained why mature systems feel deterministic even though their origins were socially constructed.',
      },
      {
        stepNumber: 3,
        label: 'The Collingridge Control Bind',
        thinkerOrText: 'David Collingridge (1980)',
        claim:
          'Society lacks impact knowledge while artifacts are cheap to steer, yet lacks institutional leverage once mature systems lock in.',
        transitionWhy:
          'Motivated flexible, low-lock-in, precautionary engineering architectures.',
      },
      {
        stepNumber: 4,
        label: 'Artifacts, Intent & Structural Exclusion',
        thinkerOrText: 'Winner (1980) vs. Joerges (1999) & Woolgar (1999)',
        claim:
          'Debating Robert Moses’s parkway overpasses clarified that infrastructural politics operates through structural exclusion even absent single-villain memoirs.',
        transitionWhy:
          'Prompted normative criteria for auditing and redesigning technical systems.',
      },
      {
        stepNumber: 5,
        label: 'Margin of Maneuver & Subversive Rationalization',
        thinkerOrText: 'Andrew Feenberg (1999, 2002)',
        claim:
          'Excluded groups and activist engineers exploit underdetermination to rewrite technical codes—turning Minitel terminals or environmental standards toward democratic ends.',
        transitionWhy:
          'Completed the arc from empirical sociology back to critical political philosophy.',
      },
    ],
  },
  {
    id: 'tech-chain-postphenom-virtue',
    title: 'From Borgmann’s Focal Things and Ihde’s Bodies to Technomoral Virtue',
    subfield: SF.POSTPHENOMENOLOGY,
    arcSummary:
      'Connects phenomenological analyses of everyday commodities, perceptual embodiment, and hostile urban objects to contemporary virtue ethics.',
    synthesisTakeaway:
      'Artifacts shape both what we notice and who we become: moral design cannot stay abstract because benches, interfaces, and implants silently train habits and virtues.',
    linkedConceptIds: [
      'tech-borgmann-device',
      'tech-ihde-multistability',
      'tech-ihde-bodies',
      'tech-rosenberger-hostile',
      'tech-verbeek-extension',
      'tech-vallor-virtues',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'The Device Paradigm vs. Focal Things',
        thinkerOrText: 'Albert Borgmann (1984)',
        claim:
          'Hidden machinery delivers effortless disposable commodities while sidelining focal things that gather bodily presence and community.',
        transitionWhy:
          'Alerted phenomenologists to how frictionless convenience erodes meaningful engagement.',
      },
      {
        stepNumber: 2,
        label: 'Multistability & Perceptual Amplification-Reduction',
        thinkerOrText: 'Don Ihde (1990)',
        claim:
          'No instrument passively transfers experience; every mediation simultaneously magnifies target features while reducing peripheral context across multistable uses.',
        transitionWhy:
          'Focused micro-analysis directly onto concrete sensory transformations.',
      },
      {
        stepNumber: 3,
        label: 'Body One, Body Two & Hostile Affordances',
        thinkerOrText: 'Don Ihde (2002) & Robert Rosenberger (2017)',
        claim:
          'Lived motile perception (Body One) meets culturally normative spaces (Body Two), exposing how callous urban benches exclude vulnerable bodies.',
        transitionWhy:
          'Showed postphenomenological micro-mediation carries sharp political and ethical bite.',
      },
      {
        stepNumber: 4,
        label: 'Intimate Cyborg & Augmentation Relations',
        thinkerOrText: 'Peter-Paul Verbeek (2008, 2011)',
        claim:
          'Implants, smart rooms, and AR overlays blur tool-user boundaries completely into composite agency requiring explicit moral design.',
        transitionWhy:
          'Raised the question of what character virtues sustain autonomy inside deeply mediated lives.',
      },
      {
        stepNumber: 5,
        label: 'Resisting Moral Deskilling via Technomoral Virtue',
        thinkerOrText: 'Shannon Vallor (2016)',
        claim:
          'Synthesizing Aristotle, Confucius, and Buddhism, Vallor urges designing technologies that exercise rather than outsource practical wisdom and care.',
        transitionWhy:
          'Bridged descriptive postphenomenology with constructive character ethics.',
      },
    ],
  },
  {
    id: 'tech-chain-french-individuation',
    title: 'From Leroi-Gourhan’s Hand to Stiegler’s Pharmakon and Hui’s Cosmotechnics',
    subfield: SF.FRENCH_TECHNICS,
    arcSummary:
      'Maps the distinctly French continental lineage from paleoanthropology and Simondonian concretization to algorithmic attention politics and global technodiversity.',
    synthesisTakeaway:
      'Humanity has always co-evolved with exteriorized inorganic matter—meaning technical alienation is a crisis of collective memory and cultural cosmology, not merely hardware.',
    linkedConceptIds: [
      'tech-simondon-hylomorphism',
      'tech-leroi-gourhan',
      'tech-simondon-individuation',
      'tech-stiegler-epiphylogenesis',
      'tech-stiegler-proletarianization',
      'tech-hui-cosmotechnics',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Paleontological Exteriorization',
        thinkerOrText: 'André Leroi-Gourhan (1964)',
        claim:
          'Bipedalism liberated hands for stone tools and jaws for speech, initiating exteriorized memory co-evolving with the human brain.',
        transitionWhy:
          'Proved technically mediated evolution precedes recorded history.',
      },
      {
        stepNumber: 2,
        label: 'Rejection of Hylomorphism & Concretization',
        thinkerOrText: 'Gilbert Simondon (1958)',
        claim:
          'Technical objects individuate transductively toward concrete internal synergy and an associated milieu rather than receiving passive form from outside.',
        transitionWhy:
          'Diagnosed human alienation as cultural blindness to technical genesis and ensembles.',
      },
      {
        stepNumber: 3,
        label: 'Epiphylogenesis & Tertiary Retention',
        thinkerOrText: 'Bernard Stiegler (1994, 2001)',
        claim:
          'Organized inorganic matter stores inherited human memory (tertiary retention) that structures live conscious experience across generations.',
        transitionWhy:
          'Turned cinema, television, and digital networks into battlegrounds over temporal consciousness.',
      },
      {
        stepNumber: 4,
        label: 'Generalized Proletarianization',
        thinkerOrText: 'Bernard Stiegler (2010)',
        claim:
          'Industrial platforms automate savoir-faire, savoir-vivre, and theoretical judgment, poisoning attention unless countered by curative therapeutic practices.',
        transitionWhy:
          'Raised the question whether planetary digital standardization suppresses cultural pluralism.',
      },
      {
        stepNumber: 5,
        label: 'Cosmotechnics & Technodiversity',
        thinkerOrText: 'Yuk Hui (2016, 2019)',
        claim:
          'Different civilizations forge distinct cosmotechnics uniting cosmic and moral order—inviting diverse non-Western digital and recursive futures.',
        transitionWhy:
          'Opened French technics toward comparative global philosophy.',
      },
    ],
  },
  {
    id: 'tech-chain-ant-delft',
    title: 'From Latour’s Scripts and Akrich’s Users to Delft Dual-Nature Artifact Ontology',
    subfield: SF.ANT_ONTOLOGY,
    arcSummary:
      'Bridges sociological Actor-Network accounts of delegation with analytic metaphysics of proper function, malfunction, and rational use-plans.',
    synthesisTakeaway:
      'Whether traced sociologically through scripts or analytically through dual nature and use-plans, artifacts unify brute physical causality with human normative teleology.',
    linkedConceptIds: [
      'tech-latour-delegation',
      'tech-akrich-scripts',
      'tech-delft-dual-nature',
      'tech-malfunction-normativity',
      'tech-houkes-use-plans',
      'tech-vsd-friedman',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Delegation to the Missing Masses',
        thinkerOrText: 'Bruno Latour (1992)',
        claim:
          'Moral compliance and physical work are routinely delegated to speed bumps, automatic hinges, and concrete bollards inside human-nonhuman networks.',
        transitionWhy:
          'Showed artifacts actively prescribe human conduct.',
      },
      {
        stepNumber: 2,
        label: 'Designer Inscription vs. User De-Scription',
        thinkerOrText: 'Madeleine Akrich (1992)',
        claim:
          'Engineers embed projected-user assumptions ("scripts") into hardware that real users negotiate, obey, or resist via anti-programs.',
        transitionWhy:
          'Raised foundational analytic questions about how intentions attach to inert matter.',
      },
      {
        stepNumber: 3,
        label: 'The Dual Nature Hard Problem',
        thinkerOrText: 'Peter Kroes & Anthonie Meijers (2006)',
        claim:
          'Technical artifacts belong simultaneously to physical law and intentional normativity—defying reduction to physics or social discourse alone.',
        transitionWhy:
          'Focused analytic attention on what makes a defective device genuinely malfunction.',
      },
      {
        stepNumber: 4,
        label: 'Malfunction Normativity & Proper Function',
        thinkerOrText: 'Maarten Franssen (2006) & Beth Preston (2013)',
        claim:
          'Only historical and intentional standards of proper function explain why a brand-new cracked mug or jammed lock counts as malfunctioning.',
        transitionWhy:
          'Demanded an action-oriented bridge linking engineering blueprints to user expertise.',
      },
      {
        stepNumber: 5,
        label: 'Use-Plan Analysis & Value-Sensitive Design',
        thinkerOrText: 'Houkes & Vermaas (2010); Friedman et al. (2002)',
        claim:
          'Designing an artifact means engineering a communicable human use-plan and proactively evaluating direct and indirect stakeholder values.',
        transitionWhy:
          'United conceptual ontology with practical ethical engineering methodology.',
      },
    ],
  },
  {
    id: 'tech-chain-planetary-infra',
    title: 'From Classification Infrastructures and Enveloping to Planetary Extractivism',
    subfield: SF.INFRASTRUCTURE,
    arcSummary:
      'Exposes how invisible digital standards, smart environments, and efficiency rebounds depend on political taxonomies and planetary material extraction.',
    synthesisTakeaway:
      'There is no "immaterial cloud": frictionless digital infrastructure rests on normative sorting schemas, wrapped physical spaces, and massive mineral-energy extraction.',
    linkedConceptIds: [
      'tech-kranzberg-laws',
      'tech-bowker-star-infra',
      'tech-floridi-infosphere',
      'tech-jevons-extractivism',
      'tech-winner-somnambulism',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Kranzberg’s Non-Neutrality & New Necessities',
        thinkerOrText: 'Melvin Kranzberg (1986)',
        claim:
          'Technology is never neutral, and every invention creates unforeseen social necessities and side-effects beyond its initial brief.',
        transitionWhy:
          'Directed inquiry toward large-scale infrastructural side-effects.',
      },
      {
        stepNumber: 2,
        label: 'Infrastructural Inversion & Classification Torque',
        thinkerOrText: 'Geoffrey Bowker & Susan Leigh Star (1999)',
        claim:
          'Inverting background databases exposes invisible taxonomies whose rigid categories inflict painful friction ("torque") on residual outliers.',
        transitionWhy:
          'Showed digital platforms govern through silent sorting architectures.',
      },
      {
        stepNumber: 3,
        label: 'Infosphere & Environmental Enveloping',
        thinkerOrText: 'Luciano Floridi (2014)',
        claim:
          'Digital AI thrives by "enveloping" streets, kitchens, and logistics into machine-readable informational environments where humans live "onlife."',
        transitionWhy:
          'Demanded accounting for the massive physical energy and material footprint sustaining the infosphere.',
      },
      {
        stepNumber: 4,
        label: 'The Jevons Efficiency Rebound',
        thinkerOrText: 'William Stanley Jevons (1865)',
        claim:
          'Making resource use cheaper per unit of work lowers marginal costs and accelerates aggregate demand rather than shrinking net consumption.',
        transitionWhy:
          'Undermined naive claims that algorithmic optimization automatically delivers green sustainability.',
      },
      {
        stepNumber: 5,
        label: 'Planetary Extractivism Behind the Cloud',
        thinkerOrText: 'Kate Crawford (2021) & Jussi Parikka (2015)',
        claim:
          'Mapping lithium mines, subsea cables, cooling reservoirs, and rare-earth waste re-anchors abstract computing inside finite planetary geology and labor.',
        transitionWhy:
          'Re-unified philosophy of digital technology with ecological justice.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'tech-arg-aristotle-techne',
    title: 'Aristotle’s Subordination of Technē to Phronēsis',
    subfield: SF.CLASSICAL,
    proponent: 'Aristotle',
    sourceWork: 'Nicomachean Ethics Book VI.4–5 (1140a–1140b) & Book I.1–2',
    premises: [
      'P1: Every technē (productive craft) aims at bringing an external product into existence whose goodness lies in the finished artifact rather than the maker’s moral character.',
      'P2: A master of technē can intentionally produce either a flawed or beneficial artifact without losing technical skill—a doctor knows both how to cure and how to poison.',
      'P3: Phronēsis (practical wisdom) deliberates strictly about human flourishing (eudaimonia) as a whole and cannot be knowingly misused for wicked ends without ceasing to be phronēsis.',
    ],
    bridgeRule:
      'Any capacity indifferent to moral ends (technē) requires governance by a rational capacity intrinsically ordered to the human good (phronēsis / politikē).',
    conclusion:
      'Therefore, technical and engineering competence is inherently subordinate to ethical and political wisdom in determining what ought to be built and deployed.',
    steelmanVersion:
      'Even advanced biomedical or algorithmic engineering only specifies optimal means to given performance metrics; deciding whether longevity extension, surveillance efficiency, or automated triage serves a flourishing polis belongs irreducibly to phronēsis.',
    classicObjection:
      'Technocratic pragmatists object that clear engineering benchmarks and cost-benefit analyses settle policy disputes objectively, whereas philosophical phronēsis merely masks subjective cultural preferences.',
    counterReply:
      'Aristotle replies that any "objective" engineering metric already hides an unargued end (speed, profit, calorie yield, clicks); without phronēsis, maximizing efficiency simply optimizes whatever dominant power commands.',
    seminarDebateMove:
      'When someone calls ethics an external speed bump on innovation, cite Aristotle’s doctor-poisoner symmetry: knowing *how* a mechanism works leaves *whether* to use it completely undecided.',
    teachingAnalogy:
      'A master aerospace engineer knows exactly how to build both passenger airliners and cruise missiles; aerospace physics never whispers which blueprint deserves funding.',
  },
  {
    id: 'tech-arg-plato-pharmakon',
    title: 'Plato’s Thamus Critique of Externalized Memory (Pharmakon)',
    subfield: SF.CLASSICAL,
    proponent: 'Plato (via Socrates & King Thamus)',
    sourceWork: 'Phaedrus (274c–277a)',
    premises: [
      'P1: Theuth claims written letters are a memory-remedy (pharmakon mnēmēs) making citizens wiser by storing knowledge externally.',
      'P2: External signs trigger passive recollection from outside (hypomnēsis) rather than active internal synthesis (anamnēsis), encouraging learners to trust dead marks over living thought.',
      'P3: Furthermore, written text cannot answer cross-examination, defend itself, or adapt to different listeners—giving the semblance of wisdom without true dialectical understanding.',
    ],
    bridgeRule:
      'Whenever an external cognitive prosthesis weakens autonomous active recall and dialectical accountability, it functions as a deceptive substitute rather than genuine wisdom.',
    conclusion:
      'Therefore, external writing—and by extension every informational memory technology—is an ambivalent pharmakon that risks producing conceit of wisdom instead of true philosophical mastery.',
    steelmanVersion:
      'External information repositories expand collective memory across space and time yet create a systematic illusion of knowledge ("Google effect" / AI fluency) whenever retrieval replaces active internal reasoning.',
    classicObjection:
      'Bernard Stiegler and cognitive-extension theorists reply that without external hypomnesic supports (writing, geometry diagrams, archives), complex philosophy itself—including Plato’s own dialogues—could never have been composed or criticized.',
    counterReply:
      'Platonists grant that writing serves well as a secondary reminder for those who *already* know dialectically, while insisting educational formation must prioritize active questioning before outsourcing cognition.',
    seminarDebateMove:
      'Quote Phaedrus 275d ("they seem to talk to you as if they were intelligent, yet if you ask them anything, they keep repeating the exact same thing") straight into modern LLM debates.',
    teachingAnalogy:
      'Carrying a pocket dictionary lets you recite definitions instantly, yet fails completely the moment an interlocutor asks you to test a definition against a surprise counterexample.',
  },
  {
    id: 'tech-arg-jonas-fear',
    title: 'Hans Jonas’s Heuristics of Fear for Planetary Technology',
    subfield: SF.SUBSTANTIVISM,
    proponent: 'Hans Jonas',
    sourceWork: 'The Imperative of Responsibility (1979), Ch. 1–2',
    premises: [
      'P1: Modern cumulative technologies (nuclear fission, genetic modification, planetary industrial emissions) generate irreversible effects spanning millennia and threatening human existence itself.',
      'P2: Our predictive science lags systematically behind our technical power to trigger planetary cascades.',
      'P3: In irreversible existential gambles, the symmetrical "nothing ventured, nothing gained" risk calculus fails because total survival outweighs marginal welfare gains.',
    ],
    bridgeRule:
      'Where catastrophic irreversible ruin is credibly possible and foresight is incomplete, worst-case prophecy must carry greater practical weight than optimistic promise.',
    conclusion:
      'Therefore, technological ethics must replace utopian progressivism with a "heuristics of fear" safeguarding the permanence of genuine human life on Earth.',
    steelmanVersion:
      'Jonas does not advocate cowardice or freezing medical care; he formalizes an asymmetric decision rule specifically for non-local, irreversible existential gambles where humanity gets only one roll of the dice.',
    classicObjection:
      'Proactionary theorists (Max More, Cass Sunstein’s critique of strong precaution) argue that focusing on speculative worst-case risks paralyzes innovations that save millions from existing poverty and disease.',
    counterReply:
      'Jonas distinguishes ordinary incremental risks—where reversible trials remain rational—from irreversible existential threats (climate tipping points, bioweapons, autonomous weapons) where "try and learn from mistakes" means nobody survives to learn.',
    seminarDebateMove:
      'Separate "everyday risk aversion" from Jonas’s strict existential asymmetry: you may bet your paycheck on a startup, never humanity’s biosphere.',
    teachingAnalogy:
      'A pilot safely tests minor cockpit software tweaks in a flight simulator, never by disabling flight controls mid-ocean over 300 passengers just to see what happens.',
  },
  {
    id: 'tech-arg-feenberg-rationalization',
    title: 'Feenberg’s Underdetermination Argument for Democratic Rationalization',
    subfield: SF.POLITICS,
    proponent: 'Andrew Feenberg',
    sourceWork: 'Questioning Technology (1999) & Transforming Technology (2002)',
    premises: [
      'P1: Scientific laws constrain which designs can work physically, yet radically underdetermine which of many viable technical configurations gets built ("ambivalence").',
      'P2: Capitalist and bureaucratic elites resolve this underdetermination through biased "technical codes" prioritizing deskilled labor control, profit, or exclusion.',
      'P3: Because technical codes stem from contingent social power rather than immutable ontology (contra Heidegger and Ellul), organized publics and users can contest and rewrite them from within.',
    ],
    bridgeRule:
      'Whenever physical engineering permits plural efficient configurations embedding divergent political values, technological reform is democratically feasible rather than futile.',
    conclusion:
      'Therefore, technology is neither a neutral tool nor an inescapable deterministic destiny, but a site of democratic struggle via subversive rationalization.',
    steelmanVersion:
      'Just as architectural safety laws and disability curb cuts became standard engineering competence rather than "anti-efficiency politics," participatory design can rebuild algorithmic and industrial systems democratically.',
    classicObjection:
      'Strict Ellulians and realists object that global market competition crushes gentler democratic alternatives unless every competitor adopts identical rules—re-subordinating design to ruthless efficiency.',
    counterReply:
      'Feenberg counters that regulatory standards (child-labor bans, clean-air scrubbers, accessibility mandates) permanently redefine what counts as "efficient" inside competitive markets rather than sitting outside them.',
    seminarDebateMove:
      'Trap both determinists and naive instrumentalists simultaneously using Feenberg’s "double critique": prove physics allows alternative boilers/networks, then ask who wrote the current standard.',
    teachingAnalogy:
      'Two bridges over the same river obey identical steel-stress equations, yet one includes wheelchair ramps and bike lanes while the other excludes pedestrians—same physics, opposing political codes.',
  },
  {
    id: 'tech-arg-collingridge',
    title: 'The Collingridge Control Dilemma Argument',
    subfield: SF.POLITICS,
    proponent: 'David Collingridge',
    sourceWork: 'The Social Control of Technology (1980), Ch. 1',
    premises: [
      'P1 (Information Problem): During an emerging technology’s flexible early phase, its systemic social consequences cannot be reliably foreseen before wide real-world interaction.',
      'P2 (Power Problem): Once widespread adoption makes social consequences unmistakable, massive sunk infrastructure, habit, and vested economic interests make radical redirection prohibitively costly.',
      'P3: Traditional technology-assessment models presume we can forecast impacts accurately early on and steer late-stage systems smoothly.',
    ],
    bridgeRule:
      'If timing knowledge and timing leverage are structurally inversely correlated under rigid megaprojects, predictive central planning fails.',
    conclusion:
      'Therefore, democratic governance must shift from impossible long-range prophecy to mandating flexible, small-scale, reversible, and easily corrigible designs.',
    steelmanVersion:
      'Even without foreseeing exact social harms in advance, societies can govern effectively by systematically penalizing irreversibility, infrastructural lock-in, and extreme capital concentration.',
    classicObjection:
      'Critics note that economies of scale and network effects (like semiconductor fabs or electrical grids) inherently favor huge, rigid investments—making "stay small and reversible" impractical for many transformative technologies.',
    counterReply:
      'Collingridge agrees scale often tempts rigidity, arguing that precisely where high lock-in cannot be avoided, independent staged monitoring, modular interfaces, and open standards must preserve exit ramps.',
    seminarDebateMove:
      'When policy speakers endlessly demand "more impact studies before regulating AI," point out Collingridge’s trap: waiting for full certainty means waiting until regulation is too late.',
    teachingAnalogy:
      'Software built in clean decoupled modules lets teams swap out a buggy payment engine overnight; monolithic spaghetti code locks the company into broken decisions for decades.',
  },
  {
    id: 'tech-arg-borgmann-device',
    title: 'Borgmann’s Device Paradigm Critique of Disengaged Abundance',
    subfield: SF.POSTPHENOMENOLOGY,
    proponent: 'Albert Borgmann',
    sourceWork: 'Technology and the Character of Contemporary Life (1984)',
    premises: [
      'P1: A modern "device" systematically conceals its mechanical infrastructure in order to deliver an instant, safe, ubiquitous, and disposable "commodity."',
      'P2: Stripping away physical skill, seasonal rhythm, and social reciprocity frees us from toil ("disburdenment") while simultaneously dissolving deep bodily engagement with reality.',
      'P3: Deep human flourishing depends on sustained discipline and communal anchoring around "focal things and practices" rather than passive commodity consumption.',
    ],
    bridgeRule:
      'When disburdenment expands unchecked from oppressive drudgery into every sphere of leisure, culture, and intimacy, human engagement hollows out.',
    conclusion:
      'Therefore, technological society must consciously bound the device paradigm to background infrastructure in order to protect focal practices.',
    steelmanVersion:
      'Borgmann welcomes indoor plumbing, antibiotics, and safe heating—he attacks not comfort itself, but letting passive one-click commodities colonize friendship, meals, music, and attention.',
    classicObjection:
      'Liberal pluralists (and Andrew Feenberg) argue Borgmann romanticizes rustic artisan labor (wood-chopping) and dismisses genuinely liberating, accessible digital creativity (online music collaboration, assistive mobility).',
    counterReply:
      'Borgmann replies that focal practices need not be rural or pre-industrial—marathon running, urban community gardens, or painstaking digital film editing all count whenever tools require skilled bodily presence rather than effortless consumption.',
    seminarDebateMove:
      'Defuse the "romantic Luddite" smear instantly by asking: "Does Borgmann oppose antibiotics or centralized water?" Answer: No—only mistaking the tap for a focal dinner table.',
    teachingAnalogy:
      'Instant freeze-dried meals free up an hour of kitchen labor (useful device), yet replacing every family Sunday dinner with solo microwave trays starves communal life (eroded focal practice).',
  },
  {
    id: 'tech-arg-simondon-hylomorphism',
    title: 'Simondon’s Refutation of Hylomorphic Technical Creation',
    subfield: SF.FRENCH_TECHNICS,
    proponent: 'Gilbert Simondon',
    sourceWork: 'On the Mode of Existence of Technical Objects (1958) & Individuation (1964)',
    premises: [
      'P1: The classical hylomorphic schema explains technical objects as an intellectual form imposed unilaterally from outside onto wholly passive, homogeneous raw matter.',
      'P2: Empirical inspection of brick-making, metallurgy, and air-cooled turbines shows matter carries latent energetic potentials and structural constraints that co-determine workable configurations.',
      'P3: Mature technical evolution ("concretization") succeeds precisely by harmonizing internal material antagonisms and coupling with an external "associated milieu" rather than piling abstract parts onto inert material.',
    ],
    bridgeRule:
      'An ontological model that erases active material mediation and synergistic self-regulation misrepresents how technical objects actually come into existence and evolve.',
    conclusion:
      'Therefore, hylomorphism must be replaced by transductive individuation and concretization, rehabilitating technical culture as genuine mediation between nature and humanity.',
    steelmanVersion:
      'Engineers never dictate arbitrary geometry onto compliant metal; successful engineering listens to material resonance, thermal expansion, and fluid dynamics until parts collaborate synergistically.',
    classicObjection:
      'Analytic artifact theorists argue designers’ conscious functional intentions still remain conceptually primary—a turbine blade doesn’t decide to cool itself without human mathematical blueprints.',
    counterReply:
      'Simondon acknowledges human invention initiates the technical schema, yet insists invention succeeds only by discovering objective physical-energetic compatibilities inherent in matter and milieu rather than commanding matter by fiat.',
    seminarDebateMove:
      'Point out Simondon’s sharp sociopolitical sting: hylomorphism is the philosophy of the overseer who never touched wet clay or hot steel.',
    teachingAnalogy:
      'You don’t force wood grain to bend at an arbitrary angle without splitting; skilled boatbuilders steam and follow the wood’s own fibrous tension.',
  },
  {
    id: 'tech-arg-delft-malfunction',
    title: 'The Analytic Malfunction Argument for Artifact Dual Nature',
    subfield: SF.ANT_ONTOLOGY,
    proponent: 'Peter Kroes, Anthonie Meijers & Maarten Franssen',
    sourceWork: '"The Dual Nature of Technical Artefacts" (2006) & Franssen (2006)',
    premises: [
      'P1: Physical sciences describe material structures, forces, and causal processes exhaustively without normative concepts of success, failure, or malfunction.',
      'P2: Every technical artifact can meaningfully malfunction—a bent clock hand fails to tell time even while obeying Newtonian mechanics flawlessly.',
      'P3: Calling an artifact broken requires referencing normative functional intentions and rational use-plans that cannot be deduced solely from physics.',
    ],
    bridgeRule:
      'Any entity whose essential identity permits objective normative evaluations ("working properly" vs. "broken") cannot be exhaustively reduced to non-normative physical properties.',
    conclusion:
      'Therefore, technical artifacts possess an irreducible dual nature uniting physical structural configurations with intentional normative functions.',
    steelmanVersion:
      'Even if two watches have identical atomic chaos inside, one built intentionally as a paperweight isn’t "broken," whereas the identical metal sold as a timepiece fails its normative function.',
    classicObjection:
      'Strict physicalists (and hard ANT symmetry advocates) contend that "broken" is merely an observer-relative human complaint projected onto an object rather than an ontological property of the artifact itself.',
    counterReply:
      'Delft philosophers respond that unlike natural rocks (where human complaint is purely accidental), an artifact’s very engineering design and social identity as a "clock" or "heart pacemaker" constitutively depends on that normative function.',
    seminarDebateMove:
      'Drop the "defective prototype" bomb: an airplane landing gear forged with a hairline crack has never once landed a plane safely, yet already *has* the normative function to land planes.',
    teachingAnalogy:
      'Nature has landslides and rust, never "broken rocks." Only human purpose splits working bridges from collapsed bridges.',
  },
  {
    id: 'tech-arg-jevons-rebound',
    title: 'Jevons’s Efficiency Rebound Argument Against Purely Technical Decarbonization',
    subfield: SF.INFRASTRUCTURE,
    proponent: 'William Stanley Jevons (applied by contemporary ecological STS)',
    sourceWork: 'The Coal Question (1865)',
    premises: [
      'P1: Engineers assume that improving energy or computational efficiency per unit of output proportionally reduces total aggregate resource consumption.',
      'P2: Higher technical efficiency lowers the effective cost per task, making profitable new uses viable and stimulating wider economic adoption.',
      'P3: Historically (from Watt steam engines to cheaper data-center FLOPs), demand expansion routinely matches or outpaces unit efficiency gains ("rebound / backfire").',
    ],
    bridgeRule:
      'Absent binding institutional limits or pricing caps, reducing marginal resource costs expands aggregate throughput rather than contracting it.',
    conclusion:
      'Therefore, engineering efficiency gains alone cannot guarantee planetary sustainability without political limits on aggregate extraction and consumption.',
    steelmanVersion:
      'Making chips 10x more energy-efficient per token dramatically cuts per-query electricity—yet simultaneously makes training gigantic frontier models and embedding AI into every mundane search economically irresistible.',
    classicObjection:
      'Ecological modernizers counter that saturated markets (e.g., home refrigerators in wealthy nations) exhibit small rebound effects, so efficiency standards still cut net emissions significantly.',
    counterReply:
      'Ecological economists grant smaller rebounds in saturated appliances, while pointing out that general-purpose technologies like compute, freight, and power remain radically unsaturated globally—reproducing Jevons dynamics cleanly.',
    seminarDebateMove:
      'Use historical data from Jevons (1865): Watt’s far more efficient steam engine made British coal consumption explode, not plummet.',
    teachingAnalogy:
      'Building a car with double the fuel efficiency often tempts commuters to move twice as far into distant suburbs and take longer weekend road trips.',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'tech-proto-classical-teleology',
    title: 'Aristotelian–Platonic Teleology & Pharmakon Diagnostic',
    subfield: SF.CLASSICAL,
    purpose:
      'Evaluate whether an emerging cognitive or productive tool strengthens internal human capacities or substitutes external crutches while displacing ethical phronēsis.',
    steps: [
      {
        phase: '1. Physis vs. Technē Boundary Check',
        operation:
          'Clarify whether the system respects self-organizing natural/biological rhythms or treats living bodies and ecosystems purely as malleable raw stock.',
        edgeCaseFailure:
          'Assuming engineered replacements automatically capture the ecological resilience of biological physis.',
      },
      {
        phase: '2. Epistēmē–Technē–Phronēsis Hierarchy',
        operation:
          'Ask what moral end (eudaimonia / civic justice) governs deployment, separating "can engineers optimize this?" from "should the polis pursue this?"',
        edgeCaseFailure:
          'Letting commercial engineering KPIs silently usurp political deliberation over ends.',
      },
      {
        phase: '3. Pharmakon Ambivalence Ledger',
        operation:
          'Map simultaneously how the tool heals biological/epistemic limits (remedy) and where dependency risks eroding internal skill (poison).',
        edgeCaseFailure:
          'Treating any cognitive tool as purely beneficial upgrade or purely corrupting poison.',
      },
      {
        phase: '4. Hypomnēsis vs. Anamnēsis Test',
        operation:
          'Verify whether users gain living dialectical mastery able to answer follow-up questions or merely memorize external cues and fluent outputs.',
        edgeCaseFailure:
          'Grading automated retrieval speed as genuine conceptual comprehension.',
      },
      {
        phase: '5. Organ-Projection & Superfluity Audit',
        operation:
          'Identify which human organ/faculty the artifact projects outward and whether the resulting freedom serves meaningful life-invention or passive bloat.',
        edgeCaseFailure:
          'Confusing endless consumer novelty with Ortega’s reflective creative self-invention.',
      },
    ],
    workedCase: {
      scenario:
        'A university deploys an AI essay-and-study companion across freshman humanities courses that auto-summarizes assigned primary texts and drafts structured thesis paragraphs on demand.',
      diagnosis:
        'Classical audit exposes a textbook Platonic pharmakon failure: while speeding information lookup (hypomnēsis), auto-summarizing short-circuits dialectical struggle with difficult arguments (anamnēsis). Aristotelians further flag inverted hierarchy—optimization of grade throughput (technē) replacing intellectual virtue and judgment (phronēsis). Redesign restricts the tool to Socratic questioning prompts rather than summary replacement.',
    },
    applyInDebateOrTeaching:
      'Use this 5-step grid to immediately elevate debates about ed-tech, note apps, or gene editing beyond superficial "pro vs. anti-progress" binaries.',
  },
  {
    id: 'tech-proto-constructivist-control',
    title: 'SCOT, Momentum & Collingridge Governance Protocol',
    subfield: SF.POLITICS,
    purpose:
      'Diagnose political lock-in, marginalized stakeholders, and realistic intervention levers across developing or mature sociotechnical systems.',
    steps: [
      {
        phase: '1. Interpretive Flexibility Mapping (SCOT)',
        operation:
          'Identify all relevant social groups—including non-dominant or excluded users—and how each defines the artifact’s problems and "working" criteria.',
        edgeCaseFailure:
          'Counting only paying investors and corporate engineers as "relevant" groups (Winner’s SCOT critique).',
      },
      {
        phase: '2. Technical Code Excavation (Feenberg)',
        operation:
          'Locate concrete standards (screen size, bandwidth assumptions, liability defaults, accessibility baselines) where social bias appears as mere engineering necessity.',
        edgeCaseFailure:
          'Accepting vendor claims that exclusionary UX or surveillance defaults are dictated purely by math or physics.',
      },
      {
        phase: '3. Momentum & Reverse Salient Check (Hughes)',
        operation:
          'Assess capital lock-in, regulatory entanglement, and bottlenecks ("reverse salients") driving path-dependence.',
        edgeCaseFailure:
          'Proposing naive "just delete the platform" bans against entrenched infrastructures without viable alternatives.',
      },
      {
        phase: '4. Collingridge Reversibility Stress-Test',
        operation:
          'Audit whether components remain modular, transparent, and reversible before mass lock-in forecloses democratic correction.',
        edgeCaseFailure:
          'Postponing all rules until catastrophic impacts occur at maximum institutional inertia.',
      },
      {
        phase: '5. Subversive Rationalization Lever',
        operation:
          'Design concrete participatory feedback channels, open protocols, or statutory codes empowering affected communities to re-script the system.',
        edgeCaseFailure:
          'Mistaking cosmetic consumer preference toggles for structural democratic ownership.',
      },
    ],
    workedCase: {
      scenario:
        'A city signs a 25-year exclusive smart-grid and automated traffic-enforcement contract burying proprietary camera analytics inside municipal streetlights.',
      diagnosis:
        'SCOT reveals pedestrians, privacy advocates, and unhoused citizens were excluded from relevant-group closure. Hughes’s momentum and Collingridge lock-in warn a 25-year proprietary hardware integration freezes democratic redress once built. Subversive rationalization demands open technical standards, modular hardware-software separation, sunset review clauses, and civilian oversight boards before installation.',
    },
    applyInDebateOrTeaching:
      'Walk policy teams through Steps 1–5 whenever evaluating municipal "smart city" vendor bids or proprietary campus platforms.',
  },
  {
    id: 'tech-proto-postphenom-hostile',
    title: 'Postphenomenological Variational Cross-Examination & Virtue Audit',
    subfield: SF.POSTPHENOMENOLOGY,
    purpose:
      'Expose hidden perceptual reductions, bodily exclusions, and long-term moral deskilling inside physical environments and persuasive interfaces.',
    steps: [
      {
        phase: '1. Schema Classification (Ihde & Verbeek)',
        operation:
          'Map whether the interface operates via embodiment, hermeneutic readout, alterity, background, cyborg fusion, immersion, or AR augmentation.',
        edgeCaseFailure:
          'Treating immersive ambient monitoring like a transparent handheld tool users can simply set aside.',
      },
      {
        phase: '2. Variational Cross-Examination (Rosenberger)',
        operation:
          'Test the exact same physical object across contrasting body types, disabilities, socioeconomic classes, and off-script uses.',
        edgeCaseFailure:
          'Evaluating ergonomics exclusively against an imaginary "average healthy affluent young adult."',
      },
      {
        phase: '3. Amplification–Reduction Balance Sheet',
        operation:
          'List what the artifact magnifies (speed, metric legibility, safety alerts) alongside what subtle sensory or social cues it strips away.',
        edgeCaseFailure:
          'Celebrating quantified dashboards while missing lost tacit judgment and ambient empathy.',
      },
      {
        phase: '4. Device vs. Focal Practice Check (Borgmann)',
        operation:
          'Evaluate whether disburdenment eliminates oppressive drudgery or displaces meaningful skilled community rituals.',
        edgeCaseFailure:
          'Automating emotionally intimate caregiving rituals purely for household throughput.',
      },
      {
        phase: '5. Technomoral Deskilling Audit (Vallor)',
        operation:
          'Verify whether repeated interaction trains human phronēsis, patience, and honesty or induces passive moral atrophy.',
        edgeCaseFailure:
          'Measuring UX success purely via "zero-friction" engagement minutes.',
      },
    ],
    workedCase: {
      scenario:
        'A hospital replaces bedside nurse check-ins with an algorithmic fall-risk dashboard and automated ceiling voice prompts telling elderly patients to stay in bed.',
      diagnosis:
        'The dashboard shifts care into opaque hermeneutic/alterity mediation, amplifying statistical fall indicators while reducing subtle facial/emotional distress cues. Rosenberger’s variational check exposes disorientation for hearing-impaired or dementia patients. Under Borgmann and Vallor, automating empathetic bedside touch risks nurse moral deskilling and alienates patients from caring focal interaction.',
    },
    applyInDebateOrTeaching:
      'Run Steps 2 and 5 on any campus building, transit station, or healthcare app to make abstract phenomenology immediately tangible.',
  },
  {
    id: 'tech-proto-simondon-ant-ontology',
    title: 'Simondonian Concretization & Dual-Nature Engineering Audit',
    subfield: SF.ANT_ONTOLOGY,
    purpose:
      'Analyze an artifact’s physical-intentional dual nature, script delegations, repairability, and systemic coupling with its ecological milieu.',
    steps: [
      {
        phase: '1. Hylomorphic vs. Associated Milieu Check (Simondon)',
        operation:
          'Determine whether components fight against their environment via fragile insulation (abstract) or collaborate synergistically with ambient forces (concrete).',
        edgeCaseFailure:
          'Designing sealed, brittle devices prone to overheating and rapid planned obsolescence.',
      },
      {
        phase: '2. Script & Anti-Program Trace (Akrich & Latour)',
        operation:
          'Document every action delegated to hardware/software constraints and predict likely user workarounds or circumventions.',
        edgeCaseFailure:
          'Blaming "stupid users" whenever predictable real-world workflows collide with naive designer scripts.',
      },
      {
        phase: '3. Dual-Nature Alignment (Kroes & Meijers)',
        operation:
          'Verify tight coupling between verified physical causal capacities and explicitly communicated normative proper functions.',
        edgeCaseFailure:
          'Promising ethical or safety functions in marketing copy that the physical mechanics cannot reliably sustain.',
      },
      {
        phase: '4. Use-Plan Transparency & Repairability (Houkes & Vermaas)',
        operation:
          'Audit whether maintenance, malfunction diagnosis, and user-plan modifications remain intelligible to local technicians and communities.',
        edgeCaseFailure:
          'Welding batteries and encrypting diagnostic ports to enforce technical alienation (Simondon).',
      },
      {
        phase: '5. Direct & Indirect Stakeholder Check (VSD)',
        operation:
          'Incorporate bystanders, repair workers, and downstream recyclers into technical specifications alongside primary buyers.',
        edgeCaseFailure:
          'Optimizing sleek aesthetics for first-day unboxing while creating unrecyclable toxic e-waste.',
      },
    ],
    workedCase: {
      scenario:
        'An agricultural equipment firm glues sealed proprietary telemetry boards onto tractors, disabling local farm repairs when minor sensors malfunction.',
      diagnosis:
        'Simondon diagnoses acute technical alienation and regression away from open ensemble maintenance; Akrich exposes anti-repair scripts projecting farmers as passive rent-paying monitors rather than skilled operators. Houkes & Vermaas show the use-plan intentionally fragments diagnosis, violating VSD duties to independent repairers and rural food resilience.',
    },
    applyInDebateOrTeaching:
      'Use this protocol for "Right to Repair" and sustainable product-design case studies in engineering ethics.',
  },
  {
    id: 'tech-proto-planetary-infra',
    title: 'Infrastructural Inversion & Planetary Footprint Audit',
    subfield: SF.INFRASTRUCTURE,
    purpose:
      'Uncover hidden data taxonomies, world-enveloping homogenization, efficiency rebound effects, and material supply chains beneath digital products.',
    steps: [
      {
        phase: '1. Infrastructural Inversion (Bowker & Star)',
        operation:
          'Flip figure and ground: bring databases, standards, cables, and moderation queues from silent background into explicit audit.',
        edgeCaseFailure:
          'Evaluating a sleek AI app solely by its front-end prompt box while ignoring upstream pipelines.',
      },
      {
        phase: '2. Classification Torque & Residual Audit',
        operation:
          'Inspect mandatory categorical taxonomies for groups forced into inaccurate "Other" buckets or penalized by rigid binary rules.',
        edgeCaseFailure:
          'Assuming legacy demographic or medical codes reflect neutral natural kinds.',
      },
      {
        phase: '3. Enveloping & Reverse Adaptation Check (Floridi & Winner)',
        operation:
          'Trace how cities, clinics, or schools must standardize physical spaces and human routines so automated agents can function.',
        edgeCaseFailure:
          'Celebrating robot autonomy without noticing the costly spatial homogenizing paid by human inhabitants.',
      },
      {
        phase: '4. Jevons Rebound Forecast',
        operation:
          'Model whether unit efficiency gains (faster inference, cheaper compute) will expand net energy, water, and bandwidth consumption.',
        edgeCaseFailure:
          'Equating "20% better chip efficiency" with "20% lower carbon emissions" absent deployment caps.',
      },
      {
        phase: '5. Supply-Chain & Cosmotechnical Justice (Crawford & Hui)',
        operation:
          'Account for mineral extraction, freshwater cooling, hidden annotation labor, and whether local cultural cosmotechnics retain sovereignty.',
        edgeCaseFailure:
          'Treating "digital cloud" workloads as zero-weight immaterial computations.',
      },
    ],
    workedCase: {
      scenario:
        'A logistics giant claims its next-gen warehouse AI "eliminates environmental waste" by cutting route fuel per package 15% while doubling same-day drone/van delivery speed.',
      diagnosis:
        'Jevons Paradox strikes immediately: halving delivery friction explodes impulse one-item orders, driving aggregate fleet energy and packaging waste higher. Floridi’s enveloping reveals neighborhood streets and worker pacing reorganized around scanner rhythms; Crawford’s material lens flags lithium-battery turnover and data-center cooling water omitted from the green PR claim.',
    },
    applyInDebateOrTeaching:
      'Deploy this protocol whenever confronting "green AI" or "frictionless cloud" claims in technology policy seminars.',
  },
];

export const addedWisdom: string[] = [
  'Aristotle subordinated technē to phronēsis: knowing how to build an artifact never settles whether building it serves human flourishing.',
  'Plato’s Phaedrus introduced the enduring pharmakon test: every memory technology simultaneously aids retrieval and risks hollowing living understanding.',
  'Kapp’s Organprojektion saw tools as unconscious anatomical metaphors—yet modern semiconductors and grids follow autonomous physical logics beyond the body.',
  'Ortega y Gasset inverted utilitarian survivalism: humanity starts making technology precisely when it invents "superfluous" worlds beyond animal necessity.',
  'In Being and Time, tools hide inside absorbed smooth activity (Zuhandenheit) and announce their world only when broken, missing, or obstructive.',
  'Heidegger’s Gelassenheit demands neither smashing machines nor worshipping them: use technical devices freely while denying them sovereignty over meaning.',
  'Mumford proved the mechanical clock—not the steam engine—synchronized industrial life, reminding us social organization can form a Megamachine without gears.',
  'Ellul’s five traits—automatism, self-augmentation, monism, universalism, autonomy—explain why solving technical side-effects with more technique deepens lock-in.',
  'Marcuse traced domination hiding inside comfortable efficiency ("one-dimensional thought"), yet preserved hope for redesigning rationality unlike fatalist critiques.',
  'Hans Jonas’s heuristics of fear establishes an asymmetric rule for planetary power: irreversible survival stakes outweigh speculative utopian gains.',
  'SCOT proves early designs display interpretive flexibility across rival social groups before closure freezes winners as "inevitable."',
  'Hughes’s technological momentum reconciles constructivism with inertia: plastic youth hardens into heavy path-dependent systems over decades.',
  'Joerges’s audit of Moses’s bridges taught STS a sharper truth: artifacts enforce structural politics even without smoking-gun malicious diaries.',
  'Collingridge’s dilemma traps governance between early ignorance and late lock-in—making reversible, modular design a primary democratic safeguard.',
  'Haraway’s cyborg refuses both disembodied "god-trick" objectivity and anti-modern organic purity in favor of accountable hybrid kinship.',
  'Ihde’s amplification-reduction law is invariant: every lens, sensor, or dashboard reveals sharper foreground detail only by concealing background context.',
  'Rosenberger’s variational cross-examination uncovers callous hostility in "ordinary" benches and rails by comparing divergent human bodies.',
  'Simondon rescued matter from passive hylomorphic slavery: genuine concretization finds energetic synergy between internal parts and an associated milieu.',
  'Stiegler inserted technical tertiary retention into Husserl’s time-consciousness: external archives pre-shape what humans perceive and remember.',
  'Yuk Hui’s cosmotechnics breaks Eurocentric universalism: diverse cultures unify cosmic and moral orders through irreducible technodiversity.',
  'Latour’s speed bump and Akrich’s scripts show moral rules survive in concrete and steel—though Delft’s dual nature reminds us physics alone never defines "broken."',
  'Bowker & Star’s infrastructural inversion turns boring taxonomies inside out, while Jevons warns that unit efficiency without limits accelerates total extraction.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'tech-script-classical',
    topic: 'Why Aristotle & Plato Still Outsmart Silicon Valley Neutrality',
    subfield: SF.CLASSICAL,
    noviceExplanation:
      'People talk as if engineering philosophy started with smartphones, yet Plato and Aristotle already nailed our two biggest blind spots 2,400 years ago. Plato warned in the Phaedrus that writing is a pharmakon—both medicine and poison: external storage lets us look informed while quietly rusting internal reasoning. Aristotle drew an even sharper boundary: craft knowledge (technē) tells a doctor how to heal or poison, or an engineer how to build a bridge, whereas ethical practical wisdom (phronēsis) asks what life and city are actually worth building. Tech gives power over means; wisdom chooses ends.',
    expertDefense:
      'Defenders of modern technocracy protest that Bacon and Descartes deliberately merged knowing and making to relieve human misery—arguing ancient teleology clung to static hierarchies. Yet Aristotelian subordination does not reject empirical engineering; it diagnoses a category error in treating scalar optimization metrics (clicks, GDP, latency) as self-justifying moral ends. Meanwhile, Derrida and Stiegler refine Plato’s critique: we cannot flee external hypomnēsis without losing civilization, so pedagogy must continually balance technical externalization with living dialectical anamnēsis.',
    socraticSequence: [
      'If a brilliant aerospace engineer knows every stress equation for wings, does physics tell her whether to build medical cargo drones or cluster-bomb missiles?',
      'When you rely on turn-by-turn GPS every day for five years, what improves—your arrival time, or your own mental map of your hometown?',
      'If an external tool speeds up answers while shrinking independent questioning, is the tool purely "improving" your intelligence or acting as a pharmakon?',
    ],
    memorableAnalogy:
      'GPS navigation makes you punctual in strange cities (remedy) while turning you helpless three blocks from home without battery (poison)—while never telling you which friend is worth visiting.',
    commonAudienceTrap:
      'Assuming Plato simply "hated books" or Aristotle despised manual labor rather than distinguishing instrumental productive skill from normative practical wisdom.',
  },
  {
    id: 'tech-script-substantivism',
    topic: 'Heidegger’s Gestell & Gelassenheit Without Neo-Luddite Caricature',
    subfield: SF.SUBSTANTIVISM,
    noviceExplanation:
      'When Heidegger writes "the essence of technology is nothing technological," students often think he hates laptops or wants everyone to move back to medieval log cabins. He doesn’t. He means modern technology isn’t just a pile of gadgets—it is a cultural lens (Gestell, or Enframing) that trains us to see forests strictly as board-feet of lumber, rivers as megawatts, and even human workers as "human resources" on standby (Bestand). His answer isn’t smashing machines; it’s Gelassenheit—using devices when practical while refusing to let efficiency dictate what counts as real.',
    expertDefense:
      'Even granting Heidegger’s ontological diagnosis, Feenberg and Ihde rightly challenge its monolithic sweep: treating ancient craft windmills and modern nuclear grids under two stark eras glosses over concrete political struggles within industrial designs. Yet preserving Heidegger’s core distinction between *correct* instrumental descriptions and deeper *unconcealment* prevents shallow policy fixes that endlessly optimize Gestell while wondering why alienation persists—complementing Ellul’s structural monism and Jonas’s intergenerational imperative of responsibility.',
    socraticSequence: [
      'When an app turns your morning walk into step-counts, calorie burns, and streak graphs, has your physical body changed—or how your walk reveals itself to you?',
      'Does calling humans "human resources" feel completely neutral, or does the phrase already nudge how an organization values people?',
      'Could someone own a smartphone and still practice Gelassenheit ("saying both yes and no"), and what would that actually look like daily?',
    ],
    memorableAnalogy:
      'Think of Gestell like wearing green-tinted sunglasses everywhere: you don’t hate individual trees, yet every forest, person, and ocean quietly shows up pre-colored as measurable standby fuel.',
    commonAudienceTrap:
      'Confusing Heidegger’s ontological critique of Enframing with anti-machine Luddism—forgetting his explicit praise of Gelassenheit ("yes and no" to technical devices).',
  },
  {
    id: 'tech-script-politics',
    topic: 'Do Artifacts Have Politics? From Winner’s Bridges to Feenberg’s Codes',
    subfield: SF.POLITICS,
    noviceExplanation:
      'The easiest cliché in tech policy is "tools are neutral—only people are good or bad." Langdon Winner blew that apart by showing physical designs silently enforce social rules: build parkway bridges too low for public buses, build mechanized tomato harvesters affordable only for mega-farms, or stake society on plutonium reactors needing armed security, and your hardware locks in political winners and losers. Better still, Andrew Feenberg shows those "technical codes" aren’t carved in stone by physics—users, disability activists, and workers can rewrite them democratically.',
    expertDefense:
      'Sophisticated critics invoke Bernward Joerges (1999) to challenge Winner’s biographical story about Robert Moses’s Long Island bridges, arguing standard civil clearance laws explained low parkways without intentional racial animus. Yet Woolgar and Cooper (1999), alongside Feenberg’s instrumentalization theory and Hughes’s technological momentum, demonstrate why Winner’s structural point survives empirical revision: social power operates through emergent infrastructural lock-in and selective "closure" regardless of single-engineer diaries—making Collingridge-style reversibility and democratic rationalization vital.',
    socraticSequence: [
      'If a city pours concrete staircases at every subway station without elevators or curb cuts, did physics force that design—or did it silently encode who counts as a "normal commuter"?',
      'Suppose later historians prove the city architect simply copied an old cheap blueprint without personal malice; do wheelchair users suddenly get into the subway?',
      'If two bridge designs obey identical engineering safety laws yet favor different commuters, why shouldn’t citizens vote on technical codes just like tax laws?',
    ],
    memorableAnalogy:
      'A staircase without a ramp never hangs a sign saying "Wheelchair Users Keep Out"—yet concrete enforces that exclusion far more reliably than most posted laws.',
    commonAudienceTrap:
      'Thinking Joerges’s archival critique of Moses’s bridges refutes artifact politics altogether, or collapsing Feenberg’s critical constructivism into "artifacts can mean anything."',
  },
  {
    id: 'tech-script-postphenom',
    topic: 'Postphenomenological Mediation, Hostile Benches & Moral Deskilling',
    subfield: SF.POSTPHENOMENOLOGY,
    noviceExplanation:
      'Instead of generalizing about "Capital-T Technology," Don Ihde and Peter-Paul Verbeek zoom in on actual tools in our hands. Every tool transforms experience along an amplification-reduction trade-off: glasses magnify sharp print while framing vision; a fetal ultrasound magnifies medical detail while turning a fetus into an actionable moral patient long before birth. Because artifacts actively invite some actions and block others—like spiked "hostile benches" deterring unhoused sleepers—designing hardware is literally doing ethics in steel and software. Meanwhile Shannon Vallor warns us not to automate away everyday patience and moral effort.',
    expertDefense:
      'Traditional analytic ethicists (Illies & Meijers) push back against Verbeek’s "composite moral agency," insisting artifacts lack phenomenal consciousness and therefore cannot bear moral blame. Verbeek cleanly concedes non-blameworthiness: speed bumps and persuasion apps possess *material moral mediation*, not autonomous Kantian guilt—shifting greater forward-looking design accountability onto engineers. Paired with Rosenberger’s variational cross-examination across multistable bodies and Vallor’s technomoral virtue framework, postphenomenology bridges micro-ergonomics with structural justice without dissolving human responsibility.',
    socraticSequence: [
      'When a hospital ultrasound screen shows a vivid moving fetus at twelve weeks, does the machine merely transmit neutral pixels—or subtly reshape the parents’ moral experience?',
      'Look at a park bench divided by metal armrests every two feet: how does that exact metal bar feel to a weary tourist versus an unhoused person trying to lie down?',
      'If an app automatically drafts every difficult empathetic apology or bereavement message for you, what happens to your own moral judgment over ten years?',
    ],
    memorableAnalogy:
      'Eyeglasses never shout moral commands, yet they change what you notice; a park-bench divider never arrests anyone, yet bolts quietly act as nocturnal security guards.',
    commonAudienceTrap:
      'Misreading Verbeek’s "moralizing technology" as claiming speed bumps or neural implants deserve prison sentences or moral blame alongside humans.',
  },
  {
    id: 'tech-script-french',
    topic: 'Simondon’s Concretization & Stiegler’s Tertiary Retention',
    subfield: SF.FRENCH_TECHNICS,
    noviceExplanation:
      'French philosophy of technics offers a mind-bending inversion: humans weren’t born complete biological geniuses who picked up tools as optional hobbies later. Following Leroi-Gourhan and Bernard Stiegler, humans evolved *with* tools—our memory leaks outside our skulls into flint axes, books, movies, and digital feeds ("tertiary retention"). And Gilbert Simondon adds that machines aren’t dead slaves stamped from abstract blueprints ("hylomorphism"); mature machines evolve toward "concretization," where parts work together seamlessly with their surroundings, like air-cooled engine fins—meaning true alienation comes from treating living technical systems as black-boxed mysteries.',
    expertDefense:
      'Analytic realists often dismiss Simondon’s "mode of existence of technical objects" as anthropomorphic vitalism, yet Simondon explicitly differentiates technical concretization from biological autopoiesis: technical objects achieve internal causal synergy only via human inventive mediation coupling them to an "associated milieu." Similarly, Stiegler’s rewrite of Husserl’s internal time-consciousness provides precise phenomenological footing for modern media politics—explaining why industrial synchronization of tertiary retention induces "proletarianization" across craft, culture, and science—while Yuk Hui pluralizes both thinkers into non-Western *cosmotechnics*.',
    socraticSequence: [
      'On an air-cooled motorcycle cylinder, those thin metal fins add structural stiffness AND bleed waste heat into passing wind—why is that smarter engineering than bolting on two separate heavy parts?',
      'If two people attend the same political rally yet spent the last year watching completely different algorithmically curated feeds, why do they literally perceive different events in the room?',
      'When consumer devices weld batteries shut and hide repair schematics, does that make users more empowered—or more alienated in Simondon’s sense?',
    ],
    memorableAnalogy:
      'Abstract assembly stacks mismatched roommates into one house; concretization turns them into an orchestra whose parts cool, brace, and amplify one another—while tertiary retention is the shared sheet music inherited across generations.',
    commonAudienceTrap:
      'Confusing Simondon’s "concretization" with making hardware physically heavier/concrete, or assuming Stiegler’s "proletarianization" means purely factory wage poverty.',
  },
  {
    id: 'tech-script-ant-ontology',
    topic: 'Bridging Latour’s Missing Masses & Delft’s Dual Nature of Artifacts',
    subfield: SF.ANT_ONTOLOGY,
    noviceExplanation:
      'Ever notice why hotel lobbies used to attach giant heavy brass weights to room keys, or why speed bumps sit outside elementary schools? Bruno Latour explains humans delegate moral rules ("slow down!", "return the key!") to durable non-human materials—and Madeleine Akrich calls those built-in behavioral expectations "scripts." Yet analytic philosophers in Delft (Kroes & Meijers) spot a puzzle Latour skips: physics alone can’t explain why a snapped brake cable is "malfunctioning"! Artifacts have a "dual nature"—simultaneously physical causal atoms and normative human use-plans.',
    expertDefense:
      'Synthesizing ANT with analytic artifact ontology dissolves false methodological wars. Latour’s generalized symmetry brilliantly uncovers distributed practical delegation and user anti-programs, yet overreaches when flattening intentionality completely into symmetrical actant networks. Conversely, Delft’s dual-nature ontology and Houkes & Vermaas’s use-plan analysis rigorously ground proper function, malfunction normativity, and rational engineering accountability—allowing Value-Sensitive Design (Friedman) to audit both physical causal constraints and indirect stakeholder norms cleanly.',
    socraticSequence: [
      'If a steel cable snaps inside a bridge, did the steel atoms violate any law of physics—or why do engineers insist something went "wrong"?',
      'Compare a speed limit sign with a concrete speed bump: which one relies purely on moral conscience, and which one translates law into automotive suspension physics?',
      'When a brand-new toaster comes off the factory floor with a broken heating coil and never once toasts bread, how do we still know its proper function is toasting?',
    ],
    memorableAnalogy:
      'Latour watches the concrete speed bump act like a sleeping police officer; the Delft philosopher reminds you only human law and engineering intent make an uneven asphalt mound count as either "working" or "broken."',
    commonAudienceTrap:
      'Assuming Latour claims speed bumps have conscious souls, or thinking physical-chemical properties alone define whether a machine is malfunctioning.',
  },
  {
    id: 'tech-script-infra',
    topic: 'Infrastructural Inversion, Jevons Rebound & Material Cloud Realism',
    subfield: SF.INFRASTRUCTURE,
    noviceExplanation:
      'Silicon Valley loves airy metaphors like "the cloud" and "frictionless AI," making digital life feel clean and weightless. Three tools shatter that illusion fast. First, Bowker & Star’s "infrastructural inversion" flips the spotlight onto boring hidden forms, disease codes, and racial buckets that silently sort bodies. Second, Luciano Floridi notes robots look clever partly because we "envelope" warehouses and cities into tidy machine grids. Third, Jevons Paradox warns that making compute or fuel more efficient per unit usually makes overall total extraction, cooling water, and emissions surge—not drop.',
    expertDefense:
      'Policy optimists routinely answer environmental and bias alarms with incremental engineering tweaks—better compression, faster inference, fairer label patches. Yet Kranzberg’s Second Law ("invention is the mother of necessity"), Jevons’s rebound mechanics, and Crawford’s material supply-chain mapping prove isolated unit efficiencies routinely trigger systemic rebound expansion unless bounded by hard institutional caps, open classification accountability, and ecological sovereignty.',
    socraticSequence: [
      'When a form gives only two gender boxes or five racial categories and dumps everyone else into "Other," is that classification merely describing reality or reshaping access to healthcare and credit?',
      'Why didn’t building an ultra-efficient LED bulb reduce total global outdoor electricity used for billboards and decorative lighting?',
      'If an autonomous warehouse robot only operates smoothly inside barcoded shelves behind fences, who adapted more to whom—the robot to our messy world, or our world to the robot’s envelope?',
    ],
    memorableAnalogy:
      'Calling AI "the cloud" is like calling a skyscraper "floating glass" while ignoring deep concrete foundations, coal mines, copper cables, and municipal zoning maps underneath.',
    commonAudienceTrap:
      'Assuming efficiency improvements automatically shrink aggregate ecological consumption (ignoring Jevons rebound) or treating infrastructure taxonomies as politically innocent.',
  },
];
