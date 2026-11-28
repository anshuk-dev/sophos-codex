import type { ExamQuestion } from '../../../types/philosophy.ts';

export const SOCIAL_QUESTIONS_PART_1: ExamQuestion[] = [
  // =========================================================================
  // SET II: Q51–Q100 (10 Basic, 13 Intermediate, 14 Advanced, 13 Expert)
  // =========================================================================
  {
    id: 'soc-51',
    number: 51,
    tier: 'Basic',
    subfield: 'Social Ontology & Institutional Facts',
    topic: 'Ásta: Conferralism and Context Dependence',
    sourceAnchor: 'Ásta, Categories We Live By (2018), Chs. 1–2',
    stem: 'In Ásta’s conferralist social ontology, what makes a baseball pitch a "strike" or a person hold a particular social category in a given setting?',
    options: [
      'Authoritative subjects in that context confer the status upon the target while tracking some perceived base property, imposing local constraints and enablements.',
      'An innate molecular essence inside the baseball or person generates the status identically across every time and country.',
      'The target’s own private silent wishes unilaterally assign the category regardless of anyone else’s recognition.',
      'A purely mathematical deduction from physical velocity eliminates any need for social evaluators.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ásta models social properties after an umpire’s strike call: subjects with institutional or communal standing confer the property onto a target in context C while attempting to track a base feature, establishing real constraints and enablements.',
    teachingTakeaway:
      'Conferralism captures why social statuses feel solid inside a room yet shift across borders and institutions.',
    distractorAnalysis: {
      1: {
        trapName: 'Natural Essentialism Trap',
        whyTempting: 'Physical speed or bodily traits are involved as the tracked base.',
        refutation:
          'Ásta stresses that the tracked physical base alone does not constitute the social status without social conferral.',
      },
      2: {
        trapName: 'Subjective-Whim Misreading',
        whyTempting: 'Both conferralism and voluntarism deny biological determinism.',
        refutation:
          'A batter cannot overrule the umpire; conferral depends on evaluators holding contextual social standing.',
      },
      3: {
        trapName: 'Physicalist Reduction',
        whyTempting: 'Modern sports use radar cameras.',
        refutation:
          'Even radar readings require human rules and authorities conferring strike-zone relevance.',
      },
    },
  },
  {
    id: 'soc-52',
    number: 52,
    tier: 'Basic',
    subfield: 'Social Construction, Kinds & Ideology',
    topic: 'Bourdieu: Habitus as Feel for the Game',
    sourceAnchor: 'Pierre Bourdieu, Outline of a Theory of Practice (1972/1977), Ch. 2',
    stem: 'What does Pierre Bourdieu mean by describing an agent’s "habitus" as a "feel for the game"?',
    options: [
      'Conscious memorization of formal parliamentary bylaws prior to every social conversation',
      'Genetic instincts shared identically by all humans regardless of socioeconomic class',
      'Durable, embodied dispositions shaped by social history that guide effortless, improvised action inside a given field without explicit calculation',
      'A strict rule banning competitive sports inside academic universities',
    ],
    correctIndex: 2,
    correctExplanation:
      'Bourdieu introduces habitus as a system of durable, transposable bodily and cognitive dispositions structured by past conditions—allowing agents to improvise smoothly in a social field just as an experienced athlete anticipates plays without calculating equations.',
    teachingTakeaway:
      'Habitus resolves the false choice between mechanical social determinism and hyper-rationalistic conscious calculation.',
    distractorAnalysis: {
      0: {
        trapName: 'Intellectualist Fallacy',
        whyTempting: 'Social games are governed by norms and regularities.',
        refutation:
          'Bourdieu explicitly contrasts lived habitus against conscious rule-recitation.',
      },
      1: {
        trapName: 'Biological Universalism',
        whyTempting: 'Habitus is deeply bodily.',
        refutation:
          'Although embodied, habitus is differentiated by class, education, and historical trajectory—not innate biology.',
      },
      3: {
        trapName: 'Literal-Game Confusion',
        whyTempting: 'Takes Bourdieu’s metaphor literally.',
        refutation:
          '"Game" is Bourdieu’s structural metaphor for any competitive social field (art, academy, law).',
      },
    },
  },
  {
    id: 'soc-53',
    number: 53,
    tier: 'Basic',
    subfield: 'Recognition, Redistribution & Critical Theory',
    topic: 'Taylor: Equal Dignity vs. Politics of Difference',
    sourceAnchor: 'Charles Taylor, "The Politics of Recognition" (1992)',
    stem: 'How does Charles Taylor distinguish the "politics of equal dignity" from the "politics of difference"?',
    options: [
      'Equal dignity applies only to monarchs, whereas difference applies only to citizens.',
      'Equal dignity insists on difference-blind universal rights identical for everyone, whereas the politics of difference demands recognizing and protecting distinct cultural identities and historical particularity.',
      'Equal dignity demands abolishing all written constitutions, whereas difference demands absolute uniform laws.',
      'Both terms refer identically to pure monetary income redistribution without cultural claims.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Taylor shows both politics arise from modern universalism: the politics of equal dignity emphasizes uniform, difference-blind citizen entitlements, whereas the politics of difference argues blind uniformity often covertly privileges the dominant culture and requires acknowledging distinct group identities.',
    teachingTakeaway:
      'Modern multicultural debates frequently pit two rival offshoots of the very same ideal of equal recognition against each other.',
    distractorAnalysis: {
      0: {
        trapName: 'Feudal-Honor Confusion',
        whyTempting: 'Taylor begins by contrasting aristocratic *honor* with modern *dignity*.',
        refutation:
          'Equal dignity replaced aristocratic honor with universal citizen standing.',
      },
      2: {
        trapName: 'Polarity Reversal',
        whyTempting: 'Swaps uniform law onto the wrong side.',
        refutation:
          'Difference-blind universal law belongs to equal dignity, whereas differentiated accommodations belong to the politics of difference.',
      },
      3: {
        trapName: 'Distributive Collapse',
        whyTempting: 'Equal dignity includes socioeconomic entitlements.',
        refutation:
          'Taylor centers dialogical identity formation and cultural survival, not mere income transfers.',
      },
    },
  },
  {
    id: 'soc-54',
    number: 54,
    tier: 'Basic',
    subfield: 'Structural Oppression, Race & Gender',
    topic: 'Frye: The Birdcage Analogy',
    sourceAnchor: 'Marilyn Frye, "Oppression" in The Politics of Reality (1983)',
    stem: 'Why does Marilyn Frye compare structural oppression to a birdcage?',
    options: [
      'Because oppression always relies on literal steel bars and iron padlocks.',
      'Because birds naturally prefer small cages to open skies.',
      'Because oppression affects only one isolated individual per household.',
      'Because examining any single barrier up close makes confinement look accidental or trivial, whereas stepping back reveals an interlocking network of barriers that immobilizes a group.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Frye argues that microscopic inspection of a single wire cannot explain why the bird does not simply fly around it; only macroscopic attention to how economic, legal, sexual, and cultural wires interlock explains systematic immobilization.',
    teachingTakeaway:
      'To see structural oppression clearly, zoom out from isolated incidents to map how multiple small constraints lock together.',
    distractorAnalysis: {
      0: {
        trapName: 'Literalist Trap',
        whyTempting: 'Prisons are real oppressive sites.',
        refutation:
          'Frye’s cage is an analytical metaphor explaining informal and institutional double binds.',
      },
      1: {
        trapName: 'Adaptive-Preference Myth',
        whyTempting: 'Invokes internalized contentment.',
        refutation:
          'Frye stresses external structural immobilization and no-win penalties, not voluntary preference for confinement.',
      },
      2: {
        trapName: 'Individualist Atomization',
        whyTempting: 'Confuses personal bad luck with oppression.',
        refutation:
          'Frye emphasizes that oppression strikes people systematically *in virtue of group membership*.',
      },
    },
  },
  {
    id: 'soc-55',
    number: 55,
    tier: 'Basic',
    subfield: 'Trust, Norms, Conventions & Social Power',
    topic: 'Lewis: Conventions as Coordination Solutions',
    sourceAnchor: 'David Lewis, Convention: A Philosophical Study (1969), Ch. 1',
    stem: 'In David Lewis’s analysis, what kind of social problem does a convention (such as driving on the right or speaking a shared vocabulary) solve?',
    options: [
      'A purely destructive zero-sum war where one side can gain only by impoverishing the other',
      'A single person’s private solitaire puzzle requiring no interaction with others',
      'A recurring coordination problem with multiple possible equilibria where everyone prefers matching one another’s behavior over mismatch',
      'A constitutional crisis solvable solely by armed military coercion',
    ],
    correctIndex: 2,
    correctExplanation:
      'Lewis defines conventions as arbitrary but self-enforcing regularities solving coordination games: whether everyone drives on the left or right is arbitrary, yet once established in common knowledge, everyone prefers matching the shared regularity.',
    teachingTakeaway:
      'Conventions are self-enforcing precisely because nobody profits by unilaterally breaking a pure coordination rule.',
    distractorAnalysis: {
      0: {
        trapName: 'Zero-Sum Confusion',
        whyTempting: 'Many social rules govern fierce conflicts.',
        refutation:
          'Lewisian coordination games have coincident interests on matching diagonals—unlike pure zero-sum conflicts.',
      },
      1: {
        trapName: 'Solitary-Habit Error',
        whyTempting: 'Habits are regularities.',
        refutation:
          'A convention requires interdependent mutual expectations across a population.',
      },
      3: {
        trapName: 'Sovereign-Command Error',
        whyTempting: 'Traffic rules are codified in statutes.',
        refutation:
          'Lewis shows conventions often emerge and endure spontaneously without central coercion.',
      },
    },
  },
  {
    id: 'soc-56',
    number: 56,
    tier: 'Basic',
    subfield: 'Trust, Norms, Conventions & Social Power',
    topic: 'Foucault: Panopticism and Disciplinary Power',
    sourceAnchor: 'Michel Foucault, Discipline and Punish (1975), Part 3, Ch. 3',
    stem: 'Why does Michel Foucault treat Jeremy Bentham’s Panopticon prison design as the diagram of modern "disciplinary power"?',
    options: [
      'Because permanent, unverifiable visibility induces subjects to internalize surveillance and monitor their own behavior automatically without continuous physical violence',
      'Because it allows inmates to inspect guards privately through tinted mirrors',
      'Because it abolishes all schools, hospitals, and military barracks',
      'Because disciplinary power cares only about staging public executions in town squares',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Discipline and Punish, Foucault shows that because prisoners cannot tell whether the central tower is occupied at any moment, they become their own overseers—exemplifying productive disciplinary normalization across clinics, factories, and schools.',
    teachingTakeaway:
      'Modern disciplinary power replaces external chains with architectural and evaluative norms internalized by the subject.',
    distractorAnalysis: {
      1: {
        trapName: 'Gaze Reversal',
        whyTempting: 'Reverses who sees whom.',
        refutation:
          'The Panopticon relies on asymmetric visibility: the central inspector can see every cell while inmates cannot verify whether anyone watches.',
      },
      2: {
        trapName: 'Institutional Erasure',
        whyTempting: 'Foucault critiques carceral institutions.',
        refutation:
          'Foucault explicitly traces panoptic discipline *spreading throughout* schools, hospitals, and workshops.',
      },
      3: {
        trapName: 'Sovereign-Spectacle Trap',
        whyTempting: 'Foucault opens Discipline and Punish with a brutal public execution.',
        refutation:
          'Spectacle execution illustrates *sovereign* power, which modern disciplinary power largely supplanted.',
      },
    },
  },
  {
    id: 'soc-57',
    number: 57,
    tier: 'Basic',
    subfield: 'Trust, Norms, Conventions & Social Power',
    topic: 'Lukes: Three Dimensions of Power',
    sourceAnchor: 'Steven Lukes, Power: A Radical View (1974; 2nd ed. 2005), Ch. 1',
    stem: 'In Steven Lukes’s three-dimensional model of power, what specifically characterizes the "third face" (radical dimension) of power?',
    options: [
      'Prevailing in an open parliamentary vote when opposing bills collide directly',
      'Using armed police solely to disperse street protesters',
      'Paying cash bribes directly to election officials on television',
      'Shaping people’s beliefs, desires, and perceptions so that latent conflicts never even arise and subordinated groups accept their place without overt protest',
    ],
    correctIndex: 3,
    correctExplanation:
      'While the first dimension tracks overt voting/decision victories and the second tracks agenda-setting ("non-decision-making"), Lukes’s third dimension operates invisibly by molding desires and thoughts so dominated agents embrace arrangements contrary to their real interests.',
    teachingTakeaway:
      'The most complete exercise of power leaves zero visible conflict because people have been taught not to want alternatives.',
    distractorAnalysis: {
      0: {
        trapName: 'First-Face Confusion',
        whyTempting: 'Winning votes is the classic behavioralist picture of power.',
        refutation:
          'Prevailing in observable decision conflict is Robert Dahl’s *first dimension*, not Lukes’s third.',
      },
      1: {
        trapName: 'Overt-Coercion Distractor',
        whyTempting: 'Police coercion is obvious power.',
        refutation:
          'Violent suppression implies visible conflict, whereas third-face power prevents grievances from surfacing.',
      },
      2: {
        trapName: 'Illegal-Bribe Narrowing',
        whyTempting: 'Bribery corrupts policy.',
        refutation:
          'Third-face power works through routine socialization, ideology, and norms—not crude cash bribery.',
      },
    },
  },
  {
    id: 'soc-58',
    number: 58,
    tier: 'Basic',
    subfield: 'Social Construction, Kinds & Ideology',
    topic: 'Ideological Naturalization & Reification',
    sourceAnchor: 'Haslanger, Resisting Reality (2012), Ch. 16; Lukács (1923)',
    stem: 'What occurs during "ideological naturalization" (or reification) in critical social philosophy?',
    options: [
      'Scientists discover new elements on the periodic table using particle accelerators.',
      'Contingent, humanly constructed social roles and hierarchies come to seem like fixed, unchangeable laws of nature.',
      'Citizens vote democratically to preserve national parks and wilderness rivers.',
      'Philosophers write explicit definitions distinguishing brute facts from legal status.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ideological naturalization disguises historically specific social arrangements—such as gendered domestic divisions or racial hierarchies—as immutable biological or natural facts beyond political reform.',
    teachingTakeaway:
      'Whenever an unequal practice is defended as "just how nature wired humans," run an ideological-naturalization check.',
    distractorAnalysis: {
      0: {
        trapName: 'Natural-Science Pun',
        whyTempting: 'Uses "natural."',
        refutation:
          'Discovering chemical elements tracks mind-independent nature, not social hierarchy.',
      },
      2: {
        trapName: 'Environmental Pun',
        whyTempting: 'Conflates ecology with social critique.',
        refutation:
          'Conservation protects ecosystems, unrelated to ideological reification.',
      },
      3: {
        trapName: 'De-Reification Reversal',
        whyTempting: 'Mentions the exact distinction used to cure reification.',
        refutation:
          'Distinguishing brute from institutional facts *exposes* naturalization rather than committing it.',
      },
    },
  },
  {
    id: 'soc-59',
    number: 59,
    tier: 'Basic',
    subfield: 'Collective Agency & Group Minds',
    topic: 'List & Pettit: Corporate Group Agents Without Consciousness',
    sourceAnchor: 'Christian List & Philip Pettit, Group Agency (2011), Chs. 1 & 8',
    stem: 'When Christian List and Philip Pettit argue that corporations, courts, and universities can qualify as real "group agents," do they claim such groups possess subjective conscious feelings?',
    options: [
      'Yes; every corporation feels physical pain whenever its stock price drops.',
      'Yes; only entities possessing biological brains and subjective qualia can be group agents.',
      'No; group agents are functionally rational, goal-directed organizations with representational and motivational states, without possessing phenomenal consciousness or sentience.',
      'No; corporations cannot bear any moral or legal responsibility at all.',
    ],
    correctIndex: 2,
    correctExplanation:
      'List and Pettit defend a non-mystical functional realism: organized collectives exhibit representational beliefs, goals, and rational decision-making capacity (making them genuine agents accountable for actions), while wholly lacking phenomenal consciousness.',
    teachingTakeaway:
      'Rational moral agency (bearing accountability) does not require spooky hive-mind consciousness.',
    distractorAnalysis: {
      0: {
        trapName: 'Hive-Mind Caricature',
        whyTempting: 'Terming corporations "persons" or "agents" sounds anthropomorphic.',
        refutation:
          'List & Pettit carefully reject phenomenal sentience in corporate agents.',
      },
      1: {
        trapName: 'Phenomenal-Prerequisite Error',
        whyTempting: 'Individual human agents possess consciousness.',
        refutation:
          'List & Pettit deny qualia are necessary for functional rational agency.',
      },
      3: {
        trapName: 'Eliminativist Collapse',
        whyTempting: 'Infers "no feelings" -> "no accountability."',
        refutation:
          'Group agents bear *greater* institutional accountability precisely because they lack moral patienthood while wielding immense rational power.',
      },
    },
  },
  {
    id: 'soc-60',
    number: 60,
    tier: 'Basic',
    subfield: 'Structural Oppression, Race & Gender',
    topic: 'hooks: Margin to Center Critique',
    sourceAnchor: 'bell hooks, Feminist Theory: From Margin to Center (1984), Ch. 1',
    stem: 'What primary flaw did bell hooks diagnose in Betty Friedan’s The Feminine Mystique and mainstream mid-century white liberal feminism?',
    options: [
      'It mistakenly treated the specific dissatisfaction of college-educated, white, middle-class housewives as the universal experience of all women, ignoring race and working-class labor.',
      'It demanded too much solidarity with impoverished Black working-class women.',
      'It rejected all employment outside the home for every adult woman.',
      'It argued that patriarchy operates solely inside industrial factories.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Ch. 1 of Feminist Theory: From Margin to Center, hooks argues Friedan’s call for careers treated white middle-class leisure dissatisfaction as universal, erasing Black and poor women who had long worked grueling low-wage jobs outside the home.',
    teachingTakeaway:
      'Universalizing one privileged subgroup’s grievances distorts both diagnosis and emancipatory goals.',
    distractorAnalysis: {
      1: {
        trapName: 'Solidarity Inversion',
        whyTempting: 'Reverses hooks’s critique.',
        refutation:
          'hooks argued mainstream liberal feminism *failed* to center poor and Black women.',
      },
      2: {
        trapName: 'Anti-Employment Reversal',
        whyTempting: 'Friedan critiqued domestic confinement.',
        refutation:
          'Friedan advocated professional career access—hooks showed careerism alone ignores exploited labor and class.',
      },
      3: {
        trapName: 'Factory-Narrowing Error',
        whyTempting: 'Mixes Friedan with orthodox Marxism.',
        refutation:
          'Friedan focused primarily on suburban domesticity, not industrial factories.',
      },
    },
  },
  {
    id: 'soc-61',
    number: 61,
    tier: 'Intermediate',
    subfield: 'Social Ontology & Institutional Facts',
    topic: 'Searle: Double Direction of Fit in Declarations',
    sourceAnchor: 'Searle, Making the Social World (2010), Chs. 1 & 4',
    stem: 'Why do "Status Function Declarations" occupy a unique logical category in Searle’s speech-act taxonomy compared to assertives (statements) or directives (commands)?',
    options: [
      'They possess no direction of fit whatsoever and express pure emotion like "Ouch!"',
      'They carry a double direction of fit—changing the institutional world to match the words (world-to-word) precisely by representing that reality as already obtaining (word-to-world).',
      'They operate purely word-to-world, simply reporting pre-existing physical measurements.',
      'They require physical force rather than collective symbolic recognition.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Assertives have word-to-world fit (true if matching facts); directives/commissives have world-to-word fit (aiming to make world match words). Status Function Declarations uniquely combine both simultaneously: declaring "the session is adjourned" makes adjournment real by representing it as real.',
    teachingTakeaway:
      'Institutional creation happens linguistically when speaking a status into existence changes deontic reality in one move.',
    distractorAnalysis: {
      0: {
        trapName: 'Expressive Confusion',
        whyTempting: 'Expressives ("Congratulations!") lack direction of fit in Searle’s taxonomy.',
        refutation:
          'Declarations generate real institutional facts and carry double fit, unlike pure expressives.',
      },
      2: {
        trapName: 'Assertive Reduction',
        whyTempting: 'Once created, institutional facts can be reported assertively.',
        refutation:
          'Creating or sustaining an institution requires the creative world-making half alongside representation.',
      },
      3: {
        trapName: 'Brute-Coercion Trap',
        whyTempting: 'States back laws with police.',
        refutation:
          'Searle shows brute violence cannot generate deontic powers without collective recognition of Declarations.',
      },
    },
  },
  {
    id: 'soc-62',
    number: 62,
    tier: 'Intermediate',
    subfield: 'Social Ontology & Institutional Facts',
    topic: 'Epstein: Grounding vs. Anchoring Currency',
    sourceAnchor: 'Brian Epstein, The Ant Trap (2015), Chs. 5–6',
    stem: 'Using Brian Epstein’s framework in The Ant Trap, how does the "grounding" of a particular dollar bill differ from the "anchoring" of dollar currency rules?',
    options: [
      'Grounding refers solely to physical gold bullion, while anchoring refers solely to maritime shipping.',
      'Anchoring applies only to biological species, whereas grounding applies only to mathematics.',
      'There is no difference; both words denote individual speakers believing a bill has value.',
      'Grounding consists of the specific facts (such as being printed by the Bureau of Engraving) that satisfy the currency rule here and now, whereas anchoring consists of the broader historical, legal, and social facts that put that currency rule in place.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Epstein separates the metaphysical grounding relation (why *this* token bill is a dollar under our frame) from the anchoring relation (what facts put the frame rule "Treasury-printed paper counts as a dollar" into place).',
    teachingTakeaway:
      'Asking "what makes X a Y?" (grounds) and "what made that the rule?" (anchors) prevents Searlean mental-state reductionism.',
    distractorAnalysis: {
      0: {
        trapName: 'Commodity-Money Literalism',
        whyTempting: 'Gold used to back currencies; anchors sound nautical.',
        refutation:
          'Epstein uses "grounding" and "anchoring" as general metaphysical relations across all social facts.',
      },
      1: {
        trapName: 'Domain Misallocation',
        whyTempting: 'Grounding is widely used in general metaphysics.',
        refutation:
          'Epstein adapts metaphysical grounding specifically to rebuild social ontology.',
      },
      2: {
        trapName: 'Searlean Collapse',
        whyTempting: 'Searle treats collective acceptance as doing all the work.',
        refutation:
          'Epstein’s core contribution is showing why collapsing grounding and anchoring traps social science.',
      },
    },
  },
  {
    id: 'soc-63',
    number: 63,
    tier: 'Intermediate',
    subfield: 'Social Ontology & Institutional Facts',
    topic: 'Haslanger: Causal vs. Constitutive Construction',
    sourceAnchor: 'Sally Haslanger, Resisting Reality (2012), Ch. 3–4',
    stem: 'Which example cleanly illustrates "causal" social construction rather than "constitutive" social construction?',
    options: [
      'Gendered norms influencing girls’ diets and exercise so that average adult height or bone density is affected by social expectations',
      'Being legally married solely in virtue of satisfying a state’s marriage statutes and vows',
      'Being a US quarter dollar solely in virtue of US Mint authorization and monetary rules',
      'Being a university "sophomore" in virtue of accumulated credit thresholds defined by a registrar',
    ],
    correctIndex: 0,
    correctExplanation:
      'In causal construction, social practices act as causal triggers altering an entity’s physical or psychological traits (nutrition shaping bone density); in constitutive construction (marriage, quarters, sophomores), social conventions enter the very definition of the kind.',
    teachingTakeaway:
      'Social construction can shape real biological bodies causally without turning bodily traits into purely verbal definitions.',
    distractorAnalysis: {
      1: {
        trapName: 'Constitutive-Legal Confusion',
        whyTempting: 'Marriage statutes cause life changes.',
        refutation:
          'Being legally married is *constitutively* defined by social/legal relations, not merely causally impacted by them.',
      },
      2: {
        trapName: 'Institutional-Artifact Swap',
        whyTempting: 'Mints physically stamp metal.',
        refutation:
          'Physical stamping makes a metal disk, whereas being legal tender is *constituted* by monetary rules.',
      },
      3: {
        trapName: 'Administrative-Status Trap',
        whyTempting: 'Taking classes takes causal effort.',
        refutation:
          'The status "sophomore" is *constitutively* defined by institutional credit rules.',
      },
    },
  },
  {
    id: 'soc-64',
    number: 64,
    tier: 'Intermediate',
    subfield: 'Collective Agency & Group Minds',
    topic: 'Tuomela: We-Mode vs. Pro-Group I-Mode',
    sourceAnchor: 'Raimo Tuomela, The Philosophy of Sociality (2007), Ch. 2',
    stem: 'How does Raimo Tuomela distinguish acting in the "we-mode" from acting in the "pro-group I-mode"?',
    options: [
      'Pro-group I-mode requires formal state laws, whereas we-mode works only in sports teams.',
      'In pro-group I-mode, an individual helps a group goal for private personal reasons without binding collectivity; in genuine we-mode, the agent acts as a group member for an ethos-grounded group reason under a "same-boat" collectivity condition.',
      'We-mode applies only when someone acts purely selfishly against the group.',
      'Tuomela treats pro-group I-mode and we-mode as strictly synonymous names for collective intentionality.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Tuomela stresses that people often advance group objectives for private incentives ("pro-group I-mode"—say, boosting personal reputation), which collapses when private payoffs change, whereas genuine we-mode presupposes group reasons, collective commitment, and the collectivity condition.',
    teachingTakeaway:
      'Superficial teamwork can mask I-mode opportunism; test whether participants act for a shared ethos when private incentives slip.',
    distractorAnalysis: {
      0: {
        trapName: 'Scope Fabrication',
        whyTempting: 'States and sports teams are common group examples.',
        refutation:
          'Tuomela’s I-mode/we-mode split applies across informal pairs, clubs, and large institutions alike.',
      },
      2: {
        trapName: 'Polarity Reversal',
        whyTempting: 'Confuses "I" with selfishness and misassigns "we."',
        refutation:
          'We-mode is deeply group-constituted; anti-group selfishness is plain I-mode.',
      },
      3: {
        trapName: 'Taxonomy Collapse',
        whyTempting: 'Both help the group succeed.',
        refutation:
          'Separating pro-group I-mode from we-mode is the centerpiece of Tuomela’s 2007 book.',
      },
    },
  },
  {
    id: 'soc-65',
    number: 65,
    tier: 'Intermediate',
    subfield: 'Social Construction, Kinds & Ideology',
    topic: 'Bourdieu: Cultural Capital & Symbolic Violence',
    sourceAnchor: 'Pierre Bourdieu, Distinction (1984); "The Forms of Capital" (1986)',
    stem: 'How does inherited "cultural capital" generate "symbolic violence" in elite educational institutions on Bourdieu’s account?',
    options: [
      'By physically locking working-class applicants out of libraries with armed guards',
      'By distributing equal cash stipends to every family regardless of background',
      'By converting class-inherited tastes, diction, and museum familiarity into seemingly neutral "natural merit," leading excluded students to blame themselves for failure',
      'By eliminating all standardized grading and academic credentials',
    ],
    correctIndex: 2,
    correctExplanation:
      'Bourdieu shows schools evaluate students using implicit bourgeois cultural norms (embodied and objectified cultural capital) disguised as meritocratic talent; when subordinated students internalize that evaluation as personal inadequacy (*méconnaissance*), symbolic violence succeeds.',
    teachingTakeaway:
      'Symbolic violence works not by open exclusion, but by laundering class privilege into apparently meritocratic grading.',
    distractorAnalysis: {
      0: {
        trapName: 'Coercive-Force Conflation',
        whyTempting: 'Associates "violence" solely with physical restraint.',
        refutation:
          'Bourdieu specifies *symbolic* violence as non-physical domination securing unwitting complicity.',
      },
      1: {
        trapName: 'Redistributive Distractor',
        whyTempting: 'Mentions economic capital.',
        refutation:
          'Equal stipends address economic capital without necessarily dismantling tacit cultural-capital gatekeeping.',
      },
      3: {
        trapName: 'Credential-Abolition Error',
        whyTempting: 'Critiques grading.',
        refutation:
          'Schools rely heavily on institutionalized cultural capital (diplomas/credentials) to legitimate hierarchy.',
      },
    },
  },
  {
    id: 'soc-66',
    number: 66,
    tier: 'Intermediate',
    subfield: 'Epistemic Injustice & Silencing',
    topic: 'Fricker: Hermeneutical Justice as Corrective Virtue',
    sourceAnchor: 'Miranda Fricker, Epistemic Injustice (2007), Ch. 7, §7.3',
    stem: 'What characterizes a hearer exercising Miranda Fricker’s corrective virtue of "hermeneutical justice"?',
    options: [
      'Interrupting any speaker whose vocabulary sounds unfamiliar to demand strict dictionary citations',
      'Refusing to adjust one’s interpretive expectations when listening across power gaps',
      'Issuing instant legal reparations without ever listening to testimony',
      'Recognizing that a speaker’s apparent incoherence or hesitation may stem from a structural hermeneutical gap rather than low intelligence, and listening with patient, proactive openness',
    ],
    correctIndex: 3,
    correctExplanation:
      'Hermeneutical justice is an intellectual-ethical virtue of hearers: noticing when a speaker’s struggle to articulate an experience reflects structural marginalization from shared interpretive tools, rather than personal confusion or dishonesty.',
    teachingTakeaway:
      'Where testimonial justice corrects for speaker prejudice, hermeneutical justice compensates for gaps in our shared concepts.',
    distractorAnalysis: {
      0: {
        trapName: 'Pedantic Gatekeeping Trap',
        whyTempting: 'Appeals to linguistic rigor.',
        refutation:
          'Demanding dominant canonical terminology *enforces* hermeneutical marginalization.',
      },
      1: {
        trapName: 'Status-Quo Rigidity',
        whyTempting: 'Sounds like neutral standards.',
        refutation:
          'Hermeneutical justice explicitly requires flexing and expanding interpretive openness.',
      },
      2: {
        trapName: 'Distributive Substitution',
        whyTempting: 'Fixes injustice financially.',
        refutation:
          'Hermeneutical justice is a communicative epistemic virtue exercised in listening.',
      },
    },
  },
  {
    id: 'soc-67',
    number: 67,
    tier: 'Intermediate',
    subfield: 'Epistemic Injustice & Silencing',
    topic: 'Manne: Misogyny vs. Sexism & Himpathy',
    sourceAnchor: 'Kate Manne, Down Girl: The Logic of Misogyny (2018), Chs. 2 & 6',
    stem: 'How does Kate Manne distinguish "sexism" from "misogyny" in Down Girl, and how does "himpathy" relate to misogyny?',
    options: [
      'Sexism is the ideological branch justifying unequal patriarchal roles, while misogyny is the structural "law enforcement" branch punishing norm-violating women—often paired with disproportionate "himpathy" exonerating privileged male perpetrators.',
      'Misogyny refers solely to conscious inner hatred of every woman alive, while sexism means harmless comedy.',
      'Himpathy means prioritizing female victims’ accounts above all physical evidence.',
      'Manne treats sexism and misogyny as obsolete Victorian terms unrelated to social structures.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Manne flips the psychology-first view: sexism is the rationalizing ideology ("men and women have naturally different spheres"), whereas misogyny is the hostile policing arm punishing women who resist patriarchal norms—accompanied by *himpathy*, excessive sympathy shielding privileged men.',
    teachingTakeaway:
      'Even someone who genuinely loves dutiful women can enforce misogyny ruthlessly against norm-breaking women.',
    distractorAnalysis: {
      1: {
        trapName: 'Naive Psychological Conception',
        whyTempting: 'Literal Greek roots mean "hatred of women."',
        refutation:
          'Manne explicitly rejects reducing misogyny to conscious psychic hatred toward every female.',
      },
      2: {
        trapName: 'Target Polarity Flip',
        whyTempting: 'Reverses who receives excessive sympathy.',
        refutation:
          '*Himpathy* specifically designates excessive sympathy flowed toward privileged *male* wrongdoers.',
      },
      3: {
        trapName: 'Historical-Obsolescence Trap',
        whyTempting: 'None.',
        refutation:
          'Manne uses both terms to analyze contemporary politics, campus hearings, and media.',
      },
    },
  },
  {
    id: 'soc-68',
    number: 68,
    tier: 'Intermediate',
    subfield: 'Epistemic Injustice & Silencing',
    topic: 'Abramson: Epistemic Gaslighting vs. Simple Disagreement',
    sourceAnchor: 'Kate Abramson, "Turning Up the Lights on Gaslighting" (2014)',
    stem: 'What separates genuine "gaslighting" (in Kate Abramson’s philosophical analysis) from ordinary sharp disagreement or simple testimonial dismissal?',
    options: [
      'Gaslighting occurs whenever two scientists interpret data differently.',
      'Gaslighting uses structural or interpersonal manipulation aimed at dismantling the target’s basic confidence in their own rational, perceptual, and moral competence so they cease trusting themselves as an independent knower.',
      'Gaslighting applies only to physical tampering with antique streetlamps.',
      'Gaslighting requires only a single polite factual correction about a historical date.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Abramson shows gaslighting is not merely disputing p ("You got the time wrong"): it tries to destroy the target’s standing as someone capable of reliably judging reality—neutralizing them as a source of counter-evidence or moral protest.',
    teachingTakeaway:
      'Disagreement attacks a claim; gaslighting attacks the knower’s self-trust in their own mind.',
    distractorAnalysis: {
      0: {
        trapName: 'Over-Inflation Trap',
        whyTempting: 'Pop usage blurs disagreement and gaslighting.',
        refutation:
          'Scientific disagreement honors the interlocutor as a competent rational epistemic peer.',
      },
      2: {
        trapName: 'Etymological Literalism',
        whyTempting: 'Derives from the 1938 play/1944 film *Gaslight*.',
        refutation:
          'Abramson theorizes the moral-epistemic structure, not literal Victorian lighting hardware.',
      },
      3: {
        trapName: 'Trivial-Correction Confusion',
        whyTempting: 'Involves telling someone they erred.',
        refutation:
          'Gaslighting operates cumulatively to undermine global epistemic self-trust, not isolated friendly corrections.',
      },
    },
  },
  {
    id: 'soc-69',
    number: 69,
    tier: 'Intermediate',
    subfield: 'Recognition, Redistribution & Critical Theory',
    topic: 'Fraser: Perspectival Dualism and Participatory Parity',
    sourceAnchor: 'Nancy Fraser, Redistribution or Recognition? (2003), Ch. 1',
    stem: 'What normative standard does Nancy Fraser propose to evaluate both economic redistribution and cultural recognition claims within her "perspectival dualism"?',
    options: [
      'Strict psychological maximization of personal happiness regardless of material conditions',
      'Returning every industrial economy to medieval guild hierarchies',
      'Participatory parity—requiring social arrangements that enable all adult members of society to interact with one another as peers',
      'Eliminating all material redistribution in favor of symbolic praise alone',
    ],
    correctIndex: 2,
    correctExplanation:
      'Fraser grounds her bivalent critical theory in *participatory parity*, which demands two distinct conditions: an objective material distribution condition ensuring independence/voice and an intersubjective recognition condition ensuring equal institutional respect.',
    teachingTakeaway:
      'Participatory parity bridges class politics and status politics objectively without collapsing into policing inner self-esteem.',
    distractorAnalysis: {
      0: {
        trapName: 'Utilitarian-Psychic Trap',
        whyTempting: 'Honneth links recognition to psychological self-realization.',
        refutation:
          'Fraser explicitly shifts recognition away from internal psychology toward institutional *status parity*.',
      },
      1: {
        trapName: 'Anti-Modern Nostalgia',
        whyTempting: 'None.',
        refutation:
          'Fraser develops radical democratic egalitarian parity suited to contemporary global capitalism.',
      },
      3: {
        trapName: 'Culturalist Reduction',
        whyTempting: 'Critics accuse recognition theories of ignoring class.',
        refutation:
          'Fraser treats economic redistribution and cultural recognition as co-fundamental.',
      },
    },
  },
  {
    id: 'soc-70',
    number: 70,
    tier: 'Intermediate',
    subfield: 'Structural Oppression, Race & Gender',
    topic: 'Collins: Four Domains of Power & Controlling Images',
    sourceAnchor: 'Patricia Hill Collins, Black Feminist Thought (2000), Chs. 4 & 11',
    stem: 'In Patricia Hill Collins’s Black Feminist Thought, what role do "controlling images" (such as the Mammy, Jezebel, or Welfare Queen) play inside the matrix of domination?',
    options: [
      'They operate solely as neutral empirical statistics published by census bureaus.',
      'They serve exclusively as positive empowerment icons invented by marginalized communities.',
      'They occur only in medieval European literature with zero modern institutional effects.',
      'They operate in the hegemonic domain as ideological stereotypes designed to make intersecting racism, sexism, and poverty appear natural, inevitable, and deserved.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Collins analyzes controlling images as central weapons of the *hegemonic* domain of power: distorting Black women’s lives through polarized stereotypes that naturalize economic exploitation, surveillance, and testimonial dismissal.',
    teachingTakeaway:
      'Controlling images tie cultural ideology directly to material exploitation and epistemic silencing.',
    distractorAnalysis: {
      0: {
        trapName: 'Empirical-Neutrality Illusion',
        whyTempting: 'Stereotypes masquerade as observations.',
        refutation:
          'Collins reveals them as actively constructed ideological distortions, not objective data.',
      },
      1: {
        trapName: 'Subaltern-Invention Error',
        whyTempting: 'Confuses controlling images with reclaimed self-definitions.',
        refutation:
          'Collins explicitly contrasts externally imposed *controlling images* with Black women’s *self-definition*.',
      },
      2: {
        trapName: 'Historical Distancing',
        whyTempting: 'Treats racism as purely historical.',
        refutation:
          'Collins traces controlling images through contemporary welfare policy, media, and workplace discipline.',
      },
    },
  },
  {
    id: 'soc-71',
    number: 71,
    tier: 'Intermediate',
    subfield: 'Structural Oppression, Race & Gender',
    topic: 'Mills: Structural Origin of White Ignorance',
    sourceAnchor: 'Charles W. Mills, "White Ignorance" (2007)',
    stem: 'Why does Charles Mills insist that "white ignorance" in social epistemology is NOT a biological or strictly skin-color-locked trait?',
    options: [
      'Because "white" names a socio-structural causal origin in white-supremacist power and group interests—meaning non-white people can internalize it while individual white knowers can overcome it.',
      'Because Mills argues that no individual of European ancestry has ever held biased racial beliefs.',
      'Because Mills limits ignorance solely to forgetting medieval European monarchs.',
      'Because white ignorance disappears automatically without historical inquiry once slavery ends.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In "White Ignorance," Mills carefully clarifies that race is a sociopolitical structure, not biological essence: white ignorance is a structural cognitive dysfunction rooted in white racial domination, neither shared automatically by every white body nor impossible for non-white individuals to absorb.',
    teachingTakeaway:
      'Look at the *causal social structure* generating racialized misremembering, not biological determinism.',
    distractorAnalysis: {
      1: {
        trapName: 'Denial Inversion',
        whyTempting: 'Absurd overstatement.',
        refutation:
          'Mills emphasizes widespread systemic white blindness, while grounding it sociopolitically rather than genetically.',
      },
      2: {
        trapName: 'Irrelevant-History Distractor',
        whyTempting: 'Historical amnesia is part of white ignorance.',
        refutation:
          'Mills targets systematic forgetting of colonialism, Indigenous dispossession, and racial terror.',
      },
      3: {
        trapName: 'Post-Abolition Myth',
        whyTempting: 'Assumes legal reform erases structural epistemology.',
        refutation:
          'Mills shows post-civil-rights "colorblindness" actively manufactures new forms of white ignorance.',
      },
    },
  },
  {
    id: 'soc-72',
    number: 72,
    tier: 'Intermediate',
    subfield: 'Trust, Norms, Conventions & Social Power',
    topic: 'Bicchieri: Empirical vs. Normative Expectations',
    sourceAnchor: 'Cristina Bicchieri, The Grammar of Society (2006), Ch. 1; Norms in the Wild (2017)',
    stem: 'According to Cristina Bicchieri, what combination of beliefs inside a person’s reference network defines conditional adherence to a genuine "social norm"?',
    options: [
      'Pure unconditional personal moral conviction regardless of what anyone else thinks or does',
      'Holding both an empirical expectation (believing most peers actually follow rule R) and a normative expectation (believing peers think one ought to follow R and may sanction violations)',
      'Merely predicting weather patterns before leaving home',
      'Strictly obeying formal written traffic laws solely out of fear of automated speed cameras',
    ],
    correctIndex: 1,
    correctExplanation:
      'Bicchieri defines a social norm as a behavioral rule followed conditionally when an actor expects others in their reference network comply (empirical expectation) AND expects others believe the actor ought to comply (normative expectation).',
    teachingTakeaway:
      'If either expectation disappears—or if behavior persists unconditionally—you do not have a Bicchieri social norm.',
    distractorAnalysis: {
      0: {
        trapName: 'Moral-Norm Conflation',
        whyTempting: 'People often feel moral conviction alongside norms.',
        refutation:
          'Unconditional conviction independent of peer expectations defines a *moral/personal norm*, not a social norm.',
      },
      2: {
        trapName: 'Non-Social Prediction',
        whyTempting: 'Both involve empirical predictions.',
        refutation:
          'Bicchieri’s expectations concern *peer social behavior and normative approval*, not meteorology.',
      },
      3: {
        trapName: 'Pure Legal Deterrence',
        whyTempting: 'Both involve sanctions.',
        refutation:
          'Informal social norms depend on peer reference-network expectations rather than automated state cameras alone.',
      },
    },
  },
  {
    id: 'soc-73',
    number: 73,
    tier: 'Intermediate',
    subfield: 'Trust, Norms, Conventions & Social Power',
    topic: 'Hardin vs. Baier on Trust',
    sourceAnchor: 'Russell Hardin, Trust and Trustworthiness (2002); Annette Baier, "Trust and Antitrust" (1986)',
    stem: 'How does Annette Baier’s philosophical account of trust differ fundamentally from Russell Hardin’s "encapsulated interest" model?',
    options: [
      'Hardin treats trust as purely religious faith, whereas Baier reduces it to short-term stock trading.',
      'Baier treats trust as accepting vulnerability to another’s goodwill and competence (tested by moral transparency), whereas Hardin models trust strictly as a cognitive calculation that the trustee’s self-interest encapsulates yours.',
      'Hardin believes total strangers in one-shot games automatically trust each other maximally.',
      'Baier claims trust exists only when every contingency is locked down by exhaustive legal contracts.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Hardin analyzes trust as strategic encapsulated interest ("A trusts B to do X because B values maintaining their ongoing relationship"). Baier argues this misses moral vulnerability to another’s discretionary *goodwill* and introduces her transparency test to distinguish healthy trust from exploitative or criminal trust.',
    teachingTakeaway:
      'Strategic reliability explains repeat commerce; Baierian goodwill and vulnerability explain intimate care and civic trust.',
    distractorAnalysis: {
      0: {
        trapName: 'Character Inversion',
        whyTempting: 'Flips rational choice onto the wrong thinker.',
        refutation:
          'Hardin uses rational-choice encapsulated interest; Baier centers moral psychology and goodwill.',
      },
      2: {
        trapName: 'One-Shot Stranger Error',
        whyTempting: 'Civic trust sometimes covers strangers.',
        refutation:
          'Hardin explicitly argues one-shot interactions lack the repeat-game incentives required for encapsulated interest.',
      },
      3: {
        trapName: 'Contract-Replacement Error',
        whyTempting: 'Contracts protect against betrayal.',
        refutation:
          'Baier emphasizes that exhaustive monitoring and contracts *replace* discretionary trust rather than constituting it.',
      },
    },
  },
  {
    id: 'soc-74',
    number: 74,
    tier: 'Advanced',
    subfield: 'Social Ontology & Institutional Facts',
    topic: 'Ásta: Institutional vs. Communal Conferral',
    sourceAnchor: 'Ásta, Categories We Live By (2018), Chs. 1 & 4',
    stem: 'Why does Ásta draw a sharp distinction between "institutional" properties and "communal" properties within conferralism?',
    options: [
      'Institutional properties operate solely in pre-modern tribes, whereas communal properties operate strictly on stock exchanges.',
      'Institutional properties depend entirely on genetics, whereas communal properties depend entirely on written laws.',
      'Institutional properties (like legal citizenship or spouse status) are conferred explicitly by formal legal authorities, whereas communal properties (like perceived gender or racialized standing in a room) are conferred informally by local bystanders—allowing the two to conflict for the very same person.',
      'Both always produce identical constraints and enablements everywhere.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Categories We Live By, Ásta contrasts formal institutional conferrals (governed by explicit legal rules and official judges) with informal communal conferrals (shaped by perceptual cues and shared stereotypes)—explaining how someone legally categorized one way can experience starkly different communal constraints in daily life.',
    teachingTakeaway:
      'Separating official institutional authority from informal communal uptake unlocks trans, racial-passing, and border-crossing cases.',
    distractorAnalysis: {
      0: {
        trapName: 'Domain Swap',
        whyTempting: 'Uses institutional/communal labels backward.',
        refutation:
          'Stock exchanges are formal *institutional* sites, not informal communal spaces.',
      },
      1: {
        trapName: 'Biological/Legal Misalignment',
        whyTempting: 'Mixes base properties with conferred rules.',
        refutation:
          'Neither institutional nor communal conferred properties reduce to genetics.',
      },
      3: {
        trapName: 'Convergence Fallacy',
        whyTempting: 'Law and social norms often overlap.',
        refutation:
          'Ásta stresses divergence between legal classification and everyday communal conferral.',
      },
    },
  },
  {
    id: 'soc-75',
    number: 75,
    tier: 'Advanced',
    subfield: 'Social Ontology & Institutional Facts',
    topic: 'Epstein: Non-Human Material Grounds & The Ant Trap',
    sourceAnchor: 'Brian Epstein, The Ant Trap (2015), Chs. 3–7',
    stem: 'Why does Brian Epstein call mainstream social ontology—even anti-reductionist theories like Searle’s or Gilbert’s—an "anthropocentric trap"?',
    options: [
      'Because it assumes every social fact is exhaustively grounded solely in individual human people’s mental states and actions, ignoring essential non-human material grounds and external historical anchors.',
      'Because it assigns full citizenship and voting rights to ant colonies.',
      'Because it denies that human beings possess linguistic capacities.',
      'Because it reduces social ontology entirely to quantum particle mechanics.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Epstein argues in The Ant Trap that standard social ontology (Searle, Gilbert, Bratman, Tuomela) falsely assumes people alone exhaustively constitute social facts—overlooking how banks, ecosystems, servers, physical buildings, and legal histories ground and anchor social reality.',
    teachingTakeaway:
      'Social facts are not floating solely inside individual human skulls—material artifacts and historical frames do metaphysical work too.',
    distractorAnalysis: {
      1: {
        trapName: 'Title Literalism',
        whyTempting: 'His book is titled *The Ant Trap* (referencing an ant-colony model in Ch. 1).',
        refutation:
          'Epstein uses ants as a toy model showing how collective properties depend on broader environmental and organizational structures, not to give ants rights.',
      },
      2: {
        trapName: 'Anti-Language Caricature',
        whyTempting: 'Epstein critiques Searle’s mental-states emphasis.',
        refutation:
          'Epstein acknowledges language and human anchors while rejecting *exhaustive* anthropocentrism.',
      },
      3: {
        trapName: 'Microphysical Reduction',
        whyTempting: 'Mentioning non-human matter sounds physicalist.',
        refutation:
          'Epstein defends macro-level social metaphysics rather than reducing economics to particle physics.',
      },
    },
  },
  {
    id: 'soc-76',
    number: 76,
    tier: 'Advanced',
    subfield: 'Collective Agency & Group Minds',
    topic: 'Tuomela: Collective Acceptance Model of Institutions',
    sourceAnchor: 'Raimo Tuomela, The Philosophy of Sociality (2007), Ch. 8; Social Ontology (2013)',
    stem: 'In Raimo Tuomela’s Collective Acceptance (CA) thesis, what renders squirrel pelts or green banknotes genuine institutional money inside a community?',
    options: [
      'One solitary hermit privately pretending pelts are gold',
      'Purely physical calorie density regardless of anyone’s collective ethos',
      'An external tyrant imposing fear without any shared group ethos or collective acceptance',
      'The group members collectively accepting and maintaining in the we-mode that X counts as institutional item Y—making the sentence "X is money" true in virtue of their collective commitment to treat it as such',
    ],
    correctIndex: 3,
    correctExplanation:
      'Tuomela’s Collective Acceptance Model posits a self-referential, performative we-mode loop: a collective ethos sustains institutional status Y on X because members jointly accept and commit to uphold the status as valid for the group.',
    teachingTakeaway:
      'Tuomela builds Searlean institutions specifically atop *we-mode* collective commitment rather than thin passive individual acceptance.',
    distractorAnalysis: {
      0: {
        trapName: 'Solitary-Pretense Error',
        whyTempting: 'Pretense alters attitudes.',
        refutation:
          'Tuomela requires shared *group* collective acceptance in the we-mode.',
      },
      1: {
        trapName: 'Physical-Utility Trap',
        whyTempting: 'Pelts have brute warmth value.',
        refutation:
          'Institutional currency status goes beyond physical utility via collective acceptance.',
      },
      2: {
        trapName: 'Pure-Coercion Reduction',
        whyTempting: 'Coercion induces compliance.',
        refutation:
          'We-mode collective acceptance differs from bare unwilling submission under threat.',
      },
    },
  },
  {
    id: 'soc-77',
    number: 77,
    tier: 'Advanced',
    subfield: 'Collective Agency & Group Minds',
    topic: 'Gilbert: Collective Guilt Feelings Without Personal Blame',
    sourceAnchor: 'Margaret Gilbert, "Collective Guilt and Collective Guilt Feelings" (2002)',
    stem: 'How can a citizen born decades after a national injustice coherently participate in Margaret Gilbert’s "collective guilt feelings" without feeling personal moral guilt?',
    options: [
      'Because personal guilt is identical to collective guilt by mathematical identity',
      'Because as a member of a persisting plural subject jointly committed to uphold national history and values, the citizen can be jointly committed to feel guilt *as a body* for what the collective did, distinct from personal culpability',
      'Because genetics transmits personal criminal guilt directly across generations',
      'Because Gilbert denies that groups can ever feel or express collective emotions',
    ],
    correctIndex: 1,
    correctExplanation:
      'Gilbert sharply distinguishes *personal* moral guilt (which requires individual culpable agency) from *membership* or *collective* guilt feelings: members of an enduring plural subject can be jointly committed to acknowledge and feel remorse as a single body for collective wrongs.',
    teachingTakeaway:
      'Separating collective plural-subject remorse from personal criminal blame rescues intergenerational civic accountability from unfair individual scapegoating.',
    distractorAnalysis: {
      0: {
        trapName: 'Identity Collapse',
        whyTempting: 'Both use the word "guilt."',
        refutation:
          'Gilbert builds her entire paper around separating *personal* from *collective* guilt.',
      },
      2: {
        trapName: 'Biological Inheritance Myth',
        whyTempting: 'Recalls theological original sin.',
        refutation:
          'Gilbert’s plural subject rests on social joint commitments, not biology.',
      },
      3: {
        trapName: 'Individual-Emotion Dogma',
        whyTempting: 'Assumes only brains feel emotions.',
        refutation:
          'Gilbert explicitly extends plural subject theory from beliefs and intentions to collective emotions.',
      },
    },
  },
  {
    id: 'soc-78',
    number: 78,
    tier: 'Advanced',
    subfield: 'Social Construction, Kinds & Ideology',
    topic: 'Butler: Subversion from Within Compulsory Iteration',
    sourceAnchor: 'Judith Butler, Gender Trouble (1990), Ch. 3; Bodies That Matter (1993)',
    stem: 'If Judith Butler denies that there is a free, pre-social autonomous self standing outside gender norms, how is political subversion or agency still possible in her theory?',
    options: [
      'Subversion arises because normative scripts must be continually repeated across unpredictable contexts—opening space for parodic citation (such as drag) and resignification to expose the norms’ artificiality.',
      'Subversion happens only when humans permanently abandon all language and communication.',
      'Subversion consists in discovering an untouched, pre-discursive pure biological gender essence.',
      'Subversion is completely impossible; Butler advocates fatalistic passive acceptance.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Butler rejects both sovereign voluntarism (escaping discourse completely) and deterministic fatalism: because gender norms survive *only* through continual temporal repetition ("iterability"), each citation risks misfiring, parodying the false "original," and widening cultural intelligibility.',
    teachingTakeaway:
      'Agency inside Butler’s theory lives in *how* compulsory scripts are reiterated, not in stepping outside norms altogether.',
    distractorAnalysis: {
      1: {
        trapName: 'Linguistic-Escape Illusion',
        whyTempting: 'Critiques of discourse sound anti-language.',
        refutation:
          'Butler insists there is no meaningful human agency outside discourse and citationality.',
      },
      2: {
        trapName: 'Essentialist Rebound',
        whyTempting: 'Some cultural feminists seek authentic natural womanhood.',
        refutation:
          'Butler dismantles the myth of an untouched pre-discursive essence.',
      },
      3: {
        trapName: 'Determinist Misreading',
        whyTempting: 'Critics accuse poststructuralism of erasing agency.',
        refutation:
          'Butler explicitly locates radical political possibility inside iterative resignification.',
      },
    },
  },
  {
    id: 'soc-79',
    number: 79,
    tier: 'Advanced',
    subfield: 'Social Construction, Kinds & Ideology',
    topic: 'Haslanger: Ideology as Cultural Techne',
    sourceAnchor: 'Sally Haslanger, "Culture and Critique" (2017); Resisting Reality (2012)',
    stem: 'Why does Sally Haslanger reject treating "ideology" purely as a collection of false explicit propositions inside individuals’ heads?',
    options: [
      'Because she denies that false beliefs exist anywhere in human society',
      'Because ideology functions primarily as a shared "cultural techne"—public networks of concepts, habits, emotional responses, and material practices that organize unjust social coordination even among sincere egalitarians',
      'Because ideology operates solely inside authoritarian dictatorships without free media',
      'Because Haslanger restricts ideology to artistic paintings in museums',
    ],
    correctIndex: 1,
    correctExplanation:
      'Haslanger shifts ideology critique away from purely cognitive false-belief spotting ("he believes women are inferior") toward public cultural schemas and bodily habits (*cultural techne*) embedded in laws, neighborhoods, and routines that systematically sustain domination.',
    teachingTakeaway:
      'You can sincerely repudiate racist or sexist propositions and still reproduce ideological structures daily if you leave the cultural techne intact.',
    distractorAnalysis: {
      0: {
        trapName: 'Truth-Denial Caricature',
        whyTempting: 'Downplays explicit propositional error.',
        refutation:
          'Haslanger preserves objective truth while emphasizing that ideology works primarily through practical schemas and norms.',
      },
      2: {
        trapName: 'Totalitarian-Only Trap',
        whyTempting: 'Cold War usage tied ideology to propaganda states.',
        refutation:
          'Critical theory shows ideology saturates ordinary liberal capitalist democracies.',
      },
      3: {
        trapName: 'Aesthetic Narrowing',
        whyTempting: 'Uses "cultural."',
        refutation:
          '"Cultural techne" denotes pervasive practical know-how and social meanings, not fine arts.',
      },
    },
  },
  {
    id: 'soc-80',
    number: 80,
    tier: 'Advanced',
    subfield: 'Epistemic Injustice & Silencing',
    topic: 'Langton: Illocutionary Disablement vs. Perlocutionary Frustration',
    sourceAnchor: 'Rae Langton, "Speech Acts and Unspeakable Acts" (1993)',
    stem: 'In Rae Langton’s application of J.L. Austin’s speech-act theory, what separates "illocutionary disablement" from "perlocutionary frustration"?',
    options: [
      'In perlocutionary frustration, the speaker’s words never leave their vocal cords physically.',
      'Illocutionary disablement occurs only in signed legal real-estate deeds.',
      'In perlocutionary frustration, the audience understands the speaker’s intended act ("refusal") yet callously overrides it; in illocutionary disablement, background scripts prevent the utterance from securing uptake as an act of refusal at all.',
      'Illocutionary disablement means a speaker wins an argument too persuasively.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Using Austin’s distinction between illocution (what act is performed *in* saying words, requiring uptake) and perlocution (causal downstream effects), Langton shows pornography can disable uptake so a woman’s clear "no" fails even to count as a refusal—analogous to an actor shouting "Fire!" onstage.',
    teachingTakeaway:
      'Look at *uptake*: did the hearer grasp the refusal and ignore it (perlocution), or fail to recognize refusal force altogether (illocution)?',
    distractorAnalysis: {
      0: {
        trapName: 'Locutionary-Physical Error',
        whyTempting: 'Physical gagging is literal silencing.',
        refutation:
          'Physical prevention blocks *locution* (utterance); both illocutionary and perlocutionary silencing allow words to be spoken aloud.',
      },
      1: {
        trapName: 'Formal-Deed Restriction',
        whyTempting: 'Austin uses wills and ship-naming examples.',
        refutation:
          'Langton extends illocutionary misfire to informal sexual and conversational speech.',
      },
      3: {
        trapName: 'Persuasion Reversal',
        whyTempting: 'None.',
        refutation:
          'Disablement strips communicative agency rather than amplifying persuasion.',
      },
    },
  },
  {
    id: 'soc-81',
    number: 81,
    tier: 'Advanced',
    subfield: 'Epistemic Injustice & Silencing',
    topic: 'Pohlhaus: Willful Hermeneutical Ignorance',
    sourceAnchor: 'Gaile Pohlhaus Jr., "Relational Knowing and Epistemic Injustice" (Hypatia, 2012)',
    stem: 'How does Gaile Pohlhaus Jr.’s concept of "willful hermeneutical ignorance" revise Miranda Fricker’s original picture of hermeneutical injustice?',
    options: [
      'Pohlhaus rejects Fricker’s premise of a single uniform conceptual gap, arguing marginalized groups craft rich alternative concepts that dominant knowers actively and culpably refuse to learn or trust.',
      'Pohlhaus argues marginalized communities are incapable of inventing new concepts on their own.',
      'Pohlhaus claims willful ignorance is purely genetic and morally blameless.',
      'Pohlhaus restricts epistemic injustice solely to laboratory physics disputes.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Pohlhaus emphasizes that knowing is both *situated* and *interdependent*: marginalized communities routinely develop sophisticated concepts tracking structural harm, while dominantly situated knowers commit *willful hermeneutical ignorance* by refusing to coordinate with those subaltern epistemic resources.',
    teachingTakeaway:
      'Before declaring a society lacks a word for harm, check whether dominant hearers simply refused to learn the marginalized community’s existing vocabulary.',
    distractorAnalysis: {
      1: {
        trapName: 'Subaltern-Incapacity Myth',
        whyTempting: 'Fricker’s Carmita Wood case lacked a coined phrase everywhere.',
        refutation:
          'Pohlhaus foregrounds subaltern epistemic creativity rather than conceptual helplessness.',
      },
      2: {
        trapName: 'Innocent-Gap Regression',
        whyTempting: 'Fricker’s hermeneutical injustice is blamelessly structural.',
        refutation:
          'Adding "willful" restores agential-structural culpability to dominant knowers.',
      },
      3: {
        trapName: 'Laboratory Narrowing',
        whyTempting: 'Discusses situatedness.',
        refutation:
          'Pohlhaus targets race, gender, and colonial epistemic dynamics across everyday social life.',
      },
    },
  },
  {
    id: 'soc-82',
    number: 82,
    tier: 'Advanced',
    subfield: 'Epistemic Injustice & Silencing',
    topic: 'Medina: Epistemic Vices of Privilege & Meta-Blindness',
    sourceAnchor: 'José Medina, The Epistemology of Resistance (2013), Ch. 1',
    stem: 'What three interlocking epistemic vices does José Medina argue systematically afflict privileged subjects insulated from epistemic friction?',
    options: [
      'Epistemic cowardice, excessive empathy, and hyper-skepticism',
      'Epistemic arrogance, epistemic laziness, and closed-mindedness—culminating in meta-blindness (blindness to one’s own blindness)',
      'Epistemic credulity, over-curiosity, and excessive self-doubt',
      'Deductive inconsistency, mathematical inaccuracy, and poor eyesight',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Ch. 1 of The Epistemology of Resistance, Medina diagnoses how unearned credibility excess and lack of challenge breed epistemic arrogance (presuming authority), laziness (not bothering to learn outside experience), and closed-mindedness—locking into *meta-blindness*.',
    teachingTakeaway:
      'Privilege isn’t epistemically neutral—unchecked insulation actively degrades one’s capacity to notice gaps in one’s own worldview.',
    distractorAnalysis: {
      0: {
        trapName: 'Opposite-Traits Mix',
        whyTempting: 'Mentions epistemic traits.',
        refutation:
          'Excessive empathy and hyper-skepticism run counter to Medina’s arrogance/laziness triad.',
      },
      2: {
        trapName: 'Subaltern-Distortion Swap',
        whyTempting: 'Self-doubt characterizes victims of gaslighting.',
        refutation:
          'Medina assigns humility and open curiosity as corrective virtues, whereas arrogance characterizes privilege.',
      },
      3: {
        trapName: 'Formal-Literal Error',
        whyTempting: 'Takes "blindness" optically.',
        refutation:
          'Meta-blindness is an active cognitive-social insensitivity to structural ignorance.',
      },
    },
  },
  {
    id: 'soc-83',
    number: 83,
    tier: 'Advanced',
    subfield: 'Recognition, Redistribution & Critical Theory',
    topic: 'Fanon: Colonial Break with Hegelian Reciprocity',
    sourceAnchor: 'Frantz Fanon, Black Skin, White Masks (1952), Chs. 5 & 7',
    stem: 'Why does Frantz Fanon argue in Black Skin, White Masks that Hegel’s master-slave dialectic breaks down under anti-Black colonialism?',
    options: [
      'Because Hegel claimed slavery never existed in human history',
      'Because colonized subjects possess zero capacity for self-consciousness',
      'Because the colonial white master seeks only labor and obedience rather than the colonized person’s reciprocal recognition—and formal emancipation handed from above leaves white supremacist validation schemas intact',
      'Because Fanon endorses colonial hierarchy as superior to mutual equality',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Ch. 7 ("The Negro and Recognition"), Fanon points out that unlike Hegel’s lord who needs the bondsman’s consciousness, the colonial master laughs at seeking Black recognition and demands only work; furthermore, freedom "given" benevolently without struggle leaves the colonized seeking validation under white masks.',
    teachingTakeaway:
      'Symmetrical recognition theories falter wherever racialized supremacy treats subordinated groups as subpersons outside reciprocal standing.',
    distractorAnalysis: {
      0: {
        trapName: 'Historical Denial Fabrication',
        whyTempting: 'Hegel wrote abstractly in *Phenomenology*.',
        refutation:
          'Fanon specifically revises Hegel’s famous lord-bondsman allegory, not any historical denial.',
      },
      1: {
        trapName: 'Racist-Premise Trap',
        whyTempting: 'Inverts colonial dehumanization onto Fanon.',
        refutation:
          'Fanon exposes how *colonialism’s epidermal racial schema* violently alienates Black subjectivity.',
      },
      3: {
        trapName: 'Total Reversal',
        whyTempting: 'None.',
        refutation:
          'Fanon advocates revolutionary decolonization and authentic human reciprocity.',
      },
    },
  },
  {
    id: 'soc-84',
    number: 84,
    tier: 'Advanced',
    subfield: 'Recognition, Redistribution & Critical Theory',
    topic: 'Immanent Critique vs. External Utopian Moralizing',
    sourceAnchor: 'Axel Honneth, Freedom’s Right (2011/2014); Rahel Jaeggi, Critique of Forms of Life (2018)',
    stem: 'What distinguishes "immanent critique" in Frankfurt School social philosophy from "external" moral critique?',
    options: [
      'Immanent critique diagnoses contradictions between a society’s own institutionalized legitimating norms (e.g., equal autonomy or meritocracy) and its actual practices, rather than importing abstract standards wholly outside that form of life.',
      'Immanent critique bans all moral evaluation and merely repeats current laws approvingly.',
      'External critique requires living inside the society being judged, whereas immanent critique comes exclusively from alien civilizations.',
      'Immanent critique evaluates institutions solely by calculating quarterly stock dividends.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Following Hegel and Marx, Honneth and Jaeggi practice immanent critique: locating normative standards already embedded inside modern institutions (like legal equality or free cooperation) and demonstrating how actual social structures systematically contradict and betray their own justifying ideals.',
    teachingTakeaway:
      'Immanent critique gains practical grip by turning a society’s proudest professed ideals against its actual oppressive practices.',
    distractorAnalysis: {
      1: {
        trapName: 'Quietist-Conservatism Caricature',
        whyTempting: 'Drawing norms from existing institutions sounds conformist.',
        refutation:
          'Immanent critique exposes structural *self-contradiction*, demanding institutional transformation.',
      },
      2: {
        trapName: 'Spatial Reversal',
        whyTempting: 'Flips "immanent" (internal) and "external."',
        refutation:
          '"Immanent" literally denotes critiquing a social formation from within its own normative grammar.',
      },
      3: {
        trapName: 'Financial-Audit Reduction',
        whyTempting: 'Uses economic evaluation.',
        refutation:
          'Critical theory evaluates freedom, solidarity, and forms of life—not corporate stock returns.',
      },
    },
  },
  {
    id: 'soc-85',
    number: 85,
    tier: 'Advanced',
    subfield: 'Structural Oppression, Race & Gender',
    topic: 'Frye: Double Binds as Diagnostic Proof of Oppression',
    sourceAnchor: 'Marilyn Frye, "Oppression" in The Politics of Reality (1983)',
    stem: 'How does Marilyn Frye define a "double bind" as an unmistakable symptom distinguishing systemic oppression from ordinary bad luck?',
    options: [
      'Facing two equally lucrative job offers at rival firms',
      'Situations in which options are reduced to a very few, and every single one exposes the agent to penalty, censure, or deprivation (e.g., damned if you do, damned if you don’t)',
      'Signing a written mortgage agreement with two bank co-signers',
      'Experiencing momentary indecision while choosing a restaurant menu item',
    ],
    correctIndex: 1,
    correctExplanation:
      'Frye treats the double bind as a central marker of structural oppression: whatever choice a member of the oppressed group makes—smiling too much or too little, dressing conservatively or expressively, asserting authority or staying quiet—incurs social punishment.',
    teachingTakeaway:
      'Where individuals face catch-22 penalties regardless of personal strategy, you are seeing a structural double bind rather than bad individual choices.',
    distractorAnalysis: {
      0: {
        trapName: 'Privileged-Dilemma Confusion',
        whyTempting: 'Both involve hard choices.',
        refutation:
          'Attractive competing opportunities lack systemic censure and deprivation.',
      },
      2: {
        trapName: 'Legal-Pun Trap',
        whyTempting: 'Plays on "bind" as binding contract.',
        refutation:
          'Frye’s double bind is a trap of incompatible punitive norms, not a loan co-signature.',
      },
      3: {
        trapName: 'Trivial-Frustration Error',
        whyTempting: 'Normalizes frustration.',
        refutation:
          'Frye expressly distinguishes everyday minor frustrations from structural oppression.',
      },
    },
  },
  {
    id: 'soc-86',
    number: 86,
    tier: 'Advanced',
    subfield: 'Trust, Norms, Conventions & Social Power',
    topic: 'Bicchieri: Pluralistic Ignorance Locking Harmful Norms',
    sourceAnchor: 'Cristina Bicchieri, Norms in the Wild (2017), Ch. 1 & Ch. 4',
    stem: 'How does "pluralistic ignorance" keep an unpopular social norm alive even when a strong majority privately rejects it?',
    options: [
      'Because individuals privately love the norm while pretending in public to hate it',
      'Because nobody can remember what rules existed last Tuesday',
      'Because visible public conformity misleads nearly everyone into holding false empirical and normative expectations about what peers endorse, deterring anyone from dissenting openly',
      'Because armed dictators execute anyone who writes private diary entries',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Bicchieri’s account, pluralistic ignorance splits private moral belief from public social expectations: because fear of ostracism enforces outward compliance, observers infer that everyone else genuinely approves—locking the norm in place until coordinated preference revelation breaks the illusion.',
    teachingTakeaway:
      'People don’t need to believe in a bad norm privately to enforce it publicly—false beliefs about peer endorsement suffice.',
    distractorAnalysis: {
      0: {
        trapName: 'Attitude/Behavior Flip',
        whyTempting: 'Inverts public compliance and private dissent.',
        refutation:
          'In pluralistic ignorance, private *dissent* coexists with public *compliance*, not vice versa.',
      },
      1: {
        trapName: 'Amnesia Distractor',
        whyTempting: 'Takes "ignorance" as forgetting.',
        refutation:
          'The ignorance concerns peers’ *private attitudes*, not historical memory loss.',
      },
      3: {
        trapName: 'Total-Terror Confusion',
        whyTempting: 'Fear sustains compliance.',
        refutation:
          'Pluralistic ignorance flourishes inside peaceful liberal groups purely via mutual misperception of peer norms.',
      },
    },
  },
  {
    id: 'soc-87',
    number: 87,
    tier: 'Advanced',
    subfield: 'Trust, Norms, Conventions & Social Power',
    topic: 'Foucault: Biopower vs. Classical Sovereign Power',
    sourceAnchor: 'Michel Foucault, The History of Sexuality, Vol. 1 (1976), Part 5',
    stem: 'How does Michel Foucault contrast modern "biopower" with classical "sovereign power" in The History of Sexuality, Volume 1?',
    options: [
      'Classical sovereign power operated via the right to "take life or let live," whereas modern biopower operates via administering, optimizing, and normalizing biological populations ("make live and let die")',
      'Biopower forbids hospitals, censuses, and public vaccination programs.',
      'Classical sovereign power invented modern demographic statistics and life insurance.',
      'Biopower abolishes all regulatory norms in favor of chaotic individual whim.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Part 5 of History of Sexuality Vol. 1, Foucault contrasts the sovereign’s deductive right over death ("take life or let live") with modern productive biopower—spanning individual body discipline (anatomo-politics) and aggregate population management of birth, mortality, health, and hygiene (biopolitics).',
    teachingTakeaway:
      'Power didn’t become harmless when torture faded; it moved into calibrating health, statistics, and life itself.',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Medical Misreading',
        whyTempting: 'Foucault critiques medical normalization.',
        refutation:
          'Clinics, censuses, and epidemiology are core *instruments* of biopower, not things biopower bans.',
      },
      2: {
        trapName: 'Anachronistic Inversion',
        whyTempting: 'Switches historical eras.',
        refutation:
          'Demographic statistics and actuarial governance mark the rise of modern *biopower*.',
      },
      3: {
        trapName: 'Anarchy Misreading',
        whyTempting: 'None.',
        refutation:
          'Biopower intensifies statistical normalization around a biological norm.',
      },
    },
  },
  {
    id: 'soc-88',
    number: 88,
    tier: 'Expert',
    subfield: 'Collective Agency & Group Minds',
    topic: 'List & Pettit: Resolving the Discursive Dilemma',
    sourceAnchor: 'Christian List & Philip Pettit, Group Agency (2011), Ch. 2',
    stem: 'In a three-judge panel facing the Discursive Dilemma—where 2/3 majorities endorse each legal premise (duty and breach) yet 2/3 oppose overall liability—what fundamental trade-off do List and Pettit prove any collective faces?',
    options: [
      'A group must sacrifice universal domain, anonymity, systematicity (proposition-wise majority responsiveness), or collective logical consistency—forcing coherent group agents to collectivize reason above simple majority voting',
      'Judges can satisfy all four conditions simultaneously simply by using secret paper ballots instead of raising hands.',
      'The dilemma proves mathematical logic fails inside legal courtrooms.',
      'Every judge in the dilemma must hold logically contradictory personal beliefs.',
    ],
    correctIndex: 0,
    correctExplanation:
      'List and Pettit’s impossibility theorem generalizes the doctrinal paradox: no aggregation rule satisfies universal domain, anonymity, systematicity, and logical consistency at once. Choosing premise-based collectivization preserves group rationality even when its verdict diverges from simple conclusion-majority voting.',
    teachingTakeaway:
      'Group rational coherence over time requires loosening strict proposition-by-proposition responsiveness to individual votes.',
    distractorAnalysis: {
      1: {
        trapName: 'Procedural Gimmick Trap',
        whyTempting: 'Secret ballots reduce peer pressure.',
        refutation:
          'The dilemma is a formal mathematical impossibility independent of whether votes are public or secret.',
      },
      2: {
        trapName: 'Anti-Logic Overreach',
        whyTempting: 'Conjunction looks paradoxical.',
        refutation:
          'Logic holds cleanly—the paradox arises solely from *aggregating* individually consistent judgments via majority rule.',
      },
      3: {
        trapName: 'Individual-Irrationality Error',
        whyTempting: 'The group conclusion contradicts its premise majorities.',
        refutation:
          'The whole shock of the Discursive Dilemma is that *every individual judge* holds completely consistent beliefs!',
      },
    },
  },
  {
    id: 'soc-89',
    number: 89,
    tier: 'Expert',
    subfield: 'Collective Agency & Group Minds',
    topic: 'Bratman: Non-Coercion & Bypassing Conditions',
    sourceAnchor: 'Michael Bratman, Shared Agency (2014), Ch. 2 & Ch. 4',
    stem: 'In Michael Bratman’s "mafia trunk" counterexample (I intend "that we go to New York" by kidnapping you and throwing you in the trunk), which condition of shared intention fails even if you happen to also want to be in New York?',
    options: [
      'Both agents fail to occupy the same physical vehicle.',
      'Both agents fail to speak the same native language.',
      'My subplan bypasses your intentional agency and violates non-coercion and mutual responsiveness, preventing interlocking meshing subplans from guiding our joint action.',
      'Bratman holds kidnapping counts as genuine modest sociality so long as both arrive safely.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Shared Agency, Bratman specifically invokes the mafia-trunk scenario to show why "I intend that we J" alone is insufficient: genuine shared intention requires both parties’ intentions and subplans to interlock *without coercion or bypassing of agency*, guided by mutual responsiveness.',
    teachingTakeaway:
      'Shared agency isn’t achieved by two bodies reaching a common destination; it requires non-coercive, mutually responsive planning.',
    distractorAnalysis: {
      0: {
        trapName: 'Spatial-Distance Error',
        whyTempting: 'Misreads the physical setup.',
        refutation:
          'Both kidnapper and victim travel in the exact same car to New York.',
      },
      1: {
        trapName: 'Linguistic-Barrier Distractor',
        whyTempting: 'Communication supports shared plans.',
        refutation:
          'Even monolingual kidnappers fail shared intention because coercion bypasses the partner’s planning agency.',
      },
      3: {
        trapName: 'Outcome-Only Reduction',
        whyTempting: 'Both wanted New York.',
        refutation:
          'Bratman explicitly constructs the mafia counterexample to *exclude* coerced bypassing.',
      },
    },
  },
  {
    id: 'soc-90',
    number: 90,
    tier: 'Expert',
    subfield: 'Social Ontology & Institutional Facts',
    topic: 'Searle: Recognition Without Endorsement vs. Moral Deontology',
    sourceAnchor: 'Searle, Making the Social World (2010), Chs. 3 & 5',
    stem: 'How does John Searle respond to critics who object that citizens passively obeying an oppressive unjust regime do not truly "collectively accept" or endorse its institutions?',
    options: [
      'Searle concedes that oppressive laws cease to be institutional facts completely.',
      'Searle clarifies that "collective recognition" does not require moral endorsement or enthusiasm—grudging practical acknowledgement of status functions still sustains institutional deontic powers until active revolt withdraws recognition.',
      'Searle argues only democratic citizens possess brains capable of we-intentionality.',
      'Searle retracts constitutive rules and replaces them with pure brute physical intimidation.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Making the Social World, Searle replaces earlier talk of "acceptance" (which sounded like enthusiastic approval) with "collective recognition" spanning a continuum from wholehearted endorsement down to reluctant compliance, explaining why unjust institutions still yield real (though morally condemnable) institutional obligations.',
    teachingTakeaway:
      'Distinguish institutional deontic validity (sustained even by reluctant recognition) from all-things-considered moral legitimacy.',
    distractorAnalysis: {
      0: {
        trapName: 'Moral-Realism Conflation',
        whyTempting: 'Natural law claims unjust laws aren’t true laws.',
        refutation:
          'Searle treats unjust regimes and segregated laws as tragically real institutional facts.',
      },
      2: {
        trapName: 'Democratic-Brain Absurdity',
        whyTempting: 'None.',
        refutation:
          'Collective intentionality is a universal human biological capacity regardless of regime.',
      },
      3: {
        trapName: 'Austinian Gunman Collapse',
        whyTempting: 'Oppressive states use threats.',
        refutation:
          'Even dictatorships rely on status functions (ranks, money, decrees) recognized by officials and subjects beyond naked gunpoint threats.',
      },
    },
  },
  {
    id: 'soc-91',
    number: 91,
    tier: 'Expert',
    subfield: 'Social Construction, Kinds & Ideology',
    topic: 'Haslanger vs. Jenkins on Trans Inclusion & Amelioration',
    sourceAnchor: 'Katharine Jenkins, "Amelioration and Inclusion" (Ethics, 2016); Haslanger (2020)',
    stem: 'Why does Katharine Jenkins critique Sally Haslanger’s 2000/2012 structural definition of "woman" for failing Haslanger’s own ameliorative standard, and what dual proposal does Jenkins advance?',
    options: [
      'Jenkins argues Haslanger’s exclusive focus on external subordination marked by presumed female reproductive anatomy inadvertently excludes trans women not read as female, proposing we distinguish *gender as class* (Haslanger) from *gender as identity* (internalized normative maps).',
      'Jenkins argues Haslanger should replace social construction entirely with chromosomal biology.',
      'Jenkins rejects all ameliorative conceptual engineering as philosophically incoherent.',
      'Jenkins claims trans women and cis women face zero shared structural norms.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Ethics (2016), Jenkins argues that excluding some trans women harms marginalized persons—violating Haslanger’s own emancipatory ameliorative criterion. Jenkins distinguishes *gender as class* (structural social positioning) from *gender as identity* (an agent’s internalized map guiding how norms apply to them), which Haslanger subsequently welcomed as a complementary target concept.',
    teachingTakeaway:
      'Ameliorative projects need not fight over one monolithic definition: different justice aims justify distinct, compatible gender concepts.',
    distractorAnalysis: {
      1: {
        trapName: 'Biological-Regression Error',
        whyTempting: 'Debates over "woman" often feature bio-essentialists.',
        refutation:
          'Jenkins defends trans-inclusive social amelioration against biological reduction.',
      },
      2: {
        trapName: 'Anti-Amelioration Misreading',
        whyTempting: 'Critiques Haslanger’s 2000 definition.',
        refutation:
          'Jenkins explicitly employs Haslanger’s *own* ameliorative method to refine the framework.',
      },
      3: {
        trapName: 'Disconnection Error',
        whyTempting: 'Distinguishes two gender concepts.',
        refutation:
          'Jenkins stresses how structural class norms and gender identity interact intimately.',
      },
    },
  },
  {
    id: 'soc-92',
    number: 92,
    tier: 'Expert',
    subfield: 'Social Construction, Kinds & Ideology',
    topic: 'Hacking: Biolooping vs. Classificatory Looping',
    sourceAnchor: 'Ian Hacking, The Social Construction of What? (1999), Ch. 4 & Ch. 6',
    stem: 'In Ian Hacking’s philosophy of human kinds, what distinguishes "biolooping" from purely semantic or classificatory looping?',
    options: [
      'Biolooping occurs when quarks alter their spin in response to textbook updates.',
      'Biolooping denotes purely genetic inheritance untouched by culture, environment, or psychology.',
      'Biolooping describes how a person’s conscious beliefs, habits, or social classifications produce measurable bodily/physiological shifts (e.g., neural or hormonal states) that subsequently feed back into medical and social labels.',
      'Biolooping applies exclusively to agricultural plant breeding.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Beyond purely social-behavioral feedback (classificatory looping), Hacking uses *biolooping* (e.g., biofeedback, psychiatric self-interpretation, stress physiology) to show how mental states and classifications physically reshape bodily states, which in turn stabilize or transform the kind.',
    teachingTakeaway:
      'Social classification and biology are not sealed boxes—interactive labels can physically alter bodies and loop back again.',
    distractorAnalysis: {
      0: {
        trapName: 'Indifferent-Kind Trap',
        whyTempting: 'Mentions quarks from Hacking Ch. 4.',
        refutation:
          'Quarks are Hacking’s prime *indifferent* kind immune to looping.',
      },
      1: {
        trapName: 'Rigid Genetic Determinism',
        whyTempting: 'Contains prefix "bio-."',
        refutation:
          'Biolooping highlights dynamic plastic interaction between mental classification and physiology.',
      },
      3: {
        trapName: 'Botanical Narrowing',
        whyTempting: 'Selective breeding alters organisms.',
        refutation:
          'Hacking applies biolooping specifically to self-aware human kinds and psychopathology.',
      },
    },
  },
  {
    id: 'soc-93',
    number: 93,
    tier: 'Expert',
    subfield: 'Epistemic Injustice & Silencing',
    topic: 'Dotson: Paradox of Epistemic Resilience in Third-Order Oppression',
    sourceAnchor: 'Kristie Dotson, "Conceptualizing Epistemic Oppression" (Social Epistemology, 2014)',
    stem: 'Why does Kristie Dotson identify "epistemic resilience" as the double-edged mechanism that makes third-order epistemic oppression extraordinarily hard to detect from inside a dominant paradigm?',
    options: [
      'Because resilience makes marginalized speakers completely immune to testimony deficits',
      'Because a dominant epistemological system’s capacity to absorb anomalies without altering its core standards—normally an epistemic strength guarding stability—simultaneously shields its foundational exclusions from being recognized as flaws',
      'Because third-order oppression vanishes immediately once a single dictionary entry is updated',
      'Because Dotson denies that any coherent epistemological system can resist falsehoods',
    ],
    correctIndex: 1,
    correctExplanation:
      'Dotson highlights a deep structural paradox: epistemic resilience lets a conceptual system preserve stability against wild noise, yet in third-order oppression that very resilience systematically invalidates external marginalized epistemologies as "unintelligible" or "non-rigorous," preventing internal self-correction.',
    teachingTakeaway:
      'When an epistemic system’s defensive filters exclude foundational critique as "irrational," internal reforms keep hitting a wall.',
    distractorAnalysis: {
      0: {
        trapName: 'Immunity Inversion',
        whyTempting: 'Sounds like psychological resilience of victims.',
        refutation:
          'Dotson analyzes the structural *resilience of the oppressive epistemic system*, not personal toughness.',
      },
      2: {
        trapName: 'Second-Order Confusion',
        whyTempting: 'Adding concepts cures second-order hermeneutical gaps.',
        refutation:
          'Third-order oppression precisely resists mere conceptual additions within an unchanged system.',
      },
      3: {
        trapName: 'Skeptical Relativism Error',
        whyTempting: 'Critiques dominant standards.',
        refutation:
          'Dotson expressly affirms resilience is often valuable—the tragedy is how it becomes oppressive when exclusionary.',
      },
    },
  },
  {
    id: 'soc-94',
    number: 94,
    tier: 'Expert',
    subfield: 'Epistemic Injustice & Silencing',
    topic: 'Anderson vs. Fricker: Structural Remedies for Epistemic Injustice',
    sourceAnchor: 'Elizabeth Anderson, "Epistemic Justice as a Virtue of Social Institutions" (2012); Fricker (2007)',
    stem: 'What core institutional objection does Elizabeth Anderson press against Miranda Fricker’s primary focus on individual hearer virtues (testimonial and hermeneutical justice)?',
    options: [
      'Individual virtues alone cannot repair cumulative structural asymmetries—such as residentially segregated schools, differential access to credibility markers (degrees/media), and systemic cognitive biases—requiring integrated epistemic institutions as structural remedies.',
      'Individual virtues are evil because listening carefully violates freedom of thought.',
      'Social institutions can never influence who gains academic credentials or credibility.',
      'Anderson argues hermeneutical injustice occurs only inside single private diaries.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In her 2012 critique, Anderson argues that while individual hearer virtues help locally, epistemic injustice scales structurally via segregated networks, differential educational markers, and group polarization—demanding *institutional* epistemic justice (integrating diverse communities and reforming structural decision systems).',
    teachingTakeaway:
      'Virtue epistemology diagnoses the personal hearer; structural institutional design repairs the unequal playing field.',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Virtue Caricature',
        whyTempting: 'Contrasts institutions with individual virtue.',
        refutation:
          'Anderson values individual epistemic virtue while arguing it is *insufficient* without structural integration.',
      },
      2: {
        trapName: 'Institutional Denial',
        whyTempting: 'Reverses Anderson’s central thesis.',
        refutation:
          'Institutions powerfully allocate credibility markers like degrees and media platforms.',
      },
      3: {
        trapName: 'Private-Diary Absurdity',
        whyTempting: 'None.',
        refutation:
          'Anderson focuses on macro-institutions like schools, courts, and newsrooms.',
      },
    },
  },
  {
    id: 'soc-95',
    number: 95,
    tier: 'Expert',
    subfield: 'Recognition, Redistribution & Critical Theory',
    topic: 'Fraser: Abnormal Justice & Meta-Political Misframing',
    sourceAnchor: 'Nancy Fraser, Scales of Justice (2008), Chs. 2–4',
    stem: 'In Scales of Justice, what distinguishes Nancy Fraser’s concept of "misframing" (as a paradigm of "abnormal justice") from ordinary disputes over redistribution or recognition?',
    options: [
      'Misframing concerns purely aesthetic picture frames inside art museums.',
      'Misframing disputes strictly *how much* welfare citizens inside one wealthy city receive.',
      'Misframing occurs when Westphalian nation-state boundaries exclude transnational actors—such as global factory workers or climate refugees—from political standing ("the who") to contest structures harming them.',
      'Misframing holds that national borders should never permit cross-border trade.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Fraser argues globalization turns classical "normal justice" (shared agreement on the *who*—national citizens) into *abnormal justice*: *misframing* partitions political space wrongly so offshore workers, migrants, and global South populations subjected to transnational governance lose standing to claim redistribution or recognition.',
    teachingTakeaway:
      'Before asking *what* justice distributes, verify *who* gets counted inside the political frame of standing.',
    distractorAnalysis: {
      0: {
        trapName: 'Art-Object Pun',
        whyTempting: 'Plays on "framing."',
        refutation:
          'Fraser’s framing denotes political-jurisdictional membership boundaries.',
      },
      1: {
        trapName: '"What"-vs.-"Who" Collapse',
        whyTempting: 'Domestic welfare is a central justice dispute.',
        refutation:
          'Domestic allocation disputes *what* is owed; misframing challenges *who* counts as a member.',
      },
      3: {
        trapName: 'Autarky Overstatement',
        whyTempting: 'Critiques globalized capitalism.',
        refutation:
          'Fraser advocates *transnational democratic frames* (the "all-subjected principle"), not isolationist bans on trade.',
      },
    },
  },
  {
    id: 'soc-96',
    number: 96,
    tier: 'Expert',
    subfield: 'Recognition, Redistribution & Critical Theory',
    topic: 'Honneth: Three Criteria Separating Authentic from Ideological Recognition',
    sourceAnchor: 'Axel Honneth, "Recognition as Ideology" (2007)',
    stem: 'Under Axel Honneth’s 2007 reply to Althusserian critics, what distinguishes "ideological recognition" from genuinely emancipatory recognition?',
    options: [
      'Ideological recognition contains explicitly hateful slurs and violent threats.',
      'Ideological recognition offers positive, believable evaluative affirmation (like praising unpaid care or flexible precarity) *without* supplying the material, legal, and institutional preconditions required to enact that promised autonomy.',
      'Authentic recognition can occur only if zero institutional or legal rights exist.',
      'Honneth concedes all recognition is inevitably ideological domination.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Honneth explains why ideological recognition seduces people: unlike outright disrespect, it feels positive and rationally plausible (e.g., praising workers as "heroic" or "entrepreneurs"), yet functions ideologically because institutions withhold the material and legal support needed to realize those honored qualities.',
    teachingTakeaway:
      'Whenever praise arrives unaccompanied by material power or legal protections, suspect ideological pacification.',
    distractorAnalysis: {
      0: {
        trapName: 'Overt-Insult Confusion',
        whyTempting: 'Explicit slurs are obvious disrespect.',
        refutation:
          'Honneth specifically contrasts *ideological recognition* (flattering praise) with overt insult (*Missachtung*).',
      },
      2: {
        trapName: 'Precondition Reversal',
        whyTempting: 'Separates interpersonal praise from law.',
        refutation:
          'Honneth requires *realized* material/institutional conditions for recognition to be authentic.',
      },
      3: {
        trapName: 'Althusserian Capitulation',
        whyTempting: 'Althusser equated all subject-interpellation with ideological subjection.',
        refutation:
          'Honneth writes the essay expressly to *resist* Althusserian collapse by separating authentic from ideological recognition.',
      },
    },
  },
  {
    id: 'soc-97',
    number: 97,
    tier: 'Expert',
    subfield: 'Structural Oppression, Race & Gender',
    topic: 'Mills vs. Shelby on Rawlsian Ideal Theory',
    sourceAnchor: 'Charles Mills, "Ideal Theory as Ideology" (2005); Tommie Shelby (2004)',
    stem: 'How does Charles Mills counter Tommie Shelby’s defense that Rawls’s ideal principles already condemn racial injustice cleanly as a violation of equal liberties and fair opportunity?',
    options: [
      'Mills claims Rawls’s personal political preferences were explicitly white-supremacist.',
      'Mills argues Rawlsian ideal theory forbids discussing economic equality altogether.',
      'Mills counters that because ideal theory deliberately excludes corrective/rectificatory justice for historical racial crimes and leaves the baseline basic structure un-racialized, it structurally marginalizes reparations and non-ideal racial reform in philosophical practice.',
      'Mills agrees completely with Shelby and retracts his critique of ideal theory.',
    ],
    correctIndex: 2,
    correctExplanation:
      'While honoring Shelby’s constructive use of Rawls against racism, Mills insists that choosing ideal strict-compliance abstraction as the foundational method leaves rectificatory justice (reparations for slavery/colonialism) untheorized—systematically skewing analytic political philosophy away from urgent racial wrongs.',
    teachingTakeaway:
      'Methodological starting points decide which injustices appear foundational and which get deferred forever to an unwritten footnote.',
    distractorAnalysis: {
      0: {
        trapName: 'Ad-Hominem Attribution',
        whyTempting: 'Confuses structural methodology critique with personal accusation.',
        refutation:
          'Mills explicitly affirms Rawls’s personal egalitarian opposition to racism.',
      },
      1: {
        trapName: 'Difference-Principle Erasure',
        whyTempting: 'Mischaracterizes Rawls.',
        refutation:
          'Rawls’s Difference Principle directly addresses socioeconomic inequality.',
      },
      3: {
        trapName: 'False Consensus',
        whyTempting: 'Both scholars fight anti-Black racism.',
        refutation:
          'Mills maintains his fierce methodological critique of Rawlsian ideal theory in *Black Rights / White Wrongs* (2017).',
      },
    },
  },
  {
    id: 'soc-98',
    number: 98,
    tier: 'Expert',
    subfield: 'Trust, Norms, Conventions & Social Power',
    topic: 'Baier: The Moral Transparency Test for Trust Networks',
    sourceAnchor: 'Annette Baier, "Trust and Antitrust" (Ethics, 1986)',
    stem: 'Why does Annette Baier formulate a "moral test" (expressibility/transparency test) inside her theory of trust rather than treating trust as automatically good?',
    options: [
      'Because morally rotten relationships—like criminal syndicates or exploitative patriarchy—can maintain high predictive reliability and loyalty that collapse only when the true motives and asymmetric dependencies sustaining them become transparent to both parties.',
      'Because Baier believes trust can never exist outside formal scientific peer review.',
      'Because transparency always increases paranoia and destroys healthy friendships.',
      'Because Baier denies that parents and infants ever share trust.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In "Trust and Antitrust," Baier stresses that mafias, cults, and abusive hierarchies display strong reliability; therefore, she proposes a moral test: a trust relationship is morally decent only if it can survive full mutual knowledge of what each party relies on (e.g., coercion, ignorance, or deceit vs. mutual goodwill).',
    teachingTakeaway:
      'Don’t praise "high trust" blindly—ask whether the trust would survive if both parties saw its true structural foundations clearly.',
    distractorAnalysis: {
      1: {
        trapName: 'Scientistic Narrowing',
        whyTempting: 'Uses "test."',
        refutation:
          'Baier applies her moral test to intimate family, civic, and professional trust.',
      },
      2: {
        trapName: 'Anti-Transparency Inversion',
        whyTempting: 'Reverses Baier’s conclusion.',
        refutation:
          'Healthy mutual-goodwill trust *survives* transparency; only manipulative or coercive trust collapses under scrutiny.',
      },
      3: {
        trapName: 'Infant-Exclusion Error',
        whyTempting: 'Infants cannot articulate contracts.',
        refutation:
          'Baier explicitly highlights infant trust in caregivers as a paradigm proving trust precedes rational contracts!',
      },
    },
  },
  {
    id: 'soc-99',
    number: 99,
    tier: 'Expert',
    subfield: 'Trust, Norms, Conventions & Social Power',
    topic: 'Lukes: Methodological Paradox of the Third Dimension',
    sourceAnchor: 'Steven Lukes, Power: A Radical View (2nd ed., 2005), Ch. 1 & Ch. 3',
    stem: 'What acute methodological challenge confronts Steven Lukes’s "third dimension" of power compared to Dahl’s overt first dimension?',
    options: [
      'Counting legislative roll-call votes in public archives is mathematically impossible.',
      'Because third-face power operates precisely where *no observable conflict* exists—claiming agents act against their "real interests"—the theorist must justify distinguishing authentic autonomy from manipulated false consciousness without dogmatic paternalism.',
      'Third-face power occurs solely during silent religious retreats.',
      'Lukes denies that third-face power can ever influence economic preferences.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Lukes candidly examines the central challenge of his radical view: when people display zero observable rebellion, diagnosing latent conflict requires counterfactual evidence of what agents *would* prefer under conditions of relative autonomy—exposing the theorist to charges of paternalism if not empirically grounded.',
    teachingTakeaway:
      'Diagnosing invisible power demands rigorous counterfactual and institutional evidence, never casual claims to know others’ "real interests" automatically.',
    distractorAnalysis: {
      0: {
        trapName: 'First-Face Fabrication',
        whyTempting: 'Mentions roll-call votes.',
        refutation:
          'Counting observable votes is precisely what makes Dahl’s *first* dimension empirically straightforward.',
      },
      2: {
        trapName: 'Irrelevant-Setting Trap',
        whyTempting: 'Uses "silent."',
        refutation:
          'Third-face power saturates advertising, workplaces, schools, and political socialization.',
      },
      3: {
        trapName: 'Economic-Exclusion Error',
        whyTempting: 'None.',
        refutation:
          'Shaping consumer and class preferences is central to Lukes’s analysis (citing Crenson’s US Steel air-pollution case study).',
      },
    },
  },
  {
    id: 'soc-100',
    number: 100,
    tier: 'Expert',
    subfield: 'Social Ontology & Institutional Facts',
    topic: 'Epstein vs. Searle on Frame Anchors & Collective Intentionality',
    sourceAnchor: 'Brian Epstein, The Ant Trap (2015), Chs. 5–8; John Searle (2010)',
    stem: 'Why does Brian Epstein argue that even if Searlean "collective acceptance" helps explain *some* simple conventions, it cannot serve as the universal single anchor for all institutional frame principles?',
    options: [
      'Because anchoring facts for legal corporations, property regimes, and macroeconomic categories routinely involve disparate non-intentional elements—historical statutory accidents, bureaucratic path dependencies, physical infrastructures, and external causal environments—beyond uniform collective attitudes.',
      'Because Epstein believes human collective attitudes can never anchor anything at all.',
      'Because Searle denies that humans possess individual brains.',
      'Because Epstein argues institutional facts exist eternally in a Platonic heaven.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Chapters 6–8 of The Ant Trap, Epstein demonstrates that social frame principles are anchored by diverse historical, legal, artifactual, and environmental mechanisms ("conjunctive" and heterogeneous anchors) rather than being uniformly held in place by present-day Searlean collective acceptance.',
    teachingTakeaway:
      'Do not assume every institutional rule rests on one single mental glue—anchors themselves are historically and materially plural.',
    distractorAnalysis: {
      1: {
        trapName: 'Over-Rejection Caricature',
        whyTempting: 'Epstein sharply critiques Searle.',
        refutation:
          'Epstein acknowledges collective attitudes can serve as *part* of anchors in some cases while rejecting *universal* Searlean mentalism.',
      },
      2: {
        trapName: 'Searle Misattribution',
        whyTempting: 'None.',
        refutation:
          'Searle is famously brain-internalist.',
      },
      3: {
        trapName: 'Platonist Overreach',
        whyTempting: 'Critiques mentalism.',
        refutation:
          'Epstein grounds and anchors social facts in concrete historical, material, and social realities—not timeless Platonic Forms.',
      },
    },
  },
  // =========================================================================
  // SET III: Q101–Q150 (10 Basic, 13 Intermediate, 14 Advanced, 13 Expert)
  // =========================================================================
  {
    id: 'soc-101',
    number: 101,
    tier: 'Basic',
    subfield: 'Social Ontology & Institutional Facts',
    topic: 'Searle: Status Indicators & Linguistic Symbolization',
    sourceAnchor: 'John Searle, The Construction of Social Reality (1995), Ch. 3',
    stem: 'Why does John Searle argue that institutional facts such as marriage, borders, or currency typically require symbolic "status indicators" like rings, passports, or printed watermarks?',
    options: [
      'Because physical objects lack natural visual cues telling observers what deontic powers have been imposed, so conventional markers publicly signal the invisible status function.',
      'Because humans forget what physical objects look like unless stamped with serial numbers.',
      'Because Searle believes words literally alter the atomic mass of physical metal and paper.',
      'Because constitutive rules forbid spoken language inside legal institutions.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Chapter 3 of The Construction of Social Reality, Searle explains that because status functions (like being married, owning land, or holding money) cannot be read off an object’s or person’s brute physical structure, institutions rely on visible status indicators—rings, uniforms, deeds, signatures—to register deontic standing publicly.',
    teachingTakeaway:
      'Status functions are physically invisible powers; status indicators make invisible collective commitments legible in daily interaction.',
    distractorAnalysis: {
      1: {
        trapName: 'Memory-Decay Reductive Reading',
        whyTempting: 'Badges do aid memory.',
        refutation:
          'The core ontological problem is not poor human eyesight or memory, but that deontic powers do not supervene on intrinsic physical features.',
      },
      2: {
        trapName: 'Magical Realism Trap',
        whyTempting: 'Searle emphasizes linguistic Declarations.',
        refutation:
          'Declarations alter social status and deontic powers, never chemical or atomic properties.',
      },
      3: {
        trapName: 'Anti-Linguistic Inversion',
        whyTempting: 'Contrasts symbols with speech.',
        refutation:
          'Searle argues language is itself the foundational social institution enabling all other institutional facts.',
      },
    },
  },
  {
    id: 'soc-102',
    number: 102,
    tier: 'Basic',
    subfield: 'Collective Agency & Group Minds',
    topic: 'Tuomela: Group Ethos as Constitutive Normative Horizon',
    sourceAnchor: 'Raimo Tuomela, The Philosophy of Sociality (2007), Ch. 1',
    stem: 'In Raimo Tuomela’s account of social groups, what is a group’s "ethos"?',
    options: [
      'The private financial net worth of the group’s wealthiest individual founder',
      'The constellation of constitutive goals, values, beliefs, and standards that group members accept as guiding what it means to think and act as a member of that group',
      'A purely unconscious genetic instinct shared among biologically related kin',
      'An external legal decree imposed strictly by foreign governments',
    ],
    correctIndex: 1,
    correctExplanation:
      'Tuomela defines a group’s ethos (E) as its central constitutive goals, values, beliefs, and norms that members collectively accept as binding when functioning in the we-mode as members of that group.',
    teachingTakeaway:
      'Without a shared ethos, you have a mere statistical crowd; with a collectively accepted ethos, members share reasons "for the group."',
    distractorAnalysis: {
      0: {
        trapName: 'Material-Asset Confusion',
        whyTempting: 'Corporations hold assets.',
        refutation:
          'Ethos is normative and intentional (goals, standards, beliefs), not financial capital.',
      },
      2: {
        trapName: 'Sociobiological Collapse',
        whyTempting: 'Groups often act cohesively.',
        refutation:
          'Tuomela analyzes intentional normative acceptance, not innate biological kin selection.',
      },
      3: {
        trapName: 'External-Coercion Error',
        whyTempting: 'Laws constrain groups.',
        refutation:
          'An ethos must be collectively accepted by the group’s own members to generate genuine we-mode reasons.',
      },
    },
  },
  {
    id: 'soc-103',
    number: 103,
    tier: 'Basic',
    subfield: 'Social Construction, Kinds & Ideology',
    topic: 'Hacking: Making Up People Through Classification',
    sourceAnchor: 'Ian Hacking, "Making Up People" (1986)',
    stem: 'What phenomenon does Ian Hacking capture with the phrase "making up people"?',
    options: [
      'Fabricating fictional characters for nineteenth-century realist novels',
      'Applying cosmetic makeup in theatrical performance traditions',
      'The process whereby new scientific, medical, or bureaucratic classifications interact with labeled individuals, bringing new ways of experiencing and acting as a kind of person into existence',
      'Cloning biological organisms in molecular genetics laboratories',
    ],
    correctIndex: 2,
    correctExplanation:
      'Hacking argues that dynamic nominalism ("making up people") shows how institutional classifications—such as diagnostic categories or census types—do not merely mirror pre-existing static human types; classified persons respond to, resist, or inhabit those labels, creating new possibilities for human personhood.',
    teachingTakeaway:
      'Human kinds are moving targets: naming a social category alters both how institutions treat people and how people understand themselves.',
    distractorAnalysis: {
      0: {
        trapName: 'Literary-Fictional Misreading',
        whyTempting: 'Plays on "making up" as inventing stories.',
        refutation:
          'Hacking examines real historical social categories (e.g., clinical diagnoses, statistical types) that reshape actual human behavior.',
      },
      1: {
        trapName: 'Literal-Cosmetic Pun',
        whyTempting: 'Wordplay on "makeup."',
        refutation:
          'Philosophical social construction has nothing to do with cosmetics.',
      },
      3: {
        trapName: 'Biomedical-Creation Error',
        whyTempting: 'Mentions science and human kinds.',
        refutation:
          'Hacking’s mechanism operates via classification, norms, and self-interpretation, not cellular engineering.',
      },
    },
  },
  {
    id: 'soc-104',
    number: 104,
    tier: 'Basic',
    subfield: 'Epistemic Injustice & Silencing',
    topic: 'Fricker: Non-Prejudicial Error vs. Testimonial Injustice',
    sourceAnchor: 'Miranda Fricker, Epistemic Injustice (2007), Ch. 1',
    stem: 'According to Miranda Fricker, why does a listener who innocently underestimates a stranger’s credibility because of an honest mathematical typo in a résumé NOT commit testimonial injustice?',
    options: [
      'Because testimonial injustice requires a credibility deficit caused specifically by identity prejudice—not innocent, non-prejudicial factual error or bad epistemic luck.',
      'Because testimonial injustice can only occur inside criminal courtrooms.',
      'Because written résumés never count as testimony in social epistemology.',
      'Because crediting someone too highly is the only genuine form of testimonial injustice.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Fricker sharply distinguishes innocent non-culpable credibility errors (such as being misled by an honest misprint or unlucky timing) from *testimonial injustice*, whose defining core is a credibility deficit driven by identity prejudice tracking social power.',
    teachingTakeaway:
      'Every testimonial injustice involves a credibility deficit, but not every credibility deficit is testimonial injustice—prejudice must do the epistemic damage.',
    distractorAnalysis: {
      1: {
        trapName: 'Legal-Domain Restriction',
        whyTempting: 'The word "testimonial" evokes courtrooms.',
        refutation:
          'In epistemology, testimony encompasses everyday assertions, conversations, workplaces, and clinics as well as courts.',
      },
      2: {
        trapName: 'Oral-Only Restriction',
        whyTempting: 'Contrasts spoken speech with paper.',
        refutation:
          'Written claims and credentials transmit testimony just as spoken assertions do.',
      },
      3: {
        trapName: 'Credibility-Excess Inversion',
        whyTempting: 'Reverses Fricker’s asymmetry.',
        refutation:
          'Fricker explicitly centers credibility *deficit*, holding that isolated excess rarely wrongs the speaker as a knower.',
      },
    },
  },
  {
    id: 'soc-105',
    number: 105,
    tier: 'Basic',
    subfield: 'Recognition, Redistribution & Critical Theory',
    topic: 'Fraser: Participatory Parity as Unifying Normative Standard',
    sourceAnchor: 'Nancy Fraser, Redistribution or Recognition? (2003), Ch. 1',
    stem: 'What single overarching normative principle does Nancy Fraser propose to evaluate both economic distribution and cultural recognition claims?',
    options: [
      'Strict psychological self-actualization measured by happiness surveys',
      'Maximizing aggregate national GDP regardless of wealth disparities',
      'Homogenizing all minority dialects into one state language',
      'Participatory parity—requiring social arrangements to permit all adult members of society to interact with one another as peers',
    ],
    correctIndex: 3,
    correctExplanation:
      'Fraser grounds her dual-perspective theory of justice in *participatory parity*, which evaluates both economic structures (objective condition) and institutionalized cultural value patterns (intersubjective condition) by whether they enable equal peer participation in social life.',
    teachingTakeaway:
      'Instead of choosing between "fixing paychecks" and "fixing respect," Fraser asks one question: can everyone stand and participate as a peer?',
    distractorAnalysis: {
      0: {
        trapName: 'Psychologistic Reduction',
        whyTempting: 'Honneth links justice to psychological self-confidence/self-esteem.',
        refutation:
          'Fraser intentionally rejects subjective psychological standards in favor of deontological public peer status.',
      },
      1: {
        trapName: 'Utilitarian-Aggregate Trap',
        whyTempting: 'Economic distribution mentions material wealth.',
        refutation:
          'Aggregate GDP growth can coexist with extreme exclusion from peer standing.',
      },
      2: {
        trapName: 'Assimilationist Caricature',
        whyTempting: 'Mentions common public participation.',
        refutation:
          'Equal peer status requires dismantling status subordination, not erasing cultural differences.',
      },
    },
  },
  {
    id: 'soc-106',
    number: 106,
    tier: 'Basic',
    subfield: 'Structural Oppression, Race & Gender',
    topic: 'Young: Systematic Violence as a Structural Face of Oppression',
    sourceAnchor: 'Iris Marion Young, Justice and the Politics of Difference (1990), Ch. 2',
    stem: 'Why does Iris Marion Young classify "violence" as one of the five structural faces of oppression rather than treating it solely as isolated criminal pathology?',
    options: [
      'Because she denies that individual perpetrators bear any personal legal culpability for assault',
      'Because systematic, unprovoked attacks and constant fear of harassment fall predictably upon members of marginalized groups precisely because of their group identity and are often socially tolerated or lightly punished.',
      'Because only military wars between nation-states count as oppression',
      'Because she views verbal debate as identical to physical assault',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Chapter 2 of Justice and the Politics of Difference, Young argues that violence becomes a *social injustice* and face of oppression when its systemic character—targeting people simply for belonging to a racial, gender, or queer group, and resting on social tolerance—restricts their freedom and daily movement.',
    teachingTakeaway:
      'Violence counts as structural oppression not merely because acts occur, but because the *context* renders targeted groups predictably vulnerable and constrains everyone sharing that identity.',
    distractorAnalysis: {
      0: {
        trapName: 'Liability-Erasure Misreading',
        whyTempting: 'Structural accounts criticize overly narrow individual blame.',
        refutation:
          'Young explicitly preserves individual legal blame for direct perpetrators while exposing the surrounding social toleration that makes violence systemic.',
      },
      2: {
        trapName: 'International-War Restriction',
        whyTempting: 'Associates violence with armies.',
        refutation:
          'Young focuses specifically on domestic hate crimes, sexual violence, and everyday intimidation.',
      },
      3: {
        trapName: 'Rhetorical-Conflation Trap',
        whyTempting: 'Modern discourse broadens "violence."',
        refutation:
          'Young distinguishes physical and threatening violence as its own concrete face alongside cultural imperialism and marginalization.',
      },
    },
  },
  {
    id: 'soc-107',
    number: 107,
    tier: 'Basic',
    subfield: 'Trust, Norms, Conventions & Social Power',
    topic: 'Bicchieri: Conditional Preference Structure of Social Norms',
    sourceAnchor: 'Cristina Bicchieri, The Grammar of Society (2006), Ch. 1',
    stem: 'In Cristina Bicchieri’s formal definition, why is an agent’s compliance with a social norm described as a "conditional preference"?',
    options: [
      'Because the agent prefers to follow the rule unconditionally even if nobody else in the community follows or expects it',
      'Because compliance is written directly into a binding commercial contract',
      'Because the agent’s preference to conform depends on holding both empirical expectations (most others conform) and normative expectations (most others believe one ought to conform)',
      'Because norms only apply under rainy weather conditions',
    ],
    correctIndex: 2,
    correctExplanation:
      'Bicchieri defines social norms through conditional preferences: an individual prefers to obey rule R on condition that she expects enough members of her reference network follow R (empirical) and expect her to follow R with potential sanctions (normative).',
    teachingTakeaway:
      'Unlike unconditional moral convictions ("I’d refuse to torture even if everyone cheered"), social norms hinge on what your reference network does and expects.',
    distractorAnalysis: {
      0: {
        trapName: 'Moral-Norm Conflation',
        whyTempting: 'Moral imperatives feel categorical.',
        refutation:
          'Bicchieri reserves unconditional preferences for *moral norms* or personal values, contrasting them with conditional *social norms*.',
      },
      1: {
        trapName: 'Legal-Contract Reduction',
        whyTempting: 'Contracts contain conditions.',
        refutation:
          'Informal social norms operate through expectations and social disapproval without formal legal contracts.',
      },
      3: {
        trapName: 'Literalist Misreading',
        whyTempting: 'None.',
        refutation:
          '"Conditional" refers to dependency on social expectations, not environmental conditions.',
      },
    },
  },
  {
    id: 'soc-108',
    number: 108,
    tier: 'Basic',
    subfield: 'Social Ontology & Institutional Facts',
    topic: 'Epstein: Causal History vs. Synchronic Metaphysical Grounding',
    sourceAnchor: 'Brian Epstein, The Ant Trap (2015), Ch. 5',
    stem: 'In Brian Epstein’s social ontology, what is the difference between asking what *caused* an institutional fact and asking what *grounds* it?',
    options: [
      'Causation is strictly religious whereas grounding is strictly mathematical.',
      'Causation traces the historical chain of events that brought a social fact into existence over time, whereas grounding specifies the non-causal metaphysical facts in virtue of which it holds right now.',
      'Grounding applies only to rocks and planets, whereas causation applies only to corporations.',
      'Epstein treats the two terms as exact synonyms that never diverge.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Epstein uses Kit Fine’s distinction between causation and metaphysical grounding: the 1913 Federal Reserve Act is part of the *causal history* of today’s dollar bills, while the present-day physical, legal, and institutional conditions *ground* why a piece of paper is currently legal tender.',
    teachingTakeaway:
      'Causation runs horizontally across time ("what brought it about?"); grounding runs vertically in constitution ("in virtue of what does it currently obtain?").',
    distractorAnalysis: {
      0: {
        trapName: 'Category-Domain Fabrication',
        whyTempting: 'Grounding sounds abstract.',
        refutation:
          'Metaphysical grounding is a standard analytic tool for constitutive dependence, not theology or arithmetic.',
      },
      2: {
        trapName: 'Natural-vs-Social Inversion',
        whyTempting: 'Physics studies causation.',
        refutation:
          'Epstein applies grounding specifically to *social* entities like corporations, money, and elections.',
      },
      3: {
        trapName: 'Synonymous Collapse',
        whyTempting: 'Both answer "why" questions.',
        refutation:
          'Confusing diachronic cause with synchronic constitution is the precise methodological confusion Epstein sets out to cure.',
      },
    },
  },
  {
    id: 'soc-109',
    number: 109,
    tier: 'Basic',
    subfield: 'Collective Agency & Group Minds',
    topic: 'Searle: Biological Individualism of We-Intending',
    sourceAnchor: 'John Searle, Making the Social World (2010), Ch. 3',
    stem: 'How does John Searle reconcile his claim that "we-intentionality" is irreducible to "I-intentionality" with his rejection of mysterious floating "group minds"?',
    options: [
      'By claiming that collective "we-intend" states exist entirely inside individual human brains, even though their intentional content cannot be decomposed into "I-intend" plus mutual beliefs.',
      'By invoking an immaterial Hegelian World Spirit inhabiting corporate buildings.',
      'By denying that humans ever cooperate in orchestras or football teams.',
      'By reducing every group action to coercive threats by police.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Searle preserves methodological individualism about *location* (all mental states reside inside individual skulls) while rejecting reductionism about *form* (the irreducible cognitive primitive "we intend" inside each participant’s brain).',
    teachingTakeaway:
      'Irreducible "we-intentions" do not require a super-brain in the sky; the "we" lives right inside individual minds.',
    distractorAnalysis: {
      1: {
        trapName: 'Supra-Mind Caricature',
        whyTempting: 'Critics accuse holists of ghostly group minds.',
        refutation:
          'Searle explicitly mocks ghostly supra-individual minds as scientifically unacceptable.',
      },
      2: {
        trapName: 'Atomistic Denial',
        whyTempting: 'Accepts individual brains.',
        refutation:
          'Orchestras and team sports are Searle’s classic examples of genuine collective intentionality.',
      },
      3: {
        trapName: 'Coercion Reduction',
        whyTempting: 'Power shapes social coordination.',
        refutation:
          'Voluntary cooperative play demonstrates shared intentionality without state coercion.',
      },
    },
  },
  {
    id: 'soc-110',
    number: 110,
    tier: 'Basic',
    subfield: 'Epistemic Injustice & Silencing',
    topic: 'Dotson: Reliable Ignorance vs. Pernicious Ignorance',
    sourceAnchor: 'Kristie Dotson, "Tracking Epistemic Violence, Tracking Practices of Silencing" (2011)',
    stem: 'In Kristie Dotson’s 2011 framework, when does "reliable ignorance" cross over into "pernicious ignorance"?',
    options: [
      'Whenever someone forgets a trivial historical date on a trivia quiz',
      'Whenever an ordinary speaker uses metaphor instead of literal prose',
      'Whenever only trained physicists understand quantum field equations',
      'Whenever predictable, patterned ignorance actually causes harm to marginalized speakers or communities in a communicative exchange',
    ],
    correctIndex: 3,
    correctExplanation:
      'Dotson defines *reliable ignorance* as ignorance that is consistent or predictable due to limits in an audience’s cognitive habits or epistemic resources; it becomes *pernicious ignorance*—and generates epistemic violence—when that reliable ignorance inflicts harm on speakers attempting linguistic communication.',
    teachingTakeaway:
      'No human knows everything (reliable ignorance is ubiquitous), yet ignorance becomes epistemically violent when predictable blind spots silence and harm specific groups.',
    distractorAnalysis: {
      0: {
        trapName: 'Trivial-Ignorance Inflation',
        whyTempting: 'Forgetting is a kind of ignorance.',
        refutation:
          'A harmless trivia gap is neither reliably patterned around power nor harmful.',
      },
      1: {
        trapName: 'Poetic-Style Confusion',
        whyTempting: 'Metaphors can obscure literal meaning.',
        refutation:
          'Dotson analyzes structural silencing across social differences, not literary tropes.',
      },
      2: {
        trapName: 'Technical-Specialization Error',
        whyTempting: 'Non-physicists predictably lack physics mastery.',
        refutation:
          'Predictable lay ignorance of particle physics does not constitute epistemic violence unless tied to harmful silencing.',
      },
    },
  },
  {
    id: 'soc-111',
    number: 111,
    tier: 'Intermediate',
    subfield: 'Social Ontology & Institutional Facts',
    topic: 'Searle: Iterated Status Functions & Institutional Hierarchies',
    sourceAnchor: 'John Searle, The Construction of Social Reality (1995), Ch. 4',
    stem: 'How does John Searle explain the emergence of complex institutions like universities, corporations, and property taxes from simple speech acts?',
    options: [
      'Through *iteration* of the constitutive rule "X counts as Y in C," where an existing status function Y1 serves as the new base X2 for a higher-order status Y2.',
      'By assuming every citizen memorizes the complete history of Roman jurisprudence.',
      'By denying that speech acts have anything to do with institutional hierarchy.',
      'By claiming each complex institution springs from an innate biological mutation.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Searle demonstrates that social reality achieves immense architectural complexity via *iteration*: uttering specific sounds (X1) counts as making a promise (Y1); that promise (now X2) counts as signing a mortgage (Y2); that mortgage (X3) counts as taxable collateral (Y3).',
    teachingTakeaway:
      'One simple formula stacked recursively—"Y becomes the next X"—generates entire legal codes and financial markets.',
    distractorAnalysis: {
      1: {
        trapName: 'Hyper-Intellectualist Assumption',
        whyTempting: 'Institutions have long histories.',
        refutation:
          'Searle stresses that citizens navigate iterated institutions effortlessly through non-conscious Background skills without knowing legal history.',
      },
      2: {
        trapName: 'Anti-Speech-Act Error',
        whyTempting: 'Focuses on buildings and money.',
        refutation:
          'Linguistic representation and Declarations sit at the very root of Searle’s iterative stack.',
      },
      3: {
        trapName: 'Biological-Determinism Trap',
        whyTempting: 'Searle invokes evolved collective intentionality.',
        refutation:
          'While basic capacity for we-intending is biological, specific iterated structures like mortgages are culturally constructed.',
      },
    },
  },
  {
    id: 'soc-112',
    number: 112,
    tier: 'Intermediate',
    subfield: 'Collective Agency & Group Minds',
    topic: 'Gilbert: Expressing Readiness & Common Knowledge in Joint Commitment',
    sourceAnchor: 'Margaret Gilbert, Living Together (1996); Joint Commitment (2014), Ch. 2',
    stem: 'According to Margaret Gilbert, what minimally suffices to establish a basic joint commitment (like walking together or accepting a group plan)?',
    options: [
      'Signing a notarized municipal contract drafted by corporate attorneys',
      'Each party openly expressing their personal readiness to be jointly committed with the others, under conditions of common knowledge',
      'A secret unspoken mental wish inside each individual’s head unknown to the others',
      'Hiring an external referee to issue binding moral commands',
    ],
    correctIndex: 1,
    correctExplanation:
      'Gilbert maintains that joint commitments need neither formal legal contracts nor explicit moral oaths: even a brief nod or verbal assent ("Want to walk together?" / "Sure") suffices, provided each person expresses readiness to be jointly committed under conditions of mutual common knowledge.',
    teachingTakeaway:
      'A joint commitment doesn’t require a notary—mutual visible readiness under common knowledge locks two wills into one plural subject.',
    distractorAnalysis: {
      0: {
        trapName: 'Legalistic-Formalism Trap',
        whyTempting: '"Commitment" sounds contractual.',
        refutation:
          'Gilbert emphasizes informal everyday joint commitments (walks, conversations, shared grief) long before formal law.',
      },
      2: {
        trapName: 'Solipsistic-Intention Error',
        whyTempting: 'Readiness is a psychological attitude.',
        refutation:
          'Private hidden wishes fail to constitute a joint commitment until openly expressed in common knowledge.',
      },
      3: {
        trapName: 'External-Sovereign Error',
        whyTempting: 'Hobbesian models invoke a third-party sovereign.',
        refutation:
          'Gilbert’s plural subjects bind themselves reciprocally without needing a third-party enforcer.',
      },
    },
  },
  {
    id: 'soc-113',
    number: 113,
    tier: 'Intermediate',
    subfield: 'Social Construction, Kinds & Ideology',
    topic: 'Butler: Deconstructing the Pre-Discursive Sex/Gender Split',
    sourceAnchor: 'Judith Butler, Gender Trouble (1990), Ch. 1',
    stem: 'Why does Judith Butler challenge the standard feminist distinction that treats "sex" as untouched natural biology and "gender" as cultural interpretation laid on top?',
    options: [
      'Because Butler denies that human bodies have physical chromosomes, hormones, or anatomy.',
      'Because Butler believes everyone consciously picks a new gender costume every morning with zero social constraints.',
      'Because the very idea of "raw biological sex" as a binary pre-social foundation is itself retroactively produced and classified through cultural gender norms ("the heterosexual matrix").',
      'Because Butler wants to replace all sociological analysis with pure genetics.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Chapter 1 of Gender Trouble, Butler asks whether supposedly "natural" sex is already gendered through and through: cultural norms of intelligibility determine which bodily traits get grouped as binary "sex," making "pre-discursive sex" an effect of power rather than an inert pedestal beneath gender.',
    teachingTakeaway:
      'Butler isn’t denying bodies exist; she’s denying that nature draws the binary classification lines before cultural norms interpret bodies.',
    distractorAnalysis: {
      0: {
        trapName: 'Body-Denial Caricature',
        whyTempting: 'Critics accuse poststructuralism of ignoring materiality.',
        refutation:
          'Butler clarifies in *Bodies That Matter* (1993) that bodies are materially real, yet materialize *for us* through regulatory norms.',
      },
      1: {
        trapName: 'Voluntarist Costume Misreading',
        whyTempting: 'Confuses performativity with theatrical performance.',
        refutation:
          'Butler explicitly rejects "wardrobe voluntarism": performativity is compulsory citation under threat of social unintelligibility.',
      },
      3: {
        trapName: 'Genetic-Reduction Inversion',
        whyTempting: 'Mentions biological sex.',
        refutation:
          'Butler critiques genetic/biological foundationalism rather than endorsing it.',
      },
    },
  },
  {
    id: 'soc-114',
    number: 114,
    tier: 'Intermediate',
    subfield: 'Epistemic Injustice & Silencing',
    topic: 'Langton: Locutionary vs. Illocutionary vs. Perlocutionary Acts',
    sourceAnchor: 'Rae Langton, "Speech Acts and Unspeakable Acts" (1993)',
    stem: 'Building on J.L. Austin, how does Rae Langton distinguish an *illocutionary* act from a *perlocutionary* effect when analyzing speech and silencing?',
    options: [
      'Illocutionary acts occur only in poetry; perlocutionary acts occur only in parliament.',
      'Illocutionary acts are the conventional actions performed *in* uttering words (such as warning, marrying, or refusing), whereas perlocutionary effects are downstream causal consequences produced *by* uttering them (such as persuading or frightening).',
      'Perlocutionary acts require valid social uptake; illocutionary acts depend purely on loud microphone volume.',
      'There is no difference—Austin coined both terms to mean grammatical spelling.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Langton draws cleanly on Austin’s triad: uttering a sentence with sense and reference is *locutionary*; what you conventionally do *in* saying it (refusing, consenting, ordering) is *illocutionary*; and the psychological or behavioral causal ripples triggered *by* saying it (convincing, boring, scaring) are *perlocutionary*.',
    teachingTakeaway:
      'Keep the prepositions straight: *in* saying something (illocutionary refusal/promise) vs. *by* saying something (perlocutionary persuasion/fear).',
    distractorAnalysis: {
      0: {
        trapName: 'Genre-Segregation Fabrication',
        whyTempting: 'Poetry uses expressive language.',
        refutation:
          'Every ordinary conversation involves simultaneous locutionary, illocutionary, and perlocutionary dimensions.',
      },
      2: {
        trapName: 'Uptake-Inversion Trap',
        whyTempting: 'Mixes up the technical criteria.',
        refutation:
          'Austin and Langton place conventional *uptake* at the heart of *illocutionary* success, not perlocutionary force.',
      },
      3: {
        trapName: 'Orthographic Reduction',
        whyTempting: 'None.',
        refutation:
          'Speech-act theory classifies pragmatic actions, not spelling.',
      },
    },
  },
  {
    id: 'soc-115',
    number: 115,
    tier: 'Intermediate',
    subfield: 'Recognition, Redistribution & Critical Theory',
    topic: 'Honneth: Moral Grammar of Social Conflict vs. Hobbesian Self-Interest',
    sourceAnchor: 'Axel Honneth, The Struggle for Recognition (1992/1995), Ch. 8',
    stem: 'Why does Axel Honneth describe collective social struggles as driven by a "moral grammar" rather than purely strategic self-interest in the Hobbesian tradition?',
    options: [
      'Because historical uprisings originate in felt experiences of moral disrespect—denial of love, equal rights, or social esteem—which violate shared expectations of mutual recognition.',
      'Because Honneth denies that workers ever strike over wages or working hours.',
      'Because Honneth believes protesters act exclusively out of altruistic indifference to their own dignity.',
      'Because Hobbes argued that humans cooperate harmoniously without any state enforcement.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Honneth contrasts Hobbes and Machiavelli’s power-interest model of conflict with Hegel’s recognition tradition: even material struggles over wages or land frequently carry moral indignation because inadequate compensation signals institutionalized disrespect toward one’s contribution and equal standing.',
    teachingTakeaway:
      'For Honneth, protests aren’t mere bargaining games over calories—injury to dignity provides the moral spark that turns private pain into collective resistance.',
    distractorAnalysis: {
      1: {
        trapName: 'Economic-Blindness Caricature',
        whyTempting: 'Honneth treats recognition as fundamental.',
        refutation:
          'Honneth treats wage and labor struggles as concrete expressions of struggles over legal rights and social esteem.',
      },
      2: {
        trapName: 'Selfless-Altruism Error',
        whyTempting: 'Opposes narrow self-interest.',
        refutation:
          'Seeking intact self-respect and esteem is deeply personal yet inherently moral and intersubjective.',
      },
      3: {
        trapName: 'Hobbes-Inversion Error',
        whyTempting: 'Mentions Hobbes.',
        refutation:
          'Hobbes famously depicts the pre-state condition as a war of all against all requiring sovereign coercion.',
      },
    },
  },
  {
    id: 'soc-116',
    number: 116,
    tier: 'Intermediate',
    subfield: 'Structural Oppression, Race & Gender',
    topic: 'Collins: The "Outsider Within" Epistemic Vantage Point',
    sourceAnchor: 'Patricia Hill Collins, "Learning from the Outsider Within" (1986); Black Feminist Thought (1990)',
    stem: 'What epistemic advantage does Patricia Hill Collins identify in the "outsider within" social location (for instance, Black domestic workers inside white affluent households or marginalized scholars inside elite academies)?',
    options: [
      'Automatic biological infallibility that prevents the thinker from ever making empirical errors',
      'Complete isolation from dominant social norms so the thinker never encounters prejudice',
      'Access to the contradictions between a dominant group’s idealized self-presentation and its daily lived practices, produced by participating intimately inside institutions while being excluded from full insider privilege',
      'Exclusive legal ownership over institutional archives and budgets',
    ],
    correctIndex: 2,
    correctExplanation:
      'Collins shows how "outsider within" positioning grants critical epistemic leverage: intimate proximity lets marginalized actors see behind the dominant group’s ideological curtain, while structural exclusion prevents naive assimilation into the group’s self-serving myths.',
    teachingTakeaway:
      'Standpoint insight isn’t magic intuition—it grows out of navigating the tension between intimate institutional participation and denied insider status.',
    distractorAnalysis: {
      0: {
        trapName: 'Epistemic-Infallibility Myth',
        whyTempting: 'Standpoint theorists defend marginalized epistemic privilege.',
        refutation:
          'Collins stresses that standpoint knowledge is an *achieved*, situated critical perspective, never automatic biological infallibility.',
      },
      1: {
        trapName: 'Exile-Confusion Error',
        whyTempting: 'Focuses on "outsider."',
        refutation:
          'The concept specifically captures being *inside* dominant spaces (as workers or colleagues) yet marginalized *within* them.',
      },
      3: {
        trapName: 'Institutional-Power Inversion',
        whyTempting: 'Mentions elite institutions.',
        refutation:
          'Outsiders within typically lack formal ownership or executive control.',
      },
    },
  },
  {
    id: 'soc-117',
    number: 117,
    tier: 'Intermediate',
    subfield: 'Trust, Norms, Conventions & Social Power',
    topic: 'Lewis: Salience and Focal Points in Solving Coordination Games',
    sourceAnchor: 'David Lewis, Convention (1969), Ch. 1',
    stem: 'When multiple equally good coordination equilibria exist (such as driving on the left vs. right, or meeting at noon vs. midnight without a map), how do agents often converge on one convention without explicit communication?',
    options: [
      'Through natural-law moral imperatives written into pure formal logic',
      'Through Thomas Schelling’s notion of "salience"—a mutually noticeable, precedent-backed, or culturally prominent cue that makes one equilibrium stand out in common knowledge',
      'By rolling random unbiased dice in private isolation',
      'Through biological pheromones overriding rational belief formation',
    ],
    correctIndex: 1,
    correctExplanation:
      'David Lewis draws directly on Thomas Schelling’s *Strategy of Conflict* (1960): when payoff structures make several equilibria equally acceptable, *salience*—uniqueness, symmetry, or historical precedent—breaks the tie by giving each player reason to expect others to expect that focal choice.',
    teachingTakeaway:
      'Pure rationality alone ties between "all drive left" and "all drive right"; *salience* and precedent break the tie in common knowledge.',
    distractorAnalysis: {
      0: {
        trapName: 'Moral-Necessity Inflation',
        whyTempting: 'Traffic rules become legally enforced.',
        refutation:
          'Conventions are arbitrary among multiple stable equilibria; morality doesn’t mandate driving left over right.',
      },
      2: {
        trapName: 'Private-Randomization Trap',
        whyTempting: 'Randomizing resolves individual ties.',
        refutation:
          'Independent private coin flips produce 50% crashes rather than coordinated convergence.',
      },
      3: {
        trapName: 'Instinctual Reduction',
        whyTempting: 'Ant colonies coordinate via pheromones.',
        refutation:
          'Lewis models rational game-theoretic agents using higher-order mutual expectations.',
      },
    },
  },
  {
    id: 'soc-118',
    number: 118,
    tier: 'Intermediate',
    subfield: 'Trust, Norms, Conventions & Social Power',
    topic: 'Hardin: Why Trust is a Three-Place Relational Predicate',
    sourceAnchor: 'Russell Hardin, Trust and Trustworthiness (2002), Ch. 1',
    stem: 'Why does Russell Hardin insist that trust must normally be analyzed as a three-place relation ("A trusts B with respect to matter X") rather than a blanket two-place attitude ("A trusts B")?',
    options: [
      'Because someone can be wholly trustworthy regarding one domain (e.g., repairing your car or keeping medical privacy) while untrustworthy or incompetent regarding another (e.g., flying a jet or hiding gossip).',
      'Because three people must always witness every social interaction.',
      'Because Hardin denies that anyone ever trusts close family members.',
      'Because trust can only exist between business corporations, never individuals.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Hardin argues that "A trusts B" without specifying domain X is analytically sloppy: because trust tracks encapsulated interests and domain competence, you may rationally trust a surgeon with heart surgery yet not with investing your pension.',
    teachingTakeaway:
      'Never ask simply "Do I trust B?" Ask "Do I trust B *to do X*?"—interests and competence are always domain-specific.',
    distractorAnalysis: {
      1: {
        trapName: 'Three-Party Literalism',
        whyTempting: 'Misreads "three-place predicate."',
        refutation:
          'The third place is the *matter/domain X* (A, B, X), not a third human bystander.',
      },
      2: {
        trapName: 'Family-Exclusion Caricature',
        whyTempting: 'Hardin uses rational-choice language.',
        refutation:
          'Hardin explicitly applies encapsulated interest to thick family bonds too, where mutual care binds interests tightly.',
      },
      3: {
        trapName: 'Corporate-Only Restriction',
        whyTempting: 'Uses game-theoretic examples.',
        refutation:
          'Interpersonal relations are Hardin’s primary testing ground.',
      },
    },
  },
  {
    id: 'soc-119',
    number: 119,
    tier: 'Intermediate',
    subfield: 'Social Ontology & Institutional Facts',
    topic: 'Ásta: Tracked Base Property vs. Conferred Social Property',
    sourceAnchor: 'Ásta, Categories We Live By (2018), Ch. 2',
    stem: 'In Ásta’s conferralist model, what happens when an authority tries to track a base property (e.g., pitches inside the strike zone, or biological chromosomes) and misjudges it in a particular context?',
    options: [
      'The social property still snaps to the invisible base fact so the umpire’s verdict never counts.',
      'The target temporarily ceases to occupy physical space.',
      'The social property *is* what the authoritative subjects confer onto the target in that context (the pitch really is a "strike" in the game), even though the tracked base property did not match it.',
      'Conferralism collapses immediately into biological essentialism.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Because social properties in Ásta’s conferralism are constituted by the conferring attitude/speech act of contextual authorities while *attempting* to track a base feature, a bad strike call still makes the pitch count as a strike inside the game—demonstrating the metaphysical gap between base and social property.',
    teachingTakeaway:
      'Baseball umpires try to track geometry, yet the strike *is* what they call; social categories track bases without reducing to them.',
    distractorAnalysis: {
      0: {
        trapName: 'Base-Reduction Fallacy',
        whyTempting: 'Realists equate the social status with its intended physical criterion.',
        refutation:
          'If the base constituted the status automatically, umpires wouldn’t confer strikes—and wrong calls wouldn’t advance the count.',
      },
      1: {
        trapName: 'Metaphysical Absurdity',
        whyTempting: 'None.',
        refutation:
          'Physical objects persist regardless of social misattribution.',
      },
      3: {
        trapName: 'Essentialist Reversal',
        whyTempting: 'Mentions chromosomes as an example.',
        refutation:
          'Distinguishing tracked base from conferred social status is precisely Ásta’s anti-essentialist move.',
      },
    },
  },
  {
    id: 'soc-120',
    number: 120,
    tier: 'Intermediate',
    subfield: 'Collective Agency & Group Minds',
    topic: 'List & Pettit: Three Conditions for Group Agency',
    sourceAnchor: 'Christian List & Philip Pettit, Group Agency (2011), Ch. 1',
    stem: 'In Christian List and Philip Pettit’s theory, what three functional features must an organized collective possess to qualify as a genuine "group agent"?',
    options: [
      'Phenomenal consciousness, emotional empathy, and biological reproduction',
      'Representational states (how the environment is), motivational states (goals to pursue), and the capacity to process them reliably to intervene in the world',
      'Unanimous consensus on every single empirical question at every moment',
      'Formal state recognition as an independent sovereign nation at the United Nations',
    ],
    correctIndex: 1,
    correctExplanation:
      'List and Pettit adopt a functionalist criterion of agency: any system—individual or corporate—counts as an agent if it reliably maintains representational states (beliefs/registrations), motivational states (desires/goals), and a rational processing capacity to act on the environment accordingly.',
    teachingTakeaway:
      'Functional agency needs representations, goals, and action capacity—not inner qualia or UN membership.',
    distractorAnalysis: {
      0: {
        trapName: 'Phenomenal-Consciousness Trap',
        whyTempting: 'Individual humans possess qualia and emotions.',
        refutation:
          'List and Pettit explicitly distinguish agency from phenomenal consciousness: corporations are real agents without feeling pain.',
      },
      2: {
        trapName: 'Unanimity Demand',
        whyTempting: 'Confuses coherent group attitudes with individual unanimity.',
        refutation:
          'Group agents aggregate diverging individual views through voting or organizational procedures.',
      },
      3: {
        trapName: 'Sovereign-State Restriction',
        whyTempting: 'States are large group agents.',
        refutation:
          'Churches, universities, NGOs, and firms satisfy List & Pettit’s functional criteria without sovereignty.',
      },
    },
  },
  {
    id: 'soc-121',
    number: 121,
    tier: 'Intermediate',
    subfield: 'Social Construction, Kinds & Ideology',
    topic: 'Bourdieu: Relative Autonomy of Social Fields & Illusio',
    sourceAnchor: 'Pierre Bourdieu, Practical Reason (1998), Ch. 4; The Rules of Art (1992)',
    stem: 'What does Pierre Bourdieu mean by *illusio* inside a social field (such as avant-garde poetry, pure mathematics, or elite law)?',
    options: [
      'A shared clinical hallucination caused by sleep deprivation',
      'A deliberate financial fraud scheme designed solely to hide corporate taxes',
      'A tacit, embodied investment in the specific stakes of a social game—taking the field’s contests seriously as worth playing and struggling over',
      'Pure indifference toward all social rewards and peer recognition',
    ],
    correctIndex: 2,
    correctExplanation:
      'Bourdieu uses *illusio* (from *ludus*, game) for the internalized commitment that makes a field’s stakes feel deeply consequential to insiders—why academics agonize over citations or poets over literary purity even when outsiders find the stakes baffling.',
    teachingTakeaway:
      'Inside any field, *illusio* is what makes the game feel life-or-death rather than arbitrary; outsiders see arbitrary rules, insiders feel urgent stakes.',
    distractorAnalysis: {
      0: {
        trapName: 'Clinical-Illusion Confusion',
        whyTempting: 'Sounds like English "illusion."',
        refutation:
          'Bourdieu derives *illusio* from *in-ludere* (being caught up in the game), not sensory hallucination.',
      },
      1: {
        trapName: 'Cynical-Fraud Misreading',
        whyTempting: 'Critiques hidden power.',
        refutation:
          '*Illusio* works precisely because participants *sincerely* believe in the game’s value rather than running a cynical scam.',
      },
      3: {
        trapName: 'Apathy Inversion',
        whyTempting: 'None.',
        refutation:
          'Indifference (*ataraxia* or stepping outside the game) is the exact opposite of *illusio*.',
      },
    },
  },
  {
    id: 'soc-122',
    number: 122,
    tier: 'Intermediate',
    subfield: 'Epistemic Injustice & Silencing',
    topic: 'Medina: Epistemic Vices of Privilege vs. Virtues of Oppression',
    sourceAnchor: 'José Medina, The Epistemology of Resistance (2013), Ch. 1',
    stem: 'Which triad of epistemic vices does José Medina argue tends to accumulate among privileged subjects insulated from epistemic friction?',
    options: [
      'Epistemic humility, radical curiosity, and intellectual open-mindedness',
      'Epistemic arrogance, epistemic laziness, and closed-mindedness',
      'Excessive mathematical skepticism and hyper-empiricism',
      'Testimonial smothering, gaslighting, and himpathy',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Chapter 1 of *The Epistemology of Resistance*, Medina argues that unchallenged privilege fosters epistemic arrogance (overconfidence), laziness (lack of incentive to learn others’ worlds), and closed-mindedness (insensitivity to counter-evidence)—correlative to marginalized subjects often cultivating humility, curiosity, and open-mindedness.',
    teachingTakeaway:
      'Privilege spoils cognitive habits subtly: when nobody ever forces you to translate your experience, arrogance and laziness disguise themselves as normal authority.',
    distractorAnalysis: {
      0: {
        trapName: 'Virtue-Vice Reversal',
        whyTempting: 'These three are Medina’s exact *virtues*.',
        refutation:
          'Medina links humility, curiosity, and open-mindedness to marginalized epistemic resistance, not insulated privilege.',
      },
      2: {
        trapName: 'Analytic-Methodology Fabrication',
        whyTempting: 'Sounds philosophical.',
        refutation:
          'Medina analyzes social-epistemic character traits tied to power asymmetries.',
      },
      3: {
        trapName: 'Concept-Mixup Trap',
        whyTempting: 'Real terms from social epistemology.',
        refutation:
          'Those terms belong to Dotson, Abramson, and Manne rather than Medina’s triad of privileged vices.',
      },
    },
  },
  {
    id: 'soc-123',
    number: 123,
    tier: 'Intermediate',
    subfield: 'Recognition, Redistribution & Critical Theory',
    topic: 'Taylor: Dialogical Identity Formation',
    sourceAnchor: 'Charles Taylor, "The Politics of Recognition" (1992)',
    stem: 'Why does Charles Taylor argue that authenticity and personal identity are fundamentally "dialogical" rather than "monological"?',
    options: [
      'Because human beings acquire languages of self-understanding and negotiate who they are through ongoing conversational exchange and struggle with significant others.',
      'Because legal constitutions forbid solitary private thought.',
      'Because Taylor holds that individuals possess no distinctive personality traits whatsoever.',
      'Because written autobiographies must always be co-authored by two writers.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Taylor argues that even an intensely inward quest for authenticity depends on rich symbolic languages—verbal, artistic, moral—acquired in dialogue with parents, mentors, peers, and cultural communities, so misrecognition directly wounds identity formation.',
    teachingTakeaway:
      'Identity isn’t carved out inside an isolated bunker and unveiled later; we build our self-understanding with the linguistic and moral tools shared in dialogue.',
    distractorAnalysis: {
      1: {
        trapName: 'Legal-Prohibition Absurdity',
        whyTempting: 'None.',
        refutation:
          'Dialogical constitution is a philosophical-anthropological thesis, not a statutory ban.',
      },
      2: {
        trapName: 'Anti-Individualist Caricature',
        whyTempting: 'Communitarian critics reject atomism.',
        refutation:
          'Taylor defends *authenticity*—discovering one’s own original way of being—while showing it relies on dialogical horizons.',
      },
      3: {
        trapName: 'Literal-Authorship Trap',
        whyTempting: 'Plays on "dialogue."',
        refutation:
          'Dialogue encompasses internalized conversation, struggle, and shared cultural vocabularies across a lifetime.',
      },
    },
  },
  {
    id: 'soc-124',
    number: 124,
    tier: 'Advanced',
    subfield: 'Social Ontology & Institutional Facts',
    topic: 'Epstein: Anthropocentrism Critique of Standard Social Ontology',
    sourceAnchor: 'Brian Epstein, The Ant Trap (2015), Chs. 3–4',
    stem: 'What mistake does Brian Epstein diagnose as "anthropocentrism" in standard social ontology (Searle, Gilbert, Bratman, Tuomela)?',
    options: [
      'Using English words to write philosophy papers instead of formal logical symbols',
      'Assuming that social facts are grounded *exclusively* in human psychological attitudes and individual human actions, ignoring material infrastructures, ecological processes, and non-human artifacts',
      'Allowing chimpanzees and dolphins to vote in parliamentary elections',
      'Studying human institutions instead of astrophysics',
    ],
    correctIndex: 1,
    correctExplanation:
      'Epstein diagnoses "anthropocentrism" (the Ant Trap) in two places: assuming social facts can only be grounded by individual human minds/actions, and assuming frame principles can only be anchored by human attitudes—overlooking how banks, ecosystems, buildings, and non-human systems partially ground social facts.',
    teachingTakeaway:
      'You can’t understand an anthill by studying only individual ants’ minds—and you can’t ground a corporation or recession solely in individual human thoughts.',
    distractorAnalysis: {
      0: {
        trapName: 'Linguistic-Medium Misreading',
        whyTempting: 'Philosophy uses natural language.',
        refutation:
          'Epstein uses both ordinary examples and formal metaphysics; anthropocentrism is an ontological error about *grounds*.',
      },
      2: {
        trapName: 'Animal-Suffrage Red Herring',
        whyTempting: 'Contrasts human with non-human.',
        refutation:
          'Epstein focuses on non-human *grounds* like machines, server farms, cattle, and physical geography.',
      },
      3: {
        trapName: 'Subject-Matter Misreading',
        whyTempting: 'Social philosophy studies humans.',
        refutation:
          'Epstein studies social facts too—his objection is to *reductive* human-only grounding.',
      },
    },
  },
  {
    id: 'soc-125',
    number: 125,
    tier: 'Advanced',
    subfield: 'Collective Agency & Group Minds',
    topic: 'Bratman: Divergent Background Motives Within Shared Agency',
    sourceAnchor: 'Michael Bratman, Shared Agency (2014), Ch. 2',
    stem: 'In Michael Bratman’s planning theory, why can two agents genuinely "paint a house together" even if one does it to win a bet and the other does it to impress a neighbor?',
    options: [
      'Because shared intention requires interlocking intentions that we J and meshing subplans for *how* to J, not identical ultimate background motives for *why* each wants J.',
      'Because Bratman requires participants to share identical moral virtues and life goals.',
      'Because painting together is purely mechanical like two falling raindrops.',
      'Because Bratman holds that shared agency disappears whenever money is involved.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Bratman separates the *shared intention* to J (each intends that we J by way of our interlocking intentions and mutually responsive meshing subplans) from agents’ private *further motives*—allowing genuine modest sociality amid diverse private reasons.',
    teachingTakeaway:
      'We must agree on *that* we do X and mesh our *how* subplans—we don’t need identical *why* motives inside our hearts.',
    distractorAnalysis: {
      1: {
        trapName: 'Thick-Solidarity Inflation',
        whyTempting: 'Communitarian accounts tie cooperation to shared values.',
        refutation:
          'Bratman intentionally keeps modest sociality lean enough to cover pragmatic alliances and mixed motives.',
      },
      2: {
        trapName: 'Mere-Aggregate Collapse',
        whyTempting: 'Downplays inner motives.',
        refutation:
          'Mutual responsiveness and subplan meshing make painting together radically different from accidental parallel action.',
      },
      3: {
        trapName: 'Anti-Commercial Fabrication',
        whyTempting: 'Contrasts friendship with market ties.',
        refutation:
          'Commercial partners and contractors routinely exhibit Bratmanian shared agency.',
      },
    },
  },
  {
    id: 'soc-126',
    number: 126,
    tier: 'Advanced',
    subfield: 'Social Construction, Kinds & Ideology',
    topic: 'Haslanger: Ideology as Cultural Techne Organizing Social Practices',
    sourceAnchor: 'Sally Haslanger, "Culture and Critique" (2017); "What is a Social Practice?" (2018)',
    stem: 'Why does Sally Haslanger argue that ideology critique fails if it treats ideology solely as a list of false explicit beliefs held inside individuals’ heads?',
    options: [
      'Because Haslanger denies that humans possess propositional beliefs at all.',
      'Because ideology also functions as a practical *cultural techne*—an interconnected network of public schemas, habits, scripts, and material artifacts that shape what seems obvious, normal, and worthy of attention.',
      'Because false beliefs are always harmless unless printed in textbooks.',
      'Because Haslanger endorses biological determinism as the sole explanation for inequality.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Drawing on ideology critique and practice theory, Haslanger models social practices as interdependent loops of *schemas* (shared cultural meanings/scripts) and *resources* (material distributions). Because schemas guide automatic perception, salience, and coordinated action, dismantling ideology requires transforming practices and material conditions—not merely lecturing individuals with fact-checks.',
    teachingTakeaway:
      'Ideology isn’t just wrong sentences in your head—it’s the cultural software embedded in rooms, schedules, and habits that makes injustice look natural.',
    distractorAnalysis: {
      0: {
        trapName: 'Eliminativist Fabrication',
        whyTempting: 'Critiques narrow cognitivism.',
        refutation:
          'Haslanger includes false beliefs as one element, while showing embodied schemas and resource loops run deeper.',
      },
      2: {
        trapName: 'Print-Media Restriction',
        whyTempting: 'None.',
        refutation:
          'Informal spoken myths and implicit routines carry immense ideological force.',
      },
      3: {
        trapName: 'Biological-Determinist Reversal',
        whyTempting: 'None.',
        refutation:
          'Haslanger is a leading social constructionist opposing biological fatalism.',
      },
    },
  },
  {
    id: 'soc-127',
    number: 127,
    tier: 'Advanced',
    subfield: 'Epistemic Injustice & Silencing',
    topic: 'Manne: Misogyny as Enforcement Branch vs. Sexism as Justification',
    sourceAnchor: 'Kate Manne, Down Girl: The Logic of Misogyny (2017), Ch. 2',
    stem: 'How does Kate Manne distinguish *misogyny* from *sexism* in *Down Girl*, and why does this dissolve the "naive conception" that misogynists must hate all women?',
    options: [
      'Sexism is purely unconscious, whereas misogyny requires explicit sworn hatred of every woman on Earth.',
      'Both terms are identical synonyms coined for literary emphasis.',
      'Sexism is the ideological branch justifying patriarchal norms (e.g., via "natural" gender stereotypes), whereas misogyny is the *policing and enforcement* branch targeting women who step outside gendered moral expectations—so misogynists can warmly reward compliant women.',
      'Misogyny refers only to individual psychological trauma unrelated to social hierarchy.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Manne rejects the "naive conception" of misogyny as universal woman-hating inside a man’s psyche. Instead, sexism supplies the ideological rationale for gendered hierarchies, while misogyny selectively polices, shames, or punishes women who withhold expected feminine care/deference or claim masculine authority.',
    teachingTakeaway:
      'Loving a "good wife and mother" doesn’t falsify misogyny—misogyny polices hierarchy selectively against women who challenge patriarchal entitlements.',
    distractorAnalysis: {
      0: {
        trapName: 'Naive-Conception Trap',
        whyTempting: 'Matches the etymology "hatred of women."',
        refutation:
          'Manne explicitly builds her structural account to refute this "universal hatred inside the heart" caricature.',
      },
      1: {
        trapName: 'Synonymous Collapse',
        whyTempting: 'Both support patriarchy.',
        refutation:
          'Manne differentiates their functional division of labor: ideological rationalization (sexism) vs. coercive policing (misogyny).',
      },
      3: {
        trapName: 'Individual-Pathology Reduction',
        whyTempting: 'Psychological diagnoses exist.',
        refutation:
          'Manne emphasizes the political-hostile environment confronting non-compliant women.',
      },
    },
  },
  {
    id: 'soc-128',
    number: 128,
    tier: 'Advanced',
    subfield: 'Recognition, Redistribution & Critical Theory',
    topic: 'Fraser: Reification & Displacement in the Identity Model of Recognition',
    sourceAnchor: 'Nancy Fraser, "Rethinking Recognition" (New Left Review, 2000)',
    stem: 'What twin dangers does Nancy Fraser warn arise when recognition politics adopts an "identity model" focused on repairing damaged self-esteem rather than a "status model" focused on participatory parity?',
    options: [
      'Excessive economic equality and rapid abolition of state borders',
      'The *displacement* of struggles against economic maldistribution and the *reification* of group identities into rigid, policing scripts of authenticity',
      'Instant collapse of all linguistic communication across generations',
      'Elimination of cultural anthropology as a university discipline',
    ],
    correctIndex: 1,
    correctExplanation:
      'In "Rethinking Recognition" (2000), Fraser diagnoses two pathologies of the identity model: *displacement* (cultural recognition struggles eclipse economic redistribution) and *reification* (treating group culture as a singular static essence that pressures dissenters to conform to an "authentic" script).',
    teachingTakeaway:
      'Fraser’s status model fixes *institutional subordination* (equal peer standing) rather than crowning one official version of a group’s authentic identity.',
    distractorAnalysis: {
      0: {
        trapName: 'Utopian-Inversion Error',
        whyTempting: 'Sounds politically dramatic.',
        refutation:
          'Fraser worries the identity model leaves economic inequality untouched rather than curing it excessively.',
      },
      2: {
        trapName: 'Hyperbolic Breakdown',
        whyTempting: 'Identity disagreements can polarize.',
        refutation:
          'Reification and displacement are concrete political pathologies, not total collapse of language.',
      },
      3: {
        trapName: 'Academic-Discipline Red Herring',
        whyTempting: 'Anthropology studies culture.',
        refutation:
          'Fraser’s critique concerns emancipatory social movements, not academic departments.',
      },
    },
  },
  {
    id: 'soc-129',
    number: 129,
    tier: 'Advanced',
    subfield: 'Structural Oppression, Race & Gender',
    topic: 'Mills: Racial Exploitation vs. Colorblind Class Reductionism',
    sourceAnchor: 'Charles W. Mills, From Class to Race (2003); Black Rights/White Wrongs (2017)',
    stem: 'Why does Charles Mills argue that traditional Marxism’s class-first model fails to capture "racial exploitation" adequately?',
    options: [
      'Because Mills denies that economic exploitation or wage labor exist under capitalism.',
      'Because racial exploitation involves systematically constructed disparities in *moral personhood* and legal-civic standing—allocating differential wages, land dispossession, and risk even across identical class positions.',
      'Because Marx believed only ancient Roman citizens could form economic classes.',
      'Because racial categories disappeared entirely once industrial factories were invented.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Mills demonstrates that white supremacy is a semi-autonomous socio-political structure—the Racial Contract—that asymmetrically distributes personhood, legal protections, and economic surplus along racial lines, explaining why white and Black workers in the same class bracket historically held starkly unequal economic and civic fates.',
    teachingTakeaway:
      'Class matters profoundly, yet race isn’t a mere illusion masking class: racial personhood rules actively allocate who can own, inherit, vote, or bargain.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Economic Fabrication',
        whyTempting: 'Mills critiques orthodox Marxism.',
        refutation:
          'Mills draws heavily on Marxist exploitation theory while expanding it to integrate racialized hierarchies.',
      },
      2: {
        trapName: 'Historical Misattribution',
        whyTempting: 'Marx discusses Rome in passing.',
        refutation:
          'Marx’s primary subject is modern industrial capitalism.',
      },
      3: {
        trapName: 'Post-Industrial Mirage',
        whyTempting: 'Liberal modernization theory predicted decline of status hierarchies.',
        refutation:
          'Mills shows modern capitalism expanded through racialized slavery and colonial extraction.',
      },
    },
  },
  {
    id: 'soc-130',
    number: 130,
    tier: 'Advanced',
    subfield: 'Trust, Norms, Conventions & Social Power',
    topic: 'Bicchieri: Changing Descriptive Norms vs. Changing Social Norms',
    sourceAnchor: 'Cristina Bicchieri, Norms in the Wild (2017), Ch. 3',
    stem: 'Why can public-health campaigns erase an unhealthy *descriptive norm* simply by advertising true statistics or offering convenient alternatives, whereas the same informational tactic often fails against a deeply entrenched *social norm*?',
    options: [
      'Because descriptive norms rest purely on empirical expectations and prudential coordination, whereas social norms also involve *normative expectations* and perceived social sanctions inside a reference network that must be shifted collectively.',
      'Because people never read health statistics unless paid cash subsidies.',
      'Because social norms are genetically hardwired whereas descriptive norms are learned.',
      'Because Bicchieri defines descriptive norms as purely imaginary illusions.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Bicchieri emphasizes diagnostic precision for intervention design: if a practice is a *descriptive norm* (like imitating neighbors out of prudence), showing others behave differently flips behavior easily; if it is a *social norm* sustained by moralized normative expectations of family/elders, solo defectors face stigma unless the whole reference network updates empirical *and* normative beliefs together.',
    teachingTakeaway:
      'Misdiagnosing a social norm as a descriptive norm wastes money on solo leaflets—when peers enforce shame, the reference network must move together.',
    distractorAnalysis: {
      1: {
        trapName: 'Pure-Price Reduction',
        whyTempting: 'Financial incentives sometimes work.',
        refutation:
          'Non-monetary social signaling and coordinated community pledges often shift norms without cash.',
      },
      2: {
        trapName: 'Genetic-vs-Cultural Inversion',
        whyTempting: 'Social norms feel deeply ingrained.',
        refutation:
          'Both descriptive and social norms are learned expectations.',
      },
      3: {
        trapName: 'Illusion Misreading',
        whyTempting: 'Contrasts with "real" norms.',
        refutation:
          'Descriptive norms are real equilibrium patterns (e.g., dress codes, rush-hour patterns), merely lacking normative sanction.',
      },
    },
  },
  {
    id: 'soc-131',
    number: 131,
    tier: 'Advanced',
    subfield: 'Social Ontology & Institutional Facts',
    topic: 'Thomasson: Epistemic Privilege & Error Limits for Institutional Kinds',
    sourceAnchor: 'Amie Thomasson, "Foundations for a Social Ontology" (2003)',
    stem: 'Why does Amie Thomasson argue that while a scientific community could discover it was radically mistaken about every accepted feature of a *natural* kind (like water or gold), a whole society cannot be totally mistaken about the core constitutive rules of its own *institutional* kind (like marriage or money)?',
    options: [
      'Because institutional kinds are infallible revelations encoded into natural human DNA.',
      'Because institutional kinds do not exist independently of collective acceptance of the conditions constituting them—so total collective error about those basic conditions is conceptually impossible.',
      'Because Thomasson believes lawyers never make factual mistakes about statutory history.',
      'Because natural kinds lack causal properties in the physical world.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Thomasson draws a fundamental ontological contrast: natural kinds have mind-independent micro-essences that empirical science can uncover (exposing massive collective error), whereas institutional kinds exist precisely in virtue of collectively accepted application conditions—meaning individuals can err about technical details, but the society as a whole cannot be wholly ignorant of basic constitutive rules.',
    teachingTakeaway:
      'Everyone on Earth could be wrong about what "water" really is microscopically; everyone on Earth cannot be completely wrong about what "money" counts as when *they* make it count.',
    distractorAnalysis: {
      0: {
        trapName: 'Nativist Fabrication',
        whyTempting: 'Mentions error immunity.',
        refutation:
          'Constitutive linguistic/conceptual dependence—not genetics—explains why institutional kinds track collective acceptance.',
      },
      2: {
        trapName: 'Individual-Infallibility Fallacy',
        whyTempting: 'Confuses collective constitutive privilege with individual expertise.',
        refutation:
          'Thomasson explicitly notes individuals make plenty of legal mistakes; the limit holds for *total community-wide* ignorance of basic constitutive conditions.',
      },
      3: {
        trapName: 'Anti-Realist Reversal',
        whyTempting: 'Contrasts natural with institutional kinds.',
        refutation:
          'Natural kinds possess robust causal essences—that is *precisely why* we can be wrong about them.',
      },
    },
  },
  {
    id: 'soc-132',
    number: 132,
    tier: 'Advanced',
    subfield: 'Collective Agency & Group Minds',
    topic: 'Tuomela: Group Reasons vs. Pro-Group Private Reasons',
    sourceAnchor: 'Raimo Tuomela, Social Ontology (2013), Ch. 2',
    stem: 'In Raimo Tuomela’s *Social Ontology* (2013), what marks the crucial practical difference between a volunteer helping flood victims for "pro-group I-mode" reasons versus "we-mode" reasons?',
    options: [
      'The I-mode helper uses hand tools while the we-mode helper uses heavy machinery.',
      'Pro-group I-mode helping is always morally selfish and secretly hateful.',
      'The we-mode helper acts out of an irreducible *group reason* anchored in collective acceptance of the group’s ethos ("as our group’s member"), whereas the pro-group I-mode helper advances the group’s welfare strictly for private personal reasons.',
      'We-mode helpers forfeit all physical consciousness while working.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Tuomela distinguishes benevolent *pro-group I-mode* action (where you generously decide *for yourself* to assist a group) from *we-mode* action (where the group’s ethos and collective commitment supply a shared, authoritative *group reason* binding you as a member).',
    teachingTakeaway:
      'You can be wonderfully helpful to a team in the *pro-group I-mode* ("I privately want them to succeed") without actually operating *as* a committed member in the *we-mode*.',
    distractorAnalysis: {
      0: {
        trapName: 'Instrumental-Tool Fabrication',
        whyTempting: 'None.',
        refutation:
          'The distinction rests in the logical form of practical reasoning, not equipment.',
      },
      1: {
        trapName: 'Selfishness Caricature',
        whyTempting: '"I-mode" sounds egoistic.',
        refutation:
          'Tuomela stresses *pro-group* I-mode can be deeply altruistic—it simply lacks the collective we-mode commitment structure.',
      },
      3: {
        trapName: 'Consciousness-Loss Myth',
        whyTempting: 'Echoes crowd-psychology myths.',
        refutation:
          'We-mode agents remain fully self-aware reflective planners.',
      },
    },
  },
  {
    id: 'soc-133',
    number: 133,
    tier: 'Advanced',
    subfield: 'Social Construction, Kinds & Ideology',
    topic: 'Bourdieu: Symbolic Violence & Embodied Misrecognition',
    sourceAnchor: 'Pierre Bourdieu, Masculine Domination (1998/2001); Pascalian Meditations (1997/2000)',
    stem: 'Why does Pierre Bourdieu call "symbolic violence" both "gentle" and unusually durable compared to overt physical coercion?',
    options: [
      'Because it operates largely beneath conscious debate through shared cognitive categories, inducing dominated agents to evaluate themselves using schemas built by the dominant order (*misrecognition*).',
      'Because symbolic violence occurs only inside classical ballet academies.',
      'Because dominated groups formally sign enthusiastic petitions praising inequality.',
      'Because it requires zero material inequalities or educational institutions to operate.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Bourdieu argues that symbolic violence works "with the complicity of the dominated"—not via voluntary masochism or explicit consent, but because both dominant and subordinated agents absorb the same historically shaped habitus and classificatory schemes, misrecognizing arbitrary social hierarchies as natural talent or merit.',
    teachingTakeaway:
      'Symbolic violence doesn’t need batons when subordinated students blame their own "lack of natural brilliance" rather than unequal cultural capital.',
    distractorAnalysis: {
      1: {
        trapName: 'Aesthetic-Domain Narrowing',
        whyTempting: 'Bourdieu studies high-art distinction.',
        refutation:
          'Symbolic violence pervades schools, courts, workplaces, and gender relations alike.',
      },
      2: {
        trapName: 'Explicit-Consent Fallacy',
        whyTempting: 'Misreads "complicity."',
        refutation:
          'Bourdieu explicitly warns that "complicity" here is *not* free conscious consent, but pre-reflective bodily alignment of schemas with objective structures.',
      },
      3: {
        trapName: 'Pure-Idealism Trap',
        whyTempting: 'Focuses on "symbolic."',
        refutation:
          'Symbolic power always interlocks with material economic and institutional capital.',
      },
    },
  },
  {
    id: 'soc-134',
    number: 134,
    tier: 'Advanced',
    subfield: 'Epistemic Injustice & Silencing',
    topic: 'Dotson: Reducible vs. Irreducible Epistemic Oppression',
    sourceAnchor: 'Kristie Dotson, "Conceptualizing Epistemic Oppression" (Social Epistemology, 2014)',
    stem: 'In Kristie Dotson’s 2014 taxonomy, why does third-order epistemic oppression resist fixes that successfully cure first- and second-order epistemic exclusions?',
    options: [
      'Because first- and second-order exclusions are *reducible* using existing shared epistemological norms (such as correcting bias or adding missing concepts), whereas third-order oppression stems from the *resilience* of the dominant epistemological system itself refusing rival standards of intelligibility.',
      'Because third-order oppression involves exclusively mathematical errors in physics.',
      'Because Dotson rejects the existence of testimonial injustice entirely.',
      'Because third-order oppression can be cured in five minutes by reading an introductory dictionary.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dotson separates reducible exclusions (first-order credibility bias within an accepted system; second-order insufficient interpretive tools that can still be imported) from *irreducible* third-order epistemic oppression, where the overarching epistemological system itself immunizes its evidential boundaries against outside challenge.',
    teachingTakeaway:
      'Adding a new word to the dictionary cures 2nd-order exclusion; questioning *who gets to decide what counts as real evidence* confronts 3rd-order resilience.',
    distractorAnalysis: {
      1: {
        trapName: 'Physics-Domain Red Herring',
        whyTempting: 'Uses "orders."',
        refutation:
          'Dotson’s orders classify levels of socio-epistemic exclusion, not mathematical calculus.',
      },
      2: {
        trapName: 'Eliminative Misreading',
        whyTempting: 'Critiques Fricker’s focus.',
        refutation:
          'Dotson incorporates testimonial injustice within first-order exclusion rather than denying it.',
      },
      3: {
        trapName: 'Lexical-Quick-Fix Error',
        whyTempting: 'Dictionaries address vocabulary.',
        refutation:
          'Third-order oppression cannot be fixed by vocabulary additions inside an intact dominant paradigm.',
      },
    },
  },
  {
    id: 'soc-135',
    number: 135,
    tier: 'Advanced',
    subfield: 'Recognition, Redistribution & Critical Theory',
    topic: 'Fanon: Why Colonial Masters Reject Hegelian Reciprocity',
    sourceAnchor: 'Frantz Fanon, Black Skin, White Masks (1952), Ch. 7 ("The Negro and Recognition")',
    stem: 'In his famous footnote revising Hegel’s Master–Slave dialectic, why does Frantz Fanon argue the colonial dynamic breaks sharply from Hegel’s model?',
    options: [
      'Because the Hegelian master seeks the slave’s conscious *recognition*, whereas the racialized colonial master cares nothing for the colonized subject’s recognition—demanding pure labor while historically granting formal emancipation from above without transformative struggle.',
      'Because Fanon claims Hegel never wrote anything about masters or slaves.',
      'Because Fanon argues colonialism eliminated all economic labor extraction.',
      'Because Fanon recommends passive silent obedience as the highest human freedom.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Chapter 7 of *Black Skin, White Masks*, Fanon diagnoses an asymmetry Hegel never faced: racialized dehumanization places the colonized outside the threshold of sought recognition. Hence formal legal emancipation handed down unilaterally leaves the subject trapped in alienated white norms unless dignity is seized through active struggle.',
    teachingTakeaway:
      'Hegel assumed the master *wants* the slave’s eyes to confirm his prestige; Fanon saw that racism denies the colonized even the standing to confer recognition.',
    distractorAnalysis: {
      1: {
        trapName: 'Historical Denial',
        whyTempting: 'None.',
        refutation:
          'Fanon directly engages the *Phenomenology of Spirit*’s Lordship and Bondage section.',
      },
      2: {
        trapName: 'Labor-Erasure Error',
        whyTempting: 'Focuses on psychology.',
        refutation:
          'Fanon explicitly emphasizes that the colonial master *wants work*, not recognition.',
      },
      3: {
        trapName: 'Quietism Inversion',
        whyTempting: 'None.',
        refutation:
          'Fanon famously insists liberation requires active conflict and self-assertion, never passive acquiescence.',
      },
    },
  },
  {
    id: 'soc-136',
    number: 136,
    tier: 'Advanced',
    subfield: 'Structural Oppression, Race & Gender',
    topic: 'Young: Social Groups vs. Aggregates and Voluntary Associations',
    sourceAnchor: 'Iris Marion Young, Justice and the Politics of Difference (1990), Ch. 2',
    stem: 'How does Iris Marion Young distinguish a "social group" from both a mere "aggregate" (like people with brown eyes) and a "voluntary association" (like a chess club)?',
    options: [
      'Social groups are constituted by shared genetic DNA markers absent in clubs.',
      'Aggregates are arbitrary groupings by any external trait and associations are deliberately joined by pre-formed individuals, whereas social groups partially *constitute* a person’s identity through shared structural positioning and affinity.',
      'Voluntary associations carry mandatory prison sentences for leaving.',
      'Young argues social groups are purely imaginary fictions with no real effects.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Young defines a social group relationally: unlike an arbitrary statistical aggregate (people living on Oak Street) or a contractual club joined by an already formed autonomous ego, a person often finds themselves *thrown into* social-group positioning that shapes habits, opportunities, and others’ expectations.',
    teachingTakeaway:
      'You join a book club as an already formed person; structural groups (gender, class, race) help form who you become before you ever vote on joining.',
    distractorAnalysis: {
      0: {
        trapName: 'Biological-Essence Trap',
        whyTempting: 'Social groups are involuntary.',
        refutation:
          'Young explicitly rejects biological essentialism, grounding social groups in historical relations and affinities.',
      },
      2: {
        trapName: 'Carceral Fabrication',
        whyTempting: 'None.',
        refutation:
          'Associations are defined precisely by voluntary entry and exit.',
      },
      3: {
        trapName: 'Nominalist Dismissal',
        whyTempting: 'Critiques fixed group essences.',
        refutation:
          'Rejecting essentialism does not mean denying the real relational existence of oppressed groups.',
      },
    },
  },
  {
    id: 'soc-137',
    number: 137,
    tier: 'Advanced',
    subfield: 'Trust, Norms, Conventions & Social Power',
    topic: 'Foucault: Productive Power/Knowledge (*Pouvoir-Savoir*)',
    sourceAnchor: 'Michel Foucault, Discipline and Punish (1975), Part I & III',
    stem: 'What does Michel Foucault reject when he claims that power and knowledge directly imply one another (*pouvoir-savoir*)?',
    options: [
      'The existence of physical laboratories or hospitals in modern cities',
      'All distinctions between true statements and deliberate lies',
      'The classical liberal picture of "pure objective knowledge" emerging wholly outside power relations, alongside the purely negative picture of power as mere censorship or repression',
      'The historical invention of written legal statutes',
    ],
    correctIndex: 2,
    correctExplanation:
      'In *Discipline and Punish*, Foucault challenges the Enlightenment assumption that knowledge flourishes only where power retreats: prisons, clinics, barracks, and schools generate new observational data about "normal" vs. "delinquent" populations, while those human-science classifications authorize deeper institutional discipline.',
    teachingTakeaway:
      'For Foucault, power doesn’t just say "no" to pre-existing truths—institutions build the observational grids that *produce* subjects of knowledge.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Institutional Misreading',
        whyTempting: 'Foucault critiques prisons and clinics.',
        refutation:
          'His genealogies study real historical clinics, barracks, and prisons in granular archival detail.',
      },
      1: {
        trapName: 'Truth-Nihilism Caricature',
        whyTempting: 'Foucault links truth regimes to power.',
        refutation:
          'Foucault analyzes *regimes of truth* (historical criteria for what counts as true/false in a domain) without claiming every factual sentence is false.',
      },
      3: {
        trapName: 'Statute-Denial Trap',
        whyTempting: 'Contrasts discipline with sovereign law.',
        refutation:
          'Foucault argues disciplinary norms *supplement* written law rather than erasing statutes.',
      },
    },
  },
  {
    id: 'soc-138',
    number: 138,
    tier: 'Expert',
    subfield: 'Social Ontology & Institutional Facts',
    topic: 'Searle & Barry Smith: Freestanding Y Terms and the Declaration Turn',
    sourceAnchor: 'John Searle, Making the Social World (2010), Chs. 1, 5; Barry Smith (2003)',
    stem: 'Why did Barry Smith’s objection concerning "freestanding Y terms" (like electronic money or limited-liability corporations with no physical X-object) prompt John Searle to revise his 1995 formula in *Making the Social World* (2010)?',
    options: [
      'Because Searle abandoned the concept of deontic powers completely in 2010.',
      'Because Searle replaced the *universality* of "X counts as Y in C" with the broader claim that all institutional facts are created by *Status Function Declarations*—which can create a freestanding status (Y) directly by linguistic representation without tagging an existing physical object (X).',
      'Because Searle concluded corporations exist as physical particles orbiting Earth.',
      'Because Barry Smith persuaded Searle that collective acceptance is impossible.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In his 2003 debate with Searle, Barry Smith pointed out that modern electronic bank balances and shell corporations lack a concrete physical X-term ("this bill counts as money"). In *Making the Social World* (2010), Searle conceded this and unified his ontology around *Status Function Declarations*, where declaring a status Y brings deontic powers into being even with no physical X bearer.',
    teachingTakeaway:
      'Electronic dollars and LLCs forced Searle to evolve from "tag this physical X as Y" (1995) to "speak/declare status Y into existence directly" (2010).',
    distractorAnalysis: {
      0: {
        trapName: 'Deontic-Abandonment Error',
        whyTempting: 'Noticeable theoretical revision occurred in 2010.',
        refutation:
          'Deontic powers (rights, duties, authorizations) remain the absolute core of Searle’s 2010 theory.',
      },
      2: {
        trapName: 'Physicalist Absurdity',
        whyTempting: 'None.',
        refutation:
          'Corporations are paradigmatically non-physical institutional entities.',
      },
      3: {
        trapName: 'Mentalism-Collapse Error',
        whyTempting: 'Smith critiqued Searle’s 1995 formula.',
        refutation:
          'Searle retained collective recognition/acceptance as vital for sustaining declared status functions.',
      },
    },
  },
  {
    id: 'soc-139',
    number: 139,
    tier: 'Expert',
    subfield: 'Collective Agency & Group Minds',
    topic: 'List & Pettit: Impossibility Theorem for Judgment Aggregation',
    sourceAnchor: 'Christian List & Philip Pettit, Group Agency (2011), Ch. 2',
    stem: 'What formal impossibility result do Christian List and Philip Pettit prove about judgment aggregation in collective decision-making bodies?',
    options: [
      'No aggregation function can simultaneously guarantee Universal Domain, Anonymity, Systematicity, and Collective Rationality across logically connected propositions.',
      'Every majority vote on three independent issues automatically produces logically consistent group verdicts.',
      'Corporations can never legally sign binding contracts under common law.',
      'Individual voters can never hold logically consistent personal beliefs.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Generalizing the doctrinal paradox / discursive dilemma, List and Pettit prove that any aggregator accepting all consistent individual judgment profiles (Universal Domain), treating voters equally (Anonymity), deciding each proposition strictly by votes on that proposition (Systematicity), and yielding consistent group verdicts (Collective Rationality) is mathematically impossible.',
    teachingTakeaway:
      'The discursive dilemma isn’t a fluke anecdote—it’s a formal Arrow-style impossibility theorem forcing real organizations to sacrifice premise-by-premise democracy or neutrality.',
    distractorAnalysis: {
      1: {
        trapName: 'Majority-Optimism Trap',
        whyTempting: 'Simple majority feels natural and fair.',
        refutation:
          'Majority voting is the exact rule that crashes into inconsistency in the discursive dilemma.',
      },
      2: {
        trapName: 'Legal-Incapacity Error',
        whyTempting: 'Groups face rationality paradoxes.',
        refutation:
          'Corporations overcome the theorem precisely by relaxing Systematicity (e.g., adopting premise-based or straw-vote procedures).',
      },
      3: {
        trapName: 'Individual-Irrationality Projection',
        whyTempting: 'Group outcomes are inconsistent.',
        refutation:
          'The shock of the theorem is that *every single individual* can be 100% logically consistent while their majority aggregate is contradictory.',
      },
    },
  },
  {
    id: 'soc-140',
    number: 140,
    tier: 'Expert',
    subfield: 'Social Construction, Kinds & Ideology',
    topic: 'Ásta vs. Haslanger: Contextual Conferral vs. Macro-Structural Kinds',
    sourceAnchor: 'Ásta, Categories We Live By (2018), Chs. 3–4; Sally Haslanger (2012)',
    stem: 'Why does Ásta offer contextual conferralism as a fine-grained alternative (or supplement) to Sally Haslanger’s macro-structural definition of gender and race?',
    options: [
      'Because Ásta denies that social subordination or oppression exists anywhere.',
      'Because Haslanger’s macro-structural definition fixes a person’s gender by stable societal subordination, whereas Ásta’s conferralism explains how a person can actually possess *different* conferred social statuses across changing local contexts (e.g., courtroom vs. family dinner vs. queer community).',
      'Because Haslanger argues gender is determined exclusively by astrological birth charts.',
      'Because Ásta claims language plays no role in social categories.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Chapters 3–4 of *Categories We Live By*, Ásta appreciates Haslanger’s anti-essentialist structuralism yet objects that defining womanhood solely via global macro-subordination struggles to explain how social statuses shift fluidly from room to room—something her context-indexed conferralism ("S has property P in context C") captures directly.',
    teachingTakeaway:
      'Haslanger zooms out to macro-structural hierarchy; Ásta zooms into specific rooms/contexts to explain why your conferred status can flip across settings.',
    distractorAnalysis: {
      0: {
        trapName: 'Oppression-Denial Error',
        whyTempting: 'Ásta critiques Haslanger’s subordination criterion.',
        refutation:
          'Ásta deeply tracks constraints and enablements tied to oppression; she simply locates them context-by-context rather than via one global definition.',
      },
      2: {
        trapName: 'Caricature Fabrication',
        whyTempting: 'None.',
        refutation:
          'Haslanger analyzes structural socio-material hierarchies, not astrology.',
      },
      3: {
        trapName: 'Anti-Discursive Inversion',
        whyTempting: 'None.',
        refutation:
          'Speech acts and judgments are central mechanisms of conferral in Ásta’s account.',
      },
    },
  },
  {
    id: 'soc-141',
    number: 141,
    tier: 'Expert',
    subfield: 'Epistemic Injustice & Silencing',
    topic: 'Hornsby & Langton vs. Maitra/Saul: Mechanics of Illocutionary Disablement',
    sourceAnchor: 'Jennifer Hornsby & Rae Langton (1998); Ishani Maitra (2009); Jennifer Saul (2006)',
    stem: 'In contemporary debates following Langton and Hornsby’s account of illocutionary silencing, what critical refinement does Ishani Maitra (2009) introduce regarding *communicative* vs. *conventional* disablement?',
    options: [
      'Maitra argues that no utterance can ever fail to persuade a listener.',
      'Maitra proves J.L. Austin denied the existence of illocutionary acts.',
      'Maitra argues that many real-world acts of refusal are communicative (Gricean) rather than strictly rule-bound Austinian conventions—so silencing occurs when dominant stereotypes block audiences from *recognizing the speaker’s communicative intention*, not solely by erasing formal conventions.',
      'Maitra concludes that pornography enhances audiences’ sensitivity to refusal.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Maitra ("Silencing Speech", *Canadian Journal of Philosophy*, 2009) distinguishes conventional illocutions (marrying, out-calling in cricket) from *communicative* illocutions (refusing, warning) governed by Gricean recognition of intention. Even when formal conventions don’t disappear, pernicious beliefs can sabotage an audience’s capacity to recognize a speaker’s intended refusal.',
    teachingTakeaway:
      'Refusing isn’t identical to hitting a formal courtroom gavel—Maitra shows silencing can break Gricean *intention-recognition* without destroying formal conventions.',
    distractorAnalysis: {
      0: {
        trapName: 'Persuasion-Guarantee Absurdity',
        whyTempting: 'None.',
        refutation:
          'Maitra develops an alternative *stronger* diagnosis of how communicative silencing works.',
      },
      1: {
        trapName: 'Austin-Inversion Error',
        whyTempting: 'Critiques strict Austinian formalism.',
        refutation:
          'Austin is the very architect of the illocutionary category.',
      },
      3: {
        trapName: 'Moral-Reversal Trap',
        whyTempting: 'None.',
        refutation:
          'Maitra agrees with Langton and Hornsby that pornography can silence; she refines the speech-act mechanism explaining *how*.',
      },
    },
  },
  {
    id: 'soc-142',
    number: 142,
    tier: 'Expert',
    subfield: 'Recognition, Redistribution & Critical Theory',
    topic: 'Jaeggi: Immanent Critique of Forms of Life as Learning Blockages',
    sourceAnchor: 'Rahel Jaeggi, Critique of Forms of Life (2014/2018), Chs. 6–8',
    stem: 'How does fourth-generation critical theorist Rahel Jaeggi justify criticizing whole "forms of life" (against liberal neutrality) without slipping into paternalistic external blueprints?',
    options: [
      'By issuing timeless deductive proofs from Kantian pure reason divorced from history.',
      'By evaluating forms of life immanently as ensembles of problem-solving social practices—diagnosing crises and regressions when an arrangement structurally blocks its own learning capacity to resolve internal contradictions.',
      'By claiming every non-Western cultural practice is inherently irrational.',
      'By banning philosophical reflection on ethics in favor of pure economics.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Building on Hegel and Dewey, Jaeggi treats forms of life as collective problem-solving formations. Critique stays immanent and non-paternalistic by diagnosing *practical contradictions* and *blockages to social learning* (ideological stagnation) from within the historical crisis a form of life generates.',
    teachingTakeaway:
      'Liberal neutrality refuses to judge forms of life at all; Jaeggi judges them pragmatically and immanently by whether they structurally trap their own capacity to learn.',
    distractorAnalysis: {
      0: {
        trapName: 'Pure-A-Priori Misattribution',
        whyTempting: 'Critique needs normative criteria.',
        refutation:
          'Jaeggi expressly rejects detached ahistorical Kantianism in favor of Hegelian-Deweyan immanent learning processes.',
      },
      2: {
        trapName: 'Eurocentric Caricature',
        whyTempting: 'Critiques forms of life.',
        refutation:
          'Jaeggi’s target is modern capitalist, patriarchal, and ecologically self-undermining practices—evaluating learning blockages rather than ranking cultures.',
      },
      3: {
        trapName: 'Anti-Ethical Reduction',
        whyTempting: 'Uses "problem-solving."',
        refutation:
          'Jaeggi widens ethical-political critique beyond narrow moralism rather than abolishing normativity.',
      },
    },
  },
  {
    id: 'soc-143',
    number: 143,
    tier: 'Expert',
    subfield: 'Structural Oppression, Race & Gender',
    topic: 'Young vs. Nussbaum: Forward-Looking Responsibility Without Guilt Paralysis',
    sourceAnchor: 'Iris Marion Young, Responsibility for Justice (2011), Chs. 4–5 (with Martha Nussbaum foreword)',
    stem: 'In *Responsibility for Justice* (and Martha Nussbaum’s critical engagement), how does Iris Marion Young avoid Hannah Arendt’s warning that "where all are guilty, no one is"?',
    options: [
      'By conceding that ordinary consumers bear zero structural responsibility unless they personally own sweatshops.',
      'By declaring that backward-looking guilt and forward-looking political responsibility mean the exact same thing.',
      'By assigning equal moral blame and prison sentences to every citizen of wealthy nations.',
      'By distinguishing *blameworthy guilt* (individualistic, backward-looking) from *shared political responsibility* (forward-looking, collective) and differentiating agents’ concrete duties via power, privilege, interest, and collective ability.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Young adopts Arendt’s separation between *guilt* (which strictly isolates individual wrongdoers for backward-looking blame) and *political responsibility* (which binds participants inside structural processes forward-lookingly). She then prevents vague paralysis via four pragmatic parameters—power, privilege, interest, and collective ability—to prioritize action.',
    teachingTakeaway:
      'Saying "every participant shares responsibility" breeds paralysis only if you confuse *guilt* with *political responsibility* and omit Young’s four action parameters.',
    distractorAnalysis: {
      0: {
        trapName: 'Exoneration Trap',
        whyTempting: 'Rejects personal criminal blame for consumers.',
        refutation:
          'Young insists non-guilty participants *do* bear genuine forward-looking responsibility to organize and reform.',
      },
      1: {
        trapName: 'Guilt-Responsibility Collapse',
        whyTempting: 'Everyday speech blurs the words.',
        refutation:
          'This collapse is the exact target of Arendt and Young’s entire conceptual architecture.',
      },
      2: {
        trapName: 'Equal-Blame Absurdity',
        whyTempting: 'Says responsibility is "shared."',
        refutation:
          'Young’s four parameters differentiate unequal capacities sharply (a garment CEO vs. a minimum-wage shopper).',
      },
    },
  },
  {
    id: 'soc-144',
    number: 144,
    tier: 'Expert',
    subfield: 'Trust, Norms, Conventions & Social Power',
    topic: 'Baier vs. Pettit: Goodwill Vulnerability vs. Trust-Responsiveness',
    sourceAnchor: 'Annette Baier, "Trust and Antitrust" (1986); Philip Pettit, "The Cunning of Trust" (1995)',
    stem: 'How does Philip Pettit’s "cunning of trust" explain why manifestly trusting someone can generate trustworthy conduct even when Annette Baier’s thick prior goodwill is weak or uncertain?',
    options: [
      'Because Pettit shows that displaying overt trust activates the trustee’s natural desire for good opinion and esteem (*trust-responsiveness*), incentivizing them to honor the trust placed in them.',
      'Because Pettit argues trusting someone puts them under immediate hypnotic compulsion.',
      'Because Pettit believes Baier’s model applies exclusively to banking contracts.',
      'Because Pettit denies that human beings care about reputation or others’ opinions.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In "The Cunning of Trust" (*Philosophy & Public Affairs*, 1995), Pettit bridges strategic rationality and moral goodwill: because people care about being well-regarded by others, visibly entrusting someone creates a motivational pull (*trust-responsiveness*) making them more likely to behave reliably than if treated with defensive suspicion.',
    teachingTakeaway:
      'Baier emphasizes relying on the trusted person’s goodwill; Pettit adds the "cunning" feedback loop where the act of trusting itself gives the other person an esteem stake in proving worthy.',
    distractorAnalysis: {
      1: {
        trapName: 'Psychological-Determinism Caricature',
        whyTempting: 'Trust induces reliability.',
        refutation:
          'Pettit models desire for esteem as a rational social motive, never irresistible hypnosis.',
      },
      2: {
        trapName: 'Contract-Domain Reversal',
        whyTempting: 'Contrasts Baier with Hardin.',
        refutation:
          'Baier explicitly contrasts personal trust in intimate/care relations against narrow commercial contracts.',
      },
      3: {
        trapName: 'Reputation-Blindness Inversion',
        whyTempting: 'None.',
        refutation:
          'Concern for others’ good opinion is the central fuel of Pettit’s mechanism.',
      },
    },
  },
  {
    id: 'soc-145',
    number: 145,
    tier: 'Expert',
    subfield: 'Social Ontology & Institutional Facts',
    topic: 'Epstein: Historical & Conjunctive Anchoring Beyond Present Attitudes',
    sourceAnchor: 'Brian Epstein, The Ant Trap (2015), Chs. 6–8',
    stem: 'Why does Brian Epstein argue that the frame principle fixing what makes something valid legal currency or a valid corporate obligation can remain *anchored* even if nearly every living citizen misunderstands the rule?',
    options: [
      'Because anchoring facts for complex institutions can be *conjunctive* and historically rooted—comprising past constitutional enactments, judicial precedents, physical printing technologies, and distributed institutional practices rather than uniform current beliefs.',
      'Because Epstein believes institutional rules are written in divine tablets immune to human history.',
      'Because Epstein asserts citizens hold unconscious telepathic access to ancient statutes.',
      'Because rules of corporations are strictly identical to laws of gravity.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Chapters 6–8 of *The Ant Trap*, Epstein breaks Searlean mentalist uniformity: a social rule’s anchors need not consist in present-day conscious collective acceptance by citizens. Historical enactments, material architectures, and distributed legal practices can conjunctively anchor a frame principle even while laypeople hold false folk theories about how it works.',
    teachingTakeaway:
      'You don’t need 300 million citizens to understand corporate tax law in their heads for the law’s frame principle to remain robustly anchored.',
    distractorAnalysis: {
      1: {
        trapName: 'Theological-Realism Error',
        whyTempting: 'Rules transcend current lay opinion.',
        refutation:
          'Anchors are concrete historical, institutional, and material social facts—not divine decrees.',
      },
      2: {
        trapName: 'Telepathy Fabrication',
        whyTempting: 'None.',
        refutation:
          'Epstein explicitly allows citizens to remain *ignorant* of real anchors rather than telepathically knowing them.',
      },
      3: {
        trapName: 'Natural-Law Collapse',
        whyTempting: 'Anchors operate objectively.',
        refutation:
          'Epstein rigorously distinguishes contingent, historical social frame principles from natural physical laws.',
      },
    },
  },
  {
    id: 'soc-146',
    number: 146,
    tier: 'Expert',
    subfield: 'Collective Agency & Group Minds',
    topic: 'Gilbert vs. Bratman: Non-Moral Directed Obligations in Shared Action',
    sourceAnchor: 'Margaret Gilbert, Joint Commitment (2014), Ch. 5; Michael Bratman, Shared Agency (2014), Ch. 6',
    stem: 'Why does Margaret Gilbert argue that walking together inherently generates non-moral *directed obligations* and standing to rebuke, whereas Michael Bratman denies that shared intention *by itself* creates them?',
    options: [
      'Gilbert believes every shared walk automatically creates a legally enforceable court contract; Bratman denies courts exist.',
      'Bratman believes shared walkers owe each other infinite lifelong loyalty; Gilbert limits obligation to thirty seconds.',
      'Gilbert treats joint commitment as a sui generis normative bond constitutively generating mutual rights to demand performance, whereas Bratman builds shared intention out of individual planning intentions that only acquire directed obligations when supplemented by moral principles like Scanlon’s Fidelity Principle.',
      'Both thinkers completely agree that moral promises are the sole basis of shared walking.',
    ],
    correctIndex: 2,
    correctExplanation:
      'This marks the clearest structural cleavage between Gilbert and Bratman: for Gilbert, *no* joint commitment exists without sui generis directed entitlements to rebuke unilateral abandonment; for Bratman, interlocking personal planning intentions produce shared agency, while moral obligations of reliance/assurance enter through supplementary moral norms (such as Scanlon’s Principle F).',
    teachingTakeaway:
      'Gilbert builds normativity directly *into* shared action’s floor; Bratman constructs shared planning non-normatively and layers moral assurance principles on top.',
    distractorAnalysis: {
      0: {
        trapName: 'Legal-Contract Caricature',
        whyTempting: 'Uses "rights" and "obligations."',
        refutation:
          'Gilbert explicitly calls joint-commitment obligations *non-legal and non-moral* relational obligations.',
      },
      1: {
        trapName: 'Duration Fabrication',
        whyTempting: 'None.',
        refutation:
          'Their disagreement is structural (constitutive vs. supplementary normativity), not temporal.',
      },
      3: {
        trapName: 'False-Consensus Trap',
        whyTempting: 'Both discuss promises and assurances.',
        refutation:
          'Gilbert explicitly distinguishes joint commitment from moral promises, and Bratman separates planning agency from Gilbert’s irreducible bond.',
      },
    },
  },
  {
    id: 'soc-147',
    number: 147,
    tier: 'Expert',
    subfield: 'Social Construction, Kinds & Ideology',
    topic: 'Hacking vs. Khalidi: Boundary of Interactive vs. Indifferent Kinds',
    sourceAnchor: 'Ian Hacking (1999), Ch. 4; Muhammad Ali Khalidi, "Interactive Kinds" (Philosophical Psychology, 2010)',
    stem: 'What philosophical challenge does Muhammad Ali Khalidi raise against Ian Hacking’s sharp division between *interactive* (human/social) kinds and *indifferent* (natural/biological) kinds?',
    options: [
      'Khalidi shows that domesticated animals, selectively bred crops, and viral strains can also undergo "looping" feedback in response to human classification and treatment—so awareness of being classified is not required for looping effects.',
      'Khalidi argues that quarks consciously read physics journals and alter their spin.',
      'Khalidi contends that psychiatric diagnoses have zero impact on human patients.',
      'Khalidi denies that quarks or electrons exist outside human language.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In "Interactive Kinds" (2010), Khalidi argues Hacking overstates the role of conscious self-awareness in looping: when humans classify wolves vs. dogs or label bacteria "resistant," human practices causally alter the classified biological population, producing feedback loops even without self-conscious linguistic uptake by the objects classified.',
    teachingTakeaway:
      'Conscious self-labeling amplifies looping dramatically in humans, yet Khalidi reveals causal classification-feedback also operates across biological kinds.',
    distractorAnalysis: {
      1: {
        trapName: 'Panpsychist Caricature',
        whyTempting: 'Hacking famously says quarks don’t read books.',
        refutation:
          'Khalidi concedes elementary particles like quarks remain non-interactive, focusing instead on intermediate biological and ecological kinds.',
      },
      2: {
        trapName: 'Social-Looping Denial',
        whyTempting: 'Critiques Hacking’s taxonomy.',
        refutation:
          'Khalidi *expands* looping beyond conscious humans rather than denying human looping.',
      },
      3: {
        trapName: 'Radical-Constructionist Leap',
        whyTempting: 'Blurs natural vs. social divide.',
        refutation:
          'Khalidi defends scientific realism while refining the continuum between interactive and indifferent kinds.',
      },
    },
  },
  {
    id: 'soc-148',
    number: 148,
    tier: 'Expert',
    subfield: 'Epistemic Injustice & Silencing',
    topic: 'Pohlhaus: Relational Knowing and Refusal of Marginalized Epistemic Tools',
    sourceAnchor: 'Gaile Pohlhaus Jr., "Relational Knowing and Epistemic Injustice" (Hypatia, 2012)',
    stem: 'How does Gaile Pohlhaus Jr.’s account of "willful hermeneutical ignorance" fundamentally challenge Miranda Fricker’s diagnosis of hermeneutical injustice?',
    options: [
      'Pohlhaus agrees that *nobody* anywhere in society possessed words to name the harm prior to dominant legal reform.',
      'Pohlhaus proposes abolishing all shared languages in favor of isolated private signs.',
      'Pohlhaus claims only physical violence—never conceptual dismissal—counts as an epistemic wrong.',
      'Pohlhaus demonstrates that marginalized communities routinely develop rich interpretive resources inside their own epistemic communities, so the injustice lies in dominant knowers *willfully refusing* to learn or calibrate with those existing non-dominant concepts.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Whereas Fricker’s canonical model treats hermeneutical injustice as a symmetrical collective gap leaving both dominant and subordinated parties conceptless without a culpable perpetrator, Pohlhaus shows marginalized communities create counter-vocabularies (e.g., "microaggressions," "cisnormativity," "racial gaslighting") that dominant knowers actively disregard to preserve comfortable worldviews.',
    teachingTakeaway:
      'Before asking "why didn’t anyone have a word for it?", Pohlhaus asks "who coined the word decades ago, and why did dominant institutions refuse to hear it?"',
    distractorAnalysis: {
      0: {
        trapName: 'Fricker-Collapse Error',
        whyTempting: 'Both analyze hermeneutical injustice.',
        refutation:
          'That symmetrical "nobody had the word" premise is Fricker’s original model, which Pohlhaus explicitly critiques.',
      },
      1: {
        trapName: 'Private-Language Absurdity',
        whyTempting: 'Emphasizes marginalized community vocabularies.',
        refutation:
          'Pohlhaus emphasizes *relational* interdependence—demanding dominant knowers bridge across to shared public intelligibility.',
      },
      2: {
        trapName: 'Epistemic-Denial Error',
        whyTempting: 'None.',
        refutation:
          'Willful hermeneutical ignorance is itself a core epistemic injustice.',
      },
    },
  },
  {
    id: 'soc-149',
    number: 149,
    tier: 'Expert',
    subfield: 'Recognition, Redistribution & Critical Theory',
    topic: 'Fraser vs. Honneth: Moral Psychology vs. Deontological Status',
    sourceAnchor: 'Nancy Fraser & Axel Honneth, Redistribution or Recognition? (2003)',
    stem: 'In the Fraser–Honneth debate, what decisive methodological objection does Axel Honneth raise against Nancy Fraser’s attempt to ground critical theory purely in a deontological principle ("participatory parity") divorced from moral psychology?',
    options: [
      'Honneth argues that detaching justice norms from everyday lived experiences of moral injury and humiliation severs critical theory from any *immanent* anchor in actual social struggles.',
      'Honneth insists that economic inequality should be completely ignored by critical theorists.',
      'Honneth claims participatory parity literally requires banning democratic voting.',
      'Honneth argues that psychological hurt feelings should override all constitutional laws.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Honneth objects that Fraser’s neo-Kantian deontological move—identifying injustices from the outside via an abstract peer-parity standard—loses Left-Hegelian *immanence*: critical theory needs a phenomenology of suffered disrespect to detect pre-political injustices (like hidden emotional care exploitation or workplace indignity) not yet formalized into political demands.',
    teachingTakeaway:
      'Fraser fears feelings breed identity reification; Honneth fears purely procedural parity misses silent injustices before victims organize into political movements.',
    distractorAnalysis: {
      1: {
        trapName: 'Economy-Blindness Caricature',
        whyTempting: 'Fraser accuses Honneth of "recognition monism."',
        refutation:
          'Honneth integrates material redistribution as an institutional expression of legal rights and social solidarity esteem.',
      },
      2: {
        trapName: 'Anti-Democratic Absurdity',
        whyTempting: 'None.',
        refutation:
          'Honneth deeply defends democratic participation (*Freedom’s Right*, 2011).',
      },
      3: {
        trapName: 'Whim-Sovereignty Caricature',
        whyTempting: 'Honneth uses psychological terminology (confidence, respect, esteem).',
        refutation:
          'Honneth grounds recognition in *justifiable normative expectations*, never arbitrary personal whims.',
      },
    },
  },
  {
    id: 'soc-150',
    number: 150,
    tier: 'Expert',
    subfield: 'Trust, Norms, Conventions & Social Power',
    topic: 'Lukes vs. Foucault: Real Interests Counterfactual vs. Subject Constitution',
    sourceAnchor: 'Steven Lukes, Power: A Radical View (2nd ed., 2005), Ch. 2',
    stem: 'Why does Steven Lukes (in the expanded 2005 edition of *Power: A Radical View*) reject the ultra-Foucauldian thesis that power entirely constitutes subjects with no "real interests" benchmark outside power?',
    options: [
      'Because Lukes endorses rational-choice egoism where individuals’ immediate consumer purchases always represent their true flourishing.',
      'Because Lukes denies that advertising or media ever shape human preferences.',
      'Because without some counterfactual reference to what autonomous agents would choose under conditions of freer deliberation and information, critical theory loses any normative ground to distinguish *emancipation* from merely trading one regime of domination for another.',
      'Because Foucault held that sovereign kings still possess absolute medieval authority.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In his 2005 reassessment of Foucault, Lukes warns that if *every* human desire, belief, and criterion of rationality is wholly manufactured by power without remainder, we lose the analytical distinction between manipulative domination and autonomous agency—rendering "liberation" normatively unintelligible.',
    teachingTakeaway:
      'Lukes’s third face needs counterfactual "real interests" so we can say propaganda warped your desires; remove that anchor entirely, and critique collapses into mere description of rival power shifts.',
    distractorAnalysis: {
      0: {
        trapName: 'Revealed-Preference Confusion',
        whyTempting: 'Uses "interests."',
        refutation:
          'That revealed-preference view belongs to Robert Dahl’s *first* dimension—the exact assumption Lukes attacks.',
      },
      1: {
        trapName: 'Third-Face Inversion',
        whyTempting: 'Critiques Foucault’s extreme subjectivism.',
        refutation:
          'Shaping preferences via culture and media is the very heart of Lukes’s own third dimension.',
      },
      3: {
        trapName: 'Foucault-Reversal Error',
        whyTempting: 'Mentions Foucault.',
        refutation:
          'Foucault famously urged philosophers to "cut off the king’s head" in political theory.',
      },
    },
  },
];
