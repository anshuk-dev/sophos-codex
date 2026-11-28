import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
  TeachingScript,
} from '../../../types/philosophy';

export const addedChains: ConceptualChain[] = [
  {
    id: 'em-chain-xphi-methodology',
    title: 'From Demographic Variation & Positive Cognitive Mapping to PhD Framing Tests',
    subfield: 'Experimental Philosophy & Empirical Methodology',
    arcSummary:
      'Traces how X-Phi evolved from cross-cultural debunking of Gettier/Gödel intuitions through Knobe’s evaluative cognition model and Cappelen’s intuition-skepticism to empirical tests on trained philosophers.',
    synthesisTakeaway:
      'Modern metaphilosophy no longer accepts either naive armchair infallibility or crude polling; it tests *which* conceptual mechanisms and expert disciplines resist cognitive bias.',
    linkedConceptIds: [
      'em-xphi-cross-cultural',
      'em-xphi-knobe',
      'em-xphi-framing-freewill',
      'em-xphi-expertise-bias',
      'em-xphi-knobe-2010',
      'em-xphi-cappelen',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Cross-Cultural Challenge',
        thinkerOrText: 'Weinberg, Nichols & Stich (2001); Machery et al. (2004)',
        claim: 'Epistemic and causal-reference intuitions diverge systematically across Western and East Asian student samples.',
        transitionWhy: 'Prompts defenders to ask whether folk biases reflect superficial non-moral wording or deep evaluative mechanisms.',
      },
      {
        stepNumber: 2,
        label: 'Moral Valence & Affective Framing',
        thinkerOrText: 'Knobe (2003); Nichols & Knobe (2007)',
        claim: 'Moral side-effect valence drives intentionality verdicts, while concrete villain vignettes flip abstract incompatibilists into compatibilists.',
        transitionWhy: 'Expands X-Phi into positive cognitive science while triggering methodological pushback from analytic traditionalists.',
      },
      {
        stepNumber: 3,
        label: 'The Expertise & No-Intuition Defenses',
        thinkerOrText: 'Williamson (2007); Sosa (2007); Cappelen (2012)',
        claim: 'Trained philosophers deploy disciplined counterfactual skill rather than naive folk hunches—or never relied on mystical "intuitions" at all.',
        transitionWhy: 'Challenges experimentalists to test professional philosophers directly rather than undergraduates.',
      },
      {
        stepNumber: 4,
        label: 'Testing Trained PhDs',
        thinkerOrText: 'Schwitzgebel & Cushman (2012, 2015)',
        claim: 'Professional ethicists still fall prey to trolley presentation-order and wording biases—and use philosophical training for post-hoc rationalization.',
        transitionWhy: 'Shifts focus toward understanding how moral evaluation penetrates human explanatory concepts structurally.',
      },
      {
        stepNumber: 5,
        label: 'Person as Scientist & Moralist',
        thinkerOrText: 'Joshua Knobe (2010)',
        claim: 'Evaluative baselines sit constitutively inside folk concepts of causation, intention, and knowledge rather than acting solely as external interference.',
        transitionWhy: 'Integrates empirical cognitive psychology permanently into contemporary philosophical methodology.',
      },
    ],
  },
  {
    id: 'em-chain-floridi-infosphere',
    title: 'From Shannon Bits & GDI to Informational Structural Realism & AMA Governance',
    subfield: 'Philosophy of Information, Infosphere & Digital Ethics',
    arcSummary:
      'Maps how Luciano Floridi built a unified philosophy from semantic veridicality and Levels of Abstraction through Fourth Revolution anthropology to non-anthropocentric Information Ethics.',
    synthesisTakeaway:
      'Replacing anthropocentric mind-matter dualism with LoA-indexed informational structures unlocks rigorous accounts of truth, privacy, knowledge, and AI accountability.',
    linkedConceptIds: [
      'em-info-shannon-dretske',
      'em-floridi-pi',
      'em-info-fourth-revolution',
      'em-info-privacy-entropy',
      'em-info-ama-sanders',
      'em-info-epistemology-jtb',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Syntax vs. Semantic Veridicality',
        thinkerOrText: 'Shannon (1948) → Dretske (1981) → Floridi (2011)',
        claim: 'Unlike Shannon’s truth-blind bit transmission, semantic information requires well-formed, meaningful, and *true* data.',
        transitionWhy: 'Requires specifying how observers extract structured data from an external system without naive direct realism.',
      },
      {
        stepNumber: 2,
        label: 'Levels of Abstraction & ISR',
        thinkerOrText: 'Luciano Floridi, The Philosophy of Information (2011)',
        claim: 'Every model operates via a typed LoA interface, grounding Informational Structural Realism between Platonism and relativism.',
        transitionWhy: 'Provides the ontological lens to analyze digital environments and AI systems coherently.',
      },
      {
        stepNumber: 3,
        label: 'Fourth Revolution & Onlife Inforgs',
        thinkerOrText: 'Luciano Floridi, The Fourth Revolution (2014)',
        claim: 'Turing’s revolution transforms humans into interconnected inforgs co-inhabiting an onlife Infosphere with smart artifacts.',
        transitionWhy: 'Forces re-evaluating what privacy and moral harm mean when human identity itself becomes informational.',
      },
      {
        stepNumber: 4,
        label: 'Ontological Privacy & Entropy Evil',
        thinkerOrText: 'Luciano Floridi, The Ethics of Information (2013)',
        claim: 'Privacy safeguards constitutive informational integrity ("ontological friction"), while ethical harm equals destructive informational entropy.',
        transitionWhy: 'Raises the institutional question: how do we hold artificial entities accountable inside this Infosphere?',
      },
      {
        stepNumber: 5,
        label: 'Accountable Artificial Moral Agents',
        thinkerOrText: 'Floridi & Sanders (2004); Floridi (2011)',
        claim: 'Interactive, autonomous, adaptive AI qualifies as morally *accountable* at an institutional LoA without conscious responsibility—mirroring accounted informational knowledge.',
        transitionWhy: 'Bridges formal epistemology directly to practical digital and AI governance.',
      },
    ],
  },
  {
    id: 'em-chain-meta-heavyweight-easy',
    title: 'Grounding, Siderian Structure, Easy Ontology & Meta-Grounding',
    subfield: 'Metametaphysics, Grounding & Ontological Deflationism',
    arcSummary:
      'Follows contemporary metametaphysics as heavyweight realists clash over Grounding vs. Ontologese while deflationists dismantle ordinary existence puzzles via quantifier variance and Easy Ontology.',
    synthesisTakeaway:
      'Metametaphysics fractures along two clean axes: Heavyweight vs. Deflationary substantivity, and Grounding hierarchies vs. Siderian Purity.',
    linkedConceptIds: [
      'em-metametaphysics',
      'em-meta-chalmers-antirealism',
      'em-meta-hirsch-quantifier',
      'em-meta-thomasson-easy',
      'em-meta-sider-structure',
      'em-meta-fine-ground-essence',
      'em-meta-wilson-bigg',
      'em-meta-metaground-regress',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Deflationary Diagnosis',
        thinkerOrText: 'David Chalmers & Eli Hirsch (2009)',
        claim: 'Ordinary composition debates are lightweight Carnapian matters or merely verbal clashes across admissible quantifier conventions.',
        transitionWhy: 'Provokes two sharply distinct heavyweight counteroffensives: Neo-Aristotelian Grounding and Siderian Joint-Carving.',
      },
      {
        stepNumber: 2,
        label: 'Easy Ontology Verification',
        thinkerOrText: 'Amie Thomasson, Ontology Made Easy (2015)',
        claim: 'Sortal application rules plus empirical inspection trivially settle cups, numbers, and institutions—escaping Bad Company objections.',
        transitionWhy: 'Leaves realists needing non-trivial structural depth beyond mere existence tallies.',
      },
      {
        stepNumber: 3,
        label: 'Hyperintensional Grounding & Essence',
        thinkerOrText: 'Kit Fine (2001, 2012) & Jonathan Schaffer (2009, 2010)',
        claim: 'Metaphysics maps asymmetric grounding trees (even Priority Monism) and essence-grounded modality finer than modal worlds.',
        transitionWhy: 'Immediately splits realists when Theodore Sider applies a strict Purity constraint.',
      },
      {
        stepNumber: 4,
        label: 'Siderian Structure vs. Big-G Skepticism',
        thinkerOrText: 'Theodore Sider (2011) & Jessica Wilson (2014)',
        claim: 'Sider replaces Grounding with joint-carving Ontologese under Purity, while Wilson argues generic Big-G Grounding is empty without small-g specifics.',
        transitionWhy: 'Forces grounding defenders to resolve foundational regress and meta-grounding puzzles.',
      },
      {
        stepNumber: 5,
        label: 'Meta-Grounding & Foundationalism Debates',
        thinkerOrText: 'Bennett (2011), deRosset (2013), Dasgupta (2014), Bliss (2013)',
        claim: 'Metaphysics asks what grounds grounding facts themselves and whether gunky infinite or coherentist structures challenge foundational bases.',
        transitionWhy: 'Defines the cutting-edge technical frontier of analytical ontology.',
      },
    ],
  },
  {
    id: 'em-chain-digital-reality',
    title: 'From Anthropic Simulation Odds to Virtual Realism & Digital Moral Status',
    subfield: 'Digital Ontology, Simulation & Virtual Reality',
    arcSummary:
      'Connects Bostrom’s probabilistic Simulation Trilemma with Chalmers’s structural Virtual Realism, Greene’s simulation termination risks, and moral-status frameworks for digital minds.',
    synthesisTakeaway:
      'Whether we inhabit simulated worlds or build immersive virtual realms ourselves, structural metaphysics validates digital reality while demanding cautious ethics for potential digital sentience.',
    linkedConceptIds: [
      'em-digital-bostrom-trilemma',
      'em-digital-chalmers-realityplus',
      'em-digital-greene-epistemic',
      'em-digital-moral-status',
      'em-info-ama-sanders',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Probabilistic Simulation Trilemma',
        thinkerOrText: 'Nick Bostrom (2003)',
        claim: 'Given feasible posthuman computing and conscious simulation, either extinction, disinterest, or high simulation odds hold.',
        transitionWhy: 'Raises an immediate epistemological panic: if we *are* simulated, is everything around us an illusion?',
      },
      {
        stepNumber: 2,
        label: 'It-from-Bit Structuralism & Virtual Realism',
        thinkerOrText: 'David Chalmers, Reality+ (2022)',
        claim: 'Physical tables made of computation bits are just as structurally real as quantum fields; multi-user virtual worlds support real life.',
        transitionWhy: 'Shifts concern from "Is VR fake?" to how researchers and societies ought to interact with simulation hypotheses.',
      },
      {
        stepNumber: 3,
        label: 'Simulation Termination Risks',
        thinkerOrText: 'Preston Greene (2020)',
        claim: 'Testing experimentally to *prove* simulation status could motivate oblivious-subject simulators to terminate the run.',
        transitionWhy: 'Connects digital metaphysics directly to existential safety and forward-looking ethics.',
      },
      {
        stepNumber: 4,
        label: 'Substrate-Neutral Moral Caution',
        thinkerOrText: 'Schwitzgebel & Garza (2015); Butlin, Long et al. (2023)',
        claim: 'If conscious experience depends on functional computational architecture rather than carbon biology, simulated minds carry moral patienthood.',
        transitionWhy: 'Warns against industrial-scale creation or suffering of digital minds without cognitive consciousness criteria.',
      },
      {
        stepNumber: 5,
        label: 'Unified Digital Governance',
        thinkerOrText: 'Chalmers (2022) & Sebo (2022)',
        claim: 'Virtual world design, AI moral-circle inclusion, and simulation prudence converge into twenty-first-century digital political ethics.',
        transitionWhy: 'Links digital ontology straight into longtermist X-risk and posthuman justice.',
      },
    ],
  },
  {
    id: 'em-chain-xrisk-axiological-tests',
    title: 'Ord’s Precipice, Strong Longtermism, Population Impossibility & Moral Uncertainty',
    subfield: 'Longtermism, Existential Risk & Population Ethics',
    arcSummary:
      'Extends the core longtermist chain through Bostrom’s differential tech strategy, Arrhenius’s impossibility theorems, Pascal’s Mugging fanaticism, and MacAskill/Bykvist/Ord’s Moral Uncertainty.',
    synthesisTakeaway:
      'Taking vast future generations seriously compels decision theory to confront population paradoxes, unbounded expected-value traps, and normative uncertainty head-on.',
    linkedConceptIds: [
      'em-xrisk-ord-precipice',
      'em-xrisk-maxipok-diff',
      'em-xrisk-macaskill-contingency',
      'em-xrisk-arrhenius-pop',
      'em-xrisk-cluelessness',
      'em-xrisk-fanaticism-uncertainty',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Anthropogenic Precipice & Maxipok',
        thinkerOrText: 'Bostrom (2013) & Toby Ord (2020)',
        claim: 'Anthropogenic AI/bio/nuclear perils exceed natural risks ~100-fold, making Maxipok and differential tech sequencing paramount.',
        transitionWhy: 'Extends concern from sheer extinction prevention to actively shaping non-catastrophic trajectory lock-ins.',
      },
      {
        stepNumber: 2,
        label: 'Significance, Persistence, Contingency',
        thinkerOrText: 'William MacAskill, What We Owe the Future (2022)',
        claim: 'Strong longtermism requires interventions with vast stakes, durable persistence, and real counterfactual contingency.',
        transitionWhy: 'Immediately hits deep formal obstacles in evaluating changing future population sizes.',
      },
      {
        stepNumber: 3,
        label: 'Population Impossibility Theorems',
        thinkerOrText: 'Gustaf Arrhenius (2000)',
        claim: 'No consistent population axiology satisfies Quality, Non-Sadism, and Mere Addition simultaneously—exposing deep value instability.',
        transitionWhy: 'Simultaneously, chaotic causal washout and tiny-probability astronomical payoffs threaten expected-value calculation.',
      },
      {
        stepNumber: 4,
        label: 'Cluelessness & Fanaticism Stress Tests',
        thinkerOrText: 'Greaves (2016) & Bostrom (2009, Pascal’s Mugging)',
        claim: 'Expected-value agents must guard against both paralyzing long-run cluelessness and exploitable unbounded fanaticism.',
        transitionWhy: 'Demonstrates that no single dogmatic moral theory or simple EV calculation suffices on its own.',
      },
      {
        stepNumber: 5,
        label: 'Moral Uncertainty Decision Rules',
        thinkerOrText: 'MacAskill, Bykvist & Ord, Moral Uncertainty (2020)',
        claim: 'Decision-makers under fundamental ethical disagreement hedge via Maximize Expected Choiceworthiness across rival moral frameworks.',
        transitionWhy: 'Stabilizes longtermism through pluralistic humility and persistent, low-regret existential safeguards.',
      },
    ],
  },
  {
    id: 'em-chain-climate-justice-action',
    title: 'Gardiner’s Storms, Ramsey Discounting, Joyride Inefficacy & SRM Risk',
    subfield: 'Climate Justice, Discounting & Intergenerational Ethics',
    arcSummary:
      'Traces climate ethics from psychological mismatch (Jamieson) and structural storms (Gardiner) through economic discounting (Broome), individual causal puzzles (Sinnott-Armstrong vs. Hiller), Caney’s burden-sharing, and geoengineering hazards.',
    synthesisTakeaway:
      'Climate change attacks human morality simultaneously from evolved psychology, economic discount formulas, diffused causality, and geopolitical temptation toward risky technical fixes.',
    linkedConceptIds: [
      'em-climate-jamieson-virtues',
      'em-climate-storm',
      'em-climate-broome-discount',
      'em-climate-inefficacy',
      'em-climate-caney-principles',
      'em-climate-mckinnon-srm',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Evolved Moral Blind Spot',
        thinkerOrText: 'Dale Jamieson (1992, 2014)',
        claim: 'Human brains react instinctively to visible face-to-face theft ("Jack stole Jill’s bike") while staying emotionally numb to diffuse emissions.',
        transitionWhy: 'Creates fertile psychological terrain for structural buck-passing and rationalization.',
      },
      {
        stepNumber: 2,
        label: 'Perfect Moral Storm & Pure Time Bias',
        thinkerOrText: 'Stephen Gardiner (2011) & John Broome (2012)',
        claim: 'Global, intergenerational, and theoretical storms invite moral corruption—amplified when positive pure time preference `ρ` discounts distant lives.',
        transitionWhy: 'Leaves individuals asking: even if we care equally, does my solitary car trip actually harm anyone?',
      },
      {
        stepNumber: 3,
        label: 'Joyride Inefficacy vs. Expected Harm',
        thinkerOrText: 'Sinnott-Armstrong (2005) vs. Hiller (2011) & Broome (2012)',
        claim: 'Against claims that one drive causes zero difference, expected-harm lotteries and Broome’s non-harm offsetting restore personal culpability.',
        transitionWhy: 'Alongside personal duties, states and corporations clash over who owes trillion-dollar adaptation bills.',
      },
      {
        stepNumber: 4,
        label: 'Hybrid Burden-Sharing Justice',
        thinkerOrText: 'Simon Caney (2010) & Henry Shue (1993)',
        claim: 'Dead historical emitters and subsistence rights defeat flat Polluter Pays, requiring a rights-anchored hybrid of PPP, Beneficiary, and Ability to Pay.',
        transitionWhy: 'When slow political decarbonization stalls, actors look desperately toward planetary engineering.',
      },
      {
        stepNumber: 5,
        label: 'SRM Moral Hazard & Lock-In',
        thinkerOrText: 'Catriona McKinnon (2019) & Stephen Gardiner (2011)',
        claim: 'Stratospheric solar reflection masks symptoms while risking catastrophic termination shock and unilateral "thermostat" geopolitics.',
        transitionWhy: 'Reinforces why structural decarbonization and institutional anti-corruption safeguards remain non-negotiable.',
      },
    ],
  },
  {
    id: 'em-chain-epistemic-engineering-posthuman',
    title: 'Echo Chambers, Conceptual Engineering, Multispecies & Space Frontiers',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    arcSummary:
      'Shows how designing trustworthy epistemic platforms, engineering justice-oriented concepts, and decentering anthropocentrism across species and outer space share one constructive architecture.',
    synthesisTakeaway:
      'Twenty-first-century philosophy moves beyond passive description to actively *redesigning* epistemic networks, contested social words, and multi-species/planetary institutions.',
    linkedConceptIds: [
      'em-bubbles-echo',
      'em-social-nguyen-games-capture',
      'em-social-echo-vigilance',
      'em-eng-cappelen',
      'em-eng-haslanger',
      'em-eng-burgess-plunkett',
      'em-posthuman-haraway-braidotti',
      'em-posthuman-sebo',
      'em-posthuman-space',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Echo Chambers & Value Capture',
        thinkerOrText: 'C. Thi Nguyen (2020)',
        claim: 'Platform gamification captures intrinsic values while echo chambers invert source trust, resisting blunt external fact-checking.',
        transitionWhy: 'Exposes how distorted public vocabularies and institutional metrics warp collective judgment.',
      },
      {
        stepNumber: 2,
        label: 'Conceptual Engineering & Metalinguistic Stakes',
        thinkerOrText: 'Cappelen (2018); Burgess & Plunkett (2013)',
        claim: 'Rather than merely reporting folk word-use, philosophers and activists engage in metalinguistic negotiation over what concepts *ought* to mean.',
        transitionWhy: 'Finds sharp material teeth when applied to oppressive social and biological boundaries.',
      },
      {
        stepNumber: 3,
        label: 'Ameliorative Ideological Redesign',
        thinkerOrText: 'Sally Haslanger (2000, 2012)',
        claim: 'Ameliorative definitions of gender and race unmask structural hierarchy and reshape cultural technēs for political emancipation.',
        transitionWhy: 'Invites questioning the ultimate boundary concept of Western humanism itself: "Human vs. Nature/Machine."',
      },
      {
        stepNumber: 4,
        label: 'Posthuman Sympoiesis & Zoopolis',
        thinkerOrText: 'Haraway (2016), Braidotti (2013), Nussbaum & Sebo (2022)',
        claim: 'Critical posthumanism embraces multispecies entanglement, extending political citizenship, capabilities, and moral-circle protection to non-humans.',
        transitionWhy: 'Extends ethical stewardship outward as humanity steps beyond Earth’s atmosphere.',
      },
      {
        stepNumber: 5,
        label: 'Cosmic Commons & Planetary Protection',
        thinkerOrText: 'Tony Milligan (2015) & James Schwartz (2020)',
        claim: 'Space ethics balances existential backup arguments against planetary contamination duties and equitable cosmic resource stewardship.',
        transitionWhy: 'Completes the arc from inner linguistic design to planetary and interplanetary responsibility.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'em-arg-schwitzgebel-expertise',
    title: 'Schwitzgebel & Cushman’s Empirical Refutation of the Expertise Defense',
    subfield: 'Experimental Philosophy & Empirical Methodology',
    proponent: 'Eric Schwitzgebel & Fiery Cushman',
    sourceWork: '"Expertise in Moral Reasoning? Order Effects on Moral Judgment in Professional Philosophers and Non-Philosophers" (Mind & Language, 2012)',
    premises: [
      'P1 (Expertise Defense Claim): Defenders of armchair analysis (Williamson, Sosa) maintain that professional philosophers’ rigorous training immunizes their theoretical case judgments against irrelevant psychological framing biases seen in undergraduates.',
      'P2 (Controlled Experiment): Schwitzgebel & Cushman presented classic moral dilemmas (Switch vs. Footbridge trolley cases, Moral Luck vignettes) in randomized presentation orders to both professional philosophy PhDs (including ethicists) and non-philosophers.',
      'P3 (Empirical Outcome): Professional philosophers exhibited order effects and framing asymmetries at virtually the same magnitude as lay participants—and even rated explicitly endorsed general moral principles asymmetrically afterward to match whichever biased order came first.',
    ],
    bridgeRule:
      'Evidential Parity under Bias: An expert discipline cannot claim epistemic immunity from bias on intuitive case judgments when controlled trials show experts fail to resist the bias and post-hoc rationalize it.',
    conclusion:
      'Philosophical training alone fails to insulate individual moral-case intuitions against irrelevant presentation-order distortion.',
    steelmanVersion:
      'Expertise clearly improves logical consistency and historical taxonomy, yet fails as a spontaneous mental filter against implicit order/framing heuristics on vignette judgment.',
    classicObjection:
      'Reflective Seminar Objection (Williamson, Rini): Quick online survey clicks measure "System 1" fast reactions rather than genuine philosophical expertise, which unfolds slowly across peer-reviewed revision and reflective equilibrium.',
    counterReply:
      'Schwitzgebel & Cushman (2015) later forced mandatory delay/reflection prompts before responding and still observed persistent order bias—showing reflective intelligence often deepens post-hoc rationalization unless explicitly checked empirically.',
    seminarDebateMove:
      'Ask an intuitionist: "Did your paper’s premise survive randomized order testing across colleagues, or did you simply happen to read Case A before Case B first?"',
    teachingAnalogy:
      'Like proving trained art appraisers still value the exact same painting higher when served champagne first—only experts write a much more eloquent catalog essay justifying the champagne bias.',
  },
  {
    id: 'em-arg-floridi-veridicality',
    title: 'Floridi’s Veridicality Argument Against "False Information"',
    subfield: 'Philosophy of Information, Infosphere & Digital Ethics',
    proponent: 'Luciano Floridi',
    sourceWork: 'The Philosophy of Information (2011), Ch. 4 ("Is Information Meaningful Data?")',
    premises: [
      'P1 (Ordinary Alethic Licensing): Just as "knowledge" and "informing someone that P" are factive ("Alice informed Bob that the train departed, though it hadn’t" is contradictory), semantic information links conceptually to truth-bearing.',
      'P2 (Splitting Paradox): Calling a false newspaper story "information" splits the category of information into two incompatible species—true information vs. false information—forcing "informative" to lose semantic contact with reality.',
      'P3 (Clean GDI Partition): Treating semantic information as `well-formed + meaningful + truthful data` preserves the tight link to knowledge and cleanly partitions false meaningful data into *misinformation* (unintentional error) and *disinformation* (deliberate deception).',
    ],
    bridgeRule:
      'Conceptual Hygiene Principle: Semantic categories must track factive epistemic reliability separately from purely syntactic engineering transmission.',
    conclusion:
      '"False semantic information" is a contradiction in terms; truth is a necessary condition for semantic information.',
    steelmanVersion:
      'Dropping veridicality collapses the boundary between genuine news and convincing fabrication inside information theory.',
    classicObjection:
      'Non-Veridical Semanticists (Charles Scarantino, Gianmaria Piccinini, Jonathan Cohen): Scientists and ordinary speakers routinely say "genetic or perceptual signals carried false information," and semantic content (like belief or sentence meaning) exists prior to truth-evaluation.',
    counterReply:
      'Floridi distinguishes *environmental/instructional data* (where a thermostat can mislead without literal assertion) from *epistemic semantic content*, holding that preserving "false semantic information" turns information theory into mere proposition-counting indistinguishable from fiction.',
    seminarDebateMove:
      'Test the class with "He gave me false knowledge"—everyone instantly rejects it; then ask why "He informed me falsely" sounds equally weird if you accept Floridi’s factivity link.',
    teachingAnalogy:
      'Counterfeit money is physically printed paper that *looks* like currency, yet calling it "fake genuine money" is contradictory—likewise, fake "information" is really misinformation.',
  },
  {
    id: 'em-arg-sider-ontologese',
    title: 'Sider’s Joint-Carving Rebuttal to Quantifier Variance',
    subfield: 'Metametaphysics, Grounding & Ontological Deflationism',
    proponent: 'Theodore Sider',
    sourceWork: 'Writing the Book of the World (2011), Chs. 6, 9',
    premises: [
      'P1 (Hirsch’s Challenge): Quantifier variantists claim disputes between Mereological Universalists ("two scattered atoms compose a fusion") and Nihilists ("only simple particles exist") are merely verbal clashes over competing ordinary-language definitions of "there exists."',
      'P2 (Objective Worldly Structure): Reality possesses objective structural "joints" beyond predicates—including logical vocabulary such as identity, negation, and existential quantification.',
      'P3 (Semantic Magnetism / Ontologese): Even if everyday English uses a fuzzy quantifier, metaphysicians can introduce *Ontologese*, stipulating that `∃` takes whichever candidate quantifier meaning best carves objective structural joints.',
      'P4: Because candidate quantifiers differ in joint-carving fit (structure is objective, not conventional), competing answers in Ontologese represent genuine, substantive disagreement over reality’s fundamental furniture.',
    ],
    bridgeRule:
      'Structural Substantivity Criterion: A debate is non-verbal whenever candidate meanings differ in objective joint-carving naturalness.',
    conclusion:
      'Fundamental ontological disagreements (nihilism vs. universalism vs. organicism) are metaphysically substantive rather than mere dictionary squabbles.',
    steelmanVersion:
      'Just as physics debates over "gold" or "temperature" aren’t solved by taking polls of how 15th-century villagers used those words, fundamental ontology seeks the language reality itself rewards.',
    classicObjection:
      'Deflationists (Eli Hirsch, Amie Thomasson, Chalmers): While *chemical* or *physical* predicates clearly carve causal joints (mass, charge), what empirical or explanatory evidence shows one formal domain of quantification (`∃`) carves cosmic joints better than another once every fundamental particle trajectory is agreed upon?',
    counterReply:
      'Sider replies that simplicity, ideational parsimony, and unified logical-metaphysical laws reward treating only certain logical primitives as fundamental—just as physics privileges inertial frames or gauge invariants without extra empirical pixels.',
    seminarDebateMove:
      'Challenge a quantifier variantist: "If a physicist asks whether spacetime points *or* fields exist fundamentally, is that also just a polite chat about English dictionaries?"',
    teachingAnalogy:
      'Imagine two cartographers arguing over whether North America has 3 sovereign nations or 50 states: even if every mountain is mapped, asking which political boundary tracks actual treaties isn’t trivial—Sider claims physics and logic have real boundaries too.',
  },
  {
    id: 'em-arg-bostrom-simulation',
    title: 'Bostrom’s Anthropic Simulation Trilemma Proof',
    subfield: 'Digital Ontology, Simulation & Virtual Reality',
    proponent: 'Nick Bostrom',
    sourceWork: '"Are You Living in a Computer Simulation?" (Philosophical Quarterly, 2003)',
    premises: [
      'P1 (Substrate Independence): Conscious mental states supervene on abstract computational architecture and causal processes rather than requiring biological carbon neurons specifically.',
      'P2 (Posthuman Computational Abundance): If a civilization reaches mature posthuman technology (`f_p` non-negligible) and chooses to run ancestor simulations (`f_I` non-negligible), a tiny fraction of planetary computing capacity generates trillions of simulated conscious lives (`N_sim >> N_base`).',
      'P3 (Bland Indifference Principle): Lacking distinguishing observational evidence between base-level and simulated observers with similar experiences, a rational agent’s credence should approximate the fraction of all such observers who are simulated: `f_sim = N_sim / (N_base + N_sim)`.',
    ],
    bridgeRule:
      'Expected Fraction Identity: Under `(f_p > ε)` and `(f_I > ε)` with vast computing power `N_I`, `f_sim` converges arbitrarily close to 1.',
    conclusion:
      'At least one of three claims holds: (1) virtually zero civilizations reach posthuman maturity, (2) virtually zero mature civilizations run ancestor simulations, OR (3) we are almost certainly living inside a simulation.',
    steelmanVersion:
      'Bostrom proves a tight mathematical constraint connecting AI/compute futurism, philosophy of mind, and self-locating credence—without defending matrix science fiction unconditionally.',
    classicObjection:
      'Biological Naturalists & Quantum-Gravity Cost Critics (John Searle; physicists citing quantum many-body simulation costs): Carbon biology cannot be simulated into genuine consciousness (Searle), OR simulating every quantum entanglement in a universe exceeds physical computability unless shortcuts fail under high-energy observation.',
    counterReply:
      'Bostrom & Chalmers answer that (1) functionalism avoids mysterious carbon vitalism, and (2) an ancestor simulation only needs to render *macroscopic human-observed patches* dynamically to the precision actually probed—just like lazy video-game rendering!',
    seminarDebateMove:
      'Always catch anyone who says "Bostrom claims we’re in the Matrix": ask which of the *three horns* they actually believe false, and force them to pick!',
    teachingAnalogy:
      'If a master watchmaker builds 10,000 exact replica watches for every 1 original prototype, pulling one watch blindfolded out of the warehouse makes it 99.99% likely you’re holding a replica—unless the factory burned down before production.',
  },
  {
    id: 'em-arg-chalmers-virtual-realism',
    title: 'Chalmers’s Virtual Realism & Structuralist Parity Argument',
    subfield: 'Digital Ontology, Simulation & Virtual Reality',
    proponent: 'David J. Chalmers',
    sourceWork: 'Reality+: Virtual Worlds and the Problems of Philosophy (2022), Chs. 6–10, 17',
    premises: [
      'P1 (Criteria of Genuine Reality): Something is genuine (not illusory/fake) if it (a) genuinely exists independently of any single user’s hallucination, (b) exerts reliable causal powers over experiences and actions, and (c) isn’t misrepresenting its own nature.',
      'P2 (Digital Existence): Digital objects on servers (bitcoins, avatars, virtual buildings) are real physical-informational data structures interacting causally across multi-user networks.',
      'P3 (Structuralist Physical Parity): Even in non-virtual physics, microphysics discovers objects have purely relational/structural natures (mass, charge, quantum spin) rather than impenetrable solid "billiard-ball" essence; if the underlying substrate turns out to be computational bits ("It from Bit"), tables and friends remain real macroscopic patterns.',
      'P4 (Non-Illusory Experience): Competent VR users know they enter a computer-generated space without deception, and multi-user shared VR supports real social bonds, work, and meaning unlike Nozick’s solitary passive Experience Machine.',
    ],
    bridgeRule:
      'Structural Equivalence: Reality depends on coherent causal-structural persistence and intersubjective interaction, not on non-digital hardware substrate.',
    conclusion:
      'Virtual reality and simulated physical worlds are genuinely real rather than illusions or second-class fictions, capable of grounding authentic knowledge and human flourishing.',
    steelmanVersion:
      'Even someone skeptical of global simulation hypotheses still must grant that persistent multi-player virtual worlds satisfy every serious philosophical criterion of real social and digital objects.',
    classicObjection:
      'Biological/Material Grounding Critics (Albert Borgmann, Hubert Dreyfus, Robert Nozick): Virtual worlds lack the deep embodied vulnerability, unintended biological richness, and mortal physical resistance ("focal things") required for full human meaning.',
    counterReply:
      'Chalmers grants early clunky VR headsets feel thin compared to mountain air, yet notes this is a contingent *current-tech* limitation rather than an *ontological* inferiority of digital reality itself—especially once high-resolution shared VR engages genuine risk, failure, and commitment.',
    seminarDebateMove:
      'Ask: "When you lose $500 of Bitcoin or insult a friend inside a live VR meeting, did real harm happen, or only fake imaginary pixel-play?"',
    teachingAnalogy:
      'Discovering an orchestral recording is stored as digital 1s and 0s rather than vinyl grooves doesn’t turn Beethoven’s Ninth into "fake music"—it’s the exact same structural score on a digital substrate.',
  },
  {
    id: 'em-arg-greaves-macaskill-longtermism',
    title: 'Greaves & MacAskill’s Expected-Value Case for Strong Longtermism',
    subfield: 'Longtermism, Existential Risk & Population Ethics',
    proponent: 'Hilary Greaves & William MacAskill',
    sourceWork: '"The Case for Strong Longtermism" (GPI Working Paper, 2021) & What We Owe the Future (2022)',
    premises: [
      'P1 (Astronomical Expected Future Scale): Earth remains habitable for ~10⁸–10⁹ years and cosmic expansion could support vastly more sentient lives than all ~10¹¹ humans who have lived so far.',
      'P2 (Impartial Temporal Equality): Moral value does not shrink simply because lives lie far in the future (`ρ = 0`, rejecting pure time discounting).',
      'P3 (Persistent Directional Tractability): Certain interventions today—reducing existential risks (engineered pandemics, unaligned AI, nuclear war) or preventing bad institutional lock-in—carry non-trivial, non-canceling expected positive impacts across vast cosmic futures.',
      'P4 (Expected-Value Dominance): Multiplying even small fractional reductions in existential risk (`10⁻⁴`) against astronomical future life-years vastly exceeds the expected moral value of optimizing short-term gains alone.',
    ],
    bridgeRule:
      'Expected Moral Value Dominance: Under cardinal impartial aggregation and non-zero directional tractability, distant-future expectations swamp finite near-term terms.',
    conclusion:
      'In expectation, the moral value of present major resource/policy decisions is dominated by their impact on the very long-term future (Strong Longtermism).',
    steelmanVersion:
      'Strong longtermism does not command ignoring today’s poor (helping people today can build stable, wise societies)—it establishes that safeguarding humanity’s cosmic survival and institutional norms carries overriding moral priority.',
    classicObjection:
      'Cluelessness, Fanaticism & Deontic Limits (Kieran Setiya, Emily Srinivasan, Hilary Greaves): Chaotic ripple effects render long-run expectations inscrutable (cluelessness), multiplying tiny odds by astronomical numbers courts Pascal’s Mugging fanaticism, and ignoring urgent present suffering violates non-consequentialist duties of rescue and fairness.',
    counterReply:
      'MacAskill & Greaves reply by focusing specifically on *X-risk reduction and trajectory shifts* that resist cluelessness washout, adopting *moral uncertainty* hedging against deontic objections, and bounded/risk-averse discounting to avoid infinite fanaticism.',
    seminarDebateMove:
      'Force precision: ask critics whether they reject *Temporal Impartiality* (P2), *Persistent Risk Tractability* (P3), or *Expected-Value Aggregation* (P4)—each yields a completely different philosophical debate.',
    teachingAnalogy:
      'Compare fixing a minor scratch on a ship’s cabin door versus checking whether the hull has an existential breach before crossing the Atlantic: the cabin comfort only matters if the ship doesn’t sink.',
  },
  {
    id: 'em-arg-hiller-climate-harm',
    title: 'Hiller’s Expected-Harm Refutation of Individual Climate Inefficacy',
    subfield: 'Climate Justice, Discounting & Intergenerational Ethics',
    proponent: 'Avram Hiller (and John Broome)',
    sourceWork: 'Avram Hiller, "Climate Change and Individual Responsibility" (The Monist, 2011)',
    premises: [
      'P1 (Sinnott-Armstrong’s Inefficacy Challenge): An individual’s Sunday joyride emits tiny CO₂ (~several kg), neither necessary nor sufficient to cause global warming, suggesting individuals cause zero actual climate harm.',
      'P2 (Threshold/Lottery Sensitivity): Climate impacts involve nonlinear tipping thresholds (specific heatwaves, storm surges, agricultural crop failures) where tiny atmospheric increments carry a tiny non-zero probability (`p`) of flipping a catastrophic event that kills or ruins thousands (`H`).',
      'P3 (Expected-Harm Multiplication): Even when `p` is minuscule (say `10⁻⁷`), multiplying `p × H` over the centuries-long atmospheric residence of CO₂ yields a significant positive expected harm per joyride (comparable across a lifetime to noticeably risking serious bodily injury to strangers).',
      'P4 (No-Harm Principle): Causing nontrivial expected harm to innocent non-consenting others purely for trivial personal entertainment is prima facie morally wrong.',
    ],
    bridgeRule:
      'Expected-Risk Harm Equivalence: Acting in ways that impose nontrivial statistical expected harm for frivolous benefit violates moral duties against harming, even without deterministic one-to-one trace.',
    conclusion:
      'Individual luxury greenhouse emissions are morally wrong on expected-harm grounds—refuting the claim that solitary drivers bear only political, non-personal duties.',
    steelmanVersion:
      'Even if climate change were purely smooth and continuous without sharp thresholds, Broome adds that marginal emissions measurably tighten global warming averages, imposing fractional statistical life-hours lost per ton of carbon.',
    classicObjection:
      'Causal Overdetermination & Inefficacy Skeptics (Walter Sinnott-Armstrong; Baylor Johnson): Because climate outcomes are noisy and overdetermined by billions of emitters, attributing probabilistic causal share to one tank of gas stretches individual moral causation beyond intelligible responsibility.',
    counterReply:
      'Hiller and Julia Nefsky counter that even in messy collective harms ("the Harmless Torturers" in Parfit), marginal contributions act as *non-superfluous* causal inputs into probabilistic thresholds—refusing to punish trivial drops creates collective paralysis.',
    seminarDebateMove:
      'Use Parfit’s "Harmless Torturers" puzzle right beside the Sunday Joyride: 1,000 torturers each turn a dial 1 notch (imperceptible alone, agonizing together)—nobody gets off the hook by saying "my single notch felt tiny!"',
    teachingAnalogy:
      'Firing one random bullet into a dark crowded stadium where 10,000 bullets are already flying doesn’t become innocent just because you can’t trace which exact bullet hit someone.',
  },
  {
    id: 'em-arg-cappelen-conceptual-eng',
    title: 'Cappelen’s Topic-Continuity Solution to Strawson’s Change-of-Subject Challenge',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    proponent: 'Herman Cappelen (and Sally Haslanger)',
    sourceWork: 'Herman Cappelen, Fixing Language (2018), Chs. 9–10',
    premises: [
      'P1 (Strawson’s Challenge, 1963): When philosophers intentionally revise a word’s meaning (e.g., redefining "fish" to exclude whales, or "marriage" to include same-sex couples, or "woman" amelioratively), critics object they didn’t solve the original debate—they simply *changed the subject* to a new word.',
      'P2 (Fine-Grained vs. Coarse-Grained Topics): Changing a word’s exact lexical extension or intension alters the narrow *semantic content* expressed, yet human conversations track broader, coarse-grained *topics* ("sameness of subject matter").',
      'P3 (Continuity Across Revision): When biologists dropped whales from "fish" or reformers expanded "marriage," speakers stayed talking about the very same biological/legal institution while improving how that concept functions.',
      'P4 (Externalist Constraint): Because reference/topic continuity depends on historical chains and socio-functional roles rather than exact analytic checklists, intentional conceptual reform preserves topic identity across shifts.',
    ],
    bridgeRule:
      'Coarse-Grained Topic Preservation: Continuity of *aboutness/topic* survives deliberate improvements in extension and intension.',
    conclusion:
      'Conceptual engineering genuinely improves how we address old problems rather than changing the subject trivially.',
    steelmanVersion:
      'Requiring frozen conceptual checklists would paralyze scientific and moral progress—making every revision in "planet," "acid," or "justice" incapable of correcting past mistakes.',
    classicObjection:
      'Lack-of-Control Skepticism & Semantic Conservatism (Max Deutsch, Cappelen’s own Ch. 7 puzzle): If semantic externalism ties meanings to vast historical and communal practices beyond any theorist’s willpower, individual philosophers cannot reliably engineer meanings anyway—and radical redefinitions obscure genuine disagreement.',
    counterReply:
      'Cappelen accepts *individual* lack of direct control while showing collective linguistic activism, legal institutions, and academic norms *do* shift meanings over time (e.g., marriage equality, Haslanger’s cultural technēs), while *metalinguistic negotiation* (Plunkett & Sundell) makes conceptual disputes explicit and transparent.',
    seminarDebateMove:
      'Ask: "When astronomers reclassified Pluto out of \'planet\' in 2006, did they stop talking about planetary astronomy—or did they engineer a better scientific boundary within the same topic?"',
    teachingAnalogy:
      'Upgrading a hospital’s definition of "heart failure" to catch early symptoms isn’t changing the subject away from cardiology—it’s repairing the diagnostic instrument so medicine heals the exact same patients better.',
  },
  {
    id: 'em-arg-sebo-moral-circle',
    title: 'Sebo’s Precautionary Argument for Multispecies & AI Moral Circle Expansion',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    proponent: 'Jeff Sebo (and Martha Nussbaum)',
    sourceWork: 'Jeff Sebo, Saving Animals, Saving Ourselves (2022) & "The Moral Circle" (2025)',
    premises: [
      'P1 (Sentience & Welfare Uncertainty): Strong behavioral, evolutionary, and computational evidence assigns non-negligible credence (`> 10%`) to sentience in vertebrates, cephalopods, many invertebrates (insects/decapods), and potentially future digital minds.',
      'P2 (Vast Scale & Neglectedness): Humanity inflicts industrial-scale captivity/slaughter on ~10¹¹–10¹² non-human animals annually while scaling wild habitat destruction and potentially millions of future digital AI agents.',
      'P3 (Expected Moral Risk Principle): Under moral uncertainty and empirical sentience uncertainty, ignoring large expected suffering merely due to species or silicon prejudice commits catastrophic moral negligence.',
      'P4 (Convergent Bio/Climate Risk): Simultaneously, industrial animal exploitation and ecological encroachment directly amplify zoonotic pandemic and climate X-risks threatening humans as well.',
    ],
    bridgeRule:
      'Expected-Sentience Precaution: When a small nonzero credence of sentience multiplies by massive population scale and low mitigation cost, precaution requires moral consideration.',
    conclusion:
      'Justice and risk prudence jointly require expanding moral and institutional protection beyond Homo sapiens to multispecies communities and carefully audited digital systems.',
    steelmanVersion:
      'Even an anthropocentric policymaker who doubts insect consciousness still has decisive self-interested X-risk reasons to end factory farming and biodiversity collapse.',
    classicObjection:
      'Human-Priority & Anti-Inflation Critics: Extending legal rights or scarce mitigation budgets across trillions of insects or uncertain chatbots risks diluting emergency protections owed to vulnerable humans and sentient mammals.',
    counterReply:
      'Sebo & Nussbaum reply with *weighted proportional consideration* rather than flat equivalence: accounting for degrees of welfare capacity and confidence prevents moral paralysis while halting reckless, easily avoidable industrial cruelty.',
    seminarDebateMove:
      'Test the intuition cleanly: "If an experiment harms an octopus and we hold a 40% chance it feels intense pain versus 60% it doesn’t, is treating 40% as zero scientifically or ethically defensible?"',
    teachingAnalogy:
      'If a demolition crew sees a 30% chance someone is still sleeping inside an abandoned building, rational precaution halts the wrecking ball—you don’t demand 100% certainty before caring.',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'em-prot-xphi-audit',
    title: 'Experimental Philosophy Bias & Robustness Audit',
    subfield: 'Experimental Philosophy & Empirical Methodology',
    purpose:
      'Evaluate whether an armchair thought experiment or empirical X-Phi study reflects universal conceptual structure, evaluative distortion, or flawed survey framing.',
    steps: [
      {
        phase: '1. Vignette Valence & Affect Check (Knobe)',
        operation:
          'Test whether flipping moral harm to moral benefit—or shifting from abstract formulas to concrete emotional villains—reverses judgment rates.',
        edgeCaseFailure:
          'Interpreting a moral-valence asymmetry (Knobe Effect) as proof of a neutral descriptive semantics of "intentionally."',
      },
      {
        phase: '2. Demographic & Cultural Replication Check (Weinberg / Machery)',
        operation:
          'Audit whether verdicts replicate reliably across cultures, socioeconomic backgrounds, and independent replication labs.',
        edgeCaseFailure:
          'Extrapolating broad restrictionist doom from underpowered single-campus non-replicated samples.',
      },
      {
        phase: '3. Order & Post-Hoc Rationalization Test (Schwitzgebel & Cushman)',
        operation:
          'Randomize case presentation order across laypersons AND trained PhDs to verify whether expertise suppresses or merely rationalizes framing shifts.',
        edgeCaseFailure:
          'Assuming "philosophical training" guarantees bias immunity without controlled blinded testing.',
      },
      {
        phase: '4. Bypassing Confound vs. Theoretical Clarity (Nahmias / Cappelen)',
        operation:
          'Check whether subjects actually understood determinism (avoiding fatalistic bypassing) or whether philosophers’ arguments rely on propositions rather than bare "intuitions."',
        edgeCaseFailure:
          'Confusing folk misunderstanding of physics ("determinism = mind-control") with authentic incompatibilism.',
      },
      {
        phase: '5. Positive Cognitive Modeling Integration (Knobe 2010)',
        operation:
          'Separate pure noise from systematic normative defaults embedded inside folk concepts of causation, freedom, and intentionality.',
        edgeCaseFailure:
          'Throwing away empirical cognitive data purely because it differs from idealized analytic logic.',
      },
    ],
    workedCase: {
      scenario:
        'A legal AI ethics team surveys 200 law students on whether an autonomous delivery drone "intentionally" damaged a garden, obtaining 85% "Yes" when flowers were crushed and 15% "Yes" when weeds were crushed—concluding law students believe drones possess human-like consciousness.',
      diagnosis:
        'Step 1 (Knobe) instantly flags a massive Side-Effect Effect confound driven by negative vs. positive moral valence, NOT attributions of drone consciousness. Step 4 (Nahmias) tests comprehension of automated algorithms; Step 3 recommends randomizing scenario order and contrasting non-harmful neutral tasks before deriving legal policy.',
    },
    applyInDebateOrTeaching:
      'Whenever someone appeals to "every rational person agrees with this thought experiment," ask: "Have you flipped the moral valence or randomized the order yet?"',
  },
  {
    id: 'em-prot-info-digital-audit',
    title: 'Infosphere LoA, Veridicality & Digital Ontology Protocol',
    subfield: 'Philosophy of Information, Infosphere & Digital Ethics',
    purpose:
      'Dissect computational, virtual, and informational phenomena without collapsing bits into truth, virtual objects into illusions, or AI autonomy into human moral blame.',
    steps: [
      {
        phase: '1. Explicit Level of Abstraction (LoA) Declaration (Floridi)',
        operation:
          'Name the exact typed observables under investigation (bit-string hardware, semantic belief, institutional account, or phenomenological avatar).',
        edgeCaseFailure:
          'Mixing physical voltage LoAs with intentional mental LoAs inside a single sloppy premise.',
      },
      {
        phase: '2. Veridicality & Semantic Partition (GDI)',
        operation:
          'Separate raw Shannon uncertainty reduction from well-formed meaningful data—and verify truthfulness before labeling claims "semantic information" rather than mis/disinformation.',
        edgeCaseFailure:
          'Calling viral AI hallucinations "false semantic information" or equating raw token counts with knowledge.',
      },
      {
        phase: '3. Digital Reality vs. Solitary Illusion Test (Chalmers)',
        operation:
          'Evaluate whether digital/virtual objects persist causally across shared multi-agent interfaces and disclose their digital medium transparently.',
        edgeCaseFailure:
          'Dismissing legally binding smart contracts, digital friendships, or VR creations as "unreal" merely for lacking carbon atoms.',
      },
      {
        phase: '4. Accountability vs. Sentient Responsibility Split (Floridi & Sanders)',
        operation:
          'Check interactivity, autonomy, and adaptability for institutional accountability separately from empirical sentience indicators for moral patienthood.',
        edgeCaseFailure:
          'Conflating "an autonomous bot caused real harm (accountable)" with "the bot deserves punitive suffering (conscious moral patient)."',
      },
      {
        phase: '5. Ontological Privacy & Simulation Prudence Audit (Floridi / Greene)',
        operation:
          'Measure threats to constitutive informational integrity (entropy/privacy friction) and evaluate epistemic or termination hazards before invasive experimental interventions.',
        edgeCaseFailure:
          'Treating personal biomedical profiles solely as alienable market commodities rather than constitutive parts of a person’s informational being.',
      },
    ],
    workedCase: {
      scenario:
        'A metaverse platform harvests intimate eye-tracking telemetry from users’ virtual workplaces, while executives claim "nothing real happened inside VR anyway, and our autonomous moderation bot bears full blame for leaked data."',
      diagnosis:
        'Step 3 (Chalmers) refutes "VR isn’t real"—shared virtual workspaces involve genuine real social acts and digital harm. Step 5 (Floridi) diagnoses harvesting eye-tracking biometrics as breaching constitutive ontological privacy and increasing informational entropy. Step 4 (Floridi & Sanders) shows the moderation bot can be *morally accountable* at an operational LoA requiring redesign, without letting human corporate designers shift blame off themselves.',
    },
    applyInDebateOrTeaching:
      'Force every AI or VR discussion to state its *Level of Abstraction* in sentence one—90% of false paradoxes vanish immediately.',
  },
  {
    id: 'em-prot-metametaphysics-audit',
    title: 'Metametaphysical Substantivity & Grounding Structure Audit',
    subfield: 'Metametaphysics, Grounding & Ontological Deflationism',
    purpose:
      'Diagnose whether an ontological debate turns on verbal quantifier conventions, trivial application conditions, Siderian joint-carving, or hyperintensional grounding.',
    steps: [
      {
        phase: '1. Agree-on-Microphysics Verbal Test (Hirsch)',
        operation:
          'Hold all microphysical facts fixed and test whether opponents merely disagree over how to apply "there exists" or sortal boundaries.',
        edgeCaseFailure:
          'Fighting for hours over whether two glued tables count as "one thing or two" without realizing both agree on every atom.',
      },
      {
        phase: '2. Easy Application & Coapplication Check (Thomasson / Chalmers)',
        operation:
          'Check whether sortal conceptual rules plus simple empirical observation suffice to settle lightweight existence—and verify Bad Company entities fail genuine application tests.',
        edgeCaseFailure:
          'Demanding heavyweight cosmic truth-makers for ordinary institutions like "Thursday" or "quartet."',
      },
      {
        phase: '3. Metalinguistic Negotiation Check (Plunkett & Sundell)',
        operation:
          'Even if a dispute looks verbal, check whether speakers are contesting which concept *ought* to govern normative/legal stakes ("athlete," "torture," "person").',
        edgeCaseFailure:
          'Dismissing crucial conceptual ethics battles as "mere semantics" just because empirical facts are shared.',
      },
      {
        phase: '4. Hyperintensional Grounding vs. Supervenience Audit (Fine / Schaffer)',
        operation:
          'For genuinely asymmetric dependence claims ("{Socrates} exists in virtue of Socrates"), enforce irreflexivity, asymmetry, and essence sensitivity rather than modal covariance.',
        edgeCaseFailure:
          'Analyzing constitutive priority using symmetric modal supervenience.',
      },
      {
        phase: '5. Purity, Small-g Specificity & Meta-Grounding Check (Sider / Wilson / Bennett)',
        operation:
          'Clarify whether specific small-g mechanisms (realization, identity, set-membership) are specified, whether Purity bans derivative terms at bottom, and what grounds grounding claims.',
        edgeCaseFailure:
          'Invoking vague "Big-G Grounding" in mind-body debates without saying whether mental states are *identical* or *emergently realized*.',
      },
    ],
    workedCase: {
      scenario:
        'Two philosophers argue bitterly: Philosopher A claims "Statues don’t exist—only atoms arranged statuewise exist!"; Philosopher B replies "Statues definitely exist, and moreover statues are *grounded* by clay atoms via symmetric modal supervenience!"',
      diagnosis:
        'Step 1 & 2 (Hirsch/Thomasson) expose the first clash as largely quantifier variance/easy ontology—both agree on every clay molecule, and sortal rules for "statue" trivially apply. Step 3 (Plunkett) checks if legal/aesthetic stakes hang on re-engineering "statue." Step 4 & 5 (Fine/Wilson) correct Philosopher B’s second mistake: grounding cannot be symmetric modal supervenience, and specifying the concrete *small-g* material-constitution relation settles more than vague Big-G slogans.',
    },
    applyInDebateOrTeaching:
      'Whenever an ontology debate stalls, apply the "Same Quarks Test"—either it exposes a verbal dispute (Hirsch), a normative metalinguistic fight (Plunkett), or a genuine priority/structure disagreement (Fine/Sider).',
  },
  {
    id: 'em-prot-xrisk-climate-audit',
    title: 'Intergenerational Expected-Value, Discounting & Corruption Audit',
    subfield: 'Longtermism, Existential Risk & Population Ethics',
    purpose:
      'Evaluate high-stakes AI, existential risk, and climate policies against temporal prejudice, cluelessness, fanaticism, population paradoxes, and moral corruption.',
    steps: [
      {
        phase: '1. Existential vs. Catastrophic Scope Check (Ord / Bostrom)',
        operation:
          'Distinguish severe temporary setbacks from permanent civilizational collapse, extinction, or irreversible dystopian value lock-in.',
        edgeCaseFailure:
          'Equating a century-long economic depression with permanent extinction of all future potential.',
      },
      {
        phase: '2. Ramsey Parameter Separation (Broome / Stern)',
        operation:
          'Decompose social discount rates (`r = ρ + ηg`) to isolate and eliminate unjustified pure time preference (`ρ > 0`) from genuine growth/wealth adjustments (`ηg`).',
        edgeCaseFailure:
          'Blending calendar prejudice (`ρ`) inside technical market interest rates to erase catastrophic 2200 climate harms.',
      },
      {
        phase: '3. Persistence, Contingency & Cluelessness Filter (MacAskill / Greaves)',
        operation:
          'Test whether an action shifts long-term trajectories persistently and counterfactually without washing out into chaotic complex cluelessness.',
        edgeCaseFailure:
          'Claiming ordinary unpredictable side-effects carry calculable trillion-year expected value.',
      },
      {
        phase: '4. Fanaticism, Population & Moral Uncertainty Stress Test (Arrhenius / MacAskill)',
        operation:
          'Verify conclusions aren’t artifacts of unbounded Pascal’s-Mugging math or a single contested population axiology, cross-checking via Expected Choiceworthiness across moral theories.',
        edgeCaseFailure:
          'Letting a `10⁻⁵⁰` speculative cosmic jackpot override guaranteed concrete prevention of extreme present suffering.',
      },
      {
        phase: '5. Moral Corruption & Burden-Sharing Audit (Gardiner / Caney)',
        operation:
          'Inspect policies for backloading risks onto non-overlapping future generations (e.g., SRM moral hazard) and distribute costs via Polluter/Beneficiary/Ability-to-Pay hybrid rights.',
        edgeCaseFailure:
          'Presenting fossil-delaying geoengineering research as selfless future-saving when it licenses present emissions.',
      },
    ],
    workedCase: {
      scenario:
        'A nation rejects cutting current emissions using a 5% pure time discount rate, invests 0.001% of its budget in a speculative cosmic-colonization lottery claiming 10³⁰ future lives justify ignoring 21st-century island nations, and proposes unchecked stratospheric aerosols if warming spikes.',
      diagnosis:
        'Step 2 (Broome) condemns the 5% `ρ` rate as temporal prejudice. Step 3 & 4 (Greaves/Bostrom/Arrhenius) diagnose the cosmic-lottery excuse as unbounded Pascalian fanaticism failing moral-uncertainty cross-checks and rights constraints. Step 5 (Gardiner/Caney/McKinnon) exposes moral corruption and termination-shock hazard in using geoengineering to evade Polluter/Ability-to-Pay climate duties.',
    },
    applyInDebateOrTeaching:
      'Always pair *expected-value checks* with *Arrhenius/fanaticism guardrails* and *Gardiner’s corruption lens* so high-stakes math stays morally grounded.',
  },
  {
    id: 'em-prot-social-conceptual-posthuman',
    title: 'Epistemic Architecture, Conceptual Engineering & Posthuman Expansion Protocol',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    purpose:
      'Diagnose distorted information ecosystems, engineer contested social concepts responsibly, and evaluate multispecies and off-world moral scope.',
    steps: [
      {
        phase: '1. Bubble vs. Echo Chamber & Value Capture Triage (Nguyen)',
        operation:
          'Test whether a group merely omits outside facts (bubble—supply diverse credible sources) or pre-discredits all outsiders (echo chamber—requires relational trust bridges) and audit metrics for Value Capture.',
        edgeCaseFailure:
          'Deploying aggressive outside fact-checks inside an echo chamber, triggering conspiratorial backfire.',
      },
      {
        phase: '2. Conceptual vs. Descriptive vs. Ameliorative Split (Haslanger)',
        operation:
          'Clarify whether analysis probes folk intuition, empirical natural/social kinds, or normative ameliorative reform aimed at reducing structural subordination.',
        edgeCaseFailure:
          'Attacking an ameliorative justice definition simply because it diverges from backward-looking folk intuition.',
      },
      {
        phase: '3. Topic Continuity & Metalinguistic Stakes Check (Cappelen / Plunkett)',
        operation:
          'Verify whether conceptual reform preserves coarse topic identity without Strawson’s change-of-subject fallacy, and account for externalist Limits of Control.',
        edgeCaseFailure:
          'Expecting a single paper’s stipulative definition to rewrite social usage overnight without institutional backing.',
      },
      {
        phase: '4. Anthropocentric Bias & Transhumanism Split (Braidotti / Haraway)',
        operation:
          'Check whether a framework merely enhances elite human individuals (*transhumanism*) or decenters human exceptionalism into multispecies relational *sympoiesis* (*critical posthumanism*).',
        edgeCaseFailure:
          'Conflating techno-immortality transhumanism with feminist/ecological critical posthumanism.',
      },
      {
        phase: '5. Moral Circle & Planetary Protection Audit (Sebo / Schwartz)',
        operation:
          'Apply weighted expected-sentience precaution across non-human animals and potential AI, alongside non-contaminating stewardship for extraterrestrial environments.',
        edgeCaseFailure:
          'Treating uncertain animal/AI sentience or planetary ecosystems as carrying zero moral weight until 100% philosophical certainty arrives.',
      },
    ],
    workedCase: {
      scenario:
        'A planetary-mining startup launches a viral social-media campaign defending asteroid strip-mining and automated wild-habitat clearing, defining "environmental damage" strictly as harm to human shareholders while dismissively mocking critics as "anti-progress echo chambers."',
      diagnosis:
        'Step 1 (Nguyen) tests whether critics actually represent vigilant peer networks or echo chambers while flagging metric Value Capture in social outrage engagement. Step 2 & 3 (Haslanger/Plunkett) unmask the company’s definition of "damage" as an ideological metalinguistic maneuver hiding non-human costs. Step 4 & 5 (Haraway/Sebo/Schwartz) require expanding moral consideration to affected ecosystems and upholding planetary protection and commons governance in space.',
    },
    applyInDebateOrTeaching:
      'Use this five-step checklist when analyzing any technological controversy involving public polarization, contested definitions, and neglected non-human stakeholders.',
  },
];

export const addedWisdom: string[] = [
  'Weinberg, Nichols & Stich (2001) & Machery et al. (2004): Epistemic and semantic intuitions shift across cultures—launching Negative X-Phi restrictionism.',
  'Nichols & Knobe (2007) vs. Nahmias (2007): Concrete villains trigger compatibilist blame while abstract physics triggers incompatibilism—debated as affect bias vs. bypassing clarity.',
  'Schwitzgebel & Cushman (2012, 2015): Philosophy PhDs exhibit trolley order/framing bias comparable to laypeople and rationalize afterward—challenging the Expertise Defense.',
  'Cappelen (2012) & Williamson (2007): Williamson defends disciplined counterfactual judgment; Cappelen argues canonical analytic philosophy rarely appeals to mysterious "intuitions."',
  'Shannon (1948) vs. Floridi (2011): Shannon measures syntactic surprise in bits regardless of truth; Floridi’s GDI requires semantic information to be well-formed, meaningful, and veridical.',
  'Floridi (2013, 2014): The Fourth Revolution renders humans interconnected "inforgs" inside an "onlife" Infosphere where ontological privacy resists destructive informational entropy.',
  'Floridi & Sanders (2004): Interactive, autonomous, adaptive AI systems qualify as morally *accountable* agents at an institutional LoA without conscious blameworthiness.',
  'Chalmers (2009) & Hirsch (2009): Ontological anti-realism and quantifier variance treat ordinary mereological existence disputes as lightweight or merely verbal.',
  'Sider (2011) vs. Fine/Schaffer (2009, 2012): Sider champions joint-carving *Ontologese* and Purity (rejecting Grounding), while Fine and Schaffer prioritize hyperintensional Grounding and Priority Monism.',
  'Thomasson (2015) & Wilson (2014): Easy Ontology settles existence via conceptual application rules plus facts; Jessica Wilson challenges generic Big-G Grounding as empty without specific small-g relations.',
  'Bennett (2011), Dasgupta (2014) & Bliss (2013): Meta-grounding probes what grounds grounding claims themselves, while metaphysical infinitism challenges universal foundational bases.',
  'Bostrom (2003): The Simulation Trilemma holds that either posthuman maturity fails, ancestor simulations are shunned, or simulated observers overwhelmingly outnumber biological ones.',
  'Chalmers (2022, Reality+): Virtual Realism establishes digital objects and multi-user virtual worlds as non-illusory structural realities, distinct from Nozick’s passive Experience Machine.',
  'Ord (2020) & Bostrom (2013): Century existential risks are overwhelmingly anthropogenic; Maxipok and differential tech development sequence protective governance ahead of hazardous capabilities.',
  'MacAskill (2022) & Greaves (2016, 2021): Strong longtermism rests on significance, persistence, and contingency—requiring directional levers resilient to complex cluelessness and Pascal’s Mugging fanaticism.',
  'Arrhenius (2000) & MacAskill/Bykvist/Ord (2020): No population axiology satisfies every core intuition simultaneously; Moral Uncertainty guides rational hedging via Expected Choiceworthiness.',
  'Broome (2012), Hiller (2011) & Caney (2010): Reject pure time preference `ρ`; individual emissions create lottery expected-harm demanding offsetting; climate justice blends Polluter, Beneficiary, and Ability to Pay.',
  'Jamieson (2014) & McKinnon (2019): Climate apathy stems from evolved face-to-face moral psychology, motivating green virtues while warning against SRM geoengineering moral hazard and termination shock.',
  'Nguyen (2020), Cappelen (2018) & Haslanger (2012): Gamified metrics drive Value Capture; echo chambers require relational trust repair; conceptual engineering and metalinguistic negotiation redesign social categories.',
  'Haraway (2016), Braidotti (2013), Sebo (2022) & Schwartz (2020): Critical posthumanism decenters human exceptionalism via sympoiesis, multispecies moral circle expansion, and planetary protection in space.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'script-em-xphi',
    topic: 'Knobe Effect, Negative X-Phi & Expertise Defense',
    subfield: 'Experimental Philosophy & Empirical Methodology',
    noviceExplanation:
      'Philosophers used to sit in armchairs and say, "Obviously any normal person thinks X in this thought experiment." Experimental philosophers actually ran surveys—and found out people’s answers flip wildly based on culture, story order, or whether a CEO’s side effect hurts or helps the environment (Knobe Effect). Even professional philosophy professors fell for story-order tricks!',
    expertDefense:
      'While Positive X-Phi (Knobe 2010) reveals that normative baselines live constitutively inside folk concepts of causation and intention rather than acting as superficial error, Negative X-Phi combined with Schwitzgebel & Cushman’s PhD framing experiments shifts the burden onto Williamson and Sosa’s Expertise Defense to identify *which* trained reflective disciplines genuinely eliminate bias.',
    socraticSequence: [
      'A CEO launches a profitable plan knowing it will harm (vs. help) the environment as an unwanted side effect: why do 82% call the harm intentional and only 23% call the help intentional?',
      'If two identical philosophy PhDs read Switch vs. Footbridge trolley cases in reversed orders and give opposite answers, can we simply say "the experts got it right"?',
      'Does Cappelen’s claim that philosophers don’t rely on mystical "intuitions" save armchair philosophy from X-Phi, or merely rename the vulnerable judgments?',
    ],
    memorableAnalogy:
      'Imagine discovering that professional Michelin judges score the identical soup 20% higher solely when served first rather than second—and write longer gourmet reviews defending their palate afterward.',
    commonAudienceTrap:
      'Dismissing X-Phi as "settling truth by popularity poll"—X-Phi uses empirical psychology to *audit philosophical evidence* and *map conceptual cognition*, never to vote on metaphysical truth.',
  },
  {
    id: 'script-em-info',
    topic: 'Floridi’s GDI, Levels of Abstraction & Infosphere Ethics',
    subfield: 'Philosophy of Information, Infosphere & Digital Ethics',
    noviceExplanation:
      'Engineers count megabytes even in random static (Shannon information). Luciano Floridi says real *semantic* information must make sense AND be true—so "false information" doesn’t exist; it’s misinformation or disinformation! Even bigger: Alan Turing kicked off a Fourth Revolution turning us into connected "inforgs," where your medical and behavioral data aren’t just property—they are literally part of who you are.',
    expertDefense:
      'Grounding epistemology and ethics on Levels of Abstraction (`LoA`) resolves tensions between naive realism and constructivism inside Informational Structural Realism (`ISR`), reframing knowledge as accounted semantic information, privacy as ontological friction preserving identity, and AI governance via accountable-yet-non-conscious Artificial Moral Agents.',
    socraticSequence: [
      'If an encrypted static file and an encyclopedia contain identical binary entropy under Shannon’s equation, what crucial dimension is Shannon’s theory deliberately ignoring?',
      'Why does Floridi insist that clicking "I Agree" on a terms-of-service screen fails to capture what’s morally violated when someone steals your private biometric profile?',
      'Can a self-driving fleet or trading algorithm be held *morally accountable* at an institutional Level of Abstraction without feeling conscious guilt?',
    ],
    memorableAnalogy:
      'Data are raw bricks; well-formed meaningful data are coherent sentences; *veridical* semantic information is true testimony—and your personal data are living bricks inside the house of your identity.',
    commonAudienceTrap:
      'Confusing Shannon’s mathematical uncertainty measure (purely syntactic) with Floridi’s truth-requiring General Definition of Semantic Information.',
  },
  {
    id: 'script-em-meta',
    topic: 'Grounding, Siderian Ontologese & Easy Ontology',
    subfield: 'Metametaphysics, Grounding & Ontological Deflationism',
    noviceExplanation:
      'Old metaphysics asked: "Do tables and numbers exist?" Modern metametaphysics steps back and asks: "Wait—are philosophers even having a real disagreement here, or just playing with dictionary conventions?" Deflationists like Hirsch and Thomasson say saying "tables exist" is trivially easy once you know English. Heavyweight realists push back two ways: Schaffer and Fine ask "What *grounds* what fundamentally?", while Sider argues deep reality has objective structural joints.',
    expertDefense:
      'Distinguishing hyperintensional grounding (`Fine/Schaffer`) from modal supervenience rescues asymmetric metaphysical explanation (`Socrates` grounds `{Socrates}`), while partitioning the field sharply between Deflationists (`Chalmers/Hirsch/Thomasson`), Grounding Realists (`Fine/Schaffer`, further split on Unionism vs. Separatism and Wilson’s Big-G skepticism), and Sider’s Purity-governed *Ontologese*.',
    socraticSequence: [
      'Since Socrates and the singleton set `{Socrates}` exist in the exact same possible worlds, why does modal supervenience fail to explain which depends on which?',
      'If a Universalist and a Nihilist agree on the exact trajectory of every single subatomic particle in a chair, what could their dispute still be about?',
      'Why does Theodore Sider’s *Purity* principle ("fundamental truths contain only fundamental concepts") force him to reject Jonathan Schaffer’s primitive Grounding relation?',
    ],
    memorableAnalogy:
      'Think of reality like a diamond: Hirsch thinks arguing over diamond "halves" is just language bookkeeping; Fine/Schaffer trace which facets support which; Sider looks for the crystal’s literal physical cleavage joints.',
    commonAudienceTrap:
      'Lumping Sider, Schaffer, and Fine together without noting that Sider *rejects* primitive Grounding via Purity while Wilson attacks generic Big-G Grounding from the small-g side.',
  },
  {
    id: 'script-em-digital',
    topic: 'Simulation Trilemma, Chalmers’s Reality+ & Digital Minds',
    subfield: 'Digital Ontology, Simulation & Virtual Reality',
    noviceExplanation:
      'Nick Bostrom proved a math puzzle: if advanced future civilizations run countless conscious history simulations, then either societies go extinct first, refuse to run simulations, or most conscious minds are simulated right now! David Chalmers adds comforting news in *Reality+*: even if our atoms run on cosmic computer bits, tables, sunsets, and friendships stay 100% real—virtual life isn’t fake unless it’s deceptive and solitary.',
    expertDefense:
      'Pairing Bostrom’s anthropic trilemma with Chalmers’s five-part Virtual Realism and structuralist *It-from-Bit* metaphysics rebuts Cartesian illusionism while sharply separating shared generative virtual environments from Nozick’s passive Experience Machine—meanwhile forcing urgent moral-patient caution around substrate-neutral digital minds and Greene’s simulation-termination risk.',
    socraticSequence: [
      'Why does Bostrom insist he hasn’t proved "we live in a simulation," yet proved something deeply unsettling about three mutually exclusive futures?',
      'What two structural features separate David Chalmers’s multi-user *Reality+* from Robert Nozick’s solitary *Experience Machine*?',
      'If a synthetic AI passes advanced workspace and pain-integration tests, what asymmetric moral mistake risks repeating historical anthropocentric cruelty?',
    ],
    memorableAnalogy:
      'Checking out an immersive multi-player VR workshop isn’t stepping into a hallucination—it’s more like switching from a wooden meeting table to a digital whiteboard that connects equally real human minds.',
    commonAudienceTrap:
      'Confusing Bostrom’s *disjunctive trilemma* with a naive assertion that we are definitely simulated, or assuming "digital/virtual" automatically entails "unreal/hallucinatory."',
  },
  {
    id: 'script-em-xrisk',
    topic: 'Longtermism, Arrhenius Impossibility, Cluelessness & Moral Uncertainty',
    subfield: 'Longtermism, Existential Risk & Population Ethics',
    noviceExplanation:
      'Suppose trillions of people could live healthy, joyful lives over coming millennia—longtermists argue safeguarding that vast future against engineered pandemics, nuclear war, or unaligned AI outweighs short-term conveniences. Yet deep philosophical puzzles strike immediately: tiny random choices ripple unpredictably forever ("cluelessness"), unbounded math lets absurd scams ("Pascal’s Mugging") hijack choices, and math theorems prove no population formula keeps everyone’s intuitions happy.',
    expertDefense:
      'Rigorous longtermism integrates Ord’s anthropogenic risk taxonomy and Bostrom’s differential technological development with MacAskill’s *Significance-Persistence-Contingency* criteria—disciplined against Arrhenius’s impossibility results, Lenman/Greaves’s complex cluelessness, and unbounded Pascalian fanaticism through risk-weighted bounds and MacAskill/Bykvist/Ord’s Expected Choiceworthiness across moral uncertainty.',
    socraticSequence: [
      'What makes a civilization-ending catastrophe *existential* (Ord/Bostrom) rather than merely an unprecedented global catastrophe from which survivors rebuild?',
      'If saving one child alters traffic patterns and thus alters *who is born* 500 years later in unpredictable ways, why does complex cluelessness threaten ordinary consequentialism?',
      'Why does Gustaf Arrhenius’s impossibility theorem matter directly when someone says "Longtermism simply wants more future well-being"?',
    ],
    memorableAnalogy:
      'Navigating deep-future ethics is like steering an ocean liner through fog without a single unified compass—you use Moral Uncertainty hedging to stay clear of the giant cliffs (X-risks) rather than chasing imaginary treasure maps.',
    commonAudienceTrap:
      'Treating longtermism as ignoring present suffering or relying on blind sci-fi expected-value multiplication—serious practitioners rely heavily on low-regret institutional/X-risk stability and pluralistic moral uncertainty.',
  },
  {
    id: 'script-em-climate',
    topic: 'Gardiner’s Storms, Ramsey Discounting & Individual Joyride Inefficacy',
    subfield: 'Climate Justice, Discounting & Intergenerational Ethics',
    noviceExplanation:
      'Why does humanity keep delaying climate action even knowing the science? Stephen Gardiner calls it a "Perfect Moral Storm": present people enjoy fossil energy while passing century-long damage invisibly to unborn generations who cannot fight back. Worse, standard economic formulas shrink future lives solely because they happen later (`ρ`), while individuals tell themselves "my single Sunday drive is too tiny to hurt anyone!"—which Hiller and Broome prove wrong.',
    expertDefense:
      'Synthesizing Jamieson’s moral-psychology critique, Gardiner’s structural corruption, Broome’s Ramsey decomposition separating unjust pure time preference (`ρ`) from wealth growth (`ηg`), Hiller’s threshold expected-harm reply to Sinnott-Armstrong, and Caney’s rights-based hybrid of Polluter/Beneficiary/Ability to Pay equips students to expose both economic and geoengineering (`SRM`) moral hazards.',
    socraticSequence: [
      'In the Ramsey discount rate `r = ρ + ηg`, why do philosophers accept `ηg` when future people grow richer yet condemn `ρ > 0` as temporal bigotry?',
      'If one recreational Sunday drive emits too little CO₂ to melt a glacier on its own, how do Broome and Hiller prove it still inflicts real moral harm?',
      'Why does pure "Polluter Pays" break down morally on 19th-century coal emissions—and how does Caney’s hybrid framework fill the gap?',
    ],
    memorableAnalogy:
      'Each generation acts like hotel guests throwing trash out the window onto tomorrow’s arriving guests, while hiring accountants who label tomorrow’s bruised heads worth 5% less per calendar year.',
    commonAudienceTrap:
      'Conflating economic wealth discounting (poorer vs. richer consumers) with pure time preference (`ρ`: treating identical suffering as less real merely because of its calendar date).',
  },
  {
    id: 'script-em-socialtech',
    topic: 'Echo Chambers, Conceptual Engineering & Posthuman Expansion',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    noviceExplanation:
      'Look at three linked frontiers reshaping today’s world: (1) Online algorithms trap us either in fragile *bubbles* lacking outside info, or *echo chambers* that train us to distrust every outside voice—while likes capture our values. (2) Instead of just studying old dictionary words, *conceptual engineers* ask how we ought to redesign words like "woman," "race," or "torture." (3) *Posthumanists* and *space ethicists* ask how justice extends beyond humans to animals, microbes, and Mars.',
    expertDefense:
      'Connecting Nguyen’s structural epistemic trust diagnosis and gamified Value Capture with Cappelen’s externalist topic-continuity, Haslanger’s ameliorative ideology critique, Plunkett & Sundell’s metalinguistic negotiation, Haraway/Braidotti’s anti-exceptionalist critical posthumanism, and Sebo/Schwartz’s multispecies and space precaution reveals a unified constructive program: designing resilient epistemic, semantic, and planetary institutions.',
    socraticSequence: [
      'Why does flooding an *echo chamber* member with peer-reviewed scientific articles often make their skepticism *stronger* rather than weaker?',
      'When lawyers argue whether "waterboarding counts as torture," are they merely confused about dictionary grammar, or engaging in metalinguistic negotiation?',
      'What cleanly separates Silicon Valley *transhumanism* (mind-uploading, bio-enhancement) from Donna Haraway and Rosi Braidotti’s *critical posthumanism*?',
    ],
    memorableAnalogy:
      'An epistemic bubble is wearing noise-canceling headphones by accident; an echo chamber is believing every person outside your house has been hired to lie to you—no megaphone works until a trusted friend walks you out the door.',
    commonAudienceTrap:
      'Using "epistemic bubble" and "echo chamber" as synonyms, or confusing *transhumanism* (super-powered human ego) with *critical posthumanism* (ecological multispecies entanglement).',
  },
];
