import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questions2: ExamQuestion[] = [
  {
    id: 'epi-q151',
    number: 151,
    tier: 'Basic',
    subfield: 'Classical & Pramana Epistemology',
    topic: 'Nyāya Nirvikalpaka vs. Savikalpaka Pratyakṣa',
    sourceAnchor: 'Gautama, Nyāya Sūtra 1.1.4; Gaṅgeśa, Tattvacintāmaṇi (Pratyakṣakhaṇḍa)',
    stem: 'In Nyāya epistemology, what distinguishes indeterminate perception (nirvikalpaka pratyakṣa) from determinate perception (savikalpaka pratyakṣa)?',
    options: [
      'Indeterminate perception grasps only abstract mathematical truths, whereas determinate perception grasps physical bodies.',
      'Indeterminate perception apprehends the object and its features non-propositionally prior to qualifier-qualificand predication, whereas determinate perception relates them explicitly ("this is a blue pot").',
      'Indeterminate perception is always erroneous illusion, whereas determinate perception is always infallible.',
      'Indeterminate perception relies on verbal testimony, whereas determinate perception requires no sense contact.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Classical Nyāya splits perception into two stages: first *nirvikalpaka* (non-qualificative sensory grasp of substance, universal, and relation separately, neither true nor false propositionally), which causally feeds *savikalpaka* (qualificative awareness predicating a qualifier of a locus, capable of truth or falsity as pramā/apramā).',
    teachingTakeaway:
      'Nyāya uses two-stage perception to explain how raw sensory contact turns into structured propositional knowledge.',
    distractorAnalysis: {
      0: {
        trapName: 'Rationalist Import',
        whyTempting: 'Non-sensory sound can suggest abstract math.',
        refutation: 'Both nirvikalpaka and savikalpaka are sensory perceptions produced by sense-object contact.',
      },
      2: {
        trapName: 'Truth-Value Misattribution',
        whyTempting: 'Pre-linguistic perception sounds unreliable.',
        refutation: 'Nyāya holds nirvikalpaka isn’t erroneous—it simply falls outside truth/falsity (apramā/pramā) because it makes no predicative attribution yet.',
      },
      3: {
        trapName: 'Śabda Inversion',
        whyTempting: 'Vikalpa literally relates to linguistic concepts.',
        refutation: 'While savikalpaka involves concepts, both stages depend strictly on sense-organ contact (indriyārtha-sannikarṣa).',
      },
    },
  },
  {
    id: 'epi-q152',
    number: 152,
    tier: 'Basic',
    subfield: 'Classical & Pramana Epistemology',
    topic: 'Cārvāka Critique of Inference',
    sourceAnchor: 'Mādhava, Sarvadarśanasaṃgraha ch. 1 (Cārvāka Darśana); Jayarāśi Bhaṭṭa, Tattvopaplavasiṃha',
    stem: 'On what foundational epistemological ground do Cārvāka (Lokāyata) materialists reject inference (anumāna) as an independent, reliable pramāṇa?',
    options: [
      'Because Cārvākas believe only Vedic scripture can verify causal laws.',
      'Because smoke and fire exist only in illusory dream consciousness.',
      'Because perception itself is completely unreliable and useless for daily life.',
      'Because inference depends on knowing an exceptionless universal concomitance (vyāpti), yet finite perception can never observe all past, future, and distant instances—leaving hidden exceptions (upādhi) impossible to rule out.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In a remarkable anticipation of Hume’s Problem of Induction, Cārvāka empiricists accepted only direct perception (pratyakṣa) as a pramāṇa. Every inference requires universal vyāpti ("wherever smoke, there fire"), which cannot be observed across unperceived times/places via perception—and trying to prove vyāpti via another inference triggers an infinite regress.',
    teachingTakeaway:
      'Cārvāka rejected anumāna by anticipating Hume: finite observation never warrants universal exceptionless necessity.',
    distractorAnalysis: {
      0: {
        trapName: 'Orthodox Inversion',
        whyTempting: 'Mīmāṃsā elevated Vedic scripture.',
        refutation: 'Cārvākas are radical anti-Vedic materialists who mock śabda even more sharply than anumāna.',
      },
      1: {
        trapName: 'Idealist Misattribution',
        whyTempting: 'Yogācāra Buddhists treat objects as mental.',
        refutation: 'Cārvākas are robust physicalist realists about the four elements.',
      },
      2: {
        trapName: 'Global Skepticism Conflation',
        whyTempting: 'Jayarāśi Bhaṭṭa later pushed skepticism even against perception.',
        refutation: 'Classical Cārvāka explicitly treats *pratyakṣa* (perception) as the sole valid pramāṇa.',
      },
    },
  },
  {
    id: 'epi-q153',
    number: 153,
    tier: 'Basic',
    subfield: 'Classical & Pramana Epistemology',
    topic: 'Jaina Anekāntavāda and Syādvāda',
    sourceAnchor: 'Umāsvāti, Tattvārthasūtra; Malliṣeṇa, Syādvādamañjarī',
    stem: 'In Jaina epistemology, what is the role of the qualifying operator *syāt* ("in a certain respect / somehow") in Syādvāda (the doctrine of sevenfold conditional predication)?',
    options: [
      'To guard against one-sided dogmatism (ekāntavāda) by making explicit the specific standpoint, substance, place, time, or mode under which a complex multi-faceted reality is truly described.',
      'To claim that every proposition is literally false and reality has zero determinate properties.',
      'To endorse radical subjectivism where any speaker’s personal whim makes contradictions true simultaneously in the exact same respect.',
      'To restrict knowledge exclusively to divine omniscient beings while denying humans any truth.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Jaina philosophy pairs *anekāntavāda* (reality is many-sided, possessing permanence in substance and change in modes) with *nayavāda* (partial standpoints) and *syādvāda* (qualified assertion). Saying "Syāt the pot exists" (as clay/present) and "Syāt the pot does not exist" (as gold/future) avoids contradiction because the respects differ—contrasting with one-sided absolutism (ekānta).',
    teachingTakeaway:
      'Syādvāda isn’t "anything goes" relativism; it is rigorous contextualization of predicates across distinct respects of a multi-faceted reality.',
    distractorAnalysis: {
      1: {
        trapName: 'Nihilist Misreading',
        whyTempting: '"Maybe/somehow" sounds skeptical.',
        refutation: 'Jainism is fiercely realist and non-skeptical; *syāt* specifies conditional precision, not nihilistic doubt.',
      },
      2: {
        trapName: 'Contradiction Fallacy',
        whyTempting: 'Advaitin and Nyāya critics accused Syādvāda of violating non-contradiction.',
        refutation: 'Jain logicians carefully reply that "is" and "is not" hold under *different* respects (substance vs mode, self vs other), never in the identical respect.',
      },
      3: {
        trapName: 'Kevalajñāna Exclusion',
        whyTempting: 'Jainas contrast omniscient *kevalajñāna* with ordinary partial *naya*.',
        refutation: 'Partial *nayas* and qualified *syāt*-statements genuinely yield partial human truth, not total ignorance.',
      },
    },
  },
  {
    id: 'epi-q154',
    number: 154,
    tier: 'Basic',
    subfield: 'Justification & Epistemic Architecture',
    topic: 'Epistemic vs. Prudential Reasons for Belief',
    sourceAnchor: 'Blaise Pascal, Pensées §233 (1670); Thomas Kelly, "Epistemic Rationality as Instrumental Rationality" (2003)',
    stem: 'Suppose believing you will recover from surgery doubles your statistical odds of survival (placebo boost), even though your current medical chart shows only a 20% survival rate. How do epistemologists classify the survival payoff as a reason to believe "I will recover"?',
    options: [
      'It is a conclusive epistemic reason that increases the truth-probability of recovery from 20% to 90%.',
      'It is an undercutting defeater against the surgeon’s diagnostic report.',
      'It is a practical (pragmatic/prudential) reason concerning the *benefits of holding the belief*, NOT an epistemic reason indicating the *truth of the proposition* on current evidence.',
      'It proves that epistemic justification reduces strictly to evolutionary fitness.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Following Pascal’s Wager and modern normativity literature, epistemologists sharply separate *object-given / epistemic reasons* (evidence bearing on whether p is true) from *state-given / pragmatic reasons* (gains from believing p—money, happiness, health). Even if it’s *prudentially* smart to induce optimism, the chart remains your epistemic evidence.',
    teachingTakeaway:
      'A good reason to *want* a belief (pragmatic) is not evidence that the proposition is *true* (epistemic).',
    distractorAnalysis: {
      0: {
        trapName: 'Self-Fulfilling Confusion',
        whyTempting: 'In placebo cases, *holding* the belief causally nudges the world!',
        refutation: 'Before you believe it, the 20% chart is your current epistemic evidence; even with placebo boost (say from 20% to 40%), the benefit of believing doesn’t make 90% evidentially warranted.',
      },
      1: {
        trapName: 'Defeater Misclassification',
        whyTempting: 'Competing motivations feel tense.',
        refutation: 'An undercutting defeater attacks the reliability of the chart; wanting to survive does not show the chart was misread.',
      },
      3: {
        trapName: 'Evolutionary Reductionism',
        whyTempting: 'Optimism bias may be evolutionarily selected.',
        refutation: 'Epistemology explicitly guards truth-tracking against adaptive wishful illusions.',
      },
    },
  },
  {
    id: 'epi-q155',
    number: 155,
    tier: 'Basic',
    subfield: 'Justification & Epistemic Architecture',
    topic: 'Conee and Feldman’s Evidentialism',
    sourceAnchor: 'Richard Feldman and Earl Conee, "Evidentialism," Philosophical Studies (1985)',
    stem: 'What is the core thesis of Feldman and Conee’s Evidentialism regarding doxastic attitudes (believing, disbelieving, or suspending judgment)?',
    options: [
      'Doxastic attitude D toward proposition p is epistemically justified for S at time t if and only if having D fits the evidence S has at t.',
      'Believing p is justified whenever p will produce useful social solidarity.',
      'Epistemic justification requires checking the physical reliability of neural pathways via fMRI.',
      'Suspending judgment can never be epistemically justified.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Evidentialism states a crisp biconditional: epistemic justification supervenes entirely on evidential fit at the given time—requiring belief when total evidence favors p, disbelief when it favors ~p, and suspension of judgment when evidence is balanced or insufficient.',
    teachingTakeaway:
      'Evidentialism measures justification exclusively by present evidential fit, setting aside future inquiry duties or pragmatic payoffs.',
    distractorAnalysis: {
      1: {
        trapName: 'Pragmatism Swap',
        whyTempting: 'Jamesian ethics of belief weighs utility.',
        refutation: 'Feldman & Conee strictly restrict *epistemic* justification to truth-relevant evidence.',
      },
      2: {
        trapName: 'Externalist Neuro-Reliabilism',
        whyTempting: 'Reliabilism emphasizes biological mechanisms.',
        refutation: 'Conee & Feldman are arch-internalists (mentalists) for whom "evidence" consists of conscious/stored mental states.',
      },
      3: {
        trapName: 'Forced-Choice Fallacy',
        whyTempting: 'Pascal’s Wager discusses "forced options."',
        refutation: 'Evidentialism treats suspending judgment as the mandatory justified response whenever evidence is inconclusive.',
      },
    },
  },
  {
    id: 'epi-q156',
    number: 156,
    tier: 'Basic',
    subfield: 'Justification & Epistemic Architecture',
    topic: 'Rebutting vs. Undercutting Defeaters',
    sourceAnchor: 'John Pollock, Contemporary Theories of Knowledge (1986)',
    stem: 'You see a mug that looks bright red and believe "The mug is red." Which reply below describes an *undercutting* defeater rather than a *rebutting* defeater?',
    options: [
      'A chemical spectrograph readout states: "This mug reflects exclusively white/green wavelengths; it is definitely white."',
      'Three sober bystanders look at the same mug in sunlight and insist it is snow-white.',
      'The gallery curator mentions: "Wait—invisible red UV spotlights are currently shining on all display pedestals here, making white things look red too."',
      'You recall reading a rule that ceramics cannot be painted red.',
    ],
    correctIndex: 2,
    correctExplanation:
      'A rebutting defeater gives direct evidence against the conclusion (~p: "the mug is actually white"). An undercutting defeater—like Pollock’s famous red spotlight—does NOT claim the mug is white (it might still be red underneath!), but severs the evidential link between looking red and *being* red.',
    teachingTakeaway:
      'Rebutters target the *conclusion* (not-p); undercutters sever the *bridge* from evidence E to conclusion p.',
    distractorAnalysis: {
      0: {
        trapName: 'Direct Rebutter',
        whyTempting: 'Spectroscopy sounds technical and indirect.',
        refutation: 'Stating "the mug is definitely white" directly supports ~p, making it a *rebutting* defeater.',
      },
      1: {
        trapName: 'Testimonial Rebutter',
        whyTempting: 'Bystanders attack your judgment.',
        refutation: 'They assert ~p ("it is white"), directly rebutting "it is red."',
      },
      3: {
        trapName: 'Background Rebutter',
        whyTempting: 'Background rules feel structural.',
        refutation: 'Claiming red mugs cannot exist directly implies ~p, functioning as a rebutting defeater.',
      },
    },
  },
  {
    id: 'epi-q157',
    number: 157,
    tier: 'Basic',
    subfield: 'Gettier, Luck & Modal Epistemology',
    topic: 'Safety vs. Sensitivity Core Contrast',
    sourceAnchor: 'Robert Nozick, Philosophical Explanations (1981); Ernest Sosa, "How to Defeat Opposition to Moore" (1999)',
    stem: 'How do the conditional formulas of Nozickian Sensitivity and Sosian Safety differ formally?',
    options: [
      'Sensitivity says "if p were true, S would believe p"; Safety says "if p were false, S wouldn’t believe p."',
      'Sensitivity is "if p were false, S would not believe p" (~p □→ ~B(p)), whereas Safety is its near-contrapositive "if S were to believe p, p would not easily be false" (B(p) □→ p across close worlds).',
      'Sensitivity evaluates only past beliefs, whereas Safety evaluates only future predictions.',
      'Sensitivity is an internalist rule about introspection, whereas Safety is a grammatical rule about assertion.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Because subjunctive conditionals do *not* contrapose cleanly in possible-worlds semantics, Sensitivity ("in the closest ~p-world, S doesn’t believe p") and Safety ("in all close worlds where S believes p on this basis, p is true") diverge sharply—especially on remote possibilities like BIVs (~BIV is Safe because BIV worlds are far away, yet Insensitive because in the closest BIV world you’d still think you aren’t a BIV!).',
    teachingTakeaway:
      'Subjunctive conditionals do not contrapose: that tiny logical asymmetry separates Safety (anti-Skeptic) from Sensitivity (anti-Closure).',
    distractorAnalysis: {
      0: {
        trapName: 'Swapped Definitions',
        whyTempting: 'Both use counterfactuals linking belief and truth.',
        refutation: 'This reverses the conditionals and misstates Safety (which checks close belief-worlds, not ~p-worlds).',
      },
      2: {
        trapName: 'Temporal Distortion',
        whyTempting: '"Safety" sounds precautionary about future risk.',
        refutation: 'Both are modal counterfactual conditions over nearby possible worlds at the time of belief.',
      },
      3: {
        trapName: 'Internalist/Linguistic Swap',
        whyTempting: 'Both solve skeptical puzzles.',
        refutation: 'Both Sensitivity and Safety are externalist modal tracking conditions.',
      },
    },
  },
  {
    id: 'epi-q158',
    number: 158,
    tier: 'Basic',
    subfield: 'Gettier, Luck & Modal Epistemology',
    topic: 'Goldman’s Early Causal Theory and Fake Barns',
    sourceAnchor: 'Alvin Goldman, "A Causal Theory of Knowing" (1967); "Discrimination and Perceptual Knowledge" (1976)',
    stem: 'Why did Alvin Goldman’s 1967 Causal Theory of Knowledge ("S knows p iff the fact p is causally connected appropriately to S’s believing p") fail against Carl Ginet’s Fake Barn County case, pushing Goldman toward reliabilism/discrimination in 1976?',
    options: [
      'Because papier-mâché barn facades physically block light from real barns.',
      'Because causal theories cannot explain perceptual knowledge of physical objects at all.',
      'Because Goldman decided mathematical knowledge is causally produced by ink on paper.',
      'Because Henry’s belief "there is a barn" IS genuinely caused by the one real barn he happens to look at—yet the surrounding fake barns strip him of knowledge because he cannot discriminate real barns from local facades.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Goldman originally proposed causal connection (1967) to solve Gettier’s broken-chain cases, and also faced trouble with *abstract mathematical truths* (which aren’t physical causes). Worse, in Fake Barn County (1976), light bouncing off the *real* barn causally produces Henry’s belief in an entirely normal way—yet Henry lacks knowledge because he lacks the *discriminatory capacity* to rule out relevant fake-barn alternatives nearby.',
    teachingTakeaway:
      'Fake Barns killed the Causal Theory: an intact causal chain from truth to belief still fails if you couldn’t tell real from counterfeit nearby.',
    distractorAnalysis: {
      0: {
        trapName: 'Physical Occlusion Error',
        whyTempting: 'Other facades stand nearby.',
        refutation: 'Henry looks directly at the unoccluded real barn.',
      },
      1: {
        trapName: 'Inversion of Strength',
        whyTempting: 'Causal theories struggled with math.',
        refutation: 'Perceptual knowledge of physical objects was supposed to be the Causal Theory’s *home turf*!',
      },
      2: {
        trapName: 'Platonist Anomaly',
        whyTempting: 'Math posed Benacerraf’s causal puzzle.',
        refutation: 'Goldman’s 1976 pivot away from pure causalism was explicitly triggered by perceptual Fake Barns.',
      },
    },
  },
  {
    id: 'epi-q159',
    number: 159,
    tier: 'Basic',
    subfield: 'Skepticism, Closure & Contextualism',
    topic: 'Single-Premise Epistemic Closure',
    sourceAnchor: 'Timothy Williamson, Knowledge and Its Limits (2000); John Hawthorne, Knowledge and Lotteries (2004)',
    stem: 'Which formulation accurately captures *single-premise Epistemic Closure* for knowledge without inviting trivial counterexamples (like failing to draw an obvious conclusion)?',
    options: [
      'If S knows p and p logically entails q, then S automatically knows q even if S has never thought of q.',
      'If S knows p, then S knows every logical consequence of p simultaneously at all times.',
      'If S knows p, and S *competently deduces* q from p thereby coming to believe q (while retaining knowledge of p throughout), then S knows q.',
      'If S believes p and q is empirically probable given p, then S knows q.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Raw closure ("knows p and p ⊢ q → knows q") fails trivially because nobody knows all tautologies or infinitely deep theorems entailed by what they know. Refined Epistemic Closure (Williamson/Hawthorne) restricts closure to *competent deduction* actually carried out by the agent without losing premise-knowledge mid-inference.',
    teachingTakeaway:
      'Competent-deduction closure is the rock-solid core principle skeptics exploit ("hands → not a BIV") and anti-skeptics strive either to preserve or carefully restrict.',
    distractorAnalysis: {
      0: {
        trapName: 'Logical Omniscience Trap',
        whyTempting: 'Simple textbook formulations omit competent deduction.',
        refutation: 'Unbounded entailment closure would mean anyone who knows Peano axioms knows Fermat’s Last Theorem instantly.',
      },
      1: {
        trapName: 'Same Overreach',
        whyTempting: 'Deductive entailment looks transitive.',
        refutation: 'Again, humans don’t automatically know unthought theorems.',
      },
      3: {
        trapName: 'Inductive Closure Error',
        whyTempting: 'Induction transfers warrant too.',
        refutation: 'Epistemic Closure governs *deductive* entailment; probabilistic support does not close iteratively (as lotteries prove).',
      },
    },
  },
  {
    id: 'epi-q160',
    number: 160,
    tier: 'Basic',
    subfield: 'Skepticism, Closure & Contextualism',
    topic: 'The Argument from Ignorance (Cartesian Skepticism)',
    sourceAnchor: 'Keith DeRose, "Solving the Skeptical Problem" (1995); Peter Unger, Ignorance (1975)',
    stem: 'In contemporary epistemology, what is the standard three-step logical structure of the Skeptical Argument from Ignorance?',
    options: [
      '(1) You do not know that you are not a bodiless Brain-in-a-Vat (BIV); (2) If you know you have hands, then (by closure) you know you are not a BIV; therefore (3) You do not know you have hands.',
      '(1) You know you have hands; (2) Brains-in-vats have hands; therefore (3) You are a Brain-in-a-Vat.',
      '(1) Sensory perception is always 100% false; (2) Only introspection is true; therefore (3) Hands do not exist.',
      '(1) If p is contingent, p is unknowable; (2) Hands are contingent; therefore (3) Only mathematics is knowable.',
    ],
    correctIndex: 0,
    correctExplanation:
      'The Argument from Ignorance forces an agonizing trilemma: skeptics accept Premises 1 and 2 to infer radical ignorance (3); Mooreans flip it via Modus Tollens (know hands → know ~BIV); Closure-deniers (Nozick/Dretske) reject Premise 2; Contextualists diagnose how Premise 1 raises standards so (1) holds in skeptical contexts while (~3) still holds in everyday contexts.',
    teachingTakeaway:
      'Almost every contemporary strategy in anti-skeptical epistemology is defined by which step of the three-line Argument from Ignorance it denies or contextualizes.',
    distractorAnalysis: {
      1: {
        trapName: 'Premise Contradiction',
        whyTempting: 'BIV scenarios simulate hands.',
        refutation: 'By stipulation, a BIV is *handless*—merely fed neural illusions of hands.',
      },
      2: {
        trapName: 'Overstated Metaphysical Skepticism',
        whyTempting: 'Skeptics attack perception.',
        refutation: 'Epistemological skepticism doesn’t prove hands don’t exist—it argues we *cannot know* whether they exist.',
      },
      3: {
        trapName: 'Cartesian-Humean Mix',
        whyTempting: 'Some rationalists reserved "knowledge" (episteme) for necessary truths.',
        refutation: 'The standard contemporary Argument from Ignorance operates specifically through *skeptical hypotheses* + *epistemic closure*, not blanket rejection of contingency.',
      },
    },
  },
  {
    id: 'epi-q161',
    number: 161,
    tier: 'Basic',
    subfield: 'Virtue & Knowledge-First Epistemology',
    topic: 'Knowledge as the Norm of Practical Reasoning',
    sourceAnchor: 'John Hawthorne and Jason Stanley, "Knowledge and Action," Journal of Philosophy (2008)',
    stem: 'Suppose Hannah misses her train because she merely *guessed* (luckily and truthfully) or only weakly assumed it left at 3:15 without checking, even though the train actually did leave at 3:15. How do Hawthorne and Stanley’s Action-Knowledge Norm explain our everyday criticism "You shouldn’t have acted on that—you didn’t *know* when the train left!"?',
    options: [
      'Because practical action can never succeed unless you hold credence 1.0.',
      'Because it is epistemically/practically appropriate to treat a proposition p as a reason for acting only if you *know* p.',
      'Because train schedules are private subjective feelings rather than propositions.',
      'Because acting on mere true belief is always morally illegal.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Hawthorne and Stanley invoke ordinary conversational reprimands ("You shouldn’t have sold the house—you didn’t *know* it had termites!") as linguistic data supporting the Knowledge-Action Principle: where your choice depends on p, treating p outright as a premise in practical reasoning requires *knowing* p (otherwise you should reason conditionally on *probability* of p instead).',
    teachingTakeaway:
      'Ordinary language criticizes risky action specifically by citing lack of *knowledge*, anchoring knowledge at the heart of practical agency.',
    distractorAnalysis: {
      0: {
        trapName: 'Certainty Inflation',
        whyTempting: 'Acting on p sounds confident.',
        refutation: 'Hawthorne & Stanley hold fallibilist knowledge—far below credence 1.0—suffices for practical reasoning.',
      },
      2: {
        trapName: 'Objectivity Denial',
        whyTempting: 'Agents have subjective beliefs.',
        refutation: 'Train schedules are standard objective facts.',
      },
      3: {
        trapName: 'Legal/Moral Conflation',
        whyTempting: '"Shouldn’t" has a moral flavor.',
        refutation: 'The norm concerns rational practical-epistemic propriety, not statutory law.',
      },
    },
  },
  {
    id: 'epi-q162',
    number: 162,
    tier: 'Basic',
    subfield: 'Virtue & Knowledge-First Epistemology',
    topic: 'Williamson’s Knowledge-First Explanatory Inversion',
    sourceAnchor: 'Timothy Williamson, Knowledge and Its Limits, Introduction & ch. 1 (2000)',
    stem: 'What is the defining programmatic inversion of Timothy Williamson’s "Knowledge-First" epistemology compared to post-Gettier analytic epistemology?',
    options: [
      'Trying ever harder to build knowledge out of Belief + Truth + Justification + Anti-Gettier clause X.',
      'Replacing the word "knowledge" entirely with Bayesian credences between 0 and 1.',
      'Reducing all propositional knowledge to physical motor skills.',
      'Treating *knowledge* as a primitive, unanalyzable mental state (the most general factive stative attitude) and analyzing *belief*, *justification*, and *evidence* in terms of knowledge rather than vice versa.',
    ],
    correctIndex: 3,
    correctExplanation:
      'After decades of failed Gettier patches ("JTB + X"), Williamson proposed flipping the direction of analysis: stop trying to analyze knowledge into belief plus extra glue (belief isn’t a pure non-factive core to which truth attaches externally). Instead, knowledge is a primary mental state in its own right—the benchmark in terms of which *evidence* (E = K), *belief* (treating as known / botched knowledge), and *assertion* (KNA) are explained.',
    teachingTakeaway:
      'Knowledge-First stops trying to assemble knowledge out of spare parts and instead uses knowledge as the foundational currency of epistemology.',
    distractorAnalysis: {
      0: {
        trapName: 'Pre-Williamsonian Orthodoxy',
        whyTempting: 'Post-Gettier literature mostly sought JTB + X.',
        refutation: 'That reductive JTB + X program is precisely what Knowledge-First rejects as degenerate.',
      },
      1: {
        trapName: 'Credence-Only Eliminativism',
        whyTempting: 'Formal epistemology often focuses on credences.',
        refutation: 'Williamson elevates binary factive *knowledge* as central, even grounding Bayesian conditional probabilities in E = K.',
      },
      2: {
        trapName: 'Pragmatist Ryleanism',
        whyTempting: 'Knowledge-how debates overlap.',
        refutation: 'Williamson famously co-authored the *intellectualist* reduction of know-how to propositional knowing-that!',
      },
    },
  },
  {
    id: 'epi-q163',
    number: 163,
    tier: 'Basic',
    subfield: 'Formal & Bayesian Epistemology',
    topic: 'Dutch Book Mechanics and Probability Axioms',
    sourceAnchor: 'Frank Ramsey, "Truth and Probability" (1926); Bruno de Finetti (1937)',
    stem: 'Suppose an agent assigns credence 0.6 to "It will rain tomorrow" AND credence 0.6 to "It will NOT rain tomorrow." How can a clever bookie construct a Dutch Book guaranteeing a net loss for this agent no matter what the weather does?',
    options: [
      'By selling her a $100-payout bet on Rain for $60 AND selling her a $100-payout bet on Not-Rain for $60—collecting $120 upfront while guaranteed to pay out only $100 either way.',
      'By waiting to see if it rains and refusing to pay out on the winning ticket.',
      'By offering only a single bet on Rain at $50.',
      'A bookie cannot guarantee a loss unless the credences are negative numbers.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ramsey and de Finetti showed that interpreting credences as fair betting prices links coherence directly to Kolmogorov axioms. Here, total fair prices for an exhaustive disjoint pair (P + ~P) sum to 1.20 > 1.00. Buying both tickets at her "fair" prices ($60 each = $120) guarantees she receives $100 back regardless of whether it rains—losing $20 for sure!',
    teachingTakeaway:
      'Violating Kolmogorov additivity (P(A) + P(~A) = 1) translates directly into a guaranteed-loss arbitrage (Dutch Book).',
    distractorAnalysis: {
      1: {
        trapName: 'Fraudulent Bookie Error',
        whyTempting: 'Dishonest bookies cheat.',
        refutation: 'A Dutch Book must be completely honest, honoring all payouts according to prices the agent herself deems fair.',
      },
      2: {
        trapName: 'Single-Bet Failure',
        whyTempting: 'One bet at 0.6 looks overpriced.',
        refutation: 'On a *single* bet on Rain at $60, if it rains she wins $40 net—not a *guaranteed* loss!',
      },
      3: {
        trapName: 'Narrow Violation Myth',
        whyTempting: 'Negative probabilities also invite Dutch Books.',
        refutation: 'Violating *any* Kolmogorov axiom—non-negativity, normalization (tautologies = 1), or finite additivity—opens a Dutch Book.',
      },
    },
  },
  {
    id: 'epi-q164',
    number: 164,
    tier: 'Basic',
    subfield: 'Formal & Bayesian Epistemology',
    topic: 'Incremental Confirmation vs. High Posterior Probability',
    sourceAnchor: 'Rudolf Carnap, Logical Foundations of Probability (1950); Branden Fitelson (1999)',
    stem: 'Suppose hypothesis H has prior probability 0.001. After receiving new evidence E, its posterior probability rises to P(H|E) = 0.05. How do Bayesian confirmation theorists classify the relation between E and H?',
    options: [
      'E strongly *disconfirms* H because 0.05 is still far below 0.5.',
      'E is epistemically irrelevant to H unless P(H|E) exceeds 0.95.',
      'E *incrementally confirms* H (increasing H’s probability fiftyfold, P(H|E) > P(H)), even though H remains improbable overall.',
      'E proves H deductively false by Kolmogorov’s normalization axiom.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Carnap highlighted two distinct senses of "confirmation": confirmation-as-firmness (high absolute posterior probability P(H|E) > threshold) versus *incremental confirmation* (raising probability relative to prior: P(H|E) > P(H)). A single DNA trace at a scene might lift a suspect’s probability from 0.0001 to 0.05—still weak overall, yet massive positive confirmation.',
    teachingTakeaway:
      'Distinguish "makes probable" (high posterior) from "confirms" (raises probability above prior).',
    distractorAnalysis: {
      0: {
        trapName: 'Firmness Conflation',
        whyTempting: '0.05 sounds tiny in everyday speech.',
        refutation: 'In confirmation theory, raising probability from 0.001 to 0.05 is fiftyfold positive *incremental confirmation*, never disconfirmation.',
      },
      1: {
        trapName: 'Threshold Blindness',
        whyTempting: 'Scientific acceptance requires high confidence.',
        refutation: 'Evidence pieces accumulate gradually; each positive increment confirms without needing 0.95 at step one.',
      },
      3: {
        trapName: 'Deductive Misread',
        whyTempting: 'Small numbers feel negative.',
        refutation: 'Only P(H|E) = 0 refutes H deductively.',
      },
    },
  },
  {
    id: 'epi-q165',
    number: 165,
    tier: 'Basic',
    subfield: 'Social Epistemology, Testimony & Disagreement',
    topic: 'Fricker’s Testimonial Injustice',
    sourceAnchor: 'Miranda Fricker, Epistemic Injustice: Power and the Ethics of Knowing, ch. 1 (2007)',
    stem: 'What makes an instance of disbelief count specifically as Miranda Fricker’s *testimonial injustice* rather than an innocent epistemic mistake?',
    options: [
      'Any case where a listener fails to believe a speaker who happens to be telling the truth.',
      'A court case where two scientific experts disagree because they hold different mathematical models.',
      'A speaker’s intentional lie that succeeds in deceiving a gullible listener.',
      'A listener inflicts a *credibility deficit* on a speaker because of an *identity prejudice* (stereotyping the speaker’s social group), wronging her specifically in her capacity as a knower.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Fricker distinguishes innocent mistakes (say, wrongly discounting someone because you reasonably thought she was drowsy) from systematic *testimonial injustice*: an identity-prejudicial credibility deficit tracks a speaker across social domains, harming her both ethically (demeaning her rationality/personhood) and epistemically (blocking shared knowledge).',
    teachingTakeaway:
      'Testimonial injustice isn’t just "being wrong about a witness"; it’s prejudicial credibility deficit targeting someone’s social identity.',
    distractorAnalysis: {
      0: {
        trapName: 'Over-Broad Definition',
        whyTempting: 'Disbelieving truth is unfortunate.',
        refutation: 'If someone dressed as a prankster tells an implausible truth, doubting them is epistemically blameless—not injustice.',
      },
      1: {
        trapName: 'Scientific Disagreement Confusion',
        whyTempting: 'Disagreement lowers mutual credence.',
        refutation: 'Substantive scientific disagreement without identity prejudice isn’t testimonial injustice.',
      },
      2: {
        trapName: 'Credibility Excess Error',
        whyTempting: 'Gullibility misallocates credibility too.',
        refutation: 'Fricker defines primary testimonial injustice via credibility *deficit* from identity prejudice (though later theorists like Medina explore harms of credibility *excess*).',
      },
    },
  },
  {
    id: 'epi-q166',
    number: 166,
    tier: 'Basic',
    subfield: 'Social Epistemology, Testimony & Disagreement',
    topic: 'Fricker’s Hermeneutical Injustice',
    sourceAnchor: 'Miranda Fricker, Epistemic Injustice, ch. 7 (2007)',
    stem: 'In Miranda Fricker’s framework, why was Carmita Wood’s inability in the early 1970s to articulate her workplace experience before feminist consciousness-raising coined the term "sexual harassment" a paradigm of *hermeneutical injustice*?',
    options: [
      'Because a single malicious judge deliberately censored her vocabulary in secret.',
      'Because an asymmetric gap in shared collective interpretive resources—caused by marginalized groups’ exclusion from meaning-making institutions—left her unfairly disadvantaged in making sense of and communicating her own lived experience.',
      'Because psychological trauma always erases episodic memory of names.',
      'Because no testimonial listener was physically present in the building.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Unlike testimonial injustice (which happens speaker-to-hearer individually), *hermeneutical injustice* is structural: unequal social power over law, media, and academia leaves a lacuna in the shared pool of social concepts. Consequently, both victim and harasser lack the concept needed to render her harm intelligible—though the harm falls asymmetrically on the marginalized victim.',
    teachingTakeaway:
      'Hermeneutical injustice happens *before* you even speak—when the shared conceptual toolkit lacks words for your experience due to structural exclusion.',
    distractorAnalysis: {
      0: {
        trapName: 'Individual Villain Fallacy',
        whyTempting: 'Injustice sounds like someone’s deliberate plot.',
        refutation: 'Fricker stresses structural hermeneutical injustice often has no single individual perpetrator—it stems from background inequality in meaning-making.',
      },
      2: {
        trapName: 'Clinical Memory Swap',
        whyTempting: 'Wood struggled to explain on unemployment forms.',
        refutation: 'She remembered the physical events vividly; what was missing was the *social concept* distinguishing harassment from "harmless flirting."',
      },
      3: {
        trapName: 'Testimonial Collapse',
        whyTempting: 'Her claim was rejected at the unemployment office.',
        refutation: 'Even before any audience heard her, Wood struggled to *understand her own condition* due to the missing concept.',
      },
    },
  },
  {
    id: 'epi-q167',
    number: 167,
    tier: 'Basic',
    subfield: 'Perception, A Priori & Epistemic Norms',
    topic: 'Direct Realism vs. Sense-Datum Theory',
    sourceAnchor: 'A.J. Ayer, The Foundations of Empirical Knowledge (1940); J.L. Austin, Sense and Sensibilia (1962)',
    stem: 'What is the core epistemological difference between Direct (Naive) Realism and Indirect (Sense-Datum) Realism regarding what we are immediately aware of in visual perception?',
    options: [
      'Direct Realism denies that illusions or hallucinations ever occur.',
      'Indirect Realism claims physical chairs exist solely as linguistic conventions.',
      'Direct Realism holds we immediately perceive mind-independent physical objects themselves, whereas Indirect Realism holds we immediately perceive private mental "sense-data" and only infer physical objects behind a "veil of perception."',
      'Direct Realism applies only to hearing, while Sense-Datum theory applies only to touch.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Driven by the Argument from Illusion (bent sticks in water, double vision), sense-datum theorists (Russell, Broad, Ayer) held that immediate perceptual awareness targets private phenomenal objects (sense-data), leaving physical objects behind an inferential "veil of perception." Direct realists (Austin, McDowell) reject sense-data, arguing illusions don’t conjure mental entities—we directly perceive external objects (though sometimes misperceiving their properties).',
    teachingTakeaway:
      'Sense-datum indirect realism solves illusion at the deadly skeptical price of erecting a "veil of perception" between mind and world.',
    distractorAnalysis: {
      0: {
        trapName: 'Illusion-Denial Strawman',
        whyTempting: '"Naive" sounds blind to error.',
        refutation: 'Direct realists openly acknowledge bent-stick illusions and hallucinations; they just deny illusions prove we see private mental sense-objects.',
      },
      1: {
        trapName: 'Berkeleyan Idealism Swap',
        whyTempting: 'Sense-data sound close to Berkeley’s ideas.',
        refutation: 'Indirect realists (Locke, Russell) firmly posit real physical objects *causing* sense-data, unlike Berkeleyan idealism.',
      },
      3: {
        trapName: 'Sensory Modality Error',
        whyTempting: 'Color and shape dominate examples.',
        refutation: 'Both theories cover all five sensory modalities uniformly.',
      },
    },
  },
  {
    id: 'epi-q168',
    number: 168,
    tier: 'Basic',
    subfield: 'Perception, A Priori & Epistemic Norms',
    topic: 'Fallibilism About the A Priori',
    sourceAnchor: 'Albert Casullo, A Priori Justification (2003); Hartry Field (2000)',
    stem: 'Historically, Frege believed his Basic Law V (unrestricted set comprehension) was a self-evident a priori logical truth—until Russell’s Paradox proved it contradictory. What lesson do contemporary champions of *fallible a priori justification* draw from cases like Frege’s or non-Euclidean geometry?',
    options: [
      'A priori justification requires independence from sensory experience for its *evidential source*, NOT infallibility or immunity to rational or empirical revision.',
      'No mathematical proposition can ever be known a priori.',
      'Russell’s Paradox proved that sensory experience is infallible.',
      'Every conceptual error turns out to be empirically confirmed by telescopes.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Just as modest foundationalism separated basicness from infallibility in perception, modern rationalists (BonJour, Casullo, Peacocke) distinguish *source* (independent of experience) from *strength* (infallibility/indefeasibility). One can be genuinely justified a priori in believing a logical principle or mathematical claim even though further reflection—or rare empirical upheaval—could defeat it.',
    teachingTakeaway:
      '"A priori" means justified independently of sensory experience—NOT guaranteed infallible forever.',
    distractorAnalysis: {
      1: {
        trapName: 'Radical Empiricist Leap',
        whyTempting: 'Quine used revisability against apriority.',
        refutation: 'Moderate rationalists argue *revisability* doesn’t mean the initial reason was sensory—it just means human reason is fallible.',
      },
      2: {
        trapName: 'Absurd Flip',
        whyTempting: 'Math failed, maybe senses win.',
        refutation: 'Neither sensory perception nor human reason is infallible.',
      },
      3: {
        trapName: 'Telescope Parody',
        whyTempting: 'General relativity empirically favored non-Euclidean physical geometry.',
        refutation: 'Pure mathematical non-Euclidean geometry was developed a priori by Gauss, Bolyai, and Lobachevsky; Russell refuted Frege purely by a priori deduction!',
      },
    },
  },
  {
    id: 'epi-q169',
    number: 169,
    tier: 'Basic',
    subfield: 'Perception, A Priori & Epistemic Norms',
    topic: 'Epistemic vs. Prudential Paternalism',
    sourceAnchor: 'Alvin Goldman, "Epistemic Paternalism: Communication Control in Law and Society," Journal of Philosophy (1991)',
    stem: 'Why does Alvin Goldman classify restricting a jury from hearing a defendant’s unrelated past crimes as *epistemic* paternalism rather than purely moral or financial paternalism?',
    options: [
      'Because courtroom judges care only about saving taxpayers’ money.',
      'Because the rule withholds information specifically to *improve the jurors’ own truth-tracking accuracy* (preventing cognitive bias from distorting their verdict), even though jurors were not asked to consent.',
      'Because jurors have an innate legal right to believe whatever they want without evidence.',
      'Because legal verdicts are entirely non-epistemic emotional expressions.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Coined by Goldman in 1991, *epistemic paternalism* occurs when a communication controller interferes with an inquirer’s freedom to collect all evidence *specifically for the target’s own epistemic good* (acquiring true beliefs and avoiding errors, because humans predictably misuse prejudicial prior-bad-act evidence).',
    teachingTakeaway:
      'Paternalism becomes *epistemic* when the aim of controlling someone’s information diet is protecting *their own accuracy and rationality*.',
    distractorAnalysis: {
      0: {
        trapName: 'Economic Distractor',
        whyTempting: 'Trials cost money.',
        refutation: 'Evidence exclusion often *lengthens* appeals and debates; its rationale is accurate fact-finding.',
      },
      2: {
        trapName: 'Doxastic License Error',
        whyTempting: 'Jury nullification exists.',
        refutation: 'Jurors are explicitly bound by truth-seeking norms to weigh admitted evidence fairly.',
      },
      3: {
        trapName: 'Expressivist Caricature',
        whyTempting: 'Juries weigh moral culpability too.',
        refutation: 'Determining guilt ("did X commit act Y?") is centrally an epistemic fact-finding enterprise.',
      },
    },
  },
  {
    id: 'epi-q170',
    number: 170,
    tier: 'Intermediate',
    subfield: 'Classical & Pramana Epistemology',
    topic: 'Nyāya’s Tarka (Counterfactual Reductio)',
    sourceAnchor: 'Udayana, Nyāyakusumāñjali; Gaṅgeśa, Tattvacintāmaṇi (Tarkaprakaraṇa)',
    stem: 'In Nyāya epistemology, when a skeptic doubts whether smoke is *always* accompanied by fire (vyāpti), why does Nyāya deploy *tarka* (suppositional counterfactual reasoning) yet insist tarka is NOT an independent pramāṇa?',
    options: [
      'Because tarka works purely by poetic metaphor without logical structure.',
      'Because tarka only confirms Vedic rituals and fails in everyday science.',
      'Because tarka relies purely on supernatural yogic intuition outside ordinary human reasoning.',
      'Because tarka does not generate independent positive knowledge of reality; instead it supposes the skeptic’s rival claim ("smoke without fire") hypothetically to expose an absurdity (violating causation), dissolving doubt so perception and inference can establish vyāpti.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In Nyāya, *tarka* is a crucial *pramāṇa-sahakārin* (auxiliary aid to knowledge-sources): assuming ~p leads to an unacceptable consequence (aniṣṭa-prasaṅga), which blocks skeptical hesitation without itself constituting an autonomous pramāṇa.',
    teachingTakeaway:
      'Nyāya tarka functions like philosophical reductio: it clears skeptical roadblocks so perception and inference can do positive epistemic work.',
    distractorAnalysis: {
      0: {
        trapName: 'Rhetorical Misreading',
        whyTempting: 'Tarka literally means reasoning/debate.',
        refutation: 'Tarka has a strict counterfactual reductio structure (if A then B; but ~B; hence ~A).',
      },
      1: {
        trapName: 'Mīmāṃsā Swap',
        whyTempting: 'Ritual reasoning dominates Mīmāṃsā.',
        refutation: 'Nyāya deploys tarka in everyday empirical cases like fire-smoke concomitance.',
      },
      2: {
        trapName: 'Alaukika Conflation',
        whyTempting: 'Yogaja pratyakṣa is another non-standard category in Nyāya.',
        refutation: 'Tarka is ordinary analytical reasoning available to any rational debater, not yogic perception.',
      },
    },
  },
  {
    id: 'epi-q171',
    number: 171,
    tier: 'Intermediate',
    subfield: 'Classical & Pramana Epistemology',
    topic: 'Advaita Svaprakāśatva vs. Nyāya Paraprakāśatva',
    sourceAnchor: 'Citsukha, Tattvapradīpikā; Dharmarāja Adhvarīndra, Vedāntaparibhāṣā ch. 1',
    stem: 'How does Advaita Vedānta’s doctrine of *svaprakāśatva* (self-luminosity of consciousness) oppose Nyāya’s *paraprakāśatva* (other-illumination)?',
    options: [
      'Advaita agrees with Nyāya that awareness is unconscious until illuminated by a second mental act.',
      'Advaita holds that consciousness is self-manifesting (never needing a second awareness to become manifest, even though it isn’t an object of itself), whereas Nyāya holds every awareness C1 requires a distinct second-order perception C2 (anuvyavasāya) to be known.',
      'Advaita claims only physical lamps illuminate darkness, whereas minds are completely blind.',
      'Nyāya insists consciousness is self-luminous, whereas Advaita treats consciousness as an unperceived property of atoms.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Citsukha gives Advaita’s canonical definition of *svaprakāśatva*: being immediately manifest in use (*aparokṣa-vyavahāra-yogyatva*) without being an object (*avedyatve sati*). Unlike Nyāya—where cognition C1 is revealed only by a subsequent inner perception C2 (*paraprakāśa*)—Advaita denies consciousness can ever become a passive inert object.',
    teachingTakeaway:
      'Advaita refuses to objectify consciousness: awareness shines by its own light without turning into a target of a second inner eye.',
    distractorAnalysis: {
      0: {
        trapName: 'Paraprakāśa Capitulation',
        whyTempting: 'That describes Nyāya’s exact position.',
        refutation: 'Advaita explicitly rejects Nyāya’s second-order *anuvyavasāya* model.',
      },
      2: {
        trapName: 'Literal Lamp Trap',
        whyTempting: '"Prakāśa" means light.',
        refutation: 'Both schools use illumination metaphorically for epistemic manifestation.',
      },
      3: {
        trapName: 'Inverted Schools',
        whyTempting: 'Both Nyāya and Advaita are classical Sanskrit schools.',
        refutation: 'This swaps their exact hallmark positions completely backwards.',
      },
    },
  },
  {
    id: 'epi-q172',
    number: 172,
    tier: 'Intermediate',
    subfield: 'Classical & Pramana Epistemology',
    topic: 'Aristotle’s Posterior Analytics: Epistēmē and Nous',
    sourceAnchor: 'Aristotle, Posterior Analytics I.2, II.19 (71b9–72b25, 99b15–100b17)',
    stem: 'In Aristotle’s Posterior Analytics, scientific understanding (epistēmē) is demonstrative deduction from primary, necessary, explanatory first principles (archai). How does Aristotle explain our grasp of those *undemonstrated* first principles without triggering circularity or infinite regress?',
    options: [
      'By declaring all first principles arbitrary linguistic conventions.',
      'By appealing to Platonic innate recollection from a pre-natal realm of separated Forms.',
      'Through *epagōgē* (induction from repeated perception and memory) culminating in *nous* (intellectual intuition/comprehension) grasping the universal essence directly.',
      'Through Bayesian probabilistic updating on randomized controlled trials.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Posterior Analytics II.19, Aristotle rejects both Platonist pre-natal innateness and infinite regresses of proof: sensory perception gives rise to memory, repeated memories coalesce into experience (*empeiria*), and from experience *epagōgē* stabilizes the universal in the soul so *nous* apprehends the explanatory first principles (*archai*) directly.',
    teachingTakeaway:
      'Aristotle’s *nous* is neither anti-empirical rationalism nor blind empiricism: it is intellectual grasp of universals *cultivated out of* repeated perception.',
    distractorAnalysis: {
      0: {
        trapName: 'Positivist Projection',
        whyTempting: 'Undemonstrated axioms sound stipulative.',
        refutation: 'Aristotle insists first principles must be *more knowable by nature* and true explanatory causes, never arbitrary stipulations.',
      },
      1: {
        trapName: 'Platonic Confusion',
        whyTempting: 'Both Plato and Aristotle use *nous*.',
        refutation: 'Aristotle explicitly criticizes innate hidden knowledge at 99b26–30, insisting our capacity starts perceptually.',
      },
      3: {
        trapName: 'Anachronistic Formalism',
        whyTempting: 'Epagōgē translates as "induction."',
        refutation: 'Aristotelian *epagōgē* seeks necessary essence-grasp via *nous*, not subjective probability assignments.',
      },
    },
  },
  {
    id: 'epi-q173',
    number: 173,
    tier: 'Intermediate',
    subfield: 'Classical & Pramana Epistemology',
    topic: 'Locke on Degrees of Knowledge vs. Judgment/Probability',
    sourceAnchor: 'John Locke, An Essay Concerning Human Understanding, Book IV, chs. 2, 14–15 (1689)',
    stem: 'Why does John Locke strictly restrict "knowledge" (intuitive, demonstrative, and sensitive) to the perception of agreement or disagreement among ideas, placing almost all natural science and testimony under "judgment" and "probability"?',
    options: [
      'Because Locke defines knowledge strictly as certainty—where the mind perceives necessary or actual present-sensory connection—whereas general causal laws, unperceived past events, and testimony outstrip direct certainty and admit degrees of probability.',
      'Because Locke is a radical Pyrrhonian skeptic who denies humans know anything at all.',
      'Because Locke agrees with Leibniz that all human knowledge consists of innate ideas.',
      'Because Locke holds that probability requires formal Kolmogorov axioms.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Book IV of the Essay, Locke keeps a very demanding classical threshold for *knowledge* (intuition of identity, demonstration by intermediate proofs, and "sensitive knowledge" of *presently* acting external bodies). Beyond that narrow circle—in chemistry, history, and testimony—we navigate responsibly by *judgment* weighed by *probability* (prefiguring modern fallibilism!).',
    teachingTakeaway:
      'Locke kept the word "knowledge" demanding while building a sophisticated fallibilist epistemology of probable *judgment* for science and daily life.',
    distractorAnalysis: {
      1: {
        trapName: 'Skepticism Confusion',
        whyTempting: 'Narrowing knowledge looks skeptical.',
        refutation: 'Locke insists intuitive, demonstrative, and sensitive knowledge are real—and probable judgment thoroughly suffices for human practice.',
      },
      2: {
        trapName: 'Book I Contradiction',
        whyTempting: 'Locke invokes natural faculties.',
        refutation: 'Book I of the Essay is the most famous refutation of innate ideas in Western philosophy.',
      },
      3: {
        trapName: 'Anachronism',
        whyTempting: '17th-century probability was emerging (Pascal/Fermat).',
        refutation: 'Locke discusses qualitative degrees of assurance (testimony, analogy, constant experience), long before Kolmogorov (1933).',
      },
    },
  },
  {
    id: 'epi-q174',
    number: 174,
    tier: 'Intermediate',
    subfield: 'Justification & Epistemic Architecture',
    topic: 'Lehrer’s Truetemp Case',
    sourceAnchor: 'Keith Lehrer, Theory of Knowledge (1990)',
    stem: 'In Keith Lehrer’s "Mr. Truetemp" thought experiment, surgeons secretly implant a micro-thermometer in Truetemp’s brain that infallibly causes him to spontaneously form exact true beliefs about ambient temperature (e.g., "It is 68.4°F right now"), without Truetemp knowing he has the implant or checking any thermometer. Why does Lehrer argue Truetemp does NOT know the temperature?',
    options: [
      'Because the brain chip fails to correlate reliably with room temperature.',
      'Because temperature facts are subjective sensations rather than objective propositions.',
      'Because internalists forbid all brain-based causal mechanisms.',
      'Because Truetemp has no subjective reason, coherent background acceptance, or self-trust explaining why he should accept these sudden unexplained temperature hunches—exposing pure externalist reliabilism as missing epistemic integration.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Like BonJour’s Norman the clairvoyant, Truetemp satisfies bare reliabilism (his implanted process is 100% reliable!). Yet from Truetemp’s own perspective, popping up with "68.4°F" beliefs for no apparent reason is epistemically irresponsible/alienated—arguing against crude reliabilism in favor of Lehrer’s coherence or virtue-agency integration.',
    teachingTakeaway:
      'Truetemp shows that external causal reliability feels insufficient for knowledge when a belief drops into an agent’s mind disconnected from her other reasons.',
    distractorAnalysis: {
      0: {
        trapName: 'Stipulation Rejection',
        whyTempting: 'Implants could glitch.',
        refutation: 'Lehrer explicitly stipulates the chip works with 100% accuracy.',
      },
      1: {
        trapName: 'Subjectivist Confusion',
        whyTempting: '"Feels warm" is subjective.',
        refutation: 'Ambient Fahrenheit temperature is an objective physical fact.',
      },
      2: {
        trapName: 'Neuro-Dualism Misreading',
        whyTempting: 'Internalists distinguish mind from brain.',
        refutation: 'Normal vision uses neural mechanisms too; the problem is Truetemp’s total *cognitive alienation* from any reason to trust the sudden hunches.',
      },
    },
  },
  {
    id: 'epi-q175',
    number: 175,
    tier: 'Intermediate',
    subfield: 'Justification & Epistemic Architecture',
    topic: 'BonJour’s Norman vs. Samantha (Clairvoyance Cases)',
    sourceAnchor: 'Laurence BonJour, "Externalist Theories of Empirical Knowledge," Midwest Studies in Philosophy (1980)',
    stem: 'Why does Laurence BonJour introduce *multiple* variations of his clairvoyant cases (Samantha who ignores counter-evidence, Casper who ignores doubts, and Norman who has zero evidence for or against clairvoyance)?',
    options: [
      'To defeat progressively stronger patches of reliabilism: Samantha/Casper show reliabilism needs a no-defeaters clause, while Norman shows that *even with zero defeaters*, possessing an unexplained reliable faculty yields irrationality from the agent’s own lights.',
      'To prove empirically that ESP and clairvoyance are statistically genuine.',
      'To show that internalism cannot handle perceptual knowledge of chairs.',
      'To argue that defeaters apply only when a subject forgets her own name.',
    ],
    correctIndex: 0,
    correctExplanation:
      'BonJour’s escalating series carefully removes every escape hatch for simple reliabilism: in Samantha/Casper, the subject ignores contrary evidence; reliabilists patch this with a "no-undermining-defeaters" rule. So BonJour crafts *Norman*, who has ZERO evidence against clairvoyance (nor for it!) and suddenly believes "The President is in New York." Having no reason whatsoever to trust the sudden conviction makes Norman epistemically irrational.',
    teachingTakeaway:
      'BonJour’s Norman strips away defeaters to isolate the bare clash: external reliability without any subjective clue.',
    distractorAnalysis: {
      1: {
        trapName: 'Literal ESP Distractor',
        whyTempting: 'Clairvoyance is the vehicle.',
        refutation: 'BonJour explicitly uses clairvoyance purely as a logical thought experiment.',
      },
      2: {
        trapName: 'Target Inversion',
        whyTempting: 'Both internalism and externalism fight over perception.',
        refutation: 'BonJour’s clairvoyant cases attack *externalist reliabilism*, not internalism.',
      },
      3: {
        trapName: 'Arbitrary Restriction',
        whyTempting: 'Casper’s doubts involve cognitive malfunction.',
        refutation: 'Defeaters generalize to any counter-evidence against one’s belief or source.',
      },
    },
  },
  {
    id: 'epi-q176',
    number: 176,
    tier: 'Intermediate',
    subfield: 'Justification & Epistemic Architecture',
    topic: 'Defeater-Defeaters and Self-Defeat',
    sourceAnchor: 'John Pollock, Contemporary Theories of Knowledge (1986); Alvin Plantinga, Warrant and Proper Function (1993)',
    stem: 'You see a red book, then a lab assistant says "The room has red lights" (undercutting your belief), and moments later the chief engineer arrives with a meter showing "The red lights have been disconnected for hours; only white LEDs are on." What is the engineer’s report epistemically?',
    options: [
      'A rebutting defeater that proves the book is actually green.',
      'A defeater-defeater (specifically an undercutting defeater-defeater) that neutralizes the assistant’s undercutting defeater and restores justification for believing the book is red.',
      'A self-defeating proposition that undermines both the engineer and your own eyes.',
      'A skeptical hinge proposition immune to all empirical testing.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Pollock’s defeater calculus, defeaters are themselves defeasible! The assistant’s claim defeated your initial perceptual justification ("red lights spoil color appearance"); the engineer’s meter measurement defeats *that* defeater ("the red lights aren’t even on!"), removing the block so your original perceptual evidence regains full justifying force.',
    teachingTakeaway:
      'Justification is dynamically non-monotonic: a defeater-defeater cancels an earlier defeater and restores original warrant.',
    distractorAnalysis: {
      0: {
        trapName: 'Polarity Mistake',
        whyTempting: 'Meters sound authoritative.',
        refutation: 'Showing the red lights are *off* removes doubt about normal vision—it supports, rather than rebuts, the book’s redness.',
      },
      2: {
        trapName: 'Self-Defeat Confusion',
        whyTempting: 'Defeaters can cascade.',
        refutation: 'A self-defeating claim undermines its *own* evidence (e.g., "Nothing I believe on memory is reliable"); here the engineer cleanly vindicates eyesight.',
      },
      3: {
        trapName: 'Wittgensteinian Import',
        whyTempting: 'Testing lights sounds foundational.',
        refutation: 'Checking whether spotlights are plugged in is ordinary empirical evidence, not a Wittgensteinian arational hinge.',
      },
    },
  },
  {
    id: 'epi-q177',
    number: 177,
    tier: 'Intermediate',
    subfield: 'Justification & Epistemic Architecture',
    topic: 'Doxastic/Epistemic Conservatism vs. Phenomenal Conservatism',
    sourceAnchor: 'Gilbert Harman, Change in View (1986); Kevin McCain (2008) vs. Michael Huemer (2001)',
    stem: 'How does *Epistemic (Doxastic) Conservatism* differ from *Phenomenal Conservatism* regarding where prima facie justification originates?',
    options: [
      'Epistemic Conservatism rejects all belief revision even when strong counter-evidence arrives.',
      'Phenomenal Conservatism holds that merely holding a belief creates epistemic inertia without any experiential appearance.',
      'Epistemic Conservatism holds that *merely already holding a belief* gives it default prima facie justification (status-quo inertia absent counter-reasons), whereas Phenomenal Conservatism requires an active *seeming/appearance* that p.',
      'Both views require deductive Cartesian proof before trusting any memory.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Harman’s Doxastic/Epistemic Conservatism grants rational weight simply to *currently believing* p (requiring a positive reason to *abandon* existing beliefs—explanatory economy). Critics complain this lets irrational biases bootstrap themselves purely by existing! Huemer’s Phenomenal Conservatism shifts the ground from *belief* (a doxastic commitment) to *seeming* (a pre-doxastic appearance state).',
    teachingTakeaway:
      'Doxastic conservatism gives inertia to existing *beliefs*; phenomenal conservatism gives prima facie force to experiential/intellectual *seemings*.',
    distractorAnalysis: {
      0: {
        trapName: 'Stubborn Dogmatism Caricature',
        whyTempting: '"Conservatism" sounds rigid.',
        refutation: 'Harman explicitly gives *prima facie* presumption that is easily overridden by counter-evidence or incoherence.',
      },
      1: {
        trapName: 'Exact View Inversion',
        whyTempting: 'Both have "Conservatism" in the name.',
        refutation: 'This swaps the two positions: *doxastic* conservatism privileges already-held beliefs, while *phenomenal* conservatism privileges *seemings*.',
      },
      3: {
        trapName: 'Cartesian Drift',
        whyTempting: 'Foundationalists seek basics.',
        refutation: 'Both conservatisms are fallibilist anti-Cartesian proposals.',
      },
    },
  },
  {
    id: 'epi-q178',
    number: 178,
    tier: 'Intermediate',
    subfield: 'Gettier, Luck & Modal Epistemology',
    topic: 'Nozick’s Method-Relativity (Grandmother Case)',
    sourceAnchor: 'Robert Nozick, Philosophical Explanations, pp. 179–185 (1981)',
    stem: 'In Robert Nozick’s "Grandmother" example, a grandmother sees her healthy grandson visit her and knows "My grandson is well." Yet if he were critically sick or dead, her anxious family would lie to her and tell her he is fine to spare her grief—so she would *still* believe he is well! Why does Nozick add "via method M" to Sensitivity to save her knowledge?',
    options: [
      'Because Nozick denies that grandmothers can possess perceptual knowledge.',
      'Because family testimony always overrides direct perception.',
      'Because Nozick drops Sensitivity entirely whenever emotional stakes are high.',
      'Because in the actual world she knows *by seeing him directly* (Method M1), and if he weren’t well and she still used *direct visual inspection* (M1), she wouldn’t falsely believe he is well—whereas the family’s cover-up would involve switching to a different method, testimony (M2).',
    ],
    correctIndex: 3,
    correctExplanation:
      'Bare Sensitivity ("if ~p were true, S wouldn’t believe p") wrongly denies the grandmother knowledge, because in the closest ~p-world the family switches methods and deceives her verbally! Nozick fixes his 3rd condition (Sensitivity) and 4th condition (Adherence) by relativizing to the *actual belief-forming method M*: if ~p were true *and S used method M*, S wouldn’t believe p.',
    teachingTakeaway:
      'Method-relativity protects Sensitivity from cases where a *different* deceptive backup mechanism would trigger if things went wrong.',
    distractorAnalysis: {
      0: {
        trapName: 'Ageist Caricature',
        whyTempting: 'The example features an elderly grandmother.',
        refutation: 'Nozick’s whole goal is to *defend* that the grandmother clearly knows her grandson is well.',
      },
      1: {
        trapName: 'Testimony Dominance Error',
        whyTempting: 'The family would deceive her via testimony.',
        refutation: 'In the actual world, she looks directly at her healthy grandson—testimony plays no role here.',
      },
      2: {
        trapName: 'Pragmatic Encroachment Swap',
        whyTempting: 'Family grief is high stakes.',
        refutation: 'Nozick’s tracking theory is purely modal, not pragmatic-encroachment stakes.',
      },
    },
  },
  {
    id: 'epi-q179',
    number: 179,
    tier: 'Intermediate',
    subfield: 'Gettier, Luck & Modal Epistemology',
    topic: 'Sensitivity’s Failure on Conjunctions and Negated Errors',
    sourceAnchor: 'Saul Kripke, "Nozick on Knowledge" (2011); Jonathan Vogel (1987)',
    stem: 'Suppose you see a car crash and know "A red car hit the pole." Yet consider the mundane truth "I am not falsely believing that a red car hit the pole" (or "It’s not the case that a fake visual illusion tricked me into believing a red car hit the pole"). Why does Nozickian Sensitivity fail systematically on claims of the form "~(I falsely believe p)"?',
    options: [
      'Because nobody can think about their own beliefs grammatically.',
      'Because in the closest possible world where ~(I falsely believe p) is *false*—i.e., where I *do* falsely believe p—I still believe p, and therefore by ordinary self-attribution I would STILL falsely believe I’m not falsely believing p!',
      'Because conjunctions are always less reliable than disjunctions.',
      'Because Safety fails identically on every negated-error proposition too.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Jonathan Vogel and Saul Kripke exposed a structural quirk of Sensitivity: you can never sensitively know "I am not mistaken in believing p" (or "It’s not a BIV trick")! Why? Because the closest world where "I am not falsely believing p" is *false* IS a world where I *falsely believe p*—and whenever you believe p, you take p to be true (not a false belief)! Thus Sensitivity systematically blocks second-order anti-error knowledge.',
    teachingTakeaway:
      'Sensitivity breaks on "I’m not mistaken about p" because the nearest world where you *are* mistaken is one where you still trust your belief.',
    distractorAnalysis: {
      0: {
        trapName: 'Linguistic Limitation Error',
        whyTempting: 'Self-reference can breed semantic paradoxes.',
        refutation: '"I am not falsely believing p" is grammatically ordinary and non-paradoxical.',
      },
      2: {
        trapName: 'Probability Mislink',
        whyTempting: 'P(A & B) <= P(A).',
        refutation: 'The failure here isn’t statistical dilution; it’s a counterfactual trap specific to negating false belief.',
      },
      3: {
        trapName: 'Safety False Equivalence',
        whyTempting: 'Both are modal counterfactuals.',
        refutation: 'Safety *passes* "~(I falsely believe p)" cleanly whenever p itself is safe—because false-belief worlds aren’t close!',
      },
    },
  },
  {
    id: 'epi-q180',
    number: 180,
    tier: 'Intermediate',
    subfield: 'Gettier, Luck & Modal Epistemology',
    topic: 'Modal Closeness vs. Statistical Probability in Safety',
    sourceAnchor: 'Duncan Pritchard, Epistemic Luck (2005); Ernest Sosa (1999)',
    stem: 'Why does modal Safety ("you wouldn’t easily be wrong in close possible worlds") NOT simply mean "your belief has a very high statistical probability of being true"?',
    options: [
      'Because in a fair 10-million-ticket lottery, your belief "My ticket will lose" has 99.99999% objective probability yet is *unsafe* (a winning world is modally very close—only a few balls bouncing slightly differently!), whereas a safely known perceptual belief doesn’t merely rely on long odds.',
      'Because modal closeness ignores physical laws entirely and measures syntactic length.',
      'Because high statistical probability entails 100% Cartesian infallibility.',
      'Because Safety forbids knowing anything whose statistical probability exceeds 0.5.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Lottery propositions dramatically separate statistical probability from modal *closeness*! Even with odds of 1 in 10,000,000, the possible world in which the lottery machine tumbles slightly differently and prints your ticket’s number requires almost zero departure from actual history—it is modally *close*. That’s why Safety explains why bare statistical lottery beliefs aren’t knowledge despite near-1.0 probability.',
    teachingTakeaway:
      'Modal closeness ≠ high probability: a 1-in-a-million lottery win lies right next door modally, making lottery beliefs unsafe.',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Nomic Misreading',
        whyTempting: 'Lewisian similarity weighs laws vs facts.',
        refutation: 'Safety closeness heavily *respects* actual physical laws and initial-condition similarity.',
      },
      2: {
        trapName: 'Probability-Certainty Conflation',
        whyTempting: '0.9999999 looks near 1.',
        refutation: 'Less than 1 is explicitly fallible, never Cartesian certainty.',
      },
      3: {
        trapName: 'Polarity Absurdity',
        whyTempting: 'Contrast with lotteries feels strange.',
        refutation: 'Safe perceptual/testimonial beliefs routinely have both high reliability *and* modal safety.',
      },
    },
  },
  {
    id: 'epi-q181',
    number: 181,
    tier: 'Intermediate',
    subfield: 'Skepticism, Closure & Contextualism',
    topic: 'The Semantic Blindness Objection to Contextualism',
    sourceAnchor: 'Stephen Schiffer, "Contextualist Solutions to Scepticism" (1996); John Hawthorne (2004)',
    stem: 'What is the "Semantic Blindness" objection pressed by critics (such as Stephen Schiffer and John Hawthorne) against Epistemic Contextualism?',
    options: [
      'Contextualists fail to distinguish green from grue in color vocabulary.',
      'Contextualists claim that blind people cannot understand perceptual verbs.',
      'Ordinary speakers easily recognize indexical/gradable shifts in words like "tall" or "flat" (switching effortlessly between contexts), yet speakers *resist* admitting that "knows" changes meaning—feeling genuinely contradicted when a skeptic says "You never knew you had hands at all!"',
      'Contextualists argue that no two speakers ever mean the same thing by any English noun.',
    ],
    correctIndex: 2,
    correctExplanation:
      'When someone says "That basketball player is tall" (for humans) and a coach replies "Actually, he’s not tall" (for NBA centers), speakers immediately see no genuine contradiction and recognize context-shift. Yet when a skeptic says "Nobody knows they aren’t a BIV, so you didn’t know you had hands," ordinary speakers feel a real clash and rarely say "Oh, you just mean *knows-high* while I meant *knows-low*!" Contextualists (DeRose, Cohen) counter that subtle context-sensitivity is often non-transparent to folk reflection.',
    teachingTakeaway:
      'Semantic blindness asks: if "knows" shifts like "tall" or "flat," why don’t speakers notice the shift and instead feel real contradiction with skeptics?',
    distractorAnalysis: {
      0: {
        trapName: 'Grue Pun',
        whyTempting: 'Goodman’s grue involves semantics.',
        refutation: 'Goodman’s New Riddle concerns inductive projection, not conversational standards for "knows."',
      },
      1: {
        trapName: 'Literal Blindness Trap',
        whyTempting: '"Blindness" appears literally.',
        refutation: '"Semantic blindness" means native speakers’ lack of conscious awareness of their own word’s semantic indexicality.',
      },
      3: {
        trapName: 'Idiolect Skepticism',
        whyTempting: 'Contextual variation sounds chaotic.',
        refutation: 'Contextualists assume uniform, rule-governed English semantics parameterized by conversational standards.',
      },
    },
  },
  {
    id: 'epi-q182',
    number: 182,
    tier: 'Intermediate',
    subfield: 'Skepticism, Closure & Contextualism',
    topic: 'Jonathan Schaffer’s Contrastivism',
    sourceAnchor: 'Jonathan Schaffer, "From Contextualism to Contrastivism," Philosophical Studies (2004)',
    stem: 'Instead of treating knowledge as a binary two-place relation K(S, p) whose standards shift silently with conversational context, how does Jonathan Schaffer’s *Epistemic Contrastivism* analyze knowledge?',
    options: [
      'As a one-place monadic mood of certainty inside the believer.',
      'As an untranslatable pragmatic gesture rather than a truth-evaluable relation.',
      'As a four-place monetary betting ratio.',
      'As an irreducibly *ternary contrastive relation* K(S, p, Q)—"S knows that p *rather than* contrast class Q"—so you can genuinely know it’s a zebra *rather than a tiger* without knowing it’s a zebra *rather than a painted mule*.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Schaffer replaces the hidden standard parameter of Contextualism with an explicit argument slot: knowledge is ternary, K(S, p, Q). Just as "S prefers coffee *to tea*" doesn’t contradict "S doesn’t prefer coffee *to espresso*," knowing (zebra vs. giraffe) doesn’t contradict failing to know (zebra vs. painted mule)—cleanly explaining Dretske’s zebra puzzle and skeptical shifts without violating contrastive closure.',
    teachingTakeaway:
      'Contrastivism turns "S knows p" into "S knows p rather than Q," dissolving apparent contradictions by exposing shifting *contrast classes*.',
    distractorAnalysis: {
      0: {
        trapName: 'Monadic Reduction',
        whyTempting: 'Confidence feels monadic.',
        refutation: 'Knowledge inherently relates a subject S to at least a proposition p (and for Schaffer, also contrast set Q).',
      },
      1: {
        trapName: 'Non-Cognitivism Error',
        whyTempting: 'Strawson once compared "know" to performative guarantees.',
        refutation: 'Schaffer offers strict truth-conditional formal semantics for K(S, p, Q).',
      },
      2: {
        trapName: 'Bayesian Swap',
        whyTempting: 'Betting ratios depend on odds.',
        refutation: 'Contrastivism is a qualitative propositional-alternatives semantics, not Dutch-book odds.',
      },
    },
  },
  {
    id: 'epi-q183',
    number: 183,
    tier: 'Intermediate',
    subfield: 'Skepticism, Closure & Contextualism',
    topic: 'MacFarlane’s Assessment Relativism about Knowledge',
    sourceAnchor: 'John MacFarlane, "The Assessment Sensitivity of Knowledge Attributions," Oxford Studies in Epistemology (2005)',
    stem: 'How does John MacFarlane’s *Assessment Relativism* about "knows" differ from standard Epistemic Contextualism when evaluating a past utterance "Hannah knew the bank was open" from a later high-stakes perspective?',
    options: [
      'Contextualism evaluates truth using the *assessor’s* present standards, whereas Relativism freezes truth at the *utterer’s* historical standards.',
      'Contextualism fixes truth-conditions by the *context of utterance* (so the past low-stakes claim stays true forever), whereas Assessment Relativism makes the truth of the same knowledge claim depend on the *context of assessment*—explaining why we now call her earlier low-stakes claim false/retractable.',
      'Assessment Relativism claims all contradictory sentences are simultaneously true in every context.',
      'Assessment Relativism agrees completely with non-pragmatic Invariantism.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Contextualism (DeRose/Cohen), if Hannah in a low-stakes Friday context says "I know the bank is open Saturday," that sentence expresses a truth about Friday’s low threshold—even if on Saturday morning high stakes make us deny she knows! Yet intuitively we say "She thought she knew, *but she was wrong*." MacFarlane’s Assessment Relativism handles this retraction intuition by indexing truth-value not to utterance context, but to the *assessor’s* current epistemic standard.',
    teachingTakeaway:
      'Contextualism indexes truth to *who spoke and when*; Assessment Relativism indexes truth to *who is judging and when*, capturing why we retract earlier knowledge claims.',
    distractorAnalysis: {
      0: {
        trapName: 'Exact Inversion',
        whyTempting: 'Both distinguish utterance vs assessment.',
        refutation: 'This flips the two theories exactly backwards.',
      },
      2: {
        trapName: 'Dialetheism Caricature',
        whyTempting: '"Relativism" invites caricature.',
        refutation: 'Relative to any *single* context of assessment, truth-values obey strict classical consistency.',
      },
      3: {
        trapName: 'Invariantist Collapse',
        whyTempting: 'MacFarlane preserves stable proposition content across contexts.',
        refutation: 'Wait—MacFarlane preserves an *invariant proposition* whose *truth-value* varies with context of assessment, rejecting standard truth-invariantism.',
      },
    },
  },
  {
    id: 'epi-q184',
    number: 184,
    tier: 'Intermediate',
    subfield: 'Virtue & Knowledge-First Epistemology',
    topic: 'Sosa’s Judgment vs. Animal Belief (Telic Virtue)',
    sourceAnchor: 'Ernest Sosa, Judgment and Agency (2015)',
    stem: 'In Judgment and Agency, why does Ernest Sosa distinguish mere "functional/animal belief" from deliberate "judgment" (affirming to get it right aptly)?',
    options: [
      'Because automatic perceptual registration lacks reflective agential endorsement, whereas *judgment* is an intentional, second-order epistemic performance aimed specifically at affirming truth *aptly*—lifting animal knowledge to full human *reflective knowledge*.',
      'Because animal beliefs are always false illusions caused by emotion.',
      'Because judgment is an unconscious reflex while animal belief requires formal university training.',
      'Because Sosa restricts judgment exclusively to aesthetic taste rather than empirical truth.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In his telic virtue epistemology, Sosa treats animal knowledge (apt functional belief) as genuine first-order performance, like an athlete’s automatic catch. Yet full human rationality adds *judgment*: an intentional act of affirming that p in the endeavor to affirm *aptly* (judging whether conditions and competence warrant assent). That second-order competence explains reflective and "knowledge full well."',
    teachingTakeaway:
      'Sosa’s later telic framework elevates agency: passive perception gives animal knowledge, while responsible *judgment* yields reflective knowledge.',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Animal Error',
        whyTempting: 'Plato contrasted mere sensation with logos.',
        refutation: 'Sosa robustly defends animal perception as true, competent, genuine *animal knowledge*.',
      },
      2: {
        trapName: 'Flipped Definitions',
        whyTempting: 'Automatic vs reflective.',
        refutation: 'This reverses animal functional belief (automatic) and judgment (deliberate agential affirmation).',
      },
      3: {
        trapName: 'Kantian Critique Transfer',
        whyTempting: 'Kant’s Third Critique treats aesthetic judgment.',
        refutation: 'Sosa analyzes *alethic* epistemic judgment aimed at truth and aptness.',
      },
    },
  },
  {
    id: 'epi-q185',
    number: 185,
    tier: 'Intermediate',
    subfield: 'Virtue & Knowledge-First Epistemology',
    topic: 'Testimonial Justice as a Hybrid Moral-Epistemic Virtue',
    sourceAnchor: 'Miranda Fricker, Epistemic Injustice, ch. 4 (2007)',
    stem: 'How does Miranda Fricker characterize the corrective virtue of *testimonial justice* when an auditor feels spontaneous identity prejudice biasing her credibility judgment of a speaker?',
    options: [
      'Blindly believing every assertion made by any member of a marginalized group regardless of counter-evidence.',
      'Eliminating all intuitive social impressions via pure deductive syllogisms.',
      'A hybrid intellectual-ethical virtue of critical *reflexive awareness* where the hearer detects lingering identity prejudice in her own sensibility and *neutralizes* it by adjusting her credibility judgment upward to match the actual evidence.',
      'Delegating all credibility judgments permanently to automated algorithms.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Fricker models testimonial justice as a corrective perceptual-critical sensibility: because social stereotypes operate subconsciously even in egalitarian people, the virtuous hearer catches the mismatch ("Am I discounting her because of who she is?") and *compensates* to restore evidential neutrality—simultaneously achieving truth-tracking accuracy (epistemic) and respecting the speaker as a knower (ethical).',
    teachingTakeaway:
      'Testimonial justice doesn’t replace evidence with affirmative gullibility; it actively strips prejudicial distortion away to recover true evidential credibility.',
    distractorAnalysis: {
      0: {
        trapName: 'Credibility-Excess Overcorrection',
        whyTempting: 'Overcompensating feels safer.',
        refutation: 'Fricker explicitly warns against replacing deficit with blind credibility excess; the virtuous aim is accurate *evidence-matched* credibility.',
      },
      1: {
        trapName: 'Hyper-Intellectualist Myth',
        whyTempting: 'Intuitions carry bias.',
        refutation: 'Fricker stresses testimonial sensibility is trained perceptual/affective responsiveness, not pure formal deduction.',
      },
      3: {
        trapName: 'Algorithmic Abdication',
        whyTempting: 'Algorithms promise neutrality.',
        refutation: 'Algorithms encode training biases; Fricker’s account develops personal *virtue* inside human communicators.',
      },
    },
  },
  {
    id: 'epi-q186',
    number: 186,
    tier: 'Intermediate',
    subfield: 'Virtue & Knowledge-First Epistemology',
    topic: 'Lackey’s Norm of Assertion (RTB vs. KNA)',
    sourceAnchor: 'Jennifer Lackey, "Norms of Assertion," Noûs (2007)',
    stem: 'How does Jennifer Lackey’s "Reasonable-to-Believe Norm of Assertion" (RTBNA) challenge Timothy Williamson’s Knowledge Norm of Assertion (KNA) using *selfless* and *isolated-second-hand* cases?',
    options: [
      'Lackey claims speakers are permitted to assert outright lies whenever entertaining.',
      'Lackey defends an even stricter *Cartesian Certainty Norm* stronger than KNA.',
      'Lackey denies that assertion is governed by any epistemic norm whatsoever.',
      'Lackey argues that Stella (the creationist teacher) and doctors relying on a single misprinted-yet-normally-reputable journal properly *should* assert well-evidenced claims that are *reasonable to believe*, even when Gettiered/unbelieved so they lack *knowledge*.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In "Norms of Assertion," Lackey tests KNA against cases where a speaker is blamelessly Gettiered or fulfills an objective epistemic role despite personal doubt (e.g., an isolated racist juror who overrides her own irrational gut bias to report what overwhelming forensic evidence establishes, or an attentive physician relying on a normally impeccable peer-reviewed chart containing a rare typo). Intuitively, their assertions are epistemically *proper* (even if false/unknown!), favoring RTBNA ("assert p only if it is reasonable for you to believe p, and if for that reason, you assert p") over factive KNA.',
    teachingTakeaway:
      'Lackey attacks KNA’s factivity: when you have overwhelming justification yet lose a hidden Gettier coin-flip, your assertion feels *blamelessly warranted*, not norm-breaking.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Truth Caricature',
        whyTempting: 'Dropping factivity allows false assertions.',
        refutation: 'Lackey still requires *epistemic reasonableness* (high justification), strictly condemning lies and guesswork.',
      },
      1: {
        trapName: 'Certainty Inflation',
        whyTempting: 'Some rivals push higher standards.',
        refutation: 'RTBNA is explicitly *weaker* (non-factive) than KNA, not stricter.',
      },
      2: {
        trapName: 'Pure Gricean Relativism',
        whyTempting: 'Pragmatics offers non-epistemic rules.',
        refutation: 'Lackey wholeheartedly accepts a constitutive epistemic norm of assertion—she just disagrees with Williamson about *which* epistemic norm it is.',
      },
    },
  },
  {
    id: 'epi-q187',
    number: 187,
    tier: 'Intermediate',
    subfield: 'Formal & Bayesian Epistemology',
    topic: 'Measures of Incremental Confirmation (Fitelson)',
    sourceAnchor: 'Branden Fitelson, "The Plurality of Bayesian Measures of Confirmation and the Problem of Measure Sensitivity," Philosophy of Science (1999)',
    stem: 'Even when Bayesians agree on all prior and likelihood probabilities, why does Branden Fitelson warn of "measure sensitivity" in confirmation theory?',
    options: [
      'Because Bayes’s theorem violates arithmetic addition whenever posterior probabilities exceed 0.5.',
      'Because different standard mathematical measures of degree of confirmation—such as Difference d = P(H|E)-P(H), Ratio r = P(H|E)/P(H), and Likelihood-Ratio l—can rank which of two pieces of evidence confirms H *more strongly* in opposite orders!',
      'Because likelihood ratios invert the sign of P(H|E) - P(H) on every single hypothesis.',
      'Because Dutch Book arguments fail whenever three hypotheses are compared simultaneously.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Fitelson proved a subtle formal pitfall: while standard Bayesian confirmation measures (Difference, Log-Ratio, Log-Likelihood-Ratio, Kemeny-Oppenheim) agree qualitatively on *whether* E confirms H (P(H|E) > P(H)), they diverge on *comparative* judgments (whether E_1 confirms H more than E_2, or confirms H_1 more than H_2)—affecting classic puzzles like Ravens and irrelevant conjunctions.',
    teachingTakeaway:
      'Qualitative confirmation ("raises probability") is invariant across Bayesian measures, whereas comparative "how much more" depends sensitively on which measure you choose.',
    distractorAnalysis: {
      0: {
        trapName: 'Arithmetic Fallacy',
        whyTempting: 'Measures involve algebraic formulas.',
        refutation: 'Bayes’s theorem obeys standard probability arithmetic across all [0,1] values.',
      },
      2: {
        trapName: 'Qualitative Disagreement Error',
        whyTempting: 'Measures diverge on something important.',
        refutation: 'All standard measures *agree* on positive vs negative sign (P(H|E) > P(H) iff r > 1 iff l > 1).',
      },
      3: {
        trapName: 'Dutch Book Conflation',
        whyTempting: 'Multi-bet coherence is complex.',
        refutation: 'Dutch Books govern synchronic/diachronic probability coherence, not comparative confirmation measures.',
      },
    },
  },
  {
    id: 'epi-q188',
    number: 188,
    tier: 'Intermediate',
    subfield: 'Formal & Bayesian Epistemology',
    topic: 'Hempel’s Raven Paradox and Bayesian Resolution',
    sourceAnchor: 'Carl Hempel, "Studies in the Logic of Confirmation" (1945); I.J. Good (1960); Patrick Maher (1999)',
    stem: 'How does Bayesian confirmation theory resolve Carl Hempel’s Raven Paradox—where observing a white shoe (non-black non-raven) logically instantiates the contrapositive of "All ravens are black" ("All non-black things are non-ravens") and thus seems to confirm that all ravens are black?',
    options: [
      'Bayesians accept that seeing a non-black non-raven *can* minutely confirm "All ravens are black," yet show the confirmation is *vanishingly negligible* compared to checking a raven because there are vastly more non-black things than ravens in the universe (high P(~B) vs tiny P(R)).',
      'Bayesians reject the logical equivalence between "All R are B" and "All ~B are ~R."',
      'Bayesians prove that white shoes deductively falsify ornithological generalizations.',
      'Bayesians forbid updating priors on negative predicates like "non-black."',
    ],
    correctIndex: 0,
    correctExplanation:
      'Hempel’s paradox clashes two intuitions: Nicod’s Criterion (observing an F that is G confirms All Fs are Gs) + Equivalence Condition (logically equivalent claims are identically confirmed). Bayesians dissolve the paradox quantitatively: checking a random object and finding a white shoe raises P(All R are B) by an astronomically microscopic fraction (since ~99.99% of non-black things aren’t ravens anyway), whereas picking a random raven and finding it black narrows down a tiny risk-class dramatically!',
    teachingTakeaway:
      'Bayesianism validates both Hempel’s logic and common sense: indoor armchair shoe-inspection confirms "all ravens are black" by practically zero compared to fieldwork.',
    distractorAnalysis: {
      1: {
        trapName: 'Contraposition Denial',
        whyTempting: 'Stopping equivalence kills the paradox fast.',
        refutation: 'In classical logic, ∀x(Rx → Bx) and ∀x(~Bx → ~Rx) are strictly equivalent; Bayesians keep equivalence intact.',
      },
      2: {
        trapName: 'Falsification Error',
        whyTempting: 'A white *raven* falsifies it.',
        refutation: 'A white *shoe* is completely consistent with "all ravens are black."',
      },
      3: {
        trapName: 'Predicate-Ban Trap',
        whyTempting: 'Goodman worried about bizarre predicates like grue.',
        refutation: 'Standard Bayesianism handles negations seamlessly via Kolmogorov complementation P(~B) = 1 - P(B).',
      },
    },
  },
  {
    id: 'epi-q189',
    number: 189,
    tier: 'Intermediate',
    subfield: 'Formal & Bayesian Epistemology',
    topic: 'Calibration vs. Accuracy (Sharpness)',
    sourceAnchor: 'Richard Pettigrew, Accuracy and the Laws of Credence (2016); Philip Dawid (1982)',
    stem: 'Why does Accuracy-First epistemology reject treating *empirical calibration* alone ("among days I say 30% chance of rain, it actually rains ~30% of the time") as a sufficient norm for rational credences?',
    options: [
      'Because calibrated forecasters always assign negative probabilities.',
      'Because strictly proper scoring rules cannot measure long-run frequencies.',
      'Because a blind forecaster who ignores every weather satellite and trivially predicts the annual base-rate (say 30%) every single day is *perfectly calibrated*, yet drastically less *accurate* (worse Brier score) than a sharp forecaster tracking daily barometers.',
      'Because calibration violates Bayes’s theorem whenever two days are independent.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Calibration is a useful check against overconfidence, but pure calibration rewards uninformative base-rate hedging ("climatology"): saying "30% chance of rain" every day in a city that rains 30% of days yields flawless 100% calibration while being useless! Accuracy (Brier score) rewards *sharpness/discrimination*—pushing credences close to 1 on rainy days and close to 0 on dry days.',
    teachingTakeaway:
      'Calibration alone is cheap (just guess the annual average every day); genuine epistemic excellence combines calibration with *sharpness/accuracy*.',
    distractorAnalysis: {
      0: {
        trapName: 'Axiom Strawman',
        whyTempting: 'Critics attack weird scoring rules.',
        refutation: 'Calibration operates entirely on standard [0,1] probabilities.',
      },
      1: {
        trapName: 'Scoring Scope Error',
        whyTempting: 'Brier scores measure individual events.',
        refutation: 'Brier scores decompose mathematically into a Calibration term + Refinement/Sharpness term!',
      },
      3: {
        trapName: 'Bayesian Clash Myth',
        whyTempting: 'Bayesian updating and frequentist calibration come from different traditions.',
        refutation: 'Bayesians famously prove expected calibration via Dawid’s prequential theorem.',
      },
    },
  },
  {
    id: 'epi-q190',
    number: 190,
    tier: 'Intermediate',
    subfield: 'Social Epistemology, Testimony & Disagreement',
    topic: 'Goldman’s Novice/2-Experts Problem',
    sourceAnchor: 'Alvin Goldman, "Experts: Which Ones Should You Trust?," Philosophy and Phenomenological Research (2001)',
    stem: 'In Alvin Goldman’s "Novice/2-Experts Problem," a layperson must decide between two disagreeing PhDs (say, on climate modeling or nutrition) without having the specialist training to evaluate their esoteric technical evidence directly. Which secondary, novice-accessible cues does Goldman identify as genuinely epistemic indicators for rational novices?',
    options: [
      'Whichever expert speaks more confidently and uses more complicated Latin jargon.',
      'Whichever expert confirms the novice’s preexisting political or religious preferences.',
      'Flipping a fair coin immediately because laypeople can never rationally prefer one expert over another.',
      'Dialectical performance in debate (how smoothly one handles objections), agreement among *additional* independent experts (numbers & independence), credentialed meta-evidence, past track records in verifiable predictions, and absence of distorting conflicts of interest.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Goldman (2001) maps five indirect sources a novice can rationally assess without becoming an expert: (1) direct argumentative dialectics (who answers objections vs dodges), (2) consensus/independence among other experts (careful not to count echo-chamber "nondiscriminating followers"), (3) meta-expert credentials/peer review, (4) track records on past accessible predictions, and (5) bias/funding conflicts of interest.',
    teachingTakeaway:
      'Novices don’t need PhD mastery to avoid blind guesswork: indirect *meta-evidence* (track records, consensus independence, conflict screening) gives rational guidance.',
    distractorAnalysis: {
      0: {
        trapName: 'Rhetorical Halo Trap',
        whyTempting: 'Charisma and jargon strongly sway lay audiences.',
        refutation: 'Goldman explicitly warns novices against confusing slick rhetoric/jargon with genuine dialectical responsiveness.',
      },
      1: {
        trapName: 'Confirmation Bias Error',
        whyTempting: 'Motivated reasoning picks friendly experts.',
        refutation: 'Aligning with personal priors without evidence is classic bias, not truth-tracking.',
      },
      2: {
        trapName: 'Agnostic Paralysis',
        whyTempting: 'If two PhDs disagree, maybe call it a tie.',
        refutation: 'Calling every 99-vs-1 or conflicted-vs-independent dispute a 50/50 tie destroys rational public policy and science communication.',
      },
    },
  },
  {
    id: 'epi-q191',
    number: 191,
    tier: 'Intermediate',
    subfield: 'Social Epistemology, Testimony & Disagreement',
    topic: 'Hardwig on Epistemic Trust in Collaborative Science',
    sourceAnchor: 'John Hardwig, "The Role of Trust in Knowledge," Journal of Philosophy (1991)',
    stem: 'Examining huge multi-author physics papers (where 99 physicists contribute data no single author could personally verify in a lifetime), what does John Hardwig conclude about traditional individualistic epistemology?',
    options: [
      'Physics papers with more than five authors produce zero scientific knowledge.',
      'Scientific knowledge often depends irreducibly on *epistemic trust* in colleagues’ moral character (honesty, conscientiousness) and competence—challenging the Enlightenment ideal of total autonomous self-reliance.',
      'Every graduate student secretly repeats every collaborator’s particle experiment from scratch.',
      'Trust in testimony is rational only when backed by Cartesian innate axioms.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In his landmark 1991 paper, Hardwig examines a particle-physics paper with 99 authors and nearly 300 person-years of work: NO individual on Earth holds direct first-hand evidence for all parts of the proof! Therefore either modern science produces no knowledge, OR *trust* in the moral-epistemic integrity of collaborators is constitutive of scientific knowledge itself ("knowing via others").',
    teachingTakeaway:
      'Big Science kills Locke’s "know only what you verify yourself" individualism: moral-epistemic *trust* sits right inside modern scientific rationality.',
    distractorAnalysis: {
      0: {
        trapName: 'Radical Individualist Skepticism',
        whyTempting: 'Locke said relying on others isn’t real knowledge.',
        refutation: 'Hardwig uses big physics as a Modus Tollens *against* epistemic individualism, affirming science genuinely knows.',
      },
      2: {
        trapName: 'Empirical Fantasy',
        whyTempting: 'Replication matters in science.',
        refutation: 'Hardwig’s central empirical point is that nobody has enough decades or specialized skills across 10 sub-fields to verify all parts alone.',
      },
      3: {
        trapName: 'Cartesian Distractor',
        whyTempting: 'Axioms sound foundational.',
        refutation: 'Trust here rests on social-institutional norms and peer accountability, not innate axioms.',
      },
    },
  },
  {
    id: 'epi-q192',
    number: 192,
    tier: 'Intermediate',
    subfield: 'Social Epistemology, Testimony & Disagreement',
    topic: 'Summativism vs. Non-Summativism in Group Belief',
    sourceAnchor: 'Margaret Gilbert, "Modeling Collective Belief," Synthese (1987); Jennifer Lackey (2021)',
    stem: 'A three-member tenure committee votes anonymously on three criteria (research, teaching, service): Member A votes (Yes, No, No), Member B votes (No, Yes, No), and Member C votes (No, No, Yes). Each criterion wins a 2-to-1 majority "No"—wait, reverse it: each criterion gets 2 "Yes" votes individually if A=(Y,Y,N), B=(Y,N,Y), C=(N,Y,Y), yet ALL THREE members reject the conjunctive policy "(R & T & S)" personally! What does this "discursive dilemma" show in group epistemology?',
    options: [
      'It challenges *Summativism* ("a group believes p iff most/all members believe p"): a committee acting as a unified *plural subject* can coherently adopt a group conclusion that *no single member* privately believes!',
      'It proves that majority voting always produces logically consistent group decisions.',
      'It demonstrates that committees cannot hold any beliefs unless every member shares identical brain scans.',
      'It proves mathematical conjunction is invalid in institutional law.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Philip Pettit’s Discursive Dilemma (and Margaret Gilbert’s Plural Subject Theory) illustrates *non-summativism* in collective epistemology: when a committee commits to premise-driven group reasoning, the *group* affirms (R & T & S) even though A, B, and C each individually deny the conjunction (0% individual belief!). Conversely, in Gilbert’s joint-commitment cases, a poetry club can "believe" a poem is moving even while members silently harbor private doubts.',
    teachingTakeaway:
      'Non-summativism shows group belief isn’t just head-counting: institutional rules and joint commitments can diverge sharply from private individual opinions.',
    distractorAnalysis: {
      1: {
        trapName: 'Inconsistency Paradox Missed',
        whyTempting: 'Voting feels democratic and clean.',
        refutation: 'The discursive dilemma *precisely* shows premise-by-premise vs conclusion-by-conclusion majority votes produce *opposite* outcomes!',
      },
      2: {
        trapName: 'Collective Consciousness Strawman',
        whyTempting: 'Non-summativism sounds spooky like a "hive mind."',
        refutation: 'Gilbert and Pettit analyze group belief via public *joint commitments* and *decision rules*, never mystical group brains.',
      },
      3: {
        trapName: 'Logic Denial',
        whyTempting: 'Conjunction fails under majority vote.',
        refutation: 'Logic holds fine; the problem is Arrow/Pettit aggregation across *individuals*.',
      },
    },
  },
  {
    id: 'epi-q193',
    number: 193,
    tier: 'Intermediate',
    subfield: 'Perception, A Priori & Epistemic Norms',
    topic: 'BonJour’s Defense of Rational Insight',
    sourceAnchor: 'Laurence BonJour, In Defense of Pure Reason (1998)',
    stem: 'In In Defense of Pure Reason, why does Laurence BonJour argue that even moderate empiricists cannot completely eliminate *a priori rational insight* (not even by appealing to Quinean holism)?',
    options: [
      'Because empirical labs require deductive mathematics written in Sanskrit.',
      'Because Quinean holism secretly assumes Kantian synthetic a priori space and time.',
      'Because deciding what observational evidence *confirms* or *refutes* a theory in the web of belief already relies on logical and inferential norms (like non-contradiction and inductive simplicity) whose own warrant cannot be purely observational without vicious circularity.',
      'Because rational insight proves that empirical sense perception is always 100% false.',
    ],
    correctIndex: 2,
    correctExplanation:
      'BonJour turns the tables on radical Quinean empiricism: once you restrict pure sensory experience to minimal local data, *every* step connecting sense data to scientific theory (inconsistency with predictions, explanatory simplicity, deductive implication) transcends direct observation! Without basic a priori grasp of logical coherence and epistemic connections, holistic science collapses into arbitrary guesswork.',
    teachingTakeaway:
      'BonJour’s master move against radical empiricism: you cannot even *adjust* a holistic web of belief to fit experience without relying on non-empirical logical/inferential insight.',
    distractorAnalysis: {
      0: {
        trapName: 'Nonsense Distractor',
        whyTempting: 'None—pure foil.',
        refutation: 'Language/notation has nothing to do with BonJour’s transcendental argument for rational insight.',
      },
      1: {
        trapName: 'Kantian Conflation',
        whyTempting: 'BonJour defends synthetic a priori claims too.',
        refutation: 'BonJour actually *rejects* Kant’s transcendental idealism, defending direct *rationalist realism* about necessity instead.',
      },
      3: {
        trapName: 'Anti-Perception Extremism',
        whyTempting: 'Rationalists value reason.',
        refutation: 'BonJour is a foundationalist who values *both* empirical perception and a priori rational insight.',
      },
    },
  },
  {
    id: 'epi-q194',
    number: 194,
    tier: 'Intermediate',
    subfield: 'Perception, A Priori & Epistemic Norms',
    topic: 'Kripke’s Necessary A Posteriori',
    sourceAnchor: 'Saul Kripke, Naming and Necessity, Lecture III (1972/1980)',
    stem: 'Why does Saul Kripke argue that "Hesperus is Phosphorus" and "Water is H2O" are *necessary* truths even though they could only be discovered *a posteriori* (empirically)?',
    options: [
      'Because once astronomers verified the planet’s orbit, Venus became metaphysically immutable.',
      'Because scientific dictionaries retroactively redefine "water" in every world to mean anything clear and wet.',
      'Because "Hesperus" and "Phosphorus" are definite descriptions whose meanings shift across possible worlds.',
      'Because proper names and natural-kind terms are *rigid designators* picking out the *same* entity or essence in every possible world—so if A = B in the actual world, A = B in all possible worlds, even though empirical astronomy/chemistry was required to discover they name the same thing.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Before Kripke, positivists assumed every necessary truth had to be discoverable a priori from meanings alone. Kripke showed that *rigid designators* ("Hesperus," "Phosphorus," "water," "H2O") track their actual referents across all counterfactual worlds. Once empirical science discovers Venus = Venus (or water = H2O), identity’s necessity makes it true in *every* world—yielding the *necessary a posteriori*.',
    teachingTakeaway:
      'Rigidity splits metaphysical necessity from epistemic apriority: "Water is H2O" couldn’t have been false, yet we still needed lab chemistry to find it out.',
    distractorAnalysis: {
      0: {
        trapName: 'Epistemic-to-Metaphysical Leap',
        whyTempting: 'Sounds like science *created* necessity.',
        refutation: 'Hesperus was necessarily Phosphorus *before* humans ever noticed; science only *discovered* an eternal modal fact.',
      },
      1: {
        trapName: 'Descriptivism Error',
        whyTempting: 'Twin Earth has clear wet XYZ.',
        refutation: 'Putnam and Kripke famously proved Twin-Earth XYZ is *not* water precisely because "water" rigidly designates H2O, not "clear wet liquid."',
      },
      2: {
        trapName: 'Russellian/Fregean Descriptivism',
        whyTempting: 'Before Kripke, Russell and Frege treated names as disguised descriptions.',
        refutation: 'Kripke’s entire book refutes descriptivism by showing names are rigid designators, unlike non-rigid descriptions.',
      },
    },
  },
  {
    id: 'epi-q195',
    number: 195,
    tier: 'Intermediate',
    subfield: 'Perception, A Priori & Epistemic Norms',
    topic: 'Clifford vs. James on the Ethics of Belief',
    sourceAnchor: 'W.K. Clifford, "The Ethics of Belief" (1877); William James, "The Will to Believe" (1896)',
    stem: 'In William James’s "The Will to Believe," under what narrow, strict conditions does he argue we are epistemically and morally permitted to let our "passional nature" decide a belief where intellect cannot settle the matter?',
    options: [
      'Whenever believing any comforting falsehood helps us feel happier on a rainy day.',
      'Only when the choice between hypotheses is a *genuine option*—simultaneously *live* (appeals as a real possibility), *forced* (no neutral suspension avoids the practical consequence), and *momentous* (unique, high-stakes, irreversible)—and evidence leaves it undecided.',
      'Whenever empirical science contradicts a cherished tradition, passion overrides science.',
      'Never—James defends Clifford’s strict principle even more severely than Clifford.',
    ],
    correctIndex: 1,
    correctExplanation:
      'James is often misread as endorsing wishful thinking! In fact, he accepts Clifford’s evidentialism for *non-genuine* (dead, avoidable, or trivial) options and for matters settled by science. Only when faced with a *live, forced, momentous* option (like trusting a friend or fundamental existential trust) where suspending judgment practically equals acting as if false does James permit passional choice—noting two distinct epistemic imperatives: *know truth* AND *avoid error*.',
    teachingTakeaway:
      'James’s "Right to Believe" is no license for wishful denial of evidence; it applies strictly to *live, forced, momentous* ties where neutrality already chooses sides.',
    distractorAnalysis: {
      0: {
        trapName: 'Wishful-Thinking Caricature',
        whyTempting: 'Bertrand Russell mocked James this way.',
        refutation: 'James explicitly bars choosing dead/trivial delusions against available evidence.',
      },
      2: {
        trapName: 'Anti-Science Inversion',
        whyTempting: 'James defends religious faith.',
        refutation: 'James strictly limits will-to-believe to domains where empirical evidence *cannot* decide the issue.',
      },
      3: {
        trapName: 'Cliffordian Assimilation',
        whyTempting: 'James agrees Clifford warns rightly against reckless credulity.',
        refutation: 'James argues Clifford elevates "avoid error" infinitely over "seek truth," leading to timid paralysis on momentous questions.',
      },
    },
  },
  {
    id: 'epi-q196',
    number: 196,
    tier: 'Advanced',
    subfield: 'Classical & Pramana Epistemology',
    topic: 'Śrīharṣa’s Khaṇḍanakhaṇḍakhādya Critique of Pramāṇa Definitions',
    sourceAnchor: 'Śrīharṣa, Khaṇḍanakhaṇḍakhādya (12th c. CE)',
    stem: 'How does the 12th-century Advaitin dialectician Śrīharṣa deploy *vitanda* (destructive refutation without asserting a counter-thesis) against Nyāya attempts to give a watertight definition (*lakṣaṇa*) of *pramā* (veridical cognition)?',
    options: [
      'He proves empirically using microscopes that sense-organs distort colors.',
      'He proposes a better six-condition causal definition of knowledge alongside Gaṅgeśa.',
      'He systematically refutes every candidate definition (truth, non-erringness, coherence, non-contradiction, correspondence) by exposing circularity, over-extension to Gettier-style lucky guesses (*kākatālīya*), or failure on memory—arguing finite discursive definitions cannot capture reality coherently.',
      'He rejects all logic and argues exclusively through poetic devotional hymns.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Śrīharṣa’s *Khaṇḍanakhaṇḍakhādya* ("Sugar-Candy of Refutation") is an astonishing tour de force that actually forced Gaṅgeśa to build Navya-Nyāya! Notably, Śrīharṣa anticipates Gettier problems *eight centuries early* (the gambler guessing the exact number of hidden cowrie shells correctly by fluke, or mistaking mist for smoke on a hill that happens to have fire!): any simple definition like *yathārtha* ("as the object is") over-extends to accidental truth, while adding conditions loops circularly.',
    teachingTakeaway:
      'Śrīharṣa anticipated Gettier-style lucky-guess counterexamples in 12th-century India to show discursive definitions of knowledge fracture under scrutiny.',
    distractorAnalysis: {
      0: {
        trapName: 'Empirical Distractor',
        whyTempting: 'Advaita treats phenomena as māyā.',
        refutation: 'Śrīharṣa uses razor-sharp formal dialectics (*prasaṅga*), not empirical optics.',
      },
      1: {
        trapName: 'Historical Reversal',
        whyTempting: 'Śrīharṣa and Gaṅgeśa are closely linked!',
        refutation: 'Gaṅgeśa came ~150 years *after* Śrīharṣa specifically to repair Nyāya definitions against Śrīharṣa’s devastating attacks.',
      },
      3: {
        trapName: 'Anti-Logical Stereotype',
        whyTempting: 'Mystical Advaita can seem anti-logical.',
        refutation: 'Śrīharṣa is one of the most technically rigorous logical dialecticians in world philosophy.',
      },
    },
  },
  {
    id: 'epi-q197',
    number: 197,
    tier: 'Advanced',
    subfield: 'Classical & Pramana Epistemology',
    topic: 'Śabda-Pramāṇa: Abhihitānvayavāda vs. Anvitābhidhānavāda',
    sourceAnchor: 'Kumārila Bhaṭṭa (Bhāṭṭa) vs. Prabhākara (Prābhākara) on Sentence Meaning',
    stem: 'In Indian epistemology of *śabda* (testimony), how do Bhāṭṭa and Prābhākara Mīmāṃsakas disagree over how a listener grasps the unified meaning of a sentence ("Bring the cow")?',
    options: [
      'Bhāṭṭas (*abhihitānvaya*) hold individual words first signify their isolated meanings, which are then syntactically/contextually combined into sentence-meaning; Prābhākaras (*anvitābhidhāna*) hold words only ever express meanings *already connected* inside a sentential action-whole.',
      'Bhāṭṭas deny that sentences carry meaning, whereas Prābhākaras hold that nouns alone carry truth.',
      'Prābhākaras reduce testimony to visual perception, whereas Bhāṭṭas reject testimony completely.',
      'Both schools adopt Dignāga’s Buddhist *apoha* exclusion semantics verbatim.',
    ],
    correctIndex: 0,
    correctExplanation:
      'This classic semantics-of-testimony debate prefigures Frege’s Context Principle vs. compositional atomism! Under Bhāṭṭa *abhihitānvayavāda* ("connection of what has been expressed"), words first denote isolated referents and then link via expectancy (*ākāṅkṣā*), fitness (*yogyatā*), and proximity (*sannidhi*). Under Prabhākara’s *anvitābhidhānavāda* ("expression of the already-connected"), children learn words in holistic imperative contexts, so words inherently express related-meanings directly.',
    teachingTakeaway:
      'Abhihitānvaya (bottom-up word-meaning + synthesis) vs. Anvitābhidhāna (top-down sentential holism) anticipates Frege’s compositionality-vs-context debate in Sanskrit epistemology.',
    distractorAnalysis: {
      1: {
        trapName: 'Atomistic Caricature',
        whyTempting: 'Bhāṭṭas start from words.',
        refutation: 'Both schools strongly affirm genuine unified *sentence* knowledge (*śābdabodha*); they differ on the semantic route.',
      },
      2: {
        trapName: 'Cārvāka/Buddhist Swap',
        whyTempting: 'Some schools reject śabda.',
        refutation: 'Both Mīmāṃsā schools treat *śabda* (especially Vedic testimony) as a premier irreducible pramāṇa!',
      },
      3: {
        trapName: 'Buddhist Import Error',
        whyTempting: 'Word-meaning debates involved Buddhists too.',
        refutation: 'Mīmāṃsā fiercely *opposed* Buddhist *apoha* nominalism, defending eternal real word-referent relations.',
      },
    },
  },
  {
    id: 'epi-q198',
    number: 198,
    tier: 'Advanced',
    subfield: 'Classical & Pramana Epistemology',
    topic: 'Nāgārjuna’s Vigrahavyāvartanī Critique of Pramāṇas',
    sourceAnchor: 'Nāgārjuna, Vigrahavyāvartanī (Dispeller of Disputes) vv. 30–51 (c. 2nd c. CE)',
    stem: 'In Vigrahavyāvartanī, a Nyāya realist asks Nāgārjuna: "If you have no reliable pramāṇas, how can you even prove everything is empty (śūnya)?" How does Nāgārjuna turn the tables using the Nyāya realist’s own pramāṇa framework (specifically attacking the "lamp" analogy)?',
    options: [
      'Nāgārjuna concedes that pramāṇas possess intrinsic self-existence (svabhāva) independent of objects.',
      'Nāgārjuna accepts Vedic śabda as the sole unconditioned source of truth.',
      'Nāgārjuna claims that darkness and physical lamps exist independently forever.',
      'He poses a trilemma: if pramāṇas validate objects (*prameya*), what validates the pramāṇas themselves? Invoking other pramāṇas causes infinite regress; claiming pramāṇas self-validate like a "lamp illuminating itself" fails because a lamp cannot banish darkness it never contacts—showing pramāṇas and prameyas are mutually dependent (*pratītyasamutpāda*), lacking intrinsic essence (*svabhāva*).',
    ],
    correctIndex: 3,
    correctExplanation:
      'Nāgārjuna anticipates the Agrippan Criterion Problem (Sextus’s *Diallelus*) in India: if pramāṇas need higher pramāṇas → infinite regress; if they validate *via* their objects (*prameya*) → circularity (mutual dependence); and the Nyāya escape ("like fire illuminating both pots and itself") collapses under analysis. Yet Nāgārjuna isn’t rejecting *conventional* epistemic inquiry—he uses interdependence to refute *intrinsic* foundational essences (*svabhāva*).',
    teachingTakeaway:
      'Nāgārjuna’s anti-foundationalist critique: knowledge-tools and knowledge-objects co-depend conventionally without needing an absolute self-grounding essence.',
    distractorAnalysis: {
      0: {
        trapName: 'Foundationalist Capitulation',
        whyTempting: 'Svabhāva is the Nyāya realist’s assumption.',
        refutation: 'Nāgārjuna’s entire Madhyamaka project dismantles *svabhāva* (intrinsic self-nature).',
      },
      1: {
        trapName: 'Orthodox Substitution',
        whyTempting: 'Vedas are self-validating for Mīmāṃsā.',
        refutation: 'As a Mahāyāna Buddhist philosopher, Nāgārjuna rejects Vedic authority.',
      },
      2: {
        trapName: 'Literal Optics Trap',
        whyTempting: 'Verses 33–39 literally dissect light and darkness.',
        refutation: 'Nāgārjuna uses the light/darkness analysis dialectically to undermine self-illuminating foundationalism, not affirm eternal light.',
      },
    },
  },
  {
    id: 'epi-q199',
    number: 199,
    tier: 'Advanced',
    subfield: 'Classical & Pramana Epistemology',
    topic: 'Thomas Reid’s Common Sense Reply to the Theory of Ideas',
    sourceAnchor: 'Thomas Reid, An Inquiry into the Human Mind (1764) & Essays on the Intellectual Powers of Man (1785)',
    stem: 'How does Thomas Reid’s Common Sense Direct Realism break out of the Cartesian-Lockean-Humean road to external-world skepticism?',
    options: [
      'By using Bayesian probability to infer physical matter behind mental impressions.',
      'By rejecting the foundational "Theory of Ideas" (that our immediate cognitive objects are inner mental representations/impressions rather than external things): sensations serve as *natural signs* that directly suggest conception and immediate belief in external qualities without an intervening "idea" veil.',
      'By adopting Berkeleyan idealism and claiming tables are bundles of perceptions.',
      'By conceding Humean skepticism in epistemology while endorsing practical illusions.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Reid diagnosed a hidden shared premise across Descartes, Locke, Berkeley, and Hume: the "Way of Ideas" (all immediate awareness hits private mental images). Once you grant that veil, Berkeley eliminates matter and Hume eliminates mind! Reid dismantles the veil: sensation is NOT a tiny portrait we inspect; it is a non-resembling *natural sign* wired by our constitution to evoke direct, non-inferential perceptual belief about physical objects.',
    teachingTakeaway:
      'Reid beats Humean skepticism not by refuting Hume’s deductions from the Theory of Ideas, but by rejecting the Theory of Ideas itself.',
    distractorAnalysis: {
      0: {
        trapName: 'Inferential Veil Retention',
        whyTempting: 'Locke and Russell tried causal inference across the veil.',
        refutation: 'Reid explicitly rejects inferring matter behind ideas, championing *direct*, non-inferential perception.',
      },
      2: {
        trapName: 'Berkeleyan Confusion',
        whyTempting: 'Reid admired Berkeley’s brilliance in exposing Locke.',
        refutation: 'Reid sharply repudiates Berkeleyan idealism as an affront to common sense.',
      },
      3: {
        trapName: 'Humean Concession Trap',
        whyTempting: 'Reid’s "first principles" sound pragmatic.',
        refutation: 'Reid insists common-sense perceptual and testimonial faculties carry genuine *epistemic authority* equal to reason itself (anti-Cartesian parity).',
      },
    },
  },
  {
    id: 'epi-q200',
    number: 200,
    tier: 'Advanced',
    subfield: 'Justification & Epistemic Architecture',
    topic: 'Alston’s Epistemic Desiderata Pluralism',
    sourceAnchor: 'William Alston, Beyond "Justification": Dimensions of Epistemic Evaluation (2005)',
    stem: 'After decades of internalists and externalists clashing over "the" true nature of epistemic justification, what radical meta-epistemological shift did William Alston propose in Beyond "Justification"?',
    options: [
      'Eliminating the futile quest for a single unified concept of "epistemic justification" and replacing it with a pluralist framework of distinct "epistemic desiderata" (truth-conducive reliability, evidential grounding, reflective access, cognitive virtue, coherence)—each valuable in its own right.',
      'Proving mathematically that internalist accessibilism is the unique true analysis of justification.',
      'Replacing all epistemic evaluations with political consensus.',
      'Redefining knowledge strictly as 100% Cartesian infallibility.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Alston concluded that battles between evidentialism, reliabilism, deontologism, and virtue theory persist because there is no single pre-theoretical essence of "justified belief"! Instead, epistemology should explicitly map multiple distinct truth-relevant *desiderata* (being reliably formed, having adequate grounds, being reflectively defensible, avoiding blame)—letting us recognize which desiderata a given belief (say, Truetemp vs Demon-victim) satisfies or lacks.',
    teachingTakeaway:
      'Alston’s pluralism dissolves futile turf wars: Demon victims satisfy *evidential/deontological* desiderata while lacking *reliability* desiderata—why force one word to cover both?',
    distractorAnalysis: {
      1: {
        trapName: 'Internalist Misattribution',
        whyTempting: 'Some desiderata are internalist.',
        refutation: 'Alston himself leaned strongly *externalist* (reliabilist/grounding) and explicitly *denied* internalism captures the whole field.',
      },
      2: {
        trapName: 'Rortyan Reduction',
        whyTempting: 'Richard Rorty dismantled "epistemology."',
        refutation: 'Alston keeps strict truth-centered realism and objective epistemic evaluation—just pluralized across desiderata.',
      },
      3: {
        trapName: 'Cartesian Drift',
        whyTempting: 'One desideratum could be high certainty.',
        refutation: 'Alston is thoroughly fallibilist and pluralist.',
      },
    },
  },
  {
    id: 'epi-q201',
    number: 201,
    tier: 'Advanced',
    subfield: 'Justification & Epistemic Architecture',
    topic: 'Bergmann’s Dilemma for Epistemic Internalism',
    sourceAnchor: 'Michael Bergmann, Justification without Awareness (2006)',
    stem: 'What is Michael Bergmann’s famous "Dilemma for Internalism" against *all* awareness-requiring versions of epistemic internalism?',
    options: [
      'Internalism either violates Bayes’s theorem or rejects deductive logic.',
      'Internalism applies only to testimony or only to mathematics.',
      'Internalism must abandon mentalism in order to accept Goldman’s reliability.',
      'Internalism demands an "Awareness Requirement" on justifiers—either *strong awareness* (conceptualizing the justifier as contributing to truth, launching a vicious infinite regress of higher-order awareness) OR *weak/no awareness* (failing the Subject’s Perspective Objection, making internalism no better off against Truetemp than externalism!).',
    ],
    correctIndex: 3,
    correctExplanation:
      'Bergmann’s Dilemma strikes at internalism’s favorite weapon (the Subject’s Perspective Objection: "without reflective awareness, being right feels like an accident to the subject!"). To avoid that objection, the internalist needs *strong* awareness ("S conceives of E as relevant to p")—requiring a justified belief about relevance, triggering a vicious regress! Dropping strong awareness for mere *weak* (or zero) awareness leaves the subject just as blind to why E supports p as Truetemp!',
    teachingTakeaway:
      'Bergmann’s Dilemma traps internalism between a fatal *infinite regress* (if awareness requires conceptualizing relevance) and losing its advantage over externalism.',
    distractorAnalysis: {
      0: {
        trapName: 'Formal Red Herring',
        whyTempting: 'Bayesians argue about access too.',
        refutation: 'Bergmann’s dilemma is structural/conceptual regarding *awareness conditions*, independent of probability axioms.',
      },
      1: {
        trapName: 'Domain Misreading',
        whyTempting: 'Awareness varies across domains.',
        refutation: 'Bergmann targets *general* epistemic internalism across all empirical and non-empirical beliefs.',
      },
      2: {
        trapName: 'Mentalist Confusion',
        whyTempting: 'Bergmann explicitly critiques Conee & Feldman’s mentalism too!',
        refutation: 'Bergmann argues *pure mentalism* without any Awareness Requirement already collapses on the "no awareness" horn of his dilemma.',
      },
    },
  },
  {
    id: 'epi-q202',
    number: 202,
    tier: 'Advanced',
    subfield: 'Justification & Epistemic Architecture',
    topic: 'Wedgwood’s Internalism About Rationality',
    sourceAnchor: 'Ralph Wedgwood, "Internalism Explained," Philosophy and Phenomenological Research (2002)',
    stem: 'How does Ralph Wedgwood defend a sharp distinction between *rationality* (which satisfies mentalist internalism) and *knowledge/external warrant* without relying on Bergmann’s problematic strong awareness regress?',
    options: [
      'By claiming rationality depends strictly on external causal reliability in normal worlds.',
      'By identifying rationality with infallible deductive certainty.',
      'By defining rational belief-formation via non-factive *mental rules/dispositions* constitutive of possessing mental concepts (so mental duplicates like you and a demon-victim follow the exact same rational norms, even without reflectively thinking about the rules).',
      'By accepting Bergmann’s conclusion that externalism replaces rationality.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Wedgwood separates internalist *rationality* (evaluated relative to the agent’s non-factive internal mental states and concept-constitutive inference rules—matching across you and your BIV twin) from externalist *knowledge*. Crucially, following rational rules doesn’t require explicit higher-order belief *about* those rules, sidestepping Bergmann’s strong-awareness regress while honoring mental supervenience.',
    teachingTakeaway:
      'Internalist rationality can supervene on mental states via *rule-following dispositions* rather than explicit second-order awareness—escaping Bergmann’s regress.',
    distractorAnalysis: {
      0: {
        trapName: 'Externalist Flip',
        whyTempting: 'Goldman’s normal-world reliability handles demon cases too.',
        refutation: 'Wedgwood explains "Internalism Explained" via strict *mental-state supervenience* of rationality.',
      },
      1: {
        trapName: 'Infallibilism Trap',
        whyTempting: 'Rule-governed sounds strict.',
        refutation: 'Wedgwood’s account explicitly covers fallible, probabilistic, and inductive rational rules.',
      },
      3: {
        trapName: 'Capitulation Error',
        whyTempting: 'Bergmann’s dilemma is famous.',
        refutation: 'Wedgwood is a staunch *defender* of internalism about rationality.',
      },
    },
  },
  {
    id: 'epi-q203',
    number: 203,
    tier: 'Advanced',
    subfield: 'Justification & Epistemic Architecture',
    topic: 'Pryor’s Dogmatism vs. Wright’s Conservatism',
    sourceAnchor: 'James Pryor, "The Skeptic and the Dogmatist" (2000); Crispin Wright, "Warrant for Nothing?" (2004)',
    stem: 'On the exact architecture of perceptual justification, what separates James Pryor’s *Dogmatism* from Crispin Wright’s *Conservatism*?',
    options: [
      'Dogmatism rejects all perceptual justification, whereas Conservatism claims perception is infallible.',
      'Dogmatism holds that perceptual experience as of p *immediately* grants prima facie justification for p without any prior warrant to rule out skeptical hypotheses, whereas Conservatism holds you need *antecedent non-evidential entitlement* to "~I am dreaming/BIV" *before* experience can yield perceptual warrant for p.',
      'Conservatism lets Moore’s hand-proof transmit warrant to "~External world skepticism," whereas Dogmatism forbids Moore’s proof.',
      'Both theorists hold that Humean inductive track records justify perception.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Pryor’s *Liberalism/Dogmatism* says seeing a hand immediately justifies "here is a hand" (and via Moorean inference justifies ~BIV), unless you possess active defeaters. Wright’s *Conservatism* counters that experience can’t give you warrant for "hand" unless you ALREADY possess prior (non-evidential, strategic) *entitlement* to trust that your senses aren’t radically deceived (~BIV)—blocking Moorean warrant transmission!',
    teachingTakeaway:
      'Pryor lets perceptual justification stand immediately on its own two feet; Wright insists it stands on pre-existing *anti-skeptical entitlement*.',
    distractorAnalysis: {
      0: {
        trapName: 'Caricature Swap',
        whyTempting: 'Labels feel confusing.',
        refutation: 'Both Pryor and Wright are strong *anti-skeptics* defending fallible perceptual warrant.',
      },
      2: {
        trapName: 'Inverted Transmission Views',
        whyTempting: 'Both discuss Moore’s proof at length.',
        refutation: 'This reverses them: *Pryor* defends Moorean anti-skeptical justification (distinguishing dialectical persuasion from epistemic warrant), while *Wright* uses Conservatism to explain *transmission failure* in Moore’s proof!',
      },
      3: {
        trapName: 'Track-Record Misattribution',
        whyTempting: 'Humean empiricism tries induction.',
        refutation: 'Both Pryor and Wright reject circular track-record defenses of perception.',
      },
    },
  },
  {
    id: 'epi-q204',
    number: 204,
    tier: 'Advanced',
    subfield: 'Gettier, Luck & Modal Epistemology',
    topic: 'Comesaña’s Unsafe Knowledge and Basis Individuation',
    sourceAnchor: 'Juan Comesaña, "Unsafe Knowledge," Synthese (2005)',
    stem: 'In Juan Comesaña’s Halloween Party thought experiment, Judy is actually at a costume party wearing a very distinctive outfit and Andy is a reliable informant who knows where she is; EXCEPT had a fair coin landed differently, Judy would have skipped that room while a deceptive lookalike—whom Andy would have mistaken/lied for—was there instead. Why does this create a thorny problem for *Safety* theorists?',
    options: [
      'Because Andy’s testimony violates Bayesian conditionalization.',
      'Because Safety handles Gettier cases only when perception is used without testimony.',
      'Because Safety struggles to fix a non-arbitrary *basis-individuation* rule: typed broadly ("Andy’s testimony in this neighborhood"), your true belief is *unsafe* (coin flip would easily make it false), yet intuitively you genuinely *know* Judy is at the party—or else typing narrowly risks circularly rigging Safety!',
      'Because Safety entails that testimony can never yield knowledge.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Comesaña’s Halloween Party exposes a "Generality Problem for Safety"! To avoid Fake-Barn and luck pitfalls, Safety must specify "wouldn’t easily be false *given the same basis*." Yet how finely do we type the basis? Typed coarsely, Judy’s coin-flip scenario puts a false belief on the same basis very close modally—predicting you *don’t* know when intuitively you *do* (unsafe knowledge). Typed hyper-narrowly ("believing via seeing the real Judy"), Safety risks trivializing itself.',
    teachingTakeaway:
      'Just as Process Reliabilism faces the Generality Problem in typing processes, Modal Safety faces a parallel challenge in typing *belief bases*.',
    distractorAnalysis: {
      0: {
        trapName: 'Bayesian Distractor',
        whyTempting: 'Coin flips involve 0.5 probability.',
        refutation: 'The puzzle concerns modal closeness and basis-typing for *knowledge*, not Bayesian updating.',
      },
      1: {
        trapName: 'Source Restriction Myth',
        whyTempting: 'Halloween scenario uses testimony.',
        refutation: 'Safety aims to analyze *all* knowledge—perceptual, inductive, and testimonial.',
      },
      3: {
        trapName: 'Testimony Scepticism',
        whyTempting: 'Andy could have been tricked under Tails.',
        refutation: 'Safety theorists like Pritchard vigorously defend testimonial knowledge, refining basis-individuation instead.',
      },
    },
  },
  {
    id: 'epi-q205',
    number: 205,
    tier: 'Advanced',
    subfield: 'Gettier, Luck & Modal Epistemology',
    topic: 'Kelp’s Knowledge-First vs. Credit/Safety Hybrids',
    sourceAnchor: 'Christoph Kelp, "Knowledge-First Virtue Epistemology" (2017); "In Defence of Virtue Epistemology" (2013)',
    stem: 'How does Christoph Kelp critique standard *credit/ability* virtue theories (like Greco and Sosa) using "Barn Facade" and "Helpful Helper" cases, leading him toward Knowledge-First Virtue Epistemology?',
    options: [
      'Kelp argues you cannot independently define "epistemic success attributable to ability" cleanly enough to cover *both* Fake Barns (no knowledge despite intact ability) and reliable testimony (knowledge with minimal hearer credit)—unless you characterize the target competence directly in terms of a *disposition to know*.',
      'Kelp argues that credit virtue theories are too internalist because they require reflective certainty.',
      'Kelp rejects all talk of epistemic competence and returns to pure JTB.',
      'Kelp claims Fake Barn County actually produces reflective knowledge.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Traditional virtue theories try to analyze knowledge reductively as *truth because of competence*. Kelp (following Miracchi and Williamson) highlights persistent mismatch cases: in Fake Barns truth *is* caused by visual ability yet isn’t knowledge; in Lackey’s Chicago Train Station, testimony isn’t primarily due to hearer ability yet *is* knowledge. Defining competence *knowledge-first* (capacities aimed at knowing, functioning in hospitable domains) resolves both anomalies cleanly.',
    teachingTakeaway:
      'Knowledge-First Virtue Epistemology stops trying to build knowledge *from* bare truth-hitting skill and instead defines epistemic skill *as* a capacity to know.',
    distractorAnalysis: {
      1: {
        trapName: 'Internalist Mislabeling',
        whyTempting: 'Sosa has reflective knowledge.',
        refutation: 'Greco’s and Sosa’s animal-knowledge virtue reliabilisms are paradigmatically *externalist*.',
      },
      2: {
        trapName: 'Pre-Gettier Regression',
        whyTempting: 'Critiquing virtue theories sounds hostile.',
        refutation: 'Kelp explicitly remains a *virtue* epistemologist—just a *knowledge-first* rather than reductive JTB+virtue one.',
      },
      3: {
        trapName: 'Fake-Barn Flip',
        whyTempting: 'Turri tested folk Fake Barn intuitions.',
        refutation: 'Kelp works directly from the classic denial of Fake Barn knowledge to motivate Knowledge-First Virtue Epistemology.',
      },
    },
  },
  {
    id: 'epi-q206',
    number: 206,
    tier: 'Advanced',
    subfield: 'Gettier, Luck & Modal Epistemology',
    topic: 'Ichikawa and Jarvis on Modality and Epistemic Counterfactuals',
    sourceAnchor: 'Jonathan Jenkins Ichikawa, "Quantifiers and Epistemic Contextualism" (2011); Ichikawa & Jarvis, The Rules of Thought (2013)',
    stem: 'Why do Jonathan Jenkins Ichikawa and Benjamin Jarvis argue that simple counterfactual tests of knowledge (both Sensitivity and Safety) suffer from systematic *context-sensitivity* and *cotenability* ambiguities?',
    options: [
      'Because counterfactual conditionals are meaningless in English grammar.',
      'Because modal logic lacks possible-worlds semantics altogether.',
      'Because Safety requires checking impossible worlds where 2 + 2 = 5.',
      'Because how we evaluate counterfactuals ("would not easily be false") depends sensitively on which background facts are held fixed (*cotenable*—e.g., whether we hold fixed the presence of nearby fake barns or the reliability of a coin), making Safety/Sensitivity inherit the very same vagueness and context-shifts as "knows" itself.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In Lewis/Stalnaker semantics, evaluating a counterfactual "If A were true, C would hold" requires a context-dependent similarity ordering over worlds—deciding what stays fixed! In Fake Barns, holding fixed the neighborhood makes Henry unsafe; holding fixed his exact road-path makes him safe. Ichikawa argues modal conditions therefore cannot reduce knowledge context-neutrally—their plausibility piggybacks on already knowing what knowledge-contexts treat as relevant!',
    teachingTakeaway:
      'Counterfactual similarity isn’t an objective ruler independent of context: holding different facts fixed bends Safety and Sensitivity whichever way intuitions lean.',
    distractorAnalysis: {
      0: {
        trapName: 'Semantic Nihilism',
        whyTempting: 'Counterfactuals are vague.',
        refutation: 'Ichikawa & Jarvis use rigorous Lewis-Stalnaker semantics; vagueness/context-dependence isn’t meaninglessness.',
      },
      1: {
        trapName: 'Historical Ignorance',
        whyTempting: 'Counterfactuals are tricky.',
        refutation: 'Kripke, Stalnaker, and Lewis built formal possible-worlds semantics precisely for modal and counterfactual logic.',
      },
      2: {
        trapName: 'Counterpossible Confusion',
        whyTempting: 'Evaluating mathematical safety is a real puzzle!',
        refutation: 'While evaluating safety for *necessary* truths is indeed a known puzzle, Ichikawa & Jarvis focus on everyday contingent empirical cotenability.',
      },
    },
  },
  {
    id: 'epi-q207',
    number: 207,
    tier: 'Advanced',
    subfield: 'Skepticism, Closure & Contextualism',
    topic: 'Vogel on Closure and Higher-Level Doubt (Car Theft Case)',
    sourceAnchor: 'Jonathan Vogel, "Are There Counterexamples to the Closure Principle?" (1990)',
    stem: 'In Jonathan Vogel’s "Car Theft" example, you parked your car on Side Street A two hours ago, so ordinarily you say you *know* "My car is parked on Side Street A." Yet you read daily statistics that dozens of cars are stolen in the city every day, and you can’t rule out that yours was just stolen—so you feel you *don’t* know "My car hasn’t been stolen in the past two hours." Why did Vogel craft this non-skeptical twin of the BIV puzzle?',
    options: [
      'To show that the tension between everyday knowledge and Closure isn’t just about far-fetched Cartesian Brain-in-a-Vat fantasies—it erupts right inside ordinary inductive life ("My car is on Street A" entails "My car wasn’t stolen")!',
      'To prove that nobody ever knows where they parked their car.',
      'To demonstrate that car insurance is epistemically irrational.',
      'To show that testimony about city crime statistics violates Bayes’s theorem.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Before Vogel (1990), anti-closure theorists (Dretske, Nozick) hoped skepticism was safely quarantined in bizarre BIV/painted-mule corners. Vogel’s Car Theft case brings closure collapse home to mundane everyday inference: "My car is on A" entails "My car wasn’t stolen this morning." If you know the first yet deny the second (because it’s insensitive—or merely statistical like a lottery!), Closure fails right inside ordinary life!',
    teachingTakeaway:
      'Vogel’s Car Theft strips away exotic sci-fi: Closure vs. intuition collides inside mundane everyday inductive beliefs too.',
    distractorAnalysis: {
      1: {
        trapName: 'Radical Everyday Skepticism',
        whyTempting: 'Closure forces either knowing it wasn’t stolen or losing where you parked.',
        refutation: 'Vogel *defends* Closure and argues we DO know our car wasn’t stolen in normal cases—or else confronts lottery-like statistical thresholds carefully.',
      },
      2: {
        trapName: 'Prudential Swap',
        whyTempting: 'High theft risk motivates insurance.',
        refutation: 'The puzzle is purely about epistemic Closure and inductive knowledge.',
      },
      3: {
        trapName: 'Formal Distortion',
        whyTempting: 'Base rates lower probability slightly.',
        refutation: 'Crime statistics obey Bayesian updating smoothly; the paradox is binary *knowledge* closure.',
      },
    },
  },
  {
    id: 'epi-q208',
    number: 208,
    tier: 'Advanced',
    subfield: 'Skepticism, Closure & Contextualism',
    topic: 'Stanley’s Linguistic Objections to Contextualism',
    sourceAnchor: 'Jason Stanley, Knowledge and Practical Interests, chs. 2–3 (2005)',
    stem: 'In Knowledge and Practical Interests, why does Jason Stanley argue on linguistic/syntactic grounds that "knows" does NOT behave like genuinely context-sensitive gradable adjectives ("tall," "flat") or hidden-parameter words ("local")?',
    options: [
      'Because "knows" can only be used in the present tense in English.',
      'Because semantic contextualism violates the Law of Excluded Middle.',
      'Because "knows" fails standard linguistic tests for hidden contextual variables—failing degree modification ("very knows"), failing natural bound-variable readings across clauses, and resisting smooth contextual-standard shifts in cross-modal comparisons.',
      'Because English dictionaries refuse to classify "knowledge" as a propositional attitude.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Stanley tests Epistemic Contextualism as an empirical linguistic hypothesis about English syntax/semantics: genuine gradable terms accept modifiers ("very tall," "flatter than") and allow bound-variable/anaphoric shifts across clauses ("Everyone visited a local bar"). In contrast, "knows" resists degree modification and shows uniform truth-conditional behavior across contexts—pushing Stanley toward Subject-Sensitive Invariantism (SSI) instead.',
    teachingTakeaway:
      'Stanley forces Contextualists onto linguistic turf: if "knows" has a hidden context-variable, why doesn’t it behave grammatically like "tall" or "local"?',
    distractorAnalysis: {
      0: {
        trapName: 'Tense Absurdity',
        whyTempting: 'Present vs past knowledge attributions matter.',
        refutation: '"Hannah knew yesterday" is perfectly grammatical.',
      },
      1: {
        trapName: 'Logical Strawman',
        whyTempting: 'Context-shifts sound vague.',
        refutation: 'Contextualism preserves classical bivalence within any fixed conversational context.',
      },
      3: {
        trapName: 'Lexical Myth',
        whyTempting: 'Syntax debates sound dictionary-based.',
        refutation: '"Knows" is the paradigm propositional attitude verb in formal semantics.',
      },
    },
  },
  {
    id: 'epi-q209',
    number: 209,
    tier: 'Advanced',
    subfield: 'Skepticism, Closure & Contextualism',
    topic: 'Wright’s Non-Evidential Entitlement (Cognitive Projects)',
    sourceAnchor: 'Crispin Wright, "Warrant for Nothing (and Foundations for Free)?," Aristotelian Society Supplementary Volume (2004)',
    stem: 'How does Crispin Wright justify trusting "cornerstone" propositions (such as "There is an external world" or "My senses are generally reliable") when no non-circular *evidence* can be offered for them?',
    options: [
      'Through pragmatic wishful thinking aimed exclusively at emotional peace of mind.',
      'Through *epistemic entitlement of cognitive project*: any indispensable presupposition of an earnest rational cognitive project (where doubting it brings no epistemic gain and no defeating evidence exists) may be rationally trusted *without prior evidence* as a strategic necessity of inquiry.',
      'Through Cartesian clear and distinct perception guaranteed by ontological proof of God.',
      'Through empirical induction from 100 previous reliable perceptions.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Inspired by Wittgenstein’s *On Certainty*, Wright defines "entitlement" as a species of *non-evidential* epistemic warrant: if an inquiry project (e.g., empirical science) is genuinely worth pursuing and cannot even get off the ground without trusting a presupposition P—and we have zero reason to think P false—then accepting P on rational *trust* is epistemically rational without claiming P is proven by evidence.',
    teachingTakeaway:
      'Wright’s "entitlement" replaces impossible Cartesian proof with rational epistemic *trust* in the unavoidable presuppositions of inquiry.',
    distractorAnalysis: {
      0: {
        trapName: 'Non-Epistemic Pragmatism',
        whyTempting: 'Strategic trust looks pragmatic.',
        refutation: 'Wright insists entitlement serves *epistemic* truth-seeking goals ("cognitive projects"), distinct from financial or emotional comfort.',
      },
      2: {
        trapName: 'Cartesian Theology',
        whyTempting: 'God guarantees perception in Descartes.',
        refutation: 'Wright builds a secular, naturalistic-friendly neo-Wittgensteinian reply to skepticism.',
      },
      3: {
        trapName: 'Track-Record Circularity',
        whyTempting: 'Induction feels solid.',
        refutation: 'Wright explicitly highlights that empirical induction *presupposes* perceptual reliability and cannot establish it non-circularly.',
      },
    },
  },
  {
    id: 'epi-q210',
    number: 210,
    tier: 'Advanced',
    subfield: 'Virtue & Knowledge-First Epistemology',
    topic: 'Williamson Against the Phenomenal Conception of Evidence',
    sourceAnchor: 'Timothy Williamson, Knowledge and Its Limits, ch. 9 (2000)',
    stem: 'In Knowledge and Its Limits, how does Timothy Williamson dismantle the traditional internalist "Phenomenal Conception of Evidence" (the view that one’s ultimate evidence consists solely of non-factive sensory appearances shared identically with a Brain-in-a-Vat)?',
    options: [
      'By claiming that conscious sensory experiences do not exist.',
      'By arguing that only mathematical theorems count as scientific evidence.',
      'By adopting Berkeleyan idealism.',
      'By arguing that evidence must be capable of *confirming or disconfirming* hypotheses probabilistically and *making propositions probable*, which requires propositional items—and further, non-factive appearances ("it looks red") cannot securely rule out bad-case competitors without factive knowledge of external facts ("the indicator actually reads 4.2").',
    ],
    correctIndex: 3,
    correctExplanation:
      'Williamson attacks the Phenomenal Conception on three fronts: (1) science uses observed *facts* (fossils, meter readings, chemical precipitates) as evidence, never private sense-data; (2) only *propositions* stand in logical/probabilistic confirmation relations to theories; (3) because internal phenomenology isn’t even *luminous* (Ch. 4), retreating inside the skull fails to give the infallible bedrock internalists sought—making factive E = K far cleaner.',
    teachingTakeaway:
      'Scientists argue from *what happened in the lab* (propositional facts known), not private "it-seems-to-me" qualia.',
    distractorAnalysis: {
      0: {
        trapName: 'Eliminativist Misreading',
        whyTempting: 'Rejecting phenomenal evidence sounds anti-phenomenal.',
        refutation: 'Williamson grants experiences exist and causally produce beliefs; he denies they *constitute* all our evidence.',
      },
      1: {
        trapName: 'Rationalist Caricature',
        whyTempting: 'Propositional evidence sounds abstract.',
        refutation: 'Under E = K, ordinary empirical observations ("there is tracks in the snow") are primary evidence.',
      },
      2: {
        trapName: 'Idealist Flip',
        whyTempting: 'Talk of appearances evokes Berkeley.',
        refutation: 'Williamson is a thoroughgoing externalist realist.',
      },
    },
  },
  {
    id: 'epi-q211',
    number: 211,
    tier: 'Advanced',
    subfield: 'Virtue & Knowledge-First Epistemology',
    topic: 'Turri on Expressing Knowledge vs. Knowledge Norm of Assertion',
    sourceAnchor: 'John Turri, "The Express Knowledge Account of Assertion," Australasian Journal of Philosophy (2011)',
    stem: 'Suppose Spiro actually *knows* his friend’s lottery ticket lost (because he read the official winning numbers on the news), yet Spiro forgets that report and asserts "Your ticket lost!" purely out of reckless spite because he hates lotteries. Why does John Turri use this case to refine Williamson’s Knowledge Norm of Assertion (KNA) into "Express Knowledge"?',
    options: [
      'Because Spiro *possesses* knowledge that p, yet fails to *express* that knowledge (his assertion isn’t grounded in his knowing)—showing proper assertion requires *expressing* knowledge, not merely having p in one’s knowledge store.',
      'Because Spiro violates KNA by lacking knowledge of p altogether.',
      'Because spiteful assertions can never be syntactically grammatical.',
      'Because Turri rejects any connection between assertion and knowledge.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Just as *doxastic* justification requires basing belief properly on available propositional evidence, Turri argues proper assertion requires basing your speech act on your knowledge ("assert p only if your assertion expresses your knowledge of p"). Merely *possessing* hidden knowledge of p in memory while asserting p from spite or wishful guessing satisfies bare KNA letter while plainly violating epistemic assertion norms!',
    teachingTakeaway:
      'Having knowledge somewhere in your head doesn’t license asserting p recklessly from bad motives—your assertion must *express* that knowledge.',
    distractorAnalysis: {
      1: {
        trapName: 'Premise Misread',
        whyTempting: 'The assertion feels blameworthy.',
        refutation: 'By stipulation, Spiro *does* still know p dispositionally from the broadcast; the defect is *basing/expression*, not bare possession.',
      },
      2: {
        trapName: 'Grammatical Irrelevance',
        whyTempting: 'Spite affects pragmatics.',
        refutation: 'The sentence is completely grammatical; the norm failure is epistemic.',
      },
      3: {
        trapName: 'Anti-Knowledge-Norm Error',
        whyTempting: 'Critiquing KNA looks skeptical of knowledge norms.',
        refutation: 'Turri’s Express Knowledge Account is an *upgrade* within the Knowledge-First assertion tradition, not a rejection of it.',
      },
    },
  },
  {
    id: 'epi-q212',
    number: 212,
    tier: 'Advanced',
    subfield: 'Virtue & Knowledge-First Epistemology',
    topic: 'Virtue Epistemology and Extended Cognition',
    sourceAnchor: 'J. Adam Carter, Duncan Pritchard, and Orestis Palermos, "Extended Epistemology" (2018); Andy Clark & David Chalmers (1998)',
    stem: 'Consider Otto, an Alzheimer’s patient who smoothly integrates a meticulously maintained notebook into his daily life just like biological memory. How do Virtue Epistemologists analyze whether Otto *knows* the museum’s address via his notebook?',
    options: [
      'Virtue epistemology forbids all external tools like telescopes, microscopes, and notebooks from yielding knowledge.',
      'If the external notebook is *causally and functionally integrated* into Otto’s cognitive character via continuous mutual feedback and critical endorsement ("cognitive integration"), his true belief can manifest extended cognitive ability and count as knowledge—whereas unintegrated passive peeking does not.',
      'Otto knows only if he holds credence 1.0 that paper never burns.',
      'Extended cognition proves that knowledge reduces entirely to testimony from paper manufacturers.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Extended Epistemology (Pritchard, Palermos, Carter) bridges Andy Clark & David Chalmers’s Extended Mind with Virtue Reliabilism: biological memory and well-integrated external tools both count as parts of an agent’s *cognitive agency* when properly coupled and subject to normal epistemic ownership/endorsement—allowing extended knowledge without letting "blind googling" count when unintegrated.',
    teachingTakeaway:
      'Cognitive integration determines when an external artifact (notebook, smartphone, telescope) becomes part of *your* epistemic competence rather than lucky external aid.',
    distractorAnalysis: {
      0: {
        trapName: 'Biological Chauvinism',
        whyTempting: 'Reliabilism starts with natural faculties.',
        refutation: 'Sosa, Pritchard, and Clark all affirm reliable instruments can yield knowledge when appropriately integrated.',
      },
      2: {
        trapName: 'Infallibilism Trap',
        whyTempting: 'Notebooks can be altered.',
        refutation: 'Biological memory is fallible too; neither requires Cartesian certainty.',
      },
      3: {
        trapName: 'Testimony Conflation',
        whyTempting: 'Written entries resemble testimony.',
        refutation: 'Otto wrote the notebook himself; treating it as integrated extended memory differs structurally from trusting a stranger’s book.',
      },
    },
  },
  {
    id: 'epi-q213',
    number: 213,
    tier: 'Advanced',
    subfield: 'Formal & Bayesian Epistemology',
    topic: 'Lewis’s Triviality Theorems for Conditionals',
    sourceAnchor: 'David Lewis, "Probabilities of Conditionals and Conditional Probabilities," Philosophical Review (1976)',
    stem: 'What startling result did David Lewis prove in his 1976 "Triviality Theorems" regarding Ernest Adams’s Thesis ("the probability of an indicative conditional P(A → C) equals the conditional probability P(C | A)")?',
    options: [
      'That Adams’s Thesis proves Bayesian conditionalization is identical to Jeffrey kinematics.',
      'That indicative conditionals always have probability 0.5.',
      'That if an indicative conditional (A → C) expresses a *proposition* whose probability satisfies P(A → C) = P(C | A) across all coherent belief states and updates, the language must collapse trivially (having at most four mutually exclusive worlds/possibilities)—forcing theorists to treat conditionals as non-propositional or abandon unconditional equality.',
      'That Kolmogorov’s third axiom prohibits multiplying probabilities.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Stalnaker and Adams hoped "If A, then C" expressed an ordinary proposition whose rational credence equals P(C|A). Lewis proved mathematically that any non-trivial probability algebra supporting conditionalization cannot contain propositions satisfying P(A → C) = P(C | A) universally! Consequently, many Bayesians (Adams, Edgington) conclude indicative conditionals express *conditional assertability/suppositional credences* rather than classical truth-evaluable propositions.',
    teachingTakeaway:
      'Lewis’s Triviality Theorem broke the naive equation "probability of if-A-then-C = conditional probability P(C|A)" for truth-evaluable propositions.',
    distractorAnalysis: {
      0: {
        trapName: 'Kinematics Swap',
        whyTempting: 'Jeffrey updating involves partitions.',
        refutation: 'Triviality targets propositional *conditional statements*, not uncertain-evidence kinematics.',
      },
      1: {
        trapName: 'Constant Value Myth',
        whyTempting: 'Triviality forces degenerate distributions.',
        refutation: 'Lewis proved the *space* of distinguishable propositions collapses to triviality (<= 4 incompatible outcomes), not that every conditional equals 0.5.',
      },
      3: {
        trapName: 'Axiom Strawman',
        whyTempting: 'Probability ratios use division.',
        refutation: 'Lewis uses standard Kolmogorov axioms *together with* conditionalization to derive the collapse.',
      },
    },
  },
  {
    id: 'epi-q214',
    number: 214,
    tier: 'Advanced',
    subfield: 'Formal & Bayesian Epistemology',
    topic: 'Bertrand’s Paradox and the Principle of Indifference',
    sourceAnchor: 'Joseph Bertrand, Calcul des probabilités (1889); Bas van Fraassen, Laws and Symmetry (1989)',
    stem: 'How does the "Cube Factory" (or Bertrand’s Chord) paradox refute naive *Objective Bayesian* appeals to the classical Principle of Indifference ("assign equal prior probability to every symmetrical outcome when ignorant")?',
    options: [
      'Because factories cannot manufacture geometrically precise cubes.',
      'Because subjective Bayesians forbid symmetric uniform priors altogether.',
      'Because Principle of Indifference violates Bayes’s rule for discrete finite coins.',
      'Because in continuous or re-parameterizable spaces (knowing only side length is between 0 and 2m), uniform indifference over *side length* assigns P(length <= 1) = 1/2, whereas equally natural uniform indifference over *face area* (0 to 4 m²) assigns P(area <= 1) = 1/4, and *volume* (0 to 8 m³) assigns 1/8—producing contradictory priors from identical ignorance!',
    ],
    correctIndex: 3,
    correctExplanation:
      'Bas van Fraassen’s Cube Factory sharpens Bertrand’s geometric paradox: if you only know a factory makes cubes with edge length in (0, 2m), applying the Principle of Indifference uniformly to *length*, *area*, or *volume* yields mutually incompatible probabilities (1/2 vs 1/4 vs 1/8) for the exact same physical event ("length <= 1m")! Thus pure ignorance has no unique parameterization-invariant objective prior.',
    teachingTakeaway:
      'Reparameterization paradoxes (Bertrand/Cube Factory) show "equal ignorance" is language-dependent—crippling naive Objective Bayesianism.',
    distractorAnalysis: {
      0: {
        trapName: 'Practical Engineering Error',
        whyTempting: 'Real cubes vary slightly.',
        refutation: 'The paradox works in pure mathematical probability spaces regardless of physical tolerances.',
      },
      1: {
        trapName: 'Subjectivist Strawman',
        whyTempting: 'Subjectivists reject *mandatory* indifference.',
        refutation: 'Subjective Bayesians *permit* uniform priors as one coherent choice among many; they deny indifference *uniquely requires* it.',
      },
      2: {
        trapName: 'Finite-Coin Misreading',
        whyTempting: 'Uniformity works nicely on a single coin.',
        refutation: 'On a *single* finite discrete partition like {Heads, Tails}, Indifference gives 1/2 cleanly; the contradiction erupts under *continuous* or non-unique partitions.',
      },
    },
  },
  {
    id: 'epi-q215',
    number: 215,
    tier: 'Advanced',
    subfield: 'Formal & Bayesian Epistemology',
    topic: 'Easwaran on Diachronic Dutch Books vs. Expected Accuracy',
    sourceAnchor: 'Kenny Easwaran, "Expected Accuracy Supports Conditionalization—and Conglomerability and Reflection," Philosophy of Science (2013)',
    stem: 'What methodological advantage did Greaves & Wallace (2006) and Kenny Easwaran (2013) claim for *Expected Epistemic Accuracy* over Teller/Lewis *Diachronic Dutch Book* arguments for Bayesian Conditionalization?',
    options: [
      'Diachronic Dutch Books unfairly punish non-conditionalizers by letting a *prophetic bookie* read the agent’s future updating rule and tailor future conditional bets pragmatically, whereas Expected Accuracy shows purely *epistemically* that conditionalizing uniquely maximizes expected closeness to truth.',
      'Diachronic Dutch Books work only when agents violate deductive negation.',
      'Expected Accuracy proves that no agent should ever update credences when learning E.',
      'Easwaran proved that Dutch Books and Expected Accuracy contradict each other on strict conditionalization.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Critics of Diachronic Dutch Books (like Levi and Maher) noted a vulnerability: why does being exploitable over time by a clever bookie who sees your update plan count as an *epistemic* sin rather than bad poker strategy? Greaves & Wallace and Easwaran gave a pure epistemic justification: under any strictly proper scoring rule, conditionalizing on partitioned evidence uniquely maximizes *expected epistemic accuracy* prior to seeing which cell E_i obtains.',
    teachingTakeaway:
      'Expected-accuracy proofs rescue Conditionalization from pragmatic betting criticisms by rooting it in pure epistemic truth-approximation.',
    distractorAnalysis: {
      1: {
        trapName: 'Synchronic Swap',
        whyTempting: 'Synchronic Dutch Books catch negation violations.',
        refutation: 'Diachronic Dutch Books specifically target *updating* rules across time, even when synchronic credences are coherent.',
      },
      2: {
        trapName: 'Anti-Updating Absurdity',
        whyTempting: 'Static accuracy sounds motionless.',
        refutation: 'Easwaran explicitly *vindicates* dynamic updating via Conditionalization.',
      },
      3: {
        trapName: 'False Conflict',
        whyTempting: 'Both use different methods.',
        refutation: 'Both Diachronic Dutch Books and Expected Accuracy agree on vindicating Conditionalization!',
      },
    },
  },
  {
    id: 'epi-q216',
    number: 216,
    tier: 'Advanced',
    subfield: 'Social Epistemology, Testimony & Disagreement',
    topic: 'Lackey on Collective Epistemic Duties and Blameworthy Group Belief',
    sourceAnchor: 'Jennifer Lackey, The Epistemology of Groups (2021)',
    stem: 'In The Epistemology of Groups, why does Jennifer Lackey criticize pure *non-summativist* "joint acceptance" accounts of group belief (like Margaret Gilbert’s) when analyzing corporate misconduct, such as a tobacco company publicly "believing" smoking is safe despite internal memos proving cancer risks?',
    options: [
      'Lackey insists corporations are literal biological organisms with unified consciousness.',
      'Lackey argues joint-acceptance accounts make it *too easy* for groups to manufacture "justified" beliefs via collective agreement while evading base-level *individual evidence*—proposing instead her *Group Agent Account*, requiring members’ beliefs/evidence to ground group epistemic responsibility.',
      'Lackey defends summativism unconditionally for every jury and committee.',
      'Lackey argues groups can never bear epistemic duties or blameworthiness.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Lackey exposes a severe defect in pure voluntarist joint-acceptance views: if a corporate board agrees jointly to accept "our product is safe" while hiding damaging lab studies from external PR, Gilbert-style theories struggle to explain *corporate lies* or *epistemic negligence*! Lackey’s Group Agent Account ties group belief and group justification closely to the actual evidence possessed by operative members ("base-level evidential grounding"), holding groups epistemically accountable.',
    teachingTakeaway:
      'Lackey prevents corporate whitewashing in social epistemology: a group cannot manufacture epistemic justification merely by voting to ignore its own members’ buried evidence.',
    distractorAnalysis: {
      0: {
        trapName: 'Group-Mind Strawman',
        whyTempting: 'Collective agency sounds organic.',
        refutation: 'Lackey sharply opposes inflated group-mind metaphysics.',
      },
      2: {
        trapName: 'Pure Summativism Error',
        whyTempting: 'Lackey leans closer to individuals than Gilbert.',
        refutation: 'Lackey’s *Group Agent Account* still handles structured institutional roles and isn’t crude majority summativism.',
      },
      3: {
        trapName: 'Moral-Epistemic Nihilism',
        whyTempting: 'Critiquing Gilbert’s criteria.',
        refutation: 'Lackey writes specifically to *preserve* rigorous epistemic blameworthiness and group lying accountability.',
      },
    },
  },
  {
    id: 'epi-q217',
    number: 217,
    tier: 'Advanced',
    subfield: 'Social Epistemology, Testimony & Disagreement',
    topic: 'Standpoint Epistemology: Inversion Thesis and Situatedness',
    sourceAnchor: 'Sandra Harding, Whose Science? Whose Knowledge? (1991); Alison Wylie, "Why Standpoint Matters" (2003)',
    stem: 'In feminist and social Standpoint Epistemology (Sandra Harding, Alison Wylie), what does the "Inversion Thesis" (epistemic privilege of the marginalized) actually assert—and what crude caricature does Wylie explicitly reject?',
    options: [
      'It asserts that marginalized individuals are biologically infallible knowers across every domain of physics and math.',
      'It asserts that social location has zero relevance to what empirical evidence researchers notice.',
      'It asserts that all truth is purely subjective opinion with no objective reality.',
      'It holds that *achieved* critical standpoints emerging from marginalized social positions often carry *contingent epistemic advantages* for detecting dominant-group blind spots and power-laden assumptions—NOT automatic, innate infallibility.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Alison Wylie clarifies the two core pillars of Standpoint Theory: *situated knowledge* (social location shapes what evidence and questions are salient) and *contingent epistemic advantage* (marginalized subjects must understand both dominant rules and lived contradictions—W.E.B. Du Bois’s "double consciousness"—giving a vantage point to spot flaws invisible from privilege). Crucially, a standpoint is an *achieved critical consciousness*, never automatic epistemic infallibility by identity alone.',
    teachingTakeaway:
      'Standpoint advantage isn’t automatic identity infallibility; it is an *achieved critical perspective* sensitive to blind spots privilege hides.',
    distractorAnalysis: {
      0: {
        trapName: 'Automatic Essentialism Caricature',
        whyTempting: 'Critics constantly attack standpoint theory as "identity gives automatic truth."',
        refutation: 'Harding and Wylie explicitly distinguish *social location* (starting point) from *achieved standpoint* (hard-won critical reflection).',
      },
      1: {
        trapName: 'Pure Neutrality View',
        whyTempting: 'Traditional positivism denied social location mattered.',
        refutation: 'Standpoint theory centers the epistemic productivity of social situatedness.',
      },
      2: {
        trapName: 'Postmodern Relativism Smear',
        whyTempting: 'Talking of perspectives sounds relativistic.',
        refutation: 'Harding’s "Strong Objectivity" explicitly seeks *more* objective, less biased empirical science.',
      },
    },
  },
  {
    id: 'epi-q218',
    number: 218,
    tier: 'Advanced',
    subfield: 'Social Epistemology, Testimony & Disagreement',
    topic: 'Rini on Fake News and Normative Ambiguity of Sharing',
    sourceAnchor: 'Regina Rini, "Fake News and Partisan Epistemology," Kennedy Institute of Ethics Journal (2017)',
    stem: 'How does Regina Rini diagnose the persistence of "fake news" sharing on social media without reducing sharers merely to malicious liars or irrational fools?',
    options: [
      'By proving that social media platforms verify every headline via fact-checkers automatically.',
      'By claiming individual testimony is always epistemically worthless online.',
      'Through *normative ambiguity* of sharing (a repost blurs between asserting truth, signaling group identity, or inviting discussion) combined with *partisan epistemic asymmetry*—where trusting co-partisans can look individually rational given polarized background priors.',
      'By arguing that nobody believes any news articles read on screens.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Rini (2017) explains how fake news spreads even among ordinary smart citizens: (1) social-media "sharing/retweeting" lacks stable assertoric norms ("Bent-testimony" ambiguity—people claim "just sharing!" without taking full Knowledge-Norm responsibility), and (2) when society polarizes, treating co-partisans as credible testimonial sources matches local individual Bayesian priors—creating collective disaster from individually understandable trust heuristics, requiring *institutional* norms rather than merely scolding individuals.',
    teachingTakeaway:
      'Partisan fake news exploits the fuzzy gap between asserting and signaling online, turning local trust heuristics into systemic distortion.',
    distractorAnalysis: {
      0: {
        trapName: 'Factual Falsehood',
        whyTempting: 'Platforms try moderation.',
        refutation: 'Rini writes precisely to explain why unverified misinformation scales rapidly.',
      },
      1: {
        trapName: 'Global Online Skepticism',
        whyTempting: 'Distrust online runs high.',
        refutation: 'We depend heavily on credible journalism online; Rini isolates specific *normative ambiguity* traps.',
      },
      3: {
        trapName: 'Non-Belief Absurdity',
        whyTempting: 'Trolling plays a role.',
        refutation: 'Real-world behavior shows partisan stories genuinely shift political beliefs and actions.',
      },
    },
  },
  {
    id: 'epi-q219',
    number: 219,
    tier: 'Advanced',
    subfield: 'Social Epistemology, Testimony & Disagreement',
    topic: 'Nguyen on Epistemic Trust and Cognitive Autonomy',
    sourceAnchor: 'C. Thi Nguyen, "Cognitive Islands and Runaway Echo Chambers" (2018); "Autonomy and Aesthetic Engagement" / Trust literature',
    stem: 'Why does C. Thi Nguyen argue that extreme *epistemic individualism* ("believe nothing on trust; check every scientific fact yourself") is not merely impossible, but actually a dangerous vulnerability exploited by conspiracy echo chambers?',
    options: [
      'Because demanding total self-verification treats vast collaborative expertise as opaque suspicion—leaving the isolated "cognitive island" unable to separate genuine peer-reviewed consensus from slick pseudo-scientific counterfeits designed to flatter "do your own research" autonomy.',
      'Because C. Thi Nguyen argues individual human senses never produce true beliefs.',
      'Because social testimony is infallible whereas personal observation is always illusory.',
      'Because epistemic autonomy requires blindly obeying the first authority figure one meets.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In "Cognitive Islands and Runaway Echo Chambers," Nguyen exposes the trap behind "don’t trust experts, do your own research!": modern knowledge (virology, climate, law) is radically distributed across specialized division of cognitive labor. Pretending a lone individual can verify everything from scratch disconnects her from legitimate epistemic infrastructure—making her an easy target for conspiratorial manipulation dressed up as intellectual independence.',
    teachingTakeaway:
      'Healthy epistemic autonomy doesn’t mean rejecting all testimony ("doing everything yourself"); it means responsibly evaluating *whom* and *which institutions* merit trust.',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Perception Strawman',
        whyTempting: 'Critiquing rugged individualism.',
        refutation: 'Nguyen strongly affirms personal perception inside everyday bounds; he critiques pretending individual inquiry can replace specialized scientific networks.',
      },
      2: {
        trapName: 'Naive Testimony Flip',
        whyTempting: 'Trust is indispensable.',
        refutation: 'Testimony is deeply fallible too—which is why diagnosing trustworthy vs manipulative social structures matters.',
      },
      3: {
        trapName: 'Authoritarian Distortion',
        whyTempting: 'Deference vs autonomy.',
        refutation: 'Nguyen champions *critical, calibrated trust* (checking social-epistemic markers), never blind obedience.',
      },
    },
  },
  {
    id: 'epi-q220',
    number: 220,
    tier: 'Advanced',
    subfield: 'Perception, A Priori & Epistemic Norms',
    topic: 'Peacocke’s Possession Conditions and A Priori Warrant',
    sourceAnchor: 'Christopher Peacocke, A Study of Concepts (1992) & The Realm of Reason (2004)',
    stem: 'How does Christopher Peacocke’s "metasemantics-based" rationalism explain *how* we can have non-empirical a priori justification for basic logical/conceptual truths without invoking mysterious Cartesian intuition faculties?',
    options: [
      'By claiming that all concepts are empirically acquired through conditioning.',
      'By identifying a priori truths with arbitrary social polls of lexicographers.',
      'By arguing that possessing certain concepts (e.g., logical conjunction, bachelor, or truth-preservation) *consists* in finding specific transitions/truths primitively compelling—and the very *correctness-theory* of those concepts guarantees those canonical transitions are truth-preserving.',
      'By abandoning the a priori/a posteriori distinction altogether alongside Quine.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Peacocke anchors apriority in *concept-possession conditions*: to grasp the concept "AND" (conjunction), a thinker must find "P & Q ⊢ P" primitively compelling without intermediate inference. Because the semantic value (truth-table) assigned to "AND" is fixed specifically to make those constitutive possession-conditions valid, the thinker’s transitions are *automatically* truth-conducive—yielding genuine non-empirical *a priori* entitlement without spooky sixth-sense faculties.',
    teachingTakeaway:
      'Peacocke demystifies the a priori: the very rules required to *have* a concept guarantee the truth of the basic inferences defining it.',
    distractorAnalysis: {
      0: {
        trapName: 'Empiricist Collapse',
        whyTempting: 'Psychological concept learning is empirical.',
        refutation: 'Peacocke distinguishes how we *causally acquire* a word in childhood from what makes our *justification* non-empirical once we possess the concept.',
      },
      1: {
        trapName: 'Conventionalist Caricature',
        whyTempting: 'Meaning-truth sounds linguistic.',
        refutation: 'Peacocke stresses concepts are objective abstract Fregean senses whose correctness conditions reflect mind-independent truth, not convention polls.',
      },
      3: {
        trapName: 'Quinean Assimilation',
        whyTempting: 'Both talk about conceptual networks.',
        refutation: 'Peacocke is one of the foremost contemporary *defenders* of the a priori against Quine.',
      },
    },
  },
  {
    id: 'epi-q221',
    number: 221,
    tier: 'Advanced',
    subfield: 'Perception, A Priori & Epistemic Norms',
    topic: 'Burge’s Perceptual Entitlement and Anti-Individualism',
    sourceAnchor: 'Tyler Burge, "Perceptual Entitlement," Philosophy and Phenomenological Research (2003); Origins of Objectivity (2010)',
    stem: 'In Tyler Burge’s theory of *Perceptual Entitlement*, why does an ordinary perceiver (including young children or non-linguistic animals) possess non-inferential epistemic warrant for perceptual beliefs WITHOUT having to understand "reliability," "sense-data," or "I am not dreaming"?',
    options: [
      'Because perceptual entitlement reduces to conscious higher-order reflection on internal evidence.',
      'Because perception’s *constitutive natural/representational function* (via biological perceptual constancies tracking objective physical distal attributes) anchors default non-reflective *entitlement* to trust accurate perceptual representations absent defeaters.',
      'Because children infer external physical objects deductively from Locke’s primary qualities.',
      'Because Burge denies that perception represents objective physical properties.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In "Perceptual Entitlement" and *Origins of Objectivity*, Burge separates *justification* (requiring reasons/conceptual sophistication an agent can articulate) from *entitlement* (epistemic warrant without needing access to reasons!). Because visual systems genuinely evolved/function to represent distal objective properties via *perceptual constancies* (size, color, shape constancy across varying retinal projections), forming perceptual beliefs accordingly carries immediate externalist epistemic entitlement.',
    teachingTakeaway:
      'Burge rescues children and animals from over-intellectualized epistemology: perceptual constancies ground real *entitlement* before reflective self-criticism ever develops.',
    distractorAnalysis: {
      0: {
        trapName: 'Internalist Over-Intellectualization',
        whyTempting: 'Classical foundationalists required self-awareness.',
        refutation: 'Burge specifically criticizes "hyper-intellectualization" in internalist accounts of perception.',
      },
      2: {
        trapName: 'Inferentialist Misreading',
        whyTempting: 'Computational vision computes constancies sub-personally.',
        refutation: 'Sub-personal visual processing isn’t *reasoning* by the child from sense-data premises—so perceptual belief remains *non-inferential*.',
      },
      3: {
        trapName: 'Sensory-Registration Confusion',
        whyTempting: 'Simple organisms merely react to light.',
        refutation: 'Burge draws the exact boundary of *perception* (as opposed to mere sensory registration like plants leaning toward light) at *objective representation* via constancies!',
      },
    },
  },
  {
    id: 'epi-q222',
    number: 222,
    tier: 'Advanced',
    subfield: 'Perception, A Priori & Epistemic Norms',
    topic: 'Doxastic Involuntarism vs. Epistemic Deontology',
    sourceAnchor: 'William Alston, "The Deontological Conception of Epistemic Justification" (1988); Richard Feldman (2000)',
    stem: 'How does William Alston deploy *Doxastic Involuntarism* ("we cannot directly choose to believe p at will, unlike raising our arm") against purely deontological ("duty/blame/permission") accounts of epistemic justification?',
    options: [
      'By claiming that beliefs are completely uninfluenced by reasons or inquiry habits.',
      'By concluding that moral duties apply to beliefs even more strictly than to bodily actions.',
      'By proving that evidentialism requires hypnotizing oneself to believe falsehoods.',
      'By invoking "Ought implies Can": if epistemic justification meant fulfilling intellectual *obligations/duties*, yet believing is normally involuntary given perceived evidence, blaming believers as duty-violators fails unless reduced to *indirect* inquiry duties—pushing Alston away from deontologism toward truth-conducive grounding.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Try right now to believe for a million dollars that the Eiffel Tower is in Tokyo: you can’t directly *will* a belief against clear evidence! Alston argues that since genuine obligations presuppose voluntary control ("ought implies can"), strict deontological justification ("believing responsibly/blamelessly") collapses—or covers only *indirect* influence (gathering evidence carefully)—leaving objective *truth-conduciveness* as the core epistemic norm. (Feldman replies that "role-oughts" like "a good heart ought to pump blood" or epistemic fit don’t require voluntary control.)',
    teachingTakeaway:
      'You can’t decide to believe at will—so if "justified" means "obeying epistemic duty," how can involuntary belief be duty-bound?',
    distractorAnalysis: {
      0: {
        trapName: 'Total Helplessness Strawman',
        whyTempting: 'Involuntarism sounds passive.',
        refutation: 'Alston fully grants we have *indirect voluntary control* over *inquiry* (reading, checking, concentrating); only *direct* belief-formation at will is absent.',
      },
      1: {
        trapName: 'Deontological Endorsement',
        whyTempting: 'Clifford wrote "ethics of belief."',
        refutation: 'Alston is specifically *attacking* deontological justification, not defending it.',
      },
      2: {
        trapName: 'Pragmatic Hypnosis Error',
        whyTempting: 'Self-manipulation shows indirect control.',
        refutation: 'Evidentialism never endorses self-deception; self-hypnosis is an example of *indirect* pragmatic influence.',
      },
    },
  },
  {
    id: 'epi-q223',
    number: 223,
    tier: 'Advanced',
    subfield: 'Perception, A Priori & Epistemic Norms',
    topic: 'Shah and Velleman’s Transparency of Belief',
    sourceAnchor: 'Nishi Shah and J. David Velleman, "Doxastic Deliberation," Philosophical Review (2005)',
    stem: 'In Nishi Shah and J. David Velleman’s analysis of "transparency" in doxastic deliberation ("Should I believe that p?"), what reveals that truth is constitutively normative for belief—and not merely a contingent goal we happen to care about?',
    options: [
      'When explicitly deliberating whether to believe p, the question "Shall I believe p?" collapses immediately and transparently into "Is p true?"—meaning pragmatic bribes ("Believing p will win $1M") cannot coherently figure as deliberative reasons inside first-person belief-formation.',
      'Because conscious introspection always transparently reveals whether our beliefs are true.',
      'Because humans deliberately weigh financial incentives before forming every perceptual belief.',
      'Because imaginary daydreams obey the exact same truth-norm as belief.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Borrowing Gareth Evans’s transparency observation ("Do I believe there will be a third world war?" pushes you to look outward at geopolitics, not inward at your mind!), Shah & Velleman explain *doxastic deliberation*: unlike imagining or hoping (where "imagine p for $100" works cleanly), conscious deliberation "whether to believe p" is *constitutively* governed by the aim of truth—so pragmatic reasons drop out as non-reasons from the deliberative standpoint.',
    teachingTakeaway:
      'Transparency explains why "believe p for $1M" fails from the inside: asking whether to *believe* p automatically forces you to ask whether p is *true*.',
    distractorAnalysis: {
      1: {
        trapName: 'Cartesian Luminosity Confusion',
        whyTempting: '"Transparency" sounds like infallibility.',
        refutation: 'Transparency here means "asking whether to believe p goes straight through to whether p is true"—not infallible access to truth.',
      },
      2: {
        trapName: 'Anti-Transparency Absurdity',
        whyTempting: 'Pascalian motives tempt people.',
        refutation: 'Shah & Velleman argue the exact opposite: pragmatic bribes *cannot* serve directly inside first-person doxastic deliberation.',
      },
      3: {
        trapName: 'Attitude Collapse',
        whyTempting: 'Imagining, supposing, and believing all take propositions.',
        refutation: 'Imagining and assuming *aren’t* transparent to truth-checks—making belief distinctively truth-constituted.',
      },
    },
  },
  {
    id: 'epi-q224',
    number: 224,
    tier: 'Expert',
    subfield: 'Classical & Pramana Epistemology',
    topic: 'Gaṅgeśa’s Vyāptigrahopāya (Grasping Universal Concomitance)',
    sourceAnchor: 'Gaṅgeśa, Tattvacintāmaṇi, Anumānakhaṇḍa (Vyāptigrahopāya section, c. 1320 CE)',
    stem: 'In the *Vyāptigrahopāya* of Gaṅgeśa’s *Tattvacintāmaṇi*, why does Navya-Nyāya reject the simple empiricist view that *bhūyodarśana* (mere repeated observation of smoke with fire) suffices to establish *vyāpti* (universal invariable concomitance)?',
    options: [
      'Because Navya-Nyāya rejects inference altogether in favor of Cārvāka perception-only empiricism.',
      'Because smoke and fire never co-occur in the physical world outside kitchens.',
      'Because Gaṅgeśa treats vyāpti as a purely syntactic tautology independent of experience.',
      'Because repeated positive observation still leaves open suspicion of an unperceived hidden qualifier (*upādhi*, like wet fuel!)—so grasping *vyāpti* requires positive/negative observation (*sahacāradarśana* + absence of counterexample) reinforced by *tarka* (reductio of doubt) and/or *sāmānyalakṣaṇa* perception of the universal class.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Gaṅgeśa anticipates Goodman/Hume on finite induction: seeing 1,000 smoky fires never by itself eliminates an *upādhi* (e.g., "where fire, there smoke" fails because smoke only accompanies *wet-fuel* fire!). Hence *vyāptigraha* combines observed invariable co-presence without known exception (*vyabhicārājñāna*), *tarka* neutralizing skeptical doubt about *upādhis*, and—for Navya-Nyāya orthodoxy—extraordinary perception via the universal (*sāmānyalakṣaṇa pratyāsatti*).',
    teachingTakeaway:
      'Navya-Nyāya avoids blind induction: *sahacāra* (observation) + absence of *vyabhicāra* (counterexample) + *tarka* (doubt-clearing) + universal-contact yield robust *vyāpti*.',
    distractorAnalysis: {
      0: {
        trapName: 'Cārvāka Inversion',
        whyTempting: 'Cārvāka critiques bhūyodarśana similarly!',
        refutation: 'Gaṅgeśa cites the Cārvāka objection specifically to *answer* it and vindicate inference (*anumāna*).',
      },
      1: {
        trapName: 'Empirical Nonsense',
        whyTempting: 'Kitchens are stock Nyāya examples (*mahānasa*).',
        refutation: 'Smoke and fire obviously co-occur in kitchens, forest fires, etc.',
      },
      2: {
        trapName: 'Formalist Misreading',
        whyTempting: 'Navya-Nyāya uses technical formal jargon.',
        refutation: 'Vyāpti remains a real-world metaphysical/causal relation discovered empirically with rational checks.',
      },
    },
  },
  {
    id: 'epi-q225',
    number: 225,
    tier: 'Expert',
    subfield: 'Classical & Pramana Epistemology',
    topic: 'Śāntarakṣita and Kamalaśīla vs. Mīmāṃsā on Intrinsic vs. Extrinsic Validity',
    sourceAnchor: 'Śāntarakṣita, Tattvasaṅgraha & Kamalaśīla, Pañjikā (vv. 2811–3123)',
    stem: 'In the classical Indian four-matrix debate over whether truth (*prāmāṇya*) and falsity (*aprāmāṇya*) are intrinsic (*svataḥ*) or extrinsic (*parataḥ*), what distinct "both-extrinsic" position do Buddhists (like Śāntarakṣita/Kamalaśīla) and Nyāya defend against Mīmāṃsā—and how do Buddhists still differ from Nyāya on *abhyāsadaśā* (familiar cases)?',
    options: [
      'Buddhists hold both validity and invalidity are intrinsic (svataḥ), whereas Nyāya holds validity is intrinsic only.',
      'Buddhists and Nyāya both reject *svataḥ* validity at origination/ascertainment (holding *parataḥ prāmāṇya*: first-time cognitions require external verification—via *arthakriyā* practical causal efficacy for Buddhists, or *pravṛttisāmarthya* / inferential check for Nyāya), though Dharmakīrti allows familiar (*abhyāsadaśā*) habitual cognitions to feel self-confirming pragmatically.',
      'Buddhists rely purely on Vedic authority to confirm validity extrinsically.',
      'Nyāya holds falsity is always intrinsic while truth is unknowable.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Mādhava’s *Sarvadarśanasaṃgraha* maps the famous fourfold typology: Sāṅkhya (both *svataḥ*); Mīmāṃsā (validity *svataḥ*, invalidity *parataḥ*); Nyāya (both *parataḥ* via confirming inference); Buddhists (validity and invalidity *parataḥ* in unfamiliar cases—ascertained by *arthakriyā*, i.e., reaching water that actually quenches thirst!—while allowing *svataḥ* habit in thoroughly repeated *abhyāsadaśā* contexts, or *svataḥ aprāmāṇya* / *parataḥ prāmāṇya* in some readings).',
    teachingTakeaway:
      'Against Mīmāṃsā defaultism, Nyāya and Buddhists insist truth-checking is *extrinsic* (parataḥ): practical success (*arthakriyā*) and confirming evidence separate mirage from real water.',
    distractorAnalysis: {
      0: {
        trapName: 'Sāṅkhya Swap',
        whyTempting: 'Sāṅkhya sits at one pole of the fourfold matrix.',
        refutation: 'Both *svataḥ* (intrinsic validity AND intrinsic invalidity via *satkāryavāda*) is classical *Sāṅkhya*, not Buddhism.',
      },
      2: {
        trapName: 'Vedic Confusion',
        whyTempting: 'Mīmāṃsā defended svataḥ prāmāṇya *to protect* the Veda.',
        refutation: 'Buddhists explicitly reject Vedic authority and mock Mīmāṃsā’s intrinsic validity.',
      },
      3: {
        trapName: 'Asymmetric Inversion',
        whyTempting: 'Mīmāṃsā is asymmetric (svataḥ/parataḥ).',
        refutation: 'Nyāya is *symmetric* (both truth and falsity are *parataḥ*—both causally and epistemically).',
      },
    },
  },
  {
    id: 'epi-q226',
    number: 226,
    tier: 'Expert',
    subfield: 'Classical & Pramana Epistemology',
    topic: 'Sextus’s Diallelus (The Criterion Wheel Argument)',
    sourceAnchor: 'Sextus Empiricus, Outlines of Pyrrhonism II.18–21; Against the Logicians I (M VII)',
    stem: 'How does Sextus Empiricus’s *Diallelus* ("Wheel" / Problem of the Criterion) in *Outlines of Pyrrhonism* Book II dismantle any dogmatist attempt to verify a proposed Criterion of Truth (whether Stoic cognitive impressions, Epicurean sensations, or rationalist axioms)?',
    options: [
      'He proves empirically that all human eyes have optical blind spots.',
      'To settle competing disputes about *what the true Criterion is*, any proposed criterion must itself be certified by a criterion—forcing either an unproven arbitrary assumption, an infinite regress of meta-criteria, or a vicious circle (using the disputed criterion to certify itself, or using true instances to pick the criterion while needing the criterion to recognize true instances!).',
      'He accepts that Stoic cataleptic impressions escape the wheel by self-evidence.',
      'He proves that mathematical deduction requires a criterion but sensory observation does not.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Later revived by Roderick Chisholm as the "Problem of the Criterion" (Particularism vs Methodism), Sextus’s *Diallelus* (Outlines II.20) traps any foundational epistemology: if you claim X is the Criterion of Truth, either (a) X has no criterion justifying it (bare unproven assertion), or (b) X is justified by criterion Y (regress, or if Y=X, circular Wheel!). Notice both *Criterion → Particular Truths* and *Particular Truths → Criterion* spin in the exact same Diallelus!',
    teachingTakeaway:
      'Sextus’s Diallelus is the ancestor of Chisholm’s Problem of the Criterion: you can’t pick the right ruler without already knowing what’s measured, nor measure without a ruler.',
    distractorAnalysis: {
      0: {
        trapName: 'Empirical Mode Swap',
        whyTempting: 'The Ten Modes of Aenesidemus cite eye variations.',
        refutation: 'The *Diallelus* is a pure logical-structural dilemma about criteria, independent of physiology.',
      },
      2: {
        trapName: 'Stoic Capitulation',
        whyTempting: 'Zeno and Chrysippus claimed cataleptic impressions are self-warranting.',
        refutation: 'Sextus targets Stoic cataleptic impressions specifically as a circular/unproven dogmatism.',
      },
      3: {
        trapName: 'Scope Restriction',
        whyTempting: 'Rationalists vs empiricists argue over which faculty wins.',
        refutation: 'Sextus applies the Diallelus *universally* across sense, intellect, and combined criteria.',
      },
    },
  },
  {
    id: 'epi-q227',
    number: 227,
    tier: 'Expert',
    subfield: 'Justification & Epistemic Architecture',
    topic: 'Horowitz’s Critique of Epistemic Akrasia and Level-Splitting',
    sourceAnchor: 'Sophie Horowitz, "Epistemic Akrasia," Noûs (2014)',
    stem: 'Against "level-splitting" responses to higher-order evidence (which claim you can rationally believe p *while* believing your belief in p is unsupported/irrational), how does Sophie Horowitz argue that epistemic akrasia generates "patently irrational combinations" of epistemic and practical behavior?',
    options: [
      'A level-splitting akratic agent in a "sleepy detective" case would rationally commit both to trusting p in action/betting AND simultaneously betting against her own reliability—or refusing to trust her own evidence for future similar cases despite claiming p is true right now, exposing internal incoherence.',
      'Horowitz argues epistemic akrasia is impossible solely because humans lack second-order beliefs.',
      'Horowitz defends epistemic akrasia as the ideal norm of Bayesian updating.',
      'Horowitz claims higher-order evidence about sleepiness always raises first-order confidence.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In "Epistemic Akrasia" (2014), Horowitz constructs her famous "Sleepy Detective" case (Sam solved a case accurately after 30 hours awake, yet learns a colleague says tired detectives make errors 90% of the time). If level-splitting allowed Sam to rationally keep high credence in "Lucy is the thief" while also believing "My credence in Lucy is irrational," Sam would treat one set of bets/explanations as good and simultaneously endorse treating his own judgment as garbage—violating fundamental coherence between first-order and higher-order norms ("Non-Akrasia").',
    teachingTakeaway:
      'Horowitz shows level-splitting breaks practical and predictive unity: you can’t coherently treat your own conclusion as true while simultaneously disowning your reasons for reaching it.',
    distractorAnalysis: {
      1: {
        trapName: 'Psychological Impossibility Error',
        whyTempting: 'Moore-paradoxical beliefs are hard to hold.',
        refutation: 'Horowitz focuses on *normative irrationality* ("even if someone holds it, it is patently irrational"), not psychological impossibility.',
      },
      2: {
        trapName: 'Polarity Reversal',
        whyTempting: 'Lasonen-Aarnio defends level-splitting.',
        refutation: 'Horowitz *attacks* epistemic akrasia and level-splitting fiercely.',
      },
      3: {
        trapName: 'Wrong Direction',
        whyTempting: 'Sleepiness lowers reliability.',
        refutation: 'Higher-order evidence of impairment obviously exerts downward pressure on confidence.',
      },
    },
  },
  {
    id: 'epi-q228',
    number: 228,
    tier: 'Expert',
    subfield: 'Justification & Epistemic Architecture',
    topic: 'Titelbaum’s Fixed Point Thesis',
    sourceAnchor: 'Michael Titelbaum, "Rationality’s Fixed Point (or: In Defense of Right Reason)" (2015)',
    stem: 'What is Michael Titelbaum’s "Fixed Point Thesis" regarding ideal epistemic rationality and mistakes about rationality itself?',
    options: [
      'That every empirical experiment converges to credence 0.5 in the long run.',
      'That rational agents can legitimately disagree forever about basic deductive logic.',
      'That higher-order evidence about peer disagreement always mandates splitting credences 50/50 even on clear arithmetic.',
      'That the norms of rationality themselves are *a priori fixed points*: no rational state can simultaneously endorse a false belief about what rationality requires of one’s current evidence ("mistakes about rationality are always themselves rational failures")—blocking extreme higher-order self-defeat.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Titelbaum distinguishes mistakes about *empirical contingent facts* (e.g., whether you took a sleepiness pill—rational errors can happen when misled empirically) from mistakes about *what rationality requires given your evidence* (norms of rationality). Because rational principles are non-contingent a priori truths accessible to reason, Titelbaum’s Fixed Point Thesis denies that an agent can ever be *rationally required* to hold a false belief about what rationality requires—putting hard bounds on Conciliationism when a peer irrationally denies obvious rules!',
    teachingTakeaway:
      'Titelbaum’s Fixed Point Thesis draws a sharp line: empirical evidence can rationally fool you about the world, never about the a priori rules of rationality itself.',
    distractorAnalysis: {
      0: {
        trapName: 'Indifference Confusion',
        whyTempting: '"Fixed point" sounds mathematical.',
        refutation: 'Fixed point here means normative self-consistency: rationality never endorses misdescribing rationality.',
      },
      1: {
        trapName: 'Permissivism Import',
        whyTempting: 'Anti-uniqueness views allow multiple priors.',
        refutation: 'Titelbaum actually constrains permissive drift with a strict fixed-point boundary around rationality’s own laws.',
      },
      2: {
        trapName: 'Conciliationist Inversion',
        whyTempting: 'Elga worried about self-defeat in conciliationism.',
        refutation: 'Titelbaum uses the Fixed Point Thesis to *critique* naive unconditional conciliationism when peers make irrational errors about norms!',
      },
    },
  },
  {
    id: 'epi-q229',
    number: 229,
    tier: 'Expert',
    subfield: 'Justification & Epistemic Architecture',
    topic: 'Cohen’s Problem of Easy Knowledge via Closure',
    sourceAnchor: 'Stewart Cohen, "Basic Knowledge and the Problem of Easy Knowledge," Philosophy and Phenomenological Research (2002)',
    stem: 'In Stewart Cohen’s "Red Table" case, you look at a table, it looks red, and (under Reliabilism or Pryor’s Dogmatism) you gain basic knowledge "The table is red" without checking the overhead lighting first. Why does Cohen argue combining *Basic Knowledge* with *Epistemic Closure* generates an absurd "Problem of Easy Knowledge"?',
    options: [
      'Because Closure fails on color predicates like "red."',
      'Because Reliabilism forbids trusting red visual perceptions unless checked with touch.',
      'Because once you know "The table is red" directly by glancing, you can trivially deduce via Closure "It’s NOT a white table illuminated by tricky red lights"—gaining cheap knowledge that your eyesight isn’t being tricked *just by glancing*, without ever checking the lightbulbs!',
      'Because Easy Knowledge proves that tables are mind-dependent sense-data.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Cohen distinguishes two absurd routes to Easy Knowledge: (1) *Bootstrapping* via induction (Vogel’s Roxanne) and (2) *Closure* from basic knowledge! If basic knowledge doesn’t require first ruling out trick lighting, yet you know "Red table ⊢ Not white table lit red," Closure magically delivers "The lighting isn’t tricky red light" on the spot—even though intuitively looking at a red-looking surface gives zero reason to rule out red spotlights!',
    teachingTakeaway:
      'Basic Knowledge + Closure breeds Easy Knowledge: if glancing lets you know the wall is red, Closure lets you deduce away trick spotlights for free.',
    distractorAnalysis: {
      0: {
        trapName: 'Predicate Restriction Error',
        whyTempting: 'Colors are tricky.',
        refutation: 'The same Easy Knowledge structure arises for shapes, gauges, and BIVs alike.',
      },
      1: {
        trapName: 'Anti-Basic Assumption',
        whyTempting: 'Rejecting basic knowledge stops Easy Knowledge.',
        refutation: 'Standard reliabilists and dogmatists *embrace* basic perceptual knowledge—which is precisely why Cohen’s dilemma bites them!',
      },
      3: {
        trapName: 'Idealist Leap',
        whyTempting: 'Color appearances depend on light.',
        refutation: 'The table is genuinely red or white mind-independently; the issue is *epistemic priority* of ruling out illusion.',
      },
    },
  },
  {
    id: 'epi-q230',
    number: 230,
    tier: 'Expert',
    subfield: 'Gettier, Luck & Modal Epistemology',
    topic: 'Kripke’s Red Barn vs. Fake Barn Contrast',
    sourceAnchor: 'Saul Kripke, "Nozick on Knowledge" in Philosophical Troubles (2011)',
    stem: 'In Saul Kripke’s famous Red Barn counterexample to Nozick, Henry drives through Fake Barn County where *all* fake facades are green—except red barn facades cannot be built, so the ONE real barn he looks at is bright red! Henry forms two beliefs: (A) "There is a barn" and (B) "There is a red barn." What devastating paradox does this create for Nozick’s Sensitivity account?',
    options: [
      'Henry knows both (A) and (B) cleanly under Sensitivity.',
      'Henry’s specific belief (B) "There is a red barn" *satisfies* Sensitivity (since fake red barns can’t be built, if there weren’t a red barn he wouldn’t think so!), while his weaker entailed belief (A) "There is a barn" *violates* Sensitivity (if that real barn vanished, a green fake barn might be there instead!)—predicting Henry knows "There is a red barn" without knowing "There is a barn"!',
      'Kripke uses the Red Barn to defend Sensitivity’s rejection of Closure.',
      'Red Barns prove that color perception is always safer than shape perception.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Kripke’s Red Barn case destroys Nozick’s Sensitivity from within: (B) "There is a red barn" is *sensitive* because the closest ~B world removes the red barn (no fake red barns exist, so Henry wouldn’t see red!). Yet (A) "There is a barn" is *insensitive* because the closest ~A world replaces the real barn with a fake green facade—and Henry can’t tell fakes from real barns! Accepting K("red barn") while denying K("barn") is an intolerable "abominable conjunction" violating even trivial conjunctive elimination.',
    teachingTakeaway:
      'Kripke’s Red Barn turns Sensitivity inside out: knowing "red barn" without knowing "barn" breaks even the simplest conjunction-elimination closure.',
    distractorAnalysis: {
      0: {
        trapName: 'Closure-Preserving Error',
        whyTempting: 'Normally knowing red barn gives knowing barn.',
        refutation: 'Under Nozick’s Sensitivity formula, (B) passes while (A) fails!',
      },
      2: {
        trapName: 'Polarity Error',
        whyTempting: 'Nozick accepted losing closure against BIVs.',
        refutation: 'While Nozick swallowed losing closure on "hands → ~BIV," even Nozickians recoil at losing closure on "red barn → barn"!',
      },
      3: {
        trapName: 'Color Superiority Myth',
        whyTempting: 'Red saves Sensitivity here.',
        refutation: 'It’s purely the *stipulated modal fact* that fake red barns don’t exist, not an intrinsic feature of red perception.',
      },
    },
  },
  {
    id: 'epi-q231',
    number: 231,
    tier: 'Expert',
    subfield: 'Gettier, Luck & Modal Epistemology',
    topic: 'Williamson’s Margin-for-Error Semantics for Safety',
    sourceAnchor: 'Timothy Williamson, Knowledge and Its Limits, chs. 5 & 8 (2000)',
    stem: 'In Timothy Williamson’s epistemic logic of Margin-for-Error principles (modeling Safety on metric spaces of worlds/situations), why does Safety preserve *single-premise* deductive closure fairly well while failing **KK** ("if you know p, you know you know p") and multi-premise aggregation?',
    options: [
      'Because knowing p at world w requires p to hold throughout a neighborhood radius d around w (w’ within d of w); therefore if p holds in that radius, any single consequence q entailed by p also holds throughout that same radius (preserving single-premise closure), YET knowing p holds within distance d of w does NOT guarantee it holds within distance 2d of w (breaking KK iteration)!',
      'Because Williamson rejects classical Modus Ponens in epistemic logic.',
      'Because Safety requires infinite computational memory in every agent.',
      'Because KK implies Cartesian omniscience about history.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Williamson’s Margin-for-Error semantics gives precise topological geometry to Safety: K(p) holds at x iff p holds at all points within margin ε of x. Single-premise deduction (p ⊢ q) cleanly keeps the exact same ε-ball (preserving single-premise closure), whereas K(K(p)) demands p hold across a *doubled* 2ε-ball—explaining why KK fails in Sorites/threshold cases like "Unmarked Clock" or "Seeing the Tree Height" (and why aggregating many tiny margins risks failure under multi-premise closure)!',
    teachingTakeaway:
      'Margin-for-Error gives Safety exact modal geometry: one ε-margin keeps single-premise deductions safe, while iterating KK doubles the margin and fails.',
    distractorAnalysis: {
      1: {
        trapName: 'Non-Classical Logic Swap',
        whyTempting: 'Multi-premise issues look non-classical.',
        refutation: 'Williamson’s epistemic logic is thoroughly classical regarding propositional entailment.',
      },
      2: {
        trapName: 'Resource Boundedness Confusion',
        whyTempting: 'Multi-premise closure worries finite minds.',
        refutation: 'Margin-for-error breakdowns occur even for *ideally fast* agents due purely to perceptual finite resolution.',
      },
      3: {
        trapName: 'Historical Scope Error',
        whyTempting: 'KK is an S4 modal axiom.',
        refutation: 'KK concerns *iterated self-knowledge* of what you already know, not omniscient history recall.',
      },
    },
  },
  {
    id: 'epi-q232',
    number: 232,
    tier: 'Expert',
    subfield: 'Gettier, Luck & Modal Epistemology',
    topic: 'Beddor & Pavese on Practical Adequacy and Modal Safety',
    sourceAnchor: 'Bob Beddor and Carlotta Pavese, "Modal Virtue Epistemology," Philosophy and Phenomenological Research (2020)',
    stem: 'How do Bob Beddor and Carlotta Pavese’s "Modal Virtue Epistemology" (and skill-based *Practical Adequacy*) bridge the long-standing gap between modal Safety accounts and Sosa’s competence-based Virtue Epistemology?',
    options: [
      'By abandoning both modal worlds and cognitive skills in favor of pure coherentism.',
      'By arguing that modal Safety itself fails unless cognitive competence is replaced with lucky guessing.',
      'By analyzing epistemic *competence/skill* modally in terms of *normic/practical adequacy*—performing reliably across a broad counterfactual set of normal/relevant circumstances—so that apt skill and modal robustness across close worlds become unified rather than ad-hoc separate clauses.',
      'By reducing all knowledge-that to physical athletic skill without truth conditions.',
    ],
    correctIndex: 2,
    correctExplanation:
      'While Pritchard’s hybrid glued Safety + Ability together externally, Beddor & Pavese unify them from the inside: what *makes* a cognitive disposition a genuine skill/competence (in Sosa’s sense or Pavese’s skill theory) is modal robustness across a weighted range of close/normal counterfactual situations (*practical adequacy*). Thus true belief manifests competence *just when* skill-based modal safety obtains across relevant conditions!',
    teachingTakeaway:
      'Modal Virtue Epistemology stops bolting Safety onto Virtue from the outside and instead analyzes epistemic skill itself via modal robustness.',
    distractorAnalysis: {
      0: {
        trapName: 'Coherentist Misattribution',
        whyTempting: 'Alternative architectures exist.',
        refutation: 'Beddor & Pavese build squarely on *both* modal semantics and virtue epistemology.',
      },
      1: {
        trapName: 'Luck Inversion',
        whyTempting: 'Skill contrasts with luck.',
        refutation: 'They preserve anti-luck modal robustness right inside the definition of skill.',
      },
      3: {
        trapName: 'Anti-Factive Caricature',
        whyTempting: 'Skill isn’t always propositional.',
        refutation: 'Epistemic success still strictly requires *truth* (accuracy) of the resulting belief.',
      },
    },
  },
  {
    id: 'epi-q233',
    number: 233,
    tier: 'Expert',
    subfield: 'Skepticism, Closure & Contextualism',
    topic: 'Hawthorne and Lasonen-Aarnio on Knowledge and Objective Chance',
    sourceAnchor: 'John Hawthorne and Maria Lasonen-Aarnio, "Knowledge and Objective Chance" (2009)',
    stem: 'How do John Hawthorne and Maria Lasonen-Aarnio expose a deep clash between *statistical high objective chance* and *modal Safety* in quantum/chancy settings?',
    options: [
      'By proving that quantum mechanics confirms Cartesian Evil Demon skepticism.',
      'If a quantum device flips 100 independent coins with 99.999% cumulative chance of NOT landing all-heads—or you look at a lottery where a macro-outcome has tiny chancy probability of flipping in close physical worlds—simple modal closeness ("how easily could it happen physically?") conflicts with our intuition that high-probability scientific predictions count as knowledge while lotteries do not!',
      'By denying that objective chances exist anywhere in statistical mechanics.',
      'By arguing that modal Safety guarantees 100% chance in deterministic worlds only.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In chancy physics (quantum mechanics / statistical mechanics), almost *any* improbable fluctuation—even all air molecules rushing to one side of a room, or a quantum radioactive atom decaying in the next second—has a non-zero objective chance while physically requiring *zero* disruption of laws or macroscopic setup! Thus, if "easily could have been false" tracks objective micro-physical similarity, *chancy knowledge* collapses—forcing epistemologists to examine how modal closeness diverges from bare chancy possibility.',
    teachingTakeaway:
      'Quantum indeterminism challenges simple "close-world" Safety: physically effortless micro-fluctuations make almost any empirical future belief technically "close" to falsity!',
    distractorAnalysis: {
      0: {
        trapName: 'Quantum Skepticism Myth',
        whyTempting: 'Quantum uncertainty gets mystified.',
        refutation: 'Hawthorne & Lasonen-Aarnio use quantum chance to test *modal safety conditions*, not validate Cartesian demons.',
      },
      2: {
        trapName: 'Determinist Denial',
        whyTempting: 'Determinism simplifies chance.',
        refutation: 'Their paper specifically takes genuine *objective indeterministic chance* seriously.',
      },
      3: {
        trapName: 'Deterministic Scope Error',
        whyTempting: 'Determinism fixes future worlds.',
        refutation: 'Even under determinism, initial-condition micro-sensitivity raises analogous lottery puzzles.',
      },
    },
  },
  {
    id: 'epi-q234',
    number: 234,
    tier: 'Expert',
    subfield: 'Skepticism, Closure & Contextualism',
    topic: 'DeRose’s Rule of Sensitivity in Contextualism',
    sourceAnchor: 'Keith DeRose, "Solving the Skeptical Problem," Philosophical Review (1995)',
    stem: 'Unlike Robert Nozick—who abandoned Epistemic Closure to explain why we know "I have hands" yet don’t know "I’m not a BIV"—how does Keith DeRose’s Contextualism explain the *persuasive power* of skepticism while keeping Epistemic Closure 100% intact?',
    options: [
      'DeRose denies that BIV worlds are logically possible.',
      'DeRose accepts Nozick’s Sensitivity as an absolute, context-invariant necessary condition for all knowledge.',
      'DeRose argues nobody can ever understand skeptical arguments.',
      'Through the *Rule of Sensitivity*: when a conversationalist raises a skeptical possibility like BIV, the conversational standards for "knows" automatically expand outward until the speaker’s belief about ~BIV (and consequently "I have hands" too!) would have to be sensitive—so within that raised context, *both* knowledge claims turn false together, preserving Closure!',
    ],
    correctIndex: 3,
    correctExplanation:
      'DeRose preserves Closure AND explains why Skeptical Premise 1 ("You don’t know you’re not a BIV") grips us so violently: the *Rule of Sensitivity* says asserting or denying "S knows q" tends to push the context’s sphere of epistemically relevant worlds out far enough to include the nearest ~q-world. Raising "you aren’t a BIV" pulls BIV-worlds into relevance, killing "I know ~BIV" AND "I know I have hands" simultaneously in that high context—while leaving everyday low-standard claims ("I know I have hands") completely true in normal life!',
    teachingTakeaway:
      'DeRose turns Sensitivity from a Closure-breaker into a *conversational standard-elevator*—saving Closure inside every single context.',
    distractorAnalysis: {
      0: {
        trapName: 'Semantic Externalist Confabulation',
        whyTempting: 'Putnam’s semantic externalism argued "I am a BIV" is self-refuting.',
        refutation: 'Putnam’s semantic anti-BIV move is different from DeRose’s conversational Rule of Sensitivity.',
      },
      1: {
        trapName: 'Invariantist Misattribution',
        whyTempting: 'Sensitivity is right in the name "Rule of Sensitivity."',
        refutation: 'DeRose explicitly rejects treating Sensitivity as a context-invariant condition (remember Vogel’s Garbage Chute!).',
      },
      2: {
        trapName: 'Dismissive Absurdity',
        whyTempting: 'Mooreans sound blunt.',
        refutation: 'DeRose deeply respects skeptical intuition—calling it "Solving the Skeptical Problem" because it explains *why* skepticism feels intuitively compelling.',
      },
    },
  },
  {
    id: 'epi-q235',
    number: 235,
    tier: 'Expert',
    subfield: 'Skepticism, Closure & Contextualism',
    topic: 'Coliva’s Extended Rationality vs. Pritchard’s Hinge Commitment',
    sourceAnchor: 'Annalisa Coliva, Extended Rationality (2015); Duncan Pritchard, Epistemic Angst (2015)',
    stem: 'Both Annalisa Coliva and Duncan Pritchard develop neo-Wittgensteinian "hinge epistemologies," yet they disagree sharply on the *epistemic status* of hinges like "There is an external world." How does Coliva’s "Extended Rationality" differ from Pritchard’s "non-epistemic" view?',
    options: [
      'Coliva argues hinges *are* epistemically rational (via *constitutive* "extended rationality": accepting them isn’t evidentially justified, yet is *constitutively* required for participating in epistemic justification at all—whereas denying them is irrational), whereas Pritchard insists hinge commitments are *arational* visceral attitudes completely outside epistemic rationality.',
      'Coliva treats hinges as inductive scientific hypotheses confirmed by telescopes, whereas Pritchard treats them as analytic tautologies.',
      'Pritchard argues hinges constitute Cartesian infallible knowledge, whereas Coliva endorses global skepticism.',
      'Coliva restricts hinges strictly to arithmetic, whereas Pritchard restricts hinges to testimony.',
    ],
    correctIndex: 0,
    correctExplanation:
      'This marks the defining divide inside contemporary Hinge Epistemology! Pritchard ("biscopic" view) treats hinge commitments as non-epistemic, *arational* animal-like convictions—outside the domain of epistemic evaluation altogether (so Closure doesn’t apply). Coliva’s *Extended Rationality* counters that accepting foundational hinges IS *epistemically rational* (not arational!)—not because we have evidence for them, but because *constitutive* epistemic rationality embraces both evidence-grounded beliefs AND the ungrounded assumptions required for evidence-giving to make sense.',
    teachingTakeaway:
      'Pritchard puts hinges *outside* epistemic rationality (arational); Coliva widens epistemic rationality itself (*extended rationality*) to include constitutive hinges.',
    distractorAnalysis: {
      1: {
        trapName: 'Empiricist/Positivist Misreading',
        whyTempting: 'Hinges feel empirical or grammatical.',
        refutation: 'Both Coliva and Pritchard explicitly agree hinges are neither ordinary inductive hypotheses nor analytic tautologies.',
      },
      2: {
        trapName: 'Cartesian/Skeptical Inversion',
        whyTempting: 'Terms like "certainty" invite confusion.',
        refutation: 'Both reject Cartesian foundational certainty AND both reject radical skepticism.',
      },
      3: {
        trapName: 'Arbitrary Domain Split',
        whyTempting: 'Examples vary.',
        refutation: 'Both include external-world and perceptual reliability hinges centrally.',
      },
    },
  },
  {
    id: 'epi-q236',
    number: 236,
    tier: 'Expert',
    subfield: 'Virtue & Knowledge-First Epistemology',
    topic: 'Miracchi’s Competence to Know (Direct Knowledge-First Virtue)',
    sourceAnchor: 'Lisa Miracchi, "Competence to Know," Philosophical Studies (2015)',
    stem: 'How does Lisa Miracchi’s "Competence to Know" reshape Virtue Epistemology away from Ernest Sosa’s reductive "apt belief = knowledge" formula?',
    options: [
      'By claiming epistemic competence means never making any mistake even in BIV worlds.',
      'By reducing knowledge entirely to Bayesian credence updating.',
      'By inverting the priority: instead of trying to define knowledge as a true belief produced by a separate truth-aimed competence (which still struggles with Fake Barns and Gettier), Miracchi treats *knowing* as the fundamental manifestation-type of an epistemic competence—where cognitive competences are constitutively *competences to know* (failing to manifest as knowledge in Fake Barns despite producing a true belief).',
      'By returning to pure internalist accessibilism without any competence condition.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Sosa’s reductive AAA framework, hitting truth from competence (aptness) is supposed to *constitute* animal knowledge—which famously stumbles on Fake Barns (where Henry seems perceptually apt yet lacks full knowledge) and Gettier cases. Miracchi’s Direct Knowledge-First Virtue Epistemology draws on philosophy of action: just as a competence to *catch* a ball isn’t just "move hand + ball ends in hand," an epistemic competence is constitutively a *competence to know*, whose manifestation conditions intrinsically incorporate hospitality of the environment.',
    teachingTakeaway:
      'Miracchi’s Knowledge-First Virtue pivot: don’t try to construct knowledge out of competence + truth; define cognitive competences directly *as capacities to know*.',
    distractorAnalysis: {
      0: {
        trapName: 'Infallibilism Distortion',
        whyTempting: 'Competences aim high.',
        refutation: 'Competences remain thoroughly fallible dispositions that can be thwarted by inhospitable environments.',
      },
      1: {
        trapName: 'Bayesian Swap',
        whyTempting: 'Degrees of reliability enter.',
        refutation: 'Miracchi’s framework is non-reductive virtue/knowledge-first metaphysics, not Bayesian formalism.',
      },
      3: {
        trapName: 'Internalist Retreat',
        whyTempting: 'Critiquing Sosa sounds anti-externalist.',
        refutation: 'Miracchi’s Knowledge-First Virtue view is robustly *externalist*, integrating environmental hospitality directly into manifestation conditions.',
      },
    },
  },
  {
    id: 'epi-q237',
    number: 237,
    tier: 'Expert',
    subfield: 'Virtue & Knowledge-First Epistemology',
    topic: 'Williamson on Improbable Knowing',
    sourceAnchor: 'Timothy Williamson, "Improbable Knowing," in Evidentialism and Its Discontents (2011)',
    stem: 'In "Improbable Knowing," Timothy Williamson constructs an unmarked-clock / pointer case where an agent knows the pointer didn’t land at 10° (or knows a proposition despite low *evidential probability* on an anti-luminosity-like higher-order perspective!). What surprising anti-evidentialist moral does Williamson draw?',
    options: [
      'That subjective guesses with 0.01 probability routinely count as knowledge.',
      'That all epistemic probabilities equal either 0 or 1.',
      'That Bayesian updating is deductively inconsistent.',
      'That because our evidence E = K isn’t luminous (we don’t always *know what we know* under margin-for-error!), it is possible to *know* p even when, relative to what is rational to judge about your own evidence/margins, p’s evidential probability looks low—breaking strict internalist coherence between knowledge and high *second-order* probability!',
    ],
    correctIndex: 3,
    correctExplanation:
      'Using his Margin-for-Error unmarked clock model (say the dial is read within ±1 hour), Williamson shows that at clock position x, you *know* the hand is within [x-1, x+1]—meaning by E = K, P(hand in [x-1, x+1] | E) = 1! Yet from *outside* or at the second order, you don’t *know* what your exact evidence E is (anti-luminosity!). Thus an agent can genuinely *know* p while the *higher-order evidential probability* of p on what she knows she knows is surprisingly low—even below 0.5 ("improbable knowing")!',
    teachingTakeaway:
      'When E = K meets Anti-Luminosity, knowledge and second-order rational probability come apart—allowing genuine "improbable knowing" in margin-for-error border zones.',
    distractorAnalysis: {
      0: {
        trapName: 'Lucky-Guess Caricature',
        whyTempting: 'The title "Improbable Knowing" sounds like lucky guessing.',
        refutation: 'In Williamson’s model, first-order P(p | K) is always **1** (since p is in K)! What can be low is the *second-order* probability on K(K) or external priors.',
      },
      1: {
        trapName: 'Binary Collapse',
        whyTempting: 'P(p | E) = 1 for known p.',
        refutation: 'Unknown hypotheses still take continuous probabilities cleanly in (0,1).',
      },
      2: {
        trapName: 'Formal Rejection Error',
        whyTempting: 'Williamson critiques Bayesian internalism.',
        refutation: 'Williamson actively *uses* formal Bayesian conditionalization on K in his models!',
      },
    },
  },
  {
    id: 'epi-q238',
    number: 238,
    tier: 'Expert',
    subfield: 'Virtue & Knowledge-First Epistemology',
    topic: 'Hawthorne and Magidor on Assertion Norms and Lotteries',
    sourceAnchor: 'John Hawthorne and Ofra Magidor, "Reflections on the Epistemic Norm of Assertion" (2018); Timothy Williamson (2000)',
    stem: 'Why do Knowledge-Norm defenders (like Williamson and Hawthorne) treat *Moore-paradoxical assertions* ("It is raining, though I don’t know it is raining") and *lottery assertions* ("Your ticket lost," based purely on 1-in-a-million odds) as twin decisive pillars over mere *Truth* or *High-Probability* norms of assertion?',
    options: [
      'Because nobody ever buys lottery tickets when it rains.',
      'Because a Truth Norm or 0.999-Probability Norm would allow asserting "Your ticket lost!" purely from lottery odds—and a Truth Norm cannot explain why "p, but I don’t know that p" sounds pragmatically incoherent, whereas KNA explains both immediately because asserting p represents yourself as *knowing* p.',
      'Because Moore-paradoxical sentences are logically contradictory propositions.',
      'Because lottery assertions violate Gricean brevity.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Even though "It is raining, and I don’t know it is" is completely *logically consistent* (it’s often true of rain before you look outside!), asserting it sounds absurd—and so does flatly asserting "Your ticket lost!" before the draw despite 99.9999% odds! Why? A mere Truth Norm fails to block 99.9999%-odds lottery assertions or explain why claiming "~I know p" clashes with asserting p; KNA ("assert p only if you know p") unifies both cleanly!',
    teachingTakeaway:
      'Lotteries defeat High-Probability assertion norms; Moore’s paradox defeats bare Truth norms—making the Knowledge Norm of Assertion uniquely unified.',
    distractorAnalysis: {
      0: {
        trapName: 'Nonsense Foil',
        whyTempting: 'None—pure distractor.',
        refutation: 'Rain and lotteries are two separate classic test cases for assertion norms.',
      },
      2: {
        trapName: 'Logical-Contradiction Error',
        whyTempting: 'Moore’s paradox sounds contradictory.',
        refutation: 'The entire puzzle of Moore’s Paradox is that "p & ~K(p)" is *contingently true* and logically consistent, yet *unassertable*!',
      },
      3: {
        trapName: 'Conversational-Style Reduction',
        whyTempting: 'Gricean maxims govern conversation.',
        refutation: 'Saying "Your ticket lost" is concise and helpful if true—the defect is *epistemic lack of knowledge*, not wordiness.',
      },
    },
  },
  {
    id: 'epi-q239',
    number: 239,
    tier: 'Expert',
    subfield: 'Formal & Bayesian Epistemology',
    topic: 'Briggs’s Distorted Reflection and Causal vs. Evidential Updating',
    sourceAnchor: 'R.A. Briggs, "Distorted Reflection," Philosophical Review (2009)',
    stem: 'In R.A. Briggs’s "Distorted Reflection," how do *imaging* (causal/Lewisian) and *conditionalization* (evidential) differ when updating credences on self-locating or bizarre higher-order interventions, and what does Briggs prove about Reflection?',
    options: [
      'When an agent anticipates updating by *imaging* rather than conditionalization—or faces higher-order distortion where conditionalizing on her future self’s credences isn’t partitioned cleanly over world-states—Reflection breaks down systematically, revealing exact structural boundaries between evidential conditionalization and causal/non-Bayesian updating.',
      'Briggs proves that Reflection holds unconditionally even when future selves take amnesia drugs.',
      'Briggs demonstrates that Dutch Book arguments apply exclusively to Causal Decision Theory.',
      'Briggs concludes that Kolmogorov additivity must be replaced with fuzzy logic.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Briggs (2009) analyzes exact formal conditions for Van Fraassen’s Reflection Principle: Reflection holds when your expected future updating rule preserves the conditional structure of evidence partitions (classic Bayesian Conditionalization without memory-loss/noise). Under *imaging* (shifting probability mass from ~E-worlds to their *closest* E-worlds rather than zeroing out and renormalizing) or distorted self-locating memory loss, agents rationally violate Reflection—clarifying how dynamic coherence depends on evidential partitioning.',
    teachingTakeaway:
      'Reflection isn’t universally valid: it tracks specifically *Bayesian evidential conditionalization* across intact memory partitions, failing under imaging or cognitive distortion.',
    distractorAnalysis: {
      1: {
        trapName: 'Unconditional Reflection Myth',
        whyTempting: 'Early Bayesians treated Reflection as universal.',
        refutation: 'Briggs carefully documents systematic *failures* of Reflection under amnesia, distortion, and imaging.',
      },
      2: {
        trapName: 'Decision-Theory Conflation',
        whyTempting: 'Imaging is famous from Causal Decision Theory (Lewis).',
        refutation: 'Dutch Books apply broadly to credence coherence across both evidential and causal frameworks.',
      },
      3: {
        trapName: 'Non-Classical Jump',
        whyTempting: 'Weird updates stretch formal rules.',
        refutation: 'Briggs works strictly inside classical Kolmogorov probability.',
      },
    },
  },
  {
    id: 'epi-q240',
    number: 240,
    tier: 'Expert',
    subfield: 'Formal & Bayesian Epistemology',
    topic: 'Pettigrew’s Accuracy-First Derivation of the Principal Principle',
    sourceAnchor: 'Richard Pettigrew, Accuracy and the Laws of Credence (2016)',
    stem: 'How does Richard Pettigrew extend James Joyce’s Accuracy-First framework to justify David Lewis’s *Principal Principle* (aligning credences with known objective chances) purely from epistemic accuracy without betting arguments?',
    options: [
      'By proving that objective physical chances are identical to subjective opinions.',
      'By invoking an *Expectation/Chance-Dominance* principle: assuming objective chances represent the true world-level aleatory guide, any credence function that fails to match known objective chances (violating the Principal Principle) has strictly *lower chance-expected accuracy* (higher expected Brier inaccuracy) than deferring to the objective chance function itself!',
      'By showing that non-strictly-proper linear scoring rules uniquely favor matching chances.',
      'By assuming every physical event is strictly deterministic with chance 0 or 1.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Lewis treated the Principal Principle as a brute intuitive postulate connecting credence to chance. In *Accuracy and the Laws of Credence*, Pettigrew unifies ALL three core laws of Bayesianism—Probabilism, Conditionalization, AND the Principal Principle—under one roof: under any strictly proper additive epistemic inaccuracy measure (specifically Brier score), a chance distribution Ch uniquely minimizes *expected inaccuracy relative to Ch itself*—so failing to match Ch makes you strictly worse off in chance-expected epistemic accuracy!',
    teachingTakeaway:
      'Pettigrew turns Lewis’s intuitive Principal Principle into a formal theorem of Accuracy-First epistemology.',
    distractorAnalysis: {
      0: {
        trapName: 'Subjectivism Collapse',
        whyTempting: 'Both use [0,1] functions.',
        refutation: 'Pettigrew sharply distinguishes mind-independent objective *chances* from epistemic *credences*.',
      },
      2: {
        trapName: 'Improper Rule Error',
        whyTempting: 'Linear scores are easy to calculate.',
        refutation: 'Linear absolute-error rules fail strict propriety (pushing forecasts to 0 or 1 rather than matching intermediate chances like 0.3!). Only *strictly proper* rules vindicate the Principal Principle.',
      },
      3: {
        trapName: 'Determinist Trap',
        whyTempting: '0 and 1 simplify expectations.',
        refutation: 'The Principal Principle exists specifically for non-trivial *indeterministic* chances strictly between 0 and 1.',
      },
    },
  },
  {
    id: 'epi-q241',
    number: 241,
    tier: 'Expert',
    subfield: 'Formal & Bayesian Epistemology',
    topic: 'Accuracy-First vs. Imprecise Credences (Schoenfield & Mayo-Wilson)',
    sourceAnchor: 'Miriam Schoenfield, "Chilling Out on Epistemic Rationality" (2017); Conor Mayo-Wilson & Gregory Wheeler (2016)',
    stem: 'When evidence is radically sparse or ambiguous (e.g., an unknown mystery coin in an opaque box), many epistemologists advocate *Imprecise Credences* (interval sets of probability functions, like [0.2, 0.8]) instead of sharp arbitrary priors. What sharp challenge do Accuracy-First theorems (like Miriam Schoenfield’s and Seidenfeld/Schervish/Kadane’s) pose to Imprecise Credences?',
    options: [
      'Imprecise credences violate deductive Modus Ponens.',
      'Imprecise credences are identical to objective frequentist chances.',
      'Imprecise credences forbid conditionalizing on scientific experiments.',
      'If epistemic accuracy is scored over sets of probabilities via standard dominance/scoring norms, every imprecise interval can look *strictly dominated* or fail to beat a sharp midpoint—forcing defenders of imprecise credences either to use non-standard set-valued accuracy metrics or distinguish ambiguity-suspension from point-accuracy.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Advocates of Imprecise Credences (Levi, Joyce, Kaplan) argue sharp point-values like 0.5000 pretend precision we lack when evidence is scant ("don’t confuse a fair coin with a mystery coin!"). Yet Schoenfield and Mayo-Wilson & Wheeler uncover a fierce formal tension: under Joyce-style accuracy scoring, any coherent *sharp* point inside or near the interval can outscore or avoid indeterminacy pitfalls, forcing imprecise Bayesians to revise how accuracy-dominance evaluates credal *sets* (e.g., Hurwicz/maximin or "permissible sharpening").',
    teachingTakeaway:
      'Imprecise credences faithfully mirror evidential vagueness ("mystery coin"), yet clash painfully with standard Accuracy-First dominance proofs built for sharp numbers.',
    distractorAnalysis: {
      0: {
        trapName: 'Deductive Misdiagnosis',
        whyTempting: 'Intervals loosen classical binary rules.',
        refutation: 'Imprecise probability represents sets of *fully classical* Kolmogorov functions—so deductive logic holds in every representor.',
      },
      1: {
        trapName: 'Metaphysical Swap',
        whyTempting: 'Indeterminacy exists in both.',
        refutation: 'Imprecise credences express *epistemic* ambiguity about priors/evidence, not physical chance.',
      },
      2: {
        trapName: 'Updating Denial',
        whyTempting: 'Dilation puzzles complicate updating.',
        refutation: 'Imprecise Bayesians update smoothly via element-wise conditionalization across every function in the representor set.',
      },
    },
  },
  {
    id: 'epi-q242',
    number: 242,
    tier: 'Expert',
    subfield: 'Formal & Bayesian Epistemology',
    topic: 'Self-Locating Updating, Double-Halfers, and Dynamic Dutch Books',
    sourceAnchor: 'Frank Arntzenius, "Reflections on Sleeping Beauty," Analysis (2002); Michael Titelbaum, Quitting Certainties (2013)',
    stem: 'In the Sleeping Beauty literature, why did Frank Arntzenius and Christopher Hitchcock show that Lewis’s original *Halfer* (assigning P(Heads)=1/2 on Monday waking, then jumping to P(Heads | Today is Monday) = 2/3) faces a **Diachronic Dutch Book** or updating anomaly—motivating the "Double Halfer" rival?',
    options: [
      'Because Lewisian Halfers assign negative probabilities to Tuesday.',
      'Because Halfers agree Beauty never learns what day it is on Monday.',
      'Because if Beauty begins Sunday with P(Heads)=1/2 and holds P(Heads)=1/2 upon waking Monday before being told it’s Monday, yet shifts to 2/3 when told "Today is Monday" (despite having *anticipated* Monday waking on Sunday!), a bookie can exploit that unmotivated shift from 1/2 to 2/3 unless she drops standard conditionalization ("Double Halfer": staying at 1/2 both on waking AND after learning Monday!).',
      'Because Thirders actually avoid all self-locating beliefs completely.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Look at the Halfer’s wild jump: on Sunday, P(Heads) = 1/2. Upon waking in the dark, Lewis keeps P(Heads) = 1/2 while splitting Tails into 1/4 (Mon) and 1/4 (Tue). Then someone whispers "Today is Monday!" Eliminating (Tails & Tue) leaves 1/2 vs 1/4 → jumping P(Heads) to **2/3**! Yet on Sunday she *already knew* she’d wake Monday! That bizarre violation of Reflection lets a Dutch Book exploit her unless she either goes **Thirder** (1/3 waking → 1/2 when told Monday) OR **Double Halfer** (Meacham/Titelbaum: 1/2 waking AND 1/2 after Monday, revising how centered conditionalization works).',
    teachingTakeaway:
      'Self-locating puzzles reveal a three-way squeeze between *Standard Conditionalization*, *Reflection*, and *No-Update-Without-Uncentered-Evidence*: you cannot keep all three cleanly in Sleeping Beauty.',
    distractorAnalysis: {
      0: {
        trapName: 'Axiom Strawman',
        whyTempting: 'Dutch Books punish broken axioms.',
        refutation: 'Lewisian Halfers keep positive Kolmogorov weights (1/2, 1/4, 1/4); the trouble is *diachronic* updating across centered loss of memory.',
      },
      1: {
        trapName: 'Setup Confusion',
        whyTempting: 'Amnesia obscures the day initially.',
        refutation: 'The exact jump happens *precisely when* she IS told "Today is Monday."',
      },
      3: {
        trapName: 'Thirder Misreading',
        whyTempting: 'Thirders appear simpler dynamically.',
        refutation: 'Thirders (Elga) explicitly *embrace* self-locating probabilities over centered worlds (Heads&Mon, Tails&Mon, Tails&Tue); they don’t eliminate them.',
      },
    },
  },
  {
    id: 'epi-q243',
    number: 243,
    tier: 'Expert',
    subfield: 'Social Epistemology, Testimony & Disagreement',
    topic: 'Credibility Excess as Epistemic Injustice (Davis and Medina)',
    sourceAnchor: 'Emmalon Davis, "Typecasts, Tokens, and Spokespersons," Hypatia (2016); José Medina, "The Relevance of Credibility Excess" (2011)',
    stem: 'Miranda Fricker initially held that only credibility *deficit* constitutes primary testimonial injustice (whereas credibility excess is mostly harmless or even advantageous). How do José Medina and Emmalon Davis refute that asymmetry, showing *credibility excess* itself inflicts distinct epistemic injustices?',
    options: [
      'Medina shows structural credibility excess breeds *epistemic arrogance and insensitivity* in the privileged (and comparative deficits to peers nearby), while Davis shows *compulsory positive stereotypes* ("model minority" / "token spokesperson" credibility excess) confine marginalized speakers to speaking only as group tokens while disregarding their actual individual expertise.',
      'Medina argues credibility excess causes speakers to physically lose their voice.',
      'Davis claims all credibility excesses help marginalized groups equally without any downside.',
      'Both agree with Fricker that credibility excess can never produce epistemic harm.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Medina (2011) notes credibility isn’t an isolated scalar: systematically inflating a dominant speaker’s authority distorts the *comparative* testimonial economy (eroding his humility while shrinking outsiders’ relative credibility). Davis (2016) identifies *identity-prejudicial credibility excess* ("you’re Asian, you must know all the math!" or treating one Black professor as the authoritative *spokesperson* for all Black people)—reducing an individual to an essentialized *typecast/token* rather than respecting her genuine epistemic individuality.',
    teachingTakeaway:
      'Prejudicial *credibility excess* harms knowers too—inflating dominant arrogance and trapping marginalized speakers inside essentialized token roles.',
    distractorAnalysis: {
      1: {
        trapName: 'Literal Voice Distortion',
        whyTempting: 'Silencing metaphors overlap.',
        refutation: 'Medina diagnoses characterological epistemic arrogance and social-comparative distortion, not vocal paralysis.',
      },
      2: {
        trapName: 'Beneficial-Stereotype Fallacy',
        whyTempting: '"Positive" stereotypes feel flattering.',
        refutation: 'Davis’s entire paper exposes how "positive" typecasting inflicts real epistemic containment and tokenizing harm.',
      },
      3: {
        trapName: 'Exact Inversion',
        whyTempting: 'Fricker originally downplayed credibility excess.',
        refutation: 'Both Medina and Davis specifically write to *correct* Fricker’s early asymmetry thesis.',
      },
    },
  },
  {
    id: 'epi-q244',
    number: 244,
    tier: 'Expert',
    subfield: 'Social Epistemology, Testimony & Disagreement',
    topic: 'Epistemic Trespassing (Ballantyne)',
    sourceAnchor: 'Nathan Ballantyne, "Epistemic Trespassing," Mind (2019)',
    stem: 'In Nathan Ballantyne’s analysis of "epistemic trespassing" (e.g., a Nobel-winning physicist pronouncing dogmatically on complex macroeconomic policy or nutritional epidemiology), what makes epistemic trespassing uniquely insidious rather than ordinary lay ignorance?',
    options: [
      'Scientists never hold valid expertise even inside their own home disciplines.',
      'Experts who cross into *hybrid* or foreign fields carry over *transferred authority* (credibility halo) and overconfidence from genuine mastery of Field A—falsely supposing their Field-A methods suffice while lacking Field-B background evidence and unaware of Field-B counterarguments.',
      'Trespassing occurs only when someone illegally enters a university laboratory.',
      'Ballantyne concludes that no philosopher or scientist may ever comment on interdisciplinary topics.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ballantyne defines *epistemic trespassers* as thinkers who have genuine competence to judge evidence in Field A, yet cross boundaries into Field B where they lack competence to assess the relevant evidence or rival theories. Especially dangerous are *hybridized questions* (where Field A touches Field B, e.g., physics meeting policy/philosophy): transferred prestige misleads *both* the public and the expert himself—requiring intellectual humility or genuine cross-field apprenticeship.',
    teachingTakeaway:
      'Epistemic trespassing happens when brilliance in Domain A creates a dangerous halo of false authority and blind spots in Domain B.',
    distractorAnalysis: {
      0: {
        trapName: 'Global Anti-Expert Skepticism',
        whyTempting: 'Critiquing experts sounds populist.',
        refutation: 'Ballantyne deeply respects Field-A expertise; trespassing is a problem precisely *because* expertise is real and domain-specific!',
      },
      2: {
        trapName: 'Literal Property Pun',
        whyTempting: '"Trespassing" is a legal property term.',
        refutation: 'Here it is purely a metaphor for crossing *epistemic competence boundaries*.',
      },
      3: {
        trapName: 'Interdisciplinary Prohibition',
        whyTempting: 'Strict boundaries discourage synthesis.',
        refutation: 'Ballantyne welcomes interdisciplinary work *provided* thinkers do the hard work of acquiring competence (or collaborating deferentially) in the second field.',
      },
    },
  },
  {
    id: 'epi-q245',
    number: 245,
    tier: 'Expert',
    subfield: 'Social Epistemology, Testimony & Disagreement',
    topic: 'Dorst on Rational Polarization',
    sourceAnchor: 'Kevin Dorst, "Rational Polarization," Philosophical Review (2023)',
    stem: 'Usually polarization ("two groups reading the same news article move further *apart*") is blamed on irrational confirmation bias. How does Kevin Dorst prove mathematically that even *ideally rational Bayesian updaters* with shared initial priors can predictably polarize after receiving *ambiguous* evidence?',
    options: [
      'Because Bayesian agents violate conditionalization whenever evidence is emotional.',
      'Because Dorst assumes rational agents hold contradictory deductive beliefs.',
      'When rational agents suffer asymmetric *modesty/uncertainty about their own future rational precision* (bounded rationality where evidence like "ambiguous report" asymmetrically updates self-trust or conditional expectations when one side struggles more to recognize misleading cues), *expected rational updates can diverge* across identical ambiguous streams without violating Bayesian rationality.',
      'Because rational agents must refuse to update on ambiguous newspapers.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Traditional Bayesian theorems (e.g., Blackwell/Aumann) seemed to say rational updaters sharing priors *cannot* expect to move in opposite directions on the same evidence. Dorst (2023) overturns that orthodoxy by modeling *rational modesty / asymmetric recognizability* of evidence: when evidence E is *ambiguous*—meaning an agent who happens to be right recognizes E’s ambiguity clearly whereas an agent leaning the other way misreads E slightly or updates across uncertain evidence-reliability—even perfectly Bayesian updating can yield *predictable rational polarization* ("rationality isn’t enough to prevent polarization").',
    teachingTakeaway:
      'Dorst’s troubling result: you don’t need malice or cognitive bias for communities to polarize; *rational bounded agents* facing ambiguous evidence can diverge purely by Bayesian mechanics.',
    distractorAnalysis: {
      0: {
        trapName: 'Irrationality Assumption',
        whyTempting: 'Polarization normally signals bias.',
        refutation: 'Dorst’s entire theorem assumes agents satisfy exact Bayesian *rational* updating rules.',
      },
      1: {
        trapName: 'Inconsistency Error',
        whyTempting: 'Opposite directions look inconsistent.',
        refutation: 'Each agent’s belief set remains 100% consistent and probabilistically coherent.',
      },
      3: {
        trapName: 'Suspension Mandate',
        whyTempting: 'Ignoring noise sounds safer.',
        refutation: 'Ambiguous evidence still carries probabilistic structure that rational updaters must incorporate.',
      },
    },
  },
  {
    id: 'epi-q246',
    number: 246,
    tier: 'Expert',
    subfield: 'Perception, A Priori & Epistemic Norms',
    topic: 'Pryor on Epistemic Warrant vs. Dialectical Effectiveness in Moore’s Proof',
    sourceAnchor: 'James Pryor, "What’s Wrong with Moore’s Argument?," Philosophical Issues (2004)',
    stem: 'In "What’s Wrong with Moore’s Argument?," why does James Pryor claim G.E. Moore’s famous proof of an external world ("Here is a hand; therefore an external world exists") is *epistemically sound/warranted* even though it is *dialectically ineffective* against a radical skeptic?',
    options: [
      'Because Moorean perceptual beliefs are analytic dictionary definitions.',
      'Because Moore used a second-order inductive track record to convince skeptics.',
      'Because Pryor adopts Wright’s transmission-failure thesis and rejects Moore’s proof completely.',
      'Because having a rational *epistemic justification* (or transmission of warrant from sensory experience of a hand to ~skepticism) does NOT require an argument to *persuade* an opponent who already doubts the premise’s source—dialectical begging-the-question is a conversational defect in debate, not an epistemic defect in personal warrant!',
    ],
    correctIndex: 3,
    correctExplanation:
      'Pryor draws a crucial distinction between *epistemic* soundness (does S gain/possess genuine rational warrant for Q via P?) and *dialectical* effectiveness (will citing P rationally move an interlocutor who actively suspects ~Q?). Against a skeptic who doubts ~BIV, citing "I have hands" fails *dialectically* because she treats ~BIV as unsettled—yet for *you* in normal perception, experience immediately warrants "hands" and transmits warrant cleanly to "~BIV"!',
    teachingTakeaway:
      'An argument can genuinely transmit *epistemic warrant* for you even when it is completely *dialectically useless* for persuading a skeptic.',
    distractorAnalysis: {
      0: {
        trapName: 'Analyticity Error',
        whyTempting: 'Moore was a linguistic/analytic pioneer.',
        refutation: '"Here is a hand" is manifestly contingent empirical knowledge, never analytic.',
      },
      1: {
        trapName: 'Inductive Confusion',
        whyTempting: 'Track records try persuasion.',
        refutation: 'Moore’s proof relies on *immediate* perceptual presentation + single deductive step, not track-record induction.',
      },
      2: {
        trapName: 'Wright Conflation',
        whyTempting: 'Pryor and Wright debated Moore head-to-head in 2002–2004!',
        refutation: 'Wright diagnoses Moore’s flaw as *epistemic transmission failure*; Pryor explicitly *defends* epistemic transmission and locates the flaw purely in *dialectical ineffectiveness*.',
      },
    },
  },
  {
    id: 'epi-q247',
    number: 247,
    tier: 'Expert',
    subfield: 'Perception, A Priori & Epistemic Norms',
    topic: 'Lewis Carroll’s Achilles & the Tortoise and Rule-Following Warrant',
    sourceAnchor: 'Lewis Carroll, "What the Tortoise Said to Achilles," Mind (1895); Hannah Ginsborg / Paul Boghossian',
    stem: 'What foundational lesson for the epistemology of *a priori* deduction does Lewis Carroll’s parable of Achilles and the Tortoise demonstrate?',
    options: [
      'That Euclidean geometry contains hidden logical contradictions.',
      'That inductive reasoning is always more secure than deductive inference.',
      'That a valid rule of inference (such as Modus Ponens) cannot simply be reduced to an extra conditional *premise* in an argument—because applying *that* added premise to reach the conclusion would itself require an unstated rule-following step, launching an infinite regress.',
      'That tortoises cannot grasp hypothetical propositions.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Carroll’s 1895 dialogue, the Tortoise accepts (A) "Things equal to the same are equal to each other" and (B) "These two sides are equal to the same," yet refuses to accept (Z) until Achilles writes down (C) "If A and B are true, Z must be true." Once written as premise (C), the Tortoise demands (D) "If A, B, and C, then Z"—forever! Inference rules are normative *principles of transition*, never mere static premises.',
    teachingTakeaway:
      'You cannot turn an inference rule into a premise without needing another inference rule to move from premises to conclusion.',
    distractorAnalysis: {
      0: {
        trapName: 'Geometry Confusion',
        whyTempting: 'The Tortoise’s example is Euclid’s First Proposition.',
        refutation: 'Carroll uses Euclid’s step merely to illustrate Modus Ponens; Euclid’s inference itself is completely valid.',
      },
      1: {
        trapName: 'Humean Inversion',
        whyTempting: 'Achilles gets frustrated by deduction.',
        refutation: 'Carroll isn’t praising induction over deduction; he is exposing the logical gulf between *premises* and *rules of inference*.',
      },
      3: {
        trapName: 'Literal Fable Distractor',
        whyTempting: 'It’s a humorous dialogue.',
        refutation: 'The parable states one of the deepest formal insights in the epistemology of logic.',
      },
    },
  },
  {
    id: 'epi-q248',
    number: 248,
    tier: 'Expert',
    subfield: 'Perception, A Priori & Epistemic Norms',
    topic: 'Pollock’s OSCAR Defeasible Architecture and Collective Defeat',
    sourceAnchor: 'John Pollock, Cognitive Carpentry (1995) & "Defeasible Reasoning" (1987)',
    stem: 'In John Pollock’s formal OSCAR model of defeasible reasoning, how does a *self-defeating* argument or a symmetric *collective defeat* pair (like two equally reliable witnesses contradicting each other: "Witness 1 says Tom did it," "Witness 2 says Tom did not") differ from a standard linear defeat?',
    options: [
      'Symmetric mutual rebuttals form an even-length defeat cycle where neither belief emerges undefeated (resulting in justified suspension on both sides), whereas an *odd-length* self-defeat cycle (where argument A defeats *itself*) collapses completely—never allowing A to justify itself OR block outside defeaters simply by muttering contradiction.',
      'Pollock treats every circular defeat cycle as proving both contradictory claims simultaneously.',
      'OSCAR replaces defeasible prima facie reasons with monotonic deductive logic.',
      'Collective defeat occurs only when all members of a jury agree unanimously.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Pollock’s graph-theoretic semantics for defeasible argumentation (*Cognitive Carpentry*) rigorously formalized odd- vs even-length defeat cycles! Two mutually rebutting witnesses (2-cycle: A attacks B, B attacks A) neutralize each other—leaving *both* defeated (rational agnosticism). In contrast, a self-defeating argument (1-cycle: A attacks A, like "I am currently unreliable at reasoning") cannot rationally survive—nor can an odd-length cycle trap healthy independent conclusions.',
    teachingTakeaway:
      'Pollock’s formal defeat graphs separate benign balanced standoffs (2-cycles → suspend judgment) from incoherent self-undermining traps (1-cycles → collapse).',
    distractorAnalysis: {
      1: {
        trapName: 'Dialetheic Error',
        whyTempting: 'Mutual attacks look messy.',
        refutation: 'Mutual rebutters result in *neither* being warranted (suspension), never believing contradictions.',
      },
      2: {
        trapName: 'Monotonic Inversion',
        whyTempting: 'OSCAR is a formal AI/epistemology system.',
        refutation: 'Pollock pioneered formal *non-monotonic* defeasible reasoning precisely because real evidence is non-monotonic.',
      },
      3: {
        trapName: 'Linguistic Pun',
        whyTempting: '"Collective" sounds like group agreement.',
        refutation: 'In epistemology, "collective defeat" means a *set* of mutually conflicting reasons (or lottery tickets) defeats its members collectively.',
      },
    },
  },
  {
    id: 'epi-q249',
    number: 249,
    tier: 'Expert',
    subfield: 'Perception, A Priori & Epistemic Norms',
    topic: 'Srinivasan’s Radical Externalism and Ideology Critique',
    sourceAnchor: 'Amia Srinivasan, "Normativity Without Cartesian Privilege," Philosophical Issues (2015) & "Radical Externalism," Philosophical Review (2020)',
    stem: 'In "Radical Externalism," how does Amia Srinivasan use cases of *ideological indoctrination* (e.g., an earnest young subject raised inside an oppressive caste/patriarchal world whose entire social/testimonial environment confirms false demeaning norms) to challenge internalist "blamelessness = justification"?',
    options: [
      'She argues that indoctrinated subjects are always morally evil villains deserving criminal blame.',
      'She argues that even when a subject responds *flawlessly* to all her internally accessible evidence and social testimony—making her *personally blameless*—bad ideology corrupts her epistemic standing from the *outside* ("bad world-guidance"), showing true epistemic rationality/knowledge depends constitutively on external reality, not an internal sanctuary of Cartesian privilege.',
      'She concedes that internalists are completely right that indoctrinated believers possess full epistemic justification.',
      'She argues ideological distortion affects only ethics and has zero connection to epistemology.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Srinivasan bridges political ideology critique (feminist/critical theory) with Williamson/Littlejohn externalism: standard internalists say "if you did the best you could from inside your mind/community, you are epistemically justified!" Srinivasan shows that lets oppressive ideology off the epistemic hook: a person raised wholly in a racist/patriarchal world may be *excused/blameless* subjectively while still being epistemically *worse off* (unjustified/unrational) because her mind isn’t guided by real moral/social facts!',
    teachingTakeaway:
      'Srinivasan’s Radical Externalism weaponizes externalism for ideology critique: being internally consistent inside a corrupted worldview is an *excuse*, not genuine epistemic justification.',
    distractorAnalysis: {
      0: {
        trapName: 'Moral Blame Conflation',
        whyTempting: 'Critiquing oppressive beliefs sounds punitive.',
        refutation: 'Srinivasan carefully separates *personal culpability/blame* (the victim of upbringing can be blameless) from *objective epistemic failure* (still failing world-guidedness).',
      },
      2: {
        trapName: 'Internalist Concession',
        whyTempting: 'She agrees the subject tried her best internally.',
        refutation: 'Her entire thesis attacks internalism’s conflation of blamelessness with epistemic rationality ("Cartesian privilege").',
      },
      3: {
        trapName: 'Domain Isolation',
        whyTempting: 'Ideology looks purely political.',
        refutation: 'Srinivasan explicitly argues bad social/ideological environments degrade *epistemic* standing itself.',
      },
    },
  },
  {
    id: 'epi-q250',
    number: 250,
    tier: 'Expert',
    subfield: 'Perception, A Priori & Epistemic Norms',
    topic: 'Sosa’s Telic Virtue Synthesis: Full Aptness ("Knowledge Full Well")',
    sourceAnchor: 'Ernest Sosa, Epistemic Explanations (2021) & Judgment and Agency (2015)',
    stem: 'In Ernest Sosa’s mature *Telic Virtue Epistemology*, what distinguishes "knowledge full well" (fully apt judgment) from mere first-order *animal knowledge* AND even accidental second-order endorsement?',
    options: [
      'Knowledge full well requires absolute Cartesian infallibility across all logically possible worlds.',
      'Knowledge full well eliminates all reliance on animal perceptual competences.',
      'Knowledge full well occurs only when you hold zero practical stakes in the proposition.',
      'Knowledge full well requires that your first-order belief be *apt* (true because of competent performance), your second-order assessment of conditions/competence be *apt*, AND your first-order affirmation be *guided by* that apt second-order endorsement so that your overall judgment achieves truth *fully aptly* rather than by double coincidence.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In Sosa’s final telic architecture (*Judgment and Agency* 2015; *Epistemic Explanations* 2021), human inquiry is an *intentional endeavor* (like an athlete choosing when to shoot, not an automatic blink). Even "reflective knowledge" could theoretically misfire if your first-order apt shot and second-order apt safety judgment weren’t *integrated*! "Knowledge full well" closes the loop: you judge that conditions are friendly *aptly*, and *guided by* that apt risk-assessment, you affirm p *aptly*—achieving unified, self-governed human knowing.',
    teachingTakeaway:
      'Sosa’s "knowledge full well" unites skill, self-monitoring, and agency: hitting the truth competently *because* you competently judged the shot was safe to take.',
    distractorAnalysis: {
      0: {
        trapName: 'Infallibilist Inflation',
        whyTempting: '"Full well" sounds maximal.',
        refutation: 'Sosa remains firmly fallibilist: aptness and safety across normal/relevant conditions do not require logical infallibility.',
      },
      1: {
        trapName: 'Anti-Animal Error',
        whyTempting: 'Telic judgment adds a higher tier.',
        refutation: 'Full well *builds atop* healthy animal perceptual competences—it guides them rather than discarding them.',
      },
      2: {
        trapName: 'Pragmatic Confusion',
        whyTempting: 'Sosa analyzes practical vs epistemic risk in *Epistemic Explanations*.',
        refutation: 'High practical stakes actually raise the competence/risk-threshold you must aptly assess—they don’t disappear in knowledge full well.',
      },
    },
  },
];

