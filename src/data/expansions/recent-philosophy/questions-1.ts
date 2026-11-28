import type { ExamQuestion } from '../../../types/philosophy';

export const addedQuestionsPart1: ExamQuestion[] = [
  // ==================== SET II: BASIC (Q51-Q60) ====================
  {
    id: 'rec-q051',
    number: 51,
    tier: 'Basic',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    topic: 'Williamson: Knowledge-First Epistemology (E = K)',
    sourceAnchor: 'Timothy Williamson, Knowledge and Its Limits (2000), Chs. 1 & 9',
    stem: 'What central reversal does Timothy Williamson propose in Knowledge and Its Limits (2000) under the banner of "knowledge-first" epistemology?',
    options: [
      'Knowledge should be analyzed into justified true belief plus a fourth anti-Gettier condition',
      'Epistemic justification is wholly subjective and independent of external truth',
      'Only mathematical axioms count as genuine knowledge, while empirical beliefs are mere opinion',
      'Knowledge is an unanalyzable, basic factive mental state that explains belief, justification, and evidence (E = K), rather than being built out of belief',
    ],
    correctIndex: 3,
    correctExplanation:
      'Williamson abandons the post-Gettier project of decomposing knowledge into belief plus truth plus extra clauses, arguing instead that knowledge is the most general factive mental state and that one’s total evidence equals everything one knows (E = K).',
    teachingTakeaway:
      'Knowledge-first flips the post-Gettier recipe: treat knowledge as the primary mental kind from which evidence and belief are understood.',
    distractorAnalysis: {
      0: {
        trapName: 'Post-Gettier JTB+ Relapse',
        whyTempting: 'Decades of analytic epistemology searched for a "JTB + X" formula after Gettier (1963).',
        refutation: 'Williamson explicitly argues that the failure of every JTB+ analysis shows knowledge cannot be factored into mental plus non-mental parts.',
      },
      1: {
        trapName: 'Internalist Subjectivism',
        whyTempting: 'Classical internalism grounds evidence strictly in private inner states.',
        refutation: 'Under E = K, evidence is factive and world-involving—false beliefs cannot belong to your evidence.',
      },
      2: {
        trapName: 'Rationalist Exclusion',
        whyTempting: 'Infallibilism often restricts knowledge to a priori deduction.',
        refutation: 'Williamson defends robust everyday perceptual and testimonial empirical knowledge as genuine mental states.',
      },
    },
  },
  {
    id: 'rec-q052',
    number: 52,
    tier: 'Basic',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    topic: 'Rorty: Philosophy and the Mirror of Nature',
    sourceAnchor: 'Richard Rorty, Philosophy and the Mirror of Nature (1979), Introduction & Ch. 4',
    stem: 'What traditional picture of human inquiry does Richard Rorty dismantle in Philosophy and the Mirror of Nature (1979)?',
    options: [
      'The scientific method of running controlled physics experiments',
      'The view that language develops through social and historical conversation',
      'The claim that literature and ethics influence human sympathy',
      'The view that the mind is a "glassy essence" containing privileged inner representations whose accuracy to reality is adjudicated by philosophy as a foundational tribunal',
    ],
    correctIndex: 3,
    correctExplanation:
      'Drawing on Dewey, Wittgenstein, Quine, and Sellars, Rorty attacks the Cartesian-Kantian image of mind as a Mirror of Nature and philosophy as an overarching arbiter validating which representations correspond accurately to external reality.',
    teachingTakeaway:
      'Rorty replaces mind-as-mirror representationalism with conversational justification among peers.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Science Caricature',
        whyTempting: 'Critics accuse Rorty of undermining scientific objectivity.',
        refutation: 'Rorty respects empirical science as a pragmatic coping tool; he rejects only metaphysical representationalism about truth.',
      },
      1: {
        trapName: 'Position Reversal',
        whyTempting: 'Social conversation is central to the book.',
        refutation: 'Conversational justification is Rorty’s positive neo-pragmatist alternative, not his target.',
      },
      2: {
        trapName: 'Humanities Strawman',
        whyTempting: 'Rorty wrote extensively on novels and moral solidarity.',
        refutation: 'Rorty celebrates literature in Contingency, Irony, and Solidarity (1989) rather than attacking it.',
      },
    },
  },
  {
    id: 'rec-q053',
    number: 53,
    tier: 'Basic',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    topic: 'Austin: Locution, Illocution, and Perlocution',
    sourceAnchor: 'J.L. Austin, How to Do Things with Words (1962), Lectures VIII–IX',
    stem: 'In J.L. Austin’s speech act theory, how does an "illocutionary act" differ from a "perlocutionary act"?',
    options: [
      'An illocutionary act is silent inner thought, while a perlocutionary act is spoken aloud',
      'An illocutionary act is purely grammatical syntax, while a perlocutionary act is dictionary definition',
      'An illocutionary act is the conventional act performed *in* saying something (e.g., promising or warning), whereas a perlocutionary act is the causal psychological effect produced *by* saying it (e.g., frightening or persuading)',
      'Illocutionary acts are always true or false, whereas perlocutionary acts are only legal contracts',
    ],
    correctIndex: 2,
    correctExplanation:
      'Austin distinguishes what we do *in* uttering words under shared conventions (illocution: betting, promising, ordering) from the downstream non-conventional causal effects produced *by* our words on a listener’s feelings or beliefs (perlocution: alarming, convincing).',
    teachingTakeaway:
      'Preposition test: illocution = what you do *in* saying (conventional force); perlocution = what you cause *by* saying (downstream effect).',
    distractorAnalysis: {
      0: {
        trapName: 'Inner/Outer Inversion',
        whyTempting: 'Unfamiliar Greek/Latin prefixes invite guessing.',
        refutation: 'Both illocutionary and perlocutionary dimensions belong to overt spoken or written utterances.',
      },
      1: {
        trapName: 'Locution Confusion',
        whyTempting: 'Austin introduces a third member—the locutionary act—covering phonetic, phatic, and rhetic sense/reference.',
        refutation: 'Grammar and dictionary sense belong to the *locutionary* act, not perlocution vs. illocution.',
      },
      3: {
        trapName: 'Constative Reversal',
        whyTempting: 'Early lectures contrast true/false constatives with performatives.',
        refutation: 'Austin explicitly rejects reducing illocutionary force to truth-value; felicity conditions govern illocutions.',
      },
    },
  },
  {
    id: 'rec-q054',
    number: 54,
    tier: 'Basic',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    topic: 'Grice: Conversational Implicature & Maxims',
    sourceAnchor: 'H.P. Grice, "Logic and Conversation" (1967/1975)',
    stem: 'When a professor writes a reference letter for a philosophy job saying only "Mr. X has neat handwriting and attends regularly," how does H.P. Grice explain the negative message conveyed?',
    options: [
      'The sentence logically entails that Mr. X is a terrible philosopher',
      'The professor violates the grammatical syntax of English',
      'The professor uses a non-rigid definite description',
      'By conspicuously flouting the Maxim of Quantity (giving far less relevant information than required), the professor triggers a conversational implicature under the Cooperative Principle',
    ],
    correctIndex: 3,
    correctExplanation:
      'Assuming the writer is still observing the Cooperative Principle, omitting any praise of philosophical ability while praising trivialities conspicuously flouts Quantity, inviting the reader to infer the writer is unwilling to endorse the candidate’s intellect.',
    teachingTakeaway:
      'Conversational implicatures arise when speakers visibly flout maxims (Quantity, Quality, Relation, Manner) while remaining cooperative.',
    distractorAnalysis: {
      0: {
        trapName: 'Semantic Entailment Confabulation',
        whyTempting: 'Every reader instantly understands the criticism.',
        refutation: 'If Mr. X were also brilliant, the letter would remain literally true—proving the negative evaluation is *pragmatically implicated*, not semantically entailed.',
      },
      1: {
        trapName: 'Syntactic Error Trap',
        whyTempting: 'Grice has a Maxim of Manner covering clarity.',
        refutation: 'The sentence is grammatically impeccable; the flaw is deliberate under-informativeness (Quantity).',
      },
      2: {
        trapName: 'Kripkean Theory Mix',
        whyTempting: 'Reference and proper names ("Mr. X") appear in the prompt.',
        refutation: 'Rigid designation concerns modal semantics across possible worlds, unrelated to Gricean maxims.',
      },
    },
  },
  {
    id: 'rec-q055',
    number: 55,
    tier: 'Basic',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    topic: 'Strawson: Participant Reactive Attitudes',
    sourceAnchor: 'P.F. Strawson, "Freedom and Resentment" (1962)',
    stem: 'In P.F. Strawson’s "Freedom and Resentment" (1962), what distinguishes the "participant attitude" from the "objective attitude" toward another human being?',
    options: [
      'Only judges can adopt the participant attitude, while scientists must adopt it in laboratories',
      'The participant attitude relies strictly on libertarian brain science, whereas the objective attitude uses utilitarian math',
      'The objective attitude is always cruel and hateful, whereas the participant attitude prevents all anger',
      'The participant attitude engages someone with interpersonal reactive attitudes (gratitude, resentment, forgiveness), whereas the objective attitude treats them as an object of clinical management, treatment, or control',
    ],
    correctIndex: 3,
    correctExplanation:
      'Strawson argues human moral life is constituted by participant reactive attitudes like resentment and gratitude; temporarily or permanently viewing someone objectively (e.g., due to severe psychosis or young childhood) suspends ordinary moral engagement in favor of management or cure.',
    teachingTakeaway:
      'Resentment and forgiveness live inside the participant stance; treating someone as a mechanism to fix is the objective stance.',
    distractorAnalysis: {
      0: {
        trapName: 'Role Restriction Error',
        whyTempting: 'Legal judgment relates to blame.',
        refutation: 'Every person adopts participant attitudes in daily friendship, family, and civic life.',
      },
      1: {
        trapName: 'Metaphysical Import Error',
        whyTempting: 'Strawson intervenes in the determinism/libertarianism debate.',
        refutation: 'Strawson explicitly avoids appealing to libertarian metaphysics, grounding accountability in natural human practices.',
      },
      2: {
        trapName: 'Valence Confusion',
        whyTempting: '"Objective" sounds cold and "resentment" sounds unpleasant.',
        refutation: 'Strawson notes the objective stance can involve tenderness or care (e.g., toward an infant or patient), while the participant stance includes anger and blame.',
      },
    },
  },
  {
    id: 'rec-q056',
    number: 56,
    tier: 'Basic',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    topic: 'Rawls: The Difference Principle',
    sourceAnchor: 'John Rawls, A Theory of Justice (1971), §§12–13',
    stem: 'Under John Rawls’s Difference Principle in A Theory of Justice (1971), when are social and economic inequalities permitted in a just society?',
    options: [
      'Whenever inequalities maximize total aggregate national GDP regardless of who receives the gains',
      'Only when basic equal liberties have been traded away to boost economic growth',
      'Only when they are attached to offices open under fair equality of opportunity and work to the greatest expected benefit of the least advantaged members of society',
      'Whenever every citizen holds strictly identical income and wealth regardless of effort',
    ],
    correctIndex: 2,
    correctExplanation:
      'Rawls’s second principle rejects strict leveling if a differential incentive lifts the floor for the worst-off group, while prioritizing equal basic liberties (First Principle) and fair equality of opportunity over economic distribution.',
    teachingTakeaway:
      'Rawls does not mandate equal outcomes: inequalities are just if and only if they maximize the prospects of the least advantaged.',
    distractorAnalysis: {
      0: {
        trapName: 'Utilitarian Aggregation Swap',
        whyTempting: 'Classical utilitarianism maximizes total or average welfare.',
        refutation: 'Rawls designed justice as fairness explicitly to reject sacrificing the worst-off for higher aggregate totals.',
      },
      1: {
        trapName: 'Lexical Priority Violation',
        whyTempting: 'Economic trade-offs seem pragmatically attractive.',
        refutation: 'Rawls enforces strict *lexical priority*: basic equal liberties (First Principle) may never be sacrificed for economic gain.',
      },
      3: {
        trapName: 'Strict Egalitarian Caricature',
        whyTempting: 'Rawls is an egalitarian philosopher.',
        refutation: 'Rawls allows unequal wages or incentives precisely when eliminating them would leave the poorest tier worse off.',
      },
    },
  },
  {
    id: 'rec-q057',
    number: 57,
    tier: 'Basic',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    topic: 'Nozick: Wilt Chamberlain & Entitlement Theory',
    sourceAnchor: 'Robert Nozick, Anarchy, State, and Utopia (1974), Ch. 7',
    stem: 'What does Robert Nozick intend his "Wilt Chamberlain" thought experiment to demonstrate against Rawlsian and egalitarian theories of distributive justice?',
    options: [
      'No voluntary economic transactions should ever be allowed between basketball fans and athletes',
      'Justice in holdings depends solely on equalizing outcomes at the end of every fiscal year',
      'Professional athletes deserve higher political voting power than ordinary citizens',
      'Any "patterned" or "end-state" distribution of wealth is inevitably upset by free voluntary exchanges ("liberty upsets patterns"), so preserving a pattern requires continuous coercive interference',
    ],
    correctIndex: 3,
    correctExplanation:
      'Starting from any favored egalitarian distribution D1, if a million fans freely drop 25 cents into Wilt Chamberlain’s box to watch him play, the resulting unequal D2 arose through strictly just voluntary transfers—forcing us to choose between liberty and maintaining a pattern.',
    teachingTakeaway:
      'Nozick’s motto: "Liberty upsets patterns"—historical entitlement replaces snapshot distribution patterns.',
    distractorAnalysis: {
      0: {
        trapName: 'Libertarian Inversion',
        whyTempting: 'Nozick discusses banning capitalist acts between consenting adults.',
        refutation: 'Nozick is reductio-arguing *against* patterned theorists who would have to forbid such voluntary transfers.',
      },
      1: {
        trapName: 'End-State Confusion',
        whyTempting: 'D1 and D2 look like time-slices.',
        refutation: 'Nozick rejects end-state principles completely in favor of *historical* acquisition and transfer.',
      },
      2: {
        trapName: 'Meritocratic Distortion',
        whyTempting: 'Chamberlain earns vast sums via rare talent.',
        refutation: 'Nozick defends entitlement based on legitimate transfer, not unequal political rights or moral desert.',
      },
    },
  },
  {
    id: 'rec-q058',
    number: 58,
    tier: 'Basic',
    subfield: 'Genealogy, Deconstruction & Feminist Performativity',
    topic: 'Fricker: Testimonial vs. Hermeneutical Injustice',
    sourceAnchor: 'Miranda Fricker, Epistemic Injustice (2007), Chs. 1 & 7',
    stem: 'In Miranda Fricker’s Epistemic Injustice (2007), how does "testimonial injustice" differ from "hermeneutical injustice"?',
    options: [
      'Both terms refer strictly to unfair distribution of financial wealth',
      'Testimonial injustice happens only in criminal courtrooms, whereas hermeneutical injustice happens only in biblical translation',
      'Hermeneutical injustice is intentional lying by a speaker, whereas testimonial injustice is accidental memory loss',
      'Testimonial injustice occurs when identity prejudice deflates a speaker’s credibility, whereas hermeneutical injustice occurs when a structural gap in shared interpretive concepts prevents someone from making sense of their social experience',
    ],
    correctIndex: 3,
    correctExplanation:
      'Fricker identifies two distinct wrongs against someone in their capacity as a knower: *testimonial injustice* (prejudice lowers credibility, e.g., ignoring a Black witness) and *hermeneutical injustice* (collective conceptual gaps obscure experience, e.g., lacking the term "sexual harassment").',
    teachingTakeaway:
      'Testimonial = credibility deficit due to prejudice; Hermeneutical = missing shared concepts due to structural marginalization.',
    distractorAnalysis: {
      0: {
        trapName: 'Distributive Justice Conflation',
        whyTempting: 'Epistemic injustice often co-occurs with economic oppression.',
        refutation: 'Fricker stresses this is a distinctively *epistemic* wrong—harming a subject specifically *as a knower*.',
      },
      1: {
        trapName: 'Etymological Narrowing',
        whyTempting: '"Testimony" suggests courts and "hermeneutics" suggests textual exegesis.',
        refutation: 'Fricker uses both in broad social epistemology covering everyday conversation, workplaces, and medicine.',
      },
      2: {
        trapName: 'Individual-Vice Misreading',
        whyTempting: 'Errors in communication can involve lying.',
        refutation: 'In epistemic injustice, the *knower/speaker* is the victim harmed by biased hearers or unequal conceptual resources, not a liar.',
      },
    },
  },
  {
    id: 'rec-q059',
    number: 59,
    tier: 'Basic',
    subfield: 'Radical Translation, Interpretation & Anti-Skepticism',
    topic: 'Wittgenstein: Hinge Propositions in On Certainty',
    sourceAnchor: 'Ludwig Wittgenstein, On Certainty (1969), §§94–99, 341–344',
    stem: 'What metaphor does Wittgenstein use in On Certainty (§§341–343) to explain foundational claims like "Here is one hand" or "The Earth has existed for many years"?',
    options: [
      'Indubitable mathematical theorems deduced from pure logic',
      'Empirical scientific hypotheses confirmed by double-blind laboratory trials',
      '"Hinges" that must stay fixed so the door of rational inquiry and doubt can swing at all',
      'Arbitrary poetic metaphors devoid of any role in human life',
    ],
    correctIndex: 2,
    correctExplanation:
      'Wittgenstein argues that "the questions that we raise and our doubts depend on the fact that some propositions are exempt from doubt, are as it were like hinges on which those turn"—standing fast in practice rather than resting on deeper evidence.',
    teachingTakeaway:
      'A door only swings if its hinges hold fast: hinge certainties make empirical questioning and justification possible.',
    distractorAnalysis: {
      0: {
        trapName: 'Cartesian/Rationalist Assimilation',
        whyTempting: 'Hinges feel subjectively certain like "2 + 2 = 4."',
        refutation: 'Wittgenstein insists hinges have the outward form of *empirical* claims, not logical axioms, yet function like rules of testing.',
      },
      1: {
        trapName: 'Scientific Fallibilist Flattening',
        whyTempting: '"The Earth existed long ago" sounds geological.',
        refutation: 'Wittgenstein notes no piece of historical evidence could be more certain than the hinge itself to prove or refute it.',
      },
      3: {
        trapName: 'Non-Cognitivist Dismissal',
        whyTempting: 'Wittgenstein says hinges are neither proved nor disproved.',
        refutation: 'Hinges form the indispensable "inherited background" and riverbed of all rational judgment and action.',
      },
    },
  },
  {
    id: 'rec-q060',
    number: 60,
    tier: 'Basic',
    subfield: 'Analytic Metaphysics, Modality & Post-Analytic Synthesis',
    topic: 'Quine: Criterion of Ontological Commitment',
    sourceAnchor: 'W.V.O. Quine, "On What There Is" (1948)',
    stem: 'What does Quine mean by his famous slogan in "On What There Is" (1948): "To be is to be the value of a variable"?',
    options: [
      'Only concrete physical particles observable under microscopes actually exist',
      'Reality changes arbitrarily whenever mathematicians rename algebraic letters',
      'Every grammatical noun and proper name in English guarantees the existence of an object',
      'A theory is ontologically committed to precisely those entities over which its bound existential variables ("there is an x such that...") must range for its statements to be true',
    ],
    correctIndex: 3,
    correctExplanation:
      'Using Russell’s Theory of Descriptions to paraphrase away singular names like "Pegasus," Quine argues that predicates carry no existential commitment—only bound quantificational variables reveal what a given regimented theory says exists.',
    teachingTakeaway:
      'Quine’s slogan is a test for *reading off a theory’s ontological commitments* from its existential quantifiers ("∃x"), not a list of what exists.',
    distractorAnalysis: {
      0: {
        trapName: 'Nominalist Misattribution',
        whyTempting: 'Quine famously preferred "desert landscapes."',
        refutation: 'In "On What There Is" and later essays, Quine accepts abstract mathematical sets because physics irreducibly quantifies over them.',
      },
      1: {
        trapName: 'Notational Relativism Error',
        whyTempting: 'Mentions variables ("x", "y").',
        refutation: '"Value of a variable" refers to the *domain of objects* satisfying the quantifier, not the syntactic letter.',
      },
      2: {
        trapName: 'Meinongian ("Plato’s Beard") Trap',
        whyTempting: 'Denying "Pegasus exists" seems to presuppose Pegasus somehow subsists.',
        refutation: 'Quine introduces Russellian paraphrase and bound variables precisely to *dissolve* Meinongian subsistence for empty names.',
      },
    },
  },

  // ==================== SET II: INTERMEDIATE (Q61-Q73) ====================
  {
    id: 'rec-q061',
    number: 61,
    tier: 'Intermediate',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    topic: 'Quine: Circularity in "Two Dogmas" §§1-4',
    sourceAnchor: 'W.V.O. Quine, "Two Dogmas of Empiricism" (1951), §§1–4',
    stem: 'Why does Quine reject attempts to define "analyticity" (for statements like "No bachelor is married") by appealing to cognitive synonymy, definition, or interchangeability *salva veritate*?',
    options: [
      'Because the word "bachelor" has no stable meaning in modern English',
      'Because only non-verbal sensory impressions can fix linguistic synonymy',
      'Because Quine proved that all statements in English are empirically false',
      'Because every proposed explicans—dictionary definition, semantic rule, or necessary interchangeability—already presupposes the very modal/intensional circle of analyticity it was meant to explain',
    ],
    correctIndex: 3,
    correctExplanation:
      'In §§1–4, Quine shows that dictionary definitions merely report pre-existing synonymy, and interchangeability *salva veritate* in an extensional language equates coextensive predicates ("creature with a heart" / "creature with a kidney") unless one adds "necessarily"—which presupposes analyticity.',
    teachingTakeaway:
      'Analyticity, synonymy, definition, and necessity form a closed "intensional circle": none explains the others in purely extensional terms.',
    distractorAnalysis: {
      0: {
        trapName: 'Semantic Nihilism Caricature',
        whyTempting: 'Rejecting analyticity sounds like denying words mean anything.',
        refutation: 'Quine rejects a *philosophically sharp analytic-synthetic boundary*, not everyday linguistic communication.',
      },
      1: {
        trapName: 'Empiricist Reductionist Trap',
        whyTempting: 'Sensory reductionism is the *second* dogma.',
        refutation: 'Quine attacks sensory reductionism separately in §5 because verificationist synonymy fails too.',
      },
      2: {
        trapName: 'Truth Inversion',
        whyTempting: 'Attacks on analytic truth can be misread as denying truth.',
        refutation: '"No bachelor is married" remains completely true; Quine denies only a principled difference in *kind* between linguistic and empirical truth.',
      },
    },
  },
  {
    id: 'rec-q062',
    number: 62,
    tier: 'Intermediate',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    topic: 'Sellars: "Looks" Talk vs. "Is" Talk',
    sourceAnchor: 'Wilfrid Sellars, "Empiricism and the Philosophy of Mind" (1956), §§10–21',
    stem: 'How does Wilfrid Sellars argue that phenomenal "looks" statements (e.g., "This necktie looks green to me") undermine foundationalist sense-datum theories?',
    options: [
      'Physical neckties cannot actually possess surface reflectance properties',
      'Humans never perceive colors reliably under electric lighting',
      '"Looks" statements express purely emotional attitudes devoid of propositional truth',
      'Mastering "x looks green" presupposes already knowing the concept "x is green" in standard lighting—differing only by withholding full endorsement—so "looks" cannot be an epistemically prior foundation',
    ],
    correctIndex: 3,
    correctExplanation:
      'Through the parable of John the tie salesman under electric light, Sellars shows "X looks green" shares the exact same descriptive content as "X is green," differing only by guarding the speaker’s commitment—making "looks" talk conceptually parasitic on public "is" talk.',
    teachingTakeaway:
      '"Looks F" does not report a pre-conceptual private datum; it is a cautious, endorsement-withholding cousin of "is F."',
    distractorAnalysis: {
      0: {
        trapName: 'Eliminativist Drift',
        whyTempting: 'Color realism is debated in philosophy of perception.',
        refutation: 'Sellars takes standard daylight "X is green" reports as paradigmatically valid empirical knowledge.',
      },
      1: {
        trapName: 'Illusion Overgeneralization',
        whyTempting: 'Sellars’s tie-shop example contrasts daylight with electric light.',
        refutation: 'Electric lighting explains *why* a speaker hedges with "looks," not that human color vision is globally unreliable.',
      },
      2: {
        trapName: 'Expressivist Misreading',
        whyTempting: 'Withholding endorsement resembles non-cognitive hedging.',
        refutation: '"X looks green" still deploys the objective color concept *green* and can be false or misleading.',
      },
    },
  },
  {
    id: 'rec-q063',
    number: 63,
    tier: 'Intermediate',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    topic: 'Rorty: Liberal Ironism & Final Vocabulary',
    sourceAnchor: 'Richard Rorty, Contingency, Irony, and Solidarity (1989), Chs. 1 & 4',
    stem: 'In Richard Rorty’s Contingency, Irony, and Solidarity (1989), what defines a "liberal ironist"?',
    options: [
      'Someone who refuses to hold any political convictions against cruelty',
      'Someone who thinks Western liberal democracy is metaphysically proven by pure Cartesian reason',
      'Someone who believes cruelty is the worst thing we do (liberal) while recognizing that their own deepest "final vocabulary" is historically contingent and subject to radical doubt (ironist)',
      'Someone who mocks all moral emotions as bourgeois illusions',
    ],
    correctIndex: 2,
    correctExplanation:
      'Rorty borrows Judith Shklar’s definition of a liberal ("cruelty is the worst thing we do") and pairs it with *ironism*: constant awareness that our central evaluative terms ("freedom," "dignity") lack non-circular metaphysical foundations outside history.',
    teachingTakeaway:
      'Liberal = cruelty is worst; Ironist = my final vocabulary is contingent, yet worth defending in solidarity.',
    distractorAnalysis: {
      0: {
        trapName: 'Relativist Paralysis Caricature',
        whyTempting: 'Anti-foundationalism is often accused of moral indifference.',
        refutation: 'Rorty explicitly insists recognizing contingency does not weaken passionate opposition to cruelty and humiliation.',
      },
      1: {
        trapName: 'Metaphysical Liberalism Trap',
        whyTempting: 'Kantian and Rawlsian liberals often offer principled rational derivations.',
        refutation: 'That foundationalist rationalism is what Rorty labels the "metaphysician" foil to the *ironist*.',
      },
      3: {
        trapName: 'Cynical Sarcasm Confusion',
        whyTempting: 'Everyday "irony" implies mocking detachment.',
        refutation: 'Rortyan irony is philosophical humility about contingency combined with sincere public solidarity.',
      },
    },
  },
  {
    id: 'rec-q064',
    number: 64,
    tier: 'Intermediate',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    topic: 'Wittgenstein: Ostensive Teaching vs. Naming Foundation',
    sourceAnchor: 'Ludwig Wittgenstein, Philosophical Investigations (1953), §§1–2, 27–32',
    stem: 'Why does Wittgenstein remark in Philosophical Investigations §32 that Augustine describes language learning "as if the child came into a strange country and did not understand the language of the country; that is, as if it already had a language, only not this one"?',
    options: [
      'Because Augustine thought children innately speak ancient Latin before birth',
      'Because first-language acquisition requires reading formal logic textbooks first',
      'Because adults should never point at physical objects when teaching infants to speak',
      'Because pointing to an object ("ostensive definition") can only teach a word’s meaning if the learner already grasps the practical grammatical role—whether pointing indicates shape, color, count, or kind',
    ],
    correctIndex: 3,
    correctExplanation:
      'In §§27–32, Wittgenstein shows that pure pointing ("That is called *two*" while pointing at two nuts) is inherently ambiguous unless the learner already commands the "post" in the language-game where number-words, color-words, or shape-words belong.',
    teachingTakeaway:
      'Ostensive definition presupposes knowing *what kind of word* is being taught; pointing cannot bootstrap language from scratch.',
    distractorAnalysis: {
      0: {
        trapName: 'Nativist Literalism',
        whyTempting: 'Reads "already had a language" literally as innate Latin.',
        refutation: 'Wittgenstein is criticizing the *conceptual presupposition* of Augustine’s picture (implicitly assuming a private pre-linguistic Fodorian "language of thought").',
      },
      1: {
        trapName: 'Logicist Inversion',
        whyTempting: 'Wittgenstein began with logic in the Tractatus.',
        refutation: 'Later Wittgenstein holds everyday training in forms of life precedes formal symbolic logic.',
      },
      2: {
        trapName: 'Pedagogical Prohibition Error',
        whyTempting: 'Confuses critique of philosophical theory with parenting advice.',
        refutation: 'Wittgenstein happily acknowledges "ostensive *teaching*" works in practice through shared training, rejecting only the foundationalist theory of pure ostensive definition.',
      },
    },
  },
  {
    id: 'rec-q065',
    number: 65,
    tier: 'Intermediate',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    topic: 'Putnam: Division of Linguistic Labor',
    sourceAnchor: 'Hilary Putnam, "The Meaning of \'Meaning\'" (1975)',
    stem: 'What phenomenon does Hilary Putnam identify under the phrase "the division of linguistic labor" in "The Meaning of \'Meaning\'" (1975)?',
    options: [
      'Translators charging higher fees for scientific papers than for poetry',
      'Each brain hemisphere independently storing verbs versus nouns',
      'Ordinary speakers can use natural-kind terms like "gold" or "elm" with exact reference because a subset of experts in the linguistic community possesses reliable criteria to identify them',
      'Every speaker must personally master molecular chemistry before using the word "water"',
    ],
    correctIndex: 2,
    correctExplanation:
      'Putnam observes that he himself cannot tell an elm from a beech, yet his term "elm" still has the same extension as a botanist’s because linguistic reference is a *structured social cooperation* relying on expert verification.',
    teachingTakeaway:
      'You don’t need a microscope to refer to gold: linguistic communities outsource verification criteria to experts.',
    distractorAnalysis: {
      0: {
        trapName: 'Economic Literalism',
        whyTempting: 'Uses Adam Smith’s phrase "division of labor."',
        refutation: 'Putnam borrows the economic metaphor specifically to explain semantic reference across ordinary speakers and specialists.',
      },
      1: {
        trapName: 'Neurolinguistic Misplacement',
        whyTempting: 'Hemispheric specialization is real neuroscience.',
        refutation: 'Putnam’s thesis is socio-semantic ("anti-individualism"), not neuroanatomical.',
      },
      3: {
        trapName: 'Epistemic Individualism Error',
        whyTempting: 'Fregean internalism implies each speaker grasps the criterion fixes reference.',
        refutation: 'Putnam introduces the division of linguistic labor specifically to *refute* the requirement that every competent speaker know identifying scientific tests.',
      },
    },
  },
  {
    id: 'rec-q066',
    number: 66,
    tier: 'Intermediate',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    topic: 'Grice: Conventional vs. Conversational Implicature',
    sourceAnchor: 'H.P. Grice, "Logic and Conversation" (1975) & "Further Notes on Logic and Conversation" (1978)',
    stem: 'Which diagnostic test separates a *conversational* implicature from a *conventional* implicature (like the contrast implied by "but" in "She is poor but honest")?',
    options: [
      'Conventional implicatures always violate the Maxim of Quality',
      'Conventional implicatures can be cancelled smoothly in the next clause without oddity',
      'Conversational implicatures are strictly determined by dictionary grammar alone',
      'Conversational implicatures are *cancellable* without contradiction and *non-detachable* under paraphrase, whereas conventional implicatures are attached to the specific word and cannot be cancelled cleanly',
    ],
    correctIndex: 3,
    correctExplanation:
      'You can cancel a conversational implicature ("He has two children—in fact, three") and it persists if you rephrase the sentence; by contrast, "She is poor *but* honest, though I imply no contrast" sounds incoherent, and replacing *but* with *and* detaches the contrast.',
    teachingTakeaway:
      'Conversational = cancellable + non-detachable (context-driven); Conventional ("but", "therefore") = non-cancellable + word-attached.',
    distractorAnalysis: {
      0: {
        trapName: 'Maxim Mismatch',
        whyTempting: 'Quality requires truthfulness.',
        refutation: 'Conventional implicatures stem from lexical convention, not maxim flouting.',
      },
      1: {
        trapName: 'Test Inversion',
        whyTempting: 'Both involve pragmatic/non-truth-conditional layers of meaning.',
        refutation: 'It is *conversational* implicatures that are cleanly cancellable; trying to cancel "but" creates semantic dissonance.',
      },
      2: {
        trapName: 'Semantic-Pragmatic Swap',
        whyTempting: 'Confuses conventional word meaning with conversational inference.',
        refutation: 'Dictionary conventions govern *conventional* implicatures, whereas cooperative maxims drive *conversational* implicatures.',
      },
    },
  },
  {
    id: 'rec-q067',
    number: 67,
    tier: 'Intermediate',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    topic: 'Nagel: Four Varieties of Moral Luck',
    sourceAnchor: 'Thomas Nagel, "Moral Luck" (1979), in Mortal Questions',
    stem: 'In Thomas Nagel’s taxonomy of moral luck, what distinguishes "circumstantial luck" from "resultant luck"?',
    options: [
      'Resultant luck concerns the biological genes one inherits, while circumstantial luck concerns whether a bullet hits a bird instead of a pedestrian',
      'Nagel claims circumstantial luck eliminates all human moral responsibility entirely',
      'Circumstantial luck applies only to utilitarianism, while resultant luck applies only to virtue ethics',
      'Circumstantial luck concerns the moral tests and situations one happens to face (e.g., living in peaceful 1930s Argentina vs. Nazi Germany), whereas resultant luck concerns how one’s actions actually turn out (e.g., whether a drunk driver happens to hit a child)',
    ],
    correctIndex: 3,
    correctExplanation:
      'Nagel divides moral luck into four domains: *resultant* (outcomes of actions), *circumstantial* (problems and temptations faced), *constitutive* (temperament and character), and *causal* (antecedent conditions determining one’s choices).',
    teachingTakeaway:
      'Circumstantial = *which* moral test life hands you; Resultant = *what outcome* actually occurs after you act.',
    distractorAnalysis: {
      0: {
        trapName: 'Taxonomic Scramble',
        whyTempting: 'Uses Nagel’s four categories in jumbled pairs.',
        refutation: 'Inherited genes/temperament belong to *constitutive* luck, and the bullet’s trajectory is *resultant* luck.',
      },
      1: {
        trapName: 'Hard-Skeptical Collapse',
        whyTempting: 'Nagel notes moral luck shrinks pure control to a "dimensionless point."',
        refutation: 'Nagel presents an unresolved *antinomy* between internal agency and external luck rather than dismissing moral judgment altogether.',
      },
      2: {
        trapName: 'Framework Restriction',
        whyTempting: 'Consequentialism emphasizes results.',
        refutation: 'Nagel’s paradox specifically exposes how *Kantian* anti-luck intuition clashes with ordinary moral blame across all frameworks.',
      },
    },
  },
  {
    id: 'rec-q068',
    number: 68,
    tier: 'Intermediate',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    topic: 'Williams: Integrity & Utilitarian Negative Responsibility',
    sourceAnchor: 'Bernard Williams, "A Critique of Utilitarianism" (1973)',
    stem: 'Why does Bernard Williams invoke the cases of "George the chemist" and "Jim and the Indians" against act-utilitarianism?',
    options: [
      'To prove that saving nineteen lives is always morally forbidden under any ethical code',
      'To demonstrate that chemists should refuse all government employment',
      'To endorse divine-command ethics over secular reasoning',
      'To argue that utilitarianism relies on "negative responsibility" (treating what I allow another tyrant to do as my own action), thereby alienating agents from their deepest ground projects and personal integrity',
    ],
    correctIndex: 3,
    correctExplanation:
      'Williams notes that utilitarianism makes an agent equally responsible for outcomes they fail to prevent via others’ evil plans—flattening moral agency into an impersonal utility-clearinghouse and crowding out the personal integrity grounded in one’s commitments.',
    teachingTakeaway:
      'Negative responsibility turns you into an instrument of other people’s projects, severing action from personal integrity.',
    distractorAnalysis: {
      0: {
        trapName: 'Absolutist Misreading',
        whyTempting: 'Williams critiques utilitarian calculation in Jim’s case.',
        refutation: 'Williams actually allows Jim *might* rightly shoot one to save nineteen; his critique targets utilitarianism’s failure to register the *moral tragedy* and integrity cost.',
      },
      1: {
        trapName: 'Literal Vocational Drift',
        whyTempting: 'George turns down biological-weapons research.',
        refutation: 'The case illustrates a structural problem in moral philosophy, not a career guide for chemists.',
      },
      2: {
        trapName: 'Theological Insertion',
        whyTempting: 'Pacifism or integrity can have religious resonance.',
        refutation: 'Williams is a thoroughly secular neo-Humean/Aristotelian critic.',
      },
    },
  },
  {
    id: 'rec-q069',
    number: 69,
    tier: 'Intermediate',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    topic: 'Sen: Capabilities vs. Functionings & Resource Fetishism',
    sourceAnchor: 'Amartya Sen, Development as Freedom (1999), Chs. 3–4',
    stem: 'Why does Amartya Sen distinguish "capabilities" from both "functionings" and Rawlsian "primary goods" (like income or wealth)?',
    options: [
      'Capabilities ignore physical disability and nutritional differences completely',
      'Primary goods automatically produce identical real freedoms regardless of social or bodily variation',
      'Sen defines capabilities purely as subjective hedonic pleasure scores',
      'Functionings are what a person actually achieves (e.g., not eating), whereas capability tracks real substantive freedom to achieve valuable states—accounting for conversion factors and distinguishing a fasting monk from a starving peasant',
    ],
    correctIndex: 3,
    correctExplanation:
      'Two people holding identical primary goods (a bicycle or a bowl of rice) may differ dramatically in what they can actually be or do due to personal, environmental, or social conversion factors; likewise, a fasting monk and starving peasant share a functioning (starving) while having opposite capabilities.',
    teachingTakeaway:
      'Fasting monk vs. starving peasant: identical *functioning*, opposite *capability* (freedom). Primary goods ignore conversion factors.',
    distractorAnalysis: {
      0: {
        trapName: 'Inverse Critique',
        whyTempting: 'Rawls’s primary-goods approach faces the disability critique.',
        refutation: 'Sen introduced capabilities *specifically to handle* physical disabilities, metabolism, and social obstacles.',
      },
      1: {
        trapName: 'Resource Fetishism Trap',
        whyTempting: 'Income is easy to measure across states.',
        refutation: 'Sen calls focusing solely on goods without conversion factors "commodity fetishism."',
      },
      2: {
        trapName: 'Welfarist Collapse',
        whyTempting: 'Wellbeing metrics often measure utility.',
        refutation: 'Sen explicitly rejects utilitarian welfarism because oppressed people develop "adaptive preferences" reconciling themselves to deprivation.',
      },
    },
  },
  {
    id: 'rec-q070',
    number: 70,
    tier: 'Intermediate',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    topic: 'Fraser: Subaltern Counterpublics',
    sourceAnchor: 'Nancy Fraser, "Rethinking the Public Sphere" (1990)',
    stem: 'How does Nancy Fraser critique Jürgen Habermas’s early historical model of a single "bourgeois public sphere"?',
    options: [
      'By arguing that newspapers and coffeehouses never existed in 18th-century Europe',
      'By demanding that the state ban all minority political groups from speaking publicly',
      'By showing that pretending status inequalities are "bracketed" inside one unified arena masks informal exclusions, whereas marginalized groups advance democracy by forming "subaltern counterpublics"',
      'By insisting that private household economies should be exempt from moral critique',
    ],
    correctIndex: 2,
    correctExplanation:
      'Fraser shows that non-bourgeois, feminist, worker, and racialized groups historically needed parallel discursive arenas—*subaltern counterpublics*—to invent counter-discourses (like "date rape" or "double shift") before contesting dominant publics.',
    teachingTakeaway:
      'Bracketing inequality inside one arena often silences outsiders; democracy thrives via competing *subaltern counterpublics*.',
    distractorAnalysis: {
      0: {
        trapName: 'Historical Denial Error',
        whyTempting: 'Fraser challenges Habermas’s idealization.',
        refutation: 'Fraser accepts the historical existence of bourgeois coffeehouse publics while exposing their gender and class exclusions.',
      },
      1: {
        trapName: 'Authoritarian Reversal',
        whyTempting: 'Fragmentation is sometimes feared.',
        refutation: 'Fraser views counterpublics as vital *emancipatory* engines of wider public contestation, not anti-democratic enclaves.',
      },
      3: {
        trapName: 'Public/Private Boundary Retention',
        whyTempting: 'Classical liberalism shields the domestic sphere.',
        refutation: 'Fraser explicitly attacks rigid bourgeois exclusions of "domestic" issues like childcare and domestic violence from public debate.',
      },
    },
  },
  {
    id: 'rec-q071',
    number: 71,
    tier: 'Intermediate',
    subfield: 'Genealogy, Deconstruction & Feminist Performativity',
    topic: 'Derrida: Différance & Logocentrism',
    sourceAnchor: 'Jacques Derrida, "Différance" (1968) & Of Grammatology (1967)',
    stem: 'Why does Jacques Derrida replace the standard French vowel in "différence" with an "a" to coin "différance"?',
    options: [
      'To prove that spoken French pronunciation is logically superior to silent written marks',
      'To revive medieval Latin spelling conventions in modern linguistics',
      'To unite spatial *differing* (signs referring via difference from other signs) and temporal *deferring* (postponement of pure presence) in a graphic mark inaudible in speech, challenging phonocentrism',
      'To show that every word possesses one eternal self-present essence',
    ],
    correctIndex: 2,
    correctExplanation:
      'In French, *différence* and *différance* sound identical aloud; the silent "a" can only be read in writing, dramatizing Derrida’s dual point that meaning arises through endless differential *spacing* and temporal *deferral* rather than pure self-present spoken meaning.',
    teachingTakeaway:
      'Silent "a" = visible only in writing; *différance* = spatial differing + temporal deferring that precedes pure presence.',
    distractorAnalysis: {
      0: {
        trapName: 'Phonocentric Reversal',
        whyTempting: 'Mentions spoken French vs. writing.',
        refutation: 'Derrida deliberately *subverts* phonocentrism (the privileging of living voice over dead writing) via the inaudible "a."',
      },
      1: {
        trapName: 'Etymological Misdirection',
        whyTempting: 'Derrida traces Greek and Latin roots carefully.',
        refutation: 'The "-ance" form echoes active/passive middle-voice participles (*differing/deferred*), not medieval restoration.',
      },
      3: {
        trapName: 'Logocentric Inversion',
        whyTempting: 'Traditional metaphysics seeks self-present essence.',
        refutation: 'Derrida coins *différance* explicitly to dismantle the metaphysics of presence (logocentrism).',
      },
    },
  },
  {
    id: 'rec-q072',
    number: 72,
    tier: 'Intermediate',
    subfield: 'Genealogy, Deconstruction & Feminist Performativity',
    topic: 'Haslanger: Conceptual, Descriptive & Ameliorative Projects',
    sourceAnchor: 'Sally Haslanger, "Gender and Race: (What) Are They?" (Noûs, 2000)',
    stem: 'What distinguishes Sally Haslanger’s "ameliorative" approach to defining terms like *woman* or *race* from purely conceptual or descriptive approaches?',
    options: [
      'Ameliorative inquiry rejects all real-world social patterns as pure illusions',
      'Ameliorative inquiry asks strictly what dictionaries currently list under those words',
      'Ameliorative inquiry asks what concept *ought* to do the work for us—engineering definitions around structural subordination and privilege to advance anti-oppressive political goals',
      'Ameliorative inquiry seeks hidden biological chromosomes determining social roles',
    ],
    correctIndex: 2,
    correctExplanation:
      'While conceptual inquiry maps ordinary intuitions and descriptive inquiry tracks objective natural/social kinds currently picked out, Haslanger’s ameliorative project asks what purposes the category should serve in resisting injustice, defining gender and race via structural hierarchy.',
    teachingTakeaway:
      'Conceptual = what we currently mean; Descriptive = what kinds we track; Ameliorative = what concept best serves justice.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Realist Confabulation',
        whyTempting: 'Social construction is often misread as "unreal."',
        refutation: 'Haslanger’s *Resisting Reality* argues social structures of race and gender are robustly real and causally potent.',
      },
      1: {
        trapName: 'Conceptual-Project Swap',
        whyTempting: 'Dictionaries track ordinary conceptual usage.',
        refutation: 'Mapping ordinary usage belongs to the *conceptual* project, not Haslanger’s normative *ameliorative* intervention.',
      },
      3: {
        trapName: 'Bio-Essentialist Inversion',
        whyTempting: 'Haslanger’s definitions mention "observed or imagined bodily features."',
        refutation: 'She treats bodily markers purely as *social sorting cues* used to assign subordinate/privileged roles, rejecting biological essences.',
      },
    },
  },
  {
    id: 'rec-q073',
    number: 73,
    tier: 'Intermediate',
    subfield: 'Analytic Metaphysics, Modality & Post-Analytic Synthesis',
    topic: 'Lewis: Indexicality of "Actual" & Modal Realism',
    sourceAnchor: 'David K. Lewis, On the Plurality of Worlds (1986), Ch. 1',
    stem: 'In David Lewis’s Modal Realism, what does it mean to say that the word "actual" is an *indexical* term like "here" or "now"?',
    options: [
      'Other possible worlds are merely abstract linguistic fictions inside our minds',
      'Only our single universe possesses concrete spatiotemporal matter',
      'Every concrete possible world is equally real; "actual" simply picks out whichever world the speaker happens to inhabit, just as "here" picks out the speaker’s location',
      'It is impossible to refer to counterfactual events using modal operators',
    ],
    correctIndex: 2,
    correctExplanation:
      'For Lewis, possible worlds are concrete, spatiotemporally isolated universes as real as ours. Calling our world "actual" carries no ontological privilege over unactualized worlds—inhabitants of another concrete world truthfully call *their* world actual.',
    teachingTakeaway:
      'For Lewis, "actual" works like "here" or "I"—an indexical perspective marker, not an ontological badge of extra reality.',
    distractorAnalysis: {
      0: {
        trapName: 'Ersatzist Assimilation',
        whyTempting: 'Most modal metaphysicians (Plantinga, Stalnaker, Kripke) treat worlds as abstract.',
        refutation: 'Lewis explicitly rejects "ersatz modal realism," defending genuine concrete worlds ("philosophers’ paradise").',
      },
      1: {
        trapName: 'Actualist Collapse',
        whyTempting: 'Common sense restricts concrete existence to one cosmos.',
        refutation: 'Restricting concrete existence to our world is *actualism*, the exact doctrine Lewis denies.',
      },
      3: {
        trapName: 'Quinean Skepticism Trap',
        whyTempting: 'Quine doubted modal talk.',
        refutation: 'Lewis reduces modal operators ("possibly," "necessarily") cleanly to ordinary first-order quantification over concrete worlds.',
      },
    },
  },

  // ==================== SET II: ADVANCED (Q74-Q87) ====================
  {
    id: 'rec-q074',
    number: 74,
    tier: 'Advanced',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    topic: 'Brandom: Inferentialism & The Parrot Contrast',
    sourceAnchor: 'Robert B. Brandom, Articulating Reasons (2000), Chs. 1–2',
    stem: 'Why does Robert Brandom insist that a parrot trained to squawk "That’s red!" reliably in the presence of red tiles does not possess the concept *red*?',
    options: [
      'Because parrots lack auditory vocal cords capable of human pronunciation',
      'Because color predicates do not refer to anything in physical reality',
      'Because conceptual grasp requires not merely a reliable differential responsive disposition, but knowing one’s way around the *space of reasons*—acknowledging what follows from and is incompatible with redness',
      'Because observational claims require non-conceptual Russellian sense-data first',
    ],
    correctIndex: 2,
    correctExplanation:
      'For Brandom, reliable causal classification (shared by thermostats, landmines, and parrots) is necessary but insufficient for sapient concept-use; understanding "That’s red" requires mastering material inferences (red → colored, red → not green) in the game of giving and asking for reasons.',
    teachingTakeaway:
      'Parrots have reliable stimulus-response dispositions; persons track inferential commitments and material incompatibilities.',
    distractorAnalysis: {
      0: {
        trapName: 'Biological Literalism',
        whyTempting: 'Uses an animal example.',
        refutation: 'Brandom grants *ex hypothesi* that the parrot vocalizes the exact English sounds reliably.',
      },
      1: {
        trapName: 'Metaphysical Eliminativism',
        whyTempting: 'Color ontology is debated elsewhere.',
        refutation: 'Brandom’s point concerns semantic *inferential articulation*, not denying color properties.',
      },
      3: {
        trapName: 'Givenness Relapse',
        whyTempting: 'Both discuss direct perceptual reporting.',
        refutation: 'Brandom is a strict Pittsburgh-School Sellarsian who rejects the non-conceptual Myth of the Given.',
      },
    },
  },
  {
    id: 'rec-q075',
    number: 75,
    tier: 'Advanced',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    topic: 'McDowell: Disjunctivism vs. Highest Common Factor',
    sourceAnchor: 'John McDowell, "Criteria, Defeasibility, and Knowledge" (1982); Mind and World (1994)',
    stem: 'What is John McDowell’s "disjunctivist" objection to the traditional Argument from Illusion in philosophy of perception?',
    options: [
      'He accepts that hallucinations and genuine perceptions share an identical inner mental state ("highest common factor") that mediates external contact',
      'He denies that hallucinations or visual illusions ever occur to healthy humans',
      'He rejects the "highest common factor" assumption, arguing an appearance is either a genuine world-involving *seeing-that-p* or a mere *seeming-that-p*—two fundamentally distinct kinds of state',
      'He reduces perception to subconscious unconscious statistical computation',
    ],
    correctIndex: 2,
    correctExplanation:
      'Traditional empiricists infer from indistinguishable illusions that veridical seeing only gives an inner "appearance" identical to hallucination. McDowell counters with a disjunction: *either* one has direct openness to the worldly fact itself *or* one merely seems to, blocking the epistemic veil.',
    teachingTakeaway:
      'No "highest common factor": veridical perception reaches all the way to the fact itself, rather than stopping at an inner screen.',
    distractorAnalysis: {
      0: {
        trapName: 'Cartesian Veil Assimilation',
        whyTempting: '"Highest common factor" is McDowell’s signature phrase.',
        refutation: 'McDowell coined "highest common factor" specifically to *name and refute* the internalist premise he rejects.',
      },
      1: {
        trapName: 'Empirical Denial Error',
        whyTempting: 'Disjunctivism challenges the Argument from Illusion.',
        refutation: 'Disjunctivism grants indistinguishable hallucinations happen; it denies they share the same metaphysical nature as genuine perception.',
      },
      3: {
        trapName: 'Subpersonal Cognitive Drift',
        whyTempting: 'Predictive processing models are popular in cognitive science.',
        refutation: 'McDowell operates at the personal-level space of reasons, distinguishing rational openness from subpersonal mechanics.',
      },
    },
  },
  {
    id: 'rec-q076',
    number: 76,
    tier: 'Advanced',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    topic: 'Burge: Social Externalism ("Arthritis" Thought Experiment)',
    sourceAnchor: 'Tyler Burge, "Individualism and the Mental" (Midwest Studies in Philosophy, 1979)',
    stem: 'How does Tyler Burge’s "arthritis" thought experiment extend semantic externalism beyond Putnam’s Twin Earth natural-kind cases?',
    options: [
      'It rescues Cartesian individualism by locking all concepts strictly inside the skull',
      'It proves that medical doctors deliberately invent false diagnoses to confuse patients',
      'It demonstrates that pain sensations cannot be felt in human thigh muscles',
      'It shows that even holding an agent’s internal physical body, sensations, and behavioral history completely fixed, counterfactual changes in *social linguistic conventions* alter the content of the agent’s *de dicto* beliefs',
    ],
    correctIndex: 3,
    correctExplanation:
      'A patient believes he has "arthritis in his thigh." On Earth, English restricts *arthritis* to joints, so his belief is false; in a counterfactual community identical internally to his own history where doctors use "arthritis" for all rheumatoid ailments including thighs, the exact same molecule-for-molecule person holds a *different*, true belief about "tharthritis."',
    teachingTakeaway:
      'Putnam = physical-environment externalism (H₂O/XYZ); Burge = *social-community* externalism (even incomplete mastery defers to community norms).',
    distractorAnalysis: {
      0: {
        trapName: 'Individualist Reversal',
        whyTempting: 'The paper is titled "Individualism and the Mental."',
        refutation: 'Burge’s entire essay is the landmark *refutation* of mental individualism.',
      },
      1: {
        trapName: 'Cynical Narrative Distortion',
        whyTempting: 'The patient argues with a doctor.',
        refutation: 'The doctor simply corrects the patient’s misunderstanding of standard English medical usage.',
      },
      2: {
        trapName: 'Medical Literalism',
        whyTempting: 'Arthritis literally affects joints, not thighs.',
        refutation: 'That factual restriction is merely the setup exposing how community semantic standards individuate mental content.',
      },
    },
  },
  {
    id: 'rec-q077',
    number: 77,
    tier: 'Advanced',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    topic: 'Kripke: Gödel/Schmidt & Modal Arguments vs. Descriptivism',
    sourceAnchor: 'Saul Kripke, Naming and Necessity (1980), Lecture II',
    stem: 'What distinct weakness in descriptivist theories of proper names is exposed by Kripke’s "Gödel / Schmidt" case compared with his *modal* argument ("Aristotle might not have taught Alexander")?',
    options: [
      'Gödel/Schmidt addresses only definite descriptions inside modal necessity operators',
      'Gödel/Schmidt proves that mathematical theorems do not actually exist',
      'The modal argument proves names are non-rigid descriptions',
      'Gödel/Schmidt attacks the *semantic/epistemic* claim that the associated description fixes the *actual* referent—showing we still refer to Gödel even if someone else (Schmidt) actually wrote the Incompleteness Theorem',
    ],
    correctIndex: 3,
    correctExplanation:
      'The *modal* argument shows descriptions fail in counterfactual worlds (Aristotle still exists if he never taught Alexander). The *semantic* Gödel/Schmidt argument shows descriptivism fails even in the *actual* world: if the only thing you know about "Gödel" is "prover of incompleteness" and a man named Schmidt actually wrote it while Gödel stole the manuscript, you still refer to Gödel, not Schmidt!',
    teachingTakeaway:
      'Modal argument = counterfactual mismatch ("what if Aristotle stayed a carpenter?"); Semantic argument = actual-world mismatch (Gödel vs. Schmidt).',
    distractorAnalysis: {
      0: {
        trapName: 'Argument Conflation',
        whyTempting: 'Both target Frege-Russell descriptivism.',
        refutation: 'The Gödel/Schmidt story tests *actual* reference determination (even outside modal contexts), targeting Searle/Strawson-style actual reference-fixing.',
      },
      1: {
        trapName: 'Math Ontology Drift',
        whyTempting: 'Mentions the Incompleteness Theorem.',
        refutation: 'The mathematical theorem is pure backdrop for testing how proper names pick out their bearers.',
      },
      2: {
        trapName: 'Rigidity Inversion',
        whyTempting: 'Names and descriptions are both discussed.',
        refutation: 'Kripke’s modal argument proves proper names *are* rigid designators while descriptions typically are not.',
      },
    },
  },
  {
    id: 'rec-q078',
    number: 78,
    tier: 'Advanced',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    topic: 'Donnellan vs. Kripke on Referential Descriptions',
    sourceAnchor: 'Keith Donnellan (1966); Saul Kripke, "Speaker’s Reference and Semantic Reference" (1977)',
    stem: 'How does Saul Kripke argue in 1977 that Keith Donnellan’s "referential vs. attributive" distinction does not actually refute Russell’s semantic Theory of Descriptions?',
    options: [
      'By denying that speakers ever successfully communicate while misdescribing someone ("the man drinking a martini")',
      'By separating *semantic reference* (fixed by linguistic conventions, matching Russell) from *speaker’s reference* (who the speaker intends to talk about on a specific occasion—a pragmatic Gricean phenomenon occurring even with proper names)',
      'By claiming that all definite descriptions are rigid designators',
      'By adopting Strawson’s truth-value gap account wholesale',
    ],
    correctIndex: 1,
    correctExplanation:
      'Kripke shows that even in a hypothetical language explicitly stipulated to be strictly Russellian, speakers would still use descriptions pragmatically to draw a hearer’s attention to an object in view—just as someone mistaking Smith for Jones uses "Jones is raking leaves" while intending Smith (speaker’s reference ≠ semantic reference).',
    teachingTakeaway:
      'Kripke’s pragmatic defense of Russell: Donnellan discovered *speaker’s reference* diverging from *semantic reference*, not a semantic ambiguity in "the."',
    distractorAnalysis: {
      0: {
        trapName: 'Pragmatic Denial Error',
        whyTempting: 'Kripke defends Russell against Donnellan.',
        refutation: 'Kripke explicitly affirms Donnellan’s real-world communicative observations—he disagrees only about whether they belong to *semantics* or *pragmatics*.',
      },
      2: {
        trapName: 'Universal Rigidity Error',
        whyTempting: 'Kripke invented rigid designation.',
        refutation: 'Kripke insists definite descriptions (unless explicitly rigidified with "actual") remain non-rigid.',
      },
      3: {
        trapName: 'Strawsonian Misattribution',
        whyTempting: 'Strawson also wrote on definite descriptions.',
        refutation: 'Kripke defends *Russell* against Strawson and Donnellan regarding semantic truth-conditions of descriptions.',
      },
    },
  },
  {
    id: 'rec-q079',
    number: 79,
    tier: 'Advanced',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    topic: 'Anscombe: Practical Knowledge & Direction of Fit',
    sourceAnchor: 'G.E.M. Anscombe, Intention (1957), §§32–48',
    stem: 'Why does G.E.M. Anscombe compare a shopper’s grocery list with a shadowing detective’s inventory list in Intention (§32)?',
    options: [
      'To prove that shoppers always have worse memory than private detectives',
      'To illustrate opposing "directions of fit": if the cart mismatches the shopper’s list, the mistake lies in the *performance* (action), whereas if it mismatches the detective’s list, the mistake lies in the detective’s *record* (observational belief)',
      'To argue that intentional action requires consulting a written list before moving any muscle',
      'To show that detective work is morally inferior to household errands',
    ],
    correctIndex: 1,
    correctExplanation:
      'Anscombe uses the twin lists to clarify practical knowledge: observational knowledge takes its truth from matching already-existing facts (world-to-mind failure = false report), whereas practical knowledge is "the cause of what it understands"—when action deviates from the intention, the error is in the *doing*, not the list.',
    teachingTakeaway:
      'Detective list = observational knowledge (mind must fit world); Shopping list = practical knowledge (action must fit intention).',
    distractorAnalysis: {
      0: {
        trapName: 'Psychological Literalism',
        whyTempting: 'Focuses on list accuracy.',
        refutation: 'The contrast is structural and logical ("where does the mistake lie?"), not about empirical memory reliability.',
      },
      2: {
        trapName: 'Over-Intellectualist Reading',
        whyTempting: 'Explicit checklists seem deliberate.',
        refutation: 'Anscombe stresses most intentional actions occur fluidly without inner monologues or written checklists.',
      },
      3: {
        trapName: 'Ethical Misdirection',
        whyTempting: 'Anscombe also transformed moral philosophy in 1958.',
        refutation: 'Intention §32 belongs strictly to action theory and philosophy of mind.',
      },
    },
  },
  {
    id: 'rec-q080',
    number: 80,
    tier: 'Advanced',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    topic: 'Fischer & Ravizza: Guidance Control & Reasons-Responsiveness',
    sourceAnchor: 'John Martin Fischer & Mark Ravizza, Responsibility and Control (1998), Chs. 2–3',
    stem: 'In Fischer and Ravizza’s semicompatibilism, why is *moderate* reasons-responsiveness (regular receptivity + weak reactivity) required for moral responsibility rather than *strong* reasons-responsiveness?',
    options: [
      'Because Fischer and Ravizza argue nobody is ever responsible unless determinism is false',
      'Because humans have zero capacity to recognize moral reasons at all',
      'Because *regulative control* (alternative possibilities) automatically guarantees infinite reactivity',
      'Because weak-willed (akractic) agents who clearly recognize sufficient moral reasons yet fail to act on them can still be morally blameworthy—requiring *strong* reactivity would absurdly excuse every wrongdoer!',
    ],
    correctIndex: 3,
    correctExplanation:
      'If blame required *strong* reactivity (always reacting to any sufficient reason), then anyone acting wrongly against a sufficient reason wouldn’t be reasons-responsive and could never be blamed! Instead, *moderate* reasons-responsiveness requires a coherent pattern of *recognizing* reasons (regular receptivity) plus *at least some possible scenario* where the mechanism reacts to a sufficient reason (weak reactivity).',
    teachingTakeaway:
      'Requiring strong reactivity makes blame impossible for akrasia; *weak reactivity + regular receptivity* captures accountable guidance control.',
    distractorAnalysis: {
      0: {
        trapName: 'Incompatibilist Inversion',
        whyTempting: 'Frankfurt cases test determinism.',
        refutation: 'Semicompatibilism is specifically designed to *affirm* moral responsibility even if causal determinism holds.',
      },
      1: {
        trapName: 'A-Rationalist Error',
        whyTempting: 'Contrasts strong vs. weak.',
        refutation: 'Fischer and Ravizza still insist on *regular receptivity*—the agent’s mechanism must follow an intelligible pattern of recognizing reasons.',
      },
      2: {
        trapName: 'Control-Type Swap',
        whyTempting: 'Confuses regulative and guidance control.',
        refutation: 'Semicompatibilism abandons *regulative* control (two-way alternatives) while anchoring responsibility strictly in *guidance* control.',
      },
    },
  },
  {
    id: 'rec-q081',
    number: 81,
    tier: 'Advanced',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    topic: 'Parfit: Bias Toward the Future & Self-Interest Theory',
    sourceAnchor: 'Derek Parfit, Reasons and Persons (1984), Ch. 8 ("Different Attitudes to Time")',
    stem: 'What does Derek Parfit’s thought experiment "My Past or Future Operations" (waking with amnesia and learning you had either a 10-hour agonizing operation yesterday or face a 1-hour painful operation later today) reveal?',
    options: [
      'That Self-Interest Theory (S) requires valuing present pleasures infinitely more than tomorrow’s welfare',
      'That memory loss destroys personal identity completely according to Non-Reductionism',
      'That physical pain loses all sensory intensity if experienced before noon',
      'That human beings strongly prefer past agony to much shorter future pain—a temporally asymmetric "bias toward the future" that Parfit questions whether it is truly rational',
    ],
    correctIndex: 3,
    correctExplanation:
      'Most people feel intense relief upon learning the 10-hour agony happened yesterday rather than facing 1 hour of pain tonight. Parfit argues this deep asymmetry toward past vs. future suffering reveals an irrational temporal bias—one that weakens dread of death when viewed symmetrically.',
    teachingTakeaway:
      'Past vs. future agony asymmetry exposes our non-neutral bias toward the future—and challenges whether temporal location alone justifies fear.',
    distractorAnalysis: {
      0: {
        trapName: 'Present-Aim (P) vs. S Swap',
        whyTempting: 'Ch. 6–8 analyze Present-Aim vs. Self-Interest Theory.',
        refutation: 'Self-Interest Theory (S) is strictly *temporally neutral* across one’s whole life; valuing *now* exclusively belongs to extreme *Present-Aim* bias.',
      },
      1: {
        trapName: 'Memory-Criterion Confusion',
        whyTempting: 'The thought experiment stipulates temporary hospital amnesia.',
        refutation: 'Amnesia is merely a narrative device so you don’t already know which operation was yours; identity isn’t broken.',
      },
      2: {
        trapName: 'Clock-Time Absurdity',
        whyTempting: 'Playful misreading of temporal asymmetry.',
        refutation: 'The bias tracks the *past-vs-future* tensed perspective relative to now, not time of day.',
      },
    },
  },
  {
    id: 'rec-q082',
    number: 82,
    tier: 'Advanced',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    topic: 'Rawls: Overlapping Consensus vs. Modus Vivendi',
    sourceAnchor: 'John Rawls, Political Liberalism (1993), Lecture IV',
    stem: 'In John Rawls’s Political Liberalism (1993), how does an "overlapping consensus" differ from a mere "modus vivendi"?',
    options: [
      'A modus vivendi is permanently immune to power shifts, whereas an overlapping consensus collapses whenever elections change',
      'In an overlapping consensus, citizens affirm the political conception on *moral grounds* from within their own comprehensive doctrines—remaining stable even if political power shifts—whereas a modus vivendi is a strategic truce broken once one side gains dominance',
      'An overlapping consensus forces all citizens to convert to secular utilitarianism',
      'A modus vivendi exists only inside international treaties and never domestic politics',
    ],
    correctIndex: 1,
    correctExplanation:
      'Like Catholic and Protestant princes signing the Peace of Augsburg solely because neither could conquer the other, a *modus vivendi* rests on a temporary balance of power. An *overlapping consensus* secures "stability for the right reasons" because diverse faiths and philosophies endorse constitutional justice as genuinely moral.',
    teachingTakeaway:
      'Modus vivendi = fragile ceasefire ("wait till we’re stronger"); Overlapping consensus = shared moral commitment from different worldviews.',
    distractorAnalysis: {
      0: {
        trapName: 'Stability Reversal',
        whyTempting: 'Both terms describe pluralist coexistence.',
        refutation: 'Rawls reverses the stability claim: only an *overlapping consensus* endures across shifts in relative group power.',
      },
      2: {
        trapName: 'Comprehensive Liberalism Trap',
        whyTempting: '1971 Rawls was criticized for leaning on Kantian autonomy.',
        refutation: '1993 Political Liberalism explicitly leaves citizens’ diverse religious and secular doctrines intact.',
      },
      3: {
        trapName: 'Scope Restriction Error',
        whyTempting: '"Modus vivendi" is a classic diplomatic term.',
        refutation: 'Rawls uses it to evaluate *domestic* constitutional stability under reasonable pluralism.',
      },
    },
  },
  {
    id: 'rec-q083',
    number: 83,
    tier: 'Advanced',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    topic: 'Scanlon: Individualist Restriction & Aggregation',
    sourceAnchor: 'T.M. Scanlon, What We Owe to Each Other (1998), Ch. 5',
    stem: 'What does T.M. Scanlon’s "World Cup Transmitter" thought experiment illustrate about contractualism versus utilitarianism?',
    options: [
      'Reasonable rejection permits torturing one innocent person whenever five people would otherwise miss dessert',
      'Contractualism requires maximizing total pleasure whenever over one million viewers benefit',
      'Broadcasting live sports events violates human dignity even when no technician is harmed',
      'Even if millions of television viewers gain mild enjoyment from watching a live match, no principle permitting Jones to suffer excruciating electric shocks inside the broadcast room could survive reasonable rejection—because contractualism forbids aggregating trivial gains to outweigh severe individual burdens',
    ],
    correctIndex: 3,
    correctExplanation:
      'In Scanlon’s "Transmitter Room" case, Jones’s severe agony constitutes an overwhelming personal complaint against any rescue-free broadcast rule, and the "individualist restriction" prevents summing tiny 15-minute entertainment losses across millions of viewers into a super-complaint.',
    teachingTakeaway:
      'Scanlon’s Individualist Restriction compares complaints one-to-one: a million minor inconveniences cannot outweigh one person’s torture.',
    distractorAnalysis: {
      0: {
        trapName: 'Complaint-Weight Reversal',
        whyTempting: 'Reverses the pairwise comparison logic.',
        refutation: 'Torture creates an incomparable moral complaint over missing dessert.',
      },
      1: {
        trapName: 'Utilitarian Inversion',
        whyTempting: 'Millions of small joys easily exceed one agony mathematically.',
        refutation: 'Scanlon designed the case precisely as a reductio against utilitarian interpersonal aggregation.',
      },
      2: {
        trapName: 'Irrelevant Moralism',
        whyTempting: 'Some critics critique mass media.',
        refutation: 'The puzzle turns strictly on Jones’s crushing injury vs. diffuse viewer disappointment.',
      },
    },
  },
  {
    id: 'rec-q084',
    number: 84,
    tier: 'Advanced',
    subfield: 'Genealogy, Deconstruction & Feminist Performativity',
    topic: 'Foucault: Modern "Man" as Empirical-Transcendental Doublet',
    sourceAnchor: 'Michel Foucault, The Order of Things (1966), Chs. 9–10',
    stem: 'What does Michel Foucault mean by concluding The Order of Things (1966) with the famous prophecy that "man would be erased, like a face drawn in sand at the edge of the sea"?',
    options: [
      'Physical humanity will go extinct in a coastal geological flood',
      'The modern epistemological figure of "Man"—simultaneously the empirical object of biology/economics/linguistics and the transcendental source of all knowledge—is a recent historical invention of the post-Kantian *episteme* that may soon dissolve',
      'Renaissance humanism already possessed the modern concept of scientific psychology',
      'Archaeology proves that human beings never possess physical bodies',
    ],
    correctIndex: 1,
    correctExplanation:
      'Foucault shows that Classical thought (Descartes to 18th c.) organized knowledge around transparent representation without "Man" as a finite empirical-transcendental foundation; only around 1800 did the human sciences invent "Man," whose epistemic reign is historically transient.',
    teachingTakeaway:
      '"Death of Man" ≠ extinction of *Homo sapiens*; it announces the end of the Kantian-anthropological subject as knowledge’s sole sovereign anchor.',
    distractorAnalysis: {
      0: {
        trapName: 'Literal Extinction Trap',
        whyTempting: 'Reads "erased" and "sea" physically.',
        refutation: 'Foucault is analyzing historical shifts across archaeological *epistemes*, not predicting biological apocalypse.',
      },
      2: {
        trapName: 'Anachronistic Continuity',
        whyTempting: 'Renaissance thinkers were called "humanists."',
        refutation: 'Foucault argues sharply that the Renaissance *episteme* (resemblance) lacked the modern concept of "Man" as empirical-transcendental doublet.',
      },
      3: {
        trapName: 'Dualist Fabrication',
        whyTempting: 'Focuses on "man" as an abstract concept.',
        refutation: 'Foucault examines life, labor, and language concretely, later placing embodied discipline at the center of genealogy.',
      },
    },
  },
  {
    id: 'rec-q085',
    number: 85,
    tier: 'Advanced',
    subfield: 'Genealogy, Deconstruction & Feminist Performativity',
    topic: 'Butler: Precariousness vs. Precarity & Grievability',
    sourceAnchor: 'Judith Butler, Precarious Life (2004); Frames of War (2009)',
    stem: 'In Judith Butler’s later ethical-political writing (*Frames of War*, 2009), how does "precariousness" differ from "precarity"?',
    options: [
      'Butler claims only citizens inside sovereign nation-states experience precariousness',
      'Precarity is biological mortality shared equally by billionaires and refugees, whereas precariousness is strictly economic unemployment',
      'Both terms refer exclusively to unstable theatrical stage lighting',
      'Precariousness is the universal existential vulnerability of all mortal embodied lives, whereas precarity is the politically induced condition in which certain populations suffer heightened exposure to injury, poverty, and state violence',
    ],
    correctIndex: 3,
    correctExplanation:
      'Butler argues that every human (and non-human) body is ontologically *precarious*—dependent on social support and vulnerable to loss—while political "frames of war" distribute *precarity* unequally and render non-grievable populations invisible as losses.',
    teachingTakeaway:
      'Precariousness = shared mortal interdependence; Precarity = politically rationed vulnerability and unequal grievability.',
    distractorAnalysis: {
      0: {
        trapName: 'Statist Exclusion Error',
        whyTempting: 'Focuses on state protections.',
        refutation: 'Butler explicitly emphasizes stateless, detained, and foreign lives whose precariousness demands global ethical recognition.',
      },
      1: {
        trapName: 'Term Swap',
        whyTempting: 'The two words look nearly identical.',
        refutation: 'Butler reserves *precariousness* for shared existential condition and *precarity* for politicized unequal exposure.',
      },
      2: {
        trapName: 'Performative Stage Caricature',
        whyTempting: 'Projects early drag readings onto late ethics.',
        refutation: '*Precarious Life* and *Frames of War* address post-9/11 war, detention, and non-violence.',
      },
    },
  },
  {
    id: 'rec-q086',
    number: 86,
    tier: 'Advanced',
    subfield: 'Radical Translation, Interpretation & Anti-Skepticism',
    topic: 'Davidson: Principle of Charity (Coherence & Correspondence)',
    sourceAnchor: 'Donald Davidson, "Radical Interpretation" (1973); "A Coherence Theory of Truth and Knowledge" (1983)',
    stem: 'Why does Donald Davidson treat the "Principle of Charity" not as polite benevolence toward foreign speakers, but as an unavoidable transcendental condition for radical interpretation?',
    options: [
      'Because belief and meaning co-vary as two unknowns in one equation—so an interpreter must assume the speaker holds mostly coherent, true beliefs about shared surroundings in order to isolate what their words mean',
      'Because foreign speakers never commit logical mistakes or false empirical claims',
      'Because charity requires interpreters to adopt every religious dogma of the speaker’s culture',
      'Because Davidson agrees with Quine that radical translation proves beliefs are completely untranslatable',
    ],
    correctIndex: 0,
    correctExplanation:
      'If Kurt holds true "Es regnet" when the sky is clear, he could mean "It’s raining" and be mistaken, OR mean something else (like "It’s sunny"). Only by optimizing agreement on obvious environmental truths (Correspondence) and basic logic (Coherence) can an interpreter solve for meaning—making massive error unintelligible.',
    teachingTakeaway:
      'Belief and meaning are two unknowns in one equation: Charity holds truth mostly steady so meaning becomes solvable.',
    distractorAnalysis: {
      1: {
        trapName: 'Infallibilist Overreach',
        whyTempting: 'Maximizing truth sounds like assuming speakers never err.',
        refutation: 'Davidson explicitly affirms local error is common—it only becomes *identifiable* against a massive backdrop of shared true beliefs.',
      },
      2: {
        trapName: 'Cultural Relativism Drift',
        whyTempting: 'Everyday "charity" means sympathetic deference.',
        refutation: 'Davidson applies Charity primarily to shared perceptual conditions and basic coherence, not uncritical endorsement of esoteric dogmas.',
      },
      3: {
        trapName: 'Quine-Davidson Conflation',
        whyTempting: 'Davidson builds directly on Quine’s Word and Object.',
        refutation: 'Davidson turns Quine’s holism *against* conceptual relativism and global untranslatability.',
      },
    },
  },
  {
    id: 'rec-q087',
    number: 87,
    tier: 'Advanced',
    subfield: 'Analytic Metaphysics, Modality & Post-Analytic Synthesis',
    topic: 'Davidson: Actions, Reasons, and Causes & Deviant Chains',
    sourceAnchor: 'Donald Davidson, "Actions, Reasons, and Causes" (1963); "Freedom to Act" (1973)',
    stem: 'How does Donald Davidson refute the Wittgensteinian "logical connection" objection in "Actions, Reasons, and Causes" (1963)—and what new puzzle does he admit remains?',
    options: [
      'He argues causal relations hold between concrete events regardless of how they are described (so logical links between descriptions of a reason and an action don’t bar causal links between the events), though *deviant causal chains* (like the nervous climber dropping the rope) remain a puzzle',
      'He concedes that reasons are purely logical justifications and never causes of bodily behavior',
      'He proves that physical neural events cannot interact with beliefs under any description',
      'He concludes that climbing mountains can never be an intentional action',
    ],
    correctIndex: 0,
    correctExplanation:
      'Neo-Wittgensteinians argued reasons aren’t Humean causes because "desire to turn on the light" is conceptually tied to "turning on the light." Davidson showed causation is extensional between events (not descriptions), yet acknowledged *wayward/deviant causal chains*—e.g., a climber wants to loosen grip, which so unnerves him that he accidentally lets go—showing not *every* reason-cause yields intentional action.',
    teachingTakeaway:
      'Causation connects events independently of description (defeating the logical-connection argument), yet the *nervous climber* shows causation must happen "in the right way."',
    distractorAnalysis: {
      1: {
        trapName: 'Opposing-Camp Capture',
        whyTempting: 'Melden and Anscombe-inspired readers denied reasons are causes.',
        refutation: 'Davidson’s landmark 1963 paper decisively overturned that orthodoxy by proving primary reasons *must* be causes to distinguish *the reason someone actually acted on* from merely rationalizing bystanders.',
      },
      2: {
        trapName: 'Epiphenomenalist Error',
        whyTempting: 'Davidson later argued against strict psychophysical laws.',
        refutation: 'Even in Anomalous Monism (1970), Davidson insists concrete mental and physical events *interact causally*.',
      },
      3: {
        trapName: 'Example Distortion',
        whyTempting: 'Mentions the mountain climber.',
        refutation: 'The climber example specifically illustrates unintentional *accident* caused by a desire/belief rather than normal intentional action.',
      },
    },
  },

  // ==================== SET II: EXPERT (Q88-Q100) ====================
  {
    id: 'rec-q088',
    number: 88,
    tier: 'Expert',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    topic: 'Williamson: Anti-Luminosity Argument',
    sourceAnchor: 'Timothy Williamson, Knowledge and Its Limits (2000), Ch. 4',
    stem: 'How does Timothy Williamson’s "anti-luminosity" argument in Knowledge and Its Limits (Ch. 4) dismantle the Cartesian claim that internal mental states are transparent to introspection?',
    options: [
      'By demonstrating via a gradual Sorites series of imperceptibly cooling sensations and a *safety* requirement on knowledge that no non-trivial mental condition C guarantees "whenever C obtains, one is in a position to know C obtains"',
      'By claiming that conscious headaches and feelings do not exist in physical reality',
      'By appealing to Freudian unconscious desires stored since early infancy',
      'By proving that mathematical axioms are impossible to know with certainty',
    ],
    correctIndex: 0,
    correctExplanation:
      'Consider warming up from freezing to hot across tiny one-millisecond steps α₀, α₁, ..., αₙ. Because knowledge requires a safety margin against nearby error (if you know you feel cold at αᵢ, you don’t falsely judge cold at indistinguishable αᵢ₊₁), chaining this conditional across the series forces a contradiction—proving even phenomenal feelings lack luminosity.',
    teachingTakeaway:
      'Safety margin + Sorites step-by-step indistinguishability = no non-trivial inner state is always knowably present.',
    distractorAnalysis: {
      1: {
        trapName: 'Eliminativist Misreading',
        whyTempting: 'Denying Cartesian transparency sounds like denying feelings.',
        refutation: 'Williamson fully affirms genuine inner experiences; he denies only that being in state C entails *always being in a position to know* you are in C.',
      },
      2: {
        trapName: 'Psychoanalytic Drift',
        whyTempting: 'Freud also challenged Cartesian self-transparency.',
        refutation: 'Williamson’s proof works strictly for *conscious* phenomenal states (feeling cold) via modal safety and gradualism.',
      },
      3: {
        trapName: 'Universal Skepticism Error',
        whyTempting: 'Sorites chains can look skeptical.',
        refutation: 'Williamson notes *trivial* conditions (everywhere true or impossible) stay excluded, and non-luminous states remain thoroughly knowable in normal central cases.',
      },
    },
  },
  {
    id: 'rec-q089',
    number: 89,
    tier: 'Expert',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    topic: 'McDowell: Conceptual vs. Intuitional Content (2009 Revision)',
    sourceAnchor: 'John McDowell, "Avoiding the Myth of the Given" (2009), in Having the World in View',
    stem: 'How did John McDowell revise his Mind and World (1994) conceptualism in "Avoiding the Myth of the Given" (2009) in response to Hubert Dreyfus and Charles Travis?',
    options: [
      'He abandoned Sellars completely and endorsed Russellian non-conceptual sense-data',
      'He switched from claiming perceptual experience has *propositional/discursive* content to claiming it has *intuitional* conceptual content—unified without requiring the perceiver already to have articulated every fine-grained concept discursively',
      'He adopted Richard Rorty’s rejection of all rational world-constraint',
      'He conceded that non-human animals possess full human discursive language',
    ],
    correctIndex: 1,
    correctExplanation:
      'In 1994 McDowell spoke as if experience gives "that things are thus and so" propositionally; pressured by Dreyfus on embodied skill and fine-grained shades, McDowell (2009) invokes Kant’s distinction between *intuition* and *discursive judgment*: intuitional content already belongs to conceptual capacities without requiring prior discursive articulation.',
    teachingTakeaway:
      'McDowell’s 2009 shift: perception delivers *intuitional* unity (conceptual in capacity) rather than pre-packaged discursive propositions.',
    distractorAnalysis: {
      0: {
        trapName: 'Foundationalist Relapse',
        whyTempting: 'Dreyfus pushed McDowell on non-conceptual absorbed coping.',
        refutation: 'The essay’s very title—"Avoiding the Myth of the Given"—marks McDowell’s continuing rejection of non-conceptual Givenness.',
      },
      2: {
        trapName: 'Coherentist Surrender',
        whyTempting: 'Rorty and McDowell debated directly in *Rorty and His Critics*.',
        refutation: 'McDowell remains committed to rational constraint by the world through experience.',
      },
      3: {
        trapName: 'Animal-Language Fabrication',
        whyTempting: 'Animal perception was a major objection to 1994 conceptualism.',
        refutation: 'McDowell maintains non-linguistic animals have perceptual sensitivity without conceptual spontaneity.',
      },
    },
  },
  {
    id: 'rec-q090',
    number: 90,
    tier: 'Expert',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    topic: 'Kripke: "A Puzzle About Belief" (Pierre)',
    sourceAnchor: 'Saul Kripke, "A Puzzle About Belief" (1979)',
    stem: 'What dilemma does Saul Kripke’s bilingual "Pierre" puzzle (believing "Londres est jolie" in France, then later learning English in an ugly London slum and dissenting from "London is pretty") expose?',
    options: [
      'That standard Fregean sense theory effortlessly explains Pierre’s beliefs without any paradox',
      'That even *without* assuming Millian direct-reference substitution, two basic everyday principles—Disquotation ("if a sincere reflective speaker assents to p, they believe p") and Translation—jointly generate a contradiction about whether Pierre believes London is pretty',
      'That bilingual speakers are logically irrational whenever they travel between capitals',
      'That French and English cannot translate proper names of cities',
    ],
    correctIndex: 1,
    correctExplanation:
      'Critics blamed Millian direct reference for substitution failures ("Superman"/"Clark Kent"). Kripke crafted Pierre (plus monolingual Paderewski!) using ONLY Disquotation and Translation—forcing *every* theory of belief-ascription (including Fregean descriptivism) to confront the breakdown of everyday belief reporting.',
    teachingTakeaway:
      'Pierre proves substitution puzzles aren’t just a quirk of Millian direct reference—even Disquotation + Translation clash.',
    distractorAnalysis: {
      0: {
        trapName: 'Fregean Immunity Myth',
        whyTempting: 'Fregeanism handles Hesperus/Phosphorus via distinct senses.',
        refutation: 'In "Paderewski" (within one language!), Peter hears "Paderewski" as statesman and pianist—showing Fregeanism fails to pick a single shared public sense.',
      },
      2: {
        trapName: 'Psychological Blame Error',
        whyTempting: 'Holding P and ~P looks irrational.',
        refutation: 'Kripke emphasizes Pierre is a completely rational logician who simply lacks the empirical information that "Londres" = "London."',
      },
      3: {
        trapName: 'Translation Nihilism',
        whyTempting: 'Translation triggers the contradiction.',
        refutation: 'Pierre is a puzzle about our *belief-attribution practices*, not a ban on translating city names.',
      },
    },
  },
  {
    id: 'rec-q091',
    number: 91,
    tier: 'Expert',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    topic: 'Kripkenstein: Robinson Crusoe & Community Checking',
    sourceAnchor: 'Saul Kripke, Wittgenstein on Rules and Private Language (1982), Ch. 3',
    stem: 'In Kripke’s "skeptical solution" to the rule-following paradox, why cannot a lifelong isolated Robinson Crusoe genuinely follow a rule according to Kripke’s reading—and what nuance does Kripke add?',
    options: [
      'A physically isolated person *can* count as following rules *only* insofar as *we*, the surrounding linguistic community, take them into our community and apply our assertability checks—whereas considered completely in isolation, "is right" collapses into "seems right"',
      'Kripke holds that physical solitude destroys mathematical truth across all possible worlds',
      'Kripke concedes Crusoe has a Cartesian mental fact fixing "plus" inside his brain',
      'Wittgensteinian commentators unanimously agree with Kripke that Crusoe could never invent any rule alone',
    ],
    correctIndex: 0,
    correctExplanation:
      'Under Kripke’s skeptical solution, "Jones means addition" lacks individual truth-conditions and depends on *community-wide assertability conditions* (checking Jones against us). Consequently, we can extend rule-talk to a solitary Crusoe only by projecting *our* community criteria onto his behavior, not via Crusoe-in-himself.',
    teachingTakeaway:
      'Kripke doesn’t say an isolated individual is physically crippled; he says meaning-assertions lack an independent check unless viewed against community criteria.',
    distractorAnalysis: {
      1: {
        trapName: 'Metaphysical Solitude Absurdity',
        whyTempting: 'Conflates semantic assertability with mathematical existence.',
        refutation: 'Kripke addresses *rule-following attribution*, not whether numbers cease to have properties.',
      },
      2: {
        trapName: 'Straight-Solution Relapse',
        whyTempting: 'Many critics defended Crusoe’s individual rule-following.',
        refutation: 'Kripke explicitly denies any individual internal fact makes meaning determinate.',
      },
      3: {
        trapName: 'Exegetical Consensus Myth',
        whyTempting: 'Kripke’s book was hugely influential.',
        refutation: 'Baker & Hacker, McGinn, and McDowell sharply disputed Kripke’s "community-only" reading of Wittgenstein, noting Wittgenstein allows an individual’s *regular practice* (checkable in principle) vs. a logically uncheckable private language.',
      },
    },
  },
  {
    id: 'rec-q092',
    number: 92,
    tier: 'Expert',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    topic: 'Parfit: On What Matters (Triple Theory & Agony Argument)',
    sourceAnchor: 'Derek Parfit, On What Matters, Vol. 1 (2011), Chs. 2–3, 16',
    stem: 'What is Derek Parfit’s "Agony Argument" in On What Matters (2011) against Bernard Williams’s desire-based ("internal") theory of practical reasons?',
    options: [
      'The fact that future agony feels intensely unpleasant gives us a *substantive, object-given reason* to avoid it—not because we happen to possess a desire in our present motivational set S (which could bizarrely include "Future Tuesday Indifference")',
      'Physical pain has no moral importance compared to keeping promises',
      'Only agents who subjectively desire avoiding Tuesday pain have any reason to avoid Tuesday torture',
      'Internal desires are always infallible guides to objective moral truth',
    ],
    correctIndex: 0,
    correctExplanation:
      'Parfit challenges subjectivism/Humean internalism with the man exhibiting "Future Tuesday Indifference": he cares equally about pain on every weekday except Tuesdays. On desire-based theories, he has no reason to prevent horrendous Tuesday torture; Parfit argues the *intrinsic badness of agony* provides object-given reasons directly.',
    teachingTakeaway:
      'Future Tuesday Indifference proves reasons are *object-given* (agony hurts!) rather than held hostage to arbitrary desires in *S*.',
    distractorAnalysis: {
      1: {
        trapName: 'Deontological Overreach',
        whyTempting: 'Parfit reconstructs Kant in Vol. 1.',
        refutation: 'Parfit treats suffering and well-being as fundamental *value-based/object-given* reasons.',
      },
      2: {
        trapName: 'Subjectivist Reversal',
        whyTempting: 'Echoes the "Future Tuesday Indifference" thought experiment.',
        refutation: 'Parfit invokes Future Tuesday Indifference as an *absurd consequence refuting* pure subjective/internal reason theories.',
      },
      3: {
        trapName: 'Desire-Realism Conflation',
        whyTempting: 'Confuses internal reasons with moral realism.',
        refutation: 'Parfit champions *non-naturalist object-given* realism against desire-based subjectivism.',
      },
    },
  },
  {
    id: 'rec-q093',
    number: 93,
    tier: 'Expert',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    topic: 'Frankfurt Cases: The "Flicker of Freedom" Defense',
    sourceAnchor: 'John Martin Fischer, The Metaphysics of Free Will (1994); Harry Frankfurt (1969)',
    stem: 'How do libertarians deploy the "Flicker of Freedom" strategy against Frankfurt-style counterexamples to PAP—and how do Frankfurt defenders reply?',
    options: [
      'Libertarians note Black’s neuro-device only activates upon some prior sign (e.g., Jones blushing or failing to blush), leaving Jones *some* tiny alternative—whereas Frankfurt defenders reply that such an involuntary neural flicker is not *robust* enough to ground moral responsibility',
      'Libertarians accept that Black activates his device even when Jones acts on his own',
      'Frankfurt defenders concede that blinking an eyelid proves full libertarian free will',
      'Libertarians argue Black’s chip violates the physical conservation of energy',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Black-and-Jones, Black monitors a "prior sign" (e.g., facial blush or brain state before decision). Libertarians like Kane and Ginet argue Jones *could* avoid that sign, preserving a sliver ("flicker") of alternative possibility; Fischer replies a mere involuntary flicker cannot explain why Jones is *morally responsible* for choosing.',
    teachingTakeaway:
      'Flicker defense = "he could at least trigger Black’s chip!"; Fischer’s reply = an involuntary trigger flicker isn’t *robust* moral control.',
    distractorAnalysis: {
      1: {
        trapName: 'Setup Misreading',
        whyTempting: 'Confuses actual vs. counterfactual sequence.',
        refutation: 'If Black activates the device, Jones *is* forced and no longer serves as a counterexample of responsible action without alternatives.',
      },
      2: {
        trapName: 'Concession Reversal',
        whyTempting: 'Uses "flicker" imagery.',
        refutation: 'Frankfurt defenders argue the flicker is *insufficient* to explain responsibility, leaving PAP refuted.',
      },
      3: {
        trapName: 'Physics Drift',
        whyTempting: 'Mentions neuro-implantation.',
        refutation: 'Both sides treat the Frankfurt setup conceptually without appealing to physics conservation laws.',
      },
    },
  },
  {
    id: 'rec-q094',
    number: 94,
    tier: 'Expert',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    topic: 'Rawls: Public Reason & The "Proviso"',
    sourceAnchor: 'John Rawls, "The Idea of Public Reason Revisited" (University of Chicago Law Review, 1997)',
    stem: 'In his late essay "The Idea of Public Reason Revisited" (1997), what concession does John Rawls make via his famous "proviso" regarding religious and comprehensive doctrines in political debate?',
    options: [
      'Citizens may never mention religious scripture anywhere in democratic society, even inside churches',
      'Religious or comprehensive doctrines *may* be introduced in public political discussion at any time, *provided* that in due course proper public political reasons (not solely sectarian ones) are presented to support the same policies',
      'Supreme Court justices must base constitutional rulings exclusively on private mystical intuition',
      'Public reason applies only to tax rates and never to constitutional essentials or basic justice',
    ],
    correctIndex: 1,
    correctExplanation:
      'Responding to critics citing Martin Luther King Jr. and the Abolitionists, Rawls broadened Political Liberalism’s earlier restrictive view: citizens may freely invoke comprehensive religious/philosophical values in the public political forum under the *proviso* that genuinely shared public reasons follow in due course.',
    teachingTakeaway:
      'Rawls’s Proviso welcomes MLK’s biblical speech into public reason—provided shared constitutional-political reasons also support the policy.',
    distractorAnalysis: {
      0: {
        trapName: 'Secularist Gag-Rule Caricature',
        whyTempting: 'Critics constantly accuse Rawlsian public reason of silencing religious citizens.',
        refutation: 'Even in 1993, Rawls restricted public reason to *constitutional essentials* in the public political forum—and the 1997 proviso relaxes even that.',
      },
      2: {
        trapName: 'Institutional Inversion',
        whyTempting: 'Rawls calls the Supreme Court the "exemplar of public reason."',
        refutation: 'As an exemplar, the Court *more strictly* than ordinary citizens must rely exclusively on public political values, not private doctrine.',
      },
      3: {
        trapName: 'Scope Reversal',
        whyTempting: 'Public reason has a limited scope.',
        refutation: 'Its primary target is precisely *constitutional essentials and matters of basic justice*, not minor administrative tax minutiae.',
      },
    },
  },
  {
    id: 'rec-q095',
    number: 95,
    tier: 'Expert',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    topic: 'Fraser vs. Honneth: Perspectival Dualism vs. Normative Monism',
    sourceAnchor: 'Nancy Fraser & Axel Honneth, Redistribution or Recognition? (2003)',
    stem: 'What is the core theoretical disagreement between Nancy Fraser and Axel Honneth in their co-authored book Redistribution or Recognition? (2003)?',
    options: [
      'Honneth reduces both economic distribution and status struggles to an overarching "moral grammar of recognition" (normative monism), whereas Fraser defends a *perspectival dualism* treating maldistribution and misrecognition as irreducibly distinct dimensions governed by *participatory parity*',
      'Fraser demands abolishing all economic redistribution in favor of museum exhibits',
      'Honneth denies that legal rights play any role in human recognition',
      'Both authors reject the Frankfurt School tradition entirely in favor of Nozickian libertarianism',
    ],
    correctIndex: 0,
    correctExplanation:
      'Honneth derives economic injustices from underlying failures of social esteem and legal recognition (a monistic Hegelian recognition paradigm). Fraser counters that capitalist market mechanisms have autonomous structural dynamics not fully reducible to cultural esteem, requiring a dual-lens model anchored in *participatory parity*.',
    teachingTakeaway:
      'Honneth = Recognition Monism (love, rights, esteem underlie economy too); Fraser = Dualism (distinct class + status axes under participatory parity).',
    distractorAnalysis: {
      1: {
        trapName: 'Identity-Politics Strawman',
        whyTempting: 'Fraser critiques *affirmative* culturalism.',
        refutation: 'Fraser fiercely defends *economic redistribution* against culturalist theories that neglect political economy.',
      },
      2: {
        trapName: 'Tripartite Erasure',
        whyTempting: 'Honneth highlights emotional love and cultural esteem.',
        refutation: '*Legal rights* (grounding self-respect) constitute the second of Honneth’s three canonical recognition spheres.',
      },
      3: {
        trapName: 'Tradition Mismatch',
        whyTempting: 'Both revise earlier Marxism.',
        refutation: 'Honneth and Fraser represent flagship third-generation Frankfurt School Critical Theory.',
      },
    },
  },
  {
    id: 'rec-q096',
    number: 96,
    tier: 'Expert',
    subfield: 'Genealogy, Deconstruction & Feminist Performativity',
    topic: 'Derrida: "Plato’s Pharmacy" & The Undecidable Pharmakon',
    sourceAnchor: 'Jacques Derrida, "Plato’s Pharmacy" (1968), in Dissemination (1972)',
    stem: 'Why does Jacques Derrida highlight Plato’s Greek word *pharmakon* (used in the *Phaedrus* to describe writing as both "remedy" and "poison") in his deconstructive method?',
    options: [
      'To prove Plato intended no philosophical criticism of written books',
      'Because *pharmakon* functions as an *undecidable* oscillating inside Plato’s text between binary opposites (remedy/poison, inside/outside, living speech/dead memory), destabilizing Plato’s attempt to keep philosophy pure from writing',
      'Because *pharmakon* literally translates into modern French as "typewriter"',
      'To defend classical logocentrism by purging writing from philosophical dialogue',
    ],
    correctIndex: 1,
    correctExplanation:
      'While translators must flatten *pharmakon* into either "remedy" or "poison," Derrida shows Plato’s text simultaneously relies on both senses—comparing living *logos* itself to "writing on the soul," proving the exiled external supplement already inhabits pure speech.',
    teachingTakeaway:
      '*Pharmakon* (poison + remedy) is Derrida’s archetype of an *undecidable* breaking binary hierarchies from within the text.',
    distractorAnalysis: {
      0: {
        trapName: 'Socratic Erasure Error',
        whyTempting: 'Derrida reads Plato sympathetically.',
        refutation: 'Plato *does* explicitly subordinate writing to spoken dialectics in *Phaedrus*; Derrida tracks the textual tension that undoes that subordination.',
      },
      2: {
        trapName: 'Etymological Fabrication',
        whyTempting: 'French *pharmacie* descends from it.',
        refutation: '*Pharmakon* means drug/remedy/poison/philter in ancient Greek, never typewriter.',
      },
      3: {
        trapName: 'Logocentric Inversion',
        whyTempting: 'Uses Derrida’s vocabulary.',
        refutation: 'Derrida exposes logocentrism’s internal instability rather than defending it.',
      },
    },
  },
  {
    id: 'rec-q097',
    number: 97,
    tier: 'Expert',
    subfield: 'Genealogy, Deconstruction & Feminist Performativity',
    topic: 'Foucault: State Racism inside Biopower',
    sourceAnchor: 'Michel Foucault, "Society Must Be Defended" (1975–76 Collège de France Lectures), Lecture 11',
    stem: 'In his 1976 lecture "Society Must Be Defended," how does Michel Foucault explain the paradox that modern *biopower* ("making live") nevertheless unleashes unprecedented mass killing and genocide?',
    options: [
      'By reviving medieval divine-right monarchy unchanged inside democratic parliaments',
      'Through modern *biopolitical racism*: inscribing a biological caesura inside the population ("who must live vs. who must die") so killing inferior or degenerate threats appears necessary to purify and strengthen the life of the species',
      'Because biopower forbids states from ever keeping standing armies or prisons',
      'By reducing all twentieth-century warfare exclusively to religious heresy trials',
    ],
    correctIndex: 1,
    correctExplanation:
      'Foucault asks: how can power whose sole goal is optimizing biological life exercise the sovereign right to kill? Answer: biological/evolutionary *racism* reframes death not as war between political enemies, but as hygienic purification—killing the "abnormal" or racial threat makes the dominant population healthier and safer.',
    teachingTakeaway:
      'Biopolitical racism is the mechanism letting a life-optimizing power kill: death gets reframed as protecting biological health.',
    distractorAnalysis: {
      0: {
        trapName: 'Sovereign Regression Error',
        whyTempting: 'Killing belongs historically to sovereign power ("take life").',
        refutation: 'Foucault specifically stresses that 20th-century totalitarianism fused old sovereign murder with *scientific-biological* population hygiene.',
      },
      2: {
        trapName: 'Pacifist Confabulation',
        whyTempting: '"Fostering life" sounds peaceful.',
        refutation: 'Foucault calls modern biopower the era of the bloodiest total wars ever waged *on behalf of* whole populations.',
      },
      3: {
        trapName: 'Pre-Modern Misplacement',
        whyTempting: 'Foucault traces Christian pastoral power elsewhere.',
        refutation: '19th–20th century racism shifts from religious heresy to *pseudo-evolutionary biological defense of society*.',
      },
    },
  },
  {
    id: 'rec-q098',
    number: 98,
    tier: 'Expert',
    subfield: 'Radical Translation, Interpretation & Anti-Skepticism',
    topic: 'Putnam: The "Recently Envatted" Gap in the BIV Proof',
    sourceAnchor: 'Hilary Putnam, Reason, Truth and History (1981), Ch. 1; Anthony Brueckner (1986)',
    stem: 'What critical limitation does Anthony Brueckner (and later commentators) identify in Hilary Putnam’s semantic refutation of the "Brain in a Vat" skeptic?',
    options: [
      'Putnam’s causal-reference proof refutes the *always-envatted* scenario, yet fails against the *recently kidnapped* brain—whose words "brain" and "vat" still causally track real flesh brains and vats encountered before last night’s surgery',
      'Putnam assumes brains cannot store electronic impulses inside computer chips',
      'The proof works only if the mad scientist speaks ancient Greek rather than English',
      'Putnam forgets that externalist theories deny any connection between language and physical reality',
    ],
    correctIndex: 0,
    correctExplanation:
      'Because Putnam’s causal theory lets words carry historical reference from past worldly contact, a victim envatted last night while asleep can still truly express (and fear!) the proposition "I am now a brain in a vat"—showing semantic externalism cannot defeat *every* external-world skeptical scenario.',
    teachingTakeaway:
      'Putnam blocks *always-envatted* BIVs (no prior causal contact with real vats), but a *last-night-envatted* victim keeps old reference!',
    distractorAnalysis: {
      1: {
        trapName: 'Empirical Strawman',
        whyTempting: 'Focuses on neuro-hardware.',
        refutation: 'Putnam’s BIV thought experiment grants complete computational simulation of sensory signals.',
      },
      2: {
        trapName: 'Linguistic Triviality',
        whyTempting: 'Mentioning "vat-English" sounds language-specific.',
        refutation: 'The semantic mechanism holds identically across any natural language.',
      },
      3: {
        trapName: 'Internalist Reversal',
        whyTempting: 'Gets Putnam’s position backwards.',
        refutation: 'Externalism specifically *forges* causal links between linguistic tokens and physical environments.',
      },
    },
  },
  {
    id: 'rec-q099',
    number: 99,
    tier: 'Expert',
    subfield: 'Analytic Metaphysics, Modality & Post-Analytic Synthesis',
    topic: 'Kim: Supervenience & The Causal Exclusion Dilemma',
    sourceAnchor: 'Jaegwon Kim, Mind in a Physical World (1998), Ch. 2; Physicalism, or Something Near Enough (2005)',
    stem: 'In Jaegwon Kim’s Causal Exclusion Argument against non-reductive physicalism, how do Physical Causal Closure and Exclusion force mental property M₁ into epiphenomenalism?',
    options: [
      'Because any physical effect P₂ caused by M₁ (via causing mental state M₂’s subvenient base P₂) already has a sufficient physical cause P₁—so unless M₁ = P₁ (type reduction) or mental causation involves systematic overdetermination, M₁ is causally redundant',
      'Because non-reductive physicalists deny that mental states supervene on physical brain states',
      'Because Cartesian dualism proves souls interact smoothly through the pineal gland',
      'Because physical events never have physical causes inside neuroscience',
    ],
    correctIndex: 0,
    correctExplanation:
      'Kim combines (1) Mind-Body Supervenience (M₁ causing M₂ requires causing M₂’s physical base P₂), (2) Physical Causal Closure (P₂ already has a complete sufficient physical cause P₁), and (3) Exclusion (no effect has two independent sufficient causes absent rare overdetermination). Thus P₁ preempts M₁ unless M₁ reduces to P₁.',
    teachingTakeaway:
      'Supervenience + Physical Closure + No Systematic Overdetermination = either M reduces to P or M is epiphenomenally squeezed out.',
    distractorAnalysis: {
      1: {
        trapName: 'Supervenience Denial Error',
        whyTempting: 'Kim critiques non-reductive physicalism.',
        refutation: 'Non-reductive physicalists *explicitly embrace* supervenience—and Kim turns their own supervenience premise against them.',
      },
      2: {
        trapName: 'Cartesian Drift',
        whyTempting: 'Causal interaction debates go back to Descartes.',
        refutation: 'Kim’s target is contemporary *non-reductive physicalism* (Davidson, Fodor, Putnam), not Cartesian substance dualism.',
      },
      3: {
        trapName: 'Closure Inversion',
        whyTempting: 'Reverses Physical Causal Closure.',
        refutation: 'Closure states precisely that every physical event with a cause has a *sufficient physical* cause.',
      },
    },
  },
  {
    id: 'rec-q100',
    number: 100,
    tier: 'Expert',
    subfield: 'Analytic Metaphysics, Modality & Post-Analytic Synthesis',
    topic: 'Sellars: The "Grain Argument" & Manifest vs. Scientific Image',
    sourceAnchor: 'Wilfrid Sellars, "Philosophy and the Scientific Image of Man" (1962), §§35–42',
    stem: 'What is Wilfrid Sellars’s "Grain Argument" regarding the sensory qualities of the manifest image (such as a uniformly smooth pink ice cube) versus the microphysics of the scientific image?',
    options: [
      'A continuous, homogeneous pink color cannot literally be identical to a swarm of discrete, colorless, non-homogeneous subatomic particles—forcing us to relocate raw sensory "pinkness" into non-conceptual neuro-sensory states in the scientific image',
      'Agricultural grains prove that commonsense perception never misleads observers',
      'Subatomic physics can be abandoned so philosophy can return exclusively to Aristotelian four elements',
      'Normative reasoning about human justice is reducible directly to particle trajectories',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sellars observes a structural mismatch ("ultimate homogeneity"): a manifest pink ice cube is pink *all the way through*, whereas physics describes colorless discrete particles separated by void. Because homogeneous qualities cannot reduce to swarms of colorless atoms, Sellars argues sensory qualities belong inside neurophysiology’s future theoretical posits ("sensa"), while keeping normative agency intact.',
    teachingTakeaway:
      'Manifest continuous pink ≠ granular colorless microphysics; Sellars’s Grain Argument pushes sensory qualities into scientific-image theory without erasing normative persons.',
    distractorAnalysis: {
      1: {
        trapName: 'Wordplay Literalism',
        whyTempting: 'Echoes "grain."',
        refutation: '"Grain" refers to physical *coarse/fine granularity* (continuous homogeneity vs. discrete atomic structure), not crops.',
      },
      2: {
        trapName: 'Manifest Absolutism',
        whyTempting: 'Sellars defends manifest-image persons.',
        refutation: 'Sellars explicitly asserts that *in describing and explaining*, the scientific image replaces manifest ontology.',
      },
      3: {
        trapName: 'Scientistic Reduction Error',
        whyTempting: 'Sellars values physics highly.',
        refutation: 'Sellars strictly exempts *normative endorsement* (joining the community of rational persons) from scientific-image reduction.',
      },
    },
  },
  // ==================== SET III: BASIC (Q101-Q109) ====================
  {
    id: 'rec-q101',
    number: 101,
    tier: 'Basic',
    subfield: 'Radical Translation, Interpretation & Anti-Skepticism',
    topic: 'Quine: Occasion vs. Standing Sentences',
    sourceAnchor: 'W.V.O. Quine, Word and Object (1960), §§9–10',
    stem: 'In Quine’s Word and Object (1960), how does an "occasion sentence" (like "Gavagai!" or "It is raining") differ from a "standing sentence" (like "The Times has come" or "All dogs are mammals")?',
    options: [
      'Occasion sentences are exclusively true by dictionary logic',
      'Standing sentences can never be translated into foreign languages',
      'Occasion sentences command assent or dissent only when prompted by a concurrent current sensory stimulation, whereas standing sentences maintain stable assent across varying immediate scenes',
      'Occasion sentences require no sensory input whatsoever',
    ],
    correctIndex: 2,
    correctExplanation:
      'Quine begins radical translation with occasion sentences—especially observation sentences—because the field linguist can immediately correlate native "Yes/No" responses with current shared sensory stimulations, unlike standing sentences whose truth does not shift moment by moment.',
    teachingTakeaway:
      'Occasion sentences ("Rabbit!") flip with the immediate scene; standing sentences ("Copper conducts electricity") stay steady across changing scenes.',
    distractorAnalysis: {
      0: {
        trapName: 'Analyticity Swap',
        whyTempting: 'Both distinguish types of sentences.',
        refutation: 'Occasion sentences depend directly on *current empirical stimulation*, the exact opposite of dictionary truths.',
      },
      1: {
        trapName: 'Indeterminacy Overreach',
        whyTempting: 'Quine argues translation is indeterminate.',
        refutation: 'Standing sentences *are* translated (via analytical hypotheses); indeterminacy means *multiple* manuals fit, not zero.',
      },
      3: {
        trapName: 'A Priori Inversion',
        whyTempting: 'Reverses occasion vs. theoretical.',
        refutation: 'Occasion sentences are maximally tied to *current sensory stimulation*.',
      },
    },
  },
  {
    id: 'rec-q102',
    number: 102,
    tier: 'Basic',
    subfield: 'Radical Translation, Interpretation & Anti-Skepticism',
    topic: 'Davidson: Radical Interpretation & T-Sentences',
    sourceAnchor: 'Donald Davidson, "Truth and Meaning" (1967) & "Radical Interpretation" (1973)',
    stem: 'What formal apparatus does Donald Davidson borrow to construct a systematic compositional theory of meaning for a natural language without appealing to abstract Fregean "meanings"?',
    options: [
      'Husserlian transcendental phenomenological bracketing',
      'Kantian synthetic a priori categories of pure understanding',
      'Benthamite hedonic felicific calculus',
      'Alfred Tarski’s semantic conception of truth (T-sentences of the form "s is true in L iff p")',
    ],
    correctIndex: 3,
    correctExplanation:
      'Davidson famously turns Tarski’s truth definition upside down: assuming truth as an unanalyzed primitive, an empirical theory of truth generating T-sentences ("\'Es regnet\' is true-in-German iff it is raining") recursively yields the meaning of every sentence from finite vocabulary rules.',
    teachingTakeaway:
      'Davidson inverts Tarski: instead of assuming meaning to define truth, assume truth (via holding-true attitudes) to generate compositional meaning.',
    distractorAnalysis: {
      0: {
        trapName: 'Continental Tradition Mix',
        whyTempting: 'Husserl analyzed intentional meaning.',
        refutation: 'Davidson works strictly inside the formal Tarskian-Quinean analytic framework.',
      },
      1: {
        trapName: 'Early-Modern Import',
        whyTempting: 'Kant influenced Strawson and McDowell.',
        refutation: 'Davidson uses formal extensional Tarskian truth theories, not Kantian categories.',
      },
      2: {
        trapName: 'Utilitarian Intrusion',
        whyTempting: 'Unrelated 19th-century ethical framework.',
        refutation: 'Radical interpretation belongs to semantics and philosophy of mind/language.',
      },
    },
  },
  {
    id: 'rec-q103',
    number: 103,
    tier: 'Basic',
    subfield: 'Analytic Metaphysics, Modality & Post-Analytic Synthesis',
    topic: 'Strawson: Descriptive vs. Revisionary Metaphysics',
    sourceAnchor: 'P.F. Strawson, Individuals: An Essay in Descriptive Metaphysics (1959), Introduction',
    stem: 'In the introduction to Individuals (1959), how does P.F. Strawson distinguish "descriptive metaphysics" from "revisionary metaphysics"?',
    options: [
      'Descriptive metaphysics invents exotic sci-fi ontologies, whereas revisionary metaphysics collects folk dictionaries',
      'Descriptive metaphysics denies that material bodies exist',
      'Descriptive metaphysics lays bare the actual, enduring structural categories of human thought, whereas revisionary metaphysics attempts to construct a better conceptual scheme replacing everyday thought',
      'Revisionary metaphysics belongs strictly to literary fiction rather than philosophy',
    ],
    correctIndex: 2,
    correctExplanation:
      'Strawson aligns Aristotle and Kant with *descriptive* metaphysics—uncovering the indispensable core of our actual conceptual framework (spatiotemporal bodies and persons)—and classifies Descartes, Leibniz, and Berkeley (alongside Quine) as *revisionary* metaphysicians proposing a supposedly superior alternative.',
    teachingTakeaway:
      'Descriptive metaphysics maps the permanent blueprint of human thought; revisionary metaphysics tries to redraw it.',
    distractorAnalysis: {
      0: {
        trapName: 'Polarity Swap',
        whyTempting: 'Confuses the two labels.',
        refutation: '*Revisionary* metaphysics proposes novel schemes (e.g., monads, pure ideas), while *descriptive* maps our actual framework.',
      },
      1: {
        trapName: 'Idealist Misreading',
        whyTempting: 'Berkeley was a metaphysician.',
        refutation: 'Strawson argues material bodies are conceptually *basic particulars* inside our descriptive scheme.',
      },
      3: {
        trapName: 'Positivist Dismissal Trap',
        whyTempting: 'Logical positivists dismissed metaphysics as poetry.',
        refutation: 'Strawson treats *both* descriptive and revisionary metaphysics as serious philosophical enterprises, while practicing the descriptive kind.',
      },
    },
  },
  {
    id: 'rec-q104',
    number: 104,
    tier: 'Basic',
    subfield: 'Analytic Metaphysics, Modality & Post-Analytic Synthesis',
    topic: 'Davidson: Anomalous Monism Basics',
    sourceAnchor: 'Donald Davidson, "Mental Events" (1970)',
    stem: 'What makes Donald Davidson’s philosophy of mind both "monist" and "anomalous"?',
    options: [
      'It holds that minds are immaterial souls entirely separate from brains',
      'It claims mental events never cause any physical bodily movements',
      'It defends deterministic strict psychological bridge laws linking every belief type to one brain circuit',
      'It holds that every concrete mental event is token-identical to a physical event (monism), yet there are no strict deterministic laws linking mental types to physical types (anomalism)',
    ],
    correctIndex: 3,
    correctExplanation:
      'Anomalous Monism reconciles physicalism with anti-reductionism: ontology is strictly physicalist at the level of concrete particulars (*token* identity), while mental *concepts/descriptions* escape strict nomological bridge laws (*anomalism*) because mental attribution obeys normative rationality.',
    teachingTakeaway:
      'Token-physicalist (Monism) + No strict psychophysical laws (Anomalous) = Davidson’s Anomalous Monism.',
    distractorAnalysis: {
      0: {
        trapName: 'Cartesian Dualism Error',
        whyTempting: 'Rejecting psychophysical reduction sounds dualistic.',
        refutation: 'Davidson explicitly affirms *monism*: every individual mental event *is* a physical event.',
      },
      1: {
        trapName: 'Epiphenomenalist Assumption',
        whyTempting: 'Critics like Kim argue anomalous monism *implies* epiphenomenalism.',
        refutation: 'Davidson’s very first premise ("Causal Interaction") explicitly asserts mental events cause physical events and vice versa.',
      },
      2: {
        trapName: 'Type-Identity Inversion',
        whyTempting: 'Smart and Place defended psychophysical bridge laws.',
        refutation: '*Anomalism* literally means "lawlessness"—denying strict psychophysical laws.',
      },
    },
  },
  {
    id: 'rec-q105',
    number: 105,
    tier: 'Basic',
    subfield: 'Genealogy, Deconstruction & Feminist Performativity',
    topic: 'Derrida: "Nothing Outside the Text"',
    sourceAnchor: 'Jacques Derrida, Of Grammatology (1967), Part II, Ch. 2; Limited Inc (1988)',
    stem: 'What does Jacques Derrida actually mean by his widely misunderstood remark "il n’y a pas de hors-texte" ("there is no outside-text")?',
    options: [
      'Physical rocks, trees, and human bodies are hallucinations made of ink on paper',
      'Only printed library books exist in the universe',
      'No pure, unmediated presence or meaning stands completely outside differential contexts and chains of signification ("nothing outside context")',
      'Historians should ignore factual archives when reading philosophical works',
    ],
    correctIndex: 2,
    correctExplanation:
      'In *Limited Inc*, Derrida explicitly clarified that "there is no outside-text" means "there is nothing outside context": we never access a pure transcendental signified unmediated by differential traces, cultural history, and interpretive framing.',
    teachingTakeaway:
      'Derrida’s "no outside-text" ≠ "reality doesn’t exist"; it means "no unmediated meaning outside differential context."',
    distractorAnalysis: {
      0: {
        trapName: 'Linguistic Idealism Caricature',
        whyTempting: 'Literal translation of "no outside-text" invites mockery.',
        refutation: 'Derrida repeatedly repudiated reading deconstruction as denying material reality or real-world suffering.',
      },
      1: {
        trapName: 'Book-Literalism Trap',
        whyTempting: 'Confuses Derrida’s expanded sense of "text/trace" with paper books.',
        refutation: 'Derrida’s *arche-writing* / *text* denotes any relational network of traces and contexts, not bound paper volumes.',
      },
      3: {
        trapName: 'Methodological Carelessness Myth',
        whyTempting: 'Critics accuse deconstruction of ignoring historical context.',
        refutation: 'Derrida insists deconstructive reading demands scrupulous fidelity to linguistic, historical, and institutional context.',
      },
    },
  },
  {
    id: 'rec-q106',
    number: 106,
    tier: 'Basic',
    subfield: 'Genealogy, Deconstruction & Feminist Performativity',
    topic: 'Foucault: Historical Epistemes in Archaeology',
    sourceAnchor: 'Michel Foucault, The Order of Things (1966), Preface & Chs. 2–3',
    stem: 'In Michel Foucault’s The Order of Things (1966), what is an "episteme"?',
    options: [
      'A personal moral virtue consciously chosen by individual philosophers',
      'An unbroken linear ladder of scientific progress from Aristotle to Einstein',
      'A purely biological instinct shared by all primates',
      'The unconscious historical *a priori*—the underlying grid of conditions defining what counts as intelligible knowledge and speakable truth in a given historical epoch',
    ],
    correctIndex: 3,
    correctExplanation:
      'Foucault excavates three discontinuous Western epistemes—Renaissance (organized by resemblance), Classical (organized by representational taxonomy), and Modern (organized by history and "Man")—showing how deep structural rules govern disparate sciences simultaneously.',
    teachingTakeaway:
      'Episteme = the hidden epochal operating system deciding what questions and sciences can even be formulated in an era.',
    distractorAnalysis: {
      0: {
        trapName: 'Subjective Virtue Error',
        whyTempting: 'Sounds like Greek *episteme* in Aristotle.',
        refutation: 'Foucault’s episteme is an anonymous, supra-individual historical structure, not a personal virtue.',
      },
      1: {
        trapName: 'Whig-History Trap',
        whyTempting: 'Standard history of science traces cumulative progress.',
        refutation: 'Foucault famously emphasizes sharp, inexplicable *discontinuities* (ruptures) between epistemes.',
      },
      2: {
        trapName: 'Sociobiological Error',
        whyTempting: 'Contrasts with conscious choice.',
        refutation: 'Epistemes are radically *historical* and discursive, shifting across centuries rather than fixed in genes.',
      },
    },
  },
  {
    id: 'rec-q107',
    number: 107,
    tier: 'Basic',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    topic: 'Scanlon: Contractualist Formula of Wrongness',
    sourceAnchor: 'T.M. Scanlon, What We Owe to Each Other (1998), Ch. 4',
    stem: 'According to T.M. Scanlon’s contractualism in What We Owe to Each Other (1998), when is an action morally wrong?',
    options: [
      'Whenever the agent feels subjective guilt after acting',
      'Whenever it decreases total world GDP',
      'Whenever performing it violates a principle for the general regulation of behavior that no one could reasonably reject as a basis for informed, unforced general agreement',
      'Whenever a majority of voters rejects it in a national referendum',
    ],
    correctIndex: 2,
    correctExplanation:
      'Scanlon grounds "what we owe to each other" in mutual justifiability: acting rightly means acting on principles others—similarly motivated to reach unforced agreement—cannot reasonably reject on individual grounds.',
    teachingTakeaway:
      'Scanlon’s criterion: wrongness = violating principles no one could *reasonably reject* (not hypothetical veil-bargaining or majority vote).',
    distractorAnalysis: {
      0: {
        trapName: 'Moral Sentimentalism Trap',
        whyTempting: 'Emotions accompany moral wrongdoing.',
        refutation: 'Scanlon offers a *reason-giving* normative standard, not subjective psychological feelings.',
      },
      1: {
        trapName: 'Economic Consequentialism',
        whyTempting: 'Consequentialist welfare metrics are familiar foils.',
        refutation: 'Scanlon explicitly opposes aggregative consequentialism via his contractualist test.',
      },
      3: {
        trapName: 'Majoritarian Relativism',
        whyTempting: 'General agreement sounds democratic.',
        refutation: 'Scanlon requires *reasonable* non-rejectability by *every* affected individual, protecting minorities against majority tyranny.',
      },
    },
  },
  {
    id: 'rec-q108',
    number: 108,
    tier: 'Basic',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    topic: 'Anscombe: The "Why?" Question Criterion',
    sourceAnchor: 'G.E.M. Anscombe, Intention (1957), §§5–6',
    stem: 'In G.E.M. Anscombe’s Intention (1957), what marks an action as *intentional* under a given description?',
    options: [
      'The agent felt a distinct mysterious physical spasm before moving',
      'An external neuroscientist observed brainwaves firing beforehand',
      'Every outcome resulting from the movement must be listed in a legal contract',
      'A certain sense of the question "Why are you doing X?"—seeking reasons rather than mere mechanical causes—has application (and is not answered by "I didn’t know I was doing that")',
    ],
    correctIndex: 3,
    correctExplanation:
      'Anscombe defines intentional action via the applicability of the reason-seeking question "Why?": if someone says "I didn’t realize I was stepping on your foot" or "A sudden noise startled my arm," the question is refused; when reasons-for-acting apply (even "no particular reason"), the action is intentional under that description.',
    teachingTakeaway:
      'Intentionality is description-relative and tracked by Anscombe’s "Why?" test: reasons apply, not unawareness or startled reflex.',
    distractorAnalysis: {
      0: {
        trapName: 'Volitionist Introspection Myth',
        whyTempting: 'Earlier theorists posited inner "acts of will" causing muscles to twitch.',
        refutation: 'Anscombe dismantles hidden mental "volitions" as an explanatory fiction.',
      },
      1: {
        trapName: 'Third-Person Scientism',
        whyTempting: 'Neuroscience tracks motor readiness.',
        refutation: 'Anscombe anchors intentionality in ordinary practical *reason-giving* and non-observational practical knowledge.',
      },
      2: {
        trapName: 'Unintended Consequences Confusion',
        whyTempting: 'Actions have unintended side effects.',
        refutation: 'Anscombe emphasizes an action can be intentional under one description ("sawing a plank") and unintentional under another ("sawing Smith’s plank").',
      },
    },
  },
  {
    id: 'rec-q109',
    number: 109,
    tier: 'Basic',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    topic: 'Strawson vs. Russell: "The Present King of France"',
    sourceAnchor: 'P.F. Strawson, "On Referring" (Mind, 1950)',
    stem: 'How does P.F. Strawson’s 1950 critique of Bertrand Russell treat an utterance of "The present King of France is wise" today?',
    options: [
      'As strictly false because France currently has no king',
      'As strictly true by logical convention',
      'As neither true nor false (a truth-value gap), because using "The present King of France" *presupposes* rather than *asserts* royal existence—so reference failure keeps the question of truth from arising',
      'As grammatically meaningless nonsense lacking English syntax',
    ],
    correctIndex: 2,
    correctExplanation:
      'Distinguishing linguistic expressions from speakers’ particular *uses* of them, Strawson argues Russell confused *referring* with *asserting*: when a definite description fails to refer to an existing person, the statement suffers a failed presupposition and receives no truth value.',
    teachingTakeaway:
      'Russell: "King of France is wise" asserts existence → False! Strawson: it *presupposes* existence → Truth-value gap!',
    distractorAnalysis: {
      0: {
        trapName: 'Russellian Orthodoxy',
        whyTempting: 'Russell’s 1905 Theory of Descriptions is the textbook default.',
        refutation: 'Russell’s "strictly false" verdict is the exact position Strawson wrote "On Referring" to refute.',
      },
      1: {
        trapName: 'Absurd Truth Assignment',
        whyTempting: 'Vacuous universal claims can sound true.',
        refutation: 'Neither Russell nor Strawson calls "The King of France is wise" true.',
      },
      3: {
        trapName: 'Positivist Meaninglessness Error',
        whyTempting: 'Confuses truth-value failure with grammatical nonsense.',
        refutation: 'Strawson stresses the sentence *is* perfectly meaningful in English (it could be used truly in 1670!), even when a modern utterance makes no true-or-false statement.',
      },
    },
  },

  // ==================== SET III: INTERMEDIATE (Q110-Q122) ====================
  {
    id: 'rec-q110',
    number: 110,
    tier: 'Intermediate',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    topic: 'Brandom: Material Inference vs. Formal Enthymemes',
    sourceAnchor: 'Robert B. Brandom, Articulating Reasons (2000), Ch. 1',
    stem: 'In Robert Brandom’s inferentialism, why is the inference from "Pittsburgh is to the west of Philadelphia" to "Philadelphia is to the east of Pittsburgh" fundamentally *material* rather than merely a suppressed formal syllogism?',
    options: [
      'Because its validity stems directly from the non-logical content of the concepts *west* and *east*—indeed, formal logical conditionals ("if P then Q") exist only to make such prior material inferences explicit',
      'Because formal logic cannot represent spatial prepositions under any translation',
      'Because geographical claims are purely empirical guesses lacking deductive validity',
      'Because Brandom denies any link between concepts and inference',
    ],
    correctIndex: 0,
    correctExplanation:
      'Following Sellars, Brandom rejects the formalist dogma that every good inference needs a hidden major premise ("Whenever X is west of Y, Y is east of X"). Instead, grasping *west* and *east* just *is* endorsing the material inference; logical vocabulary ("if...then") is expressive, letting us state and challenge those commitments explicitly.',
    teachingTakeaway:
      'Sellars & Brandom flip logic’s priority: *material* inferences come first and give concepts content; formal conditionals merely *make them explicit*.',
    distractorAnalysis: {
      1: {
        trapName: 'Expressive Limit Error',
        whyTempting: 'Brandom emphasizes limits of pure formal syntax.',
        refutation: 'You *can* formalize the inference by adding a conditional—Brandom’s point is that the original inference didn’t secretly *depend* on that added axiom.',
      },
      2: {
        trapName: 'Contingency Misreading',
        whyTempting: 'Philadelphia’s location is empirical.',
        refutation: 'The *conditional transition* ("if P is west of Q, then Q is east of P") is conceptually sound regardless of which cities sit where.',
      },
      3: {
        trapName: 'Position Inversion',
        whyTempting: 'Reverses inferentialism.',
        refutation: 'Brandom literally defines concepts *by* their material inferential and incompatibility roles.',
      },
    },
  },
  {
    id: 'rec-q111',
    number: 111,
    tier: 'Intermediate',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    topic: 'McDowell: Second Nature & Naturalized Platonism',
    sourceAnchor: 'John McDowell, Mind and World (1994), Lectures IV–V',
    stem: 'In Mind and World (1994), how does John McDowell steer between "bald naturalism" and "rampant Platonism" using Aristotle’s idea of *second nature* (*Bildung*)?',
    options: [
      'By reducing the space of reasons to purely physical neurobiology',
      'By placing rational norms in a supernatural heaven wholly detached from human biology',
      'By viewing initiation into language and conceptual responsiveness (*Bildung*) as a natural human maturation process that actualizes our biological nature inside the space of reasons ("naturalized Platonism")',
      'By rejecting Aristotle’s ethics in favor of Humean skepticism',
    ],
    correctIndex: 2,
    correctExplanation:
      'McDowell argues modern philosophy traps itself by equating "nature" exclusively with disenchanted natural law (*bald naturalism*)—making reason look supernatural (*rampant Platonism*). Recovering Aristotelian *second nature* shows how cultural upbringing (*Bildung*) naturally opens human animals to autonomous rational norms.',
    teachingTakeaway:
      'Second nature (*Bildung*) breaks the false choice between scientistic *bald naturalism* and supernatural *rampant Platonism*.',
    distractorAnalysis: {
      0: {
        trapName: 'Bald Naturalism Capture',
        whyTempting: 'Naturalism aims to harmonize mind with science.',
        refutation: 'Reducing the space of reasons to disenchanted physics is *bald naturalism*, one of McDowell’s two explicit targets.',
      },
      1: {
        trapName: 'Rampant Platonism Capture',
        whyTempting: 'McDowell embraces autonomous rational norms.',
        refutation: 'Detaching norms from biological life is *rampant Platonism*, McDowell’s other target.',
      },
      3: {
        trapName: 'Historical Reversal',
        whyTempting: 'Hume is an empiricist.',
        refutation: 'McDowell explicitly rehabilitates Aristotle’s *Nicomachean Ethics* model of habituated practical wisdom as his bridge.',
      },
    },
  },
  {
    id: 'rec-q112',
    number: 112,
    tier: 'Intermediate',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    topic: 'Grice: Natural vs. Non-Natural Meaning',
    sourceAnchor: 'H.P. Grice, "Meaning" (Philosophical Review, 1957)',
    stem: 'In H.P. Grice’s 1957 essay "Meaning," what distinguishes *non-natural meaning* (meaning_NN, like ringing a bus bell three times) from *natural meaning* (meaning_N, like "Those spots mean measles")?',
    options: [
      'Natural meaning is strictly biological, while non-natural meaning requires printed dictionaries',
      'Non-natural meaning is completely unanalyzable in terms of human beliefs or intentions',
      'Natural meaning carries factive evidential entailment ("x means p" entails p is true), whereas non-natural meaning rests on a speaker’s reflexive intention to produce a belief/response in an audience *by means of the audience recognizing that very intention*',
      'Natural meaning occurs only when someone intentionally lies',
    ],
    correctIndex: 2,
    correctExplanation:
      'If those spots mean_N measles, the patient *must* have measles; by contrast, a bus conductor’s three rings can mean_NN "the bus is full" even if the conductor made a mistake—because meaning_NN depends on an audience recognizing the utterer’s overt communicative intention.',
    teachingTakeaway:
      'Meaning_N = factive causal/evidential sign (smoke means fire); Meaning_NN = reflexive communicative intention recognized by the audience.',
    distractorAnalysis: {
      0: {
        trapName: 'Printed-Word Restriction',
        whyTempting: 'Dictionaries track linguistic meanings.',
        refutation: 'Grice uses bus-bell rings, hand gestures, and drawings alongside words as cases of meaning_NN.',
      },
      1: {
        trapName: 'Anti-Intentionalist Error',
        whyTempting: 'Later externalists challenge intention-based semantics.',
        refutation: 'Grice’s foundational program *reduces* meaning_NN precisely to layered psychological intentions.',
      },
      3: {
        trapName: 'Factivity Inversion',
        whyTempting: 'Lying involves false propositions.',
        refutation: 'Lying requires *non-natural* meaning (since you cannot mean_N something false!).',
      },
    },
  },
  {
    id: 'rec-q113',
    number: 113,
    tier: 'Intermediate',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    topic: 'Austin: Misfires vs. Abuses (Infelicities)',
    sourceAnchor: 'J.L. Austin, How to Do Things with Words (1962), Lectures II–IV',
    stem: 'In J.L. Austin’s typology of performative infelicities, how does a *misfire* differ from an *abuse*?',
    options: [
      'A misfire occurs only with written contracts, whereas an abuse occurs only in loud shouts',
      'Both misfires and abuses render every speech act completely void and nonexistent',
      'An abuse leaves the act void from the start, whereas a misfire renders it legally binding',
      'In a *misfire* (violating Rules A/B), the purported act is void and never comes off (e.g., baptizing a penguin without authority); in an *abuse* (violating Rule Gamma), the act *is* achieved but hollow or insincere (e.g., promising with zero intention to keep it)',
    ],
    correctIndex: 3,
    correctExplanation:
      'Austin separates A/B conditions (invoking an accepted procedure with appropriate persons and complete execution) from Gamma conditions (sincere feelings/intentions and subsequent conduct). Violating A/B creates a *misfire* (no marriage happened); violating Gamma creates an *abuse* (a genuine, though insincere, promise was still made).',
    teachingTakeaway:
      'Misfire = convention/authority fails so act is *null and void*; Abuse = act *goes through* insincerely ("I promise" when lying).',
    distractorAnalysis: {
      0: {
        trapName: 'Medium Restriction Error',
        whyTempting: 'Contracts and spoken vows both appear in Austin.',
        refutation: 'Both misfires and abuses occur across spoken and written performatives.',
      },
      1: {
        trapName: 'Voidness Overgeneralization',
        whyTempting: 'Insincere promises feel defective.',
        refutation: 'Austin emphasizes that an insincere promiser *is still held to their promise*—proof that an abuse succeeds as an illocutionary act.',
      },
      2: {
        trapName: 'Category Swap',
        whyTempting: 'Reverses the two Austinian technical terms.',
        refutation: '*Misfires* make the act void ("purported but void"); *abuses* achieve the act ("professed but hollow").',
      },
    },
  },
  {
    id: 'rec-q114',
    number: 114,
    tier: 'Intermediate',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    topic: 'Nagel: Deprivation Account of Death vs. Lucretius',
    sourceAnchor: 'Thomas Nagel, "Death" (1970), in Mortal Questions',
    stem: 'How does Thomas Nagel’s "deprivation account" answer Epicurus and Lucretius’s puzzle about why death is a misfortune for the person who dies?',
    options: [
      'By claiming dead corpses consciously feel sadness inside coffins',
      'By arguing death is bad not as a painful experiential state, but because it *deprives* the victim of the future goods of life they would otherwise have enjoyed—and why prenatal non-existence is asymmetric since an earlier birth could not have belonged to the same person',
      'By asserting that prenatal non-existence is equally tragic as dying young',
      'By denying that anything non-experienced can ever count as good or bad for a person',
    ],
    correctIndex: 1,
    correctExplanation:
      'Epicurus argued "when death is, I am not," so death cannot harm us; Lucretius added that nobody dreads the eternity before birth. Nagel responds that relational harms (like unseen betrayal or brain damage) don’t require conscious awareness, and while an early-born fetus wouldn’t be *you*, dying now robs *you* of decades of possible life.',
    teachingTakeaway:
      'Death is an extrinsic/comparative *deprivation* of future goods—bad without being felt, and asymmetric with pre-birth non-existence.',
    distractorAnalysis: {
      0: {
        trapName: 'Afterlife Confusion',
        whyTempting: 'Subjective harm feels easier to grasp.',
        refutation: 'Nagel explicitly grants death ends all experience, arguing deprivation needs no felt suffering.',
      },
      2: {
        trapName: 'Symmetry Acceptance Error',
        whyTempting: 'Lucretius argues prenatal and posthumous non-existence are symmetric.',
        refutation: 'Nagel invokes Kripkean origin constraints (you couldn’t have been born significantly earlier without being someone else) to break Lucretius’s symmetry.',
      },
      3: {
        trapName: 'Experientialism Trap',
        whyTempting: 'Epicurean hedonism equates harm with felt pain.',
        refutation: 'Nagel refutes experientialism using cases like unnoticed betrayal and painless catastrophic brain regression.',
      },
    },
  },
  {
    id: 'rec-q115',
    number: 115,
    tier: 'Intermediate',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    topic: 'Williams: "One Thought Too Many"',
    sourceAnchor: 'Bernard Williams, "Persons, Character and Morality" (1976)',
    stem: 'What moral error is Bernard Williams diagnosing when he objects that a husband rescuing his drowning wife after checking whether impartial morality permits favoritism has "one thought too many"?',
    options: [
      'Husbands should refuse to rescue spouses unless strangers vote on it',
      'Rescue attempts must always take at least thirty minutes of careful utilitarian calculus',
      'Impartial Kantian or utilitarian morality alienates agents from love and personal ground projects by demanding an extra justifying thought ("morally permissible to save my wife") where "it was his wife" should already suffice as motivating reason',
      'Spouses never owe any partial moral consideration to one another',
    ],
    correctIndex: 2,
    correctExplanation:
      'Critiquing Charles Fried’s defense of impartialism (allowing special saving of one’s spouse because universal rules permit it), Williams notes the rescuer’s wife might rightly hope her husband saved her simply *because she is his wife*—adding an impartial permission step degrades deep personal attachment.',
    teachingTakeaway:
      '"That’s my spouse/friend" should motivate directly; checking an impartial permission rule first adds "one thought too many."',
    distractorAnalysis: {
      0: {
        trapName: 'Hyper-Impartialist Inversion',
        whyTempting: 'Utilitarians might require saving the most strangers.',
        refutation: 'Williams attacks *precisely* that alienating hyper-impartial demand on human love.',
      },
      1: {
        trapName: 'Time-Delay Literalism',
        whyTempting: 'Pausing while someone drowns is literally dangerous.',
        refutation: 'Williams insists even if the deliberative check were instantaneous or dispositional ("underlying justification"), it still distorts the loving motive.',
      },
      3: {
        trapName: 'Egoistic Distortion',
        whyTempting: 'Separates personal love from impartial morality.',
        refutation: 'Williams affirms deep ethical commitment to loved ones, arguing impartialist theory misunderstands its motivating ground.',
      },
    },
  },
  {
    id: 'rec-q116',
    number: 116,
    tier: 'Intermediate',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    topic: 'Honneth: Three Spheres of Recognition',
    sourceAnchor: 'Axel Honneth, The Struggle for Recognition (1992/1995), Ch. 5',
    stem: 'In Axel Honneth’s Hegelian social theory, what are the three intersubjective spheres of recognition required for intact self-realization?',
    options: [
      'Market profit, bureaucratic efficiency, and military deterrence',
      'Love/primary care (grounding basic self-confidence), universal Legal Rights (grounding self-respect), and Social Esteem/Solidarity (grounding self-esteem for unique contributions)',
      'Sovereign command, panoptic surveillance, and confessional therapy',
      'Economic redistribution, cultural assimilation, and state censorship',
    ],
    correctIndex: 1,
    correctExplanation:
      'Drawing on early Hegel and G.H. Mead, Honneth distinguishes (1) affective care (*love* → bodily self-confidence, threatened by abuse/rape), (2) universal moral-legal *rights* (→ self-respect, threatened by disenfranchisement), and (3) *social esteem* in shared value horizons (→ self-esteem, threatened by cultural denigration).',
    teachingTakeaway:
      'Honneth’s triad: Love → self-confidence; Rights → self-respect; Solidarity/Esteem → self-esteem.',
    distractorAnalysis: {
      0: {
        trapName: 'Habermasian System Media',
        whyTempting: 'Money and power appear in Frankfurt School theory.',
        refutation: 'Those are *system* steering media in Habermas, not Honneth’s moral spheres of recognition.',
      },
      2: {
        trapName: 'Foucauldian Import',
        whyTempting: 'Foucault analyzes power and subjectivity.',
        refutation: 'Panoptic surveillance and confession belong to Foucault’s genealogy, not Honneth’s recognition paradigm.',
      },
      3: {
        trapName: 'Fraser/Authoritarian Mix',
        whyTempting: 'Fraser discusses redistribution and recognition.',
        refutation: 'Honneth’s canonical triad is specifically Love, Rights, and Social Esteem.',
      },
    },
  },
  {
    id: 'rec-q117',
    number: 117,
    tier: 'Intermediate',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    topic: 'Habermas: Discourse Principle (D) vs. Principle (U)',
    sourceAnchor: 'Jürgen Habermas, Moral Consciousness and Communicative Action (1983/1990); Between Facts and Norms (1992)',
    stem: 'Why does Jürgen Habermas separate the general Discourse Principle (D) from the specifically moral Universalization Principle (U)?',
    options: [
      'Because (D) restricts every legal statute strictly to religious scripture',
      'Because (U) allows powerful negotiators to coerce weaker minorities whenever money is scarce',
      'Because (D) covers *all* normative validity (requiring assent of all affected in rational discourse), whereas (U) narrows specifically to *moral* norms—requiring every participant to accept the consequences for everyone’s interests without exception, unlike legal norms shaped by democratic compromise and ethical self-understanding',
      'Because (D) applies only to private inner reflection without speaking to others',
    ],
    correctIndex: 2,
    correctExplanation:
      'In *Between Facts and Norms*, Habermas positions (D) neutrally prior to distinguishing morality and law: moral norms pass the strict universalizability test (U) valid for all humanity, whereas legitimate legal norms satisfy (D) through democratic lawmaking incorporating pragmatic bargaining, ethical-political values, and moral bounds.',
    teachingTakeaway:
      '(D) = general democratic/normative legitimacy via rational discourse; (U) = strict impartial moral test across all affected.',
    distractorAnalysis: {
      0: {
        trapName: 'Theocratic Inversion',
        whyTempting: 'Post-secular debates mention religion.',
        refutation: 'Habermas’s discourse ethics is thoroughly post-metaphysical and secular-procedural.',
      },
      1: {
        trapName: 'Strategic Bargaining Confusion',
        whyTempting: 'Habermas allows fair bargaining in politics.',
        refutation: '(U) explicitly forbids coercive imbalance, demanding unforced universal acceptance of side-effects.',
      },
      3: {
        trapName: 'Monological Relapse',
        whyTempting: 'Kant’s Categorical Imperative was criticized as monological.',
        refutation: 'Habermas designed both (D) and (U) specifically to replace solitary monological testing with actual *intersubjective* dialogue.',
      },
    },
  },
  {
    id: 'rec-q118',
    number: 118,
    tier: 'Intermediate',
    subfield: 'Genealogy, Deconstruction & Feminist Performativity',
    topic: 'Foucault: Care of the Self & Parrhesia',
    sourceAnchor: 'Michel Foucault, The Hermeneutics of the Subject (1981–82); Discourse and Truth / Parrhesia (1983)',
    stem: 'What philosophical shift marks Michel Foucault’s late 1980s lectures on "technologies of the self" and *parrhesia*?',
    options: [
      'He rejects his earlier claim that power and truth are intertwined, adopting Cartesian dualism',
      'He concludes that individual subjects are completely powerless puppets incapable of self-transformation',
      'He shifts toward studying how subjects actively constitute themselves ethically through practices of *care of the self* (*epimeleia heautou*) and risky, fearless truth-telling (*parrhesia*) confronting authority',
      'He abandons Greco-Roman antiquity to write strictly about medieval architecture',
    ],
    correctIndex: 2,
    correctExplanation:
      'Far from leaving subjects wholly trapped in panoptic cells, late Foucault turns to Greco-Roman ethics and *parrhesia* (speaking truth candidly to a sovereign at personal risk) to analyze active "arts of existence" and ethical self-constitution within power fields.',
    teachingTakeaway:
      'Late Foucault adds a 3rd axis—*Ethics/Self-Styling* (*care of the self* + *parrhesia*)—alongside earlier *Knowledge* and *Power*.',
    distractorAnalysis: {
      0: {
        trapName: 'Cartesian Assimilation',
        whyTempting: 'Self-reflection sounds Cartesian.',
        refutation: 'Foucault explicitly contrasts ancient *care of the self* (transformative spiritual practice) against Descartes’s purely cognitive "know thyself."',
      },
      1: {
        trapName: 'Determinist Trap',
        whyTempting: '1970s Discipline and Punish emphasized docile bodies.',
        refutation: 'Late Foucault specifically explores *practices of freedom* and active ethical self-fashioning.',
      },
      3: {
        trapName: 'Period Swap',
        whyTempting: 'Foucault studied various eras.',
        refutation: 'His final Collège de France lectures focus deeply on classical Athens, Plato, Stoics, and Cynics.',
      },
    },
  },
  {
    id: 'rec-q119',
    number: 119,
    tier: 'Intermediate',
    subfield: 'Genealogy, Deconstruction & Feminist Performativity',
    topic: 'Dotson: Testimonial Smothering & Contributory Injustice',
    sourceAnchor: 'Kristie Dotson, "Tracking Epistemic Violence, Tracking Practices of Silencing" (Hypatia, 2011) & "A Cautionary Tale" (2012)',
    stem: 'How does Kristie Dotson’s concept of "testimonial smothering" extend Miranda Fricker’s account of testimonial injustice?',
    options: [
      'It describes cases where a marginalized speaker *truncates or alters their own testimony* beforehand because they perceive the audience is unwilling or unable to give fair uptake—making the silencing look falsely "voluntary"',
      'It refers exclusively to speakers physically losing their voice from illness',
      'It claims listeners always treat marginalized speakers with excessive deference',
      'It rejects the existence of structural epistemic oppression completely',
    ],
    correctIndex: 0,
    correctExplanation:
      'In addition to *testimonial quieting* (audiences failing to recognize a speaker as a knower) and *contributory injustice* (willfully ignoring marginalized communities’ existing interpretive resources), Dotson identifies *testimonial smothering*: coerced self-censorship under hostile or incompetent audience conditions.',
    teachingTakeaway:
      'Fricker: audience discounts speaker (testimonial) or society lacks concepts (hermeneutical); Dotson adds *smothering* (self-truncation) and *contributory* (refusing marginalized concepts).',
    distractorAnalysis: {
      1: {
        trapName: 'Medical Literalism',
        whyTempting: '"Smothering" sounds physical.',
        refutation: 'Dotson analyzes epistemic violence and communicative self-truncation, not physical pathology.',
      },
      2: {
        trapName: 'Credibility Excess Flip',
        whyTempting: 'Fricker discusses credibility excess.',
        refutation: 'Testimonial smothering stems from anticipating *hostile deficit or misinterpretation*, not excess.',
      },
      3: {
        trapName: 'Position Reversal',
        whyTempting: 'Dotson critiques Fricker’s framework.',
        refutation: 'Dotson critiques Fricker *from the left* for not capturing *willful* epistemic ignorance and multi-community hermeneutical resources.',
      },
    },
  },
  {
    id: 'rec-q120',
    number: 120,
    tier: 'Intermediate',
    subfield: 'Radical Translation, Interpretation & Anti-Skepticism',
    topic: 'Davidson: Interpersonal Triangulation',
    sourceAnchor: 'Donald Davidson, "The Second Person" (1992); Subjective, Intersubjective, Objective (2001)',
    stem: 'In Donald Davidson’s philosophy of mind and language, why is "triangulation" (two creatures interacting with each other and a shared external object) necessary to fix the content of thought?',
    options: [
      'Because an isolated creature’s causal chain stretches from the distant object through air and retinas into neurons—only when two speakers correlate their responses does the *intersection* pinpoint the shared distal object as the determinate stimulus',
      'Because three human speakers must always stand physically in an equilateral triangle before speaking',
      'Because triangulation proves that private inner sensations are completely independent of external objects',
      'Because solitary individuals can establish private linguistic rules without any world-contact',
    ],
    correctIndex: 0,
    correctExplanation:
      'A lone organism responding to a predator has an ambiguous causal chain (is the "cause" photons hitting the retina, neural patterns, or the tiger?). Only a second creature observing both the first creature and the tiger creates two lines of causation intersecting at the *distal* worldly object—making objective error and determinate thought possible.',
    teachingTakeaway:
      'Two minds + one shared external cause = Triangulation: intersecting causal lines anchor content in the distal object rather than private retinas.',
    distractorAnalysis: {
      1: {
        trapName: 'Geometric Literalism',
        whyTempting: 'Takes "triangulation" geometrically.',
        refutation: 'The three vertices are Speaker, Interpreter, and Shared Distal World—not physical geometry.',
      },
      2: {
        trapName: 'Cartesian Inversion',
        whyTempting: 'Subjective-objective relations are discussed.',
        refutation: 'Davidson uses triangulation to refute Cartesian subjectivity by grounding thought in *intersubjective* external world-contact.',
      },
      3: {
        trapName: 'Private Language Relapse',
        whyTempting: 'Wittgenstein also critiques solitude.',
        refutation: 'Davidson explicitly argues a lifelong solitary creature lacks the concept of error needed for objective thought.',
      },
    },
  },
  {
    id: 'rec-q121',
    number: 121,
    tier: 'Intermediate',
    subfield: 'Radical Translation, Interpretation & Anti-Skepticism',
    topic: 'Putnam: Ant Tracing Churchill & Magical Reference',
    sourceAnchor: 'Hilary Putnam, Reason, Truth and History (1981), Ch. 1',
    stem: 'Why does Hilary Putnam begin Reason, Truth and History (1981) with the story of an ant crawling across sand and accidentally tracing a caricature of Winston Churchill?',
    options: [
      'To prove that ants possess conscious political beliefs about British history',
      'To refute "magical" similarity theories of reference: mere physical resemblance or an internal mental image never by itself *depicts or refers to* Churchill without causal interaction and representational intention',
      'To argue that historical biographies are empirically unreliable',
      'To defend Fregean internalism against causal theories of reference',
    ],
    correctIndex: 1,
    correctExplanation:
      'Just as the ant’s accidental sand-line is not *about* Churchill—even if it looks identical to a portrait—mental pictures and uninterpreted brain tokens inside an envatted skull do not intrinsically represent trees or vats by resemblance alone ("no magical theory of reference").',
    teachingTakeaway:
      'Similarity alone doesn’t create reference: the ant’s Churchill-shaped track proves representation requires causal/intentional grounding.',
    distractorAnalysis: {
      0: {
        trapName: 'Insect Intentionality Absurdity',
        whyTempting: 'Focuses on the ant’s path.',
        refutation: 'Putnam stipulates the ant had zero awareness or causal history involving Churchill.',
      },
      2: {
        trapName: 'Historiography Drift',
        whyTempting: 'Mentions Churchill.',
        refutation: 'Churchill is merely an arbitrary famous figure whose silhouette the sand happens to mimic.',
      },
      3: {
        trapName: 'Internalist Reversal',
        whyTempting: 'Images sound internalist.',
        refutation: 'Putnam uses the ant specifically to *demolish* internalist picture-theories and set up his externalist BIV refutation.',
      },
    },
  },
  {
    id: 'rec-q122',
    number: 122,
    tier: 'Intermediate',
    subfield: 'Analytic Metaphysics, Modality & Post-Analytic Synthesis',
    topic: 'Lewis: Humean Supervenience Mosaic',
    sourceAnchor: 'David K. Lewis, Philosophical Papers, Vol. II (1986), Introduction; "Humean Supervenience Debugged" (1994)',
    stem: 'What is David Lewis’s metaphysical doctrine of "Humean Supervenience"?',
    options: [
      'The claim that invisible causal powers and necessary connections float independently above spacetime',
      'The denial that physical micro-events occur at local spacetime points',
      'The thesis that all truths about the world (laws of nature, causation, counterfactuals, chances) supervene wholly upon the vast spacetime mosaic of local matters of particular intrinsic fact—with no primitive modal glue',
      'The belief that David Hume proved modal realism is impossible',
    ],
    correctIndex: 2,
    correctExplanation:
      'Honoring Hume’s rejection of mysterious necessary connections in nature, Lewis pictures reality as a giant mosaic of local pixel-like qualities spread across spacetime; laws, causes, and objective chances are just global Best-System summaries of that mosaic.',
    teachingTakeaway:
      'Humean Supervenience = reality is a mosaic of local intrinsic tiles; laws and causation are global patterns, not spooky glue.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Humean Necessitarianism',
        whyTempting: 'Armstrong, Bird, and Maudlin defend primitive laws/powers.',
        refutation: 'Primitive causal powers and necessary connections are the exact "anti-Humean" posits Lewis rejects.',
      },
      1: {
        trapName: 'Holistic Quantum Inversion',
        whyTempting: 'Quantum entanglement challenges Lewis’s localism.',
        refutation: 'Lewis himself acknowledged quantum non-locality as the main empirical threat to Humean Supervenience, while defining the doctrine as strictly *local*.',
      },
      3: {
        trapName: 'Historical Confabulation',
        whyTempting: 'Pairs Hume and modal realism.',
        refutation: 'Hume wrote centuries before Lewis, and Lewis integrates Humeanism inside this actual world alongside concrete modal realism across worlds.',
      },
    },
  },

  // ==================== SET III: ADVANCED (Q123-Q137) ====================
  {
    id: 'rec-q123',
    number: 123,
    tier: 'Advanced',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    topic: 'Williamson: The Knowledge Norm of Assertion',
    sourceAnchor: 'Timothy Williamson, Knowledge and Its Limits (2000), Ch. 11',
    stem: 'What evidence does Timothy Williamson cite in Knowledge and Its Limits (Ch. 11) to argue that the constitutive rule of assertion is *knowledge* ("Assert p only if you know p") rather than mere truth or justified belief?',
    options: [
      'Lottery sentences ("Your ticket did not win") and Moorean assertions ("p, though I don’t know p"): even with 99.9999% probabilistic justification, flat-out asserting "your ticket lost" feels epistemically improper precisely because you do not *know* it',
      'Speakers never make false assertions in everyday conversation',
      'Assertions are always grammatical imperatives rather than declarative statements',
      'The knowledge norm permits asserting pure guesses as long as the guess happens to come true',
    ],
    correctIndex: 0,
    correctExplanation:
      'If justification were enough, you could flatly assert "Your ticket lost" before the draw on 1-in-10-million odds; if truth alone sufficed, lucky guesses wouldn’t deserve blame. Meanwhile, "It’s raining, though I don’t know whether it’s raining" sounds pragmatically self-defeating—confirming the constitutive Knowledge Rule (KRA).',
    teachingTakeaway:
      'Lottery paradox + "p, but I don’t know p" anomaly point cleanly to Williamson’s Knowledge Rule of Assertion.',
    distractorAnalysis: {
      1: {
        trapName: 'Empirical Absurdity',
        whyTempting: 'Norms describe ideals.',
        refutation: 'Constitutive rules can be broken (like fouling in soccer); broken assertions reveal *why* we criticize reckless speakers.',
      },
      2: {
        trapName: 'Speech-Act Confusion',
        whyTempting: 'Austin classifies illocutions.',
        refutation: 'Assertion is explicitly a declarative truth-evaluating speech act.',
      },
      3: {
        trapName: 'Truth-Norm Confusion',
        whyTempting: 'Weiner defended a weaker Truth Norm.',
        refutation: 'Williamson rejects the Truth Norm precisely because lucky-guess assertions remain blameworthy even when true.',
      },
    },
  },
  {
    id: 'rec-q124',
    number: 124,
    tier: 'Advanced',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    topic: 'Quine vs. Carnap: Internal vs. External Existence Questions',
    sourceAnchor: 'Rudolf Carnap, "Empiricism, Semantics, and Ontology" (1950); W.V.O. Quine, "On Carnap’s Views on Ontology" (1951)',
    stem: 'How does W.V.O. Quine undermine Rudolf Carnap’s distinction between *internal* existence questions (settled by rules inside a linguistic framework) and *external* questions (pragmatic choices of framework)?',
    options: [
      'By showing Carnap’s division secretly rests on the rejected analytic-synthetic dogma—meaning ontological questions about numbers or physical bodies are *all* pragmatic-theoretical choices continuous with natural science',
      'By defending Carnap’s analytic frameworks as uniquely immune to scientific revision',
      'By conceding that abstract mathematical numbers exist in a separate supernatural heaven',
      'By arguing that no scientific theory ever carries any ontological commitments',
    ],
    correctIndex: 0,
    correctExplanation:
      'Carnap hoped to neutralize ontology by calling framework adoption non-factual ("external") and intra-framework truths analytic or empirical ("internal"). Quine replies that distinguishing meaning-rule shifts from empirical adjustments collapses without a sharp analytic-synthetic line—making "Do numbers exist?" a pragmatic-scientific question alongside "Do electrons exist?"',
    teachingTakeaway:
      'Kill the analytic-synthetic split and Carnap’s internal/external firewall falls: ontology becomes continuous with empirical science.',
    distractorAnalysis: {
      1: {
        trapName: 'Carnapian Submission Error',
        whyTempting: 'Quine deeply admired Carnap.',
        refutation: 'Quine explicitly argued *against* Carnap’s framework firewall in 1951.',
      },
      2: {
        trapName: 'Platonist Overstatement',
        whyTempting: 'Quine accepts sets via indispensability.',
        refutation: 'Quine treats mathematical posits as naturalistically *continuous with empirical physics*, not supernatural Platonic realms.',
      },
      3: {
        trapName: 'Ontological Nihilism',
        whyTempting: 'Denying Carnapian metaphysics sounds anti-ontological.',
        refutation: 'Quine actively *revived* serious ontology via his quantificational criterion.',
      },
    },
  },
  {
    id: 'rec-q125',
    number: 125,
    tier: 'Advanced',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    topic: 'Wittgenstein PI §50: The Standard Meter & Instruments of Language',
    sourceAnchor: 'Ludwig Wittgenstein, Philosophical Investigations (1953), §50',
    stem: 'Why does Wittgenstein write in Philosophical Investigations §50 that of the standard meter bar in Paris "one can say neither that it is one metre long, nor that it is not one metre long"?',
    options: [
      'Because French engineers had not yet invented metal measuring sticks in 1953',
      'Because in the language-game of measurement, the standard bar functions not as a *thing represented* (to be checked against the norm), but as the *means/instrument of representation*—like a canonical color sample',
      'Because Wittgenstein proved that physical lengths change unpredictably every second',
      'Because only non-spatial mental images can measure physical lengths',
    ],
    correctIndex: 1,
    correctExplanation:
      'Critiquing *Tractatus* indestructible simples ("nothing can say of an element that it exists"), Wittgenstein points to the Parisian meter bar and color swatch: inside their measuring game, they serve as the defining *paradigm/rule* rather than something measured by itself—neither possessing nor lacking the measured property in the same sense.',
    teachingTakeaway:
      'Paradigms/samples (meter bar, sepia swatch) are *instruments of the language-game*, not objects tested by that game.',
    distractorAnalysis: {
      0: {
        trapName: 'Historical Literalism',
        whyTempting: 'The platinum-iridium bar existed in Sèvres since 1889.',
        refutation: 'Wittgenstein’s remark is grammatical/conceptual about the role of a measuring paradigm.',
      },
      2: {
        trapName: 'Physical Relativism',
        whyTempting: 'Thermal expansion affects metal bars.',
        refutation: 'Kripke later engages thermal expansion (Lecture I), whereas Wittgenstein §50 highlights the *logical-grammatical status* of a paradigm sample.',
      },
      3: {
        trapName: 'Mentalist Inversion',
        whyTempting: 'Mentions inner representations.',
        refutation: 'Wittgenstein specifically replaces inner mental samples with *public physical instruments* like color charts.',
      },
    },
  },
  {
    id: 'rec-q126',
    number: 126,
    tier: 'Advanced',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    topic: 'Frankfurt: Volitional Necessity & The Reasons of Love',
    sourceAnchor: 'Harry G. Frankfurt, The Importance of What We Care About (1988); The Reasons of Love (2004)',
    stem: 'Why does Harry Frankfurt view "volitional necessity"—exemplified by Martin Luther’s "Here I stand; I can do no other"—as an enhancement of personal autonomy rather than an unfree compulsion?',
    options: [
      'Because Luther was threatened by external physical torture forcing his tongue to speak',
      'Because the impossibility arises from wholehearted identification with what one fundamentally *cares about* or loves, defining the stable core of one’s own will rather than an alien external force overpowering it',
      'Because caring about something is identical to lacking all desires completely',
      'Because Frankfurt endorses strict Kantian categorical duty detached from love',
    ],
    correctIndex: 1,
    correctExplanation:
      'Just as a loving parent literally cannot bring herself to abandon her child, volitional necessity binds the will *from within* through wholehearted love and constitutive caring—so the inability to choose betrayal is the highest integrity of selfhood, not helpless compulsion like addiction.',
    teachingTakeaway:
      'Addiction = alien compulsion defeating your will; Volitional Necessity = constitutive caring defining the unshakeable boundaries of your will.',
    distractorAnalysis: {
      0: {
        trapName: 'External Coercion Confusion',
        whyTempting: '"I can do no other" sounds like coercion.',
        refutation: 'Frankfurt explicitly contrasts *volitional necessity* (internal wholehearted commitment) with external duress or alien impulse.',
      },
      2: {
        trapName: 'Apathy Distortion',
        whyTempting: 'Uses Stoic absence of conflict.',
        refutation: 'Caring is an intensely invested volitional structure, the opposite of apathy.',
      },
      3: {
        trapName: 'Kantian Subordination Error',
        whyTempting: 'Kant grounded autonomy in impartial moral law.',
        refutation: 'In *The Reasons of Love*, Frankfurt deliberately elevates non-impartial *love* (e.g., for one’s own child) above pure moral duty as a primary source of practical reasons.',
      },
    },
  },
  {
    id: 'rec-q127',
    number: 127,
    tier: 'Advanced',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    topic: 'Watson: Valuational vs. Motivational Systems',
    sourceAnchor: 'Gary Watson, "Free Agency" (Journal of Philosophy, 1975)',
    stem: 'What alternative Platonic diagnosis of unfree action does Gary Watson propose in "Free Agency" (1975) to replace Harry Frankfurt’s hierarchy of first- and second-order desires?',
    options: [
      'A clash between an agent’s *valuational system* (what the agent judges good and worth pursuing) and their *motivational system* (non-rational appetites moving them independently of value judgments)',
      'A strict hierarchy of fifth- and sixth-order desires inside every decision',
      'An immaterial libertarian soul leaping above all causes',
      'Pure Humean equality among all impulses without any distinction between value and appetite',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dissatisfied with Frankfurt’s "higher-order desire" regress (what if my second-order desire is itself shallow or neurotic?), Watson returns to Plato’s *Republic*: free agency aligns action with what one *values* as good, whereas unfreedom (addiction, phobia) occurs when motivation diverges from valuation.',
    teachingTakeaway:
      'Frankfurt = First-order vs. Second-order desires; Watson = *Motivational* impulses vs. *Valuational* judgments of the good.',
    distractorAnalysis: {
      1: {
        trapName: 'Regress Attribution Error',
        whyTempting: 'Watson critiques Frankfurt’s regress.',
        refutation: 'Watson rejects climbing to 5th/6th-order desires precisely because valuing is a distinct *evaluative* stance, not another brute desire.',
      },
      2: {
        trapName: 'Libertarian Misplacement',
        whyTempting: 'Free agency debates include libertarians.',
        refutation: 'Watson’s 1975 model is an internalist compatibilist account of self-determination.',
      },
      3: {
        trapName: 'Humean Collapse',
        whyTempting: 'Watson discusses Humean vs. Platonic models.',
        refutation: 'Watson explicitly sides with Plato against Hume by insisting evaluative reason differs in kind from mere appetite.',
      },
    },
  },
  {
    id: 'rec-q128',
    number: 128,
    tier: 'Advanced',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    topic: 'Rawls: The Law of Peoples & Global Justice',
    sourceAnchor: 'John Rawls, The Law of Peoples (1999)',
    stem: 'Why does John Rawls reject extending his domestic *Difference Principle* globally across all nations in The Law of Peoples (1999)?',
    options: [
      'Because Rawls thinks poor countries deserve poverty due to moral laziness',
      'Because peoples—unlike individuals in one domestic society—share collective political autonomy and varying public cultures; global justice requires a *duty of assistance* enabling "burdened societies" to become well-ordered, not permanent cross-border wealth equalization',
      'Because Rawls endorsed Nozickian global anarcho-capitalism in 1999',
      'Because international law forbids all humanitarian aid between sovereign nations',
    ],
    correctIndex: 1,
    correctExplanation:
      'Against cosmopolitans like Charles Beitz and Thomas Pogge, Rawls posits a two-stage international Original Position of *peoples* (including non-liberal "decent hierarchical peoples"), arguing that once every society achieves decent self-governing institutions via the *duty of assistance*, differing national choices about savings or leisure make an ongoing global Difference Principle unjustifiably intrusive.',
    teachingTakeaway:
      'Rawls’s *Law of Peoples*: domestic = Difference Principle; international = *Duty of Assistance* up to decent self-rule, respecting pluralism of peoples.',
    distractorAnalysis: {
      0: {
        trapName: 'Moralistic Caricature',
        whyTempting: 'Rawls gives an example of two countries making different industrialization/leisure choices.',
        refutation: 'Rawls insists on *duty of assistance* for burdened societies lacking resources or political stability, never blaming poor citizens.',
      },
      2: {
        trapName: 'Libertarian Conversion',
        whyTempting: 'Both oppose global redistribution.',
        refutation: 'Rawls maintains strong domestic egalitarianism and substantial global human rights/assistance duties.',
      },
      3: {
        trapName: 'Realpolitik Misreading',
        whyTempting: 'International relations realism limits moral duties.',
        refutation: 'Rawls makes the *duty of assistance* a strict moral duty of well-ordered peoples, not optional charity.',
      },
    },
  },
  {
    id: 'rec-q129',
    number: 129,
    tier: 'Advanced',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    topic: 'Nozick: The Lockean Proviso & Waterhole Example',
    sourceAnchor: 'Robert Nozick, Anarchy, State, and Utopia (1974), Ch. 7 ("The Lockean Proviso")',
    stem: 'How does Robert Nozick modify John Locke’s proviso on initial property acquisition ("enough and as good left for others") in Anarchy, State, and Utopia?',
    options: [
      'He eliminates all restrictions on monopoly ownership, allowing someone to hoard the desert’s sole waterhole and charge anything',
      'He weakens it to a *non-worsening condition* (others are not made worse off overall than under common unowned baseline use)—so appropriating the *only* surviving waterhole in a desert violates the proviso and limits property rights',
      'He requires dividing every natural resource equally every ten years',
      'He replaces Lockean acquisition entirely with Rawls’s Veil of Ignorance',
    ],
    correctIndex: 1,
    correctExplanation:
      'Nozick notes strict "enough and as good" triggers a "zipping back" impossibility if every finite resource runs out. Instead, his weak Lockean Proviso requires not worsening others’ baseline position—meaning even legitimate prior appropriation cannot monopolize the sole remaining oasis or medical cure without compensation.',
    teachingTakeaway:
      'Nozick’s Lockean Proviso = "don’t worsen others’ baseline": owning the last surviving desert waterhole triggers an entitlement limit.',
    distractorAnalysis: {
      0: {
        trapName: 'Absolutist Libertarian Caricature',
        whyTempting: 'Nozick defends strong private property.',
        refutation: 'Nozick explicitly uses the single desert waterhole as *his own counterexample* proving property rights are constrained by the Lockean Proviso.',
      },
      2: {
        trapName: 'Periodic Pattern Relapse',
        whyTempting: 'Equal division sounds Lockean.',
        refutation: 'Periodic redistribution is an end-state pattern Nozick rejects.',
      },
      3: {
        trapName: 'Rawlsian Swap',
        whyTempting: 'Nozick engages Rawls heavily in Ch. 7.',
        refutation: 'Nozick critiques Rawls using historical Lockean entitlement.',
      },
    },
  },
  {
    id: 'rec-q130',
    number: 130,
    tier: 'Advanced',
    subfield: 'Genealogy, Deconstruction & Feminist Performativity',
    topic: 'Butler: Materialization & The Constitutive Abject',
    sourceAnchor: 'Judith Butler, Bodies That Matter (1993), Introduction & Ch. 1',
    stem: 'In Bodies That Matter (1993), how does Judith Butler refute critics who charged that *Gender Trouble* treated sexed bodies as weightless linguistic constructs you could swap like outfits?',
    options: [
      'By conceding that biological anatomy stands wholly outside cultural norms after all',
      'By reconceiving "matter" not as a blank inert surface or pure fiction, but as a *process of materialization* that stabilizes over time under compelled regulatory schemas—producing intelligible bodies alongside a repudiated "abject" outside',
      'By claiming physical weight and biological illness are mere verbal metaphors',
      'By rejecting performativity completely in favor of Freudian biological determinism',
    ],
    correctIndex: 1,
    correctExplanation:
      'Butler argues voluntarist critics misread performativity as theatrical free choice ("putting on gender like a morning wardrobe"). Instead, *Bodies That Matter* emphasizes *forced reiteration*: norms literally materialize what counts as viable, legible sexed bodies by casting unintelligible variations into the excluded "abject."',
    teachingTakeaway:
      'Gender isn’t a morning outfit choice: *materialization* sediments norms into durable bodies by policing the "abject" border.',
    distractorAnalysis: {
      0: {
        trapName: 'Retreat Error',
        whyTempting: 'Critics pushed Butler to admit pre-discursive sex.',
        refutation: 'Butler refuses any appeal to unmediated "raw sex," showing every access to bodily materiality passes through normative frames.',
      },
      2: {
        trapName: 'Linguistic Idealism Strawman',
        whyTempting: 'Wordplay in "matter/materialization."',
        refutation: 'Butler explicitly states physical pain, birth, and death are real, arguing only that *intelligibility as a sexed subject* is materialized normatively.',
      },
      3: {
        trapName: 'Theory Abandonment Error',
        whyTempting: 'Clarifications often look like retractions.',
        refutation: '*Bodies That Matter* deepens and defends performativity via Derridean citationality.',
      },
    },
  },
  {
    id: 'rec-q131',
    number: 131,
    tier: 'Advanced',
    subfield: 'Genealogy, Deconstruction & Feminist Performativity',
    topic: 'Derrida: The Double Gesture of Deconstruction',
    sourceAnchor: 'Jacques Derrida, Positions (1972), "Interview with Jean-Louis Houdebine and Guy Scarpetta"',
    stem: 'Why does Jacques Derrida insist in *Positions* (1972) that deconstruction cannot stop at simply inverting traditional metaphysical hierarchies (e.g., valuing writing over speech or absence over presence)?',
    options: [
      'Because mere reversal leaves the underlying binary system intact; deconstruction requires a *double gesture*—first overturning the hierarchy, then *displacing* the entire opposition via undecidables like *différance* or *trace*',
      'Because deconstruction’s real goal is preserving classical hierarchy unchanged',
      'Because Derrida rejects reading philosophical texts closely',
      'Because speech and writing are identical physical sounds',
    ],
    correctIndex: 0,
    correctExplanation:
      'Derrida warns that leaping straight beyond binaries ignores the real historical violence inside classical oppositions, while stopping at simple reversal ("writing is superior to speech") stays trapped inside the old metaphysics. Only the two-step double gesture—overturning *and* irruptive displacement—transforms the field.',
    teachingTakeaway:
      'Deconstruction = 2 steps: (1) Invert the oppressive hierarchy, (2) Displace the binary framework itself with an undecidable.',
    distractorAnalysis: {
      1: {
        trapName: 'Conservative Misread',
        whyTempting: 'Deconstruction reads canonical classics carefully.',
        refutation: 'Derrida systematically dismantles traditional metaphysics of presence rather than preserving it.',
      },
      2: {
        trapName: 'Anti-Textual Caricature',
        whyTempting: 'Deconstruction is stereotyped as playful free-association.',
        refutation: 'Derrida insists close philological reading of textual structure is indispensable to locate internal fissures.',
      },
      3: {
        trapName: 'Identity Fallacy',
        whyTempting: 'Derrida says speech relies on *arche-writing*.',
        refutation: 'Saying speech shares differential *trace* structure is not claiming acoustic sound and ink marks are physically identical.',
      },
    },
  },
  {
    id: 'rec-q132',
    number: 132,
    tier: 'Advanced',
    subfield: 'Radical Translation, Interpretation & Anti-Skepticism',
    topic: 'Quine: Indeterminacy of Translation vs. Underdetermination of Physics',
    sourceAnchor: 'W.V.O. Quine, "On the Reasons for Indeterminacy of Translation" (Journal of Philosophy, 1970)',
    stem: 'How does Quine distinguish his *indeterminacy of translation* thesis from the standard Duhem-Quine *underdetermination of empirical physics*?',
    options: [
      'Translation is empirically determinable by pointing, whereas physics has zero facts',
      'Underdetermination still leaves an objective physical truth even if rival theories fit all observations equally well, whereas indeterminacy of translation goes *further*—even after fixing all physical truth, rival translation manuals remain empirically equivalent with *no hidden semantic fact of the matter*',
      'Both terms denote identical phenomena with zero conceptual difference',
      'Indeterminacy affects only extinct ancient languages, never living speech',
    ],
    correctIndex: 1,
    correctExplanation:
      'In 1970, Quine insists indeterminacy is "parallel but additional to" physical underdetermination: even if we grant one unique complete physical truth about every subatomic particle and verbal disposition, there still remains no physical or mental fact choosing between "rabbit" and "undetached rabbit part."',
    teachingTakeaway:
      'Physics underdetermination = multiple theories fit data (there’s still physical reality); Translation indeterminacy = even *given* all physical facts, no semantic fact selects one manual.',
    distractorAnalysis: {
      0: {
        trapName: 'Complete Inversion',
        whyTempting: 'Physicalism sounds rock-solid while translation feels messy.',
        refutation: 'Gets both poles backwards: Quine holds physical truth is real even when underdetermined, whereas semantic meaning-facts don’t exist above behavioral dispositions.',
      },
      2: {
        trapName: 'Conflation Trap',
        whyTempting: 'Textbooks often lump "underdetermination" and "indeterminacy" together.',
        refutation: 'Quine wrote his 1970 paper specifically to stop readers from collapsing the two distinct theses.',
      },
      3: {
        trapName: 'Historical Distance Illusion',
        whyTempting: 'Translating ancient dead languages is hard.',
        refutation: 'Quine explicitly says radical translation "begins at home"—even English-to-English homophonic vs. proxy manuals illustrate indeterminacy.',
      },
    },
  },
  {
    id: 'rec-q133',
    number: 133,
    tier: 'Advanced',
    subfield: 'Radical Translation, Interpretation & Anti-Skepticism',
    topic: 'Quine: Ontological Relativity & Proxy Functions',
    sourceAnchor: 'W.V.O. Quine, "Ontological Relativity" (1968)',
    stem: 'What does Quine’s "proxy function" argument in "Ontological Relativity" (1968) establish about asking "what a theory’s objects really are"?',
    options: [
      'Using a one-to-one mapping (e.g., swapping every physical object with its "cosmic complement" or Gödel number) leaves every sentence’s truth-value and observational link untouched—showing ontology makes sense only *relative* to a background language accepted at face value',
      'Proxy functions prove that only mathematical numbers exist and physical tables do not',
      'Native speakers secretly think in Gödel numbers before learning everyday nouns',
      'Pointing directly at a table stops all reference permutation without needing a background language',
    ],
    correctIndex: 0,
    correctExplanation:
      'A proxy function *f* maps every object *x* to *f(x)* (like its spatial complement or a number) while reinterpreting predicates *P* as "is *f* of a *P*." Every sentence retains its exact truth value and sensory tie—forcing Quine’s conclusion that reference is only determinable relative to a home background manual.',
    teachingTakeaway:
      'Proxy functions permute every object uniformly without breaking truth or observation: specifying reference requires a background language.',
    distractorAnalysis: {
      1: {
        trapName: 'Pythagorean Eliminativism',
        whyTempting: 'Quine mentions Pythagorean reduction to numbers.',
        refutation: 'Proxy functions show *symmetry/relativity* across interpretations, not that numbers are uniquely fundamental.',
      },
      2: {
        trapName: 'Psychologism Error',
        whyTempting: 'Cognitive science tests mental coding.',
        refutation: 'Proxy functions are purely formal semantic reinterpretations proving ontological relativity.',
      },
      3: {
        trapName: 'Ostensive Escape Myth',
        whyTempting: 'Pointing feels immune to mathematical permutation.',
        refutation: 'Quine insists even "rabbit" vs. "rabbit-complement" permutes systematically alongside predicates and demonstratives.',
      },
    },
  },
  {
    id: 'rec-q134',
    number: 134,
    tier: 'Advanced',
    subfield: 'Radical Translation, Interpretation & Anti-Skepticism',
    topic: 'Wittgenstein On Certainty: Critique of G.E. Moore',
    sourceAnchor: 'Ludwig Wittgenstein, On Certainty (1969), §§10, 151, 481',
    stem: 'Why does Wittgenstein criticize G.E. Moore’s famous "Proof of an External World" ("Here is one hand... therefore external objects exist") in On Certainty?',
    options: [
      'Because Wittgenstein agrees with Cartesian skeptics that we probably have no hands',
      'Because Moore treats hinge certainties as ordinary empirical propositions we *know* on stronger grounds—whereas in ordinary non-skeptical life, claiming "I know here is a hand" lacks intelligible grounds and meaningful doubt',
      'Because Moore failed to hold up both hands in front of the audience',
      'Because Wittgenstein defends Berkeleyan idealism claiming hands are purely mental ideas',
    ],
    correctIndex: 1,
    correctExplanation:
      'Wittgenstein diagnoses Moore and the skeptic as sharing the same mistake: assuming "Here is a hand" is an empirical knowledge-claim whose certainty rests on evidence. In fact, if you aren’t sure you have a hand, looking closer cannot verify your eyes either—making Moore’s "I know" conceptually idle outside specific specialized doubt contexts.',
    teachingTakeaway:
      'Wittgenstein rejects *both* Moore’s "I know!" and the skeptic’s "You don’t know!": hinges sit outside the evidence-and-doubt game.',
    distractorAnalysis: {
      0: {
        trapName: 'Skeptical Capture',
        whyTempting: 'Critiquing Moore’s anti-skeptical proof sounds skeptical.',
        refutation: 'Wittgenstein simultaneously dissolves global skepticism (§115: "the game of doubting itself presupposes certainty").',
      },
      2: {
        trapName: 'Biographical Distortion',
        whyTempting: 'Moore famously gestured with his hands at the British Academy in 1939.',
        refutation: 'Moore *did* hold up both hands; Wittgenstein’s critique is purely conceptual regarding the grammar of "know."',
      },
      3: {
        trapName: 'Idealist Misreading',
        whyTempting: 'Idealists deny external material worlds.',
        refutation: 'Wittgenstein treats everyday physical world-involvement as the unquestioned *riverbed* of human action.',
      },
    },
  },
  {
    id: 'rec-q135',
    number: 135,
    tier: 'Advanced',
    subfield: 'Radical Translation, Interpretation & Anti-Skepticism',
    topic: 'Davidson: Critique of Conceptual Schemes ("Third Dogma")',
    sourceAnchor: 'Donald Davidson, "On the Very Idea of a Conceptual Scheme" (1974)',
    stem: 'How does Donald Davidson refute Thomas Kuhn and Benjamin Whorf’s idea of radically "incommensurable" or untranslatable conceptual schemes?',
    options: [
      'By showing that both *total* untranslatability (we’d have zero reason to identify unintelligible behavior as a *language* at all) and *partial* untranslatability (recognizable only against massive shared agreement) undermine the dualism between "scheme" and "unconceptualized content"',
      'By declaring that every language on Earth shares identical vocabulary and idioms',
      'By endorsing Quine’s two dogmas of empiricism to defend scheme relativism',
      'By claiming scientific paradigms never change across history',
    ],
    correctIndex: 0,
    correctExplanation:
      'Davidson examines the metaphor of differing conceptual schemes "organizing" or "fitting" raw sensory content. Total failure of translation leaves us unable even to classify sounds as meaningful speech; partial failure makes sense only via massive background shared truth—dissolving the "third dogma" of scheme-content dualism.',
    teachingTakeaway:
      'Total untranslatability → not even recognizable as speech; Partial → presupposes massive shared common ground. Bye-bye, Third Dogma!',
    distractorAnalysis: {
      1: {
        trapName: 'Uniformity Caricature',
        whyTempting: 'Rejecting conceptual relativism sounds like claiming everyone agrees.',
        refutation: 'Davidson readily grants vast cultural and scientific disagreements—arguing only that *intelligibly stating* disagreement requires massive shared background truth.',
      },
      2: {
        trapName: 'Quine-Dogma Reversal',
        whyTempting: 'Davidson calls scheme-content the *third* dogma.',
        refutation: 'Davidson *extends* Quine’s rejection of the first two dogmas, warning Quine himself slipped back toward the third via "sensory stimulations."',
      },
      3: {
        trapName: 'History-of-Science Denial',
        whyTempting: 'Targets Kuhn’s paradigms.',
        refutation: 'Davidson affirms dramatic scientific theory-change while denying it creates mutually untranslatable worlds.',
      },
    },
  },
  {
    id: 'rec-q136',
    number: 136,
    tier: 'Advanced',
    subfield: 'Analytic Metaphysics, Modality & Post-Analytic Synthesis',
    topic: 'Kripke: Necessity of Origin',
    sourceAnchor: 'Saul Kripke, Naming and Necessity (1980), Lecture III & Footnote 56',
    stem: 'In Lecture III of Naming and Necessity, what *de re* essentialist claim does Saul Kripke defend using a wooden table and Queen Elizabeth II?',
    options: [
      'That every table necessarily keeps the exact same scratches and paint color in all worlds',
      'That an artifact or organism necessarily originates from the actual physical matter (block of wood) or biological gametes from which it in fact originated—even though those origins alone aren’t *sufficient* without assembly',
      'That biological parents can swap gametes retroactively across possible worlds',
      'That essential properties are strictly a priori dictionary definitions',
    ],
    correctIndex: 1,
    correctExplanation:
      'Kripke asks whether *this* wooden table could have been made from a completely different block of wood (or ice from the Thames)—arguing no: a qualitatively identical table made from another block would be a *different* table! Likewise, a person originating from entirely different sperm and egg would not be Queen Elizabeth.',
    teachingTakeaway:
      'Origin is *necessary* (same table/person could not come from totally different wood/gametes) though not *sufficient* (same wood could remain a log).',
    distractorAnalysis: {
      0: {
        trapName: 'Accidental-Intrinsic Collapse',
        whyTempting: 'Essentialism sounds rigid.',
        refutation: 'Scratching, painting, or moving the table are classic *contingent/accidental* properties, contrasting sharply with *origin*.',
      },
      2: {
        trapName: 'Anti-Essentialist Reversal',
        whyTempting: 'Counterfactuals let us imagine different parents.',
        refutation: 'Kripke argues imagining Elizabeth having Truman’s parents is an *epistemic* illusion—someone looking like her in that scenario wouldn’t actually be *her*.',
      },
      3: {
        trapName: 'Positivist Essentialism Error',
        whyTempting: 'Prior philosophers equated essence with analytic definition.',
        refutation: 'Kripke’s *de re* biological and material origin essences are Paradigm cases of the *necessary a posteriori*.',
      },
    },
  },
  {
    id: 'rec-q137',
    number: 137,
    tier: 'Advanced',
    subfield: 'Analytic Metaphysics, Modality & Post-Analytic Synthesis',
    topic: 'Strawson: Persons, M-Predicates & P-Predicates',
    sourceAnchor: 'P.F. Strawson, Individuals (1959), Ch. 3 ("Persons")',
    stem: 'In Chapter 3 of *Individuals* (1959), why does P.F. Strawson argue that the concept of a *person* is logically primitive—neither a Cartesian pure mind attached to a body nor a mere mechanical body?',
    options: [
      'Because a person is a single basic subject to whom *both* M-predicates (material properties like weight/height) and P-predicates (mental states like pain/intention) apply—and self-ascribing P-predicates requires public criteria for ascribing them to *others*',
      'Because Strawson claims human beings have no physical weight or spatial location',
      'Because behavioral criteria can never provide evidence about another person’s mind',
      'Because "persons" are purely fictional entities derived from disembodied souls',
    ],
    correctIndex: 0,
    correctExplanation:
      'Strawson refutes both Cartesian dualism and the "no-ownership" view (attributing experiences to nobody): you cannot grasp "I am depressed" as *mine* unless you already understand the predicate "...is depressed" as applicable to *others* via logically adequate behavioral criteria—forcing persons (bearers of both M- and P-predicates) to be basic.',
    teachingTakeaway:
      'One basic subject carries both M-predicates (body) and P-predicates (mind); no self-ascription of pain without other-ascription criteria.',
    distractorAnalysis: {
      1: {
        trapName: 'Pure-Ego Inversion',
        whyTempting: 'Descartes treats the "I" as non-spatial.',
        refutation: 'Strawson insists M-predicates apply essentially to persons alongside P-predicates.',
      },
      2: {
        trapName: 'Other-Minds Skepticism',
        whyTempting: 'Skeptics separate inner feelings from outer wincing.',
        refutation: 'Strawson argues behavioral expressions are *logically adequate criteria* (neither inductive guesses nor reductive identities) for P-predicates.',
      },
      3: {
        trapName: 'Derivative-Personhood Trap',
        whyTempting: 'Dualism defines persons as soul + body.',
        refutation: 'Strawson makes "person" *conceptually prior* to disembodied mind or bare corpse—a pure consciousness is only a secondary *attenuated* concept.',
      },
    },
  },

  // ==================== SET III: EXPERT (Q138-Q150) ====================
  {
    id: 'rec-q138',
    number: 138,
    tier: 'Expert',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    topic: 'Quine: Naturalism’s Anti-Circularity Defense',
    sourceAnchor: 'W.V.O. Quine, "Epistemology Naturalized" (1969); Roots of Reference (1974)',
    stem: 'How does Quine answer the standard objection that using empirical psychology and physiology to study how humans gain scientific knowledge is *viciously circular*?',
    options: [
      'He concedes the circle is vicious and abandons empirical psychology for Cartesian meditations',
      'He claims empirical psychology is strictly analytic and therefore requires no evidence',
      'He replies that circularity is fatal *only* to the traditional foundationalist goal of deducing science from outside science; once foundationalist validation is abandoned, science naturally uses its own best empirical findings to explain how sensory stimulation generates theory',
      'He insists that human sense organs play zero causal role in empirical science',
    ],
    correctIndex: 2,
    correctExplanation:
      'Quine explicitly welcomes the "scruples against circularity" objection: if you wanted to *prove* physics from sense-data without assuming physics, using neurobiology would beg the question. Once translational reduction fails and we ask instead *how* physical organisms construct science from nerve-endings, using natural science is completely legitimate.',
    teachingTakeaway:
      'Circularity breaks external *validation* (Descartes/Carnap); it is completely virtuous inside Quine’s naturalized *explanation*.',
    distractorAnalysis: {
      0: {
        trapName: 'Cartesian Capitulation',
        whyTempting: 'Critics constantly charge Quine with circularity.',
        refutation: 'Quine embraces naturalism *precisely because* Cartesian first philosophy failed.',
      },
      1: {
        trapName: 'Analyticity Relapse',
        whyTempting: 'Analytic truths wouldn’t beg empirical questions.',
        refutation: 'Quine demolished analyticity in 1951 and treats psychology as thoroughly empirical.',
      },
      3: {
        trapName: 'Rationalist Distortion',
        whyTempting: 'Minimizes sensory roles.',
        refutation: 'Nerve-ending "surface irritations" are the exact empirical input of Quine’s naturalized epistemology.',
      },
    },
  },
  {
    id: 'rec-q139',
    number: 139,
    tier: 'Expert',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    topic: 'Davidson: Coherence Theory & The Omniscient Interpreter',
    sourceAnchor: 'Donald Davidson, "A Coherence Theory of Truth and Knowledge" (1983)',
    stem: 'Why does Donald Davidson invoke a hypothetical "omniscient interpreter" in "A Coherence Theory of Truth and Knowledge" (1983) to prove that most of our ordinary empirical beliefs must be true?',
    options: [
      'To prove theology is required before any human language can be learned',
      'To argue that even an omniscient interpreter interpreting a rational speaker must apply the Principle of Charity—forcing the speaker’s coherent beliefs to mostly match objective reality, thereby undercutting global Cartesian skepticism',
      'To defend pure coherentism where external physical objects have zero causal connection to thought',
      'To endorse radical skepticism by showing even God cannot interpret human speech',
    ],
    correctIndex: 1,
    correctExplanation:
      'Davidson pairs coherentism about justification ("only a belief can justify a belief") with externalist causation about content: since an omniscient interpreter knows every truth AND must optimize agreement via Charity to interpret a speaker’s beliefs, a speaker’s coherent body of beliefs cannot be massively false (and skeptics like Foley later debated whether this presupposes Charity holds for omniscient minds!).',
    teachingTakeaway:
      'Davidson’s anti-skeptical wedge: Charity applied by an *omniscient* interpreter means coherent belief systems are mostly *true*.',
    distractorAnalysis: {
      0: {
        trapName: 'Theological Literalism',
        whyTempting: 'Uses "omniscient interpreter."',
        refutation: 'It is a purely formal epistemic thought experiment (like Laplace’s demon), not theology.',
      },
      2: {
        trapName: 'Internalist Coherentism Trap',
        whyTempting: 'Title is "A Coherence Theory of Truth and Knowledge."',
        refutation: 'Davidson explicitly argues "coherence yields correspondence" because *distal worldly causes* anchor the meanings of perceptual beliefs.',
      },
      3: {
        trapName: 'Skeptical Inversion',
        whyTempting: 'Critics (Foley, Fumerton) claim Davidson begs the question against skeptics.',
        refutation: 'Davidson’s own intended conclusion is decisively *anti-skeptical*, refuting global BIV error.',
      },
    },
  },
  {
    id: 'rec-q140',
    number: 140,
    tier: 'Expert',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    topic: 'Wittgenstein: Moore’s Paradox (PI Part II §x)',
    sourceAnchor: 'Ludwig Wittgenstein, Philosophical Investigations (1953), Part II, §x (PPF §§87–110)',
    stem: 'Why does Wittgenstein place great philosophical weight on Moore’s Paradox ("It is raining, but I don’t believe that it is raining") in Part II of Philosophical Investigations?',
    options: [
      'Because "I believe it is raining" is not a detached third-person autobiographical report about one’s inner brain—in first-person present tense, asserting "p" and expressing "I believe p" overlap pragmatically, so negating belief undermines the assertion itself',
      'Because the sentence is a formal logical contradiction of the form P ∧ ¬P',
      'Because meteorologists never believe their own weather forecasts',
      'Because Wittgenstein accepts Cartesian privileged observation of inner belief states',
    ],
    correctIndex: 0,
    correctExplanation:
      'In past tense or third person ("It was raining, though I didn’t believe it"), there is no absurdity at all! Yet first-person present assertion ("It is raining, and I don’t believe it") is absurd without being formally P ∧ ¬P—exposing the grammar of "I believe" as an epistemic/assertoric commitment rather than introspective description of an inner mechanism.',
    teachingTakeaway:
      '"p, but I don’t believe p" isn’t a logical contradiction (it could be *true*!), yet it’s assertorically absurd—proving "I believe" isn’t neutral self-observation.',
    distractorAnalysis: {
      1: {
        trapName: 'Formal Contradiction Error',
        whyTempting: 'The absurdity feels contradiction-like.',
        refutation: 'Notice it can easily be *true* (rain falls while I doubt it!) and makes perfect sense in third-person ("It’s raining, though he doesn’t believe it").',
      },
      2: {
        trapName: 'Empirical Nonsense',
        whyTempting: 'Focuses on weather example.',
        refutation: 'Rain is Moore’s placeholder for *any* contingent assertion p.',
      },
      3: {
        trapName: 'Introspectionist Reversal',
        whyTempting: '"I believe" sounds introspective.',
        refutation: 'Wittgenstein uses Moore’s paradox specifically to *refute* treating "I believe p" as inner-object observation.',
      },
    },
  },
  {
    id: 'rec-q141',
    number: 141,
    tier: 'Expert',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    topic: 'Pereboom: The Four-Case Manipulation Argument',
    sourceAnchor: 'Derk Pereboom, Living Without Free Will (2001), Ch. 4; Free Will, Agency, and Meaning in Life (2014)',
    stem: 'How does Derk Pereboom’s "Four-Case Manipulation Argument" attack compatibilist accounts of moral responsibility like Harry Frankfurt’s and Fischer-Ravizza’s?',
    options: [
      'It concedes Case 1 (direct moment-by-moment neuroscientist control) leaves Professor Plum fully blameworthy',
      'By constructing four progressively subtler cases—from direct neural manipulation (Case 1) through early childhood conditioning (Case 2/3) to ordinary causal determinism (Case 4)—arguing there is no morally relevant boundary distinguishing covert manipulation from causal determinism',
      'It proves that libertarian agent-causation is empirically verified in brain scans',
      'It argues that Frankfurt-style Black and Jones counterexamples prove compatibilism is true',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Case 1, neuroscientists program Professor Plum directly yet give him second-order volitions and moderate reasons-responsiveness—satisfying compatibilist criteria! Pereboom challenges compatibilists to show a principled difference between Case 1, early indoctrination (Cases 2–3), and natural causal determinism (Case 4), concluding none holds.',
    teachingTakeaway:
      'Four-Case Argument = Sorites bridge from obvious brainwashing (Case 1) to determinism (Case 4) while preserving compatibilist criteria throughout.',
    distractorAnalysis: {
      0: {
        trapName: 'Hardline Bullet-Biting Attribution',
        whyTempting: 'Some compatibilists (like McKenna) bite the bullet on Case 1.',
        refutation: 'Pereboom designs Case 1 expecting strong intuitive agreement that Plum is *not* blameworthy under direct neuro-control.',
      },
      2: {
        trapName: 'Libertarian Misattribution',
        whyTempting: 'Pereboom is a famous incompatibilist.',
        refutation: 'Pereboom is a *hard incompatibilist* (free-will skeptic) who rejects *both* compatibilism and empirical agent-causal libertarianism.',
      },
      3: {
        trapName: 'Compatibilist Inversion',
        whyTempting: 'Pereboom engages Frankfurt cases.',
        refutation: 'Pereboom actually *accepts* Frankfurt cases against PAP while using manipulation to reject *compatibilist* responsibility.',
      },
    },
  },
  {
    id: 'rec-q142',
    number: 142,
    tier: 'Expert',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    topic: 'Parfit: Directly vs. Indirectly Self-Defeating Theories',
    sourceAnchor: 'Derek Parfit, Reasons and Persons (1984), Part I, Chs. 1–4',
    stem: 'In Part I of Reasons and Persons (1984), how does Derek Parfit differentiate a theory that is *indirectly* individually self-defeating (like Consequentialism or S) from one that is *directly* collectively self-defeating?',
    options: [
      'Self-Interest Theory (S) is *indirectly* self-defeating if trying to maximize personal happiness makes you miserable (so S tells you not to be pure S-motivated), whereas S is *collectively* self-defeating in Prisoner’s Dilemmas where every person following S causes everyone to fare worse',
      'Consequentialism can never recommend cultivating partial love or dispositions that ignore utility',
      'A theory is self-defeating only if it contains formal grammatical contradictions',
      'Parfit concludes that Self-Interest Theory (S) succeeds best in collective Prisoner’s Dilemmas',
    ],
    correctIndex: 0,
    correctExplanation:
      'Parfit distinguishes *formal aims* from *substantive recommendations*: Consequentialism (C) and S are *indirectly* self-defeating (C isn’t refuted if becoming a "blameless wrongdoer" who loves family achieves higher utility than calculating utility every second!). However, S is *directly collectively self-defeating* in many-person Prisoner’s Dilemmas—where universal obedience to S produces worse outcomes for *everyone* by S’s own metric.',
    teachingTakeaway:
      'Indirectly self-defeating ≠ false (be a loving friend to maximize good!); Collectively self-defeating = S fails on its *own* terms in Prisoner’s Dilemmas.',
    distractorAnalysis: {
      1: {
        trapName: 'Act-Calculation Rigidity',
        whyTempting: 'Crude consequentialism demands constant utility calculation.',
        refutation: 'Parfit famously defends *indirect consequentialism* ("blameless wrongdoing") against precisely that rigid objection.',
      },
      2: {
        trapName: 'Logical-Syntactic Confusion',
        whyTempting: '"Self-defeating" sounds like logical contradiction.',
        refutation: 'Parfit defines self-defeat in terms of *achieving a theory’s own substantive aims*, not logical syntax.',
      },
      3: {
        trapName: 'Prisoner’s Dilemma Inversion',
        whyTempting: 'S seems rational for each individual defector.',
        refutation: 'That individual rationality is precisely why universal S becomes *collectively* self-defeating.',
      },
    },
  },
  {
    id: 'rec-q143',
    number: 143,
    tier: 'Expert',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    topic: 'Habermas: Co-Originality of Private & Public Autonomy',
    sourceAnchor: 'Jürgen Habermas, Between Facts and Norms (1992/1996), Ch. 3',
    stem: 'How does Jürgen Habermas’s "co-originality" (equiprimordiality) thesis in *Between Facts and Norms* resolve the historic clash between liberal human rights and republican popular sovereignty?',
    options: [
      'By subordinating democratic parliaments permanently to religious natural law',
      'By granting sovereign majorities unlimited power to strip minority free speech',
      'By showing that private individual rights and public democratic self-legislation mutually presuppose each other: citizens can exercise democratic sovereignty only as legally protected equals, while basic rights gain concrete legitimacy only through democratic articulation',
      'By declaring constitutional law incompatible with communicative rationality',
    ],
    correctIndex: 2,
    correctExplanation:
      'Liberals (Locke/early Rawls) risk elevating pre-political rights above democracy; civic republicans (Rousseau) risk subordinating rights to collective will. Habermas proves via the Discourse Principle (D) and legal form that private autonomy (subjective liberties) and public autonomy (participatory democracy) are *equally original* enabling conditions of one another.',
    teachingTakeaway:
      'Co-originality breaks the liberal-vs-republican stalemate: no genuine democracy without protected rights, no legitimate rights without democratic authoring.',
    distractorAnalysis: {
      0: {
        trapName: 'Natural-Law Subordination',
        whyTempting: 'Pre-political rights resemble natural law.',
        refutation: 'Habermas explicitly replaces pre-political natural-law moralism with intersubjective discourse-theoretic *co-originality*.',
      },
      1: {
        trapName: 'Majoritarian Populism',
        whyTempting: 'Popular sovereignty can threaten minorities.',
        refutation: 'Private liberties (equal speech, conscience, association) are *constitutive* of legitimate popular sovereignty for Habermas.',
      },
      3: {
        trapName: 'Anarchist/Critical Inversion',
        whyTempting: 'Earlier Frankfurt thinkers suspected bourgeois law.',
        refutation: '*Between Facts and Norms* develops a thorough constitutional defense of modern law as the indispensable bridge between lifeworld and system.',
      },
    },
  },
  {
    id: 'rec-q144',
    number: 144,
    tier: 'Expert',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    topic: 'Scanlon: The Buck-Passing Account of Value',
    sourceAnchor: 'T.M. Scanlon, What We Owe to Each Other (1998), Ch. 2 ("Values")',
    stem: 'What is T.M. Scanlon’s "buck-passing account" of goodness and value in What We Owe to Each Other (Ch. 2)?',
    options: [
      'Calling something "good" or "valuable" adds a mysterious extra non-natural property alongside natural features that gives an independent reason to choose it',
      'Monetary currency determines all moral worth inside democratic contracts',
      'Being valuable is not itself a separate reason-giving property; rather, it is the purely formal higher-order property of possessing *other* natural properties that provide reasons to admire, protect, or pursue the thing ("passing the normative buck")',
      'Moral agents should shift responsibility onto political institutions whenever dilemmas arise',
    ],
    correctIndex: 2,
    correctExplanation:
      'Against G.E. Moore’s view that "goodness" is an independent non-natural property giving us a reason to favor a thing, Scanlon argues that what gives you a reason to visit a resort or read a poem are its natural qualities (warm waves, vivid imagery)—calling it "good" just passes the reason-giving buck back to those underlying properties.',
    teachingTakeaway:
      'Goodness doesn’t add an extra reason on top of pleasantness or beauty; "being valuable" *passes the buck* to those first-order reason-giving features.',
    distractorAnalysis: {
      0: {
        trapName: 'Moorean Non-Naturalist Foil',
        whyTempting: 'Scanlon is a realist about reasons.',
        refutation: 'Scanlon rejects Moorean *teleological goodness* as an extra first-order property specifically via the buck-passing thesis.',
      },
      1: {
        trapName: 'Idiomatic Pun Trap',
        whyTempting: '"Buck" slangily means dollar.',
        refutation: '"Passing the buck" comes from poker/politics ("deferring responsibility to another"), meaning value defers to natural reason-giving features.',
      },
      3: {
        trapName: 'Responsibility-Shifting Literalism',
        whyTempting: 'Sounds like evading moral accountability.',
        refutation: 'It is a metaethical thesis about *value predicates*, unrelated to shirking personal duty.',
      },
    },
  },
  {
    id: 'rec-q145',
    number: 145,
    tier: 'Expert',
    subfield: 'Genealogy, Deconstruction & Feminist Performativity',
    topic: 'Derrida: "Force of Law" & Undeconstructible Justice',
    sourceAnchor: 'Jacques Derrida, "Force of Law: The \'Mystical Foundation of Authority\'" (1990)',
    stem: 'What paradox does Jacques Derrida articulate in "Force of Law" (1990) regarding the relationship between positive *law* (*droit*) and *justice*?',
    options: [
      'Positive law is calculable, historically constructed, and therefore *deconstructible*, whereas *justice* is an uncalculable, infinite demand toward the singular Other—making justice itself *undeconstructible* ("Deconstruction *is* justice")',
      'Justice and written statutory codes are completely identical, leaving nothing to critique',
      'Deconstruction proves all legal systems should be replaced by arbitrary private violence',
      'A judge renders a just decision solely by mechanically applying algorithms without aporia',
    ],
    correctIndex: 0,
    correctExplanation:
      'Answering critics who accused deconstruction of political nihilism, Derrida separates *droit* (general, codified, deconstructible legal rules backed by force) from *justice* (the unprogrammable aporia of answering responsibly to each unique person’s singular call)—declaring that "deconstruction is justice" because deconstructing rigid law opens space for ethical responsibility.',
    teachingTakeaway:
      'Law (*droit*) = calculable & deconstructible; Justice = incalculable responsibility toward singularity & *undeconstructible*.',
    distractorAnalysis: {
      1: {
        trapName: 'Legal Positivist Assimilation',
        whyTempting: 'Everyday language equates law and justice.',
        refutation: 'Derrida’s entire lecture turns on the irreducible *abyss* separating codified law from justice.',
      },
      2: {
        trapName: 'Nihilist Caricature',
        whyTempting: 'Derrida cites Pascal/Montaigne on law’s "mystical" founding violence.',
        refutation: 'Calling law deconstructible is *good news* for Derrida because it keeps legal reform accountable to infinite justice.',
      },
      3: {
        trapName: 'Mechanical Jurisprudence Error',
        whyTempting: 'Rule-of-law ideals prize strict predictability.',
        refutation: 'Derrida stresses a truly just verdict must pass through the *ordeal of the undecidable* rather than mechanical rule-calculation.',
      },
    },
  },
  {
    id: 'rec-q146',
    number: 146,
    tier: 'Expert',
    subfield: 'Radical Translation, Interpretation & Anti-Skepticism',
    topic: 'Putnam: Model-Theoretic Permutation Argument & Internal Realism',
    sourceAnchor: 'Hilary Putnam, Reason, Truth and History (1981), Ch. 2 & Appendix',
    stem: 'What does Hilary Putnam’s "Model-Theoretic (Permutation) Argument" demonstrate against "Metaphysical Realism"?',
    options: [
      'That even if we hold fixed the truth value of *every sentence* across *every possible world* and all operational constraints, mathematical permutations (e.g., swapping "cat" to refer to cherries and "mat" to trees under adjusted relations) leave truth-conditions unchanged—proving reference cannot be fixed from an external "God’s Eye Point of View"',
      'That human beings literally mistake cherries for domestic cats visually',
      'That formal logic cannot express universal quantifiers cleanly',
      'That Metaphysical Realism effortlessly resolves semantic indeterminacy without magic',
    ],
    correctIndex: 0,
    correctExplanation:
      'In his famous "cat on the mat" permutation proof, Putnam shows that specifying every true sentence in every possible world fails to lock words onto unique mind-independent objects: non-standard interpretations satisfy the exact same total theory! Unless one retreats to magical reference-rays or adopts Putnam’s *internal realism* (reference relative to conceptual schemes/practices), Metaphysical Realism collapses.',
    teachingTakeaway:
      'Even fixing truth across all worlds can’t pin down "cat" vs. "cherry" under uniform permutations—defeating the "God’s Eye View" of Metaphysical Realism.',
    distractorAnalysis: {
      1: {
        trapName: 'Perceptual Absurdity',
        whyTempting: 'Cites the "cat/cherry" example.',
        refutation: 'It is a formal model-theoretic bijection permuting *referents* while keeping *all observational beliefs and truth values invariant*.',
      },
      2: {
        trapName: 'Formal Logic Limitation Error',
        whyTempting: 'Uses Löwenheim-Skolem and permutation theorems.',
        refutation: 'The power of *formal model theory* itself is what generates the unwanted non-intended interpretations.',
      },
      3: {
        trapName: 'Realist Inversion',
        whyTempting: 'Causal realists like David Lewis ("eligibility / natural kinds") replied later.',
        refutation: 'Putnam’s own conclusion is a decisive *refutation* of Metaphysical Realism (challenging realists that invoking "Causation" just adds one more word to the theory!).',
      },
    },
  },
  {
    id: 'rec-q147',
    number: 147,
    tier: 'Expert',
    subfield: 'Radical Translation, Interpretation & Anti-Skepticism',
    topic: 'Hinge Epistemology: Wright vs. Coliva vs. Pritchard',
    sourceAnchor: 'Crispin Wright (2004); Annalisa Coliva (2015); Duncan Pritchard (2016)',
    stem: 'In contemporary post-Wittgensteinian "hinge epistemology," how do Crispin Wright, Annalisa Coliva, and Duncan Pritchard diverge over the epistemic status of hinge commitments like "I have hands" or "There is an external world"?',
    options: [
      'All three agree hinges are ordinary evidentially justified beliefs derived from sensory sense-data',
      'Wright treats hinges as non-evidential *epistemic entitlements* we rationally trust to escape skepticism; Coliva treats hinges as *constitutive rules* of epistemic rationality neither true nor false empirically; Pritchard treats hinges as *arational non-belief commitments* outside rational evaluation',
      'Pritchard rejects Wittgenstein’s On Certainty completely in favor of Cartesian foundationalism',
      'Coliva argues hinge propositions must be proved inductively in physics labs first',
    ],
    correctIndex: 1,
    correctExplanation:
      'Modern hinge epistemology splits over *how* Wittgenstein defeats closure-based skepticism: Wright’s *entitlement* theory rescues default rational trust without prior evidence; Coliva’s *constitutive* approach ties hinges into the very definition of rational empirical inquiry; Pritchard’s *non-belief* model holds hinge commitments aren’t truth-evaluable "beliefs" at all, blocking closure transmission.',
    teachingTakeaway:
      'Wright = unearned epistemic *entitlement*; Coliva = *constitutive* rationality rules; Pritchard = *arational* non-belief commitments.',
    distractorAnalysis: {
      0: {
        trapName: 'Foundationalist Homogenization',
        whyTempting: 'All defend anti-skepticism.',
        refutation: 'All three explicitly deny hinges are standard *evidentially* justified empirical beliefs.',
      },
      2: {
        trapName: 'Cartesian Inversion',
        whyTempting: 'Pritchard wrote extensively on Cartesian skepticism.',
        refutation: 'Pritchard’s *Epistemic Angst* (2016) champions Wittgensteinian hinge commitments combined with epistemic disjunctivism.',
      },
      3: {
        trapName: 'Inductive Circularity',
        whyTempting: 'Tests empirical rationality.',
        refutation: 'Coliva stresses hinges are *preconditions* making empirical induction intelligible, never outputs of lab testing.',
      },
    },
  },
  {
    id: 'rec-q148',
    number: 148,
    tier: 'Expert',
    subfield: 'Analytic Metaphysics, Modality & Post-Analytic Synthesis',
    topic: 'Lewis: Counterpart Theory vs. Kripke’s Humphrey Objection',
    sourceAnchor: 'David K. Lewis, "Counterpart Theory and Quantified Modal Logic" (1968) & Plurality of Worlds (1986); Saul Kripke (1980)',
    stem: 'How does David Lewis respond to Saul Kripke’s famous "Humphrey objection" ("Hubert Humphrey cares about whether *he himself* might have won the 1968 election, not whether some *other* guy in another world wins")?',
    options: [
      'Lewis abandons concrete possible worlds and concedes transworld numerical identity',
      'Lewis replies that Kripke misunderstands *de re* modal grammar: Humphrey winning in another world *just is* having a winning counterpart there—just as *this* Humphrey cares about what his *counterpart* does, avoiding the paradox of one object having contradictory intrinsic properties (like 5 fingers vs. 6) across worlds',
      'Lewis admits Hubert Humphrey never actually ran for the U.S. presidency',
      'Lewis accepts that a single concrete object can literally exist wholly inside two disconnected universes simultaneously',
    ],
    correctIndex: 1,
    correctExplanation:
      'Lewis refuses literal transworld identity for concrete worlds because of the "Problem of Accidental Intrinsics": if the exact same concrete Humphrey existed both here (with 5 fingers) and in World W (with 6 fingers), Leibniz’s Law would yield a contradiction! Instead, Humphrey represents himself *vicariously* via his counterpart, which Lewis argues fully satisfies our modal concern.',
    teachingTakeaway:
      'Why Lewis insists on counterparts over transworld identity: concrete overlap breaks *accidental intrinsics* (5 fingers here ≠ 6 fingers there).',
    distractorAnalysis: {
      0: {
        trapName: 'Capitulation Fabrication',
        whyTempting: 'Kripke’s Humphrey objection is famous and biting.',
        refutation: 'Lewis staunchly defended Counterpart Theory in *On the Plurality of Worlds* (1986, §4.2).',
      },
      2: {
        trapName: 'Historical Absurdity',
        whyTempting: 'Placeholder name error.',
        refutation: 'Humphrey narrowly lost the real 1968 U.S. election to Nixon—prompting Kripke’s original lecture example.',
      },
      3: {
        trapName: 'Overlap Inversion',
        whyTempting: 'Some modal realists permit world-overlap.',
        refutation: 'Lewis famously argued against concrete overlap precisely via the *Problem of Accidental Intrinsics*.',
      },
    },
  },
  {
    id: 'rec-q149',
    number: 149,
    tier: 'Expert',
    subfield: 'Analytic Metaphysics, Modality & Post-Analytic Synthesis',
    topic: 'Quine: Referential Opacity in Quantified Modal Logic',
    sourceAnchor: 'W.V.O. Quine, "Reference and Modality" (1953), in From a Logical Point of View',
    stem: 'Why does W.V.O. Quine deploy the "number of planets" and "cycling mathematician" arguments in "Reference and Modality" (1953) against quantified modal logic?',
    options: [
      'To prove astronomy cannot determine the exact count of planets in the solar system',
      'To show that modal contexts ("Necessarily...") are *referentially opaque*—substituting co-referring terms ("9" vs. "the number of planets") fails truth-preservation, and quantifying across "Necessarily" forces Aristotelian *de re* essentialism (saying the same person is necessarily rational but not necessarily two-legged)',
      'To endorse Kripkean rigid designators decades before Naming and Necessity',
      'To defend the medieval view that bicyclists lack mathematical rationality',
    ],
    correctIndex: 1,
    correctExplanation:
      'Since "9 is necessarily > 7" is true while "The number of planets (= 9) is necessarily > 7" is false, Quine argues modal operators block extensional substitution—and worse, quantifying into "∃x □(x > 7)" makes necessity depend on *objects themselves* rather than sentences ("Aristotelian essentialism": is the cyclist-mathematician *essentially* rational and *accidentally* two-legged?).',
    teachingTakeaway:
      'Quine warned modal quantification forces *de re essentialism* (cycling mathematician puzzle)—and Kripke later boldly *embraced* that essentialism!',
    distractorAnalysis: {
      0: {
        trapName: 'Astronomical Literalism',
        whyTempting: 'Pluto’s reclassification changed planet counts.',
        refutation: 'Whether there are 8 or 9 planets is contingent—which is *why* substituting "the number of planets" for "9" breaks necessity.',
      },
      2: {
        trapName: 'Anachronistic Endorsement',
        whyTempting: 'Kripke later answered Quine’s puzzle by splitting *rigid names* from *non-rigid descriptions*.',
        refutation: 'Quine himself remained hostile to *de re* essentialism and quantified modal logic.',
      },
      3: {
        trapName: 'Literal Satire Misreading',
        whyTempting: 'Mentions a cycling mathematician.',
        refutation: 'Mathematicians are *supposed* to be necessarily rational / contingently two-legged, whereas cyclists are supposedly necessarily two-legged / contingently rational—showing essence seems tied to *how we describe* the person.',
      },
    },
  },
  {
    id: 'rec-q150',
    number: 150,
    tier: 'Expert',
    subfield: 'Analytic Metaphysics, Modality & Post-Analytic Synthesis',
    topic: 'Kim: Functional Model of Reduction & Qualia Residue',
    sourceAnchor: 'Jaegwon Kim, Physicalism, or Something Near Enough (2005), Chs. 4–6',
    stem: 'What compromise does Jaegwon Kim ultimately defend in *Physicalism, or Something Near Enough* (2005) using his "functional model of reduction"?',
    options: [
      'Intentional/cognitive mental states (belief, desire) can be *functionally reduced* to their physical neural realizers (saving their causal efficacy), whereas intrinsic phenomenal *qualia* resist functionalization and remain a recalcitrant non-physical epiphenomenal residue ("near enough" to physicalism)',
      'Both intentional beliefs and phenomenal qualia are proved to be immaterial Cartesian souls',
      'Functional reduction proves qualia are purely behavioral muscle twitches',
      'Causal exclusion fails completely, vindicating full non-reductive physicalism',
    ],
    correctIndex: 0,
    correctExplanation:
      'Using functional reduction (1: define M by its causal role, 2: find physical realizer P playing that role, 3: identify M-instances with P), Kim avoids epiphenomenalism for beliefs, pains-as-alarm-roles, and intentions—yet concludes phenomenal *raw feels* (qualia) cannot be exhausted by causal roles, leaving physicalism "near enough" rather than complete.',
    teachingTakeaway:
      'Kim’s split verdict: *Functional reduction* saves causal power for cognitive states, while *qualia* remain outside functional capture ("physicalism, or something near enough").',
    distractorAnalysis: {
      1: {
        trapName: 'Full Substance Dualism',
        whyTempting: 'Kim admits qualia resist physical reduction.',
        refutation: 'Kim reduces cognitive/intentional states physically and leaves only *qualitative properties* as epiphenomenal mental residues, not Cartesian souls.',
      },
      2: {
        trapName: 'Behaviorist Collapse',
        whyTempting: 'Functionalism grew out of Rylean behaviorism.',
        refutation: 'Kim explicitly denies functional definitions capture intrinsic qualitative feel.',
      },
      3: {
        trapName: 'Non-Reductive Victory Error',
        whyTempting: 'Kim defends mental causation for *reduced* cognitive states.',
        refutation: 'Kim continues to insist non-reductive physicalism is untenable—causal efficacy survives *only* via functional reduction.',
      },
    },
  },
];
