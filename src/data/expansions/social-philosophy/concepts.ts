import type {
  CoreConcept,
  LexiconEntry,
  SubfieldOverview,
} from '../../../types/philosophy.ts';

export const SOCIAL_ADDED_PRIMARY_SOURCES: string[] = [
  'Ásta — Categories We Live By: The Construction of Sex, Gender, Race, and Other Social Categories (2018)',
  'Brian Epstein — The Ant Trap: Rebuilding the Foundations of the Social Sciences (2015)',
  'Raimo Tuomela — The Philosophy of Sociality: The Shared Point of View (2007) & Social Ontology (2013)',
  'Christian List & Philip Pettit — Group Agency: The Possibility, Design, and Status of Corporate Agents (2011)',
  'Ian Hacking — The Social Construction of What? (1999)',
  'Pierre Bourdieu — Outline of a Theory of Practice (1972/1977) & Distinction (1979/1984)',
  'José Medina — The Epistemology of Resistance: Gender and Racial Oppression, Epistemic Injustice, and Resistant Imaginations (2013)',
  'Gaile Pohlhaus Jr. — "Relational Knowing and Epistemic Injustice: Toward a Theory of Willful Hermeneutical Ignorance" (Hypatia, 2012)',
  'Rae Langton — "Speech Acts and Unspeakable Acts" (Philosophy & Public Affairs, 1993) & Sexual Solipsism (2009)',
  'Kate Manne — Down Girl: The Logic of Misogyny (2018) & Kate Abramson — "Turning Up the Lights on Gaslighting" (2014)',
  'Nancy Fraser & Axel Honneth — Redistribution or Recognition? A Political-Philosophical Exchange (2003); Nancy Fraser — Scales of Justice (2008)',
  'Charles Taylor — "The Politics of Recognition" (1992)',
  'Frantz Fanon — Black Skin, White Masks (1952)',
  'Judith Butler — Gender Trouble (1990) & Bodies That Matter (1993)',
  'Marilyn Frye — The Politics of Reality: Essays in Feminist Theory (1983)',
  'bell hooks — Feminist Theory: From Margin to Center (1984)',
  'Patricia Hill Collins — Black Feminist Thought: Knowledge, Consciousness, and the Politics of Empowerment (1990/2000)',
  'Charles W. Mills — "Ideal Theory as Ideology" (Hypatia, 2005) & "White Ignorance" (2007)',
  'Cristina Bicchieri — The Grammar of Society (2006) & Norms in the Wild (2017)',
  'David Lewis — Convention: A Philosophical Study (1969)',
  'Annette Baier — "Trust and Antitrust" (Ethics, 1986) & Russell Hardin — Trust and Trustworthiness (2002)',
  'Michel Foucault — Discipline and Punish (1975) & The History of Sexuality, Vol. 1 (1976)',
  'Steven Lukes — Power: A Radical View (1974; 2nd ed. 2005)',
  'Kristie Dotson — "A Cautionary Tale: On Limiting Epistemic Oppression" (Frontiers, 2012) & "Conceptualizing Epistemic Oppression" (Social Epistemology, 2014)',
];

export const SOCIAL_SUBFIELDS: SubfieldOverview[] = [
  {
    id: 'social-ontology',
    name: 'Social Ontology & Institutional Facts',
    summary:
      'Investigates what makes social entities, institutions, statuses, and social kinds real—spanning Searlean status functions and Declarations, Ásta’s conferralism, Epstein’s grounding-anchoring distinction, and Hacking’s interactive kinds.',
    coreTension:
      'How can social facts depend on human practices, attitudes, and history without collapsing into subjective illusion or ungrounded construction?',
    whyOftenOverlooked:
      'Introductory curricula focus on political norms ("what ought institutions do?") and skip the prior metaphysical question ("what constitutes an institution or social kind in the first place?").',
  },
  {
    id: 'collective-agency',
    name: 'Collective Agency & Group Minds',
    summary:
      'Analyzes how two or more individuals believe, intend, deliberate, and act together—pitting Bratman’s reductive planning theory against Gilbert’s plural subjects, Tuomela’s we-mode, and List & Pettit’s autonomous corporate group agents.',
    coreTension:
      'Can shared action and group responsibility be decomposed without remainder into interlocking individual states, or do groups exhibit irreducible rational and normative autonomy?',
    whyOftenOverlooked:
      'Methodological individualism is often assumed as self-evident common sense, hiding paradoxes like the discursive dilemma where individual rationality produces collective irrationality.',
  },
  {
    id: 'social-construction',
    name: 'Social Construction, Kinds & Ideology',
    summary:
      'Traces how categories like race, gender, taste, and class are stabilized through cultural schemas, material resources, embodied habitus, symbolic violence, and iterative performative citation.',
    coreTension:
      'How do contingent historical constructions achieve the phenomenological force of biological destiny or natural necessity while still remaining open to critical resistance?',
    whyOftenOverlooked:
      'Discussions frequently caricature social construction as "mere linguistic make-believe," missing rigorous realist accounts (Haslanger, Bourdieu, Butler) of how meanings materialize in bodies and institutions.',
  },
  {
    id: 'epistemic-injustice',
    name: 'Epistemic Injustice & Silencing',
    summary:
      'Examines how social power corrupts testimonial credibility, interpretive resources, illocutionary uptake, and cognitive trust—from Fricker and Dotson to Medina, Pohlhaus, Langton, Manne, and Abramson.',
    coreTension:
      'Where does individual hearer vice end and structurally entrenched epistemic oppression (third-order exclusion, willful ignorance, illocutionary disablement) begin?',
    whyOftenOverlooked:
      'Classical analytic epistemology abstracted away speakers’ social identities and audience reciprocity, treating knowers as interchangeable, frictionless information processors.',
  },
  {
    id: 'recognition-critical',
    name: 'Recognition, Redistribution & Critical Theory',
    summary:
      'Explores intersubjective recognition, cultural identity politics, economic maldistribution, political misframing, and how seeming affirmation can operate ideologically—from Taylor, Fanon, and Honneth to Nancy Fraser.',
    coreTension:
      'Are struggles over wealth, status, and political representation rooted in one monistic moral grammar of recognition, or do economic and status orders require bivalent structural remedies?',
    whyOftenOverlooked:
      'Anglophone philosophy often isolates Rawlsian distributive justice from Continental recognition theory, obscuring how status subordination and capitalist exploitation co-produce one another.',
  },
  {
    id: 'structural-oppression',
    name: 'Structural Oppression, Race & Gender',
    summary:
      'Diagnoses non-intentional systemic oppression across interlocking hierarchies—synthesizing Frye’s birdcage, hooks’s margin-to-center, Collins’s matrix of domination, Mills’s white ignorance and non-ideal critique, and Young’s social connection model.',
    coreTension:
      'How do we assign rigorous political responsibility and map intersecting axes of domination when harms persist through lawful habits, idealizing theory, and everyday ignorance rather than explicit bigotry?',
    whyOftenOverlooked:
      'Moral common sense defaults to a perpetrator-victim liability model, rendering structural processes without individual malice conceptually invisible.',
  },
  {
    id: 'trust-norms-power',
    name: 'Trust, Norms, Conventions & Social Power',
    summary:
      'Models the micro- and macro-mechanisms coordinating society—from Lewis’s coordination conventions and Bicchieri’s empirical/normative expectations to Hardin vs. Baier on trust, Lukes’s three faces of power, and Foucault’s biopower.',
    coreTension:
      'When do informal expectations represent voluntary coordination or rational encapsulated trust, and when do they mask latent third-face preference shaping or disciplinary normalization?',
    whyOftenOverlooked:
      'Game-theoretic norm models and Foucaultian/Lukes power analyses rarely speak to one another, leaving students unable to tell voluntary equilibrium from disciplinary normalization.',
  },
];

export const SOCIAL_ADDED_LEXICON: LexiconEntry[] = [
  {
    term: 'Status Function Declaration',
    tradition: 'Social Ontology (Searle)',
    meaning:
      'A speech act with a double direction of fit (word-to-world and world-to-word) that creates institutional reality by representing a status function as already existing.',
    source: 'Searle, Making the Social World (2010), Chs. 4–5',
    contrastTerm: 'Assertive Speech Act',
    teachingCue:
      'Assertives describe pre-existing facts; Declarations make institutional facts true by declaring them so ("I now pronounce you married").',
  },
  {
    term: 'The Background (Social Ontology)',
    tradition: 'Social Ontology & Mind (Searle)',
    meaning:
      'A set of non-intentional capacities, skills, and bodily dispositions that enable agents to navigate constitutive rules smoothly without consciously rehearsing explicit rule formulas.',
    source: 'Searle, The Construction of Social Reality (1995), Ch. 6',
    contrastTerm: 'Conscious Rule-Following',
    teachingCue:
      'You do not silently recite tax and banking statutes at the register—your embodied Background is functionally sensitive to the rules.',
  },
  {
    term: 'Conferralism',
    tradition: 'Social Metaphysics (Ásta)',
    meaning:
      'The thesis that social properties (such as being cool, legally married, gendered, or racialized in a context) are conferred on individuals by the attitudes and actions of subjects with social standing in that context.',
    source: 'Ásta, Categories We Live By (2018), Chs. 1–2',
    contrastTerm: 'Mind-Independent Natural Essentialism',
    teachingCue:
      'Just as a baseball umpire’s call confers "strike" onto a physical pitch in a game context, social judges confer contextual statuses onto people.',
  },
  {
    term: 'Grounding vs. Anchoring',
    tradition: 'Analytic Social Ontology (Epstein)',
    meaning:
      'Grounding is the metaphysical relation fixing what facts make a token institutional fact obtain (e.g., paper printed by the Bureau of Engraving), whereas anchoring sets up the constitutive rule or frame itself (e.g., why that kind of paper counts as money).',
    source: 'Epstein, The Ant Trap (2015), Chs. 5–6',
    contrastTerm: 'Unitary Searlean Acceptance',
    teachingCue:
      'Separating the glue (anchors) from the frame-specific facts (grounds) exposes why anchoring facts can reside outside individual heads.',
  },
  {
    term: 'We-Mode vs. I-Mode',
    tradition: 'Social Ontology (Tuomela)',
    meaning:
      'Acting and thinking as a genuine group member for a collective group reason ("we-mode") versus acting individually for private or merely pro-group personal reasons ("I-mode").',
    source: 'Tuomela, The Philosophy of Sociality (2007), Ch. 2',
    contrastTerm: 'Pro-Group I-Mode',
    teachingCue:
      'Two neighbors clearing snow together to keep their own driveways tidy act in pro-group I-mode; acting under a collective ethos for our shared goal is we-mode.',
  },
  {
    term: 'Discursive Dilemma',
    tradition: 'Collective Agency & Judgment Aggregation (List & Pettit)',
    meaning:
      'A structural impossibility result showing that majority voting across logically interconnected propositions can yield an inconsistent collective verdict even when every individual voter holds consistent views.',
    source: 'List & Pettit, Group Agency (2011), Ch. 2',
    contrastTerm: 'Premise-Based vs. Conclusion-Based Aggregation',
    teachingCue:
      'When 2/3 majorities favor each premise individually while a majority opposes the conclusion, a group must choose between responsiveness and rationality.',
  },
  {
    term: 'Meshing Subplans',
    tradition: 'Planning Theory of Shared Agency (Bratman)',
    meaning:
      'A requirement that co-agents’ lower-level plans for achieving a shared goal be mutually co-satisfiable without one participant sabotaging or coercing the other’s means.',
    source: 'Bratman, Shared Agency (2014), Ch. 2',
    contrastTerm: 'Identical Subplans',
    teachingCue:
      'Meshing means compatible, not identical: you paint the trim while I roll the walls so both plans succeed together.',
  },
  {
    term: 'Interactive Kind & Looping Effect',
    tradition: 'Philosophy of Social Science (Hacking)',
    meaning:
      'Human classifications whose members become aware of their label, alter their self-understanding or behavior in response, and thereby force scientists and institutions to revise the category itself.',
    source: 'Hacking, The Social Construction of What? (1999), Ch. 4',
    contrastTerm: 'Indifferent Kind',
    teachingCue:
      'Quarks ignore what physicists call them; classified humans talk back, resist, or conform—creating a moving target.',
  },
  {
    term: 'Habitus',
    tradition: 'Critical Sociology & Social Theory (Bourdieu)',
    meaning:
      'A system of durable, transposable bodily and cognitive dispositions—structured by past social conditions and structuring future practices—that generates improvised action without explicit calculation.',
    source: 'Bourdieu, Outline of a Theory of Practice (1972/1977), Ch. 2',
    contrastTerm: 'Explicit Rational Choice',
    teachingCue:
      'Like a skilled midfielder sensing where to pass without calculating angles, habitus embeds class and social history directly into posture and taste.',
  },
  {
    term: 'Symbolic Violence',
    tradition: 'Critical Sociology (Bourdieu)',
    meaning:
      'A subtle, non-physical mode of domination exercised upon agents with their own unreflective complicity when subordinated groups misrecognize arbitrary hierarchies as natural or legitimate.',
    source: 'Bourdieu, Language and Symbolic Power (1991); Masculine Domination (1998/2001)',
    contrastTerm: 'Coercive Physical Force',
    teachingCue:
      'Symbolic violence needs no police baton—it succeeds when the dominated judge themselves inferior using the dominant group’s standards.',
  },
  {
    term: 'Willful Hermeneutical Ignorance',
    tradition: 'Social Epistemology (Pohlhaus)',
    meaning:
      'Dominant knowers’ active, socially rewarded refusal to learn or coordinate with interpretive concepts already developed by marginalized epistemic communities.',
    source: 'Pohlhaus Jr., "Relational Knowing and Epistemic Injustice" (Hypatia, 2012)',
    contrastTerm: 'Purely Structural Hermeneutical Lacuna',
    teachingCue:
      'Unlike an innocent conceptual gap nobody has filled yet, willful hermeneutical ignorance ignores concepts marginalized knowers already built.',
  },
  {
    term: 'Epistemic Friction',
    tradition: 'Social Epistemology (Medina)',
    meaning:
      'The salutary cognitive resistance generated when diverse, marginalized standpoints challenge dominant assumptions—counteracting epistemic arrogance, laziness, and meta-blindness.',
    source: 'Medina, The Epistemology of Resistance (2013), Ch. 1',
    contrastTerm: 'Meta-Blindness / Epistemic Echo Chamber',
    teachingCue:
      'Just as tires need road friction to steer, knowers need dissenting perspectives to discover what they are blind to.',
  },
  {
    term: 'Illocutionary Disablement',
    tradition: 'Philosophy of Language & Feminism (Langton)',
    meaning:
      'A speech-act silencing in which a speaker utters words with clear literal meaning (locution), yet social conventions/pornographic scripts prevent audiences from granting the intended illocutionary uptake (e.g., refusal fails to count as refusal).',
    source: 'Langton, "Speech Acts and Unspeakable Acts" (1993)',
    contrastTerm: 'Perlocutionary Frustration',
    teachingCue:
      'In perlocutionary frustration the hearer understands "no" and disobeys it; in illocutionary disablement the "no" fails even to register as an act of refusal.',
  },
  {
    term: 'Himpathy',
    tradition: 'Feminist Social Philosophy (Manne)',
    meaning:
      'The disproportionate, unearned flow of empathy and moral exoneration directed toward privileged male perpetrators of sexual violence or misogyny at the expense of their victims.',
    source: 'Manne, Down Girl: The Logic of Misogyny (2018), Ch. 6',
    contrastTerm: 'Impartial Moral Sympathy',
    teachingCue:
      'Watch how public concern shifts from the victim’s ruined safety to the perpetrator’s "promising future"—that asymmetry is himpathy.',
  },
  {
    term: 'Epistemic Gaslighting',
    tradition: 'Moral & Social Epistemology (Abramson / Manne)',
    meaning:
      'Interpersonal or structural manipulation aimed at eroding a target’s confidence in their own rational, perceptual, or moral judgment so they doubt their standing as an independent knower.',
    source: 'Abramson, "Turning Up the Lights on Gaslighting" (2014)',
    contrastTerm: 'Good-Faith Epistemic Disagreement',
    teachingCue:
      'Ordinary disagreement disputes what happened; gaslighting attacks the speaker’s basic sanity or competence to perceive reality at all.',
  },
  {
    term: 'Participatory Parity',
    tradition: 'Critical Theory (Fraser)',
    meaning:
      'The overarching normative standard of justice requiring social arrangements that permit all adult members to interact with one another as peers—requiring both objective material equality and intersubjective status equality.',
    source: 'Fraser, Redistribution or Recognition? (2003), Ch. 1',
    contrastTerm: 'Normative Recognition Monism',
    teachingCue:
      'Instead of collapsing class into psychology or status into cash, Fraser tests every institution against one benchmark: can everyone participate as peers?',
  },
  {
    term: 'Misframing',
    tradition: 'Critical Theory of Justice (Fraser)',
    meaning:
      'A meta-political injustice occurring when a community’s boundaries are drawn so that people systematically affected by transnational institutions are excluded from political standing to contest them.',
    source: 'Fraser, Scales of Justice (2008), Ch. 2',
    contrastTerm: 'Ordinary Domestic Maldistribution',
    teachingCue:
      'Before debating how to slice the pie ("what"), misframing challenges who draws the border of the kitchen ("who counts").',
  },
  {
    term: 'Gender Performativity',
    tradition: 'Poststructuralist Feminist Theory (Butler)',
    meaning:
      'The thesis that gender is not the outer expression of an inner essence, but an ongoing illusion of abiding substance produced through the stylized, coerced repetition of social norms and citations.',
    source: 'Butler, Gender Trouble (1990), Ch. 3; Bodies That Matter (1993)',
    contrastTerm: 'Theatrical Expressivism',
    teachingCue:
      'It is not a pre-existing actor picking out a costume each morning; the repeated performance retroactively creates the appearance of a stable gendered self.',
  },
  {
    term: 'Matrix of Domination',
    tradition: 'Black Feminist Thought (Collins)',
    meaning:
      'Patricia Hill Collins’s model of how intersecting oppressions (race, class, gender, sexuality, nation) are organized across structural, disciplinary, hegemonic, and interpersonal domains of power.',
    source: 'Collins, Black Feminist Thought (1990/2000), Ch. 11',
    contrastTerm: 'Additive Oppression Model',
    teachingCue:
      'Oppressions do not stack like separate Lego bricks; they interlock inside four distinct institutional and cultural arenas.',
  },
  {
    term: 'Controlling Images',
    tradition: 'Black Feminist Thought (Collins)',
    meaning:
      'Ideological cultural stereotypes (such as Mammy, Jezebel, or Welfare Queen) designed to make racism, sexism, and poverty appear natural, inevitable, and deserved.',
    source: 'Collins, Black Feminist Thought (1990/2000), Ch. 4',
    contrastTerm: 'Neutral Statistical Generalizations',
    teachingCue:
      'Controlling images are not innocent mistakes—they function as active ideological tools justifying subordination and epistemic dismissal.',
  },
  {
    term: 'White Ignorance',
    tradition: 'Critical Philosophy of Race (Mills)',
    meaning:
      'A socially produced, group-correlated non-knowing or active misremembering of racialized violence and structural advantage, structurally generated by white supremacy rather than individual stupidity.',
    source: 'Mills, "White Ignorance" (2007)',
    contrastTerm: 'Passive Informational Deficit',
    teachingCue:
      'White ignorance is an active cognitive distortion sustained by racialized social memory, not a blank slate waiting for facts.',
  },
  {
    term: 'Empirical vs. Normative Expectations',
    tradition: 'Social Norms Theory (Bicchieri)',
    meaning:
      'Empirical expectations concern what one believes most people in one’s reference network actually do; normative expectations concern what one believes those people think one ought to do (and may sanction).',
    source: 'Bicchieri, The Grammar of Society (2006), Ch. 1',
    contrastTerm: 'Personal Moral Convictions',
    teachingCue:
      'A social norm holds only when BOTH boxes are checked: you expect others follow it AND expect others expect you to follow it.',
  },
  {
    term: 'Encapsulated Interest',
    tradition: 'Social Theory of Trust (Hardin)',
    meaning:
      'A rational-choice conception in which A trusts B with respect to matter X because A believes B’s own incentive to preserve their ongoing relationship encapsulates A’s interest.',
    source: 'Hardin, Trust and Trustworthiness (2002), Ch. 1',
    contrastTerm: 'Affective Moral Goodwill Trust (Baier)',
    teachingCue:
      'For Hardin, trust is three-place ("A trusts B to do X") grounded in mutual interest; for Baier, trust involves risking vulnerability to another’s goodwill.',
  },
  {
    term: 'Biopower & Disciplinary Power',
    tradition: 'Continental Social Theory (Foucault)',
    meaning:
      'Modern regimes of power that abandon spectacle torture to optimize life: disciplinary power molds individual bodies via panoptic surveillance and examination, while biopower manages aggregate populations (birth, health, mortality).',
    source: 'Foucault, Discipline and Punish (1975); History of Sexuality Vol. 1 (1976)',
    contrastTerm: 'Juridical Sovereign Power',
    teachingCue:
      'Classical sovereign power says "let live and make die"; modern biopower says "make live and let die" via clinics, schools, and statistics.',
  },
];

export const SOCIAL_ADDED_CONCEPTS: CoreConcept[] = [
  // =========================================================================
  // 1. Social Ontology & Institutional Facts (6)
  // =========================================================================
  {
    id: 'searle-declarations-background',
    name: 'Searle: Status Function Declarations & The Background',
    tier: 'Intermediate',
    subfield: 'Social Ontology & Institutional Facts',
    definition:
      'In his mature social ontology, John Searle unifies institutional construction around Status Function Declarations (speech acts with double direction of fit) sustained in daily life by pre-reflective embodied skills called the Background.',
    intuitiveAnalogy:
      'Just as an umpire saying "You’re out!" creates the baseball fact by declaring it, while players slide smoothly without reading the rulebook mid-run, society operates through linguistic Declarations backed by automatic bodily habits.',
    mechanism:
      'Status Function Declarations bridge word-to-world and world-to-word directions of fit simultaneously: collectively recognizing "this counts as property/citizenship" brings the institutional fact into being. Rather than consciously reciting constitutive rules during every action, agents acquire Background capacities—neurophysiological and cultural dispositions functionally isomorphic to the rule structure.',
    nuanceAndEdgeCases:
      'Even unwritten conventions like leadership or informal currency operate as standing "as-if" Declarations without an explicit ceremony; conversely, when Background habits atrophy or collective acceptance collapses (hyperinflation, revolution), the Declaration’s institutional force evaporates instantly while physical matter remains untouched.',
    argueAndTeachPlaybook:
      'When challenged that people rarely think "X counts as Y in C" while buying coffee, invoke Chapter 6 of Construction of Social Reality: rules explain the *structure* of the Background disposition without demanding conscious mental rule-recitation.',
    linkedConceptIds: [
      'status-functions',
      'searle-deontic-powers-solipsism',
      'bourdieu-habitus-field',
      'epstein-grounding-anchoring',
    ],
    linkedSuiteIds: ['philosophy-of-mind', 'recent-philosophy', 'metaphysics'],
    primarySource:
      'Searle, The Construction of Social Reality (1995), Ch. 6; Making the Social World (2010), Chs. 4–5',
    recallAnchor:
      'Declarations = double direction of fit; Background = rule-sensitive habits without conscious rule recital.',
  },
  {
    id: 'searle-deontic-powers-solipsism',
    name: 'Deontic Powers, Recognition & The Brain-in-a-Vat Critique',
    tier: 'Expert',
    subfield: 'Social Ontology & Institutional Facts',
    definition:
      'Searle locates all intentionality—including irreducible "we-intentions"—inside individual brains, generating an acute philosophical tension over whether mere passive recognition suffices for genuine deontic power and whether solitary brains can possess authentic sociality.',
    intuitiveAnalogy:
      'If two people share a virtual dream of passing a ball while hooked up to separate tanks, their internal "we-feeling" mirrors real teamwork—raising the puzzle of whether internal we-intentions alone can ground real interpersonal obligations.',
    mechanism:
      'Because Searle pairs ontological anti-reductionism about "we intend" with strict methodological internalism ("all intentionality is in individual heads, even a brain in a vat"), critics like Anthonie Meijers, Hans Bernhard Schmid, and Margaret Gilbert argue internal states lack the relational tie needed to bind distinct agents. Moreover, Searle concedes collective *recognition* of unjust regimes need not involve moral *endorsement*, raising questions about how thin acceptance yields genuine deontic obligations.',
    nuanceAndEdgeCases:
      'Searle distinguishes institutional deontic reasons (valid within a recognized system, even an oppressive caste or feudal law) from all-things-considered moral reasons; recognizing a traffic ticket’s legal validity does not require endorsing the regime morally.',
    argueAndTeachPlaybook:
      'Use this critique to split Searle cleanly from Gilbert: Searle stays internalist about "we-intentions" in individual skulls, whereas Gilbert insists joint commitment is an inherently relational, interpersonal tie that cannot happen inside a vat.',
    linkedConceptIds: [
      'status-functions',
      'searle-declarations-background',
      'plural-subject-vs-planning',
      'shared-agency-normativity',
    ],
    linkedSuiteIds: ['philosophy-of-mind', 'epistemology', 'metaphysics'],
    primarySource:
      'Searle, Making the Social World (2010), Chs. 3 & 7; Meijers (2003); Schmid (2009)',
    recallAnchor:
      'Searlean internalism: "we-intend" lives in one skull -> struggles to explain relational binding.',
  },
  {
    id: 'asta-conferralism',
    name: 'Ásta: Conferralism & Context-Dependent Social Properties',
    tier: 'Advanced',
    subfield: 'Social Ontology & Institutional Facts',
    definition:
      'Ásta’s conferralist framework models social properties (like gender, race, disability, or institutional status) not as intrinsic essences or globally fixed rules, but as statuses conferred upon subjects in specific contexts by evaluators wielding social standing.',
    intuitiveAnalogy:
      'A pitch thrown at 95 mph has physical speed everywhere, yet it is a "strike" only because the home-plate umpire in that inning confers strike-status on it—and the very same person’s social category can shift across borders or rooms.',
    mechanism:
      'Every conferral specifies five elements: the conferred property (e.g., being Black, a woman, or cool), the conferring subjects (who have institutional or communal authority), what those subjects are *tracking* (a grounding base like perceived ancestry, bodily cues, or documents), the enabling conditions (context), and the resulting constraints/enablements (social deontic map).',
    nuanceAndEdgeCases:
      'Crucially, conferralism separates *institutional* properties (conferred via explicit official authority, like citizenship) from *communal* properties (conferred informally via shared perception in a room, like gender presentation or popularity), explaining how legal sex and lived communal gender can diverge sharply.',
    argueAndTeachPlaybook:
      'Contrast Ásta directly with Haslanger: Haslanger embeds broad macro-structural hierarchy directly into the definition of gender/race, whereas Ásta captures fine-grained, context-by-context shifts in which properties are conferred and what constraints follow.',
    linkedConceptIds: [
      'ameliorative-construction',
      'status-functions',
      'epstein-grounding-anchoring',
      'haslanger-focal-analysis-debates',
    ],
    linkedSuiteIds: ['metaphysics', 'recent-philosophy', 'ethics'],
    primarySource:
      'Ásta, Categories We Live By: The Construction of Sex, Gender, Race, and Other Social Categories (2018), Chs. 1–4',
    recallAnchor:
      'Conferralism: social status = what authoritative subjects confer onto you while tracking a base property in context C.',
  },
  {
    id: 'epstein-grounding-anchoring',
    name: 'Brian Epstein: Grounding vs. Anchoring & The Ant Trap',
    tier: 'Expert',
    subfield: 'Social Ontology & Institutional Facts',
    definition:
      'Brian Epstein argues that mainstream social ontology falls into an "anthropocentric trap" by assuming people’s mental states alone constitute social facts, demonstrating instead that social facts require separating *grounding* conditions from *anchoring* conditions.',
    intuitiveAnalogy:
      'Asking "what makes this green piece of paper a dollar?" (grounding: printed by the US Treasury) is totally different from asking "what puts that rule in place?" (anchoring: historical laws, printing practices, and material infrastructures—not just individual thoughts).',
    mechanism:
      'Grounding is a metaphysical relation specifying which particular facts make a social fact obtain within a frame (e.g., Starbucks’s quarterly profit is grounded in coffee sales, barista labor, and register records—not merely beliefs). Anchoring is the distinct relation setting up the frame principle itself; critically, anchors often include non-psychological material facts, historical accidents, environments, and legal artifacts rather than Searlean collective acceptance alone.',
    nuanceAndEdgeCases:
      'Epstein distinguishes *ontological individualism* (social facts are exhaustively grounded by individual people’s actions/states) from *explanatory individualism*, showing that even if grounding sometimes involves people, anchoring and non-human material grounds (like a corporation’s servers or physical vaults) defeat naive anthropocentrism.',
    argueAndTeachPlaybook:
      'Press this question in seminar: "Can Starbucks exist if every barista’s mind stays identical while its coffee beans, espresso machines, and accounting servers vanish?" If not, social facts have material grounds beyond human psychology.',
    linkedConceptIds: [
      'status-functions',
      'searle-declarations-background',
      'asta-conferralism',
      'list-pettit-group-agency',
    ],
    linkedSuiteIds: ['metaphysics', 'philosophy-of-science', 'recent-philosophy'],
    primarySource: 'Epstein, The Ant Trap: Rebuilding the Foundations of the Social Sciences (2015), Chs. 3–7',
    recallAnchor:
      'Grounding = what satisfies the rule; Anchoring = what puts the rule in place (not purely inside heads).',
  },
  {
    id: 'social-realism-constitutive-causal',
    name: 'Constitutive vs. Causal Social Construction & Critical Realism',
    tier: 'Intermediate',
    subfield: 'Social Ontology & Institutional Facts',
    definition:
      'Social constructionism divides into causal construction (social forces physically or behaviorally shape an entity’s traits) and constitutive construction (membership in the kind itself is defined relationally by social practices)—both compatible with objective social realism.',
    intuitiveAnalogy:
      'Factory pollution causally blackens a moth’s wings (causal construction); a piece of metal is a wedding ring solely in virtue of human marriage conventions (constitutive construction). Neither makes the moth or the legal duty "fake."',
    mechanism:
      'Sally Haslanger and Ian Hacking clarify that saying X is socially constructed does not mean X is imaginary or controllable by mere thought. Social kinds possess real causal powers, objective structural properties, and truth-apt descriptions while remaining contingent artifacts of human history that can be dismantled or transformed through collective politics.',
    nuanceAndEdgeCases:
      'Many real-world categories exhibit *both* modes simultaneously: racialized health disparities are causally constructed via residential segregation and environmental stress, while racial classification itself is constitutively constructed via hierarchical social schemas.',
    argueAndTeachPlaybook:
      'Whenever an interlocutor dismisses social construction as "so it’s just an opinion," deploy the causal/constitutive split and Searle’s ontologically-subjective/epistemically-objective distinction to restore critical realism.',
    linkedConceptIds: [
      'ameliorative-construction',
      'hacking-looping-effects',
      'haslanger-schemas-resources',
      'ideological-naturalization',
    ],
    linkedSuiteIds: ['metaphysics', 'philosophy-of-science', 'ethics'],
    primarySource:
      'Haslanger, Resisting Reality (2012), Chs. 3–4; Hacking, The Social Construction of What? (1999), Chs. 1–2',
    recallAnchor:
      'Causal = social forces shape traits; Constitutive = social rules define the kind. Constructed != Unreal.',
  },
  {
    id: 'hacking-looping-effects',
    name: 'Ian Hacking: Interactive Kinds & Looping Effects',
    tier: 'Intermediate',
    subfield: 'Social Ontology & Institutional Facts',
    definition:
      'Human classifications—unlike indifferent natural kinds such as quarks or sulfur—are "interactive kinds" whose classified subjects react to, adopt, or resist their labels, altering their behavior and reshaping the classification in an ongoing feedback loop.',
    intuitiveAnalogy:
      'Calling a planet a "dwarf planet" does not make Pluto change its orbit, whereas introducing a psychiatric or legal category changes how people interpret their feelings, advocate for accommodations, and behave—forcing manuals to rewrite the category.',
    mechanism:
      'Hacking identifies a dynamic triad connecting institutional experts, diagnostic/administrative categories, and self-aware agents. Because classification opens new possibilities for action ("making up people"), classified persons modify their self-conception and conduct; researchers then observe a changed population, updating criteria in a continuous historical spiral.',
    nuanceAndEdgeCases:
      'Looping effects do not entail anti-realism or relativism: underlying biological or material constraints can interact with social labels (biolooping), and looping explains why social-scientific generalizations remain historically dynamic rather than timeless physics.',
    argueAndTeachPlaybook:
      'Use Hacking to bridge philosophy of science and social construction: show why human kinds resist eternal essentialist laws precisely because self-interpreting agents react to being categorized.',
    linkedConceptIds: [
      'social-realism-constitutive-causal',
      'ameliorative-construction',
      'asta-conferralism',
      'butler-performativity-intelligibility',
    ],
    linkedSuiteIds: ['philosophy-of-science', 'cognitive-science', 'recent-philosophy'],
    primarySource: 'Hacking, The Social Construction of What? (1999), Ch. 4; "Making Up People" (1986)',
    recallAnchor:
      'Indifferent kinds ignore labels (quarks); Interactive kinds react to labels -> feedback looping transforms the kind.',
  },

  // =========================================================================
  // 2. Collective Agency & Group Minds (6)
  // =========================================================================
  {
    id: 'tuomela-we-mode-i-mode',
    name: 'Raimo Tuomela: We-Mode vs. I-Mode & Collective Acceptance',
    tier: 'Advanced',
    subfield: 'Collective Agency & Group Minds',
    definition:
      'Raimo Tuomela distinguishes weak cooperation in the "I-mode" (including pro-group individual motivations) from robust collective agency in the "we-mode," where participants think and act strictly as group members bound by a collectively accepted ethos.',
    intuitiveAnalogy:
      'Commuters sharing an umbrella during a downpour to stay dry are coordinating in I-mode; firefighters entering a burning building as an integrated brigade committed to their unit’s duty act in we-mode.',
    mechanism:
      'A we-mode attitude requires three conditions: (1) the group-reason condition (acting because the group’s ethos requires or authorizes it), (2) the collectivity condition (goals are inherently satisfied for all group members together, "standing or falling in the same boat"), and (3) collective commitment. Tuomela’s Collective Acceptance Model explains institutions as group-internally constructed norms sustained in we-mode.',
    nuanceAndEdgeCases:
      'Crucially, "pro-group I-mode" mimics cooperation superficially—an agent helps the team only for personal pride or profit—yet lacks the collectivity condition and collapses immediately when private incentives shift, unlike genuine we-mode teamwork.',
    argueAndTeachPlaybook:
      'Position Tuomela as the critical bridge between Bratman and Gilbert: Tuomela shows why Bratman’s I-mode planning intentions risk collapsing under prisoner’s-dilemma defections that genuine we-mode reasoning overcomes.',
    linkedConceptIds: [
      'plural-subject-vs-planning',
      'gilbert-collective-belief-guilt',
      'bratman-circularity-meshing',
      'list-pettit-group-agency',
    ],
    linkedSuiteIds: ['philosophy-of-mind', 'epistemology', 'ethics'],
    primarySource: 'Tuomela, The Philosophy of Sociality (2007), Chs. 1–4; Social Ontology (2013)',
    recallAnchor:
      'Pro-group I-mode = private reason helping group; We-mode = group reason + collectivity ("same boat") + collective commitment.',
  },
  {
    id: 'list-pettit-group-agency',
    name: 'List & Pettit: Corporate Group Agency & Non-Reductive Realism',
    tier: 'Intermediate',
    subfield: 'Collective Agency & Group Minds',
    definition:
      'Christian List and Philip Pettit argue that organized collectives (corporations, courts, universities, states) constitute genuine, autonomous rational agents whenever they maintain representational states, motivational goals, and decision procedures meeting rational consistency constraints.',
    intuitiveAnalogy:
      'Just as software processes on silicon without being reducible to a simple sum of copper wires, a university senate or corporation forms beliefs and plans that supervene on members yet exhibit an autonomous institutional logic.',
    mechanism:
      'To qualify as a group agent, a collective needs (1) an organizational structure integrating member inputs into group-level judgments and intentions, and (2) mechanisms enforcing holistic rational coherence over time. Because multiple different individual voting profiles can realize the exact same group decision (multiple realizability), group agency is ontologically non-eliminable and bears irreducible moral and legal responsibility.',
    nuanceAndEdgeCases:
      'List and Pettit explicitly reject mysterious "group consciousness" or phenomenology: corporate agents are real, non-biological rational agents without subjective qualia, so they lack moral patienthood while still bearing full accountability for institutional harms.',
    argueAndTeachPlaybook:
      'Clarify that List & Pettit are *non-reductive realists* without mysticism: groups have minds of their own epistemically and practically (rational agency), not phenomenally (no inner feelings).',
    linkedConceptIds: [
      'discursive-dilemma',
      'tuomela-we-mode-i-mode',
      'epstein-grounding-anchoring',
      'five-faces-social-connection',
    ],
    linkedSuiteIds: ['philosophy-of-mind', 'ai-ethics', 'political-philosophy'],
    primarySource: 'List & Pettit, Group Agency (2011), Chs. 1, 3, 7–8',
    recallAnchor:
      'Group agency = organizational rationality + multiple realizability -> real autonomous responsibility without spooky qualia.',
  },
  {
    id: 'discursive-dilemma',
    name: 'The Discursive Dilemma & Doctrinal Paradox',
    tier: 'Expert',
    subfield: 'Collective Agency & Group Minds',
    definition:
      'The discursive dilemma proves that simple proposition-by-proposition majority voting over logically connected issues can force a group into logical contradiction, compelling genuine group agents to decouple collective rationality from strict responsiveness to individual member votes.',
    intuitiveAnalogy:
      'Imagine three judges deciding breach of contract: Judge 1 votes Yes on duty, No on breach -> No liability; Judge 2 votes No on duty, Yes on breach -> No liability; Judge 3 votes Yes on both -> Yes liability. Majorities say Yes to duty (2/3) and Yes to breach (2/3), yet a 2/3 majority says No to liability!',
    mechanism:
      'Formalized by Kornhauser & Sager (doctrinal paradox) and generalized by List & Pettit’s impossibility theorem, any aggregation rule satisfying universal domain, anonymity, and systematicity fails collective consistency. Groups must either use a *conclusion-based* rule (losing coherence with premises), a *premise-based* rule (letting premise majorities dictate a conclusion even a majority of members rejected), or iterative deliberative straw polls—meaning the group’s mind diverges from the simple majority of its members.',
    nuanceAndEdgeCases:
      'This mathematical dilemma explains why corporate and legal bodies cannot simply average members’ private judgments: preserving group-level rational agency over time forces institutional judgments to achieve *autonomous supervenience* rather than simple vote-summing.',
    argueAndTeachPlaybook:
      'Walk students through the 3-judge truth table in 60 seconds—once they see 2/3 + 2/3 generating a 1/3 conclusion, they permanently grasp why group agency cannot reduce to simple majoritarian summing.',
    linkedConceptIds: [
      'list-pettit-group-agency',
      'gilbert-collective-belief-guilt',
      'tuomela-we-mode-i-mode',
      'plural-subject-vs-planning',
    ],
    linkedSuiteIds: ['logic', 'political-philosophy', 'philosophy-of-mind'],
    primarySource: 'List & Pettit, Group Agency (2011), Ch. 2; Kornhauser & Sager (1986)',
    recallAnchor:
      '3 judges, 2 premises + 1 conclusion: premise majorities contradict conclusion majority -> group must collectivize reason.',
  },
  {
    id: 'gilbert-collective-belief-guilt',
    name: 'Margaret Gilbert: Non-Summative Collective Belief & Collective Guilt',
    tier: 'Advanced',
    subfield: 'Collective Agency & Group Minds',
    definition:
      'On Margaret Gilbert’s plural subject model, a group believes p or feels collective guilt when members are jointly committed to uphold that stance or feeling as a single body—even if no individual member privately holds it.',
    intuitiveAnalogy:
      'A hiring committee announces, "The committee believes Candidate B is the top choice." Even if every committee member secretly preferred Candidate A as a first choice and compromised on B, any member contradicting the official stance in public faces legitimate rebuke.',
    mechanism:
      'Gilbert refutes "summativism" (reducing group belief to what all or most members individually believe) by showing summativism is neither necessary nor sufficient: two groups with identical private member beliefs may hold different official plural-subject commitments depending on mutual expressions of readiness. Similarly, collective guilt arises when members jointly commit to feel guilt as a body for a group wrong, distinct from each member’s personal moral guilt.',
    nuanceAndEdgeCases:
      'Plural-subject belief can create acute tension between institutional conformity and intellectual honesty ("groupthink"): members owe deference when speaking *as* group representatives unless the joint commitment is jointly dissolved or amended.',
    argueAndTeachPlaybook:
      'Distinguish carefully between Gilbert’s *non-moral directed obligations* (standing to rebuke for breaking a joint commitment) and all-things-considered *moral duty*: even a criminal gang forms genuine plural-subject obligations while acting immorally overall.',
    linkedConceptIds: [
      'plural-subject-vs-planning',
      'shared-agency-normativity',
      'discursive-dilemma',
      'tuomela-we-mode-i-mode',
    ],
    linkedSuiteIds: ['epistemology', 'ethics', 'philosophy-of-mind'],
    primarySource:
      'Gilbert, On Social Facts (1989), Ch. 5; "Collective Guilt and Collective Guilt Feelings" (2002)',
    recallAnchor:
      'Anti-summativism: a plural subject can believe p (or bear collective guilt) even when individual members secretly doubt p.',
  },
  {
    id: 'bratman-circularity-meshing',
    name: 'Michael Bratman: Circularity Avoidance & Modest Sociality',
    tier: 'Expert',
    subfield: 'Collective Agency & Group Minds',
    definition:
      'Michael Bratman defends reductive continuity from individual agency to shared intention ("I intend that we J") by construing "we J" in cooperation-neutral terms and enforcing meshing subplans, mutual responsiveness, and non-coercion.',
    intuitiveAnalogy:
      'Building a duet without a magic conductor: each musician plans around the other’s tempo, adjusts if the other slows down, refuses to sabotage the score, and knows openly that both share this interlocking structure.',
    mechanism:
      'Critics (Velleman, Kutz) charge that "I intend that we paint" already smuggles "shared intention" into its own analysis, creating vicious circularity. Bratman responds in Shared Agency (2014) that "we J" can refer neutrally to joint behavioral performance (e.g., two people painting a house together without yet assuming full shared-intention norms), while shared intention itself emerges strictly from the interlocking web: (1) each intends we J, (2) in accordance with and because of meshing subplans, (3) free of coercion/bypassing, (4) in common knowledge.',
    nuanceAndEdgeCases:
      'If I intend "we go to New York" by kidnapping you and throwing you in my trunk, my intention bypasses your agency and fails the non-coercion and mutual-responsiveness conditions even though we both physically travel together.',
    argueAndTeachPlaybook:
      'Always mention the "mafia trunk" or "coerced house painting" counterexample to show why Bratman adds mutual responsiveness, persistence interdependence, and anti-bypassing constraints to "I intend that we J."',
    linkedConceptIds: [
      'plural-subject-vs-planning',
      'shared-agency-normativity',
      'tuomela-we-mode-i-mode',
      'searle-deontic-powers-solipsism',
    ],
    linkedSuiteIds: ['philosophy-of-mind', 'ethics', 'recent-philosophy'],
    primarySource: 'Bratman, Faces of Intention (1999), Chs. 5–7; Shared Agency (2014), Chs. 2–4',
    recallAnchor:
      'Circularity fix: cooperation-neutral "we J" + interlocking I-intentions + meshing subplans + non-coercion.',
  },
  {
    id: 'shared-agency-normativity',
    name: 'Directed Obligations vs. Contingent Moral Wrongs in Joint Action',
    tier: 'Expert',
    subfield: 'Collective Agency & Group Minds',
    definition:
      'A foundational debate in social ontology pits Gilbert’s claim that shared agency *intrinsically* creates directed mutual obligations against Bratman’s claim that obligations in joint action arise *contingently* via moral principles like reliance and assurance.',
    intuitiveAnalogy:
      'Two hikers agree, "Let’s walk together, provided either of us can veer off silently without owing any explanation." Gilbert asks whether that still counts as walking together; Bratman uses it to prove shared intention lacks intrinsic obligations.',
    mechanism:
      'For Gilbert, joint commitment conceptually constitutes directed rights and duties ("standing to rebuke") the instant readiness is mutually expressed—making shared intention intrinsically normative. Bratman counters that while real-world shared actions typically generate Thomas Scanlon-style moral duties through invited reliance and assurances, shared intention itself is an empirical psychological planning structure conceptually separable from obligation.',
    nuanceAndEdgeCases:
      'Notice the two different senses of "normative" at stake: Bratman accepts *instrumental rational norms* (means-end coherence and agglomeration of plans) inside shared intention, while rejecting *interpersonal directed obligations* as conceptually built in.',
    argueAndTeachPlaybook:
      'Frame the dispute cleanly: ask whether two people who explicitly waive mutual accountability still share an intention. Your answer locates you immediately in either Gilbert’s camp or Bratman’s.',
    linkedConceptIds: [
      'plural-subject-vs-planning',
      'bratman-circularity-meshing',
      'gilbert-collective-belief-guilt',
      'searle-deontic-powers-solipsism',
    ],
    linkedSuiteIds: ['ethics', 'philosophy-of-mind', 'recent-philosophy'],
    primarySource:
      'Gilbert, Living Together (1996); Bratman, Shared Agency (2014), Ch. 5; Roth (2004)',
    recallAnchor:
      'Gilbert: obligation is conceptually intrinsic to joint action. Bratman: interpersonal obligation comes contingently via Scanlonian reliance.',
  },

  // =========================================================================
  // 3. Social Construction, Kinds & Ideology (6)
  // =========================================================================
  {
    id: 'haslanger-schemas-resources',
    name: 'Haslanger: Cultural Schemas, Material Resources & Structural Ideology',
    tier: 'Intermediate',
    subfield: 'Social Construction, Kinds & Ideology',
    definition:
      'Adapting sociologist William Sewell Jr., Sally Haslanger analyzes social structures as self-reinforcing networks of cultural schemas (public meanings and scripts) and material resources (wealth, buildings, bodies), with ideology operating as distortions in those cultural technes.',
    intuitiveAnalogy:
      'A highway intersection has physical asphalt lanes (resources) and painted symbols/driving habits (schemas). If lanes are built only for cars and public scripts treat cycling as reckless, cyclists look "naturally out of place" even without explicit malice.',
    mechanism:
      'Schemas guide how agents interpret and distribute resources; conversely, the resulting physical distribution of resources provides apparent "evidence" confirming the schema’s truth (e.g., underfunding women’s or minority neighborhoods reinforces schemas about "inherent" lower capability). Ideology, on Haslanger’s non-pejorative/pejorative critique, is a cultural techne—a shared cognitive-affective grid—that organizes social practices while obscuring unjust domination.',
    nuanceAndEdgeCases:
      'Unlike Marxist caricatures that dismiss ideology as purely false individual beliefs inside heads, Haslanger treats ideology as *public, embodied social practices* ("technes") that can remain invisible even to well-intentioned egalitarians.',
    argueAndTeachPlaybook:
      'Use the schemas-resources loop to dismantle "it’s just a mindset problem" or "it’s purely economic": changing consciousness without shifting material resources leaves schemas anchored, and shifting resources without challenging schemas lets old meanings re-colonize them.',
    linkedConceptIds: [
      'ameliorative-construction',
      'social-realism-constitutive-causal',
      'bourdieu-habitus-field',
      'ideological-naturalization',
    ],
    linkedSuiteIds: ['political-philosophy', 'epistemology', 'metaphysics'],
    primarySource:
      'Haslanger, Resisting Reality (2012), Chs. 15–17; "Culture and Critique" (2017)',
    recallAnchor:
      'Social Structure = Schemas (shared scripts) <-> Resources (material assets) in a self-validating loop.',
  },
  {
    id: 'haslanger-focal-analysis-debates',
    name: 'Haslanger’s Relational Analysis of Gender/Race & Jenkins’s Critique',
    tier: 'Expert',
    subfield: 'Social Construction, Kinds & Ideology',
    definition:
      'Haslanger’s 2000/2012 ameliorative definition ties gender membership to systematic subordination or privilege marked by presumed reproductive features—provoking Katharine Jenkins’s vital objection that this inadvertently excludes trans women and unsubordinated women.',
    intuitiveAnalogy:
      'Defining "citizen" purely as someone mistreated by tax courts would fail to capture citizens who pass as foreigners or escape mistreatment—similarly, defining "woman" solely via external hierarchical marking misses internal gender identity.',
    mechanism:
      'Haslanger originally proposed that S is a woman iff S is systematically subordinated along some dimension on the basis of observed or imagined bodily features presumed to indicate a female biological reproductive role. Katharine Jenkins (2016) objects that this fails to track trans women not socially read as female or women in egalitarian contexts, proposing a dual ameliorative concept: *gender as class* (Haslanger’s structural hierarchy) alongside *gender as identity* (internalized maps of social norms).',
    nuanceAndEdgeCases:
      'In subsequent replies ("Going On, Not in the Same Way," 2020), Haslanger welcomes plural ameliorative targets: different emancipatory projects (tracking structural misogyny vs. respecting trans self-determination) properly call for distinct, complementary concepts rather than a single monolithic essence.',
    argueAndTeachPlaybook:
      'Model philosophical charity here: show how Jenkins uses Haslanger’s *own* ameliorative method—asking what concept best serves liberatory aims—to refine and pluralize Haslanger’s 2000 definition.',
    linkedConceptIds: [
      'ameliorative-construction',
      'haslanger-schemas-resources',
      'asta-conferralism',
      'butler-performativity-intelligibility',
    ],
    linkedSuiteIds: ['ethics', 'applied-philosophy', 'recent-philosophy'],
    primarySource:
      'Haslanger, Resisting Reality (2012), Ch. 7; Katharine Jenkins, "Amelioration and Inclusion" (Ethics, 2016); Haslanger (2020)',
    recallAnchor:
      'Haslanger (2012) = gender as hierarchical class; Jenkins (2016) = add gender as identity for trans inclusion.',
  },
  {
    id: 'bourdieu-habitus-field',
    name: 'Pierre Bourdieu: Habitus, Field & Embodied Social Reproduction',
    tier: 'Basic',
    subfield: 'Social Construction, Kinds & Ideology',
    definition:
      'Pierre Bourdieu bridges objective social structure and subjective agency through *habitus* (durable bodily and perceptual dispositions) operating inside semi-autonomous social arenas called *fields* (art, academia, law, markets).',
    intuitiveAnalogy:
      'An experienced tennis player develops "a feel for the game" without solving differential equations mid-rally; similarly, growing up in a particular social class tunes your accent, posture, comfort in museums, and gut instincts to match specific social arenas.',
    mechanism:
      'Neither free-floating existential choice nor mechanical economic determinism explains social action. Agents internalize objective class conditions into habitus—structured by history and structuring present improvisations—which interacts with the tacit rules and stakes ("illusio") of a given field. When habitus matches field demands, action feels effortless ("fish in water"); when mismatched, agents feel clumsy and out of place.',
    nuanceAndEdgeCases:
      'Habitus is durable yet not fatalistically fixed: cross-field migration or acute crises generate "hysteresis" (a cleft habitus out of sync with new conditions), opening space for critical reflexivity and structural contestation.',
    argueAndTeachPlaybook:
      'Contrast Bourdieu with both rational-choice homo economicus and Searlean explicit rules: power works deepest when social hierarchy becomes bodily second nature before conscious deliberation even starts.',
    linkedConceptIds: [
      'bourdieu-capital-symbolic-violence',
      'searle-declarations-background',
      'haslanger-schemas-resources',
      'ideological-naturalization',
    ],
    linkedSuiteIds: ['phenomenology', 'cognitive-science', 'aesthetics'],
    primarySource:
      'Bourdieu, Outline of a Theory of Practice (1972/1977), Ch. 2; The Logic of Practice (1980/1990)',
    recallAnchor:
      'Habitus (internalized feel for the game) + Field (arena of stakes) = Practice without conscious calculation.',
  },
  {
    id: 'bourdieu-capital-symbolic-violence',
    name: 'Cultural Capital, Misrecognition & Symbolic Violence',
    tier: 'Intermediate',
    subfield: 'Social Construction, Kinds & Ideology',
    definition:
      'Bourdieu expands capital beyond money into cultural, social, and symbolic capital—explaining how class privilege masks itself as natural "merit" or "taste" and exerts *symbolic violence* when the dominated accept dominant evaluations as legitimate.',
    intuitiveAnalogy:
      'When an elite school treats a student’s inherited familiarity with classical music and formal rhetoric as innate "brilliance" rather than family wealth, working-class students blame themselves for failing—that internalized self-doubt is symbolic violence.',
    mechanism:
      'Capital appears in economic, social (networks), cultural (embodied dispositions, books/art, academic credentials), and symbolic (legitimated prestige) forms. Schools and taste hierarchies convert inherited economic and cultural capital into apparently meritocratic credentials; through *misrecognition* (méconnaissance), arbitrary dominance passes as natural merit, eliciting unconscious complicity from subordinated agents.',
    nuanceAndEdgeCases:
      'Bourdieu’s "misrecognition" differs sharply from Axel Honneth’s moral injury of disrespect (*Missachtung*): for Bourdieu, misrecognition means *mistaking* arbitrary social privilege for natural desert, stabilizing domination smoothly without physical coercion.',
    argueAndTeachPlaybook:
      'Flag the crucial translation trap: Bourdieu’s *méconnaissance* (misrecognition = mistaking social hierarchy for natural merit) is NOT Honneth’s *Missachtung* (withholding moral respect). Keep those two "misrecognitions" strictly distinct.',
    linkedConceptIds: [
      'bourdieu-habitus-field',
      'lukes-three-faces-power',
      'honneth-recognition-ideology',
      'ideological-naturalization',
    ],
    linkedSuiteIds: ['aesthetics', 'political-philosophy', 'ethics'],
    primarySource:
      'Bourdieu, Distinction (1979/1984); "The Forms of Capital" (1986); Masculine Domination (1998/2001)',
    recallAnchor:
      'Cultural capital converted to "merit" via misrecognition -> symbolic violence with the victim’s unwitting consent.',
  },
  {
    id: 'butler-performativity-intelligibility',
    name: 'Judith Butler: Gender Performativity, Citationality & Intelligibility',
    tier: 'Advanced',
    subfield: 'Social Construction, Kinds & Ideology',
    definition:
      'Judith Butler argues that gender is a performative effect of reiterated norms and linguistic citations rather than an inner essence, establishing culturally "intelligible" subjects while casting non-conforming bodies into abjection.',
    intuitiveAnalogy:
      'Just as walking a dirt footpath daily wears down a groove that looks like a permanent geological trench, repeating gendered norms day after day creates the compelling illusion of a natural, timeless gender core behind the deeds.',
    mechanism:
      'Extending J.L. Austin’s performatives and Jacques Derrida’s iterability, Butler argues there is "no gender identity behind the expressions of gender"—the gendered subject is constituted *through* stylized repetition under constraint. Crucially, Butler rejects treating biological "sex" as an untouched pre-discursive base upon which culture paints "gender": the binary sex/gender grid itself enforces which lives register as humanly recognizable ("cultural intelligibility").',
    nuanceAndEdgeCases:
      'Butler emphatically rejects the voluntarist caricature ("choosing gender out of a closet like a morning outfit"): performativity is coerced, constrained iteration—subversion happens only from within obligatory repetition (e.g., parodic drag exposing the absence of an original).',
    argueAndTeachPlaybook:
      'Always crush the "theatrical choice" misreading early: Butler uses "performative" in Austin’s constitutive sense (an utterance/act producing what it names), not Goffman’s conscious stage-acting.',
    linkedConceptIds: [
      'social-realism-constitutive-causal',
      'haslanger-focal-analysis-debates',
      'foucault-disciplinary-biopower',
      'hacking-looping-effects',
    ],
    linkedSuiteIds: ['phenomenology', 'recent-philosophy', 'ethics'],
    primarySource:
      'Butler, Gender Trouble (1990), Chs. 1 & 3; Bodies That Matter (1993), Intro & Ch. 1',
    recallAnchor:
      'Performativity != voluntary theater; gender is the retroactively natural-looking effect of coerced normative citation.',
  },
  {
    id: 'ideological-naturalization',
    name: 'Reification, Naturalization & False Necessity',
    tier: 'Basic',
    subfield: 'Social Construction, Kinds & Ideology',
    definition:
      'Ideological naturalization—and Lukácsian reification—occurs when contingent, humanly created social relations, hierarchies, and institutions come to be perceived as immutable, thing-like laws of nature beyond political revision.',
    intuitiveAnalogy:
      'Treating a border wall or a forty-hour wage contract as morally identical to gravity or tectonic plates mistakes human agreements for physical necessity.',
    mechanism:
      'Once institutional statuses and unequal divisions of labor repeat across generations inside everyday Background habits and material environments, agents lose awareness of their collective authorship. Treating historically constructed categories (racial hierarchies, patriarchal roles, market rules) as biological or natural necessities forecloses collective amelioration—turning critique into apparent rebellion against nature.',
    nuanceAndEdgeCases:
      'Naturalization does not always operate through explicit false theories ("genes demand hierarchy"); it succeeds most quietly when institutional defaults simply go unquestioned as "the way things are."',
    argueAndTeachPlaybook:
      'Pair Searle and Haslanger with Marx/Lukács: every social ontology inquiry begins with de-reification—exposing the hidden collective human practices sustaining what looks like unchangeable nature.',
    linkedConceptIds: [
      'status-functions',
      'haslanger-schemas-resources',
      'bourdieu-capital-symbolic-violence',
      'ameliorative-construction',
    ],
    linkedSuiteIds: ['political-philosophy', 'philosophical-schools', 'metaphysics'],
    primarySource:
      'Haslanger, Resisting Reality (2012), Chs. 15–17; Georg Lukács, History and Class Consciousness (1923)',
    recallAnchor:
      'Reification / Naturalization = mistaking contingent human social conventions for unalterable laws of nature.',
  },

  // =========================================================================
  // 4. Epistemic Injustice & Silencing (6)
  // =========================================================================
  {
    id: 'fricker-preemptive-identity-power',
    name: 'Preemptive Testimonial Injustice, Identity Power & Epistemic Virtues',
    tier: 'Intermediate',
    subfield: 'Epistemic Injustice & Silencing',
    definition:
      'Miranda Fricker extends epistemic injustice beyond explicit courtroom disbelief to *preemptive testimonial injustice* (where prejudiced gatekeepers never solicit marginalized voices at all), remediable through the hybrid virtues of testimonial and hermeneutical justice.',
    intuitiveAnalogy:
      'Ignoring a witness on the stand is transactional testimonial injustice; never inviting a neighborhood resident to the zoning board meeting because you assume "people like them have nothing useful to add" is preemptive testimonial injustice.',
    mechanism:
      'Identity power operates imaginatively through shared stereotypes before a single word is spoken, filtering who counts as a credible informant. To counter both active disbelief and silent exclusion, Fricker proposes reflective corrective virtues: *testimonial justice* (detecting and neutralizing identity prejudice in one’s spontaneous credibility assessments) and *hermeneutical justice* (holding an alert, non-defensive openness when a marginalized speaker struggles to articulate an experience using dominant concepts).',
    nuanceAndEdgeCases:
      'Critics (Anderson 2012, Dotson 2014) warn that Fricker’s focus on *individual* hearer virtues leaves structural and institutional epistemic barriers intact unless paired with collective institutional reform (e.g., algorithmic transparency and inclusive epistemic spaces).',
    argueAndTeachPlaybook:
      'Distinguish Elizabeth Anderson’s structural critique from Fricker’s virtue ethics: individual open-mindedness matters, yet structural integration of knowers is indispensable when institutions design who even gets a microphone.',
    linkedConceptIds: [
      'epistemic-injustice',
      'epistemic-silencing',
      'medina-epistemic-friction',
      'pohlhaus-willful-ignorance',
    ],
    linkedSuiteIds: ['epistemology', 'ethics', 'ai-ethics'],
    primarySource: 'Fricker, Epistemic Injustice (2007), Chs. 1, 4, 6–7; Elizabeth Anderson (2012)',
    recallAnchor:
      'Preemptive = silenced by never being asked; Hermeneutical virtue = listening sensitively across conceptual gaps.',
  },
  {
    id: 'medina-epistemic-friction',
    name: 'José Medina: Epistemic Friction, Meta-Blindness & Credibility Excess',
    tier: 'Advanced',
    subfield: 'Epistemic Injustice & Silencing',
    definition:
      'José Medina critiques Fricker by arguing that credibility operates comparatively so excess credibility for elites harms marginalized speakers, while privilege breeds active epistemic vices—arrogance, laziness, and meta-blindness—curable only through *epistemic friction*.',
    intuitiveAnalogy:
      'When a boss is praised unconditionally for every hunch, the boss stops checking facts (arrogance) and stops noticing their blind spots (meta-blindness), while dissenting junior workers’ comparative credibility plummets.',
    mechanism:
      'Medina identifies three epistemic vices of privilege—epistemic arrogance, laziness, and closed-mindedness—which interlock into *meta-blindness* (being blind to one’s own blindness). Conversely, marginalized subjects often cultivate *epistemic virtues* of humility, curiosity, and "kaleidoscopic consciousness" (expanding Du Bois’s double consciousness) by having to navigate dominant and subaltern worlds simultaneously. Progress requires institutionalizing agonistic epistemic friction between competing standpoints.',
    nuanceAndEdgeCases:
      'Unlike naive standpoint romanticism, Medina avoids claiming oppressed people are automatically infallible; rather, navigating asymmetric power creates *contingent epistemic advantages* regarding blind spots that privileged insiders overlook.',
    argueAndTeachPlaybook:
      'Pinpoint the exact point where Medina breaks from Fricker: for Fricker, credibility isn’t zero-sum so excess rarely commits injustice; for Medina, credibility is comparative in social contests, making excess and deficit two halves of one unjust economy.',
    linkedConceptIds: [
      'epistemic-injustice',
      'fricker-preemptive-identity-power',
      'mills-white-ignorance',
      'hooks-margin-to-center',
    ],
    linkedSuiteIds: ['epistemology', 'political-philosophy', 'ethics'],
    primarySource: 'Medina, The Epistemology of Resistance (2013), Chs. 1–2 & 5',
    recallAnchor:
      'Privilege breeds arrogance + laziness + meta-blindness; comparative credibility excess hurts marginalized rivals.',
  },
  {
    id: 'pohlhaus-willful-ignorance',
    name: 'Gaile Pohlhaus Jr.: Relational Knowing & Willful Hermeneutical Ignorance',
    tier: 'Advanced',
    subfield: 'Epistemic Injustice & Silencing',
    definition:
      'Gaile Pohlhaus Jr. challenges Fricker’s picture of a single unified hermeneutical pool, showing that marginalized knowers build rich alternative concepts that dominant knowers actively ignore through *willful hermeneutical ignorance*.',
    intuitiveAnalogy:
      'When sailors invent precise terms for dangerous coastal currents, landlocked officials who dismiss those terms as "superstitious slang" do not suffer from a missing vocabulary—they willfully refuse to learn someone else’s valid tools.',
    mechanism:
      'Because knowing is both *situated* (shaped by social location) and *interdependent* (relying on shared concepts), marginalized communities routinely craft distinct interpretive resources tracking experiences invisible from dominant positions (e.g., "code-switching," "microaggressions," "racial battle fatigue"). Dominant knowers, insulated by privilege, refuse to acquire or trust those subaltern concepts because doing so would disrupt their comfortable worldview.',
    nuanceAndEdgeCases:
      'Pohlhaus’s willful hermeneutical ignorance directly inspires Kristie Dotson’s category of *contributory injustice* (2012), marking a crucial shift from Fricker’s "no-fault structural gap" toward culpable agential-structural resistance by dominant knowers.',
    argueAndTeachPlaybook:
      'Ask students: "In a society where Black feminist theorists already coined intersectionality and controlling images, is dominant dismissal still a Frickerian hermeneutical gap?" No—it is Pohlhausian willful ignorance / Dotson’s contributory injustice.',
    linkedConceptIds: [
      'epistemic-silencing',
      'epistemic-injustice',
      'mills-white-ignorance',
      'collins-matrix-standpoint',
    ],
    linkedSuiteIds: ['epistemology', 'recent-philosophy', 'applied-philosophy'],
    primarySource:
      'Pohlhaus Jr., "Relational Knowing and Epistemic Injustice: Toward a Theory of Willful Hermeneutical Ignorance" (Hypatia, 2012)',
    recallAnchor:
      'Subaltern concepts already exist; dominant knowers commit willful hermeneutical ignorance by refusing to learn them.',
  },
  {
    id: 'dotson-three-orders-oppression',
    name: 'Kristie Dotson: First-, Second-, and Third-Order Epistemic Oppression',
    tier: 'Expert',
    subfield: 'Epistemic Injustice & Silencing',
    definition:
      'Kristie Dotson systematizes epistemic oppression into three escalating orders—differentiating exclusions fixable within current epistemic rules (1st/2nd order) from *third-order* oppression embedded inside the foundational resilience of the epistemological system itself.',
    intuitiveAnalogy:
      'First-order oppression is a biased referee misapplying the game’s rules; second-order is a rulebook missing a vital foul category; third-order is the stadium’s entire scoring framework systematically rejecting any evidence outside its own self-protecting criteria.',
    mechanism:
      'First-order epistemic oppression (like standard testimonial injustice) arises from epistemic inefficiency/prejudice within an adequate shared system. Second-order oppression (like hermeneutical and contributory injustice) reflects insufficient or ignored shared epistemic resources. Third-order epistemic oppression (irreducible epistemic exclusion) persists because the dominant epistemological system’s core standards of evidence, plausibility, and coherence actively insulate it from external counter-paradigms—requiring transformative epistemic revolution rather than internal tweaking.',
    nuanceAndEdgeCases:
      'Dotson highlights the *paradox of epistemic resilience*: a stable epistemology rightly resists wild anomalies to preserve knowledge, yet that very stability turns oppressive when it immunizes dominant knowledge systems against marginalized reality.',
    argueAndTeachPlaybook:
      'Use Dotson (2014) to evaluate proposed remedies: if a problem is 3rd-order, hiring an implicit-bias trainer (1st-order) or adding one vocabulary word (2nd-order) fails because the system’s evidentiary gates exclude foundational critique.',
    linkedConceptIds: [
      'epistemic-silencing',
      'pohlhaus-willful-ignorance',
      'epistemic-injustice',
      'mills-ideal-theory-ideology',
    ],
    linkedSuiteIds: ['epistemology', 'philosophy-of-science', 'recent-philosophy'],
    primarySource: 'Dotson, "Conceptualizing Epistemic Oppression" (Social Epistemology, 2014)',
    recallAnchor:
      '1st order = inefficiency/prejudice inside system; 2nd = missing/ignored shared concepts; 3rd = resilient epistemic system blocks external critique.',
  },
  {
    id: 'langton-illocutionary-disablement',
    name: 'Rae Langton: Speech Acts, Illocutionary Disablement & Silencing',
    tier: 'Advanced',
    subfield: 'Epistemic Injustice & Silencing',
    definition:
      'Applying J.L. Austin’s speech-act taxonomy, Rae Langton argues that inegalitarian pornography can *subordinate* women and *silence* them—not merely physically or perlocutionarily, but via *illocutionary disablement*, rendering women’s refusals pragmatically misfired.',
    intuitiveAnalogy:
      'An actor onstage shouts "Fire!" during a play and the audience applauds instead of evacuating: the actor spoke the exact English words (locution), yet theatrical context stripped the utterance of its force as a real warning (illocution).',
    mechanism:
      'Austin separates *locution* (utterance meaning), *illocution* (what act is performed *in* saying it—warning, marrying, refusing), and *perlocution* (downstream causal effects). When institutional or cultural scripts (like pornographic depictions claiming "no means yes") alter felicity conditions for uptake, a woman’s clear verbal "no" achieves locution yet fails to secure illocutionary uptake as a genuine refusal—disabling her agency at the level of illocution itself.',
    nuanceAndEdgeCases:
      'Critics (Ronald Dworkin, Daniel Jacobson) dispute whether pornography enjoys the formal institutional authority required for Austinian illocutionary misfire, leading Langton and Ishani Maitra to refine theories of informal, conversational authority and accommodation.',
    argueAndTeachPlaybook:
      'Make students draw Austin’s 3 columns on the board: Physical blocking = locutionary silencing; Saying "no" and being ignored = perlocutionary frustration; Saying "no" and having it heard as coy consent = illocutionary disablement.',
    linkedConceptIds: [
      'epistemic-silencing',
      'searle-declarations-background',
      'manne-himpathy-gaslighting',
      'butler-performativity-intelligibility',
    ],
    linkedSuiteIds: ['applied-philosophy', 'political-philosophy', 'ethics'],
    primarySource:
      'Langton, "Speech Acts and Unspeakable Acts" (Philosophy & Public Affairs, 1993); Sexual Solipsism (2009)',
    recallAnchor:
      'Illocutionary disablement: speaker utters clear locution ("no"), yet misogynistic uptake rules block it from counting as refusal.',
  },
  {
    id: 'manne-himpathy-gaslighting',
    name: 'Kate Manne & Kate Abramson: Misogyny, Himpathy & Epistemic Gaslighting',
    tier: 'Intermediate',
    subfield: 'Epistemic Injustice & Silencing',
    definition:
      'Kate Manne redefines misogyny structurally as the hostile policing of patriarchal norms—manifesting in *himpathy* toward perpetrators—while Kate Abramson dissects *gaslighting* as a targeted assault dismantling a victim’s standing as an independent epistemic agent.',
    intuitiveAnalogy:
      'If sexism is the ideological handbook justifying unequal gender roles, misogyny is the enforcement arm punishing women who step out of line—while gaslighting tries to convince the target her own moral and perceptual compass is broken.',
    mechanism:
      'In Down Girl, Manne shifts misogyny away from "hatred inside every individual man’s heart" (the naive psychological reading) to a structural law-enforcement mechanism rewarding compliant women and punishing perceived infractions, coupled with *himpathy* (excessive sympathy shielding privileged male wrongdoers). Abramson (2014) demonstrates that gaslighting goes beyond normal disagreement or testimonial dismissal: by systematically questioning the target’s basic rationality and reality-testing, the gaslighter tries to eliminate them as a credible source of counter-evidence altogether.',
    nuanceAndEdgeCases:
      'Both Manne and Abramson warn against the "psychology-trap": treating misogyny as purely private hatred or gaslighting as honest difference of opinion hides the structural social power enabling perpetrators to remain untouchable.',
    argueAndTeachPlaybook:
      'Draw the sharp contrast between Fricker’s testimonial injustice (deflating a speaker’s credibility on claim p) and Abramson’s gaslighting (destroying the target’s self-trust in their very capacity to judge reality).',
    linkedConceptIds: [
      'epistemic-injustice',
      'epistemic-silencing',
      'langton-illocutionary-disablement',
      'haslanger-schemas-resources',
    ],
    linkedSuiteIds: ['epistemology', 'ethics', 'applied-philosophy'],
    primarySource:
      'Manne, Down Girl: The Logic of Misogyny (2018), Chs. 2 & 6; Abramson, "Turning Up the Lights on Gaslighting" (2014)',
    recallAnchor:
      'Sexism = rationalizing ideology; Misogyny = patriarchal policing + himpathy; Gaslighting = eroding epistemic self-trust.',
  },

  // =========================================================================
  // 5. Recognition, Redistribution & Critical Theory (6)
  // =========================================================================
  {
    id: 'fraser-bivalent-justice',
    name: 'Nancy Fraser: Perspectival Dualism & Participatory Parity',
    tier: 'Intermediate',
    subfield: 'Recognition, Redistribution & Critical Theory',
    definition:
      'Against Axel Honneth’s normative monism, Nancy Fraser defends *perspectival dualism*: economic maldistribution and cultural misrecognition are co-fundamental, non-reducible dimensions of social injustice unified by the norm of *participatory parity*.',
    intuitiveAnalogy:
      'A queer minimum-wage worker suffers both from low pay (class maldistribution) and stigmatized legal status (status misrecognition): neither higher cultural praise alone nor a small tax rebate alone fixes both dimensions simultaneously.',
    mechanism:
      'Fraser models recognition not as a Hegelian psychological need for self-esteem, but as an objective institutional issue of *status subordination* (whether institutionalized cultural patterns prevent someone from interacting as a peer). Her benchmark of *participatory parity* requires two conditions: an objective material condition (independent resource voice) and an intersubjective condition (institutionalized equal respect). Later, Fraser adds a third political dimension: *representation* (who gets standing inside the political frame).',
    nuanceAndEdgeCases:
      'Crucially, Fraser’s "status model" avoids locking communities into rigid group identities ("identity politics" reification) by focusing on dismantling institutionalized patterns of subordination rather than demanding psychological affirmation of authentic inner essences.',
    argueAndTeachPlaybook:
      'Use Fraser’s two-part critique against Honneth: (1) collapsing market exploitation into "disrespect" misses impersonal market dynamics; (2) tying justice to psychic self-esteem risks policing subjective feelings instead of institutional parity.',
    linkedConceptIds: [
      'recognition-theory',
      'fraser-affirmative-transformative-misframing',
      'honneth-recognition-ideology',
      'five-faces-social-connection',
    ],
    linkedSuiteIds: ['political-philosophy', 'ethics', 'recent-philosophy'],
    primarySource:
      'Fraser & Honneth, Redistribution or Recognition? (2003), Ch. 1; Fraser, Scales of Justice (2008)',
    recallAnchor:
      'Fraser Status Model: Maldistribution + Misrecognition (+ Misrepresentation) -> Unified by Participatory Parity.',
  },
  {
    id: 'fraser-affirmative-transformative-misframing',
    name: 'Affirmative vs. Transformative Remedies & Political Misframing',
    tier: 'Expert',
    subfield: 'Recognition, Redistribution & Critical Theory',
    definition:
      'Nancy Fraser distinguishes *affirmative* remedies (patching surface outcomes while leaving structures intact) from *transformative* remedies (restructuring deep economic and cultural generative mechanisms), and identifies *misframing* as a third-order political injustice in globalized society.',
    intuitiveAnalogy:
      'Handing out umbrellas while keeping a leaky roof intact is affirmative; rebuilding the roof trusses is transformative. Excluding neighbors downstream from the town meeting deciding dam releases is political misframing.',
    mechanism:
      'In her 2×2 matrix, affirmative redistribution (means-tested welfare) and affirmative recognition (mainstream group-identity multiculturalism) preserve underlying class divisions and reified group boundaries—often provoking resentment against stigmatized beneficiaries. Transformative redistribution (universal socialized ownership/decommodification) and transformative recognition (deconstructing rigid binary identities) dissolve the root hierarchies. In Scales of Justice (2008), Fraser warns that global supply chains create *abnormal justice* where Westphalian nation-state framing excludes affected global subjects (*misframing*).',
    nuanceAndEdgeCases:
      'To avoid paralysis between utopian transformation and pragmatic reform, Fraser later introduces *non-reformist reforms*: policies pursuing immediate affirmative relief in ways that progressively shift structural power toward long-term transformation.',
    argueAndTeachPlaybook:
      'Map any policy onto Fraser’s 2×2 grid plus her three "whats/whos" (redistribution = what, recognition = what, framing = who counts as a member of justice).',
    linkedConceptIds: [
      'fraser-bivalent-justice',
      'five-faces-social-connection',
      'young-responsibility-parameters',
      'critical-theory-immanent-critique',
    ],
    linkedSuiteIds: ['political-philosophy', 'applied-philosophy', 'recent-philosophy'],
    primarySource:
      'Fraser, Justice Interruptus (1997), Ch. 1; Scales of Justice (2008), Chs. 2–3',
    recallAnchor:
      'Affirmative = surface outcome patch; Transformative = restructure deep generative matrix; Misframing = wrong political boundary ("who").',
  },
  {
    id: 'honneth-recognition-ideology',
    name: 'Axel Honneth: Recognition as Ideology & Pathologies of Recognition',
    tier: 'Expert',
    subfield: 'Recognition, Redistribution & Critical Theory',
    definition:
      'Addressing Althusserian and Butlerian critiques, Axel Honneth distinguishes genuinely emancipatory recognition from *ideological recognition*, where symbolic praise induces subordinated agents to embrace oppressive roles without material or institutional power.',
    intuitiveAnalogy:
      'Praising underpaid nurses as "selfless angels" or gig workers as "empowered micro-entrepreneurs" flatters their identity while withholding fair wages, job security, and decision-making power—turning recognition itself into a velvet chain.',
    mechanism:
      'To count as *authentic* rather than ideological, recognition must be (1) positive in evaluative content, (2) credible in light of institutional rationality, and (3) backed by material, legal, and institutional conditions that genuinely enable the promised autonomy. Ideological recognition delivers purely rhetorical or affective affirmation while systematically denying the structural prerequisites for realizing that respected identity.',
    nuanceAndEdgeCases:
      'Honneth’s shift preserves his Hegelian recognition framework against Louis Althusser’s claim that *all* interpellation ("Hey, you there!") is inevitably subjection: Honneth provides normative criteria separating empowering from ideological recognition.',
    argueAndTeachPlaybook:
      'Use Honneth’s 2007 criteria as an instant bullshit-detector for corporate or political rhetoric: check whether symbolic praise is backed by material/institutional realization conditions.',
    linkedConceptIds: [
      'recognition-theory',
      'fraser-bivalent-justice',
      'bourdieu-capital-symbolic-violence',
      'critical-theory-immanent-critique',
    ],
    linkedSuiteIds: ['political-philosophy', 'ethics', 'philosophical-schools'],
    primarySource: 'Honneth, "Recognition as Ideology" (in Recognition and Power, 2007)',
    recallAnchor:
      'Ideological recognition = credible-sounding praise WITHOUT institutional/material preconditions for autonomy.',
  },
  {
    id: 'taylor-politics-of-recognition',
    name: 'Charles Taylor: Politics of Equal Dignity vs. Politics of Difference',
    tier: 'Basic',
    subfield: 'Recognition, Redistribution & Critical Theory',
    definition:
      'Charles Taylor traces how modern democracy forged a tension between a universal *politics of equal dignity* (difference-blind identical rights for all) and a *politics of difference* (recognizing distinct cultural identities and historical particularity).',
    intuitiveAnalogy:
      'Treating every student identically by offering exams strictly in one dominant language honors formal blindness (equal dignity), yet fails to recognize minority linguistic communities whose survival requires differentiated institutional accommodation (politics of difference).',
    mechanism:
      'Because human identity is *dialogically constituted* through exchanges with significant others rather than monologically invented in isolation, misrecognition inflicts real moral harm ("a crippling self-hatred"). While difference-blind liberalism demands uniform individual rights, the politics of difference argues that "blindness" often covertly universalizes the dominant culture—requiring asymmetric accommodations (e.g., Quebec language protections or indigenous self-government) provided fundamental core rights remain safeguarded.',
    nuanceAndEdgeCases:
      'Taylor carefully distinguishes *equal respect* for basic human worth from automatic *presumption of equal aesthetic/intellectual merit*—while warning against ethnocentric arrogance that refuses genuine fusion of Gadamerian horizons when judging other cultures.',
    argueAndTeachPlaybook:
      'Keep Taylor’s crucial historical insight visible: *both* the politics of equal dignity and the politics of difference grew out of the same modern collapse of aristocratic honor (*honour* -> universal *dignity* + authentic *identity*).',
    linkedConceptIds: [
      'recognition-theory',
      'fanon-alienated-recognition',
      'fraser-bivalent-justice',
      'five-faces-social-connection',
    ],
    linkedSuiteIds: ['political-philosophy', 'ethics', 'phenomenology'],
    primarySource: 'Taylor, "The Politics of Recognition" (1992)',
    recallAnchor:
      'Dialogical self -> Misrecognition harms; Equal Dignity (blind identical rights) vs. Difference (acknowledging particularity).',
  },
  {
    id: 'fanon-alienated-recognition',
    name: 'Frantz Fanon: Colonial Asymmetric Recognition & Racialized Alienation',
    tier: 'Advanced',
    subfield: 'Recognition, Redistribution & Critical Theory',
    definition:
      'In Black Skin, White Masks (1952), Frantz Fanon radically revises Hegel’s master-slave dialectic to show that under anti-Black colonialism, recognition is structurally foreclosed—leaving the colonized subject alienated under an imposed "epidermal racial schema."',
    intuitiveAnalogy:
      'Whereas Hegel’s lord and bondsman wage a symmetrical life-and-death struggle that reverses into mutual self-consciousness, the colonial master neither desires the colonized person’s recognition nor fears their labor—blocking reciprocity unless broken by revolutionary struggle.',
    mechanism:
      'Expanding Sartre and Merleau-Ponty into critical race phenomenology, Fanon shows how the white gaze ("Look, a Negro!") shatters the colonized subject’s ordinary bodily schema, pinning them inside a historico-racial and epidermal schema authored by white supremacy. Even when colonial masters grant formal legal emancipation from above without struggle, the colonized subject remains caught seeking validation inside white cultural standards rather than achieving sovereign reciprocity.',
    nuanceAndEdgeCases:
      'Fanon diagnoses *alienation* as simultaneously psychological, linguistic, and material-colonial—warning against any naive recognition politics that begs the oppressor for validation instead of dismantling colonial structures.',
    argueAndTeachPlaybook:
      'Make the Hegel-Fanon divergence explicit: in Hegel’s *Phenomenology*, the master wants recognition from the slave; in Fanon’s colonial world, the master wants only *work* and treats the colonized as outside reciprocal recognition altogether.',
    linkedConceptIds: [
      'recognition-theory',
      'taylor-politics-of-recognition',
      'racial-contract',
      'bourdieu-capital-symbolic-violence',
    ],
    linkedSuiteIds: ['phenomenology', 'political-philosophy', 'recent-philosophy'],
    primarySource: 'Fanon, Black Skin, White Masks (1952), Chs. 5 & 7 ("The Negro and Recognition")',
    recallAnchor:
      'Fanon vs. Hegel: colonial master seeks labor, not recognition; white gaze replaces bodily schema with epidermal racial schema.',
  },
  {
    id: 'critical-theory-immanent-critique',
    name: 'Immanent Critique vs. External Moralizing in Social Philosophy',
    tier: 'Advanced',
    subfield: 'Recognition, Redistribution & Critical Theory',
    definition:
      'Frankfurt School critical theory (Honneth, Fraser, Jaeggi) practices *immanent critique*—evaluating institutions not against abstract utopian blueprints imported from outside, but by exposing contradictions between society’s own legitimating norms and its actual practices.',
    intuitiveAnalogy:
      'Rather than lecturing a chess player about basketball rules (external critique), immanent critique shows how the player’s own declared rules of fairness systematically contradict the hidden loaded dice they keep using.',
    mechanism:
      'Rooted in Hegel and Marx and refined by Honneth (normative reconstruction) and Rahel Jaeggi (critique of forms of life), immanent critique identifies normative promises already institutionalized in modern societies (equality of opportunity, legal autonomy, meritocracy) and demonstrates structurally why existing arrangements both require and systematically betray those promises.',
    nuanceAndEdgeCases:
      'A classic peril of pure immanent critique—addressed by Fraser and Mills—is conservatism: if existing norms themselves are racially or patriarchally tainted (e.g., the Racial Contract’s norm of white equality), purely internal standards must be widened with transformative critique.',
    argueAndTeachPlaybook:
      'Show students why Honneth’s *Freedom’s Right* and Mills’s critique of American liberalism both leverage immanent contradictions while differing on how radically existing canons must be rebuilt.',
    linkedConceptIds: [
      'recognition-theory',
      'honneth-recognition-ideology',
      'fraser-affirmative-transformative-misframing',
      'mills-ideal-theory-ideology',
    ],
    linkedSuiteIds: ['political-philosophy', 'philosophical-schools', 'ethics'],
    primarySource:
      'Honneth, Freedom’s Right (2011/2014); Rahel Jaeggi, Critique of Forms of Life (2014/2018)',
    recallAnchor:
      'Immanent critique = measure society against the legitimating promises its own institutions claim to embody.',
  },

  // =========================================================================
  // 6. Structural Oppression, Race & Gender (6)
  // =========================================================================
  {
    id: 'frye-birdcage-oppression',
    name: 'Marilyn Frye: The Birdcage Analogy & Double Binds of Oppression',
    tier: 'Basic',
    subfield: 'Structural Oppression, Race & Gender',
    definition:
      'Marilyn Frye illustrates structural oppression through a birdcage: examining any single wire up close makes confinement look mysterious or trivial, whereas stepping back to take a macroscopic view reveals an interlocking network of barriers and double binds.',
    intuitiveAnalogy:
      'If you press your nose two inches from a single steel wire in a birdcage, you ask "Why doesn’t the bird just fly around that wire?" Only by stepping back do you see the cage of criss-crossing wires leaving zero exit.',
    mechanism:
      'Frye defines oppression strictly as being pressed, molded, or immobilized by systematic, interconnected structures—in contrast to ordinary human suffering or isolated frustration. A hallmark symptom of oppression is the *double bind*: situations in which every available option exposes the agent to penalty, censure, or deprivation (e.g., women penalized as "prudes" if sexually reserved yet "easy/unrespectable" if sexually expressive; assertive leaders praised in men yet penalized as "abrasive" in women).',
    nuanceAndEdgeCases:
      'Because privileged observers focus microscopically on individual incidents (one joke, one held door, one dress code), they accuse oppressed groups of "hypersensitivity"—missing how single wires interlock into a structural cage.',
    argueAndTeachPlaybook:
      'Deploy Frye’s birdcage whenever an interlocutor isolates one tiny micro-incident ("What’s the big deal about one comment?"): the issue is never a lone wire, but its systematic lock with economic, legal, and cultural wires.',
    linkedConceptIds: [
      'five-faces-social-connection',
      'collins-matrix-standpoint',
      'hooks-margin-to-center',
      'manne-himpathy-gaslighting',
    ],
    linkedSuiteIds: ['ethics', 'political-philosophy', 'applied-philosophy'],
    primarySource: 'Frye, "Oppression" in The Politics of Reality: Essays in Feminist Theory (1983)',
    recallAnchor:
      'Microscopic view = one harmless wire; Macroscopic view = interlocking birdcage + no-win double binds.',
  },
  {
    id: 'hooks-margin-to-center',
    name: 'bell hooks: Margin to Center & Interlocking Matrix Critique',
    tier: 'Basic',
    subfield: 'Structural Oppression, Race & Gender',
    definition:
      'In Feminist Theory: From Margin to Center (1984), bell hooks critiques white bourgeois feminism for universalizing middle-class professional problems, urging theory to begin from the lived epistemic standpoint of those at the racialized, working-class margins.',
    intuitiveAnalogy:
      'People living on the outer edge of town must travel across both the margins and the city center daily to survive, whereas wealthy downtown residents rarely cross the tracks—giving marginalized observers a panoramic view of the whole system.',
    mechanism:
      'hooks challenges Betty Friedan’s *The Feminine Mystique* for treating bored suburban housewives seeking careers as the universal plight of women, ignoring Black and working-class women who had long worked grueling, underpaid jobs outside the home. Treating "patriarchy, white supremacy, and capitalism" as an interlocking politic of domination, hooks argues moving marginalized experiences from margin to center transforms feminist goals from gaining an equal slice of elite male power into ending domination itself.',
    nuanceAndEdgeCases:
      'Notice hooks’s radical reframing of power: equality with oppressed working-class men inside an exploitative hierarchy offers no real liberation; liberation requires transforming intersecting class, race, and gender domination simultaneously.',
    argueAndTeachPlaybook:
      'Contrast "inclusion into an unchanged center" with hooks’s "margin-to-center transformation": centering Black working-class women changes the very definition of emancipation, family, labor, and solidarity.',
    linkedConceptIds: [
      'collins-matrix-standpoint',
      'frye-birdcage-oppression',
      'medina-epistemic-friction',
      'five-faces-social-connection',
    ],
    linkedSuiteIds: ['political-philosophy', 'epistemology', 'ethics'],
    primarySource: 'bell hooks, Feminist Theory: From Margin to Center (1984), Chs. 1–2',
    recallAnchor:
      'Margin-to-Center: bourgeois feminism forgets class/race; looking from the margin illuminates interlocking domination.',
  },
  {
    id: 'collins-matrix-standpoint',
    name: 'Patricia Hill Collins: Matrix of Domination, Controlling Images & Standpoint',
    tier: 'Intermediate',
    subfield: 'Structural Oppression, Race & Gender',
    definition:
      'Patricia Hill Collins synthesizes intersectionality, Black feminist epistemology, and structural sociology through the *matrix of domination*—mapping how race, class, gender, and nation interlock across four power domains while generating resistant "outsider-within" standpoints.',
    intuitiveAnalogy:
      'Black domestic workers entering affluent white households saw the intimate underside of elite life while remaining excluded from full family membership—an "outsider-within" vantage revealing contradictions insiders could not see.',
    mechanism:
      'Collins distinguishes *intersectionality* (how specific identities sit at overlapping axes of oppression) from the *matrix of domination* (how intersecting oppressions are socially organized across four domains: structural/legal policies, disciplinary bureaucratic surveillance, hegemonic cultural ideologies like *controlling images*, and everyday interpersonal interactions). Against positivist claims of disembodied neutrality, Black feminist epistemology grounds knowledge in lived dialogue, concrete experience, an ethic of caring, and personal accountability.',
    nuanceAndEdgeCases:
      'Collins rejects both "oppression Olympics" (additive counting of suffering) and total relativism: everyone occupies a distinct node inside the matrix where they may face subordination along one axis and privilege along another.',
    argueAndTeachPlaybook:
      'Make students trace any real social inequality through all four Collins domains (structural, disciplinary, hegemonic/ideological, interpersonal) to prevent reductive single-cause diagnoses.',
    linkedConceptIds: [
      'hooks-margin-to-center',
      'frye-birdcage-oppression',
      'epistemic-silencing',
      'pohlhaus-willful-ignorance',
    ],
    linkedSuiteIds: ['epistemology', 'political-philosophy', 'philosophy-of-science'],
    primarySource:
      'Collins, Black Feminist Thought (1990/2000), Chs. 1, 4, 11; "Learning from the Outsider Within" (1986)',
    recallAnchor:
      'Matrix of Domination = 4 domains (Structural, Disciplinary, Hegemonic, Interpersonal) + Outsider-Within standpoint.',
  },
  {
    id: 'mills-white-ignorance',
    name: 'Charles W. Mills: White Ignorance & Inverted Racial Epistemology',
    tier: 'Intermediate',
    subfield: 'Structural Oppression, Race & Gender',
    definition:
      'Developing the epistemic core of The Racial Contract, Charles Mills theorizes "white ignorance" as a structurally produced, non-accidental cognitive pattern of selective attention, historical amnesia, and false belief sustaining racial domination.',
    intuitiveAnalogy:
      'If a town map erases every factory downstream and marks polluted waterways as pristine springs, locals relying on that map aren’t failing an IQ test—they are operating inside an institutionalized map of ignorance.',
    mechanism:
      'In "White Ignorance" (2007), Mills emphasizes that white ignorance encompasses both *absence of true belief* and *presence of active false belief* rooted in white racism or structural white group interest. Operating through racialized perception, textbook memory erasure, biased testimony uptake, and group-identity concepts, white ignorance is non-individualistic (non-white people can also absorb white-supremacist frames, and individual white knowers can resist it).',
    nuanceAndEdgeCases:
      'Crucially, Mills avoids biological essentialism: "white" in white ignorance names a *social-structural causal origin* in white supremacy rather than a genetic trait locked to skin color.',
    argueAndTeachPlaybook:
      'Correct the most common classroom distortion upfront: Mills’s "white ignorance" does NOT mean "every white person is ignorant and no one else can be"—it names ignorance *causally generated by white-supremacist social structures*.',
    linkedConceptIds: [
      'racial-contract',
      'mills-ideal-theory-ideology',
      'pohlhaus-willful-ignorance',
      'medina-epistemic-friction',
    ],
    linkedSuiteIds: ['epistemology', 'political-philosophy', 'recent-philosophy'],
    primarySource:
      'Mills, "White Ignorance" (in Race and Epistemologies of Ignorance, 2007); The Racial Contract (1997), Ch. 3',
    recallAnchor:
      'White ignorance = structurally produced non-knowing and false racial memory, rooted in social hierarchy (not biology).',
  },
  {
    id: 'mills-ideal-theory-ideology',
    name: 'Charles W. Mills: Ideal Theory as Ideology & Non-Ideal Rectification',
    tier: 'Expert',
    subfield: 'Structural Oppression, Race & Gender',
    definition:
      'Charles Mills argues that dominant Rawlsian ideal theory is not an innocent model of justice, but an *ideological abstraction* that erases historical oppression, idealized-agent bias, and urgent duties of racial and gender rectification.',
    intuitiveAnalogy:
      'Designing emergency medicine strictly for frictionless, immortal bodies without fractures—and dismissing real injuries as "messy special-case deviations"—systematically leaves wounded patients untreated.',
    mechanism:
      'In "Ideal Theory as Ideology" (2005), Mills distinguishes descriptive *ideal-as-model* (simplifying reality to capture core mechanisms) from normative *ideal-as-idealized-model* (assuming an idealized ontology of equal, non-oppressed rational agents under strict compliance). Because actual history involves systematic non-compliance—racial slavery, colonialism, patriarchy—treating ideal theory as the mandatory starting point suppresses non-ideal corrective justice (reparations, desegregation, epistemic repair).',
    nuanceAndEdgeCases:
      'Rawlsian defenders like Tommie Shelby argue ideal principles (like fair equality of opportunity) still provide indispensable critical benchmarks for condemning racism; Mills rejoins that omitting rectificatory principles and idealized historical baselines chronically shapes what analytic philosophers treat as urgent.',
    argueAndTeachPlaybook:
      'Run the Mills vs. Shelby debate cleanly: grant Shelby that Rawls opposes racism personally and conceptually, then ask with Mills why *A Theory of Justice* left racial reparations and structural white supremacy off the table.',
    linkedConceptIds: [
      'racial-contract',
      'mills-white-ignorance',
      'dotson-three-orders-oppression',
      'critical-theory-immanent-critique',
    ],
    linkedSuiteIds: ['political-philosophy', 'recent-philosophy', 'epistemology'],
    primarySource:
      'Mills, "Ideal Theory as Ideology" (Hypatia, 2005); Black Rights / White Wrongs (2017); Tommie Shelby (2004)',
    recallAnchor:
      'Ideal-as-idealized-model != innocent physics frictionlessness; it ideologically erases non-ideal historical injustice and rectification.',
  },
  {
    id: 'young-responsibility-parameters',
    name: 'Iris Marion Young: Four Parameters of Social Connection Responsibility',
    tier: 'Intermediate',
    subfield: 'Structural Oppression, Race & Gender',
    definition:
      'To keep her forward-looking Social Connection Model from paralyzing individuals under infinite global obligations, Iris Marion Young specifies four practical parameters—power, privilege, interest, and collective ability—to guide collective political action.',
    intuitiveAnalogy:
      'When a neighborhood building floods from bad city drainage, everyone on the block shares civic connection, yet engineers holding city blueprints (power), upstairs landlords profiting from low fees (privilege), flooded tenants (interest), and existing tenant unions (collective ability) play distinct coordinating roles.',
    mechanism:
      'In Responsibility for Justice (2011), Young answers critics who worry shared global responsibility implies paralysis ("everyone is responsible for everything"). Agents must weigh: (1) *Power* (leverage over structural processes—multinationals vs. lone buyers), (2) *Privilege* (unfair benefits reaped from structural harm), (3) *Interest* (victims’ vital stake in organizing change rather than passive charity), and (4) *Collective ability* (pre-existing groups like universities, churches, or unions capable of rapid coordination).',
    nuanceAndEdgeCases:
      'Recognizing *interest* refuses paternalism: oppressed groups are not passive objects of privileged guilt, but primary moral-political agents whose leadership must steer structural transformation.',
    argueAndTeachPlaybook:
      'Notice how Young’s four parameters turn an abstract structural theory into an actionable organizer’s toolkit—defeating Martha Nussbaum’s worry that non-blaming responsibility breeds moral passivity.',
    linkedConceptIds: [
      'five-faces-social-connection',
      'fraser-affirmative-transformative-misframing',
      'frye-birdcage-oppression',
      'list-pettit-group-agency',
    ],
    linkedSuiteIds: ['political-philosophy', 'applied-philosophy', 'ethics'],
    primarySource: 'Young, Responsibility for Justice (2011), Ch. 5',
    recallAnchor:
      '4 Parameters against paralysis: Power + Privilege + Interest + Collective Ability.',
  },

  // =========================================================================
  // 7. Trust, Norms, Conventions & Social Power (6)
  // =========================================================================
  {
    id: 'lewis-convention-common-knowledge',
    name: 'David Lewis: Conventions, Coordination Games & Common Knowledge',
    tier: 'Basic',
    subfield: 'Trust, Norms, Conventions & Social Power',
    definition:
      'David Lewis models social conventions (like driving on the right or language meanings) not as explicit treaties, but as arbitrary yet self-enforcing regularity solutions to recurring coordination problems sustained by mutual expectations and *common knowledge*.',
    intuitiveAnalogy:
      'If our phone call cuts off mid-sentence, neither of us cares whether the original caller calls back or the recipient calls back—what matters is that we *both* follow the same rule so we don’t both get busy signals.',
    mechanism:
      'In a pure coordination game, everyone prefers matching choices (both drive right or both drive left) over mismatch. A behavioral regularity R in population P is a convention when (1) almost everyone conforms to R, (2) almost everyone expects almost everyone else to conform, (3) everyone has roughly the same preference to conform *given* others conform (conditional preference), and (4) these facts are *common knowledge* (I know p, you know p, I know you know p, etc.).',
    nuanceAndEdgeCases:
      'Conventions differ sharply from moral duties and Bicchieri’s social norms because they solve *coordination* rather than *mixed-motive collective action dilemmas* (like prisoner’s dilemmas): once a convention exists, nobody has an incentive to free-ride unilaterally.',
    argueAndTeachPlaybook:
      'Make students draw a quick 2×2 coordination payoff matrix (1,1 on diagonal; 0,0 off-diagonal) vs. a Prisoner’s Dilemma: Lewis explains diagonal coordination; Bicchieri explains norms needed to overcome temptation to defect.',
    linkedConceptIds: [
      'bicchieri-social-norms',
      'bicchieri-descriptive-vs-social-norms',
      'status-functions',
      'plural-subject-vs-planning',
    ],
    linkedSuiteIds: ['logic', 'recent-philosophy', 'philosophy-of-mind'],
    primarySource: 'David Lewis, Convention: A Philosophical Study (1969), Chs. 1–2',
    recallAnchor:
      'Convention = arbitrary solution to coordination problem + conditional conformity + common knowledge.',
  },
  {
    id: 'bicchieri-social-norms',
    name: 'Cristina Bicchieri: Social Norms, Expectations & Reference Networks',
    tier: 'Intermediate',
    subfield: 'Trust, Norms, Conventions & Social Power',
    definition:
      'Cristina Bicchieri defines a social norm as a behavioral rule to which individuals *conditionally* conform because they hold both empirical expectations (most in their reference network comply) and normative expectations (those others think they ought to comply).',
    intuitiveAnalogy:
      'Even if you privately dislike tipping 20% or wearing stiff formal attire, you conform because you see everyone in your social circle doing it (empirical expectation) AND expect social disapproval if you violate it (normative expectation).',
    mechanism:
      'Unlike David Lewis’s conventions (which require only empirical expectations in pure coordination games), social norms regulate *mixed-motive* situations where self-interest tempts defection. Compliance depends on a *reference network*—the specific group whose behavior and approval matter to the actor in that context—meaning two people in the same city may face entirely different norms if their reference networks differ.',
    nuanceAndEdgeCases:
      'Crucially, changing someone’s *personal moral belief* ("footbinding or littering is bad") often fails to shift behavior unless policy intervenes on *empirical and normative expectations* across the entire reference network simultaneously.',
    argueAndTeachPlaybook:
      'Use Bicchieri’s "expectation triad" diagnostic: if someone acts purely from personal conviction regardless of what others do or think, it’s a moral/personal rule—NOT a social norm.',
    linkedConceptIds: [
      'bicchieri-descriptive-vs-social-norms',
      'lewis-convention-common-knowledge',
      'hardin-vs-baier-trust',
      'haslanger-schemas-resources',
    ],
    linkedSuiteIds: ['ethics', 'applied-philosophy', 'cognitive-science'],
    primarySource:
      'Bicchieri, The Grammar of Society (2006), Ch. 1; Norms in the Wild (2017), Chs. 1–3',
    recallAnchor:
      'Social Norm = Conditional preference driven by Empirical Expectation (what others do) + Normative Expectation (what others approve/sanction).',
  },
  {
    id: 'bicchieri-descriptive-vs-social-norms',
    name: 'Descriptive Norms, Moral Rules & Pluralistic Ignorance',
    tier: 'Advanced',
    subfield: 'Trust, Norms, Conventions & Social Power',
    definition:
      'Bicchieri cleanly separates *descriptive norms* (relying solely on empirical expectations), *social norms* (combining empirical and normative expectations), and *moral rules* (unconditional personal beliefs), revealing how *pluralistic ignorance* locks harmful norms in place.',
    intuitiveAnalogy:
      'Every student in a seminar stays silent because they think everyone else already understands the dense reading—each privately holds confusion yet publicly signals fluency, locking the whole room in collective silence.',
    mechanism:
      'In *pluralistic ignorance*, the majority of a community privately rejects a practice (e.g., binge drinking, oppressive gender expectations, or silence before abuse) yet mistakenly believes most peers endorse it, because visible public compliance misleads everyone’s empirical and normative expectations. Conversely, *descriptive norms* (like following pedestrian traffic flow or choosing a crowded café) involve copying what others do for informational or coordination benefits without expecting social punishment for opting out.',
    nuanceAndEdgeCases:
      'Because people routinely infer private attitudes from public compliance (the correspondence bias), breaking pluralistic ignorance requires *trendsetters* or public preference revelation mechanisms that visibly update empirical and normative expectations together.',
    argueAndTeachPlaybook:
      'Draw the clean three-column table: Descriptive Norm (empirical expectation only) | Social Norm (empirical + normative expectations) | Moral Norm (unconditional personal conviction). Then ask how pluralistic ignorance traps people in the middle column.',
    linkedConceptIds: [
      'bicchieri-social-norms',
      'lewis-convention-common-knowledge',
      'ideological-naturalization',
      'lukes-three-faces-power',
    ],
    linkedSuiteIds: ['epistemology', 'ethics', 'cognitive-science'],
    primarySource: 'Bicchieri, Norms in the Wild (2017), Chs. 1 & 4; Grammar of Society (2006), Ch. 6',
    recallAnchor:
      'Descriptive = empirical only; Social = empirical + normative; Moral = unconditional; Pluralistic Ignorance = everyone privately dissents yet conforms publicly.',
  },
  {
    id: 'hardin-vs-baier-trust',
    name: 'Russell Hardin (Encapsulated Interest) vs. Annette Baier (Moral Goodwill Trust)',
    tier: 'Intermediate',
    subfield: 'Trust, Norms, Conventions & Social Power',
    definition:
      'Russell Hardin reduces trust to strategic expectation of *encapsulated interest* (A believes B values continuing their relationship), whereas Annette Baier characterizes trust as accepting *vulnerability* to another’s moral goodwill—exposing both healthy cooperation and immoral exploitation.',
    intuitiveAnalogy:
      'Hardin’s trust looks like relying on your neighborhood mechanic because she wants your repeat business next year; Baier’s trust looks like handing an infant to a babysitter—where you risk deep harm trusting goodwill rather than just repeat-game incentives.',
    mechanism:
      'Hardin analyzes trust strictly as a three-place cognitive judgment ("A trusts B with respect to X") grounded in B’s self-interested incentive to encapsulate A’s interest—making pure strangers or one-shot encounters impossible objects of genuine trust. Baier counters in "Trust and Antitrust" (1986) that trust requires relying on another’s competence *and* goodwill (leaving discretionary leeway rather than exhaustive contracts), while introducing a moral test for trust networks: does the trust relation survive full transparency about the motives sustaining it?',
    nuanceAndEdgeCases:
      'Baier famously observes that evil mafias and abusive masters rely on deep trust too—meaning trust is not automatically morally good! Her *transparency test* asks whether exposing why A trusts B (e.g., coercion, deception, or mutual care) destroys the trust itself.',
    argueAndTeachPlaybook:
      'Deploy Baier’s "morally rotten trust" insight: trust exists between mafia bosses or abusive partners too, which is why we need her *moral decency / antitrust test* rather than praising trust blindly.',
    linkedConceptIds: [
      'bicchieri-social-norms',
      'lewis-convention-common-knowledge',
      'plural-subject-vs-planning',
      'foucault-disciplinary-biopower',
    ],
    linkedSuiteIds: ['ethics', 'epistemology', 'applied-philosophy'],
    primarySource:
      'Hardin, Trust and Trustworthiness (2002), Ch. 1; Baier, "Trust and Antitrust" (Ethics, 1986)',
    recallAnchor:
      'Hardin = cognitive encapsulated self-interest; Baier = accepted vulnerability to goodwill + transparency test.',
  },
  {
    id: 'foucault-disciplinary-biopower',
    name: 'Michel Foucault: Panopticism, Disciplinary Power & Biopower',
    tier: 'Basic',
    subfield: 'Trust, Norms, Conventions & Social Power',
    definition:
      'Michel Foucault traces how modern institutions shifted from visible sovereign violence to productive *disciplinary power* (shaping compliant individuals via surveillance and normalization) and *biopower* (managing biological populations through statistics, health, and demographics).',
    intuitiveAnalogy:
      'In Jeremy Bentham’s Panopticon prison, inmates never know when the central guard is watching, so they internalize the gaze and police themselves—shifting power from external chains to self-monitoring habits.',
    mechanism:
      'Disciplinary power operates across prisons, factories, schools, and clinics through hierarchical observation, normalizing judgment, and the examination—producing individualized "cases" and docile, useful bodies. At the macro level, *biopower* treats the entire population as a biological species whose fertility, hygiene, longevity, and risk profiles must be calculated and optimized ("make live and let die"), intertwined inextricably with truth claims (*power/knowledge*).',
    nuanceAndEdgeCases:
      'Crucially, Foucault rejects the "repressive hypothesis" treating power as purely negative ("Thou shalt not"): modern power is *productive*—it manufactures desires, medical norms, identities, and scientific knowledges.',
    argueAndTeachPlaybook:
      'Warn against reading Foucault as a simple conspiracy theory: panoptic disciplinary power requires no mustache-twirling villain in the tower—the architectural and normalizing apparatus operates automatically even when the tower sits empty.',
    linkedConceptIds: [
      'lukes-three-faces-power',
      'butler-performativity-intelligibility',
      'bourdieu-habitus-field',
      'hacking-looping-effects',
    ],
    linkedSuiteIds: ['political-philosophy', 'philosophy-of-technology', 'phenomenology'],
    primarySource:
      'Foucault, Discipline and Punish (1975), Part 3 Ch. 3 ("Panopticism"); The History of Sexuality, Vol. 1 (1976), Part 5',
    recallAnchor:
      'Sovereign power = "take life"; Disciplinary = normalize individual bodies; Biopower = manage aggregate populations.',
  },
  {
    id: 'lukes-three-faces-power',
    name: 'Steven Lukes: The Three Dimensions (Faces) of Power',
    tier: 'Basic',
    subfield: 'Trust, Norms, Conventions & Social Power',
    definition:
      'Steven Lukes models social power across three progressively deeper dimensions: (1) prevailing in overt decision-making conflict, (2) controlling the agenda to suppress conflict, and (3) shaping latent beliefs and desires so dominated groups embrace their own subordination.',
    intuitiveAnalogy:
      'First-face power wins the courtroom vote; second-face power keeps the item off the meeting agenda completely; third-face power convinces citizens the grievance isn’t even an injustice worth wanting changed.',
    mechanism:
      'Building beyond Robert Dahl’s behavioralist focus on overt voting wins (1st face) and Bachrach & Baratz’s "non-decision-making" agenda control (2nd face), Lukes introduces the radical *third dimension*: power operates deepest when there is no observable conflict at all because social structures, media, and norms shape agents’ wants against their own *real interests*.',
    nuanceAndEdgeCases:
      'Lukes’s third face sparks fierce methodological debate: how can an observer distinguish genuine autonomous preferences from ideologically manipulated false consciousness without paternalistically claiming to know people’s "real interests" better than they do?',
    argueAndTeachPlaybook:
      'Step students up all three levels using a workplace dispute: (1) Management outvotes union; (2) Management blocks safety from union bargaining agendas; (3) Workers internalize hustle ideology and vote against safety rules themselves.',
    linkedConceptIds: [
      'foucault-disciplinary-biopower',
      'bourdieu-capital-symbolic-violence',
      'honneth-recognition-ideology',
      'ideological-naturalization',
    ],
    linkedSuiteIds: ['political-philosophy', 'epistemology', 'ethics'],
    primarySource: 'Lukes, Power: A Radical View (1974; 2nd ed. 2005), Chs. 1 & 3',
    recallAnchor:
      '1st face = win overt conflict; 2nd = keep off agenda; 3rd = shape desires so latent conflict stays silent.',
  },
];
