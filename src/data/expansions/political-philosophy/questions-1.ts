import type { ExamQuestion } from '../../../types/philosophy.ts';
import { SF } from './concepts.ts';

export const QUESTIONS_PART_1: ExamQuestion[] = [
  // ==================== SET II: Q51-Q100 ====================
  // --- Basic (Q51-Q60) ---
  {
    id: 'pol-51',
    number: 51,
    tier: 'Basic',
    subfield: SF.CLASSICAL_REP,
    topic: 'Plato: Tripartite Soul & Kallipolis',
    sourceAnchor: 'Plato, Republic (c. 375 BCE), Book IV (434d–445e)',
    stem: 'In Book IV of Plato’s Republic, what defines justice (dikaiosynē) both in the ideal city (Kallipolis) and in the individual human soul?',
    options: [
      'Ensuring every citizen rotates equally through legislative, judicial, and military offices annually',
      'Each class or psychic part performing its own proper function without meddling in the work of the others',
      'Maximizing aggregate economic surplus while outlawing all private artistic expression',
      'Transferring legislative authority to a majority assembly checked by elected tribunes',
    ],
    correctIndex: 1,
    correctExplanation:
      'Plato models civic and psychological justice isomorphically: in Kallipolis, rulers (reason), auxiliaries (spirit), and producers (appetite) each perform their proper role under reason’s governance without overstepping.',
    teachingTakeaway:
      'Platonic justice is functional harmony ("doing one’s own work"), not modern democratic rotation or egalitarian office-sharing.',
    distractorAnalysis: {
      0: {
        trapName: 'Aristotelian/Athenian Projection',
        whyTempting: 'Ruling and being ruled in turn characterizes Aristotle’s civic citizenship and Athenian democracy.',
        refutation: 'Plato explicitly rejects equal rotation of ruling offices in favor of specialized philosophical guardianship.',
      },
      2: {
        trapName: 'Consequentialist Misreading',
        whyTempting: 'Book III–X do censor certain imitative poetry, and guardians share common meals.',
        refutation: 'Plato aims at moral excellence and order of the soul rather than maximizing aggregate economic surplus.',
      },
      3: {
        trapName: 'Roman Republican Transplant',
        whyTempting: 'Elected tribunes checking legislative power are central to Roman and Machiavellian republicanism.',
        refutation: 'Plato rejects popular assemblies and tribunes in Book VIII as fertile soil for appetite-driven instability.',
      },
    },
  },
  {
    id: 'pol-52',
    number: 52,
    tier: 'Basic',
    subfield: SF.CLASSICAL_REP,
    topic: 'Aristotle: Zoon Politikon & Speech',
    sourceAnchor: 'Aristotle, Politics (c. 335 BCE), Book I, Ch. 2 (1253a1–18)',
    stem: 'Why does Aristotle argue in Politics Book I that human beings are distinctively "political animals" (zōa politika) more than bees or other herding creatures?',
    options: [
      'Because humans possess innate physical weakness requiring military coalitions to survive predators',
      'Because humans alone acquire private property contracts prior to entering linguistic communities',
      'Because human beings uniquely possess reasoned speech (logos) enabling shared deliberation over the advantageous, the just, and the unjust',
      'Because humans instinctively obey a single hereditary monarch from birth',
    ],
    correctIndex: 2,
    correctExplanation:
      'Aristotle distinguishes mere voice (phōnē), which animals use to signal pleasure and pain, from logos (reasoned speech), which allows humans to deliberate collectively about justice and the good life inside a polis.',
    teachingTakeaway:
      'Remember the logos/phōnē contrast: animals signal pain; humans argue about justice, making the polis natural to human flourishing.',
    distractorAnalysis: {
      0: {
        trapName: 'Hobbesian Reduction',
        whyTempting: 'Mutual vulnerability drives social association in Hobbes’s Leviathan.',
        refutation: 'Aristotle insists the polis exists not merely for bare survival (to zēn) but for living well (eu zēn).',
      },
      1: {
        trapName: 'Lockean Back-Projection',
        whyTempting: 'Locke grounds civil society in protecting pre-political property contracts.',
        refutation: 'Aristotle treats the polis as prior in nature to the individual and household, not an artificial post-property pact.',
      },
      3: {
        trapName: 'Patriarchal Monarchy Error',
        whyTempting: 'Aristotle compares household kingship to ancient monarchy in Book I.',
        refutation: 'Aristotle explicitly separates political rule among free and equal citizens from despotic or patriarchal household rule.',
      },
    },
  },
  {
    id: 'pol-53',
    number: 53,
    tier: 'Basic',
    subfield: SF.CLASSICAL_REP,
    topic: 'Aristotle: Six-Fold Constitutional Typology',
    sourceAnchor: 'Aristotle, Politics (c. 335 BCE), Book III, Ch. 7 (1279a22–b10)',
    stem: 'In Aristotle’s six-fold constitutional classification in Politics Book III, what separates the three "correct" constitutions from the three "deviant" constitutions?',
    options: [
      'Whether rulers govern in view of the common advantage rather than purely their own factional interest',
      'Whether rulers hold written constitutions approved by popular referendum every decade',
      'Whether citizens enjoy equal private wealth and rotational military command',
      'Whether the regime maintains imperial colonies beyond its native city walls',
    ],
    correctIndex: 0,
    correctExplanation:
      'Aristotle crosses the number of rulers (one, few, many) with normative orientation: kingship, aristocracy, and politeia aim at the common advantage, whereas tyranny, oligarchy, and democracy serve only the rulers’ private or class interest.',
    teachingTakeaway:
      'Aristotle’s master divider isn’t "one vs. many"—it’s *common advantage* (kingship/aristocracy/politeia) vs. *factional rule* (tyranny/oligarchy/democracy).',
    distractorAnalysis: {
      1: {
        trapName: 'Modern Constitutionalism Error',
        whyTempting: 'Modern legal theory relies on written plebiscitary constitutions.',
        refutation: 'Aristotle treats unwritten custom and ethos as integral to politeia and distinguishes correct rule by public purpose, not decennial referenda.',
      },
      2: {
        trapName: 'Strict Egalitarian Projection',
        whyTempting: 'Aristotle praises a broad middle class in Book IV.',
        refutation: 'Aristotle explicitly criticizes strict wealth-leveling schemes (like Phaleas’s in Book II) and allows kingship and aristocracy as correct regimes.',
      },
      3: {
        trapName: 'Imperial Realism Conflation',
        whyTempting: 'Greek city-states often formed naval leagues or empires.',
        refutation: 'Aristotle criticizes Spartan and imperial militarism in Politics Book VII as mistaking domination for the good life.',
      },
    },
  },
  {
    id: 'pol-54',
    number: 54,
    tier: 'Basic',
    subfield: SF.CONTRACT_OBLIG,
    topic: 'Bodin: Definition of Sovereignty',
    sourceAnchor: 'Jean Bodin, Six Books of the Commonwealth (1576), Book I, Ch. 8',
    stem: 'How does Jean Bodin define sovereignty (maiestas / souveraineté) in Six Books of the Commonwealth?',
    options: [
      'Temporary emergency magistracy granted by Parliament for wartime taxation',
      'Shared legislative authority divided evenly among king, nobility, and commons',
      'Popular consent revocable whenever a majority petitions local estates',
      'The absolute and perpetual power of a commonwealth to make and repeal civil law without subjects’ consent',
    ],
    correctIndex: 3,
    correctExplanation:
      'Bodin defines sovereignty as supreme, perpetual, and indivisible power over citizens and subjects—centered above all in making and unmaking positive civil law unilaterally without requiring superior or inferior consent.',
    teachingTakeaway:
      'Bodin invented the modern grammar of indivisible, perpetual legislative sovereignty—making clear a sovereign bound to term limits or superior review is merely a magistrate.',
    distractorAnalysis: {
      0: {
        trapName: 'Roman Dictator Confusion',
        whyTempting: 'Bodin explicitly discusses the Roman dictator as a counterexample.',
        refutation: 'Bodin uses the temporary Roman dictator precisely to prove that time-limited custodians are NOT sovereign, because sovereignty must be perpetual.',
      },
      1: {
        trapName: 'Mixed Constitution Trap',
        whyTempting: 'Polybius and Montesquieu champion divided mixed powers.',
        refutation: 'Bodin famously argues mixed sovereignty is a logical contradiction that guarantees faction and civil war.',
      },
      2: {
        trapName: 'Lockean Fiduciary Transplant',
        whyTempting: 'Locke treats legislative authority as revocable fiduciary trust.',
        refutation: 'Bodin insists sovereign subjects cannot legally judge or depose an absolute sovereign.',
      },
    },
  },
  {
    id: 'pol-55',
    number: 55,
    tier: 'Basic',
    subfield: SF.CONTRACT_OBLIG,
    topic: 'Hume: Critique of Original Contract',
    sourceAnchor: 'David Hume, "Of the Original Contract" (1748)',
    stem: 'What empirical and philosophical objection does David Hume raise against Lockean historical and tacit social contract theories in "Of the Original Contract"?',
    options: [
      'States actually arise through ancient religious rituals rather than political force',
      'Almost all governments originate in usurpation or conquest, and poor subjects who cannot afford to emigrate no more consent than a captive sleeping aboard a ship at sea',
      'Social contracts are valid only when ratified in writing by hereditary aristocratic assemblies',
      'Citizens owe perpetual allegiance to divine-right monarchs regardless of public utility',
    ],
    correctIndex: 1,
    correctExplanation:
      'Hume observes historically that nearly every existing regime began in conquest or usurpation, and mocks tacit consent via his ship-at-sea analogy: remaining inside one’s homeland without means or language to leave is necessity, not free consent.',
    teachingTakeaway:
      'Hume’s ship-at-sea image instantly collapses naive tacit consent: lack of feasible exit turns "staying" into necessity rather than promise.',
    distractorAnalysis: {
      0: {
        trapName: 'Theocratic Origin Error',
        whyTempting: 'Hume also critiques the rival Tory theory of divine right in the same essay.',
        refutation: 'Hume rejects both divine-right patriarchalism and Whiggish contractarianism, grounding allegiance instead in general utility and convention.',
      },
      2: {
        trapName: 'Formalist Misreading',
        whyTempting: 'Contract law emphasizes signed written instruments.',
        refutation: 'Hume’s critique targets the very notion that consent—written or tacit—is what historically creates or explains political duty.',
      },
      3: {
        trapName: 'Tory Absolutism Attribution',
        whyTempting: 'Rejecting the Whig social contract sounds conservative.',
        refutation: 'Hume explicitly denies divine passive obedience, defending resistance whenever tyranny destroys public utility.',
      },
    },
  },
  {
    id: 'pol-56',
    number: 56,
    tier: 'Basic',
    subfield: SF.LIBERTY_LIB,
    topic: 'Constant: Ancient vs. Modern Liberty',
    sourceAnchor: 'Benjamin Constant, "The Liberty of the Ancients Compared with that of the Moderns" (1819)',
    stem: 'How does Benjamin Constant contrast the "liberty of the ancients" with the "liberty of the moderns"?',
    options: [
      'Ancient liberty meant unrestrained commercial free trade, whereas modern liberty means Spartan communal property',
      'Ancient liberty rested on universal human rights treaties, whereas modern liberty rests on city-state militias',
      'Ancient liberty consisted in active collective participation in sovereign power paired with severe control of private life, whereas modern liberty prioritizes private independence and civil safeguards',
      'Ancient liberty was pure anarchism without magistrates, whereas modern liberty abolishes representative legislatures',
    ],
    correctIndex: 2,
    correctExplanation:
      'Constant characterizes ancient republics as granting citizens direct shared sovereign voting power while subjecting private religion, wealth, and habits to intense public surveillance—whereas moderns demand protected private freedoms secured via representation.',
    teachingTakeaway:
      'Ancient liberty = shared public sovereignty + zero private sanctuary; Modern liberty = private independence + representative government.',
    distractorAnalysis: {
      0: {
        trapName: 'Commercial Inversion',
        whyTempting: 'Constant writes extensively about modern commerce and luxury.',
        refutation: 'Constant associates modern liberty with commercial exchange and private independence, not ancient Sparta.',
      },
      1: {
        trapName: 'Anachronistic Legalism',
        whyTempting: 'Human rights treaties govern modern international law.',
        refutation: 'Ancient city-states lacked universal individual rights shielding citizens against the sovereign collective.',
      },
      3: {
        trapName: 'Direct Democracy Swap',
        whyTempting: 'Constant criticizes Rousseau’s hostility to representation.',
        refutation: 'Modern liberty relies precisely *on* representative institutions rather than abolishing them.',
      },
    },
  },
  {
    id: 'pol-57',
    number: 57,
    tier: 'Basic',
    subfield: SF.DISTRIBUTIVE,
    topic: 'Dworkin: Envy Test & Auction',
    sourceAnchor: 'Ronald Dworkin, Sovereign Virtue (2000), Ch. 2',
    stem: 'In Ronald Dworkin’s theory of "equality of resources," what criterion does an ideal clamshell auction among shipwrecked islanders satisfy when bidding concludes?',
    options: [
      'The Envy Test: no person prefers anyone else’s final bundle of resources to their own',
      'The Maximin Utility Rule: the least happy islander receives luxury goods compensating low mood',
      'Strict Material Sameness: every islander leaves with identical physical shares of every item',
      'Historical Entitlement: whoever first landed on the beach owns all unimproved territory permanently',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dworkin’s auction uses equal initial purchasing power (clamshells) so prices reflect opportunity costs to others; once trade ceases, the distribution passes the "envy test" because everyone prefers their own chosen bundle.',
    teachingTakeaway:
      'Dworkin’s Envy Test achieves equality *without* sameness: you get apples, I get tools, and neither envies the other’s bundle.',
    distractorAnalysis: {
      1: {
        trapName: 'Welfarist Confusion',
        whyTempting: 'Dworkin discusses happiness and preferences extensively in Ch. 1.',
        refutation: 'Ch. 1 explicitly rejects Equality of Welfare because it unfairly subsidizes expensive tastes.',
      },
      2: {
        trapName: 'Simple Sameness Error',
        whyTempting: 'Raw egalitarianism sounds like splitting every pie identically.',
        refutation: 'Dworkin designed the auction precisely to let differing personal ambitions produce diverse, envy-free bundles.',
      },
      3: {
        trapName: 'Nozickian Appropriation Transplant',
        whyTempting: 'Nozick relies on Lockean original acquisition.',
        refutation: 'Dworkin explicitly makes initial island resources jointly auctioned rather than first-come-first-owned.',
      },
    },
  },
  {
    id: 'pol-58',
    number: 58,
    tier: 'Basic',
    subfield: SF.CRITICAL_MARX,
    topic: 'Hegel: Three Spheres of Ethical Life',
    sourceAnchor: 'G.W.F. Hegel, Elements of the Philosophy of Right (1820), §§142–260',
    stem: 'In Hegel’s Elements of the Philosophy of Right, which three institutional spheres compose Ethical Life (Sittlichkeit)?',
    options: [
      'Sense-certainty, Perception, and Absolute Knowing',
      'Executive, Judicial, and Parliamentary Supremacy',
      'State of Nature, Social Contract, and Absolute Sovereign',
      'Family, Civil Society (Bürgerliche Gesellschaft), and the Constitutional State',
    ],
    correctIndex: 3,
    correctExplanation:
      'Hegel structures concrete Ethical Life (Sittlichkeit) across three progressively inclusive social institutions: the loving Family, the market-driven Civil Society (system of needs, courts, corporations), and the rational Constitutional State.',
    teachingTakeaway:
      'Hegel separates *Civil Society* (competitive market interdependence) from *the State* (universal ethical solidarity)—a distinction Marx later inverted.',
    distractorAnalysis: {
      0: {
        trapName: 'Phenomenology of Spirit Transplant',
        whyTempting: 'Those three epistemological stages open Hegel’s 1807 Phenomenology of Spirit.',
        refutation: 'Philosophy of Right (1820) maps practical freedom across Abstract Right, Morality, and Ethical Life (Family, Civil Society, State).',
      },
      1: {
        trapName: 'Montesquieu Separation Trap',
        whyTempting: 'Hegel discusses governmental branches inside the State section (§272ff.).',
        refutation: 'Executive, legislative, and princely powers are subdivisions *within* the State rather than the three overarching spheres of Ethical Life.',
      },
      2: {
        trapName: 'Social Contract Conflation',
        whyTempting: 'Hobbes and Locke move from state of nature via contract to sovereign.',
        refutation: 'Hegel fiercely criticizes social contract theory for reducing the rational state to a commercial private-property deal in Civil Society.',
      },
    },
  },
  {
    id: 'pol-59',
    number: 59,
    tier: 'Basic',
    subfield: SF.DEMOCRACY_LAW,
    topic: 'Rawls: Criteria of Civil Disobedience',
    sourceAnchor: 'John Rawls, A Theory of Justice (1971), §55',
    stem: 'According to John Rawls in A Theory of Justice §55, why must genuine civil disobedience be carried out publicly and with willingness to accept legal consequences?',
    options: [
      'Because covert or evasive tactics violate international military conventions',
      'Because only criminal judges hold constitutional authority to amend unjust laws directly',
      'To demonstrate fidelity to law while addressing the community’s shared sense of justice openly rather than mounting covert revolution',
      'To guarantee that dissenting citizens never attract media attention or public sympathy',
    ],
    correctIndex: 2,
    correctExplanation:
      'Rawls defines civil disobedience as a public, nonviolent, conscientious political act contrary to law meant to reform policy within a nearly just state; openness and accepting penalty communicate fidelity to the constitutional rule of law itself.',
    teachingTakeaway:
      'Publicity + nonviolence + accepting arrest = Rawls’s signal of "fidelity to law," proving protesters appeal to shared justice rather than plotting rebellion.',
    distractorAnalysis: {
      0: {
        trapName: 'Just War Transplant',
        whyTempting: 'Jus in bello distinguishes overt combatants from covert spies.',
        refutation: 'Rawls analyzes domestic civic disobedience in nearly just democracies, not battlefield law.',
      },
      1: {
        trapName: 'Judicial Monopolism',
        whyTempting: 'Civil disobedience often leads to constitutional test cases in court.',
        refutation: 'Rawls addresses the shared moral sense of fellow citizens and lawmakers, not solely judicial amendment.',
      },
      3: {
        trapName: 'Privacy Reversal',
        whyTempting: 'Confuses conscientious objection with political communication.',
        refutation: 'Rawls calls civil disobedience an expressly *public* communicative speech-act addressed to the majority.',
      },
    },
  },
  {
    id: 'pol-60',
    number: 60,
    tier: 'Basic',
    subfield: SF.GLOBAL_HIST,
    topic: 'Kant: Perpetual Peace Definitive Articles',
    sourceAnchor: 'Immanuel Kant, Toward Perpetual Peace (1795), Section II',
    stem: 'Which institutional arrangement does Immanuel Kant endorse in the Second Definitive Article of Toward Perpetual Peace to end international anarchy?',
    options: [
      'A single global world-state (Weltstaat) wielding coercive military sovereignty over every nation',
      'A voluntary, expanding pacific federation (foedus pacificum) of republican states rather than a coercive world super-state',
      'Bilateral secret alliances balancing power among absolute hereditary monarchies',
      'Dissolving all domestic states into stateless global agrarian communes',
    ],
    correctIndex: 1,
    correctExplanation:
      'Kant argues states must exit the international state of nature via a voluntary pacific federation (foedus pacificum) respecting sovereign autonomy, explicitly rejecting a single global super-state as risking "soulless despotism."',
    teachingTakeaway:
      'Kant wants *republican states + voluntary federation + hospitality right*, NOT a centralized coercive world government.',
    distractorAnalysis: {
      0: {
        trapName: 'World-Government Projection',
        whyTempting: 'Kant says ideal reason favors a civitas gentium (world republic).',
        refutation: 'In Perpetual Peace, Kant explicitly settles for the practical negative surrogate of a free *federation* because states refuse world-state submission and giant empires turn tyrannical.',
      },
      2: {
        trapName: 'Balance-of-Power Realism',
        whyTempting: 'Early modern diplomacy relied on balance-of-power treaties.',
        refutation: 'Kant ridicules European balance-of-power alliances as fragile truce-pauses preparing future wars rather than genuine peace.',
      },
      3: {
        trapName: 'Anarchist Rejection of Law',
        whyTempting: 'Emphasizes eliminating standing armies (Preliminary Article 3).',
        refutation: 'Kant insists humans strictly require rightful domestic republican states under rule of law.',
      },
    },
  },

  // --- Intermediate (Q61-Q73) ---
  {
    id: 'pol-61',
    number: 61,
    tier: 'Intermediate',
    subfield: SF.CLASSICAL_REP,
    topic: 'Machiavelli: Productive Tumults',
    sourceAnchor: 'Niccolò Machiavelli, Discourses on Livy (1531), Book I, Chs. 4–5',
    stem: 'Why does Machiavelli argue in Book I, Chapter 4 of the Discourses on Livy that conflicts between the Roman plebeians and the Senate strengthened rather than weakened Rome?',
    options: [
      'Because regulated institutional outlets like the Tribunate channeled the people’s desire not to be dominated into laws protecting public liberty against noble ambition',
      'Because continuous street warfare kept the Roman army physically hardened against Germanic invasions',
      'Because civil tumults permanently abolished private wealth inequality and established agrarian communism',
      'Because the Senate used plebeian riots as an excuse to abolish elections and crown an emperor early',
    ],
    correctIndex: 0,
    correctExplanation:
      'Machiavelli locates liberty’s safeguard in the friction between the nobles’ desire to dominate (grandi) and the people’s desire not to be dominated (popolo); institutionalizing plebeian resistance in the Tribunate forced protective republican laws.',
    teachingTakeaway:
      'Machiavelli flips classical harmony theory: regulated institutional conflict between elites and citizens *produces* good laws.',
    distractorAnalysis: {
      1: {
        trapName: 'Pure Militarism Reduction',
        whyTempting: 'Machiavelli links Roman popular participation to a powerful citizen militia.',
        refutation: 'Ch. 4 specifically traces good *laws and liberty* (like creation of the Tribunes) to domestic plebeian-patrician friction, not mere physical toughness.',
      },
      2: {
        trapName: 'Gracchi Retrojection',
        whyTempting: 'Machiavelli discusses agrarian laws later in Book I Ch. 37.',
        refutation: 'In I.37 he warns the Gracchi’s late agrarian strife accelerated ruin—quite the opposite of establishing agrarian communism in I.4.',
      },
      3: {
        trapName: 'Imperial Teleology Error',
        whyTempting: 'Rome eventually became an empire under Caesar and Augustus.',
        refutation: 'Machiavelli praises republican tumults across 300+ years of free Rome and explicitly blames later empire on corruption of civic equality.',
      },
    },
  },
  {
    id: 'pol-62',
    number: 62,
    tier: 'Intermediate',
    subfield: SF.CLASSICAL_REP,
    topic: 'Skinner: Neo-Roman Liberty',
    sourceAnchor: 'Quentin Skinner, Liberty before Liberalism (1998)',
    stem: 'According to Quentin Skinner’s historical retrieval of neo-Roman liberty, what fundamental shift did Thomas Hobbes introduce into political theory in Leviathan Chapter XXI?',
    options: [
      'Hobbes expanded liberty to include positive participation in parliamentary legislation',
      'Hobbes replaced property-based liberty with Kantian universal moral self-legislation',
      'Hobbes coined the distinction between economic liberty and religious toleration',
      'Hobbes narrowed freedom to mere absence of external physical impediments to motion in order to neutralize the republican claim that living under arbitrary royal prerogative makes citizens unfree slaves',
    ],
    correctIndex: 3,
    correctExplanation:
      'Skinner demonstrates that Roman law and English Commonwealth writers treated living *in potestate domini* (subject to a master’s arbitrary discretion) as slavery; Hobbes redefined liberty purely as absence of physical interference to defend absolute monarchy against republican critique.',
    teachingTakeaway:
      'Hobbes’s "citizens of Lucca vs. Constantinople" claim wasn’t neutral linguistics—it was a polemical move erasing dependence-as-unfreedom.',
    distractorAnalysis: {
      0: {
        trapName: 'Rousseauian Inversion',
        whyTempting: 'Rousseau links freedom to legislative participation.',
        refutation: 'Hobbes explicitly denies that voting in democratic assemblies confers greater freedom than obeying an absolute sultan.',
      },
      1: {
        trapName: 'Kantian Anachronism',
        whyTempting: 'Hobbesian individuals make rational covenants.',
        refutation: 'Moral self-legislation belongs to Rousseau and Kant over a century after Leviathan.',
      },
      2: {
        trapName: 'Lockean Confusion',
        whyTempting: 'Toleration and property liberties loom large in Locke’s 1689 treatises.',
        refutation: 'Hobbes subordinates public religious worship directly to sovereign command rather than separating toleration from economic liberty.',
      },
    },
  },
  {
    id: 'pol-63',
    number: 63,
    tier: 'Intermediate',
    subfield: SF.CONTRACT_OBLIG,
    topic: 'Locke: Prerogative & Appeal to Heaven',
    sourceAnchor: 'John Locke, Second Treatise of Government (1689), Ch. XIV (§§159–168)',
    stem: 'In Locke’s Second Treatise, what is executive "prerogative," and who judges whether the executive has abused it?',
    options: [
      'Unchecked permanent legislative authority over private estates judged exclusively by hereditary peers',
      'Discretionary executive power to act for the public good without or even against standing statute in emergencies—with citizens retaining an ultimate "appeal to Heaven" (revolution) when abused',
      'Judicial power to rewrite natural law statutes without parliamentary election',
      'The king’s absolute sovereign immunity making every executive decree legally infallible',
    ],
    correctIndex: 1,
    correctExplanation:
      'Because rigid general statutes cannot foresee every urgent emergency (such as pulling down an innocent house to stop a city fire), Locke permits executive prerogative *for the public good*—but denies institutional immunity, leaving the people a revolutionary "appeal to Heaven" if abused.',
    teachingTakeaway:
      'Lockean prerogative is fiduciary emergency discretion, checked ultimately not by an impartial higher earthly judge (there isn’t one!) but by popular resistance.',
    distractorAnalysis: {
      0: {
        trapName: 'Taxation Confiscation Error',
        whyTempting: 'Executive discretion sounds broad like absolute monarchy.',
        refutation: 'Locke strictly bars taxing property without majority legislative consent even for well-meaning rulers.',
      },
      2: {
        trapName: 'Judicial Supremacy Confusion',
        whyTempting: 'Modern courts review executive decrees.',
        refutation: 'Locke assigns prerogative specifically to the executive power and states there is *no earthly judge* between legislative/executive betrayal and the people.',
      },
      3: {
        trapName: 'Hobbesian Sovereign Blend',
        whyTempting: 'Both discuss emergency action outside normal statutes.',
        refutation: 'Hobbes forbids subject resistance against the sovereign; Locke defends popular dissolution of tyrannical trust.',
      },
    },
  },
  {
    id: 'pol-64',
    number: 64,
    tier: 'Intermediate',
    subfield: SF.CONTRACT_OBLIG,
    topic: 'Rousseau: Amour de Soi vs. Amour-Propre',
    sourceAnchor: 'Rousseau, Discourse on Inequality (1755), Note XV & Emile (1762), Book IV',
    stem: 'How does Jean-Jacques Rousseau distinguish amour de soi from amour-propre, and can amour-propre play any positive moral role?',
    options: [
      'Amour de soi is selfish market greed, whereas amour-propre is pure Christian altruism',
      'Both are innate biological instincts present identically in solitary pre-social humans',
      'Amour de soi is non-comparative natural self-preservation, whereas amour-propre is comparative social esteem-seeking that corrupts when inflamed by hierarchy yet motivates justice when channeled into equal civic recognition',
      'Amour-propre applies strictly to women in the household, while amour de soi drives male sovereign legislators',
    ],
    correctIndex: 2,
    correctExplanation:
      'Rousseau separates benign, absolute self-care (amour de soi) from relative esteem-seeking born in society (amour-propre). While competitive inequality inflames amour-propre into cruelty, Emile and The Social Contract show equal civic respect converts it into pride in mutual dignity.',
    teachingTakeaway:
      'Avoid the cliché that Rousseau condemns amour-propre unconditionally: hierarchical amour-propre breeds tyranny, egalitarian amour-propre fuels civic mutual respect.',
    distractorAnalysis: {
      0: {
        trapName: 'Definition Reversal',
        whyTempting: 'French "amour-propre" sounds noble ("self-love/pride").',
        refutation: 'Market vanity and superiority-seeking characterize inflamed amour-propre, not non-comparative amour de soi.',
      },
      1: {
        trapName: 'Pre-Social Projection',
        whyTempting: 'Solitary humans have strong drives in the Second Discourse.',
        refutation: 'In Note XV, Rousseau emphasizes solitary natural humans feel only amour de soi and pitié; amour-propre emerges solely via social comparison.',
      },
      3: {
        trapName: 'Pateman Gendered Swap',
        whyTempting: 'Rousseau holds notoriously gendered views on education in Emile Book V.',
        refutation: 'Amour de soi and amour-propre describe universal human psychology across all socialized agents.',
      },
    },
  },
  {
    id: 'pol-65',
    number: 65,
    tier: 'Intermediate',
    subfield: SF.CONTRACT_OBLIG,
    topic: 'Fair Play & Essential Public Goods',
    sourceAnchor: 'Nozick (1974), pp. 90–95; George Klosko, The Principle of Fairness (1992)',
    stem: 'How does George Klosko rescue H.L.A. Hart’s "principle of fair play" from Robert Nozick’s counterexample of neighbors setting up an unsolicited public-address entertainment broadcast?',
    options: [
      'By restricting non-voluntary fair-play obligations to indispensable, "presumptively beneficial" public goods (such as national defense and clean water) that rational people must want regardless of personal taste',
      'By insisting that merely hearing public music involuntarily creates an enforceable legal contract to pay labor wages',
      'By arguing that only citizens who vote in local referenda owe fair-play taxes',
      'By abandoning reciprocity entirely in favor of Hobbesian fear of death',
    ],
    correctIndex: 0,
    correctExplanation:
      'Nozick’s PA system shows thrusting trivial unsolicited benefits onto passive bystanders cannot obligate them to pay. Klosko counters that indispensable goods (physical security, clean environment, law and order) are *presumptively beneficial*—everyone needs them to pursue any life plan, preventing free-riding.',
    teachingTakeaway:
      'Klosko beats Nozick’s PA example by separating *discretionary entertainment* (music broadcasts) from *presumptively indispensable public goods* (defense, sanitation, rule of law).',
    distractorAnalysis: {
      1: {
        trapName: 'Bite-the-Bullet Fallacy',
        whyTempting: 'Assumes fair play defends all positive externalities indiscriminately.',
        refutation: 'Klosko concedes Nozick is *right* about trivial entertainment PA systems—that’s why Klosko narrows fair play to presumptive goods.',
      },
      2: {
        trapName: 'Actual Consent Collapse',
        whyTempting: 'Voting often stands in for consent.',
        refutation: 'Fair play aims specifically to explain political obligation *without* requiring explicit voting or promise.',
      },
      3: {
        trapName: 'Hobbesian Non-Sequitur',
        whyTempting: 'Physical security echoes Hobbes’s motivation.',
        refutation: 'Fair play grounds duty in moral reciprocity toward cooperating neighbors, not selfish prudence before a sword.',
      },
    },
  },
  {
    id: 'pol-66',
    number: 66,
    tier: 'Intermediate',
    subfield: SF.LIBERTY_LIB,
    topic: 'MacCallum: Triadic Freedom',
    sourceAnchor: 'Gerald C. MacCallum Jr., "Negative and Positive Freedom" (Philosophical Review, 1967)',
    stem: 'What philosophical thesis does Gerald MacCallum advance by proposing that every claim about political freedom fits the single triadic schema "X is free from Y to do/be Z"?',
    options: [
      'That all political disagreements over freedom are illusory linguistic puns solvable by dictionary definitions',
      'That freedom requires abolishing all legal constraints (Y) on private property',
      'That positive liberty always collapses into totalitarian coercion unless banned from political language',
      'That "negative" and "positive" liberty are not two rival kinds of freedom, but competing moral choices over how to define the agent (X), relevant constraints (Y), and valuable actions/states (Z)',
    ],
    correctIndex: 3,
    correctExplanation:
      'MacCallum argues every coherent freedom statement invokes all three terms (X, Y, Z)—so disagreements between libertarians, Marxists, and republicans hinge on substantive normative choices about what counts as the real agent (X) and genuine obstacles (Y), not two separate concepts of freedom.',
    teachingTakeaway:
      'Don’t fight over "negative vs. positive liberty" blindly—plug both sides into MacCallum’s X-from-Y-to-Z template to see which slot changed.',
    distractorAnalysis: {
      0: {
        trapName: 'Positivist Dismissal Error',
        whyTempting: 'Analytic linguistic analysis sometimes reduces philosophy to verbal confusion.',
        refutation: 'MacCallum stresses the ideological disagreements inside fixing X, Y, and Z remain deeply substantive moral disputes, not mere verbal puns.',
      },
      1: {
        trapName: 'Anarcho-Libertarian Projection',
        whyTempting: 'Minimizing Y constraints characterizes radical libertarianism.',
        refutation: 'MacCallum’s schema is neutral across ideologies—allowing poverty or prejudice in Y just as cleanly as statutes.',
      },
      2: {
        trapName: 'Berlinian Slippery-Slope Overreach',
        whyTempting: 'Isaiah Berlin famously warns positive self-mastery historically fueled authoritarianism.',
        refutation: 'MacCallum explicitly challenges Berlin’s two-concept split rather than repeating Berlin’s warning.',
      },
    },
  },
  {
    id: 'pol-67',
    number: 67,
    tier: 'Intermediate',
    subfield: SF.LIBERTY_LIB,
    topic: 'Berlin: Value Pluralism vs. Relativism',
    sourceAnchor: 'Isaiah Berlin, "The Pursuit of the Ideal" (1988) & "Alleged Relativism" (1980)',
    stem: 'Why does Isaiah Berlin insist that his "value pluralism" is fundamentally distinct from cultural or moral relativism?',
    options: [
      'Because Berlin believes all apparent value conflicts actually dissolve once utilitarian calculation finishes',
      'Because plural values like liberty, fairness, and mercy are objectively real and mutually intelligible within a shared human moral horizon, even though they collide without a single master ranking',
      'Because Berlin holds that each sovereign nation-state creates truth arbitrarily by legislative decree',
      'Because Berlin accepts only Christian natural law as universally objective',
    ],
    correctIndex: 1,
    correctExplanation:
      'Berlin distinguishes *pluralism* (genuine objective goods are multiple and sometimes irreconcilable, yet bounded by common human decency excluding torture or slavery) from *relativism* (values are merely subjective preferences enclosed inside sealed cultures).',
    teachingTakeaway:
      'Value pluralism = many *objective* colliding goods within a common human horizon; Relativism = "mere local taste with no objective bounds."',
    distractorAnalysis: {
      0: {
        trapName: 'Monist Utilitarian Swap',
        whyTempting: 'Utilitarianism tries to resolve value clashes via one hedonic currency.',
        refutation: 'Berlin attacks utilitarian and Platonic monism ("the Ionian fallacy") as the root enemy of value pluralism.',
      },
      2: {
        trapName: 'Decisionist Relativism Trap',
        whyTempting: 'Carl Schmitt and strong nationalists treat sovereign decrees as supreme.',
        refutation: 'Berlin fiercely opposes nationalist relativism and affirms universal limits against cruelty.',
      },
      3: {
        trapName: 'Theological Monism Error',
        whyTempting: 'Natural law supplies clear objective boundaries.',
        refutation: 'Berlin grounds human horizons empirically and historically in shared human vulnerability, not revealed theology.',
      },
    },
  },
  {
    id: 'pol-68',
    number: 68,
    tier: 'Intermediate',
    subfield: SF.LIBERTY_LIB,
    topic: 'Kymlicka: External Protections vs. Internal Restrictions',
    sourceAnchor: 'Will Kymlicka, Multicultural Citizenship (1995), Ch. 3',
    stem: 'In Will Kymlicka’s liberal theory of multicultural citizenship, which criterion distinguishes permissible minority group rights from impermissible ones?',
    options: [
      'External protections shielding a minority culture’s language or autonomy from majority assimilation are permissible, whereas internal restrictions coercing dissenting group members’ basic civil liberties are impermissible',
      'Religious minorities may restrict internal dissenters’ speech, whereas linguistic minorities may never receive public funding',
      'Immigrant polyethnic groups deserve territorial self-government, whereas indigenous national minorities must assimilate completely',
      'Cultural groups receive protection only if their traditions predate modern constitutionalism by 500 years',
    ],
    correctIndex: 0,
    correctExplanation:
      'Kymlicka defends group-differentiated *external protections* because individual autonomy requires a secure societal culture, while condemning *internal restrictions* that let group authorities deny individual exit rights, education, or conscience.',
    teachingTakeaway:
      'Liberal multiculturalism protects minorities *against the majority* (external), never *against their own members* (internal).',
    distractorAnalysis: {
      1: {
        trapName: 'Theological Exemption Inversion',
        whyTempting: 'Many states grant religious accommodations generously.',
        refutation: 'Kymlicka opposes empowering *any* group—religious or secular—to violate members’ basic liberal freedoms.',
      },
      2: {
        trapName: 'Group-Type Reversal',
        whyTempting: 'Mentions Kymlicka’s exact two categories: polyethnic vs. national minorities.',
        refutation: 'Kymlicka argues the exact *reverse*: historically settled *national minorities* hold self-government claims, whereas voluntary *polyethnic immigrants* seek fair integration terms.',
      },
      3: {
        trapName: 'Arbitrary Antiquity Test',
        whyTempting: 'Courts sometimes check historical continuity in indigenous land claims.',
        refutation: 'Kymlicka’s criterion rests on autonomy-enabling societal culture and non-oppression, not an arbitrary 500-year timer.',
      },
    },
  },
  {
    id: 'pol-69',
    number: 69,
    tier: 'Intermediate',
    subfield: SF.DISTRIBUTIVE,
    topic: 'Dworkin: Brute vs. Option Luck',
    sourceAnchor: 'Ronald Dworkin, "What Is Equality? Part 2" (1981) / Sovereign Virtue (2000)',
    stem: 'How does Ronald Dworkin separate "option luck" from "brute luck" inside his resource-egalitarian framework?',
    options: [
      'Brute luck covers unearned stock-market gains, whereas option luck covers genetic diseases',
      'Brute luck applies only inside ancient agrarian societies, whereas option luck governs industrial markets',
      'Option luck reflects outcomes of deliberate, foreseeable gambles an agent chose to take, whereas brute luck covers unchosen hazards not stemming from calculated risk-taking',
      'Both brute and option luck must be leveled down equally through 100% inheritance and lottery taxation',
    ],
    correctIndex: 2,
    correctExplanation:
      'Dworkin distinguishes deliberate calculated gambles (option luck—buying lottery tickets or speculative stocks) from unchosen risks outside deliberate gambles (brute luck—congenital disability or random lightning strikes), compensating brute luck via hypothetical insurance while letting option luck lie.',
    teachingTakeaway:
      'Chosen gamble = Option Luck (agent bears it); Unchosen hazard = Brute Luck (insurance pool compensates it).',
    distractorAnalysis: {
      0: {
        trapName: 'Category Reversal',
        whyTempting: 'Mentions the two key domain examples.',
        refutation: 'Stock speculation is classic *option luck*; congenital disease is classic *brute luck*.',
      },
      1: {
        trapName: 'Historicist Misreading',
        whyTempting: 'Modern finance multiplies options.',
        refutation: 'The brute/option distinction is conceptual across all eras, not historical.',
      },
      3: {
        trapName: 'Anti-Responsibility Overcorrection',
        whyTempting: 'Extreme egalitarianism taxes windfalls heavily.',
        refutation: 'Dworkin deliberately protects *option luck* disparities so egalitarianism respects personal responsibility ("ambition-sensitivity").',
      },
    },
  },
  {
    id: 'pol-70',
    number: 70,
    tier: 'Intermediate',
    subfield: SF.DISTRIBUTIVE,
    topic: 'Walzer: Complex Equality & Tyranny',
    sourceAnchor: 'Michael Walzer, Spheres of Justice (1983), Ch. 1',
    stem: 'What constitutes "tyranny" and injustice under Michael Walzer’s theory of Complex Equality?',
    options: [
      'Allowing Olympic champions or top surgeons to receive unequal acclaim within their own professional sphere',
      'Permitting cultural communities to attach distinct social meanings to different goods',
      'Providing universal public education rather than equal cash vouchers to parents',
      'Allowing dominance in one distributive sphere (such as monetary wealth) to purchase superiority across separate spheres (such as political office, legal verdicts, or healthcare)',
    ],
    correctIndex: 3,
    correctExplanation:
      'Walzer argues different goods carry distinct internal criteria of distribution; complex equality tolerates inequalities *inside* a sphere (e.g., high praise for great artists) while prohibiting "dominance"—converting money into extra votes, courtroom advantage, or medical priority.',
    teachingTakeaway:
      'Complex equality = unequal prizes *within* each sphere, strict firewalls *between* spheres.',
    distractorAnalysis: {
      0: {
        trapName: 'Simple Equality Confusion',
        whyTempting: 'Strict egalitarians distrust meritocratic prestige.',
        refutation: 'Walzer explicitly *permits* unequal excellence and money within their proper spheres provided sphere boundaries stay sealed.',
      },
      1: {
        trapName: 'Anti-Communitarian Projection',
        whyTempting: 'Universalists attack Walzer’s appeal to local social meanings.',
        refutation: 'Walzer *defends* culturally shared meanings as the very source determining each sphere’s internal criterion.',
      },
      2: {
        trapName: 'Voucher Libertarianism Swap',
        whyTempting: 'Cash vouchers appear neutral.',
        refutation: 'Walzer defends publicly guaranteed common education as a shared membership sphere rather than market vouchers.',
      },
    },
  },
  {
    id: 'pol-71',
    number: 71,
    tier: 'Intermediate',
    subfield: SF.CRITICAL_MARX,
    topic: 'Gramsci: Hegemony & War of Position',
    sourceAnchor: 'Antonio Gramsci, Selections from the Prison Notebooks (written 1929–1935)',
    stem: 'Why does Antonio Gramsci prescribe a cultural "war of position" rather than solely a frontal "war of maneuver" for revolutionary politics in Western constitutional states?',
    options: [
      'Because Marxists must abolish labor unions and rely solely on rural peasant guerrilla armies',
      'Because in advanced Western societies a dense civil society—schools, churches, media, and common sense—anchors ruling-class hegemony through active consent, absorbing any sudden seizure of the outer state',
      'Because peaceful parliamentary lobbying automatically transitions capitalism into socialism without ideological conflict',
      'Because military coup d’états are forbidden under international Marxist treaties',
    ],
    correctIndex: 1,
    correctExplanation:
      'Gramsci contrasts Tsarist Russia (where civil society was "primordial and gelatinous," letting a frontal war of maneuver succeed) with Western democracies, where sturdy civil-society "earthworks" sustain hegemonic consent—requiring patient counter-hegemonic war of position.',
    teachingTakeaway:
      'In the West, the state is only an outer ditch; behind it stands the fortress of civil-society common sense—hence War of Position.',
    distractorAnalysis: {
      0: {
        trapName: 'Maoist/Rural Transplant',
        whyTempting: 'Guerrilla warfare emphasizes patient attrition.',
        refutation: 'Gramsci is an industrial-urban theorist centered on factory councils, unions, and intellectuals in civil society.',
      },
      2: {
        trapName: 'Reformist Quietism Trap',
        whyTempting: 'War of position rejects instant Bolshevik storming.',
        refutation: 'Gramsci’s war of position is intense counter-hegemonic ideological struggle across institutions, not passive trust in automatic parliamentary reform.',
      },
      3: {
        trapName: 'Anachronistic Legalism',
        whyTempting: 'Uses military metaphor terminology.',
        refutation: 'Gramsci borrows military terms metaphorically to analyze strategic political terrain, not treaty rules.',
      },
    },
  },
  {
    id: 'pol-72',
    number: 72,
    tier: 'Intermediate',
    subfield: SF.DEMOCRACY_LAW,
    topic: 'Condorcet Jury Theorem Conditions',
    sourceAnchor: 'Condorcet, Essay on the Application of Analysis to Majority Decisions (1785)',
    stem: 'Which pair of baseline conditions must hold for the Condorcet Jury Theorem to guarantee that expanding a group’s size pushes majority accuracy toward 100% on a binary true/false question?',
    options: [
      'Voters must deliberate face-to-face for ten hours and hold uniform ideological views',
      'Every voter must possess PhD-level expertise and cast weighted cardinal preference ballots',
      'Individual voters must have an average probability strictly greater than 0.5 of being right, and must cast their judgments independently of one another',
      'The binary question must involve purely subjective aesthetic preferences rather than matters of fact',
    ],
    correctIndex: 2,
    correctExplanation:
      'Mathematically, Condorcet’s asymptotic theorem requires (1) a binary choice with an objective correct option, (2) average individual competence strictly > 0.5, and (3) statistical independence among voters (avoiding herd cascades).',
    teachingTakeaway:
      'Condorcet’s magic formula needs Competence > 0.5 + Statistical Independence; herd conformity or systematic bias destroys it.',
    distractorAnalysis: {
      0: {
        trapName: 'Deliberative Convergence Confusion',
        whyTempting: 'Deliberative democrats value face-to-face argument.',
        refutation: 'Unchecked conformity during deliberation can actually *violate* statistical independence by creating echo cascades if speakers copy opinion leaders.',
      },
      1: {
        trapName: 'Epistocratic Over-Requirement',
        whyTempting: 'Sounds plausible that truth-tracking requires elite experts.',
        refutation: 'Condorcet’s brilliance is precisely that *modest* competence (say 55%, barely above a coin flip!) suffices if N is large and independent.',
      },
      3: {
        trapName: 'Relativist Incompatibility',
        whyTempting: 'Democratic elections often involve competing values.',
        refutation: 'The jury theorem formally presupposes a truth-apt binary fact or independent standard of correctness.',
      },
    },
  },
  {
    id: 'pol-73',
    number: 73,
    tier: 'Intermediate',
    subfield: SF.GLOBAL_HIST,
    topic: 'Carens: Open Borders as Feudal Privilege',
    sourceAnchor: 'Joseph Carens, "Aliens and Citizens" (1987) & The Ethics of Immigration (2013)',
    stem: 'Why does Joseph Carens famously compare restrictive Western citizenship and immigration borders to medieval "feudal birthright privilege"?',
    options: [
      'Because birthplace citizenship arbitrarily locks humans into vastly unequal life chances and restricts freedom of movement based solely on an accident of birth, violating Rawlsian, Nozickian, and utilitarian impartiality',
      'Because modern nation-states literally compel immigrants to pay feudal tithes to hereditary barons',
      'Because medieval Europe maintained strict passport checkpoints between every peasant village',
      'Because Carens advocates abolishing democratic elections worldwide in favor of global corporate free trade zones',
    ],
    correctIndex: 0,
    correctExplanation:
      'Carens argues that just as feudalism assigned social rank permanently by aristocratic birth, modern border exclusion assigns vastly unequal economic/political rights by birthplace—an arbitrary contingency condemned by a global Rawlsian veil, Nozickian free exchange, and utilitarian welfare.',
    teachingTakeaway:
      'Carens’s three-tradition slam: Rawls (arbitrary lottery), Nozick (don’t block peaceful voluntary landlords/employers), and Mill/Singer (utility) all converge on open borders.',
    distractorAnalysis: {
      1: {
        trapName: 'Literal Historical Confusion',
        whyTempting: 'Takes "feudal" literally rather than analogically.',
        refutation: 'Carens uses feudalism as a moral structural analogy regarding inherited unearned status.',
      },
      2: {
        trapName: 'Anachronistic Geography Error',
        whyTempting: 'Mentions medieval border policing.',
        refutation: 'Feudalism tied serfs to lords’ manors legally—which Carens compares to modern passport exclusion—not modern highway checkpoints.',
      },
      3: {
        trapName: 'Anti-Democratic Caricature',
        whyTempting: 'Open borders critiques state sovereignty.',
        refutation: 'Carens strongly defends democratic welfare citizenship while arguing peaceful movement across borders is a fundamental human liberty.',
      },
    },
  },

  // --- Advanced (Q74-Q87) ---
  {
    id: 'pol-74',
    number: 74,
    tier: 'Advanced',
    subfield: SF.CLASSICAL_REP,
    topic: 'Aristotle: Wisdom of the Multitude',
    sourceAnchor: 'Aristotle, Politics (c. 335 BCE), Book III, Ch. 11 (1281a40–b21)',
    stem: 'How does Aristotle justify granting collective deliberative and electoral power to the ordinary citizenry in Politics Book III, Chapter 11 ("wisdom of the multitude")?',
    options: [
      'Every ordinary citizen individually possesses equal philosophical wisdom with Plato’s guardians',
      'Collective voting eliminates all risk of mob demagoguery regardless of cultural education',
      'Dividing political judgment equally honors a pre-political Hobbesian natural right of self-preservation',
      'Just as a potluck feast beats a single host’s modest dinner and end-users judge a house’s comfort better than its builder, pooled ordinary citizens can surpass a few experts when judging and auditing officials',
    ],
    correctIndex: 3,
    correctExplanation:
      'Aristotle’s "summation argument" holds that individually non-virtuous citizens combine complementary perspectives and practical user-knowledge (like diners judging a meal or residents judging a house), making the multitude collectively wiser at selecting and auditing magistrates than isolated elites.',
    teachingTakeaway:
      'Aristotle’s potluck feast & house-user analogies are the ancient root of modern epistemic democracy and cognitive-diversity arguments.',
    distractorAnalysis: {
      0: {
        trapName: 'Individualist Egalitarian Swap',
        whyTempting: 'Modern democracy treats every single voter as equally competent.',
        refutation: 'Aristotle explicitly denies every individual citizen equals the best individual—his claim is strictly *collective* ("when they come together").',
      },
      1: {
        trapName: 'Uncritical Populist Fallacy',
        whyTempting: 'Sounds like unconditional celebration of masses.',
        refutation: 'Aristotle immediately qualifies III.11: some slavish or deeply degraded crowds fail the summation argument, and citizens should hold *collective* auditing/electing power rather than sole individual executive offices.',
      },
      2: {
        trapName: 'Contractarian Projection',
        whyTempting: 'Hobbes grounds equality in mutual vulnerability.',
        refutation: 'Aristotle’s politics is teleological and virtue-oriented, lacking Hobbesian pre-political natural rights.',
      },
    },
  },
  {
    id: 'pol-75',
    number: 75,
    tier: 'Advanced',
    subfield: SF.CLASSICAL_REP,
    topic: 'Pettit: Authorial vs. Contestatory Democracy',
    sourceAnchor: 'Philip Pettit, Republicanism (1997), Ch. 6 & On the People’s Terms (2012)',
    stem: 'Why does Philip Pettit insist that republican democracy must supplement electoral "authorial" control with independent "contestatory" institutions?',
    options: [
      'Because citizens are incapable of forming coherent political preferences during election campaigns',
      'Because unchecked 51% electoral majorities can enact laws serving factional interests arbitrarily over permanent minorities unless citizens hold effective editorial channels to challenge and force public reasons for state acts',
      'Because neo-republicanism rejects universal suffrage in favor of hereditary aristocratic senates',
      'Because Berlin’s positive liberty requires unelected philosophers to educate citizens’ higher selves',
    ],
    correctIndex: 1,
    correctExplanation:
      'Pettit argues that pure electoral majoritarianism protects only against *monarchical* arbitrary rule while inviting *elective majority domination* over minorities; judicial review, ombudsmen, transparency mandates, and citizen assemblies guarantee law tracks shared avowable interests.',
    teachingTakeaway:
      'Authorial = voting lawmakers in; Contestatory = editorial brakes forcing laws to answer common reasons.',
    distractorAnalysis: {
      0: {
        trapName: 'Schumpeterian Elitism Error',
        whyTempting: 'Technocrats claim voters are ignorant.',
        refutation: 'Pettit defends popular citizen agency strongly—treating contestation as *empowering ordinary citizens*, not silencing them.',
      },
      2: {
        trapName: 'Polybius/Aristocratic Confusion',
        whyTempting: 'Historical mixed regimes featured hereditary senates.',
        refutation: 'Pettit’s modern neo-republicanism strictly rejects hereditary hierarchy and anchors power in equal citizen authorship and contestation.',
      },
      3: {
        trapName: 'Positive-Liberty Trap',
        whyTempting: 'Conflates non-domination with moral perfectionism.',
        refutation: 'Pettit explicitly distinguishes non-domination from positive self-mastery ideals.',
      },
    },
  },
  {
    id: 'pol-76',
    number: 76,
    tier: 'Advanced',
    subfield: SF.CONTRACT_OBLIG,
    topic: 'Simmons: Particularity & Philosophical Anarchism',
    sourceAnchor: 'A. John Simmons, Moral Principles and Political Obligations (1979), Chs. 2 & 8',
    stem: 'What is the "particularity requirement" in A. John Simmons’s argument for philosophical anarchism, and why does it defeat Rawls’s natural duty of justice as a ground for general political obligation?',
    options: [
      'Obligation requires signing a written oath at age eighteen, which only naturalized immigrants perform',
      'Political obligation demands obeying morally wicked statutes equally alongside just ones',
      'Political obligation must explain why a citizen owes a special duty to obey *their own* state rather than any equally just foreign state—whereas a universal natural duty to support just institutions fails to bind one uniquely to one’s birth country',
      'No citizen can ever owe moral respect to neighbors unless a Hobbesian sovereign holds unchecked sword-power',
    ],
    correctIndex: 2,
    correctExplanation:
      'Simmons argues that political obligation is necessarily *particularized* (binding me specifically to Canada if I am Canadian). Rawls’s universal "natural duty to support just institutions" fails particularity because it provides no special reason to obey one’s local decent state over an even juster neighbor abroad.',
    teachingTakeaway:
      'The particularity test asks: Why *this* country specifically? Natural moral duties apply universally and fail to single out *your* state.',
    distractorAnalysis: {
      0: {
        trapName: 'Legal Oath Narrowing',
        whyTempting: 'Locke mentions express consent oaths.',
        refutation: 'Simmons accepts *tacit* or non-oath voluntary consent in principle if free and explicit enough; particularity is a logical requirement on any duty theory, not a demand for paperwork.',
      },
      1: {
        trapName: 'Content-Independence Distortion',
        whyTempting: 'Political obligation *is* content-independent within limits.',
        refutation: 'No respectable obligation theorist claims citizens must obey genocidal or grossly wicked laws; Simmons denies obligation *even toward reasonably decent states*.',
      },
      3: {
        trapName: 'Hobbesian Reduction',
        whyTempting: 'Hobbes denies moral security without a sword.',
        refutation: 'Simmons affirms strong natural moral duties toward neighbors (no murder, theft, harm) even absent political obligation.',
      },
    },
  },
  {
    id: 'pol-77',
    number: 77,
    tier: 'Advanced',
    subfield: SF.CONTRACT_OBLIG,
    topic: 'Pateman: Sexual Contract',
    sourceAnchor: 'Carole Pateman, The Sexual Contract (1988), Chs. 1–4',
    stem: 'What hidden structural thesis does Carole Pateman uncover behind classical social contract theorists’ transition from patriarchalism to modern civil equality?',
    options: [
      'Classical contractarians excluded women solely due to medieval biological ignorance and easily fixed the flaw by adding female suffrage',
      'The civil social contract among putatively free and equal "individuals" presupposed a suppressed prior "sexual contract" securing fraternal patriarchal access to women’s bodies and domestic labor in the private sphere',
      'Hobbes and Locke advocated abolishing marriage altogether in favor of Platonic communal guardianship',
      'Private wage contracts completely eliminate gender hierarchy by treating all labor neutrally',
    ],
    correctIndex: 1,
    correctExplanation:
      'Pateman shows classical contractarians defeated *paternal* patriarchy (Filmer’s rule of fathers) only by replacing it with *fraternal* patriarchy (men entering the public sphere as household heads while women remain subordinated in the supposedly "natural" private marriage contract).',
    teachingTakeaway:
      'Pateman’s diagnosis: modern contract theory didn’t end patriarchy—it transformed *paternal* patriarchy into *fraternal* patriarchy via the private/public split.',
    distractorAnalysis: {
      0: {
        trapName: 'Add-Women-and-Stir Fallacy',
        whyTempting: 'Liberal reformers like Okin argue contract theory can be cleanly gender-neutralized.',
        refutation: 'Pateman explicitly rejects "add women and stir," arguing the contractarian concept of "property in the person" embeds subordination.',
      },
      2: {
        trapName: 'Platonic Transplant',
        whyTempting: 'Hobbes notes natural equality of strength between men and women in Leviathan Ch. XIII.',
        refutation: 'Despite Hobbes’s radical state-of-nature remark, both Hobbes and Locke end up modeling civil families under husbands’ authority.',
      },
      3: {
        trapName: 'Market Neutrality Illusion',
        whyTempting: 'Classical liberals equate free wage contracts with liberation.',
        refutation: 'Pateman devotes entire chapters showing employment, marriage, and surrogacy contracts preserve structural subordination.',
      },
    },
  },
  {
    id: 'pol-78',
    number: 78,
    tier: 'Advanced',
    subfield: SF.LIBERTY_LIB,
    topic: 'Rawls: Burdens of Judgment',
    sourceAnchor: 'John Rawls, Political Liberalism (1993), Lecture II, §2',
    stem: 'In Rawls’s Political Liberalism, what philosophical problem do the "burdens of judgment" solve?',
    options: [
      'They explain why conscientious, fully reasonable citizens exercising human reason freely still inevitably disagree on religion, morality, and metaphysics without irrationality or malice',
      'They demonstrate why appellate judges fail to achieve unanimous agreement without strict statutory textualism',
      'They prove that citizens behind the veil of ignorance lack mathematical probability estimates for maximin',
      'They justify restricting voting rights strictly to citizens trained in logic and empirical economics',
    ],
    correctIndex: 0,
    correctExplanation:
      'Rawls lists six "burdens of judgment" (conflicting complex evidence, differing normative weights, conceptual vagueness, divergent life histories, competing moral claims, hard institutional priorities) to explain why *reasonable pluralism* is the natural, permanent outcome of free reason—not an intellectual failure.',
    teachingTakeaway:
      'Burdens of judgment = why smart, honest, non-selfish people STILL disagree permanently on ultimate religious and moral philosophies.',
    distractorAnalysis: {
      1: {
        trapName: 'Judicial Discretion Swap',
        whyTempting: 'Judges face hard interpretive cases too.',
        refutation: 'Rawls introduces burdens of judgment specifically in Political Liberalism Lecture II to explain comprehensive *citizen* pluralism across society.',
      },
      2: {
        trapName: '1971 Original Position Conflation',
        whyTempting: 'Uncertainty behind the veil supports maximin in A Theory of Justice §26.',
        refutation: 'The veil’s epistemic ignorance applies *inside* the hypothetical OP; the burdens of judgment operate *among actual citizens* in democratic life.',
      },
      3: {
        trapName: 'Epistocratic Inversion',
        whyTempting: 'Sounds like diagnosing human cognitive flaws.',
        refutation: 'Burdens of judgment defeat arrogance—proving *no* educated elite escapes reasonable disagreement, thereby anchoring equal toleration.',
      },
    },
  },
  {
    id: 'pol-79',
    number: 79,
    tier: 'Advanced',
    subfield: SF.LIBERTY_LIB,
    topic: 'Rawls: Political vs. Comprehensive Liberalism',
    sourceAnchor: 'John Rawls, Political Liberalism (1993), Introduction & Lecture IV',
    stem: 'What key structural revision distinguishes Rawls’s Political Liberalism (1993) from his earlier A Theory of Justice (1971)?',
    options: [
      'In 1993, Rawls abandons the Difference Principle in favor of Nozickian libertarian side-constraints',
      'In 1993, Rawls replaces Part III’s assumption of a shared comprehensive Kantian autonomy ideal with a freestanding political conception endorsed via overlapping consensus across diverse doctrines',
      'In 1993, Rawls insists the state must actively teach Millian skepticism toward traditional religions in public schools',
      'In 1993, Rawls switches from hypothetical contractarianism to Humean utilitarian convention',
    ],
    correctIndex: 1,
    correctExplanation:
      'Rawls realized A Theory of Justice Part III was unrealistic because a free society inevitably generates religious/philosophical pluralism that rejects comprehensive Kantian autonomy. Political Liberalism makes Justice as Fairness *freestanding* ("political, not metaphysical") so diverse doctrines can affirm it.',
    teachingTakeaway:
      'Rawls didn’t drop his Two Principles in 1993—he dropped the unrealistic 1971 hope that all citizens would share one comprehensive Kantian philosophy.',
    distractorAnalysis: {
      0: {
        trapName: 'Libertarian Revision Myth',
        whyTempting: '1993 looks more accommodating to religious pluralism.',
        refutation: 'Rawls explicitly retains equal basic liberties, fair opportunity, and the Difference Principle as his preferred freestanding political conception.',
      },
      2: {
        trapName: 'Comprehensive Millian Trap',
        whyTempting: 'Mill champions robust questioning of tradition.',
        refutation: 'Rawls specifically names *Kant and Mill* as comprehensive liberalisms that political liberalism refuses to impose on citizens.',
      },
      3: {
        trapName: 'Utilitarian Retraction Error',
        whyTempting: 'Rawls mentions stability seriously in 1993.',
        refutation: 'Rawls still uses the Original Position and strongly rejects utilitarianism and modus vivendi compromises.',
      },
    },
  },
  {
    id: 'pol-80',
    number: 80,
    tier: 'Advanced',
    subfield: SF.DISTRIBUTIVE,
    topic: 'Cohen: Equal Access to Advantage',
    sourceAnchor: 'G.A. Cohen, "On the Currency of Egalitarian Justice" (Ethics, 1989)',
    stem: 'Why does G.A. Cohen propose "equal access to advantage" instead of Ronald Dworkin’s "equality of resources" as the proper currency of egalitarian justice?',
    options: [
      'Because involuntary deficits in welfare—such as unchosen chronic pain or unwanted addictive/expensive cravings—can burden an individual even when their external resource bundle equals others’',
      'Because Cohen rejects any distinction between voluntary choice and unchosen brute luck',
      'Because resource auctions automatically favor high-income basketball stars like Wilt Chamberlain',
      'Because Cohen endorses maximizing average subjective pleasure regardless of distribution',
    ],
    correctIndex: 0,
    correctExplanation:
      'Cohen shows Dworkin’s "expensive tastes" objection works only against *chosen* cravings: if someone suffers unchosen, painful, unwanted cravings (or severe non-handicap depression), equality of *resources* misses an authentic brute-luck welfare deficit, motivating Cohen’s broader "advantage" metric.',
    teachingTakeaway:
      'Cohen splits the difference: if you *chose* champagne tastes, tough luck; if unchosen biology inflicts painful cravings despite equal resources, justice cares.',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Luck Inversion',
        whyTempting: 'Anderson critiques luck egalitarianism heavily.',
        refutation: 'Cohen *championed* the choice/luck cut ("extinguishing the influence of brute luck") even more purely than Dworkin.',
      },
      2: {
        trapName: 'Libertarian Conflation',
        whyTempting: 'Nozick’s Wilt Chamberlain appears in the same distributive debate.',
        refutation: 'Dworkin’s auction equalizes initial resources and uses insurance taxation; Chamberlain arises against Nozick, not inside Dworkin’s auction.',
      },
      3: {
        trapName: 'Utilitarian Collapse Trap',
        whyTempting: 'Cohen brings welfare back into the currency.',
        refutation: 'Cohen strongly defends *egalitarian* access to advantage (compensating brute luck), rejecting aggregative utilitarian maximization.',
      },
    },
  },
  {
    id: 'pol-81',
    number: 81,
    tier: 'Advanced',
    subfield: SF.DISTRIBUTIVE,
    topic: 'Anderson: Critique of Luck Egalitarianism',
    sourceAnchor: 'Elizabeth Anderson, "What Is the Point of Equality?" (Ethics, 1999)',
    stem: 'Which twin objections form Elizabeth Anderson’s famous critique of luck egalitarianism in "What Is the Point of Equality?"?',
    options: [
      'It ignores international borders and restricts voting to property holders',
      'It eliminates market innovation while maximizing state budget deficits',
      'It displays callous harshness toward negligent victims of bad option luck (leaving them unrescued) and inflicts humiliating, intrusive state pity-audits on the disadvantaged',
      'It collapses immediately into Nozickian anarcho-capitalism through voluntary charitable transfers',
    ],
    correctIndex: 2,
    correctExplanation:
      'Anderson exposes how strict luck egalitarianism abandons reckless accident victims (e.g., an uninsured motorcyclist) as "chosen option luck," while sending demeaning letters telling disabled or less-talented citizens they receive aid because society judges them naturally inferior.',
    teachingTakeaway:
      'Anderson’s twin punch: (1) Abandonment of the imprudent (harshness) + (2) Humiliating pity-letters auditing innate inferiority.',
    distractorAnalysis: {
      0: {
        trapName: 'Global/Suffrage Swap',
        whyTempting: 'Cosmopolitans critique domestic-only luck egalitarianism too.',
        refutation: 'Anderson’s 1999 classic focuses specifically on domestic cruelty, paternalism, and anti-relational caste logic.',
      },
      1: {
        trapName: 'Macroeconomic Cliché',
        whyTempting: 'Standard conservative critiques cite innovation and deficits.',
        refutation: 'Anderson critiques luck egalitarianism from the *left/relational egalitarian* side for failing true democratic equality.',
      },
      3: {
        trapName: 'Nozickian Transfer Error',
        whyTempting: 'Anderson notes luck egalitarianism sounds weirdly punitive toward bad choices like libertarianism.',
        refutation: 'Luck egalitarianism aggressively redistributes brute-luck endowments via the state—the opposite of Nozick’s minimal state.',
      },
    },
  },
  {
    id: 'pol-82',
    number: 82,
    tier: 'Advanced',
    subfield: SF.CRITICAL_MARX,
    topic: 'Arendt: Vita Activa & Natality',
    sourceAnchor: 'Hannah Arendt, The Human Condition (1958), Chs. I & V',
    stem: 'In Hannah Arendt’s tripartite phenomenology of the vita activa, how does political "Action" differ fundamentally from "Work" and "Labor"?',
    options: [
      'Action manufactures durable tools out of raw material following a solitary artisan’s blueprint',
      'Action sustains biological survival through repetitive daily household consumption',
      'Action consists strictly of silent philosophical contemplation outside the public realm',
      'Action occurs directly between plural human equals through speech and deeds, anchored in natality—the unpredictable capacity to initiate something new without sovereign mastery over outcomes',
    ],
    correctIndex: 3,
    correctExplanation:
      'Arendt separates cyclical biological Labor and instrumental blueprint-driven Work from Action—the plural, irreversible, unpredictable public disclosure of agents speaking and acting together, grounded in *natality* (every birth heralding new beginnings).',
    teachingTakeaway:
      'Labor = biological metabolism; Work = durable tools/blueprints; Action = plural, unpredictable public beginnings (Natality).',
    distractorAnalysis: {
      0: {
        trapName: 'Work/Action Conflation',
        whyTempting: 'Plato through Marx modeled politics like a craftsperson sculpting a statue.',
        refutation: 'Arendt argues *that exact conflation* (treating political Action like instrumental Work) breeds violence and authoritarian blueprints.',
      },
      1: {
        trapName: 'Labor Reduction Trap',
        whyTempting: 'Consumer society elevates biological labor.',
        refutation: 'Cyclical survival maintenance defines *Labor* (animal laborans), which Arendt distinguishes sharply from free public Action.',
      },
      2: {
        trapName: 'Vita Contemplativa Swap',
        whyTempting: 'Arendt examines contemplation (vita contemplativa) at length.',
        refutation: 'Action belongs inside the *vita activa* in the public appearance-space among plural peers, not solitary contemplation.',
      },
    },
  },
  {
    id: 'pol-83',
    number: 83,
    tier: 'Advanced',
    subfield: SF.CRITICAL_MARX,
    topic: 'Habermas: Co-Originality Thesis',
    sourceAnchor: 'Jürgen Habermas, Between Facts and Norms (1992/1996), Ch. 3',
    stem: 'What philosophical conflict does Jürgen Habermas’s thesis of the "co-originality" (Gleichursprünglichkeit) of private and public autonomy claim to resolve?',
    options: [
      'The conflict between liberal priority of pre-political individual rights over majorities and civic republican priority of popular sovereignty over individual rights',
      'The conflict between Locke’s spoilage proviso and Marx’s labor theory of value',
      'The disagreement between Plato and Aristotle over the size of the ideal city-state',
      'The methodological divide between behavioral political science and constitutional textualism',
    ],
    correctIndex: 0,
    correctExplanation:
      'Habermas argues neither human rights (private autonomy) nor popular sovereignty (public autonomy) outranks the other: free citizens need legally protected rights to deliberate democratically, while rights stay paternalistic unless citizens co-author and interpret them democratically.',
    teachingTakeaway:
      'Co-originality resolves the Liberalism (rights first) vs. Republicanism (popular will first) standoff—each presupposes the other.',
    distractorAnalysis: {
      1: {
        trapName: 'Distributive Economics Mismatch',
        whyTempting: 'Habermas discusses welfare rights in Ch. 3 & Ch. 9.',
        refutation: 'Co-originality specifically mediates Kantian/Lockean liberal rights and Rousseauian civic sovereignty.',
      },
      2: {
        trapName: 'Ancient-Scale Displacement',
        whyTempting: 'Classical vs. modern scale features in democratic theory.',
        refutation: 'Habermas’s target is specifically the modern post-metaphysical clash between human rights and popular sovereignty.',
      },
      3: {
        trapName: 'Social-Science Method Trap',
        whyTempting: 'Between Facts and Norms bridges sociology ("facts") and normative law ("norms").',
        refutation: 'While facts/norms is the book’s broader frame, *co-originality* specifically names the mutual generation of private and public autonomy.',
      },
    },
  },
  {
    id: 'pol-84',
    number: 84,
    tier: 'Advanced',
    subfield: SF.CRITICAL_MARX,
    topic: 'Mouffe: Antagonism vs. Agonism',
    sourceAnchor: 'Chantal Mouffe, The Democratic Paradox (2000), Ch. 4',
    stem: 'In Chantal Mouffe’s agonistic pluralism, what transforms destructive political "antagonism" into healthy democratic "agonism"?',
    options: [
      'Convincing every citizen through neutral Habermasian deliberation to endorse one shared moral consensus',
      'Outlawing ideological political parties so technocratic experts manage economic welfare neutrally',
      'Sublimating mortal enemies who seek to destroy each other into legitimate adversaries who clash fiercely over hegemony while sharing adherence to democratic liberty and equality',
      'Enforcing Carl Schmitt’s homogeneous national identity to expel religious and ideological minorities',
    ],
    correctIndex: 2,
    correctExplanation:
      'Mouffe accepts that collective political identities always generate an "us/them" frontier, but argues democracy succeeds when opponents view each other not as Schmittian mortal *enemies* to eradicate, but as *adversaries* sharing democratic ethico-political rules.',
    teachingTakeaway:
      'Mouffe’s key transition: Antagonism (enemies) -> Agonism (adversaries sharing democratic ground rules), rejecting neutral technocratic consensus.',
    distractorAnalysis: {
      0: {
        trapName: 'Deliberative Rationalism Swap',
        whyTempting: 'Habermas and Rawls seek principled consensus.',
        refutation: 'Mouffe’s entire work is a fierce *critique* of Rawlsian/Habermasian rational consensus as dangerously depoliticizing.',
      },
      1: {
        trapName: 'Post-Political Technocracy Trap',
        whyTempting: 'Centrist third-way governance bans sharp ideological conflict.',
        refutation: 'Mouffe explicitly blames post-political third-way consensus for fueling right-wing populist backlash.',
      },
      3: {
        trapName: 'Schmittian Collapse Error',
        whyTempting: 'Mouffe engages Carl Schmitt’s concept of the political sympathetically.',
        refutation: 'Mouffe insists on thinking *against* Schmitt’s homogeneous anti-pluralism by keeping plural adversaries inside democracy.',
      },
    },
  },
  {
    id: 'pol-85',
    number: 85,
    tier: 'Advanced',
    subfield: SF.DEMOCRACY_LAW,
    topic: 'Arrow: Independence of Irrelevant Alternatives',
    sourceAnchor: 'Kenneth J. Arrow, Social Choice and Individual Values (1951/1963)',
    stem: 'What does Kenneth Arrow’s axiom of "Independence of Irrelevant Alternatives" (IIA) require of a social welfare function, and how do ordinary plurality elections violate it?',
    options: [
      'Society’s ranking between options A and B must depend solely on individuals’ rankings of A vs. B—violated whenever adding or removing a non-winning third "spoiler" candidate C flips who wins between A and B',
      'Voters must remain ignorant of every candidate’s biographical identity when casting ballots',
      'A candidate ranked last by every citizen may still win if campaign funding exceeds a threshold',
      'Every voter’s preference intensity must be weighted identically through cardinal numerical scores',
    ],
    correctIndex: 0,
    correctExplanation:
      'IIA requires that collective choice between A and B remain invariant to changes in how voters rank an outside option C. Standard plurality and Borda-count elections violate IIA routinely via spoiler candidates splitting votes between A and B.',
    teachingTakeaway:
      'IIA is the anti-spoiler axiom: whether you like C shouldn’t reverse how the group ranks A vs. B—yet no non-dictatorial ordinal rule preserves IIA alongside Arrow’s other conditions.',
    distractorAnalysis: {
      1: {
        trapName: 'Rawlsian Veil Intrusion',
        whyTempting: '"Ignorance" echoes the veil of ignorance.',
        refutation: 'Arrow’s voters know full preference rankings over all candidates; IIA regulates informational dependence between options.',
      },
      2: {
        trapName: 'Weak Pareto Confusion',
        whyTempting: 'Unanimous bottom-ranking violates Pareto efficiency.',
        refutation: 'That describes violating Weak Pareto (if everyone prefers A to C, society shouldn’t pick C), not IIA.',
      },
      3: {
        trapName: 'Cardinal Scoring Conflation',
        whyTempting: 'Cardinal range voting actually satisfies IIA!',
        refutation: 'Arrow’s framework restricts inputs to ordinal rankings *without* cardinal intensity scores—which is why Sen expands to cardinal inputs to escape Arrow.',
      },
    },
  },
  {
    id: 'pol-86',
    number: 86,
    tier: 'Advanced',
    subfield: SF.DEMOCRACY_LAW,
    topic: 'Waldron: Core Case Against Judicial Review',
    sourceAnchor: 'Jeremy Waldron, "The Core of the Case Against Judicial Review" (Yale Law Journal, 2006)',
    stem: 'Assuming democratic legislatures and courts both function in reasonably healthy rights-respecting societies, why does Jeremy Waldron reject strong-form judicial strike-down of statutes?',
    options: [
      'Because Waldron holds moral rights are purely fictional constructs with no place in public debate',
      'Because unelected courts settle good-faith disagreements about rights by narrow judicial majority vote anyway, while disenfranchising citizens’ equal "right of rights" to participate in deciding shared laws',
      'Because written constitutions lack binding legal status unless renewed by popular convention every five years',
      'Because judges invariably support conservative property owners against democratic welfare laws',
    ],
    correctIndex: 1,
    correctExplanation:
      'Waldron argues that when rights-committed citizens disagree earnestly on hard issues (e.g., hate speech, campaign limits), empowering nine judges who split 5–4 disrespects equal political citizenship and legalizes moral debate around arcane precedent instead of open democratic reason.',
    teachingTakeaway:
      'Waldron’s punchline: Courts don’t replace majority voting with moral certainty—they replace *citizen* majority voting with *5–4 judicial* majority voting.',
    distractorAnalysis: {
      0: {
        trapName: 'Moral Skepticism Trap',
        whyTempting: 'Bentham mocked natural rights as "nonsense upon stilts."',
        refutation: 'Waldron is a passionate moral realist about rights who simply asks *which institution* should decide good-faith disagreements over rights.',
      },
      2: {
        trapName: 'Jeffersonian Generational Rule',
        whyTempting: 'Jefferson suggested constitutions expire every 19 years.',
        refutation: 'Waldron accepts enduring constitutional traditions and even *weak-form* judicial review (declaring incompatibility for legislative reconsideration).',
      },
      3: {
        trapName: 'Crass Ideological Determinism',
        whyTempting: 'Critics cite the *Lochner* era against courts.',
        refutation: 'While Waldron doubts courts hold superior outcomes, his *core* procedural argument holds even when progressive judges win—it’s a democratic legitimacy argument.',
      },
    },
  },
  {
    id: 'pol-87',
    number: 87,
    tier: 'Advanced',
    subfield: SF.GLOBAL_HIST,
    topic: 'Rawls: Law of Peoples & Duty of Assistance',
    sourceAnchor: 'John Rawls, The Law of Peoples (1999), §§8–16',
    stem: 'In The Law of Peoples (1999), how does Rawls characterize affluent societies’ international distributive duties toward "burdened societies"?',
    options: [
      'A perpetual global Difference Principle transferring wealth until the globally worst-off individual maximizes income',
      'Zero normative duties beyond voluntary charitable disaster relief following natural earthquakes',
      'Strict unilateral military intervention replacing every non-liberal constitution with secular egalitarian democracy',
      'A transitional Duty of Assistance aimed at helping burdened societies build decent, self-sustaining political institutions—stopping once basic decency is secured without pursuing perpetual global equality',
    ],
    correctIndex: 3,
    correctExplanation:
      'Rawls rejects extending his domestic Difference Principle globally; instead, well-ordered liberal and "decent hierarchical" peoples owe a bounded *Duty of Assistance* with a clear cut-off target (decent self-governing institutions), leaving wide cross-national wealth gaps permissible.',
    teachingTakeaway:
      'Domestic Rawls = permanent Difference Principle; International Rawls = cut-off Duty of Assistance ending once decent institutions work.',
    distractorAnalysis: {
      0: {
        trapName: 'Beitz/Cosmopolitan Projection',
        whyTempting: 'Charles Beitz applied Rawls’s Difference Principle globally in 1979.',
        refutation: 'Rawls explicitly rejects Beitz’s global Difference Principle in §16 of *The Law of Peoples*.',
      },
      1: {
        trapName: 'Realist Minimalism Error',
        whyTempting: 'Statists resist global welfare transfers.',
        refutation: 'Rawls explicitly treats the Duty of Assistance toward burdened societies as a binding principle of international justice, not optional charity.',
      },
      2: {
        trapName: 'Liberal Imperialism Trap',
        whyTempting: 'Rawls opposes "outlaw states" violating human rights.',
        refutation: 'Rawls insists liberal peoples must *tolerate* peaceful "decent hierarchical peoples" rather than coercively liberalizing them.',
      },
    },
  },

  // --- Expert (Q88-Q100) ---
  {
    id: 'pol-88',
    number: 88,
    tier: 'Expert',
    subfield: SF.CLASSICAL_REP,
    topic: 'Pettit: Antipower & Eyeball Test',
    sourceAnchor: 'Philip Pettit, "Freedom as Antipower" (Ethics, 1996) & Just Freedom (2014)',
    stem: 'Why does Philip Pettit describe welfare protections, legal aid, and labor safeguards as "antipower" rather than an exercise of counter-domination?',
    options: [
      'Because welfare stipends turn employees into unchecked masters able to fire their corporate managers arbitrarily',
      'Because antipower dismantles arbitrary power asymmetries by empowering vulnerable agents equally under contestable public rules without granting anyone retaliatory arbitrary mastery over others',
      'Because antipower eliminates all coercive criminal law and state taxation simultaneously',
      'Because antipower measures purely subjective happiness levels regardless of legal subordination',
    ],
    correctIndex: 1,
    correctExplanation:
      'In "Freedom as Antipower," Pettit shows powerlessness isn’t cured by giving victims reciprocal arbitrary power to bully back, but by structural protections (universal standing, basic income/welfare, legal contestation) enabling everyone to pass the "eyeball test" free of deference.',
    teachingTakeaway:
      'Antipower doesn’t swap masters; it levels arbitrary vulnerability so every citizen passes the "eyeball test" without fear.',
    distractorAnalysis: {
      0: {
        trapName: 'Zero-Sum Mastery Confusion',
        whyTempting: 'Assumes empowering workers simply flips domination upward.',
        refutation: 'Antipower is explicitly non-dominating empowerment under transparent, symmetrical legal rules.',
      },
      2: {
        trapName: 'Libertarian Non-Coercion Trap',
        whyTempting: 'Libertarians call taxation coercive.',
        refutation: 'Pettit explicitly defends tax-funded public protections as *non-arbitrary* interference reducing total domination.',
      },
      3: {
        trapName: 'Utilitarian Welfare Swap',
        whyTempting: 'Both support robust social safety nets.',
        refutation: 'Pettit values safety nets specifically for securing independent standing across counterfactual worlds (non-domination), not hedonic pleasure.',
      },
    },
  },
  {
    id: 'pol-89',
    number: 89,
    tier: 'Expert',
    subfield: SF.CONTRACT_OBLIG,
    topic: 'Bodin: Limits on Absolute Sovereignty',
    sourceAnchor: 'Jean Bodin, Six Books of the Commonwealth (1576), Book I, Ch. 8',
    stem: 'Despite defining sovereignty as legibus solutus ("free from positive laws"), what crucial normative limits bind Jean Bodin’s absolute sovereign—setting him apart from Thomas Hobbes?',
    options: [
      'The sovereign must obey laws passed by previous kings and obtain unanimous parliamentary consent for all military treaties',
      'The sovereign is strictly bound by divine/natural law, fundamental constitutional laws of succession (leges imperii), and subjects’ pre-existing private property (barring arbitrary taxation without consent)',
      'The sovereign holds zero authority to appoint judges or issue wartime pardons without papal ratification',
      'Subjects retain an active legal right to impeach the sovereign in civil courts whenever tax rates exceed ten percent',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Book I Ch. 8, Bodin insists legibus solutus frees the prince only from *human positive statutes* (including predecessors’ edicts), while strictly binding the sovereign under divine/natural law, fundamental crown succession laws, and subjects’ property rights (taxing property requires consent of estates).',
    teachingTakeaway:
      'Bodin’s prince is *legally absolute* over civil legislation yet *morally and proprietarily bounded*—unlike Hobbes’s sovereign who defines property itself.',
    distractorAnalysis: {
      0: {
        trapName: 'Parliamentary Precedent Error',
        whyTempting: 'Constitutional monarchs obey predecessors’ statutes.',
        refutation: 'Bodin explicitly says a sovereign *cannot* bind himself or successors by his own positive civil decrees.',
      },
      2: {
        trapName: 'Ultramontane Papal Error',
        whyTempting: 'Medieval Catholic theorists subordinated kings to the Pope.',
        refutation: 'Writing as a French Politique, Bodin defends royal sovereign independence against papal and imperial superiority alike.',
      },
      3: {
        trapName: 'Lockean Court-Trial Trap',
        whyTempting: 'Respecting private property sounds Lockean.',
        refutation: 'Bodin insists subjects have *no legal standing* to prosecute or resist a sovereign even if the sovereign sins against natural law—making Bodin absolutist yet pre-Hobbesian.',
      },
    },
  },
  {
    id: 'pol-90',
    number: 90,
    tier: 'Expert',
    subfield: SF.CONTRACT_OBLIG,
    topic: 'Hobbes: Acquisition vs. Institution',
    sourceAnchor: 'Thomas Hobbes, Leviathan (1651), Ch. XX ("Of Dominion Paternall, and Despoticall")',
    stem: 'In Leviathan Chapter XX, what counterintuitive thesis does Hobbes defend regarding "sovereignty by acquisition" (conquest) versus "sovereignty by institution" (peaceful assembly)?',
    options: [
      'Conquered subjects hold zero obligation to obey a conqueror because promises coerced under fear of the sword are void',
      'Sovereignty by acquisition confers limited conditional authority, whereas sovereignty by institution creates perpetual absolutism',
      'Only sovereignty by acquisition matches the Biblical account of Edenic patriarchy',
      'Both carry identical sovereign rights and binding obligations, because covenants entered out of fear (whether fear of violent neighbors or fear of a victorious conqueror) are equally valid in the state of nature',
    ],
    correctIndex: 3,
    correctExplanation:
      'Hobbes systematically erases the moral difference between peaceful covenanting and submitting to a conqueror: in Ch. XIV & XX, covenants made under fear are completely valid (otherwise *no* state-of-nature covenant motivated by fear of violent death could bind!), granting the conqueror identical sovereign authority.',
    teachingTakeaway:
      'Hobbes’s lethal consistency check: if fear invalidated promises, the social contract itself (born of fear of violent death!) would crumble too.',
    distractorAnalysis: {
      0: {
        trapName: 'Lockean Duress Transplant',
        whyTempting: 'Locke (Second Treatise Ch. XVI) argues conquest gives no moral right over the vanquished.',
        refutation: 'Hobbes explicitly rejects duress-invalidation in Leviathan Ch. XIV & XX, treating fear-motivated submission as valid authorization.',
      },
      1: {
        trapName: 'Asymmetric Authority Myth',
        whyTempting: 'Seems intuitive that voluntary union gives stronger rights than conquest.',
        refutation: 'Hobbes states flatly in Ch. XX: "The Rights, and Consequences of Sovereignty, are the same in both."',
      },
      2: {
        trapName: 'Filmerian Patriarchalism Trap',
        whyTempting: 'Ch. XX also discusses paternal dominion.',
        refutation: 'Hobbes derives even parental dominion not from natural generation/Eden, but from the child’s *tacit covenant* of obedience for preservation—even prioritizing maternal consent first!',
      },
    },
  },
  {
    id: 'pol-91',
    number: 91,
    tier: 'Expert',
    subfield: SF.LIBERTY_LIB,
    topic: 'Rawls: The Proviso in Public Reason',
    sourceAnchor: 'John Rawls, "The Idea of Public Reason Revisited" (1997), §4',
    stem: 'Under Rawls’s "wide view of public political culture" and its Proviso (1997), when may citizens legitimately introduce comprehensive religious or philosophical doctrines in public debate over constitutional essentials?',
    options: [
      'At any time, provided that in due course proper political reasons—grounded in public political values rather than purely sectarian claims—are also presented sufficient to support the advocated measure',
      'Never; public reason imposes a total gag rule barring any mention of religious texts in legislative debates',
      'Only when an official constitutional amendment has already secured a 75% supermajority',
      'Only when the speaker’s comprehensive doctrine belongs to Kantian autonomy or Millian utilitarianism',
    ],
    correctIndex: 0,
    correctExplanation:
      'Revising earlier ambiguities in Political Liberalism, Rawls’s Proviso explicitly welcomes comprehensive doctrines (e.g., abolitionist and civil-rights religious testimonies) into public debate *on condition* that sufficient freestanding public political reasons are presented in due course.',
    teachingTakeaway:
      'The Rawlsian Proviso = bring your deepest conscience/Scripture into public square, *plus* bring shared constitutional reasons in due course.',
    distractorAnalysis: {
      1: {
        trapName: 'Secular Gag-Rule Caricature',
        whyTempting: 'Many critics accuse Rawls of silencing believers in public.',
        refutation: 'Rawls introduced the wide view and Proviso specifically to refute the gag-rule objection and honor Lincoln and King.',
      },
      2: {
        trapName: 'Procedural Threshold Invention',
        whyTempting: 'Public reason applies to constitutional essentials.',
        refutation: 'The Proviso is a moral duty of civility operating continuously in public discourse, not gated by a 75% supermajority.',
      },
      3: {
        trapName: 'Comprehensive Liberal Privilege',
        whyTempting: 'Kant and Mill are central liberal authors.',
        refutation: 'Rawls places Kantianism and Millianism under the exact same Proviso restriction as Christianity or Buddhism.',
      },
    },
  },
  {
    id: 'pol-92',
    number: 92,
    tier: 'Expert',
    subfield: SF.DISTRIBUTIVE,
    topic: 'Cohen: Interpersonal Test & Incentives',
    sourceAnchor: 'G.A. Cohen, Rescuing Justice and Equality (2008), Ch. 1',
    stem: 'How does G.A. Cohen deploy his "interpersonal test" (and his kidnapper analogy) to attack Rawls’s incentives justification for economic inequality under the Difference Principle?',
    options: [
      'By demonstrating that inequality arises purely from differences in physical genetic luck beyond any individual’s voluntary control',
      'By proving that Nozickian self-ownership prohibits progressive income taxes even when they raise minimum wages',
      'By showing that when talented earners demand higher pay to stay productive, they cannot justify that threat directly to the worst-off without acting like a kidnapper who creates the very obstacle ("I won’t work hard unless paid more") they cite as necessary',
      'By arguing that Rawls’s Original Position uses average utility rather than maximin',
    ],
    correctIndex: 2,
    correctExplanation:
      'Cohen’s interpersonal test asks whether an argument survives when spoken first-personally by the talented earner directly to a worst-off worker. Just as a kidnapper cannot call ransom "mutually beneficial" when he controls the harm, talented citizens sincerely affirming the Difference Principle cannot treat their own refusal to work at modest pay as an objective natural constraint.',
    teachingTakeaway:
      'Cohen’s interpersonal test exposes incentive-inequality as a *voluntary refusal* by professed Rawlsians, not an immutable law of economics.',
    distractorAnalysis: {
      0: {
        trapName: 'Standard Luck-Egalitarian Confusion',
        whyTempting: 'Cohen is famous for luck egalitarianism too.',
        refutation: 'The interpersonal test specifically targets *voluntary incentive bargaining choices* by the talented, not brute genetic luck.',
      },
      1: {
        trapName: 'Libertarian Inversion',
        whyTempting: 'Cohen wrote extensively criticizing Nozick.',
        refutation: 'Cohen argues for *more* equality (via personal egalitarian ethos) than Rawls, not libertarian anti-taxation.',
      },
      3: {
        trapName: 'Decision-Rule Misstatement',
        whyTempting: 'Harsanyi vs. Rawls clashes over average utility.',
        refutation: 'Cohen accepts maximin inside the Difference Principle for his internal critique and asks why ethos doesn’t apply it personally.',
      },
    },
  },
  {
    id: 'pol-93',
    number: 93,
    tier: 'Expert',
    subfield: SF.DISTRIBUTIVE,
    topic: 'Parfit: Levelling Down & Priority',
    sourceAnchor: 'Derek Parfit, "Equality and Priority" (Ratio, 1997)',
    stem: 'What precise conceptual distinction enables Derek Parfit’s "Prioritarianism" to avoid the Levelling Down Objection while still prioritizing the worst-off?',
    options: [
      'Prioritarianism values comparative statistical gaps inversely with median income rather than individual suffering',
      'Prioritarianism attaches greater moral weight to gains purely because a recipient stands at a lower absolute well-being level—independently of how anyone else fares—whereas telic egalitarianism assigns intrinsic badness to relational gaps themselves',
      'Prioritarianism rejects all forms of distributive taxation unless unanimously endorsed by the wealthy',
      'Prioritarianism holds that blinding the sighted improves the blind person’s comparative social standing',
    ],
    correctIndex: 1,
    correctExplanation:
      'Parfit differentiates *relational* equality (which must count levelling the better-off down to (50, 50) as "good in one respect") from *non-relational* priority (which weights benefits higher at low absolute altitude, seeing zero good when better-off people fall without helping anyone).',
    teachingTakeaway:
      'Equality is *relative* (cares about gaps -> vulnerable to Levelling Down); Priority is *absolute* (cares about altitude -> immune to Levelling Down).',
    distractorAnalysis: {
      0: {
        trapName: 'Relational Inversion',
        whyTempting: 'Median income sounds statistical.',
        refutation: 'Prioritarianism is explicitly *non-relational*: how well others do doesn’t affect the moral weight of lifting your absolute floor.',
      },
      2: {
        trapName: 'Libertarian Unanimity Trap',
        whyTempting: 'Buchanan relies on unanimity rules.',
        refutation: 'Prioritarianism is an impartial consequentialist/axiological weighting rule supporting aggressive redistribution whenever it helps the worse-off.',
      },
      3: {
        trapName: 'Levelling-Down Attribution Error',
        whyTempting: 'Mentions Parfit’s famous blinding-the-sighted example.',
        refutation: 'Parfit uses the blinding example to *refute telic egalitarianism*, while prioritarianism judges levelling down purely worse.',
      },
    },
  },
  {
    id: 'pol-94',
    number: 94,
    tier: 'Expert',
    subfield: SF.CRITICAL_MARX,
    topic: 'Schmitt: Sovereign Exception vs. Kelsen',
    sourceAnchor: 'Carl Schmitt, Political Theology (1922), Chs. 1–2',
    stem: 'Why does Carl Schmitt open Political Theology (1922) with the famous formula "Sovereign is he who decides on the exception," and against which jurisprudential theory is it primarily aimed?',
    options: [
      'Aimed against H.L.A. Hart’s legal positivism to prove moral principles form part of law',
      'Aimed against Hans Kelsen’s "pure theory of law" (normativism) to argue that abstract legal norms cannot apply themselves during existential crises without a prior, extra-normative sovereign decision',
      'Aimed against Machiavelli’s Discourses to restore Venetian aristocratic harmony',
      'Aimed against Thomas Hobbes to justify parliamentary separation of powers',
    ],
    correctIndex: 1,
    correctExplanation:
      'Schmitt directly attacks Hans Kelsen’s attempt to dissolve state sovereignty completely into a self-contained hierarchy of legal norms; because statutes presuppose a normal order, an existential crisis exposes that legal validity rests ultimately on an uncodifiable sovereign *decision* ("decisionism").',
    teachingTakeaway:
      'Schmitt vs. Kelsen = Decisionism (personal sovereign suspending norms in crisis) vs. Normativism (impersonal pyramid of legal norms).',
    distractorAnalysis: {
      0: {
        trapName: 'Dworkin/Hart Anachronism',
        whyTempting: 'Dworkin attacks Hart’s positivism via moral principles.',
        refutation: 'Schmitt wrote *Political Theology* in 1922 (decades before Hart 1961/Dworkin 1977) specifically targeting Weimar normativist Hans Kelsen.',
      },
      2: {
        trapName: 'Renaissance Misplacement',
        whyTempting: 'Schmitt admired Machiavelli’s political realism.',
        refutation: 'Schmitt’s decisionism engages twentieth-century constitutional emergency clauses, not Venetian guilds.',
      },
      3: {
        trapName: 'Anti-Hobbesian Swap',
        whyTempting: 'Both discuss crisis authority.',
        refutation: 'Schmitt celebrates Hobbes’s *auctoritas, non veritas facit legem* ("authority, not truth, makes law") as his hero against parliamentary division.',
      },
    },
  },
  {
    id: 'pol-95',
    number: 95,
    tier: 'Expert',
    subfield: SF.CRITICAL_MARX,
    topic: 'Habermas vs. Rawls (1995 Debate)',
    sourceAnchor: 'Habermas, "Reconciliation through the Public Use of Reason" (1995) & Rawls, "Reply to Habermas" (1995)',
    stem: 'What core methodological charge does Jürgen Habermas level against John Rawls’s Original Position in their 1995 Journal of Philosophy debate, and how does Rawls reply?',
    options: [
      'Habermas charges that Rawls relies monologically on an armchair philosopher’s veil to settle basic justice principles before real citizens ever deliberate; Rawls replies that Habermas’s own discourse model embeds comprehensive metaphysical claims about communicative reason',
      'Habermas charges that Rawls omits economic redistribution completely; Rawls replies that welfare rights belong exclusively to private charity',
      'Habermas charges that Rawls endorses a coercive world state; Rawls replies that international justice rests on pure power realism',
      'Habermas charges that Rawls rejects human rights altogether; Rawls replies that natural rights precede all language',
    ],
    correctIndex: 0,
    correctExplanation:
      'Habermas objects that Rawls’s philosopher-designed Original Position prejudges constitutional principles prior to actual democratic citizen discourse, turning real citizens into passive heirs of pre-decided theory. Rawls counters that political liberalism stays strictly *political* whereas Habermas’s discourse ethics remains a comprehensive philosophical system.',
    teachingTakeaway:
      '1995 clash: Habermas says Rawls’s OP pre-empts live democratic self-authorship; Rawls says Habermas smuggles comprehensive philosophy into politics.',
    distractorAnalysis: {
      1: {
        trapName: 'Content Denial Error',
        whyTempting: 'Critical theorists often critique capitalism.',
        refutation: 'Habermas praises Rawls’s substantive Difference Principle strongly; their dispute is *procedural/methodological* ("familial dispute").',
      },
      2: {
        trapName: 'Global Theory Displacement',
        whyTempting: 'Both wrote on cosmopolitanism.',
        refutation: 'The 1995 *Journal of Philosophy* exchange specifically debated *Political Liberalism*’s Original Position, stability, and public reason.',
      },
      3: {
        trapName: 'Rights Denial Fabrication',
        whyTempting: 'Clashes over rights foundations are common.',
        refutation: 'Both deeply defend basic constitutional rights, disagreeing over monological constructivism vs. discursive co-originality.',
      },
    },
  },
  {
    id: 'pol-96',
    number: 96,
    tier: 'Expert',
    subfield: SF.DEMOCRACY_LAW,
    topic: 'Estlund: Epistemic Proceduralism vs. Epistocracy',
    sourceAnchor: 'David Estlund, Democratic Authority (2008), Chs. 1, 6, 11',
    stem: 'On what grounds does David Estlund’s "epistemic proceduralism" reject both pure proceduralism (such as coin-flip equality) and "epistocracy" (rule or weighted votes for educated experts)?',
    options: [
      'Pure proceduralism fails because random coin flips share fairness without epistemic truth-tracking, while epistocracy fails the "demographic objection"—any actionable competency test correlates with contested demographic biases reasonable citizens can reject',
      'Pure proceduralism requires mandatory voting fines, while epistocracy violates Arrow’s IIA axiom',
      'Pure proceduralism ignores economic welfare, while epistocracy turns judges into Schmittian dictators',
      'Pure proceduralism requires unanimous agreement, while epistocracy lacks mathematical proof under Condorcet',
    ],
    correctIndex: 0,
    correctExplanation:
      'Estlund’s "Queen for a Day" test defeats pure fairness proceduralism (flipping a coin respects equality yet lacks political authority), while his Qualified Acceptability Requirement + *demographic objection* defeats epistocracy: even if experts exist, reasonable citizens can reject any voter-competency exam as demographically skewed.',
    teachingTakeaway:
      'Estlund threads the needle: Coin flips aren’t enough (need epistemic merit), yet expert tests fail Qualified Acceptability (demographic bias objection).',
    distractorAnalysis: {
      1: {
        trapName: 'Axiom Mixing Error',
        whyTempting: 'Both Arrow and Estlund evaluate voting procedures.',
        refutation: 'Estlund rejects epistocracy via normative legitimacy (Qualified Acceptability / demographic bias), not Arrow’s IIA.',
      },
      2: {
        trapName: 'Schmittian Inflation',
        whyTempting: 'Epistocracy limits voting power.',
        refutation: 'Estlund engages serious analytic epistocrats (like Mill’s plural voting or Brennan), not totalitarian dictatorship.',
      },
      3: {
        trapName: 'Condorcet Misattribution',
        whyTempting: 'Condorcet compares competent voters vs. average voters.',
        refutation: 'Pure proceduralism relies on majoritarian fairness, not unanimity, and Condorcet actually favors competent weights *mathematically*—which is why Estlund relies on *normative acceptability* to block epistocracy.',
      },
    },
  },
  {
    id: 'pol-97',
    number: 97,
    tier: 'Expert',
    subfield: SF.DEMOCRACY_LAW,
    topic: 'Lafont: Mini-Publics & Democratic Shortcuts',
    sourceAnchor: 'Cristina Lafont, Democracy Without Shortcuts (2020), Ch. 4',
    stem: 'Why does Cristina Lafont warn against empowering randomly selected citizen assemblies ("lottocratic mini-publics") to bypass mass public debate and enact binding laws directly?',
    options: [
      'Because random statistical sampling invariably selects wealthier elite citizens than party elections',
      'Because if ordinary non-selected citizens must blindly defer to a small statistical microcosm’s decisions without participating in the reasoning, democratic self-authorship collapses into a paternalistic shortcut',
      'Because deliberative mini-publics forbid expert scientific testimony from reaching participants',
      'Because citizen assemblies always violate Condorcet’s binary preference independence theorem',
    ],
    correctIndex: 1,
    correctExplanation:
      'Lafont argues that even when a 100-person sortition panel mirrors demographic statistics, the remaining 99.99% of citizens did not undergo that deliberation; expecting the public to obey blindly replicates elite deference rather than participatory democratic self-rule.',
    teachingTakeaway:
      'Lafont’s rule: mini-publics should *inform and mobilize* mass public deliberation, never *substitute* for citizens’ own judgment.',
    distractorAnalysis: {
      0: {
        trapName: 'Empirical Inversion',
        whyTempting: 'Elections routinely skew wealthy.',
        refutation: 'Sortition *solves* the electoral wealth-skew empirically—Lafont’s objection is normative, granting that statistical representativeness succeeds!',
      },
      2: {
        trapName: 'Procedure Misdescription',
        whyTempting: 'Mini-publics structure information carefully.',
        refutation: 'Real citizens’ assemblies explicitly feature balanced expert witness testimony.',
      },
      3: {
        trapName: 'Theorem Misnaming',
        whyTempting: 'Combines Condorcet and Arrow buzzwords.',
        refutation: 'Condorcet’s theorem has no "binary preference independence theorem," and Lafont’s argument concerns participatory legitimacy, not social choice axioms.',
      },
    },
  },
  {
    id: 'pol-98',
    number: 98,
    tier: 'Expert',
    subfield: SF.GLOBAL_HIST,
    topic: 'Nagel vs. Abizadeh: Border Coercion',
    sourceAnchor: 'Thomas Nagel, "The Problem of Global Justice" (2005); Arash Abizadeh, "Democratic Theory and Border Coercion" (2008)',
    stem: 'How does Arash Abizadeh turn Thomas Nagel’s own "statist coercion" premise against sovereign states’ unilateral right to close borders to non-citizens?',
    options: [
      'By proving that Nagel actually defended a coercive world government in his earlier book Equality and Partiality',
      'By showing that national borders themselves coercively exclude millions of foreigners under threat of force—triggering a duty of democratic justification toward those coerced outsiders under Nagel/autonomy premises',
      'By demonstrating that international trade treaties abolish domestic criminal law jurisdiction completely',
      'By arguing that only shared linguistic heritage triggers distributive justice duties across borders',
    ],
    correctIndex: 1,
    correctExplanation:
      'Nagel holds socioeconomic justice requires shared sovereign coercion; Abizadeh exposes that border walls, visas, and armed deportation patrols are coercive state acts directly restricting non-citizens’ freedom—so excluding foreigners unilaterally violates the democratic coercion principle itself.',
    teachingTakeaway:
      'Abizadeh’s jujitsu move on Nagel: borders aren’t passive fences—they are *coercive laws enforced against foreigners*, triggering justification to them!',
    distractorAnalysis: {
      0: {
        trapName: 'Biographical Fabrication',
        whyTempting: 'Nagel wrote *Equality and Partiality* (1991).',
        refutation: 'Nagel consistently expressed deep skepticism toward global egalitarianism without world sovereignty, never advocating an immediate coercive world super-state.',
      },
      2: {
        trapName: 'Sovereignty Erasure Error',
        whyTempting: 'Cosmopolitans stress globalization.',
        refutation: 'Abizadeh focuses specifically on *border coercion* against would-be migrants, not claiming domestic criminal jurisdiction vanishes.',
      },
      3: {
        trapName: 'Nationalist Inversion',
        whyTempting: 'David Miller stresses shared national culture.',
        refutation: 'Abizadeh’s argument is cosmopolitan and coercion-based, rejecting cultural nationalism as sufficient warrant for unilateral exclusion.',
      },
    },
  },
  {
    id: 'pol-99',
    number: 99,
    tier: 'Expert',
    subfield: SF.GLOBAL_HIST,
    topic: 'Pogge: Resource & Borrowing Privileges',
    sourceAnchor: 'Thomas Pogge, World Poverty and Human Rights (2002), Chs. 4 & 6',
    stem: 'Why do the "international resource privilege" and "international borrowing privilege" play such a central philosophical role in Thomas Pogge’s case for global distributive reform?',
    options: [
      'They illustrate how global institutions grant sovereign-theft rights to coup dictators—transforming affluent nations’ failure to reform global rules from passive omission into active negative-duty harm',
      'They prove that developing nations possess absolute natural rights to free unrestricted technological patents without compensation',
      'They demonstrate that domestic authoritarian regimes owe zero moral blame for internal corruption',
      'They establish that Rawls’s Duty of Assistance already solves global poverty without changing international banking law',
    ],
    correctIndex: 0,
    correctExplanation:
      'Because affluent states recognize any ruthless junta holding effective force as rightful seller of natural resources and borrower of sovereign debt, global markets bankroll coups and saddled poverty—converting global poverty into an active *negative duty violation* by rich nations.',
    teachingTakeaway:
      'Pogge’s leverage: even if you reject positive charity duties completely, recognizing dictators’ right to sell stolen oil/debt breaks the *negative duty not to harm*.',
    distractorAnalysis: {
      1: {
        trapName: 'Patent Scope Error',
        whyTempting: 'Pogge separately critiques WTO TRIPS pharmaceutical patents.',
        refutation: 'Resource and borrowing privileges specifically concern sovereign resource sales and debt contracts by illegitimate rulers, not free tech patents globally.',
      },
      2: {
        trapName: 'Blame-Erasure Distortion',
        whyTempting: 'Critics accuse Pogge of letting local tyrants off the hook.',
        refutation: 'Pogge emphasizes shared causal responsibility: tyrants are brutally culpable *and* global rules richly incentivize and sustain their tyranny.',
      },
      3: {
        trapName: 'Rawlsian Harmonization Trap',
        whyTempting: 'Rawlsian defenders try folding institutional reform into Duty of Assistance.',
        refutation: 'Pogge explicitly attacks Rawls’s Law of Peoples for ignoring how external global economic rules drive domestic dysfunction.',
      },
    },
  },
  {
    id: 'pol-100',
    number: 100,
    tier: 'Expert',
    subfield: SF.GLOBAL_HIST,
    topic: 'Reparations: Non-Identity & Táíwò’s Constructive View',
    sourceAnchor: 'Olúfẹ́mi O. Táíwò, Reconsidering Reparations (2022); Jeremy Waldron (1992); Derek Parfit (1984)',
    stem: 'How does Olúfẹ́mi Táíwò’s "constructive view" of reparations overcome both Derek Parfit’s Non-Identity Problem and Jeremy Waldron’s Supersession Thesis?',
    options: [
      'By denying that colonial slavery ever shaped present global capital accumulation or climate vulnerability',
      'By reorienting reparations from backward-looking metaphysical counterfactual compensation of specific descendants toward forward-looking global redistribution building equitable economic and climate institutions',
      'By confining reparations strictly to individual cash restitution paid out of living perpetrators’ personal bank accounts',
      'By accepting Waldron’s claim that changed ecological scarcity automatically erases all obligations from colonial dispossession',
    ],
    correctIndex: 1,
    correctExplanation:
      'Traditional backward-looking reparations stumble over Non-Identity (living descendants wouldn’t exist absent historical upheaval) and Waldron’s Supersession (changed circumstances alter old property baselines). Táíwò’s constructive view treats empire/slavery as building our *unjust present world system*, demanding forward-looking structural transformation and climate justice.',
    teachingTakeaway:
      'Táíwò pivots reparations from "paying counterfactual ghosts" (Non-Identity trap) to "rebuilding the unjust global architecture built by empire."',
    distractorAnalysis: {
      0: {
        trapName: 'Historical Denial Inversion',
        whyTempting: 'Conservatives minimize empire’s ongoing legacy.',
        refutation: 'Táíwò centers colonial slavery and imperialism as the foundational architects of today’s global economy and climate crisis.',
      },
      2: {
        trapName: 'Strict Tort-Liability Trap',
        whyTempting: 'Harm-repair models look for living individual tortfeasors.',
        refutation: 'Limiting claims to living individual wrongdoers is precisely the legalistic liability trap Táíwò replaces.',
      },
      3: {
        trapName: 'Supersession Surrender Error',
        whyTempting: 'Waldron argues historic land claims can fade under changed scarcity.',
        refutation: 'Táíwò shows *present ongoing structural distribution and climate risk* remain un-superseded unjust legacies demanding structural repair.',
      },
    },
  },

  // ==================== SET III: Q101-Q150 ====================
  // --- Basic (Q101-Q110) ---
  {
    id: 'pol-101',
    number: 101,
    tier: 'Basic',
    subfield: SF.CLASSICAL_REP,
    topic: 'Plato: Ship of State Analogy',
    sourceAnchor: 'Plato, Republic (c. 375 BCE), Book VI (488a–489c)',
    stem: 'What political point does Plato’s "Ship of State" allegory in Book VI of the Republic illustrate?',
    options: [
      'Naval democracies outperform land-based aristocracies in maritime commerce',
      'Sailors naturally elect the most experienced navigator without needing formal education',
      'Democratic power-seeking rewards persuasive flatterers over genuine navigators who know the "true art" of ruling by the stars and seasons',
      'Philosophers should abandon cities entirely because political navigation is mathematically impossible',
    ],
    correctIndex: 2,
    correctExplanation:
      'In the Ship of State, quarrelsome sailors clamor to seize the helm despite lacking navigational knowledge of stars, wind, and seasons, dismissing the genuine star-gazing pilot as a "useless stargazer"—dramatizing why popular persuasion diverges from political expertise.',
    teachingTakeaway:
      'The Ship of State targets rhetoric over knowledge: winning votes from passengers doesn’t mean knowing how to steer through storms.',
    distractorAnalysis: {
      0: {
        trapName: 'Thucydidean Historical Conflation',
        whyTempting: 'Athens was historically a naval democracy.',
        refutation: 'Plato uses the ship metaphor critically to expose Athenian democratic faction, not praise naval commerce.',
      },
      1: {
        trapName: 'Optimistic Populist Reversal',
        whyTempting: 'Condorcet-style arguments trust crowds to spot competence.',
        refutation: 'Plato explicitly depicts the sailors as ignorant and drugging the shipowner rather than spotting real competence.',
      },
      3: {
        trapName: 'Cynic Quietism Trap',
        whyTempting: 'Plato admits philosophers seem useless in corrupt democracies.',
        refutation: 'Plato insists the flaw lies with the crew refusing to invite the pilot, not the impossibility of philosophical statesmanship.',
      },
    },
  },
  {
    id: 'pol-102',
    number: 102,
    tier: 'Basic',
    subfield: SF.CLASSICAL_REP,
    topic: 'Cicero: Res Publica as Common Partnership',
    sourceAnchor: 'Cicero, De Re Publica (c. 54–51 BCE), Book I, §39',
    stem: 'How does Marcus Tullius Cicero define a true commonwealth (res publica / res populi) in De Re Publica I.39?',
    options: [
      'Any territorial empire ruled peacefully by a standing professional military',
      'A purely private economic marketplace stripped of religious and civic traditions',
      'A direct assembly excluding written statutes in favor of spontaneous popular will',
      'An assemblage of a multitude united by shared agreement on justice (iuris consensu) and partnership in common advantage (utilitatis communione)',
    ],
    correctIndex: 3,
    correctExplanation:
      'Cicero’s canonical formula defines a people (populus) not as any random crowd, but as a gathering bound together by shared legal justice (*iuris consensu*) and common utility (*utilitatis communione*)—meaning lawless tyrannies are not true republics at all.',
    teachingTakeaway:
      'Cicero’s formula: No justice = no *res publica* ("commonwealth"); a gang of pirates or a tyrant isn’t a genuine state.',
    distractorAnalysis: {
      0: {
        trapName: 'Weberian Force Reduction',
        whyTempting: 'Modern state definitions stress monopoly of legitimate physical violence.',
        refutation: 'Cicero insists moral-legal justice and common benefit define a true commonwealth—Augustine later disputes Cicero’s moral criterion in City of God.',
      },
      1: {
        trapName: 'Night-Watchman Projection',
        whyTempting: 'Locke stresses property protection.',
        refutation: 'Cicero links republican civic duty intimately with virtue, law, and ancestral moral custom.',
      },
      2: {
        trapName: 'Anti-Legal Populism',
        whyTempting: 'Mentions "res populi" (property of the people).',
        refutation: 'Cicero places *iuris consensu* (agreement on law/right) at the center and distrusts lawless mob rule.',
      },
    },
  },
  {
    id: 'pol-103',
    number: 103,
    tier: 'Basic',
    subfield: SF.CONTRACT_OBLIG,
    topic: 'Hobbes: Contracts Made Under Fear',
    sourceAnchor: 'Thomas Hobbes, Leviathan (1651), Ch. XIV',
    stem: 'Why does Thomas Hobbes explicitly affirm in Leviathan Chapter XIV that covenants entered into out of fear in the state of nature remain valid and binding?',
    options: [
      'Because without fear-based covenants, even agreements made in civil war or under threat of violent death to erect the sovereign would become void',
      'Because private threats by robbers hold superior moral authority over statutory civil law',
      'Because Locke and Rousseau agreed fear automatically creates fiduciary trust',
      'Because the sovereign uses torture inside civil courts to confirm citizens’ ongoing allegiance',
    ],
    correctIndex: 0,
    correctExplanation:
      'Hobbes points out that if fear rendered promises invalid, the foundational social covenant itself (motivated by fear of violent death in the state of nature) would collapse. In civil society, however, civil law voids private extortion because the sovereign takes over security.',
    teachingTakeaway:
      'Hobbes keeps fear-promises binding in the state of nature (if you promise ransom to a captor, keep it unless civil law forbids), preserving the social covenant’s validity.',
    distractorAnalysis: {
      1: {
        trapName: 'Civil Law Confusion',
        whyTempting: 'Hobbes literally says ransom covenants bind in the state of nature.',
        refutation: 'Once a commonwealth exists, civil statutes override private extortion—the sovereign’s law, not robbers, holds public authority.',
      },
      2: {
        trapName: 'Contractarian Homogenization',
        whyTempting: 'Groups classic contractarians together.',
        refutation: 'Locke (Second Treatise §176) and Rousseau (Social Contract I.3–4) explicitly *deny* that coerced submission to force yields moral obligation.',
      },
      3: {
        trapName: 'Authoritarian Caricature',
        whyTempting: 'Hobbes favors stern sovereign enforcement.',
        refutation: 'Hobbes opposes needless cruelty and bases validity on rational self-preserving authorization, not courtroom torture.',
      },
    },
  },
  {
    id: 'pol-104',
    number: 104,
    tier: 'Basic',
    subfield: SF.CONTRACT_OBLIG,
    topic: 'Locke: Dissolution of Government vs. Society',
    sourceAnchor: 'John Locke, Second Treatise of Government (1689), Ch. XIX (§§211–222)',
    stem: 'In Chapter XIX of Locke’s Second Treatise, what crucial difference separates the "dissolution of government" from the "dissolution of society"?',
    options: [
      'Dissolving government forces every citizen instantaneously back into solitary pre-social nature without mutual moral bonds',
      'Dissolving society happens peacefully through regular parliamentary elections, whereas dissolving government requires foreign invasion',
      'When a tyrannical government breaches its trust, political authority reverts to the civil community ("society"), which can appoint a new legislature without collapsing back into Hobbesian chaos',
      'Locke uses both terms interchangeably because Hobbes proved society cannot exist without an armed monarch',
    ],
    correctIndex: 2,
    correctExplanation:
      'To defeat the fear that resisting a tyrant plunges everyone back into a state of war of all against all, Locke distinguishes two steps: the social compact forming *civil society* survives intact even when citizens dissolve a corrupt *government* and reconstitute a fresh legislature.',
    teachingTakeaway:
      'Two-stage Lockean safeguard: Society stays intact -> only the fiduciary *government* gets dissolved and replaced!',
    distractorAnalysis: {
      0: {
        trapName: 'Hobbesian Fear Trap',
        whyTempting: 'Hobbes warns rejecting the sovereign returns everyone straight to anarchic war.',
        refutation: 'Locke created the society/government split *specifically* to refute Hobbes’s catastrophic either/or.',
      },
      1: {
        trapName: 'External/Internal Reversal',
        whyTempting: 'Locke notes foreign conquest *does* destroy society itself (§211).',
        refutation: 'External conquest dissolves *society*, whereas domestic legislative/executive betrayal dissolves only *government*.',
      },
      3: {
        trapName: 'Terminology Collapse',
        whyTempting: 'Both phrases open Chapter XIX.',
        refutation: 'Section 211 explicitly opens: "He that will with any clearness speak of the Dissolution of Government, ought in the first place to distinguish between the Dissolution of the Society, and the Dissolution of the Government."',
      },
    },
  },
  {
    id: 'pol-105',
    number: 105,
    tier: 'Basic',
    subfield: SF.LIBERTY_LIB,
    topic: 'Mill: Tyranny of the Majority',
    sourceAnchor: 'John Stuart Mill, On Liberty (1859), Ch. I',
    stem: 'Why does John Stuart Mill warn in On Liberty Chapter I that democratic self-government fails to automatically eliminate the "tyranny of the majority"?',
    options: [
      'Because electoral majorities always elect hereditary monarchs over parliaments',
      'Because written constitutions prohibit citizens from criticizing elected officials',
      'Because only aristocratic upper chambers defend free market property rights',
      'Because society itself exercises a pervasive informal tyranny—imposing custom, stigma, and conformity on souls beyond statutory fines or prison',
    ],
    correctIndex: 3,
    correctExplanation:
      'Mill argues "the people" who exercise power are not always the same people over whom power is exercised; worse, social opinion exercises a "social tyranny more formidable than many kinds of political oppression," penetrating daily life and enslaving individuality.',
    teachingTakeaway:
      'Mill’s Harm Principle checks *both* legal coercion *and* suffocating social stigma ("tyranny of prevailing opinion and feeling").',
    distractorAnalysis: {
      0: {
        trapName: 'Historical Error',
        whyTempting: 'Napoleon III rose via plebiscite in France.',
        refutation: 'Mill analyzes structural democratic majority conformity broadly, not specifically electing hereditary kings.',
      },
      1: {
        trapName: 'Censorship Fabrication',
        whyTempting: 'Focuses on legal speech bans.',
        refutation: 'Mill’s point is precisely that *even without legal bans*, informal social ostracism chills unconventional living.',
      },
      2: {
        trapName: 'Burkean Elitism Projection',
        whyTempting: 'Conservative theorists distrust popular houses.',
        refutation: 'Mill advocates expanded suffrage and representative democracy alongside proportional checks and individual liberty.',
      },
    },
  },
  {
    id: 'pol-106',
    number: 106,
    tier: 'Basic',
    subfield: SF.DISTRIBUTIVE,
    topic: 'Van Parijs: Real Freedom & Basic Income',
    sourceAnchor: 'Philippe Van Parijs, Real Freedom for All (1995), Chs. 1–4',
    stem: 'In Philippe Van Parijs’s defense of an unconditional Universal Basic Income (UBI), what defines "real freedom" in contrast to purely "formal freedom"?',
    options: [
      'Formal freedom requires universal state ownership of every business, whereas real freedom bans all taxation',
      'Real freedom requires not only immunity from coercion and self-ownership (formal freedom), but also the material means to pursue whatever life one might wish to live',
      'Real freedom grants citizens wealth only after proving lifelong full-time employment in manufacturing',
      'Real freedom restricts basic income exclusively to citizens possessing high inherited job rents',
    ],
    correctIndex: 1,
    correctExplanation:
      'Van Parijs defines a "real-libertarian" society as maximizing the highest sustainable unconditional basic income for all—combining formal security/self-ownership with the actual material opportunity (means) to say yes or no to bad jobs and realize chosen plans.',
    teachingTakeaway:
      'Formal freedom = nobody locks your door; Real freedom = you also hold unconditional material resources ("highest sustainable basic income") to walk through it.',
    distractorAnalysis: {
      0: {
        trapName: 'Ideological Swap',
        whyTempting: 'Libertarians call taxation unfreedom.',
        refutation: 'Van Parijs explicitly defends capital/wealth/job-rent taxation inside market economies to fund unconditional UBI.',
      },
      2: {
        trapName: 'Workfare Confusion',
        whyTempting: 'Standard welfare programs attach work requirements.',
        refutation: 'Van Parijs famously defends paying *unconditional* basic income even to "Malibu surfers" ("Real Freedom for All" Ch. 4), grounded in taxing scarce job-rents.',
      },
      3: {
        trapName: 'Rent-Distribution Inversion',
        whyTempting: 'Van Parijs identifies employment rents as a tax base.',
        refutation: 'Job rents belong *disproportionately* to lucky jobholders and are *taxed* to distribute UBI equally to everyone, including non-holders.',
      },
    },
  },
  {
    id: 'pol-107',
    number: 107,
    tier: 'Basic',
    subfield: SF.CRITICAL_MARX,
    topic: 'Marx: Surplus Value & Exploitation',
    sourceAnchor: 'Karl Marx, Capital, Vol. I (1867), Chs. 6–7',
    stem: 'In Karl Marx’s Capital Volume I, how does industrial capitalism generate "surplus value" even when workers and capitalists exchange equivalents fairly on the market?',
    options: [
      'Capitalists systematically violate price laws by cheating customers at retail checkout counters',
      'Machines spontaneously create new economic value without living human labor',
      'Capitalists purchase the unique commodity *labor-power* at its reproduction value (wage), yet extract more hours of actual living labor in production than needed to reproduce that wage',
      'State central banks print paper money exceeding gold reserves each quarter',
    ],
    correctIndex: 2,
    correctExplanation:
      'Marx solves the puzzle of profit under equivalent exchange by separating *labor-power* (capacity to work, bought at its cost of daily subsistence) from actual *labor* performed on the shop floor: the worker creates value covering their wage in, say, 4 hours, while working 8–10 hours, generating unpaid *surplus value*.',
    teachingTakeaway:
      'Marx’s secret of profit: You don’t have to steal at the market gate—buy *labor-power* fairly at subsistence cost, then extract longer *living labor* inside the factory.',
    distractorAnalysis: {
      0: {
        trapName: 'Mercantilist Cheating Error',
        whyTempting: 'Buy-cheap-sell-dear explains merchant arbitrage.',
        refutation: 'Marx deliberately *assumes* all commodities exchange at full equal value so he can explain industrial surplus value structurally without cheating.',
      },
      1: {
        trapName: 'Constant Capital Confusion',
        whyTempting: 'Automation clearly boosts physical productivity.',
        refutation: 'In Marx’s framework, machinery ("constant capital") transfers only its own stored past value piecemeal; *living variable labor* alone creates fresh net value.',
      },
      3: {
        trapName: 'Monetarist Transplant',
        whyTempting: 'Modern macroeconomics focuses on inflation and fiat credit.',
        refutation: 'Marx analyzes surplus value at the level of commodity labor-time prior to monetary credit distortion.',
      },
    },
  },
  {
    id: 'pol-108',
    number: 108,
    tier: 'Basic',
    subfield: SF.CRITICAL_MARX,
    topic: 'Arendt: Statelessness & "Right to Have Rights"',
    sourceAnchor: 'Hannah Arendt, The Origins of Totalitarianism (1951), Ch. 9',
    stem: 'What bitter irony did Hannah Arendt diagnose from the plight of stateless refugees in Europe when formulating the phrase "the right to have rights"?',
    options: [
      'Refugees gained superior legal standing over domestic citizens through United Nations charters',
      'Stateless persons rejected universal human rights voluntarily in favor of religious isolation',
      'International trade unions guaranteed refugees full voting participation across host borders',
      'The moment people lost national political membership and became "nothing but human," supposedly inalienable natural human rights proved unenforceable because rights depend on belonging to an organized political community',
    ],
    correctIndex: 3,
    correctExplanation:
      'Arendt shows that when totalitarian regimes stripped minorities of citizenship—reducing them to pure abstract "human beings" as envisioned by 1789 Declarations—nobody existed to enforce their rights. The foundational human right is therefore "a right to have rights": guaranteed membership in a political community.',
    teachingTakeaway:
      'Arendt’s paradox: When refugees became *nothing but* human beings (stateless), "inalienable human rights" evaporated—proving civic membership comes first.',
    distractorAnalysis: {
      0: {
        trapName: 'Post-War Optimism Fallacy',
        whyTempting: 'The 1948 Universal Declaration aimed to protect refugees.',
        refutation: 'Arendt wrote Ch. 9 precisely showing paper declarations without guaranteed political membership failed millions of stateless persons.',
      },
      1: {
        trapName: 'Voluntary Withdrawal Myth',
        whyTempting: 'Some sectarian groups avoid secular politics.',
        refutation: 'Denationalized minorities were forcibly stripped of citizenship and shoved into internment and stateless limbo.',
      },
      2: {
        trapName: 'Cosmopolitan Fiction',
        whyTempting: 'Labor solidarity crossed borders rhetorically.',
        refutation: 'Interwar European states treated stateless persons as unwelcome anomalies outside domestic legal standing.',
      },
    },
  },
  {
    id: 'pol-109',
    number: 109,
    tier: 'Basic',
    subfield: SF.DEMOCRACY_LAW,
    topic: 'Sunstein: Incompletely Theorized Agreements',
    sourceAnchor: 'Cass R. Sunstein, Legal Reasoning and Political Conflict (1996), Ch. 2',
    stem: 'What does Cass Sunstein mean by an "incompletely theorized agreement" in democratic legal and political decision-making?',
    options: [
      'A practical convergence among diverse citizens or judges on a concrete case outcome or narrow mid-level rule despite deep disagreement over abstract foundational moral theories',
      'An unconstitutional statute drafted hastily without legislative committee hearings',
      'A philosophical consensus on foundational Kantian ethics before considering concrete cases',
      'A parliamentary deadlock preventing courts from issuing any legal verdicts',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sunstein demonstrates that pluralistic societies resolve disputes smoothly when individuals who fiercely disagree at high theoretical levels (utilitarianism vs. Kantianism vs. theology) agree directly on specific concrete legal protections or analogical rules.',
    teachingTakeaway:
      'Incompletely theorized agreements = agreeing *what to do* on a concrete case without forcing everyone to agree *why* at the highest philosophical altitude.',
    distractorAnalysis: {
      1: {
        trapName: 'Literal "Incomplete" Misreading',
        whyTempting: '"Incomplete" sounds sloppy or hasty.',
        refutation: 'Sunstein celebrates incomplete theorization as a *wise, deliberate* democratic virtue conserving moral respect and lowering decision costs.',
      },
      2: {
        trapName: 'Top-Down Deduction Swap',
        whyTempting: 'High moral philosophy works top-down from first principles.',
        refutation: 'Sunstein contrasts bottom-up/mid-level convergence directly against top-down comprehensive philosophical deduction.',
      },
      3: {
        trapName: 'Paralysis Confusion',
        whyTempting: 'Foundational disagreement often causes deadlock.',
        refutation: 'Incompletely theorized agreements *break* deadlock precisely by letting judges issue settled rulings without settling deep theory.',
      },
    },
  },
  {
    id: 'pol-110',
    number: 110,
    tier: 'Basic',
    subfield: SF.GLOBAL_HIST,
    topic: 'Kant: Hospitality vs. Settlement Right',
    sourceAnchor: 'Immanuel Kant, Toward Perpetual Peace (1795), Third Definitive Article',
    stem: 'In the Third Definitive Article of Toward Perpetual Peace, what exact scope does Kant assign to universal "Cosmopolitan Right" (Weltbürgerrecht)?',
    options: [
      'An unrestricted right of European trading firms to establish fortified colonies overseas',
      'A right of permanent naturalization and full voting citizenship in any chosen country immediately upon arrival',
      'Strictly a right of universal hospitality (Besuchsrecht): the right of a stranger not to be treated with hostility upon arriving peacefully on foreign soil—explicitly excluding a right to uninvited settlement (Gastrecht)',
      'A collective obligation for wealthy republics to redistribute 50% of GDP abroad',
    ],
    correctIndex: 2,
    correctExplanation:
      'Kant sharply distinguishes the right to *visit* and offer peaceful commerce (*Besuchsrecht*)—especially forbidding turning strangers away to certain death—from a right to stay permanently (*Gastrecht*), which requires special treaty consent. He condemns European colonial conquest as gross injustice.',
    teachingTakeaway:
      'Kant’s Cosmopolitan Right = peaceful *visitation* (*Besuchsrecht*), NOT colonial settlement (*Gastrecht*) or instant global citizenship.',
    distractorAnalysis: {
      0: {
        trapName: 'Colonial Inversion',
        whyTempting: 'Eighteenth-century powers cited free commerce to justify empire.',
        refutation: 'Kant explicitly condemns "the inhospitable behavior of civilized, especially commercial, states" conquering America, Africa, and India in the Third Article.',
      },
      1: {
        trapName: 'Modern Open-Borders Projection',
        whyTempting: 'Carens extends cosmopolitan justice toward free permanent migration.',
        refutation: 'Kant carefully restricts Cosmopolitan Right to peaceful temporary approach and non-lethal shelter, requiring explicit pact for permanent residency.',
      },
      3: {
        trapName: 'Contemporary Aid Transplant',
        whyTempting: 'Pogge and Singer urge major global transfers.',
        refutation: 'Kant’s Third Article concerns rightful peaceful interaction on a finite spherical Earth, not GDP transfer quotas.',
      },
    },
  },

  // --- Intermediate (Q111-Q123) ---
  {
    id: 'pol-111',
    number: 111,
    tier: 'Intermediate',
    subfield: SF.CLASSICAL_REP,
    topic: 'Plato: Degeneration of Regimes Cycle',
    sourceAnchor: 'Plato, Republic (c. 375 BCE), Book VIII (544c–576b)',
    stem: 'In Book VIII of Plato’s Republic, how does excessive pursuit of unchecked freedom inside a democratic city trigger its transformation into tyranny?',
    options: [
      'Philosophers vote democratically to abolish property and restore timocratic honor',
      'Foreign oligarchs bribe the auxiliary military caste to install constitutional checks',
      'Wealthy merchants establish middle-class politeia to prevent appetite-driven faction',
      'Insatiable democratic freedom dissolves social hierarchy and civic restraint until polarized conflict lets a populist "protector" seize a bodyguard and enslave the city as tyrant',
    ],
    correctIndex: 3,
    correctExplanation:
      'Plato traces regime decline as psychological decline: Aristocracy -> Timocracy (honor) -> Oligarchy (wealth) -> Democracy (indiscriminate appetites/freedom) -> Tyranny, when an indulgent crowd elevates a demagogic champion against the rich who turns absolute tyrant.',
    teachingTakeaway:
      'Plato’s five-step downward spiral: Reason (Aristocracy) -> Honor (Timocracy) -> Wealth (Oligarchy) -> Indiscriminate Desire (Democracy) -> Brutal Master Passion (Tyranny).',
    distractorAnalysis: {
      0: {
        trapName: 'Sequence Reversal',
        whyTempting: 'Timocracy follows aristocracy in Book VIII.',
        refutation: 'Plato never describes democracy peacefully returning upward to timocracy; the cycle runs downward into tyranny.',
      },
      1: {
        trapName: 'Foreign-Invasion Fabrication',
        whyTempting: 'Oligarchic-democratic clashes often involved Sparta and Athens.',
        refutation: 'Book VIII diagnoses *internal* psychological and class degeneration inside the democratic soul and city.',
      },
      2: {
        trapName: 'Aristotelian Intrusion',
        whyTempting: 'Middle-class stability belongs to Aristotle’s Politics IV.11.',
        refutation: 'Plato’s Book VIII analyzes progressive psychic/political breakdown without an Aristotelian middle-class rescue.',
      },
    },
  },
  {
    id: 'pol-112',
    number: 112,
    tier: 'Intermediate',
    subfield: SF.CLASSICAL_REP,
    topic: 'Aristotle: Geometric Proportionality & Justice',
    sourceAnchor: 'Aristotle, Politics, Book III, Ch. 9 (1280a7–25) & Nicomachean Ethics V.3',
    stem: 'According to Aristotle in Politics Book III, Chapter 9, what error do both strict democrats and strict oligarchs commit regarding distributive justice?',
    options: [
      'Both treat relative equality in one respect—equal free birth for democrats, unequal wealth for oligarchs—as absolute equality across all civic honors and offices, overlooking merit/contribution toward the polis’s good life',
      'Both abolish citizenship courts in favor of hereditary kingship',
      'Both deny that geometric proportionality plays any role in distributing public honors',
      'Both insist slave labor must receive equal civic votes alongside property holders',
    ],
    correctIndex: 0,
    correctExplanation:
      'Aristotle notes both sides grasp *partial* truth ("justice is equality for equals, inequality for unequals") yet generalize one trait illegitimately: oligarchs think richer means politically superior everywhere, democrats think equally free-born means strictly equal in every office—forgetting the polis aims at virtue and living well.',
    teachingTakeaway:
      'Aristotle’s proportional punchline: Who gets the best flutes? Not the richest or noblest by birth, but the best flute-players!',
    distractorAnalysis: {
      1: {
        trapName: 'Monarchical Collapse Error',
        whyTempting: 'Book III also evaluates kingship.',
        refutation: 'Democrats and oligarchs fight specifically over citizen-body office allocation, not establishing hereditary monarchy.',
      },
      2: {
        trapName: 'Methodological Swap',
        whyTempting: 'Arithmetic vs. geometric proportionality comes from Nicomachean Ethics V.',
        refutation: 'Both sides *use* proportional ideas partially—their error lies in picking the wrong criterion of merit/contribution, not rejecting proportionality.',
      },
      3: {
        trapName: 'Anachronistic Abolitionism',
        whyTempting: 'Modern justice rejects slavery completely.',
        refutation: 'Neither oligarchs nor Athenian democrats in Politics III proposed enfranchising enslaved populations.',
      },
    },
  },
  {
    id: 'pol-113',
    number: 113,
    tier: 'Intermediate',
    subfield: SF.CLASSICAL_REP,
    topic: 'Machiavelli: Virtù vs. Moral Virtue',
    sourceAnchor: 'Niccolò Machiavelli, The Prince (1513/1532), Chs. XV–XVIII & XXV',
    stem: 'What distinguishes Machiavellian "virtù" from traditional Christian and classical moral virtue?',
    options: [
      'Virtù demands strict pacifism and selfless refusal of public office',
      'Virtù prescribes following natural law unconditionally regardless of political consequences',
      'Virtù is the pragmatic civic prowess, strategic flexibility, and boldness needed to master Fortuna and found or preserve a stable state—even when "not being good" is politically necessary',
      'Virtù consists solely of inherited aristocratic noble lineage',
    ],
    correctIndex: 2,
    correctExplanation:
      'In The Prince Chs. XV–XVIII, Machiavelli severs effective political skill (*virtù*) from conventional moral piety: a ruler or citizen body facing fickle *Fortuna* and ruthless rivals must know "how not to be good" when necessity demands, adapting between lion and fox.',
    teachingTakeaway:
      'Never translate Machiavelli’s *virtù* as "moral virtue"—it means strategic political effectiveness capable of mastering *Fortuna*.',
    distractorAnalysis: {
      0: {
        trapName: 'Christian Quietism Inversion',
        whyTempting: 'Machiavelli contrasts Christian humility with Roman civic vigor in Discourses II.2.',
        refutation: 'He explicitly argues otherworldly Christian meekness weakened civic vigor compared to pagan glory.',
      },
      1: {
        trapName: 'Scholastic Natural Law Error',
        whyTempting: 'Aquinas and Cicero bind rulers strictly to moral virtue.',
        refutation: 'Machiavelli famously attacks "imagined republics" by insisting politics follows *effectual truth* rather than moralized ideals.',
      },
      3: {
        trapName: 'Hereditary Nobility Trap',
        whyTempting: 'Renaissance courts prized noble birth.',
        refutation: 'Machiavelli stresses *virtù* belongs especially to "new princes" and citizen republics rising by merit rather than lazy hereditary lords.',
      },
    },
  },
  {
    id: 'pol-114',
    number: 114,
    tier: 'Intermediate',
    subfield: SF.CONTRACT_OBLIG,
    topic: 'Hume: Tacit Consent & Emigration Costs',
    sourceAnchor: 'David Hume, "Of the Original Contract" (1748)',
    stem: 'Which famous counterexample does David Hume deploy to refute John Locke’s claim that continuing to live within a country’s territory constitutes free "tacit consent" to its government?',
    options: [
      'A citizen paying tolls on a medieval bridge built without royal permission',
      'A soldier drafted into a foreign mercenary brigade during peacetime',
      'A tenant farmer renewing a seven-year wheat lease with a local landlord',
      'A poor peasant carried aboard a vessel while asleep who must either obey the ship’s master or leap into the ocean and perish',
    ],
    correctIndex: 3,
    correctExplanation:
      'Hume asks whether we can seriously say a destitute peasant speaking only his native tongue "freely consents" to a prince’s laws by not emigrating—any more than a man carried asleep onto a ship consents to the captain’s authority simply by not drowning himself in the sea.',
    teachingTakeaway:
      'Hume’s sleeping-passenger-on-a-ship test ruins naive tacit consent: choice without affordable exit isn’t voluntary consent.',
    distractorAnalysis: {
      0: {
        trapName: 'Lockean Highway Projection',
        whyTempting: 'Locke himself cites "traveling freely on the highway" (Second Treatise §119) as tacit consent.',
        refutation: 'Traveling on the highway is *Locke’s* positive example of tacit consent, whereas the sleeping ship passenger is *Hume’s* devastating refutation.',
      },
      1: {
        trapName: 'Mercenary Transplant',
        whyTempting: 'Machiavelli critiques mercenaries.',
        refutation: 'Hume does not use a mercenary enlistment example in "Of the Original Contract."',
      },
      2: {
        trapName: 'Property Lease Confusion',
        whyTempting: 'Locke ties tacit consent closely to inheriting or enjoying land (§119).',
        refutation: 'Hume targets ordinary unpropertied subjects ("a poor peasant or artisan") unable to sell or relocate across oceans.',
      },
    },
  },
  {
    id: 'pol-115',
    number: 115,
    tier: 'Intermediate',
    subfield: SF.CONTRACT_OBLIG,
    topic: 'Rousseau: Civil Religion',
    sourceAnchor: 'Jean-Jacques Rousseau, The Social Contract (1762), Book IV, Ch. 8',
    stem: 'Why does Jean-Jacques Rousseau prescribe a minimalist "civil religion" at the close of The Social Contract?',
    options: [
      'To merge papal church hierarchy directly with the executive Magistrate',
      'To instill civic sentiments of sociability—belief in a beneficent deity, afterlife justice, sanctity of the social contract and laws, and rejection of religious intolerance—so citizens love their civic duties',
      'To enforce metaphysical uniformity over private philosophical beliefs inside citizens’ homes',
      'To establish Hobbesian divine-right monarchy exempt from the general will',
    ],
    correctIndex: 1,
    correctExplanation:
      'Worried that pure otherworldly Christianity detaches citizens’ hearts from the republic while exclusionary sectarian creeds breed civil intolerance, Rousseau proposes a bare civic creed affirming the sanctity of laws and forbidding intolerance ("whoever says there is no salvation outside the Church must be driven out").',
    teachingTakeaway:
      'Rousseau’s civil religion has one glaring negative dogma: *no intolerance*—because believing neighbors are damned poisons civic equality.',
    distractorAnalysis: {
      0: {
        trapName: 'Theocratic Merger Misreading',
        whyTempting: 'Civil religion mixes sacred language with politics.',
        refutation: 'Rousseau fiercely condemns "the religion of the priest" (Catholic dual allegiance to Pope and State) as tearing political unity apart.',
      },
      2: {
        trapName: 'Inquisitorial Overreach',
        whyTempting: 'Rousseau allows banishing anyone who refuses the civic articles.',
        refutation: 'Rousseau explicitly states private theological dogmas unrelated to civic sociability and duties toward neighbors remain completely outside sovereign control.',
      },
      3: {
        trapName: 'Absolutist Inversion',
        whyTempting: 'Rousseau praises Hobbes for uniting the two heads of the eagle.',
        refutation: 'Rousseau locates sovereign unity in the citizens’ general will, never in an unaccountable monarch.',
      },
    },
  },
  {
    id: 'pol-116',
    number: 116,
    tier: 'Intermediate',
    subfield: SF.LIBERTY_LIB,
    topic: 'Constant: Danger of Modern Privatism',
    sourceAnchor: 'Benjamin Constant, "The Liberty of the Ancients Compared with that of the Moderns" (1819)',
    stem: 'What hidden peril does Benjamin Constant warn awaits modern citizens if they retreat completely into private commerce and ignore active political liberty?',
    options: [
      'Authorities will seize the chance to quietly usurp power and strip away citizens’ prized private liberties too—making representative political engagement indispensable as the guarantee of private independence',
      'Private markets will automatically generate Athenian direct assembly democracy',
      'Economic commerce will collapse into Spartan agricultural barter within one generation',
      'Judges will abolish civil contracts under the influence of ancient Stoicism',
    ],
    correctIndex: 0,
    correctExplanation:
      'Though Constant champions modern private independence against ancient collective surveillance, his famous climax warns that the danger of *modern* liberty is being so absorbed in private enjoyment that citizens hand political authority to despots—requiring representative politics to guard private rights.',
    teachingTakeaway:
      'Constant’s symmetry: Ancient danger = sacrificing private life to politics; Modern danger = sacrificing politics to private comfort (losing both!).',
    distractorAnalysis: {
      1: {
        trapName: 'Direct-Democracy Reversal',
        whyTempting: 'Mentions Athenian assembly democracy.',
        refutation: 'Commercial scale *prevents* Athenian direct self-rule; apathy produces despotism, not direct democracy.',
      },
      2: {
        trapName: 'Spartan Conflation',
        whyTempting: 'Constant contrasts commercial Athens and modern Europe with austere Sparta.',
        refutation: 'Apathy leads to Caesarist authoritarianism (like Napoleon’s), not austere Spartan civic virtue.',
      },
      3: {
        trapName: 'Stoic Fabrication',
        whyTempting: 'Stoicism valued inner detachment.',
        refutation: 'Constant worries about executive usurpation by political rulers when citizens stop participating, not Stoic judges.',
      },
    },
  },
  {
    id: 'pol-117',
    number: 117,
    tier: 'Intermediate',
    subfield: SF.LIBERTY_LIB,
    topic: 'Rawls: Political vs. Comprehensive Liberalism',
    sourceAnchor: 'John Rawls, Political Liberalism (1993), Lecture I & IV',
    stem: 'Why does John Rawls classify Kant’s and J.S. Mill’s moral philosophies as "comprehensive liberalisms" rather than "political liberalism"?',
    options: [
      'Because Kant and Mill rejected basic individual liberties such as free expression and property',
      'Because Kant and Mill derived political principles exclusively from empirical utilitarian polls',
      'Because Kant and Mill failed to advocate democratic elections',
      'Because Kant (moral autonomy) and Mill (individuality as flourishing) ground political principles in overarching ideals of how to live a whole human life—whereas political liberalism stays strictly political and freestanding across diverse worldviews',
    ],
    correctIndex: 3,
    correctExplanation:
      'Comprehensive doctrines govern non-political personal virtues, ultimate metaphysics, and ideals of human flourishing (Kantian autonomy or Millian individuality). Political liberalism restricts itself strictly to the basic political structure so religious citizens who reject Millian skepticism or Kantian autonomy can still share fair terms.',
    teachingTakeaway:
      'Comprehensive = prescribes the good human life broadly (Kant/Mill/Aquinas); Political = regulates shared basic institutions freestandingly (Rawls 1993).',
    distractorAnalysis: {
      0: {
        trapName: 'False Exclusion Error',
        whyTempting: 'Contrasts Rawls sharply with Kant and Mill.',
        refutation: 'Kant and Mill championed basic individual liberties fervently; their difference from late Rawls is *philosophical scope* (comprehensive vs. political).',
      },
      1: {
        trapName: 'Deontological Conflation',
        whyTempting: 'Mill is utilitarian.',
        refutation: 'Kant famously *rejects* empirical utilitarianism completely—Rawls groups Kant and Mill together not as utilitarians, but as *comprehensive* value systems.',
      },
      2: {
        trapName: 'Historical Error',
        whyTempting: 'Kant distinguished republic from direct democracy.',
        refutation: 'Mill was a leading champion of representative democracy and women’s suffrage; scope of justification is Rawls’s exact criterion.',
      },
    },
  },
  {
    id: 'pol-118',
    number: 118,
    tier: 'Intermediate',
    subfield: SF.DISTRIBUTIVE,
    topic: 'Dworkin: Expensive Tastes vs. Equality of Welfare',
    sourceAnchor: 'Ronald Dworkin, "What Is Equality? Part 1: Equality of Welfare" (1981) / Sovereign Virtue (2000)',
    stem: 'How does Ronald Dworkin’s "expensive tastes" objection refute Equality of Welfare as a benchmark of distributive justice?',
    options: [
      'Equality of Welfare proves impossible to measure without hiring utilitarian economists',
      'Equality of Welfare forces society to transfer extra public resources to someone who cultivates tastes for rare champagne and caviar just to achieve equal happiness with modest peers—contradicting responsibility for chosen ambitions',
      'Equality of Welfare prevents handicapped citizens from receiving any extra medical subsidies',
      'Equality of Welfare automatically turns every democracy into a Rawlsian difference-principle state',
    ],
    correctIndex: 1,
    correctExplanation:
      'If justice demands equalizing *subjective welfare satisfaction*, someone who deliberately develops costly preferences (plovers’ eggs and pre-phylloxera claret) requires massive extra public funding to match the satisfaction of someone content with beer and bread—violating intuitive fairness and ambition-sensitivity.',
    teachingTakeaway:
      'Dworkin’s killer objection to Equality of Welfare: Should society subsidize your pricey champagne taste just so you feel equally satisfied?',
    distractorAnalysis: {
      0: {
        trapName: 'Epistemic Measurement Excuse',
        whyTempting: 'Interpersonal utility comparison is notoriously hard.',
        refutation: 'Dworkin assumes *for argument’s sake* we could measure welfare perfectly—showing the *moral principle* itself fails via expensive tastes.',
      },
      2: {
        trapName: 'Wrong Objection Swap',
        whyTempting: 'Handicap compensation is central in Part 2.',
        refutation: 'Equality of Welfare actually *does* grant subsidies to people depressed by physical disability—it’s Equality of *Raw Resources* without insurance that misses disability, whereas Welfare overshoots on expensive tastes.',
      },
      3: {
        trapName: 'Rawlsian Collapse Error',
        whyTempting: 'Both appear in Ch. 1–2 of Sovereign Virtue.',
        refutation: 'Rawls’s Difference Principle explicitly rejects welfare equality in favor of social primary goods.',
      },
    },
  },
  {
    id: 'pol-119',
    number: 119,
    tier: 'Intermediate',
    subfield: SF.DISTRIBUTIVE,
    topic: 'Walzer: Blocked Exchanges Across Spheres',
    sourceAnchor: 'Michael Walzer, Spheres of Justice (1983), Ch. 4',
    stem: 'Why does Michael Walzer examine real-world "blocked exchanges"—prohibitions against buying and selling votes, court verdicts, military exemptions, or marriage—in Spheres of Justice?',
    options: [
      'As empirical proof that market societies actually uphold distinct moral sphere boundaries limiting what money is socially permitted to buy',
      'As outdated medieval taboos that modern libertarians must repeal to achieve complex equality',
      'As evidence that citizens prefer simple identical cash equality across every dimension of life',
      'As confirmation that Rawls’s Veil of Ignorance relies exclusively on local community traditions',
    ],
    correctIndex: 0,
    correctExplanation:
      'Walzer catalogs "blocked exchanges" (criminalizing bribery, vote-buying, selling human beings or draft exemptions) to demonstrate that our shared social meanings already separate spheres of politics, justice, love, and grace from the sphere of money.',
    teachingTakeaway:
      'Blocked exchanges prove Walzer’s point in daily law: even capitalist societies outlaw letting wealth buy votes or verdicts.',
    distractorAnalysis: {
      1: {
        trapName: 'Libertarian Inversion',
        whyTempting: 'Market anarchists advocate commodifying everything voluntarily.',
        refutation: 'Walzer *endorses* and expands blocked exchanges (e.g., insulating healthcare and education from cash) as the engine of Complex Equality.',
      },
      2: {
        trapName: 'Simple Equality Confusion',
        whyTempting: 'Equalizing access to votes/justice sounds egalitarian.',
        refutation: 'Blocked exchanges preserve *complex* equality (keeping money in its lane) precisely so we don’t need *simple* equality flattening every income.',
      },
      3: {
        trapName: 'Rawlsian Synthesis Error',
        whyTempting: 'Both oppose unchecked wealth inequality.',
        refutation: 'Walzer strongly criticizes Rawls’s universal primary-goods abstraction for ignoring culturally specific sphere meanings.',
      },
    },
  },
  {
    id: 'pol-120',
    number: 120,
    tier: 'Intermediate',
    subfield: SF.CRITICAL_MARX,
    topic: 'Hegel: Civil Society & the Rabble (Pöbel)',
    sourceAnchor: 'G.W.F. Hegel, Elements of the Philosophy of Right (1820), §§241–245',
    stem: 'What structural crisis inside modern market "Civil Society" does Hegel identify in Philosophy of Right §§241–245 regarding wealth polarization and the "rabble" (Pöbel)?',
    options: [
      'Unchecked market dynamics inevitably concentrate vast wealth alongside severe poverty, stripping the displaced poor of self-respect and generating an alienated rabble—which neither charity nor simple welfare jobs alone neatly resolves without public institutions and Corporations',
      'Free competition automatically eliminates all poverty through Adam Smith’s invisible hand without needing state regulation',
      'Only pre-industrial feudalism creates poverty, whereas industrial manufacturing guarantees universal middle-class prosperity',
      'Hegel proposes abolishing private property entirely in favor of Platonic guardian communes',
    ],
    correctIndex: 0,
    correctExplanation:
      'Astonishingly prescient of Marx, Hegel observes (§243–245) that modern Civil Society produces wealth concentration at one pole and poverty/alienation (*Pöbel*) at the other—and notes direct handouts hurt dignity while state work creation worsens overproduction—requiring mediating public authority (*Polizei*) and vocational Corporations.',
    teachingTakeaway:
      'Hegel saw industrial capitalism’s crisis before Marx: markets enrich society yet generate an alienated *Pöbel* deprived of ethical recognition.',
    distractorAnalysis: {
      1: {
        trapName: 'Naive Smithian Projection',
        whyTempting: 'Hegel explicitly praises Adam Smith and Political Economy in §189.',
        refutation: 'While embracing market freedom, §§241–245 reveal Hegel saw civil society’s internal crisis *beyond* Smith’s harmonious equilibrium.',
      },
      2: {
        trapName: 'Modernization Optimism Trap',
        whyTempting: 'Hegel celebrates modern liberty over feudalism.',
        refutation: 'Hegel specifically diagnoses *modern industrial* specialization as producing chronic structural poverty.',
      },
      3: {
        trapName: 'Marxist Back-Projection',
        whyTempting: 'Marx’s proletariat critique grew out of reading Hegel on the *Pöbel*.',
        refutation: 'Hegel strongly defends private property in Abstract Right and rescues ethical solidarity through Corporations and the State rather than communism.',
      },
    },
  },
  {
    id: 'pol-121',
    number: 121,
    tier: 'Intermediate',
    subfield: SF.CRITICAL_MARX,
    topic: 'Gramsci: Organic vs. Traditional Intellectuals',
    sourceAnchor: 'Antonio Gramsci, Selections from the Prison Notebooks (written 1929–1935), "The Intellectuals"',
    stem: 'How does Antonio Gramsci distinguish "organic intellectuals" from "traditional intellectuals"?',
    options: [
      'Organic intellectuals live in rural agricultural communes, whereas traditional intellectuals live in industrial cities',
      'Organic intellectuals are university professors holding classical philosophy degrees, whereas traditional intellectuals are self-taught factory workers',
      'Organic intellectuals emerge directly out of a fundamental social class to organize its economic, political, and cultural hegemony, whereas traditional intellectuals (clergy, scholars) imagine themselves as an autonomous, timeless caste above class struggle',
      'Organic intellectuals write purely empirical scientific manuals, whereas traditional intellectuals write revolutionary manifestos',
    ],
    correctIndex: 2,
    correctExplanation:
      'Expanding "intellectual" beyond cloistered scholars to organizers, engineers, journalists, and union leaders, Gramsci shows every emerging class produces *organic intellectuals* articulating its worldview, while *traditional intellectuals* (ecclesiastics, literati) mask historical class allegiance under an illusion of eternal independence.',
    teachingTakeaway:
      'Gramsci: All humans are intellectuals, though not all hold the social function—*organic* intellectuals build a class’s hegemony, *traditional* ones pretend to float above history.',
    distractorAnalysis: {
      0: {
        trapName: 'Urban/Rural Mismatch',
        whyTempting: 'Gramsci analyzes Italy’s rural Southern peasantry vs. Northern factories.',
        refutation: 'Organic intellectuals arise in *every* fundamental class—industrial bourgeoisie, industrial workers, and agrarian blocs alike.',
      },
      1: {
        trapName: 'Label Inversion',
        whyTempting: 'Colloquial "organic" sounds informal/uncredentialed.',
        refutation: 'Corporate economists, managers, and technocrats are organic intellectuals of the bourgeoisie; classical professors/clergy represent traditional intellectuals.',
      },
      3: {
        trapName: 'Discipline Split Fabrication',
        whyTempting: 'Contrasts STEM vs. humanities stereotypes.',
        refutation: 'Gramsci’s division rests on *structural class relation and historical continuity*, not STEM vs. manifesto genres.',
      },
    },
  },
  {
    id: 'pol-122',
    number: 122,
    tier: 'Intermediate',
    subfield: SF.DEMOCRACY_LAW,
    topic: 'Schumpeter: Competitive Elitism',
    sourceAnchor: 'Joseph Schumpeter, Capitalism, Socialism and Democracy (1942), Chs. XXI–XXII',
    stem: 'How does Joseph Schumpeter redefine democracy in Capitalism, Socialism and Democracy against what he attacks as the "classical doctrine of democracy"?',
    options: [
      'As an institutional arrangement for arriving at political decisions in which individuals acquire the power to decide by means of a competitive struggle for the people’s vote',
      'As continuous direct participatory assemblies realizing Rousseau’s unitary general will',
      'As constitutional deliberation ensuring all laws reflect citizens’ pre-political natural rights',
      'As random sortition juries empowering citizens to replace parliamentary party politicians entirely',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dismissing the "classical doctrine" (a coherent common good discovered and executed via a sovereign general will) as sociologically naive, Schumpeter offers a minimalist, competitive-elitist model: democracy means elite leadership teams competing periodically for electoral votes.',
    teachingTakeaway:
      'Schumpeter’s minimalist realism: Democracy isn’t discovering the "common will"—it’s competitive elite rivalry for voter selection.',
    distractorAnalysis: {
      1: {
        trapName: 'Target Confusion',
        whyTempting: 'Rousseau’s general will sits prominently in Ch. XXI.',
        refutation: 'Rousseau’s model is the exact "classical doctrine" Schumpeter attacks and replaces!',
      },
      2: {
        trapName: 'Lockean/Dworkinian Insertion',
        whyTempting: 'Constitutional limits protect electoral systems.',
        refutation: 'Schumpeter offers a strictly *procedural/empirical* elitist model stripped of natural-rights metaphysics.',
      },
      3: {
        trapName: 'Lottocratic Anachronism',
        whyTempting: 'Sortition directly removes party elites.',
        refutation: 'Schumpeter centers *professional party politicians* competing for votes as democracy’s defining mechanism.',
      },
    },
  },
  {
    id: 'pol-123',
    number: 123,
    tier: 'Intermediate',
    subfield: SF.GLOBAL_HIST,
    topic: 'Miller: Liberal Nationalism & Welfare Trust',
    sourceAnchor: 'David Miller, On Nationality (1995) & Strangers in Our Midst (2016)',
    stem: 'What constructive democratic argument does David Miller advance in favor of bounded national identity and sovereign immigration control?',
    options: [
      'Wealthy democracies must seal borders hermetically even against refugees fleeing lethal persecution',
      'Only ethnically pure hereditary nations qualify morally for constitutional democracy',
      'Global trade imposes zero structural duties of fairness toward impoverished foreign nations',
      'Generous redistributive welfare states and deliberative democracy require high mutual civic trust and solidarity, which shared public national identity fosters across strangers',
    ],
    correctIndex: 3,
    correctExplanation:
      'Unlike ethnic xenophobia, Miller’s *liberal nationalism* defends civic national solidarity functionally: democratic citizens willingly pay heavy taxes to support fellow strangers and compromise in deliberation when bound by enduring shared national identity—justifying bounded immigration control alongside strict refugee non-refoulement duties.',
    teachingTakeaway:
      'Miller’s trust thesis: Egalitarian welfare states aren’t free-floating—they run on civic solidarity nurtured by bounded national communities.',
    distractorAnalysis: {
      0: {
        trapName: 'Absolute Exclusion Distortion',
        whyTempting: 'Miller defends selective border limits against open borders.',
        refutation: 'In *Strangers in Our Midst*, Miller explicitly affirms stringent human-rights duties to admit genuine *refugees* under non-refoulement.',
      },
      1: {
        trapName: 'Ethnic Nationalism Conflation',
        whyTempting: 'Nationalism often connotes blood-and-soil ethnicity.',
        refutation: 'Miller explicitly distinguishes inclusive, civic *liberal nationality* (open to immigrants integrating into public culture) from exclusionary ethnic chauvinism.',
      },
      2: {
        trapName: 'Moral Isolationism Error',
        whyTempting: 'Rejects global egalitarian Difference Principle.',
        refutation: 'Miller affirms robust global duties to eliminate severe deprivation, respect fair trade terms, and admit refugees.',
      },
    },
  },

  // --- Advanced (Q124-Q137) ---
  {
    id: 'pol-124',
    number: 124,
    tier: 'Advanced',
    subfield: SF.CLASSICAL_REP,
    topic: 'Skinner: Roman Digest Liber Homo vs. Servus',
    sourceAnchor: 'Quentin Skinner, Liberty before Liberalism (1998) & "A Third Concept of Liberty" (2002)',
    stem: 'How does Quentin Skinner use Justinian’s Roman Digest distinction between a free person (liber homo) and a slave (servus) to challenge Isaiah Berlin’s taxonomy of liberty?',
    options: [
      'Skinner shows Roman law defined slavery purely as active physical incarceration in iron chains',
      'Skinner demonstrates that neo-Roman liberty is a negative concept (absence of subjection to another’s arbitrary power/jurisdiction, *in potestate domini*)—distinct from both Berlin’s positive self-realization and Berlin’s non-interference',
      'Skinner proves the Roman Digest actually originated Berlin’s positive liberty of obeying a moral higher self',
      'Skinner argues Hobbes directly copied Roman Digest definitions word for word in Leviathan',
    ],
    correctIndex: 1,
    correctExplanation:
      'The Roman Digest defines a slave not by whether their master whips or restrains them daily, but by being *subiectus alieno iuri* (subject to another’s arbitrary legal will). Skinner proves this neo-Roman liberty remains negative (no perfectionist teleology) yet condemns arbitrary discretionary power even absent actual interference.',
    teachingTakeaway:
      'Skinner’s Roman Digest proof: Freedom’s opposite isn’t physical shackles—it’s standing *in potestate domini* (at another’s mercy).',
    distractorAnalysis: {
      0: {
        trapName: 'Hobbesian Reduction Projection',
        whyTempting: 'Hobbes literally treats physical chains as the paradigm of unfreedom.',
        refutation: 'Skinner highlights the Roman Digest precisely because an unchained, indulged slave remains *servus* under Roman jurisprudence.',
      },
      2: {
        trapName: 'Positive-Liberty Collapse',
        whyTempting: 'Skinner critiques Berlin’s binary.',
        refutation: 'Skinner explicitly entitles his British Academy lecture "A Third Concept of Liberty" to preserve it as *negative* (non-dependence) without positive moral self-perfection.',
      },
      3: {
        trapName: 'Historical Inversion',
        whyTempting: 'Hobbes studied Roman law closely.',
        refutation: 'Hobbes launched his Leviathan Ch. XXI definition precisely to *demolish* the Digest’s neo-Roman tradition embraced by Parliamentarians.',
      },
    },
  },
  {
    id: 'pol-125',
    number: 125,
    tier: 'Advanced',
    subfield: SF.CLASSICAL_REP,
    topic: 'Machiavelli: Public Accusations vs. Calumnies',
    sourceAnchor: 'Niccolò Machiavelli, Discourses on Livy (1531), Book I, Ch. 8',
    stem: 'In Discourses on Livy Book I, Chapter 8, why does Machiavelli draw an institutional razor between formal "public accusations" and informal "calumnies" (whispered slanders)?',
    options: [
      'Public accusations brought openly before magistrates with evidence vent citizen distrust legally and deter elite coups, whereas whispered calumnies poison trust without proof and invite private factional vengeance',
      'Public accusations allow anonymous execution without witnesses, whereas calumnies require formal Senate trials',
      'Both calumnies and public accusations destroy republics equally and should face total censorship',
      'Calumnies serve only foreign monarchs, whereas republics naturally prohibit all political criticism',
    ],
    correctIndex: 0,
    correctExplanation:
      'Machiavelli contrasts Rome (which gave citizens legal channels to indict even mighty generals publicly with witnesses—creating accountability) with Florence (which lacked formal impeachment channels, forcing resentment into anonymous calumny in plazas that bred destructive private factions).',
    teachingTakeaway:
      'Machiavelli’s institutional design lesson: Block legal public impeachment/accusation, and civic anger inevitably mutates into toxic slander and street faction.',
    distractorAnalysis: {
      1: {
        trapName: 'Label Swap',
        whyTempting: 'Mentions Rome’s trial procedures.',
        refutation: 'Calumnies operate *without* proof or formal courtroom witnesses ("calumnies do not need witnesses nor particular verification"); *accusations* require open evidence before magistrates.',
      },
      2: {
        trapName: 'Authoritarian Censorship Error',
        whyTempting: 'Censorship often targets political rumors.',
        refutation: 'Machiavelli insists *public accusations* are vital safeguards of free republics, never suppressing criticism.',
      },
      3: {
        trapName: 'Civic Silence Myth',
        whyTempting: 'Venetian myths praised silent aristocracy.',
        refutation: 'Machiavelli diagnoses Florentine *republican* decay directly through calumnies when open public channels failed.',
      },
    },
  },
  {
    id: 'pol-126',
    number: 126,
    tier: 'Advanced',
    subfield: SF.CONTRACT_OBLIG,
    topic: 'Dworkin vs. Simmons: Associative Obligations',
    sourceAnchor: 'Ronald Dworkin, Law’s Empire (1986), Ch. 6; A. John Simmons (1996)',
    stem: 'How does Ronald Dworkin’s theory of "associative obligations" attempt to ground citizens’ political duty to obey law without invoking voluntary explicit or tacit consent?',
    options: [
      'By claiming citizens sign an implicit commercial lease whenever accepting municipal police patrols',
      'By equating political communities with involuntary biological family bonds—holding that membership in a genuine "community of principle" exhibiting equal concern generates reciprocal fraternal duties automatically',
      'By proving that utilitarian rule-following yields higher GDP than philosophical anarchism',
      'By reviving Robert Filmer’s patriarchal claim that monarchs literally own their subjects as natural children',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Law’s Empire Ch. 6, Dworkin compares political allegiance to unchosen family/friendship roles: when a society acts as a genuine "community of principle" treating members with equal concern and integrity, associative fraternal obligations arise non-voluntarily without consent.',
    teachingTakeaway:
      'Dworkin tries solving Simmons’s particularity hurdle via *fraternity*: unchosen family-style communal obligations inside a community of principle.',
    distractorAnalysis: {
      0: {
        trapName: 'Tacit Contract Relapse',
        whyTempting: 'Sounds like Lockean municipal consent.',
        refutation: 'Dworkin’s whole point in Ch. 6 is explaining why consent and fair play fail, pivoting to non-voluntary communal fraternity.',
      },
      2: {
        trapName: 'Utilitarian Transplant',
        whyTempting: 'Hume grounds allegiance in social utility.',
        refutation: 'Dworkin fiercely opposes utilitarianism across his philosophy, anchoring Law as Integrity in principled communal equality.',
      },
      3: {
        trapName: 'Patriarchal Caricature',
        whyTempting: 'Family analogies echo Filmer’s Patriarcha.',
        refutation: 'Dworkin’s fraternal community strictly demands *reciprocal equal concern* among free citizens—the exact opposite of hierarchical paternal rule.',
      },
    },
  },
  {
    id: 'pol-127',
    number: 127,
    tier: 'Advanced',
    subfield: SF.CONTRACT_OBLIG,
    topic: 'Mills: Ideal Theory as Ideology',
    sourceAnchor: 'Charles W. Mills, "Ideal Theory as Ideology" (Hypatia, 2005) & Black Rights/White Wrongs (2017)',
    stem: 'Why does Charles W. Mills argue in "Ideal Theory as Ideology" (2005) that beginning political philosophy with idealized, strict-compliance models actually obstructs justice?',
    options: [
      'Because ideal theory assumes everyone already obeys ideal rules in an un-raced, history-free abstraction—erasing ongoing racial oppression and rectificatory justice while falsely treating white-dominated institutions as neutral deviations',
      'Because Mills rejects all moral principles, human rights, and Kantian universal dignity as Western illusions',
      'Because empirical sociology proves human beings are biologically incapable of fair cooperation',
      'Because ideal theory demands excessively radical redistribution toward impoverished non-white countries',
    ],
    correctIndex: 0,
    correctExplanation:
      'Mills distinguishes *ideal-as-normative-model* (every theory needs ideals) from *ideal-as-idealized-ontology* (assuming away historical oppression, coercion, and systemic prejudice). The latter becomes ideology when theorists spend decades refining ideal distribution without addressing ongoing racial domination or corrective justice.',
    teachingTakeaway:
      'Mills isn’t anti-ideal or anti-normative—he rejects *idealized starting baselines* that pretend colonial/racial domination never shaped real institutions.',
    distractorAnalysis: {
      1: {
        trapName: 'Moral Skepticism Misreading',
        whyTempting: 'Marxist ideology critiques sometimes sound cynical about morality.',
        refutation: 'Mills explicitly defends *Black Radical Kantianism* and egalitarian justice, demanding non-ideal contractualism to realize real equal personhood.',
      },
      2: {
        trapName: 'Cynical Anthropology Trap',
        whyTempting: 'Non-ideal theory stresses partial compliance.',
        refutation: 'Mills attributes partial compliance to *historical structural domination* (the Racial Contract), not immutable biological selfishness.',
      },
      3: {
        trapName: 'Reverse-Critique Confusion',
        whyTempting: 'Realists think ideal theory is too utopian/demanding.',
        refutation: 'Mills’s point is that ideal Rawlsian theory actually says *nothing* about rectifying centuries of racial robbery—making it *under*-demanding on real-world repair.',
      },
    },
  },
  {
    id: 'pol-128',
    number: 128,
    tier: 'Advanced',
    subfield: SF.LIBERTY_LIB,
    topic: 'Waldron vs. Dworkin: Harm in Hate Speech',
    sourceAnchor: 'Jeremy Waldron, The Harm in Hate Speech (2012); Ronald Dworkin, "Foreword" in Extreme Speech and Democracy (2009)',
    stem: 'How does Jeremy Waldron justify criminalizing public hate speech without appealing to hurt feelings, and how does Ronald Dworkin oppose Waldron’s position?',
    options: [
      'Waldron bans offensive blasphemy to uphold religious orthodoxy; Dworkin argues Millian harm permits banning only non-religious insults',
      'Waldron defends hate speech restrictions only when threatening immediate physical violence; Dworkin insists European criminal speech laws are superior to US First Amendment absolutism',
      'Waldron argues hate speech visibly pollutes the public assurance of equal civic dignity owed to vulnerable minorities (a public good beyond emotional offense), whereas Dworkin replies restricting extreme speech destroys democratic legitimacy for enforcing anti-discrimination statutes',
      'Both Waldron and Dworkin agree hate speech bans violate Rawls’s Difference Principle',
    ],
    correctIndex: 2,
    correctExplanation:
      'In *The Harm in Hate Speech*, Waldron shifts away from subjective *offense* toward objective *civic dignity*: public defamation undermines the visible public assurance that minorities belong as equal citizens. Dworkin counters that citizens coerced by anti-discrimination laws lose democratic legitimacy unless allowed free expression beforehand.',
    teachingTakeaway:
      'Waldron: Hate speech assaults *public assurance of equal civic standing* (not hurt feelings!). Dworkin: Silencing bigots undermines democratic legitimacy of the very laws protecting minorities.',
    distractorAnalysis: {
      0: {
        trapName: 'Blasphemy Confusion',
        whyTempting: 'Speech bans historically targeted heresy.',
        refutation: 'Waldron sharply *distinguishes* group defamation attacking people’s equal civic dignity from religious blasphemy or criticizing ideas/creeds.',
      },
      1: {
        trapName: 'Position Reversal',
        whyTempting: 'Mentions Brandenburg imminent-incitement standard and US/European law.',
        refutation: 'Dworkin *defends* American First Amendment permissiveness against European hate-speech bans, whereas Waldron *defends* European/Canadian bans beyond immediate violence.',
      },
      3: {
        trapName: 'Wrong Rawlsian Principle',
        whyTempting: 'Rawls prioritizes Basic Liberties over economic equality.',
        refutation: 'Rawls’s Difference Principle governs wealth/income, not speech—and neither Waldron nor Dworkin frames their clash via the Difference Principle.',
      },
    },
  },
  {
    id: 'pol-129',
    number: 129,
    tier: 'Advanced',
    subfield: SF.LIBERTY_LIB,
    topic: 'Okin: Feminism vs. Multicultural Group Rights',
    sourceAnchor: 'Susan Moller Okin, "Is Multiculturalism Bad for Women?" (1999)',
    stem: 'What sharp internal critique did Susan Moller Okin direct against Will Kymlicka’s liberal defense of group-differentiated minority cultural rights?',
    options: [
      'That protecting cultural groups ignores religious diversity among male elders',
      'That group rights violate Locke’s labor-mixing proviso on inherited collective land',
      'That Kymlicka places excessive restrictions on group authority over dissenting male voters',
      'That most traditional cultures center on controlling women’s sexuality and domestic subordination—so empowering minority cultural preservation often harms women inside the private sphere even without overt state "internal restriction" laws',
    ],
    correctIndex: 3,
    correctExplanation:
      'Okin objects that Kymlicka’s neat boundary against formal legal "internal restrictions" overlooks informal family socialization, private domestic power, and elder-monopolized definitions of culture—leaving women subordinate inside protected cultural communities.',
    teachingTakeaway:
      'Okin’s challenge to Kymlicka: Culture lives inside private family norms, not just formal statutes—so protecting male elders’ "culture" can trap women privately.',
    distractorAnalysis: {
      0: {
        trapName: 'Elite-Bias Misstatement',
        whyTempting: 'Okin critiques older male leaders dominating cultural spokesmanship.',
        refutation: 'Her critique specifically highlights exclusion of *women and younger female members*, not male elders’ diversity.',
      },
      1: {
        trapName: 'Lockean Property Mismatch',
        whyTempting: 'Kymlicka discusses indigenous land claims.',
        refutation: 'Okin’s 1999 essay targets gender subordination inside cultural and religious family norms, not Lockean land appropriation.',
      },
      2: {
        trapName: 'Inversion of Argument',
        whyTempting: 'Mentions Kymlicka’s internal restrictions rule.',
        refutation: 'Okin argues Kymlicka’s safeguards do *too little* to protect vulnerable female members inside households, not too much.',
      },
    },
  },
  {
    id: 'pol-130',
    number: 130,
    tier: 'Advanced',
    subfield: SF.DISTRIBUTIVE,
    topic: 'Anderson: Three Dimensions of Democratic Equality',
    sourceAnchor: 'Elizabeth Anderson, "What Is the Point of Equality?" (Ethics, 1999)',
    stem: 'In Elizabeth Anderson’s constructive proposal for Democratic Equality, across which three relational dimensions must every citizen’s capability set be secured?',
    options: [
      'As an equal biological human being, as an equal participant in a system of cooperative economic production, and as an equal democratic citizen',
      'As a consumer of luxury goods, as a shareholder in corporate boards, and as a member of global empires',
      'As an autonomous moral hermit, as a self-sufficient farmer, and as an uninsured risk-taker',
      'As an aristocratic patron, as a hereditary guild artisan, and as a religious parishioner',
    ],
    correctIndex: 0,
    correctExplanation:
      'Anderson specifies that avoiding oppression requires guaranteed effective access to capabilities needed to function on equal footing across three roles: as a *human being* (health, food, shelter, agency), as a *participant in cooperative production* (non-degrading work, fair pay, non-exploitation), and as a *citizen* (speech, vote, civic dignity).',
    teachingTakeaway:
      'Anderson’s three capability pillars: equal Human Being + equal Cooperative Worker + equal Civic Citizen.',
    distractorAnalysis: {
      1: {
        trapName: 'Consumerist/Corporate Transplant',
        whyTempting: 'Mentions economic consumption and shareholder governance.',
        refutation: 'Anderson focuses on anti-hierarchy democratic citizenship and non-exploitative labor cooperation, not corporate shareholder entitlements.',
      },
      2: {
        trapName: 'Libertarian/Luck-Egalitarian Blend',
        whyTempting: 'Mentions uninsured risk-taking from Anderson’s reckless-biker critique.',
        refutation: 'Anderson explicitly *rejects* abandoning uninsured victims to self-sufficiency.',
      },
      3: {
        trapName: 'Pre-Modern Guild Nostalgia',
        whyTempting: 'Hegel discusses vocational Corporations.',
        refutation: 'Anderson’s democratic equality dismantles aristocratic and guild status hierarchies completely.',
      },
    },
  },
  {
    id: 'pol-131',
    number: 131,
    tier: 'Advanced',
    subfield: SF.DISTRIBUTIVE,
    topic: 'Rawls: Narrow vs. Wide Reflective Equilibrium',
    sourceAnchor: 'John Rawls, A Theory of Justice (1971), §§4, 9 & "The Independence of Moral Theory" (1975)',
    stem: 'How does "wide reflective equilibrium" differ from "narrow reflective equilibrium" in John Rawls’s methodology of justification?',
    options: [
      'Narrow equilibrium balances only statistical income tables, whereas wide equilibrium calculates global utilitarian happiness',
      'Narrow equilibrium merely systematizes an individual’s own considered moral judgments against candidate principles, whereas wide equilibrium tests those principles against all major rival philosophical theories and relevant background social-scientific theories',
      'Narrow equilibrium applies behind the Veil of Ignorance, whereas wide equilibrium occurs strictly after constitutional ratification',
      'Both ignore considered moral convictions completely in favor of pure deductive mathematical axioms',
    ],
    correctIndex: 1,
    correctExplanation:
      'In narrow reflective equilibrium, we adjust our particular intuitive judgments and candidate principles until they match cleanly. In *wide* reflective equilibrium (developed with Norman Daniels), we actively confront our provisional match against competing moral traditions (utilitarianism, perfectionism, libertarianism) and empirical background facts.',
    teachingTakeaway:
      'Narrow = tidying up your own moral intuitions; Wide = stress-testing your principles against rival philosophies and social-science facts.',
    distractorAnalysis: {
      0: {
        trapName: 'Econometric Confusion',
        whyTempting: '"Equilibrium" sounds like supply/demand economics.',
        refutation: 'Reflective equilibrium is Rawls’s coherentist *epistemological method* for moral/political justification, not an economic market balance.',
      },
      2: {
        trapName: 'Four-Stage Sequence Swap',
        whyTempting: 'Rawls’s Four-Stage Sequence moves from OP -> Constitutional Convention -> Legislature -> Judiciary.',
        refutation: 'Reflective equilibrium describes how *philosophers and citizens* test whether the OP setup itself matches considered judgments, distinct from the Four-Stage institutional sequence.',
      },
      3: {
        trapName: 'Foundationalist Distortion',
        whyTempting: 'Rawls uses rational-choice models in the OP.',
        refutation: 'Rawls explicitly rejects Cartesian self-evident foundational axioms in §9 & §87, grounding justification holistically in reflective equilibrium.',
      },
    },
  },
  {
    id: 'pol-132',
    number: 132,
    tier: 'Advanced',
    subfield: SF.CRITICAL_MARX,
    topic: 'Arendt: Power vs. Violence',
    sourceAnchor: 'Hannah Arendt, On Violence (1970), Part II & The Human Condition (1958), §28',
    stem: 'Why does Hannah Arendt claim in On Violence (1970) that "power and violence are opposites; where the one rules absolutely, the other is absent"?',
    options: [
      'Because genuine power arises solely from people voluntarily acting together in concert, whereas violence relies on coercive instruments that are mobilized precisely when popular support has collapsed and can destroy power without ever creating it',
      'Because nonviolent protest movements never rely on constitutional laws or institutions',
      'Because modern nuclear arsenals have made political speech obsolete in international diplomacy',
      'Because Weber proved sovereign states never exercise legitimate physical force',
    ],
    correctIndex: 0,
    correctExplanation:
      'Breaking from Max Weber and Mao ("political power grows out of the barrel of a gun"), Arendt defines *power* as non-instrumental collective concert among peers. Violence can murder dissidents and seize buildings, yet an isolated tyrant holding tanks has *maximum violence* and *zero genuine power*—since commands obey only so long as gunmen comply.',
    teachingTakeaway:
      'Arendt flips Mao and Weber: Guns give *violence*, not *power*; the instant soldiers stop obeying in concert, the tyrant’s apparent power evaporates overnight.',
    distractorAnalysis: {
      1: {
        trapName: 'Pacifist Anarchism Projection',
        whyTempting: 'Arendt celebrates peaceful collective solidarity.',
        refutation: 'Arendt supports constitutional laws and institutions deeply—treating durable republican constitutions as stabilized channels of collective power.',
      },
      2: {
        trapName: 'Realist Fatalism Error',
        whyTempting: 'Arendt opens *On Violence* discussing nuclear weapons.',
        refutation: 'She cites nuclear weapons to show instrumental violence reached suicidal absurdity, *strengthening* the distinction from political power.',
      },
      3: {
        trapName: 'Weberian Inversion',
        whyTempting: 'Weber defines the state via monopoly on legitimate physical violence.',
        refutation: 'Arendt explicitly attacks Weber’s conflation of power with command-obedience backed by violence.',
      },
    },
  },
  {
    id: 'pol-133',
    number: 133,
    tier: 'Advanced',
    subfield: SF.CRITICAL_MARX,
    topic: 'Foucault: Biopower & Governmentality',
    sourceAnchor: 'Michel Foucault, History of Sexuality, Vol. I (1976), Part V; Security, Territory, Population (1977–78)',
    stem: 'How does Michel Foucault contrast modern "biopower" and "governmentality" with classical juridical sovereignty?',
    options: [
      'Juridical sovereignty governs exclusively through invisible economic algorithms, whereas biopower relies solely on public royal executions',
      'Modern biopower replaces statistical public health monitoring with ancient Athenian sortition assemblies',
      'Classical sovereignty operated via a negative right to "take life or let live" (sword and prohibition), whereas modern biopower exercises a productive power to "foster life or disallow it to the point of death" by managing populations, hygiene, norms, and conduct',
      'Foucault claims modern constitutional parliaments completely eradicated all disciplinary surveillance inside schools and prisons',
    ],
    correctIndex: 2,
    correctExplanation:
      'In his famous inversion of Hobbesian/juridical power, Foucault traces how eighteenth-century states shifted from intermittent spectacular sovereign subtraction (taxes, public executions: "make die and let live") toward continuous productive regulation optimizing bodies (discipline) and entire statistical populations (biopolitics / governmentality: "make live and let die").',
    teachingTakeaway:
      'Classical Sovereign: "Take life or let live" (sword/prohibition). Modern Biopower: "Make live or let die" (statistics, norms, public health, conduct).',
    distractorAnalysis: {
      0: {
        trapName: 'Historical Reversal',
        whyTempting: 'Mentions Foucault’s famous contrast with Discipline and Punish.',
        refutation: 'Public royal executions exemplify *classical juridical sovereignty*, while algorithmic/statistical population management marks *modern biopower*.',
      },
      1: {
        trapName: 'Athenian Transplant',
        whyTempting: 'Mentions population mechanics.',
        refutation: 'Foucault specifically ties biopower *to* statistical demographics, epidemiology, and actuarial risk administration.',
      },
      3: {
        trapName: 'Enlightenment Progress Trap',
        whyTempting: 'Whig history assumes prison reform ended coercion.',
        refutation: 'Foucault argues liberal constitutional rights coexist alongside—and actually rely upon—pervasive disciplinary normalization across prisons, schools, and clinics.',
      },
    },
  },
  {
    id: 'pol-134',
    number: 134,
    tier: 'Advanced',
    subfield: SF.DEMOCRACY_LAW,
    topic: 'Deliberative Systems: Epistemic, Ethical & Democratic Functions',
    sourceAnchor: 'Jane Mansbridge et al., "A Systemic Approach to Deliberative Democracy" (2012)',
    stem: 'What key insight characterizes the "systemic turn" in deliberative democracy pioneered by Jane Mansbridge, John Dryzek, and colleagues?',
    options: [
      'Every political venue—from street protests to partisan media—must enforce strict academic seminar etiquette to count as legitimate',
      'Deliberation functions across an interconnected division of labor where non-deliberative acts like disruptive protest can repair systemic failures and complement mini-publics, legislatures, and everyday talk',
      'National legislatures should abolish partisan elections immediately and transfer lawmaking solely to university ethics departments',
      'Deliberation matters only for truth-tracking accuracy, regardless of citizen inclusion or mutual respect',
    ],
    correctIndex: 1,
    correctExplanation:
      'Moving beyond unrealistic demands that every single venue look like an ideal seminar, the systemic approach evaluates how complementary parts—protest movements breaking agenda exclusions, expert witnesses clarifying facts, citizen assemblies weighing trade-offs, and parliaments legislating—jointly achieve epistemic, ethical, and democratic functions.',
    teachingTakeaway:
      'Deliberative systems = division of democratic labor: noisy protest isn’t anti-deliberative if it forces ignored harms onto the legislative agenda!',
    distractorAnalysis: {
      0: {
        trapName: 'Micro-Deliberation Confusion',
        whyTempting: 'Early deliberative theorists emphasized calm polite consensus forums.',
        refutation: 'The 2012 *systemic turn* explicitly rejects requiring polite seminar rules everywhere, defending unruly protest as system-enhancing.',
      },
      2: {
        trapName: 'Technocratic Substitution',
        whyTempting: 'Experts inform deliberative assemblies.',
        refutation: 'Deliberative systems center democratic inclusion and citizen accountability, rejecting rule by university departments.',
      },
      3: {
        trapName: 'Pure Epistemic Narrowing',
        whyTempting: 'Epistemic function is one of Mansbridge’s three pillars.',
        refutation: 'Mansbridge et al. explicitly require all three equally: *epistemic* (informed truth), *ethical* (mutual respect), and *democratic* (inclusive equality).',
      },
    },
  },
  {
    id: 'pol-135',
    number: 135,
    tier: 'Advanced',
    subfield: SF.DEMOCRACY_LAW,
    topic: 'Rawls: Civil Disobedience vs. Conscientious Refusal',
    sourceAnchor: 'John Rawls, A Theory of Justice (1971), §§55–56',
    stem: 'In A Theory of Justice §§55–56, how does John Rawls differentiate "civil disobedience" from "conscientious refusal"?',
    options: [
      'Civil disobedience relies exclusively on violent property sabotage, whereas conscientious refusal involves peaceful public marches',
      'Civil disobedience applies only to military conscripts, whereas conscientious refusal governs tax protests',
      'Civil disobedience is a public political address appealing directly to the majority’s shared sense of justice, whereas conscientious refusal is non-compliance with a specific legal injunction (which may rest on religious/personal grounds and need not appeal to public political justice)',
      'Rawls treats both as morally impermissible inside any constitutional democracy with courts',
    ],
    correctIndex: 2,
    correctExplanation:
      'Rawls separates *civil disobedience* (public political speech seeking legislative/policy reform by invoking the community’s shared constitutional sense of justice) from *conscientious refusal* (declining to obey a direct order—like early Christians refusing idol worship or pacifists refusing conscription—without necessarily mounting a public political appeal or citing public political justice).',
    teachingTakeaway:
      'Civil Disobedience = public communicative appeal to shared political justice; Conscientious Refusal = saying "no" personally to an order (even privately or religiously).',
    distractorAnalysis: {
      0: {
        trapName: 'Violence Distortion',
        whyTempting: 'Uncivil resistance debates examine sabotage.',
        refutation: 'Rawls explicitly defines civil disobedience as strictly *nonviolent*.',
      },
      1: {
        trapName: 'Domain Swap',
        whyTempting: 'Conscientious objection famously involves military drafts.',
        refutation: 'While draft refusal is a classic example of conscientious refusal, Rawls’s distinction turns on *communicative political appeal* vs. *personal noncompliance*, not army vs. taxes.',
      },
      3: {
        trapName: 'Legalist Prohibition Error',
        whyTempting: 'Courts punish lawbreakers.',
        refutation: 'Rawls devotes §§55–59 to arguing principled civil disobedience is a vital *stabilizing constitutional device* even in nearly just democracies.',
      },
    },
  },
  {
    id: 'pol-136',
    number: 136,
    tier: 'Advanced',
    subfield: SF.GLOBAL_HIST,
    topic: 'Beitz: Globalizing Rawls via Interdependence',
    sourceAnchor: 'Charles R. Beitz, Political Theory and International Relations (1979), Part III',
    stem: 'How did Charles Beitz argue in 1979 that John Rawls’s own premises in A Theory of Justice logically mandate a global Difference Principle rather than confining distributive justice inside national borders?',
    options: [
      'By claiming Kantian Perpetual Peace proposed a coercive centralized world sovereign state',
      'By citing Lockean labor-mixing to abolish sovereign mineral rights across all continents',
      'By arguing global utilitarian happiness rises when rich countries donate 1% of GDP annually',
      'By demonstrating that international trade, finance, and resource flows already constitute a global cooperative scheme generating benefits and burdens—making national self-sufficiency false and nationality morally arbitrary behind a global Veil of Ignorance',
    ],
    correctIndex: 3,
    correctExplanation:
      'Beitz challenged Rawls’s 1971 assumption that states are "self-contained schemes of cooperation": global capital, trade, and natural resource distribution (unearned mineral luck!) already bind humanity into one global basic structure, so Rawls’s own arbitrariness logic demands a global Difference Principle.',
    teachingTakeaway:
      'Beitz’s two-punch globalization of Rawls: (1) Natural resources are unearned moral luck; (2) Global trade already makes humanity one cooperative basic structure.',
    distractorAnalysis: {
      0: {
        trapName: 'World-State Error',
        whyTempting: 'Cosmopolitans stress global institutions.',
        refutation: 'Beitz follows Kant and Rawls in denying a world super-state is needed to justify global distributive principles.',
      },
      1: {
        trapName: 'Lockean Transplant',
        whyTempting: 'Beitz also critiques arbitrary sovereign oil claims.',
        refutation: 'Beitz critiques arbitrary resource ownership using *Rawlsian moral arbitrariness*, not Lockean labor-mixing.',
      },
      2: {
        trapName: 'Humanitarian Utilitarian Confusion',
        whyTempting: 'Singer argues for aid transfers.',
        refutation: 'Beitz argues specifically from *Rawlsian contractualist cooperation and primary goods*, rejecting utilitarianism.',
      },
    },
  },
  {
    id: 'pol-137',
    number: 137,
    tier: 'Advanced',
    subfield: SF.GLOBAL_HIST,
    topic: 'Carens: Three-Tradition Convergence on Borders',
    sourceAnchor: 'Joseph H. Carens, "Aliens and Citizens: The Case for Open Borders" (1987)',
    stem: 'In Carens’s classic 1987 article "Aliens and Citizens," why does he argue that even Robert Nozick’s property-rights libertarianism opposes restrictive immigration laws?',
    options: [
      'Because Nozick’s minimal state cannot prevent peaceful individuals from contracting voluntarily with willing domestic employers or landlords without violating self-ownership and voluntary transfer',
      'Because Nozick advocates global wealth redistribution under an international Difference Principle',
      'Because Nozick denies that private property holders may ever exclude trespassers from private homes',
      'Because Nozick’s Wilt Chamberlain argument requires uniform citizenship across all states',
    ],
    correctIndex: 0,
    correctExplanation:
      'Carens ingeniously uses three incompatible frameworks against closed borders: under *Nozick*, if a US farmer wants to hire a Mexican worker and rent her an apartment peacefully, the minimal state has zero right to coercively block their voluntary non-rights-violating contract—borders violate libertarian free exchange!',
    teachingTakeaway:
      'Carens’s Nozickian twist: A border guard blocking a willing employer and willing worker is state interference in capitalist acts between consenting adults!',
    distractorAnalysis: {
      1: {
        trapName: 'Nozick/Rawls Conflation',
        whyTempting: 'Carens discusses Rawls in the very next section of the 1987 article.',
        refutation: 'Nozick fiercely opposes Rawls’s Difference Principle—Carens uses *separate* arguments from Nozick (free exchange), Rawls (veil of ignorance), and utilitarianism.',
      },
      2: {
        trapName: 'Public vs. Private Property Swap',
        whyTempting: 'Private owners can exclude strangers.',
        refutation: 'Carens stresses libertarians let *individual owners* exclude trespassers on private lots, whereas *state borders* forcibly bar peaceful entry even onto *willing* owners’ land.',
      },
      3: {
        trapName: 'Chamberlain Misapplication',
        whyTempting: 'Mentions Nozick’s famous example.',
        refutation: 'Wilt Chamberlain targets domestic patterned taxation; Carens’s Nozickian argument rests on voluntary freedom of contract and minimal-state limits.',
      },
    },
  },

  // --- Expert (Q138-Q150) ---
  {
    id: 'pol-138',
    number: 138,
    tier: 'Expert',
    subfield: SF.CLASSICAL_REP,
    topic: 'Aristotle: Critique of Plato’s Guardian Communism',
    sourceAnchor: 'Aristotle, Politics (c. 335 BCE), Book II, Chs. 2–5 (1261a10–1264b25)',
    stem: 'What foundational philosophical error does Aristotle diagnose in Plato’s abolition of private families and private property among the guardians in Politics Book II?',
    options: [
      'Plato makes the city insufficiently unified by allowing distinct economic classes to hold differing occupations',
      'Plato forgets that military guardians require financial wages to purchase Greek hoplite armor',
      'Plato wrongly tries to make the polis maximally unified like an individual organism or family—destroying the essential plural differentiation that makes a city self-sufficient and diluting care ("what is common to the greatest number gets the least care")',
      'Plato’s Kallipolis collapses because it adopts written constitutional laws rather than oral custom',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Book II Chs. 2–5, Aristotle argues a *polis* by nature consists of *diverse* kinds of citizens (not one harmonized family unison—turn a symphony into unison and you ruin music!). Abolishing family and property produces diluted indifference ("everyone’s child is nobody’s special care") and destroys the concrete virtue of generosity (*eleutheriotēs*).',
    teachingTakeaway:
      'Aristotle’s two killer objections to Plato’s communism: (1) Excessive unity turns a polyphonic *polis* into a single household; (2) Common ownership dilutes care and kills generosity.',
    distractorAnalysis: {
      0: {
        trapName: 'Direction Reversal',
        whyTempting: 'Plato stresses class specialization.',
        refutation: 'Aristotle attacks Plato for *too much* unity ("as if someone reduced a harmony to unison"), not insufficient unity.',
      },
      1: {
        trapName: 'Logistics Fabrication',
        whyTempting: 'Mercenaries require wages.',
        refutation: 'Plato’s producers supply guardians’ upkeep directly; Aristotle’s critique targets psychological motivation, virtue, and political plurality.',
      },
      3: {
        trapName: 'Laws/Republic Confusion',
        whyTempting: 'Plato’s late *Laws* relies extensively on written legislation.',
        refutation: 'Aristotle critiques *Republic*’s communism of wives, children, and property in Book II—not absence of written statutes.',
      },
    },
  },
  {
    id: 'pol-139',
    number: 139,
    tier: 'Expert',
    subfield: SF.CONTRACT_OBLIG,
    topic: 'Nozick vs. Klosko: PA System & Presumptive Goods',
    sourceAnchor: 'Robert Nozick (1974), pp. 90–95; A. John Simmons (2001); George Klosko (1992)',
    stem: 'Why does A. John Simmons argue that even George Klosko’s "presumptively beneficial public goods" amendment fails to salvage a general fair-play duty to obey most existing state statutes?',
    options: [
      'Because Simmons denies that clean water, roads, or public safety genuinely benefit human beings',
      'Because even if benefiting from non-excludable essential security generates an obligation to contribute fair costs toward *those specific services*, it does not establish a general content-independent duty to obey unrelated paternalistic, commercial, or cultural laws',
      'Because Nozick proved fair play requires unanimous express consent signed before local magistrates',
      'Because Klosko’s theory applies exclusively to small ancient poleis under five thousand citizens',
    ],
    correctIndex: 1,
    correctExplanation:
      'Simmons presses a razor-sharp scope objection against Klosko: suppose you owe your fair tax/compliance share specifically for indispensable defense or clean-air coordination—how does that obligate obeying state laws banning harmless private recreation, enforcing official monopolies, or restricting speech?',
    teachingTakeaway:
      'Simmons’s precision counter to Klosko: Fair-play duties toward *essential security goods* don’t magically generalize into blanket obedience toward *every unrelated statute*.',
    distractorAnalysis: {
      0: {
        trapName: 'Mischaracterization of Anarchism',
        whyTempting: 'Critics think anarchists hate public infrastructure.',
        refutation: 'Simmons readily agrees clean air and security are enormously valuable; he questions whether receiving them creates blanket *political obedience*.',
      },
      2: {
        trapName: 'Consent Reduction Trap',
        whyTempting: 'Nozick demands consent for non-minimal ventures.',
        refutation: 'Nozick’s PA objection shows unsolicited *non-essential* perks don’t bind without consent; Simmons uses a *scope* and *acceptance* wedge against Klosko.',
      },
      3: {
        trapName: 'Scale Fabrication',
        whyTempting: 'Small co-ops make acceptance clear.',
        refutation: 'Klosko intentionally designed presumptive-goods fair play specifically for *modern large-scale nation-states*.',
      },
    },
  },
  {
    id: 'pol-140',
    number: 140,
    tier: 'Expert',
    subfield: SF.CONTRACT_OBLIG,
    topic: 'Pateman: Property in the Person Critique',
    sourceAnchor: 'Carole Pateman, The Sexual Contract (1988), Chs. 3 & 5',
    stem: 'Why does Carole Pateman reject the mainstream liberal view that marriage, employment, and commercial surrogacy contracts achieve equality once laws become formally gender-neutral?',
    options: [
      'Because Pateman holds women are inherently incapable of entering legal commercial agreements',
      'Because contracts of "property in the person" pretend human bodily capacities and labor power are separable alienable commodities—creating civil subordination and obedience to a boss or husband disguised as free mutual exchange',
      'Because Pateman advocates replacing democratic contract law with Hobbesian absolute monarchy',
      'Because formal gender-neutral law secretly abolishes private wages in domestic households',
    ],
    correctIndex: 1,
    correctExplanation:
      'Drawing on both feminist critique and Marx’s analysis of labor-power, Pateman argues you cannot hand over your capacity for labor or sexual/reproductive service without placing your actual embodied *person* under another’s command—making "property in the person" contracts vehicles of civil mastery disguised as free agreement.',
    teachingTakeaway:
      'Pateman’s deep critique: You can’t rent "just your labor" or "just your womb" like an empty apartment—your embodied self enters someone else’s command.',
    distractorAnalysis: {
      0: {
        trapName: 'Biological Essentialism Misattribution',
        whyTempting: 'Patriarchal theorists argued women lacked rational capacity.',
        refutation: 'Pateman attacks patriarchal exclusion and critiques contractarian *commodification* of embodied persons for *all* workers and women alike.',
      },
      2: {
        trapName: 'Absolutist Inversion',
        whyTempting: 'Pateman analyzes Hobbes’s view of marriage deeply.',
        refutation: 'Pateman is a radical participatory democrat opposing subordination in both state and workplace/family contracts.',
      },
      3: {
        trapName: 'Economic Distortion',
        whyTempting: 'Debates over wages for housework exist in feminist Marxism.',
        refutation: 'Gender-neutral statutes leave structural market asymmetries and unpaid domestic divisions intact rather than abolishing wages.',
      },
    },
  },
  {
    id: 'pol-141',
    number: 141,
    tier: 'Expert',
    subfield: SF.LIBERTY_LIB,
    topic: 'Raz: Perfectionism vs. Rawlsian Epistemic Abstinence',
    sourceAnchor: 'Joseph Raz, The Morality of Freedom (1986), Chs. 5, 14–15 & "Facing Diversity" (1990)',
    stem: 'How does Joseph Raz’s "liberal perfectionism" challenge John Rawls’s call for state neutrality and "epistemic abstinence" in Political Liberalism?',
    options: [
      'Raz argues that genuine political justification cannot abstain from evaluating truth—autonomous human flourishing depends on a state actively promoting valuable social forms and curbing worthless or degrading options while grounding the Harm Principle in autonomy preservation',
      'Raz argues the state should suppress minority religions whenever a simple majority votes against them',
      'Raz agrees with Rawls that liberal states must never judge any lifestyle superior to counting blades of grass',
      'Raz claims Mill’s Harm Principle leaves zero room for state taxation or public parks',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *The Morality of Freedom* and his critique of Rawls ("Facing Diversity"), Raz rejects "epistemic abstinence" (avoiding truth claims about the good life) and state neutrality: autonomy itself is valuable only when exercised toward worthwhile choices, justifying perfectionist state promotion of rich cultural, artistic, and civic options without crude coercive paternalism.',
    teachingTakeaway:
      'Raz vs. Rawls: Rawls abstains from declaring comprehensive values true to stay neutral; Raz embraces *perfectionist* promotion of valuable autonomous lives.',
    distractorAnalysis: {
      1: {
        trapName: 'Illiberal Majoritarianism Trap',
        whyTempting: 'Perfectionism sounds oppressive to dissenters.',
        refutation: 'Raz’s perfectionism is explicitly *anti-coercive* regarding harmless victimless lifestyles because coercion destroys genuine autonomous endorsement—he prefers encouraging good options via subsidies/education.',
      },
      2: {
        trapName: 'Rawlsian Attribution Error',
        whyTempting: 'Mentions Rawls’s famous "counting blades of grass" example from Theory §65.',
        refutation: 'Rawls’s neutral liberalism avoids ranking harmless plans (save extreme rationality checks); Raz *rejects* that neutrality explicitly.',
      },
      3: {
        trapName: 'Nozickian Collapse',
        whyTempting: 'Libertarians limit the state using harm/rights.',
        refutation: 'Raz explicitly argues autonomous flourishing requires substantial public infrastructure, arts, education, and progressive taxation.',
      },
    },
  },
  {
    id: 'pol-142',
    number: 142,
    tier: 'Expert',
    subfield: SF.DISTRIBUTIVE,
    topic: 'Williams & Estlund: Publicity Reply to Cohen',
    sourceAnchor: 'Andrew Williams, "Incentives, Inequality, and Publicity" (1998); G.A. Cohen (2008), Ch. 8',
    stem: 'What sophisticated Rawlsian counterargument—advanced by Andrew Williams—defends limiting Rawls’s Difference Principle strictly to institutional rules rather than Cohen’s personal egalitarian ethos?',
    options: [
      'That talented high earners actually contribute zero marginal output when paid less',
      'That rules of social justice must satisfy a publicity condition (citizens can publicly verify compliance), whereas auditing whether someone worked slightly less hard from selfish greed versus legitimate exhaustion cannot be publicly observed or enforced',
      'That Cohen’s Critique secretly endorses Nozick’s Wilt Chamberlain argument',
      'That Rawls explicitly rejected any personal moral duties of fairness in A Theory of Justice',
    ],
    correctIndex: 1,
    correctExplanation:
      'Andrew Williams’s classic defense of Rawls’s basic-structure restriction argues justice consists in *publicly checkable rules* assuring reciprocal compliance: tax brackets and hiring laws are publicly verifiable, whereas an internal ethos auditing mixed personal motives (tiredness vs. greed) fails publicity and breeds mutual suspicion.',
    teachingTakeaway:
      'Williams’s Publicity Reply to Cohen: Tax rates are publicly verifiable; internal career effort vs. burnout motives are epistemically opaque.',
    distractorAnalysis: {
      0: {
        trapName: 'Empirical Denial',
        whyTempting: 'Debates over incentive elasticity exist.',
        refutation: 'Williams’s argument is strictly conceptual and normative (*publicity of rules*), not denying talented productivity.',
      },
      2: {
        trapName: 'Libertarian Confusion',
        whyTempting: 'Both Cohen and Nozick critique Rawls.',
        refutation: 'Cohen *refuted* Nozick’s self-ownership tirelessly in *Self-Ownership, Freedom, and Equality* (1995), attacking Rawls from the *left*.',
      },
      3: {
        trapName: 'Textual Fabrication',
        whyTempting: 'Rawls focuses on the basic structure.',
        refutation: 'Rawls specifies individual *natural duties* (mutual respect, supporting just institutions) in §§19 & 51—he simply excludes daily career/salary maximizing inside fair tax rules from the Difference Principle.',
      },
    },
  },
  {
    id: 'pol-143',
    number: 143,
    tier: 'Expert',
    subfield: SF.DISTRIBUTIVE,
    topic: 'Temkin: Pluralist Reply to Levelling Down',
    sourceAnchor: 'Larry Temkin, "Equality, Priority, and the Levelling Down Objection" (2000); Derek Parfit (1997)',
    stem: 'How does Larry Temkin defend telic egalitarianism against Derek Parfit’s Levelling Down Objection without recommending blinding sighted people?',
    options: [
      'By claiming the world where everyone is blinded is all-things-considered morally superior to the unequal sighted world',
      'By denying Parfit’s "Person-Affecting Slogan" (that nothing can be bad unless it makes someone worse off), insisting fairness/equality is one impersonal good among plural values—so levelling down improves *fairness* even while utility overwhelmingly forbids doing it',
      'By conceding that prioritarianism captures everything valuable in egalitarianism completely',
      'By adopting Nozickian historical entitlement to invalidate comparative distributive comparisons',
    ],
    correctIndex: 1,
    correctExplanation:
      'Temkin bites the bullet skillfully by rejecting Parfit’s person-affecting restriction: just as punishing an unrepentant murderer or avoiding undeserved unfairness might matter impersonally, *undeserved inequality* is impersonally unfair—so levelling down has one positive feature (reducing unfairness) overwhelmingly defeated all-things-considered by compassion/welfare.',
    teachingTakeaway:
      'Temkin’s pluralist move: "Better *in one respect* (fairness) ≠ better *all-things-considered*!"—provided you reject Parfit’s Person-Affecting intuition.',
    distractorAnalysis: {
      0: {
        trapName: 'Monist Caricature',
        whyTempting: 'Confuses "good in one respect" with "morally obligatory overall."',
        refutation: 'Temkin explicitly agrees blinding the sighted would be monstrous all-things-considered because welfare/benevolence dwarf equality there.',
      },
      2: {
        trapName: 'Surrender Fabrication',
        whyTempting: 'Many egalitarians did convert to prioritarianism.',
        refutation: 'Temkin is the premier philosophical defender of *non-person-affecting telic egalitarianism* against Parfit.',
      },
      3: {
        trapName: 'Nozickian Non-Sequitur',
        whyTempting: 'Nozick opposes end-state comparisons.',
        refutation: 'Temkin champions comparative distributive *inequality* analysis across whole books (*Inequality*, 1993).',
      },
    },
  },
  {
    id: 'pol-144',
    number: 144,
    tier: 'Expert',
    subfield: SF.CRITICAL_MARX,
    topic: 'Agamben: State of Exception & Homo Sacer',
    sourceAnchor: 'Giorgio Agamben, Homo Sacer (1995/1998) & State of Exception (2003)',
    stem: 'How does Giorgio Agamben extend Carl Schmitt’s theory of the "state of exception" alongside Michel Foucault’s "biopower" in Homo Sacer?',
    options: [
      'By arguing modern constitutional democracies securely confine emergency powers to brief declared wars through parliamentary oversight',
      'By contending that sovereign power produces "bare life" (zoē stripped of political bios—exemplified by Homo Sacer and detention camps) whenever the temporary state of exception normalizes into the permanent paradigm of modern government',
      'By endorsing Schmitt’s decisionism as a benign safeguard protecting individual property against communism',
      'By showing Habermas’s Discourse Principle successfully eliminates emergency executive decrees globally',
    ],
    correctIndex: 1,
    correctExplanation:
      'Synthesizing Schmitt’s sovereign exception with Foucault’s biopolitics and Arendt’s statelessness, Agamben argues Western sovereignty originates in inclusive exclusion of "bare life" (*Homo Sacer*, who can be killed with impunity without sacrifice) and warns that normalized permanent states of emergency make the camp—not the polis—modernity’s hidden biopolitical paradigm.',
    teachingTakeaway:
      'Agamben = Schmitt (exception) + Foucault (biopolitics) + Arendt (statelessness): permanent emergency strips citizens down to "bare life."',
    distractorAnalysis: {
      0: {
        trapName: 'Constitutional Optimism Error',
        whyTempting: 'Liberal emergency theory tries fencing exceptions legally.',
        refutation: 'Agamben diagnoses the *breakdown* of temporary fencing, arguing emergency decrees become routine modern governance.',
      },
      2: {
        trapName: 'Endorsement Fallacy',
        whyTempting: 'Agamben engages Schmitt’s texts closely.',
        refutation: 'Agamben’s analysis is a radical critical warning against sovereign-biopolitical exception, not an authoritarian endorsement.',
      },
      3: {
        trapName: 'Habermasian Intrusion',
        whyTempting: 'Habermas champions legal constitutionalism.',
        refutation: 'Agamben views liberal proceduralism as largely blind to the underlying biopolitical exception.',
      },
    },
  },
  {
    id: 'pol-145',
    number: 145,
    tier: 'Expert',
    subfield: SF.CRITICAL_MARX,
    topic: 'Habermas vs. Mouffe: Legitimacy & Exclusion',
    sourceAnchor: 'Chantal Mouffe, The Democratic Paradox (2000), Ch. 4; Jürgen Habermas (1996)',
    stem: 'What philosophical dilemma does Chantal Mouffe raise against Habermas’s "ideal speech situation" and rational consensus model—and what counter-objection do Habermasians press in return?',
    options: [
      'Mouffe charges that consensus is merely a temporary hegemonic stabilization masking inevitable exclusion, while Habermasians reply Mouffe’s own distinction between legitimate "adversaries" and violent "enemies" implicitly relies on consensus over basic democratic norms',
      'Mouffe charges Habermas opposes free elections completely, while Habermasians reply Mouffe rejects all labor unions',
      'Mouffe charges Habermas ignores international borders, while Habermasians reply Mouffe defends Nozickian property rights',
      'Both thinkers concede that rational persuasion plays zero legitimate role in parliamentary debate',
    ],
    correctIndex: 0,
    correctExplanation:
      'Mouffe argues every apparent "rational consensus" draws an unacknowledged political frontier excluding someone as unreasonable ("constitutive outside"). Habermasians (like Seyla Benhabib and Rainer Forst) respond that Mouffe’s own line separating tolerated *adversaries* from intolerable *anti-democrats* requires the very normative consensus on equal rights she derides.',
    teachingTakeaway:
      'Cleanest seminar exchange: Mouffe exposes hidden exclusions inside "consensus"; Habermasians expose hidden consensus inside Mouffe’s "adversaries."',
    distractorAnalysis: {
      1: {
        trapName: 'Electoral/Union Fabrication',
        whyTempting: 'Both criticize mainstream liberal democracies from the left.',
        refutation: 'Both deeply support democratic elections and labor mobilization.',
      },
      2: {
        trapName: 'Nozickian Mismatch',
        whyTempting: 'Borders and property appear in political theory.',
        refutation: 'Neither Habermas nor Mouffe defends Nozickian libertarian self-ownership.',
      },
      3: {
        trapName: 'Anti-Persuasion Collapse',
        whyTempting: 'Mouffe stresses passion and rhetoric.',
        refutation: 'Habermas centers rational persuasion, and even Mouffe values passionate *argument* among democratic adversaries over silent force.',
      },
    },
  },
  {
    id: 'pol-146',
    number: 146,
    tier: 'Expert',
    subfield: SF.DEMOCRACY_LAW,
    topic: 'Condorcet: Inverse Competence & Correlation Failures',
    sourceAnchor: 'Marquis de Condorcet (1785); David Estlund, Democratic Authority (2008), Ch. 12',
    stem: 'Mathematically, what happens inside the Condorcet Jury Theorem if a very large electorate holds an average accuracy of 0.42 (below 0.5) OR votes in strongly correlated herd cascades?',
    options: [
      'Higher voter turnout automatically pulls majority accuracy back above 0.85 via statistical averaging',
      'Below 0.5 competence, increasing group size drives majority probability of choosing the *wrong* answer toward 100%; under herd correlation, group accuracy collapses toward the competence of the opinion leaders rather than scaling with population',
      'The binary vote converts into an Arrow preference cycle across two candidates',
      'Minority viewpoints automatically gain extra weighted votes under Condorcet’s proof',
    ],
    correctIndex: 1,
    correctExplanation:
      'Condorcet’s binomial math cuts symmetrically both ways: if individual accuracy p < 0.5 (due to pervasive propaganda or systematic cognitive framing), expanding N toward infinity drives P(majority correct) -> 0! Similarly, if voters mimic a few pundits, effective independent sample size shrinks to those few pundits.',
    teachingTakeaway:
      'Condorcet is a *double-edged sword*: p > 0.5 independent -> near 100% truth; p < 0.5 -> near 100% error; correlated herd -> no large-N miracle!',
    distractorAnalysis: {
      0: {
        trapName: 'Naive Law-of-Large-Numbers Illusion',
        whyTempting: 'People assume more voters always cancels noise.',
        refutation: 'Large N amplifies *systematic bias* below 0.5 into near-certain collective error; noise cancels only when centered above 0.5.',
      },
      2: {
        trapName: 'Theorem Boundary Confusion',
        whyTempting: 'Arrow and Condorcet both appear in social choice.',
        refutation: 'Condorcet cycles require *at least three options*; a binary two-option vote cannot produce an Arrow cycle.',
      },
      3: {
        trapName: 'Weighted-Vote Fabrication',
        whyTempting: 'Epistocracy adjusts vote weights.',
        refutation: 'Standard Condorcet models assume equal one-person-one-vote weights.',
      },
    },
  },
  {
    id: 'pol-147',
    number: 147,
    tier: 'Expert',
    subfield: SF.DEMOCRACY_LAW,
    topic: 'Ely vs. Waldron: Representation-Reinforcement',
    sourceAnchor: 'John Hart Ely, Democracy and Distrust (1980); Jeremy Waldron (2006)',
    stem: 'How does John Hart Ely’s "representation-reinforcing" theory of judicial review answer Jeremy Waldron’s democratic objection to unelected courts overturning legislation?',
    options: [
      'Ely argues judges possess superior insight into timeless natural moral law over voters',
      'Ely restricts legitimate judicial strike-down primarily to policing *democratic process* (unblocking voting access, anti-gerrymandering, protecting insular minorities locked out of coalitions)—leaving substantive moral policy to legislatures',
      'Ely endorses judicial nullification of all redistributive economic taxation under substantive due process',
      'Ely claims parliamentary systems cannot enact bills of rights without judicial dictatorship',
    ],
    correctIndex: 1,
    correctExplanation:
      'Inspired by Footnote 4 of *United States v. Carolene Products* (1938), Ely distinguishes policing substantive values (which invites Waldron’s objection) from policing democratic channels themselves: when incumbents rig districts or disenfranchise minorities, courts act like impartial referees clearing blocked political channels rather than philosopher-kings.',
    teachingTakeaway:
      'Ely’s Footnote 4 distinction: Courts shouldn’t overrule *substantive* policy choices (Waldron wins there), yet *must* clear blocked democratic channels (gerrymandering, disenfranchisement).',
    distractorAnalysis: {
      0: {
        trapName: 'Natural Law / Dworkin Conflation',
        whyTempting: 'Dworkin defends principled moral interpretation by courts.',
        refutation: 'Ely explicitly attacks "fundamental values" judicial activism in *Democracy and Distrust*, proposing strict process-policing instead.',
      },
      2: {
        trapName: 'Lochner Inversion',
        whyTempting: 'Substantive due process blocked labor regulation.',
        refutation: 'Ely famously condemns *Lochner*-style substantive due process as illegitimate judicial value imposition.',
      },
      3: {
        trapName: 'Parliamentary Fabrication',
        whyTempting: 'Mentions bills of rights.',
        refutation: 'Ely analyzes US constitutional review structurally without denying healthy parliamentary bills of rights.',
      },
    },
  },
  {
    id: 'pol-148',
    number: 148,
    tier: 'Expert',
    subfield: SF.DEMOCRACY_LAW,
    topic: 'Delmas: Principled Uncivil Disobedience',
    sourceAnchor: 'Candice Delmas, A Duty to Resist: When Disobedience Should Be Uncivil (2018)',
    stem: 'Why does Candice Delmas argue in A Duty to Resist (2018) that Rawls’s strict criteria for civil disobedience (publicity, nonviolence, accepting punishment) cannot exhaust citizens’ duty to resist grave injustice?',
    options: [
      'Because covert, evasive, or disruptive "uncivil disobedience" (such as whistleblower leaks, covert sanctuary aid, or defensive property disruption) is often the only effective, proportional means of resisting grave oppression when open appeals meet repression or indifference',
      'Because Delmas rejects democracy completely in favor of revolutionary military vanguards',
      'Because Rawls denied civil disobedience was ever justified even against racial segregation',
      'Because political obligations to obey unjust laws completely vanish the instant a single tax rate rises',
    ],
    correctIndex: 0,
    correctExplanation:
      'Delmas exposes how glorifying sanitized, penalty-accepting "textbook" civil disobedience erases historical covert rescue (the Underground Railroad) and contemporary whistleblowing/sanctuary resistance. Under severe non-ideal injustice where state publicity means immediate crushing repression, principled *uncivil* disobedience satisfies justice.',
    teachingTakeaway:
      'Delmas decouples *principled resistance* from Rawls’s *polite publicity*: covert sanctuary or leaks can fulfill civic duty when states won’t listen fairly.',
    distractorAnalysis: {
      1: {
        trapName: 'Insurrectionary Caricature',
        whyTempting: '"Uncivil" sounds like violent terrorism.',
        refutation: 'Delmas carefully constrains principled uncivil disobedience by proportionality, anti-domination, and respect for human dignity—far from reckless terror.',
      },
      2: {
        trapName: 'Rawls Distortion',
        whyTempting: 'Rawls sets tight conditions.',
        refutation: 'Rawls explicitly uses anti-segregation protests as prime examples of justified civil disobedience in *Theory* §55–59.',
      },
      3: {
        trapName: 'Trivial Trigger Fabrication',
        whyTempting: 'Simmons denies general political obligation.',
        refutation: 'Delmas grounds the *duty to resist* specifically in grave, persistent human-rights and dignity injustices, not trivial tax tweaks.',
      },
    },
  },
  {
    id: 'pol-149',
    number: 149,
    tier: 'Expert',
    subfield: SF.GLOBAL_HIST,
    topic: 'Risse: Baseline Critique of Pogge',
    sourceAnchor: 'Mathias Risse, "Do We Owe the Global Poor Assistance or Rectification?" (Ethics & Int. Affairs, 2005)',
    stem: 'What incisive philosophical objection does Mathias Risse raise against Thomas Pogge’s claim that global economic institutions violate a negative duty by actively "harming" the global poor?',
    options: [
      'That Pogge’s negative-harm thesis depends on an arbitrary counterfactual baseline—because global institutional integration coincided historically with massive rises in average human life expectancy and declines in extreme poverty share compared to pre-modern isolation, failing the strict harm comparison',
      'That sovereign states bear zero moral responsibility under international law for domestic famines',
      'That rich countries actually violate a negative duty *only* toward domestic citizens, never outsiders',
      'That Pogge advocates abolishing all international patents immediately without compensation',
    ],
    correctIndex: 0,
    correctExplanation:
      'Risse targets Pogge’s *baseline of harm*: to prove A *harmed* B (rather than failed to share fairer gains), one needs a clear counterfactual baseline worse off than before—and compared to historical pre-globalized subsistence, modern global trade coincided with unprecedented longevity gains, shifting the issue back toward *unfairness* or *assistance* rather than pure harm.',
    teachingTakeaway:
      'Risse vs. Pogge turns on *which baseline defines "harm"*: historical pre-modern poverty (Risse) vs. *feasible alternative global rules today* (Pogge’s reply).',
    distractorAnalysis: {
      1: {
        trapName: 'Statist Immunity Trap',
        whyTempting: 'Risse stresses domestic institutional quality.',
        refutation: 'Risse strongly affirms rich nations owe duties of *assistance* and fair global trade—he disputes Pogge’s *negative harm* framing, not global moral duties altogether.',
      },
      2: {
        trapName: 'Geographic Denial Error',
        whyTempting: 'Nagel limits egalitarian justice to domestic coercion.',
        refutation: 'Even Nagel and Risse affirm universal negative duties not to injure foreigners directly (e.g., aggressive war); the fight is over *whether WTO/trade rules count as harm*.',
      },
      3: {
        trapName: 'Patent Exaggeration',
        whyTempting: 'Pogge proposes reforming pharmaceutical patent incentives (Health Impact Fund).',
        refutation: 'Pogge proposes reward pools alongside patents rather than chaotic immediate patent abolition, and Risse’s 2005 critique centers on Pogge’s harm baselines.',
      },
    },
  },
  {
    id: 'pol-150',
    number: 150,
    tier: 'Expert',
    subfield: SF.GLOBAL_HIST,
    topic: 'Abizadeh: Democratic Theory & Border Coercion',
    sourceAnchor: 'Arash Abizadeh, "Democratic Theory and Border Coercion" (Political Theory, 2008)',
    stem: 'In Arash Abizadeh’s "Democratic Theory and Border Coercion" (2008), why does democratic autonomy forbid a bounded nation-state from controlling its borders unilaterally without justification to outsiders?',
    options: [
      'Because all national governments lack any legitimate authority to enforce domestic criminal statutes',
      'Because coercive legal regimes require democratic justification to *all those subjected to their coercion*—and state border controls coercively threaten and bar non-citizens directly, making the demos "unbounded" regarding border law',
      'Because David Miller proved civic national solidarity thrives best under complete global deregulation',
      'Because Kant’s Perpetual Peace mandated immediate erasure of all territorial borders into one world state',
    ],
    correctIndex: 1,
    correctExplanation:
      'Combining liberal autonomy (coercion invades independence unless democratically justified to the coerced) with empirical reality (border walls, armed guards, and visa regimes coerce foreigners violently), Abizadeh proves a state cannot coherently restrict border-law justification strictly to *existing* citizens—since the border itself defines who gets excluded!',
    teachingTakeaway:
      'Abizadeh’s border paradox: A club cannot cite "club members only!" to deny outsiders a say over rules *physically forcing outsiders off public global movement*—that begs the boundary question!',
    distractorAnalysis: {
      0: {
        trapName: 'Anarchist Inflation',
        whyTempting: 'Challenges unilateral sovereign border control.',
        refutation: 'Abizadeh supports bounded democratic jurisdictions deeply—provided *border admission rules* are co-justified across cosmopolitan/international institutions rather than unilaterally.',
      },
      2: {
        trapName: 'Miller Inversion',
        whyTempting: 'David Miller responds directly to Abizadeh in 2010 ("Why Immigration Controls Are Not Coercive").',
        refutation: 'Miller argues border refusals are merely *prevention* (non-offer), not *coercion*—the exact opposite of accepting global deregulation.',
      },
      3: {
        trapName: 'Kantian World-State Error',
        whyTempting: 'Kant’s Cosmopolitan Right restricts hostile border rejection.',
        refutation: 'Kant explicitly opposed dissolving states into one world state in *Toward Perpetual Peace*.',
      },
    },
  },
];
