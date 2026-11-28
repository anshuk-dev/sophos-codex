import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
} from '../../../types/philosophy.ts';
import { SF } from './concepts.ts';

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Pharmakon Ambivalence (Remedy Coupled with Atrophy)',
    subfield: SF.CLASSICAL,
    mechanics:
      'Cognitive and mnemonic tools reliably augment external retrieval or speed while simultaneously risking atrophy of unexercised internal human memory, attention, or judgment.',
    canonicalExamples: [
      'Plato’s Phaedrus critique of alphabetic writing (hypomnēsis vs. anamnēsis)',
      'GPS turn-by-turn navigation eroding mental neighborhood maps',
      'LLM auto-summarization bypassing dialectical reading struggle',
    ],
    recognitionCue:
      'Notice whenever an innovation’s advocates tout instant performance gains without auditing what underlying human skill stops practicing.',
    teachingHook:
      'Ask: "What gets stronger outside my head, and what quietly weakens inside my head?"',
    linkedConceptIds: ['tech-plato-pharmakon', 'tech-stiegler-epiphylogenesis', 'tech-vallor-virtues'],
  },
  {
    name: 'Subordination Inversion (Means Usurping Ends)',
    subfield: SF.CLASSICAL,
    mechanics:
      'Technical competence in producing means (technē) gradually displaces ethical-political deliberation over ends (phronēsis), redefining human goals around what technical metrics optimize cleanly.',
    canonicalExamples: [
      'Aristotle’s warning that craft skill does not decide eudaimonia',
      'Winner’s reverse adaptation of hospitals and cities to system efficiency',
      'Platform engagement KPIs replacing editorial journalistic judgment',
    ],
    recognitionCue:
      'Spot statements claiming "we have to build X because it is technically optimal/inevitable" with zero justification of X’s human end.',
    teachingHook:
      'Invoke Aristotle’s doctor symmetry: knowing *how* to cure or poison never settles *whether* to do either.',
    linkedConceptIds: ['tech-aristotle-techne', 'tech-winner-somnambulism', 'tech-bacon-dominion'],
  },
  {
    name: 'Anatomy-to-Artifact Reflexive Mirroring',
    subfield: SF.CLASSICAL,
    mechanics:
      'Early mechanical tools exteriorize human organs outward into material hardware, and those stabilized artifacts subsequently furnish conceptual metaphors for scientific understanding of body and mind.',
    canonicalExamples: [
      'Ernst Kapp’s hammer-fist and telegraph-nervous-system Organprojektion',
      'Clockwork metaphors dominating early modern physiology',
      'André Leroi-Gourhan’s hand-tool-cortex paleontological co-evolution',
    ],
    recognitionCue:
      'Watch how each era’s leading machine (clocks, steam engines, telegraphs, computers) abruptly becomes science’s dominant metaphor for the human brain.',
    teachingHook:
      'Ask students why the brain was a hydraulic pump in 1650, a telegraph switchboard in 1890, and a neural computer today.',
    linkedConceptIds: ['tech-kapp-projection', 'tech-leroi-gourhan', 'tech-ortega-superfluous'],
  },
  {
    name: 'Equipmental Withdrawal Until Breakdown',
    subfield: SF.SUBSTANTIVISM,
    mechanics:
      'Functional technologies disappear into transparent bodily or infrastructural background during smooth operation and announce their systemic dependencies only upon failure, lag, or absence.',
    canonicalExamples: [
      'Heidegger’s workshop hammer modes: conspicuousness, obtrusiveness, obstinacy',
      'Don Ihde’s transparent embodiment relations with eyeglasses',
      'Bowker & Star’s infrastructural inversion triggered by outages or errors',
    ],
    recognitionCue:
      'Whenever an artifact feels "invisible" or "natural," look for what disruption exposes its hidden material-social scaffolding.',
    teachingHook:
      'Ask: "When did you last consciously notice your city’s sewage pipes or DNS routing—probably only when they broke."',
    linkedConceptIds: ['tech-heidegger-zuhanden', 'tech-ihde-relations', 'tech-bowker-star-infra'],
  },
  {
    name: 'Monistic Bundling & Self-Augmentation',
    subfield: SF.SUBSTANTIVISM,
    mechanics:
      'Complex technological regimes fuse beneficial conveniences with coercive security/administrative systems into indivisible wholes whose unintended harms trigger calls for still more technology.',
    canonicalExamples: [
      'Ellul’s monism linking nuclear electricity to police states and waste bunkers',
      'Marcuse’s consumer abundance masking administrative control',
      'Algorithmic spam generating algorithmic spam-filters and biometric identity checks',
    ],
    recognitionCue:
      'Spot the promise: "We’ll fix the side-effects of yesterday’s automation simply by adding a smarter monitoring layer tomorrow."',
    teachingHook:
      'Test Ellul’s self-augmentation rule: count how many new compliance apps get invented solely to manage burnout caused by existing productivity apps.',
    linkedConceptIds: ['tech-ellul', 'tech-ellul-characteristics', 'tech-marcuse-rationality'],
  },
  {
    name: 'Asymmetric Precautionary Burden Under Planetary Scale',
    subfield: SF.SUBSTANTIVISM,
    mechanics:
      'When cumulative technical power produces non-local, irreversible threats outrunning scientific foresight, standard cost-benefit symmetry breaks down in favor of existential precaution.',
    canonicalExamples: [
      'Hans Jonas’s heuristics of fear against biosphere-threatening bets',
      'David Collingridge’s warning against irreversible high-lock-in megaprojects',
      'Long-horizon nuclear waste containment across millennia',
    ],
    recognitionCue:
      'Distinguish reversible trial-and-error bugs from one-shot planetary gambles where failure forecloses future correction.',
    teachingHook:
      'Ask: "Can humanity afford to discover a mistake *after* deployment, or do we only get one biosphere?"',
    linkedConceptIds: ['tech-jonas-responsibility', 'tech-collingridge-dilemma', 'tech-jevons-extractivism'],
  },
  {
    name: 'Interpretive Flexibility Hardening into Momentum',
    subfield: SF.POLITICS,
    mechanics:
      'Fluid early innovations sustain rival user meanings and rival blueprints until social closure, capital lock-in, and institutional standards freeze one contested trajectory as "inevitable."',
    canonicalExamples: [
      'SCOT’s high-wheeler vs. safety bicycle closure around pneumatic tires',
      'Thomas Hughes’s AC/DC battle solidifying into electric grid momentum',
      'QWERTY keyboard layout surviving beyond mechanical typebar jams',
    ],
    recognitionCue:
      'Look backward at the forgotten chaotic early decade of any standard product to shatter retrospective inevitability myths.',
    teachingHook:
      'Show students photos of 1880s three-wheeled and high-wheeled bicycles: "inevitable" designs almost always started as messy fights.',
    linkedConceptIds: ['tech-scot-flexibility', 'tech-hughes-momentum', 'tech-collingridge-dilemma'],
  },
  {
    name: 'Naturalized Technical Code vs. Subversive Re-Coding',
    subfield: SF.POLITICS,
    mechanics:
      'Dominant groups encode social privilege into engineering specs disguised as physics, while excluded communities exploit technical underdetermination to rewrite codes from below.',
    canonicalExamples: [
      'Disability activists forcing curb cuts and accessible transit design',
      'French Minitel users turning a state videotex terminal into interactive chat',
      'Open-source and community-mesh networks contesting telecom monopolies',
    ],
    recognitionCue:
      'Challenge any claim that "the software just has to work that way" by asking which social group benefits from that default.',
    teachingHook:
      'Explain Feenberg’s magic move: keep the physics, swap the social code.',
    linkedConceptIds: ['tech-feenberg', 'tech-feenberg-rationalization', 'tech-winner-politics'],
  },
  {
    name: 'Structural Exclusion Without Villainous Intent',
    subfield: SF.POLITICS,
    mechanics:
      'Infrastructures, clearance codes, and algorithmic baselines systematically exclude minorities or vulnerable populations without requiring deliberate conspiracy notes from individual designers.',
    canonicalExamples: [
      'Joerges vs. Winner re-reading Robert Moses’s parkway clearance standards',
      'Crash-test dummies modeled solely on average male anthropometry',
      'Automatic soap dispensers failing darker skin reflectance thresholds',
    ],
    recognitionCue:
      'Separate forensic biography ("was the engineer secretly hateful?") from structural impact ("who gets blocked at the bridge or sensor?").',
    teachingHook:
      'Say: "No villain memo is needed for an exclusionary default norm to function as physical gatekeeping."',
    linkedConceptIds: ['tech-joerges-controversy', 'tech-winner-politics', 'tech-rosenberger-hostile'],
  },
  {
    name: 'Amplification–Reduction Invariance',
    subfield: SF.POSTPHENOMENOLOGY,
    mechanics:
      'No perceptual or informational artifact offers pure lossless magnification; heightening target clarity, resolution, or metric visibility invariably suppresses surrounding context or sensory modalities.',
    canonicalExamples: [
      'Don Ihde’s telescope magnifying craters while shrinking peripheral starfield',
      'Infrared thermal cameras highlighting heat while erasing facial expression',
      'Clinical diagnostic dashboards amplifying lab scores while dulling bedside listening',
    ],
    recognitionCue:
      'Whenever someone calls a sensor or visualization "complete," ask what experiential dimension it had to mute to generate that crisp readout.',
    teachingHook:
      'Give students a paper tube to look across the room: zooming in immediately blinds them to the left and right.',
    linkedConceptIds: ['tech-ihde-relations', 'tech-ihde-multistability', 'tech-ihde-bodies'],
  },
  {
    name: 'Device Disburdenment Eroding Focal Engagement',
    subfield: SF.POSTPHENOMENOLOGY,
    mechanics:
      'Hiding intricate hardware behind effortless one-tap commodities frees human time from drudgery yet simultaneously thins bodily skill, seasonal patience, and shared social rituals.',
    canonicalExamples: [
      'Borgmann’s central thermostat vs. wood hearth and shared meal prep',
      'Streaming background playlists vs. amateur acoustic ensemble rehearsal',
      'Auto-generated holiday greetings vs. handwritten personal letters',
    ],
    recognitionCue:
      'Notice when convenience removes *meaningful effort* (playing piano) rather than merely *oppressive toil* (hauling water uphill).',
    teachingHook:
      'Distinguish freeing humans *from* drudgery vs. freeing humans *out of* skillful presence.',
    linkedConceptIds: ['tech-borgmann-device', 'tech-ortega-superfluous', 'tech-vallor-virtues'],
  },
  {
    name: 'Variational Hostility Across Multistable Bodies',
    subfield: SF.POSTPHENOMENOLOGY,
    mechanics:
      'Public objects appear benevolently ergonomic for privileged daytime uses while acting as physical exclusions toward marginalized bodies, ages, or disabilities.',
    canonicalExamples: [
      'Rosenberger’s divided park benches deterring unhoused sleepers',
      'Short crosswalk timer signals built around brisk able-bodied strides',
      'Sloped subway ledges blocking skaters and weary commuters alike',
    ],
    recognitionCue:
      'Test any urban fixture by asking how an exhausted elder, stroller parent, wheelchair rider, and unhoused sleeper experience it differently.',
    teachingHook:
      'Invite learners to photograph one "hostile object" on their walk home—once seen, it can never be unseen.',
    linkedConceptIds: ['tech-rosenberger-hostile', 'tech-ihde-multistability', 'tech-ihde-bodies'],
  },
  {
    name: 'Composite Moral Mediation vs. Outsourced Character',
    subfield: SF.POSTPHENOMENOLOGY,
    mechanics:
      'Technologies co-shape moral perception and behavior (Verbeek), creating a dual imperative: embed ethical guidance consciously into artifacts while preserving active human phronēsis (Vallor).',
    canonicalExamples: [
      'Verbeek’s prenatal ultrasound co-constituting fetus as moral patient',
      'Speed-warning road displays nudging driver empathy without robbing agency',
      'Frictionless social-platform conflict blockers risking moral deskilling',
    ],
    recognitionCue:
      'Balance Verbeek’s question ("what choices does this tool invite?") with Vallor’s question ("what habits does using this tool train?").',
    teachingHook:
      'Design shouldn’t babysit humans into passivity; wise mediation scaffolds sharper moral perception.',
    linkedConceptIds: ['tech-verbeek', 'tech-verbeek-extension', 'tech-vallor-virtues'],
  },
  {
    name: 'Concretization Synergy vs. Black-Box Alienation',
    subfield: SF.FRENCH_TECHNICS,
    mechanics:
      'Well-evolved artifacts achieve synergistic internal harmony with an associated milieu, yet consumerist packaging conceals technical genesis behind glossy sealed shells, deepening cultural alienation.',
    canonicalExamples: [
      'Simondon’s Guimbal river-cooled turbine vs. fragile hypertelic gadgets',
      'Glued smartphone casings blocking battery diagnosis and local repair',
      'Open-source modular hardware restoring user-conductor literacy',
    ],
    recognitionCue:
      'Notice the clash between internal engineering elegance and consumer-facing "sealed magic box" marketing.',
    teachingHook:
      'Compare a transparent mechanical clockwork you can oil and understand with a glued slab demanding full landfill replacement.',
    linkedConceptIds: ['tech-simondon', 'tech-simondon-hylomorphism', 'tech-simondon-individuation'],
  },
  {
    name: 'Tertiary Retention Hijacking Attention & Culture',
    subfield: SF.FRENCH_TECHNICS,
    mechanics:
      'Industrial synchronization of exteriorized memory media short-circuits slow reflective learning and diversity, generating proletarianization across craft, living culture, and plural cosmotechnics.',
    canonicalExamples: [
      'Stiegler’s TV/algorithmic attention capture syncing global desires',
      'Automated predictive models replacing scientific theoretical mastery',
      'Yuk Hui’s diagnosis of Western technical monoculture erasing local Qi-Dao craft',
    ],
    recognitionCue:
      'Track when algorithmic platforms monetize shared temporal attention faster than critical public literacy can form.',
    teachingHook:
      'Ask: "Who owns the external memory stream shaping what our children notice tomorrow?"',
    linkedConceptIds: ['tech-stiegler-epiphylogenesis', 'tech-stiegler-proletarianization', 'tech-hui-cosmotechnics'],
  },
  {
    name: 'Material Script Delegation & User Anti-Programs',
    subfield: SF.ANT_ONTOLOGY,
    mechanics:
      'Engineers translate behavioral laws into physical constraints ("scripts") expecting compliant users, provoking creative hacks and resistance ("anti-programs") whenever scripts clash with lived reality.',
    canonicalExamples: [
      'Latour’s heavy hotel key weights and concrete speed bumps',
      'Akrich’s sealed French solar lamps resisting African repair workflows',
      'Car drivers buckling seatbelts behind their backs to silence dashboard chimes',
    ],
    recognitionCue:
      'Wherever engineers bolt down an annoying restriction, look immediately for the duct tape, bricks, or bypass scripts users invent.',
    teachingHook:
      'The taped-down warehouse safety trigger is Akrich’s "anti-program" speaking louder than any user manual.',
    linkedConceptIds: ['tech-latour-delegation', 'tech-akrich-scripts', 'tech-vsd-friedman'],
  },
  {
    name: 'Physical Causality Meeting Normative Function (Dual Nature)',
    subfield: SF.ANT_ONTOLOGY,
    mechanics:
      'Artifacts straddle brute physical-chemical laws and intentional human use-plans, meaning functional identity and malfunction cannot be read off atoms without normative teleology.',
    canonicalExamples: [
      'Kroes & Meijers’s screwdriver vs. identical-atom steel paperweight',
      'Franssen’s defective brand-new toaster still bearing proper toasting function',
      'Houkes & Vermaas’s improvised butter-knife screwdriver use-plan',
    ],
    recognitionCue:
      'Watch for reductionist arguments trying to locate "brokenness" or "purpose" strictly in molecular geometry.',
    teachingHook:
      'Ask whether an uncontacted alien physicist scanning only molecules could tell a working watch from a dead watch without human use-plans.',
    linkedConceptIds: ['tech-delft-dual-nature', 'tech-malfunction-normativity', 'tech-houkes-use-plans'],
  },
  {
    name: 'Classification Torque & World-Enveloping Homogenization',
    subfield: SF.INFRASTRUCTURE,
    mechanics:
      'Automated digital infrastructures impose rigid bureaucratic grids and machine-legible spatial envelopes onto messy physical communities, punishing irregular outliers.',
    canonicalExamples: [
      'Bowker & Star’s medical/racial classification residual categories',
      'Floridi’s barcode-and-sensor enveloping of robotic kitchens and warehouses',
      'Biometric turnstiles failing weathered manual-labor fingerprints',
    ],
    recognitionCue:
      'Ask how much human messiness had to be fenced out, flattened, or miscategorized so the "smart" system could boast 99% accuracy.',
    teachingHook:
      'Smart machines rarely conquer wild chaos; humans tidy and label the room first ("enveloping").',
    linkedConceptIds: ['tech-bowker-star-infra', 'tech-floridi-infosphere', 'tech-winner-somnambulism'],
  },
  {
    name: 'Efficiency Rebound Masked as Immaterial Cloud Cleanliness',
    subfield: SF.INFRASTRUCTURE,
    mechanics:
      'Marginal efficiency breakthroughs lower per-unit cost and spark exponential demand growth (Jevons Paradox), expanding real mineral mining, water cooling, and e-waste masked by weightless digital imagery.',
    canonicalExamples: [
      'Jevons’s 1865 coal surge following Watt’s efficient steam engine',
      'LED outdoor lighting multiplying nocturnal light pollution',
      'Cheap token inference fueling ubiquitous data-center energy and lithium demand',
    ],
    recognitionCue:
      'Challenge claims that "faster/cheaper optimization shrinks environmental footprint" unless paired with binding extraction limits.',
    teachingHook:
      'Every wireless search still ends in copper mines, subsea trenches, cooling towers, and coal or nuclear turbines.',
    linkedConceptIds: ['tech-jevons-extractivism', 'tech-kranzberg-laws', 'tech-jonas-responsibility'],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'metaphysics',
    targetSuiteTitle: 'Metaphysics',
    bridgeConcept: 'Hylomorphism, Artifacts & Dual-Nature Ontology',
    structuralParallel:
      'Delft School dual-nature ontology, Aristotle’s physis vs. technē, and Simondon’s critique of hylomorphic form-matter imposition directly engage analytic metaphysics of material constitution and artifact kinds.',
    keyContrast:
      'Metaphysics often debates whether tables and statues exist beyond particles arranged table-wise; philosophy of technology focuses on normative malfunction and engineering use-plans.',
    teachingBridge:
      'Show how Baker’s constitution view and Aristotle’s wooden-bed argument connect pure ontology to daily tools.',
  },
  {
    targetSuiteId: 'ethics',
    targetSuiteTitle: 'Ethics & Metaethics',
    bridgeConcept: 'Phronēsis, Technomoral Virtue & Intergenerational Duty',
    structuralParallel:
      'Aristotelian virtue ethics underpins Vallor’s technomoral virtues, while Hans Jonas’s Imperative of Responsibility reformulates Kantian categorical duties for asymmetrical planetary futures.',
    keyContrast:
      'Classical ethics presupposes fixed human capacities and proximate neighbors; philosophy of technology asks how artifacts themselves alter moral character and planetary survival.',
    teachingBridge:
      'Use Jonas’s shift from proximate neighbor-love to unborn biosphere preservation to extend Kantian universalizability.',
  },
  {
    targetSuiteId: 'epistemology',
    targetSuiteTitle: 'Epistemology',
    bridgeConcept: 'Instrumental Realism, Extended Memory & Epistemic Prostheses',
    structuralParallel:
      'Plato’s Phaedrus hypomnēsis, Don Ihde’s instrumental realism, and Stiegler’s tertiary retention probe when external instruments extend genuine knowledge vs. produce ungrounded illusions of competence.',
    keyContrast:
      'Epistemology analyzes belief justification internally or reliably; philosophy of technology traces how physical telescopes, archives, and algorithms co-constitute what can even appear as evidence.',
    teachingBridge:
      'Compare epistemic virtue reliabilism with Plato’s demand that readers cross-examine written texts dialectically.',
  },
  {
    targetSuiteId: 'aesthetics',
    targetSuiteTitle: 'Aesthetics',
    bridgeConcept: 'Poiēsis, Focal Things & Technical Beauty',
    structuralParallel:
      'Heidegger traces modern Gestell back to shared Greek technē/poiēsis alongside artworks, Borgmann elevates musical/culinary focal things, and Simondon analyzes how concrete engines achieve aesthetic resonance with landscapes.',
    keyContrast:
      'Aesthetics traditionally privileges disinterested fine art contemplation; philosophy of technology reveals everyday technical objects and infrastructure carry lived aesthetic beauty or ugliness.',
    teachingBridge:
      'Discuss Simondon’s stunning claim that a viaduct spanning a valley achieves technoaesthetic beauty precisely when structure and milieu harmonize.',
  },
  {
    targetSuiteId: 'axiology',
    targetSuiteTitle: 'Axiology',
    bridgeConcept: 'Instrumental vs. Intrinsic Value & Commodification',
    structuralParallel:
      'Borgmann’s device-paradigm critique and Heidegger’s Gestell expose modernity’s collapse of intrinsic and focal values into fungible instrumental utility and disposable standing-reserve.',
    keyContrast:
      'Axiology maps formal value bearers and parity; philosophy of technology traces how physical commodities and measurement architectures train human desire toward pure instrumentalism.',
    teachingBridge:
      'Contrast G.E. Moore’s organic unities with Borgmann’s focal practices—where value resides in inseparable bodily-communal unity rather than detachable commodities.',
  },
  {
    targetSuiteId: 'western-philosophy',
    targetSuiteTitle: 'Western Philosophy',
    bridgeConcept: 'Baconian Science, Cartesian Mastery & Frankfurt Critique',
    structuralParallel:
      'Philosophy of technology tracks an unbroken Western arc from Aristotle’s Physics II and Plato’s Phaedrus through Bacon/Descartes’s mastery of nature to Marcuse and Heidegger.',
    keyContrast:
      'Survey histories often skip 19th–20th century engineering thinkers (Kapp, Dessauer, Simondon); tech philosophy places technical mediation at modernity’s philosophical core.',
    teachingBridge:
      'Re-read Descartes’s "masters and possessors of nature" directly beside Heidegger’s Gestell to reveal modernity’s hidden continuity.',
  },
  {
    targetSuiteId: 'philosophy-of-science',
    targetSuiteTitle: 'Philosophy of Science',
    bridgeConcept: 'Technoscience, SCOT & Instrumental Realism',
    structuralParallel:
      'Pinch & Bijker adapted Bloor’s Sociology of Scientific Knowledge (SSK) symmetry directly into SCOT, while Ihde and Latour dissolved sharp lines between pure theory and laboratory instrumentation.',
    keyContrast:
      'Classical philosophy of science centered on propositions and confirmation logic; technology studies foreground material black-boxing, funding momentum, and instrument-mediated phenomena.',
    teachingBridge:
      'Pair Thomas Kuhn’s scientific paradigms with Thomas Hughes’s sociotechnical momentum and reverse salients.',
  },
  {
    targetSuiteId: 'ai-ethics',
    targetSuiteTitle: 'AI Ethics & Alignment',
    bridgeConcept: 'Value-Sensitive Design, Moral Deskilling & Planetary Costs',
    structuralParallel:
      'Friedman’s Value-Sensitive Design, Collingridge’s control dilemma, Vallor’s moral deskilling, and Crawford’s material extractivism flow directly from philosophy of technology into AI governance.',
    keyContrast:
      'AI safety sometimes treats autonomous optimization purely mathematically; philosophy of technology anchors algorithms inside concrete labor, infrastructure, energy, and mediation habits.',
    teachingBridge:
      'Show how Collingridge’s dilemma explains both municipal highway lock-in and modern frontier-model deployment timing.',
  },
  {
    targetSuiteId: 'political-philosophy',
    targetSuiteTitle: 'Political Philosophy',
    bridgeConcept: 'Material Constitutionalism & Democratic Rationalization',
    structuralParallel:
      'Winner’s "artifacts as legislation," Mumford’s authoritarian megamachines, and Feenberg’s democratic rationalization demonstrate that roads, grids, and algorithms govern citizens as forcefully as statutory law.',
    keyContrast:
      'Political philosophy debates constitutions, voting, and taxes; philosophy of technology exposes unvoted material power operating via technical codes and hostile architecture.',
    teachingBridge:
      'Ask political-theory classes why Rawlsian justice rarely mentions zoning clearances, internet protocols, or algorithmic transit turnstiles.',
  },
  {
    targetSuiteId: 'emerging-philosophy',
    targetSuiteTitle: 'Emerging Fields',
    bridgeConcept: 'Infosphere, Cosmotechnics & Technodiversity',
    structuralParallel:
      'Luciano Floridi’s infosphere/onlife and Yuk Hui’s cosmotechnics anchor emerging debates over digital ontology, planetary extractivism, and non-Western recursive computational futures.',
    keyContrast:
      'Emerging philosophy explores speculative virtual realities and X-risk; French/postphenomenological tech philosophy anchors digital ontology inside concrete human bodies and cultural craft histories.',
    teachingBridge:
      'Connect Floridi’s Fourth Revolution directly to Simondon’s technical ensembles and Yuk Hui’s recursive cosmotechnics.',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'tech-dist-techne-phronesis',
    trapName: 'Technē as Applied Science or Moral Wisdom',
    subfield: SF.CLASSICAL,
    severity: 'Classic',
    confusedPair: 'Aristotle’s Technē vs. Epistēmē & Phronēsis',
    whySmartLearnersFallForIt:
      'Modern English calls engineering "applied science" and admires master craftspeople as "wise."',
    exactDistinction:
      'In Nicomachean Ethics VI, epistēmē grasps unchanging necessary truths, technē is reasoned skill making contingent external products (capable of intentional error), and phronēsis deliberates well about human flourishing in action itself.',
    primarySourceDisproof:
      'Aristotle NE VI.4–5 (1140a–1140b): a physician who intentionally harms retains medical technē, whereas voluntary vice destroys phronēsis.',
    quickDiagnosticTest:
      'Can someone intentionally produce a bad result without losing the skill? Yes = technē; No = phronēsis.',
    argueToExposeIt:
      'Ask: "If a brilliant coder builds malware flawlessly, did they lose coding skill—or moral wisdom?"',
  },
  {
    id: 'tech-dist-plato-luddite',
    trapName: 'Plato’s Thamus as Total Condemnation of Text',
    subfield: SF.CLASSICAL,
    severity: 'Subtle',
    confusedPair: 'Critique of Unreflective Writing (Hypomnēsis) vs. Rejection of All External Aids',
    whySmartLearnersFallForIt:
      'King Thamus sounds harsh telling Theuth he invented forgetfulness rather than memory.',
    exactDistinction:
      'Plato warns against mistaking dead written marks for dialectical understanding, yet concedes writing remains useful as an external reminder for those who already understand—and writes dialogues himself.',
    primarySourceDisproof:
      'Phaedrus 276d–278b contrasts dead writing with "living speech written in the soul," framing written philosophy as playful mnemonic gardens.',
    quickDiagnosticTest:
      'Notice Plato’s own medium: why would a philosopher write brilliant prose dialogues if writing were strictly worthless?',
    argueToExposeIt:
      'Distinguish pharmakon’s secondary reminder role for experts from replacing first-order active questioning for novices.',
  },
  {
    id: 'tech-dist-kapp-simondon',
    trapName: 'Kapp Organ Projection vs. Simondon Concretization',
    subfield: SF.CLASSICAL,
    severity: 'Subtle',
    confusedPair: 'Anatomical Mirroring (Kapp) vs. Synergistic Technical Evolution (Simondon)',
    whySmartLearnersFallForIt:
      'Both thinkers reject viewing tools as arbitrary lifeless junk divorced from human life.',
    exactDistinction:
      'Kapp explains artifacts as unconscious outward projections of biological organs (hammer = fist); Simondon rejects biological mimicry, explaining advanced machines through autonomous internal physical-energetic concretization.',
    primarySourceDisproof:
      'Simondon MEOT (1958) shows radio tubes and Guimbal turbines evolve via physical impedance and cooling physics, bearing zero anatomical resemblance to human organs.',
    quickDiagnosticTest:
      'Ask which anatomical organ a triode vacuum tube or transformer self-attention matrix resembles—none!',
    argueToExposeIt:
      'Acknowledge Kapp fits hand tools nicely, then drop a jet engine or semiconductor diode to show non-anatomical concretization.',
  },
  {
    id: 'tech-dist-zuhanden-vorhanden',
    trapName: 'Zuhandenheit as Unconscious Reflex vs. Practical World-Comprehension',
    subfield: SF.SUBSTANTIVISM,
    severity: 'Subtle',
    confusedPair: 'Ready-to-Hand Coping vs. Mindless Mechanical Behavior',
    whySmartLearnersFallForIt:
      'Heidegger says the carpenter stops staring consciously at the hammer while hammering.',
    exactDistinction:
      'Ready-to-hand use is NOT blind reflex; it is guided by circumspection (Umsicht)—intelligent, norm-sensitive tacit awareness of the entire workshop task that outstrips detached theoretical staring (Vorhandenheit).',
    primarySourceDisproof:
      'Being and Time §15 explicitly insists practical handiness has its own kind of sight (Umsicht), prior and foundational to objective science.',
    quickDiagnosticTest:
      'Does a concert violinist or skilled carpenter lose intelligence when they stop staring at their fingers? No—their skilled sight deepens.',
    argueToExposeIt:
      'Point out Heidegger places Umsicht *ahead* of detached theoretical observation, never beneath it.',
  },
  {
    id: 'tech-dist-gelassenheit-luddite',
    trapName: 'Gelassenheit as Neo-Luddite Rejection',
    subfield: SF.SUBSTANTIVISM,
    severity: 'Classic',
    confusedPair: 'Heideggerian Releasement vs. Smashing Modern Devices',
    whySmartLearnersFallForIt:
      'Heidegger’s nostalgic tone about wooden bridges and peasant huts invites anti-tech caricatures.',
    exactDistinction:
      'Heidegger explicitly defines Gelassenheit as a simultaneous "Yes" (using technical objects as needed) and "No" (refusing to let them capture our deepest sense of reality).',
    primarySourceDisproof:
      'Discourse on Thinking (1959): "We let technical devices enter our daily life, and at the same time leave them outside... I would call this comportment releasement toward things."',
    quickDiagnosticTest:
      'Check whether the answer option forbids using modern tools outright—if so, it contradicts Gelassenheit.',
    argueToExposeIt:
      'Quote Heidegger’s exact twin formula: "Yes and no" to technical devices, never "throw away your stove."',
  },
  {
    id: 'tech-dist-mumford-hardware',
    trapName: 'Mumford’s Megamachine as Iron Steam Engines Only',
    subfield: SF.SUBSTANTIVISM,
    severity: 'Classic',
    confusedPair: 'Social Megamachine Organization vs. Metal Factory Hardware',
    whySmartLearnersFallForIt:
      '"Machine" evokes gears, pistons, and smokestacks.',
    exactDistinction:
      'Lewis Mumford proves the earliest Megamachines were Bronze Age Egyptian and Mesopotamian pyramidal states organizing disciplined human laborers via bureaucratic measurement millennia before metal automation.',
    primarySourceDisproof:
      'The Myth of the Machine, Vol. 1 (1967): pyramid construction operated as an invisible human-part megamachine under divine kingship.',
    quickDiagnosticTest:
      'Can a purely human bureaucracy with clipboards and stopwatches constitute a Mumfordian megamachine? Yes!',
    argueToExposeIt:
      'Point to the mechanical clock (14th c.) and Bronze Age labor hierarchies predating industrial factories.',
  },
  {
    id: 'tech-dist-marcuse-ellul',
    trapName: 'Conflating Marcuse with Ellulian Fatalism',
    subfield: SF.SUBSTANTIVISM,
    severity: 'Lethal',
    confusedPair: 'Marcuse’s Historical Technological Rationality vs. Ellul’s Autonomous Technique',
    whySmartLearnersFallForIt:
      'Both write dark 1954/1964 critiques showing totalizing efficiency absorbing opposition.',
    exactDistinction:
      'Ellul treats Technique as an autonomous near-irreversible sociological force; Marcuse treats capitalist technological rationality as historically contingent and explicitly reconstructible under liberated aesthetic-socialist values.',
    primarySourceDisproof:
      'One-Dimensional Man (1964) Part III calls for a new science and technology oriented to "the pacification of existence," inspiring Feenberg.',
    quickDiagnosticTest:
      'Does the thinker leave room for transforming industrial design politically? Marcuse = Yes; Ellul = Deeply skeptical.',
    argueToExposeIt:
      'Trace Marcuse -> Feenberg directly: Feenberg was literally Marcuse’s doctoral student!',
  },
  {
    id: 'tech-dist-jonas-ludditism',
    trapName: 'Jonas’s Heuristics of Fear as Blanket Innovation Ban',
    subfield: SF.SUBSTANTIVISM,
    severity: 'Subtle',
    confusedPair: 'Existential Precautionary Priority vs. Cowardly Paralysis',
    whySmartLearnersFallForIt:
      'The word "fear" sounds irrational compared to balanced rational utility calculation.',
    exactDistinction:
      'Jonas targets specifically irreversible planetary or biological survival risks where human foresight lags far behind power—leaving reversible localized experiments completely permissible.',
    primarySourceDisproof:
      'The Imperative of Responsibility (1979): humanity has a duty to exist first before optimizing future luxury, banning high-stakes existential bets.',
    quickDiagnosticTest:
      'Ask: Is the stake an irreversible threat to human/biosphere permanence or a minor reversible cost?',
    argueToExposeIt:
      'Contrast medical drug trials (localized, reversible) with atmospheric geoengineering or autonomous nuclear launch systems.',
  },
  {
    id: 'tech-dist-scot-relativism',
    trapName: 'SCOT Flexibility as Anything-Goes Physical Relativism',
    subfield: SF.POLITICS,
    severity: 'Subtle',
    confusedPair: 'Social Interpretive Flexibility vs. Denial of Material Constraints',
    whySmartLearnersFallForIt:
      'Saying "social groups define whether a bike works" sounds like physics doesn’t matter.',
    exactDistinction:
      'SCOT argues *social interpretations* underdetermine which viable technical design achieves closure—never denying physical gravity, rubber elasticity, or tensile strength constrain possibilities.',
    primarySourceDisproof:
      'Pinch & Bijker (1984) analyze real engineering trade-offs (vibration, speed, center of gravity) mediating competing social group criteria.',
    quickDiagnosticTest:
      'Check if an option says "social groups can make a paper bicycle hold an elephant"—that’s absurd caricature, not SCOT.',
    argueToExposeIt:
      'Show SCOT studies competing *physically workable* equilibria (fast high-wheeler vs. stable safety bicycle).',
  },
  {
    id: 'tech-dist-moses-debunked',
    trapName: 'Joerges Refutes All Artifact Politics',
    subfield: SF.POLITICS,
    severity: 'Lethal',
    confusedPair: 'Empirical Revision of Moses’s Motives vs. Falsification of Winner’s Structural Thesis',
    whySmartLearnersFallForIt:
      'Once students learn Joerges challenged Robert Moses’s parkway clearance story, they assume Winner’s whole paper collapsed.',
    exactDistinction:
      'Joerges only challenged historical intent behind Long Island bridges; Winner’s mechanized tomato harvester and nuclear-governance thesis—plus structural exclusionary outcomes independent of intent—remain intact.',
    primarySourceDisproof:
      'Woolgar & Cooper (1999) and Feenberg emphasize structural socio-technical exclusion survives regardless of Moses’s personal memos.',
    quickDiagnosticTest:
      'Does a low doorway require racist notes to block a bus or tall rider? No—material geometry excludes structurally.',
    argueToExposeIt:
      'Ask: "If Joerges questioned Moses’s diary, did he refute the California tomato harvester or inherently political plutonium infrastructure?"',
  },
  {
    id: 'tech-dist-hughes-determinism',
    trapName: 'Technological Momentum as Soft Determinism',
    subfield: SF.POLITICS,
    severity: 'Subtle',
    confusedPair: 'Path-Dependent Sociotechnical Momentum vs. Metaphysical Determinism',
    whySmartLearnersFallForIt:
      'Hughes says mature electric grids exert coercive inertia over society.',
    exactDistinction:
      'Technological momentum is built from accumulated human capital, legal charters, skills, and physical networks—not mysterious autonomous laws outside society—so political crises can still redirect it.',
    primarySourceDisproof:
      'Hughes (1994) explicitly defines momentum as a time-dependent synthesis mediating SCOT constructivism and determinism.',
    quickDiagnosticTest:
      'Compare early plastic youth (high social control) vs. capital-heavy maturity (high inertia)—momentum evolves over time.',
    argueToExposeIt:
      'Note that momentum explains *both* why young tech is easily shaped and why old grids resist reform.',
  },
  {
    id: 'tech-dist-feenberg-habermas',
    trapName: 'Conflating Feenberg with Habermas on System Colonization',
    subfield: SF.POLITICS,
    severity: 'Lethal',
    confusedPair: 'Habermas’s Neutral-Unreformable Systems vs. Feenberg’s Democratic Technical Codes',
    whySmartLearnersFallForIt:
      'Both belong to Critical Theory fighting technocratic colonization of the lifeworld.',
    exactDistinction:
      'Habermas largely concedes technical/systemic efficiency follows invariant instrumental rules and can only be *fenced off* by lifeworld law; Feenberg insists technical designs themselves can be *internally redesigned* via democratic codes.',
    primarySourceDisproof:
      'Feenberg, Questioning Technology (1999), Ch. 7 explicitly critiques Habermas’s essentialist surrender of internal engineering design.',
    quickDiagnosticTest:
      'Fence technology out from lifeworld (Habermas) vs. democratically rewrite the machine’s internal code (Feenberg).',
    argueToExposeIt:
      'Ask whether the theorist enters the engineering lab to redesign interfaces (Feenberg) or merely builds legal walls outside it (Habermas).',
  },
  {
    id: 'tech-dist-ihde-alterity-background',
    trapName: 'Alterity vs. Background Relations',
    subfield: SF.POSTPHENOMENOLOGY,
    severity: 'Classic',
    confusedPair: 'Ihde’s `I -> tech (- world)` (Alterity) vs. Ambient Background Context',
    whySmartLearnersFallForIt:
      'Both involve systems outside direct `I - tech -> world` perceptual transparency.',
    exactDistinction:
      'In alterity relations (chess bots, ATMs, interactive pets), the device stands squarely in focal attention as a quasi-other we engage *with*; in background relations (central HVAC, traffic grids), tools recede out of focal attention while shaping ambient conditions.',
    primarySourceDisproof:
      'Don Ihde, Technology and the Lifeworld (1990), Ch. 5: spinning tops and chatbots command focus (alterity); automatic refrigerators hum unnoticed (background).',
    quickDiagnosticTest:
      'Are you directly conversing/competing with the machine (Alterity), or ignoring its hum while living inside the room it warms (Background)?',
    argueToExposeIt:
      'Compare chatting with an automated phone menu (alterity) against automated server fans cooling the call center (background).',
  },
  {
    id: 'tech-dist-verbeek-blame',
    trapName: 'Verbeek’s Moral Agency as Legal Guilt for Gadgets',
    subfield: SF.POSTPHENOMENOLOGY,
    severity: 'Subtle',
    confusedPair: 'Composite Moral Mediation vs. Holding Hardware Criminally Accountable',
    whySmartLearnersFallForIt:
      'Saying "artifacts share moral agency" sounds like putting a speed bump on trial.',
    exactDistinction:
      'Verbeek insists artifacts lack intentional free will and moral culpability; "moral mediation" means objects co-constitute human moral choices, which *amplifies* human designers’ responsibility.',
    primarySourceDisproof:
      'Moralizing Technology (2011) explicitly denies artifacts possess autonomous moral responsibility while defending composite hybrid agency.',
    quickDiagnosticTest:
      'Does blaming technology reduce designer accountability? Opposite: Verbeek uses mediation to demand moral-by-design responsibility.',
    argueToExposeIt:
      'Clarify: speed bumps exercise material moral mediation without deserving blame or prison.',
  },
  {
    id: 'tech-dist-simondon-abstract',
    trapName: 'Concretization as Physical Complexity or Gadget Size',
    subfield: SF.FRENCH_TECHNICS,
    severity: 'Subtle',
    confusedPair: 'Simondonian Concretization vs. Bolting More Features Onto Hardware',
    whySmartLearnersFallForIt:
      'Ordinary language links "concrete" with heavy physical bulk or feature density.',
    exactDistinction:
      'An "abstract" machine piles separate, redundant, externally bolted parts (separate fan, separate frame, separate casing); a "concrete" machine simplifies through internal multi-functional synergy (cylinder fins cooling AND bracing simultaneously).',
    primarySourceDisproof:
      'Simondon MEOT (1958), Ch. 1: concretization reduces internal structural conflict via convergent multi-functionality, often looking *simpler* cleanly.',
    quickDiagnosticTest:
      'Ask: Does each part do one isolated job fighting neighbors (abstract), or do components solve two problems together (concrete)?',
    argueToExposeIt:
      'Point out an over-engineered Swiss Army knife stuffed with clunky add-ons is *abstract* hypertely, not Simondonian concretization.',
  },
  {
    id: 'tech-dist-stiegler-husserl',
    trapName: 'Stieglerian Tertiary Retention vs. Husserlian Secondary Retention',
    subfield: SF.FRENCH_TECHNICS,
    severity: 'Lethal',
    confusedPair: 'External Material Memory (Tertiary) vs. Inner Psychological Recall (Secondary)',
    whySmartLearnersFallForIt:
      'Both operate "after" immediate present perception (primary retention).',
    exactDistinction:
      'For Husserl, secondary retention is internal imaginative recollection inside the mind; Stiegler introduces *tertiary retention* as material external memory (books, recordings, hard drives) that pre-selects what consciousness even notices in primary perception.',
    primarySourceDisproof:
      'Stiegler, Technics and Time, 3 (2001): watching a recorded melody twice changes primary listening because physical recording (tertiary) makes repetition exact.',
    quickDiagnosticTest:
      'Does it sit inside living human memory (secondary) or recorded onto inorganic stone/film/silicon (tertiary)?',
    argueToExposeIt:
      'Use Stiegler’s cinema test: you can’t replay an identical internal daydream twice, yet you can replay an MP3 identically—proving tertiary memory transforms perception.',
  },
  {
    id: 'tech-dist-hui-traditionalism',
    trapName: 'Yuk Hui’s Cosmotechnics as Anti-Modern Nationalism',
    subfield: SF.FRENCH_TECHNICS,
    severity: 'Lethal',
    confusedPair: 'Plural Technodiversity vs. Nostalgic Isolationism',
    whySmartLearnersFallForIt:
      'Reading "Technology in China" alongside Daoism sounds like rejecting modern computing for bamboo crafts.',
    exactDistinction:
      'Yuk Hui explicitly rejects reactionary nationalist retreats into ancient craft; cosmotechnics demands appropriating modern AI, cybernetics, and recursion to invent plural non-Western technological futures.',
    primarySourceDisproof:
      'The Question Concerning Technology in China (2016) & Recursivity and Contingency (2019) engage Wiener, Simondon, and Turing directly to re-imagine future computation.',
    quickDiagnosticTest:
      'Does the view reject digital technology (reactionary) or pluralize future digital architectures (cosmotechnics)?',
    argueToExposeIt:
      'Compare biodiversity vs. monoculture: Hui wants multiple future ecosystems of AI and engineering, not zero electricity.',
  },
  {
    id: 'tech-dist-latour-humanism',
    trapName: 'Latourian Symmetry as Attribution of Conscious Intent to Rocks',
    subfield: SF.ANT_ONTOLOGY,
    severity: 'Classic',
    confusedPair: 'Methodological Actant Symmetry vs. Panpsychist Belief in Conscious Speed Bumps',
    whySmartLearnersFallForIt:
      'Latour playfully writes that door-closers "go on strike" or speed bumps "speak morality."',
    exactDistinction:
      'ANT’s generalized symmetry is an analytical rule refusing a priori splits between social and natural explanations when mapping networks—not claiming asphalt bumps possess inner subjective consciousness.',
    primarySourceDisproof:
      'Latour (1992) defines "actant" semiotic-operationally as any entity modifying a state of affairs by making a difference, without attributing human consciousness.',
    quickDiagnosticTest:
      'Does "actant" mean "conscious moral person" in ANT? Never—it means any network mediator making a causal-associative difference.',
    argueToExposeIt:
      'Remind students that Latour adopts "actant" from Greimasian semiotics, not medieval animism.',
  },
  {
    id: 'tech-dist-delft-proper-causal',
    trapName: 'Proper Function Reduced to Current Causal Disposition',
    subfield: SF.ANT_ONTOLOGY,
    severity: 'Lethal',
    confusedPair: 'Normative Proper Function vs. Whatever Physical Effect an Object Currently Has',
    whySmartLearnersFallForIt:
      'In working devices, what an artifact does matches its design purpose.',
    exactDistinction:
      'A defective brand-new pacemaker that never once fires still *has* the proper function of pacing hearts—while a working car engine’s waste heat is a causal side-effect, NOT its proper function.',
    primarySourceDisproof:
      'Franssen (2006) & Preston (2013): malfunction and accidental side-effects break every pure ahistorical causal-disposition account of function.',
    quickDiagnosticTest:
      'Apply two tests: (1) Can a broken prototype fail its function? (2) Can a working engine emit noise without "noising" being its function?',
    argueToExposeIt:
      'Contrast heartbeats (proper function of heart) vs. heartbeat sounds (causal side-effect doctors listen to)—same split holds for engines and clocks.',
  },
  {
    id: 'tech-dist-bowker-anti-standards',
    trapName: 'Infrastructural Inversion as Abolishing All Categories',
    subfield: SF.INFRASTRUCTURE,
    severity: 'Subtle',
    confusedPair: 'Exposing Hidden Classification Politics vs. Rejecting Medical/Legal Standards Altogether',
    whySmartLearnersFallForIt:
      'Seeing "torque" and harm inflicted by rigid taxonomies makes categories look intrinsically oppressive.',
    exactDistinction:
      'Bowker & Star show global medicine, air safety, and civic rights *depend* on interoperable classifications—urging accountable, revisable "boundary infrastructures" rather than standard-less chaos.',
    primarySourceDisproof:
      'Sorting Things Out (1999) Ch. 9–10 calls for visible, participative, pluralist standards rather than abolishing classification.',
    quickDiagnosticTest:
      'Does infrastructural inversion try to destroy hospital codes or make their biases visible and contestable?',
    argueToExposeIt:
      'Ask: "Can an emergency room share allergy alerts across cities without standardized medical codes?" No—so invert and reform them.',
  },
  {
    id: 'tech-dist-jevons-linear-green',
    trapName: 'Linear Green-Efficiency Fallacy (Ignoring Jevons Rebound)',
    subfield: SF.INFRASTRUCTURE,
    severity: 'Classic',
    confusedPair: 'Unit Efficiency Improvement vs. Net Aggregate Resource Reduction',
    whySmartLearnersFallForIt:
      'Intuitively, if an AI chip uses 30% less watts per computation, total grid power should drop 30%.',
    exactDistinction:
      'Jevons Paradox demonstrates that lower unit energy cost makes previously uneconomic uses profitable, frequently driving aggregate total energy and extraction UP unless bounded by consumption/emission caps.',
    primarySourceDisproof:
      'Jevons, The Coal Question (1865): Watt’s vastly more efficient steam engine accelerated rather than slowed Britain’s coal exhaustion.',
    quickDiagnosticTest:
      'Check if an argument equates "lower watts per task" directly with "lower total grid load" without testing demand elasticity.',
    argueToExposeIt:
      'Cite faster airplanes, cheaper cloud storage, and LED lighting: every efficiency triumph sparked an explosion in volume.',
  },
];
