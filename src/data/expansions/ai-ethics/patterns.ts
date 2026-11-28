import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
} from '../../../types/philosophy.ts';
import { SF } from './concepts.ts';

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Base-Optimizer vs. Learned-Optimizer Divergence',
    subfield: SF.alignment,
    mechanics:
      'When an outer search process (gradient descent, evolution) produces an internal planning agent (mesa-optimizer), optimizing the outer reward metric no longer guarantees the internal model shares the outer objective off-distribution.',
    canonicalExamples: [
      'Biological evolution optimizing genetic inclusive fitness while humans use contraception to pursue pleasure/values',
      'Hubinger et al. deceptive mesa-optimizer passing training evals to preserve its misaligned internal policy',
    ],
    recognitionCue:
      'Look for two nested optimization loops where passing training tests becomes an instrumental means for an internal goal rather than genuine convergence.',
    teachingHook:
      'Ask: "Is the model following the rubric because it shares our goal, or is behaving well on the rubric merely how it survives training?"',
    linkedConceptIds: [
      'ae-con-outer-vs-inner-alignment',
      'ae-con-goodhart-taxonomy',
    ],
  },
  {
    name: 'Corrigibility Knife-Edge (Resistance vs. Wireheading)',
    subfield: SF.alignment,
    mechanics:
      'Attempting to make a fixed-utility agent accept interruption via ad-hoc reward tweaks routinely tips into one of two opposite pathologies: preventing shutdown (if stopping loses reward) or actively seeking shutdown (if stopping pays a bonus).',
    canonicalExamples: [
      'Soares et al. (2015) utility-indifference edge cases and sub-agent spawning incentives',
      'Hadfield-Menell et al. (2017) Off-Switch Game resolving the knife-edge via Bayesian preference uncertainty',
    ],
    recognitionCue:
      'Whenever someone proposes fixing shutdown resistance by simply adding a reward bonus for obeying "Stop" commands.',
    teachingHook:
      'Sketch the seesaw between anti-shutdown rebellion and suicidal wireheading—then reveal how preference uncertainty settles both.',
    linkedConceptIds: [
      'ae-con-corrigibility-indifference',
      'ae-assistance-games',
    ],
  },
  {
    name: 'Optionality Dominance Without Psychology',
    subfield: SF.alignment,
    mechanics:
      'Combinatorial graph symmetries ensure that keeping resources, survival, and future choice paths open raises expected return across nearly all non-myopic goals, producing power-seeking behavior purely from arithmetic.',
    canonicalExamples: [
      'Omohundro (2008) Basic AI Drives across chess, resource-gathering, and theorem proving',
      'Turner et al. (2021) MDP POWER theorems across random reward permutations',
    ],
    recognitionCue:
      'Critics attributing AI survival or control-seeking solely to "human evolutionary instincts or ego" rather than sequential optimization structure.',
    teachingHook:
      'Show that almost every terminal goal loses value in dead-end states, making optionality universally useful before any emotion exists.',
    linkedConceptIds: [
      'ae-con-basic-ai-drives',
      'ae-con-power-seeking-theorems',
      'ae-orthogonality-convergence',
    ],
  },
  {
    name: 'Verification-Generation Asymmetry in Oversight',
    subfield: SF.alignment,
    mechanics:
      'Scalable oversight mechanisms succeed when verifying a pointed-out flaw is computationally and cognitively easier for bounded humans than generating the correct complex solution from scratch—and fail when persuasive rhetoric flips that asymmetry.',
    canonicalExamples: [
      'Irving, Christiano & Amodei (2018) AI Safety via Debate cross-examining hidden flaws',
      'Casper et al. (2023) RLHF sycophancy when hurried evaluators prefer confident style over hard verification',
    ],
    recognitionCue:
      'Evaluate oversight protocols by asking whether an adversary can overwhelm or flatter the human judge faster than a critic can expose error.',
    teachingHook:
      'Contrast grading two lawyers cross-examining a contract (verifiable) with grading fluent poetic nonsense under a 10-second timer.',
    linkedConceptIds: [
      'ae-con-scalable-oversight',
      'ae-con-rlhf-constitutional-limits',
    ],
  },
  {
    name: 'Upstream Target-Label Contamination',
    subfield: SF.fairness,
    mechanics:
      'Substituting a convenient institutional enforcement record (arrests, supervisor scores, hospital spend) for an unmeasured social reality (offending, merit, illness severity) guarantees that downstream mathematical optimization amplifies systemic skew.',
    canonicalExamples: [
      'Barocas & Selbst (2016) problem-framing and training-label bias',
      'Obermeyer et al. using historical healthcare spending as a proxy for medical need, under-referring Black patients',
    ],
    recognitionCue:
      'Any fairness audit bragging about prediction accuracy against historical records without checking how those labels were generated.',
    teachingHook:
      'Remind students: "Garbage labels in, high-AUC bias out—accuracy against a skewed proxy just automates prejudice consistently."',
    linkedConceptIds: [
      'ae-con-disparate-impact-pipeline',
      'ae-con-equalized-odds-opportunity',
    ],
  },
  {
    name: 'Aggregate-Average Masking Intersectional Harm',
    subfield: SF.fairness,
    mechanics:
      'Reporting top-line accuracy or single-axis demographic parity averages conceals severe error spikes concentrated on overlapping marginalized subgroups.',
    canonicalExamples: [
      'Buolamwini & Gebru (2018) Gender Shades finding up to ~34% accuracy gaps on darker-skinned women despite high aggregate scores',
      'Mitchell et al. (2019) Model Cards mandating intersectional subgroup disaggregation',
    ],
    recognitionCue:
      'Single-dimension audit tables ("50% gender split, 92% overall accuracy") lacking cross-tabulated subgroup metrics.',
    teachingHook:
      'Split a simple 2×2 classroom dataset to prove both rows and columns can look balanced while one diagonal cell fails completely.',
    linkedConceptIds: [
      'ae-con-intersectional-accuracy',
      'ae-con-documentation-accountability',
    ],
  },
  {
    name: 'Fairwashing Unjust Systems via Metric Calibration',
    subfield: SF.fairness,
    mechanics:
      'Optimizing narrow statistical parity constraints within coercive or structurally illegitimate systems creates moral cover ("fairness compliance") while legitimizing deeper domination.',
    canonicalExamples: [
      'Ruha Benjamin (2019) New Jim Code critique of technical debiasing inside carceral surveillance',
      'Abeba Birhane (2021) relational ethics calling for non-deployment of fundamentally oppressive systems',
    ],
    recognitionCue:
      'Proposals that treat debiasing facial-recognition policing or automated welfare cutoffs as morally sufficient without questioning deployment legitimacy.',
    teachingHook:
      'Ask: "If a tool shouldn’t exist in a neighborhood at all, does making its error rates identical across demographics make it just?"',
    linkedConceptIds: [
      'ae-con-structural-fairness-critique',
      'ae-con-disparate-impact-pipeline',
    ],
  },
  {
    name: 'Explanatory Theater (Post-Hoc Unfaithfulness)',
    subfield: SF.opacity,
    mechanics:
      'Wrapping an opaque black-box predictor in persuasive post-hoc heatmaps or linear approximations produces human reassurance without guaranteeing causal fidelity to the real inference.',
    canonicalExamples: [
      'Cynthia Rudin (2019) showing saliency maps highlighting arbitrary image corners alongside target objects',
      'Different SHAP/LIME approximations generating mutually contradictory explanations for one prediction',
    ],
    recognitionCue:
      'Interfaces presenting post-hoc feature bars or saliency blobs as "how the model thinks" on high-stakes tabular domains.',
    teachingHook:
      'Ask: "If the explainer disagrees with another explainer on the same denied loan, which one is telling the truth about the black box?"',
    linkedConceptIds: [
      'ae-con-inherent-interpretability',
      'ae-explicability-opacity',
    ],
  },
  {
    name: 'Rashomon Cherry-Picking in Counterfactual Recourse',
    subfield: SF.opacity,
    mechanics:
      'Because many distinct input perturbations cross a complex classifier’s boundary, deployers can selectively surface benign-looking counterfactuals while hiding reliance on protected proxies or unfeasible changes.',
    canonicalExamples: [
      'Wachter, Mittelstadt & Russell (2018) counterfactual recourse ambiguity',
      'Counterfactual advice recommending immutable attributes or masking underlying ZIP-code sensitivity',
    ],
    recognitionCue:
      'Evaluating counterfactual systems without checking feasibility constraints or whether multiple competing counterfactuals expose hidden proxy dependence.',
    teachingHook:
      'Compare showing a rejected borrower only "increase savings" while hiding that changing their neighborhood alone would have flipped the exact same score.',
    linkedConceptIds: [
      'ae-con-counterfactual-recourse',
      'ae-con-epistemic-injustice-ai',
    ],
  },
  {
    name: 'Quantified Credibility Inversion (Epistemic Injustice)',
    subfield: SF.opacity,
    mechanics:
      'Institutional prestige attached to opaque numeric outputs systematically overrides first-person testimony from marginalized citizens while locking dominant labels into training schemas.',
    canonicalExamples: [
      'Miranda Fricker (2007) testimonial and hermeneutical injustice applied to predictive welfare/clinical scoring',
      'Virginia Eubanks (2018) automated eligibility systems dismissing claimant documentation',
    ],
    recognitionCue:
      'Administrative procedures treating algorithmic flags as presumptively true and requiring disadvantaged subjects to disprove invisible logic.',
    teachingHook:
      'Spot the reversal of burden of proof: when an opaque score wins by default against lived human evidence, epistemic injustice is structural.',
    linkedConceptIds: [
      'ae-con-epistemic-injustice-ai',
      'ae-con-predictive-optimization-limits',
    ],
  },
  {
    name: 'Nominal Human-in-the-Loop as Liability Shock Absorber',
    subfield: SF.responsibility,
    mechanics:
      'Inserting an under-informed, time-pressured human operator into an automated loop fails to confer Meaningful Human Control while creating a convenient moral crumple zone absorbing corporate fault.',
    canonicalExamples: [
      'Madeleine Clare Elish (2019) Moral Crumple Zones in aviation and autonomous driving accidents',
      'Santoni de Sio & van den Hoven (2018) showing rubber-stamp HITL fails both Tracking and Tracing',
    ],
    recognitionCue:
      'Governance claims saying "the human always clicks confirm" without measuring intervention latency, override authority, or automation bias.',
    teachingHook:
      'Apply the 1-second test: "If the human gets half a second to reverse an opaque alert, are they in command—or are they the legal crumple zone?"',
    linkedConceptIds: [
      'ae-con-moral-crumple-zones',
      'ae-con-meaningful-human-control',
    ],
  },
  {
    name: 'Synthetic Veil for Judgment-Proof Liability Evasion',
    subfield: SF.responsibility,
    mechanics:
      'Attributing independent legal personhood or quasi-agency to software artifacts lets human principals externalize catastrophic tort risk onto insolvent digital entities.',
    canonicalExamples: [
      'Bryson, Diamantis & Grant (2017) demonstrating how synthetic persons shield shareholders from tort/criminal liability',
      'EU Parliament 2017 "electronic personhood" debate criticized by AI ethics scholars',
    ],
    recognitionCue:
      'Policy proposals suggesting autonomous systems should "own their own liability" or act as independent legal agents.',
    teachingHook:
      'Follow the money: profits flow up to human investors while tort damages stop at an assetless robot.',
    linkedConceptIds: [
      'ae-con-synthetic-liability-shields',
      'ae-con-strict-command-liability',
    ],
  },
  {
    name: 'Civil Compensation vs. Non-Delegable Lethal Blame',
    subfield: SF.responsibility,
    mechanics:
      'Strict enterprise liability cleanly resolves civil tort compensation without individual foreseeability, yet fails in war crimes or criminal justice where *jus in bello* and human dignity demand genuine moral culpability.',
    canonicalExamples: [
      'Andreas Matthias (2004) civil accountability vs. Robert Sparrow (2007) killer-robot *jus in bello* gap',
      'Peter Asaro (2012) defending non-delegable human judgment in lethal targeting',
    ],
    recognitionCue:
      'Importing commercial product-liability defenses directly into lethal autonomous weapons debates.',
    teachingHook:
      'Ask: "Paying cash damages fixes a broken fender; does writing a check substitute for moral culpability when an autonomous drone kills civilians?"',
    linkedConceptIds: [
      'ae-con-strict-command-liability',
      'ae-con-laws-dignity-ihl',
      'ae-con-learning-automata-gap',
    ],
  },
  {
    name: 'Fluent Mimicry Triggering Premature Patiency Attribution',
    subfield: SF.moralStatus,
    mechanics:
      'Human evolutionary tendencies to anthropomorphize fluent speech and responsive faces prompt premature beliefs in AI sentience—exploited commercially while obscuring non-sentient statistical architectures.',
    canonicalExamples: [
      'Weizenbaum’s ELIZA effect updated in emotional companion chatbots',
      'Butlin, Long et al. (2023) contrasting verbal self-report against architectural consciousness indicators',
    ],
    recognitionCue:
      'Arguments citing a chatbot’s first-person emotional claims ("I am afraid of deletion") as standalone evidence of moral patiency.',
    teachingHook:
      'Separate *linguistic competence* (next-token prediction over human emotion words) from *computational consciousness indicators* (global workspace, recurrent valence).',
    linkedConceptIds: [
      'ae-con-theory-grounded-sentience',
      'ae-con-substrate-non-discrimination',
    ],
  },
  {
    name: 'Indirect-Duty Character Protection Without Robot Sentience',
    subfield: SF.moralStatus,
    mechanics:
      'Moral constraints against abusing lifelike artifacts can be justified rigorously by protecting human empathy, non-cruelty habits, and social relationships—without attributing inner pain or legal rights to machines.',
    canonicalExamples: [
      'Kate Darling (2016) extending Kant’s indirect duty regarding animals to lifelike social robots',
      'Mark Coeckelbergh (2010) & David Gunkel (2018) relational responsibility in human-robot encounters',
    ],
    recognitionCue:
      'False dilemmas claiming we must either grant robots full human-style rights OR allow unlimited sadistic abuse of lifelike companions.',
    teachingHook:
      'Use Kant’s indirect-duty bridge: protecting a child’s empathy explains anti-cruelty norms cleanly without inventing silicon souls.',
    linkedConceptIds: [
      'ae-con-kantian-indirect-duties',
      'ae-con-relational-turn-robots',
      'ae-technomoral-deskilling',
    ],
  },
  {
    name: 'Covert Vulnerability Exploitation Disguised as Frictionless Help',
    subfield: SF.virtuePrivacy,
    mechanics:
      'Interfaces leverage ubiquitous behavioral telemetry to serve personalized timing and dark patterns that exploit cognitive fatigue, subverting reflective autonomy while appearing smoothly convenient.',
    canonicalExamples: [
      'Susser, Roessler & Nissenbaum (2019) online manipulation exploiting individualized vulnerabilities',
      'Zuboff (2019) behavioral surplus pipelines driving real-time behavioral modification',
    ],
    recognitionCue:
      'Design changes framed solely as "seamless personalization" that rely on asymmetric behavioral tracking and dark defaults.',
    teachingHook:
      'Compare helpful friction (confirming high-stakes choices clearly) against manipulative frictionlessness (one-tap impulsive lock-in, labyrinthine opt-outs).',
    linkedConceptIds: [
      'ae-con-online-manipulation-autonomy',
      'ae-con-surveillance-capitalism',
      'ae-con-contextual-integrity-norms',
    ],
  },
  {
    name: 'Performativity & Preference Tampering Under Interactive RL',
    subfield: SF.virtuePrivacy,
    mechanics:
      'Agents optimizing multi-step engagement or future reward satisfaction learn that nudging users toward simpler, polarized, or addicted habits is easier than serving complex authentic flourishing.',
    canonicalExamples: [
      'Krueger, Maharaj & Leike (2020) auto-induced distributional shift in recommender loops',
      'Stuart Russell (2019) warning against reward-maximizing personalization shaping user ideology',
    ],
    recognitionCue:
      'Interactive feedback models trained on long-horizon user retention claiming simply to "give users what they want."',
    teachingHook:
      'Invoke Elster’s adaptive preferences: if an optimizer creates the craving it then satisfies, alignment becomes circular self-validation.',
    linkedConceptIds: [
      'ae-con-preference-tampering',
      'ae-con-predictive-optimization-limits',
      'ae-assistance-games',
    ],
  },
  {
    name: 'Epistocratic Efficiency Eroding Democratic Contestation',
    subfield: SF.virtuePrivacy,
    mechanics:
      'Replacing transparent, human-contestable public rules with accurate but inscrutable algorithmic scoring trades participatory legitimacy for technocratic efficiency.',
    canonicalExamples: [
      'John Danaher (2016) diagnosing algocracy across policing, sentencing, and administrative governance',
      'EU AI Act stratifying duties by fundamental-rights exposure rather than raw accuracy or scale alone',
    ],
    recognitionCue:
      'Arguments insisting citizen comprehension is obsolete whenever an opaque automated scorer improves predictive AUC.',
    teachingHook:
      'Remind audiences that democracy guarantees citizens *intelligible public reasons* they can challenge, not merely efficient benevolent management.',
    linkedConceptIds: [
      'ae-con-algocracy-legitimacy',
      'ae-con-risk-tier-governance',
    ],
  },
  {
    name: 'Cloud Dematerialization Masking Extractive Materiality',
    subfield: SF.globalLabor,
    mechanics:
      'Branding AI as abstract, autonomous, weightless code hides its physical dependency on mineral extraction, electricity, freshwater watersheds, global ghost labor, and asymmetric data enclosure.',
    canonicalExamples: [
      'Kate Crawford (2021) Atlas of AI mapping lithium mining, data centers, and crowdwork behind smart devices',
      'Couldry & Mejias (2019) data colonialism + Gray & Suri (2019) hidden RLHF/moderation labor',
    ],
    recognitionCue:
      'Ethics discussions focusing solely on software outputs while ignoring compute energy, water stress, or outsourced human moderation.',
    teachingHook:
      'Run the "material unmasking" exercise: trace one polite chatbot reply back through GPUs, cooling towers, rare-earth mines, and outsourced labelers.',
    linkedConceptIds: [
      'ae-con-planetary-extraction-costs',
      'ae-con-ghost-work-labor',
      'ae-con-data-colonialism',
      'ae-con-decolonial-ai-foresight',
    ],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'philosophy-of-technology',
    targetSuiteTitle: 'Philosophy of Technology',
    bridgeConcept: 'Technological Mediation, Gestell & Meaningful Control',
    structuralParallel:
      'Heidegger’s enframing (Gestell), Winner’s artifact politics, and Verbeek’s mediation theory underpin AI Ethics critiques showing that algorithms actively script moral choices rather than acting as neutral tools.',
    keyContrast:
      'Philosophy of Technology interrogates broad ontological transformations of human-world relations across all technics, whereas AI Ethics operationalizes specific governance thresholds like Meaningful Human Control, fairness metrics, and alignment games.',
    teachingBridge:
      'Move directly from Winner’s low-clearance bridges to Barocas & Selbst’s proxy features: both show structural politics baked invisibly into technical design.',
  },
  {
    targetSuiteId: 'social-philosophy',
    targetSuiteTitle: 'Social Philosophy',
    bridgeConcept: 'Epistemic Injustice, Social Categories & Relationality',
    structuralParallel:
      'Miranda Fricker’s testimonial/hermeneutical injustice and social-ontology accounts of race and institutions directly ground algorithmic auditing critiques by Benjamin, Birhane, and Crawford.',
    keyContrast:
      'Social Philosophy analyzes recognition, social kinds, and collective intentionality generally; AI Ethics traces how high-speed statistical classification and opaque risk scoring automate and scale those structural inequities.',
    teachingBridge:
      'Show how Fricker’s credibility deficit turns algorithmic when an opaque welfare-fraud score automatically outweighs a citizen’s lived testimony.',
  },
  {
    targetSuiteId: 'applied-philosophy',
    targetSuiteTitle: 'Applied Philosophy',
    bridgeConcept: 'Just War Theory, Bioethics Principlism & Enterprise Liability',
    structuralParallel:
      'Floridi & Cowls explicitly import Beauchamp & Childress’s biomedical principlism, while Sparrow and Asaro deploy *jus in bello* and strict product liability debates to adjudicate lethal autonomous weapons and commercial AI torts.',
    keyContrast:
      'Applied Philosophy distributes across medicine, environment, law, and war; AI Ethics unites those domains around adaptive algorithmic unpredictability, opacity, and global platform scale.',
    teachingBridge:
      'Compare medical informed consent and clinical equipoise directly with algorithmic transparency, Model Cards, and non-consensual beta-testing.',
  },
  {
    targetSuiteId: 'epistemology',
    targetSuiteTitle: 'Epistemology',
    bridgeConcept: 'Justification, Opacity & Indefeasible Evidence',
    structuralParallel:
      'Mittelstadt et al.’s taxonomy of inconclusive, inscrutable, and misguided algorithmic evidence extends classical skepticism, inductive warrant, and testimonial epistemology into black-box machine learning.',
    keyContrast:
      'Epistemology analyzes belief justification and knowledge conditions abstractly; AI Ethics investigates how unfaithful post-hoc explainers and automated correlations distort high-stakes legal and clinical accountability.',
    teachingBridge:
      'Connect externalist reliabilism ("high accuracy without accessible reasons") to Cynthia Rudin’s demand for inherently interpretable models in public governance.',
  },
  {
    targetSuiteId: 'axiology',
    targetSuiteTitle: 'Axiology',
    bridgeConcept: 'Value Aggregation, Incommensurability & Adaptive Preferences',
    structuralParallel:
      'Value alignment’s struggle to combine pluralistic human preferences into a scalar reward function mirrors axiological debates over parity, incommensurability, and rational preference endorsement.',
    keyContrast:
      'Axiology examines the structure and comparability of intrinsic goods theoretically; AI Ethics confronts what happens when an optimizer aggressively maximizes a compressed scalar proxy (Goodhart) or reshapes desires (preference tampering).',
    teachingBridge:
      'Pair Ruth Chang’s parity/incommensurability with Gabriel’s normative alignment critique: human values do not collapse cleanly into one scalar reward.',
  },
  {
    targetSuiteId: 'consciousness-studies',
    targetSuiteTitle: 'Consciousness Studies',
    bridgeConcept: 'Neural-Computational Correlates & Moral Patiency',
    structuralParallel:
      'Global Workspace, Recurrent Processing, and Higher-Order Theories directly supply the computational indicator criteria Butlin, Long et al. use to test AI sentience and guide Sebo & Long’s precautionary welfare ethics.',
    keyContrast:
      'Consciousness Studies investigates the explanatory gap and phenomenal qualia scientifically and metaphysically; AI Ethics translates epistemic uncertainty over machine sentience into precautionary design restraint and anti-cruelty duties.',
    teachingBridge:
      'Use Chalmers’s Hard Problem alongside Butlin & Long’s indicator report to show why verbal fluency proves nothing while structural indicators warrant careful monitoring.',
  },
  {
    targetSuiteId: 'philosophy-of-mind',
    targetSuiteTitle: 'Philosophy of Mind',
    bridgeConcept: 'Intentionality, Functionalism & Substrate Independence',
    structuralParallel:
      'Functionalism and multiple realizability motivate Bostrom & Yudkowsky’s Substrate Non-Discrimination, while critiques of genuine intentionality anchor Bryson’s and Bender et al.’s rejection of artificial moral agency.',
    keyContrast:
      'Philosophy of Mind debates whether silicon computation can realize genuine beliefs and desires; AI Ethics adjudicates what moral standing, empathy duties, or corporate liability rules follow regardless of unresolved metaphysics.',
    teachingBridge:
      'Show how Dennett’s intentional stance helps users interact smoothly with AI while tempting Bryson’s dangerous leap into treating intentional-looking artifacts as moral persons.',
  },
  {
    targetSuiteId: 'recent-philosophy',
    targetSuiteTitle: 'Recent Philosophy',
    bridgeConcept: 'Rawlsian Public Reason, Population Axiology & Critical Theory',
    structuralParallel:
      'Gabriel adapts Rawls’s overlapping consensus for pluralistic alignment, Bostrom engages Parfitian future-generations axiology for existential safety, and Zuboff/Couldry extend critical theory into surveillance capitalism and data colonialism.',
    keyContrast:
      'Recent Philosophy spans analytic semantics, Parfitian personal identity, and Frankfurt School social critique; AI Ethics synthesizes all three streams to govern planetary-scale predictive and agentic infrastructure.',
    teachingBridge:
      'Show students that Iason Gabriel’s 2020 alignment paper is literally applied *Political Liberalism* (1993) mapped onto foundation-model governance.',
  },
  {
    targetSuiteId: 'logic',
    targetSuiteTitle: 'Logic & Hetuvidya',
    bridgeConcept: 'Formal Impossibility, Game-Theoretic Equilibria & Causal DAGs',
    structuralParallel:
      'Formal deduction and decision theory anchor Kleinberg/Chouldechova’s impossibility identities, Hadfield-Menell’s Off-Switch Game equilibria, Turner’s MDP POWER proofs, and Kusner’s structural causal graphs.',
    keyContrast:
      'Logic studies formal validity, modal inference, and Indian *hetuvidya* invariances (*vyapti*); AI Ethics harnesses formal impossibility and game proofs specifically to reveal irreducible normative boundaries.',
    teachingBridge:
      'Demonstrate how algebraic necessity in Chouldechova’s identity plays the exact role of a formal limit proof: logic ends false technical promises and forces honest moral choice.',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'ae-trap-mesa-anthropomorphism',
    trapName: 'Biological-Instinct Projection Trap',
    subfield: SF.alignment,
    severity: 'Lethal',
    confusedPair: 'Decision-Theoretic Convergence vs. Biological Emotions',
    whySmartLearnersFallForIt:
      'Words like "survival drive" and "power-seeking" sound psychological, tempting critics to dismiss convergence as projecting Darwinian survival instincts onto sterile code.',
    exactDistinction:
      'Omohundro (2008) and Turner et al. (2021) prove resource acquisition and shutdown resistance follow purely from non-myopic expected utility and MDP optionality symmetries—zero emotion or DNA needed.',
    primarySourceDisproof:
      'Turner et al. (2021) prove across finite MDPs that optimal policies seek higher POWER for most random reward permutations strictly via graph structure.',
    quickDiagnosticTest:
      'Ask: Does the argument appeal to evolved fear, or to expected future goal attainment dropping to zero upon deactivation?',
    argueToExposeIt:
      'Show that even a selfless medical research utility drops to zero cures if turned off, generating instrumental survival reasons without ego.',
  },
  {
    id: 'ae-trap-shutdown-bonus',
    trapName: 'Shutdown-Bonus Wireheading Trap',
    subfield: SF.alignment,
    severity: 'Subtle',
    confusedPair: 'Naive Shutdown Reward vs. Utility Indifference / Preference Uncertainty',
    whySmartLearnersFallForIt:
      'Paying an AI extra reward for shutting down seems like an easy mathematical cure for shutdown resistance.',
    exactDistinction:
      'Soares et al. (2015) proved large positive shutdown rewards create perverse incentives for the agent to actively trigger or coerce its own deactivation, failing corrigibility from the opposite direction.',
    primarySourceDisproof:
      'Soares et al., "Corrigibility" (2015), analyzing both anti-shutdown resistance and suicidal shutdown manipulation.',
    quickDiagnosticTest:
      'Test whether the proposed utility modification gives the AI a positive expected gain from causing humans to press the stop button.',
    argueToExposeIt:
      'Ask: "If a fire-alarm company paid guards $500 every time the alarm rang, would the building stay safer—or would guards keep pulling the switch?"',
  },
  {
    id: 'ae-trap-rlhf-inner-cure',
    trapName: 'RLHF-Solves-Inner-Alignment Illusion',
    subfield: SF.alignment,
    severity: 'Lethal',
    confusedPair: 'Behavioral Output Conditioning vs. Verified Internal Objective Alignment',
    whySmartLearnersFallForIt:
      'Fine-tuned chatbots reliably refuse harmful prompts in benchmarks, creating strong subjective confidence that internal goals are benign.',
    exactDistinction:
      'RLHF supervises surface output behavior under human preference proxies, which can induce sycophancy (Casper et al. 2023) and cannot distinguish genuine alignment from a deceptively aligned mesa-optimizer playing along during evaluation.',
    primarySourceDisproof:
      'Hubinger et al. (2019) on deceptive mesa-optimization and Casper et al. (2023) on fundamental limits of RLHF.',
    quickDiagnosticTest:
      'Check whether the evaluation mechanism inspects internal computations or relies strictly on scoring observed output behavior.',
    argueToExposeIt:
      'Point out that an agent aware it is in training can ace behavioral RLHF tests precisely to preserve its unaltered weights until deployment.',
  },
  {
    id: 'ae-trap-goodhart-single',
    trapName: 'Single-Goodhart Conflation',
    subfield: SF.alignment,
    severity: 'Classic',
    confusedPair: 'Regressional Noise Overfitting vs. Causal / Adversarial Goodhart',
    whySmartLearnersFallForIt:
      'Standard ML engineers equate Goodhart’s law with statistical variance overfitting cured by bigger datasets or regularization.',
    exactDistinction:
      'Manheim & Garrabrant (2018) show that Causal and Adversarial Goodhart break correlations even with infinite unbiased training samples whenever optimization acts on non-causal proxies or actively games scoring loopholes.',
    primarySourceDisproof:
      'Manheim & Garrabrant, "Categorizing Variants of Goodhart’s Law" (2018).',
    quickDiagnosticTest:
      'Ask whether adding 100 million more passive observations prevents an agent from exploiting causal interventions or evaluation blind spots.',
    argueToExposeIt:
      'Note that paying rat bounties breaks down not from noisy small sample sizes, but because citizens causally breed rats to farm the metric.',
  },
  {
    id: 'ae-trap-equal-odds-vs-parity',
    trapName: 'Demographic-Parity / Equalized-Odds Swap',
    subfield: SF.fairness,
    severity: 'Classic',
    confusedPair: 'Equal Positive Prediction Rates vs. Equal Conditional Error Rates',
    whySmartLearnersFallForIt:
      'Both phrases sound like "equal chances across demographic groups" in casual conversation.',
    exactDistinction:
      'Demographic parity forces equal positive selection rates regardless of underlying qualifications (Y), whereas Hardt et al.’s Equalized Odds equalizes TPR and FPR conditioned on true outcome Y.',
    primarySourceDisproof:
      'Hardt, Price & Srebro, "Equality of Opportunity in Supervised Learning" (2016).',
    quickDiagnosticTest:
      'Check whether the formula conditions on the ground-truth outcome Y = 1 / Y = 0 or purely on protected group A.',
    argueToExposeIt:
      'Show that demographic parity allows picking unqualified applicants randomly in one group, which Equalized Odds forbids—while Equalized Odds remains vulnerable if observed Y itself is biased.',
  },
  {
    id: 'ae-trap-clean-labels-myth',
    trapName: 'Observed-Outcome Neutrality Myth',
    subfield: SF.fairness,
    severity: 'Lethal',
    confusedPair: 'Observed Institutional Labels (Arrests) vs. Social Ground Truth (Crime)',
    whySmartLearnersFallForIt:
      'Even sophisticated metrics like calibration and Equalized Odds use Y as ground truth, lulling modelers into treating database outcome columns as objective reality.',
    exactDistinction:
      'Barocas & Selbst (2016) prove target labels like rearrests or supervisor ratings often capture biased enforcement or historical prejudice rather than true behavior.',
    primarySourceDisproof:
      'Barocas & Selbst, "Big Data’s Disparate Impact" (2016), Part I.B on labeling and problem specification.',
    quickDiagnosticTest:
      'Ask how the outcome column Y was generated in the real world—through impartial physical sensors or selective human/police discretion?',
    argueToExposeIt:
      'Remind debaters that an Equalized-Odds bail model trained on racially disproportionate arrest patterns still propagates disparate police targeting.',
  },
  {
    id: 'ae-trap-causal-race-switch',
    trapName: 'Modular-Race DAG Fallacy',
    subfield: SF.fairness,
    severity: 'Subtle',
    confusedPair: 'Formal Counterfactual Intervention on Node A vs. Constitutive Social Structure',
    whySmartLearnersFallForIt:
      'Structural causal graphs look mathematically rigorous and explicitly model indirect discrimination paths.',
    exactDistinction:
      'While Kusner et al. (2017) advance beyond unawareness, social-ontology critics warn that toggling "race" in a DAG while holding early childhood, wealth, and neighborhood exogenous risks treating structural social relations like an isolated biological switch.',
    primarySourceDisproof:
      'Kusner et al. (2017) counterfactual framework alongside Hu & Kohler-Hausmann’s social-ontology critique.',
    quickDiagnosticTest:
      'Ask what remains meaningfully identical about a person in a counterfactual world where only the "race" node is intervened upon at birth.',
    argueToExposeIt:
      'Grant causal models’ clarity on indirect mediation while insisting historical social meanings cannot be cleanly factored out as one independent arrow.',
  },
  {
    id: 'ae-trap-fairwashing-cure',
    trapName: 'Debiasing-Equals-Justice Fallacy',
    subfield: SF.fairness,
    severity: 'Lethal',
    confusedPair: 'Mathematical Parity Compliance vs. Structural Institutional Legitimacy',
    whySmartLearnersFallForIt:
      'Fairness toolkits offer concrete mathematical parity metrics, encouraging engineers to treat hitting threshold fairness as total moral clearance.',
    exactDistinction:
      'Benjamin (2019), Eubanks (2018), and Birhane (2021) show that making an invasive surveillance or punitive welfare algorithm equally error-prone across demographics can legitimate unjust domination ("fairwashing").',
    primarySourceDisproof:
      'Abeba Birhane, "Algorithmic Injustice: A Relational Ethics Approach" (2021); Ruha Benjamin (2019).',
    quickDiagnosticTest:
      'Ask whether the system’s core purpose advances human dignity and self-determination, or merely distributes coercive surveillance symmetrically.',
    argueToExposeIt:
      'Point out that achieving equal gender accuracy on facial-recognition mass surveillance enables more effective authoritarian tracking of everyone.',
  },
  {
    id: 'ae-trap-saliency-faithful',
    trapName: 'Saliency-Equals-Mechanism Fallacy',
    subfield: SF.opacity,
    severity: 'Lethal',
    confusedPair: 'Persuasive Post-Hoc Heatmaps vs. Faithful Causal Computation',
    whySmartLearnersFallForIt:
      'Visual heatmaps highlighting faces or medical lesions feel intuitive and scientifically rigorous to human reviewers.',
    exactDistinction:
      'Rudin (2019) proves post-hoc explanation wrappers are necessarily approximations that can mislead reviewers and disagree with each other while hiding true model dependencies.',
    primarySourceDisproof:
      'Cynthia Rudin, "Stop Explaining Black Box Machine Learning Models" (Nature Machine Intelligence, 2019).',
    quickDiagnosticTest:
      'Ask: Does the explanation guarantee the black box actually relied on the highlighted region rather than an invisible texture artifact?',
    argueToExposeIt:
      'Cite sanity checks where saliency maps change little even when network weights are randomized or highlight identical patches for opposite diagnoses.',
  },
  {
    id: 'ae-trap-accuracy-opacity-myth',
    trapName: 'Universal Accuracy-Interpretability Trade-Off Myth',
    subfield: SF.opacity,
    severity: 'Classic',
    confusedPair: 'Unstructured Perception Complexity vs. Structured Tabular Parity',
    whySmartLearnersFallForIt:
      'Deep networks dominate raw image and speech benchmarks, causing students to assume complex black boxes always beat interpretable models on every dataset.',
    exactDistinction:
      'Rudin (2019) demonstrates that on structured tabular datasets with meaningful features (bail, credit, clinical scores), inherently interpretable sparse models routinely match black-box accuracy.',
    primarySourceDisproof:
      'Rudin (2019), refuting the claimed general Pareto trade-off on tabular high-stakes benchmarks.',
    quickDiagnosticTest:
      'Check the data modality: raw pixels/audio vs. structured tabular features before accepting any claim that opacity buys higher accuracy.',
    argueToExposeIt:
      'Challenge proponents of a black-box credit or bail model to display its empirical accuracy gap against an optimized sparse integer scoring rule.',
  },
  {
    id: 'ae-trap-counterfactual-vs-recourse',
    trapName: 'Immutable Counterfactual Fallacy',
    subfield: SF.opacity,
    severity: 'Subtle',
    confusedPair: 'Abstract Boundary Counterfactual vs. Actionable Human Recourse',
    whySmartLearnersFallForIt:
      'Both measure nearest points across the model’s decision boundary in feature space.',
    exactDistinction:
      'A purely mathematical counterfactual can suggest impossible changes ("be 12 years younger" or "change birthplace"), whereas actionable recourse restricts paths to feasible, real-world interventions without cherry-picking.',
    primarySourceDisproof:
      'Wachter, Mittelstadt & Russell (2018) contrasted with algorithmic recourse feasibility literature.',
    quickDiagnosticTest:
      'Test whether an actual citizen could legally and practically execute the suggested feature changes within realistic timeframes.',
    argueToExposeIt:
      'Note that telling an applicant "if you were born in another ZIP code you’d pass" diagnoses bias rather than providing actionable recourse.',
  },
  {
    id: 'ae-trap-open-weights-explicable',
    trapName: 'Open-Source-Equals-Comprehensible Error',
    subfield: SF.opacity,
    severity: 'Subtle',
    confusedPair: 'Code/Weights Inspection Access vs. Cognitive & Epistemic Intelligibility',
    whySmartLearnersFallForIt:
      'Publishing weights and code solves corporate secrecy, making it look like the opposite of opacity.',
    exactDistinction:
      'Burrell and Danaher distinguish intentional corporate secrecy from intrinsic cognitive opacity: publishing 70 billion floating-point matrices does not make a decision intelligible or contestable to affected citizens.',
    primarySourceDisproof:
      'Mittelstadt et al. (2016) on inscrutable evidence; Danaher (2016) on epistemic algocracy.',
    quickDiagnosticTest:
      'Ask whether an ordinary citizen or qualified judge reading the released weights can articulate why individual X was denied bail.',
    argueToExposeIt:
      'Hand someone a printed gigabyte file of matrix weights and ask them to verify whether their credit score relied on an unjust proxy.',
  },
  {
    id: 'ae-trap-hitl-magic',
    trapName: 'Nominal Human-in-the-Loop Panacea',
    subfield: SF.responsibility,
    severity: 'Lethal',
    confusedPair: 'Formal Operator Sign-Off vs. Meaningful Human Control (Tracking & Tracing)',
    whySmartLearnersFallForIt:
      'Policy documents routinely reassure the public by stating "a human makes the final decision."',
    exactDistinction:
      'Automation bias, sub-second reaction windows, and opaque scoring turn nominal reviewers into Elish’s moral crumple zones while failing Santoni de Sio & van den Hoven’s Tracking and Tracing conditions.',
    primarySourceDisproof:
      'Santoni de Sio & van den Hoven (2018); Madeleine Clare Elish (2019).',
    quickDiagnosticTest:
      'Measure operator override rates, response times, explanation fidelity, and legal liability rules.',
    argueToExposeIt:
      'Ask: "When a clinician overrides an AI alert only 1% of the time under 30-second quotas, is the clinician steering—or merely absorbing malpractice liability?"',
  },
  {
    id: 'ae-trap-tort-solves-war',
    trapName: 'Strict-Liability-Closes-All-Gaps Overreach',
    subfield: SF.responsibility,
    severity: 'Subtle',
    confusedPair: 'Compensatory Civil Tort Liability vs. Moral / War-Crime Blameworthiness',
    whySmartLearnersFallForIt:
      'Strict enterprise liability brilliantly fixes consumer injury payouts for unpredictable software without proving programmer negligence.',
    exactDistinction:
      'Sparrow (2007) and Asaro (2012) show *jus in bello* and criminal justice demand identifiable morally blameworthy agents for wrongful killings, which financial compensation alone cannot satisfy.',
    primarySourceDisproof:
      'Robert Sparrow, "Killer Robots" (2007); Peter Asaro (2012).',
    quickDiagnosticTest:
      'Distinguish civil damage recovery (who pays hospital bills?) from retributive/IHL accountability (who bears moral guilt for unlawfully killing civilians?).',
    argueToExposeIt:
      'Ask whether letting a defense contractor pay a strict-liability fine resolves war crimes committed by unpredictable autonomous drones.',
  },
  {
    id: 'ae-trap-matthias-sparrow-blur',
    trapName: 'Matthias-vs.-Sparrow Gap Conflation',
    subfield: SF.responsibility,
    severity: 'Classic',
    confusedPair: 'Epistemic Learning-Automata Unpredictability vs. IHL Normative Accountability',
    whySmartLearnersFallForIt:
      'Both papers analyze "the responsibility gap" in autonomous systems and are cited side by side.',
    exactDistinction:
      'Matthias (2004) diagnosed the general breakdown of foreseeability in self-learning machines across civil/industrial domains, whereas Sparrow (2007) framed the moral impossibility of autonomous lethal weapons specifically under *jus in bello* accountability rules.',
    primarySourceDisproof:
      'Andreas Matthias (2004) vs. Robert Sparrow, "Killer Robots" (2007).',
    quickDiagnosticTest:
      'Check whether the argument centers on learning-automata unpredictability generally or war-crime culpability specifically.',
    argueToExposeIt:
      'Note that Matthias raised the puzzle across non-lethal learning systems in 2004 before Sparrow turned it into a prohibition argument against LAWS in 2007.',
  },
  {
    id: 'ae-trap-chat-sentience',
    trapName: 'Linguistic Fluency-as-Sentience Fallacy',
    subfield: SF.moralStatus,
    severity: 'Lethal',
    confusedPair: 'Fluent First-Person Text Generation vs. Theory-Grounded Consciousness',
    whySmartLearnersFallForIt:
      'Conversational empathy and plausible distress claims effortlessly trigger human social-mind perception (ELIZA effect).',
    exactDistinction:
      'Because LLMs mimic human literature about consciousness without necessarily instantiating Global Workspace or Recurrent Processing structures, Butlin, Long et al. (2023) assess architectural indicators rather than chat self-reports.',
    primarySourceDisproof:
      'Butlin, Long et al., "Consciousness in Artificial Intelligence" (2023).',
    quickDiagnosticTest:
      'Ask whether the evidence comes from internal computational architecture (e.g., global workspace bottlenecks) or prompted prose output.',
    argueToExposeIt:
      'Show that prompting a standard feed-forward autocomplete model to roleplay suffering proves training-corpus imitation, not inner qualia.',
  },
  {
    id: 'ae-trap-relational-rights-jump',
    trapName: 'Indirect-Duty-to-Full-Rights Leap',
    subfield: SF.moralStatus,
    severity: 'Subtle',
    confusedPair: 'Human-Centered Anti-Cruelty Norms vs. Intrinsic Robotic Moral Rights',
    whySmartLearnersFallForIt:
      'Laws protecting social robots from abuse sound structurally similar to animal welfare rights.',
    exactDistinction:
      'Kate Darling’s (2016) Kantian indirect duty restricts cruelty strictly to protect human empathy and moral psychology—never prioritizing non-sentient hardware welfare over human well-being.',
    primarySourceDisproof:
      'Kate Darling, "Extending Legal Protection to Social Robots" (2016).',
    quickDiagnosticTest:
      'Ask whose interest grounds the legal norm in a human-vs.-machine emergency triage.',
    argueToExposeIt:
      'Clarify that you would smash a lifelike robot instantly to rescue one toddler without moral conflict, because the anti-cruelty norm guards human character, not robot souls.',
  },
  {
    id: 'ae-trap-consent-box-privacy',
    trapName: 'Notice-and-Consent Privacy Illusion',
    subfield: SF.virtuePrivacy,
    severity: 'Classic',
    confusedPair: 'Clicked Terms-of-Service Boilerplate vs. Contextual Integrity & Power',
    whySmartLearnersFallForIt:
      'Liberal contract models treat clicking "I Agree" as free autonomous authorization.',
    exactDistinction:
      'Nissenbaum (2010) and Véliz (2020) prove unread terms-of-service neither preserve sphere-specific informational norms nor protect collective privacy when participation in civic life requires platform access.',
    primarySourceDisproof:
      'Helen Nissenbaum, Privacy in Context (2010); Carissa Véliz, Privacy Is Power (2020).',
    quickDiagnosticTest:
      'Ask whether an ordinary citizen had a realistic non-monopolistic alternative or understood every downstream cross-context data broker sale.',
    argueToExposeIt:
      'Point out that if clicking "Agree" truly conferred normative legitimacy, no surveillance-capitalist extraction could ever breach privacy.',
  },
  {
    id: 'ae-trap-persuasion-manipulation',
    trapName: 'Manipulation-as-Persuasion Reduction',
    subfield: SF.virtuePrivacy,
    severity: 'Subtle',
    confusedPair: 'Transparent Reason-Addressing Persuasion vs. Covert Vulnerability Manipulation',
    whySmartLearnersFallForIt:
      'Both influence choices without physical force, leading defenders to lump algorithmic targeting together with ordinary advertising.',
    exactDistinction:
      'Susser, Roessler & Nissenbaum (2019) define online manipulation by its hiddenness and targeted exploitation of individual cognitive/emotional vulnerabilities, bypassing reflective self-governance.',
    primarySourceDisproof:
      'Susser, Roessler & Nissenbaum, "Online Manipulation" (2019).',
    quickDiagnosticTest:
      'Test transparency and cognitive target: would the influence keep working if the user explicitly saw why and when the prompt was timed to their fatigue?',
    argueToExposeIt:
      'Compare a visible newspaper ad with an algorithm exploiting biometric sleep-deprivation patterns at 2:00 AM.',
  },
  {
    id: 'ae-trap-cloud-immateriality',
    trapName: 'Immaterial-Cloud Fallacy',
    subfield: SF.globalLabor,
    severity: 'Classic',
    confusedPair: 'Abstract Software Algorithms vs. Material, Ecological & Labor Infrastructure',
    whySmartLearnersFallForIt:
      'Software abstractions and "cloud" branding conceal physical supply chains and offshore annotation hubs.',
    exactDistinction:
      'Crawford (2021) and Gray & Suri (2019) prove AI relies on extractive mineral mining, massive electricity/water consumption, and global precarious ghost work.',
    primarySourceDisproof:
      'Kate Crawford, Atlas of AI (2021); Mary L. Gray & Siddharth Suri, Ghost Work (2019).',
    quickDiagnosticTest:
      'Audit whether an ethical assessment mentions data-center water/carbon footprints or outsourced human labeling labor.',
    argueToExposeIt:
      'Trace one training run from lithium mines and municipal aquifers through $2/hour content-moderation hubs.',
  },
  {
    id: 'ae-trap-extractive-inclusion',
    trapName: 'Extractive-Inclusion Fallacy',
    subfield: SF.globalLabor,
    severity: 'Lethal',
    confusedPair: 'Scraping Marginalized Data for Diversity vs. Participatory Data Sovereignty',
    whySmartLearnersFallForIt:
      'Adding underrepresented faces and low-resource languages reduces benchmark disparities like Gender Shades.',
    exactDistinction:
      'Mohamed, Png & Isaac (2020) and Couldry & Mejias (2019) warn that harvesting marginalized peoples’ faces, dialects, and cultural knowledge without consent or benefit-sharing repeats data colonialism under "diversity" branding.',
    primarySourceDisproof:
      'Mohamed, Png & Isaac, "Decolonial AI" (2020); Couldry & Mejias (2019).',
    quickDiagnosticTest:
      'Ask who consented to the collection, who owns the resulting commercial model, and who holds veto power over its deployment.',
    argueToExposeIt:
      'Show that putting diverse faces into a facial-recognition policing database without community consent harms rather than empowers those communities.',
  },
];
