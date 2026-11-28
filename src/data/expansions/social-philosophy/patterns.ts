import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
} from '../../../types/philosophy.ts';

export const SOCIAL_ADDED_PATTERNS: RecurringPattern[] = [
  {
    name: 'Grounds vs. Anchors Split Across Social Facts',
    subfield: 'Social Ontology & Institutional Facts',
    mechanics:
      'Whenever social reality is interrogated rigorously, two distinct layers emerge: what facts make a token institutional case obtain right now (grounds) versus what historical practices, laws, or attitudes installed that rule-frame (anchors).',
    canonicalExamples: [
      'Epstein (2015): Treasury paper and serial registration ground a token dollar; monetary statutes and conventions anchor the currency frame.',
      'Ásta (2018): Perceived ancestry or demeanor serves as the base tracked, while authoritative judges anchor and confer context-local status.',
    ],
    recognitionCue:
      'Listen for debates slipping between "what qualifies X under the rule?" and "what gave society that rule in the first place?"',
    teachingHook:
      'Separate the rules of baseball (anchors from 1845) from the physical ball clearing the fence (grounds of today’s home run).',
    linkedConceptIds: [
      'epstein-grounding-anchoring',
      'asta-conferralism',
      'status-functions',
    ],
  },
  {
    name: 'Interactive Feedback Looping Between Label and Lived Agency',
    subfield: 'Social Ontology & Institutional Facts',
    mechanics:
      'Unlike indifferent natural objects, classified humans perceive, internalize, game, or resist social labels—systematically transforming the very population the category sought to classify.',
    canonicalExamples: [
      'Hacking (1999): Psychiatric diagnoses and delinquency categories reshape patient self-conceptions and prompt revised criteria.',
      'Haslanger & Jenkins: Feminist and trans ameliorative definitions respond to shifting social exclusions and self-identifications.',
    ],
    recognitionCue:
      'Ask whether naming a group alters the group’s subsequent behavior or self-understanding.',
    teachingHook:
      'Quarks never argue back when physicists rename them; human beings talk back, organize, and bend the category.',
    linkedConceptIds: [
      'hacking-looping-effects',
      'social-realism-constitutive-causal',
      'haslanger-focal-analysis-debates',
    ],
  },
  {
    name: 'Contextual Status Migration Across Borders and Rooms',
    subfield: 'Social Ontology & Institutional Facts',
    mechanics:
      'Because social categories depend on local conferring authorities and institutional anchors, a single unchanged physical body acquires incompatible social statuses and deontic constraints as it crosses jurisdictions or communities.',
    canonicalExamples: [
      'Ásta (2018): Racial classifications shifting sharply between US hypodescent and Brazilian color-spectrum contexts.',
      'Legal vs. communal gender conferral diverging between passport offices and peer communities.',
    ],
    recognitionCue:
      'Notice thought experiments asking "Why did X’s social constraints flip instantly when boarding an international flight?"',
    teachingHook:
      'If biology stayed invariant during the flight while rights and stigma inverted at customs, the property is conferred, not intrinsic.',
    linkedConceptIds: [
      'asta-conferralism',
      'epstein-grounding-anchoring',
      'ameliorative-construction',
    ],
  },
  {
    name: 'Supervenient Group Rationality Diverging from Member Majorities',
    subfield: 'Collective Agency & Group Minds',
    mechanics:
      'When organized collectives aggregate interconnected individual judgments coherently across time, logical constraints (such as the Discursive Dilemma) compel group conclusions to diverge from what most individual members privately endorse.',
    canonicalExamples: [
      'List & Pettit (2011): Three-judge court voting 2/3 on each premise yet 2/3 against liability.',
      'Gilbert (1989): Academic or editorial committees upholding official plural-subject beliefs doubted privately by members.',
    ],
    recognitionCue:
      'Spot multi-premise aggregation matrices or committee statements differing from private member polls.',
    teachingHook:
      'A group can rationally reach a verdict that zero members endorsed personally—and still owe coherent fidelity to it.',
    linkedConceptIds: [
      'discursive-dilemma',
      'list-pettit-group-agency',
      'gilbert-collective-belief-guilt',
    ],
  },
  {
    name: 'The Coerced-Coordination Counterexample to Thin Shared Action',
    subfield: 'Collective Agency & Group Minds',
    mechanics:
      'Social ontologists repeatedly test candidate definitions of "acting together" against kidnapping, gunpoint threats, or secretly sabotaged subplans to verify whether genuine cooperative responsiveness and normativity are preserved.',
    canonicalExamples: [
      'Bratman (2014): Mafia "we go to New York" by locking a companion in a car trunk violates non-bypassing and meshing subplans.',
      'Tuomela (2007): Pro-group I-mode defectors deserting the team once private incentives vanish.',
    ],
    recognitionCue:
      'Check whether an agent treats co-actors as autonomous planning partners or merely passive tools/obstacles.',
    teachingHook:
      'Both partners ending up in New York does not make kidnapping a shared trip—means and mutual responsiveness define sociality.',
    linkedConceptIds: [
      'bratman-circularity-meshing',
      'tuomela-we-mode-i-mode',
      'plural-subject-vs-planning',
    ],
  },
  {
    name: 'Intrinsic Relationality vs. Contingent Moral Obligation in Joint Action',
    subfield: 'Collective Agency & Group Minds',
    mechanics:
      'A recurring fault line divides theorists who build directed duties and mutual rebuke directly into the metaphysics of joint commitment from those who derive moral duties afterward via reliance and assurance.',
    canonicalExamples: [
      'Gilbert (1996) vs. Bratman (2014) on whether shared walking permits silent unilateral departure without moral blame.',
      'Searle’s internalist brain-in-a-vat we-intentions vs. Meijers/Schmid’s relational obligation demands.',
    ],
    recognitionCue:
      'Ask: "If two co-actors agree up front that neither owes any explanation for leaving, are they still genuinely acting together?"',
    teachingHook:
      'Your answer immediately sorts Gilbertian relational holism from Bratmanian planning minimalism.',
    linkedConceptIds: [
      'shared-agency-normativity',
      'searle-deontic-powers-solipsism',
      'plural-subject-vs-planning',
    ],
  },
  {
    name: 'Embodied Rule-Sensitivity Without Explicit Rule-Recitation',
    subfield: 'Social Construction, Kinds & Ideology',
    mechanics:
      'Both analytic and continental social theories discover that institutions survive because social rules sink below reflective consciousness into bodily habits, posture, and pre-reflective social feel.',
    canonicalExamples: [
      'Searle (1995): The Background enables rule-sensitive navigation of money and etiquette without reciting formulas.',
      'Bourdieu (1977): Habitus produces strategic class-calibrated improvisation as an automatic "feel for the game."',
    ],
    recognitionCue:
      'Whenever an objection claims "Nobody explicitly thinks about those norms daily!", look for Background/habitus embodiment.',
    teachingHook:
      'A pianist does not read music theory mid-arpeggio; social power likewise plays through trained muscle memory.',
    linkedConceptIds: [
      'searle-declarations-background',
      'bourdieu-habitus-field',
      'ideological-naturalization',
    ],
  },
  {
    name: 'Schemas-and-Resources Self-Validating Loop',
    subfield: 'Social Construction, Kinds & Ideology',
    mechanics:
      'Public cultural scripts allocate material wealth, safety, and institutional access asymmetrically, producing empirical inequalities that observers subsequently cite as natural proof validating the original biased script.',
    canonicalExamples: [
      'Haslanger (2012): Gendered caregiving schemas channel lower wages to women, making mothers’ lower pay appear "rational family choice."',
      'Bourdieu (1984): Inherited cultural capital passes elite school filters as "innate brilliance."',
    ],
    recognitionCue:
      'Trace circular justifications where an outcome caused by unequal rules is treated as the natural cause justifying those rules.',
    teachingHook:
      'If you starve one runner’s training budget and point to slower lap times as innate talent gaps, you are inside a schema-resource loop.',
    linkedConceptIds: [
      'haslanger-schemas-resources',
      'bourdieu-capital-symbolic-violence',
      'social-realism-constitutive-causal',
    ],
  },
  {
    name: 'Retroactive Substance Illusion via Iterative Citation',
    subfield: 'Social Construction, Kinds & Ideology',
    mechanics:
      'Repeated normative acts produce an enduring external track that observers misinterpret as the outward expression of an internal, pre-social essence preceding the performances.',
    canonicalExamples: [
      'Butler (1990): Stylized gender repetitions retroactively project the illusion of an abiding pre-discursive gender core.',
      'Foucault (1976): Modern psychiatric and legal classifications fabricate "sexual species" identities out of regulated acts.',
    ],
    recognitionCue:
      'Spot the Nietzschean inversion: "no doer behind the deed; the deed constructs the doer."',
    teachingHook:
      'Like a canyon carved gradually by flowing river water, repetition builds the illusion of a timeless stone mold.',
    linkedConceptIds: [
      'butler-performativity-intelligibility',
      'foucault-disciplinary-biopower',
      'hacking-looping-effects',
    ],
  },
  {
    name: 'Pre-Speech & Illocutionary Gatekeeping Before Explicit Disbelief',
    subfield: 'Epistemic Injustice & Silencing',
    mechanics:
      'Epistemic power operates prior to—or inside the pragmatics of—speech itself, stripping marginalized agents of speaking invitations, safe reception, or Austinian uptake long before a hearer weighs evidence.',
    canonicalExamples: [
      'Fricker (2007, Ch. 6): Preemptive testimonial injustice never asks marginalized witnesses to testify.',
      'Langton (1993): Illocutionary disablement prevents clear words ("no") from registering as refusal.',
      'Dotson (2011): Testimonial smothering forces coerced self-truncation before incompetent audiences.',
    ],
    recognitionCue:
      'Check if a speaker was excluded prior to speaking, self-censored, or spoke clearly without illocutionary uptake.',
    teachingHook:
      'Silence in an archive or meeting often marks active epistemic exclusion rather than absence of experience or consent.',
    linkedConceptIds: [
      'fricker-preemptive-identity-power',
      'langton-illocutionary-disablement',
      'epistemic-silencing',
    ],
  },
  {
    name: 'Active Epistemic Ignorance Masked as Neutral Rationality',
    subfield: 'Epistemic Injustice & Silencing',
    mechanics:
      'Dominant epistemic communities insulate themselves against counter-evidence not merely through passive gaps, but through socially rewarded refusal to learn subaltern concepts and protective standards of "objectivity."',
    canonicalExamples: [
      'Pohlhaus (2012) & Dotson (2012): Willful hermeneutical ignorance / contributory injustice dismissing marginalized concepts.',
      'Dotson (2014): Third-order epistemic oppression via resilient evidentiary gatekeeping.',
      'Mills (2007): White ignorance sustaining white-supremacist memory and misperception.',
    ],
    recognitionCue:
      'Watch for dominant speakers dismissing coherent marginalized vocabularies as "unscientific jargon" or "irrational emotion."',
    teachingHook:
      'Distinguish an empty pantry (passive lack of data) from locking the pantry door against food sitting on the porch (willful ignorance).',
    linkedConceptIds: [
      'pohlhaus-willful-ignorance',
      'dotson-three-orders-oppression',
      'mills-white-ignorance',
    ],
  },
  {
    name: 'Comparative Credibility Asymmetry & Meta-Blindness Spiral',
    subfield: 'Epistemic Injustice & Silencing',
    mechanics:
      'Because institutional credibility is allocated comparatively across competing voices, unearned credibility excess for privileged speakers simultaneously depresses dissenting credibility and entrenches arrogance and blindness to one’s own blind spots.',
    canonicalExamples: [
      'Medina (2013): Epistemic arrogance, laziness, and meta-blindness produced by unchallenged privilege.',
      'Manne (2018): Himpathy shielding privileged perpetrators while eroding victim credibility and self-trust.',
    ],
    recognitionCue:
      'Whenever an argument treats one person’s excessive praise as harmless in isolation, check comparative contested settings.',
    teachingHook:
      'Two pans on one scale: piling unearned authority onto one side automatically tips the complainant’s pan out of balance.',
    linkedConceptIds: [
      'medina-epistemic-friction',
      'manne-himpathy-gaslighting',
      'epistemic-injustice',
    ],
  },
  {
    name: 'Symbolic Affirmation Without Material Empowerment (Velvet-Chain Ideology)',
    subfield: 'Recognition, Redistribution & Critical Theory',
    mechanics:
      'Dominant institutions neutralize resistance and secure voluntary compliance by showering subordinated roles with flattering identity praise while withholding wages, legal rights, and material autonomy.',
    canonicalExamples: [
      'Honneth (2007): Praising "selfless caregivers" or "empowered flexible entrepreneurs" without material/institutional preconditions.',
      'Fraser (1997): Surface affirmative multiculturalism leaving deep economic class hierarchies untouched.',
    ],
    recognitionCue:
      'Compare flattering institutional rhetoric ("you’re heroes!") against actual legal powers, bargaining leverage, and compensation.',
    teachingHook:
      'Honneth’s 2007 rule of thumb: real recognition builds institutional capacity for autonomy; ideological recognition substitutes applause for power.',
    linkedConceptIds: [
      'honneth-recognition-ideology',
      'fraser-affirmative-transformative-misframing',
      'recognition-theory',
    ],
  },
  {
    name: 'Frame-Blindness Excluding Affected Non-Citizens (Meta-Political Misframing)',
    subfield: 'Recognition, Redistribution & Critical Theory',
    mechanics:
      'Theories assuming a fixed Westphalian nation-state boundary debate "what" goods or status citizens owe each other while silently locking out non-citizens harmed by global capital, borders, and supply chains.',
    canonicalExamples: [
      'Fraser (2008): Abnormal justice and misframing in transnational corporate and ecological harm.',
      'Young (2011): Sweatshop supply-chain responsibility crossing national jurisdictions via Social Connection.',
    ],
    recognitionCue:
      'Ask not just "How should benefits be divided?" ("what"), but "Who drew the membership border excluding affected outsiders?" ("who").',
    teachingHook:
      'Debating fairness solely among citizens inside a castle ignores the downstream villagers poisoned by the castle’s moat.',
    linkedConceptIds: [
      'fraser-affirmative-transformative-misframing',
      'fraser-bivalent-justice',
      'young-responsibility-parameters',
    ],
  },
  {
    name: 'Broken Dialectical Symmetry Under Colonial & Asymmetric Hierarchies',
    subfield: 'Recognition, Redistribution & Critical Theory',
    mechanics:
      'Classical European recognition models presume masters desire equal acknowledgment from subordinates; under racial colonialism, masters demand pure extraction and refuse reciprocal standing altogether.',
    canonicalExamples: [
      'Fanon (1952): Colonial masters seek labor rather than mutual recognition, trapping subjects in an epidermal racial schema.',
      'Mills (1997): The Racial Contract partitions white signatories from non-white subpersons exempt from mutual contract parity.',
    ],
    recognitionCue:
      'Test whether dominant actors genuinely recognize subordinate subjects as moral interlocutors or merely as tools/threats.',
    teachingHook:
      'Fanon shows Hegel’s famous master-slave reversal breaks down when white supremacy denies the colonized subject’s humanity from the start.',
    linkedConceptIds: [
      'fanon-alienated-recognition',
      'taylor-politics-of-recognition',
      'racial-contract',
    ],
  },
  {
    name: 'Microscopic Incident-Focus Masking Macroscopic Structural Cages',
    subfield: 'Structural Oppression, Race & Gender',
    mechanics:
      'Evaluating isolated rules, single remarks, or discrete laws one by one makes each barrier appear minor or excusable, obscuring how intersecting barriers lock agents inside systematic double binds.',
    canonicalExamples: [
      'Frye (1983): Inspecting a single wire of a birdcage hides the inescapable structure visible only upon stepping back.',
      'Collins (1990/2000): Matrix of domination interlocking across structural, disciplinary, hegemonic, and interpersonal domains.',
    ],
    recognitionCue:
      'Spot the classic dismissal: "Why complain about one small norm—you could easily step around it!"',
    teachingHook:
      'One traffic cone doesn’t trap a car; forty cones arranged in a perimeter grid around every exit do.',
    linkedConceptIds: [
      'frye-birdcage-oppression',
      'collins-matrix-standpoint',
      'five-faces-social-connection',
    ],
  },
  {
    name: 'Outsider-Within Epistemic Advantage Without Essentialist Infallibility',
    subfield: 'Structural Oppression, Race & Gender',
    mechanics:
      'Subjects forced to navigate both dominant institutions and marginalized communities cultivate dual interpretive fluency exposing contradictions invisible from privileged centers—without claiming infallible certainty.',
    canonicalExamples: [
      'hooks (1984): Looking from margin to center reveals intersecting capitalism, patriarchy, and racism.',
      'Collins (1986/2000): Black domestic workers and scholars acting as "outsiders within" dominant white institutions.',
      'Medina (2013): Kaleidoscopic consciousness countering privileged meta-blindness.',
    ],
    recognitionCue:
      'Look for arguments explaining epistemic insight via structural survival demands rather than mystical identity biology.',
    teachingHook:
      'Crossing tracks between two neighborhoods daily teaches you the city’s layout far better than staying inside one gated enclave.',
    linkedConceptIds: [
      'hooks-margin-to-center',
      'collins-matrix-standpoint',
      'medina-epistemic-friction',
    ],
  },
  {
    name: 'Idealizing Abstraction as Epistemic-Political Exclusion',
    subfield: 'Structural Oppression, Race & Gender',
    mechanics:
      'Formal normative models built around frictionless equal agents and perfect compliance marginalize urgent non-ideal historical injustices—functioning ideologically rather than innocently simplifying.',
    canonicalExamples: [
      'Mills (2005): Rawlsian ideal-as-idealized-model erases white supremacy, racial reparations, and patriarchy.',
      'Young (1990): Distributive models abstract away institutional powerlessness and cultural imperialism.',
    ],
    recognitionCue:
      'Watch whether a theory treats centuries of slavery, colonialism, or domestic subordination as secondary "partial compliance" footnotes.',
    teachingHook:
      'Designing triage purely for uninjured athletes leaves actual emergency patients stranded outside the clinic door.',
    linkedConceptIds: [
      'mills-ideal-theory-ideology',
      'racial-contract',
      'critical-theory-immanent-critique',
    ],
  },
  {
    name: 'Pluralistic Ignorance Sustaining Privately Rejected Norms',
    subfield: 'Trust, Norms, Conventions & Social Power',
    mechanics:
      'Because agents observe public conformity while private dissent stays hidden, false empirical and normative expectations perpetuate practices that an overwhelming silent majority privately wishes to abandon.',
    canonicalExamples: [
      'Bicchieri (2006/2017): Campus drinking norms, workplace overwork, or harmful traditional norms surviving despite widespread private disapproval.',
      'Lukes (1974): Latent dissatisfaction suppressed when second- and third-face agenda norms block open articulation.',
    ],
    recognitionCue:
      'Look for sharp gaps between anonymous private surveys and loud public conformity.',
    teachingHook:
      'Everyone claps because each fears being the sole skeptic—revealing the survey instantaneously collapses the norm.',
    linkedConceptIds: [
      'bicchieri-descriptive-vs-social-norms',
      'bicchieri-social-norms',
      'lukes-three-faces-power',
    ],
  },
  {
    name: 'Invisible Architecture of Power: Self-Policing Without Visible Force',
    subfield: 'Trust, Norms, Conventions & Social Power',
    mechanics:
      'Modern social power achieves maximum efficiency when overt violence recedes behind agenda-setting, desire-shaping, normalizing surveillance, and demographic administration that enlist subjects in policing themselves.',
    canonicalExamples: [
      'Lukes (1974/2005): Third dimension shapes latent preferences so conflict never surfaces.',
      'Foucault (1975/1976): Panopticism internalizes surveillance; biopower optimizes aggregate life statistics.',
      'Baier (1986): Exploitative or manipulated trust networks failing the moral transparency test.',
    ],
    recognitionCue:
      'Question any claim that "absence of open protest or armed guards proves everyone consents freely."',
    teachingHook:
      'A Panopticon tower needs zero guards inside once inmates assume someone might always be watching.',
    linkedConceptIds: [
      'foucault-disciplinary-biopower',
      'lukes-three-faces-power',
      'hardin-vs-baier-trust',
    ],
  },
];

export const SOCIAL_ADDED_CROSS_CONNECTIONS: CrossConnection[] = [
  {
    targetSuiteId: 'metaphysics',
    targetSuiteTitle: 'Metaphysics',
    bridgeConcept: 'Grounding, Anchoring, Realist Construction & Multiple Realizability',
    structuralParallel:
      'Brian Epstein’s grounding/anchoring framework and List & Pettit’s supervenient corporate agency import contemporary metaphysical grounding and non-reductive physicalism directly into institutional reality.',
    keyContrast:
      'Physical metaphysics examines mind-independent natural kinds (electrons, water), whereas social metaphysics tracks interactive, attitude- and history-anchored kinds whose essence shifts across social contexts (Ásta, Haslanger).',
    teachingBridge:
      'Ask students whether Searle’s dollar bill or List & Pettit’s corporation satisfies strict Finean grounding without anthropocentric reduction.',
  },
  {
    targetSuiteId: 'ethics',
    targetSuiteTitle: 'Ethics & Metaethics',
    bridgeConcept: 'Deontic Powers, Epistemic Virtues, Trust & Forward-Looking Responsibility',
    structuralParallel:
      'Fricker’s hybrid testimonial/hermeneutical justice virtues, Baier’s moral goodwill trust, and Young’s structural connection parameters extend individual virtue and duty ethics into power-laden collective contexts.',
    keyContrast:
      'Individual moral philosophy prioritizes blameworthy guilt and discrete intention, whereas structural social philosophy tracks non-blaming forward-looking political responsibility and systemic misogyny/ideology.',
    teachingBridge:
      'Compare Scanlonian contractualism on personal promises with Gilbert’s non-moral directed obligations and Young’s Social Connection Model.',
  },
  {
    targetSuiteId: 'logic',
    targetSuiteTitle: 'Logic & Hetuvidya',
    bridgeConcept: 'Judgment Aggregation, Discursive Dilemma & Common Knowledge Modalities',
    structuralParallel:
      'List & Pettit’s impossibility theorem on proposition-wise voting and David Lewis’s common-knowledge coordination chains rely directly on formal logical consistency and epistemic modal iteration.',
    keyContrast:
      'Pure formal logic evaluates static truth-preservation among propositions, whereas social ontology analyzes institutional decision procedures forced to trade individual vote-responsiveness for diachronic collective consistency.',
    teachingBridge:
      'Write out the 3-judge Discursive Dilemma truth table `(P & Q) <-> R` to show formal logic driving corporate metaphysics.',
  },
  {
    targetSuiteId: 'philosophy-of-science',
    targetSuiteTitle: 'Philosophy of Science',
    bridgeConcept: 'Interactive Human Kinds, Standpoint Objectivity & Epistemic Resilience',
    structuralParallel:
      'Ian Hacking’s interactive kinds, Haslanger’s social realism, Collins’s Black feminist epistemology, and Dotson’s third-order paradigm resilience parallel Kuhn’s paradigms and Harding’s strong objectivity.',
    keyContrast:
      'Physical sciences study indifferent objects unaffected by naming, whereas social sciences confront interactive subjects whose self-awareness loops back into the classification.',
    teachingBridge:
      'Contrast quarks (indifferent kinds) with psychiatric diagnoses or racial categories (Hacking looping effects) in seminar.',
  },
  {
    targetSuiteId: 'phenomenology',
    targetSuiteTitle: 'Phenomenology',
    bridgeConcept: 'Embodied Habitus, Colonial Racial Schema & Performativity',
    structuralParallel:
      'Bourdieu’s habitus, Searle’s pre-reflective Background, Fanon’s lived epidermal racial schema, and Butler’s embodied performativity inherit Merleau-Ponty’s bodily intentionality and Sartre’s gaze.',
    keyContrast:
      'Classical phenomenology often bracketed historical race, class, and gender to describe universal structures of consciousness, whereas Fanon, Butler, and Bourdieu politicize the sedimented social world.',
    teachingBridge:
      'Pair Merleau-Ponty’s *Phenomenology of Perception* bodily schema directly against Chapter 5 of Fanon’s *Black Skin, White Masks*.',
  },
  {
    targetSuiteId: 'cognitive-science',
    targetSuiteTitle: 'Cognitive Science',
    bridgeConcept: 'Joint Intention, Embodied Dispositions & Expectation Architecture',
    structuralParallel:
      'Bratman’s BDI planning, Searle’s pre-intentional Background, Bourdieu’s habitus, and Bicchieri’s empirical/normative expectation triggers model how embodied cognition sustains macro-social institutions.',
    keyContrast:
      'Cognitive science investigates sub-personal neural/computational mechanisms, whereas social philosophy evaluates the normative authority, deontic powers, and power asymmetries organizing those mechanisms.',
    teachingBridge:
      'Use Bicchieri’s dual-expectation scripts and Searle’s Background to connect empirical schema psychology with philosophical social norms.',
  },
  {
    targetSuiteId: 'philosophy-of-technology',
    targetSuiteTitle: 'Philosophy of Technology',
    bridgeConcept: 'Panoptic Surveillance, Sociotechnical Scripts & Algorithmic Conferral',
    structuralParallel:
      'Foucault’s architectural panopticism and biopower, Epstein’s material non-human grounds of institutional facts, and Haslanger’s schema-resource loops mirror sociotechnical mediation and Winner’s artifact politics.',
    keyContrast:
      'Philosophy of technology foregrounds hardware mediation and enframing (*Gestell*), while social philosophy foregrounds human status conferral, epistemic exclusion, and distributive/recognition injustice.',
    teachingBridge:
      'Analyze a biometric border checkpoint using Foucault’s panopticism, Epstein’s material grounds, and Ásta’s institutional conferral simultaneously.',
  },
  {
    targetSuiteId: 'applied-philosophy',
    targetSuiteTitle: 'Applied Philosophy',
    bridgeConcept: 'Legal Authority, Clinical Trust, Speech Acts & Structural Triage',
    structuralParallel:
      'Langton’s illocutionary silencing, Kornhauser/Sager/List-Pettit judicial aggregation, Baier’s clinical/fiduciary trust, and Bicchieri’s public-health norm shifts power real-world legal and bioethical reforms.',
    keyContrast:
      'Applied philosophy resolves domain-specific normative dilemmas (courtrooms, hospitals, markets), drawing foundational diagnostic concepts (epistemic injustice, conferralism, social norms) from social philosophy.',
    teachingBridge:
      'Apply Frickerian testimonial injustice and Miranda/Bicchieri norm diagnostics to clinical pain dismissal or jury credibility disputes.',
  },
  {
    targetSuiteId: 'recent-philosophy',
    targetSuiteTitle: 'Recent Philosophy',
    bridgeConcept: 'Analytic Social Ontology, Non-Ideal Turn & Critical Poststructuralism',
    structuralParallel:
      'Social philosophy is a flagship engine of post-1990 recent philosophy—bridging Austinian speech acts, Lewisian conventions, Frankfurt School critical theory, Rawlsian non-ideal critique, and feminist metaphysics.',
    keyContrast:
      'General recent philosophy tracks broad linguistic/analytic/continental methods, while social philosophy specializes those tools on group minds, race, gender, recognition, and institutional power.',
    teachingBridge:
      'Show how J.L. Austin’s 1955 speech-act lectures spawn both Searle’s Status Function Declarations and Butler/Langton’s feminist politics.',
  },
  {
    targetSuiteId: 'emerging-philosophy',
    targetSuiteTitle: 'Emerging Fields',
    bridgeConcept: 'Digital Epistemic Bubbles, Corporate AI Agents & Social Jurisprudence',
    structuralParallel:
      'List & Pettit’s autonomous non-biological corporate agents, Medina’s epistemic friction against echo chambers, and Bicchieri’s experimental norm nudging directly inform emerging philosophy of AI agency and digital epistemology.',
    keyContrast:
      'Emerging fields study novel algorithmic platforms and digital minds, relying on social philosophy’s established diagnostics of pluralistic ignorance, third-order oppression, and non-human institutional grounds.',
    teachingBridge:
      'Test whether an autonomous decentralized organization (DAO) qualifies as a List-Pettit corporate group agent anchored in Epstein’s code-and-ledger grounds.',
  },
];

export const SOCIAL_ADDED_DISTRACTORS: KeyDistractor[] = [
  {
    id: 'soc-dist-7',
    trapName: 'Grounding vs. Anchoring Collapse',
    subfield: 'Social Ontology & Institutional Facts',
    severity: 'Lethal',
    confusedPair: 'Epstein’s Grounding vs. Anchoring',
    whySmartLearnersFallForIt:
      'Both relations help explain why an institutional fact exists, so learners lump them into generic "social dependence."',
    exactDistinction:
      'Grounding specifies which concrete facts make a token institutional fact obtain within a rule-frame (e.g., paper printed by the Treasury); anchoring explains what sets up or fixes that frame principle in the first place.',
    primarySourceDisproof:
      'Epstein, The Ant Trap (2015), Chs. 5–6 explicitly distinguishes the grounding relation from the frame-anchoring relation.',
    quickDiagnosticTest:
      'Ask: am I explaining why *this* metal coin satisfies our rule (ground), or why our society *adopted* the metal-coin rule (anchor)?',
    argueToExposeIt:
      'Point out that collapsing grounding and anchoring hides why non-human assets and environments ground corporate facts even without current human thoughts.',
  },
  {
    id: 'soc-dist-8',
    trapName: 'Conferralism-as-Relativist-Whim Trap',
    subfield: 'Social Ontology & Institutional Facts',
    severity: 'Subtle',
    confusedPair: 'Ásta’s Conferralism vs. Individual Wishful Thinking',
    whySmartLearnersFallForIt:
      'Saying social properties are "conferred by attitudes" sounds like "anyone can invent their own category instantly."',
    exactDistinction:
      'Conferral requires *social standing/authority* within an institutional or communal context, tracking a perceived base property and enforcing real social constraints independent of the target’s personal preference.',
    primarySourceDisproof:
      'Ásta, Categories We Live By (2018), Ch. 1 distinguishes authoritative conferral from subjective whim.',
    quickDiagnosticTest:
      'Can a batter unilaterally declare themselves "safe" against the home-plate umpire? No—conferral belongs to contextually empowered judges.',
    argueToExposeIt:
      'Cite Ásta’s baseball umpire paradigm: the strike is conferred by social standing, yet totally binding against the batter’s desires.',
  },
  {
    id: 'soc-dist-9',
    trapName: 'Causal vs. Constitutive Construction Swap',
    subfield: 'Social Ontology & Institutional Facts',
    severity: 'Classic',
    confusedPair: 'Causal Social Construction vs. Constitutive Social Construction',
    whySmartLearnersFallForIt:
      'Both explain how social forces produce non-biological realities.',
    exactDistinction:
      'X is *causally* constructed if social factors shape its empirical traits (pollution darkens moth wings; gendered diets affect bone density); X is *constitutively* constructed if social norms/relations enter the *very definition* of what it is to be an X (being a wife, senator, or Haslangerian woman).',
    primarySourceDisproof:
      'Haslanger, Resisting Reality (2012), Ch. 3–4; Hacking (1999) sharpen the causal/constitutive divide.',
    quickDiagnosticTest:
      'Ask: do social causes merely *alter* pre-existing traits, or do social relations *define* membership in the category?',
    argueToExposeIt:
      'Show that even if society stopped causing wage disparities tomorrow, "senator" or "spouse" remains constitutively social.',
  },
  {
    id: 'soc-dist-10',
    trapName: 'Interactive vs. Indifferent Kind Confusion',
    subfield: 'Social Ontology & Institutional Facts',
    severity: 'Classic',
    confusedPair: 'Hacking’s Looping Effect vs. Quantum Measurement Disturbance',
    whySmartLearnersFallForIt:
      'Both sound like "observing something changes it."',
    exactDistinction:
      'Indifferent kinds (quarks, plutonium) do not understand or respond to human linguistic categories; interactive human kinds change *because* self-aware agents interpret, resist, or enact their classifications.',
    primarySourceDisproof:
      'Hacking, The Social Construction of What? (1999), Ch. 4 contrasts quarks (indifferent) with human kinds (interactive).',
    quickDiagnosticTest:
      'Does the classified entity understand its own label and adjust life plans around it? If no, there is no Hacking looping effect.',
    argueToExposeIt:
      'Note that quarks remain utterly indifferent to textbook terminology whereas human patients organize activist movements around diagnostic labels.',
  },
  {
    id: 'soc-dist-11',
    trapName: 'Pro-Group I-Mode Misidentified as We-Mode',
    subfield: 'Collective Agency & Group Minds',
    severity: 'Lethal',
    confusedPair: 'Tuomela’s Pro-Group I-Mode vs. Genuine We-Mode',
    whySmartLearnersFallForIt:
      'In both cases, an individual energetically helps the group succeed.',
    exactDistinction:
      'In pro-group I-mode, an individual helps the group out of private/personal reasons and lacks the collectivity ("same boat") condition; in genuine we-mode, the agent thinks and acts as a group member bound by collective commitment to a shared ethos.',
    primarySourceDisproof:
      'Tuomela, The Philosophy of Sociality (2007), Ch. 2 devotes an entire taxonomy to separating pro-group I-mode from true we-mode.',
    quickDiagnosticTest:
      'Ask: if personal fame or bonus drops out while the team ethos stays intact, does the actor’s motivation collapse?',
    argueToExposeIt:
      'Run the prisoner’s dilemma test: pro-group I-mode agents defect under shifting private incentives, whereas we-mode agents sustain collective rationality.',
  },
  {
    id: 'soc-dist-12',
    trapName: 'Discursive Dilemma Summativist Illusion',
    subfield: 'Collective Agency & Group Minds',
    severity: 'Lethal',
    confusedPair: 'Premise-Based Aggregation vs. Conclusion-Based Majority Voting',
    whySmartLearnersFallForIt:
      'Democratic intuition assumes majority voting on every question automatically gives consistent collective answers.',
    exactDistinction:
      'In List & Pettit’s Discursive Dilemma, majorities endorsing each premise can coexist with a majority rejecting the logical conclusion—forcing groups to choose between logical consistency (premise-based collectivization) and member-by-member conclusion responsiveness.',
    primarySourceDisproof:
      'List & Pettit, Group Agency (2011), Ch. 2 proves the impossibility theorem across universal domain, anonymity, systematicity, and consistency.',
    quickDiagnosticTest:
      'Fill in the 3-judge table: (T,F->F), (F,T->F), (T,T->T). Count columns vertically (2/3 T, 2/3 T, 2/3 F)!',
    argueToExposeIt:
      'Ask whether a panel that approves every statutory element yet acquits the defendant can maintain coherent institutional precedent.',
  },
  {
    id: 'soc-dist-13',
    trapName: 'Group Consciousness / Spooky Qualia Strawman',
    subfield: 'Collective Agency & Group Minds',
    severity: 'Classic',
    confusedPair: 'Rational Corporate Agency vs. Phenomenal Group Consciousness',
    whySmartLearnersFallForIt:
      'Calling corporations "group agents" with beliefs and intentions evokes sci-fi hive-minds.',
    exactDistinction:
      'List & Pettit (and Gilbert) affirm rational, representational, and motivational group agency via organizational decision rules while explicitly rejecting eerie phenomenal group consciousness or biological sentience.',
    primarySourceDisproof:
      'List & Pettit, Group Agency (2011), Chs. 1 & 8 separate functional rational agency from phenomenal consciousness.',
    quickDiagnosticTest:
      'Can an entity hold coherent institutional beliefs and bear moral accountability without feeling bodily pain? Yes.',
    argueToExposeIt:
      'Clarify that List & Pettit assign corporations moral *agency* (duties/accountability), NOT moral *patienthood* (sentient suffering).',
  },
  {
    id: 'soc-dist-14',
    trapName: 'Honneth-Bourdieu "Misrecognition" Equivocation',
    subfield: 'Social Construction, Kinds & Ideology',
    severity: 'Lethal',
    confusedPair: 'Bourdieu’s Méconnaissance vs. Honneth’s Missachtung',
    whySmartLearnersFallForIt:
      'Both French and German terms translate into English simply as "misrecognition."',
    exactDistinction:
      'For Bourdieu, *méconnaissance* is epistemic misattribution: mistaking arbitrary inherited cultural capital for natural merit (sustaining symbolic violence); for Honneth, *Missachtung* is normative disrespect: denying love, legal rights, or social esteem.',
    primarySourceDisproof:
      'Bourdieu, Distinction (1984) vs. Honneth, The Struggle for Recognition (1995), Ch. 6.',
    quickDiagnosticTest:
      'Does "misrecognition" mean *being fooled into viewing domination as natural* (Bourdieu), or *being denied due respect* (Honneth)?',
    argueToExposeIt:
      'Point out the opposite valence: Bourdieu’s *méconnaissance* masks privilege smoothly, whereas Honneth’s *Missachtung* triggers moral outrage and struggle.',
  },
  {
    id: 'soc-dist-15',
    trapName: 'Butlerian Performativity-as-Theatrical-Choice Trap',
    subfield: 'Social Construction, Kinds & Ideology',
    severity: 'Classic',
    confusedPair: 'Performativity (Butler) vs. Voluntary Stage Acting (Goffman)',
    whySmartLearnersFallForIt:
      '"Performative" sounds like "putting on a conscious performance in front of an audience."',
    exactDistinction:
      'Butler draws on Austinian performatives and Foucaultian regulation: gender performativity is an *unconscious, coerced repetition of norms* that constitutes the subject itself—not an autonomous actor waking up to select a mask.',
    primarySourceDisproof:
      'Butler, Bodies That Matter (1993), Intro & Preface explicitly repudiates the "closet-choice voluntarism" reading of Gender Trouble.',
    quickDiagnosticTest:
      'Does a pre-gendered actor choose the script freely, or does iterated citation produce the gendered subject retroactively?',
    argueToExposeIt:
      'Quote Butler’s Nietzschean thesis: there is no sovereign "doer" standing outside discourse prior to the normative deed.',
  },
  {
    id: 'soc-dist-16',
    trapName: 'Willful Ignorance Collapsed Into Frickerian Gap',
    subfield: 'Epistemic Injustice & Silencing',
    severity: 'Lethal',
    confusedPair: 'Fricker’s Hermeneutical Injustice vs. Pohlhaus/Dotson’s Willful Ignorance',
    whySmartLearnersFallForIt:
      'Both involve dominant groups failing to understand marginalized experiences conceptually.',
    exactDistinction:
      'Fricker’s paradigm hermeneutical injustice assumes a *collective gap* where neither dominant nor marginalized knowers yet have the concept (no perpetrator); willful hermeneutical ignorance / contributory injustice occurs when marginalized groups *already possess* clear concepts that dominant knowers refuse to learn.',
    primarySourceDisproof:
      'Pohlhaus Jr. (Hypatia, 2012) & Dotson (Frontiers, 2012) explicitly critique Fricker’s single-resource assumption.',
    quickDiagnosticTest:
      'Did marginalized knowers already articulate the term internally? If yes, dominant dismissal is willful ignorance, not an innocent gap.',
    argueToExposeIt:
      'Ask whether dominant listeners faced an empty collective dictionary or simply refused to read the subaltern dictionary right in front of them.',
  },
  {
    id: 'soc-dist-17',
    trapName: 'Illocutionary Disablement vs. Perlocutionary Frustration',
    subfield: 'Epistemic Injustice & Silencing',
    severity: 'Lethal',
    confusedPair: 'Austinian Illocutionary Misfire vs. Perlocutionary Failure',
    whySmartLearnersFallForIt:
      'In both cases, the speaker says "no" and suffers a violation anyway.',
    exactDistinction:
      'In *perlocutionary frustration*, the hearer accurately grasps the illocutionary act of refusal ("she refused") and brutally overrides it; in *illocutionary disablement* (Langton), distorted background scripts prevent the utterance from securing uptake as a refusal in the first place.',
    primarySourceDisproof:
      'Langton, "Speech Acts and Unspeakable Acts" (1993) builds on Austin’s locution/illocution/perlocution triad.',
    quickDiagnosticTest:
      'Compare Davidson’s onstage actor shouting "Fire!": did the audience grasp a real warning and defy it (perlocution), or miss the warning force altogether (illocution)?',
    argueToExposeIt:
      'Emphasize that illocutionary silencing strikes the speaker’s *communicative agency*, not merely her causal persuasion.',
  },
  {
    id: 'soc-dist-18',
    trapName: 'First-Order Cure for Third-Order Oppression',
    subfield: 'Epistemic Injustice & Silencing',
    severity: 'Subtle',
    confusedPair: 'Dotson’s 1st/2nd-Order vs. 3rd-Order Epistemic Oppression',
    whySmartLearnersFallForIt:
      'Implicit-bias training and new glossary terms feel concrete and progressive.',
    exactDistinction:
      'First-order fixes prejudice within an adequate system and second-order expands missing concepts, whereas third-order oppression sits inside the *structural resilience of the dominant epistemological system itself*—blocking foundational paradigm critique.',
    primarySourceDisproof:
      'Dotson, "Conceptualizing Epistemic Oppression" (Social Epistemology, 2014) warns that intra-systemic reforms cannot touch third-order exclusion.',
    quickDiagnosticTest:
      'Do the institution’s foundational rules of admissible evidence dismiss external standpoints as incoherent? If yes, internal tweaking fails.',
    argueToExposeIt:
      'Challenge an interlocutor to explain how an evidentiary norm designed to exclude lived structural knowledge can validate the very critique seeking to abolish that norm.',
  },
  {
    id: 'soc-dist-19',
    trapName: 'Gaslighting-as-Ordinary-Disagreement Trap',
    subfield: 'Epistemic Injustice & Silencing',
    severity: 'Subtle',
    confusedPair: 'Abramson’s Epistemic Gaslighting vs. Testimonial Injustice / Debate',
    whySmartLearnersFallForIt:
      'Overused pop-psychology labels every firm disagreement "gaslighting."',
    exactDistinction:
      'Ordinary disagreement disputes a claim’s truth; testimonial injustice discounts credibility on a claim; epistemic gaslighting attacks the target’s *overall standing as a rational, sane reality-tester* to erode epistemic self-trust.',
    primarySourceDisproof:
      'Abramson, "Turning Up the Lights on Gaslighting" (2014) distinguishes targeted self-trust destruction from normal disagreement.',
    quickDiagnosticTest:
      'Is the speaker merely saying "You remembered the date wrong," or "You are hysterical and incapable of perceiving facts without me"?',
    argueToExposeIt:
      'Keep the term sharp: gaslighting aims to destroy the victim as an independent source of counter-evidence altogether.',
  },
  {
    id: 'soc-dist-20',
    trapName: 'Misogyny-as-Universal-Psychic-Hatred Strawman',
    subfield: 'Epistemic Injustice & Silencing',
    severity: 'Classic',
    confusedPair: 'Manne’s Structural Policing vs. Naive Psychological Hatred',
    whySmartLearnersFallForIt:
      'Etymology ("miso-gynia" = hatred of women) tempts people to claim "I love my mother and wife, so I can’t act misogynistically."',
    exactDistinction:
      'Manne defines sexism as rationalizing ideology and misogyny as the *hostile policing and enforcement mechanism* rewarding compliant women ("givers") while punishing women who breach patriarchal norms—even by men who genuinely love submissive female relatives.',
    primarySourceDisproof:
      'Manne, Down Girl (2018), Ch. 2 dismantles the "naive conception" requiring conscious hatred toward *all* women.',
    quickDiagnosticTest:
      'Can someone adore dutiful daughters while furiously punishing ambitious female rivals? Under Manne’s structural view, yes—that *is* misogyny.',
    argueToExposeIt:
      'Draw the law-enforcement analogy: police uphold traffic norms against violators without hating every law-abiding driver.',
  },
  {
    id: 'soc-dist-21',
    trapName: 'Fraser Affirmative vs. Transformative Reversal',
    subfield: 'Recognition, Redistribution & Critical Theory',
    severity: 'Subtle',
    confusedPair: 'Affirmative Recognition/Redistribution vs. Transformative Remedies',
    whySmartLearnersFallForIt:
      'Affirmative programs (welfare transfers, multicultural representation) look progressive on the surface.',
    exactDistinction:
      'Affirmative remedies adjust end-state outcomes without altering underlying class divisions or fixed group boundaries—sometimes fueling stigmatized resentment; transformative remedies restructure deep economic production and destabilize rigid binary group identities.',
    primarySourceDisproof:
      'Fraser, Justice Interruptus (1997), Ch. 1 maps the 2×2 affirmative/transformative matrix.',
    quickDiagnosticTest:
      'Does the reform leave the underlying class-and-identity division intact while patching outcomes? Then it is affirmative, not transformative.',
    argueToExposeIt:
      'Point out Fraser’s paradox: affirmative surface welfare paired with affirmative identity politics can unintentionally sharpen scapegoating backlash.',
  },
  {
    id: 'soc-dist-22',
    trapName: 'Ideological Recognition Mistaken for True Solidarity',
    subfield: 'Recognition, Redistribution & Critical Theory',
    severity: 'Subtle',
    confusedPair: 'Honneth’s Authentic Recognition vs. Ideological Recognition',
    whySmartLearnersFallForIt:
      'Both involve public praise, positive cultural esteem, and identity affirmation.',
    exactDistinction:
      'Authentic recognition supplies the real institutional, legal, and material conditions enabling autonomy; ideological recognition offers flattering praise ("heroic essential worker") precisely to mask material deprivation and induce voluntary compliance.',
    primarySourceDisproof:
      'Honneth, "Recognition as Ideology" (2007) adds the institutional-realization criterion against Althusserian skepticism.',
    quickDiagnosticTest:
      'Check if the praised group actually gained bargaining rights, wages, or legal power—or received applause in lieu of them.',
    argueToExposeIt:
      'Contrast applause slogans during crises with enforceable sick leave and hazard pay.',
  },
  {
    id: 'soc-dist-23',
    trapName: 'Fanonian Struggle Read as Purely Linguistic Assimilation',
    subfield: 'Recognition, Redistribution & Critical Theory',
    severity: 'Subtle',
    confusedPair: 'Hegelian Master-Slave Reciprocity vs. Fanon’s Colonial Asymmetry',
    whySmartLearnersFallForIt:
      'Both Fanon and Hegel use the vocabulary of master, slave, and recognition.',
    exactDistinction:
      'Hegel’s lord desires the bondsman’s subjective recognition; Fanon’s colonial master desires *only labor and obedience*, denying the colonized person reciprocal humanity and imposing an alienating epidermal racial schema.',
    primarySourceDisproof:
      'Fanon, Black Skin, White Masks (1952), Ch. 7 footnote directly contrasts Hegel’s master with the colonial white master.',
    quickDiagnosticTest:
      'Does the dominant system seek the subordinated group’s equal epistemic/moral verdict, or merely compliant labor?',
    argueToExposeIt:
      'Cite Fanon’s exact warning: emancipation handed peacefully down without struggle leaves colonized minds bound to white validation.',
  },
  {
    id: 'soc-dist-24',
    trapName: 'White Ignorance Reduced to Individual Skin-Color Biology',
    subfield: 'Structural Oppression, Race & Gender',
    severity: 'Lethal',
    confusedPair: 'Structural White Ignorance (Mills) vs. Genetic/Individual Ignorance',
    whySmartLearnersFallForIt:
      'The adjective "white" leads critics to assume Mills claims an innate cognitive defect strictly inside white bodies.',
    exactDistinction:
      'Mills uses "white ignorance" to diagnose *socially structured, historically produced cognitive distortion* rooted in white supremacy—which non-white subjects can internalize and individual white scholars can unlearn.',
    primarySourceDisproof:
      'Mills, "White Ignorance" (2007) explicitly rejects biological determinism and notes cross-racial diffusion of dominant racial schemas.',
    quickDiagnosticTest:
      'Can a non-white official reproduce white-ignorant historical amnesia, and can a white activist actively resist it? Yes.',
    argueToExposeIt:
      'Clarify that "white" specifies the *socio-structural racial hierarchy generating the ignorance*, not melanin-linked psychology.',
  },
  {
    id: 'soc-dist-25',
    trapName: 'Additive Oppression vs. Matrix of Domination',
    subfield: 'Structural Oppression, Race & Gender',
    severity: 'Classic',
    confusedPair: 'Collins’s Interlocking Matrix vs. Additive Layering',
    whySmartLearnersFallForIt:
      'It is tempting to model oppression mechanically as "race score + gender score + class score."',
    exactDistinction:
      'Collins (and Crenshaw / hooks) reject additive arithmetic: race, class, and gender co-constitute and transform each other qualitatively across four power domains (structural, disciplinary, hegemonic, interpersonal).',
    primarySourceDisproof:
      'Collins, Black Feminist Thought (2000), Ch. 11 critiques additive models in favor of interlocking matrix analysis.',
    quickDiagnosticTest:
      'Can you understand a Black woman’s workplace stereotyping simply by adding "generic racism" to "white middle-class sexism"? No—controlling images fuse them uniquely.',
    argueToExposeIt:
      'Cite Collins’s *controlling images* (e.g., Mammy or Welfare Queen): neither exists inside pure race-only or white-gender-only stereotypes.',
  },
  {
    id: 'soc-dist-26',
    trapName: 'Bicchieri Social Norm vs. Descriptive/Moral Norm Conflation',
    subfield: 'Trust, Norms, Conventions & Social Power',
    severity: 'Lethal',
    confusedPair: 'Social Norm vs. Descriptive Norm vs. Personal Moral Norm',
    whySmartLearnersFallForIt:
      'Everyday English calls any common habit or moral value a "social norm."',
    exactDistinction:
      'Descriptive norms rest strictly on *empirical* expectations without peer sanctions; personal/moral norms motivate *unconditionally* regardless of peer behavior; Bicchieri social norms require *conditional preference* backed by BOTH empirical and normative expectations.',
    primarySourceDisproof:
      'Bicchieri, Norms in the Wild (2017), Ch. 1 builds a strict diagnostic decision tree separating customs, descriptive norms, moral rules, and social norms.',
    quickDiagnosticTest:
      'Ask: "If everyone stopped doing X tomorrow and wouldn’t judge you, would you still do X?" Yes = moral/personal; No + no sanctions = descriptive; No + expects sanctions = social norm.',
    argueToExposeIt:
      'Run the counterfactual expectation flip to expose whether sanctions or mere coordination sustain the practice.',
  },
  {
    id: 'soc-dist-27',
    trapName: 'Lewis Convention vs. Mixed-Motive Social Norm',
    subfield: 'Trust, Norms, Conventions & Social Power',
    severity: 'Subtle',
    confusedPair: 'Lewisian Coordination Convention vs. Bicchieri Mixed-Motive Norm',
    whySmartLearnersFallForIt:
      'Both involve mutual expectations across populations.',
    exactDistinction:
      'Lewis conventions solve pure coordination dilemmas where nobody wants to deviate once everyone coordinates (driving on right); social norms resolve mixed-motive temptations (free-riding, dishonesty) where private temptation favors cheating unless normative sanctions restrain it.',
    primarySourceDisproof:
      'Lewis, Convention (1969), Ch. 1 vs. Bicchieri, The Grammar of Society (2006), Ch. 1.',
    quickDiagnosticTest:
      'If nobody is watching at 3 a.m., do you gain a private benefit from deviating? If yes (e.g., littering), it’s a social norm problem, not a pure Lewis convention.',
    argueToExposeIt:
      'Compare driving on the right (cheating kills you too) with paying tips or taxes (cheating pays privately absent normative enforcement).',
  },
  {
    id: 'soc-dist-28',
    trapName: 'Value-Neutral "Trust = Virtue" Fallacy',
    subfield: 'Trust, Norms, Conventions & Social Power',
    severity: 'Classic',
    confusedPair: 'Strategic/Mafia Trust (Hardin) vs. Morally Decent Trust (Baier)',
    whySmartLearnersFallForIt:
      'Civic rhetoric glorifies "high-trust societies" as inherently good.',
    exactDistinction:
      'Hardin’s encapsulated-interest trust thrives inside criminal syndicates and corrupt cartels too; Annette Baier insists trust requires accepting vulnerability to goodwill AND passes moral scrutiny only if surviving her *transparency test* (exposing underlying motives does not shatter the relation).',
    primarySourceDisproof:
      'Baier, "Trust and Antitrust" (Ethics, 1986) explicitly analyzes morally rotten trust networks and formulates the transparency test.',
    quickDiagnosticTest:
      'If revealing the true motives and power asymmetries holding a relationship together destroys the trust instantly, the trust fails Baier’s moral test.',
    argueToExposeIt:
      'Remind listeners that gang loyalty and coercive dependency exhibit robust predictive reliability while failing basic moral decency.',
  },
];
