import type { ExamQuestion } from '../../../types/philosophy.ts';
import { SF } from './concepts.ts';

export const addedQuestionsPart2: ExamQuestion[] = [
  // ================= SET IV (Q151 - Q200): 9B, 13I, 15A, 13E =================
  // BASIC (Q151 - Q159)
  {
    id: 'eth-q151',
    number: 151,
    tier: 'Basic',
    subfield: SF.metaethics,
    topic: 'Stevenson’s Persuasive Definitions',
    sourceAnchor: 'Charles L. Stevenson, "The Emotive Meaning of Ethical Terms" (Mind, 1937) & Ethics and Language (1944)',
    stem: 'How did Charles L. Stevenson expand A. J. Ayer’s simple emotivism in *Ethics and Language* (1944)?',
    options: [
      'He abandoned non-cognitivism in favor of Moorean non-natural moral intuition',
      'He reduced moral claims strictly to Benthamite statistical surveys of pleasure',
      'He analyzed moral disagreement into *disagreement in belief* vs. *disagreement in attitude*, showing moral terms blend descriptive and emotive meaning via "persuasive definitions"',
      'He denied moral disagreements ever involve genuine empirical facts',
    ],
    correctIndex: 2,
    correctExplanation:
      'Stevenson observed that calling someone "cultured" or "just" carries both descriptive content and magnetic *emotive* force ("I approve of this; do so as well!"). Hence speakers can agree on all facts (beliefs) yet clash in *attitude*, using persuasive definitions to redirect approval.',
    teachingTakeaway:
      'Stevenson’s dual meaning: ethical claims mix factual *belief* with magnetic *attitude* ("I approve; do so as well!").',
    distractorAnalysis: {
      0: {
        trapName: 'Moorean Reversal',
        whyTempting: 'Both wrote landmark British/analytic metaethics.',
        refutation: 'Stevenson remained an influential *non-cognitivist* critic of Moore’s intuitionism.',
      },
      1: {
        trapName: 'Utilitarian Reduction Error',
        whyTempting: 'Talks about empirical beliefs.',
        refutation: 'Stevenson held moral terms retain irreducible dynamic *emotive* meaning beyond empirical description.',
      },
      3: {
        trapName: 'Fact-Free Caricature',
        whyTempting: 'Ayer emphasized pure emotional venting.',
        refutation: 'Stevenson explicitly stressed *disagreement in belief* routinely triggers moral debate when factual evidence shifts attitudes.',
      },
    },
  },
  {
    id: 'eth-q152',
    number: 152,
    tier: 'Basic',
    subfield: SF.metaethics,
    topic: 'Cognitivism vs. Realism Matrix',
    sourceAnchor: 'J. L. Mackie (1977); Mark van Roojen, Metaethics: A Contemporary Introduction (2015)',
    stem: 'Which metaethical position combines **Moral Cognitivism** (moral sentences express truth-apt beliefs purporting to describe objective facts) with **Anti-Realism** (no such mind-independent moral facts exist)?',
    options: [
        'Cornell Naturalism (Boyd)',
        'Quasi-Realism (Blackburn)',
        'Moral Error Theory (Mackie)',
        'Expressivism (Ayer)',
      ],
    correctIndex: 2,
    correctExplanation:
      'Error Theory sits at the intersection of Cognitivism (moral assertions genuinely aim to state objective truths) and Anti-Realism (there are no objective normative facts to make them true—so positive moral assertions are uniformly false).',
    teachingTakeaway:
      'Cognitivism + Realism = Moral Realism. Cognitivism + Anti-Realism = Error Theory. Non-Cognitivism = Expressivism.',
    distractorAnalysis: {
        0: {
        trapName: 'Realist Mistake',
        whyTempting: 'Boyd is a cognitivist.',
        refutation: 'Cornell Naturalism is robustly *realist*, affirming that moral facts exist as natural homeostatic clusters.',
      },
        1: {
        trapName: 'Quasi-Realist Error',
        whyTempting: 'Blackburn builds truth-talk atop anti-realism.',
        refutation: 'Blackburn starts from *non-cognitivist* attitude-expression rather than false descriptive belief.',
      },
        3: {
        trapName: 'Non-Cognitivist Swap',
        whyTempting: 'Both Ayer and Mackie reject objective moral properties.',
        refutation: 'Ayer denies moral claims are truth-apt assertions (non-cognitivism), whereas Mackie affirms truth-aptness and calls them false.',
      },
      },
  },
  {
    id: 'eth-q153',
    number: 153,
    tier: 'Basic',
    subfield: SF.consequentialism,
    topic: 'Act vs. Rule Utilitarianism Basics',
    sourceAnchor: 'J. J. C. Smart (1956); Richard Brandt (1959)',
    stem: 'In a classic textbook contrast between Act Utilitarianism and Rule Utilitarianism, why might a Rule Utilitarian refuse to frame an innocent suspect even if doing so would prevent a single riot today?',
    options: [
        'Because a moral rule permitting authorities to frame innocents whenever crowds grow restless would, if generally accepted, destroy public trust in justice and produce far worse overall consequences',
        'Because framing an innocent suspect violates Bentham’s *extent* variable automatically in single cases',
        'Because Rule Utilitarianism secretly relies on Kant’s Kingdom of Ends rather than utility',
        'Because Rule Utilitarianism forbids ever considering human happiness',
      ],
    correctIndex: 0,
    correctExplanation:
      'Even if a one-off secret framing seems net-positive on a narrow act calculation, Rule Utilitarianism evaluates acts by the code whose *general social acceptance* maximizes long-term utility—and a rule allowing judicial framing would wreck social security and trust.',
    teachingTakeaway:
      'Rule Utilitarianism tests the *system-wide acceptance utility* of a rule, blocking opportunistic scapegoating.',
    distractorAnalysis: {
        1: {
        trapName: 'Calculus Confusion',
        whyTempting: 'Extent counts people affected.',
        refutation: 'In an act-utilitarian secret-framing thought experiment, the rioters outnumber the single scapegoat in immediate extent.',
      },
        2: {
        trapName: 'Kantian Hybrid Myth',
        whyTempting: 'Rule-following sounds Kantian.',
        refutation: 'Rule Utilitarianism grounds its rules *teleologically* in maximizing welfare, never Kantian pure practical contradiction.',
      },
        3: {
        trapName: 'Anti-Utility Inversion',
        whyTempting: 'Rejects immediate utility trade-off.',
        refutation: 'Rule Utilitarianism evaluates *every* moral rule precisely by long-term impartial utility.',
      },
      },
  },
  {
    id: 'eth-q154',
    number: 154,
    tier: 'Basic',
    subfield: SF.deontology,
    topic: 'Kingdom of Ends Formulation',
    sourceAnchor: 'Immanuel Kant, Groundwork II (Ak. 4:433–436)',
    stem: 'What ideal does Kant’s *Formula of the Kingdom of Ends* articulate in *Groundwork* II?',
    options: [
      'A purely consequentialist bureaucracy maximizing average sensory pleasure',
      'A strict monarchy where citizens passively obey an external legislator without reason',
      'A systematic union of rational beings living under common self-legislated laws, where every member acts simultaneously as sovereign co-legislator and subject while never treating any member merely as a means',
      'An anarchic state of nature free from any shared moral duties',
    ],
    correctIndex: 2,
    correctExplanation:
      'Uniting the Universal Law and Humanity formulas, the Kingdom of Ends imagines a moral commonwealth in which every rational being is an autonomous co-author of universal laws and an inviolable end-in-itself—giving humanity unconditional *dignity* (*Würde*) beyond market *price* (*Preis*).',
    teachingTakeaway:
      'Kant’s Kingdom of Ends: every rational being wears two hats—universal lawmaker and protected end-in-herself (possessing *dignity*, not *price*).',
    distractorAnalysis: {
      0: {
        trapName: 'Utilitarian Bureaucracy Trap',
        whyTempting: 'Mentions a systematic social union.',
        refutation: 'Kant explicitly contrasts unconditional *dignity* (above any equivalent) with utilitarian market *price*.',
      },
      1: {
        trapName: 'Hobbesian Sovereign Swap',
        whyTempting: 'Uses the word "Kingdom" and "sovereign."',
        refutation: 'Kant calls a lone supreme head a *sovereign* only if subject to no needs—yet *every* rational citizen co-legislates autonomously, never passively.',
      },
      3: {
        trapName: 'Anarchic Misreading',
        whyTempting: 'Autonomy sounds anti-law.',
        refutation: 'Autonomy explicitly creates shared universal moral laws binding all members systematically.',
      },
    },
  },
  {
    id: 'eth-q155',
    number: 155,
    tier: 'Basic',
    subfield: SF.deontology,
    topic: 'Hobbesian State of Nature & Foole',
    sourceAnchor: 'Thomas Hobbes, Leviathan (1651, Ch. 13–15)',
    stem: 'In Thomas Hobbes’s *Leviathan* (Ch. 13–15), what motivates rational self-interested agents to leave the State of Nature and institute moral/political covenants?',
    options: [
      'Innate Aristotelian delight in virtuous contemplation for its own sake',
      'Natural Christian charity overriding every concern for bodily survival',
      'Recognition that unrestrained mutual aggression creates a "war of all against all" ("solitary, poor, nasty, brutish, and short")—making mutual peace covenants enforceable by a Sovereign Prudentially rational for self-preservation',
      'Kant’s categorical imperative against false promising',
    ],
    correctIndex: 2,
    correctExplanation:
      'Hobbesian contractarianism starts without prior objective moral duties in nature: desire for commodious living and fear of violent death lead instrumental reason to discover "Laws of Nature" (seek peace, keep covenants—though unenforceable without the Sovereign’s sword!).',
    teachingTakeaway:
      'Hobbes = pure prudential contractarianism: covenants without the sword are "but words" until mutual self-interest empowers an enforcer.',
    distractorAnalysis: {
      0: {
        trapName: 'Aristotelian Inversion',
        whyTempting: 'Aristotle builds politics on natural *zōon politikon* sociability.',
        refutation: 'Hobbes explicitly attacks Aristotle’s natural-sociability model, grounding civil order in fear and competition.',
      },
      1: {
        trapName: 'Altruistic Misreading',
        whyTempting: 'Hobbes cites the Golden Rule as a summary.',
        refutation: 'Hobbes reduces even the Golden Rule to instrumental prudence for self-preservation.',
      },
      3: {
        trapName: 'Kantian Anachronism',
        whyTempting: 'Both value keeping covenants.',
        refutation: 'Hobbes’s "Foole" objection shows keeping promises rests strictly on long-run strategic self-preservation, never categorical non-instrumental duty.',
      },
    },
  },
  {
    id: 'eth-q156',
    number: 156,
    tier: 'Basic',
    subfield: SF.virtue,
    topic: 'Gītā: Svadharma vs. Paradharma',
    sourceAnchor: 'Bhagavad Gītā 3.35 & 18.47',
    stem: 'Why does the *Bhagavad Gītā* (3.35) declare "Better is one’s own *dharma* (*svadharma*), though imperfectly performed, than the *dharma* of another (*paradharma*) well performed"?',
    options: [
        'Because performing someone else’s duty earns superior liberation (*mokṣa*)',
        'Because Krishna commands Arjuna to abandon his duty as a Kṣatriya warrior',
        'Because imitating someone else’s vocation out of fear or vanity alienates an agent from her own psychological constitution and situational moral role, whereas fulfilling *svadharma* without attachment aligns action with cosmic order',
        'Because the Gītā rejects all moral duties in favor of passive sensory pleasure',
      ],
    correctIndex: 2,
    correctExplanation:
      'Arjuna proposes fleeing battle to live as a begging ascetic—adopting another’s vocation (*paradharma*) out of grief-driven confusion. Krishna instructs that authentic moral integrity requires executing one’s own concrete situational duty (*svadharma*) wholeheartedly and unattached (*niṣkāma karma*).',
    teachingTakeaway:
      '*Svadharma* anchors duty in your authentic constitutional/situational role rather than flashy imitation of someone else’s calling.',
    distractorAnalysis: {
        0: {
        trapName: 'Textual Contradiction',
        whyTempting: 'Sounds like excellence matters most.',
        refutation: 'Verse 3.35 explicitly warns *paradharma*—even well-performed—is "fraught with fear/danger" (*bhayāvahaḥ*).',
      },
        1: {
        trapName: 'Opposite Conclusion Error',
        whyTempting: 'Arjuna initially *wants* to drop his bow.',
        refutation: 'Krishna insists Arjuna *fulfill* his Kṣatriya *svadharma* without hatred or greed.',
      },
        3: {
        trapName: 'Hedonist Inversion',
        whyTempting: 'Misreads liberation.',
        refutation: 'The Gītā condemns sense-slave craving (*kāma*) throughout Ch. 2–3.',
      },
      },
  },
  {
    id: 'eth-q157',
    number: 157,
    tier: 'Basic',
    subfield: SF.psychology,
    topic: 'Williams: Corrected Beliefs & Internal Reasons',
    sourceAnchor: 'Bernard Williams, "Internal and External Reasons" (1979/1981)',
    stem: 'In Bernard Williams’s famous "gin and tonic" example, an agent desires gin, holds a glass she falsely thinks contains gin (it actually contains petrol/gasoline), and starts to drink. Under Williams’s *reasons internalism*, does she have a reason to drink from the glass?',
    options: [
        'No—because Williams restricts internal reasons to *sound deliberation* using *true beliefs*: correcting her false belief about the petrol eliminates the deliberative route from her desire for gin to drinking petrol',
        'No—because Williams claims desires play zero role in practical reasons',
        'Yes, because any subjective desire generates an automatic reason regardless of false facts',
        'Yes, because external moral laws compel her to finish her drink',
      ],
    correctIndex: 0,
    correctExplanation:
      'Williams is NOT a naive desire-satisfaction subjectivist: if A wants gin and falsely believes petrol is gin, she has an *explanation* for drinking, NOT an internal *reason* to drink—because sound deliberation corrects factual ignorance and strips false-belief paths from `S`.',
    teachingTakeaway:
      'Gin-vs-petrol rule: Williams’s internal reasons require a *sound, factually corrected* deliberative path from `S`, not blind error!',
    distractorAnalysis: {
        1: {
        trapName: 'Externalist Reversal',
        whyTempting: 'Denies internal reason.',
        refutation: 'Williams’s central thesis is that *all* genuine practical reasons must trace back to `S`.',
      },
        2: {
        trapName: 'Crude Subjectivism Trap',
        whyTempting: 'Internal reasons depend on `S`.',
        refutation: 'Williams specifically invented the petrol case to prove *false beliefs defeat internal reasons*!',
      },
        3: {
        trapName: 'Externalist Absurdity',
        whyTempting: 'Uses "external moral laws."',
        refutation: 'Even moral externalists agree you have zero reason to drink poison by accident.',
      },
      },
  },
  {
    id: 'eth-q158',
    number: 158,
    tier: 'Basic',
    subfield: SF.luck,
    topic: 'Frankfurt’s Counterexample to PAP',
    sourceAnchor: 'Harry Frankfurt, "Alternate Possibilities and Moral Responsibility" (Journal of Philosophy, 1969)',
    stem: 'What philosophical principle does Harry Frankfurt’s "Black and Jones" neurosurgeon thought experiment aim to refute?',
    options: [
        'The Principle of Alternate Possibilities (PAP): "A person is morally responsible for what he has done only if he could have done otherwise"',
        'Bentham’s Principle of Utility',
        'Kant’s Formula of Humanity',
        'Hume’s Guillotine ("No ought from is")',
      ],
    correctIndex: 0,
    correctExplanation:
      'Black monitors Jones’s brain ready to force Jones to shoot Smith *only* if Jones shows signs of deciding not to shoot. Jones decides entirely on his own and shoots Smith, so Black’s device stays completely idle. Jones could *not* have done otherwise, yet he appears wholly responsible—refuting PAP.',
    teachingTakeaway:
      'Idle counterfactual blocker -> zero alternate possibilities -> Jones still fully responsible -> PAP refuted!',
    distractorAnalysis: {
        1: {
        trapName: 'Normative Theory Confusion',
        whyTempting: 'Shooting involves harm.',
        refutation: 'Frankfurt cases test metaphysical conditions of moral *responsibility*, not consequentialist rightness.',
      },
        2: {
        trapName: 'Deontology Swap',
        whyTempting: 'Black treats Jones instrumentally.',
        refutation: 'The target of Frankfurt’s 1969 article is explicitly PAP.',
      },
        3: {
        trapName: 'Metaethics Swap',
        whyTempting: 'Famous named principle.',
        refutation: 'Hume’s Guillotine concerns fact/value logic, unrelated to Frankfurt’s counterfactual blocker.',
      },
      },
  },
  {
    id: 'eth-q159',
    number: 159,
    tier: 'Basic',
    subfield: SF.population,
    topic: 'Parfit’s 14-Year-Old Girl Case',
    sourceAnchor: 'Derek Parfit, Reasons and Persons (1984, Ch. 16, §122)',
    stem: 'In Derek Parfit’s "14-Year-Old Girl" Non-Identity case, why can a person-affecting theorist ("an act is wrong only if it harms someone") NOT easily explain why she ought to wait several years before having a child?',
    options: [
        'Because Parfit believes children born to older parents cannot experience well-being',
        'Because person-affecting theories prohibit all human reproduction altogether',
        'Because waiting doesn’t improve the life of *that specific child*—a different child conceived years later would be born instead, while the first child’s harder life remains well worth living compared with never existing',
        'Because raising a child at age 14 always maximizes average lifetime wealth',
      ],
    correctIndex: 2,
    correctExplanation:
      'If the girl waits until age 24, she gives a *different* child a better start in life—not *this* child, who would simply never exist if she waited. Assuming this child’s life is still worth living, conceiving now doesn’t make *this* child worse off, forcing us to appeal to impersonal or same-number *alternative-child* reasons.',
    teachingTakeaway:
      'Waiting swaps *which* child comes into existence rather than rescuing the first child from a worse fate—exposing Narrow Person-Affecting limits.',
    distractorAnalysis: {
        0: {
        trapName: 'Inverse Misreading',
        whyTempting: 'Scrambles the comparison.',
        refutation: 'The later child enjoys *better* life prospects in Parfit’s setup.',
      },
        1: {
        trapName: 'Antinatalist Confusion',
        whyTempting: 'Non-Identity touches procreative ethics.',
        refutation: 'Person-affecting morality evaluates *welfare relative to non-existence*, not universal antinatalism (Benatar).',
      },
        3: {
        trapName: 'Factual Reversal',
        whyTempting: 'Denies disadvantage.',
        refutation: 'Parfit explicitly stipulates the child born earlier gets a worse start in life than the later child would.',
      },
      },
  },

  // INTERMEDIATE (Q160 - Q172)
  {
    id: 'eth-q160',
    number: 160,
    tier: 'Intermediate',
    subfield: SF.metaethics,
    topic: 'Expressivism vs. Speaker Relativism on Disagreement',
    sourceAnchor: 'C. L. Stevenson (1944); R. M. Hare (1952); Derek Parfit (2011)',
    stem: 'Why do metaethicists routinely cite "the Problem of Lost Disagreement" as a decisive flaw of simple *Speaker Subjectivism* ("X is wrong" = "I disapprove of X")?',
    options: [
        'Because speaker subjectivism equates moral truth with Benthamite pleasure sums',
        'Because if Alice says "I disapprove of capital punishment" and Bob says "I approve of capital punishment," both autobiographical reports can be *simultaneously true*—eliminating any genuine contradiction between them',
        'Because speaker subjectivism forbids anyone from holding negative feelings',
        'Because subjectivists refuse to learn foreign languages',
      ],
    correctIndex: 1,
    correctExplanation:
      'Just as "I like pistachio ice cream" doesn’t contradict "I dislike pistachio ice cream," translating moral claims into *autobiographical reports* of each speaker’s feelings turns moral argument into two people harmlessly describing their own diaries—losing real disagreement.',
    teachingTakeaway:
      'Autobiographical Subjectivism makes "Murder is right" (Alice) and "Murder is wrong" (Bob) *both true*—erasing moral disagreement!',
    distractorAnalysis: {
        0: {
        trapName: 'Utilitarian Swap',
        whyTempting: 'Both mention subjective states.',
        refutation: 'Benthamite utilitarianism demands *impartial universal* aggregation, the opposite of private speaker taste.',
      },
        2: {
        trapName: 'Emotion Denial Error',
        whyTempting: 'Talks about psychology.',
        refutation: 'Subjectivism explicitly builds meaning out of personal feelings.',
      },
        3: {
        trapName: 'Cultural Confusion',
        whyTempting: 'Confuses speaker subjectivism with cultural relativism.',
        refutation: 'Lost Disagreement targets *individual* autobiographical truth-conditions regardless of language.',
      },
      },
  },
  {
    id: 'eth-q161',
    number: 161,
    tier: 'Intermediate',
    subfield: SF.metaethics,
    topic: 'Enoch’s Deliberative Indispensability',
    sourceAnchor: 'David Enoch, Taking Morality Seriously (2011, Ch. 3)',
    stem: 'How does David Enoch answer Gilbert Harman’s *causal-explanatory* challenge against irreducible non-natural normative facts?',
    options: [
        'By reducing normative reasons directly to evolutionary reproductive fitness',
        'By claiming non-natural moral facts emit electromagnetic radiation detectable in cloud chambers',
        'By replacing causal-explanatory indispensability with *deliberative indispensability*: just as scientific realism trusts entities indispensable to explaining observations, practical agents must trust irreducibly normative truths indispensable to genuine deliberation ("What ought I do?")',
        'By conceding moral facts don’t exist and switching to Joyce’s Fictionalism',
      ],
    correctIndex: 2,
    correctExplanation:
      'Harman privileged *explanatory* indispensability ("do moral facts explain physical observations?"). Enoch counters that we engage in *two* rational projects—explaining the world and *deliberating* how to act—and irreducible normative reasons are *deliberatively indispensable* to taking practical choice seriously.',
    teachingTakeaway:
      'Harman asks "Do moral facts explain *physics*?" Enoch asks "Can you genuinely *deliberate* without assuming irreducible reasons?"',
    distractorAnalysis: {
        0: {
        trapName: 'Darwinian Reduction Error',
        whyTempting: 'Enoch answers Street’s Darwinian Dilemma too.',
        refutation: 'Enoch fiercely rejects reducing normativity to evolutionary fitness.',
      },
        1: {
        trapName: 'Empirical Parody',
        whyTempting: 'Echoes Harman’s physicist analogy.',
        refutation: 'Enoch explicitly grants moral facts are *non-causal* and *non-natural*, rejecting causal detection tests.',
      },
        3: {
        trapName: 'Anti-Realist Surrender',
        whyTempting: 'Fictionalists preserve practical talk.',
        refutation: 'Enoch is a leading *Robust Non-Naturalist Realist*, literally titling his book *Taking Morality Seriously*.',
      },
      },
  },
  {
    id: 'eth-q162',
    number: 162,
    tier: 'Intermediate',
    subfield: SF.consequentialism,
    topic: 'Foot’s Rescue I vs. Rescue II',
    sourceAnchor: 'Philippa Foot, "Morality, Action and Outcome" (1984) & "Killing and Letting Die" (1984)',
    stem: 'What contrast does Philippa Foot illuminate by comparing *Rescue I* (speeding along a narrow road to save 5 drowning swimmers, inevitably running over 1 trapped person on the road) with *Rescue II* (steering a boat toward 5 drowning swimmers rather than 1 stranded person)?',
    options: [
        'In Rescue II you merely *allow* 1 stranded person to die while rescuing 5, which is permissible; in Rescue I you actively *originate* a fatal harm (running over 1 on the road) to save 5, which negative rights forbid',
        'In Rescue I running over the trapped person is required because cars move faster than boats',
        'In Rescue II rescuing 5 violates Kant’s Formula of Humanity',
        'Both Rescue I and Rescue II are equally permissible because both trade 1 life to save 5',
      ],
    correctIndex: 0,
    correctExplanation:
      'Foot designs Rescue I vs. Rescue II specifically to isolate *doing vs. allowing* while holding numbers (5 vs. 1), motives, and causal urgency fixed: driving *over* an uninvolved victim initiates a lethal causal sequence (*doing*), whereas failing to reach a distant stranded victim omits aid (*allowing*).',
    teachingTakeaway:
      'Rescue I (run over 1 to reach 5 = forbidden *doing*) vs. Rescue II (sail past 1 to reach 5 = permissible *allowing*) isolates causal origination.',
    distractorAnalysis: {
        1: {
        trapName: 'Urgency Distractor',
        whyTempting: 'Both cases involve racing against drowning tides.',
        refutation: 'Speed doesn’t license running over innocent pedestrians as a means of transit.',
      },
        2: {
        trapName: 'Kantian Overreach',
        whyTempting: 'Leaves 1 person behind.',
        refutation: 'Leaving 1 stranded while saving 5 doesn’t use the 1 as a causal means; both Kantians and Foot permit saving the 5 in Rescue II.',
      },
        3: {
        trapName: 'Consequentialist Flatten',
        whyTempting: 'Outcomes are identical: 5 saved, 1 dead.',
        refutation: 'Foot constructs this pair expressly to *refute* consequentialist parity between doing and allowing.',
      },
      },
  },
  {
    id: 'eth-q163',
    number: 163,
    tier: 'Intermediate',
    subfield: SF.consequentialism,
    topic: 'Motive & Virtue Consequentialism',
    sourceAnchor: 'Robert Merrihew Adams, "Motive Utilitarianism" (Journal of Philosophy, 1976); Julia Driver (2001)',
    stem: 'What paradox does Robert Merrihew Adams uncover with his "Chartres Cathedral" example when contrasting *Act* Utilitarianism against *Motive* Utilitarianism?',
    options: [
        'Julia Driver argues virtues require complete knowledge of utility math at every instant',
        'Even if an act-utilitarian museum curator ought strictly to sell a masterpiece to feed the starving, having a *non-utilitarian artistic devotion* that resists selling masterpieces can be the utility-maximizing *motive* to possess—so the best motives sometimes dispose agents to perform sub-optimal *acts*',
        'Act Utilitarianism and Motive Utilitarianism always endorse identical choices in every possible world',
        'Motive Utilitarianism values aesthetic beauty only when converted into cash donations',
      ],
    correctIndex: 1,
    correctExplanation:
      'Adams shows *Jack* genuinely loves beauty (Chartres Cathedral) for its own sake; that disposition vastly enriches human life overall, even if on a single occasion it moves Jack to enjoy architecture rather than sell every art treasure for famine relief—proving Act and Motive Utilitarianism diverge!',
    teachingTakeaway:
      'Adams’s Motive Utilitarianism: the utility-maximizing character trait isn’t "always calculate act-utility"—so right motives can produce non-maximizing acts!',
    distractorAnalysis: {
        0: {
        trapName: 'Driver Reversal',
        whyTempting: 'Julia Driver authored *Uneasy Virtue* (2001).',
        refutation: 'Driver famously defends consequentialist *virtues of ignorance* (like modesty!), where lack of full self-knowledge actually optimizes good effects.',
      },
        2: {
        trapName: 'Collapse Assumption',
        whyTempting: 'Both evaluate via total utility.',
        refutation: 'Adams specifically invented Motive Utilitarianism to demonstrate *extensional divergence* from Act Utilitarianism.',
      },
        3: {
        trapName: 'Philistine Caricature',
        whyTempting: 'Compares art against cash.',
        refutation: 'Adams stresses aesthetic sensitivity itself yields deep human enjoyment whose existence depends on loving art intrinsically.',
      },
      },
  },
  {
    id: 'eth-q164',
    number: 164,
    tier: 'Intermediate',
    subfield: SF.deontology,
    topic: 'Scanlon’s Transmitter Room (Non-Aggregation)',
    sourceAnchor: 'T. M. Scanlon, What We Owe to Each Other (1998, Ch. 5, p. 235)',
    stem: 'Why does T. M. Scanlon introduce the "Transmitter Room" scenario (Jones is trapped under fallen electrical equipment suffering severe shocks while the World Cup broadcast reaches a billion joyful fans)?',
    options: [
        'To prove contractualism rejects *interpersonal aggregation*: no sum of trivial fifteen-minute entertainment losses across millions of viewers outweighs Jones’s individual severe suffering when compared pairwise',
        'To show sports broadcasts hold greater intrinsic value than bodily safety',
        'To demonstrate Jones consented to electrocution by signing a utility contract',
        'To defend pure Act Utilitarianism whenever audience size exceeds one million',
      ],
    correctIndex: 0,
    correctExplanation:
      'In the Transmitter Room, cutting power pauses the World Cup for fifteen minutes to rescue Jones. Act Utilitarianism seems forced to let Jones endure agony if enough viewers lose mild entertainment; Scanlonian contractualism compares *each individual* viewer’s minor complaint against Jones’s catastrophic complaint pairwise, unconditionally requiring rescue.',
    teachingTakeaway:
      'Transmitter Room defeats utilitarian aggregation: you cannot trade one person’s torture for a billion people’s 15-minute TV interruption!',
    distractorAnalysis: {
        1: {
        trapName: 'Axiological Inversion',
        whyTempting: 'Mentions cultural enjoyment.',
        refutation: 'Scanlon argues millions of small joys *never* combine into one super-claim overriding bodily agony.',
      },
        2: {
        trapName: 'Contractarian Assumption',
        whyTempting: 'Mentions contracts.',
        refutation: 'Jones was an ordinary trapped worker/bystander, never consenting to torture.',
      },
        3: {
        trapName: 'Utilitarian Endorsement Error',
        whyTempting: 'Large numbers sound overwhelming.',
        refutation: 'Scanlon crafted Transmitter Room specifically as a devastating counterexample *against* utilitarian aggregation.',
      },
      },
  },
  {
    id: 'eth-q165',
    number: 165,
    tier: 'Intermediate',
    subfield: SF.deontology,
    topic: 'Tronto’s Four Phases of Care',
    sourceAnchor: 'Joan Tronto, Moral Boundaries: A Political Argument for an Ethic of Care (1993)',
    stem: 'In Joan Tronto’s systematic Care Ethics framework, what are the four ethical elements paired with the four phases of care (*caring about*, *taking care of*, *care-giving*, *care-receiving*)?',
    options: [
        'Hedonic intensity, duration, purity, and extent',
        'Universalizability, impartiality, deterrence, and property protection',
        'Attentiveness, responsibility, competence, and responsiveness',
        'Courage, temperance, justice, and mathematical precision',
      ],
    correctIndex: 2,
    correctExplanation:
      'Tronto maps care across four rigorous moral dimensions: *attentiveness* (noticing unmet needs vs. privileged ignorance), *responsibility* (taking ownership to act), *competence* (actually delivering skilled care rather than sloppy goodwill), and *responsiveness* (checking how the vulnerable recipient actually experiences the care).',
    teachingTakeaway:
      'Tronto’s 4 Care Virtues: Attentiveness (notice) -> Responsibility (step up) -> Competence (execute well) -> Responsiveness (listen back).',
    distractorAnalysis: {
        0: {
        trapName: 'Benthamite Calculus Swap',
        whyTempting: 'Four familiar numbered criteria.',
        refutation: 'Intensity, duration, purity, and extent belong to Bentham’s quantitative hedonism.',
      },
        1: {
        trapName: 'Kantian-Hobbesian Swap',
        whyTempting: 'Standard justice vocabulary.',
        refutation: 'Tronto argues classical justice terms miss hands-on *competence* and vulnerability *responsiveness*.',
      },
        3: {
        trapName: 'Platonic Cardinal Virtues',
        whyTempting: 'Four cardinal traits from *Republic IV*.',
        refutation: 'Plato’s four civic virtues do not correspond to Tronto’s four care phases.',
      },
      },
  },
  {
    id: 'eth-q166',
    number: 166,
    tier: 'Intermediate',
    subfield: SF.virtue,
    topic: 'Stoic Kathēkonta vs. Katorthōmata',
    sourceAnchor: 'Cicero, De Finibus III.58–61; Stobaeus 2.85–97',
    stem: 'In Stoic ethics, what separates an *appropriate action* (*kathēkon*) performed by an ordinary moral learner from a *perfectly right action* (*katorthōma*) performed by a Stoic Sage?',
    options: [
        'Stoics permit non-sages to murder innocents as long as they call it *kathēkon*',
        'There is zero distinction: Stoics deny moral progress (*prokopē*) exists at all',
        'Only a Sage’s *katorthōma* flows from an unshakably virtuous, consistent rational disposition (*diathesis*) aligned with Logos, whereas non-sages perform *kathēkonta* (externally fitting acts like caring for parents) without sage wisdom',
        'A *kathēkon* is always morally wicked, whereas a *katorthōma* pursues wealth and power',
      ],
    correctIndex: 2,
    correctExplanation:
      'Stoics face a puzzle: if virtue is all-or-nothing ("drowning an inch below water"), how can ordinary people act reasonably? They define *kathēkonta* as naturally appropriate duties (tending health, honoring parents, civic service) rationally defensible by anyone, whereas *katorthōmata* are those same duties performed *virtuously* from the Sage’s unshakeable wisdom.',
    teachingTakeaway:
      '*Kathēkon* = what you appropriately do (care for kids, repay debts); *Katorthōma* = doing it from the Sage’s perfected rational harmony.',
    distractorAnalysis: {
        0: {
        trapName: 'Antinomian Caricature',
        whyTempting: 'Stoics sometimes debated radical Cynic conventions.',
        refutation: '*Kathēkonta* literally denote standard reasonable duties to family, justice, and health.',
      },
        1: {
        trapName: 'All-or-Nothing Oversimplification',
        whyTempting: 'Orthodox Stoics say everyone non-sage is "foolish."',
        refutation: 'Chrysippus and Seneca explicitly theorize *prokopē* (moral progress) precisely via practicing *kathēkonta*.',
      },
        3: {
        trapName: 'Moral Inversion',
        whyTempting: 'Contrasts imperfect vs. perfect.',
        refutation: 'Even the Sage performs *kathēkonta*—the difference lies in *internal stability and wisdom*, not wicked external acts.',
      },
      },
  },
  {
    id: 'eth-q167',
    number: 167,
    tier: 'Intermediate',
    subfield: SF.virtue,
    topic: 'Mengzi’s Ox Mountain Metaphor',
    sourceAnchor: 'Mengzi (Mencius) 6A8',
    stem: 'In *Mengzi* 6A8, what does the parable of "Ox Mountain" (once lush with trees, now stripped bare by axes and grazing cattle) illustrate about human evil?',
    options: [
        'That moral cruelty does not prove human nature lacks innate goodness—rather, repeated environmental neglect, harsh social strain, and greedy habits chop down our nascent moral sprouts faster than calm night-air (*yeqi*) can regenerate them',
        'That forestry conservation is the sole duty of Confucian kings',
        'That animals possess superior moral wisdom to human sages',
        'That human beings lack any innate moral tendencies from birth',
      ],
    correctIndex: 0,
    correctExplanation:
      'Responding to opponents who look at cruel, greedy adults and ask "Where is your innate goodness?", Mengzi compares a wicked person to barren Ox Mountain: seeing bare rocks today doesn’t mean the mountain lacked native timber—relentless axes and cattle stripped its peaceful nighttime regrowth (*haoran zhi qi* / *yeqi*).',
    teachingTakeaway:
      'Ox Mountain: seeing barren corruption in adults reflects repeated environmental axes/cattle stripping innate moral sprouts, not an originally barren nature.',
    distractorAnalysis: {
        1: {
        trapName: 'Ecological Literalism',
        whyTempting: 'Talks vividly about trees and grazing.',
        refutation: 'Mengzi uses deforestation strictly as a moral-psychological allegory for eroded human *ren* and *yi*.',
      },
        2: {
        trapName: 'Daoist Inversion',
        whyTempting: 'Zhuangzi praises natural animal life.',
        refutation: 'In Mengzi’s parable, grazing cattle symbolize destructive unruly appetites stripping the mountain’s moral shoots.',
      },
        3: {
        trapName: 'Xunzi Reversal',
        whyTempting: 'Explains adult vice.',
        refutation: 'Xunzi holds human nature lacks innate goodness; Mengzi uses Ox Mountain precisely to *defend* innate goodness against appearances of evil.',
      },
      },
  },
  {
    id: 'eth-q168',
    number: 168,
    tier: 'Intermediate',
    subfield: SF.psychology,
    topic: 'Davidson’s P1-P2-P3 Akrasia Triad',
    sourceAnchor: 'Donald Davidson, "How Is Weakness of the Will Possible?" (1970)',
    stem: 'How does Donald Davidson resolve the apparent contradiction among his three plausible principles explaining *akrasia*: (P1) acting intentionally implies wanting X more than Y; (P2) judging X better implies wanting X more; and (P3) agents intentionally act against their better judgment?',
    options: [
        'By rejecting P3 and agreeing with Socrates that akrasia never occurs',
        'By claiming human desires cannot cause physical bodily motion',
        'By defining weakness of will strictly as subconscious sleepwalking',
        'By distinguishing a *conditional* "all-things-considered" judgment (`pf(x > y, r)`: better *given all relevant evidence r*) from an *unconditional* all-out judgment (`x > y` *sans phrase*)—so P2 connects only *unconditional* judgment to wanting/action, letting akrasia break between `pf` and `sans phrase`',
      ],
    correctIndex: 3,
    correctExplanation:
      'Davidson shows P1–P3 don’t form a logical contradiction once "better" is disambiguated: in akrasia, the agent forms a *relational* judgment ("Relative to my entire evidence, going to sleep is better than eating dessert"), yet fails to follow his Principle of Continence, instead firing an *unconditional* judgment favoring dessert!',
    teachingTakeaway:
      'Davidson’s logical seam: conditional judgment (`better given all evidence`) ≠ unconditional judgment (`simply best -> act!`).',
    distractorAnalysis: {
        0: {
        trapName: 'Socratic Surrender',
        whyTempting: 'Many theorists drop P3.',
        refutation: 'Davidson explicitly affirms P1, P2, AND P3 as all jointly true once properly disambiguated!',
      },
        1: {
        trapName: 'Anti-Causalism Error',
        whyTempting: 'Ryle/Wittgenstein followers doubted mental causation.',
        refutation: 'Davidson ("Actions, Reasons, and Causes") famously *vindicated* reasons as causes.',
      },
        2: {
        trapName: 'Unconscious Sleepwalking Myth',
        whyTempting: 'Aristotle compared akrasia to sleep.',
        refutation: 'Davidson insists akratic action is *fully intentional*, conscious action, never literal sleepwalking.',
      },
      },
  },
  {
    id: 'eth-q169',
    number: 169,
    tier: 'Intermediate',
    subfield: SF.psychology,
    topic: 'Anscombe’s Directions of Fit',
    sourceAnchor: 'G. E. M. Anscombe, Intention (1957, §32); Michael Smith (1994)',
    stem: 'What moral-psychological distinction does Elizabeth Anscombe’s famous comparison between a *detective’s written list* and a *shopper’s grocery list* illustrate?',
    options: [
      'The difference between *mind-to-world direction of fit* (beliefs must update to match the world if items don’t align) and *world-to-mind direction of fit* (desires/intentions aim to make the world match the list)',
      'The difference between legal criminal law and civil tort liability',
      'Why utilitarian calculations require supermarket receipts',
      'Why beliefs automatically motivate action without any desire',
    ],
    correctIndex: 0,
    correctExplanation:
      'Anscombe notes if the shopper buys pork instead of butter, the mistake lies in the *performance* (action didn’t match intention—world-to-mind fit); if the shadowing detective writes "pork" when the shopper bought butter, the mistake lies in the *record* (belief failed to match world—mind-to-world fit).',
    teachingTakeaway:
      'Detective list = Belief (fix the list if wrong); Shopper list = Desire/Intention (fix the cart if wrong).',
    distractorAnalysis: {
      1: {
        trapName: 'Legal Misreading',
        whyTempting: 'Detects crime vs. commerce.',
        refutation: 'Anscombe’s example illuminates philosophy of mind and practical reason, not jurisprudence.',
      },
      2: {
        trapName: 'Economic Literalism',
        whyTempting: 'Mentions grocery shopping.',
        refutation: 'The grocery list models structural intentionality, not utilitarian budgeting.',
      },
      3: {
        trapName: 'Anti-Humean Inversion',
        whyTempting: 'Michael Smith uses Anscombe’s test.',
        refutation: 'Anscombe’s split explains why Humeans insist beliefs (detective) and desires (shopper) play *opposite* directional roles!',
      },
    },
  },
  {
    id: 'eth-q170',
    number: 170,
    tier: 'Intermediate',
    subfield: SF.luck,
    topic: 'Constitutive & Causal Moral Luck',
    sourceAnchor: 'Thomas Nagel, "Moral Luck" (1979)',
    stem: 'According to Thomas Nagel, why does extending the Control Principle ("blame only for what is in your control") from *Resultant* luck to *Constitutive* and *Causal* luck threaten to make moral agency vanish completely?',
    options: [
        'Because Nagel holds legal courts should double penalties for genetic bad temperaments',
        'Because constitutive luck applies solely to artistic talent and never moral character',
        'Because once we strip away outcomes (resultant), opportunities faced (circumstantial), genetic/temperamental makeup (constitutive), and antecedent causal history (causal), nothing remains inside the bare autonomous "self" except a *dimensionless point*',
        'Because Nagel argues genetics strictly proves libertarian free will holds',
      ],
    correctIndex: 2,
    correctExplanation:
      'People often try purifying blame by focusing solely on *intention*—escaping resultant and circumstantial luck. Nagel warns you cannot stop there: *who we are* (irritable vs. calm, brave vs. timid) and every past environmental/causal influence lie outside our ultimate self-creation, eroding moral agency down to zero.',
    teachingTakeaway:
      'Stop at Resultant luck? What about tests (Circumstantial), temperament (Constitutive), and causes (Causal)? Stripping all luck shrinks the moral self to a dimensionless dot!',
    distractorAnalysis: {
        0: {
        trapName: 'Harsh Retribution Error',
        whyTempting: 'Focuses on punishment.',
        refutation: 'Nagel explores the *philosophical paradox* tearing our intuitive Control Principle against everyday reactive judgment, not harsher sentencing.',
      },
        1: {
        trapName: 'Williams Confusion',
        whyTempting: 'Williams’s Gauguin focuses on artistic genius.',
        refutation: 'Nagel explicitly includes moral traits (greed, envy, cowardice, patience) under constitutive luck.',
      },
        3: {
        trapName: 'Libertarian Inversion',
        whyTempting: 'Control resembles libertarianism.',
        refutation: 'Nagel argues even *libertarian* gaps can’t explain self-creation of antecedent dispositions—leaving the paradox unresolved.',
      },
      },
  },
  {
    id: 'eth-q171',
    number: 171,
    tier: 'Intermediate',
    subfield: SF.population,
    topic: 'Egyptology Objection to Average Utilitarianism',
    sourceAnchor: 'Derek Parfit, Reasons and Persons (1984, Ch. 17, §143); Henry Sidgwick (1907)',
    stem: 'What absurd implication does Derek Parfit highlight with his "Egyptology Objection" against replacing Total Utilitarianism with *Average* Utilitarianism?',
    options: [
      'Whether it is morally right or wrong to conceive a happy child today depends bizarrely on how happy ancient Egyptians (or distant uncontacted galaxies) happened to be—because adding a happy person at +80 lowers the cosmic average if ancient/distant average was +90!',
      'Average Utilitarianism requires building monuments for future generations',
      'Average Utilitarianism collapses immediately into the Repugnant Conclusion',
      'Egyptians never practiced agriculture or family planning',
    ],
    correctIndex: 0,
    correctExplanation:
      'Under Average Utilitarianism (sum of well-being divided by total number of lives ever lived), deciding whether to have a happy child at quality +80 turns absurdly on computing the cosmic historical mean across all deceased Egyptians or distant planets—if they averaged +90, adding a genuinely thriving +80 child makes the universe *worse*!',
    teachingTakeaway:
      'Egyptology Objection: Average Utilitarianism lets long-dead strangers’ happiness dictate whether creating a genuinely happy new child makes the world worse!',
    distractorAnalysis: {
      1: {
        trapName: 'Literal Historical Pun',
        whyTempting: 'Named "Egyptology."',
        refutation: 'Parfit chose "Egyptology" because under Average Utilitarianism couples would literally need archaeologists to estimate ancient Egyptians’ welfare before family planning!',
      },
      2: {
        trapName: 'Repugnant Mix-Up',
        whyTempting: 'Both are population paradoxes.',
        refutation: 'Average Utilitarianism specifically *avoids* the Repugnant Conclusion—creating *Egyptology* and *Sadistic Addition* instead.',
      },
      3: {
        trapName: 'Empirical Diversion',
        whyTempting: 'Mentions history.',
        refutation: 'Egyptology is purely an axiological dependence objection to averaging over variable population sizes.',
      },
    },
  },
  {
    id: 'eth-q172',
    number: 172,
    tier: 'Intermediate',
    subfield: SF.population,
    topic: 'Wide Person-Affecting Principles',
    sourceAnchor: 'Derek Parfit, Reasons and Persons (1984, Ch. 16 & Ch. 18)',
    stem: 'How does Derek Parfit’s *Same-Number Quality Claim* (Principle Q) bypass the Non-Identity Problem in cases like Depletion where the *same number* of future people will exist either way?',
    options: [
        'By declaring non-existent people actually suffer inside an immaterial limbo',
        'By demanding society maximize total population size to infinity',
        'By forbidding any reproductive planning across generations',
        'By claiming that if in two outcomes the *same number* of people live, it is worse if those who live are worse off (have lower quality of life) than those who *would* have lived—even if *different* individuals occupy the two futures',
      ],
    correctIndex: 3,
    correctExplanation:
      'Because Depletion vs. Conservation hold *population size fixed* (Say 10 billion people in 2200), Parfit proposes Principle Q ("Same-Number Quality Claim"): even when Policy A creates different individuals than Policy B, Outcome A is worse if A’s population enjoys lower well-being than B’s would—avoiding narrow identity tracking.',
    teachingTakeaway:
      'Principle Q (Same-Number Quality Claim): when population sizes match, compare *well-being achieved* across cohorts regardless of *who* gets conceived.',
    distractorAnalysis: {
        0: {
        trapName: 'Possible-People Metaphysics Error',
        whyTempting: 'Compares actual vs. possible lives.',
        refutation: 'Parfit explicitly rejects claiming unconceived possible people sit waiting to be harmed.',
      },
        1: {
        trapName: 'Total-Number Confusion',
        whyTempting: 'Total Utilitarianism scales size.',
        refutation: 'Principle Q specifically applies to *Same-Number* comparisons—leaving Variable-Number choices vulnerable to Mere Addition!',
      },
        2: {
        trapName: 'Procreative Ban Trap',
        whyTempting: 'Talks about conception.',
        refutation: 'Principle Q guides sustainable energy and social choices without banning reproduction.',
      },
      },
  },

  // ADVANCED (Q173 - Q187)
  {
    id: 'eth-q173',
    number: 173,
    tier: 'Advanced',
    subfield: SF.metaethics,
    topic: 'Korsgaard’s Practical Identity & Reflective Endorsement',
    sourceAnchor: 'Christine Korsgaard, The Sources of Normativity (1996, Lecture 3–4)',
    stem: 'In *The Sources of Normativity*, how does Christine Korsgaard bridge personal "practical identities" (parent, teacher, citizen) to universal moral obligations toward *humanity as such*?',
    options: [
        'Because biological evolution hardwired universal sympathy into DNA',
        'Because Hobbesian fear of death forces every practical identity into egoistic compliance',
        'Because any particular practical identity gives reasons only conditionally—yet you *must* value your own capacity to adopt and endorse practical identities ("humanity as a reflective citizen"), which logically commits you to valuing rational humanity in every other person as well',
        'Because she accepts G. E. Moore’s non-natural platonic intuition of "good"',
      ],
    correctIndex: 2,
    correctExplanation:
      'Korsgaard argues reflective self-consciousness forces us to act under some description under which we value ourselves (practical identity). Even if you shed specific roles, one identity remains inescapable: being a reflective being needing reasons—requiring valuing humanity in yourself and, via Wittgensteinian *publicity of reasons*, in all rational agents.',
    teachingTakeaway:
      'Specific identities are optional; your identity as a *reason-needing human agent* is inescapable—grounding moral respect via public reasons.',
    distractorAnalysis: {
        0: {
        trapName: 'Naturalistic Reduction',
        whyTempting: 'Mentions human nature.',
        refutation: 'Korsgaard distinguishes *normative* reflective endorsement sharply from mere biological evolutionary compulsion.',
      },
        1: {
        trapName: 'Hobbesian Swap',
        whyTempting: 'Lecture 1 covers Hobbes and Pufendorf.',
        refutation: 'Korsgaard invokes Hobbes precisely as a failed voluntarist foil before defending Kantian autonomy.',
      },
        3: {
        trapName: 'Substantive Realist Swap',
        whyTempting: 'Both defend moral objectivity.',
        refutation: 'Korsgaard explicitly attacks Moorean/Nagelian "substantive realism" in Lecture 1, championing *procedural constructivism*.',
      },
      },
  },
  {
    id: 'eth-q174',
    number: 174,
    tier: 'Advanced',
    subfield: SF.metaethics,
    topic: 'Railton’s Reformative Naturalism',
    sourceAnchor: 'Peter Railton, "Moral Realism" (Philosophical Review, 1986)',
    stem: 'How does Peter Railton construct a naturalistic, revisionist reduction of *non-moral individual good* ("what is good for A") and *moral rightness* ("social rationality")?',
    options: [
        'He equates moral rightness purely with whatever actual untrained people happen to crave right now',
        'He endorses non-cognitivist expressivism denying moral propositions have truth conditions',
        'He invokes irreducible Moorean non-natural properties',
        'He identifies what is good for A with what A’s *idealized, fully informed, instrumentally rational self (A+)* would want A actually to want—and grounds moral rightness in an ideal *social point of view* balancing everyone’s non-moral interests equally',
      ],
    correctIndex: 3,
    correctExplanation:
      'Railton’s *reductive* naturalism defines A’s objective interest via A+’s informed desires ("wants A to want"), preserving objectivity against ignorance/depression; he then defines moral rightness via an impersonal social-rationality feedback standard ("what would be approved from a social point of view giving equal weight to all affected").',
    teachingTakeaway:
      'Railton’s `A+ -> A` ideal-advisor reduction makes value naturalistic *and* objective (correcting A’s ignorance!), unlike crude desire satisfaction.',
    distractorAnalysis: {
        0: {
        trapName: 'Crude Subjectivism Trap',
        whyTempting: 'Builds on desires.',
        refutation: 'Railton explicitly uses idealization (`A+` having full factual knowledge) to reject crude actual-desire satisfaction.',
      },
        1: {
        trapName: 'Expressivist Swap',
        whyTempting: 'Explains motivation.',
        refutation: 'Railton is a canonical *Moral Realist* (defending synthetic reductive naturalism alongside Cornell realists).',
      },
        2: {
        trapName: 'Non-Naturalist Error',
        whyTempting: 'Uses objective normative language.',
        refutation: 'Railton rejects Moorean non-naturalism explicitly, offering *reductive* naturalistic truth-makers.',
      },
      },
  },
  {
    id: 'eth-q175',
    number: 175,
    tier: 'Advanced',
    subfield: SF.consequentialism,
    topic: 'Howard-Snyder on Doing vs. Allowing',
    sourceAnchor: 'Frances Howard-Snyder, "Doing vs. Allowing Harm" (SEP); Philippa Foot (1984); Jonathan Bennett (1995)',
    stem: 'Why did Jonathan Bennett and Shelley Kagan challenge traditional causal-action accounts of *doing vs. allowing* using cases like "pushing away a boulder vs. not catching a falling boulder" or "unplugging a respirator vs. not turning it on"?',
    options: [
      'Because physical movement alone fails to separate doing from allowing: *holding* a button down to keep life-support running and then *lifting your finger* involves physical motion yet structurally resembles *allowing* nature to take its course unless baseline moral entitlements are already assumed',
      'Because Bennett proved physical motion violates conservation of energy',
      'Because Kagan holds unplugging a dying patient is always strictly identical to active murder',
      'Because Foot denied moral rights play any role in doing vs. allowing',
    ],
    correctIndex: 0,
    correctExplanation:
      'Bennett notes if you unplug someone’s ventilator vs. fail to turn on a reset switch at noon, both can involve tiny finger movements—forcing defenders (like Quinn, Foot, and Fiona Woollard) to track *causal sequence origination/sustenance* and *background entitlement baselines* rather than simplistic "movement = doing, stillness = allowing."',
    teachingTakeaway:
      'Movement ≠ Doing: flipping off a switch you’re temporarily holding can count as *withdrawing aid* rather than initiating a lethal assault!',
    distractorAnalysis: {
      1: {
        trapName: 'Physics Nonsense',
        whyTempting: 'Mentions motion.',
        refutation: 'Bennett’s argument analyzes causal/counterfactual action structure, never physics.',
      },
      2: {
        trapName: 'Kagan Verdict Inversion',
        whyTempting: 'Kagan critiques the *intrinsic* moral weight of doing/allowing in *The Limits of Morality*.',
        refutation: 'Kagan argues neither unplugging nor failing to aid carries magical deontological immunity when outcomes diverge—not that unplugging equals murder.',
      },
      3: {
        trapName: 'Foot Caricature',
        whyTempting: 'Simplifies Foot (1984).',
        refutation: 'Foot explicitly distinguishes *originating/sustaining* harmful sequences and *removing barriers* alongside patient entitlements.',
      },
    },
  },
  {
    id: 'eth-q176',
    number: 176,
    tier: 'Advanced',
    subfield: SF.consequentialism,
    topic: 'Mulgan’s Critique of Satisficing',
    sourceAnchor: 'Tim Mulgan, The Demands of Consequentialism (2001, Ch. 5); Ben Bradley (2006)',
    stem: 'What decisive counterexample do Tim Mulgan and Ben Bradley raise against Michael Slote’s Satisficing Consequentialism?',
    options: [
        'Slote’s theory permits breaking promises solely to increase personal wealth',
        'Satisficing entails that whenever an agent can either save 100 people or save 99 people at *zero extra personal cost*, saving 99 is inexplicably *permissible*—condoning gratuitous, pointless failure to prevent avoidable suffering',
        'Satisficing requires every citizen to sacrifice 100% of personal income to charity',
        'Satisficing collapses mathematically into Scanlonian contractualism',
      ],
    correctIndex: 1,
    correctExplanation:
      'When two options impose identical effort/cost on you (pressing Button A saves 100, pressing Button B saves 99—both "good enough"!), Slote’s pure satisficing must say choosing Button B is permissible. Mulgan and Bradley argue refusing to prevent an extra death for *zero cost* is plain wrongdoing, showing we actually want *demandingness limits*, not gratuitous sub-optimization.',
    teachingTakeaway:
      'Gratuitous Less-Good Objection: if saving 100 vs. 99 costs you *nothing extra*, why on earth should letting 1 extra person die be "good enough"?',
    distractorAnalysis: {
        0: {
        trapName: 'Egoism Misreading',
        whyTempting: 'Permits personal comfort.',
        refutation: 'Satisficing demands reaching an impartial sufficiency bar, never pure selfish convenience.',
      },
        2: {
        trapName: 'Maximizing Inversion',
        whyTempting: 'Describes the problem Slote tried to solve.',
        refutation: 'Satisficing *relaxes* maximization—Mulgan attacks it from the opposite side for permitting *gratuitous* harm!',
      },
        3: {
        trapName: 'Theory Mashup',
        whyTempting: 'Both soften maximization.',
        refutation: 'Satisficing remains strictly outcome-based, sharing zero mechanics with Scanlonian reasonable rejectability.',
      },
      },
  },
  {
    id: 'eth-q177',
    number: 177,
    tier: 'Advanced',
    subfield: SF.deontology,
    topic: 'O’Neill on Kantian Maxims & Coercion/Deception',
    sourceAnchor: 'Onora O’Neill, Constructions of Reason (1989, Ch. 5–6)',
    stem: 'How does Onora O’Neill defend Kant’s Formula of Universal Law and Formula of Humanity against Hegel’s "empty formalism" charge using *coercion* and *deception*?',
    options: [
      'By demonstrating any maxim of universalized coercion or deception destroys the very rational consent/communication conditions required for its *own* success—generating determinate negative duties without needing a full historical property code first',
      'By dropping Kant’s Universal Law altogether and replacing it with Benthamite utility',
      'By conceding Hegel is completely right and abandoning Kantian ethics',
      'By restricting universalizability strictly to commercial tax law',
    ],
    correctIndex: 0,
    correctExplanation:
      'O’Neill shows you don’t need arbitrary social assumptions to see why universalized coercion/deception fails: a victim coerced or deceived cannot *in principle* share the agent’s maxim or give genuine consent, making the maxim self-defeating as a universalizable law for rational agents.',
    teachingTakeaway:
      'O’Neill’s answer to Hegel: coercion and deception aren’t empty—universalizing them literally destroys the possibility of mutual rational agency!',
    distractorAnalysis: {
      1: {
        trapName: 'Utilitarian Swap',
        whyTempting: 'Utilitarians dislike lying too.',
        refutation: 'O’Neill builds a flagship *Kantian constructivist* account explicitly opposing utilitarianism.',
      },
      2: {
        trapName: 'Surrender Misreading',
        whyTempting: 'Engages Hegel seriously.',
        refutation: 'O’Neill’s *Constructions of Reason* defends Kantian universalizability *against* Hegel’s §135 critique.',
      },
      3: {
        trapName: 'Narrow Legalism Error',
        whyTempting: 'Contracts feature in examples.',
        refutation: 'O’Neill applies Kantian anti-deception/coercion broadly to global famine justice, bioethics, and personal ethics.',
      },
    },
  },
  {
    id: 'eth-q178',
    number: 178,
    tier: 'Advanced',
    subfield: SF.deontology,
    topic: 'Rawls vs. Scanlon on Contract Structure',
    sourceAnchor: 'John Rawls, A Theory of Justice (1971); T. M. Scanlon, "Contractualism and Utilitarianism" (1982)',
    stem: 'What structural feature separates T. M. Scanlon’s contractualism from John Rawls’s "Original Position" behind a Veil of Ignorance?',
    options: [
      'Rawls places self-interested choosers behind an epistemic Veil of Ignorance (blocking knowledge of who they are, risking maximin/utilitarian choice disputes), whereas Scanlon’s contractors *know* their identities and are directly motivated by finding principles *no one could reasonably reject*',
      'Rawls rejects political equality completely while Scanlon defends monarchy',
      'Scanlon uses a thicker Veil of Ignorance hiding even scientific laws',
      'Rawls’s Original Position applies exclusively to non-human animal ethics',
    ],
    correctIndex: 0,
    correctExplanation:
      'Rawls generates impartiality artificially by stripping choosers of knowledge of their class, talents, and psychology behind a Veil of Ignorance—allowing them to choose rationally for self-interest. Scanlon removes the veil and instead builds moral motivation directly into the parties: mutual justifiability among fully informed equals.',
    teachingTakeaway:
      'Rawls = self-interested choice *under ignorance* (Veil); Scanlon = morally motivated justification *with full self-knowledge* (no Veil!).',
    distractorAnalysis: {
      1: {
        trapName: 'Political Caricature',
        whyTempting: 'Contrasts major thinkers.',
        refutation: 'Both Rawls and Scanlon are egalitarian liberals; the difference lies in *contractor psychology and epistemic veil*, not monarchy.',
      },
      2: {
        trapName: 'Veil Inversion',
        whyTempting: 'Assumes Scanlon copies Rawls’s veil.',
        refutation: 'Scanlon deliberately *eliminates* the Veil of Ignorance so agents compare concrete personal standpoints directly.',
      },
      3: {
        trapName: 'Domain Inversion',
        whyTempting: 'Rawls admits animals lie outside his strict contract of reciprocity.',
        refutation: 'Rawls’s Original Position explicitly designs the basic justice structure of human constitutional democracy.',
      },
    },
  },
  {
    id: 'eth-q179',
    number: 179,
    tier: 'Advanced',
    subfield: SF.virtue,
    topic: 'Aristotle on Philautia (Self-Love)',
    sourceAnchor: 'Aristotle, Nicomachean Ethics IX.4 & IX.8 (1168a28–1169b2)',
    stem: 'In *Nicomachean Ethics* IX.8, how does Aristotle reconcile condemning selfish egoism with praising the virtuous person as the greatest *lover of self* (*philautos*)?',
    options: [
        'He agrees with Callicles that exploiting the weak maximizes true self-love',
        'He distinguishes *vulgar self-love* (grasping wealth, honors, and bodily pleasures at others’ expense) from *noble self-love* (gratifying the highest rational part of oneself by choosing fine, noble acts—including dying for friends/polis so one gains *to kalon*)',
        'He rejects friendship completely in Book IX as incompatible with eudaimonia',
        'He urges citizens to steal public treasury funds whenever undetected',
      ],
    correctIndex: 1,
    correctExplanation:
      'Aristotle transforms "selfishness": people who grab money and sensual pleasures gratify their *lower appetitive* part and actually harm themselves; the truly virtuous person loves her *rational nous* most of all, awarding herself the supreme prize—nobility (*to kalon*)—even while yielding wealth or life for friends!',
    teachingTakeaway:
      'Vulgar *philautia* hoards money/pleasure; Noble *philautia* claims the supreme moral prize (*to kalon*) even through heroic self-sacrifice.',
    distractorAnalysis: {
        0: {
        trapName: 'Callicles Confusion',
        whyTempting: 'Both discuss self-assertion.',
        refutation: 'Callicles champions appetitive pleonexia, the exact opposite of Aristotle’s rational *philautia*.',
      },
        2: {
        trapName: 'Solitary Contemplation Overread',
        whyTempting: 'Book X praises contemplative *theōria*.',
        refutation: 'NE IX.9 expressly argues even the happiest human *needs* friends because humans are social/political by nature.',
      },
        3: {
        trapName: 'Vulgar Egoism Swap',
        whyTempting: 'Confuses Aristotle’s two senses of self-love.',
        refutation: 'Hoarding wealth is precisely the *vulgar* self-love Aristotle condemns.',
      },
      },
  },
  {
    id: 'eth-q180',
    number: 180,
    tier: 'Advanced',
    subfield: SF.virtue,
    topic: 'Zhuangzi on Conventional Moralism',
    sourceAnchor: 'Zhuangzi, Inner Chapters (Ch. 2 Qiwulun & Ch. 3 Yangshengzhu / Cook Ding)',
    stem: 'Why does the Daoist *Zhuangzi* (e.g., Cook Ding’s ox-carving and the critique of Confucian *shi/fei* distinctions) remain skeptical of rigid moralistic codes like Confucian *li* and Mohist *yi*?',
    options: [
        'Because Daoism promotes Benthamite utilitarian calculation',
        'Because rigid verbal moral binaries (*shi/fei*—"this is right, that is wrong") impose artificial partial perspectives onto fluid reality, blinding agents to spontaneous responsive skill (*wu-wei* / *zi-ran*) tuned to each concrete situation’s grain',
        'Because Zhuangzi endorses violent tyranny and ruthless legalist manipulation',
        'Because Zhuangzi argues language accurately mirrors eternal Platonic moral Forms',
      ],
    correctIndex: 1,
    correctExplanation:
      'Zhuangzi mocks Confucians and Mohists endlessly shouting "Right!" and "Wrong!" from narrow perspectives (*chengxin*, the "made-up mind"): like Cook Ding whose knife glides effortlessly through natural crevices for nineteen years without hacking bone, ethical responsiveness requires emptying rigid dogma to attune to living circumstance.',
    teachingTakeaway:
      'Zhuangzi isn’t immoral—he critiques rigid *shi/fei* moralizing dogmas for hacking blindly at bone instead of gliding through reality’s natural crevices (*wu-wei*).',
    distractorAnalysis: {
        0: {
        trapName: 'Calculation Error',
        whyTempting: 'Cook Ding avoids wasting knives.',
        refutation: 'Mohists were China’s proto-utilitarians; Zhuangzi explicitly attacks calculating utility-preachers for stifling natural spontaneity.',
      },
        2: {
        trapName: 'Legalist Fabrication',
        whyTempting: 'Anti-Confucianism in China suggests Legalism.',
        refutation: 'Daoism opposes coercive Legalist tyranny just as fiercely as stiff Confucian ritualism.',
      },
        3: {
        trapName: 'Platonic Inversion',
        whyTempting: 'Mentions language and reality.',
        refutation: 'Zhuangzi Ch. 2 highlights linguistic *perspectivism* and flux, rejecting eternal fixed semantic categories.',
      },
      },
  },
  {
    id: 'eth-q181',
    number: 181,
    tier: 'Advanced',
    subfield: SF.psychology,
    topic: 'Frankfurt’s Decisive Commitment vs. Wholeheartedness',
    sourceAnchor: 'Harry Frankfurt, "Identification and Wholeheartedness" (1987) & "The Faintest Passion" (1992)',
    stem: 'How did Harry Frankfurt refine his theory of *identification* in "Identification and Wholeheartedness" (1987) to block the infinite regress of needing 3rd- and 4th-order volitions?',
    options: [
        'He introduced *wholeheartedness* (decisive satisfaction): an agent identifies decisively with a desire when no internal ambivalence or desire to revise that alignment remains—making higher-order assent *satisfied* rather than requiring endless extra desires',
        'He appealed to Kantian non-empirical noumenal causation',
        'He declared free will impossible in deterministic worlds',
        'He dropped second-order desires completely and returned to animal first-order impulses',
      ],
    correctIndex: 0,
    correctExplanation:
      'Pressed by Gary Watson on infinite regress ("why stop at level 2?"), Frankfurt shifted from endlessly stacking desires to *satisfaction / wholeheartedness*: a state of psychic non-resistance and settled endorsement where no conflicting evaluative push motivates rethinking the volition.',
    teachingTakeaway:
      'Frankfurt’s regress stopper: *Wholeheartedness* = absence of active ambivalence/desire to change your alignment, NOT an infinite tower of 3rd/4th-order desires.',
    distractorAnalysis: {
        1: {
        trapName: 'Libertarian / Kantian Swap',
        whyTempting: 'Seeks deep authority.',
        refutation: 'Frankfurt remains a thoroughgoing naturalist compatibilist rejecting noumenal causation.',
      },
        2: {
        trapName: 'Incompatibilist Inversion',
        whyTempting: 'Watson critiques compatibilist hierarchies.',
        refutation: 'Frankfurt consistently defended compatibilism about freedom of the will and moral responsibility.',
      },
        3: {
        trapName: 'Wanton Retreat',
        whyTempting: 'Simplifies hierarchy.',
        refutation: 'Frankfurt retained second-order volitions as the hallmark of personhood while fixing the regress anchor.',
      },
      },
  },
  {
    id: 'eth-q182',
    number: 182,
    tier: 'Advanced',
    subfield: SF.psychology,
    topic: 'Greene’s Dual-Process Model & Personal Force',
    sourceAnchor: 'Joshua Greene et al., "An fMRI Investigation of Emotional Engagement in Moral Judgment" (Science, 2001; Cognition, 2009)',
    stem: 'In Joshua Greene’s empirical trolley studies, what two causal factors in Footbridge (unlike Bystander at the Switch) most powerfully activate fast emotional alarm and drive non-utilitarian rejections?',
    options: [
        'Whether the trolley carries cargo vs. passengers',
        'Conscious Kantian calculations inside the prefrontal cortex driving Footbridge rejection',
        'Harm delivered as a *means* (rather than side effect) combined with *personal physical force* (direct muscular contact pushing the victim rather than remote mechanical switches)',
        'Whether the victims speak English vs. Latin',
      ],
    correctIndex: 2,
    correctExplanation:
      'Greene (2009, Cushman/Young/Hauser collaborations) teased apart *intention-as-means* from *personal force* using remote trapdoor Footbridge variants: maximum deontological rejection occurs when *both* harm-as-means AND direct physical personal force converge—firing emotional alarm (System 1) faster than utilitarian cognitive-control override (DLPFC).',
    teachingTakeaway:
      'Greene’s empirical trigger: Means-use + Personal Force = System 1 emotional alarm -> deontological rejection.',
    distractorAnalysis: {
        0: {
        trapName: 'Silly Detail Trap',
        whyTempting: 'Uses trolley setting.',
        refutation: 'Both scenarios pit 1 human life against 5 human lives.',
      },
        1: {
        trapName: 'Brain-Region Inversion',
        whyTempting: 'Mentions prefrontal cortex.',
        refutation: 'In Greene’s fMRI data, abstract cognitive control (DLPFC) correlates with *utilitarian* endorsement, whereas *Footbridge* refusal correlates with vmPFC/amygdala emotional activation!',
      },
        3: {
        trapName: 'Irrelevant Demographic Variable',
        whyTempting: 'Social biases exist.',
        refutation: 'Greene’s classic trolley variables isolate *means-vs-side-effect* and *personal force*, not language.',
      },
      },
  },
  {
    id: 'eth-q183',
    number: 183,
    tier: 'Advanced',
    subfield: SF.luck,
    topic: 'McKenna vs. Mele on Pereboom’s Four Cases',
    sourceAnchor: 'Derk Pereboom (2001); Michael McKenna (2008); Alfred Mele (2006)',
    stem: 'In debates over Derk Pereboom’s Four-Case Manipulation Argument (comparing remote neuroscientific control of Plum in Case 1 down to ordinary determinism in Case 4), how do *hard-line* compatibilists (Michael McKenna) differ from *soft-line* compatibilists (Alfred Mele)?',
    options: [
        'Both agree Case 1 Plum is completely innocent AND Case 4 Plum is completely guilty without any explanation',
        'Hard-liners reject Frankfurt’s idle-chip cases altogether',
        '*Soft-liners* argue there IS a relevant agential difference between Case 1 manipulation and Case 4 determinism (e.g., covert value-bypassing), whereas *hard-liners* concede no difference exists—and bite the bullet that Case 1 Plum IS morally responsible if he meets full compatibilist rationality!',
        'Soft-liners embrace hard incompatibilism, while hard-liners embrace libertarian indeterminism',
      ],
    correctIndex: 2,
    correctExplanation:
      'McKenna draws the decisive distinction: *soft-line* replies (like Mele’s *Free Will and Luck* historical condition) try to spot a flaw in Case 1 missing from Case 4 (e.g., Plum’s values were implanted *bypassing* critical faculties); *hard-line* replies accept parity across all four cases and bravely defend responsibility even in Case 1!',
    teachingTakeaway:
      'Soft-line = find a hidden crack between Manipulation (Case 1) and Determinism (Case 4); Hard-line = admit Case 1 = Case 4 and affirm guilt in both!',
    distractorAnalysis: {
        0: {
        trapName: 'Contradiction Trap',
        whyTempting: 'Captures naive intuition.',
        refutation: 'The whole point of Pereboom’s 4-Case challenge is proving you *cannot* hold Case 1 innocent and Case 4 guilty without identifying a relevant difference.',
      },
        1: {
        trapName: 'Frankfurt Inversion',
        whyTempting: 'Mixes arguments.',
        refutation: 'Compatibilist hard-liners (like McKenna) generally *endorse* Frankfurt-style actual-sequence compatibilism.',
      },
        3: {
        trapName: 'Incompatibilist Misattribution',
        whyTempting: '"Hard-line" sounds like "Hard Determinism."',
        refutation: 'Both hard-line and soft-line labels classify *compatibilist* defense strategies against Pereboom!',
      },
      },
  },
  {
    id: 'eth-q184',
    number: 184,
    tier: 'Advanced',
    subfield: SF.luck,
    topic: 'Wallace’s Reflective Blame vs. Hypocrisy',
    sourceAnchor: 'R. Jay Wallace, "Hypocrisy, Moral Address, and the Equal Standing of Persons" (Philosophy & Public Affairs, 2010)',
    stem: 'According to R. Jay Wallace, what deepest moral wrong explains why a hypocrite loses standing to blame—and why does hypocritical blame remain obnoxious even when its factual accusation is true?',
    options: [
        'Hypocrisy is strictly a violation of formal deductive logic',
        'Wallace argues hypocrites retain full legitimate moral standing as long as they shout loudly',
        'Hypocrisy undermines the *equality of persons*: the hypocrite expects her target to accept moral accountability and care about her interests while covertly exempting *herself* from the very same mutual standard',
        'Hypocrisy makes the past bad action disappear morally',
      ],
    correctIndex: 2,
    correctExplanation:
      'Wallace locates the moral poison of hypocrisy in *moral asymmetry*: blaming presupposes caring about the equality of rational participants in moral community, yet the hypocritical blamer treats her own compliance as optional while demanding compliance from others—an arrogant assertion of unequal moral privilege.',
    teachingTakeaway:
      'Wallace on Hypocrisy: blaming demands equal moral accountability while secretly grabbing an illegal personal exemption.',
    distractorAnalysis: {
        0: {
        trapName: 'Pure Logic Error',
        whyTempting: 'Self-contradiction sounds logical.',
        refutation: 'Wallace argues hypocritical blame isn’t merely inconsistent—it is an interpersonal *moral wrong* denying equal standing.',
      },
        1: {
        trapName: 'Direct Contradiction',
        whyTempting: 'Contradicts title.',
        refutation: 'Wallace explicitly develops an egalitarian *explanation* of why hypocrisy undermines standing.',
      },
        3: {
        trapName: 'Exoneration Fallacy',
        whyTempting: 'Hypocrites get dismissed.',
        refutation: 'Wallace stresses the target *remains guilty*; hypocrisy corrupts the *blamer’s interpersonal posture*, not the past act.',
      },
      },
  },
  {
    id: 'eth-q185',
    number: 185,
    tier: 'Advanced',
    subfield: SF.population,
    topic: 'Boonin’s Non-Identity Bullet-Biting',
    sourceAnchor: 'David Boonin, The Non-Identity Problem and the Ethics of Future People (2014)',
    stem: 'What provocative conclusion does David Boonin reach after testing five standard attempts to condemn Non-Identity acts (like Wilma conceiving a disabled child now rather than waiting two months to conceive a different healthy child)?',
    options: [
      'He rejects every attempt to solve Non-Identity and bites the bullet—defending the "Implausible Conclusion" that such choices are actually morally permissible because nobody is harmed or wronged',
      'He proves Parfit’s Non-Identity argument contains an elementary arithmetic mistake',
      'He adopts Average Utilitarianism as a flawless universal solution',
      'He argues non-existent future children hold legal property titles prior to conception',
    ],
    correctIndex: 0,
    correctExplanation:
      'In a tour de force of rigorous counterarguments, Boonin rejects impersonal totalism (Repugnant Conclusion!), wide person-affecting repairs, non-comparative harm (Harman/Shiffrin), and rights-without-victims—concluding honestly that if our core person-affecting premise stands, Wilma’s choice simply isn’t wrong!',
    teachingTakeaway:
      'Boonin’s heroic stance: every attempted Non-Identity "rescue" breaks another deeply held moral conviction—so accept that harmless identity-fixing acts aren’t wrong!',
    distractorAnalysis: {
      1: {
        trapName: 'Logical Error Fabrication',
        whyTempting: 'Attacks Parfit’s puzzle.',
        refutation: 'Boonin *endorses* the exact structure of Parfit’s Non-Identity premises—precisely why he bites the bullet on its conclusion!',
      },
      2: {
        trapName: 'Average Swap',
        whyTempting: 'Average is a population rule.',
        refutation: 'Boonin rejects *all* impersonal population rules including Average Utilitarianism.',
      },
      3: {
        trapName: 'Metaphysical Absurdity',
        whyTempting: 'Mentions pre-conception rights.',
        refutation: 'Boonin explicitly argues unconceived possibilities possess zero rights prior to existing.',
      },
    },
  },
  {
    id: 'eth-q186',
    number: 186,
    tier: 'Advanced',
    subfield: SF.population,
    topic: 'Sinnott-Armstrong vs. Hiller on Climate Duties',
    sourceAnchor: 'Walter Sinnott-Armstrong, "It’s Not My Fault: Global Warming and Individual Moral Obligations" (2005); Avram Hiller (2011)',
    stem: 'How does Avram Hiller respond to Walter Sinnott-Armstrong’s skeptical argument that taking an unnecessary Sunday joyride in a gas-guzzling SUV causes zero individual climate harm?',
    options: [
        'Hiller argues individual SUVs emit zero carbon dioxide',
        'Hiller appeals exclusively to Confucian filial piety toward ancestors',
        'Hiller calculates that even a single drive adds tiny expected climate harm across billions of people—producing a strictly positive expected harm comparable to tiny risks we already forbid (akin to firing a shotgun wildly with tiny odds of hitting someone)',
        'Hiller concedes Sunday joyrides cause zero expected harm and claims only governments ever hold climate duties',
      ],
    correctIndex: 2,
    correctExplanation:
      'Sinnott-Armstrong argued no single Sunday drive alters climate disasters by itself, so individual obligation targets only political activism. Hiller (and John Broome in *Climate Matters*) replies via *expected harm*: summing tiny marginal temperature/sea-level probabilities across billions of vulnerable lives yields non-trivial expected harm comparable to reckless driving!',
    teachingTakeaway:
      'Sinnott-Armstrong: single drive = imperceptible causal drop -> political duty only. Hiller/Broome: tiny probability × billions of victims = real individual expected harm!',
    distractorAnalysis: {
        0: {
        trapName: 'Factual Denial Error',
        whyTempting: 'Mentions emissions.',
        refutation: 'Both philosophers agree on physical CO2 emissions while disputing moral causality.',
      },
        1: {
        trapName: 'Tradition Swap',
        whyTempting: 'Confucianism values ancestors.',
        refutation: 'Hiller’s 2011 reply uses formal analytic expected-harm risk ethics, not Confucian rites.',
      },
        3: {
        trapName: 'Sinnott-Armstrong Confusion',
        whyTempting: 'Summarizes Sinnott-Armstrong’s *own* view!',
        refutation: 'The question asks how *Hiller responds* to refute Sinnott-Armstrong’s individual-innocence claim.',
      },
      },
  },
  {
    id: 'eth-q187',
    number: 187,
    tier: 'Advanced',
    subfield: SF.metaethics,
    topic: 'Jackson’s Moral Functionalism',
    sourceAnchor: 'Frank Jackson, From Metaphysics to Ethics (1998, Ch. 5–6)',
    stem: 'How does Frank Jackson’s *Moral Functionalism* (or "Network Analysis") attempt to vindicate **Analytic Naturalism** against Moore’s Open Question Argument?',
    options: [
      'By identifying moral terms with whichever descriptive natural properties satisfy our mature "folk morality" conceptual network (after reflective equilibrium)—arguing Moore’s Open Question merely shows the analytic functional definition is rich and holistic rather than a single crude synonym',
      'By denying moral terms refer to natural properties altogether',
      'By endorsing Ayer’s non-cognitive emotivism',
      'By arguing supervenience is logically false',
    ],
    correctIndex: 0,
    correctExplanation:
      'Unlike Cornell *synthetic* naturalists (who reject conceptual analysis), Jackson defends *analytic* functionalism: once mature folk morality settles all descriptive role-connections ("right acts promote welfare, merit praise..."), we can Ramsey-sentence out the moral words and prove moral properties *must* be identical to natural disjunctions via supervenience!',
    teachingTakeaway:
      'Jackson’s Moral Functionalism: moral properties = whatever natural properties fill the mature folk-morality role-network—making naturalism analytic!',
    distractorAnalysis: {
      1: {
        trapName: 'Non-Naturalist Reversal',
        whyTempting: 'Both use conceptual analysis.',
        refutation: 'Jackson expressly champions *analytic naturalism* against non-naturalism.',
      },
      2: {
        trapName: 'Expressivist Swap',
        whyTempting: 'Both discuss folk moral discourse.',
        refutation: 'Jackson is a firm cognitivist naturalist deploying Ramsey sentences.',
      },
      3: {
        trapName: 'Supervenience Inversion',
        whyTempting: 'Jackson’s proof hinges on supervenience.',
        refutation: 'Jackson uses *a priori* moral supervenience as his central premise proving moral-natural identity!',
      },
    },
  },

  // EXPERT (Q188 - Q200)
  {
    id: 'eth-q188',
    number: 188,
    tier: 'Expert',
    subfield: SF.metaethics,
    topic: 'Dreier’s Explanation Test & Minimalism',
    sourceAnchor: 'Jamie Dreier, "Metaethics and the Problem of Creeping Minimalism" (2004)',
    stem: 'Given that both Simon Blackburn’s Quasi-Realist and Derek Parfit’s Quietist Realist assert "It is true that cruelty is wrong," what *explanation-order* test does Jamie Dreier propose to distinguish them?',
    options: [
        'Check whether either theorist uses the word "truth" in English',
        'Test whether either theorist supports Benthamite utilitarianism',
        'Ask what explains *making* an ordinary moral judgment ("Alice judges cruelty wrong"): Quasi-realists explain the judgment entirely without invoking moral properties doing representation-tracking work (attitudes all the way down), whereas Realists hold the representation tracks/is about the moral fact/property itself',
        'Ask how many syllables appear in the speaker’s sentence',
      ],
    correctIndex: 2,
    correctExplanation:
      'Dreier notes minimalism strips "true," "fact," and "property" of metaphysical weight, erasing old demarcations. Only the *Explanation Test* separates the camps: in explaining *why* an agent holds belief `B(P)` (the psychological-semantic content), does `P`’s normative property figure in explaining the representational content (Realism), or do purely non-representational motivating attitudes explain it (Expressivism)?',
    teachingTakeaway:
      'Dreier’s Explanation Test defeats Creeping Minimalism: check whether *non-cognitive attitudes* or *represented normative properties* do the semantic explaining!',
    distractorAnalysis: {
        0: {
        trapName: 'Truth-Predicate Trap',
        whyTempting: 'Old expressivists avoided calling moral claims "true."',
        refutation: 'Quasi-realists gladly embrace minimalist truth-talk, rendering truth-word usage useless as a separator.',
      },
        1: {
        trapName: 'Normative Swap',
        whyTempting: 'Conflates first-order with second-order.',
        refutation: 'Metaethical realism vs. quasi-realism is completely orthogonal to utilitarianism vs. deontology.',
      },
        3: {
        trapName: 'Syntax Parody',
        whyTempting: 'Sounds absurd.',
        refutation: 'Surface linguistics look identical—which is precisely why Dreier turns to *explanatory architecture*.',
      },
      },
  },
  {
    id: 'eth-q189',
    number: 189,
    tier: 'Expert',
    subfield: SF.metaethics,
    topic: 'Schroeder’s "Being For" & Negation Solution',
    sourceAnchor: 'Mark Schroeder, Being For: Evaluating the Semantic Program of Expressivism (2008)',
    stem: 'In *Being For*, how does Mark Schroeder show expressivists might finally solve the Frege-Geach Negation Problem—and what catastrophic *new* problem does his solution uncover?',
    options: [
      'By treating every predicate ("wrong," "not wrong," even descriptive sentences!) as expressing one single general attitude—*being for* blaming—shifting negation inside the *content* of being for ("being for *not blaming*"), which succeeds logically only by forcing expressivism into an awkward unified *expressivist semantics for ordinary factual sentences too*',
      'By dropping conditional sentences from English moral debate',
      'By conceding Mackie’s Error Theory is analytically true',
      'By adopting Cornell causal-reference semantics',
    ],
    correctIndex: 0,
    correctExplanation:
      'Schroeder demonstrates that if "wrong" simply means *for blaming* and "not wrong" means *for not blaming* (shifting negation inside a single uniform *being for* attitude), `P` and `~P` finally count as genuinely logically inconsistent (*biforcated attitude inconsistency*)! Yet extending that machinery across mixed descriptive-moral sentences ("Grass is green and murder is wrong") forces awkward holistic semantics for *ordinary beliefs* too.',
    teachingTakeaway:
      'Schroeder’s *Being For* solves simple negation by putting "not" inside a uniform attitude—at the cost of reworking *ordinary descriptive semantics*!',
    distractorAnalysis: {
      1: {
        trapName: 'Language Pruning Myth',
        whyTempting: 'Expressivism fails conditionals.',
        refutation: 'Schroeder tries to *build* full compositional expressivist semantics covering conditionals and negations.',
      },
      2: {
        trapName: 'Error Theory Swap',
        whyTempting: 'Critiques expressivism.',
        refutation: 'Error theorists retain classical cognitivist truth-semantics, never Schroeder’s *being-for* framework.',
      },
      3: {
        trapName: 'Naturalist Swap',
        whyTempting: 'Schroeder later defended naturalistic relationalism (*Slaves of the Passions*).',
        refutation: 'In *Being For* (2008), he specifically tests the internal limits of *expressivist* non-cognitive semantics.',
      },
    },
  },
  {
    id: 'eth-q190',
    number: 190,
    tier: 'Expert',
    subfield: SF.consequentialism,
    topic: 'Moral Uncertainty: Borda vs. Variance Normalization',
    sourceAnchor: 'William MacAskill, Krister Bykvist & Toby Ord, Moral Uncertainty (2020, Ch. 4–6)',
    stem: 'Why do MacAskill, Bykvist, and Ord propose *Variance Normalization* for cardinal theories and the *Borda Rule* for ordinal/incomparable theories in Moral Uncertainty?',
    options: [
        'Because variance normalization guarantees every moral theory always agrees on every trolley case',
        'Because Borda voting is strictly a Benthamite hedonic formula',
        'Because cardinal moral theories prohibit multiplying probabilities by values',
        'Because without normalization, whichever cardinal theory happens to use arbitrarily larger utility units—or assigns unbounded galactic payoffs—would automatically dominate expected choiceworthiness; meanwhile *ordinal* theories (like pure Kantian rankings) lack interval ratios altogether, requiring ranked voting (Borda)',
      ],
    correctIndex: 3,
    correctExplanation:
      'Since cardinal utility scales are arbitrary up to affine transformations (scaling Bentham’s utiles by ×1,000,000 shouldn’t grant Utilitarianism 1,000,000× more vote weight!), MacAskill et al. equalize each theory’s *variance across options in a choice situation* (or broad option-space), and invoke social-choice *Borda scores* when theories yield strictly ordinal rankings.',
    teachingTakeaway:
      'Affine scale-freedom requires *variance normalization* for cardinal ethics, while scale-less ordinal ethics fall back on *Borda ranked-choice voting*.',
    distractorAnalysis: {
        0: {
        trapName: 'Magical Convergence Myth',
        whyTempting: 'Tries to unify ethics.',
        refutation: 'Normalization yields a *compromise decision procedure* under persistent disagreement, not consensus on truth.',
      },
        1: {
        trapName: 'Bentham Swap',
        whyTempting: 'Both use numbers.',
        refutation: 'Borda count originates in Jean-Charles de Borda’s 18th-century ranked *voting theory*, adapted by MacAskill to social-choice ethics.',
      },
        2: {
        trapName: 'Probability Ban Error',
        whyTempting: 'Reverses ordinal vs. cardinal.',
        refutation: 'Only *purely ordinal* theories lack ratio/interval scales for expected value multiplication; *cardinal* theories multiply probabilities seamlessly.',
      },
      },
  },
  {
    id: 'eth-q191',
    number: 191,
    tier: 'Expert',
    subfield: SF.consequentialism,
    topic: 'Kagan’s Critique of Moderate Deontology',
    sourceAnchor: 'Shelly Kagan, The Limits of Morality (1989, Ch. 1–3)',
    stem: 'In *The Limits of Morality*, what foundational burden does Shelly Kagan press against everyday "moderate" commonsense morality (endorsing both agent-centered *options* to favor oneself and *constraints* against killing 1 to save 5)?',
    options: [
      'Both *options* (giving extra weight to your own life) and *constraints* (refusing to harm 1 even when doing so prevents greater overall harm) require principled *deontic explanations*—because from an objective impartial standpoint, *pro tanto* reasons naturally favor promoting the best overall consequences unless decisively blocked',
      'Kagan proves moderate morality is identical to Benthamite hedonism',
      'Kagan endorses infinite absolute rights against minor inconveniences',
      'Kagan relies solely on Divine Command Theory to defend agent-centered constraints',
    ],
    correctIndex: 0,
    correctExplanation:
      'Rather than assuming utilitarianism by fiat, Kagan treats *pro tanto reason to promote the good* as commonsense bedrock—forcing moderate deontologists to explain *both* why you may refuse massive altruistic sacrifice (options) *and* why killing 1 to prevent 5 killings stays barred (constraints), arguing standard defenses (doing/allowing, intended/foreseen) fail under scrutiny.',
    teachingTakeaway:
      'Kagan’s challenge: commonsense "moderation" needs two separate defenses—why *costs to you* shield inaction (options) AND why *constraints* bar minimal-harm rescue!',
    distractorAnalysis: {
      1: {
        trapName: 'Identity Error',
        whyTempting: 'Kagan defends consequentialist conclusions.',
        refutation: 'Kagan explicitly highlights how sharply commonsense moderate intuitions *clash* with consequentialism.',
      },
      2: {
        trapName: 'Absolutist Reversal',
        whyTempting: 'Mentions constraints.',
        refutation: 'Kagan systematically *dismantles* deontological constraints in *The Limits of Morality*!',
      },
      3: {
        trapName: 'Theological Fabrication',
        whyTempting: 'Constraints need grounding.',
        refutation: 'Kagan operates wholly within secular analytic moral philosophy.',
      },
    },
  },
  {
    id: 'eth-q192',
    number: 192,
    tier: 'Expert',
    subfield: SF.deontology,
    topic: 'Parfit’s Climbing the Same Mountain (Triple Theory)',
    sourceAnchor: 'Derek Parfit, On What Matters Vol. I (2011, Ch. 15–17)',
    stem: 'How does Derek Parfit synthesize Kantianism, Scanlonian Contractualism, and Rule Consequentialism into his famous "Triple Theory" in *On What Matters*?',
    options: [
        'He excludes impartiality entirely from moral deliberation',
        'He proves an act is wrong iff disallowed by *optimific principles* (Rule Consequentialism) whose universal acceptance everyone could rationally will (revised Kantianism) and nobody could reasonably reject (Contractualism)—arguing all three traditions converge once flaws like Kant’s egoistic-universalization gap are repaired',
        'He argues Act Utilitarianism is the only surviving ethical theory and Kant was completely wrong',
        'He rejects moral realism in favor of Mackie’s Error Theory',
      ],
    correctIndex: 1,
    correctExplanation:
      'After testing Kant’s multiple formulations, Parfit discards non-starters (like egoistic "any rational agent could want X") and arrives at his **Kant-Contractualist Formula**, proving the principles everyone could rationally will as universal laws coincide with *optimific* Rule Consequentialist principles and principles nobody can reasonably reject!',
    teachingTakeaway:
      'Parfit’s Triple Theory formula: Wrong = forbidden by optimific (Rule) principles that all could rationally will (Kant) and none could reasonably reject (Scanlon).',
    distractorAnalysis: {
        0: {
        trapName: 'Partialist Reversal',
        whyTempting: 'Mentions rational will.',
        refutation: 'All three legs of Parfit’s Triple Theory rely on *impartial* universalizability and public justification.',
      },
        2: {
        trapName: 'Act-Utilitarian Reduction',
        whyTempting: 'Parfit had consequentialist roots.',
        refutation: 'Parfit deliberately uses *Rule Consequentialism*—NOT Act Utilitarianism—specifically because Act Utilitarianism fails to converge with Kant and Scanlon!',
      },
        3: {
        trapName: 'Error Theory Swap',
        whyTempting: 'Vol. II covers metaethics.',
        refutation: 'Parfit mounts a towering defense of *Non-Naturalist Normative Realism* in Vol. II.',
      },
      },
  },
  {
    id: 'eth-q193',
    number: 193,
    tier: 'Expert',
    subfield: SF.deontology,
    topic: 'Scanlonian Contractualism & Non-Human Animals',
    sourceAnchor: 'T. M. Scanlon, What We Owe to Each Other (1998, Ch. 5, §2 "Trustees")',
    stem: 'Because animals cannot enter rational moral deliberation or reject principles themselves, how does T. M. Scanlon accommodate moral duties not to torture non-human animals inside *What We Owe to Each Other*?',
    options: [
        'By collapsing contractualism into Benthamite Act Utilitarianism',
        'By proposing *trustees* (human moral agents representing the experiential interests of sentient non-human animals in rejecting principles permitting gratuitous cruelty)—while candidly noting narrow "what we owe to each other" interpersonal morality sits inside a wider realm of value including non-rational sentience',
        'By granting animals zero moral protection whatsoever against wanton torture',
        'By arguing animals fluently formulate linguistic objections in human courts',
      ],
    correctIndex: 1,
    correctExplanation:
      'Scanlon frankly acknowledges that narrow contractualism ("mutual justifiability among rational moral agents") covers strictly beings capable of rational justification—yet suggests human *trustees* can legitimately lodge objections on behalf of sentient pain-bearers, while separating *narrow wrongness ("what we owe to each other")* from broader moral cruelty.',
    teachingTakeaway:
      'Scanlon’s Animal Strategy: Trustees object for sentient beings’ pain, while separating interpersonal "wronging" from wider *broader morality* against cruelty.',
    distractorAnalysis: {
        0: {
        trapName: 'Utilitarian Collapse',
        whyTempting: 'Cites sentience.',
        refutation: 'Scanlon protects animals without endorsing interpersonal utilitarian aggregation.',
      },
        2: {
        trapName: 'Cartesian Cruelty Caricature',
        whyTempting: 'Contract theories often struggle with animals.',
        refutation: 'Scanlon explicitly insists torturing animals is seriously wrong and addresses it directly in Ch. 5.',
      },
        3: {
        trapName: 'Rational-Agent Overclaim',
        whyTempting: 'Korsgaard upgrades animal status.',
        refutation: 'Scanlon explicitly holds animals *cannot* understand or advance justificatory arguments themselves—hence requiring *trustees*.',
      },
      },
  },
  {
    id: 'eth-q194',
    number: 194,
    tier: 'Expert',
    subfield: SF.virtue,
    topic: 'Doris’s Local Traits vs. Aristotelian Phronēsis',
    sourceAnchor: 'John Doris, Lack of Character (2002); Julia Annas, Intelligent Virtue (2011)',
    stem: 'How does Julia Annas’s *Intelligent Virtue* ("virtue as a practical skill / *technē*") diagnose why situationist psychology experiments fail to undermine Aristotelian virtue theory?',
    options: [
        'Because Annas denies Aristotle ever cared about practical deliberation',
        'Because Annas accepts Doris’s "local traits" and rejects global virtue completely',
        'Because Annas reduces virtue strictly to memorizing Benthamite equations',
        'Just as an expert pianist’s skill adapts fluidly to unfamiliar acoustics and audiences rather than operating like a blind mechanical reflex, genuine virtue requires *engaged practical intelligence* (`phronēsis`) rather than robotic repetition of shallow behavioral defaults',
      ],
    correctIndex: 3,
    correctExplanation:
      'Annas compares virtue to mastering a complex skill (*technē*): beginners freeze or get thrown off by minor distractions (like hurried time-pressure or finding a dime!), whereas a skilled practitioner actively *reads* why an anomaly matters and sustains holistic responsiveness—meaning Doris only measured *unskilled novices*, not integrated virtue.',
    teachingTakeaway:
      'Virtue as *technē* (skill): lab nudges trip up novices precisely because virtue isn’t an automatic habit-reflex—it’s intelligent situational mastery.',
    distractorAnalysis: {
        0: {
        trapName: 'Anti-Reason Error',
        whyTempting: 'Habit sounds unthinking.',
        refutation: 'Annas stresses Aristotelian habituation is *never* mindless routine—it inherently develops discerning *reason-giving* (*logos*).',
      },
        1: {
        trapName: 'Doris Capitulation',
        whyTempting: 'Both discuss psychology.',
        refutation: 'Annas vigorously refutes Doris’s global-trait skepticism.',
      },
        2: {
        trapName: 'Utilitarian Swap',
        whyTempting: 'Skill aims at outcomes.',
        refutation: 'Annas sharply separates Aristotelian *eudaimonia* and skill-analogy from utilitarian maximization.',
      },
      },
  },
  {
    id: 'eth-q195',
    number: 195,
    tier: 'Expert',
    subfield: SF.virtue,
    topic: 'McDowell’s Virtue as Perceptual Sensitivity',
    sourceAnchor: 'John McDowell, "Virtue and Reason" (The Monist, 1979)',
    stem: 'What radical claim does John McDowell defend in "Virtue and Reason" regarding how a virtuous agent *perceives* moral requirements compared with a mere continent (*enkratēs*) agent?',
    options: [
      'For the genuinely virtuous agent, recognizing a situation’s moral demand *silences* competing tempting considerations completely (they cease counting as reasons at all), whereas for the continent person temptations merely get *outweighed*',
      'Virtuous agents calculate probabilities silently before perceiving human pain',
      'Virtue ethics must reduce every moral sensitivity to a formal deductive axiom system',
      'Virtuous agents never experience compassion or emotional perception',
    ],
    correctIndex: 0,
    correctExplanation:
      'McDowell rejects the "rules + desire" two-factor model: virtue is a unified *perceptual capacity* ("sensitivity to requirements"). In the courageous or temperate person, seeing what nobility requires doesn’t simply *outscore* selfish pleasure in a cost-benefit sum—it *silences* selfish temptation as an ineligible non-reason!',
    teachingTakeaway:
      'McDowell’s *Silencing*: virtue doesn’t just *outweigh* greedy temptations—true ethical perception *silences* them completely!',
    distractorAnalysis: {
      1: {
        trapName: 'Algorithmic Error',
        whyTempting: 'Suggests careful reasoning.',
        refutation: 'McDowell explicitly attacks "codifiability" (assuming moral wisdom can be captured in an algorithmic rulebook).',
      },
      2: {
        trapName: 'Codifiability Trap',
        whyTempting: 'Sounds rigorous.',
        refutation: 'McDowell’s *uncodifiability thesis* (via Wittgensteinian rule-following) is the exact centerpiece opposing algorithmic ethics!',
      },
      3: {
        trapName: 'Stoic Coldness Myth',
        whyTempting: 'Silencing sounds emotionless.',
        refutation: 'McDowell insists affective attunement is *part of* seeing moral salience aright.',
      },
    },
  },
  {
    id: 'eth-q196',
    number: 196,
    tier: 'Expert',
    subfield: SF.psychology,
    topic: 'Bratman’s Planning Agency & Self-Governance',
    sourceAnchor: 'Michael Bratman, Intention, Plans, and Practical Reason (1987) & Structures of Agency (2007)',
    stem: 'How does Michael Bratman extend Harry Frankfurt’s hierarchical model to explain *cross-temporal self-governance* and weakness of will without positing mysterious Cartesian homunculi?',
    options: [
      'Through *self-governing policies*: higher-order plans governing which desires we treat as *reason-giving* across time—preserving cross-temporal agential unity and explaining why resolute agents don’t continuously re-open settled intentions whenever fleeting temptation strikes',
      'By eliminating future-directed intentions in favor of isolated present-instant impulses',
      'By proving libertarian quantum indeterminacy inside the prefrontal cortex',
      'By reducing all intentions directly to passive empirical predictions',
    ],
    correctIndex: 0,
    correctExplanation:
      'Bratman’s Planning Theory shows humans aren’t time-slice maximizers: we adopt future-directed plans and higher-order *self-governing policies* ("treat health over sugar cravings as my normative standard") that bind our future deliberative frames and confer agential authority across time.',
    teachingTakeaway:
      'Bratman solves Frankfurt’s authority gap *temporally*: higher-order *self-governing policies* knit time-slices into one coherent planning agent.',
    distractorAnalysis: {
      1: {
        trapName: 'Time-Slice Inversion',
        whyTempting: 'Contrast with Humean snapshot choice.',
        refutation: 'Bratman explicitly *refutes* time-slice reduction by showing cross-temporal plans carry distinct non-reducible rational stability norms.',
      },
      2: {
        trapName: 'Quantum Fabrication',
        whyTempting: 'Discusses self-governance.',
        refutation: 'Bratman’s theory is wholly naturalistic and compatible with causal determinism.',
      },
      3: {
        trapName: 'Cognitivist Reduction Error',
        whyTempting: 'Velleman explores belief-like intention.',
        refutation: 'Bratman famously argues intentions are *distinctive practical attitudes* (not merely beliefs about what you’ll do).',
      },
    },
  },
  {
    id: 'eth-q197',
    number: 197,
    tier: 'Expert',
    subfield: SF.luck,
    topic: 'Pereboom vs. Nelkin on Blame & Luck',
    sourceAnchor: 'Dana Nelkin, Making Sense of Freedom and Responsibility (2011) & "Moral Luck" (SEP)',
    stem: 'How do *libertarian* or *compatibilist* defenders of moral luck (e.g., Michael Zimmerman vs. Dana Nelkin / Susan Wolf) split over whether *resultant moral luck* alters moral blameworthiness?',
    options: [
      'Skeptics/Kantians (Zimmerman, Enoch-Marmor) hold *resultant* luck (hitting the child vs. lamppost) changes *legal* liability or regret without changing *moral blameworthiness*; defenders (Michael Moore, Susan Wolf) argue outcomes genuinely realize or fail to realize moral worth, or that our responsibility practices properly track real-world consequences',
      'Every philosopher agrees drunk drivers who hit lampposts deserve identical prison terms to drunk drivers who kill children',
      'Nelkin proves *constitutive* luck is purely an illusion because humans choose their own genetics prior to birth',
      'Susan Wolf denies emotional attitudes like regret have any place in moral life',
    ],
    correctIndex: 0,
    correctExplanation:
      'Moral luck debates divide over whether *resultant* outcomes change moral blameworthiness (Zimmerman/Nagel say no: reckless will is identical; legal punishment differs only for deterrence/expression) or whether agency genuinely spills into external consequences (Moore, Wolf’s "virtue of taking responsibility").',
    teachingTakeaway:
      'Luck split: Internalists (Zimmerman) say identical reckless wills bear identical moral blame; Outcome-realists (Moore/Wolf) say owning real-world consequences matters.',
    distractorAnalysis: {
      1: {
        trapName: 'Legal Conflation',
        whyTempting: 'Assumes law = pure moral blame.',
        refutation: 'Even theorists denying *moral* resultant luck routinely accept pragmatic legal disparities (deterrence, proof, victim closure).',
      },
      2: {
        trapName: 'Self-Creation Absurdity',
        whyTempting: 'Addresses constitutive luck.',
        refutation: 'Nelkin recognizes nobody chooses their genes; she defends *asymmetry* in rational abilities rather than *causa sui* prenatal choice.',
      },
      3: {
        trapName: 'Emotional Dismissal',
        whyTempting: 'Critiques over-blaming.',
        refutation: 'Susan Wolf ("The Moral of Moral Luck") actually emphasizes the *nameless virtue* of acknowledging and owning consequences we caused!',
      },
    },
  },
  {
    id: 'eth-q198',
    number: 198,
    tier: 'Expert',
    subfield: SF.luck,
    topic: 'Vargas’s Revisionism About Responsibility',
    sourceAnchor: 'Manuel Vargas, Building Better Beings: A Theory of Moral Responsibility (2013)',
    stem: 'What distinguishes Manuel Vargas’s *Revisionism* from both classical Compatibilism and Hard Incompatibilism?',
    options: [
        'Vargas defends libertarian agent-causation against modern neuroscience',
        'Vargas endorses Pereboom’s complete elimination of basic desert blame',
        'Vargas claims folk intuition has always been purely Humean compatibilist',
        'Vargas diagnoses our folk concepts of free will as genuinely *libertarian* (incompatibilist)—so pure folk compatibilism misdescribes intuition—yet argues we should *revise* and retain moral responsibility practices (not abolish them!) because forward-looking praise/blame actively *cultivates* future reasons-responsiveness',
      ],
    correctIndex: 3,
    correctExplanation:
      'Vargas splits diagnosis from prescription: diagnostically, experimental philosophy suggests ordinary folk concepts really contain incompatibilist/libertarian commitments; yet prescriptively, instead of abolishing desert (Pereboom), we should *reform* our conceptual standard around ecological, agency-cultivating blame ("Building Better Beings").',
    teachingTakeaway:
      'Vargas Revisionism: folk free-will concepts *are* incompatibilist (diagnostically), yet responsibility survives (prescriptively) because praise/blame *train* better rational agency!',
    distractorAnalysis: {
        0: {
        trapName: 'Libertarian Misattribution',
        whyTempting: 'Diagnostic claim sounds libertarian.',
        refutation: 'Vargas *rejects* libertarian metaphysics as scientifically implausible—which is why revision is needed!',
      },
        1: {
        trapName: 'Hard Incompatibilism Swap',
        whyTempting: 'Both reject libertarian folk metaphysics.',
        refutation: 'Pereboom urges *eliminating* basic desert blame, whereas Vargas *preserves and reforms* justified desert practices.',
      },
        2: {
        trapName: 'Standard Compatibilist Trap',
        whyTempting: 'Ends near compatibilism.',
        refutation: 'Standard compatibilists say folk concepts are *already* compatibilist; Vargas says they aren’t—hence needing *revisionism*.',
      },
      },
  },
  {
    id: 'eth-q199',
    number: 199,
    tier: 'Expert',
    subfield: SF.population,
    topic: 'Parfit’s Valueless Level vs. Absurd Conclusion',
    sourceAnchor: 'Derek Parfit, Reasons and Persons (1984, Ch. 18–19)',
    stem: 'When trying to block the Repugnant Conclusion by introducing a *lexical threshold* (e.g., claiming a century of Mozart and love has infinitely or lexically greater value than any huge number of muzak-and-potatoes lives), what counterexample does Derek Parfit call the "Absurd Conclusion"?',
    options: [
        'Assuming total utility increases linearly as lives shrink toward zero',
        'A strict lexical cap implies a world with a tiny *positive* life quality slightly above zero can never outweigh one torture—or conversely, claiming *no* quantity of low pleasures equals one supreme ecstatic hour implies absurd indifference to billions of decent lives',
        'Claiming Mozart’s music is aesthetically worse than noisy static',
        'Refusing to count any person born after the year 2500',
      ],
    correctIndex: 1,
    correctExplanation:
      'In Ch. 18 ("The Absurd Conclusion"), Parfit demonstrates that lexical/non-Archimedean elitism (insisting no amount of merely decent life-years can ever compensate losing one peak artistic experience) leads to grotesque verdicts across billions of good lives—while finite diminishing marginal returns (*Valueless Level* / ceiling caps) merely soften Repugnant Z into another unappealing plateau.',
    teachingTakeaway:
      'Parfit’s Ch. 18 Dilemma: unlimited additivity yields the *Repugnant Conclusion*; lexical elitism yields the *Absurd Conclusion*!',
    distractorAnalysis: {
        0: {
        trapName: 'Repugnant Description Swap',
        whyTempting: 'Close cousin in Ch. 17.',
        refutation: 'Linear addition yields the *Repugnant Conclusion*, whereas breaking additivity via lexical elitism yields Parfit’s *Absurd Conclusion*.',
      },
        2: {
        trapName: 'Aesthetic Reversal',
        whyTempting: 'Mozart vs. Muzak is Parfit’s famous Ch. 19 illustration.',
        refutation: 'Parfit clearly ranks Mozart vastly above Muzak—the puzzle is whether infinite *quantity* of Muzak-lives ever beats Mozart-lives.',
      },
        3: {
        trapName: 'Pure Time Discount Error',
        whyTempting: 'Concerns future dates.',
        refutation: 'The Absurd Conclusion concerns *value-aggregation limits* across quality levels, not calendar dates.',
      },
      },
  },
  {
    id: 'eth-q200',
    number: 200,
    tier: 'Expert',
    subfield: SF.population,
    topic: 'Ord, Bostrom & Maxipok / Existential Risk Ethics',
    sourceAnchor: 'Toby Ord, The Precipice (2020); Nick Bostrom, "Existential Risk Prevention as Global Priority" (2013)',
    stem: 'In contemporary existential-risk and longtermist ethics (Nick Bostrom, Toby Ord, Derek Parfit’s *Reasons and Persons* Ch. 19 conclusion), why does an *impartial* comparison between 99% human mortality and 100% human extinction exhibit an overwhelming moral asymmetry?',
    options: [
        'Because Total Utilitarianism is the sole theory valuing existential risk reduction',
        'Because 99% mortality leaves open recovery and countless future thriving generations, whereas 100% extinction permanently forecloses the entire astronomical future trajectory of humanity, sentience, and moral flourishing—generating a vast "moral multiplier" favoring existential safety',
        'Because existing human lives carry zero intrinsic moral worth compared with unconceived people',
        'Because only the last living person suffers emotional sadness during extinction',
      ],
    correctIndex: 1,
    correctExplanation:
      'Closing *Reasons and Persons*, Parfit asks us to compare peace (0% killed), nuclear war killing 99%, and nuclear war killing 100%: the ethical chasm between 99% and 100% far dwarfs that between 0% and 99%, because 100% destroys every future century, science, art, and love forever (reinforced by Ord’s *The Precipice* across *both* person-affecting/civilizational and impartial axiologies).',
    teachingTakeaway:
      'Parfit’s 99% vs. 100% chasm: 99% mortality is catastrophic yet recoverable; 100% extinction irreversibly erases every future moral possibility.',
    distractorAnalysis: {
        0: {
        trapName: 'Utilitarian Monopolization',
        whyTempting: 'Total Utilitarianism gives the sharpest numerical multiplier.',
        refutation: 'Toby Ord shows *virtue, care, past-obligation (Scheffler’s Afterlife!), and average/contractualist* reasons converge strongly on existential protection.',
      },
        2: {
        trapName: 'Present-Devaluation Strawman',
        whyTempting: 'Critics accuse longtermism of neglecting living people.',
        refutation: 'Ord and Parfit value present people fully—their point is simply adding *all potential future human potential* creates an immense additional loss.',
      },
        3: {
        trapName: 'Last-Person Sadness Error',
        whyTempting: 'Person-affecting models struggle with absent victims.',
        refutation: 'The asymmetry explicitly concerns *lost future flourishing, art, science, and intergenerational legacy*, not merely the final survivor’s sadness.',
      },
      },
  },

  // ================= SET V (Q201 - Q250): 9B, 13I, 14A, 14E =================
  // BASIC (Q201 - Q209)
  {
    id: 'eth-q201',
    number: 201,
    tier: 'Basic',
    subfield: SF.metaethics,
    topic: 'Metaethical vs. Descriptive Relativism',
    sourceAnchor: 'James Rachels, The Elements of Moral Philosophy (Ch. 2); J. L. Mackie (1977)',
    stem: 'Why does James Rachels argue that moving from "Different cultures hold differing moral beliefs (e.g., Greeks vs. Callatians on funerary customs)" to "There are no objective universal moral truths" is logically invalid?',
    options: [
      'Because empirical anthropology proves all cultures agree on every moral topic',
      'Because mere disagreement in *belief* does not entail the *non-existence of an objective truth*—just as flat-earth vs. spherical-earth beliefs don’t make Earth’s shape culturally relative',
      'Because Callatians never existed in Herodotus’s Histories',
      'Because cultural relativism makes moral progress mathematically inevitable',
    ],
    correctIndex: 1,
    correctExplanation:
      'Rachels calls this the Cultural Differences Argument: its premise states a descriptive fact about *what people believe*, whereas its conclusion makes a metaethical claim about *what is true*. People disagreed about Earth’s shape too without truth becoming relative, and shared underlying values (respecting dead parents!) often explain diverse surface customs.',
    teachingTakeaway:
      'Belief disagreement ≠ absence of truth (flat vs. round earth): descriptive anthropology alone cannot entail metaethical relativism.',
    distractorAnalysis: {
      0: {
        trapName: 'Consensus Fabrication',
        whyTempting: 'Some ethicists emphasize universal core norms.',
        refutation: 'Rachels openly grants wide cultural disagreement exists while challenging the *logical inference* drawn from it.',
      },
      2: {
        trapName: 'Historical Denial',
        whyTempting: 'Herodotus reports Darius testing Greeks and Callatians.',
        refutation: 'Rachels uses Herodotus’s Callatian example accurately while exposing the deeper shared principle of honoring parents.',
      },
      3: {
        trapName: 'Relativism-Progress Paradox',
        whyTempting: 'Opposite of Rachels’s famous critique.',
        refutation: 'Rachels specifically argues cultural relativism makes *moral progress* impossible because you cannot judge later norms better than earlier ones.',
      },
    },
  },
  {
    id: 'eth-q202',
    number: 202,
    tier: 'Basic',
    subfield: SF.consequentialism,
    topic: 'Rule-of-Thumb vs. Rule Consequentialism',
    sourceAnchor: 'J. J. C. Smart (1956); R. M. Hare (1981); Brad Hooker (2000)',
    stem: 'How does an Act Utilitarian’s use of everyday "rules of thumb" (like "Don’t lie") differ from strict Rule Utilitarianism?',
    options: [
      'Act Utilitarianism rejects using any practical habits during emergencies',
      'Act Utilitarianism treats rules strictly as time-saving *heuristics* to be overridden whenever you reliably foresee breaking them produces greater utility, whereas Rule Utilitarianism makes conformity to the *optimific rule code* the criterion of rightness itself',
      'Rule Utilitarianism forbids formulating moral rules in general language',
      'Both always produce identical verdicts when secret rule-breaking yields higher utility',
    ],
    correctIndex: 1,
    correctExplanation:
      'Every sophisticated Act Utilitarian (Bentham, Mill, Smart, Hare) advises relying on commonsense heuristics in hurried moments to avoid biased miscalculation. Yet for Act Utilitarians, the *criterion of rightness* stays strictly individual act-consequences—unlike Rule Consequentialists who hold violating the ideal code remains wrong even when secret breach boosts utility.',
    teachingTakeaway:
      'Rules of thumb = convenient mental shortcuts (overridden when safe); Rule Consequentialism = code conformity defines moral rightness.',
    distractorAnalysis: {
      0: {
        trapName: 'Caricature Act Utilitarianism',
        whyTempting: 'Assumes act utilitarians never use rules.',
        refutation: 'Mill explicitly defends "secondary principles" like sailor navigation charts for practical deliberation.',
      },
      2: {
        trapName: 'Particularism Swap',
        whyTempting: 'Dancy doubts general rules.',
        refutation: 'Rule Utilitarianism explicitly places *codified general rules* at the center of normative rightness.',
      },
      3: {
        trapName: 'Secret Breach Collapse Error',
        whyTempting: 'Smart warns collapse looms if rules allow utility exceptions.',
        refutation: 'Non-collapsing Rule Consequentialists (like Hooker) diverge precisely on harmless secret breaches!',
      },
    },
  },
  {
    id: 'eth-q203',
    number: 203,
    tier: 'Basic',
    subfield: SF.deontology,
    topic: 'Ross’s Seven Prima Facie Duties',
    sourceAnchor: 'W. D. Ross, The Right and the Good (1930, Ch. 2)',
    stem: 'In W. D. Ross’s classification of seven *prima facie* duties, which duty arises specifically from having previously committed a wrongful injury toward someone?',
    options: [
        'Reparation',
        'Beneficence',
        'Gratitude',
        'Fidelity',
      ],
    correctIndex: 0,
    correctExplanation:
      'Ross lists seven basic duties: (1) *Fidelity* (keeping promises/not lying) and (2) *Reparation* (making amends for prior wrongful acts), alongside *Gratitude* (returning past favors), *Justice*, *Beneficence*, *Self-Improvement*, and *Non-Maleficence* (not injuring others).',
    teachingTakeaway:
      'Past-looking Rossian trio: Fidelity (promises), Reparation (past wrong you caused), Gratitude (past kindness done to you).',
    distractorAnalysis: {
        1: {
        trapName: 'Forward-Looking Confusion',
        whyTempting: 'Helping injured victims helps them.',
        refutation: '*Beneficence* is a forward-looking duty to improve others’ condition generally, distinct from backward-looking *reparation*.',
      },
        2: {
        trapName: 'Past-Benefit Swap',
        whyTempting: 'Both are backward-looking duties.',
        refutation: '*Gratitude* rests on prior *services* others rendered you, not wrongful harm you inflicted on them.',
      },
        3: {
        trapName: 'Promise Swap',
        whyTempting: 'Both arise from prior acts of the agent.',
        refutation: '*Fidelity* rests on voluntary promises/truthfulness, whereas *reparation* rests on prior wrongful harm.',
      },
      },
  },
  {
    id: 'eth-q204',
    number: 204,
    tier: 'Basic',
    subfield: SF.deontology,
    topic: 'Noddings’s Natural vs. Ethical Caring',
    sourceAnchor: 'Nel Noddings, Caring: A Feminine Approach to Ethics and Moral Education (1984)',
    stem: 'In Nel Noddings’s Care Ethics, what distinguishes "natural caring" (like a parent effortlessly soothing an infant) from "ethical caring"?',
    options: [
        'Natural caring holds strictly higher moral worth than any conscious duty',
        'Noddings denies strangers outside one’s family ever require ethical attention',
        'Natural caring arises spontaneously from inclination and affection, whereas ethical caring draws upon the remembered ideal of natural caring through conscious moral effort ("I must") when spontaneous sympathy flags',
        'Ethical caring rejects personal emotions entirely in favor of Kantian mathematical logic',
      ],
    correctIndex: 2,
    correctExplanation:
      'In *Caring* (1984), Noddings reverses Kant: *natural caring* ("I want" without effort) is the foundational source of goodness; *ethical caring* ("I ought" summoned via memory of best caring moments) steps in only when fatigue or conflict dampens natural affection, aiming to restore caring connection.',
    teachingTakeaway:
      'Noddings reverses Kant: spontaneous *natural caring* is primary; conscientious *ethical caring* ("I must") serves as backup to restore relationship.',
    distractorAnalysis: {
        0: {
        trapName: 'Kant-Aristotle Confusion',
        whyTempting: 'Misreads "natural vs. ethical" labels.',
        refutation: 'Both natural and ethical caring aim at concrete *engrossment* and motivational displacement toward the cared-for.',
      },
        1: {
        trapName: 'Parochial Closure Error',
        whyTempting: 'Noddings notes real physical limits to caring for distant millions abstractly.',
        refutation: 'Noddings advocates "caring-about" chains preparing readiness to care concretely whenever encounters arise.',
      },
        3: {
        trapName: 'Kantian Misattribution',
        whyTempting: 'Ethical caring involves moral "I ought."',
        refutation: 'Noddings explicitly contrasts her affective memory-grounded "I must" with Kant’s cold abstract universalizability.',
      },
      },
  },
  {
    id: 'eth-q205',
    number: 205,
    tier: 'Basic',
    subfield: SF.virtue,
    topic: 'Epictetus on Control & Indifferents',
    sourceAnchor: 'Epictetus, Enchiridion 1.1 & Discourses I.1',
    stem: 'What famous Stoic dichotomy opens Epictetus’s *Enchiridion* ("Handbook") as the foundation of moral freedom and tranquility?',
    options: [
        'Things *up to us* (*eph’ hēmin*: our judgments, impulses, desires, and aversions—virtue/vice) versus things *not up to us* (*ouk eph’ hēmin*: body, property, reputation, office)',
        'Empirical beliefs vs. mathematical theorems',
        'Private property vs. communal ownership',
        'Hedonic vs. intellectual pleasures',
      ],
    correctIndex: 0,
    correctExplanation:
      'Epictetus opens *Enchiridion* 1.1 by separating *prohairesis* (moral choice, assent, desire, aversion—wholly *up to us* and untouchable by tyrants) from externals (*body, wealth, fame, health*—outside ultimate control and indifferent to eudaimonia).',
    teachingTakeaway:
      'Epictetus’s Dichotomy of Control: guard *prohairesis* (assents & character, *up to us*); hold externals lightly (*not up to us*).',
    distractorAnalysis: {
        1: {
        trapName: 'Epistemological Drift',
        whyTempting: 'Stoics wrote extensively on *katalēpsis* (cognitive impressions).',
        refutation: '*Enchiridion* 1.1 specifically launches practical ethical autonomy via the Dichotomy of Control.',
      },
        2: {
        trapName: 'Political Swap',
        whyTempting: 'Mentions property (*ktēsis*).',
        refutation: 'Epictetus treats property simply as an external *not up to us*, whether private or shared.',
      },
        3: {
        trapName: 'Mill / Epicurus Swap',
        whyTempting: 'Hellenistic schools debate pleasure.',
        refutation: 'Stoics reject pleasure as the good entirely, centering character choice (*prohairesis*).',
      },
      },
  },
  {
    id: 'eth-q206',
    number: 206,
    tier: 'Basic',
    subfield: SF.virtue,
    topic: 'Confucian Role Ethics & Xiao',
    sourceAnchor: 'Confucius, Analects 1.2 & 2.5–8',
    stem: 'Why does *Analects* 1.2 call filial piety (*xiao*) and fraternal deference (*ti*) the "root of *ren*" (humaneness)?',
    options: [
        'Because Confucius forbids caring about anyone outside one’s biological clan',
        'Because *xiao* means obeying parents blindly even when they order grave injustice',
        'Because filial piety is strictly a legal tax rule imposed by Han Dynasty courts',
        'Because family devotion teaches embodied reverence, affective warmth, and concrete responsiveness first at home—forming the soil from which broader humane benevolence toward strangers grows',
      ],
    correctIndex: 3,
    correctExplanation:
      'Master You remarks in Analects 1.2 that one who develops genuine filial respect (*xiao*) rarely defies elders or foments chaos—*xiao* is where relational care (*ren*) takes root before radiating outward. Crucially, *Analects* 4.18 and *Xunzi* 29 show filial piety also requires gentle remonstration against parental wrongdoing, not blind complicity!',
    teachingTakeaway:
      '*Xiao* is the training root of *ren*, NOT blind obedience: Analects 4.18 commands gently remonstrating if parents stray from right.',
    distractorAnalysis: {
        0: {
        trapName: 'Clan Egoism Caricature',
        whyTempting: 'Graded love prioritizes parents.',
        refutation: '*Analects* 12.22 defines *ren* simply as "loving others," and 1.6 urges overflowing warmth toward the multitude.',
      },
        1: {
        trapName: 'Blind Obedience Myth',
        whyTempting: 'Often stereotyped as authoritarian.',
        refutation: '*Analects* 4.18 expressly tells children to *gently remonstrate* (*jian*) with misguided parents, echoed in *Xiaojing* Ch. 15.',
      },
        2: {
        trapName: 'Legalist Anachronism',
        whyTempting: 'Han later institutionalized Confucianism.',
        refutation: 'Master You states this ethical insight centuries before the Han Dynasty in the early *Analects*.',
      },
      },
  },
  {
    id: 'eth-q207',
    number: 207,
    tier: 'Basic',
    subfield: SF.psychology,
    topic: 'Motivating vs. Normative Reasons',
    sourceAnchor: 'Michael Smith, The Moral Problem (1994, Ch. 4); Maria Alvarez (2010)',
    stem: 'In contemporary moral psychology, what is the core distinction between a *motivating reason* and a *normative reason*?',
    options: [
      'A motivating reason is an agent’s psychological state (belief/desire) explaining *why* she acted (even when based on a false belief!), whereas a normative reason is a genuine *fact* counting objectively in favor of an action',
      'Only moral saints ever possess motivating reasons',
      'Normative reasons are always unconscious neural reflexes',
      'Motivating reasons must always be true objective facts, whereas normative reasons are emotional illusions',
    ],
    correctIndex: 0,
    correctExplanation:
      'Suppose I jump out a window falsely believing the building is on fire: my false belief explains *why* I jumped (motivating reason), yet since there was no fire, I had zero *normative reason* (justifying fact) to jump! Keeping explanatory motivating states distinct from justifying normative facts prevents classic internalism confusions.',
    teachingTakeaway:
      'Motivating reason = psychological explanation ("why I moved, even falsely"); Normative reason = real justifying fact ("what genuinely counts in favor").',
    distractorAnalysis: {
      1: {
        trapName: 'Saintliness Misreading',
        whyTempting: 'Conflates "motivating" with "admirable."',
        refutation: 'Even villains have motivating reasons (greed, revenge) explaining their deeds.',
      },
      2: {
        trapName: 'Neuro-Reduction Error',
        whyTempting: 'Physicalism reduces states.',
        refutation: 'Normative reasons are objective justifying considerations ("that this medicine cures pain"), never unconscious reflexes.',
      },
      3: {
        trapName: 'Direct Inversion',
        whyTempting: 'Reverses the exact pair.',
        refutation: 'Motivating reasons can rest on *false* beliefs, whereas normative reasons require real justifying facts.',
      },
    },
  },
  {
    id: 'eth-q208',
    number: 208,
    tier: 'Basic',
    subfield: SF.luck,
    topic: 'Strawson’s Objective Attitude',
    sourceAnchor: 'P. F. Strawson, "Freedom and Resentment" (1962, §III)',
    stem: 'When P. F. Strawson speaks of adopting the "objective attitude" toward an agent, what interpersonal stance does he describe?',
    options: [
      'Feeling sharp moral resentment and demanding apology',
      'Viewing the person strictly as an object of social policy, treatment, management, or scientific prediction—suspending participant moral emotions like resentment, gratitude, and genuine forgiveness',
      'Treating the person as an equal co-legislator in Kant’s Kingdom of Ends',
      'Holding an agent strictly legally liable regardless of mental illness',
    ],
    correctIndex: 1,
    correctExplanation:
      'Strawson contrasts our natural *participant reactive attitudes* (seeing others as morally accountable equals) with the *objective attitude*—which treats someone as a subject to be managed, cured, trained, or avoided (appropriate temporarily toward toddlers, severe psychotics, or as a momentary cooling-off tactic, yet inhuman as a universal worldview).',
    teachingTakeaway:
      'Objective attitude = clinical management/prediction mode (no resentment, no forgiveness, no full personal fellowship).',
    distractorAnalysis: {
      0: {
        trapName: 'Participant Attitude Swap',
        whyTempting: '"Attitude" matches reactive emotions.',
        refutation: 'Resentment and demands for apology are *participant reactive attitudes*—the exact opposite of the objective attitude.',
      },
      2: {
        trapName: 'Kantian Respect Swap',
        whyTempting: '"Objective" sounds impartial and respectful.',
        refutation: 'In Strawson’s technical idiom, "objective" means *objectifying* someone outside reciprocal moral engagement!',
      },
      3: {
        trapName: 'Strict Liability Error',
        whyTempting: 'Courts punish.',
        refutation: 'The objective attitude specifically *suspends* retributive blame in favor of therapeutic/preventive handling.',
      },
    },
  },
  {
    id: 'eth-q209',
    number: 209,
    tier: 'Basic',
    subfield: SF.population,
    topic: 'Parfit’s Mere Addition Step (A to A+)',
    sourceAnchor: 'Derek Parfit, Reasons and Persons (1984, Ch. 19, §147)',
    stem: 'In Derek Parfit’s Mere Addition Paradox, what happens between Population A (high flourishing) and Population A+?',
    options: [
        'A+ holds average utility strictly higher than A',
        'A’s original citizens lose half their happiness to subsidize newcomers',
        'A+ adds a distinct group of extra people whose lives are genuinely worth living (say +50 compared with A’s +100) without reducing A’s well-being or harming anyone—raising the dilemma whether benign addition makes the outcome worse',
        'A+ eliminates half of Population A through involuntary eugenics',
      ],
    correctIndex: 2,
    correctExplanation:
      'Crucially, moving from A to A+ does *not* drop anyone’s well-being below A’s level and adds purely positive lives (+50). Parfit asks: how can adding genuinely happy lives who hurt nobody make the world *worse*? Yet once you accept `A+ is not worse than A`, equalizing `A+` into `B` (higher average than A+ and full equality) triggers the Repugnant slide via transitivity!',
    teachingTakeaway:
      'Mere Addition (`A -> A+`): nobody in A is harmed and happy lives are added—yet accepting it unlocks the staircase straight down to Repugnant Z.',
    distractorAnalysis: {
        0: {
        trapName: 'Average Arithmetic Mistake',
        whyTempting: 'B’s average beats A+’s average.',
        refutation: 'Because the extra group in A+ lives at +50 (below A’s +100), A+’s *average* drops below A’s average (`75 < 100`).',
      },
        1: {
        trapName: 'Zero-Sum Redistribution Confusion',
        whyTempting: 'Assumes resources run out.',
        refutation: 'Parfit explicitly isolates axiology by stipulating A’s original citizens stay *identically flourishing* at +100 in A+.',
      },
        3: {
        trapName: 'Population Shrinkage Error',
        whyTempting: 'Confuses addition with subtraction.',
        refutation: 'Mere *Addition* strictly *increases* population by adding positive lives.',
      },
      },
  },

  // INTERMEDIATE (Q210 - Q222)
  {
    id: 'eth-q210',
    number: 210,
    tier: 'Intermediate',
    subfield: SF.metaethics,
    topic: 'Mackie’s Queerness: Metaphysical vs. Epistemic',
    sourceAnchor: 'J. L. Mackie, Ethics: Inventing Right and Wrong (1977, Ch. 1, §9)',
    stem: 'Which two distinct prongs compose J. L. Mackie’s famous "Argument from Queerness" against objective moral values?',
    options: [
        'An economic prong and an astronomical prong',
        'An Aristotelian syllogism and a Benthamite hedonic table',
        'Only an epistemological objection, since Mackie thinks moral facts are physically ordinary',
        'A *metaphysical* prong (objective values would possess bizarre "to-be-pursuedness" built into reality with built-in motivational magnetism) and an *epistemological* prong (we would need some mysterious special faculty of "moral intuition" wholly disconnected from ordinary sensory perception)',
      ],
    correctIndex: 3,
    correctExplanation:
      'Mackie explicitly divides his Queerness argument in Ch. 1 §9: metaphysically, an objective categorical prescription ("objective prescriptivity") would be utterly unlike anything else in the universe (echoing Plato’s Form of the Good automatically motivating anyone who grasps it); epistemologically, grasping such non-natural facts plus supervenient links would demand a queer intuition faculty.',
    teachingTakeaway:
      'Mackie’s Two Queerness Prongs: Metaphysical ("built-in magnetic to-be-pursuedness") + Epistemological ("magical faculty of intuition").',
    distractorAnalysis: {
        0: {
        trapName: 'Random Fabrication',
        whyTempting: 'Uses parallel two-prong structure.',
        refutation: 'Mackie’s Ch. 1 specifically names metaphysical and epistemological dimensions of queerness.',
      },
        1: {
        trapName: 'Historical Mashup',
        whyTempting: 'Both are ethical traditions.',
        refutation: 'Mackie writes in analytic metaethics targeting Platonic/Moorean objective prescriptivity.',
      },
        2: {
        trapName: 'Single-Prong Truncation',
        whyTempting: 'Epistemic objections are common.',
        refutation: 'Mackie stresses *both* prongs, treating objective categorical prescriptivity itself as metaphysically queer.',
      },
      },
  },
  {
    id: 'eth-q211',
    number: 211,
    tier: 'Intermediate',
    subfield: SF.metaethics,
    topic: 'Railton vs. Cornell Realism on Reduction',
    sourceAnchor: 'Peter Railton (1986); Nicholas Sturgeon (1985); David Brink (1989)',
    stem: 'What divides *Reductive* Moral Naturalists (like Peter Railton) from *Non-Reductive* Cornell Naturalists (like Nicholas Sturgeon and David Brink)?',
    options: [
        'Only reductive naturalists count as cognitivists',
        'Reductive naturalists seek explicit descriptive identity reductions (e.g., defining moral good via A+ informed desires or social rationality), whereas non-reductive Cornell naturalists hold moral properties are natural properties that are *multiply realizable* and cannot be cleanly translated into fixed non-moral terms',
        'Reductive naturalists endorse Moorean non-naturalism while Cornell realists embrace Error Theory',
        'Cornell naturalists deny moral facts supervene on physical facts',
      ],
    correctIndex: 1,
    correctExplanation:
      'Both camps reject Moorean non-natural properties and embrace synthetic realism. However, Railton offers explicit reductive type-identities (`good = idealized rational desire satisfaction`), whereas Brink and Sturgeon model moral properties after *functional/biological* natural kinds that supervene on or are constituted by natural facts without finite non-moral type reductions.',
    teachingTakeaway:
      'Both are Naturalist Realists: Railton gives explicit reductive equations (`A+` desires); Brink/Sturgeon keep moral natural kinds *non-reductive* (multiply realized).',
    distractorAnalysis: {
        0: {
        trapName: 'Cognitivist Gatekeeping',
        whyTempting: 'Narrows realism.',
        refutation: 'Both reductive and Cornell naturalists are firm moral cognitivists.',
      },
        2: {
        trapName: 'Anti-Naturalist Swap',
        whyTempting: 'Non-reductive sounds like Moore’s non-naturalism!',
        refutation: '*Non-reductive naturalism* (Cornell) still identifies moral facts with natural biological/social facts—just without type-reductive definitions (like "being a predator").',
      },
        3: {
        trapName: 'Supervenience Denial',
        whyTempting: 'Distinguishes levels.',
        refutation: 'Cornell realists strongly affirm natural constitution/supervenience.',
      },
      },
  },
  {
    id: 'eth-q212',
    number: 212,
    tier: 'Intermediate',
    subfield: SF.consequentialism,
    topic: 'Hooker’s Partial Compliance & Disaster Clause',
    sourceAnchor: 'Brad Hooker, Ideal Code, Real World (2000, Ch. 6 & Ch. 8)',
    stem: 'How does Brad Hooker’s Rule Consequentialism handle situations where obeying an ordinarily ideal moral rule (like "Never break a promise" or "Don’t lie") would foreseeably cause massive disaster because others aren’t cooperating?',
    options: [
      'It advises strictly obeying the rule "though the heavens fall" without any exceptions',
      'It incorporates an explicit "prevent disaster" rule *inside* the ideal moral code itself—because a rule code that forbids averting catastrophic disaster when almost everyone accepts it would yield strictly lower expected value than a code permitting disaster-avoidance',
      'It abandons Rule Consequentialism and switches to Kantian absolutism',
      'It denies catastrophic disasters ever occur in human history',
    ],
    correctIndex: 1,
    correctExplanation:
      'To avoid Smart’s "rule-worship" horn without collapsing into act-level tinkering, Hooker builds a high-threshold *prevent disaster* clause directly into the ideal code: teaching people "Never lie *except* to avert catastrophe" barely increases education cost while saving massive lives.',
    teachingTakeaway:
      'Hooker avoids rigid "rule-worship" by including a high-bar *prevent disaster* clause inside the ideal code itself.',
    distractorAnalysis: {
      0: {
        trapName: 'Kantian Rigorism Swap',
        whyTempting: 'Smart accused rule utilitarians of rigid "rule-worship."',
        refutation: 'Hooker explicitly *defeats* Smart’s horn by including a disaster-prevention clause inside the optimific code.',
      },
      2: {
        trapName: 'Absolutist Paradox',
        whyTempting: 'Confuses exceptions with Kant.',
        refutation: 'Kantian absolutism forbids exceptions even for disasters (Murderer at the Door), the exact opposite of Hooker’s disaster clause.',
      },
      3: {
        trapName: 'Empirical Denial',
        whyTempting: 'Avoids extreme edge cases.',
        refutation: 'Hooker explicitly addresses wars, famines, and partial-compliance crises in Ch. 6–8.',
      },
    },
  },
  {
    id: 'eth-q213',
    number: 213,
    tier: 'Intermediate',
    subfield: SF.consequentialism,
    topic: 'Thomson 1985 vs. Foot on Trolley Switch',
    sourceAnchor: 'Judith Jarvis Thomson, "The Trolley Problem" (Yale Law Journal, 1985)',
    stem: 'In her classic 1985 article, why did Judith Jarvis Thomson insist Philippa Foot’s "negative duty (not to kill) beats positive duty (to save)" fails to distinguish *Bystander at the Switch* from *Transplant Surgeon*?',
    options: [
        'Because Transplant Surgeon actually saves zero patients',
        'Because Bystander at the Switch only commits a *passive omission* rather than flipping a mechanical lever',
        'Because Foot actually defended Transplant Surgeon in 1967',
        'Because *both* Bystander and Transplant Surgeon actively kill 1 healthy person to save 5—yet Bystander feels permissible because turning the switch merely *redirects an already-existing lethal threat* onto 1 without infringing a right not to be directly used/battered, whereas Transplant creates a brand-new fatal assault',
      ],
    correctIndex: 3,
    correctExplanation:
      'Foot (1967) tried pairing Driver-switching-trolley vs. Judge-framing-1 using positive/negative duties—leaving *Bystander* unexplained because Bystander has no prior duty to let the 5 die, yet pulling the lever *actively kills* the 1! Thomson (1985) pointed out Bystander redirects an existing threat without introducing new lethal force or violating the victim’s body as a means.',
    teachingTakeaway:
      'Bystander *actively pulls* the switch (so it isn’t "letting die"!)—Thomson (1985) separated it from Transplant via *redirecting an existing threat* without means-use.',
    distractorAnalysis: {
        0: {
        trapName: 'Factual Distortion',
        whyTempting: 'Denies effectiveness.',
        refutation: 'Both cases stipulate 100% surgical certainty: 5 live, 1 dies.',
      },
        1: {
        trapName: 'Omission Misclassification',
        whyTempting: 'Makes Bystander fit Foot’s positive/negative rule.',
        refutation: 'Thomson explicitly highlights that Bystander *acts* to kill 1 person—disproving Foot’s simple "negative beats positive" rule!',
      },
        2: {
        trapName: 'Foot Reversal',
        whyTempting: 'Confuses authors.',
        refutation: 'Foot introduced the Judge/Gas/Transplant contrasts specifically to condemn killing 1 to save 5.',
      },
      },
  },
  {
    id: 'eth-q214',
    number: 214,
    tier: 'Intermediate',
    subfield: SF.deontology,
    topic: 'Dancy’s Atomism vs. Holism',
    sourceAnchor: 'Jonathan Dancy, Ethics Without Principles (2004, Ch. 5)',
    stem: 'Which example cleanly illustrates Jonathan Dancy’s claim against Rossian *atomism*—namely, that a consideration can flip from counting *in favor* of an act to counting *against* it depending on context?',
    options: [
        'Addition (`2 + 2 = 4`) changing value depending on whether apples or pears are counted',
        'Murder occasionally counting as a moderate Aristotelian mean',
        'Breaking a promise to meet for coffee in order to save a drowning child—where keeping the promise still counted weakly in favor',
        'That an act gives someone pleasure normally counts in favor of doing it—yet when a sadist enjoys torturing a victim, the fact that the act pleases the torturer makes the act *even worse* (counts *against* it!)',
      ],
    correctIndex: 3,
    correctExplanation:
      'In Ross’s *atomism*, "that it is a promise" or "that it produces pleasure" carries a constant *prima facie* weight even when overridden. In Dancy’s *holism*, sadistic pleasure doesn’t sit on the positive pan of the scale getting outweighed by suffering—it switches polarity completely to become an *additional wrong-making feature*!',
    teachingTakeaway:
      'Rossian overriding = good weight stays positive while losing the battle; Dancyan holism = sadistic pleasure *flips polarity* from good-making to worse-making!',
    distractorAnalysis: {
        0: {
        trapName: 'Arithmetic Absurdity',
        whyTempting: 'Holism sounds variable.',
        refutation: 'Dancy affirms invariable mathematical truth while limiting holism to normative *reasons*.',
      },
        1: {
        trapName: 'Aristotelian Contradiction',
        whyTempting: 'Misreads *NE II.6*.',
        refutation: 'Aristotle explicitly denies murder ever admits a virtuous mean.',
      },
        2: {
        trapName: 'Rossian Overriding Mix-Up',
        whyTempting: 'Describes conflict of duties.',
        refutation: 'In coffee vs. drowning child, promise-keeping *stays positive* (merely overridden)—confirming Ross, not refuting atomism!',
      },
      },
  },
  {
    id: 'eth-q215',
    number: 215,
    tier: 'Intermediate',
    subfield: SF.deontology,
    topic: 'Rawls’s Veil & Separateness of Persons',
    sourceAnchor: 'John Rawls, A Theory of Justice (1971, §5)',
    stem: 'What does John Rawls mean by charging Classical Utilitarianism with failing to "take seriously the distinction between persons"?',
    options: [
        'Utilitarianism counts every single person’s welfare equally',
        'Utilitarians confuse biological identical twins inside clinical psychology trials',
        'Just as one individual prudently accepts a brief toothache today for greater pleasure tomorrow inside one life, utilitarianism merges *all separate citizens into one cosmic super-person*—treating one citizen’s agony as cheaply compensated by strangers’ pleasures',
        'Utilitarians forbid individuals from having private names or legal property',
      ],
    correctIndex: 2,
    correctExplanation:
      'In *A Theory of Justice* §5, Rawls traces utilitarianism’s fatal flaw to extending rational *intrapersonal* prudence ("sacrifice present pain for my own future benefit") across *interpersonal* boundaries ("sacrifice minority liberty for majority joy")—ignoring that the harmed victim never receives the compensating pleasure!',
    teachingTakeaway:
      'Intrapersonal trade-offs (my dentist pain for my healthy tooth) work because *I* collect the gain; Interpersonal utilitarianism steals from Alice to pay Bob!',
    distractorAnalysis: {
        0: {
        trapName: 'Benthamite Slogan Inversion',
        whyTempting: 'Bentham famously wrote "everybody to count for one, nobody for more than one."',
        refutation: 'Rawls replies that counting each person as one inside a single *collective sum* still lets the sum crush one person’s basic rights!',
      },
        1: {
        trapName: 'Psychological Parody',
        whyTempting: 'Literally reads "distinction between persons."',
        refutation: 'Rawls addresses *normative separateness of lives* in distributive trade-offs, not visual recognition.',
      },
        3: {
        trapName: 'Collectivist Strawman',
        whyTempting: 'Utilitarianism sounds collectivist.',
        refutation: 'Utilitarians value private property instrumentally; Rawls critiques their *aggregative moral accounting*.',
      },
      },
  },
  {
    id: 'eth-q216',
    number: 216,
    tier: 'Intermediate',
    subfield: SF.virtue,
    topic: 'Mohist Jian Ai vs. Confucian Partiality',
    sourceAnchor: 'Mozi, Ch. 14–16 ("Universal Love" / Jian Ai); Mengzi 3A5',
    stem: 'Why does the ancient Chinese philosopher Mozi advocate *jian ai* (impartial inclusive care) over Confucian graded filial partiality (*qinqin*)?',
    options: [
        'Because Mozi endorses Daoist effortless inaction (*wu-wei*) without moral rules',
        'Because Mozi relies purely on Kant’s non-empirical Categorical Imperative',
        'Because Mozi holds partial favoritism ("my family/state first") breeds mutual hostility, usurpation, and warfare—whereas treating strangers’ parents and states with equal care yields universal mutual benefit (*li*) and social peace',
        'Because Mozi teaches that sons should hate their own fathers',
      ],
    correctIndex: 2,
    correctExplanation:
      'In *Mozi* Ch. 14–16, Mozi argues partiality is the root of cosmic disorder (thieves love their own homes, states attack neighbors’ states). By practicing *jian ai* ("each caring for others’ families equally as one’s own"), reciprocal care actually ensures one’s *own* parents are safer too—making Mohism an early consequentialist challenger to Confucian role-partiality!',
    teachingTakeaway:
      'Mozi’s *Jian Ai* = China’s anti-partiality pioneer: love strangers’ families equally and everyone’s family thrives peacefully!',
    distractorAnalysis: {
        0: {
        trapName: 'Daoist Swap',
        whyTempting: 'Both rival Confucianism.',
        refutation: 'Mohists were hyper-disciplined activists who strongly *rejected* Daoist quietism and fatalism.',
      },
        1: {
        trapName: 'Kantian Anachronism',
        whyTempting: 'Both preach universal impartiality.',
        refutation: 'Mozi justifies *jian ai* overwhelmingly via *collective utility/benefit* (*li*) and Heaven’s inclusive will, not Kantian autonomy.',
      },
        3: {
        trapName: 'Mengzi’s Polemical Caricature',
        whyTempting: 'Mengzi accused Mozi of "having no father" (3B9).',
        refutation: 'Mozi explicitly answers that equal care *raises* total filial care for *every* father via reciprocity rather than neglecting one’s own.',
      },
      },
  },
  {
    id: 'eth-q217',
    number: 217,
    tier: 'Intermediate',
    subfield: SF.virtue,
    topic: 'Mīmāṃsā Vidhi & Dharma Epistemology',
    sourceAnchor: 'Jaimini, Mīmāṃsā Sūtra 1.1.2 ("codanā-lakṣaṇo ’rtho dharmaḥ"); Śabara Bhāṣya',
    stem: 'Why does Jaimini’s *Mīmāṃsā Sūtra* 1.1.2 define *dharma* as known strictly through *codanā* (Vedic injunctive command) rather than sense perception (*pratyakṣa*) or empirical inference (*anumāna*)?',
    options: [
        'Because perception is incapable of noticing pleasure or pain',
        'Because perception and inference grasp only *existing descriptive facts* ("what IS"), whereas *dharma* concerns *what OUGHT to be done*—requiring prescriptive scriptural injunction (*vidhi*) to bridge the fact-ought gap!',
        'Because Mīmāṃsā denies the external physical world exists',
        'Because Mīmāṃsā relies purely on Buddhist *śūnyatā* emptiness meditation',
      ],
    correctIndex: 1,
    correctExplanation:
      'Remarkably anticipating Hume’s Guillotine by two millennia, Jaimini and Śabara argue sense-perception grasps only *bhūta-vastu* (already-existing empirical entities), never *bhavya / kartavya* (what *ought* to be enacted, i.e., *dharma* generating *apūrva* unseen moral merit)—making linguistic injunctive *śabda* indispensable for moral knowledge!',
    teachingTakeaway:
      'Mīmāṃsā’s Indian Humean gap: perception sees only *what IS* (*bhūta*); *dharma* is *what OUGHT to be enacted* (*kartavya*), known via injunctive *codanā*.',
    distractorAnalysis: {
        0: {
        trapName: 'Hedonic Blindness Myth',
        whyTempting: 'Separates facts from *dharma*.',
        refutation: 'Mīmāṃsā fully accepts perception grasps pleasure/pain—denying only that *empirical pleasure equals dharmic obligation*!',
      },
        2: {
        trapName: 'Advaita / Yogācāra Confusion',
        whyTempting: 'Some Indian schools are idealists.',
        refutation: 'Pūrva Mīmāṃsā is fiercely *realist* about the external physical world and sensory perception (*svataḥ prāmāṇya*)!',
      },
        3: {
        trapName: 'Buddhist Reversal',
        whyTempting: 'Both debate *pramāṇa* epistemology.',
        refutation: 'Mīmāṃsā was Vedic orthodoxy’s stoutest epistemological critic of Buddhism.',
      },
      },
  },
  {
    id: 'eth-q218',
    number: 218,
    tier: 'Intermediate',
    subfield: SF.psychology,
    topic: 'Williams: Reasons Internalism vs. Judgment Internalism',
    sourceAnchor: 'Bernard Williams (1979); Stephen Darwall, Impartial Reason (1983)',
    stem: 'What critical distinction separates *Judgment (Motivational) Internalism* from *Bernard Williams’s Reasons Internalism*?',
    options: [
        'Judgment Internalism belongs solely to Kant, whereas Reasons Internalism belongs solely to Aristotle',
        'Both claim true moral reasons exist entirely independently of every desire or judgment',
        'Reasons Internalism denies true beliefs ever alter an agent’s reasons',
        'Judgment Internalism connects *sincerely believing/judging* an action morally right to being motivated to act, whereas Williams’s Reasons Internalism connects *actually having a normative reason* to the existence of a sound deliberative path from one’s subjective motivational set *S*',
      ],
    correctIndex: 3,
    correctExplanation:
      'Mixing up these two "internalisms" ruins metaethical clarity: *Judgment/Motivational Internalism* is a claim about moral psychology/meaning ("if you sincerely think X is right, you feel some pull toward X"). *Williams’s Reasons Internalism* is a thesis about normative *reasons* ("fact F gives A a reason only if A could be moved by F via sound deliberation from S").',
    teachingTakeaway:
      'Judgment Internalism = Moral Judgment <-> Motivation; Reasons Internalism = Normative Reason <-> Deliberative Path from S.',
    distractorAnalysis: {
        0: {
        trapName: 'Historical Box Error',
        whyTempting: 'Links Kant to duty motivation and Aristotle to desires.',
        refutation: 'Both debates are central analytic distinctions articulated by Darwall, Brink, Smith, and Williams.',
      },
        1: {
        trapName: 'Externalism Inversion',
        whyTempting: 'Describes externalism!',
        refutation: 'Claiming reasons exist wholly independent of `S` defines *Reasons Externalism* (Parfit, McDowell), the exact view Williams denies.',
      },
        2: {
        trapName: 'Gin-Petrol Contradiction',
        whyTempting: 'Misreads `S`.',
        refutation: 'Williams explicitly makes true beliefs crucial: false beliefs strip away apparent reasons (no reason to drink petrol).',
      },
      },
  },
  {
    id: 'eth-q219',
    number: 219,
    tier: 'Intermediate',
    subfield: SF.luck,
    topic: 'Frankfurt’s Willing vs. Unwilling Addict on Responsibility',
    sourceAnchor: 'Harry Frankfurt, "Freedom of the Will and the Concept of a Person" (1971)',
    stem: 'In Harry Frankfurt’s comparison of the *unwilling addict* vs. the *willing addict*, why might the willing addict be *morally responsible* for taking the drug even though an irresistible physiological craving prevents him from doing otherwise?',
    options: [
        'Because neither addict ever possesses second-order desires',
        'Because Frankfurt holds addiction automatically grants Strawsonian Type-2 exemption',
        'Because unlike the unwilling addict (whose effective first-order desire overpowers his alienated second-order volition), the willing addict *wholeheartedly wants* his irresistible craving to be his will—making the choice truly his own even without alternative options',
        'Because the willing addict enjoys libertarian quantum freedom to abstain anytime',
      ],
    correctIndex: 2,
    correctExplanation:
      'Frankfurt unifies his 1969 PAP critique with his 1971 hierarchical self: the willing addict lacks freedom of the *will* (couldn’t have willed otherwise due to physiological compulsion), YET because he actively *identifies* via second-order volition with taking the drug, he acts *of his own free will* in the responsibility-grounding actual-sequence sense!',
    teachingTakeaway:
      'Willing Addict = lacks alternate path, YET endorses craving at level 2 -> morally responsible! Unwilling Addict = fights craving and loses -> unfree will.',
    distractorAnalysis: {
        0: {
        trapName: 'Wanton Confusion',
        whyTempting: 'Wantons follow first-order urges.',
        refutation: 'Unlike the wanton, *both* the willing and unwilling addicts form explicit second-order volitions taking sides.',
      },
        1: {
        trapName: 'Blanket Exemption Error',
        whyTempting: 'Addiction can mitigate blame.',
        refutation: 'Frankfurt specifically argues the *willing* addict embraces his addiction and remains accountable.',
      },
        3: {
        trapName: 'Libertarian Misreading',
        whyTempting: 'Moral responsibility sounds like leeway freedom.',
        refutation: 'Frankfurt explicitly stipulates *both* addicts face identical irresistible physiological compulsion!',
      },
      },
  },
  {
    id: 'eth-q220',
    number: 220,
    tier: 'Intermediate',
    subfield: SF.luck,
    topic: 'Nagel vs. Williams on Moral Luck Tension',
    sourceAnchor: 'Thomas Nagel (1979); Bernard Williams (1976)',
    stem: 'What subtle contrast distinguishes Thomas Nagel’s conclusion about moral luck from Bernard Williams’s conclusion in their landmark 1976/1979 exchange?',
    options: [
        'Both conclude luck has zero influence on human moral appraisals',
        'Williams treats moral luck as exposing the limits of *systematic Kantian morality* itself (showing non-moral artistic/personal values conflict with luck-free duty), whereas Nagel treats moral luck as an *unresolved internal antinomy* inside our intuitive concept of agency and control',
        'Nagel happily endorses punishing innocent citizens for unlucky genetics',
        'Williams defends Kant’s Groundwork claim that good will shines equally regardless of outcomes',
      ],
    correctIndex: 1,
    correctExplanation:
      'While Williams coined "moral luck" to critique Kantian morality’s illusion of pure immunity ("morality" cannot insulate human life from lucky success or tragedy like Gauguin), Nagel deepened the puzzle into an inescapable skeptical paradox: we *cannot* give up the Control Principle yet *cannot* apply it consistently without dissolving agency itself.',
    teachingTakeaway:
      'Williams uses moral luck to puncture Kantian moral supremacy; Nagel diagnoses moral luck as an inescapable *antinomy* inside agency itself.',
    distractorAnalysis: {
        0: {
        trapName: 'Luck-Denial Error',
        whyTempting: 'Both scrutinize luck.',
        refutation: 'Both famously argue ordinary judgments are thoroughly saturated by luck.',
      },
        2: {
        trapName: 'Strawman Cruelty',
        whyTempting: 'Notices constitutive luck.',
        refutation: 'Nagel highlights constitutive luck precisely because blaming people for temperament feels *unfair* under the Control Principle!',
      },
        3: {
        trapName: 'Kantian Misattribution',
        whyTempting: 'Williams quotes Kant’s jewel metaphor.',
        refutation: 'Williams cites Kant’s "shines like a jewel" passage expressly as the *target* his Gauguin essay refutes.',
      },
      },
  },
  {
    id: 'eth-q221',
    number: 221,
    tier: 'Intermediate',
    subfield: SF.population,
    topic: 'Procreative Asymmetry Basics',
    sourceAnchor: 'Jan Narveson (1978); Jeff McMahan, "Asymmetries in the Morality of Causing People to Exist" (2009)',
    stem: 'What everyday moral intuition constitutes "The Asymmetry" (or Procreative Asymmetry) in population ethics?',
    options: [
      'Parents have an equally strong duty to create every possible happy child as to avoid creating miserable children',
      'There is a strong moral reason *against* bringing a person into existence whose life would be filled with severe suffering, yet *no* comparable duty to bring a happy person into existence merely to add more happiness',
      'Existing people always deserve double the resources of future people',
      'Creating miserable lives is permissible as long as average utility stays positive',
    ],
    correctIndex: 1,
    correctExplanation:
      'Formulated by Jan Narveson ("we are in favor of making people happy, but neutral about making happy people") and analyzed deeply by Jeff McMahan and Derek Parfit, the Asymmetry reflects widespread commonsense intuition—yet proves shockingly hard to justify within standard symmetric consequentialism or person-affecting theory!',
    teachingTakeaway:
      'Procreative Asymmetry: wrong to create a miserable child, yet *not* wrong to omit creating an extra happy child.',
    distractorAnalysis: {
      0: {
        trapName: 'Total Utilitarian Symmetry',
        whyTempting: 'Total Utilitarianism treats +100 and -100 symmetrically.',
        refutation: 'That describes *symmetry* (Total Utilitarianism), the exact standard view the *Asymmetry* rejects!',
      },
      2: {
        trapName: 'Temporal Discounting Error',
        whyTempting: 'Asymmetry sounds like favoring present over future.',
        refutation: 'Procreative Asymmetry compares creating *miserable vs. happy possible people*, not present vs. future cohorts.',
      },
      3: {
        trapName: 'Sadistic Distortion',
        whyTempting: 'Confuses with Average or Critical-Level flaws.',
        refutation: 'The Asymmetry strictly *forbids* knowingly creating miserable lives.',
      },
    },
  },
  {
    id: 'eth-q222',
    number: 222,
    tier: 'Intermediate',
    subfield: SF.population,
    topic: 'Regan vs. Singer on Lifeboat Triage',
    sourceAnchor: 'Tom Regan, The Case for Animal Rights (1983, Ch. 8, "Lifeboat Case")',
    stem: 'In Tom Regan’s controversial "Lifeboat Case" (four normal adult humans and one dog on an overcrowded lifeboat capable of holding only four), why does Regan’s rights view require sacrificing the dog rather than tossing one human overboard—without abandoning equal inherent value?',
    options: [
        'Because dogs lack any moral rights or feelings whatsoever',
        'Because Regan adopts Benthamite aggregate sensory pleasure counts',
        'Because humans own legal property titles over dogs',
        'Because even though all five have equal *inherent value* as subjects-of-a-life, death inflicts a *comparatively greater harm* on a human by foreclosing vastly richer cognitive, social, and future opportunities (*harm magnitude*, not inequality of inherent worth)',
      ],
    correctIndex: 3,
    correctExplanation:
      'Regan defends equal inherent value across subjects-of-a-life, yet resolves tragic non-optional *override* emergencies via his **Worse-Off Principle**: when forced to choose whose death occurs, death harms an adult human more severely by extinguishing far richer opportunities for future satisfaction—allowing prioritizing 4 humans over 1 dog (and even 1 million dogs over 1 human, though critics charge that smells aggregatively uneasy!).',
    teachingTakeaway:
      'Regan’s Lifeboat: equal *inherent value* doesn’t mean equal *harm of death*—richer foreclosed future opportunities tip extreme forced triage.',
    distractorAnalysis: {
        0: {
        trapName: 'Cartesian Misreading',
        whyTempting: 'Sacrificing the dog sounds speciesist.',
        refutation: 'Regan explicitly affirms dogs are full right-holding *subjects-of-a-life*.',
      },
        1: {
        trapName: 'Utilitarian Swap',
        whyTempting: 'Weighs magnitude of harm.',
        refutation: 'Regan restricts harm-magnitude weighing strictly to forced rights-overrides (*Miniride/Worse-Off*), refusing everyday utilitarian exploitation.',
      },
        2: {
        trapName: 'Legal Property Error',
        whyTempting: 'Positive law treats pets as property.',
        refutation: 'Regan’s entire rights theory aims to abolish animal property status.',
      },
      },
  },

  // ADVANCED (Q223 - Q236)
  {
    id: 'eth-q223',
    number: 223,
    tier: 'Advanced',
    subfield: SF.metaethics,
    topic: 'Silk / Schroeder on Moral Conditionals & Uncertainty',
    sourceAnchor: 'Mark Schroeder (2008); Michael Smith (2002) "Evaluation, Uncertainty, and Motivation"',
    stem: 'Why does "degrees of moral certainty vs. degrees of moral importance" create a stubborn puzzle for *expressivists* like Allan Gibbard and Simon Blackburn?',
    options: [
        'Because expressivists deny human beings ever experience uncertainty about ethics',
        'Because truth-apt cognitivists also cannot distinguish credence from severity',
        'Because conditional logic forbids assigning weights between 0 and 1',
        'Because expressivists must cleanly distinguish being *50% confident* that lying is moderately bad from being *100% confident* that lying is 50% less bad—two dimensions (credence vs. severity) that collapse easily inside a single strength-of-disapproval attitude',
      ],
    correctIndex: 3,
    correctExplanation:
      'Michael Smith ("Evaluation, Uncertainty, and Motivation," 2002) demonstrates cognitivists represent *certainty* (`0.5 credence`) separately from *moral severity* (`mildly bad` vs. `heinous`). Expressivists trying to translate moral judgments purely into strength of disapproval struggle to pull apart wavering confidence from mild disapproval!',
    teachingTakeaway:
      'Cognitivism separates *how sure I am* (credence) from *how bad it is* (severity); simple attitude-strength squashes both into one dial!',
    distractorAnalysis: {
        0: {
        trapName: 'Infallibility Caricature',
        whyTempting: 'Mentions certainty.',
        refutation: 'Expressivists explicitly acknowledge moral uncertainty and try to model it via Gibbardian mixtures of hyperplans.',
      },
        1: {
        trapName: 'Cognitivist Projection',
        whyTempting: 'Reverses who has the problem.',
        refutation: 'Cognitivists represent propositions cleanly inside probability functions (`P(Severity = high) = 0.5`).',
      },
        2: {
        trapName: 'Logical Constraint Myth',
        whyTempting: 'Mixes modal and probabilistic logic.',
        refutation: 'Standard subjective probability assigns values smoothly across `[0, 1]`.',
      },
      },
  },
  {
    id: 'eth-q224',
    number: 224,
    tier: 'Advanced',
    subfield: SF.metaethics,
    topic: 'Velleman’s Constitutivism: Self-Understanding',
    sourceAnchor: 'J. David Velleman, The Possibility of Practical Reason (2000) & How We Get Along (2009)',
    stem: 'How does J. David Velleman’s *constitutivism* differ from Christine Korsgaard’s Kantian constitutivism regarding the constitutive aim of human agency?',
    options: [
      'Velleman identifies the constitutive aim of action not with autonomous *universalizable lawgiving*, but with *making sense of oneself* (self-understanding / explanatory intelligibility)—raising the sharp question whether self-understanding alone suffices to generate *moral altruism* rather than coherent villainy',
      'Velleman argues agency has zero constitutive aim whatsoever',
      'Velleman grounds constitutivism strictly in Bentham’s hedonic calculus',
      'Velleman denies human beings ever act for explanatory reasons',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Velleman’s naturalistic constitutivism, full-blooded action aims at *acting for reasons we understand* (knowing what we’re doing, making ourselves intelligible within social expectation). Critics (including Enoch and Korsgaard) object that a *coherent, self-understanding Nazi* makes terrible sense of himself—testing whether "intelligibility" derives genuine impartial morality.',
    teachingTakeaway:
      'Korsgaard = constitutive aim is *unified universalizable self-constitution*; Velleman = constitutive aim is *making sense of oneself* (intelligibility).',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Constitutivist Error',
        whyTempting: 'Enoch attacks constitutivism.',
        refutation: 'Velleman is one of the two most famous champions of *constitutivism* alongside Korsgaard.',
      },
      2: {
        trapName: 'Hedonist Reduction',
        whyTempting: 'Naturalistic framework.',
        refutation: 'Velleman explicitly opposes identifying the aim of agency with pleasure maximization.',
      },
      3: {
        trapName: 'Behaviorist Distortion',
        whyTempting: 'Questions intentional agency.',
        refutation: 'Velleman centers *acting for reasons* and narrative self-understanding.',
      },
    },
  },
  {
    id: 'eth-q225',
    number: 225,
    tier: 'Advanced',
    subfield: SF.consequentialism,
    topic: 'Parfit vs. Scanlon on Intentions in Action',
    sourceAnchor: 'T. M. Scanlon, Moral Dimensions (2008); Derek Parfit, On What Matters Vol. I (2011, Ch. 9)',
    stem: 'In evaluating whether an agent’s *intentions* directly alter an act’s permissibility (e.g., whether a malicious doctor giving needed morphine *hoping* it accelerates death acts impermissibly), how do Aquinas/Nagel and T. M. Scanlon divide?',
    options: [
        'Both conclude giving morphine in terminal care is always strictly forbidden',
        'Aquinas/Nagel hold acting *with the aim of harming* renders the act impermissible directly, whereas Scanlon separates *permissibility* (settled objectively without consulting the doctor’s private motives) from *moral meaning and blameworthiness* (which the malicious doctor’s motive thoroughly corrupts)',
        'Scanlon argues the malicious doctor commits zero moral fault of any kind',
        'Aquinas holds motives never affect moral evaluation of human acts',
      ],
    correctIndex: 1,
    correctExplanation:
      'Scanlon (and Thomson/Rachels/Parfit) notes an absurd consequence of intention-dependent permissibility: if a doctor can save 5 patients with one morphine side-effect, saying "you aren’t *permitted* to inject unless you cleanse your hidden motive first" lets 5 die! Instead, first-order permissibility tracks objective consequences/justificatory principles, while bad intent marks *defect in meaning/character*.',
    teachingTakeaway:
      'If a hateful doctor hates his patient yet gives life-saving standard care, Scanlon says the *act is permissible* (saving the patient!) while the *motive/meaning is blameworthy*.',
    distractorAnalysis: {
        0: {
        trapName: 'Medical Prohibition Myth',
        whyTempting: 'Palliative morphine involves Double Effect.',
        refutation: 'Classical DDE was historically crafted precisely to *permit* proportionate palliative care.',
      },
        2: {
        trapName: 'Moral Acquittal Trap',
        whyTempting: 'Says the act is "permissible."',
        refutation: 'Scanlon condemns the doctor’s vicious quality of will and *moral meaning* fiercely—only refusing to forbid an objectively life-saving act!',
      },
        3: {
        trapName: 'Aquinas Inversion',
        whyTempting: 'Reverses Aquinas.',
        refutation: 'Aquinas (*ST* Ia-IIae q. 18–20) makes the *interior act of will* (intention/end) decisive for moral species.',
      },
      },
  },
  {
    id: 'eth-q226',
    number: 226,
    tier: 'Advanced',
    subfield: SF.consequentialism,
    topic: 'Scheffler’s Afterlife Thought Experiment',
    sourceAnchor: 'Samuel Scheffler, Death and the Afterlife (2013)',
    stem: 'In Samuel Scheffler’s *Death and the Afterlife*, what does the "Doomsday Scenario" (everyone learns humanity will peacefully become completely infertile tomorrow so nobody dies painfully, yet humanity ends cleanly in 80 years) reveal about human *consequentialist and non-consequentialist values*?',
    options: [
        'It proves people care only about maximizing their own personal pleasure before dying',
        'It defends pure time preference (`δ > 0`) discounting future strangers to zero',
        'It shows future generations carry zero relevance to present life meaning',
        'It shows that the value and meaning of our *current present projects* (cancer research, architecture, art, justice) depend far more deeply on humanity’s *collective future survival* than on our own individual immortality',
      ],
    correctIndex: 3,
    correctExplanation:
      'Scheffler notes a striking psychological-axiological asymmetry: knowing *you* will die doesn’t strip cancer research or music composition of value, yet knowing *everyone* stops having children after your generation instantly drains vast human pursuits of point—proving future people matter *constitutively* to our present evaluative framework even on non-utilitarian grounds!',
    teachingTakeaway:
      'Scheffler’s Doomsday Paradox: *humanity’s* afterlife matters even more to the meaning of *your* projects today than your own personal survival!',
    distractorAnalysis: {
        0: {
        trapName: 'Egoistic Hedonism Error',
        whyTempting: 'Doomsday removes posterity.',
        refutation: 'Doomsday specifically shows *non-egoistic* dependence on future strangers sustaining shared values.',
      },
        1: {
        trapName: 'Time-Discounting Inversion',
        whyTempting: 'Mentions future survival.',
        refutation: 'Scheffler demonstrates we care *intensely* about unborn strangers centuries away, refuting pure temporal indifference.',
      },
        2: {
        trapName: 'Opposite Conclusion Error',
        whyTempting: 'Doomsday imagines no future people.',
        refutation: 'The vivid distress induced by the Doomsday Scenario proves future generations *deeply* anchor present meaning.',
      },
      },
  },
  {
    id: 'eth-q227',
    number: 227,
    tier: 'Advanced',
    subfield: SF.deontology,
    topic: 'Darwall’s Second-Personal Standpoint',
    sourceAnchor: 'Stephen Darwall, The Second-Personal Standpoint: Morality, Respect, and Accountability (2006)',
    stem: 'How does Stephen Darwall’s "Second-Personal Standpoint" reinterpret moral obligation (comparing a foot stepped on out of *utilitarian pity* vs. *standing to demand* "Get off my foot!")?',
    options: [
        'Darwall argues nobody ever holds standing to tell another person to stop hurting them',
        'Moral obligation is irreducibly *second-personal* ("I-you" mutual accountability): rather than merely noticing third-person bad pain states from nowhere, wronging someone inherently grants victims standing to *address claims and demand accountability* as equal autonomous persons',
        'Moral obligations hold exclusively when written in second-person English grammar',
        'Third-person objective pain facts suffice alone to explain authoritative rights without accountability',
      ],
    correctIndex: 1,
    correctExplanation:
      'In Darwall’s celebrated example, if someone stands on your foot, asking them to move because "pain is an impersonal bad state" appeals only to *third-personal* value (like fixing a leaky pipe)—missing *second-personal authority* to demand respect ("You’re stepping on *my* foot!"), linking Kantian dignity directly to Strawsonian reactive accountability!',
    teachingTakeaway:
      'Third-person ethics = "Pain is bad, please reduce it." Second-person ethics (Darwall) = "You owe *me* accountability—get off my foot!"',
    distractorAnalysis: {
        0: {
        trapName: 'Claim Denial Error',
        whyTempting: 'Reverses Darwall’s thesis.',
        refutation: 'Second-personal standing to demand accountability is literally the cornerstone of Darwall’s book.',
      },
        2: {
        trapName: 'Grammar Literalism',
        whyTempting: '"Second-person" is a grammatical term.',
        refutation: 'Darwall uses "second-personal" for the *I-you normative structure of mutual address and authority*, across all languages.',
      },
        3: {
        trapName: 'Moore / Nagel Reduction',
        whyTempting: 'Pain facts clearly give reasons.',
        refutation: 'Darwall insists third-personal badness gives reasons to *reduce* pain, yet cannot explain authoritative *moral duty and reactive blame* without second-personal standing.',
      },
      },
  },
  {
    id: 'eth-q228',
    number: 228,
    tier: 'Advanced',
    subfield: SF.deontology,
    topic: 'Held’s Critique of Impartial Justice Sovereignty',
    sourceAnchor: 'Virginia Held, The Ethics of Care: Personal, Political, and Global (2006)',
    stem: 'In Virginia Held’s *The Ethics of Care*, how should moral theory organize the relationship between Care and Justice?',
    options: [
        'Care Ethics abolishes all human rights and constitutional law completely',
        'Justice and Care are identical concepts with different historical spellings',
        'Justice must wholly swallow Care as a minor sentimental subcategory of legal contracts',
        'Care is the *more fundamental and broader* moral framework encompassing personal and global solidarity—within which impartial *justice* rights operate inside appropriate public/legal domains rather than ruling every intimate bond',
      ],
    correctIndex: 3,
    correctExplanation:
      'Rejecting early attempts to subordinate Care as merely private sentiment inside impartial Kantian/Rawlsian Justice, Held argues *care* sustains the very existence and social trust without which justice institutions could never emerge—positioning Care as the comprehensive overarching framework containing specialized justice zones.',
    teachingTakeaway:
      'Held’s reversal: impartial *justice* sits *inside* a broader relational fabric of *care* (since no human survives or learns justice without care first!).',
    distractorAnalysis: {
        0: {
        trapName: 'Anti-Rights Caricature',
        whyTempting: 'Critiques justice supremacy.',
        refutation: 'Held firmly defends legal rights and equality inside political/institutional contexts while insisting Care remains essential even there.',
      },
        1: {
        trapName: 'Identity Collapse Error',
        whyTempting: 'Both aim at human good.',
        refutation: 'Held sharply contrasts justice’s abstract equality/fairness rules with care’s contextual responsiveness to concrete needs.',
      },
        2: {
        trapName: 'Kohlberg / Rawls Subordination',
        whyTempting: 'Standard liberal view.',
        refutation: 'Held explicitly reverses that hierarchy, arguing Care is broader and more foundational than Justice.',
      },
      },
  },
  {
    id: 'eth-q229',
    number: 229,
    tier: 'Advanced',
    subfield: SF.virtue,
    topic: 'Foot’s Natural Goodness (Aristotelian Naturalism)',
    sourceAnchor: 'Philippa Foot, Natural Goodness (2001); Michael Thompson (1995)',
    stem: 'In *Natural Goodness* (2001), how does Philippa Foot revive Aristotelian ethical naturalism without committing Moore’s Naturalistic Fallacy or crude Social Darwinism?',
    options: [
        'By reducing moral goodness to maximizing evolutionary genetic offspring count',
        'By adopting Moore’s non-natural platonic intuition alongside Kant’s dualism',
        'By arguing moral facts depend purely on non-cognitive emotional cheers',
        'By evaluating human virtues as *life-form-dependent Aristotelian necessities*—comparable to how deep oak roots or wolf cooperative hunting evaluate goodness relative to an organism’s *species-characteristic life cycle*, except human flourishing operates via rational practical agency',
      ],
    correctIndex: 3,
    correctExplanation:
      'Drawing from Elizabeth Anscombe and Michael Thompson’s logic of "natural-historical judgments" ("Rabbits run fast to escape predators"), Foot argues moral evaluation isn’t a weird non-natural alien realm—calling someone unjust or cowardly is *grammatically parallel* to diagnosing a defective oak root lacking nourishment for the oak’s characteristic life!',
    teachingTakeaway:
      'Foot’s Natural Goodness: moral virtues track human *life-form necessities* ("what humans need to flourish rationally"), just as deep roots sustain an oak.',
    distractorAnalysis: {
        0: {
        trapName: 'Evolutionary Fitness Trap',
        whyTempting: 'Mentions biology and species.',
        refutation: 'Foot explicitly rejects equating *human* biological flourishing with bare Darwinian reproductive gene-maximization.',
      },
        1: {
        trapName: 'Moorean Swap',
        whyTempting: 'Foot respects Anscombe/Wittgenstein against Moore.',
        refutation: 'Foot wrote *Natural Goodness* explicitly to overthrow Moore’s non-naturalist fact-value chasm!',
      },
        2: {
        trapName: 'Expressivist Swap',
        whyTempting: 'Foot fought Hare’s prescriptivism throughout her career.',
        refutation: 'Foot is one of the 20th century’s staunchest anti-emotivist moral *cognitivist naturalists*.',
      },
      },
  },
  {
    id: 'eth-q230',
    number: 230,
    tier: 'Advanced',
    subfield: SF.virtue,
    topic: 'MacIntyre’s Practice, Narrative & Tradition',
    sourceAnchor: 'Alasdair MacIntyre, After Virtue (1981, Ch. 14–15)',
    stem: 'In Alasdair MacIntyre’s *After Virtue*, how does his three-stage account of virtue protect Neo-Aristotelianism without relying on Aristotle’s obsolete "metaphysical biology"?',
    options: [
        'By replacing virtue completely with Bentham’s utilitarian calculus',
        'By retreating to Nietzschean solitary will-to-power outside community',
        'By adopting Rawls’s ahistorical Veil of Ignorance behind pure rational choice',
        'By grounding virtues sequentially in: (1) *Practices* (excellences achieving internal goods like chess/medicine vs. external wealth/fame), (2) the *Narrative Unity* of an entire human life, and (3) living *Moral Traditions* across history',
      ],
    correctIndex: 3,
    correctExplanation:
      'MacIntyre diagnoses post-Enlightenment moral chaos ("emotivism" masking fragmented remnants!) and rebuilds Aristotelian ethics sociologically: virtues are traits needed to realize *internal goods* of cooperative practices (unlike external prizes!), integrated across a *narrative life-quest* embedded inside an ongoing historical *tradition*.',
    teachingTakeaway:
      'MacIntyre’s 3-Tier Virtue Engine: Internal goods of *Practices* -> *Narrative Unity* of life -> Living *Tradition* (minus ancient biology!).',
    distractorAnalysis: {
        0: {
        trapName: 'Enlightenment Target Swap',
        whyTempting: 'Both reconstruct morality.',
        refutation: 'MacIntyre’s *After Virtue* explicitly attacks the Enlightenment Utilitarian and Kantian projects as doomed failures.',
      },
        1: {
        trapName: 'Nietzschean Foil Error',
        whyTempting: 'MacIntyre titles a famous chapter "Nietzsche or Aristotle?".',
        refutation: 'MacIntyre poses Nietzsche as the rival *anti-virtue* diagnostic alternative—ultimately choosing *Aristotle*, not Nietzsche!',
      },
        2: {
        trapName: 'Liberal Individualist Swap',
        whyTempting: 'Contemporary political classic.',
        refutation: 'MacIntyre is a leading *communitarian* critic of Rawls’s "unencumbered self" behind the Veil.',
      },
      },
  },
  {
    id: 'eth-q231',
    number: 231,
    tier: 'Advanced',
    subfield: SF.psychology,
    topic: 'Setiya’s Guise of the Good Critique',
    sourceAnchor: 'Kieran Setiya, Reasons Without Rationalism (2007); J. David Velleman (1992, "The Guise of the Good")',
    stem: 'How do J. David Velleman and Kieran Setiya challenge the classical Aristotelian-Anscombean "Guise of the Good" thesis ("every intentional action aims at something conceived as good")?',
    options: [
        'By reviving Socratic intellectualism claiming no one ever does bad knowingly',
        'By arguing physical reflexes like knee-jerks count as full intentional moral actions',
        'By arguing an agent can intentionally act out of pure *despair, spite, accidie, or perverse rebellion* ("Evil, be thou my Good" / Satan in *Paradise Lost*) *precisely because* the act seems bad—proving intentional action requires acting for what the agent takes as a *reason* or explanatory motive, not necessarily believing it *good*',
        'By proving human beings never experience negative emotions like spite or boredom',
      ],
    correctIndex: 2,
    correctExplanation:
      'Velleman ("The Guise of the Good," 1992) cites Milton’s Satan and depressed gloom ("I didn’t think smashing the mug was *good* at all—I was furious and wanted to break something!"): intentional agency doesn’t require judging one’s end *good* under moral/evaluative concepts; Setiya similarly defends *desires/beliefs as reasons* without "goodness" as action’s universal target.',
    teachingTakeaway:
      'Smashing a mug in despair refutes naive Guise of the Good: intentional agency doesn’t always paint the chosen act "good"!',
    distractorAnalysis: {
        0: {
        trapName: 'Socratic Inversion',
        whyTempting: 'Socrates held an extreme version of Guise of the Good.',
        refutation: 'Velleman and Setiya directly *refute* Socratic intellectualism and Guise of the Good.',
      },
        1: {
        trapName: 'Sub-Agential Error',
        whyTempting: 'Separates non-good actions.',
        refutation: 'Velleman’s rebellious/spiteful agents act *fully intentionally*, unlike involuntary knee-jerks.',
      },
        3: {
        trapName: 'Psychological Denial',
        whyTempting: 'Sounds optimistic.',
        refutation: 'Velleman expressly highlights sullen despair, spite, and gloom as ordinary real phenomena.',
      },
      },
  },
  {
    id: 'eth-q232',
    number: 232,
    tier: 'Advanced',
    subfield: SF.psychology,
    topic: 'Scanlon’s Judgment-Sensitive Attitudes',
    sourceAnchor: 'T. M. Scanlon, What We Owe to Each Other (1998, Ch. 1, "Reasons")',
    stem: 'Why does T. M. Scanlon replace Humean desire-based motivation with "judgment-sensitive attitudes" and "directed-attention" in *What We Owe to Each Other* Ch. 1?',
    options: [
        'Because judgment-sensitive attitudes apply strictly to unconscious sleep states',
        'Because "desire" in the functional sense is often merely a *consequence* of seeing a reason (being thirsty draws attention to water’s refreshing features; judging a bridge unsafe rationally adjusts fear)—making *normative reasons*, not raw blind urges, fundamental in rational agency',
        'Because Scanlon denies humans ever feel thirst, hunger, or bodily impulses',
        'Because Scanlon accepts Hume’s claim that reason is strictly the inert slave of brute passions',
      ],
    correctIndex: 1,
    correctExplanation:
      'Humeans argue desires motivate and reasons follow desires. Scanlon flips this via *directed-attention desires* and *judgment-sensitive attitudes* (belief, fear, anger, admiration): having a desire usually *is* finding considerations count in favor of an action—meaning normative reasons directly govern rational agency without an extra bare Humean urge!',
    teachingTakeaway:
      'Scanlon’s Ch. 1 reversal: desire isn’t a blind push driving reasons; seeing an object’s *reason-giving* charm IS most of what desiring means!',
    distractorAnalysis: {
        0: {
        trapName: 'Unconscious Confusion',
        whyTempting: 'Talks about sensitivity.',
        refutation: 'Judgment-sensitive attitudes are defined specifically by their *responsiveness to conscious rational assessment* of reasons.',
      },
        2: {
        trapName: 'Bodily Denial Error',
        whyTempting: 'Downplays brute appetites.',
        refutation: 'Scanlon explicitly discusses bodily thirst and hunger—analyzing them as *attention-directing* states presenting reasons to drink.',
      },
        3: {
        trapName: 'Humean Inversion',
        whyTempting: 'Debates Hume.',
        refutation: 'Scanlon’s Ch. 1 is a landmark *anti-Humean* critique of desire-based reasons.',
      },
      },
  },
  {
    id: 'eth-q233',
    number: 233,
    tier: 'Advanced',
    subfield: SF.luck,
    topic: 'Frankfurt’s Ownership & Reasons-Responsiveness Limits',
    sourceAnchor: 'John Martin Fischer & Mark Ravizza (1998, Ch. 8); Alfred Mele (2006)',
    stem: 'Why did John Martin Fischer and Mark Ravizza add a *historical* "taking responsibility" condition onto *moderate reasons-responsiveness*—and why does Alfred Mele’s *Zygote Argument* test even historical compatibilism?',
    options: [
        'Because Mele proved neuroscientists can alter the past backward in time',
        'Because reasons-responsiveness rejects every historical fact about childhood upbringing',
        'Fischer & Ravizza added historical ownership so covertly implanted mechanisms (e.g., sudden brainwashing) fail responsibility; Mele’s *Zygote Argument* (Diana designs Ernie’s initial deterministic zygote knowing Ernie will choose X 30 years later) tests whether deterministic *initial design* erases historical autonomy just like brainwashing',
        'Because Fischer & Ravizza believe human beings possess magical *causa sui* prenatal control',
      ],
    correctIndex: 2,
    correctExplanation:
      'Pure snapshot reasons-responsiveness fails if a mad scientist installs a rational mechanism overnight. Fischer & Ravizza require the agent historically *took ownership* of her mechanism through normal moral development. Mele’s *Zygote Argument* (Diana creates Ernie’s deterministic zygote to perform act A at age 30) forces compatibilists to confront whether *designed* deterministic origins mirror *un-designed* Big Bang determinism!',
    teachingTakeaway:
      'Historical ownership stops instant brainwashing; Mele’s *Zygote Argument* asks why deterministic *design at conception* feels worse than blind Big Bang determinism!',
    distractorAnalysis: {
        0: {
        trapName: 'Sci-Fi Distortion',
        whyTempting: 'Zygote engineering is speculative.',
        refutation: 'Diana works strictly forward in causal deterministic time from Ernie’s zygote, not backward time-travel.',
      },
        1: {
        trapName: 'Ahistorical Time-Slice Error',
        whyTempting: 'Frankfurt’s identification is time-slice/structural.',
        refutation: 'Fischer & Ravizza explicitly *reject* pure ahistorical snapshot views precisely by making ownership *historical*!',
      },
        3: {
        trapName: 'Libertarian Attribution',
        whyTempting: 'History sounds libertarian.',
        refutation: 'Fischer & Ravizza remain strict *semi-compatibilists* denying libertarian alternate possibilities.',
      },
      },
  },
  {
    id: 'eth-q234',
    number: 234,
    tier: 'Advanced',
    subfield: SF.luck,
    topic: 'Wolf’s Sane Deep-Self View & Reason View',
    sourceAnchor: 'Susan Wolf, Freedom Within Reason (1990)',
    stem: 'How does Susan Wolf’s *Reason View* criticize pure "Deep-Self" hierarchical theories (like Frankfurt’s) using the tragic case of *JoJo*, the sadistic dictator’s son?',
    options: [
        'JoJo is fully blameworthy strictly because his father lacked wealth',
        'Wolf defends Frankfurt’s hierarchy as completely immune to manipulated upbringing',
        'Wolf concludes nobody is ever responsible for good deeds, only evil ones',
        'JoJo wholeheartedly endorses his own sadistic cravings at every higher volitional order because his cruel father warped his moral education—proving *sanity* (the ability to track and appreciate *the True and the Good*) is required for deep responsibility, even when an agent’s deep self is thoroughly unified',
      ],
    correctIndex: 3,
    correctExplanation:
      'Wolf exposes a fatal blind spot in Frankfurt/Watson "Real Self" theories: JoJo’s desires and higher-order endorsements fit together *harmoniously* (wholehearted evil!), yet because JoJo’s brutal upbringing deprived him of *normative sanity* (capacity to recognize the True and the Good), blaming him feels cruel—yielding Wolf’s provocative *asymmetry*: praiseworthy good deeds don’t require ability to do otherwise, whereas blameworthy evil deeds do!',
    teachingTakeaway:
      'JoJo test: unified wicked higher-order endorsement still lacks responsibility without *normative sanity* (ability to appreciate the True and Good)!',
    distractorAnalysis: {
        0: {
        trapName: 'Irrelevant Detail',
        whyTempting: 'Mentions dictator father.',
        refutation: 'The issue is moral/epistemic deprivation of normative sanity, not wealth.',
      },
        1: {
        trapName: 'Frankfurt Endorsement Error',
        whyTempting: 'Both build on self-governance.',
        refutation: 'Wolf specifically invented JoJo in *Freedom Within Reason* to *refute* pure Deep-Self theories like Frankfurt’s!',
      },
        2: {
        trapName: 'Asymmetry Reversal',
        whyTempting: 'Wolf famously defends an asymmetry!',
        refutation: 'Wolf holds an agent *is* responsible for **good** deeds without leeway freedom (because doing good tracks Reason!), whereas blaming **bad** deeds requires being able to do right (*track the Good*)!',
      },
      },
  },
  {
    id: 'eth-q235',
    number: 235,
    tier: 'Advanced',
    subfield: SF.population,
    topic: 'Broome on Public vs. Private Carbon Offsetting',
    sourceAnchor: 'John Broome, Climate Matters: Ethics in a Warming World (2012, Ch. 4–5)',
    stem: 'In *Climate Matters*, how does John Broome distinguish *duties of justice* (individual emission restraint/offsetting) from *duties of goodness* (political activism to lower collective global warming)?',
    options: [
        'Broome claims governments carry zero duties to regulate fossil fuels',
        'Broome denies individual flights produce any greenhouse gases',
        'Harming future people via personal emissions violates a strict *duty of justice* (not to injure others for personal convenience), which individuals can neutralize at near-zero net footprint by verified high-quality carbon *offsetting*—whereas political reform fulfills broader *duties of beneficence/goodness*',
        'Broome insists buying offsets is identical to medieval indulgences and always impermissible',
      ],
    correctIndex: 2,
    correctExplanation:
      'Unlike Sinnott-Armstrong (who denied private emissions violate individual duty), Broome argues harming even slightly via expected emissions breaches *justice* (unlike failing to donate to charity, which falls under *goodness*). Crucially, if a real *additionality-verified* offset prevents equal emissions elsewhere, it discharges the private injustice without replacing political duty!',
    teachingTakeaway:
      'Broome’s *Climate Matters*: personal carbon harm = *injustice* (curable via genuine additional offsets); systemic climate advocacy = duty of *goodness/beneficence*.',
    distractorAnalysis: {
        0: {
        trapName: 'Anti-Government Error',
        whyTempting: 'Focuses on personal offsets.',
        refutation: 'Broome devotes half of *Climate Matters* precisely to *governmental* carbon pricing and international treaties.',
      },
        1: {
        trapName: 'Physical Denial',
        whyTempting: 'Misreads "net zero."',
        refutation: 'Broome stresses an individual’s lifetime American/European emissions actually cause severe expected harm—hence the duty to offset!',
      },
        3: {
        trapName: 'Indulgence Critic Conflation',
        whyTempting: 'Walter Sinnott-Armstrong and Robert Goodin compared offsets to indulgences.',
        refutation: 'Broome *explicitly defends* genuine high-integrity offsetting in Ch. 5 against the medieval-indulgences analogy!',
      },
      },
  },
  {
    id: 'eth-q236',
    number: 236,
    tier: 'Advanced',
    subfield: SF.population,
    topic: 'McMahan on Moral Status & Cognitive Capacities',
    sourceAnchor: 'Jeff McMahan, The Ethics of Killing: Problems at the Margins of Life (2002)',
    stem: 'In Jeff McMahan’s *The Ethics of Killing*, how does his "Time-Relative Interest Account" (TRIA) analyze the badness of killing infants, non-human animals, and adult humans differently from standard equal-rights views?',
    options: [
        'He grounds moral status solely in biological species membership (DNA alone)',
        'He argues the tragedy and moral wrongness of killing vary with the strength of *psychological unity* (Parfitian memories, desires, future-directed plans) linking a creature now to its own future—making killing an autonomous adult worse for the victim than killing a newborn or mouse, while still protecting animals from severe suffering under *interest-based* constraints',
        'He assigns identical deontological status to embryos, insects, and adult philosophers',
        'He endorses killing any human sleeping deeply under anesthesia',
      ],
    correctIndex: 1,
    correctExplanation:
      'Applying Parfitian reductionism about personal identity, McMahan separates *time-relative interests* (weighted by psychological connectedness *prudential unity relations* to future goods) from *lifetime well-being*—explaining why killing a fetus/early infant frustrates weak psychological continuity, though critics worry about implications for severely cognitively disabled humans (driving McMahan’s two-tier respect/interest model).',
    teachingTakeaway:
      'McMahan’s TRIA links death’s tragedy to *psychological connectedness* across time (weak in early infancy, strong in adults), breaking simple DNA-speciesism.',
    distractorAnalysis: {
        0: {
        trapName: 'Speciesist Inversion',
        whyTempting: 'Protects humans over animals.',
        refutation: 'McMahan *rejects* bare biological species membership explicitly—treating animals with high cognition symmetrically with humans of comparable psychological unity!',
      },
        2: {
        trapName: 'Flat Equality Swap',
        whyTempting: 'Regan defends flat equal inherent value.',
        refutation: 'McMahan’s whole framework specifically develops *scalar/tiered* moral status sensitive to psychological unity.',
      },
        3: {
        trapName: 'Sleep Fallacy',
        whyTempting: 'Consciousness dims in sleep.',
        refutation: 'Sleeping adults retain full latent dispositional memories, personality, and plans spanning across sleep (*strong* psychological continuity!).',
      },
      },
  },

  // EXPERT (Q237 - Q250)
  {
    id: 'eth-q237',
    number: 237,
    tier: 'Expert',
    subfield: SF.metaethics,
    topic: 'Quietist Non-Naturalism: Scanlon & Parfit vs. Robust Realism',
    sourceAnchor: 'Derek Parfit, On What Matters Vol. II (2011, Ch. 31); T. M. Scanlon, Being Realistic About Reasons (2014)',
    stem: 'How do Derek Parfit’s *Non-Metaphysical Cognitivism* and T. M. Scanlon’s *Domains-of-Discourse Quietism* defend objective moral truth against Mackie’s Queerness without accepting David Enoch’s "Robust Ontological" metaphysics?',
    options: [
      'They hold that irreducibly normative truths ("we have a reason not to torture") do NOT entail spooky non-physical objects sitting in space-time or a ghostly Platonic heaven—the truth of normative claims is settled inside the *domain of practical reasons itself* rather than requiring ontological grounding in empirical physics',
      'They convert into error theorists claiming normative assertions are literally false',
      'They reduce all normative reasons into Benthamite hedonic brain chemistry',
      'They adopt Ayer’s non-cognitivist emotivism while keeping realist vocabulary',
    ],
    correctIndex: 0,
    correctExplanation:
      'Parfit ("Non-Metaphysical Non-Naturalist Cognitivism") and Scanlon (*Being Realistic About Reasons*) compare normative truths to mathematical truths (`7 is prime`): asserting objective truth doesn’t posit causally hovering spooky *entities*! Meanwhile, critics like Tristram McPherson and David Enoch question whether "quietism" genuinely solves ontological parsimony or merely ducks metaphysical explanation.',
    teachingTakeaway:
      'Quietist Realism (Parfit/Scanlon): normative truths exist objectively without *ontological* spooky furniture—just like mathematical truths need no physical address!',
    distractorAnalysis: {
      1: {
        trapName: 'Error Theory Swap',
        whyTempting: 'Rejects spooky non-natural objects.',
        refutation: 'Parfit and Scanlon fiercely *defend* objective normative truths against Mackie’s Error Theory.',
      },
      2: {
        trapName: 'Naturalist Collapse',
        whyTempting: 'Avoids Platonic ghosts.',
        refutation: 'Both remain explicitly *non-naturalist*—rejecting any reduction of reasons to physical/psychological facts.',
      },
      3: {
        trapName: 'Blackburn Quasi-Realism Error',
        whyTempting: 'Looks superficially similar ("Creeping Minimalism"!).',
        refutation: 'Scanlon and Parfit reject expressivism outright—taking normative beliefs as irreducible representations of reasons, not motivational attitudes.',
      },
    },
  },
  {
    id: 'eth-q238',
    number: 238,
    tier: 'Expert',
    subfield: SF.metaethics,
    topic: 'Dasgupta & Rosen on Grounding Normative Bridge Laws',
    sourceAnchor: 'Gideon Rosen, "Normative Necessity" (2020); Shamik Dasgupta (2014)',
    stem: 'In recent metametaphysical ethics, how does distinguishing *metaphysical necessity* from *normative necessity* (Gideon Rosen) offer non-naturalists an escape from McPherson’s brute-supervenience puzzle?',
    options: [
        'By proving moral properties are chemically identical to serotonin',
        'By abolishing all modal concepts in logic and ethics',
        'By demonstrating moral truths hold only in actual Earth cities and nowhere else',
        'By proposing that basic substantive moral principles ("suffering is *pro tanto* bad") hold with *normative necessity* (a primitive non-natural grounding relation) rather than *metaphysical necessity*—meaning non-naturalists reject strict *metaphysical* supervenience while preserving *normative* supervenience across all morally possible worlds!',
      ],
    correctIndex: 3,
    correctExplanation:
      'Most philosophers assumed moral supervenience holds with *strict metaphysical necessity*. Gideon Rosen daringly proposes that if fundamental normative bridge principles hold with *normative necessity* (narrower than broad metaphysical possibility, parallel to nomological physical laws!), then a non-naturalist needn’t posit bizarre brute *metaphysical* ties between distinct existences—at the cost of conceding a bare *metaphysically possible* zombie-moral world!',
    teachingTakeaway:
      'Rosen’s escape: drop strict *metaphysical* supervenience -> keep *normative* supervenience (parallel to natural laws of physics being nomically, not metaphysically, necessary!).',
    distractorAnalysis: {
        0: {
        trapName: 'Naturalist Reduction',
        whyTempting: 'Explains link cleanly.',
        refutation: 'Rosen works specifically on defending coherent *Non-Naturalism*.',
      },
        1: {
        trapName: 'Modal Eliminativism',
        whyTempting: 'Questions metaphysical necessity.',
        refutation: 'Rosen carefully *multiplies* modal distinctions (metaphysical vs. normative necessity), never abandoning modality.',
      },
        2: {
        trapName: 'Parochial Relativism',
        whyTempting: 'Weakens universal modality.',
        refutation: 'Normatively necessary principles still bind *universally* across all morally coherent worlds, not just Earth.',
      },
      },
  },
  {
    id: 'eth-q239',
    number: 239,
    tier: 'Expert',
    subfield: SF.consequentialism,
    topic: 'Greaves on Cluelessness & Expected Utility',
    sourceAnchor: 'Hilary Greaves, "Cluelessness" (Proceedings of the Aristotelian Society, 2016); James Lenman (2000)',
    stem: 'In Hilary Greaves’s analysis of "Cluelessness" (James Lenman’s objection that distant ripple effects make act-consequentialism paralyzed), how does *Simple Cluelessness* differ from *Complex Cluelessness*?',
    options: [
        'Cluelessness disappears completely once we count only immediate 24-hour consequences',
        '*Simple Cluelessness* arises when evidence gives zero clue whether an act’s ripples skew positive or negative (balanced indifference), whereas *Complex Cluelessness* arises when *some* known foreseeable ripple directions pull opposite ways yet remain intractable to weigh quantitatively—exposing deep sensitivity to imprecise probabilities',
        'Simple Cluelessness applies only to Kantians while Complex Cluelessness applies only to Stoics',
        'Greaves proves every charity donation causes strictly negative long-term expected utility',
      ],
    correctIndex: 1,
    correctExplanation:
      'Lenman argued any small intervention changes marriages and birth identities (`Non-Identity!` butterfly ripples across centuries), making total consequences unknowable. Greaves replies: *Simple* symmetry preserves sensible expected value (pushing a kid off train tracks wins in expectation if long-run unknown ripples have symmetric expectation zero!), whereas *Complex* cases (say promoting economic growth in developing nations—more carbon vs. more science!) genuinely defeat sharp cardinal probabilities.',
    teachingTakeaway:
      'Simple cluelessness = unknown symmetric noise cancels out (expected value stays intact); Complex cluelessness = known opposing long-run causal chains resist crisp probability weights.',
    distractorAnalysis: {
        0: {
        trapName: 'Arbitrary Horizon Cheating',
        whyTempting: 'Cuts off ripples at 24 hours.',
        refutation: 'Consequentialism cannot arbitrarily ignore consequences past Tuesday without abandoning outcome impartiality.',
      },
        2: {
        trapName: 'School Misattribution',
        whyTempting: 'Both face uncertainty.',
        refutation: 'Lenman and Greaves explicitly analyze *consequentialist* epistemic paralysis over long-run causal ripples.',
      },
        3: {
        trapName: 'Negative Dogmatism Error',
        whyTempting: 'Cautions against interventions.',
        refutation: 'Greaves specifically *defends* anti-malaria bednets and immediate rescues against Lenman’s blanket cluelessness skepticism!',
      },
      },
  },
  {
    id: 'eth-q240',
    number: 240,
    tier: 'Expert',
    subfield: SF.consequentialism,
    topic: 'Temkin & Persson on Non-Welfarist Deontology',
    sourceAnchor: 'Douglas Portmore (2011); Paul Hurley, Beyond Consequentialism (2009)',
    stem: 'Why does Paul Hurley argue in *Beyond Consequentialism* that the true divide between Consequentialism and Non-Consequentialism lies in **reasons for action** rather than merely **goodness of outcomes**?',
    options: [
        'Hurley proves consequentialists deny outcomes have any moral significance',
        'Hurley demonstrates deontologists forbid preventing disasters under any circumstance',
        'Hurley reduces all moral reasons to evolutionary fitness impulses',
        'Consequentialism derives what agents have *reason to do* strictly from ranking impersonal states of affairs (`good -> right`), whereas Non-Consequentialism holds agent-relative reasons (*relational fidelity, not using others*) directly shape practical agency independently of impersonal outcome ranking (`reasons -> right`, without passing through teleological outcome-ranking first)',
      ],
    correctIndex: 3,
    correctExplanation:
      'Hurley’s meta-normative diagnosis turns the tables on Consequentializers: consequentialism takes **teleological value** (`state S1 is better than S2`) as primitive and tells agents "produce the best." Deontology and Contractualism start from **interpersonal reasons and standards of agency**—showing why packing wrongness into "evaluator-relative outcomes" misses the *deontic* bedrock altogether.',
    teachingTakeaway:
      'Consequentialism = `Outcome Value -> Practical Reasons`; Deontology = `Interpersonal Reasons/Respect -> Rightness` (no teleological middleman!).',
    distractorAnalysis: {
        0: {
        trapName: 'Consequentialist Denial',
        whyTempting: 'Downplays outcomes.',
        refutation: 'Consequentialism literally *centers* outcome ranking—Hurley critiques its claim that *only* outcome ranking grounds reasons.',
      },
        1: {
        trapName: 'Absolutist Caricature',
        whyTempting: 'Deontologists enforce constraints.',
        refutation: 'Hurley focuses on *explanatory structure of reasons*, compatible with moderate threshold clauses.',
      },
        2: {
        trapName: 'Darwinian Reduction',
        whyTempting: 'Discusses agency.',
        refutation: 'Hurley works squarely in rationalist normative theory, never sociobiology.',
      },
      },
  },
  {
    id: 'eth-q241',
    number: 241,
    tier: 'Expert',
    subfield: SF.deontology,
    topic: 'Rawls’s Difference Principle & Cohen’s Incentives Critique',
    sourceAnchor: 'John Rawls (1971, §§12–13); G. A. Cohen, Rescuing Justice and Equality (2008)',
    stem: 'In G. A. Cohen’s landmark critique of John Rawls’s *Difference Principle* ("inequalities are just only if they benefit the worst-off"), why does Cohen argue an egalitarian *personal ethos* is morally indispensable alongside institutional rules?',
    options: [
        'Because Cohen insists "the personal is never political"',
        'Because talented high-earners only "need" huge pay incentives to work hard for the poor if those talented citizens *refuse to endorse the Difference Principle in their own daily personal choices*—contradicting Rawls’s claim that a just society’s citizens genuinely embrace justice as fairness!',
        'Because Cohen demands abolishing every institutional tax system in favor of libertarian anarchy',
        'Because Rawls advocated maximizing average GDP regardless of the poorest citizens',
      ],
    correctIndex: 1,
    correctExplanation:
      'Rawls argued inequalities motivating doctors or executives satisfy the Difference Principle if taxing them down makes everyone poorer. Cohen retorts: *why* do doctors work less at equal pay? Only because they selfishly withhold labor absent extra reward! If citizens truly lived by Rawlsian justice ("basic structure + personal ethos"), they wouldn’t hold society hostage for unequal incentives ("If you’re an egalitarian, how come you’re so rich?").',
    teachingTakeaway:
      'Cohen’s sting against Rawls: unequal market "necessity" assumes talented citizens *don’t* actually apply justice inside personal career choices!',
    distractorAnalysis: {
        0: {
        trapName: 'Feminist Slogan Reversal',
        whyTempting: 'Cohen literally quotes the feminist slogan!',
        refutation: 'Cohen explicitly *endorses* "The personal is political" to extend justice into daily personal ethos!',
      },
        2: {
        trapName: 'Libertarian Inversion',
        whyTempting: 'Critiques Rawls’s inequality allowance.',
        refutation: 'Cohen attacks Rawls from the *radical socialist egalitarian* side (demanding *deeper* equality, not Nozickian laissez-faire!).',
      },
        3: {
        trapName: 'Utilitarian Misreading',
        whyTempting: 'Difference Principle allows unequal incomes.',
        refutation: 'Rawls strictly rejects utilitarian GDP maximization in favor of maximin priority for the worst-off.',
      },
      },
  },
  {
    id: 'eth-q242',
    number: 242,
    tier: 'Expert',
    subfield: SF.deontology,
    topic: 'Ripstein & Kant’s Doctrine of Right vs. Virtue',
    sourceAnchor: 'Immanuel Kant, The Metaphysics of Morals (1797, Ak. 6:218–232); Arthur Ripstein, Force and Freedom (2009)',
    stem: 'In Kant’s *Metaphysics of Morals* (1797), what foundational divide separates the *Doctrine of Right* (*Rechtslehre*, juridical law) from the *Doctrine of Virtue* (*Tugendlehre*, ethics)?',
    options: [
        'Right permits coercing citizens into feeling genuine charitable love',
        'Virtue relies solely on Benthamite pleasure while Right relies on Divine Command',
        'Kant rejects the Categorical Imperative completely inside *The Metaphysics of Morals*',
        'Right governs *external freedom* (compatible freedom of external actions enforceable by legitimate state coercion regardless of motive), whereas Virtue governs *internal self-legislation and obligatory ends* (one’s own perfection and others’ happiness), which *cannot* be coerced without self-contradiction',
      ],
    correctIndex: 3,
    correctExplanation:
      'Crucially clarifying *Groundwork* misunderstandings: Kant strictly forbids governments from coercing inner virtue (*Tugend*)—nobody can legally force you to adopt an inner end or act *from* duty! Coercive juridical *Right* (*Recht*) protects strictly *external equal independence* against force and fraud, while internal *Virtue* requires uncoerced autonomous adoption of obligatory ends.',
    teachingTakeaway:
      'Kant’s 1797 partition: *Recht* (external freedom -> enforceable by state coercion); *Tugend* (inner ends/motives -> non-coercible self-legislation).',
    distractorAnalysis: {
        0: {
        trapName: 'Paternalist State Error',
        whyTempting: 'Obligatory ends sound enforceable.',
        refutation: 'Kant explicitly demonstrates *coercing* inner virtue is conceptually impossible—threats only manufacture outward *legality*, never inner *morality*.',
      },
        1: {
        trapName: 'Utilitarian-Theological Swap',
        whyTempting: 'Mentions happiness and God.',
        refutation: 'Both halves of *Metaphysics of Morals* unfold rigorously from Kant’s pure practical reason and autonomy.',
      },
        2: {
        trapName: 'Textual Inversion',
        whyTempting: '1797 came 12 years after 1785 *Groundwork*.',
        refutation: 'The *Metaphysics of Morals* is literally Kant’s mature systematic *application* of the Categorical Imperative to law and virtue.',
      },
      },
  },
  {
    id: 'eth-q243',
    number: 243,
    tier: 'Expert',
    subfield: SF.virtue,
    topic: 'Aristotle’s Contemplation vs. Practical Life (NE X.7–8)',
    sourceAnchor: 'Aristotle, Nicomachean Ethics I.7 & X.7–8 (1177a12–1179a32)',
    stem: 'What famous interpretive puzzle divides "Inclusivist" (J. L. Ackrill) from "Dominant/Intellectualist" (Richard Kraut) readers regarding *Nicomachean Ethics* Book I vs. Book X?',
    options: [
        'Whether Aristotle wrote Book X before Plato founded the Academy',
        'Whether contemplation requires shutting down practical reason in daily civic life',
        'Whether Aristotle treats *eudaimonia* as an *inclusive whole* combining moral virtues, friendship, and contemplation (Book I’s broad civic picture), or crowns theoretical contemplation (*theōria*) as the *single supreme dominant good* to which ethical action is strictly secondary (Book X.7–8)',
        'Whether Aristotle actually preferred Benthamite bodily pleasures over friendship',
      ],
    correctIndex: 2,
    correctExplanation:
      'Book I.7 suggests *eudaimonia* encompasses all complete excellences of soul (justice, courage, friendship, *and* wisdom), whereas Book X.7–8 unexpectedly elevates *theōria* (godlike philosophical contemplation) as supreme and demotes civic practical virtues to "secondary happiness." Ackrill argues Book I is inclusive; Kraut reconciles them via *hierarchical dominance* without permitting immorality!',
    teachingTakeaway:
      'Ackrill vs. Kraut: does Aristotle define *eudaimonia* as a multi-virtue *basket* (inclusive) or crown *theōria* as the *highest single pinnacle* (dominant)?',
    distractorAnalysis: {
        0: {
        trapName: 'Chronology Myth',
        whyTempting: 'Internal tensions suggest editorial patching.',
        refutation: 'Aristotle entered Plato’s Academy at 17 and composed *NE* decades later at the Lyceum.',
      },
        1: {
        trapName: 'Immoralist Overreach',
        whyTempting: 'Dominant reading sounds ruthless.',
        refutation: 'Even strict Intellectualists (Kraut, Cooper) note Aristotle insists *theōria* never justifies committing injustice to gain leisure time.',
      },
        3: {
        trapName: 'Hedonic Swap',
        whyTempting: 'Book X.1–5 discusses pleasure (*hēdonē*).',
        refutation: 'Aristotle treats pleasure as completing virtuous *activity*, never substituting bodily pleasure for *theōria* or virtue.',
      },
      },
  },
  {
    id: 'eth-q244',
    number: 244,
    tier: 'Expert',
    subfield: SF.virtue,
    topic: 'Garfield & Edelglass: Buddhist Ethics vs. Western Categories',
    sourceAnchor: 'Śāntideva, Bodhicaryāvatāra Ch. 6 & 8; Jay Garfield, Engaging Buddhism (2015, Ch. 9)',
    stem: 'Why do scholars of Buddhist moral philosophy (e.g., Jay Garfield, Amber Carpenter) resist reducing Śāntideva’s Mahāyāna ethics purely to either *Act Utilitarianism* or *Aristotelian Virtue Ethics*?',
    options: [
        'Because Buddhism forbids cultivating patience (*kṣānti*) or generosity (*dāna*)',
        'Because although Buddhist ethics shares consequence-sensitivity (relieving *duḥkha*) and character cultivation (*pāramitās*), it is uniquely grounded in *phenomenological transformation of perception* (*prajñā* realizing *śūnyatā* and interdependence) dissolving the very ego-subject assumed by Western virtue and utility agents',
        'Because Buddhist ethics denies suffering (*duḥkha*) is morally bad',
        'Because Śāntideva endorses Kantian individual rational rights over compassion',
      ],
    correctIndex: 1,
    correctExplanation:
      'While Charles Goodman reads Śāntideva as consequentialist and Damien Keown reads Theravāda ethics as Aristotelian virtue ethics, Jay Garfield emphasizes Buddhist *moral phenomenology*: moral failings flow from cognitive-affective confusion (*avidyā* / *ahaṅkāra* reifying an autonomous ego), so liberating wisdom (*prajñā*) transforms *how we experience self and world*, unifying compassion and wisdom beyond standard Western boxes.',
    teachingTakeaway:
      'Buddhist ethics isn’t just "Eastern utilitarianism" or "Eastern Aristotle": it diagnoses moral failure as perceptual *ego-reification* (*avidyā*), cured jointly by *prajñā* and *karuṇā*.',
    distractorAnalysis: {
        0: {
        trapName: 'Paramita Inversion',
        whyTempting: 'Critiques Aristotelian parallel.',
        refutation: 'Generosity (*dāna*) and patience (*kṣānti*) occupy dedicated chapters (Ch. 5–6) of *Bodhicaryāvatāra*!',
      },
        2: {
        trapName: 'Four Noble Truths Contradiction',
        whyTempting: 'Emptiness sounds nihilistic.',
        refutation: 'The First Noble Truth and Śāntideva Ch. 8 literally pivot on *duḥkha* being unconditionally worthy of removal.',
      },
        3: {
        trapName: 'Kantian Anachronism',
        whyTempting: 'Both value universal moral worth.',
        refutation: 'Kantian autonomous substance-selves directly clash with Buddhist *anātman* and *śūnyatā*.',
      },
      },
  },
  {
    id: 'eth-q245',
    number: 245,
    tier: 'Expert',
    subfield: SF.psychology,
    topic: 'Holton’s Resolution vs. Weakness of Will',
    sourceAnchor: 'Richard Holton, "Intention and Weakness of Will" (Journal of Philosophy, 1999) & Willing, Wanting, Waiting (2009)',
    stem: 'How does Richard Holton’s account of *Weakness of Will* depart dramatically from the classical Aristotle-Davidson definition ("acting against one’s better judgment")?',
    options: [
        'Holton proves resolution-keeping is always irrational stubbornness',
        'Holton reduces willpower strictly to blood sugar concentration in empirical studies',
        'Holton embraces Socratic denial of *both* akrasia and weakness of will',
        'Holton argues genuine *weakness of will* is NOT acting against a normative judgment (that’s *akrasia*)—rather, it is *unreasonably revising a prior settled resolution* under temptation, whereas steadfastness is resisting over-easy re-deliberation!',
      ],
    correctIndex: 3,
    correctExplanation:
      'Using Huckleberry Finn and ordinary resolutions ("I resolved not to smoke at the party!"), Holton separates *akrasia* (acting against current better judgment) from *weakness of will* (caving in and abandoning an adopted resolution too easily—often *convincing yourself* right then to change your judgment so you aren’t even akratic!). Conversely, Huck breaks his judgment *without* abandoning a cowardly temptation, showing non-weakness.',
    teachingTakeaway:
      'Holton’s crisp split: *Akrasia* = acting against current better judgment; *Weakness of Will* = caving on a settled *resolution* under temptation!',
    distractorAnalysis: {
        0: {
        trapName: 'Stubbornness Trap',
        whyTempting: 'Refusing to re-deliberate sounds dogmatic.',
        refutation: 'Holton specifies *unreasonable* or *temptation-driven* revision—rational updating on genuinely new unforeseen evidence isn’t weakness!',
      },
        1: {
        trapName: 'Glucose Reductionism',
        whyTempting: 'Psychologists studied ego-depletion glucose.',
        refutation: 'Holton offers a *philosophical* intention-resolution analysis (building on Bratman), not physiological nutritionism.',
      },
        2: {
        trapName: 'Socratic Surrender',
        whyTempting: 'Critiques standard akrasia framing.',
        refutation: 'Holton actively theorizes both phenomena while separating them conceptually.',
      },
      },
  },
  {
    id: 'eth-q246',
    number: 246,
    tier: 'Expert',
    subfield: SF.psychology,
    topic: 'Kennett & Smith on Self-Control Capacity',
    sourceAnchor: 'Jeanette Kennett, Agency and Responsibility (2001); Michael Smith (1994)',
    stem: 'In Jeanette Kennett and Michael Smith’s analysis of *akrasia* vs. *compulsion*, why must a genuinely *weak-willed* agent still possess the synchronic capacity to exercise self-control at the moment of failure?',
    options: [
        'Because self-control always requires libertarian indeterministic free will',
        'Because Kennett denies compulsions like kleptomania or neurological tics exist',
        'Because weak-willed agents never desire the tempting option',
        'Because if an agent literally *lacked* any psychological capacity to resist an impulse at that moment, she would suffer *compulsion* (excused unfreedom) rather than *weakness of will* (blameworthy failure to use available cognitive focus/self-control strategies)',
      ],
    correctIndex: 3,
    correctExplanation:
      'Kennett distinguishes *recklessness/weakness* from *compulsion*: in true akrasia, the agent *retains* ordinary attentional/cognitive self-control mechanisms (redirecting thoughts, reminding herself of stakes) and simply *fails* to deploy them—whereas a literally irresistible compulsion removes that synchronic self-control capacity altogether.',
    teachingTakeaway:
      'Weakness of will = *had* the brake pedal of attentional self-control and didn’t press it; Compulsion = brake lines actually cut!',
    distractorAnalysis: {
        0: {
        trapName: 'Libertarian Leap',
        whyTempting: '"Could have exercised self-control" sounds libertarian.',
        refutation: 'Kennett and Smith analyze self-control strictly via *compatibilist rational capacities* ("counterfactual responsiveness"), not indeterminism.',
      },
        1: {
        trapName: 'Medical Denial Error',
        whyTempting: 'Sharpens boundary.',
        refutation: 'Kennett relies on the reality of clinical *compulsion* specifically as the boundary separating excused illness from akratic weakness.',
      },
        2: {
        trapName: 'Desire Denial Absurdity',
        whyTempting: 'Confuses weakness with indifference.',
        refutation: 'By definition, an akratic agent *intensely desires* the tempting alternative she acts upon!',
      },
      },
  },
  {
    id: 'eth-q247',
    number: 247,
    tier: 'Expert',
    subfield: SF.luck,
    topic: 'Pereboom vs. Haji on Obligation & Determinism ("Ought Implies Can")',
    sourceAnchor: 'Derk Pereboom, Free Will, Agency, and Meaning in Life (2014, Ch. 6); Ishtiyaque Haji (2002)',
    stem: 'In debates over whether hard incompatibilism destroys *all* moral obligations ("wrongness") alongside basic-desert blameworthiness via Kant’s **"Ought Implies Can"** principle, how does Derk Pereboom reply to Ishtiyaque Haji?',
    options: [
        'Pereboom admits determinism makes murder morally permissible and wonderful',
        'Haji agrees determinism destroys neither PAP nor Kantian *ought implies can*',
        'Pereboom switches to libertarian agent-causation to save "ought implies can"',
        'Pereboom concedes determinism eliminates "could have done otherwise" (*axiological* alternatives), yet retains *morally wrong/bad* judgments and forward-looking *advisability/moral protest* "oughts" that do NOT presuppose alternate-possibility leeway control—separating backward-looking desert blame from forward-looking moral guidance!',
      ],
    correctIndex: 3,
    correctExplanation:
      'Haji argued determinism kills deontic *obligation/wrongness* too (if S couldn’t refrain from murdering, "S ought not have murdered" fails Ought-Implies-Can!). Pereboom distinguishes *ought of blameworthy obligation* (which he drops along with basic desert!) from *axiological goodness/badness* and *ought of moral advisability/protest* ("I can legitimately protest your wrongdoing to influence future conduct without claiming basic retributive desert").',
    teachingTakeaway:
      'Haji: Determinism + OIC kills even *wrongness*! Pereboom: Drop basic-desert blame, yet keep *axiological badness* + *forward-looking protest oughts*!',
    distractorAnalysis: {
        0: {
        trapName: 'Nihilist Caricature',
        whyTempting: 'Drops deontic obligation.',
        refutation: 'Pereboom emphatically insists murder remains *horrifically bad* and rightly prevented/protested.',
      },
        1: {
        trapName: 'Haji Position Reversal',
        whyTempting: 'Mixes up the opponents.',
        refutation: 'Haji’s 2002 *Deontic Morality and Control* explicitly argues determinism *undermines* deontic obligations via OIC!',
      },
        2: {
        trapName: 'Libertarian Conversion',
        whyTempting: 'Defends OIC.',
        refutation: 'Pereboom rejects *both* compatibilism and libertarian agent-causation as empirically/metaphysically untenable.',
      },
      },
  },
  {
    id: 'eth-q248',
    number: 248,
    tier: 'Expert',
    subfield: SF.luck,
    topic: 'Shoemaker’s Three Faces of Responsibility',
    sourceAnchor: 'David Shoemaker, Responsibility from the Margins (2015)',
    stem: 'Why does David Shoemaker propose splitting moral responsibility into three irreducibly distinct dimensions—*Attributability*, *Answerability*, and *Accountability*—to handle marginal cases like psychopaths, clinical depression, and mild autism?',
    options: [
        'Because "attributability" applies exclusively to non-human weather patterns',
        'Because marginal agents can possess one dimension without others: e.g., an autonomous agent acting on weird evaluative values may be *answerable* (reasons-assessed) and *attributable* (character-revealing) without fair *accountability* (blame/sanction) if lacking emotional empathy—whereas Gary Watson and unified theories lump them into one monolith',
        'Because Shoemaker claims psychopaths deserve maximum retributive torture while normal adults don’t',
        'Because Shoemaker eliminates *all* reactive attitudes completely',
      ],
    correctIndex: 1,
    correctExplanation:
      'Building on Gary Watson’s two-faces split (*attributability* vs. *accountability*), Shoemaker adds *answerability* (evaluative reasons-justifiability): different reactive emotions map onto different faces—disdain/admiration track *attributability* (quality of character), disapproval tracks *answerability* (judgment), while anger/resentment/indignation track *accountability* (quality of *regard* for others, absent in psychopaths lacking empathic regard)!',
    teachingTakeaway:
      'Shoemaker’s 3 Faces: *Attributability* (character -> admiration/disdain), *Answerability* (reasons -> critique), *Accountability* (regard -> resentment/sanction).',
    distractorAnalysis: {
        0: {
        trapName: 'Non-Agential Pun',
        whyTempting: 'We "attribute" storms to pressure.',
        refutation: 'In ethics, *attributability* denotes deep agential character traits revealing who the person is.',
      },
        2: {
        trapName: 'Cruelty Reversal',
        whyTempting: 'Psychopaths fail accountability.',
        refutation: 'Shoemaker specifically argues psychopaths are *exempted* from emotional *accountability* blame (while still open to *attributability* assessments as cruel!).',
      },
        3: {
        trapName: 'Anti-Reactive Error',
        whyTempting: 'Subdivides responsibility.',
        refutation: 'Shoemaker builds his entire triadic theory out of *refined Strawsonian reactive emotions*!',
      },
      },
  },
  {
    id: 'eth-q249',
    number: 249,
    tier: 'Expert',
    subfield: SF.population,
    topic: 'Greaves & MacAskill on Strong Longtermism',
    sourceAnchor: 'Hilary Greaves & William MacAskill, "The Case for Strong Longtermism" (2021); William MacAskill, What We Owe the Future (2022)',
    stem: 'What precise axiological thesis defines "Strong Longtermism" (Greaves & MacAskill) as distinct from weak longtermism, and what two epistemic-moral pitfalls most acutely threaten it?',
    options: [
      'Strong Longtermism holds that positively influencing the *far-distant future* (spanning potentially trillions of future beings) is the *key moral priority* of our time—threatened acutely by **fanaticism** (letting tiny cosmic odds swamp present crises) and **cluelessness** (causal unpredictability across millennia)',
      'Strong Longtermism demands sacrificing all existing living generations solely for distant robot colonies regardless of risk',
      'Strong Longtermism argues future people count for zero once time exceeds 100 years',
      'Weak longtermism rejects caring about existential extinction completely',
    ],
    correctIndex: 0,
    correctExplanation:
      'Weak longtermism simply claims the long-run future matters significantly; **Strong Longtermism** claims that in a vast range of realistic decision situations, the *expected value* of shaping the far future (preventing existential catastrophe, safeguarding moral trajectories) dominates our overall moral priority—making *Pascal’s-Mugging fanaticism* and *Lenman’s cluelessness* its sharpest technical challenges.',
    teachingTakeaway:
      'Strong Longtermism = far-future impact is *the* dominant moral priority of our era; its twin bosses to beat are *Fanaticism* and *Cluelessness*.',
    distractorAnalysis: {
      1: {
        trapName: 'Ruthless Caricature',
        whyTempting: 'Critics warn against sacrificing the present.',
        refutation: 'Greaves and MacAskill explicitly endorse deontic rights constraints and emphasize safeguarding present stability *as* key to long-term trajectory.',
      },
      2: {
        trapName: 'Temporal Discount Inversion',
        whyTempting: 'Describes high-discounting opponents.',
        refutation: 'Longtermism rests precisely on rejecting pure time preference (`δ = 0`).',
      },
      3: {
        trapName: 'Weak Longtermism Strawman',
        whyTempting: 'Contrasts strong vs. weak.',
        refutation: 'Weak longtermism deeply prioritizes preventing existential risk too—merely stopping short of declaring far-future impact *the* overriding determinant across almost all acts.',
      },
    },
  },
  {
    id: 'eth-q250',
    number: 250,
    tier: 'Expert',
    subfield: SF.population,
    topic: 'Cross-Traditional Axiological-Moral Synthesis',
    sourceAnchor: 'Aristotle NE I–X; Kant Groundwork; Śāntideva Bodhicaryāvatāra Ch. 8; Derek Parfit On What Matters (2011)',
    stem: 'Synthesizing across global moral traditions and contemporary normative theory, which comparative structural claim holds *strictly accurately*?',
    options: [
        'Confucian *ren* requires abandoning all special filial obligations (*xiao*) in favor of Mozi’s equal universal love',
        'Scanlonian contractualism and Benthamite Act Utilitarianism both endorse sacrificing one innocent technician in the Transmitter Room whenever a billion World Cup viewers lose fifteen minutes of broadcast',
        'Both Kant’s *Groundwork* and Aristotle’s *Nicomachean Ethics* define moral worth exclusively via maximizing sensory pleasure minus pain',
        'Śāntideva’s Ch. 8 reduction of the enduring ego anticipates Derek Parfit’s *Reasons and Persons* anti-egoistic reductionism, while Kant’s Formula of Humanity ("end in itself") contrasts sharply with both utilitarian aggregation and Mengzi’s affective *Four Sprouts* grounding',
      ],
    correctIndex: 3,
    correctExplanation:
      'Only the synthesis pairing Śāntideva’s Ch. 8 with Parfit’s Reductionism states every historical and theoretical claim accurately: Śāntideva’s *anātman* argument in *Bodhicaryāvatāra* Ch. 8 directly parallels Parfit’s Reductionism in *Reasons and Persons* Ch. 14 against egoistic privilege; Kant grounds unconditional dignity in pure practical reason (*Formula of Humanity*) rather than utilitarian aggregation or Mengzi’s innate compassionate sprouts (*ceyin zhi xin*).',
    teachingTakeaway:
      'Grand Synthesis: Śāntideva & Parfit dissolve the ego to expand impartiality; Kant grounds dignity in rational autonomy; Mengzi roots virtue in compassionate sprouts.',
    distractorAnalysis: {
        0: {
        trapName: 'Confucian-Mohist Reversal',
        whyTempting: 'Both appear in classical Chinese ethics.',
        refutation: 'Mengzi fiercely *attacked* Mozi’s impartial *jian ai* precisely to preserve graded filial *xiao*!',
      },
        1: {
        trapName: 'Contractualist Betrayal',
        whyTempting: 'Tests Scanlon’s famous case.',
        refutation: 'Scanlon invented the Transmitter Room specifically to show *contractualism forbids* letting billions of trivial joys outweigh one person’s agony!',
      },
        2: {
        trapName: 'Universal Hedonist Mashup',
        whyTempting: 'Both mention happiness/highest good.',
        refutation: 'Both Aristotle and Kant *explicitly reject* equating morality or the highest good with Benthamite sensory pleasure.',
      },
      },
  },
];

