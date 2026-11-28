import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
} from '../../../types/philosophy';

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Evaluative Contamination Inside Descriptive Folk Concepts',
    subfield: 'Experimental Philosophy & Empirical Methodology',
    mechanics:
      'Empirical surveys repeatedly reveal that moral norms and emotional blame do not sit passively downstream of factual concepts—they alter whether ordinary speakers judge an effect "intentional," "caused," or "freely chosen."',
    canonicalExamples: [
      'Knobe (2003): foreseen environmental harm = intentional; foreseen help = unintentional',
      'Knobe & Fraser (2008): rule-violating professor "caused" the pen shortage more than rule-abiding admin',
      'Nichols & Knobe (2007): concrete villain narratives flip abstract incompatibilists compatibilist',
    ],
    recognitionCue:
      'Two logically symmetrical scenarios differing *only* in moral valence or emotional vividness yet producing opposite causal/intentional verdicts.',
    teachingHook:
      'Ask: "If the physics and foresight are 100% identical, why did changing harm to help flip \'intentionality\' by 60 percentage points?"',
    linkedConceptIds: ['em-xphi-knobe', 'em-xphi-framing-freewill', 'em-xphi-knobe-2010'],
  },
  {
    name: 'Symmetrical Failure of Lay and Expert Vignette Intuitions',
    subfield: 'Experimental Philosophy & Empirical Methodology',
    mechanics:
      'Appeals to philosophical expertise run into controlled empirical resistance whenever presentation order, demographic variance, and post-hoc rationalization affect PhD ethicists alongside novices.',
    canonicalExamples: [
      'Weinberg, Nichols & Stich (2001): cultural variance on Gettier/Truetemp',
      'Machery et al. (2004): cultural divergence on Kripke’s Gödel/Schmidt reference',
      'Schwitzgebel & Cushman (2012, 2015): PhDs show trolley order bias and rationalize harder',
    ],
    recognitionCue:
      'Debates pivoting from "Are folk biased?" to "Does professional training actually eliminate framing sensitivity?"',
    teachingHook:
      'Always test whether the "Expertise Defense" has *empirical evidence* or relies purely on armchair optimism.',
    linkedConceptIds: ['em-xphi-cross-cultural', 'em-xphi-expertise-bias', 'em-xphi-cappelen'],
  },
  {
    name: 'Level-of-Abstraction Indexing Resolving Category Collisions',
    subfield: 'Philosophy of Information, Infosphere & Digital Ethics',
    mechanics:
      'Apparently intractable disputes over whether machines are moral agents, whether reality is digital, or whether data count as true dissolve once analysts specify explicit typed observables (`LoA`).',
    canonicalExamples: [
      'Floridi’s ISR: reconciling worldly structural realism with observer-indexed interfaces',
      'Floridi & Sanders (2004): AI moral *accountability* at an operational LoA without conscious blame',
      'GDI + Veridicality: separating Shannon bit counts from true semantic information',
    ],
    recognitionCue:
      'Disputes where one speaker points to micro-hardware bits while another speaks of institutional responsibility or semantic truth.',
    teachingHook:
      'Write `LoA = {observables}` on the board before letting anyone argue whether an algorithm "thinks" or "lies."',
    linkedConceptIds: ['em-floridi-pi', 'em-info-shannon-dretske', 'em-info-ama-sanders'],
  },
  {
    name: 'Ontocentric Expansion Beyond Carbon & Private Ownership',
    subfield: 'Philosophy of Information, Infosphere & Digital Ethics',
    mechanics:
      'Information philosophy reframes human identity, privacy, and knowledge away from isolated mental states or physical property toward constitutive informational relations inside an interconnected Infosphere.',
    canonicalExamples: [
      'Floridi’s Fourth Revolution: humans as "inforgs" sharing an onlife Infosphere',
      'Ontological Privacy: safeguarding constitutive personal data against informational entropy',
      'Accounted Semantic Information replacing fragile JTB mentalism',
    ],
    recognitionCue:
      'Arguments treating personal data, digital entities, or knowledge networks as *constitutive structural relations* rather than external possessions.',
    teachingHook:
      'Contrast "stealing my bicycle" (external property) with "cloning my biometric genome" (breaching my informational constitution).',
    linkedConceptIds: ['em-info-fourth-revolution', 'em-info-privacy-entropy', 'em-info-epistemology-jtb'],
  },
  {
    name: 'Hyperintensional Upgrading Beyond Modal Supervenience',
    subfield: 'Metametaphysics, Grounding & Ontological Deflationism',
    mechanics:
      'Whenever two entities coexist necessarily in every possible world yet one clearly explains the other, pure possible-worlds modality collapses—motivating hyperintensional *Grounding* and *Essence*.',
    canonicalExamples: [
      'Fine’s `{Socrates}` test: Socrates grounds `{Socrates}`, never vice versa',
      'Fine’s `P` grounds `P ∨ Q` without symmetric modal equivalence',
      'Schaffer’s Priority Monism: cosmos grounds entangled quantum parts asymmetrically',
    ],
    recognitionCue:
      'Pairs of truths that are *necessarily co-extensive* across all possible worlds yet obviously asymmetric in explanatory priority.',
    teachingHook:
      'Draw a two-way modal arrow (`↔`) beside a one-way grounding arrow (`⇒`) between `Socrates` and `{Socrates}`.',
    linkedConceptIds: ['em-metametaphysics', 'em-meta-fine-ground-essence'],
  },
  {
    name: 'Deflationary Dissolution vs. Heavyweight Structural Ascent',
    subfield: 'Metametaphysics, Grounding & Ontological Deflationism',
    mechanics:
      'Contemporary metametaphysics constantly replays a dialectic between easy/verbal deflationists (agreeing on microphysics settles ordinary existence) and heavyweight realists (climbing upward to joint-carving Ontologese or downward to small-g/meta-grounding).',
    canonicalExamples: [
      'Hirsch’s Quantifier Variance vs. Sider’s Ontologese',
      'Thomasson’s Easy Ontology + Chalmers’s Lightweight Realism vs. Schaffer’s Grounding',
      'Wilson’s small-g skepticism & Bennett/Dasgupta’s meta-grounding puzzles',
    ],
    recognitionCue:
      'Whenever one camp says "Let’s stop arguing—both sentences mean different things in rival English dialects" while the other invents a privileged fundamental language.',
    teachingHook:
      'Ask: "Once every atom’s coordinates are fixed, is there still a deep fact left over?"',
    linkedConceptIds: ['em-meta-chalmers-antirealism', 'em-meta-sider-structure', 'em-meta-hirsch-quantifier', 'em-meta-thomasson-easy'],
  },
  {
    name: 'Structuralist Parity Rescuing Digital and Virtual Reality',
    subfield: 'Digital Ontology, Simulation & Virtual Reality',
    mechanics:
      'Recognizing that base-level physics already reduces everyday matter to relational mathematical patterns removes the metaphysical prejudice against bit-implemented simulated worlds and digital artifacts.',
    canonicalExamples: [
      'Chalmers’s It-from-Bit Structuralism in Reality+',
      'Virtual Realism distinguishing shared VR from solitary Experience Machines',
      'Bostrom’s Simulation Trilemma connecting compute capacity to anthropic odds',
    ],
    recognitionCue:
      'Arguments bridging quantum/relational physics ("reality is relational structure") directly to virtual worlds ("bit-structures can be just as real").',
    teachingHook:
      'Compare Beethoven’s Symphony on vinyl versus FLAC binary file—substrate changes, structural reality endures.',
    linkedConceptIds: ['em-digital-bostrom-trilemma', 'em-digital-chalmers-realityplus'],
  },
  {
    name: 'Substrate-Neutral Caution Amid Radical Consciousness Uncertainty',
    subfield: 'Digital Ontology, Simulation & Virtual Reality',
    mechanics:
      'Evaluating emerging AI and simulated observers requires separating *accountability/utility* from unproven assumptions about biological carbon privilege—weighing small sentience credences carefully against mass digital proliferation.',
    canonicalExamples: [
      'Schwitzgebel & Garza: No-Difference Principle resisting carbon chauvinism',
      'Butlin, Long et al. (2023): theory-derived neuro-computational indicator checklists',
      'Preston Greene: decision-theoretic termination risks of proving simulations',
    ],
    recognitionCue:
      'Arguments trading 100% certainty for weighted precautionary indicators under computational consciousness uncertainty.',
    teachingHook:
      'Watch for both twin errors: dismissing silicon sentience out of habit vs. over-projecting feelings onto stochastic parrots.',
    linkedConceptIds: ['em-digital-moral-status', 'em-digital-greene-epistemic', 'em-posthuman-sebo'],
  },
  {
    name: 'Astronomical Scale Multiplication vs. Epistemic & Decision Bounds',
    subfield: 'Longtermism, Existential Risk & Population Ethics',
    mechanics:
      'Impartially aggregating across cosmic futures amplifies tiny existential-risk changes into overriding moral weight—immediately triggering twin decision-theoretic paradoxes of cluelessness and unbounded fanaticism.',
    canonicalExamples: [
      'Ord & MacAskill: ~10¹⁴+ potential future lives outweighing minor short-term gains',
      'Greaves & Lenman: chaotic ripples generating simple vs. complex cluelessness',
      'Bostrom’s Pascal’s Mugging exposing unbounded expected-value exploitation',
    ],
    recognitionCue:
      'Small probabilities (`10⁻⁴` or `10⁻²⁰`) multiplied by vast future populations (`10¹⁴` or `10¹⁰⁰⁰`).',
    teachingHook:
      'Show the boundary separating sane X-risk prioritization (`1-in-6` century risk, Ord) from Pascalian infinity scams (`10⁻⁵⁰⁰` magic mugger).',
    linkedConceptIds: ['em-xrisk-longtermism', 'em-xrisk-cluelessness', 'em-xrisk-fanaticism-uncertainty'],
  },
  {
    name: 'Impossibility Collisions & Pluralistic Moral-Uncertainty Hedging',
    subfield: 'Longtermism, Existential Risk & Population Ethics',
    mechanics:
      'When formal population axiology theorems prove no single moral theory escapes paradoxes (Repugnant vs. Sadistic Conclusions), rational agents hedge across rival ethical frameworks using Expected Choiceworthiness.',
    canonicalExamples: [
      'Arrhenius (2000): impossibility across Quality, Non-Sadism, and Mere Addition',
      'MacAskill, Bykvist & Ord (2020): Maximize Expected Choiceworthiness under Moral Uncertainty',
      'Bostrom (2013): Maxipok & Differential Tech Development robust across moral disagreements',
    ],
    recognitionCue:
      'Arguments pivoting from "Which single ethical formula is 100% true?" to "Which protective policies perform best across rival moral theories?"',
    teachingHook:
      'Preventing extinction wins high marks across Utilitarianism, Kantianism, Contractualism, and Virtue Ethics simultaneously!',
    linkedConceptIds: ['em-xrisk-arrhenius-pop', 'em-xrisk-maxipok-diff', 'em-xrisk-fanaticism-uncertainty'],
  },
  {
    name: 'Temporal Dispersion Inviting Moral Corruption & Pure Time Bias',
    subfield: 'Climate Justice, Discounting & Intergenerational Ethics',
    mechanics:
      'Whenever causes persist for centuries and benefits precede harms without future reciprocity, present actors disguise self-interest inside technical economic discount formulas or high-minded "realism."',
    canonicalExamples: [
      'Gardiner: Global + Intergenerational + Theoretical storms enabling Moral Corruption',
      'Broome: positive pure time preference (`ρ > 0`) baking temporal prejudice into policy',
      'Gardiner & McKinnon: SRM geoengineering "buying time" masking fossil procrastination',
    ],
    recognitionCue:
      'Arguments invoking technical discount rates (`r = ρ + ηg`) or emergency geoengineering fixes while protecting present affluent fossil habits.',
    teachingHook:
      'Dissect `r = ρ + ηg` on the board so `ρ` cannot hide quietly behind genuine economic wealth assumptions (`ηg`).',
    linkedConceptIds: ['em-climate-storm', 'em-climate-broome-discount', 'em-climate-mckinnon-srm'],
  },
  {
    name: 'Individual Inefficacy Puzzles Resolved via Threshold Lotteries & Hybrid Justice',
    subfield: 'Climate Justice, Discounting & Intergenerational Ethics',
    mechanics:
      'Because diffuse collective harms evade evolved one-on-one blame psychology ("Jack steals Jill’s bike"), climate ethics pairs probabilistic threshold expected-harm with multi-principle institutional burden sharing.',
    canonicalExamples: [
      'Jamieson: climate lacks single villain, proximity, and direct intent',
      'Sinnott-Armstrong’s Sunday Joyride answered by Hiller’s threshold lottery & Broome’s no-harm offsetting',
      'Caney’s hybrid of Polluter Pays, Beneficiary Pays, and Ability to Pay plus Shue’s subsistence protection',
    ],
    recognitionCue:
      'Excuses claiming "My single car / my nation’s past ignorance / dead ancestors absolve action today."',
    teachingHook:
      'Link Parfit’s "Harmless Torturers" directly to Hiller’s expected-harm math—small drops add lottery risk to fatal thresholds.',
    linkedConceptIds: ['em-climate-jamieson-virtues', 'em-climate-inefficacy', 'em-climate-caney-principles'],
  },
  {
    name: 'Trust-Inversion & Metric Value Capture in Socio-Epistemic Networks',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    mechanics:
      'Engineered information environments degrade judgment through two structural mechanisms: pre-emptively discrediting outside testimony (echo chambers) and replacing complex personal values with simplified quantified targets (value capture).',
    canonicalExamples: [
      'Nguyen (2020): outside fact-checks bouncing off or strengthening echo chambers',
      'Nguyen (2020/2021): Twitter likes and citations capturing discourse values',
      'Contrast with healthy epistemic vigilance and voluntary recreational games',
    ],
    recognitionCue:
      'Scenarios where adding *more* evidence worsens polarization, or public scorecards quietly warp intrinsic motivations.',
    teachingHook:
      'Ask: "Does adding counter-facts help here (bubble), or confirm the insider conspiracy script (echo chamber)?"',
    linkedConceptIds: ['em-bubbles-echo', 'em-social-nguyen-games-capture', 'em-social-echo-vigilance'],
  },
  {
    name: 'From Passive Description to Normative Conceptual Redesign',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    mechanics:
      'Rather than merely auditing how words are already used, twenty-first-century semanticists and social theorists analyze contested boundaries as active *conceptual engineering* and *metalinguistic negotiation* over what concepts ought to do.',
    canonicalExamples: [
      'Haslanger: ameliorative definitions of gender & race exposing social hierarchy',
      'Cappelen: topic-continuity solving Strawson’s change-of-subject worry despite Lack of Control',
      'Plunkett & Sundell: "Is Secretariat an athlete?" / "Is waterboarding torture?" as normative negotiation',
    ],
    recognitionCue:
      'Disputes where both sides know all empirical facts yet fight fiercely over where to draw a conceptual boundary.',
    teachingHook:
      'Ask: "Are they confused about empirical biology, or negotiating which moral/legal rules this word triggers?"',
    linkedConceptIds: ['em-eng-cappelen', 'em-eng-haslanger', 'em-eng-burgess-plunkett'],
  },
  {
    name: 'Decentering Human Exceptionalism Across Multispecies & Cosmic Horizons',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    mechanics:
      'Expanding ethical and ontological boundaries outward challenges Vitruvian human mastery—uniting feminist posthuman sympoiesis, political animal citizenship, digital-mind precaution, and planetary protection beyond Earth.',
    canonicalExamples: [
      'Haraway & Braidotti: sympoiesis & zoe-centered posthumanism vs. transhumanist ego-enhancement',
      'Donaldson/Kymlicka, Nussbaum & Sebo: Zoopolis, non-human capabilities, and moral-circle expansion',
      'Schwartz & Milligan: planetary protection and space commons vs. corporate extractivism',
    ],
    recognitionCue:
      'Contrasts between upgrading elite humans (transhumanism/extractivism) and restructuring institutions around entangled non-human stakeholders.',
    teachingHook:
      'Draw concentric expanding moral circles: Human Elite → All Humans → Sentient Animals → AI/Biospheres → Extraterrestrial Commons.',
    linkedConceptIds: ['em-posthuman-haraway-braidotti', 'em-posthuman-sebo', 'em-posthuman-space'],
  },
  {
    name: 'Replication Discipline & Methodological Self-Critique',
    subfield: 'Experimental Philosophy & Empirical Methodology',
    mechanics:
      'Early headline-grabbing X-Phi findings undergo empirical replication stress-testing, separating fragile demographic noise from robust cross-cultural semantic and moral-cognitive asymmetries.',
    canonicalExamples: [
      'Seyedsayamdost / Nagel et al. testing Weinberg et al. Gettier stability',
      'Robust cross-cultural replication of Machery et al. Gödel/Schmidt variation',
      'Cappelen (2012) prompting precision on "intuition" vs. "case verdict"',
    ],
    recognitionCue:
      'Arguments refining initial debunking claims via statistical replication, order controls, and confounding comprehension checks.',
    teachingHook:
      'Model scientific humility: X-Phi holds *itself* accountable to the same empirical replication standards it demands of armchair intuitions.',
    linkedConceptIds: ['em-xphi-cross-cultural', 'em-xphi-cappelen'],
  },
  {
    name: 'Asymmetric Precautionary Governance Across Unknown Thresholds',
    subfield: 'Longtermism, Existential Risk & Population Ethics',
    mechanics:
      'When catastrophic irreversible downside (extinction, lock-in, termination shock, uncompensated digital suffering) dwarfs small reversible upside, rational policy pivots from narrow point-estimates to asymmetrical safety buffers.',
    canonicalExamples: [
      'Bostrom’s Maxipok & Differential Tech Development',
      'McKinnon’s precautionary barrier against irreversible SRM aerosol lock-in',
      'Sebo’s weighted sentience precaution for animals and advanced AI',
    ],
    recognitionCue:
      'Irreversible cliff risks paired with modest present opportunity costs.',
    teachingHook:
      'Use Bostrom’s math: delaying colonization slightly loses <0.001% of potential, while blowing an irreversible existential cliff loses 100%.',
    linkedConceptIds: ['em-xrisk-maxipok-diff', 'em-climate-mckinnon-srm', 'em-posthuman-sebo'],
  },
  {
    name: 'De-Coupling Moral Standing From Classical Legal Personhood',
    subfield: 'Philosophy of Information, Infosphere & Digital Ethics',
    mechanics:
      'Emerging digital and multispecies ethics separates *moral accountability* (can an agent alter moral states autonomously?), *moral patienthood* (can an entity suffer or have interests?), and *full responsible personhood*.',
    canonicalExamples: [
      'Floridi & Sanders (2004): accountable Artificial Moral Agents without conscious guilt',
      'Donaldson & Kymlicka (2011): wild sovereigns vs. domesticated co-citizens',
      'Schwitzgebel & Garza (2015): AI moral status calibrated to capacity indicators',
    ],
    recognitionCue:
      'Replacing all-or-nothing "human person vs. mere thing" binaries with graded institutional roles.',
    teachingHook:
      'Draw a 3-box matrix: Accountable Agent (AI bot), Sentient Patient (octopus), Full Responsible Citizen (adult human).',
    linkedConceptIds: ['em-info-ama-sanders', 'em-digital-moral-status', 'em-posthuman-sebo'],
  },
  {
    name: 'Historical Path-Dependence & Lock-In Across Value Systems',
    subfield: 'Longtermism, Existential Risk & Population Ethics',
    mechanics:
      'Whether in AI alignment, algorithmic media, climate infrastructure, or off-world law, early institutional choices risk hardening into near-permanent trajectories that constrain future agents’ autonomy.',
    canonicalExamples: [
      'MacAskill: Contingency + Persistence enabling durable value lock-in',
      'Nguyen: algorithmic metric architectures locking discourse into gamified outrage',
      'McKinnon & Gardiner: SRM aerosols locking future centuries into continuous injection',
    ],
    recognitionCue:
      'Moments of high early plasticity followed by catastrophic switching costs or permanent institutional hardening.',
    teachingHook:
      'Think of wet concrete (early design) vs. hardened concrete (locked-in AI or planetary governance).',
    linkedConceptIds: ['em-xrisk-macaskill-contingency', 'em-social-nguyen-games-capture', 'em-climate-mckinnon-srm'],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'ethics',
    targetSuiteTitle: 'Ethics & Metaethics',
    bridgeConcept: 'Population Axiology, Moral Uncertainty & Expected-Harm Duties',
    structuralParallel:
      'Arrhenius’s impossibility theorems, MacAskill’s Moral Uncertainty (`MEC`), and Broome/Hiller’s non-harm duties against climate inefficacy force classical normative frameworks to confront variable populations and tiny probabilistic harms.',
    keyContrast:
      'Classical ethics typically assumes fixed populations, clear 1-to-1 harms, and confidence in one moral theory; emerging ethics builds formal decision tools for uncertainty and variable lives.',
    teachingBridge:
      'Contrast Parfit’s Non-Identity + Arrhenius directly with standard Act Utilitarianism and Rossian prima facie duties.',
  },
  {
    targetSuiteId: 'logic',
    targetSuiteTitle: 'Logic & Hetuvidya',
    bridgeConcept: 'Hyperintensional Grounding Logic & Population Impossibility Proofs',
    structuralParallel:
      'Kit Fine’s pure logic of ground (irreflexive, asymmetric, non-monotonic) and Arrhenius’s formal impossibility proofs apply rigorous logical axiomatization to metaphysics and axiology.',
    keyContrast:
      'Standard modal logic collapses necessarily co-extensive truths; Fine’s grounding logic explicitly breaks intensional substitutivity.',
    teachingBridge:
      'Show students why `Socrates` vs. `{Socrates}` breaks classical `S5` modal logic’s sufficiency for dependence.',
  },
  {
    targetSuiteId: 'axiology',
    targetSuiteTitle: 'Axiology',
    bridgeConcept: 'Experience Machine vs. Virtual Realism, Value Capture & Population Value',
    structuralParallel:
      'Chalmers’s Virtual Realism directly rebuts Nozick’s Experience Machine axiology, while Nguyen’s Value Capture and Arrhenius’s impossibility theorems probe metric distortion and value aggregation.',
    keyContrast:
      'Classical axiology evaluates individual prudential well-being lists; emerging axiology models metric hijacking, digital value, and astronomical aggregation.',
    teachingBridge:
      'Put Nozick’s Experience Machine, Chalmers’s Reality+, and Nguyen’s Value Capture on one comparative value chart.',
  },
  {
    targetSuiteId: 'philosophy-of-mind',
    targetSuiteTitle: 'Philosophy of Mind',
    bridgeConcept: 'Substrate Neutrality, Affective Framing & Conceptual Engineering',
    structuralParallel:
      'Bostrom’s Simulation Argument relies explicitly on functionalist substrate independence, while Knobe’s cognitive model and Schwitzgebel’s AI-sentience criteria probe how mind and moral valence interweave.',
    keyContrast:
      'Philosophy of Mind debates mind-body metaphysics in abstract principles; Emerging Fields tests folk mind-attribution empirically and extends it to simulated/digital minds.',
    teachingBridge:
      'Ask: "If Searle’s Biological Naturalism were true, which horn of Bostrom’s Simulation Trilemma breaks?"',
  },
  {
    targetSuiteId: 'consciousness-studies',
    targetSuiteTitle: 'Consciousness Studies',
    bridgeConcept: 'Indicator Properties of AI Sentience & Simulated Phenomenology',
    structuralParallel:
      'Neuro-computational theories of consciousness (Global Workspace, Higher-Order) directly power contemporary AI sentience indicator frameworks (Butlin, Long, Schwitzgebel, Shevlin).',
    keyContrast:
      'Rather than solving the Hard Problem purely metaphysically, emerging ethics translates consciousness theories into precautionary moral-patient thresholds.',
    teachingBridge:
      'Connect Chalmers’s Hard Problem (1995) directly to Chalmers’s Reality+ (2022) and AI moral status uncertainty.',
  },
  {
    targetSuiteId: 'cognitive-science',
    targetSuiteTitle: 'Cognitive Science',
    bridgeConcept: 'Evaluative Cognitive Architecture & Framing Biases',
    structuralParallel:
      'Knobe’s "Person as Scientist, Person as Moralist" and Nichols & Knobe’s affective-determinism split bridge empirical moral psychology directly into analytic conceptual modeling.',
    keyContrast:
      'Cognitive science investigates mental mechanisms neutrally; X-Phi leverages those mechanisms to evaluate philosophical reliability and conceptual structure.',
    teachingBridge:
      'Compare dual-process moral psychology (Greene) with Schwitzgebel & Cushman’s PhD order-bias findings.',
  },
  {
    targetSuiteId: 'philosophy-of-technology',
    targetSuiteTitle: 'Philosophy of Technology',
    bridgeConcept: 'Infosphere Onlife Mediation, SRM Geoengineering & Value Capture',
    structuralParallel:
      'Floridi’s Fourth Revolution, Nguyen’s gamified platform capture, and McKinnon’s SRM aerosol critiques analyze how sociotechnical architectures actively reshape agency and risk.',
    keyContrast:
      'Moving beyond Heideggerian *Gestell*, emerging tech philosophy uses formal LoAs, social-epistemic platform modeling, and precautionary risk ethics.',
    teachingBridge:
      'Pair technological mediation theory with Nguyen’s Twitter gamification analysis as concrete design critique.',
  },
  {
    targetSuiteId: 'philosophy-of-ai',
    targetSuiteTitle: 'Philosophy of AI',
    bridgeConcept: 'Simulation Substrate, Semantic vs. Syntactic Info & Artificial Moral Agents',
    structuralParallel:
      'Floridi’s Shannon-vs-semantic boundary, Floridi & Sanders’s interactive/autonomous AMAs, and Bostrom/Chalmers computational substrates anchor foundational AI ontology.',
    keyContrast:
      'Philosophy of AI focuses on intelligence and grounding; Emerging Fields extends those foundations into simulation probabilities, digital objects, and Infosphere ethics.',
    teachingBridge:
      'Contrast Searle’s Chinese Room (syntax isn’t semantics) directly with Floridi’s GDI (syntactic data need meaning + truth) and AMA accountability.',
  },
  {
    targetSuiteId: 'political-philosophy',
    targetSuiteTitle: 'Political Philosophy',
    bridgeConcept: 'Climate Burden-Sharing, Zoopolis Citizenship & Space Commons',
    structuralParallel:
      'Caney’s rights-based climate justice, Donaldson & Kymlicka’s multispecies *Zoopolis*, and Milligan/Schwartz’s extraterrestrial commons stretch political justice past human state borders.',
    keyContrast:
      'Rawlsian political liberalism assumes fixed co-existing human contemporaries inside bounded states; climate, multispecies, and space justice shatter spatial, temporal, and species boundaries.',
    teachingBridge:
      'Show how Rawl’s Veil of Ignorance struggles with unborn generations, non-human animals, and future Martian colonies.',
  },
  {
    targetSuiteId: 'social-philosophy',
    targetSuiteTitle: 'Social Philosophy',
    bridgeConcept: 'Echo Chambers, Ideology Critique & Ameliorative Engineering',
    structuralParallel:
      'Nguyen’s trust-inverting echo chambers, Haslanger’s structural social kinds and ideology critique, and Plunkett’s metalinguistic negotiation reshape social epistemology and ontology.',
    keyContrast:
      'Emerging social philosophy merges analytical metasemantics (Cappelen, Plunkett) directly with structural critique of platforms and social hierarchies.',
    teachingBridge:
      'Link Fricker’s hermeneutical injustice with Haslanger’s ameliorative engineering as diagnosis and remedy.',
  },
  {
    targetSuiteId: 'applied-philosophy',
    targetSuiteTitle: 'Applied Philosophy',
    bridgeConcept: 'Climate Ethics, Geoengineering, Multispecies & Space Justice',
    structuralParallel:
      'Gardiner, Broome, Shue, Caney, McKinnon, Nussbaum, Sebo, and Schwartz apply rigorous analytic tools directly to planetary emergencies, animal agriculture, and off-world settlement.',
    keyContrast:
      'Unlike traditional bioethics or legal cases, 21st-century emerging frontiers grapple with global thresholds, deep future timescales, and non-human/extraterrestrial boundaries.',
    teachingBridge:
      'Use climate discounting (`r = ρ + ηg`) as a vivid bridge between abstract axiology and urgent carbon policy.',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'em-trap-xphi-poll',
    trapName: 'X-Phi = "Philosophy by Popularity Vote" Caricature',
    subfield: 'Experimental Philosophy & Empirical Methodology',
    severity: 'Classic',
    confusedPair: 'Polling empirical intuitions as evidence about *concepts/reliability* vs. Voting directly on metaphysical truth',
    whySmartLearnersFallForIt:
      'Critics mock surveying undergraduates about whether knowledge or free will exists.',
    exactDistinction:
      'Experimental philosophers NEVER argue "80% think free will is compatible, so compatibilism is true"; they test whether armchair philosophers’ claimed universal intuitions actually hold reliably across cultures, framing, and experts.',
    primarySourceDisproof:
      'Knobe & Nichols, *Experimental Philosophy* (2008), Introduction; Weinberg, Nichols & Stich (2001).',
    quickDiagnosticTest:
      'Ask: "Is the survey used to test a *philosophical premise about folk intuition/bias*, or directly as a referendum on metaphysical truth?"',
    argueToExposeIt:
      'Remind skeptics that armchair philosophers were the ones claiming "everyone intuitively judges X"—X-Phi merely checks their empirical claim.',
  },
  {
    id: 'em-trap-knobe-goodbad',
    trapName: 'Knobe Effect = Mere Moral Blame Confusion',
    subfield: 'Experimental Philosophy & Empirical Methodology',
    severity: 'Subtle',
    confusedPair: 'Normative contamination of *intentionality/causation* vs. Simple retrospective punishment',
    whySmartLearnersFallForIt:
      'People blame the CEO for harming the environment, so students assume they just mean "he’s bad."',
    exactDistinction:
      'Participants aren’t merely answering "Is he blameworthy?"—they shift judgments on non-moral descriptive concepts (`intentionally`, `caused`, `decided`, `advocated`) even when explicitly separating blame from intention.',
    primarySourceDisproof:
      'Joshua Knobe (2003, 2010): asymmetry persists on causal attribution (Knobe & Fraser 2008) and even non-blameworthy rule violations.',
    quickDiagnosticTest:
      'Check if the question asks about *blame* or strictly about *intentionality/causation* while holding knowledge and foresight fixed.',
    argueToExposeIt:
      'Cite Knobe & Fraser’s Pen Case: the rule-breaking professor who caused no malicious harm was still judged to have *caused* the outage far more than the rule-abiding admin.',
  },
  {
    id: 'em-trap-expertise-immunity',
    trapName: 'Expertise = Framing Bias Immunity Fallacy',
    subfield: 'Experimental Philosophy & Empirical Methodology',
    severity: 'Lethal',
    confusedPair: 'Technical philosophical mastery vs. Immunity from presentation-order psychological distortion',
    whySmartLearnersFallForIt:
      'Physicists obviously outperform novices in mechanics, so Williamson/Sosa’s analogy feels rock-solid.',
    exactDistinction:
      'Unlike calibrated physical instruments, Schwitzgebel & Cushman (2012, 2015) found professional philosophy PhDs exhibit *virtually identical* order and framing shifts on moral dilemmas—using expertise mainly for fluent post-hoc rationalization.',
    primarySourceDisproof:
      'Eric Schwitzgebel & Fiery Cushman, *Mind & Language* (2012) & *Cognition* (2015).',
    quickDiagnosticTest:
      'Did the study actually *test* trained PhDs with randomized order controls, or merely *assume* training grants immunity?',
    argueToExposeIt:
      'Quote the exact finding: ethicists didn’t lose the bias; they simply adjusted their general moral endorsements afterward to defend their biased first impulse!',
  },
  {
    id: 'em-trap-mis-dis-info',
    trapName: 'Misinformation vs. Disinformation Collapse',
    subfield: 'Philosophy of Information, Infosphere & Digital Ethics',
    severity: 'Classic',
    confusedPair: 'Unintentionally false meaningful data (misinformation) vs. Deliberately deceptive false data (disinformation)',
    whySmartLearnersFallForIt:
      'Public headlines toss both terms around loosely for any false online claim.',
    exactDistinction:
      'Under Floridi’s taxonomy, *both* fail the veridicality test and thus fail to qualify as semantic information; *misinformation* is honest error lacking intent to deceive, whereas *disinformation* is purposefully engineered falsehood.',
    primarySourceDisproof:
      'Luciano Floridi, *The Philosophy of Information* (2011), Ch. 4 & *Information: A Very Short Introduction* (2010).',
    quickDiagnosticTest:
      'Check two gates: (1) Is it truthful? (No → non-information.) (2) Was deception intentional? (Yes → disinformation; No → misinformation.)',
    argueToExposeIt:
      'Point out an out-of-date bus schedule printed accidentally (misinformation) vs. forged propaganda (disinformation).',
  },
  {
    id: 'em-trap-floridi-shannon',
    trapName: 'Shannon Bits = Floridi Semantic Content Trap',
    subfield: 'Philosophy of Information, Infosphere & Digital Ethics',
    severity: 'Classic',
    confusedPair: 'Quantitative syntactic data uncertainty (Shannon) vs. Truthful meaningful semantic information (Floridi)',
    whySmartLearnersFallForIt:
      'Computer scientists routinely call bit entropy "information theory."',
    exactDistinction:
      'Shannon’s mathematical theory intentionally abstracts completely from meaning and truth—a megabyte of random noise carries high Shannon entropy yet zero semantic information under Floridi’s GDI.',
    primarySourceDisproof:
      'Claude Shannon (1948) ("semantic aspects are irrelevant to the engineering problem") vs. Floridi (2011), Ch. 4.',
    quickDiagnosticTest:
      'Does scrambling a sentence into random characters *increase* or *destroy* the quantity under discussion? Shannon: increases surprise! Floridi: destroys meaning.',
    argueToExposeIt:
      'Compare a compressed zip of static noise with a medical report—same Shannon bits, opposite semantic worth.',
  },
  {
    id: 'em-trap-ama-responsibility',
    trapName: 'AI Moral Accountability = Conscious Moral Blame Blur',
    subfield: 'Philosophy of Information, Infosphere & Digital Ethics',
    severity: 'Subtle',
    confusedPair: 'LoA-indexed AI moral accountability (Floridi & Sanders) vs. Conscious desert-entailing moral responsibility',
    whySmartLearnersFallForIt:
      'In ordinary ethics, calling an agent "moral" implies conscious free will and deserved punishment.',
    exactDistinction:
      'Floridi & Sanders explicitly introduce *mind-less morality*: interactive, autonomous, adaptive AI acts as an *accountable moral agent* subject to censure/modification at an institutional LoA without claiming sentience or guilt.',
    primarySourceDisproof:
      'Floridi & Sanders, "On the Morality of Artificial Agents" (*Minds and Machines*, 2004).',
    quickDiagnosticTest:
      'Does blaming the system mean torturing its circuits (responsibility) or censoring/reprogramming an autonomous norm-violating actor (accountability)?',
    argueToExposeIt:
      'Show how decoupling *accountability* from *conscious guilt* prevents both anthropomorphizing LLMs and letting corporate engineers evade institutional control.',
  },
  {
    id: 'em-trap-sider-fine',
    trapName: 'Heavyweight Realists Monolith (Sider = Fine/Schaffer) Trap',
    subfield: 'Metametaphysics, Grounding & Ontological Deflationism',
    severity: 'Lethal',
    confusedPair: 'Siderian Joint-Carving Ontologese (anti-Grounding) vs. Fine-Schaffer Hyperintensional Grounding',
    whySmartLearnersFallForIt:
      'Both camps passionately defend heavyweight realist metaphysics against Hirsch and Chalmers.',
    exactDistinction:
      'While both reject deflationism, **Theodore Sider** enforces *Purity* (fundamental facts use only fundamental terms), explicitly *rejecting* primitive Grounding because Grounding links non-fundamental entities inside fundamental claims; **Fine & Schaffer** treat Grounding/Essence as core metaphysics.',
    primarySourceDisproof:
      'Theodore Sider, *Writing the Book of the World* (2011), §8.2 ("Against Grounding") vs. Schaffer (2009) & Fine (2012).',
    quickDiagnosticTest:
      'Ask: "Does `grounds` belong inside the fundamental book of the world?" Fine/Schaffer: Yes. Sider: No—Purity forbids non-fundamental vocabulary there.',
    argueToExposeIt:
      'Cite Sider’s §8.2 directly: unifying Sider and Schaffer as "the Grounding school" is a classic metametaphysics error.',
  },
  {
    id: 'em-trap-monism-existence',
    trapName: 'Priority Monism = Existence Monism Confusion',
    subfield: 'Metametaphysics, Grounding & Ontological Deflationism',
    severity: 'Classic',
    confusedPair: 'Schaffer’s Priority Monism (many parts exist, cosmos is fundamental) vs. Existence Monism (only one object exists)',
    whySmartLearnersFallForIt:
      'Both sound like Parmenidean/Spinozan "All is One" monism.',
    exactDistinction:
      'Existence Monism (Horgan & Potrč’s "blobject") asserts *literally only one concrete object* exists (`∃!x`); Priority Monism fully affirms tables, cats, and quarks exist *derivatively*, grounded asymmetrically by one fundamental whole cosmos.',
    primarySourceDisproof:
      'Jonathan Schaffer, "Monism: The Priority of the Whole" (*Philosophical Review*, 2010).',
    quickDiagnosticTest:
      'Ask: "According to Schaffer, do tables and electrons exist?" Answer: Yes—they are real derivative grounded parts!',
    argueToExposeIt:
      'Show Schaffer’s two questions: *How many concrete objects exist?* (Many!) vs. *How many fundamental basic objects exist?* (One!).',
  },
  {
    id: 'em-trap-easy-idealism',
    trapName: 'Easy Ontology = Linguistic Idealism Trap',
    subfield: 'Metametaphysics, Grounding & Ontological Deflationism',
    severity: 'Subtle',
    confusedPair: 'Thomasson’s Easy Ontology (conceptual rules + worldly facts) vs. Social/linguistic creation of all physical reality',
    whySmartLearnersFallForIt:
      'Saying "conceptual rules settle existence easily" sounds like humans invent stars and tables merely by talking.',
    exactDistinction:
      'Thomasson’s conceptual rules only fix *application conditions* ("what it would take for a star to exist"); whether nature actually satisfies those empirical conditions remains completely mind-independent—preventing ghosts or witches (*Bad Company*) from popping into existence.',
    primarySourceDisproof:
      'Amie Thomasson, *Ontology Made Easy* (2015), Chs. 3–4 & Ch. 8 ("Bad Company").',
    quickDiagnosticTest:
      'Does stipulating the definition of "witch" make witches exist? No—application rules still require empirical satisfaction!',
    argueToExposeIt:
      'Explain the *use-mention distinction*: humans fix the rules for using the word "cup," not whether real ceramics occupy the kitchen table.',
  },
  {
    id: 'em-trap-union-sep',
    trapName: 'Grounding Unionism vs. Separatism Blur',
    subfield: 'Metametaphysics, Grounding & Ontological Deflationism',
    severity: 'Lethal',
    confusedPair: 'Unionism (grounding = form of metaphysical explanation) vs. Separatism (grounding backs explanation externally)',
    whySmartLearnersFallForIt:
      'Both treat grounding as "in virtue of" dependence.',
    exactDistinction:
      'Unionists (Fine, Raven) identify grounding directly with an epistemic-metaphysical *explaining relation* (analogous to explanation itself); Separatists (Schaffer, Audi) model grounding on *causation*: a worldly mind-independent determination relation that *backs* explanation without being explanation.',
    primarySourceDisproof:
      'Michael J. Raven, "Ground" (*Philosophy Compass*, 2015); Jonathan Schaffer (2012).',
    quickDiagnosticTest:
      'Ask: "Is grounding like *causation* (worldly backing) or like *causal explanation* (explanatory link)?" Separatism = causation; Unionism = explanation.',
    argueToExposeIt:
      'Note how Separatism cleanly preserves grounding’s analogy to real physical causation.',
  },
  {
    id: 'em-trap-bostrom-certain',
    trapName: 'Simulation Trilemma = "We Live in the Matrix" Trap',
    subfield: 'Digital Ontology, Simulation & Virtual Reality',
    severity: 'Classic',
    confusedPair: 'Bostrom’s three-horn disjunctive trilemma vs. Unconditional belief that we are simulated',
    whySmartLearnersFallForIt:
      'Pop tech media sensationalizes Bostrom’s 2003 paper as claiming "scientist proves we are simulated."',
    exactDistinction:
      'Bostrom proves ONLY that at least one of three propositions holds (`f_p ≈ 0` extinction before maturity, `f_I ≈ 0` posthuman disinterest, or `f_sim ≈ 1` simulated life); Bostrom himself explicitly assigns non-trivial probability to all three horns rather than asserting simulation unconditionally.',
    primarySourceDisproof:
      'Nick Bostrom, "Are You Living in a Computer Simulation?" (2003), Abstract & Conclusion ("I have not proved we are in a simulation").',
    quickDiagnosticTest:
      'If someone says "Bostrom thinks we’re simulated," ask: "What if `f_I ≈ 0` (posthumans prohibit running conscious ancestor suffering)?"',
    argueToExposeIt:
      'Highlight Bostrom’s explicit formula: if virtually no advanced societies choose to simulate ancestors, horn 3 collapses near zero.',
  },
  {
    id: 'em-trap-chalmers-nozick',
    trapName: 'Virtual Realism = Experience Machine Collapse',
    subfield: 'Digital Ontology, Simulation & Virtual Reality',
    severity: 'Classic',
    confusedPair: 'Chalmers’s shared active Virtual Realism vs. Nozick’s solitary pre-programmed Experience Machine',
    whySmartLearnersFallForIt:
      'Both involve plugging a conscious mind into synthetic virtual sensations.',
    exactDistinction:
      'Nozick’s Experience Machine isolates one brain inside pre-scripted deceptive illusions severing contact with other minds and real struggle; Chalmers’s *Reality+* worlds are *transparent* (no deception), *shared* multi-agent realities enabling genuine relationships, skill, failure, and real digital artifacts.',
    primarySourceDisproof:
      'David J. Chalmers, *Reality+* (2022), Ch. 17 ("Virtual Reality and Value").',
    quickDiagnosticTest:
      'Test two axes: Is the user *deceived* into thinking it’s non-digital, and are *other real people* co-acting inside it?',
    argueToExposeIt:
      'Compare playing chess with an actual friend in VR versus taking an amnesia pill inside a solo hallucination pod.',
  },
  {
    id: 'em-trap-longterm-ignore',
    trapName: 'Longtermism = "Ignore Present Suffering" Caricature',
    subfield: 'Longtermism, Existential Risk & Population Ethics',
    severity: 'Classic',
    confusedPair: 'Expected-value priority on trajectory/X-risk vs. Indifference or hostility toward living people',
    whySmartLearnersFallForIt:
      'Extreme thought experiments contrast trillions of future people against smaller near-term numbers.',
    exactDistinction:
      'Strong longtermists (Ord, MacAskill, Greaves) recognize that improving global health, poverty stability, peace, and institutional fairness today often *strengthens* long-run resilience—and reject harming living people today, focusing rather on marginal marginal-dollar/policy allocation toward neglected existential risks.',
    primarySourceDisproof:
      'William MacAskill, *What We Owe the Future* (2022), Ch. 1 & Ch. 10; Toby Ord, *The Precipice* (2020), Ch. 2.',
    quickDiagnosticTest:
      'Ask: "Does preventing engineered pandemics or nuclear war protect *both* current humans *and* future millennia?" Yes!',
    argueToExposeIt:
      'Distinguish *purely zero-sum trade-offs* in toy puzzles from real-world X-risk stabilization that protects living and unborn alike.',
  },
  {
    id: 'em-trap-clueless-types',
    trapName: 'Simple vs. Complex Cluelessness Collapse',
    subfield: 'Longtermism, Existential Risk & Population Ethics',
    severity: 'Lethal',
    confusedPair: 'Simple cluelessness (symmetrical missing odds) vs. Complex cluelessness (arbitrary probability weighting)',
    whySmartLearnersFallForIt:
      'Both names mean "we don’t know the distant consequences."',
    exactDistinction:
      'In *simple cluelessness*, symmetry considerations still justify treating unknown positive and negative ripples evenly (`50/50`); in *complex cluelessness* (Greaves 2016), chaotic non-linear ripples give no principled basis even to treat positive and negative long-run outcomes as symmetric, paralyzing naïve expected-value maximization unless focusing on directional X-risk levers.',
    primarySourceDisproof:
      'Hilary Greaves, "Cluelessness" (*Proceedings of the Aristotelian Society*, 2016).',
    quickDiagnosticTest:
      'Ask: "Does the problem lack *exact numbers* while staying symmetric, or lack *any rational reason* to balance positive vs. negative chaos?"',
    argueToExposeIt:
      'Explain why Greaves uses *imprecise credences* rather than neat 50/50 coin-flips in complex cluelessness cases.',
  },
  {
    id: 'em-trap-fanaticism-ev',
    trapName: 'Pascal’s Mugging = Normal High-Impact Risk Confusion',
    subfield: 'Longtermism, Existential Risk & Population Ethics',
    severity: 'Subtle',
    confusedPair: 'Unbounded astronomical-lottery fanaticism (`10⁻⁵⁰⁰ × ∞`) vs. Serious `1–15%` century X-risk governance',
    whySmartLearnersFallForIt:
      'Both rely on `Probability × Value` expected-value calculations.',
    exactDistinction:
      'Pascal’s Mugging exploits *unbounded* utility against infinitesimally tiny, epistemically ungrounded probabilities (`10⁻⁵⁰⁰`); existential risk prioritization (Ord’s ~1-in-6 anthropogenic risk) involves *substantial, empirically grounded* probabilities over decades, requiring no infinite utility math.',
    primarySourceDisproof:
      'Nick Bostrom, "Pascal’s Mugging" (*Analysis*, 2009); Toby Ord (2020), Ch. 6.',
    quickDiagnosticTest:
      'Check the probability magnitude: `~10%` empirically modeled AI/bio peril vs. `10⁻⁵⁰⁰` ungrounded cosmic blackmail.',
    argueToExposeIt:
      'Show that even capping utility strictly or applying Buchakian risk-weighting preserves strong urgency for a ~15% extinction peril while neutralizing Pascal’s Mugging.',
  },
  {
    id: 'em-trap-ramsey-terms',
    trapName: 'Ramsey `ρ` vs. `ηg` Conflation',
    subfield: 'Climate Justice, Discounting & Intergenerational Ethics',
    severity: 'Classic',
    confusedPair: 'Pure time preference (`ρ`) vs. Diminishing marginal utility of rising wealth (`ηg`)',
    whySmartLearnersFallForIt:
      'Economists quote one single combined social discount rate `r` (e.g., 1.4% Stern vs. 4.5% Nordhaus).',
    exactDistinction:
      'In `r = ρ + ηg`, `ηg` merely reflects that an extra dollar helps a desperately poor person today more than a vastly wealthier descendant; `ρ > 0` discounts future lives’ pain *solely because they live at a later calendar date*—which Broome, Stern, and Parfit condemn as morally arbitrary.',
    primarySourceDisproof:
      'John Broome, *Climate Matters* (2012), Ch. 8; Nicholas Stern, *Stern Review* (2007).',
    quickDiagnosticTest:
      'Suppose future climate collapse makes 2150 descendants *poorer* than us (`g < 0`): `ηg` turns negative (we owe *more* today!), whereas `ρ > 0` still cruelly discounts their suffering.',
    argueToExposeIt:
      'Run the poverty-reversal test (`g < 0`)—it immediately exposes `ρ` as pure calendar discrimination.',
  },
  {
    id: 'em-trap-ppp-atp',
    trapName: 'Polluter Pays = Ability to Pay Collapse',
    subfield: 'Climate Justice, Discounting & Intergenerational Ethics',
    severity: 'Subtle',
    confusedPair: 'Backward-looking Polluter Pays (PPP) vs. Forward-looking Ability to Pay (ATP) & Beneficiary Pays (BPP)',
    whySmartLearnersFallForIt:
      'Wealthy industrial nations happen to top *both* historical emissions and current wealth charts.',
    exactDistinction:
      'They diverge sharply on test cases: (1) an impoverished coal-dependent nation with huge historical emissions owes heavily under strict PPP but is shielded under ATP; (2) pre-1990 ignorant emitters escape fault-based PPP yet owe under BPP (inherited benefits) or ATP—driving Caney’s Hybrid model.',
    primarySourceDisproof:
      'Simon Caney, "Climate Change and the Duties of the Advantaged" (*CRISPP*, 2010).',
    quickDiagnosticTest:
      'Test a newly oil-rich clean-tech island (high ATP, low PPP) vs. a poor nation inheriting rusty industrial factories (higher historical PPP, low ATP).',
    argueToExposeIt:
      'Use Caney’s exact two objections to pure PPP—dead historical polluters and pre-1990 excusable ignorance—to prove ATP/BPP cannot be collapsed into PPP.',
  },
  {
    id: 'em-trap-cdr-srm',
    trapName: 'CDR vs. SRM Geoengineering Blur',
    subfield: 'Climate Justice, Discounting & Intergenerational Ethics',
    severity: 'Classic',
    confusedPair: 'Carbon Dioxide Removal (CDR—slow causal root removal) vs. Solar Radiation Management (SRM—fast symptom masking)',
    whySmartLearnersFallForIt:
      'Both are grouped loosely under "climate engineering / geoengineering."',
    exactDistinction:
      'CDR draws atmospheric CO₂ back down (reducing ocean acidification too, though slow/expensive); SRM injects stratospheric aerosols to reflect sunlight—leaving CO₂ and ocean acidification untouched while introducing abrupt **termination shock** if stopped and unilateral "global thermostat" conflict.',
    primarySourceDisproof:
      'Stephen M. Gardiner (2011), Ch. 10; Catriona McKinnon, "Sleepwalking into Lock-in?" (2019).',
    quickDiagnosticTest:
      'Ask: "Does it fix ocean acidification and stop termination shock?" CDR: Yes. SRM: No—it only masks planetary fever.',
    argueToExposeIt:
      'Highlight *termination shock*: stopping SRM aerosols suddenly unleashes decades of pent-up warming in a catastrophic burst.',
  },
  {
    id: 'em-trap-vigilance-echo',
    trapName: 'Epistemic Vigilance = Echo Chamber Trap',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    severity: 'Subtle',
    confusedPair: 'Healthy proportional epistemic vigilance vs. Pathological echo-chamber pre-discrediting',
    whySmartLearnersFallForIt:
      'Both refuse to take certain outside sources seriously.',
    exactDistinction:
      'Rational *epistemic vigilance* distrusts specific sources proportionately for track-record reasons and remains open to independent cross-verification; an *echo chamber* installs blanket pre-emptive discrediting of *all* outsiders, turning any external counter-evidence into self-sealing proof of conspiracy.',
    primarySourceDisproof:
      'C. Thi Nguyen, "Echo Chambers and Epistemic Bubbles" (*Episteme*, 2020), §3.',
    quickDiagnosticTest:
      'Ask: "Could *any* independent evidence from outside your preferred circle ever refute this belief?" If No → Echo Chamber.',
    argueToExposeIt:
      'Contrast checking a source against independent science journals (vigilance) with declaring "every independent journal is part of the plot" (echo chamber).',
  },
  {
    id: 'em-trap-value-capture-game',
    trapName: 'Nguyen Games vs. Value Capture Inversion',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    severity: 'Subtle',
    confusedPair: 'Voluntary playful agency in Games vs. Invasive institutional Value Capture',
    whySmartLearnersFallForIt:
      'Both involve clear arbitrary point-systems and simplified metric goals.',
    exactDistinction:
      'In *Games: Agency as Art*, temporary disposable goals let us joyfully sculpt artistic agency *knowing* points don’t matter once the match ends; *Value Capture* occurs when external simplified metrics (likes, citations, KPIs) hijack serious real-world domains and erase unquantifiable intrinsic values.',
    primarySourceDisproof:
      'C. Thi Nguyen, *Games: Agency as Art* (2020), Ch. 1 & Ch. 9 ("Gamification and Value Capture").',
    quickDiagnosticTest:
      'Do players drop the scoreboard cleanly when the whistle blows (Game), or reorganize academic/moral identity around chasing the score permanently (Value Capture)?',
    argueToExposeIt:
      'Point out Nguyen’s celebration of rock-climbing and chess—he isn’t anti-game; he opposes trapping real human life inside someone else’s metric cage.',
  },
  {
    id: 'em-trap-cappelen-subject',
    trapName: 'Conceptual Engineering = Changing the Subject Fallacy',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    severity: 'Lethal',
    confusedPair: 'Narrow lexical sense shift vs. Abandoning the shared coarse-grained topic (Strawson’s Challenge)',
    whySmartLearnersFallForIt:
      'If two speakers define "woman," "truth," or "planet" differently, formal logic makes them look like they talk past each other.',
    exactDistinction:
      'Cappelen (2018) and Plunkett & Sundell (2013) prove that shifting exact lexical extensions preserves broader *topic continuity* and frequently reflects substantive *metalinguistic negotiation* over which norm ought to govern the shared institution.',
    primarySourceDisproof:
      'Herman Cappelen, *Fixing Language* (2018), Ch. 9; Plunkett & Sundell (2013).',
    quickDiagnosticTest:
      'When judges expanded legal "marriage" beyond opposite-sex pairs, did they stop talking about the civil institution of marriage? Obviously not!',
    argueToExposeIt:
      'Use Strawson’s 1963 Carnap objection vs. Cappelen’s coarse-grained topic preservation—redefining "fish" away from whales kept marine biology on topic.',
  },
  {
    id: 'em-trap-trans-posthuman',
    trapName: 'Transhumanism = Critical Posthumanism Conflation',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    severity: 'Classic',
    confusedPair: 'Techno-enhancement Transhumanism (Bostrom/Kurzweil) vs. Anti-anthropocentric Critical Posthumanism (Braidotti/Haraway)',
    whySmartLearnersFallForIt:
      'Both prefixes sound futuristic and move "beyond ordinary humans."',
    exactDistinction:
      '**Transhumanism** extends Enlightenment humanism via radical tech (anti-aging, brain uploading, superintelligence) for enhanced *human* individuals; **Critical Posthumanism** (Braidotti, Haraway) *deconstructs* human exceptionalism and Enlightenment individualism downward into entangled ecological, microbial, and multispecies kinship (*sympoiesis*).',
    primarySourceDisproof:
      'Rosi Braidotti, *The Posthuman* (2013), Ch. 1–2; Donna Haraway, *Staying with the Trouble* (2016).',
    quickDiagnosticTest:
      'Does the view aim to upload *individuals* into silicon perfection (Transhumanism) or abolish human supremacy over soil and species (Critical Posthumanism)?',
    argueToExposeIt:
      'Remind learners: Haraway famously declared "I’d rather be a cyborg than a goddess," yet *explicitly rejects* techno-transhumanist immortality fantasies.',
  },
];
