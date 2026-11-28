import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
  TeachingScript,
} from '../../../types/philosophy.ts';

export const SOCIAL_ADDED_CHAINS: ConceptualChain[] = [
  {
    id: 'grounding-to-conferralism-chain',
    title: 'From Status Functions to Anchoring, Conferralism & Looping Effects',
    subfield: 'Social Ontology & Institutional Facts',
    arcSummary:
      'Traces how analytic social ontology moved from Searle’s classic rule formula to disaggregated grounding/anchoring, context-sensitive conferralism, and interactive feedback loops.',
    synthesisTakeaway:
      'Social kinds are neither uniform global conventions nor imaginary fictions: they depend on distinct historical anchors, context-local conferrals, and self-modifying causal loops.',
    linkedConceptIds: [
      'status-functions',
      'searle-declarations-background',
      'epstein-grounding-anchoring',
      'asta-conferralism',
      'hacking-looping-effects',
      'social-realism-constitutive-causal',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Status Functions via Declarations',
        thinkerOrText: 'Searle, Making the Social World (2010)',
        claim:
          'Institutional reality emerges through collective recognition of Status Function Declarations ("X counts as Y in C"), generating desire-independent deontic powers.',
        transitionWhy:
          'Brian Epstein exposes a hidden ambiguity in Searle’s unitary model: it blurs what satisfies a social rule with what establishes that rule in the first place.',
      },
      {
        stepNumber: 2,
        label: 'Separating Grounding from Anchoring',
        thinkerOrText: 'Epstein, The Ant Trap (2015)',
        claim:
          'Facts grounding token social events (e.g., bank balance numbers, physical goods) differ sharply from facts anchoring the frame principles, breaking anthropocentric individualism.',
        transitionWhy:
          'Even with grounding and anchoring separated, social metaphysics must explain how ordinary interpersonal classifications shift fluidly across rooms and borders.',
      },
      {
        stepNumber: 3,
        label: 'Contextual Social Conferralism',
        thinkerOrText: 'Ásta, Categories We Live By (2018)',
        claim:
          'Communal and institutional properties are conferred in situ by authoritative evaluators tracking perceived base traits, explaining why social categories vary across contexts.',
        transitionWhy:
          'Once statuses are conferred onto self-conscious human agents, people do not remain passive recipients of those labels.',
      },
      {
        stepNumber: 4,
        label: 'Interactive Kinds & Looping Effects',
        thinkerOrText: 'Hacking, The Social Construction of What? (1999)',
        claim:
          'Classified humans respond to, resist, or internalize conferred categories, altering their behavior and forcing classifications to evolve continuously.',
        transitionWhy:
          'Critical social ontologists ask whether acknowledging historical fluidity undermines objective truth and political critique.',
      },
      {
        stepNumber: 5,
        label: 'Critical Social Realism',
        thinkerOrText: 'Haslanger, Resisting Reality (2012)',
        claim:
          'Causal and constitutive social construction produces objectively real structural positions amenable to empirical diagnosis and normative amelioration.',
        transitionWhy:
          'Completes the bridge from formal metaphysics to normative critical inquiry.',
      },
    ],
  },
  {
    id: 'group-minds-aggregation-chain',
    title: 'Individual Planning, We-Mode & The Autonomous Group Mind',
    subfield: 'Collective Agency & Group Minds',
    arcSummary:
      'Follows the escalating ontological hierarchy of collective action from reductive individual plans up to irreducibly autonomous corporate group agents.',
    synthesisTakeaway:
      'While modest everyday coordination may reduce to interlocking individual plans, organized institutions face logical aggregation constraints that force group rationality to diverge from member majorities.',
    linkedConceptIds: [
      'plural-subject-vs-planning',
      'bratman-circularity-meshing',
      'tuomela-we-mode-i-mode',
      'gilbert-collective-belief-guilt',
      'discursive-dilemma',
      'list-pettit-group-agency',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Cooperation-Neutral Reductive Planning',
        thinkerOrText: 'Bratman, Shared Agency (2014)',
        claim:
          'Modest sociality builds up from interlocking individual intentions ("I intend that we J"), meshing subplans, non-coercion, and common knowledge without group minds.',
        transitionWhy:
          'Raimo Tuomela objects that purely private I-mode incentives unravel whenever individual and collective payoffs diverge.',
      },
      {
        stepNumber: 2,
        label: 'Pro-Group I-Mode vs. True We-Mode',
        thinkerOrText: 'Tuomela, The Philosophy of Sociality (2007)',
        claim:
          'Robust group action requires adopting the group’s ethos as one’s reason for action under collective commitment and the "same-boat" collectivity condition.',
        transitionWhy:
          'Margaret Gilbert presses further: does collective ethos require an even tighter normative bond that creates standing obligations to rebuke defectors?',
      },
      {
        stepNumber: 3,
        label: 'Joint Commitment & Non-Summative Belief',
        thinkerOrText: 'Gilbert, Living Together (1996)',
        claim:
          'Plural subjects form via mutual expression of readiness for joint commitment, letting a group uphold official beliefs or bear collective guilt even against private doubts.',
        transitionWhy:
          'When groups scale into courts, boards, and corporations making interconnected decisions over time, simple consensus or voting hits a mathematical paradox.',
      },
      {
        stepNumber: 4,
        label: 'The Discursive Dilemma',
        thinkerOrText: 'List & Pettit, Group Agency (2011), Ch. 2',
        claim:
          'Proposition-wise majority voting over logically linked premises and conclusions produces inconsistent group judgments even from consistent individuals.',
        transitionWhy:
          'Resolving this dilemma forces organized collectives to prioritize collective rational coherence over direct responsiveness to individual votes.',
      },
      {
        stepNumber: 5,
        label: 'Autonomous Corporate Group Agency',
        thinkerOrText: 'List & Pettit, Group Agency (2011), Chs. 3 & 7',
        claim:
          'Organizations that collectivize reason via premise-based or deliberative feedback acquire genuine, multiply realizable agency and non-reducible institutional responsibility.',
        transitionWhy:
          'Establishes why corporations and states can be held morally accountable distinct from their individual officers.',
      },
    ],
  },
  {
    id: 'habitus-to-performativity-chain',
    title: 'How Contingent Schemas Become Second Nature',
    subfield: 'Social Construction, Kinds & Ideology',
    arcSummary:
      'Tracks the embodiment of social hierarchy across cultural schemas, class habitus, symbolic violence, and gender performativity.',
    synthesisTakeaway:
      'Power achieves maximum stability not through explicit coercion, but by inscribing arbitrary historical classifications directly into bodily posture, perceptual schemas, and repeated citational norms.',
    linkedConceptIds: [
      'ideological-naturalization',
      'haslanger-schemas-resources',
      'bourdieu-habitus-field',
      'bourdieu-capital-symbolic-violence',
      'butler-performativity-intelligibility',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Ideological Naturalization & Reification',
        thinkerOrText: 'Lukács (1923); Haslanger (2012)',
        claim:
          'Humanly constructed institutional roles disguise themselves as unchanging natural objects or biological necessities.',
        transitionWhy:
          'Sally Haslanger explains the concrete sociomaterial engine keeping naturalization alive without conscious conspiracy.',
      },
      {
        stepNumber: 2,
        label: 'Self-Reinforcing Schemas & Resources',
        thinkerOrText: 'Haslanger, Resisting Reality (2012), Ch. 16',
        claim:
          'Public cultural schemas organize material resource distribution, which in turn generates empirical disparities appearing to confirm those very schemas.',
        transitionWhy:
          'Pierre Bourdieu shifts focus from abstract public scripts into how class hierarchies embed directly inside human bodies and taste.',
      },
      {
        stepNumber: 3,
        label: 'Habitus & Field Alignment',
        thinkerOrText: 'Bourdieu, Outline of a Theory of Practice (1977)',
        claim:
          'Durable embodied dispositions (habitus) calibrate automatically to social arenas (fields), turning class privilege into effortless poise.',
        transitionWhy:
          'Once cultural poise is mistaken for innate brilliance, hierarchy operates through misrecognition.',
      },
      {
        stepNumber: 4,
        label: 'Symbolic Violence via Misrecognition',
        thinkerOrText: 'Bourdieu, Distinction (1984); Masculine Domination (2001)',
        claim:
          'Subordinated agents absorb dominant standards of evaluation and blame themselves for failure, sustaining domination with unwitting complicity.',
        transitionWhy:
          'Judith Butler radicalizes performative embodiment by showing how even the "natural" ground of binary sex is produced through citational norms.',
      },
      {
        stepNumber: 5,
        label: 'Performative Citationality & Intelligibility',
        thinkerOrText: 'Butler, Gender Trouble (1990) & Bodies That Matter (1993)',
        claim:
          'Coerced, iterative citation of normative scripts fabricates the retroactive illusion of an abiding gendered substance while delegitimizing non-conforming bodies.',
        transitionWhy:
          'Opens subversive agency precisely through parodic or resignifying repetition within existing norms.',
      },
    ],
  },
  {
    id: 'silencing-to-resistance-chain',
    title: 'From Preemptive Exclusion to Silencing, Willful Ignorance & Resistance',
    subfield: 'Epistemic Injustice & Silencing',
    arcSummary:
      'Maps the full taxonomy of how social power disables knowers—before speech, inside illocutionary uptake, across epistemic systems—and how resistant epistemologies fight back.',
    synthesisTakeaway:
      'Epistemic liberation demands moving past individual hearer open-mindedness to dismantle third-order epistemic resilience, illocutionary disablement, and active meta-blindness.',
    linkedConceptIds: [
      'epistemic-injustice',
      'fricker-preemptive-identity-power',
      'langton-illocutionary-disablement',
      'epistemic-silencing',
      'pohlhaus-willful-ignorance',
      'dotson-three-orders-oppression',
      'medina-epistemic-friction',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Preemptive Testimonial Exclusion',
        thinkerOrText: 'Fricker, Epistemic Injustice (2007), Ch. 6',
        claim:
          'Identity prejudice prevents marginalized persons from even being consulted as potential informants before any speech occurs.',
        transitionWhy:
          'Even when marginalized speakers do speak clearly, dominant speech conventions can strip their words of practical force.',
      },
      {
        stepNumber: 2,
        label: 'Illocutionary Disablement',
        thinkerOrText: 'Langton, "Speech Acts and Unspeakable Acts" (1993)',
        claim:
          'Distorted uptake rules prevent a speaker’s literal utterance ("no") from counting as the intended illocutionary act of refusal.',
        transitionWhy:
          'When audiences persistently demonstrate incompetence or hostility, speakers are coerced into silencing themselves preemptively.',
      },
      {
        stepNumber: 3,
        label: 'Testimonial Smothering & Contributory Injustice',
        thinkerOrText: 'Dotson (2011, 2012)',
        claim:
          'Speakers self-truncate unsafe testimony, while dominant listeners perpetuate contributory injustice by dismissing alternative subaltern concepts.',
        transitionWhy:
          'Gaile Pohlhaus Jr. names the active refusal behind contributory injustice and connects it to situated interdependence.',
      },
      {
        stepNumber: 4,
        label: 'Willful Hermeneutical Ignorance',
        thinkerOrText: 'Pohlhaus Jr. (Hypatia, 2012)',
        claim:
          'Dominant knowers actively refuse to learn concepts forged by marginalized communities so their privileged worldview stays undisturbed.',
        transitionWhy:
          'Dotson asks what happens when the exclusion is baked into the fundamental justification standards of the entire epistemic system.',
      },
      {
        stepNumber: 5,
        label: 'Third-Order Epistemic Oppression',
        thinkerOrText: 'Dotson, "Conceptualizing Epistemic Oppression" (2014)',
        claim:
          'Systemic epistemic resilience blocks foundational critique from outside, requiring structural paradigm shifts beyond local bias correction.',
        transitionWhy:
          'José Medina supplies the positive democratic remedy countering systemic meta-blindness.',
      },
      {
        stepNumber: 6,
        label: 'Epistemic Friction & Kaleidoscopic Consciousness',
        thinkerOrText: 'Medina, The Epistemology of Resistance (2013)',
        claim:
          'Institutionalizing agonistic friction across marginalized and dominant perspectives disrupts epistemic arrogance and cultivates resistant imaginations.',
        transitionWhy:
          'Grounds epistemic justice in collective democratic contestation rather than private virtue alone.',
      },
    ],
  },
  {
    id: 'recognition-dialectic-chain',
    title: 'Recognition’s Arc: From Multicultural Dignity to Colonial Critique & Ideology',
    subfield: 'Recognition, Redistribution & Critical Theory',
    arcSummary:
      'Reconstructs the philosophical dialectic of recognition from Taylor and Fanon through Honneth’s triad, Fraser’s bivalent critique, and recognition-as-ideology.',
    synthesisTakeaway:
      'Authentic recognition requires both egalitarian material/political framing and institutionalized powers—otherwise symbolic affirmation degenerates into colonial mimicry or ideological pacification.',
    linkedConceptIds: [
      'taylor-politics-of-recognition',
      'fanon-alienated-recognition',
      'recognition-theory',
      'fraser-bivalent-justice',
      'fraser-affirmative-transformative-misframing',
      'honneth-recognition-ideology',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Equal Dignity vs. Cultural Difference',
        thinkerOrText: 'Taylor, "The Politics of Recognition" (1992)',
        claim:
          'Dialogical human identity creates tension between universal difference-blind rights and political accommodations preserving marginalized cultures.',
        transitionWhy:
          'Frantz Fanon demonstrates that under white-supremacist colonialism, Hegelian mutual recognition breaks down completely.',
      },
      {
        stepNumber: 2,
        label: 'Asymmetric Colonial Alienation',
        thinkerOrText: 'Fanon, Black Skin, White Masks (1952)',
        claim:
          'Colonial masters demand labor rather than reciprocal recognition, trapping racialized subjects beneath an imposed epidermal racial schema.',
        transitionWhy:
          'Axel Honneth systematizes recognition across three progressive spheres to ground a positive moral grammar of social conflict.',
      },
      {
        stepNumber: 3,
        label: 'Monistic Moral Grammar (Love, Rights, Solidarity)',
        thinkerOrText: 'Honneth, The Struggle for Recognition (1992/1995)',
        claim:
          'All major social struggles—including economic wage conflicts—trace back to injured self-confidence, self-respect, or self-esteem.',
        transitionWhy:
          'Nancy Fraser challenges collapsing capitalist class dynamics and global borders into a psychological monism of recognition.',
      },
      {
        stepNumber: 4,
        label: 'Perspectival Dualism, Participatory Parity & Misframing',
        thinkerOrText: 'Fraser (2003, 2008)',
        claim:
          'Justice demands co-fundamental economic redistribution, institutional status parity, and transformative transnational framing ("who counts").',
        transitionWhy:
          'Meanwhile, poststructuralist critics prompt Honneth himself to diagnose how praise can serve domination.',
      },
      {
        stepNumber: 5,
        label: 'Recognition as Ideology',
        thinkerOrText: 'Honneth, "Recognition as Ideology" (2007)',
        claim:
          'Symbolic esteem detached from material, legal, and institutional empowerment functions as ideological recognition eliciting voluntary subordination.',
        transitionWhy:
          'Synthesizes critical recognition theory with structural material critique.',
      },
    ],
  },
  {
    id: 'intersectional-structural-chain',
    title: 'Mapping Structural Domination: From Birdcage to Non-Ideal Responsibility',
    subfield: 'Structural Oppression, Race & Gender',
    arcSummary:
      'Connects feminist and critical race accounts of interlocking structural systems with cognitive distortion and forward-looking political responsibility.',
    synthesisTakeaway:
      'Seeing structural oppression requires stepping back from isolated acts to track intersecting domains of power, manufactured white ignorance, and shared political leverage.',
    linkedConceptIds: [
      'frye-birdcage-oppression',
      'hooks-margin-to-center',
      'collins-matrix-standpoint',
      'mills-white-ignorance',
      'mills-ideal-theory-ideology',
      'young-responsibility-parameters',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'The Macroscopic Birdcage & Double Binds',
        thinkerOrText: 'Frye, The Politics of Reality (1983)',
        claim:
          'Oppression is invisible to microscopic focus on isolated incidents; only macroscopic inspection exposes interlocking structural barriers and no-win binds.',
        transitionWhy:
          'bell hooks shows that even feminist theory misses key wires in the cage if it centers affluent white concerns.',
      },
      {
        stepNumber: 2,
        label: 'From Margin to Center',
        thinkerOrText: 'hooks, Feminist Theory: From Margin to Center (1984)',
        claim:
          'Centering working-class women of color reveals capitalism, patriarchy, and white supremacy as an integrated politic of domination.',
        transitionWhy:
          'Patricia Hill Collins formalizes how these intersecting axes organize institutionally and epistemically.',
      },
      {
        stepNumber: 3,
        label: 'Matrix of Domination & Controlling Images',
        thinkerOrText: 'Collins, Black Feminist Thought (1990/2000)',
        claim:
          'Power interlocks across structural, disciplinary, hegemonic, and interpersonal domains while outsider-within standpoints contest controlling images.',
        transitionWhy:
          'Charles Mills turns the lens onto how beneficiaries systematically fail to perceive this racialized matrix.',
      },
      {
        stepNumber: 4,
        label: 'White Ignorance & Ideological Ideal Theory',
        thinkerOrText: 'Mills (1997, 2005, 2007)',
        claim:
          'White supremacy engineers active historical amnesia and idealizes philosophy away from real non-ideal racial rectification.',
        transitionWhy:
          'Once structures are exposed without single villainous architects, Iris Marion Young shows how participants must act collectively.',
      },
      {
        stepNumber: 5,
        label: 'Parameters of Social Connection Responsibility',
        thinkerOrText: 'Young, Responsibility for Justice (2011), Ch. 5',
        claim:
          'Agents prioritize collective structural transformation using four practical coordinates: power, privilege, interest, and collective ability.',
        transitionWhy:
          'Converts structural diagnosis into concrete democratic organizing.',
      },
    ],
  },
  {
    id: 'convention-norm-trust-chain',
    title: 'Micro-Foundations of Social Order: Conventions, Norms & Trust',
    subfield: 'Trust, Norms, Conventions & Social Power',
    arcSummary:
      'Traces how rational coordination games scale into expectation-driven social norms, pluralistic ignorance traps, and contrasting models of trust.',
    synthesisTakeaway:
      'Social stability rests on distinct motivational architectures—self-enforcing coordination, conditional expectations, and either interest-backed or goodwill-based trust—each requiring different levers to reform.',
    linkedConceptIds: [
      'lewis-convention-common-knowledge',
      'bicchieri-social-norms',
      'bicchieri-descriptive-vs-social-norms',
      'hardin-vs-baier-trust',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Arbitrary Coordination via Common Knowledge',
        thinkerOrText: 'David Lewis, Convention (1969)',
        claim:
          'Pure coordination dilemmas stabilize into self-enforcing conventions once mutual expectations and common knowledge align incentives.',
        transitionWhy:
          'Many social rules regulate mixed-motive temptations where self-interest favors free-riding unless backed by social expectations.',
      },
      {
        stepNumber: 2,
        label: 'Empirical & Normative Expectations',
        thinkerOrText: 'Bicchieri, The Grammar of Society (2006)',
        claim:
          'Social norms require conditional preference anchored in *both* empirical expectations (others comply) and normative expectations (others approve/sanction) within a reference network.',
        transitionWhy:
          'When expectations split from private beliefs, communities can enforce norms almost nobody privately likes.',
      },
      {
        stepNumber: 3,
        label: 'Pluralistic Ignorance & Descriptive vs. Moral Norms',
        thinkerOrText: 'Bicchieri, Norms in the Wild (2017)',
        claim:
          'Distinguishing conditional social norms from descriptive trends and unconditional moral convictions reveals how public silence perpetuates pluralistic ignorance.',
        transitionWhy:
          'Sustaining cooperative norms over time raises the deeper question of what binds people when monitoring fails: strategic incentives or moral trust?',
      },
      {
        stepNumber: 4,
        label: 'Trust as Encapsulated Interest',
        thinkerOrText: 'Russell Hardin, Trust and Trustworthiness (2002)',
        claim:
          'A trusts B regarding X insofar as A expects B’s desire to maintain their ongoing relationship encapsulates A’s interest.',
        transitionWhy:
          'Annette Baier argues strategic self-interest misses vulnerability, discretionary goodwill, and the existence of morally rotten trust networks.',
      },
      {
        stepNumber: 5,
        label: 'Goodwill Vulnerability & The Moral Antitrust Test',
        thinkerOrText: 'Annette Baier, "Trust and Antitrust" (1986)',
        claim:
          'Genuine trust accepts discretionary vulnerability to another’s competence and goodwill, morally vindicated only if it survives transparent scrutiny of its underlying motives.',
        transitionWhy:
          'Links rational game-theoretic norm modeling with rich moral psychology and institutional critique.',
      },
    ],
  },
  {
    id: 'faces-of-power-chain',
    title: 'Deepening the Anatomy of Power: From Votes to Biopower',
    subfield: 'Trust, Norms, Conventions & Social Power',
    arcSummary:
      'Follows social philosophy’s progressively deeper excavation of social power—from observable policy wins to agenda suppression, latent desire-shaping, disciplinary bodies, and population management.',
    synthesisTakeaway:
      'The most potent social power leaves no visible struggle at all: it shapes agendas, normalizes bodies, optimizes populations, and recruits subjects into policing themselves.',
    linkedConceptIds: [
      'lukes-three-faces-power',
      'bourdieu-capital-symbolic-violence',
      'foucault-disciplinary-biopower',
      'butler-performativity-intelligibility',
      'haslanger-schemas-resources',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'First Face: Overt Behavioral Decision Power',
        thinkerOrText: 'Robert Dahl (1957); Lukes (1974), Ch. 1',
        claim:
          'A has power over B to the extent A prevails over B in observable legislative or policy conflicts.',
        transitionWhy:
          'Bachrach & Baratz demonstrate that power also operates silently by keeping grievances off the table entirely.',
      },
      {
        stepNumber: 2,
        label: 'Second Face: Non-Decision & Agenda Control',
        thinkerOrText: 'Bachrach & Baratz (1962); Lukes (1974)',
        claim:
          'Institutional gatekeeping mobilizes bias to confine decision-making safely to non-threatening topics.',
        transitionWhy:
          'Steven Lukes asks how power keeps people from even recognizing grievances against their real interests.',
      },
      {
        stepNumber: 3,
        label: 'Third Face: Latent Preference & Belief Shaping',
        thinkerOrText: 'Steven Lukes, Power: A Radical View (1974/2005)',
        claim:
          'Power shapes people’s desires, perceptions, and cognitions so they willingly accept subservient roles without overt or covert conflict.',
        transitionWhy:
          'Michel Foucault abandons the model of "power held by A over B" to map productive micro-technologies across modern institutions.',
      },
      {
        stepNumber: 4,
        label: 'Disciplinary Normalization & Panopticism',
        thinkerOrText: 'Foucault, Discipline and Punish (1975)',
        claim:
          'Architecture, hierarchical observation, and examination manufacture self-surveilling individuals rather than merely repressing pre-existing subjects.',
        transitionWhy:
          'Beyond individual clinics and prisons, modern states scale normalization up to whole populations.',
      },
      {
        stepNumber: 5,
        label: 'Biopower & Knowledge Regimes',
        thinkerOrText: 'Foucault, History of Sexuality Vol. 1 (1976)',
        claim:
          'Biopower administers biological life, demographics, hygiene, and statistical norms across entire populations through intertwined regimes of truth.',
        transitionWhy:
          'Connects power analytics directly to Butler’s performativity and Hacking’s human-kind looping.',
      },
    ],
  },
];

export const SOCIAL_ADDED_ARGUMENTS: ArgumentReconstruction[] = [
  {
    id: 'epstein-ant-trap-arg',
    title: 'Epstein’s Refutation of Anthropocentric Ontological Individualism',
    subfield: 'Social Ontology & Institutional Facts',
    proponent: 'Brian Epstein',
    sourceWork: 'The Ant Trap: Rebuilding the Foundations of the Social Sciences (2015), Chs. 3–7',
    premises: [
      'P1: Standard social ontology (including Searle, Gilbert, and Bratman) assumes "anthropocentrism" or "ontological individualism": every social fact is exhaustively constituted or grounded by individual people’s mental states and actions.',
      'P2: Metaphysical analysis requires distinguishing what *grounds* a token social fact (e.g., Starbucks’s assets, debts, and coffee inventories making its quarterly profit obtain) from what *anchors* the constitutive rule itself (historical incorporation law and norms).',
      'P3: Token social facts routinely depend essentially on non-human material entities, physical environments, and historical legal artifacts (e.g., an automated algorithmic trade, physical paper reserves, or corporate computers continuing operations while staff sleep).',
      'P4: Moreover, the anchors establishing institutional frames include historical statutes, material precedents, and unintended structural patterns outside any present individual’s mental acceptance.',
    ],
    bridgeRule:
      'If either the metaphysical grounds of a social fact or the anchors fixing its frame principle include non-mental, non-individual entities, then anthropocentric ontological individualism is false.',
    conclusion:
      'Therefore, social facts cannot be exhaustively grounded in individual human minds and actions; social science needs a disaggregated grounding-and-anchoring ontology incorporating material and structural elements.',
    steelmanVersion:
      'Even if human attitudes originally helped anchor monetary or corporate charters centuries ago, once instituted, particular corporate liabilities and macroeconomic facts supervene on computers, physical commodities, environmental disasters, and legal documents rather than solely on living citizens’ thoughts.',
    classicObjection:
      'Methodological individualists like Searle or Tuomela reply that physical objects acquire institutional status *only* relative to ongoing human collective recognition—remove all humans permanently and dollars revert to mere green paper.',
    counterReply:
      'Epstein accepts that human practices often serve among the *anchors* of social frames while showing that the *grounds* of daily institutional facts (a firm’s bankruptcy, a flooded highway grid’s economic toll) irreducibly include non-human material conditions—defeating "mental-states-only" individualism.',
    seminarDebateMove:
      'Ask the room: "If every employee of a bank takes a sudden dreamless nap for 8 hours, do its automated clearinghouse servers stop generating institutional liabilities?" No—grounds exceed current minds.',
    teachingAnalogy:
      'Confusing grounding with anchoring is like confusing the rules of baseball (anchors set in 1845) with the dirt, bat, and physical ball crossing home plate today (grounds of a home run).',
  },
  {
    id: 'asta-conferralism-arg',
    title: 'Ásta’s Argument for Context-Local Conferralism over Global Structural Definitions',
    subfield: 'Social Ontology & Institutional Facts',
    proponent: 'Ásta',
    sourceWork: 'Categories We Live By (2018), Chs. 1–4',
    premises: [
      'P1: Real-world social categories (such as gender, race, disability, or "coolness") carry different constraints and enablements depending on the concrete room, institution, or national context an agent enters.',
      'P2: Both biological essentialism and monolithic macro-structural definitions (e.g., defining race or gender uniformly via one global hierarchical formula) fail to explain how the same person can be read as white in Brazil yet Black in the United States, or legally male yet communally treated as a woman.',
      'P3: Treating social properties as *conferred* in specific contexts—where subjects with institutional or communal standing confer a status while attempting to track a grounding base property—accounts seamlessly for both stability and context-shifting mobility.',
    ],
    bridgeRule:
      'The best social metaphysics captures actual variation in social constraints and enablements across contexts while separating official institutional authority from informal communal uptake.',
    conclusion:
      'Therefore, key social properties like gender and race are best analyzed as context-dependent conferred statuses rather than invariant natural essences or uniform global positions.',
    steelmanVersion:
      'Conferralism preserves social realism—conferred statuses exert real constraints on housing, safety, and deference—while refusing to freeze one society’s local racial or gender taxonomy as globally eternal.',
    classicObjection:
      'Macro-structural theorists (like Haslanger) object that reducing gender or race to micro-contextual conferrals risks obscuring enduring trans-contextual structural oppression (e.g., macro wage gaps and global anti-Blackness) that persists across individual rooms.',
    counterReply:
      'Ásta replies that conferralism *complements* macro-structural analysis: stable patterns of repeated institutional and communal conferral across thousands of contexts explain how macro-structures reproduce daily without needing timeless essential definitions.',
    seminarDebateMove:
      'Use the traveling-subject test: track one individual crossing borders or moving from a legal court to a queer community space—only conferralism tracks both institutional and communal statuses without contradiction.',
    teachingAnalogy:
      'Social categories work like currency exchange or umpire strike calls: real and consequential inside a playing context, not intrinsic molecular traits carried in your pockets.',
  },
  {
    id: 'list-pettit-discursive-dilemma-arg',
    title: 'List & Pettit’s Argument from the Discursive Dilemma to Corporate Group Agency',
    subfield: 'Collective Agency & Group Minds',
    proponent: 'Christian List & Philip Pettit',
    sourceWork: 'Group Agency: The Possibility, Design, and Status of Corporate Agents (2011), Chs. 2–3',
    premises: [
      'P1: Any collective claiming to act as a rational deliberative body (a court, corporate board, or cabinet) must render judgments across logically connected premises and conclusions.',
      'P2: As proved by the Discursive Dilemma / List-Pettit impossibility theorem, no aggregation rule can simultaneously satisfy universal domain, anonymity, systematicity (proposition-wise responsiveness), and collective logical consistency.',
      'P3: A group that merely uses conclusion-based majority voting preserves member responsiveness at the cost of collective irrationality (contradicting its own majority-endorsed premises over time).',
      'P4: To function as a coherent agent capable of honoring commitments across time, a collective must collectivize reason (e.g., via premise-based procedures or straw-poll revision), decoupling group judgments from simple majority sums of member views.',
    ],
    bridgeRule:
      'When an organized system exhibits holistic rational coherence and multiple realizability that diverges systematically from simple sums of its members’ individual attitudes, it constitutes an autonomous level of rational agency.',
    conclusion:
      'Therefore, organized corporate collectives can be ontologically real, non-reducible rational agents bearing distinct institutional accountability.',
    steelmanVersion:
      'List and Pettit avoid all mystical "world-spirit" metaphysics: group agency is strictly functional-rational supervenience, analogous to software running reliably across distinct hardware profiles.',
    classicObjection:
      'Eliminative individualists argue that premise-based aggregation is merely an arbitrary bureaucratic convention agreed to by individuals—so responsibility still collapses completely onto individual board members.',
    counterReply:
      'List & Pettit show that in a 3-judge discursive dilemma, a premise-based decision can yield a verdict *not a single individual voted for* overall—making it incoherent to pin the group’s autonomous policy exclusively on any subset of individual minds.',
    seminarDebateMove:
      'Challenge an individualist to distribute 100% blame across three judges when a premise-based rule convicts a defendant even though 2 of 3 judges individually judged "not liable."',
    teachingAnalogy:
      'A three-person panel can form a collective "mind" that genuinely disagrees with the majority of its own members—just as a chess computer’s strategic evaluation cannot be reduced to inspecting single transistors.',
  },
  {
    id: 'gilbert-walking-together-arg',
    title: 'Gilbert’s Argument from Joint Commitment to Standing Obligations',
    subfield: 'Collective Agency & Group Minds',
    proponent: 'Margaret Gilbert',
    sourceWork: '"Walking Together: A Paradigmatic Social Phenomenon" (1990) & Living Together (1996)',
    premises: [
      'P1: Two people genuinely walking together differ qualitatively from two strangers walking alongside each other on the same sidewalk.',
      'P2: If one of two people genuinely walking together suddenly turns down a side alley without explanation or permission, the partner possesses immediate standing to rebuke ("Hey, where are you going?"), whereas strangers have no such entitlement.',
      'P3: Individual planning intentions plus mutual beliefs or private promises fail to account universally for this immediate, non-moral directed entitlement across informal everyday joint actions.',
      'P4: Mutual expression of readiness to be jointly committed as a single body ("plural subject") automatically creates an obligation that cannot be rescinded unilaterally.',
    ],
    bridgeRule:
      'An adequate analysis of shared action must explain the constitutive normative entitlements and standing to rebuke present in paradigmatic joint phenomena.',
    conclusion:
      'Therefore, acting together presupposes an irreducible plural subject constituted by joint commitment, carrying intrinsic directed obligations and non-unilateral rescission.',
    steelmanVersion:
      'Even if participants did not swear moral oaths, simply agreeing "Shall we walk to the café?" instantly transforms two isolated itineraries into one jointly owned commitment with mutual accountability.',
    classicObjection:
      'Michael Bratman objects that two pedestrians could explicitly stipulate "Let’s walk together, provided either of us can peel off silently at any moment without owing explanation"—showing shared intention is conceptually separable from Gilbertian obligations.',
    counterReply:
      'Gilbert counters that an explicit waiver like Bratman’s either alters the joint commitment’s rescission condition or reduces the pair to coordinated parallel walkers rather than a genuine plural subject.',
    seminarDebateMove:
      'Test Bratman’s counterexample intuitively: if your partner simply vanishes mid-conversation without waving because of a prior escape clause, did you really feel you were acting "as a body" together?',
    teachingAnalogy:
      'Joint commitment is like tying two kayaks with a shared towline: once clipped in by mutual nod, one paddler cannot quietly unclip and drift off without warning the partner.',
  },
  {
    id: 'langton-illocutionary-disablement-arg',
    title: 'Rae Langton’s Speech-Act Argument on Pornography and Illocutionary Silencing',
    subfield: 'Epistemic Injustice & Silencing',
    proponent: 'Rae Langton',
    sourceWork: '"Speech Acts and Unspeakable Acts" (Philosophy & Public Affairs, 1993)',
    premises: [
      'P1: Under J.L. Austin’s speech-act theory, uttering words with clear dictionary meaning (locution) successfully performs an intended act (illocution—e.g., warning, ordering, refusing) only if context-sensitive felicity conditions and hearer uptake are met.',
      'P2: Authoritative speech and cultural media shape the conversational rules and felicity conditions governing what counts as consent versus refusal in sexual encounters.',
      'P3: Inegalitarian pornography routinely depicts women’s "no" as coy encouragement ("no means yes"), eroding the felicity conditions enabling women’s sexual refusals to register as genuine refusals.',
      'P4: When a woman utters "no" clearly yet the hearer, conditioned by those scripts, fails to recognize the utterance as a refusal, her speech suffers *illocutionary disablement*—distinct from merely ignoring a recognized refusal.',
    ],
    bridgeRule:
      'If one group’s speech systematically disables another group from performing core illocutionary acts (such as refusal), a conflict of free-speech agency arises inside speech itself rather than merely between speech and external harm.',
    conclusion:
      'Therefore, pornography can actively *silence* women at the illocutionary level, reframing anti-pornography feminist critique (MacKinnon) as defending women’s equal capacity for speech.',
    steelmanVersion:
      'Langton does not claim pornography physically gags women (locutionary silencing); she isolates the precise linguistic mechanism whereby oppressive conventions rob valid English words of their illocutionary force.',
    classicObjection:
      'Liberal critics (Ronald Dworkin, Daniel Jacobson) argue pornography lacks the institutional authority of a judge or referee to rewrite English felicity conditions, and warn that even if a rapist understands "no" perfectly well and overrides it callously, that is brutal coercion—not illocutionary failure.',
    counterReply:
      'Langton (and Ishani Maitra) respond that conversational authority works informally by shifting what hearers treat as normal conversational presuppositions, and that illocutionary disablement describes genuine cases where cultural myths genuinely distort uptake—complementing rather than replacing coercion analyses.',
    seminarDebateMove:
      'Draw the sharp distinction between *perlocutionary frustration* (he hears your warning and ignores it) and *illocutionary disablement* (your warning registers as a joke, just like the actor shouting "Fire!" onstage).',
    teachingAnalogy:
      'Playing monopoly with counterfeit rulebooks where "Stop" cards count as "Go twice" leaves a player holding the exact physical card yet powerless to enforce a stop.',
  },
  {
    id: 'medina-comparative-credibility-arg',
    title: 'Medina’s Comparative Economy Argument Against Fricker on Credibility Excess',
    subfield: 'Epistemic Injustice & Silencing',
    proponent: 'José Medina',
    sourceWork: 'The Epistemology of Resistance (2013), Chs. 1–2',
    premises: [
      'P1: Miranda Fricker treats testimonial credibility as non-distributive and largely non-competitive, concluding that unwarranted *credibility excess* rarely wrongs anyone in token exchanges.',
      'P2: Actual social testimonial environments (courtrooms, hiring panels, newsrooms, medical clinics) operate *comparatively* and *diachronically*: speakers compete for limited institutional belief, time, and interpretive authority.',
      'P3: Systematic credibility excess awarded to dominant speakers cultivates deep epistemic vices—epistemic arrogance, epistemic laziness, and closed-mindedness—coalescing into active *meta-blindness*.',
      'P4: Simultaneously, inflated deference to privileged accounts automatically deflates the comparative plausibility of dissenting marginalized testimony in contested disputes.',
    ],
    bridgeRule:
      'Any structural mechanism that systematically inflates privileged credibility at the direct expense of marginalized speakers’ comparative uptake and fosters culpable ignorance participates in testimonial injustice.',
    conclusion:
      'Therefore, credibility excess and credibility deficit cannot be neatly severed: systematic credibility excess is an integral driver of epistemic injustice and must be checked via institutional epistemic friction.',
    steelmanVersion:
      'Even if a single isolated compliment leaves nobody harmed, an entire legal or corporate system habitually treating elite white men as unimpeachable experts structurally guarantees marginalized accusers appear implausible by contrast.',
    classicObjection:
      'Defenders of Fricker emphasize that in purely non-competitive factual queries ("What time does the library close?"), over-trusting one speaker imposes zero credibility penalty on an unrelated marginalized speaker.',
    counterReply:
      'Medina grants that non-competitive single exchanges may show no instant deficit, yet maintains that *systematic* credibility excess operates precisely through cumulative character corruption and competitive comparative contexts where injustice thrives.',
    seminarDebateMove:
      'Cite a high-profile sexual assault or police misconduct hearing with conflicting testimonies: ask whether granting extraordinary baseline deference to the accused automatically tilts credibility downward against the complainant.',
    teachingAnalogy:
      'Credibility in disputed hearings works like a courtroom scale rather than an infinite bucket: piling extra unearned weight on one pan necessarily tips the opposite pan upward.',
  },
  {
    id: 'fraser-bivalent-justice-arg',
    title: 'Fraser’s Perspectival Dualism Argument Against Honneth’s Recognition Monism',
    subfield: 'Recognition, Redistribution & Critical Theory',
    proponent: 'Nancy Fraser',
    sourceWork: 'Redistribution or Recognition? A Political-Philosophical Exchange (2003), Ch. 1 & Ch. 3',
    premises: [
      'P1: Axel Honneth subsumes economic class struggles under a monistic Hegelian grammar of recognition, viewing wage inequality as wounded social esteem for labor contributions.',
      'P2: Modern capitalist markets are partly decoupled from cultural status hierarchies: supply-and-demand shifts, global capital flight, and systemic unemployment exploit workers via impersonal market mechanisms even without explicit cultural contempt.',
      'P3: Conversely, status subordination (e.g., homophobic marriage bans or racial profiling) cannot be remedied simply by redistributing income, because institutionalized cultural patterns deny peer standing even to affluent minorities.',
      'P4: Treating recognition as psychological self-actualization risks turning justice into state evaluation of subjective self-esteem rather than dismantling objective institutional barriers.',
    ],
    bridgeRule:
      'A critical theory of justice must analyze economic distribution and cultural status patterns as two non-reducible yet mutually interacting lenses governed by an objective institutional norm: participatory parity.',
    conclusion:
      'Therefore, justice requires *perspectival dualism* (co-fundamental redistribution and status-based recognition, later expanded to political representation) rather than Honneth’s psychological recognition monism.',
    steelmanVersion:
      'Perspectival dualism neither denies that markets carry cultural gender/race assumptions nor splits society into two sealed boxes—it treats economy and status as two distinct analytical perspectives necessary on every social institution.',
    classicObjection:
      'Honneth replies that markets never operate purely neutrally: capitalist wage hierarchies themselves presuppose cultural value judgments about whose labor counts as "productive" (e.g., devaluing unpaid care work), proving recognition norms govern distribution.',
    counterReply:
      'Fraser acknowledges cultural norms penetrate labor markets—which is precisely why *both* perspectives are needed—yet insists impersonal price dynamics and capital accumulation obey structural market logics uncaptured by moral esteem alone.',
    seminarDebateMove:
      'Test both theories on a global textile price crash throwing 10,000 workers out of jobs overnight: does "wounded esteem" explain that crisis better than capitalist market dynamics?',
    teachingAnalogy:
      'Viewing society solely through recognition or solely through distribution is like trying to see depth with one eye shut: binocular perspectival dualism keeps both economic mechanics and status hierarchies in sharp focus.',
  },
  {
    id: 'fanon-colonial-recognition-arg',
    title: 'Fanon’s Critique of Hegelian Reciprocity Under Colonial Racism',
    subfield: 'Recognition, Redistribution & Critical Theory',
    proponent: 'Frantz Fanon',
    sourceWork: 'Black Skin, White Masks (1952), Ch. 5 & Ch. 7',
    premises: [
      'P1: In Hegel’s Phenomenology of Spirit, the lord-bondsman dialectic achieves mutual recognition because the master craves the slave’s subjective acknowledgment and the slave transforms nature through labor to gain independent self-consciousness.',
      'P2: Under anti-Black colonial slavery and racialized empire, the white master regards the colonized person purely as a biological instrument of extraction—desiring only work and obedience, never the colonized subject’s equal recognition.',
      'P3: Furthermore, when formal abolition or decolonization is "granted" peacefully from above by the white master without life-and-death struggle, the colonized subject remains bound to seek validation inside white cultural norms.',
      'P4: Under the white gaze, the colonized subject’s ordinary lived bodily schema collapses beneath an alienating "historico-racial" and "epidermal racial schema."',
    ],
    bridgeRule:
      'Where structural racism denies the subordinated subject even minimal standing as an opponent worthy of reciprocal acknowledgment, Hegelian reconciliation cannot occur through polite cultural dialogue alone.',
    conclusion:
      'Therefore, colonial racial alienation breaks classical Hegelian recognition symmetry and demands radical structural liberation rather than mere appeal for masterly benevolence.',
    steelmanVersion:
      'Fanon preserves Hegel’s deep insight that human self-consciousness requires intersubjective reciprocity—precisely in order to demonstrate how anti-Black colonialism violently forecloses the preconditions of that reciprocity.',
    classicObjection:
      'Liberal multiculturalists ask whether post-colonial constitutional recognition (like Taylor’s politics of difference) can repair historical misrecognition peacefully without Fanonian rupture.',
    counterReply:
      'Fanonians (such as Glen Coulthard in Red Skin, White Masks) reply that colonial-state recognition handed down asymmetrically leaves settler property and racial sovereignty intact, reproducing dependency rather than genuine self-determination.',
    seminarDebateMove:
      'Highlight the footnote in Black Skin, White Masks Ch. 7 explicitly contrasting Hegel’s master ("wants recognition") with the colonial master ("wants work" and laughs at the idea of reciprocity).',
    teachingAnalogy:
      'Expecting fair mutual recognition inside an unchallenged colonial hierarchy is like asking a chess opponent who denies your pieces exist to congratulate you on checkmate.',
  },
  {
    id: 'butler-performativity-arg',
    title: 'Judith Butler’s Anti-Foundationalist Argument for Gender Performativity',
    subfield: 'Social Construction, Kinds & Ideology',
    proponent: 'Judith Butler',
    sourceWork: 'Gender Trouble (1990), Chs. 1 & 3; Bodies That Matter (1993)',
    premises: [
      'P1: Traditional feminist theory often posits a stable split between pre-discursive biological "sex" (raw matter) and culturally constructed "gender" (social inscription).',
      'P2: Yet our very criteria for dividing human bodies into neat binary sexes and linking them to coherent desire rely on historically contingent, normative matrices of "heterosexual intelligibility."',
      'P3: Drawing on Nietzsche ("there is no doer behind the deed") and Derrida’s citationality, gender traits do not express an inner substantive essence; rather, coerced, stylized repetition of normative acts retroactively fabricates the illusion of a stable inner core.',
      'P4: Because norms must be reiterated continually across new contexts to survive, those repetitions can misfire, parody, or resignify dominant ideals.',
    ],
    bridgeRule:
      'If the appearance of an abiding pre-social gender substance is itself a contingent effect of reiterated discursive norms, then foundationalist gender essentialism collapses.',
    conclusion:
      'Therefore, gender is performatively constituted rather than naturally expressed—opening political resistance through subversive resignification of regulatory norms.',
    steelmanVersion:
      'Butler does not deny physical chromosomes, pain, or materiality; they argue that how anatomy becomes intelligible as binary "sex" is already mediated by power-laden normative frameworks.',
    classicObjection:
      'Realist feminists (Martha Nussbaum, Sally Haslanger) object that Butlerian performativity treats material economic exploitation too abstractly through linguistic subversion and leaves unclear why some resignifications (feminist liberation) are normatively better than others (fascist parodies).',
    counterReply:
      'Butler replies in Bodies That Matter and Undoing Gender that performativity analyzes precisely how material bodily survivability ("whose lives count as grievable and livable") is regulated by power, rooting resistance in reducing violence and expanding livable human intelligibility.',
    seminarDebateMove:
      'Always emphasize Butler’s Nietzschean reversal: "There is no gender identity behind the expressions of gender; identity is performatively constituted by the very expressions said to be its results."',
    teachingAnalogy:
      'A river’s carved canyon looks like an eternal pre-existing stone mold guiding the water, yet centuries of flowing water actually carved the canyon walls—and shifting currents slowly reshape them.',
  },
  {
    id: 'bicchieri-norm-vs-moral-arg',
    title: 'Bicchieri’s Argument Separating Conditional Social Norms from Unconditional Moral Norms',
    subfield: 'Trust, Norms, Conventions & Social Power',
    proponent: 'Cristina Bicchieri',
    sourceWork: 'The Grammar of Society (2006), Ch. 1; Norms in the Wild (2017), Ch. 1',
    premises: [
      'P1: Policy campaigns frequently try to eliminate harmful collective practices (such as open defecation, child marriage, or corruption) purely by educating individuals that the practice is morally wrong.',
      'P2: Empirical field studies show individuals who privately abhor a harmful practice frequently continue complying when they expect peers in their reference network still follow it (empirical expectation) and will ostracize defectors (normative expectation).',
      'P3: Conversely, unconditional moral rules motivate action independently of what peers do or approve (you refuse murder even if everyone around you applauds it).',
      'P4: Descriptive norms rely solely on empirical expectations without social sanctioning.',
    ],
    bridgeRule:
      'Practices governed by conditional preferences anchored in empirical and normative expectations obey entirely different causal levers than unconditional moral convictions or descriptive habits.',
    conclusion:
      'Therefore, diagnosing whether a behavior is a social norm, descriptive norm, or moral rule—and intervening to shift shared reference-network expectations simultaneously—is essential for effective social reform.',
    steelmanVersion:
      'Bicchieri explains why intelligent, compassionate people sustain practices they privately despise: individual enlightenment fails whenever coordination on shared expectations remains locked by pluralistic ignorance.',
    classicObjection:
      'Moral psychologists object that many real-world norms blend personal moral disgust with peer expectations, making Bicchieri’s razor-sharp conditional/unconditional binary overly idealized.',
    counterReply:
      'Bicchieri grants hybrid motivation occurs empirically while insisting that testing counterfactual sensitivity ("Would you still do X if nobody else did or cared?") remains the decisive diagnostic separating social norms from pure moral autonomy.',
    seminarDebateMove:
      'Run Bicchieri’s counterfactual diagnostic live on a topic like tipping, academic dress codes, or honesty: "If you knew 90% of peers stopped doing X tomorrow and wouldn’t frown if you stopped, would you still do X?"',
    teachingAnalogy:
      'Trying to abolish a social norm by lecturing one person in private is like telling one driver to switch to the left side of the highway before updating everyone else’s expectations.',
  },
];

export const SOCIAL_ADDED_PROTOCOLS: OperationalProtocol[] = [
  {
    id: 'protocol-anchoring-grounding-audit',
    title: 'Grounding, Anchoring & Conferral Diagnostic Protocol',
    subfield: 'Social Ontology & Institutional Facts',
    purpose:
      'Disentangle brute material substrates, local status conferrals, metaphysical grounds, and historical anchors in contested social-category or institutional disputes.',
    steps: [
      {
        phase: '1. Isolate the Target Social Fact or Status',
        operation:
          'State precisely the attributed social property or institutional fact (e.g., "eligible voter," "essential worker," "refugee," or "currency") and check whether it is epistemically objective despite ontological dependence.',
        edgeCaseFailure:
          'Dismissing an institutional status as "subjective opinion" merely because it relies on human rules.',
      },
      {
        phase: '2. Separate Grounds from Anchors (Epstein)',
        operation:
          'Ask two separate questions: (a) What current facts about this entity/person satisfy the rule (grounds)? (b) What historical laws, material setups, or conventions put the rule in place (anchors)?',
        edgeCaseFailure:
          'Treating current individual beliefs as the sole grounds of complex economic or legal facts.',
      },
      {
        phase: '3. Identify Institutional vs. Communal Conferral (Ásta)',
        operation:
          'Map who wields standing to confer the status in this context, what base property they attempt to track, and whether official institutional status diverges from informal communal conferral.',
        edgeCaseFailure:
          'Assuming legal status guarantees identical social treatment across informal communal spaces.',
      },
      {
        phase: '4. Trace Interactive Looping Effects (Hacking)',
        operation:
          'Observe how categorized subjects react to, resist, or re-signify the label over time—modifying behavior and destabilizing the anchor criteria.',
        edgeCaseFailure:
          'Treating human social kinds as static, indifferent natural kinds like chemical elements.',
      },
      {
        phase: '5. Run Causal vs. Constitutive Amelioration Check (Haslanger)',
        operation:
          'Determine whether the category is causally shaped by social hierarchy or constitutively defined by it, and ask what target concept best advances justice.',
        edgeCaseFailure:
          'Inferring from "socially constructed" that a category is harmless or should immediately be erased from anti-oppression data tracking.',
      },
    ],
    workedCase: {
      scenario:
        'During a public health crisis, municipal gig-economy couriers are praised as "essential frontline workers" by news outlets, yet classified legally by app platforms as "independent contractors" without sick leave or protective equipment.',
      diagnosis:
        'Communal conferral (Ásta) via media and civic norms labels them "essential," while institutional-legal anchors (Epstein / Searle) ground their employment classification in platform contracts and labor statutes. Calling them "essential" rhetorically functions as Honnethian ideological recognition unless legal anchors and material resources (Haslanger) are restructured to confer enforceable labor deontic powers.',
    },
    applyInDebateOrTeaching:
      'Use this 5-step audit whenever policy debates stall over definitions ("Who counts as a family/worker/citizen?"): separate what facts *ground* membership under existing rules from whether we ought to shift the *anchors*.',
  },
  {
    id: 'protocol-group-agency-aggregation',
    title: 'Collective Agency & Discursive Dilemma Attribution Protocol',
    subfield: 'Collective Agency & Group Minds',
    purpose:
      'Diagnose whether a collective outcome reflects mere parallel I-mode behavior, Bratmanian shared planning, Gilbertian joint commitment, or autonomous List-Pettit corporate group agency.',
    steps: [
      {
        phase: '1. Test Reductive Planning vs. Parallel Individualism (Bratman / Tuomela)',
        operation:
          'Check whether individuals merely coordinate around mutual expectations (I-mode / Lewis convention) or interlock planning intentions ("I intend that we J") with meshing subplans, non-coercion, and common knowledge.',
        edgeCaseFailure:
          'Conflating coerced compliance or competitive strategic overlap with genuine shared planning.',
      },
      {
        phase: '2. Audit We-Mode Ethos & Joint Commitment (Tuomela / Gilbert)',
        operation:
          'Verify whether participants treat a collective ethos as their group reason ("standing in the same boat") and grant one another standing to rebuke unilateral withdrawal.',
        edgeCaseFailure:
          'Assuming statistical majority agreement (summativism) is necessary for a committee to hold an official belief.',
      },
      {
        phase: '3. Check Logical Proposition Aggregation (Discursive Dilemma)',
        operation:
          'Inspect whether the organization votes separately on interconnected premises and conclusions; test if majorities on premises contradict the majority on the conclusion.',
        edgeCaseFailure:
          'Expecting simple majority voting to automatically guarantee consistent institutional policies over time.',
      },
      {
        phase: '4. Locate Corporate Autonomous Agency (List & Pettit)',
        operation:
          'Determine whether the group enforces diachronic rational consistency through premise-based rules or deliberative feedback, producing multiply realizable institutional decisions.',
        edgeCaseFailure:
          'Dissolving corporate negligence entirely into isolated low-level employees when organizational procedures drove the outcome.',
      },
      {
        phase: '5. Assign Multi-Level Accountability',
        operation:
          'Separate individual officer guilt/liability, Gilbertian collective commitment, and corporate group responsibility—plus design checks preventing reckless institutional "incorporation."',
        edgeCaseFailure:
          'Either letting corporations shield officers completely or letting officers mask systemic organizational failures.',
      },
    ],
    workedCase: {
      scenario:
        'A three-member tech safety board evaluates launching an automated diagnostic tool requiring two conditions: clinical accuracy (P1) and privacy compliance (P2). Member A votes (Yes P1, No P2 -> Reject); Member B votes (No P1, Yes P2 -> Reject); Member C votes (Yes P1, Yes P2 -> Approve). Two-thirds vote Yes on P1 and two-thirds vote Yes on P2, yet two-thirds vote Reject overall.',
      diagnosis:
        'Classic Discursive Dilemma (List & Pettit): under a conclusion-based rule, the tool is rejected despite 2/3 majorities endorsing every statutory requirement; under a premise-based rule, the board approves launch even though 2/3 of members voted Reject! This proves the board’s institutional judgment exhibits autonomous supervenience rather than simple summativism.',
    },
    applyInDebateOrTeaching:
      'Walk corporate ethics or legal panels through this protocol to stop "who personally pushed the button?" evasions when institutional architecture causes systemic harm.',
  },
  {
    id: 'protocol-silencing-ignorance-triage',
    title: '5-Layer Epistemic Silencing & Ignorance Triage Protocol',
    subfield: 'Epistemic Injustice & Silencing',
    purpose:
      'Pinpoint the exact layer where communication, testimony, or credibility fails in contested institutional, legal, or interpersonal settings.',
    steps: [
      {
        phase: '1. Pre-Speech & Illocutionary Gate Check (Fricker / Langton)',
        operation:
          'Ask whether marginalized speakers were never invited to testify at all (preemptive testimonial injustice) or spoke clearly yet failed to secure illocutionary uptake due to distorted scripts (illocutionary disablement).',
        edgeCaseFailure:
          'Treating empty rooms or unheeded refusals as voluntary silence or mere misunderstanding.',
      },
      {
        phase: '2. Transactional Credibility & Comparative Audit (Fricker / Medina)',
        operation:
          'Evaluate both undue credibility deficits inflicted on marginalized speakers and comparative credibility excesses shielding privileged authorities from challenge.',
        edgeCaseFailure:
          'Ignoring how excessive deference to elites drives down the comparative plausibility of dissenting speakers.',
      },
      {
        phase: '3. Coerced Self-Censorship & Self-Trust Check (Dotson / Abramson)',
        operation:
          'Test whether the speaker truncated risky testimony before an incompetent audience (testimonial smothering) or endured targeted undermining of their rational self-confidence (epistemic gaslighting).',
        edgeCaseFailure:
          'Interpreting brief, cautious, or emotionally shaken testimony as dishonesty or lack of evidence.',
      },
      {
        phase: '4. Hermeneutical Gap vs. Willful Ignorance (Fricker / Pohlhaus / Dotson)',
        operation:
          'Determine whether the needed interpretive concept genuinely does not exist anywhere yet (Frickerian hermeneutical gap) or already thrives in subaltern communities while dominant knowers refuse uptake (willful hermeneutical ignorance / contributory injustice).',
        edgeCaseFailure:
          'Claiming "nobody had words for it" when marginalized communities explicitly articulated the critique for decades.',
      },
      {
        phase: '5. Third-Order Epistemic System Resilience Audit (Dotson / Medina)',
        operation:
          'Test whether the institution’s core standards of admissible evidence systematically immunize it from challenge, requiring structural epistemic friction rather than individual bias training.',
        edgeCaseFailure:
          'Applying a first-order implicit-bias workshop to solve a third-order exclusionary epistemological system.',
      },
    ],
    workedCase: {
      scenario:
        'A university sexual-assault hearing panel gives enormous weight to a star athlete’s "bright future" while dismissing a first-generation complainant’s fragmented testimony as "overreacting," and refuses to recognize campus activists’ concept of "coercive alcohol facilitation" as an inadmissible "ideological buzzword."',
      diagnosis:
        'Displays layered epistemic pathologies: Manne’s *himpathy* and Medina’s comparative *credibility excess* inflate the accused’s credibility while deflating the complainant’s (Frickerian testimonial injustice); emotional dismissal borders on *gaslighting* (Abramson); and labeling activists’ clear conceptual vocabulary an inadmissible buzzword commits Pohlhaus/Dotson’s *willful hermeneutical ignorance / contributory injustice*.',
    },
    applyInDebateOrTeaching:
      'Use this 5-layer triage in seminars to prevent students from slapping the vague label "testimonial injustice" onto every epistemic failure when silencing, gaslighting, or willful ignorance is the exact culprit.',
  },
  {
    id: 'protocol-recognition-ideology-test',
    title: 'Bivalent Justice & Ideological Recognition Stress-Test',
    subfield: 'Recognition, Redistribution & Critical Theory',
    purpose:
      'Evaluate reforms and recognition claims to distinguish genuine emancipatory parity from ideological praise, reifying identity politics, or transnational misframing.',
    steps: [
      {
        phase: '1. Map Fraser’s Three Dimensions (What & Who)',
        operation:
          'Audit economic maldistribution (resource inequality), cultural status subordination (institutionalized misrecognition), and political representation (who is included/excluded inside the frame).',
        edgeCaseFailure:
          'Treating wage inequality purely as wounded pride or cultural exclusion purely as cash transfer.',
      },
      {
        phase: '2. Run Honneth’s Ideological Recognition Check',
        operation:
          'Verify whether symbolic praise ("essential heroes," "resilient caregivers") is coupled with actual material, legal, and institutional preconditions enabling genuine autonomy.',
        edgeCaseFailure:
          'Celebrating flattering cultural recognition slogans that obscure worsened working conditions.',
      },
      {
        phase: '3. Check Colonial & Asymmetric Power Residue (Fanon / Taylor)',
        operation:
          'Ask whether recognition is handed down unilaterally on dominant terms without dismantling hierarchical sovereignty or erasing non-dominant cultural horizons.',
        edgeCaseFailure:
          'Assuming formal difference-blind inclusion or patronizing token recognition heals colonial alienation.',
      },
      {
        phase: '4. Classify Remedy: Affirmative vs. Transformative',
        operation:
          'Test whether the proposal only reallocates surface goods/affirmation inside existing structures (affirmative) or reshapes deep productive and cultural boundaries (transformative / non-reformist reform).',
        edgeCaseFailure:
          'Triggering stigmatizing backlash by pairing rigid group labeling with stigmatized means-tested payouts.',
      },
      {
        phase: '5. Verify Participatory Parity Benchmark',
        operation:
          'Confirm both objective material independence and intersubjective peer standing are strengthened for all affected participants across borders.',
        edgeCaseFailure:
          'Evaluating justice strictly within arbitrary national borders when harms cross global supply chains (misframing).',
      },
    ],
    workedCase: {
      scenario:
        'A multinational apparel brand launches a "Global Women Empowerment" marketing campaign praising garment workers’ craftsmanship while keeping wages below subsistence and excluding overseas factory unions from domestic corporate governance.',
      diagnosis:
        'Fails Honneth’s ideological-recognition test (symbolic esteem without material/legal preconditions for autonomy), locks workers in affirmative tokenism rather than transformative redistribution, and exemplifies Fraser’s *misframing* by denying transnational workers standing to contest corporate rules governing their lives.',
    },
    applyInDebateOrTeaching:
      'Run corporate DEI initiatives, welfare reforms, or climate treaties through this 5-step test to expose hidden ideological affirmation or geographic misframing immediately.',
  },
  {
    id: 'protocol-norm-intervention-diagnostic',
    title: 'Norm Intervention, Pluralistic Ignorance & Power Audit Protocol',
    subfield: 'Trust, Norms, Conventions & Social Power',
    purpose:
      'Diagnose whether an entrenched social practice is a Lewis convention, descriptive habit, Bicchieri social norm, moral commitment, or disciplinary/3rd-face power structure—and select the matching intervention.',
    steps: [
      {
        phase: '1. Identify the Underlying Game & Expectation Profile (Lewis / Bicchieri)',
        operation:
          'Check if compliance solves pure coordination (Lewis convention), copies visible behavior without sanctions (descriptive norm), or responds to empirical + normative expectations inside a reference network (social norm).',
        edgeCaseFailure:
          'Treating a sanction-backed social norm as an easy-to-swap coordination convention or private preference.',
      },
      {
        phase: '2. Test for Pluralistic Ignorance',
        operation:
          'Compare private attitudes anonymously against perceived peer attitudes: identify whether most participants privately dissent while falsely assuming everyone else approves.',
        edgeCaseFailure:
          'Assuming public compliance reflects authentic endorsement and lecturing individuals on morality.',
      },
      {
        phase: '3. Diagnose Trust Basis & Transparency Survival (Hardin / Baier)',
        operation:
          'Assess whether compliance relies on repeat-game encapsulated incentives (Hardin), vulnerable goodwill (Baier), or coerced dependency that fails Baier’s transparency test.',
        edgeCaseFailure:
          'Treating coerced compliance or mafia-style loyalty as healthy moral trust.',
      },
      {
        phase: '4. Screen for Lukes’s 2nd/3rd Face & Foucaultian Normalization',
        operation:
          'Investigate who controls the agenda (2nd face), whether latent preferences are shaped against real interests (3rd face), and what disciplinary surveillance or biopolitical classification shapes self-policing.',
        edgeCaseFailure:
          'Interpreting absence of overt protest as free, uncoerced consent.',
      },
      {
        phase: '5. Deploy Targeted Expectation-Shifting Intervention',
        operation:
          'Coordinate collective public preference revelation, trendsetters across the reference network, and structural rule changes rather than isolated individual guilt appeals.',
        edgeCaseFailure:
          'Expecting private persuasion alone to break a coordinated social norm or disciplinary apparatus.',
      },
    ],
    workedCase: {
      scenario:
        'At an engineering firm, nearly every junior analyst regularly answers non-urgent messages at 11 p.m., even though anonymous surveys reveal 85% crave offline evenings and quietly judge the culture unsustainable.',
      diagnosis:
        'Classic *pluralistic ignorance* locking in a toxic workplace *social norm* (Bicchieri): analysts hold accurate empirical expectations ("everyone logs on late") and punitive normative expectations ("managers expect constant availability"), reinforced by panoptic digital monitoring (Foucault) and third-face hustle norms (Lukes). Changing individual beliefs fails; management and team trendsetters must publicly reveal the 85% consensus and enact coordinated shutdown windows shifting expectations across the entire reference network.',
    },
    applyInDebateOrTeaching:
      'Use this protocol to contrast game-theoretic norm engineering (Bicchieri/Lewis) with radical power critique (Lukes/Foucault)—showing when coordination tools suffice and when structural power blocks consensus.',
  },
];

export const SOCIAL_ADDED_WISDOM: string[] = [
  'Searle’s mature social ontology routes all institutional reality through Status Function Declarations (double direction of fit) enacted silently via embodied Background capacities.',
  'Brian Epstein’s Ant Trap breaks social ontology out of pure psychology: what *grounds* a social fact (money, debt, corporate liability) can include non-human physical stuff, while *anchors* fix the constitutive frame rules themselves.',
  'Ásta’s conferralism shifts social properties from static natural essences to context-dependent statuses conferred by subjects with institutional or communal standing.',
  'Ian Hacking separates indifferent kinds (quarks) from interactive human kinds: classified people talk back, adapt, or resist—creating continuous feedback looping effects.',
  'Raimo Tuomela’s "pro-group I-mode" mimics cooperation superficially for private ends, whereas genuine "we-mode" binds agents via a shared group ethos and the collectivity ("same-boat") condition.',
  'List and Pettit’s Discursive Dilemma proves proposition-wise majority voting over logically linked issues forces groups either to betray logical coherence or decouple collective judgments from simple member vote sums.',
  'Margaret Gilbert’s anti-summativism demonstrates a plural subject can uphold a belief or bear collective guilt "as a body" even when individual members harbor private doubts.',
  'Michael Bratman dodges vicious circularity in "I intend that we J" by reading "we J" in a cooperation-neutral way while securing sharedness via meshing subplans, mutual responsiveness, and non-coercion.',
  'Sally Haslanger’s social structures loop cultural schemas and material resources together; ideology works not as private delusion inside heads, but as public cultural technes organizing unequal practices.',
  'Katharine Jenkins extends Haslanger’s ameliorative project by distinguishing gender-as-structural-class from gender-as-identity so trans women are robustly included without erasing structural analysis.',
  'Pierre Bourdieu’s habitus translates class history into pre-reflective bodily poise; symbolic violence happens when misrecognition (*méconnaissance*) makes inherited privilege look like natural merit.',
  'Judith Butler treats gender not as theatrical choice behind a mask, but as coerced, iterative citation of regulatory norms that retroactively creates the illusion of natural substance.',
  'Miranda Fricker’s preemptive testimonial injustice silences marginalized speakers before speech by never asking them at all; testimonial and hermeneutical justice act as individual corrective virtues.',
  'José Medina rejects Fricker’s asymmetry on credibility excess: in comparative epistemic contests, inflated deference to the privileged cultivates arrogance and meta-blindness while depressing marginalized credibility.',
  'Gaile Pohlhaus Jr. and Kristie Dotson show that dominant knowers perpetrate willful hermeneutical ignorance and contributory injustice by actively refusing subaltern concepts already built by marginalized communities.',
  'Dotson’s third-order epistemic oppression resists internal reform because the dominant epistemological system’s own standards of evidence shield it against external critique.',
  'Rae Langton diagnoses pornography’s silencing power as *illocutionary disablement*: distorted uptake rules prevent a woman’s clear spoken "no" from counting as an act of refusal.',
  'Kate Manne shifts misogyny from private hatred to patriarchal law-enforcement paired with *himpathy* toward privileged perpetrators, while Kate Abramson exposes gaslighting as dismantling epistemic self-trust.',
  'Nancy Fraser’s perspectival dualism resists Axel Honneth’s psychological recognition monism, testing economy (redistribution), status (recognition), and borders (misframing) against *participatory parity*.',
  'Frantz Fanon exposes how colonial racism breaks Hegel’s master-slave dialectic: colonial masters extract labor without seeking reciprocal recognition, imposing an alienating epidermal racial schema.',
  'Marilyn Frye’s birdcage reveals why microscopic focus on isolated incidents misses systematic double binds; bell hooks and Patricia Hill Collins center interlocking race-class-gender domination across four power domains.',
  'David Lewis models conventions as common-knowledge solutions to pure coordination games, whereas Cristina Bicchieri models social norms as conditional compliance driven by empirical + normative expectations—often trapped by pluralistic ignorance.',
];

export const SOCIAL_TEACHING_SCRIPTS: TeachingScript[] = [
  {
    id: 'script-social-ontology',
    topic: 'How Institutions Are Real Without Being Brute Matter (Searle, Epstein, Ásta)',
    subfield: 'Social Ontology & Institutional Facts',
    noviceExplanation:
      'Hold up a $20 bill and ask: what makes this paper buy lunch while an identical sheet of green cotton paper does not? Physically they match, yet human collective recognition confers status functions ("X counts as Y in C") backed by Declarations, local contextual conferrals (Ásta), and historical legal anchors (Epstein). Social facts depend on human practices to exist (ontologically subjective), yet once anchored they produce completely objective, verifiable truths (epistemically objective).',
    expertDefense:
      'Against naive anthropocentric individualism ("social facts live purely in current heads"), invoke Brian Epstein’s grounding/anchoring distinction: the *grounds* of daily institutional facts (corporate servers, ecological damages, treasury printing) extend outside current mental states, while Ásta’s conferralism tracks how local institutional and communal standing modulates constraints dynamically without surrendering social realism (Haslanger/Hacking).',
    socraticSequence: [
      'If everyone on Earth simultaneously forgot what money was, would your $20 bill lose its chemical cellulose structure or its purchasing power?',
      'Does the fact that money’s value depends on human attitudes mean you can unilaterally declare Monopoly paper legal tender at the grocery store?',
      'When an automated trading algorithm triggers corporate bankruptcy overnight while all human executives are asleep, what *grounded* that institutional fact?',
    ],
    memorableAnalogy:
      'Think of an umpire calling "strike": the baseball’s 95 mph trajectory is a brute physical fact, the strike zone rule is a historical anchor, and the umpire’s authoritative declaration confers an institutional status that transforms the entire game.',
    commonAudienceTrap:
      'Confusing "ontologically subjective / socially constructed" with "arbitrary personal opinion or unreal illusion."',
  },
  {
    id: 'script-collective-agency',
    topic: 'From Interlocking Individual Plans to Autonomous Corporate Minds',
    subfield: 'Collective Agency & Group Minds',
    noviceExplanation:
      'How do two friends painting a house differ from two strangers accidentally painting opposite walls, and how does a corporation qualify as a real agent? Michael Bratman builds modest shared action from interlocking individual plans ("I intend that we J") with compatible subplans. Margaret Gilbert adds an explicit joint commitment creating standing to rebuke unilateral abandonment. When organized bodies vote across linked issues, the Discursive Dilemma (List & Pettit) forces the group to develop its own consistent institutional judgment.',
    expertDefense:
      'Defend List & Pettit’s non-reductive corporate agency without positing spooky group consciousness: the impossibility theorem proves proposition-wise majority voting cannot guarantee universal domain, anonymity, systematicity, and logical consistency simultaneously. Choosing premise-based collectivization of reason makes group judgments multiply realizable and causally autonomous from simple member sums, grounding irreducible corporate responsibility alongside Tuomela’s we-mode ethos.',
    socraticSequence: [
      'If I intend "we go to New York" by locking you in my car trunk, why does Bratman deny that counts as shared agency even though we both travel together?',
      'If two friends walking together agree "you can run away silently anytime," would Gilbert still classify them as forming a plural subject?',
      'When 2/3 of a three-judge panel vote Yes on each legal premise yet 2/3 vote No on the final liability conclusion, whose judgment is the court’s judgment?',
    ],
    memorableAnalogy:
      'A corporate board facing the Discursive Dilemma is like an orchestra playing from a shared score: individual musicians hold separate parts, yet preserving harmony forces institutional commitment beyond averaging private preferences.',
    commonAudienceTrap:
      'Assuming anti-reductionists like Gilbert or List & Pettit believe in floating mystical "group souls" possessing private phenomenal consciousness.',
  },
  {
    id: 'script-social-construction',
    topic: 'Schemas, Habitus & Performativity: How Construction Feels Natural',
    subfield: 'Social Construction, Kinds & Ideology',
    noviceExplanation:
      'Why do constructed categories like gender, race, or elite "taste" feel deeply natural and automatic rather than made up? Sally Haslanger shows cultural scripts (schemas) and unequal money/buildings (resources) lock together in self-validating loops. Pierre Bourdieu shows class conditions sink right into bodily posture and gut instincts (*habitus*), making inherited advantage look like natural brilliance (*symbolic violence*). Judith Butler shows gender stabilizes through repeated normative performances (*performativity*), not inner essences.',
    expertDefense:
      'Keep constitutive social realism and poststructuralist critique in productive tension rather than conflating them: Haslanger and Hacking rescue objective truth-tracking critique against relativism via causal/constitutive construction and interactive looping, while Butler guards against treating pre-discursive binary anatomy as ideologically neutral—and Katharine Jenkins updates amelioration to distinguish structural gender-class from trans-inclusive gender-identity.',
    socraticSequence: [
      'If wealth disparity causes unequal neighborhood schools, and unequal test scores then get cited to justify the funding gap, which comes first—the schema or the resource?',
      'Why does Bourdieu say elite academic exams exercise *symbolic violence* even when no teacher openly insults working-class students?',
      'What separates Judith Butler’s Austinian "performativity" from choosing an outfit like an actor before a stage play?',
    ],
    memorableAnalogy:
      'Like stepping onto a moving airport walkway calibrated to one stride length, social structures feel effortless if your habitus matches the belt and trippingly unnatural if it does not.',
    commonAudienceTrap:
      'Caricaturing either Haslanger as denying physical bodies or Butler as claiming individuals can casually wake up and reinvent gender by sheer morning whim.',
  },
  {
    id: 'script-epistemic-injustice',
    topic: 'Credibility Deficits, Silencing, Gaslighting & Willful Ignorance',
    subfield: 'Epistemic Injustice & Silencing',
    noviceExplanation:
      'Miranda Fricker showed we can wrong someone specifically as a knower—either by discounting their word out of prejudice (testimonial injustice) or leaving society short of shared concepts like "sexual harassment" (hermeneutical injustice). Later thinkers uncovered even sharper mechanisms: never asking marginalized speakers in the first place (preemptive injustice), speakers self-censoring before hostile audiences (Dotson’s smothering), words losing uptake force (Langton’s illocutionary disablement), dominant knowers ignoring subaltern vocabularies (Pohlhaus’s willful ignorance), and dismantling self-trust (gaslighting).',
    expertDefense:
      'Demonstrate why Fricker’s virtue-epistemological framework hits structural limits diagnosed by Medina, Pohlhaus, and Dotson (2014): first, credibility works comparatively in social contests so elite *credibility excess* actively suppresses marginalized rivals and breeds meta-blindness (Medina); second, marginalized communities rarely lack interpretive concepts internally, shifting blame to dominant knowers’ willful resistance; third, *third-order* epistemic oppression resides in the dominant epistemology’s self-sealing evidential norms, requiring systemic paradigm friction rather than individual bias training alone.',
    socraticSequence: [
      'If a marginalized community already coined an accurate term for their harm, why does calling dominant dismissal a "shared conceptual gap" misdiagnose the injustice?',
      'What distinguishes someone ignoring your spoken "no" out of callous cruelty versus failing even to hear "no" as an act of refusal?',
      'When an institution’s rules of "objective evidence" systematically filter out lived structural testimony, can polite individual open-mindedness fix the problem alone?',
    ],
    memorableAnalogy:
      'Testimonial injustice turns down a speaker’s microphone; hermeneutical injustice leaves the key word missing from the dictionary; willful ignorance refuses to open the subaltern dictionary sitting right on the desk; third-order oppression wires the soundboard to filter out every rival frequency.',
    commonAudienceTrap:
      'Collapsing every epistemic harm under generic "testimonial injustice," or confusing Fricker’s no-fault structural gap with Pohlhaus/Dotson’s culpable willful ignorance.',
  },
  {
    id: 'script-recognition-critical',
    topic: 'Recognition vs. Redistribution, Colonial Alienation & Ideological Praise',
    subfield: 'Recognition, Redistribution & Critical Theory',
    noviceExplanation:
      'What drives struggles for social justice: unfair paychecks or wounded dignity? Axel Honneth traces social conflict to three spheres of recognition—love (self-confidence), legal rights (self-respect), and social solidarity (self-esteem). Nancy Fraser responds that capitalist class maldistribution and cultural misrecognition obey distinct structural logics—plus global borders create political *misframing*—requiring both economic restructuring and equal peer status (*participatory parity*). Meanwhile, Frantz Fanon warns that under colonialism, masters seek labor rather than mutual recognition, and Honneth warns praise without power turns into *ideological recognition*.',
    expertDefense:
      'Hold Honneth’s immanent normative reconstruction alongside Fraser’s perspectival dualism and Fanon’s colonial critique: Honneth (2007) absorbs Althusserian suspicion by stipulating that authentic recognition requires material and institutional realization conditions, while Fraser’s 2×2 matrix exposes why *affirmative* remedies (means-tested welfare + essentialist multiculturalism) reinforce stigma and reification compared to *transformative* remedies and non-reformist reforms addressing transnational *abnormal justice*.',
    socraticSequence: [
      'If society showers poorly paid nurses or gig workers with glowing "hero" tributes without raising pay or granting bargaining power, is that Honnethian solidarity or ideological recognition?',
      'How can a billionaire gay executive suffer misrecognition without class maldistribution, while an underpaid white factory worker suffers maldistribution without racialized status stigma?',
      'Why does Frantz Fanon say formal legal emancipation handed down without struggle leaves colonial recognition broken?',
    ],
    memorableAnalogy:
      'Redistribution without recognition hands someone cash while barring them from the front door; ideological recognition gives them a VIP applause trophy while locking them inside an unpaid shift.',
    commonAudienceTrap:
      'Equating Bourdieu’s *misrecognition* (mistaking hierarchy for natural merit) with Honneth’s *misrecognition* (denial of moral respect/esteem), or conflating affirmative multiculturalism with transformative justice.',
  },
  {
    id: 'script-structural-oppression',
    topic: 'The Birdcage, White Ignorance & Non-Ideal Responsibility',
    subfield: 'Structural Oppression, Race & Gender',
    noviceExplanation:
      'Why do intelligent observers argue "there’s no structural oppression here—every rule looks fair one by one"? Marilyn Frye compares oppression to a birdcage: staring closely at one single wire makes escape look easy, while stepping back reveals criss-crossing wires and no-win double binds. bell hooks and Patricia Hill Collins show race, class, and gender interlock across four domains of power, Charles Mills exposes how white supremacy engineers active *white ignorance* and idealizes philosophy away from racial rectification, and Iris Marion Young explains how everyday participants share forward-looking political responsibility.',
    expertDefense:
      'Connect non-ideal epistemology directly to collective responsibility: Mills’s critique of Rawlsian ideal-as-idealized-model ("Ideal Theory as Ideology") exposes why abstracting away real history systematically distorts normative priorities, while Young’s four parameters (power, privilege, interest, collective ability) shield the Social Connection Model against Nussbaum’s paralysis objection—preserving liability for discrete culpable wrongs while mobilizing structural collectives for non-blaming transformation.',
    socraticSequence: [
      'Why can checking every individual law for explicit racial or gender slurs still miss a Frye-style birdcage completely?',
      'How does Charles Mills refute the claim that "white ignorance" simply means a biological lack of information among white individuals?',
      'If millions of ordinary shoppers didn’t invent sweatshop rules, how do Young’s four parameters tell a student union vs. a fashion CEO what each ought to do first?',
    ],
    memorableAnalogy:
      'Think of a multi-lane traffic jam where nobody broke a single speed limit: blaming one driver (liability model) solves nothing, whereas redesigning highway interchanges (social connection) aligns those with engineering power, commuters’ interest, and transit coalitions.',
    commonAudienceTrap:
      'Confusing Young’s shared political responsibility with personal criminal guilt—causing defensive paralysis instead of collective action.',
  },
  {
    id: 'script-trust-norms-power',
    topic: 'Conventions, Social Norms, Trust & Invisible Power',
    subfield: 'Trust, Norms, Conventions & Social Power',
    noviceExplanation:
      'What holds everyday social behavior together without police on every corner? David Lewis shows simple coordination problems stabilize into self-enforcing conventions via common knowledge. Cristina Bicchieri reveals that harder social norms depend on both *empirical expectations* (what peers do) and *normative expectations* (what peers think you ought to do)—creating traps of *pluralistic ignorance* where everyone conforms even while privately dissenting. Beneath norms lie competing forms of trust (Hardin’s self-interest vs. Baier’s vulnerable goodwill) and invisible power shaping what people want (Lukes’s 3rd face) and how they self-police (Foucault).',
    expertDefense:
      'Integrate game-theoretic norm analytics with critical power theory instead of pitting them blindly: Bicchieri’s conditional-expectation framework explains *why* pluralistic ignorance persists rationally even among skeptics, while Lukes and Foucault interrogate *who constructed the reference network’s normative payoffs* and how disciplinary/biopolitical regimes manufacture compliant subjectivities—and Annette Baier’s transparency test prevents social-capital theorists from romanticizing exploitative or coercive trust networks.',
    socraticSequence: [
      'Why does moral lecturing about a harmful custom fail when every individual believes 90% of neighbors will ostracize their family for breaking it?',
      'Could two members of an extortion syndicate display Russell Hardin’s encapsulated-interest trust while failing Annette Baier’s moral transparency test?',
      'How can Lukes’s third face of power and Foucault’s Panopticon operate smoothly even when zero observable conflicts or police batons appear?',
    ],
    memorableAnalogy:
      'A social norm reinforced by pluralistic ignorance resembles forty people clapping loudly after a mediocre speech because each fears being the lone skeptic—nobody likes it, yet everyone reinforces everyone else’s silence.',
    commonAudienceTrap:
      'Collapsing Bicchieri’s descriptive norms, social norms, and moral norms together, or treating trust as unconditionally virtuous regardless of what motives sustain it.',
  },
];
