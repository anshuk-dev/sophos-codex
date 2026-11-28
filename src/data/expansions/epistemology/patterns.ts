import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
} from '../../../types/philosophy.ts';

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Intrinsic vs. Extrinsic Validity Oscillation',
    subfield: 'Classical & Pramana Epistemology',
    mechanics:
      'Epistemologies regularly split over whether first-order cognitions carry default self-verifying validity until defeated (Mīmāṃsā svataḥ prāmāṇya, Huemer Phenomenal Conservatism, Reidian Credulity) or require external verification (Nyāya parataḥ prāmāṇya, Humean Reductionism, Descartes’s Divine Guarantee).',
    canonicalExamples: [
      'Kumārila Bhaṭṭa (svataḥ) vs. Gaṅgeśa (parataḥ via pravṛtti-samarthya)',
      'Reid’s Principle of Credulity vs. Hume’s inductive track-record check on testimony',
      'Pryor’s Perceptual Dogmatism vs. Wright’s Conservative Entitlement',
    ],
    recognitionCue:
      'Look for the regress charge ("needing a second test triggers infinite tests") versus the gullibility/doubt charge ("if self-validating, how can error or perceptual doubt arise?").',
    teachingHook:
      'Frame every dispute as a courtroom burden-of-proof rule: innocent until defeated (intrinsic/liberal) vs. guilty until accredited (extrinsic/conservative).',
    linkedConceptIds: ['nyaya-mimamsa-pramanya', 'phenomenal-conservatism', 'testimonial-reductionism-antireductionism'],
  },
  {
    name: 'Non-Conceptual Contact vs. Conceptual Mediation',
    subfield: 'Classical & Pramana Epistemology',
    mechanics:
      'Across Indian and Western traditions, philosophers repeatedly debate whether foundational perception grasps pre-conceptual particulars directly (Dharmakīrti’s kalpanāpoḍha, Russellian acquaintance) or whether epistemic justification demands conceptual articulation (Nyāya savikalpaka, Sellars’s space of reasons).',
    canonicalExamples: [
      'Dharmakīrti’s svalakṣaṇa-only perception vs. Nyāya determinate savikalpaka pratyakṣa',
      'Wilfrid Sellars’s Myth of the Given critique against sense-datum foundationalism',
      'John McDowell’s conceptually saturated perceptual experience in Mind and World',
    ],
    recognitionCue:
      'Whenever an author separates causal sensory contact ("raw intake") from propositional/conceptual judgment ("is a red pot"), check whether bare intake is barred from justifying beliefs.',
    teachingHook:
      'Ask: "Can an infant or a raw photon justify a claim, or must you possess concepts first?"—contrasting Dharmakīrti and Sellars directly.',
    linkedConceptIds: ['dharmakirti-apoha-perception', 'sellars-myth-of-given', 'navya-nyaya-tadvati'],
  },
  {
    name: 'Structure–Access Orthogonality',
    subfield: 'Justification & Epistemic Architecture',
    mechanics:
      'Architecture (Foundationalism, Coherentism, Foundherentism, Infinitism) and Access (Internalism vs. Externalism) vary independently—producing four distinct quadrants rather than two monolithic camps.',
    canonicalExamples: [
      'Descartes & Huemer: Internalist Foundationalism',
      'Goldman Process Reliabilism: Externalist Foundationalism (belief-independent reliable processes)',
      'BonJour (1985): Internalist Coherentism (requiring Doxastic Presumption)',
    ],
    recognitionCue:
      'Watch out for arguments attacking Foundationalism as a whole that really only target *infallible internalist* Cartesian foundationalism.',
    teachingHook:
      'Draw the 2×2 grid on day one: Structure on the X-axis, Internal/External Access on the Y-axis, placing Goldman in Externalist Foundationalism.',
    linkedConceptIds: ['agrippan-trilemma', 'modest-foundationalism', 'process-reliabilism', 'evidentialism-accessibilism'],
  },
  {
    name: 'The Isolation vs. Input-Smuggling Seesaw',
    subfield: 'Justification & Epistemic Architecture',
    mechanics:
      'Pure coherentism avoids arbitrary basic beliefs yet floats free of empirical reality (Isolation Objection); adding an experiential anchor (BonJour’s Observation Requirement, Haack’s crossword clues) rescues world-contact by quietly importing modest foundational elements.',
    canonicalExamples: [
      'BonJour’s 1985 Observation Requirement inside Coherentism',
      'Susan Haack’s Foundherentist crossword puzzle clues + intersecting answers',
      'Quine’s sensory "tribunal of experience" at the periphery of the web of belief',
    ],
    recognitionCue:
      'Whenever a holistic theory grants special non-inferential weight to sensory observation inputs, check whether it has shifted from pure coherentism to foundherentism.',
    teachingHook:
      'Use two internally consistent yet contradictory detective novels to show coherence without empirical friction cannot pick truth.',
    linkedConceptIds: ['coherentism-vs-foundherentism', 'modest-foundationalism', 'sellars-myth-of-given'],
  },
  {
    name: 'Environmental vs. Intervening Luck Split',
    subfield: 'Gettier, Luck & Modal Epistemology',
    mechanics:
      'Post-Gettier cases cleave into *intervening luck* (Gettier 1963: bad luck breaks truth, good luck rescues it along the way) and *environmental luck* (Fake Barn County: clean causal perceptual chain hits truth, yet fragile surroundings make false belief dangerously close).',
    canonicalExamples: [
      'Gettier’s Smith/Jones/Coins & Stop-Clock (intervening double luck)',
      'Ginet–Goldman’s Fake Barn County (environmental luck with intact causal link)',
      'Sosa’s animal knowledge vs. Pritchard’s Anti-Luck Virtue Epistemology dispute over Fake Barns',
    ],
    recognitionCue:
      'Test whether the belief relies on an internal error/false lemma or has a completely clean link to the fact while nearby facades/forgeries hover unseen.',
    teachingHook:
      'Intervening luck breaks the bridge during travel; environmental luck puts invisible landmines on every parallel road.',
    linkedConceptIds: ['gettier-problem', 'nozick-tracking-vs-safety', 'sosa-virtue-epistemology'],
  },
  {
    name: 'The Reliabilist Type-Individuation Accordion',
    subfield: 'Justification & Epistemic Architecture',
    mechanics:
      'Any concrete cognitive token belongs simultaneously to ultra-narrow ("100% reliable when true") and ultra-broad ("unreliable guessing") types; expanding or contracting the type descriptor changes reliability arbitrarily unless fixed by natural cognitive kinds.',
    canonicalExamples: [
      'Conee & Feldman’s Generality Problem ("seeing a red barn at twilight while squinting")',
      'Goldman’s Norman / Lehrer’s Truetemp case typing unconscious faculties',
      'Alston’s appeal to psychologically realized natural cognitive mechanisms',
    ],
    recognitionCue:
      'Notice how shifting one adjective in the process description flips a reliabilist verdict from justified to unjustified.',
    teachingHook:
      'Call it the "accordion problem": squeeze the description tight to guarantee 100% reliability; pull it wide to guarantee failure.',
    linkedConceptIds: ['process-reliabilism', 'generality-and-new-evil-demon', 'evidentialism-accessibilism'],
  },
  {
    name: 'The Epistemic Laundering / Bootstrapping Loop',
    subfield: 'Justification & Epistemic Architecture',
    mechanics:
      'Whenever an account grants non-inferential warrant to a basic source without prior reliability verification, deductive or inductive composition turns uncertified basic beliefs into illicit higher-order certification of the source or denial of skeptical alternatives.',
    canonicalExamples: [
      'Vogel’s Roxanne gas-gauge bootstrapping against naive reliabilism',
      'Cohen’s Easy Knowledge argument against Dogmatism / Basic Knowledge theories',
      'Markie’s biased Gold-Prospector objection against Huemer’s Phenomenal Conservatism',
    ],
    recognitionCue:
      'Look for a chain moving from first-order appearance/reading ("Gauge says F, so Tank is F") to meta-certification ("Gauge is reliable!") or anti-skeptical immunity ("Not tricked by red lights!").',
    teachingHook:
      'Spot the magic trick: you cannot pull yourself up by your own bootstraps to certify the very instrument generating your premises.',
    linkedConceptIds: ['bootstrapping-easy-knowledge', 'moorean-dogmatism-transmission', 'phenomenal-conservatism'],
  },
  {
    name: 'Closure Preservation vs. Transmission Blockade',
    subfield: 'Skepticism, Closure & Contextualism',
    mechanics:
      'Epistemologists repeatedly save Epistemic Closure (if K(P) and K(P→Q), then K(Q) is accessible) while blocking *Warrant Transmission* across specific proofs (like Moore’s Hand → ¬BIV) because the evidence for P presupposes Q already.',
    canonicalExamples: [
      'Crispin Wright’s Transmission Failure critique of G. E. Moore’s Proof',
      'Roger White’s Bayesian ceiling showing hand-experience cannot boost P(¬BIV)',
      'Dretske/Nozick abandoning Closure outright versus Pryor keeping both Closure and Transmission',
    ],
    recognitionCue:
      'Check whether the author concedes you *do* know Q in general, yet denies *this specific inference from P* gave you Q.',
    teachingHook:
      'Closure is a static ownership relation; Transmission is a dynamic pipeline—a pipe can stay shut even if both tanks are full!',
    linkedConceptIds: ['moorean-dogmatism-transmission', 'nozick-tracking-vs-safety', 'hinge-epistemology'],
  },
  {
    name: 'Context-Shift vs. Stakes-Shift Invariantism',
    subfield: 'Skepticism, Closure & Contextualism',
    mechanics:
      'When two intuitive cases (DeRose’s Low vs. High Bank Cases) pull opposite knowledge verdicts on identical evidence, theorists either shift the *speaker’s conversational semantics* (Contextualism) or keep semantics invariant while making the *subject’s practical stakes* shift knowledge itself (SSI / Pragmatic Encroachment).',
    canonicalExamples: [
      'Keith DeRose’s Bank Cases A & B (1992)',
      'David Lewis’s Rule of Attention ("psst—what about BIVs?")',
      'Jason Stanley, John Hawthorne & Fantl-McGrath’s Knowledge-Action Encroachment',
    ],
    recognitionCue:
      'Ask *whose* situation changed: did an uninvolved conversationalist in another city raise skeptical doubts (Contextualism), or did the believer herself face bankruptcy if wrong (Pragmatic Encroachment)?',
    teachingHook:
      'Contextualism = the *announcer’s* scoreboard moves; Pragmatic Encroachment = the *player’s* life-or-death stakes move the goalposts.',
    linkedConceptIds: ['contextualism-vs-ssi', 'relevant-alternatives-dretske-lewis', 'knowledge-norms-assertion-action'],
  },
  {
    name: 'Hinge Framing vs. Evidential Justification',
    subfield: 'Skepticism, Closure & Contextualism',
    mechanics:
      'To halt skeptical regresses without inventing infallible Cartesian axioms, Hinge theories separate ordinary propositions tested inside inquiry from arational, non-evidential frame commitments that make testing possible.',
    canonicalExamples: [
      'Wittgenstein’s On Certainty door-hinges & river-bed metaphors',
      'Duncan Pritchard’s non-belief *über-hinge* commitment preserving Closure',
      'Crispin Wright’s non-evidential strategic *entitlement*',
    ],
    recognitionCue:
      'Look for claims where requesting evidence or offering a proof ("Look, here are two hands!") sounds bizarre or unintelligible inside ordinary discourse.',
    teachingHook:
      'You cannot measure the standard platinum meter bar using the meter bar itself; hinges fix the rules of the measuring game.',
    linkedConceptIds: ['hinge-epistemology', 'moorean-dogmatism-transmission', 'pyrrhonian-skepticism-isostheneia'],
  },
  {
    name: 'The Meno Value / Swamping Escape Routes',
    subfield: 'Virtue & Knowledge-First Epistemology',
    mechanics:
      'Whenever instrumental truth-conduciveness gets swamped by truth itself, epistemologists relocate non-instrumental value either into *agency-explained achievement* (aptness/credit) or into non-atomistic *Understanding*.',
    canonicalExamples: [
      'Plato’s tethered Daedalus statues in Meno',
      'Zagzebski’s reliable vs. broken espresso machine Swamping Problem',
      'Sosa’s AAA archer achievement & Kvanvig’s turn to Understanding',
    ],
    recognitionCue:
      'Test any candidate analysis of knowledge with: "Does Knowledge = True Belief + X add intrinsic value over True Belief alone?"',
    teachingHook:
      'If X is just a truth-producing tool, actual truth makes the tool redundant; only *credit-worthy performance* adds trophy value.',
    linkedConceptIds: ['epistemic-value-swamping', 'sosa-virtue-epistemology', 'virtue-responsibilism-vs-reliabilism'],
  },
  {
    name: 'Knowledge-First Inversion Pattern',
    subfield: 'Virtue & Knowledge-First Epistemology',
    mechanics:
      'Reverses standard post-Gettier reductionism: instead of building Knowledge up out of Belief + Justification + Anti-Luck, take Knowledge as the primitive prime mental state and explain Belief (botched knowledge), Evidence (E = K), and Assertion (KNA) downward from Knowledge.',
    canonicalExamples: [
      'Timothy Williamson’s Knowledge and Its Limits (2000): E = K & KNA',
      'Williamson’s Anti-Luminosity sorites defeating Cartesian inner transparency',
      'Hawthorne & Stanley’s Knowledge-Action Principle linking knowledge to practical premises',
    ],
    recognitionCue:
      'Notice whenever an author refuses to factor Knowledge into internal belief + external world conditions (primeness) or restricts evidence strictly to truths.',
    teachingHook:
      'Flip the pyramid upside down: Knowledge isn’t a decorated belief—mere belief is what you get when aiming at knowledge misfires!',
    linkedConceptIds: ['williamson-knowledge-first', 'knowledge-norms-assertion-action', 'evidentialism-accessibilism'],
  },
  {
    name: 'Norms of Practice vs. Counterexample Leaks',
    subfield: 'Virtue & Knowledge-First Epistemology',
    mechanics:
      'Constitutive epistemic norms (assert only what you know; believe only what fits evidence; act only on known premises) unify ordinary judgments on lotteries and Moore’s Paradox, yet immediately invite sharp boundary counterexamples (selfless assertions, harmless low-stakes approximations).',
    canonicalExamples: [
      'Williamson’s KNA explained via Lottery assertions & Moore’s Paradox',
      'Jennifer Lackey’s "Selfless Assertion" (creationist biology teacher asserting evolution)',
      'Weiner’s Truth Norm vs. Douven’s Reasonable-to-Believe Norm',
    ],
    recognitionCue:
      'Watch for cases separating *objective epistemic propriety* from *blameless conversational helpfulness* or *practical stakes*.',
    teachingHook:
      'Always test a proposed rule of assertion with "Your lottery ticket lost!" (too weak) and "A scientist dutifully states consensus she doubts" (too strong).',
    linkedConceptIds: ['knowledge-norms-assertion-action', 'williamson-knowledge-first', 'lottery-and-preface-paradoxes'],
  },
  {
    name: 'Dutch Book Pragmatism vs. Alethic Dominance',
    subfield: 'Formal & Bayesian Epistemology',
    mechanics:
      'Formal norms for rational credences receive parallel justifications along two tracks: pragmatic vulnerability to guaranteed financial loss (Dutch Books) and purely truth-centered accuracy geometry (strictly proper scoring rules like Brier Score).',
    canonicalExamples: [
      'Ramsey / de Finetti Synchronic Dutch Book & Lewis Diachronic Conditionalization Book',
      'Joyce’s Nonpragmatic Accuracy-Dominance Theorem using Brier Score',
      'Pettigrew’s accuracy-first derivations of Principal Principle & Updating',
    ],
    recognitionCue:
      'Check whether an argument assumes rational agents accept fair bets (pragmatic) or minimizes squared error relative to indicator truth-values {0,1} (alethic).',
    teachingHook:
      'Dutch Book punishes irrationality in the casino; Joyce punishes irrationality directly in the currency of closeness to truth.',
    linkedConceptIds: ['bayesian-probabilism-dutch-book', 'accuracy-first-brier', 'principal-and-reflection-principles'],
  },
  {
    name: 'The Binary–Graded Interface Breakdown',
    subfield: 'Formal & Bayesian Epistemology',
    mechanics:
      'Connecting continuous probabilistic credences [0,1] with discrete outright beliefs ("believes p") via any threshold < 1 (the Lockean Thesis) triggers severe paradoxes when combined with deductive Conjunction Closure.',
    canonicalExamples: [
      'Kyburg’s Lottery Paradox (0.999999 per ticket → 0 chance no ticket wins)',
      'Makinson’s Preface Paradox (high warrant per historical claim → guaranteed error somewhere)',
      'Bayesian vs. Knowledge-First rejections of pure threshold accounts of belief/knowledge',
    ],
    recognitionCue:
      'Whenever individual claims clear a high probabilistic bar yet their collective conjunction entails an obvious contradiction or known impossibility.',
    teachingHook:
      'One drop of 0.001% uncertainty seems negligible per page, yet multiplying 1,000 pages turns near-certainty into near-certain error.',
    linkedConceptIds: ['lottery-and-preface-paradoxes', 'bayesian-probabilism-dutch-book', 'knowledge-norms-assertion-action'],
  },
  {
    name: 'Centered-World Updating Anomalies',
    subfield: 'Formal & Bayesian Epistemology',
    mechanics:
      'Standard Bayesian Conditionalization updates on *uncentered* propositions ("coin landed Heads"), yet amnesia, duplication, or temporal disorientation introduces *centered* self-locating uncertainty ("today is Monday"), splitting Halfer vs. Thirder verdicts and straining Reflection.',
    canonicalExamples: [
      'Elga’s Thirder vs. Lewis’s Halfer solution to Sleeping Beauty',
      'van Fraassen’s Reflection Principle breakdown under anticipated amnesia or intoxication',
      'Dr. Evil / Shangri-La epistemic amnesia updating puzzles',
    ],
    recognitionCue:
      'Look for scenarios involving cloning, memory wipes, or waking up without knowing what day or which copy you are.',
    teachingHook:
      'Standard Bayes maps which *world* you’re in; centered Bayes maps *where/when inside* that world you stand right now.',
    linkedConceptIds: ['sleeping-beauty-problem', 'principal-and-reflection-principles', 'epistemic-akrasia-hoe'],
  },
  {
    name: 'First-Order vs. Higher-Order Tension (Level-Splitting)',
    subfield: 'Perception, A Priori & Epistemic Norms',
    mechanics:
      'When evidence *about* one’s own cognitive reliability (hypoxia, bias, peer disagreement) conflicts with first-order evidence supporting p, rationality splits between obeying Enkrasia (level-bridging deference) and obeying logic/first-order fit (level-splitting akrasia).',
    canonicalExamples: [
      'Christensen’s Hypoxic Pilot & Elga/Kelly Peer Disagreement debates',
      'Horowitz’s betting argument against Epistemic Akrasia',
      'Lasonen-Aarnio’s defense of reasonable-but-irrational level-splitting under misleading HOE',
    ],
    recognitionCue:
      'Identify two distinct propositions: first-order p (e.g., "fuel suffices") and second-order normative claim ("my judgment about fuel is likely compromised").',
    teachingHook:
      'First-order evidence looks outward at the world; higher-order evidence looks inward at your own messy cognitive mirror.',
    linkedConceptIds: ['epistemic-akrasia-hoe', 'peer-disagreement', 'evidentialism-accessibilism'],
  },
  {
    name: 'Credibility Economies & Structural Silencing',
    subfield: 'Social Epistemology, Testimony & Disagreement',
    mechanics:
      'Social epistemology reveals how knowledge transmission breaks not only through speaker lies or cognitive error, but through structural asymmetries in credibility attribution, conceptual vocabulary, and communicative safety.',
    canonicalExamples: [
      'Fricker’s Testimonial (deflated credibility) & Hermeneutical (conceptual gap) Injustice',
      'Dotson’s Testimonial Quieting (denial of knower status) & Smothering (coerced truncation)',
      'Dotson’s Contributory Injustice (willful refusal to adopt marginalized hermeneutical concepts)',
    ],
    recognitionCue:
      'Diagnose *where* the failure sits: hearer prejudice, missing shared concept, refusal to apply available concepts, or speaker self-censorship.',
    teachingHook:
      'Epistemic injustice hurts people *as knowers*: sometimes by disbelieving them, sometimes by starving them of words, sometimes by making speech unsafe.',
    linkedConceptIds: ['dotson-testimonial-silencing', 'standpoint-epistemology', 'testimonial-reductionism-antireductionism'],
  },
  {
    name: 'Preemptive Discrediting vs. Omissive Filtering',
    subfield: 'Social Epistemology, Testimony & Disagreement',
    mechanics:
      'Information pathologies divide into passive networks that omit opposing voices (fragile bubbles) versus self-sealing networks that actively weaponize disagreement to discredit outsiders in advance (resilient echo chambers).',
    canonicalExamples: [
      'C. Thi Nguyen’s Echo Chambers vs. Epistemic Bubbles (2020)',
      'Pariser’s algorithmic filter bubbles vs. cultic epistemic inoculation',
      'Kripke’s Dogmatism Paradox ("future counterevidence must be misleading") as a formal echo-chamber analogue',
    ],
    recognitionCue:
      'Observe what happens when you show an agent compelling counterevidence: does she update/reconsider (bubble), or cite your pushback as proof of conspiracy (echo chamber)?',
    teachingHook:
      'Facts pop bubbles; only rebuilding personal trust breaks an echo chamber’s immune shield.',
    linkedConceptIds: ['echo-chambers-vs-bubbles', 'epistemic-paternalism', 'peer-disagreement'],
  },
  {
    name: 'Naturalism vs. Normative Autonomy',
    subfield: 'Perception, A Priori & Epistemic Norms',
    mechanics:
      'As scientific psychology reveals actual human heuristics, memory simulation, and cognitive penetration, epistemology oscillates between abolishing normative evaluation for pure description (radical Quine) and preserving autonomous normative criteria informed by science (Kim, Goldman, Lackey).',
    canonicalExamples: [
      'Quine’s Replacement Naturalism vs. Jaegwon Kim’s Normativity Objection',
      'Lackey’s Epistemic Memory Generativism vs. Michaelian’s cognitive Simulationism',
      'Susanna Siegel’s Cognitive Penetration critique of naive Phenomenal Conservatism',
    ],
    recognitionCue:
      'Ask whether a cognitive finding merely explains *how* a belief formed causally or alters *whether* the agent is epistemically justified.',
    teachingHook:
      'Science tells us how the engine actually runs; normative epistemology tells us whether it is driving on the right side of the road.',
    linkedConceptIds: ['quine-naturalized-epistemology-normativity', 'memory-epistemology', 'perceptual-justification-disjunctivism'],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'indian-philosophy',
    targetSuiteTitle: 'Indian Philosophy',
    bridgeConcept: 'Pramāṇa-Śāstra, Svataḥ/Parataḥ Prāmāṇya & Khyātivāda',
    structuralParallel:
      'Every major darśana (Nyāya, Mīmāṃsā, Dignāga-Dharmakīrti Buddhism, Advaita Vedānta) constructs metaphysics directly atop its pramāṇa theory—debating perceptual non-conceptuality, error mechanisms, and intrinsic vs. extrinsic justification centuries before Descartes.',
    keyContrast:
      'Indian epistemology rejects radical Cartesian global external-world doubt in favor of explaining *specific* perceptual illusions (*khyātivāda*) and calibrating valid instruments (*pramāṇa*) toward liberation (*niḥśreyasa*) and practical success.',
    teachingBridge:
      'Map Mīmāṃsā *svataḥ prāmāṇya* directly onto Huemer’s Phenomenal Conservatism and Nyāya *parataḥ prāmāṇya* onto Goldman’s Reliabilism to demolish Eurocentric histories of epistemology.',
  },
  {
    targetSuiteId: 'western-philosophy',
    targetSuiteTitle: 'Western Philosophy',
    bridgeConcept: 'Greek Epistēmē, Pyrrhonian Epochē & Early Modern Turn',
    structuralParallel:
      'Western philosophy’s structural pivot from ancient Platonic ontology and Pyrrhonian therapy to Descartes’s epistemological "First Philosophy", Kant’s Copernican synthetic a priori, and Hume’s mitigated skepticism defines modern philosophical method.',
    keyContrast:
      'Ancient Greeks pursued *epistēmē* and *ataraxia* within holistic ethics/eudaimonia, whereas post-Cartesian epistemology isolated internal subjective justification as a defensive shield against hyperbolic evil-demon doubt.',
    teachingBridge:
      'Pair Sextus Empiricus’s tranquil life of appearances directly against Descartes’s hyper-anxious solitary stove-heated room to dramatize two opposite ways skepticism transforms life.',
  },
  {
    targetSuiteId: 'ethics',
    targetSuiteTitle: 'Ethics & Metaethics',
    bridgeConcept: 'Intellectual Virtues, Ethics of Belief & Epistemic Akrasia',
    structuralParallel:
      'Moral virtue ethics, practical akrasia, and deontological blameworthiness mirror epistemic responsibilism (Zagzebski), Clifford’s Ethics of Belief, epistemic paternalism, and Cassam’s Vice Epistemology.',
    keyContrast:
      'Moral agency permits voluntary choice and supererogation, whereas strict *doxastic involuntarism* limits direct conscious choice over beliefs—forcing epistemic norms to govern inquiry, attention, and evidence-gathering instead.',
    teachingBridge:
      'Use William James vs. W. K. Clifford to debate whether risking falsehood is structurally analogous to moral negligence (the careless shipowner!).',
  },
  {
    targetSuiteId: 'philosophy-of-mind',
    targetSuiteTitle: 'Philosophy of Mind',
    bridgeConcept: 'Internalism, Disjunctivism, Perception & Knowledge-How',
    structuralParallel:
      'Debates over representationalism vs. naive realism in perception, mental content, and non-propositional skill directly underwrite epistemological disjunctivism (McDowell), Phenomenal Conservatism, and Ryle vs. Stanley–Williamson on know-how.',
    keyContrast:
      'Philosophy of mind asks what makes a mental state phenomenal or intentional, while epistemology asks when that mental state confers *normative warrant* or constitutes factive contact with truth.',
    teachingBridge:
      'Show how rejecting the "Highest Common Factor" in philosophy of perception immediately unlocks Pritchard’s Epistemological Disjunctivism.',
  },
  {
    targetSuiteId: 'cognitive-science',
    targetSuiteTitle: 'Cognitive Science',
    bridgeConcept: 'Process Reliabilism, Naturalized Epistemology, Memory & Cognitive Penetration',
    structuralParallel:
      'Empirical research on predictive processing, constructive episodic memory simulation (Michaelian), heuristics, and top-down cognitive penetration tests Quinean naturalism, Goldman’s Generality Problem, and Siegel’s perceptual neutrality.',
    keyContrast:
      'Cognitive science models descriptive causal architectures (Bayes-optimal brain or biased heuristics), whereas epistemology retains normative criteria determining when neural outputs qualify as *justified* or *knowledge*.',
    teachingBridge:
      'Bring up the Müller-Lyer illusion and constructive memory experiments to test whether perceptual seemings really remain insulated from background beliefs.',
  },
  {
    targetSuiteId: 'philosophy-of-ai',
    targetSuiteTitle: 'Philosophy of AI',
    bridgeConcept: 'Reliabilist Machine Knowledge, Testimony & Opacity',
    structuralParallel:
      'Applying Process Reliabilism, Goldman’s Truetemp/Norman cases, Knowledge-How, and Testimonial Reductionism to AI systems asks whether reliable black-box neural nets can possess knowledge or serve as epistemic testifiers.',
    keyContrast:
      'Human testifiers bear sincere communicative intent and moral accountability (*āpta*), whereas LLM outputs lack truth-directed belief states—making human trust in opaque AI a hybrid of *instrument calibration* and *pseudo-testimony*.',
    teachingBridge:
      'Ask whether a doctor trusting a 98%-accurate opaque diagnostic AI mirrors Vogel’s Bootstrapping gas gauge or Reidian testimonial trust.',
  },
  {
    targetSuiteId: 'ai-ethics',
    targetSuiteTitle: 'AI Ethics & Alignment',
    bridgeConcept: 'Algorithmic Epistemic Bubbles, Echo Chambers & Epistemic Paternalism',
    structuralParallel:
      'Recommendation algorithms routinely manufacture filter bubbles, amplify echo-chamber polarization, and raise sharp disputes over platform content moderation as institutional *epistemic paternalism*.',
    keyContrast:
      'Human testimonial injustice stems from personal identity prejudice, while algorithmic curation amplifies structural epistemic opacity and engagement-maximizing echo chambers even without explicit animus.',
    teachingBridge:
      'Analyze social-media feed ranking through Nguyen’s Bubble/Echo Chamber divide and Ahlstrom-Vij’s three criteria for legitimate epistemic paternalism.',
  },
  {
    targetSuiteId: 'political-philosophy',
    targetSuiteTitle: 'Political Philosophy',
    bridgeConcept: 'Deep Disagreement, Public Reason & Informational Autonomy',
    structuralParallel:
      'Democratic public reason, Mill’s marketplace of ideas, and civic epistemic legitimacy intersect directly with Peer Disagreement, Hinge Epistemology (deep disagreement), Echo Chambers, and Epistemic Paternalism.',
    keyContrast:
      'Epistemic Conciliationism demands suspending judgment with peers, whereas political institutions must reach binding collective decisions under deep value disagreement without waiting for consensus.',
    teachingBridge:
      'Contrast Mill’s anti-paternalism in *On Liberty* with courtroom exclusionary evidence rules to trace the frontier between free inquiry and epistemic paternalism.',
  },
  {
    targetSuiteId: 'recent-philosophy',
    targetSuiteTitle: 'Recent Philosophy',
    bridgeConcept: 'Sellars’s Space of Reasons, Quinean Holism & Knowledge-First Turn',
    structuralParallel:
      'Twentieth-century analytic landmarks—Quine’s "Two Dogmas", Sellars’s "Myth of the Given", Wittgenstein’s *On Certainty*, Kripke’s apriority/necessity split, and Williamson’s *Knowledge and Its Limits*—form the backbone of contemporary epistemology.',
    keyContrast:
      'Mid-century linguistic philosophy dissolved puzzles through ordinary language and holism, whereas post-2000 epistemology restored robust metaphysical realism via Safety, Virtue Aptness, and Factive Knowledge-First.',
    teachingBridge:
      'Trace the straight line from Sellars’s Myth of the Given → Rorty/Brandom → McDowell’s Disjunctivism to connect historical analytic philosophy directly with cutting-edge epistemology.',
  },
  {
    targetSuiteId: 'emerging-philosophy',
    targetSuiteTitle: 'Emerging Fields',
    bridgeConcept: 'X-Phi Gettier Intuitions, Accuracy-First & Epistemic Security',
    structuralParallel:
      'Experimental Philosophy (X-Phi testing cross-cultural Gettier & Fake Barn intuitions), Formal Accuracy-First Epistemology, and Collective/Group Knowledge networks expand epistemology beyond armchair introspection.',
    keyContrast:
      'Traditional armchair epistemology treats trained philosophers’ intuitions over thought experiments as near-universal data, whereas X-Phi tests demographic stability and challenges intuition-driven counterexamples.',
    teachingBridge:
      'Discuss Machery and Weinberg’s X-Phi studies on Gettier intuitions alongside Sosa’s "expert intuition" defense to sharpen methodology debates.',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'dist-svatah-paratah',
    trapName: 'The Intrinsic-Infallibility Equivocation',
    subfield: 'Classical & Pramana Epistemology',
    severity: 'Lethal',
    confusedPair: 'Svataḥ Prāmāṇya (Mīmāṃsā) vs. Epistemic Infallibilism',
    whySmartLearnersFallForIt:
      'Calling cognition "intrinsically valid" sounds as though cognitions can never be false or overturned.',
    exactDistinction:
      'Mīmāṃsā *svataḥ prāmāṇya* is a *default-entitlement* (defeasible) doctrine: cognitions arise and are taken as valid intrinsically *unless* an external defect (*doṣa*) or contradicting cognition (*bādhaka*) defeats them—falsity (*aprāmāṇya*) is strictly extrinsic (*parataḥ*) and very real!',
    primarySourceDisproof:
      'Kumārila Bhaṭṭa, Ślokavārttika 2.47–55 explicitly defends extrinsic falsity via causal defects and sublation.',
    quickDiagnosticTest:
      'Does the view allow sensory illusions like rope-snakes to be overturned by closer look? Yes—meaning *svataḥ prāmāṇya* is fallibilist, not infallible.',
    argueToExposeIt:
      'Compare Mīmāṃsā directly to "innocent until proven guilty": default innocence does not mean no citizen ever commits a crime.',
  },
  {
    id: 'dist-nyaya-pragmatism',
    trapName: 'The Nyāya Utility-Truth Collapse',
    subfield: 'Classical & Pramana Epistemology',
    severity: 'Subtle',
    confusedPair: 'Nyāya Extrinsic Testing (Pravṛtti-Samarthya) vs. Pragmatic Theory of Truth',
    whySmartLearnersFallForIt:
      'Nyāya verifies whether water-cognition is valid by seeing whether drinking it quenches thirst (*pravṛtti-samarthya*), mimicking William James’s "true because useful".',
    exactDistinction:
      'Nyāya is staunchly correspondence-realist (*tadvati tatprakāraka*): successful practical action is a *secondary epistemic indicator/verifier* (*parataḥ jñapti*) of already-existing objective truth, NEVER what constitutes truth itself.',
    primarySourceDisproof:
      'Gaṅgeśa, Tattvacintāmaṇi (Pramālakṣaṇa) defines *pramā* purely structurally without mentioning practical success.',
    quickDiagnosticTest:
      'Ask: "If nobody ever drinks the distant pond water, is the true perception still *pramā*?" Nyāya says yes—utility only *tests* truth for doubting agents.',
    argueToExposeIt:
      'Distinguish *criteriology* (how we test validity when in doubt) from *alethic metaphysics* (what makes cognition true).',
  },
  {
    id: 'dist-dharmakirti-dignaga-abhranta',
    trapName: 'The Dharmakīrti–Dignāga Identity Slip',
    subfield: 'Classical & Pramana Epistemology',
    severity: 'Subtle',
    confusedPair: 'Dignāga’s Definition of Pratyakṣa vs. Dharmakīrti’s Definition',
    whySmartLearnersFallForIt:
      'Both belong to the same Yogācāra–Sautrāntika Pramāṇa school and define perception as non-conceptual (*kalpanāpoḍha*).',
    exactDistinction:
      'Dignāga defined perception solely as *kalpanāpoḍha* (free from conceptual construction); Dharmakīrti famously added *abhrānta* ("non-erroneous") in *Nyāyabindu* 1.4 to disqualify purely sensory, non-conceptual illusions (like double-vision or hallucinated hair-threads) from valid perception.',
    primarySourceDisproof:
      'Dharmakīrti, Nyāyabindu 1.4 ("pratyakṣaṃ kalpanāpoḍham abhrāntam") explicitly amends Pramāṇasamuccaya 1.3.',
    quickDiagnosticTest:
      'Test a non-conceptual optical illusion (double moon from pressing one’s eyeball): Dignāga’s bare formula seems to let it in unless qualified; Dharmakīrti blocks it with *abhrānta*.',
    argueToExposeIt:
      'Point out the exact Sanskrit word Dharmakīrti added (*abhrānta*) and explain why raw sensory illusions forced the upgrade.',
  },
  {
    id: 'dist-akhyati-anyathakhyati',
    trapName: 'The Indian Illusion Collapse',
    subfield: 'Classical & Pramana Epistemology',
    severity: 'Lethal',
    confusedPair: 'Nyāya Anyathākhyāti vs. Prābhākara Akhyāti',
    whySmartLearnersFallForIt:
      'Both explain the exact same classic example (mistaking glistening mother-of-pearl for silver) while rejecting Advaita illusionism.',
    exactDistinction:
      'Nyāya’s *anyathākhyāti* diagnoses a genuine **single erroneous judgment** misattributing real silverness to the shell; Prābhākara’s *akhyāti* denies any false judgment occurs, claiming **non-discrimination** between two individually true cognitions (perceiving shiny object + remembering silver).',
    primarySourceDisproof:
      'Śālikanātha’s Prakaraṇapañcikā defends *akhyāti* specifically to leave *svataḥ prāmāṇya* intact without false cognitions.',
    quickDiagnosticTest:
      'Ask: "Does seeing shell-as-silver involve a single positive false belief?" Nyāya: Yes! Prābhākara: No, merely failure to notice a difference!',
    argueToExposeIt:
      'Test Prābhākara with Nyāya’s killer objection: why does the person actively reach down to pick up the shell if they merely failed to distinguish two separate true thoughts?',
  },
  {
    id: 'dist-propositional-doxastic',
    trapName: 'The Propositional–Doxastic Justification Swap',
    subfield: 'Justification & Epistemic Architecture',
    severity: 'Lethal',
    confusedPair: 'Propositional Justification vs. Doxastic Justification',
    whySmartLearnersFallForIt:
      'Both invoke the exact same body of good evidence available to the subject.',
    exactDistinction:
      'S has *propositional* justification for p iff S possesses evidence supporting p (whether or not S believes p or bases belief on it); S has *doxastic* justification iff S actually believes p *and* holds that belief *because* of (properly based upon) that good evidence.',
    primarySourceDisproof:
      'Conee & Feldman, "Evidentialism" (1985) and John Turri, "On the Relationship Between Propositional and Doxastic Justification" (2010).',
    quickDiagnosticTest:
      'Check the "Prejudiced Detective" test: does the detective hold airtight forensic proof of guilt (propositional: Yes) yet form his belief solely from bias or a lucky coin flip (doxastic: No)?',
    argueToExposeIt:
      'Note that you can have propositional justification for ¬p or p *without believing p at all*—doxastic justification requires the *basing relation*.',
  },
  {
    id: 'dist-mentalism-accessibilism',
    trapName: 'The Internalism Collapse',
    subfield: 'Justification & Epistemic Architecture',
    severity: 'Subtle',
    confusedPair: 'Epistemic Mentalism vs. Accessibilism',
    whySmartLearnersFallForIt:
      'Both are forms of Epistemic Internalism opposed to Process Reliabilism.',
    exactDistinction:
      'Accessibilism holds that all justifying factors must be *knowable via reflection alone*; Mentalism (Conee & Feldman 2001) holds only that justification supervenes on *non-factive mental states*—allowing stored memories or subtle phenomenal cues not immediately transparent to reflection to justify beliefs.',
    primarySourceDisproof:
      'Conee & Feldman, "Internalism Defended" (American Philosophical Quarterly, 2001).',
    quickDiagnosticTest:
      'Suppose a subconscious or subtle stored memory inside your mind influences credence before reflective retrieval: Accessibilism struggles unless retrieved; Mentalism accommodates it.',
    argueToExposeIt:
      'Show how Mentalism survives Williamson’s anti-luminosity critique against reflective transparency better than strict Accessibilism.',
  },
  {
    id: 'dist-given-modest-foundations',
    trapName: 'The Infallibilism–Foundationalism Illusion',
    subfield: 'Justification & Epistemic Architecture',
    severity: 'Classic',
    confusedPair: 'Classical Cartesian Foundationalism vs. Modest Foundationalism',
    whySmartLearnersFallForIt:
      'Skeptics routinely knock down Cartesian indubitability and treat all foundationalism as refuted.',
    exactDistinction:
      'Classical foundationalism demands basic beliefs be *infallible, indubitable, and incorrigible*; modest foundationalism requires only *non-inferential prima facie justification* that remains fully *fallible and defeasible*.',
    primarySourceDisproof:
      'Ernest Sosa, "The Raft and the Pyramid" (1980); Robert Audi, The Structure of Justification (1993).',
    quickDiagnosticTest:
      'Ask: "Can a basic perceptual belief turn out false or be defeated by new evidence?" Classical: No! Modest: Yes!',
    argueToExposeIt:
      'Point out that attacking foundationalism by pointing to optical illusions refutes only Cartesian infallibilism, leaving modest foundationalism untouched.',
  },
  {
    id: 'dist-coherentism-foundherentism',
    trapName: 'The Crossword Clue Erasure',
    subfield: 'Justification & Epistemic Architecture',
    severity: 'Subtle',
    confusedPair: 'Pure Coherentism vs. Haack’s Foundherentism',
    whySmartLearnersFallForIt:
      'Both reject traditional foundationalist linear chains ("pyramid") and emphasize mutual support among beliefs.',
    exactDistinction:
      'Pure coherentism admits *only* belief-to-belief inferential relations (inviting the Isolation Objection); Haack’s Foundherentism gives non-doxastic *sensory experience* an essential, non-arbitrary causal/evidential input role ("crossword clues") alongside belief coherence ("interlocking words").',
    primarySourceDisproof:
      'Susan Haack, Evidence and Inquiry (1993, Ch. 4) explicitly distinguishes experiential evidence from propositional reasons.',
    quickDiagnosticTest:
      'Does the view allow sensory experience itself (not just a pre-formed belief *about* experience) to constrain belief? Only Foundherentism does.',
    argueToExposeIt:
      'Invoke Haack’s crossword analogy: nobody can solve a completely blank crossword grid using intersecting letters alone without reading the external clues!',
  },
  {
    id: 'dist-environmental-intervening-luck',
    trapName: 'The Gettier Mechanism Collapse',
    subfield: 'Gettier, Luck & Modal Epistemology',
    severity: 'Lethal',
    confusedPair: 'Intervening Epistemic Luck (1963 Gettier) vs. Environmental Luck (Fake Barns)',
    whySmartLearnersFallForIt:
      'Both defeat knowledge for a justified true belief due to luck.',
    exactDistinction:
      'In *intervening* luck (Smith/Jones, Stopped Clock), luck breaks and rescues the actual causal/inferential link *between* justification and fact; in *environmental* luck (Fake Barn County), the actual perceptual link to the real barn is 100% intact and un-intervened—luck lies solely in unactualized nearby fakes.',
    primarySourceDisproof:
      'Duncan Pritchard, Epistemic Luck (2005); Ernest Sosa, A Virtue Epistemology (2007) explicitly treats Fake Barns differently from standard Gettier cases.',
    quickDiagnosticTest:
      'Did S rely on any false premise or malfunctioning device in the actual world? Yes → intervening luck; No (clean causal link) → environmental luck.',
    argueToExposeIt:
      'Note why Sosa grants Henry *animal knowledge* in Fake Barn County while denying it in standard Gettier cases: because Henry’s competence actually hit the real barn cleanly!',
  },
  {
    id: 'dist-normative-psychological-defeater',
    trapName: 'The Ignorance-Saves-Knowledge Fallacy',
    subfield: 'Gettier, Luck & Modal Epistemology',
    severity: 'Subtle',
    confusedPair: 'Psychological (Doxastic) Defeater vs. Normative / Factual Defeater',
    whySmartLearnersFallForIt:
      'If a subject ignores or refuses to read an obvious correction note, she holds no internal doubt.',
    exactDistinction:
      'A *psychological defeater* is a doubt or belief S actually holds; a *normative defeater* is evidence S *ought* to have recognized given her epistemic environment (preventing willful ignorance from preserving justification); a *factual defeater* (used in Gettier analyses) is an unknown external fact whose truth undermines S’s warrant.',
    primarySourceDisproof:
      'Jennifer Lackey (1999/2008) & John Pollock (1986) formalize psychological vs. normative defeaters.',
    quickDiagnosticTest:
      'If a doctor refuses to open a lab report sitting on her desk warning her test is flawed, does willful ignorance preserve her justification? Normative defeater says NO.',
    argueToExposeIt:
      'Use Lackey’s "Newspaper/Note" test: you cannot keep yourself epistemically justified merely by stuffing your ears against accessible counterevidence.',
  },
  {
    id: 'dist-kripke-red-barn-vs-closure',
    trapName: 'The Red Barn Confusion',
    subfield: 'Gettier, Luck & Modal Epistemology',
    severity: 'Lethal',
    confusedPair: 'Kripke’s Red Barn Objection vs. Skeptical BIV Closure Objection',
    whySmartLearnersFallForIt:
      'Both are famous objections to Nozick’s Sensitivity condition involving Closure-like entailments.',
    exactDistinction:
      'In the BIV objection, Nozick willingly bites the bullet by sacrificing *anti-skeptical* Closure ("hand → ¬BIV"); in Kripke’s Red Barn counterexample, Sensitivity fails on an **elementary conjunction elimination** ("red barn → barn") inside everyday non-skeptical life, making Nozick claim Henry knows "red barn" without knowing "barn"!',
    primarySourceDisproof:
      'Saul Kripke, Philosophical Troubles (2011, "Nozick on Knowledge") demonstrates conjunction-elimination collapse.',
    quickDiagnosticTest:
      'Ask: "Does the stronger claim depend on a unique perceptual color cue lacking in fake barns?" Yes—making the stronger conjunct *sensitive* while the weaker conjunct stays *insensitive*.',
    argueToExposeIt:
      'Explain why Nozick can say "Sure, skeptical hypotheses are special" on BIVs, yet cannot explain away knowing "red barn" while failing to know "barn"!',
  },
  {
    id: 'dist-pyrrhonian-academic-skepticism',
    trapName: 'The Self-Refuting Skeptic Trap',
    subfield: 'Skepticism, Closure & Contextualism',
    severity: 'Classic',
    confusedPair: 'Pyrrhonian Skepticism vs. Academic Skepticism',
    whySmartLearnersFallForIt:
      'People habitually use "skeptic" to mean anyone claiming "nothing can be known".',
    exactDistinction:
      'Academic Skeptics (Carneades/Arcesilaus, as portrayed by Sextus) assert the negative dogma that *nothing can be known* (which critics attack as self-refuting); Pyrrhonians (Sextus Empiricus) suspend judgment even on whether knowledge is possible, practicing ongoing inquiry (*skepsis*) toward *isostheneia* and *ataraxia*.',
    primarySourceDisproof:
      'Sextus Empiricus, Outlines of Pyrrhonism I.1–4 & I.226–235.',
    quickDiagnosticTest:
      'Ask the skeptic: "Do you *know* or assert that knowledge is impossible?" Academic: Yes (or plausibly so); Pyrrhonian: I suspend judgment on that too!',
    argueToExposeIt:
      'Remind audiences that the Greek root *skeptikos* literally means "inquirer/investigator", not "negator".',
  },
  {
    id: 'dist-hinge-vs-foundational',
    trapName: 'The Hinge-as-Basic-Belief Mistake',
    subfield: 'Skepticism, Closure & Contextualism',
    severity: 'Lethal',
    confusedPair: 'Wittgensteinian Hinge Commitment vs. Foundationalist Basic Belief',
    whySmartLearnersFallForIt:
      'Both sit at the bottom of inquiry and halt epistemic regresses.',
    exactDistinction:
      'Foundationalist basic beliefs are **epistemically justified** (by intuition, seemings, or reliable perception) and serve as **evidence/premises** for non-basic knowledge; Hinge commitments (Wittgenstein/Pritchard) are **arational, non-evidential** background certainties neither justified nor doubtable—making Moore’s "I *know* here is one hand" a category mistake.',
    primarySourceDisproof:
      'Ludwig Wittgenstein, On Certainty §§151–153, §§341–344; Duncan Pritchard, Epistemic Angst (2016).',
    quickDiagnosticTest:
      'Can you say "My evidence justifies believing the world didn’t begin 5 minutes ago"? Foundationalism tries to justify it; Hinge theory says demanding evidence misunderstands hinges.',
    argueToExposeIt:
      'Quote Wittgenstein’s punchline to Moore: when you try to say "I know I have hands" in philosophy class, you aren’t offering evidence—you’re displaying a grammatical/practice hinge.',
  },
  {
    id: 'dist-seeming-vs-belief',
    trapName: 'The Appearance–Belief Collapse',
    subfield: 'Perception, A Priori & Epistemic Norms',
    severity: 'Classic',
    confusedPair: 'Phenomenal Seeming (Huemer) vs. Doxastic Belief',
    whySmartLearnersFallForIt:
      'When it looks to you as if p, you ordinarily also believe p.',
    exactDistinction:
      'A *seeming* is a non-doxastic mental state with propositional forcefulness ("feels true") that persists even when defeated by rational belief—whereas a *belief* yields to counterevidence.',
    primarySourceDisproof:
      'Michael Huemer, Skepticism and the Veil of Perception (2001, Ch. 5) uses the Müller-Lyer illusion.',
    quickDiagnosticTest:
      'Look at the Müller-Lyer lines after measuring them with a ruler: do you *believe* they are unequal (No) vs. do they still *seem* unequal (Yes)?',
    argueToExposeIt:
      'If seemings were beliefs, Phenomenal Conservatism would absurdly claim "believing p justifies believing p"!',
  },
  {
    id: 'dist-swamping-vs-luck',
    trapName: 'The Swamping–Gettier Confusion',
    subfield: 'Virtue & Knowledge-First Epistemology',
    severity: 'Subtle',
    confusedPair: 'The Swamping / Meno Value Problem vs. The Gettier Problem',
    whySmartLearnersFallForIt:
      'Both pit reliable/justified true belief against merely lucky true belief.',
    exactDistinction:
      'The Gettier Problem is *descriptive/analytic* (does JTB suffice for knowledge? No); the Swamping Problem is *axiological/normative* (even assuming Reliable True Belief IS knowledge, why is it *more valuable* than lucky true belief if reliability only has instrumental value toward truth?).',
    primarySourceDisproof:
      'Linda Zagzebski, "The Search for the Source of Epistemic Good" (2003); Jonathan Kvanvig (2003).',
    quickDiagnosticTest:
      'Notice the Swamping Problem hurts *non-Gettiered* reliable true belief too! Even when no Gettier luck occurs, truth still swamps instrumental reliability.',
    argueToExposeIt:
      'Say clearly: "Gettier asks *what knowledge is*; Meno/Swamping asks *why knowledge is worth more than true guesswork*."',
  },
  {
    id: 'dist-animal-vs-reflective',
    trapName: 'The Animal Knowledge Species Fallacy',
    subfield: 'Virtue & Knowledge-First Epistemology',
    severity: 'Classic',
    confusedPair: 'Sosa’s Animal Knowledge vs. Non-Human Animal Cognition',
    whySmartLearnersFallForIt:
      'The label "animal knowledge" literally evokes dogs, birds, or chimpanzees.',
    exactDistinction:
      'In Sosa’s taxonomy, *animal knowledge* simply means unreflective, first-order apt belief (accurate *because* of competence) enjoyed routinely by adult humans whenever walking, reading, or glancing around; *reflective knowledge* adds second-order aptness endorsing that one’s first-order competence fits the situation.',
    primarySourceDisproof:
      'Ernest Sosa, A Virtue Epistemology (2007, Ch. 2) & Reflective Knowledge (2009).',
    quickDiagnosticTest:
      'Does a physics professor instantly recognizing a blue mug on her desk exercise animal knowledge? Yes—reflective knowledge isn’t required for ordinary human animal knowledge.',
    argueToExposeIt:
      'Point out that Descartes’s atheist geometer (who lacks meta-assurance of a non-deceiving God) is Sosa’s own paradigm of *human* animal knowledge without reflective knowledge!',
  },
  {
    id: 'dist-kna-vs-truth-norm',
    trapName: 'The Conversational Propriety Collapse',
    subfield: 'Virtue & Knowledge-First Epistemology',
    severity: 'Subtle',
    confusedPair: 'Knowledge Norm of Assertion (KNA) vs. Truth Norm or Sincerity Norm',
    whySmartLearnersFallForIt:
      'In everyday life, asserting true beliefs you sincerely hold rarely draws criticism.',
    exactDistinction:
      'The Truth Norm ("assert p only if p is true") licenses lucky guesses and ungrounded lottery assertions ("your ticket lost!") whenever they turn out true; only KNA ("assert p only if you *know* p") explains why asserting a 99.999%-probable lottery loss before drawing is normatively broken even when the ticket genuinely loses!',
    primarySourceDisproof:
      'Timothy Williamson, Knowledge and Its Limits (2000, Ch. 11, pp. 246–252).',
    quickDiagnosticTest:
      'Run the Lottery Assertion test: ticket #482 lost in reality and had 0.999999 odds against winning—yet if I told you flatly "Your ticket lost" before the draw, did I break a norm? KNA says Yes; Truth Norm struggles.',
    argueToExposeIt:
      'Challenge a defender of the Truth Norm to explain why "It’s raining, though I don’t know it’s raining" sounds broken despite expressing two compatible true claims!',
  },
  {
    id: 'dist-dutch-book-truth-guarantee',
    trapName: 'The Bayesian Profit Myth',
    subfield: 'Formal & Bayesian Epistemology',
    severity: 'Classic',
    confusedPair: 'Coherence (Dutch Book Immunity) vs. Truth / Positive Profit Guarantee',
    whySmartLearnersFallForIt:
      'Saying "coherence avoids sure loss" tricks learners into thinking Bayesian agents never lose bets or reach truth automatically.',
    exactDistinction:
      'Dutch Book theorems establish **internal consistency across credences** (avoiding guaranteed loss *regardless* of world outcomes); a 100%-coherent Bayesian who starts with crazy priors can still lose massive bets on contingent false claims until evidence updates her.',
    primarySourceDisproof:
      'Frank P. Ramsey, "Truth and Probability" (1926); David Christensen, Putting Logic in Its Place (2004).',
    quickDiagnosticTest:
      'Assign P(Coin = Heads) = 0.99 and P(Tails) = 0.01 on a fair coin: completely probabilistically coherent, yet you will lose money repeatedly when betting at 99:1 odds!',
    argueToExposeIt:
      'Separate *structural coherence* (Probability Axioms) from *empirical calibration* (Principal Principle & evidence).',
  },
  {
    id: 'dist-grue-color-change',
    trapName: 'The Chameleon Emerald Misreading',
    subfield: 'Formal & Bayesian Epistemology',
    severity: 'Lethal',
    confusedPair: 'Goodman’s "Grue" Predicate vs. Emeralds Changing Color at Time T',
    whySmartLearnersFallForIt:
      'Intuitively, green-before-T and blue-after-T sounds like a miraculous physical color-flip.',
    exactDistinction:
      'An object is **grue** iff (examined before T and green) OR (not so examined and blue). Thus a *static blue emerald* discovered after T is grue permanently without changing color—and a permanently green emerald changes *only relative to grue/bleen*!',
    primarySourceDisproof:
      'Nelson Goodman, Fact, Fiction, and Forecast (1955, Ch. 3, pp. 74–80) demonstrates temporal symmetry between green/blue and grue/bleen.',
    quickDiagnosticTest:
      'Suppose an emerald sits untouched in a cave until after T, and is blue the whole time: is it grue? YES—zero color-change occurred!',
    argueToExposeIt:
      'Show the symmetry twist: from a grue/bleen native speaker’s perspective, *green* is the bizarre predicate requiring an emerald to switch from grue to bleen at T!',
  },
  {
    id: 'dist-old-evidence-forget',
    trapName: 'The Counterfactual Amnesia Caricature',
    subfield: 'Formal & Bayesian Epistemology',
    severity: 'Subtle',
    confusedPair: 'Glymour’s Problem of Old Evidence vs. Psychological Memory Deletion',
    whySmartLearnersFallForIt:
      'Solving P(E) = 1 by asking "what would prior P(H) have been without E?" sounds like demanding scientists literally wipe their memories.',
    exactDistinction:
      'Bayesian counterfactual/entailment solutions (Howson, Garber, Sprenger) evaluate **idealized logical/structural probability assignments** (or credence upon discovering the new deductive link *H ⊢ E*), NEVER prescribing actual psychological forgetting!',
    primarySourceDisproof:
      'Daniel Garber, "Old Evidence and Logical Omniscience in Bayesian Confirmation Theory" (1983).',
    quickDiagnosticTest:
      'Notice Einstein didn’t forget Mercury’s orbit in 1915; he discovered the *deductive entailment* that General Relativity predicts the exact 43 arcseconds/century anomaly.',
    argueToExposeIt:
      'Show how Garber relaxes *logical omniscience* so learning a mathematical derivation (*H entails E*) shifts credences even when P(E) = 1.',
  },
  {
    id: 'dist-echo-chamber-bubble',
    trapName: 'The Bubble–Echo Chamber Conflation',
    subfield: 'Social Epistemology, Testimony & Disagreement',
    severity: 'Lethal',
    confusedPair: 'Epistemic Bubble vs. Echo Chamber (C. Thi Nguyen)',
    whySmartLearnersFallForIt:
      'Both describe closed, polarized social information ecosystems insulated from outside viewpoints.',
    exactDistinction:
      'An *epistemic bubble* excludes outside voices passively via **omission** (and collapses easily once missed facts enter); an *echo chamber* actively **discredits** outside sources in advance via cultivated distrust, treating outside counterevidence as proof of conspiracy.',
    primarySourceDisproof:
      'C. Thi Nguyen, "Echo Chambers and Epistemic Bubbles" (Episteme, 2020, pp. 142–150).',
    quickDiagnosticTest:
      'Drop credible counterevidence into the community: if members pause and revise, it was a bubble; if they mock the evidence as "planted lies proving our leader’s warning", it’s an echo chamber.',
    argueToExposeIt:
      'Explain why "adding more fact-checks" cures bubbles yet regularly *backfires* inside echo chambers without first repairing social trust.',
  },
  {
    id: 'dist-quieting-smothering-hermeneutical',
    trapName: 'The Epistemic Silencing Triplet Mix-Up',
    subfield: 'Social Epistemology, Testimony & Disagreement',
    severity: 'Subtle',
    confusedPair: 'Fricker’s Hermeneutical Injustice vs. Dotson’s Testimonial Quieting vs. Smothering',
    whySmartLearnersFallForIt:
      'All three explain how marginalized speakers’ experiences fail to register in public discourse.',
    exactDistinction:
      'Hermeneutical Injustice (Fricker) = **collective lack of shared interpretive concepts**; Testimonial Quieting (Dotson) = **audience refuses to treat speaker as a knower**; Testimonial Smothering (Dotson) = **speaker self-truncates** unsafe testimony facing an audience exhibiting testimonial incompetence.',
    primarySourceDisproof:
      'Miranda Fricker (2007, Ch. 7); Kristie Dotson, "Tracking Epistemic Violence" (Hypatia, 2011).',
    quickDiagnosticTest:
      'Ask: "Does the speaker have the right words ready yet stay silent out of fear the audience will twist them?" → Smothering! "Are the words themselves missing culturally?" → Hermeneutical!',
    argueToExposeIt:
      'Also cite Dotson’s fourth category—*contributory injustice* (2012)—where marginalized concepts DO exist, yet dominant audiences willfully refuse to learn them.',
  },
];
