import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
} from '../../../types/philosophy';

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Theory-Theory Fragility vs. Pattern Realism',
    subfield: 'Eliminative Materialism & Folk Psychology',
    mechanics:
      'Eliminativists treat folk terms as literal empirical posits doomed if micro-biology lacks discrete beliefs, whereas pattern realists treat whole-agent descriptions as real macroscopic compressions immune to micro-messiness.',
    canonicalExamples: [
      'Paul Churchland’s phlogiston analogy vs. Daniel Dennett’s Game-of-Life glider compression',
      'Predictive-coding Bayesian priors replacing Mentalese while preserving graded expectations',
    ],
    recognitionCue: 'Watch whether an argument tests folk words as *micro-neural box labels* or *macro-predictive compressions*.',
    teachingHook: 'Ask students if meteorology had to eliminate "hurricanes" once scientists discovered they are made solely of colliding gas molecules.',
    linkedConceptIds: ['neuro-eliminativism', 'neuro-folk-psychology-theory', 'neuro-real-patterns'],
  },
  {
    name: 'Question-Begging Self-Refutation vs. Successor Semantics',
    subfield: 'Eliminative Materialism & Folk Psychology',
    mechanics:
      'Critics trap anti-mentalists by asserting you need "belief" to state a theory; defenders break the loop by insisting theoretical endorsement runs on successor neurocomputational states rather than folk semantics.',
    canonicalExamples: [
      'Lynne Rudder Baker’s "cognitive suicide" vs. Paul Churchland’s "anti-vitalist spirit" reply',
      'Paul Boghossian’s semantic-irrealism dilemma over truth-conditional assertion',
    ],
    recognitionCue: 'Spotting when an opponent demands the accused thesis already use the very disputed vocabulary to argue.',
    teachingHook: 'Role-play a medieval vitalist insisting a biochemist can’t deny vital spirits without using vital spirits to speak.',
    linkedConceptIds: ['neuro-cognitive-suicide-reply', 'neuro-state-space-semantics'],
  },
  {
    name: 'Subpersonal Functional Discharge vs. Mereological Projection',
    subfield: 'Eliminative Materialism & Folk Psychology',
    mechanics:
      'Legitimate cognitive explanation uses attenuated intentional terms ("edge detector signals") only if broken down into dumb sub-mechanisms; illegitimate projection leaves an unreduced homunculus inside cortex.',
    canonicalExamples: [
      'Dennett’s "attenuated homuncular functionalism" vs. Bennett & Hacker’s Wittgensteinian mereological ban',
      'Treating primary visual cortex as an inner screen watched by a little cerebral viewer',
    ],
    recognitionCue: 'Check whether the author decomposes the cognitive verb into inputs, weights, and computations or repeats the person-level mystery inside one lobe.',
    teachingHook: 'Demand a step-by-step circuit rewrite for any sentence beginning with "the prefrontal cortex decides."',
    linkedConceptIds: ['neuro-subpersonal-intentionality', 'neuro-retrospective-w-time'],
  },
  {
    name: 'Global Bridge-Law Collapse vs. Species-Specific Local Splitting',
    subfield: 'Intertheoretic Reduction & Mechanistic Explanation',
    mechanics:
      'When heterogeneous realizations defeat one-to-one global bridge laws, reductionists rescue identity locally by splitting broad folk labels into distinct species- or architecture-specific causal kinds.',
    canonicalExamples: [
      'Fodor’s special-science disjunctive kinds vs. Kim’s "human pain / octopus pain" local reductions',
      'Jade splitting chemically into nephrite and jadeite',
    ],
    recognitionCue: 'Cross-species or cross-substrate comparisons testing whether shared function preserves shared causal law.',
    teachingHook: 'Compare "mousetrap" (functional category) with "human vs. cephalopod nociception" (local biological implementations).',
    linkedConceptIds: ['neuro-nagel-bridge-laws', 'neuro-multiple-realizability-fodor', 'neuro-local-reduction-kim'],
  },
  {
    name: 'Provisional Identity as Heuristic Lever vs. Metaphysical Finality',
    subfield: 'Intertheoretic Reduction & Mechanistic Explanation',
    mechanics:
      'Instead of waiting for finished axioms to deduce one science from another, working neuroscientists posit provisional cross-level mappings to generate perturbation tests that revise both levels.',
    canonicalExamples: [
      'Bechtel & McCauley’s Heuristic Identity Theory',
      'Patricia Churchland’s iterative top-down/bottom-up co-evolutionary strategy',
    ],
    recognitionCue: 'Identities framed as experimental prediction engines ("if A = B, perturbing B should shift A") rather than static textbook slogans.',
    teachingHook: 'Contrast static "water = H2O" definitions with dynamic research bets linking sleep oscillations to memory consolidation.',
    linkedConceptIds: ['neuro-coevolution', 'neuro-heuristic-identity', 'neuro-decomposition-localization'],
  },
  {
    name: 'Horizontal Causal Chains vs. Vertical Part-Whole Constitution',
    subfield: 'Intertheoretic Reduction & Mechanistic Explanation',
    mechanics:
      'Apparent "top-down" mental causation paradoxes vanish once synchronous vertical containment (constitution) is kept strictly distinct from diachronic horizontal physical causation across components.',
    canonicalExamples: [
      'Craver & Bechtel’s "Top-Down Causation Without Top-Down Causes"',
      'Psychological stress triggering hypothalamic-pituitary-adrenal cortisol cascades onto hippocampal chromatin',
    ],
    recognitionCue: 'Any diagram or argument asking how a whole organism causally pushes its own constituent molecules.',
    teachingHook: 'Draw solid horizontal arrows for causation and dotted vertical lines for constitution—banning diagonal causal arrows.',
    linkedConceptIds: ['neuro-mechanisms', 'neuro-top-down-constitution'],
  },
  {
    name: 'Constitutive Component vs. One-Way Enabling Background',
    subfield: 'Intertheoretic Reduction & Mechanistic Explanation',
    mechanics:
      'To distinguish parts genuinely composing a cognitive mechanism from life-support prerequisites (oxygen, glucose, skull), interventionists require bidirectional mutual manipulability rather than mere lesion disruption.',
    canonicalExamples: [
      'Craver’s mutual manipulability test on hippocampal NMDA receptors vs. cerebral blood perfusion',
      'Isolating active spatial navigation modulation from passive metabolic support',
    ],
    recognitionCue: 'Does engaging the cognitive task systematically modulate variable X, or does blocking X merely shut down the whole brain?',
    teachingHook: 'Ask why pulling a car’s spark-plug wire stops driving just like draining fuel, yet only ignition timing modulates spark frequency dynamically.',
    linkedConceptIds: ['neuro-mechanisms', 'neuro-ruthless-reduction'],
  },
  {
    name: 'Input-Sensitive Hemodynamics vs. Spike-Output Assumption',
    subfield: 'Neural Coding, Representation & Neuroimaging',
    mechanics:
      'Neuroimaging modalities like BOLD fMRI reflect metabolic vascular responses tied closely to local synaptic inputs and inhibition (LFPs), decoupling from single-unit spiking outputs.',
    canonicalExamples: [
      'Logothetis’s simultaneous LFP, multi-unit spike, and BOLD experiments in macaque V1',
      'Inhibitory synaptic modulation elevating local metabolic BOLD without raising firing rate',
    ],
    recognitionCue: 'Pop-science or naive papers equating "region X lit up on fMRI" with "neurons in X fired faster outputs."',
    teachingHook: 'Compare counting emails arriving in a department inbox (LFPs/BOLD) with counting outgoing action memos sent downstream (spikes).',
    linkedConceptIds: ['neuro-bold-physiology', 'neuro-rate-temporal-coding'],
  },
  {
    name: 'Forward Task Selectivity vs. Reverse-Inference Illusion',
    subfield: 'Neural Coding, Representation & Neuroimaging',
    mechanics:
      'Observing that mental task M reliably activates region R never licenses inferring state M from R’s activation when R exhibits widespread functional pleiotropy across unrelated tasks.',
    canonicalExamples: [
      'Poldrack’s Bayesian critique of insula, ACC, and amygdala reverse inference',
      'NeuroSynth meta-analytic selectivity correction vs. single-study blobology',
    ],
    recognitionCue: 'Reversing conditional direction from $P(\\text{Brain} \\mid \\text{Mind})$ to $P(\\text{Mind} \\mid \\text{Brain})$ without base-rate priors.',
    teachingHook: 'Test student intuition with the rain-vs-sprinkler wet sidewalk Bayes calculation before showing insula activation tables.',
    linkedConceptIds: ['neuro-reverse-inference', 'neuro-neural-reuse'],
  },
  {
    name: 'Information Decodability vs. Organism-Level Consumption',
    subfield: 'Neural Coding, Representation & Neuroimaging',
    mechanics:
      'Statistical decoding proves an external scientist with an algorithm can extract stimulus correlations from cortex, not that downstream neural consumers actually read or exploit that pattern as a biological representation.',
    canonicalExamples: [
      'Ramsey’s job-description challenge applied to MVPA voxel classifiers',
      'Teleosemantic consumer selection in hippocampal place-cell replay vs. epiphenomenal motor correlations',
    ],
    recognitionCue: 'Claims jumping straight from "a linear SVM decoded X at 65%" to "cortex encodes semantic symbol X for cognition."',
    teachingHook: 'Remind learners that a smart detective can decode shoe wear from carpet fibers, even though the carpet isn’t representing shoes to the room.',
    linkedConceptIds: ['neuro-mvpa-decoding', 'neuro-teleosemantics-neural-content'],
  },
  {
    name: 'Evolutionary Circuit Recycling vs. Insulated Anatomical Modules',
    subfield: 'Neural Coding, Representation & Neuroimaging',
    mechanics:
      'Rather than evolving isolated new hardware for every cultural or cognitive invention, cortical networks continually redeploy phylogenetically older perceptual and motor circuits inside new functional coalitions.',
    canonicalExamples: [
      'Anderson’s neural reuse across Broca’s area (speech, music, tool sequencing) and visual word form cortex',
      'Dehaeene’s neuronal recycling hypothesis for literacy and arithmetic',
    ],
    recognitionCue: 'Overlapping fMRI activation across disparate motor, spatial, and symbolic cognitive domains.',
    teachingHook: 'Ask how humans read printed text fluently when writing is only 5,000 years old—far too fast for novel reading genes.',
    linkedConceptIds: ['neuro-neural-reuse', 'neuro-decomposition-localization'],
  },
  {
    name: 'Trace Availability vs. Retrieval Accessibility Dissociation',
    subfield: 'Neuroplasticity, Memory & Identity',
    mechanics:
      'Blocking molecular protein synthesis during consolidation or reconsolidation disrupts synaptic readout under natural sensory cues while often leaving the underlying engram cell-connectivity intact ("silent engram").',
    canonicalExamples: [
      'Ryan, Tonegawa et al. (2015) optogenetic rescue of anisomycin-induced amnesia',
      'Distinguishing Nader’s behavioral reconsolidation blockade from absolute structural erasure',
    ],
    recognitionCue: 'Experimental interventions showing behavioral zero recall under natural cues yet full behavioral expression upon direct circuit stimulation.',
    teachingHook: 'Compare a broken desktop app shortcut (failed cue access) with deleting the underlying hard-drive file (erased engram).',
    linkedConceptIds: ['neuro-memory-reconsolidation', 'neuro-optogenetic-engrams', 'neuro-ltp-creb-consolidation'],
  },
  {
    name: 'Epigenetic Chromatin Tuning vs. Genetic Sequence Determinism',
    subfield: 'Neuroplasticity, Memory & Identity',
    mechanics:
      'Environmental and social experiences stamp reversible chemical tags (DNA methylation, histone acetylation) onto chromatin promoters, calibrating lifelong neuroendocrine phenotypes without mutating DNA letters.',
    canonicalExamples: [
      'Meaney & Szyf maternal grooming studies on rat hippocampal glucocorticoid receptors',
      'Malabou’s distinction between dialectical form-giving plasticity and docile neoliberal flexibility',
    ],
    recognitionCue: 'Biological changes persisting across months or years triggered by social care without nucleotide alteration.',
    teachingHook: 'Compare DNA sequence to printed sheet music and epigenetic marks to dynamic volume/tempo annotations written in pencil.',
    linkedConceptIds: ['neuro-malabou-plasticity-epigenetics', 'neuro-synaptic-self-identity'],
  },
  {
    name: 'Preparatory Urge / Stochastic Drift vs. Settled Proximal Decision',
    subfield: 'Neuroscience of Agency & Free Will',
    mechanics:
      'Averaging trials backward from spontaneous motor threshold crossings converts ongoing random fluctuations or weak early urges into an apparent deterministic pre-conscious decision ramp.',
    canonicalExamples: [
      'Schurger, Sitt & Dehaene’s leaky stochastic accumulator vs. Libet’s -550 ms RP',
      'Mele’s conceptual distinction between early urges and settled proximal intentions',
    ],
    recognitionCue: 'Time-locked EEG back-averaging in unmotivated, arbitrary timing tasks lacking external reasons.',
    teachingHook: 'Explain how filming random stock-market fluctuations backward from every time a price hits $100 produces an illusory steady "climbing trend."',
    linkedConceptIds: ['neuro-libet', 'neuro-schurger', 'neuro-urge-vs-proximal-decision'],
  },
  {
    name: 'Arbitrary Picking vs. Reasons-Responsive Deliberative Choosing',
    subfield: 'Neuroscience of Agency & Free Will',
    mechanics:
      'Laboratory paradigms stripping away values and reasons accidentally isolate noisy tie-breaking mechanisms that vanish when participants deliberate over real, meaningful stakes.',
    canonicalExamples: [
      'Maoz et al. (2019) charity-donation ERP dissociation: strong RP for arbitrary, absent RP for deliberate choices',
      'Soon & Haynes 60% BA10 decoding on indifferent left/right buttons vs. Roskies on compatibilist deliberation',
    ],
    recognitionCue: 'Extrapolating from consequence-free button pressing ("don’t plan ahead") to sweeping claims against moral responsibility.',
    teachingHook: 'Contrast tossing a coin between identical soup cans with deciding which charity receives $1,000.',
    linkedConceptIds: ['neuro-maoz-arbitrary-deliberate', 'neuro-fmri-soon-haynes', 'neuro-roskies-mechanism-determinism'],
  },
  {
    name: 'Retrospective W-Time Construction vs. Cartesian Instantaneous Clocking',
    subfield: 'Neuroscience of Agency & Free Will',
    mechanics:
      'Subjective timing of conscious intention is not read off a single central finish line; it integrates motor signals and sensory outcomes retroactively across distributed neural drafts.',
    canonicalExamples: [
      'Banks & Isham (2009) post-action auditory tones shifting reported W-time later',
      'Desmurget et al. (2009) parietal conscious urge vs. premotor unconscious movement dissociation',
    ],
    recognitionCue: 'Arguments treating millisecond W-time introspection as an exact, unmodifiable inner timestamp.',
    teachingHook: 'Invoke Dennett’s "Cartesian Theater" warning whenever someone assumes consciousness sits in one skull booth watching a clock dial.',
    linkedConceptIds: ['neuro-retrospective-w-time', 'neuro-lateralized-readiness'],
  },
  {
    name: 'Interpretive Post-Hoc Confabulation vs. Privileged Self-Access',
    subfield: 'Split-Brain, Comparator & Self-Models',
    mechanics:
      'When verbal left cortex witnesses bodily actions driven by unshared right-hemisphere or subcortical processes, narrative systems seamlessly invent coherent causal stories rather than admitting ignorance.',
    canonicalExamples: [
      'Gazzaniga’s snow-shovel / chicken-claw and "walk" callosotomy trials',
      'Bayne’s switch model and Nagel’s challenge to whole-number subject counting',
    ],
    recognitionCue: 'Fluent, confident first-person reasons for choices whose real perceptual triggers were masked from verbal awareness.',
    teachingHook: 'Remind students that our conscious narrator acts like an overconfident spin doctor rather than an omniscient CEO.',
    linkedConceptIds: ['neuro-split-brain-interpreter', 'neuro-nagel-brain-bisection', 'neuro-bayne-switch-model'],
  },
  {
    name: 'Efference-Copy Mismatch & Transparent Self-Avatar Illusion',
    subfield: 'Split-Brain, Comparator & Self-Models',
    mechanics:
      'The felt sense of authored agency and bounded selfhood arises silently from matched sensorimotor predictions and transparent neural body-models; disrupting either produces alien control or relocated self-boundaries.',
    canonicalExamples: [
      'Frith’s comparator model of self-tickle attenuation vs. schizophrenic passivity delusions',
      'Metzinger’s transparent Phenomenal Self-Model illustrated by rubber-hand and VR illusions',
    ],
    recognitionCue: 'Clinical or experimental dissociations separating physical ownership/initiation from felt authorship.',
    teachingHook: 'Pair the inability to tickle yourself directly with full-body VR illusions to reveal how seamlessly predictive models construct "I."',
    linkedConceptIds: ['neuro-comparator-efference', 'neuro-metzinger-psm', 'neuro-aberrant-salience-psychiatry'],
  },
  {
    name: 'Empirical Mechanism vs. Normative / Forensic Authority',
    subfield: 'Moral Neuroscience, Psychiatry & Neurolaw',
    mechanics:
      'Discovering where moral emotions fire, how dopamine tunes prediction-error precision, or which neural anomaly accompanied a crime informs diagnosis without replacing independent ethical or legal capacity standards.',
    canonicalExamples: [
      'Selim Berker’s normative-insignificance critique of Joshua Greene’s moral fMRI inferences',
      'Stephen Morse’s Brain Overclaim Syndrome critique vs. Hickok’s mirror-neuron dissociation test',
    ],
    recognitionCue: 'Skipping straight from descriptive neural correlations ("area R lit up") to evaluative verdicts ("obligation O is illusion" or "defendant D has no guilt").',
    teachingHook: 'Force students to supply the hidden normative or legal bridge premise in every neuroethics or neurolaw argument.',
    linkedConceptIds: ['neuro-greene-berker-moral', 'neuro-morse-brain-overclaim', 'neuro-somatic-marker-vmpfc', 'neuro-mirror-neurons-hickok'],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'ethics',
    targetSuiteTitle: 'Ethics & Metaethics',
    bridgeConcept: 'Dual-Process Moral Neuroscience & Debunking Arguments',
    structuralParallel:
      'Greene’s fMRI contrast between personal emotional dilemmas and utilitarian overrides maps empirical brain circuits onto classic normative clashes between deontology and consequentialism.',
    keyContrast:
      'Neuroscience supplies descriptive causal histories of moral intuition, whereas Selim Berker demonstrates that evaluative justification still requires independent ethical arguments.',
    teachingBridge:
      'Use Berker’s critique of Greene to teach Hume’s is-ought gap inside modern moral brain-imaging labs.',
  },
  {
    targetSuiteId: 'applied-philosophy',
    targetSuiteTitle: 'Applied Philosophy',
    bridgeConcept: 'Neurolaw, Cognitive Enhancement & Clinical Neuroethics',
    structuralParallel:
      'Morse’s critique of courtroom Brain Overclaim Syndrome and Levy’s parity principle on pharmacological enhancement translate neurobiological findings directly into applied legal and bioethical policy.',
    keyContrast:
      'Applied bioethics balances autonomy, fairness, and mens rea standards, whereas neurophilosophy tests whether neural data undermines or preserves rational agency itself.',
    teachingBridge:
      'Ask students whether Ritalin or TMS memory-blunting after trauma differs morally from flashcards or cognitive behavioral therapy.',
  },
  {
    targetSuiteId: 'philosophy-of-ai',
    targetSuiteTitle: 'Philosophy of AI',
    bridgeConcept: 'Vector-Space Neurosemantics & Biological vs. Artificial Neural Nets',
    structuralParallel:
      'Paul Churchland’s state-space semantics, distributed hidden-layer prototypes, and MVPA decoding share the mathematical geometry of modern deep connectionist embeddings.',
    keyContrast:
      'Biological neurocomputation operates via continuous spike-timing, neuromodulatory precision gain, and metabolic LFP constraints absent from standard silicon backpropagation.',
    teachingBridge:
      'Compare word-vector semantic proximity in AI transformers with Churchland’s multidimensional face- and color-spaces.',
  },
  {
    targetSuiteId: 'ai-ethics',
    targetSuiteTitle: 'AI Ethics & Alignment',
    bridgeConcept: 'Neural Decoding Privacy, Neurorights & Mechanistic Interpretability',
    structuralParallel:
      'MVPA brain-decoding ethics (interpreting hidden mental states from noisy BOLD signals) parallels AI mechanistic interpretability and algorithmic responsibility accountability.',
    keyContrast:
      'Brain-computer interfaces raise bodily integrity and cognitive-liberty questions over organic minds, whereas AI alignment governs synthetic autonomous systems.',
    teachingBridge:
      'Contrast Poldrack’s reverse-inference caution in brain decoding with overconfident claims about reading intent out of neural-network activations.',
  },
  {
    targetSuiteId: 'phenomenology',
    targetSuiteTitle: 'Phenomenology',
    bridgeConcept: 'Embodied Agency, Rubber-Hand Ownership & Neurophenomenology',
    structuralParallel:
      'Damasio’s somatic markers, Frith’s comparator agency, and Metzinger’s Phenomenal Self-Model supply neural mechanisms for Husserlian/Merleau-Pontyan embodied lived subjectivity.',
    keyContrast:
      'Classical phenomenology brackets objective causal neurobiology via epoché, whereas neurophilosophy integrates first-person structure directly with subpersonal neural circuits.',
    teachingBridge:
      'Pair Merleau-Ponty’s phantom limb phenomenology directly with Ramachandran’s mirror-box cortical remapping.',
  },
  {
    targetSuiteId: 'epistemology',
    targetSuiteTitle: 'Epistemology',
    bridgeConcept: 'Bayesian Reverse Inference & Fallibility of Introspective Timing',
    structuralParallel:
      'Poldrack’s Bayesian critique of neuroimaging inference, Fletcher & Frith’s aberrant Bayesian precision, and Banks & Isham’s reconstructive W-time directly test epistemic reliability.',
    keyContrast:
      'General epistemology analyzes rational justification abstractly, whereas neurophilosophy quantifies the biological likelihood ratios and neural illusions distorting introspection.',
    teachingBridge:
      'Use Poldrack’s Bayes factor for fMRI reverse inference as a concrete scientific case study in evidential base-rate neglect.',
  },
  {
    targetSuiteId: 'metaphysics',
    targetSuiteTitle: 'Metaphysics',
    bridgeConcept: 'Personal Identity Over Time, Mereology & Downward Causation',
    structuralParallel:
      'LeDoux’s synaptic continuity, Nagel’s brain-bisection counting puzzles, Kim’s causal exclusion, and Craver & Bechtel’s constitution model bring empirical neuroscience into ontology.',
    keyContrast:
      'Armchair metaphysics deploys thought-experiment fission cases (Parfit), whereas neurophilosophy confronts real callosotomy patients and optogenetic engrams.',
    teachingBridge:
      'Show how Thomas Nagel’s 1971 split-brain paper launched real-world empirical constraints on Derek Parfit’s personal-identity fission arguments.',
  },
  {
    targetSuiteId: 'social-philosophy',
    targetSuiteTitle: 'Social Philosophy',
    bridgeConcept: 'Social Resonance, Epistemic Agency in Psychosis & Neuroplasticity',
    structuralParallel:
      'Hickok’s mirror-neuron critique, computational psychiatry models of aberrant salience, and Malabou’s critique of flexible labor bridge brain plasticity with social institutions.',
    keyContrast:
      'Social philosophy analyzes norms, power, and testimonial injustice; neurophilosophy specifies how social care and stress embed materially into epigenetic chromatin and circuits.',
    teachingBridge:
      'Link Meaney & Szyf’s epigenetic maternal-care findings with social-philosophy debates over environmental equity and neurodevelopment.',
  },
  {
    targetSuiteId: 'recent-philosophy',
    targetSuiteTitle: 'Recent Philosophy',
    bridgeConcept: 'Quinean Naturalism, Dennettian Real Patterns & Parfitian Continuity',
    structuralParallel:
      'Patricia Churchland’s co-evolutionary naturalism continues Quine’s naturalized epistemology, while Dennett’s intentional stance and LeDoux’s synaptic self engage 20th-century analytic debates.',
    keyContrast:
      'Analytic philosophy of language focused heavily on semantic rule-following and rigid designators, whereas neurophilosophy shifts focus to subpersonal mechanisms and electrophysiological timing.',
    teachingBridge:
      'Trace the line from Quine’s critique of a priori conceptual boundaries straight to Patricia Churchland’s co-evolutionary neurophilosophy.',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'neuro-dist-identity-vs-pat',
    trapName: 'Real Patterns vs. Literal Mentalese Boxes',
    subfield: 'Eliminative Materialism & Folk Psychology',
    severity: 'Lethal',
    confusedPair: 'Dennett’s Intentional Stance vs. Fodor’s LOT Realism',
    whySmartLearnersFallForIt:
      'Both Daniel Dennett and Jerry Fodor fiercely resist Paul Churchland’s eliminative materialism and defend folk-psychological belief-desire prediction.',
    exactDistinction:
      'Fodor requires beliefs to map onto discrete, syntactically structured internal Mentalese symbols inside the brain; Dennett rejects internal Mentalese sentence-boxes and grounds beliefs strictly as macro-level behavioral compression patterns.',
    primarySourceDisproof: 'Daniel Dennett, "Real Patterns" (Journal of Philosophy, 1991) vs. Jerry Fodor, Psychosemantics (1987).',
    quickDiagnosticTest: 'Ask: "If cortex uses continuous neural nets with zero discrete sentence tokens, do beliefs survive?" Dennett says YES; Fodor says NO.',
    argueToExposeIt: 'Point out that defending folk prediction via behavioral compression is compatible with messy distributed neural networks, unlike Fodor’s LOT.',
  },
  {
    id: 'neuro-dist-baker-churchland',
    trapName: 'Self-Refutation Literalism vs. Question-Begging Reply',
    subfield: 'Eliminative Materialism & Folk Psychology',
    severity: 'Subtle',
    confusedPair: 'Cognitive Suicide Objection vs. Anti-Vitalist Analogy',
    whySmartLearnersFallForIt:
      'Saying "you have to believe eliminativism to argue for it" sounds like an airtight formal contradiction like "this sentence is false."',
    exactDistinction:
      'Formal logical contradictions refute claims unconditionally, whereas Baker’s pragmatic argument begs the question if it assumes rational assertion can *only* be realized by folk "beliefs" rather than successor neurocomputational states.',
    primarySourceDisproof: 'Paul Churchland (1993) responding to Lynne Rudder Baker, Saving Belief (1987).',
    quickDiagnosticTest: 'Substitute "vital spirits" for "beliefs" in the critic’s premise and see if the objection still sounds valid.',
    argueToExposeIt: 'A disputed framework cannot be used as the unquestioned court of appeal to declare its own replacement incoherent.',
  },
  {
    id: 'neuro-dist-hacker-dennett',
    trapName: 'Unreformed Homunculus vs. Attenuated Subpersonal Talk',
    subfield: 'Eliminative Materialism & Folk Psychology',
    severity: 'Subtle',
    confusedPair: 'Illegitimate Homuncular Regression vs. Homuncular Functionalism',
    whySmartLearnersFallForIt:
      'Both involve cognitive neuroscientists saying a brain circuit "recognizes," "predicts," or "signals" an object.',
    exactDistinction:
      'Unreformed homunculi smuggle in an equally smart miniature person doing the whole unexplained task; Dennett’s attenuated subpersonal talk decomposes capacities into progressively simpler mechanisms that bottom out in dumb physics.',
    primarySourceDisproof: 'Daniel Dennett, "Philosophy as Naive Anthropology" in Neuroscience and Philosophy (2007).',
    quickDiagnosticTest: 'Ask whether the inner module’s posited job is strictly simpler than the whole person’s capacity and decomposable into firing rules.',
    argueToExposeIt: 'Distinguish circular "tiny judge in prefrontal cortex" myths from productive algorithmic decomposition.',
  },
  {
    id: 'neuro-dist-newwave-nagel',
    trapName: 'New Wave Analog Image vs. Nagelian Deduction',
    subfield: 'Intertheoretic Reduction & Mechanistic Explanation',
    severity: 'Classic',
    confusedPair: 'Hooker/Bickle Equipotent Image vs. Nagel Connectability Laws',
    whySmartLearnersFallForIt:
      'Both models explain how an older higher-level science relates to a newer lower-level fundamental theory.',
    exactDistinction:
      'Nagel derives the *unrevised* laws of $T_R$ directly from $T_B$ via biconditional bridge laws; New Wave constructs a revised analog image $T_R^*$ *inside* $T_B$ and compares how closely $T_R^*$ matches $T_R$ along a retention-to-replacement spectrum.',
    primarySourceDisproof: 'John Bickle, Psychoneural Reduction: The New Wave (1998); Clifford Hooker (1981).',
    quickDiagnosticTest: 'Check whether the target theory is logically deduced intact (Nagel) or reconstructed as an approximate model inside neurobiology (New Wave).',
    argueToExposeIt: 'Remember that Newtonian optics wasn’t deduced untouched from Maxwell—it survived as an approximate limiting image.',
  },
  {
    id: 'neuro-dist-constitution-causation',
    trapName: 'Inter-Level Downward Force vs. Mechanistically Mediated Constitution',
    subfield: 'Intertheoretic Reduction & Mechanistic Explanation',
    severity: 'Lethal',
    confusedPair: 'Spooky Vertical Downward Causation vs. Craver-Bechtel Hybrid Mechanism',
    whySmartLearnersFallForIt:
      'Saying "stress caused my hippocampal gene methylation" naturally sounds like a macro mental event reaching downward to push micro molecules.',
    exactDistinction:
      'Wholes and parts cannot causally push one another because causation requires distinct events while constitution is synchronous containment; "top-down" effects consist in environmental/macro events engaging parts via normal intra-level physics.',
    primarySourceDisproof: 'Carl Craver & William Bechtel, "Top-Down Causation Without Top-Down Causes" (Biology & Philosophy, 2007).',
    quickDiagnosticTest: 'Look for vertical causal arrows from a box to its own sub-parts—under Craver & Bechtel, causation stays strictly horizontal.',
    argueToExposeIt: 'Separate synchronous constitutive belonging from diachronic physical interactions across mechanisms.',
  },
  {
    id: 'neuro-dist-fodor-kim',
    trapName: 'Token Physicalism vs. Type-Level Local Reduction',
    subfield: 'Intertheoretic Reduction & Mechanistic Explanation',
    severity: 'Subtle',
    confusedPair: 'Fodorian Special-Science Autonomy vs. Kimian Local Reduction',
    whySmartLearnersFallForIt:
      'Both Fodor and Kim accept that pain can be physically implemented differently in humans, octopuses, and hypothetical aliens.',
    exactDistinction:
      'Fodor infers from multiple realizability that higher-level psychology remains an irreducible, unified autonomous special science; Kim infers from Causal Inheritance that "pain" fragments into separate species-specific local reductions.',
    primarySourceDisproof: 'Jerry Fodor (1974) vs. Jaegwon Kim, "Multiple Realization and the Metaphysics of Reduction" (1992).',
    quickDiagnosticTest: 'Does multiple realizability save *one* global autonomous kind (Fodor) or split it into *many* local reductive kinds (Kim)?',
    argueToExposeIt: 'Ask whether heterogeneous physical mechanisms can genuinely share unified causal laws on Kim’s causal-inheritance rule.',
  },
  {
    id: 'neuro-dist-bold-spikes',
    trapName: 'BOLD Signal vs. Action-Potential Spike Rate',
    subfield: 'Neural Coding, Representation & Neuroimaging',
    severity: 'Classic',
    confusedPair: 'Hemodynamic LFP Metabolic Input vs. Direct Spike Output',
    whySmartLearnersFallForIt:
      'Textbooks loosely call brighter fMRI voxels "more neural firing" in popular summaries.',
    exactDistinction:
      'Logothetis proved BOLD correlates most robustly with local field potentials (perisynaptic dendritic input and local intracortical processing, including inhibitory modulation) over a ~4–6 s vascular lag, not purely with pyramidal spiking output.',
    primarySourceDisproof: 'Nikos K. Logothetis, Nature (2001, 2008).',
    quickDiagnosticTest: 'If inhibitory synaptic inputs surge while pyramidal firing adapts flat, can BOLD still increase? Logothetis showed YES.',
    argueToExposeIt: 'Never equate a hemodynamic millimeter cube over hundreds of thousands of synapses with single-neuron action potentials.',
  },
  {
    id: 'neuro-dist-mvpa-mindread',
    trapName: 'Statistical Classifier Decoding vs. Biological Brain Readout',
    subfield: 'Neural Coding, Representation & Neuroimaging',
    severity: 'Subtle',
    confusedPair: 'Information Presence (MVPA) vs. Functional Neural Use',
    whySmartLearnersFallForIt:
      'Achieving statistically significant above-chance decoding from cortical voxels feels like reading the brain’s own internal code.',
    exactDistinction:
      'An external linear classifier decoding variable X from voxel patterns proves statistical *information exists* there (possibly alongside motion or RT confounds), not that downstream brain regions actually *read out* or use that pattern.',
    primarySourceDisproof: 'William Ramsey (2007); Nicholas Shea (2018); Soon et al. (2008) caveats.',
    quickDiagnosticTest: 'Ask: "Does any downstream circuit in the animal’s skull actually consume this decoded pattern, or only the experimenter’s MATLAB script?"',
    argueToExposeIt: 'Demand interventional perturbation or downstream-readout evidence before declaring a decoded voxel pattern a causal representation.',
  },
  {
    id: 'neuro-dist-reuse-relocation',
    trapName: 'Functional Neural Reuse vs. Physical Cell Migration',
    subfield: 'Neural Coding, Representation & Neuroimaging',
    severity: 'Classic',
    confusedPair: 'Network Coalition Redeployment vs. Anatomical Migration',
    whySmartLearnersFallForIt:
      'The phrase "neural reuse" or "recycling" sounds like old neurons physically detaching and relocating to new cortical lobes.',
    exactDistinction:
      'Anderson’s neural reuse means anatomically stationary local circuits keep their structural locations while joining shifting, pleiotropic functional coalitions across diverse cognitive tasks (e.g., Broca’s area in syntax and tool action).',
    primarySourceDisproof: 'Michael L. Anderson, Behavioral and Brain Sciences (2010).',
    quickDiagnosticTest: 'Check whether the claim concerns functional *coalition sharing* across tasks rather than physical neuron crawling.',
    argueToExposeIt: 'Clarify that recycling happens via flexible network connectivity and working biases, not anatomical displacement.',
  },
  {
    id: 'neuro-dist-reconsol-extinction',
    trapName: 'Memory Reconsolidation Blockade vs. Behavioral Extinction',
    subfield: 'Neuroplasticity, Memory & Identity',
    severity: 'Lethal',
    confusedPair: 'Post-Retrieval Trace Erasure/Update vs. New Inhibitory Extinction Learning',
    whySmartLearnersFallForIt:
      'Both reconsolidation disruption and fear extinction leave the animal showing reduced freezing when presented with a conditioned tone.',
    exactDistinction:
      'Extinction involves prolonged unreinforced exposure creating a *new* prefrontal inhibitory memory suppressing the intact fear trace (prone to spontaneous recovery and renewal); reconsolidation blockade uses a brief reminder plus protein-synthesis inhibition to destabilize and impair the original amygdala trace itself.',
    primarySourceDisproof: 'Karim Nader, Glenn Schafe & Joseph LeDoux, Nature (2000).',
    quickDiagnosticTest: 'Test for spontaneous recovery, reinstatement, or renewal—they return readily after extinction, not after true amygdala reconsolidation blockade.',
    argueToExposeIt: 'Separate building a new "safety brake" (extinction) from rewriting the original fear memory during its brief retrieval window.',
  },
  {
    id: 'neuro-dist-amnesia-deletion',
    trapName: 'Natural Retrieval Failure vs. Physical Engram Deletion',
    subfield: 'Neuroplasticity, Memory & Identity',
    severity: 'Lethal',
    confusedPair: 'Lost Synaptic Potentiation (Silent Engram) vs. Complete Circuit Erasure',
    whySmartLearnersFallForIt:
      'Before 2015, blocking protein synthesis post-training wiped out behavioral recall completely, looking indistinguishable from erasing the physical memory.',
    exactDistinction:
      'Ryan, Tonegawa et al. (2015) proved anisomycin blocks dendritic spine strengthening needed for *natural cue-driven retrieval* while leaving preferential connectivity among engram cells intact—retrievable via direct optogenetic stimulation.',
    primarySourceDisproof: 'Tomás J. Ryan, Dheeraj S. Roy, Michele Pignatelli, Autumn Arons & Susumu Tonegawa, Science (2015).',
    quickDiagnosticTest: 'Can direct optogenetic blue light over c-Fos-tagged dentate cells still evoke freezing after anisomycin amnesia? YES.',
    argueToExposeIt: 'Distinguish trace *storage connectivity* from *natural cue accessibility*.',
  },
  {
    id: 'neuro-dist-epigenetics-mutation',
    trapName: 'Epigenetic Methylation vs. Genetic Nucleotide Mutation',
    subfield: 'Neuroplasticity, Memory & Identity',
    severity: 'Classic',
    confusedPair: 'Reversible Chromatin Regulation vs. Primary DNA Sequence Alteration',
    whySmartLearnersFallForIt:
      'Statements that early maternal care "rewrites brain genetics" blur transcriptional regulation with sequence alteration.',
    exactDistinction:
      'Behavioral epigenetics (Meaney & Szyf) modifies methyl groups or histone acetylation on chromatin to turn genes up or down *without* altering a single A-T-C-G base pair in the DNA sequence—and these marks remain pharmacologically reversible.',
    primarySourceDisproof: 'Ian C. G. Weaver, Moshe Szyf & Michael J. Meaney, Nature Neuroscience (2004).',
    quickDiagnosticTest: 'Ask whether sequencing the rat’s DNA letter-by-letter reveals any nucleotide change after maternal grooming: NO.',
    argueToExposeIt: 'Distinguish editing the *bookmark/volume marks* on chromatin from rewriting the *letters* in the genetic book.',
  },
  {
    id: 'neuro-dist-malabou-flexibility',
    trapName: 'Dialectic Plasticity vs. Passive Flexibility',
    subfield: 'Neuroplasticity, Memory & Identity',
    severity: 'Subtle',
    confusedPair: 'Malabou’s Creative/Explosive Plasticity vs. Docile Adaptability',
    whySmartLearnersFallForIt:
      'In everyday English, "plastic" and "flexible" sound like rough synonyms for adaptability.',
    exactDistinction:
      'Catherine Malabou reserves *flexibility* for passive, compliant bending to external socioeconomic demands without pushback, whereas *plasticity* denotes dual power to receive form, bestow form, and shatter form (*plastique* explosive resistance).',
    primarySourceDisproof: 'Catherine Malabou, What Should We Do with Our Brain? (2008).',
    quickDiagnosticTest: 'Ask whether the organism merely accommodates external market pressure passively (flexibility) or actively resists and reshapes its world (plasticity).',
    argueToExposeIt: 'Preserve Malabou’s philosophical contrast so neuroplasticity isn’t reduced to corporate self-help compliance.',
  },
  {
    id: 'neuro-dist-urge-decision',
    trapName: 'Preparatory Urge / Bias vs. Settled Proximal Decision',
    subfield: 'Neuroscience of Agency & Free Will',
    severity: 'Lethal',
    confusedPair: 'Early Unconscious Motor Urge vs. Executive Commitment to Act',
    whySmartLearnersFallForIt:
      'Libet sometimes used "urge," "wish," and "intention to act" interchangeably when instructing participants to monitor W-time.',
    exactDistinction:
      'Alfred Mele demonstrates that an initial fluctuating urge or motor preparation (~ -550 ms) is distinct from a settled *proximal decision* to move immediately; one can experience an urge without yet deciding to execute it.',
    primarySourceDisproof: 'Alfred R. Mele, Effective Intentions: The Power of Conscious Will (2009).',
    quickDiagnosticTest: 'Ask whether Libet’s EEG measures an irrevocable decision or an evolving preparatory inclination prior to W-time.',
    argueToExposeIt: 'Separate preliminary motivational readiness from final executive decision-making.',
  },
  {
    id: 'neuro-dist-haynes-determinism',
    trapName: '60% Statistical Bias vs. 100% Deterministic Prediction',
    subfield: 'Neuroscience of Agency & Free Will',
    severity: 'Lethal',
    confusedPair: 'Weak Probabilistic Decoding (Soon & Haynes) vs. Causal Necessity',
    whySmartLearnersFallForIt:
      'Science journalism headlines announce "Your brain decides 7–10 seconds before you know it," erasing the accuracy score.',
    exactDistinction:
      'Soon, Brass, Heinze & Haynes (2008) achieved ~60% MVPA classification accuracy in BA10/precuneus (only 10% above 50% coin-flip chance), failing ~40% of trials and revealing weak unconscious bias in arbitrary choices rather than deterministic pre-decision.',
    primarySourceDisproof: 'Chun Siong Soon et al., Nature Neuroscience (2008); Adina Roskies (2010).',
    quickDiagnosticTest: 'Check the exact percentage: 60% predictive tilt != 100% inexorable neural command.',
    argueToExposeIt: 'Cite the 40% error rate directly whenever someone presents Haynes (2008) as fatalistic proof against free choice.',
  },
  {
    id: 'neuro-dist-arbitrary-deliberate',
    trapName: 'Arbitrary Picking RP vs. Deliberate Choosing Neural Dynamics',
    subfield: 'Neuroscience of Agency & Free Will',
    severity: 'Lethal',
    confusedPair: 'Spontaneous Arbitrary Wrist-Flicking vs. Reasoned Value Decisions',
    whySmartLearnersFallForIt:
      'Both involve pressing a left or right button inside an EEG laboratory while matching physical motor output.',
    exactDistinction:
      'Maoz et al. (2019) showed that robust pre-movement RPs precede arbitrary picking (confirming Schurger’s stochastic tie-breaking model) yet vanish or sharply attenuate before matched *deliberate* charity choices governed by values and reasons.',
    primarySourceDisproof: 'Uri Maoz, Gideon Yaffe, Christof Koch & Liad Mudrik, eLife (2019).',
    quickDiagnosticTest: 'Does the task give the subject meaningful reasons favoring A over B? If not, it tests tie-breaking drift, not deliberate agency.',
    argueToExposeIt: 'Refuse any generalization from meaningless coin-flip button pressing to reasoned moral choice.',
  },
  {
    id: 'neuro-dist-mechanism-determinism',
    trapName: 'Biological Mechanism vs. Universal Physical Determinism',
    subfield: 'Neuroscience of Agency & Free Will',
    severity: 'Subtle',
    confusedPair: 'Mechanistic Neurobiology vs. Metaphysical Determinism / Hard Incompatibilism',
    whySmartLearnersFallForIt:
      'Discovering neural pathways behind a choice feels intuitively like discovering "it was all physically locked in."',
    exactDistinction:
      'Adina Roskies points out that neuroscience describes stochastic, noisy biological mechanisms without ever establishing global physical determinism—and even if determinism held, compatibilist moral responsibility tracks reasons-responsiveness rather than uncaused soul magic.',
    primarySourceDisproof: 'Adina L. Roskies, "Neuroscientific Challenges to Free Will and Responsibility" (TiCS, 2006).',
    quickDiagnosticTest: 'Ask whether proving neural hardware runs choice A falsifies compatibilist reasons-responsiveness: NO.',
    argueToExposeIt: 'Expose the hidden libertarian premise smuggled into naive "brain activity refutes free will" arguments.',
  },
  {
    id: 'neuro-dist-split-caricature',
    trapName: 'Callosal Disconnection vs. Total Mind Isolation',
    subfield: 'Split-Brain, Comparator & Self-Models',
    severity: 'Classic',
    confusedPair: 'Cortical Lateralization vs. Complete Subcortical Severance',
    whySmartLearnersFallForIt:
      'Dramatic split-brain demos make the left and right hemispheres look like two wholly disconnected strangers fighting over one body.',
    exactDistinction:
      'Callosotomy severs cortical commissures (isolating lateralized visual/propositional reports) while leaving brainstem, thalamic, and subcortical limbic pathways intact—preserving emotional contagion, cross-cueing, and whole-body unity (highlighting Bayne’s switch model and Nagel’s non-integer puzzle).',
    primarySourceDisproof: 'Thomas Nagel (1971); Tim Bayne (2008, 2010); Yair Pinto et al. (2017).',
    quickDiagnosticTest: 'If a scary spider is shown solely to the right hemisphere, does the left hemisphere stay totally calm? NO—subcortical emotional arousal crosses.',
    argueToExposeIt: 'Distinguish cortical information division from complete subcortical separation.',
  },
  {
    id: 'neuro-dist-comparator-confab',
    trapName: 'Feeling of Agency vs. Judgment of Agency',
    subfield: 'Split-Brain, Comparator & Self-Models',
    severity: 'Subtle',
    confusedPair: 'Sensorimotor Comparator Signal vs. Conceptual Narrative Attribution',
    whySmartLearnersFallForIt:
      'Everyday fluent actions harmonize both layers seamlessly, masking their distinct neural origins.',
    exactDistinction:
      'Frith’s low-level efference-copy comparator generates non-conceptual *feeling of agency* (canceled in self-tickling, disrupted in passivity delusions), whereas higher-level retrospective interpretation generates conceptual *judgment of agency* (like Gazzaniga’s Interpreter).',
    primarySourceDisproof: 'Chris Frith (1992); Matthis Synofzik, Gottfried Vosgerau & Albert Newen (2008).',
    quickDiagnosticTest: 'Can someone have distorted low-level motor feedback yet intellectually recognize "that’s my hand," or vice versa? YES.',
    argueToExposeIt: 'Keep subpersonal motor-prediction comparators distinct from narrative self-attribution.',
  },
  {
    id: 'neuro-dist-greene-berker',
    trapName: 'fMRI Emotional Correlation vs. Normative Debunking',
    subfield: 'Moral Neuroscience, Psychiatry & Neurolaw',
    severity: 'Lethal',
    confusedPair: 'Empirical Processing Localization vs. Normative Moral Refutation',
    whySmartLearnersFallForIt:
      'Calling deontological judgment "amygdala gut-alarm" sounds like unmasking an irrational evolutionary prejudice.',
    exactDistinction:
      'Selim Berker shows that mapping *where* moral judgments run in cortex cannot establish *whether* they are morally justified unless paired with independent normative premises specifying which emotional or rational factors are morally irrelevant.',
    primarySourceDisproof: 'Selim Berker, "The Normative Insignificance of Neuroscience" (Philosophy & Public Affairs, 2009).',
    quickDiagnosticTest: 'Remove all anatomical brain region names from the argument—whatever valid moral force remains comes solely from psychology and normative ethics.',
    argueToExposeIt: 'Force moral debunkers to justify *why* cognitive control beats affective salience without assuming utilitarianism beforehand.',
  },
  {
    id: 'neuro-dist-mirror-myth',
    trapName: 'Motor Mirroring vs. Necessary Action Comprehension',
    subfield: 'Moral Neuroscience, Psychiatry & Neurolaw',
    severity: 'Classic',
    confusedPair: 'Premotor Mirror Resonance vs. Complete Basis of Semantics & Empathy',
    whySmartLearnersFallForIt:
      'Macaque F5 mirror neuron discoveries sparked sweeping popular claims equating motor resonance with all language, empathy, and autism.',
    exactDistinction:
      'Gregory Hickok accepts single-unit macaque mirror neurons yet proves via double dissociations (apraxia patients who cannot perform or imitate actions yet easily recognize them; congenital limb-absent individuals who understand actions) that motor simulation is neither necessary nor sufficient for understanding.',
    primarySourceDisproof: 'Gregory Hickok, The Myth of Mirror Neurons (2014).',
    quickDiagnosticTest: 'Ask: "If a patient with severe motor apraxia watches someone hammer a nail, do they lose comprehension of hammering?" Clinical data says NO.',
    argueToExposeIt: 'Separate empirical F5 visuomotor tuning from inflated "mirror neurons explain all human culture" mythology.',
  },
  {
    id: 'neuro-dist-psycholegal-error',
    trapName: 'Brain Causation vs. Legal Excuse (Fundamental Psycholegal Error)',
    subfield: 'Moral Neuroscience, Psychiatry & Neurolaw',
    severity: 'Lethal',
    confusedPair: 'Any Neural Etiology/Scan Difference vs. Functional Legal Incapacity',
    whySmartLearnersFallForIt:
      'Seeing a colorful PET/fMRI deficit in a defendant’s frontal lobe triggers a visceral intuition that "their broken brain forced them."',
    exactDistinction:
      'Stephen Morse warns that *all* actions have neural causes; therefore, neuroimaging contributes legally only when proving severe functional impairment of rational understanding or volitional control—never by showing causation per se.',
    primarySourceDisproof: 'Stephen J. Morse, "Brain Overclaim Syndrome and Criminal Responsibility" (2006).',
    quickDiagnosticTest: 'Ask whether the scan proves the defendant *could not* rationally grasp or conform to law, not merely that their brain functioned differently.',
    argueToExposeIt: 'Apply the brake-line test: working engine combustion explains forward motion, never why the driver couldn’t brake.',
  },
];
