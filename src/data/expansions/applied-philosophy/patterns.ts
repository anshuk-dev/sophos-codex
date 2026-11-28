import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
} from '../../../types/philosophy.ts';

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Substituted Judgment vs. Best Interests Split',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    mechanics:
      'Surrogate ethics bifurcates proxy authority between subjective historical reconstruction (what *this* patient would have chosen) and objective welfare calculation (what benefits an anonymous reasonable patient).',
    canonicalExamples: [
      'Buchanan & Brock’s Deciding for Others hierarchy prioritizing directives before best interests',
      'Dworkin’s precedent autonomy vs. Dresser’s experiential-interests dementia puzzle',
    ],
    recognitionCue:
      'Look for incapacitated patients whose past recorded values conflict with current comfort or relatives’ preferences.',
    teachingHook:
      'Never ask a surrogate "What do you want for Mom?"—ask "If Mom woke up clear-headed for five minutes and saw her chart, what would she tell us?"',
    linkedConceptIds: [
      'surrogate-substituted-judgment-best-interests',
      'informed-consent-disclosure-standards',
    ],
  },
  {
    name: 'Foreseen vs. Intended Asymmetry (DDE)',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    mechanics:
      'Non-consequentialist ethics separates bringing about harm as an intended end/causal means from foreseeably causing identical harm as an unwanted side effect of achieving a good end.',
    canonicalExamples: [
      'Palliative morphine sedation relieving terminal pain while foreseeably suppressing respiration',
      'Walzer’s tactical bomber targeting munitions vs. terror bomber targeting civilians',
    ],
    recognitionCue:
      'Spotted whenever two cases have identical physical outcomes yet diverge sharply in counterfactual goal ("Would my plan fail if the victim survived?").',
    teachingHook:
      'Apply the Counterfactual Success Test: if the patient wakes up pain-free and alive after sedation, the palliative doctor’s plan succeeded; if the victim wakes up after lethal poison, the act failed.',
    linkedConceptIds: [
      'doctrine-of-double-effect-bioethics',
      'rachels-active-passive-euthanasia',
      'walzer-moral-equality-combatants',
    ],
  },
  {
    name: 'Precedent Autonomy vs. Experiential Welfare',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    mechanics:
      'Deep conflict over whether an earlier competent self’s advance directives bind a later cognitively diminished self whose experiential preferences have radically shifted.',
    canonicalExamples: [
      'Ronald Dworkin’s "critical interests" vs. Rebecca Dresser’s "experiential interests" (Margo case)',
      'Ulysses contracts in psychiatric advance directives',
    ],
    recognitionCue:
      'Appears whenever a past living will mandates halting life support for a dementia patient who currently smiles and enjoys simple comforts.',
    teachingHook:
      'Ask students whether an advance directive governs a changed person like an honored last will or imposes a past stranger’s rule over a content present sentient being.',
    linkedConceptIds: [
      'surrogate-substituted-judgment-best-interests',
      'marquis-flo-vs-warren-personhood',
    ],
  },
  {
    name: 'Efficiency vs. Priority in Resource Allocation',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    mechanics:
      'Scarce-resource systems pit utilitarian maximization (most lives, life-years, or QALYs) against egalitarian lotteries and prioritarian concern for the worst-off or disabled.',
    canonicalExamples: [
      'Emanuel et al. (2020) multi-value Covid-19 ICU allocation framework',
      'John Harris’s critique of QALY "double jeopardy" against disabled patients',
    ],
    recognitionCue:
      'Triggered whenever triage metrics convert quality-of-life scores into tie-breakers for life-saving machines.',
    teachingHook:
      'Show that counting QALYs silently demotes anyone living happily with a mobility impairment behind someone without one—even if both recover identically.',
    linkedConceptIds: [
      'scarce-resource-triage-qalys',
      'principlism-spec-balancing',
    ],
  },
  {
    name: 'Giftedness Humility vs. Rational Design',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    mechanics:
      'Biomedical enhancement debates recur between maximizing expected well-being through deliberate genetic control and preserving humility toward the unchosen biological lottery.',
    canonicalExamples: [
      'Julian Savulescu’s Procreative Beneficence vs. Michael Sandel’s Giftedness critique',
      'Nick Bostrom’s posthuman enhancement defense vs. Leon Kass on dignity',
    ],
    recognitionCue:
      'Look for debates pairing embryo selection/gene editing with claims about parental control eroding solidarity.',
    teachingHook:
      'Contrast two postures toward parenting: "unconditional welcome of who arrives" versus "design-engineer accountability for every inherited limitation."',
    linkedConceptIds: [
      'human-enhancement-procreative-beneficence',
      'principlism-spec-balancing',
    ],
  },
  {
    name: 'Species-Overlap Parity (Modus Tollens Against Exclusion)',
    subfield: 'Animal Ethics & Moral Status',
    mechanics:
      'Any rationalist cognitive criterion offered to deny nonhuman animals moral standing proves too strong because human infants or profoundly impaired humans lack that criterion too.',
    canonicalExamples: [
      'Argument from Marginal Cases (Singer, Regan, Pluhar) vs. Carl Cohen’s kind-essentialism',
      'Marquis’s FLO reply vs. Warren’s cognitive personhood on infanticide',
    ],
    recognitionCue:
      'Spot a threshold (language, contracts, moral agency) used to exclude animals, then check whether all humans pass it.',
    teachingHook:
      'Remember it works as *leveling up*, not leveling down: recognizing infants matter proves syntax isn’t required for moral protection.',
    linkedConceptIds: [
      'argument-from-marginal-cases',
      'equal-consideration-vs-subjects',
      'korsgaard-fellow-creatures',
    ],
  },
  {
    name: 'Receptacle Aggregation vs. Inviolable Individuality',
    subfield: 'Animal Ethics & Moral Status',
    mechanics:
      'Total-utility reasoning treats sentient beings as replaceable containers of pleasure, whereas deontological and neo-Kantian frameworks anchor inviolable value in the individual subject.',
    canonicalExamples: [
      'Logic of the Larder replaceability puzzle (Salt/Stephen/Singer) vs. Regan’s inherent value',
      'Korsgaard’s Fellow Creatures critique of utilitarian pain aggregation',
    ],
    recognitionCue:
      'Appears when painless killing plus happy replacement leaves net utility unchanged or higher.',
    teachingHook:
      'Test any utilitarian replacement argument by swapping in human toddlers: if replacing a happy toddler fails ethically, the Logic of the Larder fails too.',
    linkedConceptIds: [
      'logic-of-the-larder',
      'equal-consideration-vs-subjects',
      'korsgaard-fellow-creatures',
    ],
  },
  {
    name: 'Political Differentiation (Citizens, Denizens, Sovereigns)',
    subfield: 'Animal Ethics & Moral Status',
    mechanics:
      'Replacing blanket universal animal rules with differentiated political obligations shaped by historical co-habitation, dependency, or ecological autonomy.',
    canonicalExamples: [
      'Donaldson & Kymlicka’s Zoopolis tripartite citizenship/denizenship/sovereignty model',
      'Wild animal suffering aid vs. sovereignty/trophic cascade restraint',
    ],
    recognitionCue:
      'Spotted when ethical duties to companion/farmed animals diverge sharply from duties toward urban wildlife or untouched predators.',
    teachingHook:
      'Map three concentric political zones: Household/Farm (Co-Citizens), City Park (Denizens), and Deep Wilderness (Foreign Sovereigns).',
    linkedConceptIds: [
      'donaldson-kymlicka-zoopolis',
      'nussbaum-nonhuman-capabilities',
      'wild-animal-suffering-intervention',
    ],
  },
  {
    name: 'Value Subjectivism vs. Objective Natural Goodness',
    subfield: 'Environmental & Climate Ethics',
    mechanics:
      'Environmental axiology oscillates between locating value solely inside conscious evaluators’ attitudes versus recognizing teleological flourishing and systemic creativity directly in nature.',
    canonicalExamples: [
      'Routley’s Last Man refuting human value-subjectivism',
      'Taylor’s teleological centers of life & Rolston’s objective systemic value vs. Callicott’s Humean sentiments',
    ],
    recognitionCue:
      'Check whether an ecosystem’s value disappears the moment all conscious observers vanish.',
    teachingHook:
      'Use Routley’s Last Man as a quick Geiger counter: if burning the empty forest still feels wrong, pure valuer-subjectivism is under pressure.',
    linkedConceptIds: [
      'routley-last-man-argument',
      'taylor-biocentric-egalitarianism',
      'rolston-systemic-objective-value',
    ],
  },
  {
    name: 'Intergenerational Buck-Passing & Spatial Dispersion',
    subfield: 'Environmental & Climate Ethics',
    mechanics:
      'Moral hazards multiply when actors capture concentrated near-term benefits while dispersing irreversible harms across borders and unborn centuries lacking retaliatory power.',
    canonicalExamples: [
      'Gardiner’s Perfect Moral Storm (global, intergenerational, theoretical storms)',
      'Broome & Stern vs. Nordhaus on pure time preference ($\delta$) in climate discounting',
    ],
    recognitionCue:
      'Look for asymmetric time horizons where victims are unborn and models justify delay via steep discount rates.',
    teachingHook:
      'Contrast symmetric neighbor disputes (both can bargain today) with generational shifts (future victims can never vote or sanction today’s emitters).',
    linkedConceptIds: [
      'gardiner-perfect-moral-storm',
      'broome-climate-justice-discounting',
    ],
  },
  {
    name: 'Biotic Holism vs. Social Hierarchy Critique',
    subfield: 'Environmental & Climate Ethics',
    mechanics:
      'Political ecologists challenge holistic nature-worship for blaming an undifferentiated "humanity" while erasing class exploitation, overconsumption, and indigenous land displacement.',
    canonicalExamples: [
      'Murray Bookchin’s Social Ecology critique of Deep Ecology',
      'Ramachandra Guha’s Third World critique of American wilderness preservation',
    ],
    recognitionCue:
      'Appears when conservation reserves displace agrarian poor or population blame obscures rich-nation industrial consumption.',
    teachingHook:
      'Ask: "Whose footprint drives the crisis—and who gets evicted when the fence goes up?"',
    linkedConceptIds: [
      'bookchin-social-ecology',
      'guha-environmentalism-of-poor',
      'land-ethic-vs-deep-ecology',
    ],
  },
  {
    name: 'Pre-Emptive Exclusionary Reasons vs. First-Order Weighing',
    subfield: 'General Jurisprudence & Legal Authority',
    mechanics:
      'Authoritative directives operate at a *second-order* level, instructing subjects not merely to weigh the law as one tip on the scale, but to exclude conflicting personal calculations.',
    canonicalExamples: [
      'Raz’s Service Conception, Normal Justification Thesis & Protected Reasons',
      'Traffic signals or arbitration rulings displacing case-by-case private judgment',
    ],
    recognitionCue:
      'Spotted whenever obeying authority requires refraining from acting on one’s own first-order cost-benefit assessment.',
    teachingHook:
      'A traffic light isn’t an extra advisory weight alongside your hurry; it’s a second-order command to *stop running your own intersection calculation*.',
    linkedConceptIds: [
      'raz-service-conception-authority',
      'exclusive-vs-inclusive-positivism',
    ],
  },
  {
    name: 'Social Source Pedigree vs. Moral Incorporation',
    subfield: 'General Jurisprudence & Legal Authority',
    mechanics:
      'Jurisprudential battle over whether moral clauses in constitutions genuinely make moral truth a legal validity condition or merely delegate gap-filling discretion to judges.',
    canonicalExamples: [
      'Raz’s Exclusive Positivism (Sources Thesis) vs. Hart/Coleman Inclusive Positivism',
      'Kelsen’s Stufenbau purification vs. Dworkin’s Integrity principles',
    ],
    recognitionCue:
      'Look for cases citing "cruel and unusual" or "equal protection" clauses as tests of statutory validity.',
    teachingHook:
      'Ask: When the Eighth Amendment bans "cruel" punishment, is moral philosophy *already inside* the law (Coleman) or a *tool judges use to make* new legal bounds (Raz)?',
    linkedConceptIds: [
      'exclusive-vs-inclusive-positivism',
      'raz-service-conception-authority',
      'kelsen-pure-theory-grundnorm',
      'dworkin-integrity-hercules',
    ],
  },
  {
    name: 'Threshold Injustice Invalidation (Radbruch / Finnis)',
    subfield: 'General Jurisprudence & Legal Authority',
    mechanics:
      'Sophisticated natural-law positions uphold ordinary imperfect positive laws for social certainty while reserving invalidation or focal disqualification for extreme moral corruption.',
    canonicalExamples: [
      'Radbruch’s Intolerability and Disavowal Formulas applied to Nazi/border-guard laws',
      'Finnis’s Aristotelian *focal meaning* analyzing wicked statutes as peripheral, defective law',
    ],
    recognitionCue:
      'Triggered in transitional-justice trials where defendants plead "I followed an enacted statute!"',
    teachingHook:
      'Never let students strawman natural law as "any unfair tax vanishes"; show Radbruch’s extreme threshold and Finnis’s focal-vs.-peripheral nuance.',
    linkedConceptIds: [
      'radbruch-formula-wicked-law',
      'finnis-new-natural-law',
      'fuller-inner-morality',
    ],
  },
  {
    name: 'Institutional Aim vs. Individual Distribution (Two-Level Rule)',
    subfield: 'Punishment, Criminal & Tort Justice',
    mechanics:
      'Resolves intractable moral paradoxes by assigning consequentialist efficiency to justify maintaining an *institution* while locking deontological desert/rights onto *individual* applications inside it.',
    canonicalExamples: [
      'Hart’s Prolegomenon (General Justifying Aim vs. Retribution in Distribution)',
      'Rawls’s "Two Concepts of Rules" distinguishing practice rules from particular acts',
    ],
    recognitionCue:
      'Appears whenever framing an innocent person or punishing disproportionately threatens utility maximization.',
    teachingHook:
      'Separate the architect’s question ("Why build the criminal court?") from the judge’s question ("Who may we sentence inside it?").',
    linkedConceptIds: [
      'hart-prolegomenon-punishment',
      'mens-rea-moral-luck-criminal',
      'expressive-communicative-punishment',
    ],
  },
  {
    name: 'Bilateral Corrective Nexus vs. Systemic Deterrence',
    subfield: 'Punishment, Criminal & Tort Justice',
    mechanics:
      'Tort philosophy contrasts private relational accountability binding one specific doer to one specific victim against forward-looking incentive pricing aimed at society-wide accident reduction.',
    canonicalExamples: [
      'Coleman, Weinrib & Ripstein on Corrective Justice correlativity',
      'Calabresi & Posner economic-efficiency deterrence models of accident law',
    ],
    recognitionCue:
      'Test why damages go to *this* injured plaintiff and require causal proof linking *this* defendant.',
    teachingHook:
      'Ask: If tort law were strictly about deterring future carelessness, why shouldn’t an unharmed near-miss pay fines directly to safety regulators instead of victims?',
    linkedConceptIds: [
      'corrective-justice-tort-law',
      'restorative-justice-paradigm',
    ],
  },
  {
    name: 'Asymmetric Ad Bellum Infection vs. Symmetric In Bello Rules',
    subfield: 'Just War Theory & Intervention',
    mechanics:
      'Divides traditionalists who wall off battlefield fighting permissions from state aggression against revisionists who trace individual moral liability directly back to unjust war aims.',
    canonicalExamples: [
      'Walzer’s Moral Equality of Combatants vs. McMahan’s asymmetric Moral Liability',
      'McMahan’s distinction between deep morality of war and pragmatic international law',
    ],
    recognitionCue:
      'Look for conscripted invaders fighting lawful defenders—testing whether both hold equal moral rights to shoot.',
    teachingHook:
      'Compare boxing-ring equality (Walzer) with an armed robber coerced into firing at a bank guard (McMahan).',
    linkedConceptIds: [
      'walzer-moral-equality-combatants',
      'mcmahan-revisionist-just-war',
      'jus-post-bellum-humanitarian-intervention',
    ],
  },
  {
    name: 'Threshold Deontology Under Catastrophe (Supreme Emergency)',
    subfield: 'Just War Theory & Intervention',
    mechanics:
      'Absolute deontological prohibitions bend only at catastrophic existential thresholds—yet breaching them still leaves non-erasable moral stain ("dirty hands") rather than innocent exoneration.',
    canonicalExamples: [
      'Walzer’s Supreme Emergency (1940–41 existential peril vs. unjustified 1945 Dresden)',
      'Walzer’s Political Action: The Problem of Dirty Hands',
    ],
    recognitionCue:
      'Look for two strict triggers together: *imminent* threat AND *existential moral catastrophe*.',
    teachingHook:
      'Highlight the residue: even when necessity compels breaking a strict rule, the leader walks away with dirty hands, not a clean badge.',
    linkedConceptIds: [
      'walzer-supreme-emergency',
      'walzer-moral-equality-combatants',
    ],
  },
  {
    name: 'Adversarial Ethics Within Institutional Guardrails',
    subfield: 'Business, Engineering, Information & Research Ethics',
    mechanics:
      'Competitive roles (lawyers, market managers) permit intense adversarial pursuit *only* when actors refrain from sabotaging the institutional conditions (truth, Pareto efficiency) justifying competition.',
    canonicalExamples: [
      'Joseph Heath’s Market Failures Approach forbidding profiting from externalities or deception',
      'Norman Bowie’s Kantian side-constraints on fraud and coercion in firms',
    ],
    recognitionCue:
      'Spotted when someone defends harmful corporate tactics as "just aggressive business competition" inside a regulatory gap.',
    teachingHook:
      'Show that profiting from unpriced pollution isn’t playing the market game hard—it’s tipping over the scoreboard.',
    linkedConceptIds: [
      'heath-market-failures-approach',
      'bowie-kantian-capitalism',
      'friedman-shareholder-vs-freeman-stakeholder',
    ],
  },
  {
    name: 'Social Experimentation Without Individual Consent',
    subfield: 'Business, Engineering, Information & Research Ethics',
    mechanics:
      'Unlike clinical trials with formal opt-in consent, bridges, infrastructure, and software deployments impose real-world risks on non-consenting publics—shifting heightened vigilance and whistleblower obligations onto technical professionals.',
    canonicalExamples: [
      'Martin & Schinzinger’s Engineering as Social Experimentation',
      'De George’s five-condition whistleblowing escalation framework',
    ],
    recognitionCue:
      'Appears whenever novel technical scale outpaces proven safety data and management pressures engineers to ship anyway.',
    teachingHook:
      'Ask: "If no IRB approved this bridge or AI rollout, who safeguards the public subjects living inside the experiment?"',
    linkedConceptIds: [
      'engineering-social-experimentation',
      'whistleblowing-loyalty-dissent',
      'clinical-equipoise-research-ethics',
    ],
  },
  {
    name: 'Patient-Oriented Ontological Entropy Reduction',
    subfield: 'Business, Engineering, Information & Research Ethics',
    mechanics:
      'Shifts ethics from active human agent duties or sentient feelings toward the baseline moral standing of all structured informational beings resisting ontological destruction or corruption.',
    canonicalExamples: [
      'Luciano Floridi’s four laws of Information Ethics in the Infosphere',
      'Protecting scientific records, cultural archives, and algorithmic integrity against FFP and vandalism',
    ],
    recognitionCue:
      'Look for moral claims grounded in preserving structured informational existence rather than physical pain.',
    teachingHook:
      'Pair Floridi with Routley’s Last Man: erasing a priceless digital/scientific archive harms the infosphere even before considering downstream human inconvenience.',
    linkedConceptIds: [
      'floridi-infosphere-entropy',
      'research-integrity-ffp-coi',
    ],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'axiology',
    targetSuiteTitle: 'Axiology',
    bridgeConcept: 'Intrinsic Value, QALYs & Incommensurability',
    structuralParallel:
      'Applied ethics tests axiological categories directly: Rolston’s objective systemic value and Routley’s Last Man probe intrinsic non-instrumental worth, while QALY triage and climate discounting confront cross-domain value comparison.',
    keyContrast:
      'Axiology analyzes formal value structures (organic unities, fitting attitudes, parity) abstractly, whereas applied philosophy turns them into life-or-death triage and climate discount rules.',
    teachingBridge:
      'Use QALYs vs. Fair Innings and pure time preference ($\delta$) to show students why abstract axiological commensurability immediately changes hospital beds and carbon budgets.',
  },
  {
    targetSuiteId: 'social-philosophy',
    targetSuiteTitle: 'Social Philosophy',
    bridgeConcept: 'Institutional Facts, Epistemic Injustice & Hierarchy',
    structuralParallel:
      'Guha and Bookchin’s critiques of apolitical wilderness ecology mirror social philosophy’s analysis of power, structural oppression, and epistemic marginalization in clinical consent and corporate governance.',
    keyContrast:
      'Social philosophy theorizes status functions, recognition, and epistemic injustice structurally, whereas applied philosophy audits specific conservation zones, courtrooms, and hospital consent forms.',
    teachingBridge:
      'Connect Fricker’s testimonial injustice directly to medical paternalism and De George’s whistleblowing struggles when junior engineers’ warnings are dismissed.',
  },
  {
    targetSuiteId: 'philosophy-of-mind',
    targetSuiteTitle: 'Philosophy of Mind',
    bridgeConcept: 'Personal Identity & Precedent Autonomy',
    structuralParallel:
      'Surrogate standards and Dworkin vs. Dresser’s dementia dilemma depend directly on whether psychological continuity defines personal identity over time across severe cognitive decline.',
    keyContrast:
      'Philosophy of mind evaluates metaphysical criteria of mental continuity and agency, whereas clinical bioethics decides whether an advance directive written at 50 still binds care at 85.',
    teachingBridge:
      'Introduce the Margo dementia directive puzzle right after Parfitian psychological connectedness to watch metaphysics decide an ICU chart.',
  },
  {
    targetSuiteId: 'consciousness-studies',
    targetSuiteTitle: 'Consciousness Studies',
    bridgeConcept: 'Sentience, Valenced Experience & Moral Patienthood',
    structuralParallel:
      'Animal ethics (Singer, Regan, Korsgaard, Nussbaum) and fetal personhood debates (Warren vs. Marquis) turn crucially on which empirical indicators establish felt pain, self-awareness, and valenced subjectivity.',
    keyContrast:
      'Consciousness studies examines the Hard Problem and neural correlates of qualia, whereas applied animal and medical ethics set legal and moral policy thresholds under epistemic uncertainty.',
    teachingBridge:
      'Ask: If invertebrate or decapod pain remains scientifically contested, how does precautionary applied ethics act under consciousness uncertainty?',
  },
  {
    targetSuiteId: 'philosophy-of-science',
    targetSuiteTitle: 'Philosophy of Science',
    bridgeConcept: 'Clinical Equipoise, Statistical Bias & FFP Integrity',
    structuralParallel:
      'Randomized controlled trial ethics (Freedman’s equipoise, placebo controls) and research misconduct norms (FFP, p-hacking, COI) sit at the exact intersection of inductive methodology and human-subjects protection.',
    keyContrast:
      'Philosophy of science analyzes confirmation, falsification, and statistical inference, whereas research bioethics governs when epistemic gain justifies exposing real patients to control arms.',
    teachingBridge:
      'Show how p-hacking and selective trial non-publication violate *both* Popperian/inductive scientific rigor and Belmont beneficence toward patients.',
  },
  {
    targetSuiteId: 'philosophy-of-technology',
    targetSuiteTitle: 'Philosophy of Technology',
    bridgeConcept: 'Sociotechnical Mediation & Social Experimentation',
    structuralParallel:
      'Martin & Schinzinger’s framing of engineering as social experimentation directly extends technology philosophy’s insight that artifacts actively shape human risk exposure and agency.',
    keyContrast:
      'Philosophy of technology theorizes Heideggerian *Gestell* and postphenomenological mediation broadly, whereas engineering ethics operationalizes safety margins, informed public risk, and whistleblower escalation.',
    teachingBridge:
      'Pair Langdon Winner’s "Do Artifacts Have Politics?" with De George’s whistleblowing conditions to examine when an engineer must refuse unsafe design choices.',
  },
  {
    targetSuiteId: 'emerging-philosophy',
    targetSuiteTitle: 'Emerging Fields',
    bridgeConcept: 'Infosphere Entropy & Intergenerational Climate X-Risk',
    structuralParallel:
      'Luciano Floridi’s Information Ethics and Gardiner/Broome’s climate ethics anchor emerging macroethical fields tackling planetary tipping points, existential risk, and non-biological informational patients.',
    keyContrast:
      'Emerging fields surveys cutting-edge frontiers (X-phi, digital reality+, longtermism), whereas applied philosophy binds those insights to legal, environmental, and data-governance duties today.',
    teachingBridge:
      'Use Floridi’s four laws of the infosphere and Broome’s climate discounting ($\delta \approx 0$) to link long-term global ethics to immediate policy rules.',
  },
  {
    targetSuiteId: 'recent-philosophy',
    targetSuiteTitle: 'Recent Philosophy',
    bridgeConcept: 'Non-Identity Problem & Rule-Following Determinacy',
    structuralParallel:
      'Parfit’s Non-Identity Problem fuels Gardiner’s Theoretical Storm in climate ethics and Savulescu’s Procreative Beneficence, while Wittgensteinian/Kripkean rule-following debates underwrite Hart vs. Dworkin on penumbral discretion.',
    keyContrast:
      'Recent philosophy develops the pure semantic and population-axiology paradoxes, whereas applied philosophy confronts their concrete fallout in reproductive screening and appellate courts.',
    teachingBridge:
      'Demonstrate how Parfit’s Depletion Case directly challenges standard person-affecting harm arguments for aggressive carbon abatement.',
  },
  {
    targetSuiteId: 'metaphysics',
    targetSuiteTitle: 'Metaphysics',
    bridgeConcept: 'Mereology of Wholes, Natural Kinds & Persistence',
    structuralParallel:
      'Leopold and Rolston’s systemic ecosystem value vs. Taylor’s organismic individualism turns on mereological ontology, while Warren vs. Marquis depends on biological vs. psychological persistence conditions.',
    keyContrast:
      'Metaphysics debates composition and identity-over-time for their own sake, whereas applied philosophy determines whether an early embryo or an intact watershed bears direct moral standing.',
    teachingBridge:
      'Ask: Does a watershed count as a single genuine entity with its own good (Rolston), or merely a heap of organisms whose individual teleologies do all the moral work (Taylor)?',
  },
  {
    targetSuiteId: 'epistemology',
    targetSuiteTitle: 'Epistemology',
    bridgeConcept: 'Pre-Emptive Authority, Testimony & Expert Risk',
    structuralParallel:
      'Raz’s Normal Justification Thesis parallels the epistemology of deference to superior expertise, while informed consent disclosure and whistleblower documentation weigh standards of rational testimony and justification.',
    keyContrast:
      'Epistemology asks when deferring to expert testimony justifies *belief*, whereas Raz’s jurisprudence asks when deferring to legal directives justifies *pre-empting practical action*.',
    teachingBridge:
      'Compare epistemic deference ("Believe your cardiologist on valve mechanics") with practical authority ("Obey the traffic code even when you think speeding is safe").',
  },
  {
    targetSuiteId: 'logic',
    targetSuiteTitle: 'Logic & Hetuvidya',
    bridgeConcept: 'Defeasible Reasoning, Prima Facie Rules & Modus Tollens',
    structuralParallel:
      'Principlist specification/balancing, Dworkin’s weighted principles, and Kelsen’s dynamic validity chains exemplify non-monotonic defeasible logic rather than rigid deductive syllogisms.',
    keyContrast:
      'Formal logic abstracts monotonic consequence and defeasible operators syntactically, whereas applied jurisprudence and bioethics apply those structures to conflicting rights and statutory exceptions.',
    teachingBridge:
      'Map the Argument from Marginal Cases as an explicit *modus tollens* argument and Hart’s open texture as semantic vagueness breaking classical bivalent subsumption.',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'dist-substituted-vs-best-interests',
    trapName: 'Family Preference = Substituted Judgment Trap',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    severity: 'Classic',
    confusedPair: 'Substituted judgment (patient’s own reconstructed values) vs. Family wishes or Best Interests',
    whySmartLearnersFallForIt:
      'Family members usually serve as the legal surrogate, making it easy to assume their personal preferences constitute substituted judgment.',
    exactDistinction:
      'Substituted judgment strictly reconstructs what the *incapacitated patient* would choose if competent based on their prior values; best interests applies objective welfare when patient wishes are unknown; family wishes never govern independently.',
    primarySourceDisproof:
      'Buchanan & Brock, Deciding for Others (1989), Ch. 2: surrogates must act as faithful agents of the patient’s self-determination before falling back on objective best interests.',
    quickDiagnosticTest:
      'Ask: "Is the surrogate citing the patient’s own documented values, or imposing the surrogate’s own comfort/guilt?"',
    argueToExposeIt:
      'If a surrogate admits "I know Dad hated ventilators, but *I* can’t let go yet," they have abandoned substituted judgment.',
  },
  {
    id: 'dist-marquis-biological-vs-flo',
    trapName: 'Marquis "Species Membership / Soul" Trap',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    severity: 'Lethal',
    confusedPair: 'Marquis’s secular Future-Like-Ours (FLO) deprivation vs. Religious sanctity-of-human-DNA arguments',
    whySmartLearnersFallForIt:
      'Because Marquis reaches a strongly anti-abortion conclusion, learners assume he appeals to species sanctity or fetal personhood.',
    exactDistinction:
      'Marquis explicitly rejects bare biological-species arguments ("speciesism") and bypasses personhood; his argument rests purely on the secular harm of depriving a being of its valuable future experiences—implying rational aliens or future-bearing animals with an FLO could equally qualify.',
    primarySourceDisproof:
      'Don Marquis, "Why Abortion Is Immoral" (1989): explicitly criticizes crude "human life = wrong to kill" arguments as circular and grounds wrongness in loss of an FLO.',
    quickDiagnosticTest:
      'Check if the option cites "inherent dignity of human DNA" or "ensoulment" for Marquis—both are false.',
    argueToExposeIt:
      'Remind opponents that Marquis’s FLO principle actually cuts *for* voluntary euthanasia when a patient’s remaining future contains only unbearable agony with no valuable experiences left.',
  },
  {
    id: 'dist-rachels-all-killings-equal',
    trapName: 'Rachels "All Killings = Letting Die" Overstatement',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    severity: 'Subtle',
    confusedPair: 'Bare-difference equivalence vs. Equating every real-world killing and withholding',
    whySmartLearnersFallForIt:
      'Headline summaries proclaim "Rachels disproved the killing/letting die distinction," leading students to think every withholding of aid equals homicide.',
    exactDistinction:
      'Rachels argues the *bare* difference between killing and letting die has no *intrinsic* moral weight once motives, certainty, and outcomes are held fixed—meaning contextual features (consent, futility, pain, burden of aid) can still differentiate real cases.',
    primarySourceDisproof:
      'James Rachels, "Active and Passive Euthanasia" (NEJM, 1975): notes other factors (such as malice or consent) routinely make specific instances better or worse, while denying bare causal mode does the work.',
    quickDiagnosticTest:
      'Look for qualifiers: "in itself / holding motive and consequences fixed" (true) vs. "in every clinical situation regardless of consent or cost" (false).',
    argueToExposeIt:
      'Point out Rachels would never equate refusing to donate a kidney to a stranger with shooting a bystander; the Smith/Jones control holds rescue cost near zero and motive murderous.',
  },
  {
    id: 'dist-dde-anything-foreseen',
    trapName: 'DDE "Good Motive Excuses Everything" Trap',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    severity: 'Lethal',
    confusedPair: 'Strict four-condition DDE vs. Excusing any foreseen collateral harm as "not intended"',
    whySmartLearnersFallForIt:
      'Focusing solely on "foreseen vs. intended" makes learners forget the other three conditions of Double Effect.',
    exactDistinction:
      'DDE fails immediately if (a) the act itself is intrinsically wrong, (b) the bad effect serves as the *causal means* to the good effect (like terror bombing or harvesting one healthy person’s organs to save five), or (c) the collateral harm is disproportionate.',
    primarySourceDisproof:
      'Aquinas, ST II-II Q.64 a.7 & Warren Quinn (1989): harming an innocent person as the instrumental causal means violates DDE even if the actor subjectively regrets the harm.',
    quickDiagnosticTest:
      'Ask two questions: "Does the bad effect cause the good effect?" and "Is the harm proportionate?" If yes to causal means, DDE forbids it.',
    argueToExposeIt:
      'Test a "terror bomber" who sincerely weeps over dead civilians while bombing them to force early surrender: death is the *means* to peace, so DDE strictly condemns it.',
  },
  {
    id: 'dist-equipoise-single-clinician',
    trapName: 'Theoretical vs. Clinical Equipoise Trap',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    severity: 'Subtle',
    confusedPair: 'Freedman’s community-level Clinical Equipoise vs. Single-investigator 50/50 Theoretical Equipoise',
    whySmartLearnersFallForIt:
      'Both phrases use "equipoise" and concern uncertainty in randomized clinical trials.',
    exactDistinction:
      'Theoretical equipoise requires a single investigator to have literally zero personal preference (shattering on a single hunch); Freedman’s *clinical equipoise* requires honest disagreement within the broader *expert medical community*, allowing trials to finish rigorously.',
    primarySourceDisproof:
      'Benjamin Freedman, "Equipoise and the Ethics of Clinical Research" (NEJM, 1987): explicitly coined "clinical equipoise" to replace unworkable individual theoretical equipoise.',
    quickDiagnosticTest:
      'Check whose uncertainty counts: "one doctor’s personal 50/50 split" = theoretical; "honest division across the expert clinical community" = clinical equipoise.',
    argueToExposeIt:
      'Ask: If Dr. A favors Drug X 52/48 while Dr. B favors Drug Y 55/45, theoretical equipoise stops Dr. A—yet clinical equipoise says the community genuinely doesn’t know, so the trial must run.',
  },
  {
    id: 'dist-qaly-max-equals-fairness',
    trapName: 'Raw QALY Maximization = Fair Triage Trap',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    severity: 'Classic',
    confusedPair: 'Life-years maximization vs. Disability-adjusted QALY maximization',
    whySmartLearnersFallForIt:
      'QALYs look mathematically objective ("Quality-Adjusted Life Years"), masking normative biases baked into baseline quality weights.',
    exactDistinction:
      'Pure QALY triage assigns disabled patients lower quality-of-life multipliers (e.g., 0.7 instead of 1.0), systematically ranking them below non-disabled peers for identical life-saving ventilators ("double jeopardy")—which Emanuel et al. and John Harris warn against.',
    primarySourceDisproof:
      'John Harris, "QALYfying the Value of Life" (1987); Emanuel et al. (NEJM, 2020): distinguish saving lives/life-years from discriminatory disability-quality weighting.',
    quickDiagnosticTest:
      'Spot whether a triage rule penalizes an otherwise recoverable patient *solely* because of a pre-existing chronic disability unrelated to survival odds.',
    argueToExposeIt:
      'Ask: "Does a paraplegic’s life count 30% less when allocating a ventilator that will return both patients to their baseline?" No decent triage framework affirms that.',
  },
  {
    id: 'dist-kant-indirect-vs-korsgaard',
    trapName: 'Kant = Korsgaard Conflation Trap',
    subfield: 'Animal Ethics & Moral Status',
    severity: 'Lethal',
    confusedPair: 'Orthodox Kant’s indirect duties regarding animals vs. Korsgaard’s direct duties to fellow creatures',
    whySmartLearnersFallForIt:
      'Since Korsgaard is our foremost contemporary Kantian, learners assume either Kant endorsed direct animal rights or Korsgaard rejects animals as ends.',
    exactDistinction:
      'Kant himself denied animals direct moral standing (cruelty is wrong only because it harms human sympathy); Korsgaard explicitly departs from Kant’s conclusion using Kantian constructivist premises—arguing rational legislators must treat sentient animals as ends-in-themselves.',
    primarySourceDisproof:
      'Kant, Lectures on Ethics ("Duties Towards Animals and Spirits") vs. Korsgaard, Fellow Creatures (2018), Ch. 6: Korsgaard openly diagnoses and corrects Kant’s speciesist anthropocentrism.',
    quickDiagnosticTest:
      'Never attribute "indirect duty only" to Korsgaard, and never attribute "animals are ends-in-themselves" to historical Kant.',
    argueToExposeIt:
      'Quote Kant’s "man has no direct duties to animals" alongside Korsgaard’s "we legislate value for our shared animal nature"—two opposite conclusions from the same tradition.',
  },
  {
    id: 'dist-nussbaum-sympathy-vs-justice',
    trapName: 'Nussbaum Compassion vs. Capabilities Justice Trap',
    subfield: 'Animal Ethics & Moral Status',
    severity: 'Subtle',
    confusedPair: 'Voluntary human charity/sympathy for animals vs. Basic entitlements of justice',
    whySmartLearnersFallForIt:
      'Traditional liberalism (like Rawls) says we owe animals "duties of compassion and humanity" outside the strict sphere of political justice.',
    exactDistinction:
      'Nussbaum explicitly rejects Rawls’s relegation of animals to "compassion outside justice," insisting nonhuman animals suffer literal *injustices* when deprived of their species-appropriate threshold capabilities.',
    primarySourceDisproof:
      'Martha Nussbaum, Frontiers of Justice (2006), Ch. 6: critiques Rawls’s *Theory of Justice* §77 exclusion of animals from the sphere of justice.',
    quickDiagnosticTest:
      'Watch for "Rawlsian compassion" vs. "capability entitlements of justice." Nussbaum puts animals *inside* justice.',
    argueToExposeIt:
      'Ask: "If locking an intelligent parrot alone in a tiny dark box isn’t an *injustice* but merely unkind, why can’t Rawls explain the parrot’s entitlement to flourish?"',
  },
  {
    id: 'dist-zoopolis-universal-citizenship',
    trapName: 'Zoopolis "Citizenship for Wild Wolves" Trap',
    subfield: 'Animal Ethics & Moral Status',
    severity: 'Lethal',
    confusedPair: 'Zoopolis’s three differentiated statuses vs. Granting civic citizenship to all animals indiscriminately',
    whySmartLearnersFallForIt:
      'The book title *Zoopolis* ("animal city") tempts readers to think Donaldson and Kymlicka turn *every* animal into a co-citizen.',
    exactDistinction:
      'Zoopolis strictly limits *co-citizenship* to domesticated animals bred into shared mixed communities; *wild* animals are recognized as autonomous *sovereign* communities owed non-invasion, and *liminal* urban animals hold *denizenship*.',
    primarySourceDisproof:
      'Donaldson & Kymlicka, Zoopolis (2011), Ch. 5–7: explicitly warns against colonizing wild sovereign animals with paternalistic domestic citizenship.',
    quickDiagnosticTest:
      'Check the three categories immediately: Domesticated = Citizen; Liminal = Denizen; Wild = Sovereign.',
    argueToExposeIt:
      'Point out that treating a wilderness grizzly bear as a "citizen" subject to municipal policing would destroy wild animal autonomy—the exact opposite of Zoopolis.',
  },
  {
    id: 'dist-taylor-biocentrism-vs-leopold',
    trapName: 'Biocentrism (Taylor) = Ecocentrism (Leopold) Trap',
    subfield: 'Environmental & Climate Ethics',
    severity: 'Classic',
    confusedPair: 'Taylor’s individualist biocentrism vs. Leopold’s holistic ecocentrism',
    whySmartLearnersFallForIt:
      'Both reject anthropocentrism and extend moral standing beyond sentient animals to plants.',
    exactDistinction:
      'Taylor is an *individualist*: only individual living organisms (as teleological centers of life) have inherent worth, whereas ecosystems do not; Leopold is a *holist*: primary rightness belongs to the integrity and stability of the whole biotic community (including nonliving soils and waters).',
    primarySourceDisproof:
      'Paul Taylor, Respect for Nature (1986), Ch. 2 & 6 vs. Aldo Leopold, "The Land Ethic" (1949): Taylor explicitly distinguishes biocentric individualism from holistic land ethics.',
    quickDiagnosticTest:
      'Ask: "Do soils, rivers, or ecosystem wholes themselves possess direct standing?" Leopold = Yes; Taylor = No (only individual organisms).',
    argueToExposeIt:
      'Test them on culling invasive weeds to save a rare soil-community balance: Leopold prioritizes the community whole; Taylor weighs individual organismal proportionality.',
  },
  {
    id: 'dist-routley-anti-humanism',
    trapName: 'Routley Last Man "Human Extinction Good" Trap',
    subfield: 'Environmental & Climate Ethics',
    severity: 'Subtle',
    confusedPair: 'Nature has non-instrumental worth vs. Humans lack intrinsic worth / ought to vanish',
    whySmartLearnersFallForIt:
      'Critics confuse non-anthropocentrism ("humans aren’t the *only* source of value") with anti-humanism ("humanity is a plague").',
    exactDistinction:
      'Routley’s Last Man argument establishes solely that non-human nature possesses non-instrumental value alongside human beings—refuting *human chauvinism* (the claim that *only* humans matter), not valuing human extinction.',
    primarySourceDisproof:
      'Richard Routley (1973): defines "basic human chauvinism" as claiming nothing matters except human interests; rejecting chauvinism broadens value without devaluing humans.',
    quickDiagnosticTest:
      'Watch for "solely/exclusively human value" vs. "humans also matter." Non-anthropocentrism rejects exclusivity, not humanity.',
    argueToExposeIt:
      'Clarify: rejecting "Only humans count" does not mean "Humans don’t count"—it means "More than humans count."',
  },
  {
    id: 'dist-discount-rate-pure-time',
    trapName: 'Climate Discounting = Pure Time Discount Confusion',
    subfield: 'Environmental & Climate Ethics',
    severity: 'Lethal',
    confusedPair: 'Diminishing marginal utility of richer future wealth ($\\eta g$) vs. Pure time preference ($\\delta$)',
    whySmartLearnersFallForIt:
      'Economic climate models quote one headline social discount rate (e.g., 1.4% vs. 5%), hiding the ethical difference between its two terms.',
    exactDistinction:
      'Discounting future *dollars* ($\eta g$) assumes future societies are wealthier and value an extra dollar less; discounting future *well-being itself* ($\delta$) treats agony in 2100 as morally inferior solely because it happens later—which Broome and Stern reject as ethically indefensible.',
    primarySourceDisproof:
      'John Broome, Climate Matters (2012), Ch. 8; Stern Review (2007): $\\delta$ represents pure time preference on well-being and must stay near zero except for tiny existential-extinction hazards.',
    quickDiagnosticTest:
      'Decompose $r = \\delta + \\eta g$: if an argument treats distant future *suffering/deaths* (not merely rich consumers’ luxury dollars) as less weighty by date alone, that’s pure time preference bias.',
    argueToExposeIt:
      'Ask an economist using a 3% $\\delta$: "Would saving one child from choking today outweigh letting 100 children choke fifty years from now purely because of the calendar?"',
  },
  {
    id: 'dist-raz-authority-moral-truth',
    trapName: 'Raz "Law Always Has Legitimate Authority" Trap',
    subfield: 'General Jurisprudence & Legal Authority',
    severity: 'Lethal',
    confusedPair: 'Law *necessarily claims* legitimate authority vs. Every legal system actually *possesses* legitimate authority',
    whySmartLearnersFallForIt:
      'Raz’s Service Conception sounds morally laudatory, tempting students to read him as a natural lawyer saying every law binds morally.',
    exactDistinction:
      'Raz holds that law *necessarily claims* legitimate authority (a conceptual feature explaining why law purports to issue exclusionary reasons), even though wicked or foolish regimes frequently *fail* to possess actual justified authority under the Normal Justification Thesis.',
    primarySourceDisproof:
      'Joseph Raz, The Authority of Law (1979), Ch. 2 & The Morality of Freedom (1986), Ch. 4: explicitly defends philosophical anarchism’s partial truth that no blanket general duty to obey all law exists.',
    quickDiagnosticTest:
      'Separate *claiming* authority (essential conceptual property of law) from *having* justified authority (contingent moral achievement under NJT).',
    argueToExposeIt:
      'Point out Raz denies a universal moral obligation to obey even decent democratic laws across the board—so he certainly doesn’t sanctify all positive law.',
  },
  {
    id: 'dist-kelsen-grundnorm-social-fact',
    trapName: 'Kelsen Grundnorm = Empirical Social Fact Trap',
    subfield: 'General Jurisprudence & Legal Authority',
    severity: 'Subtle',
    confusedPair: 'Kelsen’s presupposed transcendental Grundnorm vs. Hart’s empirical Rule of Recognition',
    whySmartLearnersFallForIt:
      'Both sit at the apex of a positivist legal hierarchy and depend on system-wide efficacy.',
    exactDistinction:
      'Hart’s Rule of Recognition *exists as a complex empirical social fact* of official practice; Kelsen insists no empirical fact ("Is") can ever entail a legal norm ("Ought"), so his *Grundnorm* is an *epistemological presupposition* assumed by jurists to interpret effective coercive power as valid law.',
    primarySourceDisproof:
      'Hans Kelsen, Pure Theory of Law (1960), §34; H.L.A. Hart, The Concept of Law (1961), Ch. 6 & Endnote on Kelsen.',
    quickDiagnosticTest:
      'Look for "observable official social rule" (Hart) vs. "transcendental/hypothetical juristic presupposition bridging Is and Ought" (Kelsen).',
    argueToExposeIt:
      'Ask: Can you observe Kelsen’s Grundnorm by interviewing judges? No—Hart says you observe judicial practice directly; Kelsen says you *presuppose* the Grundnorm logically whenever you treat their practice as normative.',
  },
  {
    id: 'dist-finnis-unjust-law-never-valid',
    trapName: 'Finnis "Lex Iniusta = Non-Existent Positively" Trap',
    subfield: 'General Jurisprudence & Legal Authority',
    severity: 'Lethal',
    confusedPair: 'Finnis’s focal-meaning critique of unjust laws vs. Literal claim that unjust statutes have zero intra-systemic legal validity',
    whySmartLearnersFallForIt:
      'Positivist textbooks caricature natural law via Augustine/Aquinas’s slogan "an unjust law is not law" (*lex iniusta non est lex*).',
    exactDistinction:
      'Finnis explicitly rejects the crude claim that unjust rules vanish from legal books; he distinguishes valid intra-systemic positive rules (secondary/corrupt sense) from the *focal meaning* of law (rules binding in moral conscience for the common good). Even an unjust law may merit conditional compliance to avoid social chaos.',
    primarySourceDisproof:
      'John Finnis, Natural Law and Natural Rights (1980), Ch. 12 ("Unjust Laws"): explicitly explains the four distinct senses of *lex iniusta non est lex* and affirms collateral moral reasons not to subvert legal order lightly.',
    quickDiagnosticTest:
      'If an option says Finnis denies wicked statutes exist as social rules in court, reject it immediately.',
    argueToExposeIt:
      'Use Finnis’s own distinction: saying "a toxic hamburger isn’t *real* food" critiques nutritional failure (focal meaning) without denying the object exists on the plate.',
  },
  {
    id: 'dist-harm-principle-offense',
    trapName: 'Feinberg "Offense = Minor Harm" Conflation Trap',
    subfield: 'General Jurisprudence & Legal Authority',
    severity: 'Classic',
    confusedPair: 'Mill/Feinberg Harm Principle (setback to interests) vs. Feinberg Offense Principle (disliked mental states)',
    whySmartLearnersFallForIt:
      'Everyday speech calls anything unpleasant or insulting "harmful."',
    exactDistinction:
      'Feinberg rigorously reserves *Harm* for wrongful setbacks to welfare interests (health, property, liberty); *Offense* denotes universally disliked, transient mental states (disgust, shock, humiliation) that do *not* set back enduring interests—justifying regulation only under stringent mediating maxims (seriousness, non-avoidability, no abnormal susceptibility).',
    primarySourceDisproof:
      'Joel Feinberg, Harm to Others (1984) & Offense to Others (1985), Ch. 1–2: contrasts captive-bus vulgarity (offense) with bodily injury (harm) and bans regulating private moral shock (Devlin).',
    quickDiagnosticTest:
      'Check if a passenger can simply avert their eyes or avoid the venue: if reasonably avoidable, even Feinberg’s Offense Principle forbids criminalization.',
    argueToExposeIt:
      'Test Feinberg’s bus example vs. a private bookstore window: identical offensive images may be restricted on an inescapable city bus yet protected inside an optional adult shop.',
  },
  {
    id: 'dist-hart-aim-equals-distribution',
    trapName: 'Hart "Utilitarian Distribution" Trap',
    subfield: 'Punishment, Criminal & Tort Justice',
    severity: 'Lethal',
    confusedPair: 'General Justifying Aim of the institution vs. Principle of Distribution in individual cases',
    whySmartLearnersFallForIt:
      'Calling Hart’s view a "mixed theory" sounds like simply blending deterrence and retribution 50/50 at every sentencing hearing.',
    exactDistinction:
      'Hart never lets utilitarianism override the retributive gatekeeper of *Distribution*: general deterrence justifies *having* the criminal justice system, while voluntary guilt (*mens rea*) and proportionality strictly govern *who* gets punished and *how much*.',
    primarySourceDisproof:
      'H.L.A. Hart, "Prolegomenon to the Principles of Punishment" (1959/1968): explicitly separates Title/Liability ("Only an offender for an offense") from General Justifying Aim.',
    quickDiagnosticTest:
      'Verify whether deterrence is confined to the *institution’s overarching purpose* rather than justifying punishing innocent or non-voluntary actors.',
    argueToExposeIt:
      'Ask: Does Hart allow executing a mentally incompetent person or framing a suspect for maximum deterrence? Never—his Distribution guardrail blocks both.',
  },
  {
    id: 'dist-tort-corrective-vs-distributive',
    trapName: 'Tort Law = Distributive/Insurance Redistribution Trap',
    subfield: 'Punishment, Criminal & Tort Justice',
    severity: 'Subtle',
    confusedPair: 'Corrective Justice (bilateral doer-sufferer repair) vs. Distributive Justice / Deep-Pocket Loss Spreading',
    whySmartLearnersFallForIt:
      'Tort lawsuits transfer money from rich corporations to injured victims, mimicking social welfare redistribution.',
    exactDistinction:
      'Corrective justice (Coleman, Weinrib, Ripstein) holds that liability turns exclusively on transactional wrongfulness between *this* plaintiff and *this* defendant—irrespective of whether the plaintiff happens to be a billionaire and the negligent driver poor.',
    primarySourceDisproof:
      'Ernest Weinrib, The Idea of Private Law (1995), Ch. 3; Jules Coleman, Risks and Wrongs (1992): distributive wealth-equalization severs private law’s correlative nexus.',
    quickDiagnosticTest:
      'Ask: "Would a poor driver owe compensation for negligently wrecking a millionaire’s car?" Corrective justice says yes; distributive welfare wouldn’t.',
    argueToExposeIt:
      'Show that tort law enforces *bilateral repair of wrongfulness*, not means-tested redistribution—which belongs to tax-and-transfer social systems.',
  },
  {
    id: 'dist-walzer-moral-equality-pacifism',
    trapName: 'Walzer "Moral Equality Excuses War Crimes" Trap',
    subfield: 'Just War Theory & Intervention',
    severity: 'Classic',
    confusedPair: 'Symmetry in targeting enemy combatants vs. Symmetry in targeting civilians or war crimes',
    whySmartLearnersFallForIt:
      'Hearing "unjust soldiers hold equal moral rights to fight" makes learners assume *jus in bello* drops all moral restraints for unjust armies.',
    exactDistinction:
      'Walzer’s Moral Equality of Combatants extends *strictly* to targeting enemy *combatants* and military objectives; an unjust army remains strictly forbidden from attacking noncombatants, torturing POWs, or breaching proportionality.',
    primarySourceDisproof:
      'Michael Walzer, Just and Unjust Wars (1977), Ch. 3 & 9: soldiers on both sides share identical duties of noncombatant immunity and due care.',
    quickDiagnosticTest:
      'Check *who* is targeted: enemy soldiers (Walzer grants equal fighting permission) vs. civilians (strictly forbidden for both just and unjust sides).',
    argueToExposeIt:
      'Point out that Walzer condemns My Lai and terror bombing equally regardless of *ad bellum* righteousness.',
  },
  {
    id: 'dist-mcmahan-liability-equals-guilt',
    trapName: 'McMahan "Liability = Culpable Murderer" Trap',
    subfield: 'Just War Theory & Intervention',
    severity: 'Lethal',
    confusedPair: 'McMahan’s moral *liability* to defensive harm vs. Moral *blameworthiness/guilt* or legal criminality',
    whySmartLearnersFallForIt:
      'In ordinary English, "liable" sounds synonymous with "wickedly guilty and deserving punishment."',
    exactDistinction:
      'For McMahan, a deceived or coerced conscript fighting an unjust war may be completely *blameless* (excused from punishment) yet still *morally liable* to defensive force because they are a responsible agent posing an objectively unjust lethal threat—and McMahan preserves symmetric *laws* of war pragmatically.',
    primarySourceDisproof:
      'Jeff McMahan, Killing in War (2009), Ch. 1 & 3: explicitly decouples moral liability (defensive asymmetry) from culpability/blame and from international criminal law.',
    quickDiagnosticTest:
      'Verify whether the statement separates *defensive liability*, *culpable blame*, and *pragmatic international law*.',
    argueToExposeIt:
      'Use McMahan’s "conscientious tricked driver" analogy: you have zero moral guilt if someone secretly altered your brakes—yet the pedestrian isn’t obliged to stand still and die to preserve your "equal right."',
  },
  {
    id: 'dist-friedman-unlawful-profit',
    trapName: 'Friedman "Greed Beyond Law/Fraud" Caricature Trap',
    subfield: 'Business, Engineering, Information & Research Ethics',
    severity: 'Classic',
    confusedPair: 'Friedman’s actual fiduciary thesis vs. Caricature endorsing fraud, coercion, or lawbreaking',
    whySmartLearnersFallForIt:
      'Critics often quote only Friedman’s provocative title ("The Social Responsibility of Business Is to Increase Its Profits").',
    exactDistinction:
      'In the essay’s final sentence (quoting *Capitalism and Freedom*), Friedman explicitly restricts profit-making to "open and free competition **without deception or fraud**," within "the basic rules of the society, both those embodied in **law** and those embodied in **ethical custom**."',
    primarySourceDisproof:
      'Milton Friedman, NYT Magazine (1970): explicitly includes non-deception, non-fraud, law, and ethical custom as binding side-constraints on executive agency.',
    quickDiagnosticTest:
      'Reject any option claiming Friedman allows executives to bribe officials or lie to customers whenever profitable.',
    argueToExposeIt:
      'Expose the real target of Heath and Freeman’s critiques: even *without* breaking positive laws or committing obvious fraud, corporations still harm society via legal regulatory loopholes and unpriced externalities.',
  },
  {
    id: 'dist-heath-csr-moral-heroism',
    trapName: 'Heath Market Failures = Philanthropic CSR Trap',
    subfield: 'Business, Engineering, Information & Research Ethics',
    severity: 'Lethal',
    confusedPair: 'Heath’s Market Failures Approach vs. Generic "Give Profits Away to Charity" CSR',
    whySmartLearnersFallForIt:
      'Both criticize pure shareholder maximization, tempting learners to treat Heath as another advocate of corporate philanthropy.',
    exactDistinction:
      'Heath *rejects* naive CSR altruism that ignores competitive market roles; instead, he demands firms refrain from exploiting market failures (externalities, asymmetries, monopolies, regulatory capture) while competing vigorously on price and quality inside efficient boundaries.',
    primarySourceDisproof:
      'Joseph Heath, Morality, Competition, and the Firm (2014), Ch. 1 & 4: explicitly critiques fuzzy stakeholder/CSR rhetoric for lacking institutional grounding in market efficiency.',
    quickDiagnosticTest:
      'Look for "don’t profit from externalities, asymmetries, or regulatory gaps" (Heath) vs. "donate profits to unrelated charities" (philanthropic CSR).',
    argueToExposeIt:
      'Ask: Under Heath, does planting decorative trees excuse a bank from predatory hidden overdraft fees? No—preventing information asymmetries is a core institutional duty, whereas tree charity is optional.',
  },
  {
    id: 'dist-floridi-infosphere-digital-only',
    trapName: 'Floridi "Infosphere = Only Software & Thermodynamics" Trap',
    subfield: 'Business, Engineering, Information & Research Ethics',
    severity: 'Subtle',
    confusedPair: 'Floridi’s ontological infosphere & metaphysical entropy vs. Cyberspace alone / Physics thermodynamics',
    whySmartLearnersFallForIt:
      '"Information" and "entropy" carry standard engineering and physics meanings (Claude Shannon bits, Boltzmann heat death).',
    exactDistinction:
      'For Floridi, the *infosphere* encompasses *all* informational entities—biological, analog, archival, social, and digital—while *entropy* denotes metaphysical impoverishment/destruction of structured being, *not* thermodynamic disorder or statistical surprise.',
    primarySourceDisproof:
      'Luciano Floridi, The Ethics of Information (2013), Ch. 4: explicitly warns against misreading "entropy" thermodynamically or restricting informational entities to digital bits.',
    quickDiagnosticTest:
      'Watch out for "heat dissipation" or "strictly online servers" in options describing Floridi’s four laws.',
    argueToExposeIt:
      'Show that burning a physical library of unique handwritten manuscripts inflicts massive Floridian *ontological entropy* without involving a single microchip.',
  },
];
