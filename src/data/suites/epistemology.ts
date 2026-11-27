import type { PhilosophySuite } from '../../types/philosophy';

const epistemology: PhilosophySuite = {
  id: 'epistemology',
  code: '03',
  title: 'Epistemology',
  subtitle: 'Justification, Gettier Cases, Reliabilism & Skepticism',
  group: 'Core Foundations',
  guideWords: 'PRAMA — CONTEXTUALISM',
  summary:
    'Epistemology investigates the nature, sources, structure, and limits of knowledge and justified belief—bridging classical Plato-Descartes-Hume foundations, Nyaya and Buddhist pramana theory, post-Gettier analyses, virtue and knowledge-first turns, and skeptical contextualism.',
  primarySources: [
    'Plato, Meno (97a–98a) & Theaetetus (151d–210b)',
    'Gautama, Nyaya Sutra (1.1.3–1.1.8); Dharmakirti, Nyayabindu & Pramanavarttika',
    'René Descartes, Meditations on First Philosophy (1641)',
    'David Hume, An Enquiry Concerning Human Understanding (1748, Sec. IV–V, XII)',
    'G. E. Moore, "Proof of an External World" (1939)',
    'Edmund Gettier, "Is Justified True Belief Knowledge?" (Analysis, 1963)',
    'W. V. O. Quine, "Epistemology Naturalized" (1969)',
    'Alvin Goldman, "Discrimination and Perceptual Knowledge" (1976) & "What Is Justified Belief?" (1979)',
    'Ernest Sosa, "The Raft and the Pyramid" (1980) & A Virtue Epistemology (2007)',
    'Robert Nozick, Philosophical Explanations (1981, Ch. 3)',
    'Laurence BonJour, The Structure of Empirical Knowledge (1985)',
    'Keith DeRose, "Solving the Skeptical Problem" (1995); David Lewis, "Elusive Knowledge" (1996)',
    'Timothy Williamson, Knowledge and Its Limits (2000)',
    'Miranda Fricker, Epistemic Injustice (2007)',
  ],
  etymologyLexicon: [
    {
      term: 'Epistēmē',
      transliteration: 'ἐπιστήμη',
      tradition: 'Ancient Greek (Plato, Aristotle)',
      meaning:
        'Knowledge or scientific understanding, distinguished in Plato’s Meno from mere true opinion (alēthēs doxa) by being "tethered" through an account of the reason why (aitias logismos).',
      source: 'Plato, Meno 97e–98a; Theaetetus 201c–210b',
    },
    {
      term: 'Pramā / Pramāṇa',
      transliteration: 'प्रमा / प्रमाण',
      tradition: 'Indian Epistemology (Nyaya, Mimamsa, Buddhist)',
      meaning:
        'Prama is veridical, non-erroneous, presentational cognition of an object as it really is; pramana is the accredited instrument or reliable cognitive process that produces prama (perception, inference, comparison, testimony).',
      source: 'Gautama, Nyaya Sutra 1.1.3; Vatsyayana, Nyaya Bhashya',
    },
    {
      term: 'Externalism (Epistemic)',
      tradition: 'Contemporary Analytic Epistemology (Goldman, Sosa, Williamson)',
      meaning:
        'The view that factors conferring epistemic justification or knowledge—such as process reliability, proper function, causal connection, or safety—need not be cognitively accessible to the believer via reflection.',
      source: 'Alvin Goldman, "What Is Justified Belief?" (1979)',
    },
    {
      term: 'Safety vs. Sensitivity',
      tradition: 'Modal Epistemology (Nozick, Sosa, Williamson)',
      meaning:
        'Sensitivity (Nozick): if p were false, S wouldn’t believe p. Safety (Sosa/Williamson): S could not easily have falsely believed p (in nearby worlds where S believes p, p is true).',
      source: 'Robert Nozick (1981); Ernest Sosa (1999); Timothy Williamson (2000)',
    },
    {
      term: 'Contextualism (Epistemic)',
      tradition: 'Contemporary Analytic Epistemology (DeRose, Cohen, Lewis)',
      meaning:
        'The semantic thesis that the truth conditions of knowledge-attributions ("S knows that p") shift with the conversational standards of the *ascriber*’s context (raising standards in skeptical contexts without altering S’s own evidence).',
      source: 'Keith DeRose, "Solving the Skeptical Problem" (1995); David Lewis, "Elusive Knowledge" (1996)',
    },
    {
      term: 'Epistemic Injustice',
      tradition: 'Social Epistemology (Miranda Fricker)',
      meaning:
        'A wrong done to someone specifically in their capacity as a knower—either testimonial injustice (prejudicial credibility deficit) or hermeneutical injustice (a structural gap in collective interpretive resources obscuring someone’s social experience).',
      source: 'Miranda Fricker, Epistemic Injustice (2007)',
    },
  ],
  progressionLadder: [
    {
      tier: 'Basic',
      focus: 'JTB, Rationalism vs. Empiricism & Pramanas',
      competency:
        'State the tripartite JTB analysis of knowledge, trace Descartes’s Method of Doubt and Hume’s Problem of Induction, and identify the four Nyaya pramanas.',
      diagnosticCheck:
        'Can you explain why Plato in Meno says true belief alone is inferior to knowledge ("tethered statues of Daedalus") and list the four Nyaya pramanas?',
    },
    {
      tier: 'Intermediate',
      focus: 'Gettier Problem, Architecture of Justification & Reliabilism',
      competency:
        'Diagnose why Gettier counterexamples break JTB via epistemic luck, compare Foundationalism, Coherentism, and Infinitism (Agrippan Trilemma), and contrast Internalism with Process Reliabilism.',
      diagnosticCheck:
        'Can you explain how Fake Barn County differs from original Gettier cases and why BonJour’s Norman the Clairvoyant challenges reliabilism?',
    },
    {
      tier: 'Advanced',
      focus: 'Modal Conditions, Closure, Contextualism & Virtue Epistemology',
      competency:
        'Compare Sensitivity (which rejects Epistemic Closure) with Safety (which preserves Closure), analyze Sosa’s AAA virtue epistemology, and contrast Epistemic Contextualism with Pragmatic Encroachment.',
      diagnosticCheck:
        'Can you show why Nozick’s sensitivity fails epistemic closure on "I have hands → I am not a BIV", whereas safety preserves it?',
    },
    {
      tier: 'Expert',
      focus: 'Knowledge-First, Formal/Bayesian Epistemology & Social Epistemology',
      competency:
        'Evaluate Williamson’s Knowledge-First program (K = E, anti-luminosity), Bayesian Dutch Book / conditionalization and Peer Disagreement (Conciliationism vs. Steadfastness), and Fricker’s testimonial/hermeneutical injustice.',
      diagnosticCheck:
        'Can you reconstruct Williamson’s anti-luminosity sorites argument showing no non-trivial condition (even being in pain or knowing) is always transparent to itself?',
    },
  ],
  coreConcepts: [
    {
      id: 'gettier-problem',
      name: 'Gettier Counterexamples & Double Luck',
      tier: 'Basic',
      definition:
        'Edmund Gettier (1963) refuted the sufficiency of Justified True Belief (JTB) for knowledge by showing cases where a subject holds a justified false belief and deductively infers a conclusion that happens to be true by pure coincidence.',
      mechanism:
        'As Zagzebski formalized, Gettier cases follow a "double-luck" recipe: bad epistemic luck makes a justified premise false (or disconnects evidence from truth), and a second stroke of good luck makes the resulting belief true anyway—so truth is not achieved *because* of justification.',
      primarySource: 'Edmund Gettier, "Is Justified True Belief Knowledge?" (Analysis, 1963)',
      recallAnchor: 'Gettier = JTB + (bad luck breaks link) + (good luck rescues truth).',
    },
    {
      id: 'agrippan-trilemma',
      name: 'The Agrippan Trilemma & Epistemic Architecture',
      tier: 'Intermediate',
      definition:
        'Every demand for further justification forces a trilemma: infinite regress (Infinitism), circular reasoning (Coherentism), or stopping at ungrounded/self-justifying basic beliefs (Foundationalism).',
      mechanism:
        'Classic foundationalism posits infallible sensory/a priori foundations; modest foundationalism allows fallible, defeasible basic beliefs (perception, memory); coherentism rejects linear support in favor of holistic web-coherence (Neurath’s boat).',
      primarySource: 'Sextus Empiricus, Outlines of Pyrrhonism I.164–177; Ernest Sosa, "The Raft and the Pyramid" (1980)',
      recallAnchor: 'Agrippa’s 3 horns: Regress (Infinitism) / Circle (Coherentism) / Stop (Foundationalism).',
    },
    {
      id: 'process-reliabilism',
      name: 'Process Reliabilism & The Generality Problem',
      tier: 'Intermediate',
      definition:
        'Alvin Goldman’s externalist theory: a belief is justified iff it is produced by a cognitive process type that reliably yields a high truth-to-falsity ratio, regardless of whether the believer knows the process is reliable.',
      mechanism:
        'Reliabilism solves regress and handles naive/animal knowers, yet faces BonJour’s Clairvoyant objection (reliable unconscious faculties intuitively lack justification) and Conee & Feldman’s Generality Problem (any token process belongs to many process types—from narrow infallible ones to broad unreliable ones).',
      primarySource: 'Alvin Goldman, "What Is Justified Belief?" (1979); Earl Conee & Richard Feldman (1998)',
      recallAnchor: 'Externalist justification = reliable process; main internal flaw = Generality Problem.',
    },
    {
      id: 'nozick-tracking-vs-safety',
      name: 'Sensitivity, Safety & Epistemic Closure',
      tier: 'Advanced',
      definition:
        'Nozick’s Truth-Tracking defines knowledge via sensitivity ("if p were false, S wouldn’t believe p"), which famously forces rejecting Epistemic Closure (knowing H and H → ¬BIV does not yield knowing ¬BIV). Sosa and Williamson replace sensitivity with Safety ("in nearby worlds where S believes p, p is true").',
      mechanism:
        'I am NOT sensitive to ¬BIV (if I were a BIV, I would still believe I’m not a BIV), yet my ordinary belief "I have hands" IS sensitive (if I lacked hands in a car crash, I wouldn’t believe I have hands). Safety holds for ¬BIV too because BIV worlds are modally distant, preserving Closure.',
      primarySource: 'Robert Nozick, Philosophical Explanations (1981); Ernest Sosa (1999); Timothy Williamson (2000)',
      recallAnchor: 'Sensitivity breaks Closure on BIV; Safety keeps Closure because BIV worlds are far.',
    },
    {
      id: 'sosa-virtue-epistemology',
      name: 'Sosa’s AAA Virtue Epistemology (Aptness)',
      tier: 'Advanced',
      definition:
        'Ernest Sosa models knowledge as a cognitive performance evaluated along three dimensions: Accuracy (truth), Adroitness (manifesting epistemic competence), and Aptness (accurate *because* adroit—truth explained by competence rather than luck).',
      mechanism:
        'Like an archer hitting a target: a gust of wind blowing an arrow off course and another gust blowing it back onto the bullseye is accurate and adroit, yet NOT apt (a Gettier analogue). Animal knowledge is apt belief; reflective knowledge adds aptness at the meta-level (knowing one’s competence fits the environment).',
      primarySource: 'Ernest Sosa, A Virtue Epistemology: Apt Belief and Reflective Knowledge (2007)',
      recallAnchor: 'Accurate (true) + Adroit (skilled) + Apt (true BECAUSE skilled) = Knowledge.',
    },
    {
      id: 'contextualism-vs-ssi',
      name: 'Epistemic Contextualism vs. Pragmatic Encroachment',
      tier: 'Advanced',
      definition:
        'Contextualism (DeRose, Cohen, Lewis) holds that "knows" is context-sensitive to the *speaker/ascriber’s* conversational standards (whether skeptical error possibilities are raised). Subject-Sensitive Invariantism / Pragmatic Encroachment (Hawthorne, Stanley, Fantl & McGrath) holds that the *subject’s* practical stakes determine whether they know.',
      mechanism:
        'In DeRose’s Bank Cases, Hannah has the same evidence in Low Stakes and High Stakes: Contextualism says Hannah can truly self-ascribe "I know" in Low Stakes while an ascriber in High Stakes truly denies "Hannah knows"; Pragmatic Encroachment says Hannah genuinely ceases to know when the cost of error skyrockets.',
      primarySource: 'Keith DeRose (1992/1995); Jason Stanley, Knowledge and Practical Interests (2005)',
      recallAnchor: 'Contextualism = ascriber’s context moves bar; Pragmatic Encroachment = subject’s stakes move bar.',
    },
    {
      id: 'williamson-knowledge-first',
      name: 'Williamson’s Knowledge-First & E = K',
      tier: 'Expert',
      definition:
        'Timothy Williamson reverses the post-Gettier program: knowledge is NOT belief plus justification plus an anti-Gettier patch; knowledge is the most general factive mental state, prime and unanalyzable, from which belief, justification, and evidence (E = K) are explained.',
      mechanism:
        'Equating one’s total evidence with one’s knowledge (E = K) explains why BIV scenarios yield unequal evidence compared to ordinary life, grounds the Knowledge Norm of Assertion (assert p only if you know p), and pairs with anti-luminosity (no non-trivial mental condition is always knowably present).',
      primarySource: 'Timothy Williamson, Knowledge and Its Limits (2000)',
      recallAnchor: 'Knowledge is primitive (no JTB+X); E = K; Assertion norm = Know p.',
    },
  ],
  conceptualChains: [
    {
      id: 'chain-post-gettier',
      title: 'The Post-Gettier Epicycle: JTB → Causal/Tracking → Virtue & Knowledge-First',
      arcSummary:
        'Tracks the 60-year attempt to repair or transcend the tripartite JTB definition after Gettier’s 1963 paper.',
      steps: [
        {
          stepNumber: 1,
          label: 'Tripartite JTB Analysis',
          thinkerOrText: 'Plato (Meno/Theaetetus) & A. J. Ayer / Chisholm',
          claim: 'S knows p iff p is true, S believes p, and S is justified in believing p.',
          transitionWhy: 'Gettier (1963) shows justified true beliefs inferred from justified falsehoods fail to be knowledge.',
        },
        {
          stepNumber: 2,
          label: 'No-False-Lemmas & Causal Patches',
          thinkerOrText: 'Clark (1963), Goldman (1967)',
          claim: 'Requires no false intermediate lemmas or requires an appropriate causal chain from fact p to S’s belief.',
          transitionWhy: 'Carl Ginet’s Fake Barn County (1976) exhibits an intact causal perceptual link to a real barn yet fails knowledge due to nearby environmental luck.',
        },
        {
          stepNumber: 3,
          label: 'Modal Tracking, Safety & Virtue Aptness',
          thinkerOrText: 'Nozick (1981), Sosa (2007), Zagzebski (1994/1996)',
          claim: 'Knowledge requires modal robustness (sensitivity/safety) or truth achieved *because* of intellectual virtue (aptness).',
          transitionWhy: 'Zagzebski argues any JTB+X analysis where X doesn’t entail truth remains vulnerable to Gettier double-luck.',
        },
        {
          stepNumber: 4,
          label: 'Knowledge-First Reversal',
          thinkerOrText: 'Timothy Williamson, Knowledge and Its Limits (2000)',
          claim: 'Abandons reductive analysis altogether: knowledge is an unanalyzable factive mental state explaining evidence (E = K) and justified belief.',
          transitionWhy: 'Shifts debate toward whether knowledge is truly a single natural mental state and whether E = K handles uncertain perceptual evidence.',
        },
      ],
    },
    {
      id: 'chain-skepticism-closure',
      title: 'Cartesian Skepticism, Moorean Shift & Contextualist Resolution',
      arcSummary:
        'Follows how modern epistemology confronts external-world skepticism driven by the Epistemic Closure principle.',
      steps: [
        {
          stepNumber: 1,
          label: 'Cartesian Evil Demon / BIV Skeptical Argument',
          thinkerOrText: 'René Descartes, Meditation I (1641); Hilary Putnam (1981)',
          claim: 'If I know I have hands, and I know having hands entails I am not a handless BIV, then by Closure I must know I am not a BIV. Since I don’t know I’m not a BIV, I don’t know I have hands.',
          transitionWhy: 'Forces epistemologists either to accept skepticism, reject Closure, or reject the anti-BIV premise.',
        },
        {
          stepNumber: 2,
          label: 'The Moorean Shift',
          thinkerOrText: 'G. E. Moore, "Proof of an External World" (1939)',
          claim: 'Flips modus tollens to modus ponens: I am far more certain that "here is one hand" than of any skeptical premise, so by Closure I know I am not a BIV.',
          transitionWhy: 'Critics (Crispin Wright) charge Moore’s proof commits "epistemic transmission failure" / bootstrapping.',
        },
        {
          stepNumber: 3,
          label: 'Closure-Denial (Relevant Alternatives / Sensitivity)',
          thinkerOrText: 'Fred Dretske (1970); Robert Nozick (1981)',
          claim: 'Grants we don’t know ¬BIV while preserving everyday knowledge by denying that knowledge closes under known entailment.',
          transitionWhy: 'Denying Closure strikes most epistemologists as an "abominable conjunction" ("I know I have hands, yet I don’t know I’m not a handless BIV").',
        },
        {
          stepNumber: 4,
          label: 'Epistemic Contextualism',
          thinkerOrText: 'Keith DeRose (1995); David Lewis (1996)',
          claim: 'Preserves Closure inside every fixed context: in ordinary contexts both "I know I have hands" and "I know I’m not a BIV" are true; raising the BIV possibility shifts conversational standards so *both* become false.',
          transitionWhy: 'Faces semantic objections from invariantists (Hawthorne, Stanley) who deny "knows" behaves like a gradable indexical.',
        },
      ],
    },
    {
      id: 'chain-indian-pramana',
      title: 'Nyaya Realism vs. Buddhist Dignaga-Dharmakirti Epistemology',
      arcSummary:
        'Traces classical Indian debates over the instruments of knowledge (pramanas), perception, and conceptual construction.',
      steps: [
        {
          stepNumber: 1,
          label: 'Nyaya Pluralist Realism (Four Pramanas)',
          thinkerOrText: 'Gautama, Nyaya Sutra 1.1.3–8',
          claim: 'Veridical cognition (prama) arises via four irreducible pramanas: perception (pratyaksha), inference (anumana), comparison (upamana), and reliable testimony (shabda), grasping real substances and universals.',
          transitionWhy: 'Dignaga challenges Nyaya by reducing pramanas to only two, arguing testimony and comparison collapse into inference.',
        },
        {
          stepNumber: 2,
          label: 'Dignaga-Dharmakirti Dual Pramana Theory',
          thinkerOrText: 'Dignaga, Pramanasamuccaya; Dharmakirti, Nyayabindu',
          claim: 'Only two pramanas exist because reality has two object-domains: unique momentary particulars (svalakshana) grasped by non-conceptual perception (kalpanapodha), and general concepts (samanyalakshana) grasped by inference.',
          transitionWhy: 'Nyaya (Udayana, Gangesha) defends conceptual determinate perception (savikalpaka pratyaksha) and real universals against Buddhist nominalism (apoha).',
        },
        {
          stepNumber: 3,
          label: 'Intrinsic vs. Extrinsic Validity (Svatah vs. Paratah Pramanya)',
          thinkerOrText: 'Kumarila Bhatta (Mimamsa) vs. Nyaya',
          claim: 'Mimamsa argues cognitions are *intrinsically* valid (svatah pramanya) unless defeated—mirroring conservative phenomenalism—whereas Nyaya argues validity is *extrinsically* established (paratah pramanya) via fruitful practical verification (pravritti-samarthya).',
          transitionWhy: 'Parallels modern Western debates between epistemic conservatism/phenomenal conservatism (Huemer) and externalist reliability checks.',
        },
      ],
    },
  ],
  argumentReconstructions: [
    {
      id: 'arg-hume-induction',
      title: 'Hume’s Skeptical Argument Concerning Induction',
      proponent: 'David Hume',
      sourceWork: 'An Enquiry Concerning Human Understanding, Sec. IV, Part II (1748)',
      premises: [
        'P1 (Exhaustive Fork): Any non-trivial rational justification for inferring unobserved/future cases from observed/past cases ("the future will resemble the past", Uniformity of Nature) must be either demonstrative (relations of ideas) or probable/inductive (matters of fact).',
        'P2 (No Demonstrative Proof): A change in the course of nature involves no logical contradiction, so Uniformity of Nature cannot be proved demonstratively a priori.',
        'P3 (No Non-Circular Inductive Proof): Trying to prove Uniformity of Nature from past success of induction ("induction worked before, so it will keep working") begs the question—assuming the very inductive principle being justified.',
      ],
      conclusion:
        'Therefore, inductive inference rests not on rational justification, but on non-rational custom/habit (Sec. V).',
      classicObjection:
        'Hans Reichenbach ("Pragmatic Vindication") argues that even without proving nature is uniform, *if* any method can succeed in predicting regularities, the straight inductive rule will converge on truth—making induction pragmatically rational as a best bet.',
      counterReply:
        'Critics note Reichenbach’s vindication guarantees only asymptotic convergence in the infinite limit, offering no epistemic reason to trust induction in any finite human horizon (and Goodman’s "grue" paradox shows infinitely many rules satisfy past data equally well).',
    },
    {
      id: 'arg-bonjour-clairvoyant',
      title: 'BonJour’s Norman the Clairvoyant Argument Against Pure Reliabilism',
      proponent: 'Laurence BonJour',
      sourceWork: 'Laurence BonJour, The Structure of Empirical Knowledge (1985, Ch. 3)',
      premises: [
        'P1 (Reliabilist Condition): Pure process reliabilism holds that S’s belief that p is epistemically justified iff it is produced by a reliable cognitive process (and no undefeated defeaters are possessed by S).',
        'P2 (Norman Scenario): Norman possesses a genuinely reliable clairvoyant faculty and forms the true belief that the President is in New York City, yet Norman has zero evidence for or against having clairvoyance—from his own perspective, the belief pops into his head inexplicably.',
        'P3 (Epistemic Irresponsibility): Intuitively, Norman is epistemically irresponsible/irrational in holding this ungrounded hunch without any reflective reasons or awareness of its source, so he is NOT justified.',
      ],
      conclusion:
        'Therefore, externalist reliability without internalist cognitive access/reasons is insufficient for epistemic justification.',
      classicObjection:
        'Alvin Goldman and virtue reliabilists reply that Norman violates a *negative* coherence/no-defeater condition: given Norman’s background beliefs that humans don’t get sudden psychic flashes about distant presidents, Norman *possesses* an undefeated defeater—whereas a child or animal forming reliable perceptual beliefs without meta-beliefs is genuinely justified.',
      counterReply:
        'BonJour (and internalists like Conee & Feldman) respond by tweaking the scenario (Truetemp with an implanted unknown thermostat chip) so the subject lacks background anti-chip beliefs—arguing the intuition of non-justification persists whenever a belief is completely opaque to the believer’s subjective perspective.',
    },
    {
      id: 'arg-williamson-anti-luminosity',
      title: 'Williamson’s Anti-Luminosity Argument Against Cartesian Transparency',
      proponent: 'Timothy Williamson',
      sourceWork: 'Timothy Williamson, Knowledge and Its Limits (2000, Ch. 4)',
      premises: [
        'P1 (Definition of Luminosity): Condition C is luminous iff whenever C obtains, one is in a position to *know* that C obtains (e.g., Cartesian claims that "being in pain" or "having justification" is always transparent).',
        'P2 (Margin for Error): Because human cognitive discrimination has finite precision, knowing that C obtains at time t_i requires that C still obtains in nearby indiscriminable cases—specifically at t_{i+1} along a slow gradual cooling/pain-fading sequence.',
        'P3 (Sorites Step): Consider a slow sequence t_0, t_1, ..., t_n where one feels freezing cold at t_0 and clearly warm at t_n, with imperceptibly tiny millisecond changes. If C is luminous, knowing C at t_i forces C at t_{i+1}—iterating by mathematical induction all the way from t_0 to t_n.',
      ],
      conclusion:
        'Therefore, C would obtain at t_n (warm), contradicting the setup—proving NO non-trivial mental condition (including believing, feeling cold, or knowing) is luminous!',
      classicObjection:
        'Internalists (e.g., Selim Berker, Brian Weatherson) argue Williamson’s Margin-for-Error principle fails for *constitutive* self-directed judgments (like believing you are in pain) or ignores that phenomenal states shift discontinuously across threshold steps.',
      counterReply:
        'Williamson maintains that cognitive faculties are fallible finite physical mechanisms subject to noise even over internal states, so even gradual phenomenal transitions cannot permit error-free tracking right up to the boundary.',
    },
    {
      id: 'arg-gettier-zagzebski',
      title: 'Zagzebski’s Inescapability Argument Against JTB+X',
      proponent: 'Linda Zagzebski',
      sourceWork: 'Linda Zagzebski, "The Inescapability of Gettier Problems" (Philosophical Quarterly, 1994)',
      premises: [
        'P1 (Independence Assumption): For any proposed anti-Gettier analysis "Knowledge = True Belief + Warrant W" where W does not logically entail Truth (preserving fallibilism), it is possible for a subject to possess W while her belief happens to be false.',
        'P2 (Double-Luck Construction): Construct a case where S possesses W (say, high reliability or impeccable internal evidence) while an element of bad luck breaks the normal connection to truth—making the belief nearly false—and then add a completely independent second stroke of good luck that renders p true anyway.',
        'P3 (Verdict): In every such double-luck construction, S has Truth + Belief + W, yet lacks knowledge.',
      ],
      conclusion:
        'Therefore, NO non-infallibilist "True Belief + X" analysis can ever be Gettier-proof unless X entails truth (or links truth to ability constitutively as in virtue aptness or Knowledge-First).',
      classicObjection:
        'Safety and virtue theorists reply that W ("aptness: true *because* adroit" or "safe belief") builds truth directly into the success-from-ability relation rather than adding an independent truth-conjunct.',
      counterReply:
        'Zagzebski agrees—that is precisely why she concludes knowledge must be defined via truth *achieved through* intellectual virtue (not JTB + an independent fourth condition).',
    },
  ],
  operationalAnalysis: {
    title: 'Epistemic Evaluation & Gettier-Diagnostic Protocol',
    purpose:
      'A 5-step operational method for evaluating whether a belief qualifies as justified, safe/sensitive, virtuous, and genuine knowledge across skeptical and real-world cases.',
    steps: [
      {
        phase: '1. Pramana & Source Identification',
        operation:
          'Identify the cognitive source generating the belief (perception, inference, memory, testimony, a priori intuition) and check whether the belief is basic or inferentially mediated.',
        edgeCaseFailure:
          'Treating testimony as purely reductive inference when listeners lack independent induction over every speaker (Fricker/Coady anti-reductionism).',
      },
      {
        phase: '2. Internalist vs. Externalist Separation',
        operation:
          'Check separately (a) what accessible reasons/evidence the agent possesses (internalism) and (b) whether the underlying belief-forming process is objectively reliable (externalism).',
        edgeCaseFailure:
          'Conflating "S is epistemically blameless" (excused internal coherence) with "S’s belief is reliably grounded in reality".',
      },
      {
        phase: '3. Double-Luck & Modal Audit (Sensitivity/Safety)',
        operation:
          'Run counterfactual perturbations: (a) Was there bad luck severed and rescued by unrelated good luck (Gettier)? (b) In nearby possible worlds where S uses the same method, does S avoid false belief (Safety)?',
        edgeCaseFailure:
          'Testing only Sensitivity instead of Safety on skeptical propositions like ¬BIV, inadvertently breaking Epistemic Closure.',
      },
      {
        phase: '4. Virtue & Defeater Check',
        operation:
          'Confirm that truth is explained *by* the agent’s cognitive competence (Sosa’s Aptness) and check for psychological (rebutting/undercutting) or normative defeaters.',
        edgeCaseFailure:
          'Missing an undercutting defeater (e.g., learning a red widget is illuminated by red lights lowers justification without proving the widget isn’t red).',
      },
      {
        phase: '5. Context & Stakes Calibration',
        operation:
          'Assess whether raised error possibilities (Contextualism) or heightened practical costs of error (Pragmatic Encroachment) shift the threshold required for knowledge or assertion.',
        edgeCaseFailure:
          'Ignoring social power asymmetries (testimonial/hermeneutical injustice) when assessing a speaker’s credibility and defeater weight.',
      },
    ],
    workedCase: {
      scenario:
        'Maya drives through a county filled with 99 papier-mâché barn facades and 1 genuine barn. By sheer coincidence, she stops directly in front of the sole genuine barn, looks at it in broad daylight with 20/20 vision, and forms the true belief "That is a barn." Does Maya know?',
      diagnosis:
        'Step 2 passes: Maya’s perceptual process is normally reliable and she is internally blameless. Step 3 (Modal Safety Audit) exposes the failure: unlike original Gettier cases, Maya relies on NO false lemma and has a direct causal link to a real barn—yet her belief is UNSAFE (in very nearby worlds where she glanced one second earlier or drove 50 meters further, she would have looked at a facade and falsely believed "That is a barn"). Under Sosa’s AAA, her belief is accurate and adroit, but lacks reflective/environmental aptness; under Williamson/Goldman, environmental luck bars knowledge.',
    },
  },
  wisdomOutline: [
    'Meno Anchor: True belief hits the road to Larissa, yet knowledge (episteme) tethers true belief with explanatory reasoning (aitias logismos).',
    'Internalism vs. Externalism: Internalists require cognitive access to justifiers ("accessibilism"); externalists (Goldman) require objective truth-tracking reliability.',
    'Gettier vs. Fake Barns: Original Gettier cases rely on false lemmas/bad-then-good luck; Fake Barn County has a clean causal perceptual link yet fails modal Safety ("environmental luck").',
    'Rebutting vs. Undercutting Defeaters (Pollock): A rebutting defeater gives reason for ¬p; an undercutting defeater attacks the reliability of the evidence for p without supporting ¬p (e.g., "red light is shining on the wall").',
    'Sensitivity ≠ Safety: Sensitivity (¬p □→ ¬Bp) is contrapositive to Safety (Bp □→ p in nearby worlds); Sensitivity fails Closure on skeptical hypotheses, whereas Safety preserves it.',
    'Sosa’s AAA: Accuracy (true) + Adroitness (competent) + Aptness (accurate BECAUSE adroit).',
    'Testimonial vs. Hermeneutical Injustice (Fricker): Testimonial = listener’s prejudice deflates speaker’s credibility; Hermeneutical = structural lack of shared concepts prevents making sense of one’s own marginalized experience.',
  ],
  connectionsAndPatterns: {
    recurringPatterns: [
      {
        name: 'The Epistemic Luck Elimination Cycle',
        mechanics:
          'Whenever an analysis defines knowledge as Belief + Factor X, epistemologists engineer a luck scenario where X holds and truth holds independently (veritic/environmental luck), prompting tighter causal, modal (safety), or explanatory ("because of ability") coupling.',
      },
      {
        name: 'The Skeptical Closure Trilemma',
        mechanics:
          'Three compelling claims clash across Cartesian, Humean, and Lottery puzzles: (1) We know ordinary truths O, (2) We don’t know skeptical negations ¬S, and (3) Knowledge is closed under known entailment. Every school sacrifices one: Skeptics drop (1), Mooreans drop (2), Tracking theorists drop (3), Contextualists relativize (1) & (2) to context.',
      },
      {
        name: 'The Circularity vs. Regress Dilemma',
        mechanics:
          'From Agrippa’s Trilemma to Hume on induction and Alston on "epistemic circularity" (using perception to verify perception’s reliability), justifying basic faculties invariably confronts bootstrapping or dogmatism.',
      },
    ],
    crossConnections: [
      {
        targetSuiteId: 'logic',
        targetSuiteTitle: 'Logic & Hetuvidya',
        bridgeConcept: 'Nyaya-Buddhist Pramana & Vyapti',
        structuralParallel:
          'Indian logic (hetuvidya) is embedded directly inside pramana epistemology: valid inference (anumana) must produce prama (veridical cognition) rather than mere formal syntactic validity.',
      },
      {
        targetSuiteId: 'metaphysics',
        targetSuiteTitle: 'Metaphysics',
        bridgeConcept: 'A Priori vs. Necessity & Modal Epistemology',
        structuralParallel:
          'Kripke’s split between epistemic apriority and metaphysical necessity shifts how epistemologists account for modal knowledge (conceivability, counterfactuals, essence).',
      },
      {
        targetSuiteId: 'social-philosophy',
        targetSuiteTitle: 'Social Philosophy',
        bridgeConcept: 'Epistemic Injustice & Social Standpoint',
        structuralParallel:
          'Miranda Fricker’s testimonial and hermeneutical injustice connects individual belief justification to institutional power, credibility economies, and shared hermeneutical resources.',
      },
      {
        targetSuiteId: 'philosophy-of-science',
        targetSuiteTitle: 'Philosophy of Science',
        bridgeConcept: 'Induction, Grue, Confirmation & Underdetermination',
        structuralParallel:
          'Hume’s Problem of Induction and Bayesian confirmation theory bridge general epistemology and scientific theory choice under Duhem-Quine underdetermination.',
      },
    ],
  },
  keyDistractors: [
    {
      id: 'dist-sensitivity-safety',
      trapName: 'The Contrapositive Modal Swap',
      confusedPair: 'Sensitivity vs. Safety',
      whySmartLearnersFallForIt:
        'In material conditionals, (¬p → ¬B) and (B → p) are logically equivalent contrapositives!',
      exactDistinction:
        'Subjunctive/counterfactual conditionals do NOT contrapose! Sensitivity (¬p □→ ¬Bp) tests the nearest ¬p world (which for ¬BIV is a BIV world, failing); Safety (Bp □→ p across nearby worlds) tests nearby worlds where S believes p (avoiding distant BIV worlds, succeeding).',
    },
    {
      id: 'dist-rebutting-undercutting',
      trapName: 'The Defeater Collapse',
      confusedPair: 'Rebutting Defeater vs. Undercutting Defeater',
      whySmartLearnersFallForIt:
        'Both reduce or destroy justification for believing p.',
      exactDistinction:
        'A rebutting defeater provides positive reason to think ¬p is true (e.g., an expert says the wall is blue). An undercutting defeater removes the evidential force of your grounds without supporting ¬p (e.g., learning a red trick light shines on the wall—it might still be red, you just can’t tell).',
    },
    {
      id: 'dist-contextualism-ssi',
      trapName: 'The Context-Stakes Confusion',
      confusedPair: 'Epistemic Contextualism vs. Subject-Sensitive Invariantism (Pragmatic Encroachment)',
      whySmartLearnersFallForIt:
        'Both explain DeRose’s Bank Cases by saying "knows" varies between Low and High Stakes.',
      exactDistinction:
        'Contextualism says the *speaker/ascriber’s* conversational context determines the semantic standard of "knows". Subject-Sensitive Invariantism says "knows" has one invariant meaning, while the *believer’s* practical stakes affect whether they actually know.',
    },
    {
      id: 'dist-testimonial-hermeneutical',
      trapName: 'The Epistemic Injustice Swap',
      confusedPair: 'Testimonial Injustice vs. Hermeneutical Injustice',
      whySmartLearnersFallForIt:
        'Both are forms of epistemic injustice coined by Miranda Fricker (2007).',
      exactDistinction:
        'Testimonial injustice occurs when identity prejudice causes a hearer to give deflated credibility to a speaker’s word; hermeneutical injustice occurs *prior* to testimony when a society lacks the collective concepts (e.g., before the term "sexual harassment") for a marginalized group to render their experience intelligible.',
    },
    {
      id: 'dist-foundationalism-coherentism-access',
      trapName: 'The Internalism-Foundationalism Conflation',
      confusedPair: 'Foundationalism vs. Internalism (and Reliabilism vs. Coherentism)',
      whySmartLearnersFallForIt:
        'Descartes was an internalist foundationalist, making the pair seem inseparable.',
      exactDistinction:
        'Structure (Foundationalism vs. Coherentism vs. Infinitism) is orthogonal to Access (Internalism vs. Externalism): Goldman’s process reliabilism is an *externalist foundationalism* (reliable perceptual beliefs are non-inferentially basic)!',
    },
    {
      id: 'dist-dogmatism-moorean',
      trapName: 'The Closure-Transmission Slip',
      confusedPair: 'Epistemic Closure vs. Warrant Transmission',
      whySmartLearnersFallForIt:
        'Both involve deducing Q from P ("Here is a hand" ⊢ "I am not a handless BIV").',
      exactDistinction:
        'Closure says if you know P and know P entails Q, you are in a position to know Q. Transmission failure (Crispin Wright) notes that even when Closure holds, your specific *evidence* for P (visual hand-experience) cannot non-circularly *transmit* warrant to ¬BIV because visual experience only warrants P if ¬BIV is already presupposed.',
    },
  ],
  questions: [
    // BASIC (Q1 - Q12)
    {
      id: 'epi-q01',
      number: 1,
      tier: 'Basic',
      topic: 'Plato’s Meno',
      sourceAnchor: 'Plato, Meno 97a–98a',
      stem: 'In Plato’s Meno, how does Socrates distinguish genuine knowledge (episteme) from mere true opinion (alethes doxa), illustrated by the analogy of the statues of Daedalus?',
      options: [
        'True opinion cannot guide you accurately to Larissa at all',
        'True opinion is exclusively sensory whereas knowledge is purely emotional',
        'Knowledge requires doubting every mathematical truth',
        'True opinion is unstable and tends to "run away" unless tethered by an explanatory account of the reason why (aitias logismos)',
      ],
      correctIndex: 3,
      correctExplanation:
        'Socrates grants in Meno 97a–b that someone with true opinion about the road to Larissa guides just as well right now, yet true opinions wander away like untethered statues of Daedalus until tied down by working out the reason (aitias logismos).',
      distractorAnalysis: {
        0: {
          trapName: 'Utility Denial Error',
          whyTempting: 'Assumes false starts are useless.',
          refutation: 'Socrates explicitly insists true belief is just as practically useful as knowledge while it remains present.',
        },
        1: {
          trapName: 'Theaetetus / Emotion Mix-Up',
          whyTempting: 'Theaetetus does examine perception vs. logos.',
          refutation: 'Plato never defines knowledge as emotional.',
        },
        2: {
          trapName: 'Cartesian Import',
          whyTempting: 'Method of doubt is a famous epistemic threshold.',
          refutation: 'Hyperbolic doubt belongs to Descartes, not Plato’s Meno.',
        },
      },
    },
    {
      id: 'epi-q02',
      number: 2,
      tier: 'Basic',
      topic: 'Theaetetus Definitions',
      sourceAnchor: 'Plato, Theaetetus 151d–210b',
      stem: 'Which three candidate definitions of knowledge does Socrates successively examine and reject in Plato’s Theaetetus?',
      options: [
        'Innate ideas, clear perception, and Divine Revelation',
        'Perception (aisthesis), true judgment (alethes doxa), and true judgment with an account (logos)',
        'Skeptical suspension, coherentism, and pragmatism',
        'Sense-data, deduction, and testimony',
      ],
      correctIndex: 1,
      correctExplanation:
        'Theaetetus proposes three progressive definitions: (1) knowledge is perception (151e), (2) knowledge is true judgment (187b), and (3) knowledge is true judgment accompanied by an account/logos (201c)—all ending in aporia.',
      distractorAnalysis: {
        0: {
          trapName: 'Early Modern Drift',
          whyTempting: 'Innate ideas sound Platonic (anamnesis in Meno/Phaedo).',
          refutation: 'Theaetetus structures its three parts specifically around perception, true judgment, and true judgment + logos.',
        },
        2: {
          trapName: 'Anachronistic Schools',
          whyTempting: 'Those are real epistemic theories.',
          refutation: 'Pragmatism and coherentism are modern labels not tested as Theaetetus’s three definitions.',
        },
        3: {
          trapName: 'Mixed List',
          whyTempting: 'Sense-data echoes Russell/Ayer.',
          refutation: 'Does not match the three definitions of the dialogue.',
        },
      },
    },
    {
      id: 'epi-q03',
      number: 3,
      tier: 'Basic',
      topic: 'Nyaya Pramanas',
      sourceAnchor: 'Gautama, Nyaya Sutra 1.1.3',
      stem: 'Which four pramanas (instruments of valid cognition) are accepted in classical Nyaya epistemology?',
      options: [
        'Perception, Scripture, Intuition, and Telepathy',
        'Perception and Inference only',
        'Perception (pratyaksha), Inference (anumana), Comparison/Analogy (upamana), and Reliable Testimony (shabda)',
        'Deduction, Induction, Abduction, and Falsification',
      ],
      correctIndex: 2,
      correctExplanation:
        'Nyaya Sutra 1.1.3 enumerates precisely four independent pramanas: pratyaksha (perception), anumana (inference), upamana (identifying an unfamiliar referent via analogy/description), and shabda (authoritative verbal testimony).',
      distractorAnalysis: {
        0: {
          trapName: 'Yogic / Mystical Import',
          whyTempting: 'Yogic perception (yogaja pratyaksha) is a subtype of perception in Nyaya.',
          refutation: 'Telepathy and intuition are not listed as separate canonical pramanas in NS 1.1.3.',
        },
        1: {
          trapName: 'Buddhist / Vaisheshika Count',
          whyTempting: 'Dignaga-Dharmakirti Buddhism and Vaisheshika accept only two (pratyaksha and anumana).',
          refutation: 'Nyaya famously insists on four, adding upamana and shabda.',
        },
        3: {
          trapName: 'Western Philosophy of Science Import',
          whyTempting: 'Peirce and Popper formulated these methodological categories.',
          refutation: 'Not classical Sanskrit Nyaya pramanas.',
        },
      },
    },
    {
      id: 'epi-q04',
      number: 4,
      tier: 'Basic',
      topic: 'Descartes’s Method of Doubt',
      sourceAnchor: 'René Descartes, Meditations on First Philosophy I–II (1641)',
      stem: 'In Meditation I, why does Descartes escalate from the Dream Argument to the Evil Demon (genius malignus) hypothesis?',
      options: [
        'Because the Dream Argument casts doubt on sensory objects, yet simple mathematical truths like 2 + 3 = 5 seem true whether awake or dreaming—requiring a deceiving omnipotent/malicious demon to cast hyperbolic doubt even on arithmetic and geometry',
        'Because he wants to prove theology is superior to geometry',
        'Because the Dream Argument proved external bodies do not exist',
        'Because he rejects the Cogito in Meditation I',
      ],
      correctIndex: 0,
      correctExplanation:
        'Descartes notes that even in dreams, composite shapes, basic arithmetic ("2 + 3 = 5"), and squares having four sides seem immune—so only the Evil Demon / deceiving God hypothesis pushes methodical doubt to its universal limit.',
      distractorAnalysis: {
        1: {
          trapName: 'Theological Motive Distortion',
          whyTempting: 'Descartes uses God in Meditation III.',
          refutation: 'In Meditation I, his aim is to find an unshakeable foundation for the sciences, not subordinate geometry to theology.',
        },
        2: {
          trapName: 'Overstated Dream Conclusion',
          whyTempting: 'Dreaming raises external-world skepticism.',
          refutation: 'The Dream Argument establishes that sensory beliefs lack certainty, not a dogmatic proof that bodies don’t exist.',
        },
        3: {
          trapName: 'Chronological Inversion',
          whyTempting: 'Cogito appears early in the Meditations.',
          refutation: 'Descartes discovers the Cogito in Meditation II specifically as the Archimedean point that survives even the Evil Demon.',
        },
      },
    },
    {
      id: 'epi-q05',
      number: 5,
      tier: 'Basic',
      topic: 'Cartesian Circle',
      sourceAnchor: 'Antoine Arnauld (Fourth Objections, 1641); René Descartes, Meditations III–IV',
      stem: 'What circularity did Antoine Arnauld charge Descartes with in the "Cartesian Circle"?',
      options: [
        'Descartes assumes sensory perception is reliable in order to prove his brain exists',
        'Descartes uses circular Euclidean diagrams in Meditation V',
        'Descartes proves the Cogito by deducing it from the existence of matter',
        'Descartes relies on his Clear and Distinct Perception rule to prove God exists and is no deceiver, yet relies on God’s non-deceiving nature to guarantee that Clear and Distinct Perceptions are reliable',
      ],
      correctIndex: 3,
      correctExplanation:
        'In the Fourth Objections, Arnauld points out that in Meditation III Descartes trusts clear and distinct ideas (like the causal adequacy principle) to prove God exists, even though he just argued we need to know a non-deceiving God exists before trusting clear and distinct ideas.',
      distractorAnalysis: {
        0: {
          trapName: 'Empiricist Misattribution',
          whyTempting: 'Sounds like epistemic circularity about perception.',
          refutation: 'Descartes doubts the senses through Meditations I–V; his circle concerns clear and distinct intellectual perception and God.',
        },
        1: {
          trapName: 'Literal Circle Pun',
          whyTempting: 'Descartes uses triangle examples in Meditation V.',
          refutation: '"Cartesian Circle" refers to logical circularity in justification, not geometry.',
        },
        2: {
          trapName: 'Ontological Inversion',
          whyTempting: 'Cogito comes first.',
          refutation: 'Descartes establishes the Cogito in Meditation II long before recovering material bodies in Meditation VI.',
        },
      },
    },
    {
      id: 'epi-q06',
      number: 6,
      tier: 'Basic',
      topic: 'Hume’s Fork',
      sourceAnchor: 'David Hume, An Enquiry Concerning Human Understanding IV.I (1748)',
      stem: 'According to Hume’s Fork, into what two exhaustive categories do all objects of human reason or inquiry divide?',
      options: [
        'Innate ideas and divine revelations',
        'Analytic propositions and synthetic a priori judgments',
        'Relations of Ideas (a priori, demonstratively certain) and Matters of Fact (empirical, whose contrary remains conceivable)',
        'Primary qualities and secondary qualities',
      ],
      correctIndex: 2,
      correctExplanation:
        'Hume opens Section IV of the Enquiry by dividing all human knowledge into Relations of Ideas (geometry, algebra, arithmetic—discoverable by thought alone, negation entails contradiction) and Matters of Fact ("the sun will rise tomorrow"—negation is conceivable without contradiction).',
      distractorAnalysis: {
        0: {
          trapName: 'Rationalist/Theological Mix-Up',
          whyTempting: 'Locke critiqued innate ideas.',
          refutation: 'Hume rejects innate ideas in favor of impressions and ideas.',
        },
        1: {
          trapName: 'Kantian Import',
          whyTempting: 'Kant responded directly to Hume with the synthetic a priori.',
          refutation: 'Hume’s Fork famously leaves *no room* for Kant’s synthetic a priori.',
        },
        3: {
          trapName: 'Lockean Quality Distinction',
          whyTempting: 'Hume engages Locke and Berkeley on qualities.',
          refutation: 'Primary vs. secondary qualities is Locke’s perceptual metaphysics (Essay II.viii), not Hume’s Fork.',
        },
      },
    },
    {
      id: 'epi-q07',
      number: 7,
      tier: 'Basic',
      topic: 'A Priori vs. A Posteriori',
      sourceAnchor: 'Immanuel Kant, Critique of Pure Reason B1–6',
      stem: 'What does it mean to say a proposition is justified *a priori* rather than *a posteriori*?',
      options: [
        'Its justification depends on sensory experience',
        'Its justification is independent of sensory experience (though experience may be needed to acquire the concepts involved)',
        'It was believed earlier in human history before modern science',
        'It is necessarily false in all possible worlds',
      ],
      correctIndex: 1,
      correctExplanation:
        'Kant distinguishes psychological/temporal origin ("all knowledge *begins* with experience") from epistemic justification: a priori knowledge ("7 + 5 = 12" or "all bachelors are unmarried") is justified independently of empirical observation.',
      distractorAnalysis: {
        0: {
          trapName: 'Reversed Definition',
          whyTempting: 'Defines *a posteriori* instead.',
          refutation: 'Dependence on sensory experience defines *a posteriori* (empirical) justification.',
        },
        2: {
          trapName: 'Temporal Misreading',
          whyTempting: '"Prior" in Latin means "before".',
          refutation: 'Epistemic apriority concerns rational independence from experiential evidence, not chronological priority in history.',
        },
        3: {
          trapName: 'Modal Error',
          whyTempting: 'Apriorism links to necessity.',
          refutation: 'A priori propositions are typically true (not necessarily false), and Kripke notes some can even be contingent.',
        },
      },
    },
    {
      id: 'epi-q08',
      number: 8,
      tier: 'Basic',
      topic: 'Original Gettier Cases',
      sourceAnchor: 'Edmund Gettier, "Is Justified True Belief Knowledge?" (Analysis, 1963)',
      stem: 'In Edmund Gettier’s famous Case I (Smith, Jones, and the ten coins), why does Smith have a justified true belief that "the man who will get the job has ten coins in his pocket" yet still lack knowledge?',
      options: [
        'Because Smith’s justification runs through a justified *false* belief ("Jones will get the job"), and the conclusion turns out true only by sheer coincidence because *Smith himself* unbeknownst to him gets the job and also happens to have ten coins',
        'Because Smith is lying about counting the coins',
        'Because ten coins are insufficient evidence for any job interview',
        'Because Smith doesn’t actually believe the proposition',
      ],
      correctIndex: 0,
      correctExplanation:
        'Smith has strong evidence that Jones will get the job and counted 10 coins in Jones’s pocket, validly deducing "the man who will get the job has 10 coins." Unbeknownst to Smith, Smith gets the job and happens to have 10 coins in his own pocket—making the belief true by accident.',
      distractorAnalysis: {
        1: {
          trapName: 'Insincerity Invention',
          whyTempting: 'Questions Smith’s honesty.',
          refutation: 'Gettier stipulates Smith sincerely believes and carefully counted Jones’s coins.',
        },
        2: {
          trapName: 'Justification Denial',
          whyTempting: 'Rejects Smith’s J condition.',
          refutation: 'Gettier deliberately grants strong evidence from the company president plus coin-counting so J is genuinely satisfied.',
        },
        3: {
          trapName: 'Belief Denial',
          whyTempting: 'Rejects Smith’s B condition.',
          refutation: 'Smith genuinely believes the existential generalization he validly deduced.',
        },
      },
    },
    {
      id: 'epi-q09',
      number: 9,
      tier: 'Basic',
      topic: 'Foundationalism vs. Coherentism',
      sourceAnchor: 'Laurence BonJour, The Structure of Empirical Knowledge (1985); Ernest Sosa (1980)',
      stem: 'Which metaphor did Otto Neurath famously introduce—and W. V. O. Quine adopt—to capture Coherentism (as opposed to Cartesian Foundationalism)?',
      options: [
        'A pyramid resting on unshakeable bedrock stones',
        'An archer aiming at a distant target in crosswinds',
        'Sailors rebuilding their ship plank by plank while staying afloat on the open sea, never able to put it into dry dock and start from scratch',
        'Statues tethered to pedestals by chains',
      ],
      correctIndex: 2,
      correctExplanation:
        'Neurath’s Boat illustrates coherentist/holistic epistemology: there is no absolute, presuppositionless dry dock (Cartesian foundations); we test and revise beliefs only against the rest of our ongoing web of belief.',
      distractorAnalysis: {
        0: {
          trapName: 'Opposite Metaphor Trap',
          whyTempting: 'Ernest Sosa’s "The Raft and the Pyramid" contrasts coherentism (raft) and foundationalism (pyramid).',
          refutation: 'The pyramid is the canonical metaphor for *Foundationalism*, not Coherentism.',
        },
        1: {
          trapName: 'Virtue Epistemology Metaphor',
          whyTempting: 'Sosa’s AAA archer is hugely famous.',
          refutation: 'The archer illustrates Sosa’s Virtue Epistemology (aptness), not Neurath’s coherentism.',
        },
        3: {
          trapName: 'Meno Metaphor',
          whyTempting: 'Classic Platonic metaphor.',
          refutation: 'Daedalus’s statues appear in Plato’s Meno to contrast true belief and knowledge.',
        },
      },
    },
    {
      id: 'epi-q10',
      number: 10,
      tier: 'Basic',
      topic: 'Agrippan Trilemma',
      sourceAnchor: 'Sextus Empiricus, Outlines of Pyrrhonism I.164–177',
      stem: 'What are the three horns of the classical Agrippan Trilemma (often associated with Pyrrhonian skepticism) regarding any chain of inferential justification?',
      options: [
        'Empiricism, Rationalism, and Idealism',
        'Deduction, Induction, and Abduction',
        'Perception, Inference, and Testimony',
        'Infinite regress, circularity (reciprocal dependence), or arbitrary/dogmatic stopping at an unjustified assumption',
      ],
      correctIndex: 3,
      correctExplanation:
        'When asked "what justifies your reason R1?", you must either offer R2, R3... ad infinitum (Regress), loop back to R1 (Circularity), or stop at a premise without further justification (Dogmatic Assumption)—corresponding respectively to Infinitism, Coherentism, and Foundationalism.',
      distractorAnalysis: {
        0: {
          trapName: 'Historical Movements',
          whyTempting: 'Three major epistemic traditions.',
          refutation: 'These are historical schools, not the structural horns of Agrippa’s Trilemma.',
        },
        1: {
          trapName: 'Inference Types',
          whyTempting: 'Peirce’s three inference modes.',
          refutation: 'Not the three skeptical horns of Agrippa.',
        },
        2: {
          trapName: 'Nyaya Pramana List',
          whyTempting: 'Three sources of knowledge.',
          refutation: 'Agrippa’s modes concern justificatory structure, not types of pramanas.',
        },
      },
    },
    {
      id: 'epi-q11',
      number: 11,
      tier: 'Basic',
      topic: 'Moore’s Proof of an External World',
      sourceAnchor: 'G. E. Moore, "Proof of an External World" (Proceedings of the British Academy, 1939)',
      stem: 'What is G. E. Moore’s famous "Moorean Shift" response to external-world skepticism?',
      options: [
        'Accepting skepticism and retreating to phenomenal sense-data',
        'Raising up his hands ("Here is one hand, and here is another") and arguing that any premises from which the skeptic deduces we don’t know external objects exist are *less certain* than our common-sense knowledge that we have hands',
        'Arguing that "hand" is a mental idea inside God’s mind',
        'Proving hands exist via quantum field theory',
      ],
      correctIndex: 1,
      correctExplanation:
        'Confronted with the valid skeptical argument (P1: If I know I have hands, I know I’m not a BIV; P2: I don’t know I’m not a BIV; C: I don’t know I have hands), Moore insists P1 + ¬C → ¬P2 is far more credible than P1 + P2 → C, because "I know here is one hand" enjoys greater epistemic certainty than abstract skeptical premises.',
      distractorAnalysis: {
        0: {
          trapName: 'Skeptical Surrender',
          whyTempting: 'Sense-data phenomenalism was popular in Moore’s Cambridge era.',
          refutation: 'Moore is the quintessential champion of Commonsense Realism against skepticism.',
        },
        2: {
          trapName: 'Berkeleian Idealism',
          whyTempting: 'Berkeley also defended "common sense" against skeptics by redefining bodies as ideas.',
          refutation: 'Moore explicitly defines external objects as things "to be met with in space" existing independently of minds.',
        },
        3: {
          trapName: 'Scientism Drift',
          whyTempting: 'Appeals to physics.',
          refutation: 'Moore appeals to ordinary perceptual certainty, not theoretical physics.',
        },
      },
    },
    {
      id: 'epi-q12',
      number: 12,
      tier: 'Basic',
      topic: 'Epistemic Internalism vs. Externalism',
      sourceAnchor: 'Alvin Goldman (1979); Richard Feldman & Earl Conee, Evidentialism (2004)',
      stem: 'What is the core disagreement between Epistemic Internalism (e.g., Evidentialism / Accessibilism) and Epistemic Externalism (e.g., Process Reliabilism)?',
      options: [
        'Internalists hold that justification depends solely on factors internally accessible to the believer’s reflection (or mental states), whereas externalists hold that justification or knowledge can depend on external reliability or causal facts unknown to the believer',
        'Internalists believe only one mind exists (solipsism), whereas externalists believe the physical world exists',
        'Internalists rely solely on empirical science, whereas externalists rely solely on pure logic',
        'Internalists reject truth as a requirement for knowledge',
      ],
      correctIndex: 0,
      correctExplanation:
        'Epistemic internalism (accessibilism or mentalism) maintains that what justifies a belief must be inside the subject’s cognitive grasp or mental states (so two mental twins—one normal, one a BIV—have identical justification). Externalism denies this, tying justification/knowledge to external truth-conduciveness.',
      distractorAnalysis: {
        1: {
          trapName: 'Metaphysical Solipsism Error',
          whyTempting: '"Internal" sounds like "only inside the mind exists".',
          refutation: 'Epistemic internalism is about *what determines justification*, not metaphysical skepticism about external objects.',
        },
        2: {
          trapName: 'Methodological Swap',
          whyTempting: 'Mixes rationalism/empiricism with internalism/externalism.',
          refutation: 'Both internalists and externalists discuss both perceptual and logical beliefs.',
        },
        3: {
          trapName: 'Truth Denial Error',
          whyTempting: 'BIV mental twins have false beliefs yet internal justification.',
          refutation: 'Internalists agree BIVs lack *knowledge* precisely because their beliefs are false; they claim BIVs only share *justification*.',
        },
      },
    },

    // INTERMEDIATE (Q13 - Q25)
    {
      id: 'epi-q13',
      number: 13,
      tier: 'Intermediate',
      topic: 'Fake Barn County',
      sourceAnchor: 'Alvin Goldman, "Discrimination and Perceptual Knowledge" (Journal of Philosophy, 1976, citing Carl Ginet)',
      stem: 'Why was Carl Ginet and Alvin Goldman’s "Fake Barn County" example a decisive advance over Gettier’s 1963 counterexamples?',
      options: [
        'Because Henry’s belief "That is a barn" relies on NO false intermediate premise (no false lemma) and is causally connected to a genuine barn—showing that environmental luck alone can defeat knowledge even when the No-False-Lemmas and Causal theories are satisfied',
        'Because Henry is blindfolded and merely guesses',
        'Because Fake Barn County proves perception is never a source of knowledge',
        'Because Henry actually looks at a papier-mâché facade',
      ],
      correctIndex: 0,
      correctExplanation:
        'Original Gettier cases worked via false beliefs/lemmas ("Jones will get the job") or broken causal links. In Fake Barn County, Henry sees a *real* barn directly and infers nothing from false lemmas—yet nearby facades render his success lucky, refuting both No-False-Lemmas and Goldman’s own 1967 Causal Theory.',
      distractorAnalysis: {
        1: {
          trapName: 'Guessing Distortion',
          whyTempting: 'Lucky guesses obviously aren’t knowledge.',
          refutation: 'Henry uses normal acute vision in broad daylight.',
        },
        2: {
          trapName: 'Global Skeptical Leap',
          whyTempting: 'Highlights perceptual vulnerability.',
          refutation: 'Goldman introduces Fake Barn County to refine *relevant alternatives* discrimination theory, not to endorse global perceptual skepticism.',
        },
        3: {
          trapName: 'Factual Misreading',
          whyTempting: 'The county is full of facades.',
          refutation: 'Crucially, Henry happens to stop in front of the *one real barn*, so his belief is true!',
        },
      },
    },
    {
      id: 'epi-q14',
      number: 14,
      tier: 'Intermediate',
      topic: 'Generality Problem for Reliabilism',
      sourceAnchor: 'Earl Conee & Richard Feldman, "The Generality Problem for Reliabilism" (Philosophical Studies, 1998)',
      stem: 'What is the "Generality Problem" facing Process Reliabilism?',
      options: [
        'People generally disagree about politics',
        'Reliabilism cannot explain universal mathematical axioms',
        'Every concrete belief-forming token event belongs simultaneously to infinitely many process *types* of different breadths (e.g., "vision at dusk", "vision of barns", "vision in Fake Barn County") with wildly different reliability rates—and reliabilism lacks a principled non-arbitrary rule for picking which type fixes justification',
        'Reliabilism applies only to general laws, never to singular beliefs',
      ],
      correctIndex: 2,
      correctExplanation:
        'Since reliability is a statistical property of *types* (not single tokens), assessing a specific belief requires picking its relevant process type. Too narrow ("seeing a red barn at 3:02pm in good light") makes almost every true belief 100% reliable; too broad ("visual guessing") makes it unreliable.',
      distractorAnalysis: {
        0: {
          trapName: 'Sociological Distractor',
          whyTempting: 'Disagreement is another epistemic topic.',
          refutation: 'Conee & Feldman’s Generality Problem is a conceptual type-individuation problem.',
        },
        1: {
          trapName: 'A Priori Scope Error',
          whyTempting: 'Reliabilism is mostly illustrated with perception.',
          refutation: 'Reliabilists treat sound deductive/a priori reasoning as maximally reliable processes; the Generality Problem applies to typing *any* cognitive token.',
        },
        3: {
          trapName: 'Literal Wordplay',
          whyTempting: 'Reads "generality" as "generalizations vs. singulars".',
          refutation: '"Generality" refers to the *level of generality* at which cognitive process types are individuated.',
        },
      },
    },
    {
      id: 'epi-q15',
      number: 15,
      tier: 'Intermediate',
      topic: 'New Evil Demon Problem',
      sourceAnchor: 'Stewart Cohen, "Justification and Truth" (Philosophical Studies, 1984)',
      stem: 'How does Stewart Cohen’s "New Evil Demon Problem" challenge pure Process Reliabilism?',
      options: [
        'The Evil Demon makes mathematical contradictions true',
        'A victim deceived from birth by an Evil Demon has the exact same internal sensory experiences and careful reasoning as us, so intuitively her beliefs are *justified* (even if false)—yet reliabilism deems them *unjustified* because her perceptual processes are totally unreliable in the demon world',
        'Reliabilism predicts the demon victim knows everything about the external world',
        'The demon victim has no conscious mental states',
      ],
      correctIndex: 1,
      correctExplanation:
        'Cohen uses the New Evil Demon intuition to argue for internalism: if my cognitive twin in a demon world reasons identically from identical appearances, she is just as *epistemically justified* as I am—contradicting simple reliabilism’s requirement of actual-world truth-conduciveness.',
      distractorAnalysis: {
        0: {
          trapName: 'Descartes Creation of Eternal Truths Mix-Up',
          whyTempting: 'Descartes discussed whether God could make contradictions true.',
          refutation: 'Cohen’s New Evil Demon concerns perceptual justification under systematic illusion, not modal voluntarism.',
        },
        2: {
          trapName: 'Opposite Prediction',
          whyTempting: 'Reverses reliabilism’s verdict.',
          refutation: 'Because the victim’s beliefs are false and unreliable, reliabilism denies both knowledge AND justification.',
        },
        3: {
          trapName: 'Zombie Conflation',
          whyTempting: 'Mixes Philosophy of Mind zombies with BIVs.',
          refutation: 'The demon victim is stipulated to have identical conscious experiences to ours.',
        },
      },
    },
    {
      id: 'epi-q16',
      number: 16,
      tier: 'Intermediate',
      topic: 'Pollock’s Defeaters',
      sourceAnchor: 'John Pollock, Contemporary Theories of Knowledge (1986)',
      stem: 'You see a wall looking red and form the belief "The wall is red." A reliable lighting technician then tells you, "Actually, a hidden red spotlight is shining on that wall, making any white or red wall look red." How does John Pollock classify this new information?',
      options: [
        'A rebutting defeater, because it proves the wall is definitely white',
        'An infallible foundational belief',
        'A Gettier lemma',
        'An undercutting defeater, because it destroys the evidential connection between looking-red and being-red without itself giving positive reason to think the wall isn’t red',
      ],
      correctIndex: 3,
      correctExplanation:
        'Pollock distinguishes rebutting defeaters (evidence for ¬p) from undercutting defeaters (evidence that your reason R is not a reliable indicator of p here). The red spotlight leaves open whether the wall is red or white, yet undercuts your visual justification.',
      distractorAnalysis: {
        0: {
          trapName: 'Rebutting Confusion',
          whyTempting: 'Both are defeaters.',
          refutation: 'Under a red spotlight, even a truly red wall looks red—so the spotlight gives zero positive evidence that the wall is white (¬red).',
        },
        1: {
          trapName: 'Infallibilism Error',
          whyTempting: 'Visual appearance is sometimes treated as basic.',
          refutation: 'The belief "the wall *is* red" is clearly defeasible, not infallible.',
        },
        2: {
          trapName: 'Gettier Misclassification',
          whyTempting: 'Involves deceptive appearances.',
          refutation: 'Once you learn about the spotlight, you *lose* justification immediately (so it’s a defeater, not a justified true belief).',
        },
      },
    },
    {
      id: 'epi-q17',
      number: 17,
      tier: 'Intermediate',
      topic: 'Quine’s Epistemology Naturalized',
      sourceAnchor: 'W. V. O. Quine, "Epistemology Naturalized" (Ontological Relativity and Other Essays, 1969)',
      stem: 'What radical shift does W. V. O. Quine propose in "Epistemology Naturalized"?',
      options: [
        'Replacing Carnapian rational reconstruction / Cartesian foundational justification with descriptive empirical psychology studying how human organisms actually turn meager sensory inputs into torrential scientific theory',
        'Returning to Cartesian innate ideas and a priori metaphysics',
        'Declaring empirical psychology pseudoscientific because it uses induction',
        'Proving skepticism is true because Hume refuted Carnap',
      ],
      correctIndex: 0,
      correctExplanation:
        'Seeing both Cartesian certainty and Carnap’s logical reduction of physical talk to sense-data fail, Quine urges epistemology to "fall into place as a chapter of psychology and hence of natural science"—studying the causal relation between "meager input and torrential output."',
      distractorAnalysis: {
        1: {
          trapName: 'Exact Opposite',
          whyTempting: 'Quine discusses Descartes and Carnap.',
          refutation: 'Quine declares the Cartesian dream of first philosophy prior to science dead.',
        },
        2: {
          trapName: 'Anti-Naturalist Reversal',
          whyTempting: 'Quine cites Hume’s induction problem.',
          refutation: 'Quine accepts circularity ("the Humean predicament is the human predicament") and embraces empirical psychology anyway.',
        },
        3: {
          trapName: 'Normative Skepticism',
          whyTempting: 'Jaegwon Kim famously criticized Quine for abandoning normativity.',
          refutation: 'Quine doesn’t advocate global skepticism; he redefines epistemology as naturalized science studying science.',
        },
      },
    },
    {
      id: 'epi-q18',
      number: 18,
      tier: 'Intermediate',
      topic: 'Kim’s Critique of Naturalized Epistemology',
      sourceAnchor: 'Jaegwon Kim, "What Is ’Naturalized Epistemology’?" (Philosophical Perspectives, 1988)',
      stem: 'What is Jaegwon Kim’s central objection to Quine’s proposal to replace traditional epistemology with descriptive psychology?',
      options: [
        'Psychology lacks sufficient grant funding to study perception',
        'Eliminating normative concepts like *justification*, *evidence*, and *rationality* in favor of purely causal description changes the subject—since without normativity, there is no distinction between good inference and cognitive delusion',
        'Descriptive psychology proves Descartes’s Evil Demon exists',
        'Quine failed to include Freudian psychoanalysis',
      ],
      correctIndex: 1,
      correctExplanation:
        'Kim points out that epistemology is inherently normative (concerning what we *ought* to believe, what counts as good evidence). Purely causal psychology treats sound reasoning and wishful thinking identically as natural causal transitions—losing the concept of knowledge itself.',
      distractorAnalysis: {
        0: {
          trapName: 'Trivial Pragmatism',
          whyTempting: 'None.',
          refutation: 'Kim’s critique is purely conceptual/normative.',
        },
        2: {
          trapName: 'Skeptical Confusion',
          whyTempting: 'Kim discusses skepticism briefly.',
          refutation: 'Psychology makes no claim about Evil Demons.',
        },
        3: {
          trapName: 'Irrelevant History',
          whyTempting: 'Quine relied on behaviorist psychology.',
          refutation: 'Kim objects to *any* purely non-normative descriptive science replacing epistemology, regardless of psychological school.',
        },
      },
    },
    {
      id: 'epi-q19',
      number: 19,
      tier: 'Intermediate',
      topic: 'Problem of Easy Knowledge / Bootstrapping',
      sourceAnchor: 'Jonathan Vogel, "Reliabilism Leveled" (Journal of Philosophy, 2000); Stewart Cohen (2002)',
      stem: 'What is Jonathan Vogel’s "Bootstrapping" (Easy Knowledge) objection against naive Process Reliabilism?',
      options: [
        'Bootstrapping proves external objects cannot be perceived',
        'Reliabilism forces people to check gas gauges infinitely many times before driving',
        'Reliabilism allows Roxanne to look at her gas gauge (without checking if it works), form justified beliefs like "Gauge reads F and tank is F", and then *inductively infer* that the gauge is reliable—generating higher-order knowledge of reliability far too easily',
        'Reliabilism relies on internalist introspection',
      ],
      correctIndex: 2,
      correctExplanation:
        'If first-order reliability automatically confers knowledge "Tank is F" when Roxanne reads a reliable gauge, and she simultaneously knows "Gauge reads F", she could record ten readings and conclude by induction "My gauge is reliable!"—illegitimately lifting herself by her own epistemic bootstraps.',
      distractorAnalysis: {
        0: {
          trapName: 'Skeptical Misreading',
          whyTempting: 'Critiques of easy knowledge invoke skeptical worries.',
          refutation: 'Vogel targets illicit circular *meta-justification*, not impossibility of perception.',
        },
        1: {
          trapName: 'Infinite Regress Inversion',
          whyTempting: 'Looks like the opposite worry.',
          refutation: 'Bootstrapping is the problem of knowledge being *too easy* (basic knowledge → meta-knowledge of reliability), not infinitely hard.',
        },
        3: {
          trapName: 'Camp Swap',
          whyTempting: 'Internalists also face "easy knowledge" worries (like Moorean dogmatism).',
          refutation: 'Vogel’s 2000 gas-gauge case specifically targets pure externalist reliabilism.',
        },
      },
    },
    {
      id: 'epi-q20',
      number: 20,
      tier: 'Intermediate',
      topic: 'Lottery Paradox',
      sourceAnchor: 'Henry Kyburg, Probability and the Logic of Rational Belief (1961)',
      stem: 'Why does Henry Kyburg’s Lottery Paradox threaten the conjunction rule for rational belief (if you rationally believe P1, ..., Pn, you can rationally believe P1 ∧ ... ∧ Pn) combined with a high-probability threshold?',
      options: [
        'Buying a lottery ticket violates Kant’s Formula of Humanity',
        'People irrationally overestimate their odds of winning lotteries due to gambler’s fallacy',
        'Mathematics cannot define probability for finite sets',
        'For each individual ticket i in a fair 1,000,000-ticket lottery, the probability that ticket i loses is 0.999999 (above any threshold < 1), making it rational to believe ticket i will lose—yet conjoining all 1,000,000 beliefs yields the contradiction that NO ticket will win',
      ],
      correctIndex: 3,
      correctExplanation:
        'If high probability suffices for rational belief (or knowledge) and rational belief is closed under conjunction, then believing each ticket loses entails believing *every* ticket loses, contradicting the known premise that the lottery is fair and one ticket wins.',
      distractorAnalysis: {
        0: {
          trapName: 'Ethics Shift',
          whyTempting: 'Gambling ethics exists.',
          refutation: 'The Lottery Paradox is purely epistemological/decision-theoretic.',
        },
        1: {
          trapName: 'Behavioral Economics Distractor',
          whyTempting: 'Real gamblers commit cognitive biases.',
          refutation: 'Kyburg’s paradox is a formal normative puzzle about rational threshold rules and deductive closure.',
        },
        2: {
          trapName: 'Mathematical Falsehood',
          whyTempting: 'Probability paradoxes exist in infinite spaces.',
          refutation: 'A 1-million-ticket fair lottery has completely elementary probability 1/10^6.',
        },
      },
    },
    {
      id: 'epi-q21',
      number: 21,
      tier: 'Intermediate',
      topic: 'Testimony: Reductionism vs. Non-Reductionism',
      sourceAnchor: 'David Hume (Enquiry X) vs. Thomas Reid (Inquiry VI.xxiv); C. A. J. Coady, Testimony (1992)',
      stem: 'How does Thomas Reid’s Non-Reductionism about testimonial knowledge differ from David Hume’s Reductionism?',
      options: [
        'Hume claims testimony is infallible, whereas Reid claims testimony is never a source of knowledge',
        'Hume holds testimonial justification reduces to prior empirical inductive evidence of speakers’ reliability, whereas Reid holds humans have a basic *default* right (Principle of Credulity) to trust testimony unless undefeated defeaters arise',
        'Reid requires every child to verify scientific papers before trusting parents',
        'Both agree testimony reduces entirely to deductive geometry',
      ],
      correctIndex: 1,
      correctExplanation:
        'Humean reductionism requires independent observational track-records showing speakers usually tell the truth before trusting a report; Reidian non-reductionism (anti-reductionism) treats testimony as a basic, non-derivative epistemic source alongside perception and memory, defeasible by counter-evidence.',
      distractorAnalysis: {
        0: {
          trapName: 'Positions Swapped',
          whyTempting: 'Contrasts the two figures directly.',
          refutation: 'Hume is skeptical/reductive toward testimony (esp. miracles); Reid is the defender of default testimonial trust.',
        },
        2: {
          trapName: 'Anti-Reidian Caricature',
          whyTempting: 'Sound skeptical.',
          refutation: 'Reid explicitly stresses children learn language and facts via innate Credulity long before gathering inductive evidence.',
        },
        3: {
          trapName: 'Rationalist Distortion',
          whyTempting: 'None.',
          refutation: 'Neither Hume nor Reid reduces empirical testimony to geometry.',
        },
      },
    },
    {
      id: 'epi-q22',
      number: 22,
      tier: 'Intermediate',
      topic: 'Virtue Responsibilism vs. Reliabilism',
      sourceAnchor: 'Ernest Sosa (1991/2007) vs. Linda Zagzebski (1996) & Jason Baehr',
      stem: 'What distinguishes Virtue *Reliabilists* (like Ernest Sosa and John Greco) from Virtue *Responsibilists* (like Linda Zagzebski and James Montmarquet)?',
      options: [
        'Reliabilists treat virtues primarily as reliable cognitive *faculties/competences* (acute vision, sound memory, deductive reasoning), whereas responsibilists focus on cultivated *character traits* (intellectual courage, open-mindedness, conscientiousness, epistemic humility)',
        'Reliabilists deny perception is useful, whereas responsibilists reject moral psychology',
        'Reliabilists study only animals, whereas responsibilists study only AI',
        'Responsibilists reject all truth-aimed goals in inquiry',
      ],
      correctIndex: 0,
      correctExplanation:
        'Virtue reliabilism (Sosa, Greco) models epistemic virtues on reliable sub-personal/personal faculties capable of grounding immediate perceptual knowledge; virtue responsibilism (Zagzebski, Baehr) models epistemic virtues closely on Aristotelian character virtues rooted in motivation for truth.',
      distractorAnalysis: {
        1: {
          trapName: 'Inverted Focus',
          whyTempting: 'Both use "virtue".',
          refutation: 'Reliabilists celebrate perception; responsibilists specifically draw on moral character psychology.',
        },
        2: {
          trapName: 'Scope Fabrication',
          whyTempting: 'Sosa discusses "animal knowledge".',
          refutation: 'Sosa’s "animal knowledge" applies to unreflective human perception too, not literally only non-human animals.',
        },
        3: {
          trapName: 'Anti-Veritism Error',
          whyTempting: 'Responsibilists emphasize epistemic motives.',
          refutation: 'Zagzebski explicitly defines intellectual virtues as rooted in a deep motivation for *cognitive contact with reality/truth*.',
        },
      },
    },
    {
      id: 'epi-q23',
      number: 23,
      tier: 'Intermediate',
      topic: 'Dharmakirti on Perception & Inference',
      sourceAnchor: 'Dharmakirti, Nyayabindu I.4–12 & Pramanavarttika',
      stem: 'How does Dharmakirti define *pratyaksha* (perception) in his Buddhist pramana system?',
      options: [
        'Cognition that is purely linguistic, conceptual, and grounded in Vedic scriptures',
        'Memory of past lives retained by an eternal soul (atman)',
        'Inferential deduction from universal concomitance (vyapti)',
        'Cognition that is free from conceptual construction (kalpanapodha) and non-erroneous (abhranta), apprehending unique momentary particulars (svalakshana)',
      ],
      correctIndex: 3,
      correctExplanation:
        'In Nyayabindu 1.4, Dharmakirti defines perception as *kalpanapodham abhrantam*—free from conceptual/linguistic association (names, universals, classes) and non-erroneous—directly encountering the causally efficacious unique particular (*svalakshana*).',
      distractorAnalysis: {
        0: {
          trapName: 'Mimamsa / Sabda Confusion',
          whyTempting: 'Mimamsa prioritizes Vedic *shabda* and Nyaya accepts conceptual perception (*savikalpaka*).',
          refutation: 'Dharmakirti explicitly excludes *kalpana* (conceptual construction) and rejects scriptural *shabda* as an independent pramana.',
        },
        1: {
          trapName: 'Atman Contradiction',
          whyTempting: 'Some Brahmanical schools posit an eternal witnessing self.',
          refutation: 'Buddhist epistemology strictly rejects an eternal *atman*, analyzing cognition as momentary mental streams.',
        },
        2: {
          trapName: 'Anumana Swap',
          whyTempting: 'Inference is Dharmakirti’s second pramana.',
          refutation: 'Inference operates via *vyapti* over general concepts (*samanyalakshana*), whereas perception grasps particulars non-conceptually.',
        },
      },
    },
    {
      id: 'epi-q24',
      number: 24,
      tier: 'Intermediate',
      topic: 'Phenomenal Conservatism',
      sourceAnchor: 'Michael Huemer, Skepticism and the Veil of Perception (2001)',
      stem: 'What does Michael Huemer’s principle of "Phenomenal Conservatism" assert?',
      options: [
        'Sensory seemings are infallible and can never be defeated by counterevidence',
        'Nothing can ever be justified unless deduced from indubitable mathematical axioms',
        'If it seems to S that p, then in the absence of defeaters, S thereby has at least some degree of justification for believing that p',
        'Only conservative political traditions preserve true knowledge',
      ],
      correctIndex: 2,
      correctExplanation:
        'Phenomenal Conservatism ("seemings internalism") grants prima facie, defeasible justification to any appearance/seeming—perceptual, memorial, or intellectual—until defeaters arise, offering a unified foundationalist reply to skepticism.',
      distractorAnalysis: {
        0: {
          trapName: 'Infallibility Overstatement',
          whyTempting: 'Both defend seemings.',
          refutation: 'Huemer explicitly includes the "in the absence of defeaters" clause, making seemings thoroughly defeasible.',
        },
        1: {
          trapName: 'Cartesian Infallibilism',
          whyTempting: 'Both are foundationalist.',
          refutation: 'Phenomenal Conservatism is fallibilist and generous, rejecting the Cartesian demand for indubitability.',
        },
        3: {
          trapName: 'Political Pun Trap',
          whyTempting: 'Wordplay on "conservatism".',
          refutation: 'Epistemic conservatism means conserving current appearances/beliefs absent reason to revise, unrelated to politics.',
        },
      },
    },
    {
      id: 'epi-q25',
      number: 25,
      tier: 'Intermediate',
      topic: 'Epistemic Akrasia',
      sourceAnchor: 'Sophie Horowitz, "Epistemic Akrasia" (Noûs, 2014); Maria Lasonen-Aarnio',
      stem: 'What constitutes "epistemic akrasia" (parallel to practical weakness of will)?',
      options: [
        'Believing p while simultaneously believing that your own evidence does NOT support believing p (or that believing p is irrational for you)',
        'Forgetting a historical date during an exam',
        'Refusing to share scientific data with competitors',
        'Changing your mind when new decisive evidence arrives',
      ],
      correctIndex: 0,
      correctExplanation:
        'Just as practical akrasia is doing X while judging you ought not do X, epistemic akrasia is holding a first-order belief ("p") alongside the higher-order belief ("My evidence doesn’t warrant believing p")—violating Enkrasia/level-bridging principles.',
      distractorAnalysis: {
        1: {
          trapName: 'Memory Lapse Confusion',
          whyTempting: 'Ordinary cognitive flaw.',
          refutation: 'Forgetting involves no split between first-order belief and higher-order epistemic self-assessment.',
        },
        2: {
          trapName: 'Moral/Research Ethics Mix-Up',
          whyTempting: 'Sounds like epistemic misconduct.',
          refutation: 'Epistemic akrasia is an intra-subjective rational tension, not data hoarding.',
        },
        3: {
          trapName: 'Rational Updating',
          whyTempting: 'Concerns evidence.',
          refutation: 'Updating belief on new evidence is rational responsiveness, the opposite of akrasia.',
        },
      },
    },

    // ADVANCED (Q26 - Q38)
    {
      id: 'epi-q26',
      number: 26,
      tier: 'Advanced',
      topic: 'Nozick’s Sensitivity & Closure Failure',
      sourceAnchor: 'Robert Nozick, Philosophical Explanations (1981, Ch. 3, pp. 172–211)',
      stem: 'Under Robert Nozick’s Truth-Tracking analysis of knowledge, why do you know "I have hands" (H) yet fail to know "I am not a handless Brain in a Vat" (¬BIV), forcing Nozick to deny Epistemic Closure?',
      options: [
        'Because Nozick holds BIVs have hands',
        'Because "having hands" does not logically entail "not being a handless BIV"',
        'Because your belief H is *sensitive* (if you lacked hands in the nearest world—e.g., an accident—you wouldn’t believe you have hands), whereas your belief ¬BIV is *insensitive* (if you were a BIV, the computer stimulation would still make you believe ¬BIV)',
        'Because Nozick defines knowledge as internal coherentism',
      ],
      correctIndex: 2,
      correctExplanation:
        'Nozick evaluates sensitivity at the *closest* world where the proposition is false. The closest ¬H world is an ordinary accident where you see you have no hands and don’t believe H (sensitive!). The closest ¬(¬BIV) world is a BIV world where your sensory feed is identical, so you still believe ¬BIV (insensitive!). Hence Closure fails.',
      distractorAnalysis: {
        0: {
          trapName: 'Literal Misreading',
          whyTempting: 'None.',
          refutation: 'A handless BIV by definition has no hands.',
        },
        1: {
          trapName: 'Logical Denial',
          whyTempting: 'Valid entailment is needed for Closure.',
          refutation: '"Having hands" trivially entails "not being a handless BIV"; Nozick grants the entailment and explicitly bites the bullet by rejecting Closure.',
        },
        3: {
          trapName: 'Framework Misattribution',
          whyTempting: 'None.',
          refutation: 'Nozick’s tracking theory is a paradigmatic modal *externalist* theory.',
        },
      },
    },
    {
      id: 'epi-q27',
      number: 27,
      tier: 'Advanced',
      topic: 'Safety vs. Sensitivity',
      sourceAnchor: 'Ernest Sosa, "How to Defeat Opposition to Moore" (1999); Timothy Williamson (2000)',
      stem: 'How does replacing Nozick’s Sensitivity condition with Sosa/Williamson’s Safety condition rescue both Moorean knowledge of ¬BIV and Epistemic Closure?',
      options: [
        'Safety asks whether S could *easily* have been wrong given she believes p; because BIV worlds are modally remote, in all nearby worlds where S believes ¬BIV, ¬BIV is true—making ¬BIV safe alongside H',
        'Safety says you know p whenever p is logically possible',
        'Safety accepts the Evil Demon is actually deceiving you right now',
        'Safety eliminates the truth condition from knowledge',
      ],
      correctIndex: 0,
      correctExplanation:
        'Safety requires no false beliefs in *nearby* possible worlds using a similar basis. Since actual humans are not nearly envatted (BIV worlds are distant), we cannot easily falsely believe ¬BIV—so ¬BIV is safe just like H, restoring Closure without skeptical collapse.',
      distractorAnalysis: {
        1: {
          trapName: 'Modal Collapse Error',
          whyTempting: 'Safety uses possible worlds.',
          refutation: 'Safety requires truth across *all* nearby worlds where S believes p, far stronger than mere possibility.',
        },
        2: {
          trapName: 'Skeptical Inversion',
          whyTempting: 'Mentions the Evil Demon.',
          refutation: 'Safety only works assuming BIV worlds are *distant* (i.e., we aren’t actually BIVs—though note this doesn’t persuade an actual skeptic in dialectical debate).',
        },
        3: {
          trapName: 'Factivity Violation',
          whyTempting: 'None.',
          refutation: 'Because the actual world is the nearest world of all, Safety entails Truth.',
        },
      },
    },
    {
      id: 'epi-q28',
      number: 28,
      tier: 'Advanced',
      topic: 'Kripke’s Red Barn Counterexample to Sensitivity',
      sourceAnchor: 'Saul Kripke, Philosophical Troubles (2011, lecture from 1980s)',
      stem: 'What paradox does Saul Kripke’s "Red Barn" counterexample expose in Nozick’s Truth-Tracking (Sensitivity) theory?',
      options: [
        'Red barns prove Fake Barn County has no epistemic luck',
        'Red barns are invisible to colorblind subjects',
        'Sensitivity entails that all barns are blue',
        'In a county where fake papier-mâché barns cannot hold red paint (so every red barn-like structure must be a genuine red barn, whereas non-red ones can be fakes), Henry sees a genuine red barn and knows "That is a red barn" (sensitive!) yet fails to know "That is a barn" (insensitive)—violating conjunction elimination',
      ],
      correctIndex: 3,
      correctExplanation:
        'Kripke’s setup: Fake barns in the county are all made of papier-mâché that cannot hold red paint, while the one real barn is painted red. If Henry sees it, his belief "That is a *red* barn" is sensitive (if it weren’t a red barn, it would be a non-red fake, which he’d recognize!), whereas "That is a barn" is *insensitive* (had it been a fake, it’d look like a barn)—absurdly claiming Henry knows the stronger conjunction "red barn" without knowing "barn"!',
      distractorAnalysis: {
        0: {
          trapName: 'Opposite Conclusion',
          whyTempting: 'Fake Barn County is involved.',
          refutation: 'Kripke *uses* the Fake Barn variant to refute Nozick’s sensitivity condition, not to deny epistemic luck.',
        },
        1: {
          trapName: 'Empirical Irrelevance',
          whyTempting: 'Color vision varies.',
          refutation: 'Kripke assumes normal color vision.',
        },
        2: {
          trapName: 'Modal Nonsense',
          whyTempting: 'Mentions barn colors.',
          refutation: 'The puzzle is about sensitivity failing across conjunction elimination ("red barn" → "barn").',
        },
      },
    },
    {
      id: 'epi-q29',
      number: 29,
      tier: 'Advanced',
      topic: 'Epistemic Contextualism: DeRose’s Bank Cases',
      sourceAnchor: 'Keith DeRose, "Contextualism and Knowledge Attributions" (PPR, 1992) & "Solving the Skeptical Problem" (1995)',
      stem: 'How does Keith DeRose’s Epistemic Contextualism resolve the apparent contradiction between Low-Stakes Bank Case A ("I know the bank is open Saturday") and High-Stakes Bank Case B ("Wait—could they have changed hours? I don’t know the bank is open Saturday")?',
      options: [
        'It concludes nobody ever knows bank hours under any circumstances',
        'It holds that "knows" is a context-sensitive verb whose semantic standard varies with the *speaker/ascriber’s* conversational context (Rule of Sensitivity), so "I know" expresses a true proposition in Low-Stakes context A and "I don’t know" expresses a *different* true proposition in High-Stakes context B',
        'It asserts that Hannah’s bank-memory literally erased itself between Friday afternoon and Friday evening',
        'It claims high financial stakes change the physical truth of whether the bank is open',
      ],
      correctIndex: 1,
      correctExplanation:
        'Contextualism models "knows" like gradable adjectives ("tall" or "flat"): when a conversational participant raises a salient alternative (changing hours, or BIV), the standards required for "S knows p" rise in that conversation—allowing both Low-Stakes affirmation and High-Stakes denial to be literally true.',
      distractorAnalysis: {
        0: {
          trapName: 'Invariantist Skepticism',
          whyTempting: 'High-stakes standards mimic skepticism.',
          refutation: 'Contextualism explicitly aims to *protect* ordinary Low-Stakes knowledge attributions from skeptical contagion.',
        },
        2: {
          trapName: 'Psychological Distortion',
          whyTempting: 'Memory fades over time.',
          refutation: 'DeRose stipulates Hannah’s evidence and memory are identical in Case A and Case B.',
        },
        3: {
          trapName: 'Alethic Relativism Error',
          whyTempting: 'Confuses epistemic standards with metaphysical truth.',
          refutation: 'Contextualism shifts the truth conditions of "knows p", never the truth of p itself (whether the bank is open).',
        },
      },
    },
    {
      id: 'epi-q30',
      number: 30,
      tier: 'Advanced',
      topic: 'Pragmatic Encroachment / SSI',
      sourceAnchor: 'Jeremy Fantl & Matthew McGrath (2002); John Hawthorne (2004); Jason Stanley (2005)',
      stem: 'What principle directly motivates Subject-Sensitive Invariantism (Pragmatic Encroachment) over pure Evidentialism?',
      options: [
        'Only rich people can know empirical propositions',
        'Wishful thinking makes propositions true if you want them badly enough',
        'The Knowledge-Action Link (e.g., Stanley/Hawthorne): if S knows that p, then p is warranted for S to use as a premise in practical reasoning/action—so when the practical stakes of being wrong about p rise, S’s unchanged evidence may no longer suffice for knowing p',
        'Knowledge has no connection whatsoever to action or decision-making',
      ],
      correctIndex: 2,
      correctExplanation:
        'Pragmatic encroachment theorists link knowledge tightly to rational action ("treat p as a reason to act"). If Hannah wouldn’t bet her house on the bank being open Saturday without checking, she cannot treat "bank is open" as known in practical reasoning—meaning practical stakes affect knowledge itself, not merely conversational ascriptions.',
      distractorAnalysis: {
        0: {
          trapName: 'Socioeconomic Caricature',
          whyTempting: 'Bank stakes involve money.',
          refutation: 'Stakes depend on relative consequences (e.g., missing a mortgage payment or life-saving medicine), not wealth.',
        },
        1: {
          trapName: 'Pragmatic Truth Confusion (William James caricature)',
          whyTempting: '"Pragmatic encroachment" sounds like "believing what’s useful makes it true".',
          refutation: 'Pragmatic encroachment is strictly about the *threshold for knowledge/justification*, never about making p true.',
        },
        3: {
          trapName: 'Purism Restated',
          whyTempting: 'Pure intellectualists/evidentialists deny practical stakes affect knowledge.',
          refutation: 'That is the rival view (Intellectualism/Purism), not Pragmatic Encroachment.',
        },
      },
    },
    {
      id: 'epi-q31',
      number: 31,
      tier: 'Advanced',
      topic: 'Williamson’s Knowledge Norm of Assertion',
      sourceAnchor: 'Timothy Williamson, "Knowing and Asserting" (1996) & Knowledge and Its Limits (2000, Ch. 11)',
      stem: 'Which evidence does Timothy Williamson cite to argue that the constitutive rule of assertion is "One must assert p only if one *knows* p" (KNA), rather than merely "only if p is true" or "only if one reasonably believes p"?',
      options: [
        'Because knowledge is defined as assertion',
        'Because people never make mistakes when speaking',
        'Because courts punish perjury only when defendants lack mathematical proof',
        'Lottery propositions and Moore’s Paradox: even when you have a 99.9999% justified belief that your lottery ticket lost, asserting flatly "My ticket lost!" feels illicit ("You don’t *know* that!"), and asserting "p, though I don’t know p" sounds Moore-paradoxical',
      ],
      correctIndex: 3,
      correctExplanation:
        'Williamson points to ordinary conversational challenges ("How do you know?"), lottery assertions ("Your ticket lost" violates norms despite 0.99999 justification), and the oddness of "It’s raining, but I don’t know it’s raining" as linguistic signatures that knowledge—not mere truth or high probability—governs flat-out assertion.',
      distractorAnalysis: {
        0: {
          trapName: 'Order Inversion',
          whyTempting: 'Links knowledge and assertion.',
          refutation: 'Williamson takes knowledge as primitive and explains the rule of assertion in terms of knowledge, not vice versa.',
        },
        1: {
          trapName: 'Infallibility Misreading',
          whyTempting: 'Norms sound rigid.',
          refutation: 'A constitutive norm (like "don’t move the bishop sideways") can be broken by mistake; breaking KNA makes an assertion *improper*, not impossible.',
        },
        2: {
          trapName: 'Legalism Distractor',
          whyTempting: 'Courtroom testimony tests assertion.',
          refutation: 'Perjury tracks intentional falsehood, whereas KNA concerns epistemic propriety of ordinary assertions.',
        },
      },
    },
    {
      id: 'epi-q32',
      number: 32,
      tier: 'Advanced',
      topic: 'Peer Disagreement: Conciliationism vs. Steadfastness',
      sourceAnchor: 'Adam Elga (2007); David Christensen (2007); Thomas Kelly (2005/2010)',
      stem: 'In the epistemology of Peer Disagreement (e.g., David Christensen’s "Restaurant Check" case where you and an equally competent friend independently calculate different tip shares), what does the "Equal Weight View" (Conciliationism) require?',
      options: [
        'Upon learning your epistemic peer disagrees, you should significantly lower your confidence (splitting the difference toward your peer’s credence) rather than discounting her solely because your calculation feels right to you',
        'You should always stick dogmatically to your own view because your first-person evidence is automatically privileged',
        'You must immediately adopt your peer’s exact view and abandon your own calculation entirely',
        'Disagreement proves there is no arithmetic truth about splitting restaurant bills',
      ],
      correctIndex: 0,
      correctExplanation:
        'Christensen and Elga argue that because you had independent prior reason to treat your friend as equally skilled at mental math, dismissing her disagreement on the basis of your own disputed calculation is question-begging; rationality demands giving equal weight and suspending/splitting credence.',
      distractorAnalysis: {
        1: {
          trapName: 'Steadfast View Trap',
          whyTempting: 'That is the rival "Steadfastness" position (e.g., van Inwagen, early Kelly, Wedgewood).',
          refutation: 'The Equal Weight View specifically rejects self-privileging asymmetry.',
        },
        2: {
          trapName: 'Total Capitulation Error',
          whyTempting: 'Conciliation sounds deferential.',
          refutation: 'Equal Weight splits the difference (giving 50/50 weight to each peer), rather than giving 100% weight to the other person.',
        },
        3: {
          trapName: 'Anti-Realist Non-Sequitur',
          whyTempting: 'Disagreement is sometimes linked to relativism.',
          refutation: 'The restaurant bill clearly has a single objective mathematical sum; the question is rational credence updating.',
        },
      },
    },
    {
      id: 'epi-q33',
      number: 33,
      tier: 'Advanced',
      topic: 'Dogmatism vs. Conservatism on Perceptual Warrant',
      sourceAnchor: 'James Pryor, "The Skeptic and the Dogmatist" (Noûs, 2000) vs. Crispin Wright (2004)',
      stem: 'How does James Pryor’s "Perceptual Dogmatism" answer external-world skepticism without needing prior anti-skeptical evidence?',
      options: [
        'By insisting no counterevidence can ever overturn perceptual beliefs',
        'When it perceptually looks to you as if there is a hand, you get *immediate* prima facie justification to believe "here is a hand" *without* first needing independent justification to rule out BIV/dream hypotheses (though defeaters can still defeat it)',
        'By claiming external-world statements are analytic truths',
        'By adopting Bayesian prior probability 1.0 for every perceptual belief',
      ],
      correctIndex: 1,
      correctExplanation:
        'Pryor’s Dogmatism contrasts with "Liberal" vs. "Conservative" architectures: Conservatives (Crispin Wright) say you need antecedent *entitlement* to ¬BIV before experience justifies "hand"; Dogmatists hold perceptual experience immediately justifies "hand" unless you already have positive reason to doubt ¬BIV.',
      distractorAnalysis: {
        0: {
          trapName: 'Colloquial "Dogmatism" Misreading',
          whyTempting: 'In ordinary English, "dogmatic" means stubbornly closed to counterevidence.',
          refutation: 'Pryor uses "dogmatism" strictly in a technical epistemic sense (immediate defeasible prima facie justification).',
        },
        2: {
          trapName: 'Analyticity Error',
          whyTempting: 'Carnapian dissolution.',
          refutation: 'Pryor treats perceptual beliefs as thoroughly contingent and empirical.',
        },
        3: {
          trapName: 'Bayesian Dogma Trap',
          whyTempting: 'Roger White critiques Pryor using Bayesian updating.',
          refutation: 'Pryor does not assign probability 1.0 (which would preclude defeaters); in fact White’s Bayesian critique challenges how dogmatism can update rationally.',
        },
      },
    },
    {
      id: 'epi-q34',
      number: 34,
      tier: 'Advanced',
      topic: 'Epistemic Value & Swamping Problem',
      sourceAnchor: 'Plato, Meno 97a–98a; Linda Zagzebski (2003); Jonathan Kvanvig, The Value of Knowledge (2003)',
      stem: 'What is the "Swamping Problem" (raised by Zagzebski and Swinburne) against pure Process Reliabilism’s account of the value of knowledge?',
      options: [
        'Coherentism swamps foundationalism in Bayesian networks',
        'Too many unreliable sensory inputs swamp human working memory',
        'Externalists assign zero value to true belief',
        'If reliability is only valuable *instrumentally* as a means to getting true beliefs (like a reliable espresso machine is valuable only for good espresso), then once a belief is already *true*, the truth "swamps" the extra value of its reliable origin—leaving reliabilism unable to explain why reliably produced true belief (knowledge) is more valuable than mere lucky true belief',
      ],
      correctIndex: 3,
      correctExplanation:
        'Just as two equally delicious cups of espresso have the same value whether made by a reliable machine or a lucky broken one, if truth is the sole fundamental epistemic good and reliability is purely instrumental to truth, then Reliable True Belief has no *more* value than Accidental True Belief—failing the Meno Problem.',
      distractorAnalysis: {
        0: {
          trapName: 'Mixed Metaphors',
          whyTempting: 'None.',
          refutation: 'Unrelated to the Meno value problem.',
        },
        1: {
          trapName: 'Cognitive Overload Trap',
          whyTempting: '"Swamping" sounds like overwhelming sensory data.',
          refutation: 'In epistemology, "swamping" specifically denotes truth-value swamping the instrumental value of a reliable process.',
        },
        2: {
          trapName: 'Veritism Reversal',
          whyTempting: 'None.',
          refutation: 'Goldman’s veritistic reliabilism prizes truth as the *central* fundamental epistemic value—which is precisely what creates the swamping dilemma!',
        },
      },
    },
    {
      id: 'epi-q35',
      number: 35,
      tier: 'Advanced',
      topic: 'Epistemic Injustice',
      sourceAnchor: 'Miranda Fricker, Epistemic Injustice: Power and the Ethics of Knowing (2007)',
      stem: 'In Miranda Fricker’s Epistemic Injustice, what distinguishes "hermeneutical injustice" from "testimonial injustice"?',
      options: [
        'Hermeneutical injustice occurs when a hearer gives *excess* credibility to someone',
        'Testimonial injustice happens only in courtrooms, whereas hermeneutical injustice happens only in religious scriptures',
        'Testimonial injustice occurs when identity prejudice causes a hearer to give deflated credibility to a speaker’s testimony, whereas hermeneutical injustice occurs when a collective gap in shared interpretive concepts prevents someone from even understanding or communicating a significant area of their own social experience',
        'Testimonial injustice requires no social prejudice whatsoever',
      ],
      correctIndex: 2,
      correctExplanation:
        'Fricker illustrates testimonial injustice with Tom Robinson in *To Kill a Mockingbird* (identity prejudice deflates credibility) and hermeneutical injustice with Carmita Wood prior to the coining of "sexual harassment" (a structural lacuna in collective hermeneutical resources).',
      distractorAnalysis: {
        0: {
          trapName: 'Credibility Excess Error',
          whyTempting: 'Fricker discusses credibility excess in Ch. 1.',
          refutation: 'Prejudicial credibility excess is not hermeneutical injustice (and Fricker argues single episodes of excess aren’t standardly testimonial injustice to the speaker, though José Medina nuances this).',
        },
        1: {
          trapName: 'Etymological Narrowing',
          whyTempting: '"Testimony" evokes courts and "hermeneutics" evokes biblical text interpretation.',
          refutation: 'Fricker uses both terms broadly across everyday social life, workplaces, and epistemic communities.',
        },
        3: {
          trapName: 'Prejudice Erasure',
          whyTempting: 'Honest mistakes can deflate credibility.',
          refutation: 'Fricker explicitly defines systematic testimonial injustice as driven by *identity prejudice*, distinguishing innocent error from injustice.',
        },
      },
    },
    {
      id: 'epi-q36',
      number: 36,
      tier: 'Advanced',
      topic: 'Evidentialism vs. Pragmatism (Clifford vs. James)',
      sourceAnchor: 'W. K. Clifford, "The Ethics of Belief" (1877); William James, "The Will to Believe" (1896)',
      stem: 'Under what exact conditions does William James argue against W. K. Clifford’s strict evidentialism ("it is wrong always, everywhere, and for anyone, to believe anything upon insufficient evidence")?',
      options: [
        'Whenever an option is *live, forced, and momentous* and cannot be decided on purely intellectual/evidential grounds, our passional nature may legitimately decide—since withholding belief to avoid error is itself a practical gamble risking loss of vital truth',
        'People should believe whatever feels comforting regardless of whether evidence contradicts it',
        'Scientific hypotheses should be settled by voting rather than experiments',
        'Clifford claimed we should believe everything without evidence',
      ],
      correctIndex: 0,
      correctExplanation:
        'James does NOT endorse arbitrary wishful thinking against evidence! He argues in "The Will to Believe" that *only* for genuine options (live, forced, momentous) where intellect remains deadlocked, Clifford’s rule ("fear error above losing truth") is itself a passional choice, not pure reason.',
      distractorAnalysis: {
        1: {
          trapName: 'Wishful-Thinking Caricature',
          whyTempting: 'Critics like Russell mocked James’s thesis as "the wish to believe".',
          refutation: 'James explicitly restricts his thesis to *evidentially undecidable* live, forced, momentous options.',
        },
        2: {
          trapName: 'Science Misapplication',
          whyTempting: 'Science involves epistemic risk.',
          refutation: 'James explicitly excludes ordinary scientific questions as neither forced nor momentous ("you can wait for more lab data").',
        },
        3: {
          trapName: 'Reversed Attribution',
          whyTempting: 'Swaps Clifford and James.',
          refutation: 'Clifford championed the strict evidentialist prohibition against believing without sufficient evidence.',
        },
      },
    },
    {
      id: 'epi-q37',
      number: 37,
      tier: 'Advanced',
      topic: 'Mimamsa Svatah Pramanya',
      sourceAnchor: 'Kumarila Bhatta, Shlokavarttika; Prabhakara Mimamsa',
      stem: 'What does the classical Mimamsa doctrine of *svatah pramanya* (intrinsic validity of cognition) assert against Nyaya’s *paratah pramanya* (extrinsic validity)?',
      options: [
        'No cognition can ever be verified unless God speaks audibly',
        'Every cognition is born valid and apprehended as valid by the very same conditions that produce it—requiring external checks *only* to detect falsity (apramanya) when a defect or contradiction arises',
        'All sensory perceptions are intrinsically false until proven by mathematical syllogism',
        'Only Vedic sentences are valid while everyday perception is illusory',
      ],
      correctIndex: 1,
      correctExplanation:
        'Mimamsa argues that requiring an external verification cognition to validate every prior cognition triggers an infinite regress; thus truth/validity is *intrinsic* (default innocent until proven guilty by a defeater/badha or defect), whereas Nyaya insists validity is established extrinsically via successful action (*samvadi pravritti*).',
      distractorAnalysis: {
        0: {
          trapName: 'Cartesian/Theistic Import',
          whyTempting: 'Mimamsa defends the Veda.',
          refutation: 'Classical Mimamsa is notoriously *non-theistic* (rejecting a creator Ishvara) and treats Vedas as eternal authorless sound (*apaurusheya*).',
        },
        2: {
          trapName: 'Skeptical Inversion',
          whyTempting: 'Reverses intrinsic validity.',
          refutation: 'Intrinsic *falsehood* would make knowledge impossible; Mimamsa holds intrinsic *validity*.',
        },
        3: {
          trapName: 'Illusionism Misattribution',
          whyTempting: 'Advaita Vedanta emphasizes *maya*.',
          refutation: 'Mimamsa is robustly realist about everyday perception and action.',
        },
      },
    },
    {
      id: 'epi-q38',
      number: 38,
      tier: 'Advanced',
      topic: 'Standpoint Epistemology',
      sourceAnchor: 'Sandra Harding, Whose Science? Whose Knowledge? (1991); Patricia Hill Collins (1990)',
      stem: 'What is the core "Epistemic Advantage" (or Situated Knowledge) thesis of Feminist Standpoint Epistemology?',
      options: [
        'Biological sex deterministically alters logical laws',
        'Objective truth does not exist and should be replaced with pure autobiography',
        'All claims made by oppressed persons are automatically infallible',
        'Socially marginalized standpoints—achieved through critical reflection on lived oppression—can provide superior epistemic access to systemic power structures and background assumptions that remain invisible from dominant, unexamined positions',
      ],
      correctIndex: 3,
      correctExplanation:
        'Standpoint theorists (Hartsock, Harding, Collins, Wylie) emphasize three theses: knowledge is socially situated, marginalized positions are *not* automatically infallible ("achieved standpoint" requires critical struggle, not mere identity), and those navigating dominant structures must understand both margins and center ("double vision"), yielding "strong objectivity".',
      distractorAnalysis: {
        0: {
          trapName: 'Biological Essentialism Error',
          whyTempting: 'Early debates confused social location with biology.',
          refutation: 'Standpoint theory explicitly grounds epistemic perspective in *social position and power relations*, not biological determinism.',
        },
        1: {
          trapName: 'Postmodern Relativism Conflation',
          whyTempting: 'Critics lump standpoint theory with radical relativism.',
          refutation: 'Harding explicitly distinguishes standpoint theory’s "strong objectivity" from judgmental relativism.',
        },
        2: {
          trapName: 'Automatic Infallibility Caricature',
          whyTempting: 'Critics attack "automatic privilege".',
          refutation: 'Harding and Wylie insist a standpoint is a critically *achieved* perspective, never infallible.',
        },
      },
    },

    // EXPERT (Q39 - Q50)
    {
      id: 'epi-q39',
      number: 39,
      tier: 'Expert',
      topic: 'Williamson’s E = K & Factivity',
      sourceAnchor: 'Timothy Williamson, Knowledge and Its Limits (2000, Ch. 1 & Ch. 9)',
      stem: 'In Timothy Williamson’s Knowledge-First program, what follows directly from his thesis E = K (one’s total evidence is identical to one’s knowledge)?',
      options: [
        'Every false sensory hallucination counts as good evidence for the hallucinator',
        'My perceptual evidence and a BIV’s evidence are NOT identical (contrary to internalism): because a BIV lacks knowledge that it has hands, it actually has *less* evidence than I do—and every proposition serving as evidence must itself be *true* (factive)',
        'Evidence consists exclusively of private non-propositional phenomenal qualia',
        'Knowledge can be analyzed as Evidence + Belief + Anti-Gettier',
      ],
      correctIndex: 1,
      correctExplanation:
        'Because knowledge is factive (K → p) and E = K, all evidence is propositional and true. Therefore, a BIV suffering illusions does NOT share the same evidence as a normal perceiver—rejecting the internalist "New Evil Demon" symmetry at its root.',
      distractorAnalysis: {
        0: {
          trapName: 'Non-Factive Evidence Assumption',
          whyTempting: 'Internalists treat hallucinated appearances as evidence.',
          refutation: 'Under E = K, false propositions cannot be knowledge and therefore cannot be evidence (the BIV only has *apparent* evidence, or knowledge that it *seems* to see hands).',
        },
        2: {
          trapName: 'Phenomenal / Non-Propositional Trap',
          whyTempting: 'Classical empiricism treated sensory qualia as basic evidence.',
          refutation: 'Williamson argues in Ch. 9 that only *propositions* can stand in probabilistic confirmation/explanatory relations as evidence.',
        },
        3: {
          trapName: 'Reductive Reversal',
          whyTempting: 'Traditional analytic strategy.',
          refutation: 'Williamson takes *knowledge* as primitive and reduces *evidence* to it, never the reverse.',
        },
      },
    },
    {
      id: 'epi-q40',
      number: 40,
      tier: 'Expert',
      topic: 'Bayesian Dutch Book Theorem',
      sourceAnchor: 'Frank Ramsey (1926); Bruno de Finetti (1937); David Lewis (1999)',
      stem: 'What does the synchronic Dutch Book Theorem prove for Bayesian formal epistemology (Probabilism)?',
      options: [
        'Bayesian updating violates Bayes’ Theorem whenever new evidence arrives',
        'Agents who obey the probability axioms will always become wealthy in financial markets',
        'Every rational agent must assign credence 0.5 to every empirical proposition',
        'If an agent’s degrees of belief (credences) at a given time violate the Kolmogorov probability axioms, a clever bookie can construct a set of bets—each of which the agent considers fair or favorable—that guarantees a sure net financial loss regardless of how the world turns out',
      ],
      correctIndex: 3,
      correctExplanation:
        'Ramsey and de Finetti proved that coherence under betting quotients (avoiding a guaranteed loss across a combination of individually fair bets) holds *if and only if* an agent’s credence function satisfies the Kolmogorov probability axioms (non-negativity, normalization, finite additivity).',
      distractorAnalysis: {
        0: {
          trapName: 'Diachronic Distortion',
          whyTempting: 'Diachronic Dutch Books prove Conditionalization.',
          refutation: 'Bayesian updating *is* conditionalization; it avoids diachronic Dutch Books rather than violating Bayes’ Theorem.',
        },
        1: {
          trapName: 'Truth/Profit Confusion',
          whyTempting: 'Dutch Book guarantees against *sure* loss.',
          refutation: 'Coherent agents can still lose bets if they assign high credence to contingent falsehoods—Dutch Book proves internal probabilistic *coherence*, not infallibility or profit.',
        },
        2: {
          trapName: 'Principle of Indifference Overreach',
          whyTempting: 'Laplace’s indifference assigns equal priors.',
          refutation: 'Subjective Bayesianism imposes no requirement that all credences be 0.5.',
        },
      },
    },
    {
      id: 'epi-q41',
      number: 41,
      tier: 'Expert',
      topic: 'Accuracy-First Epistemology',
      sourceAnchor: 'James Joyce, "A Nonpragmatic Vindication of Probabilism" (Philosophy of Science, 1998); Richard Pettigrew (2016)',
      stem: 'Why did James Joyce develop "Accuracy-First Epistemology" (using strictly proper scoring rules like the Brier Score) as an improvement over Dutch Book arguments for Probabilism?',
      options: [
        'Because Dutch Book arguments rely on *pragmatic* assumptions about betting behavior and money, whereas Joyce proves purely *epistemically* that any non-probabilistic credence function is strictly accuracy-dominated—there exists a probabilistic credence function closer to the truth in *every* possible world',
        'Because Joyce rejects the Kolmogorov probability axioms',
        'Because Brier scores measure only moral virtue, not truth',
        'Because Accuracy-First epistemology proves all beliefs must be 0 or 1',
      ],
      correctIndex: 0,
      correctExplanation:
        'Critics objected that Dutch Books show only a *pragmatic* liability to bookmakers rather than an *epistemic* defect. Using strictly proper inaccuracy measures (like squared Euclidean distance / Brier score), Joyce (1998) proved an epistemic dominance theorem: incoherent credences are strictly further from the truth-values in all worlds than some coherent probabilistic alternative.',
      distractorAnalysis: {
        1: {
          trapName: 'Thesis Reversal',
          whyTempting: 'Critiques Dutch Book arguments.',
          refutation: 'Joyce gives a new *vindication* of the exact same Kolmogorov axioms, not a rejection.',
        },
        2: {
          trapName: 'Ethics Drift',
          whyTempting: 'Virtue epistemology talks of accuracy.',
          refutation: 'The Brier score is a formal mathematical scoring rule measuring distance between credences and indicator truth-values {0,1}.',
        },
        3: {
          trapName: 'Binary Belief Reduction',
          whyTempting: 'Truth-values are 0 and 1.',
          refutation: 'Accuracy-first vindicates *graded* probabilistic credences across [0,1], not only 0/1 certainty.',
        },
      },
    },
    {
      id: 'epi-q42',
      number: 42,
      tier: 'Expert',
      topic: 'Lewis’s Principal Principle',
      sourceAnchor: 'David Lewis, "A Subjectivist’s Guide to Objective Chance" (1980)',
      stem: 'What rational bridge does David Lewis’s Principal Principle establish between subjective credence and objective physical chance?',
      options: [
        'Whenever you observe a coin land heads once, its objective chance becomes 1',
        'Objective physical chances do not exist and are merely subjective ignorance',
        'Given no "inadmissible" information (like crystal balls from the future), your initial rational credence in A conditional on the proposition that the objective chance of A at time t equals x must equal x: Cr(A | ch_t(A) = x ∧ E) = x',
        'Subjective credence always overrides measured statistical frequencies',
      ],
      correctIndex: 2,
      correctExplanation:
        'Lewis’s Principal Principle is the cornerstone connecting Bayesian credences to physical probability/chance: if you know a coin’s current objective chance of heads is 0.5 (and lack inadmissible foreknowledge of the toss outcome), rational credence in heads conditional on that chance must be 0.5.',
      distractorAnalysis: {
        0: {
          trapName: 'Frequentist/Updating Distortion',
          whyTempting: 'Post-observation, credence updates.',
          refutation: 'An outcome occurring makes its *posterior* credence 1, not its *prior objective chance* at t0.',
        },
        1: {
          trapName: 'Classical Determinist Error',
          whyTempting: 'Laplace treated probability as ignorance.',
          refutation: 'Lewis explicitly accepts objective single-case chances (e.g., radioactive decay) alongside subjective credence.',
        },
        3: {
          trapName: 'Subjectivist Overreach',
          whyTempting: 'Lewis calls it a "Subjectivist’s Guide".',
          refutation: 'The Principal Principle constrains subjective credence *by* objective chance, not vice versa.',
        },
      },
    },
    {
      id: 'epi-q43',
      number: 43,
      tier: 'Expert',
      topic: 'Problem of Old Evidence',
      sourceAnchor: 'Clark Glymour, Theory and Evidence (1980, Ch. 3)',
      stem: 'What formal dilemma does Clark Glymour’s "Problem of Old Evidence" pose for standard Bayesian conditionalization?',
      options: [
        'Old scientific instruments decay over time and lose empirical precision',
        'When a scientist already knows an empirical fact E (like the anomalous precession of Mercury’s perihelion) with credence P(E) = 1 *before* formulating a new theory H (General Relativity), standard conditionalization yields P_new(H) = P(H|E) = P(H)·1 / 1 = P(H)—absurdly giving E zero confirmatory impact on H',
        'Bayes’ Theorem cannot compute probabilities smaller than 0.01',
        'Scientists must forget all past observations before testing a new theory',
      ],
      correctIndex: 1,
      correctExplanation:
        'Because conditionalizing on E with P(E) = 1 leaves every hypothesis’s probability unchanged, standard Bayesianism struggles to explain how previously known anomalies (Mercury’s orbit for Einstein in 1915) strongly confirm a newly invented theory unless extended (e.g., via counterfactual "counter-historical" priors or logical learning of "H entails E").',
      distractorAnalysis: {
        0: {
          trapName: 'Physical Decay Pun',
          whyTempting: 'Reads "old evidence" literally as degraded artifacts.',
          refutation: '"Old evidence" means *already known* data prior to theory construction.',
        },
        2: {
          trapName: 'Computational Myth',
          whyTempting: 'None.',
          refutation: 'Bayes’ theorem works for arbitrarily small non-zero probabilities.',
        },
        3: {
          trapName: 'Parody of Counterfactual Solution',
          whyTempting: 'Some Bayesians (Howson, Garber) analyze what credence *would* have been absent E or upon learning H ⊢ E.',
          refutation: 'Actual forgetting is neither required nor possible; the puzzle is modeling rational confirmation of already-known facts.',
        },
      },
    },
    {
      id: 'epi-q44',
      number: 44,
      tier: 'Expert',
      topic: 'David Lewis’s Elusive Knowledge',
      sourceAnchor: 'David Lewis, "Elusive Knowledge" (Australasian Journal of Philosophy, 1996)',
      stem: 'In David Lewis’s contextualist analysis ("S knows p iff S’s evidence eliminates every possibility in which ¬p—psst!—except for those possibilities we are properly ignoring"), why does epistemology itself destroy knowledge ("elusive knowledge")?',
      options: [
        'By his "Rule of Attention", any possibility that we actively attend to in a conversation can no longer be *properly ignored*—so simply mentioning a skeptical scenario like a BIV in an epistemology seminar forces us to eliminate it, making knowledge vanish while we do epistemology (yet return in everyday life)',
        'Because Lewis argues human memory erases philosophical arguments after five minutes',
        'Because modal realism makes all propositions false in our world',
        'Because Lewis denies that perception counts as evidence',
      ],
      correctIndex: 0,
      correctExplanation:
        'Lewis formulates seven rules of proper ignoring (Actuality, Belief, Resemblance, Reliability, Method, Conservatism, and Attention). The Rule of Attention says any uneliminated possibility currently attended to cannot be ignored—explaining why epistemology makes knowledge "elusive" in the seminar room without making it false in the street.',
      distractorAnalysis: {
        1: {
          trapName: 'Psychological Caricature',
          whyTempting: 'Memory fades.',
          refutation: 'Elusiveness is a *semantic context-shift* rule (Rule of Attention), not memory failure.',
        },
        2: {
          trapName: 'Modal Confusion',
          whyTempting: 'Lewis is famous for modal realism.',
          refutation: 'Lewis explicitly affirms actual truths and ordinary knowledge outside skeptical contexts.',
        },
        3: {
          trapName: 'Empiricism Reversal',
          whyTempting: 'None.',
          refutation: 'In "Elusive Knowledge", perceptual experience is explicitly treated as the core eliminative evidence.',
        },
      },
    },
    {
      id: 'epi-q45',
      number: 45,
      tier: 'Expert',
      topic: 'White’s Critique of Dogmatism (Bayesian)',
      sourceAnchor: 'Roger White, "Problems for Dogmatism" (Philosophical Studies, 2006)',
      stem: 'How does Roger White argue that James Pryor’s Perceptual Dogmatism violates Bayesian probabilistic coherence?',
      options: [
        'Dogmatism implies BIVs know they are in vats',
        'Bayesian probability forbids using visual perception in science',
        'If visual experience E ("looks like a hand") immediately raises your credence in H ("it’s a hand") without prior support for ¬BIV, then since H entails ¬BIV, P(¬BIV | E) must rise above P(¬BIV)—yet by Bayes’ theorem, since P(E | BIV) = 1 = P(E | H), observing E cannot raise the probability of ¬BIV!',
        'Roger White defends Descartes’s Evil Demon as actually real',
      ],
      correctIndex: 2,
      correctExplanation:
        'White points out a mathematical identity in probability theory: if P(E | H) = P(E | BIV) = 1 (your hand-experience is equally expected whether you have hands or are a BIV), then P(¬BIV | E) ≤ P(¬BIV)—meaning E cannot boost your confidence in ¬BIV, and therefore cannot boost confidence in H past your prior confidence in ¬BIV!',
      distractorAnalysis: {
        0: {
          trapName: 'BIV Knowledge Error',
          whyTempting: 'Mentions BIVs.',
          refutation: 'Dogmatism grants only *justification* to BIVs, not knowledge (since BIV beliefs are false).',
        },
        1: {
          trapName: 'Anti-Empiricist Distortion',
          whyTempting: 'White challenges perceptual dogmatism.',
          refutation: 'White defends *conservative/Bayesian* perceptual updating where prior confidence in ¬BIV enables learning H from E.',
        },
        3: {
          trapName: 'Skeptical Realism Absurdity',
          whyTempting: 'None.',
          refutation: 'White is analyzing conditional probability structures, not endorsing literal Evil Demons.',
        },
      },
    },
    {
      id: 'epi-q46',
      number: 46,
      tier: 'Expert',
      topic: 'Disagreement: Bootstrapping & Higher-Order Evidence',
      sourceAnchor: 'Thomas Kelly, "Peer Disagreement and Higher-Order Evidence" (2010); David Christensen (2010)',
      stem: 'Why does "Higher-Order Evidence" (evidence *about* your own cognitive performance, such as learning you took a judgment-impairing drug or that an equally smart peer disagreed) create a deep puzzle for standard Bayesian/First-Order Evidentialism?',
      options: [
        'Because taking drugs increases mathematical accuracy',
        'Because higher-order evidence is always false',
        'Because logic forbids thinking about your own thinking',
        'Because higher-order evidence tells you that your *evaluation* of the first-order evidence E was unreliable, demanding you bracket or lower credence in H *even though E itself still objectively entails H*—causing apparent tension between first-order logic and higher-order self-doubt ("level-splitting")',
      ],
      correctIndex: 3,
      correctExplanation:
        'Suppose you proved a theorem correctly (so E entails H), then receive strong misleading evidence that you’re hypoxic and routinely blunder on such proofs. Higher-order evidence demands you suspend judgment (even though E still entails H)—forcing epistemologists to choose between level-bridging (Enkrasia) and level-splitting (epistemic akrasia).',
      distractorAnalysis: {
        0: {
          trapName: 'Factual Absurdity',
          whyTempting: 'None.',
          refutation: 'The drug/hypoxia thought experiment stipulates cognitive impairment.',
        },
        1: {
          trapName: 'Dismissal Error',
          whyTempting: 'In the hypoxic pilot case, the evidence can be misleading.',
          refutation: 'Higher-order evidence can be completely true and decisive (e.g., an actual peer disagreement or real drug).',
        },
        2: {
          trapName: 'Tarski Confusion',
          whyTempting: 'Object-language vs. metalanguage rules in formal truth theory.',
          refutation: 'Epistemology explicitly investigates meta-beliefs and higher-order evidence without formal paradox.',
        },
      },
    },
    {
      id: 'epi-q47',
      number: 47,
      tier: 'Expert',
      topic: 'Kripke’s Dogmatism Paradox',
      sourceAnchor: 'Saul Kripke, "On Two Paradoxes of Knowledge" (Philosophical Troubles, 2011)',
      stem: 'What is Saul Kripke’s "Dogmatism Paradox" concerning knowledge and future counterevidence?',
      options: [
        'If I genuinely know p today, and I know that "if p is true, any future evidence claiming ¬p must be misleading", then by Closure I seem to know *now* that I should ignore or reject any future evidence against p—licensing irrational closed-mindedness!',
        'Dogs cannot form propositional beliefs because they lack language',
        'Future evidence always proves mathematical theorems false',
        'Knowing p today makes p false tomorrow',
      ],
      correctIndex: 0,
      correctExplanation:
        'Attributed to Gilbert Harman and sharpened by Kripke: if I know p, I know p is true, hence any future report against p will be misleading—so why shouldn’t I refuse to even look at future evidence? (Resolutions distinguish *conditional* knowledge under current evidence from rational updating rules when new evidence arrives.)',
      distractorAnalysis: {
        1: {
          trapName: 'Animal Cognition Distractor',
          whyTempting: 'Sosa discusses "animal knowledge" and Davidson denies animal belief.',
          refutation: '"Dogmatism" comes from Greek *dogma* (fixed tenet), nothing to do with canines.',
        },
        2: {
          trapName: 'Radical Fallibilism Distortion',
          whyTempting: 'Fallibilism allows future revision.',
          refutation: 'Mathematical theorems aren’t routinely falsified by empirical evidence.',
        },
        3: {
          trapName: 'Temporal Absurdity',
          whyTempting: 'None.',
          refutation: 'Knowledge doesn’t falsify facts.',
        },
      },
    },
    {
      id: 'epi-q48',
      number: 48,
      tier: 'Expert',
      topic: 'Brandom / Sellars Myth of the Given',
      sourceAnchor: 'Wilfrid Sellars, "Empiricism and the Philosophy of Mind" (1956); Robert Brandom (1994)',
      stem: 'What does Wilfrid Sellars’s critique of the "Myth of the Given" argue against classical sense-datum foundationalism?',
      options: [
        'That humans lack sensory organs and never experience colors',
        'That non-conceptual, bare sensory episodes ("raw feels" requiring no linguistic/conceptual mastery) cannot stand in *logical/justificatory* relations ("the space of reasons") to propositional beliefs—only something already conceptually articulated can justify a belief',
        'That all empirical truths are innate Platonic memories',
        'That gifts given without receipts lack legal ownership',
      ],
      correctIndex: 1,
      correctExplanation:
        'Sellars separates causal impact from epistemic justification: a bare non-conceptual sensation can *cause* a belief, but to *justify* a belief requires entering the normative "logical space of reasons", which presupposes conceptual capacities and inferential mastery.',
      distractorAnalysis: {
        0: {
          trapName: 'Qualia Elimination Confusion',
          whyTempting: 'Sellars critiques sense-data.',
          refutation: 'Sellars does not deny sensory impressions occur; he denies that non-conceptual sensations can serve as *epistemic foundations* on their own.',
        },
        2: {
          trapName: 'Platonist Jump',
          whyTempting: 'Rationalist alternative to empiricism.',
          refutation: 'Sellars is a scientific naturalist/inferentialist, not a Platonic recollection theorist.',
        },
        3: {
          trapName: 'Pun Distractor',
          whyTempting: 'None.',
          refutation: '"The Given" means unmediated experiential data, not gifts.',
        },
      },
    },
    {
      id: 'epi-q49',
      number: 49,
      tier: 'Expert',
      topic: 'Gangesha’s Navya-Nyaya Definition of Prama',
      sourceAnchor: 'Gangesha Upadhyaya, Tattvacintamani (14th century CE, Pratyaksha-khanda)',
      stem: 'In Navya-Nyaya epistemology, why did Gangesha carefully refine the definition of *prama* (veridical cognition) as "having a qualifier (prakara) in what possesses it" (*tadvati tatprakarakah*) rather than merely "corresponding to reality"?',
      options: [
        'To endorse Buddhist emptiness of all cognitions',
        'To argue that silver and mother-of-pearl are identical substances',
        'To specify precisely via structured relational ontology (qualifier-qualificand-relation: prakara-visheshya-samsarga) why seeing a shell as "silver" fails even if silver exists elsewhere, while avoiding circular appeal to "truth" in defining valid instruments (pramana)',
        'To eliminate inference as a valid pramana',
      ],
      correctIndex: 2,
      correctExplanation:
        'Navya-Nyaya analyzes cognition structurally: when you see a shell as "shell", the qualifier *shellness* is attributed to the qualificand *this shell*, which actually possesses *shellness* (*tadvati tatprakarakah*). Seeing a shell as "silver" attributes *silverness* to what lacks it—giving an exact formal criterion of veridicality (*prama*) without circularly invoking *pramana*.',
      distractorAnalysis: {
        0: {
          trapName: 'School Confusion',
          whyTempting: 'Madhyamaka and Nyaya debated extensively.',
          refutation: 'Gangesha’s Tattvacintamani is the pinnacle of Nyaya *realism*, directly opposing Buddhist and Advaita anti-realism.',
        },
        1: {
          trapName: 'Illusion Misreading',
          whyTempting: 'Shell-silver (*shukti-rajata*) is the classic Indian illusion example.',
          refutation: 'Nyaya uses the shell-silver example specifically as an *error* (*bhrama* / *anyathakhyati*) where silverness belongs to another real locus, not the shell.',
        },
        3: {
          trapName: 'Pramana Reduction Error',
          whyTempting: 'Tattvacintamani’s first book is Perception.',
          refutation: 'Gangesha devotes the entire second book (Anumana-khanda) to a monumental analysis of *vyapti* and inference.',
        },
      },
    },
    {
      id: 'epi-q50',
      number: 50,
      tier: 'Expert',
      topic: 'Epistemic Paternalism & Autonomy',
      sourceAnchor: 'Alvin Goldman (1991); Kristoffer Ahlstrom-Vij, Epistemic Paternalism (2013)',
      stem: 'What defines "Epistemic Paternalism" (analyzed by Goldman and Ahlstrom-Vij) in social and institutional epistemology?',
      options: [
        'Allowing everyone complete unfiltered access to raw misinformation',
        'Forcing citizens to adopt their father’s philosophical school',
        'Censoring all scientific publications to preserve ignorance',
        'Interfering with the inquiry or information environment of agents (e.g., withholding inadmissible courtroom evidence from a jury or curating feeds) *without their consent* specifically in order to make them epistemically better off (more likely to form true beliefs)',
      ],
      correctIndex: 3,
      correctExplanation:
        'Parallel to moral paternalism, epistemic paternalism restricts an inquirer’s informational autonomy (like judges excluding prejudicial prior convictions under evidence rules) for the inquirer’s own *epistemic* good (improving accuracy), raising sharp tensions with Kantian epistemic autonomy.',
      distractorAnalysis: {
        0: {
          trapName: 'Anti-Paternalism Trap',
          whyTempting: 'J. S. Mill’s marketplace of ideas opposes interference.',
          refutation: 'Unfiltered access is the *anti-paternalist* position, the opposite of epistemic paternalism.',
        },
        1: {
          trapName: 'Literal Etymology Trap',
          whyTempting: 'Pater = father.',
          refutation: '"Paternalism" is a technical normative concept concerning benevolent interference without consent, not literal fathers.',
        },
        2: {
          trapName: 'Malicious Censorship Error',
          whyTempting: 'Both involve restricting information.',
          refutation: 'Paternalism requires acting *for the subject’s own epistemic benefit*, whereas tyrannical censorship aims to keep subjects ignorant.',
        },
      },
    },
  ],
};

export default epistemology;
