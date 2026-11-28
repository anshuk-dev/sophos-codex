import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
  TeachingScript,
} from '../../../types/philosophy.ts';
import { SF } from './concepts.ts';

export const ADDED_CHAINS: ConceptualChain[] = [
  {
    id: 'republican-constitutional-arc',
    title: 'The Civic Republican Lineage: From Polis Harmony to Contestatory Antipower',
    subfield: SF.CLASSICAL_REP,
    arcSummary:
      'Follows how republican political theory transforms from classical soul-polis rule and mixed constitutions into Machiavellian institutional conflict and modern neo-Roman non-domination.',
    synthesisTakeaway:
      'Republicanism proves that the opposite of tyranny is not merely absence of state action, but robust constitutional empowerment guaranteeing no agent wields unchecked discretionary power over citizens.',
    linkedConceptIds: [
      'plato-philosopher-rule',
      'aristotle-politeia-zoon',
      'machiavelli-virtu-conflict',
      'skinner-neo-roman-liberty',
      'non-domination',
      'contestatory-democracy',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Epistemic Guardianship in Kallipolis',
        thinkerOrText: 'Plato, Republic (c. 375 BCE), Books IV–VII',
        claim:
          'Only dialectical knowledge of the Good qualifies guardians to align civic classes harmoniously without faction.',
        transitionWhy:
          'Aristotle objects that abolishing family and property over-unifies the city into a household, erasing plural political speech among equals.',
      },
      {
        stepNumber: 2,
        label: 'Middle-Class Politeia & Civic Friendship',
        thinkerOrText: 'Aristotle, Politics (c. 335 BCE), Books III–IV',
        claim:
          'Constitutional stability comes from balancing oligarchy and democracy around a middling citizenry who rule and are ruled in turn.',
        transitionWhy:
          'Machiavelli argues Aristotle still over-estimates elite harmony and misses how plebeian tumults actively guard freedom.',
      },
      {
        stepNumber: 3,
        label: 'Productive Class Tumults',
        thinkerOrText: 'Machiavelli, Discourses on Livy (1531), Book I, Chs. 2–6',
        claim:
          'Institutionalizing conflict between nobles and plebs (via the Roman Tribunate) generates liberty-protecting laws.',
        transitionWhy:
          'Early modern absolutists like Bodin and Hobbes push back, claiming divided sovereignty inevitably collapses into civil war.',
      },
      {
        stepNumber: 4,
        label: 'Hobbesian Narrowing vs. Neo-Roman Liberty',
        thinkerOrText: 'Quentin Skinner, Liberty before Liberalism (1998)',
        claim:
          'Hobbes reduces liberty to absence of physical impediments to erase the neo-Roman insight that living under arbitrary royal prerogative is servitude.',
        transitionWhy:
          'Pettit formalizes Skinner’s historical retrieval into a rigorous contemporary normative framework.',
      },
      {
        stepNumber: 5,
        label: 'Non-Domination & Antipower',
        thinkerOrText: 'Philip Pettit, Republicanism (1997)',
        claim:
          'Freedom requires institutional immunity from arbitrary interference, secured through antipower floors and legal protections.',
        transitionWhy:
          'Even elected legislatures can dominate minorities if majorities face no post-election accountability.',
      },
      {
        stepNumber: 6,
        label: 'Contestatory & Authorial Democracy',
        thinkerOrText: 'Philip Pettit, On the People’s Terms (2012)',
        claim:
          'Democratic institutions combine electoral authorship with independent contestatory tribunals so law tracks common avowable interests.',
        transitionWhy:
          'Completes the arc from classical wisdom-guardianship to equal citizen contestability.',
      },
    ],
  },
  {
    id: 'obligation-anarchism-arc',
    title: 'Sovereignty, Consent Skepticism & the Crisis of Political Obligation',
    subfield: SF.CONTRACT_OBLIG,
    arcSummary:
      'Traces how early modern indivisible sovereignty collided with empirical, logical, feminist, and anti-racist critiques of consent.',
    synthesisTakeaway:
      'Separating state *justification* (why decent institutions beat anarchy) from *particularized obedience* (why you owe content-independent compliance to your own state) prevents sloppy appeals to imaginary consent.',
    linkedConceptIds: [
      'bodin-indivisible-sovereignty',
      'hobbesian-covenant',
      'hume-critique-original-contract',
      'fair-play-political-obligation',
      'simmons-philosophical-anarchism',
      'mills-racial-contract-pol',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Perpetual Indivisible Sovereignty',
        thinkerOrText: 'Jean Bodin, Six Books of the Commonwealth (1576)',
        claim:
          'Civil order requires one supreme legislative power unbound by positive precedent, yet restrained by divine/natural law and property.',
        transitionWhy:
          'Locke shifts legitimacy from royal majesty to individual natural-rights consent and fiduciary trust.',
      },
      {
        stepNumber: 2,
        label: 'Tacit Consent & Hume’s Rebuttal',
        thinkerOrText: 'David Hume, "Of the Original Contract" (1748)',
        claim:
          'States arise via force, not promise, and impoverished residents staying put no more "consent" than a captive sleeping on a ship.',
        transitionWhy:
          'Twentieth-century theorists try grounding obligation without consent via mutual cooperative reciprocity.',
      },
      {
        stepNumber: 3,
        label: 'Principle of Fair Play',
        thinkerOrText: 'H.L.A. Hart (1955) & George Klosko (1992)',
        claim:
          'Accepting presumptively beneficial public goods from a cooperative scheme obligates one not to free-ride on fellow citizens’ obedience.',
        transitionWhy:
          'Nozick objects via unsolicited benefits (PA broadcasts), and Simmons tests whether fair play explains compliance with all laws.',
      },
      {
        stepNumber: 4,
        label: 'Philosophical Anarchism & Particularity',
        thinkerOrText: 'A. John Simmons, Moral Principles and Political Obligations (1979)',
        claim:
          'Neither consent, fair play, nor natural duty of justice yields a general content-independent moral duty to obey one’s specific state.',
        transitionWhy:
          'Even while analytic philosophers debate ideal obligation, critical theorists expose who the canonical contract secretly excluded.',
      },
      {
        stepNumber: 5,
        label: 'The Suppressed Sexual Contract',
        thinkerOrText: 'Carole Pateman, The Sexual Contract (1988)',
        claim:
          'Classical contracts masked a fraternal pact subordinating women in the supposedly natural private household.',
        transitionWhy:
          'Mills applies a parallel structural critique to global colonial white supremacy.',
      },
      {
        stepNumber: 6,
        label: 'The Non-Ideal Racial Contract',
        thinkerOrText: 'Charles W. Mills, The Racial Contract (1997)',
        claim:
          'Actual modern polities rest on a non-ideal racial domination pact sustained by an epistemology of ignorance rather than universal equality.',
        transitionWhy:
          'Reframes political obligation and legitimacy around rectificatory justice in non-ideal societies.',
      },
    ],
  },
  {
    id: 'liberalism-pluralism-arc',
    title: 'From Ancient Participation to Political Liberalism Under Reasonable Pluralism',
    subfield: SF.LIBERTY_LIB,
    arcSummary:
      'Maps liberal freedom’s evolution from Constant’s moderns and Mill’s anti-paternalism to Berlin’s pluralism and Rawls’s political-not-metaphysical turn.',
    synthesisTakeaway:
      'Once modern freedom secures religious and philosophical divergence, political legitimacy cannot depend on converting everyone to Millian or Kantian autonomy—it must rest on freestanding public reasons.',
    linkedConceptIds: [
      'constant-ancients-vs-moderns',
      'harm-principle',
      'maccallum-triadic-freedom',
      'berlin-value-pluralism',
      'burdens-of-judgment',
      'overlapping-consensus-public-reason',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Modern Private Independence',
        thinkerOrText: 'Benjamin Constant, Liberty of Ancients vs. Moderns (1819)',
        claim:
          'Moderns prize civil privacy and representative safeguards over constant ancient assembly rule, yet must guard against political apathy.',
        transitionWhy:
          'Mill extends modern individual liberty against informal social conformity and majoritarian moralizing.',
      },
      {
        stepNumber: 2,
        label: 'Harm Principle & Individuality',
        thinkerOrText: 'John Stuart Mill, On Liberty (1859)',
        claim:
          'Preventing harm to assignable others is the sole warrant for coercion, protecting experiments in living.',
        transitionWhy:
          'Berlin generalizes the worry about paternalistic "higher selves" while grounding liberalism in value collision.',
      },
      {
        stepNumber: 3,
        label: 'Objective Value Pluralism',
        thinkerOrText: 'Isaiah Berlin, "Two Concepts of Liberty" (1958)',
        claim:
          'Because ultimate values like liberty and equality intrinsically conflict, no utopian perfectionist harmony can justify coercion.',
        transitionWhy:
          'MacCallum analyzes the conceptual grammar underlying Berlin’s positive/negative split.',
      },
      {
        stepNumber: 4,
        label: 'Triadic Freedom Clarification',
        thinkerOrText: 'Gerald MacCallum, "Negative and Positive Freedom" (1967)',
        claim:
          'Every freedom claim specifies an agent X, constraint Y, and action Z, exposing normative disagreements inside each variable.',
        transitionWhy:
          'Rawls confronts the stability crisis of his own 1971 comprehensive Kantian liberalism under pluralistic freedom.',
      },
      {
        stepNumber: 5,
        label: 'Burdens of Judgment',
        thinkerOrText: 'John Rawls, Political Liberalism (1993), Lecture II',
        claim:
          'Free rational inquiry inevitably yields permanent, good-faith reasonable pluralism across religious and philosophical doctrines.',
        transitionWhy:
          'Demands decoupling political principles from sectarian metaphysical claims.',
      },
      {
        stepNumber: 6,
        label: 'Overlapping Consensus & Proviso',
        thinkerOrText: 'John Rawls, Political Liberalism (1993) & 1997 Revisited',
        claim:
          'A freestanding political conception wins moral stability through overlapping consensus and governs coercion via public reason.',
        transitionWhy:
          'Kymlicka pushes political liberalism further to address minority cultural survival and collective identity.',
      },
    ],
  },
  {
    id: 'egalitarian-metric-arc',
    title: 'The Post-Rawlsian Distributive Odyssey: Resources, Luck, Relational Standing & Priority',
    subfield: SF.DISTRIBUTIVE,
    arcSummary:
      'Traces five decades of precision debates over what egalitarianism ought to equalize and why inequality matters morally.',
    synthesisTakeaway:
      'Egalitarian theory split into two decisive camps—cosmic luck-neutralizers (Dworkin/Cohen) and anti-hierarchy relational egalitarians (Anderson/Walzer)—while Parfit forced clarity between comparative equality and absolute priority.',
    linkedConceptIds: [
      'justice-as-fairness',
      'dworkin-equality-of-resources',
      'cohen-luck-egalitarianism',
      'cohen-incentives-ethos',
      'anderson-democratic-equality',
      'parfit-prioritarianism-levelling',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Primary Goods & Difference Principle',
        thinkerOrText: 'John Rawls, A Theory of Justice (1971)',
        claim:
          'Basic institutions allocate primary goods to maximize the position of the worst-off social class.',
        transitionWhy:
          'Dworkin argues Rawls’s difference principle ignores personal responsibility for chosen ambitions vs. unchosen handicaps.',
      },
      {
        stepNumber: 2,
        label: 'Envy-Free Resource Auction & Insurance',
        thinkerOrText: 'Ronald Dworkin, Sovereign Virtue (1981/2000)',
        claim:
          'An equal-clamshell auction plus hypothetical handicap insurance renders distribution endowment-insensitive yet ambition-sensitive.',
        transitionWhy:
          'Cohen objects that involuntary painful welfare cravings deserve compensation even when formal resource bundles look equal.',
      },
      {
        stepNumber: 3,
        label: 'Luck Egalitarianism & Access to Advantage',
        thinkerOrText: 'G.A. Cohen, "On the Currency of Egalitarian Justice" (1989)',
        claim:
          'Justice extinguishes the influence of all unchosen brute luck, placing the normative cut purely between choice and luck.',
        transitionWhy:
          'Cohen also turns his critique inward against Rawls’s incentive-based inequality tolerance.',
      },
      {
        stepNumber: 4,
        label: 'Personal Ethos Critique of Basic Structure',
        thinkerOrText: 'G.A. Cohen, Rescuing Justice and Equality (2008)',
        claim:
          'Talented citizens committed to equality cannot morally hold the worst-off hostage for huge incentive pay.',
        transitionWhy:
          'Anderson rebels against the entire luck-egalitarian framework as cruel and status-obsessed.',
      },
      {
        stepNumber: 5,
        label: 'Democratic Relational Equality',
        thinkerOrText: 'Elizabeth Anderson, "What Is the Point of Equality?" (1999)',
        claim:
          'Equality aims to abolish social caste and secure universal capability standing as democratic equals, not compensate bad luck.',
        transitionWhy:
          'Parfit clarifies the formal axiological logic distinguishing comparative equality from absolute worst-off concern.',
      },
      {
        stepNumber: 6,
        label: 'Prioritarianism vs. Levelling Down',
        thinkerOrText: 'Derek Parfit, "Equality and Priority" (1997)',
        claim:
          'Prioritarianism weights gains to the absolutely badly-off higher without assigning intrinsic value to equality or endorsing levelling down.',
        transitionWhy:
          'Separates structural social-relations egalitarianism from formal distributive aggregation.',
      },
    ],
  },
  {
    id: 'critical-continental-arc',
    title: 'Ethical Life, Hegemony & Antagonism: Continental Dialectics of the Political',
    subfield: SF.CRITICAL_MARX,
    arcSummary:
      'Follows the Continental tradition from Hegel’s institutional Sittlichkeit and Marx-Gramsci ideological struggle to Arendt’s action, Habermas’s discourse, and Schmitt-Mouffe conflict.',
    synthesisTakeaway:
      'Where Habermas reconstructs normative consensus out of communicative reason, Arendt highlights unpredictable plural beginnings and Mouffe warns that suppressing partisan conflict feeds illiberal resentment.',
    linkedConceptIds: [
      'hegel-sittlichkeit-civil-society',
      'gramsci-cultural-hegemony',
      'arendt-vita-activa-natality',
      'habermas-co-originality-discourse',
      'schmitt-sovereign-exception',
      'mouffe-agonistic-pluralism',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Institutional Sittlichkeit',
        thinkerOrText: 'G.W.F. Hegel, Philosophy of Right (1820)',
        claim:
          'Abstract moral rules require concrete institutional mediation across family, market civil society, and the constitutional state.',
        transitionWhy:
          'Marx and Gramsci uncover class domination embedded inside Hegel’s supposedly neutral civil society and state.',
      },
      {
        stepNumber: 2,
        label: 'Cultural Hegemony in Civil Society',
        thinkerOrText: 'Antonio Gramsci, Prison Notebooks (1929–1935)',
        claim:
          'Class rule operates through intellectual and moral common sense in civil society, demanding a cultural war of position.',
        transitionWhy:
          'Carl Schmitt meanwhile challenges liberal legalism from the authoritarian right during Weimar’s collapse.',
      },
      {
        stepNumber: 3,
        label: 'Sovereign Exception & Friend-Enemy',
        thinkerOrText: 'Carl Schmitt, Political Theology (1922) & Concept of the Political (1932)',
        claim:
          'Legal order rests on a sovereign decision suspending norms in crisis and on existential collective enmity.',
        transitionWhy:
          'After totalitarian catastrophe, Arendt rejects sovereign rulership altogether in favor of plural non-violent concert.',
      },
      {
        stepNumber: 4,
        label: 'Action, Plurality & Natality',
        thinkerOrText: 'Hannah Arendt, The Human Condition (1958)',
        claim:
          'True political power emerges whenever plural equals speak and act together to initiate new realities.',
        transitionWhy:
          'Habermas systematizes Arendt’s communicative power into an institutional discourse theory of constitutional law.',
      },
      {
        stepNumber: 5,
        label: 'Communicative Co-Originality',
        thinkerOrText: 'Jürgen Habermas, Between Facts and Norms (1992)',
        claim:
          'Private rights and public democratic deliberation co-originate through discourse-grounded lawmaking.',
        transitionWhy:
          'Mouffe accuses Habermas and Rawls of erasing the ineradicable affective conflict at the heart of democratic politics.',
      },
      {
        stepNumber: 6,
        label: 'Agonistic Adversaries',
        thinkerOrText: 'Chantal Mouffe, The Democratic Paradox (2000)',
        claim:
          'Democracies survive not by rational consensus, but by transforming mortal enemies into passionate democratic adversaries.',
        transitionWhy:
          'Reopens the perennial tension between rational legitimacy and political mobilization.',
      },
    ],
  },
  {
    id: 'democratic-legitimacy-arc',
    title: 'Voting Cycles, Epistemic Democracy & Constitutional Judicial Review',
    subfield: SF.DEMOCRACY_LAW,
    arcSummary:
      'Traces modern democratic theory from formal aggregation paradoxes through epistemic justification and deliberative systems to court-legislature tensions.',
    synthesisTakeaway:
      'Democracy cannot be defended merely as "measuring pre-existing majority preferences" (which Arrow exposes as unstable); its authority depends on structured public deliberation, epistemic diversity, and principled accountability.',
    linkedConceptIds: [
      'arrow-impossibility-condorcet',
      'estlund-epistemic-democracy',
      'deliberative-systems-democracy',
      'sunstein-incompletely-theorized',
      'waldron-judicial-review-critique',
      'civil-disobedience-justification',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Condorcet Competence vs. Arrow Cycles',
        thinkerOrText: 'Condorcet (1785) & Kenneth Arrow (1951)',
        claim:
          'While independent competent majorities track binary truth, no ordinal multi-option aggregation avoids strategic cycles without violating fairness axioms.',
        transitionWhy:
          'Riker’s skeptical conclusion pushes democrats to justify democracy epistemically and deliberatively rather than via pure aggregation.',
      },
      {
        stepNumber: 2,
        label: 'Epistemic Proceduralism',
        thinkerOrText: 'David Estlund, Democratic Authority (2008)',
        claim:
          'Democracy outperforms chance via public deliberation while avoiding epistocracy’s contested expert-selection bias.',
        transitionWhy:
          'To realize epistemic gains at mass scale, theorists shift from single assemblies to distributed institutional systems.',
      },
      {
        stepNumber: 3,
        label: 'Deliberative Systems & Mini-Publics',
        thinkerOrText: 'Mansbridge et al. (2012) & Cristina Lafont (2020)',
        claim:
          'Complementary institutions—protest, citizen juries, media, legislatures—divide epistemic and democratic labor without delegating final authorship.',
        transitionWhy:
          'Pluralism inside legislatures and courts forces practical strategies for settling law amid deep moral disagreement.',
      },
      {
        stepNumber: 4,
        label: 'Incompletely Theorized Agreements',
        thinkerOrText: 'Cass Sunstein, Legal Reasoning and Political Conflict (1996)',
        claim:
          'Adjudicators stabilize pluralist polities by converging on narrow case outcomes without resolving foundational philosophies.',
        transitionWhy:
          'Yet when courts overturn elected statutes on contested rights grounds, a legitimacy crisis erupts.',
      },
      {
        stepNumber: 5,
        label: 'Legislative Supremacy vs. Judicial Review',
        thinkerOrText: 'Jeremy Waldron (2006) vs. Ronald Dworkin',
        claim:
          'Waldron argues strong judicial strike-down disrespects citizens’ equal "right of rights," whereas Dworkin defends principle-driven judicial forums.',
        transitionWhy:
          'When even lawful democratic majorities enact persistent grave injustice, extra-legal conscientious resistance enters.',
      },
      {
        stepNumber: 6,
        label: 'Civil & Uncivil Disobedience',
        thinkerOrText: 'John Rawls (1971) & Candice Delmas (2018)',
        claim:
          'Principled disobedience exercises non-electoral civic accountability—open and penalty-accepting in nearly just states, or covertly protective under severe oppression.',
        transitionWhy:
          'Completes democratic theory’s institutional ecosystem from ballot box to street.',
      },
    ],
  },
  {
    id: 'global-justice-arc',
    title: 'Borders, Coercion & Historical Debt: From Perpetual Peace to Constructive Reparations',
    subfield: SF.GLOBAL_HIST,
    arcSummary:
      'Follows international political theory from Kant’s pacific federation through Rawls’s bounded assistance, Pogge’s global institutions, Nagel’s statism, and global reparative justice.',
    synthesisTakeaway:
      'The decisive fault line in global justice lies between *interaction-triggered* egalitarianism (Pogge, Abizadeh: global coercion/trade triggers global justice) and *shared-sovereignty* statism (Rawls, Nagel).',
    linkedConceptIds: [
      'kant-cosmopolitan-perpetual-peace',
      'rawls-law-of-peoples',
      'pogge-cosmopolitan-institutional',
      'nagel-statist-coercion',
      'carens-open-borders-vs-miller',
      'historical-rectification-ideal-nonideal',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Pacific Federation & Hospitality',
        thinkerOrText: 'Immanuel Kant, Toward Perpetual Peace (1795)',
        claim:
          'Republics unite in a voluntary league without world-state tyranny, guaranteeing non-colonial peaceful visitation.',
        transitionWhy:
          'Rawls updates Kant’s voluntary federation for modern post-colonial pluralism in The Law of Peoples.',
      },
      {
        stepNumber: 2,
        label: 'Duty of Assistance Between Peoples',
        thinkerOrText: 'John Rawls, The Law of Peoples (1999)',
        claim:
          'Well-ordered peoples aid burdened societies until decent institutions stabilize, rejecting permanent global income egalitarianism.',
        transitionWhy:
          'Cosmopolitans expose how existing international legal rules actively cause deprivation inside poorer nations.',
      },
      {
        stepNumber: 3,
        label: 'Institutional Harm & Global Resource Dividend',
        thinkerOrText: 'Thomas Pogge, World Poverty and Human Rights (2002)',
        claim:
          'Affluent states violate negative duties by imposing global borrowing/resource privileges that fund tyranny and poverty.',
        transitionWhy:
          'Nagel defends a middle statist boundary separating universal human rights from egalitarian socioeconomic justice.',
      },
      {
        stepNumber: 4,
        label: 'Statist Coercion & Authorship',
        thinkerOrText: 'Thomas Nagel, "The Problem of Global Justice" (2005)',
        claim:
          'Only citizens coerced under a shared sovereign claiming their authorship are owed socioeconomic equality.',
        transitionWhy:
          'Migration ethicists turn Nagel’s coercion test directly onto border walls and exclusionary citizenship.',
      },
      {
        stepNumber: 5,
        label: 'Open Borders vs. Bounded Solidarity',
        thinkerOrText: 'Joseph Carens (2013) vs. David Miller (2016)',
        claim:
          'Carens exposes birthplace borders as feudal privilege, while Miller argues bounded national trust sustains welfare states.',
        transitionWhy:
          'Contemporary theorists insist borders and global wealth gaps cannot be analyzed honestly without colonial historical debt.',
      },
      {
        stepNumber: 6,
        label: 'Historical Rectification & Constructive Reparations',
        thinkerOrText: 'Olúfẹ́mi Táíwò, Reconsidering Reparations (2022)',
        claim:
          'Overcoming Non-Identity and Supersession obstacles, reparations reconstruct unjust global economic and climate structures created by empire.',
        transitionWhy:
          'Unites historical non-ideal critique with future global institutional design.',
      },
    ],
  },
];

export const ADDED_ARGUMENTS: ArgumentReconstruction[] = [
  {
    id: 'machiavelli-tumults-arg',
    title: 'Machiavelli’s Institutional Argument for Productive Class Conflict',
    subfield: SF.CLASSICAL_REP,
    proponent: 'Niccolò Machiavelli',
    sourceWork: 'Discourses on Livy (1531), Book I, Chs. 4–5',
    premises: [
      'P1: Every city contains two irreducibly opposed humors: the nobles (grandi), who desire to command and oppress, and the people (popolo), who desire only not to be dominated.',
      'P2: Suppressing public conflict entirely can only occur by disarming or crushing the people, leaving the nobles free to corrupt the constitution unchecked.',
      'P3: Channeling plebeian opposition into formal institutions—such as the Roman Tribunate and public legal accusations—gives the people power to check noble arrogance without civil bloodshed.',
      'P4: Historically, Roman liberty, military expansion, and protective laws arose directly out of those regulated patrician-plebeian tumults.',
    ],
    bridgeRule:
      'Because elite ambition is self-expanding while popular resistance aims at security against oppression, entrusting liberty’s guardianship to institutionalized popular contestation outperforms aristocratic self-policing.',
    conclusion:
      'Therefore, regulated class conflict and institutionalized popular tribunes are the causes—not the ruin—of republican freedom.',
    steelmanVersion:
      'Even granting that unchanneled mob violence destroys states, Machiavelli distinguishes *street faction* (using private gangs and calumny) from *institutional contestation* (public indictments and tribunician vetoes), showing healthy republics survive precisely by converting inevitable class resentment into legal checks.',
    classicObjection:
      'Classical harmony theorists (Cicero, Guicciardini) and Hobbes object that institutionalizing class conflict breeds permanent partisan polarization and eventually explodes into the civil wars that doomed the late Roman Republic.',
    counterReply:
      'Machiavelli replies (Discourses I.37) that Rome’s collapse sprang centuries later not from the Tribunate itself, but from unchecked agrarian wealth inequality and prolonged military commands once elites sabotaged the Gracchi’s reforms.',
    seminarDebateMove:
      'Ask an opponent praising "bipartisan consensus" whether consensus between asymmetric classes usually masks unchecked elite dominance—forcing them onto Machiavellian/Pettitian terrain.',
    teachingAnalogy:
      'Think of a pressure-relief valve on a steam boiler: sealing every vent to make the gauge look "calm" guarantees an explosion, while rhythmic venting preserves steady power.',
  },
  {
    id: 'simmons-anarchism-arg',
    title: 'Simmons’s Particularity Argument for Philosophical Anarchism',
    subfield: SF.CONTRACT_OBLIG,
    proponent: 'A. John Simmons',
    sourceWork: 'Moral Principles and Political Obligations (1979), Chs. 2–8',
    premises: [
      'P1: Genuine political obligation requires a moral duty to obey the laws specifically of one’s own state of residence/citizenship, rather than a generic duty to support just institutions anywhere ("the particularity requirement").',
      'P2: Consent theory satisfies particularity in principle, yet almost no actual citizen ever gives free, informed, non-coerced express or tacit consent (given prohibitive emigration costs).',
      'P3: Non-voluntarist alternatives—Rawls’s natural duty of justice (too universal to bind specifically to one’s own state), gratitude (states aren’t disinterested benefactors), and fair play (unavoidable public goods aren’t genuinely accepted)—all fail either voluntariness or particularity.',
      'P4: No single mixed theory repairs every defect across the vast majority of citizens in existing states.',
    ],
    bridgeRule:
      'If a moral relationship requires either free binding choice or non-voluntary conditions satisfying particularity—and existing states fulfill neither for most citizens—general political obligation fails to obtain.',
    conclusion:
      'Therefore, philosophical anarchism is true: most citizens have no general, content-independent moral duty to obey their state’s laws simply because they are law.',
    steelmanVersion:
      'Simmons separates *justification* from *obligation*: a decent liberal state is morally justified in enforcing basic rights against murderers and fraudsters compared to chaos, yet that justification does not magically create a citizen’s content-independent duty to obey every benign speed limit or drug statute merely on state say-so.',
    classicObjection:
      'Natural-duty theorists (Jeremy Waldron, Christopher Wellman) object that the particularity requirement is met whenever one’s local state uniquely occupies the territory where one’s proximity risks conflict with neighbors—requiring obedience to the local coordinator as a Samaritan duty of justice.',
    counterReply:
      'Simmons replies that a Samaritan duty to coordinate locally explains why one should comply with genuinely *necessary* traffic or safety rules when noncompliance hurts others, NOT why one owes general content-independent obedience to all non-harmful laws or state monopolies.',
    seminarDebateMove:
      'Challenge anyone invoking "duty to obey the law" to pass the *wrong-side-of-the-border test*: if your theory says you owe loyalty because the state is just, why don’t you owe equal allegiance to an even juster neighboring country?',
    teachingAnalogy:
      'A helpful self-appointed neighborhood watch keeps streets safer, giving you reason not to interfere with them—yet that never authorizes them to bill you or issue general binding household rules without your consent.',
  },
  {
    id: 'rawls-public-reason-arg',
    title: 'Rawls’s Argument from Reasonable Pluralism to Public Reason',
    subfield: SF.LIBERTY_LIB,
    proponent: 'John Rawls',
    sourceWork: 'Political Liberalism (1993), Lectures II, IV & VI',
    premises: [
      'P1: Under free institutions, the burdens of judgment inevitably produce permanent, reasonable disagreement among citizens’ comprehensive moral, religious, and philosophical doctrines ("fact of reasonable pluralism").',
      'P2: Political power in a constitutional democracy is collective coercive power exercised by citizens over one another as free and equal.',
      'P3 (Liberal Principle of Legitimacy): Coercive political power regarding constitutional essentials and basic justice is fully legitimate only when exercised in accordance with principles all citizens may reasonably be expected to endorse in light of their common human reason.',
      'P4: No single comprehensive doctrine (Kantian, Millian, utilitarian, or theological) can command the common endorsement of all reasonable citizens under pluralism.',
    ],
    bridgeRule:
      'Combining coercive civic equality with irreducible reasonable disagreement forbids basing constitutional essentials exclusively on sectarian comprehensive truths.',
    conclusion:
      'Therefore, citizens and public officials bear a moral duty of civility to justify fundamental political coercion through freestanding public reason (honoring the proviso when citing comprehensive views).',
    steelmanVersion:
      'Rawls does not ask religious or philosophical citizens to check their deepest conscience at the door or embrace relativism; he asks them to recognize *reciprocity*—offering fellow citizens who conscientiously disagree the shared political reasons (fairness, equal rights, public safety) they can accept without converting first.',
    classicObjection:
      'Perfectionists (Joseph Raz) and religious critics (Nicholas Wolterstorff) object that asking citizens to bracket their deepest moral or religious convictions—for example, abolitionists citing Scripture or environmentalists citing intrinsic cosmic sacredness—silences authentic conscience and privileges secular liberalism as an unearned default.',
    counterReply:
      'Rawls replies in "The Idea of Public Reason Revisited" (1997) with the *proviso*: abolitionists and religious prophets may rightly invoke comprehensive doctrines in public debate so long as, in due course, sufficient properly public political reasons (equal citizenship, constitutional fairness) support those policies.',
    seminarDebateMove:
      'Always test a critic of public reason by flipping the shoe: "Would you accept a conservative religious majority coercing your family solely on grounds of sectarian scripture you reject? If not, you already rely on public reason."',
    teachingAnalogy:
      'When diverse neighbors manage a shared apartment condo, each family prays or philosophizes differently at home, yet condo-board budget votes must cite shared building-safety and fairness terms everyone understands.',
  },
  {
    id: 'cohen-ethos-arg',
    title: 'Cohen’s Interpersonal Argument Against Rawls’s Incentive Inequality',
    subfield: SF.DISTRIBUTIVE,
    proponent: 'G.A. Cohen',
    sourceWork: 'Rescuing Justice and Equality (2008), Chs. 1–2',
    premises: [
      'P1: Rawls defines a just society as one where citizens sincerely affirm and act from the principles of justice in daily life, including the Difference Principle prioritizing the worst-off.',
      'P2: The incentives defense of inequality holds that high-earning talented workers must receive steep after-tax pay differentials so they work productively enough to boost the worst-off.',
      'P3: Under the *interpersonal test*, an argument is truly justified inside a moral community only if it remains acceptable whoever utters it to whomever it concerns—meaning a talented doctor must be able to defend her refusal to work equally hard without exorbitant pay directly to an impoverished janitor.',
      'P4: Because the talented doctor’s unwillingness to work hard at equal pay is a voluntary preference rather than an immutable natural necessity, blaming high inequality on "economic necessity" is bad faith.',
    ],
    bridgeRule:
      'If sincere commitment to the Difference Principle binds individual choices—not just coercive tax statutes—then demanding unnecessary incentive premiums violates the very principle one claims to endorse.',
    conclusion:
      'Therefore, a truly just Rawlsian society requires an egalitarian personal ethos among citizens, refuting Rawls’s restriction of justice exclusively to the institutional basic structure.',
    steelmanVersion:
      'Cohen grants citizens a modest "personal prerogative" for family care and basic leisure—he does not demand robotic total asceticism. His target is specifically high earners claiming they *must* get 10x pay to avoid shirking while simultaneously calling themselves Rawlsian egalitarians.',
    classicObjection:
      'Andrew Williams and David Estlund object that justice requires *publicity*: laws can verify public tax brackets transparently, whereas nobody can publicly audit whether an exhausted engineer chose lower output out of genuine mental burnout or greedy bargaining—so basic-structure focus protects privacy and publicity.',
    counterReply:
      'Cohen replies that even if the state shouldn’t legally police personal effort inside private offices, moral *justice* itself (what people owe each other ethically) still condemns greedy incentive-hoarding—separating fundamental principles of justice from enforceable rules of regulation.',
    seminarDebateMove:
      'Deploy Cohen’s devastating kidnapper analogy: when a millionaire says "lower my tax rate or I’ll work less and hurt the poor," compare it structurally to a kidnapper saying "pay ransom or I won’t release your child."',
    teachingAnalogy:
      'If a star soccer forward genuinely cares about winning the team championship, she can’t threaten to walk during matches unless given double the team meal rations while insisting her threat "helps the weaker bench players."',
  },
  {
    id: 'anderson-democratic-equality-arg',
    title: 'Anderson’s Anti-Hierarchy Argument Against Luck Egalitarianism',
    subfield: SF.DISTRIBUTIVE,
    proponent: 'Elizabeth Anderson',
    sourceWork: '"What Is the Point of Equality?" (Ethics, 1999)',
    premises: [
      'P1: A compelling egalitarian theory must treat every citizen with equal respect and preserve basic safety nets consistent with human dignity.',
      'P2: Luck egalitarianism splits poverty into two buckets—undeserved brute luck (compensated) vs. chosen option luck (abandoned to bear full consequences)—and bases compensation on state evaluations of citizens’ inferior innate talents.',
      'P3: Consequently, luck egalitarianism both abandons reckless risk-takers (like uninsured motorcyclists bleeding on the highway) and sends humiliating "pity letters" telling disadvantaged workers they get aid because nature rendered them untalented or ugly.',
      'P4: Historically, egalitarian movements fought to abolish aristocratic caste, racial subjugation, and economic servitude—hierarchies of social relations rather than cosmic bad-luck imbalances.',
    ],
    bridgeRule:
      'Any theory whose fundamental moral metric licenses abandonment of needy citizens and demeaning inferiority audits contradicts equality’s core commitment to equal moral worth.',
    conclusion:
      'Therefore, egalitarianism should abandon cosmic luck-compensation in favor of Democratic Equality: guaranteeing every citizen the capabilities needed to stand free of oppression as political and social equals.',
    steelmanVersion:
      'Anderson doesn’t endorse blank-check subsidization of luxury yachts or lazy exploitation: citizens still owe reasonable cooperative work contributions when capable, yet society never withdraws unconditional baseline medical rescue, democratic standing, and non-stigmatizing capabilities.',
    classicObjection:
      'Luck egalitarians (Richard Arneson, Kasper Lippert-Rasmussen) reply that Anderson relies on caricature: mature luck egalitarians incorporate pluralist humanitarian floors rescuing bleeding motorcyclists, while still rightly insisting it is unfair for one person’s lazy voluntary gamble to shrink another cautious worker’s lifetime holdings.',
    counterReply:
      'Anderson counters that patching luck egalitarianism with humanitarian minimums admits an ad hoc non-luck principle does the real moral work, while the underlying "blame-the-loser" diagnostic mindset remains antithetical to solidarity.',
    seminarDebateMove:
      'Ask a luck egalitarian: "Under your rule, must a state bureaucrat examine whether a destitute single parent made a foolish youthful choice before deciding whether her family deserves basic housing?"',
    teachingAnalogy:
      'A fire department doesn’t pause outside a burning house to verify whether the homeowner fell asleep carelessly with a candle ("option luck") or suffered a random lightning strike ("brute luck") before turning on the hoses.',
  },
  {
    id: 'parfit-levelling-down-arg',
    title: 'Parfit’s Levelling Down Argument Distinguishing Equality from Priority',
    subfield: SF.DISTRIBUTIVE,
    proponent: 'Derek Parfit',
    sourceWork: '"Equality and Priority" (Ratio, 1997)',
    premises: [
      'P1: Telic egalitarianism holds that inequality between individuals’ levels of well-being is intrinsically bad—bad in itself, independent of anyone’s absolute deprivation.',
      'P2: Suppose World A has (100, 50) welfare levels and World B lowers the better-off to (50, 50)—levelling down without improving anyone’s condition.',
      'P3: Because World B removes the inequality that telic egalitarianism calls intrinsically bad, a telic egalitarian must claim World B is *in one respect better* than World A—even though it is better for no one.',
      'P4 (Person-Affecting Intuition): Nothing can be in any respect better if it makes nobody better off and makes half the population worse off.',
    ],
    bridgeRule:
      'Whereas comparative equality treats gaps as intrinsically bad even via downward destruction, Prioritarianism assigns moral weight solely to absolute low well-being—making gains for the worse-off matter more without valuing relative parity for its own sake.',
    conclusion:
      'Therefore, the Levelling Down Objection refutes pure telic egalitarianism and favors either Prioritarianism or non-telic relational egalitarianism.',
    steelmanVersion:
      'Parfit acknowledges a *pluralist* telic egalitarian never recommends actually blinding the sighted (since benevolence outweighs equality), yet points out the remaining absurdity: why treat equality as even a *tiny* positive moral point in favor of pointless destruction?',
    classicObjection:
      'Larry Temkin objects to P4’s person-affecting restriction: why assume value only exists if it helps a specific individual? If natural beauty or genuine cosmic fairness has impersonal value, equality could still be one genuine good among others outweighed by welfare.',
    counterReply:
      'Parfit replies that while aesthetic beauty might differ, *distributive* morality concerns how well individual lives go; treating statistical parity achieved by blinding healthy eyes as "one good feature" reveals an implausible fetishization of comparative symmetry.',
    seminarDebateMove:
      'Force clarity in any distributive debate by asking: "Suppose two worlds give the poorest identical lives, while only the richer group gets happier without harming or dominating anyone—is anything *at all* worse in the unequal world?"',
    teachingAnalogy:
      'Two mountain climbers sit at 100 ft and 5,000 ft: Priority cares urgently about lifting the climber stuck at freezing 100 ft because 100 ft is perilous; pure Telic Equality claims chopping the 5,000 ft climber’s rope down to 100 ft achieves "one good thing" (same altitude).',
  },
  {
    id: 'habermas-cooriginality-arg',
    title: 'Habermas’s Co-Originality Argument Reconciling Rights and Democracy',
    subfield: SF.CRITICAL_MARX,
    proponent: 'Jürgen Habermas',
    sourceWork: 'Between Facts and Norms (1992/1996), Ch. 3',
    premises: [
      'P1: Modern constitutional theory splits into two rival camps: Liberalism (Kant/Locke) treats pre-political human rights as higher limits restraining democratic majorities, while Civic Republicanism (Rousseau) prioritizes popular sovereignty over entrenched private rights.',
      'P2: Under post-metaphysical pluralism, traditional natural-law hierarchies can no longer anchor pre-political rights dogmatically; only norms validated by the Discourse Principle (D)—acceptable to all potentially affected in rational discourse—remain legitimate.',
      'P3: Yet citizens cannot exercise public democratic discourse freely unless basic individual rights (speech, conscience, equal legal protection, private sanctuary) are legally secured first.',
      'P4: Conversely, those individual rights acquire concrete legal determinacy and legitimacy only when citizens themselves enact and interpret them through democratic self-legislation.',
    ],
    bridgeRule:
      'Because neither private subjective rights nor public popular sovereignty can bootstrap its own legitimacy or operational conditions without the other, their relationship is circularly generative rather than hierarchical.',
    conclusion:
      'Therefore, private autonomy (human rights) and public autonomy (popular sovereignty) are co-original (gleichursprünglich) and mutually presupposing in a constitutional democracy.',
    steelmanVersion:
      'Habermas avoids reducing human rights to arbitrary majoritarian whims: the very *system of rights* (equal liberties, membership, legal redress, participatory rights, social-welfare conditions) is baked into the unavoidable presuppositions of using legal coercion legitimately at all.',
    classicObjection:
      'Rawlsians (and constitutional conservatives) object that if a democratic majority votes after flawless procedural deliberation to strip religious minorities of worship rights, co-originality leaves unclear whether rights are genuinely immune or merely contingent upon procedural compliance.',
    counterReply:
      'Habermas replies that stripping equal liberty of conscience violates the constitutive rules required for democratic public reason itself—so such a vote isn’t "genuine popular sovereignty overriding rights," it is self-contradictory sabotage of democratic legitimacy.',
    seminarDebateMove:
      'Break deadlocks between "libertarians who hate democracy" and "populists who hate rights" by asking how citizens could even deliberate democratically without free-speech rights—and who gets to write the speech code without democratic consent.',
    teachingAnalogy:
      'Think of a language and its speakers: speakers cannot communicate without shared grammar rules, yet grammar rules don’t descend from heaven—they live and evolve only through speakers speaking together.',
  },
  {
    id: 'arrow-impossibility-arg',
    title: 'Arrow’s Impossibility Argument Against Unambiguous "Popular Will" Aggregation',
    subfield: SF.DEMOCRACY_LAW,
    proponent: 'Kenneth J. Arrow',
    sourceWork: 'Social Choice and Individual Values (1951/1963), Chs. 1–5',
    premises: [
      'P1: A democratic social welfare function translates any complete profile of individual ordinal preference rankings over three or more alternatives into a coherent (transitive, complete) social ranking.',
      'P2: Four minimally reasonable fairness axioms are demanded: Unrestricted Domain (U—any individual ranking allowed), Weak Pareto (P—if everyone prefers A to B, society prefers A to B), Independence of Irrelevant Alternatives (IIA—social choice between A and B depends solely on individuals’ rankings of A vs. B), and Non-Dictatorship (D—no single person dictates social order).',
      'P3: Mathematical analysis over 3+ options shows that satisfying U, P, and IIA forces the existence of a "decisive" group that shrinks down to a single individual whose preferences dictate every social choice whenever profiles cycle.',
      'P4: Therefore, no ordinal voting rule can satisfy all four axioms simultaneously across all possible voter profiles.',
    ],
    bridgeRule:
      'Because Condorcet-style pairwise cycles inevitably appear under unrestricted ordinal preferences whenever voters split across multi-dimensional policies, enforcing transitivity forces either agenda control, spoiler dependence (violating IIA), or dictatorship.',
    conclusion:
      'Therefore, there is no uniquely valid ordinal rule aggregating individual preferences into an unambiguous "general will"—making agenda-setting, domain structure, and deliberation essential to democracy.',
    steelmanVersion:
      'Arrow does NOT claim democracy is futile or illegitimate! Rather, he proved that ordinal preference-counting *alone* cannot define social welfare—forcing political theory toward richer cardinal welfare information (Sen), structured public deliberation (Miller/Dryzek), or single-peaked constitutional domains.',
    classicObjection:
      'Amartya Sen and deliberative democrats object that Arrow artificially strips away interpersonal intensity comparisons (cardinal well-being—comparing how much someone hurts vs. prefers) and assumes preferences are fixed atoms untouched by public discussion.',
    counterReply:
      'Arrow acknowledged Sen’s insight directly: expanding the informational base beyond pure ordinal preferences *does* dissolve the impossibility theorem, yet raises tough political questions about how states fairly measure and compare subjective intensities.',
    seminarDebateMove:
      'Anytime a politician declares "the majority clearly demands Policy X," ask whether pairwise rankings against Policy Y and Policy Z reveal an agenda-dependent Condorcet cycle!',
    teachingAnalogy:
      'Like trying to declare an undefeated Rock-Paper-Scissors champion from three evenly matched strategies: whoever schedules the bracket order decides who lifts the trophy.',
  },
  {
    id: 'waldron-judicial-review-arg',
    title: 'Waldron’s Democratic Dignity Argument Against Strong Judicial Review',
    subfield: SF.DEMOCRACY_LAW,
    proponent: 'Jeremy Waldron',
    sourceWork: '"The Core of the Case Against Judicial Review" (Yale Law Journal, 2006)',
    premises: [
      'P1: Even among citizens sincerely committed to rights, reasonable good-faith disagreement persists over what specific rights require (e.g., campaign finance limits, hate speech, abortion, affirmative action).',
      'P2: In societies meeting four healthy baseline conditions (working democratic elections, impartial judiciary, general rights commitment, good-faith disagreement), citizens possess a foundational "right of rights": equal voice in settling shared rules.',
      'P3: Strong judicial review transfers final authority over contested rights from an accountable representative legislature to an unelected bench that itself settles disagreements by simple majority vote (e.g., 5–4) while focusing narrowly on precedent text rather than moral substance.',
      'P4: Empirical history shows high courts do not reliably outperform representative legislatures at protecting vulnerable groups (e.g., *Dred Scott*, *Lochner*, *Korematsu*).',
    ],
    bridgeRule:
      'When neither outcome track record nor epistemic monopoly justifies disenfranchising voters on good-faith moral disputes, deciding contested rights by equal legislative majority respects equal citizenship while court strike-down degrades it.',
    conclusion:
      'Therefore, in reasonably well-functioning rights-respecting democracies, strong-form judicial review is democratically illegitimate.',
    steelmanVersion:
      'Waldron carefully distinguishes *weak* judicial review (courts declaring statutes incompatible with rights charters to prompt public legislative reconsideration, as in the UK or New Zealand) from *strong* judicial strike-down—endorsing legal scrutiny without judicial supremacy.',
    classicObjection:
      'Ronald Dworkin and John Hart Ely object that legislatures routinely suffer structural pathologies—permanent minorities cannot build coalitions, incumbents gerrymander districts, and majorities act as judges in their own cause—undermining Waldron’s own precondition of "working democratic equality."',
    counterReply:
      'Waldron replies that when minorities are disenfranchised or gerrymandered, his precondition #1 fails and court correction of democratic *process* (Ely’s representation-reinforcement) makes sense—unlike courts substituting elite moral judgment on substantive policy where minorities participate fully.',
    seminarDebateMove:
      'Point out the killer irony in judicial supremacy debates: "The Supreme Court itself decides 5–4! So the debate isn’t majority rule vs. timeless truth—it’s majority rule among millions of citizens vs. majority rule among nine lawyers."',
    teachingAnalogy:
      'Two roommates disagree honestly on kitchen fairness rules and call in a lawyer friend to decide—only to discover the lawyer’s panel is split 5–4 for the exact same moral reasons, except neither roommate gets a vote.',
  },
  {
    id: 'pogge-cosmopolitan-harm-arg',
    title: 'Pogge’s Negative-Duty Institutional Argument for Global Economic Reform',
    subfield: SF.GLOBAL_HIST,
    proponent: 'Thomas Pogge',
    sourceWork: 'World Poverty and Human Rights (2002), Chs. 4 & 8',
    premises: [
      'P1: Everyone bears a stringent negative moral duty not to uphold or profit from coercive social institutions that foreseeably and avoidably perpetuate severe human rights deficits.',
      'P2: Affluent governments and citizens uphold an international legal-economic order granting any group seizing power by force the *international resource privilege* (selling national natural resources) and *international borrowing privilege* (saddling future citizens with sovereign debt).',
      'P3: These global rules actively incentivize military coups, empower kleptocratic dictators against impoverished populations, and block life-saving generic medicines via TRIPS intellectual property enforcement.',
      'P4: Feasible institutional reforms—such as a modest Global Resource Dividend (GRD) and modifying recognition rules for coup regimes—could eradicate severe global poverty at trivial cost to affluent countries.',
    ],
    bridgeRule:
      'Because affluent democracies actively co-impose the global institutional baseline rather than merely failing to rescue isolated strangers, severe poverty triggers strict *negative duties of justice* rather than optional positive charity.',
    conclusion:
      'Therefore, affluent states and citizens are currently violating a stringent negative duty against harming the global poor and owe urgent global institutional reform.',
    steelmanVersion:
      'Pogge deliberately builds an "ecumenical" coalition strategy: even libertarians (who deny positive welfare rights entirely!) and Rawlsians (who debate global Difference Principles) must recognize a *negative* duty not to enforce global property/sovereignty rules that empower tyrants to rob their subjects.',
    classicObjection:
      'Mathias Risse and Thomas Nagel object that global economic rules actually lifted hundreds of millions out of subsistence compared to an isolated pre-modern baseline, and that corrupt domestic elites—not WTO rules—bear primary causal responsibility for poverty inside failing states.',
    counterReply:
      'Pogge replies that "better than the Stone Age" is the wrong moral baseline (just as slavery wasn’t excused by feeding captives better than famine): what matters is whether an *alternative feasible* global rulebook would yield dramatically fewer deaths from poverty today—and domestic kleptocrats only survive because rich banks honor stolen resource titles.',
    seminarDebateMove:
      'Use Pogge’s test on any libertarian or nationalist rejecting foreign aid: "Fine—stop calling it aid. First stop letting your banks lend money to military juntas secured against future starving citizens’ taxes."',
    teachingAnalogy:
      'If your city runs a pawnshop market that buys clearly stolen bicycles with no questions asked, you can’t wash your hands of neighborhood bike theft by claiming "we didn’t personally cut the bike locks—we’re just respecting voluntary trade!"',
  },
];

export const ADDED_PROTOCOLS: OperationalProtocol[] = [
  {
    id: 'pol-proto-obligation',
    title: 'Legitimacy, Sovereignty & Political Obligation Audit',
    subfield: SF.CONTRACT_OBLIG,
    purpose:
      'Dissect claims of state authority and citizen obedience cleanly without conflating coercive power, justification, legitimacy, and content-independent obligation.',
    steps: [
      {
        phase: '1. Locus & Indivisibility of Sovereignty Check',
        operation:
          'Determine whether claimed sovereign power is unified (Bodin/Hobbes), divided constitutionally (Locke/Montesquieu), or grounded in popular self-legislation (Rousseau/Habermas), and identify emergency exception boundaries (Schmitt).',
        edgeCaseFailure:
          'Confusing statutory executive power with Schmittian extra-legal suspension of constitutional bounds.',
      },
      {
        phase: '2. Historical vs. Hypothetical Consent Test',
        operation:
          'Audit whether alleged citizen consent is express, tacit (testing Hume’s emigration/exit-cost standard), or purely hypothetical fairness (Rawls).',
        edgeCaseFailure:
          'Treating passive residence under steep economic or legal exit barriers as free voluntary tacit consent.',
      },
      {
        phase: '3. Non-Voluntarist Obligation Check (Fair Play & Natural Duty)',
        operation:
          'Test whether the state provides presumptively beneficial essential public goods accepted without coercion (Hart/Klosko vs. Nozick) and meets Simmons’s particularity requirement.',
        edgeCaseFailure:
          'Inferring a blanket duty to obey *all* laws solely because the state performs *some* useful coordination functions.',
      },
      {
        phase: '4. Structural Contract Exclusion Screening',
        operation:
          'Apply Pateman’s sexual contract and Mills’s racial contract filters to check whether formal universal rights mask private domestic subordination or racialized legal hierarchy.',
        edgeCaseFailure:
          'Taking formal gender-neutral or colorblind statutes at face value while ignoring structural non-ideal exclusions.',
      },
      {
        phase: '5. Conscientious Resistance & Civil/Uncivil Threshold',
        operation:
          'Evaluate dissent against Rawls’s public/nonviolent fidelity-to-law criteria versus Delmas’s justified uncivil resistance when legal channels are structurally blocked.',
        edgeCaseFailure:
          'Condemning covert whistleblowing or sanctuary aid in repressive systems for failing Rawls’s "nearly just society" rules.',
      },
    ],
    workedCase: {
      scenario:
        'A democratic state imposes mandatory peacetime military-logistics conscription via statute while barring conscientious objectors from appealing to non-religious moral beliefs and blocking citizens under age 30 from emigrating until service completes.',
      diagnosis:
        'Because emigration is blocked, Lockean tacit consent fails Hume’s exit-cost criterion. Under Simmons’s test, fair play cannot obligate conscription when the state coerces participation and denies exit. Under Rawls’s public reason, limiting conscientious exemption solely to recognized religious sects violates equal liberty of conscience across reasonable comprehensive doctrines, legitimating principled public refusal.',
    },
    applyInDebateOrTeaching:
      'Use this 5-step audit whenever someone says "If you don’t like the law, leave the country!"—walk sequentially through exit costs (Step 2), particularity (Step 3), and civil disobedience criteria (Step 5).',
  },
  {
    id: 'pol-proto-public-reason',
    title: 'Pluralist Liberty, Free Speech & Public Reason Protocol',
    subfield: SF.LIBERTY_LIB,
    purpose:
      'Adjudicate contentious disputes over speech, religious exemptions, paternalism, and multicultural accommodations under value pluralism.',
    steps: [
      {
        phase: '1. Triadic Disambiguation (MacCallum)',
        operation:
          'Rewrite every competing freedom claim into "Agent X is free from Constraint Y to do/be Z" to surface hidden disagreements over who counts as X and what counts as Y.',
        edgeCaseFailure:
          'Arguing past opponents because one side defines Y as state statute while the other defines Y as economic poverty or internal bias.',
      },
      {
        phase: '2. Harm vs. Offense & Non-Domination Screening',
        operation:
          'Check Mill’s assignable-harm boundary (excluding mere emotional offense or paternalism) alongside Pettit’s structural domination test (does speech/policy create unchecked subordination?).',
        edgeCaseFailure:
          'Treating hurt cultural feelings as physical/rights harm or overlooking private employer coercion because the state didn’t interfere.',
      },
      {
        phase: '3. Public Reason & Proviso Filtering (Rawls)',
        operation:
          'Verify whether coercive constitutional policies rest on freestanding political values (equal liberties, public welfare) rather than sectarian comprehensive truths, checking whether religious arguments meet the proviso.',
        edgeCaseFailure:
          'Banning religious voices entirely from the public square (misreading Rawls) OR allowing sectarian theology alone to coerce dissenting citizens.',
      },
      {
        phase: '4. Multicultural External vs. Internal Check (Kymlicka)',
        operation:
          'When evaluating minority group accommodations, distinguish protective autonomy-securing external safeguards from internal restrictions coercing dissenters or women inside the group.',
        edgeCaseFailure:
          'Rejecting all minority cultural rights as illiberal OR rubber-stamping oppressive intra-group patriarchal rules in the name of toleration.',
      },
      {
        phase: '5. Value-Pluralist Tragedy & Compromise Check (Berlin / Sunstein)',
        operation:
          'Identify irreconcilable value collisions (Berlin) and test whether an incompletely theorized agreement (Sunstein) preserves civic peace without forcing ideological surrender.',
        edgeCaseFailure:
          'Demanding total philosophical agreement on ultimate metaphysics before enacting narrow practical protections.',
      },
    ],
    workedCase: {
      scenario:
        'A municipal council debates banning a minority religious community from using a public park for an annual heritage parade, citing neighbors’ discomfort with unfamiliar chants, while simultaneously rejecting the community’s request for bilingual municipal ballots.',
      diagnosis:
        'Under Step 2 (Mill), neighbors’ mere aesthetic discomfort is non-assignable offense rather than rights-violating harm, so banning the parade violates basic liberty. Under Step 4 (Kymlicka), bilingual ballots represent a classic *external protection* enabling civic inclusion without imposing any *internal restriction* on dissenters. Under Step 3 (Rawls), municipal neutrality requires freestanding public-order criteria rather than majority cultural preference.',
    },
    applyInDebateOrTeaching:
      'Start every classroom free-speech or religious-exemption case study with Step 1 (MacCallum’s X-Y-Z fill-in-the-blank) to dissolve vague slogans in under two minutes.',
  },
  {
    id: 'pol-proto-distributive-metric',
    title: 'Distributive Currency & Egalitarian Metric Calibration',
    subfield: SF.DISTRIBUTIVE,
    purpose:
      'Systematically test any taxation, welfare, or basic-income reform across competing metrics of equality (primary goods, resources, luck, capabilities, relational standing, spheres, priority).',
    steps: [
      {
        phase: '1. Currency & Conversion-Factor Audit',
        operation:
          'Compare how the policy measures individual shares—subjective welfare (risking adaptive preferences & expensive tastes), primary goods, resources, or Sen/Nussbaum capability sets across variable personal/social conversion factors.',
        edgeCaseFailure:
          'Equalizing dollar transfers while ignoring medical disability, care burdens, or local infrastructure barriers.',
      },
      {
        phase: '2. Luck vs. Choice & Responsibility Filter',
        operation:
          'Apply Dworkin’s brute/option luck and Cohen’s access-to-advantage distinctions—then test whether enforcing responsibility triggers Anderson’s harshness or demeaning paternalistic audit objections.',
        edgeCaseFailure:
          'Letting ideological luck-audits deny emergency healthcare or humiliate impoverished applicants.',
      },
      {
        phase: '3. Basic Structure vs. Ethos & Sphere-Crossings Check',
        operation:
          'Test Cohen’s personal-ethos challenge (are wealth inequalities driven by genuine scarcity or elite bargaining threats?) and Walzer’s sphere boundaries (can economic wealth buy votes, verdicts, or healthcare queues?).',
        edgeCaseFailure:
          'Allowing market disparities to spill across political lobbying or legal defense, corrupting complex equality.',
      },
      {
        phase: '4. Relational Hierarchy & Eyeball Test',
        operation:
          'Verify under Anderson and Pettit whether the distribution eliminates caste stigma, workplace servitude, and dependence so every citizen passes the "eyeball test."',
        edgeCaseFailure:
          'Paying generous cash stipends that still leave recipients socially stigmatized or disenfranchised from equal civic dignity.',
      },
      {
        phase: '5. Prioritarian vs. Levelling-Down Sensitivity Check',
        operation:
          'Check under Parfit whether proposed upper-tier caps help the worst-off / curb relational domination, or merely level down comparative ratios for zero human benefit.',
        edgeCaseFailure:
          'Defending egalitarian policies solely because they reduce top-end holdings even when nobody below gains materially or relationally.',
      },
    ],
    workedCase: {
      scenario:
        'A city replaces targeted disability mobility services and public legal-aid clinics with a uniform $600 monthly cash grant paired with means-tested behavioral work audits that disqualify claimants who ever quit a prior job voluntarily.',
      diagnosis:
        'Step 1 shows severe conversion-factor blindness: $600 buys far less freedom for wheelchair users or patients facing high medical costs than for able-bodied recipients. Step 2 triggers Anderson’s harshness and intrusive-audit critique of crude luck egalitarianism. Step 3 exposes a Walzerian sphere breach: privatizing legal defense lets private income buy superior justice outcomes.',
    },
    applyInDebateOrTeaching:
      'Use this 5-step grid to evaluate Universal Basic Income (Van Parijs) vs. targeted public services: students instantly see where cash excels (anti-paternalistic freedom, zero stigma) and where services/spheres matter (conversion factors, blocked exchanges).',
  },
  {
    id: 'pol-proto-democracy-design',
    title: 'Democratic Legitimacy & Constitutional Design Stress-Test',
    subfield: SF.DEMOCRACY_LAW,
    purpose:
      'Diagnose democratic institutions, electoral mechanisms, deliberative assemblies, and judicial-legislative conflicts across formal, epistemic, and agonistic criteria.',
    steps: [
      {
        phase: '1. Aggregation & Cycling Vulnerability Check (Arrow / Condorcet)',
        operation:
          'Check voting procedures for Condorcet cycles, spoiler distortions (IIA violations), agenda manipulation, and whether Condorcet Jury assumptions (independence, >50% competence, binary framing) actually hold.',
        edgeCaseFailure:
          'Treating plurality-winner results across three candidates as an unequivocal mandate of "the general will."',
      },
      {
        phase: '2. Epistemic vs. Procedural Balance (Estlund / Lafont)',
        operation:
          'Assess whether truth-tracking improvements (expert boards, epistocratic tests, mini-publics) pass Estlund’s Qualified Acceptability standard or bypass mass citizen authorship (Lafont’s shortcut warning).',
        edgeCaseFailure:
          'Replacing mass democratic accountability with technocratic "rule by data" that triggers demographic bias objections.',
      },
      {
        phase: '3. Systemic Deliberation & Agonistic Outlet Audit',
        operation:
          'Map how mass media, street protest, citizen juries, and legislature interact (Mansbridge) and verify whether legitimate partisan adversaries have non-violent agonistic outlets (Mouffe) alongside communicative reasons (Habermas).',
        edgeCaseFailure:
          'Labelling populist or radical dissent "irrational" rather than offering genuine agonistic democratic channels.',
      },
      {
        phase: '4. Judicial Review vs. Legislative Supremacy Test (Waldron / Dworkin / Pettit)',
        operation:
          'Audit whether judicial strike-down corrects structural democratic exclusions (gerrymandering, disenfranchisement) or overrides good-faith legislative rights disagreements better left to elected assemblies or weak-form dialogue.',
        edgeCaseFailure:
          'Automatically treating judicial 5–4 rulings as morally infallible rather than another fallible majority procedure.',
      },
      {
        phase: '5. Minimalist Stabilization & Exception Safeguards (Sunstein / Schmitt)',
        operation:
          'Determine whether an incompletely theorized agreement can settle immediate disputes peacefully, and check whether emergency powers preserve sunset clauses and independent contestation against Schmittian normalization.',
        edgeCaseFailure:
          'Allowing vague executive emergency powers to harden into permanent unchecked rule.',
      },
    ],
    workedCase: {
      scenario:
        'Facing sharp polarization over carbon taxes, a parliament bypasses legislative debate by empowering an unelected 100-citizen sortition panel to enact binding tax legislation outright without parliamentary ratification or public referendum.',
      diagnosis:
        'Under Step 2 (Estlund & Lafont), while sortition mini-publics boost epistemic deliberation without elitist epistocratic bias, bypassing public debate and mass accountability commits Lafont’s "democratic shortcut": non-selected citizens are asked to defer blindly rather than co-author laws. Under Step 3 (Mouffe/Habermas), stripping partisan parliamentary contestation risks alienating voters into anti-system backlash. A systemic design should instead empower the mini-public as a visible, agenda-setting public-reason engine feeding parliamentary or referendum judgment.',
    },
    applyInDebateOrTeaching:
      'Whenever a reform promises to "take politics out of politics" (independent commissions, citizen assemblies, AI judges), run Steps 2, 3, and 4 immediately.',
  },
  {
    id: 'pol-proto-global-rectification',
    title: 'Global Justice, Border Coercion & Historical Reparations Analyzer',
    subfield: SF.GLOBAL_HIST,
    purpose:
      'Analyze transnational disputes—global poverty, trade patents, immigration bans, climate debt, and colonial reparations—across statist, cosmopolitan, and non-ideal temporal frameworks.',
    steps: [
      {
        phase: '1. Scope & Agency Mapping (Statist vs. Cosmopolitan)',
        operation:
          'Determine whether claimants evaluate justice among sovereign peoples (Rawls’s Law of Peoples), shared-coercion co-citizens (Nagel), or global individuals (Pogge/Beitz/Carens).',
        edgeCaseFailure:
          'Applying domestic closed-society assumptions silently to border-crossing trade, debt, and climate externalities.',
      },
      {
        phase: '2. Positive Aid vs. Negative Institutional Harm Check (Singer vs. Pogge)',
        operation:
          'Separate discretionary humanitarian aid/assistance (Rawls’s Duty of Assistance) from strict negative duties not to profit from harmful global rules (resource/borrowing privileges, TRIPS barriers).',
        edgeCaseFailure:
          'Framing reform of coercive international trade or debt traps as optional charity.',
      },
      {
        phase: '3. Border Coercion & Trust Solidarity Audit (Abizadeh / Carens / Miller)',
        operation:
          'Apply Abizadeh’s coercion test to border enforcement against outsiders while weighing Carens’s birthright-lottery critique against Miller’s civic-trust welfare preconditions and non-refoulement duties.',
        edgeCaseFailure:
          'Asserting unilateral border exclusion as "purely internal domestic self-determination" while coercively policing non-citizens.',
      },
      {
        phase: '4. Non-Identity & Supersession Hurdles Check (Parfit / Waldron)',
        operation:
          'Test historical restitution claims against Parfit’s Non-Identity Problem (counterfactual identity change) and Waldron’s Supersession Thesis (changed circumstances over centuries), isolating ongoing unjust enrichment or structural inheritance.',
        edgeCaseFailure:
          'Dismissing all historical reparations on narrow metaphysical non-identity grounds while ignoring present inherited structural wealth gaps.',
      },
      {
        phase: '5. Constructive Forward-Looking Design (Táíwò / Sen)',
        operation:
          'Formulate non-ideal institutional remedies (Global Resource Dividend, climate-loss funds, constructive reparations) judged by Sen’s comparative nyaya test—measurably lessening real-world deprivation.',
        edgeCaseFailure:
          'Deferring urgent global reform until an unrealistic global world-state or pristine historical accounting arrives.',
      },
    ],
    workedCase: {
      scenario:
        'An island nation facing existential submersion from historical industrial emissions seeks binding climate-loss funding and automatic migration visas from high-emitting affluent states, which refuse on grounds that historical emitters are dead and open borders undermine domestic welfare solidarity.',
      diagnosis:
        'Under Step 1 & 2 (Pogge), ongoing emissions and entrenched carbon-rich institutions constitute present continuing harm, not merely dead ancestors’ mistakes—defeating the naive "ancestors are dead" defense. Under Step 3 (Miller vs. Carens), even Miller’s liberal nationalism recognizes strict duties of non-refoulement and sanctuary toward displaced persons losing habitable territory, outweighing ordinary welfare-protection arguments. Under Steps 4 & 5 (Táíwò), linking climate-loss transfers to constructive reparations bypasses Non-Identity metaphysics by repairing present global vulnerability created by empire-era extraction.',
    },
    applyInDebateOrTeaching:
      'Use this protocol to pivot students from polarized "charity vs. closed-border selfishness" slogans to precise arguments over negative harm (Pogge), border coercion (Abizadeh), and constructive reparations (Táíwò).',
  },
];

export const ADDED_WISDOM: string[] = [
  'Plato’s Kallipolis defines justice as internal harmony—each class and soul-part performing its proper task—NOT equal democratic distribution of office.',
  'Aristotle’s politeia is a middle-class constitutional mix checking oligarchy and radical democracy, whereas his "demokratia" means factional rule by the poor.',
  'Machiavelli’s Discourses break with classical harmony: institutionalized class conflict between grandi and popolo actively generates Roman liberty.',
  'Jean Bodin’s sovereign makes civil law unilaterally yet remains bound by divine law, natural law, and private property—unlike Hobbes’s Leviathan.',
  'Quentin Skinner and Philip Pettit expose how Hobbes narrowed liberty to non-interference precisely to delegitimize the older neo-Roman insight that dependence is slavery.',
  'David Hume dismantles historical and tacit consent via the ship-at-sea analogy: staying put under high exit costs is convention and necessity, not free promise.',
  'A. John Simmons’s philosophical anarchism separates state justification from political obligation: even a decent state rarely meets the particularity requirement.',
  'Carole Pateman’s Sexual Contract and Charles Mills’s Racial Contract expose hidden private and racial hierarchies baked into supposedly universal modern social contracts.',
  'Benjamin Constant warns moderns not to trade all civic participation for private comfort—losing political vigilance surrenders private liberty too.',
  'Gerald MacCallum unifies Berlin’s two concepts into one triadic relation (X free from Y to do/be Z), revealing ideological disputes inside each variable.',
  'Rawls’s Political Liberalism relies on the burdens of judgment: reasonable pluralism is the permanent outcome of free reason, not stubborn ignorance.',
  'Rawls’s public reason proviso permits religious and philosophical arguments in public debate provided proper public political reasons follow in due course.',
  'Will Kymlicka draws the liberal line on group rights cleanly: external protections against majority assimilation are valid; internal restrictions coercing dissenters are not.',
  'Ronald Dworkin’s clamshell auction and insurance market aim for endowment-insensitivity and ambition-sensitivity; G.A. Cohen moves the cut purely to choice vs. luck.',
  'Cohen’s interpersonal test turns Rawls’s Difference Principle against high earners: sincere egalitarians need an egalitarian personal ethos, not just tax codes.',
  'Elizabeth Anderson’s Democratic Equality shifts egalitarianism’s target from compensating cosmic luck to dismantling social caste and ensuring equal civic standing.',
  'Derek Parfit’s Levelling Down Objection isolates equality from priority: destroying the better-off achieves zero moral good when nobody below gains.',
  'Hegel’s Sittlichkeit grounds abstract Moralität inside concrete family, market, and state institutions; Gramsci shifts Marxist struggle to civil-society hegemony.',
  'Hannah Arendt opposes power (acting in plural concert) to violence (instrumental mastery) and links totalitarian catastrophe to losing "the right to have rights."',
  'Jürgen Habermas makes private rights and democratic self-rule co-original; Chantal Mouffe counters consensus models by turning mortal enemies into agonistic adversaries.',
];

export const TEACHING_SCRIPTS: TeachingScript[] = [
  {
    id: 'script-pol-nondomination',
    topic: 'Neo-Roman Non-Domination vs. Negative Non-Interference',
    subfield: SF.CLASSICAL_REP,
    noviceExplanation:
      'Imagine working for an unchecked boss who can fire you, cut your shifts, or read your private messages on a total whim—yet happens to be in a great mood all year and never actually interferes. Under Isaiah Berlin’s strict "negative liberty," you count as free because nobody obstructed your movements. Under Quentin Skinner and Philip Pettit’s republican "non-domination," you are already unfree—living at someone else’s mercy forces you to flatter, self-censor, and walk on eggshells. True civic freedom requires constitutional checks, labor protections, and contestable laws ("antipower") so nobody holds arbitrary power over you in the first place.',
    expertDefense:
      'Critics like Ian Carter and Matthew Kramer argue that non-domination reduces to probable non-interference or bundles moralized justice criteria into a descriptive concept of freedom. Pettit replies in *On the People’s Terms* (2012) that freedom is *robust* across nearby counterfactual worlds: if your freedom disappears the moment your master’s mood shifts, you lack genuine modal resilience, whereas non-arbitrary interference checked by common avowable interests tracks *your* own controlling direction rather than alien domination.',
    socraticSequence: [
      'Suppose a benign dictator lets you travel, read, and speak freely purely out of good humor, while keeping a signed decree allowing instant arrest tomorrow—are you free today?',
      'Notice how you automatically watch what jokes you tell around the dictator’s friends: does that cautious self-censorship happen *because* of actual handcuffs, or because of *unchecked capacity* to interfere?',
      'Now flip the coin: if an impartial, democratically contestable traffic court fines you for speeding, is that interference—and does it make you someone’s subordinate subject?',
    ],
    memorableAnalogy:
      'The Indulgent Master vs. The Impartial Referee: a smiling slave-owner who never lifts a whip still dominates the enslaved household; a football referee blowing the whistle on foul play interferes constantly without making players slaves.',
    commonAudienceTrap:
      'Students confuse Pettit’s non-domination with Berlin’s positive liberty ("moral self-mastery") or assume libertarians and republicans want the exact same minimal state.',
  },
  {
    id: 'script-pol-anarchism-obligation',
    topic: 'Why Decent States Might Lack General Political Obligation (Simmons)',
    subfield: SF.CONTRACT_OBLIG,
    noviceExplanation:
      'Does living under a reasonably decent government automatically mean you have a moral duty to obey *every* single statute just because the law says so? Most people say "of course—you tacitly consented by staying, or you owe fair play for roads and police!" A. John Simmons challenges both intuitions cleanly: staying in your birth country isn’t genuine free consent when passports, languages, and livelihoods make leaving prohibitively costly (Hume’s ship-at-sea point). And while you definitely have moral duties *not* to steal, drive recklessly, or murder—just as you would anywhere—those are universal moral duties, not a content-independent allegiance to obey arbitrary state decrees.',
    expertDefense:
      'Defenders of associative obligation (Ronald Dworkin, John Horton) compare citizenship to unchosen family bonds carrying real partial duties, while Samaritan theorists (Christopher Wellman, Jeremy Waldron) ground obedience in the urgent moral necessity of local legal coordination. Simmons replies in *Justification and Legitimacy* (2001) that genuine political obligation must clear *particularity* without conflating gratitude or Samaritan rescue with a blank-check moral duty to obey an apparatus claiming exclusive coercive monopoly.',
    socraticSequence: [
      'If you’re shipwrecked on a moving cruise liner without lifeboats, does staying aboard mean you promised to obey every household rule the captain invents?',
      'Suppose an equally just neighboring country—say, Canada next to the US—creates a clean highway network you drive across: why do you owe obedience specifically to *your* birth country rather than Canada?',
      'If you refuse to commit murder or tax fraud on moral grounds, are you obeying the state *because it commanded you*, or acting on moral reasons that would bind even without a statute?',
    ],
    memorableAnalogy:
      'The Uninvited Window-Washer vs. The Neighborly Co-op: even if someone cleans your windshield wonderfully at a stoplight without asking, you owe them gratitude—not obedience to their house rules—unless you genuinely signed on.',
    commonAudienceTrap:
      'Listeners equate *philosophical anarchism* (denying general moral duty to obey law as such) with advocating violent revolution or thinking murder becomes morally permissible.',
  },
  {
    id: 'script-pol-public-reason',
    topic: 'Political Liberalism, Burdens of Judgment & the Proviso',
    subfield: SF.LIBERTY_LIB,
    noviceExplanation:
      'In 1971 John Rawls famously built justice behind a veil of ignorance—and later spotted a deep problem in his own book! In a free society, honest, intelligent people using reason carefully will still end up with profoundly different religions and moral philosophies because evidence is messy, life experiences differ, and values conflict ("the burdens of judgment"). So in *Political Liberalism* (1993), Rawls asks: how can citizens who hold incompatible ultimate truths still share coercive constitutional laws respectfully? His answer is *public reason*: keep constitutional justification freestanding from sectarian doctrines so every reasonable citizen can endorse fairness from inside their own worldview ("overlapping consensus").',
    expertDefense:
      'Critics like Jeremy Waldron, Nicholas Wolterstorff, and Jürgen Habermas charge that public reason imposes an unfair gag rule on religious citizens and shrinks political creativity by barring deep moral truth claims. Rawls answers in *The Idea of Public Reason Revisited* (1997) via the wide view’s *proviso*: citizens MAY introduce deeply held religious or comprehensive philosophical reasons into public debate (like Martin Luther King Jr. citing Exodus and Augustine), provided proper freestanding political reasons—equal liberty, constitutional dignity—are offered in due course.',
    socraticSequence: [
      'When two honest, brilliant scientists or jurors examine complex ambiguous evidence and disagree, must one of them be corrupt or stupid—or do Rawls’s "burdens of judgment" explain good-faith divergence?',
      'If your side wins 55% in parliament, would it be fair to pass a coercive constitutional rule grounded solely in sacred texts that the other 45% conscientiously reject?',
      'Can Dr. Martin Luther King Jr. preach using biblical prophets during the civil rights struggle and *still* satisfy Rawls’s public reason if he also anchors equality in the Constitution and shared citizenship?',
    ],
    memorableAnalogy:
      'The Multi-Faith Condominium Board: different families follow distinct moral and religious traditions in their own apartments, yet board rules governing shared hallways and fire exits must speak a common language of shared resident fairness.',
    commonAudienceTrap:
      'Confusing Rawls’s *Political Liberalism* with moral relativism ("no doctrine is true") or claiming Rawls bans all religious speech from political life altogether.',
  },
  {
    id: 'script-pol-luck-vs-relational',
    topic: 'Luck Egalitarianism vs. Democratic Relational Equality',
    subfield: SF.DISTRIBUTIVE,
    noviceExplanation:
      'For decades after Rawls, egalitarians tried to sharpen equality into a clean moral formula: bad luck (like being born poor or disabled) shouldn’t ruin your life, whereas consequences of your own free choices (like gambling away savings) are on you. That "luck egalitarianism" (Dworkin, Cohen) sounded ultra-fair—until Elizabeth Anderson asked a devastating question in 1999: imagine an uninsured motorcyclist crashes through his own reckless speeding; does egalitarian justice really say "let him bleed on the pavement because it’s his option luck"? Anderson argued equality isn’t about playing cosmic scorekeeper over luck vs. choice—it’s about dismantling caste hierarchies so every citizen relates as an equal.',
    expertDefense:
      'Sophisticated luck egalitarians (Richard Arneson, Shlomi Segall, Kasper Lippert-Rasmussen) contend that Anderson attacks a strawman: pluralist luck egalitarians integrate basic humanitarian duty alongside luck-fairness, rescuing the reckless biker while denying him unfair compensatory payouts over cautious peers—and argue relational equality itself fails to explain why isolated brute-luck suffering across disconnected groups still strikes us as unjust.',
    socraticSequence: [
      'If two twins start with identical opportunities and one blows every dime on high-risk crypto bets while the other saves prudently, should taxes bail out the gambler completely?',
      'Now suppose that same reckless risk-taker crashes an uninsured scooter—would any humane society leave them outside the ER, or force disabled workers to prove their misfortune was "genetic bad luck" to win respect?',
      'So what really bugs us about gross inequality: a cosmic scoreboard mismatch between strangers, or living in a society where some people treat others as subordinates?',
    ],
    memorableAnalogy:
      'The Cosmic Insurance Adjuster vs. The Abolition of Caste: luck egalitarianism hands citizens clipboards auditing who deserves pity checks; relational equality tears down the VIP velvet rope separating first- and second-class citizens.',
    commonAudienceTrap:
      'Assuming Rawls himself is a "luck egalitarian"—Rawls actually rewards talent-based offices inside the basic structure via the Difference Principle without compensating every natural genetic variation.',
  },
  {
    id: 'script-pol-habermas-vs-mouffe',
    topic: 'Communicative Consensus (Habermas) vs. Agonistic Pluralism (Mouffe)',
    subfield: SF.CRITICAL_MARX,
    noviceExplanation:
      'What keeps democracy alive? Jürgen Habermas argues democracy runs on *communicative rationality*—citizens offering public reasons in open spheres so individual human rights and popular sovereignty reinforce each other cleanly. Chantal Mouffe fires back sharply, borrowing Carl Schmitt’s darker insight: politics isn’t an academic seminar! Collective identities always need an "us" versus "them," and when centrist elites insist there is only one "rational consensus," frustrated voters turn toward far-right or anti-system explosions. Healthy democracy doesn’t try to erase conflict; it turns mortal *enemies* into passionate *adversaries* fighting fairly inside shared democratic institutions.',
    expertDefense:
      'Habermasians respond that Mouffe quietly relies on the very universalist consensus she mocks: distinguishing legitimate *adversaries* from mortal *enemies* presupposes shared adherence to equal liberty and democratic rules—precisely the constitutional principles Habermas grounds in the Discourse Principle—whereas abandoning normative rational justification leaves no principled basis to criticize unjust populist majorities.',
    socraticSequence: [
      'When political leaders say "our policy isn’t ideological, it’s the only rational consensus," what happens to citizens who feel their livelihoods or identities are harmed by it?',
      'Do you think fierce partisan debate over taxes, labor, and ecology is a temporary failure of good manners—or the lifeblood keeping democratic citizens engaged?',
      'If Mouffe welcomes fierce us-vs-them conflict, what rule stops an authoritarian party from entering the stadium just to smash the scoreboard?',
    ],
    memorableAnalogy:
      'The Quaker Consensus Meeting vs. The Championship Stadium: Habermas treats democracy like a rule-governed deliberation aiming for rational agreement; Mouffe treats it like fiercely contested championship boxing where rules stop lethal street brawls without faking friendship.',
    commonAudienceTrap:
      'Equating Mouffe with Carl Schmitt directly—Schmitt demands homogeneous unity destroying enemies, whereas Mouffe insists on democratic *adversaries* sharing liberty and equality.',
  },
  {
    id: 'script-pol-arrow-estlund-waldron',
    topic: 'Voting Paradoxes, Epistemic Democracy & Judicial Review',
    subfield: SF.DEMOCRACY_LAW,
    noviceExplanation:
      'If people simply vote their rankings among three candidates, Arrow’s Impossibility Theorem proves majority cycles can make "the will of the majority" depend entirely on which order votes are taken! So how should democracies justify decisions? Epistemic democrats like David Estlund argue democracy isn’t valuable merely because we count heads blindly—it works when structured deliberation outperforms chance while avoiding elite "epistocracy" tests biased by class and race. Meanwhile Jeremy Waldron asks: once healthy legislatures deliberate carefully on contested rights, why let an unelected 9-judge court override them via its own narrow 5–4 vote?',
    expertDefense:
      'Dworkin, Pettit, and constitutionalists defend judicial review precisely because legislative majorities fail Waldron’s rosy baseline: gerrymandered factions, populist urgency, and minority scapegoating violate democratic representation itself, requiring an independent contestatory institution ("forum of principle") to demand individualized constitutional reasons rather than raw vote-counts.',
    socraticSequence: [
      'Suppose three friends rank Pizza > Sushi > Tacos, Sushi > Tacos > Pizza, and Tacos > Pizza > Sushi: who "truly" won the majority vote before someone sets the voting bracket?',
      'Why not replace universal suffrage with a political science quiz giving PhDs five votes each—what hidden bias would appear in who designs and passes the quiz?',
      'When the US Supreme Court strikes down a hotly debated statute in a 5–4 split, didn’t nine people just settle a moral disagreement by... majority vote?',
    ],
    memorableAnalogy:
      'The Jury vs. The Nine-Member Club: Estlund trusts a diverse public jury constrained by fair procedure over an unaccountable board of "experts"; Waldron reminds us that handing laws to nine judges doesn’t escape voting—it just restricts who gets to vote.',
    commonAudienceTrap:
      'Thinking Arrow’s Theorem means "democracy is mathematically impossible" (it only proves pure ordinal ranking aggregation violates one of four axioms, motivating deliberation and richer cardinal inputs).',
  },
  {
    id: 'script-pol-pogge-vs-nagel',
    topic: 'Global Institutional Harm (Pogge) vs. Statist Coercion (Nagel)',
    subfield: SF.GLOBAL_HIST,
    noviceExplanation:
      'Why do wealthy nations owe global poverty relief? Most students immediately think of Peter Singer’s drowning child ("positive charity/rescue"). Thomas Nagel argues full distributive equality applies *only* inside nation-states because only co-citizens live under shared coercive law enacted "in their name"—so across borders we owe basic human rights, not global egalitarian redistribution. Thomas Pogge flips the entire board: wealthy countries aren’t passive bystanders ignoring a distant drowning child—our global banks, WTO rules, and sovereign resource/borrowing privileges actively prop up dictators and impoverish foreign populations! Reforming global poverty isn’t charity; it’s obeying a strict *negative duty* to stop harming.',
    expertDefense:
      'Statists and critics (Mathias Risse, David Miller) argue Pogge relies on a slippery counterfactual baseline—would poorer regions really be richer today absent global integration?—and overstates external rules relative to local institutional corruption. Arash Abizadeh counters Nagel internally: national borders themselves coerce billions of non-citizens violently at checkpoints without democratic say, triggering global democratic justification even on Nagel’s own coercion test!',
    socraticSequence: [
      'Do you owe the exact same distributive tax fairness to a stranger in another hemisphere as to a neighbor bound by your city’s police and tax laws?',
      'Suppose an international treaty recognizes any coup general who seizes an oil ministry as legal owner entitled to borrow billions against future generations’ taxes: are foreign banks "neutral bystanders"?',
      'If Nagel says shared state coercion triggers distributive justice, what about armed border patrols coercively barring migrants from entering—doesn’t that coerce outsiders in our name?',
    ],
    memorableAnalogy:
      'The Distant Stranger vs. The Stolen-Goods Pawnshop: Nagel treats nations like separate households owing emergency charity to neighbors; Pogge shows rich states operate the pawnshop buying stolen timber from violent dictators next door.',
    commonAudienceTrap:
      'Assuming Rawls’s *Law of Peoples* simply applies the domestic Difference Principle globally—Rawls explicitly rejects a global Difference Principle in favor of a bounded Duty of Assistance.',
  },
];
