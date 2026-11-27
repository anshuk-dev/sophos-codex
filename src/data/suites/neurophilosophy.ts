import type { PhilosophySuite } from '../../types/philosophy';

const neurophilosophySuite: PhilosophySuite = {
  id: 'neurophilosophy',
  code: '14',
  title: 'Neurophilosophy',
  subtitle: 'Eliminative Materialism, Neural Mechanisms & Free Will Timing',
  group: 'Mind, Brain & Phenomenology',
  guideWords: 'REDUCTION — NEUROPLASTICITY',
  summary:
    'Neurophilosophy explores the co-evolution of neuroscience and philosophy of mind: whether commonsense "folk psychology" will reduce smoothly to neurobiology or face elimination, how multilevel mechanistic explanations bridge molecular synapses and cognition, how neuroplasticity reshapes identity, and what readiness-potential timing experiments entail for conscious agency.',
  primarySources: [
    'Ernest Nagel, The Structure of Science (1961)',
    'Jerry Fodor, "Special Sciences (Or: The Disunity of Science as a Working Hypothesis)" (Synthese, 1974)',
    'Paul M. Churchland, "Eliminative Materialism and the Propositional Attitudes" (Journal of Philosophy, 1981)',
    'Benjamin Libet et al., "Time of Conscious Intention to Act in Relation to Onset of Cerebral Activity" (Brain, 1983)',
    'Patricia Smith Churchland, Neurophilosophy: Toward a Unified Science of the Mind-Brain (1986)',
    'William Bechtel & Robert Richardson, Discovering Complexity (1993)',
    'Peter Machamer, Lindley Darden & Carl Craver, "Thinking About Mechanisms" (Philosophy of Science, 2000)',
    'John Bickle, Philosophy and Neuroscience: A Ruthlessly Reductive Account (2003)',
    'M. R. Bennett & P. M. S. Hacker, Philosophical Foundations of Neuroscience (2003)',
    'Carl F. Craver, Explaining the Brain: Mechanisms and the Mosaic Unity of Neuroscience (2007)',
    'Alfred Mele, Effective Intentions: The Power of Conscious Will (2009)',
    'Aaron Schurger, Jacobo Sitt & Stanislas Dehaene, "An Accumulator Model for Spontaneous Neural Activity" (PNAS, 2012)',
  ],
  etymologyLexicon: [
    {
      term: 'Eliminative Materialism',
      tradition: 'Neurophilosophy / Philosophy of Mind',
      meaning:
        'The thesis that commonsense folk psychology (beliefs, desires, propositional attitudes) is a radically false empirical theory destined for replacement rather than smooth reduction by mature neuroscience.',
      source: 'Paul M. Churchland, Journal of Philosophy (1981); Patricia Churchland (1986)',
    },
    {
      term: 'Intertheoretic Bridge Laws',
      tradition: 'Logical Empiricist Reductionism',
      meaning:
        'Biconditional or nomological principles linking predicates of a reduced higher-level theory to predicates of a more fundamental reducing theory so the former can be logically deduced from the latter.',
      source: 'Ernest Nagel, The Structure of Science (1961)',
    },
    {
      term: 'Bereitschaftspotential (Readiness Potential)',
      transliteration: 'Bereitschaft (readiness) + Potential (electrical potential)',
      tradition: 'Neurophysiology of Voluntary Action',
      meaning:
        'A slow negative cortical electrical shift over supplementary motor and premotor areas recorded via EEG prior to self-initiated voluntary movement.',
      source: 'Hans Helmut Kornhuber & Lüder Deecke (1965); Benjamin Libet et al. (1983)',
    },
    {
      term: 'Mereological Fallacy',
      transliteration: 'meros (part) + logos (account)',
      tradition: 'Wittgensteinian Critique of Neuroscience',
      meaning:
        'The conceptual error of attributing psychological predicates that intelligibly apply only to a whole living animal or person (thinking, deciding, believing) to one of its parts (the brain or prefrontal cortex).',
      source: 'M. R. Bennett & P. M. S. Hacker, Philosophical Foundations of Neuroscience (2003)',
    },
    {
      term: 'Long-Term Potentiation (LTP)',
      tradition: 'Cellular Synaptic Neurobiology',
      meaning:
        'A persistent activity-dependent strengthening of synaptic transmission efficiency following high-frequency stimulation, widely studied as a cellular mechanism of memory and learning.',
      source: 'Tim Bliss & Terje Lømo (1973); Eric Kandel; John Bickle (2003)',
    },
    {
      term: 'Mutual Manipulability',
      tradition: 'New Mechanistic Philosophy of Science',
      meaning:
        'A bidirectional interventionist criterion for constitutive relevance: a part X is constitutively relevant to phenomenon S if intervening on X alters S and intervening on S alters X.',
      source: 'Carl F. Craver, Explaining the Brain (2007)',
    },
  ],
  progressionLadder: [
    {
      tier: 'Basic',
      focus: 'Co-Evolution, Folk Psychology & Neural Plasticity',
      competency:
        'Contrast smooth intertheoretic reduction with eliminative materialism, and explain Hebbian synaptic plasticity as the physical basis of learning.',
      diagnosticCheck:
        'Can you explain why Paul Churchland compares "belief" and "desire" to "phlogiston" or "caloric" rather than to "temperature" or "water"?',
    },
    {
      tier: 'Intermediate',
      focus: 'Multiple Realizability, New Wave & Ruthless Reductionism',
      competency:
        'Compare Nagelian bridge-law reduction, Fodor’s multiple-realizability objection, Hooker/Bickle New Wave reduction, and Bickle’s molecular "intervene-and-track" ruthless reductionism.',
      diagnosticCheck:
        'Can you distinguish classical Nagelian deduction from Bickle’s cellular-molecular "intervene in CREB, track Morris water maze behavior" strategy?',
    },
    {
      tier: 'Advanced',
      focus: 'Mechanistic Neuroscience & Mereological Critiques',
      competency:
        'Analyze Craver’s multilevel mechanistic mosaic unity, Bechtel’s decomposition/localization, and Bennett & Hacker’s mereological fallacy alongside Dennett’s reply.',
      diagnosticCheck:
        'Can you apply Craver’s mutual manipulability criterion to separate genuine constitutive components of a neural mechanism from mere causal background factors?',
    },
    {
      tier: 'Expert',
      focus: 'Libet, Haynes, Schurger & Conscious Agency',
      competency:
        'Reconstruct Libet’s RP/W-time experiment, Haynes’s fMRI BA10 decoding, Schurger’s stochastic accumulator reinterpretation, and Mele/Roskies’s philosophical diagnostics on free will.',
      diagnosticCheck:
        'Can you explain precisely how Schurger et al.’s leaky stochastic accumulator undermines the inference that the classic RP marks an unconscious decision completed before W-time?',
    },
  ],
  coreConcepts: [
    {
      id: 'neuro-coevolution',
      name: 'Co-Evolutionary Research Strategy',
      tier: 'Basic',
      definition:
        'Philosophical psychology and neuroscience should inform and revise one another iteratively from both top-down behavioral and bottom-up neurobiological directions.',
      mechanism:
        'Neither armchair conceptual analysis nor isolated molecular cataloguing suffices alone; cognitive categories constrain neural localization while neural discoveries redraw psychological taxonomies.',
      primarySource: 'Patricia Churchland, Neurophilosophy (1986)',
      recallAnchor: 'Reject both top-down psychological autonomy and naive instant physicalism in favor of mutual revision.',
    },
    {
      id: 'neuro-eliminativism',
      name: 'Eliminative Materialism',
      tier: 'Basic',
      definition:
        'Folk psychology—explaining behavior through propositional attitudes like beliefs and desires—is a stagnant, radically mistaken empirical theory that mature neuroscience will replace rather than smoothly reduce.',
      mechanism:
        'Just as chemistry eliminated phlogiston and thermodynamics eliminated caloric without bridge laws, future vector-coding neurocomputational frameworks will displace belief-desire ontology.',
      primarySource: 'Paul Churchland, "Eliminative Materialism and the Propositional Attitudes" (1981)',
      recallAnchor: 'Stagnation over 2,500 years + failure on sleep, mental illness, and learning = elimination, not reduction.',
    },
    {
      id: 'neuro-ruthless-reduction',
      name: 'New Wave & Ruthless Reductionism',
      tier: 'Intermediate',
      definition:
        'Bickle’s "ruthless reductionism" bypasses Nagel’s deductive bridge laws and intermediate cognitive levels, directly linking molecular-cellular interventions to behavioral phenotypes.',
      mechanism:
        'Using genetic knockouts or pharmacological manipulations (e.g., CREB transcription in LTP), neurobiologists "intervene cellularly/molecularly and track behaviorally."',
      primarySource: 'John Bickle, Philosophy and Neuroscience (2003)',
      recallAnchor: 'Intervene directly at the molecular synapse; track the whole-organism behavioral assay.',
    },
    {
      id: 'neuro-mechanisms',
      name: 'Multilevel Mechanistic Explanation & Mosaic Unity',
      tier: 'Intermediate',
      definition:
        'Neuroscience explains phenomena not by universal laws or ruthless elimination of higher levels, but by decomposing multilevel systems into organized entities and activities.',
      mechanism:
        'Each level (molecular, synaptic, circuit, behavioral) contributes structural constraints across a "mosaic unity," validated by Craver’s mutual manipulability criterion.',
      primarySource: 'Carl Craver, Explaining the Brain (2007); Machamer, Darden & Craver (2000)',
      recallAnchor: 'Integration over reduction: mosaic tiles at distinct scales jointly constrain the mechanism.',
    },
    {
      id: 'neuro-plasticity',
      name: 'Hebbian & Structural Neuroplasticity',
      tier: 'Basic',
      definition:
        'Neural circuits reorganize synaptic weights (LTP/LTD) and cortical sensory-motor maps continuously in response to experience, learning, and injury.',
      mechanism:
        'Coincident presynaptic and postsynaptic firing strengthens synaptic efficacy (Hebbian rule) via NMDA receptors and gene-expression cascades, remodeling functional topography.',
      primarySource: 'Donald Hebb, The Organization of Behavior (1949); Eric Kandel (2000)',
      recallAnchor: 'Co-active pre- and post-synaptic neurons strengthen coupling, turning biography into micro-anatomy.',
    },
    {
      id: 'neuro-libet',
      name: 'Libet’s Readiness Potential & Free Won’t',
      tier: 'Advanced',
      definition:
        'EEG readiness potentials precede conscious awareness of the urge to flex one’s wrist (W-time) by roughly 350 ms, raising the question whether unconscious brain activity initiates voluntary action before conscious decision.',
      mechanism:
        'Type II RP begins ~550 ms pre-movement, W-time occurs ~200 ms pre-movement, leaving a ~150–200 ms window in which Libet posited a conscious veto ("free won’t").',
      primarySource: 'Benjamin Libet et al., Brain (1983)',
      recallAnchor: '-550 ms RP -> -200 ms Conscious Urge (W) -> ~150 ms Veto Window -> 0 ms Action.',
    },
    {
      id: 'neuro-schurger',
      name: 'Stochastic Accumulator Reinterpretation of the RP',
      tier: 'Expert',
      definition:
        'The pre-movement readiness potential need not reflect a prior unconscious decision; it can arise naturally from averaging ongoing spontaneous neural noise crossing a movement threshold.',
      mechanism:
        'In a leaky stochastic accumulator model, random fluctuations drift near threshold and only time-locked backward averaging from threshold-crossing creates the smooth negative RP curve.',
      primarySource: 'Schurger, Sitt & Dehaene, PNAS (2012)',
      recallAnchor: 'Backward averaging from a noisy threshold crossing creates the illusion of an early deterministic ramp.',
    },
  ],
  conceptualChains: [
    {
      id: 'neuro-chain-reduction',
      title: 'From Nagelian Bridge Laws to Mechanistic Mosaic Unity',
      arcSummary:
        'Tracks how philosophy of neuroscience evolved from logical-empiricist deduction to eliminativism, ruthless molecular reduction, and multilevel mechanisms.',
      steps: [
        {
          stepNumber: 1,
          label: 'Classical Bridge-Law Reduction',
          thinkerOrText: 'Ernest Nagel, The Structure of Science (1961)',
          claim: 'Higher-level theories reduce to lower-level theories via biconditional bridge laws enabling logical deduction of higher laws from lower laws.',
          transitionWhy: 'Fodor (1974) challenged bridge laws using multiple realizability: distinct neural substrates can realize the same psychological kind.',
        },
        {
          stepNumber: 2,
          label: 'Eliminativism vs. New Wave Reduction',
          thinkerOrText: 'Paul Churchland (1981) & John Bickle (1998, 2003)',
          claim: 'If folk psychology fails to map cleanly onto neurobiology, either eliminate folk psychology (Churchland) or bypass intermediate cognitive levels via direct molecular intervention (Bickle).',
          transitionWhy: 'Critics noted that molecular interventions still depend on higher-level circuit organization and behavioral protocols to know what is being manipulated.',
        },
        {
          stepNumber: 3,
          label: 'Multilevel Mosaic Unity',
          thinkerOrText: 'Carl Craver (2007) & William Bechtel (2008)',
          claim: 'Neuroscience integrates rather than eliminates levels: behavioral, systems, cellular, and molecular descriptions fit together as constraints in a mechanistic mosaic.',
          transitionWhy: 'Shifts philosophical debate from "which single level is fundamental?" to "how do bottom-up and top-down interventions establish constitutive relevance?"',
        },
      ],
    },
    {
      id: 'neuro-chain-freewill',
      title: 'The Neurobiology of Conscious Will: From Libet to Accumulators',
      arcSummary:
        'Follows the empirical and conceptual dialectic over whether pre-movement neural signals debunk conscious agency.',
      steps: [
        {
          stepNumber: 1,
          label: 'The RP Precedes Conscious Urge',
          thinkerOrText: 'Benjamin Libet et al. (1983)',
          claim: 'Type II readiness potentials appear ~350 ms before subjects report conscious awareness of an urge to move (W), suggesting unconscious initiation.',
          transitionWhy: 'Prompted decades of philosophical claims that conscious will is an epiphenomenal illusion—while Libet preserved a late conscious "veto."',
        },
        {
          stepNumber: 2,
          label: 'Long-Range fMRI Prediction & Conceptual Critique',
          thinkerOrText: 'Soon, Brass, Heinze & Haynes (2008); Alfred Mele (2009)',
          claim: 'Haynes decoded left/right button choices 7–10 seconds ahead at ~60% accuracy, yet Mele stressed that weak early biases/urges are neither proximal decisions nor deterministic causes.',
          transitionWhy: 'If early signals are merely probabilistic biases rather than settled decisions, the classic "no free will" inference collapses.',
        },
        {
          stepNumber: 3,
          label: 'Stochastic Accumulator Models',
          thinkerOrText: 'Schurger, Sitt & Dehaene (2012); Adina Roskies (2010)',
          claim: 'Spontaneous sub-threshold neural fluctuations cross a trigger threshold randomly in arbitrary tasks; backward-averaging creates the RP artifact without a prior unconscious decision.',
          transitionWhy: 'Demonstrates that arbitrary wrist-flexing lacks meaningful reasons-responsiveness, redirecting neurophilosophy toward deliberative agency.',
        },
      ],
    },
    {
      id: 'neuro-chain-plasticity',
      title: 'From Hebbian Synapses to Distributed Neural Representation',
      arcSummary:
        'Connects cellular synaptic plasticity to cognitive state-space geometry and philosophical accounts of learning and memory.',
      steps: [
        {
          stepNumber: 1,
          label: 'Activity-Dependent Cell Assemblies',
          thinkerOrText: 'Donald Hebb, The Organization of Behavior (1949)',
          claim: 'Persistent synchronous excitation between neurons strengthens synaptic efficacy, forming reverberating cell assemblies encoding learned structure.',
          transitionWhy: 'Supplied a mechanistic bridge between psychological association and physical synaptic wiring.',
        },
        {
          stepNumber: 2,
          label: 'Molecular Consolidation (LTP & CREB)',
          thinkerOrText: 'Bliss & Lømo (1973); Eric Kandel (2000)',
          claim: 'High-frequency pairing triggers NMDA-mediated calcium influx and CREB-driven protein synthesis, converting transient early-LTP into durable synaptic remodeling.',
          transitionWhy: 'Anchored memory consolidation in concrete molecular biology, fueling Bickle’s molecular reductionism.',
        },
        {
          stepNumber: 3,
          label: 'State-Space Neurosemantics',
          thinkerOrText: 'Paul Churchland, A Neurocomputational Perspective (1989)',
          claim: 'Synaptic weight matrices sculpt high-dimensional activation vector spaces in which concepts correspond to regions and prototypes rather than stored sentences.',
          transitionWhy: 'Offered a concrete neurocomputational alternative to Fodorian Mentalese and folk propositional attitudes.',
        },
      ],
    },
  ],
  argumentReconstructions: [
    {
      id: 'neuro-arg-eliminativism',
      title: 'Churchland’s Theory-Failure Argument for Eliminative Materialism',
      proponent: 'Paul M. Churchland',
      sourceWork: '"Eliminative Materialism and the Propositional Attitudes" (Journal of Philosophy 78(2), 1981)',
      premises: [
        'Folk psychology—our commonsense framework of beliefs, desires, intentions, and fears—is an empirical proto-theory aimed at explaining and predicting human behavior, not an incorrigible conceptual truth.',
        'Folk psychology suffers massive explanatory failures (sleep, mental illness, 3D vision, motor control, memory, learning) and has remained fundamentally stagnant for over two millennia.',
        'Its sentential-kinematics categories do not map smoothly onto the vector/matrix dynamics of biological neural networks, making smooth Nagelian reduction implausible.',
      ],
      conclusion:
        'Therefore, like phlogiston chemistry or Aristotelian impetus physics, folk psychology is radically false and will be eliminated rather than reduced as neuroscience matures.',
      classicObjection:
        'Lynne Rudder Baker (1987, *Saving Belief*) and others raise the "cognitive suicide" / self-refutation objection: asserting eliminative materialism requires *believing* it is true and *intending* to assert it, which presupposes the very folk-psychological attitudes being denied.',
      counterReply:
        'Paul Churchland replies that the objection begs the question: judging an assertion solely through folk-psychological categories ("belief") is like an anti-vitalist critic insisting someone who denies "vital spirits" must lack the vital spirit needed to speak; a mature neurocomputational theory will supply successor descriptions of theoretical commitment.',
    },
    {
      id: 'neuro-arg-libet',
      title: 'The Libet-Style Neuroscientific Challenge to Conscious Will',
      proponent: 'Benjamin Libet (qualified); Daniel Wegner (stronger epiphenomenalist version)',
      sourceWork: 'Libet et al., Brain (1983); Wegner, The Illusion of Conscious Will (2002)',
      premises: [
        'In self-paced spontaneous wrist-flexion tasks, the cerebral Readiness Potential (Type II RP) begins roughly 550 ms before muscle activation.',
        'Subjects report the first conscious awareness of the intention or urge to move (W-time) only roughly 200 ms before muscle activation—about 350 ms *after* the brain has already initiated preparation.',
        'For a conscious intention to be the genuine causal initiator of voluntary action, it must precede (not follow) the brain’s initiation of motor preparation.',
      ],
      conclusion:
        'Therefore, voluntary actions are initiated unconsciously by the brain prior to conscious awareness, leaving conscious intention at best an onlooker (or, for Libet, limited to a late ~150 ms veto).',
      classicObjection:
        'Alfred Mele (2009, *Effective Intentions*) argues that the early RP likely reflects an unconscious *urge* or fluctuating readiness rather than a settled *proximal decision*, and Schurger et al. (2012) show the RP waveform can result from backward-averaging spontaneous stochastic neural noise crossing a threshold.',
      counterReply:
        'Defenders of unconscious initiation note that even in Soon et al. (2008), multivoxel fMRI patterns predict *which* hand will move seconds before awareness; critics rejoin that ~60% prediction accuracy in arbitrary button-pressing merely reflects weak unconscious bias, not settled deterministic choice.',
    },
    {
      id: 'neuro-arg-mereological',
      title: 'The Mereological Fallacy Critique of Cognitive Neuroscience',
      proponent: 'M. R. Bennett & P. M. S. Hacker',
      sourceWork: 'Philosophical Foundations of Neuroscience (2003)',
      premises: [
        'Psychological predicates such as "believes," "interprets," "decides," "perceives," and "remembers" have established criteria of application tied to the behavior and expressive capacities of a whole living human or animal.',
        'Neuroscientists and philosophers frequently write that "the brain decides," "the visual cortex interprets," or "the hippocampus remembers."',
        'Applying predicates of the whole organism to one of its physical sub-parts (the brain) violates logical grammar without giving those terms a coherent new technical sense.',
      ],
      conclusion:
        'Therefore, neurocognitive attributions like "the brain thinks or decides" commit the mereological fallacy and produce conceptual confusion rather than empirical insight.',
      classicObjection:
        'Daniel Dennett (2007, *Neuroscience and Philosophy*) responds that cognitive neuroscientists consciously adopt an extended, subpersonal *intentional stance* as an indispensable heuristic shorthand for functional sub-components (e.g., an inner detector "recognizing" edges), without confusing parts with whole persons.',
      counterReply:
        'Bennett & Hacker reply that calling it "metaphor" or "heuristic" hides genuine theoretical errors—such as treating vision as an inner screen watched by the brain—when ordinary physiological language ("processes," "transmits," "is necessary for") avoids ambiguity.',
    },
  ],
  operationalAnalysis: {
    title: 'Neurophilosophical Evaluation Protocol for Brain-Mind Claims',
    purpose:
      'Audit sweeping neuro-reductionist or "brain scans debunk agency/morality" claims by separating empirical mechanics, conceptual grammar, and levels of explanation.',
    steps: [
      {
        phase: '1. Taxonomic & Reduction Audit',
        operation:
          'Check whether the target psychological construct is preserved (Nagelian reduction), transformed via an equipotent image (New Wave), decomposed across scales (mechanistic mosaic), or discarded (eliminativism).',
        edgeCaseFailure:
          'Declaring an entire psychological concept "eliminated" merely because it lacks a single localized Brodmann area (ignoring distributed network realization).',
      },
      {
        phase: '2. Intervention & Mutual Manipulability Check',
        operation:
          'Distinguish mere neural correlation (fMRI BOLD covariance) from constitutive mechanistic relevance verified by bidirectional causal intervention (Craver’s mutual manipulability).',
        edgeCaseFailure:
          'Reverse inference fallacy in neuroimaging: inferring mental state M solely because brain region R lit up, even though R is active across many distinct cognitive tasks.',
      },
      {
        phase: '3. Mereological & Subpersonal Grammar Check',
        operation:
          'Verify whether psychological predicates applied to brain structures are legitimately operationalized subpersonal mechanisms or unexamined homunculus projections.',
        edgeCaseFailure:
          'Explaining person-level perception or decision by positing a "little decider" inside prefrontal cortex that repeats the very capacity needing explanation.',
      },
      {
        phase: '4. Temporal & Ecological Validity Audit (Agency)',
        operation:
          'In free-will experiments, separate arbitrary, reason-neutral finger-twitches from ecologically rich deliberative choices involving distal intentions, values, and reasons-responsiveness.',
        edgeCaseFailure:
          'Generalizing from a 60%-accurate fMRI bias on an arbitrary button-press to the sweeping claim that moral responsibility and deliberate planning are illusions.',
      },
    ],
    workedCase: {
      scenario:
        'A viral news report cites a 2008 fMRI study (Soon et al.) showing frontopolar cortex predicts a button press up to 7 seconds before awareness, concluding "neuroscience has proven human free will does not exist."',
      diagnosis:
        'Applying the protocol exposes four leaps: (1) Accuracy was ~60% (only 10% above chance), indicating a weak statistical bias rather than deterministic inevitability; (2) The task was an arbitrary, consequence-free choice between two identical buttons where subjects were instructed not to plan in advance—the antithesis of reasons-responsive deliberation (Mele, Roskies); (3) Spontaneous baseline drift (Schurger et al.) can bias arbitrary choices without constituting an unconscious "decision"; and (4) Compatibilist accounts of free will require responsiveness to reasons and absence of coercion, not exemption from prior neural causes.',
    },
  },
  wisdomOutline: [
    'Neurophilosophy is bidirectional: neuroscience revises armchair philosophy, and philosophy prevents neuroscientists from committing conceptual fallacies.',
    'Eliminative materialism bets against folk psychology as a theory; Daniel Dennett’s Intentional Stance defends folk psychology as an indispensable predictive abstraction.',
    'Multiple realizability broke classical Nagelian bridge laws, prompting Hooker/Bickle New Wave reductionism and Craver’s non-reductive mechanistic mosaic unity.',
    'Correlation in an fMRI scanner is not constitutive explanation: Craver demands mutual manipulability (top-down and bottom-up interventions).',
    'Neuroplasticity (Hebb, Kandel, Merzenich) makes the brain historically open-ended rather than hardwired at birth.',
    'Libet’s readiness potential does not cleanly refute free will: urges are not proximal decisions (Mele), and backward-averaged stochastic noise mimics preparatory ramps (Schurger).',
    'Beware the mereological fallacy (Bennett & Hacker): brains enable persons to think and decide; brains do not themselves hold beliefs or sign contracts.',
  ],
  connectionsAndPatterns: {
    recurringPatterns: [
      {
        name: 'Levels of Organization vs. Fundamentalism',
        mechanics:
          'Bickle’s ruthless cellular reductionism fights for molecular primacy, while Craver and Bechtel defend multilevel mechanistic autonomy where no single scale monopolizes explanation.',
      },
      {
        name: 'Correlational Artifact vs. Causal Mechanism',
        mechanics:
          'From fMRI reverse inference to backward-averaged EEG readiness potentials, neurophilosophy repeatedly separates statistical artifacts from genuine causal mechanisms.',
      },
      {
        name: 'Theory Replacement vs. Co-Evolutionary Refinement',
        mechanics:
          'Paul Churchland foresees wholesale conceptual elimination (phlogiston), whereas Patricia Churchland and mechanists stress iterative mutual revision between psychological and neural taxonomies.',
      },
    ],
    crossConnections: [
      {
        targetSuiteId: 'philosophy-of-mind',
        targetSuiteTitle: 'Philosophy of Mind',
        bridgeConcept: 'Type-Identity Theory & Multiple Realizability',
        structuralParallel:
          'Neurophilosophy descends directly from Mind-Brain Type Identity Theory (Place, Smart) and Fodor’s multiple-realizability rebuttal, shifting the battleground to empirical reduction models.',
      },
      {
        targetSuiteId: 'cognitive-science',
        targetSuiteTitle: 'Cognitive Science',
        bridgeConcept: 'Marr’s Levels & Connectionist State Spaces',
        structuralParallel:
          'Paul Churchland’s neurocomputational vector semantics aligns with PDP connectionism, while Craver’s mechanistic mosaic seeks to integrate Marr’s computational sketches with neural circuits.',
      },
      {
        targetSuiteId: 'consciousness-studies',
        targetSuiteTitle: 'Consciousness Studies',
        bridgeConcept: 'Neural Correlates of Consciousness (NCC) & Illusionism',
        structuralParallel:
          'Eliminative materialism about propositional attitudes parallels Keith Frankish’s illusionism about phenomenal qualia and Crick/Koch’s search for NCCs.',
      },
      {
        targetSuiteId: 'philosophy-of-science',
        targetSuiteTitle: 'Philosophy of Science',
        bridgeConcept: 'Intertheoretic Reduction & Scientific Realism',
        structuralParallel:
          'Nagel’s reduction model, Hooker’s New Wave reduction, and Machamer-Darden-Craver mechanisms apply general philosophy of science tools directly to neurobiology.',
      },
    ],
  },
  keyDistractors: [
    {
      id: 'neuro-dist-elim',
      trapName: 'Eliminativism vs. Identity Theory',
      confusedPair: 'Eliminative Materialism vs. Mind-Brain Identity Theory',
      whySmartLearnersFallForIt:
        'Both are tough-minded physicalist positions opposing substance dualism.',
      exactDistinction:
        'Identity theory *preserves* beliefs and pains by identifying them with brain states (like lightning = electrical discharge); eliminative materialism claims folk-psychological categories do not exist in reality and must be discarded (like witches or phlogiston).',
    },
    {
      id: 'neuro-dist-nagel-bickle',
      trapName: 'Nagelian Deduction vs. Bickle’s Ruthlessness',
      confusedPair: 'Nagelian Reduction vs. Bickle’s Ruthless Reductionism',
      whySmartLearnersFallForIt:
        'Both champion reductionism against anti-reductionist autonomy.',
      exactDistinction:
        'Nagel requires formal deductive bridge laws connecting two mature linguistic theories; Bickle skips bridge laws and intermediate psychological theories altogether in favor of direct molecular intervention and behavioral tracking.',
    },
    {
      id: 'neuro-dist-libet-times',
      trapName: 'W-Time vs. RP Onset vs. Motor Act',
      confusedPair: 'Readiness Potential Onset (-550 ms) vs. Conscious Urge W (-200 ms)',
      whySmartLearnersFallForIt:
        'Multiple millisecond timings are cited across Libet literature (including Type I RP at -1050 ms when pre-planned).',
      exactDistinction:
        'In spontaneous Type II trials, RP starts ~550 ms before EMG muscle onset (0 ms), conscious urge W occurs ~200 ms before EMG (leaving ~350 ms gap), and Libet’s conscious veto operates in the ~150–200 ms before movement.',
    },
    {
      id: 'neuro-dist-mereology',
      trapName: 'Mereological Fallacy vs. Eliminative Materialism',
      confusedPair: 'Bennett & Hacker’s Critique vs. Churchland’s Eliminativism',
      whySmartLearnersFallForIt:
        'Both harshly criticize common ways cognitive neuroscientists talk about the mind and brain.',
      exactDistinction:
        'Churchland rejects everyday folk psychology as a false empirical theory; Bennett & Hacker *defend* ordinary person-level psychological grammar (Wittgensteinian) and rebuke neuroscientists for misapplying it to brain parts.',
    },
    {
      id: 'neuro-dist-reverse-inf',
      trapName: 'Forward Inference vs. Reverse Inference',
      confusedPair: 'Task-to-Brain Mapping vs. Brain-to-Mind Reverse Inference',
      whySmartLearnersFallForIt:
        'If fear activates the amygdala, seeing amygdala activation feels like proof of fear.',
      exactDistinction:
        'Forward inference shows P(Activation | Mental State); reverse inference invalidly infers P(Mental State | Activation) without accounting for base rates and low region selectivity (amygdala also activates for positive salience and novelty).',
    },
  ],
  questions: [
    // BASIC (Q1 - Q12)
    {
      id: 'neuro-q01',
      number: 1,
      tier: 'Basic',
      topic: 'Co-Evolutionary Strategy',
      sourceAnchor: 'Patricia S. Churchland, Neurophilosophy (1986)',
      stem: 'What methodological stance did Patricia Churchland’s *Neurophilosophy* (1986) advocate regarding the relationship between philosophy of mind, psychology, and neuroscience?',
      options: [
        'Philosophers should deduce the nature of mind purely from linguistic intuitions without reading neurobiology',
        'Neuroscience must halt until philosophers finalize an a priori definition of consciousness',
        'Psychology and neuroscience should co-evolve iteratively, with discoveries at each level constraining and revising concepts at the other',
        'Dualism is the only framework compatible with synaptic physiology',
      ],
      correctIndex: 2,
      correctExplanation:
        'Patricia Churchland pioneered a naturalistic co-evolutionary strategy where cognitive psychology and neurobiology inform and reshape one another without armchair isolation.',
      distractorAnalysis: {
        0: {
          trapName: 'Armchair Isolationism',
          whyTempting: 'Analytic philosophy traditionally privileged conceptual analysis.',
          refutation: 'Churchland’s whole book argued against insulating philosophy of mind from empirical neuroscience.',
        },
        1: {
          trapName: 'A Priori Gatekeeping',
          whyTempting: 'Some critics demand prior conceptual clarity.',
          refutation: 'Churchland argued scientific concepts evolve *through* empirical discovery rather than waiting on finished armchair definitions.',
        },
        3: {
          trapName: 'Dualist Inversion',
          whyTempting: 'Descartes and Eccles defended interactionist dualism.',
          refutation: 'Churchland is a thoroughgoing physicalist who explicitly dismantles Cartesian dualism.',
        },
      },
    },
    {
      id: 'neuro-q02',
      number: 2,
      tier: 'Basic',
      topic: 'Eliminative Materialism Core',
      sourceAnchor: 'Paul M. Churchland, "Eliminative Materialism and the Propositional Attitudes" (1981)',
      stem: 'How does Paul Churchland’s eliminative materialism view commonsense "folk psychology" (explaining action via beliefs and desires)?',
      options: [
        'As a stagnant, radically false empirical theory destined to be replaced—like phlogiston or caloric—by mature neuroscience',
        'As an infallible phenomenological foundation for all empirical science',
        'As smoothly identical to classical Greek physics',
        'As a purely formal deductive logic free of empirical commitments',
      ],
      correctIndex: 0,
      correctExplanation:
        'Churchland treats folk psychology as an empirical explanatory framework whose 2,500-year stagnation and failure to explain sleep, learning, and mental illness warrant elimination rather than reduction.',
      distractorAnalysis: {
        1: {
          trapName: 'Incorrigibilist Error',
          whyTempting: 'Introspection makes beliefs feel undeniable.',
          refutation: 'Eliminativists explicitly deny introspective infallibility about the theoretical categories we apply to ourselves.',
        },
        2: {
          trapName: 'Historical Analogy Slip',
          whyTempting: 'Churchland invokes Aristotelian physics as another failed theory.',
          refutation: 'Folk psychology is not identical to physics; both are cited as *examples* of flawed commonsense theories.',
        },
        3: {
          trapName: 'Non-Empirical Distortion',
          whyTempting: 'Beliefs and desires play roles in practical syllogisms.',
          refutation: 'Crucial to Churchland’s argument is treating folk psychology as an *empirical* causal-explanatory theory subject to empirical refutation.',
        },
      },
    },
    {
      id: 'neuro-q03',
      number: 3,
      tier: 'Basic',
      topic: 'Elimination vs. Reduction',
      sourceAnchor: 'Paul M. Churchland (1981); Ernest Nagel (1961)',
      stem: 'Which pair of historical scientific transitions best illustrates the difference between smooth *reduction* and *elimination*?',
      options: [
        'Reduction: phlogiston to oxygen; Elimination: temperature to mean molecular kinetic energy',
        'Reduction: alchemy to astrology; Elimination: geometry to arithmetic',
        'Reduction: temperature to mean molecular kinetic energy; Elimination: phlogiston to oxygen combustion chemistry',
        'Reduction: optics to phrenology; Elimination: water to H2O',
      ],
      correctIndex: 2,
      correctExplanation:
        'Temperature was preserved and smoothly reduced to mean molecular kinetic energy (identity), whereas phlogiston failed to map onto oxygen chemistry and was eliminated from ontology.',
      distractorAnalysis: {
        0: {
          trapName: 'Exact Inversion',
          whyTempting: 'Contains both canonical textbook examples.',
          refutation: 'Phlogiston was eliminated (no referent exists), whereas temperature was reduced (retained as molecular motion).',
        },
        1: {
          trapName: 'Pseudoscience / Formal Swap',
          whyTempting: 'Alchemy was replaced by chemistry.',
          refutation: 'Neither astrology nor geometry/arithmetic represents a standard empirical reduction-vs-elimination pair.',
        },
        3: {
          trapName: 'Water-H2O Inversion',
          whyTempting: 'Water = H2O is a famous reduction/identity case.',
          refutation: 'Water was *reduced* to H2O, not eliminated; phrenology was debunked, not a reducing science for optics.',
        },
      },
    },
    {
      id: 'neuro-q04',
      number: 4,
      tier: 'Basic',
      topic: 'Hebbian Plasticity',
      sourceAnchor: 'Donald Hebb, The Organization of Behavior (1949)',
      stem: 'What physiological rule did Donald Hebb propose in 1949 as the cellular basis for associative learning?',
      options: [
        'Neurons permanently stop forming synapses at age five',
        'Every single memory is stored inside a single immortal cortical neuron',
        'Action potentials travel backward down axons to erase prior memories',
        'When axon of cell A repeatedly and persistently takes part in firing cell B, metabolic or growth changes increase A’s efficiency as one of the cells firing B',
      ],
      correctIndex: 3,
      correctExplanation:
        'Hebb’s postulate (popularly summarized as "cells that fire together, wire together") posited activity-dependent synaptic strengthening when presynaptic firing consistently precedes and drives postsynaptic firing.',
      distractorAnalysis: {
        0: {
          trapName: 'Hardwired Static Brain Myth',
          whyTempting: 'Early 20th-century neurology doubted adult neuroplasticity.',
          refutation: 'Hebb’s entire insight introduced ongoing structural synaptic plasticity during learning.',
        },
        1: {
          trapName: 'Grandmother Cell Fallacy',
          whyTempting: 'Hebb discussed cell assemblies.',
          refutation: 'Hebb proposed distributed, overlapping *cell assemblies*, not isolated single-neuron storage.',
        },
        2: {
          trapName: 'Retrograde Erasure Confusion',
          whyTempting: 'Backpropagating action potentials exist in dendrites.',
          refutation: 'Hebbian coincidence strengthens rather than systematically erases associative links.',
        },
      },
    },
    {
      id: 'neuro-q05',
      number: 5,
      tier: 'Basic',
      topic: 'Readiness Potential (Bereitschaftspotential)',
      sourceAnchor: 'Kornhuber & Deecke (1965); Libet et al. (1983)',
      stem: 'What is the "Readiness Potential" (Bereitschaftspotential) measured in Benjamin Libet’s famous 1983 experiment?',
      options: [
        'A spike in muscle tension measured at the fingertips after movement ends',
        'A blood-oxygen signal restricted solely to primary visual cortex V1',
        'A slow negative EEG electrical shift over supplementary motor cortex preceding voluntary self-paced movement',
        'The verbal clock reading spoken aloud by the experimenter',
      ],
      correctIndex: 2,
      correctExplanation:
        'Discovered by Kornhuber and Deecke (1965), the Readiness Potential is a slow negative cortical potential recorded over motor/premotor areas roughly 500–1000 ms prior to spontaneous voluntary movement.',
      distractorAnalysis: {
        0: {
          trapName: 'EMG Confusion',
          whyTempting: 'Libet also recorded EMG to mark muscle onset.',
          refutation: 'EMG measures peripheral muscle activation at 0 ms, whereas RP is the preceding central EEG brain potential.',
        },
        1: {
          trapName: 'Sensory Area Swap',
          whyTempting: 'Subjects watched a rotating visual clock.',
          refutation: 'The RP is recorded at vertex/motor-preparatory scalp sites (Cz), not V1 visual cortex.',
        },
        3: {
          trapName: 'Behavioral Timing Confusion',
          whyTempting: 'The clock dial marks "W-time."',
          refutation: 'W-time is the subject’s reported awareness of the urge, not the electrophysiological Readiness Potential.',
        },
      },
    },
    {
      id: 'neuro-q06',
      number: 6,
      tier: 'Basic',
      topic: 'Libet’s Conscious Veto ("Free Won’t")',
      sourceAnchor: 'Benjamin Libet, Mind Time (2004); Brain (1983)',
      stem: 'Although Libet concluded that unconscious brain activity initiates spontaneous urges before conscious awareness, how did he preserve a role for conscious control?',
      options: [
        'By denying that the Readiness Potential exists in human subjects',
        'By claiming conscious decisions travel backward in time',
        'By proposing a conscious "veto" power ("free won’t") during the ~150–200 ms window between conscious urge awareness (W) and muscle movement',
        'By showing subjects can move their wrists without any brain activity',
      ],
      correctIndex: 2,
      correctExplanation:
        'Libet argued that while the urge arises unconsciously, consciousness retains executive veto control in the remaining ~150–200 ms before final motor execution ("we may not have free will, but we have free won’t").',
      distractorAnalysis: {
        0: {
          trapName: 'Empirical Self-Denial',
          whyTempting: 'Critics questioned RP interpretation.',
          refutation: 'Libet discovered the temporal offset between RP and W and never denied his EEG recordings.',
        },
        1: {
          trapName: 'Backwards-Referral Confusion',
          whyTempting: 'Libet *did* propose backward sensory referral in earlier 1979 skin-stimulation experiments.',
          refutation: 'His *sensory* backward-referral hypothesis concerned somatosensory timing, whereas his voluntary *action* model appealed to a conscious veto.',
        },
        3: {
          trapName: 'Dualist Violation',
          whyTempting: 'Libertarian will sounds non-physical.',
          refutation: 'Libet assumed physical motor execution requires cortical output; he only left open whether the veto itself has neural antecedents.',
        },
      },
    },
    {
      id: 'neuro-q07',
      number: 7,
      tier: 'Basic',
      topic: 'Split-Brain Interpreter',
      sourceAnchor: 'Michael Gazzaniga (1985, 2011); Roger Sperry',
      stem: 'In Michael Gazzaniga’s studies of callosotomy ("split-brain") patients, what striking phenomenon led him to posit a left-hemisphere "interpreter" module?',
      options: [
        'When the right hemisphere performs an action triggered by an unseen cue (e.g., walking after seeing "walk"), the uninformed left hemisphere confidently fabricates a plausible post-hoc explanation',
        'Patients effortlessly read text flashed exclusively to the right hemisphere aloud without error',
        'Severing the corpus callosum doubles IQ test scores immediately',
        'Both hemispheres permanently lose all emotional reactivity',
      ],
      correctIndex: 0,
      correctExplanation:
        'Because language production typically lateralizes to the left hemisphere, when the isolated right hemisphere obeys a visual instruction unseen by the left hemisphere, the left hemisphere confabulates a coherent narrative explaining why the person acted.',
      distractorAnalysis: {
        1: {
          trapName: 'Lateralization Reversal',
          whyTempting: 'Left visual field goes to right hemisphere.',
          refutation: 'Most split-brain patients *cannot* verbally name stimuli presented solely to the right hemisphere.',
        },
        2: {
          trapName: 'Medical Fantasy',
          whyTempting: 'Surgery treats severe epilepsy.',
          refutation: 'Callosotomy reduces seizures, not by boosting IQ.',
        },
        3: {
          trapName: 'Affective Erasure',
          whyTempting: 'Hemispheres are disconnected.',
          refutation: 'Subcortical limbic pathways remain intact, so emotional states still cross hemispheres even when visual/propositional info does not.',
        },
      },
    },
    {
      id: 'neuro-q08',
      number: 8,
      tier: 'Basic',
      topic: 'Long-Term Potentiation',
      sourceAnchor: 'Bliss & Lømo (1973); Kandel, Principles of Neural Science',
      stem: 'Why is Long-Term Potentiation (LTP) in the hippocampus philosophically significant for neurophilosophy?',
      options: [
        'It proves memories are stored in spinal fluid rather than neurons',
        'It refutes the existence of neurotransmitters',
        'It demonstrates that all human memories are innate before birth',
        'It supplies a concrete cellular and molecular mechanism linking experience-driven synaptic strengthening to learning and memory retention',
      ],
      correctIndex: 3,
      correctExplanation:
        'LTP validates Hebb’s intuition at the synaptic level, providing neurophilosophers like Churchland and Bickle with a bridge between psychological memory consolidation and molecular/cellular events.',
      distractorAnalysis: {
        0: {
          trapName: 'Fluid-Theory Regression',
          whyTempting: 'Ancient Galenic medicine invoked cerebral ventricles.',
          refutation: 'LTP occurs at physical synaptic junctions (e.g., hippocampal CA1/CA3), not in cerebrospinal fluid.',
        },
        1: {
          trapName: 'Biochemical Contradiction',
          whyTempting: 'LTP involves electrical stimulation.',
          refutation: 'Canonical hippocampal LTP depends critically on the neurotransmitter glutamate binding AMPA and NMDA receptors.',
        },
        2: {
          trapName: 'Extreme Nativism',
          whyTempting: 'Genetic proteins like CREB participate in LTP.',
          refutation: 'LTP is *activity-dependent* plasticity driven by post-birth experience, though supported by genetic machinery.',
        },
      },
    },
    {
      id: 'neuro-q09',
      number: 9,
      tier: 'Basic',
      topic: 'Nagelian Reduction Model',
      sourceAnchor: 'Ernest Nagel, The Structure of Science (1961)',
      stem: 'Under Ernest Nagel’s classical model of intertheoretic reduction, what is required to reduce psychological theory $T_P$ to neurobiological theory $T_N$?',
      options: [
        'Bridge laws connecting theoretical terms of $T_P$ with terms of $T_N$, enabling the laws of $T_P$ to be logically deduced from $T_N$ (plus boundary conditions)',
        'Proof that $T_P$ is completely false and meaningless',
        'A democratic vote among practicing psychiatrists',
        'Showing that $T_P$ contains no testable predictions',
      ],
      correctIndex: 0,
      correctExplanation:
        'Nagel formalized reduction as logical derivation of the reduced theory’s laws from the reducing theory, supplemented by bridge principles (connectability) translating predicates across vocabularies.',
      distractorAnalysis: {
        1: {
          trapName: 'Eliminativist Confusion',
          whyTempting: 'Reduction and elimination are both materialist tools.',
          refutation: 'Nagelian reduction *preserves* the reduced theory as true and derivable; *elimination* declares it false.',
        },
        2: {
          trapName: 'Sociological Caricature',
          whyTempting: 'Paradigms involve scientific consensus.',
          refutation: 'Nagel’s logical empiricist framework relies on formal deductive relations, not consensus polling.',
        },
        3: {
          trapName: 'Anti-Scientific Inversion',
          whyTempting: 'Psychoanalysis was accused of untestability.',
          refutation: 'A theory lacking testable laws cannot even be formally reduced in Nagel’s deductive schema.',
        },
      },
    },
    {
      id: 'neuro-q10',
      number: 10,
      tier: 'Basic',
      topic: 'Cortical Map Plasticity',
      sourceAnchor: 'Michael Merzenich et al. (1984); Ramachandran (1998)',
      stem: 'What did Michael Merzenich’s somatosensory mapping experiments and V. S. Ramachandran’s phantom-limb studies demonstrate about adult cerebral cortex?',
      options: [
        'Cortical sensory maps are fixed forever at the end of infancy',
        'Adult sensory maps remain dynamically plastic, reorganizing adjacent cortical territory after altered sensory input, training, or amputation',
        'Amputating a finger destroys the entire contralateral hemisphere',
        'Phantom limb sensations occur exclusively in the peripheral stump with zero cortical involvement',
      ],
      correctIndex: 1,
      correctExplanation:
        'Merzenich showed monkey somatosensory cortex remaps after digit amputation or intensive use, and Ramachandran observed facial touch evoking sensations in phantom hands due to adjacent cortical invasion.',
      distractorAnalysis: {
        0: {
          trapName: 'Critical-Period Dogma',
          whyTempting: 'Classical neurology claimed adult cortex was immutable.',
          refutation: 'Merzenich’s work directly overturned the dogma of rigid adult cortical maps.',
        },
        2: {
          trapName: 'Catastrophic Lesion Exaggeration',
          whyTempting: 'Deafferentation alters cortical inputs.',
          refutation: 'Adjacent cortical representations invade the deafferented zone; the hemisphere remains alive and active.',
        },
        3: {
          trapName: 'Peripheral-Only Fallacy',
          whyTempting: 'Neuromas in the stump also contribute signals.',
          refutation: 'Ramachandran’s facial-to-phantom-hand cross-activation demonstrates central cortical reorganization.',
        },
      },
    },
    {
      id: 'neuro-q11',
      number: 11,
      tier: 'Basic',
      topic: 'Localization vs. Holism',
      sourceAnchor: 'Paul Broca (1861); Karl Lashley (1929); Bechtel & Richardson (1993)',
      stem: 'What historical tension in neuroscience does the debate between Paul Broca’s speech-area findings and Karl Lashley’s "equipotentiality" illustrate?',
      options: [
        'Whether glial cells conduct faster action potentials than axons',
        'Whether neurons contain DNA',
        'Whether psychological functions localize to discrete specialized brain regions or emerge diffusely across distributed cortical mass',
        'Whether EEG measures magnetic fields or X-rays',
      ],
      correctIndex: 2,
      correctExplanation:
        'Broca’s lesion correlation inaugurated strict functional localization, while Lashley’s rat maze lesion studies suggested mass action and equipotentiality—a tension modern network neuroscience resolves via distributed, partially specialized circuits.',
      distractorAnalysis: {
        0: {
          trapName: 'Cellular Micro-Detour',
          whyTempting: 'Glia modulate synapses.',
          refutation: 'Broca and Lashley studied macroscopic cortical lesions and behavioral deficits, not glial velocity.',
        },
        1: {
          trapName: 'Molecular Irrelevance',
          whyTempting: 'DNA was discovered later.',
          refutation: 'Genetic biology was outside the classical localization-vs-holism dispute.',
        },
        3: {
          trapName: 'Instrumentation Nonsense',
          whyTempting: 'MEG measures magnetic fields and EEG measures electrical potentials.',
          refutation: 'Broca and Lashley used lesion-deficit methods, not EEG or X-rays.',
        },
      },
    },
    {
      id: 'neuro-q12',
      number: 12,
      tier: 'Basic',
      topic: 'Phineas Gage & Somatic Markers',
      sourceAnchor: 'Antonio Damasio, Descartes’ Error (1994)',
      stem: 'In Antonio Damasio’s neurophilosophical analysis of Phineas Gage and ventromedial prefrontal (vmPFC) patients, what does the "Somatic Marker Hypothesis" claim?',
      options: [
        'Emotionally valenced bodily signals ("somatic markers") guide practical decision-making by biasing options under real-world uncertainty',
        'Pure cold reason functions best when completely severed from bodily emotion',
        'Prefrontal damage eliminates all procedural motor skills like walking',
        'Descartes correctly proved the mind has zero dependence on bodily emotion',
      ],
      correctIndex: 0,
      correctExplanation:
        'Damasio observed that vmPFC patients retain high IQ and abstract logic yet make catastrophic life decisions because they lack affective somatic markers biasing risky choices—challenging "Descartes’ error" of divorcing reason from emotion.',
      distractorAnalysis: {
        1: {
          trapName: 'Cartesian Inversion',
          whyTempting: 'Stoic and rationalist caricatures treat emotion as an obstacle to reason.',
          refutation: 'Damasio calls that exact separation "Descartes’ error" and argues emotion is essential to practical rationality.',
        },
        2: {
          trapName: 'Motor Deficit Confusion',
          whyTempting: 'Frontal lobe contains motor cortex.',
          refutation: 'vmPFC lesions impair social-affective decision-making while sparing basic motor locomotion and IQ.',
        },
        3: {
          trapName: 'Title Misreading',
          whyTempting: 'The book is titled *Descartes’ Error*.',
          refutation: 'Damasio explicitly *critiques* Descartes’ separation of rational mind from embodied emotion.',
        },
      },
    },

    // INTERMEDIATE (Q13 - Q25)
    {
      id: 'neuro-q13',
      number: 13,
      tier: 'Intermediate',
      topic: 'Multiple Realizability & Reduction',
      sourceAnchor: 'Jerry Fodor, "Special Sciences" (1974); Jaegwon Kim (1992)',
      stem: 'Why did Jerry Fodor’s multiple-realizability argument threaten classical Nagelian bridge-law reduction of psychology to neuroscience?',
      options: [
        'Because neurons cannot fire action potentials in mammals',
        'Because if a single psychological kind (e.g., monetary exchange or pain) can be realized by wildly heterogeneous physical structures, the corresponding physical disjunction fails to form a unified natural kind in basic science',
        'Because bridge laws violate quantum uncertainty',
        'Because psychology uses statistical p-values',
      ],
      correctIndex: 1,
      correctExplanation:
        'Fodor argued that bridge laws must map natural kinds to natural kinds; if a mental kind maps onto an open-ended disjunction of distinct neural/silicon structures, the lower-level disjunction is not a genuine law-governed kind.',
      distractorAnalysis: {
        0: {
          trapName: 'Biological Falsehood',
          whyTempting: 'Mentioning mammals echoes Putnam’s octopus-vs-mammal pain example.',
          refutation: 'Mammals obviously have action potentials; Putnam/Fodor contrast distinct species or substrates.',
        },
        2: {
          trapName: 'Quantum Red Herring',
          whyTempting: 'Physics underlies reduction.',
          refutation: 'Fodor’s argument rests on functional taxonomy and natural kinds, not Heisenberg uncertainty.',
        },
        3: {
          trapName: 'Statistical Irrelevance',
          whyTempting: 'Special sciences use statistics.',
          refutation: 'Statistical methodology does not block bridge laws; heterogeneous realization does.',
        },
      },
    },
    {
      id: 'neuro-q14',
      number: 14,
      tier: 'Intermediate',
      topic: 'New Wave Reductionism',
      sourceAnchor: 'Clifford Hooker (1981); John Bickle, Psychoneural Reduction (1998)',
      stem: 'How does Hooker and Bickle’s "New Wave Reductionism" modify Nagel’s classical reduction model to accommodate messy empirical science?',
      options: [
        'Instead of deducing the unrevised higher-level theory $T_R$, it constructs an analog "equipotent image" $T_R^*$ inside the lower-level theory $T_B$ and places the case on a spectrum from smooth retention to elimination',
        'It demands direct one-to-one translation of unrevised folk terms into physics',
        'It abandons neuroscience in favor of phenomenology',
        'It insists that every mental state must be identical across all alien species',
      ],
      correctIndex: 0,
      correctExplanation:
        'New Wave reductionism avoids strict Nagelian bridge laws: neurobiology builds an isomorphic model ($T_R^*$) mimicking the causal relations of psychology, letting researchers evaluate how closely the old theory survives (retention vs. revision vs. elimination).',
      distractorAnalysis: {
        1: {
          trapName: 'Nagelian Regression',
          whyTempting: 'That describes Nagel’s original requirement.',
          refutation: 'New Wave reductionism was invented specifically to overcome Nagel’s rigid bridge-law demand.',
        },
        2: {
          trapName: 'Tradition Swap',
          whyTempting: 'Both appear in Mind, Brain & Phenomenology.',
          refutation: 'Bickle is an uncompromising neurobiological reductionist, not a phenomenologist.',
        },
        3: {
          trapName: 'Species-Uniformity Error',
          whyTempting: 'Classic type-identity struggled with cross-species diversity.',
          refutation: 'New Wave models allow domain-specific or species-relative images without universal cross-species identity.',
        },
      },
    },
    {
      id: 'neuro-q15',
      number: 15,
      tier: 'Intermediate',
      topic: 'Ruthless Reductionism',
      sourceAnchor: 'John Bickle, Philosophy and Neuroscience: A Ruthlessly Reductive Account (2003)',
      stem: 'What characterizes John Bickle’s "ruthless reductionism" in actual neuroscientific practice?',
      options: [
        'Directly intervening on cellular and molecular mechanisms (such as CREB protein expression in LTP) and tracking behavioral effects—bypassing intermediate cognitive levels',
        'Insisting that computational cognitive psychology must remain completely autonomous from molecular biology',
        'Eliminating all animal behavioral assays from neuroscience journals',
        'Explaining consciousness solely through sociological surveys',
      ],
      correctIndex: 0,
      correctExplanation:
        'Bickle characterizes real neurobiology’s "intervene cellularly/molecularly and track behaviorally" methodology as bypassing intermediate functional-box psychology to ground behavioral memory directly in molecular pathways.',
      distractorAnalysis: {
        1: {
          trapName: 'Anti-Reductionist Flip',
          whyTempting: 'Autonomy is Fodor’s view.',
          refutation: 'Ruthless reductionism explicitly rejects cognitive autonomy as temporary scaffolding.',
        },
        2: {
          trapName: 'Assay Elimination Mistake',
          whyTempting: 'Bickle focuses on molecules.',
          refutation: 'Behavioral assays (like Morris water maze or fear conditioning) are essential to Bickle’s "track behaviorally" second step.',
        },
        3: {
          trapName: 'Disciplinary Inversion',
          whyTempting: 'Social neuroscience studies social behavior.',
          refutation: 'Bickle descends to intracellular biochemistry, the opposite of sociology.',
        },
      },
    },
    {
      id: 'neuro-q16',
      number: 16,
      tier: 'Intermediate',
      topic: 'New Mechanistic Philosophy of Neuroscience',
      sourceAnchor: 'Machamer, Darden & Craver (2000); Carl Craver (2007)',
      stem: 'In the Machamer-Darden-Craver (MDC) framework, what constitutes a neural "mechanism"?',
      options: [
        'A clockwork analogy requiring gears and springs inside the skull',
        'Entities and activities organized spatially, temporally, and causally such that they are productive of regular changes from set-up to termination conditions',
        'A set of universal exceptionless laws deduced from quantum mechanics',
        'An unexplained correlation matrix with no causal parts',
      ],
      correctIndex: 1,
      correctExplanation:
        'MDC characterizes mechanisms dualistically in terms of *entities* (e.g., ion channels, vesicles, neurons) and *activities* (binding, depolarizing, releasing) whose organization produces a target phenomenon.',
      distractorAnalysis: {
        0: {
          trapName: '17th-Century Clockwork Literalism',
          whyTempting: '"Mechanism" evokes Descartes’s mechanical puppets.',
          refutation: 'Modern mechanistic neuroscience explicitly rejects simple push-pull mechanical determinism in favor of biochemical, electrical, and stochastic activities.',
        },
        2: {
          trapName: 'Covering-Law Confusion',
          whyTempting: 'Hempel’s DN model relies on universal laws.',
          refutation: 'MDC and Craver developed mechanistic explanation precisely as an alternative to Hempel’s covering-law model in biology.',
        },
        3: {
          trapName: 'Black-Box Correlation',
          whyTempting: 'Machine learning models capture correlations.',
          refutation: 'Mechanistic explanation demands opening the black box to specify constitutive parts and their causal interactions.',
        },
      },
    },
    {
      id: 'neuro-q17',
      number: 17,
      tier: 'Intermediate',
      topic: 'Decomposition & Localization',
      sourceAnchor: 'William Bechtel & Robert Richardson, Discovering Complexity (1993)',
      stem: 'According to Bechtel and Richardson, what are the two primary heuristic research strategies scientists use to uncover complex biological mechanisms?',
      options: [
        'Falsification and theological deduction',
        'Introspective bracketing and linguistic stipulation',
        'Functional decomposition (breaking a capacity into sub-operations) and physical localization (mapping sub-operations onto structural components)',
        'Elimination and pure mathematical axiomatization',
      ],
      correctIndex: 2,
      correctExplanation:
        'Bechtel and Richardson analyze scientific discovery through decomposition (functional/structural partitioning) and localization, noting that iterative failures of simple localization force integrated network revisions.',
      distractorAnalysis: {
        0: {
          trapName: 'Popperian/Scholastic Blend',
          whyTempting: 'Falsification is a major philosophy of science heuristic.',
          refutation: 'Bechtel and Richardson specifically examine *mechanistic discovery* via decomposition and localization.',
        },
        1: {
          trapName: 'Phenomenological Borrowing',
          whyTempting: 'Bracketing (epoché) is Husserl’s method.',
          refutation: 'Discovering brain mechanisms relies on experimental decomposition and lesion/recording localization, not epoché.',
        },
        3: {
          trapName: 'Formalist Drift',
          whyTempting: 'Axiomatization appears in Nagel.',
          refutation: 'Bechtel stresses empirical heuristic discovery rather than formal axiomatic deduction.',
        },
      },
    },
    {
      id: 'neuro-q18',
      number: 18,
      tier: 'Intermediate',
      topic: 'Reverse Inference in fMRI',
      sourceAnchor: 'Russell Poldrack, "Can Cognitive Processes Be Inferred from Neuroimaging Data?" (Trends in Cognitive Sciences, 2006)',
      stem: 'Why does Russell Poldrack warn against naive "reverse inference" in cognitive neuroscience (e.g., inferring a subject feels romantic love solely because the insula or caudate activates)?',
      options: [
        'Because fMRI scanners measure bone density rather than blood oxygenation',
        'Because BOLD signals occur 10 minutes before stimulus onset',
        'Because the insula never activates in living humans',
        'Because most brain regions are multifunctional (low selectivity), so P(Mental State | Brain Activation) cannot be deduced without accounting for the region’s base-rate activation across other tasks',
      ],
      correctIndex: 3,
      correctExplanation:
        'By Bayes’ theorem, inferring a cognitive process from region activation depends on selectivity: if a region activates across pain, disgust, language, and reward, observing activation provides weak diagnostic evidence for one specific state.',
      distractorAnalysis: {
        0: {
          trapName: 'Physics Error',
          whyTempting: 'CT uses X-rays for bone/tissue density.',
          refutation: 'fMRI measures Blood-Oxygen-Level-Dependent (BOLD) hemodynamic responses.',
        },
        1: {
          trapName: 'Hemodynamic Lag Reversal',
          whyTempting: 'fMRI has a temporal lag.',
          refutation: 'The BOLD hemodynamic response *peaks* ~4–6 seconds *after* neural activity, not 10 minutes before.',
        },
        2: {
          trapName: 'Anatomical Falsehood',
          whyTempting: 'Low selectivity sounds obscure.',
          refutation: 'The problem is precisely that the insula activates *too often* across diverse paradigms.',
        },
      },
    },
    {
      id: 'neuro-q19',
      number: 19,
      tier: 'Intermediate',
      topic: 'State-Space Semantics',
      sourceAnchor: 'Paul M. Churchland, A Neurocomputational Perspective (1989)',
      stem: 'In Paul Churchland’s neurocomputational alternative to folk psychology, how are concepts and perceptions encoded in biological brains?',
      options: [
        'As positions and trajectories in high-dimensional neuronal activation vector spaces sculpted by synaptic weight configurations',
        'As English sentences stored sequentially in hippocampal DNA',
        'As immutable Cartesian ideas imprinted by God',
        'As literal 2D photographic negatives behind the retina',
      ],
      correctIndex: 0,
      correctExplanation:
        'Churchland replaces sentence-like propositional attitudes with state-space semantics: sensory inputs pass through synaptic weight matrices to produce points in activation space, where similarity corresponds to geometric proximity (e.g., face-space or color-space).',
      distractorAnalysis: {
        1: {
          trapName: 'Mentalese/Molecular Hybrid Error',
          whyTempting: 'Fodor posits internal sentences.',
          refutation: 'Churchland rejects sentential representation altogether.',
        },
        2: {
          trapName: 'Rationalist Dualism',
          whyTempting: 'Innate ideas resemble nativism.',
          refutation: 'Churchland’s synaptic weights are learned empirically through experience-driven adjustment.',
        },
        3: {
          trapName: 'Retinal Photography Myth',
          whyTempting: 'Early visual maps are retinotopic.',
          refutation: 'High-dimensional activation vectors encode abstract similarity structures across faces, sounds, and motor plans, not literal photographs.',
        },
      },
    },
    {
      id: 'neuro-q20',
      number: 20,
      tier: 'Intermediate',
      topic: 'Mental Illness & Neuropsychiatry',
      sourceAnchor: 'Dominic Murphy (2006); George Graham (2010)',
      stem: 'In neurophilosophy of psychiatry, how do "medical-model" neuropsychiatrists (like Dominic Murphy) differ from strict Szaszian anti-psychiatrists?',
      options: [
        'Anti-psychiatrists view depression as purely a brain tumor',
        'Anti-psychiatrists mandate compulsory pharmacological treatment for all citizens',
        'Neuropsychiatrists deny that neurotransmitters affect mood',
        'Neuropsychiatrists treat psychiatric disorders as dysfunctions in evolved neurocognitive mechanisms (often shaped by social context), whereas Szasz denied mental illness is genuine disease absent literal somatic tissue lesions',
      ],
      correctIndex: 3,
      correctExplanation:
        'Thomas Szasz famously argued "mental illness is a myth" because real disease requires demonstrable anatomical tissue lesions; modern neuropsychiatry defends multilevel mechanistic dysfunction across neural circuits and cognitive systems.',
      distractorAnalysis: {
        0: {
          trapName: 'Position Reversal',
          whyTempting: 'Tumors are literal lesions.',
          refutation: 'Szasz held that brain tumors are *neurological* diseases, whereas functional "mental illnesses" without lesions are merely "problems in living."',
        },
        1: {
          trapName: 'Coercion Reversal',
          whyTempting: 'Psychiatry historically involved institutionalization.',
          refutation: 'Szasz passionately *opposed* coercive psychiatric diagnosis and involuntary treatment.',
        },
        2: {
          trapName: 'Biological Denial',
          whyTempting: 'Some theorists stress social context.',
          refutation: 'Neuropsychiatrists integrate neurotransmitter and circuit mechanisms with cognitive-environmental factors.',
        },
      },
    },
    {
      id: 'neuro-q21',
      number: 21,
      tier: 'Intermediate',
      topic: 'Mele’s Critique of Libet',
      sourceAnchor: 'Alfred Mele, Effective Intentions: The Power of Conscious Will (2009)',
      stem: 'What key conceptual distinction does Alfred Mele deploy to challenge the inference that Libet’s Readiness Potential reveals an unconscious *decision* before W-time?',
      options: [
        'Distinguishing between motor nerves and sensory nerves',
        'Distinguishing between left-handed and right-handed clocks',
        'Distinguishing between an unconscious *urge* or preparatory readiness to act soon and a settled *proximal intention/decision* to flex now',
        'Distinguishing between REM sleep and deep coma',
      ],
      correctIndex: 2,
      correctExplanation:
        'Mele argues that early Type II RP (~550 ms) may merely index an emerging urge or motor preparation ("getting ready to decide"), not a settled decision—allowing conscious proximal deciding to occur at or around W-time.',
      distractorAnalysis: {
        0: {
          trapName: 'Basic Anatomy Diversion',
          whyTempting: 'Motor and sensory paths differ.',
          refutation: 'Mele’s critique targets the *action-theoretic* equivalence between RP and decision, not peripheral nerve anatomy.',
        },
        1: {
          trapName: 'Apparatus Trivia',
          whyTempting: 'Libet used a rotating spot clock.',
          refutation: 'Mele does critique clock-reading accuracy, yet his central philosophical wedge is urge/preparation vs. proximal decision.',
        },
        3: {
          trapName: 'Arousal Irrelevance',
          whyTempting: 'EEG distinguishes sleep stages.',
          refutation: 'All Libet subjects are awake and attentive during trials.',
        },
      },
    },
    {
      id: 'neuro-q22',
      number: 22,
      tier: 'Intermediate',
      topic: 'Dennett on Conscious Timing',
      sourceAnchor: 'Daniel Dennett, Consciousness Explained (1991); Freedom Evolves (2003)',
      stem: 'How does Daniel Dennett critique the presuppositions of Benjamin Libet’s W-time clock experiment?',
      options: [
        'He argues the rotating clock moves too slowly for human vision',
        'He claims humans possess libertarian immaterial souls that defy physics',
        'He diagnoses a "Cartesian Theater" fallacy: assuming there is a single finish line in the brain where a "decision" meets an "awareness" at an exact instantaneous timestamp',
        'He asserts EEG electrodes measure heartbeats instead of cortical currents',
      ],
      correctIndex: 2,
      correctExplanation:
        'Dennett argues Libet treats consciousness as a single central theater watching a clock dial, whereas distributed neural processing integrates timing across extended intervals (multiple drafts) with no privileged zero-duration instant of conscious entry.',
      distractorAnalysis: {
        0: {
          trapName: 'Hardware Speed Guess',
          whyTempting: 'The clock rotates once every 2.56 seconds.',
          refutation: 'Dennett’s critique is philosophical (Cartesian materialism), though methodological clock-lag issues are also noted by others.',
        },
        1: {
          trapName: 'Libertarian Inversion',
          whyTempting: 'Dennett defends free will against Libet.',
          refutation: 'Dennett is a staunch *compatibilist* and physicalist who rejects immaterial souls.',
        },
        3: {
          trapName: 'ECG Nonsense',
          whyTempting: 'Physiological artifacts can contaminate EEG.',
          refutation: 'The RP is a verified cortical motor potential, not a cardiac artifact.',
        },
      },
    },
    {
      id: 'neuro-q23',
      number: 23,
      tier: 'Intermediate',
      topic: 'Neuroethics of Cognitive Enhancement',
      sourceAnchor: 'Martha Farah (2002); Neil Levy, Neuroethics (2007)',
      stem: 'In Neil Levy’s *Neuroethics*, what does the "parity principle" (applied to neurotechnology and cognitive enhancement) imply?',
      options: [
        'Unless a moral difference exists between internal pharmacological/neural interventions and external environmental scaffolds (like education or notebooks), we should evaluate them on equal ethical footing',
        'All pharmaceutical enhancers should be banned without exception',
        'External tools are always morally superior to brain implants',
        'Only medical doctors may read philosophy',
      ],
      correctIndex: 0,
      correctExplanation:
        'Drawing on Clark & Chalmers’s extended mind framework, Levy argues that because cognition already spans brain and environment, altering brain chemistry should not face special moral stigma purely for being "internal" unless it brings distinct harms like coercion or unfairness.',
      distractorAnalysis: {
        1: {
          trapName: 'Bioconservative Inversion',
          whyTempting: 'Leon Kass and Sandel resist biological enhancement.',
          refutation: 'Levy’s parity principle explicitly pushes back against arbitrary internalist bioconservatism.',
        },
        2: {
          trapName: 'Internal-External Bias',
          whyTempting: 'Pills feel invasive compared to books.',
          refutation: 'The parity principle specifically rejects privileging external over internal means merely due to the skin boundary.',
        },
        3: {
          trapName: 'Professional Gatekeeping',
          whyTempting: 'Neuroethics engages clinical practice.',
          refutation: 'Irrelevant caricature of medical licensing.',
        },
      },
    },
    {
      id: 'neuro-q24',
      number: 24,
      tier: 'Intermediate',
      topic: 'Local Reduction & Disjunctive Kinds',
      sourceAnchor: 'Jaegwon Kim, "Multiple Realization and the Metaphysics of Reduction" (1992)',
      stem: 'How did Jaegwon Kim respond to Fodor’s multiple-realizability argument against psychoneural reduction?',
      options: [
        'By embracing Cartesian interactionist dualism',
        'By arguing that if a mental kind (like pain) has heterogeneous physical realizers, it fractures into distinct *species-specific* or *structure-specific* local reductions rather than remaining an autonomous unified scientific kind',
        'By claiming octopuses feel no pain whatsoever',
        'By endorsing Paul Churchland’s complete elimination of neuroscience',
      ],
      correctIndex: 1,
      correctExplanation:
        'Kim argued that causal powers belong to physical realizers; therefore, if human pain and octopus pain are realized differently, "pain" is a disjunctive functional concept that locally reduces to human-pain-mechanism and octopus-pain-mechanism separately.',
      distractorAnalysis: {
        0: {
          trapName: 'Dualist Misattribution',
          whyTempting: 'Kim famously discussed the exclusion problem against non-reductive physicalism.',
          refutation: 'Kim used the exclusion problem to push *toward* local physical reduction, not dualism.',
        },
        2: {
          trapName: 'Animal Sentience Denial',
          whyTempting: 'He targets cross-species unity.',
          refutation: 'Kim grants octopuses feel pain; he questions whether "pain" forms one unified cross-species causal natural kind.',
        },
        3: {
          trapName: 'Subject Flip',
          whyTempting: 'Churchland is an eliminativist.',
          refutation: 'Churchland never eliminates neuroscience (he champions it!), and Kim defends local reduction rather than radical eliminativism.',
        },
      },
    },
    {
      id: 'neuro-q25',
      number: 25,
      tier: 'Intermediate',
      topic: 'Heuristic Identity Theory',
      sourceAnchor: 'William Bechtel & Robert McCauley (1999)',
      stem: 'What makes Bechtel and McCauley’s "Heuristic Identity Theory" different from classical identity claims?',
      options: [
        'It forbids neuroscientists from formulating mind-brain identity hypotheses',
        'It asserts identity can never guide experimental design',
        'It identifies mental states exclusively with liver enzymes',
        'It treats mind-brain identity claims as provisional working *heuristics* that guide cross-level empirical discovery and mutual revision rather than finished metaphysical decrees',
      ],
      correctIndex: 3,
      correctExplanation:
        'Instead of viewing "pain = C-fiber firing" as a final philosophical endpoint, Heuristic Identity Theory uses tentative cross-level identifications to predict new properties and refine both psychological and neural taxonomies.',
      distractorAnalysis: {
        0: {
          trapName: 'Prohibition Reversal',
          whyTempting: 'Anti-reductionists reject identity.',
          refutation: 'Heuristic Identity Theory actively *encourages* identity hypotheses as discovery tools.',
        },
        1: {
          trapName: 'Pragmatic Contradiction',
          whyTempting: 'Heuristics sound non-rigorous.',
          refutation: 'The core point of calling it *heuristic* is that it productively drives experimental design.',
        },
        2: {
          trapName: 'Substrate Absurdity',
          whyTempting: 'Place/Smart compared mental states to physical processes.',
          refutation: 'Identities link cognitive functions to neural structures, not liver enzymes.',
        },
      },
    },

    // ADVANCED (Q26 - Q38)
    {
      id: 'neuro-q26',
      number: 26,
      tier: 'Advanced',
      topic: 'Mutual Manipulability Criterion',
      sourceAnchor: 'Carl F. Craver, Explaining the Brain (2007), Ch. 4',
      stem: 'In Carl Craver’s mechanistic philosophy of neuroscience, how does the "mutual manipulability" criterion distinguish a *constitutive component* of a mechanism from a mere *causal background factor* (like blood oxygen supply)?',
      options: [
        'By checking which factor has larger physical mass',
        'By proving that X and S are logically synonymous in English',
        'By relying purely on resting-state fMRI correlations',
        'Component X is constitutively relevant to phenomenon S only if bottom-up interventions on X change S *and* top-down interventions on S change X—whereas background factors affect S one-way without reciprocal modulation when S is manipulated',
      ],
      correctIndex: 3,
      correctExplanation:
        'Because parts and whole bear a non-causal part-whole relationship, Craver adapts Woodward’s interventionism: you must be able both to wiggle the part (e.g., block NMDA receptors) and observe impaired spatial memory, and to engage spatial memory tasks and observe hippocampal NMDA activity.',
      distractorAnalysis: {
        0: {
          trapName: 'Physical Size Fallacy',
          whyTempting: 'Parts are smaller than wholes.',
          refutation: 'A parasitic tumor or blood supply can also be smaller than the brain without being a constitutive component of memory.',
        },
        1: {
          trapName: 'Semantic Reductionism',
          whyTempting: 'Analytic philosophy tests synonymy.',
          refutation: 'Constitutive relevance is an empirical, causal-organizational relation, not linguistic synonymy.',
        },
        2: {
          trapName: 'Passive Observation Trap',
          whyTempting: 'Resting-state connectivity is widely used.',
          refutation: 'Craver emphasizes active *experimental interventions* (lesions, optogenetics, stimulation), not passive correlation.',
        },
      },
    },
    {
      id: 'neuro-q27',
      number: 27,
      tier: 'Advanced',
      topic: 'Mosaic Unity vs. Reductive Unity',
      sourceAnchor: 'Carl F. Craver, Explaining the Brain (2007), Ch. 7',
      stem: 'Why does Carl Craver describe the unity of neuroscience as a "mosaic unity" rather than a "reductive unity"?',
      options: [
        'Because distinct sub-disciplines (molecular, cellular, systems, behavioral) contribute mutually constraining mechanistic "tiles" at different levels without collapsing all explanation to a single lowest level',
        'Because neuroscience has completely abandoned molecular biology',
        'Because every brain region resembles Roman tile artwork under a microscope',
        'Because neuroscience cannot formulate any causal explanations',
      ],
      correctIndex: 0,
      correctExplanation:
        'Against Bickle’s molecular imperialism, Craver shows how electrophysiology, anatomy, cognitive psychology, and biochemistry add indispensable constraints to one integrated multilevel mechanism.',
      distractorAnalysis: {
        1: {
          trapName: 'Molecular Exclusion Error',
          whyTempting: 'Opposing ruthless reductionism might sound anti-molecular.',
          refutation: 'Molecular biology is one vital tile in Craver’s mosaic, alongside systems and behavior.',
        },
        2: {
          trapName: 'Literal Metaphor Mistake',
          whyTempting: 'Cortical columns have geometric patterns.',
          refutation: '"Mosaic unity" is an epistemic/explanatory metaphor about integrating disciplines, not histology.',
        },
        3: {
          trapName: 'Anti-Scientific Leap',
          whyTempting: 'Pluralism can sound disorganized.',
          refutation: 'Mosaic unity is a strongly realist, causal-mechanistic model of unified explanation.',
        },
      },
    },
    {
      id: 'neuro-q28',
      number: 28,
      tier: 'Advanced',
      topic: 'Critique of Ruthless Reductionism',
      sourceAnchor: 'Carl Craver (2007); William Bechtel (2008); John Bickle (2003)',
      stem: 'What fundamental objection do mechanistic philosophers like Craver and Bechtel raise against John Bickle’s "intervene cellularly/molecularly and track behaviorally" reductionism?',
      options: [
        'Molecular manipulations are physically impossible in mice',
        'Linking CREB knockouts directly to Morris water maze swimming still silently relies on systems-level circuit organization and validated cognitive-behavioral tasks to interpret *what* the molecular change is doing',
        'Bickle fails to mention LTP anywhere in his work',
        'Behavioral tasks are completely irrelevant to psychology',
      ],
      correctIndex: 1,
      correctExplanation:
        'Without knowing how hippocampal CA1 networks encode spatial maps and what cognitive processes the Morris water maze isolates (motivation, vision, motor swim vs. spatial memory), a molecular intervention on CREB cannot explain *why* memory fails.',
      distractorAnalysis: {
        0: {
          trapName: 'Empirical Denial',
          whyTempting: 'Knockouts are complex.',
          refutation: 'Bickle draws on real, celebrated knockout studies (e.g., Alcino Silva, Eric Kandel).',
        },
        2: {
          trapName: 'Citation Falsehood',
          whyTempting: 'Tests memory of Bickle’s book.',
          refutation: 'LTP and CREB are the centerpiece case studies of Bickle’s 2003 book.',
        },
        3: {
          trapName: 'Behavior-Dismissal Error',
          whyTempting: 'Focus is on neural circuits.',
          refutation: 'Mechanists emphasize behavioral task decomposition *more* explicitly than ruthless reductionists.',
        },
      },
    },
    {
      id: 'neuro-q29',
      number: 29,
      tier: 'Advanced',
      topic: 'Haynes fMRI Decoding Study',
      sourceAnchor: 'Soon, Brass, Heinze & Haynes, Nature Neuroscience (2008)',
      stem: 'What did Soon, Brass, Heinze, and Haynes (2008) actually observe when decoding left- vs. right-hand button presses from fMRI data up to 7–10 seconds before conscious awareness?',
      options: [
        'Statistically significant above-chance decoding (~60% accuracy) in frontopolar cortex (BA10) and precuneus/posterior cingulate prior to conscious decision timing',
        '100% deterministic prediction from primary motor cortex',
        'Complete absence of prefrontal blood flow prior to action',
        'That conscious intention occurs 10 seconds *before* any neural activity',
      ],
      correctIndex: 0,
      correctExplanation:
        'Soon et al. used multivoxel pattern analysis (MVPA) to achieve ~60% decoding accuracy (10% above 50% chance) in BA10 and parietal cortex seconds ahead of awareness—statistically real, yet far short of deterministic certainty.',
      distractorAnalysis: {
        1: {
          trapName: '100% Determinism Myth',
          whyTempting: 'Media headlines claimed brains decide 10 seconds before you.',
          refutation: 'Decoding accuracy was roughly 60%—meaning 40% of predictions failed—and originated in frontopolar/parietal areas before SMA/M1.',
        },
        2: {
          trapName: 'Empirical Inversion',
          whyTempting: 'Prefrontal areas correlate with planning.',
          refutation: 'Prefrontal BA10 was precisely one of the predictive regions.',
        },
        3: {
          trapName: 'Temporal Inversion',
          whyTempting: 'Reverses the sequence.',
          refutation: 'Predictive neural patterns preceded reported conscious awareness, not vice versa.',
        },
      },
    },
    {
      id: 'neuro-q30',
      number: 30,
      tier: 'Advanced',
      topic: 'Roskies on Neuroscience and Responsibility',
      sourceAnchor: 'Adina Roskies, "Neuroscientific Challenges to Free Will and Responsibility" (TiCS, 2006)',
      stem: 'According to Adina Roskies, why can empirical neuroscience *never* by itself settle whether determinism is true or whether compatibilism fails?',
      options: [
        'Because fMRI machines are restricted to clinical hospitals',
        'Because neuroscience studies messy probabilistic/mechanistic brain processes at non-universal scales, whereas metaphysical determinism is a global thesis about physical laws and compatibilism is a philosophical thesis about the conditions for moral agency',
        'Because humans have zero neurons in the frontal lobe',
        'Because moral responsibility requires violating conservation of momentum',
      ],
      correctIndex: 1,
      correctExplanation:
        'Roskies distinguishes "mechanism" (brain processes have physical mechanisms, which compatibilists already accept) from universal physical determinism; moreover, showing brains operate mechanistically leaves intact compatibilist criteria of reasons-responsiveness.',
      distractorAnalysis: {
        0: {
          trapName: 'Logistical Triviality',
          whyTempting: 'Access to scanners is limited.',
          refutation: 'Research universities run thousands of fMRI studies; the limitation is conceptual, not logistical.',
        },
        2: {
          trapName: 'Anatomical Nonsense',
          whyTempting: 'Frontal lobe underpins executive control.',
          refutation: 'The prefrontal cortex contains billions of neurons.',
        },
        3: {
          trapName: 'Libertarian Assumption',
          whyTempting: 'Hard incompatibilists link responsibility to non-physical agency.',
          refutation: 'Roskies specifically warns against assuming libertarian indeterminism is required for responsibility without philosophical argument.',
        },
      },
    },
    {
      id: 'neuro-q31',
      number: 31,
      tier: 'Advanced',
      topic: 'Parietal Awareness vs. Premotor Initiation',
      sourceAnchor: 'Michel Desmurget et al. (2009); Fried, Mukamel & Kreiman (2011)',
      stem: 'What remarkable dissociation did Michel Desmurget et al. (2009) find during direct electrical stimulation of awake neurosurgical patients’ posterior parietal cortex versus premotor cortex?',
      options: [
        'Parietal stimulation produced actual limb movements with zero conscious urge, whereas premotor stimulation evoked an intense conscious urge to move without moving',
        'Parietal stimulation evoked conscious urges (and even illusory beliefs of having moved) without actual EMG muscle movement, whereas premotor stimulation triggered actual movements without conscious awareness of wanting to move',
        'Both areas caused complete blindness',
        'Neither area altered motor experience or movement',
      ],
      correctIndex: 1,
      correctExplanation:
        'Desmurget et al. found posterior parietal stimulation generated conscious intention/urge ("I wanted to move my hand") and even phantom movement beliefs with zero EMG activity, whereas premotor stimulation drove overt movements denied by patients.',
      distractorAnalysis: {
        0: {
          trapName: 'Region-Effect Swap',
          whyTempting: 'Both regions produce striking dissociations.',
          refutation: 'Parietal cortex generated conscious *urge/awareness* without movement; premotor cortex generated *movement* without conscious urge.',
        },
        2: {
          trapName: 'Occipital Confusion',
          whyTempting: 'Visual cortex lies posteriorly.',
          refutation: 'Stimulation targeted posterior parietal and premotor motor-intention regions, not primary visual cortex.',
        },
        3: {
          trapName: 'Null-Result Error',
          whyTempting: 'Cortex can be silent.',
          refutation: 'Awake cortical mapping reliably elicited clear subjective and motor effects.',
        },
      },
    },
    {
      id: 'neuro-q32',
      number: 32,
      tier: 'Advanced',
      topic: 'Self-Refutation Debate on Eliminativism',
      sourceAnchor: 'Lynne Rudder Baker (1987); Paul Churchland (1993)',
      stem: 'Why does Paul Churchland argue that Lynne Rudder Baker’s "cognitive suicide" objection against eliminative materialism begs the question?',
      options: [
        'Because Baker denies that brains contain glial cells',
        'Because Churchland believes folk psychology is 100% accurate',
        'Because eliminative materialism was invented by Descartes',
        'Because claiming an eliminativist must "believe" eliminativism presupposes that belief is the sole true category for cognitive endorsement—analogous to an anti-vitalist critic claiming no one can argue against vital spirits without exercising vital spirits',
      ],
      correctIndex: 3,
      correctExplanation:
        'Churchland notes that "asserting," "meaning," and "judging true" are themselves folk-semantic notions; if folk psychology is false, an eliminativist’s theoretical commitment is simply realized by whatever real neurocomputational successor states exist.',
      distractorAnalysis: {
        0: {
          trapName: 'Biological Irrelevance',
          whyTempting: 'Neuroscience involves glia.',
          refutation: 'Baker’s objection is purely semantic/pragmatic, not histological.',
        },
        1: {
          trapName: 'Direct Contradiction',
          whyTempting: 'None.',
          refutation: 'Churchland’s defining thesis is that folk psychology is deeply flawed.',
        },
        2: {
          trapName: 'Historical Absurdity',
          whyTempting: 'Descartes dominates philosophy of mind.',
          refutation: 'Descartes is the arch-dualist antithesis of eliminative materialism.',
        },
      },
    },
    {
      id: 'neuro-q33',
      number: 33,
      tier: 'Advanced',
      topic: 'Haggard & Eimer Lateralized Readiness Potential',
      sourceAnchor: 'Patrick Haggard & Martin Eimer, Experimental Brain Research (1999)',
      stem: 'Why did Patrick Haggard and Martin Eimer (1999) investigate the *Lateralized* Readiness Potential (LRP) alongside the general Readiness Potential?',
      options: [
        'To prove that left-handed people lack conscious awareness',
        'Because the LRP originates in the left kidney',
        'Because the general RP does not specify *which* hand will move, whereas the LRP tracks motor-specific selection—revealing that LRP onset co-varied more closely with W-time than the early non-specific RP',
        'To replace EEG with PET scans',
      ],
      correctIndex: 2,
      correctExplanation:
        'Haggard and Eimer reasoned that if an unconscious event determines specific movement choice, it should track the *lateralized* RP (reflecting left vs. right motor cortex asymmetry); they found LRP covaried with W-time across trials, tightening the link between specific motor preparation and awareness.',
      distractorAnalysis: {
        0: {
          trapName: 'Handedness Bias Caricature',
          whyTempting: 'Lateralization involves left vs. right choice.',
          refutation: 'Participants freely chose left or right index fingers regardless of handedness.',
        },
        1: {
          trapName: 'Anatomical Nonsense',
          whyTempting: '"Lateralized" means side-specific.',
          refutation: 'LRP measures differential EEG voltage between left and right motor cortices (C3 vs. C4).',
        },
        3: {
          trapName: 'Modality Switch',
          whyTempting: 'PET measures blood flow.',
          refutation: 'LRP requires millisecond EEG temporal resolution, which PET cannot match.',
        },
      },
    },
    {
      id: 'neuro-q34',
      number: 34,
      tier: 'Advanced',
      topic: 'Intentional Stance Defense of Folk Psychology',
      sourceAnchor: 'Daniel Dennett, "Real Patterns" (1991); The Intentional Stance (1987)',
      stem: 'How does Daniel Dennett’s "Intentional Stance" rescue folk psychology from Paul Churchland’s eliminativism without demanding strict neural type-identities?',
      options: [
        'By insisting beliefs are immaterial ectoplasmic entities',
        'By arguing that beliefs and desires capture genuine, information-compressing "real patterns" in whole-agent behavior that remain indispensable for prediction even when subpersonal neural realizations are messy',
        'By claiming thermostats possess rich phenomenological emotions',
        'By showing that every belief reduces cleanly to one single pyramidal neuron',
      ],
      correctIndex: 1,
      correctExplanation:
        'Dennett argues folk psychology is neither a flawed micro-theory competing with neurobiology nor an immaterial fiction: attributing beliefs via the Intentional Stance tracks real macro-level behavioral patterns invisible at the purely physical level.',
      distractorAnalysis: {
        0: {
          trapName: 'Dualist Distortion',
          whyTempting: 'Dennett defends folk psychology against materialism-elimination.',
          refutation: 'Dennett is a thoroughgoing naturalist and physicalist.',
        },
        2: {
          trapName: 'Thermostat Exaggeration',
          whyTempting: 'Dennett famously says you can take the intentional stance toward a thermostat.',
          refutation: 'Taking the stance toward a simple thermostat yields thin behavioral convenience without attributing human phenomenology or emotions.',
        },
        3: {
          trapName: 'Hyper-Localism Error',
          whyTempting: 'Matches crude type-identity.',
          refutation: 'Dennett’s "real patterns" ontology explicitly rejects strict local micro-reductions.',
        },
      },
    },
    {
      id: 'neuro-q35',
      number: 35,
      tier: 'Advanced',
      topic: 'Dennett’s Reply to Bennett & Hacker',
      sourceAnchor: 'Daniel Dennett, "Philosophy as Naive Anthropology" in Neuroscience and Philosophy (2007)',
      stem: 'How does Daniel Dennett defend cognitive neuroscientists against Bennett and Hacker’s charge that attributing "deciding" or "interpreting" to brain areas commits the mereological fallacy?',
      options: [
        'By admitting neuroscience should cease using functional explanations',
        'By proving that the visual cortex literally speaks English',
        'By arguing that subpersonal intentionality is a legitimate "attenuated" functional shorthand—indispensable in homuncular functionalism as long as sub-components are simpler than the whole person and eventually discharge into non-intelligent mechanics',
        'By endorsing Wittgenstein’s later grammatical philosophy as barring all brain science',
      ],
      correctIndex: 2,
      correctExplanation:
        'Following his homuncular functionalism, Dennett distinguishes *unreformed* homunculi (which explain nothing) from *attenuated*, progressively stupider subpersonal functional modules whose intentional idioms help track information flow before bottoming out in physical firing.',
      distractorAnalysis: {
        0: {
          trapName: 'Capitulation Trap',
          whyTempting: 'Bennett & Hacker’s grammatical point looks sharp.',
          refutation: 'Dennett vigorously defends subpersonal intentional talk as productive science, not a mistake.',
        },
        1: {
          trapName: 'Literalism Fallacy',
          whyTempting: 'Intentional idioms sound personal.',
          refutation: 'Dennett stresses that subpersonal intentionality is *attenuated* and metaphorical/functional, not literal human speech.',
        },
        3: {
          trapName: 'Wittgensteinian Overreach',
          whyTempting: 'Hacker is a leading Wittgenstein scholar.',
          refutation: 'Dennett critiques Hacker’s linguistic policing as "naive anthropology" that arbitrarily freezes scientific vocabulary.',
        },
      },
    },
    {
      id: 'neuro-q36',
      number: 36,
      tier: 'Advanced',
      topic: 'Neurolaw & Insanity Standards',
      sourceAnchor: 'Stephen Morse (2006); Walter Sinnott-Armstrong (2011)',
      stem: 'What does legal scholar Stephen Morse label "Brain Overclaim Syndrome" in neurolaw?',
      options: [
        'Demanding MRI scans in hospital emergency rooms',
        'Exaggerating what structural or functional brain images show about criminal non-responsibility—forgetting that legal responsibility turns on behavioral rational capacity rather than merely exhibiting *any* neural difference',
        'Using EEG to diagnose epileptic seizures',
        'Allowing defense attorneys to cross-examine expert witnesses',
      ],
      correctIndex: 1,
      correctExplanation:
        'Morse emphasizes that every human behavior has brain causes; therefore, showing an abnormal brain scan does not automatically excuse a defendant unless it demonstrates impairment of rational control or moral comprehension required by legal standards.',
      distractorAnalysis: {
        0: {
          trapName: 'Clinical Misreading',
          whyTempting: 'Medical overuse of MRIs happens.',
          refutation: 'Morse’s term specifically targets *legal and normative* over-inferences from neuroimaging in courtrooms.',
        },
        2: {
          trapName: 'Medical Diagnostic Confusion',
          whyTempting: 'EEG diagnoses epilepsy legitimately.',
          refutation: 'Epileptic automatism *can* affect legal mens rea; Morse targets sweeping claims that neural causation per se negates responsibility.',
        },
        3: {
          trapName: 'Procedural Irrelevance',
          whyTempting: 'Cross-examination is courtroom practice.',
          refutation: 'Morse defends rigorous legal standards against uncritical neuro-determinist rhetoric.',
        },
      },
    },
    {
      id: 'neuro-q37',
      number: 37,
      tier: 'Advanced',
      topic: 'Synaptic Plasticity vs. Psychological Continuity',
      sourceAnchor: 'Derek Parfit (1984); Joseph LeDoux, Synaptic Self (2002)',
      stem: 'How does Joseph LeDoux’s thesis in *Synaptic Self* ("you are your synapses") interact with philosophical theories of personal identity?',
      options: [
        'It proves personal identity consists in an unchanging immaterial soul',
        'It grounds psychological continuity (memories, habits, traits) physically in enduring patterns of synaptic connectivity shaped by both genes and ongoing neuroplastic experience',
        'It claims humans become completely different legal persons every 10 milliseconds when neurons fire',
        'It denies that childhood trauma can leave lasting brain effects',
      ],
      correctIndex: 1,
      correctExplanation:
        'LeDoux bridges Locke/Parfit psychological-continuity views with neurobiology: personality and autobiographical memory persist over time because experience encodes durable yet modifiable synaptic architectures across emotional and cognitive circuits.',
      distractorAnalysis: {
        0: {
          trapName: 'Cartesian Reversal',
          whyTempting: 'Identity theories seek an enduring anchor.',
          refutation: 'LeDoux offers a thoroughly physical, synaptic alternative to Cartesian soul permanence.',
        },
        2: {
          trapName: 'Momentary Firing Confusion',
          whyTempting: 'Action potentials last milliseconds.',
          refutation: 'Transient firing passes quickly, whereas *synaptic weights* provide the relatively stable structural substrate of enduring selfhood.',
        },
        3: {
          trapName: 'Anti-Plasticity Distortion',
          whyTempting: 'Genetics shapes brain wiring.',
          refutation: 'LeDoux explicitly emphasizes how emotional learning and trauma remodel fear/amygdala-prefrontal synapses.',
        },
      },
    },
    {
      id: 'neuro-q38',
      number: 38,
      tier: 'Advanced',
      topic: 'Mirror Neurons & Over-Interpretation',
      sourceAnchor: 'Giacomo Rizzolatti et al. (1996); Gregory Hickok, The Myth of Mirror Neurons (2014)',
      stem: 'What cautionary critique does Gregory Hickok level against sweeping neurophilosophical claims that "mirror neurons" completely explain human empathy, language, and theory of mind?',
      options: [
        'Mirror neurons were never recorded in macaque monkey premotor cortex',
        'Mirror-like motor-sensory correlations do not prove motor simulation is *necessary* or sufficient for action comprehension—since apraxia patients with damaged motor production often retain intact action understanding',
        'Human infants lack visual cortex entirely',
        'Empathy exists exclusively in invertebrates',
      ],
      correctIndex: 1,
      correctExplanation:
        'Hickok points to clinical dissociations (e.g., patients with motor lesions or congenital limb absence who still understand others’ actions), arguing mirror responses reflect associative sensorimotor coupling rather than the sole basis of semantics or empathy.',
      distractorAnalysis: {
        0: {
          trapName: 'Empirical Denial',
          whyTempting: 'The book is titled *The Myth of Mirror Neurons*.',
          refutation: 'Hickok accepts the macaque premotor F5 single-unit recordings; he calls the *grand explanatory mythology* built atop them a myth.',
        },
        2: {
          trapName: 'Developmental Absurdity',
          whyTempting: 'Infants have immature vision.',
          refutation: 'Infants possess visual cortex and develop rapid visual discrimination.',
        },
        3: {
          trapName: 'Taxonomic Inversion',
          whyTempting: 'Rizzolatti discovered mirror neurons in macaque primates.',
          refutation: 'Empathy debates center on primates and social mammals, not solely invertebrates.',
        },
      },
    },

    // EXPERT (Q39 - Q50)
    {
      id: 'neuro-q39',
      number: 39,
      tier: 'Expert',
      topic: 'Schurger Stochastic Accumulator Model',
      sourceAnchor: 'Aaron Schurger, Jacobo Sitt & Stanislas Dehaene, PNAS (2012)',
      stem: 'How does Schurger, Sitt, and Dehaene’s (2012) leaky stochastic accumulator model undermine the traditional Libetian interpretation of the Readiness Potential?',
      options: [
        'By showing that EEG signals are generated by scalp hair follicles',
        'By eliminating spontaneous neural activity from human cortex',
        'By proving conscious awareness precedes muscle movement by 10 full seconds',
        'By demonstrating that ongoing spontaneous neural noise drifting near a motor threshold produces a slow negative RP ramp strictly as an artifact of *backward averaging* from threshold-crossing—without any prior deterministic decision',
      ],
      correctIndex: 3,
      correctExplanation:
        'In arbitrary self-paced tasks, random sub-threshold neural fluctuations eventually cross a trigger boundary; averaging trials time-locked to that boundary naturally reveals the preceding upward-drifting stochastic trajectory—meaning the early RP need not reflect an unconscious decision made at -550 ms.',
      distractorAnalysis: {
        0: {
          trapName: 'Artifact Misidentification',
          whyTempting: 'EEG can have muscle/skin artifacts.',
          refutation: 'Schurger models genuine central cortical voltage fluctuations, not hair follicles.',
        },
        1: {
          trapName: 'Biophysical Impossibility',
          whyTempting: 'Noise sounds unwanted.',
          refutation: 'Ongoing spontaneous neural noise is the *engine* of Schurger’s accumulator model.',
        },
        2: {
          trapName: 'Timing Distortion',
          whyTempting: 'Haynes (2008) cited 7–10 seconds.',
          refutation: 'In Schurger’s model, the decisive threshold-crossing occurs very close to movement onset (~100–200 ms), aligned closely with conscious urge.',
        },
      },
    },
    {
      id: 'neuro-q40',
      number: 40,
      tier: 'Expert',
      topic: 'Maoz et al. Arbitrary vs. Deliberate Decisions',
      sourceAnchor: 'Uri Maoz, Gideon Yaffe, Christof Koch & Liad Mudrik, eLife (2019)',
      stem: 'What striking dissociation did Maoz et al. (2019) discover when comparing *arbitrary* button choices (like Libet/Haynes) against *deliberate*, value-laden choices (donating money to real charities)?',
      options: [
        'While classic Readiness Potentials appeared robustly before arbitrary choices, they were dramatically absent or attenuated before equally balanced *deliberate* value-based decisions',
        'The Readiness Potential grew twice as large during deliberate charity decisions',
        'Subjects refused to make deliberate decisions inside an EEG cap',
        'Deliberate decisions occurred unconsciously 30 seconds after movement',
      ],
      correctIndex: 0,
      correctExplanation:
        'Maoz et al. demonstrated that the classic RP precedes arbitrary "picking" (where noise-accumulation resolves indifference), whereas *deliberate* moral/value choosing showed no pre-movement RP—warning against generalizing Libet’s arbitrary-choice findings to meaningful human agency.',
      distractorAnalysis: {
        1: {
          trapName: 'Result Inversion',
          whyTempting: 'Important choices engage more prefrontal effort.',
          refutation: 'The RP specifically *disappeared* or shrank in deliberate choices, confirming it tracks arbitrary spontaneous initiation rather than reasoned deliberation.',
        },
        2: {
          trapName: 'Compliance Fiction',
          whyTempting: 'Real-stakes ethics can seem hard to test.',
          refutation: 'Participants actively chose between real nonprofit organizations with real financial consequences.',
        },
        3: {
          trapName: 'Post-Movement Absurdity',
          whyTempting: 'Timing reversals are tricky.',
          refutation: 'Decisions still preceded button presses; what vanished was the early RP ramp.',
        },
      },
    },
    {
      id: 'neuro-q41',
      number: 41,
      tier: 'Expert',
      topic: 'Craver’s Anti-Epistemic-Reduction Argument',
      sourceAnchor: 'Carl Craver & Lindley Darden, In Search of Mechanisms (2013)',
      stem: 'Why do Craver and Darden reject the claim that an ideal neuroscience would explain everything at the *lowest* molecular or quantum level alone?',
      options: [
        'Because quantum mechanics is empirically false in biological tissues',
        'Because molecular mechanisms lack any causal power',
        'Because higher-level spatial, temporal, and topological organization (e.g., network connectivity and behavioral task structure) imposes genuine causal constraints and relevance filters that disappear if you strip away everything except fundamental physics',
        'Because higher levels are causally decoupled from physical matter',
      ],
      correctIndex: 2,
      correctExplanation:
        'Even if every micro-event obeys physics, leaving out higher-level organization (synapse geometry, circuit loops, organismic environment) loses the *relevant* causal difference-makers that explain why the system behaves as it does.',
      distractorAnalysis: {
        0: {
          trapName: 'Physics Denial',
          whyTempting: 'Anti-reductionists stress macro levels.',
          refutation: 'Mechanists fully accept physical laws apply everywhere; they deny micro-physics alone yields optimal causal explanation.',
        },
        1: {
          trapName: 'Micro-Epiphenomenalism',
          whyTempting: 'Downward causation debates sometimes invert micro-powers.',
          refutation: 'Craver grants full causal efficacy to molecular activities within multilevel mechanisms.',
        },
        3: {
          trapName: 'Substance Dualism Slip',
          whyTempting: 'Autonomy sounds independent of matter.',
          refutation: 'Organization is physical arrangement of material entities, never a detached non-physical substance.',
        },
      },
    },
    {
      id: 'neuro-q42',
      number: 42,
      tier: 'Expert',
      topic: 'Encephalization & Neural Reuse (Anderson)',
      sourceAnchor: 'Michael L. Anderson, Neural Reuse: A Fundamental Organizational Principle of the Brain (BBS, 2010)',
      stem: 'How does Michael Anderson’s "neural reuse" hypothesis challenge classical evolutionary-psychology modularity in neurophilosophy?',
      options: [
        'It asserts that each newly evolved human cognitive skill creates a brand-new, anatomically isolated, single-purpose brain module',
        'It claims adult brains recycle neurons by moving them physically across the skull',
        'It proves Broca’s area plays zero role in non-linguistic motor tasks',
        'It shows that the brain routinely *re-deploys* ancient evolutionary circuits (e.g., motor or spatial areas) into diverse new functional coalitions for higher tasks like language and mathematics',
      ],
      correctIndex: 3,
      correctExplanation:
        'Drawing on large-scale fMRI meta-analyses, Anderson demonstrates massive pleiotropy (regions participating in many disparate cognitive domains), arguing evolution reuses and recombines existing neural circuitry rather than building insulated one-function modules.',
      distractorAnalysis: {
        0: {
          trapName: 'Massive Modularity Inversion',
          whyTempting: 'That describes strict massive modularity.',
          refutation: 'Anderson’s neural reuse directly *challenges* strict one-to-one domain-specific anatomical modularity.',
        },
        1: {
          trapName: 'Cell-Migration Nonsense',
          whyTempting: '"Reuse" sounds like physical relocation.',
          refutation: 'Reuse means functional recruitment into shifting network coalitions, not physical crawling of adult neurons across lobes.',
        },
        2: {
          trapName: 'Broca’s Isolation Myth',
          whyTempting: 'Broca’s area is famous for speech.',
          refutation: 'Broca’s area activates in music syntax, tool-action sequencing, and cognitive control—prime evidence for neural reuse.',
        },
      },
    },
    {
      id: 'neuro-q43',
      number: 43,
      tier: 'Expert',
      topic: 'Grounding Neural Plasticity vs. Essentialism',
      sourceAnchor: 'Catherine Malabou, What Should We Do with Our Brain? (2008)',
      stem: 'In Catherine Malabou’s continental neurophilosophy, what conceptual distinction does she draw between genuine neural "plasticity" and neoliberal "flexibility"?',
      options: [
        'Flexibility implies docile, passive adaptability without resistance, whereas plasticity retains dual capacity both to *receive* form and to *bestow/explode* form (resistance and agency)',
        'Plasticity means passive, endless compliance with external economic demands, whereas flexibility resists all change',
        'Flexibility refers strictly to polymer chemistry, while plasticity refers to skull bones',
        'Malabou rejects all findings of contemporary neuroscience as illusion',
      ],
      correctIndex: 0,
      correctExplanation:
        'Invoking Hegel’s *Plastizität* alongside neurobiology, Malabou warns against reducing synaptic plasticity to passive workplace "flexibility," stressing plasticity’s creative and destructive capacities (*plastic explosive*) for self-formation and resistance.',
      distractorAnalysis: {
        1: {
          trapName: 'Exact Term Swap',
          whyTempting: 'Both terms describe mutability.',
          refutation: 'Malabou assigns passive compliance to *flexibility* and dialectical form-giving/resistance to *plasticity*.',
        },
        2: {
          trapName: 'Material Engineering Literalism',
          whyTempting: 'Plastics are polymers.',
          refutation: 'Malabou engages philosophical aesthetics/Hegel and synaptic neurobiology, not industrial polymers.',
        },
        3: {
          trapName: 'Anti-Science Caricature',
          whyTempting: 'Continental critique can look anti-scientific.',
          refutation: 'Malabou affirms neurobiological plasticity while criticizing ideological metaphors imposed upon it.',
        },
      },
    },
    {
      id: 'neuro-q44',
      number: 44,
      tier: 'Expert',
      topic: 'Bickle’s Psychoneural Reduction vs. Eliminativism',
      sourceAnchor: 'John Bickle, Psychoneural Reduction (1998) & Philosophy and Neuroscience (2003)',
      stem: 'How does John Bickle’s stance on folk-psychological concepts like "memory consolidation" differ from Paul Churchland’s radical eliminative materialism?',
      options: [
        'Bickle endorses Cartesian dualism while Churchland rejects it',
        'Bickle retains rough behavioral/cognitive concepts as heuristic targets (e.g., declarative memory consolidation) that get radically revised and grounded in molecular pathways, rather than expecting total immediate vocabulary erasure',
        'Churchland rejects neuroscience whereas Bickle rejects physics',
        'Bickle insists folk psychology reduces smoothly via unmodified Nagelian bridge laws',
      ],
      correctIndex: 1,
      correctExplanation:
        'Unlike wholesale eliminativism, Bickle’s New Wave and ruthless reductionisms acknowledge that behavioral tasks (like fear conditioning or water maze retention) remain vital anchor phenomena whose folk constructs undergo graded revision along the reduction-elimination spectrum.',
      distractorAnalysis: {
        0: {
          trapName: 'Dualist Misreading',
          whyTempting: 'Preserving behavioral concepts sounds non-reductive.',
          refutation: 'Bickle is one of the staunchest reductive physicalists in philosophy.',
        },
        2: {
          trapName: 'Absurd Alignment',
          whyTempting: 'None.',
          refutation: 'Both Bickle and Churchland are champions of neurobiology.',
        },
        3: {
          trapName: 'Nagelian Regression',
          whyTempting: 'Bickle is a reductionist.',
          refutation: 'Bickle explicitly rejected Nagel’s bridge-law deduction in favor of Hooker’s New Wave model and later direct molecular intervention.',
        },
      },
    },
    {
      id: 'neuro-q45',
      number: 45,
      tier: 'Expert',
      topic: 'W-Time Introspection & Retroactive Illusions',
      sourceAnchor: 'William Banks & Eve Isham (2009); Matsuhashi & Hallett (2008)',
      stem: 'What did William Banks and Eve Isham (2009) demonstrate when they inserted delayed deceptive auditory tones after participants’ spontaneous button presses in a Libet paradigm?',
      options: [
        'Participants’ reported W-time shifted systematically toward the delayed deceptive feedback tone, showing W-time is partly reconstructed post-hoc rather than read instantaneously off an internal motor trigger',
        'Deceptive tones erased the Readiness Potential entirely from earlier EEG epochs',
        'Participants achieved millisecond-exact infallible introspection under all distortions',
        'Button presses produced sound before the button was touched',
      ],
      correctIndex: 0,
      correctExplanation:
        'When delayed tones falsely indicated when the button was pressed, subjects shifted their retrospective report of when they decided (W-time) later in time—supporting Dennett/Wegner claims that perceived timing of intention is partly inferred retrospectively.',
      distractorAnalysis: {
        1: {
          trapName: 'Backwards-Causation Error',
          whyTempting: 'Delayed feedback alters reports.',
          refutation: 'Post-movement tones cannot physically alter past EEG potentials; they alter *retrospective subjective judgment* of W-time.',
        },
        2: {
          trapName: 'Infallibility Reversal',
          whyTempting: 'Libet assumed W-time reports were fairly faithful.',
          refutation: 'Banks & Isham specifically demonstrated the malleability and reconstructive nature of W-time reports.',
        },
        3: {
          trapName: 'Physical Nonsense',
          whyTempting: 'Timing reversals occur subjectively.',
          refutation: 'Physical tones followed button presses by 5–60 ms; only *subjective* W-time judgment shifted.',
        },
      },
    },
    {
      id: 'neuro-q46',
      number: 46,
      tier: 'Expert',
      topic: 'Inter-Level Downward Causation vs. Mechanistic Constitution',
      sourceAnchor: 'Carl Craver & William Bechtel, "Top-Down Causation Without Top-Down Causes" (Biology & Philosophy, 2007)',
      stem: 'How do Carl Craver and William Bechtel resolve the apparent paradox of "top-down causation" (e.g., psychological stress altering hippocampal gene expression) without violating physical causal closure?',
      options: [
        'By positing an immaterial mental force pushing physical molecules downward',
        'By rejecting all causal relations at the molecular level',
        'By denying that psychological stress can ever influence gene transcription',
        'By explaining "top-down" effects as ordinary *intra-level* physical causation mediated across mechanistically constituted levels (whole-organism environmental interactions driving physical cascades down into cellular components)',
      ],
      correctIndex: 3,
      correctExplanation:
        'Craver and Bechtel argue parts cannot causally interact with the wholes they constitute ("no inter-level causation"); apparent top-down effects are hybrid causal-constitutive stories where macro-interactions physically engage parts via normal intra-level physics.',
      distractorAnalysis: {
        0: {
          trapName: 'Spooky Downward Force',
          whyTempting: 'Kim feared non-reductive physicalism implies spooky downward causation.',
          refutation: 'Craver & Bechtel’s whole paper ("Top-Down Causation Without Top-Down Causes") explicitly eliminates spooky inter-level arrows.',
        },
        1: {
          trapName: 'Molecular Nihilism',
          whyTempting: 'None.',
          refutation: 'They preserve full causal reality at both molecular and systems levels.',
        },
        2: {
          trapName: 'Empirical Denial',
          whyTempting: 'Eliminating top-down arrows sounds like epiphenomenalism.',
          refutation: 'Stress indisputably alters cortisol and neural plasticity; Craver & Bechtel re-analyze *how* those real effects work without violating closure.',
        },
      },
    },
    {
      id: 'neuro-q47',
      number: 47,
      tier: 'Expert',
      topic: 'Neuro-Determinism vs. Reasons-Responsiveness',
      sourceAnchor: 'John Martin Fischer & Mark Ravizza (1998); Adina Roskies (2010)',
      stem: 'Why do compatibilist neurophilosophers insist that demonstrating clear neural correlates and precursors for moral choices leaves moral responsibility intact?',
      options: [
        'Because moral responsibility requires human choices to be completely uncaused by neural activity',
        'Because compatibilists deny that brain damage can ever mitigate blame',
        'Because moral responsibility depends on whether the agent’s neural mechanisms exhibit *reasons-responsiveness* and freedom from external coercion/manipulation, not whether those mechanisms have physical antecedents',
        'Because moral responsibility applies only to random coin flips',
      ],
      correctIndex: 2,
      correctExplanation:
        'On Fischer & Ravizza’s guidance-control compatibilism, if your neural circuitry responds appropriately to moral reasons and counterfactual incentives, physical realization in neurons sustains rather than destroys agency.',
      distractorAnalysis: {
        0: {
          trapName: 'Libertarian Premise Sneak-In',
          whyTempting: 'Folk intuitions often equate free will with uncaused origination.',
          refutation: 'Compatibilism explicitly rejects the requirement of uncaused physical indeterminism.',
        },
        1: {
          trapName: 'Rigid Blame Caricature',
          whyTempting: 'Compatibilists defend responsibility despite physical causes.',
          refutation: 'Brain tumors or severe frontal pathology can destroy *reasons-responsiveness*, which compatibilists recognize as genuinely exculpatory.',
        },
        3: {
          trapName: 'Luck Objection Reversal',
          whyTempting: 'Indeterminism sounds random.',
          refutation: 'Compatibilists actually argue *pure randomness* undermines control, whereas reliable reasons-responsive mechanisms ground it.',
        },
      },
    },
    {
      id: 'neuro-q48',
      number: 48,
      tier: 'Expert',
      topic: 'Predictive Processing & Neuropsychiatry',
      sourceAnchor: 'Philip Corlett, Chris Frith & Paul Fletcher (2009–2016); Rick Adams et al. (2013)',
      stem: 'How do predictive-processing neurophilosophers model positive symptoms of psychosis (such as delusions and auditory hallucinations) in terms of aberrant precision-weighting?',
      options: [
        'As complete destruction of primary auditory nerves',
        'As dysregulated precision balance—where abnormally high precision assigned to noisy bottom-up prediction errors generates ungrounded salience ("aberrant salience") that forces delusional high-level beliefs, or overly rigid top-down priors override sensory evidence',
        'As literal linguistic failure in folk-psychological vocabulary',
        'As excessive serotonin eliminating all sensory receptors',
      ],
      correctIndex: 1,
      correctExplanation:
        'Fletcher & Frith (2009) and Adams et al. (2013) model psychosis across hierarchical precision imbalances: unreliable higher-level priors fail to suppress noisy sensory prediction errors, producing aberrant salience later crystallized into rigid delusions.',
      distractorAnalysis: {
        0: {
          trapName: 'Peripheral Deafness Confusion',
          whyTempting: 'Auditory hallucinations involve hearing voices.',
          refutation: 'Psychotic auditory hallucinations are central cortical inference phenomena, not cochlear nerve death.',
        },
        2: {
          trapName: 'Linguistic Reduction',
          whyTempting: 'Churchland criticized folk psychology’s silence on mental illness.',
          refutation: 'Computational psychiatry offers a mechanistic precision-gain model, not merely a linguistic remark.',
        },
        3: {
          trapName: 'Crude Neurotransmitter Myth',
          whyTempting: 'Dopamine and serotonin figure in psychosis pharmacology.',
          refutation: 'Dopamine is specifically modeled as encoding *precision* of prediction errors rather than destroying receptors.',
        },
      },
    },
    {
      id: 'neuro-q49',
      number: 49,
      tier: 'Expert',
      topic: 'Epigenetics & Experience-Dependent Neuroplasticity',
      sourceAnchor: 'Michael Meaney & Moshe Szyf (2004); Eric Kandel',
      stem: 'How does behavioral epigenetics (e.g., maternal grooming altering glucocorticoid receptor methylation in rat hippocampus) enrich the neurophilosophical debate over nature versus nurture?',
      options: [
        'It confirms strict genetic determinism where DNA sequence alone fixes adult stress reactivity',
        'It shows hippocampal neurons contain no chromosomes',
        'It proves environmental stress rewrites the primary A-T-C-G nucleotide sequence of DNA',
        'It reveals a molecular mechanism whereby early social environment produces lasting, potentially reversible chromatin/methylation changes that regulate neural gene expression and stress-response phenotypes',
      ],
      correctIndex: 3,
      correctExplanation:
        'Meaney and Szyf demonstrated that maternal care alters DNA methylation at the glucocorticoid receptor promoter without changing the underlying DNA sequence—dissolving simplistic nature-vs-nurture dichotomies through social-to-molecular plasticity.',
      distractorAnalysis: {
        0: {
          trapName: 'Preformationist Inversion',
          whyTempting: 'Genes sound deterministic.',
          refutation: 'Epigenetics proves gene *expression* is plastic and environmentally regulated.',
        },
        1: {
          trapName: 'Cellular Falsehood',
          whyTempting: 'Red blood cells lack nuclei.',
          refutation: 'Post-mitotic neurons possess full chromosomal DNA and active transcriptional machinery.',
        },
        2: {
          trapName: 'Mutation Confusion',
          whyTempting: 'Epigenetics sounds like genetic alteration.',
          refutation: 'Epigenetic marks (methylation, histone acetylation) alter transcription accessibility *without* mutating the nucleotide sequence.',
        },
      },
    },
    {
      id: 'neuro-q50',
      number: 50,
      tier: 'Expert',
      topic: 'Eliminativism vs. Predictive Computational Psychiatry',
      sourceAnchor: 'Jakob Hohwy (2013); Paul Churchland (2012); Michael Kirchhoff',
      stem: 'Why do some philosophers argue that hierarchical predictive processing simultaneously vindicates Paul Churchland’s neurocomputational vision *and* rehabilitates functional belief-like priors?',
      options: [
        'Because predictive processing translates all folk beliefs verbatim into Latin grammar',
        'Because Karl Friston proved folk psychology is an infallible Cartesian intuition',
        'Because predictive processing rejects Bayesian mathematics entirely',
        'Because while predictive processing replaces classical sentential Mentalese with continuous probabilistic generative models (echoing Churchland), those top-down probability distributions play an explicitly representational, belief-analogous ("credence-like") functional role',
      ],
      correctIndex: 3,
      correctExplanation:
        'Predictive processing occupies a fascinating dialectical midpoint: like Churchland, it discards discrete symbolic Mentalese in favor of cortical vector/probability dynamics, yet its top-down generative priors and precision weights functionally reconstruct graded credence and expectation.',
      distractorAnalysis: {
        0: {
          trapName: 'Linguistic Absurdity',
          whyTempting: 'Classical terminology uses Latin.',
          refutation: 'Generative models operate in continuous statistical spaces, not Latin sentences.',
        },
        1: {
          trapName: 'Cartesian Misattribution',
          whyTempting: 'Rehabilitating belief-like states sounds folk-friendly.',
          refutation: 'Subpersonal probabilistic priors are thoroughly fallible, unconscious, and distributed—nothing like Cartesian transparency.',
        },
        2: {
          trapName: 'Formal Inversion',
          whyTempting: 'Some radical enactivists strip Bayes out of FEP.',
          refutation: 'Standard predictive processing is explicitly Bayesian/variational inference.',
        },
      },
    },
  ],
};

export default neurophilosophySuite;
