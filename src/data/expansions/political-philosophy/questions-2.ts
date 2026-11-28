import type { ExamQuestion } from '../../../types/philosophy.ts';
import { SF } from './concepts.ts';

export const QUESTIONS_PART_2: ExamQuestion[] = [
  // ==================== SET IV: Q151-Q200 ====================
  // --- Basic (Q151-Q159) ---
  {
    id: 'pol-151',
    number: 151,
    tier: 'Basic',
    subfield: SF.CLASSICAL_REP,
    topic: 'Aristotle: Household (Oikos) vs. Polis',
    sourceAnchor: 'Aristotle, Politics (c. 335 BCE), Book I, Chs. 1–7',
    stem: 'Why does Aristotle criticize thinkers like Plato who treat political rulership over a polis as merely a larger-scale version of household management (oikonomia)?',
    options: [
      'Because household management belongs strictly to divine temple priests rather than male heads',
      'Because households aim purely at artistic leisure while cities exist exclusively for agricultural trade',
      'Because a polis cannot survive without abolishing all nuclear households immediately',
      'Because household rule governs unequal subordinates for daily biological needs, whereas political rule governs free and equal citizens ruling and being ruled in turn for the good life',
    ],
    correctIndex: 3,
    correctExplanation:
      'Aristotle opens Politics Book I by rejecting Plato’s assumption in the Statesman that mastership, household rule, and political rule differ merely in headcount: *oikos* hierarchy manages unequal dependents for bare life, whereas *polis* politics unites free and equal citizens deliberating justice.',
    teachingTakeaway:
      'Oikos = unequal hierarchy for biological survival; Polis = free equals ruling and being ruled in turn for flourishing.',
    distractorAnalysis: {
      0: {
        trapName: 'Theocratic Confusion',
        whyTempting: 'Ancient cities maintained civic cults.',
        refutation: 'Aristotle analyzes secular household authority across husband-wife, parent-child, and master-slave relations.',
      },
      1: {
        trapName: 'Domain Reversal',
        whyTempting: 'Swaps survival and leisure.',
        refutation: 'Daily survival and production belong to the *oikos*, whereas noble leisure and political deliberation define the *polis*.',
      },
      2: {
        trapName: 'Platonic Confusion',
        whyTempting: 'Plato *does* abolish guardian households in Republic Book V.',
        refutation: 'Aristotle fiercely defends private families and households in Politics Book II as essential building blocks beneath the polis.',
      },
    },
  },
  {
    id: 'pol-152',
    number: 152,
    tier: 'Basic',
    subfield: SF.CLASSICAL_REP,
    topic: 'Machiavelli: Citizen Militia vs. Mercenaries',
    sourceAnchor: 'Niccolò Machiavelli, The Prince (1513/1532), Chs. XII–XIII & Discourses I.43',
    stem: 'Why does Niccolò Machiavelli condemn reliance on mercenary armies and passionately advocate a citizen militia?',
    options: [
      'Mercenaries are cowardly, disloyal, and financially ruinous—whereas armed citizens defend liberty loyally because their own homes and freedom are at stake',
      'Citizen militias cost vastly more gold than mercenaries, inspiring noble artistic patronage',
      'Mercenaries obey Christian moral injunctions prohibiting lethal battlefield violence',
      'Citizen militias abolish civilian law courts completely during peacetime',
    ],
    correctIndex: 0,
    correctExplanation:
      'Across *The Prince* Chs. XII–XIV and the *Discourses*, Machiavelli links political liberty directly to citizen arms: hired mercenaries fight only for small wages and flee mortal danger (or seize power in peacetime), whereas free citizen-soldiers share a direct stake in defending republican liberty.',
    teachingTakeaway:
      'Machiavelli’s rule: Good laws require good arms—and only citizens defending their own republic fight faithfully without enslaving it.',
    distractorAnalysis: {
      1: {
        trapName: 'Economic Inversion',
        whyTempting: 'Discusses military costs.',
        refutation: 'Machiavelli stresses mercenaries drain treasuries endlessly through blackmail while citizen militias protect public budgets.',
      },
      2: {
        trapName: 'Pacifist Fabrication',
        whyTempting: 'Machiavelli critiques Christian meekness elsewhere.',
        refutation: 'Machiavelli accuses mercenaries of staging bloodless sham battles to preserve profits, not moral pacifism.',
      },
      3: {
        trapName: 'Martial Law Distortion',
        whyTempting: 'Military power threatens civil liberty.',
        refutation: 'Citizen militias remain farmers and artisans who return to civil law after campaigns—unlike permanent mercenary captains.',
      },
    },
  },
  {
    id: 'pol-153',
    number: 153,
    tier: 'Basic',
    subfield: SF.CONTRACT_OBLIG,
    topic: 'Locke: Conquest vs. Legitimate Consent',
    sourceAnchor: 'John Locke, Second Treatise of Government (1689), Ch. XVI (§§175–196)',
    stem: 'In Chapter XVI of Locke’s Second Treatise ("Of Conquest"), why does military victory—even in a just war—fail to establish permanent political dominion over conquered populations and their descendants?',
    options: [
      'Because conquerors acquire perpetual ownership of all conquered territories by divine right',
      'Because only hereditary monarchs possess legal authority to annex foreign soil',
      'Because force alone confers no moral title to govern innocent civilians or future children, who owe obedience only via their own free consent',
      'Because international United Nations courts automatically void post-war border treaties',
    ],
    correctIndex: 2,
    correctExplanation:
      'Directly targeting Hobbes’s Ch. XX validation of sovereignty by conquest, Locke argues an unjust conqueror gains zero right ("a robber who breaks into my house gets no title"), and even a *just* conqueror holds reparations claims only over active aggressors’ estates—never perpetual political rule over innocent children.',
    teachingTakeaway:
      'Locke vs. Hobbes on Conquest: Sword-power never manufactures consent; descendants of conquered peoples always stay free to refuse unjust conquerors.',
    distractorAnalysis: {
      0: {
        trapName: 'Hobbesian Assimilation',
        whyTempting: 'Hobbes equates conquest sovereignty with peaceful institution.',
        refutation: 'Locke wrote Ch. XVI specifically to refute Hobbesian conquest-legitimation.',
      },
      1: {
        trapName: 'Dynastic Confusion',
        whyTempting: 'European wars often cited dynastic claims.',
        refutation: 'Locke rejects hereditary divine-right territorial claims in the *First* and *Second* Treatises alike.',
      },
      3: {
        trapName: 'Historical Anachronism',
        whyTempting: 'Modern UN law forbids annexation by force.',
        refutation: 'Locke wrote in 1689 grounding anti-conquest limits in pre-political Natural Law, centuries before the UN.',
      },
    },
  },
  {
    id: 'pol-154',
    number: 154,
    tier: 'Basic',
    subfield: SF.LIBERTY_LIB,
    topic: 'Mill: Individuality & Experiments in Living',
    sourceAnchor: 'John Stuart Mill, On Liberty (1859), Ch. III',
    stem: 'In Chapter III of On Liberty, why does John Stuart Mill call unconventional personal lifestyles vital "experiments in living"?',
    options: [
      'Because eccentric non-conformists must be shielded from legal property taxes',
      'Because free variety lets individuals develop active autonomous character and lets society discover better ways of flourishing rather than stagnating in blind custom',
      'Because Mill rejects utilitarian social benefit entirely in favor of Romantic egoism',
      'Because traditional social customs never contain any accumulated human wisdom',
    ],
    correctIndex: 1,
    correctExplanation:
      'Adapting Wilhelm von Humboldt, Mill compares human flourishing to growing trees rather than machines: aping mechanical custom atrophies judgment, whereas plural "experiments in living" cultivate originality and let humanity learn empirically which diverse modes of life enrich welfare.',
    teachingTakeaway:
      'Mill’s utilitarian defense of eccentricity: Even if you love tradition, nonconformist "experiments in living" keep society adaptive and alive.',
    distractorAnalysis: {
      0: {
        trapName: 'Tax Exemption Fabrication',
        whyTempting: 'Individuality sounds libertine.',
        refutation: 'Mill explicitly affirms in Ch. IV that every citizen owes a fair share of common societal burdens and defense.',
      },
      2: {
        trapName: 'Anti-Utilitarian Misreading',
        whyTempting: 'Ch. III borrows deeply from German Romantic Humboldt.',
        refutation: 'Mill explicitly states in Ch. I that his argument rests firmly on "utility in the largest sense, grounded on the permanent interests of man as a progressive being."',
      },
      3: {
        trapName: 'Wholesale Anti-Tradition Trap',
        whyTempting: 'Mill attacks blind obedience to custom ("Chinese stationariness").',
        refutation: 'Mill concedes inherited custom reflects past experience—his objection is applying old rules *unthinkingly* when contexts or personal temperaments differ.',
      },
    },
  },
  {
    id: 'pol-155',
    number: 155,
    tier: 'Basic',
    subfield: SF.LIBERTY_LIB,
    topic: 'Berlin: Core Question of Negative vs. Positive Liberty',
    sourceAnchor: 'Isaiah Berlin, "Two Concepts of Liberty" (1958)',
    stem: 'Which concise pair of questions defines Isaiah Berlin’s basic distinction between "negative" and "positive" liberty?',
    options: [
      'Negative: "Am I rich enough to buy goods?" vs. Positive: "Do I obey written statutes?"',
      'Negative: "Who rules the city?" vs. Positive: "How many taxes do I pay?"',
      'Negative: "Does the sovereign hold divine authority?" vs. Positive: "Do courts enforce equality?"',
      'Negative: "What is the area within which I am left to act without interference by others?" vs. Positive: "What, or who, is the source of control or interference determining who governs me?"',
    ],
    correctIndex: 3,
    correctExplanation:
      'Berlin frames the two concepts explicitly via two distinct questions: Negative liberty asks "Over what area am I master—how wide is my unobstructed zone of non-interference?" Positive liberty asks "Who is master over me—am I self-directed rather than ruled by blind impulses or another’s will?"',
    teachingTakeaway:
      'Negative liberty = "How many doors are unlocked?" (zone of non-interference); Positive liberty = "Who holds the steering wheel?" (source of self-mastery).',
    distractorAnalysis: {
      0: {
        trapName: 'Capability Confusion',
        whyTempting: 'Money expands effective power.',
        refutation: 'Berlin distinguishes *liberty* (absence of intentional human obstruction) carefully from *material ability/wealth* ("lack of money isn’t unfreedom unless deliberately engineered by others").',
      },
      1: {
        trapName: 'Half-Reversed Questions',
        whyTempting: 'Puts "Who rules?" in the wrong slot.',
        refutation: '"Who governs/rules me?" is specifically Berlin’s *positive* liberty question, not negative liberty.',
      },
      2: {
        trapName: 'Divine/Judicial Fabrication',
        whyTempting: 'Uses standard political terms.',
        refutation: 'Berlin’s essay centers on individual non-interference vs. rational self-direction.',
      },
    },
  },
  {
    id: 'pol-156',
    number: 156,
    tier: 'Basic',
    subfield: SF.DISTRIBUTIVE,
    topic: 'Nozick: Three Sub-Principles of Entitlement',
    sourceAnchor: 'Robert Nozick, Anarchy, State, and Utopia (1974), Ch. 7 (pp. 150–153)',
    stem: 'What are the three exhaustive principles constituting Robert Nozick’s Entitlement Theory of distributive justice?',
    options: [
      'Justice in Acquisition, Justice in Transfer, and Rectification of Injustice',
      'Equal Basic Liberties, Fair Equality of Opportunity, and the Difference Principle',
      'Liberty, Equality, and Fraternity across Autonomous Spheres',
      'Minimum Floor Sufficiency, Progressive Taxation, and Charitable Assistance',
    ],
    correctIndex: 0,
    correctExplanation:
      'Nozick defines a just distribution purely historically by three rules: (1) Justice in Acquisition (appropriating unowned resources justly), (2) Justice in Transfer (voluntary non-fraudulent gift or exchange), and (3) Rectification of past violations of (1) or (2).',
    teachingTakeaway:
      'Nozick’s historical formula: Clean Original Acquisition + Clean Voluntary Transfers (+ Clean Rectification if dirty) = Automatically Just Distribution!',
    distractorAnalysis: {
      1: {
        trapName: 'Rawlsian Substitution',
        whyTempting: 'Also has three ordered parts.',
        refutation: 'Those are *Rawls’s* Two Principles (split into 2a and 2b), which Nozick fiercely attacks.',
      },
      2: {
        trapName: 'Republican/Walzerian Hybrid',
        whyTempting: 'Combines French Revolution motto with Walzer.',
        refutation: 'Nozick rejects patterned sphere redistribution completely.',
      },
      3: {
        trapName: 'Welfare-State Blend',
        whyTempting: 'Reflects standard social democracy.',
        refutation: 'Nozick argues coercive taxation for welfare programs violates self-ownership.',
      },
    },
  },
  {
    id: 'pol-157',
    number: 157,
    tier: 'Basic',
    subfield: SF.CRITICAL_MARX,
    topic: 'Marx & Engels: Class Character of the Capitalist State',
    sourceAnchor: 'Karl Marx & Friedrich Engels, Manifesto of the Communist Party (1848), Section I',
    stem: 'How do Karl Marx and Friedrich Engels famously characterize the executive of the modern representative state in the Communist Manifesto?',
    options: [
      'As an impartial Hegelian universal arbiter standing neutrally above class struggle',
      'As a committee for managing the common affairs of the whole bourgeoisie',
      'As a residual feudal monastery protecting agrarian serfs against industrial banks',
      'As a pluralist deliberative assembly governed solely by Rawlsian public reason',
    ],
    correctIndex: 1,
    correctExplanation:
      'Directly overturning Hegel’s view of the state as universal ethical mediator above civil society, Marx and Engels declare that political power is organized class domination—the modern representative executive acting as "a committee for managing the common affairs of the whole bourgeoisie."',
    teachingTakeaway:
      'Notice *the whole* bourgeoisie: the capitalist state doesn’t necessarily obey one individual billionaire’s whim, it coordinates long-term common stability for the capitalist class system.',
    distractorAnalysis: {
      0: {
        trapName: 'Hegelian Inversion',
        whyTempting: 'Hegel makes the state the universal ethical arbiter.',
        refutation: 'Marx and Engels explicitly reject Hegel’s neutral state as ideological illusion.',
      },
      2: {
        trapName: 'Historical Error',
        whyTempting: 'Section I discusses the transition out of feudalism.',
        refutation: 'The Manifesto celebrates and critiques *modern bourgeois industrialism* destroying feudal estates.',
      },
      3: {
        trapName: 'Rawlsian Anachronism',
        whyTempting: 'Describes modern liberal democratic ideals.',
        refutation: 'Marx treats formal liberal neutrality as a mask over bourgeois class dominance.',
      },
    },
  },
  {
    id: 'pol-158',
    number: 158,
    tier: 'Basic',
    subfield: SF.DEMOCRACY_LAW,
    topic: 'Dahl: Polyarchy Two Dimensions',
    sourceAnchor: 'Robert A. Dahl, Polyarchy: Participation and Opposition (1971), Ch. 1',
    stem: 'Which two overarching analytical dimensions define Robert Dahl’s empirical concept of "polyarchy" (actually existing representative democracy)?',
    options: [
      'Economic wealth equality and judicial supremacy',
      'Direct ancient town-hall assembly attendance and mandatory citizen military service',
      'Public contestation (free opposition/competition) and inclusiveness (universal adult franchise/participation)',
      'Single-party ideological consensus and bureaucratic central planning',
    ],
    correctIndex: 2,
    correctExplanation:
      'Recognizing no real-world state reaches pure ideal "democracy," Dahl maps regimes along two axes: (1) *Liberalization / Public Contestation* (right to organize opposition parties, free press, fair elections) and (2) *Inclusiveness* (expanding suffrage across all adult residents). High scores on both yield Polyarchy.',
    teachingTakeaway:
      'Dahl’s 2D graph: Contestation (can opposition compete freely?) × Inclusiveness (does almost everyone vote?) = Polyarchy.',
    distractorAnalysis: {
      0: {
        trapName: 'Substantive Conflation',
        whyTempting: 'Dahl later critiqued corporate wealth distortion in *Preface to Economic Democracy*.',
        refutation: 'Dahl’s classic 1971 *Polyarchy* axes are strictly institutional *public contestation* and *inclusiveness*.',
      },
      1: {
        trapName: 'Ancient Republic Confusion',
        whyTempting: 'Contrasts ancient direct with modern representative rule.',
        refutation: 'Dahl specifically coined *polyarchy* to model *large-scale modern representative* systems.',
      },
      3: {
        trapName: 'Authoritarian Contradiction',
        whyTempting: 'Uses political science vocabulary.',
        refutation: 'Single-party hegemony destroys public contestation, placing regimes at the bottom-left closed hegemony corner of Dahl’s grid.',
      },
    },
  },
  {
    id: 'pol-159',
    number: 159,
    tier: 'Basic',
    subfield: SF.GLOBAL_HIST,
    topic: 'Kant: Preliminary Articles of Perpetual Peace',
    sourceAnchor: 'Immanuel Kant, Toward Perpetual Peace (1795), Section I',
    stem: 'Which of the following is one of Immanuel Kant’s six "Preliminary Articles" designed to remove immediate causes of war among states?',
    options: [
      'Abolishing standing armies (miles perpetuus) gradually, banning national debts raised for external warfare, and forbidding violent interference in another state’s internal constitution',
      'Mandating every sovereign state adopt identical official religious establishments',
      'Compelling all republics to surrender domestic taxation authority to an international parliament immediately',
      'Permitting preemptive military strikes against monarchies lacking written constitutions',
    ],
    correctIndex: 0,
    correctExplanation:
      'Kant’s six Preliminary Articles outlaw secret war-postponing peace treaties, buying/inheriting sovereign states as property, maintaining standing armies (which provoke arms races), contracting war debts, forcible interference in domestic regimes, and dishonorable wartime atrocities (like assassination/poison) that wreck future peace trust.',
    teachingTakeaway:
      'Kant’s Preliminary Articles clean the slate for peace: No secret reservations, no buying/selling states, phase out standing armies, no war-debt finance, and no foreign regime-change meddling!',
    distractorAnalysis: {
      1: {
        trapName: 'Uniformity Error',
        whyTempting: 'Article 1 requires republican constitutions eventually.',
        refutation: 'Kant demands *republican legal separation of powers*, never uniform state religion—and Preliminary Article 5 forbids *forcing* constitutional change externally.',
      },
      2: {
        trapName: 'World-State Overreach',
        whyTempting: 'Sounds cosmopolitan.',
        refutation: 'Kant explicitly guards domestic fiscal and legislative sovereignty inside a voluntary pacific federation.',
      },
      3: {
        trapName: 'Preventive-War Inversion',
        whyTempting: 'Democratic-peace theorists sometimes endorse regime-change wars.',
        refutation: 'Preliminary Article 5 strictly forbids violent interference in another state’s constitution.',
      },
    },
  },

  // --- Intermediate (Q160-Q172) ---
  {
    id: 'pol-160',
    number: 160,
    tier: 'Intermediate',
    subfield: SF.CLASSICAL_REP,
    topic: 'Plato: Myth of the Metals (Noble Lie)',
    sourceAnchor: 'Plato, Republic (c. 375 BCE), Book III (414b–415d)',
    stem: 'What dual civic function does Plato’s "Myth of the Metals" (the Noble Lie) serve inside Kallipolis?',
    options: [
      'It justifies enslaving foreign prisoners by claiming Greek citizens share literal blood descent from gold deities',
      'It persuades citizens that all are earthborn siblings united by fraternal loyalty to one homeland while differing in innate civic aptitudes (gold, silver, bronze/iron)—explaining class roles without arrogance or rebellion',
      'It teaches producers how to mint pure silver currency free of oligarchic inflation',
      'It convinces guardians to abandon contemplation and conquer Persian empires',
    ],
    correctIndex: 1,
    correctExplanation:
      'Socrates designs the "Phoenician tale" to achieve two civic ends at once: (1) earthborn brotherhood binding every class as literal siblings caring for the same motherland, and (2) differentiated metallic aptitudes (including upward/downward mobility if a golden child is born to bronze parents!) anchoring willing acceptance of functional roles.',
    teachingTakeaway:
      'Plato’s Noble Lie isn’t rigid hereditary caste—it expressly commands promoting bronze-born gold children and demoting gold-born bronze children!',
    distractorAnalysis: {
      0: {
        trapName: 'Racial Caste Misreading',
        whyTempting: 'Popper compared the metals myth to racial caste hierarchies.',
        refutation: 'Crucially, Plato explicitly warns guardians to *demote* their own unworthy bronze offspring and *promote* bright producer children—making it meritocratic/aptitudinal rather than hereditary.',
      },
      2: {
        trapName: 'Literal Metallurgy Trap',
        whyTempting: 'Mentions gold, silver, and bronze.',
        refutation: 'Gold, silver, and bronze are strictly psychological metaphors for reason, spirit, and appetite inside souls—guardians actually forbid handling real gold/silver!',
      },
      3: {
        trapName: 'Imperial Expansion Error',
        whyTempting: 'Book II mentions "feverish city" expansion.',
        refutation: 'The Myth of the Metals turns loyalty *inward* toward protecting the city’s soil as common mother and siblings.',
      },
    },
  },
  {
    id: 'pol-161',
    number: 161,
    tier: 'Intermediate',
    subfield: SF.CLASSICAL_REP,
    topic: 'Aristotle: Rule of Law vs. Rule of the Best Person',
    sourceAnchor: 'Aristotle, Politics (c. 335 BCE), Book III, Chs. 15–16 (1286a–1287b)',
    stem: 'In Politics Book III, Chapter 16, why does Aristotle famously judge "the rule of law" generally superior to rule by any single exceptionally virtuous human being?',
    options: [
      'Because laws are drafted infallibly by divine oracle rather than fallible humans',
      'Because rule by a single virtuous king violates modern Locke-Montesquieu tax treaties',
      'Because "law is intellect without appetite" (reason free from personal anger or bias), whereas even the finest individual ruler faces distorting passions—save in the rare hypothetical case of a wholly incomparable godlike hero',
      'Because written statutes eliminate all need for practical equity (epieikeia) or judicial judgment',
    ],
    correctIndex: 2,
    correctExplanation:
      'Balancing Plato’s *Statesman* preference for living expert intelligence over rigid code, Aristotle contends that passion warps even the best human ruler ("appetite is a wild beast"), making impartial general *law*—"reason unaffected by desire"—preferable, supplemented by equitable judgment where general rules fall short.',
    teachingTakeaway:
      'Aristotle’s rule-of-law maxim: "Law is reason without desire"—preferable to even good rulers because passion twists judgment, while *epieikeia* (equity) adjusts rigid rules to odd cases.',
    distractorAnalysis: {
      0: {
        trapName: 'Divine Law Attribution',
        whyTempting: 'Plato’s *Laws* opens invoking divine lawgivers.',
        refutation: 'Aristotle treats law as accumulated human practical wisdom and constitutional order, not divine oracle.',
      },
      1: {
        trapName: 'Anachronistic Attribution',
        whyTempting: 'Separation of powers echoes Aristotle’s mixed constitution.',
        refutation: 'Locke and Montesquieu postdate Aristotle by two millennia.',
      },
      3: {
        trapName: 'Legal Formalism Error',
        whyTempting: 'Praises written statutory neutrality.',
        refutation: 'Aristotle explicitly stresses both here (III.16) and in Nicomachean Ethics V.10 that *because laws speak universally*, judges need practical *equity (epieikeia)* to handle unforeseen particulars.',
      },
    },
  },
  {
    id: 'pol-162',
    number: 162,
    tier: 'Intermediate',
    subfield: SF.CONTRACT_OBLIG,
    topic: 'Hobbes: Authorization & Personation (Ch. XVI)',
    sourceAnchor: 'Thomas Hobbes, Leviathan (1651), Ch. XVI ("Of Persons, Authors, and Things Personated")',
    stem: 'How does Hobbes’s theory of "authorization" in Leviathan Chapter XVI transform the moral relationship between subjects and sovereign decrees?',
    options: [
      'Because each subject acts as "author" owning the sovereign’s representative public acts—meaning any subject who accuses or punishes the sovereign for injustice contradicts himself by punishing his own authored act',
      'Because authorization lets a parliamentary committee veto sovereign military declarations',
      'Because subjects lend authority temporarily as revocable agents firing the sovereign at will',
      'Because the sovereign guarantees never to enact laws harming any citizen’s private preference',
    ],
    correctIndex: 0,
    correctExplanation:
      'Introducing theatrical *personation* in Ch. XVI, Hobbes separates the natural "author" (subjects) from the artificial "actor" (the sovereign bearing their collective person). Because subjects *own* every official sovereign action ("no man can do injury to himself"), complaining against the sovereign is self-contradictory.',
    teachingTakeaway:
      'Ch. XVI Author/Actor logic: You authored the Leviathan’s public actions—so accusing the sovereign of injustice is absurdly accusing yourself!',
    distractorAnalysis: {
      1: {
        trapName: 'Parliamentary Veto Illusion',
        whyTempting: 'Representation suggests parliamentary oversight.',
        refutation: 'Hobbes insists the authorized sovereign holds absolute discretion over *how* to secure peace without parliamentary check.',
      },
      2: {
        trapName: 'Lockean Agency Inversion',
        whyTempting: 'Locke treats government as a revocable agent/trustee.',
        refutation: 'In Hobbes, subjects authorize the sovereign irrevocably (except against immediate lethal threats to survival).',
      },
      3: {
        trapName: 'Preference-Protection Myth',
        whyTempting: 'Contract exists for subjects’ peace.',
        refutation: 'Subjects explicitly accept sovereign laws even when painful to private preference, barring only direct self-destruction.',
      },
    },
  },
  {
    id: 'pol-163',
    number: 163,
    tier: 'Intermediate',
    subfield: SF.CONTRACT_OBLIG,
    topic: 'Rousseau: Sovereign vs. Government',
    sourceAnchor: 'Jean-Jacques Rousseau, The Social Contract (1762), Book III, Ch. 1',
    stem: 'In Book III of The Social Contract, what critical functional distinction does Rousseau draw between the "Sovereign" and the "Government" (or Prince/Magistrates)?',
    options: [
      'The Sovereign enforces particular criminal arrests daily, whereas the Government drafts universal constitutional principles',
      'The Sovereign is an inherited royal family, whereas the Government is a directly assembled citizen crowd',
      'The Sovereign is the entire citizen body willing universal general laws (legislative power), whereas the Government is an intermediate body executing particular decrees (executive power) as mere commission of the Sovereign',
      'Rousseau equates Sovereign and Government completely because legislative power cannot be separated from administration',
    ],
    correctIndex: 2,
    correctExplanation:
      'Rousseau strictly forbids the Sovereign (the assembled citizenry acting via universal general-will laws) from handling particular day-to-day administrative decrees over specific persons—assigning particular execution to a subordinate commissioned *Government* (democracy, aristocracy, or monarchy) whose officers can be recalled anytime.',
    teachingTakeaway:
      'Rousseau’s anatomy: Sovereign = People making *general laws* (universal); Government = commissioned officers executing *particular acts* (always revocable!).',
    distractorAnalysis: {
      0: {
        trapName: 'Function Inversion',
        whyTempting: 'Confuses legislative and executive scopes.',
        refutation: 'The Sovereign *cannot* issue particular criminal sentences or decrees—laws under the general will must remain general in form and object.',
      },
      1: {
        trapName: 'Monarchical Swap',
        whyTempting: 'Everyday English calls kings "sovereign."',
        refutation: 'Rousseau’s radical break in Book I–III is relocating *sovereignty* exclusively in the citizen body, reducing even a king to a revocable *magistrate* of Government.',
      },
      3: {
        trapName: 'Fusion Fabrication',
        whyTempting: 'Rousseau rejects Montesquieu’s *divided* sovereignty.',
        refutation: 'Rousseau rejects dividing supreme *sovereignty*, yet strictly separates supreme legislative *Sovereign* from subordinate executive *Government*.',
      },
    },
  },
  {
    id: 'pol-164',
    number: 164,
    tier: 'Intermediate',
    subfield: SF.LIBERTY_LIB,
    topic: 'Rawls: Constitutional vs. Overlapping Consensus',
    sourceAnchor: 'John Rawls, Political Liberalism (1993), Lecture IV, §§6–7',
    stem: 'In Lecture IV of Political Liberalism, how does a full "overlapping consensus" go deeper than a transitional "constitutional consensus"?',
    options: [
      'Constitutional consensus establishes only procedural democratic rules without shared political principles of substantive basic justice or broad public social minimums, whereas overlapping consensus grounds a complete political conception in citizens’ diverse comprehensive moral doctrines',
      'Constitutional consensus abolishes written judicial review, whereas overlapping consensus requires a single national church',
      'Constitutional consensus holds permanently without social friction, whereas overlapping consensus decays immediately whenever power shifts',
      'Both terms denote identical strategic peace treaties among warring religious factions',
    ],
    correctIndex: 0,
    correctExplanation:
      'Rawls charts a three-stage deepening: (1) *Modus vivendi* (pure power truce), -> (2) *Constitutional consensus* (citizens accept democratic electoral procedures and narrow political liberties, yet still battle over socioeconomic minimums and deep moral anchors), -> (3) *Overlapping consensus* (full political conception of justice affirmed morally from diverse worldviews).',
    teachingTakeaway:
      'Rawls’s three-step deepening ladder: Modus Vivendi (strategic truce) -> Constitutional Consensus (procedural shell) -> Overlapping Consensus (deep moral endorsement of full justice).',
    distractorAnalysis: {
      1: {
        trapName: 'Theocratic Fabrication',
        whyTempting: 'Mentions religious diversity.',
        refutation: 'Overlapping consensus explicitly excludes imposing a single state religion.',
      },
      2: {
        trapName: 'Stability Reversal',
        whyTempting: 'Confuses modus vivendi instability with overlapping consensus.',
        refutation: 'A *modus vivendi* collapses when power shifts; *overlapping consensus* delivers deep moral stability "for the right reasons."',
      },
      3: {
        trapName: 'Term Collapse',
        whyTempting: 'All three appear in Lecture IV.',
        refutation: 'Lecture IV §§6–7 explicitly constructs the sequence separating *modus vivendi*, *constitutional consensus*, and *overlapping consensus*.',
      },
    },
  },
  {
    id: 'pol-165',
    number: 165,
    tier: 'Intermediate',
    subfield: SF.LIBERTY_LIB,
    topic: 'Mill: Four Epistemic Grounds for Free Expression',
    sourceAnchor: 'John Stuart Mill, On Liberty (1859), Ch. II',
    stem: 'Which four epistemic arguments compose John Stuart Mill’s famous case against suppressing even wildly unpopular or seemingly false opinions in On Liberty Chapter II?',
    options: [
      'Censors are corrupt; truth is purely relative; speech hurts nobody; printing presses fuel economic trade',
      '1) Censored view might be true (infallibility assumption); 2) Error often holds a portion of truth; 3) Even wholly true doctrine degrades into unexamined "dead dogma" without contestation; 4) Its living meaning fades unless actively defended',
      '1) Natural law forbids censorship; 2) Speech builds civic virtue; 3) Democracy demands unanimity; 4) Religion forbids state control',
      '1) Minorities always hold superior wisdom; 2) Emotions shouldn’t guide laws; 3) Censorship is expensive; 4) Judges lack linguistic training',
    ],
    correctIndex: 1,
    correctExplanation:
      'Mill’s four-part epistemic architecture in Ch. II covers every truth scenario: (1) if suppressed view is true, censorship assumes infallibility; (2) if partly false/partly true, suppression destroys the missing fragment; (3 & 4) even if received orthodoxy is 100% true, without vigorous challenge it withers into rote "dead dogma" stripped of rational comprehension and vital force.',
    teachingTakeaway:
      'Mill’s unbeatable Ch. II dilemma: Whether the heretic is *right*, *partly right*, or *100% wrong*, silencing them harms truth itself!',
    distractorAnalysis: {
      0: {
        trapName: 'Relativism/Pragmatism Confusion',
        whyTempting: 'Sounds vaguely free-market/skeptical.',
        refutation: 'Mill firmly believes *objective truth* exists and advances via dialectical collision, rejecting relativism.',
      },
      2: {
        trapName: 'Deontological/Religious Transplant',
        whyTempting: 'Cites natural law and civic virtue.',
        refutation: 'Mill argues explicitly as a progressive *utilitarian epistemologist* rather than citing pre-political natural rights or theology.',
      },
      3: {
        trapName: 'Pragmatic Trivia Mix',
        whyTempting: 'Administrative expense is a minor practical point.',
        refutation: 'Mill’s canonical summary at the end of Ch. II specifically enumerates those exact four epistemic pillars.',
      },
    },
  },
  {
    id: 'pol-166',
    number: 166,
    tier: 'Intermediate',
    subfield: SF.DISTRIBUTIVE,
    topic: 'Dworkin: Hypothetical Insurance Market',
    sourceAnchor: 'Ronald Dworkin, Sovereign Virtue (2000), Ch. 2',
    stem: 'How does Ronald Dworkin prevent his "equality of resources" auction from abandoning citizens born with severe physical disabilities or scarce marketable talents without collapsing into boundless compensation?',
    options: [
      'By awarding every citizen with a disability an unlimited blank check until their subjective happiness equals the richest resident’s',
      'By forcing disabled citizens to remain outside the economic auction under purely private religious charity',
      'By using a "hypothetical insurance market" model—asking how much coverage rational islanders behind a veil of ignorance about natural endowments would pay into a collective pool against disability or low earning power—funded via progressive taxation',
      'By redistributing 100% of gross income after each workday regardless of hours worked',
    ],
    correctIndex: 2,
    correctExplanation:
      'Realizing that merely giving a severely disabled islander equal clamshells fails egalitarian intuition, yet unlimited compensation drains society entirely ("slavery of the talented"), Dworkin imagines islanders equally ignorant of their handicap/skill risks buying fair insurance—translating the median rational insurance premium into progressive tax-funded compensation.',
    teachingTakeaway:
      'Dworkin’s hypothetical insurance market solves the "bottomless medical sinkhole" problem cleanly: compensate up to what rational peers behind an endowment veil would insure for!',
    distractorAnalysis: {
      0: {
        trapName: 'Bottomless Pit Error',
        whyTempting: 'Naive egalitarianism tries maximizing disabled welfare endlessly.',
        refutation: 'Dworkin explicitly warns unlimited resource transfer would impoverish everyone else to zero utility—hypothetical insurance sets a principled rational cap.',
      },
      1: {
        trapName: 'Nozickian Exclusion Trap',
        whyTempting: 'Libertarians leave medical aid largely to private charity.',
        refutation: 'Dworkin designs robust public tax-funded social insurance directly inside justice.',
      },
      3: {
        trapName: 'Simple Outcome Leveling',
        whyTempting: 'Flattens income equality completely.',
        refutation: 'Dworkin fiercely preserves *ambition-sensitivity*—people working harder or choosing risky option luck keep unequal earned rewards.',
      },
    },
  },
  {
    id: 'pol-167',
    number: 167,
    tier: 'Intermediate',
    subfield: SF.DISTRIBUTIVE,
    topic: 'Rawls: Property-Owning Democracy vs. Welfare-State Capitalism',
    sourceAnchor: 'John Rawls, Justice as Fairness: A Restatement (2001), §§41–42',
    stem: 'Why does John Rawls reject "welfare-state capitalism" in favor of "property-owning democracy" (or liberal socialism) in his final restatement of Justice as Fairness?',
    options: [
      'Because welfare-state capitalism lets a tiny wealthy minority monopolize productive capital and political control while merely handing ex post cash subsistence to marginalized classes, failing fair value of political liberties and mutual self-respect',
      'Because welfare-state capitalism completely bans private family inheritance and luxury goods',
      'Because Rawls eventually embraced Nozick’s laissez-faire minimal state over any social safety net',
      'Because property-owning democracy outlaws private ownership of homes and personal tools',
    ],
    correctIndex: 0,
    correctExplanation:
      'In §§41–42 of *Justice as Fairness: A Restatement*, Rawls sharpens his radical institutional critique: *welfare-state capitalism* waits until giant capital concentration creates a permanent demoralized underclass, then tosses subsistence checks—whereas *property-owning democracy* disperses wealth, land, human capital, and productive ownership *ex ante* across every citizen.',
    teachingTakeaway:
      'Huge Rawls surprise for students: Rawls *rejects* welfare-state capitalism! He prefers *property-owning democracy* (wide pre-distribution of capital) or liberal socialism.',
    distractorAnalysis: {
      1: {
        trapName: 'Reversal of Policy',
        whyTempting: 'Taxing inheritance heavily is actually *property-owning democracy*’s tool.',
        refutation: 'Welfare-state capitalism leaves massive generational capital inheritance largely intact; *property-owning democracy* uses stiff inheritance/gift taxes to disperse ownership widely.',
      },
      2: {
        trapName: 'Libertarian Myth',
        whyTempting: 'Rawls critiques "welfare state."',
        refutation: 'Rawls critiques welfare-state capitalism from the *egalitarian left* for not dispersing capital and power far enough—not from Nozick’s right!',
      },
      3: {
        trapName: 'State Communism Confusion',
        whyTempting: 'Mentions "liberal socialism" nearby.',
        refutation: 'Property-owning democracy explicitly preserves widespread *private* ownership of productive capital and personal property distributed broadly.',
      },
    },
  },
  {
    id: 'pol-168',
    number: 168,
    tier: 'Intermediate',
    subfield: SF.CRITICAL_MARX,
    topic: 'Habermas: Bourgeois Public Sphere & Refeudalization',
    sourceAnchor: 'Jürgen Habermas, The Structural Transformation of the Public Sphere (1962/1989)',
    stem: 'In Jürgen Habermas’s early masterpiece on the "bourgeois public sphere" (Öffentlichkeit), what historic ideal did 18th-century coffeehouses and journals inaugurate—and what does he diagnose as its "refeudalization"?',
    options: [
      'Citizens bracketed social status to critique state policy through rational argument, before commercialized mass media and PR spectacle turned citizens back into passive applause-audiences consuming staged authority',
      'Medieval knights opened feudal castles to peasant juries before industrial factories shut down printing presses',
      'Early modern monarchs funded free public universities exclusively for working-class trade unions',
      'Parliamentary elections replaced all rational debate with mathematical Arrow voting formulas',
    ],
    correctIndex: 0,
    correctExplanation:
      'Habermas traces how early coffeehouses, salons, and independent journals carved out a rational-critical "public sphere" where force of the better argument trumped noble title—only to suffer "refeudalization" when corporate conglomerates and PR image-making re-transformed public debate into medieval-style staged spectacle displayed *before* passive consumers.',
    teachingTakeaway:
      'Public sphere ideal = status-bracketing rational critique; Refeudalization = PR spin & commercial spectacle turning critical citizens back into passive spectators.',
    distractorAnalysis: {
      1: {
        trapName: 'Literal Medieval Misreading',
        whyTempting: 'Takes "refeudalization" as literal knights and castles.',
        refutation: 'Habermas uses "refeudalization" analogically: medieval lords displayed status ceremonially *before* subjects, just as modern PR stages politics *before* media consumers.',
      },
      2: {
        trapName: 'Monarchical Welfare Myth',
        whyTempting: 'Cites state funding.',
        refutation: 'The *bourgeois* public sphere grew among private civil-society citizens critically checking state power, not monarchical funding for unions.',
      },
      3: {
        trapName: 'Social-Choice Anachronism',
        whyTempting: 'Arrow published in 1951.',
        refutation: 'Habermas’s 1962 historical sociology studies public opinion, press commercialization, and advertising—not Arrow’s voting axioms.',
      },
    },
  },
  {
    id: 'pol-169',
    number: 169,
    tier: 'Intermediate',
    subfield: SF.CRITICAL_MARX,
    topic: 'Arendt: Banality of Evil & Thoughtlessness',
    sourceAnchor: 'Hannah Arendt, Eichmann in Jerusalem (1963) & The Life of the Mind (1978)',
    stem: 'What philosophical insight did Hannah Arendt express with the famously misunderstood phrase "the banality of evil" in Eichmann in Jerusalem?',
    options: [
      'That Adolf Eichmann acted as an innocent helpless victim lacking personal moral responsibility',
      'That extreme state atrocities are trivial everyday infractions undeserving of capital punishment',
      'That monstrous systemic evil can be executed not by fanatical demonic sadists, but by ordinary bureaucrats exhibiting shallow "thoughtlessness"—an inability to think from the standpoint of anybody else',
      'That all ordinary obedience to constitutional law inevitably degenerates into genocide',
    ],
    correctIndex: 2,
    correctExplanation:
      'Expecting a bloodthirsty monster in the Jerusalem courtroom, Arendt observed instead an astonishingly cliché-ridden, careerist functionary who stopped thinking critically. Calling his evil "banal" meant his *motives* were unimaginatively shallow ("thoughtlessness")—while affirming his absolute personal guilt deserving execution.',
    teachingTakeaway:
      '"Banality" describes Eichmann’s shallow *motives* (careerism + cliché-ridden thoughtlessness), NEVER excusing his monstrous *deeds* or guilt!',
    distractorAnalysis: {
      0: {
        trapName: 'Exoneration Misreading',
        whyTempting: 'Critics famously misread Arendt as excusing Eichmann as a cog.',
        refutation: 'Arendt explicitly tells Eichmann in her closing epilogue that no bureaucratic cog-theory mitigates guilt and strongly endorses his execution.',
      },
      1: {
        trapName: 'Lexical Confusion ("Banal" = Trivial)',
        whyTempting: 'Colloquial "banal" means minor or boring.',
        refutation: 'Arendt stresses the *horror* was staggering—it was the perpetrator’s non-demonic, bureaucratic *shallowness* of reflection that defied traditional evil tropes.',
      },
      3: {
        trapName: 'Anti-Legal Overgeneralization',
        whyTempting: 'Eichmann cited distorted Kantian duty.',
        refutation: 'Arendt condemns blind cliché-obedience precisely by contrasting it with genuine *enlarged mentality* (reflective political judgment).',
      },
    },
  },
  {
    id: 'pol-170',
    number: 170,
    tier: 'Intermediate',
    subfield: SF.DEMOCRACY_LAW,
    topic: 'Dahl: Polyarchy’s Seven Institutional Guarantees',
    sourceAnchor: 'Robert A. Dahl, Democracy and Its Critics (1989), Ch. 15',
    stem: 'Which institutional set must exist together for a large-scale nation-state to qualify as a functioning "polyarchy" in Robert Dahl’s framework?',
    options: [
      'Elected officials, free/fair elections, inclusive suffrage, right to run for office, freedom of expression, alternative sources of information, and associational autonomy',
      'Unanimous consensus voting, abolition of political parties, state-owned media, and annual sortition',
      'Judicial appointment for life, strict property qualifications for upper houses, and mandatory military service',
      'Direct citizen assembly attendance replacing parliaments plus hereditary constitutional monarchy',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Polyarchy* (1971) and *Democracy and Its Critics* (1989), Dahl specifies seven (later eight) concrete institutional preconditions operationalizing contestation and inclusiveness—highlighting independent *alternative sources of information* and *associational autonomy* alongside clean ballots.',
    teachingTakeaway:
      'Elections without independent media and independent civil associations aren’t polyarchy—Dahl builds all seven institutional guarantees into democratic legitimacy.',
    distractorAnalysis: {
      1: {
        trapName: 'Rousseauian/One-Party Distortion',
        whyTempting: 'Mixes Rousseauian anti-faction with authoritarianism.',
        refutation: 'Dahl places competitive autonomous political parties and plural media at the absolute heart of polyarchy.',
      },
      2: {
        trapName: 'Mixed-Regime Anachronism',
        whyTempting: 'Describes 18th-century British balanced monarchy.',
        refutation: 'Property qualifications violate Dahl’s core inclusiveness requirement.',
      },
      3: {
        trapName: 'Ancient/Modern Mashup',
        whyTempting: 'Athenians used direct assemblies.',
        refutation: 'Dahl explicitly defines polyarchy via *elected officials* suited to modern nation-state scale.',
      },
    },
  },
  {
    id: 'pol-171',
    number: 171,
    tier: 'Intermediate',
    subfield: SF.DEMOCRACY_LAW,
    topic: 'King: Just vs. Unjust Positive Law',
    sourceAnchor: 'Martin Luther King Jr., "Letter from Birmingham Jail" (1963)',
    stem: 'In his "Letter from Birmingham Jail," by what two classic criteria (drawing on Augustine and Aquinas alongside democratic reciprocity) does Martin Luther King Jr. classify a statute as an "unjust law" lacking moral binding force?',
    options: [
      'Any law raising tax burdens on commercial corporations or passed without unanimous voter approval',
      'Any human code out of harmony with moral/natural law (degrading human personality) OR inflicted by a majority upon a minority that had no part in enacting or voting on it',
      'Any statute enacted without direct ratification by all nine Supreme Court justices',
      'Any law interfering with private liberty regardless of whether it prevents demonstrable harm to others',
    ],
    correctIndex: 1,
    correctExplanation:
      'King bridges natural-law personalism ("an unjust law is no law at all," squaring or distorting human personality) with strict democratic non-domination ("a code that a numerical or power majority compels a minority group to obey but does not make binding on itself" or denies minorities equal vote).',
    teachingTakeaway:
      'King’s double criterion combines substantive dignity (does it uplift or degrade human personality?) + democratic reciprocity (did the governed share an equal vote?).',
    distractorAnalysis: {
      0: {
        trapName: 'Libertarian Unanimity Error',
        whyTempting: 'Unanimity protects minorities.',
        refutation: 'King calls for equal democratic voting rights and racial equality—never fiscal unanimity.',
      },
      2: {
        trapName: 'Judicial Pre-Clearance Fabrication',
        whyTempting: 'King praised *Brown v. Board of Education* in the Letter.',
        refutation: 'Judicial rulings weren’t his philosophical test of justice—moral law and democratic reciprocity were.',
      },
      3: {
        trapName: 'Millian Harm Substitution',
        whyTempting: 'Harm Principle regulates coercion.',
        refutation: 'King’s Birmingham Letter explicitly synthesizes Augustine, Aquinas, Martin Buber, and Paul Tillich on *human personality* and voting equality.',
      },
    },
  },
  {
    id: 'pol-172',
    number: 172,
    tier: 'Intermediate',
    subfield: SF.GLOBAL_HIST,
    topic: 'Rawls: Five Types of Domestic Societies Globally',
    sourceAnchor: 'John Rawls, The Law of Peoples (1999), §1 & §§7–15',
    stem: 'In The Law of Peoples, why does Rawls instruct liberal peoples to grant international recognition and equal standing to "decent hierarchical peoples" (like his fictional Kazanistan)?',
    options: [
      'Because decent hierarchical peoples match Western liberal democracies in full domestic gender and religious equality',
      'Because although non-liberal (lacking individualist equal voting or full separation of religion and state), they remain peaceful, honor basic human rights, and govern via a decent consultation hierarchy—deserving toleration rather than coercive regime change',
      'Because Rawls thinks non-Western societies are permanently incapable of liberal equality',
      'Because decent hierarchical peoples fund affluent nations’ Global Resource Dividend',
    ],
    correctIndex: 1,
    correctExplanation:
      'Analogous to domestic toleration of reasonable non-liberal religions in *Political Liberalism*, international public reason tolerates peaceful "decent hierarchical peoples" that respect core human rights (life, liberty from slavery, subsistence, personal property, formal justice) and consult dissenters—preserving mutual international respect.',
    teachingTakeaway:
      'Rawls’s international toleration test: Respect peaceful "decent hierarchical peoples" who honor basic human rights; reserve coercion only for aggressive or abusive "outlaw states."',
    distractorAnalysis: {
      0: {
        trapName: 'Equality Conflation',
        whyTempting: 'Why else call them "decent"?',
        refutation: 'Rawls explicitly defines Kazanistan as *non-liberal*—granting religious privilege and indirect group-consultation rather than equal individual Western suffrage.',
      },
      2: {
        trapName: 'Cultural Determinism Error',
        whyTempting: 'Critics accuse Rawls of relativizing human rights abroad.',
        refutation: 'Rawls hopes non-liberal decent peoples may evolve peacefully toward fuller liberalism—he simply bars *coercive sanctions or war* to force them.',
      },
      3: {
        trapName: 'Pogge Swap',
        whyTempting: 'Mentions the GRD.',
        refutation: 'The Global Resource Dividend is *Thomas Pogge’s* cosmopolitan tax proposal, rejected by Rawls.',
      },
    },
  },

  // --- Advanced (Q173-Q187) ---
  {
    id: 'pol-173',
    number: 173,
    tier: 'Advanced',
    subfield: SF.CLASSICAL_REP,
    topic: 'Machiavelli: Fortuna & Temporal Adaptability',
    sourceAnchor: 'Machiavelli, The Prince, Ch. XXV & Discourses on Livy, Book III, Ch. 9',
    stem: 'Why does Machiavelli argue in Discourses III.9 that republics outlast individual princes when confronting shifting historical turns of Fortuna?',
    options: [
      'Because republican assemblies rely on sacred astrological prophecies to foresee exact future crises',
      'Because individual princes hold fixed temperaments (cautious or impetuous) that fail once times shift, whereas diverse citizens within a republic supply varied leaders suited to each changing era',
      'Because republics prohibit military expansion permanently, insulating them from foreign contingency',
      'Because hereditary monarchs refuse to collect strategic taxes from merchants',
    ],
    correctIndex: 1,
    correctExplanation:
      'Machiavelli observes human psychology is remarkably rigid: an impetuous Pope Julius II succeeds when boldness fits the times yet crashes when caution is required (Fabius Maximus). A republic endures longer than a single prince precisely because plural citizen bodies can swap bold Scipios for cautious Fabiuses as circumstances shift.',
    teachingTakeaway:
      'Machiavelli’s systemic argument for republics: One ruler has *one* fixed temperament; a diverse republic stocks *many* temperaments to match shifting *Fortuna*.',
    distractorAnalysis: {
      0: {
        trapName: 'Astrology Confusion',
        whyTempting: 'Renaissance thinkers referenced fortune and omens.',
        refutation: 'Machiavelli places agency squarely in institutional adaptability and human prudence, not prophecy.',
      },
      2: {
        trapName: 'Isolationist Fabrication',
        whyTempting: 'Venice stayed relatively defensive.',
        refutation: 'Machiavelli explicitly praises *expansive* Rome over defensive Sparta/Venice in Discourses I.6!',
      },
      3: {
        trapName: 'Fiscal Error',
        whyTempting: 'Resource shortages ruin states.',
        refutation: 'Discourses III.9 explicitly turns on *temperamental rigidity* vs. *republican pluralism* when matching the quality of the times.',
      },
    },
  },
  {
    id: 'pol-174',
    number: 174,
    tier: 'Advanced',
    subfield: SF.CLASSICAL_REP,
    topic: 'Pettit: Common Avowable Interests',
    sourceAnchor: 'Philip Pettit, Republicanism (1997), Ch. 2 & "Depoliticizing Democracy" (2004)',
    stem: 'What criterion separates *non-arbitrary* coercive state interference from *dominating* interference in Philip Pettit’s neo-republican theory?',
    options: [
      'Whether the interference is unanimously consented to by every resident taxpayer each year',
      'Whether the law was enacted strictly by simple 50%+1 legislative referendum without judicial appeal',
      'Whether the interference is forced by democratic contestatory controls to track the "common avowable interests" of those governed rather than rulers’ private or factional whims',
      'Whether the statute minimizes total state spending below 10% of national GDP',
    ],
    correctIndex: 2,
    correctExplanation:
      'For Pettit, non-arbitrariness requires that state interference track *common, publicly avowable interests* of citizens—enforced through constitutional separations, contestatory courts, and open deliberation—rather than depending solely on actual consent (impossible) or unchecked majoritarian preference.',
    teachingTakeaway:
      'What makes law non-dominating? Not literal unanimity, and not bare 51% will—it’s institutional tracking of *common avowable interests* checked by contestation.',
    distractorAnalysis: {
      0: {
        trapName: 'Consent Impossibility Trap',
        whyTempting: 'Voluntary consent removes arbitrariness in contract law.',
        refutation: 'Pettit explicitly rejects actual consent as hopelessly utopian for modern states, relying instead on *contestability* and tracking common interests.',
      },
      1: {
        trapName: 'Majoritarian Confusion',
        whyTempting: 'Democracy often means 51% majority.',
        refutation: 'Pettit warns unchecked 51% referenda can impose *majority domination* over permanent minorities.',
      },
      3: {
        trapName: 'Minimal-State Libertarian Swap',
        whyTempting: 'Libertarians track interference volume via state size.',
        refutation: 'Pettit measures freedom by *absence of arbitrary control*, supporting substantial public welfare/antipower when non-arbitrary.',
      },
    },
  },
  {
    id: 'pol-175',
    number: 175,
    tier: 'Advanced',
    subfield: SF.CONTRACT_OBLIG,
    topic: 'Locke: Money & Tacit Consent to Inequality',
    sourceAnchor: 'John Locke, Second Treatise of Government (1689), Ch. V (§§36–50)',
    stem: 'In Chapter V of the Second Treatise, how does the invention of durable money transform property holdings under Locke’s natural-law provisos?',
    options: [
      'Tacit universal consent to assign value to gold and silver permits unlimited unequal land accumulation without violating the spoilage proviso—provided money-mediated productivity keeps everyone’s baseline better off than uncultivated waste',
      'Money instantly invalidates all pre-political labor-mixing claims and transfers every farm to royal ownership',
      'Gold currency triggers immediate civil war unless redistributed annually under a Difference Principle',
      'Money requires an international sovereign parliament before private farms can sell surplus wheat',
    ],
    correctIndex: 0,
    correctExplanation:
      'Because gold and silver do not rot, people’s pre-political *tacit consent* to trade perishables for durable coin overcomes the *spoilage limit*—and Locke argues intensive cultivated market agriculture raises living standards so dramatically that even an English day-laborer lodges and feeds better than an unpropertied king in uncultivated wilderness (§41), satisfying sufficiency.',
    teachingTakeaway:
      'Locke’s Ch. V pivot: Tacit consent to non-rotting money bypasses spoilage + market productivity saves sufficiency -> legitimizing unequal pre-political wealth!',
    distractorAnalysis: {
      1: {
        trapName: 'Statist Confiscation Error',
        whyTempting: 'Hobbes makes sovereign law create property.',
        refutation: 'For Locke, even money arises via pre-political tacit agreement *before* civil government exists ("out of the bounds of society," §50).',
      },
      2: {
        trapName: 'Rawlsian Anachronism',
        whyTempting: 'Lockean sufficiency echoes improving the worst-off.',
        refutation: 'Locke defends sharp unequal property accumulation prior to the state without a Rawlsian Difference Principle.',
      },
      3: {
        trapName: 'Institutional Reversal',
        whyTempting: 'Modern fiat currency requires central banks.',
        refutation: 'Locke deliberately models *gold/silver commodity money* emerging through pre-governmental tacit consent.',
      },
    },
  },
  {
    id: 'pol-176',
    number: 176,
    tier: 'Advanced',
    subfield: SF.CONTRACT_OBLIG,
    topic: 'Wellman: Samaritanism Defense of Political Legitimacy',
    sourceAnchor: 'Christopher Heath Wellman, "Toward a Liberal Theory of Political Obligation" (2001)',
    stem: 'How does Christopher Wellman attempt to defeat A. John Simmons’s voluntarist philosophical anarchism by appealing to "Samaritan duties"?',
    options: [
      'By claiming citizens owe obedience out of pure personal gratitude for public cultural monuments',
      'By reviving Locke’s tacit consent through inheritance of family automobiles and roads',
      'By arguing that each person holds a non-voluntary Samaritan duty to help rescue neighbors from catastrophic state-of-nature peril at modest personal cost—which requires submitting to the single local state capable of enforcing territorial peace',
      'By denying that citizens hold any moral right to self-determination absent sovereign orders',
    ],
    correctIndex: 2,
    correctExplanation:
      'Drawing on ordinary rescue duties (like pulling a stranger from danger when it costs little), Wellman argues saving fellow residents from Hobbesian anarchy cannot be done via uncoordinated individual favors—it demands obeying *specifically* the local territorial state whose compliance avoids coordination breakdown, meeting Simmons’s particularity requirement without consent.',
    teachingTakeaway:
      'Wellman’s Samaritan twist: You don’t need consent to rescue neighbors from chaos—and since rescue requires local territorial rule-following, obligation binds locally!',
    distractorAnalysis: {
      0: {
        trapName: 'Gratitude Theory Confusion',
        whyTempting: 'Gratitude is another non-voluntarist obligation theory.',
        refutation: 'Wellman rejects gratitude and fair play as failing against Nozick/Simmons, grounding duty instead in *Samaritan peril-prevention*.',
      },
      1: {
        trapName: 'Lockean Consent Relapse',
        whyTempting: 'Tacit consent uses territorial presence.',
        refutation: 'Wellman *agrees* with Simmons that actual consent fails empirically, seeking a non-consensual duty instead.',
      },
      3: {
        trapName: 'Hobbesian Absolutism Error',
        whyTempting: 'Invokes state-of-nature chaos.',
        refutation: 'Wellman’s Samaritanism is thoroughly *liberal*: imposing state coercion is justified *only* when genuinely needed to avert severe peril at reasonable cost.',
      },
    },
  },
  {
    id: 'pol-177',
    number: 177,
    tier: 'Advanced',
    subfield: SF.CONTRACT_OBLIG,
    topic: 'Mills: Epistemology of Ignorance in the Racial Contract',
    sourceAnchor: 'Charles W. Mills, The Racial Contract (1997), Chs. 1 & 3',
    stem: 'Why does Charles W. Mills characterize the cognitive blindspot produced by the Racial Contract as an active "epistemology of ignorance" rather than mere innocent lack of information?',
    options: [
      'Because signatories actively co-produce and reward structured misrecognition—erasing colonial violence and systemic white supremacy so beneficiaries experience racial hierarchy as natural or invisible',
      'Because lack of public elementary schools left nineteenth-century voters illiterate about world geography',
      'Because Rawls’s Veil of Ignorance literally prescribes hiding racial facts from real citizens after exiting the Original Position',
      'Because biological cognitive limits prevent human brains from understanding historical reparations',
    ],
    correctIndex: 0,
    correctExplanation:
      'Mills’s "inverted epistemology" is not passive empty ignorance—it is a socially policed pattern of localized and global cognitive dysfunctions (white amnesia about empire, meritocracy myths, moral erasure of non-white suffering) that lets Racial Contract beneficiaries believe their world is colorblind and fair.',
    teachingTakeaway:
      'Epistemology of ignorance = *structurally produced, motivated mis-knowing*, not accidental absence of textbook facts.',
    distractorAnalysis: {
      1: {
        trapName: 'Innocent Educational Deficit Trap',
        whyTempting: '"Ignorance" commonly means lack of schooling.',
        refutation: 'Mills stresses the most educated philosophers, jurists, and historians led the construction of racialized ignorance.',
      },
      2: {
        trapName: 'Rawlsian Veil Pun Error',
        whyTempting: 'Uses the same word "ignorance."',
        refutation: 'Rawls’s *Veil of Ignorance* is a hypothetical impartiality filter lifted once principles are applied—whereas Mills diagnoses real-world *racial white ignorance* (though Mills critiques Rawls’s silence on race separately).',
      },
      3: {
        trapName: 'Biological Determinism Error',
        whyTempting: 'Mentions cognitive dysfunction.',
        refutation: 'Mills explicitly defines white ignorance as *socially and politically cultivated*, curable through non-ideal critical engagement.',
      },
    },
  },
  {
    id: 'pol-178',
    number: 178,
    tier: 'Advanced',
    subfield: SF.LIBERTY_LIB,
    topic: 'John Gray: Modus Vivendi Liberalism',
    sourceAnchor: 'John Gray, Two Faces of Liberalism (2000), Chs. 1 & 4',
    stem: 'How does John Gray’s "modus vivendi liberalism" invert John Rawls’s defense of overlapping consensus by radicalizing Isaiah Berlin’s value pluralism?',
    options: [
      'Gray claims Berlin’s pluralism proves that Western liberal individual rights represent the sole universally rational regime',
      'Gray agrees with Rawls that liberal neutral principles enjoy timeless moral superiority over non-liberal communities',
      'Gray argues that if Berlin’s value pluralism is true, no single liberal rights regime holds universal priority over rival good ways of life—so liberalism’s proper goal is peaceful practical coexistence (modus vivendi) rather than universal moral consensus',
      'Gray defends Carl Schmitt’s homogeneous friend-enemy state against religious toleration',
    ],
    correctIndex: 2,
    correctExplanation:
      'In *Two Faces of Liberalism*, Gray argues liberalism always held two conflicting faces: the universal rational-consensus project (Locke, Kant, Rawls) vs. the Hobbesian peaceful-coexistence project (*modus vivendi*). Taking Berlin’s pluralism seriously means non-liberal ways of life also realize genuine human goods—making universal liberal hegemony impossible and tolerant *modus vivendi* the wisest aim.',
    teachingTakeaway:
      'Gray flips Rawls upside down: Rawls says *modus vivendi* is too thin and seeks overlapping consensus; Gray says true value pluralism leaves *modus vivendi* as our highest humane goal!',
    distractorAnalysis: {
      0: {
        trapName: 'Comprehensive Liberalism Reversal',
        whyTempting: 'Berlin himself leaned toward liberal priority.',
        refutation: 'Gray explicitly charges Berlin with inconsistency for prioritizing negative liberty despite genuine value pluralism.',
      },
      1: {
        trapName: 'Rawlsian Convergence Error',
        whyTempting: 'Gray praises Hobbesian peace.',
        refutation: 'Gray directly attacks Rawls’s *Political Liberalism* as disguised Kantian sectarianism.',
      },
      3: {
        trapName: 'Schmittian Collapse Trap',
        whyTempting: 'Both criticize universal liberal rationalism.',
        refutation: 'Gray passionately champions peaceful pluralism, toleration, and anti-fundamentalism—rejecting Schmitt’s militarist homogeneity.',
      },
    },
  },
  {
    id: 'pol-179',
    number: 179,
    tier: 'Advanced',
    subfield: SF.LIBERTY_LIB,
    topic: 'Kymlicka: National Minorities vs. Polyethnic Immigrants',
    sourceAnchor: 'Will Kymlicka, Multicultural Citizenship (1995), Chs. 2 & 5',
    stem: 'Why does Will Kymlicka distinguish historically settled "national minorities" (such as Indigenous nations or Quebecois) from voluntary "polyethnic" immigrant groups when assigning group rights?',
    options: [
      'Because national minorities were involuntarily incorporated and retain distinct, territorially rooted societal cultures justifying self-government rights, whereas voluntary immigrants typically seek fair terms of integration plus polyethnic accommodations rather than separate territorial nationhood',
      'Because immigrants lack individual civil rights under liberal constitutions until the third generation',
      'Because national minorities have forfeited cultural autonomy by losing military conflicts centuries ago',
      'Because polyethnic immigrants possess stronger territorial secession rights than indigenous nations',
    ],
    correctIndex: 0,
    correctExplanation:
      'Kymlicka grounds cultural rights in access to an institutionally complete *societal culture*. Historically incorporated indigenous peoples and sub-state nations possessed whole institutional cultures before incorporation (justifying federal/self-government rights), whereas voluntary immigrants uprooted themselves seeking fairer inclusion inside the host societal culture (justifying anti-discrimination and holiday/dress exemptions, not state secession).',
    teachingTakeaway:
      'Kymlicka’s key split: Incorporated *National Minorities* -> Self-government rights; Voluntary *Immigrants* -> Fair integration + polyethnic accommodations.',
    distractorAnalysis: {
      1: {
        trapName: 'Xenophobic Fabrication',
        whyTempting: 'Restrictive states delay naturalization.',
        refutation: 'Kymlicka strongly champions swift naturalization and equal civil liberties for immigrants.',
      },
      2: {
        trapName: 'Conquest Erasure Error',
        whyTempting: 'Realpolitik treats old conquests as settled.',
        refutation: 'Kymlicka emphasizes involuntary conquest *strengthens* national minorities’ autonomy claims rather than erasing them.',
      },
      3: {
        trapName: 'Category Swap',
        whyTempting: 'Reverses the two group categories directly.',
        refutation: 'Territorial self-government belongs to *national minorities*, never newly arrived voluntary polyethnic clusters.',
      },
    },
  },
  {
    id: 'pol-180',
    number: 180,
    tier: 'Advanced',
    subfield: SF.DISTRIBUTIVE,
    topic: 'Rawls: Just Savings Principle Across Generations',
    sourceAnchor: 'John Rawls, A Theory of Justice (1971), §44 & Political Liberalism (1993), §7',
    stem: 'Why did John Rawls revise his Original Position motivation for the "Just Savings Principle" (duties toward future generations) between A Theory of Justice (1971) and Political Liberalism (1993)?',
    options: [
      'In 1971 he invoked paternal caring for immediate descendants ("heads of families"), which conflicted with mutual disinterest—so in 1993 he required parties behind the veil to select a savings rate they would wish *all previous generations* had followed',
      'In 1971 he demanded infinite economic growth forever; in 1993 he banned capital investment entirely',
      'In 1971 he gave unborn fetuses individual voting seats; in 1993 he dropped future humans completely',
      'In 1993 he replaced the Just Savings Principle with the Difference Principle maximizing the poorest person across infinite future millennia',
    ],
    correctIndex: 0,
    correctExplanation:
      'Because mutual disinterest in 1971 threatened zero savings for unborn generations (who couldn’t reciprocate backward!), Rawls awkwardly added "heads of families" caring about kids—risking feminist and consistency objections. In 1993, he fixed it cleanly: parties represent one contemporary generation who don’t know *which* era they occupy, asking what savings rule they’d endorse if *all* predecessors followed it!',
    teachingTakeaway:
      'Rawls’s 1993 fix for future generations: "Don’t rely on loving your kids—choose the savings rule you’d want *every earlier generation* to have obeyed!"',
    distractorAnalysis: {
      1: {
        trapName: 'Zero-Growth Myth',
        whyTempting: 'Rawls says accumulation stops once just institutions stabilize.',
        refutation: 'Both 1971 and 1993 endorse *finite* savings to sustain just constitutional institutions—never infinite growth in 1971 or banning capital in 1993.',
      },
      2: {
        trapName: 'Non-Existent Revision',
        whyTempting: 'Non-Identity poses puzzles for future individuals.',
        refutation: 'Rawls consistently restricts OP parties to *contemporaries* without seating unborn populations.',
      },
      3: {
        trapName: 'Difference-Principle Misapplication',
        whyTempting: 'Students often apply the Difference Principle intergenerationally.',
        refutation: 'Rawls explicitly denies the Difference Principle applies across generations—because earlier generations can’t benefit from later ones—using the *Just Savings Principle* instead (lexically constraining the Difference Principle!).',
      },
    },
  },
  {
    id: 'pol-181',
    number: 181,
    tier: 'Advanced',
    subfield: SF.DISTRIBUTIVE,
    topic: 'Cohen: Critique of Nozickian Self-Ownership',
    sourceAnchor: 'G.A. Cohen, Self-Ownership, Freedom, and Equality (1995), Chs. 3 & 9',
    stem: 'How does G.A. Cohen dismantle Robert Nozick’s claim that pairing full self-ownership with private appropriation of initially unowned nature preserves universal personal freedom?',
    options: [
      'By demonstrating that privatizing external land under minimal Lockean provisos leaves latecomers and propertyless workers completely unfree to sleep, walk, or breathe anywhere without owners’ permission—proving external world-ownership matters alongside self-ownership',
      'By proving that self-ownership logically entails 100% state ownership of human organs',
      'By arguing Locke himself demanded equalizing monetary incomes across all landowners yearly',
      'By denying that Nozick’s Wilt Chamberlain fans acted voluntarily',
    ],
    correctIndex: 0,
    correctExplanation:
      'Using his famous "Able and Infirm" and "Joint World-Ownership" arguments, Cohen shows full *self-ownership* is compatible with egalitarian *joint ownership of external land* (like left-libertarianism)—whereas Nozick’s loose external appropriation lets early acquirers fence off the entire planet, forcing propertyless self-owners into wage servitude just to stand somewhere lawfully!',
    teachingTakeaway:
      'Cohen’s checkmate on Nozick: Even if I fully own *myself*, if you legitimately fenced off all land, water, and roads around me, my self-ownership delivers zero real freedom!',
    distractorAnalysis: {
      1: {
        trapName: 'Organ-Lottery Caricature',
        whyTempting: 'Nozick mentions eye-transplants to scare self-ownership critics.',
        refutation: 'Cohen carefully argues Marxists/egalitarians can respect bodily integrity while rejecting capitalist monopoly over *external* resources.',
      },
      2: {
        trapName: 'Locke Distortion',
        whyTempting: 'Cohen analyzes Locke deeply.',
        refutation: 'Locke clearly defends unequal accumulation via money—Cohen critiques *Nozick’s* weak proviso, not attributing income-leveling to Locke.',
      },
      3: {
        trapName: 'Chamberlain Misread',
        whyTempting: 'Cohen also wrote a famous critique of Wilt Chamberlain.',
        refutation: 'Against Wilt Chamberlain, Cohen attacks *unrestricted wealth power consequences*, whereas his *external world-ownership* critique shows self-ownership alone can’t justify private land monopoly.',
      },
    },
  },
  {
    id: 'pol-182',
    number: 182,
    tier: 'Advanced',
    subfield: SF.CRITICAL_MARX,
    topic: 'Marx: Eighteenth Brumaire & Relative Autonomy of the State',
    sourceAnchor: 'Karl Marx, The Eighteenth Brumaire of Louis Bonaparte (1852)',
    stem: 'How does Karl Marx’s historical analysis in The Eighteenth Brumaire of Louis Bonaparte complicate the simpler Manifesto claim that the state acts purely as a committee of the bourgeoisie?',
    options: [
      'Marx reverses his class theory completely and embraces Hegelian monarchism',
      'Marx shows that when rival class fractions paralyze one another in crisis, an autonomous executive bureaucracy (Bonapartism) can seize direct political control—preserving bourgeois socioeconomic property order while stripping the bourgeoisie itself of direct parliamentary rule',
      'Marx concludes industrial workers never formed class consciousness in mid-19th-century France',
      'Marx argues Louis Bonaparte gained legitimacy purely from Habermasian public-sphere reasoning',
    ],
    correctIndex: 1,
    correctExplanation:
      'Observing Louis Bonaparte’s 1851 coup, Marx develops the theory of the state’s *relative autonomy* (later expanded by Poulantzas): when the bourgeoisie fears proletarian revolt yet splits internally, it sacrifices direct political power to a swollen authoritarian executive machine that secures capitalist property structurally while dominating parliament itself.',
    teachingTakeaway:
      'Manifesto = simple class-committee model; 18th Brumaire = Bonapartist *relative autonomy* (executive crushes bourgeois parliament *in order to* save bourgeois property!).',
    distractorAnalysis: {
      0: {
        trapName: 'Ideological Apostasy Myth',
        whyTempting: 'Sees nuance in Marx’s state theory.',
        refutation: 'Marx bitterly ridicules Louis Bonaparte ("first as tragedy, then as farce") while analyzing class structural dynamics.',
      },
      2: {
        trapName: 'Empirical Distortion',
        whyTempting: 'Bonaparte drew support from smallholding peasants ("sack of potatoes").',
        refutation: 'The *June Days* of 1848 in *The Eighteenth Brumaire* center on fierce Parisian proletarian insurrection.',
      },
      3: {
        trapName: 'Anachronistic Attribution',
        whyTempting: 'Censorship and press figure in the text.',
        refutation: 'Bonaparte’s coup relied on military force, peasant votes, and patronage—unrelated to Habermasian public discourse.',
      },
    },
  },
  {
    id: 'pol-183',
    number: 183,
    tier: 'Advanced',
    subfield: SF.CRITICAL_MARX,
    topic: 'Habermas: Colonization of the Lifeworld',
    sourceAnchor: 'Jürgen Habermas, The Theory of Communicative Action, Vol. 2 (1981/1987), Ch. VIII',
    stem: 'In Jürgen Habermas’s Theory of Communicative Action, what pathology does he diagnose as "the colonization of the lifeworld"?',
    options: [
      'Traditional tribal superstitions overwhelming modern democratic scientific universities',
      'Citizens refusing to participate in economic markets because of excessive religious meditation',
      'The administrative state (power) and capitalist market (money)—functioning as steering "systems"—invading family, schooling, culture, and civic solidarity and replacing communicative mutual understanding with commodification and bureaucratic juridification',
      'European imperial empires conquering overseas territories prior to Kant’s Perpetual Peace',
    ],
    correctIndex: 2,
    correctExplanation:
      'Habermas separates society into the *Lifeworld* (shared cultural meaning, family care, moral dialogue coordinated via *communicative action*) and steering *Systems* (economy/money and state/power coordinated functionally). "Colonization" occurs when market pricing and bureaucratic rules aggressively displace communicative consensus inside healthcare, education, and intimate civic life.',
    teachingTakeaway:
      'Habermas’s two-tier diagnosis: Markets and bureaucracies are useful functional *systems*, until money and administrative power *colonize* communicative everyday lifeworlds.',
    distractorAnalysis: {
      0: {
        trapName: 'Reverse Direction Error',
        whyTempting: 'Enlightenment critiques superstition.',
        refutation: 'Habermas actually sees modern *rationalized lifeworlds* being colonized *by* unchecked economic/bureaucratic systems—not tradition invading science.',
      },
      1: {
        trapName: 'Weberian Mysticism Trap',
        whyTempting: 'Habermas engages Max Weber heavily.',
        refutation: 'Colonization occurs through *hyper-monetization and hyper-bureaucratization*, not quietist withdrawal.',
      },
      3: {
        trapName: 'Literal Imperialism Pun',
        whyTempting: '"Colonization" normally evokes 19th-century empires.',
        refutation: 'Habermas explicitly uses "internal colonization" metaphorically for *system media* encroaching upon domestic communicative spheres.',
      },
    },
  },
  {
    id: 'pol-184',
    number: 184,
    tier: 'Advanced',
    subfield: SF.DEMOCRACY_LAW,
    topic: 'Landemore: Diversity Trumps Ability & Open Democracy',
    sourceAnchor: 'Hélène Landemore, Democratic Reason (2013) & Open Democracy (2020)',
    stem: 'How does Hélène Landemore use Lu Hong and Scott Page’s "Diversity Trumps Ability Theorem" to defend open sortition-based citizen assemblies against epistocracy?',
    options: [
      'She argues randomly selected ordinary citizens possess higher individual IQ scores than trained policy professors',
      'She shows that a cognitively diverse group of ordinary problem-solvers—bringing varied mental heuristics and perspectives—routinely outperforms a smaller homogeneous panel of top individual experts on complex political problems',
      'She proves that cognitive homogeneity speeds up unanimous agreement without needing minority dissent',
      'She demonstrates that lottery citizens assemblies violate Arrow’s Non-Dictatorship axiom cleanly',
    ],
    correctIndex: 1,
    correctExplanation:
      'In *Democratic Reason* and *Open Democracy*, Landemore adapts Hong & Page’s theorem: high-ability homogeneous experts share blindspots and local optima, whereas *cognitively diverse* ordinary citizens selected randomly ("lotted") break groupthink, enrich problem representations, and outperform narrow expert committees.',
    teachingTakeaway:
      'Landemore’s epistemic trump card: Cognitive *diversity* in an open assembly often beats individual elite *ability*—making inclusion epistemically smart, not just fair!',
    distractorAnalysis: {
      0: {
        trapName: 'Individual-Ability Misstatement',
        whyTempting: 'Misses the systemic collective effect.',
        refutation: 'Landemore grants experts score higher *individually*—her entire point is that *collective problem-solving* thrives on diverse heuristics rather than peak individual IQ.',
      },
      2: {
        trapName: 'Homogeneity Reversal',
        whyTempting: 'Homogeneity lowers friction.',
        refutation: 'Diversity *introduces* productive friction that prevents narrow expert local-optima traps.',
      },
      3: {
        trapName: 'Arrow Confusion',
        whyTempting: 'Mixes social choice axioms randomly.',
        refutation: 'Citizen assemblies deliberate and reframe solutions rather than bypassing Arrow via dictatorship.',
      },
    },
  },
  {
    id: 'pol-185',
    number: 185,
    tier: 'Advanced',
    subfield: SF.DEMOCRACY_LAW,
    topic: 'Brennan: Hobbits, Hooligans & Epistocracy',
    sourceAnchor: 'Jason Brennan, Against Democracy (2016), Chs. 1–6',
    stem: 'What empirical and normative indictment does Jason Brennan use his "Hobbits, Hooligans, and Vulcans" typology to level against universal-suffrage democracy?',
    options: [
      'That most citizens are politically apathetic ("Hobbits") or tribalistic biased zealots ("Hooligans") rather than fair truth-seekers ("Vulcans"), violating citizens’ moral right *not* to be governed incompetently and justifying limited epistocracy',
      'That every voter naturally behaves like a hyper-rational Aristotelian Vulcan once elections occur',
      'That Condorcet’s Jury Theorem proves universal suffrage achieves 99% epistemic reliability regardless of voter ignorance',
      'That citizens should replace parliamentary legislatures with Plato’s propertyless philosopher guardians',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Against Democracy*, Brennan argues political participation doesn’t ennoble citizens—empirically most voters remain ignorant (Hobbits) or aggressively partisan (Hooligans). Because incompetent laws harm unconsenting bystanders (comparable to an incompetent jury trial!), Brennan invokes a "competence principle" proposing epistocratic checks (voter exams, simulated oracle, or plural votes).',
    teachingTakeaway:
      'Brennan’s challenge: We don’t let ignorant or biased strangers drive ambulances or serve as solo surgeons—why grant incompetent majorities coercive power over neighbors?',
    distractorAnalysis: {
      1: {
        trapName: 'Idealist Reversal',
        whyTempting: 'Describes deliberative optimism.',
        refutation: 'Brennan’s *Vulcans* are a tiny empirical rarity—his book blasts deliberative optimism as empirically falsified.',
      },
      2: {
        trapName: 'Condorcet Misuse',
        whyTempting: 'Some defenders cite Condorcet against Brennan.',
        refutation: 'Brennan explicitly counters Condorcet by showing Hooligans suffer *systematic sub-0.5 bias and correlation*, making crowds systematically worse than chance!',
      },
      3: {
        trapName: 'Platonic Overreach',
        whyTempting: 'Epistocracy echoes Plato.',
        refutation: 'Brennan advocates *liberal constitutional epistocracy* (e.g., an epistocratic council with veto power or voter knowledge exams) preserving civil liberties and markets, not Platonic communism.',
      },
    },
  },
  {
    id: 'pol-186',
    number: 186,
    tier: 'Advanced',
    subfield: SF.GLOBAL_HIST,
    topic: 'Pogge: TRIPS Patents & Health Impact Fund',
    sourceAnchor: 'Thomas Pogge, World Poverty and Human Rights (2002) & "The Health Impact Fund" (2008)',
    stem: 'Why does Thomas Pogge criticize the WTO’s global TRIPS intellectual-property regime on pharmaceuticals, and how does his proposed Health Impact Fund repair it?',
    options: [
      'TRIPS blocks life-saving medicines via 20-year monopoly prices that exclude the global poor and bias research toward trivial affluent lifestyle drugs; the Health Impact Fund rewards firms directly proportional to measurable global disease burden reduced while licensing generics at marginal cost',
      'TRIPS confiscates corporate pharmaceutical factories without compensation under global socialism',
      'Pogge argues pharmaceutical research needs zero financial incentives because volunteer university labs produce all vaccines effortlessly',
      'The Health Impact Fund restricts generic medicines exclusively to wealthy OECD citizens',
    ],
    correctIndex: 0,
    correctExplanation:
      'Under TRIPS, 20-year monopolies force life-saving drugs far above marginal production cost—pricing out billions while ignoring neglected tropical diseases ("10/90 gap"). Pogge and Aidan Hollis’s optional *Health Impact Fund* pays inventors out of public funds based on *actual QALY health impact*, ensuring drugs sell globally at dirt-cheap generic cost.',
    teachingTakeaway:
      'Pogge’s institutional ingenuity: Don’t abolish profit incentives for new cures—decouple R&D *reward* (paid per health-impact unit!) from monopoly *retail price* (marginal generic cost)!',
    distractorAnalysis: {
      1: {
        trapName: 'Expropriation Fabrication',
        whyTempting: 'Critiques corporate drug pricing.',
        refutation: 'Pogge preserves voluntary patent participation and profitable R&D incentives rather than expropriating factories.',
      },
      2: {
        trapName: 'Zero-Incentive Naiveté',
        whyTempting: 'Public funding helps basic science.',
        refutation: 'Pogge explicitly designs the Health Impact Fund as an alternative *market-compatible financial reward mechanism* recognizing private R&D costs.',
      },
      3: {
        trapName: 'Geographic Reversal',
        whyTempting: 'TRIPS favors affluent consumers currently.',
        refutation: 'The Health Impact Fund precisely targets neglected diseases ravaging poor regions by paying firms per global disease-burden drop.',
      },
    },
  },
  {
    id: 'pol-187',
    number: 187,
    tier: 'Advanced',
    subfield: SF.GLOBAL_HIST,
    topic: 'Ypi: What Is Distinctively Wrong With Colonialism?',
    sourceAnchor: 'Lea Ypi, "What’s Wrong with Colonialism" (Philosophy & Public Affairs, 2013)',
    stem: 'According to Lea Ypi, why does condemning colonialism merely as territorial conquest or economic theft miss its distinctive structural political wrong?',
    options: [
      'Because colonialism actually raised GDP everywhere without violating territorial sovereignty',
      'Because even hypothetical "benign" colonialism free of genocide or plunder remains inherently wrong by establishing a non-reciprocal, paternalistic political association denying colonized peoples equal collective political agency',
      'Because colonialism failed exclusively due to violating Locke’s non-spoilage proviso on tropical agriculture',
      'Because Kant’s Perpetual Peace explicitly permitted civilized European powers to tutor non-European colonies temporarily',
    ],
    correctIndex: 1,
    correctExplanation:
      'Adapting Kantian associative justice, Ypi isolates colonialism’s core moral wrong: unlike ordinary property theft or war crimes, colonialism creates a persistent *political association* between metropole and colony whose terms deny colonized subjects equal reciprocal participation and self-determination ("alien rule without equal membership").',
    teachingTakeaway:
      'Ypi’s thought experiment: Even an imaginary "humane, efficient, zero-plunder" colony would *still* be unjust—because paternalistic unilateral political rule denies equal reciprocal agency!',
    distractorAnalysis: {
      0: {
        trapName: 'Imperial Apologetics Error',
        whyTempting: 'Pro-empire historians cite infrastructure.',
        refutation: 'Ypi decisively condemns colonial exploitation *and* argues structural political domination makes even idealized benevolent tutelage wrong.',
      },
      2: {
        trapName: 'Lockean Narrowing',
        whyTempting: 'Settlers cited Lockean cultivation ("terra nullius") to steal indigenous land.',
        refutation: 'Ypi explicitly rejects reducing colonialism solely to land-property claims, grounding its distinctive wrong in *political association without equality*.',
      },
      3: {
        trapName: 'Kantian Misattribution',
        whyTempting: 'John Stuart Mill famously defended benign colonial tutelage for "backward" societies.',
        refutation: 'That was *J.S. Mill* (On Liberty Ch. I)—whereas *Kant* in Perpetual Peace and Metaphysics of Morals fiercely condemned colonial tutelage and conquest!',
      },
    },
  },

  // --- Expert (Q188-Q200) ---
  {
    id: 'pol-188',
    number: 188,
    tier: 'Expert',
    subfield: SF.CLASSICAL_REP,
    topic: 'Carter & Kramer vs. Pettit: Pure Negative Liberty',
    sourceAnchor: 'Ian Carter, A Measure of Freedom (1999); Matthew Kramer (2003); Philip Pettit (2012)',
    stem: 'What sharp analytical objection do pure negative-liberty theorists Ian Carter and Matthew Kramer raise against Philip Pettit’s republican concept of "freedom as non-domination"?',
    options: [
      'They argue Pettit fails to recognize that living under an absolute slave-master lowers actual liberty',
      'They contend that every law enacted by a democratic parliament automatically counts as dominating slavery',
      'They argue freedom can be measured purely empirically by counting non-interference probabilities across options—so an indulgent master lowers freedom *if and only if* probable interference rises, while introducing "arbitrariness" wrongly moralizes a descriptive concept',
      'They endorse Isaiah Berlin’s positive liberty of rational self-mastery over non-interference completely',
    ],
    correctIndex: 2,
    correctExplanation:
      'In the Carter-Kramer-Pettit debate, pure negative-liberty theorists try capturing republican intuitions *without* "non-arbitrariness": for Kramer/Carter, checking whether an indulgent master leaves you unfree depends purely on the empirical probability that they might interfere—and calling fair traffic laws "non-interference" moralizes freedom instead of admitting just laws genuinely restrict liberty.',
    teachingTakeaway:
      'Kramer/Carter vs. Pettit: Pure negative theorists refuse moralizing "arbitrary vs. non-arbitrary"—just say fair laws *reduce* liberty justifiably rather than pretending checked laws aren’t interference!',
    distractorAnalysis: {
      0: {
        trapName: 'Strawman Simplification',
        whyTempting: 'Sounds like they ignore the gentle-master counterexample.',
        refutation: 'Kramer explicitly analyzes the gentle giant / indulgent master and argues *probabilistic* likelihood of interference explains much of the intuition without republican "arbitrariness."',
      },
      1: {
        trapName: 'Anarchist Extremism',
        whyTempting: 'Bentham and Berlin say every law restricts liberty.',
        refutation: 'Saying every coercive law *restricts negative liberty* doesn’t mean every law is *slavery* or unjustified—it simply keeps the cost of law transparent.',
      },
      3: {
        trapName: 'Concept Reversal',
        whyTempting: 'Both oppose Pettit’s third concept.',
        refutation: 'Carter and Kramer are uncompromising champions of *pure non-moralized negative liberty*, rejecting positive self-mastery.',
      },
    },
  },
  {
    id: 'pol-189',
    number: 189,
    tier: 'Expert',
    subfield: SF.CLASSICAL_REP,
    topic: 'Pettit: Modal Resilience & Alien Control Reply',
    sourceAnchor: 'Philip Pettit, "Freedom in the Spirit of Sen" (2010) & On the People’s Terms (2012)',
    stem: 'How does Philip Pettit reply to Matthew Kramer’s probabilistic critique—using his famous "improbable-interference gentle giant" counterexample?',
    options: [
      'Pettit insists a tiny 0.0001% probability of master interference still makes a slave dominated even if probable interference is near zero—because freedom requires *modal resilience* across shifts in the master’s goodwill rather than relying on lucky actual-world probabilities',
      'Pettit concedes that freedom reduces completely to statistical probability of non-obstruction',
      'Pettit adopts Kramer’s non-moralized definition of freedom while dropping republican contestation',
      'Pettit argues only divine natural law protects citizens from arbitrary control',
    ],
    correctIndex: 0,
    correctExplanation:
      'Pettit sharpens his 2012 defense around *modal robustness* and *alien control*: suppose a kindly, rock-solidly benevolent master makes actual probability of whipping virtually zero (say 0.001%—far lower than street crime!). Yet the subject’s liberty hinges on *ingratiating oneself with the master’s contingent favor* ("walking on eggshells"), failing robust independence across nearby preference-shift worlds.',
    teachingTakeaway:
      'Pettit’s modal knockout: Even if an indulgent master has a 99.999% chance of staying nice, your safety still depends *on their arbitrary will*—failing counterfactual resilience!',
    distractorAnalysis: {
      1: {
        trapName: 'Surrender Error',
        whyTempting: 'Probabilistic resilience sounds similar.',
        refutation: 'Pettit sharply distinguishes *statistical probability* (Kramer) from *content-independent modal security* across agent-preference shifts.',
      },
      2: {
        trapName: 'Revisionist Fabrication',
        whyTempting: 'Pettit did revise "arbitrary" slightly toward "uncontrolled interference" in 2012.',
        refutation: 'Notice Pettit shifted "arbitrary" to "uncontrolled by the victim" *precisely* to silence the charge of moralizing freedom—while maintaining modal non-domination!',
      },
      3: {
        trapName: 'Scholastic Transplant',
        whyTempting: 'Natural law resists tyrants.',
        refutation: 'Pettit’s theory is thoroughly secular and institutional, rooted in contestatory civic checks.',
      },
    },
  },
  {
    id: 'pol-190',
    number: 190,
    tier: 'Expert',
    subfield: SF.CONTRACT_OBLIG,
    topic: 'Hobbes: Inalienable Self-Defense vs. Sovereign Right to Punish',
    sourceAnchor: 'Thomas Hobbes, Leviathan (1651), Chs. XIV, XXI & XXVIII',
    stem: 'What striking structural paradox emerges inside Leviathan Chapters XXI and XXVIII between a condemned criminal’s natural right of resistance and the sovereign’s right to punish?',
    options: [
      'Both remain simultaneously blameless: the condemned criminal retains the inalienable natural liberty to resist execution or imprisonment, while the sovereign acts lawfully using his un-renounced natural sword-right to execute—yielding a localized return to the state of war',
      'Once convicted fairly by jury, the condemned prisoner holds a strict moral obligation to march peacefully to the gallows without resistance',
      'The sovereign loses all legal right to punish violent murderers because subjects never transferred the right to kill',
      'Hobbes resolves the paradox by granting criminals an appeal to international human-rights tribunals',
    ],
    correctIndex: 0,
    correctExplanation:
      'Because Hobbes derives the covenant strictly from *self-preservation*, no covenant can bind anyone *not* to resist death, wounds, or chains ("true liberties of subjects," Ch. XXI). Meanwhile, the sovereign *never transferred* his own original natural right to all things—he simply retains unchecked sword-power to punish rebels as public enemies (Ch. XXVIII). Neither commits injustice against the other!',
    teachingTakeaway:
      'Hobbes’s jaw-dropping symmetry: The sovereign may *justly hang* the rebel, and the rebel may *blamelessly fight the hangman*—because self-preservation can never be covenanted away!',
    distractorAnalysis: {
      1: {
        trapName: 'Socratic Crito Transplant',
        whyTempting: 'Socrates famously obeys Athens’s death sentence in Plato’s Crito.',
        refutation: 'Hobbes explicitly contradicts Socrates in Ch. XXI: even justly condemned convicts act without injustice in fighting for their lives or fleeing.',
      },
      2: {
        trapName: 'Punishment-Impossibility Trap',
        whyTempting: 'If nobody gave away the right to kill themselves, how can the state punish?',
        refutation: 'Hobbes solves this in Ch. XXVIII: subjects didn’t *give* the sovereign a new right to punish—the sovereign *already had* natural universal sword-right and subjects agreed not to assist *others* resisting him!',
      },
      3: {
        trapName: 'Modern Tribunal Anachronism',
        whyTempting: 'International courts review capital punishment today.',
        refutation: 'Hobbes treats international politics as a pure state of war devoid of superior tribunals.',
      },
    },
  },
  {
    id: 'pol-191',
    number: 191,
    tier: 'Expert',
    subfield: SF.LIBERTY_LIB,
    topic: 'Nussbaum: Three Unsolved Frontiers of Rawlsian Contractarianism',
    sourceAnchor: 'Martha C. Nussbaum, Frontiers of Justice (2006), Chs. 1–6',
    stem: 'In Frontiers of Justice (2006), which three real-world "frontiers" does Martha Nussbaum argue expose structural defects inside Rawls’s mutual-advantage social contract framework?',
    options: [
      'Tax evasion, patent monopolies, and monetary inflation',
      'Persons with severe physical/mental disabilities, global justice across unequal nation-states, and non-human animals',
      'Intellectual property, digital privacy, and term limits',
      'Campaign finance, gerrymandering, and judicial review',
    ],
    correctIndex: 1,
    correctExplanation:
      'Nussbaum diagnoses an underlying flaw inherited from Humean/Grotian "mutual advantage among rough equals" inside Rawls’s Original Position: those excluded from "fully cooperating productive citizens over a complete life"—namely severely disabled humans, impoverished foreigners, and non-human animals—get pushed to the margins ("afterthoughts"), motivating her dignity-first Capabilities Approach.',
    teachingTakeaway:
      'Nussbaum’s 3 Frontiers breaking mutual-advantage contracts: Disability (unequal productivity), Global Borders (unequal nations), and Animals (non-reciprocity).',
    distractorAnalysis: {
      0: {
        trapName: 'Macroeconomic Fabrication',
        whyTempting: 'Standard policy topics.',
        refutation: 'Nussbaum’s 2006 book explicitly identifies disability, nationality/global justice, and species membership as its three structural chapters.',
      },
      2: {
        trapName: 'Emerging-Tech Substitution',
        whyTempting: 'Important contemporary topics in applied philosophy.',
        refutation: 'Nussbaum focuses on embodied dependency, global poverty, and animal capabilities.',
      },
      3: {
        trapName: 'Electoral-Procedure Swap',
        whyTempting: 'Focuses on democratic design.',
        refutation: 'Nussbaum attacks *social-contract boundary exclusions* of vulnerable beings unable to bargain as rough equals.',
      },
    },
  },
  {
    id: 'pol-192',
    number: 192,
    tier: 'Expert',
    subfield: SF.LIBERTY_LIB,
    topic: 'Rainer Forst: Right to Justification',
    sourceAnchor: 'Rainer Forst, The Right to Justification (2007/2012) & Justification and Critique (2014)',
    stem: 'How does fourth-generation Frankfurt School philosopher Rainer Forst synthesize Rawlsian constructivism and Habermasian discourse ethics around a single foundational moral right?',
    options: [
      'Through the "Right to Justification"—grounding justice on citizens’ reciprocal and general standing to demand non-arbitrary, mutually shareable reasons for any political norm or structure subjecting them',
      'Through the "Right to Property Appropriation"—merging Nozick with Habermas’s lifeworld',
      'Through the "Right to Unchecked Agonism"—eliminating reciprocal reason-giving altogether',
      'Through a return to Hegelian absolute monarchy balanced by corporate guilds',
    ],
    correctIndex: 0,
    correctExplanation:
      'Forst identifies the core moral demand against arbitrary domination ("noumenal power") as each person’s fundamental *right to justification*: every coercive rule or distribution must pass two criteria—*reciprocity* (no one claims privileges they deny others or forces sectarian views) and *generality* (no potentially affected person’s objection is excluded).',
    teachingTakeaway:
      'Forst’s master bridge: Injustice isn’t first missing goods—it’s being subjected to power lacking *reciprocal and general justification*!',
    distractorAnalysis: {
      1: {
        trapName: 'Libertarian Mashup',
        whyTempting: 'Nozick prioritizes property rights.',
        refutation: 'Forst strongly critiques market domination via critical theory rather than embracing Nozickian appropriation.',
      },
      2: {
        trapName: 'Mouffe Inversion',
        whyTempting: 'Critical theorists vary on consensus.',
        refutation: 'Forst *defends* universalist reciprocal reason-giving directly against anti-rationalist agonism.',
      },
      3: {
        trapName: 'Hegelian Regression',
        whyTempting: 'Frankfurt School inherits Hegel.',
        refutation: 'Forst moves strongly toward *Kantian democratic constructivism* ("Kantian republicanism"), away from Hegelian monarchy.',
      },
    },
  },
  {
    id: 'pol-193',
    number: 193,
    tier: 'Expert',
    subfield: SF.DISTRIBUTIVE,
    topic: 'Okin: Family Inside Rawls’s Basic Structure',
    sourceAnchor: 'Susan Moller Okin, Justice, Gender, and the Family (1989), Ch. 5',
    stem: 'Which internal contradiction did Susan Moller Okin uncover inside John Rawls’s A Theory of Justice regarding gender and the family?',
    options: [
      'Rawls rightly included the family inside the basic structure as the primary school of moral sense, yet inconsistently treated Original Position parties as "heads of families" and neglected applying his two principles to gendered domestic labor inside households',
      'Rawls prohibited women from serving as public school teachers in A Theory of Justice',
      'Okin argued Rawls’s Difference Principle works perfectly only if women never enter paid labor markets',
      'Okin urged abolishing parental care in favor of Plato’s Book V communal nurseries',
    ],
    correctIndex: 0,
    correctExplanation:
      'Okin performs an extraordinary internal feminist rescue of Rawls: in Part III, Rawls relies heavily on just families to nurture citizens’ *sense of justice*, yet in Part I he silently inserts "heads of families" in the OP and skips testing whether traditional gendered labor inside marriage violates Equal Liberties, Fair Opportunity, and the Difference Principle!',
    teachingTakeaway:
      'Okin’s Rawlsian wedge: If unjust families corrupt children’s *sense of justice* (which Rawls’s stability relies on!), then justice MUST apply inside the family!',
    distractorAnalysis: {
      1: {
        trapName: 'Crude Fabrication',
        whyTempting: 'Assumes Rawls discriminated explicitly.',
        refutation: 'Rawls formally affirms equal gender citizenship; Okin exposes *implicit* omission via "heads of families" and private-sphere silence.',
      },
      2: {
        trapName: 'Conservative Inversion',
        whyTempting: 'Reverses Okin’s thesis completely.',
        refutation: 'Okin fiercely champions equal paid work and equally shared unpaid care labor so women aren’t rendered vulnerable by marriage.',
      },
      3: {
        trapName: 'Platonic Leap',
        whyTempting: 'Both question traditional family injustice.',
        refutation: 'Okin reforms households toward gender-free shared parenting rather than abolishing parental care.',
      },
    },
  },
  {
    id: 'pol-194',
    number: 194,
    tier: 'Expert',
    subfield: SF.DISTRIBUTIVE,
    topic: 'Roemer: Effort vs. Circumstance Types',
    sourceAnchor: 'John Roemer, Equality of Opportunity (1998)',
    stem: 'How does economist-philosopher John Roemer operationalize luck-egalitarian equality of opportunity cleanly against the objection that even an individual’s "effort" is partly shaped by family background?',
    options: [
      'By holding individuals responsible only for their *percentile rank of effort* within their own sociological circumstance "type" (those sharing identical parental class/genetics/neighborhoods), rather than raw unadjusted effort hours',
      'By dropping personal responsibility altogether and equalizing outcomes strictly by lottery',
      'By rewarding only innate genetic IQ scores while ignoring socioeconomic poverty',
      'By measuring effort exclusively through self-reported moral sincerity questionnaires',
    ],
    correctIndex: 0,
    correctExplanation:
      'Recognizing that kids from affluent homes find high study effort easier (so raw effort tracks unfair *circumstance* too!), Roemer groups individuals into circumstance "types" (e.g., identical parental education and social start) and compares effort *within* each type: someone at the 80th effort percentile of an impoverished type deserves the same reward as someone at the 80th percentile of a privileged type.',
    teachingTakeaway:
      'Roemer’s statistical elegance: Measure effort *relative to your starting circumstance type*—scrubbing inherited privilege out of "hard work" itself!',
    distractorAnalysis: {
      1: {
        trapName: 'Outcome-Equality Collapse',
        whyTempting: 'Skeptics of free will ditch responsibility.',
        refutation: 'Roemer builds an explicitly responsibility-sensitive metric preserving differential rewards for higher within-type effort.',
      },
      2: {
        trapName: 'Meritocratic Inversion',
        whyTempting: 'Mentions genetics.',
        refutation: 'Roemer places genetics strictly inside unchosen *circumstance* to be compensated, never rewarded.',
      },
      3: {
        trapName: 'Subjective-Survey Trap',
        whyTempting: 'Cohen’s ethos faces internal-motive audits.',
        refutation: 'Roemer avoids subjective introspection by defining within-type effort distribution objectively via empirical percentiles.',
      },
    },
  },
  {
    id: 'pol-195',
    number: 195,
    tier: 'Expert',
    subfield: SF.CRITICAL_MARX,
    topic: 'Schmitt: Critique of Depoliticized "Humanity" Wars',
    sourceAnchor: 'Carl Schmitt, The Concept of the Political (1932), §6',
    stem: 'Why does Carl Schmitt write darkly in The Concept of the Political that "whoever invokes humanity wants to cheat"?',
    options: [
      'Because Schmitt believes international charity treaties cost European taxpayers excessive money',
      'Because claiming to wage war in the name of universal "humanity" rather than concrete state interest implicitly strips opposing adversaries of equal political legitimacy—reducing defeated enemies into subhuman "outlaws" and monsters subject to total annihilation',
      'Because Kant proved cosmopolitan hospitality leads directly to colonial genocide unless world states form',
      'Because Schmitt insists humanitarian non-governmental organizations possess greater sovereignty than states',
    ],
    correctIndex: 1,
    correctExplanation:
      'Adapting Proudhon’s maxim, Schmitt warns that "humanity" isn’t a concrete political concept because humanity has no non-human enemy: when a belligerent state claims to fight *as Humanity*, its political rival gets cast *outside* humanity altogether as a criminal pirate or monster—replacing limited honorable warfare among equal states with limitless total ideological extermination.',
    teachingTakeaway:
      'Schmitt’s chilling insight: Fighting "for national interest" leaves room for limited peace with an equal foe; fighting "for Humanity itself" turns your enemy into an inhuman monster!',
    distractorAnalysis: {
      0: {
        trapName: 'Fiscal Reduction',
        whyTempting: 'Sounds vaguely anti-aid.',
        refutation: 'Schmitt’s critique is existential and legal-polemical (*ius publicum Europaeum* limited war vs. moralized total war), not budget cost.',
      },
      2: {
        trapName: 'Kantian Attribution Error',
        whyTempting: 'Kant *does* warn against colonial conquest.',
        refutation: 'Schmitt mocks Kantian universalism directly, arguing universal moral concepts merely weaponize hegemony.',
      },
      3: {
        trapName: 'Pluralist Reversal',
        whyTempting: 'NGOs wield influence.',
        refutation: 'Schmitt fiercely denies NGOs or humanity hold sovereign status—exposing how *particular states* hijack "humanity" as an ideological weapon.',
      },
    },
  },
  {
    id: 'pol-196',
    number: 196,
    tier: 'Expert',
    subfield: SF.CRITICAL_MARX,
    topic: 'Fraser: Three-Dimensional Justice & Misframing',
    sourceAnchor: 'Nancy Fraser, Scales of Justice (2008), Chs. 1–2',
    stem: 'Beyond economic "maldistribution" and cultural "misrecognition," what third political dimension of injustice does Nancy Fraser add in Scales of Justice—especially under globalization?',
    options: [
      'Political "misrepresentation"—specifically "misframing," where the Westphalian territorial nation-state frame wrongly excludes non-citizens harmed by transnational powers from any democratic voice at all',
      'Psychological "alienation"—reviving young Marx’s 1844 species-being against critical theory',
      'Ecological "deep self-realization"—replacing distribution with Naess’s biospheric egalitarianism',
      'Technological "enframing"—adopting Heideggerian rejection of industrial production',
    ],
    correctIndex: 0,
    correctExplanation:
      'Expanding her classic 2D framework (redistribution + recognition) into 3D justice ("parity of participation" across economic, cultural, and political realms), Fraser identifies *misrepresentation*—at the ordinary ballot level and, deeper still, *misframing* (drawing the boundary of who counts as a political subject exclusively at state borders when global finance and climate affect outsiders).',
    teachingTakeaway:
      'Fraser’s 3 Rs of Justice: Redistribution (economic) + Recognition (cultural) + Representation (political)—and *misframing* asks *who gets inside the "who" of justice*!',
    distractorAnalysis: {
      1: {
        trapName: 'Early-Marx Substitution',
        whyTempting: 'Alienation fits Marxist traditions.',
        refutation: 'Fraser’s explicit triad in *Scales of Justice* is Economic Redistribution, Cultural Recognition, and Political *Representation*.',
      },
      2: {
        trapName: 'Deep-Ecology Intrusion',
        whyTempting: 'Fraser later wrote on eco-socialism in *Cannibal Capitalism*.',
        refutation: 'Naess’s biospheric self-realization is not Fraser’s third dimension in *Scales of Justice*.',
      },
      3: {
        trapName: 'Heideggerian Mashup',
        whyTempting: '"Enframing" echoes "misframing" phonetically!',
        refutation: '*Gestell* (enframing) belongs to Martin Heidegger’s philosophy of technology—completely distinct from Fraser’s political *misframing* of global borders.',
      },
    },
  },
  {
    id: 'pol-197',
    number: 197,
    tier: 'Expert',
    subfield: SF.DEMOCRACY_LAW,
    topic: 'List & Pettit: Discursive Dilemma (Doctrinal Paradox)',
    sourceAnchor: 'Christian List & Philip Pettit, Group Agency (2011), Ch. 2',
    stem: 'What formal social-choice problem does Christian List and Philip Pettit’s "Discursive Dilemma" (generalizing the doctrinal paradox in multi-member courts) expose for democratic collective judgment?',
    options: [
      'That a group voting issue-by-issue on logically connected premises can reach the *exact opposite* collective conclusion from voting directly on the final conclusion—forcing groups either to tolerate logical inconsistency or adopt collective "rationality" via premise-driven unity',
      'That voters never possess logically consistent individual beliefs on any moral issue',
      'That judicial panels always vote identically whenever constitutional texts use clear prose',
      'That adding a third political party resolves every Condorcet preference cycle automatically',
    ],
    correctIndex: 0,
    correctExplanation:
      'Suppose a three-judge panel grants tenure iff Research AND Teaching are met: Judge 1 says (T, F -> Deny); Judge 2 says (F, T -> Deny); Judge 3 says (T, T -> Grant). Premise-by-premise majority says Research=T (2–1) and Teaching=T (2–1) -> Grant! Conclusion majority says Deny (2–1)! List & Pettit prove no non-dictatorial, universal-domain aggregation preserves premise-conclusion consistency without choosing premise-driven or conclusion-driven procedures.',
    teachingTakeaway:
      'Discursive Dilemma: Three completely logical individuals -> majority vote on *premises* says YES, majority vote on *conclusion* says NO!',
    distractorAnalysis: {
      1: {
        trapName: 'Individual Irrationality Error',
        whyTempting: 'Collective inconsistency looks like individual foolishness.',
        refutation: 'Just like Arrow’s theorem, the dilemma’s horror is that *every single member* is 100% logically consistent—only the *majority aggregation* breaks logic!',
      },
      2: {
        trapName: 'Textualist Illusion',
        whyTempting: 'Clear criteria sound decisive.',
        refutation: 'Even on clear conjunctive tests (P ∧ Q ↔ R), three consistent judges split cleanly into opposite collective outcomes.',
      },
      3: {
        trapName: 'Reverse Effect Fabrication',
        whyTempting: 'More options complicate Arrow.',
        refutation: 'Adding options creates *more* cycling problems rather than dissolving logical paradoxes.',
      },
    },
  },
  {
    id: 'pol-198',
    number: 198,
    tier: 'Expert',
    subfield: SF.DEMOCRACY_LAW,
    topic: 'Riker vs. Mackie: Cycles in Real Democratic Politics',
    sourceAnchor: 'William H. Riker, Liberalism Against Populism (1982); Gerry Mackie, Democracy Defended (2003)',
    stem: 'How does Gerry Mackie empirically and theoretically rebut William Riker’s Arrow-based thesis that democratic majorities are arbitrarily cycle-ridden and meaningless?',
    options: [
      'Mackie proves Arrow’s theorem contains an algebraic error regarding three-candidate profiles',
      'Mackie shows Riker’s supposed real-world examples of chaotic legislative voting cycles were historically distorted or fabricated, and that structured public debate reduces ideological conflict to shared dimensions yielding stable Condorcet winners',
      'Mackie concedes populism is mathematically incoherent and urges replacing voting with monarchies',
      'Mackie argues plurality voting actually satisfies Arrow’s IIA axiom in European parliaments',
    ],
    correctIndex: 1,
    correctExplanation:
      'William Riker claimed Arrow’s theorem makes "the popular will" mathematically incoherent and cited historic US congressional votes (e.g., the 1860 election or Wilmot Proviso) as real cycles. In *Democracy Defended* (2003), Gerry Mackie re-checked every single one of Riker’s empirical examples—finding virtually zero true cycles in real mass/legislative politics because structured dimensions (single-peakedness) prevent chaotic cycling.',
    teachingTakeaway:
      'Riker used Arrow to kill populist democracy; Mackie audited Riker’s actual historic case studies and showed real-world structured politics rarely cycles!',
    distractorAnalysis: {
      0: {
        trapName: 'Mathematical Denial Fabrication',
        whyTempting: 'Refuting Riker might look like refuting Arrow.',
        refutation: 'Arrow’s theorem is mathematically airtight; Mackie attacks Riker’s *empirical relevance claim* about Unrestricted Domain in real politics.',
      },
      2: {
        trapName: 'Position Reversal',
        whyTempting: 'Riker leaned toward minimal liberal checks against populism.',
        refutation: 'Mackie vigorously *defends* substantive democratic legitimacy against Riker’s cynicism.',
      },
      3: {
        trapName: 'Axiom Error',
        whyTempting: 'Multi-party parliaments look sophisticated.',
        refutation: 'No ordinal system satisfies all Arrow axioms unconditionally—structured *domain restriction* (single-peaked dimensions) avoids cycles in practice, not magic IIA compliance.',
      },
    },
  },
  {
    id: 'pol-199',
    number: 199,
    tier: 'Expert',
    subfield: SF.GLOBAL_HIST,
    topic: 'Waldron: Supersession Thesis on Historic Injustice',
    sourceAnchor: 'Jeremy Waldron, "Superseding Historic Injustice" (Ethics, 1992)',
    stem: 'What provocative argument does Jeremy Waldron advance under the "Supersession Thesis" regarding ancient historical land confiscations (e.g., colonial dispossession centuries ago)?',
    options: [
      'That historical injustice never imposed moral duties of restitution even on the immediate perpetrators',
      'That descendants of victims possess an absolute Lockean natural title overruling all current inhabitants’ basic survival needs regardless of changed scarcity',
      'That dramatic changes in population and resource scarcity over generations can transform what would once have been unjust possession into morally legitimate entitlement today—making exact historical land restitution morally impermissible when it starves innocent current populations',
      'That symbolic public apologies automatically restore full economic equality without material redistribution',
    ],
    correctIndex: 2,
    correctExplanation:
      'Using an oasis-water thought experiment under Lockean sufficiency, Waldron shows an exclusive property entitlement valid when waterholes were abundant becomes unjust once drought forces dying outsiders to share the sole remaining oasis. Analogously, centuries of demographic change can *supersede* certain exclusive historic land claims—requiring forward-looking fair redistribution and cultural recognition rather than literally expelling innocent generations.',
    teachingTakeaway:
      'Waldron’s Supersession Thesis: Changing scarcity alters Lockean entitlements over time—requiring present equitable sharing and symbolic remembrance rather than treating 17th-century property maps as eternal.',
    distractorAnalysis: {
      0: {
        trapName: 'Amnesty Caricature',
        whyTempting: 'Supersession sounds like "let bygones be bygones."',
        refutation: 'Waldron explicitly affirms initial confiscation was gravely unjust, *and* strongly favors cultural recognition, apology, and fair contemporary distribution.',
      },
      1: {
        trapName: 'Nozickian Absolutism Swap',
        whyTempting: 'Nozick’s rectification principle seeks counterfactual restoration.',
        refutation: 'Waldron *attacks* rigid Nozickian historical counterfactualism via Lockean changing-circumstances sensitivity.',
      },
      3: {
        trapName: 'Cheap-Apology Distortion',
        whyTempting: 'Waldron values symbolic acknowledgement.',
        refutation: 'Waldron explicitly rejects cheap symbolism without addressing present socioeconomic disadvantage.',
      },
    },
  },
  {
    id: 'pol-200',
    number: 200,
    tier: 'Expert',
    subfield: SF.GLOBAL_HIST,
    topic: 'Valentini: Three Meanings of Ideal vs. Non-Ideal Theory',
    sourceAnchor: 'Laura Valentini, "Ideal vs. Non-ideal Theory: A Conceptual Map" (Philosophy Compass, 2012)',
    stem: 'Which three distinct methodological debates does Laura Valentini demonstrate are routinely conflated under the single umbrella phrase "ideal vs. non-ideal theory"?',
    options: [
      '1) Full vs. partial compliance; 2) Utopian vs. realistic feasibility; 3) End-state perfection vs. transitional step-by-step improvement',
      '1) Ancient vs. modern liberty; 2) Utilitarianism vs. deontology; 3) Monarchy vs. federalism',
      '1) Epistocracy vs. sortition; 2) Natural law vs. positivism; 3) Free markets vs. central planning',
      '1) Brute vs. option luck; 2) Internal vs. external group rights; 3) Positive vs. negative duty',
    ],
    correctIndex: 0,
    correctExplanation:
      'Clarifying decades of methodological cross-talk (between Rawls, Cohen, Sen, Mills, and political realists), Valentini maps three *independent* axes: (1) Full vs. Partial Compliance (how should we act when others cheat?), (2) Utopian vs. Realistic (should justice bend to fixed human selfishness?), and (3) End-State vs. Transitional (do we need an ultimate blueprint before diagnosing comparative reforms—Sen vs. Rawls?).',
    teachingTakeaway:
      'Valentini’s three-axis map stops scholars from talking past one another: Compliance (Rawls), Feasibility (Cohen/Realists), and Transitional vs. End-State (Sen).',
    distractorAnalysis: {
      1: {
        trapName: 'General Taxonomy Mashup',
        whyTempting: 'Mixes broad political concepts.',
        refutation: 'Those are substantive normative positions, not Valentini’s three methodological senses of ideal vs. non-ideal theory.',
      },
      2: {
        trapName: 'Institutional Substantive Swap',
        whyTempting: 'All appear in political theory broadly.',
        refutation: 'Valentini’s 2012 taxonomy explicitly classifies Compliance, Feasibility/Utopianism, and End-State/Transitional methodology.',
      },
      3: {
        trapName: 'Intra-Debate List Error',
        whyTempting: 'Each belongs inside distributive/multicultural debates.',
        refutation: 'None of those three axes captures the ideal vs. non-ideal methodological debate.',
      },
    },
  },

  // ==================== SET V: Q201-Q250 ====================
  // --- Basic (Q201-Q209) ---
  {
    id: 'pol-201',
    number: 201,
    tier: 'Basic',
    subfield: SF.CLASSICAL_REP,
    topic: 'Plato: Guardian Abolition of Private Property',
    sourceAnchor: 'Plato, Republic (c. 375 BCE), Book III (416d–417b) & Book V',
    stem: 'Why does Plato abolish private houses, gold, and nuclear family ties exclusively for the guardian and auxiliary classes in Kallipolis?',
    options: [
      'To maximize private agricultural competition across producer households',
      'To prevent rulers from putting private family wealth or personal enrichment ahead of the common good of the whole city',
      'Because producer artisans refused to sell metal goods to military soldiers',
      'Because Spartan law prohibited written marriage vows for all classes',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Republic III & V, Socrates argues private property and private families divide loyalty ("mine vs. not-mine"), turning guardians from watchdogs into savage wolves devouring citizens. Stripping rulers of private wealth forces their interests to align wholly with civic unity.',
    teachingTakeaway:
      'Notice Plato’s *two-tier* economy: Producers keep private property and families; *only* rulers and soldiers live in propertyless austerity so power can’t buy wealth!',
    distractorAnalysis: {
      0: {
        trapName: 'Market-Stimulus Anachronism',
        whyTempting: 'Producers *do* work inside modest private markets.',
        refutation: 'Guardian communism aims strictly at civic incorruptibility, not boosting agricultural market competition.',
      },
      2: {
        trapName: 'Producer-Boycott Fabrication',
        whyTempting: 'Mentions producers and metals.',
        refutation: 'Guardians rely entirely on modest rations provided smoothly by producers as agreed civic wages.',
      },
      3: {
        trapName: 'Historical Sparta Conflation',
        whyTempting: 'Plato borrows Spartan communal messes (*syssitia*) in design.',
        refutation: 'Plato derives guardian communism philosophically from psychological anti-faction theory, far beyond actual Spartan rules.',
      },
    },
  },
  {
    id: 'pol-202',
    number: 202,
    tier: 'Basic',
    subfield: SF.CLASSICAL_REP,
    topic: 'Machiavelli: Multitude vs. Princes on Reliability',
    sourceAnchor: 'Niccolò Machiavelli, Discourses on Livy (1531), Book I, Ch. 58',
    stem: 'In Discourses Book I, Chapter 58 ("The Multitude Is Wiser and More Constant Than a Prince"), why does Machiavelli defend ordinary citizens against classical anti-populist prejudice?',
    options: [
      'Because popular assemblies never make tactical errors during emergency wars',
      'Because individual kings possess zero legal power under medieval constitutional law',
      'Because an unchecked monarch obeys only capricious private whim, whereas a people bound by laws exhibits more steady judgment, gratitude, and loyalty to the common good',
      'Because ordinary citizens read Plato’s Republic before voting in Roman assemblies',
    ],
    correctIndex: 2,
    correctExplanation:
      'Directly challenging Livy and aristocratic historians who dismissed the crowd as fickle, Machiavelli distinguishes *lawless* crowds from *law-governed* citizenries: compared side-by-side when unrestrained vs. law-bound, a constitutional people errs far less often and promotes worthier leaders than an unchecked prince.',
    teachingTakeaway:
      'Machiavelli I.58 shatters the "cynical elitist" stereotype: law-bound citizen republics are *wiser and steadier* than unaccountable princes!',
    distractorAnalysis: {
      0: {
        trapName: 'Infallibility Overclaim',
        whyTempting: 'Praises popular wisdom strongly.',
        refutation: 'Machiavelli stresses *comparative* superiority ("more wise and constant than a prince"), acknowledging republics still make mistakes requiring repair.',
      },
      1: {
        trapName: 'Constitutional Anachronism',
        whyTempting: 'Medieval limits constrained kings.',
        refutation: 'Machiavelli specifically contrasts *unrestrained princes* with law-bound peoples—noting an unrestrained mob is bad too, though less cruel than an unrestrained tyrant.',
      },
      3: {
        trapName: 'Academic Fabrication',
        whyTempting: 'Plato discusses civic education.',
        refutation: 'Machiavelli grounds popular reliability in lived civic experience and common-good accountability, not Platonic philosophy.',
      },
    },
  },
  {
    id: 'pol-203',
    number: 203,
    tier: 'Basic',
    subfield: SF.CONTRACT_OBLIG,
    topic: 'Locke: Right of Revolution & "Long Train of Abuses"',
    sourceAnchor: 'John Locke, Second Treatise of Government (1689), Ch. XIX (§§223–230)',
    stem: 'How does John Locke rebut the Hobbesian fear that recognizing a popular right of revolution will spark constant anarchy over minor policy mistakes?',
    options: [
      'By outlawing all public protest whenever parliament holds regular four-year sessions',
      'By requiring unanimous consent of every property owner before opposing tyranny',
      'By authorizing royal guards to execute impatient protesters without judicial trial',
      'By arguing citizens naturally tolerate minor errors and stir into revolution only after a "long train of abuses, prevarications, and artifices" proves settled tyrannical design',
    ],
    correctIndex: 3,
    correctExplanation:
      'In §§223–230, Locke counters conservative warnings of perpetual instability: human beings are profoundly conservative and patient with ordinary human frailty in rulers; resistance erupts only after systematic, undeniable "long train of abuses" reveals a deliberate plot against lives, liberties, and estates—and the *true* rebels are the tyrannical rulers breaking trust first!',
    teachingTakeaway:
      'Locke’s famous reversal: Citizens resisting a systematic tyrant aren’t "rebels"—the tyrant who brought force against law already *rebelled* (*rebellare*) first!',
    distractorAnalysis: {
      0: {
        trapName: 'Procedural Pacification Error',
        whyTempting: 'Elections normally cure bad rulers.',
        refutation: 'Locke stresses citizens resist when rulers *corrupt or block* fair elections and courts—making institutional fixes impossible.',
      },
      1: {
        trapName: 'Unanimity Threshold Trap',
        whyTempting: 'Consensus sounds peaceful.',
        refutation: 'Locke defends *majority* political community judgment—unanimity would let a handful of royalists veto resisting tyranny forever.',
      },
      2: {
        trapName: 'Tory Absolutist Error',
        whyTempting: 'Robert Filmer defended royal crackdowns.',
        refutation: 'Locke attacks passive obedience fiercely throughout Chs. XVIII–XIX.',
      },
    },
  },
  {
    id: 'pol-204',
    number: 204,
    tier: 'Basic',
    subfield: SF.LIBERTY_LIB,
    topic: 'Mill: Trade Regulation vs. Personal Liberty',
    sourceAnchor: 'John Stuart Mill, On Liberty (1859), Ch. V ("Applications")',
    stem: 'In On Liberty Chapter V, why does John Stuart Mill argue that the Harm Principle does NOT bar the state from regulating commercial trade, fraud, or workplace safety?',
    options: [
      'Because trade is a social act affecting the public interests of buyers, workers, and society rather than purely self-regarding personal conduct—even if free trade often proves expedient on economic grounds',
      'Because commercial merchants surrender all civil rights upon applying for corporate charters',
      'Because Mill advocates state socialist ownership of every retail shop and farm',
      'Because Mill restricts the Harm Principle strictly to parliamentary speeches',
    ],
    correctIndex: 0,
    correctExplanation:
      'Anticipating libertarian misreadings of On Liberty, Mill clarifies in Ch. V that *trade is a social act*: public regulation of fraud, adulteration, sanitation, and labor hours falls squarely within legitimate societal jurisdiction under the Harm Principle—though laissez-faire often wins on *pragmatic economic efficiency*, not inviolable anti-harm principle.',
    teachingTakeaway:
      'Big Mill nuance: Economic laissez-faire is *not* entailed by the Harm Principle! Trade affects others ("social act"); Mill backs market freedom pragmatically, not absolutely.',
    distractorAnalysis: {
      1: {
        trapName: 'Rights Forfeiture Fabrication',
        whyTempting: 'Regulated industries hold permits.',
        refutation: 'Merchants keep all personal liberties; commercial *transactions* simply qualify as other-regarding social acts.',
      },
      2: {
        trapName: 'Late-Mill Overstatement',
        whyTempting: 'Mill showed increasing sympathy for worker cooperatives in *Principles of Political Economy*.',
        refutation: 'In *On Liberty* Ch. V, Mill treats competitive markets pragmatically while confirming state regulatory jurisdiction over trade.',
      },
      3: {
        trapName: 'Speech-Only Narrowing',
        whyTempting: 'Ch. II celebrates free expression.',
        refutation: 'Mill’s Harm Principle explicitly covers both thought/speech and *self-regarding actions* (like personal diet, religion, lifestyle).',
      },
    },
  },
  {
    id: 'pol-205',
    number: 205,
    tier: 'Basic',
    subfield: SF.DISTRIBUTIVE,
    topic: 'Rawls: Difference Principle vs. Strict Income Equality',
    sourceAnchor: 'John Rawls, A Theory of Justice (1971), §§11–13',
    stem: 'Why does Rawls’s Difference Principle reject strict equality of income whenever modest income inequalities motivate productive output that improves the absolute position of the least advantaged?',
    options: [
      'Because Rawls values productive GDP growth unconditionally even if poverty worsens',
      'Because behind the Veil of Ignorance rational parties care about raising their absolute index of social primary goods—not hurting the worst-off merely out of envy to enforce mathematical parity',
      'Because Rawls thinks unequal wealth entitles high earners to double voting power',
      'Because Nozick convinced Rawls to drop egalitarian redistribution altogether',
    ],
    correctIndex: 1,
    correctExplanation:
      'Starting from an initial presumption of equality, Rawls permits socioeconomic differences *when and only when* making the richer somewhat richer genuinely pulls the absolute prospects of the worst-off group *higher* than strict equality would achieve—excluding envy behind the Veil (§25, §80).',
    teachingTakeaway:
      'Rawls’s Difference Principle isn’t "equalize everything flat"—it says: "Equality is the baseline; move away from flat equality *only* if doing so lifts the bottom higher!"',
    distractorAnalysis: {
      0: {
        trapName: 'Utilitarian Efficiency Trap',
        whyTempting: 'GDP growth lifts total output.',
        refutation: 'Rawls strictly *forbids* inequalities that boost aggregate or rich-class wealth unless the *least-advantaged* group specifically gains.',
      },
      2: {
        trapName: 'Millian Plural-Voting Mixup',
        whyTempting: 'J.S. Mill briefly proposed extra votes for educated citizens.',
        refutation: 'Rawls’s lexically prior *First Principle* demands strictly equal political liberties and fair value of political voice for all.',
      },
      3: {
        trapName: 'Nozickian Concession Myth',
        whyTempting: 'Both books debated famously in the 1970s.',
        refutation: 'Rawls consistently defended strong egalitarian background taxation and property-owning democracy against Nozick.',
      },
    },
  },
  {
    id: 'pol-206',
    number: 206,
    tier: 'Basic',
    subfield: SF.CRITICAL_MARX,
    topic: 'Marx & Engels: Ideology in The German Ideology',
    sourceAnchor: 'Karl Marx & Friedrich Engels, The German Ideology (written 1845–46), Part I',
    stem: 'What does Karl Marx mean in The German Ideology by declaring that "the ideas of the ruling class are in every epoch the ruling ideas"?',
    options: [
      'That the class controlling material production simultaneously controls the means of mental production (schools, press, publishing), circulating universalized representations of its own interests as timeless common sense',
      'That working-class philosophers possess superior control over medieval theological universities',
      'That pure philosophical ideas autonomously drive technological shifts in material production',
      'That workers consciously vote for exploitative bosses because they agree with capitalist economics morally',
    ],
    correctIndex: 0,
    correctExplanation:
      'Against Young Hegelian idealism (which treated ideas as independent historical engines), Marx and Engels trace ideology materially: control over physical presses, churches, universities, and culture allows the materially dominant class to frame *its particular class interest* as *the common universal interest* of all humanity.',
    teachingTakeaway:
      'Ideology in Marx = *particular class interest disguised as timeless universal truth* via control over intellectual production.',
    distractorAnalysis: {
      1: {
        trapName: 'Class Reversal Error',
        whyTempting: 'Gramsci discusses organic working-class intellectuals.',
        refutation: 'Marx specifically emphasizes *dominant ruling-class* hegemony over intellectual institutions prior to class emancipation.',
      },
      2: {
        trapName: 'Hegelian Idealism Inversion',
        whyTempting: 'Hegel treats Spirit/Idea as primary.',
        refutation: 'Marx explicitly flips Hegel upside down in *The German Ideology*: material life determines consciousness, not vice versa.',
      },
      3: {
        trapName: 'Rational Consent Confusion',
        whyTempting: 'Gramsci analyzes negotiated consent.',
        refutation: 'Ideology operates through *naturalized illusion* ("camera obscura" inversion), not transparent rational moral agreement.',
      },
    },
  },
  {
    id: 'pol-207',
    number: 207,
    tier: 'Basic',
    subfield: SF.DEMOCRACY_LAW,
    topic: 'Thoreau: Conscientious Non-Cooperation vs. Voting',
    sourceAnchor: 'Henry David Thoreau, "Resistance to Civil Government" / "Civil Disobedience" (1849)',
    stem: 'Why does Henry David Thoreau refuse to rely solely on casting ballots to abolish slavery and the Mexican-American War in his 1849 essay on civil disobedience?',
    options: [
      'Because Thoreau believes voting leaves the right to pure majoritarian chance ("a sort of gaming") and fails to withdraw active personal tax-funding and complicity from immediate injustice',
      'Because Thoreau advocated armed guerrilla insurrection to overthrow the Massachusetts legislature',
      'Because Thoreau was legally barred from voting due to his abolitionist publications',
      'Because Thoreau defended Hobbesian absolute obedience until constitutional amendments pass',
    ],
    correctIndex: 0,
    correctExplanation:
      'Thoreau famously mocks pure ballot-reliance as "gaming, like checkers or backgammon, with a slight moral tinge"—waiting politely for an apathetic majority while paying taxes that buy rifles and support slavery. Conscience demands immediate personal withdrawal of material complicity ("let your life be a counter-friction to stop the machine").',
    teachingTakeaway:
      'Thoreau’s personal-integrity focus: Don’t wait passively for majorities while funding injustice today—be a *counter-friction* by withdrawing complicity immediately!',
    distractorAnalysis: {
      1: {
        trapName: 'John Brown Conflation',
        whyTempting: 'Thoreau later praised abolitionist militant John Brown.',
        refutation: 'His 1849 *Civil Disobedience* centers specifically on peaceful tax refusal and conscientious non-cooperation.',
      },
      2: {
        trapName: 'Biographical Fabrication',
        whyTempting: 'Thoreau was jailed briefly.',
        refutation: 'Thoreau spent one night in Concord jail strictly for *refusing to pay his poll tax*, not for being legally disenfranchised.',
      },
      3: {
        trapName: 'Hobbesian Obedience Swap',
        whyTempting: 'Hobbes requires obeying sovereign laws.',
        refutation: 'Thoreau explicitly asserts individual conscience stands infinitely above majoritarian and state expediency.',
      },
    },
  },
  {
    id: 'pol-208',
    number: 208,
    tier: 'Basic',
    subfield: SF.DEMOCRACY_LAW,
    topic: 'Madison: Federalist No. 10 & Representation',
    sourceAnchor: 'James Madison, The Federalist No. 10 (1787)',
    stem: 'How does James Madison argue in Federalist No. 10 that an extended "republic" cures the mischiefs of majority faction better than a small "pure democracy"?',
    options: [
      'By eliminating political factions altogether through banning private property differences',
      'By delegating power to hereditary lifetime senators immune from popular elections',
      'By introducing elected representation that refines public views and enlarging the geographic sphere to encompass diverse competing interests—making oppressive majority coordination unlikely',
      'By adopting unanimous consensus rules inside small town-hall assemblies',
    ],
    correctIndex: 2,
    correctExplanation:
      'Madison defines a faction as a group united by passion or interest adverse to others’ rights or common good. Because removing liberty to prevent faction is worse than the disease, an *extended republic* controls faction’s *effects* through two mechanisms: filtered representative judgment and vast plural diversity ("extend the sphere, take in a greater variety of parties and interests").',
    teachingTakeaway:
      'Madison flips Montesquieu’s small-republic rule: *Enlarging* the republic multiplies factions so no single hostile majority easily forms to crush minorities!',
    distractorAnalysis: {
      0: {
        trapName: 'Rousseau/Sparta Error',
        whyTempting: 'Madison explicitly discusses removing the *causes* of faction.',
        refutation: 'Madison argues destroying liberty or imposing uniform opinions/property to cure faction is *folly* ("worse than the disease")—we must control *effects* instead.',
      },
      1: {
        trapName: 'Aristocratic Distortion',
        whyTempting: 'Federalist 62–63 defend an indirect Senate.',
        refutation: 'Federalist No. 10 anchors faction control specifically in *elected representation* plus *large geographic extent*, not hereditary lifetime peers.',
      },
      3: {
        trapName: 'Small-Republic Reversal',
        whyTempting: 'Rousseau and Montesquieu favored tiny assemblies.',
        refutation: 'Federalist 10 explicitly attacks small "pure democracies" as uniquely vulnerable to sudden majoritarian tyrannies of faction.',
      },
    },
  },
  {
    id: 'pol-209',
    number: 209,
    tier: 'Basic',
    subfield: SF.GLOBAL_HIST,
    topic: 'Cosmopolitanism vs. Statism: Core Normative Divide',
    sourceAnchor: 'Simon Caney, Justice Beyond Borders (2005); Thomas Pogge (2002)',
    stem: 'What core philosophical commitment defines "moral cosmopolitanism" across its varied institutional versions (Rawlsian, utilitarian, or capabilities-based)?',
    options: [
      'That every sovereign nation-state must be abolished immediately in favor of one centralized global parliament',
      'That global justice applies equally to human beings as ultimate units of moral concern worldwide regardless of nationality, citizenship, or borders',
      'That domestic compatriots deserve zero special care within personal friendships or local communities',
      'That international borders should only permit immigration by highly skilled tech engineers',
    ],
    correctIndex: 1,
    correctExplanation:
      'Thomas Pogge’s canonical definition identifies moral cosmopolitanism by three elements: *individualism* (human persons, not states, are ultimate moral units), *universality* (status applies to every human equally), and *generality* (this equal concern binds everyone globally)—which leaves open whether institutions should remain decentralized states or federalized.',
    teachingTakeaway:
      'Moral cosmopolitanism ≠ necessarily a world government! It’s the moral claim that *every human everywhere holds equal ultimate moral status* regardless of birthplace.',
    distractorAnalysis: {
      0: {
        trapName: 'Institutional Conflation',
        whyTempting: 'People hear "cosmopolitan" and picture one world state.',
        refutation: 'Philosophers distinguish *moral cosmopolitanism* (universal equal moral worth) from *institutional cosmopolitanism* (centralized world-state proposals).',
      },
      2: {
        trapName: 'Anti-Partiality Caricature',
        whyTempting: 'Extreme impartiality sounds cold toward family and friends.',
        refutation: 'Most cosmopolitans (Scheffler, Tan, Caney) endorse *moderate* cosmopolitanism preserving special attachments compatible with global justice.',
      },
      3: {
        trapName: 'Technocratic Border Myth',
        whyTempting: 'Current migration laws favor high-skilled visas.',
        refutation: 'Skill-selective exclusion is actually *criticized* by cosmopolitans like Carens as unfair inequality.',
      },
    },
  },

  // --- Intermediate (Q210-Q222) ---
  {
    id: 'pol-210',
    number: 210,
    tier: 'Intermediate',
    subfield: SF.CLASSICAL_REP,
    topic: 'Polybius: Anacyclosis & Roman Mixed Constitution',
    sourceAnchor: 'Polybius, Histories (c. 150 BCE), Book VI',
    stem: 'According to Polybius in Histories Book VI, how did the Roman Republic escape the inevitable historical cycle of regime decay (anacyclosis) that doomed simple monarchies, aristocracies, and democracies?',
    options: [
      'By replacing written constitutional checks with Plato’s propertyless philosopher-kings',
      'By combining monarchical (Consuls), aristocratic (Senate), and democratic (popular Assemblies/Tribunes) elements in a balanced system of mutual checks and cooperation',
      'By outlawing military expansion outside the Italian peninsula forever',
      'By granting hereditary dictatorship solely to wealthy patrician landowners',
    ],
    correctIndex: 1,
    correctExplanation:
      'Drawing on Aristotle and Stoic history, Polybius maps *anacyclosis*: Kingship -> Tyranny -> Aristocracy -> Oligarchy -> Democracy -> Mob Rule (Ochlocracy) -> Monarchy. Rome slowed this fatal cycle by blending Consuls (monarchy), Senate (aristocracy), and Assemblies/Tribunes (democracy) so each branch checked the others’ arrogance.',
    teachingTakeaway:
      'Polybius’s *mixed constitution* (Consuls + Senate + People checking one another) is the direct classical ancestor of Montesquieu and Madison’s checks and balances!',
    distractorAnalysis: {
      0: {
        trapName: 'Platonic Error',
        whyTempting: 'Plato also charts a regime cycle in Republic VIII.',
        refutation: 'Polybius criticizes Plato’s *Republic* as an unreal theoretical model and celebrates empirical Rome’s mixed constitution instead.',
      },
      2: {
        trapName: 'Anti-Expansion Fabrication',
        whyTempting: 'Sparta feared foreign luxury.',
        refutation: 'Polybius specifically marvels at how Rome’s mixed constitution conquered the Mediterranean world in 53 years!',
      },
      3: {
        trapName: 'Oligarchic Narrowing',
        whyTempting: 'Senate patricians held vast prestige.',
        refutation: 'Polybius stresses popular assemblies held decisive power over *legislation, war/peace, and honors/punishments*—preventing pure patrician oligarchy.',
      },
    },
  },
  {
    id: 'pol-211',
    number: 211,
    tier: 'Intermediate',
    subfield: SF.CLASSICAL_REP,
    topic: 'Pettit: The Eyeball Test of Non-Domination',
    sourceAnchor: 'Philip Pettit, Just Freedom (2014), Introduction & Ch. 4',
    stem: 'What practical social-relational benchmark does Philip Pettit’s "eyeball test" establish for evaluating whether citizens in a republic genuinely enjoy freedom as non-domination?',
    options: [
      'Every citizen enjoys legal safeguards and basic resources sufficient to look fellow citizens—including bosses, spouses, and officials—squarely in the eye without reason for fear or deference',
      'Citizens must own identical luxury houses and earn strictly identical annual salaries',
      'Citizens must submit to biometric facial scans before entering democratic legislatures',
      'Courts must ignore economic dependency completely so long as physical assault is outlawed',
    ],
    correctIndex: 0,
    correctExplanation:
      'Pettit translates abstract non-domination into a vivid everyday relational litmus test: can you look any fellow citizen—employer, landlord, spouse, police officer—in the eye without having to flatter, bow, or fear arbitrary retaliation? Securing that dignity demands social security, labor rights, and legal standing.',
    teachingTakeaway:
      'Pettit’s Eyeball Test operationalizes republican equality: *free citizens don’t have to flatter or bow to anyone’s whim to stay safe!*',
    distractorAnalysis: {
      1: {
        trapName: 'Simple Material Sameness Error',
        whyTempting: 'Sounds like strict egalitarian parity.',
        refutation: 'Pettit allows unequal wealth *above* the non-domination threshold so long as disparities don’t create asymmetric discretionary mastery.',
      },
      2: {
        trapName: 'Literal Word Pun',
        whyTempting: 'Takes "eyeball" as biometric hardware.',
        refutation: '"Eyeball test" is an intersubjective civic dignity metaphor, not surveillance technology.',
      },
      3: {
        trapName: 'Formal Libertarian Narrowing',
        whyTempting: 'Libertarians limit protection to physical assault/theft.',
        refutation: 'Pettit specifically insists economic destitution and precarious employment create acute vulnerability to arbitrary domination.',
      },
    },
  },
  {
    id: 'pol-212',
    number: 212,
    tier: 'Intermediate',
    subfield: SF.CONTRACT_OBLIG,
    topic: 'Hobbes: Silent Laws & Subject Liberties',
    sourceAnchor: 'Thomas Hobbes, Leviathan (1651), Ch. XXI ("Of the Liberty of Subjects")',
    stem: 'Beyond the inalienable right to resist lethal violence, what vast sphere of daily freedom do subjects enjoy under Thomas Hobbes’s "liberty of subjects" in Leviathan Chapter XXI?',
    options: [
      'The constitutional authority to veto sovereign tax statutes through popular petition',
      'The liberty to ignore any sovereign decree concerning property contracts during wartime',
      'The freedom to sue the sovereign in independent constitutional courts for breaching natural law',
      'The liberty to do whatever the sovereign’s civil laws leave unprohibited ("in the silence of the law")—including choosing one’s trade, diet, abode, and children’s education',
    ],
    correctIndex: 3,
    correctExplanation:
      'Far from envisioning totalitarian micromanagement, Hobbes devotes Ch. XXI to explaining that because statutes cannot prescribe every breath and motion, subjects remain completely free "where the Sovereign has prescribed no rule" (the silence of the laws) to buy, sell, choose trades, eat, and educate children freely.',
    teachingTakeaway:
      'Hobbes isn’t Orwellian: outside sovereign prohibitions, subjects enjoy wide private freedom in "the silence of the laws"!',
    distractorAnalysis: {
      0: {
        trapName: 'Constitutional Check Illusion',
        whyTempting: 'Locke empowers parliaments over taxation.',
        refutation: 'Hobbes denies subjects any right to judge or veto sovereign taxation.',
      },
      1: {
        trapName: 'Contractual Evasion Error',
        whyTempting: 'Hobbes permits self-defense against frontline conscription in limited cases.',
        refutation: 'Property rules are explicitly determined *by* sovereign civil law—not ignored at subject discretion.',
      },
      2: {
        trapName: 'Lockean Judicial Projection',
        whyTempting: 'Hobbes allows subjects to sue the sovereign *in the sovereign’s own courts* under existing civil precedent.',
        refutation: 'Suing *for breach of natural law above sovereign statutes* fails because Hobbes insists subjects’ lawsuits test only whether a decree reflects the sovereign’s *published will*, not judging the sovereign by higher law.',
      },
    },
  },
  {
    id: 'pol-213',
    number: 213,
    tier: 'Intermediate',
    subfield: SF.CONTRACT_OBLIG,
    topic: 'Rousseau: Critique of Parliamentary Representation',
    sourceAnchor: 'Jean-Jacques Rousseau, The Social Contract (1762), Book III, Ch. 15',
    stem: 'Why does Jean-Jacques Rousseau declare in Book III, Chapter 15 that "the people of England regards itself as free; but it is grossly mistaken; it is free only during the election of members of parliament"?',
    options: [
      'Because British parliamentary voting qualifications excluded poor industrial factory workers',
      'Because sovereignty consists in the general will, which cannot be alienated or represented—once citizens hand legislative lawmaking to deputies, they instantly become slaves until the next ballot',
      'Because Rousseau preferred hereditary Prussian absolutism over elected assemblies',
      'Because English common law lacked a written codified civil statute book',
    ],
    correctIndex: 1,
    correctExplanation:
      'Rousseau treats legislative sovereignty as strictly inalienable (*Social Contract* II.1 & III.15): deputies can act only as *commissioned delegates* whose proposals require direct citizen ratification by assembly—the moment citizens surrender lawmaking to unaccountable MPs, self-legislation vanishes.',
    teachingTakeaway:
      'Rousseau’s anti-representative razor: You can delegate *executive administration*, NEVER *sovereign legislative will*—the instant Parliament legislates unchecked, citizens return to servitude.',
    distractorAnalysis: {
      0: {
        trapName: '19th-Century Reformist Projection',
        whyTempting: '18th-century Britain had narrow property franchises.',
        refutation: 'Even with *universal* adult suffrage, Rousseau’s conceptual critique of *parliamentary alienation of sovereignty* stands unaltered!',
      },
      2: {
        trapName: 'Prussian Absolutism Fabrication',
        whyTempting: 'Rousseau wrote about Poland and Corsica.',
        refutation: 'Rousseau despised royal absolutism far more than Britain’s flawed parliament; he championed direct citizen assemblies.',
      },
      3: {
        trapName: 'Benthamite Codification Transplant',
        whyTempting: 'Jeremy Bentham famously attacked English common law.',
        refutation: 'Rousseau attacks *unratified parliamentary representation* in III.15, not uncodified common-law precedent.',
      },
    },
  },
  {
    id: 'pol-214',
    number: 214,
    tier: 'Intermediate',
    subfield: SF.LIBERTY_LIB,
    topic: 'Berlin: The "Higher Self" Paternalism Slippage',
    sourceAnchor: 'Isaiah Berlin, "Two Concepts of Liberty" (1958)',
    stem: 'Why does Isaiah Berlin warn in "Two Concepts of Liberty" that positive liberty historically proved far more vulnerable to authoritarian abuse than negative liberty?',
    options: [
      'Because positive liberty advocates abolishing constitutional protection for physical bodily self-defense',
      'Because positive liberty splits the person into an empirical desire-driven self and a supposedly "higher rational self"—inviting rulers to coerce protesting citizens "in the name of their own true rational selves"',
      'Because positive liberty prevents democratic citizens from organizing mutual-aid unions',
      'Because negative liberty guarantees equal income redistribution automatically',
    ],
    correctIndex: 1,
    correctExplanation:
      'Berlin traces a devastating psychological slippage inside positive self-mastery: once philosophers distinguish my empirical momentary desires from my "real rational self" (reason, nation, History, or General Will), a ruler claiming superior insight into my higher self can torture or imprison me while insisting I am thereby being "liberated" from my lower desires!',
    teachingTakeaway:
      'Berlin’s "monstrous impersonation": Splitting the self into Higher Rational Self vs. Empirical Self lets tyrants call brute coercion "your true inner freedom"!',
    distractorAnalysis: {
      0: {
        trapName: 'Hobbesian Inversion',
        whyTempting: 'Hobbes prioritizes survival.',
        refutation: 'Positive liberty theories generally preserve bodily life while prioritizing moral or collective rational self-realization.',
      },
      2: {
        trapName: 'Anti-Associational Fabrication',
        whyTempting: 'Positive liberty sounds collectivist.',
        refutation: 'Positive liberty actually encourages collective civic participation—Berlin’s fear is *coercive ideological paternalism*, not banning unions.',
      },
      3: {
        trapName: 'Egalitarian Conflation',
        whyTempting: 'Berlin praises social welfare sympathy.',
        refutation: 'Berlin explicitly separates negative liberty from economic redistribution ("freedom isn’t bread or equality, though without bread liberty loses value").',
      },
    },
  },
  {
    id: 'pol-215',
    number: 215,
    tier: 'Intermediate',
    subfield: SF.LIBERTY_LIB,
    topic: 'Rawls: "Reasonable" vs. "Unreasonable" Doctrines',
    sourceAnchor: 'John Rawls, Political Liberalism (1993), Lecture II, §§1–3 & Lecture V',
    stem: 'In Rawls’s Political Liberalism, what distinguishes a "reasonable" comprehensive doctrine (deserving mutual civic accommodation) from an "unreasonable" doctrine (which a liberal state may rightly contain)?',
    options: [
      'Whether its followers accept empirical evolutionary science over literal scripture',
      'Whether its followers vote exclusively for redistributive egalitarian taxation',
      'Whether its followers hold an atheist or Kantian metaphysics rather than traditional theism',
      'Whether its adherents accept the burdens of judgment, affirm fair terms of cooperation across free and equal citizens, and renounce using state force to suppress rival peaceful doctrines',
    ],
    correctIndex: 3,
    correctExplanation:
      'Rawls defines "reasonable" strictly *morally and politically*, NOT epistemically: a fundamentalist, orthodox, or metaphysical doctrine counts as wholly *reasonable* so long as it supports equal constitutional liberty of conscience and fair reciprocity—whereas supremacist or theocratic crusading doctrines aiming to subjugate non-believers are *unreasonable* ("like war and disease," to be contained).',
    teachingTakeaway:
      'Rawls’s "reasonable" is *not* an IQ or secular-science test! Traditional devout faiths are completely reasonable if they honor equal civic toleration.',
    distractorAnalysis: {
      0: {
        trapName: 'Epistemic Scientism Trap',
        whyTempting: 'Everyday "reasonable" means scientifically evidence-based.',
        refutation: 'Rawls carefully avoids declaring religious or metaphysical doctrines epistemically false or irrational.',
      },
      1: {
        trapName: 'Partisan Conflation',
        whyTempting: 'Rawls personally favors the Difference Principle.',
        refutation: 'In *Political Liberalism*, Rawls classifies libertarianism and conservative welfare pluralism within the *family of reasonable liberal political conceptions* even if he judges Justice as Fairness best!',
      },
      2: {
        trapName: 'Comprehensive Secularism Error',
        whyTempting: 'Kantians often reject revealed dogma.',
        refutation: 'Rawls’s central paradigm of a reasonable doctrine is a tolerant traditional religious faith!',
      },
    },
  },
  {
    id: 'pol-216',
    number: 216,
    tier: 'Intermediate',
    subfield: SF.DISTRIBUTIVE,
    topic: 'Nozick: Common Asset Critique of Rawls',
    sourceAnchor: 'Robert Nozick, Anarchy, State, and Utopia (1974), Ch. 7 (pp. 213–231)',
    stem: 'Why does Robert Nozick protest John Rawls’s claim that the Difference Principle treats the distribution of natural talents as "a common asset"?',
    options: [
      'Because Nozick argues natural talents are completely invented by public schooling systems',
      'Because treating individuals’ innate talents and skills as a collective resource pool violates Kantian respect for separate persons—using gifted individuals’ labor partially as mere means to benefit others',
      'Because Nozick agrees talents are collective assets yet insists only religious charities should allocate them',
      'Because treating talents as common assets violates Arrow’s Weak Pareto efficiency condition',
    ],
    correctIndex: 1,
    correctExplanation:
      'Turning Rawls’s own Kantian anti-utilitarian slogan ("taking seriously the distinction between persons") right back against Rawls, Nozick argues that treating people’s natural abilities as a shared common asset fails to respect autonomous individuals as separate self-owners—effectively granting society partial property claims over talented workers’ bodies and efforts.',
    teachingTakeaway:
      'Nozick’s Kantian boomerang against Rawls: You beat utilitarians for sacrificing persons to aggregate happiness—aren’t *you* treating my natural talents as collective property for the worst-off?',
    distractorAnalysis: {
      0: {
        trapName: 'Socialization Reversal',
        whyTempting: 'Rawlsians stress social nurturing of talents.',
        refutation: 'If talents were purely public creations, Nozick’s self-ownership objection would weaken; Nozick treats abilities as integral parts of the individual person.',
      },
      2: {
        trapName: 'Concession Error',
        whyTempting: 'Libertarians favor private charity.',
        refutation: 'Nozick *rejects* calling natural endowments a "common asset" altogether, insisting individuals fully own their own talents and labor fruits.',
      },
      3: {
        trapName: 'Arrow Misplacement',
        whyTempting: 'Weak Pareto checks unanimity.',
        refutation: 'Nozick’s critique in Ch. 7 relies purely on Kantian self-ownership and moral side-constraints, not social-choice axioms.',
      },
    },
  },
  {
    id: 'pol-217',
    number: 217,
    tier: 'Intermediate',
    subfield: SF.DISTRIBUTIVE,
    topic: 'Nussbaum: Central Capabilities as Thresholds',
    sourceAnchor: 'Martha C. Nussbaum, Women and Human Development (2000) & Creating Capabilities (2011)',
    stem: 'How does Martha Nussbaum’s constitutional design of her ten Central Capabilities differ from strict income or capability egalitarianism?',
    options: [
      'It requires guaranteeing every citizen an *adequate minimum threshold* of all ten irreducibly plural capabilities—refusing to trade off health for extra wealth or equalize everything above the dignified floor',
      'It merges all ten capabilities into one scalar monetary utility score for cost-benefit maximization',
      'It limits constitutional protection solely to bodily health while leaving political participation optional',
      'It forbids citizens from choosing religious celibacy or ascetic lifestyles once thresholds are provided',
    ],
    correctIndex: 0,
    correctExplanation:
      'Nussbaum lists ten Central Capabilities (life, bodily health, bodily integrity, senses/imagination/thought, emotions, practical reason, affiliation, other species, play, political/material control) as *individually non-fungible* constitutional thresholds: a decent society must lift everyone *over the floor* on *all ten*, without leveling higher artistic or entrepreneurial disparities above it.',
    teachingTakeaway:
      'Nussbaum’s threshold rule: All 10 capabilities are non-tradeable floors (more cash cannot compensate lost free speech!)—aiming at universal adequacy rather than flat ceiling equality.',
    distractorAnalysis: {
      1: {
        trapName: 'Utilitarian Reduction Trap',
        whyTempting: 'Development economics often constructs scalar indices like HDI.',
        refutation: 'Nussbaum explicitly rejects scalar trade-offs across the ten capabilities as *heterogeneous and irreducibly plural*.',
      },
      2: {
        trapName: 'Minimalist Narrowing',
        whyTempting: 'Basic needs theories focus strictly on nutrition/shelter.',
        refutation: 'Nussbaum includes play, emotional affiliation, political voice, and relationship with nature as co-equal central entitlements.',
      },
      3: {
        trapName: 'Functioning/Capability Swap',
        whyTempting: 'Thinkers worry capabilities coerce lifestyles.',
        refutation: 'Nussbaum insists states secure the *capability* (real opportunity)—individuals remain totally free to abstain from chosen *functionings* like sexual expression or competitive play.',
      },
    },
  },
  {
    id: 'pol-218',
    number: 218,
    tier: 'Intermediate',
    subfield: SF.CRITICAL_MARX,
    topic: 'Hegel: Critique of Social Contract State Theory',
    sourceAnchor: 'G.W.F. Hegel, Elements of the Philosophy of Right (1820), §§75 & 258',
    stem: 'Why does G.W.F. Hegel reject Hobbesian and Lockean social contract theories of political legitimacy in Elements of the Philosophy of Right §§75 and 258?',
    options: [
      'Because contractarians wrongly treat the ethical State as a mere private business deal protecting pre-existing property—confusing the state with market Civil Society and making citizenship appear arbitrarily optional',
      'Because contracts cannot be written without Lockean gold currency',
      'Because Hegel believes human individuals possess zero rights to private property or legal conscience',
      'Because contractarians insisted on universal democratic suffrage for women and industrial workers',
    ],
    correctIndex: 0,
    correctExplanation:
      'Hegel argues contract properly belongs strictly inside *Abstract Right* and *Civil Society* (arbitrary private wills exchanging external property). Importing contract into *the State* reduces ethical political membership to a mercenary security firm—when citizens’ highest objective freedom actually resides *in* state membership itself (§258).',
    teachingTakeaway:
      'Hegel’s blast at Lockean contracts: Marriage and the State aren’t mere commercial consumer deals you pick up or drop for private profit—they constitute your objective rational freedom!',
    distractorAnalysis: {
      1: {
        trapName: 'Monetary Fabrication',
        whyTempting: 'Hegel discusses property and exchange.',
        refutation: 'Hegel’s objection is conceptual and ontological (private arbitrary will vs. universal ethical life), not monetary mechanics.',
      },
      2: {
        trapName: 'Totalitarian Caricature',
        whyTempting: 'Popper accused Hegel of crushing individual rights.',
        refutation: 'Part I (*Abstract Right*) and Part II (*Morality*) explicitly preserve private property, subjective conscience, and modern personal freedom inside the constitutional state.',
      },
      3: {
        trapName: 'Suffrage Anachronism',
        whyTempting: 'Early modern contractarians often excluded non-owners.',
        refutation: 'Neither Hobbes nor Locke championed universal adult suffrage, and Hegel’s objection targets *contractualism itself*, not suffrage rules.',
      },
    },
  },
  {
    id: 'pol-219',
    number: 219,
    tier: 'Intermediate',
    subfield: SF.CRITICAL_MARX,
    topic: 'Arendt: Factual Truth vs. Opinion in Politics',
    sourceAnchor: 'Hannah Arendt, "Truth and Politics" (1967)',
    stem: 'In her essay "Truth and Politics," why does Hannah Arendt argue that *factual truths* (like who invaded whom) are far more fragile against political power than *rational/philosophical truths*?',
    options: [
      'Because rational truths hold binding legal penalties in international courts',
      'Because mathematical axioms cannot be understood by ordinary newspaper readers',
      'Because factual truths are contingent events relying entirely on fragile human testimony and archives—allowing systematic organized lying to erase facts permanently without leaving visible logical contradictions',
      'Because Arendt believes factual truth has zero value inside democratic public debate',
    ],
    correctIndex: 2,
    correctExplanation:
      'Arendt shows rational truths (2+2=4) can always be rediscovered anew by solitary minds, whereas contingent *factual truths* (e.g., whether Trotsky led the Red Army) could easily have happened otherwise—leaving them wholly vulnerable to ruthless regime erasure and cynical flood-the-zone propaganda that destroys citizens’ capacity to orient themselves in reality.',
    teachingTakeaway:
      'Arendt’s prescient warning: Despots rarely outlaw geometry—they attack fragile *factual truth* until cynical citizens stop believing anything is true or false at all!',
    distractorAnalysis: {
      0: {
        trapName: 'Legalistic Fabrication',
        whyTempting: 'War-crimes trials assess facts.',
        refutation: 'International courts postdate much of history and *depend* on fragile testimony rather than rendering facts immune.',
      },
      1: {
        trapName: 'Pedagogical Misread',
        whyTempting: 'Philosophy seems esoteric.',
        refutation: 'Arendt emphasizes rational math/logic resists tyranny because anyone can re-derive it; *facts* vanish forever once archives and witnesses disappear.',
      },
      3: {
        trapName: 'Relativist Inversion',
        whyTempting: 'Arendt does say *rational truth* can seem coercive ("despotic") toward plural *opinions*.',
        refutation: 'While separating *opinion* from *rational dogma*, Arendt insists **factual truth** is the indispensable factual soil making sane political opinion possible!',
      },
    },
  },
  {
    id: 'pol-220',
    number: 220,
    tier: 'Intermediate',
    subfield: SF.DEMOCRACY_LAW,
    topic: 'Duncan Black: Median Voter Theorem & Single-Peakedness',
    sourceAnchor: 'Duncan Black, "On the Rationale of Group Decision-making" (1948); Anthony Downs (1957)',
    stem: 'How does Duncan Black’s Median Voter Theorem resolve the Condorcet voting cycle paradox under restricted preference profiles?',
    options: [
      'When voters rank all alternatives along one shared dimension with "single-peaked" preferences (utility falling steadily away from each voter’s ideal point), the alternative favored by the median voter beats every other option in pairwise majority votes',
      'When every voter casts random preferences across multiple disconnected ideological axes simultaneously',
      'When third-party spoilers enter races using rank-order Borda points',
      'When legislatures require a 75% supermajority to avoid majority cycles',
    ],
    correctIndex: 0,
    correctExplanation:
      'Relaxing Arrow’s *Unrestricted Domain* axiom, Duncan Black proved that if voters’ rankings line up coherently along a single spectrum (e.g., low-to-high tax rate) so every voter’s preference curve has one single peak without double dips, Condorcet cycles vanish and the *median voter’s ideal point* is a unique undefeated Condorcet winner!',
    teachingTakeaway:
      'Single-peaked preferences along one shared spectrum defeat Arrow/Condorcet cycles—handing stable pairwise victory squarely to the *median voter*!',
    distractorAnalysis: {
      1: {
        trapName: 'Multi-Dimensional Chaos Error',
        whyTempting: 'Real politics has multiple issue axes.',
        refutation: 'Multi-dimensional issue spaces actually *break* single-peakedness and revive McKelvey-Schofield chaos/cycling theorems!',
      },
      2: {
        trapName: 'Spoiler Reversal',
        whyTempting: 'Borda count violates IIA.',
        refutation: 'Single-peakedness stabilizes *pairwise majority* (Condorcet) cycles directly without using Borda counts.',
      },
      3: {
        trapName: 'Supermajority Confusion',
        whyTempting: 'Supermajority rules reduce quick policy swings.',
        refutation: 'Black’s theorem proves *simple majority rule* yields a unique stable Condorcet winner under single-peakedness.',
      },
    },
  },
  {
    id: 'pol-221',
    number: 221,
    tier: 'Intermediate',
    subfield: SF.DEMOCRACY_LAW,
    topic: 'Pitkin: Dimensions of Political Representation',
    sourceAnchor: 'Hanna Fenichel Pitkin, The Concept of Representation (1967), Chs. 4–10',
    stem: 'In Hanna Pitkin’s classic taxonomy of political representation, how does "substantive representation" ("acting for") differ from "descriptive representation" ("standing for")?',
    options: [
      'Descriptive representation requires lawmakers to mirror demographic traits of constituents, whereas substantive representation focuses on whether representatives actively advance citizens’ interests in a manner responsive to them',
      'Descriptive representation relies exclusively on written legal contracts, whereas substantive representation requires random sortition',
      'Descriptive representation applies solely to hereditary monarchs, whereas substantive representation applies solely to judges',
      'Pitkin argues descriptive mirroring guarantees substantive policy responsiveness automatically',
    ],
    correctIndex: 0,
    correctExplanation:
      'Pitkin distinguishes *formalistic* (authorization/accountability), *symbolic* (evoking emotional unity like a flag), *descriptive* (resembling constituents statistically like a map or mirror), and *substantive* representation ("acting in the interest of the represented, in a manner responsive to them"). Note Mansbridge later argues descriptive representation helps *substantive* representation in contexts of distrust or uncrystallized interests.',
    teachingTakeaway:
      'Pitkin’s split: Descriptive = looking like voters ("standing for"); Substantive = responsively advancing voters’ interests ("acting for")—you can share demographic identity and still betray voters substantively!',
    distractorAnalysis: {
      1: {
        trapName: 'Mechanism Reversal',
        whyTempting: 'Sortition *does* aim at descriptive statistical sampling!',
        refutation: 'Exactly—sortition achieves *descriptive* mirroring, yet descriptive doesn’t rely on written contracts while substantive centers on *responsive action*.',
      },
      2: {
        trapName: 'Monarchical Misplacement',
        whyTempting: 'Kings exemplify *symbolic* representation in Pitkin.',
        refutation: 'Monarchs and flags illustrate *symbolic* "standing for," whereas statistical microcosm legislatures illustrate *descriptive* mirroring.',
      },
      3: {
        trapName: 'Identity-Guarantee Fallacy',
        whyTempting: 'Advocates argue diverse legislators serve groups better.',
        refutation: 'Pitkin warns looking like a group never *automatically* guarantees acting responsively for them—both dimensions require separate normative evaluation.',
      },
    },
  },
  {
    id: 'pol-222',
    number: 222,
    tier: 'Intermediate',
    subfield: SF.GLOBAL_HIST,
    topic: 'Global Duties: Singer vs. Pogge vs. Miller',
    sourceAnchor: 'Peter Singer (1972); Thomas Pogge (2002); David Miller (2007)',
    stem: 'Which comparison accurately captures how Peter Singer, Thomas Pogge, and David Miller ground moral obligations toward people suffering extreme poverty abroad?',
    options: [
      'Singer cites statist borders; Pogge cites divine command; Miller cites global resource dividends',
      'Singer cites an individual positive duty of impartial rescue; Pogge cites a strict negative duty to reform harmful global economic rules; Miller cites humanitarian minimums compatible with special priority for co-nationals',
      'All three agree national citizenship grants affluent citizens a moral right to ignore distant starvation',
      'Singer and Miller oppose all non-governmental charitable famine relief as paternalistic',
    ],
    correctIndex: 1,
    correctExplanation:
      'Three distinct foundations converge on alleviating extreme poverty while diverging sharply on duties and limits: *Singer* invokes positive impartial utilitarian rescue (drowning child); *Pogge* invokes negative justice duties against harmful WTO/borrowing institutions; *Miller* defends special co-national distributive priority bounded by strong basic human-rights rescue duties globally.',
    teachingTakeaway:
      'Three roads to global poverty duties: Singer (individual positive rescue), Pogge (institutional negative non-harm), Miller (humanitarian floor alongside national partiality).',
    distractorAnalysis: {
      0: {
        trapName: 'Total Thinker Scramble',
        whyTempting: 'Uses real terms from the three authors in wrong slots.',
        refutation: 'Global Resource Dividend is *Pogge’s*, statist priority is *Miller’s*, and Singer is a secular utilitarian rather than statist.',
      },
      2: {
        trapName: 'Extreme Isolationist Inversion',
        whyTempting: 'Miller defends co-national priority.',
        refutation: 'Even Miller insists meeting global basic subsistence rights is a strict *moral duty*, while Singer and Pogge demand far more.',
      },
      3: {
        trapName: 'Anti-Charity Fabrication',
        whyTempting: 'Pogge stresses structural reform over charity alone.',
        refutation: 'Singer famously urges private effective altruism donations urgently, and Miller supports international aid.',
      },
    },
  },

  // --- Advanced (Q223-Q236) ---
  {
    id: 'pol-223',
    number: 223,
    tier: 'Advanced',
    subfield: SF.CLASSICAL_REP,
    topic: 'Skinner: English Civil War Neo-Roman Pamphleteers',
    sourceAnchor: 'Quentin Skinner, Liberty before Liberalism (1998), Chs. 1–2',
    stem: 'In Quentin Skinner’s reconstruction of 17th-century English republicanism (Harrington, Milton, Nedham, Sidney), why did the mere existence of Charles I’s "Negative Voice" (royal veto) destroy Parliamentary citizens’ freedom even if never exercised?',
    options: [
      'Because royal vetoes prevented merchants from minting gold coinage independently',
      'Because living subject to another’s arbitrary discretionary veto makes an assembly dependent on royal grace—turning free citizens into structural subjects living in servitude',
      'Because English parliamentarians favored Rousseauian direct democracy abolishing all elections',
      'Because Charles I secretly repealed Magna Carta’s jury-trial clause in 1620',
    ],
    correctIndex: 1,
    correctExplanation:
      'Skinner quotes Parliamentary tracts of 1642 directly: for neo-Romans, if laws depend on the unilateral arbitrary goodwill ("Negative Voice") of a single prince who *could* block any statute at pleasure, citizens live *dependent upon another’s will*—producing slavish self-censorship and structural unfreedom even when the king nods yes.',
    teachingTakeaway:
      'Neo-Roman veto lesson: If a monarch holds unilateral veto power over your laws, *you aren’t free even when the monarch signs every bill you like!*',
    distractorAnalysis: {
      0: {
        trapName: 'Fiscal Trivia Distractor',
        whyTempting: 'Ship-money taxation triggered English Civil War disputes.',
        refutation: 'Taxation without consent mattered *specifically* as evidence of arbitrary discretionary mastery over property.',
      },
      2: {
        trapName: 'Rousseauian Anachronism',
        whyTempting: 'Both criticize unaccountable executive rule.',
        refutation: 'Harrington (*Oceana*, 1656) and Sidney strongly championed balanced *representative* bicameral senates and assemblies, a century before Rousseau.',
      },
      3: {
        trapName: 'Historical Fabrication',
        whyTempting: 'Cites real English constitutional history.',
        refutation: 'The 1642 *Negative Voice* crisis specifically centered on Charles I’s discretionary veto over Militia Ordinance legislation.',
      },
    },
  },
  {
    id: 'pol-224',
    number: 224,
    tier: 'Advanced',
    subfield: SF.CLASSICAL_REP,
    topic: 'Pettit: Depoliticizing Electoral Temptation',
    sourceAnchor: 'Philip Pettit, "Depoliticizing Democracy" (Ratio Juris, 2004) & On the People’s Terms (2012)',
    stem: 'Why does Philip Pettit defend insulating certain public decisions—such as electoral districting commissions, prosecutorial decisions, and central bank rates—inside "depoliticized" arms-length bodies?',
    options: [
      'To strip voters permanently of ultimate democratic control in favor of Platonic guardians',
      'Because elected politicians face predictable partisan conflicts of interest in self-serving rules (like gerrymandering or pre-election inflation)—so arms-length contestatory commissions reduce arbitrary partisan domination',
      'Because economic central bankers hold infallible scientific knowledge immune to public error',
      'Because depoliticized bodies automatically abolish wealth inequality without legislative taxes',
    ],
    correctIndex: 1,
    correctExplanation:
      'In "Depoliticizing Democracy," Pettit distinguishes *electoral democracy* from *contestatory republicanism*: when elected politicians draw their own voting maps or pardon political allies, they act as judges in their own cause. Delegating specific rule-bound tasks to transparent, publicly contestable arms-length bodies curbs *partisan domination* while remaining anchored to democratic statutes.',
    teachingTakeaway:
      'Pettit’s anti-gerrymandering principle: Don’t let elected officials draw their own districts or prosecute their rivals—hands-off contestatory boards *protect* democracy from partisan self-dealing!',
    distractorAnalysis: {
      0: {
        trapName: 'Epistocratic Caricature',
        whyTempting: 'Critics like John McCormick attack Pettit as overly distrustful of popular assemblies.',
        refutation: 'Pettit restricts depoliticization narrowly to self-dealing conflicts (districting, prosecution, statistical agencies) while keeping major budget/value choices firmly elected.',
      },
      2: {
        trapName: 'Technocratic Infallibility Trap',
        whyTempting: 'Technocrats claim objective economic truth.',
        refutation: 'Pettit demands strict *public contestability* and transparent parliamentary mandates over arms-length bodies precisely because they remain fallible.',
      },
      3: {
        trapName: 'Distributive Miracle Fabrication',
        whyTempting: 'Central banks influence macroeconomic inequality.',
        refutation: 'Arms-length commissions curb specific procedural domination; structural antipower still requires democratically enacted fiscal redistribution.',
      },
    },
  },
  {
    id: 'pol-225',
    number: 225,
    tier: 'Advanced',
    subfield: SF.CONTRACT_OBLIG,
    topic: 'Gauthier: Morals by Agreement vs. Rawlsian Veil',
    sourceAnchor: 'David Gauthier, Morals by Agreement (1986), Chs. 5–7',
    stem: 'How does David Gauthier’s Hobbesian "contractarianism" differ fundamentally from John Rawls’s Kantian "contractualism" regarding the starting baseline and rationality of cooperation?',
    options: [
      'Gauthier relies on a thick Veil of Ignorance masking talents, whereas Rawls lets real individuals bargain from unequal threat advantages',
      'Gauthier models actual self-interested rational maximizers bargaining without a veil (using "constrained maximization" and minimax relative concession from a Lockean proviso), whereas Rawls imposes an impartial moral veil neutralizing bargaining asymmetries',
      'Gauthier advocates abolishing private property markets entirely, whereas Rawls champions pure laissez-faire anarchy',
      'Both agree moral obligations exist objectively as Platonic intuitions independent of rational bargaining',
    ],
    correctIndex: 1,
    correctExplanation:
      'Philosophers distinguish *contractarianism* (Hobbes/Gauthier: deriving morality from purely self-interested rational bargaining over mutual advantage) from *contractualism* (Kant/Rawls/Scanlon: modeling equal moral impartiality via the Veil or mutual justifiability). Gauthier drops Rawls’s veil, relying on "constrained maximizers" honoring fair bargains ("minimax relative concession") from a Lockean no-harm baseline.',
    teachingTakeaway:
      'Contractarianism (Hobbes/Gauthier) = instrumental mutual advantage among unequal egoists; Contractualism (Kant/Rawls) = equal moral respect behind impartiality!',
    distractorAnalysis: {
      0: {
        trapName: 'Total Inversion',
        whyTempting: 'Reverses Rawls and Gauthier completely.',
        refutation: '*Rawls* uses the Veil to strip bargaining advantages; *Gauthier* explicitly rejects the veil to derive rational cooperation directly from self-interested bargainers.',
      },
      2: {
        trapName: 'Ideological Fabrication',
        whyTempting: 'Gauthier critiques free market failures (externalities).',
        refutation: 'Gauthier treats competitive markets as a "morally free zone" needing morality *only* where market failures occur—far friendlier to free-market bargaining than Rawls.',
      },
      3: {
        trapName: 'Moral Realism Transplant',
        whyTempting: 'Classical intuitionists treat duties as Platonic.',
        refutation: 'Gauthier reduces moral constraints entirely to rational bargain-choice, and Rawls treats justice as *constructed* rather than intuited Platonically.',
      },
    },
  },
  {
    id: 'pol-226',
    number: 226,
    tier: 'Advanced',
    subfield: SF.CONTRACT_OBLIG,
    topic: 'Jean Hampton: Agency vs. Alienation in Hobbes',
    sourceAnchor: 'Jean Hampton, Hobbes and the Social Contract Tradition (1986), Chs. 5–8',
    stem: 'Which famous logical flaw did Jean Hampton expose inside Thomas Hobbes’s attempt to derive absolute, irrevocable sovereignty from rational self-preservation in Leviathan?',
    options: [
      'That if rational individuals enter the covenant solely to preserve themselves—and keep the right to judge when their life is threatened—they treat the sovereign as a revocable *agent* rather than truly *alienating* judgment unconditionally, causing absolutism to collapse back toward Locke',
      'That Hobbes forgot to include religious bishops inside the Leviathan frontispiece',
      'That rational actors in the state of nature never fear violent death enough to cooperate',
      'That absolute monarchs always refuse to enforce private property contracts',
    ],
    correctIndex: 0,
    correctExplanation:
      'In her landmark game-theoretic study, Hampton distinguishes *alienation* contracts (surrendering judgment permanently) from *agency* contracts (delegating enforcement conditionally). Because Hobbes’s egoistic psychology forces each subject to remain ultimate judge over immediate threats to survival (Leviathan Ch. XXI), subjects act like Lockean principals holding revocable *agency*, destabilizing Hobbes’s intended absolutism!',
    teachingTakeaway:
      'Hampton’s razor: You can’t build unconditional *alienation* absolutism out of pure self-preserving egoists who reserve personal survival judgment!',
    distractorAnalysis: {
      1: {
        trapName: 'Frontispiece Trivia Error',
        whyTempting: 'Leviathan’s famous engraved cover mixes civil and ecclesiastical symbols.',
        refutation: 'Hampton’s critique is purely game-theoretic and rational-choice structural, not iconographic.',
      },
      2: {
        trapName: 'Motivation Reversal',
        whyTempting: 'Fear of death is Hobbes’s core premise.',
        refutation: 'Hampton grants Hobbes’s fierce fear of death—showing *that exact egoistic drive* prevents irrational unconditional self-surrender.',
      },
      3: {
        trapName: 'Empirical Fabrication',
        whyTempting: 'Absolute kings taxed harshly.',
        refutation: 'Hobbes’s sovereign actively enforces property laws precisely to secure commercial peace.',
      },
    },
  },
  {
    id: 'pol-227',
    number: 227,
    tier: 'Advanced',
    subfield: SF.LIBERTY_LIB,
    topic: 'Kukathas vs. Kymlicka: The Liberal Archipelago',
    sourceAnchor: 'Chandran Kukathas, The Liberal Archipelago (2003), Chs. 1–4',
    stem: 'How does Chandran Kukathas’s "Liberal Archipelago" radically challenge Will Kymlicka’s requirement that liberal states forbid illiberal minority groups from imposing internal restrictions on their members?',
    options: [
      'Kukathas argues freedom of association and conscience allow even deeply illiberal traditional communities to govern members internally *provided individuals hold a formal legal right of exit*—treating liberal society as an archipelago of tolerant islands without enforcing universal liberal autonomy inside every island',
      'Kukathas demands coercively assimilating all traditional religious minorities into secular public schools',
      'Kukathas defends unlimited state subsidies funding minority language rights globally',
      'Kukathas rejects freedom of conscience altogether in favor of Hobbesian religious conformity',
    ],
    correctIndex: 0,
    correctExplanation:
      'Championing pure toleration over Kymlickan autonomy, Kukathas rejects empowering the central state to police illiberal minority subcultures for internal gender or religious equality: provided nobody is physically forced to stay (strict *right of exit*), an archipelago of peaceful, mutually non-interfering associations respects conscience without cultural imperialism.',
    teachingTakeaway:
      'Kymlicka = *autonomy liberalism* (no internal illiberal restrictions); Kukathas = *toleration archipelago* (internal rules allowed if genuine right of *exit* holds)!',
    distractorAnalysis: {
      1: {
        trapName: 'Assimilationist Reversal',
        whyTempting: 'Brian Barry opposes group subsidies strongly.',
        refutation: 'Kukathas fiercely defends radical non-interference protecting diverse illiberal communities against state assimilation.',
      },
      2: {
        trapName: 'Kymlicka/Subsidy Confusion',
        whyTempting: 'Both defend minority spaces.',
        refutation: 'Unlike Kymlicka, Kukathas rejects state-granted special subsidies and official group-rights charters—wanting the state to stay minimalist and neutral.',
      },
      3: {
        trapName: 'Hobbesian Inversion',
        whyTempting: 'Kukathas writes carefully about authority.',
        refutation: 'Kukathas places freedom of *conscience* and free *exit* at the absolute summit of political morality.',
      },
    },
  },
  {
    id: 'pol-228',
    number: 228,
    tier: 'Advanced',
    subfield: SF.LIBERTY_LIB,
    topic: 'Appiah: Rooted Cosmopolitanism & Identity Scripts',
    sourceAnchor: 'Kwame Anthony Appiah, The Ethics of Identity (2005) & Cosmopolitanism (2006)',
    stem: 'In The Ethics of Identity, what twin perils does Kwame Anthony Appiah balance in his "rooted cosmopolitanism" regarding cultural preservation and personal autonomy?',
    options: [
      'Abolishing all national cultural traditions globally while enforcing uniform Esperanto schools',
      'Honoring local communal attachments and identities that nourish individual self-making ("soul making") while resisting rigid "identity scripts" that coerce individuals into performing scripted ancestral orthodoxy',
      'Treating every cultural group’s survival as morally superior to any individual member’s chosen values',
      'Replacing democratic civic participation with purely aesthetic consumer tourism',
    ],
    correctIndex: 1,
    correctExplanation:
      'Appiah rejects both rootless universal abstraction and oppressive communitarian essentialism: identities provide essential vocabularies for human "soul making," yet heavy-handed cultural preservation policies often force *scripts* ("you must behave like an authentic X") onto dissenters—requiring rooted yet autonomous cosmopolitan conversation.',
    teachingTakeaway:
      'Appiah’s tightrope: Identities enrich individual autonomy—until activist leaders or states turn helpful stories into rigid, coercive *life-scripts*!',
    distractorAnalysis: {
      0: {
        trapName: 'Rootless Universalism Error',
        whyTempting: 'Extreme cosmopolitans dismiss local attachments.',
        refutation: 'Appiah specifically coins *"rooted* cosmopolitanism" to honor thick local, familial, and national loyalties alongside universal obligations.',
      },
      2: {
        trapName: 'Strong Communitarian Swap',
        whyTempting: 'Charles Taylor elevates group cultural survival.',
        refutation: 'Appiah explicitly critiques Taylor’s Quebec policies whenever cultural survival scripts override individual self-creation.',
      },
      3: {
        trapName: 'Aesthetic Consumerism Caricature',
        whyTempting: 'Critics accuse cosmopolitanism of elitist globetrotting.',
        refutation: 'Appiah’s ethics centers on demanding global obligations toward distant human strangers ("kindness to strangers"), not tourism.',
      },
    },
  },
  {
    id: 'pol-229',
    number: 229,
    tier: 'Advanced',
    subfield: SF.DISTRIBUTIVE,
    topic: 'Arneson: Equality of Opportunity for Welfare',
    sourceAnchor: 'Richard J. Arneson, "Equality and Equal Opportunity for Welfare" (Philosophical Studies, 1989)',
    stem: 'How does Richard Arneson modify pure Equality of Welfare to rescue it from Ronald Dworkin’s "expensive tastes" objection?',
    options: [
      'By replacing equal final *outcomes* of welfare with "equal opportunity for welfare"—equalizing individuals’ initial decision-trees of life choices while holding agents responsible for subsequent unforced voluntary choices along those paths',
      'By dropping subjective welfare completely in favor of equalizing physical farm acreage',
      'By rewarding anyone who cultivates tastes for expensive champagne with proportional tax subsidies',
      'By eliminating medical care for congenital disabilities completely',
    ],
    correctIndex: 0,
    correctExplanation:
      'Simultaneously with Cohen (1989), Arneson answered Dworkin’s Part 1 critique by pivoting from *outcome* welfare equality to *opportunity* for welfare: if two agents start with equivalent expected-welfare decision trees ("effectively equivalent arrays of options") and one deliberately cultivates champagne tastes or gambles recklessly, any resulting welfare gap reflects *choice*, not unfair opportunity!',
    teachingTakeaway:
      'Arneson beats Dworkin’s expensive-taste trap neatly: Don’t equalize *final* welfare—equalize *initial opportunity for welfare* across decision-trees!',
    distractorAnalysis: {
      1: {
        trapName: 'Resourcist Collapse Error',
        whyTempting: 'Dworkin champions resources.',
        refutation: 'Arneson explicitly preserves *welfare* (ideal rational preference satisfaction) as the underlying currency inside equal *opportunity*.',
      },
      2: {
        trapName: 'Target Error',
        whyTempting: 'That’s *raw* outcome Equality of Welfare.',
        refutation: 'Arneson’s entire 1989 innovation prevents subsidizing voluntarily cultivated expensive tastes.',
      },
      3: {
        trapName: 'Disability Exclusion Myth',
        whyTempting: 'Responsibility filters sound harsh.',
        refutation: 'Congenital disability shrinks an individual’s initial opportunity tree drastically—requiring heavy upward equalization under Arneson.',
      },
    },
  },
  {
    id: 'pol-230',
    number: 230,
    tier: 'Advanced',
    subfield: SF.DISTRIBUTIVE,
    topic: 'Scheffler: Practice-Dependence Critique of Luck Egalitarianism',
    sourceAnchor: 'Samuel Scheffler, "What Is Egalitarianism?" (Philosophy & Public Affairs, 2003)',
    stem: 'What philosophical criticism does Samuel Scheffler level against luck egalitarianism when defending John Rawls against G.A. Cohen and Ronald Dworkin?',
    options: [
      'That luck egalitarianism relies on a dubious pre-political metaphysical picture assigning cosmic blame between natural luck and personal free choice—disconnected from the political ideal of citizens cooperating as moral equals',
      'That Rawls’s Theory of Justice explicitly endorsed luck egalitarian desert calculations',
      'That luck egalitarianism redistributes far too much wealth toward unemployed workers',
      'That moral philosophy should ignore distributive fairness completely in favor of libertarian anarchy',
    ],
    correctIndex: 0,
    correctExplanation:
      'In his landmark 2003 essay, Scheffler separates *Rawlsian political equality* from *luck egalitarian metaphysics*: treating equality as an individual desert-machine isolating free will from cosmic luck raises endless metaphysical free-will paradoxes and loses sight of equality as a *social and political ideal* structuring how citizens share a society together.',
    teachingTakeaway:
      'Scheffler rescues Rawls from Cohen/Dworkin: Equality is a *relational political ideal* among co-citizens, not a cosmic free-will accounting ledger!',
    distractorAnalysis: {
      1: {
        trapName: 'Rawls/Luck Conflation',
        whyTempting: 'Both use the phrase "morally arbitrary."',
        refutation: 'Scheffler proves Rawls rejects luck-egalitarianism’s choice/luck obsession explicitly in *Theory* §17 & *Justice as Fairness* §§16–20.',
      },
      2: {
        trapName: 'Direction Error',
        whyTempting: 'Libertarians accuse egalitarians of over-taxing.',
        refutation: 'Like Anderson, Scheffler warns luck egalitarianism actually leaves *neglected victims* unprotected while obsessing over responsibility.',
      },
      3: {
        trapName: 'Libertarian Inversion',
        whyTempting: 'Critiques egalitarian formulations.',
        refutation: 'Scheffler deeply defends strong Rawlsian egalitarianism against both libertarianism and luck egalitarianism.',
      },
    },
  },
  {
    id: 'pol-231',
    number: 231,
    tier: 'Advanced',
    subfield: SF.CRITICAL_MARX,
    topic: 'Althusser: Ideological State Apparatuses & Interpellation',
    sourceAnchor: 'Louis Althusser, "Ideology and Ideological State Apparatuses" (1970)',
    stem: 'How does structural Marxist Louis Althusser expand Marxist state theory through his concepts of "Ideological State Apparatuses" (ISAs) and "interpellation"?',
    options: [
      'ISAs function strictly through violent police batons rather than cultural rituals or institutions',
      'Schools, churches, families, and media reproduce capitalist relations of production largely through non-violent ideology—materialized in daily rituals that "hail" (interpellate) individuals into feeling like free autonomous subjects',
      'Interpellation empowers isolated individuals to invent private social contracts outside historical ideology',
      'Althusser claims economic class production plays zero causal role even "in the last instance"',
    ],
    correctIndex: 1,
    correctExplanation:
      'Complementing Gramsci, Althusser divides state power between the unified *Repressive State Apparatus* (police, army, courts operating primarily by violence) and plural *Ideological State Apparatuses* (schools, media, family, religion operating primarily by ideology). Ideology isn’t mere mental ideas—it lives in material practices that *interpellate* ("Hey, you there!") individuals as seemingly free, self-directing subjects.',
    teachingTakeaway:
      'Althusser’s twist on subjectivity: Schools and rituals don’t just brainwash already-formed selves—they *hail* (interpellate) you into believing you’re a free consenting consumer/citizen!',
    distractorAnalysis: {
      0: {
        trapName: 'RSA/ISA Collapse',
        whyTempting: 'All states use police eventually.',
        refutation: 'Police, prisons, and military belong to the *Repressive* State Apparatus (RSA), contrasted against plural *Ideological* State Apparatuses (ISAs).',
      },
      2: {
        trapName: 'Liberal Autonomy Inversion',
        whyTempting: 'Interpellation creates the experience of autonomous subjectivity.',
        refutation: 'For Althusser, feeling like an "autonomous individual signing contracts freely" IS itself an effect of ideological interpellation!',
      },
      3: {
        trapName: 'Post-Marxist Overstatement',
        whyTempting: 'Laclau & Mouffe later dropped economic determination.',
        refutation: 'Althusser famously maintained "determination in the last instance by the economic" (*For Marx*, 1965) alongside ISA relative autonomy.',
      },
    },
  },
  {
    id: 'pol-232',
    number: 232,
    tier: 'Advanced',
    subfield: SF.CRITICAL_MARX,
    topic: 'Habermas: Two-Track Deliberative Democracy',
    sourceAnchor: 'Jürgen Habermas, Between Facts and Norms (1992/1996), Chs. 7–8',
    stem: 'In Between Facts and Norms, how does Jürgen Habermas’s "two-track" model prevent democratic legitimacy from collapsing into either anarchic populism or isolated bureaucratic rule?',
    options: [
      'By pairing an informal, wild "weak public" (civil society, social movements, press) that discovers and frames issues with formal "strong publics" (parliaments/legislatures) that filter communicative power through legal procedures into binding administrative law',
      'By splitting parliament into an aristocratic hereditary house and a corporate technocratic chamber',
      'By banning informal social movements from influencing parliamentary policy agendas',
      'By replacing municipal elections with rotating royal governors appointed by supreme courts',
    ],
    correctIndex: 0,
    correctExplanation:
      'Adapting Nancy Fraser’s distinction between weak and strong publics, Habermas constructs a *sluice* (two-track) circuit: informal civil-society associations act as sensitive sensors spotting oppression in the lifeworld without holding legislative voting power; formal parliaments deliberate and enact binding law accountable to that public-sphere "siege."',
    teachingTakeaway:
      'Habermas’s two tracks: Informal *Weak Publics* (protest/press) spot problems freely; Formal *Strong Publics* (parliaments) turn communicative reasons into binding law!',
    distractorAnalysis: {
      1: {
        trapName: 'Bicameral Aristocracy Error',
        whyTempting: '"Two-track" sounds like two legislative chambers.',
        refutation: 'Habermas’s two tracks contrast *unstructured public sphere* vs. *formal decision-making legislature*, not upper vs. lower parliamentary houses.',
      },
      2: {
        trapName: 'Technocratic Quarantine Error',
        whyTempting: 'Legislatures often filter noise.',
        refutation: 'Habermas insists *vital democracy depends* on social movements besieging formal legislatures from the periphery.',
      },
      3: {
        trapName: 'Authoritarian Fabrication',
        whyTempting: 'Courts interpret constitutional bounds.',
        refutation: 'Habermas anchors legitimate power strictly in popular democratic self-legislation.',
      },
    },
  },
  {
    id: 'pol-233',
    number: 233,
    tier: 'Advanced',
    subfield: SF.DEMOCRACY_LAW,
    topic: 'Christiano: Public Equality Defense of Democracy',
    sourceAnchor: 'Thomas Christiano, The Constitution of Equality (2008), Chs. 3 & 6',
    stem: 'How does Thomas Christiano defend democracy as intrinsically (not merely instrumentally) required by justice in The Constitution of Equality?',
    options: [
      'Justice requires treating everyone’s fundamental interests equally *and visibly* under the principle of public equality—meaning every adult citizen must hold an equal share of public decision-making power amid persistent good-faith disagreement',
      'Democracy works purely instrumentally whenever majorities happen to produce the highest national GDP growth',
      'Unelected philosophers should exercise ultimate legislative vetoes over citizen ballots to protect public equality',
      'Public equality eliminates all need for basic constitutional speech and conscience protections',
    ],
    correctIndex: 0,
    correctExplanation:
      'Combining Rawlsian reasonable disagreement with Benthamite equal consideration, Christiano argues people don’t only need equal consideration—they need to *see publicly* that they are treated as equals ("public equality"). Because disagreement, fallibility, and cognitive bias infect any elite clique, giving each citizen an equal vote is intrinsically demanded by public equality—bounded by liberal rights guaranteeing equal status.',
    teachingTakeaway:
      'Christiano’s *Public Equality*: Because people disagree earnestly about justice, *seeing* your equal dignity respected publicly requires an equal share of democratic authority!',
    distractorAnalysis: {
      1: {
        trapName: 'Pure Instrumentalism Error',
        whyTempting: 'Epistocrats argue authority rests purely on good outcomes.',
        refutation: 'Christiano defends democracy as *intrinsically* demanded by public equality even beyond instrumental accuracy.',
      },
      2: {
        trapName: 'Epistocratic Distortion',
        whyTempting: 'Christiano engages Plato and Mill closely.',
        refutation: 'Christiano *rejects* epistocracy precisely because disenfranchising citizens openly violates public equal standing.',
      },
      3: {
        trapName: 'Majoritarian Absolutism Swap',
        whyTempting: 'Equal voting could override minority rights.',
        refutation: 'Christiano derives basic liberal rights (speech, association, conscience) from the *exact same* foundation of public equality—limiting majorities from voting away minorities’ equal standing!',
      },
    },
  },
  {
    id: 'pol-234',
    number: 234,
    tier: 'Advanced',
    subfield: SF.DEMOCRACY_LAW,
    topic: 'Meiklejohn vs. Scanlon: Democratic vs. Autonomy Free Speech',
    sourceAnchor: 'Alexander Meiklejohn, Free Speech and Its Relation to Self-Government (1948); T.M. Scanlon (1972)',
    stem: 'How does Alexander Meiklejohn’s democratic justification of free expression differ in scope from T.M. Scanlon’s 1972 listener-autonomy theory?',
    options: [
      'Meiklejohn centers protection on citizens receiving every relevant political idea needed for self-governance ("what is essential is not that everyone shall speak, but that everything worth saying shall be said"), whereas Scanlon grounds free expression broadly in every individual’s autonomous right to assess arguments for themselves across non-political life',
      'Meiklejohn defends commercial advertising absolutism while Scanlon protects only congressional floor debates',
      'Meiklejohn permits government censorship of dissenting political pamphlets while protecting pure mathematics',
      'Both deny that false political opinions deserve any constitutional protection',
    ],
    correctIndex: 0,
    correctExplanation:
      'Meiklejohn uses the New England town meeting model: democratic self-government requires protecting *public political deliberation* fully (while permitting parliamentary time-limits and even regulation of purely commercial speech), whereas Scanlon’s "Millian Principle" (1972) protects individuals broadly as autonomous rational listeners evaluating beliefs on any personal, artistic, or political topic.',
    teachingTakeaway:
      'Meiklejohn = *everything worth saying for democratic voters* (political/civic focus); Scanlon = *personal autonomous listener judgment* across all topics.',
    distractorAnalysis: {
      1: {
        trapName: 'Position Reversal',
        whyTempting: 'Swaps commercial/political boundaries.',
        refutation: 'Meiklejohn famously argued commercial radio/ads lack First Amendment immunity compared to civic speech, whereas Scanlon covers broad autonomous choice.',
      },
      2: {
        trapName: 'Political-Speech Inversion',
        whyTempting: 'Meiklejohn mentions town-meeting order.',
        refutation: 'Meiklejohn champions *absolute protection* for dissenting political ideas—requiring moderators only to preserve orderly turn-taking without viewpoint censorship.',
      },
      3: {
        trapName: 'Truth-Only Fallacy',
        whyTempting: 'Some narrow theories cover verified facts.',
        refutation: 'Both Meiklejohn and Scanlon rigorously protect false or provocative arguments from state suppression.',
      },
    },
  },
  {
    id: 'pol-235',
    number: 235,
    tier: 'Advanced',
    subfield: SF.GLOBAL_HIST,
    topic: 'Kok-Chor Tan: Cosmopolitan Justice & Patriotism',
    sourceAnchor: 'Kok-Chor Tan, Justice Without Borders (2004), Chs. 7–8',
    stem: 'How does Kok-Chor Tan reconcile impartial global cosmopolitan justice with citizens’ special patriotic duties toward their fellow compatriots?',
    options: [
      'By declaring patriotism an irrational tribal prejudice incompatible with global justice',
      'By treating egalitarian global justice as establishing the fair institutional background rules—inside which partiality toward co-nationals and loved ones remains wholly permissible, just like loving one’s own children within fair domestic property laws',
      'By rejecting global distributive justice completely whenever national sports or civic pride arises',
      'By adopting Rawls’s bounded Duty of Assistance as the upper ceiling on global fairness',
    ],
    correctIndex: 1,
    correctExplanation:
      'Using a crisp domestic analogy—parents don’t have to give strangers’ kids identical birthday gifts to respect justice, *provided* background property and tax laws treat all families fairly—Tan argues *patriotism* is morally permissible inside just *cosmopolitan* global institutions, resolving Samuel Scheffler’s tension between global equality and special loyalties.',
    teachingTakeaway:
      'Tan’s synthesis: Just as parental favoritism is fine *within* fair domestic laws, civic patriotism is fine *within* fair global cosmopolitan boundaries!',
    distractorAnalysis: {
      0: {
        trapName: 'Extreme Cosmopolitan Caricature',
        whyTempting: 'Extreme act-utilitarians reject patriotism outright.',
        refutation: 'Tan writes *Justice Without Borders* specifically to defend *patriotic partiality compatible with cosmopolitan justice*.',
      },
      2: {
        trapName: 'Statist Surrender Error',
        whyTempting: 'Miller prioritizes co-national bonds over global equality.',
        refutation: 'Tan treats *global cosmopolitan justice* as the constraining baseline limiting when national partiality becomes unjust hoarding.',
      },
      3: {
        trapName: 'Rawlsian Reduction',
        whyTempting: 'Tan engages Rawls’s *Law of Peoples* extensively.',
        refutation: 'Tan explicitly *critiques* Rawls’s rejection of a global Difference Principle, defending full global egalitarian justice.',
      },
    },
  },
  {
    id: 'pol-236',
    number: 236,
    tier: 'Advanced',
    subfield: SF.GLOBAL_HIST,
    topic: 'Bernard Boxill: Black Reparations & Inherited Unjust Enrichment',
    sourceAnchor: 'Bernard R. Boxill, "The Morality of Reparation" (Social Theory and Practice, 1972) & "A Lockean Argument for Black Reparations" (2003)',
    stem: 'How does Bernard Boxill ground moral claims for Black reparations even generations after legal emancipation without blaming living citizens personally for crimes committed by dead ancestors?',
    options: [
      'By arguing living descendants inherit *ongoing stolen property / unjust enrichment* and continuing racial discrimination—creating an institutional duty to return wrongly held wealth and repair present harm rather than imposing personal moral guilt on living citizens',
      'By claiming every living citizen bears collective metaphysical blood guilt for 18th-century ancestors',
      'By relying exclusively on forward-looking utilitarian efficiency without referencing historical theft',
      'By accepting Robert Nozick’s claim that passing generations extinguish historical rectification claims',
    ],
    correctIndex: 0,
    correctExplanation:
      'Boxill separates *blameworthy guilt* (requiring personal wrongdoing) from *liability to return stolen property / repair* (using an analogy of a stolen bicycle passed unknowingly to an innocent grandchild): even an innocent recipient holds no valid title to inherited proceeds of unrectified theft—especially when compounded by Jim Crow and ongoing racial discrimination.',
    teachingTakeaway:
      'Boxill’s stolen-bicycle principle: You don’t have to be personally guilty of stealing Great-Grandpa’s bike to lack rightful claim to keep stolen inheritance!',
    distractorAnalysis: {
      1: {
        trapName: 'Collective Blood-Guilt Strawman',
        whyTempting: 'Critics routinely attack reparations as blaming living people for ancestors’ sins.',
        refutation: 'Boxill *explicitly separates* personal moral blameworthiness from restitution of unrectified unjust enrichment.',
      },
      2: {
        trapName: 'Pure Forward-Looking Swap',
        whyTempting: 'Utilitarians and some constructive views downplay backward-looking property claims.',
        refutation: 'Boxill builds an explicitly *Lockean historical-rectification* argument anchored in unjust deprivation and inheritance.',
      },
      3: {
        trapName: 'Nozick Misrepresentation',
        whyTempting: 'Waldron (not Nozick!) defended Supersession.',
        refutation: 'Nozick’s *Principle of Rectification* actually mandates rectifying past injustice—Boxill applies Lockean/Nozickian title justice powerfully for reparations.',
      },
    },
  },

  // --- Expert (Q237-Q250) ---
  {
    id: 'pol-237',
    number: 237,
    tier: 'Expert',
    subfield: SF.CLASSICAL_REP,
    topic: 'McCormick: Machiavellian Democracy Critique of Pettit',
    sourceAnchor: 'John P. McCormick, Machiavellian Democracy (2011), Chs. 1 & 6',
    stem: 'What sharp class-based critique does John McCormick direct against Philip Pettit’s and Quentin Skinner’s Cambridge-school neo-republicanism?',
    options: [
      'That neo-republicans champion radical working-class tribunician vetoes excessively over senatorial deliberation',
      'That by smoothing away Machiavelli’s sharp class antagonism and elevating unelected courts and contestatory panels over plebeian-exclusive veto assemblies, neo-republicans revive aristocratic Roman senator-worship vulnerable to wealth oligarchy',
      'That Machiavelli secretly endorsed Hobbesian hereditary absolutism in the Discourses',
      'That neo-republicans reject constitutional rule of law completely in favor of pure populist riots',
    ],
    correctIndex: 1,
    correctExplanation:
      'In *Machiavellian Democracy*, McCormick accuses Skinner and Pettit of domesticating Machiavelli into polite patrician neo-Romanism: Machiavelli distrusted senatorial/judicial elites (who desire to dominate!) and defended class-specific *plebeian* institutions (Roman Tribunes excluding aristocrats, popular impeachment trials, sortitioned People’s Tribunate) to check wealthy oligarchy directly.',
    teachingTakeaway:
      'McCormick’s radical recovery of Machiavelli: Don’t hand checks to elite judges (Pettit)—revive *class-specific plebeian tribunes* excluding the ultra-rich!',
    distractorAnalysis: {
      0: {
        trapName: 'Position Swap',
        whyTempting: 'Mentions McCormick’s exact favored reform (plebeian tribunician vetoes).',
        refutation: 'McCormick *proposes* plebeian vetoes *against* Pettit’s preference for non-class-specific courts and commissions.',
      },
      2: {
        trapName: 'Absolutist Misread',
        whyTempting: 'The Prince advises monarchs.',
        refutation: 'McCormick reads Machiavelli as a fiercely anti-oligarchic radical *republican democrat*.',
      },
      3: {
        trapName: 'Mob-Rule Fabrication',
        whyTempting: 'Populism gets linked to mob chaos.',
        refutation: 'McCormick designs strictly *constitutional* plebeian institutions (like a 51-citizen sortition Tribunate excluding top-10% wealth).',
      },
    },
  },
  {
    id: 'pol-238',
    number: 238,
    tier: 'Expert',
    subfield: SF.CLASSICAL_REP,
    topic: 'Urbinati: Diarchy of Will and Opinion in Representative Democracy',
    sourceAnchor: 'Nadia Urbinati, Representative Democracy (2006) & Democracy Disfigured (2014)',
    stem: 'Why does Nadia Urbinati reject both populist plebiscitarianism and "epistemic/lottocratic" shortcuts in favor of party-mediated representative democracy?',
    options: [
      'Because modern voters prefer hereditary aristocracy over competitive political debates',
      'Because representation unites a temporal "diarchy" of *will* (ballot decisions) and *opinion* (public advocacy and ideological contestation), giving citizens reflexive distance to revise preferences across time rather than passive acclamation or expert sorting',
      'Because representative elections eliminate political ideology completely in favor of neutral administration',
      'Because Rousseau’s Social Contract proved representative legislatures preserve direct sovereignty',
    ],
    correctIndex: 1,
    correctExplanation:
      'Challenging Rousseau’s claim that representation equals slavery, Urbinati shows *representation* isn’t a mere second-best concession to large population size—it creates a creative "diarchy" linking formal *will* (voting) with ongoing *opinion* (parties, advocacy, press), enabling reflective temporal judgment that plebiscites ("yes/no acclamation") and isolated lottocratic juries strip away.',
    teachingTakeaway:
      'Urbinati’s rehabilitation of representation: It’s not a compromise for big countries—its *Will + Opinion diarchy* keeps democratic judgment dynamic and self-revising!',
    distractorAnalysis: {
      0: {
        trapName: 'Elitist Distortion',
        whyTempting: 'Urbinati critiques populism fiercely.',
        refutation: 'Urbinati champions robust partisan citizen mobilization and inclusive representative democracy, never aristocracy.',
      },
      2: {
        trapName: 'Technocratic Collapse',
        whyTempting: 'Rejects populist polarization.',
        refutation: 'Urbinati defends partisan ideology ("partisanship is essential to representation") explicitly against technocratic "unpolitical" models.',
      },
      3: {
        trapName: 'Rousseauian Inversion',
        whyTempting: 'Both appear in representation debates.',
        refutation: 'Rousseau famously *condemned* parliamentary representation as slavery (SC III.15); Urbinati writes specifically to refute Rousseau’s verdict.',
      },
    },
  },
  {
    id: 'pol-239',
    number: 239,
    tier: 'Expert',
    subfield: SF.CONTRACT_OBLIG,
    topic: 'Waldron: "Special Tie" Natural Duty Reply to Simmons',
    sourceAnchor: 'Jeremy Waldron, "Special Ties and Natural Duties" (Philosophy & Public Affairs, 1993)',
    stem: 'How does Jeremy Waldron construct a Kantian-Rawlsian "special tie" natural-duty theory to meet A. John Simmons’s particularity objection without relying on voluntary consent?',
    options: [
      'By claiming citizens owe absolute obedience to *every* state worldwide simultaneously regardless of geographic distance',
      'By arguing a universal natural duty of justice becomes *locally particularized* toward a specific range-limited state whenever one’s territorial proximity creates unavoidable risk of conflict with neighbors that only that local state effectively coordinates peacefully',
      'By proving Locke’s highway-travel tacit consent binds impoverished residents unconditionally',
      'By conceding philosophical anarchism holds across all constitutional democracies',
    ],
    correctIndex: 1,
    correctExplanation:
      'Drawing on Kant’s *Metaphysics of Morals* postulate of public right (individuals sharing close proximity *must* enter a common rightful jurisdiction to avoid inevitable boundary violence), Waldron argues an impartial natural duty of justice *selects* the specific territorial state exercising effective fair administration over one’s neighborhood ("range-limited institutions")—meeting particularity non-voluntarily.',
    teachingTakeaway:
      'Waldron’s Kantian reply to Simmons: Why *this* state specifically? Because I happen to live next door to *these* neighbors, and peaceful rights require one shared local referee!',
    distractorAnalysis: {
      0: {
        trapName: 'Particularity Failure Attribution',
        whyTempting: 'Simmons accuses natural-duty theories of failing particularity.',
        refutation: 'Waldron designed the "range-limited territorial proximity" account specifically to fix that universalist flaw.',
      },
      2: {
        trapName: 'Voluntarist Relapse',
        whyTempting: 'Uses territorial location.',
        refutation: 'Waldron makes clear territorial residence triggers a *non-voluntary Kantian duty*, not fictional tacit consent.',
      },
      3: {
        trapName: 'Anarchist Surrender',
        whyTempting: 'Simmons challenges Waldron sharply in 2001.',
        refutation: 'Waldron actively *defends* particularized natural political obligation against Simmons.',
      },
    },
  },
  {
    id: 'pol-240',
    number: 240,
    tier: 'Expert',
    subfield: SF.CONTRACT_OBLIG,
    topic: 'Shelby: Political Obligation in "Dark Ghettos"',
    sourceAnchor: 'Tommie Shelby, "Justice, Deviance, and the Dark Ghetto" (2007) & Dark Ghettos (2016)',
    stem: 'In Dark Ghettos (2016), what sharp non-ideal distinction does Tommie Shelby draw regarding civic obligations owed by residents subjected to systemic urban racial and economic injustice?',
    options: [
      'Because basic institutions systematically fail fair reciprocity toward ghetto residents, residents lose civic duties of fair play toward unjust state schemes (such as obeying minor regulatory/tax infractions)—while retaining basic *natural moral duties* against murdering, assaulting, or exploiting vulnerable neighbors',
      'Severe structural injustice absolves residents of all moral constraints whatsoever, permitting violence against peers',
      'Rawlsian civic obedience binds impoverished oppressed residents unconditionally because elections remain nominally legal',
      'Only violent armed revolution qualifies as morally permissible under systemic racial poverty',
    ],
    correctIndex: 0,
    correctExplanation:
      'Deploying Rawls’s own reciprocity distinction between *civic/fair-play obligations* (conditioned on a reasonably just basic structure!) and universal *natural moral duties* (binding unconditionally regardless of institutional justice), Shelby argues severely disadvantaged residents lack civic obligation to cooperate loyally with unjust tax/welfare or petty laws—yet remain bound by natural duties of mutual respect and solidarity toward neighbors.',
    teachingTakeaway:
      'Shelby’s surgical non-ideal move: Systemic injustice cancels *civic fair-play obligations* to an unfair state, *never* universal *natural moral duties* toward fellow humans!',
    distractorAnalysis: {
      1: {
        trapName: 'Amoral Hobbesian Caricature',
        whyTempting: 'Denying political obligation sounds like anything goes.',
        refutation: 'Shelby strongly condemns violent predatory crime and exploitation *specifically* using unconditional natural duties of humanity.',
      },
      2: {
        trapName: 'Ideal-Theory Rigorism Error',
        whyTempting: 'Nominal voting rights exist.',
        refutation: 'Shelby proves Rawlsian reciprocity requires substantive fair equality of opportunity and social minimum—absent under systemic ghetto segregation.',
      },
      3: {
        trapName: 'Revolutionary Monism Error',
        whyTempting: 'Non-ideal critiques challenge peaceful reform.',
        refutation: 'Shelby advocates political solidarity, principled non-cooperation, and structural reform grounded in self-respect rather than mandating violent uprising.',
      },
    },
  },
  {
    id: 'pol-241',
    number: 241,
    tier: 'Expert',
    subfield: SF.LIBERTY_LIB,
    topic: 'Gaus: Convergent Public Reason vs. Rawlsian Consensus',
    sourceAnchor: 'Gerald Gaus, The Order of Public Reason (2011), Chs. 5–7',
    stem: 'How does Gerald Gaus’s "convergent justification" model revise John Rawls’s "shared public reason" model of political legitimacy?',
    options: [
      'Gaus bans citizens from relying on religious reasons privately when voting in elections',
      'Gaus argues citizens do not need to share identical public political reasons (consensus); a rule is justified so long as each reasonable citizen possesses *their own distinct sufficient doctrinal reasons* ("Member of the Public" perspective) to endorse the same coercive rule over no rule',
      'Gaus replaces constitutional democracy completely with Nozickian private defense agencies',
      'Gaus requires unanimous agreement on a single utilitarian moral calculus prior to legislation',
    ],
    correctIndex: 1,
    correctExplanation:
      'Contrasting *consensus justification* (Rawls/Habermas: everyone must endorse law X for the *same shared public reason R*) with *convergence justification*, Gaus shows Citizen A can endorse a free-market or welfare rule for Christian stewardship reasons while Citizen B endorses that exact rule for Millian utility reasons—preserving respect without forcing artificial shared public vocabulary.',
    teachingTakeaway:
      'Rawls = *Consensus* (we both affirm law L for shared reason R); Gaus = *Convergence* (we both affirm law L, you via R1 and I via R2!).',
    distractorAnalysis: {
      0: {
        trapName: 'Rawlsian Over-Restriction Swap',
        whyTempting: 'Rawls restricts comprehensive appeals without the proviso.',
        refutation: 'Gaus *liberates* citizens to use their diverse comprehensive reasons directly inside justification via convergence!',
      },
      2: {
        trapName: 'Anarcho-Capitalist Misread',
        whyTempting: 'Gaus leans classical liberal / market-friendly.',
        refutation: 'Gaus defends bounded constitutional public governance ("the Open Society") rather than private defense agency anarchism.',
      },
      3: {
        trapName: 'Monist Fabrication',
        whyTempting: 'Unanimity occurs in public-choice liberalisms (Buchanan).',
        refutation: 'Gaus rejects single-calculus utilitarian unanimity fiercely in favor of deeply pluralized diverse evaluative standards.',
      },
    },
  },
  {
    id: 'pol-242',
    number: 242,
    tier: 'Expert',
    subfield: SF.LIBERTY_LIB,
    topic: 'Quong vs. Wall: Internal vs. External Political Liberalism',
    sourceAnchor: 'Jonathan Quong, Liberalism Without Perfection (2011); Steven Wall, Liberalism, Perfectionism and Restraint (1998)',
    stem: 'What fierce meta-theoretical debate divides "internal" political liberals (Jonathan Quong) from "perfectionist" critics (Steven Wall) regarding Rawls’s "burdens of judgment"?',
    options: [
      'Wall points out an alleged asymmetry—why do burdens of judgment disqualify controversial religious views about the good life from justifying coercion, yet NOT disqualify equally controversial liberal *justice* views (like the Difference Principle)? Quong replies by grounding political liberalism *internally* inside an idealized constituency already committed to free and equal citizens',
      'Quong rejects free speech protections entirely, whereas Wall endorses Hobbesian state censorship',
      'Both agree the burdens of judgment undermine *all* principles of distributive taxation equally',
      'Wall defends Rawlsian neutrality unconditionally against Raz’s perfectionism',
    ],
    correctIndex: 0,
    correctExplanation:
      'The famous "Asymmetry Objection" (Wall, Raz, Sandel) asks why Rawls treats disputes over *the good* (religion/meaning) as barred by burdens of judgment while letting contested liberal theories of *justice* coerce dissenters. In *Liberalism Without Perfection*, Quong bites the bullet via the *internal conception*: political liberalism stops trying to persuade *unreasonable* outsiders, addressing only citizens already affirming free and equal citizenship.',
    teachingTakeaway:
      'Asymmetry Objection (Wall): We disagree about justice *just as fiercely* as about God! Quong’s Internal Reply: Political liberalism aims at fair terms *among committed liberal-democratic citizens*, not converting anti-liberals!',
    distractorAnalysis: {
      1: {
        trapName: 'Absolutist Fabrication',
        whyTempting: 'Both debate coercion limits.',
        refutation: 'Both Quong and Wall are staunch contemporary liberals championing speech, conscience, and constitutional rights.',
      },
      2: {
        trapName: 'Tax-Skeptic Overreach',
        whyTempting: 'Gaus restricts state redistribution via convergence.',
        refutation: 'Quong warmly defends robust egalitarian redistribution inside political liberalism, while Wall defends liberal perfectionism.',
      },
      3: {
        trapName: 'Position Reversal',
        whyTempting: 'Mentions Raz and Wall together.',
        refutation: 'Steven Wall is one of the foremost contemporary *critics* of Rawlsian neutrality and defenders of *perfectionism* alongside Joseph Raz!',
      },
    },
  },
  {
    id: 'pol-243',
    number: 243,
    tier: 'Expert',
    subfield: SF.DISTRIBUTIVE,
    topic: 'Van Parijs: Employment Rents & Highest Sustainable UBI',
    sourceAnchor: 'Philippe Van Parijs, Real Freedom for All (1995), Ch. 4',
    stem: 'Why does Philippe Van Parijs argue that taxing scarce high-paying "job rents" to fund an unconditional Universal Basic Income (even for voluntary surfers) satisfies *neutral liberal equality* rather than unfairly exploiting hardworking laborers?',
    options: [
      'Because Van Parijs assumes every human worker dislikes leisure completely and works solely for status',
      'Because in non-clearing job markets, privileged jobs carry huge unearned scarcity rents ("employment rents") over and above market-clearing wages—meaning non-workers involuntarily lose equal access to a shared scarce asset whose market value belongs equally to all',
      'Because Van Parijs advocates confiscating 100% of post-tax wages until surfers earn higher incomes than surgeons',
      'Because surfers contribute direct unpaid environmental stewardship legally equivalent to medical labor',
    ],
    correctIndex: 1,
    correctExplanation:
      'In his famous Dworkin-inspired "Crazy vs. Lazy" reply (Ch. 4), Van Parijs shows that unlike an uninhabited desert island where Dworkin tells Lazy he has zero claim on Crazy’s harvest, modern economies suffer involuntary unemployment and scarce desirable jobs paying huge *employment rents* (difference between actual wage and lowest wage someone else would accept for that job). Taxing that unearned scarcity rent funds UBI fairly!',
    teachingTakeaway:
      'Van Parijs’s secret weapon for the "Why pay Malibu surfers?" objection: Good jobs are *scarce monopolized assets* carrying huge unearned scarcity rents!',
    distractorAnalysis: {
      0: {
        trapName: 'Psychological Fabrication',
        whyTempting: 'Work ethos varies widely.',
        refutation: 'Van Parijs explicitly builds his argument *granting* people differ sharply in preference for leisure vs. income ("Crazy vs. Lazy").',
      },
      2: {
        trapName: 'Total Leveling Overstatement',
        whyTempting: 'Sounds extreme.',
        refutation: 'Van Parijs maximizes the *highest sustainable* basic income—so punitive 100% tax rates destroying tax revenue actually *lower* sustainable UBI and are rejected!',
      },
      3: {
        trapName: 'Civic-Contribution Relapse',
        whyTempting: 'Anthony Atkinson proposed a "participation income" requiring volunteer/care work.',
        refutation: 'Van Parijs insists UBI must remain *strictly unconditional*, resting on fair distribution of external natural and *job-asset* scarcity rather than disguised workfare.',
      },
    },
  },
  {
    id: 'pol-244',
    number: 244,
    tier: 'Expert',
    subfield: SF.DISTRIBUTIVE,
    topic: 'Sen: Broadening Arrow’s Informational Base',
    sourceAnchor: 'Amartya Sen, Collective Choice and Social Welfare (1970/2017) & The Idea of Justice (2009)',
    stem: 'How does Amartya Sen demonstrate that Arrow’s Impossibility Theorem loses its pessimistic anti-democratic sting once we broaden Arrow’s "informational base"?',
    options: [
      'By showing Arrow’s theorem depends strictly on starving social choice of *interpersonal comparisons* (comparing how intensely A suffers starvation vs. B loses luxury) and non-utility capability facts—and dissolves once even partial interpersonal well-being comparisons enter',
      'By proving that Arrow secretly assumed voters were irrational animals lacking transitive personal preferences',
      'By demonstrating that replacing majority rule with random coin flips satisfies IIA and Pareto simultaneously',
      'By defending Riker’s conclusion that democratic public policy can never reflect coherent social values',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Collective Choice and Social Welfare* (and his 1998 Nobel lecture), Sen tracks *why* Arrow proved impossibility: Arrow’s axioms ban all cardinal utility and interpersonal comparisons—forcing social choice to rely purely on ordinal rankings ("A beats B"). The instant even partial *interpersonal comparability* (e.g., Rawlsian maximin over primary goods or Senian capabilities) enters, consistent non-dictatorial social choice rules abound!',
    teachingTakeaway:
      'Sen’s informational-basis breakthrough: Arrow didn’t kill justice or democracy—he proved *bare ordinal preferences without interpersonal comparisons* are too starved to choose fairly!',
    distractorAnalysis: {
      1: {
        trapName: 'Rationality Assumption Error',
        whyTempting: 'Cycles look irrational.',
        refutation: 'Arrow explicitly *assumes* every single individual has completely rational, transitive personal preference rankings.',
      },
      2: {
        trapName: 'Coin-Flip Fallacy',
        whyTempting: 'Randomizing resolves ties.',
        refutation: 'Random coin flips violate *Weak Pareto* whenever everyone prefers A to B!',
      },
      3: {
        trapName: 'Riker Attribution Error',
        whyTempting: 'Riker draws pessimistic anti-populist lessons from Arrow.',
        refutation: 'Sen *refutes* Riker’s pessimism directly by enriching social choice beyond bare ordinal preferences.',
      },
    },
  },
  {
    id: 'pol-245',
    number: 245,
    tier: 'Expert',
    subfield: SF.CRITICAL_MARX,
    topic: 'Laclau & Mouffe: Anti-Essentialist Hegemony',
    sourceAnchor: 'Ernesto Laclau & Chantal Mouffe, Hegemony and Socialist Strategy (1985), Chs. 2–3',
    stem: 'In Hegemony and Socialist Strategy (1985), what radical break do Ernesto Laclau and Chantal Mouffe make with orthodox Marxism—transforming Gramsci’s concept of hegemony?',
    options: [
      'They argue economic production alone guarantees the industrial proletariat’s inevitable revolutionary triumph without cultural struggle',
      'They reject economic determinism and any pre-given "privileged historical class subject," viewing social identities as discursively articulated around empty signifiers through contingent political "chains of equivalence"',
      'They abandon radical egalitarianism entirely in favor of Friedrich Hayek’s spontaneous market order',
      'They insist Hegel’s Absolute Spirit predetermines revolutionary victory independently of human discourse',
    ],
    correctIndex: 1,
    correctExplanation:
      'Developing *post-Marxist* discourse theory, Laclau and Mouffe drop Marx’s base-superstructure determinism and Gramsci’s lingering assumption that a fundamental economic class sits at the center of every hegemonic bloc. Instead, political hegemony constructs collective subjects ("the people") contingently by linking diverse democratic struggles (feminist, anti-racist, ecological, labor) into *chains of equivalence*.',
    teachingTakeaway:
      'Laclau & Mouffe radicalize Gramsci past economic class: Political subjects aren’t sitting ready in factories—they’re forged through contingent *discursive chains of equivalence*!',
    distractorAnalysis: {
      0: {
        trapName: 'Orthodox Second-International Trap',
        whyTempting: 'Mentions Gramsci’s foil (economism).',
        refutation: 'Laclau & Mouffe explicitly dismantle economistic historical inevitability as exhausted determinism.',
      },
      2: {
        trapName: 'Neoliberal Swap',
        whyTempting: 'Both reject central economic planning.',
        refutation: 'Laclau & Mouffe advocate *radical plural democracy* extending socialist equality across all power relations against neoliberal capitalism.',
      },
      3: {
        trapName: 'Hegelian Determinism Error',
        whyTempting: 'Dialectics invokes historical necessity.',
        refutation: 'Post-structuralist contingency and non-closure sit at the core of Laclau & Mouffe’s break with Hegelian teleology.',
      },
    },
  },
  {
    id: 'pol-246',
    number: 246,
    tier: 'Expert',
    subfield: SF.CRITICAL_MARX,
    topic: 'Wendy Brown: Neoliberal Rationality & "Undoing the Demos"',
    sourceAnchor: 'Wendy Brown, Undoing the Demos: Neoliberalism’s Stealth Revolution (2015), Chs. 1–3',
    stem: 'Extending Michel Foucault’s Birth of Biopolitics lectures, why does Wendy Brown argue neoliberalism threatens democratic sovereignty even deeper than classical market deregulation?',
    options: [
      'Because neoliberalism merely lowers corporate marginal tax rates while leaving democratic political citizenship ideals untouched',
      'Because neoliberalism enforces Marxist central labor planning over democratic university campuses',
      'Because neoliberal rationality economizes every non-economic sphere—remaking citizens from civic *homo politicus* deliberating shared public goods into entrepreneurial *homo oeconomicus* human-capital portfolios competing for investor value',
      'Because Foucault proved neoliberal economists opposed all private property contracts',
    ],
    correctIndex: 2,
    correctExplanation:
      'Following Foucault’s diagnosis of Ordoliberalism and Chicago School human-capital theory, Brown shows neoliberalism isn’t mere laissez-faire deregulation—it actively deploys state power and metricized governance ("benchmarking," "best practices," tuition debt) to extinguish *homo politicus* altogether, converting democratic equality and public deliberation into competitive market metrics.',
    teachingTakeaway:
      'Brown’s Foucaultian insight: Neoliberalism doesn’t just shrink the state—it turns *every citizen and university* into a mini-corporation managing "human capital," erasing *homo politicus*!',
    distractorAnalysis: {
      0: {
        trapName: 'Shallow-Policy Reduction',
        whyTempting: 'Ordinary debates treat neoliberalism simply as tax cuts + privatization.',
        refutation: 'Brown specifically emphasizes neoliberalism as a normative *political rationality* reshaping subjectivity beyond tax policy.',
      },
      1: {
        trapName: 'Ideological Opposite Error',
        whyTempting: 'Mentions universities.',
        refutation: 'Brown critiques *corporate metrics and privatization* inside public higher education, not Marxist planning.',
      },
      3: {
        trapName: 'Absurd Reversal',
        whyTempting: 'Foucault analyzes neoliberalism carefully.',
        refutation: 'Neoliberals place competitive enterprise and property contracts at the center of social life.',
      },
    },
  },
  {
    id: 'pol-247',
    number: 247,
    tier: 'Expert',
    subfield: SF.DEMOCRACY_LAW,
    topic: 'Goodin & Spiekermann: Epistemic Solidarity & Correlation',
    sourceAnchor: 'Robert E. Goodin & Kai Spiekermann, An Epistemic Theory of Democracy (2018), Chs. 3–6',
    stem: 'How do Robert Goodin and Kai Spiekermann rescue Condorcet-based epistemic democracy from the objection that mass voters aren’t statistically independent because they listen to shared media and opinion leaders?',
    options: [
      'By demonstrating that under hierarchical or "conditional independence" models (where voters evaluate common background evidence independently given a shared signal or opinion-leader clue), moderate pluralism still outperforms individual experts—whereas blind echo-chamber deference shrinks effective group size toward the leader count',
      'By proving modern voters never consult newspapers, social media, or partisan endorsements before voting',
      'By arguing correlation automatically pushes below-0.5 biased majorities back above 90% accuracy',
      'By abolishing public journalism completely prior to national elections',
    ],
    correctIndex: 0,
    correctExplanation:
      'Relaxing Condorcet’s unrealistic "zero communication" assumption, Goodin & Spiekermann mathematically separate *beneficial common evidence* (conditional independence—when voters still weigh varied local evidence alongside shared facts) from *toxic pure copying* ("epistemic free-riding" on one pundit, which reduces 10 million voters to N=1!). Diverse multi-channel media preserves epistemic strength.',
    teachingTakeaway:
      'Goodin & Spiekermann’s Condorcet update: Reading shared news doesn’t ruin Condorcet *if* you judge independently—only blind herd *copying* reduces a million voters down to one loud pundit!',
    distractorAnalysis: {
      1: {
        trapName: 'Empirical Absurdity',
        whyTempting: 'Old Condorcet models banned communication.',
        refutation: 'Goodin & Spiekermann explicitly build realistic *post-communication, media-rich* formal models.',
      },
      2: {
        trapName: 'Math Inversion',
        whyTempting: 'Correlation amplifies group patterns.',
        refutation: 'Correlation among *sub-0.5* biased followers only locks in error faster without statistical cancellation!',
      },
      3: {
        trapName: 'Anti-Press Fabrication',
        whyTempting: 'Echo chambers pose epistemic threats.',
        refutation: 'Goodin & Spiekermann champion *diverse independent journalism* and deliberative civic education rather than banning press.',
      },
    },
  },
  {
    id: 'pol-248',
    number: 248,
    tier: 'Expert',
    subfield: SF.DEMOCRACY_LAW,
    topic: 'Cordelli: The Privatized State & Kantian Public Authority',
    sourceAnchor: 'Chiara Cordelli, The Privatized State (2020), Chs. 1–4',
    stem: 'Using Kantian public-right philosophy, why does Chiara Cordelli argue that even *efficient, high-quality* outsourcing of core state functions (prisons, welfare determination, warfare) to private for-profit corporations is intrinsically illegitimate?',
    options: [
      'Because private contractors legally violate Locke’s spoilage proviso whenever making quarterly stock dividends',
      'Because private actors exercise unilateral subjective discretion in enforcing coercion and distributing rights—reproducing a Kantian "state of nature" of private domination rather than an *omnilateral* public authority acting in everyone’s name',
      'Because empirical studies unanimously prove public bureaucracies operate at lower fiscal cost than contractors',
      'Because private companies fail to pay social-connection taxes under Young’s liability model',
    ],
    correctIndex: 1,
    correctExplanation:
      'Extending Kant’s Doctrine of Right (where private unilateral enforcement lacks legitimacy until unified into an *omnilateral* public will) and Pettit’s non-domination, Cordelli argues private contractors guided by shareholder duty and corporate discretion cannot validly stand *in the public’s shoes* when adjudicating coercive confinement, welfare eligibility, or lethal force—even if their technical efficiency matches state bureaucrats.',
    teachingTakeaway:
      'Cordelli’s Kantian anti-privatization rule: Even an ultra-efficient private prison lacks legitimacy because coercive public law requires *omnilateral public authorship*, not private unilateral profit-mandates!',
    distractorAnalysis: {
      0: {
        trapName: 'Lockean Non-Sequitur',
        whyTempting: 'Lockean money overcomes spoilage.',
        refutation: 'Cordelli’s framework is explicitly *Kantian public right* (*omnilateral vs. unilateral* will), not Lockean spoilage.',
      },
      2: {
        trapName: 'Instrumental Efficiency Collapse',
        whyTempting: 'Anti-privatization campaigns cite cost/abuse scandals.',
        refutation: 'Cordelli’s philosophical breakthrough is proving privatization fails *non-instrumentally on legitimacy grounds* even when private firms perform efficiently!',
      },
      3: {
        trapName: 'Young/Liability Mixup',
        whyTempting: 'Uses contemporary social philosophy language.',
        refutation: 'Cordelli anchors *The Privatized State* in Kant’s *Metaphysics of Morals*, Hobbes, and democratic fiduciary accountability.',
      },
    },
  },
  {
    id: 'pol-249',
    number: 249,
    tier: 'Expert',
    subfield: SF.GLOBAL_HIST,
    topic: 'Lea Ypi: Statist Cosmopolitanism & Avant-Garde Agency',
    sourceAnchor: 'Lea Ypi, Global Justice and Avant-Garde Political Agency (2012)',
    stem: 'How does Lea Ypi’s "statist cosmopolitanism" resolve the impasse between cosmopolitan moral ideals and the absence of democratic institutions above the nation-state?',
    options: [
      'By treating domestic democratic states not as final walls against global equality, but as vital institutional vehicles ("avant-garde political agents") through which mobilized citizens transform global rules from below toward cosmopolitan justice',
      'By advising cosmopolitans to boycott domestic national elections until a world government forms first',
      'By accepting Thomas Nagel’s thesis that socioeconomic egalitarian duties stop permanently at sovereign borders',
      'By abolishing labor unions and transnational NGOs in favor of corporate sovereign city-states',
    ],
    correctIndex: 0,
    correctExplanation:
      'Refusing the sterile binary between utopian world-state cosmopolitans (lacking real political agency) and conservative statists (treating borders as permanent moral limits), Ypi argues domestic democratic states currently possess the institutional capacity and citizen solidarity to act as progressive *avant-garde agents* pushing global trade, tax, and migration treaties toward cosmopolitan justice.',
    teachingTakeaway:
      'Ypi’s "Statist Cosmopolitanism": Don’t abandon the nation-state as an enemy of global justice—mobilize democratic states as the practical *political engines* building cosmopolitan fairness!',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Electoral Withdrawal Error',
        whyTempting: 'Radical cosmopolitans distrust state boundaries.',
        refutation: 'Ypi *centers* active domestic political engagement inside existing state democracies as the necessary path to global change.',
      },
      2: {
        trapName: 'Nagelian Assimilation',
        whyTempting: 'Uses the word "statist" in the label.',
        refutation: 'Unlike Nagel’s *normative* statism limiting justice inside borders, Ypi’s *instrumental/agential* statism defends full cosmopolitan justice globally.',
      },
      3: {
        trapName: 'Corporate-Enclave Fabrication',
        whyTempting: 'Charter cities appear in libertarian debates.',
        refutation: 'Ypi writes from a Left-Kantian/critical theory tradition championing democratic social movements and unions.',
      },
    },
  },
  {
    id: 'pol-250',
    number: 250,
    tier: 'Expert',
    subfield: SF.GLOBAL_HIST,
    topic: 'Grand Synthesis: Sovereign Legitimacy, Freedom & Global Justice',
    sourceAnchor: 'Synthesis: Plato, Hobbes, Rawls, Pettit, Habermas, Parfit, Pogge & Mills',
    stem: 'Which overarching analytical synthesis accurately maps how contemporary political philosophy differentiates *legitimacy*, *freedom*, *distributive metric*, and *global scope* across rival traditions?',
    options: [
      'Legitimacy reduces universally to Humean utility; freedom everywhere means MacCallum’s non-interference; distributive justice requires strict outcome leveling; global scope stops at Nagel’s borders',
      'Classical/Civic traditions anchor freedom in non-domination and institutional contestation (Skinner/Pettit/Machiavelli); Liberal/Discourse theories divide over freestanding public reason vs. communicative co-originality (Rawls/Habermas/Mouffe); Egalitarianism splits across luck, relational dignity, and absolute priority (Cohen/Anderson/Parfit); and Non-Ideal/Cosmopolitan theory exposes racial, gendered, and global institutional harms beyond closed borders (Mills/Pateman/Pogge/Táíwò)',
      'Hobbes, Locke, Rousseau, and Rawls defend identical indivisible absolute sovereignty while rejecting both private property and international federalism',
      'Arrow’s Impossibility Theorem proves epistemic proceduralism, deliberative systems, and capabilities metrics are mathematically contradictory',
    ],
    correctIndex: 1,
    correctExplanation:
      'Each core branch tracks a distinct normative axis: Republicanism isolates structural arbitrary power (*non-domination* & *contestation*); Liberalism/Critical Theory battles over freestanding neutral justification (Rawls) vs. co-original discourse (Habermas) vs. agonism (Mouffe); Distributive theory navigates luck-choice, social caste, and Levelling Down (Cohen, Anderson, Parfit); and Non-Ideal/Global theory dismantles closed-society, gender, racial, and colonial abstractions (Pateman, Mills, Pogge, Táíwò).',
    teachingTakeaway:
      'Master map of Political Philosophy: Always ask four diagnostic questions of any theory—(1) What legitimates coercion? (2) What counts as unfreedom? (3) What equality metric governs shares? (4) Who is excluded at the domestic, household, or global boundary?',
    distractorAnalysis: {
      0: {
        trapName: 'Monist Flattening Trap',
        whyTempting: 'Sounds tidy and authoritative.',
        refutation: 'Flattens four deeply contested philosophical debates into four false universalist slogans.',
      },
      2: {
        trapName: 'Contractarian Conflation Error',
        whyTempting: 'Groups famous social contract authors together.',
        refutation: 'Locke and Rawls champion constitutional rights, property, and limited/fiduciary government—diametrically opposed to Hobbesian undivided absolutism.',
      },
      3: {
        trapName: 'Arrow Over-Extension Error',
        whyTempting: 'Uses impressive formal theory vocabulary.',
        refutation: 'Arrow restricts purely ordinal preference aggregation under IIA; Sen’s capabilities and deliberative systems explicitly dissolve Arrow’s paradox via informational broadening and preference transformation.',
      },
    },
  },
];


