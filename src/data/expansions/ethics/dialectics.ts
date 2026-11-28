import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
  TeachingScript,
} from '../../../types/philosophy.ts';
import { SF } from './concepts.ts';

export const addedChains: ConceptualChain[] = [
  {
    id: 'chain-eth-metaethical-semantics',
    title: 'Semantic Evolution: Open Question to Quasi-Realism, Twin Earth & Companions in Guilt',
    subfield: SF.metaethics,
    arcSummary:
      'Traces 20th- and 21st-century metaethical debates over what moral language means, whether naturalists can bypass Moore via synthetic identity, and whether non-naturalism drags epistemology into the same boat.',
    synthesisTakeaway:
      'Every semantic move in metaethics faces a mirror-image price: analytic reduction breaks on the Open Question, synthetic causal reduction breaks on Moral Twin Earth, expressivism struggles with unasserted embeddings, and non-naturalism must answer evolutionary debunking via Companions in Guilt.',
    linkedConceptIds: [
      'moore-open-question',
      'eth-cornell-naturalism',
      'eth-moral-twin-earth',
      'eth-cognitivism-expressivism',
      'eth-companions-in-guilt',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Analytic Indefinability',
        thinkerOrText: 'G. E. Moore, Principia Ethica (1903)',
        claim: 'Because "Is what is N good?" stays semantically open for any natural predicate N, "good" is analytically indefinable and non-natural.',
        transitionWhy: 'Assumes property identity requires conceptual synonymy—an assumption overturned by post-Kripkean semantics.',
      },
      {
        stepNumber: 2,
        label: 'Cornell Synthetic Naturalism',
        thinkerOrText: 'Richard Boyd (1988) & Nicholas Sturgeon (1985)',
        claim: 'Moral terms rigidly designate homeostatic natural property clusters a posteriori, just as "water" turned out to be H2O without synonymy.',
        transitionWhy: 'Invites semantic test cases asking whether moral reference behaves like empirical natural-kind reference.',
      },
      {
        stepNumber: 3,
        label: 'Moral Twin Earth',
        thinkerOrText: 'Terence Horgan & Mark Timmons (1992)',
        claim: 'Two communities using "right" identically in deliberation yet causally linked to different natural properties genuinely disagree rather than talking past each other.',
        transitionWhy: 'Pushes anti-naturalists back toward either expressivist planning semantics or robust non-naturalism.',
      },
      {
        stepNumber: 4,
        label: 'Quasi-Realism & Plan-States',
        thinkerOrText: 'Simon Blackburn (1984) & Allan Gibbard (2003)',
        claim: 'Moral talk expresses non-cognitive attitudes or contingency plans while earning truth-talk, logical consistency, and supervenience from within.',
        transitionWhy: 'Triggers the "creeping minimalism" worry: if expressivism mimics every realist sentence, what marks its anti-realism?',
      },
      {
        stepNumber: 5,
        label: 'Evolutionary Debunking vs. Companions in Guilt',
        thinkerOrText: 'Sharon Street (2006) vs. Terence Cuneo (2007) & David Enoch (2011)',
        claim: 'Street argues Darwinian selection severs our intuitions from mind-independent truths; Cuneo and Enoch reply that dismissing categorical normativity also undermines epistemic reasons for believing evolutionary science.',
        transitionWhy: 'Frames contemporary metaethics around whether epistemic norms enjoy a naturalistic escape route that moral norms lack.',
      },
    ],
  },
  {
    id: 'chain-eth-deontic-constraints',
    title: 'Action Structure: Double Effect & Threat Redirection to Consequentializing',
    subfield: SF.consequentialism,
    arcSummary:
      'Follows normative theory’s attempt to capture moral asymmetries between doing and allowing, intended means and foreseen side effects, and whether deontological constraints can be formally represented inside consequentialist rankings.',
    synthesisTakeaway:
      'Deontic distinctions depend on causal agency and justificatory structure, not just body counts—yet formal consequentializers force deontologists to clarify that explanatory priority, not mere action-output, divides the camps.',
    linkedConceptIds: [
      'eth-double-effect-closeness',
      'eth-doing-vs-allowing',
      'scanlon-contractualism',
      'eth-consequentializing',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Classical Doctrine of Double Effect',
        thinkerOrText: 'Thomas Aquinas, Summa Theologiae IIa-IIae q. 64 a. 7',
        claim: 'Self-defense or tragic rescue is permissible when lethal harm is a proportionate foreseen side effect rather than the intended means.',
        transitionWhy: 'Leaves unclear how tightly a physical means (crushing a skull) can be separated conceptually from a foreseen result.',
      },
      {
        stepNumber: 2,
        label: 'Trolley Origination & Closeness',
        thinkerOrText: 'Philippa Foot (1967)',
        claim: 'Re-anchors asymmetry in negative duties against originating harm vs. positive duties to aid, while flagging the Closeness Problem in Craniotomy.',
        transitionWhy: 'Fails to distinguish Bystander at the Switch (redirecting lethal harm onto 1) from Transplant Surgeon.',
      },
      {
        stepNumber: 3,
        label: 'Rights Infringement & Threat Diversion',
        thinkerOrText: 'Judith Jarvis Thomson (1985, 2008)',
        claim: 'Bystander diverts a pre-existing threat onto 1 without using him as a means or violating his body directly (though Thomson 2008 later doubts Bystander too!).',
        transitionWhy: 'Raises the question of whether intentions determine permissibility at all or only agent blameworthiness.',
      },
      {
        stepNumber: 4,
        label: 'Scanlonian Non-Intentional Justification',
        thinkerOrText: 'T. M. Scanlon, Moral Dimensions (2008)',
        claim: 'Permissibility depends on whether principles allow the objective causal path of harm, separating first-order permissibility from second-order intent-criticism.',
        transitionWhy: 'Invites formalists to ask whether every non-consequentialist constraint can simply be encoded inside outcome values.',
      },
      {
        stepNumber: 5,
        label: 'Consequentializing vs. Explanatory Order',
        thinkerOrText: 'Jamie Dreier (1993), Douglas Portmore (2011) vs. Mark Schroeder',
        claim: 'Any coherent deontological theory can be extensionally represented as maximizing evaluator-relative outcomes—though critics insist deontology explains badness *through* wronging, not vice versa.',
        transitionWhy: 'Shifts the divide from "consequences vs. rules" to whether foundational normativity is teleological or interpersonal.',
      },
    ],
  },
  {
    id: 'chain-eth-pluralism-particularism-care',
    title: 'Beyond Monism: Rossian Pluralism, Particularism & Care Ethics',
    subfield: SF.deontology,
    arcSummary:
      'Charts three major challenges to single-principle ethical systems (like act utilitarianism and Kantian universal law): irreducible duty pluralism, contextual reasons holism, and asymmetric dependency care.',
    synthesisTakeaway:
      'Rejecting a single master algorithm does not entail relativism: Ross tracks stable prima facie vectors, Dancy tracks context-dependent reason-enablers, and Care Ethics anchors moral life in embodied vulnerability.',
    linkedConceptIds: [
      'eth-ross-prima-facie',
      'eth-moral-particularism',
      'eth-care-ethics-dependency',
      'eth-contractarianism-vs-contractualism',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Pluralistic Prima Facie Duties',
        thinkerOrText: 'W. D. Ross, The Right and the Good (1930)',
        claim: 'Seven self-evident conditional duties (fidelity, reparation, gratitude, justice, beneficence, self-improvement, non-maleficence) conflict and are weighed via practical judgment.',
        transitionWhy: 'Retains invariant moral valences ("lying always counts against"), prompting radical particularists to question even prima facie rules.',
      },
      {
        stepNumber: 2,
        label: 'Holism in the Theory of Reasons',
        thinkerOrText: 'Jonathan Dancy, Ethics Without Principles (2004)',
        claim: 'No moral principle is needed because a consideration’s polarity shifts across contexts depending on enablers, disablers, and intensifiers.',
        transitionWhy: 'Provokes principled defenders to ask how moral education or consistency across cases works without general norms.',
      },
      {
        stepNumber: 3,
        label: 'Principled Hedged Generalism',
        thinkerOrText: 'Sean McKeever & Michael Ridge (2006)',
        claim: 'Even holistic sensitivity can be captured by defeasible defaults and exception-inclusive principles rather than discarding principles altogether.',
        transitionWhy: 'Meanwhile, feminist philosophers challenge *both* abstract rules and detached reason-lists for omitting concrete relationships.',
      },
      {
        stepNumber: 4,
        label: 'Relational Voice & Dependency Work',
        thinkerOrText: 'Carol Gilligan (1982), Nel Noddings (1984), Eva Feder Kittay (1999)',
        claim: 'Moral life centers on attentiveness, trust, and asymmetrical care toward vulnerable dependents who fall outside symmetrical autonomous contracts.',
        transitionWhy: 'Demands integrating partial interpersonal care with public justice norms.',
      },
      {
        stepNumber: 5,
        label: 'Synthetic Intuitionist & Care Integrations',
        thinkerOrText: 'Robert Audi (2004) & Virginia Held (2006)',
        claim: 'Audi integrates Rossian intuitionism with Kantian respect; Held positions care as an overarching societal framework alongside justice.',
        transitionWhy: 'Demonstrates mature normative ethics requires structural pluralism rather than single-axiom reduction.',
      },
    ],
  },
  {
    id: 'chain-eth-global-virtue-arcs',
    title: 'Virtue Across Traditions: Aristotle, Stoic Oikeiōsis, Mengzi & Śāntideva',
    subfield: SF.virtue,
    arcSummary:
      'Compares classical virtue models across Greece, China, and India—and shows how modern empirical situationism tests all character-centered ethics.',
    synthesisTakeaway:
      'Global virtue traditions differ sharply on human nature (innate sprouts vs. raw impulse vs. illusory ego) and partiality (graded filiality vs. universal cosmopolis/bodhicitta), yet converge on perceptual cultivation against situationist skepticism.',
    linkedConceptIds: [
      'aristotle-ergon-mean',
      'eth-stoic-oikeiosis',
      'eth-confucian-ren-li',
      'eth-gita-svadharma-nishkama',
      'eth-shantideva-bodhicitta',
      'eth-situationism-character',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Habituated Rational Excellence',
        thinkerOrText: 'Aristotle, Nicomachean Ethics I–II, VI',
        claim: 'Moral virtue combines habituated emotional response with phronēsis hitting the mean relative to us.',
        transitionWhy: 'Remains anchored to the civic polis, raising questions of scope toward strangers and enemies.',
      },
      {
        stepNumber: 2,
        label: 'Stoic Concentric Cosmopolis',
        thinkerOrText: 'Chrysippus, Cicero & Hierocles',
        claim: 'Through oikeiōsis, moral concern pulls outer concentric circles inward until all rational humans belong to one moral city, while virtue alone is good.',
        transitionWhy: 'Contrasts starkly with Confucian graded love and ritual particularity.',
      },
      {
        stepNumber: 3,
        label: 'Confucian Sprouts vs. Ritual Craft',
        thinkerOrText: 'Mengzi (2A6) vs. Xunzi (Ch. 23)',
        claim: 'Mengzi discovers innate compassionate sprouts requiring nurturing; Xunzi diagnoses untutored desires as chaotic, demanding deliberate discipline through ritual (li).',
        transitionWhy: 'Both preserve graded relational obligations—challenged in India by radical self-other deconstruction.',
      },
      {
        stepNumber: 4,
        label: 'Dharmic Duty & Self-Other Equalization',
        thinkerOrText: 'Bhagavad Gītā (3.20–25) & Śāntideva (Bodhicaryāvatāra Ch. 8)',
        claim: 'The Gītā anchors action in unattached svadharma for world-holding (lokasaṅgraha); Śāntideva dissolves ego-boundaries through no-self (anātman) to equalize all suffering.',
        transitionWhy: 'Triggers contemporary scrutiny from empirical social psychology questioning whether any deep moral traits exist.',
      },
      {
        stepNumber: 5,
        label: 'Situationist Challenge & Virtue Defense',
        thinkerOrText: 'John Doris (2002) vs. Rachana Kamtekar (2004)',
        claim: 'Doris cites obedience/helping experiments to deny global traits; Kamtekar counters that ancient ethics never promised automatic perfection across untutored subjects and relies on disciplined construal.',
        transitionWhy: 'Reframes character ethics as aspiration and cognitive training rather than naive trait-determinism.',
      },
    ],
  },
  {
    id: 'chain-eth-akrasia-agency',
    title: 'Weakness of Will & Practical Reason: Socrates to Davidson, Frankfurt & Arpaly',
    subfield: SF.psychology,
    arcSummary:
      'Traces two millennia of grappling with how rational agents can betray their own better judgments—or act rightly even against flawed conscious principles.',
    synthesisTakeaway:
      'Understanding moral psychology requires distinguishing intellectual calculation, syllogistic salience, conditional vs. unconditional judgments, hierarchical endorsement, and sub-doxastic moral responsiveness.',
    linkedConceptIds: [
      'eth-socratic-akrasia-aristotle',
      'eth-davidson-weakness-will',
      'eth-frankfurt-second-order',
      'eth-smith-moral-problem',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Socratic Intellectualism',
        thinkerOrText: 'Plato, Protagoras 352b–358d',
        claim: 'Knowledge cannot be dragged about like a slave by passion; apparent akrasia is mismeasurement of near vs. distant pleasures.',
        transitionWhy: 'Leaves unexplained why someone vividly aware of long-term ruin still reaches for temptation.',
      },
      {
        stepNumber: 2,
        label: 'Aristotle’s Competing Syllogisms',
        thinkerOrText: 'Aristotle, Nicomachean Ethics VII.3',
        claim: 'Appetite leaves universal knowledge intact while hijacking or clouding perception of the particular minor premise.',
        transitionWhy: 'Appears to reduce clear-eyed akrasia to temporary ignorance or sleep-like impairment.',
      },
      {
        stepNumber: 3,
        label: 'Conditional vs. All-Out Judgments',
        thinkerOrText: 'Donald Davidson (1970, 1982)',
        claim: 'The akratic agent judges X better *all-things-considered* (relational), yet acts on an unconditioned judgment favoring Y via semi-autonomous mental compartments.',
        transitionWhy: 'Prompted structural theories asking which desires truly speak for the *person* rather than passing urges.',
      },
      {
        stepNumber: 4,
        label: 'Hierarchical Volitions & Valuational Split',
        thinkerOrText: 'Harry Frankfurt (1971) & Gary Watson (1975)',
        claim: 'Frankfurt defines personhood via second-order volitions; Watson warns higher desires might still lack normative authority unless rooted in the agent’s valuational system.',
        transitionWhy: 'Opens the question whether subconscious moral responsiveness can outperform explicit flawed judgments.',
      },
      {
        stepNumber: 5,
        label: 'Unprincipled Virtue (Inverse Akrasia)',
        thinkerOrText: 'Nomy Arpaly, Unprincipled Virtue (2003)',
        claim: 'Huckleberry Finn acts against his sincere racist conscience out of responsive sympathy for Jim—demonstrating praiseworthy "inverse akrasia" grounded in genuine moral reasons.',
        transitionWhy: 'Refutes overly intellectualist models that equate moral worth strictly with explicit conscious maxim-approval.',
      },
    ],
  },
  {
    id: 'chain-eth-moral-luck-control',
    title: 'Control, Moral Luck, Reactive Attitudes & Manipulation Skepticism',
    subfield: SF.luck,
    arcSummary:
      'Follows the tension between Kant’s luck-immune ideal of moral worth and pervasive causal, circumstantial, and resultant luck, through Strawson and Frankfurt to contemporary manipulation skepticism.',
    synthesisTakeaway:
      'Even if Harry Frankfurt severs moral blame from alternative possibilities, Pereboom’s Four-Case Manipulation Argument forces compatibilists to defend either historical autonomy or Strawsonian interpersonal pragmatism against hard incompatibilism.',
    linkedConceptIds: [
      'eth-moral-luck-fourfold',
      'eth-strawson-reactive-attitudes',
      'eth-frankfurt-pap-manipulation',
      'eth-culpable-ignorance-standing',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'The Control Principle Paradox',
        thinkerOrText: 'Bernard Williams (1976) & Thomas Nagel (1979)',
        claim: 'We ought not be blamed for factors outside our control—yet resultant, circumstantial, constitutive, and causal luck infiltrate nearly every moral appraisal.',
        transitionWhy: 'Threatens to shrink the responsible moral self down to an empty, powerless point.',
      },
      {
        stepNumber: 2,
        label: 'Participant Reactive Attitudes',
        thinkerOrText: 'P. F. Strawson, "Freedom and Resentment" (1962)',
        claim: 'Moral responsibility needs no external metaphysical immunity; it is constituted by participant resentment, gratitude, and guilt, suspended only for exemptions.',
        transitionWhy: 'Leaves open whether alternative possibilities are still presupposed when we hold someone accountable.',
      },
      {
        stepNumber: 3,
        label: 'Frankfurt Counterexamples Against PAP',
        thinkerOrText: 'Harry Frankfurt (1969)',
        claim: 'An idle counterfactual neurosurgeon proves Jones can be morally blameworthy even without any ability to do otherwise.',
        transitionWhy: 'Allows compatibilists to replace leeway freedom with actual-sequence reasons-responsiveness.',
      },
      {
        stepNumber: 4,
        label: 'Guidance Control & Reasons-Responsiveness',
        thinkerOrText: 'John Martin Fischer & Mark Ravizza (1998)',
        claim: 'Responsibility requires "taking ownership" of a moderately reasons-responsive deliberative mechanism, regardless of alternate worlds.',
        transitionWhy: 'Provokes hard incompatibilists to construct engineered agents who look fully reasons-responsive yet obviously manipulated.',
      },
      {
        stepNumber: 5,
        label: 'Four-Case Manipulation & Epistemic/Standing Limits',
        thinkerOrText: 'Derk Pereboom (2001), Gideon Rosen (2004), G. A. Cohen (2006)',
        claim: 'Pereboom equates ordinary causal determinism with neuroscientific manipulation to reject basic desert, while Rosen and Cohen restrict blame via culpable-ignorance and hypocrisy-standing rules.',
        transitionWhy: 'Separates forward-looking moral protest and quarantine from backward-looking retributive desert.',
      },
    ],
  },
  {
    id: 'chain-eth-population-impossibility',
    title: 'Future Worlds: Sidgwick to Non-Identity, Broome & Arrhenius Impossibility',
    subfield: SF.population,
    arcSummary:
      'Maps how classical utilitarianism’s encounter with variable population sizes generated Parfit’s paradoxes, Broome’s neutrality collapse, and Arrhenius’s impossibility proofs.',
    synthesisTakeaway:
      'Every straightforward formula for evaluating variable future populations fails: Total yields the Repugnant Conclusion, Average yields Egyptology, Critical-Level yields Sadism, and Person-Affecting views stumble on Non-Identity.',
    linkedConceptIds: [
      'parfit-repugnant-nonidentity',
      'eth-arrhenius-procreative-asymmetry',
      'eth-climate-future-discounting',
      'eth-normative-uncertainty',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Total vs. Average Classical Split',
        thinkerOrText: 'Henry Sidgwick, The Methods of Ethics (1907, IV.1)',
        claim: 'Sidgwick first spotted that maximizing total happiness advises adding people down to near-zero marginal utility, while maximizing average advises against adding happy people below the current mean.',
        transitionWhy: 'Remained a brief footnote until Parfit formalized variable-population axiologies.',
      },
      {
        stepNumber: 2,
        label: 'Mere Addition & Repugnant Conclusion',
        thinkerOrText: 'Derek Parfit, Reasons and Persons (1984, Ch. 17–19)',
        claim: 'Benign addition plus equality improvement forces Total views to prefer massive barely-worth-living Population Z over flourishing Population A.',
        transitionWhy: 'Pushed theorists toward person-affecting restrictions ("better/worse only if better/worse for someone").',
      },
      {
        stepNumber: 3,
        label: 'The Non-Identity Problem',
        thinkerOrText: 'Derek Parfit (1984, Ch. 16)',
        claim: 'Broad social/climate policies shift conception dates and partners, so depleted policies cause *different* people to exist rather than harming identifiable individuals.',
        transitionWhy: 'Demonstrates ethics needs impersonal or wide person-affecting principles for climate and procreative policy.',
      },
      {
        stepNumber: 4,
        label: 'Critical-Level Sadism & Neutrality Collapse',
        thinkerOrText: 'Charles Blackorby et al. (1995) & John Broome (2004)',
        claim: 'Setting a positive critical threshold avoids Repugnant Z at the cost of preferring a few deeply tortured lives over many mildly positive lives (Sadistic Conclusion); Broome proves Neutrality + Asymmetry violates transitivity.',
        transitionWhy: 'Culminates in formal impossibility proofs covering all plausible orderings.',
      },
      {
        stepNumber: 5,
        label: 'Arrhenius Impossibility & Moral Uncertainty',
        thinkerOrText: 'Gustaf Arrhenius & William MacAskill (2020)',
        claim: 'No population axiology satisfies five seemingly minimal conditions simultaneously, driving ethicists toward rejecting transitivity (Temkin), accepting the Repugnant Conclusion, or managing split axiologies via Moral Uncertainty.',
        transitionWhy: 'Reshapes applied climate discounting and existential-risk ethics.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'arg-eth-frege-geach',
    title: 'The Frege-Geach Embedding Argument Against Simple Expressivism',
    subfield: SF.metaethics,
    proponent: 'Peter Geach (building on Gottlob Frege)',
    sourceWork: 'Peter Geach, "Assertion" (Philosophical Review, 1965)',
    premises: [
      'P1: Moral sentences appear validly inside logical embeddings such as conditionals: (1) Tormenting the cat is wrong; (2) If tormenting the cat is wrong, then getting your little brother to do it is wrong; (3) Therefore, getting your little brother to do it is wrong.',
      'P2: For this modus ponens inference to be logically valid without equivocation, the predicate "is wrong" must contribute the exact same semantic content in the asserted premise (1) and the unasserted antecedent of premise (2).',
      'P3: Simple expressivism (Ayer) equates asserting "X is wrong" with performing a speech act of emotional disapproval ("Boo X!"), which does NOT occur when someone neutrally entertains the conditional (2).',
    ],
    bridgeRule:
      'Frege Point: a proposition has the exact same semantic sense whether asserted outright or appearing unasserted inside negation, disjunction, or conditional clauses.',
    conclusion:
      'Therefore, simple speech-act expressivism renders ordinary deductive moral reasoning guilty of the fallacy of equivocation and cannot account for moral logic.',
    steelmanVersion:
      'Even sophisticated non-cognitivists must construct a compositional semantics for unasserted attitude-operators (e.g., Gibbard’s hyperstate consistency or Blackburn’s logic of attitude-trees) that explains logical inconsistency without treating embedded attitudes as ordinary beliefs.',
    classicObjection:
      'Simon Blackburn (1984) and Allan Gibbard (2003) reply that endorsing a conditional expresses a higher-order commitment ("disapprove of approving tormenting while not disapproving getting brother to do it")—so anyone holding (1) and (2) without (3) exhibits a clash of practical attitudes.',
    counterReply:
      'Mark Schroeder (Being For, 2008) shows Blackburn’s inconsistency isn’t genuinely *logical* inconsistency (compare: believing P and not-P vs. wanting two clashing things)—and expressivism still struggles with the Negation Problem distinguishing "not disapproving" from "tolerating."',
    seminarDebateMove:
      'Ask an expressivist to evaluate: "I do not know whether abortion is wrong, but if it is wrong, clinic bombings don’t become right." Watch whether "Boo abortion" survives inside uncertainty!',
    teachingAnalogy:
      'Think of "Checkmate!" or "Boo!": you can shout "Boo Tigers!" at a game, yet "If Boo Tigers, then Boo mascots" isn’t English grammar unless "Boo" acquires uniform descriptive truth-conditions inside the "If..." clause.',
  },
  {
    id: 'arg-eth-schmagency',
    title: 'David Enoch’s Schmagency Objection Against Kantian Constitutivism',
    subfield: SF.metaethics,
    proponent: 'David Enoch',
    sourceWork: 'David Enoch, "Agency, Shmagency: Why Normativity Won’t Come from What Is Constitutive of Action" (Philosophical Review, 2006)',
    premises: [
      'P1 (Constitutivist Strategy): Neo-Kantian constitutivists (Korsgaard, Velleman) claim moral obligations bind unconditionally because adhering to universalizable reflection is constitutive of being an agent rather than merely drifting.',
      'P2 (The Game Analogy): Suppose rules R are constitutive of activity A (just as moving bishops diagonally is constitutive of chess). Those rules give a player an internal reason to follow R only *given* she has an independent reason to play A rather than a slightly modified game `A*` ("schmess").',
      'P3 (The Gap): Even if full reflective unity defines genuine *agency*, a skeptic can coherently ask: "Why should I be a full agent rather than a *schmagent* (performing bodily behaviors guided by desires without caring about universalizable self-constitution)?"',
    ],
    bridgeRule:
      'Constitutive standards of activity A yield categorical normative reasons only if engaging in A itself is already normatively required.',
    conclusion:
      'Therefore, constitutivism cannot explain *categorical* moral normativity without smuggling in at least one unconstructed normative truth ("You ought to be an agent").',
    steelmanVersion:
      'No pure structural fact about how a practice works can bootstrap itself into an unconditional reason to participate in that practice rather than an adjacent near-miss variant.',
    classicObjection:
      'Christine Korsgaard (Self-Constitution, 2009) and Luca Ferrero argue agency is NOT optional like chess: you cannot avoid acting without already choosing, and even asking "Why be an agent?" presupposes standing inside the deliberative courtroom of reasons.',
    counterReply:
      'Enoch concedes psychological *inescapability* (we can’t help deliberating), yet denies inescapability creates *normative justification*—just as being trapped in a mandatory prison game doesn’t mean its arbitrary rules automatically possess genuine moral authority.',
    seminarDebateMove:
      'Pinpoint the exact distinction between *constitutive necessity* (you can’t play chess without bishop diagonals), *practical inescapability* (you can’t stop choosing), and *normative authority* (genuine objective reasons).',
    teachingAnalogy:
      'Imagine an obsessive club rule: "To count as a True Philosopher, you must wear purple socks." Someone replies: "Fine, call me a Schphilosopher—why should I care about qualifying for your label?"',
  },
  {
    id: 'arg-eth-pereboom-four-case',
    title: 'Pereboom’s Four-Case Manipulation Argument Against Compatibilism',
    subfield: SF.luck,
    proponent: 'Derk Pereboom',
    sourceWork: 'Derk Pereboom, Living Without Free Will (2001, Ch. 4) & Free Will, Agency, and Meaning in Life (2014)',
    premises: [
      'P1 (Case 1 — Moment-by-Moment Control): Neuroscientists remotely engineer Professor Plum’s brain states minute by minute so he reasons prudently and commits murder via a reasons-responsive, second-order endorsed process. Intuitively, Plum is NOT basically morally responsible.',
      'P2 (Cases 2 & 3 — Early Programming & Rigorous Conditioning): Push the neuroscientists back to early childhood programming (Case 2) or total environmental conditioning without brain chips (Case 3), holding Plum’s internal psychology and reasons-responsiveness fixed.',
      'P3 (Case 4 — Ordinary Determinism): Replace the neuroscientists with blind antecedent physical laws and initial conditions at the Big Bang determining Plum’s psychology identically.',
      'P4 (No Relevant Difference): Every compatibilist condition (Frankfurt endorsement, Fischer-Ravizza reasons-responsiveness, absence of psychopathology) holds identically across Cases 1 through 4.',
    ],
    bridgeRule:
      'If two agents share identical internal agential structures and differ only in whether their deterministic source is intentional neuroscientists or blind causal physics, they cannot differ in basic desert responsibility.',
    conclusion:
      'Therefore, if Case 1 Plum lacks basic desert moral responsibility, Case 4 Plum under ordinary determinism lacks it too—refuting compatibilism.',
    steelmanVersion:
      'Hard incompatibilism rejects basic retributive desert across all deterministic and indeterministic physical universes while preserving moral critique, forward-looking quarantine, and personal relationships.',
    classicObjection:
      'Compatibilists divide into *hard-line* replies (Michael McKenna: bite the bullet and insist Case 1 Plum *is* responsible once fully reasons-responsive, or else we must revise Case 1 intuition) and *soft-line* replies (Alfred Mele/Fischer-Ravizza: covert manipulation bypasses genuine historical ownership/responsiveness in Case 1 unlike Case 4).',
    counterReply:
      'Pereboom challenges soft-liners to show how Plum could ever acquire genuine "self-ownership" in Case 4 when every desire and evaluation used to take ownership was itself causally settled prior to birth; against hard-liners, biting the bullet on direct remote-control murder drains "basic desert" of meaning.',
    seminarDebateMove:
      'Force compatibilists to pick a lane: *Soft-line* (find a structural difference between Case 1 and Case 4—watch how fast Case 2/3 erase it!) or *Hard-line* (accept blameworthiness in Case 1 remote brain-control).',
    teachingAnalogy:
      'Think of sliding a dimmer switch gradually from overt puppetry (Case 1) through upbringing (Case 3) to physics (Case 4): if you declare the puppet innocent at setting 10, where on the smooth dial does guilt magically switch on?',
  },
  {
    id: 'arg-eth-shantideva-equalizing',
    title: 'Śāntideva’s No-Owner Argument for Equalizing Self and Other',
    subfield: SF.virtue,
    proponent: 'Śāntideva',
    sourceWork: 'Bodhicaryāvatāra (c. 8th c. CE), Chapter 8, vv. 90–103',
    premises: [
      'P1 (Shared Moral Starting Point): All sentient beings equally desire happiness and wish to avoid suffering; suffering is intrinsically bad ("not to be borne").',
      'P2 (Reductionism / Anātman): The supposed unified, permanent "self" (ātman) is a conceptual imputation over a shifting stream of bodily and mental aggregates—just as "army" or "forest" names a collection.',
      'P3 (Intertemporal Consistency): My present self prudently works to prevent suffering that will befall a *future* bundle of aggregates ("future-me") despite not currently feeling that future pain.',
      'P4 (Ownerless Suffering — v. 102): If I prevent "my" future pain even though future aggregates are distinct from present ones, the rational basis for preventing pain is simply *that pain is bad*, not that it belongs to an enduring "me."',
    ],
    bridgeRule:
      'Without a metaphysically real self-boundary separating streams of experience, treating one’s own future suffering as uniquely urgent while ignoring a neighbor’s suffering is arbitrary.',
    conclusion:
      'Therefore, one ought to dispel the suffering of others just as one dispels one’s own—equalizing self and other (parātma-samatā).',
    steelmanVersion:
      'Even granting strong psychological continuity within one biological organism, that continuity supplies instrumental coordination (like a single hand knowing where the foot hurts), never a rational license to discount another being’s equally real agony.',
    classicObjection:
      'An opponent objects (v. 99): "My future pain will be felt *by me* in the same causal continuum, whereas another person’s pain does not hurt *me*—just as Devadatta’s toothache doesn’t ache in Yajñadatta’s mouth."',
    counterReply:
      'Śāntideva responds (vv. 99–101): even when your own foot hurts, the *hand* doesn’t feel the foot’s ache—yet the hand relieves the foot because the mind identifies both as belonging to one self! Drop the arbitrary self-projection, and all sentient suffering becomes "ours" to relieve.',
    seminarDebateMove:
      'Compare Śāntideva v. 102 directly with Parfit’s Reductionism: ask whether eliminating the deep self justifies *universal compassion* (Śāntideva) or merely leaves *impersonal utilitarianism* vs. *radical nihilism* (Williams).',
    teachingAnalogy:
      'Your hand moves instantly to catch a stubbed toe even though your hand feels zero toe-pain—only a mental boundary ("this is all me") connects them. Expand that boundaryless care across all sufferers.',
  },
  {
    id: 'arg-eth-situationism-doris',
    title: 'Doris & Harman’s Situationist Challenge to Virtue Ethics',
    subfield: SF.virtue,
    proponent: 'John Doris & Gilbert Harman',
    sourceWork: 'John Doris, Lack of Character (2002); Gilbert Harman (1999)',
    premises: [
      'P1 (Empirical Adequacy Constraint): Aristotelian and neo-Aristotelian virtue ethics depends on the empirical claim that people can possess robust, cross-situationally consistent global character traits (e.g., general honesty, general compassion).',
      'P2 (Experimental Evidence): Social psychology studies—Isen & Levin (1972: finding a dime in a phone booth boosts helping from 4% to 88%), Darley & Batson (1973: being in a hurry cuts Good Samaritan helping from 63% to 10%), and Milgram’s obedience experiments—show moral behavior varies drastically with trivial situational cues.',
      'P3: If behavior is driven predominantly by narrow situational pressures rather than robust global traits, then broad character traits postulated by virtue ethics do not exist (or are vanishingly rare).',
    ],
    bridgeRule:
      'An ethical framework whose normative standard ("act as the genuinely virtuous person acts") presupposes psychological structures incompatible with empirical cognition fails naturalism.',
    conclusion:
      'Therefore, global character-based virtue ethics rests on a false folk psychology and should be abandoned or restricted to hyper-local situation management.',
    steelmanVersion:
      'People possess narrow, situation-indexed dispositions ("honest-with-friends-when-unrushed") rather than unified cross-contextual virtues—making institutional nudging far more reliable than character preaching.',
    classicObjection:
      'Rachana Kamtekar (2004) and Julia Annas reply that Aristotelian virtue *never* claimed ordinary untrained undergraduates already possess global *phronēsis*; moreover, situationist experiments track crude external acts while ignoring how an agent construes competing obligations (e.g., seminarians rushing to fulfill a prior promise to teach!).',
    counterReply:
      'Doris responds that if true virtue is practically unachievable even among dedicated seminarians, an ethics centered on "what the rare sage would do" struggles to guide everyday moral reform.',
    seminarDebateMove:
      'Separate two claims: (1) *Descriptive* ("most people lack global virtues"—Aristotle wholly agrees!) vs. (2) *Possibility/Educability* ("moral training cannot cultivate cross-situational discernment"—which single-trial lab snapshots never tested!).',
    teachingAnalogy:
      'Testing random gym-goers’ ability to lift 300 lbs and failing doesn’t prove Olympic weightlifting is a myth—it just proves mastery is rare and requires deliberate training.',
  },
  {
    id: 'arg-eth-taurek-coin-flip',
    title: 'Taurek’s Equal-Chance Argument Against Aggregating Lives',
    subfield: SF.deontology,
    proponent: 'John M. Taurek',
    sourceWork: 'John M. Taurek, "Should the Numbers Count?" (Philosophy & Public Affairs, 1977)',
    premises: [
      'P1 (Separateness of Loss): When 5 people on Rock B face drowning and 1 person on Rock A faces drowning, no single victim experiences "5 deaths’ worth of loss"—each person faces strictly the loss of one life.',
      'P2 (Rejection of Impersonal Aggregation): Unlike money or physical artifacts, human lives cannot be summed into a single transpersonal quantity ("5 lives of value > 1 life of value") that overrides an individual’s equal claim to survival.',
      'P3 (Equal Respect via Lottery): Automatically saving the 5 assigns zero probability to the 1 person on Rock A purely because others happen to stand beside the 5, failing to show equal concern for each person’s unique life.',
    ],
    bridgeRule:
      'Where each claimant stands to lose equally everything she has and claims cannot be summed across separate individuals, fairness demands giving each an equal chance (a fair coin flip).',
    conclusion:
      'Therefore, when forced to choose between rescuing 1 stranger or 5 strangers with equal obligation to each, one ought to flip a fair coin rather than automatically rescue the 5.',
    steelmanVersion:
      'Even if we reject cosmic aggregative value, respecting each person equally means no person’s equal claim to rescue vanishes simply because strangers happen to cluster on another rock.',
    classicObjection:
      'T. M. Scanlon (1998) and Derek Parfit object that flipping a coin ignores the decisive moral difference between 1 vs. 5: in Scanlon’s pairwise *tie-breaker* argument, one person on B balances the one on A, leaving the remaining four victims’ uncountered claims to tip the balance without any utilitarian summation.',
    counterReply:
      'Michael Otsuka and Taurek sympathizers argue that Scanlon’s pairwise cancellation subtly reintroduces aggregation by assuming adding 4 extra claimants outweighs giving A a 50% shot—whereas if A already had a 50% claim in a 1-vs-1 case, why does adding 4 bystanders strip A of her chance?',
    seminarDebateMove:
      'Run the *Weighted Lottery* middle position (John Broome / Timmermann): give Rock A a 1/6 chance and Rock B a 5/6 chance—then see why Scanlonians still insist on saving the 5 outright while Taurek prefers 50/50!',
    teachingAnalogy:
      'Imagine 5 people each have a broken leg and 1 person has a broken leg: nobody feels 5x leg pain inside one body—why does pain in separate rooms override one person’s equal claim?',
  },
  {
    id: 'arg-eth-smart-collapse',
    title: 'Smart’s Collapse Argument Against Rule Utilitarianism',
    subfield: SF.consequentialism,
    proponent: 'J. J. C. Smart',
    sourceWork: 'J. J. C. Smart, "Extreme and Restricted Utilitarianism" (Philosophical Quarterly, 1956)',
    premises: [
      'P1 (Shared Teleological Ground): Rule utilitarianism justifies adopting a moral rule R purely because following R maximizes aggregate utility.',
      'P2 (Exceptional Cases): Whenever adhering strictly to R ("Never break a promise") would foreseeably produce *less* utility than breaking R in a rare crisis, the rule utilitarian faces an exhaustive choice.',
      'P3 (Horn 1 — Rule Modification): Either refine R by adding an exception clause ("Keep promises *unless* breaking one yields greater net utility"), which repeated across cases makes Rule Utilitarianism extensionally identical to Act Utilitarianism.',
      'P4 (Horn 2 — Rigid Obedience): Or refuse to add the exception and obey R even when breaking it produces strictly better consequences, which collapses into irrational "rule-worship."',
    ],
    bridgeRule:
      'Any deontic rule justified solely by its good consequences lacks rational ground to command obedience in cases known to produce worse consequences.',
    conclusion:
      'Therefore, Rule Utilitarianism is unstable: it either collapses extensionally into Act Utilitarianism or degenerates into superstitious rule-worship.',
    steelmanVersion:
      'Even factoring in psychological habit-erosion and public example effects, Act Utilitarianism already counts every downstream causal ripple—leaving zero rational justification for an extra independent layer of rules.',
    classicObjection:
      'Brad Hooker (Ideal Code, Real World, 2000) breaks the dilemma by distinguishing *rules whose compliance* maximizes utility from *ideal codes whose general internalization* maximizes utility: stuffing a rule with act-utilitarian exception clauses ruins public trust, simplicity, and moral education costs.',
    counterReply:
      'Act consequentialists (e.g., Alastair Norcross) reply that Hooker still can’t explain why an individual who knows secret rule-breaking avoids all internalization damage should obey the rule—exposing rule consequentialism as a non-consequentialist hybrid.',
    seminarDebateMove:
      'Test Smart’s Dilemma using a *truly secret* promise or desert-island tax case where zero social trust erosion occurs: watch whether the rule consequentialist sticks to the code (Hooker) or switches to act-level calculation.',
    teachingAnalogy:
      'If traffic lights exist solely to reduce commute crashes, stopping at a broken 3 a.m. red light on a completely empty desert highway with clear visibility is "light-worship," not safety.',
  },
  {
    id: 'arg-eth-smith-trilemma',
    title: 'Michael Smith’s Moral Problem Trilemma',
    subfield: SF.psychology,
    proponent: 'Michael Smith',
    sourceWork: 'Michael Smith, The Moral Problem (1994, Ch. 1 & Ch. 5)',
    premises: [
      'P1 (Cognitivism / Objectivity): Moral judgments express truth-apt beliefs about objective matters of moral fact (e.g., "Giving to famine relief is right").',
      'P2 (Judgment Internalism / Practicality): If an agent sincerely judges it right to φ, then (ceteris paribus / if rational) she is motivated to φ.',
      'P3 (Humean Theory of Motivation): A psychological state motivates action only if it involves a desire (world-to-mind direction of fit); beliefs alone (mind-to-world direction of fit) are motivationally inert and never necessarily entail any desire.',
    ],
    bridgeRule:
      'If moral judgments are beliefs (P1) that necessarily motivate (P2), then some beliefs must necessarily generate or entail desires—contradicting Humean psychology (P3).',
    conclusion:
      'At least one of Cognitivism, Strong Judgment Internalism, or Humean Motivation must be rejected or carefully reinterpreted.',
    steelmanVersion:
      'Each thesis captures a bedrock datum: ethics feels factual (P1), practical and action-guiding (P2), and psychological motivation requires conative direction of fit (P3).',
    classicObjection:
      'Smith himself resolves the trilemma by weakening P2 to *Defeasible Internalism* ("if practically rational, judging X right motivates X") and defining moral rightness as what an agent’s *fully rational ideal self* would desire her actual self to do—so failing to care when judging X right counts as rational failure, preserving Humean belief/desire separation.',
    counterReply:
      'Externalists (David Brink, Sigrún Svavarsdóttir) object that a coolly coherent amoralist breaks Smith’s rational-convergence claim, while expressivists (Blackburn) insist the direct way out is simply dropping P1.',
    seminarDebateMove:
      'Draw the "Directions of Fit" test (Anscombe’s grocery shopper vs. detective): beliefs change to fit the world; desires move us to make the world fit them. Ask how one state could ever face *both* directions at once!',
    teachingAnalogy:
      'A detective’s list updates when facts contradict it (mind-to-world belief); a shopper’s cart fills to match the list (world-to-mind desire). Can one sentence be *both* lists simultaneously?',
  },
  {
    id: 'arg-eth-parfit-non-identity',
    title: 'Parfit’s Depletion & 14-Year-Old Girl Non-Identity Argument',
    subfield: SF.population,
    proponent: 'Derek Parfit',
    sourceWork: 'Derek Parfit, Reasons and Persons (1984, Ch. 16)',
    premises: [
      'P1 (Time-Dependence of Identity): If any particular person had not been conceived within roughly the exact same reproductive event (sperm and egg), that specific person would never have existed.',
      'P2 (The Policy Choice): Society chooses a shortsighted "Depletion" energy policy giving high luxury now while permanently lowering quality of life (still well worth living) two centuries hence, rather than Conservation.',
      'P3 (Identity Shift): Because Depletion alters social schedules, travel, and marriages over two centuries, completely different individuals are born 200 years later than would have been born under Conservation.',
      'P4 (Narrow Person-Affecting Principle): An act can be wrong only if it makes some identifiable person *worse off than that very person would otherwise have been*.',
    ],
    bridgeRule:
      'If a person’s life under Depletion remains worth living and she would never have existed under Conservation, Depletion does not make *her* worse off (assuming non-existence isn’t better than a life worth living).',
    conclusion:
      'Therefore, the Narrow Person-Affecting Principle implausibly declares shortsighted Depletion (and the 14-Year-Old Girl’s choice to conceive early rather than wait) morally blameless—proving ethics requires impersonal or wide person-affecting principles.',
    steelmanVersion:
      'Even granting that no individual suffers comparative harm relative to non-existence, choosing a world with needlessly lower well-being and avoidable suffering when a happier future cohort could exist remains seriously wrong.',
    classicObjection:
      'Some theorists (Elizabeth Harman, Seana Shiffrin) propose non-comparative *harm-based* replies (causing someone to exist in a diseased/deprived state harms them even if their life is worth living overall), while David Boonin provocatively bites the bullet and accepts Depletion isn’t wrong!',
    counterReply:
      'Parfit shows non-comparative harm struggles to explain *Depletion* cases where future people aren’t specifically injured or miserable—just much worse off than an alternative happier generation would have been.',
    seminarDebateMove:
      'Ask students: "Suppose a pregnant couple can take a harmless pill today OR wait two months to avoid a mild congenital blindness in the child. Would choosing not to wait wrong *that* child?" Watch the Non-Identity intuition shock!',
    teachingAnalogy:
      'Choosing a reckless economic boom doesn’t poison the same future child in her crib—it swaps out who gets invited to the party two centuries later, leaving the resulting guests worse off than the alternate guests would have been, yet glad to be alive.',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'proto-eth-metaethical-triage',
    title: 'Metaethical Semantics, Ontology & Debunking Triage',
    subfield: SF.metaethics,
    purpose:
      'Classifies any metaethical claim across semantics (cognitivism vs. non-cognitivism), metaphysics (naturalism vs. non-naturalism vs. error theory), and epistemology (intuitionism vs. evolutionary debunking) without conflating rival anti-realist camps.',
    steps: [
      {
        phase: '1. Truth-Aptness & Assertion Audit',
        operation:
          'Test whether the theory takes moral claims to express truth-apt beliefs (cognitivism) or non-cognitive plans/attitudes (expressivism), checking conditional embeddings under Frege-Geach.',
        edgeCaseFailure:
          'Lumping Mackie’s cognitivist Error Theory together with Ayer/Gibbard’s non-cognitivist expressivism simply because both reject objective moral facts.',
      },
      {
        phase: '2. Reducibility & Twin-Earth Check',
        operation:
          'If realist, determine whether moral properties reduce analytically/synthetically to empirical natural kinds (Cornell realism) or remain irreducibly normative (Moore/Enoch), testing via Open Question and Moral Twin Earth.',
        edgeCaseFailure:
          'Assuming Moore’s Open Question Argument alone refutes synthetic a posteriori identity like "water = H2O" without running Horgan-Timmons’s Moral Twin Earth test.',
      },
      {
        phase: '3. Supervenience & Explanatory Burden Check',
        operation:
          'Verify how the theory explains moral supervenience on natural facts without brute necessary connections between distinct realms (McPherson vs. Blackburn).',
        edgeCaseFailure:
          'Citing supervenience as proof of moral realism when quasi-realists actually use supervenience as an objection *against* non-naturalism.',
      },
      {
        phase: '4. Evolutionary & Companions-in-Guilt Stress Test',
        operation:
          'Assess whether the realist relies on a question-begging "third factor" against Street’s Darwinian Dilemma or deploys Cuneo’s Companions-in-Guilt parity with epistemic reasons.',
        edgeCaseFailure:
          'Claiming Darwinian debunking refutes constructivism alongside realism (constructivism places truth inside evolved reflective attitudes).',
      },
      {
        phase: '5. Practical Aftermath Diagnosis (Fictionalism vs. Constitutivism)',
        operation:
          'If anti-realist, choose between abolitionism, conservationism, and Joyce’s revolutionary fictionalism; if constructivist, test Enoch’s Schmagency challenge.',
        edgeCaseFailure:
          'Treating "morality is a useful fiction" as meaning moral claims are literally true rather than deliberately pretended for motivational stability.',
      },
    ],
    workedCase: {
      scenario:
        'A debater argues: "Neurobiology proves human moral intuitions evolved solely to help Pleistocene tribes survive, so moral facts don’t exist—and anyway calling murder wrong just means \'Boo murder!\' Just don’t forget we obviously ought to follow empirical scientific evidence!"',
      diagnosis:
        'Step 1 catches a mismatch: denying moral facts exist because intuitions didn’t track them assumes moral claims aim at facts (Error Theory), yet switching to "\'Boo murder!\'" flips into non-cognitivism. Step 4 triggers Companions in Guilt: claiming "we obviously ought to follow empirical evidence" invokes an irreducible categorical epistemic reason—undercutting the sweeping anti-normative premise!',
    },
    applyInDebateOrTeaching:
      'Use this 5-step grid at the start of any seminar debate to prevent speakers from sliding mid-paragraph between Mackie, Ayer, Harman, and cultural relativism.',
  },
  {
    id: 'proto-eth-responsibility-luck',
    title: 'Moral Responsibility, Luck & Blame Standing Audit',
    subfield: SF.luck,
    purpose:
      'Disentangles wrongdoing, agential control, luck sensitivity, epistemic culpability, and a speaker’s standing to blame so tragic accidents, manipulated agents, and hypocritical critics aren’t conflated.',
    steps: [
      {
        phase: '1. Wrongdoing vs. Blameworthiness Separation',
        operation:
          'Establish independently whether the outward act was objectively wrong before evaluating whether the agent deserves moral blame.',
        edgeCaseFailure:
          'Inferring from non-culpable factual ignorance (e.g., an undetectable faulty brake line) that hitting a pedestrian wasn’t tragic or wrong-making.',
      },
      {
        phase: '2. Nagel Four-Fold Moral Luck Decomposition',
        operation:
          'Isolate Resultant luck (outcomes), Circumstantial luck (situational test), Constitutive luck (temperament/upbringing), and Causal luck (antecedent determinism).',
        edgeCaseFailure:
          'Dismissing all moral luck by punishing attempts equally while ignoring constitutive and circumstantial luck in who ever faces temptation.',
      },
      {
        phase: '3. Strawsonian Plea & Control Audit (PAP vs. Guidance)',
        operation:
          'Classify defense pleas as Excuses (no ill will) vs. Exemptions (objective attitude), then test Frankfurt counterfactual stability and Pereboom’s Four-Case manipulation parity.',
        edgeCaseFailure:
          'Confusing Strawson’s psychological indispensability of resentment with a metaphysical refutation of Pereboom’s basic-desert skepticism.',
      },
      {
        phase: '4. Epistemic Condition & Culpable Ignorance Check',
        operation:
          'Test whether the agent’s ignorance traces back to a prior akratic "benighting act" (Rosen) or directly manifests negligent quality of will (FitzPatrick/Harman).',
        edgeCaseFailure:
          'Assuming cultural normativity automatically excuses brutal slaveholders or conversely ignoring genuine epistemic isolation.',
      },
      {
        phase: '5. Standing to Blame Filter (Non-Hypocrisy & Business)',
        operation:
          'Check whether the *speaker* possesses standing to reproach (free of unacknowledged hypocrisy per Cohen/Todd and non-meddling business condition).',
        edgeCaseFailure:
          'Concluding that because a hypocrite lacks standing to criticize you, your underlying conduct wasn’t actually blameworthy.',
      },
    ],
    workedCase: {
      scenario:
        'Two pharmaceutical executives independently skip an expensive safety check out of laziness. Batch A proves harmless by sheer luck; Batch B causes fatal illness. A rival executive—who regularly falsifies his own lab trials—publicly condemns Executive B as a uniquely evil murderer while praising Executive A as spotless.',
      diagnosis:
        'Step 2 diagnoses acute Resultant Moral Luck (identical negligent quality of will, vastly different outcomes). Step 4 confirms culpable negligence (no excusing ignorance). Step 5 separates objective blameworthiness (Executive B *and* A are blameworthy) from Standing to Blame: the rival falsifier lacks standing due to hypocrisy without exonerating Executive B!',
    },
    applyInDebateOrTeaching:
      'Essential for restorative justice and law seminars: separates *whether* an offender is blameworthy from *who* has moral authority to stand in judgment and *how much* luck inflated punishment.',
  },
  {
    id: 'proto-eth-akrasia-motivation',
    title: 'Practical Reason, Akrasia & Internalism Diagnostic Protocol',
    subfield: SF.psychology,
    purpose:
      'Diagnoses failures of self-control, inverse akrasia, and motivation gaps by sorting cognitive premises, volitional hierarchies, and Humean vs. external reasons.',
    steps: [
      {
        phase: '1. Cognitive vs. Conative Mismatch Test',
        operation:
          'Identify whether the agent genuinely judges X best at the moment of action (clear-eyed akrasia) or suffers appetite-clouded particular salience (Aristotle NE VII.3).',
        edgeCaseFailure:
          'Assuming every self-destructive act exemplifies akrasia when some agents genuinely endorse reckless pleasure (Aristotle’s *akolastos* / self-indulgent person).',
      },
      {
        phase: '2. Davidson Judgment-Type Disambiguation',
        operation:
          'Check whether the explicit moral verdict is conditional (*all-things-considered given evidence R*) while action embodies an unconditioned *all-out* verdict from a partitioned sub-system.',
        edgeCaseFailure:
          'Treating "I know smoking is bad for my health" as already equivalent to an unconditional "Do not smoke this cigarette right now."',
      },
      {
        phase: '3. Volitional Hierarchy & Valuational Alignment',
        operation:
          'Separate first-order urges from Frankfurtian second-order volitions (wanton vs. unwilling vs. wholehearted) and Watson’s valuational vs. motivational systems.',
        edgeCaseFailure:
          'Assuming any second-order endorsement confers rational authority even if formed via blind obsession or brainwashing.',
      },
      {
        phase: '4. Internalism Type Identification (Motivational vs. Reasons)',
        operation:
          'Specify whether the claim ties *moral judgment* to motivation (Smith’s defeasible internalism vs. amoralist externalism) or *normative reasons* to S (Williams’s internalism).',
        edgeCaseFailure:
          'Refuting Williams’s reasons internalism by citing depressed agents—Williams handles depression via *deliberative* rationality, whereas judgment internalism requires ceteris paribus clauses.',
      },
      {
        phase: '5. Inverse Akrasia & Moral Worth Audit',
        operation:
          'Evaluate whether acting against flawed conscious moral beliefs (Huckleberry Finn) reflects sub-doxastic responsiveness to real moral reasons (Arpaly) rather than lucky whim.',
        edgeCaseFailure:
          'Awarding moral worth solely to agents reciting explicit philosophical principles while overlooking compassionate responsiveness.',
      },
    ],
    workedCase: {
      scenario:
        'A weary physician sincerely believes "Patients with addiction deserve strict judgmental refusal," yet feeling spontaneous empathy for an exhausted patient, quietly provides compassionate care while feeling guilty that she was "too soft."',
      diagnosis:
        'Step 1 & 5 diagnose Nomy Arpaly’s *inverse akrasia* (parallel to Huckleberry Finn): her explicit conscious principle is morally defective, yet her practical sensitivity responds directly to genuine moral reasons (human vulnerability), yielding positive moral worth despite violating her own conscious judgment!',
    },
    applyInDebateOrTeaching:
      'Use this workflow whenever a case pits conscious principle against emotional pull: never assume conscious principle automatically wins morally or psychologically.',
  },
  {
    id: 'proto-eth-global-virtue-situational',
    title: 'Cross-Traditional Virtue & Situationist Appraisal Protocol',
    subfield: SF.virtue,
    purpose:
      'Evaluates character-centered claims across Aristotelian, Stoic, Confucian, Dharmic, and Buddhist ethics while defending against situationist oversimplification.',
    steps: [
      {
        phase: '1. Character Standard & Target Diagnosis',
        operation:
          'Specify whether virtue is framed as a rational mean (Aristotle), sole good amidst preferred indifferents (Stoics), relational ren/li (Confucian), or ego-dissolving bodhicitta (Śāntideva).',
        edgeCaseFailure:
          'Judging Confucian filial partiality as corrupt nepotism or Stoic apatheia as cold callousness by applying an alien utilitarian template.',
      },
      {
        phase: '2. Continence vs. Full Virtue & Craft Distinction',
        operation:
          'Check whether desires harmonize effortlessly with practical wisdom (virtue) or merely submit after struggle (enkrateia), and check Xunzi-style ritual cultivation.',
        edgeCaseFailure:
          'Confusing Kantian duty-over-inclination with Aristotelian virtue, where inner reluctance signals incomplete character habituation.',
      },
      {
        phase: '3. Situationist Experimental Disaggregation',
        operation:
          'When psychological experiments show failure rates under pressure (Darley & Batson, Milgram), test whether subjects lacked rare *phronēsis* and how subjects *construed* competing duties.',
        edgeCaseFailure:
          'Equating a single hurried street encounter with a statistical refutation of cross-contextual character cultivation.',
      },
      {
        phase: '4. Action-Guidance & Euthyphro Verification',
        operation:
          'Translate character into Hursthouse’s V-rules ("do what is honest/compassionate") while checking whether exemplar choice tracks independent good-making reasons.',
        edgeCaseFailure:
          'Asking "What would a virtuous saint do?" mechanically without adapting to one’s own current moral stage (Hursthouse’s learner caveat).',
      },
      {
        phase: '5. Scope & Partiality Reconciliation',
        operation:
          'Map how the tradition expands or structures concern—graded relational circles (Confucius/Aristotle) vs. Hierocles’s inward circle-pulling vs. Śāntideva’s ownerless compassion.',
        edgeCaseFailure:
          'Assuming all virtue traditions endorse identical answers to partiality toward family vs. impartial strangers.',
      },
    ],
    workedCase: {
      scenario:
        'A hurried medical resident ignores a moaning stranger in a stairwell to reach an emergency briefing on time; critics cite Darley & Batson to declare "compassion doesn’t exist." Meanwhile a Confucian colleague insists the resident should prioritize her elderly father’s illness over random strangers.',
      diagnosis:
        'Step 3 notes Darley & Batson reflects *conflict of perceived duties* and time-narrowed attention rather than proof virtues can’t be trained. Step 1 & 5 clarify that Confucian *graded love* (ren grounded in xiao) treats filial devotion as the necessary soil of broader benevolence, whereas Śāntideva and Stoic *oikeiōsis* challenge such partiality by collapsing self/other privilege.',
    },
    applyInDebateOrTeaching:
      'Ideal for comparative ethics seminars: stops students from treating "Virtue Ethics" as exclusively Greek or collapsing Eastern traditions into generic "mysticism."',
  },
  {
    id: 'proto-eth-population-nonidentity',
    title: 'Population Axiology, Non-Identity & Moral-Status Protocol',
    subfield: SF.population,
    purpose:
      'Navigates ethical dilemmas involving unborn generations, climate discounting, existential risk, and non-human animals without falling into person-affecting or aggregation traps.',
    steps: [
      {
        phase: '1. Fixed vs. Variable Population Check',
        operation:
          'Determine whether the policy leaves the identities and number of future individuals unchanged (same-person/same-number) or alters who gets conceived (different-people/different-number).',
        edgeCaseFailure:
          'Applying ordinary victim-harm tests ("was X made worse off?") when policy shifts reproductive timing and creates different people altogether.',
      },
      {
        phase: '2. Aggregation & Impossibility Stress-Test',
        operation:
          'Test candidate value formulas against Parfit’s Repugnant Conclusion (Total), Egyptology Objection (Average), Sadistic Conclusion (Critical-Level), and Procreative Asymmetry.',
        edgeCaseFailure:
          'Advocating Average Utilitarianism as an "obvious fix" to the Repugnant Conclusion without checking its perverse verdict on miserable populations.',
      },
      {
        phase: '3. Discount Rate Decomposition (Ramsey Check)',
        operation:
          'Separate pure time preference (δ—valuing future lives less simply for temporal distance) from consumption/growth discounting (ηg—wealthier future cohorts).',
        edgeCaseFailure:
          'Treating all economic climate discounting as anti-future prejudice, or using financial market rates directly to discount irreversible loss of life.',
      },
      {
        phase: '4. Moral Patienthood & Inefficacy Resolution',
        operation:
          'Establish whether affected non-human animals qualify via sentience (Singer), subject-of-a-life (Regan), or Fellow-Creature Kantian ends (Korsgaard), and test consumer impacts via Kagan’s expected thresholds.',
        edgeCaseFailure:
          'Conflating "one meal doesn’t visibly change a factory farm today" with "expected marginal impact is zero."',
      },
      {
        phase: '5. Moral Uncertainty & Parliamentary Aggregation',
        operation:
          'When axiologies remain deadlocked (Total vs. Critical-Level vs. Deontic side-constraints), aggregate credences via MEC or Borda Moral Parliament without letting fanatical scales dominate blindly.',
        edgeCaseFailure:
          'Following "My Favorite Theory" (ignoring 45% credence in catastrophic outcomes simply because 55% favors business-as-usual).',
      },
    ],
    workedCase: {
      scenario:
        'A government debates burning cheap fossil reserves today: economists apply a 5% pure utility discount rate so climate damages in 2200 count near zero, arguing besides that any 2200 citizen born because of industrial shifts wouldn’t have existed otherwise and still has a life worth living.',
      diagnosis:
        'Step 1 flags the Non-Identity Problem (pure narrow person-affecting harm fails); Step 3 exposes the 5% *pure* time preference δ as indefensible temporal bias (distinct from growth discounting ηg); Step 2 & 5 require wide impersonal/moral-uncertainty weighting against severe long-run degradation and Gardiner’s intergenerational buck-passing storm.',
    },
    applyInDebateOrTeaching:
      'Gives policy analysts and ethicists a razor-sharp checklist whenever debates touch climate models, bioethical genetic screening, or factory farming.',
  },
];

export const addedWisdom: string[] = [
  'Moore’s Naturalistic Fallacy targets *any* definitional reduction of "good"—not merely natural properties, but supernatural ones like "willed by God" too.',
  'Cornell realists escape Moore’s synonymy trap via synthetic identity ("water = H2O"), only to run into Horgan & Timmons’s Moral Twin Earth semantics.',
  'Blackburn’s Quasi-Realism is anti-realist about ontology yet realist-sounding in logic—precisely why supervenience helps expressivists attack non-naturalism.',
  'Street’s Darwinian Dilemma does not claim evolution makes moral beliefs random; it targets *mind-independent* realism lacking a non-question-begging tracking story.',
  'Companions in Guilt turns Mackie’s Queerness around: categorical epistemic reasons ("believe on evidence") share the very normative structure Mackie dismisses.',
  'Enoch’s Schmagency challenge asks Korsgaard why inescapable psychological agency automatically creates normative reasons instead of an optional "schmess" game.',
  'Smart’s Collapse Dilemma forces Rule Consequentialists either to pack act-level exceptions into rules or admit irrational rule-worship—blocked only via Hooker’s internalization costs.',
  'Scalar Consequentialism drops binary right/wrong completely; Consequentializing mimics deontology extensionally while inverting what *explains* wrongness.',
  'Philippa Foot’s Closeness Problem exposes how easily Double Effect agents can re-describe physical crushing as "not wanting death, only clearing the path."',
  'Judith Jarvis Thomson (2008) famously revised her 1985 trolley defense: even Bystander at the Switch may lack authority to divert lethal harm onto an innocent.',
  'Gauthier’s Contractarianism bargains from self-interest (leaving vulnerable non-bargainers exposed); Scanlonian Contractualism demands equal mutual justifiability.',
  'John Taurek asks why five separate headaches or deaths across five people add up to defeat one person’s equal 50% shot at survival—Scanlon answers via pairwise tie-breaking.',
  'Jonathan Dancy’s Reasons Holism separates *favorers* (reasons) from *enablers/disablers* (background switches that flip or silence a reason’s force).',
  'Aristotle’s *enkrateia* (continence) fights unruly appetite and wins; full *aretē* aligns rational choice and emotional appetite harmoniously.',
  'Stoic *oikeiōsis* is not selfish detachment—Hierocles explicitly instructs pulling outer concentric circles inward until strangers are loved like siblings.',
  'Confucian *ren* (humaneness) without *li* (ritual form) lacks disciplined shape; *li* without *ren* degenerates into hollow theatrical pomp.',
  'Śāntideva’s Ch. 8 collapses egoism through Buddhist *anātman*: if future-me is no deeper an owner than a stranger, all suffering equally cries for relief.',
  'Situationism (Doris/Harman) refutes naive assumptions that random undergraduates possess unified virtues, not Aristotle’s claim that disciplined *phronēsis* is rare.',
  'Davidson preserves akrasia by splitting conditional *all-things-considered* judgments from unconditional all-out actions; Arpaly adds praiseworthy "inverse akrasia" like Huck Finn.',
  'Michael Smith’s Moral Problem pins Cognitivism + Internalism + Humean Motivation in a trilemma—and keep *reasons internalism* (Williams) distinct from *judgment internalism*.',
  'Nagel’s four types of moral luck leave Kant’s luck-immune agency squeezed down to a dimensionless point; Strawson bypasses it via participant reactive attitudes.',
  'Frankfurt breaks PAP with an idle counterfactual chip, yet Pereboom’s Four-Case Argument asks how deterministic physics confers desert if neuroscientific brain-programming doesn’t.',
  'Always ask three separate blame questions: Wrong act? Epistemically/volitionally blameworthy agent? Does *this hypocritical speaker* have moral standing to reproach?',
  'Arrhenius proves no population ethic satisfies all commonsense axioms: escaping Repugnant Z via Critical-Level risks the Sadistic Conclusion, while Average triggers Egyptology.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'ts-eth-metaethics',
    topic: 'Sorting Error Theory, Expressivism, Relativism & Non-Naturalism',
    subfield: SF.metaethics,
    noviceExplanation:
      'Whenever people argue about whether morality is "objective," they usually scramble four totally separate claims. First, ask: "When someone says \'Torture is wrong,\' are they stating a claim that could be true or false?" If NO—they’re just expressing an attitude or rule-plan like "Boo torture!"—that’s Expressivism (Ayer, Blackburn, Gibbard). If YES—they are making truth-apt claims about mind-independent duties—then either some are genuinely true (Moral Realism: Cornell Naturalists say those facts are empirical natural patterns; Non-Naturalists like Moore and Enoch say they are irreducibly normative reasons) OR all positive moral claims are systematically false like claims about witches (Mackie’s Error Theory). Finally, Cultural Relativism says moral claims *are* true—just relative to each society’s code—which means it can never command universal cross-cultural tolerance!',
    expertDefense:
      'Sophisticated expressivists (Blackburn, Gibbard) build quasi-realist truth-predicates and hyperstate logics to handle Frege-Geach conditionals, while realists counter Evolutionary Debunking (Street) via Companions in Guilt (Cuneo): any argument against irreducible categorical reasons equally undercuts categorical epistemic reasons ("believe in proportion to evidence") needed to trust Darwinian science itself.',
    socraticSequence: [
      'When two people disagree over whether lying to save a friend is right, are they just cheering for opposite teams—or disagreeing over something that could be true or false?',
      'If moral claims *do* aim at objective truth (unlike "Yay!"), what happens if no objective normative facts exist—are our moral claims meaningless, or false?',
      'Wait: if we reject all categorical "oughts" as metaphysically queer, what happens to the epistemic rule that you "ought" to follow scientific evidence?',
    ],
    memorableAnalogy:
      'Think of courtroom utterances: Realism says the verdict states a real fact; Error Theory says the court keeps convicting defendants under an imaginary statute; Expressivism says the gavel isn’t describing facts—it’s sentencing; Relativism says each town runs its own rulebook.',
    commonAudienceTrap:
      'Students routinely say "Moral relativism means we should respect all cultures" or equate Mackie’s Error Theory ("all moral assertions are false") with Ayer’s emotivism ("moral assertions lack truth-value").',
  },
  {
    id: 'ts-eth-consequentialism',
    topic: 'Double Effect, Doing vs. Allowing & Why Consequentializing Fails to Settle Ethics',
    subfield: SF.consequentialism,
    noviceExplanation:
      'Suppose five patients need organs, and a surgeon can save all five by harvesting one healthy bystander—or suppose a runaway trolley kills five unless you flip a switch onto one. Both trade 1 life for 5, yet virtually nobody equates them. Why? Two classic structural distinctions explain the gap: (1) *Doctrine of Double Effect* distinguishes harming someone *as your causal means* (crushing the organ donor’s survival so others use his organs) from harming as a foreseen side effect; (2) *Doing vs. Allowing / Threat Redirection* separates initiating a lethal chain from diverting an already existing danger. Now notice a clever modern trick: "Consequentializing" encodes "don’t harvest organs" into an outcome penalty ("my-harvesting-one is worse than five deaths"). It gets the same verdicts on paper—yet gets the moral *explanation* completely backward!',
    expertDefense:
      'While Dreier and Portmore prove virtually any coherent deontic constraint can be extensionally consequentialized via evaluator-relative rankings, Foot’s Closeness Problem and Scanlon’s Moral Dimensions press harder: intentions primarily diagnose *deliberative character* (second-order assessment), whereas objective permissibility turns on whether the causal involvement of the victim violates principles nobody could reasonably reject.',
    socraticSequence: [
      'In the Bystander trolley switch, if the single worker miraculously jumped off the track in time, would your rescue of the five succeed or fail? What about in Footbridge?',
      'If success in Footbridge *requires* hitting the large man’s body, can the pusher honestly claim his death is "merely a foreseen side effect"?',
      'Suppose I rewrite every deontological rule as an outcome score ("Me-breaking-a-promise = -1,000 points"). Does that settle whether the Right or the Good is more fundamental?',
    ],
    memorableAnalogy:
      'The Counterfactual Jump Test: if the lone victim vanishing off the side track *helps* your rescue (Bystander), his harm wasn’t your tool; if his vanishing *ruins* your rescue (Footbridge/Organ Harvest), you were using his body as your instrument.',
    commonAudienceTrap:
      'Relying solely on "intended vs. foreseen" without checking causal necessity (Closeness Problem), or thinking "killing vs. letting die" handles all trolley cases cleanly.',
  },
  {
    id: 'ts-eth-deontology',
    topic: 'Contractarianism vs. Contractualism vs. Care Ethics',
    subfield: SF.deontology,
    noviceExplanation:
      'Social contract ethics isn’t one theory—it splits right down the middle. *Contractarianism* (Hobbes, Gauthier) starts with purely self-interested bargainers: morality is a mutually profitable truce so nobody gets robbed or murdered. That raises an immediate danger: what about infants, severely disabled people, or animals who have nothing to bargain with? *Contractualism* (Scanlon, inspired by Kant) flips the starting point: we assume equal moral standing first, and ask which principles *no one could reasonably reject* as equals. That explains why torturing one innocent isn’t justified by entertaining millions—one person’s severe complaint defeats millions of tiny pleasures! Finally, *Care Ethics* (Gilligan, Kittay) pushes deeper still: both models picture independent adults negotiating rules, forgetting that every human begins and often ends life wholly dependent on tender asymmetric care.',
    expertDefense:
      'Scanlonian contractualism avoids interpersonal aggregation through pairwise complaint comparison and breaks 1-vs-5 rescue deadlocks via tie-breaking cancellation, yet still faces Parfit’s Redundancy Objection (doesn’t "reasonable rejectability" already presuppose first-order moral harms?) and struggles with non-human patients who lack deliberative standing—areas where Korsgaard’s *Fellow Creatures* and Kittay’s dependency theory extend deontology and care.',
    socraticSequence: [
      'If morality is purely a deal for mutual advantage among equally armed strangers, why shouldn’t the strong exploit powerless infants or distant future generations?',
      'Suppose a broadcasting tower crushes one technician, and fixing it cuts off a million fans watching the World Cup for 15 minutes. Should we aggregate the million mild annoyances against one death?',
      'Why might modeling all ethics as adult peer-negotiation overlook the moral duties owed by parents or nurses to totally non-reciprocating dependents?',
    ],
    memorableAnalogy:
      'Contractarianism is a trade treaty between rival corporations; Contractualism is an open town hall where every voice gets veto power against exploitation; Care Ethics is a pediatrician’s clinic where trust precedes any contract.',
    commonAudienceTrap:
      'Using "contractarianism" and "contractualism" interchangeably, or thinking Scanlonian contractualism is just Rawls’s Veil of Ignorance under a new name.',
  },
  {
    id: 'ts-eth-virtue',
    topic: 'Global Virtue: Aristotle, Stoic Oikeiōsis, Mengzi & Śāntideva',
    subfield: SF.virtue,
    noviceExplanation:
      'People often assume Virtue Ethics is just Aristotle telling you to pick the middle between extremes. Across world traditions, virtue philosophers actually disagree sharply on human nature and who belongs inside your moral circle! Aristotle says virtues require disciplined civic training so desire agrees with reason; Stoics agree virtue is everything, yet add *oikeiōsis*—pulling our circle of concern outward until strangers count as fellow citizens of the cosmos. In China, Mengzi insists every human already carries innate compassionate "sprouts" (like instantly gasping when a toddler nears a well), whereas Xunzi warns untutored desires clash unless bent straight by *li* (ritual). Meanwhile in India, the Bhagavad Gītā anchors action in unattached *svadharma*, and the Buddhist Śāntideva argues boldly that because no permanent "self" exists, prioritizing *my* future toothache over *your* toothache makes no more sense than a hand refusing to bandage a hurt foot.',
    expertDefense:
      'Against Doris and Harman’s empirical Situationism (citing Milgram and Darley-Batson), Rachana Kamtekar demonstrates ancient ethics never claimed ordinary subjects possess unified global *phronēsis*; rather, virtues depend on perceptual salience training and construal. Comparative study further reveals structural tensions between Confucian *graded relationality* and Śāntideva’s ownerless impartiality—parallel to modern debates between partial Care Ethics and Parfitian reductionist altruism.',
    socraticSequence: [
      'Why does seeing a toddler stumble toward an open well trigger alarm before you calculate social reputation—and does that favor Mengzi or Xunzi?',
      'If you pull Hierocles’s concentric circles inward so strangers feel like siblings, does that enhance Aristotelian virtue or erase Confucian graded filial care?',
      'If psychological experiments show hurried students walk past a slumped stranger, does that prove compassion is a myth—or prove Aristotle was right that virtue is hard-won?',
    ],
    memorableAnalogy:
      'Four workshops on human character: Aristotle tunes an orchestra (desire + reason); Hierocles expands a spotlight across concentric circles; Mengzi waters fragile sprouts while Xunzi steams crooked timber; Śāntideva dissolves the fence between lawns.',
    commonAudienceTrap:
      'Stereotyping Confucian *li* as stiff empty etiquette, reading *niṣkāma karma* as apathy, or thinking Darley & Batson disproved character education.',
  },
  {
    id: 'ts-eth-psychology',
    topic: 'Akrasia, Volitional Hierarchies & Internal Reasons',
    subfield: SF.psychology,
    noviceExplanation:
      'We’ve all looked at a midnight dessert or procrastinated on an urgent paper while thinking "I really shouldn’t do this!"—yet did it anyway. Socrates found that so paradoxical he denied it happens: nobody knowingly chooses the worse, he argued; desire just distorts how big near pleasure looks. Aristotle replied closer to daily life: you know the general rule ("Excess sweets hurt health"), yet craving clouds the specific step ("This cake right here counts!"). Donald Davidson modernized this: we make a conditional judgment ("Given all pros and cons, skipping cake is better"), while appetite hijacks our unconditional decision ("Eat it!"). Finally, Harry Frankfurt noted what makes us *persons* rather than mere impulse-creatures is forming *second-order volitions*—caring about which desires win inside us—though Nomy Arpaly shows with Huckleberry Finn that sometimes your deep compassionate instinct is wiser than your confused conscious rules!',
    expertDefense:
      'In metaethical psychology, Michael Smith reconciles Cognitivism, Defeasible Internalism, and Humean Motivation via his rational-advisor model separating *normative* from *motivating* reasons, whereas Bernard Williams defends strict *reasons internalism* (requiring a sound deliberative route from an agent’s motivational set S)—forcing non-Humeans like John McDowell to explain how perceiving moral reality itself generates new motivation.',
    socraticSequence: [
      'If an unwilling addict knows heroin wrecks his life yet shoots up, does he act freely in Frankfurt’s sense—freedom of *action* vs. freedom of *will*?',
      'When Huckleberry Finn feels guilty for helping Jim escape—believing slavery is lawful duty yet protecting Jim anyway—is Huck vicious, lucky, or morally responsive?',
      'If a ruthless tyrant has zero sympathy inside his desires, does he still have a moral reason to stop torturing (externalist), or no genuine reason at all (Williams)?',
    ],
    memorableAnalogy:
      'The Two-Deck Ship: first-order desires are sailors shouting orders on deck; second-order volitions are the captain deciding which sailor should steer—except in Huckleberry Finn, the biased captain is overridden by a compass-true crew!',
    commonAudienceTrap:
      'Confusing Williams’s *reasons internalism* (reasons depend on motivational set S) with *judgment internalism* (sincere moral belief motivates action).',
  },
  {
    id: 'ts-eth-luck',
    topic: 'Moral Luck, Strawson’s Reactive Attitudes & Manipulation Tests',
    subfield: SF.luck,
    noviceExplanation:
      'Imagine two equally drunk drivers swerving onto identical sidewalks: Driver A hits a lamppost and pays a fine; Driver B hits a pedestrian who stepped out and goes to prison for manslaughter. Identical choices, radically different moral judgments purely from *resultant luck*! Thomas Nagel showed luck runs way deeper: *circumstantial luck* decides whether you ever face a tyrant’s test, *constitutive luck* gave you your genetics and childhood temperament, and *causal luck* governs physics. Kant’s rule—"never blame what’s outside control"—threatens to erase responsibility altogether! P. F. Strawson stepped in and said: stop obsessing over cosmic physics! Moral responsibility lives inside our natural human *reactive attitudes*—resentment, gratitude, guilt. Yet Derk Pereboom fires back with Professor Plum: if neuroscientists wired a killer’s brain to reason calmly toward murder, he isn’t deeply blameworthy—so why is ordinary causal determinism any fairer?',
    expertDefense:
      'Even after Harry Frankfurt’s idle-neurosurgeon cases sever moral responsibility from the Principle of Alternate Possibilities (PAP), compatibilist "guidance control" (Fischer & Ravizza) faces Pereboom’s Four-Case Manipulation Argument, Rosen’s epistemic culpable-ignorance skepticism (demanding prior akratic benighting acts), and Cohen/Todd’s standing-to-blame constraints blocking hypocritical moral reproach.',
    socraticSequence: [
      'Why do two equally reckless drunk drivers face wildly different blame and guilt when only a stray pedestrian’s timing differed?',
      'In Frankfurt’s neurosurgeon case, the chip never activates because Jones decides to shoot on his own. Could Jones have done otherwise—and is he still guilty?',
      'Now compare Jones with Professor Plum, whose desires were secretly engineered from birth by neuroscientists yet pass every internal rationality test. Where does manipulation stop and normal upbringing begin?',
    ],
    memorableAnalogy:
      'Luck is like four concentric waves eroding an island of pure free will: Outcome waves (resultant), Weather waves (circumstantial), Bedrock waves (constitutive), and Ocean-tide waves (causal)—leaving only Strawson’s social boat or Pereboom’s hard incompatibilism.',
    commonAudienceTrap:
      'Thinking Frankfurt cases support *libertarianism* (they actually support compatibilism/semi-compatibilism by refuting PAP!), or assuming exposing hypocrisy proves the target acted innocently.',
  },
  {
    id: 'ts-eth-population',
    topic: 'Population Paradoxes, Non-Identity & Intergenerational Duty',
    subfield: SF.population,
    noviceExplanation:
      'Ethical theories built for people already alive shatter when our choices decide *how many* and *which* people will exist. First, Total Utilitarianism produces Derek Parfit’s *Repugnant Conclusion*: a massive population of lives barely worth living outranks a smaller thriving civilization. Try switching to *Average* Utilitarianism? Now adding modestly happy people below the average counts as bad ("Egyptology"), and if things are miserable, adding slightly less miserable people counts as *good*! Worse still, suppose society burns all fossil fuels now (Depletion): because energy shifts change work schedules and marriages, totally different humans exist in 2200—none made worse off than they’d otherwise have been (*Non-Identity Problem*). Gustaf Arrhenius proved mathematically that *every* simple population formula violates at least one commonsense axiom, forcing modern ethicists into critical-level trade-offs, discounting reform (rejecting pure time preference δ > 0), and Moral Uncertainty!',
    expertDefense:
      'Gustaf Arrhenius’s impossibility theorems show you cannot jointly satisfy Non-Repugnance, Quality, Mere Addition/Non-Sadism, and Transitivity; meanwhile John Broome proves the Neutrality Intuition mathematically contradicts the Procreative Asymmetry (wrong to create a wretched life, no duty to create a happy one). In applied climate ethics, Ramsey decomposition (r = δ + ηg) isolates unjust pure time bias (δ) from legitimate economic growth adjustment (ηg).',
    socraticSequence: [
      'If a policy changes when millions of couples conceive, so future citizens in 2200 wouldn’t even exist without that policy, can those citizens complain the policy harmed *them*?',
      'Why doesn’t switching from Total Utilitarianism to Average Utilitarianism fix population ethics cleanly?',
      'Should a dollar of climate damage to someone living in 2150 count less because they are richer (growth discounting), or simply because they live later (pure time preference)?',
    ],
    memorableAnalogy:
      'Population Axiology is a short blanket on a freezing night: pull it over Repugnant Z and your feet stick out in Sadistic Critical-Level; pull it sideways over Average and Egyptology freezes your knees.',
    commonAudienceTrap:
      'Confusing the Non-Identity Problem ("changed who exists, so no comparative individual harm") with "nobody suffers," or assuming economists’ consumption discount rate equals pure temporal prejudice.',
  },
];
