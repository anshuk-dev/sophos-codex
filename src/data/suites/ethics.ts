import type { PhilosophySuite } from '../../types/philosophy';

const ethics: PhilosophySuite = {
  id: 'ethics',
  code: '02',
  title: 'Ethics & Metaethics',
  subtitle: 'Normative Theories, Moral Realism & Practical Reason',
  group: 'Core Foundations',
  guideWords: 'EUDAIMONIA — NON-NATURALISM',
  summary:
    'Ethics & Metaethics investigates both first-order normative questions—what makes actions right, characters virtuous, or lives flourish—and second-order metaethical questions about the metaphysics, epistemology, semantics, and motivational psychology of moral judgment.',
  primarySources: [
    'Plato, Euthyphro (10a–11b) & Republic (Books II, IV, VI)',
    'Aristotle, Nicomachean Ethics (Books I, II, VI, VII, X)',
    'Bhagavad Gita (esp. Ch. 2.47, nishkama karma); Shantideva, Bodhicaryavatara',
    'David Hume, A Treatise of Human Nature (1739–40, Book II.III.3 & Book III.I.1)',
    'Immanuel Kant, Groundwork of the Metaphysics of Morals (1785) & Critique of Practical Reason (1788)',
    'Jeremy Bentham, An Introduction to the Principles of Morals and Legislation (1789)',
    'John Stuart Mill, Utilitarianism (1861)',
    'Henry Sidgwick, The Methods of Ethics (7th ed., 1907)',
    'G. E. Moore, Principia Ethica (1903)',
    'W. D. Ross, The Right and the Good (1930)',
    'A. J. Ayer, Language, Truth and Logic (1936, Ch. 6); R. M. Hare, The Language of Morals (1952)',
    'J. L. Mackie, Ethics: Inventing Right and Wrong (1977)',
    'Derek Parfit, Reasons and Persons (1984) & On What Matters (2011)',
    'Christine Korsgaard, The Sources of Normativity (1996); T. M. Scanlon, What We Owe to Each Other (1998)',
  ],
  etymologyLexicon: [
    {
      term: 'Eudaimonia',
      transliteration: 'εὐδαιμονία',
      tradition: 'Ancient Greek (Aristotle)',
      meaning:
        'Literally "good-spiritedness" or flourishing; not a fleeting subjective mood ("happiness" in the hedonic sense), but an objective lifelong activity of the soul in accordance with complete virtue (arete).',
      source: 'Aristotle, Nicomachean Ethics I.7 (1098a16–20)',
    },
    {
      term: 'Phronēsis',
      transliteration: 'φρόνησις',
      tradition: 'Ancient Greek (Aristotle)',
      meaning:
        'Practical wisdom: the intellectual virtue of deliberating well about what is good and expedient for living well as a whole, discerning the salient particulars of a situation without mechanical rules.',
      source: 'Aristotle, Nicomachean Ethics VI.5 (1140a24–b30)',
    },
    {
      term: 'Akrasia',
      transliteration: 'ἀκρασία',
      tradition: 'Ancient Greek (Plato, Aristotle)',
      meaning:
        'Weakness of will or incontinence: acting intentionally against one’s own better judgment (knowing X is better, yet choosing Y due to appetite or passion).',
      source: 'Plato, Protagoras 352b–358d; Aristotle, Nicomachean Ethics VII.1–3',
    },
    {
      term: 'Niṣkāma Karma',
      transliteration: 'निष्काम कर्म',
      tradition: 'Indian Moral Philosophy (Bhagavad Gita)',
      meaning:
        'Desireless or unattached action: performing one’s moral duty (dharma) wholeheartedly without attachment to or craving for personal fruits/outcomes (phala).',
      source: 'Bhagavad Gita 2.47',
    },
    {
      term: 'Supervenience (Moral)',
      tradition: 'Analytic Metaethics (Hare, Moore, Blackburn)',
      meaning:
        'The constraint that there can be no moral difference between two worlds, persons, or actions without some underlying non-moral (natural or descriptive) difference.',
      source: 'R. M. Hare, The Language of Morals (1952); Simon Blackburn, Spreading the Word (1984)',
    },
    {
      term: 'Non-Naturalism',
      tradition: 'Analytic Metaethics (Moore, Enoch, Parfit)',
      meaning:
        'The realist view that irreducible, objective normative properties and truths (like "good" or "is a reason") exist mind-independently and are neither identical to nor reducible to empirical natural properties.',
      source: 'G. E. Moore, Principia Ethica (1903); Derek Parfit, On What Matters Vol. II (2011)',
    },
  ],
  progressionLadder: [
    {
      tier: 'Basic',
      focus: 'Normative Pillars: Virtue, Duty & Consequence',
      competency:
        'Distinguish the three primary normative frameworks—Aristotelian virtue ethics, Kantian deontology, and Bentham/Mill utilitarianism—along with the Euthyphro dilemma and Hume’s is-ought gap.',
      diagnosticCheck:
        'Can you explain how Mill’s qualitative utilitarianism departs from Bentham’s hedonic calculus and distinguish Kant’s hypothetical from categorical imperatives?',
    },
    {
      tier: 'Intermediate',
      focus: 'Trolley Problems, Prima Facie Duties & Metaethical Taxonomy',
      competency:
        'Apply the Doctrine of Double Effect and Thomson’s rights-based distinctions, evaluate Ross’s pluralistic prima facie duties, and map cognitivism vs. non-cognitivism and moral realism vs. error theory.',
      diagnosticCheck:
        'Can you state Moore’s Open Question Argument and distinguish emotivism from Mackie’s Error Theory?',
    },
    {
      tier: 'Advanced',
      focus: 'Constructivism, Contractualism, Expressivism & Internalism',
      competency:
        'Analyze Korsgaard’s Kantian constructivism, Scanlonian contractualism, the Frege-Geach embedding problem for expressivism, and Williams’s internal vs. external reasons debate.',
      diagnosticCheck:
        'Can you construct a modus ponens embedding example showing why simple emotivism struggles with conditional moral sentences ("If lying is wrong...")?',
    },
    {
      tier: 'Expert',
      focus: 'Population Ethics, Evolutionary Debunking & Non-Naturalist Realism',
      competency:
        'Navigate Parfit’s Repugnant Conclusion and Non-Identity Problem, evaluate Sharon Street’s Darwinian Dilemma against non-naturalism, and assess Scanlon’s buck-passing account of value and Moral Twin Earth.',
      diagnosticCheck:
        'Can you explain why Street’s Darwinian Dilemma threatens robust non-naturalist realism more sharply than constructivism, and how Parfit’s "Triple Theory" seeks convergence?',
    },
  ],
  coreConcepts: [
    {
      id: 'aristotle-ergon-mean',
      name: 'Ergon Argument & Doctrine of the Mean',
      tier: 'Basic',
      definition:
        'Aristotle infers human flourishing (eudaimonia) from our distinctive function (ergon)—rational activity of the soul in accordance with virtue—and characterizes virtues of character as a mean (mesotes) between two vices of excess and deficiency.',
      mechanism:
        'The mean is relative to us and determined by phronesis rather than arithmetic averaging; courage sits between cowardice (deficiency) and rashness (excess), though some acts (murder, envy) admit no mean.',
      primarySource: 'Aristotle, Nicomachean Ethics I.7 & II.6',
      recallAnchor: 'Eudaimonia = rational soul + complete virtue; Mean = relative to us via phronesis.',
    },
    {
      id: 'kant-categorical-imperative',
      name: 'Categorical Imperative: Universal Law & Humanity',
      tier: 'Basic',
      definition:
        'Unlike hypothetical imperatives (conditional on antecedent desires: "if you want Y, do X"), the Categorical Imperative commands unconditionally across all rational agents.',
      mechanism:
        'The Formula of Universal Law tests whether a maxim can be consistently conceived and willed as a universal law without contradiction in conception (perfect duties, e.g., false promising) or contradiction in the will (imperfect duties, e.g., refusing mutual aid). The Formula of Humanity forbids treating rational nature in oneself or others merely as a means.',
      primarySource: 'Immanuel Kant, Groundwork of the Metaphysics of Morals (1785, Ak. 4:414–433)',
      recallAnchor: 'Contradiction in conception → perfect duty; contradiction in will → imperfect duty.',
    },
    {
      id: 'moore-open-question',
      name: 'Moore’s Open Question Argument & Naturalistic Fallacy',
      tier: 'Intermediate',
      definition:
        'G. E. Moore argues that "good" is a simple, indefinable, non-natural property (like "yellow" is simple among colors), and that identifying "good" with any natural or metaphysical property (e.g., "pleasurable" or "desired to be desired") commits the naturalistic fallacy.',
      mechanism:
        'For any candidate natural definition N, a competent speaker can meaningfully ask "Is what is N good?" (an open question), whereas asking "Is a bachelor an unmarried man?" is closed/trivial—suggesting "good" is not identical in meaning to N.',
      primarySource: 'G. E. Moore, Principia Ethica (1903, §§10–14)',
      recallAnchor: 'Open Question tests analytic synonymy; later critiques invoke synthetic identity (like water = H2O).',
    },
    {
      id: 'mackie-queerness',
      name: 'Mackie’s Error Theory & Argument from Queerness',
      tier: 'Intermediate',
      definition:
        'Unlike non-cognitivists, J. L. Mackie agrees that ordinary moral claims are truth-apt assertions purporting to describe objective, categorically prescriptive facts—but argues they are all systematically false because no such facts exist.',
      mechanism:
        'His Argument from Queerness contends that objective moral facts would have to be metaphysically bizarre ("to-be-pursuedness" built directly into reality with built-in motivational magnetic force) and epistemologically inaccessible via ordinary perception.',
      primarySource: 'J. L. Mackie, Ethics: Inventing Right and Wrong (1977, Ch. 1)',
      recallAnchor: 'Cognitivist + Anti-Realist = Error Theory (moral talk aims at truth, always misses).',
    },
    {
      id: 'frege-geach-problem',
      name: 'The Frege-Geach Embedding Problem',
      tier: 'Advanced',
      definition:
        'The central semantic challenge to non-cognitivism/expressivism: moral terms appear not only in asserted simple sentences ("Stealing is wrong") where speakers express disapproval, but also in unasserted embedded contexts like conditionals ("If stealing is wrong, then getting little brother to steal is wrong").',
      mechanism:
        'In valid modus ponens ("Stealing is wrong; if stealing is wrong then encouraging it is wrong; therefore encouraging it is wrong"), "wrong" must have the same semantic contribution inside and outside the antecedent—yet an emotivist speaker need not express disapproval of stealing merely by asserting the conditional.',
      primarySource: 'Peter Geach, "Assertion" (Philosophical Review, 1965); Mark Schroeder, Being For (2008)',
      recallAnchor: 'Embedded "wrong" is unasserted—how does expressivism preserve modus ponens validity?',
    },
    {
      id: 'scanlon-contractualism',
      name: 'Scanlonian Contractualism & Buck-Passing',
      tier: 'Advanced',
      definition:
        'T. M. Scanlon characterizes moral wrongness in terms of justifiability to others: an act is wrong iff its performance would be disallowed by principles that no one could reasonably reject as a basis for informed, unforced general agreement.',
      mechanism:
        'Unlike utilitarianism, contractualism resists interpersonal aggregation (one person’s severe torture isn’t outweighed by millions of mild pleasures) by comparing individual personal complaints pairwise; his "buck-passing" account reduces "being good" to having natural properties that give reasons to favor or respect.',
      primarySource: 'T. M. Scanlon, What We Owe to Each Other (1998, Ch. 2 & Ch. 5)',
      recallAnchor: 'Wrong = disallowed by principles nobody can reasonably reject; pairwise complaints block aggregation.',
    },
    {
      id: 'parfit-repugnant-nonidentity',
      name: 'Parfit’s Repugnant Conclusion & Non-Identity Problem',
      tier: 'Expert',
      definition:
        'Two foundational paradoxes in population ethics: the Repugnant Conclusion shows Total Utilitarianism implies a huge population of lives barely worth living (Z) is better than a smaller population of high quality (A); the Non-Identity Problem shows policy choices determine WHO gets born, so depleted policies may harm no identifiable future person.',
      mechanism:
        'If policy P causes person X rather than person Y to be conceived, and X’s life is still worth living despite environmental damage, P does not make X worse off than X would otherwise have been—forcing ethics beyond purely person-affecting ("harm to someone") principles.',
      primarySource: 'Derek Parfit, Reasons and Persons (1984, Part IV, Ch. 16–19)',
      recallAnchor: 'Total view → Repugnant Conclusion; Person-affecting view → Non-Identity paradox.',
    },
  ],
  conceptualChains: [
    {
      id: 'chain-normative-to-metaethics',
      title: 'From Hume’s Guillotine to Non-Naturalism and Error Theory',
      arcSummary:
        'Traces how Hume’s separation of descriptive "is" from prescriptive "ought" shaped 20th-century metaethics into realism, expressivism, and error theory.',
      steps: [
        {
          stepNumber: 1,
          label: 'Is-Ought Gap & Motivational Humeanism',
          thinkerOrText: 'David Hume, Treatise III.I.1 & II.III.3',
          claim: 'No set of purely factual "is" premises deductively entails an "ought" conclusion without a bridging norm, and belief alone cannot motivate without a desire.',
          transitionWhy: 'Raises the puzzle: if moral judgments motivate us, can they express ordinary descriptive beliefs?',
        },
        {
          stepNumber: 2,
          label: 'Non-Naturalist Intuitionism',
          thinkerOrText: 'G. E. Moore (1903) & W. D. Ross (1930)',
          claim: 'Moral properties are real, objective, non-natural qualities grasped by rational intuition, avoiding the naturalistic fallacy.',
          transitionWhy: 'Logical positivists reject non-natural properties as empirically unverifiable and metaphysically mysterious.',
        },
        {
          stepNumber: 3,
          label: 'Non-Cognitivist Expressivism',
          thinkerOrText: 'A. J. Ayer (1936), R. M. Hare (1952), Allan Gibbard (1990)',
          claim: 'Moral utterances do not describe facts (natural or non-natural); they express emotions, prescriptions, or plan-states.',
          transitionWhy: 'Faces the Frege-Geach problem of explaining logical embeddings in conditionals and valid arguments.',
        },
        {
          stepNumber: 4,
          label: 'Error Theory & Contemporary Responses',
          thinkerOrText: 'J. L. Mackie (1977), Sharon Street (2006), Derek Parfit (2011)',
          claim: 'Mackie grants cognitivism (moral claims assert objective prescriptions) but declares them false due to queerness—prompting modern realists to defend "quietist" or "robust" non-naturalism against Darwinian debunking.',
          transitionWhy: 'Leaves the central contemporary battle between non-naturalist realism, Cornell naturalism, quasi-realism, and debunking anti-realism.',
        },
      ],
    },
    {
      id: 'chain-kant-to-constructivism',
      title: 'Kantian Autonomy to Constructivism and Contractualism',
      arcSummary:
        'Follows the development of deontological practical reason from Kant’s Categorical Imperative to contemporary anti-metaphysical constructivist traditions.',
      steps: [
        {
          stepNumber: 1,
          label: 'Autonomy & The Categorical Imperative',
          thinkerOrText: 'Immanuel Kant, Groundwork (1785)',
          claim: 'Moral law is not imposed externally by God or desire, but legislated by practical reason’s own form of universalizability and respect for rational agency.',
          transitionWhy: 'Hegel objects that universalizability alone is "empty formalism" without concrete social institutions (Sittlichkeit).',
        },
        {
          stepNumber: 2,
          label: 'Procedural Constructivism',
          thinkerOrText: 'John Rawls, "Kantian Constructivism" (1980) & Christine Korsgaard (1996)',
          claim: 'Normative truths are not independent metaphysical objects awaiting discovery; they are constructed as solutions to the practical problem of reflective agency and practical identity.',
          transitionWhy: 'David Enoch objects that even constructivism needs an unconstructed "schmagency" reason why we must be reflective agents.',
        },
        {
          stepNumber: 3,
          label: 'Mutual Justificatory Contractualism',
          thinkerOrText: 'T. M. Scanlon, What We Owe to Each Other (1998)',
          claim: 'Shifts from solitary rational self-legislation to interpersonal justification: rightness rests on principles no one could reasonably reject.',
          transitionWhy: 'Faces the "redundancy objection" (isn’t reasonable rejectability already grounded in independent first-order harms?) and non-human animal inclusion limits.',
        },
      ],
    },
    {
      id: 'chain-utilitarian-refinements',
      title: 'Bentham’s Calculus to Rule Consequentialism & Population Paradoxes',
      arcSummary:
        'Shows how utilitarianism evolved under pressure from fairness, integrity, and future-generations objections.',
      steps: [
        {
          stepNumber: 1,
          label: 'Quantitative Act Hedonism',
          thinkerOrText: 'Jeremy Bentham (1789)',
          claim: 'Right action maximizes net pleasure minus pain summed impersonally across all sentient beings via the felicific calculus.',
          transitionWhy: 'Critics brand it a "doctrine worthy only of swine" and cite scapegoating/injustice counterexamples.',
        },
        {
          stepNumber: 2,
          label: 'Qualitative & Rule-Friendly Reforms',
          thinkerOrText: 'J. S. Mill (1861) & Richard Brandt / Brad Hooker',
          claim: 'Mill distinguishes higher intellectual pleasures via competent judges, while rule consequentialism evaluates acts by the code whose general internalization maximizes utility.',
          transitionWhy: 'J. J. C. Smart objects that rule utilitarianism collapses either into act utilitarianism or irrational "rule-worship".',
        },
        {
          stepNumber: 3,
          label: 'Demandingness, Integrity & Population Impossibility',
          thinkerOrText: 'Bernard Williams (1973) & Derek Parfit (1984)',
          claim: 'Williams critiques utilitarianism for alienating agents from ground projects; Parfit reveals that neither total, average, nor person-affecting aggregation escapes deep population impossibilities.',
          transitionWhy: 'Motivates hybrid deontic-consequentialist frameworks and Parfit’s later convergence thesis.',
        },
      ],
    },
  ],
  argumentReconstructions: [
    {
      id: 'arg-euthyphro',
      title: 'The Euthyphro Dilemma Against Divine Command Theory',
      proponent: 'Socrates / Plato',
      sourceWork: 'Plato, Euthyphro 10a–11b',
      premises: [
        'P1 (Exhaustive Fork): Either an action is morally right because God commands it, or God commands it because it is independently morally right.',
        'P2 (Horn 1 — Arbitrariness): If an action is right solely because God commands it, then moral standards are arbitrary (had God commanded cruelty, cruelty would be right) and calling God "good" becomes vacuous ("God obeys God’s own arbitrary whims").',
        'P3 (Horn 2 — Independence): If God commands actions because they are already morally right, then moral standards exist independently of God’s will, refuting Divine Command Theory.',
      ],
      conclusion:
        'Therefore, Divine Command Theory cannot provide a non-arbitrary foundation for objective morality.',
      classicObjection:
        'Robert Merrihew Adams ("Modified Divine Command Theory") replies that moral obligation arises from the commands of a *loving* God whose essential nature is goodness—eliminating arbitrariness without placing an independent standard outside God.',
      counterReply:
        'Critics ask whether "loving" and "good" in God’s nature are themselves evaluated by an independent moral standard; if yes, Horn 2 reappears at the level of God’s character rather than commands.',
    },
    {
      id: 'arg-darwinian-dilemma',
      title: 'Sharon Street’s Darwinian Dilemma for Moral Realism',
      proponent: 'Sharon Street',
      sourceWork: 'Sharon Street, "A Darwinian Dilemma for Realist Theories of Value" (Philosophical Studies, 2006)',
      premises: [
        'P1 (Evolutionary Influence): Natural selection heavily shaped human evaluative tendencies (favoring kin care, reciprocity, survival) because they promoted reproductive fitness, not because they tracked mind-independent moral truths.',
        'P2 (Horn 1 — No Relation): If mind-independent moral truths bear no causal/tracking relation to evolutionary selection pressures, it would be an astronomically improbable coincidence if our evolved moral intuitions matched those independent truths—forcing moral skepticism.',
        'P3 (Horn 2 — Tracking Relation): Claiming that tracking mind-independent moral truths itself enhanced reproductive fitness fails scientifically, because fitness depends on adaptive behavior (caring for offspring), which gives the exact same selective advantage whether or not those behaviors are "objectively good".',
      ],
      conclusion:
        'Therefore, mind-independent moral realism faces a dilemma between moral skepticism and scientific implausibility, whereas constructivism avoids the dilemma by grounding normative truth inside evolved evaluative attitudes under reflective scrutiny.',
      classicObjection:
        'Non-naturalist realists (David Enoch, Derek Parfit, Erik Wielenberg) appeal to "third-factor" explanations: evolution selected for general rational reflection and survival-promoting norms (like pain avoidance) that happen to align with basic normative truths via a third factor.',
      counterReply:
        'Street responds that third-factor arguments beg the question by helping themselves to substantive moral claims ("survival/pleasure is good") whose alignment with mind-independent truth is the very coincidence under dispute.',
    },
    {
      id: 'arg-williams-internal-reasons',
      title: 'Bernard Williams’s Argument Against External Reasons',
      proponent: 'Bernard Williams',
      sourceWork: 'Bernard Williams, "Internal and External Reasons" (1979/1981)',
      premises: [
        'P1 (Explanatory Constraint): If "A has a reason to φ" is true, it must be possible for that reason to figure in a sound deliberative explanation of A’s φ-ing.',
        'P2 (Deliberative Accessibility): Sound deliberation can only motivate A by linking φ-ing (via true beliefs, imagination, or specification) to some element in A’s existing "subjective motivational set" (S).',
        'P3 (Definition of External Reason): An external reason statement claims A has a reason to φ even when no sound deliberative route leads from A’s S to φ-ing.',
      ],
      conclusion:
        'Therefore, pure external reason statements are either false or merely disguised expressions of optimism/bluff that A will acquire a new motivation.',
      classicObjection:
        'John McDowell and Derek Parfit argue that Williams overlooks non-Humean deliberation: grasping a genuine moral fact or recognizing someone’s suffering can *generate* a new motivation in a rational agent rather than merely harnessing pre-existing desires.',
      counterReply:
        'Williams replies that calling a rational conversion "recognizing an external reason" either assumes a prior disposition in S to care about rationality/others, or leaves mysterious how an inert proposition moves the will.',
    },
    {
      id: 'arg-moral-twin-earth',
      title: 'Horgan & Timmons’s Moral Twin Earth Argument Against Cornell Naturalism',
      proponent: 'Terence Horgan & Mark Timmons',
      sourceWork: 'Horgan & Timmons, "Troubles on Moral Twin Earth" (Philosophical Perspectives, 1992)',
      premises: [
        'P1 (Synthetic Naturalism): Cornell moral realists (Richard Boyd) claim moral terms rigidly designate whichever natural property causally regulates our moral usage (just as "water" causally tracks H2O).',
        'P2 (Twin-Earth Scenario): Suppose on Moral Twin Earth, people use "good" and "right" identically in practice, except their usage is causally regulated by a deontological natural property N_D rather than Earth’s consequentialist property N_C.',
        'P3 (Semantic Intuition): If Earthlings and Twin-Earthlings debate whether an act maximizing utility at the cost of a lie is "right", intuition says they have a genuine moral disagreement—NOT merely talking past each other like "water" (H2O) vs. "twater" (XYZ).',
      ],
      conclusion:
        'Therefore, causal-reference naturalism mischaracterizes moral semantics and fails to capture the action-guiding univocity of moral terms.',
      classicObjection:
        'Naturalists reply that Twin-Earth cases either smuggle in non-identical functional roles (breaking the parallel) or show that if both communities respond to the same broad normative functional role, they do refer to the same property.',
      counterReply:
        'Horgan and Timmons insist the functional/motivational roles are stipulated identical while only the underlying natural causal regulators differ—precisely exposing the gap between naturalistic reference and normative meaning.',
    },
  ],
  operationalAnalysis: {
    title: 'Normative & Metaethical Diagnostic Protocol',
    purpose:
      'A 5-step analytical workflow to dissect any moral dilemma or metaethical claim without collapsing first-order normative disputes into second-order semantic or ontological confusions.',
    steps: [
      {
        phase: '1. Level Separation (Normative vs. Metaethical)',
        operation:
          'Determine whether the claim concerns first-order rightness/goodness ("Lying is wrong") or second-order status ("Moral claims express attitudes / refer to non-natural facts").',
        edgeCaseFailure:
          'Confusing moral relativism as a metaethical theory with the first-order normative principle of tolerance ("Because truth is relative, we ought to tolerate others").',
      },
      {
        phase: '2. Deontic-Axiological Parsing',
        operation:
          'Distinguish the Right (deontic: obligatory, permissible, forbidden) from the Good (axiological: intrinsic value, well-being) and Virtue (aretaic: character traits, practical wisdom).',
        edgeCaseFailure:
          'Assuming maximizing the good automatically defines the right (begging the question against deontology and Scanlonian contractualism).',
      },
      {
        phase: '3. Action-Structure & Intention Audit',
        operation:
          'Separate intended means/ends from merely foreseen side effects (Doctrine of Double Effect) and distinguish doing harm from allowing harm or redirecting an existing threat (Thomson).',
        edgeCaseFailure:
          'Using "closeness" carelessly in Double Effect so that any inconvenient effect is re-described as "merely foreseen" (e.g., crushing a skull to save a mother).',
      },
      {
        phase: '4. Universalizability & Contractualist Check',
        operation:
          'Test the maxim under Kant’s Universal Law / Humanity formulas and compare pairwise individual objections under Scanlon’s reasonable rejectability without illicitly aggregating minor benefits against severe harms.',
        edgeCaseFailure:
          'Formulating a Kantian maxim with hyper-specific proper names or trivial details ("steal only on Tuesdays if named Bob") to evade universalization failure.',
      },
      {
        phase: '5. Metaethical Stability Test',
        operation:
          'Verify whether the proposed grounding survives Moore’s Open Question / Moral Twin Earth, Frege-Geach logic, Humean motivation constraints, and Evolutionary Debunking pressures.',
        edgeCaseFailure:
          'Conflating "moral supervenience holds" with "moral realism is true" (expressivists like Blackburn also endorse supervenience).',
      },
    ],
    workedCase: {
      scenario:
        'In a trolley scenario, flipping a switch diverts a runaway trolley onto a side track killing 1 person to save 5 (Bystander case). In a second scenario, pushing a large bystander off a footbridge stops the trolley, saving 5 at the cost of his 1 life (Footbridge case). Why do standard deontological and contractualist analyses treat them differently despite identical 5-vs-1 consequences?',
      diagnosis:
        'Act utilitarianism treats both identically (+4 net lives saved). However, Kant’s Formula of Humanity and Foot/Thomson’s rights-based deontology diagnose a decisive structural asymmetry: in Footbridge, the victim’s body is used *as a means* to stop the trolley (and his right not to be directly killed/used is infringed), whereas in Bystander an existing threat is redirected away from 5 onto 1, whose death is a foreseen side effect rather than the causal means of rescue. Note that Thomson (1985/2008) later even questioned Bystander itself if the bystander has no authority to redirect lethal threats onto an innocent person.',
    },
  },
  wisdomOutline: [
    'Eudaimonia ≠ Subjective Mood: Aristotle’s flourishing is objective rational activity of the soul over a complete life, not Benthamite pleasure.',
    'Perfect vs. Imperfect Duties: In Kant, lying/false promising yields a contradiction in conception (strict perfect duty); refusing charity yields a contradiction in the will (wide imperfect duty).',
    'Is-Ought ≠ Anti-Realism: Hume’s Guillotine bars deducing "ought" from purely non-normative "is" premises; non-naturalists agree and reject reduction.',
    'Error Theory vs. Non-Cognitivism: Mackie says moral claims are truth-apt assertions that are systematically false; Ayer/Gibbard say they express non-cognitive attitudes.',
    'Supervenience ≠ Realism: Even anti-realist quasi-realists (Blackburn) accept moral supervenience on natural facts—and indeed argue realism struggles to explain why it holds.',
    'Motivational Internalism vs. Externalism: Internalists hold sincere moral judgment inherently motivates (or gives reason); externalists allow fully rational amoralists.',
    'Parfit’s Population Trap: No population axiology simultaneously satisfies Non-Repugnance, Mere Addition, and avoiding Absurd/Anti-Egalitarian consequences.',
  ],
  connectionsAndPatterns: {
    recurringPatterns: [
      {
        name: 'The Trilemma of Moral Semantics, Ontology & Motivation',
        mechanics:
          'Michael Smith’s "Moral Problem" shows three plausible theses stand in tension: (1) Cognitivism (moral judgments are beliefs), (2) Internalism (judgments necessarily motivate absent weakness), and (3) Humean Motivation (beliefs alone cannot motivate without a separate desire). Realists reject (2) or (3); expressivists reject (1).',
      },
      {
        name: 'The Aggregation vs. Separateness of Persons Divide',
        mechanics:
          'From Rawls’s critique of utilitarianism ("does not take seriously the distinction between persons") to Scanlon’s pairwise complaints and Taurek’s "Should the Numbers Count?", normative ethics repeatedly splits over whether harms across distinct lives can be summed into one balance sheet.',
      },
      {
        name: 'The Co-Extension vs. Explanation Inversion',
        mechanics:
          'Euthyphro-style priority questions recur everywhere: is an act wrong because virtuous people avoid it (virtue ethics) or do virtuous people avoid it because it is wrong? Does God command it because it’s good, or is it good because commanded?',
      },
    ],
    crossConnections: [
      {
        targetSuiteId: 'axiology',
        targetSuiteTitle: 'Axiology',
        bridgeConcept: 'Intrinsic Value, Buck-Passing & Incommensurability',
        structuralParallel:
          'Moore’s intrinsic value and organic unities directly shape consequentialist aggregation, while Scanlon’s buck-passing reduces value to reasons and Ruth Chang’s parity challenges utilitarian calculation.',
      },
      {
        targetSuiteId: 'political-philosophy',
        targetSuiteTitle: 'Political Philosophy',
        bridgeConcept: 'Rawlsian Veil of Ignorance & Separateness of Persons',
        structuralParallel:
          'Rawls’s Original Position adapts Kantian constructivism and anti-utilitarian separateness of persons from individual moral theory to the basic structure of justice.',
      },
      {
        targetSuiteId: 'epistemology',
        targetSuiteTitle: 'Epistemology',
        bridgeConcept: 'Moral Intuitionism, Debunking & Disagreement',
        structuralParallel:
          'Moral epistemology mirrors foundationalist vs. coherentist debates (reflective equilibrium) and extends peer disagreement skepticism to conflicting moral intuitions.',
      },
      {
        targetSuiteId: 'ai-ethics',
        targetSuiteTitle: 'AI Ethics & Alignment',
        bridgeConcept: 'Value Alignment, Specification & Normative Uncertainty',
        structuralParallel:
          'Value alignment operationalizes metaethical debates: should AI align with revealed preferences (Humean desire-satisfaction), reflective equilibrium (constructivism), or moral parliament aggregation under normative uncertainty (MacAskill)?',
      },
    ],
  },
  keyDistractors: [
    {
      id: 'dist-ethical-relativism-tolerance',
      trapName: 'The Relativism-Tolerance Non-Sequitur',
      confusedPair: 'Descriptive/Metaethical Relativism vs. Normative Tolerance',
      whySmartLearnersFallForIt:
        'Popular discourse treats cultural relativism as a generous anti-imperialist call for tolerance.',
      exactDistinction:
        'Metaethical relativism says moral truths hold only relative to a culture’s code; it cannot generate a universal cross-cultural duty "everyone ought to tolerate other cultures" without contradicting itself.',
    },
    {
      id: 'dist-error-theory-expressivism',
      trapName: 'The Anti-Realist Collapse',
      confusedPair: 'Error Theory (Mackie) vs. Expressivism/Emotivism (Ayer/Gibbard)',
      whySmartLearnersFallForIt:
        'Both reject objective mind-independent moral facts.',
      exactDistinction:
        'Error theory is COGNITIVIST (moral statements make truth-apt claims about objective facts, which turn out systematically false). Expressivism is NON-COGNITIVIST (moral statements express attitudes/prescriptions and are not literal fact-assertions).',
    },
    {
      id: 'dist-perfect-imperfect-duty',
      trapName: 'The Kantian Contradiction Mix-Up',
      confusedPair: 'Contradiction in Conception vs. Contradiction in the Will',
      whySmartLearnersFallForIt:
        'Both are tests of Kant’s Formula of Universal Law.',
      exactDistinction:
        'Contradiction in conception (e.g., universal false promising destroys the practice of promising itself) generates strict PERFECT duties; contradiction in the will (e.g., universal refusal of charity is conceivable without logical collapse, yet no rational agent can consistently will it) generates wide IMPERFECT duties.',
    },
    {
      id: 'dist-double-effect-closeness',
      trapName: 'The Double Effect Loophole',
      confusedPair: 'Intended Means vs. Foreseen Side Effect',
      whySmartLearnersFallForIt:
        'Any outcome can be rhetorically framed as "I only wanted to save lives, not kill".',
      exactDistinction:
        'Under the Doctrine of Double Effect, an effect is an intended means if the causal mechanism of rescue actually operates *through* that harm (e.g., stopping a trolley by crushing a bystander’s body), regardless of whether the agent regrets it.',
    },
    {
      id: 'dist-subjective-vs-objective-eudaimonia',
      trapName: 'The Hedonic Happiness Equivocation',
      confusedPair: 'Aristotelian Eudaimonia vs. Benthamite Pleasure',
      whySmartLearnersFallForIt:
        'Eudaimonia is traditionally translated into English as "happiness".',
      exactDistinction:
        'Benthamite happiness is a subjective psychological feeling (pleasure minus pain). Aristotelian eudaimonia is an objective lifelong pattern of virtuous rational activity; a fool experiencing euphoria does not possess eudaimonia.',
    },
    {
      id: 'dist-external-internal-reasons',
      trapName: 'The Internalism Equivocation',
      confusedPair: 'Motivational Internalism vs. Reasons Internalism',
      whySmartLearnersFallForIt:
        'Both are called "internalism" and cite Humean or Williams-style psychology.',
      exactDistinction:
        'Judgment/Motivational internalism links judging an act right to being motivated; Reasons internalism (Williams) links having a normative reason to a deliberative path from one’s subjective motivational set (S).',
    },
  ],
  questions: [
    // BASIC (Q1 - Q12)
    {
      id: 'eth-q01',
      number: 1,
      tier: 'Basic',
      topic: 'Aristotelian Virtue Ethics',
      sourceAnchor: 'Aristotle, Nicomachean Ethics I.7 (1098a16–20) & II.6',
      stem: 'In Aristotle’s Nicomachean Ethics, what is eudaimonia?',
      options: [
        'The maximum total balance of pleasant sensations over painful sensations in a lifetime',
        'Strict obedience to universal rules regardless of personal character or emotion',
        'Activity of the soul in accordance with virtue (excellence) over a complete life',
        'Complete withdrawal from all political and social relationships in a monastery',
      ],
      correctIndex: 2,
      correctExplanation:
        'Aristotle concludes his Function (ergon) Argument in NE I.7 by defining the human good (eudaimonia) as activity of the soul exhibiting rational excellence/virtue in a complete life.',
      distractorAnalysis: {
        0: {
          trapName: 'Utilitarian Translation Trap',
          whyTempting: 'Translators render eudaimonia as "happiness", which modern readers equate with feeling good.',
          refutation: 'Aristotle explicitly rejects pleasure (hedone) as the highest good in NE I.5 ("a life suitable to beasts").',
        },
        1: {
          trapName: 'Kantian Anachronism',
          whyTempting: 'Both Aristotle and Kant ground ethics in reason.',
          refutation: 'Aristotle stresses cultivating virtuous emotions and practical perception, not acting solely from duty against inclination.',
        },
        3: {
          trapName: 'Anti-Political Trap',
          whyTempting: 'NE X.7 praises contemplation (theoria).',
          refutation: 'Aristotle defines human beings as political animals (zoon politikon) and treats civic friendship and polis life as integral to flourishing.',
        },
      },
    },
    {
      id: 'eth-q02',
      number: 2,
      tier: 'Basic',
      topic: 'Doctrine of the Mean',
      sourceAnchor: 'Aristotle, Nicomachean Ethics II.6 (1106b36–1107a27)',
      stem: 'Which qualification does Aristotle explicitly attach to his Doctrine of the Mean?',
      options: [
        'Virtue hits a mean relative to us, determined by practical wisdom (phronesis)—yet certain passions and actions like spite, adultery, and murder are inherently base and admit no mean',
        'The mean is an arithmetic midpoint identical for every person (e.g., six pounds of food for both an athlete and a beginner)',
        'Every emotion and action admits of a virtuous middle degree, including murder and adultery when done moderately',
        'Excess is always morally superior to deficiency because it shows greater passion',
      ],
      correctIndex: 0,
      correctExplanation:
        'In NE II.6, Aristotle emphasizes that the mean is relative to us (Milo the wrestler needs more food than a novice) and explicitly notes that acts like murder, theft, and adultery are inherently wrong in their very names and have no virtuous mean.',
      distractorAnalysis: {
        1: {
          trapName: 'Arithmetic Mean Error',
          whyTempting: 'Uses Aristotle’s own illustration in reverse.',
          refutation: 'Aristotle introduces Milo the wrestler specifically to distinguish the mean relative to us from the arithmetic mean of six vs. two pounds.',
        },
        2: {
          trapName: 'Universal-Mean Overgeneralization',
          whyTempting: 'Reads "everything is moderation" literally.',
          refutation: 'Aristotle directly rejects "moderate murder" or "adultery with the right person at the right time" at 1107a9–17.',
        },
        3: {
          trapName: 'Romantic Passion Trap',
          whyTempting: 'Aristotle notes some vices (like cowardice vs. rashness) lie further from the mean than others.',
          refutation: 'He never claims excess is generally superior; for temperance, insensibility is rare and self-indulgence is the common excess.',
        },
      },
    },
    {
      id: 'eth-q03',
      number: 3,
      tier: 'Basic',
      topic: 'Kant: Hypothetical vs. Categorical Imperatives',
      sourceAnchor: 'Immanuel Kant, Groundwork (1785, Ak. 4:414–416)',
      stem: 'What distinguishes a Kantian Categorical Imperative from a Hypothetical Imperative?',
      options: [
        'A categorical imperative applies only to rulers, whereas a hypothetical imperative applies to citizens',
        'A categorical imperative commands an action as objectively necessary in itself without conditioning it on any antecedent subjective desire, whereas a hypothetical imperative is conditional on having a specific end',
        'A categorical imperative maximizes social pleasure, whereas a hypothetical imperative protects rights',
        'A categorical imperative requires empirical surveys of human psychology to validate',
      ],
      correctIndex: 1,
      correctExplanation:
        'Hypothetical imperatives take the form "If you want end E, do means M" (imperatives of skill or prudence). A categorical imperative applies unconditionally to all rational agents simply as rational agents.',
      distractorAnalysis: {
        0: {
          trapName: 'Civic Hierarchy Trap',
          whyTempting: '"Categorical" sounds authoritative.',
          refutation: 'Kant’s moral law binds every rational being universally, irrespective of social station.',
        },
        2: {
          trapName: 'Normative Theory Swap',
          whyTempting: 'Contrasts utility and rights.',
          refutation: 'Maximizing pleasure is a utilitarian criterion, and hypothetical imperatives depend on empirical ends, not rights.',
        },
        3: {
          trapName: 'Empirical Grounding Error',
          whyTempting: 'Hypothetical imperatives of prudence rest on empirical observations about what makes humans happy.',
          refutation: 'Kant insists the Categorical Imperative must be grounded a priori in pure practical reason, never empirical anthropology.',
        },
      },
    },
    {
      id: 'eth-q04',
      number: 4,
      tier: 'Basic',
      topic: 'Kant’s Shopkeeper Example',
      sourceAnchor: 'Immanuel Kant, Groundwork I (Ak. 4:397–398)',
      stem: 'In Kant’s Groundwork, a shopkeeper charges fair prices to inexperienced customers solely because doing so protects his business reputation. How does Kant evaluate the shopkeeper’s honesty?',
      options: [
        'It has full moral worth because the customers received fair change',
        'It is morally impermissible because making a profit violates the Formula of Humanity',
        'It is supererogatory',
        'It conforms to duty (pflichtmäßig) and is praiseworthy prudence, yet lacks genuine moral worth because it is not done *from* duty (aus Pflicht)',
      ],
      correctIndex: 3,
      correctExplanation:
        'Kant distinguishes acting "in accordance with duty" (motivated by self-interest or immediate inclination) from acting "from duty" (motivated by respect for the moral law). Only actions done from duty possess genuine moral worth.',
      distractorAnalysis: {
        0: {
          trapName: 'Consequentialist Evaluation Trap',
          whyTempting: 'The outward outcome is identical to honest duty.',
          refutation: 'For Kant, moral worth depends on the maxim/motive (good will), not merely outward conformity or favorable consequences.',
        },
        1: {
          trapName: 'Anti-Commerce Misreading',
          whyTempting: 'Treating customers as sources of profit sounds like "using as a means".',
          refutation: 'Kant’s Formula of Humanity forbids treating persons *merely* as a means; fair consensual trade treats customers as ends too.',
        },
        2: {
          trapName: 'Supererogation Error',
          whyTempting: 'Honesty in commerce is good.',
          refutation: 'Fair dealing is an ordinary duty, not going above and beyond duty.',
        },
      },
    },
    {
      id: 'eth-q05',
      number: 5,
      tier: 'Basic',
      topic: 'Bentham vs. Mill Utilitarianism',
      sourceAnchor: 'Jeremy Bentham (1789); J. S. Mill, Utilitarianism (1861, Ch. 2)',
      stem: 'How does John Stuart Mill defend utilitarianism against the charge that it is a "doctrine worthy only of swine"?',
      options: [
        'He abandons pleasure altogether in favor of Kantian duty',
        'He adds duration and fecundity to Bentham’s seven-parameter hedonic calculus',
        'He introduces qualitative differences between higher (intellectual/moral) and lower (bodily) pleasures, judged by competent judges acquainted with both',
        'He limits moral considerability strictly to adult human males',
      ],
      correctIndex: 2,
      correctExplanation:
        'In Ch. 2 of Utilitarianism, Mill breaks with Bentham’s purely quantitative hedonism by arguing that higher pleasures (intellect, imagination, moral sentiments) are intrinsically superior in quality, as attested by "competent judges" who have experienced both ("better to be Socrates dissatisfied than a fool satisfied").',
      distractorAnalysis: {
        0: {
          trapName: 'Deontological Conversion Error',
          whyTempting: 'Mill does emphasize justice and secondary rules in Ch. 5.',
          refutation: 'Mill remains explicitly a hedonistic utilitarian throughout Utilitarianism.',
        },
        1: {
          trapName: 'Bentham Attribution Error',
          whyTempting: 'Duration and fecundity are real criteria in the same tradition.',
          refutation: 'The seven-parameter felicific calculus (intensity, duration, certainty, propinquity, fecundity, purity, extent) belongs to Bentham, not Mill’s qualitative innovation.',
        },
        3: {
          trapName: 'Scope Exclusion Error',
          whyTempting: 'Some historical thinkers restricted citizenship.',
          refutation: 'Mill championed women’s suffrage (The Subjection of Women) and extended utilitarian concern to all sentient beings capable of pleasure and pain.',
        },
      },
    },
    {
      id: 'eth-q06',
      number: 6,
      tier: 'Basic',
      topic: 'Plato’s Ring of Gyges',
      sourceAnchor: 'Plato, Republic II (359c–360d)',
      stem: 'Why does Glaucon recount the myth of the Ring of Gyges (which grants invisibility) in Plato’s Republic?',
      options: [
        'To argue that magical artifacts violate Aristotelian physics',
        'To prove that justice is valuable only for its reputational rewards and external consequences—challenging Socrates to show that justice is intrinsically good for the soul even without rewards',
        'To defend utilitarianism as the true theory of justice',
        'To show that rulers should use secrecy to manipulate citizens ("noble lie")',
      ],
      correctIndex: 1,
      correctExplanation:
        'Glaucon poses the deepest challenge of the Republic: if a just person and an unjust person both had rings of invisibility, would both act unjustly? Socrates must prove justice belongs to the highest class of goods—valued both for itself (psychic harmony) and for its consequences.',
      distractorAnalysis: {
        0: {
          trapName: 'Literal Physics Trap',
          whyTempting: 'Invisibility is physically impossible.',
          refutation: 'The Ring of Gyges is a thought experiment removing reputational enforcement, not a claim in physics.',
        },
        2: {
          trapName: 'Anachronism',
          whyTempting: 'Glaucon mentions consequences.',
          refutation: 'Glaucon invokes egoistic contractarianism (justice as a compromise between doing wrong and suffering wrong), not impartial utilitarianism.',
        },
        3: {
          trapName: 'Noble Lie Confusion',
          whyTempting: 'The "noble lie" is another famous device in the Republic (Book III).',
          refutation: 'The Ring of Gyges tests individual motivation for justice in Book II, distinct from the political myth of metals in Book III.',
        },
      },
    },
    {
      id: 'eth-q07',
      number: 7,
      tier: 'Basic',
      topic: 'Hume’s Is-Ought Gap',
      sourceAnchor: 'David Hume, A Treatise of Human Nature III.I.1 (1739–40)',
      stem: 'What logical point does David Hume’s famous "is-ought" passage (Hume’s Guillotine) establish?',
      options: [
        'One cannot deductively infer a normative "ought" conclusion solely from purely descriptive "is" premises without explaining the transition via a normative premise',
        'Empirical science can never discover causal laws in physics',
        'All moral statements are strictly false because morality is an illusion',
        'Reason can discover moral truths independently of all human passions',
      ],
      correctIndex: 0,
      correctExplanation:
        'Hume observes that authors routinely move seamlessly from factual propositions ("is") about God or human nature to prescriptive conclusions ("ought" / "ought not") without justifying how an entirely new normative relation can be deduced from descriptive facts.',
      distractorAnalysis: {
        1: {
          trapName: 'Problem of Induction Mix-Up',
          whyTempting: 'Hume is equally famous for his critique of induction.',
          refutation: 'Induction concerns past-to-future factual inference, whereas the is-ought gap concerns fact-to-value inference.',
        },
        2: {
          trapName: 'Error Theory Conflation',
          whyTempting: 'Hume denies mind-independent moral relations of ideas.',
          refutation: 'Hume grounds morality in natural human sympathy and sentiment, rather than declaring moral judgments systematically false (Mackie).',
        },
        3: {
          trapName: 'Rationalist Reversal',
          whyTempting: 'Hume targets moral rationalists like Samuel Clarke and William Wollaston.',
          refutation: 'Hume famously asserts "Reason is, and ought only to be the slave of the passions."',
        },
      },
    },
    {
      id: 'eth-q08',
      number: 8,
      tier: 'Basic',
      topic: 'Bhagavad Gita: Nishkama Karma',
      sourceAnchor: 'Bhagavad Gita 2.47',
      stem: 'Which moral stance best characterizes the doctrine of nishkama karma in the Bhagavad Gita?',
      options: [
        'Complete physical inaction so as not to accumulate karmic consequences',
        'Acting purely to maximize personal pleasure and reputational status',
        'Following consequentialist calculation of global net utility',
        'Performing one’s moral duty (dharma) diligently while relinquishing attachment to personal rewards or outcomes',
      ],
      correctIndex: 3,
      correctExplanation:
        'Gita 2.47 states: "You have a right to action alone, never to its fruits; let not the fruit of action be your motive, nor let your attachment be to inaction." Thus it opposes both selfishly motivated action and passive renunciation of duty.',
      distractorAnalysis: {
        0: {
          trapName: 'Quietist Renunciation Error',
          whyTempting: 'Arjuna initially proposes dropping his weapons and renouncing battle.',
          refutation: 'Krishna explicitly rebukes Arjuna’s refusal to act, teaching renunciation *in* action rather than renunciation *of* action.',
        },
        1: {
          trapName: 'Sakama Karma Inversion',
          whyTempting: 'Ordinary Vedic ritualism sought fruits (heaven, wealth).',
          refutation: 'That is sakama karma (desire-driven action), the exact opposite of nishkama karma.',
        },
        2: {
          trapName: 'Utilitarian Assimilation',
          whyTempting: 'Duty toward cosmic order (lokasamgraha) considers world-welfare.',
          refutation: 'The Gita’s core discipline centers on duty and detachment from fruit, closer to deontological purity of motive than hedonic aggregation.',
        },
      },
    },
    {
      id: 'eth-q09',
      number: 9,
      tier: 'Basic',
      topic: 'Moral Relativism vs. Universalism',
      sourceAnchor: 'James Rachels, The Elements of Moral Philosophy (Ch. 2)',
      stem: 'Why do philosophers distinguish "Descriptive Cultural Relativism" from "Metaethical/Normative Cultural Relativism"?',
      options: [
        'Descriptive relativism asserts all cultures have the exact same moral values',
        'Descriptive relativism notes the empirical fact that cultures disagree about moral codes, whereas normative/metaethical relativism makes the further philosophical claim that rightness is *constituted* by cultural approval (implying reformers are always wrong)',
        'Normative relativism requires believing in Platonic Forms of Justice',
        'Descriptive relativism proves that moral disagreement is impossible',
      ],
      correctIndex: 1,
      correctExplanation:
        'Observing sociological diversity (descriptive relativism) does not logically entail that morality is nothing more than cultural consensus (metaethical relativism), which notoriously makes moral reformers (like abolitionists) automatically mistaken against their society.',
      distractorAnalysis: {
        0: {
          trapName: 'Empirical Inversion',
          whyTempting: 'Reverses the basic meaning.',
          refutation: 'Descriptive relativism emphasizes cultural moral diversity, not uniformity.',
        },
        2: {
          trapName: 'Absolutist Confusion',
          whyTempting: 'Forms ground objective standards.',
          refutation: 'Platonic Forms represent moral absolutism/realism, the antithesis of cultural relativism.',
        },
        3: {
          trapName: 'Logical Overreach',
          whyTempting: 'Metaethical relativism does struggle to explain inter-cultural disagreement.',
          refutation: 'Descriptive relativism is literally founded on the existence of moral disagreement.',
        },
      },
    },
    {
      id: 'eth-q10',
      number: 10,
      tier: 'Basic',
      topic: 'Euthyphro Dilemma',
      sourceAnchor: 'Plato, Euthyphro 10a–11b',
      stem: 'In Plato’s Euthyphro, what happens if a Divine Command Theorist accepts the horn that "an action is pious/right simply because God loves/commands it"?',
      options: [
        'Morality becomes completely independent of God’s will',
        'It guarantees that every human religion agrees on moral laws',
        'God’s commands become arbitrary—if God commanded torture for fun, it would be morally obligatory—and praising God as "good" reduces to the tautology that God obeys His own commands',
        'It proves that moral facts are empirically observable natural facts',
      ],
      correctIndex: 2,
      correctExplanation:
        'If goodness has no standard prior to God’s bare will, then God had no moral reason to command compassion rather than cruelty, rendering moral rules arbitrary and vacating substantial praise of God’s goodness.',
      distractorAnalysis: {
        0: {
          trapName: 'Second-Horn Confusion',
          whyTempting: 'That is the consequence of the *other* horn.',
          refutation: 'Independence of morality from God’s will follows from the horn "God commands X *because* X is already good."',
        },
        1: {
          trapName: 'Religious Uniformity Non-Sequitur',
          whyTempting: 'Monotheism sounds unifying.',
          refutation: 'Divine command theory faces acute epistemic disagreements over differing alleged revelations.',
        },
        3: {
          trapName: 'Naturalism Drift',
          whyTempting: 'Naturalism is another metaethical theory.',
          refutation: 'Divine command theory is a theological voluntarism, not scientific naturalism.',
        },
      },
    },
    {
      id: 'eth-q11',
      number: 11,
      tier: 'Basic',
      topic: 'Supererogation',
      sourceAnchor: 'J. O. Urmson, "Saints and Heroes" (1958)',
      stem: 'What defines a "supererogatory" action in normative ethics?',
      options: [
        'An action that is morally permissible, praiseworthy, and goes above and beyond the call of duty—such that omitting it is not blameworthy',
        'An action that is morally obligatory for every rational agent',
        'An action that is mildly wrong but legally permitted',
        'An action done purely from selfish appetite',
      ],
      correctIndex: 0,
      correctExplanation:
        'Introduced prominently into analytic ethics by J. O. Urmson, supererogation captures heroic or saintly deeds (e.g., jumping on a live grenade to save comrades) that are morally admirable yet beyond strict obligation.',
      distractorAnalysis: {
        1: {
          trapName: 'Duty Collapse',
          whyTempting: 'Maximizing act utilitarianism famously struggles to preserve supererogation because the best act is always obligatory.',
          refutation: 'By definition, supererogatory acts are NOT obligatory.',
        },
        2: {
          trapName: 'Suberogation Confusion',
          whyTempting: 'Suberogatory acts exist in recent deontic literature (e.g., Driver’s work).',
          refutation: 'Permissible yet blameworthy/suboptimal acts are called *suberogatory*, the opposite of supererogatory.',
        },
        3: {
          trapName: 'Egoism Confusion',
          whyTempting: 'Egoistic acts aren’t duties to others.',
          refutation: 'Supererogation is altruistic/morally good beyond duty, not selfish.',
        },
      },
    },
    {
      id: 'eth-q12',
      number: 12,
      tier: 'Basic',
      topic: 'Moral Luck (Introduction)',
      sourceAnchor: 'Bernard Williams, "Moral Luck" (1976); Thomas Nagel, "Moral Luck" (1976)',
      stem: 'Two equally reckless drunk drivers swerve onto the sidewalk; Driver A hits an empty lamppost while Driver B happens to kill a pedestrian who stepped out. Why does this scenario exemplify "resultant moral luck"?',
      options: [
        'Because both drivers receive identical moral blame regardless of outcome',
        'Because utilitarianism refuses to consider outcomes in moral assessment',
        'Because neither driver acted intentionally when choosing to drive drunk',
        'Because factors wholly beyond Driver B’s control (whether a pedestrian happened to be there) dramatically alter how severely we morally blame and judge B compared to A',
      ],
      correctIndex: 3,
      correctExplanation:
        'Nagel and Williams highlight the paradox of moral luck: the Kantian Control Principle says we are only morally assessable for what lies within our control, yet in ordinary moral life outcome ("resultant luck") heavily differentiates the drunk who kills from the equally reckless drunk who doesn’t.',
      distractorAnalysis: {
        0: {
          trapName: 'Control Principle Mistaken for Ordinary Practice',
          whyTempting: 'Saying they deserve identical blame is a common philosophical response *against* moral luck.',
          refutation: 'The phenomenon of moral luck exists precisely because ordinary moral judgment does treat them differently despite identical control.',
        },
        1: {
          trapName: 'Utilitarian Inversion',
          whyTempting: 'Moral luck challenges Kantian purity of will.',
          refutation: 'Utilitarianism explicitly evaluates actual or expected outcomes; it is Kantianism that faces the sharpest tension with moral luck.',
        },
        2: {
          trapName: 'Negligence Denial',
          whyTempting: 'Neither intended to hit anyone.',
          refutation: 'Both freely and culpably chose to drive intoxicated; the luck concerns the outcome (pedestrian present vs. absent).',
        },
      },
    },

    // INTERMEDIATE (Q13 - Q25)
    {
      id: 'eth-q13',
      number: 13,
      tier: 'Intermediate',
      topic: 'Ross’s Prima Facie Duties',
      sourceAnchor: 'W. D. Ross, The Right and the Good (1930, Ch. 2)',
      stem: 'In W. D. Ross’s intuitionist pluralism, what does it mean to call promise-keeping a "prima facie duty" rather than an "actual duty"?',
      options: [
        'It is merely an illusion that appears moral at first glance but has no real force',
        'It is derived deductively from Bentham’s Principle of Utility',
        'It applies only when no one else knows about the promise',
        'It is a genuine, non-eliminable moral feature/reason that creates a presumption of obligation, though it can be overridden in conflict by a weightier prima facie duty (such as preventing grave harm) to determine one’s actual duty all-things-considered',
      ],
      correctIndex: 3,
      correctExplanation:
        'Ross warns against reading "prima facie" as "mere appearance". A prima facie duty (like fidelity, reparation, gratitude, non-maleficence) is an objective moral tendency (pro tanto duty) that always counts, though conflicting duties determine one’s single "duty proper" (actual duty).',
      distractorAnalysis: {
        0: {
          trapName: 'Literal Latin Misreading',
          whyTempting: 'Prima facie literally translates as "at first face/glance".',
          refutation: 'Ross explicitly regrets the phrase for this reason, clarifying that prima facie duties are real moral properties, not mere appearances.',
        },
        1: {
          trapName: 'Utilitarian Reduction',
          whyTempting: 'Rule utilitarians also defend promise-keeping.',
          refutation: 'Ross is a pluralistic deontologist who rejects reducing fidelity and justice to utility maximization.',
        },
        2: {
          trapName: 'Secrecy Qualification',
          whyTempting: 'Secret promises figure in utilitarian counterexamples.',
          refutation: 'Ross holds fidelity is a real prima facie duty whether public or secret.',
        },
      },
    },
    {
      id: 'eth-q14',
      number: 14,
      tier: 'Intermediate',
      topic: 'Doctrine of Double Effect',
      sourceAnchor: 'Thomas Aquinas, Summa Theologiae II-II, q. 64, a. 7; Philippa Foot (1967)',
      stem: 'Which condition is essential for an action causing a foreseen lethal harm to be justified under the classical Doctrine of Double Effect (DDE)?',
      options: [
        'The lethal harm must be the causal means through which the good outcome is achieved',
        'The act itself must be morally neutral or good, the agent must intend only the good effect (the bad effect being merely foreseen, not intended as end or means), and there must be a proportionately grave reason',
        'The agent must secretly feel sad while intending the person’s death as a useful tool',
        'The number of lives saved must exceed the number lost by at least ten',
      ],
      correctIndex: 1,
      correctExplanation:
        'DDE distinguishes intended means/ends from foreseen side effects: in tactical bombing (destroying a munitions factory with foreseen civilian casualties) vs. terror bombing (killing civilians as the means to break morale), only the former can satisfy DDE.',
      distractorAnalysis: {
        0: {
          trapName: 'Condition Inverted',
          whyTempting: 'Mentions causal means, which is the exact pivot of DDE.',
          refutation: 'If the bad effect is the causal means to the good effect, it is intended (not merely foreseen) and DDE forbids it.',
        },
        2: {
          trapName: 'Emotional Regret Fallacy',
          whyTempting: 'Confuses psychological regret with lack of intention.',
          refutation: 'Intending a death reluctantly as a means still violates DDE; emotion does not alter intentional structure.',
        },
        3: {
          trapName: 'Arbitrary Threshold Invention',
          whyTempting: 'Proportionality is one condition of DDE.',
          refutation: 'DDE requires proportionality, never an arbitrary 10:1 numerical ratio.',
        },
      },
    },
    {
      id: 'eth-q15',
      number: 15,
      tier: 'Intermediate',
      topic: 'Trolley Problem Mechanics',
      sourceAnchor: 'Philippa Foot (1967); Judith Jarvis Thomson, "The Trolley Problem" (1985)',
      stem: 'Why did Judith Jarvis Thomson (1985) argue that Philippa Foot’s original distinction between "negative duties" (not to kill) and "positive duties" (to aid) cannot by itself explain the difference between Bystander at the Switch and Transplant Surgeon?',
      options: [
        'Because in Bystander at the Switch, pulling the switch actively kills the 1 person on the side track to save 5—meaning both the Switch-puller and the Surgeon actively kill 1 to save 5, yet pulling the switch is widely judged permissible while harvesting organs is forbidden',
        'Because surgeons have no duty to aid patients in hospitals',
        'Because Foot believed pushing someone off a footbridge is always morally required',
        'Because Thomson defended strict act utilitarianism in her 1985 paper',
      ],
      correctIndex: 0,
      correctExplanation:
        'Foot originally framed the driver (steering 5→1) as choosing between killing 5 and killing 1. Thomson replaced the driver with a *bystander* who flips a switch: now the bystander chooses between *letting 5 die* and *killing 1*, matching the Surgeon’s structure, so Thomson invokes rights-infringement vs. threat-redirection instead.',
      distractorAnalysis: {
        1: {
          trapName: 'Medical Duty Error',
          whyTempting: 'Special professional duties exist in medicine.',
          refutation: 'Even a non-surgeon killing 1 healthy person to distribute organs to 5 dying strangers is impermissible.',
        },
        2: {
          trapName: 'Opposite Thesis Attribution',
          whyTempting: 'Footbridge tests bodily battery.',
          refutation: 'Neither Foot nor Thomson claimed pushing off the footbridge is required; both deemed it impermissible.',
        },
        3: {
          trapName: 'Normative Camp Error',
          whyTempting: 'Thomson allows sacrificing 1 for 5 in Switch.',
          refutation: 'Thomson is a non-consequentialist rights theorist, explicitly opposing act utilitarianism.',
        },
      },
    },
    {
      id: 'eth-q16',
      number: 16,
      tier: 'Intermediate',
      topic: 'Kantian Universalizability Tests',
      sourceAnchor: 'Immanuel Kant, Groundwork II (Ak. 4:421–424)',
      stem: 'Why does Kant classify making a false promise to repay a loan as generating a "contradiction in conception" (perfect duty), whereas refusing to help anyone in need generates a "contradiction in the will" (imperfect duty)?',
      options: [
        'Because charity is merely an emotional whim rather than a moral duty',
        'Because false promising harms more people statistically than refusing charity',
        'Because universal false promising logically destroys the very institution of promising needed for the maxim to work, whereas a world of universal non-beneficence is logically conceivable yet no rational agent can consistently will it since they themselves will need others’ help',
        'Because Kant prohibits borrowing money under all circumstances',
      ],
      correctIndex: 2,
      correctExplanation:
        'If everyone made false promises whenever convenient, nobody would trust promises, making the false-promising maxim self-defeating in thought (contradiction in conception). A selfish world without mutual aid is logically coherent, yet willing it as a universal law contradicts the agent’s own necessary need for assistance in achieving ends (contradiction in the will).',
      distractorAnalysis: {
        0: {
          trapName: 'Duty Denial',
          whyTempting: '"Imperfect" sounds optional.',
          refutation: 'Imperfect duties (like beneficence) are genuine, binding moral obligations—they just allow latitude in how and when to fulfill them.',
        },
        1: {
          trapName: 'Consequentialist Reduction',
          whyTempting: 'Statistical harm correlates with seriousness.',
          refutation: 'Kant’s distinction turns on logical vs. volitional contradiction in the universalized maxim, not empirical harm statistics.',
        },
        3: {
          trapName: 'Over-Prohibition Trap',
          whyTempting: 'The example concerns a loan.',
          refutation: 'Kant condemns *insincere* borrowing (false promising), not honest lending and borrowing.',
        },
      },
    },
    {
      id: 'eth-q17',
      number: 17,
      tier: 'Intermediate',
      topic: 'Mill’s Proof of Utility',
      sourceAnchor: 'J. S. Mill, Utilitarianism (1861, Ch. 4)',
      stem: 'What famous logical fallacy is G. E. Moore (and earlier critics) referring to when critiquing Mill’s inference in Utilitarianism Ch. 4 from "each person desires his own happiness" and "happiness is actually desired" to "happiness is desirable" and "the general happiness is a good to the aggregate of all persons"?',
      options: [
        'Affirming the consequent and Begging the question on time travel',
        'Denying the antecedent in modal logic S5',
        'Confusing necessary a posteriori identity with contingent a priori stipulation',
        'Equivocating between "visible/audible" (capable of being seen/heard) and "desirable" (worthy of being desired), plus the fallacy of composition (from each desiring their own to all desiring the general happiness)',
      ],
      correctIndex: 3,
      correctExplanation:
        'Mill infers from "is desired" to "desirable" on analogy with "is seen" → "visible"—yet "desirable" means *ought* to be desired (normative), not merely *able* to be desired (descriptive). Critics also charge a fallacy of composition from individual good to aggregate good.',
      distractorAnalysis: {
        0: {
          trapName: 'Wrong Fallacies',
          whyTempting: 'Standard textbook fallacy names.',
          refutation: 'The classic dual critique of Mill Ch. 4 specifically targets the "-able" equivocation (descriptive vs. normative) and the composition leap.',
        },
        1: {
          trapName: 'Modal Logic Intrusion',
          whyTempting: 'Sounds formal.',
          refutation: 'Irrelevant to Mill’s Ch. 4 argument.',
        },
        2: {
          trapName: 'Kripkean Metaphysics Import',
          whyTempting: 'Kripkean distinctions appear in contemporary metaethics.',
          refutation: 'Anachronistic to Mill’s 1861 Ch. 4 proof.',
        },
      },
    },
    {
      id: 'eth-q18',
      number: 18,
      tier: 'Intermediate',
      topic: 'Moore’s Open Question Argument',
      sourceAnchor: 'G. E. Moore, Principia Ethica (1903, §13)',
      stem: 'How do contemporary synthetic moral naturalists (such as Cornell realists) respond to G. E. Moore’s Open Question Argument?',
      options: [
        'They accept that "good" is not analytically synonymous with any natural predicate, yet argue moral properties can still be *synthetically* identical to natural properties—just as "water = H2O" was an open question conceptually before chemistry proved they are the same property',
        'They grant that "good" is non-natural and unknowable by empirical science',
        'They embrace non-cognitivism and abandon moral truth',
        'They replace "good" with "commanded by the state"',
      ],
      correctIndex: 0,
      correctExplanation:
        'Drawing on Kripke and Putnam’s post-analytic semantics, synthetic naturalists note that Moore’s Open Question test only rules out *analytic* definitional identity ("bachelor = unmarried man"), leaving open *synthetic* a posteriori property identity ("good = maximizing flourishing").',
      distractorAnalysis: {
        1: {
          trapName: 'Surrender to Non-Naturalism',
          whyTempting: 'That is Moore’s own conclusion.',
          refutation: 'Cornell naturalists explicitly reject non-naturalism.',
        },
        2: {
          trapName: 'Expressivist Exit',
          whyTempting: 'Ayer and Hare used Moore’s argument to support non-cognitivism.',
          refutation: 'Cornell realists are cognitivist moral realists, not non-cognitivists.',
        },
        3: {
          trapName: 'Legal Positivism Confusion',
          whyTempting: 'Hobbesian sovereignty sounds naturalist.',
          refutation: 'Cornell naturalists ground morality in homeostasis/flourishing, not bare state decrees.',
        },
      },
    },
    {
      id: 'eth-q19',
      number: 19,
      tier: 'Intermediate',
      topic: 'Emotivism vs. Prescriptivism',
      sourceAnchor: 'A. J. Ayer (1936); C. L. Stevenson (1944); R. M. Hare, The Language of Morals (1952)',
      stem: 'How does R. M. Hare’s Universal Prescriptivism improve upon A. J. Ayer’s simple emotivism ("Stealing is wrong" = "Stealing!! [disgust]")?',
      options: [
        'Hare argues moral claims assert non-natural Platonic facts',
        'Hare treats moral judgments as universalizable prescriptions (like imperatives one commits to applying to all relevantly similar cases, including cases where one is the victim), restoring rational consistency constraints to non-cognitivism',
        'Hare denies that moral judgments have any action-guiding force',
        'Hare reduces moral truth to statistical majority opinion',
      ],
      correctIndex: 1,
      correctExplanation:
        'While keeping non-cognitivism (moral statements are not descriptive truth-claims), Hare models them on universalizable imperatives rather than raw emotional ejaculations—allowing logical contradiction if a speaker refuses to apply the same prescription when roles reverse.',
      distractorAnalysis: {
        0: {
          trapName: 'Realist Misattribution',
          whyTempting: 'Universalizability sounds Kantian.',
          refutation: 'Hare remains a non-cognitivist anti-realist throughout his career.',
        },
        2: {
          trapName: 'Internalism Reversal',
          whyTempting: 'Descriptive beliefs lack direct motivational pull.',
          refutation: 'Prescriptivism makes action-guiding force the core feature of moral language.',
        },
        3: {
          trapName: 'Sociological Reduction',
          whyTempting: 'Majoritarianism is another anti-realist caricature.',
          refutation: 'Universal prescriptivism turns on an individual’s willingness to universalize their own prescriptions, not majority polls.',
        },
      },
    },
    {
      id: 'eth-q20',
      number: 20,
      tier: 'Intermediate',
      topic: 'Mackie’s Arguments: Relativity & Queerness',
      sourceAnchor: 'J. L. Mackie, Ethics: Inventing Right and Wrong (1977, Ch. 1, §§8–9)',
      stem: 'Which two main arguments does J. L. Mackie deploy to support his metaethical Error Theory?',
      options: [
        'The Ontological Argument and the Cosmological Argument',
        'The Open Question Argument and the Consequence Argument',
        'The Argument from Relativity (widespread moral disagreement is better explained by differing ways of life than imperfect perception of objective values) and the Argument from Queerness (objective prescriptive facts would be metaphysically and epistemologically bizarre)',
        'The Indispensability Argument and the Private Language Argument',
      ],
      correctIndex: 2,
      correctExplanation:
        'In Ch. 1 of Ethics: Inventing Right and Wrong, Mackie rests his skepticism about objective values on two pillars: the Argument from Relativity (inference to best explanation of cross-cultural moral variation) and the Argument from Queerness (metaphysical oddness of intrinsic "to-be-pursuedness" plus mystery of moral intuition).',
      distractorAnalysis: {
        0: {
          trapName: 'Philosophy of Religion Distractor',
          whyTempting: 'Classic philosophical argument names.',
          refutation: 'Those are arguments for the existence of God, not moral error theory.',
        },
        1: {
          trapName: 'Mixed Attribution',
          whyTempting: 'Both are major ethics/metaphysics arguments.',
          refutation: 'The Open Question Argument is Moore’s; the Consequence Argument is van Inwagen’s.',
        },
        3: {
          trapName: 'Epistemology/Math Mix-Up',
          whyTempting: 'Realists sometimes cite Enoch’s normative indispensability argument *against* Mackie.',
          refutation: 'These belong to Quine/Putnam (math) and Wittgenstein (language), not Mackie’s 1977 case.',
        },
      },
    },
    {
      id: 'eth-q21',
      number: 21,
      tier: 'Intermediate',
      topic: 'Sidgwick’s Dualism of Practical Reason',
      sourceAnchor: 'Henry Sidgwick, The Methods of Ethics (7th ed., 1907, Concluding Chapter)',
      stem: 'What crisis concludes Henry Sidgwick’s monumental The Methods of Ethics?',
      options: [
        'He concludes that Rational Egoism (maximizing one’s own good) and Utilitarianism (maximizing impartial universal good) are both supported by seemingly undeniable axioms of practical reason, yielding a "Dualism of Practical Reason" whenever self-interest and universal duty collide',
        'He discovers that Kantianism and Aristotelianism are logically identical',
        'He proves that no human action can ever have moral value without divine punishment',
        'He endorses complete moral nihilism',
      ],
      correctIndex: 0,
      correctExplanation:
        'While Sidgwick argues that commonsense morality unconsciously collapses into utilitarianism, he finds no non-question-begging rational refutation of Rational Egoism—leaving Practical Reason divided against itself unless harmonized by a cosmic moral order.',
      distractorAnalysis: {
        1: {
          trapName: 'False Synthesis',
          whyTempting: 'Parfit later argued for convergence in On What Matters.',
          refutation: 'Sidgwick famously ended in pessimism over an unresolved dualism, not a synthesis of Kant and Aristotle.',
        },
        2: {
          trapName: 'Theological Voluntarism Error',
          whyTempting: 'Sidgwick discusses whether divine sanctions would reconcile egoism and utility.',
          refutation: 'He treats theism as an unverified postulate outside strict ethical proof, not the ground of moral value.',
        },
        3: {
          trapName: 'Nihilist Exaggeration',
          whyTempting: 'Sidgwick called his ending discouraging.',
          refutation: 'He remained an intuitionist/utilitarian realist about axioms of prudence and benevolence, not a nihilist.',
        },
      },
    },
    {
      id: 'eth-q22',
      number: 22,
      tier: 'Intermediate',
      topic: 'Bernard Williams on Integrity',
      sourceAnchor: 'Bernard Williams, "A Critique of Utilitarianism" in Utilitarianism: For and Against (1973)',
      stem: 'In Bernard Williams’s famous "Jim and the Indians" scenario (where Jim is told that unless he personally shoots 1 villager, Pedro will shoot all 20), what is Williams’s core objection to act utilitarianism?',
      options: [
        'That Jim should definitely let Pedro shoot all 20 because numbers never matter',
        'That Jim has no epistemic way to verify Pedro’s gun is loaded',
        'That shooting 1 person is mathematically worse than shooting 20',
        'That utilitarianism demands Jim treat his own deepest agency and moral integrity as a mere fungible input into an impersonal causal machine—making him equally responsible for what others do if he fails to stop them ("negative responsibility")',
      ],
      correctIndex: 3,
      correctExplanation:
        'Williams concedes Jim might even judge he ought to shoot the one—what he objects to is how effortlessly utilitarianism treats the choice as obvious, erasing Jim’s own moral integrity and projects under an unlimited doctrine of "negative responsibility".',
      distractorAnalysis: {
        0: {
          trapName: 'Rigid Absolutist Misreading',
          whyTempting: 'Critics of utilitarianism often say "never kill".',
          refutation: 'Williams explicitly acknowledges Jim probably ought to kill the one; his target is utilitarianism’s *account* of why and its erasure of integrity.',
        },
        1: {
          trapName: 'Epistemic Quibble',
          whyTempting: 'Real-world cases involve uncertainty.',
          refutation: 'Philosophy thought experiments stipulate epistemic certainty to isolate the normative structure.',
        },
        2: {
          trapName: 'Arithmetic Absurdity',
          whyTempting: 'Purely flips numbers.',
          refutation: '1 is obviously fewer than 20; the issue is agency vs. impersonal outcomes.',
        },
      },
    },
    {
      id: 'eth-q23',
      number: 23,
      tier: 'Intermediate',
      topic: 'Rule Consequentialism & Collapse Objection',
      sourceAnchor: 'J. J. C. Smart, "Extreme and Restricted Utilitarianism" (1956); Brad Hooker, Ideal Code, Real World (2000)',
      stem: 'What is J. J. C. Smart’s "collapse objection" against Rule Utilitarianism?',
      options: [
        'No society can memorize more than ten moral rules',
        'Rule utilitarianism collapses into Kantianism because both endorse universal laws',
        'Every rule can be rewritten with built-in exceptions ("Do not lie, *except when lying produces better consequences*"), making an ideal Rule Utilitarianism extensionally identical to Act Utilitarianism—or else irrationally worshipping rules when breaking them produces a better outcome',
        'Rules cannot exist without written legal statutes',
      ],
      correctIndex: 2,
      correctExplanation:
        'Smart argues Rule Utilitarianism faces a dilemma: either permit optimal exception clauses (collapsing into Act Utilitarianism) or forbid breaking a rule even when everyone knows doing so prevents catastrophe ("rule worship"). Hooker replies by evaluating codes via *internalization costs* for bounded humans.',
      distractorAnalysis: {
        0: {
          trapName: 'Cognitive Limit Caricature',
          whyTempting: 'Hooker does invoke human cognitive/internalization limits in his reply.',
          refutation: 'The collapse objection itself is logical (adding exception clauses), not a ten-rule memory cap.',
        },
        1: {
          trapName: 'Wrong Target of Collapse',
          whyTempting: 'Rule-based theories share surface structure.',
          refutation: 'The collapse objection claims Rule Utilitarianism collapses into *Act Utilitarianism*, not Kantianism.',
        },
        3: {
          trapName: 'Legalism Error',
          whyTempting: 'Laws are codified rules.',
          refutation: 'Moral rules in Rule Consequentialism are informal internalized social norms, not necessarily legal statutes.',
        },
      },
    },
    {
      id: 'eth-q24',
      number: 24,
      tier: 'Intermediate',
      topic: 'Moral Partiality vs. Impartiality',
      sourceAnchor: 'Bernard Williams, "Persons, Character and Morality" (1976); Peter Singer, "Famine, Affluence, and Morality" (1972)',
      stem: 'What point does Bernard Williams intend by his famous phrase that rescuing one’s own drowning spouse rather than a stranger because "it’s my wife" involves "one thought too many"?',
      options: [
        'A husband should flip a coin between his wife and a stranger to be fair',
        'Requiring a rescuing spouse to pause and reflect on whether an impartial moral principle *permits* partiality toward spouses alienates him from direct loving motivation and mislocates the normative source of personal loyalty',
        'Men should never rescue strangers if their spouses are watching',
        'Utilitarianism forbids saving one’s spouse in all emergency situations',
      ],
      correctIndex: 1,
      correctExplanation:
        'Williams argues against impartialist theories (utilitarian or Kantian) that try to justify saving one’s spouse by adding a mediating universal premise ("in such cases, it is permissible to save one’s spouse"). That extra justification is "one thought too many" compared to simply seeing "it’s my wife".',
      distractorAnalysis: {
        0: {
          trapName: 'Ultra-Impartialist Caricature',
          whyTempting: 'Godwin’s famous fire case argued for saving Archbishop Fénelon over one’s own mother.',
          refutation: 'Williams uses the phrase to *defend* unmediated partiality against impartialist justification.',
        },
        2: {
          trapName: 'Misreading of Scenario',
          whyTempting: 'Involves choosing between spouse and stranger.',
          refutation: 'The point concerns *why* saving the spouse needs no impartial permission slip, not banning stranger rescues.',
        },
        3: {
          trapName: 'Strawman of Utilitarianism',
          whyTempting: 'Impartialism sounds hostile to family.',
          refutation: 'Sophisticated indirect utilitarianism explicitly endorses partial family bonds on overall utility grounds—which is precisely the indirect justification Williams calls "one thought too many"!',
        },
      },
    },
    {
      id: 'eth-q25',
      number: 25,
      tier: 'Intermediate',
      topic: 'Care Ethics',
      sourceAnchor: 'Carol Gilligan, In a Different Voice (1982); Nel Noddings, Caring (1984); Virginia Held (2006)',
      stem: 'How does Ethics of Care challenge both classical Kantian deontology and utilitarianism?',
      options: [
        'It limits moral obligations exclusively to formal legal contracts between equal strangers',
        'It rejects all emotional empathy as a distortion of pure rational calculation',
        'It defines morality strictly as egoistic self-preservation',
        'It treats moral agency as embedded in concrete, asymmetric relationships of dependency and vulnerability (like parent-child care), prioritizing attentiveness, responsiveness, and trust over abstract impartial rules or utility sums',
      ],
      correctIndex: 3,
      correctExplanation:
        'Care ethics (initiated via Gilligan’s critique of Kohlberg’s justice-centered stages and developed philosophically by Noddings, Held, and Kittay) places relational care, dependency, and contextual responsiveness at the heart of ethics rather than autonomous isolated contractors.',
      distractorAnalysis: {
        0: {
          trapName: 'Contractarian Opposite',
          whyTempting: 'Social contract theories model equal independent contractors.',
          refutation: 'Care ethics explicitly critiques social contract models for ignoring unavoidable human dependency.',
        },
        1: {
          trapName: 'Rationalist Reversal',
          whyTempting: 'Kantianism is suspicious of unprincipled inclination.',
          refutation: 'Care ethics embraces moral emotion and empathy as epistemically and motivationally essential.',
        },
        2: {
          trapName: 'Egoist Inversion',
          whyTempting: 'Self-care is discussed in care ethics.',
          refutation: 'Care ethics is deeply relational and other-oriented, not psychological or ethical egoism.',
        },
      },
    },

    // ADVANCED (Q26 - Q38)
    {
      id: 'eth-q26',
      number: 26,
      tier: 'Advanced',
      topic: 'Frege-Geach Problem',
      sourceAnchor: 'Peter Geach, "Assertion" (1965); Simon Blackburn (1984); Mark Schroeder (2008)',
      stem: 'Why does the valid argument "(1) Tormenting the cat is wrong; (2) If tormenting the cat is wrong, getting your little brother to do it is wrong; Therefore (3) Getting your little brother to do it is wrong" pose the Frege-Geach problem for simple expressivism?',
      options: [
        'Because expressivists deny that tormenting cats is actually cruel',
        'Because premise (2) contains "tormenting the cat is wrong" inside an *unasserted* conditional antecedent, where the speaker is NOT expressing disapproval of tormenting the cat—so expressivism cannot easily explain how "wrong" keeps a single univocal meaning across (1) and (2) to validate modus ponens',
        'Because first-order logic cannot represent conditionals about animals',
        'Because modus ponens is invalid in intuitionistic logic',
      ],
      correctIndex: 1,
      correctExplanation:
        'If the meaning of "X is wrong" is simply expressing disapproval ("Boo X!"), then in "If X is wrong, then Y is wrong" no disapproval of X is expressed—creating an apparent equivocation between premise (1) and the antecedent of (2) that destroys deductive validity.',
      distractorAnalysis: {
        0: {
          trapName: 'First-Order Confusion',
          whyTempting: 'Expressivism rejects objective moral facts.',
          refutation: 'Expressivists personally disapprove of animal cruelty; the issue is strictly logical/semantic.',
        },
        2: {
          trapName: 'Logical Misstatement',
          whyTempting: 'Animal ethics involves moral status debates.',
          refutation: 'The cat example (originally Blackburn/Geach variants) is purely an arbitrary substitution instance for P → Q.',
        },
        3: {
          trapName: 'Wrong Logic Objection',
          whyTempting: 'Intuitionistic logic drops double negation elimination.',
          refutation: 'Modus ponens is universally valid in classical and intuitionistic logic alike.',
        },
      },
    },
    {
      id: 'eth-q27',
      number: 27,
      tier: 'Advanced',
      topic: 'Blackburn’s Quasi-Realism',
      sourceAnchor: 'Simon Blackburn, Spreading the Word (1984) & Essays in Quasi-Realism (1993)',
      stem: 'What is the defining aim of Simon Blackburn’s "Quasi-Realism"?',
      options: [
        'To prove that moral properties are irreducible non-natural Platonic entities',
        'To advocate abandoning all moral language as systematically false',
        'To reduce moral obligations to evolutionary fitness genes',
        'Starting from an anti-realist, projectivist/expressivist foundation (moral judgments express attitudes), to earn the right to ordinary realist-sounding talk of moral truth, knowledge, and counterfactual objectivity ("even if I approved of cruelty, it would still be wrong")',
      ],
      correctIndex: 3,
      correctExplanation:
        'Quasi-realism rejects substantive metaphysical moral facts yet refuses to surrender everyday moral objectivity. Using higher-order attitudes (e.g., endorsing attitudes against cruelty even in worlds where one’s own attitudes changed) and deflationary truth, Blackburn seeks to mimic realism from an expressivist base.',
      distractorAnalysis: {
        0: {
          trapName: 'Robust Realism Trap',
          whyTempting: 'Quasi-realism affirms "it is true that cruelty is wrong".',
          refutation: 'Blackburn denies mind-independent moral ontology; "quasi-" signifies earning realist discourse without realist metaphysics.',
        },
        1: {
          trapName: 'Error Theory / Abolitionism Mix-Up',
          whyTempting: 'Mackie and Richard Joyce embrace error theory.',
          refutation: 'Quasi-realism explicitly preserves moral truth-talk rather than declaring it systematically erroneous.',
        },
        2: {
          trapName: 'Sociobiological Reduction',
          whyTempting: 'Projectivism is naturalistic.',
          refutation: 'Blackburn is an expressivist, not a reductive naturalist equating "wrong" with "unfit".',
        },
      },
    },
    {
      id: 'eth-q28',
      number: 28,
      tier: 'Advanced',
      topic: 'Kantian Constructivism',
      sourceAnchor: 'Christine Korsgaard, The Sources of Normativity (1996, Lectures 3–4)',
      stem: 'According to Christine Korsgaard’s Kantian constructivism, how does reflective self-consciousness solve the "normative question" (why moral obligations bind us)?',
      options: [
        'By revealing non-natural normative facts floating in a Platonic heaven',
        'By showing that natural selection forces everyone to act altruistically',
        'Because human agents must step back from impulses and choose under a "practical identity" (e.g., friend, parent, citizen), and valuing any contingent practical identity rationally commits us to valuing our fundamental identity as reflective human agents—and thereby the humanity of others',
        'By appealing to divine threats of afterlife punishment',
      ],
      correctIndex: 2,
      correctExplanation:
        'In The Sources of Normativity, Korsgaard argues that reflective endorsement forces us to act for reasons grounded in our practical identities; since all particular identities depend on our capacity to value things as reflective human beings, we must treat humanity itself as a source of value.',
      distractorAnalysis: {
        0: {
          trapName: 'Substantive Realism Contrast',
          whyTempting: 'Korsgaard shares the goal of defending objective bindingness.',
          refutation: 'Korsgaard explicitly contrasts procedural constructivism with "substantive realism" (Nagel, Moore, Parfit).',
        },
        1: {
          trapName: 'Biological Determinism Error',
          whyTempting: 'Korsgaard discusses biological nature in Lecture 1–3.',
          refutation: 'Reflective distance is precisely what frees humans from mere biological instinct.',
        },
        3: {
          trapName: 'Heteronomous Sanctions Error',
          whyTempting: 'Hobbes/Locke invoked external sanctions.',
          refutation: 'External threat is pure heteronomy, which Kantian constructivism fundamentally rejects.',
        },
      },
    },
    {
      id: 'eth-q29',
      number: 29,
      tier: 'Advanced',
      topic: 'Scanlon’s Buck-Passing Account',
      sourceAnchor: 'T. M. Scanlon, What We Owe to Each Other (1998, Ch. 2, pp. 95–100)',
      stem: 'What does T. M. Scanlon’s "buck-passing account of value" assert about being "good" or "valuable"?',
      options: [
        'Being good/valuable is NOT itself a reason-giving property; rather, to call X good is simply the higher-order claim that X has natural/non-evaluative properties that provide reasons to respond favorably to X (passing the normative "buck" to those properties)',
        'Being good is a simple non-natural property that itself gives us an extra reason to choose an object alongside its natural properties',
        'Moral responsibility can always be passed onto society rather than the individual',
        'Money ("bucks") provides the best common metric for interpersonal well-being',
      ],
      correctIndex: 0,
      correctExplanation:
        'Scanlon reverses Moore: when a resort is "good", its goodness does not add a *second* mysterious reason on top of "it is sunny and relaxing"; rather, calling it good just says it possesses lower-level features (sunshine, relaxation) that give us reasons to choose it.',
      distractorAnalysis: {
        1: {
          trapName: 'Moore’s View Misattributed',
          whyTempting: 'Both Scanlon and Moore are non-naturalist realists about normativity.',
          refutation: 'Scanlon explicitly targets Moore here: "goodness" passes the reason-giving buck to natural features instead of competing with them as a Moorean property.',
        },
        2: {
          trapName: 'Colloquial Pun Trap',
          whyTempting: '"Passing the buck" ordinarily means dodging blame.',
          refutation: 'In Scanlon’s technical terminology, it means delegating reason-giving force from thick/thin value concepts to underlying natural features.',
        },
        3: {
          trapName: 'Literal Pun Trap',
          whyTempting: 'Cost-benefit analysis uses monetary willingness-to-pay.',
          refutation: '"Buck-passing" has nothing to do with dollars.',
        },
      },
    },
    {
      id: 'eth-q30',
      number: 30,
      tier: 'Advanced',
      topic: 'Wrong Kind of Reasons Problem',
      sourceAnchor: 'Wlodek Rabinowicz & Toni Rønnow-Rasmussen, "The Strike of the Demon" (Ethics, 2004)',
      stem: 'What is the "Wrong Kind of Reasons" (WKR) problem for Fitting-Attitude / Buck-Passing accounts of value (like Brentano’s and Scanlon’s)?',
      options: [
        'People often act from unconscious Freudian motives rather than conscious reasons',
        'An evil demon threatens to torture you unless you admire a worthless saucer of mud: you now have a genuine prudential reason to admire the mud, yet the saucer of mud does NOT thereby become genuinely admirable/valuable',
        'Utilitarians give reasons based on future pleasures rather than past promises',
        'Moral reasons always override aesthetic reasons',
      ],
      correctIndex: 1,
      correctExplanation:
        'If "X is valuable/admirable" is analyzed as "there is reason to admire X", the evil demon case breaks the biconditional: you have strong pragmatic reasons to bring yourself to admire the mud, yet the mud lacks intrinsic admirability—forcing theorists to distinguish object-given ("right kind") from state-given ("wrong kind") reasons.',
      distractorAnalysis: {
        0: {
          trapName: 'Psychological Drift',
          whyTempting: 'Concerns motivation.',
          refutation: 'WKR is a structural problem in normative analysis of value, not psychoanalysis.',
        },
        2: {
          trapName: 'Temporal Focus Error',
          whyTempting: 'Backward-looking vs. forward-looking reasons.',
          refutation: 'Forward-looking vs. backward-looking is not the WKR distinction.',
        },
        3: {
          trapName: 'Overridingness Mix-Up',
          whyTempting: 'Morality vs. aesthetics is a classic conflict.',
          refutation: 'WKR arises within a single value concept (admirable, enviable, funny) via demon/incentive threats.',
        },
      },
    },
    {
      id: 'eth-q31',
      number: 31,
      tier: 'Advanced',
      topic: 'Cornell Moral Realism',
      sourceAnchor: 'Nicholas Sturgeon (1985); Richard Boyd, "How to Be a Moral Realist" (1988)',
      stem: 'How does Nicholas Sturgeon argue that moral facts pass Gilbert Harman’s "explanatory test" (against Harman’s claim that moral facts are unnecessary to explain our observations)?',
      options: [
        'By claiming moral facts are directly visible through electron microscopes',
        'By asserting that moral truths need zero empirical evidence because they are analytic',
        'By counterfactual testing: we cite Hitler’s moral depravity to explain the atrocities he committed—if Hitler had NOT been morally depraved, he would not have acted that way—showing moral properties figure in genuine causal-explanatory generalizations just like biological or psychological properties',
        'By adopting Mackie’s Error Theory',
      ],
      correctIndex: 2,
      correctExplanation:
        'Harman argued that physics explains our observation of a proton without moral facts, whereas psychology explains our moral reaction to cat-burners without needing "wrongness" in the world. Sturgeon replies that counterfactual tests confirm moral properties (like Selim’s cruelty or Hitler’s depravity) are causally explanatory when supervening on natural facts.',
      distractorAnalysis: {
        0: {
          trapName: 'Crude Physicalism Caricature',
          whyTempting: 'Cornell realists are naturalists.',
          refutation: 'Cornell realists are non-reductive naturalists (analogous to biology/ecology), not microphysical reductionists.',
        },
        1: {
          trapName: 'Apriorism Trap',
          whyTempting: 'Intuitionists appeal to a priori self-evidence.',
          refutation: 'Boyd and Sturgeon treat moral knowledge as empirical, coherentist, and a posteriori.',
        },
        3: {
          trapName: 'Opponent Camp Error',
          whyTempting: 'Harman was closer to moral relativism/irrealism.',
          refutation: 'Sturgeon is a prominent moral realist defending against Harman’s skepticism.',
        },
      },
    },
    {
      id: 'eth-q32',
      number: 32,
      tier: 'Advanced',
      topic: 'Michael Smith’s "The Moral Problem"',
      sourceAnchor: 'Michael Smith, The Moral Problem (1994, Ch. 1–5)',
      stem: 'Which three individually plausible metaethical theses constitute Michael Smith’s "Moral Problem" (which appear jointly inconsistent)?',
      options: [
        '(1) Determinism is true; (2) Moral responsibility exists; (3) Quantum mechanics is false',
        '(1) God exists; (2) Evil exists; (3) God is omnipotent',
        '(1) Pleasure is good; (2) Pain is bad; (3) Numbers exist',
        '(1) Moral judgments express beliefs about objective facts; (2) Sincerely judging an act right reliably/internally motivates absent irrationality; (3) Humean Theory of Motivation: beliefs alone never motivate without an independent desire',
      ],
      correctIndex: 3,
      correctExplanation:
        'In The Moral Problem, Smith frames the central puzzle of metaethics as an inconsistent triad: cognitivism + judgment internalism + Humean belief-desire psychology. Smith’s own rationalist solution modifies internalism via what our fully rationalized self would desire (advice model).',
      distractorAnalysis: {
        0: {
          trapName: 'Free Will Triad Mix-Up',
          whyTempting: 'Free will also forms a classic trilemma.',
          refutation: 'That concerns compatibilism/free will, not Smith’s metaethical triad of belief, motivation, and Humean psychology.',
        },
        1: {
          trapName: 'Problem of Evil Distractor',
          whyTempting: 'Famous inconsistent triad in philosophy of religion.',
          refutation: 'That is Epicurus/Mackie’s Logical Problem of Evil, not Smith’s Moral Problem.',
        },
        2: {
          trapName: 'Inconsistent? No.',
          whyTempting: 'Lists ethical and ontological claims.',
          refutation: 'Those three statements are completely consistent with one another.',
        },
      },
    },
    {
      id: 'eth-q33',
      number: 33,
      tier: 'Advanced',
      topic: 'Particularism vs. Generalism',
      sourceAnchor: 'Jonathan Dancy, Ethics Without Principles (2004)',
      stem: 'What is "holism in the theory of reasons", the core doctrine underlying Jonathan Dancy’s Moral Particularism?',
      options: [
        'A feature that counts as a reason in favor of an action in one context (e.g., "that it causes pleasure" or "that it breaks a promise") may carry no weight or even count *against* an action in another context',
        'All moral judgments must be derived from one exceptionless supreme principle',
        'Moral reasons exist only for communities as holistic collectives, never for individuals',
        'Only aesthetic properties can serve as moral reasons',
      ],
      correctIndex: 0,
      correctExplanation:
        'Dancy argues that atomism about reasons (a feature always carries the same polarity everywhere) is false: "it will be fun" favors a party, yet counts *against* a cruel prank; even "it’s a lie" can favor a move in a deception game like Cheat. Hence moral judgment does not depend on invariant moral principles.',
      distractorAnalysis: {
        1: {
          trapName: 'Generalism / Principled Ethics',
          whyTempting: 'That is the exact rival position Dancy attacks.',
          refutation: 'Dancy’s Ethics Without Principles explicitly rejects principle-based generalism.',
        },
        2: {
          trapName: 'Social Holism Confusion',
          whyTempting: '"Holism" can suggest collectivism.',
          refutation: 'Dancy’s "holism of reasons" means context-sensitivity of a reason’s valence, not collectivism.',
        },
        3: {
          trapName: 'Aestheticism Trap',
          whyTempting: 'Aesthetic evaluation is famously context-sensitive.',
          refutation: 'Particularists cite ordinary moral features (pain, honesty, promise), not purely aesthetic properties.',
        },
      },
    },
    {
      id: 'eth-q34',
      number: 34,
      tier: 'Advanced',
      topic: 'Contractarianism vs. Contractualism',
      sourceAnchor: 'David Gauthier, Morals by Agreement (1986) vs. T. M. Scanlon (1998)',
      stem: 'How does Hobbesian-Gauthier Contractarianism fundamentally differ from Kantian-Scanlonian Contractualism?',
      options: [
        'Contractarianism is non-cognitivist, whereas contractualism is divine command theory',
        'Contractarianism applies only to international treaties, whereas contractualism applies only to marriage',
        'Contractarianism grounds morality in mutual rational *self-interest* (bargaining among egoists for mutual advantage), whereas contractualism grounds morality in equal *moral respect* and mutual justifiability to others as ends in themselves',
        'Both are identical names for the same utilitarian calculus',
      ],
      correctIndex: 2,
      correctExplanation:
        'Following Darwall’s standard taxonomy, Gauthier’s contractarianism builds morality from instrumental rationality and bargaining power (raising worries about those unable to threaten or benefit contractors), whereas Scanlon’s contractualism presupposes a foundational moral motive to justify ourselves to others on terms no one could reasonably reject.',
      distractorAnalysis: {
        0: {
          trapName: 'Metaethical Misclassification',
          whyTempting: 'Both avoid Moorean intuitionism.',
          refutation: 'Neither is divine command theory or classical non-cognitivism.',
        },
        1: {
          trapName: 'Scope Invention',
          whyTempting: 'Contracts exist in law and diplomacy.',
          refutation: 'Both are comprehensive moral frameworks covering general interpersonal conduct.',
        },
        3: {
          trapName: 'Conflation Error',
          whyTempting: 'The terms differ by only three letters.',
          refutation: 'Hobbes/Gauthier (self-interest bargaining) and Kant/Scanlon (reasonable justification) are fundamentally opposed frameworks.',
        },
      },
    },
    {
      id: 'eth-q35',
      number: 35,
      tier: 'Advanced',
      topic: 'Reasons-First / Normative Primitivism',
      sourceAnchor: 'Derek Parfit, On What Matters (2011); T. M. Scanlon, Being Realistic About Reasons (2014)',
      stem: 'What does Derek Parfit call "Non-Metaphysical Non-Naturalist Cognitivism" (or Quietist Normative Realism) in On What Matters?',
      options: [
        'The view that normative truths exist inside an extra physical dimension accessible by meditation',
        'The view that irreducible normative truths (about what we have reason to do) exist objectively, yet they make no ontological addition to the spatiotemporal universe—their truth requires no mysterious "non-natural spooky stuff" in physical space',
        'The view that all normative truths are created by parliamentary legislation',
        'The view that there are no objective reasons, only subjective desires',
      ],
      correctIndex: 1,
      correctExplanation:
        'Like mathematical truths (such as "there are prime numbers > 100"), Parfit argues irreducible normative truths have "non-ontological" or non-causal reality: they are objectively true without inhabiting spacetime or needing a supernatural realm, answering Mackie’s metaphysical queerness worry.',
      distractorAnalysis: {
        0: {
          trapName: 'Platonist Caricature',
          whyTempting: 'Critics accuse non-naturalism of positing spooky extra entities.',
          refutation: 'Parfit explicitly calls his view *non-metaphysical* precisely to reject spooky ontological posits.',
        },
        2: {
          trapName: 'Legal Conventionalism',
          whyTempting: 'Legislatures create binding norms.',
          refutation: 'Parfit defends objective, stance-independent normative truths, not human conventions.',
        },
        3: {
          trapName: 'Subjectivism Trap',
          whyTempting: 'Humean subjectivism is Parfit’s chief target in Vol. I.',
          refutation: 'Parfit devotes large sections of On What Matters to refuting desire-based subjectivism ("the agony argument").',
        },
      },
    },
    {
      id: 'eth-q36',
      number: 36,
      tier: 'Advanced',
      topic: 'Shantideva’s Bodhisattva Ethics',
      sourceAnchor: 'Shantideva, Bodhicaryavatara Ch. 8 (vv. 90–103)',
      stem: 'How does Shantideva’s Bodhicaryavatara (Ch. 8) argue for radical impartial altruism ("equalizing self and other")?',
      options: [
        'By claiming that the soul is an immortal substance rewarded in heaven for charity',
        'By rejecting compassion as an obstacle to detached rationality',
        'By defending social Darwinist competition among sentient beings',
        'By combining emptiness of a permanent self (anatman) with the truth that suffering hurts equally regardless of whose body feels it: just as we protect our own foot even though it is distinct from our hand, we should relieve suffering wherever it occurs',
      ],
      correctIndex: 3,
      correctExplanation:
        'Shantideva argues (Ch. 8, vv. 90–103) that the boundary between "my future suffering" and "another’s suffering" is no deeper metaphysically than between "hand" and "foot" once a permanent self (atman) is dissolved—so suffering deserves removal simply because it is suffering.',
      distractorAnalysis: {
        0: {
          trapName: 'Substantial Soul Error',
          whyTempting: 'Merit and rebirth appear in Buddhism.',
          refutation: 'Shantideva explicitly builds his argument on *anatman* (non-self), rejecting an immortal substantial soul.',
        },
        1: {
          trapName: 'Stoic Misattribution',
          whyTempting: 'Stoics warn against pity (eleos) as a passion.',
          refutation: 'Mahayana Buddhism places great compassion (mahakaruna) at the apex alongside wisdom (prajna).',
        },
        2: {
          trapName: 'Opposite Ethic',
          whyTempting: 'No real philosophical link.',
          refutation: 'Bodhisattva ethics aims at universal liberation of all sentient beings from suffering.',
        },
      },
    },
    {
      id: 'eth-q37',
      number: 37,
      tier: 'Advanced',
      topic: 'Demandingness Objection',
      sourceAnchor: 'Peter Singer (1972); Liam Murphy, Moral Demands in Nonideal Theory (2000); Samuel Scheffler (1982)',
      stem: 'What solution does Liam Murphy’s "Collective Principle of Beneficence" propose to avoid the extreme demandingness of Singer-style Rescue Utilitarianism in non-ideal conditions?',
      options: [
        'Each individual is required to do only their *fair share* of what would be required if everyone complied—not to pick up the infinite slack left by non-compliers until reduced to marginal utility',
        'Individuals have zero duty to help strangers living outside their national borders',
        'People must give away 100% of their income regardless of whether anyone else gives',
        'Beneficence is strictly forbidden if it interferes with personal luxury',
      ],
      correctIndex: 0,
      correctExplanation:
        'Murphy argues in Moral Demands in Nonideal Theory that standard optimizing beneficence unfairly penalizes compliers by making them absorb all the unfulfilled duties of non-compliers; instead, each person’s duty is capped at their fair share under full compliance.',
      distractorAnalysis: {
        1: {
          trapName: 'Nationalist Dismissal',
          whyTempting: 'Some communitarians restrict aid duties.',
          refutation: 'Murphy remains cosmopolitan and egalitarian, still requiring substantial aid.',
        },
        2: {
          trapName: 'Singer Extreme Restated',
          whyTempting: 'This is the very extreme Murphy aims to moderate.',
          refutation: 'Taking on the slack of all non-compliers is what Murphy rejects as unfair.',
        },
        3: {
          trapName: 'Egoist Caricature',
          whyTempting: 'Scheffler defends "agent-centered prerogatives" allowing personal weighting.',
          refutation: 'Even Scheffler allows moderate prerogatives, never prioritizing trivial luxury over severe harm.',
        },
      },
    },
    {
      id: 'eth-q38',
      number: 38,
      tier: 'Advanced',
      topic: 'Thick vs. Thin Ethical Concepts',
      sourceAnchor: 'Bernard Williams, Ethics and the Limits of Philosophy (1985, Ch. 8)',
      stem: 'What distinguishes "thick" ethical concepts (e.g., *courageous*, *cruel*, *brutal*, *chaste*) from "thin" ethical concepts (e.g., *good*, *right*, *ought*) in Bernard Williams’s analysis?',
      options: [
        'Thick concepts are universal across all human languages, whereas thin concepts are purely local',
        'Thick concepts apply only to physical objects, whereas thin concepts apply only to intentions',
        'Thick concepts are both world-guided (carrying rich descriptive empirical content) and action-guiding (carrying evaluative force) in an intertwined way, whereas thin concepts lack rich descriptive content',
        'Thick concepts cannot be negated or used in questions',
      ],
      correctIndex: 2,
      correctExplanation:
        'Williams highlights thick concepts as "world-guided and action-guiding": you cannot properly classify an act as *cruel* or *treacherous* without tracking specific factual patterns AND expressing an evaluative stance—challenging the strict fact-value separability assumed by prescriptivists.',
      distractorAnalysis: {
        0: {
          trapName: 'Universality Inverted',
          whyTempting: 'Thinner concepts look abstract.',
          refutation: 'Williams argues the opposite: thin concepts (right, good) travel globally across modern cultures, whereas thick concepts (chastity, honor) are often culturally thick and vulnerable to reflection.',
        },
        1: {
          trapName: 'Domain Misclassification',
          whyTempting: '"World-guided" sounds physical.',
          refutation: 'Thick concepts like *courageous* or *treacherous* apply paradigmatically to human character and intentions.',
        },
        3: {
          trapName: 'Grammatical Fabrication',
          whyTempting: 'Thick concepts do resist clean disentangling into neutral descriptive + evaluative components.',
          refutation: 'Speakers routinely negate and question thick concepts ("Is that really courageous or merely reckless?").',
        },
      },
    },

    // EXPERT (Q39 - Q50)
    {
      id: 'eth-q39',
      number: 39,
      tier: 'Expert',
      topic: 'Population Ethics: The Repugnant Conclusion',
      sourceAnchor: 'Derek Parfit, Reasons and Persons (1984, Ch. 17)',
      stem: 'How does Derek Parfit generate the "Repugnant Conclusion" from Total Utilitarianism via the Mere Addition Paradox?',
      options: [
        'Total Utilitarianism implies that for any population A of very high quality of life, there is a vastly larger population Z whose members have lives barely worth living that is morally *better* than A simply because positive tiny utilities summed over huge numbers exceed A’s total',
        'Total Utilitarianism predicts the human race must become extinct to prevent all future pain',
        'Average Utilitarianism prefers adding suffering people if they suffer slightly less than the current average',
        'Person-affecting views forbid having children under any circumstances',
      ],
      correctIndex: 0,
      correctExplanation:
        'Under the Total View (maximize total sum of well-being), each step lowering average welfare while sufficiently multiplying population increases total utility—leading via transitivity from world A (blissful billions) to world Z (trillions of lives barely worth living), which Parfit deems repugnant.',
      distractorAnalysis: {
        1: {
          trapName: 'Negative Utilitarianism Trap',
          whyTempting: 'Negative utilitarianism (minimizing suffering) faces the "pinprick/world-destruction" objection.',
          refutation: 'The Repugnant Conclusion comes from positive Total Utilitarianism, not Negative Utilitarianism.',
        },
        2: {
          trapName: 'Average View Sadistic Conclusion',
          whyTempting: 'Arrhenius’s "Sadistic Conclusion" IS a famous objection to Average Utilitarianism (adding negative lives in a miserable world raises the average).',
          refutation: 'The question asks specifically how Parfit generates the *Repugnant* Conclusion, which targets Total Utilitarianism.',
        },
        3: {
          trapName: 'Antinatalism Mix-Up',
          whyTempting: 'David Benatar argues asymmetry favors non-existence.',
          refutation: 'Parfit’s Repugnant Conclusion and Mere Addition do not entail antinatalism.',
        },
      },
    },
    {
      id: 'eth-q40',
      number: 40,
      tier: 'Expert',
      topic: 'Population Ethics: Non-Identity Problem',
      sourceAnchor: 'Derek Parfit, Reasons and Persons (1984, Ch. 16)',
      stem: 'Why does Parfit’s "Depletion" (or 14-Year-Old Girl) case threaten strictly "Person-Affecting" moral theories ("an act cannot be wrong unless it makes some identifiable person worse off than they would otherwise have been")?',
      options: [
        'Because environmental depletion increases total happiness in the first decade',
        'Because future people cannot legally sue present governments',
        'Because choosing risky Depletion changes social/reproductive timing so a *different* set of future individuals is conceived; since those future individuals still have lives worth living, the Depletion policy leaves NO one worse off than they would have been had Conservation been chosen (when they wouldn’t have existed at all)',
        'Because person-affecting theories deny that current humans feel pain',
      ],
      correctIndex: 2,
      correctExplanation:
        'Given Origin Essentialism (different sperm/egg → different person), major energy/climate policies alter who marries whom and when children are conceived. After a couple centuries, nobody born under Depletion would have existed under Conservation—so if their lives are still net positive, Depletion harms *nobody* in a counterfactual person-affecting sense, even though it clearly seems wrong.',
      distractorAnalysis: {
        0: {
          trapName: 'Short-Term Gain Miss',
          whyTempting: 'Depletion offers short-term gains.',
          refutation: 'Even with short-term gains ignored, the paradox arises because the later harmed-looking people wouldn’t otherwise exist.',
        },
        1: {
          trapName: 'Legal Standing Distractor',
          whyTempting: 'Intergenerational justice involves legal standing debates.',
          refutation: 'The Non-Identity Problem is a deep metaphysical/axiological puzzle about counterfactual harm, not courtroom standing.',
        },
        3: {
          trapName: 'Strawman',
          whyTempting: 'No real pull.',
          refutation: 'Person-affecting theorists recognize current and future pain; their difficulty is the counterfactual comparison condition for harm.',
        },
      },
    },
    {
      id: 'eth-q41',
      number: 41,
      tier: 'Expert',
      topic: 'Evolutionary Debunking Arguments',
      sourceAnchor: 'Sharon Street, "A Darwinian Dilemma for Realist Theories of Value" (2006); Richard Joyce (2006)',
      stem: 'Why does Sharon Street argue that Non-Naturalist Moral Realism faces a fatal epistemic coincidence under her Darwinian Dilemma?',
      options: [
        'Because non-naturalists hold that murder maximizes reproductive fitness',
        'Because Charles Darwin personally endorsed ethical egoism in The Descent of Man',
        'Because evolutionary biology denies that human beings possess conscious desires',
        'Because natural selection shapes evaluative attitudes to boost reproductive fitness, and if moral truths are mind-independent and causally inert (non-natural), there is no non-miraculous explanation for why survival-promoting heuristics would track independent moral truths',
      ],
      correctIndex: 3,
      correctExplanation:
        'Street presses realists with an inference-to-best-explanation dilemma: either (1) no relation exists between evolutionary forces and mind-independent moral truths (making true moral belief a cosmic miracle), or (2) tracking truth helped fitness (scientifically false: fitness tracks adaptive acts like kin care regardless of whether they are objectively good).',
      distractorAnalysis: {
        0: {
          trapName: 'Moral Inversion',
          whyTempting: 'Evolutionary psychology studies aggression.',
          refutation: 'The point is that *even* pro-social norms like kin care were selected for fitness, not for matching independent non-natural facts.',
        },
        1: {
          trapName: 'Historical Fabrication',
          whyTempting: 'Social Darwinists distorted Darwin.',
          refutation: 'Darwin actually emphasized sympathy and social instincts; Street’s argument is strictly contemporary epistemological.',
        },
        2: {
          trapName: 'Behaviorist Absurdity',
          whyTempting: 'Selection acts on behavior.',
          refutation: 'Street’s constructivism explicitly affirms human evaluative desires and judgments.',
        },
      },
    },
    {
      id: 'eth-q42',
      number: 42,
      tier: 'Expert',
      topic: 'Enoch’s Deliberative Indispensability',
      sourceAnchor: 'David Enoch, Taking Morality Seriously (2011, Ch. 3)',
      stem: 'How does David Enoch reply to Gilbert Harman and J. L. Mackie’s charge that irreducible non-natural normative facts are ontologically dispensable?',
      options: [
        'By retreating to expressivism and giving up moral truth',
        'By arguing for "Deliberative Indispensability": just as mathematics is ontologically indispensable to our best scientific *explanations* (Quine-Putnam), irreducible objective normative truths are practically indispensable to genuine first-person *deliberation* ("what should I really do?")',
        'By reducing normative reasons to neural firing patterns in the prefrontal cortex',
        'By proving moral facts empirically using randomized controlled trials',
      ],
      correctIndex: 1,
      correctExplanation:
        'Enoch grants Harman that moral facts might not be needed in third-person *causal* explanations of physics, yet argues that agency itself commits us to first-person deliberation—which presupposes non-arbitrary objective normative answers—making normative realism deliberatively indispensable.',
      distractorAnalysis: {
        0: {
          trapName: 'Anti-Realist Surrender',
          whyTempting: 'Harman and Mackie push toward anti-realism.',
          refutation: 'Enoch defends Robust Non-Naturalist Realism ("taking morality seriously").',
        },
        2: {
          trapName: 'Cornell/Reductive Naturalism',
          whyTempting: 'Reduces queerness.',
          refutation: 'Enoch is a staunch non-naturalist, rejecting reductive neuro-identities.',
        },
        3: {
          trapName: 'Scientistic Confusion',
          whyTempting: 'RCTs test empirical interventions.',
          refutation: 'RCTs cannot establish foundational normative truths without normative premises.',
        },
      },
    },
    {
      id: 'eth-q43',
      number: 43,
      tier: 'Expert',
      topic: 'Parfit’s Triple Theory',
      sourceAnchor: 'Derek Parfit, On What Matters Vol. I (2011, Ch. 17)',
      stem: 'Which three major normative traditions does Derek Parfit claim are "climbing the same mountain from different sides" in his Triple Theory?',
      options: [
        'Rule Consequentialism, Kantian Universalizability (revised against threshold flaws), and Scanlonian Contractualism',
        'Ethical Egoism, Moral Relativism, and Emotivism',
        'Divine Command Theory, Nietzschean Genealogy, and Maoist Pragmatism',
        'Act Utilitarianism, Aristotelian Aristocracy, and Hobbesian Absolutism',
      ],
      correctIndex: 0,
      correctExplanation:
        'In On What Matters Vol. I, Parfit argues that once Kantianism drops problematic egoistic/rigoristic formulations, Scanlonian Contractualism incorporates impartial best-consequences principles, and Rule Consequentialism focuses on optimific universally acceptable rules, all three converge on the Triple Theory.',
      distractorAnalysis: {
        1: {
          trapName: 'Anti-Realist / Egoist Cluster',
          whyTempting: 'Famous rival positions.',
          refutation: 'Parfit rejects egoism, relativism, and emotivism outright.',
        },
        2: {
          trapName: 'Heterogeneous Distractor',
          whyTempting: 'Lists historical traditions.',
          refutation: 'None of these constitute Parfit’s Triple Theory.',
        },
        3: {
          trapName: 'Act vs. Rule Slip',
          whyTempting: 'Act utilitarianism is closely related.',
          refutation: 'Parfit specifically uses *Rule* Consequentialism (optimific principles) alongside Kantianism and Contractualism, because Act Utilitarianism diverges on distribution and rights.',
        },
      },
    },
    {
      id: 'eth-q44',
      number: 44,
      tier: 'Expert',
      topic: 'Supervenience Challenge to Non-Naturalism',
      sourceAnchor: 'Tristram McPherson, "Ethical Physicalism and the Supervenience Argument" (2012); Stephanie Leary (2017)',
      stem: 'Why does moral supervenience ("no moral difference without a natural difference") pose a *metaphysical* puzzle for Robust Non-Naturalist Realism (as pressed by Blackburn and McPherson)?',
      options: [
        'Because expressivists reject moral supervenience altogether',
        'Because non-naturalists deny that two identical actions must have the same moral status',
        'Because supervenience entails that moral facts cause physical particles to accelerate',
        'Because non-naturalists claim moral properties are wholly distinct (brute, sui generis, non-identical) from natural properties, leaving it seemingly inexplicable ("brute modal tie") why two worlds cannot be naturally identical yet morally different',
      ],
      correctIndex: 3,
      correctExplanation:
        'If natural and non-natural properties are fundamentally distinct existences (Hume’s Dictum forbids necessary connections between distinct existences), why can’t God make a world naturally identical to ours yet with reversed moral properties? Expressivists explain supervenience as a consistency constraint on attitudes, whereas non-naturalists struggle to explain the necessary bridge without brute metaphysical necessity.',
      distractorAnalysis: {
        0: {
          trapName: 'Blackburn Inversion',
          whyTempting: 'Blackburn started the debate!',
          refutation: 'Blackburn *uses* supervenience as a weapon for quasi-realism against non-naturalism, affirming supervenience as a constraint on moralizing.',
        },
        1: {
          trapName: 'Particularist Confusion',
          whyTempting: 'Dancy allows features to change valence across contexts.',
          refutation: 'Even moral particularists and non-naturalists accept global supervenience (given total natural facts, moral facts are fixed).',
        },
        2: {
          trapName: 'Epiphenomenal Inversion',
          whyTempting: 'Supervenience relates mental/moral to physical.',
          refutation: 'Supervenience is asymmetric modal covariance of moral on physical, not downward physical acceleration.',
        },
      },
    },
    {
      id: 'eth-q45',
      number: 45,
      tier: 'Expert',
      topic: 'Moral Fictionalism',
      sourceAnchor: 'Richard Joyce, The Myth of Morality (2001); Mark Eli Kalderon, Moral Fictionalism (2005)',
      stem: 'How does Revolutionary Moral Fictionalism (e.g., Richard Joyce) respond after accepting Mackie’s Error Theory that all categorical moral assertions are literally false?',
      options: [
        'It recommends immediately abolishing all moral vocabulary as harmful superstition',
        'It recommends continuing to engage in moral discourse as a useful *make-believe / fiction* (or non-assertoric pretense) because moral thinking bolsters self-control, cooperation, and social coordination',
        'It proves moral facts are real non-natural objects after all',
        'It claims moral statements are true whenever believed by the speaker',
      ],
      correctIndex: 1,
      correctExplanation:
        'Facing error theory’s aftermath ("now what?"), abolitionists (Hinckfuss, Garner) urge dropping moral talk, whereas fictionalists (Joyce) argue we should retain moral discourse in a non-doxastic, pre-committed fictional mode because it serves vital practical ends (inhibiting akrasia and defection).',
      distractorAnalysis: {
        0: {
          trapName: 'Moral Abolitionism Trap',
          whyTempting: 'Abolitionism is the direct rival response among error theorists.',
          refutation: 'Abolitionists reject moral talk; fictionalists retain it as useful fiction.',
        },
        2: {
          trapName: 'Realist Reversal',
          whyTempting: 'Fictionalists speak just like realists in daily life.',
          refutation: 'Joyce remains an ontological error theorist who denies moral properties exist.',
        },
        3: {
          trapName: 'Relativism Confusion',
          whyTempting: 'Subjectivism makes beliefs self-verifying.',
          refutation: 'Fictionalism keeps moral claims literally false (not made true by belief), treating them as useful pretense.',
        },
      },
    },
    {
      id: 'eth-q46',
      number: 46,
      tier: 'Expert',
      topic: 'Constitutivism & the Schmagency Objection',
      sourceAnchor: 'David Enoch, "Agency, Shmagency: Why Normativity Won’t Come from What Is Constitutive of Action" (Philosophical Review, 2006)',
      stem: 'What is David Enoch’s "Schmagency" objection against Korsgaard’s and Velleman’s Constitutivist attempts to ground normativity in the constitutive features of action?',
      options: [
        'Actions cannot be distinguished from reflexes in neuroscience',
        'Human beings lack consciousness while acting',
        'Even if certain standards are strictly constitutive of being an *agent* (rather than a mere behavior-producing organism), a skeptical character can ask "Why should I care about being an agent rather than being a *schmagent* (someone who acts similarly without obeying constitutive moral/rational aims)?"—reopening the unconstructed normative question',
        'Kant never wrote about agency in the Groundwork',
      ],
      correctIndex: 2,
      correctExplanation:
        'Constitutivism tries to derive normative reasons from inescapable constitutive standards of action (just as chess rules bind anyone playing chess). Enoch replies that unlike chess, why must I play the *agency* game rather than *schmagency*? Answering "you ought to be an agent" smuggles in an ungrounded external normativity.',
      distractorAnalysis: {
        0: {
          trapName: 'Neuroscience Distractor',
          whyTempting: 'Libet experiments study readiness potentials.',
          refutation: 'Schmagency is a conceptual challenge to constitutivism, not an empirical claim about reflexes.',
        },
        1: {
          trapName: 'Philosophy of Mind Drift',
          whyTempting: 'Action theory touches conscious intention.',
          refutation: 'Enoch’s objection is metaethical/normative, not a denial of consciousness.',
        },
        3: {
          trapName: 'Historical Absurdity',
          whyTempting: 'No plausibility.',
          refutation: 'Rational agency is the cornerstone of Kant’s Groundwork.',
        },
      },
    },
    {
      id: 'eth-q47',
      number: 47,
      tier: 'Expert',
      topic: 'Taurek’s "Should the Numbers Count?"',
      sourceAnchor: 'John Taurek, "Should the Numbers Count?" (Philosophy & Public Affairs, 1977)',
      stem: 'Why did John Taurek controversially argue that when forced to choose between saving 1 stranger on Rock A and 5 strangers on Rock B, one should flip a fair coin rather than automatically save the 5?',
      options: [
        'Because rescuing 5 people always takes five times longer',
        'Because he was a nihilist who wanted all six people to drown',
        'Because 5 is mathematically smaller than 1 in modal logic',
        'Because he rejects interpersonal aggregation of suffering ("each person’s loss is equally devastating to them, and there is no super-person who suffers five times as much")—so giving each person an equal 50% chance via a coin toss shows equal respect rather than discounting the single person',
      ],
      correctIndex: 3,
      correctExplanation:
        'Taurek denies that moral badness adds across distinct individuals as if summing headaches in one giant mind. Since saving 5 gives the 1 person zero chance of survival, Taurek argued a coin toss gives each of the 6 individuals an equal 1/2 chance—sparking decades of responses from Scanlon, Parfit, Kamm, and Timmermann.',
      distractorAnalysis: {
        0: {
          trapName: 'Logistics Assumption',
          whyTempting: 'Practical triage considers time.',
          refutation: 'Taurek stipulates saving either Rock A or Rock B takes equal effort.',
        },
        1: {
          trapName: 'Nihilist Misreading',
          whyTempting: 'Refusing to save the 5 sounds callous.',
          refutation: 'Taurek insists we *must* rescue one group—his thesis is solely about equal probabilistic fairness via lottery.',
        },
        2: {
          trapName: 'Mathematical Absurdity',
          whyTempting: 'Pure distortion.',
          refutation: 'Taurek recognizes 5 > 1 numerically, denying only that moral loss aggregates linearly across separate persons.',
        },
      },
    },
    {
      id: 'eth-q48',
      number: 48,
      tier: 'Expert',
      topic: 'Scanlon vs. Taurek: Tie-Breaking Argument',
      sourceAnchor: 'T. M. Scanlon, What We Owe to Each Other (1998, Ch. 5, pp. 232–235); Frances Kamm',
      stem: 'How does T. M. Scanlon’s contractualism rescue "saving the greater number" (5 vs. 1) WITHOUT resorting to utilitarian aggregation?',
      options: [
        'By appealing to Frances Kamm’s / Scanlon’s "tie-breaking argument": each individual on each side cancels out pairwise (1 vs. 1 leaves a tie in equal-weight complaints), so the remaining 4 people’s uncancelled claims break the tie in favor of saving the 5—respecting each person individually',
        'By admitting utilitarian aggregation of minor headaches can outweigh one death',
        'By adopting Taurek’s coin toss',
        'By denying that the single individual has any complaint at all',
      ],
      correctIndex: 0,
      correctExplanation:
        'Scanlon (building on Frances Kamm’s argument for Best Outcomes) argues that if 1 person on Rock A balances 1 person on Rock B, failing to let the additional 4 people make a difference fails to give equal weight to their individual lives—allowing numbers to count *within* equal-stakes life-or-death rescue without permitting millions of trivial headaches to outweigh one death.',
      distractorAnalysis: {
        1: {
          trapName: 'Utilitarian Collapse Error',
          whyTempting: 'Saving 5 over 1 matches utilitarianism’s verdict.',
          refutation: 'Scanlon explicitly blocks cross-magnitude aggregation (headaches vs. death), allowing numbers to count only via pairwise tie-breaking of relevantly comparable harms.',
        },
        2: {
          trapName: 'Taurek Assimilation',
          whyTempting: 'Taurek triggered Scanlon’s section.',
          refutation: 'Scanlon introduces the tie-breaking argument precisely to *refute* Taurek’s coin toss.',
        },
        3: {
          trapName: 'Complaint Erasure Error',
          whyTempting: 'Outnumbered claims lose.',
          refutation: 'In contractualism, the 1 person still has a weighty complaint; it is simply outweighed once paired and broken by the additional 4.',
        },
      },
    },
    {
      id: 'eth-q49',
      number: 49,
      tier: 'Expert',
      topic: 'Expressivist Embedding: Gibbard & Schroeder',
      sourceAnchor: 'Allan Gibbard, Thinking How to Live (2003); Mark Schroeder, Being For (2008)',
      stem: 'How does Allan Gibbard’s "plan-state" expressivism (Thinking How to Live) attempt to solve the Frege-Geach problem for embedded moral claims?',
      options: [
        'By conceding that moral conditionals have no truth-functional or inferential logic',
        'By analyzing normative beliefs as states of contingency planning ("hyperplans" covering every possible circumstance) and defining logical connectives (negation, disjunction, conditionals) via set-theoretic operations of inclusion/exclusion on hyperplans—parallel to possible worlds in descriptive semantics',
        'By identifying moral facts with non-natural Platonic entities',
        'By forbidding the use of "if...then" with normative predicates',
      ],
      correctIndex: 1,
      correctExplanation:
        'Gibbard models a complete normative/factual state as a world-hyperplan pair ⟨w, p⟩. Just as descriptive sentences exclude sets of possible worlds, normative and mixed sentences exclude ⟨w, p⟩ pairs—allowing standard Boolean/inferential validity without positing non-natural normative facts (though Mark Schroeder later presses the "negation problem" against attitude-based semantics).',
      distractorAnalysis: {
        0: {
          trapName: 'Surrender Error',
          whyTempting: 'Early emotivists briefly toyed with dismissing logic.',
          refutation: 'Gibbard’s entire 2003 framework is built to validate standard inferential logic.',
        },
        2: {
          trapName: 'Realist Shift',
          whyTempting: 'Hyperplan semantics looks structurally identical to possible-world realism.',
          refutation: 'Gibbard remains an expressivist/quasi-realist who interprets hyperplans psychologically as planning states, not realist metaphysics.',
        },
        3: {
          trapName: 'Linguistic Ban Absurdity',
          whyTempting: 'None.',
          refutation: 'Gibbard seeks to explain ordinary conditional normative reasoning, not ban it.',
        },
      },
    },
    {
      id: 'eth-q50',
      number: 50,
      tier: 'Expert',
      topic: 'Normative Uncertainty & Moral Parliament',
      sourceAnchor: 'William MacAskill, Krister Bykvist & Toby Ord, Moral Uncertainty (2020)',
      stem: 'What formal challenge arises when an agent tries to act under "normative uncertainty" (uncertain whether Utilitarianism or Kantianism is true) by maximizing Expected Choiceworthiness across moral theories?',
      options: [
        'Expected choiceworthiness guarantees Kantianism always wins against utilitarianism',
        'Agents are legally prohibited from consulting more than one ethical framework',
        'The Intertheoretic Value Comparison Problem: unlike empirical probabilities over one theory’s outcomes, different moral theories (e.g., cardinal utilitarianism vs. ordinal deontology) lack a shared canonical unit or zero-point for comparing how much choiceworthiness is at stake',
        'Normative uncertainty proves moral error theory is true',
      ],
      correctIndex: 2,
      correctExplanation:
        'Maximizing Expected Choiceworthiness requires cardinal intertheoretic comparisons ("how many Kantian units of wrongness equal 1,000 hedons?"). Without a common scale, theories with unbounded stakes ("fanaticism") or ordinal-only rankings threaten to dominate—prompting MacAskill et al. to explore variance normalization and Borda/voting "moral parliament" rules.',
      distractorAnalysis: {
        0: {
          trapName: 'Bias Reversal',
          whyTempting: 'Absolutist theories often assign infinite disvalue to violations.',
          refutation: 'Fanaticism can favor *either* unbounded absolutism or tiny-probability astronomical utilitarianism (Pascal’s mugging), rather than guaranteeing Kantianism wins.',
        },
        1: {
          trapName: 'Legalism Distractor',
          whyTempting: 'Irrelevant.',
          refutation: 'Normative uncertainty is a foundational problem in decision theory and metaethics, not law.',
        },
        3: {
          trapName: 'Epistemic-Metaphysical Leap',
          whyTempting: 'Disagreement/uncertainty often motivates anti-realism.',
          refutation: 'Moral uncertainty presupposes cognitivism/realism (there is a fact of the matter which theory is right, and we are uncertain about it).',
        },
      },
    },
  ],
};

export default ethics;
