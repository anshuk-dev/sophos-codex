import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
  TeachingScript,
} from '../../../types/philosophy';

export const addedChains: ConceptualChain[] = [
  {
    id: 'neuro-chain-folk-to-predictive',
    title: 'From Folk Psychology to Vector Neurosemantics and Predictive Credences',
    subfield: 'Eliminative Materialism & Folk Psychology',
    arcSummary:
      'Traces the philosophical arc challenging everyday belief-desire explanations, testing self-refutation objections, exploring Dennett’s pattern realism, and arriving at hierarchical predictive coding.',
    synthesisTakeaway:
      'Discrete Mentalese sentences give way to continuous vector spaces and Bayesian priors, yet functional pattern-tracking survives raw eliminativism.',
    linkedConceptIds: [
      'neuro-eliminativism',
      'neuro-folk-psychology-theory',
      'neuro-cognitive-suicide-reply',
      'neuro-state-space-semantics',
      'neuro-real-patterns',
      'neuro-predictive-belief-bridge',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Folk Psychology Diagnosed as Stagnant Theory',
        thinkerOrText: 'Paul M. Churchland (1981)',
        claim: 'Belief-desire attribution functions as an empirical proto-theory that fails to illuminate sleep, memory, psychosis, or motor control.',
        transitionWhy: 'Critics immediately asked whether denying beliefs is pragmatically coherent.',
      },
      {
        stepNumber: 2,
        label: 'Cognitive Suicide Objection & Vital-Spirit Reply',
        thinkerOrText: 'Lynne Rudder Baker (1987); Paul Churchland (1993)',
        claim: 'Demanding that an eliminativist "believe" eliminativism begs the question by assuming folk categories are the sole currency of rational commitment.',
        transitionWhy: 'To persuade skeptics positively, eliminativism still needed a concrete replacement model of cognition.',
      },
      {
        stepNumber: 3,
        label: 'Neurocomputational State-Space Semantics',
        thinkerOrText: 'Paul M. Churchland, A Neurocomputational Perspective (1989)',
        claim: 'Concepts correspond to prototype regions and trajectories across high-dimensional neuronal activation vectors shaped by synaptic weights.',
        transitionWhy: 'Even if subpersonal dynamics are continuous vectors, whole-organism intentional patterns might still remain real.',
      },
      {
        stepNumber: 4,
        label: 'Real Patterns & The Intentional Stance',
        thinkerOrText: 'Daniel C. Dennett, "Real Patterns" (1991)',
        claim: 'Belief-desire attributions capture genuine, information-compressing behavioral patterns that macro-observers cannot discard without losing predictive power.',
        transitionWhy: 'Neuroscientists then debated whether subpersonal intentional idioms overstep into the mereological fallacy.',
      },
      {
        stepNumber: 5,
        label: 'Subpersonal Functionalism vs. Wittgensteinian Grammar',
        thinkerOrText: 'M. R. Bennett & P. M. S. Hacker (2003); Daniel C. Dennett (2007)',
        claim: 'Attenuated subpersonal intentional talk stays coherent only when modules decompose into non-intelligent mechanical processes.',
        transitionWhy: 'Bayesian computational neuroscience soon offered a concrete bridge between subpersonal statistics and belief-like priors.',
      },
      {
        stepNumber: 6,
        label: 'Predictive Processing & Graded Priors',
        thinkerOrText: 'Jakob Hohwy (2013); Andy Clark (2016)',
        claim: 'Hierarchical generative models replace static sentences with dynamic precision-weighted probability distributions functioning as graded expectations.',
        transitionWhy: 'Synthesizes Churchland’s continuous neurocomputation with Dennett’s explanatory realism about intentional expectations.',
      },
    ],
  },
  {
    id: 'neuro-chain-levels-constitution',
    title: 'From Local Reduction and Heuristic Identity to Non-Causal Downward Constitution',
    subfield: 'Intertheoretic Reduction & Mechanistic Explanation',
    arcSummary:
      'Details how philosophy of neuroscience resolved multiple realizability and causal exclusion without sacrificing either molecular specificity or systems-level explanation.',
    synthesisTakeaway:
      'Neither rigid global bridge laws nor spooky vertical downward arrows are needed once mechanisms integrate intra-level causation with part-whole constitution.',
    linkedConceptIds: [
      'neuro-nagel-bridge-laws',
      'neuro-multiple-realizability-fodor',
      'neuro-local-reduction-kim',
      'neuro-decomposition-localization',
      'neuro-heuristic-identity',
      'neuro-top-down-constitution',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Global Deductive Bridge Laws',
        thinkerOrText: 'Ernest Nagel, The Structure of Science (1961)',
        claim: 'Reduction requires biconditional bridge laws connecting higher-level kinds one-to-one with lower-level kinds.',
        transitionWhy: 'Cross-species neural variation shattered hopes for neat global psychoneural biconditionals.',
      },
      {
        stepNumber: 2,
        label: 'Disjunctive Kinds & Special-Science Autonomy',
        thinkerOrText: 'Jerry Fodor, "Special Sciences" (1974)',
        claim: 'Heterogeneous physical realizers form wild disjunctions that are not unified natural kinds in physics or neurochemistry.',
        transitionWhy: 'Reductionists objected that disjunctive kinds risk losing genuine causal unity.',
      },
      {
        stepNumber: 3,
        label: 'Species-Specific Local Reduction',
        thinkerOrText: 'Jaegwon Kim (1992)',
        claim: 'Multiply realized properties split into structure-specific causal kinds (e.g., mammalian vs. cephalopod nociception) that reduce locally.',
        transitionWhy: 'Working neurobiologists still needed practical discovery rules connecting unfinished theories across scales.',
      },
      {
        stepNumber: 4,
        label: 'Decomposition, Localization & Heuristic Identity',
        thinkerOrText: 'William Bechtel, Robert Richardson (1993) & Robert McCauley (1999)',
        claim: 'Provisional mind-brain identities guide experimental decomposition and anatomical localization while allowing empirical breakdown to reshape both levels.',
        transitionWhy: 'As circuits expanded across scales, philosophers needed clarity on how macro stress affects micro synapses.',
      },
      {
        stepNumber: 5,
        label: 'Multilevel Mutual Manipulability',
        thinkerOrText: 'Carl F. Craver, Explaining the Brain (2007)',
        claim: 'Bidirectional bottom-up and top-down interventions verify which entities and activities constitutively compose a neural mechanism.',
        transitionWhy: 'Critics still asked whether "top-down" intervention violates microphysical causal closure.',
      },
      {
        stepNumber: 6,
        label: 'Top-Down Effects Without Inter-Level Causes',
        thinkerOrText: 'Carl F. Craver & William Bechtel (2007)',
        claim: 'Wholes do not push parts causally; environmental macro-events engage micro components via ordinary intra-level physics linked through constitution.',
        transitionWhy: 'Establishes a physically clean multilevel framework reconciling systems, cellular, and molecular neuroscience.',
      },
    ],
  },
  {
    id: 'neuro-chain-coding-neuroimaging',
    title: 'From Raw BOLD Hemodynamics to MVPA Decoding, Neural Reuse & Content',
    subfield: 'Neural Coding, Representation & Neuroimaging',
    arcSummary:
      'Follows the epistemological ascent from biophysical measurement limits in fMRI through Bayesian inference discipline to neural coding and naturalized representational content.',
    synthesisTakeaway:
      'Neuroimaging reveals genuine cognitive architecture only when hemodynamic physiology, Bayesian selectivity, network reuse, and consumer-side semantics work together.',
    linkedConceptIds: [
      'neuro-bold-physiology',
      'neuro-reverse-inference',
      'neuro-mvpa-decoding',
      'neuro-neural-reuse',
      'neuro-rate-temporal-coding',
      'neuro-teleosemantics-neural-content',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Hemodynamic Coupling to Local Field Potentials',
        thinkerOrText: 'Nikos K. Logothetis, Nature (2008)',
        claim: 'fMRI BOLD primarily tracks metabolic demand driven by perisynaptic LFP inputs and local processing rather than isolated neuronal spiking output.',
        transitionWhy: 'Even clear BOLD localization cannot directly translate an active voxel into a specific mental state.',
      },
      {
        stepNumber: 2,
        label: 'Bayesian Selectivity & Reverse-Inference Discipline',
        thinkerOrText: 'Russell A. Poldrack (2006)',
        claim: 'Inferring mental state M from region R activation fails unless R exhibits high selectivity over competing tasks in meta-analytic base rates.',
        transitionWhy: 'Empirical meta-analyses soon explained *why* single regions fire across so many disparate tasks.',
      },
      {
        stepNumber: 3,
        label: 'Functional Pleiotropy & Neural Reuse',
        thinkerOrText: 'Michael L. Anderson (2010)',
        claim: 'Evolutionary brain organization recycles ancient local circuits across diverse shifting coalitions rather than isolating single-function modules.',
        transitionWhy: 'If single regions multiplex tasks, information must reside in distributed fine-grained patterns and spike dynamics.',
      },
      {
        stepNumber: 4,
        label: 'MVPA Pattern Geometry & Temporal Spike Codes',
        thinkerOrText: 'Haxby et al. (2001); Rieke et al. (1997)',
        claim: 'Multivoxel spatial decoding and millisecond spike-timing/phase synchrony uncover fine informational manifolds invisible to mean activation blobs.',
        transitionWhy: 'Decodability by a scientist still leaves open when a pattern counts as genuine internal *representation* for the organism.',
      },
      {
        stepNumber: 5,
        label: 'Structural Mapping & Consumer Teleosemantics',
        thinkerOrText: 'Ruth Millikan (1984); Nicholas Shea (2018)',
        claim: 'Neural patterns earn semantic content and error-evaluability when downstream consumer networks exploit their structural correspondence via evolved or learned selection.',
        transitionWhy: 'Completes the bridge from raw magnetic blood-oxygen contrasts to genuine cognitive representation.',
      },
    ],
  },
  {
    id: 'neuro-chain-engram-reconsolidation',
    title: 'From Synaptic Consolidation and Dynamic Reconsolidation to Epigenetic Selfhood',
    subfield: 'Neuroplasticity, Memory & Identity',
    arcSummary:
      'Maps how static trace metaphors collapsed under molecular LTP, Nader’s reconsolidation lability, Tonegawa’s silent engrams, and chromatin-mediated behavioral plasticity.',
    synthesisTakeaway:
      'Memory is neither an immutable wax tablet nor pure fiction; it is an actively maintained, optogenetically traceable, epigenetically modulated living architecture.',
    linkedConceptIds: [
      'neuro-plasticity',
      'neuro-cortical-map-remapping',
      'neuro-ltp-creb-consolidation',
      'neuro-memory-reconsolidation',
      'neuro-optogenetic-engrams',
      'neuro-synaptic-self-identity',
      'neuro-malabou-plasticity-epigenetics',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Cortical Territory Competition & Adult Remapping',
        thinkerOrText: 'Michael Merzenich (1984); V. S. Ramachandran (1998)',
        claim: 'Adult sensory cortex continuously rewires topographic borders through activity-dependent competition and peripheral deafferentation.',
        transitionWhy: 'Understanding durable memory retention required isolating intracellular stabilization cascades at individual synapses.',
      },
      {
        stepNumber: 2,
        label: 'NMDA Coincidence & CREB Protein Consolidation',
        thinkerOrText: 'Tim Bliss & Terje Lømo (1973); Eric Kandel (2001)',
        claim: 'NMDA-gated Ca2+ influx recruits PKA/MAPK cascades phosphorylating CREB to synthesize structural proteins converting early-LTP into late-LTP.',
        transitionWhy: 'Researchers long assumed consolidated protein-built traces stayed permanently immune to amnesic disruption.',
      },
      {
        stepNumber: 3,
        label: 'Retrieval-Induced Lability & Reconsolidation',
        thinkerOrText: 'Karim Nader, Glenn Schafe & Joseph LeDoux (2000)',
        claim: 'Retrieving a consolidated fear memory destabilizes the amygdala trace, making it vulnerable again to protein-synthesis blockade.',
        transitionWhy: 'If amnesia blocks recall after anisomycin, does the underlying physical engram vanish completely or merely go silent?',
      },
      {
        stepNumber: 4,
        label: 'Optogenetic Engrams & Silent Trace Dissociation',
        thinkerOrText: 'Susumu Tonegawa et al. (2012, 2015)',
        claim: 'ChR2 reactivation of c-Fos-tagged dentate gyrus cells rescues behavior even when protein-synthesis inhibitors block natural cue recall.',
        transitionWhy: 'Separates trace storage connectivity from synaptic readout strength, deepening neurobiological models of autobiographical selfhood.',
      },
      {
        stepNumber: 5,
        label: 'The Synaptic Self Over Psychological Time',
        thinkerOrText: 'Joseph E. LeDoux (2002)',
        claim: 'Enduring synaptic wiring encodes personality, implicit fear dispositions, and autobiographical memory without requiring an immaterial substance.',
        transitionWhy: 'Environmental stress and care even reach beneath synapses into transcriptional chromatin regulation.',
      },
      {
        stepNumber: 6,
        label: 'Behavioral Epigenetics & Form-Giving Plasticity',
        thinkerOrText: 'Michael Meaney & Moshe Szyf (2004); Catherine Malabou (2008)',
        claim: 'Early social experience alters glucocorticoid methylation without mutating DNA, grounding plasticity as creative self-transformation rather than passive compliance.',
        transitionWhy: 'Unifies molecular memory mechanics with philosophical identity and political agency.',
      },
    ],
  },
  {
    id: 'neuro-chain-deliberation-agency',
    title: 'From Readiness Potentials and BA10 Decoding to Stochastic Accumulators and Deliberative Choice',
    subfield: 'Neuroscience of Agency & Free Will',
    arcSummary:
      'Reconstructs the methodological and conceptual dismantling of naive neuro-skepticism about conscious will from 1965 through 2019.',
    synthesisTakeaway:
      'Early pre-movement signals index effector-nonspecific drift or weak bias in arbitrary picking—leaving reasons-responsive deliberative agency empirically unscathed.',
    linkedConceptIds: [
      'neuro-libet',
      'neuro-urge-vs-proximal-decision',
      'neuro-lateralized-readiness',
      'neuro-fmri-soon-haynes',
      'neuro-retrospective-w-time',
      'neuro-schurger',
      'neuro-maoz-arbitrary-deliberate',
      'neuro-roskies-mechanism-determinism',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Discovery of RP & Libet’s -350 ms Gap',
        thinkerOrText: 'Kornhuber & Deecke (1965); Benjamin Libet et al. (1983)',
        claim: 'Symmetric Type II RP begins ~550 ms before wrist EMG while conscious urge W is reported ~200 ms prior, leaving a late ~150 ms veto window.',
        transitionWhy: 'Critics asked whether the broad early RP specifically determines which hand moves or merely reflects generic readiness.',
      },
      {
        stepNumber: 2,
        label: 'Effector-Specific LRP & Conceptual Action Splits',
        thinkerOrText: 'Patrick Haggard & Martin Eimer (1999); Alfred Mele (2009)',
        claim: 'LRP (left vs. right choice asymmetry) tracks W-time far more closely than early RP, while Mele distinguishes early *urges* from settled *proximal decisions*.',
        transitionWhy: 'Supporters of unconscious initiation pointed to fMRI findings predicting choices seconds earlier.',
      },
      {
        stepNumber: 3,
        label: '60% BA10 fMRI Decoding & Reconstructive W-Time',
        thinkerOrText: 'Soon, Brass, Heinze & Haynes (2008); Banks & Isham (2009)',
        claim: 'Frontopolar MVPA hits ~60% choice prediction 7–10 s early, while delayed tones retroactively shift W-time reports—showing both early bias and post-hoc timing.',
        transitionWhy: 'Neither 60% bias nor reconstructed clock reports explained what physically generates the classic negative RP curve.',
      },
      {
        stepNumber: 4,
        label: 'Leaky Stochastic Accumulator Reinterpretation',
        thinkerOrText: 'Aaron Schurger, Jacobo Sitt & Stanislas Dehaene (2012)',
        claim: 'Spontaneous sub-threshold neural noise triggers arbitrary movements upon crossing threshold; backward averaging from movement manufactures the smooth RP ramp.',
        transitionWhy: 'Predicted that non-arbitrary, value-grounded decisions might bypass this noisy tie-breaking ramp entirely.',
      },
      {
        stepNumber: 5,
        label: 'Disappearance of RP in Deliberate Moral Choices',
        thinkerOrText: 'Uri Maoz, Gideon Yaffe, Christof Koch & Liad Mudrik (2019)',
        claim: 'Matched charity-donation trials yield strong RPs for arbitrary picking yet little or no classic RP for deliberate value-based decisions.',
        transitionWhy: 'Confirms Libetian artifacts live inside arbitrary motor picking rather than meaningful deliberation.',
      },
      {
        stepNumber: 6,
        label: 'Compatibilist Reasons-Responsiveness Preserved',
        thinkerOrText: 'Adina Roskies (2010)',
        claim: 'Demonstrating physical brain mechanisms neither proves global determinism nor refutes compatibilist control grounded in reasons-responsiveness.',
        transitionWhy: 'Shifts neurophilosophy of action away from clock illusions toward how neural valuation tracks real moral reasons.',
      },
    ],
  },
  {
    id: 'neuro-chain-self-bisection-comparator',
    title: 'From Callosotomy Confabulation and Bisection Skepticism to Comparators and Self-Models',
    subfield: 'Split-Brain, Comparator & Self-Models',
    arcSummary:
      'Connects clinical split-brain disconnection, analytic puzzles over counting conscious subjects, sensorimotor action monitoring, and illusionist self-modeling.',
    synthesisTakeaway:
      'Unified selfhood is not an indivisible Cartesian atom; it is a fragile, transparently modeled sensorimotor and narrative integration across cortical and subcortical loops.',
    linkedConceptIds: [
      'neuro-split-brain-interpreter',
      'neuro-nagel-brain-bisection',
      'neuro-bayne-switch-model',
      'neuro-comparator-efference',
      'neuro-metzinger-psm',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Hemispheric Disconnection & Visual Lateralization',
        thinkerOrText: 'Roger Sperry (1968); Michael Gazzaniga (1985)',
        claim: 'Resecting the corpus callosum prevents verbal left cortex from directly reporting visual stimuli shown solely to the right hemisphere.',
        transitionWhy: 'Crucially, left cortex does not stay humbly silent when the left hand acts on unseen commands.',
      },
      {
        stepNumber: 2,
        label: 'The Left-Hemisphere Narrative Interpreter',
        thinkerOrText: 'Michael Gazzaniga (1985, 2011)',
        claim: 'Left-hemisphere language networks fabricate coherent post-hoc reasons for actions driven by right-hemisphere cues, exposing everyday introspective storytelling.',
        transitionWhy: 'Philosophers asked how many conscious minds actually inhabit the bisected cranium.',
      },
      {
        stepNumber: 3,
        label: 'Breakdown of Mind-Counting Intuition',
        thinkerOrText: 'Thomas Nagel, "Brain Bisection and the Unity of Consciousness" (1971)',
        claim: 'Split-brain evidence defeats both "strictly one mind" and "strictly two minds," suggesting ordinary unity is a contingent functional assembly.',
        transitionWhy: 'Subsequent theorists tested whether unified consciousness could still persist through rapid attentional switching.',
      },
      {
        stepNumber: 4,
        label: 'The Switch Model vs. Split Perception',
        thinkerOrText: 'Tim Bayne (2008, 2010); Yair Pinto et al. (2017)',
        claim: 'Bayne proposes one phenomenal spotlight alternating rapidly between hemispheres via subcortical bottlenecks, explaining unified whole-agent behavior.',
        transitionWhy: 'Even in intact brains, feeling oneself as a unified *agent* depends on subpersonal predictive monitoring.',
      },
      {
        stepNumber: 5,
        label: 'Efference-Copy Comparator & Agency Loss',
        thinkerOrText: 'Chris Frith (1992); Blakemore, Wolpert & Frith (2002)',
        claim: 'Forward models compare predicted reafference against sensory feedback; broken comparison turns self-authored thoughts and movements into felt alien control.',
        transitionWhy: 'Integrates agency monitoring into an overarching model of why we feel an inner substantial "I" at all.',
      },
      {
        stepNumber: 6,
        label: 'Transparent Phenomenal Self-Modeling',
        thinkerOrText: 'Thomas Metzinger, Being No One (2003)',
        claim: 'Because neural self-modeling is phenomenally transparent, organisms mistake a modifiable virtual body/epistemic model for an irreducible substantial ego.',
        transitionWhy: 'Synthesizes callosotomy, agency disorders, and full-body VR illusions into one unified naturalistic self-theory.',
      },
    ],
  },
  {
    id: 'neuro-chain-moral-psychiatry-law',
    title: 'From Somatic Valuation and fMRI Moral Mapping to Computational Psychiatry and Neurolaw',
    subfield: 'Moral Neuroscience, Psychiatry & Neurolaw',
    arcSummary:
      'Tracks how neurobiology illuminates emotion-dependent judgment, tests limits of mirror-neuron and moral-debunking leaps, models psychosis computationally, and disciplines courtroom neuro-evidence.',
    synthesisTakeaway:
      'Neuroscience powerfully clarifies mechanisms of valuation, motor resonance, and psychiatric error—provided normative ethics and legal responsibility retain independent criteria.',
    linkedConceptIds: [
      'neuro-somatic-marker-vmpfc',
      'neuro-greene-berker-moral',
      'neuro-mirror-neurons-hickok',
      'neuro-aberrant-salience-psychiatry',
      'neuro-morse-brain-overclaim',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Somatic Markers Rescue Practical Rationality',
        thinkerOrText: 'Antonio Damasio (1994); Bechara et al. (1997)',
        claim: 'Ventromedial prefrontal patients retain abstract IQ yet ruin their lives because severed visceral markers leave risky decisions unguided.',
        transitionWhy: 'If emotions steer practical judgment, neuroimagers soon tested whether visceral alarms drive deontological moral intuitions.',
      },
      {
        stepNumber: 2,
        label: 'Dual-Process Moral fMRI & Normative Critique',
        thinkerOrText: 'Joshua Greene et al. (2001); Selim Berker (2009)',
        claim: 'Greene links personal deontological refusals to emotional circuitry and utilitarian overrides to DLPFC; Berker counters that fMRI localization alone has zero normative authority.',
        transitionWhy: 'Parallel methodological caution soon struck social neuroscience’s grandest empathy hypothesis.',
      },
      {
        stepNumber: 3,
        label: 'Mirror-Neuron Dissociations & Social Caution',
        thinkerOrText: 'Giacomo Rizzolatti (1996); Gregory Hickok (2014)',
        claim: 'Apraxia and congenital motor patients still understand observed actions, showing premotor mirror neurons assist sensorimotor coupling rather than solely constituting empathy or language.',
        transitionWhy: 'Clinical rigor likewise demanded moving beyond crude neurotransmitter labels in psychiatry.',
      },
      {
        stepNumber: 4,
        label: 'Precision-Weighted Predictive Psychiatry',
        thinkerOrText: 'Paul Fletcher & Chris Frith (2009); Rick Adams et al. (2013)',
        claim: 'Psychotic delusions and hallucinations arise from aberrant dopaminergic precision weighting on noisy prediction errors or distorted hierarchical priors.',
        transitionWhy: 'Understanding mechanistic impairment immediately raises delicate courtroom questions about blame and mitigation.',
      },
      {
        stepNumber: 5,
        label: 'Action Rationality Over Brain Overclaim Syndrome',
        thinkerOrText: 'Stephen J. Morse (2006)',
        claim: 'Because all behavior is causally neural, courtroom scans matter legally only when establishing functional loss of rational comprehension or behavioral control.',
        transitionWhy: 'Anchors applied neurophilosophy in clinical and forensic precision rather than biological determinism.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'neuro-arg-multiple-realizability',
    title: 'Fodor’s Disjunctive-Kind Argument Against Nagelian Psychoneural Reduction',
    subfield: 'Intertheoretic Reduction & Mechanistic Explanation',
    proponent: 'Jerry A. Fodor',
    sourceWork: '"Special Sciences (Or: The Disunity of Science as a Working Hypothesis)" (Synthese, 1974)',
    premises: [
      'Classical Nagelian reduction requires bridge laws mapping every natural-kind predicate $S$ of psychology onto a genuine natural-kind predicate $P$ of neurobiology or physics.',
      'Psychological and cognitive kinds (such as pain, memory retrieval, or monetary exchange) are multiply realized across structurally diverse neural, evolutionary, or artificial substrates ($P_1 \\lor P_2 \\lor \\dots \\lor P_n$).',
      'An open-ended disjunction of physically heterogeneous mechanisms does not appear as a unified, projectible natural kind in any basic neurobiological or physical law.',
    ],
    bridgeRule: 'Bridge laws must connect law-governed natural kinds on both sides, not arbitrary syntactic disjunctions.',
    conclusion:
      'Therefore, token physicalism holds without type-type psychoneural bridge laws, securing explanatory autonomy for cognitive psychology and the special sciences.',
    steelmanVersion:
      'Even if every concrete psychological episode is physically realized, macro-functional generalizations capture counterfactual invariance across diverse brains and machines that fine-grained molecular laws fracture apart.',
    classicObjection:
      'Jaegwon Kim (1992) objects via the Causal Inheritance Principle that if $P_1$ and $P_2$ share no unified physical causal powers, their disjunction cannot be a unified causal kind—forcing species-specific local reductions.',
    counterReply:
      'Fodorians and interventionist mechanists reply that cross-substrate regularities still support genuine counterfactual difference-making explanations at functional levels, and Bechtel notes evolutionary homology actually restricts wild variation.',
    seminarDebateMove:
      'Ask the reductionist opponent to write down one single non-disjunctive physicochemical formula covering both mammalian nociception and hypothetical silicon or cephalopod pain.',
    teachingAnalogy:
      'A "carburetor" or "bottle opener" can be forged from brass, steel, or plastic—physical metallurgy laws unify each alloy separately, while functional engineering laws unify all openers together.',
  },
  {
    id: 'neuro-arg-local-reduction',
    title: 'Kim’s Causal-Exclusion & Local-Reduction Reply to Non-Reductive Physicalism',
    subfield: 'Intertheoretic Reduction & Mechanistic Explanation',
    proponent: 'Jaegwon Kim',
    sourceWork: '"Multiple Realization and the Metaphysics of Reduction" (1992); Mind in a Physical World (1998)',
    premises: [
      'Physical causal closure holds: every physical effect has a sufficient physical cause at its own micro-physical level.',
      'Causal Inheritance Principle: any higher-level mental state instantiated on an occasion inherits the exact causal powers of its specific physical realizer $P_i$ on that occasion.',
      'Absent systematic causal overdetermination, a multiply realized global mental kind cannot exert causal work independent of its heterogeneous physical realizers.',
    ],
    bridgeRule: 'Scientific natural kinds are individuated by homogeneous causal powers.',
    conclusion:
      'Therefore, multiply realized psychological kinds fracture into structure-specific or species-specific local kinds ($M_{\\text{human}}$, $M_{\\text{octopus}}$) that reduce locally to their dedicated neural mechanisms.',
    steelmanVersion:
      'Preserving genuine mental causation in a causally closed physical brain demands tying causal efficacy directly to conserved physical mechanisms, yielding robust species-relative psychoneural identities.',
    classicObjection:
      'Carl Craver and William Bechtel (2007) argue Kim confuses synchronous part-whole constitution with causal competition, creating a false rivalry between levels that actually constitute one single multilevel mechanism.',
    counterReply:
      'Kim concedes constitution links wholes and parts, yet insists that once parts explain physical transitions completely, retaining a single unified cross-species causal property above heterogeneous realizers adds metaphysical redundancy.',
    seminarDebateMove:
      'Draw Kim’s exclusion triangle ($M \\to M^*$, $P \\to P^*$) and ask whether the non-reductive physicalist accepts systematic overdetermination or epiphenomenalism.',
    teachingAnalogy:
      'Just as "jade" turned out to be two distinct minerals (nephrite and jadeite) rather than one chemical natural kind, cross-phyla "memory" may split into locally reducible biological implementations.',
  },
  {
    id: 'neuro-arg-reverse-inference',
    title: 'Poldrack’s Bayesian Selectivity Argument Against Naive fMRI Reverse Inference',
    subfield: 'Neural Coding, Representation & Neuroimaging',
    proponent: 'Russell A. Poldrack',
    sourceWork: '"Can Cognitive Processes Be Inferred from Neuroimaging Data?" (Trends in Cognitive Sciences, 2006)',
    premises: [
      'A standard fMRI experiment tests forward inference: observing conditional activation $P(\\text{Activation}_R \\mid \\text{State}_M)$ when participants perform a known task manipulating $M$.',
      'By Bayes’ theorem, inferring back to the mental state $P(\\text{State}_M \\mid \\text{Activation}_R)$ equals $\\frac{P(\\text{Activation}_R \\mid \\text{State}_M) \\cdot P(\\text{State}_M)}{P(\\text{Activation}_R)}$, where $P(\\text{Activation}_R)$ aggregates activation across all possible alternative cognitive states.',
      'Empirical meta-analyses show prominent brain areas (anterior insula, dorsal ACC, amygdala, Broca’s area) activate across dozens of heterogeneous cognitive, affective, and linguistic paradigms.',
    ],
    bridgeRule: 'Diagnostic evidentiary strength scales inversely with a region’s base-rate non-selectivity.',
    conclusion:
      'Therefore, inferring a specific cognitive state solely from localized BOLD activation without estimating meta-analytic selectivity commits the invalid reverse-inference fallacy.',
    steelmanVersion:
      'Poldrack does not dismiss neuroimaging inference altogether; he transforms reverse inference from deductive leaps into calibrated Bayesian likelihood ratios powered by large-scale repositories like NeuroSynth.',
    classicObjection:
      'Defenders argue that combining multi-region network signatures or fine-grained MVPA classifiers restores far higher selectivity than single-ROI blobs.',
    counterReply:
      'Poldrack welcomes multivariate and meta-analytic decoders—provided researchers test out-of-sample specificity against plausible alternative cognitive constructs rather than assuming one-to-one mapping.',
    seminarDebateMove:
      'Whenever an opponent claims "area X lit up, proving subjects felt regret/trust/fear," ask immediately: "What is $P(\\text{Area X active} \\mid \\text{Not that state})$ across other tasks?"',
    teachingAnalogy:
      'Seeing a wet lawn does not prove a thunderstorm occurred when automated sprinklers turn on every morning—high forward likelihood ($P(\\text{wet} \\mid \\text{rain})$) does not yield high reverse certainty.',
  },
  {
    id: 'neuro-arg-neural-reuse',
    title: 'Anderson’s Pleiotropy Argument Against Massive Anatomical Modularity',
    subfield: 'Neural Coding, Representation & Neuroimaging',
    proponent: 'Michael L. Anderson',
    sourceWork: '"Neural Reuse: A Fundamental Organizational Principle of the Brain" (Behavioral and Brain Sciences, 2010)',
    premises: [
      'Massive evolutionary modularity predicts that distinct, late-evolving cognitive capacities (such as mathematics, reading, or syntactic recursion) rely on relatively isolated, domain-specific anatomical brain modules.',
      'Large-scale meta-analyses across thousands of neuroimaging studies demonstrate pervasive functional pleiotropy: small cortical regions routinely co-activate across widely disparate motor, perceptual, emotional, and abstract tasks.',
      'Developmentally recent cultural skills like reading (visual word form area) and arithmetic (intraparietal sulcus) consistently co-opt ancient visual, spatial, and finger-gnosis circuitry.',
    ],
    bridgeRule: 'Evolutionary metabolic efficiency favors recombining existing working circuits into new coalitions over wiring fresh single-purpose organs.',
    conclusion:
      'Therefore, functional architecture in the human brain is organized primarily by flexible neural reuse and shifting multi-region coalitions rather than insulated single-function modules.',
    steelmanVersion:
      'Local cortical circuits retain stable micro-computational "working" biases (e.g., spatial ordering or sequence parsing) while contributing those operations dynamically to diverse macro-level cognitive coalitions.',
    classicObjection:
      'Strict neuropsychologists point to crisp clinical double dissociations (e.g., prosopagnosia vs. object agnosia) as proof of dedicated domain-specific anatomical modules.',
    counterReply:
      'Anderson counters that double dissociations can reflect damage to critical hub intersections or distinct coalition topologies rather than insulated, single-purpose cortical compartments.',
    seminarDebateMove:
      'Challenge modularists with the timeline of literacy: written script is ~5,000 years old, far too brief for a brand-new reading gene-module—proving cultural cortex recycles object-recognition circuits.',
    teachingAnalogy:
      'Think of neural circuits like kitchen tools or software microservices: the same timing or spatial-comparison subroutine gets called by finger-counting, music rhythm, and arithmetic alike.',
  },
  {
    id: 'neuro-arg-real-patterns',
    title: 'Dennett’s Real-Patterns Argument Preserving Belief-Desire Ontology',
    subfield: 'Eliminative Materialism & Folk Psychology',
    proponent: 'Daniel C. Dennett',
    sourceWork: '"Real Patterns" (Journal of Philosophy, 1991); The Intentional Stance (1987)',
    premises: [
      'According to algorithmic information theory, a pattern in data is real whenever an overarching structural description permits dramatically shorter predictive compression than enumerating micro-level bitmaps.',
      'Even if neural implementation consists in messy, high-dimensional synaptic weights lacking sentence-like Mentalese tokens, attributing beliefs and desires via the Intentional Stance predicts human action far more efficiently than solving billions of biophysical differential equations.',
      'Eliminating belief-desire concepts would blind us to genuine macroscopic behavioral regularities visible only at the whole-agent intentional level.',
    ],
    bridgeRule: 'Predictive compression across noisy micro-substrates suffices for mild ontological realism.',
    conclusion:
      'Therefore, propositional attitudes track objective real patterns in behavior and should neither be eliminated nor reified into discrete Cartesian brain boxes.',
    steelmanVersion:
      'Dennett accepts Churchland’s rejection of discrete Fodorian sentence-boxes inside cortex while showing why rational-agent patterns remain scientifically indispensable.',
    classicObjection:
      'Realists like Fodor and eliminativists like Churchland jointly complain that pattern-compression yields instrumentalism whenever two different intentional interpretations predict behavior equally well.',
    counterReply:
      'Dennett replies that minor indeterminacy between competing intentional glosses reflects real behavioral ambiguity rather than unreality—just as shifting lossy pixel noise leaves the moving glider pattern genuinely objective.',
    seminarDebateMove:
      'Ask an eliminativist how they coordinate meeting times with colleagues: predicting someone’s arrival at 3 PM via "they believe the seminar starts at 3" outperforms brute cellular simulation by orders of magnitude.',
    teachingAnalogy:
      'You don’t eliminate "hurricanes" from meteorology just because at the molecular scale there are only colliding nitrogen and oxygen molecules—the vortex pattern is real because it compresses prediction.',
  },
  {
    id: 'neuro-arg-schurger-maoz',
    title: 'Schurger & Maoz’s Accumulator-and-Deliberation Argument Against Neuro-Epiphenomenalism',
    subfield: 'Neuroscience of Agency & Free Will',
    proponent: 'Aaron Schurger, Jacobo Sitt, Stanislas Dehaene & Uri Maoz et al.',
    sourceWork: 'Schurger et al., PNAS (2012); Maoz et al., eLife (2019)',
    premises: [
      'In classical Libet experiments, subjects execute arbitrary, consequence-free wrist flexes whenever they feel an unmotivated urge, without external reasons favoring one moment over another.',
      'Schurger et al. (2012) show a leaky stochastic accumulator driven by ongoing spontaneous neural fluctuations produces the smooth negative Readiness Potential simply as a backward-averaging artifact aligned to threshold crossing near movement onset.',
      'Maoz et al. (2019) further demonstrate that when motor-matched decisions involve real value-based *deliberation* (choosing charities for real donations), the pre-movement Readiness Potential disappears or markedly shrinks.',
    ],
    bridgeRule: 'An electrophysiological marker restricted to arbitrary tie-breaking noise cannot generalize as an architecture-wide refutation of reasoned agency.',
    conclusion:
      'Therefore, the Readiness Potential neither represents an unconscious settled decision prior to awareness nor demonstrates that deliberative conscious agency is epiphenomenal.',
    steelmanVersion:
      'Even if stochastic drift helps trigger *when* to break a tie in purposeless lab tasks, meaningful human agency operates via reasons-responsive deliberation governed by different neural dynamics.',
    classicObjection:
      'Hard neuro-determinists reply that even deliberate charity choices must still depend on antecedent unconscious prefrontal and subcortical valuation circuits before explicit awareness.',
    counterReply:
      'Compatibilists (Roskies, Mele) concur that deliberation is physically realized in neural circuits—yet stress that physical realization of value weighing vindicates agency rather than falsifying it, once the mythical -550 ms "unconscious command" vanishes.',
    seminarDebateMove:
      'Present Schurger’s stochastic curve side-by-side with Maoz’s charity-vs-arbitrary ERP graph so the burden of proof shifts instantly onto anyone claiming "Libet disproved moral choice."',
    teachingAnalogy:
      'A coin resting near a table edge vibrates until random tremors tip it over—filming only the final second before it falls makes random jiggling look like a deliberate launch countdown.',
  },
  {
    id: 'neuro-arg-nagel-bisection',
    title: 'Thomas Nagel’s Brain-Bisection Argument Against Single-Subject Mental Counting',
    subfield: 'Split-Brain, Comparator & Self-Models',
    proponent: 'Thomas Nagel',
    sourceWork: '"Brain Bisection and the Unity of Consciousness" (Synthese, 1971)',
    premises: [
      'In complete callosotomy patients, each hemisphere processes lateralized perceptual inputs, stores memories, and directs skilled purposive behavior independently of the other’s verbal awareness.',
      'Yet patients exhibit unified everyday action, shared emotional arousal, and mutual cross-cueing incompatible with housing two completely sealed strangers in one cranium.',
      'Every finite integer hypothesis—either "strictly one conscious mind" (denying right-hemisphere intelligence or awareness) or "strictly two separate conscious minds" (ignoring whole-person behavioral unity)—contradicts robust clinical evidence.',
    ],
    bridgeRule: 'When empirical cases resist coherent assignment of a whole-number subject count, the underlying folk concept ("one single indivisible mental subject") may rest on contingent integration.',
    conclusion:
      'Therefore, our intuitive conviction that a person must contain an exact integer number of unified Cartesian minds is an illusion produced by ordinary corpus-callosum integration.',
    steelmanVersion:
      'Unity of consciousness is not an irreducible metaphysical substrate prior to brain wiring; it is an achieved degree of inter-system information sharing that degrades along non-integer gradients when commissures are severed.',
    classicObjection:
      'Tim Bayne (2008, 2010) argues phenomenal unity can remain intact as a strict integer count of *one* via a "switch model" where conscious access toggles rapidly between hemispheres rather than fracturing the subject.',
    counterReply:
      'Nagelians and Schechter (2018) object that simultaneous dual-field visual-motor coordination under strict laboratory fixation demonstrates parallel conscious processing incompatible with single-channel switching.',
    seminarDebateMove:
      'Force listeners to commit to one of Nagel’s five options on split-brain patients—then watch each rigid option collide with either lateralized right-hemisphere intelligence or unified whole-body agency.',
    teachingAnalogy:
      'Like two adjacent towns whose bridges collapse in a flood: shared electrical grids and phone lines linger while local traffic separates—asking "is it strictly one town or two?" misses the structural transition.',
  },
  {
    id: 'neuro-arg-berker-normative',
    title: 'Berker’s Normative-Insignificance Argument Against Greene’s Moral Debunking',
    subfield: 'Moral Neuroscience, Psychiatry & Neurolaw',
    proponent: 'Selim Berker',
    sourceWork: '"The Normative Insignificance of Neuroscience" (Philosophy & Public Affairs, 2009)',
    premises: [
      'Joshua Greene’s fMRI studies show "personal" deontological moral refusals (e.g., pushing the footbridge victim) correlate with amygdala/vmPFC affective activation, whereas utilitarian overrides correlate with DLPFC cognitive-control activation.',
      'Greene infers from this neural asymmetry and evolutionary heuristics that deontological moral intuitions are epistemically unreliable confabulations compared to consequentialist calculation.',
      'Bare neuroanatomical localization ("process X runs in emotional limbic tissue whereas process Y runs in DLPFC") contains zero normative premises specifying which neural pathway tracks moral truth.',
    ],
    bridgeRule: 'Deriving a normative conclusion ("intuition class D is unjustified") from empirical neural correlations requires an independent substantive ethical premise.',
    conclusion:
      'Therefore, neuroscientific mapping alone is normatively insignificant for settling first-order debates between deontology and consequentialism unless paired with an explicit non-neural moral argument.',
    steelmanVersion:
      'Neuroscience remains valuable for revealing *which psychological factors* (e.g., spatial proximity, disgust, cognitive load) trigger moral judgments, yet evaluating whether those factors are morally relevant belongs irreducibly to normative ethics.',
    classicObjection:
      'Greene (2014) replies that neuroscience supplies crucial *indirect* empirical evidence for an independently defensible epistemic principle: evolutionary emotional alarms calibrated to ancestral small-group violence misfire on unfamiliar modern trade-offs.',
    counterReply:
      'Berker accepts that *morally irrelevant sensitivity* (like wording order or incidental disgust) can debunk a judgment—while insisting it is the *behavioral sensitivity to irrelevant features*, not the fMRI brain geography, that carries all the philosophical weight.',
    seminarDebateMove:
      'Challenge any debunker claiming "brain scans refute deontology" to erase every anatomical word (vmPFC, DLPFC) and see whether their actual argument survives as pure psychology plus ethics.',
    teachingAnalogy:
      'Discovering that eyewitnesses process faces in fusiform cortex while calculators run arithmetic in parietal cortex tells you *where* two tasks run, not whether facial recognition is less trustworthy than mental math.',
  },
  {
    id: 'neuro-arg-morse-neurolaw',
    title: 'Stephen Morse’s Action-Rationality Argument Against Brain Overclaim Syndrome',
    subfield: 'Moral Neuroscience, Psychiatry & Neurolaw',
    proponent: 'Stephen J. Morse',
    sourceWork: '"Brain Overclaim Syndrome and Criminal Responsibility: A Diagnostic Note" (2006)',
    premises: [
      'Every voluntary and involuntary human action is causally mediated by neural activity; showing that a defendant’s brain caused their crime is trivially true for all criminals and non-criminals alike.',
      'Criminal culpability and legal excuses (insanity, automatism, diminished capacity) rest on functional *folk-psychological criteria*—whether the agent possessed minimal rational comprehension and capacity for behavioral control at the time of offense.',
      'Static structural MRI abnormalities or group-level fMRI correlations rarely establish individual behavioral incapacity absent clear clinical evidence of rational or volitional impairment.',
    ],
    bridgeRule: 'Causation is not compulsion, and physical neural difference is not automatically legal excuse.',
    conclusion:
      'Therefore, invoking neuroimaging alone to negate criminal responsibility commits the Fundamental Psycholegal Error and Brain Overclaim Syndrome.',
    steelmanVersion:
      'Neuroscience legitimately illuminates legal responsibility only when anchored to well-validated behavioral deficits—such as dramatic tumor-linked disinhibition or documented epileptic automatisms—rather than bypassing rational-capacity tests.',
    classicObjection:
      'Hard incompatibilists (Greene & Cohen 2004) argue neurobiology will eventually erode folk retributivism altogether by revealing humans as purely physical mechanisms undeserving of backward-looking desert.',
    counterReply:
      'Morse counters that legal institutions already accommodate deterministic physics compatibilistically; abandoning folk rational agency in favor of pure biomedical risk prediction threatens civil liberties and human dignity.',
    seminarDebateMove:
      'Expose the courtroom fallacy immediately: "If having a brain cause excused murder, then nobody—including the judge, jury, and saint—could ever be praised or blamed."',
    teachingAnalogy:
      'Proving a car sped through a red light because fuel exploded in the cylinders doesn’t excuse the driver—only proof that a mechanical brake-line rupture prevented stopping qualifies as an excuse.',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'neuro-proto-neuroimaging-audit',
    title: 'fMRI Reverse-Inference & BOLD-Interpretation Audit',
    subfield: 'Neural Coding, Representation & Neuroimaging',
    purpose:
      'Audit sensational neuroimaging claims ("this scan proves consumers feel love/deception/empathy") by checking hemodynamic physiology, statistical selectivity, and decoding confounds.',
    steps: [
      {
        phase: '1. Physiological Signal Grounding',
        operation:
          'Verify whether the study interprets BOLD contrast as synaptic LFP input/local processing (Logothetis 2008) rather than asserting direct single-neuron excitatory output.',
        edgeCaseFailure:
          'Equating elevated BOLD signal automatically with increased pyramidal spike output while ignoring local inhibitory synaptic load.',
      },
      {
        phase: '2. Forward vs. Reverse Inference Check',
        operation:
          'Separate demonstrated task-to-brain correlation $P(\\text{Act}_R \\mid \\text{Task}_M)$ from unverified brain-to-mind leaps $P(\\text{State}_M \\mid \\text{Act}_R)$.',
        edgeCaseFailure:
          'Claiming amygdala or insula activation proves specific fear or love despite low regional selectivity across salience, pain, and novelty.',
      },
      {
        phase: '3. Bayesian Base-Rate & Meta-Analytic Audit',
        operation:
          'Check large-scale functional databases (e.g., NeuroSynth, BrainMap) for the region’s pleiotropic participation across unrelated cognitive domains (Anderson 2010).',
        edgeCaseFailure:
          'Relying on cherry-picked single-study forward tasks without normalizing by overall base-rate region activation.',
      },
      {
        phase: '4. MVPA Decoding vs. Causal Readout',
        operation:
          'If multivariate classifiers decode state X above chance, inspect accuracy margins (e.g., 60% vs. 95%), reaction-time confounds, and whether downstream brain areas read that pattern.',
        edgeCaseFailure:
          'Treating 58% post-hoc linear classification accuracy on noisy voxels as deterministic mind-reading.',
      },
      {
        phase: '5. Perturbation & Convergence Check',
        operation:
          'Cross-check correlational imaging against lesion, TMS, or electrophysiology evidence before claiming constitutive cognitive necessity.',
        edgeCaseFailure:
          'Treating decorative hemodynamic epiphenomena as causally indispensable cognitive bottlenecks.',
      },
    ],
    workedCase: {
      scenario:
        'A commercial neuromarketing report scans 20 volunteers viewing smartphone ads, sees significant BOLD increases in the anterior insula and ventral striatum, and concludes "viewers subconsciously love the brand with 100% neural certainty."',
      diagnosis:
        'Applying the audit catches three blunders: (1) Reverse inference—the anterior insula fires strongly for physical disgust, pain, cognitive uncertainty, and brand arousal alike, so without selectivity weighting it cannot isolate "love"; (2) BOLD reflects local synaptic input/LFP rather than unambiguous positive valuation spikes; and (3) Group-averaged statistical significance ($p < 0.05$) does not yield single-subject diagnostic certainty.',
    },
    applyInDebateOrTeaching:
      'Hand students any pop-science brain-scan headline and make them score it through Phases 1–4 before believing a single adjective in the title.',
  },
  {
    id: 'neuro-proto-reduction-vs-mosaic',
    title: 'Intertheoretic Reduction vs. Mechanistic Constitution Diagnostic',
    subfield: 'Intertheoretic Reduction & Mechanistic Explanation',
    purpose:
      'Diagnose whether a neurobiological explanation achieves classical Nagelian reduction, New Wave analog mapping, ruthless molecular intervention, or Craverian mosaic constitution.',
    steps: [
      {
        phase: '1. Vocabulary & Kind-Matching Audit',
        operation:
          'Examine whether higher-level psychological predicates align one-to-one with lower-level predicates (Nagel), fracture locally (Kim), or undergo wholesale replacement (Churchland).',
        edgeCaseFailure:
          'Assuming any shared correlation constitutes an exact biconditional bridge law despite cross-species multiple realizability.',
      },
      {
        phase: '2. Analog Image Construction Check',
        operation:
          'Test whether neurobiology builds an equipotent model $T_R^*$ capturing approximate behavioral dynamics (New Wave reduction) rather than deducing unrevised folk generalizations.',
        edgeCaseFailure:
          'Rejecting all reduction because folk concepts are slightly distorted when revised into neurocomputational constructs.',
      },
      {
        phase: '3. Molecular Intervene-and-Track Audit',
        operation:
          'Identify whether causal claims jump straight from intracellular manipulation (CREB/NMDA) to behavioral assay (Bickle) while tacitly relying on behavioral-task validity.',
        edgeCaseFailure:
          'Overlooking how non-mnemonic confounds (vision, anxiety, motor swimming fatigue) distort behavioral assays unless circuit controls isolate the target capacity.',
      },
      {
        phase: '4. Mutual Manipulability Verification',
        operation:
          'Confirm both bottom-up (perturb part X -> alter phenomenon S) and top-down (engage task S -> alter part X) experimental evidence to separate constitutive components from background support.',
        edgeCaseFailure:
          'Classifying general oxygen supply or temperature as a constitutive cognitive component based purely on one-way lesion sensitivity.',
      },
      {
        phase: '5. Intra-Level Causal Closure Check',
        operation:
          'Translate apparent "top-down" behavioral influences into intra-level physical chains acting through constitutive mechanism organization (Craver & Bechtel 2007).',
        edgeCaseFailure:
          'Positing mysterious vertical downward forces from wholes onto their own constituent molecules.',
      },
    ],
    workedCase: {
      scenario:
        'A researcher injects an NMDA antagonist into dorsal hippocampus CA1, observes impaired hidden-platform escape in a Morris water maze, and claims "spatial navigation reduces ruthlessly and completely to NMDA calcium pores."',
      diagnosis:
        'The diagnostic distinguishes Bickle-style intervention success from complete mechanistic explanation: (1) Manipulating NMDA shows molecular *necessity* for consolidation (Bickle), yet (2) without place-cell firing dynamics, theta oscillations, and control assays ruling out visual/motor swim impairments, molecular calcium gating alone fails to explain *spatial* navigation—confirming Craver’s mosaic unity across scales.',
    },
    applyInDebateOrTeaching:
      'Use this five-step checklist to adjudicate disputes between molecular neurobiologists and systems/cognitive neuroscientists in seminar readings.',
  },
  {
    id: 'neuro-proto-engram-causality',
    title: 'Engram & Plasticity Causal-Necessity/Sufficiency Protocol',
    subfield: 'Neuroplasticity, Memory & Identity',
    purpose:
      'Evaluate neurobiological claims about physical memory traces, reconsolidation erasure, and epigenetic behavioral programming without confusing retrieval failure with trace destruction.',
    steps: [
      {
        phase: '1. Consolidation Phase Timing Audit',
        operation:
          'Distinguish protein-synthesis-independent early-LTP (synaptic tagging/AMPA trafficking) from CREB-driven structural late-LTP consolidation.',
        edgeCaseFailure:
          'Interpreting intact 1-hour short-term recall as proof that long-term CREB transcription was unaffected.',
      },
      {
        phase: '2. Retrieval-Dependence Control Check',
        operation:
          'In reconsolidation claims, confirm amnesic agents (e.g., anisomycin) block memory *only* when paired with active cue retrieval, not in non-reactivated controls (Nader et al. 2000).',
        edgeCaseFailure:
          'Confusing nonspecific drug toxicity or baseline forgetting with retrieval-triggered lability.',
      },
      {
        phase: '3. Storage vs. Access Separation (Silent Engrams)',
        operation:
          'Test whether blocked natural cue-driven recall destroys the engram circuit or merely weakens synaptic potentiation while leaving optogenetically reactivable connectivity intact (Ryan et al. 2015).',
        edgeCaseFailure:
          'Equating behavioral amnesia unconditionally with physical deletion of the underlying cell ensemble.',
      },
      {
        phase: '4. Sufficiency & Specificity Test',
        operation:
          'Check whether artificial optogenetic reactivation triggers specific learned behavior in neutral contexts without indiscriminate motor freezing or hyper-arousal.',
        edgeCaseFailure:
          'Claiming engram specificity when non-tagged random stimulation produces generic stress freezing.',
      },
      {
        phase: '5. Sequence vs. Chromatin Boundary Check',
        operation:
          'In behavioral epigenetics, verify changes alter methylation/histone chromatin accessibility rather than mutating primary DNA nucleotide sequence (Meaney & Szyf 2004).',
        edgeCaseFailure:
          'Misreading experience-dependent gene regulation as Lamarckian genetic sequence rewriting.',
      },
    ],
    workedCase: {
      scenario:
        'Immediately after fear conditioning, mice receive protein-synthesis inhibitor anisomycin and subsequently show zero freezing when returned to the conditioning box—leading a textbook summary to state "the memory trace was physically deleted from the brain."',
      diagnosis:
        'Phase 3 (Ryan, Tonegawa et al. 2015) exposes the oversimplification: while natural contextual cues fail to evoke freezing due to blocked spine potentiation, direct optogenetic blue-light activation of the c-Fos-tagged dentate gyrus engram still elicits full freezing—proving the engram’s structural connectivity persisted in a *silent* inaccessible state.',
    },
    applyInDebateOrTeaching:
      'Walk students through Tonegawa’s silent-engram design to sharpen philosophical distinctions between memory storage, availability, and retrieval accessibility.',
  },
  {
    id: 'neuro-proto-split-self-triage',
    title: 'Split-Brain, Comparator & Self-Model Diagnostic Protocol',
    subfield: 'Split-Brain, Comparator & Self-Models',
    purpose:
      'Diagnose clinical and experimental disruptions of selfhood—separating callosal sensory isolation, interpreter confabulation, comparator mismatches, and phenomenal transparency shifts.',
    steps: [
      {
        phase: '1. Pathway & Lateralization Mapping',
        operation:
          'Trace exact anatomical routing: left visual field -> right cortex; right visual field -> left speech cortex; subcortical limbic/orienting pathways intact across midline.',
        edgeCaseFailure:
          'Assuming callosotomy severs emotional valence or brainstem attention networks along with cortical visual fibers.',
      },
      {
        phase: '2. Confabulation vs. Direct Introspection Test',
        operation:
          'Check whether verbal reports reflect access to true causal antecedents or left-hemisphere Interpreter rationalization of unperceived right-hemisphere actions (Gazzaniga).',
        edgeCaseFailure:
          'Treating eloquent post-hoc verbal explanations as reliable introspective access to unconscious motives.',
      },
      {
        phase: '3. Mind-Count & Unity Adjudication',
        operation:
          'Test empirical fit across strict two-minds models, Nagel’s indeterminate-unity critique, and Bayne’s rapid-switching single-stream model.',
        edgeCaseFailure:
          'Declaring "two completely separate people" while overlooking unified whole-body agency and subcortical coordination.',
      },
      {
        phase: '4. Forward-Model Comparator Audit',
        operation:
          'In agency loss or passivity delusions, separate low-level efference-copy sensory attenuation (Frith) from higher-level retrospective attribution judgments.',
        edgeCaseFailure:
          'Reducing complex psychotic delusions solely to peripheral sensory loss or purely philosophical irrationality.',
      },
      {
        phase: '5. Transparency vs. Opacity Self-Model Check',
        operation:
          'Evaluate whether a phenomenon alters the *content* of a transparent Phenomenal Self-Model (rubber-hand / full-body ownership) versus rendering the representational vehicle phenomenally opaque (lucid dissociation).',
        edgeCaseFailure:
          'Treating shifts in felt body ownership as evidence of an immaterial soul floating out of flesh.',
      },
    ],
    workedCase: {
      scenario:
        'A callosotomy patient sees a snow scene flashed solely to the left hemisphere and a chicken claw solely to the right hemisphere; the right hand points to a chicken while the left hand points to a snow shovel—and the patient explains "you need a shovel to clean out the chicken shed."',
      diagnosis:
        'Phases 1–3 diagnose the mechanism cleanly: visual callosal disconnection prevented the verbal left hemisphere from seeing the snow cue that drove the left hand, yet left cortex still witnessed its own left hand pointing at the shovel—so Gazzaniga’s Left-Hemisphere Interpreter instantly synthesized a smooth, totally fabricated bridge narrative integrating both responses.',
    },
    applyInDebateOrTeaching:
      'Use this protocol to debunk both naive "split-brain proves dual souls" myths and naive "introspection is infallible" intuitions in one unified diagnostic.',
  },
  {
    id: 'neuro-proto-neurolaw-psychiatry',
    title: 'Courtroom Neurolaw & Computational Psychiatry Audit',
    subfield: 'Moral Neuroscience, Psychiatry & Neurolaw',
    purpose:
      'Prevent naturalistic fallacies and Brain Overclaim Syndrome when translating moral fMRI, psychiatric predictive-coding biomarkers, or forensic neuroimaging into normative or legal verdicts.',
    steps: [
      {
        phase: '1. Descriptive vs. Normative Bridge Check',
        operation:
          'Require an explicit independent ethical or legal premise before inferring normative invalidity or legal excuse from any brain scan (Berker 2009; Morse 2006).',
        edgeCaseFailure:
          'Concluding deontology is false or a crime is excused solely because specific regions (amygdala, frontal pole) show atypical activation.',
      },
      {
        phase: '2. Causal Presence vs. Functional Capacity Audit',
        operation:
          'Verify whether neuropathology actually impaired behavioral comprehension of law or capacity for rational self-control rather than merely serving as *a* physical cause.',
        edgeCaseFailure:
          'Committing the Fundamental Psycholegal Error ("my amygdala made me do it, therefore no mens rea").',
      },
      {
        phase: '3. Group-to-Individual (G2i) Inference Check',
        operation:
          'Audit whether group-mean fMRI differences reliably diagnose a single defendant’s mental state at the past time of an offense.',
        edgeCaseFailure:
          'Treating statistically significant group-level neuroimaging distributions as dispositive individual forensic proof.',
      },
      {
        phase: '4. Precision-Weighting Computational Deconstruction',
        operation:
          'In clinical psychiatry, specify whether symptoms arise from weak top-down priors, hyper-precise prediction errors (aberrant salience), or rigid secondary belief updates (Fletcher & Frith 2009).',
        edgeCaseFailure:
          'Collapsing distinct computational mechanisms under crude "chemical imbalance" slogans.',
      },
      {
        phase: '5. Double-Dissociation Validation for Social Resonance',
        operation:
          'Test clinical empathy/mirror-neuron claims against apraxia and congenital motor dissociations before concluding motor mirroring is required for social understanding (Hickok 2014).',
        edgeCaseFailure:
          'Diagnosing full cognitive empathy failure solely from attenuated sensorimotor mu-rhythm suppression.',
      },
    ],
    workedCase: {
      scenario:
        'Defense counsel presents an fMRI scan showing lower prefrontal activation during an emotional go/no-go task and argues the defendant must be acquitted because "their brain lacks free will."',
      diagnosis:
        'Phases 1–3 dismantle Brain Overclaim Syndrome: (1) Lower average prefrontal BOLD signal in an artificial lab task neither demonstrates past incapacity during the crime (G2i gap) nor establishes that rational control was absent (Morse); (2) Even if neural dysfunction partially mitigated impulse control, legal standards evaluate *functional behavioral rationality*, not exemption from physical brain causation.',
    },
    applyInDebateOrTeaching:
      'Apply this protocol to real neurolaw case studies (e.g., Roper v. Simmons adolescent brain briefs vs. individual mens rea insanity defenses) to separate valid mitigation from forensic hype.',
  },
];

export const addedWisdom: string[] = [
  'Eliminativism and type-identity theory are rivals, not allies: identity saves beliefs by equating them with neural states; eliminativism discards beliefs like phlogiston.',
  'Paul Churchland treats folk psychology as a testable empirical theory; Bennett & Hacker treat it as person-level conceptual grammar beyond empirical refutation.',
  'Dennett’s Intentional Stance rescues beliefs not inside microscopic cortical boxes, but as information-compressing "real patterns" across whole-agent behavior.',
  'New Wave reductionism swaps rigid Nagelian bridge laws for an analog image $T_R^*$ inside neurobiology, spanning smooth retention to partial replacement.',
  'Bickle’s "intervene molecularly and track behaviorally" shows molecular causal power, yet Craver proves circuit organization is still required to understand *what* the behavior tests.',
  'Mutual manipulability separates constitutive components from mere life-support background factors: causal relevance must work bottom-up and top-down.',
  'Craver & Bechtel’s rule on downward causation: no spooky vertical arrows—macro contexts alter micro molecules strictly via intra-level physics linked by constitution.',
  'Logothetis’s warning on fMRI: BOLD tracks metabolic demand of local synaptic inputs (LFPs) more closely than single-neuron spiking outputs.',
  'Poldrack’s Bayesian check exposes reverse inference: knowing fear lights up the amygdala never proves amygdala activation means fear without checking task selectivity.',
  'Anderson’s neural reuse explains why reverse inference is so hard: evolution recycles ancient local circuits into diverse coalitions rather than building single-use modules.',
  'Nader’s reconsolidation proves memory retrieval is active editing: recalling a consolidated fear unlocks a protein-synthesis window where traces can be rewritten or erased.',
  'Tonegawa’s silent engrams separate memory storage from recall access: blocked synaptic potentiation prevents natural cues from firing a trace that optogenetics can still wake.',
  'Epigenetics modifies gene expression through reversible chromatin methylation without rewriting DNA letters—turning early life into biological memory.',
  'Mele’s crucial wedge in Libet’s clock paradigm: an unconscious preparatory urge or bias (~ -550 ms) is not yet a settled proximal decision.',
  'Soon & Haynes decoded arbitrary choices 7–10 seconds early at ~60% accuracy—meaning 40% failed, far short of deterministic fate.',
  'Schurger’s leaky stochastic accumulator reveals that backward averaging from threshold-crossing turns random sub-threshold noise into the classic negative RP ramp.',
  'Maoz et al. (2019) broke the arbitrary-choice generalization: classic Readiness Potentials appear before meaningless picking yet vanish before matched deliberate moral choices.',
  'Thomas Nagel (1971) showed split-brain patients defeat whole-number mind counting; Tim Bayne countered with a single conscious spotlight switching hemispheres.',
  'Selim Berker’s check on moral neuroscience: fMRI tells you *where* moral emotions and deliberations run, never *which* normative principle is justified.',
  'Stephen Morse’s Fundamental Psycholegal Error: every act has brain causes, so showing an unusual brain scan excuses nothing unless rational capacity was impaired.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'neuro-script-eliminativism',
    topic: 'Eliminative Materialism vs. Real Patterns',
    subfield: 'Eliminative Materialism & Folk Psychology',
    noviceExplanation:
      'Think of "believing it will rain" like ancient physicians talking about "evil humors" or chemists talking about "phlogiston." Paul Churchland argues commonsense psychology is a rough 2,500-year-old theory that fails to explain sleep, mental illness, or rapid learning—so future neuroscience will replace "beliefs" with patterns of neuronal activation vectors rather than finding little sentences stored in cortex. Daniel Dennett counters that even if the brain has no little sentences, "beliefs" still capture genuine predictive shortcuts about whole people—just as "hurricanes" are real patterns even though physics only sees colliding air molecules.',
    expertDefense:
      'Defending Churchland requires neutralizing Baker’s and Boghossian’s self-refutation objection ("to assert eliminativism, you must believe it is true"): Churchland replies that epistemic commitment is realized by successor neurocomputational states rather than folk propositional attitudes, avoiding circularity just as anti-vitalism avoided invoking "vital spirits." Meanwhile, Dennett’s Real Patterns defense survives literalist neuroscience by grounding intentional ontology in algorithmic compression rather than Fodorian internal Mentalese tokens—while predictive-coding theorists bridge both camps via continuous subpersonal generative priors.',
    socraticSequence: [
      'When chemists discovered oxygen, did they identify phlogiston with oxygen, or conclude phlogiston simply never existed?',
      'If predicting your friend’s arrival at noon using "she believes we meet at noon" works effortlessly, why would we ever discard that explanatory level even if cortex uses vector math?',
      'Does asking a neuroscientist "Do you *believe* eliminative materialism?" prove beliefs exist, or presuppose the very theory under trial?',
    ],
    memorableAnalogy:
      'A pixelated Conway’s Game of Life screen: individual pixels are the only fundamental physics, yet erasing high-level words like "glider" destroys predictive compression over real patterns.',
    commonAudienceTrap:
      'Students routinely confuse Eliminative Materialism with Type-Identity Theory, claiming Churchland believes "beliefs = neuron firings" when he actually argues beliefs exist no more than caloric fluid.',
  },
  {
    id: 'neuro-script-reduction-mechanisms',
    topic: 'Ruthless Reductionism vs. Mechanistic Mosaic Unity',
    subfield: 'Intertheoretic Reduction & Mechanistic Explanation',
    noviceExplanation:
      'Should neuroscience explain memory strictly at the level of single molecules, or across whole brain networks? John Bickle champions "ruthless reductionism": knock out one molecular switch like CREB in mice, measure maze forgetting, and skip intermediate cognitive psychology altogether. Carl Craver replies with "mosaic unity": molecules alone can’t tell you what a maze tests without knowing how hippocampal cell circuits navigate space and how behavioral controls isolate memory from poor eyesight or tired swimming.',
    expertDefense:
      'Classical Nagelian deduction collapsed under Fodor’s multiple-realizability objection because disjunctive physical realizers fail to form homogeneous lower-level natural kinds. While Hooker and Bickle’s New Wave model replaces bridge laws with equipotent analog images ($T_R^*$) and Kim splits kinds into species-specific local reductions, Craver and Machamer-Darden-Craver reframe explanation around organized entities and activities verified by mutual manipulability—and Craver & Bechtel (2007) dissolve downward-causation puzzles by confining causal arrows within levels while tying scales together via synchronous part-whole constitution.',
    socraticSequence: [
      'Suppose knocking out a mouse’s CREB gene ruins its escape score in a water maze—how do we know we broke spatial *memory* rather than vision or swimming endurance?',
      'If blood oxygen is necessary for every hippocampal memory task, why doesn’t oxygen count as a constitutive cognitive mechanism like NMDA receptors?',
      'When chronic psychological stress alters hippocampal gene expression, is a "mind force" pushing molecules downward, or do intra-level stress-hormone chains work through part-whole organization?',
    ],
    memorableAnalogy:
      'Fixing a malfunctioning symphony doesn’t mean deleting sheet music and conductor cues in favor of violin varnish chemistry—every scale adds non-redundant tiles to the mosaic.',
    commonAudienceTrap:
      'Assuming anti-reductionism implies rejecting molecular biology or embracing dualism, rather than recognizing multilevel structural organization as genuinely physical.',
  },
  {
    id: 'neuro-script-neuroimaging',
    topic: 'What fMRI Actually Measures: BOLD, Reverse Inference & Reuse',
    subfield: 'Neural Coding, Representation & Neuroimaging',
    noviceExplanation:
      'Colorful brain-scan images look like live photographs of thoughts lighting up specific boxes, yet fMRI actually tracks slow changes in blood oxygenation following synaptic activity—not single neurons firing. Worse, even if anger lights up the amygdala, seeing an active amygdala doesn’t prove someone is angry, because surprise, fear, and excitement light it up too. As Michael Anderson showed, evolution recycles old brain hubs across dozens of jobs instead of minting single-purpose compartments.',
    expertDefense:
      'Logothetis (2008) demonstrated with simultaneous primate microelectrodes and fMRI that BOLD signals couple tightly to perisynaptic local field potentials (integrative inputs and local intracortical processing) rather than pure multi-unit spiking outputs, and cannot resolve excitation-inhibition balance independently. Poldrack (2006) formalized reverse-inference vulnerability via Bayes’ theorem, showing diagnosticity requires meta-analytic selectivity across large corpora. Anderson’s neural reuse (2010) supplies the architectural reason for this pleiotropy, while MVPA pattern classifiers recover fine informational geometry—still requiring Ramsey’s consumer-use test and teleosemantics to distinguish real biological representation from observer-only statistical decodability.',
    socraticSequence: [
      'If rain makes sidewalks wet 95% of the time, why can’t you conclude it rained purely from seeing a wet sidewalk?',
      'Since written alphabets are only a few thousand years old, why does the "visual word form area" still light up reliably—new evolved module, or recycled object-recognition wiring?',
      'If a machine-learning classifier decodes which image you saw from occipital voxels, does that prove *downstream brain areas* use those exact features as representations?',
    ],
    memorableAnalogy:
      'BOLD fMRI is like estimating which offices are busiest by measuring warm water usage from each floor’s coffee station—informative about local input traffic, blurry on individual conversations.',
    commonAudienceTrap:
      'Treating bright red fMRI clusters as direct proof that a single region "is the brain’s center for X" while ignoring low baseline selectivity and hemodynamic LFP physiology.',
  },
  {
    id: 'neuro-script-memory-engrams',
    topic: 'From Synaptic LTP to Reconsolidation & Silent Engrams',
    subfield: 'Neuroplasticity, Memory & Identity',
    noviceExplanation:
      'We tend to picture long-term memories like stone inscriptions locked safely inside a vault. Modern neurobiology reveals something far more alive: experiences wire ensembles of neurons together via NMDA receptors and CREB protein synthesis, yet whenever you recall an old memory—as Karim Nader showed—the trace briefly softens like warmed wax and must re-solidify. Even more astonishingly, Susumu Tonegawa tagged memory neurons with light switches and showed that even when amnesia-inducing drugs block natural recall, flashing blue light directly onto those cells still wakes up the hidden memory.',
    expertDefense:
      'Nader, Schafe & LeDoux (2000) overturned static trace permanence by showing post-retrieval intra-amygdala anisomycin erases auditory fear behavior only when preceded by active reminder cues, establishing retrieval-induced lability. Ryan, Tonegawa et al. (2015) then resolved a deep mechanistic puzzle: protein-synthesis blockade during consolidation impairs dendritic spine strengthening and natural recall, yet preferential connectivity among c-Fos-tagged engram cells persists as a "silent engram" sufficient for optogenetic retrieval. Combined with Meaney & Szyf’s epigenetic chromatin remodeling and LeDoux’s synaptic selfhood, neuroplasticity grounds dynamic personal continuity without reifying static archival storage.',
    socraticSequence: [
      'In Nader’s experiment, why did anisomycin fail to erase fear when rats did *not* hear the reminder tone first?',
      'If an amnesic mouse fails to freeze in a fear cage yet freezes immediately when blue light activates dentate gyrus engram cells, was the memory erased from storage or blocked from natural retrieval?',
      'If trauma or early maternal grooming alters DNA methylation without mutating nucleotide letters, why does that undermine crude "nature vs. nurture" splits?',
    ],
    memorableAnalogy:
      'Recalling a memory is like opening a saved file in a word processor: while open on screen, edits or power outages can alter it before you hit Save again—and even if your desktop shortcut breaks, the hidden file may still sit on disk.',
    commonAudienceTrap:
      'Conflating loss of behavioral recall with total physical erasure of the engram, or confusing epigenetic chromatin marks with literal DNA sequence mutations.',
  },
  {
    id: 'neuro-script-libet-schurger',
    topic: 'Has Neuroscience Disproved Free Will? Libet, Haynes, Schurger & Maoz',
    subfield: 'Neuroscience of Agency & Free Will',
    noviceExplanation:
      'Headlines love claiming brain scans decide what you will do seconds before you even know it. Benjamin Libet found brain readiness waves ~350 milliseconds before volunteers noticed an urge to flick their wrists, and John-Dylan Haynes decoded random left/right button choices at ~60% accuracy seconds ahead. But look closely: Aaron Schurger showed the early wave comes from averaging random background brain noise crossing a trigger line, Alfred Mele noted an urge isn’t a decision, and Uri Maoz proved that when people make *meaningful* choices like picking a real charity, that early readiness ramp vanishes.',
    expertDefense:
      'The neuro-epiphenomenalist challenge collapses under convergent empirical and conceptual scrutiny. Methodologically, Libet’s Type II RP (~ -550 ms) lacks effector specificity compared to Haggard & Eimer’s LRP, while Banks & Isham (2009) proved reported W-time (~ -200 ms) shifts retroactively with post-action auditory cues, undermining Cartesian-Theater timestamps (Dennett). Mechanistically, Schurger, Sitt & Dehaene (2012) modeled the RP as backward-averaged spontaneous stochastic drift in arbitrary tasks—a prediction corroborated by Maoz et al. (2019), where motor-matched deliberate charity choices abolished the classic RP. Conceptually, Mele distinguishes urges from proximal decisions, and Roskies demonstrates that even complete physical realization preserves compatibilist reasons-responsiveness.',
    socraticSequence: [
      'Is feeling an initial urge to flex your wrist the exact same mental event as making a settled decision to flex right now?',
      'If an fMRI classifier predicts an arbitrary meaningless button press 60% of the time—meaning it gets it wrong 40% of the time—has determinism been proved?',
      'Why would random baseline brain drift decide *when* you press a meaningless button, yet vanish when you carefully weigh which charity deserves $1,000?',
    ],
    memorableAnalogy:
      'Picking one identical can of beans from a shelf relies on random neural drift to break a tie; choosing a marriage partner or moral charity engages genuine reasons where no random wrist-twitch ramp appears.',
    commonAudienceTrap:
      'Remembering "the brain decides 7 seconds before you" as a 100% deterministic law rather than a ~60% statistical bias in purposeless tie-breaking tasks.',
  },
  {
    id: 'neuro-script-split-self',
    topic: 'Split-Brain Patients, Comparators & Transparent Self-Models',
    subfield: 'Split-Brain, Comparator & Self-Models',
    noviceExplanation:
      'When surgeons sever the bridge between brain hemispheres to stop severe epilepsy, startling illusions appear: show the word "walk" solely to the mute right hemisphere, and the patient stands up while the verbal left hemisphere smoothly invents a fake excuse like "I wanted a soda." Does the patient now have two minds or one? Thomas Nagel argued we can’t strictly count either "one" or "two," Tim Bayne argued a single spotlight flips rapidly back and forth, and Thomas Metzinger argues even intact brains build a virtual self-avatar so seamless we mistake it for a solid inner soul.',
    expertDefense:
      'Split-brain neuropsychology (Sperry; Gazzaniga) exposes the constructive nature of autobiographical agency: left-hemisphere interpretive confabulation masks lateralized information flow while intact subcortical affective and orienting circuits sustain whole-organism action. Nagel (1971) demonstrated that mental counting fails all strict integer assignments, whereas Bayne (2008, 2010) preserved phenomenal singularity via an attentional switch model tested against dual-field coordination paradigms. Integrating Frith’s sensorimotor efference-copy comparator (where mismatched predicted reafference turns self-actions into delusions of alien control) with Metzinger’s Phenomenal Self-Model explains both unity and pathology through phenomenal transparency rather than Cartesian ego substance.',
    socraticSequence: [
      'Why doesn’t the left hemisphere simply say "I have no idea why my body just stood up" when the right hemisphere reads an unseen command?',
      'If a patient acts calmly as one integrated pedestrian outdoors yet gives conflicting verbal vs. left-hand answers in a lab tachistoscope, should we count one mind or two?',
      'Why can’t you tickle yourself, and what happens to your sense of authoring actions if that internal prediction comparator breaks?',
    ],
    memorableAnalogy:
      'Your brain’s left-hemisphere Interpreter is like an eloquent press secretary unaware of confidential boardroom deals, while your Phenomenal Self-Model is a flight simulator screen so crystal clear you forget you’re looking at a display.',
    commonAudienceTrap:
      'Caricaturing split-brain surgery as creating two isolated alien roommates inside one skull who fight nonstop in daily life.',
  },
  {
    id: 'neuro-script-moral-neurolaw',
    topic: 'Moral Brain Scans, Psychosis Precision & Courtroom Responsibility',
    subfield: 'Moral Neuroscience, Psychiatry & Neurolaw',
    noviceExplanation:
      'Should a brain scan ever tell us which moral theory is right or automatically acquit someone in court? Joshua Greene found that refusing to push a person off a footbridge lights up emotional brain circuits while overriding that refusal to save five lives engages cognitive-control cortex—yet philosopher Selim Berker pointed out that scanning *where* a thought happens never tells you *which* moral rule is correct. Similarly, legal scholar Stephen Morse warns against "Brain Overclaim Syndrome": because *every* human act comes from a brain, showing a scan only matters in court if it proves someone genuinely lost rational capacity or control.',
    expertDefense:
      'Bridging affective neuroscience, computational psychiatry, and jurisprudence demands separating causal mechanisms from normative criteria. Damasio’s somatic-marker findings show practical rationality depends on vmPFC-mediated affective biasing rather than disembodied logic, yet Berker (2009) blocks Greene’s unmediated jump from neuroanatomy to anti-deontological debunking without substantive normative premises—just as Hickok (2014) leverages apraxia double dissociations against mirror-neuron overreach. In psychiatry, Fletcher & Frith’s hierarchical Bayesian framework replaces naive dopamine excess with precision-gain imbalance driving aberrant salience, while Morse’s action-rationality standard preserves legal mens rea against the Fundamental Psycholegal Error of equating neural causation with compulsion.',
    socraticSequence: [
      'Suppose fMRI proves deontological refusals activate emotional areas while utilitarian calculations activate DLPFC—what extra non-neural moral assumption do you still need to prefer one over the other?',
      'If a patient with motor apraxia can no longer imitate hammering yet still recognizes when someone else is hammering versus sawing, what does that prove about mirror neurons?',
      'Since every choice made by every honest citizen and every offender is caused by their brain, why doesn’t showing an MRI scan automatically excuse criminal guilt?',
    ],
    memorableAnalogy:
      'Blaming a defendant’s brain scan merely because neural circuits produced the crime is like blaming a car’s working engine for a speeding ticket—unless you prove the brakes actually failed.',
    commonAudienceTrap:
      'Sliding straight from "neural mechanism X drives behavior Y" to either "moral intuition Y is invalid" (naturalistic leap) or "agent Y isn’t legally responsible" (Brain Overclaim Syndrome).',
  },
];
