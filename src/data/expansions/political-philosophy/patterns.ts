import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
} from '../../../types/philosophy.ts';
import { SF } from './concepts.ts';

export const ADDED_PATTERNS: RecurringPattern[] = [
  // 1. Classical & Civic Republican Foundations (3)
  {
    name: 'Soul-State Isomorphism & Functional Harmonies',
    subfield: SF.CLASSICAL_REP,
    mechanics:
      'Classical theorists model civic order on psychological faculties or biological parts—arguing justice requires proper hierarchical ordering of parts rather than arbitrary mechanical parity.',
    canonicalExamples: [
      'Plato’s Republic mapping reason, spirit, and appetite onto guardians, auxiliaries, and producers',
      'Aristotle’s natural teleology locating logos in political association',
      'Cicero’s concordia ordinum across Senate and people',
    ],
    recognitionCue:
      'Look for analogies comparing political regimes to human anatomy, ships, or musical harmony.',
    teachingHook:
      'Show how Plato’s isomorphism solves internal faction only by suppressing individual privacy—provoking Aristotle’s plurality critique.',
    linkedConceptIds: ['plato-philosopher-rule', 'aristotle-politeia-zoon'],
  },
  {
    name: 'Institutionalized Conflict as Liberty Engine',
    subfield: SF.CLASSICAL_REP,
    mechanics:
      'Rather than outlawing partisan division, healthy republican constitutions channel inevitable elite-popular tension through balanced veto and accusation mechanisms.',
    canonicalExamples: [
      'Machiavelli’s defense of Roman patrician-plebeian tumults creating the Tribunate',
      'Aristotle’s mixed politeia checking oligarchs and poor majorities',
      'Pettit’s contestatory checks opposing electoral majoritarianism',
    ],
    recognitionCue:
      'Appears whenever a thinker treats regulated political friction as protective rather than destabilizing.',
    teachingHook:
      'Contrast "harmony-by-suppression" (Hobbes, Plato) with "stability-by-regulated-contestation" (Machiavelli, Pettit, Mouffe).',
    linkedConceptIds: ['machiavelli-virtu-conflict', 'contestatory-democracy', 'mouffe-agonistic-pluralism'],
  },
  {
    name: 'Modal Resilience of Freedom (Across Counterfactual Worlds)',
    subfield: SF.CLASSICAL_REP,
    mechanics:
      'Neo-Roman and republican theories measure freedom not just by whether anyone blocks your act in the actual world, but whether your options survive shifts in another agent’s goodwill across nearby worlds.',
    canonicalExamples: [
      'Skinner’s Roman Digest contrast between free citizen and slave of an indulgent master',
      'Pettit’s non-domination distinguishing non-interfering mastery from checked law',
      'Antipower floors insulating workers from arbitrary employer firing',
    ],
    recognitionCue:
      'Trigger words: "arbitrary discretion," "at another’s mercy," "robustly secure," "kind master."',
    teachingHook:
      'Draw two parallel worlds: in both, the worker walks home unharassed, yet in one the boss holds unchecked arbitrary firing power.',
    linkedConceptIds: ['skinner-neo-roman-liberty', 'non-domination', 'antipower-institutional-check'],
  },

  // 2. Social Contract, Sovereignty & Political Obligation (3)
  {
    name: 'Indivisibility Paradox of Sovereignty',
    subfield: SF.CONTRACT_OBLIG,
    mechanics:
      'Absolutist and decisionist thinkers insist supreme lawmaking cannot be divided or legally checked without spawning civil war or paralyzing emergency authority.',
    canonicalExamples: [
      'Bodin’s perpetual indivisible maiestas above positive statute',
      'Hobbes’s condemnation of mixed monarchy in Leviathan Ch. XIX',
      'Schmitt’s sovereign deciding on the constitutional exception',
    ],
    recognitionCue:
      'Argues that whoever adjudicates disputes between divided branches holds the *real* undivided supremacy.',
    teachingHook:
      'Challenge students with Bodin/Hobbes’s dilemma: if Parliament and King deadlock over emergency funding, who decides without civil war?',
    linkedConceptIds: ['bodin-indivisible-sovereignty', 'hobbesian-covenant', 'schmitt-sovereign-exception'],
  },
  {
    name: 'Justification vs. Content-Independent Obligation Split',
    subfield: SF.CONTRACT_OBLIG,
    mechanics:
      'Analytic obligation theorists pry apart why a state is morally justified in keeping basic order from whether residents owe a blanket moral duty to obey every valid statute simply because it is law.',
    canonicalExamples: [
      'Simmons’s philosophical anarchism distinguishing justification from legitimacy/obligation',
      'Hume’s ship-at-sea dismantling tacit consent while defending utilitarian convention',
      'Klosko’s narrowing of fair play to essential presumptively beneficial public goods',
    ],
    recognitionCue:
      'Notice the phrase "content-independent duty to obey simply because the law commands it."',
    teachingHook:
      'Test with the midnight desert stop-sign thought experiment: zero danger exists—do you have a *political* duty to wait anyway?',
    linkedConceptIds: ['simmons-philosophical-anarchism', 'hume-critique-original-contract', 'fair-play-political-obligation'],
  },
  {
    name: 'Hidden Sub-Contract Unveiling',
    subfield: SF.CONTRACT_OBLIG,
    mechanics:
      'Critical non-ideal theorists excavate an unstated historical pact of subordination (gendered or racialized) beneath apparently universal, colorblind, or gender-neutral social contract rhetoric.',
    canonicalExamples: [
      'Pateman’s Sexual Contract exposing patriarchal marriage/domestic exclusions',
      'Mills’s Racial Contract exposing white supremacy and epistemology of ignorance',
      'Marx’s "On the Jewish Question" exposing formal civic rights masking class alienation',
    ],
    recognitionCue:
      'Exposes how abstract "all individuals" quietly assumed propertied male European heads of household.',
    teachingHook:
      'Compare the move across Pateman (gender), Mills (race), and Marx (class) as three parallel unveilings of formal abstraction.',
    linkedConceptIds: ['pateman-sexual-contract', 'mills-racial-contract-pol', 'historical-rectification-ideal-nonideal'],
  },

  // 3. Liberty, Toleration & Political Liberalism (3)
  {
    name: 'Variable-Fixing Inside Triadic Freedom',
    subfield: SF.LIBERTY_LIB,
    mechanics:
      'Seemingly contradictory definitions of freedom often turn out to fix different values for MacCallum’s three placeholders: who counts as the real agent (X), what counts as an obstacle (Y), and what range of actions counts (Z).',
    canonicalExamples: [
      'MacCallum resolving Berlin’s negative/positive split into X-Y-Z parameters',
      'Rousseau’s "true civic self" vs. Hobbes’s unimpeded physical body for X',
      'Mill’s social conformity and Sen’s lack of capability as expanded Y obstacles',
    ],
    recognitionCue:
      'Whenever two thinkers accuse each other of inventing "fake liberty," check which X, Y, or Z slot changed.',
    teachingHook:
      'Put the three slots on one slide and show how libertarians restrict Y to intentional coercion while capabilities theorists expand Y.',
    linkedConceptIds: ['maccallum-triadic-freedom', 'berlin-value-pluralism', 'harm-principle'],
  },
  {
    name: 'Epistemic Abstinence & Freestanding Justification',
    subfield: SF.LIBERTY_LIB,
    mechanics:
      'To avoid grounding coercion on sectarian metaphysics under pluralist disagreement, political liberalism steps back from declaring rival comprehensive doctrines false, building shared political modules instead.',
    canonicalExamples: [
      'Rawls’s overlapping consensus and burdens of judgment in Political Liberalism',
      'Rawls’s public reason proviso balancing religious discourse with civic justification',
      'Sunstein’s incompletely theorized legal agreements sidestepping deep philosophy',
    ],
    recognitionCue:
      'Key vocabulary: "freestanding," "without declaring comprehensive doctrines false," "overlapping consensus."',
    teachingHook:
      'Contrast Political Liberalism (freestanding module) with Enlightenment Comprehensive Liberalism (Kant/Mill preaching secular autonomy).',
    linkedConceptIds: ['burdens-of-judgment', 'overlapping-consensus-public-reason', 'sunstein-incompletely-theorized'],
  },
  {
    name: 'External Guard vs. Internal Control Dilemma in Group Rights',
    subfield: SF.LIBERTY_LIB,
    mechanics:
      'Multicultural and pluralist liberal theories repeatedly walk a tightrope between shielding minority cultures from majoritarian erasure while refusing to empower traditional elites to suppress internal dissenters.',
    canonicalExamples: [
      'Kymlicka’s strict distinction between external protections and internal restrictions',
      'Okin’s feminist challenge to patriarchal religious/cultural exemptions',
      'Constant’s balance between modern private rights and civic vigilance',
    ],
    recognitionCue:
      'Ask: Does this minority right shield the group *against the outside state*, or coerce *members inside the group*?',
    teachingHook:
      'Contrast Quebec language-sign protections (external protection) against denying group members’ right of exit or girls’ schooling (internal restriction).',
    linkedConceptIds: ['kymlicka-multicultural-citizenship', 'overlapping-consensus-public-reason', 'walzer-complex-equality'],
  },

  // 4. Distributive Justice, Equality & Libertarianism (3)
  {
    name: 'Metric Shift Under Counterexample Pressure',
    subfield: SF.DISTRIBUTIVE,
    mechanics:
      'Each candidate currency of distributive justice collapses under edge-case counterexamples—subjective welfare breaks on expensive tastes & adaptive preferences; raw resources break on disability conversion; luck breaks on harshness.',
    canonicalExamples: [
      'Dworkin rejecting welfare via expensive tastes in favor of equal resources + insurance',
      'Cohen countering Dworkin via unchosen painful cravings -> equal access to advantage',
      'Sen/Nussbaum rejecting primary goods via personal conversion heterogeneity',
    ],
    recognitionCue:
      'Every major post-1971 egalitarian paper introduces a stylized character (champagne-taster, disabled cyclist, reckless biker) to break the rival metric.',
    teachingHook:
      'Build a 4-row matrix of counterexamples: Expensive Tastes, Adaptive Preferences, Disability Conversion, Reckless Biker.',
    linkedConceptIds: ['dworkin-equality-of-resources', 'cohen-luck-egalitarianism', 'capabilities-approach'],
  },
  {
    name: 'Site-of-Justice & Public-Private Boundary Disputes',
    subfield: SF.DISTRIBUTIVE,
    mechanics:
      'Liberal egalitarianism frequently disputes whether justice governs only state coercive institutions ("basic structure") or reaches directly into individual market incentives, personal career choices, and domestic family life.',
    canonicalExamples: [
      'Cohen’s "Where the Action Is" challenging Rawls’s restriction to the basic structure',
      'Okin extending Rawls’s principles of justice inside the gendered household',
      'Nozick challenging patterned taxes inside private voluntary market transfers',
    ],
    recognitionCue:
      'Slogan: "Does justice judge personal choices and ethos, or only coercive background laws?"',
    teachingHook:
      'Compare Cohen ("the personal is political in economic incentives") directly with Rawls’s publicity and personal prerogative replies.',
    linkedConceptIds: ['cohen-incentives-ethos', 'justice-as-fairness', 'pateman-sexual-contract'],
  },
  {
    name: 'Relational vs. Telic Comparative Logic',
    subfield: SF.DISTRIBUTIVE,
    mechanics:
      'Separating equality as a *social relationship among non-dominated citizens* from equality as a *mathematical distribution across isolated well-being numbers* solves classic axiological paradoxes like Levelling Down.',
    canonicalExamples: [
      'Parfit separating comparative telic egalitarianism from absolute prioritarianism',
      'Anderson turning egalitarianism from cosmic luck audits to anti-caste democracy',
      'Walzer’s complex equality blocking tyranny across social spheres rather than flattening income',
    ],
    recognitionCue:
      'Test: Would inequality among people living on non-communicating planets with zero interaction still matter?',
    teachingHook:
      'Use Parfit’s "blinding the sighted" thought experiment alongside Anderson’s "caste-free social dignity" to distinguish both critiques cleanly.',
    linkedConceptIds: ['parfit-prioritarianism-levelling', 'anderson-democratic-equality', 'walzer-complex-equality'],
  },

  // 5. Critical Theory, Marxism & Hegelian Recognition (3)
  {
    name: 'Naturalizing Contingent Historical Structures (Ideology Pattern)',
    subfield: SF.CRITICAL_MARX,
    mechanics:
      'Dominant classes perpetuate asymmetric arrangements by presenting socially constructed market categories, racial hierarchies, or legal rights as eternal, natural, or apolitical common sense.',
    canonicalExamples: [
      'Marx’s commodity fetishism treating social labor relations as innate thing-values',
      'Gramsci’s cultural hegemony operating as sedimented common sense in civil society',
      'Hegel’s critique of isolated pre-social abstract individuals',
    ],
    recognitionCue:
      'Any theory claiming "there is no alternative—this is just natural economic law" triggers ideological naturalization analysis.',
    teachingHook:
      'Show students how Gramsci shifts Marx’s critique from factory floor illusions into schools, journalism, and everyday clichés.',
    linkedConceptIds: ['gramsci-cultural-hegemony', 'hegel-sittlichkeit-civil-society', 'mills-racial-contract-pol'],
  },
  {
    name: 'Co-Originality vs. Foundational Priority',
    subfield: SF.CRITICAL_MARX,
    mechanics:
      'Instead of crowning either individual moral rights OR sovereign democratic will as primary master foundation, discourse theory reveals mutual bootstrapping where each secures the conditions of the other.',
    canonicalExamples: [
      'Habermas uniting private rights and public sovereignty via the Discourse Principle',
      'Arendt pairing plural speech equality with constitutional political founding',
      'Rawls vs. Habermas 1995 exchange over philosopher-monologue vs. live public discourse',
    ],
    recognitionCue:
      'Look for phrases like "mutually presuppose," "circularly enabling," or "gleichursprünglich."',
    teachingHook:
      'Draw a two-arrow feedback loop between Free Speech Rights and Democratic Lawmaking to show neither works solo.',
    linkedConceptIds: ['habermas-co-originality-discourse', 'arendt-vita-activa-natality', 'overlapping-consensus-public-reason'],
  },
  {
    name: 'Repressed Conflict Return (Decisionism & Agonism)',
    subfield: SF.CRITICAL_MARX,
    mechanics:
      'When liberal constitutionalism pretends to replace political power contests with neutral legal rules or managerial consensus, excluded existential conflicts erupt outside institutional channels.',
    canonicalExamples: [
      'Schmitt exposing Weimar normativism’s blindness to emergency sovereign decisions',
      'Mouffe warning technocratic third-way consensus breeds anti-democratic extremism',
      'Arendt warning statelessness strips bare "abstract human rights" devoid of political membership',
    ],
    recognitionCue:
      'Claims that depoliticizing politics into neutral economics or jurisprudence creates dangerous illusions.',
    teachingHook:
      'Contrast Schmitt’s destructive conclusion (embrace mortal friend/enemy) with Mouffe’s constructive rescue (sublimate into democratic agonism).',
    linkedConceptIds: ['schmitt-sovereign-exception', 'mouffe-agonistic-pluralism', 'arendt-vita-activa-natality'],
  },

  // 6. Democracy, Constitutionalism & Public Choice (3)
  {
    name: 'Formal Aggregation Breakdown -> Deliberative Turn',
    subfield: SF.DEMOCRACY_LAW,
    mechanics:
      'Because bare preference-counting yields Arrow cycles, agenda manipulation, and low information, modern democratic theory shifts justification toward preference-transforming deliberation and systemic division of labor.',
    canonicalExamples: [
      'Arrow’s Impossibility Theorem undermining purely aggregative populism',
      'Estlund’s epistemic proceduralism moving beyond pure coin-flip fairness',
      'Mansbridge/Dryzek’s deliberative systems integrating protest, mini-publics, and parliaments',
    ],
    recognitionCue:
      'Pivots from "aggregating fixed private preferences" to "reason-giving across public spheres."',
    teachingHook:
      'Demonstrate how Condorcet preference cycles disappear if pre-vote deliberation creates single-peaked shared issue dimensions.',
    linkedConceptIds: ['arrow-impossibility-condorcet', 'estlund-epistemic-democracy', 'deliberative-systems-democracy'],
  },
  {
    name: 'Institutional Forum-Shopping in Rights Disputes',
    subfield: SF.DEMOCRACY_LAW,
    mechanics:
      'Every proposal to shield fundamental rights from majoritarian passion (judicial review, constitutional courts, epistocratic councils) must itself adopt an internal voting or interpretive mechanism—reopening "who guards the guardians?"',
    canonicalExamples: [
      'Waldron exposing 5–4 Supreme Court decisions as narrow lawyer-majoritarianism',
      'Estlund’s demographic objection rejecting epistocratic voter competency exams',
      'Lafont warning sortition mini-publics cannot shortcut mass citizen judgment',
    ],
    recognitionCue:
      'Expose hidden majoritarianism or bias inside any "expert" or "non-political" institutional fix.',
    teachingHook:
      'Ask: "When the wise council disagrees among itself, how does the council decide?" Almost always by voting!',
    linkedConceptIds: ['waldron-judicial-review-critique', 'estlund-epistemic-democracy', 'deliberative-systems-democracy'],
  },
  {
    name: 'Graduated Fidelity vs. Uncivil Resistance',
    subfield: SF.DEMOCRACY_LAW,
    mechanics:
      'Justified lawbreaking scales inversely with institutional responsiveness: nearly just democracies permit open, nonviolent communicative disobedience, whereas entrenched structural oppression warrants covert or disruptive uncivil resistance.',
    canonicalExamples: [
      'Rawls’s public, nonviolent, penalty-accepting civil disobedience in nearly just societies',
      'King’s "Letter from Birmingham Jail" distinguishing just from unjust positive law',
      'Delmas defending principled uncivil resistance (leaks, sanctuary, obstruction) under severe injustice',
    ],
    recognitionCue:
      'Watch closely for the threshold assumption: "nearly just society with open democratic repair channels."',
    teachingHook:
      'Compare Harriet Tubman’s Underground Railroad or whistleblower leaks against Rawls’s strict publicity rule—exposing Rawls’s ideal-society boundary.',
    linkedConceptIds: ['civil-disobedience-justification', 'simmons-philosophical-anarchism', 'justice-as-fairness'],
  },

  // 7. Global Justice, Borders & Historical Rectification (3)
  {
    name: 'Negative Institutional Harm Reframing',
    subfield: SF.GLOBAL_HIST,
    mechanics:
      'Whenever conservatives or statists dismiss global egalitarianism or reparations as optional positive charity, institutional cosmopolitans reframe the status quo as ongoing *active harm* enforced by shared coercive rules.',
    canonicalExamples: [
      'Pogge showing WTO/TRIPS, borrowing, and resource privileges harm the global poor',
      'Abizadeh showing exclusionary border patrols coerce non-citizens without representation',
      'Táíwò framing global climate-loss transfers as constructive repair of empire-built vulnerability',
    ],
    recognitionCue:
      'Moves the baseline from "passive non-aid" to "actively imposing harmful global institutions."',
    teachingHook:
      'Demonstrate how flipping from *positive duty* to *negative duty* wins over strict libertarians who reject positive welfare rights.',
    linkedConceptIds: ['pogge-cosmopolitan-institutional', 'nagel-statist-coercion', 'historical-rectification-ideal-nonideal'],
  },
  {
    name: 'Closed-Society Idealization Blindspot',
    subfield: SF.GLOBAL_HIST,
    mechanics:
      'Classical and Rawlsian theories frequently begin by modeling a "self-contained closed society" entered only by birth and exited only by death—rendering global trade, colonial extraction, migration, and statelessness invisible at foundation.',
    canonicalExamples: [
      'Rawls’s Law of Peoples treating domestic political culture as the chief cause of poverty',
      'Carens exposing closed birthright citizenship as unexamined feudal privilege',
      'Arendt showing how closed citizen-state models leave stateless refugees without "the right to have rights"',
    ],
    recognitionCue:
      'Catch the methodological assumption: "Suppose society is a self-sufficient cooperative scheme..."',
    teachingHook:
      'Ask students where an iPhone’s cobalt, software, and carbon emissions originate—shattering the closed-society fiction immediately.',
    linkedConceptIds: ['rawls-law-of-peoples', 'carens-open-borders-vs-miller', 'arendt-vita-activa-natality'],
  },
  {
    name: 'Temporal Attenuation vs. Structural Inheritance in Rectification',
    subfield: SF.GLOBAL_HIST,
    mechanics:
      'Historical injustice debates pit counterfactual/identity erosion arguments (Non-Identity, Supersession over time) against enduring structural wealth, power, and environmental asymmetries inherited today.',
    canonicalExamples: [
      'Waldron’s Supersession Thesis on changed resource scarcity over generations',
      'Parfit’s Non-Identity obstacle to harm-based historical claims',
      'Boxill and Táíwò pivoting to continuing unjust enrichment and constructive structural repair',
    ],
    recognitionCue:
      'Look for claims that "present claimants wouldn’t exist had history changed" vs. "present structures carry forward unjust extraction."',
    teachingHook:
      'Separate *compensating a dead individual’s metaphysical counterfactual* from *reforming ongoing inherited resource/climate imbalance*.',
    linkedConceptIds: ['historical-rectification-ideal-nonideal', 'mills-racial-contract-pol', 'entitlement-theory'],
  },
];

export const ADDED_CROSS_CONNECTIONS: CrossConnection[] = [
  {
    targetSuiteId: 'epistemology',
    targetSuiteTitle: 'Epistemology',
    bridgeConcept: 'Epistemic Democracy, Burdens of Judgment & Public Reason',
    structuralParallel:
      'Condorcet truth-tracking, Estlund’s epistemic proceduralism, and Rawls’s burdens of judgment directly apply peer-disagreement and social-epistemic reliability metrics to democratic authority.',
    keyContrast:
      'Pure epistemology seeks truth-conduciveness unconditionally, whereas political liberalism practices "epistemic abstinence" regarding comprehensive doctrines to preserve coercive civic legitimacy.',
    teachingBridge:
      'Connect Rawls’s burdens of judgment directly to epistemology’s deep-disagreement and conciliationism debates.',
  },
  {
    targetSuiteId: 'logic',
    targetSuiteTitle: 'Logic & Hetuvidya',
    bridgeConcept: 'Arrow’s Impossibility Theorem & Preference Cycles',
    structuralParallel:
      'Arrow’s formal social-choice axioms (transitivity, Unrestricted Domain, IIA, Weak Pareto) and Condorcet cycles apply formal order logic and aggregation paradoxes directly to collective political will.',
    keyContrast:
      'Formal logic isolates structural impossibility theorems on bare ordinal rankings, whereas political philosophy asks whether deliberation or cardinal comparisons dissolve cycling in practice.',
    teachingBridge:
      'Teach the Condorcet paradox side-by-side with the discursive dilemma to show how logical inconsistency emerges from perfectly rational individuals.',
  },
  {
    targetSuiteId: 'indian-philosophy',
    targetSuiteTitle: 'Indian Philosophy',
    bridgeConcept: 'Niti vs. Nyaya, Kautilya’s Arthashastra & Buddhist Consent Origins',
    structuralParallel:
      'Sen explicitly retrieves classical Sanskrit jurisprudence (niti vs. nyaya) to critique Rawlsian institutionalism, while the Aggañña Sutta and Kautilya’s Arthashastra develop ancient South Asian contractarian and realist statecraft parallel to Hobbes and Machiavelli.',
    keyContrast:
      'Western contractarians ground individual rights prior to society, whereas classical Indian dharmashastra and Buddhist rajadharma situate sovereign duty inside cosmic-moral order (dharma/matsya-nyaya).',
    teachingBridge:
      'Pair Hobbes’s state of nature directly with the Sanskrit concept of matsya-nyaya ("law of the fishes") in Kautilya and the Mahābhārata.',
  },
  {
    targetSuiteId: 'western-philosophy',
    targetSuiteTitle: 'Western Philosophy',
    bridgeConcept: 'Plato’s Kallipolis, Aristotle’s Politeia, Kant’s Right & Hegel’s Sittlichkeit',
    structuralParallel:
      'Political philosophy’s major normative frameworks are inseparable from overarching metaphysical and epistemological systems in Plato, Aristotle, Locke, Rousseau, Kant, and Hegel.',
    keyContrast:
      'General history of philosophy foregrounds metaphysics and epistemology, while political philosophy tests how those systems justify state coercion, sovereignty, and civic freedom.',
    teachingBridge:
      'Show how Kant’s categorical imperative grounds both Cosmopolitan Right (Toward Perpetual Peace) and Rawls’s Kantian constructivism.',
  },
  {
    targetSuiteId: 'philosophical-schools',
    targetSuiteTitle: 'Philosophical Schools',
    bridgeConcept: 'Cosmopolitan Stoicism, Classical Utilitarianism & Critical Theory',
    structuralParallel:
      'Modern political liberalism, Bentham-Mill utilitarian policy, Gramscian Marxism, and Frankfurt School deliberative democracy emerge directly from enduring historical philosophical schools.',
    keyContrast:
      'Philosophical schools organize worldviews as comprehensive life philosophies, whereas political philosophy asks which norms remain justifiable across citizens of rival schools.',
    teachingBridge:
      'Trace Stoic kosmopolitēs ("citizen of the cosmos") forward into Kant’s Weltbürgerrecht and Pogge’s institutional cosmopolitanism.',
  },
  {
    targetSuiteId: 'philosophy-of-technology',
    targetSuiteTitle: 'Philosophy of Technology',
    bridgeConcept: 'Political Artifacts, Surveillance & Digital Public Spheres',
    structuralParallel:
      'Langdon Winner’s "Do Artifacts Have Politics?" and Foucault’s panoptic disciplinary architecture extend political power analysis from written laws into infrastructures, platforms, and urban design.',
    keyContrast:
      'Philosophy of technology analyzes socio-technical mediation of perception and action, while political philosophy evaluates whether those infrastructural scripts satisfy democratic contestability and non-domination.',
    teachingBridge:
      'Apply Pettit’s non-domination and Habermas’s public sphere directly to platform content moderation and algorithmic city surveillance.',
  },
  {
    targetSuiteId: 'ai-ethics',
    targetSuiteTitle: 'AI Ethics & Alignment',
    bridgeConcept: 'Public Reason for Algorithmic Governance & Veil-of-Ignorance Fairness',
    structuralParallel:
      'Alignment debates over who chooses an AI system’s values mirror Rawls’s reasonable pluralism, public reason, Arrow’s aggregation impossibilities, and Pettit’s contestatory accountability.',
    keyContrast:
      'AI alignment often searches for technical preference-aggregation reward functions, whereas political philosophy proves ordinal preference aggregation faces Arrow’s theorem without democratic legitimation.',
    teachingBridge:
      'Invite AI ethics students to confront Arrow’s Theorem and Rawlsian reasonable pluralism when someone proposes "aligning AI with human values" as if humanity held one consistent utility ranking.',
  },
  {
    targetSuiteId: 'recent-philosophy',
    targetSuiteTitle: 'Recent Philosophy',
    bridgeConcept: 'Rawls-Nozick-Cohen Triad, Habermas & Parfit’s Prioritarianism',
    structuralParallel:
      'Contemporary analytic and continental breakthroughs—from Rawls’s 1971 revival of normative theory through Cohen, Dworkin, Parfit, Habermas, and Foucault—constitute the engine room of modern political philosophy.',
    keyContrast:
      'Recent philosophy spans language, mind, and metaethics broadly, while political philosophy narrows on coercive basic structures, borders, and institutional justice.',
    teachingBridge:
      'Connect Parfit’s Non-Identity Problem in *Reasons and Persons* directly to historical reparations and climate justice in political philosophy.',
  },
  {
    targetSuiteId: 'emerging-philosophy',
    targetSuiteTitle: 'Emerging Fields',
    bridgeConcept: 'Intergenerational Climate Justice, Echo Chambers & Post-Human Demos',
    structuralParallel:
      'Emerging debates on epistemic bubbles (Nguyen), climate justice, longtermism, and digital mini-publics stretch classic contractarian boundaries past living national co-citizens.',
    keyContrast:
      'Classical contract theories assume rough equality of reciprocal power among present adults, breaking down when applied to unborn future generations or AI-mediated information ecosystems.',
    teachingBridge:
      'Ask whether Rawls’s Just Savings Principle or Táíwò’s constructive reparations handles climate debt better than mutual-advantage contractarianism.',
  },
  {
    targetSuiteId: 'philosophy-of-science',
    targetSuiteTitle: 'Philosophy of Science',
    bridgeConcept: 'Popper’s Open Society, Rational Choice Modeling & Idealization',
    structuralParallel:
      'Debates over ideal vs. non-ideal political theory (Mills, Sen, Valentini) mirror philosophy of science debates over idealized scientific models (Cartwright, Weisberg) and Karl Popper’s falsificationist critique of historicist utopias.',
    keyContrast:
      'Scientific idealizations simplify friction for predictive truth, whereas ideal political theories risk becoming normative blindspots that ignore entrenched oppression.',
    teachingBridge:
      'Compare ideal gas models in physics with Rawls’s strict-compliance Original Position—when does an idealization illuminate, and when does it distort?',
  },
];

export const ADDED_DISTRACTORS: KeyDistractor[] = [
  {
    id: 'pol-dist-7',
    trapName: 'Aristotle’s Good Democracy Trap',
    subfield: SF.CLASSICAL_REP,
    severity: 'Classic',
    confusedPair: 'Aristotle’s Politeia vs. Demokratia',
    whySmartLearnersFallForIt:
      'Modern readers equate "democracy" automatically with the praiseworthy ideal of constitutional popular rule.',
    exactDistinction:
      'In Politics III.7, Aristotle labels pure *demokratia* a deviant/corrupt form (rule by the poor majority exclusively for their faction), reserving *politeia* (constitutional polity) for the good mixed regime governing for the common advantage.',
    primarySourceDisproof: 'Aristotle, Politics, Book III, Ch. 7 (1279a22–1279b10) & Book IV, Ch. 11.',
    quickDiagnosticTest:
      'Check whether the regime serves the common good (correct: kingship, aristocracy, politeia) or purely rulers’ factional advantage (deviant: tyranny, oligarchy, democracy).',
    argueToExposeIt:
      'Remind opponents that Aristotle’s critique of *demokratia* isn’t elitist hate of citizens—his ideal *politeia* relies specifically on a large middle class ruling and being ruled in turn.',
  },
  {
    id: 'pol-dist-8',
    trapName: 'Machiavelli’s Harmony Republicanism Error',
    subfield: SF.CLASSICAL_REP,
    severity: 'Subtle',
    confusedPair: 'Ciceronian/Venetian elite concord vs. Machiavellian productive tumults',
    whySmartLearnersFallForIt:
      'Most classical republicans praise civic harmony and condemn class conflict as the death of republics.',
    exactDistinction:
      'In Discourses I.4–5, Machiavelli explicitly rejects aristocratic praise of harmony, arguing that institutionalized conflict between patricians and plebeians created the Roman Tribunate and preserved liberty.',
    primarySourceDisproof: 'Machiavelli, Discourses on Livy (1531), Book I, Ch. 4 ("That the Disunion of the Plebs and the Roman Senate Made That Republic Free and Powerful").',
    quickDiagnosticTest:
      'Ask: Does the text praise Venice/Sparta’s closed elite stability or Rome’s noisy popular tumults? Machiavelli chooses dynamic tumultuous Rome.',
    argueToExposeIt:
      'Quote Discourses I.4 directly: those who condemn Roman tumults overlook that every good law protecting liberty sprang directly from popular-noble friction.',
  },
  {
    id: 'pol-dist-9',
    trapName: 'Bodin = Hobbesian Total Absolutism Trap',
    subfield: SF.CONTRACT_OBLIG,
    severity: 'Lethal',
    confusedPair: 'Jean Bodin’s sovereignty vs. Thomas Hobbes’s Leviathan',
    whySmartLearnersFallForIt:
      'Both Bodin and Hobbes famously insist sovereignty must be perpetual, indivisible, and above ordinary civil statutes.',
    exactDistinction:
      'Bodin explicitly binds his sovereign to divine/natural law, fundamental crown succession rules (leges imperii), and subjects’ pre-existing private property (forbidding taxation without estates’ consent), whereas Hobbes grants the sovereign authority to define civil property.',
    primarySourceDisproof: 'Bodin, Six Books of the Commonwealth (1576), Book I, Ch. 8 (on divine law, fundamental royal laws, and property taxation).',
    quickDiagnosticTest:
      'Check whether the sovereign owns/defines subjects’ property (Hobbes) or cannot tax private property without consent (Bodin).',
    argueToExposeIt:
      'Point out Bodin’s specific limit in I.8: no prince in the world has authority to levy taxes arbitrarily on subjects or take their goods without consent.',
  },
  {
    id: 'pol-dist-10',
    trapName: 'Philosophical = Political Anarchism Swap',
    subfield: SF.CONTRACT_OBLIG,
    severity: 'Classic',
    confusedPair: 'Simmons’s Philosophical Anarchism vs. Political/Insurrectionary Anarchism',
    whySmartLearnersFallForIt:
      'The word "anarchism" evokes abolishing states, rejecting courts, or violent anti-government rebellion.',
    exactDistinction:
      'Simmons’s *philosophical anarchism* simply denies that existing states generate a general, content-independent moral duty to obey law as such; it explicitly acknowledges strong independent moral reasons (against harm/theft) and often favors complying with decent states over chaos.',
    primarySourceDisproof: 'A. John Simmons, Moral Principles and Political Obligations (1979), Ch. 8 & Justification and Legitimacy (2001), Ch. 6.',
    quickDiagnosticTest:
      'Ask whether the position urges dismantling the state immediately (political anarchism) or strictly denies a general moral duty of obedience (philosophical anarchism).',
    argueToExposeIt:
      'Clarify: denying a content-independent *moral obligation to obey* never implies denying *independent moral duties* not to murder or rob—or denying that decent states are preferable to chaos.',
  },
  {
    id: 'pol-dist-11',
    trapName: 'Rousseau’s Amour-Propre = Pure Vice Error',
    subfield: SF.CONTRACT_OBLIG,
    severity: 'Subtle',
    confusedPair: 'Rousseau’s Amour-Propre vs. Hobbesian Vain-Glory',
    whySmartLearnersFallForIt:
      'The Second Discourse diagnoses comparative amour-propre as the root of vanity, envy, inequality, and social corruption.',
    exactDistinction:
      'Unlike amour de soi (isolated self-care), amour-propre is relational esteem-seeking: in *inflamed* hierarchical forms it breeds domination, yet in Emile Book IV and Social Contract Rousseau insists egalitarian civic recognition redirects amour-propre constructively toward justice and mutual respect.',
    primarySourceDisproof: 'Rousseau, Emile (1762), Book IV & Discourse on Inequality (1755), Note XV (as analyzed by N.J.H. Dent & Frederick Neuhouser).',
    quickDiagnosticTest:
      'Check whether the text claims amour-propre can be *educated/egalitarianized* (true Rousseau) or must be eradicated entirely.',
    argueToExposeIt:
      'Show that without relational amour-propre, citizens could never care about mutual equal standing as civic co-legislators—only solitary animal self-preservation.',
  },
  {
    id: 'pol-dist-12',
    trapName: 'Constant = Apolitical Modern Quietism Trap',
    subfield: SF.LIBERTY_LIB,
    severity: 'Subtle',
    confusedPair: 'Constant’s defense of modern civil liberty vs. abandoning political participation',
    whySmartLearnersFallForIt:
      'Constant criticizes ancient direct civic immersion and celebrates modern commerce, privacy, and individual rights.',
    exactDistinction:
      'In the final section of his 1819 lecture, Constant warns explicitly that surrendering political freedom to focus solely on private enjoyment invites despotism; moderns must *combine* private civil independence with active representative political surveillance.',
    primarySourceDisproof: 'Benjamin Constant, "The Liberty of the Ancients Compared with that of the Moderns" (1819), concluding paragraphs.',
    quickDiagnosticTest:
      'Ask: Does Constant advocate replacing political participation with pure private comfort (false), or securing private freedom *via* representative political vigilance (true)?',
    argueToExposeIt:
      'Cite Constant’s own warning: "Far from renouncing either of the two sorts of freedom... we must learn to combine the two together."',
  },
  {
    id: 'pol-dist-13',
    trapName: 'Berlin Value Pluralism = Cultural Relativism Trap',
    subfield: SF.LIBERTY_LIB,
    severity: 'Classic',
    confusedPair: 'Berlin’s Objective Value Pluralism vs. Subjectivist Relativism',
    whySmartLearnersFallForIt:
      'Both deny that one single master moral formula or utopia resolves all moral conflicts identically.',
    exactDistinction:
      'Berlin explicitly rejects relativism: plural values (liberty, equality, fairness, mercy) are *objectively* humanly intelligible and bounded by universal minimum moral horizons (condemning slavery or torture everywhere), even though valid goods collide without a single master ranking.',
    primarySourceDisproof: 'Isaiah Berlin, "Two Concepts of Liberty" (1958) & "Alleged Relativism in Eighteenth-Century European Thought" (1980).',
    quickDiagnosticTest:
      'Can two incompatible choices both reflect real objective values without declaring "anything goes"? Yes = Pluralism; No universal limits = Relativism.',
    argueToExposeIt:
      'Point out Berlin’s minimum moral horizon test: we understand *why* Spartan discipline clashes with Athenian creativity objectively, yet neither justifies Nazi cruelty.',
  },
  {
    id: 'pol-dist-14',
    trapName: 'Rawls 1971 = Rawls 1993 Conflation',
    subfield: SF.LIBERTY_LIB,
    severity: 'Lethal',
    confusedPair: 'Comprehensive Kantian autonomy (A Theory of Justice) vs. Freestanding Political Liberalism',
    whySmartLearnersFallForIt:
      'Both books endorse the exact same Two Principles of Justice and the Original Position.',
    exactDistinction:
      'In 1971 (Part III), Rawls argued citizens affirm justice as congruent with a comprehensive Kantian conception of autonomous human nature; in 1993 (*Political Liberalism*), recognizing the burdens of judgment, he recasts justice as a strictly *freestanding political module* endorsed by citizens’ diverse comprehensive doctrines via overlapping consensus.',
    primarySourceDisproof: 'John Rawls, Political Liberalism (1993), Introduction (pp. xv–xviii) & Lecture II–IV.',
    quickDiagnosticTest:
      'Check whether stability rests on *shared Kantian autonomy* (1971) or *diverse doctrines converging on a freestanding political module* (1993).',
    argueToExposeIt:
      'Ask why Rawls wrote *Political Liberalism* at all: to solve the internal instability of *Theory* Part III under reasonable religious and philosophical pluralism.',
  },
  {
    id: 'pol-dist-15',
    trapName: 'Public Reason = Ban on Religious Arguments Trap',
    subfield: SF.LIBERTY_LIB,
    severity: 'Subtle',
    confusedPair: 'Rawls’s Exclusive Public Reason vs. The Wide Proviso',
    whySmartLearnersFallForIt:
      'Early readings of Lecture VI sounded as if citizens may never cite religious or comprehensive doctrines in political debate.',
    exactDistinction:
      'In the Paperback Introduction and "The Idea of Public Reason Revisited" (1997), Rawls explicitly adopts the *wide view* with *the proviso*: comprehensive religious or philosophical reasons ARE welcome in public political discussion, provided proper public political reasons are offered in due course.',
    primarySourceDisproof: 'John Rawls, "The Idea of Public Reason Revisited" (University of Chicago Law Review, 1997), §4 ("The Proviso").',
    quickDiagnosticTest:
      'May abolitionists cite Scripture in public debate under mature Rawls? Yes—so long as shared political reasons also justify the constitutional rule.',
    argueToExposeIt:
      'Point critics straight to Rawls’s own examples of Abolitionism and the Civil Rights Movement satisfying the proviso.',
  },
  {
    id: 'pol-dist-16',
    trapName: 'Kymlicka Internal Restriction Conflation',
    subfield: SF.LIBERTY_LIB,
    severity: 'Subtle',
    confusedPair: 'External protections (group vs. larger society) vs. Internal restrictions (group vs. own members)',
    whySmartLearnersFallForIt:
      'Both are labeled "group-differentiated minority rights" in multiculturalism debates.',
    exactDistinction:
      'Kymlicka endorses *external protections* shielding a minority culture’s language/land from majority assimilation, while strictly rejecting *internal restrictions* empowering group leaders to curtail individual members’ basic civil rights or exit.',
    primarySourceDisproof: 'Will Kymlicka, Multicultural Citizenship (1995), Ch. 3 ("Two Kinds of Collective Rights", pp. 35–44).',
    quickDiagnosticTest:
      'Who is constrained by the rule? If the larger majority state -> external protection; if dissenting members inside the minority -> internal restriction.',
    argueToExposeIt:
      'Use Kymlicka’s exact test on any case: liberals protect cultures *for the sake of individual members’ meaningful choices*, never to trap dissenters.',
  },
  {
    id: 'pol-dist-17',
    trapName: 'Rawls as "Luck Egalitarian" Trap',
    subfield: SF.DISTRIBUTIVE,
    severity: 'Lethal',
    confusedPair: 'Rawls’s Justice as Fairness vs. Dworkin/Cohen Luck Egalitarianism',
    whySmartLearnersFallForIt:
      'Rawls famously calls natural talents and social class "arbitrary from a moral point of view," sounding identical to luck egalitarianism.',
    exactDistinction:
      'Unlike luck egalitarians (Dworkin, Cohen), Rawls does NOT calibrate individual payouts by auditing brute luck vs. voluntary option luck; his Difference Principle maximizes the primary-goods floor of the *worst-off social class* while leaving earned inequalities unpenalized if they boost that class—and rejecting direct handicap compensation outside basic healthcare.',
    primarySourceDisproof: 'John Rawls, Justice as Fairness: A Restatement (2001), §§16–20; Samuel Scheffler, "What Is Egalitarianism?" (2003).',
    quickDiagnosticTest:
      'Would a reckless gambler who squanders his fortune receive zero bailout? Luck egalitarianism (strict) says yes; Rawls’s social minimum / Anderson say no.',
    argueToExposeIt:
      'Quote Rawls’s explicit institutional focus: justice regulates the *basic structure* via primary goods, never tracking cosmic merit or personal luck-audits.',
  },
  {
    id: 'pol-dist-18',
    trapName: 'Prioritarianism = Telic Egalitarianism Swap',
    subfield: SF.DISTRIBUTIVE,
    severity: 'Lethal',
    confusedPair: 'Parfit’s Prioritarianism vs. Telic Egalitarianism',
    whySmartLearnersFallForIt:
      'In practice, both strongly favor transferring resources from wealthy groups to impoverished groups.',
    exactDistinction:
      'Egalitarianism is inherently *comparative/relational* (concerned with gaps between A and B, thus saying levelling down helps in one respect); Prioritarianism is *non-comparative* (a gain to A matters more solely because A’s absolute welfare level is low, regardless of whether B exists).',
    primarySourceDisproof: 'Derek Parfit, "Equality and Priority" (Ratio, 1997), §§III–VII.',
    quickDiagnosticTest:
      'Check response to the Levelling Down world where the rich lose half and the poor gain zero: is anything good about it? Yes = Telic Egalitarian; Zero = Prioritarian.',
    argueToExposeIt:
      'Ask Parfit’s diagnostic question: "Would helping a poor person matter less if everyone else were equally poor?" Prioritarianism says NO; comparative equality struggles.',
  },
  {
    id: 'pol-dist-19',
    trapName: 'Walzer Simple Equality / Relativism Confusion',
    subfield: SF.DISTRIBUTIVE,
    severity: 'Subtle',
    confusedPair: 'Walzer’s Complex Equality vs. Simple Monetary Equality',
    whySmartLearnersFallForIt:
      'Spheres of Justice champions radical egalitarianism and strict market limits.',
    exactDistinction:
      'Walzer *welcomes* steep unequal distribution inside separate spheres (Olympic medals, academic honors, market profits) so long as dominance in one sphere (money) cannot purchase across boundaries into political office, medicine, or verdicts ("tyranny").',
    primarySourceDisproof: 'Michael Walzer, Spheres of Justice (1983), Ch. 1 ("Complex Equality", pp. 17–20).',
    quickDiagnosticTest:
      'Does the policy equalize everyone’s wealth (simple) or build firewalls blocking money from buying votes and healthcare (complex)?',
    argueToExposeIt:
      'Remind readers of Walzer’s line: "No citizen’s standing in one sphere or with regard to one social good can be undercut by his standing in some other sphere."',
  },
  {
    id: 'pol-dist-20',
    trapName: 'Gramsci Hegemony = Simple State Propaganda Trap',
    subfield: SF.CRITICAL_MARX,
    severity: 'Classic',
    confusedPair: 'Gramscian Cultural Hegemony vs. Crude Brainwashing / State Censorship',
    whySmartLearnersFallForIt:
      'Informal discussions equate "hegemony" with top-down state lies or coercive censorship.',
    exactDistinction:
      'For Gramsci, hegemony works through *active negotiated consent* inside civil society (schools, churches, unions, common sense) where the ruling bloc incorporates enough genuine popular concessions and moral/intellectual leadership that subaltern groups embrace the order voluntarily.',
    primarySourceDisproof: 'Antonio Gramsci, Selections from the Prison Notebooks (written 1929–1935), pp. 12, 161, 244–247.',
    quickDiagnosticTest:
      'Does power work by guns/police alone (domination) or negotiated moral-intellectual consent in civil society (hegemony)?',
    argueToExposeIt:
      'Point to Gramsci’s War of Position: you cannot defeat hegemony solely by seizing parliament or smashing censor boards—you must build a counter-hegemonic culture.',
  },
  {
    id: 'pol-dist-21',
    trapName: 'Arendt Power = Violence Scaling Trap',
    subfield: SF.CRITICAL_MARX,
    severity: 'Lethal',
    confusedPair: 'Hannah Arendt’s "Power" vs. Max Weber’s coercive "Domination/Violence"',
    whySmartLearnersFallForIt:
      'Standard sociology (Weber) treats violence as simply the most extreme instrument or manifestation of political power.',
    exactDistinction:
      'Arendt argues *power* and *violence* are opposites: power is the human capacity to act in plural concert and never belongs to one person; violence is purely instrumental—a dictator using tanks has maximum violence precisely when genuine popular power has collapsed.',
    primarySourceDisproof: 'Hannah Arendt, On Violence (1970), Part II & The Human Condition (1958), §28.',
    quickDiagnosticTest:
      'Check: When a military junta shoots unarmed protesters, is it showing maximum *power* (Weberian view) or *violence substituting for lost power* (Arendt)?',
    argueToExposeIt:
      'Quote Arendt’s crisp maxim from *On Violence*: "Power and violence are opposites; where the one rules absolutely, the other is absent."',
  },
  {
    id: 'pol-dist-22',
    trapName: 'Mouffe = Schmittian Authoritarianism Error',
    subfield: SF.CRITICAL_MARX,
    severity: 'Subtle',
    confusedPair: 'Mouffe’s Democratic Agonism vs. Schmitt’s Existential Friend-Enemy Antagonism',
    whySmartLearnersFallForIt:
      'Mouffe draws openly on Carl Schmitt to attack Rawls and Habermas on consensus.',
    exactDistinction:
      'Whereas Schmitt demands homogeneous substantive equality within a demos and treats political outsiders as mortal *enemies* to be vanquished, Mouffe *sublimates* antagonism into *agonism*—democratic *adversaries* who contest fiercely while sharing commitment to liberty and equality.',
    primarySourceDisproof: 'Chantal Mouffe, The Democratic Paradox (2000), Chs. 2 & 4 ("For an Agonistic Model of Democracy").',
    quickDiagnosticTest:
      'Are opponents *mortal enemies* sharing no rules (Schmitt) or *legitimate adversaries* sharing democratic ground rules (Mouffe)?',
    argueToExposeIt:
      'Use Mouffe’s own formulation: her goal is thinking *with* Schmitt *against* Schmitt—keeping the conflictual dimension of the political while preserving pluralist democracy.',
  },
  {
    id: 'pol-dist-23',
    trapName: 'Condorcet Unconditional Crowd-Wisdom Trap',
    subfield: SF.DEMOCRACY_LAW,
    severity: 'Classic',
    confusedPair: 'Condorcet Jury Theorem with >0.5 independent competence vs. Correlated/Sub-0.5 Herd Voting',
    whySmartLearnersFallForIt:
      'Popular summaries quote Condorcet as proving "large majorities are always right."',
    exactDistinction:
      'Mathematically, if average individual competence drops *below* 0.5 (e.g., systematic propaganda or cognitive bias), or if voters copy one another instead of judging independently, Condorcet’s theorem flips *in reverse*—driving large majorities toward near-certain *error*!',
    primarySourceDisproof: 'Marquis de Condorcet (1785); David Estlund, Democratic Authority (2008), Ch. 12.',
    quickDiagnosticTest:
      'Check two thresholds: Is individual accuracy > 0.5, and are judgments statistically independent?',
    argueToExposeIt:
      'Plug 0.45 competence into Condorcet’s formula: as N grows toward infinity, majority accuracy plunges toward 0%—proving epistemic democracy needs independent informed deliberation, not raw headcounts.',
  },
  {
    id: 'pol-dist-24',
    trapName: 'Arrow Theorem = "Democracy Impossible" Trap',
    subfield: SF.DEMOCRACY_LAW,
    severity: 'Subtle',
    confusedPair: 'Arrow’s impossibility for pure ordinal rank-aggregation vs. impossibility of democracy itself',
    whySmartLearnersFallForIt:
      'William Riker’s influential *Liberalism Against Populism* famously weaponized Arrow to declare populist democracy meaningless.',
    exactDistinction:
      'Arrow’s theorem strictly governs functions mapping *unrestricted profiles of purely ordinal rankings* satisfying IIA and Pareto; expanding inputs to include cardinal utility comparisons (Sen), deliberative domain structuring (single-peakedness), or approval/range metrics avoids the formal impossibility.',
    primarySourceDisproof: 'Amartya Sen, Collective Choice and Social Welfare (1970/2017), Chs. 3–7; Arrow (1963).',
    quickDiagnosticTest:
      'Ask: Does the system rely purely on bare ordinal preference orderings (Arrow-vulnerable) or allow interpersonal welfare/deliberative framing?',
    argueToExposeIt:
      'Note that Arrow himself worked closely with Sen and rejected Riker’s anti-democratic fatalism.',
  },
  {
    id: 'pol-dist-25',
    trapName: 'Waldron Anti-Review = Blanket Anti-Court Error',
    subfield: SF.DEMOCRACY_LAW,
    severity: 'Subtle',
    confusedPair: 'Waldron’s targeted objection to strong strike-down review vs. opposing all judicial checks everywhere',
    whySmartLearnersFallForIt:
      'Critics often ask "Would Waldron let an authoritarian parliament abolish minority voting without courts stepping in?"',
    exactDistinction:
      'Waldron’s 2006 "Core Case" explicitly assumes four baseline preconditions (working democratic elections, impartial judiciary, broad commitment to rights, good-faith disagreement about rights)—conceding that where minorities are disenfranchised or legislatures dysfunctional, judicial protection is justified; moreover he accepts *weak* judicial review.',
    primarySourceDisproof: 'Jeremy Waldron, "The Core of the Case Against Judicial Review" (Yale Law Journal, 2006), pp. 1353–1369.',
    quickDiagnosticTest:
      'Check if all 4 democratic assumptions hold and whether the court holds final *strike-down* supremacy (strong) vs. advisory *incompatibility* power (weak).',
    argueToExposeIt:
      'Remind opponents of Waldron’s distinction between strong-form judicial strike-down (US) and weak-form declarative review (UK Human Rights Act).',
  },
  {
    id: 'pol-dist-26',
    trapName: 'Kant’s Cosmopolitan Right = World State / Open Settlement Trap',
    subfield: SF.GLOBAL_HIST,
    severity: 'Classic',
    confusedPair: 'Kant’s Hospitality Right (Besuchsrecht) & Federation vs. Global World-State & Settlement Right (Gastrecht)',
    whySmartLearnersFallForIt:
      'The phrase "cosmopolitan right" sounds like advocating borderless world government and permanent migration rights everywhere.',
    exactDistinction:
      'In *Toward Perpetual Peace* (1795), Kant explicitly rejects a coercive single world state ("soulless despotism") in favor of a voluntary pacific federation, and restricts Cosmopolitan Right strictly to *universal hospitality* (temporary peaceful visit, NOT permanent settlement or colonial conquest).',
    primarySourceDisproof: 'Immanuel Kant, Toward Perpetual Peace (1795), Second & Third Definitive Articles.',
    quickDiagnosticTest:
      'Distinguish *Besuchsrecht* (right to visit peacefully without violent rejection, especially if turned away means death) from *Gastrecht* (right to settle uninvited).',
    argueToExposeIt:
      'Point out Kant’s explicit condemnation of European trading companies exploiting hospitality to conquer India and America.',
  },
  {
    id: 'pol-dist-27',
    trapName: 'Rawls Global Difference Principle Projection',
    subfield: SF.GLOBAL_HIST,
    severity: 'Lethal',
    confusedPair: 'Beitz/Pogge Global Difference Principle vs. Rawls’s own Law of Peoples',
    whySmartLearnersFallForIt:
      'Charles Beitz famously extended A Theory of Justice globally in 1979, so students assume Rawls endorsed a global Difference Principle.',
    exactDistinction:
      'In *The Law of Peoples* (1999), Rawls explicitly *rejects* a global Difference Principle—substituting a cut-off *Duty of Assistance* that stops once burdened societies reach decent self-sustaining political institutions, even if wide global wealth inequality persists.',
    primarySourceDisproof: 'John Rawls, The Law of Peoples (1999), §§15–16 ("Distributive Justice Among Peoples").',
    quickDiagnosticTest:
      'Does redistribution end once a society becomes decently well-ordered (Rawls’s Duty of Assistance) or continue to lift the globally poorest indefinitely (Beitz/Pogge)?',
    argueToExposeIt:
      'Cite Rawls’s famous two-country example (§16.2): if two well-ordered societies start equal and one industrializes while the other chooses pastoral leisure, Rawls denies the industrial one owes endless perpetual redistribution.',
  },
  {
    id: 'pol-dist-28',
    trapName: 'Pogge Positive Charity vs. Negative Institutional Harm Swap',
    subfield: SF.GLOBAL_HIST,
    severity: 'Subtle',
    confusedPair: 'Singer’s Positive Rescue Duty vs. Pogge’s Negative Institutional Non-Harm Duty',
    whySmartLearnersFallForIt:
      'Both Singer and Pogge demand radical resource transfers from affluent nations to end global poverty.',
    exactDistinction:
      'Singer relies on a *positive duty* of impartial rescue (like saving a drowning child we had no part in pushing); Pogge bypasses charity debates entirely by arguing affluent governments violate a strict *negative duty* not to impose impoverishing global rules (borrowing/resource privileges, TRIPS).',
    primarySourceDisproof: 'Thomas Pogge, World Poverty and Human Rights (2002), Introduction & Ch. 1.',
    quickDiagnosticTest:
      'Ask: Did the rich agent merely fail to rescue a stranger (Singer), or help design and enforce the rules causing deprivation (Pogge)?',
    argueToExposeIt:
      'Show why Pogge wins debates against libertarians who reject positive duties: libertarians still strictly affirm negative duties against active harm!',
  },
];
