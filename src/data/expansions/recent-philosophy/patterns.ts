import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
} from '../../../types/philosophy';

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Normative Space vs. Causal Mechanism Dichotomy',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    mechanics:
      'Post-1950 analytic epistemology repeatedly exposes category errors that confuse empirical/causal triggers (retinal hits, neural firings, finite speaking dispositions) with normative standards of justification, meaning, and inference.',
    canonicalExamples: [
      'Sellars: sensory episodes cause reports without standing in the logical space of reasons',
      'Kripke: finite behavioral dispositions fail to explain the normativity of "+ vs. quus"',
      'Brandom: reliable parrot responses lack inferential deontic commitments',
    ],
    recognitionCue:
      'Whenever an argument tries to derive "justified" or "correct" directly from brain states, causal triggers, or statistical habits.',
    teachingHook:
      'Ask: "Does a thermometer *justify* a weather forecast, or merely *cause* a dial reading?"',
    linkedConceptIds: ['sellars-given-space-reasons', 'brandom-inferentialism', 'kripkenstein-skeptical-solution'],
  },
  {
    name: 'Anti-Cartesian Inversion of Outer and Inner Authority',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    mechanics:
      'Rather than starting from indubitable solitary inner impressions to reconstruct the external world, recent thinkers make public language, physical environments, and worldly factive states foundational to inner self-knowledge.',
    canonicalExamples: [
      'Wittgenstein §258: private sensation signs collapse without public criteria',
      'Sellars’s Myth of Jones: inner thoughts enter via theory modeled on public speech',
      'Strawson’s P-predicates: self-ascribing pain presupposes other-ascription criteria',
    ],
    recognitionCue:
      'Look for arguments moving from *public/external* mastery inward to *first-person* awareness instead of Cartesian inward-to-outward.',
    teachingHook:
      'Remind learners: "Inner life isn’t a hidden stage first; we learn to read ourselves using shared public language."',
    linkedConceptIds: ['sellars-myth-of-jones', 'strawson-descriptive-metaphysics', 'williamson-knowledge-first'],
  },
  {
    name: 'Margin-for-Error & Sorites Breakdown of Transparency',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    mechanics:
      'Safety constraints across continuous imperceptible transitions demonstrate that no non-trivial cognitive state can be guaranteed transparently self-knowable whenever it occurs.',
    canonicalExamples: [
      'Williamson’s Mr. Davis cold-to-warm anti-luminosity chain',
      'McDowell vs. Cartesianism on fallible perceptual openness',
    ],
    recognitionCue:
      'A step-by-step Sorites chain over indistinguishable milliseconds used to refute "if P obtains, you can always know P obtains."',
    teachingHook:
      'Use the freezing-to-noon temperature ramp to show fallibility reaches all the way inside introspection.',
    linkedConceptIds: ['williamson-knowledge-first', 'mcdowell-second-nature'],
  },
  {
    name: 'Externalist Splitting of Narrow Brain States from Truth-Conditions',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    mechanics:
      'Holding molecular brain history and internal consciousness identical across two worlds or linguistic communities shifts what a speaker means and thinks whenever external nature or expert usage differs.',
    canonicalExamples: [
      'Putnam’s Twin Earth: H₂O vs. XYZ fixes "water" extension externally',
      'Burge’s Arthritis case: communal deference alters thigh-pain belief content',
      'Kripke’s Gödel/Schmidt case: causal chain outvotes mistaken internal descriptions',
    ],
    recognitionCue:
      'Twin thought experiments keeping internal brain molecules identical while altering external chemistry or dictionary norms.',
    teachingHook:
      'Repeat Putnam’s punchline: "Cut the pie any way you like, meanings just ain’t in the head."',
    linkedConceptIds: ['putnam-twin-earth-externalism', 'burge-social-externalism', 'kripke-rigidity-necessity'],
  },
  {
    name: 'Pragmatic Force vs. Truth-Conditional Semantics Separation',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    mechanics:
      'Apparent logical paradoxes or presupposition breakdowns in ordinary conversation resolve cleanly once conventional force, conversational implicature, or speaker-reference is separated from bare literal semantics.',
    canonicalExamples: [
      'Austin: illocutionary convention vs. perlocutionary causal persuasion',
      'Grice: cancellable implicature saving classical inclusive "or" and "and"',
      'Kripke vs. Donnellan: speaker’s reference diverging from semantic reference',
    ],
    recognitionCue:
      'Puzzles where a sentence sounds weird or misleading even though its literal logic remains true (or vice versa).',
    teachingHook:
      'Ask: "Is this sentence literally *false*, or did the speaker simply *implicate* or *misfire* pragmatically?"',
    linkedConceptIds: ['austin-speech-acts', 'grice-implicature-meaning', 'donnellan-referential-attributive'],
  },
  {
    name: 'Ordinary Grammar Dissolving Skeptical & Essentialist Illusions',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    mechanics:
      'Problems that appear deeply metaphysical ("What hidden essence unites all games?", "How can I prove I have hands?") dissolve when philosophers inspect the practical grammar and context-bound uses of words.',
    canonicalExamples: [
      'Wittgenstein §§1–67: toolbox of language-games & family resemblance',
      'Strawson (1950): sentences don’t refer—speakers presuppose existence in context',
      'Wittgenstein On Certainty: Moorean truisms serve as ungrounded hinges',
    ],
    recognitionCue:
      'Resolving a grand metaphysical standoff by noticing philosophers misused an ordinary term outside its working language-game.',
    teachingHook:
      'Quote Wittgenstein’s rule: "Don’t think—look!" at how the word actually earns its living in human practices.',
    linkedConceptIds: ['wittgenstein-augustinian-ostension', 'wittgenstein-aspect-seeing', 'strawson-referring-presupposition'],
  },
  {
    name: 'Actual-Sequence Agency Without Metaphysical Leaps',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    mechanics:
      'Moral accountability and autonomous personhood are grounded in the internal structure and reasons-responsiveness of the agent’s actual causal pathway rather than requiring libertarian counterfactual forks.',
    canonicalExamples: [
      'Frankfurt cases: idle Black neurochip preserves Jones’s responsibility without PAP',
      'Fischer & Ravizza: guidance control via owned moderately reasons-responsive mechanism',
      'Frankfurt wholeheartedness & volitional necessity stopping desire regress',
    ],
    recognitionCue:
      'Scenarios with locked doors or covert neural monitors where the agent acts entirely for their own endorsed reasons.',
    teachingHook:
      'Use the driver’s-ed dual-control car: steering thoughtfully down your lane grants accountability even if a hidden brake blocked turns.',
    linkedConceptIds: ['frankfurt-pap-volitions', 'fischer-guidance-control', 'frankfurt-wholeheartedness-caring'],
  },
  {
    name: 'Dissolving Ego Boundaries Into Graded Moral Continuity',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    mechanics:
      'Replacing indivisible soul-egos with overlapping psychological Relation R explains both branching survival puzzles and why personal prudence blurs smoothly into interpersonal ethics.',
    canonicalExamples: [
      'Parfit’s "My Division": double hemisphere transplant beats death without 1-to-1 identity',
      'Parfit’s "Russian Nobleman": distant future selves resemble strangers psychologically',
      'Branch-Line Teletransporter: Mars survival matters despite Earth body dying',
    ],
    recognitionCue:
      'Thought experiments splitting brains, copying minds, or comparing distant life-stages across decades.',
    teachingHook:
      'Show how weakening deep personal boundaries makes Parfit feel *liberated* rather than terrified of death.',
    linkedConceptIds: ['parfit-relation-r-nonidentity', 'parfit-fission-teletransportation'],
  },
  {
    name: 'Tension Between Impartial Aggregation and Separate Persons',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    mechanics:
      'Post-1970 normative ethics repeatedly pushes back against utilitarian sum-maximization by defending the moral integrity, projects, and non-aggregable complaints of each distinct person.',
    canonicalExamples: [
      'Rawls: utilitarianism fails to take seriously the distinction between persons',
      'Williams: negative responsibility alienates agents from integrity & ground projects',
      'Scanlon: World Cup transmitter case rejects summing millions of trivial pleasures against torture',
    ],
    recognitionCue:
      'Critiques showing an ethical rule sacrifices one individual’s deep burden solely to boost diffuse aggregate totals.',
    teachingHook:
      'Contrast "One giant cosmic pleasure bucket" (Utilitarianism) with "Every person holds an individual veto against unbearable sacrifice" (Contractualism/Rawls).',
    linkedConceptIds: ['williams-internal-reasons', 'scanlon-contractualism', 'rawls-justice-fairness'],
  },
  {
    name: 'Procedural Neutrality & Reasonable Pluralism Strategy',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    mechanics:
      'Facing irreconcilable religious and metaphysical worldviews under free institutions, post-Rawlsian political theory shifts justification from single comprehensive truths to fair shared procedures and public reasons.',
    canonicalExamples: [
      'Rawls’s Political Liberalism: freestanding overlapping consensus via public reason',
      'Habermas’s Discourse Principle (D) & co-originality of rights and democracy',
      'Sen’s comparative justice reducing manifest injustices without single utopia',
    ],
    recognitionCue:
      'Arguments bracketing deep metaphysical/religious truth claims to construct mutually justifiable coercive laws.',
    teachingHook:
      'Compare comprehensive philosophy (arguing which religion is true) with political liberalism (building constitutional rules all reasonable faiths can sign).',
    linkedConceptIds: ['rawls-political-liberalism', 'habermas-discourse-co-originality', 'sen-capability-approach'],
  },
  {
    name: 'Historical Process vs. Snapshot Patterning in Distributive Justice',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    mechanics:
      'Major debates turn on whether justice inspects a snapshot pattern of holdings at one moment or audits the historical fairness of acquisitions, conversions, and structural institutions over time.',
    canonicalExamples: [
      'Nozick’s Wilt Chamberlain: free transfers destroy any fixed end-state pattern',
      'Sen’s Capability Approach: identical resource snapshots hide unequal conversion freedom',
      'Fraser: affirmative snapshot fixes vs. deep structural transformation',
    ],
    recognitionCue:
      'Distinguish "Who owns what right now?" from "How did holdings arise, and what substantive freedoms do they yield?"',
    teachingHook:
      'Sketch a balance sheet (time-slice) beside a video recording (historical process) and a wheelchair ramp check (capability conversion).',
    linkedConceptIds: ['nozick-entitlement-wilt', 'sen-capability-approach', 'fraser-honneth-recognition'],
  },
  {
    name: 'System Imperatives Hollowing Out Symbolic Solidarity',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    mechanics:
      'Third-generation critical theory diagnoses crises where quantitative administrative power, market commodification, or distorted recognition norms invade spheres dependent on unforced communicative care.',
    canonicalExamples: [
      'Habermas: monetization & juridification colonizing schools and families',
      'Honneth: pathologies of invisibility across love, legal respect, and social esteem',
      'Fraser: dual-axis maldistribution and status misrecognition blocking participatory parity',
    ],
    recognitionCue:
      'Cases where bureaucratic efficiency or market pricing destroys trust rather than merely producing unfair income.',
    teachingHook:
      'Ask what happens when a hospital or classroom optimizes solely for billing codes or test rankings.',
    linkedConceptIds: ['habermas-system-colonization', 'fraser-honneth-recognition'],
  },
  {
    name: 'Productive Subjectivation Over Sovereign Prohibition',
    subfield: 'Genealogy, Deconstruction & Feminist Performativity',
    mechanics:
      'Genealogical and feminist critique flips common political intuition: modern power dominates primarily by classifying, measuring, inciting confession, and shaping normal identities—not merely by saying "No."',
    canonicalExamples: [
      'Foucault: 19th-century psychiatry inventing "the homosexual" as an inner species',
      'Foucault: Bentham’s Panopticon producing self-policing inmates',
      'Butler: regulatory heterosexual matrices materializing binary sexed bodies',
    ],
    recognitionCue:
      'Look for mechanisms that manufacture categories, diagnoses, or desired ideals rather than passing bans.',
    teachingHook:
      'Contrast a medieval tollgate ("Stop!") with a wellness app tracking sleep, weight, and productivity ("Optimize yourself!").',
    linkedConceptIds: ['foucault-repressive-biopower', 'foucault-governmentality-self', 'butler-bodies-grievability'],
  },
  {
    name: 'Double-Gesture Deconstruction & Citational Subversion',
    subfield: 'Genealogy, Deconstruction & Feminist Performativity',
    mechanics:
      'When strict binary hierarchies claim an uncontaminated origin (speech over writing, biological sex over cultural gender), exposing structural iterability reveals the marginalized "copy" already enables the "original" and permits subversive drift.',
    canonicalExamples: [
      'Derrida: writing/iterability already constitutive inside living spoken promises',
      'Butler: drag and non-normative repetition exposing heterosexuality as imitative copy without original',
    ],
    recognitionCue:
      'Arguments showing "natural original A" silently depends on "artificial secondary B" to function at all.',
    teachingHook:
      'Always track BOTH steps: flip the hierarchy first, then dissolve the illusion of a pure unmediated origin.',
    linkedConceptIds: ['derrida-differance-logocentrism', 'derrida-iterability-context', 'butler-bodies-grievability'],
  },
  {
    name: 'Structural Epistemic Harm & Ameliorative Conceptual Rescue',
    subfield: 'Genealogy, Deconstruction & Feminist Performativity',
    mechanics:
      'Recent feminist analytic philosophy translates structural exclusion into precise epistemic deficits and reconstructs contested social definitions to equip subordinated knowers.',
    canonicalExamples: [
      'Fricker: testimonial prejudice and hermeneutical vocabulary gaps',
      'Haslanger: ameliorative definitions of "woman" and "race" targeting hierarchy',
    ],
    recognitionCue:
      'Cases where a speaker isn’t merely disbelieved accidentally, or lacks a public word for an experience of systemic harm.',
    teachingHook:
      'Compare lacking a microphone (testimonial suppression) with lacking the vocabulary on the printed ballot (hermeneutical gap).',
    linkedConceptIds: ['fricker-epistemic-injustice', 'haslanger-ameliorative-inquiry'],
  },
  {
    name: 'Charity & Distal Triangulation Blocking Radical Relativism',
    subfield: 'Radical Translation, Interpretation & Anti-Skepticism',
    mechanics:
      'Because attributing beliefs and translating words are mutually interdependent equations, making strangers intelligible requires locking speaker, interpreter, and shared external reality into agreement on most basic truths.',
    canonicalExamples: [
      'Davidson: Principle of Charity as precondition for noticing real disagreement',
      'Davidson: dissolving the Third Dogma of conceptual schemes vs. neutral content',
      'Davidson: triangulation fixing distal stimulus causes over proximal nerves',
    ],
    recognitionCue:
      'Claims that two cultures inhabit "totally untranslatable worlds"—refuted by asking how we could tell their sounds are even language.',
    teachingHook:
      'Use Davidson’s rule: "Disagreement is only visible against a massive backdrop of shared truth."',
    linkedConceptIds: ['davidson-coherence-charity', 'davidson-third-dogma', 'davidson-swampman-externalism'],
  },
  {
    name: 'Semantic Externalism Turned Into Anti-Skeptical Self-Refutation',
    subfield: 'Radical Translation, Interpretation & Anti-Skepticism',
    mechanics:
      'Radical skeptical scenarios that cut all causal history with real objects backfire semantically by stripping the skeptic’s own words of reference to real vats, schemes, or grounds for doubt.',
    canonicalExamples: [
      'Putnam (1981): lifelong BIVs refer to vat-images, making "I am a BIV" false',
      'Wittgenstein On Certainty: universal doubt dismantles the very hinges making doubt intelligible',
      'Stroud (1968/1984): diagnostic caution over hidden verificationist bridges',
    ],
    recognitionCue:
      'Arguments showing the skeptic’s hypothesis destroys the linguistic or conceptual resources needed to state the hypothesis.',
    teachingHook:
      'Ask: "If you sawed off every branch below you (hinges / causal reference), what word could even mean *branch* when you yell \'I doubt branches exist!\'?"',
    linkedConceptIds: ['putnam-brains-vat', 'wittgenstein-hinge-certainty', 'stroud-skepticism-transcendental'],
  },
  {
    name: 'Scope & Rigidity Untangling Modal Opacity Puzzles',
    subfield: 'Analytic Metaphysics, Modality & Post-Analytic Synthesis',
    mechanics:
      'Apparent failures of substitutivity and contradictions in modal or intentional contexts dissolve once rigid designation is separated from definite description scope (*de re* vs. *de dicto*).',
    canonicalExamples: [
      'Marcus & Kripke vs. Quine: "9" (rigid) vs. "the number of planets" (non-rigid description)',
      'Kripke Lecture III: "Heat" (contingent sensory reference-fixer) vs. "Pain" (rigid feel)',
    ],
    recognitionCue:
      'Puzzles where substituting co-referring expressions flips a necessary truth into a contingency.',
    teachingHook:
      'Ask: "Are we saying *of that thing itself* it must be F (*de re*), or merely saying the *sentence* must be true (*de dicto*)?"',
    linkedConceptIds: ['marcus-kripke-de-re-modality', 'kripke-natural-kinds-epistemic', 'kripke-essentialism-zombies'],
  },
  {
    name: 'Causal Closure Squeezing Non-Reductive Physicalism',
    subfield: 'Analytic Metaphysics, Modality & Post-Analytic Synthesis',
    mechanics:
      'Combining physicalism’s causal completeness with distinct irreducible mental properties creates a recurring architectural squeeze: either reduce higher-level properties or watch lower-level realizers steal all causal credit.',
    canonicalExamples: [
      'Davidson’s Anomalous Monism (token identity, no strict mental laws) provoking epiphenomenalism worry',
      'Kim’s Causal Exclusion squeezing non-reductive supervenient mental states',
      'Sellars’s stereoscopic challenge reconciling manifest personhood with microphysics',
    ],
    recognitionCue:
      'Triads combining (1) microphysical closure, (2) mental efficacy, and (3) non-identity/anti-reductionism.',
    teachingHook:
      'Show how Kim’s Exclusion square forces non-reductive physicalists to fight either on *Proportionality* (Yablo) or *Subset Realization* (Shoemaker).',
    linkedConceptIds: ['davidson-anomalous-monism', 'kim-causal-exclusion', 'sellars-manifest-scientific'],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'logic',
    targetSuiteTitle: 'Logic & Hetuvidya',
    bridgeConcept: 'Quantified Modal Logic, Tarskian Truth & Inferentialism',
    structuralParallel:
      'Kripke’s possible-world semantics, Marcus’s *de re* quantification, Davidson’s T-sentences, and Brandom’s inferentialism turn formal logic directly into engines of metaphysics and meaning.',
    keyContrast:
      'Classical logic treats quantifiers and rules extensionally or purely formally; Kripke introduces rigid *de re* accessibility while Brandom prioritizes material inference over formal validity.',
    teachingBridge:
      'Show students how Quine’s "number of planets" puzzle sits squarely at the intersection of formal modal syntax and natural-kind metaphysics.',
  },
  {
    targetSuiteId: 'ethics',
    targetSuiteTitle: 'Ethics & Metaethics',
    bridgeConcept: 'Contractualism, Moral Luck, Non-Naturalism & Internal Reasons',
    structuralParallel:
      'Scanlon’s reasonable rejection, Parfit’s Triple Theory, Williams’s ground projects and moral luck, and Anscombe’s virtue revival redefine post-1950 normative and metaethical theory.',
    keyContrast:
      'Early analytic metaethics centered narrowly on emotivism/prescriptivism; post-1970 ethics returned forcefully to substantive normative architecture (Rawls, Parfit, Scanlon).',
    teachingBridge:
      'Trace Parfit’s arc from dissolving personal identity in 1984 to rescuing objective moral convergence in 2011.',
  },
  {
    targetSuiteId: 'political-philosophy',
    targetSuiteTitle: 'Political Philosophy',
    bridgeConcept: 'Justice as Fairness, Entitlement, Capabilities & Deliberative Law',
    structuralParallel:
      'Rawls’s Original Position and Public Reason, Nozick’s Wilt Chamberlain entitlement, Sen’s Capabilities, and Habermas’s co-originality anchor the core canon of contemporary political theory.',
    keyContrast:
      'Recent Philosophy situates these political frameworks beside post-1950 epistemic and post-structuralist critiques (Rorty, Foucault, Derrida, Butler) rather than purely within state-theory debates.',
    teachingBridge:
      'Pair the Rawls-Habermas 1995 debate with Foucault’s governmentality lectures to compare procedural legitimacy against genealogical critique.',
  },
  {
    targetSuiteId: 'philosophy-of-mind',
    targetSuiteTitle: 'Philosophy of Mind',
    bridgeConcept: 'Anomalous Monism, Causal Exclusion & Semantic Externalism',
    structuralParallel:
      'Davidson’s token physicalism, Kim’s supervenience/exclusion problem, Putnam/Burge content externalism, and Sellars’s Myth of Jones constitute central pillars of modern philosophy of mind.',
    keyContrast:
      'Here mental causation and content externalism are explicitly anchored back to Quinean holism, Kripkean modality, and linguistic rule-following.',
    teachingBridge:
      'Show how Tyler Burge’s "arthritis" case converts a semantic observation directly into an anti-individualist revolution in philosophy of mind.',
  },
  {
    targetSuiteId: 'consciousness-studies',
    targetSuiteTitle: 'Consciousness Studies',
    bridgeConcept: 'Kripke’s Modal Argument, Nagel’s Subjectivity & Private Language',
    structuralParallel:
      'Kripke’s anti-physicalist distinction between heat and pain in Lecture III and Nagel’s subjective-objective polarity directly birthed contemporary conceivability and explanatory-gap debates.',
    keyContrast:
      'While Chalmers pushes Kripke toward property dualism/panpsychism, Wittgenstein’s Beetle-in-a-Box and Sellars’s Myth of Jones warn against treating qualia as private self-intimating givens.',
    teachingBridge:
      'Put Kripke’s Pain ≠ C-fibers modal argument right next to Wittgenstein’s §293 Beetle in a Box for maximum seminar tension.',
  },
  {
    targetSuiteId: 'philosophy-of-science',
    targetSuiteTitle: 'Philosophy of Science',
    bridgeConcept: 'Duhem-Quine Holism, Scientific Image & Natural Kind Essences',
    structuralParallel:
      'Quine’s underdetermination/holism, Sellars’s scientific realism ("manifest vs. scientific image"), and Kripke-Putnam micro-structural essences shape post-positivist philosophy of science.',
    keyContrast:
      'While Quine’s holism inspired anti-realist/relativist readings (via Kuhn), Kripke and Putnam revived robust realist reference to hidden natural kinds across paradigm shifts.',
    teachingBridge:
      'Compare Quine’s pragmatic web adjustments with Kuhn’s paradigms and Putnam’s causal stability of scientific terms like "electron."',
  },
  {
    targetSuiteId: 'philosophical-schools',
    targetSuiteTitle: 'Philosophical Schools',
    bridgeConcept: 'Ordinary Language, Neo-Pragmatism, Critical Theory & Post-Structuralism',
    structuralParallel:
      'Rorty’s neo-pragmatism, Frankfurt School communicative/recognition theory, and French deconstruction/genealogy directly cross-pollinate twentieth-century school traditions.',
    keyContrast:
      'Recent Philosophy pairs late-analytic semantics (Davidson, Kripke, Williamson) dynamically against continental post-structuralism (Derrida, Foucault, Butler).',
    teachingBridge:
      'Show how Rorty deliberately fuses Dewey, Wittgenstein, Sellars, Heidegger, and Derrida into anti-foundationalist neo-pragmatism.',
  },
  {
    targetSuiteId: 'western-philosophy',
    targetSuiteTitle: 'Western Philosophy',
    bridgeConcept: 'Kantian Transcendental Echoes in Strawson, Sellars, Rawls & Habermas',
    structuralParallel:
      'Mid- and late-twentieth-century thinkers repeatedly "detranscendentalized" Kant: Strawson’s descriptive categories, Sellars’s normative spontaneity, Rawls’s veil constructivism, and Habermas’s communicative universalization.',
    keyContrast:
      'Instead of timeless synthetic a priori faculties inside a solitary transcendental ego, post-1950 neo-Kantians relocate conditions of possibility into public language, history, and discourse.',
    teachingBridge:
      'Map the four twentieth-century heirs of Kant: Strawson (descriptive metaphysics), Sellars/McDowell (conceptual experience), Rawls (political constructivism), Habermas (intersubjective speech).',
  },
  {
    targetSuiteId: 'axiology',
    targetSuiteTitle: 'Axiology',
    bridgeConcept: 'Population Axiology, Mere Addition & Non-Natural Normativity',
    structuralParallel:
      'Parfit’s Part IV Repugnant Conclusion, Mere Addition Paradox, and late defense of irreducible value in On What Matters directly drive contemporary formal axiology.',
    keyContrast:
      'Rather than classical intrinsic-value lists (Moore/Ross), Parfit stresses structural aggregation impossibilities across changing future lives.',
    teachingBridge:
      'Connect Parfit’s Mere Addition Paradox directly to Sen’s capability critiques of pure utility maximization.',
  },
  {
    targetSuiteId: 'emerging-philosophy',
    targetSuiteTitle: 'Emerging Fields',
    bridgeConcept: 'Non-Identity, Conceptual Engineering, Expertise & Grounding',
    structuralParallel:
      'Parfit’s Non-Identity anchors climate and longtermist ethics; Haslanger and Cappelen grow directly out of Kripke-Putnam externalism and feminist critique; Williamson shapes X-Phi’s expertise debate.',
    keyContrast:
      'Recent Philosophy establishes the foundational texts (1950–2007) whose puzzles Emerging Fields radicalize through empirical surveys, existential risk math, and digital ontology.',
    teachingBridge:
      'Show students that "Emerging Fields" is literally the direct 21st-century sequel to Quine, Kripke, Parfit, Williamson, and Haslanger.',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'dist-rec-duhem-quine',
    trapName: 'Duhem = Quine Holism Collapse',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    severity: 'Subtle',
    confusedPair: 'Pierre Duhem’s restricted physics holism vs. Quine’s unrestricted semantic-logical holism',
    whySmartLearnersFallForIt:
      'Textbooks routinely package both under the hyphenated label "the Duhem-Quine thesis."',
    exactDistinction:
      'Duhem (1906) argued auxiliary hypotheses prevent isolated falsification specifically within *physics* while sparing math, logic, and commonsense observation; Quine ("Two Dogmas", 1951) extends holism globally to logic, mathematics, and meaning itself.',
    primarySourceDisproof:
      'Quine explicitly contrasts his global web ("Two Dogmas" §6) with Duhem’s physics-only scope in his 1951 footnote and later essays.',
    quickDiagnosticTest:
      'Ask: "Can empirical physics pressure force revising logical laws like excluded middle?" Duhem: No. Quine: Yes, in principle.',
    argueToExposeIt:
      'Point out that treating Duhem and Quine as identical erases Quine’s specific attack on the First Dogma (analyticity in logic and math).',
  },
  {
    id: 'dist-rec-quine-normativity',
    trapName: 'Naturalized Epistemology = Pure Relativism Trap',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    severity: 'Classic',
    confusedPair: 'Quine’s descriptive-instrumental naturalism vs. Epistemic anything-goes relativism',
    whySmartLearnersFallForIt:
      'Replacing philosophical justification with empirical psychology sounds like reducing truth to social whim.',
    exactDistinction:
      'Quine remains a staunch scientific realist who keeps normativity as *instrumental engineering* ("how best to predict sensory checkpoints"): science tests beliefs rigorously against observation even without Carnapian foundational guarantees.',
    primarySourceDisproof:
      'Quine, *Pursuit of Truth* (1990), Ch. 1: normativity survives inside naturalized epistemology as technological means-ends guidance toward predictive truth.',
    quickDiagnosticTest:
      'Ask whether Quine rejects objective scientific testing or only *first-philosophy* foundationalist deduction.',
    argueToExposeIt:
      'Contrast Kim’s sharp objection (normativity lacks intrinsic categorical force in psychology) with Quine’s engineering defense—showing Quine never surrendered scientific objectivity.',
  },
  {
    id: 'dist-rec-sellars-idealism',
    trapName: 'Anti-Givenness = Anti-Realism Confusion',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    severity: 'Subtle',
    confusedPair: 'Rejecting the epistemic Given vs. Denying external mind-independent physical reality',
    whySmartLearnersFallForIt:
      'Attacking "direct sensory givens" sounds superficially like linguistic idealism.',
    exactDistinction:
      'Sellars is a robust *scientific realist*: raw physical sensations causally constrain us constantly, yet *epistemic justification* requires conceptual articulation inside the space of reasons.',
    primarySourceDisproof:
      'Sellars, "Empiricism and the Philosophy of Mind" (1956), §§38–45 & "Scientific Image" (1962): "science is the measure of all things, of what is that it is."',
    quickDiagnosticTest:
      'Does the view deny causal outer impact (idealism) or deny non-conceptual *epistemic premises* (Sellars)?',
    argueToExposeIt:
      'Cite Sellars’s *scientia mensura* dictum—hardly the motto of an idealist!',
  },
  {
    id: 'dist-rec-williamson-jtb',
    trapName: 'Knowledge-First = Unanalyzable Mystery Confusion',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    severity: 'Subtle',
    confusedPair: 'Unanalyzable primitive mental state vs. Uninformative or arbitrary concept',
    whySmartLearnersFallForIt:
      'After decades of post-Gettier definitions, refusing to decompose knowledge feels like dodging the puzzle.',
    exactDistinction:
      'Williamson treats knowledge as structurally parallel to *seeing* or *color*: irreducibly factive yet governed by rich formal constraints—necessary conditions (belief, truth, safety), `E = K` evidence identity, and norms of assertion.',
    primarySourceDisproof:
      'Timothy Williamson, *Knowledge and Its Limits* (2000), Chs. 1 & 9–11 ("Knowledge explains evidence and action").',
    quickDiagnosticTest:
      'Check if a theory leaves knowledge unconstrained (mystery) or uses knowledge *itself* as the explanatory primitive for evidence and assertion (Williamson).',
    argueToExposeIt:
      'Flip the burden: ask the JTB defender to produce a single counterexample-free reductive formula after 60 years of failure!',
  },
  {
    id: 'dist-rec-mcdowell-brandom',
    trapName: 'Pittsburgh School Monolith Fallacy',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    severity: 'Lethal',
    confusedPair: 'McDowell’s conceptualist perceptual empiricism vs. Brandom’s non-experiential inferentialism',
    whySmartLearnersFallForIt:
      'Both are famously branded "Pittsburgh School neo-Sellarsians."',
    exactDistinction:
      'McDowell insists passive *experience* itself holds conceptual content providing rational openness to the world; Brandom famously treats "experience" as an unnecessary middleman, grounding content purely in social inferential scorekeeping and reliable causal triggers.',
    primarySourceDisproof:
      'Brandom, *Articulating Reasons* (2000) ("I have no use for the word \'experience\'") vs. McDowell, *Mind and World* (1994).',
    quickDiagnosticTest:
      'Does perceptual *experience* play a constitutive rational role (McDowell) or drop out between causal reliability and linguistic inference (Brandom)?',
    argueToExposeIt:
      'Highlight their own published exchange: McDowell accuses Brandom of Davidsonian frictionlessness; Brandom accuses McDowell of lingering empiricism.',
  },
  {
    id: 'dist-rec-wittgenstein-behaviorism',
    trapName: 'Wittgenstein = Behaviorist Eliminativism Trap',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    severity: 'Classic',
    confusedPair: 'Rejecting private inner naming criteria vs. Denying inner pain or mental life exists',
    whySmartLearnersFallForIt:
      'Saying "an inner process stands in need of outward criteria" sounds like reducing pain to wincing behavior.',
    exactDistinction:
      'In *PI* §§304–308, Wittgenstein explicitly rejects behaviorism: pain is *not* a nothing, nor merely groaning—rather, our *grammar* for sensation words depends on public criteria rather than private inner pointing.',
    primarySourceDisproof:
      'Wittgenstein, *Philosophical Investigations* (1953), §304: "It is not a Something, but not a Nothing either!" and §307 ("Are you not really a behaviorist in disguise?").',
    quickDiagnosticTest:
      'Is the claim ontological ("no conscious pain exists") or grammatical ("a word’s meaning needs public criteria, not private ostension")?',
    argueToExposeIt:
      'Read *PI* §304 aloud—Wittgenstein expressly condemns reducing sensation to nothing as well as reifying it into a private beetle.',
  },
  {
    id: 'dist-rec-austin-constative',
    trapName: 'Performative vs. Constative Survival Illusion',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    severity: 'Subtle',
    confusedPair: 'Austin’s early provisional split vs. His mature unified speech-act theory',
    whySmartLearnersFallForIt:
      'Lectures I–V build up the dramatic contrast between saying-truths (constatives) and doing-acts (performatives).',
    exactDistinction:
      'In Lectures VIII–XI of *How to Do Things with Words*, Austin deliberately *collapses* the binary: stating a fact is *itself* an illocutionary act subject to felicity conditions alongside truth—replacing the split with locution/illocution/perlocution.',
    primarySourceDisproof:
      'J.L. Austin, *How to Do Things with Words* (1962), Lectures VII–XI.',
    quickDiagnosticTest:
      'Ask: "Does mature Austin think asserting \'The cat is on the mat\' lacks illocutionary force?" Answer: No—asserting *is* an illocutionary act.',
    argueToExposeIt:
      'Note that stopping at Lecture II mistakes Austin’s opening foil for his finished theory.',
  },
  {
    id: 'dist-rec-grice-entailment',
    trapName: 'Implicature vs. Semantic Entailment Blur',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    severity: 'Subtle',
    confusedPair: 'Conversational implicature vs. Logical/semantic entailment',
    whySmartLearnersFallForIt:
      'Both convey information reliably inferred by ordinary listeners.',
    exactDistinction:
      'Semantic entailment cannot be negated without contradiction ("She is a vixen, though not female" is absurd), whereas conversational implicature is explicitly *cancellable* ("She has three kids—in fact four") and calculable from cooperative maxims.',
    primarySourceDisproof:
      'H.P. Grice, "Logic and Conversation" (1975) & "Further Notes on Logic and Conversation" (1978).',
    quickDiagnosticTest:
      'Apply the *Cancellation Test*: add "—actually, [negation of implied claim]" and see if logical contradiction arises.',
    argueToExposeIt:
      'Test "Some students passed—in fact, all did" (coherent implicature cancel) vs. "All students passed—in fact, some failed" (semantic contradiction).',
  },
  {
    id: 'dist-rec-putnam-burge',
    trapName: 'Putnam = Burge Externalism Collapse',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    severity: 'Lethal',
    confusedPair: 'Physical natural-kind externalism (Putnam) vs. Social-linguistic anti-individualism (Burge)',
    whySmartLearnersFallForIt:
      'Both show internal brain states underdetermine mental/semantic content.',
    exactDistinction:
      'Putnam’s Twin Earth swaps the *microphysical nature* (H₂O vs. XYZ) while keeping English intuitions constant; Burge’s Arthritis case holds *physical body and world* fixed while swapping *community linguistic usage* over an artifactual/medical term.',
    primarySourceDisproof:
      'Putnam (1975) vs. Tyler Burge, "Individualism and the Mental" (1979) ("Arthritis" and "Sofa" cases).',
    quickDiagnosticTest:
      'Check what changes across the twin worlds: hidden chemistry (Putnam) or community dictionary conventions (Burge)?',
    argueToExposeIt:
      'Ask why Burge chose "arthritis" (a syndrome, not an atomic chemical element)—precisely to prove social norms shape non-natural-kind thoughts.',
  },
  {
    id: 'dist-rec-donnellan-kripke',
    trapName: 'Donnellan Ambiguity vs. Kripke Pragmatic Reply Blur',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    severity: 'Lethal',
    confusedPair: 'Semantic ambiguity of definite descriptions (Donnellan) vs. Semantic/speaker’s reference split (Kripke)',
    whySmartLearnersFallForIt:
      'Both agree the speaker successfully talks about the man holding water in a martini glass.',
    exactDistinction:
      'Donnellan argued definite descriptions exhibit a *semantic* (or near-semantic) duality between referential and attributive truth-conditions; Kripke (1977) defended Russell’s unified semantics by classifying referential success as purely *pragmatic speaker’s reference* diverging from *semantic reference*.',
    primarySourceDisproof:
      'Keith Donnellan (1966) vs. Saul Kripke, "Speaker’s Reference and Semantic Reference" (Midwest Studies, 1977).',
    quickDiagnosticTest:
      'Ask: "If the speaker says \'Her husband is kind\' to mean the secret lover, is the sentence itself *true* or merely *communicating* a true speaker-belief?"',
    argueToExposeIt:
      'Run Kripke’s *general* test: even proper names ("Smith" mistaken for "Jones") diverge in speaker vs. semantic reference without semantic ambiguity!',
  },
  {
    id: 'dist-rec-strawson-excuse',
    trapName: 'Strawson Excuse vs. Exemption Collapse',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    severity: 'Subtle',
    confusedPair: 'Type-1 Excuses ("pushed/ignorant") vs. Type-2 Exemptions ("severe delusion/infancy")',
    whySmartLearnersFallForIt:
      'Both block moral blame in a particular situation.',
    exactDistinction:
      'An *excuse* leaves the person inside the moral community as a full agent while showing their act wasn’t ill-willed ("he didn’t see me"); an *exemption* temporarily or permanently suspends the participant stance altogether toward an incapacitated subject ("he is clinically schizophrenic").',
    primarySourceDisproof:
      'P.F. Strawson, "Freedom and Resentment" (1962), Section IV.',
    quickDiagnosticTest:
      'Does the plea defend this *specific action* ("accident") or suspend treating the actor as a *moral participant* ("incapacitated")?',
    argueToExposeIt:
      'Show why determinism cannot turn all humanity into Type-2 *exemptions*—exemption presupposes contrasting normal agency.',
  },
  {
    id: 'dist-rec-frankfurt-freedom',
    trapName: 'Freedom of Action = Freedom of Will Trap',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    severity: 'Classic',
    confusedPair: 'Acting as one desires (freedom of action) vs. Having the will one wants (freedom of will)',
    whySmartLearnersFallForIt:
      'Classical Humean compatibilists defined freedom simply as "doing what you want without external chains."',
    exactDistinction:
      'Frankfurt’s *unwilling addict* acts unimpeded on their strongest craving (possessing freedom of action) yet acts against their own second-order volition—lacking *freedom of the will* (having the will one wants to have).',
    primarySourceDisproof:
      'Harry Frankfurt, "Freedom of the Will and the Concept of a Person" (1971), Section II.',
    quickDiagnosticTest:
      'Check: "Did they want their craving *to win*?" Unwilling addict: No (free action, unfree will). Wanton: Doesn’t care (no personhood/free will).',
    argueToExposeIt:
      'Point out the *willing addict* too: lacks alternative possibilities yet has full freedom of will because second-order volition endorses the addiction!',
  },
  {
    id: 'dist-rec-parfit-connectedness',
    trapName: 'Psychological Connectedness = Continuity Collapse',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    severity: 'Subtle',
    confusedPair: 'Direct psychological connectedness vs. Transitive psychological continuity',
    whySmartLearnersFallForIt:
      'Both form halves of Parfit’s Relation R.',
    exactDistinction:
      '*Connectedness* consists of direct psychological links (remembering yesterday, holding the same value) and comes in **degrees** over time; *Continuity* consists of overlapping chains of strong connectedness—which holds all-or-nothing transitively across decades even when 90-year-old you shares zero direct memories with toddler you.',
    primarySourceDisproof:
      'Derek Parfit, *Reasons and Persons* (1984), Ch. 10 (§78).',
    quickDiagnosticTest:
      'Ask: "Can an 80-year-old share zero direct memories with their 2-year-old self?" Connectedness: fades toward zero. Continuity: preserved via overlapping yearly chains.',
    argueToExposeIt:
      'Use Parfit’s *Russian Nobleman* case to prove *degrees of connectedness* matter directly to moral and prudential commitments.',
  },
  {
    id: 'dist-rec-williams-util',
    trapName: 'Williams Integrity = Selfishness Caricature',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    severity: 'Subtle',
    confusedPair: 'Integrity / ground projects vs. Egoistic self-indulgence',
    whySmartLearnersFallForIt:
      'Resisting saving 19 innocent lives by refusing to shoot 1 hostage sounds superficially squeamish.',
    exactDistinction:
      'Williams’s objection targets utilitarian *alienation*: treating an agent’s deep moral commitments (not mere selfish comfort, including loyalty or justice ideals) as infinitely replaceable inputs inside someone else’s causal maximization destroys coherent agency itself.',
    primarySourceDisproof:
      'Bernard Williams, "A Critique of Utilitarianism" (1973), §§5–6 ("Jim and the Indians" & "George").',
    quickDiagnosticTest:
      'Does Jim’s hesitation reflect selfish egoism or the violation of deep constitutive commitments that give action meaning?',
    argueToExposeIt:
      'Note that Williams isn’t even insisting Jim definitely shouldn’t shoot—he shows utilitarianism makes the tragic violation *invisible* as a mere arithmetic convenience.',
  },
  {
    id: 'dist-rec-rawls-difference',
    trapName: 'Difference Principle = Strict Equality or Trickle-Down Blur',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    severity: 'Classic',
    confusedPair: 'Maximin floor-lifting Difference Principle vs. Flat equal outcome OR unconstrained trickle-down capitalism',
    whySmartLearnersFallForIt:
      'Left critics accuse it of allowing rich elites; right critics confuse it with strict egalitarianism.',
    exactDistinction:
      'Rawls permits inequality *if and only if* it is **necessary** to raise the absolute prospects of the worst-off class (unlike trickle-down, which merely asserts markets help vaguely without testing alternative progressive institutions, and unlike strict equality, which forbids Pareto-improving incentives).',
    primarySourceDisproof:
      'John Rawls, *A Theory of Justice* (1971), §13 (Lexical Difference Principle & Fair Equality of Opportunity priority).',
    quickDiagnosticTest:
      'Check BOTH constraints: Does the inequality still preserve *fair equality of opportunity* AND *maximize* the lowest tier compared to flatter alternatives?',
    argueToExposeIt:
      'Show Rawls’s "close-knitness" graph: once further elite inequality stops raising the worst-off curve (or worse, lowers it), the Difference Principle cuts off inequality sharply.',
  },
  {
    id: 'dist-rec-rawls-modus-vivendi',
    trapName: 'Overlapping Consensus = Modus Vivendi Blur',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    severity: 'Lethal',
    confusedPair: 'Moral Overlapping Consensus vs. Pragmatic truce (Modus Vivendi)',
    whySmartLearnersFallForIt:
      'Both produce external peaceful compliance across deeply disagreeing religious/secular groups.',
    exactDistinction:
      'A *modus vivendi* is a shaky balance-of-power ceasefire abandoned the moment one side gains a majority; an *overlapping consensus* binds citizens through deep *moral* reasons internal to each group’s own comprehensive doctrine, remaining stable across power shifts.',
    primarySourceDisproof:
      'John Rawls, *Political Liberalism* (1993), Lecture IV, §3 ("Stability for the Right Reasons").',
    quickDiagnosticTest:
      'Ask: "If Group A suddenly gained 80% military/political power tomorrow, would they keep honoring Group B’s equal rights?" Modus vivendi: No. Overlapping consensus: Yes.',
    argueToExposeIt:
      'Cite the 16th-century Wars of Religion truce (mere truce) vs. constitutional toleration endorsed from inside diverse faiths (consensus).',
  },
  {
    id: 'dist-rec-sen-functioning',
    trapName: 'Capability = Functioning Conflation',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    severity: 'Classic',
    confusedPair: 'Substantive Capability (freedom to achieve) vs. Actual Functioning (realized state/activity)',
    whySmartLearnersFallForIt:
      'Policy indices frequently measure actual literacy or calorie outcomes directly.',
    exactDistinction:
      'A *functioning* is an achieved being or doing (eating, cycling); a *capability* is the real opportunity set of alternative functionings a person can freely choose—differentiating a voluntary fasting monk from a starving villager.',
    primarySourceDisproof:
      'Amartya Sen, *Development as Freedom* (1999), Ch. 3.',
    quickDiagnosticTest:
      'Compare two people with identical realized outcomes (neither eats today): did one freely decline food while the other lacked access?',
    argueToExposeIt:
      'Explain why liberal paternalism fails: justice equips citizens with *real choice sets* (capabilities), rather than forcing a single outcome script.',
  },
  {
    id: 'dist-rec-habermas-rawls',
    trapName: 'Habermas = Comprehensive Rawlsianism Confusion',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    severity: 'Subtle',
    confusedPair: 'Habermas’s procedural Discourse Theory vs. Rawls’s Veil of Ignorance constructivism',
    whySmartLearnersFallForIt:
      'Both are leading post-1970 liberal-democratic neo-Kantians.',
    exactDistinction:
      'In their 1995 debate, Habermas charges Rawls’s Original Position with *monological* design (one theorist modeling veiled choices) and placing philosopher-fixed basic liberties *above* democratic will; Rawls counters that Habermas’s "ideal speech" itself imports substantive political values disguised as pure procedure.',
    primarySourceDisproof:
      'Habermas, "Reconciliation Through the Public Use of Reason" & Rawls, "Reply to Habermas" (*Journal of Philosophy*, 1995).',
    quickDiagnosticTest:
      'Are rights grounded *before* citizens debate (Rawls’s veil) or *co-originally* inside ongoing democratic lawmaking (Habermas)?',
    argueToExposeIt:
      'Point out their exact symmetry of mutual critique: Rawls says Habermas hides substantive norms inside procedure; Habermas says Rawls elevates a philosopher’s blueprint above citizens.',
  },
  {
    id: 'dist-rec-derrida-text',
    trapName: 'Derrida "Nothing Outside Text" = Linguistic Solipsism Trap',
    subfield: 'Genealogy, Deconstruction & Feminist Performativity',
    severity: 'Classic',
    confusedPair: 'Context-dependence of all reference/meaning vs. Denying physical bodies or rocks exist',
    whySmartLearnersFallForIt:
      'Spivak’s literal English rendering "There is nothing outside the text" sounds like pure postmodern verbal idealism.',
    exactDistinction:
      'In *Of Grammatology* and *Limited Inc* (1988), Derrida explicitly translates *il n’y a pas de hors-texte* as "there is nothing outside *context*"—meaning no pre-differential pure presence escapes interpretive networks, never denying rocks, suffering, or material archives.',
    primarySourceDisproof:
      'Jacques Derrida, *Limited Inc* (1988), Afterword ("there is nothing outside context") & *Of Grammatology* (1967), p. 158.',
    quickDiagnosticTest:
      'Ask whether Derrida denies physical resistance or denies *unmediated, context-free self-present meaning*.',
    argueToExposeIt:
      'Quote Derrida’s own exasperated 1988 clarification in *Limited Inc* explicitly disavowing naive textual idealism.',
  },
  {
    id: 'dist-rec-fricker-honest',
    trapName: 'Epistemic Injustice = Any Innocent Mistake Blur',
    subfield: 'Genealogy, Deconstruction & Feminist Performativity',
    severity: 'Subtle',
    confusedPair: 'Prejudicial testimonial/hermeneutical injustice vs. Honest non-prejudicial factual error',
    whySmartLearnersFallForIt:
      'Any time a reliable speaker isn’t believed feels unfair.',
    exactDistinction:
      'For Fricker, *testimonial injustice* strictly requires **identity prejudice** driving a credibility deficit (e.g., mistaking a shy speaker for dishonest without identity bias is epistemic bad luck, not epistemic injustice), while *hermeneutical injustice* requires unequal structural power creating interpretive lacunae.',
    primarySourceDisproof:
      'Miranda Fricker, *Epistemic Injustice* (2007), Ch. 1 ("Testimonial Injustice") & Ch. 7.',
    quickDiagnosticTest:
      'Ask: "Was the hearer’s skepticism triggered by an identity-tracking prejudice, or an innocent non-prejudicial mistake like noisy phone static?"',
    argueToExposeIt:
      'Cite Fricker’s own "incidental vs. systematic" prejudice filter distinguishing genuine epistemic injustice from ordinary miscommunication.',
  },
  {
    id: 'dist-rec-quine-indet-underdet',
    trapName: 'Indeterminacy = Mere Scientific Underdetermination Blur',
    subfield: 'Radical Translation, Interpretation & Anti-Skepticism',
    severity: 'Lethal',
    confusedPair: 'Quinean Indeterminacy of Translation vs. Empirical Underdetermination of Physics',
    whySmartLearnersFallForIt:
      'Both show multiple incompatible manuals or theories fit every possible observation.',
    exactDistinction:
      'In *underdetermination* of physics, rival theories still describe real physical facts even if humans can’t tell which is true; in *indeterminacy of translation* ("On the Reasons for Indeterminacy of Translation", 1970), Quine asserts there is **no hidden semantic fact of the matter** at all beyond behavioral equivalence ("additive" above physics).',
    primarySourceDisproof:
      'W.V.O. Quine, "On the Reasons for Indeterminacy of Translation" (*Journal of Philosophy*, 1970).',
    quickDiagnosticTest:
      'Ask: "Does one rival translation manual secretly match a real unobservable semantic fact?" Quine: No—translation indeterminacy holds *even after* fixing all microphysical facts!',
    argueToExposeIt:
      'Quote Quine’s famous point: even an omniscient physicist knowing the trajectory of every quark still gets multiple equally valid Gavagai translation manuals.',
  },
  {
    id: 'dist-rec-davidson-token-type',
    trapName: 'Davidson Token Monism = Lawful Type Identity Confusion',
    subfield: 'Analytic Metaphysics, Modality & Post-Analytic Synthesis',
    severity: 'Classic',
    confusedPair: 'Anomalous token-identity monism (Davidson) vs. Nomological type-identity reductionism (Smart / Kim)',
    whySmartLearnersFallForIt:
      'Both say "Every mental event is a physical event."',
    exactDistinction:
      'Davidson affirms *token* identity (this single passing thought = this single physical event) specifically while *denying* strict psychophysical bridge laws linking mental types to physical types—because mental attribution obeys holistic rationality ("anomalism"), triggering Kim’s Exclusion dilemma.',
    primarySourceDisproof:
      'Donald Davidson, "Mental Events" (1970): "mental events are identical with physical events, yet there are no strict laws connecting mental and physical predicates."',
    quickDiagnosticTest:
      'Check if the theory allows a clean physical-law equation `M ↔ P` for all pains across creatures: Type-Identity says Yes; Anomalous Monism says No.',
    argueToExposeIt:
      'Point out the exact word *Anomalous*—literally "a-nomos," meaning **lawless**!',
  },
];
