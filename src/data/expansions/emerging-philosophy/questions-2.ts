import type { ExamQuestion } from '../../../types/philosophy';

export const addedQuestionsPart2: ExamQuestion[] = [
  // ==================== BASIC (Q151-Q169, 19 Qs) ====================
  {
    id: 'em-q151',
    number: 151,
    tier: 'Basic',
    subfield: 'Experimental Philosophy & Empirical Methodology',
    topic: 'Positive X-Phi Goals',
    sourceAnchor: 'Joshua Knobe & Shaun Nichols (eds.), Experimental Philosophy (2008)',
    stem: 'What primary goal defines the "Positive Program" in Experimental Philosophy?',
    options: [
      'Using empirical surveys and experiments constructively to uncover the psychological mechanisms shaping human concepts like causation, agency, and knowledge',
      'Banning all hypothetical thought experiments from university philosophy curricula',
      'Demonstrating that every folk intuition is 100% logically consistent and bias-free',
      'Replacing normative ethics exclusively with descriptive evolutionary neurology',
    ],
    correctIndex: 0,
    correctExplanation:
      'Unlike Negative X-Phi (which uses empirical variance to undermine armchair intuition warrant), Positive X-Phi treats experimental cognitive data as direct evidence for how human minds construct and apply philosophical concepts.',
    teachingTakeaway:
      'Negative X-Phi = *debunk biased intuition*; Positive X-Phi = *reverse-engineer human conceptual cognition*.',
    distractorAnalysis: {
      1: {
        trapName: 'Restrictionist Overreach',
        whyTempting: 'Negative X-Phi restricts reliance on armchair cases.',
        refutation: 'Positive X-Phi studies concepts constructively rather than merely banning thought experiments.',
      },
      2: {
        trapName: 'Folk Infallibility Illusion',
        whyTempting: 'Sounds "positive" toward folk judgment.',
        refutation: 'Positive X-Phi models asymmetries and biases empirically rather than declaring folk judgment infallible.',
      },
      3: {
        trapName: 'Eliminative Slip',
        whyTempting: 'Links X-Phi to cognitive neuroscience.',
        refutation: 'Positive X-Phi integrates psychology *into* philosophy rather than abolishing normative inquiry.',
      },
    },
  },
  {
    id: 'em-q152',
    number: 152,
    tier: 'Basic',
    subfield: 'Experimental Philosophy & Empirical Methodology',
    topic: 'Knobe Asymmetry Numbers',
    sourceAnchor: 'Joshua Knobe, "Intentional Action and Side Effects in Ordinary Language" (2003)',
    stem: 'In Joshua Knobe’s original CEO-and-Environment experiment, what startling empirical flip occurred solely by changing "harm the environment" to "help the environment"?',
    options: [
      'Most respondents judged both harm and help completely unintentional because profit was the main goal',
      'Roughly 82% judged the foreseen *harm* intentional, whereas roughly 77% judged the structurally identical foreseen *help* unintentional',
      'Participants judged environmental help intentional only when the CEO personally donated half his bonus',
      'Responses stayed evenly split at 50/50 across both harm and help conditions',
    ],
    correctIndex: 1,
    correctExplanation:
      'Even though the CEO explicitly declared "I don’t care at all about the environment—I only care about making profit," ordinary judgments flipped dramatically based purely on moral valence of the side effect.',
    teachingTakeaway:
      '82% intentional for foreseen *harm* vs. ~23% intentional for foreseen *help*—the canonical Side-Effect Effect.',
    distractorAnalysis: {
      0: {
        trapName: 'Classical Action-Theory Assumption',
        whyTempting: 'Philosophical orthodoxy treats unwanted side effects as merely *foreseen*, not intended.',
        refutation: 'Knobe’s empirical surprise was precisely that folk *violate* that symmetrical orthodoxy when harm occurs.',
      },
      2: {
        trapName: 'Condition Fabrication',
        whyTempting: 'Alters the CEO’s motive.',
        refutation: 'In both vignettes, the CEO states he cares *only* about profits and nothing for the environment.',
      },
      3: {
        trapName: 'Null-Result Error',
        whyTempting: 'Would suggest randomness.',
        refutation: 'The effect is one of the strongest, most replicated asymmetries in experimental philosophy.',
      },
    },
  },
  {
    id: 'em-q153',
    number: 153,
    tier: 'Basic',
    subfield: 'Philosophy of Information, Infosphere & Digital Ethics',
    topic: 'Floridi Four Revolutions',
    sourceAnchor: 'Luciano Floridi, The Fourth Revolution (2014), Ch. 4',
    stem: 'Which historical sequence correctly identifies the four scientific/conceptual decenterings in Luciano Floridi’s *The Fourth Revolution*?',
    options: [
      'Copernicus (cosmos), Darwin (biology), Freud (unconscious mind), and Turing (the Infosphere)',
      'Newton (gravity), Lavoisier (chemistry), Einstein (relativity), and Hawking (black holes)',
      'Gutenberg (printing), Watt (steam), Ford (assembly line), and Berners-Lee (HTML)',
      'Aristotle (logic), Descartes (dualism), Kant (critique), and Russell (principia)',
    ],
    correctIndex: 0,
    correctExplanation:
      'Extending Freud’s famous triad (Copernicus removing Earth from cosmic center, Darwin removing humans from biological uniqueness, Freud removing conscious ego mastery), Floridi names Alan Turing’s informational turn as the Fourth Revolution.',
    teachingTakeaway:
      'Copernicus → Darwin → Freud → Turing: four successive humblings of human exceptionalism.',
    distractorAnalysis: {
      1: {
        trapName: 'Physics Timeline Swap',
        whyTempting: 'Lists genuine scientific titans.',
        refutation: 'Floridi explicitly continues Freud’s narcissistic-wound triad into Turing’s informational decentering.',
      },
      2: {
        trapName: 'Industrial Timeline Confusion',
        whyTempting: 'Matches Klaus Schwab’s "Fourth Industrial Revolution."',
        refutation: 'Schwab tracks industrial tech eras; Floridi tracks *philosophical* anthropocentric decenterings.',
      },
      3: {
        trapName: 'Philosophical Canon Swap',
        whyTempting: 'Names foundational Western thinkers.',
        refutation: 'None of these constitute Floridi’s Copernican-Darwinian-Freudian-Turing sequence.',
      },
    },
  },
  {
    id: 'em-q154',
    number: 154,
    tier: 'Basic',
    subfield: 'Philosophy of Information, Infosphere & Digital Ethics',
    topic: 'Diaphoric Data Definition',
    sourceAnchor: 'Luciano Floridi, The Philosophy of Information (2011), Ch. 4',
    stem: 'At the most basic ontological floor of Floridi’s Diaphoric Definition of Data (DDD), what is a *datum*?',
    options: [
      'Any number stored inside a Microsoft Excel spreadsheet',
      'A lack of uniformity—a detectable difference or contrast (e.g., a black dot on a white page, 0 vs. 1) within a system',
      'An empirically confirmed universal scientific law',
      'A conscious sensory image reported orally by a human observer',
    ],
    correctIndex: 1,
    correctExplanation:
      'Floridi defines a datum minimally via *diaphora* (Greek for "difference"): a physical or structural lack of uniformity (such as voltage high/low or mark/blank) prior to syntax, meaning, or truth.',
    teachingTakeaway:
      'Data = *diaphora* (a detectable difference); syntax and meaning come higher up the ladder.',
    distractorAnalysis: {
      0: {
        trapName: 'Software Narrowing',
        whyTempting: 'Everyday corporate sense of "data."',
        refutation: 'Floridi’s philosophical definition encompasses physical, biological, and structural contrasts far beyond spreadsheets.',
      },
      2: {
        trapName: 'Top-Down Confusion',
        whyTempting: 'Jumps straight to scientific knowledge.',
        refutation: 'Confirmed laws sit at the *knowledge* pinnacle, far above bare diaphoric data.',
      },
      3: {
        trapName: 'Mentalistic Restriction',
        whyTempting: 'Ties data to human reports.',
        refutation: 'Tree rings and sedimentary strata carry data even with zero human witnesses.',
      },
    },
  },
  {
    id: 'em-q155',
    number: 155,
    tier: 'Basic',
    subfield: 'Metametaphysics, Grounding & Ontological Deflationism',
    topic: 'Priority vs. Existence Monism',
    sourceAnchor: 'Jonathan Schaffer, "Monism: The Priority of the Whole" (Philosophical Review, 2010)',
    stem: 'What cleanly distinguishes Jonathan Schaffer’s "Priority Monism" from Parmenidean or "Existence Monism"?',
    options: [
      'Priority Monism affirms that many derivative objects (atoms, chairs, people) exist while claiming the cosmos as a whole is *ontologically prior* and grounds its parts',
      'Existence Monism claims many particles exist fundamentally, while Priority Monism denies anything exists at all',
      'Priority Monism asserts physical objects exist only inside human brains',
      'Both assert that literally only a single indivisible object exists in the entire universe',
    ],
    correctIndex: 0,
    correctExplanation:
      'Existence Monism insists only *one* concrete object exists (`∃!x`); Schaffer’s Priority Monism fully grants countless real tables and electrons exist derivatively, maintaining instead that only *one* fundamental whole grounds them all.',
    teachingTakeaway:
      'Many things exist (against Existence Monism), yet *one* whole cosmos grounds every part (Priority Monism).',
    distractorAnalysis: {
      1: {
        trapName: 'Double Inversion',
        whyTempting: 'Flips pluralism and nihilism.',
        refutation: 'Priority Pluralism—not Existence Monism—claims fundamental particles ground wholes.',
      },
      2: {
        trapName: 'Subjective Idealism Error',
        whyTempting: 'Conflates monism with Berkeleian mentalism.',
        refutation: 'Schaffer’s cosmos is mind-independent quantum-physical spacetime.',
      },
      3: {
        trapName: 'Blobject Collapse',
        whyTempting: 'Popular confusion of all monisms.',
        refutation: 'Counting *how many objects exist* vs. *how many are fundamental* is Schaffer’s central distinction.',
      },
    },
  },
  {
    id: 'em-q156',
    number: 156,
    tier: 'Basic',
    subfield: 'Metametaphysics, Grounding & Ontological Deflationism',
    topic: 'Mereological Universalism vs. Nihilism',
    sourceAnchor: 'Eli Hirsch (2009); Peter van Inwagen (1990)',
    stem: 'In contemporary debates over material composition, what does "Mereological Universalism" assert in contrast to "Mereological Nihilism"?',
    options: [
      'Universalism claims any collection of objects whatsoever composes a further whole (even your nose + the Eiffel Tower), whereas Nihilism claims simples never compose composite objects',
      'Universalism claims every universe contains identical furniture, whereas Nihilism denies moral truths',
      'Universalism limits wholes strictly to living organisms, whereas Nihilism accepts artifacts like tables',
      'Both agree that tables and planets exist fundamentally without any proper parts',
    ],
    correctIndex: 0,
    correctExplanation:
      'On Peter van Inwagen’s Special Composition Question ("When do xs compose a y?"), Universalism answers *Always* (any disjoint plurality forms a fusion), Nihilism answers *Never* (only simples exist), and Organicism answers *Only when caught up in a life*.',
    teachingTakeaway:
      'Special Composition Question extremes: *Always* (Universalism: "trout-turkeys" exist) vs. *Never* (Nihilism: only simples exist).',
    distractorAnalysis: {
      1: {
        trapName: 'Moral/Modal Misreading',
        whyTempting: 'Ethical nihilism vs. universalism.',
        refutation: 'Mereology concerns formal *part-whole* composition, not morality.',
      },
      2: {
        trapName: 'Organicism Swap',
        whyTempting: 'Mixes van Inwagen’s own middle view.',
        refutation: 'Organicism restricts composition to *living organisms*, rejecting tables—neither Universalism nor Nihilism.',
      },
      3: {
        trapName: 'Partless Simplicity Error',
        whyTempting: 'Mentions simples.',
        refutation: 'Universalism overflows with composite wholes; Nihilism rejects composites entirely.',
      },
    },
  },
  {
    id: 'em-q157',
    number: 157,
    tier: 'Basic',
    subfield: 'Digital Ontology, Simulation & Virtual Reality',
    topic: 'Virtual Objects vs. Hallucinations',
    sourceAnchor: 'David J. Chalmers, Reality+ (2022), Ch. 10',
    stem: 'According to David Chalmers, why are digital objects inside a shared virtual reality (like virtual buildings or Bitcoins) NOT hallucinations or mental fictions?',
    options: [
      'Because digital objects exist objectively on physical servers as causal data structures capable of interacting reliably with multiple users',
      'Because VR headsets inject actual microscopic wooden atoms directly onto the user’s retinas',
      'Because hallucinations and fictional dragons also exist objectively on physical servers',
      'Because Chalmers redefines "real" to mean anything a user momentarily wishes were true',
    ],
    correctIndex: 0,
    correctExplanation:
      'Unlike private hallucinations (which exist only inside one mind) or fictions (abstract stories), virtual objects are concrete computational data structures exerting consistent intersubjective causal effects across servers and users.',
    teachingTakeaway:
      'Hallucinations live inside one skull; virtual objects are shared causal data structures residing on servers.',
    distractorAnalysis: {
      1: {
        trapName: 'Physicalist Misunderstanding',
        whyTempting: 'Thinks real = wooden molecules.',
        refutation: 'Virtual objects are implemented as server *bit/charge structures*, not microscopic wood.',
      },
      2: {
        trapName: 'Category Collapse',
        whyTempting: 'Lumps virtuality with fiction.',
        refutation: 'Chalmers carefully differentiates digital objects from both mental hallucinations and fictional characters.',
      },
      3: {
        trapName: 'Wishful Subjectivism',
        whyTempting: 'Assumes anti-realist definition.',
        refutation: 'Virtual objects resist individual wishful thinking just as shared digital locks or wallets resist hacking.',
      },
    },
  },
  {
    id: 'em-q158',
    number: 158,
    tier: 'Basic',
    subfield: 'Digital Ontology, Simulation & Virtual Reality',
    topic: 'Preston Greene Simulation Caution',
    sourceAnchor: 'Preston Greene, "The Termination Risks of Simulation Science" (Erkenntnis, 2020)',
    stem: 'Why does Preston Greene warn physicists and philosophers against running experiments aimed at proving we live in a computer simulation?',
    options: [
      'Because proving simulation existence might violate the simulators’ experimental design (e.g., studying oblivious subjects), giving them reason to terminate our universe',
      'Because simulation testing instantly consumes all Earth’s electricity grids',
      'Because quantum mechanics forbids building digital computers inside laboratories',
      'Because proving we are simulated would legally invalidate every earthly marriage contract',
    ],
    correctIndex: 0,
    correctExplanation:
      'Greene reasons pragmatically from decision theory: if ancestor simulations are run to model authentic uncontaminated human history, discovering clear simulation proof breaks experimental validity and poses a termination existential risk.',
    teachingTakeaway:
      'Greene’s paradox: some factual truths (proving we’re lab-simulated) carry catastrophic pragmatic termination risk.',
    distractorAnalysis: {
      1: {
        trapName: 'Energy-Cost Invention',
        whyTempting: 'Large colliders use high energy.',
        refutation: 'Greene’s argument concerns *simulator termination incentives*, not electricity bills.',
      },
      2: {
        trapName: 'Physics Confusion',
        whyTempting: 'Quantum computing limits.',
        refutation: 'Greene takes simulation plausibility seriously enough to treat detection tests as perilous.',
      },
      3: {
        trapName: 'Legal Non-Sequitur',
        whyTempting: 'Applies Chalmers’s value worries awkwardly.',
        refutation: 'Greene’s paper focuses strictly on catastrophic *termination risk*, not earthly marriage law.',
      },
    },
  },
  {
    id: 'em-q159',
    number: 159,
    tier: 'Basic',
    subfield: 'Longtermism, Existential Risk & Population Ethics',
    topic: 'Differential Tech Development',
    sourceAnchor: 'Nick Bostrom (2003, 2013)',
    stem: 'What strategic policy does Nick Bostrom’s concept of "differential technological development" recommend?',
    options: [
      'Banning all scientific journals globally until every moral philosopher agrees',
      'Retarding the development of hazardous technologies while accelerating protective, defensive, and alignment technologies so safeguards arrive first',
      'Subsidizing every frontier capability indiscriminately so market competition solves risks automatically',
      'Focusing global research funding exclusively on 19th-century steam engineering',
    ],
    correctIndex: 1,
    correctExplanation:
      'Recognizing that stopping technological change altogether is neither feasible nor optimal, Bostrom urges altering the *relative sequence* of discoveries—speeding up AI safety, bio-defense, and global verification while slowing reckless hazardous deployments.',
    teachingTakeaway:
      'Not "stop all tech," but *sequence* safety shields ahead of dangerous swords.',
    distractorAnalysis: {
      0: {
        trapName: 'Blanket Moratorium Error',
        whyTempting: 'Often confused with total caution.',
        refutation: 'Differential development actively *accelerates* defensive and safety breakthroughs.',
      },
      2: {
        trapName: 'Laissez-Faire Optimism',
        whyTempting: 'Tech-accelerationist slogan.',
        refutation: 'Bostrom expressly warns undirected racing invites irreversible catastrophes.',
      },
      3: {
        trapName: 'Anti-Modern Caricature',
        whyTempting: 'Mocks precaution.',
        refutation: 'Bostrom supports advanced posthuman flourishing once existential bottlenecks are safely navigated.',
      },
    },
  },
  {
    id: 'em-q160',
    number: 160,
    tier: 'Basic',
    subfield: 'Longtermism, Existential Risk & Population Ethics',
    topic: 'Astronomical Waste Definition',
    sourceAnchor: 'Nick Bostrom, "Astronomical Waste: The Opportunity Cost of Delayed Technological Development" (Utilitas, 2003)',
    stem: 'What does Nick Bostrom mean by "astronomical waste" in his 2003 paper on existential risk and cosmic futures?',
    options: [
      'Space debris and defunct satellites orbiting Earth’s upper atmosphere',
      'The immense loss of potential future flourishing lives forfeited every second that technological maturity and safe cosmic settlement are unnecessarily delayed (while cautioning that survival still outweighs speed)',
      'Spending taxpayer money on astronomy telescopes instead of terrestrial bridges',
      'Burning fossil fuels in rocket launches during Moon missions',
    ],
    correctIndex: 1,
    correctExplanation:
      'Bostrom calculates that accessible superclusters could support vast numbers of future flourishing lives (~10¹⁶+ biological/digital life-years lost per century of delay)—yet concludes that *lowering existential risk* still beats reckless speed because extinction wastes 100% forever.',
    teachingTakeaway:
      'Astronomical Waste measures cosmic opportunity costs—yet still yields to Maxipok ("survival first, speed second").',
    distractorAnalysis: {
      0: {
        trapName: 'Orbital Junk Literalism',
        whyTempting: 'Literal meaning of "space waste."',
        refutation: 'Bostrom uses "astronomical waste" specifically for *forfeited potential future value*, not orbital junk.',
      },
      2: {
        trapName: 'Anti-Astronomy Misreading',
        whyTempting: 'Sounds critical of NASA budgets.',
        refutation: 'Bostrom views cosmic potential positively—provided existential safety is secured.',
      },
      3: {
        trapName: 'Rocket Pollution Confusion',
        whyTempting: 'Links climate ethics with space.',
        refutation: 'Rocket carbon isn’t the subject of Bostrom’s 2003 paper.',
      },
    },
  },
  {
    id: 'em-q161',
    number: 161,
    tier: 'Basic',
    subfield: 'Longtermism, Existential Risk & Population Ethics',
    topic: 'Moral Uncertainty Basic Idea',
    sourceAnchor: 'William MacAskill, Krister Bykvist & Toby Ord, Moral Uncertainty (2020)',
    stem: 'What central practical question does the emerging literature on "Moral Uncertainty" (MacAskill, Bykvist, and Ord) address?',
    options: [
      'How a conscientious agent ought to act rationally when uncertain *which* fundamental normative theory (e.g., Utilitarianism, Kantianism, or Animal Rights) is true',
      'Whether empirical climate scientists disagree on greenhouse radiative forcing constants',
      'Why skeptics deny anyone can ever know the sum of two plus two',
      'Whether ancient Greek philosophers had doubts about democracy',
    ],
    correctIndex: 0,
    correctExplanation:
      'Just as decision theory teaches agents how to handle *empirical* uncertainty about outcomes, *Moral Uncertainty* develops rules (like Maximize Expected Choiceworthiness) for hedging rationally across rival fundamental ethical theories.',
    teachingTakeaway:
      'Empirical uncertainty = "What will happen?"; Moral uncertainty = "Which ethical theory is fundamentally right?"',
    distractorAnalysis: {
      1: {
        trapName: 'Empirical Uncertainty Confusion',
        whyTempting: 'Uncertainty appears in climate policy.',
        refutation: 'Scientific climate probability is *empirical* uncertainty, not *normative* moral uncertainty.',
      },
      2: {
        trapName: 'Mathematical Skepticism',
        whyTempting: 'General epistemological doubt.',
        refutation: 'Focuses strictly on *normative* ethical disagreement.',
      },
      3: {
        trapName: 'Historical Trivia Shift',
        whyTempting: 'Past moral debates.',
        refutation: 'MacAskill, Bykvist & Ord formulate contemporary formal decision-theoretic rules.',
      },
    },
  },
  {
    id: 'em-q162',
    number: 162,
    tier: 'Basic',
    subfield: 'Climate Justice, Discounting & Intergenerational Ethics',
    topic: 'Jamieson Evolved Blind Spot',
    sourceAnchor: 'Dale Jamieson, Reason in a Dark Time (2014)',
    stem: 'Why does Dale Jamieson illustrate human moral psychology’s mismatch with climate change using the contrast "Jack intentionally steals Jill’s bicycle"?',
    options: [
      'Because cycling produces zero emissions and should replace all urban cars globally',
      'Because human moral blame evolved for visible, intentional, near-term harms between identifiable individuals—features entirely absent in global atmospheric warming',
      'Because property theft is morally worse than collapsing Earth’s biosphere',
      'Because climate skeptics believe only bicycle thieves harm the ozone layer',
    ],
    correctIndex: 1,
    correctExplanation:
      'Human outrage fires effortlessly when an identifiable villain intentionally harms an immediate neighbor ("Jack steals Jill’s bike"); diffuse, unintentional carbon mixing across billions of global strangers over centuries leaves intuitive alarm bells silent.',
    teachingTakeaway:
      'No single villain + invisible gas + distant victims = evolved "Jack stole Jill’s bike" outrage fails to fire.',
    distractorAnalysis: {
      0: {
        trapName: 'Transport Policy Literalism',
        whyTempting: 'Bicycles appear in sustainability slogans.',
        refutation: 'The bike is strictly Jamieson’s pedagogical foil for *face-to-face moral psychology*.',
      },
      2: {
        trapName: 'Normative Inversion',
        whyTempting: 'Confuses emotional salience with real moral gravity.',
        refutation: 'Jamieson emphasizes climate harm is *far graver*, despite triggering *weaker* visceral outrage.',
      },
      3: {
        trapName: 'Absurd Attribution',
        whyTempting: 'Mentions climate skeptics and ozone.',
        refutation: 'Zero connection to ozone skepticism.',
      },
    },
  },
  {
    id: 'em-q163',
    number: 163,
    tier: 'Basic',
    subfield: 'Climate Justice, Discounting & Intergenerational Ethics',
    topic: 'Beneficiary Pays Principle',
    sourceAnchor: 'Simon Caney (2010); Edward Page (2008)',
    stem: 'In climate burden-sharing ethics, what defines the "Beneficiary Pays Principle" (BPP)?',
    options: [
      'Low-lying island states should pay fossil companies for sea-level adaptation',
      'Agents who have inherited material advantages and wealth generated by historical greenhouse emissions owe fair shares of mitigation/adaptation costs even if their ancestors died',
      'Only living founders of coal mines—never living heirs—bear any climate obligations',
      'Citizens should receive direct cash dividends proportional to how much gasoline they consume',
    ],
    correctIndex: 1,
    correctExplanation:
      'Unlike strict fault-based Polluter Pays (which falters once historical industrialists die), BPP focuses on *unjust enrichment*: living affluent societies enjoy high infrastructure wealth built via unpriced atmospheric dumping.',
    teachingTakeaway:
      'Even if dead grandparents burned the coal, living heirs benefiting from inherited industrial wealth help pay via BPP.',
    distractorAnalysis: {
      0: {
        trapName: 'Victim-Pays Inversion',
        whyTempting: 'Victims benefit from adaptation.',
        refutation: 'BPP targets *beneficiaries of historical emissions*, never climate-damage victims.',
      },
      2: {
        trapName: 'Pure PPP Trap',
        whyTempting: 'Restates backward fault-only responsibility.',
        refutation: 'BPP was designed precisely to *overcome* the dead-polluter limitation of strict PPP.',
      },
      3: {
        trapName: 'Carbon Fee Misread',
        whyTempting: 'Carbon fee-and-dividend policy.',
        refutation: 'Fee-and-dividend pays citizens *equally*, not proportional to gasoline burned.',
      },
    },
  },
  {
    id: 'em-q164',
    number: 164,
    tier: 'Basic',
    subfield: 'Climate Justice, Discounting & Intergenerational Ethics',
    topic: 'Gardiner Intergenerational Storm',
    sourceAnchor: 'Stephen M. Gardiner, A Perfect Moral Storm (2011), Ch. 5',
    stem: 'What makes the "Intergenerational Storm" uniquely severe compared to ordinary international tragedies of the commons?',
    options: [
      'Future unborn citizens cannot bargain, sanction, or reciprocate against earlier generations, giving every present generation unilateral power to pass costs forward',
      'Future generations can travel backward in time to punish polluting ancestors directly',
      'Greenhouse gases vanish completely from the atmosphere within six months of emission',
      'Present citizens gain zero material benefits from cheap fossil-fuel energy',
    ],
    correctIndex: 0,
    correctExplanation:
      'Unlike contemporary nations that can retaliate through trade tariffs or diplomacy, non-overlapping future generations are utterly defenseless against temporal buck-passing—creating what Gardiner models as the "Pure Intergenerational Problem."',
    teachingTakeaway:
      'Temporal asymmetry: we can dump centuries of carbon onto future humans who have zero power to bargain back.',
    distractorAnalysis: {
      1: {
        trapName: 'Sci-Fi Impossibility',
        whyTempting: 'Comic contradiction.',
        refutation: 'Obviously impossible—the exact *absence* of future reciprocity creates the moral asymmetry.',
      },
      2: {
        trapName: 'Atmospheric Chemistry Error',
        whyTempting: 'Minimizes persistence.',
        refutation: 'CO₂ persists in the atmosphere for centuries to millennia, driving the entire temporal problem.',
      },
      3: {
        trapName: 'Economic Denial',
        whyTempting: 'Denies fossil benefits.',
        refutation: 'Precisely because fossil burning concentrates short-term energy gains *now* while dispersing harms *later*, temptation bites hard.',
      },
    },
  },
  {
    id: 'em-q165',
    number: 165,
    tier: 'Basic',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    topic: 'Games vs. Value Capture Contrast',
    sourceAnchor: 'C. Thi Nguyen, Games: Agency as Art (2020)',
    stem: 'Why does C. Thi Nguyen celebrate voluntary games (like chess or rock climbing) in *Games: Agency as Art*, even while warning sharply against gamified social-media platforms?',
    options: [
      'Because in voluntary games we adopt simplified goals *temporarily and playfully* as artworks of agency, whereas gamified platforms hijack real serious life with rigid scorecards (*Value Capture*)',
      'Because chess champions never care about winning once a tournament starts',
      'Because social media lacks likes, follower counts, or point scoreboards',
      'Because Nguyen urges outlawing competitive sports alongside digital platforms',
    ],
    correctIndex: 0,
    correctExplanation:
      'Games let us step freely into crisp disposable sub-goals ("reach the summit without touching red holds") purely to sculpt expressive agency and step back out; platform Value Capture turns external metrics into permanent masters over serious truth, friendship, and status.',
    teachingTakeaway:
      'Playful temporary scoreboards = *Agential Art*; permanent metric colonization of real values = *Value Capture*.',
    distractorAnalysis: {
      1: {
        trapName: 'Striving-Play Confusion',
        whyTempting: 'Thinks voluntary games reject trying to win.',
        refutation: 'Nguyen’s "striving play" shows players intensely pursue winning *during* the game so the aesthetic agency shines.',
      },
      2: {
        trapName: 'Factual Inversion',
        whyTempting: 'Denies platform gamification.',
        refutation: 'Social platforms explicitly deploy engagement scorecards.',
      },
      3: {
        trapName: 'Anti-Game Misread',
        whyTempting: 'Assumes critique of gamification = hatred of games.',
        refutation: 'Nguyen treats games as the unique fine art of human *agency*.',
      },
    },
  },
  {
    id: 'em-q166',
    number: 166,
    tier: 'Basic',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    topic: 'Haraway Sympoiesis Meaning',
    sourceAnchor: 'Donna Haraway, Staying with the Trouble (2016)',
    stem: 'What does Donna Haraway’s term "sympoiesis" signify in her multispecies posthuman ontology?',
    options: [
      'Making-with: recognizing that organisms, minds, and ecologies co-constitute one another through entangled partnerships rather than isolated individual self-making (*autopoiesis*)',
      'Designing solitary autonomous androids isolated from all biological bacteria',
      'Returning strictly to ancient Greek poetic meter inside contemporary metaphysics',
      'Establishing complete human mastery over Earth’s genetic engineering systems',
    ],
    correctIndex: 0,
    correctExplanation:
      'Coined against solitary biological *autopoiesis* (bounded self-production), *sympoiesis* ("making-with") captures how holobionts, corals, human microbiomes, and technologies emerge jointly inside messy multispecies kinships.',
    teachingTakeaway:
      'Autopoiesis = "self-making alone"; Sympoiesis = "making-with entangled multispecies partners."',
    distractorAnalysis: {
      1: {
        trapName: 'Autopoietic Isolation',
        whyTempting: 'Sounds futuristic.',
        refutation: 'Isolated self-contained systems represent the exact individualism *sympoiesis* rejects.',
      },
      2: {
        trapName: 'Etymological Trap',
        whyTempting: '*-poiesis* shares root with poetry.',
        refutation: 'Here *poiesis* means ontological making/worlding, not literary verse.',
      },
      3: {
        trapName: 'Anthropocentric Dominance',
        whyTempting: 'Uses Anthropocene language.',
        refutation: 'Haraway opposes human planetary supremacy through her Chthulucene vision.',
      },
    },
  },
  {
    id: 'em-q167',
    number: 167,
    tier: 'Basic',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    topic: 'Haslanger Social Construction Realism',
    sourceAnchor: 'Sally Haslanger, Resisting Reality (2012)',
    stem: 'When Sally Haslanger argues that gender and race are "socially constructed," what does she conclude about their reality?',
    options: [
      'That socially constructed categories are completely imaginary illusions that vanish the moment individuals stop thinking about them',
      'That socially constructed structures are robustly real and causally powerful—embedded in laws, habits, bodies, and institutions—even though contingent and unjust',
      'That biological chromosomes determine legal salaries directly without social practices',
      'That philosophers should stop studying race and gender altogether',
    ],
    correctIndex: 1,
    correctExplanation:
      'Haslanger’s *Resisting Reality* defends "social construction realism": just as money, borders, and traffic laws are mind-dependent social products yet brutally real in causal impact, social hierarchies of race and gender demand rigorous structural analysis to dismantle.',
    teachingTakeaway:
      '"Socially constructed" ≠ "imaginary or easy to ignore"—social structures are real, material, and causally sticky.',
    distractorAnalysis: {
      0: {
        trapName: 'Construction = Illusion Trap',
        whyTempting: 'Popular misuse of "social construct."',
        refutation: 'Haslanger explicitly titles her book *Resisting Reality* to refute "constructed = unreal" misconceptions.',
      },
      2: {
        trapName: 'Biological Determinism Error',
        whyTempting: 'Conflates physical traits with structural roles.',
        refutation: 'Haslanger shows social structures attach hierarchical consequences onto presumed bodily markers.',
      },
      3: {
        trapName: 'Eliminativist Misreading',
        whyTempting: 'Assumes deconstruction means silence.',
        refutation: 'Haslanger designs explicit *ameliorative* definitions precisely to keep tracking and repairing injustice.',
      },
    },
  },
  {
    id: 'em-q168',
    number: 168,
    tier: 'Basic',
    subfield: 'Metametaphysics, Grounding & Ontological Deflationism',
    topic: 'Schaffer Grounding Tree Structure',
    sourceAnchor: 'Jonathan Schaffer, "On What Grounds What" (2009)',
    stem: 'How does Jonathan Schaffer’s neo-Aristotelian framework visually and structurally reorganize metaphysics compared to Quine’s flat list of bound variables?',
    options: [
      'From a flat set-membership inventory of "what exists" to a hierarchical branching tree ordered asymmetrically from fundamental base to grounded derivatives',
      'From formal logic diagrams exclusively to literary poetry analyses',
      'By eliminating all fundamental entities so nothing sits at the bottom of reality',
      'By declaring that every single physical object exists identically at the exact same level of fundamentality',
    ],
    correctIndex: 0,
    correctExplanation:
      'Quine’s existential quantifier assigns identical flat "being" to electrons, tables, and numbers; Schaffer restores an Aristotelian layered tree mapping *what is fundamental* (ungrounded) and *what depends on what* (grounded).',
    teachingTakeaway:
      'Quine asks flatly: "Is X on the inventory list?"; Schaffer asks hierarchically: "What sits at the root vs. on the branches?"',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Analytic Distortion',
        whyTempting: 'Contrasts formal vs. non-formal styles.',
        refutation: 'Schaffer works squarely inside rigorous analytic metaphysics.',
      },
      2: {
        trapName: 'Infinitism Confusion',
        whyTempting: 'Bliss/Tahko challenge foundational bottoms.',
        refutation: 'Schaffer himself defends *Metaphysical Foundationalism* (grounded chains end in a fundamental whole).',
      },
      3: {
        trapName: 'Flat Egalitarianism',
        whyTempting: 'Describes Quine, not Schaffer.',
        refutation: 'Schaffer specifically attacks flat existence egalitarianism.',
      },
    },
  },
  {
    id: 'em-q169',
    number: 169,
    tier: 'Basic',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    topic: 'Sebo Moral Circle Expansion',
    sourceAnchor: 'Jeff Sebo, Saving Animals, Saving Ourselves (2022)',
    stem: 'Why does Jeff Sebo argue that human self-interest against pandemics and climate collapse actually converges with expanding our moral circle to non-human animals?',
    options: [
      'Because industrial factory farming and wild-habitat encroachment simultaneously inflict massive animal suffering *and* sharply elevate human zoonotic pandemic and climate existential risks',
      'Because wild ecosystems never harbor viruses or bacteria',
      'Because non-human animals can operate nuclear safety monitoring panels directly',
      'Because expanding the moral circle requires abandoning human medical research entirely',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sebo shows that curbing industrial animal agriculture, wildlife trafficking, and ecological fragmentation reduces trillion-scale non-human suffering *while* lowering human climate, antibiotic-resistance, and zoonotic pandemic risks simultaneously.',
    teachingTakeaway:
      'Ending factory farming and habitat destruction protects *both* non-human sentient beings *and* human global security.',
    distractorAnalysis: {
      1: {
        trapName: 'False Biology',
        whyTempting: 'Idealizes untouched nature.',
        refutation: 'It is *ecological disruption* and crowded animal markets/farms that drive spillover, not absence of wild microbes.',
      },
      2: {
        trapName: 'Absurd Fabrication',
        whyTempting: 'Comical exaggeration.',
        refutation: 'Obviously unrelated to Sebo’s policy arguments.',
      },
      3: {
        trapName: 'Zero-Sum Caricature',
        whyTempting: 'Frames animal vs. human welfare as zero-sum.',
        refutation: 'Sebo’s whole thesis highlights *win-win convergence* rather than zero-sum sacrifice.',
      },
    },
  },

  // ==================== INTERMEDIATE (Q170-Q195, first 26 Qs -> Q170-Q195) ====================
  {
    id: 'em-q170',
    number: 170,
    tier: 'Intermediate',
    subfield: 'Experimental Philosophy & Empirical Methodology',
    topic: 'Turri Experimental Epistemology',
    sourceAnchor: 'John Turri, "Is Knowledge Justified True Belief?" / Assertion Studies (2013–2016)',
    stem: 'What distinctive empirical finding did John Turri’s experimental epistemology studies uncover regarding Gettier cases and the Knowledge Norm of Assertion?',
    options: [
      'Ordinary speakers judge assertions inappropriate when speakers hold merely justified true beliefs in Gettier cases lacking knowledge, tracking truth/knowledge norms sensitively',
      'Laypeople never care whether an assertion is true or accurate so long as the speaker feels confident',
      'Ordinary English speakers define knowledge exclusively as lucky guessing',
      'Gettier scenarios fail completely because folk treat all lucky true beliefs as full knowledge',
    ],
    correctIndex: 0,
    correctExplanation:
      'Testing folk judgments systematically across Gettier, fake-barn, and assertion vignettes, Turri found ordinary speakers largely reject Gettiered beliefs as knowledge (tracking truth-connection) and punish assertions lacking knowledge/truth—challenging extreme Negative X-Phi claims that folk ignore Gettier distinctions.',
    teachingTakeaway:
      'Turri’s experiments show folk judgments track Gettier anti-luck and knowledge-assertion norms far better than early restrictionists assumed.',
    distractorAnalysis: {
      1: {
        trapName: 'Confidence-Only Error',
        whyTempting: 'Subjectivist intuition.',
        refutation: 'Turri’s data show folk heavily penalize confident yet false or lucky assertions.',
      },
      2: {
        trapName: 'Anti-Gettier Inversion',
        whyTempting: 'Opposite of JTB failure.',
        refutation: 'Folk actively reject lucky guesses as knowledge.',
      },
      3: {
        trapName: 'Overstated Debunking',
        whyTempting: 'Assumes folk accept Gettier cases as knowledge.',
        refutation: 'Turri showed carefully controlled Gettier vignettes elicit widespread non-knowledge verdicts across cultures.',
      },
    },
  },
  {
    id: 'em-q171',
    number: 171,
    tier: 'Intermediate',
    subfield: 'Experimental Philosophy & Empirical Methodology',
    topic: 'Machery et al. Semantic Findings',
    sourceAnchor: 'Machery, Mallon, Nichols & Stich, "Semantics, Cross-Cultural Style" (2004)',
    stem: 'In Machery, Mallon, Nichols, and Stich’s 2004 Gödel/Schmidt experiment, which theoretical contrast did the Western versus East Asian student split directly target?',
    options: [
      'Frege-Russell Descriptivism versus Kripke’s Causal-Historical Theory of Reference',
      'Modal Realism versus Mereological Nihilism',
      'Rule Utilitarianism versus Kantian Deontology',
      'Computational Functionalism versus Cartesian Substance Dualism',
    ],
    correctIndex: 0,
    correctExplanation:
      'Whereas Kripke treated the intuition that "Gödel" still refers to Gödel (even if Schmidt actually proved incompleteness) as universal proof against descriptivism, Machery et al. found Hong Kong undergraduates leaned significantly more toward descriptivist ("the person who proved the theorem = Schmidt") judgments than Rutgers undergraduates.',
    teachingTakeaway:
      'Western samples leaned Kripkean causal-historical; East Asian samples leaned more descriptivist—challenging universal semantic intuitions.',
    distractorAnalysis: {
      1: {
        trapName: 'Metametaphysics Swap',
        whyTempting: 'Another major emerging subfield.',
        refutation: 'Gödel/Schmidt belongs strictly to *semantics of proper names*, not mereology.',
      },
      2: {
        trapName: 'Normative Ethics Swap',
        whyTempting: 'Trolley X-Phi tests utilitarianism vs. deontology.',
        refutation: 'Machery et al. (2004) tested *reference*, not moral dilemmas.',
      },
      3: {
        trapName: 'Philosophy of Mind Swap',
        whyTempting: 'Mentions classic debates.',
        refutation: 'Unrelated to Gödel/Schmidt semantic naming.',
      },
    },
  },
  {
    id: 'em-q172',
    number: 172,
    tier: 'Intermediate',
    subfield: 'Experimental Philosophy & Empirical Methodology',
    topic: 'Alexander & Weinberg Methodological Critique',
    sourceAnchor: 'Joshua Alexander & Jonathan Weinberg, "Analytic Epistemology and Experimental Philosophy" (2007)',
    stem: 'How do Joshua Alexander and Jonathan Weinberg defend Negative X-Phi against the charge that empirical psychology lies outside proper philosophical argument?',
    options: [
      'By demonstrating that traditional armchair methodology itself relies on an empirical psychological assumption—namely, that philosophers’ intuitions reliably track shared concepts without irrelevant bias',
      'By claiming mathematical logic proofs should be abandoned in favor of qualitative literary interviews',
      'By arguing that only ancient texts deserve philosophical respect',
      'By insisting that philosophy has zero interest in truth or knowledge',
    ],
    correctIndex: 0,
    correctExplanation:
      'Alexander & Weinberg argue armchair philosophers cannot stay purely non-empirical once they use *intuitive case judgments* as evidence: trusting intuitions implicitly presupposes an empirical reliability hypothesis that empirical testing is uniquely positioned to falsify or confirm.',
    teachingTakeaway:
      'Appealing to intuitions already makes an *empirical reliability claim*—so X-Phi isn’t trespassing; it’s auditing armchair assumptions.',
    distractorAnalysis: {
      1: {
        trapName: 'Logic-Rejection Strawman',
        whyTempting: 'Paints X-Phi as anti-formal.',
        refutation: 'Experimental philosophers rely constantly on rigorous statistical logic and formal experimental designs.',
      },
      2: {
        trapName: 'Traditionalist Inversion',
        whyTempting: 'Historical bias.',
        refutation: 'X-Phi is one of philosophy’s newest 21st-century movements.',
      },
      3: {
        trapName: 'Anti-Truth Caricature',
        whyTempting: 'Accuses debunkers of nihilism.',
        refutation: 'Restricting unreliable intuition aims *to protect truth-seeking* from biased noise.',
      },
    },
  },
  {
    id: 'em-q173',
    number: 173,
    tier: 'Intermediate',
    subfield: 'Philosophy of Information, Infosphere & Digital Ethics',
    topic: 'Patient-Oriented Information Ethics',
    sourceAnchor: 'Luciano Floridi, The Ethics of Information (2013), Chs. 4–5',
    stem: 'Why does Luciano Floridi classify his Information Ethics as "ontocentric" and "patient-oriented" rather than traditional "agent-oriented" ethics?',
    options: [
      'Because moral evaluation centers on *how actions affect every informational entity’s flourishing or entropy* (the moral patient), rather than solely cultivating the human actor’s inner virtue or duty',
      'Because only hospital patients recovering from surgery deserve digital privacy rights',
      'Because human beings lose all moral accountability whenever smart algorithms interact with them',
      'Because inanimate data packets hold identical voting rights to adult human citizens',
    ],
    correctIndex: 0,
    correctExplanation:
      'Whereas virtue ethics and Kantianism focus heavily on the moral *agent’s* character or maxim, Floridi adopts a macro-environmental *patient-oriented* lens assessing actions by whether they cultivate being or inflict informational *entropy* across the Infosphere.',
    teachingTakeaway:
      'Agent-oriented asks "Am *I* virtuous?"; Patient-oriented ontocentric ethics asks "Does this flourish or destroy being/information in the Infosphere?"',
    distractorAnalysis: {
      1: {
        trapName: 'Medical Literalism',
        whyTempting: 'Reads "patient" as clinical medicine.',
        refutation: 'In moral philosophy, "moral patient" means any entity capable of being harmed or benefited morally.',
      },
      2: {
        trapName: 'Responsibility Escape Trap',
        whyTempting: 'Mentions smart machines.',
        refutation: 'Focusing on patients expands human duties *further*, never dissolving human accountability.',
      },
      3: {
        trapName: 'Flat Equality Distortion',
        whyTempting: 'Critics accuse ontocentrism of leveling rocks and humans.',
        refutation: 'Floridi emphasizes minimal baseline respect scales hierarchically—rocks never outvote humans.',
      },
    },
  },
  {
    id: 'em-q174',
    number: 174,
    tier: 'Intermediate',
    subfield: 'Philosophy of Information, Infosphere & Digital Ethics',
    topic: 'Floridi Conflation of LoAs',
    sourceAnchor: 'Luciano Floridi, The Philosophy of Information (2011), Ch. 3',
    stem: 'Suppose an AI commentator observes transistor voltage switches at a silicon circuit level and declares, "Since voltage flips obey deterministic physics, legal responsibility inside financial markets is an illusion." Which Floridian error occurs?',
    options: [
      'Illicitly collapsing distinct Levels of Abstraction—ignoring that legal agency, financial norms, and hardware physics require distinct typed observables',
      'Violating Shannon’s channel capacity theorem by failing to compress the voltage signal',
      'Applying the veridicality thesis too strictly to mathematical equations',
      'Treating misinformation as intentional disinformation without legal evidence',
    ],
    correctIndex: 0,
    correctExplanation:
      'The Method of Levels of Abstraction forbids sliding properties directly across unbridged LoAs: hardware electrons operate at one typed observable interface (`LoA_circuit`), whereas market fairness and legal accountability emerge legitimately at an institutional `LoA_agent`.',
    teachingTakeaway:
      'Never declare agency fake at `LoA_circuit`—higher-level observables legitimately ground legal and moral accountability.',
    distractorAnalysis: {
      1: {
        trapName: 'Shannon Diversion',
        whyTempting: 'Uses technical signal language.',
        refutation: 'The blunder is ontological LoA-conflation, not data compression.',
      },
      2: {
        trapName: 'Veridicality Misapplication',
        whyTempting: 'Floridian term.',
        refutation: 'Veridicality governs true vs. false semantic information, not micro-to-macro agency collapse.',
      },
      3: {
        trapName: 'Intentionality Misdirection',
        whyTempting: 'Mentions legal evidence.',
        refutation: 'Unrelated to voltage-vs.-law reductionism.',
      },
    },
  },
  {
    id: 'em-q175',
    number: 175,
    tier: 'Intermediate',
    subfield: 'Metametaphysics, Grounding & Ontological Deflationism',
    topic: 'Quantifier Variance Charity',
    sourceAnchor: 'Eli Hirsch, Quantifier Variance and Realism (2011)',
    stem: 'Why does Eli Hirsch invoke Donald Davidson’s "Principle of Charity" when arguing that debates between mereological universalists and nihilists are merely verbal?',
    options: [
      'Because charity to plain English forces us to interpret speakers using sentences like "There are two tables in my dining room" as speaking *truthfully* in their own quantifier sense rather than falsely denying tables',
      'Because charity requires metaphysicians to donate all textbook profits to philosophical libraries',
      'Because Davidson proved that no physical objects exist outside human sentences',
      'Because charity proves there is only one uniquely joint-carving quantifier across all languages',
    ],
    correctIndex: 0,
    correctExplanation:
      'Hirsch reasons that when ordinary English speakers say "There are chairs here" while Nihilists say "Nothing exists here except particles arranged chairwise," the best charitable translation treats them as speaking rival admissible dialects (`E-English` vs. `N-English`) that agree on all worldly facts.',
    teachingTakeaway:
      'Hirsch pairs *Quantifier Variance* with *Charity to Use*: ordinary people aren’t massively wrong about tables—philosophers just swap dialects.',
    distractorAnalysis: {
      1: {
        trapName: 'Colloquial Pun',
        whyTempting: 'Plays on "charity."',
        refutation: 'Hirsch uses the technical Davidsonian *semantic Principle of Charity*.',
      },
      2: {
        trapName: 'Anti-Realist Distortion',
        whyTempting: 'Misreads Davidson and Hirsch.',
        refutation: 'Both affirm mind-independent worldly reality; they diagnose *linguistic* misunderstandings.',
      },
      3: {
        trapName: 'Siderian Reversal',
        whyTempting: 'Describes Sider’s opposing *Ontologese* defense.',
        refutation: 'Unique joint-carving is Sider’s *rebuttal* to Hirsch, not Hirsch’s own view.',
      },
    },
  },
  {
    id: 'em-q176',
    number: 176,
    tier: 'Intermediate',
    subfield: 'Metametaphysics, Grounding & Ontological Deflationism',
    topic: 'Schaffer Quantum Priority Monism',
    sourceAnchor: 'Jonathan Schaffer, "Monism: The Priority of the Whole" (2010)',
    stem: 'Which empirical consideration from modern physics does Jonathan Schaffer invoke prominently to argue *Priority Monism* outperforms *Priority Pluralism*?',
    options: [
      'Quantum entanglement across spatially separated particles treats the *composite cosmic system* as governed by one irreducible state vector not decomposable into independent local particle states',
      'Newtonian billiard balls prove atoms never interact across empty space',
      'Thermodynamics demonstrates that coffee cools down over time without external heat',
      'Special relativity forbids any object from moving faster than sound in water',
    ],
    correctIndex: 0,
    correctExplanation:
      'Unlike classical atomism where the state of the whole reduces cleanly to independent local particle properties, quantum entanglement exhibits holistic non-separability—lending empirical physical plausibility to Schaffer’s Priority Monism.',
    teachingTakeaway:
      'Quantum entanglement resists atom-by-atom decomposition—bolstering Schaffer’s claim that the unified cosmic whole is fundamental.',
    distractorAnalysis: {
      1: {
        trapName: 'Classical Atomism Error',
        whyTempting: 'Billiard-ball model favors pluralism.',
        refutation: 'Schaffer specifically uses *quantum* non-locality against classical billiard-ball atomism.',
      },
      2: {
        trapName: 'Irrelevant Physics Law',
        whyTempting: 'Real thermodynamic principle.',
        refutation: 'Cooling coffee doesn’t establish cosmic whole-over-part priority.',
      },
      3: {
        trapName: 'Physics Blunder',
        whyTempting: 'Garbles relativity.',
        refutation: 'Relativity limits speed to *light in vacuum*, not sound in water, and doesn’t anchor Schaffer’s monism.',
      },
    },
  },
  {
    id: 'em-q177',
    number: 177,
    tier: 'Intermediate',
    subfield: 'Digital Ontology, Simulation & Virtual Reality',
    topic: 'Chalmers Digitalism vs. Physicalism',
    sourceAnchor: 'David J. Chalmers, Reality+ (2022), Chs. 6–8',
    stem: 'In *Reality+*, why does David Chalmers argue that "It from Bit" (assuming physical reality runs on underlying digital computation) need not undermine ordinary scientific realism?',
    options: [
      'Because physics discovers purely *structural/relational* laws (mass, charge, spin); even if those structures are implemented on digital bits ("It from Bit"), atoms and tables remain completely real emergent structures',
      'Because simulation programmers promise never to change gravity constants',
      'Because Chalmers proves human minds are immaterial souls floating outside spacetime',
      'Because "It from Bit" means nothing physical exists unless someone is actively watching a smartphone screen',
    ],
    correctIndex: 0,
    correctExplanation:
      'Drawing on structural realism (and John Archibald Wheeler’s "It from Bit"), Chalmers shows our scientific concepts pick out relational causal patterns; discovering a digital substrate beneath quantum fields leaves physical chairs just as real as discovering quarks beneath wood.',
    teachingTakeaway:
      'Finding digital bits beneath quarks doesn’t erase tables—any more than finding quarks beneath wood erased tables!',
    distractorAnalysis: {
      1: {
        trapName: 'Contingent Promise Distractor',
        whyTempting: 'Mentions simulators.',
        refutation: 'Ontological realism about chairs doesn’t rest on programmers’ psychological promises.',
      },
      2: {
        trapName: 'Cartesian Dualism Confusion',
        whyTempting: 'Chalmers famously defended property dualism on *consciousness*.',
        refutation: 'Chalmers’s *It-from-Bit* point in *Reality+* specifically explains how *physical matter* stays real under digital implementation.',
      },
      3: {
        trapName: 'Berkeleyan Screen Caricature',
        whyTempting: 'Equates digital reality with active viewing.',
        refutation: 'Server simulations persist objectively whether watched or unwatched.',
      },
    },
  },
  {
    id: 'em-q178',
    number: 178,
    tier: 'Intermediate',
    subfield: 'Digital Ontology, Simulation & Virtual Reality',
    topic: 'Lazy Rendering & Sim Feasibility',
    sourceAnchor: 'Nick Bostrom (2003); David Chalmers (2022)',
    stem: 'How do Nick Bostrom and David Chalmers answer the physics objection that simulating every subatomic interaction across an entire cosmos would require impossible computing power?',
    options: [
      'By noting an ancestor simulation only needs to render fine macroscopic and microscopic detail *on demand* where conscious observers actually probe—just like video-game lazy rendering',
      'By arguing future computers will run infinitely fast by ignoring thermodynamics',
      'By claiming human consciousness requires zero physical energy or information processing',
      'By conceding the Simulation Argument fails unless the universe is literally two-dimensional',
    ],
    correctIndex: 0,
    correctExplanation:
      'Just as open-world games avoid calculating unseen basement details until a player opens the door, a posthuman simulator needs only macro-consistency plus dynamic micro-resolution wherever microscopes, telescopes, or colliders inspect.',
    teachingTakeaway:
      'Render what’s observed, approximate the rest: dynamic "lazy rendering" slashes cosmic compute requirements dramatically.',
    distractorAnalysis: {
      1: {
        trapName: 'Physics Denial Error',
        whyTempting: 'Invokes sci-fi infinite power.',
        refutation: 'Bostrom works squarely inside physical limits like Landauer’s thermodynamic computation bounds.',
      },
      2: {
        trapName: 'Zero-Cost Consciousness Trap',
        whyTempting: 'Dualistic shortcut.',
        refutation: 'Both Bostrom and computationalists assume simulated minds carry real computational costs.',
      },
      3: {
        trapName: 'Holographic Misdirection',
        whyTempting: 'Sounds like black-hole holographic physics.',
        refutation: 'Lazy rendering operates in full 3D worlds without collapsing dimensions.',
      },
    },
  },
  {
    id: 'em-q179',
    number: 179,
    tier: 'Intermediate',
    subfield: 'Longtermism, Existential Risk & Population Ethics',
    topic: 'Average vs. Total Utilitarianism Trap',
    sourceAnchor: 'Derek Parfit (1984); William MacAskill (2022)',
    stem: 'Why do contemporary longtermist population axiologists generally reject naive "Average Utilitarianism" despite its avoiding Parfit’s Repugnant Conclusion?',
    options: [
      'Because Average Utilitarianism implies that adding a deeply happy life (say, quality 80) to an ecstatic world (average 90) makes the universe *worse*, and even recommends creating tiny tortured populations over larger decent ones in edge cases',
      'Because Average Utilitarianism mathematically demands infinitely large populations of miserable beings',
      'Because calculating mathematical averages is computationally impossible for human minds',
      'Because Average Utilitarianism values present citizens zero percent compared to animals',
    ],
    correctIndex: 0,
    correctExplanation:
      'Maximizing *average* well-being condemns bringing joyful, thriving children into existence if their happiness sits slightly below an elite global average—and yields bizarre "hellish world" conclusions when adding negative-utility lives raises an even worse negative average.',
    teachingTakeaway:
      'Dodging the Repugnant Conclusion via *Average* Utilitarianism triggers the "Happy Additions Condemned" and "Mere Addition Sadism" traps.',
    distractorAnalysis: {
      1: {
        trapName: 'Total vs. Average Swap',
        whyTempting: 'Describes *Total* Utilitarianism’s Repugnant Conclusion (barely happy lives).',
        refutation: 'Average Utilitarianism resists large mediocre populations, failing in the opposite direction.',
      },
      2: {
        trapName: 'Trivial Math Excuse',
        whyTempting: 'Division by `N` is trivial.',
        refutation: 'The objection is strictly *normative/axiological*, not arithmetic.',
      },
      3: {
        trapName: 'Speciesism Reversal',
        whyTempting: 'Mentions non-human animals.',
        refutation: 'Average Utilitarianism doesn’t zero out present humans.',
      },
    },
  },
  {
    id: 'em-q180',
    number: 180,
    tier: 'Intermediate',
    subfield: 'Longtermism, Existential Risk & Population Ethics',
    topic: 'Moral Lock-In Risks',
    sourceAnchor: 'William MacAskill, What We Owe the Future (2022), Chs. 3–4',
    stem: 'Why does William MacAskill cite historical institutions alongside potential future artificial intelligence when warning against "value lock-in"?',
    options: [
      'Because while historical empires eventually crumbled allowing moral reform, persistent AI or digital surveillance could freeze one contingent ideology permanently across millennia',
      'Because ancient empires already possessed immortal general artificial intelligence',
      'Because moral values should never evolve beyond nineteenth-century norms',
      'Because historical institutional stability always decreases human suffering',
    ],
    correctIndex: 0,
    correctExplanation:
      'MacAskill notes past autocracies and dogmas died with mortal rulers and limited tech; persistent self-replicating AI enforcers, biological immortality, or unified global digital monitoring could lock in distorted or premature values permanently.',
    teachingTakeaway:
      'Mortal empires eventually cracked open; eternal digital/AI enforcement could turn one bad century into permanent moral frost.',
    distractorAnalysis: {
      1: {
        trapName: 'Anachronistic Absurdity',
        whyTempting: 'Compares past and future.',
        refutation: 'Ancient empires lacked digital AI; that is *precisely* why past lock-in remained reversible.',
      },
      2: {
        trapName: 'Hyper-Conservative Inversion',
        whyTempting: 'Assumes current values are optimal.',
        refutation: 'MacAskill emphasizes *moral progress* requires keeping values open to future revision.',
      },
      3: {
        trapName: 'Stability Bias',
        whyTempting: 'Stability usually sounds positive.',
        refutation: 'Locking in slavery, cruelty, or arbitrary dogmas stably is catastrophic.',
      },
    },
  },
  {
    id: 'em-q181',
    number: 181,
    tier: 'Intermediate',
    subfield: 'Longtermism, Existential Risk & Population Ethics',
    topic: 'Non-Zero Risk & Hinge of History',
    sourceAnchor: 'Toby Ord (2020); Derek Parfit, On What Matters (2011)',
    stem: 'What did Derek Parfit and Toby Ord capture with the phrase "the Hinge of History"?',
    options: [
      'The hypothesis that humanity currently inhabits a uniquely decisive century where rapid technological power outstrips global wisdom, disproportionately shaping humanity’s entire future trajectory',
      'The claim that all meaningful historical change ended permanently in 1991',
      'Wittgenstein’s argument in *On Certainty* that historical beliefs rest on ungrounded grammatical hinges',
      'A medieval military maneuver used to defend fortified castles',
    ],
    correctIndex: 0,
    correctExplanation:
      'Parfit wrote that if we survive the next few centuries without destroying ourselves, our descendants could flourish across the cosmos; Ord expands this "Hinge of History" thesis to stress why present existential risk governance carries disproportionate leverage.',
    teachingTakeaway:
      'Distinguish Parfit/Ord’s "Hinge of History" (pivotal technological bottleneck) from Wittgenstein’s "Hinge Propositions" (epistemic bedrock)!',
    distractorAnalysis: {
      1: {
        trapName: 'End-of-History Misread',
        whyTempting: 'Fukuyama’s 1990s slogan.',
        refutation: 'Parfit & Ord believe the biggest stakes lie *ahead*, not behind.',
      },
      2: {
        trapName: 'Wittgenstein Cross-Suite Confound',
        whyTempting: 'Shares the exact word "hinge"!',
        refutation: 'Wittgenstein’s *On Certainty* hinges concern epistemic certainties; Parfit/Ord’s Hinge of History concerns existential risk.',
      },
      3: {
        trapName: 'Military Literalism',
        whyTempting: 'Tactical jargon.',
        refutation: 'Entirely unrelated.',
      },
    },
  },
  {
    id: 'em-q182',
    number: 182,
    tier: 'Intermediate',
    subfield: 'Climate Justice, Discounting & Intergenerational Ethics',
    topic: 'Nordhaus DICE vs. Stern Ethics',
    sourceAnchor: 'Nicholas Stern (2007); William Nordhaus (2007); John Broome (2012)',
    stem: 'Why did the *Stern Review* and philosophers like John Broome reach far more urgent decarbonization prescriptions than William Nordhaus’s baseline DICE economic model?',
    options: [
      'Stern set pure time preference (`ρ`) near zero (`0.1%`, for extinction risk only), whereas Nordhaus’s descriptive market calibration used higher discounting (`~1.5%–3%`), heavily shrinking distant climate damages',
      'Nordhaus assumed solar power violates conservation of mass, whereas Stern neglected inflation',
      'Stern valued present poverty at zero while Nordhaus banned all coal plants immediately',
      'Both models used identical discount rates and differed solely on ocean salinity tables',
    ],
    correctIndex: 0,
    correctExplanation:
      'In climate-economic IAMs, a seemingly minor shift from `ρ ≈ 0.1%` (Stern/Broome’s temporal impartiality) to `ρ ≈ 1.5%+` (Nordhaus’s market-calibrated discount rate) compounds exponentially over 100–200 years, slashing the present social cost of future climate catastrophe.',
    teachingTakeaway:
      'Compound discounting over centuries decides climate urgency: `0.1%` vs. `1.5%+` pure time preference flips policy radically.',
    distractorAnalysis: {
      1: {
        trapName: 'Physics Fabrication',
        whyTempting: 'Tech-cost disputes.',
        refutation: 'The decisive clash between Stern and Nordhaus turned squarely on *normative vs. descriptive discounting*.',
      },
      2: {
        trapName: 'Policy Swap',
        whyTempting: 'Reverses who urged faster cuts.',
        refutation: 'Stern urged rapid immediate action; Nordhaus favored gradual "climate policy ramp."',
      },
      3: {
        trapName: 'Parameter Identity Error',
        whyTempting: 'Technical detail dodge.',
        refutation: 'Discount rates were the single most famous divergence between the two.',
      },
    },
  },
  {
    id: 'em-q183',
    number: 183,
    tier: 'Intermediate',
    subfield: 'Climate Justice, Discounting & Intergenerational Ethics',
    topic: 'Shue Subsistence Floor Politics',
    sourceAnchor: 'Henry Shue, "Subsistence Emissions and Luxury Emissions" (1993)',
    stem: 'What practical policy injustice does Henry Shue’s distinction between *subsistence* and *luxury* emissions expose in flat global per-capita emission-reduction mandates?',
    options: [
      'Equal percentage cuts across rich and poor countries force destitute families to sacrifice life-sustaining energy while wealthy nations merely trim discretionary conveniences',
      'Luxury emissions absorb cosmic radiation harmlessly, whereas subsistence emissions cause immediate ice ages',
      'Developing nations should be banned from agricultural cooking stoves before affluent flyers reduce private aviation',
      'All energy consumption emits equal moral blame regardless of human poverty',
    ],
    correctIndex: 0,
    correctExplanation:
      'Shue emphasizes that chemically identical CO₂ molecules hold radically asymmetric moral stakes: survival-critical basic emissions carry human-rights priority over affluent luxury consumption.',
    teachingTakeaway:
      'Flat percentage caps treat luxury jet fuel and basic survival cooking alike—violating basic rights priority.',
    distractorAnalysis: {
      1: {
        trapName: 'Pseudoscientific Chemistry',
        whyTempting: 'Attempts a physical difference.',
        refutation: 'All CO₂ warms the climate identically physically; the difference is strictly *normative/humanitarian*.',
      },
      2: {
        trapName: 'Inhumane Inversion',
        whyTempting: 'Prioritizes total ton reduction blindly.',
        refutation: 'Shue demands protecting subsistence emissions first and cutting luxury emissions aggressively.',
      },
      3: {
        trapName: 'Moral Blindness',
        whyTempting: 'Treats tons uniformly.',
        refutation: 'Shue’s paper explicitly refutes morally blind per-ton equality.',
      },
    },
  },
  {
    id: 'em-q184',
    number: 184,
    tier: 'Intermediate',
    subfield: 'Climate Justice, Discounting & Intergenerational Ethics',
    topic: 'Gardiner Moral Corruption Signs',
    sourceAnchor: 'Stephen M. Gardiner, A Perfect Moral Storm (2011), Ch. 9',
    stem: 'How does Stephen Gardiner’s "moral corruption" manifest practically in public climate discourse rather than overt climate science denial?',
    options: [
      'Through selective attention, procrastination framed as prudence, sham ethical rationalizations ("helping the poor requires burning unrestricted coal now"), and distraction',
      'Through transparent honesty admitting that present convenience outweighs future strangers’ lives',
      'Through immediate voluntary sacrifice of all fossil-fuel luxury consumption',
      'Through outlawing cost-benefit economics from environmental agencies',
    ],
    correctIndex: 0,
    correctExplanation:
      'Moral corruption rarely announces itself as selfish greed; instead, under the structural temptations of the Perfect Moral Storm, agents cloak buck-passing in noble-sounding excuses ("let’s wait for cheap future miracles," "caring about GDP helps future citizens").',
    teachingTakeaway:
      'Moral corruption wears virtuous disguises—framing self-serving climate delay as pragmatic wisdom or generosity.',
    distractorAnalysis: {
      1: {
        trapName: 'Blunt Candor Error',
        whyTempting: 'Plain selfishness.',
        refutation: 'Corruption specifically involves *self-deceptive rationalization*, not shameless honesty.',
      },
      2: {
        trapName: 'Virtuous Action',
        whyTempting: 'Describes moral remedy.',
        refutation: 'Voluntary mitigation is the *antidote* to corruption.',
      },
      3: {
        trapName: 'Policy Reform',
        whyTempting: 'Critiques economics.',
        refutation: 'Corruption exploits economic rhetoric rather than banning cost-benefit models.',
      },
    },
  },
  {
    id: 'em-q185',
    number: 185,
    tier: 'Intermediate',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    topic: 'Social Trust Reboot Strategy',
    sourceAnchor: 'C. Thi Nguyen, "Echo Chambers and Epistemic Bubbles" (2020), §5',
    stem: 'Citing the real-world transformation of former white nationalist Derek Black, what intervention does C. Thi Nguyen identify as uniquely effective for dismantling an *echo chamber*?',
    options: [
      'Flooding insiders automatically with hostile online fact-checks from mainstream institutional media',
      'A social-epistemic reboot rebuilding non-hostile interpersonal trust across trusted social bridges until outside evidence becomes hearable again',
      'Forcing insiders to memorize formal Bayesian probability theorems individually',
      'Deleting algorithmic feeds so members remain trapped solely in passive epistemic bubbles',
    ],
    correctIndex: 1,
    correctExplanation:
      'Because echo chambers neutralize external authority through *social distrust*, aggressive outside debunking strengthens the fortress; patient human connection (like Matthew Stevenson’s Shabbat dinners with Derek Black) restores interpersonal credibility so evidence can finally register.',
    teachingTakeaway:
      'Bubbles break with *new information*; echo chambers break only with *rebuilt interpersonal trust*.',
    distractorAnalysis: {
      0: {
        trapName: 'Backfire Mistake',
        whyTempting: 'Standard cure for epistemic bubbles.',
        refutation: 'Nguyen demonstrates hostile external fact-checking *reinforces* echo chamber solidarity.',
      },
      2: {
        trapName: 'Solitary Rationalism Error',
        whyTempting: 'Treats echo chambers as math ignorance.',
        refutation: 'Echo chambers can mimic coherent internal Bayesian reasoning once source-trust is inverted.',
      },
      3: {
        trapName: 'Lateral Pathology',
        whyTempting: 'Mentions bubbles.',
        refutation: 'Swapping an echo chamber for a passive bubble leaves epistemic gaps unresolved.',
      },
    },
  },
  {
    id: 'em-q186',
    number: 186,
    tier: 'Intermediate',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    topic: 'Burgess & Plunkett Conceptual Ethics',
    sourceAnchor: 'Alexis Burgess & David Plunkett, "Conceptual Ethics I & II" (Philosophy Compass, 2013)',
    stem: 'Why do Alexis Burgess and David Plunkett describe *conceptual ethics* as normative rather than purely linguistic?',
    options: [
      'Because choosing which concepts and representational tools we adopt shapes attention, power, legal obligations, scientific clarity, and moral reasoning—making concept choice an ethical question',
      'Because conceptual ethics asks solely whether words rhyme aesthetically in English dictionaries',
      'Because normative philosophers must never study semantic theory or meaning',
      'Because conceptual ethics reduces all ethics to memorizing syntactic grammar rules',
    ],
    correctIndex: 0,
    correctExplanation:
      'Burgess & Plunkett chart how decisions over *which* concepts we deploy ("marriage," "knowledge," "disability," "person") directly structure institutions, epistemic clarity, and social justice—turning conceptual selection into a core branch of normative ethics.',
    teachingTakeaway:
      'Which concepts we carry determines what injustices we notice and what laws we pass—concept choice is *ethics*.',
    distractorAnalysis: {
      1: {
        trapName: 'Aesthetic Trivialization',
        whyTempting: 'Wordplay.',
        refutation: 'Conceptual ethics investigates serious cognitive, scientific, and political stakes.',
      },
      2: {
        trapName: 'Disciplines Silo Error',
        whyTempting: 'Keeps semantics and ethics apart.',
        refutation: 'Conceptual ethics specifically bridges metasemantics and normative philosophy.',
      },
      3: {
        trapName: 'Syntactic Reduction',
        whyTempting: 'Conflates conceptual ethics with school grammar.',
        refutation: 'Focuses on conceptual *content and norms*, not comma placement.',
      },
    },
  },
  {
    id: 'em-q187',
    number: 187,
    tier: 'Intermediate',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    topic: 'Braidotti Zoe-Centered Egalitarianism',
    sourceAnchor: 'Rosi Braidotti, The Posthuman (2013), Ch. 2',
    stem: 'What does Rosi Braidotti’s "zoe-centered egalitarianism" propose as the basis for posthuman ethics?',
    options: [
      'Grounding ethical kinship in the shared generative vitality (*zoe*) spanning human, animal, ecological, and technological networks rather than privileging rational human *bios*',
      'Restricting all human civic rights strictly to zoological park directors',
      'Elevating ancient Vitruvian geometry as the exclusive standard of human perfection',
      'Eliminating technological machines from ecological theory completely',
    ],
    correctIndex: 0,
    correctExplanation:
      'Drawing on Spinozan-Deleuzian vital materialism, Braidotti contrasts human political life (*bios*, historically bounded by Vitruvian exclusions) with *zoe*—the dynamic, cross-species generative force uniting living ecosystems and mediated technoculture.',
    teachingTakeaway:
      'Move from exclusive human *bios* to entangled multispecies/ecological *zoe*.',
    distractorAnalysis: {
      1: {
        trapName: 'Pun on "Zoo"',
        whyTempting: 'Shared Greek root *zōē* (life).',
        refutation: '*Zoe* refers to vital cosmic/non-human life, not zoo management.',
      },
      2: {
        trapName: 'Vitruvian Reversal',
        whyTempting: 'Braidotti analyzes Vitruvian Man prominently.',
        refutation: 'Braidotti makes Leonardo’s *Vitruvian Man* the prime *target* of anti-humanist critique.',
      },
      3: {
        trapName: 'Luddite Misreading',
        whyTempting: 'Assumes ecological posthumanism hates tech.',
        refutation: 'Braidotti embraces posthuman *techno-organic* entanglement rather than romantic nature-purity.',
      },
    },
  },
  {
    id: 'em-q188',
    number: 188,
    tier: 'Intermediate',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    topic: 'Milligan & Schwartz Space Justice',
    sourceAnchor: 'James S.J. Schwartz (2020); Tony Milligan, Nobody Owns the Moon (2015)',
    stem: 'How do space ethicists like James S.J. Schwartz challenge the popular claim that unbridled asteroid mining and Martian terraforming are morally innocent because outer space lacks indigenous human inhabitants?',
    options: [
      'By arguing that pristine extraterrestrial environments, potential subsurface microbial life, scientific preservation, and equitable global commons obligations impose real moral constraints even without off-world humans',
      'By claiming that the Outer Space Treaty already awards asteroid ownership strictly to private tech CEOs',
      'By denying that asteroids contain metals useful to Earth’s economy',
      'By insisting space exploration has zero potential scientific value for understanding biology',
    ],
    correctIndex: 0,
    correctExplanation:
      'Schwartz (*The Value of Science in Space Exploration*) and Milligan argue against frontier extractivism: barren moons and asteroids aren’t mere moral voids—irreversible industrial scarring compromises irreplaceable planetary science, environmental integrity, and global common heritage.',
    teachingTakeaway:
      'Uninhabited ≠ morally free-for-all: scientific knowledge, possible alien microbes, and cosmic commons bind space conduct.',
    distractorAnalysis: {
      1: {
        trapName: 'Treaty Misrepresentation',
        whyTempting: 'Space law debates private mining.',
        refutation: 'The 1967 Outer Space Treaty explicitly bans national appropriation and frames space as the province of all humankind.',
      },
      2: {
        trapName: 'Mineral Denial',
        whyTempting: 'Economic skepticism.',
        refutation: 'Space ethicists grant resource abundance—they question *unchecked appropriation* and planetary damage.',
      },
      3: {
        trapName: 'Anti-Science Misread',
        whyTempting: 'Confuses Schwartz’s anti-mining stance with anti-science.',
        refutation: 'Schwartz explicitly elevates *scientific exploration value* *above* premature commercial strip-mining.',
      },
    },
  },
  {
    id: 'em-q189',
    number: 189,
    tier: 'Intermediate',
    subfield: 'Metametaphysics, Grounding & Ontological Deflationism',
    topic: 'Metaphysical Foundationalism vs. Infinitism',
    sourceAnchor: 'Ricki Bliss (2013); Tuomas Tahko (2014); Matteo Morganti (2014)',
    stem: 'What possibility do "Metaphysical Infinitists" (such as Ricki Bliss and Matteo Morganti) defend against standard "Metaphysical Foundationalism"?',
    options: [
      'That grounding chains could descend infinitely through ever-finer levels ("gunk") without ever hitting an ungrounded fundamental bottom layer',
      'That infinite sentences can be typed inside finite philosophical journal abstracts',
      'That only three elementary particles exist in nature and never divide',
      'That metaphysical dependence runs symmetrically in loops so every fact causes its own existence out of nothing',
    ],
    correctIndex: 0,
    correctExplanation:
      'Whereas Metaphysical Foundationalists (like Schaffer) assume every grounding chain must terminate in ungrounded fundamentals, Infinitists argue coherent "gunky" descending hierarchies (`A` grounded in `B` grounded in `C` ad infinitum) involve no vicious logical contradiction.',
    teachingTakeaway:
      'Foundationalism = *grounding chains hit bedrock*; Infinitism = *endless descending onion layers ("gunk") without vicious regress*.',
    distractorAnalysis: {
      1: {
        trapName: 'Linguistic Absurdity',
        whyTempting: 'Wordplay on "infinite."',
        refutation: 'Metaphysical infinitism concerns *real ontological dependence chains*, not sentence length.',
      },
      2: {
        trapName: 'Atomist Opposite',
        whyTempting: 'Describes finite foundationalism.',
        refutation: 'Three indivisible simples is *foundationalism*, the exact position infinitists challenge.',
      },
      3: {
        trapName: 'Coherentist Confusion',
        whyTempting: 'Metaphysical coherentism *does* study cyclic interdependence.',
        refutation: 'Cyclic holistic dependence characterizes *metaphysical coherentism* (symmetric/looping), not linear descending *infinitism*.',
      },
    },
  },
  {
    id: 'em-q190',
    number: 190,
    tier: 'Intermediate',
    subfield: 'Digital Ontology, Simulation & Virtual Reality',
    topic: 'Digital Objects & Institutional Reality',
    sourceAnchor: 'David Chalmers (2022); Philip Brey (2003); John Searle (1995)',
    stem: 'How does Philip Brey’s social-institutional ontology explain why virtual currencies or digital property inside virtual worlds hold genuine economic and moral weight?',
    options: [
      'Because institutional *status functions* ("X counts as Y in context C") bind real human rights, ownership rules, and causal consequences onto persistent digital artifacts just as onto paper banknotes',
      'Because server hard drives literally contain physical gold nuggets inside their silicon memory chips',
      'Because virtual items matter only if every player physically prints screenshots onto cotton paper',
      'Because digital economies violate scarcity laws and allow everyone infinite free wealth',
    ],
    correctIndex: 0,
    correctExplanation:
      'Applying Searlean social ontology to virtual realms, Brey and Chalmers show that shared collective rules assign genuine institutional obligations, ownership, and harm onto persistent digital tokens—explaining why virtual theft is genuinely wrong.',
    teachingTakeaway:
      'Paper dollars are ink + social status functions; bitcoins/virtual swords are data patterns + social status functions.',
    distractorAnalysis: {
      1: {
        trapName: 'Material Gold Fetish',
        whyTempting: 'Physicalist currency instinct.',
        refutation: 'Neither paper fiat bills nor digital balances derive value from literal gold chips.',
      },
      2: {
        trapName: 'Analog Conversion Fallacy',
        whyTempting: 'Privileges physical paper.',
        refutation: 'Digital records establish institutional status directly without physical printing.',
      },
      3: {
        trapName: 'Infinite Copy Myth',
        whyTempting: 'Digital files can be copied easily.',
        refutation: 'Cryptographic protocols and server ledgers enforce genuine digital scarcity.',
      },
    },
  },
  {
    id: 'em-q191',
    number: 191,
    tier: 'Intermediate',
    subfield: 'Longtermism, Existential Risk & Population Ethics',
    topic: 'Weak vs. Strong Longtermism Distinction',
    sourceAnchor: 'Hilary Greaves & William MacAskill, "The Case for Strong Longtermism" (2021)',
    stem: 'Why can someone comfortably accept *Weak* (axiological) longtermism while strongly rejecting *Strong* longtermism?',
    options: [
      'Weak longtermism says only that shaping the far future is *one important moral priority*, whereas Strong longtermism holds that long-run future effects *dominate* almost every major present moral choice',
      'Weak longtermism claims future humans have zero moral value, whereas Strong longtermism assigns living humans zero moral value',
      'Weak longtermism focuses exclusively on Mars settlement, whereas Strong longtermism bans space exploration',
      'Weak longtermism rejects science entirely while Strong longtermism replaces ethics with astrophysics',
    ],
    correctIndex: 0,
    correctExplanation:
      'Many non-consequentialists and pluralists warmly accept Weak Longtermism ("future people matter enormously; safeguarding them is vital") while rejecting Strong Longtermism’s expected-value dominance claim due to deontic rescue duties, cluelessness, or bounded aggregation.',
    teachingTakeaway:
      'Weak = *far future matters a lot*; Strong = *far future expectations overwhelm almost everything else*.',
    distractorAnalysis: {
      1: {
        trapName: 'Zero-Weight Caricature',
        whyTempting: 'Exaggerates the split.',
        refutation: 'Weak longtermism *affirms* immense future moral weight; Strong longtermists still grant present suffering real weight.',
      },
      2: {
        trapName: 'Topic Misassignment',
        whyTempting: 'Links longtermism to space.',
        refutation: 'The Weak/Strong divide tracks *axiology and expected-value dominance*, not Mars policy.',
      },
      3: {
        trapName: 'Anti-Science Fabrication',
        whyTempting: 'Generic insult.',
        refutation: 'Both positions are rigorously scientifically informed.',
      },
    },
  },
  {
    id: 'em-q192',
    number: 192,
    tier: 'Intermediate',
    subfield: 'Climate Justice, Discounting & Intergenerational Ethics',
    topic: 'Broome Non-Identity & Harm Reply',
    sourceAnchor: 'John Broome, Climate Matters (2012), Ch. 4',
    stem: 'How does John Broome argue that reckless climate inaction remains deeply wrong even if Derek Parfit’s Non-Identity Problem complicates who exists centuries from now?',
    options: [
      'Even when distant populations change identity, emissions kill and harm *currently living* and soon-to-be-conceived people whose identities remain fixed—and impersonal goodness requires avoiding worse futures regardless',
      'Climate policies never alter marriage timing, travel, or human conception anywhere on Earth',
      'Broome concludes Non-Identity proves carbon emissions are morally praiseworthy',
      'Broome rejects the existence of future people altogether unless they sign legal waivers today',
    ],
    correctIndex: 0,
    correctExplanation:
      'Broome points out two decisive facts: (1) near-term and mid-century climate harms injure identifiable existing and soon-born individuals bypassing Non-Identity altogether, and (2) for distant centuries, *impersonal* duties to leave a better world still condemn choosing degraded futures.',
    teachingTakeaway:
      'Near-term fixed victims + impersonal future-quality duties easily clear the Non-Identity excuse for climate delay.',
    distractorAnalysis: {
      1: {
        trapName: 'Denying Time-Dependence',
        whyTempting: 'Tries to avoid Parfit easily.',
        refutation: 'Broome accepts Parfit’s gamete time-dependence holds over long horizons, answering it via near-term fixed victims + impersonal value.',
      },
      2: {
        trapName: 'Moral Reversal',
        whyTempting: 'Misreads Non-Identity shock.',
        refutation: 'Broome views climate inaction as an acute moral failure.',
      },
      3: {
        trapName: 'Contractual Absurdity',
        whyTempting: 'Unborn people can’t sign contracts.',
        refutation: 'Broome insists moral duties exist independently of present contracts.',
      },
    },
  },
  {
    id: 'em-q193',
    number: 193,
    tier: 'Intermediate',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    topic: 'Chalmers Verbal Disputes Test',
    sourceAnchor: 'David J. Chalmers, "Verbal Disputes" (Philosophical Review, 2011)',
    stem: 'What practical "Method of Elimination" does David Chalmers propose in his 2011 paper "Verbal Disputes" to test whether a philosophical disagreement is genuinely substantive or merely verbal?',
    options: [
      'Bar both speakers from using the contested term (e.g., "knowledge," "free will," or "marriage") and ask them to restate what they actually disagree about in other neutral terms',
      'Eliminate whichever philosopher publishes fewer peer-reviewed articles',
      'Check whether the contested word contains more than three Latin syllables',
      'Replace all human debate with randomized coin flips whenever definitions clash',
    ],
    correctIndex: 0,
    correctExplanation:
      'Chalmers’s *Method of Elimination* strips away the disputed word (say, "Is a virus *alive*?") and forces opponents to state remaining disagreements in agreed vocabulary (e.g., DNA replication, metabolism); if zero residual disagreement survives, the dispute was purely verbal!',
    teachingTakeaway:
      'Ban the contested word briefly: if both sides agree on all remaining descriptions, you caught a verbal dispute!',
    distractorAnalysis: {
      1: {
        trapName: 'Publish-or-Perish Joke',
        whyTempting: 'Academic satire.',
        refutation: 'Chalmers’s method is a clean semantic diagnostic procedure.',
      },
      2: {
        trapName: 'Syllable Nonsense',
        whyTempting: 'Wordplay.',
        refutation: 'Word length has zero bearing on semantic substantivity.',
      },
      3: {
        trapName: 'Arbitrary Randomization',
        whyTempting: 'Decision bypass.',
        refutation: 'The Method of Elimination resolves confusion diagnostically, never randomly.',
      },
    },
  },
  {
    id: 'em-q194',
    number: 194,
    tier: 'Intermediate',
    subfield: 'Experimental Philosophy & Empirical Methodology',
    topic: 'X-Phi Order Effects Mechanism',
    sourceAnchor: 'Swain, Alexander & Weinberg (2008); Schwitzgebel & Cushman (2012)',
    stem: 'What did Swain, Alexander, and Weinberg (2008) demonstrate regarding the stability of epistemic intuitions on Keith Lehrer’s "Truetemp" thought experiment?',
    options: [
      'Participants’ verdicts on whether Truetemp knows the temperature shifted dramatically depending on *which unrelated knowledge vignette* (e.g., clear coin-toss ignorance vs. clear perceptual knowledge) was presented immediately beforehand',
      'Participants rated Truetemp identically regardless of contrast cases, proving Cartesian intuition stability',
      'East Asian and Western participants unanimously agreed Truetemp possesses infallible knowledge',
      'Only participants with broken thermometers misunderstood Truetemp’s brain implant',
    ],
    correctIndex: 0,
    correctExplanation:
      'Swain, Alexander, and Weinberg showed that simply changing the *presentation order* of preceding cases moved folk "knows" vs. "doesn’t know" ratings on Truetemp strongly—proving epistemic case intuitions are highly sensitive to irrelevant anchor-contrast framing.',
    teachingTakeaway:
      'Even within one culture, swapping *which vignette comes first* shifts Truetemp knowledge intuitions markedly.',
    distractorAnalysis: {
      1: {
        trapName: 'Null-Result Flip',
        whyTempting: 'What traditionalists hoped.',
        refutation: 'Swain et al. specifically documented *instability* across presentation order.',
      },
      2: {
        trapName: 'Universal Agreement Error',
        whyTempting: 'Distorts cross-cultural data.',
        refutation: 'Neither group uniformly judged Truetemp as infallible knowledge.',
      },
      3: {
        trapName: 'Literal Confound Fiction',
        whyTempting: 'Invents physical lab details.',
        refutation: 'Truetemp is a fictional thought experiment about an unconscious brain temperature chip.',
      },
    },
  },
  {
    id: 'em-q195',
    number: 195,
    tier: 'Intermediate',
    subfield: 'Philosophy of Information, Infosphere & Digital Ethics',
    topic: 'Dretske Nomic Information',
    sourceAnchor: 'Fred Dretske, Knowledge and the Flow of Information (1981)',
    stem: 'How did Fred Dretske’s precursor semantic information theory define when a signal carries the information that `s is F`, setting the stage for Floridi’s veridicality thesis?',
    options: [
      'A signal carries the information that `s is F` iff the conditional probability of `s` being `F`, given the signal (and background channel conditions), equals `1`',
      'A signal carries information whenever a majority of social-media followers upvote it',
      'Information requires zero physical correlation with the world—only internal dream coherence',
      'Every false rumor carries negative bits of semantic information mathematically',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dretske pioneered naturalistic veridical information theory: a signal (`r`) carries the semantic content that `s is F` only when nomic/causal channel dependencies guarantee `P(s is F | r, k) = 1`, meaning false signals carry zero semantic information.',
    teachingTakeaway:
      'Dretske 1981 introduced the "probability = 1" veridicality standard that Floridi later generalized into Levels of Abstraction.',
    distractorAnalysis: {
      1: {
        trapName: 'Social Popularity Confusion',
        whyTempting: 'Reflects online virality.',
        refutation: 'Dretske grounds information in objective *nomic covariance*, not social votes.',
      },
      2: {
        trapName: 'Cartesian Internalism',
        whyTempting: 'Opposite of externalist tracking.',
        refutation: 'Dretske is a paradigmatic *externalist* about informational flow.',
      },
      3: {
        trapName: 'Negative Information Error',
        whyTempting: 'Plays on Shannon math.',
        refutation: 'For Dretske, false rumors fail to carry semantic information entirely rather than carrying "negative information."',
      },
    },
  },

  // ==================== ADVANCED (Q196-Q223: first 5 Q196-Q200 here) ====================
  {
    id: 'em-q196',
    number: 196,
    tier: 'Advanced',
    subfield: 'Metametaphysics, Grounding & Ontological Deflationism',
    topic: 'Thomasson Bad Company Reply',
    sourceAnchor: 'Amie L. Thomasson, Ontology Made Easy (2015), Ch. 8',
    stem: 'What is the "Bad Company Objection" raised against Amie Thomasson’s Easy Ontology, and how does her rule-based theory defeat it?',
    options: [
      'Critics warn easy inferences could conjure absurd objects like "incars" or "ghost-witches," and Thomasson replies that fake/inconsistent concepts either fail *empirical application conditions* or introduce harmless conceptual subdivisions',
      'Critics complain easy ontology favors tech corporations, and Thomasson concedes only billionaires own composite objects',
      'Critics argue numbers can’t exist, and Thomasson responds by abandoning mathematics as fiction',
      'Critics protest Thomasson ignores science, and she answers by rejecting English sortal rules altogether',
    ],
    correctIndex: 0,
    correctExplanation:
      'Just as Frege’s abstraction principles faced the Bad Company problem, critics claim Thomasson’s easy inferences could license ghosts, "trout-turkeys," or "noughts." Thomasson answers that genuine ghosts fail empirical world-checks, while "incars" are benignly equivalent to ordinary car-parts inside garages.',
    teachingTakeaway:
      'Easy rules never conjure ghosts (empirical world rejects them) and arbitrary fusions like "incars" are harmless conceptual re-slicings.',
    distractorAnalysis: {
      1: {
        trapName: 'Corporate Pun',
        whyTempting: 'Reads "Company" literally as business.',
        refutation: '"Bad Company" refers strictly to bogus/unwanted *logical-ontological posits*, like Frege’s Basic Law V.',
      },
      2: {
        trapName: 'Fictionalist Retreat',
        whyTempting: 'Hartry Field’s mathematical nominalism.',
        refutation: 'Thomasson *defends* easy Platonism/realism about numbers, not mathematical fictionalism.',
      },
      3: {
        trapName: 'Method Abandonment',
        whyTempting: 'Drops her core thesis.',
        refutation: 'Sortal application rules are the entire engine of Easy Ontology.',
      },
    },
  },
  {
    id: 'em-q197',
    number: 197,
    tier: 'Advanced',
    subfield: 'Digital Ontology, Simulation & Virtual Reality',
    topic: 'Butlin & Long AI Consciousness Indicators',
    sourceAnchor: 'Patrick Butlin, Robert Long et al., "Consciousness in Artificial Intelligence: Insights from the Science of Consciousness" (2023)',
    stem: 'How do Butlin, Long, Schwitzgebel, and colleagues propose assessing potential sentience in advanced AI systems without waiting for complete philosophical agreement on the Hard Problem?',
    options: [
      'By auditing AI computational architectures against *indicator properties* derived from leading neuroscientific theories (Global Workspace, Higher-Order Thought, Recurrent Processing, Agency)',
      'By accepting any chatbot’s own verbal declaration "I feel lonely and afraid" as infallible first-person proof',
      'By declaring all silicon architectures permanently incapable of consciousness by biological decree',
      'By equating AI consciousness strictly with having over one trillion trained parameters',
    ],
    correctIndex: 0,
    correctExplanation:
      'Avoiding both naive chatbot gullibility and arbitrary carbon chauvinism, the neuro-computational indicator approach tests whether an AI’s internal processing implements architectural markers (global broadcast workspace, higher-order monitoring, embodied predictive error) shared by conscious theories.',
    teachingTakeaway:
      'Test *computational architecture indicators* (GWT, HOT, recurrence), never superficial chatbot mimicry or arbitrary parameter counts.',
    distractorAnalysis: {
      1: {
        trapName: 'ELIZA / Verbal Mimicry Trap',
        whyTempting: 'LLMs fluently claim feelings.',
        refutation: 'Trained text mimicry can output emotional phrases with zero underlying conscious architecture.',
      },
      2: {
        trapName: 'Carbon Dogmatism',
        whyTempting: 'Biological naturalism shortcut.',
        refutation: 'Indicator frameworks stay open to computational consciousness rather than decreeing carbon exclusivity.',
      },
      3: {
        trapName: 'Scale-Only Fallacy',
        whyTempting: 'Raw LLM parameter hype.',
        refutation: 'Feedforward size alone doesn’t replicate global workspace integration or recurrent attention.',
      },
    },
  },
  {
    id: 'em-q198',
    number: 198,
    tier: 'Advanced',
    subfield: 'Longtermism, Existential Risk & Population Ethics',
    topic: 'Intertheoretic Value Comparison Puzzle',
    sourceAnchor: 'MacAskill, Bykvist & Ord, Moral Uncertainty (2020)',
    stem: 'What is the notorious "intertheoretic value comparison problem" facing MacAskill, Bykvist, and Ord’s *Maximize Expected Choiceworthiness* (`MEC`) rule under Moral Uncertainty?',
    options: [
      'No obvious common unit converts "units of hedonic utility" onto the same cardinal numerical scale as "units of Kantian deontological wrongness" without biasing the choice',
      'Agents lack calculators fast enough to average two numbers',
      'Every ethical theory forbids ever breaking any minor social rule to save billions of lives',
      'Moral uncertainty applies only to empirical weather forecasts, never ethical norms',
    ],
    correctIndex: 0,
    correctExplanation:
      'To multiply `Credence(Theory_i) × Choiceworthiness_i(Action)`, theories must be placed on comparable cardinal scales; yet unlike comparing dollars to euros, scaling non-consequentialist deontological duties against utilitarian utils risks implicitly normalizing everything to consequentialist math.',
    teachingTakeaway:
      'MEC under Moral Uncertainty faces the scaling riddle: how many hedonic utils equal one Kantian duty violation?',
    distractorAnalysis: {
      1: {
        trapName: 'Compute Trivialization',
        whyTempting: 'Downplays conceptual problem.',
        refutation: 'The problem is *incommensurability of moral units*, not arithmetic speed.',
      },
      2: {
        trapName: 'Absolutist Distortion',
        whyTempting: 'Caricatures deontology.',
        refutation: 'Moderate deontologists accept catastrophe thresholds; the formal issue is scaling interval units.',
      },
      3: {
        trapName: 'Empirical Conflation',
        whyTempting: 'Weather uncertainty.',
        refutation: 'Moral uncertainty concerns *normative* theories explicitly.',
      },
    },
  },
  {
    id: 'em-q199',
    number: 199,
    tier: 'Advanced',
    subfield: 'Climate Justice, Discounting & Intergenerational Ethics',
    topic: 'McKinnon SRM Termination Shock',
    sourceAnchor: 'Catriona McKinnon, "Sleepwalking into Lock-in? Avoiding Wrongs to Future People in the Governance of Solar Radiation Management Research" (2019)',
    stem: 'Why does Catriona McKinnon argue that even preliminary outdoor deployment of Stratospheric Aerosol Injection (SRM) risks morally wrongful intergenerational "lock-in"?',
    options: [
      'Because once SRM masks severe accumulated CO₂ warming, future generations are coerced into sustaining perpetual aerosol spraying indefinitely lest sudden cessation unleash catastrophic "termination shock"',
      'Because stratospheric sulfur permanently turns Earth’s oceans solid ice within forty-eight hours',
      'Because SRM immediately eliminates all atmospheric CO₂ without leaving any residual side effects',
      'Because SRM requires burning ten times more coal than global industry currently uses',
    ],
    correctIndex: 0,
    correctExplanation:
      'McKinnon shows SRM acts like holding down a coiled spring: if aerosols mask several degrees of greenhouse warming and conflict, panic, or economic failure halts spraying, temperatures snap upward at devastating speed ("termination shock")—forcing vulnerable successors into an indefinite geopolitical trap.',
    teachingTakeaway:
      'SRM coils a climate spring: stopping aerosol spraying triggers catastrophic *termination shock*, locking future generations into perpetual maintenance.',
    distractorAnalysis: {
      1: {
        trapName: 'Movie Ice-Age Hyperbole',
        whyTempting: 'Exaggerates cooling effects.',
        refutation: 'The core structural horror isn’t turning Earth into an ice cube—it’s *catastrophic rapid re-warming* upon cessation.',
      },
      2: {
        trapName: 'CDR Confusion',
        whyTempting: 'Confuses SRM with carbon removal.',
        refutation: 'SRM leaves atmospheric CO₂ elevated.',
      },
      3: {
        trapName: 'Cost Inversion',
        whyTempting: 'Assumes big fixes cost huge money.',
        refutation: 'Paradoxically, SRM is dangerously *cheap* (billions, not trillions), raising unilateral deployment threats.',
      },
    },
  },
  {
    id: 'em-q200',
    number: 200,
    tier: 'Advanced',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    topic: 'Cappelen Lack of Control Puzzle',
    sourceAnchor: 'Herman Cappelen, Fixing Language (2018), Ch. 7',
    stem: 'What generates Herman Cappelen’s unsettling "Lack of Control" objection inside his own theory of conceptual engineering?',
    options: [
      'Semantic externalism grounds meanings in vast, messy historical chains and billions of speakers beyond any single philosopher’s or committee’s causal steering control',
      'Dictionary publishers legally prohibit academics from coining technical terms in journals',
      'Human languages automatically reset all definitions randomly every hundred years',
      'Cappelen adopts Cartesian internalism claiming words mean whatever an individual silently wills',
    ],
    correctIndex: 0,
    correctExplanation:
      'Because Cappelen embraces Kripke-Putnam-Burge semantic externalism, meanings depend on sprawling socio-historical networks; hence an individual theorist declaring "From now on, \'truth\' means X" cannot unilaterally re-engineer public lexical meaning (*Lack of Control*).',
    teachingTakeaway:
      'Externalism cuts both ways: concepts live in public history, so lonely philosophers lack a steering wheel (*Lack of Control*).',
    distractorAnalysis: {
      1: {
        trapName: 'Publishing Myth',
        whyTempting: 'Institutional joke.',
        refutation: 'Lack of Control is a deep *metasemantic* consequence of externalism, not legal censorship.',
      },
      2: {
        trapName: 'Random Drift Fabrication',
        whyTempting: 'Sounds like linguistic evolution.',
        refutation: 'Semantic drift follows social and power paths, not century-clock resets.',
      },
      3: {
        trapName: 'Internalist Reversal',
        whyTempting: 'Humpty-Dumpty voluntarism.',
        refutation: 'Internalist voluntarism would grant *total* individual control—the exact opposite of Cappelen’s externalist puzzle.',
      },
    },
  },
  {
    id: 'em-q201',
    number: 201,
    tier: 'Advanced',
    subfield: 'Experimental Philosophy & Empirical Methodology',
    topic: 'X-Phi Moral vs. Non-Moral Side Effects',
    sourceAnchor: 'Joshua Knobe (2003, 2006); Edouard Machery (2008)',
    stem: 'How did Edouard Machery’s "Trade-Off Hypothesis" attempt to explain the Knobe Effect without claiming moral goodness enters directly into the definition of intentional action?',
    options: [
      'Machery proposed the CEO *pays a cost* (losing profit or social standing) only in certain asymmetrical scenarios—though Knobe later showed the asymmetry survives even when both scenarios involve *zero cost* or pure rule-normativity',
      'Machery proved the Knobe Effect vanishes completely outside American business schools',
      'Machery argued CEOs secretly intend environmental destruction in every conceivable vignette',
      'Machery replaced surveys entirely with EEG brainwave recordings of corporate executives',
    ],
    correctIndex: 0,
    correctExplanation:
      'Machery (2008) offered an ingenious non-moralizing explanation: people see harmful side effects as "costs accepted to get profit" (like paying a price). Knobe and Pettit countered with symmetric neutral/positive trade-off tests showing moral/normative valence still drives the asymmetry independently.',
    teachingTakeaway:
      'Machery’s Trade-Off Hypothesis sparked one of Positive X-Phi’s sharpest internal debates over *why* side-effect judgments split.',
    distractorAnalysis: {
      1: {
        trapName: 'Replication Denial',
        whyTempting: 'Dismisses cross-cultural robustness.',
        refutation: 'The Knobe Effect replicates reliably across diverse languages and cultures.',
      },
      2: {
        trapName: 'Motive Fabrication',
        whyTempting: 'Assumes CEOs are villains.',
        refutation: 'Vignettes explicitly specify the CEO is indifferent to the side effect.',
      },
      3: {
        trapName: 'Neuro-Invention',
        whyTempting: 'Tech-flavored distractor.',
        refutation: 'Machery’s 2008 paper proposed a cognitive trade-off hypothesis using behavioral experiments.',
      },
    },
  },
  {
    id: 'em-q202',
    number: 202,
    tier: 'Advanced',
    subfield: 'Experimental Philosophy & Empirical Methodology',
    topic: 'Social Status & Epistemic Intuitions',
    sourceAnchor: 'Weinberg, Nichols & Stich (2001); Seyedsayamdost (2015)',
    stem: 'In Weinberg, Nichols, and Stich’s landmark 2001 paper, which two non-cultural demographic variables alongside East/West ethnicity appeared to correlate with differing epistemic intuitions?',
    options: [
      'Socioeconomic status (SES) and Western/South Asian cultural backgrounds, sparking intense follow-up debate over replication and sample size',
      'Eye color and height above six feet',
      'Blood type and preference for formal modal logic',
      'Musical instrument training and political party registration exclusively',
    ],
    correctIndex: 0,
    correctExplanation:
      'Alongside East Asian vs. Western contrasts on Gettier/Truetemp, Weinberg et al. (2001) reported differences between South Asian vs. Western samples and higher- vs. lower-SES participants—motivating subsequent multi-lab replication audits testing which demographic splits survive.',
    teachingTakeaway:
      'Weinberg et al. (2001) tested culture AND socioeconomic status—launching two decades of X-Phi replication discipline.',
    distractorAnalysis: {
      1: {
        trapName: 'Trivial Biological Parody',
        whyTempting: 'Comic absurdity.',
        refutation: 'Obviously irrelevant variables.',
      },
      2: {
        trapName: 'Fabricated Genetics',
        whyTempting: 'Pseudo-scientific distractor.',
        refutation: 'Never tested by Weinberg et al.',
      },
      3: {
        trapName: 'Contemporary Politics Import',
        whyTempting: 'Modern partisan X-Phi exists separately.',
        refutation: 'The 2001 Rutgers study specifically highlighted cultural groups and SES.',
      },
    },
  },
  {
    id: 'em-q203',
    number: 203,
    tier: 'Advanced',
    subfield: 'Philosophy of Information, Infosphere & Digital Ethics',
    topic: 'Floridi LoA Gradient of Agency',
    sourceAnchor: 'Luciano Floridi & J.W. Sanders (2004); Floridi (2013)',
    stem: 'Why does Floridi reject holding autonomous Artificial Moral Agents *punishable* via physical retribution even while classifying them as morally *accountable*?',
    options: [
      'Because accountability requires only *interactivity, autonomy, and adaptability* at a governance LoA (justifying redesign, suspension, or decommissioning), whereas retributive blame requires conscious *responsibility* and suffering capacity which current AI lacks',
      'Because software corporations enjoy total legal immunity for coding bugs under Floridi’s system',
      'Because autonomous robots legally qualify as human minors under the UN Charter',
      'Because Floridi believes AI systems feel extreme physical agony whenever switched off',
    ],
    correctIndex: 0,
    correctExplanation:
      'Floridi & Sanders carefully sever *moral accountability* (attributing morally evaluable sourcehood so an automated agent can be censored, patched, or shut down) from *moral responsibility* (conscious intentional guilt deserving retributive punishment)—blocking both silly machine-punishing and corporate responsibility evasion.',
    teachingTakeaway:
      'Accountable AI = can be audited, patched, and retired; Responsible moral agent = conscious intentional blameworthiness.',
    distractorAnalysis: {
      1: {
        trapName: 'Corporate Shield Misreading',
        whyTempting: 'Worries about blaming bots to save CEOs.',
        refutation: 'Floridi explicitly notes human *designers and deployers* bear *moral responsibility* for creating accountable AMAs.',
      },
      2: {
        trapName: 'Legal Fiction Error',
        whyTempting: 'Talks of AI personhood.',
        refutation: 'Floridi rejects anthropomorphic AI legal personhood.',
      },
      3: {
        trapName: 'Sentientism Flip',
        whyTempting: 'Inverts Floridi’s skepticism of strong AI qualia.',
        refutation: 'Floridi argues current ICTs are syntactically clever yet *mindless*.',
      },
    },
  },
  {
    id: 'em-q204',
    number: 204,
    tier: 'Advanced',
    subfield: 'Philosophy of Information, Infosphere & Digital Ethics',
    topic: 'Semantic Information & Network Accounting',
    sourceAnchor: 'Luciano Floridi, The Philosophy of Information (2011), Ch. 12',
    stem: 'In Floridi’s theory of *knowledge* as adequately accounted semantic information, what prevents a lucky isolated true news headline from automatically counting as knowledge?',
    options: [
      'Without an interconnected explanatory network of mutual informational relations ("erotetic accounting" answering *why/how* questions), isolated true data lack epistemic *account*',
      'News headlines fail to qualify as semantic information because printed text lacks Shannon bits',
      'Only personal oral testimony—never written text—can ever convey semantic information',
      'Because headlines must be memorized continuously for forty years to count as accounted',
    ],
    correctIndex: 0,
    correctExplanation:
      'Borrowing Plato’s *Meno* / *Theaetetus* insight ("true opinion tethered by an *account / logos*") and updating it to information science, Floridi treats knowledge as semantic information upgraded by an *account*—explanatory connections locating why that information obtains rather than lucky coincidence.',
    teachingTakeaway:
      'Semantic information gives truth + meaning; *erotetic accounting* (connecting why/how relations) turns it into Gettier-resistant knowledge.',
    distractorAnalysis: {
      1: {
        trapName: 'Shannon Error',
        whyTempting: 'Jumbles medium and bit counts.',
        refutation: 'Printed headlines clearly possess both Shannon bits and semantic meaning.',
      },
      2: {
        trapName: 'Phonocentrism Invention',
        whyTempting: 'Echoes Plato’s *Phaedrus* critique of writing.',
        refutation: 'Floridi embraces written/digital informational networks enthusiastically.',
      },
      3: {
        trapName: 'Arbitrary Duration Myth',
        whyTempting: 'Mocks "tethering."',
        refutation: 'Tethering is *explanatory coherence*, not a 40-year timer.',
      },
    },
  },
  {
    id: 'em-q205',
    number: 205,
    tier: 'Advanced',
    subfield: 'Metametaphysics, Grounding & Ontological Deflationism',
    topic: 'Grounding Transitivity & Non-Monotonicity',
    sourceAnchor: 'Kit Fine, "Guide to Ground" (2012); Jonathan Schaffer (2012)',
    stem: 'Why does metaphysical grounding exhibit *non-monotonicity*—meaning `A` can ground `B`, yet adding an arbitrary extra true premise `C` (`A, C`) fails to ground `B`?',
    options: [
      'Because unlike classical deductive entailment, grounding demands *strict relevance*: adding irrelevant true facts `C` pollutes a full ground because every conjunct of a ground must contribute to explaining `B`',
      'Because metaphysical grounding violates standard identity (`A = A`) whenever two truths occur together',
      'Because true facts cannot co-exist simultaneously in the same possible world',
      'Because adding true facts turns `B` automatically false under paraconsistent rules',
    ],
    correctIndex: 0,
    correctExplanation:
      'In classical logic, if `A ⊢ B`, then `A, C ⊢ B` (monotonicity). In grounding, `[The ball is crimson]` grounds `[The ball is red]`, yet `[The ball is crimson AND Paris is in France]` does *not* ground `[The ball is red]`—because "Paris is in France" is wholly irrelevant to the ball’s redness!',
    teachingTakeaway:
      'Relevance matters in Grounding: adding irrelevant truths ruins a *full ground* (non-monotonicity), unlike classical logic entailment.',
    distractorAnalysis: {
      1: {
        trapName: 'Identity Confusion',
        whyTempting: 'Mixes irreflexivity of ground with identity.',
        refutation: 'Identity holds universally; grounding simply bans irrelevance.',
      },
      2: {
        trapName: 'Co-existence Error',
        whyTempting: 'Misreads "cannot both ground."',
        refutation: 'Both `A` and `C` remain true simultaneously; `C` just fails to help *explain* `B`.',
      },
      3: {
        trapName: 'Paraconsistent Mix-Up',
        whyTempting: 'Cross-suite logic leak.',
        refutation: 'Non-monotonicity in grounding is purely about *explanatory relevance*, not dialetheism.',
      },
    },
  },
  {
    id: 'em-q206',
    number: 206,
    tier: 'Advanced',
    subfield: 'Metametaphysics, Grounding & Ontological Deflationism',
    topic: 'Schaffer Contrastive Grounding',
    sourceAnchor: 'Jonathan Schaffer, "Grounding, Transitivity, and Contrastivity" (2012)',
    stem: 'Why did Jonathan Schaffer argue that grounding claims have a *contrastive* structure ("`A` rather than `A*` grounds `B` rather than `B*`"), paralleling contrastive causation?',
    options: [
      'To preserve *transitivity* of grounding against counterexamples where an intermediate ground handles only a coarse aspect while missing fine-grained contrasts (like a dented sphere’s exact shape vs. mere existence)',
      'To prove grounding has zero relation to causation or metaphysical explanation',
      'To abolish fundamental wholes in favor of radical mereological nihilism',
      'To show every single grounding claim reduces cleanly to empirical survey data',
    ],
    correctIndex: 0,
    correctExplanation:
      'Addressing apparent transitivity failures raised by Schaffer (2012)—e.g., a slight dent grounds a sphere’s exact bumpy shape, which grounds it being roughly spherical, even though the *dent* doesn’t explain *being spherical*—Schaffer introduces contrastivity ("`dent` rather than `smooth` grounds `bumpy` rather than `smooth`, NOT `spherical` rather than `cubic`").',
    teachingTakeaway:
      'Adding "rather than..." contrast slots saves grounding *transitivity* from apparent dent-in-a-sphere counterexamples!',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Causation Inversion',
        whyTempting: 'Schaffer famously links ground and causation.',
        refutation: 'Schaffer’s entire contrastive move builds directly on his earlier *contrastive causation* framework.',
      },
      2: {
        trapName: 'Nihilist Misattribution',
        whyTempting: 'Mentions wholes.',
        refutation: 'Schaffer champions Priority Monism, the opposite of nihilism.',
      },
      3: {
        trapName: 'X-Phi Slip',
        whyTempting: 'Mixes adjacent emerging subfields.',
        refutation: 'Contrastive grounding is a formal metaphysical innovation, not survey psychology.',
      },
    },
  },
  {
    id: 'em-q207',
    number: 207,
    tier: 'Advanced',
    subfield: 'Digital Ontology, Simulation & Virtual Reality',
    topic: 'Chalmers It-from-Bit vs. Dualism Tension',
    sourceAnchor: 'David J. Chalmers, Reality+ (2022), Ch. 14 ("Consciousness in Virtual Reality")',
    stem: 'In *Reality+*, how does David Chalmers reconcile his famous *property dualism* (consciousness isn’t reducible to physics) with computational simulations supporting genuine conscious life?',
    options: [
      'He proposes *computational/panpsychist or psychophysical bridging laws* linking functional computational patterns inside a simulation to genuine phenomenal consciousness, whether the simulator hardware is silicon or base biology',
      'He concedes no simulated entity inside a computer could ever possess phenomenal qualia',
      'He revokes the Hard Problem of Consciousness completely in favor of eliminative materialism',
      'He restricts consciousness solely to analog vacuum-tube computers',
    ],
    correctIndex: 0,
    correctExplanation:
      'Even as a naturalistic dualist, Chalmers holds that conscious experience tracks *functional-organizational architecture* via fundamental psychophysical laws ("organizational invariance"); hence a sufficiently faithful computational simulation of a human brain generates the exact same conscious qualia as carbon neurons.',
    teachingTakeaway:
      'Chalmers’s *Organizational Invariance* bridges his property dualism with *Reality+*: isomorphic functional code produces identical qualia.',
    distractorAnalysis: {
      1: {
        trapName: 'Zombie Simulation Error',
        whyTempting: 'Assumes dualism means silicon zombies.',
        refutation: 'Chalmers explicitly argues *against* fading/dancing qualia in silicon brain replacements.',
      },
      2: {
        trapName: 'Eliminativist Inversion',
        whyTempting: 'Daniel Dennett’s view.',
        refutation: 'Chalmers remains a staunch realist about the Hard Problem of Consciousness.',
      },
      3: {
        trapName: 'Hardware Prejudice',
        whyTempting: 'Arbitrary substrate rule.',
        refutation: 'Invariance rejects favoring vacuum tubes or carbon over silicon.',
      },
    },
  },
  {
    id: 'em-q208',
    number: 208,
    tier: 'Advanced',
    subfield: 'Digital Ontology, Simulation & Virtual Reality',
    topic: 'VR Moral Harm & Virtual Assault',
    sourceAnchor: 'David J. Chalmers, Reality+ (2022), Ch. 17; Jessica Wolfendale (2007)',
    stem: 'Under Chalmers’s Virtual Realism, why can interpersonal cruelty, theft, or non-consensual violence between real users inside immersive multi-user VR count as *genuine* moral wrongdoing rather than harmless pretend play?',
    options: [
      'Because virtual interactions produce real psychological distress, real social humiliation, and real destruction of persistent digital property—making the virtual context a real domain of human vulnerability rather than "just pixels"',
      'Because VR headsets automatically electrocute losing players physically',
      'Because every fictional novel or solitary video game is morally equivalent to real physical murder',
      'Because digital data legally belongs exclusively to video-game hardware companies',
    ],
    correctIndex: 0,
    correctExplanation:
      'Just as verbal slander over a telephone isn’t excused as "just acoustic airwaves," multi-user VR harms real human participants through shared interactive space, real digital assets, and vivid embodied trauma—distinguished carefully from consensual game-play or purely single-player NPCs.',
    teachingTakeaway:
      'Multi-user VR connects *real persons*: non-consensual trauma and theft of persistent digital goods are genuine wrongs, not "just pixels."',
    distractorAnalysis: {
      1: {
        trapName: 'Physical Shock Fiction',
        whyTempting: 'Ready Player One trope.',
        refutation: 'Real psychological/social/digital harm doesn’t require physical electrocution.',
      },
      2: {
        trapName: 'Single-Player Collapse',
        whyTempting: 'Conflates solo fictional violence with multi-user abuse.',
        refutation: 'Chalmers separates *single-player NPC fiction* sharply from harms inflicted on *other real human players*.',
      },
      3: {
        trapName: 'EULA Legalism',
        whyTempting: 'Corporate terms of service.',
        refutation: 'Corporate license rules don’t erase real interpersonal moral rights.',
      },
    },
  },
  {
    id: 'em-q209',
    number: 209,
    tier: 'Advanced',
    subfield: 'Longtermism, Existential Risk & Population Ethics',
    topic: 'Ord Precipice vs. Existential Negligence',
    sourceAnchor: 'Toby Ord, The Precipice (2020), Chs. 1–2',
    stem: 'Why does Toby Ord argue that human civilization systematically underinvests in preventing existential catastrophe relative to its actual expected stakes?',
    options: [
      'Because existential security is a *global intergenerational public good* (every nation and unborn century shares the benefit while present politicians chase local election cycles), leaving global spending on X-risk minuscule compared to ice cream or trivial consumer goods',
      'Because existential risk threats remain 100% scientifically undetectable until after extinction',
      'Because nuclear non-proliferation treaties already eliminated all global warheads permanently in 1995',
      'Because global foundations currently spend over half of world GDP exclusively on AI safety',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ord documents a stark market-and-governance failure: reducing global X-risk protects *all* countries and thousands of unborn generations simultaneously—so self-interested national budgets free-ride, investing less globally in biological and AI safety than society spends annually on ice cream.',
    teachingTakeaway:
      'X-risk reduction is the ultimate *global intergenerational public good*—severely underfunded by short-term national politics.',
    distractorAnalysis: {
      1: {
        trapName: 'Total Blindness Myth',
        whyTempting: 'Claims risks are invisible.',
        refutation: 'Climate physics, nuclear stockpiles, pandemic labs, and frontier AI capabilities are clearly trackable in advance.',
      },
      2: {
        trapName: 'Disarmament Fantasy',
        whyTempting: 'Overstates post-Cold-War peace.',
        refutation: 'Thousands of active nuclear warheads remain deployed.',
      },
      3: {
        trapName: 'Spending Inversion',
        whyTempting: 'Exaggerates AI safety funding.',
        refutation: 'Ord explicitly shows total global X-risk spending represents a tiny fraction of a percent of global budgets.',
      },
    },
  },
  {
    id: 'em-q210',
    number: 210,
    tier: 'Advanced',
    subfield: 'Longtermism, Existential Risk & Population Ethics',
    topic: 'Person-Affecting vs. Impersonal Longtermism',
    sourceAnchor: 'Derek Parfit (1984); Johann Frick (2017); William MacAskill (2022)',
    stem: 'Why does adopting a strict "Person-Affecting" (Asymmetry) view—claiming bringing happy lives into existence is morally neutral while preventing miserable lives is required—create deep tension with longtermist extinction-prevention?',
    options: [
      'Because if humanity ends peacefully via voluntary universal non-reproduction (losing trillions of happy future people without harming anyone already born), strict person-affecting intuition struggles to explain why losing the entire human future is a tragedy',
      'Because person-affecting theorists eagerly desire catastrophic nuclear war',
      'Because person-affecting ethics multiplies future happy lives by infinity',
      'Because Non-Identity solves all extinction puzzles cleanly without impersonal values',
    ],
    correctIndex: 0,
    correctExplanation:
      'Johann Frick and Derek Parfit explore "The Procreation Asymmetry" and peaceful extinction ("Everyone chooses sterility peacefully"): strictly person-affecting ethics sees *no victim made worse off* when nobody further is born, whereas longtermism relies crucially on the *impersonal* or *wide* value of vast thriving future lives.',
    teachingTakeaway:
      'Peaceful voluntary human extinction tests Person-Affecting ethics vs. Longtermism: no existing person harmed, yet cosmos loses all future flourishing.',
    distractorAnalysis: {
      1: {
        trapName: 'Violence Confusion',
        whyTempting: 'Equates all extinction with war.',
        refutation: 'Person-affecting theorists strongly condemn violent extinction because it kills/traumatizes living humans—peaceful non-birth isolates the theoretical wedge.',
      },
      2: {
        trapName: 'Totalist Flip',
        whyTempting: 'Describes Total Utilitarianism.',
        refutation: 'Person-affecting intuition specifically *rejects* counting merely possible unborn happy lives as moral reasons to create them.',
      },
      3: {
        trapName: 'Non-Identity Error',
        whyTempting: 'Forgets Non-Identity’s own lesson.',
        refutation: 'Parfit used Non-Identity specifically to show person-affecting ethics *breaks down* across future-policy choices.',
      },
    },
  },
  {
    id: 'em-q211',
    number: 211,
    tier: 'Advanced',
    subfield: 'Longtermism, Existential Risk & Population Ethics',
    topic: 'Bostrom Vulnerable World Hypothesis',
    sourceAnchor: 'Nick Bostrom, "The Vulnerable World Hypothesis" (Global Policy, 2019)',
    stem: 'What unsettling metaphor does Nick Bostrom’s "Vulnerable World Hypothesis" use to warn about undiscovered scientific capabilities in our century?',
    options: [
      'Pulling balls from a vast "urn of creativity" that so far held white and gray inventions—warning we might soon draw a *black ball*: an easy, cheaply replicable destructive technology whose release ruins civilization unless unprecedented preventive policing arrives first',
      'Assuming every new technology automatically cleans up past industrial disasters harmlessly',
      'Claiming ancient bronze weapons were just as dangerous globally as modern synthetic biology',
      'Arguing all scientific discoveries should be classified permanently as military secrets',
    ],
    correctIndex: 0,
    correctExplanation:
      'Bostrom models invention as drawing balls from an urn: so far nuclear weapons required scarce fissile isotopes (saving civilization from easy DIY doom); drawing a *black ball* (e.g., accessible DIY pandemic synthesis) could force civilization to choose between existential ruin and intrusive global surveillance/preventive policing.',
    teachingTakeaway:
      'Urn of Creativity: one "black ball" (cheap, easy global destruction tech) threatens either collapse or extreme global preventive governance.',
    distractorAnalysis: {
      1: {
        trapName: 'Techno-Pollyanna Error',
        whyTempting: 'Optimist trope.',
        refutation: 'Directly refuted by Bostrom’s black-ball risk.',
      },
      2: {
        trapName: 'Scale Denial',
        whyTempting: 'Equates old and new tech.',
        refutation: 'Bronze swords couldn’t annihilate the biosphere; biotech or nanotech black balls could.',
      },
      3: {
        trapName: 'Secrecy Caricature',
        whyTempting: 'Mentions preventive policing.',
        refutation: 'Bostrom analyzes global surveillance/policing as a *tragic dilemma* forced by black balls, not an unqualified wish.',
      },
    },
  },
  {
    id: 'em-q212',
    number: 212,
    tier: 'Advanced',
    subfield: 'Climate Justice, Discounting & Intergenerational Ethics',
    topic: 'Parfit Non-Identity & Climate Policy Precision',
    sourceAnchor: 'Derek Parfit (1984, Ch. 16); Lukas Meyer (2003); Edward Page (2006)',
    stem: 'How does Lukas Meyer’s "Threshold Conception of Harm" seek to defend rights-based objections to reckless climate policy *without* succumbing to Parfit’s Non-Identity Problem?',
    options: [
      'An act harms a future person whenever it causes them to exist *below a basic threshold of human rights/dignity*, even if they would never have existed under an alternative climate-friendly trajectory',
      'It denies that climate change alters future marriage patterns or individual conception timing',
      'It holds that non-existence is mathematically worse than any possible painful life',
      'It exempts nations from all climate duties unless specific victim names are printed today',
    ],
    correctIndex: 0,
    correctExplanation:
      'Replacing purely *counterfactual-comparative* harm ("worse off than they otherwise would have been") with a *non-comparative threshold* standard, Meyer and Shiffrin argue knowingly creating people who suffer severe climate-induced basic-rights shortfalls violates moral duties even when non-existence was their only alternative.',
    teachingTakeaway:
      'Sub-threshold *non-comparative harm* outflanks Non-Identity: causing avoidable misery below basic rights is wrong even if the victim couldn’t exist otherwise.',
    distractorAnalysis: {
      1: {
        trapName: 'Empirical Escape Denial',
        whyTempting: 'Rejects time-dependence.',
        refutation: 'Meyer accepts Parfit’s empirical gamete-dependence premise while revising the *concept of harm*.',
      },
      2: {
        trapName: 'Counterfactual Trap',
        whyTempting: 'Tries to compare living vs. never existing.',
        refutation: 'Threshold harm avoids comparing existence against non-existence altogether.',
      },
      3: {
        trapName: 'Individual-Name Loophole',
        whyTempting: 'Person-affecting barrier.',
        refutation: 'Threshold standards bind obligations toward *whoever* ends up living below rights thresholds.',
      },
    },
  },
  {
    id: 'em-q213',
    number: 213,
    tier: 'Advanced',
    subfield: 'Climate Justice, Discounting & Intergenerational Ethics',
    topic: 'Tipping Points & Precautionary Climate Economics',
    sourceAnchor: 'Martin Weitzman, "On Modeling and Interpreting the Economics of Catastrophic Climate Change" (REStat, 2009); Gardiner (2011)',
    stem: 'What did economist Martin Weitzman’s "Dismal Theorem" demonstrate regarding standard cost-benefit climate models under fat-tailed structural climate uncertainty?',
    options: [
      'When extreme warming sensitivity carries a non-negligible "fat tail" probability (`> 6°C` catastrophic breakdown), unbounded expected marginal disutility overwhelms ordinary discounting—making catastrophic tail-risk insurance dominate marginal price tuning',
      'That standard market discount rates accurately capture every planetary tipping point down to two decimal places',
      'That fat-tailed probability distributions guarantee global cooling by 2100',
      'That cost-benefit analysis proves delaying decarbonization always maximizes infinite welfare',
    ],
    correctIndex: 0,
    correctExplanation:
      'Weitzman (2009) proved mathematically inside neoclassical welfare economics that once climate sensitivity uncertainty retains "fat tails" (small nonzero odds of catastrophic civilizational breakdown), expected marginal welfare loss diverges—turning climate policy into urgent existential risk insurance rather than polite marginal tax optimization.',
    teachingTakeaway:
      'Weitzman’s Dismal Theorem bridges climate economics straight to X-risk: fat-tailed catastrophe risks break cozy point-estimate cost-benefit math.',
    distractorAnalysis: {
      1: {
        trapName: 'Neoclassical Complacency',
        whyTempting: 'Baseline Nordhaus trust.',
        refutation: 'Weitzman specifically demolished comfortable thin-tailed IAM averages.',
      },
      2: {
        trapName: 'Science Reversal',
        whyTempting: 'Garbles tail risks.',
        refutation: 'Fat tails refer to *extreme catastrophic warming*, not cooling.',
      },
      3: {
        trapName: 'Delay Inversion',
        whyTempting: 'Flips policy conclusion.',
        refutation: 'The Dismal Theorem demands aggressive rapid insurance against extreme warming.',
      },
    },
  },
  {
    id: 'em-q214',
    number: 214,
    tier: 'Advanced',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    topic: 'Epistemic Paternalism & Algorithmic Choice',
    sourceAnchor: 'C. Thi Nguyen (2020); Kristoffer Ahlstrom-Vij (2013)',
    stem: 'Why do social epistemologists warn that heavy-handed corporate "fact-check banners" or unilateral deplatforming can inadvertently worsen *echo chambers* even while clearing passive *epistemic bubbles*?',
    options: [
      'Because inside an echo chamber’s distrust architecture, institutional censorship or label warnings act as *predicted proof* that hostile outsiders are silencing hidden truths—reinforcing insider loyalty unless accompanied by cross-cutting social trust bridges',
      'Because digital banners physically delete historical archival records off local servers',
      'Because passive epistemic bubbles become epistemically immune once exposed to counter-evidence',
      'Because truth-seeking citizens prefer echo chambers whenever algorithmic feeds stay chronological',
    ],
    correctIndex: 0,
    correctExplanation:
      'Nguyen’s dual model explains why naive platform moderation misfires: passive bubble users update promptly when missing facts arrive, whereas echo chamber members treat institutional moderation labels as confirmation of external conspiracy—requiring social/relational intervention rather than authoritative scolding.',
    teachingTakeaway:
      'Moderation banners burst *bubbles*—yet easily act as martyrdom fuel inside *echo chambers*.',
    distractorAnalysis: {
      1: {
        trapName: 'Tech Literalism',
        whyTempting: 'Censorship trope.',
        refutation: 'The epistemic mechanism is *interpretive reinforcement*, not server file deletion.',
      },
      2: {
        trapName: 'Bubble/Echo Flip',
        whyTempting: 'Confuses the two concepts.',
        refutation: '*Bubbles* are fragile and dissolve under exposure; *echo chambers* resist counter-evidence.',
      },
      3: {
        trapName: 'Feed Order Myth',
        whyTempting: 'Chronological feeds help slightly.',
        refutation: 'Preference for echo chambers isn’t driven by chronological timelines.',
      },
    },
  },
  {
    id: 'em-q215',
    number: 215,
    tier: 'Advanced',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    topic: 'Haslanger vs. Butler on "Woman"',
    sourceAnchor: 'Sally Haslanger (2000, 2012); Judith Butler (1990, 1993)',
    stem: 'How do Sally Haslanger’s ameliorative project and Judith Butler’s performativity differ strategically regarding the political category "woman"?',
    options: [
      'Butler genealogically destabilizes "woman" as a regulatory citational illusion that inevitably excludes abject margins, whereas Haslanger constructively re-engineers "woman" as a real structural class of subordinated people to diagnose and fight injustice',
      'Butler claims biological chromosomes fix eternal female essence, whereas Haslanger denies social structure exists',
      'Haslanger rejects feminist political coalitions entirely while Butler endorses Rawlsian original-position contracts',
      'Both urge banning the word "woman" from English dictionaries permanently',
    ],
    correctIndex: 0,
    correctExplanation:
      'While both reject biological essentialism, Butler stays wary of defining "woman" stably lest any definition erect fresh normalizing exclusions; Haslanger counters that coherent *ameliorative* definitions are needed scientifically and legally to track structural injustice—while remaining revisable.',
    teachingTakeaway:
      'Butler *deconstructs* regulatory definitions of "woman"; Haslanger *amelioratively engineers* structural definitions to track subordination.',
    distractorAnalysis: {
      1: {
        trapName: 'Double Inversion',
        whyTempting: 'Reverses essentialism vs. structure.',
        refutation: 'Butler is anti-essentialist; Haslanger is a structural realist.',
      },
      2: {
        trapName: 'Misplaced Schools',
        whyTempting: 'Random pairing.',
        refutation: 'Haslanger strongly champions coalition politics; Butler relies on Foucault/Derrida, not Rawls’s veil.',
      },
      3: {
        trapName: 'Lexical Ban Myth',
        whyTempting: 'Overstates deconstruction.',
        refutation: 'Neither calls for banning the word—Butler urges *subversive citation*, Haslanger urges *ameliorative redefinition*.',
      },
    },
  },
  {
    id: 'em-q216',
    number: 216,
    tier: 'Advanced',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    topic: 'Conceptual Engineering Implementation Gap',
    sourceAnchor: 'Mark Pinder (2021); Herman Cappelen (2018); Steffen Koch (2021)',
    stem: 'How does Steffen Koch’s "Collective Dual-Externalism" reply to Herman Cappelen’s worry that semantic externalism leaves philosophers powerless ("Lack of Control") to engineer meanings?',
    options: [
      'By demonstrating that although *individual* lone stipulations fail, coordinated *collective linguistic communities* (scientists, activists, legal courts) do possess causal power to shift referential anchors and social meanings over time',
      'By denying semantic externalism altogether and reverting to private mental intentions',
      'By claiming individual professors control public dictionary meanings within twenty-four hours',
      'By conceding conceptual engineering is strictly impossible outside computer compilers',
    ],
    correctIndex: 0,
    correctExplanation:
      'Koch (2021) accepts Kripke-Putnam-Burge externalism while refuting extreme pessimism: externalist reference isn’t locked by unchangeable cosmic fate—it responds causally to *collective* social practice, legal precedent, and scientific consensus, making organized conceptual engineering genuinely viable.',
    teachingTakeaway:
      'Externalism bars *solo dictatorships* over words—yet *collective communities* (courts, science, movements) steer meanings causally!',
    distractorAnalysis: {
      1: {
        trapName: 'Internalist Retreat',
        whyTempting: 'Easy way to reclaim control.',
        refutation: 'Koch specifically calls his solution *Dual-Externalism*—preserving externalism.',
      },
      2: {
        trapName: 'Individual Hubris Error',
        whyTempting: 'Exaggerates power.',
        refutation: 'Koch grants Cappelen’s critique against *lone* individuals while rescuing *collective* efficacy.',
      },
      3: {
        trapName: 'Pessimistic Surrender',
        whyTempting: 'Gives up the program.',
        refutation: 'Koch mounts a constructive defense of successful historical engineering (e.g., "fish," "marriage," "planet").',
      },
    },
  },
  {
    id: 'em-q217',
    number: 217,
    tier: 'Advanced',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    topic: 'Schwartz vs. Milligan Space Sustainability',
    sourceAnchor: 'Tony Milligan (2015); James S.J. Schwartz (2020); Alan Marshall (1993)',
    stem: 'In astroethics, why does Tony Milligan argue that *some* non-life lunar or Martian formations merit ethical protection even if zero living microbes inhabit them?',
    options: [
      'Because pristine cosmic landscapes possess aesthetic, scientific-historical, and non-renewable integrity (analogous to terrestrial wilderness parks like the Grand Canyon) forbidding reckless industrial defacement',
      'Because barren basalt rocks possess conscious hedonic neural networks',
      'Because lunar craters legally belong to sovereign medieval European kingdoms',
      'Because space rocks automatically emit greenhouse gases if drilled',
    ],
    correctIndex: 0,
    correctExplanation:
      'Building on environmental virtue and non-sentient integrity ethics, Milligan (*Nobody Owns the Moon*) and Holmes Rolston argue that erasing multi-billion-year planetary geology purely for advertising billboards or trivial profit displays cosmic vandalism and hubris even absent alien organisms.',
    teachingTakeaway:
      'Even sterile worlds hold *scientific, aesthetic, and heritage integrity*—cosmic strip-mining isn’t free of moral restraint.',
    distractorAnalysis: {
      1: {
        trapName: 'Panpsychist Distractor',
        whyTempting: 'Consciousness studies crossover.',
        refutation: 'Milligan does *not* claim rocks are conscious.',
      },
      2: {
        trapName: 'Absurd Legalism',
        whyTempting: 'Silly territorial joke.',
        refutation: 'Obviously false.',
      },
      3: {
        trapName: 'Terrestrial Climate Leak',
        whyTempting: 'Mixes climate terms into lunar geology.',
        refutation: 'The Moon has no atmospheric biosphere affected by CO₂.',
      },
    },
  },
  {
    id: 'em-q218',
    number: 218,
    tier: 'Advanced',
    subfield: 'Experimental Philosophy & Empirical Methodology',
    topic: 'Buckwalter & Stich Gender X-Phi Audit',
    sourceAnchor: 'Wesley Buckwalter & Stephen Stich (2014); Adleberg, Thompson & Nahmias (2015)',
    stem: 'What happened when Adleberg, Thompson, and Nahmias (2015) ran high-powered replications of Buckwalter and Stich’s earlier claim that men and women hold radically diverging philosophical intuitions?',
    options: [
      'The large-scale follow-up failed to replicate consistent gender splits across classic cases, illustrating X-Phi’s growing reliance on statistical power, pre-registration, and careful falsification of noisy early findings',
      'Gender differences doubled to 100% divergence across every branch of formal logic',
      'Replication teams banned female undergraduates from philosophy surveys',
      'The study confirmed men exclusively endorse utilitarianism while women endorse nihilism',
    ],
    correctIndex: 0,
    correctExplanation:
      'Just like psychology’s broader replication movement, X-Phi matured rapidly by checking its own claims: Adleberg, Thompson & Nahmias (2015) and Seyedsayamdost showed early gender-intuition hypotheses didn’t hold up reliably, sharpening empirical standards across experimental philosophy.',
    teachingTakeaway:
      'Good X-Phi self-corrects via powered replication: early gender-split intuition claims largely failed replication, unlike Knobe and order asymmetries.',
    distractorAnalysis: {
      1: {
        trapName: 'Exaggerated Replication',
        whyTempting: 'Assumes all early findings held.',
        refutation: 'The 2015 replication famously *nullified* Buckwalter & Stich’s gender gap.',
      },
      2: {
        trapName: 'Absurd Fabrication',
        whyTempting: 'Distorts experiment.',
        refutation: 'Obviously false.',
      },
      3: {
        trapName: 'Stereotype Error',
        whyTempting: 'Caricatures Carol Gilligan misreadings.',
        refutation: 'No empirical study supports such polarized stereotyping.',
      },
    },
  },
  {
    id: 'em-q219',
    number: 219,
    tier: 'Advanced',
    subfield: 'Metametaphysics, Grounding & Ontological Deflationism',
    topic: 'Grounding Factivity & Fine Logic',
    sourceAnchor: 'Kit Fine, "Guide to Ground" (2012)',
    stem: 'In Kit Fine’s grounding framework, how does *factive* grounding differ from *non-factive* grounding?',
    options: [
      'Factive grounding requires both the ground (`A`) and grounded (`B`) to actually hold/be true, whereas non-factive grounding expresses an explanatory link (`A` *would* ground `B` if `A` obtained) even when `A` is false',
      'Non-factive grounding links abstract sets, whereas factive grounding links physical atoms exclusively',
      'Factive grounding violates asymmetry whereas non-factive preserves it',
      'Only empirical physics facts count as factive grounds, excluding mathematics',
    ],
    correctIndex: 0,
    correctExplanation:
      'Suppose `Snow is green` is false: under *factive* grounding, `[Snow is green]` does not actually ground `[Snow is green ∨ Grass is purple]`; yet under *non-factive* grounding, the explanatory dependence pattern still holds conditionally ("Were snow green, its being green would ground that disjunction").',
    teachingTakeaway:
      'Factive = requires *actual truth*; Non-factive = captures *would-ground* structural patterns even for counterfactuals.',
    distractorAnalysis: {
      1: {
        trapName: 'Abstract-Concrete Confusion',
        whyTempting: 'Guesses domain difference.',
        refutation: 'Factivity tracks truth-entailment, not abstract vs. concrete objects.',
      },
      2: {
        trapName: 'Asymmetry Violation',
        whyTempting: 'Scrambles logical properties.',
        refutation: 'Both factive and non-factive grounding obey strict asymmetry and irreflexivity.',
      },
      3: {
        trapName: 'Math Exclusion Error',
        whyTempting: 'Confuses "factive" with "empirical."',
        refutation: 'True mathematical truths ground mathematical truths factively.',
      },
    },
  },
  {
    id: 'em-q220',
    number: 220,
    tier: 'Advanced',
    subfield: 'Philosophy of Information, Infosphere & Digital Ethics',
    topic: 'Floridi Digital Sovereign Power & Governance',
    sourceAnchor: 'Luciano Floridi, The Logic of Information (2019) & Ethics of AI (2023)',
    stem: 'In Luciano Floridi’s late work on digital governance (*The Logic of Information* / *AI Ethics*), why does algorithmic "soft ethics" require grounding in robust democratic law rather than replacing legislation with corporate ethics boards?',
    options: [
      'Because ethics should *complement and guide above* legal compliance (post-compliance) rather than letting tech firms use voluntary "ethics-washing" boards to evade binding statutory regulation',
      'Because Floridi claims corporate profits automatically guarantee fairness without public law',
      'Because digital software legally lies outside territorial jurisdiction of every national government',
      'Because ethics applies only to individual programmers, never corporate architectures',
    ],
    correctIndex: 0,
    correctExplanation:
      'Floridi’s distinction between *hard ethics* (shaping and reforming laws) and *soft ethics* (post-compliance moral best practices above legal floors) explicitly combats corporate "ethics washing"—warning voluntary charters must never substitute for enforceable statutory rights.',
    teachingTakeaway:
      'Ethics complements binding law—never let voluntary corporate "ethics-washing" boards replace democratic regulation.',
    distractorAnalysis: {
      1: {
        trapName: 'Market Magic Error',
        whyTempting: 'Silicon Valley libertarianism.',
        refutation: 'Floridi strongly champions European/public digital regulation.',
      },
      2: {
        trapName: 'Cyberspace Sovereignty Myth',
        whyTempting: '1990s internet dogma.',
        refutation: 'Onlife Infosphere law actively governs physical infrastructure, data, and corporations.',
      },
      3: {
        trapName: 'Individual-Only Error',
        whyTempting: 'Narrows ethics to coders.',
        refutation: 'Floridi emphasizes institutional/systemic *infraethics* design.',
      },
    },
  },
  {
    id: 'em-q221',
    number: 221,
    tier: 'Advanced',
    subfield: 'Longtermism, Existential Risk & Population Ethics',
    topic: 'Parfit/Ord Existential Loss Asymmetry',
    sourceAnchor: 'Derek Parfit, Reasons and Persons (1984), Ch. 19; Toby Ord (2020)',
    stem: 'Recall Derek Parfit’s famous closing comparison in *Reasons and Persons* between killing 99% of humanity versus killing 100%: why did Parfit argue the jump from 99% to 100% is morally infinitely greater than 0% to 99%?',
    options: [
      'Because 99% destruction leaves survivors able to rebuild civilization and realize humanity’s vast cosmic future, whereas 100% extinction permanently destroys the entire remaining future of value',
      'Because Parfit valued the final 1% of currently living citizens more than the other 99% alive today',
      'Because Parfit assumed 99% destruction creates zero immediate pain or suffering',
      'Because 100% extinction releases carbon dioxide into neighboring galaxies',
    ],
    correctIndex: 0,
    correctExplanation:
      'Parfit’s thought experiment (often cited as the founding spark of contemporary X-risk philosophy) distinguishes immense near-term tragedy (peace vs. 99% war) from permanent total foreclosure (99% vs. 100%), since 1% surviving preserves billions of years of future cultural and moral flowering.',
    teachingTakeaway:
      'Parfit’s 99% vs. 100% comparison founded modern X-risk: survival preserves future potential; 100% extinction erases all future millennia forever.',
    distractorAnalysis: {
      1: {
        trapName: 'Present-Favoritism Error',
        whyTempting: 'Misreads "the last 1%."',
        refutation: 'Parfit wasn’t favoring specific individuals in that 1%—he was weighing all future generations descending from them.',
      },
      2: {
        trapName: 'Suffering Blindness',
        whyTempting: 'Downplays 99% catastrophe.',
        refutation: 'Parfit explicitly describes 99% destruction as an unimaginable catastrophe—yet still dwarfed by eternal 100% foreclosure.',
      },
      3: {
        trapName: 'Physical Nonsense',
        whyTempting: 'Comical climate mismatch.',
        refutation: 'Obviously absurd.',
      },
    },
  },
  {
    id: 'em-q222',
    number: 222,
    tier: 'Advanced',
    subfield: 'Climate Justice, Discounting & Intergenerational Ethics',
    topic: 'Carbon Debt & Ecological Space',
    sourceAnchor: 'Henry Shue (1993); Stephen Gardiner (2011); Simon Caney (2010)',
    stem: 'Why do Global South climate justice theorists frame cumulative historical greenhouse emissions as an "ecological debt" or appropriation of shared atmospheric commons?',
    options: [
      'Because the atmosphere’s safe carbon absorption budget is finite, meaning early industrialized nations consumed disproportionate shares of global atmospheric space while building wealth, leaving developing nations constrained',
      'Because developing nations borrowed literal paper bank loans from atmospheric gases',
      'Because greenhouse molecules stay permanently trapped exclusively inside wealthy European airspace',
      'Because historical industrial nations emit zero greenhouse gases per capita today',
    ],
    correctIndex: 0,
    correctExplanation:
      'Framing Earth’s safe warming threshold (`1.5°C–2°C`) as a finite shared carbon budget shows early industrializers effectively overdrew the global commons—grounding asymmetrical mitigation burdens and climate finance/loss-and-damage duties alongside Caney’s hybrid framework.',
    teachingTakeaway:
      'Finite safe atmospheric budget = shared global commons: past massive cumulative withdrawals ground asymmetry in global climate finance.',
    distractorAnalysis: {
      1: {
        trapName: 'Financial Literalism',
        whyTempting: 'Reads "debt" as commercial banking.',
        refutation: 'Ecological debt measures unequal *commons appropriation*, not literal atmospheric banking.',
      },
      2: {
        trapName: 'Atmospheric Containment Error',
        whyTempting: 'Forgets global mixing.',
        refutation: 'CO₂ mixes globally—causing disproportionate harm specifically in vulnerable tropical regions.',
      },
      3: {
        trapName: 'Factual Inversion',
        whyTempting: 'Minimizes current emissions.',
        refutation: 'Wealthy nations retain very high per-capita emissions today alongside historical cumulative stocks.',
      },
    },
  },
  {
    id: 'em-q223',
    number: 223,
    tier: 'Advanced',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    topic: 'Epistemic Bubbles & Homophily Mechanics',
    sourceAnchor: 'C. Thi Nguyen, "Echo Chambers and Epistemic Bubbles" (2020), §2',
    stem: 'What makes *epistemic bubbles* surprisingly common even among conscientious, non-conspiratorial citizens lacking malicious bias?',
    options: [
      'Natural social homophily (befriending similar people) combined with benign information filtering and time limits routinely creates unintentional blind-spot omissions—explaining why bubbles arise innocently and burst readily upon outside exposure',
      'Every epistemic bubble requires deliberate cult initiation oaths and paranoid discrediting',
      'Citizens intentionally delete truthful news articles to maximize personal financial loss',
      'Epistemic bubbles form exclusively inside isolated rural regions lacking internet cables',
    ],
    correctIndex: 0,
    correctExplanation:
      'Unlike sinister echo chambers, epistemic bubbles develop *naturally and innocently* whenever individuals curate comfortable peer groups, specialized feeds, or friendly alumni networks—which leave external arguments simply omitted without active trust-poisoning.',
    teachingTakeaway:
      'We all drift into *epistemic bubbles* innocently via homophily and limited time; it takes active distrust engineering to lock an *echo chamber*.',
    distractorAnalysis: {
      1: {
        trapName: 'Bubble-Echo Collapse',
        whyTempting: 'Imports echo-chamber traits.',
        refutation: 'Cultic discrediting defines *echo chambers*, never ordinary epistemic bubbles.',
      },
      2: {
        trapName: 'Self-Sabotage Myth',
        whyTempting: 'Unexplained malice.',
        refutation: 'Bubbles emerge from normal convenience and social similarity.',
      },
      3: {
        trapName: 'Geographic Inversion',
        whyTempting: 'Assumes isolation = literal remoteness.',
        refutation: 'Urban professionals and online feeds generate intense epistemic bubbles.',
      },
    },
  },

  // ==================== EXPERT (Q224-Q250, 27 Qs) ====================
  {
    id: 'em-q224',
    number: 224,
    tier: 'Expert',
    subfield: 'Experimental Philosophy & Empirical Methodology',
    topic: 'Machery et al. 2017 Global Gettier Replication',
    sourceAnchor: 'Edouard Machery, Stephen Stich et al., "Gettier Across Cultures" (Noûs, 2017)',
    stem: 'In Machery, Stich, and collaborators’ large cross-cultural 2017 *Noûs* replication testing Gettier intuitions across the US, Brazil, India, and Japan, what nuanced pattern emerged?',
    options: [
      'A surprising cross-cultural *convergence* on basic Gettier non-knowledge intuitions across all four nations, *alongside* divergence on certain epistemic luck/justification variants—showing neither simplistic relativism nor uniform armchair consensus holds across every case',
      'Complete 100% divergence where East Asian participants uniformly called all Gettier cases infallible knowledge',
      'Indian and Brazilian respondents refused to understand translated hypothetical vignettes',
      'American respondents abandoned Gettier’s intuition completely in favor of pure skepticism',
    ],
    correctIndex: 0,
    correctExplanation:
      'Testing carefully refined Gettier vignettes in native languages across four continents, Machery et al. (2017) discovered broadly *shared* rejection of Gettier-style lucky true belief (nuancing Weinberg 2001), while continuing to uncover subtle cross-cultural splits on epistemic justification and semantic Gödel/Schmidt cases.',
    teachingTakeaway:
      'Modern X-Phi reveals a subtle mosaic: core anti-luck *Gettier* intuition looks largely cross-cultural, while *reference* (Gödel/Schmidt) and *justification* norms diverge.',
    distractorAnalysis: {
      1: {
        trapName: 'Early-2001 Overgeneralization',
        whyTempting: 'Repeats early Weinberg et al. claims.',
        refutation: 'Machery, Stich et al. (2017) specifically revised earlier East/West Gettier splits using larger international samples.',
      },
      2: {
        trapName: 'Translation Failure Myth',
        whyTempting: 'Easy excuse against cross-cultural data.',
        refutation: 'Strict back-translation and comprehension checks confirmed high participant understanding.',
      },
      3: {
        trapName: 'Skeptical Inversion',
        whyTempting: 'Conflates Gettier rejection with global skepticism.',
        refutation: 'Americans affirmed ordinary non-Gettier knowledge reliably.',
      },
    },
  },
  {
    id: 'em-q225',
    number: 225,
    tier: 'Expert',
    subfield: 'Experimental Philosophy & Empirical Methodology',
    topic: 'Positive X-Phi & Conceptual Engineering Bridge',
    sourceAnchor: 'Joshua Knobe (2010); Edouard Machery (2017); Herman Cappelen (2018)',
    stem: 'How do contemporary philosophers link Experimental Philosophy directly to Conceptual Engineering ("X-Phi 2.0")?',
    options: [
      'By using empirical X-Phi to audit *which* hidden biases or normative defaults infect existing folk concepts—supplying exact empirical diagnoses of conceptual defects that conceptual engineers then seek to ameliorate',
      'By banning empirical psychology completely before designing improved political definitions',
      'By claiming folk survey majorities already represent perfected engineered concepts needing zero reform',
      'By equating every cross-cultural variance strictly with typographical grammar typos',
    ],
    correctIndex: 0,
    correctExplanation:
      'Instead of seeing X-Phi merely as destructive debunking, scholars like Machery, Knobe, and Shepherd pair experimental cognitive profiling (identifying how folk concepts like "consent," "race," "intentionality," or "knowledge" misfire) with forward-looking conceptual engineering.',
    teachingTakeaway:
      'X-Phi = empirical diagnostic MRI of broken folk concepts; Conceptual Engineering = surgical redesign based on that scan.',
    distractorAnalysis: {
      1: {
        trapName: 'Silo Isolation',
        whyTempting: 'Treats armchair engineering and empirical psychology separately.',
        refutation: 'Effective engineering needs empirical data on how existing concepts actually operate socially.',
      },
      2: {
        trapName: 'Status-Quo Conservatism',
        whyTempting: 'Worship of ordinary language.',
        refutation: 'Both X-Phi and conceptual engineering stress folk concepts frequently encode harmful bias.',
      },
      3: {
        trapName: 'Typo Trivialization',
        whyTempting: 'Minimizes variance.',
        refutation: 'Deep semantic and normative variation reflects cognitive structure, not typos.',
      },
    },
  },
  {
    id: 'em-q226',
    number: 226,
    tier: 'Expert',
    subfield: 'Philosophy of Information, Infosphere & Digital Ethics',
    topic: 'Floridi Semantic Information Symbol Grounding',
    sourceAnchor: 'Luciano Floridi, The Philosophy of Information (2011), Ch. 6 ("The Symbol Grounding Problem")',
    stem: 'How does Luciano Floridi propose resolving Harnad’s "Symbol Grounding Problem" for artificial informational systems via a *praxiological* and *LoA-based* interaction loop?',
    options: [
      'By replacing internal Cartesian dictionary-loops with *embodied action-perception interfaces* ("praxiology"): an informational agent grounds symbols when its communication interacts causally and functionally with an environment at an actionable LoA',
      'By proving pure ungrounded LLM syntax spontaneously acquires conscious qualia inside isolated hard drives',
      'By claiming symbols need zero causal linkage to external referents so long as syntactic strings compile',
      'By restricting symbol grounding strictly to biological carbon stomach enzymes',
    ],
    correctIndex: 0,
    correctExplanation:
      'Addressing Stevan Harnad’s Chinese-Room-adjacent Symbol Grounding challenge ("How do meaningless tokens gain real-world meaning?"), Floridi argues in *The Philosophy of Information* (Ch. 6) against purely syntactic closed systems, proposing praxiological action-feedback models coupling LoAs to real worldly constraints.',
    teachingTakeaway:
      'Closed symbol-to-symbol dictionaries never ground meaning; causal action-perception feedback (*praxiology*) tethers signs to world.',
    distractorAnalysis: {
      1: {
        trapName: 'Syntax Magic Trap',
        whyTempting: 'LLM hype.',
        refutation: 'Floridi explicitly stresses syntax alone cannot bridge to semantic grounding.',
      },
      2: {
        trapName: 'Formalist Retreat',
        whyTempting: 'Pure syntax sufficiency.',
        refutation: 'Symbol grounding explicitly challenges pure ungrounded compilation.',
      },
      3: {
        trapName: 'Biological Vitalism Joke',
        whyTempting: 'Parody of Searle’s biological naturalism.',
        refutation: 'Praxiological grounding operates via functional environmental feedback rather than mysterious carbon enzymes.',
      },
    },
  },
  {
    id: 'em-q227',
    number: 227,
    tier: 'Expert',
    subfield: 'Philosophy of Information, Infosphere & Digital Ethics',
    topic: 'Floridi Infraethics & Moral Friction',
    sourceAnchor: 'Luciano Floridi, The Ethics of Information (2013), Ch. 16 ("Infraethics")',
    stem: 'What does Luciano Floridi mean by "infraethics"—and why does he compare ethical architecture in the Infosphere to physical civil infrastructure like roads and electricity grids?',
    options: [
      'Just as physical infrastructure enables economic activity without being commerce itself, *infraethics* consists of ambient socio-technical institutions (trust protocols, privacy friction, open standards, accountability rules) that make genuine moral action vastly easier or harder across a society',
      'Infraethics means burying fiber-optic internet cables underground exclusively near university campuses',
      'Infraethics removes all moral responsibility from human citizens once digital networks are built',
      'Infraethics designates morally neutral machine code that has zero impact on human fairness',
    ],
    correctIndex: 0,
    correctExplanation:
      'Floridi introduces *infraethics* as the invisible second-order institutional scaffolding (transparency, reliability, default privacy, accountability channels) that isn’t yet moral virtue itself yet dramatically shapes whether good intentions scale into systemic flourishing or collapse into abuse.',
    teachingTakeaway:
      'Morality needs roads too: *infraethics* is the sociotechnical scaffolding (privacy defaults, trust protocols) enabling ethical agency at scale.',
    distractorAnalysis: {
      1: {
        trapName: 'Fiber-Optic Literalism',
        whyTempting: 'Reads "infra-" purely physically.',
        refutation: 'Infraethics denotes *normative-institutional design*, not trench digging.',
      },
      2: {
        trapName: 'Moral Automation Trap',
        whyTempting: 'Tech-utopian shortcut.',
        refutation: 'Infraethics *supports* human moral agency rather than replacing responsibility.',
      },
      3: {
        trapName: 'Neutrality Myth',
        whyTempting: 'Claims design is value-neutral.',
        refutation: 'Floridi insists infraethics can quietly facilitate either evil (fascist surveillance) or good (open trust).',
      },
    },
  },
  {
    id: 'em-q228',
    number: 228,
    tier: 'Expert',
    subfield: 'Metametaphysics, Grounding & Ontological Deflationism',
    topic: 'Grounding vs. Fundamental Causal Power (Audi & Schaffer)',
    sourceAnchor: 'Paul Audi, "Grounding: Toward a Theory of the In-Virtue-Of Relation" (JP, 2012); Jonathan Schaffer (2016)',
    stem: 'How does Paul Audi reconcile his defense of *non-causal* metaphysical grounding with skepticism about overly broad "conceptual" grounding claims like `[Disjunctions are grounded by their disjuncts]`?',
    options: [
      'Audi restricts genuine worldly grounding strictly to *real property-determination* rooted in the *natures of properties* ("the carpet is maroon grounds the carpet is red"), rejecting merely logical/semantic inferences like disjunction introduction',
      'Audi insists logical conjunctions are literally pushed causally by Newtonian forces',
      'Audi merges grounding completely with Eli Hirsch’s quantifier variance',
      'Audi claims fundamental reality contains zero properties or natures whatsoever',
    ],
    correctIndex: 0,
    correctExplanation:
      'Whereas Kit Fine permits broad logical/representational grounding (`P` grounds `P ∨ Q`), Paul Audi draws a sharp metaphysical line: real worldly grounding holds strictly between facts sharing genuine *worldly property-determinations* (e.g., determinates grounding determinables), separating worldly metaphysics from logical syntax.',
    teachingTakeaway:
      'Fine allows *logical* grounding (`P ⇒ P ∨ Q`); Audi restricts grounding strictly to *worldly property-determination* (maroon ⇒ red).',
    distractorAnalysis: {
      1: {
        trapName: 'Causal Collapse',
        whyTempting: 'Confuses worldly with physical causation.',
        refutation: 'Audi sharply insists grounding is *non-causal* determination, even while strictly worldly.',
      },
      2: {
        trapName: 'Deflationist Misread',
        whyTempting: 'Random pairing.',
        refutation: 'Audi is a robust realist about metaphysical determination.',
      },
      3: {
        trapName: 'Nihilist Fabrication',
        whyTempting: 'Denies properties.',
        refutation: 'Property natures are the backbone of Audi’s theory.',
      },
    },
  },
  {
    id: 'em-q229',
    number: 229,
    tier: 'Expert',
    subfield: 'Metametaphysics, Grounding & Ontological Deflationism',
    topic: 'Fine vs. Rosen Idiom of Ground',
    sourceAnchor: 'Gideon Rosen, "Metaphysical Dependence: Grounding and Reduction" (2010); Kit Fine (2012)',
    stem: 'What formal syntactic disagreement separates Gideon Rosen and Jonathan Schaffer’s *relational predicate* notation (`[A] grounds [B]`) from Kit Fine’s *sentential operator* notation (`P < Q`)?',
    options: [
      'Rosen and Schaffer treat grounding as a binary relation between *facts/entities* (requiring ontological commitment to facts), whereas Fine prefers a non-nominal *sentential connective* ("`B` because `A`") avoiding heavy reification of facts',
      'Rosen insists grounding applies solely to numbers, while Fine restricts it to tables',
      'Fine’s operator makes grounding symmetric while Rosen’s relation preserves asymmetry',
      'Schaffer’s relation eliminates the need for metaphysical fundamentality entirely',
    ],
    correctIndex: 0,
    correctExplanation:
      'Because Fine writes grounding as a hyperintensional sentential operator (`P, Q < R`, read "R obtains in virtue of P and Q"), he can articulate metaphysical explanation without automatically quantifying over reified "facts" as Quinean entities—whereas Schaffer and Rosen treat grounding explicitly as a predicate over facts/entities.',
    teachingTakeaway:
      'Fine: *sentential connective* ("B in virtue of A"—no fact ontology needed); Rosen/Schaffer: *relational predicate* linking facts/entities.',
    distractorAnalysis: {
      1: {
        trapName: 'Domain Fabrication',
        whyTempting: 'Invents narrow scopes.',
        refutation: 'Both frameworks span mathematics, ethics, mind, and physics.',
      },
      2: {
        trapName: 'Symmetry Error',
        whyTempting: 'Garbles formal properties.',
        refutation: 'Fine’s `<` operator is strictly asymmetric and irreflexive.',
      },
      3: {
        trapName: 'Anti-Fundamentality Slip',
        whyTempting: 'Misreads Schaffer.',
        refutation: 'Schaffer builds the whole edifice of *Metaphysical Foundationalism* atop relational grounding.',
      },
    },
  },
  {
    id: 'em-q230',
    number: 230,
    tier: 'Expert',
    subfield: 'Metametaphysics, Grounding & Ontological Deflationism',
    topic: 'Chalmers & Sider Joint-Carving Reconciliation',
    sourceAnchor: 'David J. Chalmers (2009); Theodore Sider (2011)',
    stem: 'Where do David Chalmers ("Ontological Anti-Realism") and Theodore Sider ("Writing the Book of the World") surprisingly *agree* despite landing on opposite sides of heavyweight existence debates?',
    options: [
      'Both accept *fundamental structure/microphysical joints* (Chalmers accepts lightweight ordinary objects atop fundamental physics while Sider insists fundamental Ontologese carves real joints)—disagreeing mainly over whether ordinary quantifier *existence* disputes track deep structure',
      'Both deny that fundamental physics discoveries carry any objective reality',
      'Both adopt Eli Hirsch’s conclusion that particle physics equations are merely verbal games',
      'Both endorse unrestricted Mereological Universalism as an analytic tautology',
    ],
    correctIndex: 0,
    correctExplanation:
      'Crucial nuance in *Metametaphysics* (2009): Chalmers is NOT a global relativist—he is an ontological anti-realist specifically about *ordinary composition/abstracta existence disputes*, affirming fundamental structure exists, whereas Sider pushes structural joint-carving all the way into `∃` itself.',
    teachingTakeaway:
      'Chalmers isn’t anti-realist about fundamental physics—he simply denies *ordinary existential quantification* carves deep joints like Sider claims.',
    distractorAnalysis: {
      1: {
        trapName: 'Global Relativism Strawman',
        whyTempting: 'Overreads "anti-realism."',
        refutation: 'Chalmers explicitly distinguishes ordinary ontological anti-realism from scientific anti-realism.',
      },
      2: {
        trapName: 'Physics-Verbalism Error',
        whyTempting: 'Mischaracterizes Hirsch too!',
        refutation: 'Even Eli Hirsch explicitly exempts empirical physics from verbal quantifier variance.',
      },
      3: {
        trapName: 'Tautology Distortion',
        whyTempting: 'Universalism sounds broad.',
        refutation: 'Neither treats universalism as a trivial analytic tautology.',
      },
    },
  },
  {
    id: 'em-q231',
    number: 231,
    tier: 'Expert',
    subfield: 'Digital Ontology, Simulation & Virtual Reality',
    topic: 'Epistemic Asymmetry of Simulation Proof',
    sourceAnchor: 'Nick Bostrom (2003); David J. Chalmers (2022, Ch. 5)',
    stem: 'Why does David Chalmers emphasize an *epistemic asymmetry* between proving we live in a simulation versus proving we do NOT live in a simulation?',
    options: [
      'Clear observational anomalies (like blatant simulator glitches or direct sky-messages) could give strong empirical evidence *for* being simulated, whereas *any* seemingly physical experiment can be seamlessly replicated inside a faithful simulation—preventing definitive empirical *disproof*',
      'Quantum mechanics mathematically proves base reality is impossible to observe directly',
      'Empirical experiments prove we are not simulated the instant gravity drops obey Newton’s law',
      'Simulators can create glitches yet cannot create normal physical chemistry',
    ],
    correctIndex: 0,
    correctExplanation:
      'Borrowing Cartesian asymmetry cleanly: any smooth law-abiding physical test (looking under microscopes, running colliders) is compatible with a well-coded simulation, whereas systematic cosmic debugging artifacts or direct simulator communication could raise simulation odds sharply—though never proving base-level impossibility.',
    teachingTakeaway:
      'Glitches could *confirm* simulation, yet smooth experimental physics can never definitively *refute* an expertly coded simulation.',
    distractorAnalysis: {
      1: {
        trapName: 'Quantum Proof Myth',
        whyTempting: 'Pop-quantum mysticism.',
        refutation: 'Quantum mechanics doesn’t forbid a non-simulated physical universe.',
      },
      2: {
        trapName: 'Johnson Stone-Kicking Fallacy',
        whyTempting: 'Common naive rebuttal ("look, solid rock!").',
        refutation: 'Simulated rocks feel solid and fall at 9.8 m/s² inside well-written simulations.',
      },
      3: {
        trapName: 'Incomplete Coding Error',
        whyTempting: 'Assumes simulators are sloppy.',
        refutation: 'Normal chemical consistency is trivially implemented inside realistic simulations.',
      },
    },
  },
  {
    id: 'em-q232',
    number: 232,
    tier: 'Expert',
    subfield: 'Digital Ontology, Simulation & Virtual Reality',
    topic: 'Digital Mind Moral Weighting Under Uncertainty',
    sourceAnchor: 'Jeff Sebo & Robert Long (2023); Eric Schwitzgebel (2023)',
    stem: 'When evaluating potential AI consciousness under deep empirical disagreement (e.g., Global Workspace vs. Biological Naturalism), why do Sebo & Long urge treating *1%–20% sentience credence* via weighted precaution rather than binary 0% skepticism?',
    options: [
      'Because under expected moral value, multiplying a non-negligible credence (`~10%`) by potential mass instantiation of millions of AI instances yields huge expected moral stakes that low-cost safety audits and humane design can safeguard responsibly',
      'Because Sebo & Long prove current LLMs already possess 100% certainty of suffering agony',
      'Because biological humans should surrender all voting seats to automated recommendation bots',
      'Because Global Workspace Theory predicts pocket calculators experience vivid moral anxiety',
    ],
    correctIndex: 0,
    correctExplanation:
      'Bridging Moral Uncertainty and AI ethics, Sebo & Long argue ignoring uncertain AI sentience until 100% proof arrives risks repeating historic atrocities (like doubting animal pain); weighted expected precaution motivates low-cost monitoring, avoiding unnecessary digital harm without sacrificing human welfare.',
    teachingTakeaway:
      'Don’t wait for 100% consciousness certainty while scaling billion-instance AI—apply proportional *moral-uncertainty precaution* now.',
    distractorAnalysis: {
      1: {
        trapName: 'Hype Overclaim',
        whyTempting: 'Mistakes caution for certainty.',
        refutation: 'Sebo & Long explicitly argue from *low-to-moderate uncertainty*, never claiming current LLMs definitely suffer.',
      },
      2: {
        trapName: 'Political Absurdity',
        whyTempting: 'Comical exaggeration.',
        refutation: 'Moral *patienthood* precaution (avoiding gratuitous suffering) is distinct from voting franchise.',
      },
      3: {
        trapName: 'Calculator Misread',
        whyTempting: 'Caricatures functionalism.',
        refutation: 'GWT requires global workspace broadcast, attention, and recurrent self-modeling absent in pocket calculators.',
      },
    },
  },
  {
    id: 'em-q233',
    number: 233,
    tier: 'Expert',
    subfield: 'Longtermism, Existential Risk & Population Ethics',
    topic: 'Gooden & Greaves Longtermist Epistemic Framing',
    sourceAnchor: 'Hilary Greaves & William MacAskill (2021); Kieran Setiya (2022)',
    stem: 'What primary non-consequentialist philosophical objection does Kieran Setiya raise against Strong Longtermism’s expected-value focus on cosmic survival and future population scale?',
    options: [
      'That standard deontological morality does *not* equate "failing to create trillions of merely possible future happy lives" with "killing existing people"—making non-extinction duties rooted in protecting living projects and preventing unjust premature ends rather than cosmic utility maximization',
      'That Setiya believes existing nuclear arsenals carry zero existential danger',
      'That Setiya endorses a 10% pure time preference discounting distant humans solely by calendar distance',
      'That Setiya defends Pascal’s Mugging as an obligatory rational decision rule',
    ],
    correctIndex: 0,
    correctExplanation:
      'In his critical review of *What We Owe the Future*, Setiya argues longtermist aggregation treats the "astronomical lost opportunity" of unborn populations like ongoing catastrophe; grounding X-risk urgency in solidarity with living human projects, ongoing traditions, and non-consequentialist duties avoids paradoxical "create maximum happy digital minds" pressure.',
    teachingTakeaway:
      'Setiya’s deontic critique: preventing extinction matters deeply out of solidarity with existing humanity—not to harvest trillions of unborn utility points.',
    distractorAnalysis: {
      1: {
        trapName: 'Risk-Denial Strawman',
        whyTempting: 'Assumes anti-longtermists ignore nukes.',
        refutation: 'Setiya urgently endorses preventing nuclear war and climate ruin—for *present/human-project* reasons rather than maximizing unborn populations.',
      },
      2: {
        trapName: 'Temporal Bias Misattribution',
        whyTempting: 'Confuses deontic asymmetry with `ρ > 0`.',
        refutation: 'Setiya respects future victims equally; he denies an impersonal duty to maximize *possible* happy lives.',
      },
      3: {
        trapName: 'Fanaticism Flip',
        whyTempting: 'Absurd inversion.',
        refutation: 'Setiya explicitly opposes unbounded expected-value fanaticism.',
      },
    },
  },
  {
    id: 'em-q234',
    number: 234,
    tier: 'Expert',
    subfield: 'Longtermism, Existential Risk & Population Ethics',
    topic: 'Parfit Mere Addition vs. Arrhenius Axioms',
    sourceAnchor: 'Derek Parfit (1984, Ch. 19); Gustaf Arrhenius (2000)',
    stem: 'Why did Gustaf Arrhenius reformulate Derek Parfit’s informal Mere Addition Paradox into strict formal impossibility theorems?',
    options: [
      'Because Arrhenius showed the paradox doesn’t depend specifically on "Mere Addition"—substituting *even weaker* dominance, non-sadism, and quality axioms still proves logically inconsistent across *every* possible population axiology (total, average, critical-level, or variable-value)',
      'Because Arrhenius discovered Parfit made a simple arithmetic addition mistake in Chapter 17',
      'Because Arrhenius proved Total Utilitarianism avoids the Repugnant Conclusion in finite worlds',
      'Because Arrhenius demonstrated population ethics requires abandoning transitivity *without* negative consequences',
    ],
    correctIndex: 0,
    correctExplanation:
      'Optimists initially hoped rejecting Parfit’s specific *Mere Addition* premise (or tweaking with *Variable Value* diminishing marginal population weight) would yield an ideal Theory X; Arrhenius proved formally that even replacing Mere Addition with minimal **Dominance** and **Non-Sadism** axioms still proves no transitive axiology escapes collision.',
    teachingTakeaway:
      'Even dropping Mere Addition won’t build Theory X: Arrhenius generalized Parfit into inescapable Arrow-style mathematical impossibility theorems.',
    distractorAnalysis: {
      1: {
        trapName: 'Arithmetic Joke',
        whyTempting: 'Trivializes formal impossibility.',
        refutation: 'Parfit’s informal steps were completely rigorous; Arrhenius proved they generalize.',
      },
      2: {
        trapName: 'Totalism Rescue Myth',
        whyTempting: 'Hopes finite caps fix Totalism.',
        refutation: 'Totalism produces the Repugnant Conclusion even inside large finite populations.',
      },
      3: {
        trapName: 'Intransitivity Celebration',
        whyTempting: 'Temkin famously explored intransitivity.',
        refutation: 'Dropping transitivity invites money-pumps and severe decision paradoxes rather than painless resolution.',
      },
    },
  },
  {
    id: 'em-q235',
    number: 235,
    tier: 'Expert',
    subfield: 'Longtermism, Existential Risk & Population Ethics',
    topic: 'Bostrom & Ord Anthropic Extinction Survival',
    sourceAnchor: 'Toby Ord (2020); Nick Bostrom (2013)',
    stem: 'Why does the "Gott / Carter Doomsday Argument" (Bayesian reasoning from our current birth rank ~100 billion) appear superficially to suggest short remaining human survival—and how do existential-risk philosophers diagnose its key flaw?',
    options: [
      'Doomsday assumes a questionable *Self-Sampling Assumption* over all future humans without weighting physical causal risk probabilities; once empirical resilience and technological choice drive survival odds, active X-risk governance overrides abstract birth-rank pessimism',
      'Because humanity has already surpassed 100 trillion historical births',
      'Because Bostrom proved human extinction is physically impossible once AI develops',
      'Because Carter’s Doomsday Argument claims humanity already went extinct in 1983',
    ],
    correctIndex: 0,
    correctExplanation:
      'Like the Simulation Argument, the Doomsday Argument updates credences purely from observing our birth rank (`~10¹¹`); Bostrom and Ord analyze how prior reference-class assumptions (`SSA` vs. `SIA` Self-Indication Assumption) generate conflicting verdicts—keeping existential policy grounded in *concrete anthropogenic hazard mitigation* rather than passive fatalism.',
    teachingTakeaway:
      'Doomsday updates purely on birth-rank (`SSA`); existential risk ethics focuses on *altering physical hazard probabilities*, not passive anthropic fatalism.',
    distractorAnalysis: {
      1: {
        trapName: 'Demographic Fact Error',
        whyTempting: 'Scrambles orders of magnitude.',
        refutation: 'Approximately ~100–117 billion *Homo sapiens* have ever lived, nowhere near 100 trillion.',
      },
      2: {
        trapName: 'AI Immunity Myth',
        whyTempting: 'Inverts Bostrom completely.',
        refutation: 'Bostrom treats unaligned AI as the *single largest* existential hazard.',
      },
      3: {
        trapName: 'Absurd Chronology',
        whyTempting: 'Parodies Carter (1983 paper).',
        refutation: 'Brandon Carter presented the Doomsday Argument in 1983—obviously not claiming past extinction.',
      },
    },
  },
  {
    id: 'em-q236',
    number: 236,
    tier: 'Expert',
    subfield: 'Climate Justice, Discounting & Intergenerational Ethics',
    topic: 'Broome vs. Parfit on Identity-Independent Offsets',
    sourceAnchor: 'John Broome, Climate Matters (2012); Derek Parfit (1984)',
    stem: 'Why does John Broome argue that Non-Identity complications actually fail to shield an individual passenger who skips carbon offsetting on a recreational flight?',
    options: [
      'Because atmospheric carbon molecules mix immediately and persist across centuries—injuring *already living* people via near-term extreme weather/disease (whose identities are fixed) alongside degrading impersonal planetary well-being across future generations',
      'Because airplanes travel fast enough to bend Einsteinian spacetime away from Non-Identity effects',
      'Because Broome assumes every passenger aboard a flight knows the future victims personally by name',
      'Because skipping carbon offsets alters the Earth’s lunar tidal cycle within twelve seconds',
    ],
    correctIndex: 0,
    correctExplanation:
      'Broome shows Parfit’s Non-Identity escape hatch only blocks comparative harm to *distant unborn people whose conception depended on the flight*; since emissions begin injuring *currently living adults and children* within decades (fixed identities!), strict negative justice duties apply immediately without Non-Identity confusion.',
    teachingTakeaway:
      'Non-Identity can’t save un-offset emissions because CO₂ harms *living people’s fixed identities* within decades alongside impersonal distant futures.',
    distractorAnalysis: {
      1: {
        trapName: 'Relativity Nonsense',
        whyTempting: 'Sci-fi wordplay.',
        refutation: 'Obviously absurd.',
      },
      2: {
        trapName: 'Acquaintance Fabrication',
        whyTempting: 'Confuses "fixed identity" with "knowing personally."',
        refutation: 'An identity is numerically fixed (already born) even if the perpetrator never met the victim personally.',
      },
      3: {
        trapName: 'Lunar Mechanics Error',
        whyTempting: 'Random physics distractor.',
        refutation: 'CO₂ warms the troposphere and acidifies oceans—never changing lunar gravity.',
      },
    },
  },
  {
    id: 'em-q237',
    number: 237,
    tier: 'Expert',
    subfield: 'Climate Justice, Discounting & Intergenerational Ethics',
    topic: 'Gardiner Pure Intergenerational Problem',
    sourceAnchor: 'Stephen M. Gardiner, "The Pure Intergenerational Problem" (Monist, 2003 / 2011)',
    stem: 'How does Stephen Gardiner prove formally in his "Pure Intergenerational Problem" (PIP) that sequential generational climate tragedy is strictly *harder* to solve than a simultaneous Prisoner’s Dilemma?',
    options: [
      'In a simultaneous Prisoner’s Dilemma, mutual cooperation is Pareto-superior and sustained by repeated reciprocity; in PIP, the *first* generation gains zero direct benefit from its own mitigation and faces *no future sanctions*, turning cooperation sequentially unstable without moral commitment',
      'Because simultaneous Prisoner’s Dilemmas never involve economic trade-offs',
      'Because in PIP every generation receives instant financial profit back from distant centuries automatically',
      'Because future citizens outvote present citizens in present democratic elections',
    ],
    correctIndex: 0,
    correctExplanation:
      'Unlike classic Hardin/Olson spatial commons (where all players share one boat and can enforce treaties mutually), in Gardiner’s PIP *every* generation `G_n` strictly prefers polluting *regardless* of what `G_{n-1}` or `G_{n+1}` does—requiring ethical guardianship rather than mere reciprocal self-interest.',
    teachingTakeaway:
      'Simultaneous commons allow reciprocal treaties; sequential intergenerational commons offer zero self-interested payback to the first mover.',
    distractorAnalysis: {
      1: {
        trapName: 'PD Misunderstanding',
        whyTempting: 'Minimizes simultaneous PD.',
        refutation: 'Simultaneous PDs clearly involve tough trade-offs—PIP simply adds fatal temporal asymmetry.',
      },
      2: {
        trapName: 'Instant Payback Myth',
        whyTempting: 'Reverses PIP structure.',
        refutation: 'Long atmospheric residence delays climate returns well beyond a single political generation.',
      },
      3: {
        trapName: 'Electoral Fantasy',
        whyTempting: 'Unborn votes.',
        refutation: 'Future citizens famously hold *zero* votes in present legislatures.',
      },
    },
  },
  {
    id: 'em-q238',
    number: 238,
    tier: 'Expert',
    subfield: 'Climate Justice, Discounting & Intergenerational Ethics',
    topic: 'SRM Regional Monsoon & Governance Asymmetry',
    sourceAnchor: 'Stephen Gardiner (2011); Catriona McKinnon (2019); Holly Jean Buck (2019)',
    stem: 'Beyond termination shock, what geopolitical injustice makes unilateral Stratospheric Aerosol Management (SRM) uniquely destabilizing compared to domestic clean-energy transitions?',
    options: [
      'Solar reflection shifts precipitation and regional monsoons unevenly—making "who sets the global thermostat" a unilateral power weapon where one rogue billionaire or single state could destabilize rainfall supporting billions abroad',
      'Clean solar panels generate stronger global hurricanes than stratospheric sulfate aerosols',
      'SRM technologies work strictly over single isolated cities without crossing international borders',
      'Every continent experiences identical rainfall gains under stratospheric aerosol cooling',
    ],
    correctIndex: 0,
    correctExplanation:
      'Because stratospheric aerosols disperse globally while costing billions rather than trillions, a single state facing existential heat could deploy SRM unilaterally—potentially disrupting South Asian or African monsoons vital for billions while triggering acute geopolitical retaliation ("thermostat wars").',
    teachingTakeaway:
      'Cheap global side-effects = dangerous unilateral power: unlike solar panels, SRM lets one actor alter rainfall across *everyone’s* borders.',
    distractorAnalysis: {
      1: {
        trapName: 'Energy Physics Fabrication',
        whyTempting: 'Wildly false contrast.',
        refutation: 'Solar PV mitigates warming cleanly without stratospheric climate manipulation.',
      },
      2: {
        trapName: 'Local Containment Myth',
        whyTempting: 'Confuses local shade with stratospheric mixing.',
        refutation: 'Stratospheric winds circulate sulfate aerosols around entire hemispheres.',
      },
      3: {
        trapName: 'Uniform Cooling Illusion',
        whyTempting: 'Treats global mean temp as uniform.',
        refutation: 'Climate models show SRM shifts regional precipitation and monsoons asymmetrically even when global average temperature matches pre-industrial levels.',
      },
    },
  },
  {
    id: 'em-q239',
    number: 239,
    tier: 'Expert',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    topic: 'Nguyen Echo Chamber Internal Rationality Trap',
    sourceAnchor: 'C. Thi Nguyen, "Echo Chambers and Epistemic Bubbles" (2020), §4',
    stem: 'Why does C. Thi Nguyen contend that an individual inside a well-built *echo chamber* is NOT necessarily acting irrationally on their own internal Bayesian evidence once trapped?',
    options: [
      'Because once an echo chamber’s social premise ("outsiders are coordinated deceivers") is absorbed early, discounting every hostile outside fact-check obeys conditional Bayesian trust-updating—explaining why purely internal logic exercises rarely break echo chambers',
      'Because Bayesian epistemology mathematically proves conspiracy theories are always true',
      'Because echo-chamber members hold zero beliefs about external experts',
      'Because echo chambers rely strictly on forgetting all logical inferences automatically',
    ],
    correctIndex: 0,
    correctExplanation:
      'This is Nguyen’s chilling insight: an echo chamber mimics epistemic rigor *from the inside*. If you rationally lower the reliability weight of a source you believe is compromised, counter-evidence from that source logically updates you *away* from the truth—making external relational trust-repair essential.',
    teachingTakeaway:
      'Chilling twist: once source-trust is poisoned, discounting hostile evidence looks *internally Bayesian*—logic alone won’t free the prisoner.',
    distractorAnalysis: {
      1: {
        trapName: 'Bayes Distortion',
        whyTempting: 'Overstates "Bayesian."',
        refutation: 'Bad initial priors + poisoned likelihoods yield tragically rational-looking falsehoods.',
      },
      2: {
        trapName: 'Absence Error',
        whyTempting: 'Describes *epistemic bubbles* (no outside view).',
        refutation: 'Echo chambers hold very strong *active beliefs* about outsiders’ dishonesty.',
      },
      3: {
        trapName: 'Irrationality Shortcut',
        whyTempting: 'Calls polarized opponents "stupid."',
        refutation: 'Nguyen explains precisely why clever, analytical minds get trapped deeply inside echo chambers.',
      },
    },
  },
  {
    id: 'em-q240',
    number: 240,
    tier: 'Expert',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    topic: 'Conceptual Engineering vs. Truth-Condition Stability',
    sourceAnchor: 'Herman Cappelen (2018); Mona Simion & Christoph Kelp (2020)',
    stem: 'What methodological constraint do Mona Simion and Christoph Kelp ("Conceptual Innovation, Function First") propose to prevent conceptual engineering from becoming arbitrary wishful word-swapping?',
    options: [
      'Functional Etiology: concepts possess genuine *representational and normative functions* anchored in social-epistemic practices, so legitimate revision must *improve* how well a concept fulfills its core epistemic or cooperative function without breaking truth-tracking',
      'Forbidding any word from changing meaning unless authorized by an ancient Latin encyclopedia',
      'Maximizing poetic ambiguity inside scientific and legal terminology',
      'Eliminating empirical truth conditions completely from semantic evaluation',
    ],
    correctIndex: 0,
    correctExplanation:
      'Answering worries that ameliorative conceptual engineering might sacrifice truth for political convenience, Simion & Kelp (2020) ground conceptual engineering in *etio-functional* norms ("Function First"): diagnosing where a concept fails its epistemic/social *telos* ensures engineering upgrades accuracy and utility rather than spin.',
    teachingTakeaway:
      'Function-First Conceptual Engineering: upgrade broken concepts to serve epistemic truth-tracking and cooperative function better—not arbitrary spin.',
    distractorAnalysis: {
      1: {
        trapName: 'Antiquarian Freeze',
        whyTempting: 'Semantic conservatism.',
        refutation: 'Simion & Kelp explicitly embrace dynamic *conceptual innovation*.',
      },
      2: {
        trapName: 'Ambiguity Inversion',
        whyTempting: 'Opposite of engineering.',
        refutation: 'Engineering clarifies and sharpens functional performance.',
      },
      3: {
        trapName: 'Pragmatic Truth-Denial',
        whyTempting: 'Suspects engineering abandons truth.',
        refutation: 'Simion & Kelp defend *epistemic* truth-tracking as a central conceptual function.',
      },
    },
  },
  {
    id: 'em-q241',
    number: 241,
    tier: 'Expert',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    topic: 'Posthuman Anthropocene vs. Capitalocene/Chthulucene',
    sourceAnchor: 'Donna Haraway (2016); Jason Moore (2016); Rosi Braidotti (2013)',
    stem: 'Why does Donna Haraway object to labeling our geological crisis purely "the Anthropocene," proposing *Capitalocene* and *Chthulucene* alongside it?',
    options: [
      'Because blaming generic "Anthropos" (human species biology) falsely blames indigenous and marginalized humans equally while naturalizing capitalist extraction—whereas *Chthulucene* summons ongoing multispecies coalition and *sympoiesis* beyond despair',
      'Because Haraway denies industrial fossil fuels alter Earth’s climate system',
      'Because "Chthulucene" honors ancient corporate deep-sea oil drilling corporations',
      'Because Haraway urges launching all humans onto space stations immediately',
    ],
    correctIndex: 0,
    correctExplanation:
      'Haraway critiques "Anthropocene" for treating all humans as an undifferentiated geological force ("Species Man") rather than naming plantation/extractive capitalism (*Capitalocene*); her *Chthulucene* shifts agency toward terrestrial multispecies entanglement ("staying with the trouble" rather than apocalyptic cynicism or techno-escape).',
    teachingTakeaway:
      'Not generic "Humanity" did this alone: Haraway pairs historical accountability (*Capitalocene*) with hopeful multispecies *sympoiesis* (*Chthulucene*).',
    distractorAnalysis: {
      1: {
        trapName: 'Climate Denial Distortion',
        whyTempting: 'Misreads critiquing the *label* "Anthropocene."',
        refutation: 'Haraway stresses acute planetary ecological collapse urgently.',
      },
      2: {
        trapName: 'Etymological Misreading',
        whyTempting: 'Confuses *chthonic* (earthly) with corporate drilling.',
        refutation: '*Chthulucene* derives from Greek *khthōn* (earth/soil-creatures) and a spider (*Pimoa cthulhu*), celebrating earthy kinship.',
      },
      3: {
        trapName: 'Escapist Inversion',
        whyTempting: 'Tech-billionaire Mars trope.',
        refutation: 'Haraway explicitly opposes off-world escapism with "staying with the trouble" on Earth.',
      },
    },
  },
  {
    id: 'em-q242',
    number: 242,
    tier: 'Expert',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    topic: 'Space Colonization vs. Planetary Justice Equity',
    sourceAnchor: 'James S.J. Schwartz (2020); Kelly Smith (2019); Tony Milligan (2015)',
    stem: 'What philosophical dilemma does the "Commercial First-Come, First-Served" model of lunar water-ice and asteroid mining pose under the 1967 Outer Space Treaty’s "Common Heritage / Province of All Mankind" ethos?',
    options: [
      'Scarce high-value orbital slots and lunar polar water craters ("peaks of eternal light") face irreversible enclosure by wealthy tech actors—privatizing shared cosmic resources while bypassing global democratic equity and scientific conservation',
      'Lunar polar ice instantly evaporates into gold if commercial miners touch it',
      'Developing countries enjoy equal orbital launch subsidies under current corporate law',
      'Space mining automatically distributes equal cash dividends to all eight billion Earth residents automatically',
    ],
    correctIndex: 0,
    correctExplanation:
      'Unlike abundant open ocean water, valuable lunar south-pole water deposits and Lagrange orbits are sharply localized and scarce; Schwartz and Milligan warn "extract first, govern later" enables *de facto* enclosure of prime cosmic commons by early private/national actors without equitable planetary consent.',
    teachingTakeaway:
      'Lunar polar ice is tiny and localized: "first-come mining" risks irreversible billionaire/superpower enclosure of shared cosmic heritage.',
    distractorAnalysis: {
      1: {
        trapName: 'Physics Absurdity',
        whyTempting: 'Silly chemistry.',
        refutation: 'Obviously false.',
      },
      2: {
        trapName: 'Equity Illusion',
        whyTempting: 'Pretends market access is already equal.',
        refutation: 'Massive launch-cost barriers restrict direct access to a handful of superpowers and billionaires.',
      },
      3: {
        trapName: 'Utopian Automation Myth',
        whyTempting: 'Assumes automatic redistribution.',
        refutation: 'Current national space-resource laws allow private firms to retain extracted profits.',
      },
    },
  },
  {
    id: 'em-q243',
    number: 243,
    tier: 'Expert',
    subfield: 'Metametaphysics, Grounding & Ontological Deflationism',
    topic: 'Sider Joint-Carving & Conventionalism Dilemma',
    sourceAnchor: 'Theodore Sider (2011); Eli Hirsch (2011); David Chalmers (2011)',
    stem: 'What sharp epistemological challenge do Eli Hirsch and Amie Thomasson raise against Theodore Sider’s claim that `∃` in *Ontologese* objectively carves reality’s structural joints better than rival quantifiers?',
    options: [
      'Whereas natural chemical kinds like "electron" or "charge" show distinct empirical causal powers, rival mereological quantifiers (`Universalism` vs. `Nihilism`) agree on *every empirical prediction and law of physics*—leaving Sider’s preference for structural `∃` looking epistemically unverifiable',
      'Because formal symbolic logic prohibits existential quantifiers from binding physical particle variables',
      'Because Sider denies fundamental physics exists independently of human language',
      'Because Hirsch agrees Ontologese settles mereological disputes definitively',
    ],
    correctIndex: 0,
    correctExplanation:
      'Hirsch and Thomasson press an incisive *epistemic wedge*: Lewisian naturalness earns its keep in science because "green" predicts better than "grue"; yet once Universalists and Nihilists share every fundamental physical particle law, what non-arbitrary test proves reality itself prefers `∃_nihilist` over `∃_universalist`?',
    teachingTakeaway:
      'Deflationists press Sider’s Achilles heel: physics tests predicate joints (`charge` vs. `grue`), yet no empirical test separates rival `∃` quantifiers!',
    distractorAnalysis: {
      1: {
        trapName: 'Syntax Misstatement',
        whyTempting: 'Mixes logic rules.',
        refutation: 'First-order quantifiers bind particle variables effortlessly.',
      },
      2: {
        trapName: 'Total Inversion',
        whyTempting: 'Describes extreme constructivism.',
        refutation: 'Sider champions mind-independent fundamental physics structure.',
      },
      3: {
        trapName: 'Capitulation Error',
        whyTempting: 'Flips Hirsch.',
        refutation: 'Hirsch rejects *Ontologese* as unintelligible pseudo-realism.',
      },
    },
  },
  {
    id: 'em-q244',
    number: 244,
    tier: 'Expert',
    subfield: 'Experimental Philosophy & Empirical Methodology',
    topic: 'X-Phi Calibration & Reflective Equilibrium',
    sourceAnchor: 'Jonathan Weinberg (2007); Jennifer Nado (2014); Joshua Alexander (2012)',
    stem: 'How does "Moderate/Calibrated X-Phi" distinguish trustworthy thought-experiment judgments (e.g., core Gettier or trolley harm asymmetry checks) from epistemically suspect armchair appeals?',
    options: [
      'By treating philosophical intuitions as fallible empirical inputs tested for *cross-demographic stability, order-invariance, absence of cognitive confounds (like bypassing or moral-valence spillover), and theoretical coherence*',
      'By unconditionally rejecting any philosophical paper mentioning hypothetical humans',
      'By accepting every philosopher’s spontaneous case verdict unconditionally whenever written in German or French',
      'By claiming survey statistics alone determine logical mathematical validity',
    ],
    correctIndex: 0,
    correctExplanation:
      'Contemporary methodological X-Phi advances constructive *epistemic hygiene*: instead of either worshipping intuitions blindly or outlawing cases, philosophers empirically calibrate which cognitive scenarios remain robust across order, affect, and culture while flagging vulnerable ones.',
    teachingTakeaway:
      'Mature X-Phi = *empirical calibration*: retain case judgments that survive order, affect, and cultural checks; quarantine biased ones.',
    distractorAnalysis: {
      1: {
        trapName: 'Extreme Elimination',
        whyTempting: 'Hyper-restrictionist strawman.',
        refutation: 'Calibrated X-Phi improves case methods constructively.',
      },
      2: {
        trapName: 'Continental/Linguistic Satire',
        whyTempting: 'Comical bias.',
        refutation: 'Obviously nonsense.',
      },
      3: {
        trapName: 'Logic-by-Poll Fallacy',
        whyTempting: 'Repeats the X-Phi caricature.',
        refutation: 'Survey statistics calibrate *psychological evidence*, never formal logical deduction.',
      },
    },
  },
  {
    id: 'em-q245',
    number: 245,
    tier: 'Expert',
    subfield: 'Philosophy of Information, Infosphere & Digital Ethics',
    topic: 'Floridi Fourth Revolution & AI Semantics Limit',
    sourceAnchor: 'Luciano Floridi, The Ethics of Artificial Intelligence (2023) & The Fourth Revolution (2014)',
    stem: 'Why does Luciano Floridi contend that modern generative AI and large-scale statistical models exhibit "agency without intelligence" rather than genuine semantic understanding?',
    options: [
      'Because advanced ICTs excel at *syntactic statistical pattern-processing* (outperforming humans at constrained tasks inside engineered *envelopes*) while lacking genuine semantic awareness, biological embodiment, and real-world experiential grounding',
      'Because computer processors run slower mathematically than human mental arithmetic',
      'Because Floridi denies statistical transformers can generate grammatically coherent English sentences',
      'Because genuine understanding requires human biological lungs exclusively',
    ],
    correctIndex: 0,
    correctExplanation:
      'Floridi stresses the decoupling of *task-performing agency* (how well AI plays Go or drafts code inside an "envelope" adapted to machines) from *genuine intelligence/understanding*—warning society against mistaking fluent syntactic output for conscious semantic comprehension.',
    teachingTakeaway:
      'Floridi’s sharp AI diagnosis: *successful syntactic agency ≠ semantic intelligence*—we "envelope" the world to fit mindless syntactic tools.',
    distractorAnalysis: {
      1: {
        trapName: 'Speed Reversal',
        whyTempting: 'Factual blunder.',
        refutation: 'Computers vastly outperform humans in arithmetic speed.',
      },
      2: {
        trapName: 'Grammar Denial',
        whyTempting: 'Pre-2020 skepticism.',
        refutation: 'Floridi fully acknowledges breathtaking syntactic fluency of modern LLMs.',
      },
      3: {
        trapName: 'Vitalist Parody',
        whyTempting: 'Caricatures embodiment.',
        refutation: 'Floridi focuses on *semantic grounding and conscious meaning*, not lungs.',
      },
    },
  },
  {
    id: 'em-q246',
    number: 246,
    tier: 'Expert',
    subfield: 'Digital Ontology, Simulation & Virtual Reality',
    topic: 'Substrate Neutrality vs. Biological Enactivism Clash',
    sourceAnchor: 'David Chalmers (2022); Evan Thompson / Alva Noë (4E Enactivism); Nick Bostrom (2003)',
    stem: 'How would an embodied 4E Enactivist philosopher push back against Bostrom’s Simulation Argument and Chalmers’s Computational Structuralism?',
    options: [
      'By arguing consciousness is not an abstract software algorithm separable from living biological autopoiesis and metabolic sensorimotor coupling—challenging the *substrate-independence* premise that pure virtual computation yields real phenomenology',
      'By proving digital servers physically consume negative electricity',
      'By claiming humans living on Earth are already 100% certain to be computer sprites',
      'By agreeing with Bostrom unconditionally that metabolic biology adds nothing to conscious experience',
    ],
    correctIndex: 0,
    correctExplanation:
      'Connecting Philosophy of Mind/4E Cognition directly to Digital Ontology: autopoietic enactivists (Evan Thompson, Francisco Varela’s legacy) question *substrate independence* (`P1` of Bostrom) by tying lived sentience tightly to biological metabolism and open environmental vulnerability—though Chalmers counters simulated bodies inside virtual environments preserve structural sensorimotor loops!',
    teachingTakeaway:
      '4E Enactivism targets Bostrom’s *Substrate Independence* premise: can abstract silicon code feel genuine living consciousness without metabolic autopoiesis?',
    distractorAnalysis: {
      1: {
        trapName: 'Physics Absurdity',
        whyTempting: 'Random sci-fi.',
        refutation: 'Obviously false.',
      },
      2: {
        trapName: 'Simulation Acceptance',
        whyTempting: 'Opposite of enactivist critique.',
        refutation: 'Questioning substrate independence *blocks* the simulation conclusion rather than confirming it.',
      },
      3: {
        trapName: 'Enactivist Inversion',
        whyTempting: 'Reverses 4E theory.',
        refutation: 'Biological/autopoietic enactivists deeply prize metabolic life.',
      },
    },
  },
  {
    id: 'em-q247',
    number: 247,
    tier: 'Expert',
    subfield: 'Longtermism, Existential Risk & Population Ethics',
    topic: 'Moral Uncertainty Intertheoretic Normalization',
    sourceAnchor: 'MacAskill, Bykvist & Ord, Moral Uncertainty (2020), Chs. 3–5',
    stem: 'How do MacAskill, Bykvist, and Ord propose handling the "intertheoretic comparison problem" when an agent divides credence between Utilitarianism and a non-cardinal theory like Kantianism?',
    options: [
      'Using **variance normalization** (aligning comparable theories’ choiceworthiness spreads to equal standard deviation/range around neutral options) and **Borda-voting / Nash bargaining** hybrids for ordinal-only theories lacking cardinal intervals',
      'Discarding Kantianism automatically whenever its credence falls below 90%',
      'Converting Kantian categorical imperatives into literal dollar prices via stock exchange futures',
      'Assigning every theory infinite negative utility so every possible act ties at negative infinity',
    ],
    correctIndex: 0,
    correctExplanation:
      'To avoid arbitrary unit inflation ("fanatical theory amplification" where one theory multiplies its numbers by 10¹⁰ to hijack the agent), *Moral Uncertainty* develops variance normalization across cardinal theories and Borda/voting rules when comparing ordinal deontic rankings against cardinal consequentialism.',
    teachingTakeaway:
      'Stop any one moral theory from shouting louder by inflating units: *variance normalization* + *Borda-style rules* balance cardinal and ordinal ethics.',
    distractorAnalysis: {
      1: {
        trapName: 'Threshold Dismissal',
        whyTempting: 'Lazy shortcut ("pick my favorite theory").',
        refutation: 'My-Favorite-Theory fails completely when moderate credences split across several ethical systems.',
      },
      2: {
        trapName: 'Market Reduction',
        whyTempting: 'CBA parody.',
        refutation: 'Kantian dignity famously stands *beyond* market price.',
      },
      3: {
        trapName: 'Infinity Paralysis',
        whyTempting: 'Breaks math deliberately.',
        refutation: 'Infinite scaling creates decision paralysis rather than resolving uncertainty.',
      },
    },
  },
  {
    id: 'em-q248',
    number: 248,
    tier: 'Expert',
    subfield: 'Climate Justice, Discounting & Intergenerational Ethics',
    topic: 'Climate Discounting & Extinction Uncertainty',
    sourceAnchor: 'Nicholas Stern (2007); John Broome (2012); Toby Ord (2020)',
    stem: 'Why do John Broome and Toby Ord allow a tiny positive adjustment (`δ ≈ 0.1%` in Stern, or hazard-rate discounting) for *exogenous existential extinction probability*, while vehemently condemning pure calendar-time preference (`ρ > 0`)?',
    options: [
      'Because discounting future payoffs by the *chance nobody will exist to enjoy them* reflects realistic probability weighting (we aren’t biased against future people—they simply might not exist), whereas `ρ > 0` arbitrarily degrades real living future persons *even conditional on their existence*',
      'Because exogenous extinction guarantees humanity lives forever without physical risks',
      'Because Stern proved future humans will hate biological forests',
      'Because `0.1%` extinction risk mathematically forces governments to burn maximal coal immediately',
    ],
    correctIndex: 0,
    correctExplanation:
      'Crucial ethical precision: weighting future policy investments by the objective risk of cosmic extinction (`hazard rate`) means you care equally about any real future person *if they exist*; setting `ρ > 0` says that *even when a future child definitely exists and suffers*, their pain counts less solely because of the calendar year!',
    teachingTakeaway:
      'Discounting for *risk humanity doesn’t exist* = rational probability; discounting *real existing future lives by date* (`ρ > 0`) = temporal prejudice.',
    distractorAnalysis: {
      1: {
        trapName: 'Immortality Misread',
        whyTempting: 'Garbles risk adjustment.',
        refutation: 'Exogenous extinction adjustments reflect *nonzero mortality risk*, not immortality.',
      },
      2: {
        trapName: 'Preference Fabrication',
        whyTempting: 'Random nonsense.',
        refutation: 'Obviously false.',
      },
      3: {
        trapName: 'Urgency Inversion',
        whyTempting: 'Confuses high discount rate with `0.1%` hazard.',
        refutation: 'A tiny `0.1%` Stern parameter prescribes aggressive *immediate* decarbonization.',
      },
    },
  },
  {
    id: 'em-q249',
    number: 249,
    tier: 'Expert',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    topic: 'Haslanger Ideology vs. Epistemic Injustice Repair',
    sourceAnchor: 'Sally Haslanger (2012, 2016); Miranda Fricker (2007); C. Thi Nguyen (2020)',
    stem: 'Synthesizing Miranda Fricker, Sally Haslanger, and C. Thi Nguyen, why can fixing an epistemic injustice require *simultaneously* conceptual engineering, structural material reform, and trust-architecture redesign?',
    options: [
      'Because filling a *hermeneutical vocabulary gap* (Fricker) requires *ameliorative conceptual engineering* (Haslanger), while getting dominant institutions actually to hear marginalized testimony requires dismantling *ideological material loops* and *echo-chamber discrediting* (Nguyen)',
      'Because Haslanger claims vocabulary changes automatically alter wage distributions instantaneously',
      'Because Fricker denies linguistic concepts play any role in marginalized communities’ self-understanding',
      'Because Nguyen demonstrates echo chambers vanish whenever activists coin one new dictionary noun',
    ],
    correctIndex: 0,
    correctExplanation:
      'Real-world epistemic repair sits across all three frameworks: coining "sexual harassment" or "gaslighting" supplies missing hermeneutical concepts (Fricker/Haslanger), yet entrenched power schemas and echo-chamber distrust discredit marginalized witnesses unless institutions reform material power and rebuild interpersonal epistemic trust (Nguyen).',
    teachingTakeaway:
      'New concepts (*Haslanger*) fill *hermeneutical gaps* (*Fricker*), yet material structures + *echo-chamber trust barriers* (*Nguyen*) must change too.',
    distractorAnalysis: {
      1: {
        trapName: 'Word-Magic Idealism',
        whyTempting: 'Overstates purely verbal activism.',
        refutation: 'Haslanger stresses material resources + cultural technēs must shift together.',
      },
      2: {
        trapName: 'Fricker Inversion',
        whyTempting: 'Denies hermeneutical injustice.',
        refutation: 'Shared conceptual resources lie at the literal core of Fricker’s hermeneutical justice.',
      },
      3: {
        trapName: 'Bubble/Echo Confusion',
        whyTempting: 'Thinks one fact/word cures echo chambers.',
        refutation: 'Nguyen proves echo chambers actively resist outside vocabulary without trust repair.',
      },
    },
  },
  {
    id: 'em-q250',
    number: 250,
    tier: 'Expert',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    topic: 'Grand Synthesis Across 21st-Century Frontiers',
    sourceAnchor: 'Weinberg/Knobe; Floridi; Fine/Sider/Thomasson; Bostrom/Chalmers; Ord/MacAskill; Gardiner/Broome; Nguyen/Haslanger/Sebo',
    stem: 'Looking across *Recent Philosophy* (Suite 22) and *Emerging Fields* (Suite 23), which structural arc best explains how 21st-century emerging subfields inherit and radicalize post-1950 philosophy?',
    options: [
      'Parfit’s Non-Identity/population puzzles scale into existential longtermism and climate justice; Kripke-Putnam externalism and post-structural critique evolve into Cappelen/Haslanger conceptual engineering; and Quinean naturalism plus philosophy of mind branch into empirical X-Phi, Floridi’s Infosphere, and Chalmers’s Virtual Realism',
      'Emerging philosophy discarded every twentieth-century thinker completely to revive medieval scholastic physics untouched',
      'Contemporary scholars agreed Quine’s holism proved digital technology, climate change, and empirical surveys have zero philosophical relevance',
      'Twenty-first-century frontiers converged uniformly on solipsistic linguistic skepticism denying reality, ethics, and science',
    ],
    correctIndex: 0,
    correctExplanation:
      'Every major twenty-first-century frontier grows directly out of Suite 22’s roots: Parfit → longtermism & climate non-identity; Kripke/Putnam/Butler → ameliorative conceptual engineering; Quine/Williamson → empirical X-Phi & expertise audits; Davidson/Kripke/Lewis → hyperintensional grounding & digital structural realism.',
    teachingTakeaway:
      'Suite 23 is the living 21st-century harvest of Suite 22: Parfit → X-Risk/Climate; Externalism/Butler → Conceptual Engineering; Naturalism/Mind → X-Phi & Reality+.',
    distractorAnalysis: {
      1: {
        trapName: 'Historical Break Myth',
        whyTempting: 'Overstates novelty.',
        refutation: 'Emerging subfields explicitly build directly upon Quine, Kripke, Parfit, Williamson, and Haslanger.',
      },
      2: {
        trapName: 'Irrelevance Inversion',
        whyTempting: 'Old-guard dismissal.',
        refutation: 'Technology, climate, and cognition sit at the very center of contemporary research.',
      },
      3: {
        trapName: 'Skeptical Caricature',
        whyTempting: 'Treats innovation as nihilism.',
        refutation: 'Emerging fields represent a remarkably *constructive, realist, and normatively engaged* era of philosophy.',
      },
    },
  },
];
