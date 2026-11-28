import type {
  CoreConcept,
  LexiconEntry,
  SubfieldOverview,
} from '../../../types/philosophy';

export const addedPrimarySources: string[] = [
  'Donald O. Hebb, The Organization of Behavior: A Neuropsychological Theory (1949)',
  'Hans Helmut Kornhuber & Lüder Deecke, "Hirnpotentialänderungen bei Willkürbewegungen und passiven Bewegungen des Menschen" (Pflügers Archiv, 1965)',
  'Thomas Nagel, "Brain Bisection and the Unity of Consciousness" (Synthese, 1971)',
  'Tim V. P. Bliss & Terje Lømo, "Long-Lasting Potentiation of Synaptic Transmission in the Dentate Area of the Anaesthetized Rabbit" (Journal of Physiology, 1973)',
  'Paul M. Churchland, A Neurocomputational Perspective: The Nature of Mind and the Structure of Science (1989)',
  'Daniel C. Dennett, Consciousness Explained (1991)',
  'Antonio R. Damasio, Descartes\' Error: Emotion, Reason, and the Human Brain (1994)',
  'John Bickle, Psychoneural Reduction: The New Wave (1998)',
  'Patrick Haggard & Martin Eimer, "On the Relation Between Brain Potentials and the Awareness of Voluntary Movements" (Experimental Brain Research, 1999)',
  'Karim Nader, Glenn E. Schafe & Joseph E. LeDoux, "Fear Memories Require Protein Synthesis in the Amygdala for Reconsolidation After Retrieval" (Nature, 2000)',
  'Eric R. Kandel, "The Molecular Biology of Memory Storage: A Dialogue Between Genes and Synapses" (Science, 2001)',
  'Joshua D. Greene et al., "An fMRI Investigation of Emotional Engagement in Moral Judgment" (Science, 2001)',
  'Joseph E. LeDoux, Synaptic Self: How Our Brains Become Who We Are (2002)',
  'Thomas Metzinger, Being No One: The Self-Model Theory of Subjectivity (2003)',
  'Russell A. Poldrack, "Can Cognitive Processes Be Inferred from Neuroimaging Data?" (Trends in Cognitive Sciences, 2006)',
  'Stephen J. Morse, "Brain Overclaim Syndrome and Criminal Responsibility: A Diagnostic Note" (Ohio State Journal of Criminal Law, 2006)',
  'Daniel C. Dennett, "Philosophy as Naive Anthropology" in Neuroscience and Philosophy: Brain, Mind, and Language (2007)',
  'Chun Siong Soon, Marcel Brass, Hans-Jochen Heinze & John-Dylan Haynes, "Unconscious Determinants of Free Decisions in the Human Brain" (Nature Neuroscience, 2008)',
  'Nikos K. Logothetis, "What We Can Do and What We Cannot Do with fMRI" (Nature, 2008)',
  'Selim Berker, "The Normative Insignificance of Neuroscience" (Philosophy & Public Affairs, 2009)',
  'Paul C. Fletcher & Chris D. Frith, "Perceiving Is Believing: A Bayesian Approach to Explaining the Positive Symptoms of Schizophrenia" (Nature Reviews Neuroscience, 2009)',
  'Michael L. Anderson, "Neural Reuse: A Fundamental Organizational Principle of the Brain" (Behavioral and Brain Sciences, 2010)',
  'Adina L. Roskies, "How Does Neuroscience Affect Our Conception of Volition?" (Annual Review of Neuroscience, 2010)',
  'Tim Bayne, The Unity of Consciousness (2010)',
  'Gregory Hickok, The Myth of Mirror Neurons: The Real Neuroscience of Communication and Cognition (2014)',
  'Uri Maoz, Gideon Yaffe, Christof Koch & Liad Mudrik, "Neural Precursors of Decisions That Matter—An ERP Study of Deliberate and Arbitrary Choice" (eLife, 2019)',
];

export const subfields: SubfieldOverview[] = [
  {
    id: 'eliminativism-folk-psychology',
    name: 'Eliminative Materialism & Folk Psychology',
    summary:
      'Debates over whether commonsense belief-desire psychology is a stagnant empirical theory awaiting neurocomputational replacement, an indispensable predictive abstraction of real behavioral patterns, or a person-level linguistic practice immune to brain-level elimination.',
    coreTension:
      'Between Paul Churchland’s vector-coding replacement program, Dennett’s intentional-stance realism, and Bennett & Hacker’s Wittgensteinian insistence that psychological concepts govern whole persons rather than subpersonal neural tissue.',
    whyOftenOverlooked:
      'Students routinely lump eliminative materialism together with mind-brain identity theory or mistake Dennett’s subpersonal functionalism for uncritical homunculus positing.',
  },
  {
    id: 'reduction-mechanistic-explanation',
    name: 'Intertheoretic Reduction & Mechanistic Explanation',
    summary:
      'Competing accounts of how levels of neurobiological explanation relate—from Nagelian deductive bridge laws and Fodor’s multiple-realizability objection to Kim’s local reduction, Bickle’s ruthless molecular interventionism, and Craver’s multilevel mosaic unity.',
    coreTension:
      'Whether molecular interventions (e.g., CREB manipulations in LTP) suffice to explain behavior directly or depend irreducibly on systems-level circuit organization and mutual manipulability across scales.',
    whyOftenOverlooked:
      'Introductory courses frequently jump straight from Nagel to Fodor without tracing how New Wave reductionism and Craver & Bechtel’s mechanistic constitution rewired philosophy of neuroscience.',
  },
  {
    id: 'neural-coding-neuroimaging',
    name: 'Neural Coding, Representation & Neuroimaging',
    summary:
      'Methodological and representational foundations of neuroscience: what BOLD fMRI signals actually measure, Bayesian limits on reverse inference, multivoxel pattern decoding, rate versus temporal spike codes, and Anderson’s neural reuse.',
    coreTension:
      'Separating legitimate forward functional mapping and multivariate decoding from phrenological blobology, reverse-inference leaps, and naive single-region localization.',
    whyOftenOverlooked:
      'Popular science treats colorful fMRI brain maps as direct photographs of mental states, masking Logothetis’s LFP-input caveats and Poldrack’s selectivity math.',
  },
  {
    id: 'neuroplasticity-memory-identity',
    name: 'Neuroplasticity, Memory & Identity',
    summary:
      'How activity-dependent synaptic remodeling, NMDA/CREB memory consolidation, Nader’s retrieval-induced reconsolidation, Tonegawa’s optogenetic engrams, and behavioral epigenetics ground personal continuity and open-ended self-transformation.',
    coreTension:
      'Reconciling stable autobiographical identity with dynamic memory lability upon recall and distinguishing developmental/creative neural plasticity from passive ideological flexibility.',
    whyOftenOverlooked:
      'Memory is commonly pictured as static archival storage rather than constructive reconsolidation, while epigenetics is frequently confused with nucleotide mutation.',
  },
  {
    id: 'neuroscience-agency-free-will',
    name: 'Neuroscience of Agency & Free Will',
    summary:
      'Empirical and conceptual scrutiny of pre-movement neural signals—from Kornhuber & Deecke’s Bereitschaftspotential and Libet’s W-time to Haggard & Eimer’s LRP, Soon & Haynes’s fMRI decoding, Schurger’s stochastic accumulator, and Maoz et al.’s deliberate-choice studies.',
    coreTension:
      'Whether neural precursors preceding conscious awareness unmask conscious will as an epiphenomenal illusion or merely track stochastic drift and non-deliberative preparation in arbitrary tasks.',
    whyOftenOverlooked:
      'Media headlines generalize 60%-accurate arbitrary button-press studies to all moral agency, ignoring Mele’s urge-vs-decision distinction, Roskies’s determinism critique, and Maoz’s deliberate-choice null RP.',
  },
  {
    id: 'split-brain-comparator-self',
    name: 'Split-Brain, Comparator & Self-Models',
    summary:
      'Clinical and theoretical probes of unified selfhood: callosotomy lateralization and Gazzaniga’s left-hemisphere interpreter, Nagel’s challenge to mental counting, Bayne’s switch model, Frith’s action-monitoring comparator, and Metzinger’s Phenomenal Self-Model.',
    coreTension:
      'Whether severing the corpus callosum splits one mind into two subjects, induces rapid alternating unity, or exposes the constructed, transparent representational nature of everyday selfhood.',
    whyOftenOverlooked:
      'Split-brain cases are often taught as simple "two people in one skull" caricatures, neglecting intact subcortical affective integration and Bayne’s unified-switch alternative.',
  },
  {
    id: 'moral-neuroscience-psychiatry-neurolaw',
    name: 'Moral Neuroscience, Psychiatry & Neurolaw',
    summary:
      'Normative and clinical applications of brain science: Damasio’s somatic markers, Greene and Berker on fMRI moral debunking, Hickok’s critique of mirror-neuron overreach, predictive-coding computational psychiatry, and Morse’s critique of courtroom Brain Overclaim Syndrome.',
    coreTension:
      'Deriving legitimate diagnostic, clinical, and legal insight from neural mechanisms without committing naturalistic fallacies or assuming that physical causation automatically excuses behavior.',
    whyOftenOverlooked:
      'Both neuro-evangelists and courtroom skeptics frequently mistake causal explanation for normative refutation or legal exculpation.',
  },
];

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Folk Psychology',
    tradition: 'Neurophilosophy / Philosophy of Mind',
    meaning:
      'The commonsense explanatory and predictive network of everyday mental concepts—chiefly propositional attitudes such as beliefs, desires, intentions, hopes, and fears.',
    source: 'Paul M. Churchland, "Eliminative Materialism and the Propositional Attitudes" (1981)',
    contrastTerm: 'Neurocomputational State-Space Semantics',
    teachingCue:
      'Ask students whether attributing beliefs is a fallible empirical theory like phlogiston chemistry or an indispensable behavioral pattern.',
  },
  {
    term: 'State-Space Semantics',
    tradition: 'Neurocomputational Philosophy',
    meaning:
      'An account of mental representation in which concepts and perceptions correspond to activation vectors, prototypes, and trajectories in high-dimensional neuronal state spaces rather than discrete sentence-like symbols.',
    source: 'Paul M. Churchland, A Neurocomputational Perspective (1989)',
    contrastTerm: 'Language of Thought (Mentalese)',
    teachingCue:
      'Compare a 3D RGB color space or face-similarity manifold with looking up stored English propositions in a mental filing cabinet.',
  },
  {
    term: 'New Wave Reductionism',
    tradition: 'Philosophy of Neuroscience',
    meaning:
      'A post-Nagelian model of intertheoretic reduction in which the lower-level theory constructs an equipotent analog image $T_R^*$ of the higher-level theory $T_R$, permitting graded outcomes from smooth retention to replacement.',
    source: 'Clifford Hooker (1981); John Bickle, Psychoneural Reduction (1998)',
    contrastTerm: 'Nagelian Deductive Reduction',
    teachingCue:
      'Show how Newton’s laws survive inside Einstein’s physics only as a limiting-case analog image rather than exact unrevised deduction.',
  },
  {
    term: 'Ruthless Reductionism',
    tradition: 'Molecular Neurobiology & Philosophy of Science',
    meaning:
      'Bickle’s metascientific thesis that core neurobiology bypasses intermediate cognitive levels by directly intervening at cellular-molecular pathways (e.g., CREB, NMDA) and tracking whole-organism behavioral assays.',
    source: 'John Bickle, Philosophy and Neuroscience (2003)',
    contrastTerm: 'Mechanistic Mosaic Unity',
    teachingCue:
      'Highlight the two-step slogan "intervene cellularly/molecularly, track behaviorally" and then ask what systems neuroscience adds in between.',
  },
  {
    term: 'Heuristic Identity Theory',
    tradition: 'Mechanistic Philosophy of Neuroscience',
    meaning:
      'The methodological view that tentative cross-level mind-brain identity claims function as productive empirical hypotheses guiding mutual refinement across psychology and neuroscience rather than final metaphysical axioms.',
    source: 'William Bechtel & Robert McCauley (1999)',
    contrastTerm: 'A Priori Metaphysical Type-Identity',
    teachingCue:
      'Frame identities as discovery bridges ("if pain = X, what happens when we perturb X?") rather than premature philosophical decrees.',
  },
  {
    term: 'Reverse Inference',
    tradition: 'Cognitive Neuroimaging Methodology',
    meaning:
      'Inferring the presence of a specific cognitive state $M$ solely from observed activation in brain region $R$, which fails deductively whenever $R$ exhibits low selectivity across multiple distinct tasks.',
    source: 'Russell A. Poldrack, Trends in Cognitive Sciences (2006)',
    contrastTerm: 'Forward Functional Mapping',
    teachingCue:
      'Use Bayes’ theorem: knowing fear activates the amygdala does not tell you amygdala activation means fear if reward and surprise activate it too.',
  },
  {
    term: 'BOLD Signal (Hemodynamic Response)',
    tradition: 'Functional Neuroimaging Physiology',
    meaning:
      'Blood-Oxygen-Level-Dependent fMRI contrast tracking local changes in deoxyhemoglobin ratio driven mainly by synaptic inputs and local field potentials (LFPs) over a ~4–6 second hemodynamic lag.',
    source: 'Nikos K. Logothetis, Nature (2008)',
    contrastTerm: 'Single-Unit Spike Electrophysiology',
    teachingCue:
      'Clarify that BOLD tracks metabolic vascular coupling to local input/processing rather than directly reading individual neuronal action potentials.',
  },
  {
    term: 'Neural Reuse',
    tradition: 'Network & Evolutionary Neuroscience',
    meaning:
      'The organizational principle whereby evolutionarily older local neural circuits are continuously re-deployed and recombined into diverse functional coalitions for newer cognitive abilities such as language and mathematics.',
    source: 'Michael L. Anderson, Behavioral and Brain Sciences (2010)',
    contrastTerm: 'Massive Domain-Specific Modularity',
    teachingCue:
      'Point out that Broca’s area supports both speech syntax and manual tool sequencing—evidence of multi-use circuit recycling.',
  },
  {
    term: 'Memory Reconsolidation',
    tradition: 'Neurobiology of Learning & Memory',
    meaning:
      'The phenomenon in which retrieving a previously consolidated long-term memory returns its trace to a temporarily labile, protein-synthesis-dependent state requiring restabilization—allowing modification or disruption.',
    source: 'Karim Nader, Glenn Schafe & Joseph LeDoux, Nature (2000)',
    contrastTerm: 'Static Archival Trace Storage',
    teachingCue:
      'Compare recalling a memory to opening a saved document in an editor: each retrieval risks rewriting or corrupting the file before re-saving.',
  },
  {
    term: 'Engram (Physical Memory Trace)',
    tradition: 'Systems & Molecular Memory Research',
    meaning:
      'An enduring ensemble of learning-activated neurons whose physical and synaptic modifications store a specific experience and whose subsequent reactivation drives memory expression.',
    source: 'Richard Semon (1904); Susumu Tonegawa et al. (2012, 2015)',
    contrastTerm: 'Non-Local Equipotentiality',
    teachingCue:
      'Explain how optogenetics turned Semon’s century-old theoretical "engram" into selectively tagged and laser-reactivable dentate gyrus cells.',
  },
  {
    term: 'W-Time (Conscious Will Awareness)',
    tradition: 'Volition & Action Timing Paradigms',
    meaning:
      'In Libet’s rotating-clock protocol, the subjective clock-position timestamp at which a participant reports first becoming aware of an urge, wish, or intention to flex.',
    source: 'Benjamin Libet et al., Brain (1983)',
    contrastTerm: 'M-Time (Movement Onset Awareness)',
    teachingCue:
      'Keep W-time (~ -200 ms), M-time (~ -86 ms), and Type II RP onset (~ -550 ms) sharply separated on a single pre-EMG timeline.',
  },
  {
    term: 'Lateralized Readiness Potential (LRP)',
    tradition: 'Motor Electrophysiology',
    meaning:
      'An asymmetric EEG voltage difference between left and right primary motor cortices (C3 vs. C4) indexing effector-specific motor preparation for the left versus right hand.',
    source: 'Patrick Haggard & Martin Eimer, Experimental Brain Research (1999)',
    contrastTerm: 'Symmetric Readiness Potential',
    teachingCue:
      'Explain why general RP only marks *when* you get ready, while LRP reveals *which* hand is being prepared.',
  },
  {
    term: 'Efference Copy (Corollary Discharge)',
    tradition: 'Sensorimotor Control & Neuropsychiatry',
    meaning:
      'An internal duplicate of an outgoing motor command sent to sensory forward models so the nervous system predicts self-generated sensory consequences and distinguishes self-action from external events.',
    source: 'Erich von Holst & Horst Mittelstaedt (1950); Chris Frith (1992)',
    contrastTerm: 'Exafferent Sensory Feedback',
    teachingCue:
      'Ask why you cannot tickle yourself: your cerebellar comparator cancels predicted reafferent sensation using the efference copy.',
  },
  {
    term: 'Callosotomy (Split-Brain Syndrome)',
    tradition: 'Clinical Neuropsychology',
    meaning:
      'Surgical resection of the corpus callosum (performed to arrest intractable epilepsy) that disconnects interhemispheric cortical communication while leaving subcortical pathways intact.',
    source: 'Roger Sperry (1968); Michael Gazzaniga (1985)',
    contrastTerm: 'Hemispheric Integration Continuity',
    teachingCue:
      'Emphasize that divided visual fields reveal lateralized access without obliterating subcortical emotional unity.',
  },
  {
    term: 'Left-Hemisphere Interpreter',
    tradition: 'Cognitive Neuropsychology',
    meaning:
      'Gazzaniga’s postulated left-hemisphere narrative module that rapidly invents coherent, plausible post-hoc explanations for actions or emotions actually triggered by right-hemisphere or subcortical processes.',
    source: 'Michael Gazzaniga, The Social Brain (1985); Who’s in Charge? (2011)',
    contrastTerm: 'Direct Introspective Transparency',
    teachingCue:
      'Tell the snow-shovel / chicken-claw anecdote: the patient’s left hemisphere effortlessly fabricates a neat story for why the left hand pointed at a shovel.',
  },
  {
    term: 'Phenomenal Self-Model (PSM)',
    tradition: 'Self-Model Theory of Subjectivity',
    meaning:
      'An ongoing subpersonal neural representation of the organism’s body, agency, and epistemic perspective that appears experientially as an immediate "self" because its representational vehicle is phenomenally transparent.',
    source: 'Thomas Metzinger, Being No One (2003)',
    contrastTerm: 'Substantial Cartesian Ego',
    teachingCue:
      'Compare phenomenal transparency to looking through clean glass: you see the scene (self-content) without seeing the pane (neural modeling process).',
  },
  {
    term: 'Somatic Marker',
    tradition: 'Affective Neuroscience of Decision',
    meaning:
      'An emotionally valenced visceral or brain-represented bodily signal associated with anticipated outcomes that biases and prunes practical decision trees under complexity and uncertainty.',
    source: 'Antonio Damasio, Descartes\' Error (1994)',
    contrastTerm: 'Disembodied Cost-Benefit Calculation',
    teachingCue:
      'Use Damasio’s vmPFC patients on the Iowa Gambling Task: intact arithmetic IQ cannot rescue real-world choice without gut warning signals.',
  },
  {
    term: 'Aberrant Salience',
    tradition: 'Computational Psychiatry',
    meaning:
      'The assignment of heightened dopaminergic precision and motivational significance to neutral sensory prediction errors, prompting patients to construct delusional explanations for ordinary coincidences.',
    source: 'Shitij Kapur (2003); Paul Fletcher & Chris Frith (2009)',
    contrastTerm: 'Precision-Balanced Predictive Inference',
    teachingCue:
      'Explain how turning up the volume knob on random sensory static makes trivial background events feel portentous and urgent.',
  },
  {
    term: 'Brain Overclaim Syndrome',
    tradition: 'Neurolaw & Criminal Responsibility',
    meaning:
      'Stephen Morse’s diagnostic label for exaggerating the legal relevance of neuroimaging by assuming that displaying *any* neural correlate or abnormality automatically negates criminal responsibility.',
    source: 'Stephen J. Morse, Ohio State Journal of Criminal Law (2006)',
    contrastTerm: 'Reasons-Responsive Mens Rea Assessment',
    teachingCue:
      'Remind audiences that legal excuses depend on impaired behavioral rationality or control, not merely showing that the brain caused the act.',
  },
  {
    term: 'Subpersonal Intentionality',
    tradition: 'Functionalism & Philosophy of Neuroscience',
    meaning:
      'Dennett’s attenuated attribution of information-processing goals or representational roles to neural subsystems (e.g., edge detectors) as a heuristic step toward non-intentional physical explanation.',
    source: 'Daniel C. Dennett, Neuroscience and Philosophy (2007)',
    contrastTerm: 'Person-Level Psychological Attribution',
    teachingCue:
      'Distinguish an unanalyzed "little judge inside the skull" from an attenuated subpersonal module simpler than the whole agent.',
  },
];

export const addedConcepts: CoreConcept[] = [
  // SUBFIELD 1: Eliminative Materialism & Folk Psychology (6)
  {
    id: 'neuro-folk-psychology-theory',
    name: 'Folk Psychology as an Empirical Theory',
    tier: 'Basic',
    subfield: 'Eliminative Materialism & Folk Psychology',
    definition:
      'The "theory-theory" framing adopted by Paul Churchland treating everyday attributions of beliefs, desires, intentions, and pains as law-like generalizations of an empirical proto-theory rather than incorrigible conceptual truths.',
    intuitiveAnalogy:
      'Folk psychology is like pre-scientific folk meteorology ("the wind wants to blow south"): handy for daily weather talk, yet empirically testable and replaceable if deeper physics reveals no underlying literal referents.',
    mechanism:
      'People predict and explain peers via implicit generalizations (e.g., "if X desires P and believes Q brings about P, ceteris paribus X tries Q"); treating this network as an empirical theory exposes it to falsification on explanatory scope, internal coherence, and reducibility.',
    nuanceAndEdgeCases:
      'Simulation theorists (Goldman, Gordon) counter that folk prediction runs off-line mental simulation rather than an explicit deductive theory, while non-theory Wittgensteinian thinkers (Bennett & Hacker) deny everyday psychological discourse is an empirical hypothesis at all.',
    argueAndTeachPlaybook:
      'Show first why Churchland calls folk psychology a theory (it predicts behavior via ceteris paribus laws), then ask whether it resembles a *reducible* theory like thermodynamics or an *eliminated* theory like phlogiston.',
    linkedConceptIds: ['neuro-eliminativism', 'neuro-coevolution', 'neuro-real-patterns'],
    linkedSuiteIds: ['philosophy-of-mind', 'cognitive-science', 'philosophy-of-science'],
    primarySource: 'Paul M. Churchland, "Eliminative Materialism and the Propositional Attitudes" (Journal of Philosophy, 1981)',
    recallAnchor: 'Theory-theory turns "belief" from sacred introspective datum into testable empirical posit.',
  },
  {
    id: 'neuro-state-space-semantics',
    name: 'Vector-Coding & State-Space Neurosemantics',
    tier: 'Intermediate',
    subfield: 'Eliminative Materialism & Folk Psychology',
    definition:
      'Paul Churchland’s positive neurocomputational successor to propositional attitudes, modeling cognition as transformations across high-dimensional neuronal activation vector spaces sculpted by synaptic weights.',
    intuitiveAnalogy:
      'Instead of writing "this looks somewhat like Aunt Mae" on a mental blackboard, the visual cortex places an activation dot near the Aunt-Mae prototype valley inside a multidimensional face-landscape.',
    mechanism:
      'Sensory transduction drives parallel firing rates across an array of input neurons, multiplying through learned synaptic weight matrices to land at coordinates in hidden-layer vector space where semantic similarity equals geometric proximity.',
    nuanceAndEdgeCases:
      'Critics (Fodor & Pylyshyn 1988) object that unstructured vector spaces struggle with systematicity and recursive syntactic compositionality unless augmented by structured binding mechanisms such as Smolensky’s tensor products.',
    argueAndTeachPlaybook:
      'Walk learners through Churchland’s 3-cone color space (red-green, blue-yellow, black-white) or face recognition networks to prove biological brains generalize smoothly without internal English sentences.',
    linkedConceptIds: ['neuro-eliminativism', 'neuro-folk-psychology-theory', 'neuro-rate-temporal-coding'],
    linkedSuiteIds: ['cognitive-science', 'philosophy-of-ai', 'philosophy-of-mind'],
    primarySource: 'Paul M. Churchland, A Neurocomputational Perspective (1989)',
    recallAnchor: 'Synaptic matrices sculpt prototype valleys in vector space—no Mentalese sentences required.',
  },
  {
    id: 'neuro-cognitive-suicide-reply',
    name: 'The Cognitive Suicide Objection & Question-Begging Reply',
    tier: 'Advanced',
    subfield: 'Eliminative Materialism & Folk Psychology',
    definition:
      'The dialectic between Lynne Rudder Baker’s charge that asserting eliminative materialism is pragmatically self-refuting ("cognitive suicide") and Churchland’s rejoinder that assuming assertion requires folk "belief" begs the question.',
    intuitiveAnalogy:
      'Accusing an eliminativist of needing "beliefs" to deny beliefs is like a medieval vitalist insisting that an anti-vitalist cannot utter a word without exercising "animal spirits."',
    mechanism:
      'Baker (1987) argues that arguing, meaning, and claiming truth presuppose intentional beliefs; Churchland counters that semantic/cognitive commitment need only be realized by neurocomputational successor states, not folk-psychological propositional attitudes.',
    nuanceAndEdgeCases:
      'Paul Boghossian (1990) sharpened the dilemma by targeting truth-conditional semantics itself: if intentional content vanishes completely, the eliminativist must supply a non-truth-conditional or successor norm of scientific adequacy (such as empirical vector-map accuracy).',
    argueAndTeachPlaybook:
      'Present Baker’s argument clearly first so students feel its logical bite, then drop Churchland’s vital-spirit analogy to illustrate why presupposing the very ontology under trial is circular.',
    linkedConceptIds: ['neuro-eliminativism', 'neuro-folk-psychology-theory', 'neuro-state-space-semantics'],
    linkedSuiteIds: ['epistemology', 'philosophy-of-mind', 'logic'],
    primarySource: 'Lynne Rudder Baker, Saving Belief (1987); Paul M. Churchland, "Evaluating Our Self Conception" (1993)',
    recallAnchor: 'Don’t demand "belief" to refute beliefs—compare the vital-spirit circularity trap.',
  },
  {
    id: 'neuro-real-patterns',
    name: 'Dennett’s Intentional Stance & Real Patterns',
    tier: 'Intermediate',
    subfield: 'Eliminative Materialism & Folk Psychology',
    definition:
      'Daniel Dennett’s middle path between literal Mentalese realism and eliminativism: attributing beliefs and desires via the Intentional Stance captures objective, information-compressing behavioral regularities ("real patterns").',
    intuitiveAnalogy:
      'Like viewing a pixelated Conway’s Game of Life screen: counting individual pixels is physically complete yet misses the macroscopic "glider" moving diagonally—a real pattern lost if you eliminate high-level descriptions.',
    mechanism:
      'Using algorithmic information compression as an ontological criterion, a pattern is real whenever a macroscopic intentional description enables far shorter, reliable behavioral predictions than brute physical micro-tracking despite occasional noise.',
    nuanceAndEdgeCases:
      'Critics (Fodor, Kim) worry Dennett’s mild realism slides into instrumentalism when two incompatible intentional interpretations appear equally predictive, whereas Dennett maintains observer-relative predictability still tracks genuine structure.',
    argueAndTeachPlaybook:
      'Contrast Dennett with both Fodor (folk concepts map onto internal Mentalese tokens) and Churchland (folk concepts refer to nothing real): for Dennett, beliefs are whole-system behavioral patterns, not discrete cortical boxes.',
    linkedConceptIds: ['neuro-eliminativism', 'neuro-folk-psychology-theory', 'neuro-subpersonal-intentionality'],
    linkedSuiteIds: ['philosophy-of-mind', 'cognitive-science', 'philosophy-of-science'],
    primarySource: 'Daniel C. Dennett, "Real Patterns" (Journal of Philosophy, 1991); The Intentional Stance (1987)',
    recallAnchor: 'Beliefs aren’t skull-bound sentences; they are compression-worthy behavioral patterns.',
  },
  {
    id: 'neuro-subpersonal-intentionality',
    name: 'Subpersonal Intentionality vs. Mereological Grammar',
    tier: 'Advanced',
    subfield: 'Eliminative Materialism & Folk Psychology',
    definition:
      'The methodological debate between Bennett & Hacker’s Wittgensteinian ban on attributing psychological predicates to brain parts and Dennett’s defense of attenuated subpersonal functional shorthand.',
    intuitiveAnalogy:
      'Saying "the thermostat decides to turn on the furnace" is harmless engineering shorthand unless you actually look inside the box for a tiny shivering homeowner.',
    mechanism:
      'Bennett & Hacker (2003) diagnose the mereological fallacy as a conceptual category error confusing empirical brain enabling conditions with person-level behavioral criteria; Dennett (2007) replies via homuncular functionalism that subpersonal "recognizing" or "signaling" discharges smoothly into dumb mechanics.',
    nuanceAndEdgeCases:
      'Even sympathetic mechanists warn that sloppy person-level metaphors ("the fusiform gyrus reads faces") can smuggle unexamined Cartesian-theater assumptions when neuroscientists forget to decompose the subpersonal function.',
    argueAndTeachPlaybook:
      'Use a two-column board check: whenever a paper says "region X predicts/decides Y," demand an algorithmic translation into signaling inputs, weights, and thresholds to verify the homunculus actually discharges.',
    linkedConceptIds: ['neuro-real-patterns', 'neuro-retrospective-w-time', 'neuro-coevolution'],
    linkedSuiteIds: ['philosophy-of-mind', 'consciousness-studies', 'cognitive-science'],
    primarySource: 'M. R. Bennett & P. M. S. Hacker, Philosophical Foundations of Neuroscience (2003); Daniel C. Dennett (2007)',
    recallAnchor: 'Attenuated homunculi are legal only if they shrink into non-intelligent circuitry.',
  },
  {
    id: 'neuro-predictive-belief-bridge',
    name: 'Predictive Coding & Graded Credence Rehabilitation',
    tier: 'Expert',
    subfield: 'Eliminative Materialism & Folk Psychology',
    definition:
      'The contemporary synthesis arguing that hierarchical Bayesian predictive processing replaces discrete folk-psychological sentences with continuous cortical probability densities while functionally reconstructing belief-like priors.',
    intuitiveAnalogy:
      'Predictive processing acts like a continuous weather-forecasting grid rather than a book of proverbs—yet its top-down probability maps still play the functional role of graded expectations ("credences").',
    mechanism:
      'Higher cortical layers transmit top-down empirical priors via deep pyramidal projections to suppress expected sensory input, while superficial layers propagate precision-weighted prediction errors upward to update generative parameters.',
    nuanceAndEdgeCases:
      'Radical enactivists (Hutto & Myin) deny predictive loops carry representational content, whereas Hohwy and Clark debate whether hierarchical Bayesian priors vindicate folk belief-desire psychology or supersede binary beliefs with continuous precision-weighted expectations.',
    argueAndTeachPlaybook:
      'Show how predictive coding gives Churchland his continuous vector/statistical dynamics while giving folk-realism defenders a clear neural home for graded credence and surprise.',
    linkedConceptIds: ['neuro-state-space-semantics', 'neuro-aberrant-salience-psychiatry', 'neuro-teleosemantics-neural-content'],
    linkedSuiteIds: ['cognitive-science', 'epistemology', 'philosophy-of-mind'],
    primarySource: 'Jakob Hohwy, The Predictive Mind (2013); Andy Clark, Surfing Uncertainty (2016)',
    recallAnchor: 'Generative priors kill discrete Mentalese sentences yet resurrect graded expectation.',
  },

  // SUBFIELD 2: Intertheoretic Reduction & Mechanistic Explanation (6)
  {
    id: 'neuro-nagel-bridge-laws',
    name: 'Nagelian Reduction & Connectability Conditions',
    tier: 'Basic',
    subfield: 'Intertheoretic Reduction & Mechanistic Explanation',
    definition:
      'Ernest Nagel’s logical-empiricist model defining reduction as the logical deduction of a reduced theory’s laws from a more basic theory aided by empirical bridge principles.',
    intuitiveAnalogy:
      'Reduction is like translating an entire French cookbook into English chemistry: once every culinary term has a chemical dictionary entry (bridge law), every recipe law follows logically from physics.',
    mechanism:
      'Where vocabularies differ (inhomogeneous reduction), Nagel requires a Condition of Connectability (biconditional bridge laws linking terms like "temperature" to "mean kinetic energy") and a Condition of Derivability (deducing higher-level generalizations from fundamental laws plus boundary conditions).',
    nuanceAndEdgeCases:
      'Even Nagel acknowledged real scientific reductions often involve *approximations* rather than exact logical entailment—an opening Hooker and Bickle later formalized as New Wave Reductionism.',
    argueAndTeachPlaybook:
      'Draw two boxes ($T_N$ below, $T_P$ above) connected by horizontal dashed bridge equations so students instantly see why blocking those horizontal links breaks classical deduction.',
    linkedConceptIds: ['neuro-multiple-realizability-fodor', 'neuro-ruthless-reduction', 'neuro-local-reduction-kim'],
    linkedSuiteIds: ['philosophy-of-science', 'philosophy-of-mind', 'logic'],
    primarySource: 'Ernest Nagel, The Structure of Science (1961)',
    recallAnchor: 'Connectability (bridge laws) + Derivability (deduction) = Classical Nagelian Reduction.',
  },
  {
    id: 'neuro-multiple-realizability-fodor',
    name: 'Multiple Realizability & Special-Science Autonomy',
    tier: 'Intermediate',
    subfield: 'Intertheoretic Reduction & Mechanistic Explanation',
    definition:
      'Jerry Fodor’s argument that because a single psychological or economic kind can be physically realized by wildly heterogeneous substrates, its physical disjunction fails to form a unified natural kind in basic science.',
    intuitiveAnalogy:
      'A "mousetrap" or "monetary exchange" can be built from wood and springs, plastic lasers, gold coins, or crypto hashes—no unified law of metallurgy or physics explains all mousetraps or all inflation.',
    mechanism:
      'Token physicalism holds that every mental event is identical to *some* physical event, yet type-level bridge laws fail because the disjunction $P_1 \lor P_2 \lor \dots \lor P_n$ of neural, octopus, or silicon realizers lacks causal homogeneity in neurophysics.',
    nuanceAndEdgeCases:
      'Bechtel & Mundale (1999) and Shapiro (2000) counter that real comparative neuroscience exploits conserved evolutionary homologies across mammals rather than arbitrary alien realizations, weakening empirically unmotivated multiple-realizability claims.',
    argueAndTeachPlaybook:
      'Use Fodor’s 1974 diagram showing one psychological law ($S_1 \to S_2$) mapping down to an open-ended messy disjunction of $P_1 \dots P_n$ to distinguish token physicalism from type reduction.',
    linkedConceptIds: ['neuro-nagel-bridge-laws', 'neuro-local-reduction-kim', 'neuro-mechanisms'],
    linkedSuiteIds: ['philosophy-of-mind', 'philosophy-of-science', 'cognitive-science'],
    primarySource: 'Jerry Fodor, "Special Sciences (Or: The Disunity of Science as a Working Hypothesis)" (Synthese, 1974)',
    recallAnchor: 'Token physicalism survives; disjunctive physical realizers break type-level bridge laws.',
  },
  {
    id: 'neuro-local-reduction-kim',
    name: 'Kim’s Species-Specific Local Reduction',
    tier: 'Advanced',
    subfield: 'Intertheoretic Reduction & Mechanistic Explanation',
    definition:
      'Jaegwon Kim’s response to multiple realizability proposing that multiply realized mental properties split into structure-specific or species-specific natural kinds, each locally reducible to its own physical mechanism.',
    intuitiveAnalogy:
      'If human jade turns out to be nephrite and alien jade turns out to be jadeite, geologists don’t declare an autonomous "science of jade"—they split the study into nephrite chemistry and jadeite chemistry.',
    mechanism:
      'By Kim’s Causal Inheritance Principle, a mental property’s causal powers reside in its physical realizer on each occasion; therefore, functionally characterized kinds like "pain" fracture into causally homogeneous local kinds ("human pain," "octopus pain") that reduce locally.',
    nuanceAndEdgeCases:
      'Functionalists reply that higher-level kinds retain genuine explanatory unification over common counterfactual patterns (e.g., pain-avoidance behavior) even when underlying nociceptive chemistry differs across phyla.',
    argueAndTeachPlaybook:
      'Pair Kim’s causal exclusion worry with local reduction: ask students whether "memorizing a maze" means the same causal mechanism in a fruit fly, a rat, and a transformer neural net.',
    linkedConceptIds: ['neuro-multiple-realizability-fodor', 'neuro-nagel-bridge-laws', 'neuro-top-down-constitution'],
    linkedSuiteIds: ['philosophy-of-mind', 'metaphysics', 'philosophy-of-science'],
    primarySource: 'Jaegwon Kim, "Multiple Realization and the Metaphysics of Reduction" (Philosophy and Phenomenological Research, 1992)',
    recallAnchor: 'Heterogeneous realizers split one global kind into multiple locally reducible kinds.',
  },
  {
    id: 'neuro-decomposition-localization',
    name: 'Bechtel & Richardson’s Decomposition & Localization',
    tier: 'Intermediate',
    subfield: 'Intertheoretic Reduction & Mechanistic Explanation',
    definition:
      'Two foundational heuristic strategies of mechanistic discovery in neuroscience: partitioning a cognitive capacity into component sub-tasks (decomposition) and mapping them onto distinct brain parts (localization).',
    intuitiveAnalogy:
      'Like reverse-engineering a radio by listing its stages (antenna tuning, amplification, speaker output) and then tracing which circuit board components perform each sub-task—revising both lists whenever feedback loops break naive wiring diagrams.',
    mechanism:
      'Researchers start assuming simple aggregative localization; empirical anomalies (e.g., double dissociations or non-linear network interference) force iterative re-decomposition of the behavioral task and recognition of integrated, distributed circuits.',
    nuanceAndEdgeCases:
      'Failure of simple localization (e.g., Lashley’s equipotentiality results) does not refute mechanistic science; rather, it reveals complex cyclic and distributed feedback organization across brain networks.',
    argueAndTeachPlaybook:
      'Walk students through Broca’s aphasia -> Wernicke’s disconnection model -> modern dual-stream language networks to demonstrate iterative decomposition and localization in historical action.',
    linkedConceptIds: ['neuro-mechanisms', 'neuro-heuristic-identity', 'neuro-neural-reuse'],
    linkedSuiteIds: ['philosophy-of-science', 'cognitive-science', 'neurophilosophy'],
    primarySource: 'William Bechtel & Robert C. Richardson, Discovering Complexity (1993)',
    recallAnchor: 'Decompose the function, localize the parts, and let breakdowns uncover network loops.',
  },
  {
    id: 'neuro-heuristic-identity',
    name: 'Heuristic Identity Theory in Discovery',
    tier: 'Advanced',
    subfield: 'Intertheoretic Reduction & Mechanistic Explanation',
    definition:
      'William Bechtel and Robert McCauley’s view that tentative cross-level mind-brain identities act as fallible discovery heuristics bridging psychology and neurobiology rather than finished metaphysical decrees.',
    intuitiveAnalogy:
      'Proposing "long-term memory consolidation = late-phase hippocampal LTP" works like a shared treasure map: neurobiologists test behavioral memory drugs on LTP, while psychologists check if behavioral spacing effects match CREB protein windows.',
    mechanism:
      'Unlike classical reduction which demands completed theories prior to linking, Heuristic Identity Theory posits provisional identities early in inquiry so anomalies at either level force reciprocal correction of both taxonomies.',
    nuanceAndEdgeCases:
      'This aligns closely with Patricia Churchland’s co-evolutionary strategy while rejecting Bickle’s claim that intermediate psychological constructs can simply be abandoned once molecular pathways are found.',
    argueAndTeachPlaybook:
      'Contrast static textbook identities ("pain = C-fibers") with dynamic research heuristics ("if REM sleep = ponto-geniculo-occipital replay, let’s manipulate PGO waves and test memory retention").',
    linkedConceptIds: ['neuro-coevolution', 'neuro-decomposition-localization', 'neuro-mechanisms'],
    linkedSuiteIds: ['philosophy-of-science', 'philosophy-of-mind'],
    primarySource: 'William Bechtel & Robert N. McCauley, "Heuristic Identity Theory" (1999)',
    recallAnchor: 'Treat identities as productive experimental levers, not premature philosophical endpoints.',
  },
  {
    id: 'neuro-top-down-constitution',
    name: 'Top-Down Causation Without Inter-Level Causes',
    tier: 'Expert',
    subfield: 'Intertheoretic Reduction & Mechanistic Explanation',
    definition:
      'Carl Craver and William Bechtel’s resolution of downward causation paradoxes: wholes do not exert mysterious causal pushes downward onto their own parts; rather, macro-interactions engage parts through intra-level causal chains coupled to constitutive part-whole organization.',
    intuitiveAnalogy:
      'When you climb stairs and your heart rate rises, your "running personhood" doesn’t shoot a spooky metaphysical ray down into cardiac myocytes; leg muscle ATP demand and autonomic nerve impulses physically engage cardiac cells at the same material scale.',
    mechanism:
      'Because causal relations require distinct, non-overlapping events and temporal asymmetry while constitutive organization is synchronous part-whole containment, apparent top-down effects are mechanistically mediated intra-level physical cascades.',
    nuanceAndEdgeCases:
      'This dissolves Jaegwon Kim’s causal exclusion dilemma for multilevel mechanisms without collapsing into either spooky emergentism or ruthless micro-fundamentalism.',
    argueAndTeachPlaybook:
      'Draw Craver’s diagram: horizontal causal arrows stay strictly *within* levels while vertical dotted lines signify non-causal *constitution*—instantly banning impossible vertical causal arrows.',
    linkedConceptIds: ['neuro-mechanisms', 'neuro-local-reduction-kim', 'neuro-malabou-plasticity-epigenetics'],
    linkedSuiteIds: ['metaphysics', 'philosophy-of-science', 'philosophy-of-mind'],
    primarySource: 'Carl F. Craver & William Bechtel, "Top-Down Causation Without Top-Down Causes" (Biology & Philosophy, 2007)',
    recallAnchor: 'No spooky vertical arrows: macro contexts drive micro parts via intra-level physical links.',
  },

  // SUBFIELD 3: Neural Coding, Representation & Neuroimaging (6)
  {
    id: 'neuro-bold-physiology',
    name: 'Logothetis on BOLD Physiology & Local Field Potentials',
    tier: 'Intermediate',
    subfield: 'Neural Coding, Representation & Neuroimaging',
    definition:
      'Nikos Logothetis’s foundational physiological finding that the fMRI BOLD signal tracks perisynaptic local field potentials (LFPs—integrative inputs and local processing) more tightly than single-neuron spiking outputs.',
    intuitiveAnalogy:
      'BOLD acts like measuring the electrical hum and heat rising from an entire office floor’s inbox activity rather than counting which few memos actually leave the mailroom.',
    mechanism:
      'Simultaneous intracranial microelectrode recordings and fMRI in primate visual cortex showed sustained BOLD responses correlated strongly with LFP energy even when multi-unit spiking adapted rapidly—and BOLD cannot cleanly distinguish net excitatory from net inhibitory neuromodulation.',
    nuanceAndEdgeCases:
      'Consequently, an fMRI "hot spot" cannot tell by itself whether a region is driving output spikes, receiving heavy inhibitory gating, or hosting balanced excitation-inhibition without supplementary electrophysiology or causal perturbation.',
    argueAndTeachPlaybook:
      'Break the myth that "lit-up voxel = neurons firing fast": explain LFP-vs-spiking decoupling and why spatial averaging over ~500,000 neurons blurs micro-circuit computation.',
    linkedConceptIds: ['neuro-reverse-inference', 'neuro-mvpa-decoding', 'neuro-mechanisms'],
    linkedSuiteIds: ['philosophy-of-science', 'cognitive-science'],
    primarySource: 'Nikos K. Logothetis, "What We Can Do and What We Cannot Do with fMRI" (Nature, 2008)',
    recallAnchor: 'BOLD measures vascular coupling to synaptic LFPs, not pure neuronal spike outputs.',
  },
  {
    id: 'neuro-reverse-inference',
    name: 'Poldrack’s Bayesian Critique of Reverse Inference',
    tier: 'Basic',
    subfield: 'Neural Coding, Representation & Neuroimaging',
    definition:
      'Russell Poldrack’s formal demonstration that inferring cognitive state $M$ from brain region activation $R$ is deductively invalid unless weighted by region selectivity and base rates via Bayes’ theorem.',
    intuitiveAnalogy:
      'Because heavy rain makes sidewalks wet, seeing a wet sidewalk doesn’t prove it rained if lawn sprinklers and street washers wet the concrete just as often.',
    mechanism:
      'Forward neuroimaging experiments establish $P(\text{Activation}_R \mid \text{Task}_M)$; reverse inference leaps to $P(\text{Task}_M \mid \text{Activation}_R) \propto P(\text{Activation}_R \mid \text{Task}_M) \cdot P(\text{Task}_M) / P(\text{Activation}_R)$, which collapses toward zero whenever $R$ (e.g., insula, amygdala, ACC) activates promiscuously across unrelated cognitive tasks.',
    nuanceAndEdgeCases:
      'Reverse inference is not banned altogether: large-scale meta-analytic databases (like NeuroSynth) allow graded *probabilistic* reverse inference when selectivity across thousands of studies is quantitatively high.',
    argueAndTeachPlaybook:
      'Put the Bayesian odds formula on the board and test famous pop-neuromarketing headlines ("insula lit up = they love the iPhone") to expose low-selectivity reasoning.',
    linkedConceptIds: ['neuro-bold-physiology', 'neuro-neural-reuse', 'neuro-mvpa-decoding'],
    linkedSuiteIds: ['epistemology', 'logic', 'philosophy-of-science'],
    primarySource: 'Russell A. Poldrack, "Can Cognitive Processes Be Inferred from Neuroimaging Data?" (Trends in Cognitive Sciences, 2006)',
    recallAnchor: 'High P(Act | State) never guarantees high P(State | Act) when a region is multifunctional.',
  },
  {
    id: 'neuro-mvpa-decoding',
    name: 'Multivoxel Pattern Analysis (MVPA) vs. Mass Univariate Mapping',
    tier: 'Advanced',
    subfield: 'Neural Coding, Representation & Neuroimaging',
    definition:
      'Machine-learning pattern classification across distributed spatial voxel patterns in fMRI that recovers fine-grained informational geometry missed by traditional voxel-by-voxel average-activation smoothing.',
    intuitiveAnalogy:
      'Mass univariate mapping asks only whether a stadium got louder overall; MVPA listens to the spatial chord pattern across sections to tell whether the crowd is cheering a goal or booing a referee at the same total volume.',
    mechanism:
      'Instead of spatially blurring voxels and testing mean intensity per voxel independently, MVPA trains linear classifiers (or computes Representational Similarity Analysis matrices) across distributed multi-voxel activity vectors to decode stimulus or choice identity.',
    nuanceAndEdgeCases:
      'High MVPA decoding accuracy proves *information presence* in a brain area, not that the rest of the brain actually *reads out* or causally uses that representation—and tiny confounding signals like head motion or reaction-time differences can fool classifiers.',
    argueAndTeachPlaybook:
      'Pair MVPA with Haynes (2008): explain why distributed pattern decoding spotted 60% left/right choice signals in BA10 where overall mean BOLD intensity barely budged.',
    linkedConceptIds: ['neuro-bold-physiology', 'neuro-fmri-soon-haynes', 'neuro-state-space-semantics'],
    linkedSuiteIds: ['cognitive-science', 'philosophy-of-ai', 'philosophy-of-science'],
    primarySource: 'James V. Haxby et al., Science (2001); Nikolaus Kriegeskorte et al. (2008); Soon et al. (2008)',
    recallAnchor: 'Decoding a distributed pattern shows information exists—not that the brain uses it.',
  },
  {
    id: 'neuro-neural-reuse',
    name: 'Anderson’s Neural Reuse & Functional Pleiotropy',
    tier: 'Advanced',
    subfield: 'Neural Coding, Representation & Neuroimaging',
    definition:
      'Michael Anderson’s empirical organizational theory showing that local brain regions participate across diverse cognitive domains by forming shifting functional coalitions rather than serving single encapsulated modules.',
    intuitiveAnalogy:
      'Like a Swiss army workshop or a jazz ensemble where the same bassist plays funk, bebop, and film scores depending on which collaborators join on stage.',
    mechanism:
      'Meta-analyses of thousands of neuroimaging tasks reveal widespread functional pleiotropy: phylogenetically older motor, spatial, and attentional circuits are re-deployed for newer capacities like reading, arithmetic, and syntactic recursion.',
    nuanceAndEdgeCases:
      'Neural reuse explains *why* Poldrack’s reverse inference problem is ubiquitous and undercuts strict Fodorian/evolutionary massive modularity, while still allowing local computational biases ("neural search/working preferences").',
    argueAndTeachPlaybook:
      'Connect Broca’s area activation in syntax, music, and tool-use directly to Poldrack’s reverse-inference problem—showing how evolutionary recycling links methodology to architecture.',
    linkedConceptIds: ['neuro-reverse-inference', 'neuro-decomposition-localization', 'neuro-mirror-neurons-hickok'],
    linkedSuiteIds: ['cognitive-science', 'philosophy-of-science', 'philosophy-of-mind'],
    primarySource: 'Michael L. Anderson, "Neural Reuse: A Fundamental Organizational Principle of the Brain" (Behavioral and Brain Sciences, 2010)',
    recallAnchor: 'Evolution recycles ancient neural circuits into new coalitions rather than minting pure modules.',
  },
  {
    id: 'neuro-rate-temporal-coding',
    name: 'Rate Coding, Temporal Coding & Population Geometry',
    tier: 'Intermediate',
    subfield: 'Neural Coding, Representation & Neuroimaging',
    definition:
      'Competing hypotheses on how action potentials encode information: average firing frequency over a window (rate coding), millisecond spike timing and phase synchrony (temporal coding), and low-dimensional neural population manifolds.',
    intuitiveAnalogy:
      'Rate coding reads total words shouted per minute; temporal coding reads Morse-code intervals and choir beat alignment; population geometry reads the sweeping choreography across the whole orchestra.',
    mechanism:
      'Adrian’s classic sensory stretch-receptor work showed stimulus intensity scaling firing rate, whereas rapid sensory discrimination (<30 ms) and spike-timing-dependent plasticity (STDP) demonstrate exact millisecond spike-order sensitivity and oscillatory phase coding.',
    nuanceAndEdgeCases:
      'Philosophers of neuroscience (Brette 2019) debate whether "neural code" is a genuine representational mapping read by downstream circuits or an observer-projected correlational metaphor.',
    argueAndTeachPlaybook:
      'Contrast slow mean firing rate integration with rapid auditory coincidence detection and hippocampal theta-phase precession so students grasp why spike *timing* carries information beyond rate.',
    linkedConceptIds: ['neuro-bold-physiology', 'neuro-state-space-semantics', 'neuro-teleosemantics-neural-content'],
    linkedSuiteIds: ['cognitive-science', 'philosophy-of-ai'],
    primarySource: 'Edgar D. Adrian (1928); Fred Rieke et al., Spikes (1997); Romain Brette (2019)',
    recallAnchor: 'How fast you fire (rate), when spikes land (timing), and population trajectory jointly code state.',
  },
  {
    id: 'neuro-teleosemantics-neural-content',
    name: 'Neural Representation, Structural Resemblance & Teleosemantics',
    tier: 'Expert',
    subfield: 'Neural Coding, Representation & Neuroimaging',
    definition:
      'Naturalistic accounts explaining how physical spike patterns acquire genuine semantic content and truth-evaluability—combining structural homomorphism, causal tracking, and evolutionary biological function (teleosemantics).',
    intuitiveAnalogy:
      'A retinal or hippocampal spatial map is not merely pushed around by light or walls like a sunburn; it was selected so downstream motor systems can exploit its geometric structure—making miscalibration genuine misrepresentation.',
    mechanism:
      'Pure causal covariance collapses under the disjunction problem (if a frog’s bug-detector fires for both flies and BBs, it represents "fly-or-BB" and never errs); Ruth Millikan and Nicholas Shea ground error in consumer-side evolutionary/learning selection and second-order structural isomorphism.',
    nuanceAndEdgeCases:
      'Frances Egan argues computational neuroscience posits formal mathematical functions whose cognitive "content" is largely an explanatory gloss, while Ramsey’s "job description challenge" insists genuine representations must actually be consumed *as* stand-ins.',
    argueAndTeachPlaybook:
      'Apply Ramsey’s job-description test to hippocampal place-cell "preplay" during rest: because downstream navigational networks read out those replay sequences to guide later turns, place cells earn non-trivial representational status.',
    linkedConceptIds: ['neuro-rate-temporal-coding', 'neuro-state-space-semantics', 'neuro-predictive-belief-bridge'],
    linkedSuiteIds: ['cognitive-science', 'philosophy-of-mind', 'epistemology'],
    primarySource: 'Ruth Garrett Millikan (1984); William Ramsey (2007); Nicholas Shea, Representation in Cognitive Science (2018)',
    recallAnchor: 'Consumer-side biological use plus structural mapping separates genuine neural error from brute causal noise.',
  },

  // SUBFIELD 4: Neuroplasticity, Memory & Identity (6)
  {
    id: 'neuro-cortical-map-remapping',
    name: 'Adult Cortical Map Reorganization (Merzenich & Ramachandran)',
    tier: 'Basic',
    subfield: 'Neuroplasticity, Memory & Identity',
    definition:
      'Empirical demonstrations that somatotopic and sensory maps in adult mammalian cortex remain dynamically competitive and reorganize across millimeters following altered sensory use, syndactyly, or peripheral nerve deafferentation.',
    intuitiveAnalogy:
      'Cortical territory works like active pastureland rather than fenced concrete lots: when one neighbor stops grazing a strip, adjacent neighbors promptly expand into the silent terrain.',
    mechanism:
      'Merzenich showed in adult owl monkeys that amputating digit 3 or fusing digits reshapes S1 topographic borders via unmasking silent horizontal connections and activity-dependent Hebbian strengthening; Ramachandran showed facial afferents invading deafferented hand cortex trigger phantom-hand sensations when the cheek is touched.',
    nuanceAndEdgeCases:
      'Reorganization is bounded by anatomical connectivity constraints (typically a few millimeters of horizontal spread) and can be either adaptive (Braille expansion) or maladaptive (focal dystonia, phantom limb pain).',
    argueAndTeachPlaybook:
      'Pair Merzenich’s monkey map recordings with Ramachandran’s cotton-swab cheek test and mirror box so learners connect micro-anatomy directly to lived phenomenological alteration.',
    linkedConceptIds: ['neuro-plasticity', 'neuro-ltp-creb-consolidation', 'neuro-synaptic-self-identity'],
    linkedSuiteIds: ['phenomenology', 'consciousness-studies'],
    primarySource: 'Michael M. Merzenich et al. (1984); V. S. Ramachandran & Sandra Blakeslee, Phantoms in the Brain (1998)',
    recallAnchor: 'Deafferented adult cortex isn’t silent tomb; neighboring maps invade across horizontal synapses.',
  },
  {
    id: 'neuro-ltp-creb-consolidation',
    name: 'NMDA-Dependent LTP & CREB Transcriptional Consolidation',
    tier: 'Intermediate',
    subfield: 'Neuroplasticity, Memory & Identity',
    definition:
      'The molecular cascade transforming transient synaptic potentiation (early-LTP) into enduring structural memory consolidation (late-LTP) via NMDA coincidence detection, kinase signaling, and CREB-driven gene transcription.',
    intuitiveAnalogy:
      'Early-LTP writes a reminder on a sticky note using existing desk supplies; CREB-mediated late-LTP sends blueprints to the cellular factory to build new synaptic loading docks.',
    mechanism:
      'Simultaneous presynaptic glutamate release and strong postsynaptic depolarization expel the voltage-dependent Mg2+ block from NMDA channels, admitting Ca2+ ions; repeated activation recruits PKA/MAPK cascades phosphorylating transcription factor CREB, driving new protein synthesis and dendritic spine remodeling.',
    nuanceAndEdgeCases:
      'John Bickle elevates CREB-knockout/enhancement behavioral experiments as the paradigm of ruthless reductionism, whereas Craver notes the molecular story still gains cognitive meaning only inside hippocampal circuit architecture.',
    argueAndTeachPlaybook:
      'Trace the two-stage timeline: Early-LTP (~1–3 hours, protein-synthesis independent, AMPA trafficking) vs. Late-LTP (>24 hours, CREB-dependent transcription and new structural spines).',
    linkedConceptIds: ['neuro-plasticity', 'neuro-ruthless-reduction', 'neuro-memory-reconsolidation'],
    linkedSuiteIds: ['philosophy-of-science', 'cognitive-science'],
    primarySource: 'Tim Bliss & Terje Lømo (1973); Eric R. Kandel, Science (2001); John Bickle (2003)',
    recallAnchor: 'NMDA detects coincidence; Ca2+ triggers CREB; new proteins cement temporary tuning into structure.',
  },
  {
    id: 'neuro-memory-reconsolidation',
    name: 'Nader’s Memory Reconsolidation & Lability Window',
    tier: 'Intermediate',
    subfield: 'Neuroplasticity, Memory & Identity',
    definition:
      'Karim Nader’s discovery that reactivating a consolidated long-term memory returns the trace to an unstable, protein-synthesis-dependent state requiring renewed reconsolidation to persist.',
    intuitiveAnalogy:
      'Memories are not permanently sealed glass fossils; recalling a memory melts the wax briefly so new context can edit it—or a molecular blocker can erase it before it re-hardens.',
    mechanism:
      'Infusing the protein-synthesis inhibitor anisomycin into the rat lateral/basal amygdala immediately after presenting a conditioned fear tone erased subsequent fear behavior—even weeks after initial learning—whereas infusion without retrieval left the fear intact.',
    nuanceAndEdgeCases:
      'Boundary conditions matter: very old or ultra-strong memories resist destabilization unless prediction error occurs during retrieval, and philosophical ethicists debate whether propranolol-assisted reconsolidation blunts authentic moral/autobiographical identity.',
    argueAndTeachPlaybook:
      'Highlight the crucial control group: anisomycin *without* the reminder cue does nothing, proving retrieval itself unlocks the molecular lability window.',
    linkedConceptIds: ['neuro-ltp-creb-consolidation', 'neuro-optogenetic-engrams', 'neuro-synaptic-self-identity'],
    linkedSuiteIds: ['applied-philosophy', 'ethics', 'metaphysics'],
    primarySource: 'Karim Nader, Glenn E. Schafe & Joseph E. LeDoux, Nature (2000)',
    recallAnchor: 'Retrieval unlocks consolidated traces: no protein synthesis during reconsolidation, no preserved fear.',
  },
  {
    id: 'neuro-optogenetic-engrams',
    name: 'Tonegawa’s Engram Cells & Artificial Memory Reactivation',
    tier: 'Advanced',
    subfield: 'Neuroplasticity, Memory & Identity',
    definition:
      'Susumu Tonegawa’s optogenetic capture and causal reactivation of learning-tagged hippocampal ensembles, demonstrating sufficiency for memory recall—and even dissociating silent engram connectivity from protein-synthesis consolidation.',
    intuitiveAnalogy:
      'Instead of merely watching footprints in the sand, optogenetics wires tiny light-switches onto the exact neurons active during fear learning, letting scientists replay—or cross-wire—the memory on command.',
    mechanism:
      'Using immediate-early gene promoters (c-Fos) driving channelrhodopsin-2 (ChR2) in dentate gyrus cells active during contextual fear conditioning, blue-light stimulation induced freezing in an unfamiliar neutral context (Liu et al. 2012)—and later (Ryan et al. 2015) retrieved "amnesic" memories blocked by post-training anisomycin.',
    nuanceAndEdgeCases:
      'Ryan et al.’s 2015 result revolutionized memory philosophy: protein-synthesis inhibition impaired natural cue-driven recall by blocking dendritic spine strengthening, yet preferential engram-cell connectivity remained intact as a "silent engram" accessible to optogenetic stimulation.',
    argueAndTeachPlaybook:
      'Use Tonegawa’s silent-engram finding to challenge crude synaptic-erasure models of amnesia: distinguishes *storage availability* (engram connectivity) from *natural cue accessibility* (synaptic potentiation).',
    linkedConceptIds: ['neuro-ltp-creb-consolidation', 'neuro-memory-reconsolidation', 'neuro-mechanisms'],
    linkedSuiteIds: ['philosophy-of-science', 'metaphysics'],
    primarySource: 'Xu Liu, Steve Ramirez, Susumu Tonegawa et al., Nature (2012); Tomás J. Ryan et al., Science (2015)',
    recallAnchor: 'Optogenetic light proves sufficiency and reveals silent amnesic engrams still wired underneath.',
  },
  {
    id: 'neuro-synaptic-self-identity',
    name: 'Synaptic Selfhood & Neurobiological Psychological Continuity',
    tier: 'Basic',
    subfield: 'Neuroplasticity, Memory & Identity',
    definition:
      'Joseph LeDoux’s neurobiological grounding of personal identity ("you are your synapses") connecting Lockean/Parfitian psychological continuity to enduring yet modifiable cortical and subcortical connectivity matrices.',
    intuitiveAnalogy:
      'A river retains its identity not because it holds frozen water molecules (action potentials fire and pass in milliseconds), but because its carved riverbank channels (synaptic weights) guide the flow over decades.',
    mechanism:
      'Genes provide rough developmental wiring blueprints while experience tunes synaptic strengths across cognitive, emotional, and motivational circuits—enabling autobiographical memory, personality dispositions, and threat conditioning to cohere over time.',
    nuanceAndEdgeCases:
      'Because synaptic architecture changes continuously, LeDoux’s synaptic self meshes naturally with Derek Parfit’s non-essentialist graded continuity ("Relation R") rather than an all-or-nothing Cartesian soul.',
    argueAndTeachPlaybook:
      'Resolve the naive student objection "if neurons die or fire differently every second, am I dead every second?" by distinguishing transient electrical *spiking* from durable structural *synaptic connectivity*.',
    linkedConceptIds: ['neuro-plasticity', 'neuro-memory-reconsolidation', 'neuro-nagel-brain-bisection'],
    linkedSuiteIds: ['metaphysics', 'recent-philosophy', 'philosophy-of-mind'],
    primarySource: 'Joseph E. LeDoux, Synaptic Self (2002); Derek Parfit, Reasons and Persons (1984)',
    recallAnchor: 'Spikes vanish in milliseconds; synaptic matrices carry psychological continuity across decades.',
  },
  {
    id: 'neuro-malabou-plasticity-epigenetics',
    name: 'Epigenetic Methylation & Malabou’s Plasticity vs. Flexibility',
    tier: 'Expert',
    subfield: 'Neuroplasticity, Memory & Identity',
    definition:
      'The convergence of behavioral epigenetics (Meaney & Szyf on chromatin regulation by early care) and Catherine Malabou’s continental neurophilosophy contrasting dialectical form-giving *plasticity* with passive neoliberal *flexibility*.',
    intuitiveAnalogy:
      'Marble or clay has *plasticity*—it takes form and resists or shatters (*plastic explosive*); a rubber band only has *flexibility*, bending docilely to every external demand before snapping back unchanged.',
    mechanism:
      'Meaney & Szyf (2004) showed maternal rat grooming demethylates the hippocampal glucocorticoid receptor promoter without mutating DNA sequence, calibrating lifelong stress reactivity; Malabou (2008, 2012) argues synaptic and epigenetic mutability entails agency and rupture ("destructive plasticity" in trauma) rather than docile workplace compliance.',
    nuanceAndEdgeCases:
      'Avoid conflating epigenetic transcription regulation (reversible chromatin tags) with Lamarckian sequence mutation, and note Malabou’s 2012 extension (*The New Wounded*) showing severe brain lesions can produce sudden discontinuous identity rupture.',
    argueAndTeachPlaybook:
      'Bring analytic biology and continental philosophy together: first establish Meaney & Szyf’s biological mechanism (methylation != mutation), then invoke Malabou’s question: "What should we *do* with our plastic brain?"',
    linkedConceptIds: ['neuro-plasticity', 'neuro-top-down-constitution', 'neuro-synaptic-self-identity'],
    linkedSuiteIds: ['phenomenology', 'political-philosophy', 'social-philosophy'],
    primarySource: 'Ian C. G. Weaver, Moshe Szyf & Michael J. Meaney, Nature Neuroscience (2004); Catherine Malabou (2008)',
    recallAnchor: 'Experience writes reversible chromatin tags without mutating DNA; plasticity empowers resistance, not docile flexibility.',
  },

  // SUBFIELD 5: Neuroscience of Agency & Free Will (6)
  {
    id: 'neuro-urge-vs-proximal-decision',
    name: 'Mele’s Urge vs. Proximal Decision Distinction',
    tier: 'Basic',
    subfield: 'Neuroscience of Agency & Free Will',
    definition:
      'Alfred Mele’s action-theoretic critique showing that Libet’s Type II Readiness Potential (~ -550 ms) may reflect a preparatory urge or motor readiness rather than a settled *proximal decision* to flex immediately.',
    intuitiveAnalogy:
      'Hearing the kettle start to hum softly is not the moment you decided to pour tea; feeling a slight anticipatory twitch to flex is not yet a settled executive commitment.',
    mechanism:
      'Because Libet explicitly instructed subjects to wait until they felt a spontaneous urge and never act on pre-planning, early SMA readiness buildup can reflect fluctuating pre-decisional readiness or sub-threshold urges occurring before conscious proximal deciding around W-time (~ -200 ms).',
    nuanceAndEdgeCases:
      'Mele’s distinction also explains why Matsuhashi & Hallett’s stop-signal tones reveal a later "point of no return" around -200 ms: up to ~200 ms before movement, preparation has not crossed an irrevocable ballistic threshold.',
    argueAndTeachPlaybook:
      'Ask students: "Have you ever felt an urge to speak in class for two seconds before actually deciding to raise your hand?" That single question makes Mele’s conceptual wedge unforgettable.',
    linkedConceptIds: ['neuro-libet', 'neuro-schurger', 'neuro-maoz-arbitrary-deliberate'],
    linkedSuiteIds: ['philosophy-of-mind', 'ethics'],
    primarySource: 'Alfred R. Mele, Effective Intentions: The Power of Conscious Will (2009)',
    recallAnchor: 'An early urge or motor readiness ramp is not yet a settled proximal decision.',
  },
  {
    id: 'neuro-lateralized-readiness',
    name: 'Haggard & Eimer’s Lateralized Readiness Potential (LRP)',
    tier: 'Intermediate',
    subfield: 'Neuroscience of Agency & Free Will',
    definition:
      'Patrick Haggard and Martin Eimer’s refinement of Libet’s paradigm measuring effector-specific motor asymmetry (C3 vs. C4 electrodes) to test whether awareness tracks generic preparation or specific left/right movement selection.',
    intuitiveAnalogy:
      'The general RP tells you a runner has crouched at the starting blocks; the LRP tells you which foot is pressing forward to sprint first.',
    mechanism:
      'Unlike the symmetric early RP (which did not covary significantly between trials with early vs. late reported W-times), the Lateralized Readiness Potential (LRP) onset shifted systematically alongside early versus late W-times—though still emerging slightly prior to awareness.',
    nuanceAndEdgeCases:
      'Haggard & Eimer’s finding weakened claims that the earliest non-specific RP (~ -550 ms) directly triggers specific action choice, shifting attention toward later effector-specific commitment near primary motor cortex.',
    argueAndTeachPlaybook:
      'Contrast the broad SMA symmetric RP ("time to move soon") with contralateral primary-motor LRP ("this specific hand") to explain why covariation with W-time matters.',
    linkedConceptIds: ['neuro-libet', 'neuro-urge-vs-proximal-decision', 'neuro-retrospective-w-time'],
    linkedSuiteIds: ['cognitive-science', 'consciousness-studies'],
    primarySource: 'Patrick Haggard & Martin Eimer, Experimental Brain Research (1999)',
    recallAnchor: 'LRP tracks *which* hand moves and covaries with W-time, unlike the early generic RP.',
  },
  {
    id: 'neuro-fmri-soon-haynes',
    name: 'Soon & Haynes Frontopolar Decoding (BA10)',
    tier: 'Intermediate',
    subfield: 'Neuroscience of Agency & Free Will',
    definition:
      'Chun Siong Soon, John-Dylan Haynes, and colleagues’ 2008 fMRI experiment decoding whether participants would press a left or right button up to 7–10 seconds prior to reported conscious choice awareness.',
    intuitiveAnalogy:
      'Detecting a 60%-accurate tailwind nudging a paper boat toward the left bank several seconds before the captain picks left is a statistical bias, not proof of predetermined fate.',
    mechanism:
      'Using searchlight MVPA decoding on BOLD data while participants watched a letter stream to timestamp awareness, voxels in frontopolar cortex (BA10) and precuneus/posterior cingulate yielded ~60% classification accuracy (10% above 50% chance) well ahead of motor execution.',
    nuanceAndEdgeCases:
      'Critical caveats: (1) 40% of predictions failed; (2) subjects chose arbitrarily between completely indifferent buttons; (3) subsequent trials could carry weak sequential autocorrelation or lingering bias rather than an unconscious settled command.',
    argueAndTeachPlaybook:
      'Remind audiences of the exact number—60%, not 100%—and ask whether a 10% statistical tilt in an arbitrary meaningless button game refutes deliberate life planning.',
    linkedConceptIds: ['neuro-mvpa-decoding', 'neuro-maoz-arbitrary-deliberate', 'neuro-roskies-mechanism-determinism'],
    linkedSuiteIds: ['philosophy-of-mind', 'consciousness-studies'],
    primarySource: 'Chun Siong Soon, Marcel Brass, Hans-Jochen Heinze & John-Dylan Haynes, Nature Neuroscience (2008)',
    recallAnchor: '60% BA10 decoding 7–10 s ahead = weak statistical bias in arbitrary choice, not 100% fate.',
  },
  {
    id: 'neuro-maoz-arbitrary-deliberate',
    name: 'Maoz et al.: Arbitrary Picking vs. Deliberate Choosing',
    tier: 'Expert',
    subfield: 'Neuroscience of Agency & Free Will',
    definition:
      'Uri Maoz, Gideon Yaffe, Christof Koch, and Liad Mudrik’s 2019 ERP experiment demonstrating that the classic pre-movement Readiness Potential vanishes or sharply attenuates when decisions are *deliberate* and value-laden rather than *arbitrary*.',
    intuitiveAnalogy:
      'Picking one identical soup can off a shelf uses noisy tie-breaking drift (big RP); deciding which real charity receives $1,000 engages value weighing without the classic pre-movement RP ramp.',
    mechanism:
      'Matching motor responses and decision difficulty across conditions, subjects exhibited robust RPs before arbitrary left/right button choices (regardless of charity identity), yet no comparable RP before equally matched deliberate moral/financial charity choices—consistent with Schurger’s stochastic-noise account applying specifically to arbitrary picking.',
    nuanceAndEdgeCases:
      'This does not resurrect immaterial dualism in deliberate choices; rather, it proves the classic Libet RP artifact tracks non-deliberative arbitrary motor triggering and cannot be extrapolated blindly to reasons-responsive moral deliberation.',
    argueAndTeachPlaybook:
      'Deliver the devastating empirical punchline: Libet & Haynes deliberately excluded reasons to make the lab task pure—and in doing so accidentally studied a quirky tie-breaking mechanism absent in real moral choice.',
    linkedConceptIds: ['neuro-schurger', 'neuro-fmri-soon-haynes', 'neuro-urge-vs-proximal-decision'],
    linkedSuiteIds: ['ethics', 'applied-philosophy'],
    primarySource: 'Uri Maoz, Gideon Yaffe, Christof Koch & Liad Mudrik, eLife (2019)',
    recallAnchor: 'Classic RP appears in arbitrary picking, vanishes in matched deliberate value decisions.',
  },
  {
    id: 'neuro-retrospective-w-time',
    name: 'Reconstructive W-Time & Cartesian Theater Critique',
    tier: 'Advanced',
    subfield: 'Neuroscience of Agency & Free Will',
    definition:
      'Convergence of Dennett’s philosophical critique of instantaneous "Cartesian Theater" consciousness and Banks & Isham’s empirical proof that reported W-time shifts retroactively with delayed sensory feedback.',
    intuitiveAnalogy:
      'Reporting W-time is less like reading a crystal stopwatch glued to your soul and more like estimating when you started to turn a steering wheel after hearing the tires squeal.',
    mechanism:
      'Banks & Isham (2009) played deceptive auditory click tones 5–60 ms *after* button presses; subjects’ reported W-times shifted correspondingly later, proving intention awareness is partially inferred post-hoc from movement and outcome cues alongside Wegner’s apparent mental causation.',
    nuanceAndEdgeCases:
      'Meanwhile, direct cortical stimulation (Desmurget et al. 2009) showed parietal BA39/40 activation produces conscious urge/illusion of movement without EMG, whereas premotor BA6 triggers movement without urge—confirming awareness of intention and motor execution rely on dissociable circuits.',
    argueAndTeachPlaybook:
      'Combine Dennett’s Multiple Drafts critique with Banks & Isham’s delayed-beep shift to warn against treating subjective W-time milliseconds as infallible inner timestamps.',
    linkedConceptIds: ['neuro-libet', 'neuro-subpersonal-intentionality', 'neuro-comparator-efference'],
    linkedSuiteIds: ['consciousness-studies', 'philosophy-of-mind'],
    primarySource: 'Daniel C. Dennett, Consciousness Explained (1991); William P. Banks & Eve A. Isham, Psychological Science (2009)',
    recallAnchor: 'Delayed post-action tones drag W-time forward—proving intention timing is partly reconstructed.',
  },
  {
    id: 'neuro-roskies-mechanism-determinism',
    name: 'Roskies on Mechanism, Determinism & Reasons-Responsiveness',
    tier: 'Advanced',
    subfield: 'Neuroscience of Agency & Free Will',
    definition:
      'Adina Roskies’s conceptual diagnosis showing why neuroscientific explanations of brain mechanisms neither prove global physical determinism nor undermine compatibilist moral responsibility.',
    intuitiveAnalogy:
      'Discovering the gears and springs inside a mechanical watch doesn’t prove the watch fails to keep accurate time; discovering neural circuits underlying deliberation doesn’t prove deliberation isn’t genuine.',
    mechanism:
      'Roskies distinguishes *mechanism* (neurobiology uncovers physical causal processes, compatible with macro-level stochasticity or determinism) from *universal physical determinism*, and emphasizes that compatibilist accounts (Fischer & Ravizza) require reasons-responsive deliberation rather than uncaused soul-fiat.',
    nuanceAndEdgeCases:
      'Neuroscience *can* revise specific responsibility judgments locally—for instance, demonstrating severe impulse-control pathology or compulsive automatism—without supporting sweeping global skepticism about free agency.',
    argueAndTeachPlaybook:
      'Teach Roskies’s two-step defense: first break the "neural mechanism = metaphysical determinism" slide, then show that compatibilism evaluates *how* neural circuits track reasons rather than whether circuits have prior causes.',
    linkedConceptIds: ['neuro-maoz-arbitrary-deliberate', 'neuro-morse-brain-overclaim', 'neuro-fmri-soon-haynes'],
    linkedSuiteIds: ['ethics', 'metaphysics', 'applied-philosophy'],
    primarySource: 'Adina L. Roskies, "Neuroscientific Challenges to Free Will and Responsibility" (TiCS, 2006) & Annual Review of Neuroscience (2010)',
    recallAnchor: 'Neural mechanism != universal determinism, and physical causes != lack of reasons-responsiveness.',
  },

  // SUBFIELD 6: Split-Brain, Comparator & Self-Models (5)
  {
    id: 'neuro-split-brain-interpreter',
    name: 'Gazzaniga’s Left-Hemisphere Interpreter & Confabulation',
    tier: 'Basic',
    subfield: 'Split-Brain, Comparator & Self-Models',
    definition:
      'Michael Gazzaniga’s finding in callosotomy patients that the speech-dominant left hemisphere spontaneously fabricates coherent causal narratives to explain actions initiated by the visually isolated right hemisphere.',
    intuitiveAnalogy:
      'Like a confident press secretary who wasn’t invited to a secret board meeting yet smoothly invents a plausible story on live TV to make the CEO’s sudden walkout sound planned.',
    mechanism:
      'In classic simultaneous picture-matching or command trials (e.g., flashing "WALK" solely to the left visual field / right hemisphere), the patient stands and walks; when asked why, the left hemisphere (blind to the LVF cue) confabulates "I was going to get a Coke."',
    nuanceAndEdgeCases:
      'Split-brain patients retain remarkable everyday behavioral unity because cross-cueing (eye movements, body shifts) and intact subcortical commissures share affective valence and gross orienting information.',
    argueAndTeachPlaybook:
      'Explain the anatomical wiring first (left visual field -> right cortex; left cortex -> speech) so students see *why* the left hemisphere knows the body acted without knowing the visual command.',
    linkedConceptIds: ['neuro-nagel-brain-bisection', 'neuro-bayne-switch-model', 'neuro-metzinger-psm'],
    linkedSuiteIds: ['consciousness-studies', 'philosophy-of-mind'],
    primarySource: 'Michael S. Gazzaniga, The Social Brain (1985); Who’s in Charge? (2011)',
    recallAnchor: 'Uninformed speech hemisphere watches right-hemisphere action and invents a plausible story.',
  },
  {
    id: 'neuro-nagel-brain-bisection',
    name: 'Thomas Nagel on Brain Bisection & Unity of Consciousness',
    tier: 'Advanced',
    subfield: 'Split-Brain, Comparator & Self-Models',
    definition:
      'Thomas Nagel’s 1971 philosophical argument that split-brain patients defy every whole-number count ("strictly one mind" or "strictly two minds"), exposing everyday unity of consciousness as a contingent functional achievement.',
    intuitiveAnalogy:
      'Asking whether a split-brain patient has "one mind or two" resembles asking whether two partially merged corporations with one shared payroll basement and two separate executive boards count strictly as one company or two.',
    mechanism:
      'Nagel audits all five options (one mind with an uncommunicative RH automaton; one mind whose RH acts unconsciously; two fully distinct minds; one mind with two dissociated mental clusters; or indeterminate counting) and finds each inconsistent with either lateralized intelligent behavior or ordinary integrated agency.',
    nuanceAndEdgeCases:
      'Derek Parfit (1984) extended Nagel’s bisection insight into personal-identity fission thought experiments, arguing that identity needn’t be an all-or-nothing Cartesian fact when psychological continuity divides.',
    argueAndTeachPlaybook:
      'Use Nagel (1971) to push students past shallow pop-neuroscience ("there’s a silent second person trapped inside your right lobe") toward genuine skepticism about rigid mind-counting.',
    linkedConceptIds: ['neuro-split-brain-interpreter', 'neuro-bayne-switch-model', 'neuro-synaptic-self-identity'],
    linkedSuiteIds: ['consciousness-studies', 'metaphysics', 'recent-philosophy'],
    primarySource: 'Thomas Nagel, "Brain Bisection and the Unity of Consciousness" (Synthese, 1971)',
    recallAnchor: 'Neither strictly 1 nor strictly 2: brain bisection exposes mental unity as contingent integration.',
  },
  {
    id: 'neuro-bayne-switch-model',
    name: 'Bayne’s Switch Model vs. Two-Stream Split-Brain Views',
    tier: 'Expert',
    subfield: 'Split-Brain, Comparator & Self-Models',
    definition:
      'Tim Bayne’s defense of phenomenal unity in callosotomy patients proposing that a single unified conscious stream switches rapidly between left and right hemispheres rather than splitting into two simultaneous conscious subjects.',
    intuitiveAnalogy:
      'Like a single broadcast spotlight toggling rapidly between Stage Left and Stage Right depending on which microphone grabs attention, rather than two independent simultaneous broadcasts.',
    mechanism:
      'Exploiting subcortical attentional bottlenecks (superior colliculus, brainstem/thalamic routing) and de Haan/Pinto’s 2017 findings of unified whole-body agency despite split perceptual reporting, Bayne argues phenomenal consciousness remains singular while access switches across hemispheres.',
    nuanceAndEdgeCases:
      'Critics (Schechter 2018) argue the switch model struggles to explain simultaneous dual-task performance across both visual fields, defending instead a partial/graded two-minds or two-streams-in-one-agent architecture.',
    argueAndTeachPlaybook:
      'Stage a three-way debate: Two-Minds (Puccetti/Schechter) vs. Indeterminate-Count (Nagel) vs. Unified-Switch (Bayne)—using Pinto et al.’s 2017 findings on intact interhemispheric response coordination.',
    linkedConceptIds: ['neuro-split-brain-interpreter', 'neuro-nagel-brain-bisection', 'neuro-metzinger-psm'],
    linkedSuiteIds: ['consciousness-studies', 'philosophy-of-mind'],
    primarySource: 'Tim Bayne, "The Unity of Consciousness and the Split-Brain Syndrome" (Journal of Philosophy, 2008) & The Unity of Consciousness (2010)',
    recallAnchor: 'One conscious spotlight switching hemispheres vs. two simultaneous conscious streams.',
  },
  {
    id: 'neuro-comparator-efference',
    name: 'Frith’s Comparator Model & Sense of Agency',
    tier: 'Intermediate',
    subfield: 'Split-Brain, Comparator & Self-Models',
    definition:
      'Chris Frith’s sensorimotor control model explaining the phenomenology of self-agency—and schizophrenic passivity/delusions of control—via comparison between predicted sensory consequences (from efference copy) and actual sensory feedback.',
    intuitiveAnalogy:
      'When your brain sends a "raise arm" command, it mails a predictive carbon copy (efference copy) to sensory cortex; if the incoming sensation matches the carbon copy, you feel "I moved it"; if the match fails, it feels moved by an external force.',
    mechanism:
      'Forward internal models use an efference copy of motor commands to attenuate predicted reafference (explaining why self-tickling fails); disrupted forward-model prediction or noisy comparator matching leaves self-generated movements and inner speech feeling unauthored (passivity phenomena, thought insertion).',
    nuanceAndEdgeCases:
      'Contemporary philosophers (Synofzik, Vosgerau & Newen 2008) add a second layer: non-conceptual *feeling of agency* (low-level comparator match) diverges from conceptual *judgment of agency* (Gazzaniga-style retrospective belief integration).',
    argueAndTeachPlaybook:
      'Connect the everyday tickle puzzle directly to clinical delusions of control—showing how one neural comparator explains both benign sensory attenuation and eerie loss of ownership.',
    linkedConceptIds: ['neuro-aberrant-salience-psychiatry', 'neuro-retrospective-w-time', 'neuro-metzinger-psm'],
    linkedSuiteIds: ['cognitive-science', 'consciousness-studies', 'phenomenology'],
    primarySource: 'Chris D. Frith, The Cognitive Neuropsychology of Schizophrenia (1992); Blakemore, Wolpert & Frith (2002)',
    recallAnchor: 'Matched efference copy cancels self-tickle and tags agency; mismatch breeds alien control.',
  },
  {
    id: 'neuro-metzinger-psm',
    name: 'Metzinger’s Phenomenal Self-Model & Transparency',
    tier: 'Advanced',
    subfield: 'Split-Brain, Comparator & Self-Models',
    definition:
      'Thomas Metzinger’s self-model theory of subjectivity arguing that "nobody ever *was* or *had* a self"; rather, organisms generate a virtual Phenomenal Self-Model (PSM) whose *phenomenal transparency* makes its content appear as a real substantial ego.',
    intuitiveAnalogy:
      'A flight simulator pilot sees the cockpit dashboard and sky so seamlessly that the screen pixels disappear—analogously, you live inside a virtual neural body-and-agent avatar without perceiving the representational machinery constructing it.',
    mechanism:
      'Because earlier subpersonal construction stages of the PSM are inaccessible to introspective attention (phenomenal transparency), the brain mistakes the *content* of an ongoing integrated body/epistemic model for direct contact with an enduring substantial "I"—a malleability vividly exposed by rubber-hand and full-body VR illusions.',
    nuanceAndEdgeCases:
      'Metzinger’s view resonates strongly with Buddhist *anātman* (no-self) illusions and illusionist consciousness theories, though critics argue even recognizing the PSM as an illusion still presupposes a real functional biological system experiencing the illusion.',
    argueAndTeachPlaybook:
      'Run the Rubber Hand Illusion thought experiment (Botvinick & Cohen 1998; Lenggenhager/Blanke 2007) to show how fast multisensory synchrony relocates the felt boundary of the "self."',
    linkedConceptIds: ['neuro-split-brain-interpreter', 'neuro-comparator-efference', 'neuro-predictive-belief-bridge'],
    linkedSuiteIds: ['consciousness-studies', 'phenomenology', 'indian-philosophy'],
    primarySource: 'Thomas Metzinger, Being No One (2003); The Ego Tunnel (2009)',
    recallAnchor: 'Phenomenal transparency hides the neural avatar’s scaffolding—mistaking model content for a substantial ego.',
  },

  // SUBFIELD 7: Moral Neuroscience, Psychiatry & Neurolaw (5)
  {
    id: 'neuro-somatic-marker-vmpfc',
    name: 'Damasio’s Somatic Marker Hypothesis & vmPFC Lesions',
    tier: 'Basic',
    subfield: 'Moral Neuroscience, Psychiatry & Neurolaw',
    definition:
      'Antonio Damasio’s affective neuroscience thesis that emotionally valenced bodily signals (mediated by ventromedial prefrontal cortex, amygdala, and insula) are indispensable for wise practical reasoning under uncertainty.',
    intuitiveAnalogy:
      'Like trying to pick an apartment by reading 50,000 spreadsheets without any gut attraction or warning dread: pure cold logic gets paralyzed or gambles recklessly without affective triage.',
    mechanism:
      'In the Iowa Gambling Task (Bechara et al. 1994), healthy participants develop anticipatory skin conductance responses (SCRs) before drawing from risky high-penalty decks *prior* to conscious rule formulation, whereas vmPFC patients (like Phineas Gage) lack anticipatory somatic markers and keep choosing disastrously despite normal IQ.',
    nuanceAndEdgeCases:
      'Critics (Maia & McClelland 2004) questioned whether healthy participants had more explicit conscious knowledge of deck contingencies than Bechara’s questionnaire detected, prompting refined accounts of implicit vs. explicit affective guidance.',
    argueAndTeachPlaybook:
      'Use Phineas Gage and Bechara’s Iowa Gambling Task to shatter the classical Enlightenment caricature of "Reason vs. Emotion"—showing practical rationality requires affective valuation.',
    linkedConceptIds: ['neuro-greene-berker-moral', 'neuro-morse-brain-overclaim', 'neuro-synaptic-self-identity'],
    linkedSuiteIds: ['ethics', 'philosophy-of-mind', 'cognitive-science'],
    primarySource: 'Antonio R. Damasio, Descartes\' Error (1994); Antoine Bechara et al., Science (1997)',
    recallAnchor: 'vmPFC damage spares IQ yet blinds real-life choice by severing anticipatory somatic warning signals.',
  },
  {
    id: 'neuro-greene-berker-moral',
    name: 'Greene’s Dual-Process Moral Neuroscience & Berker’s Critique',
    tier: 'Intermediate',
    subfield: 'Moral Neuroscience, Psychiatry & Neurolaw',
    definition:
      'Joshua Greene’s dual-process fMRI account tying deontological prohibitions to fast emotional brain systems and utilitarian trade-offs to slower cognitive control—and Selim Berker’s rebuttal charging that neuroimaging alone cannot normatively debunk deontology.',
    intuitiveAnalogy:
      'Discovering that your calculator uses glowing green circuits while your gut alarm uses red wires doesn’t tell you which circuit gets math or morality *right* without an independent standard of truth.',
    mechanism:
      'Greene et al. (2001, 2008) observed greater amygdala/vmPFC/PCC engagement in "personal" trolley footbridge dilemmas (refusing to push one to save five) and greater DLPFC activity when overriding that alarm for utilitarian sacrifice; Berker (2009) objected that moving from brain-location/evolutionary history to normative invalidity smuggles in unargued ethical premises.',
    nuanceAndEdgeCases:
      'Even Greene later acknowledged (2014) that empirical psychology requires *bridging normative premises* (e.g., showing emotional heuristics misfire on unfamiliar modern moral problems lacking evolutionary feedback) rather than deriving "ought" directly from fMRI "is."',
    argueAndTeachPlaybook:
      'Teach the Greene-Berker exchange as the gold standard against naive "brain-scan ethics": force students to write down the missing *normative premise* required for any debunking argument.',
    linkedConceptIds: ['neuro-somatic-marker-vmpfc', 'neuro-reverse-inference', 'neuro-morse-brain-overclaim'],
    linkedSuiteIds: ['ethics', 'applied-philosophy', 'epistemology'],
    primarySource: 'Joshua D. Greene et al., Science (2001); Selim Berker, "The Normative Insignificance of Neuroscience" (Philosophy & Public Affairs, 2009)',
    recallAnchor: 'fMRI maps emotional vs. deliberative processing; only an independent moral premise evaluates validity.',
  },
  {
    id: 'neuro-mirror-neurons-hickok',
    name: 'Mirror Neurons & Hickok’s Dissociation Critique',
    tier: 'Intermediate',
    subfield: 'Moral Neuroscience, Psychiatry & Neurolaw',
    definition:
      'The rise of Rizzolatti’s visuomotor mirror neurons (firing during both grasping execution and observation) and Gregory Hickok’s clinical-neurological critique dismantling claims that motor mirroring grounds all action understanding, speech, and empathy.',
    intuitiveAnalogy:
      'Your legs twitch slightly while watching a sprinter—helpful sensorimotor resonance, yet a paralyzed spectator with broken motor nerves still easily understands who won the race.',
    mechanism:
      'Discovered via single-unit recordings in macaque premotor area F5 (di Pellegrino/Rizzolatti 1992, 1996), mirror responses link observed actions to motor programs; Hickok (2014) cites double dissociations (apraxia patients unable to imitate who understand actions normally, and individuals born without limbs or facial movement who comprehend actions and emotions) showing motor simulation is neither necessary nor sufficient for semantics.',
    nuanceAndEdgeCases:
      'Hickok argues mirror properties likely originate via associative Hebbian sensorimotor learning (Heyes 2010) to aid motor control and coordination rather than serving as a dedicated evolutionary "mindreading engine."',
    argueAndTeachPlaybook:
      'Never confuse Hickok with denying mirror neurons exist! Stress that he accepts macaque F5 recordings and attacks the *explanatory overreach* via clean clinical double dissociations.',
    linkedConceptIds: ['neuro-neural-reuse', 'neuro-mechanisms', 'neuro-somatic-marker-vmpfc'],
    linkedSuiteIds: ['social-philosophy', 'cognitive-science', 'philosophy-of-mind'],
    primarySource: 'Giacomo Rizzolatti et al. (1996); Gregory Hickok, The Myth of Mirror Neurons (2014)',
    recallAnchor: 'Apraxia double dissociations show motor mirroring assists coordination without grounding all understanding.',
  },
  {
    id: 'neuro-aberrant-salience-psychiatry',
    name: 'Computational Psychiatry & Aberrant Precision-Weighting',
    tier: 'Expert',
    subfield: 'Moral Neuroscience, Psychiatry & Neurolaw',
    definition:
      'Fletcher, Frith, and Corlett’s Bayesian predictive-coding model of psychosis explaining hallucinations and delusions through imbalanced precision-gain between top-down cortical priors and bottom-up dopaminergic prediction errors.',
    intuitiveAnalogy:
      'If a shaky smoke detector’s sensitivity dial is cranked too high (aberrant precision on prediction error), random kitchen steam triggers urgent fire alarms that force the household to invent wild conspiracy stories explaining the noise.',
    mechanism:
      'Normal perception balances sensory prediction errors against hierarchical priors via synaptic gain (neuromodulators like dopamine); weakened higher priors combined with excessive precision on noisy bottom-up prediction errors yield Kapur’s "aberrant salience," which subsequent rigid top-down delusional explanations work to explain away.',
    nuanceAndEdgeCases:
      'Computational models avoid crude single-neurotransmitter caricatures ("schizophrenia = too much dopamine") by specifying *which computational parameter* (precision weighting of sensory vs. prior beliefs) dopamine modulates across striatal-cortical loops.',
    argueAndTeachPlaybook:
      'Show how one Bayesian equation (prior vs. likelihood weighted by relative precision) unifies diverse psychiatric symptoms—from aberrant-salience delusions to overly precise priors in hallucinations.',
    linkedConceptIds: ['neuro-predictive-belief-bridge', 'neuro-comparator-efference', 'neuro-mechanisms'],
    linkedSuiteIds: ['cognitive-science', 'epistemology', 'applied-philosophy'],
    primarySource: 'Paul C. Fletcher & Chris D. Frith, Nature Reviews Neuroscience (2009); Rick A. Adams et al. (2013)',
    recallAnchor: 'Psychosis isn’t mere broken sensory input; it’s distorted precision gain between priors and errors.',
  },
  {
    id: 'neuro-morse-brain-overclaim',
    name: 'Stephen Morse’s Brain Overclaim Syndrome & Neurolaw',
    tier: 'Advanced',
    subfield: 'Moral Neuroscience, Psychiatry & Neurolaw',
    definition:
      'Legal philosopher Stephen Morse’s critique of misusing brain scans to excuse criminal conduct based on the "fundamental psycholegal error"—confusing causal physical explanation with absence of rational legal agency.',
    intuitiveAnalogy:
      'Showing an MRI of a driver’s normal or slightly unusual frontal lobe after speeding no more excuses the ticket than showing working spark plugs excuses a car crash unless mechanical failure actually disabled the brakes.',
    mechanism:
      'Anglo-American criminal law presupposes a folk-psychological capacity model (did the defendant form mens rea and possess minimal capacity for rational comprehension and control?); because *every* act has brain causes, neuroimaging is legally relevant only when tightly linked to functional rational impairment—rarely settling responsibility on scans alone.',
    nuanceAndEdgeCases:
      'Rare dramatic lesion cases (e.g., Burns & Swerdlow’s 2003 orbitofrontal tumor patient with sudden reversible pedophilic impulses) show *when* neurobiology genuinely informs mitigation—precisely because dramatic behavioral loss of control accompanied the lesion.',
    argueAndTeachPlaybook:
      'Expose the Fundamental Psycholegal Error in one sentence: "Causation is not compulsion, and physical difference on a scan is not automatically behavioral incapacity."',
    linkedConceptIds: ['neuro-roskies-mechanism-determinism', 'neuro-somatic-marker-vmpfc', 'neuro-reverse-inference'],
    linkedSuiteIds: ['applied-philosophy', 'ethics', 'political-philosophy'],
    primarySource: 'Stephen J. Morse, "Brain Overclaim Syndrome and Criminal Responsibility" (Ohio State Journal of Criminal Law, 2006)',
    recallAnchor: 'Every act has brain causes; legal excuse requires impaired rational capacity, not just an abnormal scan.',
  },
];
