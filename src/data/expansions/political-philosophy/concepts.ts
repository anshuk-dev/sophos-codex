import type {
  CoreConcept,
  LexiconEntry,
  SubfieldOverview,
} from '../../../types/philosophy.ts';

export const SF = {
  CLASSICAL_REP: 'Classical & Civic Republican Foundations',
  CONTRACT_OBLIG: 'Social Contract, Sovereignty & Political Obligation',
  LIBERTY_LIB: 'Liberty, Toleration & Political Liberalism',
  DISTRIBUTIVE: 'Distributive Justice, Equality & Libertarianism',
  CRITICAL_MARX: 'Critical Theory, Marxism & Hegelian Recognition',
  DEMOCRACY_LAW: 'Democracy, Constitutionalism & Public Choice',
  GLOBAL_HIST: 'Global Justice, Borders & Historical Rectification',
} as const;

export const SUBFIELDS: SubfieldOverview[] = [
  {
    id: 'sf-classical-republican',
    name: SF.CLASSICAL_REP,
    summary:
      'Traces political order from Platonic soul-polis justice and Aristotelian constitutionalism (politeia) through Machiavellian civic conflict to Skinner and Pettit’s neo-Roman freedom as non-domination.',
    coreTension:
      'Whether political stability and civic freedom depend on aristocratic knowledge, balanced mixed constitutions that institutionalize class conflict, or contestatory checks against arbitrary power.',
    whyOftenOverlooked:
      'Introductory courses jump straight from Plato’s Philosopher-King to Hobbes, skipping Aristotle’s middle-class politeia, Machiavelli’s Discourses on institutionalizing tumults, and the neo-Roman distinction between non-interference and non-domination.',
  },
  {
    id: 'sf-contract-sovereignty',
    name: SF.CONTRACT_OBLIG,
    summary:
      'Analyzes the grounds of state authority, indivisibility of sovereignty, political obligation (consent, fair play, associative duties), philosophical anarchism, and sexual/racial contract critiques.',
    coreTension:
      'How an authority claiming a general moral duty to obey law can be reconciled with individual moral autonomy when actual explicit consent is rare and historical states originate in conquest.',
    whyOftenOverlooked:
      'Students confuse legal coercion or de facto authority with legitimate moral duty to obey, and treat contract theory as purely universal while missing Hume’s historical critique, Simmons’s anarchism, Pateman, and Mills.',
  },
  {
    id: 'sf-liberty-liberalism',
    name: SF.LIBERTY_LIB,
    summary:
      'Examines triadic liberty, Constant’s ancients vs. moderns, Berlin’s value pluralism, Millian free speech boundaries, Rawlsian political liberalism under reasonable pluralism, and multicultural group rights.',
    coreTension:
      'How a liberal state remains justified to citizens holding incompatible comprehensive doctrines without either collapsing into a strategic modus vivendi or smuggling in sectarian Kantian/Millian perfectionism.',
    whyOftenOverlooked:
      'Rawls’s Political Liberalism (1993) is frequently collapsed into A Theory of Justice (1971), obscuring the burdens of judgment, public reason’s proviso, and how political liberalism differs from comprehensive liberalism.',
  },
  {
    id: 'sf-distributive-justice',
    name: SF.DISTRIBUTIVE,
    summary:
      'Compares rival metrics and structures of distributive justice: Dworkin’s resource auction, Cohen’s luck egalitarianism and personal ethos critique, Anderson’s relational equality, Walzer’s complex equality, and Parfit’s prioritarianism.',
    coreTension:
      'Whether egalitarian justice aims to neutralize brute luck in individual holdings (and personal choices) or to dismantle hierarchical social relations regardless of cosmic luck.',
    whyOftenOverlooked:
      'Curricula stop at Rawls vs. Nozick, overlooking how luck egalitarianism’s harshness objection birthed relational/democratic equality and how Parfit’s Levelling Down Objection separates equality from priority.',
  },
  {
    id: 'sf-critical-marxism',
    name: SF.CRITICAL_MARX,
    summary:
      'Engages Hegel’s Sittlichkeit, Marxian ideology and exploitation, Gramscian hegemony, Arendtian natality and action, Habermasian communicative co-originality, Schmittian sovereignty, and Mouffe’s agonistic pluralism.',
    coreTension:
      'Whether modern democracy’s core lies in rational consensus and communicative legitimacy (Habermas) or in ineradicable friend-enemy / hegemonic antagonism channeled into agonistic contestation (Schmitt, Mouffe).',
    whyOftenOverlooked:
      'Analytic political philosophy often treats Continental traditions as merely historical, missing Habermas’s debate with Rawls, Arendt’s sharp anti-sovereign reading of action, and Schmitt’s enduring challenge to liberal legalism.',
  },
  {
    id: 'sf-democracy-constitutionalism',
    name: SF.DEMOCRACY_LAW,
    summary:
      'Probes social choice paradoxes (Arrow, Condorcet), epistemic vs. procedural democracy, judicial review legitimacy (Waldron vs. Dworkin), incompletely theorized agreements, deliberative systems, and civil disobedience.',
    coreTension:
      'Whether democratic authority derives from fair equal procedural voice, superior truth-tracking epistemic performance, or constitutional constraints safeguarding rights against majorities.',
    whyOftenOverlooked:
      'Normative democratic theory is often taught without Arrow’s impossibility theorem, Condorcet’s jury theorem, or the institutional mechanics comparing strong judicial review against legislative supremacy.',
  },
  {
    id: 'sf-global-historical',
    name: SF.GLOBAL_HIST,
    summary:
      'Investigates cosmopolitan justice vs. statism (Pogge vs. Nagel, Rawls’s Law of Peoples), border justice and liberal nationalism (Carens vs. Miller), historical reparations, and ideal vs. non-ideal methodology.',
    coreTension:
      'Whether demanding duties of egalitarian distributive justice stop at state borders because state coercion and reciprocity trigger them, or extend globally across transnational economic institutions.',
    whyOftenOverlooked:
      'Domestic contract theories tacitly assume a closed society ("self-sufficient scheme of cooperation"), hiding how border coercion, colonial legacies, and global trade rules problematize closed-state justice.',
  },
];

export const ADDED_PRIMARY_SOURCES: string[] = [
  'Plato — Republic (c. 375 BCE), Books II, IV, V, VIII',
  'Aristotle — Politics (c. 335–323 BCE), Books I, III–IV',
  'Niccolò Machiavelli — Discourses on Livy (1531), Book I, Chs. 2–6',
  'Jean Bodin — Six Books of the Commonwealth (1576), Book I, Chs. 8 & 10',
  'David Hume — "Of the Original Contract" (1748)',
  'Immanuel Kant — Toward Perpetual Peace (1795) & The Metaphysics of Morals (1797)',
  'G.W.F. Hegel — Elements of the Philosophy of Right (1820), Part III (Ethical Life)',
  'Benjamin Constant — "The Liberty of the Ancients Compared with that of the Moderns" (1819)',
  'Hannah Arendt — The Human Condition (1958) & "Truth and Politics" (1967)',
  'Jürgen Habermas — Between Facts and Norms (1992/1996), Chs. 3 & 7',
  'Ronald Dworkin — Sovereign Virtue: The Theory and Practice of Equality (2000)',
  'G.A. Cohen — Rescuing Justice and Equality (2008) & "On the Currency of Egalitarian Justice" (1989)',
  'Elizabeth Anderson — "What Is the Point of Equality?" (Ethics, 1999)',
  'John Rawls — The Law of Peoples (1999); Thomas Pogge — World Poverty and Human Rights (2002); Thomas Nagel — "The Problem of Global Justice" (2005)',
];

export const ADDED_LEXICON: LexiconEntry[] = [
  {
    term: 'Politeia',
    transliteration: 'Greek: πολιτεία',
    tradition: 'Classical Political Philosophy (Aristotle)',
    meaning:
      'Both a city’s overall constitutional arrangement of offices and specifically Aristotle’s correct mixed regime combining oligarchic and democratic elements under a broad middle class.',
    source: 'Aristotle, Politics, Book III Chs. 6–7 & Book IV Ch. 11',
    contrastTerm: 'Demokratia (deviant rule by the poor in their factional interest)',
    teachingCue:
      'Remind students that Aristotle’s "bad" democracy is rule by the indigent majority for itself, whereas politeia (constitutional polity) governs for the common good.',
  },
  {
    term: 'Kallipolis',
    transliteration: 'Greek: καλλίπολις (beautiful/noble city)',
    tradition: 'Classical Ideal Theory (Plato)',
    meaning:
      'Plato’s ideal city in the Republic structured isomorphically with the tripartite soul—philosopher-rulers (reason), auxiliaries (spirit), and producers (appetite)—each performing its proper function (dikaiosynē).',
    source: 'Plato, Republic, Book IV (434d–441c) & Book VII (527c)',
    contrastTerm: 'Timocracy / Oligarchy / Democracy / Tyranny (degenerating regimes of Book VIII)',
    teachingCue:
      'Explain Plato’s justice not as "giving everyone equal votes" but as internal and civic harmony: each part doing its own work without meddling (ta hautou prattein).',
  },
  {
    term: 'Virtù vs. Fortuna',
    tradition: 'Renaissance Civic Republicanism (Machiavelli)',
    meaning:
      'Virtù denotes civic prowess, prudence, boldness, and institutional adaptability (distinct from Christian moral virtue), enabling actors and republics to channel or withstand unpredictable historical contingency (Fortuna).',
    source: 'Machiavelli, The Prince (1513/1532), Ch. XXV & Discourses on Livy, Book I',
    contrastTerm: 'Christian Moral Virtue (humility, turning the other cheek)',
    teachingCue:
      'Warn against translating virtù as "moral goodness"; it means strategic political excellence capable of founding and preserving a free or durable state.',
  },
  {
    term: 'Maiestas / Souveraineté',
    tradition: 'Early Modern Absolutism (Jean Bodin)',
    meaning:
      'The absolute and perpetual power of a commonwealth to give laws to all subjects without their consent and without being bound by positive civil precedent, though still subject to divine and natural law.',
    source: 'Bodin, Six Books of the Commonwealth (1576), Book I, Ch. 8',
    contrastTerm: 'Mixed Constitutionalism (shared authority among Crown, Lords, and Commons)',
    teachingCue:
      'Highlight Bodin’s key nuance: his sovereign is legally absolute over civil statutes yet NOT arbitrary toward fundamental property/natural laws (unlike Hobbes’s later sovereign).',
  },
  {
    term: 'Amour de soi vs. Amour-propre',
    tradition: 'French Enlightenment Republicanism (Rousseau)',
    meaning:
      'Amour de soi is healthy natural self-preservation prior to social comparison; amour-propre is comparative, inflamed vanity seeking superiority over others in social esteem, which can become either destructive domination or civic equality.',
    source: 'Rousseau, Discourse on Inequality (1755), Note XV & Emile (1762), Book IV',
    contrastTerm: 'Natural Pity (pitié) and Benign Self-Care (amour de soi)',
    teachingCue:
      'Correct the textbook myth that Rousseau sees amour-propre as purely evil: in Emile and Social Contract, egalitarian civic recognition redirects amour-propre constructively.',
  },
  {
    term: 'Liberty of the Ancients vs. Moderns',
    tradition: 'Post-Revolutionary Liberalism (Benjamin Constant)',
    meaning:
      'Ancient liberty meant active, direct participation in collective sovereignty (compatible with complete subjugation of private life); modern liberty means peaceful enjoyment of private independence, civil rights, and representative safeguards.',
    source: 'Constant, "The Liberty of the Ancients Compared with that of the Moderns" (1819)',
    contrastTerm: 'Rousseauian Total Alienation to Civic Sovereignty',
    teachingCue:
      'Constant does not tell moderns to abandon politics—he warns that surrendering political vigilance ruins private liberty too, so moderns must combine both.',
  },
  {
    term: 'Sittlichkeit vs. Moralität',
    tradition: 'German Idealism (Hegel)',
    meaning:
      'Moralität is abstract, subjective Kantian conscience evaluating universal maxims in isolation; Sittlichkeit ("ethical life") is concrete freedom realized in actual historical institutions—family, civil society, and the rational constitutional state.',
    source: 'Hegel, Elements of the Philosophy of Right (1820), §§105–156',
    contrastTerm: 'Abstract Right (property/contract) and Subjective Moralität',
    teachingCue:
      'Use Hegel’s bridge metaphor: Moralität without Sittlichkeit is an empty "ought" hovering over reality, whereas Sittlichkeit gives duty concrete institutional content.',
  },
  {
    term: 'Burdens of Judgment',
    tradition: 'Political Liberalism (Rawls)',
    meaning:
      'The ordinary cognitive and practical hazards—conflicting evidence, differing weightings, vague concepts, diverse life experiences—that explain why conscientious, rational persons permanently disagree on comprehensive doctrines without malice or irrationality.',
    source: 'Rawls, Political Liberalism (1993), Lecture II, §2',
    contrastTerm: 'Simple Ignorance, Bias, or Bad Faith',
    teachingCue:
      'Emphasize that the burdens of judgment are why reasonable pluralism is NOT an unfortunate accident to be educated away, but the permanent condition of free institutions.',
  },
  {
    term: 'Public Reason',
    tradition: 'Political Liberalism (Rawls)',
    meaning:
      'The shared mode of reasoning using political values and guidelines of inquiry acceptable to all free and equal citizens—binding on officials and citizens when voting on constitutional essentials and matters of basic justice.',
    source: 'Rawls, Political Liberalism (1993), Lecture VI & "The Idea of Public Reason Revisited" (1997)',
    contrastTerm: 'Comprehensive Doctrinal Argument (sectarian religious or philosophical appeal)',
    teachingCue:
      'Teach Rawls’s "proviso": religious or philosophical reasons ARE permitted in public debate provided proper political reasons are offered in due course.',
  },
  {
    term: 'Brute Luck vs. Option Luck',
    tradition: 'Luck Egalitarianism (Ronald Dworkin / G.A. Cohen)',
    meaning:
      'Option luck is the outcome of deliberate, calculated gambles an agent could anticipate and insure against; brute luck is how risks fall out beyond deliberate gambles (like congenital disability or unexpected lightning).',
    source: 'Dworkin, "What is Equality? Part 2: Equality of Resources" (1981) / Sovereign Virtue (2000)',
    contrastTerm: 'Rawlsian Moral Arbitrariness of Both Talents and Effort-Propensities',
    teachingCue:
      'Show why luck egalitarians compensate brute-luck deficits but hold agents responsible for option luck—and why Elizabeth Anderson warns this abandons reckless accident victims.',
  },
  {
    term: 'Complex Equality',
    tradition: 'Communitarian Pluralism (Michael Walzer)',
    meaning:
      'A distributive regime in which distinct social goods (money, political office, healthcare, honors, love) are allocated by their own sphere-internal meanings so that dominance in one sphere cannot buy dominance across others.',
    source: 'Walzer, Spheres of Justice (1983), Ch. 1',
    contrastTerm: 'Simple Equality (equalizing one dominant good like cash or primary goods)',
    teachingCue:
      'Use Walzer’s shorthand: preventing "tyranny" means blocking wealth from buying votes, medical priority, or university admissions, not making every bank account identical.',
  },
  {
    term: 'Prioritarianism',
    tradition: 'Formal Distributive Axiology (Derek Parfit)',
    meaning:
      'The non-relational principle holding that benefiting people matters morally more the worse off those people are in absolute terms, rather than because of how they compare relatively to richer others.',
    source: 'Parfit, "Equality and Priority" (Lindley Lecture, 1991 / Ratio, 1997)',
    contrastTerm: 'Telic Egalitarianism (which treats inequality itself as intrinsically bad)',
    teachingCue:
      'Contrast how the two respond to Parfit’s Levelling Down Objection: egalitarianism sees *something* good in blinding the sighted to match the blind; prioritarianism sees zero good.',
  },
  {
    term: 'Hegemony (Egemonia)',
    tradition: 'Western Marxism (Antonio Gramsci)',
    meaning:
      'Class leadership exercised not solely by state coercion ("domination") but by securing active consent across civil society (schools, churches, media, common sense) so a ruling bloc’s worldview appears universal and natural.',
    source: 'Gramsci, Selections from the Prison Notebooks (written 1929–1935)',
    contrastTerm: 'Purely Coercive State Domination / Economistic Base Determinism',
    teachingCue:
      'Distinguish Gramsci’s "war of maneuver" (frontal assault on the state) from "war of position" (long trench warfare reshaping civil society’s cultural common sense).',
  },
  {
    term: 'Natality & Vita Activa',
    tradition: 'Phenomenological Political Theory (Hannah Arendt)',
    meaning:
      'Vita activa divides human doing into cyclical biological Labor, world-building Work, and plural political Action—anchored in Natality, the capacity of every newcomer to initiate something radically unforeseen in public speech and deed.',
    source: 'Arendt, The Human Condition (1958), Chs. I & V',
    contrastTerm: 'Instrumentalist Fabrication (Work / techne) & Animal Laborans (Labor)',
    teachingCue:
      'Point out Arendt’s polemical thesis: Plato through Marx mistakenly treated politics like craftsmanship (Work) instead of unpredictable, plural Action among equals.',
  },
  {
    term: 'Co-Originality (Gleichursprünglichkeit)',
    tradition: 'Discourse Theory of Law & Democracy (Jürgen Habermas)',
    meaning:
      'The thesis that private autonomy (individual human rights) and public autonomy (democratic self-legislation) mutually presuppose and generate each other, resolving the ancient clash between liberal rights and republican popular sovereignty.',
    source: 'Habermas, Between Facts and Norms (1992/1996), Ch. 3',
    contrastTerm: 'Liberal Priority of Pre-Political Rights or Civic Republican Priority of Popular Will',
    teachingCue:
      'Ask students: How can citizens engage in free democratic debate without rights, and how can rights stay legitimate without democratic specification? Co-originality connects both.',
  },
  {
    term: 'Ausnahmezustand (State of Exception)',
    tradition: 'Decisionist Legal-Political Theory (Carl Schmitt)',
    meaning:
      'An extreme existential crisis in which standing constitutional norms can no longer govern; for Schmitt, "Sovereign is he who decides on the exception," proving political decision precedes and grounds legal order.',
    source: 'Schmitt, Political Theology (1922), Ch. 1',
    contrastTerm: 'Kelsenian Normativism (reducing state power completely to a hierarchy of legal norms)',
    teachingCue:
      'Contrast Schmitt’s illiberal inference (legal norms depend on an unchecked sovereign decision) with liberal constitutionalists’ efforts to bound emergency powers by law.',
  },
  {
    term: 'Agonistic Pluralism',
    tradition: 'Post-Marxist Democratic Theory (Chantal Mouffe)',
    meaning:
      'A democratic politics that accepts Schmitt’s claim that collective identity requires "us/them" antagonism, yet sublimates mortal *enemies* (to be destroyed) into legitimate *adversaries* contesting a shared ethico-political space.',
    source: 'Mouffe, The Democratic Paradox (2000), Ch. 4 & Agonistics (2013)',
    contrastTerm: 'Habermasian/Rawlsian Rational Consensus & Schmittian Mortal Antagonism',
    teachingCue:
      'Use the triad: Antagonism (enemies) -> Agonism (adversaries sharing democratic rules) vs. Deliberative Rationalism (trying to erase conflict via neutral consensus).',
  },
  {
    term: 'Condorcet Jury Theorem',
    tradition: 'Formal Epistemic Social Choice (Marquis de Condorcet)',
    meaning:
      'Mathematical theorem showing that if independent voters each have a >50% probability of choosing the right answer on a binary question, the probability that majority vote is right approaches 100% as group size grows.',
    source: 'Condorcet, Essay on the Application of Analysis to the Probability of Majority Decisions (1785)',
    contrastTerm: 'Arrow’s Impossibility Theorem (on preference aggregation cycles)',
    teachingCue:
      'Always drill the three brittle assumptions: binary choice, strict voter independence (no herd cascades!), and average competence >0.5 (below 0.5, large groups converge on error!).',
  },
  {
    term: 'Cosmopolitan Right (Weltbürgerrecht)',
    tradition: 'Kantian International Theory (Immanuel Kant)',
    meaning:
      'The third tier of Kantian public right—alongside domestic state right and international law—granting all humans a universal right of hospitality (to present oneself peacefully without hostility) on the spherical, finite Earth.',
    source: 'Kant, Toward Perpetual Peace (1795), Third Definitive Article',
    contrastTerm: 'Right of Permanent Settlement / Colonial Conquest (which Kant explicitly condemns)',
    teachingCue:
      'Warn against reading Kant as endorsing open citizenship everywhere: cosmopolitan right is strictly a right of temporary peaceful visit (Besuchsrecht), NOT permanent settlement (Gastrecht).',
  },
  {
    term: 'Global Resource Dividend (GRD)',
    tradition: 'Institutional Cosmopolitanism (Thomas Pogge)',
    meaning:
      'Pogge’s modest institutional reform proposal requiring governments to pay a small share on extracted natural resources into a global fund to eradicate severe poverty, treating poverty elimination as a negative duty against harming via imposed global rules.',
    source: 'Pogge, World Poverty and Human Rights (2002), Ch. 8',
    contrastTerm: 'Rawls’s Duty of Assistance (bounded humanitarian aid between separate peoples)',
    teachingCue:
      'Highlight Pogge’s strategic move: he frames global poverty relief not as supererogatory charity or positive aid, but as ceasing to violate a negative duty by imposing unjust global rules.',
  },
];

export const ADDED_CONCEPTS: CoreConcept[] = [
  // ==================== 1. Classical & Civic Republican Foundations (6) ====================
  {
    id: 'plato-philosopher-rule',
    name: 'Platonic Soul-Polis Isomorphism & Philosopher-Rule',
    tier: 'Basic',
    subfield: SF.CLASSICAL_REP,
    definition:
      'Plato argues in the Republic that justice in the city (Kallipolis) mirrors justice in the tripartite soul—reason ruling spirit and appetite—requiring rulers trained in dialectical knowledge of the Form of the Good.',
    intuitiveAnalogy:
      'Like a ship in rough seas where mutinous passengers fight over the helm while mocking the navigator who studies stars and currents: expertise, not popularity, keeps the vessel afloat.',
    mechanism:
      'Constructing a city "in speech" to magnify the soul in larger letters, Plato assigns philosophers to rule, auxiliaries to defend, and producers to supply material needs, abolishing private property and nuclear families among guardians to sever factional nepotism.',
    nuanceAndEdgeCases:
      'Karl Popper famously attacked Kallipolis in The Open Society and Its Enemies as proto-totalitarian historicism. Defenders note Plato’s Cave allegory makes rule a reluctant civic duty for philosophers who prefer contemplation, and Books VIII–IX show democracy decaying into tyranny precisely when appetite loses rational self-restraint.',
    argueAndTeachPlaybook:
      'When teaching Plato, separate two questions: (1) Should political power track truth/expertise rather than mere crowd preference? (2) Does Plato’s radical guardian communism destroy plural private life? Have students test Plato against Estlund’s "who decides who counts as the expert?" objection.',
    linkedConceptIds: ['aristotle-politeia-zoon', 'estlund-epistemic-democracy', 'hobbesian-covenant'],
    linkedSuiteIds: ['western-philosophy', 'epistemology', 'ethics'],
    primarySource: 'Plato, Republic (c. 375 BCE), Books IV (434d–445e), V (473c–d), VI–VII',
    recallAnchor: 'Justice = each soul/city part doing its own proper work under reason’s rule.',
  },
  {
    id: 'aristotle-politeia-zoon',
    name: 'Aristotle’s Politikon Zoon & Mixed Politeia',
    tier: 'Basic',
    subfield: SF.CLASSICAL_REP,
    definition:
      'Human beings are by nature political animals (zoon politikon) whose linguistic capacity for justice flourishes only within a self-sufficient polis, best stabilized by a mixed constitutional polity (politeia) anchored in a large middle class.',
    intuitiveAnalogy:
      'Think of a bridge balanced between heavy anchor towers on either side: if the rich oligarchs and poor multitude pull against each other without a sturdy middle span, the span snaps into civil war.',
    mechanism:
      'Classifying regimes by number of rulers (one, few, many) crossed with whether they rule for the common good or factional interest, Aristotle pairs three correct forms (kingship, aristocracy, politeia) against three deviations (tyranny, oligarchy, democracy). Because pure aristocracy rarely exists, politeia blends oligarchic selection/fines with democratic participation.',
    nuanceAndEdgeCases:
      'Aristotle’s naturalism notoriously excluded women, enslaved people ("natural slaves"), and manual laborers from full citizenship—an internal tension between his teleological equality of civic ruling-and-being-ruled and exclusionary hierarchy. Yet his "wisdom of the multitude" argument (Politics III.11) anticipates epistemic democracy.',
    argueAndTeachPlaybook:
      'Compare Aristotle directly with Hobbes: for Hobbes, society is artificial and driven by fear of death; for Aristotle, the polis is prior in nature to the individual because speech (logos) is built for deliberating the just and unjust, not merely signaling pain.',
    linkedConceptIds: ['plato-philosopher-rule', 'non-domination', 'estlund-epistemic-democracy'],
    linkedSuiteIds: ['western-philosophy', 'ethics', 'social-philosophy'],
    primarySource: 'Aristotle, Politics (c. 335–323 BCE), Book I Ch. 2, Book III Chs. 6–11, Book IV Ch. 11',
    recallAnchor: 'Correct vs. deviant regimes; middle-class politeia stabilizes faction.',
  },
  {
    id: 'machiavelli-virtu-conflict',
    name: 'Machiavellian Virtù & Productive Civic Conflict',
    tier: 'Intermediate',
    subfield: SF.CLASSICAL_REP,
    definition:
      'In his Discourses on Livy, Machiavelli argues that republican liberty thrives not through elite harmony, but through institutionalized class conflict between nobles (who desire to dominate) and the plebs (who desire not to be dominated).',
    intuitiveAnalogy:
      'Like opposing tectonic plates that create mountain ranges rather than collapsing into a flat sinkhole—healthy legal friction between patricians and tribunes generates laws protecting liberty.',
    mechanism:
      'Breaking from Cicero and classical harmony theorists who feared civil discord, Machiavelli diagnoses two enduring humors in every republic: the grandi (desire to command) and the popolo (desire not to be oppressed). Giving the plebs institutional outlets (such as the Roman Tribunate and public accusations) prevents factional violence while preserving civic virtù.',
    nuanceAndEdgeCases:
      'Readers often see a contradiction between The Prince (counseling princely amorality and necessity) and the Discourses (extolling republican liberty). Yet both share an anti-utopian realism: when civic equality is corrupted, extraordinary executive virtù may be needed to found or restore orders, whereas healthy republics keep liberty by guarding against private wealth and unchecked elites.',
    argueAndTeachPlaybook:
      'Use Machiavelli’s distinction between the nobles’ desire to dominate and the people’s desire not to be dominated as the direct ancestor of Pettit’s non-domination and Mouffe’s agonism.',
    linkedConceptIds: ['non-domination', 'skinner-neo-roman-liberty', 'mouffe-agonistic-pluralism'],
    linkedSuiteIds: ['western-philosophy', 'ethics'],
    primarySource: 'Machiavelli, Discourses on Livy (1531), Book I, Chs. 2–6; The Prince, Chs. XV–XVIII, XXV',
    recallAnchor: 'Class tumults channeled by tribunals produce free laws; people want non-domination.',
  },
  {
    id: 'skinner-neo-roman-liberty',
    name: 'Skinner’s Neo-Roman Liberty & Dependence',
    tier: 'Intermediate',
    subfield: SF.CLASSICAL_REP,
    definition:
      'Historian of political thought Quentin Skinner excavates the pre-Hobbesian "neo-Roman" theory of liberty, holding that living subject to another person’s arbitrary discretion—even without actual interference—reduces a citizen to servitude.',
    intuitiveAnalogy:
      'Being a pampered courtier under an unchecked monarch who happens to smile on you today is like living under a suspended sword: your smile is genuine only so long as the monarch stays pleased.',
    mechanism:
      'Drawing on Roman law (the Digest’s contrast between liber homo and servus) and English Commonwealth writers (Harrington, Milton, Sidney), Skinner argues that Hobbes deliberately narrowed liberty to mere corporeal unimpeded motion in order to neutralize republican resistance to absolute monarchy.',
    nuanceAndEdgeCases:
      'Unlike Isaiah Berlin’s "positive liberty," neo-Roman liberty does not prescribe one true moral self-realization ideal; it remains a negative concept of absence of dependence, yet broader than Hobbes/Berlin non-interference because unchecked discretionary prerogative (like royal veto power) itself constitutes unfreedom and induces servile self-censorship.',
    argueAndTeachPlaybook:
      'Contrast the Roman Digest definition (not being in potestate domini—under a master’s jurisdiction) directly against Hobbes’s Leviathan Ch. XXI claim that citizens of Lucca have no more liberty than subjects of Constantinople.',
    linkedConceptIds: ['non-domination', 'hobbesian-covenant', 'maccallum-triadic-freedom'],
    linkedSuiteIds: ['western-philosophy', 'social-philosophy'],
    primarySource: 'Quentin Skinner, Liberty before Liberalism (1998) & "A Third Concept of Liberty" (2002)',
    recallAnchor: 'Being in another’s arbitrary power = servitude, even without actual interference.',
  },
  {
    id: 'contestatory-democracy',
    name: 'Pettit’s Contestatory vs. Authorial Democracy',
    tier: 'Advanced',
    subfield: SF.CLASSICAL_REP,
    definition:
      'Philip Pettit argues that democratic legitimacy requires not merely majority election of lawmakers (authorial control) but permanent institutional channels enabling citizens to challenge, appeal, and force public reasons for state decisions (contestatory control).',
    intuitiveAnalogy:
      'Electing a bus driver once every four years is authorial control; having emergency brakes, route disclosures, and an independent safety tribunal to challenge reckless turns mid-journey is contestatory control.',
    mechanism:
      'If 51% can enact laws ignoring minority interests, electoral majoritarianism becomes majority domination. Republican democracy pairs periodic elections with "editorial" contestatory mechanisms—independent courts, ombudsmen, deliberative citizen assemblies, and transparency mandates—requiring laws to track common avowable interests.',
    nuanceAndEdgeCases:
      'Populist and radical democrats object that insulating courts, central banks, or commissions from majority override smuggles elite guardianship back in. Pettit replies in On the People’s Terms (2012) that non-electoral contestatory bodies are legitimate only when publicly accessible, non-factional, and ultimately under popular constitutional directive.',
    argueAndTeachPlaybook:
      'In debates over judicial review, position Pettit between Waldron (who trusts legislative majorities) and Dworkin (who trusts moral principles): Pettit defends contestatory courts specifically as anti-domination circuit-breakers.',
    linkedConceptIds: ['non-domination', 'waldron-judicial-review-critique', 'antipower-institutional-check'],
    linkedSuiteIds: ['applied-philosophy', 'ethics'],
    primarySource: 'Philip Pettit, Republicanism (1997), Ch. 6 & On the People’s Terms (2012), Chs. 3–5',
    recallAnchor: 'Electoral authorship alone risks majority tyranny; contestation prevents arbitrary rule.',
  },
  {
    id: 'antipower-institutional-check',
    name: 'Antipower & Structural Prevention of Domination',
    tier: 'Expert',
    subfield: SF.CLASSICAL_REP,
    definition:
      'Pettit’s concept of "antipower" denotes the institutional empowerment of vulnerable agents—through welfare floors, labor protections, legal standing, and symmetric checks—that cancels out others’ capacity for arbitrary interference without conferring retaliatory mastery.',
    intuitiveAnalogy:
      'Installing floodgates and reinforced levees does not empower downstream towns to flood upstream towns in revenge; it neutralizes the upstream dam operator’s ability to threaten them at whim.',
    mechanism:
      'Unlike zero-sum mastery where liberating one party makes them a tyrant over the other, antipower raises the exit options and protective barriers of all citizens equally via rule-bound, non-arbitrary public institutions ("empire of law, not of men").',
    nuanceAndEdgeCases:
      'Libertarians argue that taxing property owners to fund antipower safety nets itself counts as coercive state interference. Pettit’s eyeball test replies that well-checked, non-arbitrary baseline support enables everyone to look fellow citizens in the eye without deference or fear, reducing net domination far more than laissez-faire asymmetry.',
    argueAndTeachPlaybook:
      'Connect Pettit’s "eyeball test" (can you walk down the street and look any boss, spouse, or official in the eye without fawning?) to Sen’s capabilities and Marx’s critique of formal bourgeois freedom.',
    linkedConceptIds: ['non-domination', 'capabilities-approach', 'contestatory-democracy'],
    linkedSuiteIds: ['social-philosophy', 'ethics'],
    primarySource: 'Philip Pettit, "Freedom as Antipower" (Ethics, 1996) & Just Freedom (2014)',
    recallAnchor: 'Antipower equalizes protective standing without creating reciprocal mastery; eyeball test.',
  },

  // ==================== 2. Social Contract, Sovereignty & Political Obligation (6) ====================
  {
    id: 'bodin-indivisible-sovereignty',
    name: 'Bodin’s Indivisible Sovereignty & Legibus Solutus',
    tier: 'Basic',
    subfield: SF.CONTRACT_OBLIG,
    definition:
      'Jean Bodin formulated modern sovereignty as the absolute, perpetual, and indivisible power of making law without subjects’ consent, while nonetheless binding the sovereign morally to divine law, natural law, and fundamental crown constitutions.',
    intuitiveAnalogy:
      'Like the single master referee in a sports league who writes and amends the competition rulebook unilaterally, yet cannot sell the stadium or rewrite the laws of physics.',
    mechanism:
      'Writing amid France’s Wars of Religion, Bodin argued that dividing supreme authority between monarch and estates guarantees civil fracture. Only one supreme legislative locus—holding the marks of sovereignty (war, peace, final appeal, coinage, taxation)—ensures coherent legal order.',
    nuanceAndEdgeCases:
      'Students often conflate Bodin with Hobbes: Bodin’s sovereign CANNOT arbitrarily confiscate private property without consent or alter royal succession laws (leges imperii), whereas Hobbes’s sovereign defines property and holds undivided right over all civil rules.',
    argueAndTeachPlaybook:
      'Trace the three-step genealogy of sovereignty: Bodin (indivisible yet bounded by natural law & property) -> Hobbes (indivisible and creator of property/civil law) -> Rousseau (indivisible yet relocated in the people’s general will).',
    linkedConceptIds: ['hobbesian-covenant', 'lockean-trust', 'schmitt-sovereign-exception'],
    linkedSuiteIds: ['western-philosophy', 'applied-philosophy'],
    primarySource: 'Jean Bodin, Six Books of the Commonwealth (1576), Book I, Chs. 8 & 10',
    recallAnchor: 'Perpetual indivisible lawmaking power—yet bound by divine/natural law and property.',
  },
  {
    id: 'hume-critique-original-contract',
    name: 'Hume’s Historical & Conceptual Critique of Consent',
    tier: 'Intermediate',
    subfield: SF.CONTRACT_OBLIG,
    definition:
      'David Hume dismantled Lockean social contract theory by showing that almost all actual states originate in usurpation and conquest, and that remaining in one’s birth country is no more free tacit consent than a sleeping traveler staying aboard a ship at sea.',
    intuitiveAnalogy:
      'Waking up locked inside a moving ocean liner with no lifeboats and being told "since you haven’t jumped into the shark-infested Atlantic, you voluntarily consented to the captain’s rules."',
    mechanism:
      'In "Of the Original Contract" (1748), Hume argues political allegiance rests not on a real or tacit promise (fidelity), which itself needs justification, but directly on social utility and convention—the shared interest in peace, security, and settled expectations.',
    nuanceAndEdgeCases:
      'Hume’s critique targets *historical* and *tacit* consent versions of Locke, leaving open *hypothetical* contractarianism (Rawls). Yet Humeans push back even against hypothetical contracts: "A hypothetical contract is not simply a pale form of an actual contract; it is no contract at all" (Dworkin’s famous summary).',
    argueAndTeachPlaybook:
      'Pair Hume’s ship-at-sea analogy with Locke’s claim that walking on a highway constitutes tacit consent; ask students what exit costs make "consent" morally vacuous.',
    linkedConceptIds: ['lockean-trust', 'simmons-philosophical-anarchism', 'justice-as-fairness'],
    linkedSuiteIds: ['western-philosophy', 'ethics'],
    primarySource: 'David Hume, "Of the Original Contract" (1748) & A Treatise of Human Nature, Book III.ii.8',
    recallAnchor: 'No real original contract; pauper on a ship cannot meaningfully "consent" by staying.',
  },
  {
    id: 'simmons-philosophical-anarchism',
    name: 'Simmons’s Philosophical Anarchism & Particularity Requirement',
    tier: 'Advanced',
    subfield: SF.CONTRACT_OBLIG,
    definition:
      'A. John Simmons argues that no existing state satisfies genuine voluntary consent or any other duty-grounding principle meeting the "particularity requirement," rendering most citizens free of a general moral duty to obey the law.',
    intuitiveAnalogy:
      'Even if a neighborhood volunteer cleans your street well, that gives you moral reason not to vandalize their work—not a special duty to follow every rule in *their* household binder.',
    mechanism:
      'Any theory of political obligation must explain why a citizen owes obedience specifically to *their own* state rather than any equally just foreign state (the particularity requirement). Simmons shows natural duties of justice fail particularity, fair play fails without active acceptance of benefits, and tacit consent fails under high exit costs.',
    nuanceAndEdgeCases:
      'Crucially, *philosophical* anarchism does NOT advocate throwing bombs or breaking just laws ("political anarchism"). We still have independent moral reasons not to murder, steal, or destabilize helpful institutions—just not content-independent obligation simply *because the state commanded it*.',
    argueAndTeachPlaybook:
      'Make students separate *legitimacy* (is the state justified in coercing?) from *political obligation* (do citizens have a content-independent moral duty to obey?). Simmons denies general obligation even for decent states.',
    linkedConceptIds: ['lockean-trust', 'hume-critique-original-contract', 'fair-play-political-obligation'],
    linkedSuiteIds: ['ethics', 'applied-philosophy'],
    primarySource: 'A. John Simmons, Moral Principles and Political Obligations (1979) & Justification and Legitimacy (2001)',
    recallAnchor: 'Particularity requirement unfulfilled -> independent moral reasons exist, but no general duty to obey.',
  },
  {
    id: 'fair-play-political-obligation',
    name: 'Principle of Fair Play & Associative Obligations',
    tier: 'Intermediate',
    subfield: SF.CONTRACT_OBLIG,
    definition:
      'Formulated by H.L.A. Hart and refined by Rawls and George Klosko, the principle of fair play holds that when a mutually beneficial cooperative scheme restricts everyone’s liberty, those who accept its benefits owe a duty not to free-ride on others’ compliance.',
    intuitiveAnalogy:
      'If your neighborhood collectively digs and maintains a shared irrigation canal that waters your orchard too, silently enjoying the water while refusing your turn at maintenance is unfair free-riding even without signing a contract.',
    mechanism:
      'Hart’s 1955 paper shifted obligation from voluntary promising to reciprocity among cooperators. To meet Nozick’s famous "public address system" counterexample (neighbors thrusting unsolicited radio broadcasts upon you and demanding payment), Klosko argues fair play binds without explicit acceptance ONLY for *presumptively beneficial* public goods (national defense, clean water, law and order).',
    nuanceAndEdgeCases:
      'Simmons counters Klosko by distinguishing "open" public goods (unavoidable) from willingly *accepted* benefits: receiving unavoidable benefits makes free-riding ungrateful only if one truly desires the package at the demanded cost, and doesn’t settle why we owe obedience across *unrelated* paternalistic or unjust laws.',
    argueAndTeachPlaybook:
      'Stage the three-way debate: Hart/Rawls (fair play) vs. Nozick (unsolicited PA system) vs. Klosko (presumptively beneficial essential goods) vs. Dworkin (associative obligations like family/fraternity).',
    linkedConceptIds: ['simmons-philosophical-anarchism', 'entitlement-theory', 'justice-as-fairness'],
    linkedSuiteIds: ['ethics', 'applied-philosophy'],
    primarySource: 'H.L.A. Hart, "Are There Any Natural Rights?" (1955); Nozick (1974), pp. 90–95; George Klosko, The Principle of Fairness (1992)',
    recallAnchor: 'Reciprocity against free-riding; Nozick’s PA objection vs. Klosko’s essential goods.',
  },
  {
    id: 'pateman-sexual-contract',
    name: 'Pateman’s Sexual Contract & Private/Public Split',
    tier: 'Advanced',
    subfield: SF.CONTRACT_OBLIG,
    definition:
      'Carole Pateman argues that classical social contract theories presuppose a prior, suppressed "sexual contract" establishing fraternal patriarchal access over women’s bodies and domestic labor inside the "private" sphere.',
    intuitiveAnalogy:
      'A theater play where all actors on the brightly lit public stage proclaim universal equality, while the stagehands holding up the entire set remain invisible behind the curtain under separate rules.',
    mechanism:
      'Classical contractarians (Hobbes, Locke, Rousseau) treat the family as "natural" and pre-political, placing husbands as household heads who enter the public contract as "individuals." Pateman shows marriage, prostitution, and employment contracts rely on treating bodily capacities as alienable property under fraternal patriarchy rather than genuine free equality.',
    nuanceAndEdgeCases:
      'Liberal feminists (such as Susan Moller Okin in Justice, Gender, and the Family) respond that contract theory can be reformed by applying Rawls’s principles inside the family rather than ditching contractarianism altogether. Pateman counters that the very grammar of "contract as property in the person" embeds subordination.',
    argueAndTeachPlaybook:
      'Pair Pateman (1988) with Mills (1997): both perform a structural "contract behind the contract" critique, exposing how supposedly universal individuals implicitly meant white male property-holders.',
    linkedConceptIds: ['mills-racial-contract-pol', 'lockean-trust', 'general-will'],
    linkedSuiteIds: ['social-philosophy', 'ethics'],
    primarySource: 'Carole Pateman, The Sexual Contract (1988), Chs. 1–4',
    recallAnchor: 'Public fraternal equality rests on a repressed private contract of patriarchal subordination.',
  },
  {
    id: 'mills-racial-contract-pol',
    name: 'Mills’s Racial Contract & Non-Ideal Polity Critique',
    tier: 'Advanced',
    subfield: SF.CONTRACT_OBLIG,
    definition:
      'Charles W. Mills contends in The Racial Contract (1997) that actual modern Western polities are governed not by a colorblind egalitarian contract, but by a political, moral, and epistemological pact among white citizens establishing racial hierarchy.',
    intuitiveAnalogy:
      'Studying an idealized architectural blueprint of a perfectly symmetric courthouse while ignoring that the actual building was constructed on stolen land with segregated entrances still shaping who gets heard inside.',
    mechanism:
      'Unlike Hobbesian or Rawlsian hypothetical contracts among abstract persons, Mills analyzes a real historical domination contract dividing full persons from racialized "subpersons" to justify colonial expropriation and slavery, enforced by an inverted epistemology of ignorance.',
    nuanceAndEdgeCases:
      'In later work ("Black Radical Kantianism," 2018), Mills distinguishes *ideal* contractarianism as an ideological evasion from *non-ideal* radical contractarianism, using Rawlsian impartiality behind a thicker veil—knowing the reality of historical racial injustice—to demand corrective/reparative justice.',
    argueAndTeachPlaybook:
      'Clarify for students that Mills does NOT reject reason or justice; he rejects "ideal theory" that pretends historical white supremacy never shaped current property, borders, and institutional norms.',
    linkedConceptIds: ['pateman-sexual-contract', 'historical-rectification-ideal-nonideal', 'justice-as-fairness'],
    linkedSuiteIds: ['social-philosophy', 'recent-philosophy'],
    primarySource: 'Charles W. Mills, The Racial Contract (1997) & Black Rights/White Wrongs (2017)',
    recallAnchor: 'Non-ideal actual contract of white supremacy demands rectificatory justice, not colorblind abstraction.',
  },

  // ==================== 3. Liberty, Toleration & Political Liberalism (6) ====================
  {
    id: 'constant-ancients-vs-moderns',
    name: 'Constant’s Liberty of the Ancients vs. Moderns',
    tier: 'Basic',
    subfield: SF.LIBERTY_LIB,
    definition:
      'Benjamin Constant distinguishes ancient liberty—direct, collective participation in sovereign power paired with severe surveillance over private life—from modern liberty—protected personal independence, conscience, commerce, and representative rule.',
    intuitiveAnalogy:
      'Ancient liberty is owning a voting seat on a ship’s all-powerful crew that inspects your diary daily; modern liberty is buying a private cabin with locked doors while hiring accountable officers to steer.',
    mechanism:
      'Diagnosing the Jacobin Terror, Constant argues Rousseau and Abbé de Mably fatally transposed small-city Spartan/Roman direct sovereignty into vast modern commercial nation-states, stripping individuals of private rights in the name of collective freedom.',
    nuanceAndEdgeCases:
      'Crucially, Constant does NOT advocate pure apolitical privatism: in the famous closing pages of his 1819 speech, he warns that if moderns abandon political participation entirely, rulers will quietly devour their private liberties too—requiring representative institutions to unite both liberties.',
    argueAndTeachPlaybook:
      'Use Constant as the historical pivot explaining how Berlin’s negative/positive distinction emerged out of post-1789 French liberal reflections on Rousseau.',
    linkedConceptIds: ['general-will', 'berlin-value-pluralism', 'skinner-neo-roman-liberty'],
    linkedSuiteIds: ['western-philosophy', 'recent-philosophy'],
    primarySource: 'Benjamin Constant, "The Liberty of the Ancients Compared with that of the Moderns" (1819)',
    recallAnchor: 'Ancient = collective sovereignty over private life; Modern = civil privacy + representative vigilance.',
  },
  {
    id: 'maccallum-triadic-freedom',
    name: 'MacCallum’s Triadic Schema of Freedom',
    tier: 'Intermediate',
    subfield: SF.LIBERTY_LIB,
    definition:
      'Gerald MacCallum argued in 1967 that Berlin’s "two concepts" are not two distinct kinds of freedom, because every coherent claim about political freedom follows one single triadic relation: X is free from Y to do/be Z.',
    intuitiveAnalogy:
      'Negative and positive theorists aren’t arguing over two completely different animals; they are filling in different variables on the exact same three-blank form: [Agent] is free from [Constraint] to [Action/Goal].',
    mechanism:
      'By decomposing freedom into (X) agents, (Y) preventing conditions/constraints, and (Z) actions or conditions of character, MacCallum exposes hidden ideological disputes over what counts as a legitimate "agent" (empirical self vs. rational higher self) and a genuine "constraint" (legal interference vs. poverty or internal compulsion).',
    nuanceAndEdgeCases:
      'Berlin pushed back (in the 1969 Introduction to Four Essays on Liberty) that a prisoner chained alone in a cell desires freedom *from* chains without having a specific Z activity in mind—and that collapsing positive and negative obscures the historic peril of "higher self" paternalism. Still, MacCallum’s schema remains the gold-standard analytical tool for disambiguating freedom debates.',
    argueAndTeachPlaybook:
      'Have students translate any political slogan ("free markets," "freedom from hunger," "autonomous choice") into MacCallum’s X-from-Y-to-Z template—instantly exposing contested assumptions.',
    linkedConceptIds: ['berlin-value-pluralism', 'non-domination', 'harm-principle'],
    linkedSuiteIds: ['logic', 'recent-philosophy'],
    primarySource: 'Gerald C. MacCallum Jr., "Negative and Positive Freedom" (Philosophical Review, 1967)',
    recallAnchor: 'Single triadic concept: Agent X is free from Constraint Y to do/become Z.',
  },
  {
    id: 'berlin-value-pluralism',
    name: 'Berlin’s Value Pluralism & Anti-Monism',
    tier: 'Intermediate',
    subfield: SF.LIBERTY_LIB,
    definition:
      'Isaiah Berlin grounds his defense of negative liberty in objective value pluralism: ultimate human goods—such as liberty, equality, justice, mercy, and spontaneity—are genuinely plural, often irreconcilable, and admit no single harmonious ranking.',
    intuitiveAnalogy:
      'Choosing between spending Saturday supporting an injured friend or finishing an urgent civic duty is not a math error awaiting a master calculator; both goods are real, yet fulfilling one necessarily sacrifices part of the other.',
    mechanism:
      'Against the "Ionian fallacy" (the rationalist faith from Plato through Hegel and Marx that all true values fit like jigsaw pieces in one utopian harmony), Berlin insists collisions of values are permanent features of moral life, justifying wide negative liberty so individuals can navigate tragic trade-offs without tyrannical perfectionism.',
    nuanceAndEdgeCases:
      'Value pluralism is NOT subjectivism or relativism! Berlin insists goods like courage, freedom from torture, and fairness are objectively recognizable across cultures, even when they clash—and critics like John Gray argue pluralism actually undermines liberalism’s claim to universal priority for liberty over local traditional goods.',
    argueAndTeachPlaybook:
      'Make students contrast *value pluralism* (values clash objectively without a super-scale -> Berlin) with *relativism* ("anything goes by local taste") and *monism* (utilitarianism or Platonic harmony).',
    linkedConceptIds: ['maccallum-triadic-freedom', 'burdens-of-judgment', 'harm-principle'],
    linkedSuiteIds: ['axiology', 'ethics'],
    primarySource: 'Isaiah Berlin, "Two Concepts of Liberty" (1958) & "The Pursuit of the Ideal" (1988)',
    recallAnchor: 'Objective values inevitably collide without a utopian harmony -> justifies negative liberty.',
  },
  {
    id: 'burdens-of-judgment',
    name: 'Rawlsian Burdens of Judgment & Reasonable Pluralism',
    tier: 'Advanced',
    subfield: SF.LIBERTY_LIB,
    definition:
      'Rawls’s "burdens of judgment" explain why free exercise of human reason over time inevitably yields diverse, incompatible yet reasonable comprehensive religious, philosophical, and moral doctrines ("fact of reasonable pluralism").',
    intuitiveAnalogy:
      'Two skilled medical diagnosticians given the same complex chart still diverge rationally when evidence is ambiguous, criteria weight differs, and prior clinical experiences diverge—disagreement isn’t proof of stupidity or malice.',
    mechanism:
      'In Political Liberalism Lecture II, Rawls lists six sources of disagreement among reasonable persons: complex empirical evidence, differing weight assignments, conceptual vagueness, total life-experience differences, competing normative considerations, and hard institutional trade-offs. Recognizing these burdens induces citizens to accept toleration rather than coercing religious or metaphysical uniformity.',
    nuanceAndEdgeCases:
      'Notice the strict asymmetry: Rawls accepts *reasonable* pluralism (doctrines willing to propose and honor fair terms of cooperation), NOT *mere* pluralism (which includes white supremacist or theocratic doctrines seeking to dominate others). Furthermore, Rawls avoids declaring controversial doctrines "false"—using "epistemic abstinence" (Raz’s term) so political liberalism stands freestanding.',
    argueAndTeachPlaybook:
      'Show how the burdens of judgment forced Rawls to revise Part III of A Theory of Justice: in 1971 he assumed everyone in the well-ordered society shared a Kantian view of autonomy; in 1993 he realized free institutions themselves destroy that consensus.',
    linkedConceptIds: ['overlapping-consensus-public-reason', 'berlin-value-pluralism', 'justice-as-fairness'],
    linkedSuiteIds: ['epistemology', 'ethics'],
    primarySource: 'John Rawls, Political Liberalism (1993), Lecture II, §§2–3',
    recallAnchor: 'Free reason inevitably breeds reasonable disagreement without bad faith -> demands toleration.',
  },
  {
    id: 'overlapping-consensus-public-reason',
    name: 'Overlapping Consensus, Freestandingness & the Proviso',
    tier: 'Expert',
    subfield: SF.LIBERTY_LIB,
    definition:
      'In Rawls’s Political Liberalism, a freestanding political conception of justice achieves enduring stability when citizens endorse it from within their own diverse comprehensive doctrines (overlapping consensus) and argue constitutional essentials via public reason.',
    intuitiveAnalogy:
      'Like a shared fire-safety code for an apartment building endorsed independently by secular engineers, devout stewards of creation, and pragmatic insurers—each citing their deepest commitments, yet debating building rules in shared engineering terms.',
    mechanism:
      'Because a mere *modus vivendi* collapses whenever the balance of power shifts, stability *for the right reasons* requires citizens to treat political justice as a moral module supported from diverse worldviews. Under Rawls’s "wide view of public political culture" and its *proviso*, citizens may introduce comprehensive religious or philosophical reasons in public debate *provided* in due course they offer properly public political reasons.',
    nuanceAndEdgeCases:
      'Critics (Habermas, Sandel, Wolterstorff) press three piercing objections: (1) Can devout believers or utilitarians compartmentalize deepest truth behind public reason without asymmetry? (2) Doesn’t denying state appeal to comprehensive moral truth (e.g., Lincoln’s religious abolitionism) impoverish reform—which pushed Rawls to adopt the permissive *proviso*? (3) Doesn’t political liberalism smuggle in liberal exclusions disguised as "reasonableness"?',
    argueAndTeachPlaybook:
      'Drill the three exact stages of Political Liberalism: (1) Freestanding module -> (2) Overlapping consensus (moral stability) -> (3) Public reason with the proviso (civic legitimacy).',
    linkedConceptIds: ['burdens-of-judgment', 'justice-as-fairness', 'habermas-co-originality-discourse'],
    linkedSuiteIds: ['ethics', 'recent-philosophy'],
    primarySource: 'John Rawls, Political Liberalism (1993), Lectures IV & VI; "The Idea of Public Reason Revisited" (1997)',
    recallAnchor: 'Freestanding module + moral overlapping consensus + public reason proviso.',
  },
  {
    id: 'kymlicka-multicultural-citizenship',
    name: 'Kymlicka’s Multicultural Citizenship & Group-Differentiated Rights',
    tier: 'Intermediate',
    subfield: SF.LIBERTY_LIB,
    definition:
      'Will Kymlicka argues from within liberalism that genuine individual autonomy depends on access to a secure "societal culture," justifying group-differentiated rights (self-government, polyethnic accommodations, special representation) provided they protect external equality without internal oppression.',
    intuitiveAnalogy:
      'Providing wheelchairs or language translators is not violating equal treatment; similarly, protecting an indigenous community’s language and territory secures the cultural context of choice that majority citizens enjoy automatically.',
    mechanism:
      'Distinguishing national minorities (historically settled, self-governing societies incorporated into larger states) from polyethnic immigrant groups, Kymlicka draws a crucial boundary between *external protections* (defending a minority culture from majority economic/political outvoting—permissible) and *internal restrictions* (coercing group dissenters’ basic liberties—impermissible for liberals).',
    nuanceAndEdgeCases:
      'Brian Barry (Culture and Equality) charges that subsidizing cultures departs from liberal state neutrality and locks members into static identities, while feminist theorists like Susan Moller Okin warn that minority cultural protections frequently shield patriarchal family practices harmful to women and girls inside the group.',
    argueAndTeachPlaybook:
      'Always make students test any proposed cultural accommodation against Kymlicka’s crisp filter: Is it an *external protection* against majority assimilation, or an *internal restriction* overriding members’ basic exit and civil rights?',
    linkedConceptIds: ['justice-as-fairness', 'overlapping-consensus-public-reason', 'walzer-complex-equality'],
    linkedSuiteIds: ['social-philosophy', 'applied-philosophy'],
    primarySource: 'Will Kymlicka, Multicultural Citizenship: A Liberal Theory of Minority Rights (1995), Chs. 2–5',
    recallAnchor: 'External protections (against majority) = yes; internal restrictions (against dissenters) = no.',
  },

  // ==================== 4. Distributive Justice, Equality & Libertarianism (6) ====================
  {
    id: 'dworkin-equality-of-resources',
    name: 'Dworkin’s Equality of Resources, Envy Test & Auction',
    tier: 'Intermediate',
    subfield: SF.DISTRIBUTIVE,
    definition:
      'Ronald Dworkin defines distributive equality via an idealized equal-bidding auction on a desert island passing the "envy test" (no one prefers another’s bundle), paired with hypothetical insurance markets to compensate brute-luck handicaps while holding people responsible for chosen gambles and ambitions.',
    intuitiveAnalogy:
      'Shipwrecked passengers receive identical clamshells to bid on island tools and parcels until nobody envies a neighbor’s bundle, plus buy insurance from a common pool against unforeseen illness or low marketable talent.',
    mechanism:
      'Seeking an ambition-sensitive yet endowment-insensitive distribution, Dworkin rejects Equality of Welfare (which unfairly subsidizes "expensive tastes" like craving pre-phylloxera claret) and constructs his auction plus hypothetical handicap/skill insurance funded by progressive income tax.',
    nuanceAndEdgeCases:
      'G.A. Cohen pointed out that someone with an *unwanted* painful taste (e.g., genuine psychological depression without luxury goods) suffers brute bad luck rather than chosen expensive taste—shifting the cut from Dworkin’s resources-vs-welfare line to Cohen’s genuine-choice-vs-luck line.',
    argueAndTeachPlaybook:
      'Use Dworkin’s "expensive taste" example (champagne tastes vs. modest preferences) to show why pure welfare equality fails, then bring in Cohen’s counter-move ("what if you didn’t choose your expensive taste?").',
    linkedConceptIds: ['cohen-luck-egalitarianism', 'justice-as-fairness', 'entitlement-theory'],
    linkedSuiteIds: ['axiology', 'applied-philosophy'],
    primarySource: 'Ronald Dworkin, "What Is Equality? Parts 1 & 2" (1981) / Sovereign Virtue (2000), Chs. 1–2',
    recallAnchor: 'Envy test + clamshell auction + hypothetical insurance = endowment-insensitive, ambition-sensitive.',
  },
  {
    id: 'cohen-luck-egalitarianism',
    name: 'Cohen’s Luck Egalitarianism & Currency of Justice',
    tier: 'Advanced',
    subfield: SF.DISTRIBUTIVE,
    definition:
      'G.A. Cohen refines egalitarianism to the principle that inequality is unjust unless it reflects citizens’ genuine, responsible voluntary choices rather than unchosen brute luck—proposing "equal access to advantage" (combining resources and welfare).',
    intuitiveAnalogy:
      'Two hikers start with identical boots and paths: if one slips because of a hidden rockfall (brute luck), society shares the medical cost; if one deliberately sells their boots for fireworks (option luck), resulting sore feet aren’t an injustice.',
    mechanism:
      'Rejecting both pure welfarism and Dworkin’s strict resourcism, Cohen’s "equal access to advantage" compensates involuntary deficits in welfare (such as unchosen chronic pain or involuntary cravings) alongside resource deficits, placing the fundamental normative cut squarely between *choice* and *luck*.',
    nuanceAndEdgeCases:
      'Elizabeth Anderson’s blistering critique ("What Is the Point of Equality?", 1999) exposes two lethal flaws in luck egalitarianism: (1) *harshness*—abandoning uninsured reckless motorcyclists to die by the roadside; and (2) *paternalistic intrusion*—forcing citizens to undergo humiliating state audits proving their poverty came from "inferior talent" rather than laziness.',
    argueAndTeachPlaybook:
      'Present luck egalitarianism as the dialectical bridge between Rawls/Dworkin and relational equality: it captured anti-arbitrariness so purely that its counterintuitive cruelty forced Anderson’s relational turn.',
    linkedConceptIds: ['dworkin-equality-of-resources', 'anderson-democratic-equality', 'cohen-incentives-ethos'],
    linkedSuiteIds: ['ethics', 'axiology'],
    primarySource: 'G.A. Cohen, "On the Currency of Egalitarian Justice" (Ethics, 1989)',
    recallAnchor: 'Equal access to advantage; cut lies between genuine choice and brute luck.',
  },
  {
    id: 'cohen-incentives-ethos',
    name: 'Cohen’s Incentives Critique & Personal Egalitarian Ethos',
    tier: 'Expert',
    subfield: SF.DISTRIBUTIVE,
    definition:
      'G.A. Cohen challenges Rawls’s Difference Principle internally, arguing that if talented earners genuinely endorse the Difference Principle, they wouldn’t demand huge unequal pay incentives to work hard—so a truly just society requires an egalitarian personal ethos, not just coercive basic-structure rules.',
    intuitiveAnalogy:
      'A kidnapper claiming "paying me ransom makes the hostage better off than shooting them" mimics talented high earners threatening to withhold effort unless taxed lightly: the inequality isn’t a technical law of nature, it’s caused by their selfish bargaining choices.',
    mechanism:
      'Against Rawls’s claim that justice applies strictly to the coercive "basic structure" ("the personal is not the political" in distributive economics), Cohen tests the Difference Principle with the "interpersonal test": talented earners cannot sincerely justify their incentive inequality directly to the worst-off when asked why they refuse to work as hard at moderate pay.',
    nuanceAndEdgeCases:
      'Rawlsians (Estlund, Williams, Pogge) defend the basic-structure restriction via *legitimate prerogatives* (reasonable room for personal life/family partiality) and *publicity* (tax law can observe income publicly, whereas a state cannot verify whether a surgeon worked at 80% effort out of selfishness or fatigue).',
    argueAndTeachPlaybook:
      'Use Cohen’s slogan ("If you’re an egalitarian, how come you’re so rich?") and his kidnapper analogy to probe the boundary between institutional justice and individual moral virtue.',
    linkedConceptIds: ['justice-as-fairness', 'cohen-luck-egalitarianism', 'anderson-democratic-equality'],
    linkedSuiteIds: ['ethics', 'recent-philosophy'],
    primarySource: 'G.A. Cohen, "Where the Action Is: On the Site of Distributive Justice" (1997) & Rescuing Justice and Equality (2008), Chs. 1–3',
    recallAnchor: 'Justice requires an egalitarian personal ethos, not just basic-structure tax incentives.',
  },
  {
    id: 'anderson-democratic-equality',
    name: 'Anderson’s Democratic (Relational) Equality',
    tier: 'Advanced',
    subfield: SF.DISTRIBUTIVE,
    definition:
      'Elizabeth Anderson argues that the true aim of egalitarianism is not compensating cosmic bad luck in private fortunes, but abolishing social hierarchies of domination, stigma, and caste so all citizens relate as equals in a democratic community.',
    intuitiveAnalogy:
      'Equality isn’t about mailing "pity checks" from a Cosmic Insurance Bureau to people deemed ugly or untalented; it’s ensuring no citizen must bow, beg, or live as a second-class subordinate to another.',
    mechanism:
      'Replacing "distributive luck egalitarianism" with "democratic equality," Anderson integrates Sen’s capability thresholds: society guarantees every citizen the capabilities needed to avoid oppression and function as an equal human being, an equal participant in economic production, and an equal citizen—even if a motorcyclist foolishly forgot their helmet.',
    nuanceAndEdgeCases:
      'Luck egalitarians (Arneson, Knight) reply that democratic equality leaves unexplained why extreme brute-luck inequalities among *strangers on separate islands* who never interact hierarchically still seem unjust, and quietly smuggles responsibility back in when allocating scarce resources.',
    argueAndTeachPlaybook:
      'Contrast the two diagnostic questions side by side: Luck egalitarianism asks "Who caused your low score—luck or choice?"; Relational equality asks "Does this distribution create masters and inferiors?"',
    linkedConceptIds: ['cohen-luck-egalitarianism', 'capabilities-approach', 'non-domination'],
    linkedSuiteIds: ['social-philosophy', 'ethics'],
    primarySource: 'Elizabeth Anderson, "What Is the Point of Equality?" (Ethics, 1999)',
    recallAnchor: 'End social hierarchy and secure democratic standing, rather than auditing cosmic luck.',
  },
  {
    id: 'walzer-complex-equality',
    name: 'Walzer’s Spheres of Justice & Complex Equality',
    tier: 'Intermediate',
    subfield: SF.DISTRIBUTIVE,
    definition:
      'Michael Walzer contends that distributive justice is pluralistic and culturally interpretive: different social goods belong to autonomous "spheres" with distinct distributive criteria, and injustice ("tyranny") arises when monopoly in one sphere converts into dominance across others.',
    intuitiveAnalogy:
      'Winning the Olympic 100-meter sprint legitimately wins you a gold medal, NOT extra hospital blood, higher court credibility, or ten extra votes at the ballot box.',
    mechanism:
      'Unlike Rawls’s universal primary goods or simple egalitarian leveling, "complex equality" allows wide inequalities *within* specific spheres (genius in medicine, skill in entrepreneurship, charm in love) so long as strict institutional blockages prevent money or political office from purchasing across boundaries.',
    nuanceAndEdgeCases:
      'Universalists (Dworkin, Brian Barry) object that relying on "shared local social meanings" makes Walzer helpless when a society’s own traditional meanings are caste-based or patriarchal—can you critique a hierarchical caste system purely from inside its own dominant meanings without universal human rights?',
    argueAndTeachPlaybook:
      'Ask students to list "blocked exchanges" in modern law (you can’t buy votes, verdicts, military exemptions, or kidneys) as real-world evidence for Walzer’s spheres.',
    linkedConceptIds: ['justice-as-fairness', 'kymlicka-multicultural-citizenship', 'anderson-democratic-equality'],
    linkedSuiteIds: ['social-philosophy', 'applied-philosophy'],
    primarySource: 'Michael Walzer, Spheres of Justice: A Defense of Pluralism and Equality (1983), Chs. 1 & 4',
    recallAnchor: 'Prevent sphere-crossing dominance ("tyranny"), rather than flattening every sphere.',
  },
  {
    id: 'parfit-prioritarianism-levelling',
    name: 'Parfit’s Prioritarianism & Levelling Down Objection',
    tier: 'Expert',
    subfield: SF.DISTRIBUTIVE,
    definition:
      'Derek Parfit separates *telic egalitarianism* (inequality is intrinsically bad) from *prioritarianism* (benefiting the worse off matters more because their absolute level is low), exposing telic egalitarianism’s commitment to the Levelling Down Objection.',
    intuitiveAnalogy:
      'If half the world is blind and half sighted, blinding all the sighted achieves perfect equality: telic egalitarianism must claim this destruction is "in one respect better," whereas prioritarianism sees it as purely worse.',
    mechanism:
      'For telic egalitarians, comparative gaps themselves carry negative intrinsic value—implying that destroying the higher-off group’s welfare without helping anyone below is good in at least one respect (equality). Prioritarians avoid this entirely by weighting marginal gains higher when absolute well-being is lower, independent of anyone else’s holdings.',
    nuanceAndEdgeCases:
      'Egalitarian defenders (Temkin, O’Neill) distinguish *bad in one respect* from *all-things-considered good*, arguing egalitarianism is pluralist and never recommends blinding anyone—or adopt *deontic/relational* egalitarianism, which condemns unequal *relations* rather than disembodied statistical gaps.',
    argueAndTeachPlaybook:
      'This is a precision scalpels-only distinction: teach the exact difference between "relativity" (how you compare to others = Equality) and "diminishing moral weight with altitude" (how low your absolute floor is = Priority).',
    linkedConceptIds: ['anderson-democratic-equality', 'cohen-luck-egalitarianism', 'justice-as-fairness'],
    linkedSuiteIds: ['axiology', 'recent-philosophy'],
    primarySource: 'Derek Parfit, "Equality and Priority" (Ratio, 1997)',
    recallAnchor: 'Priority tracks absolute floor without comparative envy; avoids Levelling Down.',
  },

  // ==================== 5. Critical Theory, Marxism & Hegelian Recognition (6) ====================
  {
    id: 'hegel-sittlichkeit-civil-society',
    name: 'Hegel’s Sittlichkeit, Civil Society & Rational State',
    tier: 'Intermediate',
    subfield: SF.CRITICAL_MARX,
    definition:
      'In Elements of the Philosophy of Right, Hegel argues that true concrete freedom is realized neither in isolated property claims nor abstract subjective conscience, but in Ethical Life (Sittlichkeit)—progressing through Family, Civil Society, and the Constitutional State.',
    intuitiveAnalogy:
      'Just as a musician achieves real expressive freedom not outside scales and orchestras, but by mastering and participating in shared musical institutions that make symphonies possible.',
    mechanism:
      'Recognizing that modern market Civil Society ("system of needs") inevitably generates extreme wealth polarization and an alienated "rabble" (Pöbel), Hegel introduces public authorities and guild-like Corporations to mediate private egoism into universal ethical solidarity within a constitutional state.',
    nuanceAndEdgeCases:
      'Karl Marx flipped Hegel upside down in 1843: whereas Hegel treated the bureaucracy and constitutional state as the impartial universal mediator above selfish civil society, Marx argued the state is actually an ideological mask serving civil society’s propertied bourgeois class.',
    argueAndTeachPlaybook:
      'Map Hegel’s three-tier institutional ladder—Family (altruistic unity) -> Civil Society (market differentiation & poverty crisis) -> State (mediated rational freedom)—as the bridge between Kant and Marx.',
    linkedConceptIds: ['gramsci-cultural-hegemony', 'general-will', 'habermas-co-originality-discourse'],
    linkedSuiteIds: ['western-philosophy', 'social-philosophy'],
    primarySource: 'G.W.F. Hegel, Elements of the Philosophy of Right (1820), §§142–260',
    recallAnchor: 'Concrete freedom dwells in mediated institutions (Family -> Civil Society -> State).',
  },
  {
    id: 'gramsci-cultural-hegemony',
    name: 'Gramsci’s Cultural Hegemony & War of Position',
    tier: 'Intermediate',
    subfield: SF.CRITICAL_MARX,
    definition:
      'Antonio Gramsci explains capitalist durability through "hegemony"—consent engineered across civil society’s schools, churches, media, and intellectual networks—requiring emancipatory movements to wage a patient cultural "war of position" rather than relying solely on sudden state insurrection.',
    intuitiveAnalogy:
      'In Tsarist Russia (all outer fortress, thin civil society), storming the Winter Palace could topple the regime in a week ("war of maneuver"); in Western democracies, civil society acts like deep concrete trenches behind the state that absorb shocks unless won over first.',
    mechanism:
      'Rejecting rigid economic determinism ("vulgar Marxism"), Gramsci splits the superstructure into political society (coercive state, police) and civil society (consent-generating cultural institutions). "Organic intellectuals" articulate new common sense ("good sense") to build an alternative historical bloc.',
    nuanceAndEdgeCases:
      'Post-Marxists (Laclau and Mouffe) radicalized Gramsci by dropping economic class as the guaranteed core of every hegemonic bloc, turning hegemony into open-ended political articulation across diverse democratic struggles (gender, ecology, race, labor).',
    argueAndTeachPlaybook:
      'Compare Gramsci with Marx’s 1859 Preface: Marx focused on productive forces bursting relations of production; Gramsci explains why crises *don’t* automatically cause revolutions when hegemonic common sense holds.',
    linkedConceptIds: ['hegel-sittlichkeit-civil-society', 'mouffe-agonistic-pluralism', 'mills-racial-contract-pol'],
    linkedSuiteIds: ['social-philosophy', 'philosophical-schools'],
    primarySource: 'Antonio Gramsci, Selections from the Prison Notebooks (written 1929–1935), "State and Civil Society"',
    recallAnchor: 'Power = Coercion (state) + Consent (civil society hegemony); War of Position vs. Maneuver.',
  },
  {
    id: 'arendt-vita-activa-natality',
    name: 'Arendt’s Action, Plurality, Natality & Right to Have Rights',
    tier: 'Advanced',
    subfield: SF.CRITICAL_MARX,
    definition:
      'Hannah Arendt defines authentic politics as "action" in concert among plural equals—rooted in human natality (capacity to begin anew)—while warning in The Origins of Totalitarianism that statelessness strips people of the "right to have rights."',
    intuitiveAnalogy:
      'Labor is washing dishes every day just to stay alive; Work is building a wooden table that outlasts you; Action is stepping into a public square with strangers where unpredictable speech starts a movement nobody could script beforehand.',
    mechanism:
      'Distinguishing Labor (biological survival), Work (instrumental fabrication), and Action (speech and deeds in a web of human plurality), Arendt holds that genuine *power* arises whenever people act together and vanishes the moment they disperse—contrasted sharply with *violence* (an instrumental tool that can destroy power but never create it).',
    nuanceAndEdgeCases:
      'Arendt fiercely criticized abstract "human rights" declarations for failing the moment stateless refugees lost a political community to guarantee them ("the right to have rights"). Critics (Rancière, Benhabib) push back on her rigid separation of "the social" (poverty, economics) from "the political" as obscuring economic class domination.',
    argueAndTeachPlaybook:
      'Test students with Arendt’s counterintuitive reversal: a tyrant using secret police holds maximum *violence* and minimum *power* (isolated dependence), whereas unarmed citizens linking arms hold immense *power*.',
    linkedConceptIds: ['habermas-co-originality-discourse', 'constant-ancients-vs-moderns', 'schmitt-sovereign-exception'],
    linkedSuiteIds: ['phenomenology', 'social-philosophy'],
    primarySource: 'Hannah Arendt, The Human Condition (1958), Chs. I & V; The Origins of Totalitarianism (1951), Ch. 9',
    recallAnchor: 'Power = acting in concert (plurality/natality); statelessness exposes "right to have rights."',
  },
  {
    id: 'habermas-co-originality-discourse',
    name: 'Habermas’s Deliberative Democracy & Co-Originality',
    tier: 'Advanced',
    subfield: SF.CRITICAL_MARX,
    definition:
      'Jürgen Habermas anchors democratic legitimacy in the Discourse Principle (norms are valid only if all possibly affected could assent in rational discourse), reconciling individual human rights and popular sovereignty as mutually co-original.',
    intuitiveAnalogy:
      'Like the rules of fair chess and the players’ mutual agreement to play: you cannot have a fair match without rules protecting each player’s moves, yet the rules only gain authority through players’ free mutual enactment.',
    mechanism:
      'In Between Facts and Norms, Habermas models a "two-track" deliberative democracy: an unstructured public sphere (civil society, journalism, protest) discovers and frames social problems, feeding communicative power through parliamentary/legal procedures into administrative law.',
    nuanceAndEdgeCases:
      'In his famous 1995 debate with Rawls, Habermas charged that Rawls’s Original Position monologically pre-decides basic justice principles for citizens behind a veil before real citizens ever deliberate. Rawls replied that Habermas smuggles comprehensive idealizations of communicative reason into democratic procedures.',
    argueAndTeachPlaybook:
      'Stage the 1995 Rawls vs. Habermas exchange cleanly: Rawls fears deliberative procedure without substantive constraints; Habermas fears philosopher-crafted principles dictating bounds to live citizens.',
    linkedConceptIds: ['overlapping-consensus-public-reason', 'arendt-vita-activa-natality', 'mouffe-agonistic-pluralism'],
    linkedSuiteIds: ['recent-philosophy', 'epistemology'],
    primarySource: 'Jürgen Habermas, Between Facts and Norms (1992/1996), Chs. 3 & 7; "Reconciliation through the Public Use of Reason" (1995)',
    recallAnchor: 'Private rights and public sovereignty co-constitute each other via rational public discourse.',
  },
  {
    id: 'schmitt-sovereign-exception',
    name: 'Schmitt’s Friend-Enemy Criterion & Sovereign Exception',
    tier: 'Expert',
    subfield: SF.CRITICAL_MARX,
    definition:
      'Carl Schmitt defines the essence of "the political" by the existential distinction between friend and enemy, and locates true sovereignty in whoever holds concrete authority to suspend constitutional norms in a state of exception.',
    intuitiveAnalogy:
      'A peacetime building code works neatly until an earthquake cracks the foundation; whoever actually commands emergency evacuations and tears up blueprints during the quake reveals who really rules.',
    mechanism:
      'Attacking Weimar liberal parliamentarism and Hans Kelsen’s pure legal normativism, Schmitt argues norms cannot apply themselves in a vacuum—a sovereign existential decision must secure the normal situation before statutes can operate, and a depoliticized global economy cannot abolish mortal political enmity.',
    nuanceAndEdgeCases:
      'Schmitt’s historical alignment with Nazism makes him morally notorious, yet contemporary democratic theorists (Giorgio Agamben, Chantal Mouffe) engage his diagnosis closely: Agamben warns normalized "states of exception" turn constitutional democracies into permanent emergency camps, while Mouffe extracts his critique of consensus without his homogeneous ethnonationalism.',
    argueAndTeachPlaybook:
      'Show why Schmitt targets liberalism’s weakest spot: if a constitution contains its own emergency suspension clause (Article 48), who decides when the emergency exists—law or sovereign decision?',
    linkedConceptIds: ['bodin-indivisible-sovereignty', 'mouffe-agonistic-pluralism', 'habermas-co-originality-discourse'],
    linkedSuiteIds: ['applied-philosophy', 'recent-philosophy'],
    primarySource: 'Carl Schmitt, Political Theology (1922) & The Concept of the Political (1932)',
    recallAnchor: 'Sovereign decides on the exception; the political rests on existential friend-enemy grouping.',
  },
  {
    id: 'mouffe-agonistic-pluralism',
    name: 'Mouffe’s Agonistic Pluralism vs. Deliberative Consensus',
    tier: 'Advanced',
    subfield: SF.CRITICAL_MARX,
    definition:
      'Chantal Mouffe argues that trying to purge passion and conflict from politics through neutral rational consensus (Rawls/Habermas) drives alienated groups toward toxic extremism; healthy democracy instead channels antagonism into "agonistic" struggle among legitimate adversaries.',
    intuitiveAnalogy:
      'If a referee declares every rivalry "irrational," passionate fans take fights into the parking lot; a vibrant stadium sets clear boundary rules so fierce opponents compete fiercely without wanting to annihilate each other.',
    mechanism:
      'Adapting Schmitt’s us/them thesis for radical democracy, Mouffe distinguishes *antagonism* (mortal enemies sharing no symbolic space) from *agonism* (adversaries who conflict fiercely over hegemonic meanings while sharing adherence to liberty and equality). Politics requires partisan passion, not technocratic moderation.',
    nuanceAndEdgeCases:
      'Deliberative democrats reply that Mouffe’s "shared symbolic adherence to liberty and equality" already functions as a substantive minimal consensus—re-entering the very Rawlsian/Habermasian consensus space she claims to reject, while leaving unclear how agonism stops anti-democratic fascists from exploiting the arena.',
    argueAndTeachPlaybook:
      'Draw the 3-way spectrum on the board: Habermas/Rawls (rational consensus) <-> Mouffe (agonistic adversaries) <-> Schmitt (mortal enemies).',
    linkedConceptIds: ['schmitt-sovereign-exception', 'habermas-co-originality-discourse', 'gramsci-cultural-hegemony'],
    linkedSuiteIds: ['social-philosophy', 'recent-philosophy'],
    primarySource: 'Chantal Mouffe, The Democratic Paradox (2000) & Agonistics: Thinking the World Politically (2013)',
    recallAnchor: 'Sublimate mortal enemies into legitimate democratic adversaries rather than seeking neutral consensus.',
  },

  // ==================== 6. Democracy, Constitutionalism & Public Choice (6) ====================
  {
    id: 'arrow-impossibility-condorcet',
    name: 'Arrow’s Impossibility Theorem & Condorcet Cycles',
    tier: 'Advanced',
    subfield: SF.DEMOCRACY_LAW,
    definition:
      'Kenneth Arrow proved that when voters rank three or more alternatives, no ranked-choice aggregation rule can simultaneously satisfy Unrestricted Domain, Weak Pareto, Independence of Irrelevant Alternatives (IIA), and Non-Dictatorship without risking preference cycles.',
    intuitiveAnalogy:
      'Three friends vote on pizza, sushi, or tacos: Pizza beats Sushi 2–1, Sushi beats Tacos 2–1, and Tacos beats Pizza 2–1—each individual has perfectly transitive tastes, yet the group’s majority preference chases its tail in a circle.',
    mechanism:
      'Generalizing the Condorcet voting paradox (intransitive collective cycles from transitive individual rankings), Arrow’s theorem shakes populist claims that "the will of the people" exists uniquely prior to agenda-setting—since changing the order of pairwise votes or introducing a third spoiler alters who wins.',
    nuanceAndEdgeCases:
      'Arrow’s theorem applies specifically to *ordinal* rankings without interpersonal cardinal utility comparisons or domain restrictions (like Black’s single-peaked preferences). William Riker inferred extreme skepticism toward populist democracy, whereas Amartya Sen showed expanding the informational base beyond bare ordinal rankings escapes impossibility.',
    argueAndTeachPlaybook:
      'Teach Arrow’s 4 conditions cleanly—especially Independence of Irrelevant Alternatives (IIA): ranking A vs. B shouldn’t flip merely because someone changed how they feel about irrelevant candidate C.',
    linkedConceptIds: ['general-will', 'estlund-epistemic-democracy', 'deliberative-systems-democracy'],
    linkedSuiteIds: ['logic', 'philosophy-of-science'],
    primarySource: 'Kenneth J. Arrow, Social Choice and Individual Values (1951/1963); Condorcet (1785)',
    recallAnchor: 'No ordinal rank-voting system satisfies Unanimity, Unrestricted Domain, IIA, and Non-Dictatorship.',
  },
  {
    id: 'estlund-epistemic-democracy',
    name: 'Estlund’s Epistemic Proceduralism vs. Epistocracy',
    tier: 'Advanced',
    subfield: SF.DEMOCRACY_LAW,
    definition:
      'David Estlund argues that democratic authority relies neither on pure procedural fairness (coin-flip equality) nor on rule by the wise (epistocracy), but on "epistemic proceduralism": procedures justified to all qualified viewpoints that outperform random choice without empowering contested experts.',
    intuitiveAnalogy:
      'Like a jury trial: we don’t just flip a coin (pure proceduralism) nor hand verdicts to self-appointed philosopher-judges (epistocracy); we rely on a fair procedure whose epistemic accuracy exceeds chance and commands public legitimacy.',
    mechanism:
      'Against Jason Brennan’s epistocratic proposal (weighting votes by political knowledge tests), Estlund raises the "demographic objection": any workable voter-competence exam inevitably correlates with race, class, or ideology in ways reasonable citizens can reject under the Qualified Acceptability Requirement.',
    nuanceAndEdgeCases:
      'Hélène Landemore pushes further toward epistemic democracy via the "Diversity Trumps Ability Theorem" (Hong & Page), arguing cognitive diversity in open citizen assemblies outperforms narrow homogenous expert panels. Brennan counters that actual electorates exhibit systematic bias below 50%, inverting Condorcet’s Jury Theorem toward error.',
    argueAndTeachPlaybook:
      'Walk students through Estlund’s "Queen for a Day" test against pure proceduralism: if fairness were all that mattered, flipping a coin between candidates would be just as legitimate as voting—proving epistemic quality matters too.',
    linkedConceptIds: ['plato-philosopher-rule', 'arrow-impossibility-condorcet', 'deliberative-systems-democracy'],
    linkedSuiteIds: ['epistemology', 'emerging-philosophy'],
    primarySource: 'David Estlund, Democratic Authority: A Philosophical Framework (2008), Chs. 1, 6, 11',
    recallAnchor: 'Better than coin-flipping epistemically, yet avoids epistocracy’s demographic bias objection.',
  },
  {
    id: 'waldron-judicial-review-critique',
    name: 'Waldron’s Democratic Case Against Strong Judicial Review',
    tier: 'Intermediate',
    subfield: SF.DEMOCRACY_LAW,
    definition:
      'Jeremy Waldron contends that in reasonably functioning democracies with non-dysfunctional legislatures, strong judicial review—empowering unelected judges to strike down statutes—is both outcome-dubious and procedurally disrespectful of equal citizens’ right to participate.',
    intuitiveAnalogy:
      'When two neighbors disagree earnestly on fairness, locking the decision inside a nine-member legal club whose members vote 5–4 using abstract text isn’t escaping majority voting—it’s just shrinking the electorate from millions down to nine.',
    mechanism:
      'Assuming four preconditions (democratic institutions in good working order, independent non-corrupt judiciary, broad commitment to rights, and persistent good-faith disagreement *about* what rights mean), Waldron argues courts still settle ties by majority vote among nine judges, while turning moral rights debates into technical precedent-hunting.',
    nuanceAndEdgeCases:
      'Dworkin, Pettit, and John Hart Ely counter Waldron on two crucial points: (1) minority-rights exclusions (gerrymandering, racial disenfranchisement) violate Waldron’s own first precondition ("working democratic institutions"), and (2) courts force principled individualized justification to minorities outvoted in legislatures.',
    argueAndTeachPlaybook:
      'Always emphasize Waldron’s *conditional* thesis: he does NOT oppose judicial review in corrupt authoritarian regimes or weak democracies; his target is strong-form strike-down power inside healthy democracies.',
    linkedConceptIds: ['contestatory-democracy', 'sunstein-incompletely-theorized', 'habermas-co-originality-discourse'],
    linkedSuiteIds: ['applied-philosophy', 'ethics'],
    primarySource: 'Jeremy Waldron, "The Core of the Case Against Judicial Review" (Yale Law Journal, 2006)',
    recallAnchor: 'Rights disagreements settled by 5–4 judicial votes disrespect citizens’ equal "right of rights."',
  },
  {
    id: 'sunstein-incompletely-theorized',
    name: 'Sunstein’s Incompletely Theorized Agreements',
    tier: 'Intermediate',
    subfield: SF.DEMOCRACY_LAW,
    definition:
      'Cass Sunstein observes that pluralistic legal and political institutions preserve social stability not by reaching Rawlsian deep theory, but through "incompletely theorized agreements" on concrete particular outcomes or mid-level rules despite profound disagreement over high-level foundations.',
    intuitiveAnalogy:
      'A Christian natural-law jurist, a rule-utilitarian, and a pragmatic libertarian on the same bench agree 9–0 to protect endangered wetlands or outlaw racial redlining, while completely disagreeing *why* deep down.',
    mechanism:
      'By deciding cases via low-level analogies and narrow rulings rather than grand constitutional philosophies, courts and legislatures lower decision costs, respect ongoing moral evolution, and avoid humiliating citizens whose foundational metaphysical beliefs lose.',
    nuanceAndEdgeCases:
      'Sunstein carefully notes this is NOT a universal ban on high theory: sometimes entrenched injustice (such as overturning *Plessy v. Ferguson* in *Brown*) requires bold, deeply theorized constitutional principles rather than minimalist incrementalism.',
    argueAndTeachPlaybook:
      'Compare Sunstein directly to Rawls’s Overlapping Consensus: Rawls seeks moral consensus on a freestanding *theory* of basic justice; Sunstein shows law routinely succeeds with convergence only on narrow *particulars* without even agreeing on mid-level theory.',
    linkedConceptIds: ['overlapping-consensus-public-reason', 'waldron-judicial-review-critique', 'burdens-of-judgment'],
    linkedSuiteIds: ['applied-philosophy', 'recent-philosophy'],
    primarySource: 'Cass R. Sunstein, Legal Reasoning and Political Conflict (1996), Ch. 2',
    recallAnchor: 'Pluralists converge on concrete cases and narrow rules without resolving deep high theory.',
  },
  {
    id: 'deliberative-systems-democracy',
    name: 'Deliberative Systems & Mini-Publics',
    tier: 'Intermediate',
    subfield: SF.DEMOCRACY_LAW,
    definition:
      'The "systemic turn" in deliberative democracy evaluates deliberation across an entire ecological division of labor—parliaments, citizens’ assemblies (mini-publics), social movements, media, and everyday talk—rather than demanding that every single forum mirror an ideal seminar.',
    intuitiveAnalogy:
      'An ecosystem doesn’t ask every bird and fungus to perform photosynthesis; specialized components—noisy street protests raising alarm, impartial citizen juries weighing trade-offs, legislatures passing statutes—jointly fulfill democratic deliberation.',
    mechanism:
      'Addressing criticisms that idealized deliberative forums exclude disruptive protest or fail at national scale, Mansbridge, Dryzek, and Parkinson define a deliberative system across three functions: *epistemic* (truth/fact-checking), *ethical* (mutual respect), and *democratic* (inclusive participation). Sortition-based mini-publics inject representative, non-partisan judgment.',
    nuanceAndEdgeCases:
      'Cristina Lafont (Democracy Without Shortcuts, 2020) warns sharply against handing binding lawmaking power to unelected sortition mini-publics: if ordinary non-selected citizens must blindly defer to a statistical sample, democratic self-authorship collapses into a well-meaning shortcut.',
    argueAndTeachPlaybook:
      'Bring in Lafont’s "no shortcuts" challenge: should citizen assemblies advise public debate (enriching the system) or bypass mass electorate consent?',
    linkedConceptIds: ['habermas-co-originality-discourse', 'estlund-epistemic-democracy', 'mouffe-agonistic-pluralism'],
    linkedSuiteIds: ['social-philosophy', 'emerging-philosophy'],
    primarySource: 'Jane Mansbridge et al., "A Systemic Approach to Deliberative Democracy" (2012); Cristina Lafont (2020)',
    recallAnchor: 'Division of deliberative labor across protests, mini-publics, and legislatures; Lafont’s shortcut warning.',
  },
  {
    id: 'civil-disobedience-justification',
    name: 'Rawlsian Civil Disobedience vs. Uncivil Resistance',
    tier: 'Basic',
    subfield: SF.DEMOCRACY_LAW,
    definition:
      'John Rawls defines civil disobedience narrowly as a public, nonviolent, conscientious yet political act contrary to law usually done to bring about a change in laws or policies, appealing to the shared sense of justice and accepting legal penalty.',
    intuitiveAnalogy:
      'Like Martin Luther King Jr.’s Birmingham sit-ins: breaking an unjust segregation ordinance openly in daylight and accepting arrest to appeal directly to the community’s constitutional conscience—contrasted with covert sabotage.',
    mechanism:
      'Positioned inside "nearly just" democratic societies after legal channels fail, Rawlsian civil disobedience stays within the bounds of *fidelity to law* (shown by openness and willingness to accept punishment) to reassure fellow citizens that disobedience is principled rather than revolutionary or self-serving.',
    nuanceAndEdgeCases:
      'Contemporary theorists (Candice Delmas, *A Duty to Resist*, 2018; Robin Celikates; Tommie Shelby) show Rawls’s neat criteria fail under severely unjust or non-ideal regimes where open nonviolent appeals meet lethal state repression—defending *uncivil disobedience* (whistleblowing leaks like Snowden, covert sanctuary aid, disruptive blockades) when fidelity to an unjust order isn’t owed.',
    argueAndTeachPlaybook:
      'Contrast Thoreau’s individualistic conscientious refusal ("staying clean of complicity") vs. Rawls’s communicative political civil disobedience vs. Delmas’s principled uncivil resistance.',
    linkedConceptIds: ['justice-as-fairness', 'simmons-philosophical-anarchism', 'mills-racial-contract-pol'],
    linkedSuiteIds: ['applied-philosophy', 'ethics'],
    primarySource: 'John Rawls, A Theory of Justice (1971), §§55–59; Martin Luther King Jr. (1963); Candice Delmas (2018)',
    recallAnchor: 'Rawls: public, nonviolent, penalty-accepting appeal to fidelity to law vs. Delmas’s uncivil resistance.',
  },

  // ==================== 7. Global Justice, Borders & Historical Rectification (6) ====================
  {
    id: 'kant-cosmopolitan-perpetual-peace',
    name: 'Kant’s Three Definitive Articles & Cosmopolitan Right',
    tier: 'Basic',
    subfield: SF.GLOBAL_HIST,
    definition:
      'In Toward Perpetual Peace (1795), Immanuel Kant outlines three structural pillars for lasting peace: republican domestic constitutions, a voluntary pacific federation of free states (rather than a coercive world despotism), and universal Cosmopolitan Right limited to peaceful hospitality.',
    intuitiveAnalogy:
      'Three interlocking legs of a stool: peaceful accountability inside each republic, a cooperative league among states, and basic travel courtesy on a shared spherical Earth—remove any leg and war returns.',
    mechanism:
      'Rejecting both Grotius/Vattel’s permissive "right to go to war" and a single world super-state (which Kant fears would become "soulless despotism"), Kant argues trade, republican citizen consent against war-taxes, and spherical geographic proximity force humanity from a lawless state of nature into legal federation.',
    nuanceAndEdgeCases:
      'Notice the narrow technical edge of Cosmopolitan Right: Kant fiercely denounces European colonial invasions of the Americas, Africa, and Asia as violations of hospitality—making clear that the right to *visit* (offer commerce/communication) entails zero right to conquer, settle uninvited, or plunder.',
    argueAndTeachPlaybook:
      'Use Kant’s rejection of a world state ("soulless despotism") as the direct inspiration for Rawls’s *The Law of Peoples*—and contrast both with contemporary cosmopolitan world-governance proposals.',
    linkedConceptIds: ['rawls-law-of-peoples', 'pogge-cosmopolitan-institutional', 'carens-open-borders-vs-miller'],
    linkedSuiteIds: ['western-philosophy', 'applied-philosophy'],
    primarySource: 'Immanuel Kant, Toward Perpetual Peace (1795), Section II, Definitive Articles 1–3',
    recallAnchor: 'Republican constitutions + voluntary pacific federation + hospitality-only cosmopolitan right.',
  },
  {
    id: 'rawls-law-of-peoples',
    name: 'Rawls’s Law of Peoples & Duty of Assistance',
    tier: 'Advanced',
    subfield: SF.GLOBAL_HIST,
    definition:
      'In The Law of Peoples (1999), John Rawls applies a two-stage Original Position to international relations among liberal and non-liberal "decent hierarchical peoples," replacing a global Difference Principle with a bounded Duty of Assistance toward "burdened societies."',
    intuitiveAnalogy:
      'Neighboring families agree to help any household hit by fire until it stands back on its feet with a working kitchen, without merging every household’s ongoing savings accounts into one permanent global pot.',
    mechanism:
      'To respect collective self-determination and international toleration without imposing liberal egalitarianism militarily, Rawls stops global redistribution once a society builds decent institutions securing basic human rights—treating political culture, not natural resource poverty, as the chief driver of national prosperity.',
    nuanceAndEdgeCases:
      'Cosmopolitans (Beitz, Pogge, Moellendorf) dismantle Rawls’s model at its core: (1) Why apply the Original Position to *peoples/states* rather than global *individuals* behind one veil? (2) Rawls treats domestic political cultures as isolated causes of poverty, ignoring how global trade, colonial extraction, and debt regimes jointly impoverish "burdened" states.',
    argueAndTeachPlaybook:
      'Ask students: Why did Rawls insist on the Difference Principle inside a nation yet refuse it across borders? Show how his answers hinge on collective responsibility and fear of cultural imperialism.',
    linkedConceptIds: ['kant-cosmopolitan-perpetual-peace', 'pogge-cosmopolitan-institutional', 'nagel-statist-coercion'],
    linkedSuiteIds: ['ethics', 'recent-philosophy'],
    primarySource: 'John Rawls, The Law of Peoples (1999), §§1–16',
    recallAnchor: 'Two-stage OP among peoples -> bounded Duty of Assistance, NOT global Difference Principle.',
  },
  {
    id: 'pogge-cosmopolitan-institutional',
    name: 'Pogge’s Institutional Cosmopolitanism & Global Rules Critique',
    tier: 'Intermediate',
    subfield: SF.GLOBAL_HIST,
    definition:
      'Thomas Pogge argues that affluent nations actively harm the global poor by designing and enforcing transnational economic institutions—such as the international borrowing privilege, resource privilege, and TRIPS patent rules—creating a strict negative duty of institutional reform.',
    intuitiveAnalogy:
      'If two towns run a shared river lock that diverts clean water away from downstream farms while selling stolen downstream timber, helping downstream villagers isn’t "charitable generosity"—it’s stopping active theft.',
    mechanism:
      'By conferring the *international resource privilege* and *borrowing privilege* upon any junta that seizes power by force, wealthy democracies enrich kleptocrats and trap impoverished populations in debt. Pogge’s modest Global Resource Dividend (GRD) shifts global poverty from Singer’s positive duty of aid into a negative duty not to uphold harmful coercive institutions.',
    nuanceAndEdgeCases:
      'Critics (Mathias Risse, Alan Patten) argue Pogge relies on an ambiguous baseline of "no-harm"—did global capitalism *harm* poorer states relative to a hypothetical baseline without modern technology, or merely fail to share gains fairly enough?',
    argueAndTeachPlaybook:
      'Compare Pogge cleanly with Singer ("Famine, Affluence, and Morality"): Singer makes global poverty relief an *individual positive duty* of rescue; Pogge makes it a *structural negative duty* against institutional harm.',
    linkedConceptIds: ['rawls-law-of-peoples', 'nagel-statist-coercion', 'capabilities-approach'],
    linkedSuiteIds: ['applied-philosophy', 'social-philosophy'],
    primarySource: 'Thomas Pogge, World Poverty and Human Rights (2002), Introduction & Chs. 4, 6, 8',
    recallAnchor: 'Resource/borrowing privileges actively harm global poor -> negative duty to reform institutions.',
  },
  {
    id: 'nagel-statist-coercion',
    name: 'Nagel’s Statist Coercion Thesis vs. Cosmopolitanism',
    tier: 'Expert',
    subfield: SF.GLOBAL_HIST,
    definition:
      'Thomas Nagel’s "associative statism" argues that stringent demands of socioeconomic equality (like Rawls’s Difference Principle) apply only among co-citizens subjected to a shared sovereign state that coerces them *in their own name* and demands active compliance.',
    intuitiveAnalogy:
      'Strangers on passing ships owe each other basic emergency rescue (humanitarian duty), whereas crewmates locked into one legally binding ship contract under shared governance owe full fair distribution of shares and offices.',
    mechanism:
      'Unlike basic humanitarian duties against starvation and torture—which bind universally—egalitarian distributive justice is triggered specifically by the dual relationship of sovereign coercion plus purported *authorship* ("laws enacted in our name"), which international treaties and markets supposedly lack.',
    nuanceAndEdgeCases:
      'Cosmopolitans (Cohen & Sabel, Julius, Abizadeh) strike back decisively: (1) Global institutions like the WTO, IMF, and border-enforcement systems *do* impose non-voluntary, life-shaping coercion across borders; (2) If state coercion triggers justice, why doesn’t coercively keeping poor migrants *out* at the border trigger distributive justice toward them too?',
    argueAndTeachPlaybook:
      'Use Arash Abizadeh’s lethal follow-up against Nagel: borders themselves are coercive laws enforced against non-citizens without their vote, turning Nagel’s coercion premise back into cosmopolitan accountability!',
    linkedConceptIds: ['pogge-cosmopolitan-institutional', 'rawls-law-of-peoples', 'carens-open-borders-vs-miller'],
    linkedSuiteIds: ['recent-philosophy', 'ethics'],
    primarySource: 'Thomas Nagel, "The Problem of Global Justice" (Philosophy & Public Affairs, 2005)',
    recallAnchor: 'Stringent equality requires shared sovereign coercion + authorship; human rights apply universally.',
  },
  {
    id: 'carens-open-borders-vs-miller',
    name: 'Carens’s Open Borders vs. Miller’s Liberal Nationalism',
    tier: 'Intermediate',
    subfield: SF.GLOBAL_HIST,
    definition:
      'Joseph Carens argues from Rawlsian, Nozickian, and utilitarian premises that citizenship by birthplace resembles medieval feudal privilege, demanding largely open borders; David Miller defends democratic border control to sustain national trust and welfare redistribution.',
    intuitiveAnalogy:
      'Carens treats national borders as medieval city gates locking peasants into poverty by birthright; Miller treats a state like an open-membership mutual-aid co-op that needs reasonable entry limits so trust and high dues don’t collapse.',
    mechanism:
      'Putting liberty behind a global Rawlsian veil of ignorance (where nobody knows which country they’re born in), Carens shows freedom of movement is a vital basic liberty and birth-citizenship an arbitrary moral lottery. Miller counters that egalitarian welfare states require deep civic trust and shared cultural identity fostered by bounded national self-determination.',
    nuanceAndEdgeCases:
      'Crucially, both reject unrestricted cruelty: Carens allows narrow emergency public-order exceptions, while Miller insists wealthy states owe steep duties toward refugees (non-refoulement) and global development—making their clash a razor-sharp intra-liberal disagreement over *how far* self-determination justifies excluding peaceful economic migrants.',
    argueAndTeachPlaybook:
      'Walk students through Carens’s famous "three-tradition convergence": why Nozick (property/free exchange), Rawls (global veil of ignorance), and Utilitarians all converge against closed borders.',
    linkedConceptIds: ['nagel-statist-coercion', 'kymlicka-multicultural-citizenship', 'justice-as-fairness'],
    linkedSuiteIds: ['applied-philosophy', 'social-philosophy'],
    primarySource: 'Joseph H. Carens, The Ethics of Immigration (2013), Ch. 11; David Miller, Strangers in Our Midst (2016)',
    recallAnchor: 'Carens: birthright borders = feudal privilege; Miller: bounded solidarity sustains welfare trust.',
  },
  {
    id: 'historical-rectification-ideal-nonideal',
    name: 'Historical Reparations & Ideal vs. Non-Ideal Methodology',
    tier: 'Expert',
    subfield: SF.GLOBAL_HIST,
    definition:
      'Examines how political philosophy rectifies enduring injustices (slavery, colonialism, land dispossession) across generations—testing backward-looking reparative claims (Nozick, Boxill) against forward-looking structural construction (Táíwò) and Sen’s/Mills’s non-ideal critiques.',
    intuitiveAnalogy:
      'If generations of wealth were built by stealing your neighbor’s orchard, simply saying "starting today let’s race fairly on new rules" locks in the stolen head start unless historical debts or structural inheritance are repaired.',
    mechanism:
      'Backward-looking models trace causal injury and unjust enrichment from perpetrators to descendants, facing Parfit’s Non-Identity Problem (reparations claimants wouldn’t exist had history changed) and fading counterfactuals (Waldron’s Supersession Thesis). Olúfẹ́mi Táíwò’s "constructive view" redirects reparations toward forward-looking global redistribution building a just climate/economic world.',
    nuanceAndEdgeCases:
      'Notice the deep methodological tie: Rawlsian ideal theory assumes *strict compliance* and *favorable conditions* first, deferring rectification to secondary non-ideal theory; Amartya Sen (*niti/nyaya*) and Charles Mills warn that deferring non-ideal rectification makes ideal blueprints practically useless or ideologically blind.',
    argueAndTeachPlaybook:
      'Show how Parfit’s Non-Identity Problem threatens harm-based reparations ("you weren’t made worse off than never being born")—and how Boxill and Táíwò bypass it via ongoing *unjust enrichment* and *present structural injustice*.',
    linkedConceptIds: ['mills-racial-contract-pol', 'entitlement-theory', 'capabilities-approach'],
    linkedSuiteIds: ['recent-philosophy', 'emerging-philosophy'],
    primarySource: 'Bernard Boxill (1972); Jeremy Waldron, "Superseding Historic Injustice" (1992); Olúfẹ́mi O. Táíwò, Reconsidering Reparations (2022)',
    recallAnchor: 'Backward-looking restitution (Non-Identity & Supersession hurdles) vs. forward-looking constructive justice.',
  },
];
