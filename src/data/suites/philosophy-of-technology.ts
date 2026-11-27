import type { PhilosophySuite } from '../../types/philosophy';

const philosophyOfTechnologySuite: PhilosophySuite = {
  id: 'philosophy-of-technology',
  code: '16',
  title: 'Philosophy of Technology',
  subtitle: 'Enframing, Technics, Mediation Theory & Sociotechnical Agency',
  group: 'Science, Tech & AI',
  guideWords: 'GESTELL — MEDIATION',
  summary:
    'Philosophy of technology interrogates how tools, infrastructures, and technical systems reshape human being, moral agency, and political life—moving from classical substantivist critiques (Heidegger’s Gestell, Ellul’s autonomous Technique) and critical theory (Winner, Feenberg) to Simondon’s concretization and postphenomenological mediation theory (Ihde, Verbeek).',
  primarySources: [
    'Martin Heidegger, "The Question Concerning Technology" (1954)',
    'Jacques Ellul, The Technological Society (1954)',
    'Gilbert Simondon, On the Mode of Existence of Technical Objects (1958)',
    'Langdon Winner, "Do Artifacts Have Politics?" (Daedalus, 1980)',
    'Albert Borgmann, Technology and the Character of Contemporary Life (1984)',
    'Don Ihde, Technology and the Lifeworld (1990)',
    'Bruno Latour, "Where Are the Missing Masses?" (1992)',
    'Bernard Stiegler, Technics and Time, 1 (1994)',
    'Andrew Feenberg, Questioning Technology (1999) & Transforming Technology (2002)',
    'Peter-Paul Verbeek, What Things Do (2005) & Moralizing Technology (2011)',
    'Shannon Vallor, Technology and the Virtues (2016)',
  ],
  etymologyLexicon: [
    {
      term: 'Gestell (Enframing)',
      transliteration: 'Ge-stell (gathering-together of setting-in-order)',
      tradition: 'Heideggerian Phenomenology',
      meaning:
        'The essence of modern technology as a challenging-forth mode of revealing that orders nature and humanity alike into calculable, disposable "standing-reserve" (Bestand).',
      source: 'Martin Heidegger, "The Question Concerning Technology" (1954)',
    },
    {
      term: 'Bestand (Standing-Reserve)',
      tradition: 'Heideggerian Phenomenology',
      meaning:
        'Things stripped of independent presence or objecthood and reduced solely to resources on standby for optimization, extraction, and switching (e.g., a river as hydroelectric power supply).',
      source: 'Martin Heidegger, "The Question Concerning Technology" (1954)',
    },
    {
      term: 'La Technique',
      tradition: 'French Sociological Philosophy of Technology',
      meaning:
        'Not merely machines, but the totality of methods rationally arrived at and pursuing absolute efficiency ("the one best way") across every sphere of human activity.',
      source: 'Jacques Ellul, The Technological Society (1954)',
    },
    {
      term: 'Concretization',
      tradition: 'French Philosophy of Technics',
      meaning:
        'The evolutionary trajectory of technical objects from abstract, externally assembled parts toward internally unified, synergistic wholes whose components simultaneously serve multiple functions within an associated milieu.',
      source: 'Gilbert Simondon, On the Mode of Existence of Technical Objects (1958)',
    },
    {
      term: 'Multistability',
      tradition: 'Postphenomenology',
      meaning:
        'The structural openness of any technical artifact to sustain multiple distinct perceptual, cultural, and practical uses without possessing a single fixed intrinsic essence.',
      source: 'Don Ihde, Technology and the Lifeworld (1990)',
    },
    {
      term: 'Epiphylogenesis',
      transliteration: 'epi (upon) + phylon (tribe/species) + genesis (origin)',
      tradition: 'Continental Philosophy of Technics',
      meaning:
        'The distinctively human evolutionary process in which acquired experience and memory are exteriorized into technical artifacts ("organized inorganic matter") and transmitted across generations outside DNA.',
      source: 'Bernard Stiegler, Technics and Time, 1 (1994)',
    },
  ],
  progressionLadder: [
    {
      tier: 'Basic',
      focus: 'Instrumentalism vs. Substantivism & Technological Politics',
      competency:
        'Distinguish the naive neutrality ("guns don’t kill") thesis from substantivism (Heidegger, Ellul) and recognize how physical designs embed political norms (Winner).',
      diagnosticCheck:
        'Can you explain why Heidegger calls the purely instrumental definition of technology "correct, yet not true"?',
    },
    {
      tier: 'Intermediate',
      focus: 'Critical Theory, Device Paradigm & Postphenomenological Relations',
      competency:
        'Contrast Borgmann’s device paradigm with focal practices, apply Feenberg’s instrumentalization/technical code, and map Ihde’s four human-technology-world relations.',
      diagnosticCheck:
        'Can you classify eyeglasses, a thermometer, an ATM, and central heating cleanly across Ihde’s embodiment, hermeneutic, alterity, and background relations?',
    },
    {
      tier: 'Advanced',
      focus: 'Mediation Theory, Delegation & Simondonian Concretization',
      competency:
        'Analyze Verbeek’s moral mediation and Latour’s scripts/delegation alongside Simondon’s critique of hylomorphism and concretization via the associated milieu.',
      diagnosticCheck:
        'Can you explain how a fetal ultrasound machine co-shapes *both* the fetus as moral patient and the expectant parent as moral decision-maker in Verbeek’s mediation theory?',
    },
    {
      tier: 'Expert',
      focus: 'Epiphylogenesis, Democratic Rationalization & Hybrid Agency',
      competency:
        'Synthesize Stiegler’s technical *pharmakon* and tertiary retention with Feenberg’s democratic rationalization, Winner’s empirical controversies (Woolgar/Joerges), and posthuman moral agency.',
      diagnosticCheck:
        'Can you articulate why Verbeek’s "composite moral agency" rejects both pure human-only moralism and flat Latourian symmetry?',
    },
  ],
  coreConcepts: [
    {
      id: 'tech-gestell',
      name: 'Heidegger’s Gestell & Standing-Reserve (Bestand)',
      tier: 'Basic',
      definition:
        'The essence of modern technology is nothing technological (no gadget), but Gestell ("Enframing"): a historical mode of revealing that challenges forth nature and humans as calculable standing-reserve.',
      mechanism:
        'Unlike ancient *poiēsis* (bringing-forth gently in cooperation with nature), modern technology *challenges forth* energy to be stored and optimized, threatening to eclipse every other mode of truth—yet recognizing Gestell as a destiny opens the "saving power."',
      primarySource: 'Martin Heidegger, "The Question Concerning Technology" (1954)',
      recallAnchor: 'Essence of technology is not a tool: it is Enframing (Gestell), turning world into Standby Resource (Bestand).',
    },
    {
      id: 'tech-ellul',
      name: 'Ellul’s Autonomous Technique',
      tier: 'Basic',
      definition:
        'Modern *Technique* is an all-encompassing rationalized drive toward maximum efficiency across economy, politics, and culture that becomes self-augmenting, monistic, and autonomous from human moral control.',
      mechanism:
        'Each technical problem generates further technical side-effects solved only by more technique ("self-augmentation"), eroding traditional human ends.',
      primarySource: 'Jacques Ellul, The Technological Society (1954)',
      recallAnchor: 'Technique is not just machines: it is efficiency-worship becoming an autonomous, self-multiplying system.',
    },
    {
      id: 'tech-winner-politics',
      name: 'Winner’s Politics of Artifacts',
      tier: 'Basic',
      definition:
        'Technological artifacts are never neutral tools; they embody political choices both through deliberate design arrangements and by inherently requiring specific regimes of authority.',
      mechanism:
        'Some technologies (like low parkway bridges or mechanical harvesters) settle social power locally; others (like plutonium energy vs. distributed solar) intrinsically favor centralized hierarchy vs. decentralization.',
      primarySource: 'Langdon Winner, "Do Artifacts Have Politics?" (Daedalus, 1980)',
      recallAnchor: 'Artifacts carry politics two ways: contingent design scripts and structural governance demands.',
    },
    {
      id: 'tech-ihde-relations',
      name: 'Ihde’s Four Postphenomenological Relations',
      tier: 'Intermediate',
      definition:
        'Artifacts mediate human experience and world along four relational schemas—embodiment, hermeneutic, alterity, and background—exhibiting multistability rather than fixed essences.',
      mechanism:
        'In embodiment, tools withdraw into bodily transparency (glasses); in hermeneutic relations, tools present readable representations (thermometer); in alterity, tools appear as quasi-others (robots); in background, they shape ambient environment.',
      primarySource: 'Don Ihde, Technology and the Lifeworld (1990)',
      recallAnchor: 'Embodiment (through) -> Hermeneutic (read) -> Alterity (with/to) -> Background (around).',
    },
    {
      id: 'tech-feenberg',
      name: 'Feenberg’s Critical Theory & Instrumentalization',
      tier: 'Intermediate',
      definition:
        'Rejecting both naive neutrality and fatalistic substantivism, Feenberg argues technical designs embed hegemonic "technical codes" that can be contested and democratized from below.',
      mechanism:
        'Primary instrumentalization decontextualizes matter into functional affordances; secondary instrumentalization re-integrates those affordances into social meanings and democratic struggles ("subversive rationalization").',
      primarySource: 'Andrew Feenberg, Questioning Technology (1999)',
      recallAnchor: 'Technology is an ambivalent battlefield, neither a neutral hammer nor an unchangeable iron cage.',
    },
    {
      id: 'tech-verbeek',
      name: 'Verbeek’s Moral Mediation Theory',
      tier: 'Advanced',
      definition:
        'Technologies do not merely connect pre-existing subjects and objects; they actively co-constitute both human subjectivity and world objectivity, thereby participating in moral agency.',
      mechanism:
        'Through amplification/reduction (perception) and invitation/inhibition (action), artifacts like obstetrical ultrasounds materialize morality and frame ethical decisions.',
      primarySource: 'Peter-Paul Verbeek, Moralizing Technology (2011)',
      recallAnchor: 'Humans and technologies co-constitute hybrid moral agency; design is ethics by material means.',
    },
    {
      id: 'tech-simondon',
      name: 'Simondon’s Concretization & Associated Milieu',
      tier: 'Expert',
      definition:
        'Technical objects evolve through "concretization," overcoming internal antagonisms among abstract sub-parts until elements collaborate synergistically with an "associated milieu" of natural forces.',
      mechanism:
        'Rejecting hylomorphism (imposing passive form onto inert matter), Simondon tracks how an air-cooled engine’s fins simultaneously dissipate heat and structurally reinforce the cylinder wall.',
      primarySource: 'Gilbert Simondon, On the Mode of Existence of Technical Objects (1958)',
      recallAnchor: 'Abstract (assembled separate parts) -> Concrete (multifunctional internal synergy + associated milieu).',
    },
  ],
  conceptualChains: [
    {
      id: 'tech-chain-essentialism',
      title: 'From Neutral Instrumentalism through Substantivism to Critical Constructivism',
      arcSummary:
        'Maps the foundational triad of 20th-century debates over whether humanity controls technology, technology controls humanity, or both co-shape each other politically.',
      steps: [
        {
          stepNumber: 1,
          label: 'The Neutrality Thesis',
          thinkerOrText: 'Common-sense Instrumentalism',
          claim: 'Tools are morally and politically inert means ("guns don’t kill, people kill") judged purely by efficiency and user intent.',
          transitionWhy: 'Collapsed once thinkers noticed infrastructures systematically favor certain forms of life and power regardless of individual goodwill.',
        },
        {
          stepNumber: 2,
          label: 'Substantivist Critique',
          thinkerOrText: 'Martin Heidegger (1954) & Jacques Ellul (1954)',
          claim: 'Technology is an autonomous cultural/ontological destiny (Gestell / Technique) that turns nature and humanity into calculable resources beyond simple user choice.',
          transitionWhy: 'Risked fatalism ("only a god can save us") and missed how marginalized users and engineers reshape specific technical designs.',
        },
        {
          stepNumber: 3,
          label: 'Political & Critical Constructivism',
          thinkerOrText: 'Langdon Winner (1980) & Andrew Feenberg (1999)',
          claim: 'Artifacts embody contestable social values ("technical codes"); democratic participation ("subversive rationalization") can redesign technologies toward emancipatory ends.',
          transitionWhy: 'Opened the door to studying micro-level material ethics in design (postphenomenology and mediation theory).',
        },
      ],
    },
    {
      id: 'tech-chain-mediation',
      title: 'The Empirical & Postphenomenological Turn: From Husserl to Moral Mediation',
      arcSummary:
        'Traces how phenomenological analysis moved from grand macro-essences ("Technology" with a capital T) to concrete human-artifact mediation.',
      steps: [
        {
          stepNumber: 1,
          label: 'Technology and the Lifeworld',
          thinkerOrText: 'Don Ihde (1990)',
          claim: 'Concrete tools transform human intentionality through four distinct experiential structures (embodiment, hermeneutic, alterity, background) and remain multistable across cultures.',
          transitionWhy: 'Established that tools never just add efficiency; they simultaneously *amplify* certain aspects of experience while *reducing* others.',
        },
        {
          stepNumber: 2,
          label: 'Scripts & Non-Human Delegation',
          thinkerOrText: 'Bruno Latour (1992); Madeleine Akrich (1992)',
          claim: 'Engineers delegate moral norms into non-human "missing masses" (speed bumps, seatbelt alarms) carrying material action-scripts.',
          transitionWhy: 'Showed ethics cannot stay solely inside human minds when concrete speed bumps enforce speed limits physically.',
        },
        {
          stepNumber: 3,
          label: 'Postphenomenological Moral Mediation',
          thinkerOrText: 'Peter-Paul Verbeek (2005, 2011)',
          claim: 'Uniting Ihde’s phenomenology with Latour’s scripts, technologies actively co-constitute moral subjects and objects, calling for "moralizing technology" democratically.',
          transitionWhy: 'Shifts ethics of technology from external "say no" prohibition to reflective *ethics by design* and cultivation of technomoral virtues (Vallor).',
        },
      ],
    },
    {
      id: 'tech-chain-technics',
      title: 'French Technics: From Organ Projection & Concretization to Epiphylogenesis',
      arcSummary:
        'Connects continental philosophies of technical individuation and human-tool co-evolution.',
      steps: [
        {
          stepNumber: 1,
          label: 'Concretization & Technical Individuality',
          thinkerOrText: 'Gilbert Simondon (1958)',
          claim: 'Technical objects are not dead tools imposed by hylomorphic willpower; they individuate toward concrete internal synergy and an associated milieu.',
          transitionWhy: 'Rehabilitated technical culture against humanist snobbery, demanding humans engage machines as mediators rather than masters or slaves.',
        },
        {
          stepNumber: 2,
          label: 'Epiphylogenesis & Prostheticity',
          thinkerOrText: 'André Leroi-Gourhan (1964) -> Bernard Stiegler (1994)',
          claim: 'Humanity has no pre-technical natural origin ("fault of Epimetheus"); flint tools and writing constitute exteriorized *tertiary retention* co-evolving with the cortex.',
          transitionWhy: 'Turns contemporary digital attention economies into an existential battle over the *pharmakon* (poison vs. remedy) of external memory.',
        },
        {
          stepNumber: 3,
          label: 'Infosphere & Re-Ontologization',
          thinkerOrText: 'Luciano Floridi (2014); Yuk Hui (2016)',
          claim: 'Digital technologies re-ontologize our environment into an "infosphere" (Floridi) while raising the question of plural *cosmotechnics* beyond Western modernization (Hui).',
          transitionWhy: 'Extends Simondon and Stiegler into planetary digital governance and culturally diverse technical trajectories.',
        },
      ],
    },
  ],
  argumentReconstructions: [
    {
      id: 'tech-arg-heidegger',
      title: 'Heidegger’s Ontological Argument Against Instrumental Neutrality',
      proponent: 'Martin Heidegger',
      sourceWork: '"The Question Concerning Technology" (1954)',
      premises: [
        'The standard anthropological/instrumental definition views technology solely as a neutral human means to an end ("something correct, yet not true").',
        'Every genuine means/cause operates within a deeper horizon of *aletheia* (unconcealment / revealing): ancient crafts cooperated with natural *physis* through *poiēsis* (bringing-forth).',
        'Modern technology reveals reality exclusively by *challenging-forth* (Herausfordern), ordering nature and human labor into calculable, optimizable "standing-reserve" (*Bestand*) under *Gestell*.',
      ],
      conclusion:
        'Therefore, treating modern technology as merely neutral tools blinds us to its deepest essence (*Gestell*), which already predetermines how beings appear to us as raw disposable resources.',
      classicObjection:
        'Andrew Feenberg (1999) and Don Ihde (1990) object that Heidegger essentializes "Technology" into one monolithic, nostalgic anti-modern bogeyman (*Gestell*), ignoring empirical differences between oppressive industrial factories, liberating medical instruments, and democratic local infrastructures.',
      counterReply:
        'Heideggerians respond that *Gestell* never meant smashing machines or hating individual gadgets—Heidegger explicitly rejects fleeing back to pre-modernity and urges *Gelassenheit* ("releasement toward things"), using technical devices while refusing their totalizing claim on what counts as real.',
    },
    {
      id: 'tech-arg-winner',
      title: 'Winner’s Structural Argument for Inherently Political Artifacts',
      proponent: 'Langdon Winner',
      sourceWork: '"Do Artifacts Have Politics?" (Daedalus 109(1), 1980)',
      premises: [
        'Technologies carry politics either contingently (when intentionally or socially designed to include/exclude specific groups, e.g., low parkway overpasses or mechanized tomato harvesters) or inherently.',
        'Certain complex socio-technical systems (e.g., plutonium nuclear reactors requiring strict security, centralized expertise, and policing against proliferation) cannot function safely without centralized hierarchical governance.',
        'Other architectures (e.g., distributed rooftop solar arrays) are structurally compatible with decentralized, egalitarian democratic control.',
      ],
      conclusion:
        'Therefore, choosing an artifact or infrastructure simultaneously chooses a political order; artifacts are material legislation rather than neutral instruments.',
      classicObjection:
        'Bernward Joerges (1999, "Do Politics Have Artefacts?") challenged Winner’s famous Robert Moses Long Island bridge example empirically, noting buses already used other parkways and standard civil engineering bridge clearances explained low overpasses without deliberate racial exclusion.',
      counterReply:
        'Steve Woolgar and later STS scholars note that even if the Moses biography was oversimplified or contested, Winner’s broader structural point holds: the mechanical tomato harvester (which objectively crushed small California farms) and high-security nuclear chains genuinely constrain social organization independently of any single engineer’s secret diary.',
    },
    {
      id: 'tech-arg-verbeek',
      title: 'Verbeek’s Composite Moral Agency Argument',
      proponent: 'Peter-Paul Verbeek',
      sourceWork: 'Moralizing Technology: Understanding and Designing the Morality of Things (2011)',
      premises: [
        'Traditional ethics restricts moral agency exclusively to autonomous, intentional, self-conscious human agents, treating tools as passive instruments.',
        'Empirical postphenomenological cases (e.g., fetal ultrasound, speed bumps, smart persuasion apps) show technologies actively reshape human perception of moral situations and invite/inhibit moral actions.',
        'Moral decisions in technological societies emerge inseparably from the *hybrid association* of human intentionality and technological mediation.',
      ],
      conclusion:
        'Therefore, moral agency is distributed across human-technology composites, requiring designers and citizens to explicitly evaluate and shape the mediating moral scripts built into artifacts.',
      classicObjection:
        'Humanist ethicists (e.g., Illies & Meijers 2009) object that artifacts lack consciousness, free will, and moral responsibility—so calling a speed bump or ultrasound a "moral agent" blurs accountability and lets irresponsible human designers off the hook.',
      counterReply:
        'Verbeek clarifies that artifacts do *not* possess autonomous human-style moral responsibility or blameworthiness; rather, they exercise *material moral mediation* within composite agency, which actually *increases* designers’ ethical responsibility for the scripts they embed.',
    },
  ],
  operationalAnalysis: {
    title: 'Sociotechnical & Postphenomenological Design Audit Protocol',
    purpose:
      'Analyze any artifact, infrastructure, or digital platform across Heideggerian, critical-constructivist, Simondonian, and postphenomenological dimensions.',
    steps: [
      {
        phase: '1. Relational Mapping (Ihde)',
        operation:
          'Determine how the artifact structures human-world relations: embodiment (transparent extension), hermeneutic (readable code/display), alterity (quasi-other), or background context.',
        edgeCaseFailure:
          'Assuming a hermeneutic dashboard (e.g., an algorithmic risk score) gives direct unmediated reality rather than an interpretation requiring trained literacy.',
      },
      {
        phase: '2. Amplification-Reduction & Invitation-Inhibition Audit (Verbeek)',
        operation:
          'List what experiential features the tool amplifies vs. suppresses, and which user behaviors it materially invites vs. inhibits through its scripts.',
        edgeCaseFailure:
          'Evaluating technology solely by efficiency metrics while ignoring what human capacities atrophy (Borgmann’s focal practices or Vallor’s moral deskilling).',
      },
      {
        phase: '3. Political & Technical Code Check (Winner & Feenberg)',
        operation:
          'Expose which social group’s interests, accessibility assumptions, and governance structures are hardened into the artifact’s "technical code," and whether democratic redesign is feasible.',
        edgeCaseFailure:
          'Naturalizing contingent commercial design choices (e.g., planned obsolescence or dark patterns) as inevitable laws of engineering.',
      },
      {
        phase: '4. Concretization & Pharmakon Review (Simondon & Stiegler)',
        operation:
          'Check whether the system achieves coherent ecological synergy with its associated milieu or produces toxic externalities/attention-capture acting as a *pharmakon* (poison vs. remedy).',
        edgeCaseFailure:
          'Treating a digital *pharmakon* purely as poison (neo-Luddite panic) or purely as remedy (Silicon Valley solutionism).',
      },
    ],
    workedCase: {
      scenario:
        'A municipal transit authority replaces human ticket collectors and open-access bus platforms with facial-recognition biometric turnstiles tied to dynamic surge-pricing apps.',
      diagnosis:
        'Heideggerian diagnosis: commuters and urban movement are further ordered as measurable *Bestand* (standing-reserve) inside optimization loops. Postphenomenological mapping (Ihde/Verbeek): the turnstile mediates via background surveillance and hermeneutic identity-scoring, inhibiting spontaneous unbanked access while inviting frictionless throughput for registered smartphone users. Critical theory (Winner/Feenberg): the "technical code" embeds surveillance capitalism and excludes undocumented or unbanked riders under the veneer of "neutral efficiency." Democratic rationalization would replace exclusionary biometrics with flat-fare, open-access, privacy-preserving infrastructure.',
    },
  },
  wisdomOutline: [
    'Heidegger’s core warning: the greatest danger of technology is not that machines break or kill us, but that *Gestell* blinds us to any reality beyond optimized resource (*Bestand*).',
    'Ellul’s *Technique* targets rationalized efficiency-systems (bureaucracy, advertising, algorithms) just as much as physical hardware.',
    'Winner proves hardware is politics by other means: bridges, harvesters, and energy grids structurally distribute power.',
    'Borgmann contrasts "things" that demand bodily engagement and community (a wood-burning hearth) with "devices" that conceal machinery behind effortless commodities (central heat).',
    'Feenberg rescues agency from fatalism: technologies are underdetermined by physics—social struggle writes and rewrites the "technical code."',
    'Ihde’s multistability defeats technological determinism: the same artifact (from typewriter to SMS) becomes radically different things across human practices.',
    'Verbeek unites phenomenology and ethics: because tools shape our moral choices anyway, failing to design ethics *into* artifacts is itself a moral failure.',
  ],
  connectionsAndPatterns: {
    recurringPatterns: [
      {
        name: 'Neutral Means vs. Value-Laden Mediation',
        mechanics:
          'Every school of philosophy of technology begins by dismantling the naive instrumentalist myth that tools merely transmit pre-existing human intentions without transforming them.',
      },
      {
        name: 'Autonomy vs. Democratic Control',
        mechanics:
          'Ellul and early Heidegger depict technology as an unstoppable macro-force; Feenberg, Winner, and Verbeek seek concrete points of design intervention and democratic agency.',
      },
      {
        name: 'Exteriorization & Prostheticity',
        mechanics:
          'From Kapp’s organ projection and Ihde’s embodiment to Stiegler’s epiphylogenesis, tools are not merely outside humanity—humanity constitutes itself through technical exteriorization.',
      },
    ],
    crossConnections: [
      {
        targetSuiteId: 'phenomenology',
        targetSuiteTitle: 'Phenomenology',
        bridgeConcept: 'Ready-to-Hand (Zuhandenheit) & Intentionality',
        structuralParallel:
          'Ihde’s embodiment relations and Heidegger’s *Gestell* directly develop *Being and Time*’s hammer analysis (equipment withdrawing in smooth use vs. breakdown).',
      },
      {
        targetSuiteId: 'cognitive-science',
        targetSuiteTitle: 'Cognitive Science',
        bridgeConcept: 'Extended Mind & Scaffolded Cognition',
        structuralParallel:
          'Stiegler’s tertiary retention and Ihde’s embodiment/hermeneutic tools converge directly with Clark & Chalmers’s extended cognition and Menary’s cognitive integration.',
      },
      {
        targetSuiteId: 'philosophy-of-ai',
        targetSuiteTitle: 'Philosophy of AI',
        bridgeConcept: 'Sociotechnical Agency & Algorithms',
        structuralParallel:
          'Verbeek’s composite agency and Winner’s embedded politics lay the conceptual groundwork for analyzing autonomous AI systems and algorithmic governance.',
      },
      {
        targetSuiteId: 'social-philosophy',
        targetSuiteTitle: 'Social Philosophy',
        bridgeConcept: 'Critical Theory & Technical Codes',
        structuralParallel:
          'Feenberg’s critical theory of technology adapts Frankfurt School (Marcuse, Habermas) critiques of instrumental reason directly into engineering design codes.',
      },
    ],
  },
  keyDistractors: [
    {
      id: 'tech-dist-gestell',
      trapName: 'Gestell as Hardware Collection',
      confusedPair: 'Heidegger’s "Essence of Technology" (Gestell) vs. Technological Devices',
      whySmartLearnersFallForIt:
        'Ordinarily, the "essence" of chairs is chairness or physical carpentry.',
      exactDistinction:
        'Heidegger insists "the essence of technology is by no means anything technological": Gestell is a historical *mode of revealing* (Enframing), not a factory, smartphone, or pile of gears.',
    },
    {
      id: 'tech-dist-technique',
      trapName: 'Ellul’s Technique ≠ Mere Machines',
      confusedPair: 'La Technique vs. Industrial Machinery',
      whySmartLearnersFallForIt:
        'Translating *technique* into English sounds like "technology" or hardware.',
      exactDistinction:
        'Ellul explicitly states machines are only one small part of *la technique*, which encompasses standardized human methods—Taylorist management, standardized testing, propaganda, and bureaucratic efficiency.',
    },
    {
      id: 'tech-dist-embodiment-hermeneutic',
      trapName: 'Embodiment vs. Hermeneutic Relations',
      confusedPair: 'Ihde’s `(I - tech) -> world` vs. `I -> (tech - world)`',
      whySmartLearnersFallForIt:
        'Both are visual/perceptual instruments (glasses vs. microscope/thermometer).',
      exactDistinction:
        'In embodiment relations (eyeglasses, blind person’s cane), the tool becomes quasi-transparent *through* which we perceive; in hermeneutic relations (thermometer dial, fMRI heatmap), we *read and interpret* an opaque representation on the device.',
    },
    {
      id: 'tech-dist-simondon-hylomorphism',
      trapName: 'Simondon’s Critique of Hylomorphism',
      confusedPair: 'Concretization vs. Hylomorphic Assembly',
      whySmartLearnersFallForIt:
        'Engineers clearly design blueprints and shape raw metal.',
      exactDistinction:
        'Simondon critiques hylomorphism (the master imposing passive form on inert matter from outside) because genuine technical concretization discovers active internal material synergies and energy exchanges with an associated milieu.',
    },
    {
      id: 'tech-dist-borgmann',
      trapName: 'Device Paradigm ≠ Anti-Comfort Asceticism',
      confusedPair: 'Albert Borgmann’s Critique of Devices vs. Total Rejection of Tools',
      whySmartLearnersFallForIt:
        'Contrasting a hearth with central heating sounds like romantic primitivism.',
      exactDistinction:
        'Borgmann does not urge smashing modern medicine or plumbing; he calls for *relegating* mere background devices to their proper instrumental place while protecting space for *focal things and practices* (shared meals, running, music).',
    },
  ],
  questions: [
    // BASIC (Q1 - Q12)
    {
      id: 'tech-q01',
      number: 1,
      tier: 'Basic',
      topic: 'Heidegger: Essence of Technology',
      sourceAnchor: 'Martin Heidegger, "The Question Concerning Technology" (1954)',
      stem: 'Why does Martin Heidegger open "The Question Concerning Technology" by declaring that "the essence of technology is by no means anything technological"?',
      options: [
        'Because machines do not obey physical laws',
        'Because Heidegger believed factories were optical illusions',
        'Because technology’s deepest essence is not a tool or machine, but *Gestell* (Enframing)—a historical mode of revealing beings as calculable standing-reserve',
        'Because only ancient Greek pottery counts as real technology',
      ],
      correctIndex: 2,
      correctExplanation:
        'Just as the essence of a tree is not itself a tree, the essence of modern technology is not a collection of devices; it is *Gestell*, the ontological horizon through which reality reveals itself solely as raw resource.',
      distractorAnalysis: {
        0: {
          trapName: 'Physics Denial',
          whyTempting: 'Heidegger critiques modern mathematical physics.',
          refutation: 'Heidegger does not deny physical laws; he analyzes how modern science presupposes *Gestell*’s calculable framing.',
        },
        1: {
          trapName: 'Idealist Caricature',
          whyTempting: 'Ontological analysis sounds abstract.',
          refutation: 'Heidegger uses concrete examples like hydroelectric dams on the Rhine and coal extraction.',
        },
        3: {
          trapName: 'Historical Reversal',
          whyTempting: 'Heidegger contrasts ancient *technē* with modern machinery.',
          refutation: 'Ancient *technē* was a mode of *poiēsis*, whereas modern technology is uniquely *Gestell*.',
        },
      },
    },
    {
      id: 'tech-q02',
      number: 2,
      tier: 'Basic',
      topic: 'Standing-Reserve (Bestand)',
      sourceAnchor: 'Martin Heidegger, "The Question Concerning Technology" (1954)',
      stem: 'In Heidegger’s contrast between an old wooden bridge crossing the Rhine and a modern hydroelectric power plant built into the Rhine, what does the river become under the hydroelectric plant?',
      options: [
        'A sacred Homeric deity',
        '*Bestand* (standing-reserve)—ordered and locked into a grid merely as water-pressure supplier on standby for electrical output',
        'An autonomous moral agent with legal voting rights',
        'A purely private dream inside the engineer’s mind',
      ],
      correctIndex: 1,
      correctExplanation:
        'Whereas the wooden bridge joins the riverbanks and lets the river remain a river, the hydroelectric plant dams the Rhine into *Bestand*—even turning the river’s scenery into a resource "on call" for tourism.',
      distractorAnalysis: {
        0: {
          trapName: 'Poetic Nostalgia Misplacement',
          whyTempting: 'Heidegger cites Hölderlin’s hymn *The Rhine*.',
          refutation: 'Hölderlin’s poetic Rhine is precisely what *Gestell* threatens to eclipse by reducing the river to power supply.',
        },
        2: {
          trapName: 'Rights-of-Nature Anachronism',
          whyTempting: 'Modern environmental law grants rivers legal personhood.',
          refutation: 'Heidegger’s point is that modern technology strips the river even of traditional *objecthood*, reducing it to fungible *Bestand*.',
        },
        3: {
          trapName: 'Subjectivism Trap',
          whyTempting: 'Enframing sounds purely mental.',
          refutation: 'For Heidegger, *Gestell* is a world-disclosing historical destiny, not an individual’s private daydream.',
        },
      },
    },
    {
      id: 'tech-q03',
      number: 3,
      tier: 'Basic',
      topic: 'Instrumental vs. Anthropological Definition',
      sourceAnchor: 'Martin Heidegger, "The Question Concerning Technology" (1954)',
      stem: 'How does Heidegger evaluate the commonsense definition of technology as "a means to an end" and "a human activity"?',
      options: [
        'He rejects it as factually false',
        'He declares it the complete and final philosophical truth',
        'He calls it "uncannily correct," yet warns it is *not yet true* because it leaves technology’s deeper essence as revealing concealed and delivers us helplessly to it as supposedly neutral',
        'He attributes it exclusively to Karl Marx',
      ],
      correctIndex: 2,
      correctExplanation:
        'Heidegger distinguishes mere *correctness* (Richtigkeit) from deeper *truth* (Wahrheit / aletheia): defining tools as neutral human means accurately describes surface facts while leaving us blind to how *Gestell* already governs our ends.',
      distractorAnalysis: {
        0: {
          trapName: 'Surface Denial',
          whyTempting: 'Heidegger argues against instrumentalism.',
          refutation: 'He explicitly concedes the instrumental definition is *correct* for both ancient and modern tools—it just misses the essence.',
        },
        1: {
          trapName: 'Instrumentalist Collapse',
          whyTempting: 'The sentence begins by affirming correctness.',
          refutation: 'Heidegger’s entire essay turns on moving beyond mere correctness to unconcealment.',
        },
        3: {
          trapName: 'Misattribution',
          whyTempting: 'Marx analyzed industrial means of production.',
          refutation: 'Heidegger presents the instrumental-anthropological definition as universal everyday common sense.',
        },
      },
    },
    {
      id: 'tech-q04',
      number: 4,
      tier: 'Basic',
      topic: 'Jacques Ellul’s La Technique',
      sourceAnchor: 'Jacques Ellul, The Technological Society (1954)',
      stem: 'What does Jacques Ellul mean by *la technique* in *The Technological Society*?',
      options: [
        'The totality of methods rationally arrived at and aimed at absolute efficiency in every domain of human life (economic, administrative, psychological, mechanical)',
        'Exclusively heavy steam engines and steel factories',
        'Classical oil painting brushstrokes',
        'Spontaneous, inefficient human play',
      ],
      correctIndex: 0,
      correctExplanation:
        'Ellul expands *technique* beyond hardware to encompass scientific management, bureaucracy, propaganda, education, and data analytics—any domain subordinated to finding "the one best means."',
      distractorAnalysis: {
        1: {
          trapName: 'Hardware Narrowing',
          whyTempting: '"Technological" usually means machines.',
          refutation: 'Ellul explicitly warns against equating *la technique* only with machines, noting organizational and psychological techniques are even more pervasive.',
        },
        2: {
          trapName: 'Artistic Homonym',
          whyTempting: '"Technique" in art means craft skill.',
          refutation: 'Artistic personal craft resists universal standardized algorithmic efficiency.',
        },
        3: {
          trapName: 'Direct Opposite',
          whyTempting: 'None.',
          refutation: 'Unstructured play is the antithesis of Ellul’s efficiency-driven *technique*.',
        },
      },
    },
    {
      id: 'tech-q05',
      number: 5,
      tier: 'Basic',
      topic: 'Winner: Do Artifacts Have Politics?',
      sourceAnchor: 'Langdon Winner, "Do Artifacts Have Politics?" (1980)',
      stem: 'Why did Langdon Winner point to the mechanized mechanical tomato harvester adopted in California agriculture alongside Robert Moses’s Long Island parkway bridges?',
      options: [
        'To prove machines spontaneously vote in elections',
        'To argue mechanical harvesters reduced farm productivity',
        'To illustrate how technical designs can settle social distributions of power—such as favoring massive corporate farms over small family growers by requiring vast capital and tougher genetic tomato breeds',
        'To claim only software algorithms can affect society',
      ],
      correctIndex: 2,
      correctExplanation:
        'Winner documented how UC-engineered mechanical tomato harvesters—co-developed with stiffer-skinned tomato varieties—made small-acreage farming economically unviable, illustrating political consequences embedded in hardware design.',
      distractorAnalysis: {
        0: {
          trapName: 'Absurd Literalism',
          whyTempting: 'Title says "Artifacts Have Politics."',
          refutation: 'Winner means artifacts embody and stabilize *power relations and social orderings*, not legal suffrage.',
        },
        1: {
          trapName: 'Efficiency Reversal',
          whyTempting: 'Critics often bash machines as ineffective.',
          refutation: 'The harvester worked *too* effectively for large agribusinesses, displacing thousands of workers and small farms.',
        },
        3: {
          trapName: 'Digital Anachronism',
          whyTempting: 'Contemporary bias toward algorithms.',
          refutation: 'Winner’s 1980 examples are deliberately concrete physical civil-engineering and agricultural machines.',
        },
      },
    },
    {
      id: 'tech-q06',
      number: 6,
      tier: 'Basic',
      topic: 'Technological Determinism vs. Social Construction',
      sourceAnchor: 'Wiebe Bijker, Thomas Hughes & Trevor Pinch (1987)',
      stem: 'What core thesis distinguishes Social Construction of Technology (SCOT) from strict "technological determinism"?',
      options: [
        'SCOT holds that technology evolves autonomously according to internal laws of physics and dictates social change unilaterally',
        'SCOT denies that physical materials have any constraints',
        'SCOT argues that relevant social groups, controversies, and interpretive flexibility actively shape which technical designs stabilize and succeed',
        'Technological determinism claims users invent every machine’s meaning arbitrarily',
      ],
      correctIndex: 2,
      correctExplanation:
        'Against technological determinism (where technology autonomously drives history), Pinch and Bijker’s SCOT model traces how competing social groups (e.g., young athletic men vs. women/older riders in the early high-wheeler vs. safety bicycle) negotiate interpretive flexibility until closure.',
      distractorAnalysis: {
        0: {
          trapName: 'Exact Position Swap',
          whyTempting: 'Defines technological determinism instead of SCOT.',
          refutation: 'Unilateral autonomous technical drive defines *technological determinism*, the exact doctrine SCOT opposes.',
        },
        1: {
          trapName: 'Idealistic Strawman',
          whyTempting: 'Social constructivism sounds anti-material.',
          refutation: 'Mature SCOT acknowledges physical affordances while showing social choices select among viable technical options.',
        },
        3: {
          trapName: 'Determinism Inversion',
          whyTempting: 'None.',
          refutation: 'Arbitrary user reinterpretation describes radical *interpretive flexibility*, the opposite of determinism.',
        },
      },
    },
    {
      id: 'tech-q07',
      number: 7,
      tier: 'Basic',
      topic: 'Borgmann’s Device Paradigm',
      sourceAnchor: 'Albert Borgmann, Technology and the Character of Contemporary Life (1984)',
      stem: 'In Albert Borgmann’s philosophy of technology, how does a "device" (like a central thermostat heating system) differ from a "focal thing" (like a family wood-burning hearth)?',
      options: [
        'A device is always broken, whereas a focal thing never requires maintenance',
        'A focal thing can only exist before electricity was invented',
        'A device splits hidden machinery from effortless, commodified availability (heat at a button press), whereas a focal thing demands bodily engagement, skill, and communal ritual',
        'Devices promote deeper community bonding than shared acoustic instruments',
      ],
      correctIndex: 2,
      correctExplanation:
        'Borgmann diagnoses the "device paradigm": devices hide their complex background mechanisms to deliver instant disburdened commodities, shrinking active skilled engagement and shared focal practices (like cooking from scratch or playing music together).',
      distractorAnalysis: {
        0: {
          trapName: 'Reliability Confusion',
          whyTempting: 'Wood hearths require chopping wood.',
          refutation: 'Devices are typically *hyper-reliable* and effortless—their existential flaw is disburdening us out of meaningful bodily and social practice.',
        },
        1: {
          trapName: 'Luddite Primitivism',
          whyTempting: 'Hearth example looks pre-modern.',
          refutation: 'Borgmann’s paradigm focal practices include modern running shoes on trails, grand pianos, and gourmet home kitchens.',
        },
        3: {
          trapName: 'Exact Inversion',
          whyTempting: 'Convenience frees time.',
          refutation: 'Borgmann argues passive consumption of disburdened device commodities erodes communal focus.',
        },
      },
    },
    {
      id: 'tech-q08',
      number: 8,
      tier: 'Basic',
      topic: 'Heidegger’s "Saving Power"',
      sourceAnchor: 'Martin Heidegger, "The Question Concerning Technology" (1954)',
      stem: 'When Heidegger quotes Hölderlin—"But where danger is, grows the saving power also"—what does he mean in the context of modern technology?',
      options: [
        'Precisely by confronting *Gestell*’s totalizing danger as one historical mode of revealing rather than an eternal metaphysical absolute, humanity can awaken to *poiēsis* and adopt *Gelassenheit* (releasement)',
        'Technology will automatically solve climate change through faster factories',
        'We must destroy every electrical grid globally by force',
        'Only computers can write poetry',
      ],
      correctIndex: 0,
      correctExplanation:
        'Heidegger argues we cannot defeat technology by smashing tools or surrendering blindly; recognizing *Gestell* as a *destining* of revealing (not human mastery, nor eternal fate) frees us into a reflective, meditative relation (*Gelassenheit*).',
      distractorAnalysis: {
        1: {
          trapName: 'Techno-Optimism Projection',
          whyTempting: 'Sounds like technology fixes its own harms.',
          refutation: 'More optimization inside *Gestell* deepens the danger rather than revealing the saving power.',
        },
        2: {
          trapName: 'Neo-Luddite Misreading',
          whyTempting: 'Critique of modern technology sounds Luddite.',
          refutation: 'Heidegger explicitly disavows cursing technology as the work of the devil or retreating from modern tools.',
        },
        3: {
          trapName: 'AI Poetry Anachronism',
          whyTempting: 'Heidegger contrasts poetry (*poiēsis*) with tech.',
          refutation: 'Heidegger elevates human poetic dwelling against computational automation.',
        },
      },
    },
    {
      id: 'tech-q09',
      number: 9,
      tier: 'Basic',
      topic: 'Ihde’s Embodiment Relations',
      sourceAnchor: 'Don Ihde, Technology and the Lifeworld (1990)',
      stem: 'Which artifact exemplifies Don Ihde’s *embodiment relation*, schematized as `(I - technology) -> world`?',
      options: [
        'A digital wall thermometer displaying "72°F"',
        'A humanoid chatbot conversing directly with the user',
        'A pair of eyeglasses or a blind person’s walking cane that withdraws from focal attention to extend bodily perception directly onto the world',
        'An automated basement furnace running silently in the background',
      ],
      correctIndex: 2,
      correctExplanation:
        'In embodiment relations, the artifact is incorporated into the user’s bodily schema and becomes quasi-transparent—we look *through* glasses at the page rather than looking *at* the lenses.',
      distractorAnalysis: {
        0: {
          trapName: 'Hermeneutic Swap',
          whyTempting: 'Both glasses and thermometers aid perception.',
          refutation: 'Reading "72°F" is a *hermeneutic* relation `I -> (tech - world)` requiring symbolic decoding.',
        },
        1: {
          trapName: 'Alterity Swap',
          whyTempting: 'Chatbots mediate interaction.',
          refutation: 'Engaging a chatbot as a quasi-other exemplifies an *alterity* relation `I -> tech (- world)`.',
        },
        3: {
          trapName: 'Background Swap',
          whyTempting: 'Glasses fade into background awareness.',
          refutation: 'A furnace operates in the *ambient background* without being directly bodily wielded toward focal objects.',
        },
      },
    },
    {
      id: 'tech-q10',
      number: 10,
      tier: 'Basic',
      topic: 'Ihde’s Hermeneutic Relations',
      sourceAnchor: 'Don Ihde, Technology and the Lifeworld (1990)',
      stem: 'What characterizes Don Ihde’s *hermeneutic relation* `I -> (technology - world)`?',
      options: [
        'The user incorporates a physical hammer directly into muscle memory',
        'The technology provides a representational display or readout (such as a mercury thermometer, Geiger counter, or fMRI scan) that the user must *interpret/read* to grasp a hidden aspect of the world',
        'The technology runs invisibly in the walls without any user attention',
        'The user treats an arcade game as an opponent',
      ],
      correctIndex: 1,
      correctExplanation:
        'Hermeneutic relations require skilled interpretation of an artifact’s signs or visualizations: you read the gauge, graph, or medical scan rather than feeling the temperature or radiation directly.',
      distractorAnalysis: {
        0: {
          trapName: 'Embodiment Swap',
          whyTempting: 'Heidegger’s hammer is famous.',
          refutation: 'Wielding a hammer is a classic *embodiment* relation.',
        },
        2: {
          trapName: 'Background Relation',
          whyTempting: 'Silent infrastructure shapes life.',
          refutation: 'Invisible background climate control is a *background* relation, whereas hermeneutic tools demand focal reading.',
        },
        3: {
          trapName: 'Alterity Relation',
          whyTempting: 'Games show screens.',
          refutation: 'Facing an arcade opponent as an interactive "other" illustrates an *alterity* relation.',
        },
      },
    },
    {
      id: 'tech-q11',
      number: 11,
      tier: 'Basic',
      topic: 'Technological Somnambulism',
      sourceAnchor: 'Langdon Winner, The Whale and the Reactor (1986)',
      stem: 'What did Langdon Winner mean by diagnosing modern society with "technological somnambulism"?',
      options: [
        'Sleepwalking willingly into profound reconstructions of human life, cities, work, and community made possible by new technologies without deliberate public political reflection',
        'Factory workers sleeping on night shifts',
        'Using melatonin sleep-tracking wearables',
        'Banning smartphones from bedrooms',
      ],
      correctIndex: 0,
      correctExplanation:
        'Winner observed that societies ask only narrow "how does it work?" or "does it boost GDP?" questions while sleepwalking through transformative shifts in citizenship, privacy, and everyday existence.',
      distractorAnalysis: {
        1: {
          trapName: 'Literal Sleep',
          whyTempting: 'Somnambulism literally means sleepwalking.',
          refutation: 'Winner uses sleepwalking metaphorically for civic/political unreflectiveness.',
        },
        2: {
          trapName: 'Gadget Literalism',
          whyTempting: 'Sleep tech exists today.',
          refutation: 'Winner coined the phrase in 1986 regarding broad industrial/infrastructural transformations.',
        },
        3: {
          trapName: 'Digital Wellness Advice',
          whyTempting: 'Modern parenting tips.',
          refutation: 'Winner’s diagnosis concerns democratic political philosophy, not sleep hygiene.',
        },
      },
    },
    {
      id: 'tech-q12',
      number: 12,
      tier: 'Basic',
      topic: 'Ernst Kapp’s Organ Projection',
      sourceAnchor: 'Ernst Kapp, Elements of a Philosophy of Technology (1877)',
      stem: 'In the nineteenth-century founding of philosophy of technology, what central thesis did Ernst Kapp propose in *Grundlinien einer Philosophie der Technik* (1877)?',
      options: [
        'Tools and infrastructures begin as unconscious "organ projections"—extending human anatomical structures and nervous systems (e.g., hammer as clenched fist, telegraph network as nervous system)',
        'Human tools are arbitrary divine gifts unrelated to anatomy',
        'Digital computers preceded stone axes',
        'Human hands evolved *after* industrial steam turbines',
      ],
      correctIndex: 0,
      correctExplanation:
        'Kapp coined *Philosophie der Technik* and interpreted early artifacts as externalized projections of human bodily organs (cameras mirroring eyes, levers mirroring forearm joints, telegraphs mirroring nerves).',
      distractorAnalysis: {
        1: {
          trapName: 'Anti-Naturalist Reversal',
          whyTempting: 'Prometheus myths call fire a divine gift.',
          refutation: 'Kapp anchored technology directly in human physiology and anatomy.',
        },
        2: {
          trapName: 'Chronological Absurdity',
          whyTempting: 'None.',
          refutation: 'Lithic tools precede digital computers by millions of years.',
        },
        3: {
          trapName: 'Evolutionary Inversion',
          whyTempting: 'Stiegler discusses co-evolution.',
          refutation: 'Homo sapiens hands existed long before the Industrial Revolution.',
        },
      },
    },

    // INTERMEDIATE (Q13 - Q25)
    {
      id: 'tech-q13',
      number: 13,
      tier: 'Intermediate',
      topic: 'Ihde’s Multistability',
      sourceAnchor: 'Don Ihde, Technology and the Lifeworld (1990) & Postphenomenology (1993)',
      stem: 'What does Don Ihde’s concept of *multistability* reveal about artifacts (illustrated by Necker cube perceptions, Sardinian archery bows, or SMS texting)?',
      options: [
        'No technology has a single fixed essence or predetermined use; the same materiality can stabilize into genuinely different, yet bounded, cultural and perceptual uses',
        'Artifacts break easily unless bolted to concrete',
        'Any artifact can effortlessly perform any physically impossible function',
        'Software updates always erase user data',
      ],
      correctIndex: 0,
      correctExplanation:
        'Just as a Necker cube flips stably between two 3D orientations (not infinite arbitrary shapes), an artifact like SMS—built for telecom engineers’ status alerts—stabilized unexpectedly as mass interpersonal messaging, showing constrained openness.',
      distractorAnalysis: {
        1: {
          trapName: 'Mechanical Stability Pun',
          whyTempting: '"Stability" sounds structural.',
          refutation: 'Multistability denotes multiple *phenomenological/functional stabilities* across human practices.',
        },
        2: {
          trapName: 'Pure Plasticity Exaggeration',
          whyTempting: 'Critics equate multistability with "anything goes."',
          refutation: 'Ihde insists material design *constrains* possible stabilities (a hammer cannot function well as a telescope).',
        },
        3: {
          trapName: 'IT Support Distractor',
          whyTempting: 'None.',
          refutation: 'Unrelated to software backups.',
        },
      },
    },
    {
      id: 'tech-q14',
      number: 14,
      tier: 'Intermediate',
      topic: 'Feenberg’s Technical Code',
      sourceAnchor: 'Andrew Feenberg, Transforming Technology (2002)',
      stem: 'In Andrew Feenberg’s critical theory of technology, what is a "technical code"?',
      options: [
        'C++ or Python source code compiled on a server',
        'A taken-for-granted engineering rule or design standard that translates a dominant social value or power interest (e.g., deskilling labor, able-bodied ergonomics) directly into neutral-looking technical specifications',
        'An encrypted military password',
        'An eternal Platonic law of thermodynamics',
      ],
      correctIndex: 1,
      correctExplanation:
        'Feenberg shows how historical social choices—like 19th-century factory owners building machines scaled for low-paid children or excluding wheelchairs via stair-only entrances—get baked invisibly into "purely technical" standards.',
      distractorAnalysis: {
        0: {
          trapName: 'Software Literalism',
          whyTempting: '"Code" immediately evokes programming.',
          refutation: 'Feenberg’s *technical code* is a sociotechnical norm materialized in boilers, buildings, software, and industrial tools alike.',
        },
        2: {
          trapName: 'Cryptography Detour',
          whyTempting: '"Code" also means cipher.',
          refutation: 'Technical codes are public, normalized design standards, not secret ciphers.',
        },
        3: {
          trapName: 'Naturalization Fallacy',
          whyTempting: 'Technical codes pretend to be natural necessity.',
          refutation: 'Feenberg’s entire point is unmasking their contingent historical/political origins so they can be contested.',
        },
      },
    },
    {
      id: 'tech-q15',
      number: 15,
      tier: 'Intermediate',
      topic: 'Feenberg’s Two-Level Instrumentalization',
      sourceAnchor: 'Andrew Feenberg, Questioning Technology (1999), Ch. 9',
      stem: 'How does Andrew Feenberg’s "instrumentalization theory" synthesize Heideggerian/Ellulian abstraction with social-constructivist design?',
      options: [
        'It distinguishes *primary instrumentalization* (decontextualizing natural objects into manipulable functional affordances) from *secondary instrumentalization* (re-embedding and realizing those affordances inside concrete social, ethical, and aesthetic worlds)',
        'It splits technology into pure physics (good) and society (evil)',
        'It claims primary school children design better reactors than engineers',
        'It completely denies that technology alters natural ecosystems',
      ],
      correctIndex: 0,
      correctExplanation:
        'Feenberg credits Heidegger/Ellul for spotting *primary* decontextualizing reduction, yet shows real technologies exist only via *secondary* social re-contextualization—where democratic values can intervene to reshape design.',
      distractorAnalysis: {
        1: {
          trapName: 'Naive Dualism',
          whyTempting: 'Two levels look like science vs. society.',
          refutation: 'Both primary and secondary instrumentalizations operate *within* every real sociotechnical device.',
        },
        2: {
          trapName: 'Terminology Pun',
          whyTempting: '"Primary" and "secondary."',
          refutation: 'Refers to analytical levels of technical constitution, not school grades.',
        },
        3: {
          trapName: 'Ecological Denial',
          whyTempting: 'None.',
          refutation: 'Feenberg explicitly uses environmental regulations (e.g., catalytic converters) as key examples of secondary instrumentalization.',
        },
      },
    },
    {
      id: 'tech-q16',
      number: 16,
      tier: 'Intermediate',
      topic: 'Latour’s Scripts & Delegation',
      sourceAnchor: 'Bruno Latour, "Where Are the Missing Masses?" (1992)',
      stem: 'Why does Bruno Latour call a concrete speed bump ("sleeping policeman") or a heavy hotel key fob part of society’s "missing masses" of morality?',
      options: [
        'Because concrete blocks contain dark matter from astrophysics',
        'Because sociologists refuse to weigh buildings',
        'Because social and moral norms ("slow down near schools," "return your room key") are *delegated* into durable non-human artifacts whose physical scripts enforce behavior',
        'Because human policemen never enforce traffic laws',
      ],
      correctIndex: 2,
      correctExplanation:
        'Latour argues sociologists miss half the social bond if they study only humans: engineers delegate moral prescriptions into concrete bumps (threatening suspension damage) or bulky fobs (annoying pockets) so artifacts stabilize social order.',
      distractorAnalysis: {
        0: {
          trapName: 'Astrophysics Pun',
          whyTempting: '"Missing mass" is a classic cosmology phrase for dark matter.',
          refutation: 'Latour playfully borrows the astrophysics metaphor to highlight neglected *material artifacts* in sociology.',
        },
        1: {
          trapName: 'Literal Mass Error',
          whyTempting: 'None.',
          refutation: 'Refers to social actors/actants ignored by human-only sociology.',
        },
        3: {
          trapName: 'Replacement Fallacy',
          whyTempting: '"Sleeping policeman" replaces a live officer at a crosswalk.',
          refutation: 'Delegation shows human-artifact networks co-enforce norms alongside traffic laws and officers.',
        },
      },
    },
    {
      id: 'tech-q17',
      number: 17,
      tier: 'Intermediate',
      topic: 'Simondon: Critique of Hylomorphism',
      sourceAnchor: 'Gilbert Simondon, On the Mode of Existence of Technical Objects (1958)',
      stem: 'Why does Gilbert Simondon criticize the classical *hylomorphic* model (imposing an external abstract form onto passive inert matter) when understanding technical invention?',
      options: [
        'Because hylomorphism reflects a master-slave social prejudice that ignores the active physical potentials, energetic tensions, and spontaneous self-organizing synergies inside matter and technical systems',
        'Because raw materials have zero physical properties',
        'Because Aristotle never wrote about form and matter',
        'Because modern engineers never draw blueprints',
      ],
      correctIndex: 0,
      correctExplanation:
        'Using brick-molding as his famous example, Simondon argues clay isn’t passive stuff receiving form from above; prepared clay possesses colloidal plasticity meeting the mold’s structural geometry in a shared *individuation* process.',
      distractorAnalysis: {
        1: {
          trapName: 'Direct Inversion',
          whyTempting: 'Hylomorphism treats matter as passive.',
          refutation: 'Simondon stresses matter’s *rich active potentials* against hylomorphic passivity.',
        },
        2: {
          trapName: 'Historical Falsehood',
          whyTempting: 'Simondon critiques Aristotle.',
          refutation: 'Aristotle *is* the fountainhead of hylomorphism (*hylē* + *morphē*), which Simondon explicitly challenges.',
        },
        3: {
          trapName: 'Anti-Engineering Strawman',
          whyTempting: 'Attacking external form sounds anti-design.',
          refutation: 'Simondon was deeply attuned to practical engineering (turbines, vacuum tubes, engines).',
        },
      },
    },
    {
      id: 'tech-q18',
      number: 18,
      tier: 'Intermediate',
      topic: 'Simondon’s Concretization Example',
      sourceAnchor: 'Gilbert Simondon, On the Mode of Existence of Technical Objects (1958), Part I',
      stem: 'How do cooling fins cast into an air-cooled combustion engine cylinder illustrate Simondon’s concept of *concretization*?',
      options: [
        'Rather than adding a separate bulky water-radiator subsystem, the cylinder fins simultaneously perform *two* integrated functions: dissipating thermal heat *and* mechanically stiffening the thin cylinder wall against explosive pressure',
        'They are glued on purely for decorative fashion',
        'They separate every function into completely isolated external boxes',
        'They force the engine to operate only underwater',
      ],
      correctIndex: 0,
      correctExplanation:
        'In an *abstract* technical object, each function has a separate part fighting the others; in a *concretized* object, single structures become multifunctional and convert former conflicts (heat/structural strain) into synergistic integration with airflow.',
      distractorAnalysis: {
        1: {
          trapName: 'Aesthetic Trivialization',
          whyTempting: 'Fins look streamlined.',
          refutation: 'Simondon stresses functional thermodynamic and structural synergy, not superficial styling ("aestheticization").',
        },
        2: {
          trapName: 'Abstract-Object Inversion',
          whyTempting: 'Modular consumer tech separates parts.',
          refutation: 'One-part-per-function external assembly defines the *abstract* stage prior to concretization.',
        },
        3: {
          trapName: 'Milieu Confusion',
          whyTempting: 'The Guimbal hydroelectric turbine operates submerged in river water.',
          refutation: 'The Guimbal turbine uses *water* as its associated cooling/lubricating milieu; air-cooled engine fins use *air*.',
        },
      },
    },
    {
      id: 'tech-q19',
      number: 19,
      tier: 'Intermediate',
      topic: 'Ellul’s Characteristics of Technique',
      sourceAnchor: 'Jacques Ellul, The Technological Society (1954), Ch. 2',
      stem: 'Which cluster of properties does Jacques Ellul identify as defining modern *Technique* in contrast to pre-modern localized crafts?',
      options: [
        'Automatism of technical choice, self-augmentation, monism (interconnected indivisibility), universalism, and autonomy from external moral/political limits',
        'Tradition-bound locality, artistic irregularity, and subordination to religious taboo',
        'Intentional inefficiency and complete rejection of measurement',
        'Strict dependence on unassisted human muscle power',
      ],
      correctIndex: 0,
      correctExplanation:
        'Ellul diagnoses modern *Technique* as an integrated global network where efficiency metrics automatically select next steps ("automatism"), every fix creates new needs ("self-augmentation"), and good/bad uses cannot be cleanly separated ("monism").',
      distractorAnalysis: {
        1: {
          trapName: 'Pre-Modern Craft Swap',
          whyTempting: 'Ellul contrasts modern *technique* against traditional crafts.',
          refutation: 'Locality, irregularity, and moral/religious taboos characterized *pre-modern* technical limits that modern *Technique* swept aside.',
        },
        2: {
          trapName: 'Efficiency Inversion',
          whyTempting: 'None.',
          refutation: 'Maximal efficiency is the absolute core of Ellul’s *Technique*.',
        },
        3: {
          trapName: 'Energetic Anachronism',
          whyTempting: 'None.',
          refutation: 'Industrial and computational power replaced muscular limits.',
        },
      },
    },
    {
      id: 'tech-q20',
      number: 20,
      tier: 'Intermediate',
      topic: 'Lewis Mumford: Polytechnics vs. Monotechnics',
      sourceAnchor: 'Lewis Mumford, The Myth of the Machine (1967–1970)',
      stem: 'How does Lewis Mumford distinguish "democratic polytechnics" from "authoritarian monotechnics" (the Megamachine)?',
      options: [
        'Both terms describe identical smartphone operating systems',
        'Polytechnics bans all metal tools while monotechnics uses only stone',
        'Monotechnics is small-scale artisan carpentry',
        'Polytechnics relies on multiple small-scale, life-enhancing, human-paced crafts adapted to local communities, whereas authoritarian monotechnics centralizes power, standardization, and military-bureaucratic megamachines',
      ],
      correctIndex: 3,
      correctExplanation:
        'Mumford argued that from ancient pyramid-building human "megamachines" to modern industrial-military complexes, authoritarian technics prizes gigantic centralized power, whereas democratic polytechnics subordinates tools to diverse human flourishing.',
      distractorAnalysis: {
        0: {
          trapName: 'Modern Software Anachronism',
          whyTempting: 'None.',
          refutation: 'Mumford’s work spans 1934–1970.',
        },
        1: {
          trapName: 'Material Mischaracterization',
          whyTempting: 'Neolithic/eotechnic periods appear in Mumford’s *Technics and Civilization*.',
          refutation: 'The democratic-vs-authoritarian distinction concerns *scale, control, and human-centeredness*, not banning metals.',
        },
        2: {
          trapName: 'Exact Inversion',
          whyTempting: 'Easy prefix mix-up.',
          refutation: 'Artisan diversity belongs to *polytechnics*; centralized uniformity defines *monotechnics*.',
        },
      },
    },
    {
      id: 'tech-q21',
      number: 21,
      tier: 'Intermediate',
      topic: 'Subversive Rationalization',
      sourceAnchor: 'Andrew Feenberg, Alternative Modernity (1995) & Questioning Technology (1999)',
      stem: 'What does Andrew Feenberg mean by "subversive rationalization" (illustrated by French Minitel users or HIV/AIDS patient activists reshaping clinical trials)?',
      options: [
        'Destroying hospitals and telecommunications networks entirely',
        'Automating factory layoffs using spreadsheets',
        'Lay users and marginalized groups intervening inside technical systems to repurpose and redesign them toward democratic communicative or caring ends rather than top-down bureaucratic efficiency',
        'Abandoning rationality for pure superstition',
      ],
      correctIndex: 2,
      correctExplanation:
        'When users hacked France’s state Minitel information terminal into a horizontal chat network, or AIDS activists altered FDA drug-trial protocols, they practiced *subversive rationalization*: using technical rationality itself to rewrite elite technical codes.',
      distractorAnalysis: {
        0: {
          trapName: 'Luddite Sabotage',
          whyTempting: '"Subversive" sounds destructive.',
          refutation: 'Feenberg emphasizes *rationalization*—reforming and democratizing technical standards from within, not smashing tools.',
        },
        1: {
          trapName: 'Elite Rationalization',
          whyTempting: 'Cost-cutting is corporate rationalization.',
          refutation: 'Corporate downsizing represents *dominant* efficiency codes, the exact target subversive rationalization contests.',
        },
        3: {
          trapName: 'Irrationalist Misreading',
          whyTempting: 'Critiquing technocracy sounds anti-rational.',
          refutation: 'Feenberg preserves technical rationality while challenging its narrow capitalist/bureaucratic framing.',
        },
      },
    },
    {
      id: 'tech-q22',
      number: 22,
      tier: 'Intermediate',
      topic: 'Verbeek: Fetal Ultrasound & Moral Mediation',
      sourceAnchor: 'Peter-Paul Verbeek, Moralizing Technology (2011), Ch. 2',
      stem: 'In Verbeek’s celebrated analysis of obstetrical fetal ultrasound imaging, how does the technology mediate expectant parents’ moral agency?',
      options: [
        'It makes prenatal moral choices purely automated without human reflection',
        'By rendering the fetus visually present as a distinct patient-individual while screening for congenital anomalies, the ultrasound co-constitutes *both* the fetus as a fragile moral subject and the parents as responsible decision-makers forced into prenatal ethical choices',
        'It functions purely as a neutral camera with zero impact on parental bonding or medical norms',
        'It eliminates all ethical dilemmas from reproductive medicine',
      ],
      correctIndex: 1,
      correctExplanation:
        'Verbeek demonstrates that ultrasound neither forces one decision nor leaves ethics untouched: its mediation creates new visibilities, splits womb-fetus unity visually, and translates pregnancy into an arena of explicit diagnostic responsibility.',
      distractorAnalysis: {
        0: {
          trapName: 'Hard Determinism Error',
          whyTempting: 'Mediation shapes decisions strongly.',
          refutation: 'Mediation *frames and invites* choices while preserving human deliberative agony rather than automating choice.',
        },
        2: {
          trapName: 'Neutral-Camera Fallacy',
          whyTempting: 'Ultrasound uses sound waves like neutral physics.',
          refutation: 'Verbeek’s whole point is refuting naive camera neutrality by showing hermeneutic mediation creates new moral situations.',
        },
        3: {
          trapName: 'Utopian Simplification',
          whyTempting: 'Better diagnostics sound helpful.',
          refutation: 'Ultrasound *intensifies* and generates agonizing moral dilemmas that did not exist before prenatal screening.',
        },
      },
    },
    {
      id: 'tech-q23',
      number: 23,
      tier: 'Intermediate',
      topic: 'Ihde’s Amplification-Reduction Structure',
      sourceAnchor: 'Don Ihde, Technics and Praxis (1979) & Technology and the Lifeworld (1990)',
      stem: 'According to Don Ihde, what invariant phenomenological trade-off accompanies almost every perceptual instrument (e.g., telescope, dental probe, telephone)?',
      options: [
        'Instruments amplify everything equally without narrowing anything',
        'Every technological mediation simultaneously *amplifies* specific sensory or informational features while *reducing* or filtering out others (e.g., a dental probe sharpens micro-enamel hardness while erasing tooth warmth/wetness)',
        'Instruments only reduce human sensation without revealing anything new',
        'All perceptual instruments work identically in every culture',
      ],
      correctIndex: 1,
      correctExplanation:
        'Ihde’s magnification/reduction invariant notes that a telescope zooms in on lunar craters (amplification) at the cost of peripheral sky context and bodily orientation (reduction); mediation is never pure transparent gain.',
      distractorAnalysis: {
        0: {
          trapName: 'Lossless Augmentation Myth',
          whyTempting: 'Marketing sells tools as pure upgrades.',
          refutation: 'Ihde shows trade-off between amplification and reduction is structurally unavoidable.',
        },
        2: {
          trapName: 'Nostalgic Luddism',
          whyTempting: 'Critics stress what is lost.',
          refutation: 'Instruments genuinely reveal worlds (microbes, distant galaxies) unavailable to unaided perception.',
        },
        3: {
          trapName: 'Anti-Multistability Claim',
          whyTempting: 'Physics of lenses is universal.',
          refutation: 'Ihde stresses cultural embedding ("Macroperception") shapes how microperceptual instruments are used.',
        },
      },
    },
    {
      id: 'tech-q24',
      number: 24,
      tier: 'Intermediate',
      topic: 'Heidegger: Poiēsis vs. Herausfordern',
      sourceAnchor: 'Martin Heidegger, "The Question Concerning Technology" (1954)',
      stem: 'How does Heidegger distinguish ancient craft *technē / poiēsis* (such as a windmill or silver chalice) from modern technological *Herausfordern* ("challenging-forth")?',
      options: [
        'Ancient craftsmen refused to shape metal or wood',
        'Ancient *poiēsis* cooperates with nature’s own rhythms without stockpiling energy, whereas *Herausfordern* aggressively extracts, transforms, and locks nature’s energy into stockpiled *Bestand* on demand',
        'Modern factories rely solely on wind power without storage',
        'There is zero philosophical difference between a windmill and a nuclear reactor',
      ],
      correctIndex: 1,
      correctExplanation:
        'The windmill’s sails turn strictly when the wind blows without extracting and banking wind-energy into grids; a coal plant or hydroelectric dam challenges earth/river to yield unlockable stored energy for distant arbitrary switching.',
      distractorAnalysis: {
        0: {
          trapName: 'Craft Denial',
          whyTempting: 'None.',
          refutation: 'Heidegger’s celebrated silver chalice example explicitly examines ancient silversmithing (*technē*).',
        },
        2: {
          trapName: 'Modernity Inversion',
          whyTempting: 'Wind turbines exist today.',
          refutation: 'Heidegger specifically contrasts the pre-modern *wooden windmill* with modern coal/hydroelectric extraction grids.',
        },
        3: {
          trapName: 'Instrumentalist Flattening',
          whyTempting: 'Both produce mechanical work.',
          refutation: 'Heidegger’s central thesis asserts an epochal ontological rupture between *poiēsis* and modern challenging-forth.',
        },
      },
    },
    {
      id: 'tech-q25',
      number: 25,
      tier: 'Intermediate',
      topic: 'Technomoral Virtues (Vallor)',
      sourceAnchor: 'Shannon Vallor, Technology and the Virtues (2016)',
      stem: 'Why does Shannon Vallor advocate reviving virtue ethics (Aristotelian, Confucian, and Buddhist traditions) to cultivate "technomoral virtues" in emerging tech societies?',
      options: [
        'Because engineering codes eliminate all ethical ambiguity',
        'Because virtue ethics forbids using computers altogether',
        'Because rigid rule-checklists and cost-benefit calculations alone cannot guide human character amid rapid, unpredictable sociotechnical disruption ("acute technosocial opacity")',
        'Because virtues are purely genetic and unteachable',
      ],
      correctIndex: 2,
      correctExplanation:
        'Under acute technosocial opacity—where we cannot predict distant downstream consequences of AI, social media, or biotech—Vallor argues we must cultivate durable practical wisdom, moral attention, humility, and empathy across human-tech practices.',
      distractorAnalysis: {
        0: {
          trapName: 'Technocratic Illusion',
          whyTempting: 'Compliance checklists are popular.',
          refutation: 'Vallor critiques checkbox ethics as inadequate under rapid technological change.',
        },
        1: {
          trapName: 'Ascetic Withdrawal',
          whyTempting: 'Ancient virtues predate silicon.',
          refutation: 'Vallor explicitly adapts virtues *for* living well alongside algorithms, robots, and digital networks.',
        },
        3: {
          trapName: 'Anti-Aristotelian Falsehood',
          whyTempting: 'None.',
          refutation: 'Virtue ethics by definition holds virtues are *habituated and cultivated* through practice.',
        },
      },
    },

    // ADVANCED (Q26 - Q38)
    {
      id: 'tech-q26',
      number: 26,
      tier: 'Advanced',
      topic: 'Joerges vs. Winner on Moses’s Bridges',
      sourceAnchor: 'Bernward Joerges (1999); Steve Woolgar & Geoff Cooper (1999); Langdon Winner (1980)',
      stem: 'What deeper methodological lesson emerged from Bernward Joerges’s empirical challenge to Langdon Winner’s famous claim about Robert Moses’s low Long Island parkway bridges?',
      options: [
        'That bridges never affect bus routes physically',
        'Even when historians dispute Moses’s explicit racist intent or point out competing engineering norms (standard parkway truck bans), treating physical artifacts as having *singular unambiguous political intent* ignores interpretive flexibility and contextual evolution',
        'That Langdon Winner admitted technology is completely apolitical',
        'That buses in 1930s New York were three feet tall',
      ],
      correctIndex: 1,
      correctExplanation:
        'Joerges and Woolgar & Cooper showed that buses *did* reach Jones Beach via parallel routes and that standard parkway rules excluded commercial trucks broadly—revealing that attributing fixed political intentions to hardware risks naive "artifactual essentialism" unless checked empirically.',
      distractorAnalysis: {
        0: {
          trapName: 'Physical Denial',
          whyTempting: 'Joerges challenged Winner.',
          refutation: 'Low clearances physically block tall buses everywhere; the dispute was over historical causation, alternative routes, and intentionality.',
        },
        2: {
          trapName: 'Capitulation Error',
          whyTempting: 'Criticisms were sharp.',
          refutation: 'Winner stood by the political dimensions of infrastructure (like the tomato harvester and nuclear energy).',
        },
        3: {
          trapName: 'Absurd History',
          whyTempting: 'None.',
          refutation: '1930s buses were ~12 feet high—which is why 9-foot clearances blocked them.',
        },
      },
    },
    {
      id: 'tech-q27',
      number: 27,
      tier: 'Advanced',
      topic: 'Stiegler: Epiphylogenesis & Myth of Epimetheus',
      sourceAnchor: 'Bernard Stiegler, Technics and Time, 1: The Fault of Epimetheus (1994)',
      stem: 'How does Bernard Stiegler interpret the Greek myth of Epimetheus and Prometheus as a foundational philosophical anthropology of technics?',
      options: [
        'Humans began with superior natural claws and fur and later chose tools as luxury toys',
        'Biological DNA alone records all cultural history',
        'Prometheus invented digital computers on Mount Olympus',
        'Because Epimetheus exhausted all natural animal qualities before reaching humans, humanity lacks an innate biological essence ("default of origin") and must survive prosthetically through stolen technical *technē*—making technics constitutive of human temporality and memory',
      ],
      correctIndex: 3,
      correctExplanation:
        'Reading Plato’s *Protagoras* alongside paleoanthropologist Leroi-Gourhan, Stiegler treats human "nakedness" as an original lack filled prosthetically by technics (*epiphylogenesis*): tools do not follow a finished human mind, they co-produce it.',
      distractorAnalysis: {
        0: {
          trapName: 'Luxury-Tool Fallacy',
          whyTempting: 'Instrumentalism sees tools as optional add-ons.',
          refutation: 'For Stiegler, technics is *originary*—humanity *is* prosthetic from the start.',
        },
        1: {
          trapName: 'Biological Reduction',
          whyTempting: 'Phylogenesis is genetic.',
          refutation: '*Epi*-phylogenesis specifically names non-genetic memory stored *outside* DNA in technical artifacts.',
        },
        2: {
          trapName: 'Anachronism',
          whyTempting: 'Stiegler writes heavily about digital media.',
          refutation: 'Mythologically Prometheus brought fire and *technē*; Stiegler connects ancient flint tools forward to digital tertiary retention.',
        },
      },
    },
    {
      id: 'tech-q28',
      number: 28,
      tier: 'Advanced',
      topic: 'Stiegler: Tertiary Retention & Pharmakon',
      sourceAnchor: 'Bernard Stiegler, For a New Critique of Political Economy (2010); Technics and Time',
      stem: 'Modifying Husserl’s phenomenology of time-consciousness, what is Bernard Stiegler’s "tertiary retention," and why does it make technology a Derridean *pharmakon*?',
      options: [
        'Tertiary retention is short-term auditory echo inside the ear; pharmakon means illegal narcotic',
        'Pharmakon means technology is exclusively evil with zero redeeming value',
        'Tertiary retention only occurs during deep dreamless sleep',
        'Tertiary retention is exteriorized technical memory (writing, film, algorithms) that retroactively conditions our primary perception and secondary memory; as a *pharmakon*, it is simultaneously the remedy enabling cumulative culture and the poison threatening cognitive proletarianization',
      ],
      correctIndex: 3,
      correctExplanation:
        'Husserl paired primary retention (present flow) and secondary retention (recollection); Stiegler adds *tertiary retention* (materialized memory tracks) showing how external media shape consciousness—acting as both enabling prosthesis and potential attention-destroying toxin.',
      distractorAnalysis: {
        0: {
          trapName: 'Husserlian / Medical Misreading',
          whyTempting: 'Primary retention is perceptual echo; pharmacy deals with drugs.',
          refutation: 'Tertiary retention is *materially exteriorized* memory; Plato/Derrida/Stiegler use *pharmakon* in the double Greek sense of poison/remedy.',
        },
        1: {
          trapName: 'One-Sided Poison Error',
          whyTempting: 'Stiegler sharply critiques algorithmic capitalism.',
          refutation: 'A *pharmakon* is essentially ambivalent (both poison *and* cure)—hence Stiegler seeks therapeutic care rather than pure rejection.',
        },
        2: {
          trapName: 'Sleep Irrelevance',
          whyTempting: 'None.',
          refutation: 'Tertiary retentions are external artifacts like books, recordings, and algorithmic feeds.',
        },
      },
    },
    {
      id: 'tech-q29',
      number: 29,
      tier: 'Advanced',
      topic: 'Simondon’s Associated Milieu',
      sourceAnchor: 'Gilbert Simondon, On the Mode of Existence of Technical Objects (1958)',
      stem: 'In Simondon’s analysis of the Guimbal hydroelectric turbine, what role does the "associated milieu" play in technical concretization?',
      options: [
        'It refers to the marketing department of the turbine manufacturer',
        'It means social media comments about engineering',
        'It denotes keeping machines sealed inside sterile museums away from nature',
        'It is the active coupling of natural environmental elements (river water simultaneously driving the turbine blades, cooling the submerged generator, and sealing oil pressure) that the concrete technical object requires and partially conditions in order to function',
      ],
      correctIndex: 3,
      correctExplanation:
        'Rather than fighting nature externally, Guimbal’s submerged turbine integrates river water into its own internal thermodynamics and mechanics—creating a reciprocal *associated milieu* where machine and environment sustain each other.',
      distractorAnalysis: {
        0: {
          trapName: 'Corporate Translation Error',
          whyTempting: '"Milieu" can mean business environment.',
          refutation: 'Simondon’s associated milieu is a *techno-geographical* energetic boundary sustaining the object.',
        },
        1: {
          trapName: 'Digital Anachronism',
          whyTempting: 'None.',
          refutation: 'Simondon wrote in 1958 about hydroelectric turbines and thermionic valves.',
        },
        2: {
          trapName: 'Museum Separation',
          whyTempting: 'Preservation isolates artifacts.',
          refutation: 'A concretized object thrives only when dynamically coupled to its real environmental milieu.',
        },
      },
    },
    {
      id: 'tech-q30',
      number: 30,
      tier: 'Advanced',
      topic: 'Floridi: Re-Ontologizing & Envelope',
      sourceAnchor: 'Luciano Floridi, The Fourth Revolution (2014)',
      stem: 'In Luciano Floridi’s philosophy of digital technology, what does "re-ontologizing" the world—and "enveloping" environments for AI—mean?',
      options: [
        'Replacing physical atoms with fantasy novels',
        'Radically transforming the intrinsic informational ontology of our surroundings (into an "infosphere" of "onlife" where digital and physical merge) and adapting physical environments ("envelopes") so limited robotic/AI agents succeed within constrained bounds',
        'Mailing physical paper letters inside sealed envelopes exclusively',
        'Turning off every internet router permanently',
      ],
      correctIndex: 1,
      correctExplanation:
        'Floridi contrasts mere *enhancing* tools with *re-ontologizing* ICTs that reshape what things are (books -> e-books, money -> data); furthermore, rather than making robots superhumanly intelligent, we "envelope" factories and roads so narrow AI operates reliably.',
      distractorAnalysis: {
        0: {
          trapName: 'Irrealist Caricature',
          whyTempting: 'Virtual reality sounds fictional.',
          refutation: 'Floridi treats informational structures as deeply real ("informational structural realism").',
        },
        2: {
          trapName: 'Postal Literalism',
          whyTempting: '"Enveloping" echoes postal envelopes.',
          refutation: 'Borrowing from robotics, Floridi means sculpting the operational 3D spatial/informational envelope around machines (like factory safety cages or QR/lane-marked smart roads).',
        },
        3: {
          trapName: 'Neo-Luddite Reversal',
          whyTempting: 'None.',
          refutation: 'Floridi analyzes and guides the "Fourth Revolution" rather than advocating shutdown.',
        },
      },
    },
    {
      id: 'tech-q31',
      number: 31,
      tier: 'Advanced',
      topic: 'Verbeek’s Freedom as Co-Shaped',
      sourceAnchor: 'Peter-Paul Verbeek, Moralizing Technology (2011), Ch. 4',
      stem: 'If persuasive technologies and material scripts actively steer human behavior, why does Verbeek reject B. F. Skinner’s behaviorist objection that "moralizing technology" destroys human freedom?',
      options: [
        'Because Verbeek thinks human freedom requires living naked in an untouched forest',
        'Because physical speed bumps never slow down cars',
        'Because human freedom is never absolute autonomy detached from material influences; rather, freedom consists in the reflexive *practice of shaping and governing* how technologies mediate our subjectivity ("negative" freedom from coercion vs. reflexive self-fashioning)',
        'Because Skinner invented postphenomenology',
      ],
      correctIndex: 2,
      correctExplanation:
        'Drawing on late Foucault’s "care of the self," Verbeek redefines freedom not as absence of material mediation (impossible!) but as critically examining, accepting, resisting, and democratically co-designing the technological mediations that shape us.',
      distractorAnalysis: {
        0: {
          trapName: 'Rousseauvian Myth',
          whyTempting: 'Natural freedom contrasts with tech.',
          refutation: 'Postphenomenology insists humans are *always* mediated by tools and environment.',
        },
        1: {
          trapName: 'Empirical Denial',
          whyTempting: 'None.',
          refutation: 'Speed bumps reliably decelerate drivers; that physical influence is what triggers the freedom debate.',
        },
        3: {
          trapName: 'Historical Error',
          whyTempting: 'Skinner wrote *Beyond Freedom and Dignity*.',
          refutation: 'Skinner championed behaviorist engineering; Verbeek contrasts his Foucauldian reflexive freedom *against* Skinnerian conditioning.',
        },
      },
    },
    {
      id: 'tech-q32',
      number: 32,
      tier: 'Advanced',
      topic: 'Heidegger’s Gelassenheit (Releasement)',
      sourceAnchor: 'Martin Heidegger, Discourse on Thinking / Gelassenheit (1959)',
      stem: 'What dual attitude toward modern technical devices does Heidegger recommend under the term *Gelassenheit* ("releasement toward things")?',
      options: [
        'Unconditional worship of every new gadget',
        'Handing political sovereignty directly to automated calculators',
        'Total monastic refusal to ever touch electricity or eyeglasses',
        'Simultaneously saying "yes" to the practical use of technical devices while saying "no" to letting them monopolize our innermost thinking and reduce existence solely to calculative rationality',
      ],
      correctIndex: 3,
      correctExplanation:
        'Heidegger famously formulates *Gelassenheit* as a "simultaneous yes and no" to the technical world: we use technical devices where helpful yet leave them alone as nothing absolute, keeping open *meditative* thinking alongside *calculative* thinking.',
      distractorAnalysis: {
        0: {
          trapName: 'Technophilia',
          whyTempting: 'Saying "yes" sounds enthusiastic.',
          refutation: 'Heidegger pairs the "yes" with a crucial "no" against spiritual captivity by calculative thinking.',
        },
        1: {
          trapName: 'Technocracy Reversal',
          whyTempting: 'None.',
          refutation: 'Subordinating politics to calculation is the essence of *Gestell* that *Gelassenheit* resists.',
        },
        2: {
          trapName: 'Neo-Luddite Asceticism',
          whyTempting: 'Saying "no" sounds like total rejection.',
          refutation: 'Heidegger explicitly writes it would be foolish to blindly attack the technical world; we *can* say yes to using devices.',
        },
      },
    },
    {
      id: 'tech-q33',
      number: 33,
      tier: 'Advanced',
      topic: 'Feenberg vs. Heidegger & Habermas',
      sourceAnchor: 'Andrew Feenberg, Critical Theory of Technology (1991) & Questioning Technology (1999)',
      stem: 'How does Andrew Feenberg critique Jürgen Habermas’s sharp division between "purposive-rational technical action" (System) and "communicative action" (Lifeworld)?',
      options: [
        'By insisting Habermas over-politicized wrenches and bridges',
        'By claiming communicative language never occurs in human history',
        'By arguing Habermas conceded too much to technological determinism by treating technical design itself as neutral, purely efficiency-driven System logic rather than recognizing technical designs as internally contested Lifeworld sites',
        'By defending capitalist factory surveillance as purely communicative',
      ],
      correctIndex: 2,
      correctExplanation:
        'Habermas sought merely to *contain* instrumental System colonization from entering the communicative Lifeworld; Feenberg argues technical systems *already* embody social values inside themselves and must be democratically *redesigned*, not just fenced off.',
      distractorAnalysis: {
        0: {
          trapName: 'Position Reversal',
          whyTempting: 'Feenberg focuses on politics of tech.',
          refutation: 'Feenberg thinks Habermas *under*-politicized internal technical design by conceding it to neutral purposive-rationality.',
        },
        1: {
          trapName: 'Absurdity',
          whyTempting: 'None.',
          refutation: 'Feenberg values Habermasian democratic communication and extends it *into* technical design.',
        },
        3: {
          trapName: 'Ideological Inversion',
          whyTempting: 'None.',
          refutation: 'Feenberg is a democratic socialist critical theorist opposing capitalist factory deskilling.',
        },
      },
    },
    {
      id: 'tech-q34',
      number: 34,
      tier: 'Advanced',
      topic: 'Cyborg & Feminist STS (Haraway)',
      sourceAnchor: 'Donna Haraway, "A Cyborg Manifesto" (1985)',
      stem: 'In Donna Haraway’s "A Cyborg Manifesto," what philosophical purpose does the figure of the *cyborg* serve?',
      options: [
        'Promoting Silicon Valley transhumanist billionaires building military exoskeletons',
        'Defending Heidegger’s return to rustic Black Forest purity',
        'Claiming biological bodies do not exist',
        'Dismantling rigid essentialist boundaries (human/animal, organism/machine, physical/non-physical) to invite ironic, anti-essentialist feminist solidarity within inescapable technoscientific reality',
      ],
      correctIndex: 3,
      correctExplanation:
        'Against both technophilic domination and nostalgic "organic goddess" ecofeminism ("I would rather be a cyborg than a goddess"), Haraway uses the hybrid cyborg to embrace partial, boundary-crossing accountability inside technoscience.',
      distractorAnalysis: {
        0: {
          trapName: 'Transhumanist Military Misreading',
          whyTempting: '"Cyborg" originates in NASA/military space biology (Clynes & Kline).',
          refutation: 'Haraway subverts the military cyborg ironically against patriarchal militarism and corporate capitalism.',
        },
        1: {
          trapName: 'Heideggerian Reversal',
          whyTempting: 'Both critique modern domination.',
          refutation: 'Haraway explicitly rejects romantic anti-technological nature-purity nostalgia.',
        },
        2: {
          trapName: 'Disembodied Idealism',
          whyTempting: 'Cyborgs merge silicon and flesh.',
          refutation: 'Haraway stresses situated, embodied material-semiotic reality.',
        },
      },
    },
    {
      id: 'tech-q35',
      number: 35,
      tier: 'Advanced',
      topic: 'Collingridge Dilemma of Control',
      sourceAnchor: 'David Collingridge, The Social Control of Technology (1980)',
      stem: 'What is the "Collingridge Dilemma" in technology governance and policy?',
      options: [
        'Early in a technology’s development, societal impacts are hard to predict so regulation feels premature; once the technology is deeply entrenched and its harms are clear, changing or controlling it becomes prohibitively expensive and difficult',
        'Engineers always refuse to publish user manuals',
        'Old technologies automatically evaporate after ten years',
        'Democratic voters always prefer slower internet speeds',
      ],
      correctIndex: 0,
      correctExplanation:
        'Collingridge’s double-bind of information vs. power remains foundational for AI and biotech governance: early control lacks predictive knowledge, while late knowledge lacks structural leverage against lock-in.',
      distractorAnalysis: {
        1: {
          trapName: 'Documentation Trivia',
          whyTempting: 'None.',
          refutation: 'Collingridge analyzes structural *epistemic and lock-in* asymmetry over time.',
        },
        2: {
          trapName: 'Opposite of Lock-In',
          whyTempting: 'Tech becomes obsolete.',
          refutation: 'The dilemma arises precisely because entrenched infrastructures (QWERTY, fossil fuel grids, social platforms) exhibit severe *path-dependent lock-in*.',
        },
        3: {
          trapName: 'Preference Strawman',
          whyTempting: 'None.',
          refutation: 'Unrelated to bandwidth preferences.',
        },
      },
    },
    {
      id: 'tech-q36',
      number: 36,
      tier: 'Advanced',
      topic: 'Moral Deskilling & Outsourcing (Vallor)',
      sourceAnchor: 'Shannon Vallor, "Moral Deskilling and Upskilling in a New Machine Age" (2015)',
      stem: 'What phenomenon does Shannon Vallor warn against under the label "moral deskilling"?',
      options: [
        'Replacing physical wrenches with cordless drills',
        'Using automated care robots, predictive policing, or autonomous weapons to offload human ethical judgment and caregiving practices, causing human moral capacities (empathy, practical wisdom, courage) to atrophy through disuse',
        'Training medical students on cadavers',
        'Teaching programming skills in primary schools',
      ],
      correctIndex: 1,
      correctExplanation:
        'Just as GPS navigation can erode spatial wayfinding skill, Vallor argues delegating sensitive human practices (eldercare, moral deliberation, war-fighting discernment) to automated systems risks eroding the lived habituation required for moral virtue.',
      distractorAnalysis: {
        0: {
          trapName: 'Manual Skill Confusion',
          whyTempting: 'Braverman analyzed *craft* deskilling.',
          refutation: 'Vallor deliberately extends industrial deskilling into *moral and civic* character capacities.',
        },
        2: {
          trapName: 'Pedagogical Misplacement',
          whyTempting: 'Simulation tools train doctors.',
          refutation: 'Medical training builds skill rather than outsourcing active moral practice.',
        },
        3: {
          trapName: 'Upskilling Distractor',
          whyTempting: 'Coding is a technical skill.',
          refutation: 'Technical upskilling can coincide with *moral* deskilling if human judgment is bypassed.',
        },
      },
    },
    {
      id: 'tech-q37',
      number: 37,
      tier: 'Advanced',
      topic: 'Ihde: Alterity & Background Relations',
      sourceAnchor: 'Don Ihde, Technology and the Lifeworld (1990)',
      stem: 'Which pair cleanly distinguishes Don Ihde’s *alterity* relation from his *background* relation?',
      options: [
        'Alterity: focusing directly on an interactive machine or robot as a quasi-other; Background: ambient infrastructure (thermostat/lighting) operating silently around us while shaping our lived world without focal attention',
        'Alterity: reading a mercury thermometer; Background: wearing contact lenses',
        'Alterity: broken tools; Background: ancient stone axes only',
        'They are identical relations under two names',
      ],
      correctIndex: 0,
      correctExplanation:
        'In alterity (`I -> tech (- world)`), the artifact itself stands before us as a fascinating quasi-partner or opponent (robots, video games, ATMs); in background (`I (- tech / world)`), automated systems withdraw into the atmospheric horizon of the lifeworld.',
      distractorAnalysis: {
        1: {
          trapName: 'Other Two Relations',
          whyTempting: 'Those are real Ihde examples.',
          refutation: 'Thermometers are *hermeneutic* and contact lenses are *embodiment* relations.',
        },
        2: {
          trapName: 'Heidegger Breakdown Mix-Up',
          whyTempting: 'Heidegger analyzed broken hammers becoming conspicuous.',
          refutation: 'Alterity occurs smoothly during play or robotic interaction, not merely upon breakage.',
        },
        3: {
          trapName: 'Taxonomy Collapse',
          whyTempting: 'Both lie outside focal embodiment.',
          refutation: 'Alterity puts the device *squarely in focal attention* as quasi-other, whereas background removes it *from* focal attention.',
        },
      },
    },
    {
      id: 'tech-q38',
      number: 38,
      tier: 'Advanced',
      topic: 'Infrastructural Inversion (Bowker & Star)',
      sourceAnchor: 'Geoffrey Bowker & Susan Leigh Star, Sorting Things Out (1999)',
      stem: 'What analytical move do STS philosophers Geoffrey Bowker and Susan Leigh Star call "infrastructural inversion"?',
      options: [
        'Flipping physical server racks upside down for airflow',
        'Foregrounding the usually invisible backstage standards, classification schemes, cables, and protocols (such as ICD disease codes or racial census categories) to expose the massive moral and political work performed silently in the background',
        'Demolishing highway bridges for pedestrian parks',
        'Claiming software requires no physical electricity',
      ],
      correctIndex: 1,
      correctExplanation:
        'Normally infrastructure becomes visible only when it breaks down; Bowker and Star invert figure and ground analytically to study how classification infrastructures sort lives, allocate healthcare, and materialize social invisibility.',
      distractorAnalysis: {
        0: {
          trapName: 'Hardware Literalism',
          whyTempting: '"Inversion" sounds physical.',
          refutation: 'It is a methodological figure-ground shift in sociotechnical analysis.',
        },
        2: {
          trapName: 'Urban Planning Detour',
          whyTempting: 'Roads are infrastructure.',
          refutation: 'Bowker & Star study informational and classificatory infrastructures across medicine, work, and governance.',
        },
        3: {
          trapName: 'Cloud Myth',
          whyTempting: 'None.',
          refutation: 'Infrastructural inversion specifically reveals the heavy material and institutional labor behind "seamless" services.',
        },
      },
    },

    // EXPERT (Q39 - Q50)
    {
      id: 'tech-q39',
      number: 39,
      tier: 'Expert',
      topic: 'Yuk Hui: Cosmotechnics',
      sourceAnchor: 'Yuk Hui, The Question Concerning Technology in China (2016)',
      stem: 'What does philosopher Yuk Hui propose with his concept of *cosmotechnics* in direct response to Heidegger’s universalizing account of modern *Gestell* and Stiegler’s technics?',
      options: [
        'Rejecting a single universal monolithic "Technology" (Western *technē* -> modern *Gestell*) in favor of plural *cosmotechnics*—the unification of cosmic order and moral order through diverse localized technical activities (e.g., Chinese *Qi* and *Dao*)',
        'Building space rockets exclusively for private tourism',
        'Claiming non-Western civilizations lacked tools prior to 1900',
        'Translating Heidegger verbatim into classical Sanskrit without comment',
      ],
      correctIndex: 0,
      correctExplanation:
        'Hui diagnoses that universalizing Western technology (*Gestell*) erases alternative relations between cosmos, ethics, and tools; he argues different cultures developed distinct *cosmotechnics* (e.g., Daoist *pao ding* butchery or *Qi*/*Dao* harmony) that can inspire non-totalizing technological futures.',
      distractorAnalysis: {
        1: {
          trapName: 'Space Prefix Error',
          whyTempting: '"Cosmo-" sounds like outer space.',
          refutation: '"Cosmo-" refers to philosophical *cosmos* (moral and natural world-order), not aerospace.',
        },
        2: {
          trapName: 'Historical Absurdity',
          whyTempting: 'Joseph Needham asked why modern industrial science arose in Europe.',
          refutation: 'Hui explicitly celebrates rich Chinese technical traditions while reframing Needham’s Question.',
        },
        3: {
          trapName: 'Translation Reduction',
          whyTempting: 'Hui engages Heidegger deeply.',
          refutation: 'Hui develops an original critical synthesis centering Chinese (*Qi/Dao*) and global plural technics.',
        },
      },
    },
    {
      id: 'tech-q40',
      number: 40,
      tier: 'Expert',
      topic: 'Verbeek vs. Latour on Symmetry & Intentionality',
      sourceAnchor: 'Peter-Paul Verbeek, What Things Do (2005), Ch. 5–6; Bruno Latour (1992)',
      stem: 'Even though Verbeek adopts Latour’s insights about non-human scripts, what crucial phenomenological difference separates Verbeek’s *postphenomenology* from Latour’s Actor-Network Theory (ANT)?',
      options: [
        'Verbeek denies that artifacts mediate human action',
        'Latour believes artifacts possess Cartesian immortal souls',
        'ANT adopts a flat third-person symmetry treating human and non-human actants identically inside networks, whereas Verbeek preserves *first-person experiential intentionality* (how humans undergo mediated perception and self-interpretation)',
        'Verbeek reduces all artifacts to purely mental illusions',
      ],
      correctIndex: 2,
      correctExplanation:
        'Verbeek critiques ANT for losing the *inside* existential dimension of lived experience: treating a speed bump and a human driver purely as symmetrical third-person nodes overlooks how technology enters human *subjectivity* and moral self-interpretation.',
      distractorAnalysis: {
        0: {
          trapName: 'Direct Contradiction',
          whyTempting: 'None.',
          refutation: 'Technological mediation is literally the title and heart of Verbeek’s research program.',
        },
        1: {
          trapName: 'Animist Caricature',
          whyTempting: 'Symmetry grants non-humans "agency."',
          refutation: 'Latour’s actant symmetry is relational-semiotic, never Cartesian soul animism.',
        },
        3: {
          trapName: 'Idealist Inversion',
          whyTempting: 'Phenomenology studies experience.',
          refutation: 'Postphenomenology insists on material co-constitution (*What Things Do*), rejecting pure mentalism.',
        },
      },
    },
    {
      id: 'tech-q41',
      number: 41,
      tier: 'Expert',
      topic: 'Simondon: Transindividuation & Technical Alienation',
      sourceAnchor: 'Gilbert Simondon, On the Mode of Existence of Technical Objects (1958), Part II–III',
      stem: 'According to Gilbert Simondon, what is the true root of human "alienation" in modern industrial society (revising Marx’s purely economic account)?',
      options: [
        'Having too many open-source repair manuals',
        'Allowing engineers to study philosophy',
        'Replacing steam locomotives with electric trains',
        'Not machines themselves, but *misunderstanding the mode of existence of technical objects*—treating machines either as enslaved black-box tools or idolized threatening monsters instead of cultivating technical culture and human-machine transindividual mediation',
      ],
      correctIndex: 3,
      correctExplanation:
        'Simondon argues Marx focused on property ownership of tools while missing *cognitive/cultural alienation*: both workers and high-culture humanists are alienated from the internal reality of closed black-box machines, which Simondon seeks to heal via technical literacy and open machines.',
      distractorAnalysis: {
        0: {
          trapName: 'Open-Source Inversion',
          whyTempting: 'Repairability relates to alienation.',
          refutation: 'Open repairable machines *combat* Simondonian alienation by inviting human participation in technical functioning.',
        },
        1: {
          trapName: 'Anti-Philosophy Error',
          whyTempting: 'None.',
          refutation: 'Simondon explicitly wanted philosophers and engineers integrated in *mecanologie*.',
        },
        2: {
          trapName: 'Energy-Transition Nonsense',
          whyTempting: 'None.',
          refutation: 'Simondon viewed electrical/electronic networks positively when concretized.',
        },
      },
    },
    {
      id: 'tech-q42',
      number: 42,
      tier: 'Expert',
      topic: 'Heidegger: Four Causes & Bringing-Forth',
      sourceAnchor: 'Martin Heidegger, "The Question Concerning Technology" (1954)',
      stem: 'Why does Heidegger reinterpret Aristotle’s four causes (material, formal, final, efficient) through the example of a silver sacrificial chalice?',
      options: [
        'To recover causality as *indebtedness* (*Verschulden*): all four causes jointly belong together in letting a thing arrive into presence (*poiēsis*), contrasting sharply with modern reduction of causality solely to efficient force-manipulation',
        'To prove Aristotle secretly built industrial assembly lines',
        'To argue silver chalices have zero final purpose',
        'To refute Plato’s theory of Forms using metallurgy',
      ],
      correctIndex: 0,
      correctExplanation:
        'Heidegger strips off modern "effect-making" efficient-causality reduction: the silver (*hylē*), chalice-aspect (*eidos*), sacrificial boundary (*telos*), and thoughtful silversmith (*logos*) are co-responsible (*aitia*) in gently bringing the chalice forth into unconcealment.',
      distractorAnalysis: {
        1: {
          trapName: 'Anachronistic Projection',
          whyTempting: 'None.',
          refutation: 'Heidegger invokes Aristotle precisely to contrast ancient craft *against* industrial assembly.',
        },
        2: {
          trapName: 'Anti-Teleology Error',
          whyTempting: 'Modern physics dropped final causes.',
          refutation: 'Heidegger explicitly emphasizes *telos* (which gives bounds and completion, not mere utilitarian use) as essential to the chalice.',
        },
        3: {
          trapName: 'Metallurgy Detour',
          whyTempting: 'Silver is a metal.',
          refutation: 'The discussion is ontological (*aitia* as indebtedness and *poiēsis*), not metallurgy.',
        },
      },
    },
    {
      id: 'tech-q43',
      number: 43,
      tier: 'Expert',
      topic: 'Postphenomenological Cyborg/Immersion/Augmentation Relations',
      sourceAnchor: 'Peter-Paul Verbeek (2008); Don Ihde (1990)',
      stem: 'In Peter-Paul Verbeek’s 2008 extension of Don Ihde’s taxonomy for emerging neural implants and smart environments, what distinguishes a *cyborg* relation `(I/technology) -> world` from an *immersion* relation?',
      options: [
        'Both collapse back into ancient flint knives',
        'Cyborg relations require wireless Wi-Fi, while immersion relations use copper wires only',
        'Immersion relations occur solely inside swimming pools',
        'In a cyborg relation (e.g., cochlear implant or DBS brain stimulator), the technology physically merges into the biological organism without clear separation; in an immersion (composite/ambient) relation, an interactive smart environment actively perceives and responds back to the user',
      ],
      correctIndex: 3,
      correctExplanation:
        'Verbeek extends Ihde beyond handheld tools: *cyborg* intentionality `(I/tech) -> world` fuses organism and implant before world-directedness, *composite* intentionality combines human and instrument world-construction (radio telescopes), and *immersion* features interactive smart spaces responding bi-directionally.',
      distractorAnalysis: {
        0: {
          trapName: 'Historical Regression',
          whyTempting: 'None.',
          refutation: 'Verbeek specifically crafted these new schemas for 21st-century bio-implants and ambient intelligence.',
        },
        1: {
          trapName: 'Hardware Trivia',
          whyTempting: 'Implants use wireless telemetry.',
          refutation: 'The philosophical distinction rests on *boundary of bodily fusion vs. interactive environmental responsiveness*, not cable material.',
        },
        2: {
          trapName: 'Literal Water Pun',
          whyTempting: 'None.',
          refutation: 'Smart ambient environments (responsive lighting, voice sensors) define technological immersion.',
        },
      },
    },
    {
      id: 'tech-q44',
      number: 44,
      tier: 'Expert',
      topic: 'Kranzberg’s Laws of Technology',
      sourceAnchor: 'Melvin Kranzberg, "Technology and History: Kranzberg’s Laws" (1986)',
      stem: 'What does Melvin Kranzberg’s famous First Law—"Technology is neither good nor bad; nor is it neutral"—articulate?',
      options: [
        'A contradictory riddle proving technology cannot exist',
        'Rejecting naive moral absolutism ("inherently good/evil") *and* naive neutrality: technologies interact with social ecosystems in ways that yield radically different, unintended consequences far beyond their original technical purpose',
        'Claiming technology has zero ethical relevance',
        'Saying only bad people build machines',
      ],
      correctIndex: 1,
      correctExplanation:
        'Kranzberg’s aphorism rejects simplistic moral binaries ("good" vs. "bad") while equally rejecting the gun-lobby "neutrality" cliché: technical scale and ecological embedding actively reshape human outcomes in non-neutral ways.',
      distractorAnalysis: {
        0: {
          trapName: 'Surface Paradox Trap',
          whyTempting: 'If neither good, bad, nor neutral, what is left?',
          refutation: 'Non-neutrality means *historically and contextually valenced* (amplifying certain effects/values over others), without being intrinsically all-good or all-evil.',
        },
        2: {
          trapName: 'Neutralist Collapse',
          whyTempting: 'First clause says "neither good nor bad."',
          refutation: 'The second clause—"nor is it neutral"—explicitly blocks ethical dismissal.',
        },
        3: {
          trapName: 'Purely Moralistic Reduction',
          whyTempting: 'None.',
          refutation: 'Focuses on *sociotechnical context*, not moral character of inventors.',
        },
      },
    },
    {
      id: 'tech-q45',
      number: 45,
      tier: 'Expert',
      topic: 'Feenberg on Essentialism vs. Constructivism',
      sourceAnchor: 'Andrew Feenberg, "Constructivism and Technology Critique" / Transforming Technology (2002)',
      stem: 'What tension does Andrew Feenberg diagnose between classic phenomenological *substantivism* (Heidegger/Ellul) and contemporary *empirical STS constructivism*?',
      options: [
        'Substantivism is too optimistic about Silicon Valley while STS is too pessimistic',
        'Heidegger founded the Social Construction of Technology school',
        'STS scholars refuse to visit real laboratories',
        'Substantivism captures macro-historical epochal dangers (efficiency, alienation) yet collapses into fatalistic essentialism; empirical STS recovers contingent local agency yet often misses systemic capitalist/hegemonic structures ("methodological myopia")',
      ],
      correctIndex: 3,
      correctExplanation:
        'Feenberg charts a middle synthesis: preserve empirical STS’s proof that specific designs are socially contingent, while preserving Critical Theory’s structural diagnosis of capitalist/technocratic hegemony.',
      distractorAnalysis: {
        0: {
          trapName: 'Optimism/Pessimism Reversal',
          whyTempting: 'Both labels describe contrasting attitudes.',
          refutation: 'Heidegger and Ellul are famously bleak/substantivist, whereas STS emphasizes contingent flexibility.',
        },
        1: {
          trapName: 'Genealogical Error',
          whyTempting: 'None.',
          refutation: 'SCOT was developed by Pinch and Bijker in the 1980s against technological essentialism.',
        },
        2: {
          trapName: 'Empirical Inversion',
          whyTempting: 'Critique of STS sounds anti-empirical.',
          refutation: 'STS is built on granular laboratory and engineering ethnography—Feenberg’s point is that hyper-local case studies can miss macro-structural power.',
        },
      },
    },
    {
      id: 'tech-q46',
      number: 46,
      tier: 'Expert',
      topic: 'Franssen, Kroes & Meijers: Dual Nature of Technical Artifacts',
      sourceAnchor: 'Peter Kroes & Anthonie Meijers, "The Dual Nature of Technical Artifacts" (2006)',
      stem: 'In the Delft analytical philosophy of technology program (Kroes, Meijers, Vermaas), what is the "dual nature" of a technical artifact like a screwdriver or pacemaker?',
      options: [
        'Every artifact is simultaneously solid and liquid',
        'Only electronic devices have a dual nature',
        'Artifacts alternate randomly between being good and evil',
        'An artifact possesses *both* a physical/structural description governed by natural laws *and* an intentional/functional description rooted in human plans, norms, and purposes—neither reducible purely to the other',
      ],
      correctIndex: 3,
      correctExplanation:
        'Analytical philosophy of engineering emphasizes the "hard problem" of bridging structural physics (steel alloy, torque) and intentional function ("intended to turn screws" / "malfunction"): physics alone contains no concept of *malfunction*.',
      distractorAnalysis: {
        0: {
          trapName: 'Phase-of-Matter Nonsense',
          whyTempting: 'None.',
          refutation: 'Dual nature is ontological: *physical structure* vs. *intentional function*.',
        },
        1: {
          trapName: 'Scope Restriction',
          whyTempting: 'Pacemakers are complex.',
          refutation: 'Even the simplest stone hand-axe or screwdriver exhibits physical-structural plus intentional-functional dual nature.',
        },
        2: {
          trapName: 'Moral Binary',
          whyTempting: 'Echoes Kranzberg.',
          refutation: 'Kroes & Meijers’s Delft research program specifically investigates structure-function metaphysics.',
        },
      },
    },
    {
      id: 'tech-q47',
      number: 47,
      tier: 'Expert',
      topic: 'Malfunction & Normativity in Engineering Philosophy',
      sourceAnchor: 'Maarten Franssen (2006); Wybo Houkes & Pieter Vermaas (2010)',
      stem: 'Why can purely physical physics/chemistry never explain why a broken clock or cracked bridge girder is *malfunctioning*?',
      options: [
        'Because broken machines violate conservation of energy',
        'Because physical laws govern broken and working machines identically; classifying a behavior as a "malfunction" presupposes normative functional standards rooted in human design and use-plans',
        'Because physics ignores solid metals',
        'Because clocks possess conscious wishes',
      ],
      correctIndex: 1,
      correctExplanation:
        'A rusted clock ticking irregularly obeys electrodynamics and friction just as faithfully as a Swiss chronometer; "malfunction" is an irreducibly normative judgment comparing physical performance against intended functional norms (Houkes & Vermaas’s ICE-theory).',
      distractorAnalysis: {
        0: {
          trapName: 'Physics-Violation Error',
          whyTempting: 'Broken machines fail to perform.',
          refutation: 'Failures obey physical laws completely; that’s why physics alone cannot distinguish working from malfunctioning.',
        },
        2: {
          trapName: 'Disciplinary Falsehood',
          whyTempting: 'None.',
          refutation: 'Solid-state physics and mechanics study metals thoroughly.',
        },
        3: {
          trapName: 'Panpsychist Distractor',
          whyTempting: 'Normativity feels mental.',
          refutation: 'Artifact normativity derives from *designer and user* intentions/plans, not artifact consciousness.',
        },
      },
    },
    {
      id: 'tech-q48',
      number: 48,
      tier: 'Expert',
      topic: 'Ellul vs. Technological Optimism: The Monism Thesis',
      sourceAnchor: 'Jacques Ellul, The Technological Society (1954) & The Technological Bluff (1990)',
      stem: 'Why does Jacques Ellul’s "monism" thesis reject the comforting liberal distinction between "good uses" and "bad uses" of a technology?',
      options: [
        'Because Ellul thinks all human beings are morally evil',
        'Because Ellul rejects Christian ethics',
        'Because monism asserts only one physical computer exists worldwide',
        'Because technical means and unintended systemic consequences form an inseparable holistic complex: deploying a technology inherently locks in a whole web of infrastructural, ecological, and social side-effects regardless of benign intent',
      ],
      correctIndex: 3,
      correctExplanation:
        'Under Ellul’s *monism*, you cannot pluck only the "good use" of nuclear power, automobiles, or algorithmic platforms while neatly discarding their systemic hazards, dependencies, and centralizing logic—every use binds you into the integrated technical ensemble.',
      distractorAnalysis: {
        0: {
          trapName: 'Moral Cynicism Misreading',
          whyTempting: 'Ellul is pessimistic.',
          refutation: 'Ellul actually blames the *structural logic of Technique*, not personal human malice.',
        },
        1: {
          trapName: 'Biographical Falsehood',
          whyTempting: 'None.',
          refutation: 'Ellul was famously a devoted Protestant theologian whose theology grounded his critique of technological idolatry.',
        },
        2: {
          trapName: 'Metaphysical Literalism',
          whyTempting: '"Monism" in metaphysics means one substance.',
          refutation: 'In Ellul, *monism* means the technological complex forms a single indivisible whole refusing arbitrary good-vs-bad splitting.',
        },
      },
    },
    {
      id: 'tech-q49',
      number: 49,
      tier: 'Expert',
      topic: 'Stiegler: Proletarianization of Sensibility & Knowledge',
      sourceAnchor: 'Bernard Stiegler, For a New Critique of Political Economy (2010)',
      stem: 'How does Bernard Stiegler broaden Karl Marx’s concept of "proletarianization" from 19th-century factory workers to 21st-century digital consumers?',
      options: [
        'By claiming consumers manufacture steam locomotives at home',
        'By abolishing public libraries',
        'By insisting high wages cure all digital distraction',
        'Proletarianization is the structural *loss of savoir-faire (know-how), savoir-vivre (know-how-to-live), and conceptual savoir-théoriser* when human cognitive and bodily capacities are exteriorized into opaque automated machines and recommendation algorithms without participatory mastery',
      ],
      correctIndex: 3,
      correctExplanation:
        'First industrial machines captured artisanal *savoir-faire*; next, consumer mass media stripped *savoir-vivre*; today, algorithmic automation risks proletarianizing *savoir-théoriser* itself (knowledge workers trusting opaque models)—requiring *de-proletarianization* via open contributory knowledge.',
      distractorAnalysis: {
        0: {
          trapName: 'Anachronistic Error',
          whyTempting: 'None.',
          refutation: 'Stiegler analyzes contemporary algorithmic platforms and consumer automation.',
        },
        1: {
          trapName: 'Institutional Inversion',
          whyTempting: 'None.',
          refutation: 'Libraries and schools are vital therapeutic institutions of shared tertiary retention for Stiegler.',
        },
        2: {
          trapName: 'Economistic Reduction',
          whyTempting: 'Marx tied proletarianization to wage exploitation.',
          refutation: 'Stiegler’s key move is defining proletarianization *epistemically/existentially* as loss of *knowledge*—affecting wealthy managers and consumers alike.',
        },
      },
    },
    {
      id: 'tech-q50',
      number: 50,
      tier: 'Expert',
      topic: 'Value-Sensitive Design (Friedman) vs. Mediation Theory',
      sourceAnchor: 'Batya Friedman & David Hendry (2019); Peter-Paul Verbeek (2011)',
      stem: 'In contemporary engineering ethics, what conceptual gap does Peter-Paul Verbeek identify when comparing classic Value-Sensitive Design (VSD) against postphenomenological Mediation Analysis?',
      options: [
        'VSD forbids consulting human stakeholders',
        'While VSD expertly embeds static stakeholder values early in design, it can underestimate *indirect, unintended, and emergent mediations*—how artifacts actively reshape users’ values *after* deployment in multistable practices',
        'VSD insists artifacts have no ethical impact',
        'Mediation theory forbids engineers from altering prototypes',
      ],
      correctIndex: 1,
      correctExplanation:
        'VSD aims to proactively translate existing human values into design requirements; Verbeek complements VSD by emphasizing *dynamic co-constitution*: technologies do not merely satisfy pre-existing values—they transform what stakeholders value in practice (requiring iterative post-deployment moral mediation assessment).',
      distractorAnalysis: {
        0: {
          trapName: 'VSD Inversion',
          whyTempting: 'Criticisms often sound extreme.',
          refutation: 'Tripartite (conceptual, empirical, technical) stakeholder engagement is the literal foundation of Friedman’s VSD.',
        },
        2: {
          trapName: 'Anti-VSD Absurdity',
          whyTempting: 'None.',
          refutation: 'VSD exists *precisely* because designs have immense ethical import.',
        },
        3: {
          trapName: 'Anti-Iterative Caricature',
          whyTempting: 'None.',
          refutation: 'Verbeek’s mediation analysis actively advocates iterative design experimentation and moral evaluation.',
        },
      },
    },
  ],
};

export default philosophyOfTechnologySuite;
