import type { PhilosophySuite } from '../../types/philosophy';

const suite: PhilosophySuite = {
  id: 'aesthetics',
  code: '05',
  title: 'Aesthetics',
  subtitle: 'Mimesis, Sublime, Disinterested Judgment & Rasa Theory',
  group: 'Core Foundations',
  guideWords: 'KATHARSIS — DHVANI',
  summary:
    'Aesthetics investigates the nature of beauty, sublimity, artistic representation, expressive form, and the epistemology of taste across both Western and Sanskrit traditions. From Plato and Aristotle on mimesis and katharsis, through Kant’s Critique of the Power of Judgment and the 20th-century analytic turn (Danto, Goodman, Sibley, Walton), to Bharata, Ānandavardhana, and Abhinavagupta on rasa, dhvani, and sādhāraṇīkaraṇa, the discipline asks what distinguishes aesthetic experience from mere sensory gratification, instrumental utility, and propositional cognition.',
  primarySources: [
    'Plato — Republic (Books II, III, X) & Ion',
    'Aristotle — Poetics',
    'Longinus — On the Sublime (Peri Hypsous)',
    'Bharata Muni — Nāṭyaśāstra (Ch. 6, Rasa Sūtra)',
    'Ānandavardhana — Dhvanyāloka',
    'Abhinavagupta — Abhinavabhāratī & Dhvanyāloka-Locana',
    'David Hume — Of the Standard of Taste (1757)',
    'Immanuel Kant — Critique of the Power of Judgment (1790)',
    'Friedrich Schiller — Letters on the Aesthetic Education of Man (1795)',
    'Arthur Schopenhauer — The World as Will and Representation, Book III (1818)',
    'Friedrich Nietzsche — The Birth of Tragedy (1872)',
    'R. G. Collingwood — The Principles of Art (1938)',
    'Frank Sibley — Aesthetic Concepts (1959)',
    'Arthur Danto — The Artworld (1964) & The Transfiguration of the Commonplace (1981)',
    'Nelson Goodman — Languages of Art (1968)',
    'Kendall Walton — Categories of Art (1970) & Mimesis as Make-Believe (1990)',
  ],
  etymologyLexicon: [
    {
      term: 'Aisthēsis',
      transliteration: 'αἴσθησις',
      tradition: 'Ancient Greek / Baumgarten',
      meaning:
        'Sense-perception or felt apprehension; adapted by Alexander Baumgarten in Aesthetica (1750) to name the science of sensitive cognition.',
      source: 'Aristotle, De Anima; Baumgarten, Aesthetica (1750)',
    },
    {
      term: 'Mimēsis',
      transliteration: 'μίμησις',
      tradition: 'Ancient Greek',
      meaning:
        'Imitation, representation, or enactment; Plato treats it as a third-remove copy of Forms, whereas Aristotle treats it as a natural cognitive mode of poetic making.',
      source: 'Plato, Republic X; Aristotle, Poetics 1–4',
    },
    {
      term: 'Katharsis',
      transliteration: 'κάθαρσις',
      tradition: 'Aristotelian Poetics',
      meaning:
        'Purgation, purification, or intellectual clarification of pity (eleos) and fear (phobos) accomplished through tragic plot structure.',
      source: 'Aristotle, Poetics 6 (1449b24–28)',
    },
    {
      term: 'Hypsos',
      transliteration: 'ὕψος',
      tradition: 'Hellenistic / Kantian Sublime',
      meaning:
        'Height, elevation, or sublimity in speech and experience that overwhelms ordinary measure and transports (ekstasis) the auditor.',
      source: 'Longinus, Peri Hypsous 1.3–4; Kant, KU §§23–29',
    },
    {
      term: 'Rasa',
      transliteration: 'रस',
      tradition: 'Sanskrit Alaṅkāraśāstra',
      meaning:
        'Literally sap, juice, or flavor; in dramaturgy and poetics, the relishable, depersonalized aesthetic sentiment tasted by the sensitive connoisseur (sahṛdaya).',
      source: 'Bharata, Nāṭyaśāstra 6.31; Abhinavagupta, Abhinavabhāratī',
    },
    {
      term: 'Dhvani',
      transliteration: 'ध्वनि',
      tradition: 'Sanskrit Poetics',
      meaning:
        'Resonance or poetic suggestion wherein literal (abhidhā) and figurative (lakṣaṇā) meanings are subordinated to a suggested content or rasa.',
      source: 'Ānandavardhana, Dhvanyāloka 1.13',
    },
    {
      term: 'Sādhāraṇīkaraṇa',
      transliteration: 'साधारणीकरण',
      tradition: 'Kashmir Śaiva Aesthetics',
      meaning:
        'Universalization or de-individuation of aesthetic determinants so that emotions are experienced free of egoistic attachment or practical fear.',
      source: 'Bhaṭṭa Nāyaka (cited in Abhinavabhāratī); Abhinavagupta',
    },
    {
      term: 'Zweckmäßigkeit ohne Zweck',
      transliteration: 'Zweckmäßigkeit ohne Zweck',
      tradition: 'Kantian Aesthetics',
      meaning:
        'Purposiveness without a purpose: the form of an object displays apparent design and harmony with our cognitive faculties without serving a determinate concept or practical end.',
      source: 'Kant, Critique of the Power of Judgment §10, §15',
    },
  ],
  progressionLadder: [
    {
      tier: 'Basic',
      focus: 'Foundational vocabulary: mimesis, katharsis, taste, disinterestedness, and rasa.',
      competency:
        'Distinguish Platonic suspicion of imitation from Aristotelian tragic mimesis, identify Kant’s four moments of the judgment of taste, and name the core components of Bharata’s Rasa Sūtra.',
      diagnosticCheck:
        'Can you explain why Kant denies that "this wine is pleasant" is a pure judgment of taste, and how Bharata’s vibhāvas relate to sthāyibhāvas?',
    },
    {
      tier: 'Intermediate',
      focus: 'Comparative theories of beauty, sublimity, expression, and aesthetic properties.',
      competency:
        'Contrast Hume’s sentimentalist true-judge standard with Kant’s a priori claim to universal validity, separate Collingwood’s expression from mere emotional arousal, and apply Goodman’s autographic/allographic distinction.',
      diagnosticCheck:
        'Can you state why Hume’s Don Quixote parable illustrates delicacy of taste, and why a forgery of a painting differs ontologically from a printed edition of a novel?',
    },
    {
      tier: 'Advanced',
      focus: 'Dialectics of suggestion, make-believe, institutional ontology, and paradoxes of response.',
      competency:
        'Reconstruct Abhinavagupta’s abhivyakti-vāda against earlier rasa theorists, evaluate Walton’s quasi-emotion solution to the paradox of fiction, and trace Danto’s indiscernibles argument.',
      diagnosticCheck:
        'Can you explain how Abhinavagupta differs from Śaṅkuka’s inference theory (citraturaganyāya) and why Walton thinks Charles only quasi-fears the Green Slime?',
    },
    {
      tier: 'Expert',
      focus: 'Subtle primary-source disputes, normativity of taste, and cross-tradition syntheses.',
      competency:
        'Diagnose Kant’s §9 priority thesis (judging before pleasure), defend or critique śāntarasa in Abhinavagupta, evaluate Zangwill’s moderate formalism against Walton’s contextualism, and assess aesthetic testimony pessimism.',
      diagnosticCheck:
        'Can you show why §9 is Kant’s "key to the critique of taste," and how the acquaintance principle constrains second-hand aesthetic justification?',
    },
  ],
  coreConcepts: [
    {
      id: 'mimesis-katharsis',
      name: 'Mimesis & Tragic Katharsis',
      tier: 'Basic',
      definition:
        'Artistic representation (mimesis) and the emotional-cognitive clarification/purgation (katharsis) specific to tragedy.',
      mechanism:
        'Whereas Plato faults mimesis for standing at three removes from the Forms and feeding the irrational soul, Aristotle argues that structured plot (mythos) elicits pity and fear through necessity or probability, yielding katharsis.',
      primarySource: 'Plato, Republic X (597e–605c); Aristotle, Poetics 6 (1449b24–28)',
      recallAnchor: 'Plato: 3rd remove from truth; Aristotle: plot-driven pity/fear -> katharsis.',
    },
    {
      id: 'kantian-disinterestedness',
      name: 'Disinterested Pleasure & Free Play',
      tier: 'Basic',
      definition:
        'Pure judgment of taste rests on a pleasure indifferent to the object’s real existence, generated by the harmonious free play of imagination and understanding.',
      mechanism:
        'Because the pleasure arises not from sensory appetite (the agreeable) nor moral/teleological concepts (the good), the judge legitimately demands subjective universal assent (sensus communis) without a rule.',
      primarySource: 'Kant, Critique of the Power of Judgment §§1–9, §§20–22',
      recallAnchor: 'No interest in existence + no determinate concept = subjective universality.',
    },
    {
      id: 'rasa-sadharanikarana',
      name: 'Rasa, Sthāyibhāva & Sādhāraṇīkaraṇa',
      tier: 'Intermediate',
      definition:
        'Rasa is the relishable aesthetic state manifested when latent durable emotions (sthāyibhāvas) are universalized through dramatic determinants.',
      mechanism:
        'Causes (vibhāvas), physical consequents (anubhāvas), and transient states (vyabhicāribhāvas) undergo sādhāraṇīkaraṇa (de-individuation), stripping egoistic barriers so the sahṛdaya savors pure affective resonance.',
      primarySource: 'Bharata, Nāṭyaśāstra 6.31; Abhinavagupta, Abhinavabhāratī',
      recallAnchor: 'Vibhāva + Anubhāva + Vyabhicāribhāva -> universalized Sthāyibhāva = Rasa.',
    },
    {
      id: 'dhvani-suggestion',
      name: 'Dhvani (Poetic Suggestion)',
      tier: 'Intermediate',
      definition:
        'The semantic power (vyañjanā) whereby literal (abhidhā) and secondary (lakṣaṇā) meanings subordinate themselves to a suggested meaning or rasa.',
      mechanism:
        'When both literal sense and conventional metaphor yield to an unparaphrasable resonance (especially rasa-dhvani), the poem achieves its highest literary soul (ātman).',
      primarySource: 'Ānandavardhana, Dhvanyāloka 1.1, 1.13',
      recallAnchor: 'Abhidhā (denotes) + Lakṣaṇā (transfers) < Vyañjanā/Dhvani (resonates).',
    },
    {
      id: 'goodman-symbol-systems',
      name: 'Autographic vs. Allographic & Aesthetic Symptoms',
      tier: 'Advanced',
      definition:
        'Works whose identity depends on history of production (autographic, e.g., painting) vs. works defined purely by notational compliance (allographic, e.g., musical scores, literary texts).',
      mechanism:
        'Goodman replaces ontological essence with five symptoms of the aesthetic: syntactic density, semantic density, relative repleteness, exemplification, and multiple/complex reference.',
      primarySource: 'Nelson Goodman, Languages of Art (1968), Chs. 3 & 6',
      recallAnchor: 'History matters = Autographic; Notation defines identity = Allographic.',
    },
    {
      id: 'walton-categories',
      name: 'Categories of Art & Make-Believe',
      tier: 'Advanced',
      definition:
        'Perceptual aesthetic properties depend on which art-historical category (e.g., painting vs. guernica) a work is perceived under, and fiction functions as a prop in games of make-believe.',
      mechanism:
        'Standard, variable, and contra-standard features fix how expressive or serene a work looks; similarly, fictional props elicit real physiological arousal coupled with make-believe beliefs (quasi-emotions).',
      primarySource: 'Kendall Walton, Categories of Art (1970); Mimesis as Make-Believe (1990)',
      recallAnchor: 'Guernicas thought-experiment: aesthetic look depends on standard/variable frame.',
    },
    {
      id: 'danto-indiscernibles',
      name: 'The Artworld & Indiscernibles',
      tier: 'Basic',
      definition:
        'Perceptually indistinguishable objects can differ in artistic status and meaning because art requires an atmosphere of artistic theory and art-historical context.',
      mechanism:
        'Warhol’s Brillo Box and a supermarket Brillo carton share manifest sensory properties, proving that aesthetic/artistic identity relies on relational, interpretive "is of artistic identification."',
      primarySource: 'Arthur Danto, The Artworld (1964); Transfiguration of the Commonplace (1981)',
      recallAnchor: 'Brillo Box vs. grocery carton: eye cannot see what theory constitutes.',
    },
  ],
  conceptualChains: [
    {
      id: 'chain-mimesis-autonomy',
      title: 'From Platonic Suspicion to Aesthetic Autonomy',
      arcSummary:
        'Traces how Western aesthetics liberated art from epistemic inferiority and moral didacticism into an autonomous domain of reflective judgment.',
      steps: [
        {
          stepNumber: 1,
          label: 'Ontological & Moral Critique of Mimesis',
          thinkerOrText: 'Plato, Republic X',
          claim: 'Poetic mimesis copies sensible particulars (3rd remove from Forms) and inflames non-rational appetites.',
          transitionWhy: 'Forces defenders of poetry to show that imitation delivers distinctive cognitive and emotional order.',
        },
        {
          stepNumber: 2,
          label: 'Structural Unity & Katharsis',
          thinkerOrText: 'Aristotle, Poetics 6–9',
          claim: 'Poetry is more philosophical than history because plot (mythos) tracks universals and purifies/clarifies pity and fear.',
          transitionWhy: 'Shifts evaluation from literal copying to internal structural necessity, setting up modern taste theory.',
        },
        {
          stepNumber: 3,
          label: 'Disinterested Judgment & Free Play',
          thinkerOrText: 'Kant, Critique of Judgment §§1–17',
          claim: 'Beauty pleases universally without a concept through the free harmonious play of imagination and understanding.',
          transitionWhy: 'Establishes aesthetic judgment as irreducible to empirical pleasure, science, or moral obligation.',
        },
        {
          stepNumber: 4,
          label: 'Play Drive & Aesthetic Education',
          thinkerOrText: 'Schiller, Aesthetic Letters (Letters 14–15)',
          claim: 'The play drive (Spieltrieb) reconciles sensuous drive and form drive, making aesthetic freedom the ground of moral agency.',
          transitionWhy: 'Completes the pivot from suspicious imitation to aesthetic experience as humanity’s integrative ideal.',
        },
      ],
    },
    {
      id: 'chain-sanskrit-rasa-dhvani',
      title: 'Evolution of Sanskrit Rasa & Dhvani Theory',
      arcSummary:
        'Follows the classical debate over how dramatic performance produces rasa, culminating in Abhinavagupta’s synthesis of suggestion and universalization.',
      steps: [
        {
          stepNumber: 1,
          label: 'The Canonical Rasa Sūtra',
          thinkerOrText: 'Bharata, Nāṭyaśāstra 6.31',
          claim: 'Rasa arises from the conjunction (saṃyoga) of vibhāvas, anubhāvas, and vyabhicāribhāvas.',
          transitionWhy: 'Leaves "saṃyoga" and "niṣpatti" (production) unspecified, sparking rival hermeneutic schools.',
        },
        {
          stepNumber: 2,
          label: 'Production & Inference Models',
          thinkerOrText: 'Bhaṭṭa Lollaṭa & Śaṅkuka',
          claim: 'Lollaṭa locates generated rasa in the original character; Śaṅkuka models spectator uptake as inference (like the painted horse, citraturaganyāya).',
          transitionWhy: 'Both fail to explain why the spectator directly relishes rasa rather than merely observing or inferring another’s state.',
        },
        {
          stepNumber: 3,
          label: 'Poetic Suggestion as Literary Soul',
          thinkerOrText: 'Ānandavardhana, Dhvanyāloka',
          claim: 'Dhvani (vyañjanā) surpasses literal and metaphorical meaning, making rasa-dhvani the highest poetic mode.',
          transitionWhy: 'Provides the semantic mechanism needed to explain non-discursive affective manifestation.',
        },
        {
          stepNumber: 4,
          label: 'Universalization & Manifestation',
          thinkerOrText: 'Abhinavagupta, Abhinavabhāratī',
          claim: 'Building on Bhaṭṭa Nāyaka’s sādhāraṇīkaraṇa, rasa is neither produced nor inferred; it is manifested (abhivyakti) in the attuned sahṛdaya.',
          transitionWhy: 'Unifies dramaturgy, semantics, and Kashmir Śaiva phenomenology of consciousness.',
        },
      ],
    },
    {
      id: 'chain-analytic-definition',
      title: 'The Analytic Debate Over Defining Art',
      arcSummary:
        'Charts the 20th-century move from anti-essentialism through institutional and historical definitions to perceptual-contextual theories.',
      steps: [
        {
          stepNumber: 1,
          label: 'Open Concept Anti-Essentialism',
          thinkerOrText: 'Morris Weitz, "The Role of Theory in Aesthetics" (1956)',
          claim: 'Inspired by Wittgensteinian family resemblance, art has no necessary and sufficient conditions because creativity requires openness.',
          transitionWhy: 'Provokes philosophers to look past visible properties toward relational and historical conditions.',
        },
        {
          stepNumber: 2,
          label: 'Perceptual Indiscernibles & The Artworld',
          thinkerOrText: 'Arthur Danto, "The Artworld" (1964)',
          claim: 'To see something as art requires an atmosphere of artistic theory and art history that the naked eye cannot descry.',
          transitionWhy: 'Shifts essentialism from manifest look to relational meaning and institutional context.',
        },
        {
          stepNumber: 3,
          label: 'Institutional & Historical Definitions',
          thinkerOrText: 'George Dickie (1974/1984) & Jerrold Levinson (1979)',
          claim: 'Dickie defines art via an Artworld public/artifact framework; Levinson defines art via intended regard connected to prior artworks.',
          transitionWhy: 'Exposes tensions between sociological conferral and historical intentionality.',
        },
        {
          stepNumber: 4,
          label: 'Categories of Art & Contextual Perception',
          thinkerOrText: 'Kendall Walton, "Categories of Art" (1970)',
          claim: 'Even seemingly immediate aesthetic qualities depend on historical categories fixing standard vs. contra-standard features.',
          transitionWhy: 'Demonstrates that formalism itself cannot escape art-historical framing.',
        },
      ],
    },
  ],
  argumentReconstructions: [
    {
      id: 'arg-plato-three-removes',
      title: 'Plato’s Three-Removes Critique of Mimesis',
      proponent: 'Plato',
      sourceWork: 'Republic Book X (597b–605c)',
      premises: [
        'P1: The intelligible Form (e.g., the Form of Bed) is what truly is, crafted by the god.',
        'P2: The craftsman makes a particular sensible bed by looking to the Form (second remove from truth).',
        'P3: The painter or tragic poet imitates only the sensible appearance of the craftsman’s product, without knowledge of its use or nature (third remove from truth).',
        'P4: Mimetic poetry appeals to and strengthens the appetitive, lamenting part of the soul rather than rational calculation (logistikon).',
      ],
      conclusion: 'Therefore, imitative poetry lacks epistemic authority and corrupts civic-psychological order, warranting banishment from the ideal polis (unless defended in prose).',
      classicObjection:
        'Aristotle (Poetics 9) objects that poetry does not copy bare particulars; by structuring plausible action, it grasps universals more philosophically than chronicle history.',
      counterReply:
        'A Platonist replies that poetic universals remain trapped in sensible imagery and emotional arousal unless subordinated to dialectical knowledge of the Good.',
    },
    {
      id: 'arg-kant-antinomy-taste',
      title: 'Kant’s Resolution of the Antinomy of Taste',
      proponent: 'Immanuel Kant',
      sourceWork: 'Critique of the Power of Judgment §§56–57',
      premises: [
        'P1 (Thesis): A judgment of taste is not based on concepts, for otherwise one could dispute about it by proofs.',
        'P2 (Antithesis): A judgment of taste is based on concepts, for otherwise one could not even quarrel about it or claim universal agreement.',
        'P3: "Concept" is equivocal between a determinate concept of the understanding (yielding empirical/logical proof) and an indeterminate concept of the supersensible substrate of appearances.',
      ],
      conclusion: 'Both Thesis and Antithesis hold once disambiguated: taste rests on no determinate concept, yet refers to an indeterminate supersensible ground enabling valid claims to universal assent.',
      classicObjection:
        'Empiricists (like Hume) object that invoking a supersensible substrate is metaphysically extravagant when shared human perceptual physiology suffices to explain convergence.',
      counterReply:
        'Kant maintains that physiological regularity explains only empirical averages (generalities), never the normative "ought" (universal demand) implicit in calling something beautiful.',
    },
    {
      id: 'arg-abhinava-rasa',
      title: 'Abhinavagupta’s Abhivyakti-vāda (Manifestation of Rasa)',
      proponent: 'Abhinavagupta',
      sourceWork: 'Abhinavabhāratī on Nāṭyaśāstra 6.31',
      premises: [
        'P1: If rasa were merely produced in the character (Lollaṭa) or inferred from signs (Śaṅkuka), the spectator would remain detached or feel ordinary personal anxiety rather than aesthetic relish.',
        'P2: Ordinary practical emotions carry spatial-temporal and egoistic restrictions ("mine" vs. "enemy’s") that block pure savoring.',
        'P3: Poetic and theatrical determinants (vibhāva, etc.) effect sādhāraṇīkaraṇa, removing temporal, spatial, and egoistic obstacles (vighna).',
        'P4: Every human mind already holds latent impressions (vāsanās) of the durable emotions (sthāyibhāvas).',
      ],
      conclusion: 'Therefore, rasa is neither newly produced nor inferred, but manifested (abhivyakta) as a generalized, luminous consciousness-relish (camatkāra) in the sahṛdaya.',
      classicObjection:
        'Rasa-realists or Nyāya theorists object that what is manifested must pre-exist fully formed, which blurs the transformative novelty of poetic artifice.',
      counterReply:
        'Abhinavagupta clarifies that what pre-exists is only the latent disposition (vāsanā); aesthetic savoring itself (rasanā) exists solely during the act of imaginative relishing.',
    },
    {
      id: 'arg-danto-indiscernibles',
      title: 'Danto’s Indiscernibles Argument Against Perceptual Aestheticism',
      proponent: 'Arthur Danto',
      sourceWork: 'The Artworld (1964); The Transfiguration of the Commonplace (1981)',
      premises: [
        'P1: Warhol’s Brillo Box (1964) and an ordinary supermarket Brillo carton can be perceptually indistinguishable across all manifest sensory qualities.',
        'P2: Yet Warhol’s Brillo Box is an artwork possessing artistic meaning and commentary on consumer/art history, whereas the supermarket carton is a mere real thing.',
        'P3: If x and y differ in art-status and artistic properties while sharing all manifest perceptual properties, art-status cannot reduce to manifest perceptual properties.',
      ],
      conclusion: 'Therefore, what makes something art is non-exhibited relational structure—specifically, interpretation within an art-historical atmosphere of theory.',
      classicObjection:
        'Aestheticists (e.g., Nick Zangwill or formalists) reply that Warhol’s box either possesses relational aesthetic properties or is a conceptual non-aesthetic outlier.',
      counterReply:
        'Danto responds that once conceptual and pop works become paradigmatic of modern art, any definition tying art essentially to manifest beauty begs the question.',
    },
  ],
  operationalAnalysis: {
    title: 'Four-Phase Aesthetic & Critical Diagnosis Protocol',
    purpose:
      'A disciplined procedure for analyzing an artwork, natural phenomenon, or aesthetic dispute without collapsing ontology, evaluation, and affective psychology.',
    steps: [
      {
        phase: '1. Categorial & Ontological Framing',
        operation:
          'Determine whether the work is autographic or allographic (Goodman) and identify its historical art-category (Walton) with standard, variable, and contra-standard features.',
        edgeCaseFailure:
          'Judging an electronic musical score or conceptual ready-made as if it were an autographic oil painting misattributes craft norms and misses its expressive meaning.',
      },
      {
        phase: '2. Semantic & Expressive Stratification',
        operation:
          'Separate literal denotation (abhidhā), figurative transfer (lakṣaṇā), and poetic suggestion (dhvani), or distinguish emotional arousal from Collingwoodian articulation and Sibley’s non-condition-governed aesthetic terms.',
        edgeCaseFailure:
          'Conflating biographical authorial intent with textual meaning (Intentional Fallacy) or raw shock with artistic expression (Affective Fallacy).',
      },
      {
        phase: '3. Attitudinal & Normative Audit',
        operation:
          'Check whether the judgment claims subjective universality (Kant), relies on ideal-critic competencies (Hume), or demands universalized emotional distance (sādhāraṇīkaraṇa).',
        edgeCaseFailure:
          'Treating gustatory preference ("this pleases my palate") as normative taste, or treating moralizing disgust as aesthetic refutation.',
      },
      {
        phase: '4. Paradox & Value Integration',
        operation:
          'Diagnose whether negative emotions (tragedy, horror) are resolved via structural katharsis, make-believe quasi-fear, or cognitive curiosity, and weigh ethical vs. aesthetic interaction (ethicism vs. autonomism).',
        edgeCaseFailure:
          'Assuming moral flaws automatically destroy aesthetic brilliance (radical moralism) or can never affect artistic meaning (radical autonomism).',
      },
    ],
    workedCase: {
      scenario:
        'A museum displays a pristine factory-manufactured stainless-steel urinal identical to a plumbing fixture. A visitor dismisses it as "neither beautiful nor art, because my sink looks the same and anyone who likes it is just pretending."',
      diagnosis:
        'Phase 1 identifies Duchamp’s Fountain (1917) as an anti-retinal readymade whose contra-standard features are standard within conceptual art, triggering Danto’s indiscernibles test. Phase 2 notes that its artistic meaning operates via ironic artworld reference (exemplification/dhvani-like resonance) rather than retinal form. Phase 3 separates Kantian beauty of form from art-status: the work need not be "beautiful" to be art, though a Humean critic still evaluates its historical wit and salience.',
    },
  },
  wisdomOutline: [
    'Plato bans mimetic poetry for being a third-remove copy that feeds appetite; Aristotle redeems tragedy via structured plot (mythos) and katharsis.',
    'Hume’s Standard of Taste grounds aesthetic convergence in five empirical qualities of the true judge; Kant grounds it a priori in disinterested free play and sensus communis.',
    'In Kant (§9), judging the object must precede and produce the pleasure; if pleasure preceded judging, it would be merely empirical and private.',
    'Bharata’s Rasa Sūtra posits rasa from vibhāva, anubhāva, and vyabhicāribhāva; Abhinavagupta makes rasa a universalized manifestation (abhivyakti) in the sahṛdaya.',
    'Ānandavardhana elevates dhvani (suggestion) above abhidhā (literal) and lakṣaṇā (metaphor), crowning rasa-dhvani as poetry’s soul.',
    'Goodman separates autographic (forgeable, history-bound) from allographic (notation-bound) arts; Walton shows aesthetic look depends on historical categories.',
    'Danto proves manifest indiscernibility does not fix art-status: theory and art-history transfigure the commonplace.',
  ],
  connectionsAndPatterns: {
    recurringPatterns: [
      {
        name: 'Distance Without Indifference',
        mechanics:
          'Both Kant’s disinterestedness and Abhinavagupta’s sādhāraṇīkaraṇa strip egoistic, practical desire so that deep engagement or emotional savoring becomes possible without selfish interference.',
      },
      {
        name: 'Non-Reducible Semantic & Perceptual Emergence',
        mechanics:
          'Sibley’s aesthetic concepts (not condition-governed by non-aesthetic facts), Ānandavardhana’s dhvani (irreducible to abhidhā/lakṣaṇā), and Danto’s artistic meanings all resist mechanical deduction from lower-level properties.',
      },
      {
        name: 'The Paradox of Painful Pleasure',
        mechanics:
          'Aristotle’s katharsis, Hume’s "Of Tragedy," Abhinavagupta’s karuṇa-rasa, and Walton’s make-believe each explain why representations of grief and terror yield aesthetic delight rather than avoidance.',
      },
    ],
    crossConnections: [
      {
        targetSuiteId: 'epistemology',
        targetSuiteTitle: 'Epistemology',
        bridgeConcept: 'Acquaintance Principle & Aesthetic Testimony',
        structuralParallel:
          'Unlike ordinary empirical facts where testimony transmits knowledge, aesthetic judgments resist pure second-hand justification (Wollheim, Budd), echoing acquaintance debates in epistemology.',
      },
      {
        targetSuiteId: 'axiology',
        targetSuiteTitle: 'Axiology',
        bridgeConcept: 'Intrinsic Value, Fitting Attitudes & Buck-Passing',
        structuralParallel:
          'Aesthetic value debates (whether beauty is an intrinsic property or a fitting-attitude/buck-passing norm) mirror formal axiology’s analysis of the good and admiring.',
      },
      {
        targetSuiteId: 'indian-philosophy',
        targetSuiteTitle: 'Indian Philosophy',
        bridgeConcept: 'Śabda-Pramāṇa, Vyañjanā & Kashmir Śaivism',
        structuralParallel:
          'Sanskrit aesthetics directly extends Nyāya, Mīmāṃsā, and Vyākaraṇa debates over word-meaning (abhidhā/lakṣaṇā) and Kashmir Śaiva theories of luminous consciousness.',
      },
      {
        targetSuiteId: 'metaphysics',
        targetSuiteTitle: 'Metaphysics',
        bridgeConcept: 'Ontology of Artworks & Type-Token Distinction',
        structuralParallel:
          'Goodman’s allographic/autographic divide and Levinson’s indicated types instantiate core metaphysical puzzles about abstracta, tokens, and identity over time.',
      },
    ],
  },
  keyDistractors: [
    {
      id: 'dist-disinterested-apathetic',
      trapName: 'Disinterestedness as Boredom',
      confusedPair: 'Kantian disinterestedness vs. psychological indifference or lack of engagement',
      whySmartLearnersFallForIt:
        'In everyday English, "disinterested" is routinely misused as a synonym for "uninterested" or emotionally detached.',
      exactDistinction:
        'Kantian disinterestedness means having no stake in the real existence or practical possession of the object (unlike appetite or moral duty), which enables intense contemplative absorption.',
    },
    {
      id: 'dist-dhvani-metaphor',
      trapName: 'Dhvani Reduced to Metaphor',
      confusedPair: 'Vyañjanā (dhvani/suggestion) vs. Lakṣaṇā (secondary/metaphorical indication)',
      whySmartLearnersFallForIt:
        'Both dhvani and metaphor go beyond literal dictionary sense (abhidhā), tempting readers to conflate all non-literal poetry with metaphor.',
      exactDistinction:
        'Lakṣaṇā is triggered by a literal incompatibility (mukhyārtha-bādha) and settles on a conventional secondary sense, whereas dhvani operates even when literal sense holds and opens an unparaphrasable resonance (especially rasa).',
    },
    {
      id: 'dist-autographic-unique',
      trapName: 'Autographic as Single-Copy',
      confusedPair: 'Goodman’s autographic/allographic vs. singular/multiple works',
      whySmartLearnersFallForIt:
        'Paintings are single-copy and autographic, while novels are multiple-copy and allographic, suggesting the distinction tracks copy count.',
      exactDistinction:
        'Printmaking (etchings, woodcuts) produces multiple copies yet remains autographic because provenance from the original plate—not a notation—fixes authenticity.',
    },
    {
      id: 'dist-sublime-intense-beauty',
      trapName: 'Sublime as Extreme Beauty',
      confusedPair: 'The Kantian Sublime (Erhabene) vs. a very high degree of the Beautiful',
      whySmartLearnersFallForIt:
        'Colloquial speech calls breathtaking landscapes "sublime beauty," blurring two distinct aesthetic categories.',
      exactDistinction:
        'In Kant, beauty concerns bounded form and harmonious free play, whereas the sublime involves formlessness or overwhelming magnitude/power, yielding a negative pleasure via frustration of imagination and triumph of reason.',
    },
    {
      id: 'dist-rasa-ordinary-emotion',
      trapName: 'Rasa as Personal Emotion',
      confusedPair: 'Rasa vs. Sthāyibhāva (ordinary durable emotion)',
      whySmartLearnersFallForIt:
        'Both bear corresponding emotional names (e.g., śṛṅgāra/rati, karuṇa/śoka), making rasa look like a merely intensified feeling.',
      exactDistinction:
        'Sthāyibhāva is an ego-bound, ordinary psychological emotion (like personal grief, śoka, which pains us); rasa (karuṇa) is its universalized, obstacle-free aesthetic savoring (alaukika camatkāra).',
    },
  ],
  questions: [
    // ================= BASIC (Q1 - Q12) =================
    {
      id: 'aes-q01',
      number: 1,
      tier: 'Basic',
      topic: 'Plato on Mimesis',
      sourceAnchor: 'Plato, Republic Book X (597e–598b)',
      stem: 'Why does Socrates in Book X of Plato’s Republic classify the tragic poet and painter as standing at "three removes from nature and truth"?',
      options: [
        'Because the artist imitates sensible objects, which are themselves copies of the eternal Forms.',
        'Because art is composed in three metrical feet that distort dialectical prose.',
        'Because poets borrow their myths from three older civilizations without verifying them.',
        'Because poetic inspiration requires three stages of ecstatic madness before composition.',
      ],
      correctIndex: 0,
      correctExplanation:
        'In Republic X, the Form is first in reality, the craftsman’s bed is second (an imitation of the Form), and the painter’s or poet’s imitation of the sensible appearance is third—hence at three removes from truth.',
      distractorAnalysis: {
        1: {
          trapName: 'Prosodic Literalism',
          whyTempting: 'Book III discusses poetic meter and rhythm in education.',
          refutation: 'The "three removes" in Book X is an ontological hierarchy (Form -> artifact -> appearance), not a metrical count.',
        },
        2: {
          trapName: 'Historical Diffusion Fabrication',
          whyTempting: 'Plato sometimes cites Egyptian antiquity in Timaeus/Laws.',
          refutation: 'Republic X derives the three removes purely from the Theory of Forms and craftsmanship.',
        },
        3: {
          trapName: 'Ion/Phaedrus Conflation',
          whyTempting: 'Phaedrus discusses divine madness and Ion discusses poetic inspiration.',
          refutation: 'Republic X’s three-removes argument focuses on ontological distance from Forms, not stages of madness.',
        },
      },
    },
    {
      id: 'aes-q02',
      number: 2,
      tier: 'Basic',
      topic: 'Aristotle’s Definition of Tragedy',
      sourceAnchor: 'Aristotle, Poetics 6 (1449b24–28)',
      stem: 'According to Aristotle’s Poetics, which pair of emotions does tragedy specifically arouse in order to accomplish its katharsis?',
      options: [
        'Pity (eleos) and fear (phobos)',
        'Wonder (thauma) and civic pride (philotimia)',
        'Anger (orgē) and shame (aidōs)',
        'Grief (lupē) and envy (phthonos)',
      ],
      correctIndex: 0,
      correctExplanation:
        'Aristotle defines tragedy as the imitation of a serious, complete action accomplishing through pity (eleos) and fear (phobos) the katharsis of such emotions.',
      distractorAnalysis: {
        1: {
          trapName: 'Philosophical Origin Conflation',
          whyTempting: 'Aristotle calls wonder (thauma) the beginning of philosophy in Metaphysics A.',
          refutation: 'While Poetics 9 notes the marvelous (thaumaston), the katharsis formula explicitly specifies pity and fear.',
        },
        2: {
          trapName: 'Rhetoric Emotion Swap',
          whyTempting: 'Aristotle analyzes anger and shame extensively in Book II of the Rhetoric.',
          refutation: 'Tragic katharsis in Poetics 6 specifically targets pity and fear, not forensic anger or shame.',
        },
        3: {
          trapName: 'Philebus Mixture Confusion',
          whyTempting: 'Plato’s Philebus links comedy to a mixture of pain and envy (phthonos).',
          refutation: 'Envy belongs to Platonic accounts of comic malice, whereas Aristotelian tragedy turns on pity and fear.',
        },
      },
    },
    {
      id: 'aes-q03',
      number: 3,
      tier: 'Basic',
      topic: 'Primacy of Plot in Poetics',
      sourceAnchor: 'Aristotle, Poetics 6 (1450a15–39)',
      stem: 'Which of the six qualitative parts of tragedy does Aristotle call "the principle and, as it were, the soul of tragedy"?',
      options: [
        'Plot (mythos)',
        'Character (ēthos)',
        'Diction (lexis)',
        'Spectacle (opsis)',
      ],
      correctIndex: 0,
      correctExplanation:
        'Aristotle declares plot (mythos)—the arrangement of incidents—to be the first principle and soul (psychē) of tragedy, since tragedy imitates action and life rather than static character.',
      distractorAnalysis: {
        1: {
          trapName: 'Modern Novel Bias',
          whyTempting: 'Modern readers often assume psychological character depth is primary in drama.',
          refutation: 'Aristotle explicitly subordinates character (ēthos) to plot, noting a tragedy can exist without character study but never without action.',
        },
        2: {
          trapName: 'Poetic Style Focus',
          whyTempting: 'Because tragedies are written in verse, verbal craft seems central.',
          refutation: 'Aristotle ranks diction fourth, behind plot, character, and thought (dianoia).',
        },
        3: {
          trapName: 'Theatrical Staging Illusion',
          whyTempting: 'Stagecraft and visual effects dominate live performance.',
          refutation: 'Aristotle calls spectacle (opsis) the least artistic part and most extraneous to the poet’s craft.',
        },
      },
    },
    {
      id: 'aes-q04',
      number: 4,
      tier: 'Basic',
      topic: 'Kant’s First Moment of Taste',
      sourceAnchor: 'Kant, Critique of the Power of Judgment §§1–5',
      stem: 'In Kant’s Analytic of the Beautiful, what distinguishes the liking for the Beautiful from the liking for the Agreeable and the Good?',
      options: [
        'Only the Beautiful requires conceptual proof of moral perfection.',
        'Only the Beautiful motivates practical action to possess or produce the object.',
        'Only the Beautiful depends on private sensory gratification of the palate or touch.',
        'Only the Beautiful rests on a purely disinterested satisfaction indifferent to the object’s real existence.',
      ],
      correctIndex: 3,
      correctExplanation:
        'Kant argues (§5) that both the Agreeable (sensory inclination) and the Good (moral or instrumental approval) involve an interest in the object’s existence; only taste in the Beautiful is disinterested and free.',
      distractorAnalysis: {
        0: {
          trapName: 'Perfectionist Rationalism',
          whyTempting: 'Baumgarten and Wolff defined beauty as sensory cognition of perfection.',
          refutation: 'Kant explicitly rejects Wolffian perfectionism in §15 because beauty involves no determinate concept of perfection.',
        },
        1: {
          trapName: 'Practical Interest Trap',
          whyTempting: 'Beautiful things often attract desire in ordinary life.',
          refutation: 'Desire to possess or produce marks interest in existence, which belongs to the Agreeable or the Good, not pure taste.',
        },
        2: {
          trapName: 'Agreeable Conflation',
          whyTempting: 'Aesthetics etymologically stems from sense perception (aisthēsis).',
          refutation: 'Private sensory gratification defines the Agreeable (§3), not the Beautiful.',
        },
      },
    },
    {
      id: 'aes-q05',
      number: 5,
      tier: 'Basic',
      topic: 'Bharata’s Rasa Sūtra',
      sourceAnchor: 'Bharata Muni, Nāṭyaśāstra 6.31',
      stem: 'In Bharata’s canonical Rasa Sūtra ("vibhāvānubhāva-vyabhicāri-saṃyogād rasa-niṣpattiḥ"), what are the three elements whose conjunction brings forth rasa?',
      options: [
        'Determinants/causes (vibhāva), physical consequents (anubhāva), and transitory states (vyabhicāribhāva)',
        'Metre (chandas), melody (svara), and dance posture (mudrā)',
        'Literal meaning (abhidhā), metaphor (lakṣaṇā), and suggestion (vyañjanā)',
        'Hero (nāyaka), heroine (nāyikā), and jester (vidūṣaka)',
      ],
      correctIndex: 0,
      correctExplanation:
        'Bharata’s sūtra states that rasa arises from the conjunction of vibhāvas (objective causes/stimuli), anubhāvas (bodily expressions), and vyabhicāribhāvas (fleeting ancillary feelings) acting upon a latent sthāyibhāva.',
      distractorAnalysis: {
        1: {
          trapName: 'Performance Component Confusion',
          whyTempting: 'Nāṭyaśāstra covers music, prosody, and gesture in detail.',
          refutation: 'Those are theatrical media, not the three technical terms named in the Rasa Sūtra.',
        },
        2: {
          trapName: 'Semantic Function Swap',
          whyTempting: 'Abhidhā, lakṣaṇā, and vyañjanā are central to Sanskrit poetics.',
          refutation: 'Those three belong to the theory of verbal signification (śabda-śakti) systematized later around dhvani.',
        },
        3: {
          trapName: 'Dramatis Personae Trap',
          whyTempting: 'Stock character types appear in Sanskrit dramaturgical manuals.',
          refutation: 'Characters serve as the locus (āśraya/ālambana vibhāva), not the three causal factors in Bharata’s formula.',
        },
      },
    },
    {
      id: 'aes-q06',
      number: 6,
      tier: 'Basic',
      topic: 'Hume’s True Judges',
      sourceAnchor: 'David Hume, "Of the Standard of Taste" (1757)',
      stem: 'How does David Hume resolve the apparent contradiction between wide disagreement in taste and our conviction that some works (e.g., Homer) are objectively superior to inferior ones?',
      options: [
        'By appealing to an innate rationalist Idea of Beauty shared by all geometricians.',
        'By identifying the joint verdict of "true judges" endowed with strong sense, delicate sentiment, practice, comparison, and freedom from prejudice.',
        'By polling the statistical majority of casual readers in each historical era.',
        'By showing that beauty is a primary physical quality like mass and extension.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Hume grounds the standard of taste in the joint verdict of qualified critics possessing five traits: strong sense, united to delicate sentiment, improved by practice, perfected by comparison, and cleared of all prejudice.',
      distractorAnalysis: {
        0: {
          trapName: 'Rationalist Innatism',
          whyTempting: 'Earlier 18th-century thinkers like Hutcheson posited an internal sense.',
          refutation: 'Hume is an empiricist who rejects innate rationalist proofs of beauty.',
        },
        2: {
          trapName: 'Populist Relativism',
          whyTempting: 'Sentiment-based aesthetics can look like mere majority vote.',
          refutation: 'Hume explicitly denies that untrained popular opinion sets the standard; only rare true judges do.',
        },
        3: {
          trapName: 'Primary-Quality Realism',
          whyTempting: 'Hume says certain qualities in objects are fitted by nature to produce pleasure.',
          refutation: 'Hume explicitly affirms that beauty is not a quality in things themselves, but a sentiment in the mind triggered by relational properties.',
        },
      },
    },
    {
      id: 'aes-q07',
      number: 7,
      tier: 'Basic',
      topic: 'Longinus on the Sublime',
      sourceAnchor: 'Longinus, On the Sublime (Peri Hypsous) 1.4',
      stem: 'In Longinus’s On the Sublime, how does the effect of true sublimity (hypsos) differ from ordinary rhetorical persuasion?',
      options: [
        'Sublimity does not merely persuade an audience; it transports (ekstasis) them with irresistible power like a thunderbolt.',
        'Sublimity induces quiet methodical agreement step by step, whereas persuasion overwhelms reason.',
        'Sublimity avoids all grand emotions and restricts itself to plain conversational diction.',
        'Sublimity is strictly confined to visual architecture and cannot occur in language.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Longinus famously contrasts persuasion (which we can resist and evaluate calmly) with sublimity, which strikes with sudden force, scattering everything before it and transporting the listener into ekstasis.',
      distractorAnalysis: {
        1: {
          trapName: 'Inversion Error',
          whyTempting: 'Both persuasion and sublimity are rhetorical terms in antiquity.',
          refutation: 'This reverses Longinus’s explicit contrast: methodical persuasion is gradual; sublimity is sudden transport.',
        },
        2: {
          trapName: 'Attic Plain-Style Confusion',
          whyTempting: 'Classical rhetoric recognized a plain style (genus humile) alongside the grand style.',
          refutation: 'Longinus lists elevated thought and vehement passion as the top two sources of sublimity.',
        },
        3: {
          trapName: 'Kantian Scope Anachronism',
          whyTempting: 'Kant focuses the sublime heavily on natural spectacles like Alps and storms.',
          refutation: 'Longinus’s Peri Hypsous is primarily a literary-rhetorical treatise examining Homer, Sappho, Demosthenes, and Genesis.',
        },
      },
    },
    {
      id: 'aes-q08',
      number: 8,
      tier: 'Basic',
      topic: 'Intentional Fallacy',
      sourceAnchor: 'W. K. Wimsatt & Monroe Beardsley, "The Intentional Fallacy" (1946)',
      stem: 'What claim do Wimsatt and Beardsley defend under the label "the Intentional Fallacy"?',
      options: [
        'That the design or intention of the author is neither available nor desirable as a standard for judging the success of a literary work.',
        'That artists never intend to communicate anything in their works.',
        'That readers should never interpret metaphors figuratively.',
        'That biographical research is legally prohibited in literary criticism.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Wimsatt and Beardsley argue that a poem becomes public upon release and must be judged by the internal evidence of the text itself rather than private authorial intentions.',
      distractorAnalysis: {
        1: {
          trapName: 'Psychological Denial Strawman',
          whyTempting: 'Critics sometimes caricature New Criticism as denying authors are conscious agents.',
          refutation: 'Wimsatt and Beardsley acknowledge poems arise from designing intellects; they deny intention is the critical standard of meaning or success.',
        },
        2: {
          trapName: 'Literalist Distortion',
          whyTempting: 'Rejecting external intent might sound like restricting meaning to bare literalism.',
          refutation: 'New Critics prize rich textual ambiguity, irony, and metaphor grounded in public linguistic conventions.',
        },
        3: {
          trapName: 'Strawman Hyperbole',
          whyTempting: 'The word "fallacy" sounds normative.',
          refutation: 'It is a methodological/evaluative error in criticism, not a legal prohibition.',
        },
      },
    },
    {
      id: 'aes-q09',
      number: 9,
      tier: 'Basic',
      topic: 'Clive Bell’s Significant Form',
      sourceAnchor: 'Clive Bell, Art (1914), Ch. 1',
      stem: 'According to Clive Bell’s formalist aesthetic theory, what is the sole common quality essential to all works of visual art?',
      options: [
        'Photorealistic fidelity to natural appearances',
        'Moral uplift and civic utility',
        'Significant form—lines and colors combined in relations that stir the aesthetic emotion',
        'Institutional endorsement by a national academy',
      ],
      correctIndex: 2,
      correctExplanation:
        'Bell defines art by its capacity to provoke the "aesthetic emotion" through "significant form": distinctive arrangements and relations of lines, colors, and spatial forms independent of representational content.',
      distractorAnalysis: {
        0: {
          trapName: 'Mimetic Orthodoxy',
          whyTempting: 'Traditional Western painting prized accurate imitation.',
          refutation: 'Bell explicitly argues that descriptive representation is irrelevant to artistic value (challenging Victorian academicism in favor of Cézanne).',
        },
        1: {
          trapName: 'Didactic Moralism',
          whyTempting: 'Tolstoy’s What Is Art? (1898) tied art closely to moral/religious feeling.',
          refutation: 'Bell insists the aesthetic emotion transcends everyday life and moral utility.',
        },
        3: {
          trapName: 'Institutional Anachronism',
          whyTempting: 'Dickie’s institutional theory is a major 20th-century definition of art.',
          refutation: 'Bell is an aesthetic formalist (1914), predating Danto and Dickie’s institutional theories by half a century.',
        },
      },
    },
    {
      id: 'aes-q10',
      number: 10,
      tier: 'Basic',
      topic: 'Schiller’s Play Drive',
      sourceAnchor: 'Friedrich Schiller, Letters on the Aesthetic Education of Man (Letters 12–15)',
      stem: 'In Schiller’s Letters on the Aesthetic Education of Man, which psychological drive mediates between the sensuous drive (Stofftrieb) and the formal drive (Formtrieb)?',
      options: [
        'The will to power (Wille zur Macht)',
        'The play drive (Spieltrieb), whose object is living form (beauty)',
        'The death drive (Todestrieb)',
        'The empathetic drive (Einfühlungstrieb)',
      ],
      correctIndex: 1,
      correctExplanation:
        'Schiller introduces the play drive (Spieltrieb) as the synthesis uniting the passive, time-bound sensuous drive (life) and the active, rational formal drive (shape), with "living form" (beauty) as its object.',
      distractorAnalysis: {
        0: {
          trapName: 'Nietzschean Anticipation Error',
          whyTempting: 'Schiller influenced 19th-century German aesthetics deeply.',
          refutation: 'Will to power is Nietzschean, whereas Schiller writes in 1795 under Kantian influence.',
        },
        2: {
          trapName: 'Psychoanalytic Anachronism',
          whyTempting: 'Drive theory (Trieb) is prominent in Freud.',
          refutation: 'Todestrieb belongs to Freud (1920), not Schiller’s 1795 aesthetic triad.',
        },
        3: {
          trapName: 'Lipps Empathy Conflation',
          whyTempting: 'Einfühlung (empathy) was central to late-19th-century German aesthetics (Vischer, Lipps).',
          refutation: 'Schiller’s third drive is specifically Spieltrieb ("man is only wholly a man when he is playing").',
        },
      },
    },
    {
      id: 'aes-q11',
      number: 11,
      tier: 'Basic',
      topic: 'Danto’s Artworld',
      sourceAnchor: 'Arthur Danto, "The Artworld" (1964)',
      stem: 'What philosophical lesson does Arthur Danto draw from Andy Warhol’s Brillo Box (1964) compared with an ordinary supermarket Brillo carton?',
      options: [
        'That what differentiates art from non-art is not an exhibited sensory property, but an atmosphere of artistic theory and art history.',
        'That Warhol’s craftsmanship was subtly superior in wooden joinery.',
        'That commercial packaging should replace sculpture in museums permanently.',
        'That visual art has no meaningful difference from everyday utility.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Danto argues that when two objects are perceptually indiscernible, only an "atmosphere of artistic theory, a knowledge of the history of art: an artworld" enables the Warhol box to be an artwork.',
      distractorAnalysis: {
        1: {
          trapName: 'Craft-Difference Denial',
          whyTempting: 'Warhol’s boxes were actually painted plywood rather than cardboard, which might seem decisive.',
          refutation: 'Danto treats the pair as a philosophical thought experiment of manifest perceptual indiscernibility; material difference is incidental to his conceptual claim.',
        },
        2: {
          trapName: 'Curatorial Prescription Misreading',
          whyTempting: 'Pop Art’s entry into museums shocked traditionalists.',
          refutation: 'Danto offers a conceptual ontology of art, not a curatorial manifesto against sculpture.',
        },
        3: {
          trapName: 'Art-Life Collapse',
          whyTempting: 'Indiscernibility might suggest art and non-art are identical.',
          refutation: 'Danto insists the two have radically different meanings and ontological status despite identical appearance.',
        },
      },
    },
    {
      id: 'aes-q12',
      number: 12,
      tier: 'Basic',
      topic: 'Sibley’s Aesthetic Concepts',
      sourceAnchor: 'Frank Sibley, "Aesthetic Concepts" (1959)',
      stem: 'According to Frank Sibley, what distinguishes aesthetic concepts (e.g., "graceful," "garish," "unified") from non-aesthetic concepts (e.g., "square," "red," "contains three figures")?',
      options: [
        'Aesthetic concepts require special technical instruments to measure.',
        'Aesthetic concepts are purely arbitrary emojis with no public criteria.',
        'Aesthetic concepts are not positively condition-governed by non-aesthetic features and require the exercise of taste or perceptiveness.',
        'Aesthetic concepts can always be deduced logically from lists of geometric properties.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Sibley argues that while aesthetic features depend on non-aesthetic features, there are no sufficient non-aesthetic conditions that mechanically entail an aesthetic concept; discerning them requires taste.',
      distractorAnalysis: {
        0: {
          trapName: 'Scientistic Reduction',
          whyTempting: 'Empirical aesthetics uses psychophysics and colorimetry.',
          refutation: 'Sibley denies that instruments or rule-following algorithms can verify grace or delicacy.',
        },
        1: {
          trapName: 'Subjectivist Leap',
          whyTempting: 'Lack of deductive rules can look like anything-goes relativism.',
          refutation: 'Sibley emphasizes that aesthetic concepts can be negatively condition-governed and supported by critical pointing, not arbitrary.',
        },
        3: {
          trapName: 'Condition-Governed Fallacy',
          whyTempting: 'Some terms like "intelligent" or "courageous" have rough behavioral criteria.',
          refutation: 'Sibley’s core thesis is precisely the denial of positive sufficient non-aesthetic conditions for aesthetic terms.',
        },
      },
    },

    // ================= INTERMEDIATE (Q13 - Q25) =================
    {
      id: 'aes-q13',
      number: 13,
      tier: 'Intermediate',
      topic: 'Free vs. Adherent Beauty',
      sourceAnchor: 'Kant, Critique of the Power of Judgment §16',
      stem: 'In §16 of the Critique of the Power of Judgment, how does Kant distinguish free beauty (pulchritudo vaga) from adherent beauty (pulchritudo adhaerens)?',
      options: [
        'Free beauty is found only in wild nature, while adherent beauty applies exclusively to oil painting.',
        'Free beauty pleases only experts, while adherent beauty pleases everyone universally.',
        'Free beauty presupposes no concept of what the object ought to be, whereas adherent beauty presupposes a concept of the object’s purpose and perfection.',
        'Free beauty is disinterested, whereas adherent beauty is identical to the Agreeable.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Kant contrasts free beauty (e.g., flowers, birds, wallpaper arabesques, music without text), judged without a concept of purpose, with adherent beauty (e.g., a human body, horse, or church), where a concept of the kind constrains aesthetic judgment.',
      distractorAnalysis: {
        0: {
          trapName: 'Nature-Art Bifurcation',
          whyTempting: 'Kant’s prime examples of free beauty are flowers and crustaceans.',
          refutation: 'Kant explicitly includes human designs like foliate borders on wallpaper and music without theme as free beauties.',
        },
        1: {
          trapName: 'Elitist Inversion',
          whyTempting: 'Adherent beauty involves conceptual knowledge.',
          refutation: 'For Kant, pure (free) judgments of taste actually have the clearest claim to universal validity unclouded by concepts.',
        },
        3: {
          trapName: 'Agreeable Reduction',
          whyTempting: 'Adherent beauty is "impure" relative to pure taste.',
          refutation: 'Adherent beauty is conditioned by a concept of perfection (the Good), not reduced to sensory appetite (the Agreeable).',
        },
      },
    },
    {
      id: 'aes-q14',
      number: 14,
      tier: 'Intermediate',
      topic: 'Mathematical vs. Dynamical Sublime',
      sourceAnchor: 'Kant, Critique of the Power of Judgment §§25–28',
      stem: 'How does Kant’s Mathematical Sublime differ from his Dynamical Sublime?',
      options: [
        'The Mathematical Sublime involves pain only, while the Dynamical Sublime involves pleasure only.',
        'The Mathematical Sublime applies strictly to geometric proofs, while the Dynamical Sublime applies to kinetic sculptures.',
        'The Mathematical Sublime arises from overwhelming magnitude that defeats imaginative comprehension; the Dynamical Sublime arises from overwhelming natural might against which our physical power is negligible, awakening our moral superiority.',
        'The Mathematical Sublime belongs to the understanding, while the Dynamical Sublime belongs to the senses.',
      ],
      correctIndex: 2,
      correctExplanation:
        'In Kant, the Mathematical Sublime concerns nature’s sheer magnitude (exceeding imaginative synthesis while reason demands totality), whereas the Dynamical Sublime concerns nature’s fearsome power (e.g., storming oceans) contemplated from safety, revealing our supersensible moral vocation.',
      distractorAnalysis: {
        0: {
          trapName: 'Split-Affect Error',
          whyTempting: 'Kant describes the sublime as a complex mixture of displeasure and pleasure.',
          refutation: 'Both forms of the sublime involve the dual movement of initial check/humiliation of sensibility followed by rational elevation.',
        },
        1: {
          trapName: 'Literal Topic Trap',
          whyTempting: 'The words "mathematical" and "dynamical" suggest math vs. moving objects.',
          refutation: 'Kant borrows these terms from the Categories’ division in the first Critique to contrast magnitude (quantity) with force/might (causality).',
        },
        3: {
          trapName: 'Faculty Misassignment',
          whyTempting: 'Mathematics seems tied to the understanding.',
          refutation: 'Both sublimes involve the interplay of imagination and reason—unlike beauty, which involves imagination and understanding.',
        },
      },
    },
    {
      id: 'aes-q15',
      number: 15,
      tier: 'Intermediate',
      topic: 'Hume’s Wine-Tasting Parable',
      sourceAnchor: 'David Hume, "Of the Standard of Taste" (1757), citing Cervantes’s Don Quixote',
      stem: 'What point does Hume illustrate by retelling Sancho Panza’s story of the two kinsmen who taste a hogshead of wine and detect leather and iron?',
      options: [
        'That all taste judgments are irreducibly subjective illusions.',
        'That untrained peasants judge wine better than aristocrats.',
        'That physical impurities always ruin aesthetic value.',
        'That "delicacy of taste" detects minute component qualities in an object—confirmed when a leather-thonged iron key is later found at the bottom of the cask.',
      ],
      correctIndex: 3,
      correctExplanation:
        'Hume cites the Don Quixote episode to illustrate delicacy of taste: though mocked at first, the two kinsmen’s sensitivity to trace iron and leather was vindicated by the key with a leathern thong at the bottom.',
      distractorAnalysis: {
        0: {
          trapName: 'Skeptical Misreading',
          whyTempting: 'Hume begins the essay noting the apparent diversity of taste.',
          refutation: 'The story serves the exact opposite aim: vindicating objective grounding for critic sensitivity.',
        },
        1: {
          trapName: 'Class Inversion Trap',
          whyTempting: 'Sancho Panza is a peasant telling a folksy tale.',
          refutation: 'The kinsmen are portrayed as inheriting expert palate lineage, not as untrained amateurs.',
        },
        2: {
          trapName: 'Contamination Literalism',
          whyTempting: 'A key in wine sounds like spoilage.',
          refutation: 'Hume uses the key purely as an epistemic proof that perceptual delicacy tracks real micro-features.',
        },
      },
    },
    {
      id: 'aes-q16',
      number: 16,
      tier: 'Intermediate',
      topic: 'Hume’s Paradox of Tragedy',
      sourceAnchor: 'David Hume, "Of Tragedy" (1757)',
      stem: 'How does Hume explain why spectators take pleasure in tragic depictions of terror, sorrow, and affliction that would distress them in real life?',
      options: [
        'Spectators secretly enjoy seeing rivals suffer out of schadenfreude.',
        'The beauty of eloquence, imitation, and artistic form converts the subordinate painful passion into an intensified pleasurable sentiment.',
        'Spectators fail to believe anyone is suffering, so they feel no emotion at all.',
        'Tragedy proves that human beings have a self-destructive death instinct.',
      ],
      correctIndex: 1,
      correctExplanation:
        'In "Of Tragedy," Hume argues for an affective conversion: the delight in expressive eloquence and artistic imitation dominates and redirects the subordinate painful agitation of pity and sorrow, swelling the total pleasure.',
      distractorAnalysis: {
        0: {
          trapName: 'Lucretian/Hobbesian Reduction',
          whyTempting: 'Lucretius noted the relief of watching a shipwreck from safe shore.',
          refutation: 'Hume rejects mere safety-relief (Fontenelle) or malice as insufficient to explain the active intensification of tragic pleasure.',
        },
        2: {
          trapName: 'Affective Nullification',
          whyTempting: 'Fictionality attenuates distress.',
          refutation: 'Hume insists the painful passion really is aroused and supplies the momentum that eloquence converts into pleasure.',
        },
        3: {
          trapName: 'Freudian Anachronism',
          whyTempting: 'Appealing to perverse drives looks deep.',
          refutation: 'Hume’s mechanism is associative passion-conversion, not a death drive.',
        },
      },
    },
    {
      id: 'aes-q17',
      number: 17,
      tier: 'Intermediate',
      topic: 'Nietzsche’s Apollonian and Dionysian',
      sourceAnchor: 'Friedrich Nietzsche, The Birth of Tragedy (1872), §§1–4',
      stem: 'In Nietzsche’s The Birth of Tragedy, what do the Apollonian and Dionysian drives respectively represent?',
      options: [
        'Apollonian: scientific logic; Dionysian: Christian asceticism.',
        'Apollonian: lyrical music; Dionysian: marble sculpture.',
        'Apollonian: dream-like measured form, individuation, and plastic beauty; Dionysian: intoxicating ecstasy, dissolution of the principium individuationis, and primordial unity.',
        'Apollonian: tragic chaos; Dionysian: Socratic optimism.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Nietzsche pairs Apollo (dream, measured appearance, individuation, sculpture/epic) with Dionysus (intoxication, shattering of individuality, music/chorus), arguing Attic tragedy fused both before Socratic rationalism killed it.',
      distractorAnalysis: {
        0: {
          trapName: 'Socratic Conflation',
          whyTempting: 'Apollo is associated with clarity and light.',
          refutation: 'Nietzsche starkly separates Apollonian artistic illusion from Socratic dialectical optimism, and views Christianity as hostile to Dionysian affirmation.',
        },
        1: {
          trapName: 'Medium Swap',
          whyTempting: 'Both drives correspond to artistic media.',
          refutation: 'This reverses them: sculpture is Apollonian; non-imagistic music (following Schopenhauer) is Dionysian.',
        },
        3: {
          trapName: 'Triadic Collapse',
          whyTempting: 'Socrates appears prominently in The Birth of Tragedy.',
          refutation: 'Socrates represents the third, anti-tragic theoretical force that expelled the Dionysian.',
        },
      },
    },
    {
      id: 'aes-q18',
      number: 18,
      tier: 'Intermediate',
      topic: 'Schopenhauer on Aesthetic Contemplation',
      sourceAnchor: 'Arthur Schopenhauer, The World as Will and Representation, Vol. I, Book III (§§34–38)',
      stem: 'Why does Schopenhauer regard genuine aesthetic contemplation as a temporary liberation from suffering?',
      options: [
        'Because art proves that the physical universe is morally harmonious.',
        'Because artworks distract the intellect by satisfying bodily desires.',
        'Because the observer ceases to view objects through the principle of sufficient reason and becomes a "pure, will-less subject of knowledge," beholding Platonic Ideas.',
        'Because aesthetics converts the blind Will into rational political progress.',
      ],
      correctIndex: 2,
      correctExplanation:
        'For Schopenhauer, suffering stems from endless striving of the Will; in aesthetic contemplation we drop egoistic willing and relational utility, becoming the "pure, will-less, painless, timeless subject of knowledge" apprehending timeless Platonic Ideas.',
      distractorAnalysis: {
        0: {
          trapName: 'Leibnizian Optimism Error',
          whyTempting: 'Artistic harmony can suggest cosmic optimism.',
          refutation: 'Schopenhauer is a radical pessimist for whom the world as Will is blind and strife-ridden.',
        },
        1: {
          trapName: 'Charm vs. Beauty Trap',
          whyTempting: 'Sensual paintings stimulate appetite.',
          refutation: 'Schopenhauer explicitly condemns "the charming" (das Reizende, e.g., appetizing still lifes or erotic nudes) as anti-aesthetic because it reawakens the Will.',
        },
        3: {
          trapName: 'Hegelian Progressivism',
          whyTempting: '19th-century German philosophy often links mind to history.',
          refutation: 'Schopenhauer vehemently rejects Hegelian historical teleology.',
        },
      },
    },
    {
      id: 'aes-q19',
      number: 19,
      tier: 'Intermediate',
      topic: 'Collingwood on Art vs. Craft & Arousal',
      sourceAnchor: 'R. G. Collingwood, The Principles of Art (1938), Chs. II, VI',
      stem: 'According to R. G. Collingwood, why is "arousing emotion" in an audience (like horror or patriotic fervor) NOT the defining work of art proper?',
      options: [
        'Because premeditated arousal of a pre-specified emotion is "craft" (amusement or magic), whereas art proper clarifies and individualizes an initially unformed emotion through imaginative expression.',
        'Because artworks must avoid all emotional content and remain purely geometric.',
        'Because audiences are incapable of feeling emotions toward imaginary characters.',
        'Because emotions belong only to the composer’s subconscious and cannot enter language.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Collingwood’s Expression Theory distinguishes craft (means-end technique producing a pre-conceived result, like amusement art or propaganda/magic) from art proper, where the artist discovers what emotion they feel only in the act of expressing it.',
      distractorAnalysis: {
        1: {
          trapName: 'Formalist Misattribution',
          whyTempting: 'Anti-arousal sounds like anti-emotion formalism.',
          refutation: 'Collingwood puts emotion at the center of art; he distinguishes expressing/clarifying emotion from manufacturing emotional reactions.',
        },
        2: {
          trapName: 'Radford Fiction Paradox Swap',
          whyTempting: 'Philosophy of fiction asks whether emotions toward fiction are rational.',
          refutation: 'Collingwood is analyzing artistic creation vs. technical craft, not the paradox of fiction.',
        },
        3: {
          trapName: 'Ineffability Overstatement',
          whyTempting: 'Unformed feelings start out obscure.',
          refutation: 'For Collingwood, art is literally a form of language that brings initially obscure feeling into full conscious articulation.',
        },
      },
    },
    {
      id: 'aes-q20',
      number: 20,
      tier: 'Intermediate',
      topic: 'Goodman’s Autographic vs. Allographic',
      sourceAnchor: 'Nelson Goodman, Languages of Art (1968), Ch. 3',
      stem: 'Which pair correctly illustrates Nelson Goodman’s distinction between an autographic work and an allographic work?',
      options: [
        'Autographic: a novel by Jane Austen; Allographic: an oil painting by Rembrandt.',
        'Autographic: an etching by Dürer (multiple copies, forgery possible); Allographic: a Beethoven symphony score (identity fixed by notational compliance).',
        'Autographic: any work signed by its creator; Allographic: any anonymous folk work.',
        'Autographic: any work using words; Allographic: any work using paint.',
      ],
      correctIndex: 1,
      correctExplanation:
        'For Goodman, a work is autographic iff the distinction between original and forgery is significant (history of production matters)—which includes both paintings and multi-copy etchings. A work is allographic (symphonies, literary texts) when a notation fixes spelling/identity regardless of copy provenance.',
      distractorAnalysis: {
        0: {
          trapName: 'Polarity Inversion',
          whyTempting: 'The prefixes auto- and allo- can easily be flipped.',
          refutation: 'Paintings are autographic; novels are allographic.',
        },
        2: {
          trapName: 'Etymological Trap ("Auto-graph")',
          whyTempting: '"Autograph" literally means a signature.',
          refutation: 'Autographic concerns historical production lineage (forgeability), not whether the artist signed the piece.',
        },
        3: {
          trapName: 'Medium-Only Misreading',
          whyTempting: 'Literature uses words and painting uses pigment.',
          refutation: 'Autographic/allographic turns on notationality and forgeability, not word vs. pigment; cast bronze sculpture is autographic without paint.',
        },
      },
    },
    {
      id: 'aes-q21',
      number: 21,
      tier: 'Intermediate',
      topic: 'Walton’s Categories of Art',
      sourceAnchor: 'Kendall Walton, "Categories of Art" (1970)',
      stem: 'In Kendall Walton’s "Guernicas" thought experiment, what does imagining a society where artworks are reliefs molded like Picasso’s Guernica demonstrate?',
      options: [
        'That Picasso’s Guernica has no aesthetic value outside 20th-century Spain.',
        'That whether a work looks violent/dynamic or serene/static depends on which features are standard, variable, or contra-standard in the category under which it is perceived.',
        'That 3D reliefs are always superior to 2D paintings.',
        'That aesthetic properties are purely chemical properties of paint.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Walton shows that for us (seeing Guernica in the category of paintings, where flatness is standard), its jagged 2D shapes appear dynamic and violent; for a society where Guernica-reliefs are standard, Picasso’s flat canvas would have a shocking contra-standard flatness and might seem serene or lifeless.',
      distractorAnalysis: {
        0: {
          trapName: 'Radical Cultural Relativism',
          whyTempting: 'Categories are historically anchored.',
          refutation: 'Walton argues there is an objectively correct category for a work (fixed by artist intent, society, and resemblance), not mere subjective relativism.',
        },
        2: {
          trapName: 'Dimensional Hierarchy Invention',
          whyTempting: 'Guernicas are 3D in the thought experiment.',
          refutation: 'Walton makes no value ranking between 2D and 3D media.',
        },
        3: {
          trapName: 'Physicalist Reduction',
          whyTempting: 'Flatness is a physical property.',
          refutation: 'Walton’s point is anti-empiricist: two physically identical objects perceived under different categories have different aesthetic properties.',
        },
      },
    },
    {
      id: 'aes-q22',
      number: 22,
      tier: 'Intermediate',
      topic: 'Dickie’s Institutional Theory',
      sourceAnchor: 'George Dickie, Art and the Aesthetic (1974) & The Art Circle (1984)',
      stem: 'In George Dickie’s revised Institutional Theory of Art (The Art Circle, 1984), how is a "work of art" defined?',
      options: [
        'As any artifact capable of producing Kantian free play in a disinterested observer.',
        'As an artifact of a kind created to be presented to an artworld public.',
        'As an object formally voted into a museum by at least three certified curators.',
        'As an expressive symptom of unconscious collective neurosis.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Revising his 1974 conferral-of-status formula, Dickie’s 1984 Art Circle defines a work of art as "an artifact of a kind created to be presented to an artworld public," explicitly embracing the circularity of artworld roles (artist, public, artworld).',
      distractorAnalysis: {
        0: {
          trapName: 'Kantian Hybridization',
          whyTempting: 'Early analytic aestheticians mixed evaluative and classificatory criteria.',
          refutation: 'Dickie insists his definition is purely classificatory (even bad art is art) and drops aesthetic-experience requirements.',
        },
        2: {
          trapName: 'Bureaucratic Caricature',
          whyTempting: '"Institutional" evokes committees and formal votes.',
          refutation: 'Dickie stresses an informal cultural practice/framework, not literal museum voting.',
        },
        3: {
          trapName: 'Psychoanalytic Drift',
          whyTempting: 'Freud linked art to sublimation.',
          refutation: 'Dickie’s institutionalism is sociological-structural, not psychoanalytic.',
        },
      },
    },
    {
      id: 'aes-q23',
      number: 23,
      tier: 'Intermediate',
      topic: 'Ānandavardhana’s Dhvani vs. Abhidhā and Lakṣaṇā',
      sourceAnchor: 'Ānandavardhana, Dhvanyāloka 1.4, 1.13',
      stem: 'Why does Ānandavardhana argue in the Dhvanyāloka that poetic suggestion (dhvani / vyañjanā) cannot be reduced to secondary metaphorical indication (lakṣaṇā)?',
      options: [
        'Because lakṣaṇā depends on the blockage of primary literal meaning (mukhyārtha-bādha) and transfers to a fixed secondary sense, whereas dhvani operates even when literal sense remains intact and suggests a surplus resonance.',
        'Because lakṣaṇā applies only to Sanskrit nouns, whereas dhvani applies only to verbs.',
        'Because lakṣaṇā was banned by Bharata’s Nāṭyaśāstra.',
        'Because dhvani always conveys logical syllogisms rather than emotions.',
      ],
      correctIndex: 0,
      correctExplanation:
        'In Sanskrit semantics, lakṣaṇā ("the village on the Ganges" -> on the bank of the Ganges) is triggered by literal absurdity and terminates in a secondary referent; dhvani (vyañjanā) leaves the literal sense valid and illuminates a further suggested sense or rasa (such as coolness and purity, or emotional resonance).',
      distractorAnalysis: {
        1: {
          trapName: 'Grammatical Partition Myth',
          whyTempting: 'Mīmāṃsā and Vyākaraṇa analyze noun-verb syntax rigorously.',
          refutation: 'Both lakṣaṇā and vyañjanā operate across words, sentences, and whole narratives.',
        },
        2: {
          trapName: 'Textual Fabrication',
          whyTempting: 'Bharata predates Ānandavardhana.',
          refutation: 'Bharata lists figures and qualities without banning lakṣaṇā.',
        },
        3: {
          trapName: 'Nyāya-Aesthetic Inversion',
          whyTempting: 'Some critics tried to assimilate dhvani to inference (anumāna).',
          refutation: 'Ānandavardhana explicitly rejects reducing dhvani to inferential logic, prioritizing rasa-dhvani.',
        },
      },
    },
    {
      id: 'aes-q24',
      number: 24,
      tier: 'Intermediate',
      topic: 'Nine Rasas & Śānta',
      sourceAnchor: 'Bharata, Nāṭyaśāstra Ch. 6; Abhinavagupta, Abhinavabhāratī',
      stem: 'Which ninth rasa was famously defended by Abhinavagupta and earlier Kashmiri theorists alongside Bharata’s canonical eight rasas?',
      options: [
        'Bhakti-rasa (devotional love)',
        'Prīti-rasa (civic friendship)',
        'Vātsalya-rasa (parental tenderness)',
        'Śānta-rasa (the tranquil/peaceful rasa)',
      ],
      correctIndex: 3,
      correctExplanation:
        'Bharata lists eight canonical rasas (śṛṅgāra, hāsya, karuṇa, raudra, vīra, bhayānaka, bībhatsa, adbhuta); Abhinavagupta champions śānta-rasa (tranquility, rooted in detachment/knowledge of the self) as the ninth and foundational rasa.',
      distractorAnalysis: {
        0: {
          trapName: 'Gauḍīya Vaiṣṇava Later Addition',
          whyTempting: 'Rūpa Gosvāmī (16th c.) elevated bhakti-rasa as supreme.',
          refutation: 'Chronologically and doctrinally, the ninth rasa added in the classical Kashmir debate (Udbhaṭa, Ānandavardhana, Abhinavagupta) is śānta-rasa.',
        },
        1: {
          trapName: 'Non-Canonical Label',
          whyTempting: 'Prīti is a Sanskrit word for affection/pleasure.',
          refutation: 'Prīti is not the canonical ninth rasa in Abhinavabhāratī.',
        },
        2: {
          trapName: 'Later Sub-Rasa Confusion',
          whyTempting: 'Viśvanātha and Bhakti theorists later recognized vātsalya.',
          refutation: 'Vātsalya is either subsumed under rati or added beyond the classic nine.',
        },
      },
    },
    {
      id: 'aes-q25',
      number: 25,
      tier: 'Intermediate',
      topic: 'Goodman’s Five Symptoms of the Aesthetic',
      sourceAnchor: 'Nelson Goodman, Languages of Art (1968), Ch. 6',
      stem: 'In Goodman’s Languages of Art, what does "relative repleteness" mean as a symptom of an aesthetic symbol system?',
      options: [
        'That comparatively many constitutive aspects of the symbol (e.g., line thickness, shading, color, not merely contour) are semantically relevant.',
        'That an artwork contains as many physical objects as possible.',
        'That the viewer feels completely satiated and stops interpreting.',
        'That the work obeys all five Aristotelian unities.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Goodman contrasts a stock-market ECG line graph (where only coordinate height matters, making line color/thickness irrelevant) with a Hokusai drawing of Mt. Fuji (visually identical contour, yet line weight, texture, and ink tone are all constitutive—hence relatively replete).',
      distractorAnalysis: {
        1: {
          trapName: 'Maximalist Quantity Error',
          whyTempting: '"Replete" sounds like "full of things."',
          refutation: 'A minimalist drawing can be highly replete if subtle variations in stroke and texture matter.',
        },
        2: {
          trapName: 'Affective Satiation Trap',
          whyTempting: 'Psychological fullness could resemble aesthetic satisfaction.',
          refutation: 'Goodman’s symptoms are syntactic/semantic features of symbol schemes, not viewer feelings.',
        },
        3: {
          trapName: 'Neoclassical Confusion',
          whyTempting: 'Goodman lists five symptoms.',
          refutation: 'Aristotle himself posited only unity of action (neoclassicism added time/place), unrelated to Goodman’s semiotic symptoms.',
        },
      },
    },

    // ================= ADVANCED (Q26 - Q38) =================
    {
      id: 'aes-q26',
      number: 26,
      tier: 'Advanced',
      topic: 'Kant’s Sensus Communis',
      sourceAnchor: 'Kant, Critique of the Power of Judgment §§20–22, §40',
      stem: 'What is the status of Kant’s sensus communis aestheticus in the Critique of the Power of Judgment?',
      options: [
        'An empirical poll showing that most citizens in Königsberg share similar tastes.',
        'A physiological brain organ discovered by 18th-century anatomists.',
        'An ideal, indeterminate norm—presupposed as the subjective condition of universally communicable feeling—grounding the claim that everyone ought to assent to a pure judgment of taste.',
        'A synonym for uncritical everyday common sense (gemeiner Menschenverstand) about practical rules.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Kant explicitly distinguishes sensus communis from vulgar common sense (§40) and empirical consensus (§22): it is a presupposed ideal standard—an ability to judge by putting oneself in the standpoint of everyone else—that makes aesthetic claims exemplary and normative.',
      distractorAnalysis: {
        0: {
          trapName: 'Sociological Reduction',
          whyTempting: '"Common sense" sounds like statistical consensus.',
          refutation: 'Kant explicitly notes that taste claims "everyone ought to agree," not "everyone empirically does agree."',
        },
        1: {
          trapName: 'Galenic/Cartesian Materialization',
          whyTempting: 'Medieval and early modern anatomy spoke of a "sensorium commune" in the brain.',
          refutation: 'Kant’s sensus communis is transcendental-normative, not anatomical.',
        },
        3: {
          trapName: 'Everyday Common-Sense Conflation',
          whyTempting: 'In §40 Kant mentions "gemeiner Menschenverstand."',
          refutation: 'Kant carefully contrasts ordinary common understanding (which judges by concepts) with sensus communis aestheticus (which judges by universally communicable feeling).',
        },
      },
    },
    {
      id: 'aes-q27',
      number: 27,
      tier: 'Advanced',
      topic: 'Kant’s Antinomy of Taste',
      sourceAnchor: 'Kant, Critique of the Power of Judgment §§56–57',
      stem: 'How does Kant resolve the Antinomy between "one cannot dispute about taste (not based on concepts)" and "one can quarrel about taste (it claims universal validity)"?',
      options: [
        'By conceding that the Antithesis is false and taste is purely private.',
        'By proving that aesthetic predicates obey classical syllogistic axioms.',
        'By showing that taste is not based on determinate concepts of the understanding, yet is grounded in an indeterminate concept of the supersensible substrate of phenomena.',
        'By relegating taste to pre-conceptual animal instinct.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Kant resolves the Antinomy (§57) by exposing an equivocation on "concept": Thesis is true for determinate concepts (no proofs exist), while Antithesis is true for the indeterminate concept of the supersensible substrate of humanity and nature.',
      distractorAnalysis: {
        0: {
          trapName: 'Thesis-Only Capitulation',
          whyTempting: '"De gustibus non est disputandum" is a famous proverb.',
          refutation: 'Kant rejects pure subjectivism: we legitimately quarrel over taste precisely because it involves a universal claim.',
        },
        1: {
          trapName: 'Baumgartenian Relapse',
          whyTempting: 'Making concepts determinate would permit rational proofs.',
          refutation: 'That would destroy the Thesis and collapse taste into logical judgment.',
        },
        3: {
          trapName: 'Naturalistic Reduction',
          whyTempting: 'Animal perception lacks determinate concepts.',
          refutation: 'For Kant (§5), beasts feel only the Agreeable; beauty belongs solely to beings that are simultaneously animal and rational.',
        },
      },
    },
    {
      id: 'aes-q28',
      number: 28,
      tier: 'Advanced',
      topic: 'Abhinavagupta’s Critique of Śaṅkuka',
      sourceAnchor: 'Abhinavagupta, Abhinavabhāratī on Nāṭyaśāstra 6.31',
      stem: 'Why does Abhinavagupta reject Śaṅkuka’s "anumiti-vāda" (inference theory, illustrated by citraturaganyāya, the "painted horse" analogy)?',
      options: [
        'Because Śaṅkuka denied that actors wear costumes on stage.',
        'Because paintings of horses were prohibited in classical Kashmir.',
        'Because Nyāya philosophy forbids all inference from bodily gestures.',
        'Because inferring an imitated emotion in the actor/character fails to explain the spectator’s immediate, joyful, de-individuated savoring (rasanā) of rasa itself.',
      ],
      correctIndex: 3,
      correctExplanation:
        'Śaṅkuka argued the spectator infers the character’s emotion from the actor’s simulated cues as one recognizes a "painted horse." Abhinavagupta (following his teacher Bhaṭṭa Tauta) objects that second-order inference of an imitation produces cold cognition, not vivid, direct aesthetic relish.',
      distractorAnalysis: {
        0: {
          trapName: 'Factual Distortion',
          whyTempting: 'Stage illusion is central to Śaṅkuka’s account.',
          refutation: 'Śaṅkuka explicitly relies on the actor’s skillful mimicry (abhinaya) as the inferential mark (liṅga).',
        },
        1: {
          trapName: 'Iconoclastic Invention',
          whyTempting: 'Citraturaganyāya mentions a painted horse.',
          refutation: 'It is a standard logical-aesthetic analogy for representation, not a legal ban.',
        },
        2: {
          trapName: 'Nyāya Mischaracterization',
          whyTempting: 'Abhinavagupta critiques a Nyāya-style inference model.',
          refutation: 'Nyāya allows inference from bodily signs in ordinary life; Abhinavagupta’s point is that ordinary inference is not aesthetic tasting.',
        },
      },
    },
    {
      id: 'aes-q29',
      number: 29,
      tier: 'Advanced',
      topic: 'Abhinavagupta’s Seven Obstacles (Vighnas)',
      sourceAnchor: 'Abhinavagupta, Abhinavabhāratī on Nāṭyaśāstra 6.31',
      stem: 'In Abhinavagupta’s account of aesthetic realization (rasāsvāda), what role does the removal of "vighnas" (obstacles, including egoistic "mine/other" attachment and disbelief) play?',
      options: [
        'It extinguishes all sensory awareness so the audience falls into dreamless sleep.',
        'It forces the spectator to memorize Vedic injunctions before watching drama.',
        'It clears practical, temporal, and personal barriers through dramaturgical devices and sādhāraṇīkaraṇa so the latent sthāyibhāva shines as unobstructed aesthetic bliss.',
        'It restricts theater solely to historical documentaries.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Abhinavagupta enumerates seven obstacles to aesthetic relish—such as lack of plausibility, excessive personal absorption ("this grief is mine" or "my enemy’s"), temporal/spatial specificity, and unclear presentation—and shows how poetic/theatrical art dissolves them into unobstructed contemplation.',
      distractorAnalysis: {
        0: {
          trapName: 'Suṣupti Conflation',
          whyTempting: 'Removal of obstacles sounds ascetic.',
          refutation: 'Rasa is luminous, vivid, conscious savoring (camatkāra), not unconscious stupor.',
        },
        1: {
          trapName: 'Mīmāṃsā Ritualism Trap',
          whyTempting: 'Mīmāṃsā stresses Vedic injunctions.',
          refutation: 'Abhinavagupta explicitly contrasts dry scriptural injunction with the joyful, non-didactic persuasion of poetry.',
        },
        3: {
          trapName: 'Factualism Error',
          whyTempting: 'Plausibility (sambhāvanā) is one requirement.',
          refutation: 'Excessive historical/spatial particularity is itself an obstacle that universalization (sādhāraṇīkaraṇa) overcomes.',
        },
      },
    },
    {
      id: 'aes-q30',
      number: 30,
      tier: 'Advanced',
      topic: 'Ānandavardhana’s Tripartition of Dhvani',
      sourceAnchor: 'Ānandavardhana, Dhvanyāloka 1.4, 2.1–3',
      stem: 'Which three broad varieties of suggested content does Ānandavardhana recognize within dhvani poetry, and which does he rank highest?',
      options: [
        'Vastu-dhvani (suggested fact/idea), Alaṅkāra-dhvani (suggested figure of speech), and Rasa-dhvani (suggested aesthetic sentiment)—with Rasa-dhvani highest.',
        'Śabda-dhvani, Artha-dhvani, and Chanda-dhvani—with Chanda-dhvani highest.',
        'Vācya, Lakṣya, and Mukhya—with Mukhya highest.',
        'Nāṭya, Kāvya, and Śāstra—with Śāstra highest.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Ānandavardhana classifies suggested content into vastu (a matter/idea), alaṅkāra (an implied poetic figure), and rasa (plus bhāva, rasābhāsa, etc.), declaring rasa-dhvani (which is strictly non-literalizable, asaṃlakṣyakrama-vyaṅgya) the pinnacle and soul of poetry.',
      distractorAnalysis: {
        1: {
          trapName: 'Basis vs. Content Mix-up',
          whyTempting: 'Dhvani can be grounded in word (śabda-mūla) or sense (artha-mūla).',
          refutation: 'Those distinguish the vehicle of suggestion, whereas vastu, alaṅkāra, and rasa are the three kinds of suggested content.',
        },
        2: {
          trapName: 'Signification-Level Swap',
          whyTempting: 'Vācya (expressed) and lakṣya (indicated) are key terms in Dhvanyāloka.',
          refutation: 'Those denote non-suggested semantic layers, not the three species of dhvani.',
        },
        3: {
          trapName: 'Genre Taxonomy Error',
          whyTempting: 'Drama, poetry, and treatise are Sanskrit genres.',
          refutation: 'Śāstra aims at didactic instruction, never ranked above poetic rasa-dhvani by Ānandavardhana.',
        },
      },
    },
    {
      id: 'aes-q31',
      number: 31,
      tier: 'Advanced',
      topic: 'Walton’s Quasi-Emotions',
      sourceAnchor: 'Kendall Walton, "Fearing Fictions" (1978); Mimesis as Make-Believe (1990)',
      stem: 'How does Kendall Walton resolve the Paradox of Fiction (why Charles sweats and screams at the Green Slime movie despite knowing the Slime does not exist)?',
      options: [
        'Charles temporarily suffers a brief clinical delusion that the Slime is real.',
        'Charles is faking his pulse rate to conform to the rest of the theater audience.',
        'Charles fears real-world slimes outside the theater and projects that fear onto the screen.',
        'Charles does not literally fear the Slime; he undergoes genuine physiological/affective arousal ("quasi-fear") while participating in a game of make-believe in which it is fictional that he fears the Slime.',
      ],
      correctIndex: 3,
      correctExplanation:
        'Walton rejects both illusion theory and irrationality: genuine fear requires believing oneself in danger (which Charles lacks), so Charles experiences real bodily/phenomenal quasi-fear that makes it make-believedly true that he fears the Slime.',
      distractorAnalysis: {
        0: {
          trapName: 'Coleridgean Suspension Misreading',
          whyTempting: 'People loosely say fiction induces belief or suspension of disbelief.',
          refutation: 'If Charles genuinely believed the Slime threatened his life, he would flee or call the police rather than sit eating popcorn.',
        },
        1: {
          trapName: 'Mere Pretense Reduction',
          whyTempting: '"Make-believe" sounds like deliberate pretending.',
          refutation: 'Walton stresses Charles’s racing heart and adrenaline are involuntary and genuine—quasi-fear is real affect, not fake acting.',
        },
        2: {
          trapName: 'Real-World Counterpart Theory',
          whyTempting: 'Some theorists (e.g., Lamarque/Carroll) stress thought-contents or real analogs.',
          refutation: 'Walton specifically denies Charles literally fears real slimes; his response is anchored to his make-believe game with the movie prop.',
        },
      },
    },
    {
      id: 'aes-q32',
      number: 32,
      tier: 'Advanced',
      topic: 'Levinson’s Historical Definition',
      sourceAnchor: 'Jerrold Levinson, "Defining Art Historically" (1979)',
      stem: 'How does Jerrold Levinson’s intentional-historical definition of art avoid the sociological machinery of Dickie’s Artworld?',
      options: [
        'By defining art exclusively as ancient Greek artifacts over two millennia old.',
        'By reducing art to innate evolutionary instincts without historical reference.',
        'By requiring every artwork to depict a verified historical event.',
        'By defining an artwork as a thing intended for regard in a way any prior artwork was correctly regarded, requiring no institutional conferral.',
      ],
      correctIndex: 3,
      correctExplanation:
        'Levinson proposes that X is art iff someone with proprietary right over X non-passingly intends X for regard-as-a-work-of-art—i.e., in any way(s) in which prior artworks are or were correctly regarded—connecting new art recursively to history without needing Dickie’s institutional roles.',
      distractorAnalysis: {
        0: {
          trapName: 'Antiquarian Literalism',
          whyTempting: '"Historical" could sound like "ancient."',
          refutation: 'Levinson’s recursion covers contemporary and future art via relation to preceding art.',
        },
        1: {
          trapName: 'Evolutionary Aesthetics Swap',
          whyTempting: 'Dutton’s Art Instinct treats art via Pleistocene psychology.',
          refutation: 'Levinson explicitly insists art-status is historically indexed rather than ahistorical.',
        },
        2: {
          trapName: 'History-Painting Conflation',
          whyTempting: 'Academic history painting depicted historical scenes.',
          refutation: 'Levinson’s definition applies equally to abstract painting and instrumental music.',
        },
      },
    },
    {
      id: 'aes-q33',
      number: 33,
      tier: 'Advanced',
      topic: 'Noël Carroll on the Paradox of Horror',
      sourceAnchor: 'Noël Carroll, The Philosophy of Horror (1990)',
      stem: 'How does Noël Carroll account for the "paradox of horror"—the fact that audiences seek out art-horror even though its central monsters arouse fear and disgust?',
      options: [
        'Because horror monsters are secretly admired as Kantian beauties.',
        'Because the narrative structures of horror gratify cognitive curiosity and fascination with the unknown/impossible, offsetting the aversive distress of disgust and fear.',
        'Because audiences feel neither fear nor disgust during horror films.',
        'Because horror films are legally required to end happily.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Carroll argues that art-horror combines fear and impurity-based disgust toward categorical violations (monsters), yet audiences endure this distress as the price for the overarching cognitive pleasure of plot-driven discovery, proof, and disclosure.',
      distractorAnalysis: {
        0: {
          trapName: 'Beauty/Sublime Misapplication',
          whyTempting: 'Some compare gothic horror to the sublime.',
          refutation: 'Carroll argues art-horror features repulsive impurity/disgust, unlike the elevating Kantian sublime.',
        },
        2: {
          trapName: 'Emotional Nullification Error',
          whyTempting: 'Knowing it is fictional reduces panic.',
          refutation: 'Carroll defends "thought theory": entertaining the thought of the monster genuinely arouses fear and disgust.',
        },
        3: {
          trapName: 'Plot Formula Fallacy',
          whyTempting: 'Many monster plots end with the monster’s defeat.',
          refutation: 'Many classic horror narratives end bleakly; cognitive fascination operates across the disclosure arc, not just happy endings.',
        },
      },
    },
    {
      id: 'aes-q34',
      number: 34,
      tier: 'Advanced',
      topic: 'Walter Benjamin on Aura',
      sourceAnchor: 'Walter Benjamin, "The Work of Art in the Age of Mechanical Reproduction" (1935/1936)',
      stem: 'What does Walter Benjamin mean by the "aura" of a traditional artwork, and what happens to it under mechanical reproduction (photography, film)?',
      options: [
        'Aura is the physical varnish on oil paintings, which digital cameras darken.',
        'Aura increases exponentially as millions of copies are printed.',
        'Aura is a mystical energy field exclusively measured in medieval cathedrals.',
        'Aura is the unique presence in time and space ("here and now") linked to cultic ritual value, which withers in the age of technological reproducibility in favor of exhibition value and political mobilization.',
      ],
      correctIndex: 3,
      correctExplanation:
        'Benjamin defines aura as the "unique apparition of a distance, however near it may be," anchored in the original’s singular presence (hic et nunc) and ritual tradition; mechanical reproduction shatters aura, shifting art from cult value to exhibition value.',
      distractorAnalysis: {
        0: {
          trapName: 'Material Varnish Literalism',
          whyTempting: 'Benjamin discusses historical patina and physical authenticity.',
          refutation: 'Aura is a historical-perceptual structure of distance and authority, not literal varnish.',
        },
        1: {
          trapName: 'Inverse Direction Error',
          whyTempting: 'Mass distribution makes a work famous.',
          refutation: 'Benjamin explicitly argues that mass reproduction liquidates aura by bringing the copy close and destroying singular presence.',
        },
        2: {
          trapName: 'Esoteric Parapsychology Trap',
          whyTempting: '"Aura" has occult connotations.',
          refutation: 'Benjamin uses it as a critical-historical concept tied to ritual and bourgeois aesthetics.',
        },
      },
    },
    {
      id: 'aes-q35',
      number: 35,
      tier: 'Advanced',
      topic: 'Adorno on Negative Aesthetics & Culture Industry',
      sourceAnchor: 'Theodor W. Adorno, Dialectic of Enlightenment (with Horkheimer, 1944) & Aesthetic Theory (1970)',
      stem: 'Why does Theodor Adorno champion dissonant, autonomous modernist art (e.g., Schoenberg, Beckett) against the "culture industry"?',
      options: [
        'Because modernist art is easy to hum and maximizes box-office revenue.',
        'Because Adorno believes art should serve state propaganda directly.',
        'Because authentic modernist art resists commodified false reconciliation through formal negativity, whereas the culture industry standardizes pleasure to enforce conformity.',
        'Because classical tonal music lacked mathematical complexity.',
      ],
      correctIndex: 2,
      correctExplanation:
        'For Adorno, the culture industry turns art into standardized amusement that reconciles consumers to an alienated society; autonomous modernist art (through dissonance and refusal of easy consumption) preserves truth-content (Wahrheitsgehalt) via determinate negation.',
      distractorAnalysis: {
        0: {
          trapName: 'Commercial Inversion',
          whyTempting: 'Popular music is accessible.',
          refutation: 'Adorno specifically prizes Schoenberg’s atonal difficulty as resistance against commercial standardization.',
        },
        1: {
          trapName: 'Zhdanovist Socialist Realism Swap',
          whyTempting: 'Adorno is a neo-Marxist thinker.',
          refutation: 'Adorno fiercely opposed committed/propaganda art (Engagierte Kunst) and Soviet realism alike, defending autonomous form.',
        },
        3: {
          trapName: 'Musicological Misstatement',
          whyTempting: 'Adorno critiqued jazz and commercial pop.',
          refutation: 'Adorno revered Beethoven’s late style; his critique targets industrial commodification, not tonal complexity.',
        },
      },
    },
    {
      id: 'aes-q36',
      number: 36,
      tier: 'Advanced',
      topic: 'Ethicism vs. Autonomism',
      sourceAnchor: 'Berys Gaut, "The Ethical Criticism of Art" (1998); Noël Carroll, "Moderate Moralism"',
      stem: 'What central thesis defines Berys Gaut’s "Ethicism" in debates over the moral and aesthetic evaluation of artworks?',
      options: [
        'That morally flawed artworks automatically fail to qualify as art altogether.',
        'That insofar as an artwork manifests ethically flawed attitudes, that ethical flaw is pro tanto an aesthetic flaw (and an ethical merit is pro tanto an aesthetic merit), because it prescribes an unmerited response.',
        'That aesthetic judgment and moral judgment belong to completely sealed, non-interacting realms.',
        'That artists should be jailed if their novels depict vicious characters.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Gaut’s Ethicism holds that an artwork’s ethical flaws count as aesthetic defects (though not necessarily all-things-considered fatal ones—hence pro tanto) because the work invites the audience to adopt an unwarranted, unmerited affective attitude.',
      distractorAnalysis: {
        0: {
          trapName: 'Classification vs. Evaluation Confusion',
          whyTempting: 'Strong moralism sounds like denying art-status.',
          refutation: 'Gaut’s Ethicism is a thesis about artistic value, not art-status; Triumph of the Will can still be art while aesthetically flawed by its propaganda.',
        },
        2: {
          trapName: 'Radical Autonomism Swap',
          whyTempting: 'That is the chief rival position (e.g., Bell, early Beardsley).',
          refutation: 'Separate-realms is Radical Autonomism, the exact view Gaut argues against.',
        },
        3: {
          trapName: 'Depiction-Endorsement Fallacy',
          whyTempting: 'Moral criticism is often caricatured as censorship.',
          refutation: 'Gaut distinguishes depicting evil (which can be deeply moral, as in tragedy) from endorsing an evil perspective.',
        },
      },
    },
    {
      id: 'aes-q37',
      number: 37,
      tier: 'Advanced',
      topic: 'Bhaṭṭa Nāyaka’s Bhuktivāda',
      sourceAnchor: 'Bhaṭṭa Nāyaka (preserved in Abhinavagupta’s Abhinavabhāratī & Kāvyaprakāśa)',
      stem: 'Which decisive conceptual breakthrough did Bhaṭṭa Nāyaka introduce prior to Abhinavagupta to explain how a spectator enjoys dramatic emotions?',
      options: [
        'The denial that poetry differs from Vedic prose commandments.',
        'Anumiti-vāda, treating the actor as a deductive sign of the character.',
        'Utpatti-vāda, locating rasa exclusively in the historical Rāma.',
        'Sādhāraṇīkaraṇa (universalization via bhāvakatva) and aesthetic enjoyment (bhojakatva), freeing emotion from egoistic practical pain.',
      ],
      correctIndex: 3,
      correctExplanation:
        'Bhaṭṭa Nāyaka introduced two specialized poetic powers alongside abhidhā: bhāvakatva (which universalizes, sādhāraṇīkaraṇa, the determinants) and bhojakatva (which places the spectator in sattva-predominant serene enjoyment, bhoga). Abhinavagupta adopted sādhāraṇīkaraṇa while replacing his redundant powers with vyañjanā.',
      distractorAnalysis: {
        0: {
          trapName: 'Vedic Reduction Error',
          whyTempting: 'Bhaṭṭa Nāyaka does compare śāstra, ākhyāna, and kāvya.',
          refutation: 'He draws a sharp hierarchy: śāstra commands by word, history narrates by sense, while poetry excels via imaginative savoring.',
        },
        1: {
          trapName: 'Śaṅkuka Attribution',
          whyTempting: 'Both theorists are preserved in Abhinavagupta’s famous survey of four views.',
          refutation: 'Anumiti-vāda belongs to Śaṅkuka, not Bhaṭṭa Nāyaka.',
        },
        2: {
          trapName: 'Bhaṭṭa Lollaṭa Attribution',
          whyTempting: 'Both share the honorific "Bhaṭṭa."',
          refutation: 'Utpatti-vāda (rasa generated in the character/actor) is Bhaṭṭa Lollaṭa’s view.',
        },
      },
    },
    {
      id: 'aes-q38',
      number: 38,
      tier: 'Advanced',
      topic: 'Goodman’s Nominalism and Exemplification',
      sourceAnchor: 'Nelson Goodman, Languages of Art (1968), Ch. 2',
      stem: 'How does Nelson Goodman analyze artistic "expression" (e.g., a painting expressing sadness) using his concept of exemplification?',
      options: [
        'As literal sadness felt inside the wooden canvas.',
        'As a pure convention with no grounding in possession of properties.',
        'As causal transmission of the painter’s serotonin levels to the viewer.',
        'As metaphorical exemplification: the painting metaphorically possesses a label ("sad") and refers back to that label as a sample.',
      ],
      correctIndex: 3,
      correctExplanation:
        'Goodman defines exemplification as possession plus reference (a tailor’s swatch exemplifies its weave and color, not its size). Artistic expression is metaphorical exemplification: a painting metaphorically possesses "sad" and refers to it.',
      distractorAnalysis: {
        0: {
          trapName: 'Literal Animism Trap',
          whyTempting: 'Pictures can be called sad directly.',
          refutation: 'Goodman insists inanimate canvases possess sadness only metaphorically, not literally.',
        },
        1: {
          trapName: 'Pure Denotation Collapse',
          whyTempting: 'Denotation requires no possession of the denoted label.',
          refutation: 'That distinguishes denotation from exemplification: exemplification strictly requires possessing (literally or metaphorically) the exemplified label.',
        },
        2: {
          trapName: 'Bio-Causal Infection Error',
          whyTempting: 'Tolstoy’s infection theory ties expression to causal emotion transmission.',
          refutation: 'Goodman explicitly decouples expression from what the artist actually felt while painting.',
        },
      },
    },

    // ================= EXPERT (Q39 - Q50) =================
    {
      id: 'aes-q39',
      number: 39,
      tier: 'Expert',
      topic: 'Kant’s §9 Key to the Critique of Taste',
      sourceAnchor: 'Kant, Critique of the Power of Judgment §9',
      stem: 'Why does Kant call §9 ("Investigation of the question whether in a judgment of taste the feeling of pleasure precedes the judging of the object or the judging precedes the pleasure") the "key to the critique of taste"?',
      options: [
        'Because §9 establishes that beautiful art is superior to natural beauty.',
        'Because §9 proves that all judgments of taste are based on deductive mathematical axioms.',
        'Because if pleasure preceded judging, the pleasure would be mere sensory agreeableness (private validity); only if universal communicability of the free play of faculties in judging precedes and grounds the pleasure can taste demand universal assent.',
        'Because §9 reveals that pleasure is purely illusory and plays no role in taste.',
      ],
      correctIndex: 2,
      correctExplanation:
        'In §9, Kant argues that if pleasure came first, it could only be private sensory gratification (the Agreeable). Therefore, the universal communicability of the mental state (free play of imagination and understanding in judging the representation) must come first and produce the aesthetic pleasure.',
      distractorAnalysis: {
        0: {
          trapName: 'Art-Nature Priority Confusion',
          whyTempting: 'Kant compares natural and artistic beauty in §§42–45.',
          refutation: 'In §42 Kant actually prizes immediate intellectual interest in natural beauty over artistic beauty; §9 does not address that comparison.',
        },
        1: {
          trapName: 'Rationalist Reversal',
          whyTempting: 'Putting judging before pleasure sounds intellectualist.',
          refutation: 'The judging in §9 is non-conceptual reflective play, never mathematical deduction.',
        },
        3: {
          trapName: 'Anti-Hedonic Extremism',
          whyTempting: 'Subordinating pleasure sounds like removing pleasure.',
          refutation: 'Pleasure remains essential in §1 and §9—only its explanatory priority is reversed.',
        },
      },
    },
    {
      id: 'aes-q40',
      number: 40,
      tier: 'Expert',
      topic: 'Kant on Intellectual Interest in Natural Beauty',
      sourceAnchor: 'Kant, Critique of the Power of Judgment §42',
      stem: 'Why does Kant claim in §42 that taking an immediate intellectual interest in the beauty of nature—unlike artistic beauty—indicates a "good soul"?',
      options: [
        'Because natural beauties cost no money to purchase.',
        'Because nature’s spontaneous production of beautiful forms suggests a lawful harmony between nature and our moral vocation (that nature admits our moral ends).',
        'Because human artists always intend to deceive viewers.',
        'Because natural beauty involves determinate concepts whereas art does not.',
      ],
      correctIndex: 1,
      correctExplanation:
        'While pure taste itself is disinterested, an immediate interest in natural beauty (without vanity or utility) delights in nature’s own hint (Wink) that its laws harmonize with our moral reason—whereas art’s beauty can serve human vanity or intention.',
      distractorAnalysis: {
        0: {
          trapName: 'Economic Trivialization',
          whyTempting: 'Disinterestedness excludes commercial greed.',
          refutation: 'Kant’s argument in §42 is teleological-moral, not economic.',
        },
        2: {
          trapName: 'Platonic Carryover',
          whyTempting: 'Kant gives the example of artificial birdsong deceiving a host.',
          refutation: 'Kant’s point in the deceptive-nightingale example is that artificial imitation loses natural-beauty interest once exposed as artifice, not that all artists are deceivers.',
        },
        3: {
          trapName: 'Conceptual Inversion',
          whyTempting: 'Art often depicts recognizable human purposes.',
          refutation: 'It is art (adherent beauty), not wild nature, that tends to presuppose human concepts of purpose.',
        },
      },
    },
    {
      id: 'aes-q41',
      number: 41,
      tier: 'Expert',
      topic: 'Hegel’s "End of Art" Thesis',
      sourceAnchor: 'G. W. F. Hegel, Lectures on Aesthetics (Introduction)',
      stem: 'What does Hegel mean by his celebrated dictum that "art, considered in its highest vocation, is and remains for us a thing of the past"?',
      options: [
        'That art no longer serves as humanity’s highest mode of apprehending Absolute Spirit, having been surpassed in conceptual adequacy by revealed religion and philosophy.',
        'That painters and poets stopped producing artworks after 1830.',
        'That classical Greek sculpture was inferior to abstract expressionism.',
        'That art must be abolished by the modern constitutional state.',
      ],
      correctIndex: 0,
      correctExplanation:
        'For Hegel, art is the sensuous shining of the Idea (Symbolic -> Classical -> Romantic). Because modern Spirit grasps truth through inward reflection and philosophy, art ceases to be the supreme vehicle of Absolute Spirit, even as artworks continue to be made.',
      distractorAnalysis: {
        1: {
          trapName: 'Empirical Extinction Strawman',
          whyTempting: '"End of art" sounds like artists quit working.',
          refutation: 'Hegel explicitly expects art to continue advancing and refining; it is its supreme religious-epistemic vocation that has passed.',
        },
        2: {
          trapName: 'Anti-Classical Inversion',
          whyTempting: 'Romantic art supersedes Classical art dialectically.',
          refutation: 'Hegel calls Classical Greek sculpture the highest perfection of art *as art*, even though Romantic inwardness transcends sensuous form.',
        },
        3: {
          trapName: 'Platonic Censorship Confusion',
          whyTempting: 'Both Plato and Hegel can be read as limiting art.',
          refutation: 'Hegel celebrates art as a genuine stage of Absolute Spirit, never advocating state banishment.',
        },
      },
    },
    {
      id: 'aes-q42',
      number: 42,
      tier: 'Expert',
      topic: 'Abhinavagupta’s Defense of Śāntarasa',
      sourceAnchor: 'Abhinavagupta, Abhinavabhāratī on Nāṭyaśāstra 6 (Śāntarasa Prakaraṇa)',
      stem: 'How does Abhinavagupta answer the dramatic objection that śāntarasa cannot be staged because complete stillness (śama) lacks visible anubhāvas (bodily actions)?',
      options: [
        'By conceding śāntarasa belongs only to silent meditation and not theater.',
        'By claiming actors should literally stop breathing on stage.',
        'By substituting slapstick comedy (hāsya) whenever a character attains liberation.',
        'By grounding śāntarasa in knowledge of the Self (tattvajñāna) as its sthāyibhāva, manifested through ethical restraint, compassion, and indifference to worldly cravings—and identifying śānta as the ground-state of all rasas.',
      ],
      correctIndex: 3,
      correctExplanation:
        'Against critics who claim inaction cannot be dramatized, Abhinavagupta argues śāntarasa’s sthāyibhāva is tattvajñāna (self-knowledge / ātman itself), expressed via dispassion, fearlessness, and universal compassion (dayāvīra), and serves as the serene ground from which all other rasas emerge and into which they subside.',
      distractorAnalysis: {
        0: {
          trapName: 'Opponents’ Position (Pūrvapakṣa) Error',
          whyTempting: 'Critics like Dhanañjaya/Dhanika admitted śānta in poetry while rejecting it in drama.',
          refutation: 'Abhinavagupta expressly defends śāntarasa within Nāṭyaśāstra’s dramatic framework.',
        },
        1: {
          trapName: 'Ascetic Literalism',
          whyTempting: 'Yoga involves prāṇāyāma.',
          refutation: 'Dramatic representation of śānta uses dialogue, serene bearing, and compassionate deeds.',
        },
        2: {
          trapName: 'Rasa Substitution Invention',
          whyTempting: 'Hāsya is a lively stage emotion.',
          refutation: 'Abhinavagupta contrasts śānta directly with comic detachment rather than replacing one with the other.',
        },
      },
    },
    {
      id: 'aes-q43',
      number: 43,
      tier: 'Expert',
      topic: 'Wollheim’s Twofoldness vs. Gombrich’s Illusionism',
      sourceAnchor: 'Richard Wollheim, Painting as an Art (1987); E. H. Gombrich, Art and Illusion (1960)',
      stem: 'What does Richard Wollheim’s concept of "twofoldness" in "seeing-in" assert against E. H. Gombrich’s illusionistic alternation model of pictorial representation?',
      options: [
        'That pictorial perception involves a single visual experience with two simultaneous aspects—configurational awareness of the marked surface and recognitional awareness of the depicted object.',
        'That viewers alternate rapidly like a duck-rabbit between seeing paint and seeing the depicted scene, never seeing both together.',
        'That every painting must depict exactly two objects.',
        'That photographs lack surface properties altogether.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Gombrich claimed we flip between seeing canvas brushstrokes and seeing the depicted scene (unable to see both simultaneously). Wollheim counters that genuine "seeing-in" is phenomenologically twofold: we are simultaneously aware of the medium’s surface and the depicted three-dimensional scene.',
      distractorAnalysis: {
        1: {
          trapName: 'Gombrich Attribution Swap',
          whyTempting: 'The duck-rabbit figure is central to Gombrich’s Art and Illusion.',
          refutation: 'Alternation/duck-rabbit is Gombrich’s view, which Wollheim’s twofoldness explicitly refutes.',
        },
        2: {
          trapName: 'Numerical Misreading',
          whyTempting: '"Twofold" contains the number two.',
          refutation: 'It refers to two aspects of a single perceptual experience (medium + subject), not two depicted items.',
        },
        3: {
          trapName: 'Photographic Transparency Overreach',
          whyTempting: 'Walton argues we "see through" photographs.',
          refutation: 'Even with photographs, Wollheimian viewers can remain aware of tonal grain, framing, and paper surface.',
        },
      },
    },
    {
      id: 'aes-q44',
      number: 44,
      tier: 'Expert',
      topic: 'The Acquaintance Principle & Aesthetic Testimony',
      sourceAnchor: 'Richard Wollheim, Art and Its Objects (1980); Malcolm Budd (2003); Robson (2012)',
      stem: 'What tension does the "Acquaintance Principle" create for the epistemology of aesthetic testimony?',
      options: [
        'It states that one can only judge art created by personal friends.',
        'It holds that judgments of aesthetic value must be based on first-hand perceptual experience of the object, rendering purely testimonial aesthetic knowledge illegitimate or deeply defective.',
        'It proves that art critics are never trustworthy on any factual matter.',
        'It requires audiences to memorize the artist’s biography prior to viewing.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Formulated by Wollheim (and defended by Budd), the Acquaintance Principle states that aesthetic judgments require first-hand acquaintance with the work; unlike empirical facts where testimony yields full knowledge, you cannot legitimately assert "Guernica is visually dynamic" solely on someone else’s word.',
      distractorAnalysis: {
        0: {
          trapName: 'Social-Acquaintance Pun',
          whyTempting: '"Acquaintance" colloquially means knowing a person.',
          refutation: 'In epistemology and aesthetics, acquaintance refers to direct perceptual encounter with the artwork.',
        },
        2: {
          trapName: 'Global Epistemic Skepticism',
          whyTempting: 'Pessimism about aesthetic testimony challenges critical authority.',
          refutation: 'Critics still transmit reliable non-aesthetic facts (dates, medium, historical context) and guide our perception.',
        },
        3: {
          trapName: 'Biographical Requirement Error',
          whyTempting: 'Knowing an artist’s life might seem like "acquaintance."',
          refutation: 'The principle concerns perceptual contact with the work itself, not biographical trivia.',
        },
      },
    },
    {
      id: 'aes-q45',
      number: 45,
      tier: 'Expert',
      topic: 'Zangwill’s Moderate Aesthetic Formalism',
      sourceAnchor: 'Nick Zangwill, The Metaphysics of Beauty (2001)',
      stem: 'How does Nick Zangwill’s "Moderate Aesthetic Formalism" differ from Clive Bell’s extreme formalism?',
      options: [
        'Zangwill denies that any artwork has formal aesthetic properties.',
        'Zangwill reduces all aesthetic properties to social institutional votes.',
        'Zangwill distinguishes narrow formal properties (determined solely by sensory appearance) from broad/non-formal aesthetic properties (e.g., representational or historical-contextual elegance), defending formalism for many works without claiming all aesthetic properties are purely formal.',
        'Zangwill claims only literature possesses formal properties.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Unlike extreme formalism (Bell, Fry), which treats representational and historical content as aesthetically irrelevant, Zangwill’s Moderate Formalism recognizes both purely formal aesthetic properties (e.g., abstract pattern, music) and non-formal, content-dependent aesthetic properties (e.g., representationally witty or contextually daring).',
      distractorAnalysis: {
        0: {
          trapName: 'Anti-Formalist Mislabeling',
          whyTempting: '"Moderate" weakens extreme formalism.',
          refutation: 'Zangwill staunchly defends formalism’s core domain against global anti-formalists like Walton and Danto.',
        },
        1: {
          trapName: 'Institutionalist Conflation',
          whyTempting: 'Dickie is a prominent contemporary aesthetician.',
          refutation: 'Zangwill is an aesthetic realist/supervenience theorist, not a Dickiean institutionalist.',
        },
        3: {
          trapName: 'Medium-Restriction Fallacy',
          whyTempting: 'Literature has formal meter and syntax.',
          refutation: 'Zangwill’s paradigmatic formal examples are instrumental music, abstract painting, and natural beauty.',
        },
      },
    },
    {
      id: 'aes-q46',
      number: 46,
      tier: 'Expert',
      topic: 'Aesthetic Particularism vs. Generalism',
      sourceAnchor: 'Mary Mothersill, Beauty Restored (1984); Frank Sibley (1983)',
      stem: 'What does Mary Mothersill’s "First Thesis" in Beauty Restored deny regarding aesthetic judgments?',
      options: [
        'It denies that beauty exists in human artifacts.',
        'It denies that perceptual attention plays any role in aesthetics.',
        'It denies that two people can ever agree on a single painting.',
        'It denies the existence of valid "laws of taste"—general non-aesthetic principles from which the beauty of an individual work can be deduced.',
      ],
      correctIndex: 3,
      correctExplanation:
        'Following Kant and Sibley, Mothersill defends aesthetic particularism: there are no general principles or laws of taste (rules linking non-aesthetic features to beauty) that permit deductive prediction of aesthetic merit.',
      distractorAnalysis: {
        0: {
          trapName: 'Nature-Only Restriction',
          whyTempting: 'Beauty discussions often highlight nature.',
          refutation: 'Mothersill’s theory encompasses both natural and artistic beauty.',
        },
        1: {
          trapName: 'Perceptual Denial Error',
          whyTempting: 'Particularism sounds abstract.',
          refutation: 'Because no laws substitute for perception, particularism actually elevates direct perceptual scrutiny.',
        },
        2: {
          trapName: 'Subjectivist Leap',
          whyTempting: 'Rejecting laws of taste sounds like abandoning objectivity.',
          refutation: 'Mothersill affirms genuine, criticizable judgments of beauty while rejecting rule-based deduction.',
        },
      },
    },
    {
      id: 'aes-q47',
      number: 47,
      tier: 'Expert',
      topic: 'Lopes’s Buck-Passing Account of Aesthetic Value',
      sourceAnchor: 'Dominic McIver Lopes, Being for Beauty (2018)',
      stem: 'In Dominic McIver Lopes’s "network theory" of aesthetic value, what does it mean to adopt a "buck-passing" account of aesthetic value?',
      options: [
        'That critics avoid responsibility by deferring endlessly to market prices.',
        'That an item’s having aesthetic value reduces to its possessing other (aesthetic) properties that give agents within an aesthetic practice reasons to act/appreciate—not a further mysterious value-property.',
        'That aesthetic value is entirely reducible to moral virtue.',
        'That no one ever has reasons to engage with unfamiliar artistic traditions.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Adapting T. M. Scanlon’s buck-passing theory of value, Lopes argues that calling something aesthetically valuable passes the normative "buck" to first-order features (elegance, expressive power, craftsmanship) that provide reasons for appreciation within specific aesthetic practices.',
      distractorAnalysis: {
        0: {
          trapName: 'Colloquial Idiom Literalism',
          whyTempting: '"Passing the buck" means shirking duty in everyday speech.',
          refutation: 'In value theory (Scanlon), "buck-passing" is a technical meta-normative thesis about value-to-reasons reduction.',
        },
        2: {
          trapName: 'Moral Reductionism',
          whyTempting: 'Scanlon developed buck-passing in ethics.',
          refutation: 'Lopes insists aesthetic reasons are distinctively anchored in aesthetic practices, not reduced to moral duties.',
        },
        3: {
          trapName: 'Practice-Silo Misreading',
          whyTempting: 'Lopes pluralizes aesthetic practices.',
          refutation: 'Lopes’s network theory explains how cross-practice comparison and appreciation remain rational.',
        },
      },
    },
    {
      id: 'aes-q48',
      number: 48,
      tier: 'Expert',
      topic: 'Schiller on Grace and Dignity',
      sourceAnchor: 'Friedrich Schiller, "On Grace and Dignity" (1793)',
      stem: 'In Schiller’s "On Grace and Dignity" (Über Anmut und Würde), how does "grace" (Anmut) modify Kant’s austere picture of moral duty?',
      options: [
        'Grace replaces moral duty with sensual hedonism.',
        'Grace appears when inclination harmonizes effortlessly with moral duty in a "beautiful soul" (schöne Seele), whereas dignity (Würde) is needed when reason must master resistant sensuous impulse.',
        'Grace belongs solely to static marble statues, never to human movement.',
        'Grace proves that Kant’s categorical imperative is logically contradictory.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Schiller distinguishes architectonic beauty (fixed natural endowment) from grace (beauty of voluntary movement expressing inner harmony between duty and inclination in the schöne Seele), reserving dignity for heroic mastery over suffering or opposing impulse.',
      distractorAnalysis: {
        0: {
          trapName: 'Anti-Kantian Hedonism Trap',
          whyTempting: 'Schiller criticizes Kant’s harsh contrast between duty and inclination.',
          refutation: 'Schiller remains fundamentally Kantian about moral validity; he wants inclination educated to cooperate with duty, not to replace it.',
        },
        2: {
          trapName: 'Architectonic Confusion',
          whyTempting: 'Winckelmann praised Greek statuary.',
          refutation: 'Schiller explicitly defines grace as movable beauty (bewegliche Schönheit) belonging to living expression, contrasting it with fixed architectonic beauty.',
        },
        3: {
          trapName: 'Logical-Refutation Exaggeration',
          whyTempting: 'Schiller famously critiqued Kant’s rigoristic tone.',
          refutation: 'Schiller critiques Kant’s rigoristic presentation, not the logical validity of the categorical imperative.',
        },
      },
    },
    {
      id: 'aes-q49',
      number: 49,
      tier: 'Expert',
      topic: 'Musical Ontology & Platonism',
      sourceAnchor: 'Jerrold Levinson, "What a Musical Work Is" (1980); Julian Dodd, Works of Music (2007)',
      stem: 'Why does Jerrold Levinson reject pure "timeless sonic Platonism" (the view that a musical work like Beethoven’s Quintet Op. 4 is an eternal, discovered sound-structure type) in favor of "indicated types"?',
      options: [
        'Because pure sound-structures are unperformable by modern instruments.',
        'Because pure Platonism fails to account for real creation by composers, historicized aesthetic properties (e.g., originality), and the essential role of specified performance-means.',
        'Because music consists exclusively of physical vibrations in the air with no abstract aspect.',
        'Because two different composers cannot accidentally write the exact same sequence of notes.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Levinson argues that if musical works were eternal Platonic types, Beethoven wouldn’t create Op. 4 (only discover it), two distinct composers in 1800 and 1990 writing identical scores would write the *same* work (losing distinct historical/aesthetic properties), and instrumentation wouldn’t be essential—hence works are *indicated types* created at a time with specified means.',
      distractorAnalysis: {
        0: {
          trapName: 'Acoustic Practicality Error',
          whyTempting: 'Levinson mentions instrumentation.',
          refutation: 'Pure Platonist sound-structures could still be performed; the issue is metaphysical individuation and historical creation.',
        },
        2: {
          trapName: 'Extreme Nominalism Confusion',
          whyTempting: 'Anti-Platonism can sound like Goodmanian nominalism.',
          refutation: 'Levinson still treats works as abstract types—specifically created, historical-context-bound indicated types, not mere token events.',
        },
        3: {
          trapName: 'Twin-Score Assumption',
          whyTempting: 'Coincidental identical scores are rare.',
          refutation: 'Levinson explicitly uses Twin-Composer thought experiments to show identical note-sequences composed in different eras are distinct works.',
        },
      },
    },
    {
      id: 'aes-q50',
      number: 50,
      tier: 'Expert',
      topic: 'Abhinavagupta’s Synthesis of Rasa and Dhvani',
      sourceAnchor: 'Abhinavagupta, Dhvanyāloka-Locana 1.13 & 2.4',
      stem: 'In his Locana commentary on Ānandavardhana’s Dhvanyāloka, how does Abhinavagupta resolve the relationship between poetic dhvani and dramatic rasa?',
      options: [
        'He restricts rasa strictly to silent temple sculpture and dhvani to prose grammar.',
        'He rejects Bharata’s vibhāvas as obsolete once poetry is read silently rather than staged.',
        'He argues that literal meaning (abhidhā) alone is sufficient to produce śṛṅgāra-rasa without suggestion.',
        'He demonstrates that rasa is never directly denoted or inferred, so rasa is realized exclusively through the suggestive power (vyañjanā/dhvani), making rasa-dhvani the foundational essence of poetic experience.',
      ],
      correctIndex: 3,
      correctExplanation:
        'Abhinavagupta’s Locana integrates Bharata’s dramaturgical rasa with Ānandavardhana’s semantics: because naming an emotion ("I feel grief") never produces aesthetic relish, rasa can only be manifested via vyañjanā (suggestion), uniting both traditions under rasa-dhvani.',
      distractorAnalysis: {
        0: {
          trapName: 'Medium-Silo Invention',
          whyTempting: 'Nāṭyaśāstra focuses on stage drama and Dhvanyāloka on poetry.',
          refutation: 'Abhinavagupta explicitly unifies dramatic rasa and poetic dhvani under a single aesthetic consciousness.',
        },
        1: {
          trapName: 'Anti-Dramaturgical Inversion',
          whyTempting: 'Silent reading lacks live actors.',
          refutation: 'Abhinavagupta treats poetic descriptions in silent reading as verbally presenting the very vibhāvas, anubhāvas, and vyabhicāribhāvas that drama presents visually.',
        },
        2: {
          trapName: 'Abhidhāvādin (Bhaṭṭa Lollaṭa/Mīmāṃsā) Error',
          whyTempting: 'Some Mīmāṃsakas held an extended abhidhā could carry all meaning.',
          refutation: 'Abhinavagupta refutes extended-abhidhā theories precisely by showing literal emotion words ("karuṇa") fail to generate rasa.',
        },
      },
    },
  ],
};

export default suite;
