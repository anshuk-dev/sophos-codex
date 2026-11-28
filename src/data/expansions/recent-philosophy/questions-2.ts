import type { ExamQuestion } from '../../../types/philosophy';

export const addedQuestionsPart2: ExamQuestion[] = [
  // ==================== SET IV: BASIC (Q151-Q160) ====================
  {
    id: 'rec-q151',
    number: 151,
    tier: 'Basic',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    topic: 'Sellars: Epistemic vs. Non-Epistemic Seeing',
    sourceAnchor: 'Wilfrid Sellars, "Empiricism and the Philosophy of Mind" (1956), §§16–22',
    stem: 'Why does Wilfrid Sellars insist in "Empiricism and the Philosophy of Mind" that *seeing that* a tie is green differs fundamentally from merely having a green sensory impression?',
    options: [
      'Because sensory impressions occur only in total darkness without light rays',
      'Because greenness is a purely auditory phenomenon misclassified as visual',
      'Because "seeing that p" is an epistemic achievement involving propositional endorsement and concept mastery inside the space of reasons, whereas a bare sensory impression is non-conceptual and cannot by itself justify belief',
      'Because human beings cannot perceive physical objects until after earning a degree in optics',
    ],
    correctIndex: 2,
    correctExplanation:
      'Sellars distinguishes non-conceptual sensory impressions (which infants and animals share causally) from *epistemic seeing* ("seeing *that* X is green"), which already presupposes mastery of color concepts and standard observation conditions.',
    teachingTakeaway:
      'Causal sensation (retinal impression) ≠ epistemic perception ("seeing that p" inside the space of reasons).',
    distractorAnalysis: {
      0: {
        trapName: 'Physical Absurdity',
        whyTempting: 'Sellars uses unusual electric lighting in his tie shop example.',
        refutation: 'Sensory impressions happen routinely in ordinary daylight as causal intermediaries.',
      },
      1: {
        trapName: 'Modality Confusion',
        whyTempting: 'Random sensory swap.',
        refutation: 'Color vision is Sellars’s paradigm example throughout §§10–22.',
      },
      3: {
        trapName: 'Scientistic Gatekeeping',
        whyTempting: 'Epistemic seeing requires concept mastery.',
        refutation: 'Ordinary everyday mastery of color words in public practice suffices—no formal physics is needed.',
      },
    },
  },
  {
    id: 'rec-q152',
    number: 152,
    tier: 'Basic',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    topic: 'Rorty: Systematic vs. Edifying Philosophy',
    sourceAnchor: 'Richard Rorty, Philosophy and the Mirror of Nature (1979), Ch. 8',
    stem: 'In Philosophy and the Mirror of Nature (1979), how does Richard Rorty contrast "systematic" philosophers (like Russell or Husserl) with "edifying" philosophers (like later Wittgenstein, Dewey, and Heidegger)?',
    options: [
      'Systematic philosophers abandon argument for poetry, while edifying philosophers write symbolic logic manuals',
      'Systematic philosophers belong exclusively to ancient Greece, while edifying philosophers began in 1979',
      'Edifying philosophers seek to uncover a single permanent mirror-foundation beneath all knowledge',
      'Systematic philosophers try to construct permanent, commensurable epistemological frameworks, whereas edifying philosophers aim skeptically and therapeutically to keep human conversation open against stagnation',
    ],
    correctIndex: 3,
    correctExplanation:
      'Drawing a parallel to Thomas Kuhn’s "normal" versus "revolutionary" science, Rorty praises edifying thinkers for satirizing, historicizing, and breaking open supposedly eternal conceptual schemes so culture continues generating richer self-descriptions.',
    teachingTakeaway:
      'Systematic = builds permanent epistemic architecture; Edifying = keeps the conversation open by dismantling stagnant systems.',
    distractorAnalysis: {
      0: {
        trapName: 'Role Reversal',
        whyTempting: 'Reverses the two styles completely.',
        refutation: 'Russell and Husserl are Rorty’s prime examples of *systematic* foundationalists, not edifying poets.',
      },
      1: {
        trapName: 'Chronological Fabrication',
        whyTempting: '1979 is the book’s publication year.',
        refutation: 'Rorty classifies Descartes, Locke, and Kant as systematic, and Kierkegaard, Nietzsche, Dewey, and Wittgenstein as edifying.',
      },
      2: {
        trapName: 'Foundationalist Capture',
        whyTempting: 'Sounds elevated and constructive.',
        refutation: 'Finding one permanent mirror-foundation is precisely the *systematic* illusion edifying philosophy cures.',
      },
    },
  },
  {
    id: 'rec-q153',
    number: 153,
    tier: 'Basic',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    topic: 'Austin: "I Know" as a Performative Guarantee',
    sourceAnchor: 'J.L. Austin, "Other Minds" (Proceedings of the Aristotelian Society, 1946)',
    stem: 'In his landmark 1946 paper "Other Minds," what comparison does J.L. Austin draw between saying "I know" and saying "I promise"?',
    options: [
      'Both phrases are strictly meaningless emotional outbursts incapable of social uptake',
      'Saying "I know" does not report a special infallible inner mental state; rather, like "I promise," it performs a social act of giving one’s word and authorizing the hearer to rely on one’s warrant',
      'Saying "I know" guarantees absolute Cartesian infallibility across every possible world',
      'Both phrases apply only to inner private pain sensations and never to bird species',
    ],
    correctIndex: 1,
    correctExplanation:
      'Examining how we check "How do you know that’s a goldfinch?", Austin argues "I know" functions performatively (anticipating his later speech-act theory): by saying "I know," you stake your epistemic authority and give others your personal warrant ("you can take my word for it").',
    teachingTakeaway:
      'Austin’s "Other Minds" insight: "I know" isn’t a badge of mystical inner infallibility—it’s staking your warrant, much like "I promise."',
    distractorAnalysis: {
      0: {
        trapName: 'Emotivist Confusion',
        whyTempting: 'Non-descriptive utterances sounded emotivist to positivists.',
        refutation: 'Austin shows performatives carry binding conventional responsibilities rather than mere emotional sighs.',
      },
      2: {
        trapName: 'Infallibilist Trap',
        whyTempting: 'We feel tempted to say "if you know, you can’t be wrong."',
        refutation: 'Austin explicitly points out we still legitimately say "I knew" / "I know" in everyday fallible contexts given adequate grounds—just as honest promises can still meet unexpected mishaps.',
      },
      3: {
        trapName: 'Domain Narrowing',
        whyTempting: 'The paper is titled "Other Minds."',
        refutation: 'Austin spends half the essay analyzing identifying *goldfinches* in the garden to dissolve artificial Cartesian skepticism about minds.',
      },
    },
  },
  {
    id: 'rec-q154',
    number: 154,
    tier: 'Basic',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    topic: 'Wittgenstein: Philosophy as Grammatical Therapy (PI §124)',
    sourceAnchor: 'Ludwig Wittgenstein, Philosophical Investigations (1953), §§109, 124–133',
    stem: 'What does Wittgenstein mean in Philosophical Investigations §124 by stating that "Philosophy may in no way interfere with the actual use of language... It leaves everything as it is"?',
    options: [
      'Philosophy’s task is *grammatical description* that unties conceptual knots caused by misinterpreting ordinary expressions, rather than building speculative metaphysical theories or reforming everyday language into ideal logic',
      'Philosophers should silently agree with every political injustice in society',
      'Ordinary language contains zero grammar and cannot be described systematically',
      'Empirical physics must replace all philosophical reflection immediately',
    ],
    correctIndex: 0,
    correctExplanation:
      'Unlike the early *Tractatus* or Russell’s logical reformism, later Wittgenstein holds philosophy advances no causal hypotheses or super-theories (§109); by assembling reminders of actual linguistic use, it dissolves philosophical bewilderment ("showing the fly the way out of the fly-bottle" §309) without legislating new grammar.',
    teachingTakeaway:
      '"Leaves everything as it is" is anti-revisionist *method* about ordinary grammar—curing metaphysical cramps without replacing everyday speech.',
    distractorAnalysis: {
      1: {
        trapName: 'Political Quietism Caricature',
        whyTempting: 'Marcuse and Gellner attacked §124 as conservative quietism.',
        refutation: 'The sentence explicitly specifies leaving *the actual use of language* (its grammar, e.g., math and ordinary concepts) as it is, not endorsing social injustice.',
      },
      2: {
        trapName: 'Anti-Grammar Error',
        whyTempting: 'Wittgenstein critiques strict calculus rules.',
        refutation: 'He insists philosophy works specifically by *perspicuous representation* of ordinary *depth grammar*.',
      },
      3: {
        trapName: 'Quinean Naturalism Confusion',
        whyTempting: 'Quine assimilates philosophy to science.',
        refutation: 'Wittgenstein sharply separates grammatical/conceptual clarification (§109) from empirical scientific explanation.',
      },
    },
  },
  {
    id: 'rec-q155',
    number: 155,
    tier: 'Basic',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    topic: 'Nagel: Agent-Neutral vs. Agent-Relative Reasons',
    sourceAnchor: 'Thomas Nagel, The View from Nowhere (1986), Ch. 9',
    stem: 'In Thomas Nagel’s The View from Nowhere (1986), how do "agent-neutral" practical reasons differ from "agent-relative" reasons?',
    options: [
      'Agent-neutral reasons apply only to robots, while agent-relative reasons apply only to humans',
      'Agent-relative reasons never justify helping family members or keeping promises',
      'Agent-neutral reasons belong strictly to egoistic self-interest',
      'An agent-neutral reason can be stated generally without essential back-reference to the specific agent acting (e.g., "relieve anyone’s agony"), whereas an agent-relative reason contains an essential reference to the agent ("help *my* child" or "keep *my* promise")',
    ],
    correctIndex: 3,
    correctExplanation:
      'Expanding Derek Parfit’s terminology, Nagel distinguishes reasons giving *everyone* the same objective aim (agent-neutral: reduce suffering) from three types of *agent-relative* reasons tied irreducibly to the actor’s own standpoint: reasons of autonomy (personal projects), deontology (don’t *you* kill), and special obligation (care for *your* kin).',
    teachingTakeaway:
      'Agent-neutral = valid for anyone without pronoun ("reduce pain"); Agent-relative = requires essential self-reference ("*my* promise / *my* child").',
    distractorAnalysis: {
      0: {
        trapName: 'Fictional Scope Error',
        whyTempting: 'Science fiction features AI agents.',
        refutation: 'Both reason types govern ordinary human moral agents.',
      },
      1: {
        trapName: 'Obligation Inversion',
        whyTempting: 'Confuses the two poles.',
        refutation: 'Special duties to one’s family and promises are Nagel’s central paradigms of *agent-relative* reasons.',
      },
      2: {
        trapName: 'Egoism Swap',
        whyTempting: '"Neutral" sounds cold.',
        refutation: 'Egoistic self-interest is *agent-relative* ("advance *my* welfare"), whereas impartial benevolence is *agent-neutral*.',
      },
    },
  },
  {
    id: 'rec-q156',
    number: 156,
    tier: 'Basic',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    topic: 'Rawls: Reflective Equilibrium',
    sourceAnchor: 'John Rawls, A Theory of Justice (1971), §§4, 9, 87',
    stem: 'What is John Rawls’s method of "reflective equilibrium" in moral and political philosophy?',
    options: [
      'Deducing political principles solely from self-evident geometric axioms without checking intuitive moral judgments',
      'Accepting whatever gut prejudices a society currently holds without ever revising them',
      'A mutual back-and-forth adjustment between our considered moral convictions (like "slavery is unjust") and theoretical principles until both fit into a coherent whole',
      'Averaging polling percentages from random newspaper surveys',
    ],
    correctIndex: 2,
    correctExplanation:
      'Rawls rejects pure foundationalist deduction and pure intuitionism alike: we test proposed principles (like the Original Position rules) against firm "considered judgments" made in calm impartiality—modifying principles when they yield absurd results and revising judgments when deeper principles reveal bias.',
    teachingTakeaway:
      'Reflective equilibrium = two-way coherence check adjusting principles against considered judgments and vice versa.',
    distractorAnalysis: {
      0: {
        trapName: 'Cartesian Deduction Error',
        whyTempting: 'Rawls compares justice theory to moral geometry.',
        refutation: 'In §87, Rawls explicitly rejects self-evident foundational axioms in favor of coherentist *reflective equilibrium*.',
      },
      1: {
        trapName: 'Unfiltered Intuitionism',
        whyTempting: 'Starts with intuitive judgments.',
        refutation: 'Rawls insists *wide* reflective equilibrium critically filters raw prejudices using alternative philosophical theories.',
      },
      3: {
        trapName: 'Empirical Polling Confabulation',
        whyTempting: 'Considered judgments sound like public opinion.',
        refutation: 'Considered judgments are reflective moral convictions filtered for distortion, not unreflective opinion polls.',
      },
    },
  },
  {
    id: 'rec-q157',
    number: 157,
    tier: 'Basic',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    topic: 'Nozick: Side Constraints vs. Utilitarianism of Rights',
    sourceAnchor: 'Robert Nozick, Anarchy, State, and Utopia (1974), Ch. 3 ("Moral Constraints and the State")',
    stem: 'Why does Robert Nozick insist that individual rights function as Kantian "side constraints" rather than forming a "utilitarianism of rights"?',
    options: [
      'Because side constraints forbid violating even one innocent person’s rights *now*—even if doing so would prevent five other people’s rights from being violated by a mob',
      'Because side constraints demand maximizing the total number of rights respected across society by sacrificing innocent individuals',
      'Because Nozick denies that individuals possess any natural moral boundaries against coercion',
      'Because utilitarianism protects individual property more strictly than libertarianism',
    ],
    correctIndex: 0,
    correctExplanation:
      'Under a *utilitarianism of rights* (end-state goal), you might frame and punish one innocent person to stop a riot from violating fifty innocent rights. Nozick’s Kantian *side constraints* treat individuals as ends in themselves—setting an inviolable boundary ("Don’t violate C!") on *how* any goal may be pursued.',
    teachingTakeaway:
      'Utilitarianism of rights = minimize total rights-violations (allows sacrificing 1 to save 5); Side constraint = strict ban on violating anyone’s rights as a means.',
    distractorAnalysis: {
      1: {
        trapName: 'Goal-vs-Constraint Swap',
        whyTempting: 'Minimizing rights violations sounds noble.',
        refutation: 'Maximizing non-violations is *utilitarianism of rights*, the exact target Nozick contrasts against inviolable *side constraints*.',
      },
      2: {
        trapName: 'Position Inversion',
        whyTempting: 'Critiques rights terminology.',
        refutation: 'Nozick opens *Anarchy, State, and Utopia* with "Individuals have rights, and there are things no person or group may do to them."',
      },
      3: {
        trapName: 'Utilitarian Protection Myth',
        whyTempting: 'Rule utilitarianism defends property rights instrumentally.',
        refutation: 'Utilitarianism ultimately treats property as instrumental to aggregate welfare rather than a strict deontological side constraint.',
      },
    },
  },
  {
    id: 'rec-q158',
    number: 158,
    tier: 'Basic',
    subfield: 'Genealogy, Deconstruction & Feminist Performativity',
    topic: 'Foucault: Three Instruments of Disciplinary Power',
    sourceAnchor: 'Michel Foucault, Discipline and Punish (1975), Part 3, Ch. 2 ("The Means of Correct Training")',
    stem: 'In Discipline and Punish (1975), what are the three primary instruments through which modern disciplinary institutions manufacture "docile bodies"?',
    options: [
      'Public regicide, feudal oaths, and medieval torture wheels',
      'Free market tariffs, parliamentary filibusters, and diplomatic treaties',
      'Derridean deconstruction, Gricean implicature, and reflective equilibrium',
      'Hierarchical observation, normalizing judgment, and their combination in the *examination*',
    ],
    correctIndex: 3,
    correctExplanation:
      'Foucault analyzes the mechanics of "correct training" in barracks, schools, and clinics: *hierarchical observation* (nested architectural gaze), *normalizing judgment* (micropenalties ranking individuals against a norm), and *the examination* (fusing visibility with individual documentation/files).',
    teachingTakeaway:
      'Discipline trains docile bodies via 3 tools: *Hierarchical observation* + *Normalizing judgment* = *The Examination*.',
    distractorAnalysis: {
      0: {
        trapName: 'Sovereign Era Relapse',
        whyTempting: 'Discipline and Punish opens with public torture.',
        refutation: 'Public torture characterizes *sovereign* power before 18th-century disciplinary training replaced it.',
      },
      1: {
        trapName: 'Juridical State Drift',
        whyTempting: 'Political power operates through parliaments.',
        refutation: 'Foucault specifically shifts focus *away* from sovereign legal treaties to non-sovereign micro-techniques in clinics and schools.',
      },
      2: {
        trapName: 'Cross-Thinker Mismatch',
        whyTempting: 'Names prominent contemporaries in the suite.',
        refutation: 'None of those three belong to Foucault’s disciplinary mechanics.',
      },
    },
  },
  {
    id: 'rec-q159',
    number: 159,
    tier: 'Basic',
    subfield: 'Radical Translation, Interpretation & Anti-Skepticism',
    topic: 'Quine: Stimulus Meaning in Radical Translation',
    sourceAnchor: 'W.V.O. Quine, Word and Object (1960), §8',
    stem: 'How does W.V.O. Quine define the "stimulus meaning" of an occasion sentence for a speaker in Word and Object (§8)?',
    options: [
      'The Platonic abstract proposition existing outside space and time',
      'The ordered pair of all sensory stimulation patterns that would prompt the speaker’s *assent* (affirmative stimulus meaning) and all patterns prompting *dissent* (negative stimulus meaning)',
      'The private conscious emotional aura felt when hearing a word',
      'The exact historical etymology tracing a noun back to Proto-Indo-European',
    ],
    correctIndex: 1,
    correctExplanation:
      'Rejecting mentalistic "meanings," Quine equips the field linguist with purely empirical behavioral data: the set of ocular/sensory stimulations (lasting a brief modulus) that dispose the native to assent vs. dissent when queried with a sentence.',
    teachingTakeaway:
      'Stimulus meaning = the behavioral pair ⟨assent-triggering stimulations, dissent-triggering stimulations⟩.',
    distractorAnalysis: {
      0: {
        trapName: 'Fregean Platonism',
        whyTempting: 'Traditional semantics identifies meanings with propositions.',
        refutation: 'Quine rejects propositions as "creatures of darkness," replacing them in empirical linguistics with stimulus pairs.',
      },
      2: {
        trapName: 'Mentalist Confabulation',
        whyTempting: '"Stimulus" sounds psychological.',
        refutation: 'Quine anchors stimulus meaning strictly in *surface nerve-ending patterns* and overt assent/dissent, avoiding private introspection.',
      },
      3: {
        trapName: 'Diachronic Etymology Error',
        whyTempting: 'Field linguists study language families.',
        refutation: 'Radical translation presupposes *zero* shared historical ancestry or bilingual dictionaries.',
      },
    },
  },
  {
    id: 'rec-q160',
    number: 160,
    tier: 'Basic',
    subfield: 'Analytic Metaphysics, Modality & Post-Analytic Synthesis',
    topic: 'Lewis: Counterfactuals & Closest-World Semantics',
    sourceAnchor: 'David K. Lewis, Counterfactuals (1973), Ch. 1',
    stem: 'In David Lewis’s semantic analysis of counterfactual conditionals ("If kangaroos had no tails, they would topple over"), when is "If A were the case, C would be the case" (A □→ C) true?',
    options: [
      'Whenever A is actually false, regardless of C (making every counter-to-fact conditional vacuously true)',
      'Only if C holds in *every* conceivable possible world without exception',
      'When (leaving aside vacuous impossible A) some world where both A and C hold is *closer/more similar* to the actual world than any world where A holds and C is false',
      'Whenever the speaker sincerely wishes A had occurred',
    ],
    correctIndex: 2,
    correctExplanation:
      'Using nested spheres of comparative overall similarity around our world, Lewis shows counterfactuals aren’t material implications (which turn all false-antecedent conditionals trivially true) nor strict necessity (which fails whenever far-out exceptions exist)—only the *closest* A-worlds must be C-worlds.',
    teachingTakeaway:
      'Counterfactual "If A were true, C would be" tracks the *closest* A-worlds, avoiding both material-conditional triviality and strict universal necessity.',
    distractorAnalysis: {
      0: {
        trapName: 'Material Conditional Collapse',
        whyTempting: 'In classical truth-functional logic, "false → anything" is true.',
        refutation: 'Lewis develops modal sphere semantics specifically because truth-functional conditionals fail miserably on counterfactuals.',
      },
      1: {
        trapName: 'Strict Conditional Overreach',
        whyTempting: 'Strict implication uses □(A → C).',
        refutation: 'In bizarre far-off worlds, tailless kangaroos could wear jetpacks—yet the counterfactual remains true because *closer* worlds lack jetpacks.',
      },
      3: {
        trapName: 'Subjectivist Psychologism',
        whyTempting: 'Counterfactuals involve imagining alternatives.',
        refutation: 'Lewis supplies objective truth-conditions grounded in comparative similarity among concrete worlds.',
      },
    },
  },

  // ==================== SET IV: INTERMEDIATE (Q161-Q173) ====================
  {
    id: 'rec-q161',
    number: 161,
    tier: 'Intermediate',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    topic: 'Williamson: Safety vs. Sensitivity in Knowledge',
    sourceAnchor: 'Timothy Williamson, Knowledge and Its Limits (2000), Ch. 5; Ernest Sosa (1999)',
    stem: 'Why does Timothy Williamson endorse a *safety* condition on knowledge over Robert Nozick’s *sensitivity* condition ("if p were false, you wouldn’t believe p")?',
    options: [
      'Because safety allows believing truths by blind lucky coin flips',
      'Because sensitivity implies knowledge is always impossible for empirical perception',
      'Because safety preserves deductive closure and handles *inductive/anti-skeptical* beliefs cleanly, whereas sensitivity weirdly fails for things like "I am not a Brain in a Vat" or "a falling trash bag didn’t get stuck halfway"',
      'Because safety ignores nearby counterfactual possibilities completely',
    ],
    correctIndex: 2,
    correctExplanation:
      'Under *sensitivity*, you fail to know "I am not a BIV" (because if you *were* a BIV, you’d still believe you weren’t!) and bizarrely fail to know "my trash bag fell down the chute" (if it miraculously snagged, you’d still think it fell). *Safety* ("not easily falsely believing p across close worlds") avoids absurd closure failures while grounding anti-luminosity.',
    teachingTakeaway:
      'Sensitivity ("wouldn’t believe if false") breaks closure and BIV/chute cases; Safety ("wouldn’t easily err in close worlds") preserves knowledge.',
    distractorAnalysis: {
      0: {
        trapName: 'Luck Endorsement Error',
        whyTempting: 'Both conditions target Gettier luck.',
        refutation: 'Safety explicitly *rules out* lucky guesses because across nearby counterfactual worlds the lucky guesser easily believes falsely.',
      },
      1: {
        trapName: 'Overstated Sensitivity Failure',
        whyTempting: 'Sensitivity yields skepticism about skeptical hypotheses.',
        refutation: 'Nozick claimed sensitivity *allows* ordinary empirical perception ("Here is a table") while rejecting knowledge of anti-skeptical negations—that mismatch breaks deductive closure.',
      },
      3: {
        trapName: 'Non-Modal Misreading',
        whyTempting: 'Confuses safety with bare true belief.',
        refutation: 'Safety is irreducibly *modal*: checking whether one avoids false belief across a sphere of *nearby possible worlds*.',
      },
    },
  },
  {
    id: 'rec-q162',
    number: 162,
    tier: 'Intermediate',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    topic: 'Brandom: Deontic Scorekeeping (Commitments vs. Entitlements)',
    sourceAnchor: 'Robert B. Brandom, Making It Explicit (1994), Ch. 3',
    stem: 'In Robert Brandom’s "deontic scorekeeping" model of linguistic practice, what are the two fundamental normative statuses interlocutors track for one another?',
    options: [
      '*Commitments* (what claims a speaker has undertaken to defend and accept as premises) and *entitlements* (what claims a speaker is justified or authorized to assert)',
      'Retinal photons and synaptic voltage potentials',
      'Kantian noumenal free will and Lockean primary qualities',
      'Grammatical vowel lengths and syllable stresses',
    ],
    correctIndex: 0,
    correctExplanation:
      'Asserting "This sample is copper" changes the conversational score: you undertake a *commitment* to inferable consequences ("it melts at 1085°C"), offer *entitlement* to others via testimony, and remain vulnerable to losing entitlement if confronted with an *incompatible* claim.',
    teachingTakeaway:
      'Deontic scorekeeping tracks *commitments* (undertakings/consequences) and *entitlements* (authorizations/justifications) across speakers.',
    distractorAnalysis: {
      1: {
        trapName: 'Subpersonal Reduction',
        whyTempting: 'Cognitive models study neural encoding.',
        refutation: 'Brandom’s scorekeeping is an irreducible *normative social* pragmatics inside Sellars’s space of reasons.',
      },
      2: {
        trapName: 'Early-Modern Import',
        whyTempting: 'Brandom engages Kant and Hegel deeply.',
        refutation: 'Deontic scorekeeping specifically pairs *commitments* and *entitlements*—replacing Kantian transcendental faculties with social normative practices.',
      },
      3: {
        trapName: 'Phonetic Trivialization',
        whyTempting: 'Linguistics studies phonology.',
        refutation: 'Brandom constructs *semantic inferentialism*, not phonetic acoustics.',
      },
    },
  },
  {
    id: 'rec-q163',
    number: 163,
    tier: 'Intermediate',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    topic: 'Grice: Flouting vs. Quietly Violating vs. Clashing Maxims',
    sourceAnchor: 'H.P. Grice, "Logic and Conversation" (1975)',
    stem: 'In H.P. Grice’s framework of conversational maxims, how does *flouting* a maxim differ from *quietly violating* a maxim?',
    options: [
      'Quietly violating a maxim generates poetic irony, whereas flouting is outright criminal fraud',
      'Quietly violating a maxim occurs only in metaphors, whereas flouting occurs only in perjury',
      'In *flouting*, the speaker blatantly and visibly breaches a maxim expecting the listener to recognize the breach and infer an extra implicature; in *quietly violating*, the speaker conceals the breach and is liable to mislead/deceive',
      'Both always destroy the Cooperative Principle permanently',
    ],
    correctIndex: 2,
    correctExplanation:
      'Irony ("You’re a fine friend!" after betrayal) and metaphor ("You are the cream in my coffee") blatantly *flout* Quality—the listener spots the literal falsehood instantly and calculates the intended implicature. By contrast, a liar *quietly violates* Quality, hoping the hearer won’t notice.',
    teachingTakeaway:
      'Flouting = blatant maxim breach meant to be *spotted* (generates implicatures); Quiet violation = hidden breach meant to *deceive*.',
    distractorAnalysis: {
      0: {
        trapName: 'Term Swap',
        whyTempting: 'Reverses the two modes of maxim non-observance.',
        refutation: 'Irony and metaphor work via *flouting*, whereas hidden deception is *quietly violating*.',
      },
      1: {
        trapName: 'Second Term Swap',
        whyTempting: 'Pairs perjury with the wrong label.',
        refutation: 'Perjury hides untruth (*quiet violation*); metaphor visibly breaches literal truth (*flouting*).',
      },
      3: {
        trapName: 'Cooperation Collapse Error',
        whyTempting: 'Breaching a rule sounds uncooperative.',
        refutation: 'Grice’s genius insight is that *flouting* relies precisely on the hearer continuing to trust that the speaker observes the overarching Cooperative Principle.',
      },
    },
  },
  {
    id: 'rec-q164',
    number: 164,
    tier: 'Intermediate',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    topic: 'Austin: Sense and Sensibilia & "Trouser-Words"',
    sourceAnchor: 'J.L. Austin, Sense and Sensibilia (1962), Lectures III–VII',
    stem: 'In *Sense and Sensibilia* (1962), what does J.L. Austin mean by calling the word "real" a *trouser-word* in his critique of A.J. Ayer’s sense-datum "Argument from Illusion"?',
    options: [
      'That philosophers must wear formal trousers while lecturing on epistemology',
      'That "real" lacks a single positive essence and is purely *negative/contrastive*—the *negative* side ("not fake," "not a decoy," "not hallucinated") wears the trousers, fixing what "real" means on each occasion',
      'That clothing fabrics are the only genuine mind-independent physical objects',
      'That sensory illusions prove we directly perceive mental sense-data instead of ducks or sticks',
    ],
    correctIndex: 1,
    correctExplanation:
      'Attacking sense-datum theorists who claim "we never perceive *real* material objects, only sense-data," Austin shows "real" ("real cream" vs. artificial, "real duck" vs. decoy, "real color" vs. dyed) takes its entire sense from excluding a specific local defect—the *un-real* contrast wears the trousers!',
    teachingTakeaway:
      'Trouser-word: "not-X" wears the trousers! Knowing what "real duck" means requires knowing what *specific* non-real contrast (decoy, toy, hallucination) is excluded.',
    distractorAnalysis: {
      0: {
        trapName: 'Wordplay Literalism',
        whyTempting: 'Humorous Oxford idiom ("wears the trousers").',
        refutation: 'Austin uses the British idiom "wears the trousers" metaphorically for which pole (the *negative* term) controls the semantic contrast.',
      },
      2: {
        trapName: 'Material Absurdity',
        whyTempting: 'Takes "trousers" literally.',
        refutation: 'Austin analyzes ordinary perceptual terms ("looks," "appears," "seems," "real") against Ayer’s *Foundations of Empirical Knowledge*.',
      },
      3: {
        trapName: 'Ayer’s Foil Position',
        whyTempting: 'Sense and Sensibilia focuses heavily on bent sticks and mirages.',
        refutation: 'Austin’s entire book systematically *demolishes* Ayer’s inference from bent-stick illusions to private sense-data.',
      },
    },
  },
  {
    id: 'rec-q165',
    number: 165,
    tier: 'Intermediate',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    topic: 'Williams: Internal vs. External Reasons',
    sourceAnchor: 'Bernard Williams, "Internal and External Reasons" (1979)',
    stem: 'Why does Bernard Williams argue in "Internal and External Reasons" (1979) that claiming an agent has a practical reason entirely unconnected to their "subjective motivational set" (*S*) is empty "bluff"?',
    options: [
      'Because any genuine reason must be capable of explaining an agent’s action when deliberating soundly—which requires a *deliberative route* connecting from elements already inside the agent’s *S*, rather than magical external facts incapable of motivating',
      'Because humans have zero capacity to revise false beliefs during practical reasoning',
      'Because an agent only ever has reasons to obey impulses without thinking',
      'Because Kantian practical reason proves desires never enter deliberation',
    ],
    correctIndex: 0,
    correctExplanation:
      'Take Owen Wingrave, who cares nothing for family military honor. Telling him "you have a reason to join the army" cannot be true *internally* unless a sound deliberative path (correcting factual errors, imagination, weighing projects) connects to something in his existing *S*. Otherwise, Williams argues, "external reason" talk merely tries to browbeat someone.',
    teachingTakeaway:
      'Reasons must potentially motivate via sound deliberation from *S* (though *S* includes non-egoistic loyalties and can expand via reflection!).',
    distractorAnalysis: {
      1: {
        trapName: 'Crude Instrumentalism Misread',
        whyTempting: 'Humeans freeze current desires.',
        refutation: 'Williams explicitly allows *S* to grow and prune false desires (if you mistakenly think petrol is gin, you *lack* an internal reason to drink it!).',
      },
      2: {
        trapName: 'Impulse Caricature',
        whyTempting: 'Conflates *S* with immediate whims.',
        refutation: 'Williams emphasizes *S* includes deep dispositions, values, personal loyalties, and projects—and requires *sound deliberation*.',
      },
      3: {
        trapName: 'Kantian Foil Position',
        whyTempting: 'External-reason realists (Nagel, Scanlon, Parfit) adopt neo-Kantian routes.',
        refutation: 'Korsgaard, Scanlon, and Parfit are Williams’s primary opponents defending external reasons.',
      },
    },
  },
  {
    id: 'rec-q166',
    number: 166,
    tier: 'Intermediate',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    topic: 'Parfit: Narrow, Wide & Widest Psychological Criteria',
    sourceAnchor: 'Derek Parfit, Reasons and Persons (1984), Ch. 10 (§78)',
    stem: 'In *Reasons and Persons* (Ch. 10), how do Parfit’s "Narrow," "Wide," and "Widest" versions of the Psychological Criterion of personal identity differ regarding Teletransportation?',
    options: [
      'Narrow accepts Teletransportation while Widest rejects it as death',
      'All three versions require an indivisible immaterial soul',
      'Narrow requires *brain* continuity as the cause; Wide allows *any reliable physical cause*; Widest allows *any cause* (including non-branching Teletransportation beaming), which Parfit argues still preserves what matters',
      'Wide forbids memory continuity entirely across sleep',
    ],
    correctIndex: 2,
    correctExplanation:
      'Parfit distinguishes what kind of *cause* sustains Relation R: the *Narrow* Psychological Criterion demands the normal brain-continuity cause (so beaming fails identity); the *Wide* accepts any reliable functional cause; the *Widest* accepts any cause—and Parfit argues that even if Narrow dictates identity, *Relation R with any cause* preserves what practically matters.',
    teachingTakeaway:
      'Narrow (normal brain cause) vs. Wide (any reliable cause) vs. Widest (any cause): Relation R still matters even without Narrow causation.',
    distractorAnalysis: {
      0: {
        trapName: 'Order Inversion',
        whyTempting: 'Swaps Narrow and Widest.',
        refutation: 'Narrow is the strictest (normal brain cause); Widest is the most permissive.',
      },
      1: {
        trapName: 'Cartesian Non-Reductionism',
        whyTempting: 'Soul theories appear in Ch. 10.',
        refutation: 'All three versions are *Reductionist* variants of the Psychological Criterion, rejecting Cartesian souls.',
      },
      3: {
        trapName: 'Memory Erasure Error',
        whyTempting: 'Sleep interrupts consciousness.',
        refutation: 'All three versions preserve overlapping psychological continuity across sleep.',
      },
    },
  },
  {
    id: 'rec-q167',
    number: 167,
    tier: 'Intermediate',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    topic: 'Sen: Niti vs. Nyaya & The Three Children and a Flute',
    sourceAnchor: 'Amartya Sen, The Idea of Justice (2009), Introduction & Ch. 1',
    stem: 'Why does Amartya Sen open The Idea of Justice (2009) with the parable of three children (Anne who made the flute, Bob who is poorest and has no toys, and Carla who plays it best) arguing over one flute?',
    options: [
      'To prove that utilitarianism uniquely identifies Carla as the indisputable moral winner',
      'To show that classical Sanskrit *niti* mandates destroying the flute so nobody gets jealous',
      'To argue that egalitarian justice always overrides artistic talent and labor rights',
      'To illustrate that distinct impartial principles (utility/Carla, equity/Bob, entitlement/Anne) can irreconcilably collide—motivating comparative *nyaya* (eliminating manifest injustice) over Rawlsian *transcendental institutionalism* (*niti*)',
    ],
    correctIndex: 3,
    correctExplanation:
      'Sen contrasts two traditions: *transcendental institutionalism* (*niti*: searching like Hobbes or Rawls for a single perfectly just institutional design) versus *realization-focused comparison* (*nyaya*: evaluating actual lived freedoms and ranking feasible improvements). Because Anne, Bob, and Carla each invoke coherent impartial reasons, justice theory must compare real-world remediable injustices rather than waiting for one ideal blueprint.',
    teachingTakeaway:
      'Three Children + Flute shows competing impartial principles don’t collapse into one perfect blueprint (*niti*), favoring comparative justice (*nyaya*).',
    distractorAnalysis: {
      0: {
        trapName: 'Single-Principle Capture',
        whyTempting: 'Carla represents utilitarian efficiency.',
        refutation: 'Sen’s entire point is that all three children hold *genuinely defensible impartial claims* (labor/libertarian, economic egalitarian, hedonic utilitarian).',
      },
      1: {
        trapName: 'Sanskrit Term Inversion',
        whyTempting: 'Distinguishes *niti* and *nyaya*.',
        refutation: '*Niti* refers to organizational propriety and strict rules, not destroying flutes.',
      },
      2: {
        trapName: 'Egalitarian Overstatement',
        whyTempting: 'Sen supports anti-poverty capability expansion.',
        refutation: 'Sen intentionally leaves the flute dispute *genuinely plural*, resisting forcing a single lexical winner.',
      },
    },
  },
  {
    id: 'rec-q168',
    number: 168,
    tier: 'Intermediate',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    topic: 'Fraser: Scales of Justice & Political Misframing',
    sourceAnchor: 'Nancy Fraser, Scales of Justice (2008), Chs. 1–2',
    stem: 'In Scales of Justice (2008), what third dimension of justice does Nancy Fraser add alongside economic *redistribution* and cultural *recognition* to address globalization?',
    options: [
      'Political *representation*—warning against *misframing*, where state territorial boundaries wrongly exclude transnational affected communities from having any voice in global decisions',
      'Pure metaphysical ontology of natural kinds',
      'Religious orthodoxy enforced uniformly by world courts',
      'Abolishing all democratic elections in favor of global market algorithms',
    ],
    correctIndex: 0,
    correctExplanation:
      'In a globalized world where multinational corporations and climate emissions cross borders, Fraser expands her two-dimensional justice framework into a three-dimensional model (*What? Redistribution + Recognition; Who? Representation*). *Misframing* occurs when nation-state frames partition political space so affected non-citizens lack standing.',
    teachingTakeaway:
      'Fraser’s 3D justice: Economic Redistribution + Cultural Recognition + Political Representation (battling global *misframing*).',
    distractorAnalysis: {
      1: {
        trapName: 'Subfield Confusion',
        whyTempting: 'Natural kinds appear in philosophy of language/metaphysics.',
        refutation: 'Fraser works strictly in critical social and political philosophy.',
      },
      2: {
        trapName: 'Authoritarian Misattribution',
        whyTempting: 'Global governance sounds centralized.',
        refutation: 'Fraser advocates transnational *democratic participatory parity*, never religious coercion.',
      },
      3: {
        trapName: 'Neoliberal Inversion',
        whyTempting: 'Globalization involves markets.',
        refutation: 'Fraser targets neoliberal globalization’s democratic deficits.',
      },
    },
  },
  {
    id: 'rec-q169',
    number: 169,
    tier: 'Intermediate',
    subfield: 'Genealogy, Deconstruction & Feminist Performativity',
    topic: 'Derrida: The "Dangerous Supplement"',
    sourceAnchor: 'Jacques Derrida, Of Grammatology (1967), Part II, Ch. 2',
    stem: 'In Derrida’s reading of Jean-Jacques Rousseau in Of Grammatology, what double logic characterizes a "supplement" (such as writing relative to speech, or education relative to nature)?',
    options: [
      'A supplement is always a harmless external luxury added to an already infinite divine essence',
      'A supplement solely replaces destroyed artifacts without ever adding anything new',
      'A supplement operates paradoxically both as an external *surplus* added to an allegedly self-sufficient origin AND as a *replacement* compensating for an internal lack already missing inside that origin',
      'A supplement proves that Rousseau invented modern computer programming',
    ],
    correctIndex: 2,
    correctExplanation:
      'Rousseau disparages writing as an artificial "supplement" threatening natural speech—yet confesses he writes to make himself truly present and complete! Derrida extracts the logic of supplementarity: what is supposedly secondary and external turns out to be needed to fill a lack inside the primary origin itself.',
    teachingTakeaway:
      'Derridean supplement: both *extra add-on* and *necessary substitute*—exposing an original lack inside what claimed to be self-sufficient.',
    distractorAnalysis: {
      0: {
        trapName: 'Classical-Half Reduction',
        whyTempting: 'Captures how Rousseau *wished* to treat supplements.',
        refutation: 'Derrida calls it a *dangerous* supplement precisely because it exposes a *lack* inside the "self-sufficient" origin.',
      },
      1: {
        trapName: 'Replacement-Half Reduction',
        whyTempting: 'Captures the second half of the paradox.',
        refutation: 'Derrida stresses the double, contradictory oscillation between external *addition* (surplus) and internal *substitution* (lack).',
      },
      3: {
        trapName: 'Absurd Anachronism',
        whyTempting: 'Rousseau wrote *Confessions* and *Émile*.',
        refutation: 'Completely unrelated to computing.',
      },
    },
  },
  {
    id: 'rec-q170',
    number: 170,
    tier: 'Intermediate',
    subfield: 'Genealogy, Deconstruction & Feminist Performativity',
    topic: 'Foucault: Neoliberal Governmentality & Homo Oeconomicus',
    sourceAnchor: 'Michel Foucault, The Birth of Biopolitics (1978–79 Collège de France Lectures), Lectures 9–10',
    stem: 'How does Michel Foucault argue in The Birth of Biopolitics (1978–79) that mid-twentieth-century American neoliberalism transforms classical *homo oeconomicus*?',
    options: [
      'It returns society to medieval feudal serfdom without wage labor',
      'It shifts *homo oeconomicus* from a passive partner of barter/exchange into an "entrepreneur of himself"—treating one’s own body, education, and parenting as "human capital" generating future income',
      'It rejects all market competition in favor of pure sovereign command economics',
      'It proves economic behavior can never be modeled using rational incentives',
    ],
    correctIndex: 1,
    correctExplanation:
      'Analyzing Gary Becker and Chicago School human-capital theory, Foucault argues neoliberal governmentality does not merely withdraw the state (*laissez-faire*); it actively generalizes the enterprise-form across non-economic spheres (crime, marriage, health), producing subjects who self-govern as mini-corporations.',
    teachingTakeaway:
      'Classical liberalism: partner of exchange; Neoliberal governmentality: *entrepreneur of oneself* managing personal human capital.',
    distractorAnalysis: {
      0: {
        trapName: 'Pre-Modern Regression',
        whyTempting: 'Critics sometimes compare corporate power to feudalism.',
        refutation: 'Foucault tracks distinctively modern 20th-century Ordoliberal and Chicago-School rationalities.',
      },
      2: {
        trapName: 'Command-Economy Swap',
        whyTempting: 'Neoliberalism uses state legal frameworks.',
        refutation: 'Neoliberalism uses state policy specifically to *construct and protect competitive markets*, not command-economy central planning.',
      },
      3: {
        trapName: 'Anti-Rationalist Inversion',
        whyTempting: 'Foucault critiques rationality elsewhere.',
        refutation: 'Foucault notes Becker stretches economic cost-benefit rationality to *every* domain of human conduct, even criminality and child-rearing.',
      },
    },
  },
  {
    id: 'rec-q171',
    number: 171,
    tier: 'Intermediate',
    subfield: 'Radical Translation, Interpretation & Anti-Skepticism',
    topic: 'Quine: Janus-Faced Observation Sentences',
    sourceAnchor: 'W.V.O. Quine, Pursuit of Truth (1990), §3; Word and Object (1960), §10',
    stem: 'Why does Quine describe "observation sentences" (like "It’s raining" or "That’s a rabbit") as *Janus-faced* in his later epistemology (*Pursuit of Truth*, 1990)?',
    options: [
      'Because every observation sentence always states two contradictory physical facts simultaneously',
      'Because observation sentences cannot be translated into foreign languages under any manual',
      'Because observation sentences are pure innate a priori truths unaffected by experience',
      'Because taken *holophrastically* (as single conditioned responses) they anchor intersubjective sensory checkpoints across speakers, while taken *analytically* (parsed into words/predicates) they share vocabulary with high scientific theory',
    ],
    correctIndex: 3,
    correctExplanation:
      'Quine resolves the tension between holism and empirical testing via this two-sidedness: facing outward toward sensory stimulation, an observation sentence functions *holophrastically* as an unparsed unit conditioned directly to neural input; facing inward toward theory, its component words connect logically into theoretical hypotheses—providing the objective tribunal of science without Carnapian sense-data.',
    teachingTakeaway:
      'Holophrastic face = shared sensory checkpoint; Analytic word-by-word face = logical bridge into theoretical science.',
    distractorAnalysis: {
      0: {
        trapName: 'Contradiction Literalism',
        whyTempting: 'Janus has two opposite faces.',
        refutation: 'The two faces point toward *sensory experience* and *theoretical syntax*, not logical contradiction.',
      },
      1: {
        trapName: 'Indeterminacy Overreach',
        whyTempting: 'Gavagai is indeterminate at the term level.',
        refutation: 'Quine emphasizes *holophrastic* observation sentences are the **most** determinate, reliably translatable foothold in radical translation!',
      },
      2: {
        trapName: 'Rationalist Reversal',
        whyTempting: 'Contrasts with pure theory.',
        refutation: 'Observation sentences sit at the *outermost empirical sensory boundary* of Quine’s web.',
      },
    },
  },
  {
    id: 'rec-q172',
    number: 172,
    tier: 'Intermediate',
    subfield: 'Analytic Metaphysics, Modality & Post-Analytic Synthesis',
    topic: 'Sellars: Science as "Measure of All Things" vs. Normative Persons',
    sourceAnchor: 'Wilfrid Sellars, "Empiricism and the Philosophy of Mind" (1956), §41; "Philosophy and the Scientific Image of Man" (1962)',
    stem: 'Why is Wilfrid Sellars’s dictum "in the dimension of describing and explaining the world, science is the measure of all things" frequently misunderstood as pure eliminative materialism?',
    options: [
      'Because Sellars explicitly limits science’s primacy to *describing and explaining*, insisting that personhood, intentions, and normative commitments ("joining a community") cannot be reduced to description and must be *stereoscopically fused* rather than eliminated',
      'Because Sellars actually meant theology—not physics—determines what objects exist',
      'Because Sellars believed subatomic particles do not exist outside everyday manifest perception',
      'Because Sellars rejected scientific realism completely in 1962',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sellars borrows Protagoras’s "measure" phrase *with a strict qualifier*: in ontology/explanation, microphysics rules ("what is, that it is"); yet treating another being as a *person* is not merely stating a descriptive fact—it is endorsing shared rights, duties, and rational intentions inside the community of agents.',
    teachingTakeaway:
      'Look at Sellars’s qualifier: *in describing and explaining*, science wins; *in normative endorsement*, persons stay irreducible.',
    distractorAnalysis: {
      1: {
        trapName: 'Theological Fabrication',
        whyTempting: 'Protagorean allusion sounds classical.',
        refutation: 'Sellars is a thoroughgoing scientific naturalist in ontology.',
      },
      2: {
        trapName: 'Instrumentalist Misreading',
        whyTempting: 'Early positivists treated atoms as fictions.',
        refutation: 'Sellars is a fierce *scientific realist* who views theoretical micro-entities as ultimately more real than manifest tables.',
      },
      3: {
        trapName: 'Anti-Realist Reversal',
        whyTempting: 'Defends the manifest image of persons.',
        refutation: 'Sellars defends normative personhood alongside—never against—scientific realism.',
      },
    },
  },
  {
    id: 'rec-q173',
    number: 173,
    tier: 'Intermediate',
    subfield: 'Analytic Metaphysics, Modality & Post-Analytic Synthesis',
    topic: 'Lewis: Best System Account (BSA) of Laws of Nature',
    sourceAnchor: 'David K. Lewis, Counterfactuals (1973), §3.3; "Humean Supervenience Debugged" (1994)',
    stem: 'How does David Lewis’s "Best System Account" (Mill-Ramsey-Lewis view) distinguish genuine *laws of nature* from mere accidental regularities (e.g., "All gold spheres are under 1 mile wide" vs. "All uranium-235 spheres are under 1 mile wide")?',
    options: [
      'By postulating irreducible Platonic universals of governance linking properties',
      'By claiming any true universal generalization whatsoever automatically counts as a physical law',
      'Laws of nature are the axioms/theorems of the deductive system summarizing the actual Humean mosaic that achieves the optimal balance of *simplicity* and *strength* (informativeness)',
      'By treating laws strictly as subjective emotional expectations inside human brains',
    ],
    correctIndex: 2,
    correctExplanation:
      'Listing every micro-event in the universe has maximal *strength* and zero *simplicity*; stating "everything exists" has maximal *simplicity* and zero *strength*. True laws—like nuclear critical-mass limits on uranium—belong to the best trade-off axiomatization of the whole spacetime mosaic, whereas accidental gold-sphere limits add clutter without systematic gain.',
    teachingTakeaway:
      'Mill-Ramsey-Lewis Best System: Laws = theorems of the true system best balancing *Simplicity* and *Strength* across the Humean mosaic.',
    distractorAnalysis: {
      0: {
        trapName: 'Dretske-Tooley-Armstrong Foil',
        whyTempting: 'Armstrong defends governing universals N(F, G) directly against Lewis.',
        refutation: 'Lewis rejects governing necessary connections completely as incompatible with Humean Supervenience.',
      },
      1: {
        trapName: 'Naive Regularity Trap',
        whyTempting: 'Humeanism starts from regularities.',
        refutation: 'Naive regularity theory famously fails the gold-sphere vs. uranium-sphere test; Lewis introduces the Best System precisely to fix it.',
      },
      3: {
        trapName: 'Projectivist Error',
        whyTempting: 'Some anti-realists reduce laws to human habit.',
        refutation: 'Lewis argues the simplicity/strength competition tracks objective structural features of the world-mosaic (assuming natural properties).',
      },
    },
  },

  // ==================== SET IV: ADVANCED (Q174-Q187) ====================
  {
    id: 'rec-q174',
    number: 174,
    tier: 'Advanced',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    topic: 'McDowell: Davidson’s "Frictionless Spinning in a Void"',
    sourceAnchor: 'John McDowell, Mind and World (1994), Lecture I',
    stem: 'Why does John McDowell accuse Donald Davidson’s coherence theory of ending in a "frictionless spinning in a void"?',
    options: [
      'Because Davidson defended Cartesian non-conceptual sense-data as foundational reasons',
      'Because Davidson claims beliefs cannot cause physical bodily actions',
      'Because Davidson rejected formal truth theories in semantics',
      'Because by restricting rational justification strictly to other beliefs ("only a belief can justify a belief") and letting the world exert merely *causal* impact on sensory beliefs, experience provides zero *rational constraint* on empirical thought',
    ],
    correctIndex: 3,
    correctExplanation:
      'McDowell diagnoses an interminable modern oscillation: fearing the Myth of the Given, Davidson seals the "space of reasons" inside beliefs alone, admitting only brute causal pushes from the world. McDowell objects that brute causal kicks cannot answer *rationally* for why our beliefs are about an objective world—requiring conceptual passive experience instead.',
    teachingTakeaway:
      'Pure causal world-pushes without conceptual experience give exculpations, not rational *justifications*—spinning frictionlessly.',
    distractorAnalysis: {
      0: {
        trapName: 'Opposite-Pole Error',
        whyTempting: 'Givenness is the other pole of McDowell’s oscillation.',
        refutation: 'Davidson vehemently *rejected* sense-datum Givenness—driving him into the opposite coherentist pole.',
      },
      1: {
        trapName: 'Action Theory Error',
        whyTempting: 'Davidson wrote famous essays on mental causation.',
        refutation: 'Davidson explicitly defends mental-physical causal interaction.',
      },
      2: {
        trapName: 'Semantic Inversion',
        whyTempting: 'McDowell critiques Davidson.',
        refutation: 'McDowell praises Davidson’s Tarskian truth-semantics while targeting his epistemic isolation of experience from reasons.',
      },
    },
  },
  {
    id: 'rec-q175',
    number: 175,
    tier: 'Advanced',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    topic: 'Quine: Minimum Mutilation & "Change of Logic, Change of Subject"',
    sourceAnchor: 'W.V.O. Quine, "Two Dogmas" (1951), §6; Philosophy of Logic (1970), Ch. 6',
    stem: 'In Philosophy of Logic (1970), what qualification does Quine add to his "Two Dogmas" claim that even logical laws like excluded middle or non-contradiction are revisable?',
    options: [
      'He concedes that classical logic is strictly analytic and completely immune to revision after all',
      'He cautions that if a deviant logician denies a basic classical truth like "¬(p ∧ ¬p)", they are effectively changing the meaning of negation ("change of logic, change of subject")—yet holistic *global* revision under extreme physics pressure remains possible in principle under the maxim of "minimum mutilation"',
      'He urges scientists to abolish classical predicate logic immediately for every lab measurement',
      'He adopts intuitionistic logic as the uniquely self-evident Cartesian foundation',
    ],
    correctIndex: 1,
    correctExplanation:
      'When deviant logicians claim to reject classical contradiction or excluded middle, Quine famously quips "they only change the subject"—redefining "not" or "or." Yet Quine maintains holistic consistency: guided by *minimum mutilation*, we protect logic maximally unless quantum mechanics or global economy genuinely compels rewriting the very center of the web.',
    teachingTakeaway:
      'Quine’s nuance: rejecting classical logical truths piecemeal just changes what "not"/"or" mean—only holistic minimum-mutilation trade-offs count.',
    distractorAnalysis: {
      0: {
        trapName: 'Analytic Retreat Error',
        whyTempting: 'Defending classical logic sounds like restoring analyticity.',
        refutation: 'Quine still refuses analyticity, grounding classical logic’s stability in *obviousness* and maximal systematic *conservatism* ("minimum mutilation").',
      },
      2: {
        trapName: 'Revisionist Extremism',
        whyTempting: 'Quantum logic was proposed by Putnam and Birkhoff.',
        refutation: 'Quine argues against adopting quantum logic precisely because the cost of mutilating classical logic outweighs local simplicity gains.',
      },
      3: {
        trapName: 'Intuitionist Swap',
        whyTempting: 'Intuitionists reject excluded middle.',
        refutation: 'Quine remains a committed classical extensional first-order logician.',
      },
    },
  },
  {
    id: 'rec-q176',
    number: 176,
    tier: 'Advanced',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    topic: 'Wittgenstein: Criterion vs. Symptom (PI §354)',
    sourceAnchor: 'Ludwig Wittgenstein, The Blue Book (1958) & Philosophical Investigations (1953), §354',
    stem: 'In Wittgenstein’s later philosophy (*The Blue Book* & *PI* §354), what distinguishes a *criterion* from an empirical *symptom* (e.g., defining angina by a specific bacillus vs. an inflamed throat)?',
    options: [
      'A *criterion* is a grammatically/conceptually constitutive standard fixing what counts as X inside our language-game, whereas a *symptom* is a contingent empirical correlate discovered through experience to accompany X',
      'A symptom is an infallible logical necessity, whereas a criterion is a wild superstitious guess',
      'Criteria exist only in private inner diaries, whereas symptoms are public medical laws',
      'Wittgenstein argues that criteria and symptoms behave identically with zero conceptual difference',
    ],
    correctIndex: 0,
    correctExplanation:
      'In §354, Wittgenstein observes how scientists and ordinary speakers fluctuate between criteria and symptoms: if medical convention defines "angina" by finding a certain bacillus, that test is a *criterion* (non-inductive grammatical link, though defeasible in abnormal cases), whereas "inflamed throat" is an empirically correlated *symptom*.',
    teachingTakeaway:
      'Criterion = grammatical/constitutive rule of the concept (e.g., pain-behavior for pain); Symptom = inductive empirical correlation (barometer drop for rain).',
    distractorAnalysis: {
      1: {
        trapName: 'Role Inversion',
        whyTempting: 'Reverses the two terms.',
        refutation: '*Criteria* carry grammatical/conceptual authority; *symptoms* carry empirical inductive correlation.',
      },
      2: {
        trapName: 'Privacy Confabulation',
        whyTempting: 'Mental criteria appear in the Private Language Argument.',
        refutation: 'Wittgenstein emphasizes criteria for mental states ("inner process stands in need of outward criteria," §580) are *public*.',
      },
      3: {
        trapName: 'Conflation Error',
        whyTempting: 'Wittgenstein notes criteria and symptoms can swap roles historically as science shifts.',
        refutation: 'Even though definitions can evolve over time, at any stage the grammatical role of a *criterion* differs sharply from an inductive *symptom*.',
      },
    },
  },
  {
    id: 'rec-q177',
    number: 177,
    tier: 'Advanced',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    topic: 'Putnam: The 4-Component Meaning Vector & Stereotype',
    sourceAnchor: 'Hilary Putnam, "The Meaning of \'Meaning\'" (1975), §"Let’s Be Realistic"',
    stem: 'In "The Meaning of \'Meaning\'" (1975), how does Hilary Putnam propose replacing Fregean internal *intension* as a multi-component "normal form" description of word meaning?',
    options: [
      'With a pure neurological MRI scan of the speaker’s Broca’s area',
      'With an infallible Cartesian private mental image',
      'With a vector including (1) syntactic markers, (2) semantic markers, (3) a culturally conventional *stereotype* (e.g., "striped, fierce, feline" for tiger), and (4) the external *extension* fixed by nature/experts',
      'With a single necessary-and-sufficient dictionary definition known by every child',
    ],
    correctIndex: 2,
    correctExplanation:
      'Putnam keeps an internal social component—the *stereotype* (what a minimally competent speaker must associate with "tiger" or "water" to pass linguistic muster, even if albino tigers lack stripes!)—while adding the world-anchored *extension* to the meaning vector so extension stays rigid despite stereotype error.',
    teachingTakeaway:
      'Putnam’s meaning vector = syntactic + semantic markers + *stereotype* (social competence, fallible!) + *extension* (external world-fixed referent).',
    distractorAnalysis: {
      0: {
        trapName: 'Neuro-Reductionist Drift',
        whyTempting: 'Mentions "what’s in the head."',
        refutation: 'Putnam explicitly rejects reducing semantic vectors to individual brain states.',
      },
      1: {
        trapName: 'Lockean Mentalism',
        whyTempting: 'Stereotypes sound like mental pictures.',
        refutation: 'A Putnamian stereotype is a *conventional public linguistic expectation*, not a private mental image fixing reference.',
      },
      3: {
        trapName: 'Analytic-Essence Relapse',
        whyTempting: 'Classical dictionaries give necessary/sufficient traits.',
        refutation: 'Putnam stresses stereotypes are *not* analytic truths (a three-legged albino tiger without stripes is still a tiger!).',
      },
    },
  },
  {
    id: 'rec-q178',
    number: 178,
    tier: 'Advanced',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    topic: 'Anscombe: "Modern Moral Philosophy" & Consequentialism',
    sourceAnchor: 'G.E.M. Anscombe, "Modern Moral Philosophy" (Philosophy, 1958)',
    stem: 'What provocative historical thesis did G.E.M. Anscombe launch in her 1958 paper "Modern Moral Philosophy" (where she also coined the term *consequentialism*)?',
    options: [
      'That Kantian categorical imperatives derive smoothly from evolutionary biology without any legal metaphor',
      'That act-utilitarianism is the uniquely coherent secular moral theory',
      'That framing an innocent person to save lives is always required by practical reason',
      'That modern secular moralists rely on a "law conception of ethics" ("morally ought") that loses coherent force without a divine lawgiver—so philosophy should pause moralizing to build a *philosophy of psychology* and recover Aristotelian virtues',
    ],
    correctIndex: 3,
    correctExplanation:
      'Anscombe argues that concepts like "morally obligated" or "morally wrong" are hollow remnants of divine-command law lacking intelligibility in secular ethics; surveying post-Sidgwick moral philosophy (for which she coins *consequentialism*), she urges returning to Aristotelian virtue terms (*unjust*, *untruthful*) grounded in human flourishing and moral psychology.',
    teachingTakeaway:
      'Anscombe 1958 sparked modern virtue ethics: drop hollow law-talk ("morally ought" without a lawgiver) and rebuild ethics on human flourishing and psychology.',
    distractorAnalysis: {
      0: {
        trapName: 'Naturalized Kantian Fabrication',
        whyTempting: 'Kant is a central target of Anscombe’s 1958 critique.',
        refutation: 'Anscombe critiques Kantian self-legislation ("legislating for oneself" makes no sense as law) rather than deriving it from biology.',
      },
      1: {
        trapName: 'Consequentialist Inversion',
        whyTempting: 'Anscombe coined the term *consequentialism*.',
        refutation: 'She coined "consequentialism" specifically as a *critique* showing all modern post-Sidgwick moralists tolerate corrupt judicial murder if consequences demand it.',
      },
      2: {
        trapName: 'Corrupt-Mind Trap',
        whyTempting: 'Discusses framing the innocent.',
        refutation: 'Anscombe famously declared anyone even willing to entertain framing an innocent man shows a "corrupt mind."',
      },
    },
  },
  {
    id: 'rec-q179',
    number: 179,
    tier: 'Advanced',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    topic: 'Strawson: Excuses vs. Exemptions',
    sourceAnchor: 'P.F. Strawson, "Freedom and Resentment" (1962), Section IV',
    stem: 'In P.F. Strawson’s "Freedom and Resentment" (1962), what crucial boundary separates a Type-1 *excuse* from a Type-2 *exemption*?',
    options: [
      'An excuse leaves the agent inside the moral community while showing the specific act lacked ill will (e.g., "he was pushed"), whereas an exemption suspends participant reactive attitudes toward the person altogether due to abnormality or immaturity (e.g., "he is severely delusional")',
      'An excuse suspends moral personhood permanently, whereas an exemption applies only to accidental shoves',
      'Excuses apply only to criminal courts, whereas exemptions apply exclusively to mathematical errors',
      'Universal causal determinism turns every human being into a Type-2 exemption',
    ],
    correctIndex: 0,
    correctExplanation:
      'Strawson divides pleas blocking resentment into two logical classes: Type-1 *excuses* ("he didn’t know," "he was tripped") maintain the agent’s standing as a normal participant while clearing the particular deed; Type-2 *exemptions* (young childhood, extreme psychosis) invite stepping outside participant attitudes into an objective clinical/protective stance.',
    teachingTakeaway:
      'Excuse = "good agent, accidental deed" (keeps participant stance); Exemption = "incapacitated person" (shifts to objective stance).',
    distractorAnalysis: {
      1: {
        trapName: 'Category Reversal',
        whyTempting: 'Reverses Strawson’s Type-1 and Type-2 pleas.',
        refutation: 'Accidental shoves are *excuses*; temporary/permanent incapacity triggering the objective stance is an *exemption*.',
      },
      2: {
        trapName: 'Domain Narrowing',
        whyTempting: '"Excuse" and "exemption" appear in law.',
        refutation: 'Strawson analyzes ordinary interpersonal moral life, not technical legal defenses.',
      },
      3: {
        trapName: 'Determinist Overreach',
        whyTempting: 'Incompatibilists argue determinism acts like universal manipulation.',
        refutation: 'Strawson insists universal determinism cannot turn everyone into Type-2 exemptions because exemption inherently contrasts against normal human agency.',
      },
    },
  },
  {
    id: 'rec-q180',
    number: 180,
    tier: 'Advanced',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    topic: 'Parfit: Non-Metaphysical Cognitivism & Normative Realism',
    sourceAnchor: 'Derek Parfit, On What Matters, Vol. 2 (2011), Part Six ("Normativity")',
    stem: 'How does Derek Parfit defend objective moral and rational truths in *On What Matters* (Vol. 2) without invoking "spooky" supernatural Platonic entities floating in spacetime?',
    options: [
      'By reducing all moral truths strictly to subjective emotional preferences',
      'By claiming normative truths are identical to empirical physics laws',
      'Through *Non-Metaphysical (Non-Ontological) Cognitivism*: irreducibly normative truths (like "we have reason to prevent agony") exist objectively in a *non-ontological* sense—requiring no strange ghostly metaphysical objects or extra causal spacetime properties',
      'By endorsing moral nihilism whenever natural science cannot weigh a reason on a scale',
    ],
    correctIndex: 2,
    correctExplanation:
      'Answering J.L. Mackie’s "argument from queerness," Parfit distinguishes *ontological* existence (things in spacetime or abstract objects) from *wide/non-ontological* truth: just as mathematical truths like "there are infinitely many primes" don’t force primes into a physical lab, irreducibly normative truths are true without spooky causal metaphysics.',
    teachingTakeaway:
      'Parfit’s *Non-Metaphysical Realism*: moral/rational truths are objectively true without needing supernatural entities in spacetime.',
    distractorAnalysis: {
      0: {
        trapName: 'Subjectivist Foil',
        whyTempting: 'Avoids spooky metaphysics cleanly.',
        refutation: 'Parfit devotes Vol. 2 specifically to refuting subjectivism and expressivism (Blackburn, Gibbard) in favor of *cognitivist realism*.',
      },
      1: {
        trapName: 'Naturalist Reduction Error',
        whyTempting: 'Analytical naturalists (Railton, Jackson) reduce moral properties to natural facts.',
        refutation: 'Parfit argues naturalism fails the "Normativity Objection" ("triviality"): saying an act maximizes welfare is not yet saying you *ought* to do it.',
      },
      3: {
        trapName: 'Nihilist Surrender',
        whyTempting: 'Mackie draws error-theory nihilism from queerness.',
        refutation: 'Parfit warns nihilism leads to bleak despair and rejects Mackie’s premise that objective normativity requires ghostly metaphysics.',
      },
    },
  },
  {
    id: 'rec-q181',
    number: 181,
    tier: 'Advanced',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    topic: 'Rawls: The Burdens of Judgment & Reasonable Pluralism',
    sourceAnchor: 'John Rawls, Political Liberalism (1993), Lecture II, §2',
    stem: 'In John Rawls’s Political Liberalism (1993), what are "the burdens of judgment" and why do they explain the "fact of reasonable pluralism"?',
    options: [
      'Moral laziness and criminal dishonesty causing citizens to refuse paying taxes',
      'Six permanent epistemic hazards of human reasoning (conflicting complex evidence, differing weightings, vague concepts, shaped life experiences, competing normative values, limited institutional space) showing why even *sincere, rational* citizens naturally arrive at different religious and philosophical doctrines',
      'Emotional brain defects caused exclusively by religious education',
      'Economic scarcity preventing citizens from affording philosophy books',
    ],
    correctIndex: 1,
    correctExplanation:
      'Rawls rejects assuming disagreement stems merely from irrationality or bias. Because complex evidence, concept vagueness, and diverse personal backgrounds inevitably yield divergent conscientious conclusions under free institutions, *reasonable pluralism* is a permanent feature of democracy—requiring political liberalism rather than enforcing one comprehensive creed.',
    teachingTakeaway:
      'Burdens of judgment = honest, intelligent people still disagree! That’s why free societies produce permanent *reasonable pluralism*.',
    distractorAnalysis: {
      0: {
        trapName: 'Selfish-Bias Error',
        whyTempting: 'Politics often involves selfishness.',
        refutation: 'Rawls deliberately isolates the burdens of judgment among *fully reasonable, well-intentioned* citizens.',
      },
      2: {
        trapName: 'Anti-Religious Caricature',
        whyTempting: 'Mentions religious doctrines.',
        refutation: 'Rawls treats reasonable religious *and* secular doctrines symmetrically as falling under the burdens of judgment.',
      },
      3: {
        trapName: 'Material Scarcity Trap',
        whyTempting: 'Humean "circumstances of justice" involve scarcity.',
        refutation: 'Scarcity belongs to the *circumstances of justice* (1971); the *burdens of judgment* (1993) are strictly *epistemic/interpretive* sources of disagreement.',
      },
    },
  },
  {
    id: 'rec-q182',
    number: 182,
    tier: 'Advanced',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    topic: 'Habermas: Two-Track Deliberative Democracy',
    sourceAnchor: 'Jürgen Habermas, Between Facts and Norms (1992/1996), Chs. 7–8',
    stem: 'In *Between Facts and Norms* (1992), how does Jürgen Habermas’s "two-track" model of deliberative democracy balance spontaneous citizen debate with formal state legislation?',
    options: [
      'It eliminates parliaments completely in favor of direct street referendums every Tuesday',
      'It bans civil society movements, unions, and media from criticizing elected officials',
      'It replaces democratic voting with rule by tenured constitutional judges alone',
      'An anarchic, open "weak public sphere" (civil society, journalism, protest) discovers and frames problems freely without formal voting power, feeding them into "strong publics" (parliaments/courts) that deliberate and enact binding law',
    ],
    correctIndex: 3,
    correctExplanation:
      'Drawing on Nancy Fraser’s distinction between weak and strong publics, Habermas splits deliberative democracy into two mutually dependent tracks: civil society enjoys wild, unconstrained communicative sensitivity to marginalized problems, while parliamentary institutions filter and convert communicative power into binding administrative law.',
    teachingTakeaway:
      'Two-track democracy: Civil society (*weak public*) detects and voices crises; Parliament (*strong public*) translates communicative input into law.',
    distractorAnalysis: {
      0: {
        trapName: 'Hyper-Populist Directness',
        whyTempting: 'Habermas values grassroots participation.',
        refutation: 'Habermas insists complex modern societies require institutionalized representative legislatures alongside informal public spheres.',
      },
      1: {
        trapName: 'Technocratic Closure',
        whyTempting: 'Strong publics make final laws.',
        refutation: 'Without peripheral civil-society "sluices" feeding fresh crises inward, formal legislatures lose democratic legitimacy.',
      },
      2: {
        trapName: 'Juridical Supremacy Error',
        whyTempting: 'Ch. 6 examines constitutional adjudication.',
        refutation: 'Habermas urges constitutional courts to protect democratic *procedures* rather than acting as Platonic moral guardians over citizens.',
      },
    },
  },
  {
    id: 'rec-q183',
    number: 183,
    tier: 'Advanced',
    subfield: 'Genealogy, Deconstruction & Feminist Performativity',
    topic: 'Butler: Excitable Speech & Queer Resignification',
    sourceAnchor: 'Judith Butler, Excitable Speech: A Politics of the Performative (1997)',
    stem: 'Why does Judith Butler express deep skepticism in *Excitable Speech* (1997) toward relying primarily on state hate-speech censorship laws to neutralize linguistic injury?',
    options: [
      'Because every injurious utterance’s meaning is non-sovereign and *iterable*—empowering state courts to adjudicate speech often rebounds against minority speech, whereas *restaging and resignifying* slurs (like reclaiming "queer") disrupts their wounding authority from within',
      'Because words can never cause emotional or social harm to marginalized groups',
      'Because Butler defends sovereign absolute intentionalism where speakers totally control word effects',
      'Because hate speech is strictly protected by divine natural law',
    ],
    correctIndex: 0,
    correctExplanation:
      'Applying Derrida’s *iterability* and Austin’s *illocution/perlocution* split against Catharine MacKinnon and Mari Matsuda, Butler warns that treating hate speech as sovereign, instantaneous illocution hands dangerous discretionary censorship power to conservative courts (who routinely target queer art/activism!) while obscuring subversive *counter-speech* and resignification.',
    teachingTakeaway:
      'Words wound without sovereign omnipotence: because slurs are iterable, *resignification* ("queer") counters injury without handing judges censorship power.',
    distractorAnalysis: {
      1: {
        trapName: 'Harmless-Words Misread',
        whyTempting: 'Critiquing censorship sounds like minimizing verbal harm.',
        refutation: 'Butler opens *Excitable Speech* affirming that linguistic vulnerability is constitutive and injurious—disputing only the *sovereign legal remedy*.',
      },
      2: {
        trapName: 'Sovereign-Agency Reversal',
        whyTempting: 'Uses performative speech-act vocabulary.',
        refutation: 'Butler explicitly *attacks* the fantasy that any speaker—whether a bigot or a state censor—holds sovereign total control over speech acts.',
      },
      3: {
        trapName: 'Natural-Law Fabrication',
        whyTempting: 'First-amendment absolutism uses natural rights.',
        refutation: 'Butler argues via Foucauldian-Derridean power critique, never classical natural law.',
      },
    },
  },
  {
    id: 'rec-q184',
    number: 184,
    tier: 'Advanced',
    subfield: 'Genealogy, Deconstruction & Feminist Performativity',
    topic: 'Fricker vs. Medina: Credibility Excess & Epistemic Injustice',
    sourceAnchor: 'Miranda Fricker, Epistemic Injustice (2007), Ch. 1; José Medina, The Epistemology of Resistance (2013)',
    stem: 'Why does Miranda Fricker originally exclude *credibility excess* (giving a privileged speaker *too much* believability) from counting as an instance of testimonial injustice—and how does José Medina critique her view?',
    options: [
      'Fricker denies credibility ever varies across race or gender',
      'Medina argues inflated credibility never causes any epistemic harm to anyone',
      'Fricker argues credibility is not a scarce zero-sum good—so over-crediting someone doesn’t directly wrong *that* speaker as a knower (though it may warp character)—whereas Medina argues credibility is practically *comparative/proportional*, so inflating elites directly suppresses marginalized speakers’ uptake',
      'Both agree credibility excess is the sole form of hermeneutical injustice',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Ch. 1, Fricker treats credibility deficit as the primary wrong harming a speaker’s epistemic capacity (acknowledging excess can backfire long-term by making the privileged arrogant). José Medina (*The Epistemology of Resistance*) counters that in real courts, classrooms, and boardrooms, inflating one voice proportionally deflates competing marginalized witnesses.',
    teachingTakeaway:
      'Fricker: only credibility *deficit* directly wrongs the speaker as knower; Medina: credibility is *comparative*, so excess for elites fuels deficits for others.',
    distractorAnalysis: {
      0: {
        trapName: 'Prejudice Denial Error',
        whyTempting: 'Focuses on her excluding excess.',
        refutation: 'Fricker’s entire book documents identity-prejudicial distortions in credibility across gender and race.',
      },
      1: {
        trapName: 'Position Reversal',
        whyTempting: 'Swaps Fricker and Medina.',
        refutation: 'Medina is the critic insisting credibility excess *does* produce immediate comparative epistemic injustice!',
      },
      3: {
        trapName: 'Category Collapse',
        whyTempting: 'Mixes testimonial and hermeneutical injustice.',
        refutation: 'Credibility excess/deficit debates belong specifically to *testimonial* injustice, not hermeneutical lacunae.',
      },
    },
  },
  {
    id: 'rec-q185',
    number: 185,
    tier: 'Advanced',
    subfield: 'Radical Translation, Interpretation & Anti-Skepticism',
    topic: 'Wittgenstein On Certainty: The Riverbed Metaphor',
    sourceAnchor: 'Ludwig Wittgenstein, On Certainty (1969), §§96–99',
    stem: 'What dual feature of foundational epistemic norms does Wittgenstein capture with his "riverbed" metaphor in On Certainty (§§96–99)?',
    options: [
      'Empirical beliefs are permanently frozen like granite while logical rules wash away daily',
      'The distinction between fluid empirical propositions (water) and hardened hinge norms (bank/rock riverbed) is functionally sharp at any given moment—yet over long historical shifts, riverbed propositions can erode back into testable claims or harden into rules',
      'Hydrology proves skepticism about external mountains is deductively true',
      'Hinge certainties are eternal Platonic forms incapable of any historical change',
    ],
    correctIndex: 1,
    correctExplanation:
      'Wittgenstein writes: "The mythology may change back into a state of flux, the river-bed of thoughts may shift. But I distinguish between the movement of the waters on the river-bed and the shift of the bed itself; though there is not a sharp division of the one from the other."',
    teachingTakeaway:
      'Riverbed (§§96–99): hinges stay rigid enough to channel inquiry *now*, yet aren’t eternally Platonic—historical shifts (like space travel!) can slowly move the bank.',
    distractorAnalysis: {
      0: {
        trapName: 'Fluidity Inversion',
        whyTempting: 'Reverses water and riverbed.',
        refutation: 'Ordinary empirical beliefs are the *moving water*; foundational certainties form the *hardened riverbed*.',
      },
      2: {
        trapName: 'Hydrological Literalism',
        whyTempting: 'Reads river imagery literally.',
        refutation: 'The river-bank is purely an epistemological metaphor for epistemic rules vs. empirical hypotheses.',
      },
      3: {
        trapName: 'Platonic Fixity Error',
        whyTempting: 'Hinges resist normal doubt.',
        refutation: 'Wittgenstein explicitly highlights historical mobility ("nobody has been on the moon" in 1950 vs. post-1969!).',
      },
    },
  },
  {
    id: 'rec-q186',
    number: 186,
    tier: 'Advanced',
    subfield: 'Analytic Metaphysics, Modality & Post-Analytic Synthesis',
    topic: 'Kripke: Possible Worlds Stipulated, Not Viewed by Telescope',
    sourceAnchor: 'Saul Kripke, Naming and Necessity (1980), Lecture I',
    stem: 'How does Saul Kripke dissolve the supposed "problem of transworld identification" ("How can we peek across possible worlds and recognize whether that guy is Richard Nixon?")?',
    options: [
      'By adopting David Lewis’s concrete disconnected universes and Counterpart Theory',
      'By banning all modal talk about individuals completely',
      'By claiming Nixon has identical fingerprints in every logically conceivable universe',
      'By insisting "possible worlds are stipulated, not discovered by powerful telescopes": we specify a counterfactual scenario *about Nixon* directly via rigid reference, rather than spotting an anonymous figure first and trying to identify him',
    ],
    correctIndex: 3,
    correctExplanation:
      'Critics worried we need qualitative "criteria of transworld identity" (like picking out a stranger in a distant country through binoculars). Kripke answers that possible worlds aren’t foreign planets we observe passively; we *stipulate* "Suppose Nixon had lost in 1968"—fixing Nixon from the start.',
    teachingTakeaway:
      'No "Jules Verne modal telescope" needed: we *stipulate* counterfactual situations *about Nixon* directly.',
    distractorAnalysis: {
      0: {
        trapName: 'Lewisian Conflation',
        whyTempting: 'Both are giants of 1970s modal metaphysics.',
        refutation: 'Lewis accepted transworld identification problems and turned to *counterparts*; Kripke directly *rejected* the telescope picture to keep genuine transworld identity.',
      },
      1: {
        trapName: 'Quinean Elimination',
        whyTempting: 'Quine raised the "fat man in doorway" identity puzzle.',
        refutation: 'Kripke defends quantified modal logic and *de re* modality against Quine.',
      },
      2: {
        trapName: 'Qualitative-Criterion Trap',
        whyTempting: 'Fingerprints look like sturdy empirical identity marks.',
        refutation: 'Nixon might have lost a fingertip in an accident and still been Nixon—demanding qualitative criteria falls back into the *telescope* fallacy.',
      },
    },
  },
  {
    id: 'rec-q187',
    number: 187,
    tier: 'Advanced',
    subfield: 'Analytic Metaphysics, Modality & Post-Analytic Synthesis',
    topic: 'Yablo: Proportionality Reply to Kim’s Exclusion Argument',
    sourceAnchor: 'Stephen Yablo, "Mental Causation" (Philosophical Review, 1992)',
    stem: 'How does Stephen Yablo’s "Sophie the pigeon" thought experiment challenge Jaegwon Kim’s Causal Exclusion Argument against non-reductive mental causation?',
    options: [
      'Trained to peck *specifically at red* targets (ignoring shapes), Sophie pecks a *scarlet* triangle; since determinable *redness* and its determinate *scarlet* don’t compete as distinct causes—and *redness* is actually better *proportional* to the pecking (neither too narrow nor too broad)—higher-level mental properties aren’t excluded by their physical realizers',
      'Sophie’s pecking proves birds possess immaterial Cartesian souls exempt from physics',
      'Scarlet and red compete causally so scarlet destroys red’s causal power entirely',
      'Yablo concludes mental states are purely epiphenomenal after all',
    ],
    correctIndex: 0,
    correctExplanation:
      'Yablo replaces dualistic competition with the *determinable/determinate* relation (being red vs. being scarlet): scarlet doesn’t exclude red, and in fact "the target was red" fits *proportionality* (sufficient AND necessary-within-bounds: had it been crimson rather than scarlet, Sophie still pecks; had it been blue, she stops), unlike hyper-specific micro-realizers.',
    teachingTakeaway:
      'Sophie the pigeon: Determinable (red/mental) doesn’t *compete* with Determinate (scarlet/neural)—and often wins *proportionality*!',
    distractorAnalysis: {
      1: {
        trapName: 'Cartesian Drift',
        whyTempting: 'Defends mental efficacy.',
        refutation: 'Yablo defends *non-reductive physicalism* (supervenient determinables), never Cartesian dualism.',
      },
      2: {
        trapName: 'Kimian Victory Inversion',
        whyTempting: 'Kim argues the micro-realizer *does* exclude the macro property.',
        refutation: 'Yablo’s entire 1992 paper is the canonical counter-argument *against* Kim’s exclusion between determinable and determinate levels.',
      },
      3: {
        trapName: 'Epiphenomenalist Surrender',
        whyTempting: 'Mentions exclusion worry.',
        refutation: 'Proportionality is specifically designed to *rescue* genuine causal relevance for mental properties.',
      },
    },
  },

  // ==================== SET IV: EXPERT (Q188-Q200) ====================
  {
    id: 'rec-q188',
    number: 188,
    tier: 'Expert',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    topic: 'Williamson: The Philosophy of Philosophy & Counterfactuals',
    sourceAnchor: 'Timothy Williamson, The Philosophy of Philosophy (2007), Chs. 1, 5–6',
    stem: 'In *The Philosophy of Philosophy* (2007), how does Timothy Williamson critique the twentieth-century "linguistic/conceptual turn" regarding philosophical thought experiments like Gettier cases?',
    options: [
      'He concludes Gettier cases test mere English dictionary conventions ("conceptual truths") rather than worldly realities',
      'He advocates abandoning formal logic and counterfactual reasoning in favor of experimental surveys only',
      'He argues philosophical judgments in thought experiments are NOT reports of analytic conceptual truths or private linguistic "intuitions"—they exercise our ordinary worldly capacity to evaluate *counterfactual conditionals* about knowledge and modality',
      'He revives Carnapian analyticity to ground philosophical knowledge a priori',
    ],
    correctIndex: 2,
    correctExplanation:
      'Rejecting both Positivist conceptual analysis and uncritical "intuition-mongering," Williamson treats philosophy as continuous with science and common sense in *subject matter* (studying knowledge itself, not merely the word "knowledge"). A Gettier prompt asks a strict *metaphysical counterfactual*: if someone held this justified true belief via luck, would it be knowledge?',
    teachingTakeaway:
      'Anti-exceptionalism about philosophy: Gettier cases test *worldly modal counterfactuals* about knowledge itself, not analytic dictionary rules.',
    distractorAnalysis: {
      0: {
        trapName: 'Linguistic-Turn Relapse',
        whyTempting: 'Analytic philosophers long claimed thought experiments reveal "our concept of X."',
        refutation: 'Williamson explicitly targets and dismantles that linguistic/conceptual view throughout Chs. 1–4.',
      },
      1: {
        trapName: 'X-Phi Overstatement',
        whyTempting: 'Experimental philosophy also challenges "intuitions."',
        refutation: 'Williamson defends armchair counterfactual reasoning (and formal logic) against skeptical X-Phi attacks, denying armchair reflection rests on mysterious "intuitions."',
      },
      3: {
        trapName: 'Carnapian Misattribution',
        whyTempting: 'Williamson defends armchair *a priori* knowledge of sorts.',
        refutation: 'Ch. 3–4 famously refute "epistemological analyticity" (even "all vixens are female vixens" fails analytic immunity!).',
      },
    },
  },
  {
    id: 'rec-q189',
    number: 189,
    tier: 'Expert',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    topic: 'Kripke: General Kind Terms & Fool’s Gold / Three-Legged Tigers',
    sourceAnchor: 'Saul Kripke, Naming and Necessity (1980), Lecture III',
    stem: 'Why does Saul Kripke argue in Lecture III of Naming and Necessity that natural kind terms like "gold" and "tiger" work like rigid proper names rather than bundles of observable traits ("yellow metal," "four-legged striped feline")?',
    options: [
      'Because tigers cannot physically lose a leg in an accident',
      'Because discovering optical illusions proved gold is actually blue (not yellow) and iron pyrite ("fool’s gold") shares gold’s superficial looks while lacking atomic number 79—showing empirical microstructure fixes the kind rigidly across worlds while observable traits are contingent',
      'Because natural kind terms are non-rigid descriptions varying from world to world',
      'Because ordinary speakers always know atomic numbers before using metal names',
    ],
    correctIndex: 1,
    correctExplanation:
      'Even if atmospheric illumination deceived us so gold always looked blue, or every tiger encountered happened to be three-legged or tame, we wouldn’t call iron pyrite "gold" once science isolates atomic number 79: superficial traits merely fix reference initially while the underlying *internal structure* (79 protons) defines the kind in all counterfactual worlds.',
    teachingTakeaway:
      'Fool’s gold (pyrite) proves superficial descriptions don’t define "gold"; hidden microstructure (atomic number 79) locks kind identity rigidly.',
    distractorAnalysis: {
      0: {
        trapName: 'Biological Absurdity',
        whyTempting: 'Uses the three-legged tiger thought experiment.',
        refutation: 'Kripke specifically cites three-legged tigers to show "four-legged" isn’t even an essential *necessary* trait of being a tiger!',
      },
      2: {
        trapName: 'Rigidity Reversal',
        whyTempting: 'General predicates face technical debates over rigidity.',
        refutation: 'Kripke explicitly extends rigidity/anti-descriptivism from singular names to natural-kind and substance terms.',
      },
      3: {
        trapName: 'Epistemic Descriptivism Error',
        whyTempting: 'Atomic number 79 is essential.',
        refutation: 'We discover atomic number *a posteriori*; pre-scientific speakers still referred rigidly to gold via causal contact with samples.',
      },
    },
  },
  {
    id: 'rec-q190',
    number: 190,
    tier: 'Expert',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    topic: 'Wittgenstein PI §39: Excalibur & Critique of Logical Simples',
    sourceAnchor: 'Ludwig Wittgenstein, Philosophical Investigations (1953), §§39–48',
    stem: 'Why does Wittgenstein critique his own early *Tractatus* doctrine of indestructible "simple objects" using the sword "Excalibur" in Philosophical Investigations §39?',
    options: [
      'To prove King Arthur’s sword literally survived intact at the bottom of a lake',
      'To endorse Russell’s claim that only "this" and "that" are genuine logical proper names',
      'To defend Platonic Forms as timeless indestructible simples',
      'Because assuming a name loses meaning if its bearer is destroyed ("When Excalibur is broken to pieces, does \'Excalibur\' lose all meaning?") confuses the *meaning* of a name with its *bearer*, and "simple" vs. "composite" makes sense only relative to a specific language-game',
    ],
    correctIndex: 3,
    correctExplanation:
      'In the *Tractatus*, fear that breaking a sword would make propositions meaningless drove Wittgenstein to posit unbreakable atomic simples. In *PI* §§39–47, he exposes two errors: (1) a name’s meaning doesn’t perish when Mr. N.N. dies (§40: you confuse *bearer* with *meaning*), and (2) nothing is *absolutely* simple outside a particular chessboard or color-square game (§47).',
    teachingTakeaway:
      'Excalibur broken ≠ meaningless word! Meaning isn’t the physical bearer (§40), and "simple" is strictly relative to a language-game (§47).',
    distractorAnalysis: {
      0: {
        trapName: 'Mythological Literalism',
        whyTempting: 'Mentions Excalibur.',
        refutation: 'Excalibur is Wittgenstein’s classic illustration of an ordinary composite object named by a proper name.',
      },
      1: {
        trapName: 'Russellian Relapse',
        whyTempting: 'Wittgenstein expressly targets Russell’s "logical proper names" in §39.',
        refutation: 'He dismantles Russell’s view that genuine names must refer to infallible sense-data or simples.',
      },
      2: {
        trapName: 'Platonist Inversion',
        whyTempting: 'Indestructible simples sound Platonic.',
        refutation: 'PI §§39–48 systematically repudiates *all* absolute-simple metaphysics, including the *Tractatus* and Plato’s *Theaetetus* (§46).',
      },
    },
  },
  {
    id: 'rec-q191',
    number: 191,
    tier: 'Expert',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    topic: 'Anscombe: Four Descriptions of One Action (The Poisoned Pump)',
    sourceAnchor: 'G.E.M. Anscombe, Intention (1957), §§23–26',
    stem: 'In Anscombe’s famous scenario of a man pumping poisoned water into a house inhabited by evil rulers (§23), what is her crucial insight about the four descriptions: (A) moving his arm, (B) operating the pump, (C) replenishing the water-supply, and (D) poisoning the inhabitants?',
    options: [
      'They are not four separate bodily events occurring alongside one another, but *one single action* standing under nested intentional descriptions linked by the *means-end ("by...")* structure of practical reasoning ("A→B→C→D")',
      'They prove moving an arm and poisoning inhabitants are four numerically distinct physical actions occurring simultaneously',
      'The man acts intentionally only in moving his arm, while poisoning the rulers can never be intentional',
      'Each description requires its own separate mental volition fire inside the brain',
    ],
    correctIndex: 0,
    correctExplanation:
      'Prefiguring Donald Davidson’s coarse-grained action individuation, Anscombe rejects multiplying hidden inner or outer actions: moving arm *by* pumping *by* replenishing *by* poisoning is ONE physical movement *under different descriptions*, with the outermost intentional description ("poisoning the Nazi-like rulers") swallowing the inner ones in practical reasoning.',
    teachingTakeaway:
      'Anscombe’s Poisoned Pump: one movement, multiple nested "by..." descriptions—intentionality tracks *how the action is described* in the agent’s practical syllogism.',
    distractorAnalysis: {
      1: {
        trapName: 'Fine-Grained Action Inflation',
        whyTempting: 'Goldman later argued each property generates a separate act-token.',
        refutation: 'Anscombe explicitly argues it is *one single action* under four distinct descriptions—the hallmark Anscombe-Davidson coarse-grained thesis.',
      },
      2: {
        trapName: 'Description Narrowing',
        whyTempting: 'Basic bodily acts seem more basic.',
        refutation: 'Anscombe notes if the man intends to poison the inhabitants (and succeeds via pumping), (D) *is* fully intentional.',
      },
      3: {
        trapName: 'Mental Volition Multiplier',
        whyTempting: 'Old-school volitionism paired each act with a mental fiat.',
        refutation: 'Anscombe explicitly dismantles multiplying mental acts behind physical movements.',
      },
    },
  },
  {
    id: 'rec-q192',
    number: 192,
    tier: 'Expert',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    topic: 'Frankfurt: "On Bullshit" & Indifference to Truth',
    sourceAnchor: 'Harry G. Frankfurt, On Bullshit (1986/2005)',
    stem: 'Why does Harry Frankfurt argue in *On Bullshit* (1986/2005) that the "bullshitter" is a greater enemy of truth than the outright liar?',
    options: [
      'Because liars always confess immediately after telling any falsehood',
      'Because bullshitters accidentally speak purely mathematical tautologies',
      'Because the liar still recognizes and respects the authority of truth (deliberately steering away from what is true), whereas the bullshitter displays *total indifference* to how things really are—faking the entire truth-seeking enterprise solely to manipulate impressions',
      'Because bullshitters never speak aloud in public politics',
    ],
    correctIndex: 2,
    correctExplanation:
      'Developing Wittgenstein’s critique of careless assertion alongside his own agency work, Frankfurt contrasts two failures: the liar plays the truth-game dishonestly (carefully tracking the truth in order to negate it), whereas the bullshitter ignores truth-value altogether, eroding the shared epistemic normativity of public discourse.',
    teachingTakeaway:
      'Liar = cares about truth enough to hide it; Bullshitter = utterly indifferent to whether claims are true or false.',
    distractorAnalysis: {
      0: {
        trapName: 'Moralistic Absurdity',
        whyTempting: 'Compares severity of two vices.',
        refutation: 'Liars obviously conceal falsehoods; Frankfurt’s contrast turns on their *epistemic stance toward truth*, not confession.',
      },
      1: {
        trapName: 'Logical Confusion',
        whyTempting: 'Tautologies hold trivially.',
        refutation: 'Bullshitters often utter false, true, or vague claims indiscriminately; their essence is *lack of concern with truth*.',
      },
      3: {
        trapName: 'Domain Inversion',
        whyTempting: 'Misses Frankfurt’s cultural diagnosis.',
        refutation: 'Frankfurt specifically notes modern politics, advertising, and public relations proliferate bullshit.',
      },
    },
  },
  {
    id: 'rec-q193',
    number: 193,
    tier: 'Expert',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    topic: 'Rawls: Property-Owning Democracy vs. Welfare-State Capitalism',
    sourceAnchor: 'John Rawls, Justice as Fairness: A Restatement (2001), Part IV (§41–42)',
    stem: 'In *Justice as Fairness: A Restatement* (2001), why does John Rawls reject *welfare-state capitalism*—even a generous one—in favor of *property-owning democracy* (or liberal socialism)?',
    options: [
      'Because Rawls endorsed laissez-faire anarchism abolishing all public institutions',
      'Because welfare-state capitalism concentrates productive capital and political power in a tiny elite class and merely patches poverty *ex post* via redistribution—violating fair value of political liberties and fair equality of opportunity—whereas property-owning democracy disperses productive assets *ex ante* across citizens',
      'Because welfare-state capitalism guarantees completely equal wealth for every citizen automatically',
      'Because Rawls rejected private personal property entirely in 2001',
    ],
    correctIndex: 1,
    correctExplanation:
      'Clarifying a widespread textbook error that equated Justice as Fairness with standard European welfare states, late Rawls insists welfare-state capitalism allows massive inherited control over media and industry—undermining equal political worth and self-respect—whereas *property-owning democracy* pre-distributes capital, education, and ownership widely from the start.',
    teachingTakeaway:
      'Rawls (2001) rejects Welfare-State Capitalism! *Ex post* safety nets leave concentrated elite power intact; *Property-Owning Democracy* disperses capital *ex ante*.',
    distractorAnalysis: {
      0: {
        trapName: 'Libertarian Misattribution',
        whyTempting: 'Critiques welfare states.',
        refutation: 'Rawls critiques welfare-state capitalism from the *egalitarian left* (favoring either property-owning democracy or liberal democratic socialism), never Nozickian laissez-faire.',
      },
      2: {
        trapName: 'Egalitarian Overstatement',
        whyTempting: 'Conflates welfare nets with equality.',
        refutation: 'Rawls specifically points out welfare-state capitalism tolerates entrenched class stratification.',
      },
      3: {
        trapName: 'Marxist Collapse',
        whyTempting: 'Endorses liberal socialism as an admissible option.',
        refutation: 'Personal property remains a basic liberty under Principle 1, and property-owning democracy preserves regulated private productive ownership.',
      },
    },
  },
  {
    id: 'rec-q194',
    number: 194,
    tier: 'Expert',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    topic: 'Fraser: Affirmative vs. Transformative Remedies',
    sourceAnchor: 'Nancy Fraser, "From Redistribution to Recognition?" (1995/1997) & Redistribution or Recognition? (2003)',
    stem: 'How does Nancy Fraser distinguish *affirmative* remedies from *transformative* remedies across both economic maldistribution and cultural misrecognition?',
    options: [
      'Affirmative remedies immediately abolish capitalism and dismantle all binary gender codes',
      'Transformative remedies leave underlying class structures and identity categories untouched',
      'Affirmative remedies rely strictly on criminal courts rather than public budgets',
      'Affirmative remedies correct inequitable outcomes superficially without changing underlying structures (e.g., means-tested welfare stigma or mainstream identity-group celebration), whereas *transformative* remedies restructure deep generative frameworks (e.g., universal decommodification / queer deconstruction of status binaries)',
    ],
    correctIndex: 3,
    correctExplanation:
      'Fraser creates a 2x2 matrix: *affirmative redistribution* (surface welfare transfers) stigmatizes recipients and breeds working-class backlash, while *affirmative recognition* (mainstream multiculturalism) reifies rigid group identities; by contrast, *transformative* strategies (deep economic restructuring + deconstructive blurring of status divisions) reduce resentment and empower *participatory parity*.',
    teachingTakeaway:
      'Affirmative = surface patchwork leaving root hierarchies intact (breeds stigma/reification); Transformative = restructures deep economic & status rules.',
    distractorAnalysis: {
      0: {
        trapName: 'Polarity Inversion',
        whyTempting: 'Confuses the two contrasting labels.',
        refutation: 'Restructuring deep economic and status frameworks defines *transformative*, not affirmative, remedies.',
      },
      1: {
        trapName: 'Second Polarity Inversion',
        whyTempting: 'Reverses transformative vs. affirmative.',
        refutation: 'Leaving underlying structures intact defines *affirmative* remedies.',
      },
      2: {
        trapName: 'Legalistic Narrowing',
        whyTempting: 'Focuses on "remedy."',
        refutation: 'Fraser’s typology spans macro-economic policy, welfare design, and cultural identity politics.',
      },
    },
  },
  {
    id: 'rec-q195',
    number: 195,
    tier: 'Expert',
    subfield: 'Genealogy, Deconstruction & Feminist Performativity',
    topic: 'Derrida vs. Searle: Iterability & Structural Absence',
    sourceAnchor: 'Jacques Derrida, "Signature Event Context" (1972) & Limited Inc (1988); John Searle (1977)',
    stem: 'In the famous Derrida–Searle debate (*Limited Inc*), why does Jacques Derrida argue that John Searle’s defense of Austinian speaker intentions fails to contain *iterability*?',
    options: [
      'Because any conventional sign or signature can function only if it remains *repeatable in the radical absence* of the original author and intended context—meaning intention can never fully saturate or govern its own iterability without leaving an irreducible trace of difference',
      'Because Derrida claims human authors never possess conscious mental thoughts when writing letters',
      'Because Searle’s reply denied that intentions play any role in speech acts',
      'Because written signatures can never be forged or quoted in courtrooms',
    ],
    correctIndex: 0,
    correctExplanation:
      'Searle accused Derrida of confusing *iterability* (pure repetition) with permanence, defending Austin’s exclusion of theatrical "parasitism" as an analytic baseline. Derrida retorted in *Limited Inc* that every mark’s structural repeatability across absent contexts ("iter" = again + *itara* = other!) already splits self-present intention from within—so "serious" speech cannot cleanly quarantine "non-serious" citation.',
    teachingTakeaway:
      'Iterability (*again* + *other*): a mark works *only* if reusable away from its sender’s present head—preventing pure intentional mastery.',
    distractorAnalysis: {
      1: {
        trapName: 'Intentionality-Erasure Caricature',
        whyTempting: 'Searle accused Derrida of denying intentions exist.',
        refutation: 'Derrida explicitly clarifies intentions *exist*, yet cannot serve as self-transparent sovereign centers anchoring pure context.',
      },
      2: {
        trapName: 'Searle Reversal',
        whyTempting: 'Misremembers Searle’s *Speech Acts* stance.',
        refutation: 'Searle’s entire philosophy of mind/language puts speaker intention (*Intentionality*) at the absolute foundation!',
      },
      3: {
        trapName: 'Empirical Absurdity',
        whyTempting: 'Derrida analyzes signatures at the end of "Signature Event Context."',
        refutation: 'Derrida emphasizes a signature works *precisely because* it is repeatable/forgeable (counterfeitable)—even Derrida’s own signed name at the end of his essay!',
      },
    },
  },
  {
    id: 'rec-q196',
    number: 196,
    tier: 'Expert',
    subfield: 'Genealogy, Deconstruction & Feminist Performativity',
    topic: 'Haslanger: Ideology as Social Loops & Cultural Technē',
    sourceAnchor: 'Sally Haslanger, Resisting Reality (2012); "Culture and Critique" (2017)',
    stem: 'How does Sally Haslanger theorize *ideology* in her recent social ontology (*Resisting Reality*, 2012 & later work) without reducing it simply to false conscious beliefs inside individual heads?',
    options: [
      'As explicit government censorship statutes enforced solely by secret police',
      'As purely genetic instincts inherited uniformly across human evolution',
      'As an interlocking *social-practice loop*: shared cultural schemas/scripts (*technē*) shape material resource distributions, which in turn confirm and reinforce those distorted cultural schemas as "natural" or "common sense"',
      'As harmless linguistic metaphors with zero causal impact on wealth or status',
    ],
    correctIndex: 2,
    correctExplanation:
      'Critiquing purely "cognitive/doxastic" accounts of ideology (treating bias just as isolated bad beliefs), Haslanger models ideology structurally: public meanings/schemas (*cultural technē*) organize physical practices and institutional resources, creating self-fulfilling material feedback loops that require *collective structural change* alongside conceptual critique.',
    teachingTakeaway:
      'Haslanger’s ideology critique = *Material-Cultural Loops*: public schemas shape physical institutions, which then "prove" the distorted schema!',
    distractorAnalysis: {
      0: {
        trapName: 'State-Propaganda Narrowing',
        whyTempting: 'Political propaganda involves ideology.',
        refutation: 'Haslanger emphasizes everyday unreflective habits, norms, and institutional practices—not merely top-down censorship.',
      },
      1: {
        trapName: 'Bio-Determinist Trap',
        whyTempting: 'Ideology makes social roles *appear* natural.',
        refutation: 'Exposing how contingent social loops masquerade as biological nature is the heart of Haslanger’s critique.',
      },
      3: {
        trapName: 'Epiphenomenal Idealism',
        whyTempting: 'Focuses on cultural meanings.',
        refutation: 'Haslanger links cultural *technē* tightly to material resource allocation and physical oppression.',
      },
    },
  },
  {
    id: 'rec-q197',
    number: 197,
    tier: 'Expert',
    subfield: 'Radical Translation, Interpretation & Anti-Skepticism',
    topic: 'Davidson: Holism & Simultaneous Belief-Meaning Extraction',
    sourceAnchor: 'Donald Davidson, "Radical Interpretation" (1973); "Belief and the Basis of Meaning" (1974)',
    stem: 'Why does Donald Davidson argue in "Radical Interpretation" (1973) that an interpreter cannot first determine a speaker’s detailed beliefs individually and *only afterward* construct a Tarskian theory of meaning?',
    options: [
      'Because speakers deliberately lie in every single empirical observation sentence',
      'Because attributing fine-grained beliefs presupposes interpreting linguistic distinctions, while interpreting sentences presupposes knowing what the speaker believes—so the interpreter must use observable *holding-true* attitudes plus Charity to test whole compositional T-theories *holistically*',
      'Because non-linguistic animals never hold any perceptual expectations',
      'Because Tarskian T-sentences work only for formal arithmetic and never natural languages',
    ],
    correctIndex: 1,
    correctExplanation:
      'Davidson highlights the "Vector of Two Unknowns": you cannot read a speaker’s mind to discover they believe snow is white independently of their speech, nor read their speech without knowing what they hold true. Treating the basic observable evidence as *holding a sentence true* (without knowing what it means yet!), Charity solves for *both* belief and Tarskian meaning simultaneously across the whole language.',
    teachingTakeaway:
      'Observation anchor = *holding-true* (not already knowing *what* is believed!); holistic Charity solves for belief and T-sentence meaning together.',
    distractorAnalysis: {
      0: {
        trapName: 'Deception Strawman',
        whyTempting: 'Charity rules out massive falsehood.',
        refutation: 'Even completely sincere speakers pose the exact same two-unknowns circle.',
      },
      2: {
        trapName: 'Animal-Mind Digression',
        whyTempting: 'Davidson controversially argued elsewhere ("Thought and Talk", 1975) that non-linguistic animals lack full propositional beliefs.',
        refutation: 'The 1973 interdependence argument focuses specifically on *breaking the belief-meaning circle in adult speech interpretation*.',
      },
      3: {
        trapName: 'Formal-Language Limit Error',
        whyTempting: 'Tarski originally doubted applying Convention T to natural languages.',
        refutation: 'Davidson’s landmark 1967–73 project *overturned* Tarski’s pessimism by adapting truth theories to empirical natural languages.',
      },
    },
  },
  {
    id: 'rec-q198',
    number: 198,
    tier: 'Expert',
    subfield: 'Analytic Metaphysics, Modality & Post-Analytic Synthesis',
    topic: 'Lewis: Counterfactual Asymmetry & The "Small Miracle"',
    sourceAnchor: 'David K. Lewis, "Counterfactual Dependence and Time’s Arrow" (Noûs, 1979)',
    stem: 'In "Counterfactual Dependence and Time’s Arrow" (1979), how does David Lewis block *backtracking counterfactuals* (e.g., "If Nixon had pressed the button, he would have had different earlier motives/past laws") in his closest-worlds semantics?',
    options: [
      'By claiming laws of physics operate identically backward and forward with zero temporal asymmetry',
      'By denying that Nixon’s button-press would have produced future nuclear explosions',
      'By stipulating a human observer mentally decides which temporal direction feels nicer',
      'By ranking world-similarity so that avoiding massive divergence across millions of present traces of the past outweighs preserving exceptionless past physical laws—making a *small localized miracle* just before Nixon’s press yield the closest A-world',
    ],
    correctIndex: 3,
    correctExplanation:
      'If our world is deterministic, pressing the nuclear button requires *either* a different entire cosmological history (or erasing millions of memories/traces—massive *asymmetry of overdetermination*) *or* a tiny localized law-violation ("small miracle") right before t, keeping the entire pre-t past intact while letting the future unfold lawfully. Lewis’s similarity weights prefer the *small miracle* over massive backward divergence!',
    teachingTakeaway:
      'Small Miracle > Massive Past Divergence: preserving exact past history with one tiny localized law-break keeps counterfactuals forward-looking.',
    distractorAnalysis: {
      0: {
        trapName: 'Symmetry Trap',
        whyTempting: 'Fundamental microphysical laws are time-reversible.',
        refutation: 'Lewis explicitly relies on the *macro-asymmetry of traces/overdetermination* (events leave countless future records, not backward ones) to explain time’s counterfactual arrow.',
      },
      1: {
        trapName: 'Future-Erasure Error',
        whyTempting: 'Confuses past vs. future invariance.',
        refutation: 'The small miracle holds the *past* fixed specifically so the counterfactual tracks Nixon’s *future* causal consequences.',
      },
      2: {
        trapName: 'Subjectivist Similarity Error',
        whyTempting: 'Lewis notes contexts vary.',
        refutation: 'Lewis supplies precise objective lexicographic similarity weights (1: avoid big miracles, 2: maximize exact spacetime match, 3: avoid small miracles, 4: approximate match).',
      },
    },
  },
  {
    id: 'rec-q199',
    number: 199,
    tier: 'Expert',
    subfield: 'Analytic Metaphysics, Modality & Post-Analytic Synthesis',
    topic: 'Davidson: Anomalous Monism & Supervenience Without Laws',
    sourceAnchor: 'Donald Davidson, "Mental Events" (1970) & "Thinking Causes" (1993)',
    stem: 'In "Mental Events" (1970), why does Donald Davidson maintain that the mental *supervenes* on the physical ("no two events alike in all physical respects can differ in some mental respect") without contradicting his *Anomalism* (no strict psychophysical laws)?',
    options: [
      'Because *weak/global supervenience* does not entail the existence of finite, expressible *strict psychophysical bridge laws* connecting holistic rational mental predicates to closed physical vocabulary—blocking nomological reduction despite token physicalism',
      'Because supervenience applies only to biological livers and never brains',
      'Because Davidson defines supervenience as Cartesian dualist interaction',
      'Because strict physical laws actually govern rational interpretation cleanly',
    ],
    correctIndex: 0,
    correctExplanation:
      'Critics wondered: if physical duplicates must be mental duplicates, doesn’t that create a law? Davidson replies (and later Kim sharpened *weak vs. strong supervenience*!): even if every mental state supervenes on physical states, mental concepts are governed by holistic *normative charity* ("changing one belief shifts an entire web"), so there are no finite, projectible strict bridge laws fit for a closed science.',
    teachingTakeaway:
      'Davidson pairs *supervenience* (no mental difference without physical difference) with *anomalism* (no projectible law-like bridge rules).',
    distractorAnalysis: {
      1: {
        trapName: 'Anatomical Nonsense',
        whyTempting: 'Physical bases are bodily.',
        refutation: 'Mental supervenience specifically tracks brain/environmental physical states.',
      },
      2: {
        trapName: 'Dualist Inversion',
        whyTempting: 'Non-reduction sounds dualistic.',
        refutation: 'Supervenience is the textbook anti-dualist *dependence* relation of physicalism.',
      },
      3: {
        trapName: 'Bridge-Law Relapse',
        whyTempting: 'Kim argued strong supervenience *does* yield bridge laws.',
        refutation: 'Davidson himself explicitly denies strict psychophysical laws exist, separating holistic normativity from closed physical nomology.',
      },
    },
  },
  {
    id: 'rec-q200',
    number: 200,
    tier: 'Expert',
    subfield: 'Analytic Metaphysics, Modality & Post-Analytic Synthesis',
    topic: 'Shoemaker: Subset-of-Causal-Powers Reply to Causal Exclusion',
    sourceAnchor: 'Sydney Shoemaker, Physical Realization (2007)',
    stem: 'How does Sydney Shoemaker’s "subset-of-causal-powers" account of realization defend non-reductive physicalism against Jaegwon Kim’s Causal Exclusion Argument?',
    options: [
      'By conceding mental properties are completely causally inert epiphenomena',
      'By arguing a realized mental property M’s causal powers are a *proper subset* of its physical realizer P’s causal powers—so M and P no more compete as two rival causes than a part competes with the whole containing it',
      'By identifying every mental property with a single type of microphysical particle',
      'By rejecting Physical Causal Closure completely in favor of Cartesian miracles',
    ],
    correctIndex: 1,
    correctExplanation:
      'On Shoemaker’s model, just as "being colored" confers a proper subset of the causal powers of "being scarlet" (any physical realizer P of pain possesses all of pain’s causal powers *plus* extra physical details like neuro-weight), M isn’t an extra mysterious force competing with P—so P doesn’t exclude M.',
    teachingTakeaway:
      'Shoemaker’s realization = *proper subset* of causal powers! A subset doesn’t overdetermine or compete with its superset.',
    distractorAnalysis: {
      0: {
        trapName: 'Epiphenomenalist Surrender',
        whyTempting: 'Kim’s exclusion argument forces that dilemma.',
        refutation: 'Shoemaker’s subset view is explicitly built to *vindicate* genuine mental causal efficacy.',
      },
      2: {
        trapName: 'Type-Identity Collapse',
        whyTempting: 'Saves causation via identity.',
        refutation: 'Proper *subset* allows multiple physical realizers (different supersets sharing one core subset), preserving *non-reductive* physicalism!',
      },
      3: {
        trapName: 'Closure Rejection Error',
        whyTempting: 'Some emergentists reject closure.',
        refutation: 'Shoemaker respects Physical Causal Closure completely—mental powers lie *within* the physical realizer’s power-profile.',
      },
    },
  },

  // ==================== SET V: BASIC (Q201-Q209) ====================
  {
    id: 'rec-q201',
    number: 201,
    tier: 'Basic',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    topic: 'Rorty: "Solidarity or Objectivity?"',
    sourceAnchor: 'Richard Rorty, "Solidarity or Objectivity?" (1985), in Objectivity, Relativism, and Truth',
    stem: 'In his essay "Solidarity or Objectivity?" (1985), how does Richard Rorty propose replacing the traditional realist quest for "objectivity" with pragmatist "solidarity"?',
    options: [
      'Instead of trying to step outside our historical community to measure beliefs against an unconceptualized non-human Reality ("objectivity"), inquirers justify claims by expanding agreement and mutual trust among ever wider human communities ("solidarity")',
      'Inquirers should abandon all empirical science and accept whatever local rumors feel comforting',
      'Objectivity requires discovering timeless Cartesian innate ideas',
      'Solidarity means forcing every foreign society to adopt identical religious doctrines by conquest',
    ],
    correctIndex: 0,
    correctExplanation:
      'Rorty contrasts two ways reflective humans give sense to their lives: the *realist* seeks correspondence with an inhuman Reality-in-itself, whereas the *pragmatist* drops "truth as correspondence" and defines objectivity pragmatically as unforced *intersubjective agreement* ("ethnocentric" solidarity striving continually to expand its inclusive conversation).',
    teachingTakeaway:
      'Rorty: replace "mirroring non-human Reality" (Objectivity) with "expanding unforced human agreement" (Solidarity).',
    distractorAnalysis: {
      1: {
        trapName: 'Relativism Caricature',
        whyTempting: 'Rorty notoriously embraces the label "ethnocentrism."',
        refutation: 'Rorty explicitly rejects "any opinion is as good as any other" relativism—insisting pragmatists still adhere fiercely to rigorous scientific standards of justification within our best practices.',
      },
      2: {
        trapName: 'Cartesian Foil',
        whyTempting: 'Describes classical objectivity.',
        refutation: 'Cartesian innate ideas represent the exact foundationalism Rorty dismantles.',
      },
      3: {
        trapName: 'Imperialist Distortion',
        whyTempting: '"Ethnocentrism" sounds chauvinistic.',
        refutation: 'Rorty stresses *liberal* solidarity works through persuasion, curiosity, and expanding sympathy, never violent conquest.',
      },
    },
  },
  {
    id: 'rec-q202',
    number: 202,
    tier: 'Basic',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    topic: 'Wittgenstein: "If a Lion Could Talk..." & Forms of Life',
    sourceAnchor: 'Ludwig Wittgenstein, Philosophical Investigations (1953), Part II, §xi (PPF §327)',
    stem: 'What philosophical point is Wittgenstein making with his celebrated aphorism: "If a lion could talk, we could not understand him"?',
    options: [
      'Lions have vocal cords physically incapable of pronouncing German consonants',
      'Understanding a language presupposes sharing a common *form of life*—overlapping bodily needs, behavioral reactions, instincts, and practices—not merely translating isolated vocal sounds',
      'Animal communication is entirely nonexistent in nature',
      'Foreign human languages are equally impossible for anyone to translate',
    ],
    correctIndex: 1,
    correctExplanation:
      'Earlier in Part I (§241), Wittgenstein writes that agreement in language is not agreement in opinions but in *form of life*. A talking lion inhabiting an utterly alien predatory form of life—different greetings, threats, desires, and gestures—would leave us unable to anchor what its utterances signify in practice.',
    teachingTakeaway:
      'Meaning isn’t detached dictionary coding: shared language requires overlapping embodied practices and *forms of life*.',
    distractorAnalysis: {
      0: {
        trapName: 'Anatomical Literalism',
        whyTempting: 'Lions literally can’t talk.',
        refutation: 'Wittgenstein explicitly grants *ex hypothesi* "If a lion *could* talk..." to isolate the conceptual dependence of understanding on shared *forms of life*.',
      },
      2: {
        trapName: 'Biological Denial',
        whyTempting: 'Separates animal signals from human grammar.',
        refutation: 'Wittgenstein frequently compares human primitive cries (groaning) to continuity with animal expressiveness.',
      },
      3: {
        trapName: 'Extreme Relativism',
        whyTempting: 'Sounds like conceptual schemes.',
        refutation: 'Wittgenstein specifically highlights *"the common behaviour of mankind"* (§206) as the shared system enabling translation *among humans*, contrasting it with non-human lions.',
      },
    },
  },
  {
    id: 'rec-q203',
    number: 203,
    tier: 'Basic',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    topic: 'Williams: Gauguin & Retrospective Moral Luck',
    sourceAnchor: 'Bernard Williams, "Moral Luck" (1976), in Moral Luck (1981)',
    stem: 'Why does Bernard Williams analyze a fictionalized Paul Gauguin leaving his family in Paris to paint in Tahiti in his 1976 essay "Moral Luck"?',
    options: [
      'To prove painters should never marry or raise children',
      'To demonstrate that only cold rationalist calculations justify artistic careers beforehand',
      'To argue that moral responsibility vanishes whenever artists travel overseas',
      'To show that whether Gauguin’s painful ethical gamble looks retrospectively justified depends partly on *intrinsic* artistic success beyond his advance guarantee—challenging the Kantian ideal that moral worth is immune to luck',
    ],
    correctIndex: 3,
    correctExplanation:
      'If Gauguin fails tragically (or suffers an accidental shipboard hand injury—*extrinsic* luck!), he has nothing to stand on; if he produces enduring masterpieces (*intrinsic* artistic success), history still recognizes moral cost yet views his project differently. Williams concludes life’s deepest justifications aren’t purely luck-immune.',
    teachingTakeaway:
      'Williams’s Gauguin shows *retrospective justification*: how an uncertain ethical gamble turns out can depend on luck.',
    distractorAnalysis: {
      0: {
        trapName: 'Vocational Dogmatism',
        whyTempting: 'Focuses on domestic duty.',
        refutation: 'Williams explores the tragic clash between artistic calling and moral claims, not prescribing lifestyle bans.',
      },
      1: {
        trapName: 'Pre-Decision Rationalism',
        whyTempting: 'Kantians require advance guarantee.',
        refutation: 'Williams uses Gauguin precisely because *no* advance calculation can predict whether the paintings will succeed.',
      },
      2: {
        trapName: 'Exemption Confusion',
        whyTempting: 'Artistic genius myth.',
        refutation: 'Williams insists Gauguin *still* remains open to moral reproach from those he abandoned—showing genuine tragedy, not immunity.',
      },
    },
  },
  {
    id: 'rec-q204',
    number: 204,
    tier: 'Basic',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    topic: 'Honneth: Three Forms of Disrespect (Misrecognition)',
    sourceAnchor: 'Axel Honneth, The Struggle for Recognition (1992/1995), Ch. 6',
    stem: 'In Axel Honneth’s *The Struggle for Recognition*, which three corresponding forms of disrespect injure human self-confidence, self-respect, and self-esteem respectively?',
    options: [
      'Physical abuse/violation (destroying basic bodily self-confidence), structural exclusion from equal rights (destroying moral self-respect), and cultural degradation of one’s way of life (destroying social self-esteem)',
      'Taxation, speed limits, and parking citations',
      'High inflation, trade deficits, and currency devaluation exclusively',
      'Purely internal psychological amnesia with no social interaction',
    ],
    correctIndex: 0,
    correctExplanation:
      'Honneth maps each positive sphere of recognition symmetrically onto its injury: (1) bodily violence/torture breaches love/care; (2) disenfranchisement or denial of rights breaches legal respect; (3) stigmatizing groups’ contributions or identities breaches solidarity/esteem—motivating collective social resistance.',
    teachingTakeaway:
      'Honneth’s symmetric harms: Violence → loses self-confidence; Rights exclusion → loses self-respect; Cultural stigma → loses self-esteem.',
    distractorAnalysis: {
      1: {
        trapName: 'Civic Trivialization',
        whyTempting: 'Involves legal regulations.',
        refutation: 'Routine traffic rules do not represent structural denial of moral-legal standing.',
      },
      2: {
        trapName: 'Economistic Reduction',
        whyTempting: 'Fraser critiques pure economics.',
        refutation: 'Honneth derives social struggles from *moral-recognition injuries*, not purely impersonal macroeconomic indicators.',
      },
      3: {
        trapName: 'Solipsistic Drift',
        whyTempting: 'Self-relations sound internal.',
        refutation: 'Honneth insists all three self-relations are *intersubjectively constituted* and injured socially.',
      },
    },
  },
  {
    id: 'rec-q205',
    number: 205,
    tier: 'Basic',
    subfield: 'Genealogy, Deconstruction & Feminist Performativity',
    topic: 'Foucault: The Great Confinement & The Medical Gaze',
    sourceAnchor: 'Michel Foucault, History of Madness (1961) & The Birth of the Clinic (1963)',
    stem: 'In Foucault’s early historical works (*History of Madness* and *The Birth of the Clinic*), what transformation occurred when madness moved from medieval wandering to the seventeenth-century "Great Confinement" and nineteenth-century asylum?',
    options: [
      'Madness ceased to be studied by doctors and became strictly celebrated in royal courts',
      'Physicians discovered every psychiatric syndrome through genetic sequencing in 1656',
      'Renaissance dialogue with unreason was silenced behind institutional walls alongside paupers before 19th-century psychiatry "freed" prisoners from physical chains only to subject them to a moralizing "medical gaze" and internal guilt',
      'Foucault claims modern psychiatric medicine achieved pure, power-free scientific liberation',
    ],
    correctIndex: 2,
    correctExplanation:
      'In *History of Madness* (1961) and *Birth of the Clinic* (1963), Foucault reverses progressive Whig psychiatry: Tuke and Pinel’s "humane" asylum didn’t abolish power—it replaced external iron chains with internalized moral surveillance under the authoritative clinical gaze.',
    teachingTakeaway:
      'Foucault’s early asylum genealogy: "freeing" chains replaced overt physical force with internalized psychiatric surveillance.',
    distractorAnalysis: {
      0: {
        trapName: 'Romantic Inversion',
        whyTempting: 'Foucault notes medieval/Renaissance fools held paradoxical truth-voices (e.g., Shakespeare/Erasmus).',
        refutation: 'After the 17th-century *Great Confinement* (1656 Hôpital Général), unreason was forcefully locked away rather than celebrated at court.',
      },
      1: {
        trapName: 'Anachronistic Genetics',
        whyTempting: '1656 is the landmark year of the Hôpital Général decree.',
        refutation: 'Genetic sequencing is 20th/21st century; 17th-century confinement was moral-economic policing.',
      },
      3: {
        trapName: 'Whig-History Foil',
        whyTempting: 'Standard medical textbooks view Pinel as pure liberation.',
        refutation: 'Foucault explicitly exposes how humanitarian reform masked subtler disciplinary normalization.',
      },
    },
  },
  {
    id: 'rec-q206',
    number: 206,
    tier: 'Basic',
    subfield: 'Radical Translation, Interpretation & Anti-Skepticism',
    topic: 'Wittgenstein On Certainty: Doubting Presupposes Certainty (§115)',
    sourceAnchor: 'Ludwig Wittgenstein, On Certainty (1969), §§115, 204',
    stem: 'What logical defect does Wittgenstein identify in Cartesian universal doubt in On Certainty §115 ("If you tried to doubt everything you would not get as far as doubting anything")?',
    options: [
      'Human beings get physically exhausted if they sit doubting in a chair for hours',
      'Descartes wrote in Latin and French rather than English',
      'Scientific instruments always prove universal doubt empirically false',
      'Because "the game of doubting itself presupposes certainty": raising any intelligible doubt or testing any evidence already takes for granted unquestioned rules, meanings, and hinges',
    ],
    correctIndex: 3,
    correctExplanation:
      'In §§115 and 204, Wittgenstein shows doubt is not an ungrounded default stance; doubting whether a distant tower is a tree presupposes trusting your words, eyes, and stable background world—while "giving grounds, justifying the evidence, comes to an end;—but the end is not certain propositions striking us immediately as true... it is our acting."',
    teachingTakeaway:
      'Doubt isn’t free-floating: the game of doubting itself turns on shared practical hinges.',
    distractorAnalysis: {
      0: {
        trapName: 'Psychological Fatigue Error',
        whyTempting: 'Sounds pragmatic.',
        refutation: 'Wittgenstein makes a strict *conceptual/grammatical* point about what makes doubting intelligible, not mental stamina.',
      },
      1: {
        trapName: 'Biographical Irrelevance',
        whyTempting: 'Mentions Descartes.',
        refutation: 'Language choice has nothing to do with the conceptual logic of doubt.',
      },
      2: {
        trapName: 'Circular Empiricism Trap',
        whyTempting: 'Appeals to lab measurement.',
        refutation: 'Relying on scientific instruments against a Cartesian skeptic begs the question; Wittgenstein undercuts the coherence of universal doubt grammatically.',
      },
    },
  },
  {
    id: 'rec-q207',
    number: 207,
    tier: 'Basic',
    subfield: 'Radical Translation, Interpretation & Anti-Skepticism',
    topic: 'Quine: "Radical Translation Begins at Home"',
    sourceAnchor: 'W.V.O. Quine, "Ontological Relativity" (1968)',
    stem: 'What does Quine mean by asserting in "Ontological Relativity" (1968) that "radical translation begins at home"?',
    options: [
      'Children learn their mother tongue exclusively from printed bilingual dictionaries inside family homes',
      'Indeterminacy of reference is not restricted to exotic foreign jungles ("Gavagai"): even translating our fellow English speaker’s word "rabbit" homophonically into "rabbit" vs. "undetached rabbit part" reflects pragmatic simplicity rather than unique fact',
      'Foreign languages never pose any difficulty for literal translation',
      'Every human household speaks a wholly private, mutually unintelligible language',
    ],
    correctIndex: 1,
    correctExplanation:
      'Because every speaker learns language from overt behavioral stimulus patterns, even within English we could adopt a perverse non-homophonic manual mapping my neighbor’s "rabbit" onto "undetached rabbit part" and adjusting identity predicates—showing ontological relativity hits our own neighborhood too!',
    teachingTakeaway:
      'Homophonic "rabbit → rabbit" translation inside English is just our simplest manual—not immunity from Gavagai inscrutability.',
    distractorAnalysis: {
      0: {
        trapName: 'Lexical Literalism',
        whyTempting: 'Reads "at home" domestically.',
        refutation: 'Quine means *within one’s own native language*, not domestic schooling.',
      },
      2: {
        trapName: 'Determinacy Inversion',
        whyTempting: 'Makes all translation sound trivial.',
        refutation: 'Quine argues indeterminacy runs *even deeper*—pervading home-language reference itself.',
      },
      3: {
        trapName: 'Private Language Confusion',
        whyTempting: 'Sounds like idiosyncratic idiolects.',
        refutation: 'Quine stresses English speakers communicate smoothly *precisely* by agreeing pragmatically on the homophonic manual.',
      },
    },
  },
  {
    id: 'rec-q208',
    number: 208,
    tier: 'Basic',
    subfield: 'Radical Translation, Interpretation & Anti-Skepticism',
    topic: 'Davidson: Holding-True Attitudes as Interpretive Evidence',
    sourceAnchor: 'Donald Davidson, "Radical Interpretation" (1973)',
    stem: 'In Donald Davidson’s radical interpretation, what publicly observable non-semantic attitude gives the interpreter an entry point without assuming prior knowledge of what the speaker’s words mean?',
    options: [
      'Inspecting the speaker’s unconscious Freudian dreams via psychoanalysis',
      'Decoding exact neuronal firing voltages inside the speaker’s auditory cortex',
      'Detecting when a speaker *holds a sentence true* (assents to a sentence in a situation) without yet knowing *which* belief or meaning that sentence expresses',
      'Asking the speaker to hand over an English-to-native dictionary before starting',
    ],
    correctIndex: 2,
    correctExplanation:
      'Since you cannot identify specific beliefs ("Kurt believes it’s raining") without understanding Kurt’s words, nor understand his words without knowing his beliefs, Davidson grounds the empirical data in *holding-true*: an extensional attitude we can observe ("Kurt holds true \'Es regnet\' when rain falls") prior to assigning detailed propositional contents.',
    teachingTakeaway:
      '*Holding-true* (observing sincere assent) breaks into the belief-meaning circle without begging semantic questions.',
    distractorAnalysis: {
      0: {
        trapName: 'Psychoanalytic Drift',
        whyTempting: 'Mentions non-semantic attitudes.',
        refutation: 'Davidson works strictly with public linguistic behavior and environmental truth conditions.',
      },
      1: {
        trapName: 'Neuro-Reductionist Error',
        whyTempting: 'Brain states correlate with beliefs.',
        refutation: 'Radical interpretation works macroscopically from overt speech and shared distal surroundings, not neuroscience.',
      },
      3: {
        trapName: 'Radical-Setup Violation',
        whyTempting: 'Bilingual dictionaries are used in ordinary translation.',
        refutation: '*Radical* interpretation explicitly forbids assuming prior bilingual manuals or shared dictionaries.',
      },
    },
  },
  {
    id: 'rec-q209',
    number: 209,
    tier: 'Basic',
    subfield: 'Analytic Metaphysics, Modality & Post-Analytic Synthesis',
    topic: 'Kripke: Epistemic vs. Metaphysical Possibility for Natural Kinds',
    sourceAnchor: 'Saul Kripke, Naming and Necessity (1980), Lecture III',
    stem: 'When Saul Kripke says gold has atomic number 79 *necessarily* (metaphysically), how does he explain our genuine sense that "gold might have turned out not to have atomic number 79"?',
    options: [
      'That "might have turned out" expresses an *epistemic* possibility: before empirical chemistry, there could have been a yellow shiny metal *appearing* just like gold (an epistemic counterpart) without atomic number 79—yet that metal would not actually be *gold*',
      'That chemical elements randomly swap atomic numbers across real possible worlds',
      'That gold’s atomic number is an analytic dictionary truth discoverable from armchairs',
      'That metaphysical necessity and epistemic apriority mean the exact same thing',
    ],
    correctIndex: 0,
    correctExplanation:
      'Kripke carefully separates *metaphysical necessity* from *epistemic certainty*: for all we knew in 1600, fools’ gold or another element *might have turned out* to play the gold-role in our visual experience; yet once gold rigidly picks out the actual kind with 79 protons, no possible world has *gold* with a different atomic number.',
    teachingTakeaway:
      '"Could turn out otherwise" = epistemic appearance; "Could not be otherwise" = metaphysical necessity of rigid natural-kind essence.',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Essentialist Error',
        whyTempting: 'Takes counterfactual chemistry literally.',
        refutation: 'Kripke explicitly argues an element with different proton count is *fool’s gold* or another substance, never genuine gold.',
      },
      2: {
        trapName: 'A Priori Relapse',
        whyTempting: 'Classical necessity was tied to armchair analyticity.',
        refutation: '"Gold has atomic number 79" is Kripke’s centerpiece of the *necessary a posteriori*.',
      },
      3: {
        trapName: 'Modality-Epistemology Collapse',
        whyTempting: 'The pre-Kripkean consensus equated them.',
        refutation: 'Untangling *metaphysical* from *epistemic* modality is the core thesis of *Naming and Necessity*.',
      },
    },
  },

  // ==================== SET V: INTERMEDIATE (Q210-Q222) ====================
  {
    id: 'rec-q210',
    number: 210,
    tier: 'Intermediate',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    topic: 'Sellars: Epistemic Endorsement in "Jones Knows That P"',
    sourceAnchor: 'Wilfrid Sellars, "Empiricism and the Philosophy of Mind" (1956), §§35–36',
    stem: 'In "Empiricism and the Philosophy of Mind" (§§35–36), what two elements are required for an observational report (like "This is green") to count as genuine knowledge rather than a merely accurate thermometer reading?',
    options: [
      'Subconscious Cartesian intuition and complete exemption from error',
      'Absence of any prior conceptual vocabulary plus solitary private ostension',
      'Purely statistical habit without any sensitivity to environmental lighting conditions',
      'Both causal *reliability* in responding to green things AND the speaker’s *normative conceptual authority* (understanding standard conditions and standing inside the space of reasons)—plus the speaker’s *knowing* their own reliability',
    ],
    correctIndex: 3,
    correctExplanation:
      'Sellars rejects both pure reliabilism and pure internalism: calling an observation knowledge places it in the logical space of reasons AND requires the reporter to appreciate when their own reports are authoritative (knowing about lighting conditions, color concepts, and reliability)—making "observation knowledge" irreducibly self-critical.',
    teachingTakeaway:
      'Sellarsian observation knowledge = Reliable causal tracking + Conceptual mastery + Epistemic authority in the space of reasons.',
    distractorAnalysis: {
      0: {
        trapName: 'Cartesian Givenness',
        whyTempting: 'Sounds like foundationalist reliability.',
        refutation: 'Sellars explicitly rejects infallible Cartesian intuitions throughout *EPM*.',
      },
      1: {
        trapName: 'Anti-Sellarsian Synthesis',
        whyTempting: 'Echoes Wittgensteinian/empiricist vocabulary.',
        refutation: 'Sellars rejects *both* pre-conceptual Givenness and private ostension.',
      },
      2: {
        trapName: 'Thermometer Collapse',
        whyTempting: 'Thermometers track temperature reliably.',
        refutation: 'Sellars introduces the thermometer/parrot foil specifically to show mere causal reliability lacks epistemic standing.',
      },
    },
  },
  {
    id: 'rec-q211',
    number: 211,
    tier: 'Intermediate',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    topic: 'Grice: Calculability & Non-Conventionality of Implicatures',
    sourceAnchor: 'H.P. Grice, "Logic and Conversation" (1975)',
    stem: 'Why does H.P. Grice require every genuine *conversational* implicature to satisfy *calculability* alongside cancellability and non-detachability?',
    options: [
      'Because implicatures must be computed numerically in arithmetic equations',
      'Because a hearer must be able to *work out rationally* how the implied message follows from literal meaning + the Cooperative Principle + maxims + context—distinguishing cooperative inferences from arbitrary code words',
      'Because conventional dictionary idioms like "kick the bucket" must be derivable from pure logic',
      'Because calculability guarantees that speakers never have to rely on context',
    ],
    correctIndex: 1,
    correctExplanation:
      'For Grice, even if an implicature pops into a listener’s mind instantaneously (like "Have you finished?" / "I’m halfway through"), it counts as a *conversational* implicature only if it can be explicitly reconstructed step-by-step via the Cooperative Principle and conversational maxims—unlike conventional meanings learned purely by rote convention.',
    teachingTakeaway:
      'Calculability = there’s a rational *derivation story* from literal meaning + Cooperative Principle + context to the implied meaning.',
    distractorAnalysis: {
      0: {
        trapName: 'Arithmetic Literalism',
        whyTempting: 'Takes "calculability" mathematically.',
        refutation: 'Grice means *rational step-by-step inferability*, not numerical arithmetic.',
      },
      2: {
        trapName: 'Idiom Confusion',
        whyTempting: 'Idioms carry non-literal meaning.',
        refutation: 'Idioms ("kick the bucket") are *conventionalized* lexical meanings, not calculable from literal meanings via Gricean maxims.',
      },
      3: {
        trapName: 'Context-Erasure Error',
        whyTempting: 'Logic feels context-free.',
        refutation: 'Gricean calculation explicitly *inputs* conversational background context and shared assumptions.',
      },
    },
  },
  {
    id: 'rec-q212',
    number: 212,
    tier: 'Intermediate',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    topic: 'Parfit: Present-Aim Theory (P) vs. Self-Interest Theory (S)',
    sourceAnchor: 'Derek Parfit, Reasons and Persons (1984), Part II (Chs. 6–8)',
    stem: 'In Part II of *Reasons and Persons* (1984), why does Derek Parfit attack the classical "Self-Interest Theory of Rationality" (S) from two opposite flanks: Morality (M) and the Present-Aim Theory (P)?',
    options: [
      'Because S sits inconsistently in the middle: demanding total *temporal neutrality* across one’s own future stages (against P’s focus on present aims) while refusing *person neutrality* across different people (against M)—yet Reductionism erodes any deep boundary separating future selves from other people',
      'Because S recommends maximizing global impartial happiness over personal prudence',
      'Because P forbids ever caring about anything beyond five seconds from now',
      'Because Parfit aims to crown egoistic Self-Interest Theory (S) as uniquely rational',
    ],
    correctIndex: 0,
    correctExplanation:
      'Parfit calls S a hybrid: S tells me to weigh my age-70 welfare equally with my age-25 welfare (neutral across *times*), yet ignores my neighbor’s welfare (partial across *persons*). Once Reductionism dissolves a deep indivisible Ego, S cannot coherently demand temporal neutrality while rejecting moral impartiality.',
    teachingTakeaway:
      'Parfit’s pincer on S: Why care equally about my distant future self (unlike P) while ignoring other people (unlike M) once the deep Cartesian Ego dissolves?',
    distractorAnalysis: {
      1: {
        trapName: 'Morality-vs-S Swap',
        whyTempting: 'Both M and S are temporally neutral.',
        refutation: 'Maximizing global happiness is *Morality* (Utilitarianism/C), whereas S maximizes *only* one’s own personal life-welfare.',
      },
      2: {
        trapName: 'Crude Presentism Caricature',
        whyTempting: '"Present-Aim" sounds purely short-sighted.',
        refutation: 'Parfit’s *Critical Present-Aim Theory* (CP) readily endorses moral, artistic, or altruistic present desires aiming decades into the future!',
      },
      3: {
        trapName: 'Position Reversal',
        whyTempting: 'S is the orthodox economic/rational-choice view.',
        refutation: 'Part II of *Reasons and Persons* is a sustained, brilliant *demolition* of S.',
      },
    },
  },
  {
    id: 'rec-q213',
    number: 213,
    tier: 'Intermediate',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    topic: 'Habermas: Structural Transformation & Refeudalization of the Public Sphere',
    sourceAnchor: 'Jürgen Habermas, The Structural Transformation of the Public Sphere (1962/1989)',
    stem: 'What decline does Jürgen Habermas diagnose as the "refeudalization" of the public sphere in his 1962 classic *The Structural Transformation of the Public Sphere*?',
    options: [
      'A literal return to medieval knights holding jousting tournaments in Europe',
      'The complete abolition of all printing presses and newspapers after 1850',
      'Commercial mass media, PR advertising, and state-welfare lobbying turning rational-critical public debate back into passive consumer spectatorship before staged political display—mimicking feudal courtly spectacle',
      'Citizens debating politics too rationally inside independent coffeehouses',
    ],
    correctIndex: 2,
    correctExplanation:
      'Habermas traces how 18th-century coffeehouses, salons, and independent journals forged an open arena where private citizens scrutinized state power through critical argument—before 19th–20th-century corporate consolidation and manipulative PR turned citizens back into passive audiences applauding pre-packaged spectacle.',
    teachingTakeaway:
      'Refeudalization = democracy’s public debate regressing into manufactured PR spectacle before passive consumers.',
    distractorAnalysis: {
      0: {
        trapName: 'Literal Feudalism Error',
        whyTempting: 'Takes "refeudalization" historically literally.',
        refutation: 'It is an analogy to medieval *representative publicity* (displaying status *before* subjects rather than debating *with* citizens).',
      },
      1: {
        trapName: 'Media Erasure Error',
        whyTempting: 'Critiques media commercialization.',
        refutation: 'Habermas analyzes the explosive expansion of commercialized mass media, not its disappearance.',
      },
      3: {
        trapName: 'Golden-Age Swap',
        whyTempting: 'Coffeehouse debate features prominently.',
        refutation: 'Coffeehouse rational-critical debate represents the *rise* (ideal form) of the bourgeois public sphere, prior to refeudalization.',
      },
    },
  },
  {
    id: 'rec-q214',
    number: 214,
    tier: 'Intermediate',
    subfield: 'Genealogy, Deconstruction & Feminist Performativity',
    topic: 'Butler: Gender Melancholia',
    sourceAnchor: 'Judith Butler, Gender Trouble (1990), Ch. 2; The Psychic Life of Power (1997)',
    stem: 'Adapting Sigmund Freud’s theory of mourning and melancholia in *Gender Trouble* (Ch. 2), how does Judith Butler characterize "gender melancholia"?',
    options: [
      'As an innate clinical serotonin imbalance found exclusively in female brains',
      'As the incorporation of an *ungrieved, prohibited same-sex love attachment*: under compulsory heterosexuality, forbidding homosexual grief forces the ego to preserve the lost object by *identifying* with and performing its gender',
      'As grieving consciously over lost childhood theater costumes',
      'As complete freedom from all unconscious psychic norms',
    ],
    correctIndex: 1,
    correctExplanation:
      'Drawing on Freud’s *The Ego and the Id* (where ego-character forms as the "precipitate of abandoned object-cathexes"), Butler argues tabooing homosexual attachment prevents mourning it openly—so the prohibited loss gets internalized inside rigid masculine/feminine bodily performance ("I never loved him, I *am* him").',
    teachingTakeaway:
      'Gender melancholia: unmournable prohibited desire gets preserved internally as rigid gender identification ("I can’t love X → I become X").',
    distractorAnalysis: {
      0: {
        trapName: 'Biomedical Reduction',
        whyTempting: '"Melancholia" sounds like clinical depression.',
        refutation: 'Butler adapts Freud’s *psychoanalytic* account of identity formation, never brain chemistry.',
      },
      2: {
        trapName: 'Theatrical Trivialization',
        whyTempting: 'Repeats the drag/costume trope.',
        refutation: 'Butler invokes Freud specifically to reveal deep *unconscious psychic compulsion* behind normative gender.',
      },
      3: {
        trapName: 'Voluntarist Inversion',
        whyTempting: 'Misreads performativity as unconstrained choice.',
        refutation: 'Melancholia proves gender formation relies on *compelled psychic foreclosure*, not conscious whim.',
      },
    },
  },
  {
    id: 'rec-q215',
    number: 215,
    tier: 'Intermediate',
    subfield: 'Radical Translation, Interpretation & Anti-Skepticism',
    topic: 'Quine: Analytical Hypotheses in Word and Object',
    sourceAnchor: 'W.V.O. Quine, Word and Object (1960), §§15–16',
    stem: 'In Quine’s account of radical translation, why can a field linguist determine stimulus-meanings of whole occasion sentences empirically, yet still face indeterminacy when translating terms like "rabbit" versus "undetached rabbit part"?',
    options: [
      'Because field linguists lack tape recorders to verify native pronunciation',
      'Because pointing is banned by anthropological ethics rules',
      'Because whole occasion sentences cannot even distinguish assent from dissent',
      'Because translating *sub-sentential terms* requires projecting *analytical hypotheses* (parsing native syntax, identity "=", same-as, and quantification)—and distinct packages of hypotheses yield identical whole-sentence stimulus behavior while carving objects incompatibly',
    ],
    correctIndex: 3,
    correctExplanation:
      'Even if the linguist tries asking "Is this the same Gavagai as that?", translating "is the same as" itself depends on an unverified *analytical hypothesis*! One manual pairs "Gavagai = rabbit" with standard identity; another pairs "Gavagai = undetached rabbit part" with "belongs to the same animal as"—yielding exact behavioral equivalence.',
    teachingTakeaway:
      'Stimulus-meaning fixes *whole observation sentences*; *analytical hypotheses* carve internal nouns and identity predicates, creating Gavagai indeterminacy.',
    distractorAnalysis: {
      0: {
        trapName: 'Empirical Recording Error',
        whyTempting: 'Fieldwork uses recordings.',
        refutation: 'Quine assumes *complete idealized access* to every native utterance and disposition.',
      },
      1: {
        trapName: 'Absurd Constraint',
        whyTempting: 'Ostension fails in Gavagai.',
        refutation: 'Ostension fails *conceptually* (pointing at a rabbit simultaneously points at rabbit-parts), not due to ethics rules.',
      },
      2: {
        trapName: 'Stimulus-Level Error',
        whyTempting: 'Confuses whole sentences with sub-sentential terms.',
        refutation: 'Quine explicitly holds *assent/dissent* and *stimulus meaning* for observation sentences *are* empirically determinable!',
      },
    },
  },
  {
    id: 'rec-q216',
    number: 216,
    tier: 'Intermediate',
    subfield: 'Radical Translation, Interpretation & Anti-Skepticism',
    topic: 'Davidson: Coherence vs. Correspondence Aspects of Charity',
    sourceAnchor: 'Donald Davidson, "Three Varieties of Knowledge" (1991); Subjective, Intersubjective, Objective (2001)',
    stem: 'What are the two complementary dimensions inside Donald Davidson’s Principle of Charity during radical interpretation?',
    options: [
      'The *Principle of Coherence* (interpreting the speaker as broadly logically consistent) and the *Principle of Correspondence* (interpreting the speaker as mostly right about shared external events prompting their utterances)',
      'Pure phonetic transcription and strict dictionary etymology',
      'Assuming speakers hold zero false beliefs and never disagree politically',
      'Treating every utterance as poetic metaphor devoid of truth conditions',
    ],
    correctIndex: 0,
    correctExplanation:
      'In later clarifications ("Three Varieties of Knowledge", 1991), Davidson explicitly separates Charity’s two pillars: *Coherence* assumes basic rational consistency among the speaker’s beliefs, while *Correspondence* aligns the speaker’s beliefs with the shared environmental causes the interpreter perceives.',
    teachingTakeaway:
      'Davidsonian Charity has 2 wings: *Coherence* (basic logical consistency) + *Correspondence* (shared perceptual truth about the world).',
    distractorAnalysis: {
      1: {
        trapName: 'Linguistics-Only Narrowing',
        whyTempting: 'Translation uses phonetics.',
        refutation: 'Charity is an epistemic-rational constraint connecting mind, speech, and shared reality.',
      },
      2: {
        trapName: 'Infallibilism Trap',
        whyTempting: 'Maximizing truth sounds like zero error.',
        refutation: 'Charity optimizes *overall* intelligibility; political disputes and local perceptual mistakes flourish cleanly inside shared truth.',
      },
      3: {
        trapName: 'Anti-Truth Inversion',
        whyTempting: 'Davidson also wrote "What Metaphors Mean" (1978)!',
        refutation: 'Ironically, even in "What Metaphors Mean," Davidson insists metaphors rely on literal truth conditions rather than special metaphorical meanings.',
      },
    },
  },
  {
    id: 'rec-q217',
    number: 217,
    tier: 'Intermediate',
    subfield: 'Radical Translation, Interpretation & Anti-Skepticism',
    topic: 'Wittgenstein On Certainty: The Inherited Background (§94)',
    sourceAnchor: 'Ludwig Wittgenstein, On Certainty (1969), §§94–95, 162–167',
    stem: 'In On Certainty §94, how does Wittgenstein describe the origin and epistemic function of our foundational "picture of the world" (*Weltbild*)?',
    options: [
      'As an explicit set of deductive theorems each child independently proves before learning to speak',
      'As a private mental cinema unique to each solitary Cartesian mind',
      'As "the inherited background against which I distinguish between true and false"—imbibed through trust and communal training rather than adopted after verifying it empirically',
      'As a fragile hypothesis discarded every time a single newspaper article changes',
    ],
    correctIndex: 2,
    correctExplanation:
      'Wittgenstein insists children do not learn "books exist" or "this is a chair" by running Cartesian proofs; "the child learns to believe a host of things... light dawns gradually over the whole" (§141). That inherited *Weltbild* functions like the rules of a game rather than a theory tested for truth or falsity.',
    teachingTakeaway:
      'Our *Weltbild* (§94) isn’t proved first—it’s the *inherited background* absorbed via trust ("Light dawns gradually over the whole").',
    distractorAnalysis: {
      0: {
        trapName: 'Hyper-Intellectualist Trap',
        whyTempting: 'Foundationalists treat basic truths as self-evident proofs.',
        refutation: 'Wittgenstein explicitly denies we verify the *Weltbild* because it satisfies no test prior to inquiry itself (§94).',
      },
      1: {
        trapName: 'Solipsistic Misreading',
        whyTempting: 'Uses "my picture of the world."',
        refutation: 'The *Weltbild* is explicitly *inherited communally* through language-learning and cultural trust.',
      },
      3: {
        trapName: 'Empirical-Hypothesis Flattening',
        whyTempting: 'Weltbild looks like factual beliefs.',
        refutation: 'Unlike changeable empirical news items, the inherited background stays fast as the frame of judgment.',
      },
    },
  },
  {
    id: 'rec-q218',
    number: 218,
    tier: 'Intermediate',
    subfield: 'Analytic Metaphysics, Modality & Post-Analytic Synthesis',
    topic: 'Quine: "Plato’s Beard" & Eliminating Singular Terms',
    sourceAnchor: 'W.V.O. Quine, "On What There Is" (1948)',
    stem: 'What philosophical knot does W.V.O. Quine call "Plato’s Beard" in the opening pages of "On What There Is" (1948)—and how does he untangle it?',
    options: [
      'The debate over whether ancient Greek philosophers actually grew beards',
      'The paradox that denying "Pegasus exists" seems to presuppose Pegasus must somehow *be* ("subsist") in order to be denied—untangled by applying Russell’s Theory of Descriptions to convert names into bound predicate expressions ("nothing pegasizes")',
      'The proof that abstract mathematical sets have physical color and weight',
      'The impossibility of ever saying anything false about physical horses',
    ],
    correctIndex: 1,
    correctExplanation:
      'Quine’s fictional opponents McX and Wyman argue that if Pegasus weren’t real in *some* unactualized sense, "Pegasus does not exist" would be about nothing! Quine uses Russell’s paraphrastic elimination of names ("the thing that pegasizes") to show predicates carry zero existential weight unless bound by an existential quantifier ("∃x").',
    teachingTakeaway:
      'Plato’s Beard = "non-being must in some sense be!"; Quine’s razor = convert names to predicates ("pegasizes") so "¬∃x Pegasizes(x)" commits us to zero flying horses.',
    distractorAnalysis: {
      0: {
        trapName: 'Biographical Joke Literalism',
        whyTempting: 'Playful title phrase.',
        refutation: '"Plato’s Beard" is Quine’s humorous name for the Parmenidean/Meinongian puzzle of negative existentials.',
      },
      2: {
        trapName: 'Concrete Platonism',
        whyTempting: 'Quine accepts sets via indispensability.',
        refutation: 'Abstract mathematical sets are non-spatiotemporal, never colored or physical.',
      },
      3: {
        trapName: 'Parmenidean Trap',
        whyTempting: 'Echoes Plato’s *Sophist* puzzle of false statement.',
        refutation: 'Quine cleanly accommodates false and negative statements about horses without Meinongian subsistence.',
      },
    },
  },
  {
    id: 'rec-q219',
    number: 219,
    tier: 'Intermediate',
    subfield: 'Analytic Metaphysics, Modality & Post-Analytic Synthesis',
    topic: 'Lewis: Counterfactual Theory of Causation',
    sourceAnchor: 'David K. Lewis, "Causation" (Journal of Philosophy, 1973)',
    stem: 'In David Lewis’s 1973 paper "Causation," how does he define causal dependence between two distinct actual events *c* and *e*?',
    options: [
      'Event *e* causally depends on *c* iff had *c* not occurred, *e* would not have occurred (`¬O(c) □→ ¬O(e)`), with causation defined as the ancestral (chain) of causal dependence',
      'Event *c* and event *e* must be logically identical parts of the same event',
      'Every time *c* occurs anywhere, *e* must follow by primitive Aristotelian teleology',
      'Event *c* causes *e* solely when a human observer psychologically feels surprise',
    ],
    correctIndex: 0,
    correctExplanation:
      'Replacing Hume’s flawed regularity definition ("constant conjunction"), Lewis uses his counterfactual sphere semantics: if both *c* and *e* occurred, and in the closest worlds where *c* didn’t occur *e* also didn’t occur, *e* depends causally on *c*—and chaining step-by-step dependence handles indirect/early-preemption chains cleanly.',
    teachingTakeaway:
      'Lewisian causation: counterfactual dependence ("if *c* hadn’t happened, *e* wouldn’t have") + transitive ancestral chaining.',
    distractorAnalysis: {
      1: {
        trapName: 'Distinctness Violation',
        whyTempting: 'Uses logical entailment.',
        refutation: 'Lewis explicitly stresses *c* and *e* must be *wholly distinct events* (e.g., saying "Hello" and saying "Hello loudly" aren’t causally related!).',
      },
      2: {
        trapName: 'Aristotelian Inversion',
        whyTempting: 'Uses "cause."',
        refutation: 'Lewis is a strict Humean rejecting primitive teleology and primitive causal powers.',
      },
      3: {
        trapName: 'Humean-Psychology Caricature',
        whyTempting: 'Hume discussed mental habit/expectation.',
        refutation: 'Lewis gives an objective world-similarity counterfactual account independent of observer psychology.',
      },
    },
  },
  {
    id: 'rec-q220',
    number: 220,
    tier: 'Intermediate',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    topic: 'Sellars: Sense Impressions vs. Inner Thoughts in EPM',
    sourceAnchor: 'Wilfrid Sellars, "Empiricism and the Philosophy of Mind" (1956), §§45–63',
    stem: 'In Wilfrid Sellars’s Myth of Jones (*EPM* §§45–63), why does Jones postulate *two* distinct kinds of inner episodes—*thoughts* (modeled on overt speech) and *sense impressions* (modeled on colored physical objects)?',
    options: [
      'Because sense impressions are already linguistic judgments about physics',
      'Because Sellars rejects the existence of bodily eyes and optic nerves',
      'Because thoughts are strictly unconscious, while sense impressions justify beliefs independently',
      'Because *thoughts* carry semantic intentionality/aboutness inside the space of reasons, whereas non-conceptual *sense impressions* are introduced separately to explain why "looks red" perceptions occur identically in veridical seeing and hallucination without invoking a pre-conceptual Given',
    ],
    correctIndex: 3,
    correctExplanation:
      'Sellars refuses to confuse intentional thoughts with raw sensations (the fatal error of classical British empiricism!). Thoughts are modeled on speech acts (bearing meaning/truth), while sense impressions are non-conceptual physical-analog inner replicas mediating visual perception causally without acting as foundational epistemic justifications.',
    teachingTakeaway:
      'Thoughts (modeled on speech → intentional/normative) ≠ Sense Impressions (modeled on colored objects → non-conceptual causal mediators).',
    distractorAnalysis: {
      0: {
        trapName: 'Conflation of the Two Posits',
        whyTempting: 'Both are posited in the Myth of Jones.',
        refutation: 'Sellars separates *thoughts* (linguistic-modeled) from *sense impressions* (object-modeled) specifically so sensations stay non-epistemic.',
      },
      1: {
        trapName: 'Anti-Physiology Error',
        whyTempting: 'Theoretical posits sound abstract.',
        refutation: 'Sellars anticipates neurophysiology ultimately identifying/locating these posits inside the scientific image.',
      },
      2: {
        trapName: 'Givenness Relapse',
        whyTempting: 'Makes impressions justify beliefs.',
        refutation: 'Allowing sense impressions to justify beliefs directly would resurrect the exact Myth of the Given Sellars refutes.',
      },
    },
  },
  {
    id: 'rec-q221',
    number: 221,
    tier: 'Intermediate',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    topic: 'Austin: Five Classes of Illocutionary Force',
    sourceAnchor: 'J.L. Austin, How to Do Things with Words (1962), Lecture XII',
    stem: 'In Lecture XII of *How to Do Things with Words*, how does J.L. Austin classify speech acts like *promising/betting*, *apologizing/congratulating*, and *acquitting/diagnosing*?',
    options: [
      'As strictly logical tautologies lacking speaker force',
      'As three meaningless varieties of perlocutionary noise',
      'Respectively as *Commissives* (committing the speaker to action), *Behabitives* (expressing social attitudes/reactions), and *Verdictives* (delivering an official or evaluative judgment)',
      'As non-conventional private sensory reports',
    ],
    correctIndex: 2,
    correctExplanation:
      'Austin’s five illocutionary genera in Lecture XII are: *Verdictives* (finding/assessing: acquit, grade), *Exercitives* (exercising power/authority: appoint, veto, warn), *Commissives* (undertaking commitment: promise, bet), *Behabitives* (social conduct attitudes: apologize, thank, curse), and *Expositives* (clarifying discourse structure: affirm, concede, illustrate).',
    teachingTakeaway:
      'Austin’s 5 illocutionary classes: Verdictives (judge), Exercitives (command/authorize), Commissives (commit), Behabitives (react socially), Expositives (organize argument).',
    distractorAnalysis: {
      0: {
        trapName: 'Positivist Reduction',
        whyTempting: 'Logical positivists dismissed non-descriptive sentences.',
        refutation: 'Austin’s entire book establishes systematic institutional taxonomy for performative/illocutionary forces.',
      },
      1: {
        trapName: 'Force-Effect Swap',
        whyTempting: 'Confuses illocution and perlocution.',
        refutation: 'Promising, apologizing, and acquitting are quintessential *illocutionary* acts, later systematized by John Searle.',
      },
      3: {
        trapName: 'Private Report Error',
        whyTempting: 'Apologizing expresses feeling.',
        refutation: 'Austin insists even Behabitives are *conventional public acts* (saying "I apologize" does the act even if felt only semi-sincerely!).',
      },
    },
  },
  {
    id: 'rec-q222',
    number: 222,
    tier: 'Intermediate',
    subfield: 'Genealogy, Deconstruction & Feminist Performativity',
    topic: 'Foucault: Scientia Sexualis vs. Ars Erotica',
    sourceAnchor: 'Michel Foucault, The History of Sexuality, Vol. 1 (1976), Part 3',
    stem: 'In *The History of Sexuality, Vol. 1* (Part 3), how does Michel Foucault distinguish modern Western *scientia sexualis* from traditional *ars erotica*?',
    options: [
      '*Ars erotica* relies exclusively on police prisons while *scientia sexualis* abolishes medical clinics',
      'Unlike *ars erotica* (where pleasure is cultivated directly as an initiated art), modern Western *scientia sexualis* treats sex as a hidden causal key to one’s deepest identity—requiring endless confession extracted and interpreted by priests, psychiatrists, and sexologists',
      'Western civilization invented *ars erotica* in 1890 while rejecting medical classification',
      'Foucault claims Victorian society simply banned all speech about sex completely',
    ],
    correctIndex: 1,
    correctExplanation:
      'Foucault contrasts societies framing eroticism through initiation into intensified bodily pleasure (*ars erotica*) with the West’s unique *scientia sexualis*: grafting Christian pastoral confession onto nineteenth-century clinical pathology so truth about who we are must be deciphered via sexual confession to an expert.',
    teachingTakeaway:
      'West’s *scientia sexualis* turns confession + medical diagnostics into truth-extraction about hidden inner identity.',
    distractorAnalysis: {
      0: {
        trapName: 'Reversal Trap',
        whyTempting: 'Swaps the two historical poles.',
        refutation: 'Medical clinics and psychiatric diagnostics belong to *scientia sexualis*, not *ars erotica*.',
      },
      2: {
        trapName: 'Chronology Swap',
        whyTempting: '19th-century sexology expanded rapidly.',
        refutation: '1890 belongs to *scientia sexualis* (Krafft-Ebing, Freud), not *ars erotica*.',
      },
      3: {
        trapName: 'Repressive-Hypothesis Relapse',
        whyTempting: 'Classic cliché about Victorian prudery.',
        refutation: 'Foucault famously refutes the repressive hypothesis specifically by showing *scientia sexualis* incited massive speech about sex.',
      },
    },
  },

  // ==================== SET V: ADVANCED (Q223-Q236) ====================
  {
    id: 'rec-q223',
    number: 223,
    tier: 'Advanced',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    topic: 'Brandom: Expressive Role of Logical Vocabulary',
    sourceAnchor: 'Robert B. Brandom, Making It Explicit (1994), Ch. 2; Articulating Reasons (2000), Ch. 1',
    stem: 'In Robert Brandom’s "expressive" philosophy of logic, what is the primary job of formal logical connectives like the conditional ("If P, then Q") and negation?',
    options: [
      'To make *explicit* in assertible, criticizable propositional form the material inferential commitments and incompatibilities that were already *implicit* in ordinary non-logical discursive practices',
      'To prove that empirical non-logical concepts have zero meaning until formalized in first-order logic',
      'To uncover mind-independent mathematical Platonic forms disconnected from conversation',
      'To replace all material reasoning about physics and colors with pure empty tautologies',
    ],
    correctIndex: 0,
    correctExplanation:
      'Brandom calls his view *expressive rationality*: before inventing the word "if...then," speakers already treat "copper → conducts electricity" as a good inference and "square → not circular" as incompatible. Introducing the conditional lets them *assert* the inference rule itself ("If it’s copper, it conducts electricity") and challenge it in the game of giving and asking for reasons.',
    teachingTakeaway:
      'Logic isn’t the hidden engine of thought—it’s the *expressive tool* letting us put implicit material inferences on the table for critique!',
    distractorAnalysis: {
      1: {
        trapName: 'Formalist Priority Inversion',
        whyTempting: 'Traditional logic treats logical axioms as prior to content.',
        refutation: 'Brandom reverses formalist priority: implicit material practices precede and make logical vocabulary intelligible.',
      },
      2: {
        trapName: 'Platonist Realism',
        whyTempting: 'Logic feels eternal and abstract.',
        refutation: 'Brandom explains logical operators pragmatically through *expressive social-discursive roles*.',
      },
      3: {
        trapName: 'Positivist Reduction',
        whyTempting: 'Early positivists treated logic as empty tautologies.',
        refutation: 'Brandom shows logic *articulates substantive material content* rather than standing empty apart from it.',
      },
    },
  },
  {
    id: 'rec-q224',
    number: 224,
    tier: 'Advanced',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    topic: 'Putnam: Indexicality of Natural-Kind Terms',
    sourceAnchor: 'Hilary Putnam, "The Meaning of \'Meaning\'" (1975), §"Indexicality and Rigidity"',
    stem: 'What does Hilary Putnam mean in "The Meaning of \'Meaning\'" (1975) by arguing that natural-kind words like "water" possess an *indexical* component ("whatever liquid bears the same_L relation to *this* stuff around here")?',
    options: [
      'That "water" changes its chemical referent daily whenever a speaker walks from room to room',
      'That "water" is a non-rigid description meaning "wet colorless liquid in any world"',
      'That Twin Earth inhabitants who refer to XYZ by "water" actually mean H₂O without realizing it',
      'That like "I" or "here," fixing the reference of "water" anchors onto the actual samples *in the speaker’s local world* ("this stuff = H₂O"), making "water" rigid across counterfactual worlds once fixed',
    ],
    correctIndex: 3,
    correctExplanation:
      'Putnam links indexicality directly to Kripkean rigidity: "water" isn’t a world-by-world description ("whatever plays the watery role in world W"), because if we stipulate Twin Earth as a *counterfactual world* rather than a distant planet, XYZ is still NOT water—water rigidly means whatever shares the same chemical nature (*same_L*) as *actual earthly water here*.',
    teachingTakeaway:
      'Indexical anchor ("same liquid as *this* actual sample") + Rigidity across worlds = XYZ on counterfactual Twin Earth isn’t water!',
    distractorAnalysis: {
      0: {
        trapName: 'Pure-Indexical Confusion',
        whyTempting: '"Here" and "now" shift every step/second.',
        refutation: 'Unlike "here," once "water" latches onto *actual earthly H₂O*, it designates H₂O rigidly across times and counterfactual worlds.',
      },
      1: {
        trapName: 'Descriptivist Foil',
        whyTempting: 'Captures how 2D-intensionalists treat "watery stuff."',
        refutation: 'Putnam explicitly *endorses* Kripkean rigidity against non-rigid watery descriptions.',
      },
      2: {
        trapName: 'Extension Inversion',
        whyTempting: 'Earth and Twin Earth twins have identical brain states.',
        refutation: 'Putnam’s entire Twin Earth conclusion is that Twin Earthians’ word "water" has extension **XYZ**, *different* from Earth’s H₂O!',
      },
    },
  },
  {
    id: 'rec-q225',
    number: 225,
    tier: 'Advanced',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    topic: 'Watson: Responsibility & Historical Formative Luck (Robert Harris)',
    sourceAnchor: 'Gary Watson, "Responsibility and the Limits of Evil" (1987)',
    stem: 'Why does Gary Watson examine the real-life brutal double-murderer Robert Alton Harris—juxtaposing Harris’s monstrous adult cruelty with his horrific childhood abuse—in "Responsibility and the Limits of Evil" (1987)?',
    options: [
      'To prove criminals raised in severe abuse are completely indistinguishable from malfunctioning inanimate rocks',
      'To endorse hard determinism by abolishing criminal law entirely',
      'To expose an unresolved tension inside Strawson’s participant framework: learning Harris’s appalling formative history weakens retributive outrage without turning him into a non-agent—showing *historical* origins matter to blame even when present agency meets compatibilist criteria',
      'To argue that reactive attitudes depend solely on ahistorical current-moment desires',
    ],
    correctIndex: 2,
    correctExplanation:
      'Watson reads newspaper profiles of Harris first (eliciting fierce indignation at his callous killings), then reads his childhood trauma of beatings and abandonment—feeling intense ambivalence! Even if Harris wasn’t coerced *at the moment of murder* (satisfying ahistorical compatibilism), *how he became* who he is challenges Strawson’s dismissal of historical luck.',
    teachingTakeaway:
      'Robert Harris shows *history* deeply modulates reactive blame—troubling ahistorical compatibilism even without total exemption.',
    distractorAnalysis: {
      0: {
        trapName: 'Total Exemption Overstatement',
        whyTempting: 'Abuse evokes deep pity.',
        refutation: 'Watson emphasizes we still feel moral horror and *cannot* cleanly reduce Harris to an exempt machine—that’s the painful moral tension!',
      },
      1: {
        trapName: 'Legal Abolitionism Error',
        whyTempting: 'Critiques retributive anger.',
        refutation: 'Watson analyzes reactive attitudes philosophically rather than advocating abolishing protective law.',
      },
      3: {
        trapName: 'Ahistorical Compatibilist Foil',
        whyTempting: 'Early Frankfurt (1971) was purely ahistorical ("time-slice").',
        refutation: 'Watson uses Harris precisely to demonstrate that *history* cannot be ignored in moral responsibility.',
      },
    },
  },
  {
    id: 'rec-q226',
    number: 226,
    tier: 'Advanced',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    topic: 'Fischer & Ravizza: Historical "Taking Responsibility"',
    sourceAnchor: 'John Martin Fischer & Mark Ravizza, Responsibility and Control (1998), Ch. 8',
    stem: 'How do John Martin Fischer and Mark Ravizza refine their guidance-control theory in Ch. 8 of *Responsibility and Control* to block brain-manipulation counterexamples?',
    options: [
      'By dropping reasons-responsiveness completely in favor of libertarian alternative possibilities',
      'By adding a *historical ownership condition* ("taking responsibility"): the agent must come to view their moderately reasons-responsive mechanism as their *own* through normal reflective development—seeing themselves as fair targets of reactive attitudes—rather than having it implanted covertly by scientists',
      'By claiming any agent whose brain fires coherently under hypnosis is fully blameworthy',
      'By asserting that moral education destroys personal ownership of one’s agency',
    ],
    correctIndex: 1,
    correctExplanation:
      'Recognizing that an implanted chip could make an agent temporarily "moderately reasons-responsive" overnight, Fischer & Ravizza require two prongs for guidance control: (1) moderate reasons-responsiveness PLUS (2) *ownership*—historically taking responsibility for that deliberative mechanism as one’s own.',
    teachingTakeaway:
      'Guidance Control = (1) Moderate reasons-responsiveness + (2) Historical *ownership* (taking responsibility, blocking covert neural implants).',
    distractorAnalysis: {
      0: {
        trapName: 'Libertarian Capitulation',
        whyTempting: 'Manipulation drives many to libertarianism.',
        refutation: 'Fischer & Ravizza stay firmly *semicompatibilist*, modifying *history* rather than demanding indeterministic alternatives.',
      },
      2: {
        trapName: 'Bullet-Biting Error',
        whyTempting: 'Ahistorical compatibilists sometimes bite the bullet on implants.',
        refutation: 'Fischer & Ravizza specifically add the historical condition *to avoid* calling covertly programmed agents responsible.',
      },
      3: {
        trapName: 'Education Inversion',
        whyTempting: 'Childhood training looks causal.',
        refutation: 'Normal moral upbringing is precisely *how* humans gradually come to view themselves as responsive agents and take responsibility.',
      },
    },
  },
  {
    id: 'rec-q227',
    number: 227,
    tier: 'Advanced',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    topic: 'Scanlon: "Desires Do Not Give Reasons"',
    sourceAnchor: 'T.M. Scanlon, What We Owe to Each Other (1998), Ch. 1 ("Reasons")',
    stem: 'Why does T.M. Scanlon argue in Ch. 1 of *What We Owe to Each Other* that ordinary desires (e.g., wanting a cold drink or wanting to turn on a radio) do *not* themselves provide basic reasons for action?',
    options: [
      'Because desires are usually *directed-attention* states whose motivating force reflects underlying features seen *as* reasons (like thirst relief or good music)—so what justifies acting is the perceived objective reason, not the brute fact that you feel a desire',
      'Because human beings never experience desires or urges in daily life',
      'Because desires are always morally evil temptations contrary to Kantian duty',
      'Because only non-conscious genetic instincts count as practical reasons',
    ],
    correctIndex: 0,
    correctExplanation:
      'Defending external cognitivist realism about reasons against Humean instrumentalism, Scanlon analyzes "directed-attention desires": having a desire isn’t a brute push giving you a reason—rather, to desire X *is* to have your attention drawn toward features that seem to count in favor of X (and if someone randomly urged you to turn on every radio with zero enjoyment, that brute "urge" gives zero real reason!).',
    teachingTakeaway:
      'Scanlon flips Hume: desires don’t *create* reasons; desiring X usually means noticing worldly *reasons* in favor of X!',
    distractorAnalysis: {
      1: {
        trapName: 'Psychological Absurdity',
        whyTempting: '"Desires don’t give reasons" sounds extreme.',
        refutation: 'Scanlon affirms rich motivational urges exist—disputing only their *normative* status as independent reason-givers.',
      },
      2: {
        trapName: 'Puritanical Kantianism',
        whyTempting: 'Kant contrasted duty and inclination.',
        refutation: 'Scanlon happily affirms enjoyment, friendship, and curiosity as splendid real reasons—just not created *by* raw wanting.',
      },
      3: {
        trapName: 'Biological Reduction',
        whyTempting: 'Replaces mental urges with biology.',
        refutation: 'Scanlon champions irreducible *normative judgments* about objective value-features.',
      },
    },
  },
  {
    id: 'rec-q228',
    number: 228,
    tier: 'Advanced',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    topic: 'Honneth: Reification & Recognition Preceding Cognition',
    sourceAnchor: 'Axel Honneth, Reification: A New Look at an Old Idea (2005/2008)',
    stem: 'How does Axel Honneth reinterpret Georg Lukács’s Marxist concept of *reification* in his 2005 Tanner Lectures (*Reification*)?',
    options: [
      'As an inescapable biological defect caused by human brain evolution',
      'As strictly a logical fallacy committed inside first-order modal semantics',
      'As a harmless cognitive style necessary for all healthy interpersonal love',
      'As a "forgetfulness of antecedent recognition": detached, purely observational objectification of persons, nature, or oneself arises when we repress our primordial affective, empathetic engagement (*recognition*) that developmentally precedes detached cognition',
    ],
    correctIndex: 3,
    correctExplanation:
      'Synthesizing Lukács, Heidegger’s *care*, Dewey’s qualitative involvement, and infant-attachment psychology (Tomasello, Hobson), Honneth argues children grasp world and others first via *affective recognition*; *reification* happens when market commodification or instrumental ideologies train us to treat fellow humans (and even our own emotions) as bare dead things.',
    teachingTakeaway:
      'Recognition precedes cognition! Reification = forgetting our primal empathetic engagement and treating people/nature as mere detached objects.',
    distractorAnalysis: {
      0: {
        trapName: 'Naturalizing Reification',
        whyTempting: 'Honneth cites developmental infant psychology.',
        refutation: 'Infant psychology shows *affective recognition* is natural and primary—while *reification* is a socially induced pathological forgetting.',
      },
      1: {
        trapName: 'Logical-Fallacy Swap',
        whyTempting: '"Reification" means fallacy of misplaced concreteness in logic.',
        refutation: 'Critical Theory uses *Verdinglichung* (reification) for social-existential objectification of persons and relations.',
      },
      2: {
        trapName: 'Normative Inversion',
        whyTempting: 'Detached observation has legitimate scientific uses.',
        refutation: 'Honneth carefully distinguishes legitimate *secondary* scientific detachment (which remembers human context) from pathological *reification* that erases recognition entirely.',
      },
    },
  },
  {
    id: 'rec-q229',
    number: 229,
    tier: 'Advanced',
    subfield: 'Genealogy, Deconstruction & Feminist Performativity',
    topic: 'Butler: Giving an Account of Oneself & Self-Opacity',
    sourceAnchor: 'Judith Butler, Giving an Account of Oneself (2005)',
    stem: 'In *Giving an Account of Oneself* (2005), how does Judith Butler argue that our inability to possess complete, transparent self-knowledge grounds *ethical responsibility* rather than destroying it?',
    options: [
      'Because self-opacity proves no human can ever act morally or apologize',
      'Because only wholly sovereign, self-authored Cartesian subjects can show genuine mercy',
      'Because recognizing that every "I" is formed prior to conscious choice by social norms and address by others teaches *humility*—acknowledging our shared vulnerability and limiting self-righteous punitive judgment',
      'Because Butler rejects interpersonal dialogue in favor of total monastic silence',
    ],
    correctIndex: 2,
    correctExplanation:
      'Engaging Adorno, Foucault, Laplanche, and Levinas, Butler counters critics claiming post-structuralist decentering ruins ethics: realizing I am partially *opaque to myself* (shaped by norms and childhood ties I never authored) prevents violent moral perfectionism and fosters generous forbearance toward others’ fragile self-accounts.',
    teachingTakeaway:
      'Primary self-opacity ≠ moral nihilism; knowing none of us is wholly self-authored grounds ethical humility and non-violence.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Ethics Caricature',
        whyTempting: 'Opacity seems to block accountability.',
        refutation: 'Butler explicitly answers critics by deriving *affirmative ethical responsibility* directly from relational self-opacity.',
      },
      1: {
        trapName: 'Cartesian Sovereignty Foil',
        whyTempting: 'Classical ethics prizes self-mastery.',
        refutation: 'Butler argues sovereign self-transparency breeds cruel, unforgiving ethical violence.',
      },
      3: {
        trapName: 'Monastic Nonsense',
        whyTempting: 'Questions spoken accounts.',
        refutation: 'The entire book centers on *dialogical address* ("Who are you?") between embodied speakers.',
      },
    },
  },
  {
    id: 'rec-q230',
    number: 230,
    tier: 'Advanced',
    subfield: 'Genealogy, Deconstruction & Feminist Performativity',
    topic: 'Haslanger: Social-Kind Realism vs. Debunking Illusionism',
    sourceAnchor: 'Sally Haslanger, Resisting Reality (2012), Introduction & Chs. 3–7',
    stem: 'Why does Sally Haslanger argue that calling race or gender "socially constructed" does *not* make them fictional or unreal (*anti-realism / debunking*)?',
    options: [
      'Because social construction means individuals can wish away racial hierarchies overnight by changing personal attitudes',
      'Because social structures are mind-dependent in their origin/maintenance yet *constitute objective, causally efficacious social kinds* with real material consequences for wealth, safety, and recognition',
      'Because genetic DNA tests independently confirm traditional racial hierarchies',
      'Because social categories exist completely independently of all human practices or institutions',
    ],
    correctIndex: 1,
    correctExplanation:
      'Haslanger fights the false inference "socially constructed → mere illusion." Just as money, borders, and universities depend on collective human practices yet constrain reality objectively, social gender and racialized positions are real causal structures requiring material institutional change rather than mere conceptual denial.',
    teachingTakeaway:
      'Social construction ≠ fictional illusion: mind-dependent social structures create real objective kinds with material force.',
    distractorAnalysis: {
      0: {
        trapName: 'Voluntarist Idealism',
        whyTempting: 'Mind-dependence sounds subjective.',
        refutation: 'Haslanger stresses social matrices persist stubbornly despite individual good intentions.',
      },
      2: {
        trapName: 'Bio-Essentialist Trap',
        whyTempting: 'Defends reality of race/sex.',
        refutation: 'Haslanger defends *social-structural* realism while firmly rejecting biological racial essentialism.',
      },
      3: {
        trapName: 'Natural-Kind Conflation',
        whyTempting: 'Physical kinds exist mind-independently.',
        refutation: 'Haslanger distinguishes *mind-independent* physical reality from *mind-dependent yet real* social structures.',
      },
    },
  },
  {
    id: 'rec-q231',
    number: 231,
    tier: 'Advanced',
    subfield: 'Radical Translation, Interpretation & Anti-Skepticism',
    topic: 'Quine: Stimulus Synonymy vs. Analytic Synonymy',
    sourceAnchor: 'W.V.O. Quine, Word and Object (1960), §§11–12',
    stem: 'Why does W.V.O. Quine conclude in *Word and Object* (§§11–12) that even *intrasubjective stimulus synonymy* cannot rescue the Carnapian analytic-synthetic distinction?',
    options: [
      'Because matching identical assent/dissent patterns across all non-verbal stimulations still fails to distinguish linguistic meaning-equivalents ("Bachelor" / "Unmarried man") from widely shared empirical collateral beliefs ("Creature with a heart" / "Creature with a kidney" or "There have been black dogs")',
      'Because native speakers never hold any collateral empirical beliefs about rabbits or dogs',
      'Because stimulus synonymy proves every English noun refers to Platonic propositions',
      'Because bilingual dictionaries completely eliminate collateral empirical information',
    ],
    correctIndex: 0,
    correctExplanation:
      'Quine grants we can test whether two occasion sentences elicit identical stimulus meaning for a speaker (*stimulus synonymy*), yet notes *collateral information* infects stimulus equivalence: if everyone knows all local bachelor-birds live near oaks, or all rabbits have rabbit-flies, stimulus tests conflate linguistic definition with universally known natural facts.',
    teachingTakeaway:
      'Collateral empirical knowledge contaminates stimulus synonymy—blocking any clean behavioral boundary for Carnapian analyticity.',
    distractorAnalysis: {
      1: {
        trapName: 'Blank-Slate Illusion',
        whyTempting: 'Tries to isolate pure language from world-knowledge.',
        refutation: 'Quine insists collateral world-beliefs cannot be peeled cleanly off linguistic usage.',
      },
      2: {
        trapName: 'Platonist Inversion',
        whyTempting: 'Synonymy traditionally invokes shared propositions.',
        refutation: 'Quine uses *stimulus* synonymy as a behavioral replacement rejecting Platonic propositions.',
      },
      3: {
        trapName: 'Dictionary Circularity',
        whyTempting: 'Dictionaries separate meaning from encyclopedia facts.',
        refutation: 'Quine already proved in "Two Dogmas" §2 that dictionaries merely record prior synonymy rather than explaining it.',
      },
    },
  },
  {
    id: 'rec-q232',
    number: 232,
    tier: 'Advanced',
    subfield: 'Radical Translation, Interpretation & Anti-Skepticism',
    topic: 'Putnam: Internal Realism & Idealized Rational Acceptability',
    sourceAnchor: 'Hilary Putnam, Reason, Truth and History (1981), Ch. 3 ("Two Philosophical Perspectives")',
    stem: 'After rejecting Metaphysical Realism’s "God’s Eye Point of View" in *Reason, Truth and History* (1981), what positive position does Hilary Putnam defend under the name *Internal Realism*?',
    options: [
      'Extreme subjective relativism where truth means whatever any individual wishes right now',
      'Cartesian substance dualism grounding certainty in clear and distinct innate ideas',
      'Classical verificationist positivism equating truth solely with present sensory impressions',
      'The view that "what objects does the world consist of?" makes sense *only within a theory or conceptual description*, and truth is *idealized rational acceptability*—not correspondence to an unconceptualized noumenal world, yet distinct from arbitrary current consensus',
    ],
    correctIndex: 3,
    correctExplanation:
      'Putnam’s internal realism treads a middle path: objects don’t exist "in themselves" independent of conceptual schemes (remember the Model-Theoretic Argument!), yet truth is not today’s biased opinion either—it is *idealized* epistemic coherence under optimal evidential conditions (though Putnam himself later moved toward *natural/direct realism* in the 1990s!).',
    teachingTakeaway:
      'Putnam’s 1981 Internal Realism: objects make sense only *inside* a conceptual scheme; truth = *idealized rational acceptability*, not correspondence or whim.',
    distractorAnalysis: {
      0: {
        trapName: 'Relativism Caricature',
        whyTempting: 'Internalism abandons God’s-Eye correspondence.',
        refutation: 'Putnam explicitly devotes Ch. 5 to refuting cultural relativism, stressing *idealized* rational acceptability rather than mere local belief.',
      },
      1: {
        trapName: 'Cartesian Regression',
        whyTempting: 'Focuses on epistemic acceptability.',
        refutation: 'Putnam is a thoroughly anti-Cartesian pragmatist-externalist.',
      },
      2: {
        trapName: 'Positivist Conflation',
        whyTempting: 'Peirce/Dewey/verificationism sound close.',
        refutation: 'Internal realism allows *idealized* justification far transcending current sense-data verification.',
      },
    },
  },
  {
    id: 'rec-q233',
    number: 233,
    tier: 'Advanced',
    subfield: 'Radical Translation, Interpretation & Anti-Skepticism',
    topic: 'Wittgenstein On Certainty: Action at the Bottom (§§110, 204)',
    sourceAnchor: 'Ludwig Wittgenstein, On Certainty (1969), §§110, 204, 402',
    stem: 'How does Wittgenstein resolve the infinite regress of epistemic justification ("What justifies my ground for believing X?") in On Certainty §§110 and 204?',
    options: [
      'By discovering a self-evident Cartesian intuition that proves itself logically',
      'By locating the bedrock in ungrounded *acting* ("Giving grounds... comes to an end;—but the end is not certain propositions striking us immediately as true, i.e., it is not a kind of *seeing* on our part; it is our *acting*, which lies at the bottom of the language-game")',
      'By conceding to the skeptic that no ordinary empirical action can ever be trusted',
      'By constructing an infinitely tall chain of syllogistic deductions',
    ],
    correctIndex: 1,
    correctExplanation:
      'Echoing Goethe’s "In the beginning was the deed" (§402), Wittgenstein rejects foundationalist *intuition* ("not an ungrounded presupposition: it is an ungrounded way of acting" §110): checking doors, grasping tools, and trusting memory show certainty enacted practically before theoretical justification even starts.',
    teachingTakeaway:
      'Regress ends not in mystical "seeing" (Cartesian intuition), but in shared ungrounded *acting* inside a form of life.',
    distractorAnalysis: {
      0: {
        trapName: 'Cartesian Intuition Foil',
        whyTempting: 'Foundationalism stops regress via self-evidence.',
        refutation: '§204 explicitly repudiates "certain propositions striking us immediately as true" (a kind of *seeing*).',
      },
      2: {
        trapName: 'Skeptical Surrender',
        whyTempting: 'Says grounds come to an end ungrounded.',
        refutation: 'Ending in practical acting dissolves skepticism rather than conceding defeat.',
      },
      3: {
        trapName: 'Epistemic Infinitism',
        whyTempting: 'Klein defends infinite chains of reasons.',
        refutation: 'Wittgenstein expressly insists justification *comes to an end* in practice.',
      },
    },
  },
  {
    id: 'rec-q234',
    number: 234,
    tier: 'Advanced',
    subfield: 'Analytic Metaphysics, Modality & Post-Analytic Synthesis',
    topic: 'Strawson: Auditory "No-Space World" in Individuals',
    sourceAnchor: 'P.F. Strawson, Individuals: An Essay in Descriptive Metaphysics (1959), Ch. 2 ("Sounds")',
    stem: 'Why does P.F. Strawson construct his bizarre thought experiment of a purely auditory "No-Space World" in Chapter 2 of *Individuals*?',
    options: [
      'To argue that spatial physical bodies are completely unnecessary for objective personal identity',
      'To prove human ears are biologically superior to eyes for metaphysical inquiry',
      'To test whether an intelligible distinction between *objective enduring particulars* (re-identifiable when unobserved) and fleeting private impressions could survive without space—concluding it requires at least a spatial *analog* such as a continuous "master-sound" pitch axis',
      'To endorse Berkeleyan idealism reducing physical rocks to silent visual memories',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Chapter 1, Strawson argues three-dimensional material bodies are our *basic particulars* because space provides an objective framework to re-identify unobserved items. In Chapter 2, testing whether a purely auditory mind could think objectively, he shows that without an enduring continuous "master-sound" playing the role of spatial distance/location, distinguishing "the same symphony returning" from "a similar new one" collapses.',
    teachingTakeaway:
      'No-Space World tests objectivity: without space (or a pitch "master-sound" spatial analog), you can’t re-identify unobserved particulars.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Spatial Inversion',
        whyTempting: 'Ch. 2 explores whether non-spatial objectivity is conceivable.',
        refutation: 'Even when granting a bare conceptual possibility via master-sound pitch, Strawson proves ordinary objectivity is anchored in *material space* and *bodies*.',
      },
      1: {
        trapName: 'Sensory Literalism',
        whyTempting: 'Focuses on hearing.',
        refutation: 'Strawson isolates pure sounds strictly because sounds lack intrinsic spatial dimension compared to visual/tactile bodies.',
      },
      3: {
        trapName: 'Berkeleyan Foil',
        whyTempting: 'Berkeley reduces bodies to sensory sequences.',
        refutation: 'Strawson’s entire project is anti-idealist neo-Kantian descriptive metaphysics.',
      },
    },
  },
  {
    id: 'rec-q235',
    number: 235,
    tier: 'Advanced',
    subfield: 'Analytic Metaphysics, Modality & Post-Analytic Synthesis',
    topic: 'Quine & Putnam: The Indispensability Argument for Mathematical Platonism',
    sourceAnchor: 'W.V.O. Quine, "Success and Limits of Mathematization" (1981); Hilary Putnam, Philosophy of Logic (1971)',
    stem: 'How does the Quine–Putnam *Indispensability Argument* compel Quine—despite his preference for "desert landscapes" and empiricism—to accept abstract mathematical objects (sets/numbers) into his ontology?',
    options: [
      'Because we ought to be ontologically committed to all entities *indispensable* to our best scientific theories (via bound variables), and modern physics irreducibly quantifies over real numbers, sets, and functions that cannot be paraphrased away nominalistically',
      'Because mathematical Platonism is known via mystical Cartesian non-empirical intuition completely separate from physics',
      'Because Quine proved physical electrons do not exist outside pure mathematics',
      'Because Hartry Field successfully eliminated all mathematical objects from Newtonian mechanics',
    ],
    correctIndex: 0,
    correctExplanation:
      'Unlike nominalist Goodman (whose strict refusal of abstracta Quine once tried sharing), Quine concluded that best confirmed physics relies essentially on real-number calculus and differential equations; by confirmation holism and his quantificational criterion ("to be is to be the value of a variable"), rejecting mathematical sets while keeping physics would be intellectually dishonest.',
    teachingTakeaway:
      'Quine-Putnam Indispensability: Confirmation holism + "To be = value of a variable" + Physics needs math → Accept mathematical sets!',
    distractorAnalysis: {
      1: {
        trapName: 'Gödelian Intuition Swap',
        whyTempting: 'Kurt Gödel defended non-empirical mathematical intuition.',
        refutation: 'Quinean mathematical realism is strictly *naturalistic and holistic* (empirical confirmation of physics extends inward to sets), rejecting Gödelian intuition.',
      },
      2: {
        trapName: 'Pythagorean Idealism',
        whyTempting: 'Elevates math ontology.',
        refutation: 'Quine treats both physical particles and mathematical sets as posits of unified natural science.',
      },
      3: {
        trapName: 'Field’s Nominalist Counter-Move',
        whyTempting: 'Hartry Field wrote *Science Without Numbers* (1980)!',
        refutation: 'Field’s nominalization of Newtonian gravity is the famous *objection* trying to defeat the Quine–Putnam Indispensability Argument—not Quine’s own reason!',
      },
    },
  },
  {
    id: 'rec-q236',
    number: 236,
    tier: 'Advanced',
    subfield: 'Analytic Metaphysics, Modality & Post-Analytic Synthesis',
    topic: 'Lewis: Preemption Counterexamples to Naive Counterfactual Causation',
    sourceAnchor: 'David K. Lewis, "Causation" (1973), Postscripts (1986) & "Causation as Influence" (2000)',
    stem: 'Why does *late preemption* (e.g., Suzy and Billy both throw rocks at a bottle; Suzy’s rock arrives first and shatters it, while Billy’s arrives a millisecond later through empty air) threaten David Lewis’s 1973 counterfactual theory of causation?',
    options: [
      'Because Billy’s rock actually caused the shattering before Suzy threw hers',
      'Because Suzy clearly caused the shattering, yet *had Suzy not thrown*, the bottle would STILL have shattered a moment later from Billy’s backup rock—defeating direct counterfactual dependence AND lacking an intermediate un-preempted chain step',
      'Because counterfactuals cannot mention glass bottles in modal realism',
      'Because Lewis denied that preemption occurs in deterministic worlds',
    ],
    correctIndex: 1,
    correctExplanation:
      'In *early* preemption, Lewis’s 1973 ancestral chain worked (take a moment right before backup throws—had Suzy’s bullet stopped halfway, the victim lives). In *late* preemption, Billy’s rock is already flying right behind Suzy’s—so even right before impact, had Suzy missed, the bottle still shatters, forcing Lewis later to develop *fragile events* and *Causation as Influence* (2000).',
    teachingTakeaway:
      'Backup killer/thrower (Late Preemption): Suzy broke the bottle, yet without Suzy, Billy’s backup breaks it—breaking simple `¬c □→ ¬e`!',
    distractorAnalysis: {
      0: {
        trapName: 'Causal Misattribution',
        whyTempting: 'Both threw accurately.',
        refutation: 'Suzy’s rock clearly shattered the bottle; Billy’s merely flew past shards.',
      },
      2: {
        trapName: 'Ontological Nonsense',
        whyTempting: 'Lewis discusses ordinary objects.',
        refutation: 'Concrete worlds contain plenty of rocks and glass bottles.',
      },
      3: {
        trapName: 'Determinism Confusion',
        whyTempting: 'Preemption tests deterministic backup structures.',
        refutation: 'Lewis specifically crafted *early* and *late* preemption cases *inside* deterministic physics.',
      },
    },
  },

  // ==================== SET V: EXPERT (Q237-Q250) ====================
  {
    id: 'rec-q237',
    number: 237,
    tier: 'Expert',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    topic: 'Williamson: Evidential Probability & Knowledge-First Bayesianism',
    sourceAnchor: 'Timothy Williamson, Knowledge and Its Limits (2000), Ch. 10 ("Evidential Probability")',
    stem: 'How does Timothy Williamson’s E = K thesis transform standard Bayesian epistemology in Chapter 10 of *Knowledge and Its Limits*?',
    options: [
      'It eliminates probability entirely from epistemology',
      'It argues subjective Bayesian credences are infallible regardless of actual external truth',
      'It proves that conditionalizing on false beliefs maximizes knowledge',
      'It replaces personal subjective credences over private appearances with *evidential probability*: objective epistemic probabilities conditionalized specifically on one’s *total knowledge* (E = K)—allowing non-luminous shifts in evidence across worlds',
    ],
    correctIndex: 3,
    correctExplanation:
      'Standard Bayesians conditionalize on phenomenal sensory appearances ("looks") or certainties with probability 1, running into Williamson’s anti-luminosity trap. By grounding conditionalization in one’s *total knowledge* (E = K), Williamson defines objective *evidential probability* without requiring agents always to know what their own evidence is.',
    teachingTakeaway:
      'Knowledge-first Bayesianism replaces private subjective appearance-priors with objective *evidential probability* conditionalized on total knowledge (E = K).',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Probabilist Caricature',
        whyTempting: 'Williamson stresses categorical knowledge over mere high probability.',
        refutation: 'Ch. 10 develops a detailed *formal probabilistic* framework built on top of knowledge rather than abandoning probability.',
      },
      1: {
        trapName: 'Subjective-Infallibility Error',
        whyTempting: 'Bayesian coherence ensures probabilistic consistency.',
        refutation: 'Williamson explicitly attacks purely subjective Bayesianism for lacking objective worldly constraint.',
      },
      2: {
        trapName: 'Factivity Violation',
        whyTempting: 'Discusses conditionalizing on evidence.',
        refutation: 'Under E = K, knowledge is strictly factive—false beliefs can *never* belong to your evidence.',
      },
    },
  },
  {
    id: 'rec-q238',
    number: 238,
    tier: 'Expert',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    topic: 'Rorty vs. McDowell: Conversational Peers vs. Answerability to the World',
    sourceAnchor: 'Richard Rorty, "The Very Idea of Human Answerability to the World: John McDowell’s Version of Empiricism" (1998/2000)',
    stem: 'In their direct philosophical debate (*Rorty and His Critics*, 2000), why does Richard Rorty criticize John McDowell’s "minimal empiricism" (the idea that beliefs must be rationally answerable to the world)?',
    options: [
      'Rorty argues that speaking of rational "answerability to the world" rather than causal constraint by reality plus justification solely to *human peers* clings to residual representationalist metaphysics ("Mirror of Nature")',
      'Rorty insists philosophers must restore Russellian non-conceptual sense-data as foundational reasons',
      'McDowell abandons the logical space of reasons completely in favor of bald naturalism',
      'Both Rorty and McDowell defend classical correspondence theories of truth',
    ],
    correctIndex: 0,
    correctExplanation:
      'While both philosophers reject the Myth of the Given, Rorty pushes Sellars-Davidson all the way to pure conversational pragmatism: the world pushes us *causally*, yet we are rationally answerable *only to fellow speakers*! McDowell counters that dropping rational answerability to the world leaves empirical thought untethered from objective reality.',
    teachingTakeaway:
      'Rorty vs. McDowell divide: Does rational answerability stop at *human peers* (Rorty) or reach passively into *worldly facts* via conceptualized perception (McDowell)?',
    distractorAnalysis: {
      1: {
        trapName: 'Givenness Reversal',
        whyTempting: 'Sense-data anchor empiricism.',
        refutation: 'Rorty’s entire career builds directly on Sellars’s demolition of the Given—he accuses *McDowell* of backsliding toward empiricism!',
      },
      2: {
        trapName: 'McDowell Inversion',
        whyTempting: 'McDowell embraces "second nature."',
        refutation: 'McDowell explicitly contrasts his *naturalized Platonism* against *bald naturalism* specifically to keep the space of reasons intact.',
      },
      3: {
        trapName: 'Correspondence Attribution',
        whyTempting: 'McDowell defends world-constraint.',
        refutation: 'Rorty vehemently rejects correspondence truth, and McDowell’s conceptualist openness avoids naive Picture/Mirror correspondence.',
      },
    },
  },
  {
    id: 'rec-q239',
    number: 239,
    tier: 'Expert',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    topic: 'Brandom: Two-Component Account of Observational Knowledge',
    sourceAnchor: 'Robert B. Brandom, Articulating Reasons (2000), Ch. 3 ("Insights and Blindspots of Reliabilism")',
    stem: 'How does Robert Brandom synthesize reliabilism and Sellarsian inferentialism in his account of *non-inferential observational knowledge* ("That’s a red ball")?',
    options: [
      'Pure reliabilist causal accuracy (like a thermometer or parrot) is already sufficient for observational knowledge',
      'Coherence among inner beliefs suffices completely without any causal reliability toward external objects',
      'Observational knowledge requires *both* a causal Reliable Differential Responsive Disposition (RDRD) *and* standing in a social inferential network where the observer grasps what their report entails and entitles—including how reliability itself can be cited as a reason by scorekeepers',
      'Observation rests on pre-conceptual private mental sense-data',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Ch. 3 of *Articulating Reasons*, Brandom shows why Sellars’s critique of the Given allows *non-inferential reporting* (causally triggered without conscious inference!) while denying it is *non-conceptually* justified: even an immediate perceptual report owes its status as *knowledge* to its inferential articulation and social reliability scorekeeping.',
    teachingTakeaway:
      'Brandom’s synthesis: non-inferentially *elicited* (via causal RDRD) + inferentially *articulated* (inside deontic scorekeeping) = observational knowledge.',
    distractorAnalysis: {
      0: {
        trapName: 'Crude Reliabilist Blindspot',
        whyTempting: 'Reliabilism explains immediate perception cleanly.',
        refutation: 'Brandom explicitly titles Ch. 3 "Insights and Blindspots of Reliabilism": causal reliability alone leaves thermometers and parrots without concepts.',
      },
      1: {
        trapName: 'Frictionless Coherentism',
        whyTempting: 'Inferentialism stresses belief connections.',
        refutation: 'Brandom insists language enters and exits the world via *RDRDs* (perception and action), avoiding pure coherentist isolation.',
      },
      3: {
        trapName: 'Givenness Relapse',
        whyTempting: 'Non-inferential sounds pre-conceptual.',
        refutation: 'Non-inferential *causal elicitation* still presupposes full inferential mastery of the concepts applied.',
      },
    },
  },
  {
    id: 'rec-q240',
    number: 240,
    tier: 'Expert',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    topic: 'Kripke: Epistemic Argument Against Descriptivism (Jonah & Peano)',
    sourceAnchor: 'Saul Kripke, Naming and Necessity (1980), Lecture II',
    stem: 'What distinctive anti-descriptivist point do Saul Kripke’s examples of the biblical figure "Jonah" and the mathematician "Peano" establish in Lecture II of *Naming and Necessity*?',
    options: [
      'They prove empirically that Jonah literally survived inside a whale',
      'They show a speaker can refer to a real historical person using a proper name even if *every* famous identifying description associated with that name turns out false (e.g., if Richard Dedekind actually invented "Peano’s axioms" or Jonah performed none of the recorded prophetic deeds)',
      'They confirm Searle’s cluster theory works whenever at least one weighted description is false',
      'They demonstrate proper names can only refer to purely fictional characters',
    ],
    correctIndex: 1,
    correctExplanation:
      'Unlike the *modal* argument (which tests counterfactual worlds) or Gödel/Schmidt (where someone else exists matching the description), Kripke’s *Jonah* case shows that if scholars discover a real historical Jonah existed who did *none* of the miraculous deeds—nobody did them!—the Bible and historians still talked about *Jonah*, refuting descriptivism’s existence-uniqueness conditions.',
    teachingTakeaway:
      'Jonah / Peano: even if *nobody* ever satisfied the famous descriptions (or someone else like Dedekind did), the historical name still tracks its baptized bearer!',
    distractorAnalysis: {
      0: {
        trapName: 'Biblical Literalism Trap',
        whyTempting: 'Mentions the Book of Jonah.',
        refutation: 'Kripke’s entire point assumes the biblical miracle stories might be *false* legends attached to a real obscure prophet.',
      },
      2: {
        trapName: 'Cluster-Defense Rescue Error',
        whyTempting: 'Searle allows *some* descriptions in the cluster to fail.',
        refutation: 'Kripke targets Searle by stipulating that *all* (or every famous uniquely identifying) descriptions in the cluster fail simultaneously!',
      },
      3: {
        trapName: 'Fictional-Name Inversion',
        whyTempting: 'Kripke contrasts historical legends with fiction like Sherlock Holmes.',
        refutation: 'Jonah illustrates *real historical reference* surviving false legend, contrasting with pure fiction.',
      },
    },
  },
  {
    id: 'rec-q241',
    number: 241,
    tier: 'Expert',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    topic: 'Wittgenstein PI §§265–270: Morning Newspapers & Pressure-Gauge',
    sourceAnchor: 'Ludwig Wittgenstein, Philosophical Investigations (1953), §§265, 270',
    stem: 'In Philosophical Investigations §§265–270, why does Wittgenstein compare trying to check a private sensation-memory against memory alone to "buying several copies of the morning paper to assure himself that what it said was true"?',
    options: [
      'To endorse checking one private inner impression directly against another memory trace',
      'To prove print journalism always reports infallible objective facts',
      'To demonstrate that public sensation words have zero connection to natural expressions',
      'To show that internal appeal to memory provides no *independent criterion* of correctness (it merely duplicates the same unverified testimony), whereas genuine epistemic rules—like reading a blood-pressure gauge (§270)—require checkable *public* correlations',
    ],
    correctIndex: 3,
    correctExplanation:
      'A subjective memory timetable (§265) cannot validate whether I recalled "S" rightly because my memory of the timetable *is* the very faculty in doubt—just like checking one newspaper copy against another copy of the same print run! In §270, Wittgenstein contrasts this with noticing my blood pressure rises whenever I feel a specific sensation: the public gauge correlation gives an independent check.',
    teachingTakeaway:
      'Buying two copies of the same newspaper ≠ independent verification; private memory checking memory lacks an external public yardstick.',
    distractorAnalysis: {
      0: {
        trapName: 'Memory-Check Acceptance',
        whyTempting: 'Everyday memory checks often work against public clocks or notes.',
        refutation: 'Wittgenstein uses the absurd double-newspaper joke precisely to *refute* uncheckable private memory tables.',
      },
      1: {
        trapName: 'Literal Journalism Trap',
        whyTempting: 'Mentions morning papers.',
        refutation: 'The joke presupposes the newspaper *could* be mistaken, so duplicating the same source adds zero confirmation.',
      },
      2: {
        trapName: 'Behavior-Severance Error',
        whyTempting: 'Separates inner feeling from outer signs.',
        refutation: 'Wittgenstein shows public pain-expressions and bodily gauges ground shared sensation concepts (§244, §270).',
      },
    },
  },
  {
    id: 'rec-q242',
    number: 242,
    tier: 'Expert',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    topic: 'Parfit: Future Generations & The Social Discount Rate',
    sourceAnchor: 'Derek Parfit, Reasons and Persons (1984), Ch. 16 & Appendix F ("The Social Discount Rate")',
    stem: 'In *Reasons and Persons* (Appendix F & Ch. 16), why does Derek Parfit reject applying a *pure time-preference discount rate* to the moral value of future human suffering and deaths?',
    options: [
      'Because while uncertainty, opportunity cost of capital, or richer future wealth may justify discounting *financial* sums, treating agonizing pain or premature death centuries hence as morally trivial purely because of *temporal distance* is as indefensible as discounting moral harm by geographical distance',
      'Because physical human pain decreases geometrically at 5% per calendar year',
      'Because compound market interest rates make nuclear radiation completely harmless after 100 years',
      'Because future people possess zero moral standing until they are born',
    ],
    correctIndex: 0,
    correctExplanation:
      'Using the example of buried nuclear waste or catastrophic climate damage harming people 500 years from now, Parfit separates valid economic proxies (investing money today can grow, or future humans may be richer) from *pure temporal discounting* of moral well-being itself—showing temporal location carries zero intrinsic moral discount.',
    teachingTakeaway:
      'Discount *dollars* for compound investment or uncertainty if valid, NEVER discount *human agony* purely because it happens in 2300 instead of today!',
    distractorAnalysis: {
      1: {
        trapName: 'Mathematical Literalism',
        whyTempting: 'Economists use geometric 3–5% annual discount curves.',
        refutation: 'Parfit argues a 5% annual discount implies one death next year outweighs *billions* of deaths in a few centuries—an absurdity!',
      },
      2: {
        trapName: 'Opportunity-Cost Conflation',
        whyTempting: 'Capital grows at interest.',
        refutation: 'Parfit explicitly distinguishes *compensable financial capital* (where compound growth applies) from *non-compensable bodily harms and deaths*.',
      },
      3: {
        trapName: 'Presentist Exclusion',
        whyTempting: 'Some contractarians struggle with future generations.',
        refutation: 'Parfit is the landmark champion of equal moral weight across future generations.',
      },
    },
  },
  {
    id: 'rec-q243',
    number: 243,
    tier: 'Expert',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    topic: 'Williams: Truth and Truthfulness (Accuracy & Sincerity)',
    sourceAnchor: 'Bernard Williams, Truth and Truthfulness: An Essay in Genealogy (2002), Chs. 2–5',
    stem: 'In his final book *Truth and Truthfulness* (2002), how does Bernard Williams respond to postmodern "deniers" of truth using a fictional State-of-Nature genealogy?',
    options: [
      'He agrees with extreme skeptics that truth is an authoritarian illusion to discard',
      'He grounds historical objectivity directly in eternal Platonic Forms separate from human society',
      'He offers a *vindicating genealogy* showing that any cooperative society pooling information requires two foundational virtues of truth—*Accuracy* (care in getting beliefs right) and *Sincerity* (honesty in reporting what one believes)—which must acquire *intrinsic* value to survive free-riding',
      'He reduces both virtues exclusively to Frankfurtian indifference toward facts',
    ],
    correctIndex: 2,
    correctExplanation:
      'Unlike purely *destructive* genealogies (unmasking morals as power), Williams uses Edward Craig’s State-of-Nature epistemic pooling method to construct a *vindicating genealogy*: without *Accuracy* and *Sincerity* valued intrinsically as virtues (rather than merely opportunistic tools), cooperative division of epistemic labor collapses.',
    teachingTakeaway:
      'Williams’s vindicating genealogy: *Accuracy* + *Sincerity* must be valued for their own sake if shared knowledge is to survive.',
    distractorAnalysis: {
      0: {
        trapName: 'Denier Capture',
        whyTempting: 'Williams writes respectfully of Nietzsche and Foucault.',
        refutation: 'Williams sharply distinguishes *demanding truthfulness* (critiquing fake certainties) from *denying truth*—refuting the deniers!',
      },
      1: {
        trapName: 'Platonist Regression',
        whyTempting: 'Defends objective truth.',
        refutation: 'Williams gives a thoroughly naturalistic, Humean-Nietzschean *genealogical* defense, never Platonic metaphysics.',
      },
      3: {
        trapName: 'Frankfurt Swap',
        whyTempting: 'Both address truth-telling.',
        refutation: 'Indifference to truth characterizes Frankfurt’s *bullshit*, the exact opposite of Accuracy and Sincerity.',
      },
    },
  },
  {
    id: 'rec-q244',
    number: 244,
    tier: 'Expert',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    topic: 'Scanlon: Tie-Breaking & Saving the Greater Number Without Utilitarian Summing',
    sourceAnchor: 'T.M. Scanlon, What We Owe to Each Other (1998), Ch. 5 ("Aggregation")',
    stem: 'Given his *individualist restriction* banning utilitarian summing across persons, how does T.M. Scanlon explain why we still ought to save *five* drowning strangers rather than *one* when we cannot save all six?',
    options: [
      'He concedes contractualism forbids ever saving five lives instead of one because numbers never count',
      'Using a pairwise "tie-breaking" argument adapted from Frances Kamm: one person on the larger side cancels out the single person on the other side as equally weighty, so the remaining uncancelled complaints on the larger side break the tie—without letting millions of trivial headaches outweigh one death',
      'He abandons the individualist restriction completely to allow summing million-person minor inconveniences',
      'He argues rescuers must flip an unbiased coin between one drowning victim and five drowning victims',
    ],
    correctIndex: 1,
    correctExplanation:
      'A classic challenge to anti-aggregative deontology ("Should the Numbers Count?" by Taurek 1977) argued saving 5 over 1 violates equal respect unless you toss a coin! Scanlon solves this *within* contractualism: for *morally relevant comparable harms* (life vs. life), each remaining member’s equal claim tips the balance *if* someone wouldn’t feel their life counted for zero, while non-comparable trivial harms can never aggregate against death.',
    teachingTakeaway:
      'Pairwise tie-breaking saves 5 over 1 (each life counts equally so the 4 extra uncancelled lives break the tie) *without* utilitarian summation of trivial pains.',
    distractorAnalysis: {
      0: {
        trapName: 'Hard Anti-Numbers Trap',
        whyTempting: 'Scanlon forbids interpersonal aggregation.',
        refutation: 'Scanlon explicitly develops tie-breaking in Ch. 5 specifically to justify saving the five over the one!',
      },
      2: {
        trapName: 'Utilitarian Surrender',
        whyTempting: 'Saving 5 sounds utilitarian.',
        refutation: 'Scanlon sharply preserves the ban on adding trivial complaints (the World Cup Transmitter case) across persons.',
      },
      3: {
        trapName: 'Taurek’s Coin-Toss Foil',
        whyTempting: 'John Taurek famously defended flipping a coin!',
        refutation: 'Scanlon introduces Kamm-style tie-breaking precisely to *refute* Taurek’s coin-flip conclusion.',
      },
    },
  },
  {
    id: 'rec-q245',
    number: 245,
    tier: 'Expert',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    topic: 'Habermas: Constitutional Patriotism & Post-National Solidarity',
    sourceAnchor: 'Jürgen Habermas, The Inclusion of the Other (1998); The Postnational Constellation (2001)',
    stem: 'What problem in modern pluralistic democracies does Jürgen Habermas’s concept of *constitutional patriotism* (*Verfassungspatriotismus*) address?',
    options: [
      'How to enforce homogeneous ethnic and linguistic ancestry as the prerequisite for voting rights',
      'Why all national constitutions should be abolished in favor of uncodified customary law',
      'How to subordinate universal human rights unconditionally to historic nationalist myths',
      'How a diverse, multicultural citizenry lacking shared ethnic or religious origins can sustain democratic solidarity—by rooting civic attachment in the universalistic principles and deliberative procedures embodied in their shared democratic constitution',
    ],
    correctIndex: 3,
    correctExplanation:
      'Updating Dolf Sternberger’s postwar German concept, Habermas rejects both Carl Schmitt’s ethno-homogeneous *demos* ("pre-political Volk") and pure abstract cosmopolitan rootlessness: *constitutional patriotism* binds citizens reciprocally to the *concrete constitutional history and democratic procedures* through which universal rights are interpreted together.',
    teachingTakeaway:
      'Constitutional patriotism replaces shared blood/ethnicity with shared democratic attachment to universal rights instantiated in a living constitution.',
    distractorAnalysis: {
      0: {
        trapName: 'Schmittian Ethno-Nationalism',
        whyTempting: 'Critics like Carl Schmitt claim democracy needs ethnic homogeneity.',
        refutation: 'Habermas forged constitutional patriotism specifically *against* Schmittian ethno-nationalism.',
      },
      1: {
        trapName: 'Anti-Constitutional Error',
        whyTempting: '"Postnational" sounds anti-legal.',
        refutation: 'Habermas calls for *constitutionalizing* both domestic pluralism and transnational European/global governance.',
      },
      2: {
        trapName: 'Particularist Reversal',
        whyTempting: '"Patriotism" sounds exclusionary.',
        refutation: 'Habermasian patriotism filters national memory critically through *universal human-rights principles*.',
      },
    },
  },
  {
    id: 'rec-q246',
    number: 246,
    tier: 'Expert',
    subfield: 'Genealogy, Deconstruction & Feminist Performativity',
    topic: 'Derrida: Specters of Marx & Hauntology',
    sourceAnchor: 'Jacques Derrida, Specters of Marx (1993)',
    stem: 'Why does Jacques Derrida coin the term *hauntology* (near-homophone with *ontology* in French) in *Specters of Marx* (1993)?',
    options: [
      'To endorse Victorian spiritualist seances claiming literal ghosts inhabit modern parliaments',
      'To replace classical *ontology* of self-present static being with a temporal figure of the *specter* (neither purely present nor wholly absent)—arguing against triumphant "end of history" liberalism that unresolved historical injustices and a messianic *justice-to-come* perpetually haunt every present order',
      'To declare Francis Fukuyama’s capitalist "end of history" completely triumphant and uncriticizable',
      'To defend dogmatic Soviet dialectical materialism unchanged',
    ],
    correctIndex: 1,
    correctExplanation:
      'Written after the 1989 Soviet collapse while Fukuyama hailed liberal capitalism’s final victory, Derrida opens with Hamlet ("The time is out of joint") and Marx’s "specter of communism": *hauntology* displaces static ontology to track non-contemporaneous inheritance, technological media spectrality, and ethical responsibility to past victims and future generations.',
    teachingTakeaway:
      'Hauntology replaces pure present Being (*ontology*) with the disjointed *specter*: past injustices and an open *justice-to-come* haunt every "end of history."',
    distractorAnalysis: {
      0: {
        trapName: 'Spiritualist Literalism',
        whyTempting: 'Talks about ghosts (*revenants*).',
        refutation: 'Derrida explicitly invokes ghosts as a structural figure for *non-self-present temporality*, debt, and historical mourning.',
      },
      2: {
        trapName: 'Fukuyama Endorsement Inversion',
        whyTempting: 'Fukuyama’s book is heavily discussed in *Specters of Marx*.',
        refutation: 'Derrida fiercely *critiques* Fukuyama’s neo-evangelical celebration of neoliberalism’s "end of history."',
      },
      3: {
        trapName: 'Orthodox-Marxist Assimilation',
        whyTempting: 'Title honors Marx.',
        refutation: 'Derrida explicitly *deconstructs* orthodox Marxist ontology and totalitarian state dogmas while rescuing Marx’s spirit of radical critique.',
      },
    },
  },
  {
    id: 'rec-q247',
    number: 247,
    tier: 'Expert',
    subfield: 'Genealogy, Deconstruction & Feminist Performativity',
    topic: 'Foucault: Savoir vs. Connaissance & The Énoncé',
    sourceAnchor: 'Michel Foucault, The Archaeology of Knowledge (1969), Part III & Part IV, Ch. 6',
    stem: 'In *The Archaeology of Knowledge* (1969), how does Michel Foucault distinguish *savoir* from *connaissance*, and what defines a statement (*énoncé*)?',
    options: [
      '*Savoir* denotes formal verified mathematics, while *connaissance* denotes unconscious dreams',
      'An *énoncé* is identical to a purely grammatical English sentence regardless of historical archive position',
      '*Connaissance* names specific formal scientific disciplines and propositions, whereas *savoir* names the underlying discursive space of rules enabling those objects and concepts to appear—composed of *énoncés* (statements) individuated by their institutional archive function rather than mere syntax or speech acts',
      'Foucault claims *savoir* and *connaissance* were invented solely by Habermas in 1981',
    ],
    correctIndex: 2,
    correctExplanation:
      'Foucault systematically splits French’s two knowledge words: psychiatry or biology as explicit scientific corpora are *connaissances*, while *savoir* is the archaeological condition of possibility governing what subjects, objects, and strategies count as serious truth claims; similarly, the *énoncé* (like a QWERTY keyboard layout or statistical table!) isn’t reducible to grammatical propositions or Austinian speech acts.',
    teachingTakeaway:
      '*Connaissance* = explicit formal discipline; *Savoir* = deep archaeological rules of discursive possibility; *Énoncé* = functional archive unit beyond syntax.',
    distractorAnalysis: {
      0: {
        trapName: 'French Term Swap',
        whyTempting: 'Both translate into English simply as "knowledge."',
        refutation: 'Foucault assigns *connaissance* to explicit formal disciplines and *savoir* to the underlying archaeological conditions.',
      },
      1: {
        trapName: 'Grammar/Proposition Collapse',
        whyTempting: '"Statement" ordinarily means declarative sentence.',
        refutation: 'Part III Ch. 1 explicitly argues an *énoncé* is neither a logical proposition, a grammatical sentence, nor an Austinian speech act.',
      },
      3: {
        trapName: 'Anachronistic Attribution',
        whyTempting: 'Mixes Foucault and Habermas.',
        refutation: '*The Archaeology of Knowledge* appeared in 1969 and systematized Foucault’s own pre-genealogical framework.',
      },
    },
  },
  {
    id: 'rec-q248',
    number: 248,
    tier: 'Expert',
    subfield: 'Radical Translation, Interpretation & Anti-Skepticism',
    topic: 'Davidson: Foley & Fumerton’s Circularity Critique of the Omniscient Interpreter',
    sourceAnchor: 'Richard Foley & Richard Fumerton, "Davidson’s Theism?" (Philosophical Studies, 1985); Donald Davidson (1983/1999)',
    stem: 'What incisive circularity objection do Richard Foley and Richard Fumerton (1985) raise against Donald Davidson’s "Omniscient Interpreter" anti-skeptical argument?',
    options: [
      'That an omniscient interpreter proves Cartesian sense-data are completely infallible',
      'That Davidson’s Charity argument cleanly refutes global skepticism even without external causation',
      'That Davidson secretly based radical interpretation on literal medieval theology',
      'That assuming even an omniscient interpreter *must* find a speaker’s coherent beliefs mostly true via Charity begs the question against the skeptic—for if radical skepticism held, an omniscient being might recognize our utterances as *systematically false* or fail Charity altogether!',
    ],
    correctIndex: 3,
    correctExplanation:
      'Foley & Fumerton exposed the hidden conditional inside "A Coherence Theory of Truth and Knowledge": why assume a *possible* omniscient interpreter must succeed in interpreting a coherent BIV via Charity? Unless externalism *already* prevents massive coherent error (in which case the omniscient interpreter is superfluous!), an omniscient demon knowing we are BIVs wouldn’t ascribe mostly true beliefs—so Davidson himself later downplayed the Omniscient Interpreter in favor of *triangulation*.',
    teachingTakeaway:
      'Foley & Fumerton’s dilemma: Either Charity *already* guarantees truth (making the Omniscient Interpreter redundant) or a demon/BIV defeats Charity (making it circular)!',
    distractorAnalysis: {
      0: {
        trapName: 'Foundationalist Confabulation',
        whyTempting: 'Fumerton is a famous classical foundationalist.',
        refutation: 'Foley & Fumerton critique Davidson’s internal-external anti-skeptical bridge rather than claiming Davidson defends sense-data.',
      },
      1: {
        trapName: 'Anti-Skeptical Victory Error',
        whyTempting: 'Summarizes Davidson’s *intended* claim.',
        refutation: 'Foley & Fumerton specifically *attack* Davidson’s proof as viciously circular against the skeptic.',
      },
      2: {
        trapName: 'Title Literalism',
        whyTempting: 'Their paper is provocatively titled "Davidson’s Theism?"',
        refutation: 'They know perfectly well Davidson is an atheist using a modal thought experiment—asking why a secular externalist ever needs a hypothetical omniscient being.',
      },
    },
  },
  {
    id: 'rec-q249',
    number: 249,
    tier: 'Expert',
    subfield: 'Radical Translation, Interpretation & Anti-Skepticism',
    topic: 'Wittgenstein On Certainty: Mistake vs. Mental Breakdown (§§71, 155, 257)',
    sourceAnchor: 'Ludwig Wittgenstein, On Certainty (1969), §§71–75, 155–157, 257',
    stem: 'In *On Certainty* (§§71–75, 155), why does Wittgenstein deny that someone sincerely asserting "I don’t know my own name" or "Perhaps I have never left the room even though I flew from London today" is making an ordinary *mistake*?',
    options: [
      'Because every false claim about geography is easily corrected by checking a textbook',
      'Because psychological disorders never affect language-games',
      'Because G.E. Moore successfully proved external hands exist by empirical induction',
      'Because an ordinary *mistake* occurs *within* a shared rational system (making room for evidence and localized correction), whereas rejecting bedrock hinges signals an entire breakdown of shared judgment—bordering on *madness/mental disturbance* rather than false empirical belief',
    ],
    correctIndex: 3,
    correctExplanation:
      'Wittgenstein sharpens the grammar of "mistake": if someone wrongly multiplies 17 × 23 or misreads a distant signpost, we check rules or walk closer. If Moore’s friend sincerely insists "I’ve been on the moon all morning" or doubts his own hands in bright light (§155), we don’t say "He made a slip"—we suspect delusion or loss of common reality, because no evidence could weigh more than the hinge being denied.',
    teachingTakeaway:
      'Mistake = localized error *inside* a rule-governed game; Hinge-denial = losing the shared yardstick itself (mental breakdown, not an ordinary mistake).',
    distractorAnalysis: {
      0: {
        trapName: 'Empirical-Slip Flattening',
        whyTempting: 'Geographical claims usually are empirical.',
        refutation: 'Wittgenstein specifically contrasts checkable geographic facts with personal bedrock certainties like one’s own lifelong residence on Earth (§155).',
      },
      1: {
        trapName: 'Psychological Denial',
        whyTempting: 'Rejects empirical psychology.',
        refutation: 'Wittgenstein explicitly invokes mental disturbance/insanity (§71, §155) as the non-epistemic border of the game.',
      },
      2: {
        trapName: 'Moorean Triumph Error',
        whyTempting: 'Both oppose skepticism.',
        refutation: 'Wittgenstein insists Moore still misused "I know" by treating hinges as proved empirical discoveries.',
      },
    },
  },
  {
    id: 'rec-q250',
    number: 250,
    tier: 'Expert',
    subfield: 'Analytic Metaphysics, Modality & Post-Analytic Synthesis',
    topic: 'Lewis: Humean Supervenience & The "Big Bad Bug" (Objective Chance)',
    sourceAnchor: 'David K. Lewis, "A Subjectivist’s Guide to Objective Chance" (1980) & "Humean Supervenience Debugged" (Mind, 1994)',
    stem: 'What was David Lewis’s self-confessed "Big Bad Bug" threatening *Humean Supervenience* regarding his *Principal Principle* for objective chance—and how did he fix it in 1994?',
    options: [
      'He concluded objective probability does not exist in quantum physics and rejected Best-System laws',
      'If present objective chances supervene on the *entire past-and-future* Humean mosaic, then *undermining* future lottery outcomes have non-zero present chance yet would alter what the Best-System chances *are*—resolved in 1994 by modifying the Principal Principle to conditionalize on the *chancy theory of history + laws* rather than bare chance values',
      'He abandoned Humean Supervenience completely in favor of non-Humean governing powers',
      'He argued subjective rational credences must completely ignore known physical decay rates',
    ],
    correctIndex: 1,
    correctExplanation:
      'In his 1986 Introduction, Lewis called *undermining* the "Big Bad Bug": suppose radium-decay frequency across cosmic history determines a 50% Best-System decay chance right now; there is a tiny non-zero chance that *all* future atoms happen not to decay—meaning a future event *would change what present laws say*! In "Humean Supervenience Debugged" (1994), Lewis replaces the Old Principal Principle with the *New Principle*, conditioning credence on `H ∧ T` (history plus theory) so Humean Best-System chances stay coherent.',
    teachingTakeaway:
      'Big Bad Bug = global future outcomes could shift Humean Best-System chances *today*; Fix = Lewis’s 1994 *New Principal Principle* conditioning on `H ∧ T`.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Quantum Surrender',
        whyTempting: 'Quantum chance challenges determinism.',
        refutation: 'Lewis explicitly modifies Best-System laws to include *objective probabilistic laws* (simplicity + strength + *fit*).',
      },
      2: {
        trapName: 'Anti-Humean Conversion',
        whyTempting: 'Lewis called it a "Big Bad Bug."',
        refutation: 'The 1994 title *"Humean Supervenience Debugged"* signals he *saved* Humean Supervenience rather than abandoning it.',
      },
      3: {
        trapName: 'Subjectivist Divorce',
        whyTempting: 'Contrasts subjective credence and objective chance.',
        refutation: 'The entire Principal Principle bridges subjective credence directly to known objective physical chance.',
      },
    },
  },
];
