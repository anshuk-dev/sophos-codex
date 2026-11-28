import type { ExamQuestion } from '../../../types/philosophy.ts';

export const SOCIAL_QUESTIONS_PART_2: ExamQuestion[] = [
  // =========================================================================
  // SET IV: Q151–Q200 (9 Basic, 13 Intermediate, 15 Advanced, 13 Expert)
  // =========================================================================
  {
    id: 'soc-151',
    number: 151,
    tier: 'Basic',
    subfield: 'Structural Oppression, Race & Gender',
    topic: 'bell hooks: White Supremacist Capitalist Patriarchy',
    sourceAnchor: 'bell hooks, Feminist Theory: From Margin to Center (1984); Outlaw Culture (1994)',
    stem: 'Why does bell hooks frequently pair the phrase "white supremacist capitalist patriarchy" instead of speaking only of "patriarchy"?',
    options: [
      'Because she denies that sexism harms women in everyday family life.',
      'Because she argues capitalism automatically eliminates racial hierarchy everywhere.',
      'Because she contends that only upper-class individuals participate in society.',
      'Because gender domination operates inside an interlocking system alongside racial hierarchy and economic class exploitation, so isolating gender erases the realities of poor and non-white women.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In *Feminist Theory: From Margin to Center* and *Outlaw Culture*, hooks insists that racial supremacy, capitalist class exploitation, and patriarchy are mutually reinforcing systems; treating gender in isolation reflects the narrow standpoint of affluent white women and distorts liberation politics.',
    teachingTakeaway:
      'Remember hooks’s four-word compound as an analytical reminder: never pull gender out of race and class when diagnosing real-world subordination.',
    distractorAnalysis: {
      0: {
        trapName: 'Patriarchy-Denial Caricature',
        whyTempting: 'Critiques single-axis feminism.',
        refutation:
          'Patriarchy remains an explicit named pillar of hooks’s compound framework.',
      },
      1: {
        trapName: 'Market-Neutrality Mirage',
        whyTempting: 'Mentions capitalism.',
        refutation:
          'hooks explicitly links capitalist exploitation to the reproduction of racial and gendered hierarchies.',
      },
      2: {
        trapName: 'Elite-Focus Inversion',
        whyTempting: 'Critiques affluent feminism.',
        refutation:
          'hooks expressly centers working-class and Black women at the margin.',
      },
    },
  },
  {
    id: 'soc-152',
    number: 152,
    tier: 'Basic',
    subfield: 'Structural Oppression, Race & Gender',
    topic: 'Beauvoir: Woman as "The Other" (Immanence vs. Transcendence)',
    sourceAnchor: 'Simone de Beauvoir, The Second Sex (1949), Introduction',
    stem: 'What does Simone de Beauvoir mean in *The Second Sex* by arguing that patriarchal society constructs man as "the Subject" and woman as "the Other"?',
    options: [
      'Only women experience existential freedom while men live as determined machines.',
      'Beauvoir argues biological reproduction permanently makes political equality impossible.',
      'Men are positioned as the default universal standard of free humanity (*transcendence*), whereas woman is defined negatively and relationally relative to man and confined to repetitive maintenance (*immanence*).',
      'Women literally possess fewer human chromosomes than men.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In the Introduction to *The Second Sex*, Beauvoir adapts existentialist phenomenology to gender: humanity is culturally equated with male subjectivity ("he is the Subject, he is the Absolute—she is the Other"), assigning women to dependent, repetitive immanence rather than open-ended transcendence.',
    teachingTakeaway:
      'In patriarchal grammar, men appear as "neutral humans" while women appear as a marked, relational deviation—precisely what Beauvoir exposes as historical construction.',
    distractorAnalysis: {
      0: {
        trapName: 'Freedom-Inversion Error',
        whyTempting: 'Both existentialists analyze freedom.',
        refutation:
          'Beauvoir argues both men and women possess ontological freedom, yet patriarchal institutions systematically block women’s transcendence.',
      },
      1: {
        trapName: 'Biological-Fatalism Trap',
        whyTempting: 'Beauvoir discusses bodily facts.',
        refutation:
          'Her famous thesis "One is not born, but rather becomes, a woman" directly rejects biological fatalism.',
      },
      3: {
        trapName: 'Genetic Fabrication',
        whyTempting: 'None.',
        refutation:
          'Beauvoir analyzes cultural-historical hierarchy, not chromosomal deficits.',
      },
    },
  },
  {
    id: 'soc-153',
    number: 153,
    tier: 'Basic',
    subfield: 'Recognition, Redistribution & Critical Theory',
    topic: 'Hegel: The Paradox of Coerced Lordship and Recognition',
    sourceAnchor: 'G.W.F. Hegel, Phenomenology of Spirit (1807), §§178–196',
    stem: 'In Hegel’s foundational Lordship and Bondage ("Master–Slave") dialectic, why does forcing another person into abject submission fail to satisfy the Master’s desire for genuine recognition?',
    options: [
      'Because slaves automatically possess superior legal property titles under Roman law.',
      'Because Hegel argues humans have no social desire for recognition at all.',
      'Because physical labor is mathematically impossible without steam engines.',
      'Because forced deference from someone reduced to a subjugated tool carries no independent normative authority; authentic recognition can come only from another genuinely free equal.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Hegel shows the tragic self-contradiction at the root of domination: the Master seeks validation from another free consciousness, yet by defeating and enslaving the other, the Master degrades the only witness capable of conferring worthy recognition—leaving coerced praise empty.',
    teachingTakeaway:
      'Recognition cannot be extracted at gunpoint: the moment you crush someone’s freedom, their praise stops counting as genuine affirmation.',
    distractorAnalysis: {
      0: {
        trapName: 'Legalistic Anachronism',
        whyTempting: 'Mentions Roman law.',
        refutation:
          'Hegel’s dialectic operates at the structural-phenomenological level of self-consciousness, not statutory property codes.',
      },
      1: {
        trapName: 'Anti-Recognition Reversal',
        whyTempting: 'None.',
        refutation:
          'Mutual recognition is the exact engine of Hegel’s entire *Phenomenology* social turn.',
      },
      2: {
        trapName: 'Industrial Red Herring',
        whyTempting: 'Bondsman transforms nature through work.',
        refutation:
          'The slave’s formative labor empowers self-consciousness *precisely without* requiring industrial machinery.',
      },
    },
  },
  {
    id: 'soc-154',
    number: 154,
    tier: 'Basic',
    subfield: 'Social Construction, Kinds & Ideology',
    topic: 'Berger & Luckmann: Three Moments of Social Construction',
    sourceAnchor: 'Peter Berger & Thomas Luckmann, The Social Construction of Reality (1966), Part II',
    stem: 'Which three dialectical moments summarize Peter Berger and Thomas Luckmann’s account of how humanly invented practices harden into seemingly objective social reality?',
    options: [
      'Mutation, natural selection, and speciation',
      'Externalization (humans create social practices), objectivation (practices confront creators as external facts), and internalization (newcomers absorb them via socialization)',
      'Sensation, reflection, and deductive inference',
      'Legislation, judicial appeal, and constitutional amendment',
    ],
    correctIndex: 1,
    correctExplanation:
      'Berger and Luckmann formulate the classic sociological motto: "Society is a human product [externalization]. Society is an objective reality [objectivation]. Man is a social product [internalization]." Reification occurs when actors forget that the objectivated institution was ever externally made.',
    teachingTakeaway:
      'Humans build habits (externalization), habits look like stone walls (objectivation), and children grow up inside them thinking the walls are eternal (internalization).',
    distractorAnalysis: {
      0: {
        trapName: 'Evolutionary-Biology Swap',
        whyTempting: 'Describes long-run development.',
        refutation:
          'Darwinian speciation belongs to evolutionary biology, not phenomenological sociology of knowledge.',
      },
      2: {
        trapName: 'Lockean-Epistemology Swap',
        whyTempting: 'Philosophical triad.',
        refutation:
          'Sensation and reflection belong to John Locke’s individual empiricism, not Berger & Luckmann’s social dialectic.',
      },
      3: {
        trapName: 'Formal-Legal Narrowing',
        whyTempting: 'Laws objectify norms.',
        refutation:
          'Berger and Luckmann trace everyday kinship, language, and roles long before formal courts.',
      },
    },
  },
  {
    id: 'soc-155',
    number: 155,
    tier: 'Basic',
    subfield: 'Social Ontology & Institutional Facts',
    topic: 'Anscombe: Original Account of "Brute Facts" Relative to Context',
    sourceAnchor: 'G.E.M. Anscombe, "On Brute Facts" (Analysis, 1958)',
    stem: 'In G.E.M. Anscombe’s seminal 1958 paper "On Brute Facts" (which inspired John Searle), why does delivering a bag of potatoes at someone’s door not count *automatically* as creating a financial debt?',
    options: [
      'Because physical delivery is a "brute fact" relative to the institutional description "owing money," which requires an explicit surrounding commercial institution of buying, billing, and payment.',
      'Because Anscombe denies that physical potatoes exist outside human minds.',
      'Because agricultural produce can never be bought or sold under English common law.',
      'Because "owing money" is strictly identical to chemical starch molecules.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Anscombe introduced the exact term "brute facts" in 1958 to dissolve Humean Is–Ought puzzles: physical acts (leaving potatoes at a door, handing over slips of paper) stand as brute relative to institutional facts ("A owes the grocer money"), which require an encompassing background institution.',
    teachingTakeaway:
      'Before Searle popularized "brute vs. institutional," Anscombe used a grocer’s potato delivery to show that physical events need institutional backgrounds to generate debts.',
    distractorAnalysis: {
      1: {
        trapName: 'Idealism Caricature',
        whyTempting: 'Questions naive empiricism.',
        refutation:
          'Anscombe affirms physical deliveries are real; they just aren’t *self-interpreting* institutional debts.',
      },
      2: {
        trapName: 'Legal Fabrication',
        whyTempting: 'None.',
        refutation:
          'The whole example analyzes routine grocery commerce.',
      },
      3: {
        trapName: 'Physicalist Reduction',
        whyTempting: 'Opposite of Anscombe’s thesis.',
        refutation:
          'Anscombe proves institutional facts cannot reduce to physical chemistry.',
      },
    },
  },
  {
    id: 'soc-156',
    number: 156,
    tier: 'Basic',
    subfield: 'Collective Agency & Group Minds',
    topic: 'Bratman: Mutual Responsiveness in Shared Cooperative Activity',
    sourceAnchor: 'Michael Bratman, Faces of Intention (1999), Ch. 5; Shared Agency (2014)',
    stem: 'Suppose two housepainters accidentally paint opposite halves of the same wall identically while each ignores the other and refuses to adjust if the other changes brush strokes. Why does Michael Bratman say they lack "shared cooperative activity"?',
    options: [
      'Because painters must always belong to the same biological family.',
      'Because Bratman requires participants to sign a legally notarized corporate charter.',
      'Because painting a wall can never count as an intentional human action.',
      'Because shared cooperative activity requires *mutual responsiveness*—each agent tracking and adjusting subplans and actions in response to the other’s moves.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In Bratman’s analysis of Shared Cooperative Activity (SCA), two strangers painting near one another without caring about or adapting to each other lack mutual responsiveness in intention and action—one of Bratman’s defining conditions separating genuine cooperation from accidental parallel behavior.',
    teachingTakeaway:
      'Cooperating means steering around and adapting to your partner’s moves—not running on parallel tracks blind to each other.',
    distractorAnalysis: {
      0: {
        trapName: 'Kinship Fabrication',
        whyTempting: 'None.',
        refutation:
          'Strangers routinely engage in Bratmanian shared agency.',
      },
      1: {
        trapName: 'Contractual Overreach',
        whyTempting: 'Focuses on "commitment."',
        refutation:
          'Bratman analyzes informal everyday actions like painting houses or singing duets.',
      },
      2: {
        trapName: 'Action-Denial Error',
        whyTempting: 'None.',
        refutation:
          'Each individual acts intentionally; what’s missing is *shared* cooperative agency.',
      },
    },
  },
  {
    id: 'soc-157',
    number: 157,
    tier: 'Basic',
    subfield: 'Epistemic Injustice & Silencing',
    topic: 'Fricker: Systematic vs. Incidental Testimonial Injustice',
    sourceAnchor: 'Miranda Fricker, Epistemic Injustice (2007), Ch. 1',
    stem: 'According to Miranda Fricker, what distinguishes the "central case" of *systematic* testimonial injustice from an *incidental* testimonial injustice?',
    options: [
      'Systematic testimonial injustice occurs only in mathematical journals.',
      'Incidental testimonial injustice always causes lifelong physical imprisonment.',
      'Systematic testimonial injustice is driven by "tracker prejudices" that follow the speaker’s social identity across multiple spheres (law, employment, politics, healthcare), whereas incidental injustice rests on localized prejudice (e.g., bias against a niche academic conference subdiscipline).',
      'Systematic testimonial injustice means giving someone too *much* credibility.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Fricker distinguishes localized *incidental* prejudice (like a hiring panel biased against researchers using a quirky statistical method) from *systematic* testimonial injustice driven by "tracker prejudices" (race, gender, class) that trail individuals persistently across every major institutional sphere.',
    teachingTakeaway:
      'A niche methodological sneer hurts once (*incidental*); racial or gender prejudice tracks you into hospitals, courts, banks, and classrooms alike (*systematic*).',
    distractorAnalysis: {
      0: {
        trapName: 'Academic-Domain Restriction',
        whyTempting: 'Fricker uses academic examples for *incidental* cases.',
        refutation:
          'It is the *incidental* example (a niche method prejudice) that lives mainly in specialized circles; *systematic* cases permeate broad society.',
      },
      1: {
        trapName: 'Severity-Reversal Error',
        whyTempting: 'Mixes up the pair.',
        refutation:
          'Systematic injustice is structurally far deeper and more pervasive than incidental bias.',
      },
      3: {
        trapName: 'Credibility-Excess Confusion',
        whyTempting: 'Both appear in Chapter 1.',
        refutation:
          'Testimonial injustice is defined by *credibility deficit*, whether systematic or incidental.',
      },
    },
  },
  {
    id: 'soc-158',
    number: 158,
    tier: 'Basic',
    subfield: 'Trust, Norms, Conventions & Social Power',
    topic: 'Weber: Power (*Macht*) vs. Authority/Domination (*Herrschaft*)',
    sourceAnchor: 'Max Weber, Economy and Society (1922), Part I, Ch. 1 §16',
    stem: 'How does Max Weber distinguish *Macht* (power) from *Herrschaft* (domination/authority) in sociological theory?',
    options: [
      'Weber uses both words identically to mean physical muscle strength.',
      'Herrschaft applies only to ancient Greek city-states, whereas Macht applies only to modern banks.',
      'Weber argues Macht requires universal democratic elections whereas Herrschaft forbids them.',
      'Macht is the general probability of carrying out one’s will even against resistance, whereas Herrschaft is the probability that a specific command will be obeyed by a given group as binding authority.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In *Economy and Society* (§16), Weber defines *Macht* (power) broadly as "amorphous" ability to impose one’s will regardless of basis, and *Herrschaft* (domination/authority) more narrowly as structured command-obedience relations stabilized by beliefs in legitimacy.',
    teachingTakeaway:
      'Raw power (*Macht*) forces compliance despite resistance; authority/domination (*Herrschaft*) commands obedience because subjects recognize the order as binding.',
    distractorAnalysis: {
      0: {
        trapName: 'Muscle-Power Collapse',
        whyTempting: 'Both involve getting one’s way.',
        refutation:
          'Weber explicitly separates amorphous *Macht* from structured, legitimacy-backed *Herrschaft*.',
      },
      1: {
        trapName: 'Historical-Epoch Fabrication',
        whyTempting: 'Weber discusses ancient and modern states.',
        refutation:
          'Both concepts are general sociological categories applicable across epochs.',
      },
      2: {
        trapName: 'Electoral-Criterion Error',
        whyTempting: 'Modern legitimacy involves voting.',
        refutation:
          'Weber analyzes traditional and charismatic *Herrschaft* alongside democratic legal-rational authority.',
      },
    },
  },
  {
    id: 'soc-159',
    number: 159,
    tier: 'Basic',
    subfield: 'Structural Oppression, Race & Gender',
    topic: 'W.E.B. Du Bois: Double Consciousness & The Veil',
    sourceAnchor: 'W.E.B. Du Bois, The Souls of Black Folk (1903), Ch. 1',
    stem: 'What internal psychic and epistemic condition does W.E.B. Du Bois diagnose as "double consciousness" behind the color-line Veil?',
    options: [
      'A clinical neurological split between left and right cerebral hemispheres.',
      'The peculiar sensation of always looking at oneself through the contemptuous eyes of a white supremacist world—measuring one’s soul by the tape of a society that looks on in amused contempt and pity.',
      'Fluent bilingualism between English and classical Latin.',
      'Complete amnesia regarding one’s own cultural and historical heritage.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Chapter 1 of *The Souls of Black Folk* (1903), Du Bois characterizes double consciousness as "two souls, two thoughts, two unreconciled strivings" forced upon Black Americans behind the Veil: simultaneously experiencing oneself from within and monitoring oneself through a hostile white gaze—yet also conferring "second-sight" critique.',
    teachingTakeaway:
      'Du Bois’s "double consciousness" anticipates both standpoint epistemology and Fanon: subordination forces the oppressed to carry the oppressor’s measuring tape inside consciousness.',
    distractorAnalysis: {
      0: {
        trapName: 'Neurological-Literalism Trap',
        whyTempting: 'Uses "double consciousness."',
        refutation:
          'Du Bois describes a social-phenomenological split caused by racial oppression, not corpus callosum surgery.',
      },
      2: {
        trapName: 'Linguistic Reduction',
        whyTempting: 'Du Bois quotes European and African spirituals.',
        refutation:
          'Double consciousness concerns conflicting racial-national identities ("an American, a Negro"), not grammar.',
      },
      3: {
        trapName: 'Amnesia Inversion',
        whyTempting: 'None.',
        refutation:
          'Du Bois explicitly preserves Black memory and "second-sight" spiritual strivings.',
      },
    },
  },
  {
    id: 'soc-160',
    number: 160,
    tier: 'Intermediate',
    subfield: 'Social Ontology & Institutional Facts',
    topic: 'Thomasson: Realism About Mind-Dependent Social Artifacts',
    sourceAnchor: 'Amie Thomasson, "Realism and Human Kinds" (Philosophy and Phenomenological Research, 2003)',
    stem: 'Why does Amie Thomasson argue that admitting dollar bills, marriages, and universities are "mind-dependent" does NOT make them unreal fictions or second-class entities?',
    options: [
      'Because mind-dependence only matters for fictional wizards, never legal facts.',
      'Because social artifacts have physical mass equal to stars.',
      'Because "independence from all minds" is the right test for *natural* kinds, whereas social kinds are genuinely real *in virtue of* meeting their collectively established institutional application conditions and exercising real causal-normative powers.',
      'Because Thomasson insists currency existed naturally before human evolution.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Thomasson critiques the standard realist dogma equating "real" with "completely mind-independent." Once we abandon that bias, institutional objects like laws, debts, and borders are completely real—their existence conditions are mind-dependent, yet whether *your* bill is counterfeit or *your* debt is due is an objective truth outside your private whim.',
    teachingTakeaway:
      'Mind-dependent isn’t "imaginary": a $100 fine depends on human institutions yet still objectively empties your real bank account.',
    distractorAnalysis: {
      0: {
        trapName: 'Circular Dismissal',
        whyTempting: 'Separates fiction from law.',
        refutation:
          'Thomasson explains *why* legal institutions differ ontologically from fictional wizards rather than merely asserting it.',
      },
      1: {
        trapName: 'Physical-Mass Absurdity',
        whyTempting: 'None.',
        refutation:
          'Social kinds aren’t defined by cosmic mass.',
      },
      3: {
        trapName: 'Pre-Human-Money Fallacy',
        whyTempting: 'None.',
        refutation:
          'Thomasson fully affirms social objects depend historically on human practices.',
      },
    },
  },
  {
    id: 'soc-161',
    number: 161,
    tier: 'Intermediate',
    subfield: 'Collective Agency & Group Minds',
    topic: 'Tollefsen: The Intentional Stance Toward Organizations',
    sourceAnchor: 'Deborah Perron Tollefsen, Groups as Agents (2015), Chs. 4–5',
    stem: 'How does Deborah Tollefsen adapt Daniel Dennett’s "intentional stance" to defend attributing real beliefs and intentions to corporations or universities?',
    options: [
      'If treating a collective organization as a rational believer/intender yields reliable, indispensable predictive and explanatory patterns in everyday social life, then the organization legitimately counts as an intentional agent without requiring a biological brain.',
      'By claiming corporations secretly possess conscious biological neurons in their boardrooms.',
      'By reducing all corporate decisions to random coin tosses.',
      'By insisting only individual solitary hermits can hold intentions.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Drawing on Dennett’s interpretivism, Tollefsen argues that intentionality is grounded in explanatory and predictive success from the intentional stance: because we systematically predict, blame, and negotiate with universities or courts as coherent rational systems, their group intentionality is real rather than mere metaphor.',
    teachingTakeaway:
      'Don’t look inside an office building for a giant glowing brain—ask whether adopting the rational *intentional stance* makes corporate behavior uniquely predictable and accountable.',
    distractorAnalysis: {
      1: {
        trapName: 'Biological-Brain Misattribution',
        whyTempting: 'Mental terms sound biological.',
        refutation:
          'Interpretivism explicitly liberates agency from biological brains.',
      },
      2: {
        trapName: 'Randomness Trap',
        whyTempting: 'None.',
        refutation:
          'The intentional stance presupposes *rational coherence*, the exact opposite of random noise.',
      },
      3: {
        trapName: 'Hyper-Individualist Reversal',
        whyTempting: 'Contrast view.',
        refutation:
          'Tollefsen writes *Groups as Agents* specifically to refute solo-agent reductionism.',
      },
    },
  },
  {
    id: 'soc-162',
    number: 162,
    tier: 'Intermediate',
    subfield: 'Social Construction, Kinds & Ideology',
    topic: 'Hacking: Six Grades of Social Constructionism',
    sourceAnchor: 'Ian Hacking, The Social Construction of What? (1999), Ch. 1',
    stem: 'In Ian Hacking’s diagnostic ladder ("historical, ironic, reformist, unmasking, rebellious, revolutionary"), what distinguishes a *rebellious* or *revolutionary* constructionist from an *ironic* or *reformist* one?',
    options: [
      'Reformists deny that human history exists at all.',
      'Revolutionary constructionists claim social kinds are biologically eternal and unchangeable.',
      'Rebellious and revolutionary constructionists hold that X is contingent *and harmful as it stands* and must be actively abolished or transformed, whereas ironic or reformist thinkers view X as presently unavoidable or fixable through modest adjustments.',
      'Unmasking constructionists think X is completely unrelated to social power.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Hacking classifies constructionist arguments along escalating normative intensity: *historical* merely notes contingency; *ironic* realizes we must still live with X for now; *reformist* tweaks X; *unmasking* strips X’s hidden power; while *rebellious* and *revolutionary* insist X is bad and urge active dismantling or transformation.',
    teachingTakeaway:
      'Saying "X is socially constructed" doesn’t automatically specify your politics—Hacking’s six grades separate mild historical irony from revolutionary abolition.',
    distractorAnalysis: {
      0: {
        trapName: 'Ahistorical Caricature',
        whyTempting: 'Contrasts with "historical" grade.',
        refutation:
          'Reformist constructionism presupposes contingency in history while preferring gradual improvement over total abolition.',
      },
      1: {
        trapName: 'Essentialist Reversal',
        whyTempting: 'None.',
        refutation:
          'Revolutionary constructionists emphasize *radical changeability*, the antithesis of biological fatalism.',
      },
      3: {
        trapName: 'Unmasking Inversion',
        whyTempting: 'Misreads "unmasking."',
        refutation:
          'Following Karl Mannheim, unmasking specifically exposes the hidden extra-theoretical power functions behind a concept.',
      },
    },
  },
  {
    id: 'soc-163',
    number: 163,
    tier: 'Intermediate',
    subfield: 'Epistemic Injustice & Silencing',
    topic: 'Stanley: Undermining Propaganda Using Democratic Ideals',
    sourceAnchor: 'Jason Stanley, How Propaganda Works (2015), Ch. 2',
    stem: 'How does Jason Stanley characterize "undermining propaganda" as distinct from benign civic rhetoric?',
    options: [
      'It is any loud political speech broadcast on public radio.',
      'It consists exclusively of blatant, easily disprovable factual lies about weather patterns.',
      'It relies solely on banning political opposition through armed censorship.',
      'It appeals explicitly to a cherished political or moral ideal (such as "freedom," "meritocracy," or "law and order") in a way that actually *erodes* that very ideal.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In Chapter 2 of *How Propaganda Works*, Stanley contrasts *supporting propaganda* (which mobilizes emotions for an ideal) with *undermining propaganda*, a contribution to public discourse presented as embodying a democratic ideal—like "protecting election integrity" or "colorblind equality"—that in fact subverts the very ideal it invokes.',
    teachingTakeaway:
      'Modern political propaganda rarely announces "down with fairness!"—it hijacks fairness vocabulary to hollow out fairness from the inside.',
    distractorAnalysis: {
      0: {
        trapName: 'Medium-Overgeneralization Error',
        whyTempting: 'Propaganda uses mass media.',
        refutation:
          'Stanley defines propaganda structurally by its ideal-eroding epistemic/political mechanism, not broadcast volume.',
      },
      1: {
        trapName: 'Mere-Falsehood Reduction',
        whyTempting: 'Propaganda often spreads falsehoods.',
        refutation:
          'Stanley insists propaganda can consist of literally *true* statements selectively framed via flawed ideologies.',
      },
      2: {
        trapName: 'Censorship Collapse',
        whyTempting: 'Authoritarian regimes combine both.',
        refutation:
          'Stanley focuses specifically on how propaganda thrives inside nominally free liberal democracies without overt censorship.',
      },
    },
  },
  {
    id: 'soc-164',
    number: 164,
    tier: 'Intermediate',
    subfield: 'Recognition, Redistribution & Critical Theory',
    topic: 'Fraser: Three-Dimensional Justice (Redistribution, Recognition, Representation)',
    sourceAnchor: 'Nancy Fraser, Scales of Justice (2008), Ch. 2',
    stem: 'In *Scales of Justice* (2008), what third dimension does Nancy Fraser add to her earlier two-dimensional framework of economic redistribution and cultural recognition?',
    options: [
      'Aesthetic taste in classical music',
      'Political *representation*—addressing who is included in the political community and whose decision rules frame how redistribution and recognition disputes get adjudicated',
      'Individual dietary nutrition preferences',
      'Neurobiological brain scans of empathy',
    ],
    correctIndex: 1,
    correctExplanation:
      'Expanding her *Redistribution or Recognition?* dualism to address globalization, Fraser adds the explicitly political dimension of *representation*: besides class maldistribution and status misrecognition, justice demands fair political voice and boundary-framing so marginalized groups are not excluded from the "who" of justice.',
    teachingTakeaway:
      'Remember Fraser’s "three Rs" of justice: *Redistribution* (economic class), *Recognition* (cultural status), and *Representation* (political voice and borders).',
    distractorAnalysis: {
      0: {
        trapName: 'Aesthetic Red Herring',
        whyTempting: 'Bourdieu connects class to taste.',
        refutation:
          'Fraser’s third dimension is strictly institutional political *representation*, not art criticism.',
      },
      2: {
        trapName: 'Irrelevant Lifestyle Trap',
        whyTempting: 'None.',
        refutation:
          'Diet is outside Fraser’s institutional taxonomy.',
      },
      3: {
        trapName: 'Neuro-Reductionist Trap',
        whyTempting: 'None.',
        refutation:
          'Fraser analyzes macro-institutional governance, not neuroscience.',
      },
    },
  },
  {
    id: 'soc-165',
    number: 165,
    tier: 'Intermediate',
    subfield: 'Recognition, Redistribution & Critical Theory',
    topic: 'Adorno & Horkheimer: The Culture Industry & Pseudo-Individualization',
    sourceAnchor: 'Theodor Adorno & Max Horkheimer, Dialectic of Enlightenment (1944/1947)',
    stem: 'Why do Theodor Adorno and Max Horkheimer criticize mass commercial entertainment as a "Culture Industry" producing "pseudo-individualization"?',
    options: [
      'Because they disdain every artistic pleasure and demand total silence in society.',
      'Because standardized industrial formulas package trivial surface variations (like slightly different film endings or pop hooks) as "free personal taste," training consumers into passive conformity.',
      'Because they want state bureaucrats to censor all modern novels.',
      'Because mass media eliminated factory labor completely in the twentieth century.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Adorno and Horkheimer coin "Culture Industry" to argue that late-capitalist mass entertainment applies factory standardization to leisure while disguising uniformity behind minor stylistic tweaks ("pseudo-individualization"), dulling the critical distance needed for radical social critique.',
    teachingTakeaway:
      'Fifty superficially different streaming genres built on identical formulas let audiences feel like unique rebels while buying prefabricated compliance.',
    distractorAnalysis: {
      0: {
        trapName: 'Puritanical Caricature',
        whyTempting: 'Adorno famously disliked commercial jazz and Hollywood tropes.',
        refutation:
          'Adorno championed demanding modernist art (Schoenberg, Beckett) precisely for preserving critical autonomy, not ascetic silence.',
      },
      2: {
        trapName: 'State-Censorship Misattribution',
        whyTempting: 'Critiques capitalist markets.',
        refutation:
          'Frankfurt School critical theory opposed Stalinist state censorship just as fiercely as commercial commodification.',
      },
      3: {
        trapName: 'Post-Work Illusion',
        whyTempting: 'None.',
        refutation:
          'They explicitly describe leisure as an extension and recuperation loop serving monotonous industrial labor.',
      },
    },
  },
  {
    id: 'soc-166',
    number: 166,
    tier: 'Intermediate',
    subfield: 'Structural Oppression, Race & Gender',
    topic: 'Crenshaw: Legal Erasure via Single-Axis Frameworks',
    sourceAnchor: 'Kimberlé Crenshaw, "Demarginalizing the Intersection of Race and Sex" (1989)',
    stem: 'In Kimberlé Crenshaw’s landmark 1989 analysis of *DeGraffenreid v. General Motors*, how did single-axis antidiscrimination law erase Black women’s claims?',
    options: [
      'By ruling that General Motors could fire Black women because white women worked in front-office clerical jobs and Black men worked on the factory floor—treating Black women’s compound claim as neither pure race nor pure sex discrimination.',
      'By awarding double punitive damages automatically to every plaintiff.',
      'By declaring all federal civil rights statutes unconstitutional in 1989.',
      'By defining intersectionality as a purely mathematical geometry theorem.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *DeGraffenreid*, GM had hired zero Black women before 1964, then laid off junior hires by seniority. The court dismissed Black women’s claim because white women were hired earlier (defeating "sex" proof) and Black men were hired on factory lines (defeating "race" proof)—illustrating Crenshaw’s *intersection* traffic-collision metaphor.',
    teachingTakeaway:
      'When courts ask only "were white women hired?" OR "were Black men hired?", Black women standing at the intersection fall right through the legal cracks.',
    distractorAnalysis: {
      1: {
        trapName: 'Overcompensation Inversion',
        whyTempting: 'None.',
        refutation:
          'The court denied standing altogether, awarding zero relief.',
      },
      2: {
        trapName: 'Constitutional Fabrication',
        whyTempting: 'Involves legal doctrine.',
        refutation:
          'The court narrowly interpreted Title VII categories without striking down civil rights laws.',
      },
      3: {
        trapName: 'Literal-Geometry Trap',
        whyTempting: 'Uses "intersection."',
        refutation:
          'Crenshaw’s intersection is a road-junction metaphor for compounded structural vulnerability.',
      },
    },
  },
  {
    id: 'soc-167',
    number: 167,
    tier: 'Intermediate',
    subfield: 'Structural Oppression, Race & Gender',
    topic: 'Appiah: Scripted Collective Identities vs. Individual Autonomy',
    sourceAnchor: 'Kwame Anthony Appiah, The Ethics of Identity (2005), Ch. 3',
    stem: 'What tension does Kwame Anthony Appiah identify in "scripted" racial, gender, or cultural identities within multicultural recognition politics?',
    options: [
      'Collective identities provide essential narrative resources for meaning, yet rigid authenticity norms can degenerate into new forms of tyranny policing how group members ought to dress, vote, or love.',
      'Collective identities exist only inside theater scripts printed in London.',
      'Appiah argues all cultural identities must be legally outlawed by democratic states.',
      'Appiah believes individual autonomy works identically without any social language or history.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Building on Taylor and Hacking, Appiah argues that social identities come with collective *life-scripts*. While liberating movements replace demeaning scripts with proud ones, Appiah warns that rigid group orthodoxy can replace external exclusion with internal "authentic identity" coercion.',
    teachingTakeaway:
      'Recognition rescues stigmatized identities from contempt—but Appiah warns not to trade a racist cage for a rigid "true group member" script.',
    distractorAnalysis: {
      1: {
        trapName: 'Theatrical Literalism',
        whyTempting: 'Plays on "script."',
        refutation:
          'Appiah’s "scripts" are shared social narratives and expectations guiding lived choices.',
      },
      2: {
        trapName: 'Jacobin-Eliminativism Caricature',
        whyTempting: 'Appiah values cosmopolitan individuality.',
        refutation:
          'Appiah defends "rooted cosmopolitanism" that values cultural identities while opposing coercive policing.',
      },
      3: {
        trapName: 'Atomist Misreading',
        whyTempting: 'Critiques communitarian pressure.',
        refutation:
          'Appiah explicitly acknowledges we construct selfhood using culturally available vocabularies and scripts.',
      },
    },
  },
  {
    id: 'soc-168',
    number: 168,
    tier: 'Intermediate',
    subfield: 'Trust, Norms, Conventions & Social Power',
    topic: 'Weber: Three Ideal Types of Legitimate Authority',
    sourceAnchor: 'Max Weber, Economy and Society (1922), Part I, Ch. 3',
    stem: 'Which three pure ("ideal-typical") bases of legitimate domination (*Herrschaft*) does Max Weber classify?',
    options: [
      'Military conquest, economic monopoly, and meteorological luck',
      'Traditional (sanctity of immemorial custom), Charismatic (devotion to extraordinary personal grace/heroism), and Legal-Rational (belief in formally enacted impersonal rules)',
      'Monarchy, oligarchy, and direct Athenian lot-drawing',
      'Empirical expectation, normative expectation, and pluralistic ignorance',
    ],
    correctIndex: 1,
    correctExplanation:
      'Weber’s famous tripartite typology classifies authority claims by what grounds subjects’ belief in legitimacy: ancient inherited custom (*traditional*), exceptional personal magnetism (*charismatic*), or procedurally enacted office-bound statutes (*legal-rational* bureaucracy).',
    teachingTakeaway:
      'Ask *why* people obey an authority: "Because it’s always been sacred" (Traditional), "Because *this leader* is extraordinary" (Charismatic), or "Because the rulebook empowers this office" (Legal-Rational).',
    distractorAnalysis: {
      0: {
        trapName: 'Raw-Force Collapse',
        whyTempting: 'Conquest produces compliance.',
        refutation:
          'Weber differentiates legitimate authority (*Herrschaft*) specifically by beliefs in *legitimacy*, not bare coercion.',
      },
      2: {
        trapName: 'Aristotelian-Constitutions Mixup',
        whyTempting: 'Classical political taxonomy.',
        refutation:
          'Number-of-rulers classifications come from Aristotle’s *Politics*, not Weber’s sociology of legitimacy.',
      },
      3: {
        trapName: 'Bicchieri-Terminology Swap',
        whyTempting: 'Real terms from our suite.',
        refutation:
          'Those terms belong to Cristina Bicchieri’s social-norm game theory, not Weber.',
      },
    },
  },
  {
    id: 'soc-169',
    number: 169,
    tier: 'Intermediate',
    subfield: 'Trust, Norms, Conventions & Social Power',
    topic: 'Ostrom: Polycentric Self-Governance Beyond the Tragedy of the Commons',
    sourceAnchor: 'Elinor Ostrom, Governing the Commons (1990), Chs. 1–3',
    stem: 'What widely accepted social-scientific assumption did Elinor Ostrom overturn in *Governing the Commons* (1990)?',
    options: [
      'That common-pool resources (like fisheries, forests, and irrigation systems) inevitably collapse into ruin unless either privatized into individual plots or seized by an external centralized Leviathan state.',
      'That human beings use formal spoken language to negotiate agreements.',
      'That freshwater fisheries depend on ecological cycles.',
      'That sovereign nation-states collect taxes from citizens.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Challenging Garrett Hardin’s "Tragedy of the Commons" and naive Prisoner’s Dilemma fatalism, Ostrom documented enduring Swiss pastures, Japanese forests, and Spanish *huerta* irrigation systems governed by local users through clear boundaries, graduated sanctions, and mutual monitoring.',
    teachingTakeaway:
      'Ostrom proved Hardin wrong empirically: communities aren’t helpless prisoners waiting for Wall Street privatization or top-down police—they craft credible self-monitoring norms.',
    distractorAnalysis: {
      1: {
        trapName: 'Language-Denial Absurdity',
        whyTempting: 'None.',
        refutation:
          'Face-to-face communication is one of Ostrom’s key engines for building trust.',
      },
      2: {
        trapName: 'Ecological Triviality',
        whyTempting: 'None.',
        refutation:
          'Ostrom tracks ecological limits precisely to test institutional sustainability.',
      },
      3: {
        trapName: 'Taxation Red Herring',
        whyTempting: 'Mentions states.',
        refutation:
          'Her core discovery concerns non-state, non-private common-property governance.',
      },
    },
  },
  {
    id: 'soc-170',
    number: 170,
    tier: 'Intermediate',
    subfield: 'Collective Agency & Group Minds',
    topic: 'Pettit: Three Conditions for Corporate Moral Responsibility',
    sourceAnchor: 'Philip Pettit, "Responsibility Incorporated" (Ethics, 2007)',
    stem: 'According to Philip Pettit, what three conditions make an organized group agent (like a corporation or board) fit to be held *morally responsible* in its own right?',
    options: [
      'Stock market listing, CEO charisma, and positive quarterly profits',
      'Value relevance (facing morally significant options), value judgment (capacity to form normative evaluations across options), and value sensitivity/control (ability to steer organizational action accordingly)',
      'Biological DNA shared among all employees, unanimous voting, and immortal existence',
      'Ancient historical age over 100 years, religious affiliation, and charitable donations',
    ],
    correctIndex: 1,
    correctExplanation:
      'In "Responsibility Incorporated" (2007), Pettit argues corporate agents can be genuinely fit to be held responsible—beyond purely legal liability—when they face morally significant choices (value relevance), possess evaluative judgment capacities (value judgment), and maintain organizational control to act on those judgments.',
    teachingTakeaway:
      'If an organization can evaluate harms, weigh moral reasons, and steer its routines accordingly, blaming only a rogue junior clerk lets the real responsible agent walk away.',
    distractorAnalysis: {
      0: {
        trapName: 'Financial-Metric Confusion',
        whyTempting: 'Applies to business firms.',
        refutation:
          'Pettit’s framework covers non-profits, churches, and states equally without needing stock tickers.',
      },
      2: {
        trapName: 'Organicist Fabrication',
        whyTempting: 'Uses "corporate" (from *corpus*).',
        refutation:
          'Pettit rejects biological group metaphors in favor of functional organizational control.',
      },
      3: {
        trapName: 'Historical-Charity Red Herring',
        whyTempting: 'None.',
        refutation:
          'Moral responsibility hinges on structural agential capacity, not age or philanthropy.',
      },
    },
  },
  {
    id: 'soc-171',
    number: 171,
    tier: 'Intermediate',
    subfield: 'Epistemic Injustice & Silencing',
    topic: 'Anderson: Epistemic Integration vs. Individual Virtue Training',
    sourceAnchor: 'Elizabeth Anderson, "Epistemic Justice as a Virtue of Social Institutions" (Social Epistemology, 2012)',
    stem: 'Why does Elizabeth Anderson argue that Miranda Fricker’s focus on cultivating individual testimonial virtue cannot by itself eradicate structural testimonial injustice?',
    options: [
      'Because Anderson believes human minds cannot learn new intellectual habits at all.',
      'Because Anderson claims prejudice never affects courtroom juries.',
      'Because residential and educational segregation plus unequal cognitive credentials produce systematic "cognitive deficits" and tribal solidarity norms that overwhelm solitary individual willpower unless social institutions are structurally integrated.',
      'Because Anderson rejects the existence of truth and evidence.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Complementing Fricker, Anderson shows that segregated schools, media echo chambers, and differential access to markers of credibility distort even well-meaning listeners’ baseline intuitions; therefore epistemic justice must also be engineered as a structural virtue of integrated, epistemically diverse institutions.',
    teachingTakeaway:
      'You can’t bias-train your way out of segregated epistemic pipelines: institutional integration must reshape *who* gets educated alongside whom and *whose* testimony gains routine exposure.',
    distractorAnalysis: {
      0: {
        trapName: 'Individual-Fatalism Error',
        whyTempting: 'Downplays solo virtue training.',
        refutation:
          'Anderson accepts individual virtues as valuable *complements*, merely insufficient without institutional reform.',
      },
      1: {
        trapName: 'Courtroom-Denial Absurdity',
        whyTempting: 'None.',
        refutation:
          'Anderson takes jury and courtroom biases extremely seriously.',
      },
      3: {
        trapName: 'Relativist Caricature',
        whyTempting: 'Critiques narrow virtue ethics.',
        refutation:
          'Anderson defends Dewey-inspired democratic *social epistemology* aimed at better collective truth-tracking.',
      },
    },
  },
  {
    id: 'soc-172',
    number: 172,
    tier: 'Intermediate',
    subfield: 'Social Construction, Kinds & Ideology',
    topic: 'Marx: Commodity Fetishism as Inverted Social Relation',
    sourceAnchor: 'Karl Marx, Capital, Vol. 1 (1867), Ch. 1 §4',
    stem: 'In Karl Marx’s theory of "commodity fetishism," what illusory inversion characterizes everyday market exchange?',
    options: [
      'Consumers worship wooden statues inside modern department stores.',
      'Factory owners intentionally hide price tags from retail buyers.',
      'Definite historical social relations among human producers appear mystified as inherent, natural properties ("value") belonging intrinsically to physical objects themselves.',
      'Paper currency naturally grows on agricultural crops.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In *Capital* Vol. 1 Ch. 1 §4, Marx explains commodity fetishism not as irrational consumerism or psychological greed, but as a *real structural appearance*: because private producers only encounter one another socially through exchanging products on markets, social relations between people take on the "phantasmagoric form of a relation between things."',
    teachingTakeaway:
      'Long before modern social constructionism, Marx diagnosed how human social labor relations disguise themselves as natural price-tags inside physical objects.',
    distractorAnalysis: {
      0: {
        trapName: 'Religious-Literalism Pun',
        whyTempting: 'Marx borrows "fetishism" from nineteenth-century anthropology of religion.',
        refutation:
          'Marx uses the analogy structurally to explain *economic value illusion*, not literal statue worship.',
      },
      1: {
        trapName: 'Conspiracy-Deception Error',
        whyTempting: 'Ideology hides reality.',
        refutation:
          'Fetishism arises objectively from the market-exchange structure itself—not from sneaky merchants hiding price tags.',
      },
      3: {
        trapName: 'Agrarian Absurdity',
        whyTempting: 'None.',
        refutation:
          'Value is socially necessary labor-time, not botanical growth.',
      },
    },
  },
  {
    id: 'soc-173',
    number: 173,
    tier: 'Advanced',
    subfield: 'Social Ontology & Institutional Facts',
    topic: 'Guala: Rules-in-Equilibrium Synthesizing Searle & Lewis',
    sourceAnchor: 'Francesco Guala, Understanding Institutions (2016), Chs. 1–4',
    stem: 'How does Francesco Guala’s "rules-in-equilibrium" theory attempt to bridge the traditional gap between David Lewis’s game-theoretic conventions and John Searle’s constitutive status functions?',
    options: [
      'By claiming game theory applies only to card games while Searle applies only to churches.',
      'By demonstrating that constitutive rules ("X counts as Y in C") function as linguistic *correlating devices* that select and stabilize focal strategic equilibria across recurring coordination problems—so institutions are rules that agents have incentive to obey *in equilibrium*.',
      'By eliminating all strategic incentives and payoffs from institutional analysis.',
      'By insisting institutions exist solely as timeless Platonic mathematical objects.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In *Understanding Institutions* (2016), Guala resolves the "rules vs. equilibria" schism: pure constitutive rule theories fail to explain why selfish or skeptical actors actually obey rules, while pure convention theories neglect symbolic status labels. Rules-in-equilibrium treats status symbols as public correlating signals guiding rational equilibrium play.',
    teachingTakeaway:
      'Why do strangers obey traffic rights or property deeds? Because Searlean status labels tell us *where* the Lewisian self-enforcing equilibrium sits.',
    distractorAnalysis: {
      0: {
        trapName: 'Domain-Partition Fallacy',
        whyTempting: 'Both theorists use games as metaphors.',
        refutation:
          'Guala unifies both frameworks across *all* human institutions (money, marriage, property).',
      },
      2: {
        trapName: 'Incentive-Erasure Error',
        whyTempting: 'Focuses on Searlean normativity.',
        refutation:
          'Keeping strategic payoff incentives central is *precisely* why Guala brings game theory to Searle.',
      },
      3: {
        trapName: 'Platonist Fabrication',
        whyTempting: 'Game theory uses math.',
        refutation:
          'Guala is a naturalistic philosopher of social science grounding institutions in human behavior and material markers.',
      },
    },
  },
  {
    id: 'soc-174',
    number: 174,
    tier: 'Advanced',
    subfield: 'Collective Agency & Group Minds',
    topic: 'Gilbert: Collective Belief Without Summative Individual Belief',
    sourceAnchor: 'Margaret Gilbert, "Modeling Collective Belief" (Synthese, 1987); On Social Facts (1989)',
    stem: 'Why does Margaret Gilbert’s plural-subject account permit a poetry committee or scientific panel to "collectively believe that *p*" even when *not a single member* personally believes *p*?',
    options: [
      'Because collective belief reduces to taking a secret anonymous average of private beliefs.',
      'Because Gilbert denies that individual human beings hold private beliefs.',
      'Because a collective belief is constituted by members *jointly committing* to let *p* stand as the body’s official view ("as a body"), obligating members not to publicly gainsay *p* in their group capacity regardless of private skepticism.',
      'Because every committee must blindly obey an automated computer algorithm.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Gilbert’s anti-summativist counterexample shows how "the committee believes the novel deserves the prize" can hold true even when every member secretly preferred another book as their #1, yet compromised by jointly committing to uphold that verdict as the committee’s unified view.',
    teachingTakeaway:
      'Collective belief isn’t a head-count poll of inner hearts; it’s a shared *joint commitment* to stand behind a view as one body.',
    distractorAnalysis: {
      0: {
        trapName: 'Summativism Trap',
        whyTempting: 'Everyday speech assumes "we believe" means "most of us believe."',
        refutation:
          'Gilbert builds the *joint acceptance* model explicitly to refute summativism.',
      },
      1: {
        trapName: 'Individual-Belief Denial',
        whyTempting: 'Contrasts group with individual belief.',
        refutation:
          'Her whole counterexample depends on contrasting *private personal belief* against *jointly committed group view*.',
      },
      3: {
        trapName: 'Algorithmic Fabrication',
        whyTempting: 'None.',
        refutation:
          'Joint commitment is forged through conscious public readiness among deliberating human members.',
      },
    },
  },
  {
    id: 'soc-175',
    number: 175,
    tier: 'Advanced',
    subfield: 'Collective Agency & Group Minds',
    topic: 'List & Pettit: Non-Reductive Supervenience & Multiple Realizability',
    sourceAnchor: 'Christian List & Philip Pettit, Group Agency (2011), Ch. 3',
    stem: 'How do Christian List and Philip Pettit hold *both* that group agents are holistically "real" over and above individuals *and* that group attitudes supervene completely on individual contributions?',
    options: [
      'Group-level rational patterns supervene on lower-level individual attitudes and organizational procedures yet resist clean type-identity reduction because the same group belief or intention can be *multiply realized* by countless shifting combinations of member votes and personnel turnover.',
      'They claim group agents possess supernatural ectoplasmic souls independent of any human beings.',
      'They argue corporations are strictly identical to the single physical body of their founder.',
      'They assert that changing one employee always changes every corporate belief automatically.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Analogous to Fodor’s non-reductive physicalism in philosophy of mind, List and Pettit endorse *ontological supervenience* (no spooky group-ghosts without individuals) paired with *explanatory anti-reductionism*: because organizational judgment aggregators map diverse individual vote profiles onto stable corporate judgments, tracking group-level patterns reveals causal-normative regularities invisible at the raw micro-level.',
    teachingTakeaway:
      'No individuals, no corporation (supervenience)—yet replacing half the board doesn’t replace the corporation’s standing legal goals (multiple realizability).',
    distractorAnalysis: {
      1: {
        trapName: 'Ghostly-Emergentism Caricature',
        whyTempting: 'Defends autonomous group agency.',
        refutation:
          'List and Pettit strictly adhere to methodological individualism regarding ontological material: no mysterious supra-mental ghosts.',
      },
      2: {
        trapName: 'Founder-Identity Collapse',
        whyTempting: 'None.',
        refutation:
          'Corporations notoriously outlive their founders and employ thousands.',
      },
      3: {
        trapName: 'Hyper-Fragility Error',
        whyTempting: 'Conflates supervenience with 1-to-1 sensitivity.',
        refutation:
          'Multiple realizability means macro-attitudes stay invariant across massive micro-level substitutions.',
      },
    },
  },
  {
    id: 'soc-176',
    number: 176,
    tier: 'Advanced',
    subfield: 'Social Construction, Kinds & Ideology',
    topic: 'Díaz-León: What Social Construction Means in Critical Philosophy',
    sourceAnchor: 'Esa Díaz-León, "What is Social Construction?" (European Journal of Philosophy, 2015)',
    stem: 'Why does Esa Díaz-León argue that simply proving race or gender is *causally* shaped by society falls short of the explanatory ambitions of constitutive social constructionism?',
    options: [
      'Because causal claims apply exclusively to geological rocks, never human beings.',
      'Because proving social factors causally shaped bodies or habits leaves open *what makes* someone belong to category X right now—whereas *constitutive* social construction specifies the current social relations and meanings in virtue of which X obtains.',
      'Because constitutive constructionism denies that historical events have any causal effects.',
      'Because Díaz-León holds race and gender have zero causal consequences on income.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In "What is Social Construction?" (2015), Díaz-León clarifies Haslanger’s causal/constitutive split: claiming nutrition or gender norms *causally* mold muscle mass leaves biological classification intact, whereas *constitutive* constructionism shows that belonging to the social kind itself *consists in* occupying a socio-historical position—essential for metaphysical debunking and ameliorative engineering.',
    teachingTakeaway:
      'Causal construction says society *shaped* the trait; constitutive construction says social rules *define what it means to be* the category right now.',
    distractorAnalysis: {
      0: {
        trapName: 'Domain Restriction',
        whyTempting: 'None.',
        refutation:
          'Causal social construction applies widely to health, height, and habits.',
      },
      2: {
        trapName: 'History-Denial Inversion',
        whyTempting: 'Focuses on synchronic constitution.',
        refutation:
          'Constitutive and causal social processes reinforce one another over historical time.',
      },
      3: {
        trapName: 'Impact-Denial Absurdity',
        whyTempting: 'None.',
        refutation:
          'Díaz-León centers emancipatory critique precisely because social categories profoundly shape life chances.',
      },
    },
  },
  {
    id: 'soc-177',
    number: 177,
    tier: 'Advanced',
    subfield: 'Social Construction, Kinds & Ideology',
    topic: 'Foucault: Rejecting "Ideology" for Regimes of Truth',
    sourceAnchor: 'Michel Foucault, "Truth and Power" (1977, in Power/Knowledge)',
    stem: 'In his 1977 interview "Truth and Power," why does Michel Foucault express hesitation about using the classical Marxist concept of "ideology"?',
    options: [
      'Because Foucault believes capitalism was abolished peacefully in 1900.',
      'Because Foucault endorses traditional Cartesian foundationalism as completely immune to politics.',
      'Because calling something "ideology" typically presupposes a binary contrast against pure, power-free "science/truth" and treats power as purely illusory false consciousness rather than productive truth-regimes.',
      'Because Foucault argues economic institutions never existed before 1970.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Foucault lists three reservations toward "ideology": it stands in opposition to something presumed to count as uncontaminated "truth"; it presupposes an underlying pure Cartesian subject; and it casts superstructural ideas as secondary reflections of an economic base—whereas Foucault traces how power actively produces discourses accepted as true.',
    teachingTakeaway:
      'Classical Marxism asks "what false curtain hides economic truth?"; Foucault asks "what historical rules decide who gets to speak truth at all?"',
    distractorAnalysis: {
      0: {
        trapName: 'Historical Fabrication',
        whyTempting: 'None.',
        refutation:
          'Foucault analyzes industrial discipline and neoliberalism extensively.',
      },
      1: {
        trapName: 'Cartesian-Inversion Error',
        whyTempting: 'Mentions Descartes.',
        refutation:
          'Foucault explicitly critiques the ahistorical pre-power Cartesian subject.',
      },
      3: {
        trapName: 'Chronological Absurdity',
        whyTempting: 'None.',
        refutation:
          'Foucault traces seventeenth- and eighteenth-century mercantilism and political economy in depth.',
      },
    },
  },
  {
    id: 'soc-178',
    number: 178,
    tier: 'Advanced',
    subfield: 'Epistemic Injustice & Silencing',
    topic: 'Fricker: Testimonial Sensibility as Non-Codifiable Perceptual Virtue',
    sourceAnchor: 'Miranda Fricker, Epistemic Injustice (2007), Ch. 3',
    stem: 'Why does Miranda Fricker model the corrective virtue of *testimonial justice* on Aristotelian perceptual sensibility rather than an explicit rulebook of deductive rules?',
    options: [
      'Because evaluating how identity prejudice subtly colors credibility judgments across shifting tone, gesture, and social context requires trained, critical perceptual receptivity rather than mechanical algorithmic rules.',
      'Because Fricker denies that spoken sentences ever obey grammatical syntax.',
      'Because Fricker recommends relying purely on unexamined gut stereotypes.',
      'Because Aristotelian ethics forbids ever revising first impressions.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Chapter 3, drawing on John McDowell’s moral-perceptual realism, Fricker argues that a virtuous hearer perceives a speaker’s trustworthiness directly without inference—yet in unjust societies, prejudiced social conditioning corrupts spontaneous perception, demanding reflective self-correction (*neutralizing* identity bias) until equitable receptivity becomes second nature.',
    teachingTakeaway:
      'Nobody runs a spreadsheet mid-conversation; testimonial justice re-trains our spontaneous listening instincts to catch and correct identity prejudice on the fly.',
    distractorAnalysis: {
      1: {
        trapName: 'Linguistic-Anarchy Misreading',
        whyTempting: 'Downplays formal rules.',
        refutation:
          'Grammar isn’t what’s non-codifiable—nuanced ethical-epistemic judgment of speakers in context is.',
      },
      2: {
        trapName: 'Uncritical-Gut Trap',
        whyTempting: 'Calls sensibility spontaneous/perceptual.',
        refutation:
          'Fricker expressly distinguishes *unreflective prejudiced intuition* from *critically cultivated reflective sensibility*.',
      },
      3: {
        trapName: 'Dogmatic-Inflexibility Error',
        whyTempting: 'None.',
        refutation:
          'Critical openness to recalibration is the core virtue.',
      },
    },
  },
  {
    id: 'soc-179',
    number: 179,
    tier: 'Advanced',
    subfield: 'Epistemic Injustice & Silencing',
    topic: 'McKinnon: Epistemic Gaslighting & Self-Trust Erosion',
    sourceAnchor: 'Rachel McKinnon, "Epistemic Injustice" & "Allies Behaving Badly" (2017)',
    stem: 'In Rachel McKinnon’s analysis of "gaslighting as epistemic injustice" (especially involving well-meaning allies reacting to reports of microaggressions), what double injury does the listener inflict?',
    options: [
      'Physical property confiscation paired with tax audits',
      'Purely grammatical proofreading errors in academic manuscripts',
      'First doubting the marginalized speaker’s first-hand perception as "paranoia/overreacting," and second exploiting social authority to make the speaker doubt their own epistemic self-trust and interpretive sanity.',
      'Granting the speaker excessive institutional funding and tenure',
    ],
    correctIndex: 2,
    correctExplanation:
      'McKinnon examines how even self-described "allies" frequently commit *epistemic gaslighting*: when a marginalized person reports subtle hostility, the listener privileges hypothetical benign excuses ("surely they didn’t mean it like that—you’re misreading it"), undermining both external credibility and the target’s internal self-confidence as a reliable perceiver.',
    teachingTakeaway:
      'Epistemic gaslighting doesn’t merely disbelieve you—it pressures you to stop trusting your own eyes, ears, and lived pattern-recognition.',
    distractorAnalysis: {
      0: {
        trapName: 'Material-Asset Red Herring',
        whyTempting: 'None.',
        refutation:
          'Gaslighting operates through epistemic trust manipulation.',
      },
      1: {
        trapName: 'Editorial Trivialization',
        whyTempting: 'None.',
        refutation:
          'Gaslighting targets experiential credibility and sanity, not copy-editing.',
      },
      3: {
        trapName: 'Privilege Reversal',
        whyTempting: 'None.',
        refutation:
          'Gaslighting diminishes authority rather than amplifying it.',
      },
    },
  },
  {
    id: 'soc-180',
    number: 180,
    tier: 'Advanced',
    subfield: 'Recognition, Redistribution & Critical Theory',
    topic: 'Habermas: Colonization of the Lifeworld by System Steering Media',
    sourceAnchor: 'Jürgen Habermas, The Theory of Communicative Action, Vol. 2 (1981)',
    stem: 'What does Jürgen Habermas mean by the "colonization of the lifeworld" (*Kolonialisierung der Lebenswelt*) in modern societies?',
    options: [
      'European overseas naval expeditions during the sixteenth century',
      'Complete abolition of money and bureaucratic taxation worldwide',
      'A purely benevolent expansion of neighborhood civic conversation into corporate boards',
      'The pathological intrusion of non-linguistic system steering media—money and administrative-bureaucratic power—into communicative domains (education, family care, culture, public debate) that depend on mutual understanding.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In Volume 2 of *The Theory of Communicative Action*, Habermas distinguishes the *Lifeworld* (reproduced symbolically through communicative action aiming at mutual understanding) from *Systems* (markets and state bureaucracies coordinated via money and administrative power). Colonization happens when marketization and juridification replace fragile communicative solidarity with instrumental calculation, sparking alienation and legitimation crises.',
    teachingTakeaway:
      'Markets and ministries serve useful coordination roles—until price tags and bureaucratic checkboxes invade classrooms, intimacy, and civic trust (*colonization*).',
    distractorAnalysis: {
      0: {
        trapName: 'Literal-Colonialism Pun',
        whyTempting: 'Uses the word "colonization."',
        refutation:
          'Habermas uses *Kolonialisierung* metaphorically for system-media takeover inside domestic modern society.',
      },
      1: {
        trapName: 'Utopian-System-Abolition Trap',
        whyTempting: 'Critiques money and bureaucracy.',
        refutation:
          'Habermas argues complex modern societies *require* market and state systems—the pathology is *over-extension* into lifeworld reproduction.',
      },
      2: {
        trapName: 'Direction-Reversal Error',
        whyTempting: 'Reverses system and lifeworld.',
        refutation:
          'Colonization flows from *System -> Lifeworld*, not benign lifeworld enrichment of systems.',
      },
    },
  },
  {
    id: 'soc-181',
    number: 181,
    tier: 'Advanced',
    subfield: 'Recognition, Redistribution & Critical Theory',
    topic: 'Honneth: Surplus of Validity Inside Historical Recognition Principles',
    sourceAnchor: 'Axel Honneth, in Redistribution or Recognition? (2003), Ch. 2',
    stem: 'How does Axel Honneth explain historical moral progress within recognition spheres (such as expanding legal rights from property-owning men to workers, women, and racial minorities) without inventing external standards from scratch?',
    options: [
      'By claiming human biology mutates every century toward higher altruism.',
      'By invoking divine miracles overriding human laws.',
      'By appealing to a "surplus of validity" (*Geltungsüberhang*) built into each recognition sphere’s own universalist norms—allowing excluded groups to expose contradictions between promised principles and cramped current institutions.',
      'By asserting that historical social movements never appeal to existing moral principles.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Honneth’s immanent theory of progress turns on the *surplus of validity*: modern legal recognition carries universalizing principles of equal autonomy that always exceed present narrow applications, giving marginalized movements an internal moral lever to press for deeper democratization and inclusion.',
    teachingTakeaway:
      'Social struggles rarely invent justice from Mars—they cash the *surplus of validity* already promised inside society’s stated norms of rights and solidarity.',
    distractorAnalysis: {
      0: {
        trapName: 'Biological-Evolution Fallacy',
        whyTempting: 'Explains historical progress.',
        refutation:
          'Progress is normative-institutional and struggle-driven, not Darwinian mutation.',
      },
      1: {
        trapName: 'Theological Interventionism',
        whyTempting: 'None.',
        refutation:
          'Critical theory operates strictly within post-metaphysical secular social philosophy.',
      },
      3: {
        trapName: 'Pure-Rupture Misreading',
        whyTempting: 'Emphasizes radical struggle.',
        refutation:
          'Immanent critique depends on leveraging normative surpluses already embedded in shared institutional principles.',
      },
    },
  },
  {
    id: 'soc-182',
    number: 182,
    tier: 'Advanced',
    subfield: 'Structural Oppression, Race & Gender',
    topic: 'Shelby: Ideology Diagnosis & Political Ethics of "Impure Dissent"',
    sourceAnchor: 'Tommie Shelby, Dark Ghettos (2016), Ch. 9; "Ideology, Racism, and Critical Social Theory" (2003)',
    stem: 'In *Dark Ghettos* (2016), how does Tommie Shelby evaluate "impure dissent" (such as defiant hip-hop lyrics containing flawed or problematic attitudes alongside genuine systemic protest) among residents of severely unjust urban ghettos?',
    options: [
      'As an authentic, politically intelligible form of resistance to systemic racialized injustice whose imperfect moral expression should not disqualify its rightful condemnation of an unjust basic structure.',
      'As identical to formal corporate board negligence.',
      'As disqualifying ghetto residents from holding any basic human rights.',
      'As proof that structural poverty is completely voluntary.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Developing a non-ideal Rawlsian-critical framework, Shelby distinguishes *systemic injustice* from individual behavioral imperfections: under severely unjust ghetto conditions where society breaches reciprocity, "impure dissent" expresses rightful moral protest against structural oppression even when culturally imperfect or abrasive.',
    teachingTakeaway:
      'Demanding spotless "respectability" before hearing protests from severely unjust neighborhoods is a classic evasion of structural justice.',
    distractorAnalysis: {
      1: {
        trapName: 'Corporate-Analogy Mismatch',
        whyTempting: 'None.',
        refutation:
          'Shelby analyzes marginalized cultural resistance, not corporate boards.',
      },
      2: {
        trapName: 'Civic-Forfeiture Error',
        whyTempting: 'Respectability politics penalizes imperfect speech.',
        refutation:
          'Shelby expressly defends marginalized residents’ equal moral standing against respectability-policing.',
      },
      3: {
        trapName: 'Voluntarism Myth',
        whyTempting: 'Focuses on cultural choices.',
        refutation:
          'Shelby centers structural housing segregation, job loss, and carceral injustice.',
      },
    },
  },
  {
    id: 'soc-183',
    number: 183,
    tier: 'Advanced',
    subfield: 'Structural Oppression, Race & Gender',
    topic: 'Collins: Controlling Images Normalizing Intersecting Oppressions',
    sourceAnchor: 'Patricia Hill Collins, Black Feminist Thought (1990/2000), Ch. 4',
    stem: 'What structural function do "controlling images" (such as the "Mammy," "Matriarch," "Welfare Queen," or "Jezebel" stereotypes analyzed by Patricia Hill Collins) play within the matrix of domination?',
    options: [
      'They serve solely as harmless nostalgic illustrations in antique picture books.',
      'They eliminate all economic wage gaps across racial groups.',
      'They exist purely inside the private unconscious dreams of individual artists.',
      'They function ideologically to make racism, poverty, sexual exploitation, and punitive state surveillance appear natural, deserved, and inevitable consequences of Black women’s alleged deviance.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In Chapter 4 of *Black Feminist Thought*, Collins shows how controlling images operate as powerful ideological tools at the cultural domain of power: distorting Black womanhood either as dutiful self-effacing servant ("Mammy") or hyper-fertile state dependent ("Welfare Queen") shifts blame away from structural exploitation onto victims themselves.',
    teachingTakeaway:
      'Controlling images aren’t mere hurt-feelings stereotypes—they manufacture political consent for low-wage care exploitation and punitive welfare cuts.',
    distractorAnalysis: {
      0: {
        trapName: 'Aesthetic-Trivialization Trap',
        whyTempting: 'Focuses on "images."',
        refutation:
          'Collins traces how media and policy tropes directly shape policing, healthcare, and labor.',
      },
      1: {
        trapName: 'Equalization Absurdity',
        whyTempting: 'None.',
        refutation:
          'Controlling images justify and entrench economic disparities rather than erasing them.',
      },
      2: {
        trapName: 'Private-Dream Reduction',
        whyTempting: 'Stereotypes involve mental associations.',
        refutation:
          'They circulate publicly through television, welfare speeches, courts, and workplaces.',
      },
    },
  },
  {
    id: 'soc-184',
    number: 184,
    tier: 'Advanced',
    subfield: 'Structural Oppression, Race & Gender',
    topic: 'Mills: Black Radical Kantianism vs. Racialized Personhood',
    sourceAnchor: 'Charles W. Mills, Black Rights/White Wrongs (2017), Ch. 6 ("Black Radical Kantianism")',
    stem: 'Why does Charles Mills adopt the label "Black Radical Kantianism" despite documenting Immanuel Kant’s own racist eighteenth-century hierarchy of human races?',
    options: [
      'Because Mills denies Kant ever wrote essays classifying human races.',
      'Because Mills reconstructs Kant’s core normative principle of unconditional moral respect for all rational persons *while stripping out* Kant’s racialized anthropology—re-anchoring equal personhood in real-world histories of white supremacy requiring racial rectification.',
      'Because Mills advocates abandoning all concepts of equal rights and personhood.',
      'Because Mills thinks Kant’s *Critique of Pure Reason* contains a complete blueprint for reparations.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In *Black Rights/White Wrongs*, Mills refuses both naive colorblind Kantianism (which ignores Kant’s "sub-person" racial divide in practice) and total rejection of liberalism. Instead, *Black Radical Kantianism* retains equal moral personhood as a radical weapon against *Herrenvolk* racialized status hierarchies.',
    teachingTakeaway:
      'Mills splits Kant’s radical equal-dignity norm from Kant’s historical racism—turning Kantian personhood into a non-ideal demand for racial repair.',
    distractorAnalysis: {
      0: {
        trapName: 'Historical Whitewash Error',
        whyTempting: 'Admires Kant’s normative core.',
        refutation:
          'Mills was one of the foremost expositors of Kant’s racial hierarchy writings (*The Racial Contract*, Ch. 2).',
      },
      2: {
        trapName: 'Anti-Rights Misreading',
        whyTempting: 'Confuses radical critique with nihilism.',
        refutation:
          'Black Radical *Kantianism* expressly preserves equal rights and respect as indispensable.',
      },
      3: {
        trapName: 'Textual Fabrication',
        whyTempting: 'Mentions Kant.',
        refutation:
          'Mills explicitly reworks and corrects historical Kantianism through non-ideal critical race theory.',
      },
    },
  },
  {
    id: 'soc-185',
    number: 185,
    tier: 'Advanced',
    subfield: 'Trust, Norms, Conventions & Social Power',
    topic: 'Bicchieri: Empirical Identification of Reference Networks',
    sourceAnchor: 'Cristina Bicchieri, Norms in the Wild (2017), Chs. 2–4',
    stem: 'Why can a national survey showing 80% public disapproval of a harmful custom (e.g., child marriage or bribery) fail to predict whether families in a specific town will abandon the custom?',
    options: [
      'Because public surveys automatically reverse respondent answers.',
      'Because norm compliance tracks a specific agent’s *relevant reference network*—the concrete elders, neighbors, in-laws, or professional peers whose expectations and sanctions directly affect that agent—rather than anonymous national averages.',
      'Because Bicchieri believes statistical surveys are mathematically impossible.',
      'Because national governments pass laws banning statistical averages.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Bicchieri stresses in *Norms in the Wild* that empirical and normative expectations must be measured relative to the *actual reference network* governing choice X: a family cares what its local village elders and marriage prospects expect, not what distant metropolitan strangers say on a national poll.',
    teachingTakeaway:
      'Never ask "what does the whole country think?"—ask "whose approval or ostracism actually touches this decision-maker’s life?" (*reference network*).',
    distractorAnalysis: {
      0: {
        trapName: 'Statistical Fabrication',
        whyTempting: 'None.',
        refutation:
          'Surveys aren’t mathematically broken; they merely target the wrong reference population.',
      },
      2: {
        trapName: 'Anti-Empirical Caricature',
        whyTempting: 'Critiques sloppy national polling.',
        refutation:
          'Bicchieri uses rigorous vignettes, social-network surveys, and field experiments.',
      },
      3: {
        trapName: 'Legal Nonsense',
        whyTempting: 'None.',
        refutation:
          'The failure is socio-epistemic (mismatching reference groups), not statutory.',
      },
    },
  },
  {
    id: 'soc-186',
    number: 186,
    tier: 'Advanced',
    subfield: 'Trust, Norms, Conventions & Social Power',
    topic: 'Foucault: Governmentality & Conducting Conduct Through Freedom',
    sourceAnchor: 'Michel Foucault, Security, Territory, Population (1977–78); "The Subject and Power" (1982)',
    stem: 'How does Michel Foucault’s concept of *governmentality* ("the conduct of conducts") expand his analysis of power beyond closed architectural sites like prisons or barracks?',
    options: [
      'By focusing strictly on royal torture rituals in medieval squares.',
      'By denying that states collect census statistics or economic forecasts.',
      'By equating all government strictly with secret military coups.',
      'By showing how modern governance manages whole populations via statistical probabilities, economic incentives, and self-monitoring freedom—shaping the field of possible actions so citizens govern themselves.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In his late-1970s Collège de France lectures, Foucault tracks *governmentality* from state administrative techniques to neoliberal self-entrepreneurship: unlike rigid panoptic confinement, liberal governmentality acts *through* structured freedom, nudging subjects via risk metrics, health indices, and market rationality to optimize themselves.',
    teachingTakeaway:
      'Discipline locks you in a timetable; *governmentality* tracks population risk curves and invites you to manage yourself as "human capital."',
    distractorAnalysis: {
      0: {
        trapName: 'Sovereign-Power Regression',
        whyTempting: 'Appears in the opening of *Discipline and Punish*.',
        refutation:
          'Public torture exemplifies *sovereign* spectacle, which Foucault contrasts against modern discipline and governmentality.',
      },
      1: {
        trapName: 'Statistics-Denial Inversion',
        whyTempting: 'None.',
        refutation:
          'Population statistics ("political arithmetic") are literally the epistemic core of governmentality.',
      },
      2: {
        trapName: 'Coup-Restriction Error',
        whyTempting: 'Narrowly reads "government."',
        refutation:
          'Foucault widens "government" across parenting, public health, economics, and self-care.',
      },
    },
  },
  {
    id: 'soc-187',
    number: 187,
    tier: 'Advanced',
    subfield: 'Social Ontology & Institutional Facts',
    topic: 'Seumas Miller: Teleological Joint-Action Model vs. Searlean Status Functions',
    sourceAnchor: 'Seumas Miller, The Moral Foundations of Social Institutions (2010), Chs. 1–2',
    stem: 'What distinctive critique does Seumas Miller raise against John Searle’s purely status-function account of social institutions?',
    options: [
      'Miller claims institutions exist without any human agents performing joint actions.',
      'Miller asserts that moral goods play no role in law enforcement or healthcare.',
      'Miller argues Searle neglects how major institutions (police, hospitals, universities, courts) are *teleological* structures of joint action organized around realizing substantive collective moral goods—not merely arbitrary linguistic conventions.',
      'Miller equates universities strictly with brute biological organs.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In *The Moral Foundations of Social Institutions*, Miller argues against Searle’s value-neutral convention ontology: major institutions cannot be explained merely by arbitrary status declarations; their constitutive roles and authority depend teleologically on serving collective moral ends (security, public health, knowledge transmission) through structured joint action.',
    teachingTakeaway:
      'Searle starts from language ("X counts as Y"); Miller starts from purpose (*telos*): what human collective good is this institution built to secure?',
    distractorAnalysis: {
      0: {
        trapName: 'Agent-Erasure Error',
        whyTempting: 'None.',
        refutation:
          'Joint action by individual role-occupants is literally the foundation of Miller’s social ontology.',
      },
      1: {
        trapName: 'Value-Neutrality Inversion',
        whyTempting: 'Describes Searle’s side, not Miller’s.',
        refutation:
          'It is Searle whom Miller faults for omitting substantive moral ends.',
      },
      3: {
        trapName: 'Organicist Caricature',
        whyTempting: 'Uses "teleological."',
        refutation:
          'Miller uses teleology in terms of *normative human ends*, not biological organs.',
      },
    },
  },
  {
    id: 'soc-188',
    number: 188,
    tier: 'Expert',
    subfield: 'Social Ontology & Institutional Facts',
    topic: 'Khalidi: Threefold Taxonomy of Social Kinds by Attitude Dependence',
    sourceAnchor: 'Muhammad Ali Khalidi, "Three Kinds of Social Kinds" (PPR, 2015)',
    stem: 'How does Muhammad Ali Khalidi classify social kinds like *recession*, *war crime*, and *permanent resident* according to whether propositional attitudes are required for (a) the *kind* to exist and (b) a *token* to belong to that kind?',
    options: [
      'He collapses all social kinds into purely physical natural kinds indistinguishable from chemical elements.',
      'He argues *only* physical artifacts like hammers count as social kinds.',
      'He proves no human attitude can ever affect any social institution.',
      'He distinguishes kinds whose existence and token membership are attitude-independent once triggered (e.g., inflation/recession), kinds whose type requires human attitudes while specific tokens can be misidentified (e.g., racism/war crime), and institutional kinds where both type and token classification depend on collective attitudes (e.g., citizenship/money).',
    ],
    correctIndex: 3,
    correctExplanation:
      'In "Three Kinds of Social Kinds" (2015), Khalidi dismantles the single-template myth in social ontology: some social phenomena (recessions, gentrification) can exist and apply without anyone holding concepts of them; intermediate kinds (racism, war) require social attitudes generally yet specific tokens can exist unrecognized; and full institutional kinds (money, president) require collective attitudes at both levels.',
    teachingTakeaway:
      'Stop using "dollar bill" as the template for *every* social kind—an economic recession happens whether or not citizens accept a rule for it.',
    distractorAnalysis: {
      0: {
        trapName: 'Natural-Kind Reduction',
        whyTempting: 'Recessions exhibit causal law-like features.',
        refutation:
          'Khalidi maintains all three categories remain authentically *social* kinds rooted in human practices.',
      },
      1: {
        trapName: 'Artifact-Only Narrowing',
        whyTempting: 'None.',
        refutation:
          'Macroeconomic states, legal statuses, and moral-political patterns are Khalidi’s primary cases.',
      },
      2: {
        trapName: 'Attitude-Elimination Caricature',
        whyTempting: 'Category 1 requires no direct attitudes *about* the kind.',
        refutation:
          'Even recessions depend indirectly on attitudes toward buying, selling, and labor—merely not *recession-concepts* specifically.',
      },
    },
  },
  {
    id: 'soc-189',
    number: 189,
    tier: 'Expert',
    subfield: 'Social Ontology & Institutional Facts',
    topic: 'Mallon: Covert Social Construction Through Entrenched Social Roles',
    sourceAnchor: 'Ron Mallon, The Construction of Human Kinds (2016), Chs. 2–4',
    stem: 'In Ron Mallon’s naturalistic theory of human kinds, how does "covert social construction" stabilize racial or gender categories even when participants sincerely deny constructing anything?',
    options: [
      'Because participants must sign secret hidden parchment treaties every decade.',
      'Because Mallon believes social categories operate purely via mental telepathy.',
      'Because shared mental representations and social-role expectations trigger self-reinforcing environmental feedback loops that cluster real psychological and material traits around the label—even if actors falsely think they are merely observing innate biology.',
      'Because overt constructionism forbids using empirical psychology or sociology.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In *The Construction of Human Kinds* (2016), Mallon bridges constructionism and Richard Boyd’s homeostatic property cluster (HPC) natural-kind realism: *covert* construction occurs when representations of a category (e.g., supposed innate racial or gendered dispositions) elicit social practices that *produce* correlated traits—making the kind causally real and looping while masking its social origin.',
    teachingTakeaway:
      'Covert construction doesn’t need people to admit "we invented this role"; believing the role is biological still runs the causal feedback loop that builds it.',
    distractorAnalysis: {
      0: {
        trapName: 'Conspiracy-Treaty Misreading',
        whyTempting: 'Reads "covert" as a deliberate secret plot.',
        refutation:
          '"Covert" in Mallon means *unrecognized as socially constructed by participants*, not a secret conspiracy.',
      },
      1: {
        trapName: 'Telepathy Fabrication',
        whyTempting: 'None.',
        refutation:
          'Mallon grounds feedback loops in ordinary developmental psychology and institutional norms.',
      },
      3: {
        trapName: 'Anti-Empirical Misattribution',
        whyTempting: 'None.',
        refutation:
          'Mallon draws extensively on empirical social psychology and cognitive science.',
      },
    },
  },
  {
    id: 'soc-190',
    number: 190,
    tier: 'Expert',
    subfield: 'Collective Agency & Group Minds',
    topic: 'Roth: Contralateral Commitments in Practical Intersubjectivity',
    sourceAnchor: 'Abraham Sesshu Roth, "Shared Agency and Contralateral Commitments" (Philosophical Review, 2004)',
    stem: 'What problem in Michael Bratman’s planning theory does Abraham Sesshu Roth’s notion of "contralateral commitment" seek to solve?',
    options: [
      'Explaining how in shared action one participant’s practical decision ("I’ll take the stairs") can *directly* settle the practical deliberative question for the partner without each partner needing to re-run private self-interested cost-benefit calculations.',
      'Proving that shared agency can only occur between identical biological twins.',
      'Showing that individual intentions play zero role in cooperative human action.',
      'Demonstrating that walking together always generates strict tort liability in federal courts.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In "Shared Agency and Contralateral Commitments" (2004), Roth asks how one partner can *intend* another’s action without violating individual agency. Through *contralateral* (cross-agent) practical commitment, Partner A issues an intention whose executive authority settles Partner B’s deliberation directly, establishing practical intersubjectivity intermediate between Bratman and Gilbert.',
    teachingTakeaway:
      'When you say "I’ve got the heavy box, you grab the door," I don’t re-deliberate whether to lift the box—your commitment settles my practical space directly.',
    distractorAnalysis: {
      1: {
        trapName: 'Biological-Twin Absurdity',
        whyTempting: 'None.',
        refutation:
          'Practical intersubjectivity spans arbitrary cooperating partners.',
      },
      2: {
        trapName: 'Individual-Intention Erasure',
        whyTempting: 'Critiques Bratmanian individualism.',
        refutation:
          'Roth preserves individual participatory intentions while adding cross-agent practical authority.',
      },
      3: {
        trapName: 'Legal-Tort Confusion',
        whyTempting: 'Mentions commitments.',
        refutation:
          'Contralateral commitments are rational-deliberative practical bonds, not statutory tort rules.',
      },
    },
  },
  {
    id: 'soc-191',
    number: 191,
    tier: 'Expert',
    subfield: 'Collective Agency & Group Minds',
    topic: 'Pettit: Why Corporate Responsibility Prevents the Responsibility Deficit',
    sourceAnchor: 'Christian List & Philip Pettit, Group Agency (2011), Ch. 8',
    stem: 'What do Christian List and Philip Pettit diagnose as a "responsibility deficit" if legal and moral systems refuse to hold group agents (such as corporations) directly blameworthy?',
    options: [
      'Individual shareholders would immediately receive criminal prison terms for all accidents.',
      'Group agents would automatically become morally infallible.',
      'Every individual employee in a vast firm would confess eagerly to corporate negligence.',
      'When harmful corporate policies emerge from fragmented committee votes or legacy structures where each individual employee acts within narrow benign duties, refusing corporate blame leaves *nobody* appropriately accountable for the collective harm.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In *Group Agency* Ch. 8, List and Pettit illustrate cases (like corporate safety disasters or ferry capsizes) where individual workers each performed small, individually non-culpable actions under broken institutional rules. Unless the group agent itself bears distinct corporate responsibility, blame either falls unfairly on low-level scapegoats or evaporates into a "deficit."',
    teachingTakeaway:
      'When fragmented routines inside a bank or oil firm cause catastrophe while every clerk followed her tiny memo, corporate blame fills the gap between zero accountability and scapegoating.',
    distractorAnalysis: {
      0: {
        trapName: 'Shareholder-Strict-Liability Error',
        whyTempting: 'Shareholders own firms.',
        refutation:
          'Criminal corporate responsibility rarely puts passive individual shareholders in prison.',
      },
      1: {
        trapName: 'Infallibility Inversion',
        whyTempting: 'None.',
        refutation:
          'Denying corporate responsibility shields flawed firms from accountability rather than making them infallible.',
      },
      2: {
        trapName: 'Voluntary-Confession Mirage',
        whyTempting: 'None.',
        refutation:
          'Fragmented bureaucracies famously diffuse guilt so individuals feel genuinely blameless.',
      },
    },
  },
  {
    id: 'soc-192',
    number: 192,
    tier: 'Expert',
    subfield: 'Social Construction, Kinds & Ideology',
    topic: 'Stanley: Flawed Ideologies as Self-Insulating Epistemic Barriers',
    sourceAnchor: 'Jason Stanley, How Propaganda Works (2015), Ch. 5',
    stem: 'Why does Jason Stanley argue in *How Propaganda Works* that high-privilege "flawed ideologies" exhibit extraordinary epistemic resilience against counter-evidence?',
    options: [
      'Because privileged agents literally possess biological blindness to empirical graphs.',
      'Because flawed ideological beliefs become structurally tied to identities, prestige, and material privilege—so rejecting the flawed belief threatens the knower’s social status and triggers motivated dismissal of countervailing testimony.',
      'Because flawed ideologies never contain any false propositions about social groups.',
      'Because empirical evidence cannot ever influence human beliefs in any domain.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Chapter 5, Stanley links social epistemology to ideology critique: a "flawed ideology" isn’t merely an innocent mistake—it is a belief-network stabilized because it rationalizes desirable social privileges, causing knowers to erect high epistemic barriers against evidence that would dismantle their prized position.',
    teachingTakeaway:
      'Ideology resists fact-checking not because people are bad at arithmetic, but because accepting the counter-evidence would cost them moral innocence and social rank.',
    distractorAnalysis: {
      0: {
        trapName: 'Biological-Defect Fabrication',
        whyTempting: 'Resembles willful blindness.',
        refutation:
          'Epistemic resistance stems from social interests and identity investments, not optical neurology.',
      },
      2: {
        trapName: 'Truthfulness Inversion',
        whyTempting: 'Stanley notes propaganda can use literal truths.',
        refutation:
          'Flawed ideologies actively anchor false hierarchical assumptions alongside selective truths.',
      },
      3: {
        trapName: 'Radical-Skepticism Leap',
        whyTempting: 'Evidence struggles against ideology.',
        refutation:
          'Stanley diagnoses localized social-interest distortions while endorsing rational inquiry elsewhere.',
      },
    },
  },
  {
    id: 'soc-193',
    number: 193,
    tier: 'Expert',
    subfield: 'Epistemic Injustice & Silencing',
    topic: 'Fricker vs. McGlynn: Epistemic Objectification vs. Downgraded Informant',
    sourceAnchor: 'Miranda Fricker (2007), Ch. 6; Aidan McGlynn, "Testimonial Injustice, Epistemic Objectification, and Epistemic Trust" (2020)',
    stem: 'What subtle objection does Aidan McGlynn (and related critics) raise against Miranda Fricker’s claim that primary testimonial injustice necessarily reduces the speaker from an *informant* to a mere passive *source of information* ("epistemic objectification")?',
    options: [
      'McGlynn argues that barometers possess moral rights equal to human beings.',
      'McGlynn denies that testimonial injustice ever harms speakers epistemically.',
      'McGlynn shows that in classic cases of testimonial injustice (e.g., an all-white jury dismissing Tom Robinson’s sincere testimony as lying), prejudiced hearers still treat the speaker as an *agent* suspected of deception or incompetence—meaning the wrong lies in untrustworthy downgrading rather than reducing him to a mindless barometer.',
      'McGlynn holds that Fricker defended testimonial injustice as morally desirable.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In his 2020 analysis of epistemic objectification, Aidan McGlynn challenges Fricker’s Kantian diagnosis: treating someone as a passive *source of information* (observing their sweat or nervousness like weather gauges) differs from accusing a marginalized witness of deceit or bias—so not every testimonial injustice fits the strict "objectification" template.',
    teachingTakeaway:
      'Accusing a witness of lying still engages them as a distorted moral agent rather than an inert weather vane—distinguish general *epistemic degradation* from literal *objectification*.',
    distractorAnalysis: {
      0: {
        trapName: 'Instrument-Personification Absurdity',
        whyTempting: 'Fricker uses a barometer analogy.',
        refutation:
          'McGlynn contrasts human informants with non-agential instruments like barometers.',
      },
      1: {
        trapName: 'Harm-Denial Inversion',
        whyTempting: 'Critiques Fricker’s mechanism.',
        refutation:
          'McGlynn strongly affirms the severity of testimonial injustice while refining its philosophical taxonomy.',
      },
      3: {
        trapName: 'Moral-Reversal Caricature',
        whyTempting: 'None.',
        refutation:
          'Fricker literally coined *epistemic injustice* to condemn it.',
      },
    },
  },
  {
    id: 'soc-194',
    number: 194,
    tier: 'Expert',
    subfield: 'Epistemic Injustice & Silencing',
    topic: 'Emmalon Davis: Tokenizing Credibility Excess & Epistemic Exploitation',
    sourceAnchor: 'Emmalon Davis, "Typecasts, Tokens, and Spokespersons: A Case for Credibility Excess as Testimonial Injustice" (Hypatia, 2016)',
    stem: 'How does Emmalon Davis refute Miranda Fricker’s general claim that identity-prejudicial *credibility excess* rarely wrongs the speaker?',
    options: [
      'By claiming marginalized speakers always enjoy higher social salaries than elite professors.',
      'By denying that credibility deficits ever occur inside classrooms.',
      'By arguing that nobody has ever listened too closely to an expert physician.',
      'By analyzing *tokenizing spokespersons*—showing how identity-prejudicial excess compels a minority speaker to serve as the exhaustive representative voice for an entire group while discounting their broader individual expertise.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In "Typecasts, Tokens, and Spokespersons" (2016), Emmalon Davis demonstrates that inflated credibility driven by positive identity stereotypes (e.g., expecting an Asian student to solve all math questions or treating one Black colleague as omniscient spokesperson on "the Black experience") instrumentalizes and harms the speaker *as a knower*.',
    teachingTakeaway:
      'Not all epistemic injustice turns down your mic—sometimes tokenizing *credibility excess* pins you into an exhausting, narrow spokesperson box.',
    distractorAnalysis: {
      0: {
        trapName: 'Privilege-Inflation Error',
        whyTempting: 'Confuses excess credibility in one stereotype with full institutional power.',
        refutation:
          'Davis specifically examines marginalized knowers burdened by stereotypical over-attribution.',
      },
      1: {
        trapName: 'Deficit-Erasure Trap',
        whyTempting: 'Argues excess also harms.',
        refutation:
          'Davis adds tokenizing excess alongside Fricker’s credibility deficit rather than erasing deficits.',
      },
      2: {
        trapName: 'Doctor-Analogy Misreading',
        whyTempting: 'Fricker uses a revered GP doctor for harmless credibility excess.',
        refutation:
          'Davis distinguishes *earned-prestige* excess toward a dominant GP from *identity-typecast* excess toward marginalized speakers.',
      },
    },
  },
  {
    id: 'soc-195',
    number: 195,
    tier: 'Expert',
    subfield: 'Recognition, Redistribution & Critical Theory',
    topic: 'Honneth: Social Freedom vs. Negative and Reflexive Freedom',
    sourceAnchor: 'Axel Honneth, Freedom’s Right (2011/2014), Parts I–III',
    stem: 'In *Freedom’s Right*, why does Axel Honneth elevate "social freedom" above both Hobbesian "negative freedom" and Kantian "reflexive freedom"?',
    options: [
      'Because negative freedom (non-interference) and reflexive freedom (inner rational autonomy) remain empty or atomistic unless individuals realize their aims *together* inside complementary institutions of mutual recognition—personal intimacy, cooperative market spheres, and democratic publics.',
      'Because Honneth recommends abolishing personal legal rights and constitutional protections completely.',
      'Because Honneth endorses authoritarian state surveillance over every private friendship.',
      'Because Kant defended Hobbesian egoism as the supreme moral good.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Following Hegel’s *Philosophy of Right*, Honneth’s *normative reconstruction* shows that negative freedom (absence of external chains) and reflexive freedom (self-determination inside conscience) depend ontologically and practically on *social freedom*—institutions where one person’s fulfillment is enabled through, rather than threatened by, another’s freedom.',
    teachingTakeaway:
      'Freedom isn’t just being left alone on an island (negative) or policing yourself mentally (reflexive)—*social freedom* flourishes when institutions make others’ flourishing complete yours.',
    distractorAnalysis: {
      1: {
        trapName: 'Rights-Abolition Caricature',
        whyTempting: 'Critiques narrow legalism.',
        refutation:
          'Honneth explicitly includes legal negative rights and moral autonomy as indispensable *sub-spheres* nested inside ethical social freedom.',
      },
      2: {
        trapName: 'Authoritarian-Hegel Trap',
        whyTempting: 'Popperian caricature of Hegel.',
        refutation:
          'Honneth centers democratic public opinion and intimate voluntary friendship against authoritarian coercion.',
      },
      3: {
        trapName: 'Kant-Hobbes Conflation',
        whyTempting: 'Mentions both thinkers.',
        refutation:
          'Kant explicitly separates pure rational autonomy from Hobbesian empirical desire-satisfaction.',
      },
    },
  },
  {
    id: 'soc-196',
    number: 196,
    tier: 'Expert',
    subfield: 'Recognition, Redistribution & Critical Theory',
    topic: 'Benhabib: Generalized Other vs. Concrete Other in Discourse Ethics',
    sourceAnchor: 'Seyla Benhabib, Situating the Self (1992), Ch. 5',
    stem: 'How does Seyla Benhabib’s "interactive universalism" correct a blind spot she diagnoses in Jürgen Habermas’s early discourse ethics and Rawlsian impartialism?',
    options: [
      'By abandoning universal human equality in favor of strict ethnic tribalism.',
      'By insisting moral deliberation cannot strip away embodied particularity to address only a disembodied "generalized other," but must equally integrate the perspective of the "concrete other" with distinct history, identity, and affective needs.',
      'By replacing all verbal public deliberation with silent solitary meditation.',
      'By arguing feminist care ethics requires ignoring institutional justice altogether.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In *Situating the Self*, Benhabib mediates the Habermas–Gilligan debate: purely formal impartialism sees only the "generalized other" (interchangeable bearer of abstract rights), masking male-normative bias; *interactive universalism* integrates the "concrete other" (specific needs, history, dignity) within communicative ethics.',
    teachingTakeaway:
      'Abstract rights protect everyone *generically* ("generalized other"); genuine moral dialogue must also hear the *concrete other* with their actual history and vulnerability.',
    distractorAnalysis: {
      0: {
        trapName: 'Relativist-Tribalism Error',
        whyTempting: 'Critiques abstract impartiality.',
        refutation:
          'Benhabib specifically champions *interactive universalism*, retaining universal moral respect.',
      },
      2: {
        trapName: 'Monological Inversion',
        whyTempting: 'Critiques Habermas.',
        refutation:
          'Benhabib stays firmly committed to *interpersonal dialogue*, revising rather than abandoning Habermas.',
      },
      3: {
        trapName: 'Care-vs-Justice Dichotomy',
        whyTempting: 'Engages Carol Gilligan.',
        refutation:
          'Benhabib rejects a rigid either/or split between universal justice and contextual care.',
      },
    },
  },
  {
    id: 'soc-197',
    number: 197,
    tier: 'Expert',
    subfield: 'Structural Oppression, Race & Gender',
    topic: 'Appiah vs. Outlaw/Taylor: Racial Eliminativism vs. Socio-Historical Realism',
    sourceAnchor: 'Kwame Anthony Appiah (1992/1996); Paul C. Taylor, Race: A Philosophical Introduction (2004)',
    stem: 'What philosophical dispute separates Kwame Anthony Appiah’s semantic racial skepticism from socio-historical racial constructivism (e.g., Lucius Outlaw, Paul C. Taylor, Sally Haslanger)?',
    options: [
      'Socio-historical constructivists claim racial essences exist inside human DNA; Appiah disagrees.',
      'Appiah believes racial discrimination no longer occurs anywhere in law or housing.',
      'Appiah argues that because the term "race" historically aimed to pick out non-existent biological essences, nothing real answers to "race" (leaving only *racial identities*), whereas constructivists argue social practices have transformed "race" itself into a real socio-historical kind.',
      'Constructivists argue race can only be studied by quantum physics.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Drawing on causal-historical vs. descriptive semantics, Appiah (1996) famously concludes "there are no races" strictly speaking (only *racialized identities* and racism), whereas socio-historical realists like Taylor and Haslanger argue that ameliorating or recognizing socio-political reference fixes "race" onto real historically constituted hierarchical groups.',
    teachingTakeaway:
      'Everyone agrees biological racial essences are false; the analytic split is whether "race" refers to nothing (Appiah) or refers to real social-historical castes (Taylor, Haslanger, Mills).',
    distractorAnalysis: {
      0: {
        trapName: 'Biological-Realism Misattribution',
        whyTempting: 'Calls constructivists "realists."',
        refutation:
          'Socio-historical racial realism emphatically rejects biological essentialism.',
      },
      1: {
        trapName: 'Colorblind-Denial Caricature',
        whyTempting: 'Appiah says "there are no races."',
        refutation:
          'Appiah extensively analyzes anti-racism and *racialized identities*—he denies racial *essences*, not *racism*.',
      },
      3: {
        trapName: 'Physics Nonsense',
        whyTempting: 'None.',
        refutation:
          'Both sides treat race through biology’s falsification plus historical sociology/semantics.',
      },
    },
  },
  {
    id: 'soc-198',
    number: 198,
    tier: 'Expert',
    subfield: 'Structural Oppression, Race & Gender',
    topic: 'Young vs. Dworkin: Structural Injustice vs. Luck Egalitarianism',
    sourceAnchor: 'Iris Marion Young, Responsibility for Justice (2011), Ch. 1; Elizabeth Anderson (1999)',
    stem: 'Why does Iris Marion Young criticize Ronald Dworkin’s luck egalitarianism for diagnosing poor single mothers’ vulnerability through the distinction between "brute luck" and "option luck"?',
    options: [
      'Because Dworkin supports unrestricted hereditary feudal monarchy.',
      'Because Young rejects any moral distinction between intentional choices and natural disasters.',
      'Because Young maintains single parents bear zero moral agency in daily life.',
      'Because luck egalitarianism’s focus on isolated personal choices ignores how background social structures—unpaid care expectations, job segregation, childcare shortages—systematically turn ordinary moral choices into unequal structural vulnerability.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In Chapter 1 of *Responsibility for Justice* (extending Elizabeth Anderson’s critique), Young targets luck egalitarianism for framing structural inequality as personal "option luck": even when a caregiver deliberately chooses parenthood or part-time work, structural gender norms, low-wage care markets, and housing costs convert morally admirable choices into chronic poverty.',
    teachingTakeaway:
      'Calling structural vulnerability "bad option luck" blames individual choices while leaving the rigged childcare-and-wage architecture untouched.',
    distractorAnalysis: {
      0: {
        trapName: 'Political Caricature',
        whyTempting: 'None.',
        refutation:
          'Dworkin is a leading egalitarian liberal theorist.',
      },
      1: {
        trapName: 'Agency-Erasure Trap',
        whyTempting: 'Critiques choice-blame.',
        refutation:
          'Young affirms individual choices exist; she objects to making *structural consequences* of ordinary moral choices the chooser’s private debt.',
      },
      2: {
        trapName: 'Moral-Incapacity Absurdity',
        whyTempting: 'None.',
        refutation:
          'Young explicitly treats caregivers as responsible moral agents navigating constrained structures.',
      },
    },
  },
  {
    id: 'soc-199',
    number: 199,
    tier: 'Expert',
    subfield: 'Trust, Norms, Conventions & Social Power',
    topic: 'Karen Jones: Trust as Optimistic Affective Attitude',
    sourceAnchor: 'Karen Jones, "Trust as an Affective Attitude" (Ethics, 1996)',
    stem: 'How does Karen Jones’s account of trust as an "affective attitude" diverge from Russell Hardin’s purely cognitive encapsulated-interest model?',
    options: [
      'Jones argues trust has two interlocking parts: optimism that the trustee’s *goodwill* covers our interaction, plus the expectation that the trustee will be directly and favorably moved by our counting on them—filtering how we weigh ambiguous evidence.',
      'Jones reduces trust entirely to cold Bayesian probability bets devoid of emotion.',
      'Jones denies that trusted agents ever care about goodwill or expectations.',
      'Jones restricts trust exclusively to automated banking software.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In "Trust as an Affective Attitude" (1996), Karen Jones argues that pure rational-choice prediction leaves out what makes trust *trust* rather than guarded reliance: trust involves a distinctive optimistic affective orientation toward the trusted person’s goodwill that resists hyper-vigilant suspicion.',
    teachingTakeaway:
      'For Hardin, trust is calculating someone’s self-interest; for Jones, trust is an *optimistic emotional stance* expecting another’s goodwill to answer our vulnerability.',
    distractorAnalysis: {
      1: {
        trapName: 'Cognitivist-Reversal Error',
        whyTempting: 'Describes Hardin/rational-choice trust.',
        refutation:
          'Jones explicitly critiques purely cognitive risk-assessment models.',
      },
      2: {
        trapName: 'Goodwill-Denial Error',
        whyTempting: 'None.',
        refutation:
          'Responsiveness to being counted on is central to Jones’s affective thesis.',
      },
      3: {
        trapName: 'Automated-System Absurdity',
        whyTempting: 'None.',
        refutation:
          'We merely *rely* on software; we *trust* moral agents capable of goodwill.',
      },
    },
  },
  {
    id: 'soc-200',
    number: 200,
    tier: 'Expert',
    subfield: 'Trust, Norms, Conventions & Social Power',
    topic: 'Hayward: De-Facing Power Beyond Agential "Power Over"',
    sourceAnchor: 'Clarissa Rile Hayward, De-Facing Power (2000), Chs. 1–2',
    stem: 'Why does Clarissa Rile Hayward urge political and social theorists to "de-face" Steven Lukes’s three-dimensional model of power?',
    options: [
      'Because Hayward believes power has no influence on schools or urban neighborhoods.',
      'Because even Lukes’s third face keeps an *agent-centered* "A exercises power over B" model—missing how impersonal laws, spatial zoning, norms, and institutional practices shape the boundaries of possibility for *both* privileged and disadvantaged actors without any conscious puppet-master.',
      'Because Hayward argues Lukes ignored observable voting inside legislatures.',
      'Because Hayward recommends replacing social philosophy with facial anatomy.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In *De-Facing Power* (2000), Hayward compares an affluent suburban school and an underfunded urban school: neither requires malicious elites secretly manipulating preferences ("power with a face"). Instead, power operates *structurally* through inherited boundaries, pedagogies, and resource rules that constrain *all* actors’ fields of possibility.',
    teachingTakeaway:
      'Lukes asks "who pulled the hidden strings?"; Hayward asks "what structural rules and spatial boundaries quietly steer *everyone*, even when nobody’s pulling strings?"',
    distractorAnalysis: {
      0: {
        trapName: 'Power-Denial Error',
        whyTempting: 'Critiques power models.',
        refutation:
          'Hayward widens power’s reach beyond agential manipulation rather than minimizing it.',
      },
      2: {
        trapName: 'First-Face Confusion',
        whyTempting: 'Mentions Lukes.',
        refutation:
          'Observable voting is Robert Dahl’s *first* face, which Lukes thoroughly incorporates.',
      },
      3: {
        trapName: 'Literal-Pun Trap',
        whyTempting: 'Wordplay on "de-facing."',
        refutation:
          '"De-facing" means removing the requirement of an identifiable human *agent-face* behind every power relation.',
      },
    },
  },
  // =========================================================================
  // SET V: Q201–Q250 (9 Basic, 13 Intermediate, 14 Advanced, 14 Expert)
  // =========================================================================
  {
    id: 'soc-201',
    number: 201,
    tier: 'Basic',
    subfield: 'Social Ontology & Institutional Facts',
    topic: 'Durkheim: Social Facts as External and Coercive',
    sourceAnchor: 'Émile Durkheim, The Rules of Sociological Method (1895), Ch. 1',
    stem: 'What two hallmarks define a "social fact" (*fait social*) according to Émile Durkheim’s *The Rules of Sociological Method*?',
    options: [
      'Private uniqueness to one solitary individual and pure voluntary whim',
      'Genetic inheritability and visible visibility under a light microscope',
      'External existence prior to and outside any single individual’s consciousness, combined with coercive power imposing norms, languages, and currencies on individuals',
      'Purely logical tautology independent of human history or culture',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Chapter 1 of *The Rules of Sociological Method* (1895), Durkheim defines social facts as ways of acting, thinking, and feeling that are *external* to individual consciousness (existing before our birth via language, currency, or law) and endowed with *coercive* sanction when resisted.',
    teachingTakeaway:
      'You didn’t invent French or the dollar—and try paying groceries in invented Monopoly notes to feel Durkheim’s external coercion immediately.',
    distractorAnalysis: {
      0: {
        trapName: 'Psychological-Individualism Inversion',
        whyTempting: 'Social facts involve human thoughts.',
        refutation:
          'Durkheim’s entire methodological point is distinguishing irreducible collective *social* facts from private individual psychology.',
      },
      1: {
        trapName: 'Biological-Microscopy Error',
        whyTempting: 'Durkheim recommends treating social facts "as things."',
        refutation:
          '"As things" (*comme des choses*) is a methodological rule for empirical observation, not literal microscopic biology.',
      },
      3: {
        trapName: 'A-Priori Logic Trap',
        whyTempting: 'None.',
        refutation:
          'Social facts are deeply historical and empirically observable.',
      },
    },
  },
  {
    id: 'soc-202',
    number: 202,
    tier: 'Basic',
    subfield: 'Collective Agency & Group Minds',
    topic: 'Simmel: Structural Transformation from Dyad to Triad',
    sourceAnchor: 'Georg Simmel, Sociology (1908), Ch. 2 ("The Quantitative Aspects of the Group")',
    stem: 'Why does Georg Simmel argue that adding just one third member—shifting a two-person *dyad* into a three-person *triad*—creates fundamentally new social ontology?',
    options: [
      'Because a triad requires written parliamentary bylaws whereas a dyad does not.',
      'Because three people automatically earn triple financial wages.',
      'Because a dyad vanishes if either individual exits, whereas a triad creates a supra-individual structure that can outlive any single exit while introducing mediation, majority coalitions, and *tertium gaudens* dynamics.',
      'Because Simmel claims two-person groups cannot share spoken language.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In his formal sociology, Simmel shows the jump from 2 to 3 is qualitatively decisive: in a dyad, responsibility cannot be pushed onto "the group" and each person holds veto over existence; in a triad, impartial arbitrators, majority outvoting, and strategic third-party leverage emerge structurally.',
    teachingTakeaway:
      'Moving from two people to three invents group politics: coalitions, tie-breakers, and scapegoating become structurally possible the moment a third person enters the room.',
    distractorAnalysis: {
      0: {
        trapName: 'Bylaws-Formalism Error',
        whyTempting: 'Groups often write rules.',
        refutation:
          'Simmel’s relational structural laws operate in informal friendships and families without bylaws.',
      },
      1: {
        trapName: 'Economic-Arithmetic Pun',
        whyTempting: 'None.',
        refutation:
          'Quantitative form in Simmel means relational geometry, not payroll.',
      },
      3: {
        trapName: 'Dyadic-Speech Denial',
        whyTempting: 'None.',
        refutation:
          'Intimate dyadic dialogue is one of Simmel’s central examples.',
      },
    },
  },
  {
    id: 'soc-203',
    number: 203,
    tier: 'Basic',
    subfield: 'Social Construction, Kinds & Ideology',
    topic: 'Mannheim: Particular vs. Total Conceptions of Ideology',
    sourceAnchor: 'Karl Mannheim, Ideology and Utopia (1929/1936), Ch. 2',
    stem: 'In Karl Mannheim’s sociology of knowledge, what separates the *total* conception of ideology from the *particular* conception?',
    options: [
      'The particular conception refers only to minor clerical spelling errors in newspapers.',
      'The total conception claims every individual on Earth agrees on every political policy.',
      'The particular conception charges an opponent with conscious tactical lies or distortions on specific claims, whereas the total conception diagnoses the entire categorical framework and worldview conditioned by a group’s socio-historical location.',
      'Mannheim uses both terms solely for medieval monastic theology.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Chapter 2 of *Ideology and Utopia*, Mannheim differentiates psychological suspicion of individual tactical falsehood (*particular* ideology) from structural sociology of knowledge (*total* ideology), which asks how an entire epoch or class’s conceptual apparatus reflects its social position.',
    teachingTakeaway:
      'Saying "that politician is lying about taxes" is *particular* critique; analyzing how an era’s whole vocabulary of "merit" grows out of its class structure is *total* ideology analysis.',
    distractorAnalysis: {
      0: {
        trapName: 'Trivialization Trap',
        whyTempting: 'Sounds minor.',
        refutation:
          'Particular ideology targets deliberate political deception on specific interests, not typos.',
      },
      1: {
        trapName: 'Consensus Inversion',
        whyTempting: 'Misreads "total."',
        refutation:
          '"Total" means encompassing the *whole worldview/categorial structure* of a group, not universal agreement across rival classes.',
      },
      3: {
        trapName: 'Historical-Narrowing Error',
        whyTempting: 'None.',
        refutation:
          'Mannheim analyzes modern liberalism, conservatism, socialism, and fascism.',
      },
    },
  },
  {
    id: 'soc-204',
    number: 204,
    tier: 'Basic',
    subfield: 'Epistemic Injustice & Silencing',
    topic: 'Berenstain: Epistemic Exploitation of Marginalized Knowers',
    sourceAnchor: 'Nora Berenstain, "Epistemic Exploitation" (Ergo, 2016)',
    stem: 'What distinctive harm does Nora Berenstain define as "epistemic exploitation"?',
    options: [
      'Plagiarizing experimental data from physics laboratories without citation',
      'Refusing to pay minimum wages to university librarians',
      'Censorship of published encyclopedias by national governments',
      'Privileged persons pressuring marginalized individuals to produce uncompensated emotional and cognitive labor endlessly educating them about their own oppression—while often remaining skeptical of the answers.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In "Epistemic Exploitation" (2016), Berenstain identifies how demands phrased innocently as "I just want to learn—can you explain why that was racist/ableist?" coerce marginalized people into exhausting unpaid pedagogy marked by double binds (educate politely or be labeled aggressive/uncooperative).',
    teachingTakeaway:
      'Asking marginalized peers to do endless free emotional-pedagogical labor ("prove your oppression to me nicely right now!") isn’t neutral curiosity—it’s *epistemic exploitation*.',
    distractorAnalysis: {
      0: {
        trapName: 'Academic-Plagiarism Swap',
        whyTempting: 'Involves exploiting epistemic work.',
        refutation:
          'Berenstain specifically diagnoses the coerced unpaid educational burden placed on marginalized subjects about oppression.',
      },
      1: {
        trapName: 'Wage-Labor Literalism',
        whyTempting: 'Uses "exploitation."',
        refutation:
          'It operates in everyday conversations, activist spaces, and classrooms, not purely formal employment payrolls.',
      },
      2: {
        trapName: 'State-Censorship Red Herring',
        whyTempting: 'Involves information control.',
        refutation:
          'Epistemic exploitation extracts coerced speech rather than forbidding speech.',
      },
    },
  },
  {
    id: 'soc-205',
    number: 205,
    tier: 'Basic',
    subfield: 'Recognition, Redistribution & Critical Theory',
    topic: 'Horkheimer: Traditional Theory vs. Critical Theory',
    sourceAnchor: 'Max Horkheimer, "Traditional and Critical Theory" (1937)',
    stem: 'In his foundational 1937 manifesto, what fundamental contrast does Max Horkheimer draw between "traditional theory" and "critical theory"?',
    options: [
      'Traditional theory uses computers while critical theory forbids mathematics.',
      'Critical theory rejects empirical observation of historical societies altogether.',
      'Traditional theory accepts existing social institutions as neutral fixed facts to describe and predict from a detached stance, whereas critical theory investigates how historical structures produce unfreedom and aims reflexively at human emancipation.',
      'Traditional theory studies ancient Greece whereas critical theory studies physics.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Horkheimer’s 1937 essay defines Frankfurt School Critical Theory: whereas positivist "traditional theory" treats social facts like inert natural laws divorced from the theorist’s own social role, *critical theory* sees both the object and the theorist as embedded in historical society and explicitly serves emancipation from domination.',
    teachingTakeaway:
      'Traditional social theory acts like an external weather forecaster; critical theory asks *who built the storm* and how participants can abolish unnecessary domination.',
    distractorAnalysis: {
      0: {
        trapName: 'Technophobia Caricature',
        whyTempting: 'Critiques instrumental reason.',
        refutation:
          'Horkheimer welcomes empirical social research and quantitative sociology when subordinated to emancipatory critique.',
      },
      1: {
        trapName: 'Anti-Empirical Misreading',
        whyTempting: 'Contrasts with positivism.',
        refutation:
          'The Frankfurt Institute ran massive empirical studies on authoritarianism and workers alongside philosophy.',
      },
      3: {
        trapName: 'Subject-Matter Confusion',
        whyTempting: 'None.',
        refutation:
          'Both traditional sociology and critical theory examine modern social institutions.',
      },
    },
  },
  {
    id: 'soc-206',
    number: 206,
    tier: 'Basic',
    subfield: 'Structural Oppression, Race & Gender',
    topic: 'Audre Lorde: Difference as Creative Coalition vs. Patriarchal Tools',
    sourceAnchor: 'Audre Lorde, "The Master’s Tools Will Never Dismantle the Master’s House" (Sister Outsider, 1984)',
    stem: 'What political warning does Audre Lorde issue in her famous 1979 address "The Master’s Tools Will Never Dismantle the Master’s House"?',
    options: [
      'That feminist movements replicating exclusionary hierarchies of race, class, sexuality, and age—or demanding superficial assimilation that erases difference—merely reinforce patriarchal domination rather than enabling real liberation.',
      'That marginalized organizers must refuse all carpentry tools when building community centers.',
      'That academic conferences should never include Black or lesbian speakers.',
      'That difference among women makes solidarity completely impossible.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Delivering this rebuke at the 1979 Simone de Beauvoir conference where Black, poor, and lesbian women were tokenized on a single peripheral panel, Lorde argued that using divide-and-conquer hierarchies or treating difference as an obstacle destroys genuine coalition; instead, interdependence across non-dominant differences is liberation’s creative engine.',
    teachingTakeaway:
      'Don’t confuse Lorde’s plea with anti-difference separatism: she warns that *erasing* racial/class/queer differences uses the master’s exclusionary hierarchy—whereas genuine interdependence across difference dismantles the house.',
    distractorAnalysis: {
      1: {
        trapName: 'Hardware-Literalism Absurdity',
        whyTempting: 'None.',
        refutation:
          '"Tools" and "house" are metaphors for patriarchal/racist institutional logics.',
      },
      2: {
        trapName: 'Target-Reversal Error',
        whyTempting: 'Mentions academic conference context.',
        refutation:
          'Lorde was specifically condemning white academic organizers for excluding Black and lesbian scholars.',
      },
      3: {
        trapName: 'Solidarity-Pessimism Trap',
        whyTempting: 'Highlights deep differences.',
        refutation:
          'Lorde famously frames difference as a "crucial strength" and polarity for coalition, not an insurmountable barrier.',
      },
    },
  },
  {
    id: 'soc-207',
    number: 207,
    tier: 'Basic',
    subfield: 'Structural Oppression, Race & Gender',
    topic: 'Bettcher: Cissexist Double Bind ("Evil Deceivers and Make-Believers")',
    sourceAnchor: 'Talia Mae Bettcher, "Evil Deceivers and Make-Believers" (Hypatia, 2007)',
    stem: 'What destructive epistemic and existential double bind does Talia Mae Bettcher diagnose under cissexist norms of gender presentation ("reality enforcement")?',
    options: [
      'Trans people are pressured either to remain visibly out (and get dismissed as mere "make-believers" playing dress-up) or to pass without disclosure (and face violent accusation as "evil deceivers" hiding an allegedly "real" genital truth).',
      'Trans people are granted unquestioned supreme authority over all hospital policies.',
      'Legal passports automatically list three independent grammatical genders.',
      'Bettcher claims external clothing norms carry zero social meaning in daily life.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In "Evil Deceivers and Make-Believers" (2007), Bettcher shows how dominant society treats public gender presentation as a symbolic stand-in for hidden genitalia ("reality enforcement"). Consequently, a trans person is either mocked as a transparent "make-believer" or violently scapegoated as a fraudulent "deceiver"—a classic Frye-style double bind.',
    teachingTakeaway:
      'Bettcher pinpoints why passing vs. visibility is a no-win bind under cissexism: visible trans presentation gets invalidated as "pretend," while invisible passing gets vilified as "deception."',
    distractorAnalysis: {
      1: {
        trapName: 'Authority-Inversion Error',
        whyTempting: 'None.',
        refutation:
          'Bettcher documents routine medical and legal invalidation.',
      },
      2: {
        trapName: 'Statutory Red Herring',
        whyTempting: 'Mentions legal documents.',
        refutation:
          'The paper exposes informal social-epistemic violence and trans panic defenses.',
      },
      3: {
        trapName: 'Sign-Denial Misreading',
        whyTempting: 'None.',
        refutation:
          'Bettcher analyzes gender presentation precisely as heavily policed social signification.',
      },
    },
  },
  {
    id: 'soc-208',
    number: 208,
    tier: 'Basic',
    subfield: 'Trust, Norms, Conventions & Social Power',
    topic: 'Putnam: Bonding vs. Bridging Social Capital',
    sourceAnchor: 'Robert Putnam, Bowling Alone (2000), Chs. 1, 22',
    stem: 'How does Robert Putnam distinguish *bonding* social capital from *bridging* social capital?',
    options: [
      'Bonding social capital builds inward-looking solidarity within relatively homogeneous groups (reinforcing tight reciprocity), whereas bridging social capital links networks across diverse social, racial, or class cleavages.',
      'Bonding capital refers to corporate treasury bonds, whereas bridging capital refers to highway construction.',
      'Putnam believes only bridging capital builds genuine human trust.',
      'Bonding capital occurs exclusively inside international diplomacy.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Bowling Alone*, Putnam uses Xavier de Souza Briggs’s distinction: *bonding* ties (family, tight ethnic/religious clubs) act like sociological superglue offering vital mutual support yet risking sectarian exclusion; *bridging* ties act like sociological WD-40, spanning diverse communities to widen civic trust and opportunity.',
    teachingTakeaway:
      'Bonding glues your tight in-group together; bridging builds links across strangers—healthy democracies need both so solidarity doesn’t curdle into tribalism.',
    distractorAnalysis: {
      1: {
        trapName: 'Financial-Engineering Pun',
        whyTempting: 'Plays on "bonds," "bridges," and "capital."',
        refutation:
          'Putnam uses "social capital" for social networks, trust, and reciprocity norms.',
      },
      2: {
        trapName: 'Bonding-Dismissal Error',
        whyTempting: 'Bridging prevents sectarianism.',
        refutation:
          'Putnam stresses bonding social capital is essential for psychological resilience and mutual aid.',
      },
      3: {
        trapName: 'Diplomacy Narrowing',
        whyTempting: 'None.',
        refutation:
          'Everyday bowling leagues, choirs, and PTA clubs are Putnam’s central cases.',
      },
    },
  },
  {
    id: 'soc-209',
    number: 209,
    tier: 'Basic',
    subfield: 'Trust, Norms, Conventions & Social Power',
    topic: 'Sen: Adaptive Preferences Under Chronic Deprivation',
    sourceAnchor: 'Amartya Sen, Inequality Reexamined (1992); Development as Freedom (1999)',
    stem: 'Why does Amartya Sen warn social theorists and economists against relying solely on subjective "preference satisfaction" or reported happiness surveys to measure injustice?',
    options: [
      'Because people surviving chronic deprivation or subordination often adjust their expectations downward to avoid constant despair (*adaptive preferences*), leading them to report contentment despite lacking objective capabilities.',
      'Because Sen argues human beings never experience genuine happiness.',
      'Because psychological surveys violate mathematical rules of addition.',
      'Because Sen believes extreme poverty increases political freedom.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sen (alongside Martha Nussbaum and Jon Elster) introduces *adaptive preferences* to critique utilitarian welfare metrics: deprived laborers or subordinated spouses frequently scale down desires to match oppressive constraints, masking severe objective deficits in health, education, and civic voice behind cheerful survey replies.',
    teachingTakeaway:
      'Never equate "nobody’s complaining on the satisfaction survey" with justice—long-term oppression trains people to stop wanting what power blocks them from reaching.',
    distractorAnalysis: {
      1: {
        trapName: 'Hedonic-Nihilism Caricature',
        whyTempting: 'Critiques subjective utility.',
        refutation:
          'Sen values human happiness while insisting capabilities and substantive freedoms remain crucial objective benchmarks.',
      },
      2: {
        trapName: 'Methodological Fabrication',
        whyTempting: 'Mentions surveys.',
        refutation:
          'The defect is normative-epistemic (internalized lowering of expectations), not statistical arithmetic.',
      },
      3: {
        trapName: 'Freedom-Inversion Absurdity',
        whyTempting: 'None.',
        refutation:
          'In *Development as Freedom*, Sen defines poverty squarely as capability deprivation ("unfreedom").',
      },
    },
  },
  {
    id: 'soc-210',
    number: 210,
    tier: 'Intermediate',
    subfield: 'Social Ontology & Institutional Facts',
    topic: 'Bhaskar: Transformational Model of Social Activity (TMSA)',
    sourceAnchor: 'Roy Bhaskar, The Possibility of Naturalism (1979), Ch. 2',
    stem: 'How does Roy Bhaskar’s Transformational Model of Social Activity (TMSA) reject both atomistic individualism ("individuals create society from scratch") and mechanical structural determinism ("society creates robotic individuals")?',
    options: [
      'Social structures always pre-exist any living individual as inherited material/normative conditions, yet survive only insofar as ongoing human agency reproduces or transforms them.',
      'Social structures exist eternally in a non-human Platonic realm untouched by human labor.',
      'Each newborn generation creates an entirely brand-new language and economy from zero.',
      'Bhaskar denies that social structures constrain or enable human choices.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *The Possibility of Naturalism*, Bhaskar argues people do not marry in order to reproduce the nuclear family or work in order to reproduce capitalism; rather, pre-existing structures are both the *given medium* enabling intentional acts and the *unintended/transformed outcome* reproduced through ongoing activity.',
    teachingTakeaway:
      'Like speaking English: you didn’t invent English from scratch, yet English survives and evolves only because living speakers keep speaking and reshaping it.',
    distractorAnalysis: {
      1: {
        trapName: 'Platonist-Reification Trap',
        whyTempting: 'Structures pre-exist individuals.',
        refutation:
          'Bhaskar insists social structures are *activity-dependent* and historical—they vanish if human activity stops.',
      },
      2: {
        trapName: 'Ex-Nihilo Individualism',
        whyTempting: 'Highlights human creation.',
        refutation:
          'That voluntarist creation myth is the exact error Bhaskar refutes.',
      },
      3: {
        trapName: 'Structure-Denial Error',
        whyTempting: 'None.',
        refutation:
          'Bhaskar’s critical realism treats social structures as genuinely causally efficacious.',
      },
    },
  },
  {
    id: 'soc-211',
    number: 211,
    tier: 'Intermediate',
    subfield: 'Collective Agency & Group Minds',
    topic: 'Rovane: Group Persons via Commitment to Overall Rational Unity',
    sourceAnchor: 'Carol Rovane, The Bounds of Agency (1998), Ch. 4',
    stem: 'On what ethical-rational criterion does Carol Rovane argue that multiple individual human beings can constitute a single "group person"?',
    options: [
      'When two humans undergo surgical bodily fusion into one organism',
      'When multiple humans jointly commit to achieve *overall rational unity* within a shared set of coordinated thoughts, intentions, and long-term projects—operating from one unified rational point of view',
      'Whenever two strangers stand inside the same crowded subway car simultaneously',
      'Whenever a legal judge grants tax-exempt corporate registration papers',
    ],
    correctIndex: 1,
    correctExplanation:
      'In *The Bounds of Agency*, Rovane decouples personhood from single-biological-animal identity (contra animalism): a person is constituted wherever there is a commitment to deliberate, resolve contradictions, and pursue projects within one rationally unified agency—making group persons philosophically coherent.',
    teachingTakeaway:
      'For Rovane, personhood tracks *unity of rational deliberation* rather than biological skin boundaries—two humans pooling projects into one unified rational standpoint act as one group person.',
    distractorAnalysis: {
      0: {
        trapName: 'Biological-Organism Literalism',
        whyTempting: 'Parfit/Olson debate bodily identity.',
        refutation:
          'Rovane defends an explicitly *ethical-rational* neo-Lockean criterion independent of shared biological flesh.',
      },
      2: {
        trapName: 'Spatial-Aggregate Collapse',
        whyTempting: 'Crowd co-presence.',
        refutation:
          'Subway passengers hold conflicting separate projects with zero commitment to overall rational unity.',
      },
      3: {
        trapName: 'Legal-Fiction Reduction',
        whyTempting: 'Corporate law uses "personhood."',
        refutation:
          'Rovane constructs a genuine metaphysical/ethical theory of *group persons*, not mere statutory legal shorthand.',
      },
    },
  },
  {
    id: 'soc-212',
    number: 212,
    tier: 'Intermediate',
    subfield: 'Social Construction, Kinds & Ideology',
    topic: 'Gramsci: Cultural Hegemony vs. Pure Coercive Domination',
    sourceAnchor: 'Antonio Gramsci, Selections from the Prison Notebooks (1929–1935)',
    stem: 'What distinguishes Antonio Gramsci’s concept of "cultural hegemony" from rule by naked police or military violence?',
    options: [
      'Hegemony means ruling blocs obtain active moral, intellectual, and "common-sense" consent from subordinate classes through civil-society institutions (schools, churches, media, unions), framing elite interests as universal common sense.',
      'Hegemony means subordinate workers control all newspapers and armies.',
      'Gramsci argues police and military institutions never exist in capitalist states.',
      'Hegemony is purely genetic dominance inside biological ecosystems.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Gramsci contrasts the *political society* (coercive state apparatus: police, courts, army) with *civil society* (schools, press, cultural associations), showing modern ruling blocs endure chiefly by manufacturing *consent* ("hegemony") so their worldview becomes everyday "common sense" among the ruled.',
    teachingTakeaway:
      'Coercion rules when consent fails; *hegemony* rules smoothly before a baton is ever raised by defining what feels like obvious "common sense."',
    distractorAnalysis: {
      1: {
        trapName: 'Power-Inversion Error',
        whyTempting: 'Gramsci encourages building *counter-hegemony*.',
        refutation:
          'Dominant cultural hegemony reflects ruling-bloc leadership until challenged by counter-hegemonic "organic intellectuals."',
      },
      2: {
        trapName: 'State-Coercion Denial',
        whyTempting: 'Focuses on consent.',
        refutation:
          'Gramsci famously defines the integral state as "hegemony protected by the armor of coercion."',
      },
      3: {
        trapName: 'Biological Misreading',
        whyTempting: 'None.',
        refutation:
          'Hegemony is a socio-political Marxist category, not ecology.',
      },
    },
  },
  {
    id: 'soc-213',
    number: 213,
    tier: 'Intermediate',
    subfield: 'Social Construction, Kinds & Ideology',
    topic: 'Althusser: Interpellation & Ideological State Apparatuses',
    sourceAnchor: 'Louis Althusser, "Ideology and Ideological State Apparatuses" (1970)',
    stem: 'What does Louis Althusser illustrate with his famous example of a police officer shouting "Hey, you there!" on the street and a passerby turning around?',
    options: [
      'That criminal law applies only to loud vocal commands in urban parks.',
      'That ideology *interpellates* ("hails") concrete individuals into pre-constituted *subjects*—so by recognizing ourselves in institutional hails (citizen, student, consumer, suspect), we freely step into scripted social roles.',
      'That individuals already possess fully autonomous pre-social identities wholly untouched by schools or families.',
      'That Repressive State Apparatuses operate purely via gentle classroom persuasion.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In his 1970 ISAs essay, Althusser argues "ideology interpellates individuals as subjects": schools, media, churches, and legal rituals hail us into recognizable identities so completely that we feel like autonomous originators of actions already structured for institutional reproduction.',
    teachingTakeaway:
      'When you turn around to answer "Hey, citizen/student/consumer!", you enact Althusserian *interpellation*—accepting an institutional identity slot as your own natural self.',
    distractorAnalysis: {
      0: {
        trapName: 'Literal-Policing Trap',
        whyTempting: 'Uses a police officer metaphor.',
        refutation:
          'Althusser stresses the police officer is a "tiny theoretical theater" illustrating how schools, families, and churches hail subjects daily.',
      },
      2: {
        trapName: 'Pre-Social Subject Myth',
        whyTempting: 'Contrast view.',
        refutation:
          'Althusser explicitly argues there is *no* pre-ideological autonomous subject; one is "always-already" interpellated.',
      },
      3: {
        trapName: 'RSA-ISA Reversal',
        whyTempting: 'Mixes up Althusser’s pair.',
        refutation:
          'Repressive State Apparatuses (army, police, prisons) function primarily by violence; Ideological State Apparatuses (schools, religion, family) function primarily by ideology.',
      },
    },
  },
  {
    id: 'soc-214',
    number: 214,
    tier: 'Intermediate',
    subfield: 'Epistemic Injustice & Silencing',
    topic: 'Lackey: Distributive Credibility Excess in Comparative Testimonial Contests',
    sourceAnchor: 'Jennifer Lackey, "Credibility and the Distribution of Epistemic Goods" (2018); "False Confessions" (2020)',
    stem: 'Why does Jennifer Lackey argue against Miranda Fricker’s early view that isolated *credibility excess* leaves epistemic justice intact?',
    options: [
      'Because credibility is often comparative and *zero-sum* in legal or institutional disputes—so awarding unwarranted credibility excess to a privileged authority (such as a police officer or prestigious executive) automatically imposes an unjust credibility deficit on competing marginalized witnesses.',
      'Because Lackey believes no speaker should ever be believed by any listener.',
      'Because Lackey denies that police testimony is ever admissible in court.',
      'Because Fricker argued every witness receives 100% infinite credibility.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Lackey (echoing José Medina’s distributive insight) shows in false-confession and courtroom contexts that credibility isn’t distributed in isolated vacuums: inflated epistemic trust in high-status actors systematically crowds out and discredits marginalized accusers or defendants.',
    teachingTakeaway:
      'In a courtroom or HR inquiry where one side’s word contradicts the other’s, giving the prestigious speaker unwarranted credibility excess *steals* credibility from the marginalized speaker.',
    distractorAnalysis: {
      1: {
        trapName: 'Testimonial-Skepticism Error',
        whyTempting: 'Critiques excess trust.',
        refutation:
          'Lackey is a leading epistemologist of testimony defending rational testimonial knowledge.',
      },
      2: {
        trapName: 'Evidentiary-Ban Fabrication',
        whyTempting: 'None.',
        refutation:
          'Lackey challenges *unearned* excess deference, not admissibility rules altogether.',
      },
      3: {
        trapName: 'Fricker-Misreading',
        whyTempting: 'None.',
        refutation:
          'Fricker argued credibility isn’t strictly finite like cash, which Lackey refutes for adversarial institutional contests.',
      },
    },
  },
  {
    id: 'soc-215',
    number: 215,
    tier: 'Intermediate',
    subfield: 'Epistemic Injustice & Silencing',
    topic: 'Carel & Kidd: Epistemic Injustice in Biomedical Healthcare',
    sourceAnchor: 'Havi Carel & Ian James Kidd, "Epistemic Injustice in Healthcare" (2014)',
    stem: 'In Havi Carel and Ian James Kidd’s analysis of contemporary medical practice, why are chronically ill patients especially vulnerable to *both* testimonial and hermeneutical injustice?',
    options: [
      'Because modern physicians lack training in human anatomy.',
      'Because clinical authority often privileges quantitative lab metrics while dismissing patients’ embodied illness narratives as "irrational/hysterical" (testimonial), and lacks shared phenomenological categories to express lived chronic pain or fatigue (hermeneutical).',
      'Because patients refuse to describe their physical symptoms to doctors.',
      'Because medical schools teach exclusively holistic herbal medicine.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Carel and Kidd apply Fricker to clinical medicine: "pathocentric" stereotypes treat sick or disabled patients as emotionally compromised or cognitively unreliable (deflating testimonial credibility), while purely reductive biomedical vocabularies marginalize lived phenomenological expressions of suffering (producing hermeneutical gaps).',
    teachingTakeaway:
      'When a test result reads "normal" and a clinician tells a chronic-pain patient "it’s all anxiety," Carel & Kidd show testimonial dismissal and hermeneutical poverty colliding inside the clinic.',
    distractorAnalysis: {
      0: {
        trapName: 'Competence-Denial Caricature',
        whyTempting: 'Critiques physicians.',
        refutation:
          'Carel & Kidd affirm biomedical expertise while showing third-person biomarkers alone overlook first-person illness phenomenology.',
      },
      2: {
        trapName: 'Patient-Blaming Inversion',
        whyTempting: 'None.',
        refutation:
          'Patients routinely try to articulate symptoms, only to be silenced or dismissed.',
      },
      3: {
        trapName: 'Historical Inversion',
        whyTempting: 'None.',
        refutation:
          'Their diagnosis targets hyper-biomedical objectivism, not herbalism.',
      },
    },
  },
  {
    id: 'soc-216',
    number: 216,
    tier: 'Intermediate',
    subfield: 'Recognition, Redistribution & Critical Theory',
    topic: 'Habermas: Pragmatic Presuppositions of the Ideal Speech Situation',
    sourceAnchor: 'Jürgen Habermas, Moral Consciousness and Communicative Action (1983), Ch. 3',
    stem: 'Why does Jürgen Habermas insist the "ideal speech situation" is NOT a utopian fantasy land already realized in parliament, but a *counterfactual pragmatic presupposition* of serious argument?',
    options: [
      'Because anyone who genuinely tries to *convince* another through reasons rather than force must implicitly presuppose no relevant participant is excluded, everyone has equal voice, and only the "unforced force of the better argument" decides.',
      'Because Habermas holds parliamentary politicians never tell tactical lies.',
      'Because discourse ethics bans all emotional expression from politics.',
      'Because Habermas believes spoken language cannot express normative disagreements.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Habermas derives universal discourse norms via "performative contradiction": you cannot sincerely say "Let’s settle this with pure reasons—and by the way, I’m silencing half the room at gunpoint" without contradicting what argumentation itself presupposes—giving critics an immanent yardstick against real-world exclusions.',
    teachingTakeaway:
      'Even when real meetings are rigged, the very act of claiming "my argument is rational" commits you counterfactually to inclusive, coercion-free justification.',
    distractorAnalysis: {
      1: {
        trapName: 'Naive-Optimism Caricature',
        whyTempting: 'Sounds idealistic.',
        refutation:
          'Calling it *counterfactual* expressly acknowledges real-world distortion and power asymmetry.',
      },
      2: {
        trapName: 'Anti-Emotion Error',
        whyTempting: 'Focuses on "better argument."',
        refutation:
          'Habermas recognizes authentic expressive claims alongside truth and moral rightness.',
      },
      3: {
        trapName: 'Semantic-Skepticism Inversion',
        whyTempting: 'None.',
        refutation:
          'Communicative rationality relies fundamentally on language’s capacity to test disputed validity claims.',
      },
    },
  },
  {
    id: 'soc-217',
    number: 217,
    tier: 'Intermediate',
    subfield: 'Recognition, Redistribution & Critical Theory',
    topic: 'Benjamin: Critique of Linear Progress & "Homogeneous Empty Time"',
    sourceAnchor: 'Walter Benjamin, "On the Concept of History" / "Theses on the Philosophy of History" (1940)',
    stem: 'In Walter Benjamin’s "Theses on the Philosophy of History" (1940), why does he attack deterministic nineteenth-century narratives of "inevitable historical progress" through "homogeneous, empty time"?',
    options: [
      'Because treating history as an automatic escalator upward breeds political complacency in the face of catastrophe (like fascism) and writes history strictly from the standpoint of the victors, erasing the unredeemed struggles of past oppressed generations.',
      'Because Benjamin denies that physical clocks or calendars measure minutes accurately.',
      'Because Benjamin endorses laissez-faire market optimism as morally flawless.',
      'Because Benjamin believes historical memory has no political value in the present.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Written as Nazism swept Europe, Benjamin’s Thesis VII–XIII critique both social-democratic evolutionary determinism and historicist empathy with victors ("there is no document of civilization which is not at the same time a document of barbarism"), demanding that historical materialists "brush history against the grain."',
    teachingTakeaway:
      'History isn’t an automatic victory march—Benjamin warns that complacency about "inevitable progress" disarms resistance and buries the vanquished.',
    distractorAnalysis: {
      1: {
        trapName: 'Horological Literalism',
        whyTempting: 'Mentions "empty time."',
        refutation:
          '"Homogeneous empty time" critiques *teleological historicism*, not mechanical wristwatches.',
      },
      2: {
        trapName: 'Optimism Reversal',
        whyTempting: 'None.',
        refutation:
          'Benjamin fiercely attacks nineteenth-century industrial progressivism.',
      },
      3: {
        trapName: 'Presentism Inversion',
        whyTempting: 'None.',
        refutation:
          'Redemptive solidarity with past defeated struggles ("weak messianic power") is the core engine of Benjamin’s ethics.',
      },
    },
  },
  {
    id: 'soc-218',
    number: 218,
    tier: 'Intermediate',
    subfield: 'Structural Oppression, Race & Gender',
    topic: 'Alcoff: Political Risks of Both "Speaking For" and Retreating Into Self',
    sourceAnchor: 'Linda Martín Alcoff, "The Problem of Speaking for Others" (Cultural Critique, 1991–92)',
    stem: 'What conclusion does Linda Martín Alcoff draw after dissecting the epistemic and political dangers of privileged speakers "speaking for" marginalized groups?',
    options: [
      'Privileged allies should unconditionally speak over marginalized leaders whenever possible.',
      'Total retreat into "I will speak only for myself" fails just as badly—because social locations are interconnected and refusing to speak out against injustice abdicates political responsibility; instead, speakers must interrogate their location, invite accountability, and share/cede platforms carefully.',
      'Spoken testimony can never cross group boundaries under any circumstance.',
      'Alcoff concludes that social location has zero influence on how audiences interpret speech.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Rejecting both arrogant paternalism and comfortable "retreat" individualism, Alcoff shows that silence by privileged academics/citizens can itself function as a privileged dodge from fighting oppression. Responsible speech requires analyzing who is speaking, whose voice is displaced, and remaining open to critique.',
    teachingTakeaway:
      'Neither hijack marginalized microphones *nor* wash your hands behind "I can only speak for myself"—Alcoff demands accountable solidarity rather than comfortable silence.',
    distractorAnalysis: {
      0: {
        trapName: 'Paternalism Inversion',
        whyTempting: 'Supports political engagement.',
        refutation:
          'Alcoff explicitly condemns paternalistic speaking-for that re-inscribes domination.',
      },
      2: {
        trapName: 'Solipsistic-Silence Trap',
        whyTempting: 'Common misreading of standpoint theory.',
        refutation:
          'Alcoff specifically refutes this absolute ban as politically irresponsible.',
      },
      3: {
        trapName: 'Neutrality Myth',
        whyTempting: 'None.',
        refutation:
          'Social location fundamentally shapes both meaning and uptake in Alcoff’s account.',
      },
    },
  },
  {
    id: 'soc-219',
    number: 219,
    tier: 'Intermediate',
    subfield: 'Structural Oppression, Race & Gender',
    topic: 'Narayan: Anti-Essentialist Critique of Both Western Stereotypes and Cultural Nationalism',
    sourceAnchor: 'Uma Narayan, "Essence of Culture and a Sense of History" (Hypatia, 1998)',
    stem: 'How does Uma Narayan expose a hidden structural parallel between Western colonial gender stereotypes and domestic "Third World" cultural traditionalism?',
    options: [
      'Both camps treat non-Western cultures as static, ahistorical, monolithic "essences"—either condemning "barbaric unchanging Eastern tradition" from outside or branding internal feminist dissenters as "inauthentic Westernized traitors" from within.',
      'Both camps advocate immediate global abolition of all religious and linguistic customs.',
      'Narayan argues colonial empires never existed outside Europe.',
      'Narayan claims all women across the globe face identical concrete problems with zero historical variation.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In "Essence of Culture and a Sense of History" (1998), Narayan exposes *cultural essentialism* as a symmetrical trap: colonialists froze "Indian" or "Islamic" culture into timeless backward essences, and reactionary elites inverted the same myth—treating local feminist struggles as foreign imports rather than endogenous historical contestation.',
    teachingTakeaway:
      'Colonialists and fundamentalists often share one false premise: pretending non-Western cultures are frozen monoliths where internal feminists don’t authentically belong.',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Culture Caricature',
        whyTempting: 'Critiques essentialism.',
        refutation:
          'Narayan defends dynamic, contested cultural histories rather than erasing culture.',
      },
      2: {
        trapName: 'Colonial-Denial Absurdity',
        whyTempting: 'None.',
        refutation:
          'Postcolonial history is foundational to Narayan’s entire analysis.',
      },
      3: {
        trapName: 'Gender-Essentialism Error',
        whyTempting: 'Opposes cultural essentialism.',
        refutation:
          'Narayan critiques *both* gender essentialism and cultural essentialism simultaneously.',
      },
    },
  },
  {
    id: 'soc-220',
    number: 220,
    tier: 'Intermediate',
    subfield: 'Trust, Norms, Conventions & Social Power',
    topic: 'Schelling: Macro-Segregation From Mild Micro-Preferences',
    sourceAnchor: 'Thomas Schelling, Micromotives and Macrobehavior (1978), Ch. 4',
    stem: 'What counterintuitive social-ontological lesson emerges from Thomas Schelling’s classic checkerboard segregation model?',
    options: [
      'Complete neighborhood segregation occurs only when 100% of residents harbor fanatical racist hatred demanding zero mixed neighbors.',
      'Mild, seemingly tolerant micro-preferences (such as wanting at least 30–40% similar neighbors so as not to feel isolated) can cascade dynamically into near-total macro-segregation that *nobody individually wanted*.',
      'Residential geography changes purely due to tectonic plate drift.',
      'Individual preferences have zero causal connection to collective demographic patterns.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Schelling demonstrated mathematically on a checkerboard grid that if households move only when their local neighborhood dips below even a modest same-group threshold (say one-third), each move shifts ratios for remaining neighbors, triggering an emergent macro-tipping cascade into extreme segregation.',
    teachingTakeaway:
      'You cannot read collective macro-patterns straight off individual hearts: mild local preferences ("just don’t make me a 10% minority") can manufacture total segregation nobody aimed at.',
    distractorAnalysis: {
      0: {
        trapName: 'Intention-Outcome Conflation',
        whyTempting: 'Assumes extreme outcomes require extreme intentions.',
        refutation:
          'Schelling’s model is famous precisely for breaking the 1-to-1 match between micro-intentions and macro-structure.',
      },
      2: {
        trapName: 'Geological Red Herring',
        whyTempting: 'None.',
        refutation:
          'Moves represent human household relocation choices.',
      },
      3: {
        trapName: 'Macro-Autonomy Absurdity',
        whyTempting: 'Emphasizes unintended emergence.',
        refutation:
          'Micro-preferences drive the dynamic—just nonlinearly rather than linearly.',
      },
    },
  },
  {
    id: 'soc-221',
    number: 221,
    tier: 'Intermediate',
    subfield: 'Trust, Norms, Conventions & Social Power',
    topic: 'Bourdieu vs. Putnam: Social Capital as Exclusionary Class Leverage',
    sourceAnchor: 'Pierre Bourdieu, "The Forms of Capital" (1986); Robert Putnam (2000)',
    stem: 'How does Pierre Bourdieu’s critical concept of "social capital" differ sharply from Robert Putnam’s civic-republican emphasis?',
    options: [
      'Putnam treats social capital as public civic glue (bowling leagues, neighborhood trust) enhancing democratic cooperation, whereas Bourdieu treats social capital as durable exclusive networks ("old boys’ clubs," elite alumni ties) that concentrate institutional backing and reproduce class inequality.',
      'Bourdieu argues social networks help poor families effortlessly outcompete billionaires.',
      'Putnam defines social capital strictly as liquid gold reserves in central banks.',
      'Bourdieu denies that economic capital and social networks ever convert into one another.',
    ],
    correctIndex: 0,
    correctExplanation:
      'While Putnam emphasizes horizontal civic participation boosting community health, Bourdieu’s 1986 essay analyzes social capital alongside economic and cultural capital as a weapon of *class reproduction*: membership in elite networks multiplies returns on other capitals while shutting out outsiders.',
    teachingTakeaway:
      '"Who you know" isn’t just friendly civic trust (Putnam)—in Bourdieu, elite social networks function as gated multipliers locking privilege inside families and alumni clubs.',
    distractorAnalysis: {
      1: {
        trapName: 'Upward-Mobility Inversion',
        whyTempting: 'Networking sometimes helps upward mobility.',
        refutation:
          'Bourdieu focuses specifically on how elite social capital reproduces inherited stratification.',
      },
      2: {
        trapName: 'Bullion Literalism',
        whyTempting: 'Uses "capital."',
        refutation:
          'Both sociologists analyze relational trust/network resources rather than physical bullion.',
      },
      3: {
        trapName: 'Capital-Silo Error',
        whyTempting: 'Distinguishes three forms of capital.',
        refutation:
          'Inter-convertibility among economic, cultural, and social capital is the central mechanism of Bourdieu’s 1986 essay.',
      },
    },
  },
  {
    id: 'soc-222',
    number: 222,
    tier: 'Intermediate',
    subfield: 'Collective Agency & Group Minds',
    topic: 'Gold & Sugden: Team Reasoning in Coordination Games',
    sourceAnchor: 'Natalie Gold & Robert Sugden, "Collective Intentions and Team Agency" (Journal of Philosophy, 2007)',
    stem: 'How does Natalie Gold and Robert Sugden’s theory of "team reasoning" explain why two rational drivers or players pick the mutually best Hi-Lo outcome (10,10) over (1,1) when standard individual Nash best-response logic fails to break the tie?',
    options: [
      'Each player violates rationality completely and guesses blindly.',
      'A central dictator forces both players at gunpoint to pick (10,10).',
      'Players shift their unit of practical agency from "what should *I* do given what you do?" to "what profile should *we* choose to achieve our team’s best outcome, and what is my part in it?"',
      'Both players assume the payoff matrix pays identical amounts for every choice.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Hi-Lo, (High, High) yields (10,10) and (Low, Low) yields (1,1)—both are strict Nash equilibria, so pure individual best-response reasoning cannot tell you which to play unless you already expect the other’s choice! Gold and Sugden (building on Bacharach and Sugden) show *team reasoning* resolves this by shifting the practical question from "I" to "we."',
    teachingTakeaway:
      'Even in pure cooperation with zero conflict of interest, asking "what maximizes *my* outcome given yours?" can stall—shifting to *team reasoning* ("what’s best for *us*?") unlocks coordination instantly.',
    distractorAnalysis: {
      0: {
        trapName: 'Irrationality Misreading',
        whyTempting: 'Breaks orthodox individualist Nash axioms.',
        refutation:
          'Team reasoning is rigorously formalizable as rational *group-level* optimization.',
      },
      1: {
        trapName: 'External-Dictator Error',
        whyTempting: 'None.',
        refutation:
          'Team reasoning operates internally through participants’ *we*-framed agency.',
      },
      3: {
        trapName: 'Payoff-Flatness Error',
        whyTempting: 'None.',
        refutation:
          'The whole puzzle depends on (10,10) dominating (1,1).',
      },
    },
  },
  {
    id: 'soc-223',
    number: 223,
    tier: 'Advanced',
    subfield: 'Social Ontology & Institutional Facts',
    topic: 'Archer vs. Giddens: Analytical Dualism vs. Central Conflation',
    sourceAnchor: 'Margaret Archer, Realist Social Theory: The Morphogenetic Approach (1995), Chs. 3–6',
    stem: 'Why does Margaret Archer accuse Anthony Giddens’s "structuration theory" of *central conflation* between structure and agency?',
    options: [
      'Because Giddens fuses structure and agency into an inseparable "duality" existing only at the instant of action—making it impossible to study empirically how pre-existing structures temporally constrain agents *before* agents either reproduce or alter those structures (*morphogenesis*).',
      'Because Giddens claims human agents never act intentionally inside institutions.',
      'Because Archer argues social structures are completely unaffected by human actions across centuries.',
      'Because Giddens restricts structuration exclusively to geological formations.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Realist Social Theory* (1995), Archer develops *analytical dualism*: whereas Giddens treats structure as only virtual memory traces instantiated simultaneously in action (eliding their temporal independence), Archer insists structure necessarily *predates* the action that transforms it and post-dates it as structural elaboration—making causal-temporal tracing possible.',
    teachingTakeaway:
      'If you melt structure and agency into one indivisible instant (Giddens), you lose the movie-timeline showing how yesterday’s unequal structure constrains today’s actors before tomorrow’s reform (Archer).',
    distractorAnalysis: {
      1: {
        trapName: 'Agency-Erasure Caricature',
        whyTempting: 'Critiques Giddens.',
        refutation:
          'Giddens strongly champions "knowledgeable agents"; Archer critiques the *inseparable fusion* of agency and structure, not erasure of agency.',
      },
      2: {
        trapName: 'Structural-Fatalism Error',
        whyTempting: 'Emphasizes pre-existing structure.',
        refutation:
          'Archer’s entire *morphogenetic cycle* models how human agency transforms structures over time.',
      },
      3: {
        trapName: 'Geological Literalism',
        whyTempting: 'None.',
        refutation:
          'Structuration is purely a social-theoretical concept.',
      },
    },
  },
  {
    id: 'soc-224',
    number: 224,
    tier: 'Advanced',
    subfield: 'Social Ontology & Institutional Facts',
    topic: 'Katherine Ritchie: Organized vs. Feature Social Groups',
    sourceAnchor: 'Katherine Ritchie, "What are Groups?" (Philosophical Studies, 2013); "Social Structures and the Ontology of Social Groups" (2020)',
    stem: 'How does Katherine Ritchie’s ontology of social groups distinguish "organized groups" (like a symphony orchestra or Supreme Court) from "feature groups" (like racialized or gendered groups)?',
    options: [
      'Organized groups are wholly fictional myths whereas feature groups are physically real.',
      'Organized groups are realized as *structures* with interrelated functional roles/nodes and joint intentions, whereas feature groups are social kinds defined by possessing socially significant shared traits or external positioning without an internal role-structure.',
      'Feature groups always hold annual executive board elections.',
      'Organized groups require biological blood kinship among all members.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In her influential 2013–2020 papers, Ritchie diagnoses why one single definition fails all social groups: a basketball team or court (*organized group*) has an internal functional structure (point guard, chief justice) persisting across personnel turnover, whereas Black people or women (*feature groups*) form real social kinds without joint role-assignment or organizational bylaws.',
    teachingTakeaway:
      'Don’t model gender or race on a chess club, and don’t model a corporation on an unorganized demographic trait—Ritchie separates *structural role-networks* from *social-position feature kinds*.',
    distractorAnalysis: {
      0: {
        trapName: 'Fictionalism Inversion',
        whyTempting: 'None.',
        refutation:
          'Ritchie is a realist about *both* types of social groups.',
      },
      2: {
        trapName: 'Organization-Projection Error',
        whyTempting: 'Confuses the two types.',
        refutation:
          'Lack of internal executive governance is precisely what marks *feature* groups apart from organized groups.',
      },
      3: {
        trapName: 'Kinship Fabrication',
        whyTempting: 'None.',
        refutation:
          'Courts, bands, and firms recruit across non-kin members via functional roles.',
      },
    },
  },
  {
    id: 'soc-225',
    number: 225,
    tier: 'Advanced',
    subfield: 'Collective Agency & Group Minds',
    topic: 'Huebner: Distributed Macrocognition Without Group Qualia',
    sourceAnchor: 'Bryce Huebner, Macrocognition: A Theory of Distributed Minds and Collective Intentionality (2014)',
    stem: 'Why does Bryce Huebner defend genuine "macrocognition" across tightly coupled human–artifact teams (such as ship navigation crews or scientific labs) while stopping short of attributing phenomenal consciousness to collectives?',
    options: [
      'Because distributed computational and representational coordination across diverse sub-systems can implement real collective cognitive states even when there is no unified phenomenological "what it is like" to be the group.',
      'Because Huebner proves human individuals possess zero conscious experiences either.',
      'Because ship navigation teams never use instruments, charts, or communication.',
      'Because collective cognition violates the laws of physics.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Drawing on Hutchins’s *Cognition in the Wild* and cognitive science, Huebner argues in *Macrocognition* (2014) that genuine group-level cognitive representations occur whenever sub-personal and interpersonal computational subsystems integrate reliably—without needing spooky unified collective *qualia* (mirroring List & Pettit’s separation of agency from phenomenal consciousness).',
    teachingTakeaway:
      'A cockpit or research lab can genuinely *compute and remember* as a distributed macrocognitive system without having inner feelings like "how it feels to be Boeing."',
    distractorAnalysis: {
      1: {
        trapName: 'Individual-Illusionism Leap',
        whyTempting: 'Skeptical of group qualia.',
        refutation:
          'Huebner limits phenomenal skepticism to *macro-collectives*, not individual human phenomenology.',
      },
      2: {
        trapName: 'Artifact-Exclusion Error',
        whyTempting: 'None.',
        refutation:
          'Instruments, radar charts, and external representations are constitutive components of Huebnerian macrocognition.',
      },
      3: {
        trapName: 'Physics Nonsense',
        whyTempting: 'None.',
        refutation:
          'Huebner offers a thoroughly naturalistic cognitive-science defense of collective cognition.',
      },
    },
  },
  {
    id: 'soc-226',
    number: 226,
    tier: 'Advanced',
    subfield: 'Collective Agency & Group Minds',
    topic: 'Blomberg: Relaxing Common Knowledge in Shared Intention',
    sourceAnchor: 'Olle Blomberg, "Common Knowledge and Reductionism about Shared Agency" (Australasian Journal of Philosophy, 2016)',
    stem: 'What philosophical problem does Olle Blomberg identify in Michael Bratman’s requirement that shared agency demands full "common knowledge" among participants?',
    options: [
      'Blomberg argues common knowledge requires telepathic radio signals.',
      'Blomberg proves no two humans have ever shared an intention to walk together.',
      'Blomberg shows agents can genuinely act together even when one partner doubts whether higher-order nested beliefs ("she knows that I know that she knows...") hold—so requiring full common knowledge makes shared agency over-demanding.',
      'Blomberg insists only corporate lawyers can achieve shared agency.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In his 2016 *Australasian Journal of Philosophy* paper, Olle Blomberg constructs counterexamples where agents coordinate and mesh subplans successfully despite asymmetric uncertainty about whether their partner knows they know—arguing Bratmanian shared agency needs looser mutual epistemic access rather than infinite-level common knowledge.',
    teachingTakeaway:
      'Infinite "I know that you know that I know" towers look neat on paper, yet real partners share plans even with modest uncertainty about higher-order mutual awareness.',
    distractorAnalysis: {
      0: {
        trapName: 'Telepathy Fabrication',
        whyTempting: 'None.',
        refutation:
          'Common knowledge is an epistemic-logic idealization, not telepathy.',
      },
      1: {
        trapName: 'Shared-Agency Denial',
        whyTempting: 'Critiques Bratman’s conditions.',
        refutation:
          'Blomberg affirms shared agency occurs routinely—precisely why Bratman’s strict common-knowledge requirement must be weakened.',
      },
      3: {
        trapName: 'Legalistic Red Herring',
        whyTempting: 'None.',
        refutation:
          'Blomberg focuses on everyday dyadic cooperation.',
      },
    },
  },
  {
    id: 'soc-227',
    number: 227,
    tier: 'Advanced',
    subfield: 'Social Construction, Kinds & Ideology',
    topic: 'Haslanger: Social Structures as Interlocking Practice Networks',
    sourceAnchor: 'Sally Haslanger, "What is a Social Practice?" (Royal Institute of Philosophy Supplements, 2018)',
    stem: 'How does Sally Haslanger define a "social structure" so that systemic injustice can persist even if every current occupant harbors benign intentions?',
    options: [
      'As an unchangeable biological instinct passed through chromosomes',
      'As a purely linguistic mistake curable by editing school dictionaries',
      'As an invisible supernatural curse detached from physical resources',
      'As a network of interlocking social practices—mutually reinforcing cultural schemas and material resource distributions—whose structural positions constrain incumbents regardless of personal malice.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In "What is a Social Practice?" (2018), Haslanger conceives structures as relational networks of nodes occupied by agents navigating entrenched practices (schemas + resources): even decent individuals stepping into landlord, manager, or consumer nodes reproduce unequal outcomes because resource payoffs and default scripts steer them.',
    teachingTakeaway:
      'Structural injustice doesn’t need villains inside every seat—interlocking schemas and material incentives keep reproducing hierarchy whenever ordinary actors fill the nodes.',
    distractorAnalysis: {
      0: {
        trapName: 'Biological-Determinism Trap',
        whyTempting: 'Structures endure across generations.',
        refutation:
          'Haslanger models structures as historically contingent socio-material practices.',
      },
      1: {
        trapName: 'Lexical-Idealism Error',
        whyTempting: 'Schemas involve concepts.',
        refutation:
          'Structures pair symbolic schemas symmetrically with real *material resources* (wages, transit, zoning).',
      },
      2: {
        trapName: 'Mystical-Emergence Caricature',
        whyTempting: 'None.',
        refutation:
          'Haslanger offers a completely secular, material-practice ontology.',
      },
    },
  },
  {
    id: 'soc-228',
    number: 228,
    tier: 'Advanced',
    subfield: 'Epistemic Injustice & Silencing',
    topic: 'Rebecca Mason: Dominant Unknowing vs. Non-Dominant Hermeneutical Resources',
    sourceAnchor: 'Rebecca Mason, "Two Kinds of Unknowing" (Hypatia, 2011)',
    stem: 'Building on Miranda Fricker and Charles Mills, what critical distinction does Rebecca Mason draw between "two kinds of unknowing" in hermeneutical marginalization?',
    options: [
      'Forgetting arithmetic formulas versus forgetting historical birthdays',
      'Scientific ignorance in physics versus poetic ambiguity in literature',
      'Unknowing that harms wealthy elites versus unknowing that benefits oppressed communities',
      'Gap-based ignorance where *no* interpretive resource exists anywhere, versus systematically maintained dominant unknowing that ignores or suppresses non-dominant hermeneutical resources already flourishing inside marginalized communities.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In "Two Kinds of Unknowing" (2011), Mason distinguishes Fricker’s focus on universal collective conceptual lacunae from Millsian *white/dominant ignorance*: marginalized knowers frequently understand their oppression richly through community idioms, yet dominant institutions systematically block those concepts from public uptake.',
    teachingTakeaway:
      'Don’t confuse *nobody knew* with *those in power refused to know*—Mason bridges Fricker and Mills to show dominant ignorance actively obscures existing subaltern knowledge.',
    distractorAnalysis: {
      0: {
        trapName: 'Trivia-Memory Trivialization',
        whyTempting: 'Uses "unknowing."',
        refutation:
          'Mason analyzes structural epistemic marginalization, not casual forgetfulness.',
      },
      1: {
        trapName: 'Disciplinary-Split Red Herring',
        whyTempting: 'None.',
        refutation:
          'Both forms concern social-political injustice.',
      },
      2: {
        trapName: 'Power-Inversion Error',
        whyTempting: 'None.',
        refutation:
          'Dominant unknowing serves privileged insulation while harming subordinated groups.',
      },
    },
  },
  {
    id: 'soc-229',
    number: 229,
    tier: 'Advanced',
    subfield: 'Epistemic Injustice & Silencing',
    topic: 'Nguyen: Epistemic Bubbles vs. Echo Chambers',
    sourceAnchor: 'C. Thi Nguyen, "Echo Chambers and Epistemic Bubbles" (Episteme, 2020)',
    stem: 'Why does C. Thi Nguyen argue that simply exposing members of an *echo chamber* to accurate outside facts often *strengthens* their false beliefs, whereas doing so in an *epistemic bubble* usually works?',
    options: [
      'Because epistemic bubbles require paid monthly subscriptions while echo chambers are free.',
      'Because echo chambers exist exclusively inside ancient Roman amphitheaters.',
      'Because an epistemic bubble merely omits outside voices accidentally/algorithmically, whereas an echo chamber actively trains members to distrust *all* outside sources beforehand—turning outside corrections into "proof" of a hostile conspiracy.',
      'Because Nguyen denies that human beings can ever evaluate reliable evidence.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In "Echo Chambers and Epistemic Bubbles" (2020), Nguyen defines an *epistemic bubble* as a social epistemic structure of poor coverage (curable by popping the filter bubble with missing facts), whereas an *echo chamber* operates like a cult by preemptively discrediting all outsiders’ epistemic credentials—making counter-evidence backfire.',
    teachingTakeaway:
      'Pop an *epistemic bubble* by adding missing reliable sources; dismantle an *echo chamber* only by rebuilding interpersonal trust—because raw outside facts get pre-tagged as enemy propaganda.',
    distractorAnalysis: {
      0: {
        trapName: 'Commercial-Model Fabrication',
        whyTempting: 'Mentions online media.',
        refutation:
          'The distinction turns on *omission vs. active discreditation*, not pricing.',
      },
      1: {
        trapName: 'Architectural Literalism',
        whyTempting: 'Plays on "chamber."',
        refutation:
          'Nguyen analyzes socio-epistemic trust networks.',
      },
      3: {
        trapName: 'Radical-Skepticism Error',
        whyTempting: 'Notes epistemic backfire.',
        refutation:
          'Nguyen’s goal is precisely helping educators and citizens diagnose and repair broken social trust networks.',
      },
    },
  },
  {
    id: 'soc-230',
    number: 230,
    tier: 'Advanced',
    subfield: 'Recognition, Redistribution & Critical Theory',
    topic: 'Hartmut Rosa: Social Acceleration & Alienation as Loss of Resonance',
    sourceAnchor: 'Hartmut Rosa, Social Acceleration (2013); Resonance (2019)',
    stem: 'In fourth-generation critical theorist Hartmut Rosa’s diagnosis of late modernity, how do escalating "social acceleration" and compulsive dynamic stabilization produce alienation?',
    options: [
      'By slowing industrial transportation down to nineteenth-century speeds.',
      'By granting workers excessive unpaid leisure time with zero financial anxiety.',
      'By abolishing all competitive economic growth mandates.',
      'By forcing capitalist societies to accelerate technology, social change, and daily pace endlessly just to stay in place—turning the world into silent resources to be conquered rather than a partner for responsive *resonance*.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In *Social Acceleration* and *Resonance*, Hartmut Rosa updates Frankfurt School alienation theory: late-modern institutions require constant growth, acceleration, and innovation merely to maintain dynamic equilibrium, leaving agents burned out on endless "to-do" checklists and incapable of genuine *resonance*—the open, transformative connection with people, art, and nature.',
    teachingTakeaway:
      'Rosa’s antidote to modern burnout isn’t mere "slowing down" for its own sake, but reclaiming *resonance* against frantic dynamic stabilization.',
    distractorAnalysis: {
      0: {
        trapName: 'Speed-Inversion Error',
        whyTempting: 'None.',
        refutation:
          'Rosa diagnoses hyper-acceleration, not slowing down.',
      },
      1: {
        trapName: 'Leisure-Surplus Absurdity',
        whyTempting: 'Technology promises free time.',
        refutation:
          'Rosa’s "acceleration paradox" asks why faster tools generate *greater* time scarcity rather than more leisure.',
      },
      2: {
        trapName: 'Post-Growth Confusion',
        whyTempting: 'Rosa advocates post-growth stability.',
        refutation:
          'Late-modern capitalism *enforces* compulsive growth rather than abolishing it.',
      },
    },
  },
  {
    id: 'soc-231',
    number: 231,
    tier: 'Advanced',
    subfield: 'Recognition, Redistribution & Critical Theory',
    topic: 'Butler vs. Fraser: Is Sexuality & Gender Regulation "Merely Cultural"?',
    sourceAnchor: 'Judith Butler, "Merely Cultural" (Social Text, 1997); Nancy Fraser reply (1997)',
    stem: 'In their famous 1997 exchange ("Merely Cultural"), what fundamental objection did Judith Butler raise against Nancy Fraser’s analytical placement of queer and gender struggles primarily on the *recognition* side of the redistribution/recognition dualism?',
    options: [
      'Butler argued economic exploitation no longer exists under modern capitalism.',
      'Butler insisted queer couples have zero interest in inheritance, healthcare, or employment rights.',
      'Butler demanded abolishing all academic scholarship on political economy.',
      'Butler argued normative kinship and heteronormative family regulation are *materially constitutive* of political economy—allocating household labor, welfare access, property inheritance, and wage-reproduction—so relegating sexuality to "culture" reproduces orthodox Marxism’s trivializing split.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Drawing on socialist feminism, Judith Butler objected in "Merely Cultural" (1997) that treating queer oppression as predominantly cultural misrecognition hides how legal marriage, heteronormative family reproduction, and job exclusion materially structure capitalist production and distribution—to which Fraser replied that *perspectival* dualism acknowledges economic harms without collapsing distinct status logics.',
    teachingTakeaway:
      'Butler warns against treating sexuality as "merely cultural": kinship rules organize property, unpaid care labor, and economic survival from the inside.',
    distractorAnalysis: {
      0: {
        trapName: 'Economy-Denial Caricature',
        whyTempting: 'Butler critiques orthodox class-first Marxism.',
        refutation:
          'Butler expressly engages socialist-feminist political economy rather than dismissing class.',
      },
      1: {
        trapName: 'Material-Rights Inversion',
        whyTempting: 'None.',
        refutation:
          'Butler’s entire point highlights the concrete *economic* stakes (benefits, housing, healthcare) of queer struggle.',
      },
      2: {
        trapName: 'Anti-Economics Absurdity',
        whyTempting: 'None.',
        refutation:
          'Butler asks critical theory to *integrate* political economy and sexual regulation.',
      },
    },
  },
  {
    id: 'soc-232',
    number: 232,
    tier: 'Advanced',
    subfield: 'Structural Oppression, Race & Gender',
    topic: 'Sandra Harding: "Strong Objectivity" in Feminist Standpoint Theory',
    sourceAnchor: 'Sandra Harding, Whose Science? Whose Knowledge? (1991), Ch. 6',
    stem: 'Why does Sandra Harding claim feminist standpoint epistemology produces *stronger* scientific objectivity than conventional value-free "weak objectivity"?',
    options: [
      'Because standpoint theorists abandon experimental replication and quantitative data entirely.',
      'Because Harding defines objectivity as whatever personal political belief feels warmest.',
      'Because "weak objectivity" requires eliminating all human researchers in favor of automated sensors.',
      'Because starting inquiry from marginalized lives systematically exposes shared, unexamined cultural and methodological biases taken for granted inside homogeneous dominant research communities.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In *Whose Science? Whose Knowledge?* (1991), Harding argues conventional "objectivism" ("weak objectivity") checks only individual investigator bias *after* research questions are set—leaving collective dominant assumptions invisible. *Strong objectivity* treats the social location of inquiry itself as an empirical object of critical scrutiny by centering marginalized perspectives.',
    teachingTakeaway:
      'Standpoint theory isn’t anti-science relativism—Harding argues excluding marginalized standpoints leaves dominant cultural blind spots unexamined, making science *less* objective.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Science Caricature',
        whyTempting: 'Critiques mainstream scientific neutrality.',
        refutation:
          'Harding aims to strengthen empirical rigor across biology, primatology, and medicine.',
      },
      1: {
        trapName: 'Subjective-Relativism Trap',
        whyTempting: 'Emphasizes situated standpoints.',
        refutation:
          'Harding explicitly rejects "judgmental relativism," arguing some standpoints uncover *truer* accounts of power-structured reality.',
      },
      2: {
        trapName: 'Automation Fabrication',
        whyTempting: 'None.',
        refutation:
          '"Weak objectivity" refers to standard methodological value-neutrality, not robot automation.',
      },
    },
  },
  {
    id: 'soc-233',
    number: 233,
    tier: 'Advanced',
    subfield: 'Structural Oppression, Race & Gender',
    topic: 'George Yancy: The Elevator Effect & Embodied White Gaze',
    sourceAnchor: 'George Yancy, Black Bodies, White Gazes (2008), Ch. 1',
    stem: 'In George Yancy’s phenomenological analysis of "the elevator effect" (a white passenger reflexively clutching her purse when a Black man enters), what does this episode reveal about racialized social ontology?',
    options: [
      'That white racism operates exclusively through explicit propositional slurs spoken aloud in courts.',
      'That bodily micro-habits never communicate any social meaning unless paired with written contracts.',
      'That pre-reflective bodily habits, glances, and spatial gestures enacted through the *white gaze* immediately confiscate Black moral agency and impose criminal suspicion *before* any explicit conscious proposition is entertained.',
      'That elevator architecture dictates political constitutions directly.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Drawing on Frantz Fanon’s phenomenology of the body ("Look, a Negro!"), George Yancy dissects how a polite professional white woman’s split-second purse-clutching or tense posture enacts anti-Black racialization viscerally—disrupting the Black person’s lived body-schema and returning him to himself as suspect threat without a single racist word spoken.',
    teachingTakeaway:
      'Racism doesn’t wait for conscious hateful speeches—Yancy’s elevator scene reveals how split-second habitual gestures enact social hierarchy directly on bodies.',
    distractorAnalysis: {
      0: {
        trapName: 'Explicit-Belief Reduction',
        whyTempting: 'Traditional prejudice models focus on spoken slurs.',
        refutation:
          'Yancy shows embodied white habits contradict a person’s own sincere non-racist explicit declarations.',
      },
      1: {
        trapName: 'Contractual-Speech Fallacy',
        whyTempting: 'None.',
        refutation:
          'Pre-reflective bodily comportment communicates profound epistemic and moral invalidation.',
      },
      3: {
        trapName: 'Architectural Determinism',
        whyTempting: 'Focuses on the elevator.',
        refutation:
          'The elevator is merely an intimate micro-site exposing broader historical racialized schemas.',
      },
    },
  },
  {
    id: 'soc-234',
    number: 234,
    tier: 'Advanced',
    subfield: 'Structural Oppression, Race & Gender',
    topic: 'Young: Gender as Seriality (Adopting Sartre Against Essentialism)',
    sourceAnchor: 'Iris Marion Young, "Gender as Seriality: Thinking About Women as a Social Collective" (Signs, 1994)',
    stem: 'Why does Iris Marion Young borrow Jean-Paul Sartre’s concept of a *series* (like strangers queued at a bus stop) to model "women" as a social collective?',
    options: [
      'Because she insists every woman on Earth shares an identical inner maternal psychology.',
      'Because she argues bus transportation is the sole institutional site of gender inequality.',
      'Because she concludes women cannot form political coalitions under any circumstances.',
      'Because treating gender as a *series* unifies women externally via shared *practico-inert* structures (gendered bodies, division of labor, clothing/safety expectations) without requiring an essentialist shared inner identity or explicit political solidarity.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In her 1994 *Signs* essay, Young resolves feminist anti-essentialism’s dilemma ("if women share no single essence, how can feminism refer to women as a group?"): like Sartre’s bus-queue *series*, women are passively positioned together by material-cultural structures (*practico-inert* realities) without needing a common internal essence—and can then actively fuse into self-conscious feminist *groups*.',
    teachingTakeaway:
      'Commuters waiting at a bus stop don’t share an inner soul—the transit timetable unites them as a *series*; likewise structural gender rules position women without demanding a single "female essence."',
    distractorAnalysis: {
      0: {
        trapName: 'Essentialist Reversal',
        whyTempting: 'Defends grouping women.',
        refutation:
          'Young adopts Sartre’s *series* specifically to defeat biological and psychological essentialism.',
      },
      1: {
        trapName: 'Bus-Stop Literalism',
        whyTempting: 'Sartre uses a bus stop example.',
        refutation:
          'The bus queue is Sartre’s structural analogy for external positioning by material-social infrastructures.',
      },
      2: {
        trapName: 'Coalition-Pessimism Error',
        whyTempting: 'Seriality is passive.',
        refutation:
          'Young explicitly contrasts passive *series* with active self-organized *groups* (feminist coalitions) mobilized out of serial positioning.',
      },
    },
  },
  {
    id: 'soc-235',
    number: 235,
    tier: 'Advanced',
    subfield: 'Trust, Norms, Conventions & Social Power',
    topic: 'Gerry Mackie: Abandoning Harmful Conventions via Coordinated Pledge',
    sourceAnchor: 'Gerry Mackie, "Ending Footbinding and Infibulation: A Convention Account" (ASR, 1996)',
    stem: 'How does Gerry Mackie’s coordination-convention analysis explain both the thousand-year persistence of Chinese footbinding and its sudden collapse within a single generation in reform districts?',
    options: [
      'Moral scolding by solitary outside travelers convinced individual parents to act alone regardless of marriageability.',
      'Imperial laws banned all marriage ceremonies permanently across China.',
      'Genetic changes over two decades erased foot-size preferences spontaneously.',
      'Once footbinding became a Schelling/Lewis marriageability convention—where no daughter could marry decently unless bound—solo defection caused severe harm; when natural-foot societies coordinated *collective public pledges* among families not to bind or marry bound brides, the equilibrium tipped abruptly.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Applying David Lewis and Thomas Schelling’s convention theory, Mackie demonstrated why centuries of imperial edicts failed to stop footbinding: in a local marriage market equilibrium, individual unilateral refusal penalized one’s own daughter. Only synchronized *collective pledges* (shifting empirical and normative expectations across the intermarrying network) unlocked rapid abandonment—a model later applied to FGC/cutting.',
    teachingTakeaway:
      'When a harmful practice anchors marriageability or economic survival inside a community equilibrium, individual heroism stalls—synchronized *collective pledges* tip the equilibrium.',
    distractorAnalysis: {
      0: {
        trapName: 'Solo-Heroism Fallacy',
        whyTempting: 'Moral persuasion raises awareness.',
        refutation:
          'Mackie specifically documents how isolated solo refusals collapsed until collective mutual pledge groups formed.',
      },
      1: {
        trapName: 'Marriage-Ban Fabrication',
        whyTempting: 'Imperial edicts did exist.',
        refutation:
          'Edicts tried unsuccessfully to outlaw footbinding, never marriage itself.',
      },
      2: {
        trapName: 'Genetic Fabrication',
        whyTempting: 'None.',
        refutation:
          'Footbinding collapsed in ~20 years via rapid normative-institutional coordination.',
      },
    },
  },
  {
    id: 'soc-236',
    number: 236,
    tier: 'Advanced',
    subfield: 'Trust, Norms, Conventions & Social Power',
    topic: 'Arendt: Power as Concerted Action vs. Instrumental Violence',
    sourceAnchor: 'Hannah Arendt, On Violence (1970), Part II',
    stem: 'Why does Hannah Arendt declare in *On Violence* that "power and violence are opposites; where the one rules absolutely, the other is absent"?',
    options: [
      'Because Arendt believes armed armies never overthrow peaceful democratic parliaments.',
      'Because Arendt uses "violence" strictly as a synonym for democratic voting.',
      'Because Arendt denies that modern totalitarian dictatorships used violent terror.',
      'Because genuine political *power* (*Macht*) belongs to no single person and exists only while citizens act in concert based on shared legitimacy—whereas instrumental *violence* multiplies when a regime’s collective power disintegrates, able to destroy power yet never generate it.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Challenging Max Weber and C. Wright Mills’s equation of state power with a monopoly on violence, Arendt defines *power* strictly as the human ability to act in concert: a ruler commands obedience only while loyal citizens and soldiers sustain collective legitimacy; the moment obedience evaporates, guns alone ("violence") can slaughter people but cannot restore genuine power.',
    teachingTakeaway:
      'Tanks can smash a movement, yet tanks alone cannot build legitimacy—in Arendt’s vocabulary, when regimes escalate naked *violence*, it proves their concerted *power* is crumbling.',
    distractorAnalysis: {
      0: {
        trapName: 'Pacifist-Naivety Misreading',
        whyTempting: 'Says violence cannot create power.',
        refutation:
          'Arendt explicitly concedes violence *can destroy* power brutally ("out of the barrel of a gun grows the most effective command")—what it cannot create is lasting political *power*.',
      },
      1: {
        trapName: 'Term-Reversal Error',
        whyTempting: 'None.',
        refutation:
          'Voting and collective assembly belong to *power*, the exact opposite of instrumental *violence*.',
      },
      2: {
        trapName: 'Historical-Denial Absurdity',
        whyTempting: 'None.',
        refutation:
          'Arendt authored *The Origins of Totalitarianism*, examining terror in unprecedented depth.',
      },
    },
  },
  {
    id: 'soc-237',
    number: 237,
    tier: 'Expert',
    subfield: 'Social Ontology & Institutional Facts',
    topic: 'Ásta vs. Katharine Jenkins: Conferralism vs. Dual-Concept Amelioration of Gender',
    sourceAnchor: 'Katharine Jenkins, "Amelioration and Inclusion" (Ethics, 2016); Ásta, Categories We Live By (2018), Ch. 4',
    stem: 'How does Katharine Jenkins’s 2016 revision of Sally Haslanger differ structurally from Ásta’s 2018 conferralist framework in addressing trans inclusion within social gender ontology?',
    options: [
      'Jenkins rejects all ameliorative conceptual engineering in favor of biological chromosome essentialism.',
      'Ásta claims gender exists solely as a private inner mental state independent of social contexts.',
      'Jenkins retains a bifurcated ameliorative account distinguishing *gender-as-class* (structural subordination) from *gender-as-identity* (internalized normative map guiding self-relation), whereas Ásta models gender categories uniformly via context-indexed social conferral—yielding shifting conferred genders across distinct institutional vs. communal settings.',
      'Both thinkers argue trans women are excluded from the ameliorated category "woman."',
    ],
    correctIndex: 2,
    correctExplanation:
      'In "Amelioration and Inclusion" (*Ethics*, 2016), Jenkins remedies Haslanger’s unintentional exclusion of some trans women by adding a second distinct ameliorative concept (*gender-as-identity*, an internal map of norms relevant to oneself) alongside *gender-as-class*. Ásta (2018) instead avoids bifurcating "identity vs. class" inside one metaphysical essence by indexing conferred social properties strictly to each local context C.',
    teachingTakeaway:
      'Jenkins solves trans inclusion by splitting two ameliorative concepts (*class* vs. *internal map identity*); Ásta solves it by indexing social conferral context-by-context (*in this community vs. that court*).',
    distractorAnalysis: {
      0: {
        trapName: 'Essentialist Reversal',
        whyTempting: 'Critiques Haslanger’s original formula.',
        refutation:
          'Jenkins expressly deepens *ameliorative* social construction to secure full trans inclusion.',
      },
      1: {
        trapName: 'Internalism Swap',
        whyTempting: 'Mixes up Jenkins and Ásta.',
        refutation:
          'Internalized normative maps belong to *Jenkins’s* gender-as-identity, whereas *Ásta’s* conferralism is externally social and context-relative.',
      },
      3: {
        trapName: 'Exclusion Reversal',
        whyTempting: 'Both respond to exclusion objections.',
        refutation:
          'Both Jenkins and Ásta specifically engineer their theories to *affirm* trans inclusion.',
      },
    },
  },
  {
    id: 'soc-238',
    number: 238,
    tier: 'Expert',
    subfield: 'Social Ontology & Institutional Facts',
    topic: 'Epstein vs. Guala: Grounding/Anchoring vs. Rules-in-Equilibrium',
    sourceAnchor: 'Brian Epstein (2015) & Francesco Guala (2016), Journal of Social Ontology Symposium (2016)',
    stem: 'In the debate between Francesco Guala’s *rules-in-equilibrium* and Brian Epstein’s *grounding/anchoring* model, what core objection does Epstein raise against unifying all social institutions as correlated game equilibria?',
    options: [
      'That game-theoretic players never care about financial incentives.',
      'That correlated equilibria apply exclusively to quantum mechanics.',
      'That Guala refuses to acknowledge the existence of central banks.',
      'That many real institutions (like dormant corporate statutes, technical property boundaries, or unenforced legal statuses) remain grounded by *historical, legal, and material anchors* even when behavioral incentives shift away from current strategic equilibrium.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In their *Journal of Social Ontology* exchange, Epstein challenges Guala’s behavioral-equilibrium unification: just as a statute remains valid law or an unincorporated parcel retains legal zoning status even if citizens ignore or misjudge payoffs, grounding/anchoring captures non-behavioral historical and institutional grounds that game-equilibrium models flatten.',
    teachingTakeaway:
      'Strategic equilibria explain *why people play along* brilliantly—yet Epstein reminds us dormant laws and technical corporate charters stay grounded even when nobody’s actively playing a coordinated game.',
    distractorAnalysis: {
      0: {
        trapName: 'Incentive-Denial Error',
        whyTempting: 'None.',
        refutation:
          'Epstein acknowledges strategic behavior shapes social patterns, while denying equilibrium *constitutes* every institutional rule.',
      },
      1: {
        trapName: 'Physics Confusion',
        whyTempting: 'None.',
        refutation:
          'Correlated equilibria are classic tools of microeconomics and decision theory.',
      },
      2: {
        trapName: 'Bank-Denial Absurdity',
        whyTempting: 'None.',
        refutation:
          'Guala extensively analyzes central-bank fiat money in *Understanding Institutions*.',
      },
    },
  },
  {
    id: 'soc-239',
    number: 239,
    tier: 'Expert',
    subfield: 'Collective Agency & Group Minds',
    topic: 'List & Pettit vs. Tuomela: Corporate Supervenience vs. We-Mode Acceptance',
    sourceAnchor: 'Christian List & Philip Pettit (2011); Raimo Tuomela, Social Ontology (2013)',
    stem: 'How does Raimo Tuomela’s we-mode account diverge from List and Pettit’s functionalist theory regarding what constitutes genuine collective agency inside an organization?',
    options: [
      'List and Pettit claim organizations require magical biological souls.',
      'Tuomela denies that groups ever pursue shared organizational goals.',
      'List and Pettit require formal constitutional monarchies for every corporation.',
      'List and Pettit treat formal decision-aggregation procedures as sufficient for group agency even if employees participate solely from private I-mode wages, whereas Tuomela argues full-fledged *group* agency requires members to adopt the group’s ethos in the *we-mode* as authoritative group reasons.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Comparing *Group Agency* (2011) with *Social Ontology* (2013) reveals a subtle architectural divide: List and Pettit allow functional corporate agency whenever an organizational constitution reliably aggregates individual inputs (even purely self-interested employee votes) into coherent corporate outputs; Tuomela holds that true *group* (as opposed to instrumental aggregate) sociality requires members collectively accepting the group ethos in the we-mode.',
    teachingTakeaway:
      'Can cynical I-mode employees form a real group agent? List & Pettit say *yes* if formal corporate procedures maintain functional rationality; Tuomela insists thick groupness demands *we-mode ethos commitment*.',
    distractorAnalysis: {
      0: {
        trapName: 'Soul-Attribution Caricature',
        whyTempting: 'Defends real group agents.',
        refutation:
          'List and Pettit are strict physicalist functionalists rejecting spooky collective souls.',
      },
      1: {
        trapName: 'Goal-Denial Error',
        whyTempting: 'None.',
        refutation:
          'Shared ethos-goals are the core axiom of Tuomela’s philosophy of sociality.',
      },
      2: {
        trapName: 'Monarchy Fabrication',
        whyTempting: 'Mentions Hobbes’s authorization model historically.',
        refutation:
          'List and Pettit analyze democratic boards, courts, committees, and commercial firms.',
      },
    },
  },
  {
    id: 'soc-240',
    number: 240,
    tier: 'Expert',
    subfield: 'Collective Agency & Group Minds',
    topic: 'Gilbert: Joint Commitment Dissent & Relational Accountability',
    sourceAnchor: 'Margaret Gilbert, Joint Commitment (2014), Ch. 10; Rights and Demands (2018)',
    stem: 'In Margaret Gilbert’s account of collective belief and institutional deliberation, what normative constraint still binds a dissenter who privately concludes the group’s official consensus is factually wrong?',
    options: [
      'The dissenter loses all human capacity to form private individual beliefs forever.',
      'The dissenter is legally bound to commit perjury under oath without exception.',
      'Gilbert claims dissenting inside a committee is logically impossible.',
      'Because the joint commitment gave fellow members standing to expect unified support "as a body," the dissenter cannot simply walk away silently or undercut the group position as though unattached—moral reasons may demand whistleblowing or exit, yet non-moral joint-commitment obligations still require overt disavowal or renegotiation.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In *Joint Commitment* (2014) and *Rights and Demands* (2018), Gilbert clarifies that non-moral joint-commitment obligations are *genuine* directed obligations without automatically overriding supreme moral duties: a whistleblower can be morally justified in breaking ranks, yet owes acknowledgment of the broken joint commitment rather than pretending none ever existed.',
    teachingTakeaway:
      'Joint commitments don’t nullify conscience (sometimes morality commands breaking them!), yet Gilbert explains why unilateral betrayal carries genuine relational friction until overtly disavowed.',
    distractorAnalysis: {
      0: {
        trapName: 'Private-Belief Erasure',
        whyTempting: 'Groups have "beliefs."',
        refutation:
          'Gilbert explicitly distinguishes *personal* private skepticism from the *collective* body view.',
      },
      1: {
        trapName: 'Moral-Overriding Confusion',
        whyTempting: 'Joint commitment binds dissenters.',
        refutation:
          'Gilbert always maintains *moral obligations can override* non-moral joint commitments.',
      },
      2: {
        trapName: 'Dissent-Impossibility Error',
        whyTempting: 'None.',
        refutation:
          'Private dissent within collective acceptance is Gilbert’s signature counterexample to summativism.',
      },
    },
  },
  {
    id: 'soc-241',
    number: 241,
    tier: 'Expert',
    subfield: 'Social Construction, Kinds & Ideology',
    topic: 'Dembroff: Nonbinary/Genderqueer as a Critical Gender Kind',
    sourceAnchor: 'Robin Dembroff, "Beyond Binary: Genderqueer as Critical Gender Kind" (Philosophers’ Imprint, 2020)',
    stem: 'How does Robin Dembroff analyze "genderqueer/nonbinary" as a real *social kind* without collapsing it back into a static third biological or psychological box?',
    options: [
      'By tying nonbinary identity strictly to a newly discovered chromosomal polymorphism.',
      'By concluding nonbinary persons exist outside all human social practices and language.',
      'By theorizing genderqueer as a *critical gender kind* whose members share a collective axis of resistance—destabilizing dominant binary assumptions linking sexed body expectations, social roles, and binary classification.',
      'By claiming gender categories are pure private hallucinations without social meaning.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In "Beyond Binary" (*Philosophers’ Imprint*, 2020), Robin Dembroff pioneers *critical gender kinds*: rather than uniting diverse nonbinary people by one homogeneous internal essence or third stereotype, genderqueer is socially real through collective relational resistance against the dominant binary gender schema.',
    teachingTakeaway:
      'Dembroff shows how a social kind can be united by shared *resistance to a dominant classification grid* rather than sharing one rigid alternative uniform.',
    distractorAnalysis: {
      0: {
        trapName: 'Biological-Box Fallback',
        whyTempting: 'Tries to ground kinds biologically.',
        refutation:
          'Dembroff offers a purely socio-ameliorative critical ontology, not a chromosomal taxonomy.',
      },
      1: {
        trapName: 'Asocial-Void Misreading',
        whyTempting: 'Rejects dominant binary norms.',
        refutation:
          'Critical gender kinds arise *within* and against dominant social matrices rather than outside society.',
      },
      3: {
        trapName: 'Fictionalist Dismissal',
        whyTempting: 'None.',
        refutation:
          'Dembroff defends robust realism about critical gender kinds.',
      },
    },
  },
  {
    id: 'soc-242',
    number: 242,
    tier: 'Expert',
    subfield: 'Social Construction, Kinds & Ideology',
    topic: 'Adorno: Identity Thinking, Exchange Equivalence & Non-Identity',
    sourceAnchor: 'Theodor W. Adorno, Negative Dialectics (1966), Introduction & Part II',
    stem: 'In Theodor Adorno’s *Negative Dialectics* (1966), how does "identity thinking" (*Identitätsdenken*) inside philosophy mirror the social logic of capitalist commodity exchange?',
    options: [
      'Both abolish all differences between numbers and qualitative colors completely.',
      'Both recommend printing identical architectural blueprints for public schools.',
      'Adorno rejects rational conceptual language completely in favor of pure wordless mysticism.',
      'Just as market exchange equates qualitatively incomparable human labors and concrete goods under an abstract monetary equivalence, identity thinking violently forces unique particularity under totalizing concepts without remainder—suppressing what Adorno calls *non-identity*.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Linking Hegel critique with Marx’s value-form analysis, Adorno argues in *Negative Dialectics* that conceptuality necessarily classifies particulars—yet authoritarian "identity thinking" pretends concepts exhaust concrete reality without remainder, mirroring how exchange-value abstracts away unique human suffering and ecological particularity; *negative* dialectics relentlessly points to the suppressed *non-identical*.',
    teachingTakeaway:
      'Concepts are indispensable, yet Adorno links conceptual arrogance ("my label captures you completely") directly to market equivalence ("everything reduces to a dollar price").',
    distractorAnalysis: {
      0: {
        trapName: 'Arithmetic Nonsense',
        whyTempting: 'None.',
        refutation:
          'Adorno analyzes qualitative particularity vs. abstract equivalence, not number theory.',
      },
      1: {
        trapName: 'Architectural Literalism',
        whyTempting: 'None.',
        refutation:
          'Adorno’s critique targets epistemological and socio-economic abstraction.',
      },
      2: {
        trapName: 'Mystical-Anti-Reason Caricature',
        whyTempting: 'Critiques conceptual domination.',
        refutation:
          'Adorno insists we must "work through the concept by means of the concept" rather than abandoning reason for mysticism.',
      },
    },
  },
  {
    id: 'soc-243',
    number: 243,
    tier: 'Expert',
    subfield: 'Epistemic Injustice & Silencing',
    topic: 'Stanley & Beaver: Not-At-Issue Presuppositions in Propaganda',
    sourceAnchor: 'Jason Stanley, How Propaganda Works (2015), Ch. 4',
    stem: 'Drawing on formal semantics and pragmatics with David Beaver, why does Jason Stanley argue propaganda is far more insidious when delivered via *not-at-issue content* rather than explicit assertions?',
    options: [
      'Because not-at-issue content is printed in invisible ultraviolet ink.',
      'Because formal semantics proves explicit assertions can never contain false claims.',
      'Because listeners automatically forget explicit assertions within five seconds.',
      'Because *at-issue* assertions explicitly invite listeners to debate true or false, whereas *not-at-issue* presuppositions or conventional implicatures (such as racialized "welfare" dog-whistles) slip biased premises directly into the conversational common ground without entering open challenge.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In Chapter 4 of *How Propaganda Works*, Stanley applies Roberts and Beaver’s linguistics: saying "Are hard-working taxpayers tired of funding welfare cheats?" puts "Are you tired?" at-issue while smuggling racist/classist links into *not-at-issue* background common ground—bypassing listeners’ ordinary rational critical defenses.',
    teachingTakeaway:
      'Explicit claims knock on the front door where you can reject them; *not-at-issue* propaganda sneaks through the presupposition side window straight into common ground.',
    distractorAnalysis: {
      0: {
        trapName: 'Physical-Medium Absurdity',
        whyTempting: 'None.',
        refutation:
          'Not-at-issue content is a semantic-pragmatic layer in ordinary spoken and written language.',
      },
      1: {
        trapName: 'Semantic-Infallibility Error',
        whyTempting: 'None.',
        refutation:
          'Explicit assertions can obviously be false—they simply trigger direct conversational falsification more easily.',
      },
      2: {
        trapName: 'Memory-Decay Fabrication',
        whyTempting: 'None.',
        refutation:
          'The distinction tracks *conversational update rules* (accommodation vs. challenge), not memory span.',
      },
    },
  },
  {
    id: 'soc-244',
    number: 244,
    tier: 'Expert',
    subfield: 'Epistemic Injustice & Silencing',
    topic: 'Dotson vs. Fricker: Third-Order System Resilience vs. Individual Corrective Virtue',
    sourceAnchor: 'Kristie Dotson (2014); Miranda Fricker (2007); José Medina (2013)',
    stem: 'Why do Kristie Dotson and José Medina argue that Miranda Fricker’s individual corrective virtues (testimonial and hermeneutical justice) remain structurally insufficient against third-order epistemic oppression?',
    options: [
      'Because virtue ethicists forbid individuals from ever listening politely to strangers.',
      'Because third-order oppression never involves academic or scientific evidence standards.',
      'Because Dotson and Medina reject the possibility of marginalized communities developing resistance.',
      'Because when an overarching epistemological system’s own criteria of credibility and intelligibility possess high *resilience*—filtering rival worldviews out as "unscientific" or "anecdotal" beforehand—well-meaning insiders exercising virtues *within* that system still cannot register structural alternatives without external paradigm friction.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Synthesizing Medina’s *Epistemology of Resistance* (2013) and Dotson’s "Conceptualizing Epistemic Oppression" (2014): first- and second-order biases can be improved by individual openness inside shared norms, yet *third-order* oppression rests on a closed epistemological system whose own evidential architecture disqualifies rival frameworks—requiring collective *epistemic friction* and systemic rupture.',
    teachingTakeaway:
      'Being a fairer referee inside an intact game fixes 1st- and 2nd-order fouls—only challenging the *rulebook itself* (3rd-order resilience) reforms rigged evidential standards.',
    distractorAnalysis: {
      0: {
        trapName: 'Virtue-Inversion Caricature',
        whyTempting: 'Critiques solo virtue.',
        refutation:
          'Both Dotson and Medina value personal open-mindedness while diagnosing where structural system limits block it.',
      },
      1: {
        trapName: 'Evidence-Domain Denial',
        whyTempting: 'None.',
        refutation:
          'Credentialing and evidential criteria are the exact heart of third-order epistemic resilience.',
      },
      2: {
        trapName: 'Resistance-Denial Error',
        whyTempting: 'None.',
        refutation:
          'Collective marginalized epistemic resistance is literally the core thesis of Medina’s and Dotson’s work.',
      },
    },
  },
  {
    id: 'soc-245',
    number: 245,
    tier: 'Expert',
    subfield: 'Recognition, Redistribution & Critical Theory',
    topic: 'Fraser: Capitalism’s Polanyian Boundary Struggles & Crisis Tendencies',
    sourceAnchor: 'Nancy Fraser, "Behind Marx’s Hidden Abode" (New Left Review, 2014); Cannibal Capitalism (2022)',
    stem: 'In Nancy Fraser’s broadened critique of capitalist society ("Behind Marx’s Hidden Abode"), why must critical theory analyze social reproduction, nature, and public power as non-commodified *background conditions*?',
    options: [
      'Because Fraser believes ecological systems exist wholly independently of human industry.',
      'Because Marx’s *Capital* denied that factories pay money wages to workers.',
      'Because capitalist accumulation systematically free-rides upon—while simultaneously eroding and destabilizing—unpaid care work (gendered social reproduction), ecological regeneration, and democratic state capacities, igniting structural *boundary struggles* beyond factory wages alone.',
      'Because Fraser concludes capitalism can survive perpetually by commodifying every square inch of care and nature.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Extending Karl Polanyi alongside Marx and socialist feminism, Fraser shows that capitalism cannot be a wholly self-contained economy: profit-making relies unconditionally on non-commodified social care, biophysical nature, and legal infrastructure while its drive for infinite accumulation cannibalizes those very foundations.',
    teachingTakeaway:
      'Capitalism sits atop three invisible pillars it doesn’t pay full cost for: unpaid social care, finite ecosystems, and public law—eat them up, and structural boundary crises erupt.',
    distractorAnalysis: {
      0: {
        trapName: 'Ecological-Dualism Error',
        whyTempting: 'Contrasts economy and nature.',
        refutation:
          'Fraser shows capital and ecology are tightly intertwined in metabolic crisis.',
      },
      1: {
        trapName: 'Marx-Misreading',
        whyTempting: 'Cites Marx’s "hidden abode."',
        refutation:
          'Marx analyzed wage-exploitation inside production; Fraser goes *even further behind* production to social reproduction and nature.',
      },
      3: {
        trapName: 'Full-Commodification Reversal',
        whyTempting: 'Capitalism expands markets.',
        refutation:
          'Fraser expressly argues society *cannot* be commodities all the way down without cannibalizing its own reproduction.',
      },
    },
  },
  {
    id: 'soc-246',
    number: 246,
    tier: 'Expert',
    subfield: 'Recognition, Redistribution & Critical Theory',
    topic: 'Amy Allen: Decolonial Critique of Frankfurt School Progress Narratives',
    sourceAnchor: 'Amy Allen, The End of Progress: Decolonizing the Normative Foundations of Critical Theory (2016)',
    stem: 'What foundational challenge does Amy Allen’s *The End of Progress* (2016) press against Jürgen Habermas’s and Axel Honneth’s accounts of historical moral learning?',
    options: [
      'That Frankfurt School critical theory should abandon all engagement with European philosophy and modern politics.',
      'That European imperialism brought exclusively positive moral learning to colonized societies.',
      'That Habermas and Honneth mistakenly rejected all conceptions of human emancipation.',
      'That grounding critical theory’s normativity on a teleological narrative of historical "moral progress" culminating in modern Western secular institutions tacitly reproduces Eurocentric colonial hierarchies—requiring a *historicizing, Foucault-inflected problematization* of our own standards.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In *The End of Progress*, Allen stages a crucial critical-theory–postcolonial dialogue: Habermas and Honneth defend universalist emancipation by reading Western modernity as the historical triumph of rationalized lifeworlds/recognition. Allen warns that uncritical progress narratives echo imperial civilizing missions, proposing instead a modest *contextualist* immanent critique open to decolonial unlearning.',
    teachingTakeaway:
      'Critical theory loves progress—yet Allen warns if you crown modern Europe as history’s moral summit to justify your norms, colonial Eurocentrism sneaks right back through the back door.',
    distractorAnalysis: {
      0: {
        trapName: 'Self-Isolation Caricature',
        whyTempting: 'Critiques Eurocentrism.',
        refutation:
          'Allen works squarely *inside* critical theory, synthesizing Adorno and Foucault rather than abandoning the tradition.',
      },
      1: {
        trapName: 'Colonial-Apologetics Inversion',
        whyTempting: 'None.',
        refutation:
          'Allen’s project is explicitly *decolonial*.',
      },
      2: {
        trapName: 'Emancipation-Denial Error',
        whyTempting: 'None.',
        refutation:
          'Both Habermas and Honneth center human emancipation; Allen disputes their *progressive-historical grounding* of it.',
      },
    },
  },
  {
    id: 'soc-247',
    number: 247,
    tier: 'Expert',
    subfield: 'Structural Oppression, Race & Gender',
    topic: 'Mills: Black Radical Liberalism vs. Colorblind Non-Ideal Reformism',
    sourceAnchor: 'Charles W. Mills, Black Rights/White Wrongs (2017), Epilogue ("Black Radical Liberalism")',
    stem: 'How does Charles Mills’s concluding "Black Radical Liberalism" chart a third path between mainstream ideal-theory Rawlsian liberalism and anti-liberal racial separatism?',
    options: [
      'By declaring all racial inequality solved permanently after 1965 civil rights legislation.',
      'By insisting liberal egalitarianism requires eliminating every collective social group immediately.',
      'By replacing Rawls’s Difference Principle with laissez-faire libertarian deregulation.',
      'By retaining liberal commitments to equal moral personhood, rights, and fair basic institutions *while* integrating the Black Radical Tradition’s historical recognition of white supremacy as a foundational political structure demanding explicit corrective racial justice.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In the Epilogue to *Black Rights/White Wrongs* (2017), Mills crystallizes his life’s work: refusing to surrender liberalism to white ideal theorists who erase slavery and Jim Crow under colorblind "fairness," Mills grafts non-ideal Black radical historiography onto egalitarian liberalism so corrective justice (reparations, structural desegregation, epistemic repair) sits at justice’s center.',
    teachingTakeaway:
      'Don’t read Mills as rejecting rights or Rawlsian fairness altogether—*Black Radical Liberalism* weaponizes egalitarian rights *against* whitewashed ideal theory to demand concrete racial repair.',
    distractorAnalysis: {
      0: {
        trapName: 'Post-Racial Illusion',
        whyTempting: 'None.',
        refutation:
          'Mills wrote extensively exposing post-1965 racial wealth gaps, mass incarceration, and ongoing structural bias.',
      },
      1: {
        trapName: 'Atomist Erasure Error',
        whyTempting: 'Liberalism values individuals.',
        refutation:
          'Non-ideal Black Radical Liberalism explicitly recognizes historically formed racial groups for corrective justice.',
      },
      2: {
        trapName: 'Libertarian Misattribution',
        whyTempting: 'Uses "liberalism."',
        refutation:
          'Mills draws on *egalitarian* left-Rawlsian and socialist critiques, fiercely opposing Nozickian right-libertarianism.',
      },
    },
  },
  {
    id: 'soc-248',
    number: 248,
    tier: 'Expert',
    subfield: 'Structural Oppression, Race & Gender',
    topic: 'Olúfẹ́mi O. Táíwò: Elite Capture of Standpoint Deference Politics',
    sourceAnchor: 'Olúfẹ́mi O. Táíwò, Elite Capture: How the Powerful Took Over Identity Politics (And Everything Else) (2022)',
    stem: 'What structural distortion does Olúfẹ́mi O. Táíwò diagnose in "deference politics" ("always defer unconditionally to whoever holds the most marginalized identity inside the room")?',
    options: [
      'That marginalized communities should never be invited into political decision rooms.',
      'That identity and structural position carry zero epistemic relevance in politics.',
      'That standard corporate boardrooms already represent homeless and incarcerated populations accurately.',
      'That uncritically deferring to whoever is already credentialed enough to enter elite academic, corporate, or activist rooms channels attention and power to relatively privileged *elites* within marginalized groups while silencing absent, non-elite constituencies—calling instead for *constructive* structural politics.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In *Elite Capture* (2022), Táíwò distinguishes *standpoint epistemology*’s original radical insight from performative *deference norms* inside elite rooms: because gatekeeping filters *who gets into the room* at all, deferring uncritically to rooms’ marginalized representatives often empowers well-networked elites rather than transforming the material architecture shaping absent masses.',
    teachingTakeaway:
      'Look at *who isn’t allowed in the room* before treating "listen to the room" as radical justice—Táíwò calls for building *constructive* material power rather than symbolic elite deference.',
    distractorAnalysis: {
      0: {
        trapName: 'Exclusionary Inversion',
        whyTempting: 'Critiques room-deference.',
        refutation:
          'Táíwò calls to *democratize rooms and build broader power*, never to exclude marginalized people.',
      },
      1: {
        trapName: 'Standpoint-Denial Caricature',
        whyTempting: 'Critiques identity-politics capture.',
        refutation:
          'Táíwò explicitly champions the Combahee River Collective’s foundational systemic identity politics against corporate elite capture.',
      },
      2: {
        trapName: 'Room-Sufficiency Illusion',
        whyTempting: 'None.',
        refutation:
          'The whole problem of *elite capture* is precisely that elite rooms structurally exclude the most vulnerable.',
      },
    },
  },
  {
    id: 'soc-249',
    number: 249,
    tier: 'Expert',
    subfield: 'Trust, Norms, Conventions & Social Power',
    topic: 'Srinivasan: Genealogy Without Self-Defeating Epistemic Skepticism',
    sourceAnchor: 'Amia Srinivasan, "Genealogy, Epistemology and Worldmaking" (Proceedings of the Aristotelian Society, 2019)',
    stem: 'How does Amia Srinivasan dissolve the classical charge (raised by Habermas and Taylor against Foucault) that genealogical critique of power-shaped beliefs collapses into self-defeating relativism?',
    options: [
      'By conceding that genealogical unmasking destroys all truth claims equally, including the critic’s own.',
      'By claiming human social beliefs emerge inside sterile power-free cognitive vacuums.',
      'By denying Foucault ever linked social institutions to knowledge formation.',
      'By distinguishing genealogical exposure of *non-truth-tracking* ideological origins (which fails externalist safety/reliability conditions) from genuinely truth-tracking empirical/moral beliefs shaped within *worldmaking* emancipatory practices.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In "Genealogy, Epistemology and Worldmaking" (2019), Srinivasan combines Williamson/Nozick-style *externalist epistemology* with Foucauldian-Haslangerian genealogy: exposing that a belief ("women are naturally unsuited for math") was causally shaped by patriarchal exclusion proves it *insensitive/unsafe* with respect to truth—whereas feminist/anti-racist *worldmaking* builds practices capable of tracking social reality reliably without claiming impossible power-free neutrality.',
    teachingTakeaway:
      'Showing *power shaped our categories* isn’t skeptical suicide: externalist reliability separates power-distorted myths (unsafe) from liberatory *worldmaking* inquiry (truth-tracking).',
    distractorAnalysis: {
      0: {
        trapName: 'Self-Refutation Capitulation',
        whyTempting: 'Habermas’s classic charge against Foucault.',
        refutation:
          'Srinivasan specifically writes this paper to *refute* that self-defeat objection.',
      },
      1: {
        trapName: 'Neutral-Vacuum Illusion',
        whyTempting: 'Traditional foundationalism.',
        refutation:
          'Srinivasan accepts *all* inquiry is situated in power-laden social practices while preserving normative epistemic sorting.',
      },
      2: {
        trapName: 'Foucault-Denial Error',
        whyTempting: 'None.',
        refutation:
          'Srinivasan directly engages Foucault’s genealogical project.',
      },
    },
  },
  {
    id: 'soc-250',
    number: 250,
    tier: 'Expert',
    subfield: 'Trust, Norms, Conventions & Social Power',
    topic: 'Grand Synthesis: Multi-Layer Diagnosis of Algorithmic Credit & Housing Exclusion',
    sourceAnchor: 'Synthesis: Epstein (2015), Searle (2010), Fricker/Dotson (2007/2014), Mills (1997/2017), Young (2011)',
    stem: 'Suppose an automated credit-scoring and mortgage algorithm reproduces historically redlined racial wealth gaps without using explicit racial labels, while bank executives claim "no human holds bias—it’s pure neutral math!" Which multi-level synthesis accurately diagnoses every layer of this institution?',
    options: [
      'Searlean status-function ontology proves mathematical algorithms cannot carry deontic powers over loans.',
      'Fricker’s framework concludes zero epistemic injustice occurs because computers lack personal emotions.',
      'Young’s Social Connection Model assigns equal criminal prison sentences to every mortgage applicant.',
      'Epstein’s anchoring shows historical racist laws and zip-code infrastructures anchor the model’s grounds; Dotson/Anderson expose third-order structural epistemic resilience masking historical input bias behind "neutral" metrics; Mills diagnoses active white/ideal-theory ignorance; and Young’s four parameters assign escalated forward-looking political responsibility to executives and regulators.',
    ],
    correctIndex: 3,
    correctExplanation:
      'This capstone synthesis integrates the full arc of Social Philosophy: (1) *Social Ontology* (Epstein/Searle): the algorithm distributes real deontic mortgage powers anchored historically in past racist redlining infrastructures rather than "pure math"; (2) *Epistemic Injustice* (Dotson/Anderson/Medina): dominant quantitative credibility norms silence borrowers’ lived structural testimony through third-order resilience; (3) *Structural Justice & Responsibility* (Mills/Young): colorblind ideal-theory defenses mask Millsian racial exploitation, while Young’s parameters (power, privilege, interest, collective ability) pinpoint asymmetric obligations to redesign institutional architecture.',
    teachingTakeaway:
      'Mastery in Social Philosophy connects metaphysics ("what anchors these rules?"), epistemology ("whose knowledge does the metric silence?"), and ethics ("who holds the power and duty to rebuild it?").',
    distractorAnalysis: {
      0: {
        trapName: 'Hardware-Neutrality Error',
        whyTempting: 'Algorithms look purely technical.',
        refutation:
          'Software outputs institutional bank credit approvals—textbook deontic authorizations and disqualifications.',
      },
      1: {
        trapName: 'Intentionalist-Bias Restriction',
        whyTempting: 'Computers lack inner hatred.',
        refutation:
          'Anderson, Dotson, and Medina show epistemic injustice and structural silencing operate institutionally without needing conscious malice inside individual minds.',
      },
      2: {
        trapName: 'Liability-Caricature Error',
        whyTempting: 'Mentions Young’s structural responsibility.',
        refutation:
          'Young’s Social Connection Model *rejects* criminal guilt-blame and differentiates duties asymmetrically via power, privilege, interest, and collective ability.',
      },
    },
  },
];






