import type { PhilosophySuite } from '../../types/philosophy';

const suite: PhilosophySuite = {
  id: 'applied-philosophy',
  code: '21',
  title: 'Applied Philosophy',
  subtitle: 'Bioethics, Environmental Ethics, Jurisprudence & Moral Dilemmas',
  group: 'Society, Applied & Emerging',
  guideWords: 'AUTONOMY — DEEP ECOLOGY',
  summary:
    'Applied Philosophy tests normative theory against concrete institutional, biomedical, ecological, and legal dilemmas. Rather than merely applying deductive rules top-down, canonical work in bioethics (Beauchamp & Childress, Judith Jarvis Thomson), global poverty and animal ethics (Peter Singer, Tom Regan), environmental philosophy (Aldo Leopold, Arne Naess), and jurisprudence (H.L.A. Hart, Lon Fuller, Ronald Dworkin) clarifies concepts of rights, duties, moral standing, legal validity, and interpretive integrity under real-world conflict.',
  primarySources: [
    'Tom L. Beauchamp & James F. Childress, Principles of Biomedical Ethics (1979; 8th ed. 2019)',
    'Judith Jarvis Thomson, "A Defense of Abortion" (Philosophy & Public Affairs, 1971)',
    'Peter Singer, "Famine, Affluence, and Morality" (1972) & Animal Liberation (1975)',
    'Tom Regan, The Case for Animal Rights (1983)',
    'Aldo Leopold, A Sand County Almanac ("The Land Ethic", 1949)',
    'Arne Naess, "The Shallow and the Deep, Long-Range Ecology Movement: A Summary" (Inquiry, 1973)',
    'H.L.A. Hart, The Concept of Law (1961; Postscript 1994)',
    'Lon L. Fuller, The Morality of Law (1964) & Ronald Dworkin, Taking Rights Seriously (1977) / Law\'s Empire (1986)',
  ],
  etymologyLexicon: [
    {
      term: 'Autonomy',
      transliteration: 'autos + nomos',
      tradition: 'Bioethics / Kantian & Millian Moral Philosophy',
      meaning:
        'Literally "self-rule" or "self-governance": in Beauchamp and Childress, autonomous action requires intentionality, understanding, and freedom from controlling influences—grounding informed consent.',
      source: 'Beauchamp & Childress, Principles of Biomedical Ethics, Ch. 4',
    },
    {
      term: 'Non-maleficence',
      transliteration: 'primum non nocere',
      tradition: 'Medical Ethics',
      meaning:
        'The obligation not to inflict harm intentionally on others; distinct from beneficence, which requires positive action to prevent harm, remove harm, or promote good.',
      source: 'Beauchamp & Childress, Principles of Biomedical Ethics, Ch. 5',
    },
    {
      term: 'Speciesism',
      transliteration: 'species + -ism (coined by Richard Ryder, 1970)',
      tradition: 'Animal Ethics / Utilitarianism',
      meaning:
        'A prejudice or attitude of bias in favor of the interests of members of one\'s own species and against those of members of other species, analogous to racism or sexism.',
      source: 'Peter Singer, Animal Liberation (1975), Ch. 1',
    },
    {
      term: 'Subject-of-a-life',
      tradition: 'Deontological Animal Rights',
      meaning:
        'Regan\'s criterion for inherent value: an individual having beliefs, desires, perception, memory, a sense of the future, emotional life, preference-interests, and psychophysical identity over time.',
      source: 'Tom Regan, The Case for Animal Rights (1983), Ch. 7',
    },
    {
      term: 'Ecosophy T',
      transliteration: 'oikos (household) + sophia (wisdom)',
      tradition: 'Deep Ecology',
      meaning:
        'Arne Naess\'s personal ecological philosophy (named after his Tvergastein hut), grounded in the ultimate norm "Self-realization!"—expanding identification beyond the narrow ego to the ecological Self.',
      source: 'Arne Naess, Ecology, Community and Lifestyle (1989)',
    },
    {
      term: 'Rule of Recognition',
      tradition: 'Legal Positivism',
      meaning:
        'Hart\'s master secondary rule specifying the criteria by which primary and other secondary rules are identified as valid law of a given legal system, curing pre-legal uncertainty.',
      source: 'H.L.A. Hart, The Concept of Law (1961), Ch. 5–6',
    },
    {
      term: 'Open Texture',
      transliteration: 'Porosität (Friedrich Waismann)',
      tradition: 'Analytic Jurisprudence',
      meaning:
        'The ineradicable vagueness at the margins of general legal terms: rules have a settled core of application and a penumbra of uncertainty where judges must exercise discretion.',
      source: 'H.L.A. Hart, The Concept of Law (1961), Ch. 7',
    },
    {
      term: 'Law as Integrity',
      tradition: 'Interpretivist Jurisprudence',
      meaning:
        'Dworkin\'s ideal requiring political institutions to speak with one coherent voice of principle; judges interpret past decisions by balancing fit with prior law and substantive moral justification.',
      source: 'Ronald Dworkin, Law\'s Empire (1986), Ch. 6–7',
    },
  ],
  progressionLadder: [
    {
      tier: 'Basic',
      focus: 'Core Principles, Analogies & Moral Standing',
      competency:
        'Identify the four biomedical principles, Singer\'s drowning child and speciesism, Thomson\'s violinist case, Leopold\'s Land Ethic, and Hart\'s primary vs. secondary rules.',
      diagnosticCheck:
        'Distinguish non-maleficence from beneficence, shallow from deep ecology, and legal positivism from natural law.',
    },
    {
      tier: 'Intermediate',
      focus: 'Structural Distinctions & Rule-Principle Dynamics',
      competency:
        'Explain Thomson\'s separation of the right to life from the right to bodily support, Singer\'s strong vs. moderate famine principles, Regan\'s subjects-of-a-life critique of utilitarianism, and Fuller\'s eight desiderata.',
      diagnosticCheck:
        'Trace why Dworkin\'s distinction between all-or-nothing rules and weighted principles undermines Hart\'s model of rules.',
    },
    {
      tier: 'Advanced',
      focus: 'Specification, Balancing, Open Texture & Interpretivism',
      competency:
        'Apply Richardson-Beauchamp-Childress specification and balancing to clinical conflicts, analyze Naess\'s biospheric egalitarianism vs. Leopold\'s holism, and dissect Dworkin\'s semantic sting argument.',
      diagnosticCheck:
        'Evaluate how Hart\'s internal point of view differs from Austinian habit of obedience yet differs from moral endorsement.',
    },
    {
      tier: 'Expert',
      focus: 'Foundational Critiques & Cross-Domain Tensions',
      competency:
        'Assess inclusivist vs. exclusivist positivism after Hart\'s Postscript, evaluate ecofascism objections to Leopold, probe Thomson\'s tacit-consent/responsibility objections, and resolve conflicts between Regan\'s individual rights and holistic conservation.',
      diagnosticCheck:
        'Diagnose whether Fuller\'s inner morality of law is genuinely moral or merely an instrumental morality of efficacy.',
    },
  ],
  coreConcepts: [
    {
      id: 'principlism-spec-balancing',
      name: 'Principlism, Specification & Balancing',
      tier: 'Intermediate',
      definition:
        'Beauchamp and Childress\'s biomedical framework built on four prima facie principles—respect for autonomy, non-maleficence, beneficence, and justice—none of which holds lexical priority.',
      mechanism:
        'When principles conflict, clinicians and ethicists use specification (narrowing a general norm by adding context-specific conditions of who, what, where, and why) and balancing (weighing relative moral weights subject to proportionality, necessity, and least infringement).',
      primarySource: 'Beauchamp & Childress, Principles of Biomedical Ethics (8th ed., 2019), Ch. 1',
      recallAnchor: 'Four prima facie pillars; narrow via specification, weigh via balancing.',
    },
    {
      id: 'right-to-life-vs-unjust-killing',
      name: 'Right to Life vs. Right to Bodily Use',
      tier: 'Basic',
      definition:
        'Judith Jarvis Thomson\'s thesis that even if a fetus is granted a full right to life from conception, the right to life does not entail a right to the continued use of another person\'s body.',
      mechanism:
        'Via the Unconscious Violinist analogy, disconnecting oneself is neither necessarily unjust killing nor a violation of the violinist\'s right to life, separating the question of fetal personhood from the moral permissibility of abortion.',
      primarySource: 'Judith Jarvis Thomson, "A Defense of Abortion" (1971)',
      recallAnchor: 'Grant personhood for argument\'s sake; right to life ≠ right to another\'s kidneys.',
    },
    {
      id: 'equal-consideration-vs-subjects',
      name: 'Equal Consideration vs. Subjects-of-a-Life',
      tier: 'Intermediate',
      definition:
        'The foundational split in animal ethics between Singer\'s utilitarian equal consideration of sentience-based interests and Regan\'s rights-based protection of subjects-of-a-life.',
      mechanism:
        'Singer counts equal suffering equally regardless of species without attributing moral rights; Regan argues individuals with rich psychological continuity possess equal inherent value and cannot be sacrificed as mere receptacles for aggregate utility.',
      primarySource: 'Singer, Animal Liberation (1975); Regan, The Case for Animal Rights (1983)',
      recallAnchor: 'Singer weighs interests (suffering); Regan protects inherent value (rights).',
    },
    {
      id: 'land-ethic-vs-deep-ecology',
      name: 'The Land Ethic & Deep Ecology',
      tier: 'Intermediate',
      definition:
        'Two non-anthropocentric ecological frameworks: Leopold\'s holistic Land Ethic locates moral standing in the biotic community, while Naess\'s Deep Ecology grounds ecological identification in relational ontology and biospheric egalitarianism.',
      mechanism:
        'Leopold evaluates acts by whether they preserve the "integrity, stability, and beauty of the biotic community"; Naess contrasts shallow resource-conservation for human affluence with deep questioning of the human-nature dualism.',
      primarySource: 'Leopold, A Sand County Almanac (1949); Naess, Inquiry (1973)',
      recallAnchor: 'Leopold = biotic community holism; Naess = total-field relational Self.',
    },
    {
      id: 'hart-secondary-rules',
      name: 'Primary Rules, Secondary Rules & Internal Point of View',
      tier: 'Basic',
      definition:
        'Hart\'s reconstruction of a legal system as the union of duty-imposing primary rules and power-conferring secondary rules (recognition, change, adjudication) sustained by officials\' internal acceptance.',
      mechanism:
        'Unlike Austin\'s gunman-writ-large command model, secondary rules cure uncertainty, staticness, and inefficiency, while the internal point of view distinguishes genuine rule-governed obligation from mere habit or coerced compliance.',
      primarySource: 'H.L.A. Hart, The Concept of Law (1961), Ch. 5',
      recallAnchor: 'Primary = duties; Secondary = recognition, change, adjudication.',
    },
    {
      id: 'dworkin-integrity-hercules',
      name: 'Principles, Law as Integrity & Judge Hercules',
      tier: 'Advanced',
      definition:
        'Dworkin\'s anti-positivist theory holding that law includes moral principles with weight, which judges discover by constructing the morally best interpretation of community legal practice.',
      mechanism:
        'In hard cases like Riggs v. Palmer, rules yield to principles; Judge Hercules tests rival interpretations along two dimensions—fit with institutional history and substantive moral justification—refuting positivism\'s discretion thesis and semantic sting.',
      primarySource: 'Ronald Dworkin, Taking Rights Seriously (1977) & Law\'s Empire (1986)',
      recallAnchor: 'Rules = all-or-nothing; Principles = weight; Hercules = fit + justification.',
    },
    {
      id: 'fuller-inner-morality',
      name: 'The Inner Morality of Law',
      tier: 'Intermediate',
      definition:
        'Lon Fuller\'s procedural natural law thesis that lawmaking is a purposive enterprise of subjecting human conduct to the governance of rules, governed by eight formal desiderata.',
      mechanism:
        'Generality, promulgation, prospectivity, clarity, non-contradiction, possibility, constancy, and official congruence constitute internal legality; total failure in any desideratum destroys legal existence itself.',
      primarySource: 'Lon L. Fuller, The Morality of Law (1964), Ch. 2',
      recallAnchor: 'King Rex\'s 8 failures = 8 procedural canons of legality.',
    },
  ],
  conceptualChains: [
    {
      id: 'bioethics-autonomy-chain',
      title: 'From Paternalism to Specified Principlism',
      arcSummary:
        'Traces how modern bioethics moved from Hippocratic physician paternalism to four co-equal prima facie principles mediated by specification and balancing.',
      steps: [
        {
          stepNumber: 1,
          label: 'Hippocratic Non-Maleficence & Paternalism',
          thinkerOrText: 'Classical Medical Tradition',
          claim: 'The physician acts unilaterally for the patient\'s medical benefit and avoids harm.',
          transitionWhy: 'Patient values often diverge from narrow clinical outcomes, exposing paternalism as controlling.',
        },
        {
          stepNumber: 2,
          label: 'Rise of Respect for Autonomy',
          thinkerOrText: 'Belmont Report (1979) / Beauchamp & Childress',
          claim: 'Autonomous persons have a right to informed consent and refusal of treatment.',
          transitionWhy: 'Elevating autonomy into an absolute trump would paralyze public health and emergency care.',
        },
        {
          stepNumber: 3,
          label: 'Co-Equal Prima Facie Principles',
          thinkerOrText: 'Principles of Biomedical Ethics (Ch. 1)',
          claim: 'Autonomy, non-maleficence, beneficence, and justice are binding unless outweighed in conflict.',
          transitionWhy: 'General principles remain too abstract to settle concrete dilemmas like Jehovah\'s Witness blood refusal or triage.',
        },
        {
          stepNumber: 4,
          label: 'Specification and Balancing',
          thinkerOrText: 'Henry Richardson / Beauchamp & Childress',
          claim: 'Ethical resolution narrows norms to contextual rules and weighs competing reasons transparently.',
          transitionWhy: 'Connects common-morality commitments to defensible clinical policy without rigid absolutism.',
        },
      ],
    },
    {
      id: 'moral-circle-expansion-chain',
      title: 'Expanding the Moral Circle: Sentience, Rights & Ecocentrism',
      arcSummary:
        'Follows the progressive decentralization of human privilege from Benthamite sentience through Regan\'s inherent value to Leopold\'s and Naess\'s ecological wholes.',
      steps: [
        {
          stepNumber: 1,
          label: 'Sentience & Equal Consideration',
          thinkerOrText: 'Peter Singer, Animal Liberation (1975)',
          claim: 'Capacity for suffering and enjoyment, not rationality or species membership, confers moral interests.',
          transitionWhy: 'Utilitarian aggregation still permits sacrificing painless individuals if total utility rises.',
        },
        {
          stepNumber: 2,
          label: 'Deontological Inherent Value',
          thinkerOrText: 'Tom Regan, The Case for Animal Rights (1983)',
          claim: 'Subjects-of-a-life possess equal inherent value and rights that block utilitarian trade-offs.',
          transitionWhy: 'Both Singer and Regan focus on individual sentient animals, leaving plants, rivers, and ecosystems without direct standing.',
        },
        {
          stepNumber: 3,
          label: 'Biotic Community Holism',
          thinkerOrText: 'Aldo Leopold, "The Land Ethic" (1949)',
          claim: 'Rightness tracks the integrity, stability, and beauty of the whole biotic community.',
          transitionWhy: 'Subordinating individual organisms to ecosystem stability clashes with animal rights when culling invasive species.',
        },
        {
          stepNumber: 4,
          label: 'Relational Deep Ecology',
          thinkerOrText: 'Arne Naess, "Shallow and Deep Ecology" (1973)',
          claim: 'Dissolves the isolated ego into a total-field relational Self with biospheric egalitarianism in principle.',
          transitionWhy: 'Shifts environmental ethics from management policies to fundamental ontological critique.',
        },
      ],
    },
    {
      id: 'jurisprudence-positivism-interpretivism-chain',
      title: 'From Sovereign Commands to Integrity in Law',
      arcSummary:
        'Maps the twentieth-century dialectic over what makes a norm legally valid and how judges decide hard cases.',
      steps: [
        {
          stepNumber: 1,
          label: 'Command Theory',
          thinkerOrText: 'John Austin, The Province of Jurisprudence Determined (1832)',
          claim: 'Law consists of general orders backed by threats issued by an uncommanded sovereign.',
          transitionWhy: 'Fails to distinguish law from a gunman\'s threat or explain power-conferring and constitutional rules.',
        },
        {
          stepNumber: 2,
          label: 'Rule-Based Legal Positivism',
          thinkerOrText: 'H.L.A. Hart, The Concept of Law (1961)',
          claim: 'Law is a union of primary and secondary rules anchored by officials\' acceptance of a rule of recognition.',
          transitionWhy: 'Hart holds that when rules run out in the penumbra, judges exercise quasi-legislative discretion.',
        },
        {
          stepNumber: 3,
          label: 'Procedural Inner Morality Challenge',
          thinkerOrText: 'Lon L. Fuller, The Morality of Law (1964)',
          claim: 'Legality itself requires adherence to eight procedural canons, forging an internal bond between law and morality.',
          transitionWhy: 'Still leaves open how substantive moral principles operate inside appellate adjudication.',
        },
        {
          stepNumber: 4,
          label: 'Interpretivism & Law as Integrity',
          thinkerOrText: 'Ronald Dworkin, Taking Rights Seriously (1977) & Law\'s Empire (1986)',
          claim: 'Legal propositions depend on moral principles that best fit and justify institutional history, leaving no strong discretion.',
          transitionWhy: 'Forces positivists into the inclusive vs. exclusive positivism debate in Hart\'s 1994 Postscript.',
        },
      ],
    },
  ],
  argumentReconstructions: [
    {
      id: 'thomson-violinist-arg',
      title: 'Thomson\'s Violinist Argument Against Unqualified Fetal Right-to-Use',
      proponent: 'Judith Jarvis Thomson',
      sourceWork: '"A Defense of Abortion" (1971)',
      premises: [
        'P1 (Concessive Assumption): Suppose every fetus is a person with a full right to life from conception.',
        'P2 (Violinist Intuition): In the Unconscious Violinist case, unplugging yourself after being kidnapped to sustain the violinist for nine months is not morally impermissible or unjust.',
        'P3 (Concept of Right to Life): Having a right to life therefore does not guarantee a right to the continued use of another person\'s body, even when needed for survival.',
        'P4 (Parity): At least in pregnancies resulting from rape (and plausibly beyond when minimally decent Samaritanism is exceeded), refusing continued bodily support does not violate the fetus\'s right to life.',
      ],
      conclusion:
        'Granting fetal personhood does not by itself establish that abortion is an unjust killing or generally impermissible.',
      classicObjection:
        'Responsibility Objection (e.g., Francis Beckwith, Don Marquis): Unlike kidnapping by the Society of Music Lovers, voluntary sexual intercourse creates a foreseeable causal responsibility and tacit duty of care toward the resulting fetus.',
      counterReply:
        'Thomson anticipates this via the "people-seeds" analogy: opening a window with fine-mesh screens does not forfeit one\'s right to evict an intruder seed that slips through a defect; foreseeing risk does not automatically confer a property right over one\'s body.',
    },
    {
      id: 'singer-famine-arg',
      title: 'Singer\'s Drowning Child Argument for Radical Global Aid',
      proponent: 'Peter Singer',
      sourceWork: '"Famine, Affluence, and Morality" (1972)',
      premises: [
        'P1 (Evaluative): Suffering and death from lack of food, shelter, and medical care are very bad.',
        'P2 (Strong Rescue Principle): If it is in our power to prevent something very bad from happening, without thereby sacrificing anything of comparable moral importance, we ought, morally, to do it.',
        'P3 (Impartiality of Distance & Numbers): Neither physical distance nor the fact that millions of others could also help diminishes an agent\'s moral obligation.',
        'P4 (Empirical): Affluent individuals can prevent severe suffering and death via effective relief donations while sacrificing only non-comparable luxuries.',
      ],
      conclusion:
        'Affluent individuals are morally required to give substantially to famine relief until the point of marginal utility (or until giving sacrifices something of comparable moral importance), collapsing traditional charity into duty.',
      classicObjection:
        'Demandingness & Special Obligations Objection (e.g., Bernard Williams, Liam Murphy): The strong principle leaves no room for personal projects, integrity, or partiality to family, and punishes compliant agents when others fail to do their fair share.',
      counterReply:
        'Singer offers a weaker fallback ("without sacrificing anything of moral significance") that still requires radical redistribution, and argues that if others fail to save drowning children beside a pond, your obligation to save more children increases rather than vanishes.',
    },
    {
      id: 'dworkin-principles-arg',
      title: 'Dworkin\'s Riggs v. Palmer Argument Against Hartian Positivism',
      proponent: 'Ronald Dworkin',
      sourceWork: 'Taking Rights Seriously (1977), Ch. 2 ("The Model of Rules I")',
      premises: [
        'P1: Legal positivism identifies law exclusively through a master social test (Hart\'s rule of recognition) and treats valid legal standards as all-or-nothing rules.',
        'P2: In hard cases like Riggs v. Palmer, valid statutory rules of inheritance unambiguously favored the murdering grandson, yet the court denied his claim citing a moral principle ("no one shall profit from his own wrong").',
        'P3: Principles differ logically from rules: they have a dimension of weight rather than all-or-nothing application, and cannot be identified by a pedigree-based rule of recognition.',
        'P4: Courts treat such principles as legally binding rather than extra-legal discretionary inventions.',
      ],
      conclusion:
        'Law necessarily includes moral principles not reducible to a social-pedigree rule of recognition, refuting Hart\'s model of rules and strong judicial discretion.',
      classicObjection:
        'Inclusive Legal Positivism (Hart\'s 1994 Postscript, Jules Coleman): A rule of recognition can incorporate moral criteria by social convention (e.g., constitutional clauses or settled judicial practice), so pedigree need not be purely formal.',
      counterReply:
        'Dworkin replies that judges routinely disagree about *which* moral principles count and how much weight they bear (theoretical disagreement), which cannot be settled by pointing to a shared conventional rule of recognition.',
    },
  ],
  operationalAnalysis: {
    title: 'Applied Ethical & Jurisprudential Triage Protocol',
    purpose:
      'Step-by-step operational method for resolving conflicts across biomedical, ecological, and legal cases without collapsing distinct normative frameworks.',
    steps: [
      {
        phase: '1. Moral Standing & Stakeholder Mapping',
        operation:
          'Determine whose interests or rights count directly—autonomous patients, non-autonomous humans, sentient animals (Singer), subjects-of-a-life (Regan), or biotic wholes (Leopold).',
        edgeCaseFailure:
          'Conflating sentience-based welfare with ecological holism leads to incoherent policy when protecting an endangered plant requires culling sentient herbivores.',
      },
      {
        phase: '2. Norm Identification (Rules vs. Principles vs. Procedures)',
        operation:
          'Classify the governing standards: all-or-nothing statutory rules (Hart), weighted prima facie principles (Beauchamp & Childress / Dworkin), or procedural legality canons (Fuller).',
        edgeCaseFailure:
          'Treating a prima facie principle like autonomy as an absolute rule prevents justified quarantine or emergency intervention on incompetent patients.',
      },
      {
        phase: '3. Specification & Proportionality Balancing',
        operation:
          'Narrow general norms to the concrete factual context (specification) and test any infringement against realistic alternatives, necessity, and least-restrictive means (balancing).',
        edgeCaseFailure:
          'Skipping specification turns balancing into ad hoc intuitionism lacking generalizable precedent.',
      },
      {
        phase: '4. Institutional & Legal Validity Audit',
        operation:
          'Check whether the proposed resolution satisfies institutional pedigree (Rule of Recognition), procedural fairness (Fuller\'s 8 canons), and interpretive coherence (Dworkin\'s fit and justification).',
        edgeCaseFailure:
          'Mistaking valid positive law for moral rightness—or moral desirability for existing positive law—commits the positivist/natural-law conflation.',
      },
    ],
    workedCase: {
      scenario:
        'A conservation agency proposes lethal culling of non-native sentient goats on an island to prevent extinction of an endemic plant community, while local citizens challenge the emergency order as retroactive and unpromulgated.',
      diagnosis:
        'Ethically, Singer\'s sentience utilitarianism and Regan\'s subject-of-a-life rights oppose lethal culling unless overwhelming interests or non-lethal relocation fail, whereas Leopold\'s Land Ethic favors culling to preserve biotic community integrity. Legally, even if ecological statutes authorize culling under the Rule of Recognition, failing Fuller\'s promulgation and prospectivity canons undermines the order\'s legality.',
    },
  },
  wisdomOutline: [
    'Beauchamp & Childress: Four prima facie principles (autonomy, non-maleficence, beneficence, justice) are neither lexically ranked nor absolute; conflicts are resolved via specification and balancing.',
    'Thomson (1971): Grants fetal personhood to prove the right to life is not a right to another\'s body, distinguishing Minimally Decent from Good Samaritan duties.',
    'Singer (1972, 1975): Equal consideration of interests applies across distance (drowning child) and species (anti-speciesism), though equal consideration ≠ identical treatment.',
    'Regan (1983): Subjects-of-a-life have inherent value and moral rights blocking utilitarian aggregation; Singer counts interests, Regan protects individuals.',
    'Leopold (1949) & Naess (1973): Environmental ethics moves from anthropocentric resource management (shallow ecology) to biotic community holism and relational Self-realization (deep ecology).',
    'Hart (1961): Law is the union of primary and secondary rules (recognition, change, adjudication) sustained by officials\' internal point of view; open texture yields penumbral discretion.',
    'Fuller (1964) & Dworkin (1977, 1986): Fuller anchors legality in eight procedural desiderata; Dworkin argues weighted principles and Law as Integrity eliminate strong judicial discretion.',
  ],
  connectionsAndPatterns: {
    recurringPatterns: [
      {
        name: 'Concessive Dialectical Strategy',
        mechanics:
          'Granting an opponent\'s strongest controversial premise (Thomson granting fetal personhood; Singer granting moderate moral significance) to show the opponent\'s conclusion still fails.',
      },
      {
        name: 'Individualism vs. Holism Tension',
        mechanics:
          'Rights-based protections for individuals (Regan\'s animals, Dworkin\'s rights as trumps) repeatedly clash with aggregate or systemic wholes (Singer\'s utility, Leopold\'s biotic community).',
      },
      {
        name: 'Pedigree vs. Principle in Normative Systems',
        mechanics:
          'Whether validity comes purely from social/procedural sources (Hart\'s Rule of Recognition, Fuller\'s procedural canons) or requires substantive moral justification (Dworkin\'s Integrity).',
      },
    ],
    crossConnections: [
      {
        targetSuiteId: 'ethics',
        targetSuiteTitle: 'Ethics & Metaethics',
        bridgeConcept: 'Prima Facie Duties & Consequentialism vs. Deontology',
        structuralParallel:
          'Beauchamp & Childress adapt W.D. Ross\'s prima facie duties to medicine, while Singer vs. Regan replays utilitarian vs. Kantian-deontological ethics in animal liberation.',
      },
      {
        targetSuiteId: 'political-philosophy',
        targetSuiteTitle: 'Political Philosophy',
        bridgeConcept: 'Rights as Trumps & Global Distributive Justice',
        structuralParallel:
          'Dworkin\'s rights against collective goals parallels Rawlsian anti-utilitarianism, while Singer\'s famine argument contrasts with institutional/cosmopolitan justice.',
      },
      {
        targetSuiteId: 'ai-ethics',
        targetSuiteTitle: 'AI Ethics & Alignment',
        bridgeConcept: 'Principlism, Specification & Moral Standing',
        structuralParallel:
          'AI ethics frameworks borrow biomedical principlism (beneficence, non-maleficence, autonomy, justice) and face the same specification gap and moral-patient criteria debates (sentience vs. subject-of-a-life).',
      },
    ],
  },
  keyDistractors: [
    {
      id: 'dist-thomson-personhood',
      trapName: 'Thomson Denies Personhood Trap',
      confusedPair: 'Denying fetal personhood vs. Granting personhood to refute right-to-bodily-use',
      whySmartLearnersFallForIt:
        'Most popular abortion debates center on when personhood begins, so learners assume a defense of abortion must deny fetal personhood.',
      exactDistinction:
        'Thomson explicitly concedes fetal personhood from conception for the sake of argument and argues the right to life does not entail a right to another\'s body.',
    },
    {
      id: 'dist-singer-equal-treatment',
      trapName: 'Equal Treatment vs. Equal Consideration Trap',
      confusedPair: 'Equal treatment of all species vs. Equal consideration of equal interests',
      whySmartLearnersFallForIt:
        'Anti-speciesism sounds like treating humans and animals identically in every domain.',
      exactDistinction:
        'Singer insists equal consideration of interests yields *different* treatment because capacities differ—pigs have an interest in avoiding pain, not in voting.',
    },
    {
      id: 'dist-hart-internal-moral',
      trapName: 'Internal Point of View = Moral Approval Trap',
      confusedPair: 'Hart\'s internal point of view vs. Moral endorsement of law',
      whySmartLearnersFallForIt:
        'Contrasting internal acceptance with mere fear of sanction makes internal acceptance sound like moral belief in the law\'s justice.',
      exactDistinction:
        'For Hart, officials can adopt the internal point of view—using a rule as a shared standard of criticism and guidance—for career, tradition, or prudential reasons without believing the law is morally good.',
    },
    {
      id: 'dist-naess-leopold',
      trapName: 'Shallow Ecology vs. Anthropocentric Conservation & Deep Ecology vs. Land Ethic',
      confusedPair: 'Leopold\'s biotic community holism vs. Naess\'s Deep Ecology vs. Shallow Ecology',
      whySmartLearnersFallForIt:
        'Both Leopold and Naess are non-anthropocentric pioneers often lumped together.',
      exactDistinction:
        'Leopold centers on ecosystem integrity/stability ("biotic community"), whereas Naess grounds Deep Ecology in relational total-field ontology, biospheric egalitarianism, and Self-realization (contrasted with Shallow Ecology\'s human-affluence focus).',
    },
    {
      id: 'dist-fuller-substantive',
      trapName: 'Substantive vs. Procedural Natural Law Trap',
      confusedPair: 'Fuller\'s inner morality of law vs. Aquinas\'s substantive natural law',
      whySmartLearnersFallForIt:
        'Both oppose strict legal positivism under the label "natural law".',
      exactDistinction:
        'Fuller\'s eight desiderata govern *how* rules are made and administered (procedural legality), not the substantive moral content of statutes, though Fuller argued procedural discipline curbs gross injustice.',
    },
  ],
  questions: [
    // ==================== BASIC (Q1-Q12) ====================
    {
      id: 'app-q01',
      number: 1,
      tier: 'Basic',
      topic: 'Biomedical Principlism',
      sourceAnchor: 'Beauchamp & Childress, Principles of Biomedical Ethics, Ch. 1 & 4–7',
      stem: 'Which set accurately lists the four core prima facie principles of biomedical ethics formulated by Tom Beauchamp and James Childress?',
      options: [
        'Respect for autonomy, non-maleficence, beneficence, and justice',
        'Sanctity of life, utility maximization, fidelity, and paternalism',
        'Autonomy, veracity, confidentiality, and legal positivism',
        'Compassion, solidarity, subsidiarity, and virtue',
      ],
      correctIndex: 0,
      correctExplanation:
        'Beauchamp and Childress structure biomedical ethics around four co-equal prima facie principles: respect for autonomy, non-maleficence, beneficence, and justice.',
      distractorAnalysis: {
        1: {
          trapName: 'Paternalistic Conflation',
          whyTempting: 'Hippocratic medicine historically relied on beneficent paternalism and sanctity of life.',
          refutation: 'Principlism explicitly replaces unchecked medical paternalism with respect for patient autonomy and omits utility maximization as a standalone principle.',
        },
        2: {
          trapName: 'Derivative Rules Confusion',
          whyTempting: 'Veracity and confidentiality are prominent clinical rules in Beauchamp & Childress.',
          refutation: 'Beauchamp and Childress treat veracity and confidentiality as specific derivative rules grounded in the four broader principles, and legal positivism is a jurisprudential doctrine.',
        },
        3: {
          trapName: 'Wrong Tradition Transplant',
          whyTempting: 'Solidarity and subsidiarity appear in European bioethics and Catholic social teaching.',
          refutation: 'While influential elsewhere, those four terms are not the Beauchamp and Childress principlist canon.',
        },
      },
    },
    {
      id: 'app-q02',
      number: 2,
      tier: 'Basic',
      topic: 'Non-Maleficence vs. Beneficence',
      sourceAnchor: 'Beauchamp & Childress, Principles of Biomedical Ethics, Ch. 5–6',
      stem: 'In Beauchamp and Childress\'s framework, how does non-maleficence differ from beneficence?',
      options: [
        'Non-maleficence governs only research ethics, whereas beneficence governs only clinical surgery',
        'Non-maleficence applies solely to competent adults, whereas beneficence applies solely to minors',
        'Non-maleficence requires refraining from inflicting harm, whereas beneficence requires positive action to benefit others and balance risks against gains',
        'Non-maleficence overrides autonomy in every emergency, whereas beneficence never overrides autonomy',
      ],
      correctIndex: 2,
      correctExplanation:
        'Non-maleficence ("do no harm") is a negative obligation not to inflict harm intentionally, while beneficence is a positive obligation to prevent harm, remove harm, and actively promote patient welfare.',
      distractorAnalysis: {
        0: {
          trapName: 'Domain Bifurcation',
          whyTempting: 'Research ethics heavily emphasizes minimizing risk, while surgery aims at curative benefit.',
          refutation: 'Both principles apply across all clinical and research contexts.',
        },
        1: {
          trapName: 'Competence Restriction',
          whyTempting: 'Beneficence is often invoked in pediatric or surrogate decision-making.',
          refutation: 'Neither principle is restricted by patient age or competence.',
        },
        3: {
          trapName: 'Lexical Priority Myth',
          whyTempting: 'Primum non nocere sounds like an absolute trump over other duties.',
          refutation: 'Beauchamp and Childress emphasize that all four principles are prima facie; non-maleficence does not automatically outrank autonomy or beneficence.',
        },
      },
    },
    {
      id: 'app-q03',
      number: 3,
      tier: 'Basic',
      topic: 'Thomson\'s Abortion Argument',
      sourceAnchor: 'Judith Jarvis Thomson, "A Defense of Abortion" (1971)',
      stem: 'What dialectical move does Judith Jarvis Thomson make at the outset of "A Defense of Abortion" regarding fetal personhood?',
      options: [
        'She argues that a fetus lacks brain waves until the third trimester and therefore has no moral status',
        'She relies on a purely utilitarian calculation comparing maternal happiness to fetal pain',
        'She claims that legal personhood is strictly a matter of constitutional convention rather than morality',
        'She grants for the sake of argument that the fetus is a person from conception with a right to life',
      ],
      correctIndex: 3,
      correctExplanation:
        'Thomson\'s central innovation is concessive: she grants the anti-abortion premise that the fetus is a person from conception, then argues via the Unconscious Violinist analogy that the right to life does not include a right to use another\'s body.',
      distractorAnalysis: {
        0: {
          trapName: 'Personhood-Criteria Trap',
          whyTempting: 'Many bioethicists (e.g., Mary Anne Warren, Michael Tooley) defend abortion by denying fetal personhood.',
          refutation: 'Thomson deliberately avoids contesting when personhood begins so her argument engages opponents on their strongest ground.',
        },
        1: {
          trapName: 'Utilitarian Assimilation',
          whyTempting: 'Cost-benefit reasoning appears in many applied ethics arguments.',
          refutation: 'Thomson\'s argument is rights-based and deontological, focusing on bodily autonomy and justice rather than aggregate utility.',
        },
        2: {
          trapName: 'Legal-Moral Conflation',
          whyTempting: 'Abortion debates frequently turn on constitutional doctrine.',
          refutation: 'Thomson addresses the moral permissibility of abortion, not statutory or constitutional interpretation.',
        },
      },
    },
    {
      id: 'app-q04',
      number: 4,
      tier: 'Basic',
      topic: 'Singer on Global Poverty',
      sourceAnchor: 'Peter Singer, "Famine, Affluence, and Morality" (1972)',
      stem: 'What does Peter Singer\'s "drowning child in a shallow pond" thought experiment aim to establish?',
      options: [
        'Only emergencies occurring within one\'s own neighborhood create genuine moral duties',
        'If we can prevent something very bad without sacrificing anything of comparable moral importance, we morally ought to do so',
        'Charitable giving is admirable but strictly supererogatory rather than obligatory',
        'Governments, rather than private individuals, bear exclusive responsibility for famine relief',
      ],
      correctIndex: 1,
      correctExplanation:
        'Singer uses the shallow pond case—where ruining one\'s clothes is trivial compared to a child\'s life—to motivate his principle that preventing grave harm without comparable moral sacrifice is a duty, regardless of distance.',
      distractorAnalysis: {
        0: {
          trapName: 'Proximity Bias',
          whyTempting: 'The pond child is physically nearby, unlike famine victims abroad.',
          refutation: 'Singer uses the pond example precisely to argue that physical proximity does not alter the moral duty once effective aid is possible.',
        },
        2: {
          trapName: 'Duty-Charity Boundary Preservation',
          whyTempting: 'Common-sense morality treats foreign famine relief as supererogatory charity.',
          refutation: 'Singer explicitly rejects the traditional charity/duty boundary, arguing failing to donate is as wrong as walking past the drowning child.',
        },
        3: {
          trapName: 'Institutional Buck-Passing',
          whyTempting: 'Some critics argue structural aid should replace private charity.',
          refutation: 'In the 1972 paper, Singer argues individual obligations hold immediately even when governments and other bystanders fail to act.',
        },
      },
    },
    {
      id: 'app-q05',
      number: 5,
      tier: 'Basic',
      topic: 'Speciesism & Sentience',
      sourceAnchor: 'Peter Singer, Animal Liberation (1975), Ch. 1',
      stem: 'On what criterion does Peter Singer base moral standing in Animal Liberation, drawing directly on Jeremy Bentham?',
      options: [
        'The capacity to enter into reciprocal social contracts',
        'Possession of propositional language and self-conscious rational agency',
        'The capacity to suffer and experience enjoyment (sentience)',
        'Contribution to the stability and biodiversity of ecosystems',
      ],
      correctIndex: 2,
      correctExplanation:
        'Quoting Bentham ("The question is not, Can they reason? nor Can they talk? but, Can they suffer?"), Singer argues sentience is the necessary and sufficient boundary for having interests worthy of equal consideration.',
      distractorAnalysis: {
        0: {
          trapName: 'Contractarian Exclusion',
          whyTempting: 'Contractarians like Rawls and Carruthers link moral duties to reciprocity.',
          refutation: 'Singer rejects contractarian criteria because they exclude infants, severely cognitively impaired humans, and nonhuman animals.',
        },
        1: {
          trapName: 'Kantian Rationality Criterion',
          whyTempting: 'Kant grounds moral personhood in rational autonomy.',
          refutation: 'Singer explicitly targets linguistic and rationalist thresholds as arbitrary speciesist barriers.',
        },
        3: {
          trapName: 'Ecocentric Holism Confusion',
          whyTempting: 'Ecosystem stability is central to environmental ethics.',
          refutation: 'Ecosystem stability is Aldo Leopold\'s criterion, whereas Singer focuses on individual sentient beings.',
        },
      },
    },
    {
      id: 'app-q06',
      number: 6,
      tier: 'Basic',
      topic: 'Animal Rights vs. Utilitarianism',
      sourceAnchor: 'Tom Regan, The Case for Animal Rights (1983), Ch. 7',
      stem: 'What term does Tom Regan use for individuals who possess beliefs, desires, memory, emotional life, and a sense of their own future, thereby grounding inherent value?',
      options: [
        'Subjects-of-a-life',
        'Moral patients of utility',
        'Biotic citizens',
        'Primary rule-followers',
      ],
      correctIndex: 0,
      correctExplanation:
        'Regan introduces the "subject-of-a-life" criterion to pick out beings whose lives can go better or worse for them, entitling them to equal inherent value and basic moral rights.',
      distractorAnalysis: {
        1: {
          trapName: 'Utilitarian Receptacle Trap',
          whyTempting: 'Regan discusses "moral patients" extensively in contrast to moral agents.',
          refutation: 'Regan criticizes utilitarianism for treating individuals as mere "receptacles" of utility rather than subjects-of-a-life with inherent value.',
        },
        2: {
          trapName: 'Leopoldian Transplant',
          whyTempting: 'Leopold describes humans as plain members and citizens of the biotic community.',
          refutation: 'Biotic citizenship belongs to Leopold\'s holistic Land Ethic, not Regan\'s individualist rights theory.',
        },
        3: {
          trapName: 'Jurisprudential Mixing',
          whyTempting: 'Rule-following appears across philosophy.',
          refutation: 'Primary rules belong to H.L.A. Hart\'s jurisprudence, unrelated to Regan\'s criterion.',
        },
      },
    },
    {
      id: 'app-q07',
      number: 7,
      tier: 'Basic',
      topic: 'Shallow vs. Deep Ecology',
      sourceAnchor: 'Arne Naess, "The Shallow and the Deep, Long-Range Ecology Movement" (1973)',
      stem: 'How does Arne Naess characterize the "Shallow Ecology" movement in contrast to "Deep Ecology"?',
      options: [
        'It advocates immediate deindustrialization and population reduction',
        'It assigns equal intrinsic rights to rocks, rivers, and microbial life',
        'It grounds environmental policy in Buddhist non-self metaphysics',
        'It fights pollution and resource depletion primarily for the health and affluence of people in developed countries',
      ],
      correctIndex: 3,
      correctExplanation:
        'Naess defines Shallow Ecology as reformist environmentalism focused on fighting pollution and resource depletion with the central objective of preserving the health and affluence of people in developed nations.',
      distractorAnalysis: {
        0: {
          trapName: 'Caricature Reversal',
          whyTempting: 'Critics sometimes associate radical ecology with anti-industrialism.',
          refutation: 'Deep ecology, not shallow ecology, calls for profound socioeconomic restructuring; shallow ecology seeks technical fixes within existing affluence.',
        },
        1: {
          trapName: 'Biospheric Egalitarianism Swap',
          whyTempting: 'Equal intrinsic worth across the biosphere sounds like a basic ecological slogan.',
          refutation: 'Biospheric egalitarianism in principle is a hallmark of Naess\'s Deep Ecology, rejected by anthropocentric Shallow Ecology.',
        },
        2: {
          trapName: 'Ecosophy Confusion',
          whyTempting: 'Deep ecologists often draw on Buddhist or Spinozist metaphysics.',
          refutation: 'Deep—not shallow—ecology welcomes metaphysical ecosophies such as Buddhist or Spinozist frameworks.',
        },
      },
    },
    {
      id: 'app-q08',
      number: 8,
      tier: 'Basic',
      topic: 'The Land Ethic',
      sourceAnchor: 'Aldo Leopold, A Sand County Almanac ("The Land Ethic", 1949)',
      stem: 'According to Aldo Leopold\'s famous summary maxim in "The Land Ethic", when is an action morally right?',
      options: [
        'When it maximizes the net pleasure of all sentient creatures affected',
        'When it tends to preserve the integrity, stability, and beauty of the biotic community',
        'When it reflects an overlapping consensus among rational human contractors',
        'When it protects every individual organism equally from predation and disease',
      ],
      correctIndex: 1,
      correctExplanation:
        'Leopold explicitly states: "A thing is right when it tends to preserve the integrity, stability, and beauty of the biotic community. It is wrong when it tends otherwise."',
      distractorAnalysis: {
        0: {
          trapName: 'Sentientist Assimilation',
          whyTempting: 'Animal liberationists equate ecological ethics with sentient welfare.',
          refutation: 'Leopold\'s land ethic includes soils, waters, and plants and prioritizes systemic community integrity over individual sentient pleasure.',
        },
        2: {
          trapName: 'Contractarian Transplant',
          whyTempting: 'Rawlsian overlapping consensus is a standard normative test in political ethics.',
          refutation: 'Leopold writes from ecological holism, not liberal political contractarianism.',
        },
        3: {
          trapName: 'Anti-Predation Individualism',
          whyTempting: 'Caring for nature can sound like preventing all suffering in the wild.',
          refutation: 'Leopold treats predation and ecological flux as vital functions of the biotic pyramid, not wrongs to eliminate.',
        },
      },
    },
    {
      id: 'app-q09',
      number: 9,
      tier: 'Basic',
      topic: 'Hart\'s Critique of Austin',
      sourceAnchor: 'H.L.A. Hart, The Concept of Law (1961), Ch. 2–5',
      stem: 'Why does H.L.A. Hart reject John Austin\'s definition of law as orders backed by threats issued by an uncommanded sovereign?',
      options: [
        'Because Austin\'s model resembles a gunman situation and cannot explain power-conferring rules, continuity of authority, or the internal point of view',
        'Because Austin ignores that unjust statutes are automatically void under natural law',
        'Because Austin denied that sovereigns ever enact criminal prohibitions',
        'Because Austin reduced all law to judicial precedent rather than legislation',
      ],
      correctIndex: 0,
      correctExplanation:
        'Hart argues Austin\'s model captures at best "being obliged" (the gunman writ large) rather than "having an obligation," failing to account for power-conferring rules (contracts, wills, jurisdiction), sovereign succession, and internal rule-acceptance.',
      distractorAnalysis: {
        1: {
          trapName: 'Natural Law Confusion',
          whyTempting: 'Hart critiques Austin heavily, and students sometimes confuse all critiques of positivism.',
          refutation: 'Hart is himself a legal positivist who defends the separability of law and morality.',
        },
        2: {
          trapName: 'Scope Inversion',
          whyTempting: 'Criminal statutes are orders backed by sanctions.',
          refutation: 'Hart\'s point is the opposite: Austin\'s model fits criminal prohibitions superficially while distorting power-conferring rules.',
        },
        3: {
          trapName: 'Realist Misattribution',
          whyTempting: 'Legal realists emphasize judicial decisions over statutes.',
          refutation: 'Austin was an imperative theorist centered on sovereign legislation, not a precedent-centered legal realist.',
        },
      },
    },
    {
      id: 'app-q10',
      number: 10,
      tier: 'Basic',
      topic: 'Hart\'s Secondary Rules',
      sourceAnchor: 'H.L.A. Hart, The Concept of Law (1961), Ch. 5',
      stem: 'In H.L.A. Hart\'s taxonomy, which three secondary rules remedy the defects of a purely primary-rule regime?',
      options: [
        'Rules of equity, rules of natural justice, and rules of precedent',
        'Rules of coercion, rules of deterrence, and rules of restitution',
        'Rules of generality, rules of clarity, and rules of prospectivity',
        'Rules of recognition, rules of change, and rules of adjudication',
      ],
      correctIndex: 3,
      correctExplanation:
        'Hart identifies the rule of recognition (curing uncertainty), rules of change (curing static character), and rules of adjudication (curing inefficiency in enforcing primary rules).',
      distractorAnalysis: {
        0: {
          trapName: 'Common-Law Vocabulary Trap',
          whyTempting: 'Equity and precedent are staple concepts in Anglo-American law.',
          refutation: 'Hart\'s structural analysis of any mature legal system specifies recognition, change, and adjudication.',
        },
        1: {
          trapName: 'Sanction-Theory Regression',
          whyTempting: 'Enforcement mechanisms sound like secondary institutions.',
          refutation: 'Hart rejects reducing legal structure to coercion and deterrence.',
        },
        2: {
          trapName: 'Fuller Swap',
          whyTempting: 'Generality, clarity, and prospectivity are famous jurisprudential rule criteria.',
          refutation: 'Those three belong to Lon Fuller\'s eight desiderata of the inner morality of law, not Hart\'s secondary rules.',
        },
      },
    },
    {
      id: 'app-q11',
      number: 11,
      tier: 'Basic',
      topic: 'Dworkin: Rules vs. Principles',
      sourceAnchor: 'Ronald Dworkin, Taking Rights Seriously (1977), Ch. 2',
      stem: 'According to Ronald Dworkin, what is the fundamental logical difference between legal rules and legal principles?',
      options: [
        'Rules are written down in statutes, whereas principles are always unwritten customs',
        'Rules bind only lower courts, whereas principles bind only appellate courts',
        'Rules apply in an all-or-nothing fashion, whereas principles have a dimension of weight or importance',
        'Rules are always morally neutral, whereas principles are always religious mandates',
      ],
      correctIndex: 2,
      correctExplanation:
        'Dworkin argues that if a valid rule applies to the facts, it dictates the legal result (unless an exception applies); by contrast, a principle states a reason arguing in one direction that can be outweighed by competing principles without ceasing to be valid.',
      distractorAnalysis: {
        0: {
          trapName: 'Codification Fallacy',
          whyTempting: 'Many principles feel unwritten while rules look statutory.',
          refutation: 'Constitutional provisions (like equal protection) are written yet function as principles, while unwritten common-law rules can apply all-or-nothing.',
        },
        1: {
          trapName: 'Jurisdictional Confusion',
          whyTempting: 'Appellate cases like Riggs v. Palmer showcase principles visibly.',
          refutation: 'The logical distinction concerns how norms operate in reasoning, not court hierarchy.',
        },
        3: {
          trapName: 'Secular-Religious Dichotomy',
          whyTempting: 'Natural law is sometimes misidentified as religious.',
          refutation: 'Dworkin grounds principles in political morality embedded in institutional legal practice, not religious authority.',
        },
      },
    },
    {
      id: 'app-q12',
      number: 12,
      tier: 'Basic',
      topic: 'Fuller\'s Inner Morality of Law',
      sourceAnchor: 'Lon L. Fuller, The Morality of Law (1964), Ch. 2',
      stem: 'What does Lon Fuller\'s allegory of King Rex\'s eight legislative failures illustrate?',
      options: [
        'Monarchies inevitably degenerate into tyranny unless constrained by a bill of rights',
        'Total failure to meet formal canons such as promulgation, prospectivity, clarity, and official congruence prevents a system from counting as law at all',
        'Judges should ignore statutory text whenever natural equity demands a better outcome',
        'Legal validity depends solely on whether citizens feel psychologically intimidated by the sovereign',
      ],
      correctIndex: 1,
      correctExplanation:
        'King Rex fails in eight ways—producing ad hoc rulings, secret laws, retroactive statutes, incomprehensible texts, contradictions, impossible demands, constant reversals, and officials ignoring declared rules—demonstrating the eight desiderata of internal legality.',
      distractorAnalysis: {
        0: {
          trapName: 'Constitutional-Form Trap',
          whyTempting: 'King Rex is an absolute monarch whose subjects revolt.',
          refutation: 'Fuller\'s point is not about democracy vs. monarchy, but about the formal prerequisites of governance by rules.',
        },
        2: {
          trapName: 'Judicial-Activism Confabulation',
          whyTempting: 'Fuller is a critic of positivism.',
          refutation: 'Fuller\'s eighth canon—congruence between official action and declared rule—actually requires officials to abide by declared law rather than improvise equity.',
        },
        3: {
          trapName: 'Austinian Reversal',
          whyTempting: 'Fear of sanction appears in command theories.',
          refutation: 'Fuller argues law is a purposive enterprise of guiding rational agency through predictable rules, the opposite of arbitrary coercion.',
        },
      },
    },
    // ==================== INTERMEDIATE (Q13-Q25) ====================
    {
      id: 'app-q13',
      number: 13,
      tier: 'Intermediate',
      topic: 'Specification vs. Balancing',
      sourceAnchor: 'Beauchamp & Childress, Principles of Biomedical Ethics (8th ed.), Ch. 1',
      stem: 'In Beauchamp and Childress\'s methodology, how does "specification" resolve conflicts among prima facie principles differently from "balancing"?',
      options: [
        'Specification replaces all four principles with a single utilitarian calculus, whereas balancing uses Kantian categorical imperatives',
        'Specification eliminates the need for justification, whereas balancing requires mathematical probability tables',
        'Specification is restricted to judicial rulings, whereas balancing is restricted to hospital ethics committees',
        'Specification narrows the scope of a general norm by adding concrete contextual conditions, whereas balancing weighs the relative strength of competing norms in a specific case',
      ],
      correctIndex: 3,
      correctExplanation:
        'Following Henry Richardson, specification reduces abstractness by qualifying a general rule (e.g., specifying confidentiality to permit warning an identifiable victim of lethal danger), while balancing assesses which competing norm carries greater weight in the circumstance.',
      distractorAnalysis: {
        0: {
          trapName: 'Monistic Reduction',
          whyTempting: 'Utilitarianism and Kantianism are familiar rival methods.',
          refutation: 'Principlism rejects reducing all four principles to either pure utilitarianism or pure Kantianism.',
        },
        1: {
          trapName: 'Algorithmic Balancing Myth',
          whyTempting: '"Weighing" sounds quantitative.',
          refutation: 'Beauchamp and Childress stress that both specification and balancing require reasoned moral justification, not arithmetic.',
        },
        2: {
          trapName: 'Institutional Silo Trap',
          whyTempting: 'Courts often speak of "balancing tests."',
          refutation: 'Both specification and balancing are general ethical tools used in clinical, policy, and research bioethics.',
        },
      },
    },
    {
      id: 'app-q14',
      number: 14,
      tier: 'Intermediate',
      topic: 'Thomson on Good vs. Minimally Decent Samaritans',
      sourceAnchor: 'Judith Jarvis Thomson, "A Defense of Abortion" (1971)',
      stem: 'Why does Thomson introduce the distinction between a "Good Samaritan" and a "Minimally Decent Samaritan"?',
      options: [
        'To argue that while remaining plugged into the violinist for nine months would be splendid Good Samaritanism, morality does not require such extreme bodily sacrifice as a duty of justice',
        'To show that women who continue unwanted pregnancies are acting immorally unless they love the fetus',
        'To prove that bystanders have no moral duty to save strangers even when the cost is negligible',
        'To distinguish religious charity from secular legal obligations',
      ],
      correctIndex: 0,
      correctExplanation:
        'Thomson distinguishes supererogatory heroic aid (Good Samaritan) from basic low-cost aid owed to others (Minimally Decent Samaritan), arguing that carrying a pregnancy to term against one\'s will is comparable to great self-sacrifice rather than minimal decency.',
      distractorAnalysis: {
        1: {
          trapName: 'Motivation Confusion',
          whyTempting: 'Virtue ethics emphasizes inner motives.',
          refutation: 'Thomson praises continuing support as morally splendid/kind, never calling it immoral.',
        },
        2: {
          trapName: 'Duty-Elimination Trap',
          whyTempting: 'Rejecting Good Samaritan duties might look like rejecting all Samaritan duties.',
          refutation: 'Thomson explicitly affirms duties of Minimally Decent Samaritanism (e.g., if unplugging took only one hour and killed the violinist, perhaps one ought to stay plugged in).',
        },
        3: {
          trapName: 'Theological Literalism',
          whyTempting: 'The phrase "Good Samaritan" comes from the Gospel of Luke.',
          refutation: 'Thomson uses the labels strictly as secular moral-philosophical categories of supererogation vs. minimal duty.',
        },
      },
    },
    {
      id: 'app-q15',
      number: 15,
      tier: 'Intermediate',
      topic: 'Thomson\'s People-Seeds Analogy',
      sourceAnchor: 'Judith Jarvis Thomson, "A Defense of Abortion" (1971)',
      stem: 'What objection to the violinist analogy is Judith Jarvis Thomson\'s "people-seeds" thought experiment designed to answer?',
      options: [
        'The objection that a fetus lacks consciousness during the first month',
        'The objection that unplugging the violinist violates medical malpractice law',
        'The objection that consensual intercourse with foreseeable risk of pregnancy gives the fetus a special right to the pregnant person\'s body',
        'The objection that adoption resolves every conflict between bodily autonomy and fetal life',
      ],
      correctIndex: 2,
      correctExplanation:
        'Because the violinist case involves kidnapping (analogous to rape), critics object that voluntary sex entails responsibility. Thomson\'s people-seeds analogy shows that opening a screened window knowing seeds might drift in does not give a drifting seed a right to occupy one\'s house.',
      distractorAnalysis: {
        0: {
          trapName: 'Sentience Shift',
          whyTempting: 'Fetal consciousness is central in other abortion papers.',
          refutation: 'Thomson concedes personhood throughout; people-seeds addresses voluntary risk-taking, not fetal consciousness.',
        },
        1: {
          trapName: 'Professional Role Confusion',
          whyTempting: 'Medical doctors appear in the violinist story.',
          refutation: 'The moral agent unplugging herself is the host, not a physician committing malpractice.',
        },
        3: {
          trapName: 'Post-Birth Remedy Trap',
          whyTempting: 'Adoption arises in broader abortion debates.',
          refutation: 'People-seeds specifically addresses unwanted gestation arising despite precautions, prior to birth.',
        },
      },
    },
    {
      id: 'app-q16',
      number: 16,
      tier: 'Intermediate',
      topic: 'Singer\'s Strong vs. Moderate Principles',
      sourceAnchor: 'Peter Singer, "Famine, Affluence, and Morality" (1972)',
      stem: 'How does the "moderate" version of Peter Singer\'s famine-relief principle differ from the "strong" version?',
      options: [
        'The moderate principle requires sacrificing only what is not of "comparable moral importance," whereas the strong requires total impoverishment',
        'The strong principle requires giving until one sacrifices something of "comparable moral importance," whereas the moderate requires giving only until one sacrifices something "morally significant"',
        'The strong principle applies only to governments, whereas the moderate applies only to citizens',
        'The moderate principle exempts distant strangers entirely from moral concern',
      ],
      correctIndex: 1,
      correctExplanation:
        'Singer\'s strong version demands preventing bad things unless doing so sacrifices something of comparable moral importance; his weaker/moderate fallback requires preventing them unless doing so sacrifices something "of moral significance" (still requiring abandoning consumer luxuries).',
      distractorAnalysis: {
        0: {
          trapName: 'Predicate Inversion',
          whyTempting: 'Both formulations sound nearly identical on a quick read.',
          refutation: 'This option reverses "comparable moral importance" onto the moderate principle.',
        },
        2: {
          trapName: 'Agent-Type Swap',
          whyTempting: 'Public vs. private obligations often divide demandingness.',
          refutation: 'Both versions address individual moral agents.',
        },
        3: {
          trapName: 'Parochial Collapse',
          whyTempting: '"Moderate" sounds like conventional commonsense morality.',
          refutation: 'Singer stresses that even the moderate version requires far more giving to distant strangers than ordinary Western practice.',
        },
      },
    },
    {
      id: 'app-q17',
      number: 17,
      tier: 'Intermediate',
      topic: 'Equal Consideration vs. Equal Treatment',
      sourceAnchor: 'Peter Singer, Animal Liberation (1975), Ch. 1',
      stem: 'Why does Peter Singer deny that "equal consideration of interests" requires extending identical rights (such as the right to vote) to nonhuman animals?',
      options: [
        'Because equal consideration means giving equal weight to like interests, and beings with different capacities have different interests',
        'Because animals belong to a lower biological rung on the Aristotelian scale of nature',
        'Because only humans are capable of experiencing physical pain',
        'Because legal rights belong exclusively to property-owning citizens',
      ],
      correctIndex: 0,
      correctExplanation:
        'Singer argues that equality is a normative prescription about how to weigh interests, not a claim of factual identity: a pig has an interest in not being tortured just as a human does, but has no interest in voting.',
      distractorAnalysis: {
        1: {
          trapName: 'Teleological Hierarchy Trap',
          whyTempting: 'Aristotle and Aquinas ranked souls hierarchically.',
          refutation: 'Singer explicitly repudiates species hierarchies as speciesist.',
        },
        2: {
          trapName: 'Cartesian Animal-Machine Error',
          whyTempting: 'Descartes famously denied animal consciousness.',
          refutation: 'Singer\'s entire argument rests on the premise that nonhuman animals feel pain.',
        },
        3: {
          trapName: 'Historical Suffrage Confusion',
          whyTempting: 'Suffrage history appears in political philosophy.',
          refutation: 'Singer\'s distinction is conceptual (interests vs. capacities), not a claim about property qualifications.',
        },
      },
    },
    {
      id: 'app-q18',
      number: 18,
      tier: 'Intermediate',
      topic: 'Regan\'s Receptacle Critique',
      sourceAnchor: 'Tom Regan, The Case for Animal Rights (1983), Ch. 6–7',
      stem: 'What is Tom Regan\'s core objection to Peter Singer\'s utilitarian case for animal liberation?',
      options: [
        'Singer fails to recognize that animals lack any capacity to feel pain',
        'Utilitarianism ignores human dietary preferences completely',
        'Singer\'s theory grants animals too many absolute rights, paralyzing medical research',
        'Utilitarianism treats individuals as mere "receptacles" of value, permitting the painless killing or sacrifice of individual animals if aggregate utility increases',
      ],
      correctIndex: 3,
      correctExplanation:
        'Regan argues that utilitarianism locates value in experiences (pleasure/pain) rather than in the individuals who have them, treating subjects like replaceable cups of liquid—whereas genuine animal rights require equal inherent value.',
      distractorAnalysis: {
        0: {
          trapName: 'Position Inversion',
          whyTempting: 'Critics sometimes dispute animal sentience.',
          refutation: 'Regan agrees wholly with Singer that many animals feel pain; his critique targets utilitarian aggregation, not sentience.',
        },
        1: {
          trapName: 'Preference Omission Error',
          whyTempting: 'Singer opposes factory farming.',
          refutation: 'Utilitarianism counts *all* preferences, including human culinary preferences—it simply judges trivial palate pleasure outweighed by intense animal suffering.',
        },
        2: {
          trapName: 'Deontology-Utilitarianism Swap',
          whyTempting: 'Animal advocates are often assumed to favor absolute rights.',
          refutation: 'It is Regan—not Singer—who advocates abolitionist rights barring animal experimentation; Singer permits trade-offs in principle.',
        },
      },
    },
    {
      id: 'app-q19',
      number: 19,
      tier: 'Intermediate',
      topic: 'Deep Ecology Platform & Ecosophy',
      sourceAnchor: 'Arne Naess, "The Shallow and the Deep, Long-Range Ecology Movement" (1973)',
      stem: 'What does Arne Naess mean by replacing the "man-in-environment image" with the "relational, total-field image"?',
      options: [
        'Humans should physically withdraw from all cities and live as solitary hermits',
        'Organisms are not isolated substances dropped into an external container, but knots in a biospherical net of intrinsic relations',
        'Environmental science should replace philosophy with purely quantitative systems modeling',
        'Only wilderness areas completely untouched by humans possess moral value',
      ],
      correctIndex: 1,
      correctExplanation:
        'Naess rejects atomistic dualism between human subjects and an external environment; organisms are constituted by their relational fields, grounding identification with wider nature.',
      distractorAnalysis: {
        0: {
          trapName: 'Primitivist Caricature',
          whyTempting: 'Deep ecology emphasizes wilderness and decentralization.',
          refutation: 'Naess advocates local autonomy and relational awareness, not mandatory solitary hermitage.',
        },
        2: {
          trapName: 'Scientistic Reduction',
          whyTempting: '"Total-field" resembles physics or systems ecology.',
          refutation: 'Naess explicitly insists deep ecology is a normative ecosophy ("complexity, not complication"), not value-neutral quantitative science.',
        },
        3: {
          trapName: 'Wilderness-Only Misreading',
          whyTempting: 'Conservation debates sometimes fetishize untouched wilderness.',
          refutation: 'A relational total-field ontology applies to all ecological relationships, including human communities in nature.',
        },
      },
    },
    {
      id: 'app-q20',
      number: 20,
      tier: 'Intermediate',
      topic: 'Leopold\'s Biotic Pyramid',
      sourceAnchor: 'Aldo Leopold, A Sand County Almanac ("The Land Ethic", 1949)',
      stem: 'How does Aldo Leopold\'s "Land Ethic" redefine the moral status of human beings relative to nature?',
      options: [
        'From passive observers to benevolent stewards managing nature solely for sustainable timber and game yields',
        'From rational agents to beings morally inferior to apex predators',
        'From conqueror of the land-community to plain member and citizen of it',
        'From individual rights-bearers to biological automata lacking moral agency',
      ],
      correctIndex: 2,
      correctExplanation:
        'Leopold writes: "In short, a land ethic changes the role of Homo sapiens from conqueror of the land-community to plain member and citizen of it," implying respect for fellow-members and the community as such.',
      distractorAnalysis: {
        0: {
          trapName: 'Gifford Pinchot Conflation',
          whyTempting: 'Wise-use conservationism treats humans as benevolent resource managers.',
          refutation: 'Leopold explicitly contrasts his biotic land ethic with narrow economic conservationism centered on commodity yields.',
        },
        1: {
          trapName: 'Misanthropic Inversion',
          whyTempting: 'Critics sometimes accuse ecocentrism of hating humanity.',
          refutation: '"Plain member and citizen" implies equality of membership, not moral inferiority to predators.',
        },
        3: {
          trapName: 'Agency Erasure',
          whyTempting: 'Naturalizing humans can sound deterministic.',
          refutation: 'Leopold appeals directly to an "ecological conscience" and moral obligation—presupposing human moral agency.',
        },
      },
    },
    {
      id: 'app-q21',
      number: 21,
      tier: 'Intermediate',
      topic: 'Hart\'s Internal Point of View',
      sourceAnchor: 'H.L.A. Hart, The Concept of Law (1961), Ch. 4–5',
      stem: 'In Hart\'s jurisprudence, what distinguishes taking the "internal point of view" toward a rule from merely obeying out of habit or fear?',
      options: [
        'Taking the internal point of view means believing the rule is divinely revealed',
        'Taking the internal point of view requires proving the rule satisfies Dworkin\'s moral integrity test',
        'Taking the internal point of view means predicting what courts will actually do in fact',
        'Taking the internal point of view means treating the rule as a shared standard of guidance and justified criticism for oneself and others',
      ],
      correctIndex: 3,
      correctExplanation:
        'Whereas an external observer only notes regularities or fears sanctions, a participant with the internal aspect uses the rule as a reason for action and a normative basis to criticize deviations.',
      distractorAnalysis: {
        0: {
          trapName: 'Theological Natural Law Error',
          whyTempting: '"Internal" can sound like conscience or divine law.',
          refutation: 'Hart\'s internal point of view applies equally to secular games like chess and purely human legal conventions.',
        },
        1: {
          trapName: 'Dworkinian Retrojection',
          whyTempting: 'Both Hart and Dworkin emphasize internal legal reasoning.',
          refutation: 'Hart explicitly denies that the internal point of view requires moral endorsement of the law\'s justice.',
        },
        2: {
          trapName: 'Holmesian Bad-Man Confusion',
          whyTempting: 'Predicting court sanctions is a famous perspective in jurisprudence.',
          refutation: 'Oliver Wendell Holmes Jr.\'s "bad man" predicting sanctions exemplifies Hart\'s *external* point of view, not the internal point of view.',
        },
      },
    },
    {
      id: 'app-q22',
      number: 22,
      tier: 'Intermediate',
      topic: 'Hart\'s Open Texture',
      sourceAnchor: 'H.L.A. Hart, The Concept of Law (1961), Ch. 7',
      stem: 'According to Hart, what happens when a case falls into the "penumbra" of a legal rule due to the open texture of language (e.g., whether a skateboard violates "No vehicles in the park")?',
      options: [
        'The judge exercises law-creating discretion because determinate legal rules have run out',
        'The rule is automatically void for vagueness under Fuller\'s fourth canon',
        'Judge Hercules discovers the single uniquely right answer embedded in moral principles',
        'The case must be dismissed until the legislature amends the statute',
      ],
      correctIndex: 0,
      correctExplanation:
        'Hart argues that because general terms have a core of settled meaning and a penumbra of uncertainty, judges in penumbral cases cannot merely apply mechanical deduction and must exercise bounded discretion.',
      distractorAnalysis: {
        1: {
          trapName: 'Fuller Vagueness Overreach',
          whyTempting: 'Fuller requires clarity in lawmaking.',
          refutation: 'Hart regards open texture as an unavoidable feature of human language and foresight, not a fatal failure of clarity.',
        },
        2: {
          trapName: 'Dworkin Attribution Error',
          whyTempting: 'Dworkin\'s response to hard cases is famous.',
          refutation: 'Judge Hercules and the denial of strong discretion belong to Dworkin\'s critique of Hart, not to Hart himself.',
        },
        3: {
          trapName: 'Non-Liquet Fallacy',
          whyTempting: 'Separation of powers might suggest judges should never make law.',
          refutation: 'Hart points out courts cannot refuse to decide disputes and therefore inevitably exercise interstitial legislative power in the penumbra.',
        },
      },
    },
    {
      id: 'app-q23',
      number: 23,
      tier: 'Intermediate',
      topic: 'Fuller\'s Desiderata & Morality of Duty',
      sourceAnchor: 'Lon L. Fuller, The Morality of Law (1964), Ch. 1–2',
      stem: 'In Lon Fuller\'s framework, why are the eight canons of the inner morality of law primarily associated with a "morality of aspiration" rather than purely a "morality of duty"?',
      options: [
        'Because compliance with them is always optional and legally unenforceable',
        'Because they command citizens to achieve Aristotelian eudaimonia through tax compliance',
        'Because legality is a matter of degree—a standard of excellence in governing human conduct through rules—though total failure destroys legal existence',
        'Because they apply exclusively to international treaties rather than domestic statutes',
      ],
      correctIndex: 2,
      correctExplanation:
        'Fuller distinguishes the morality of duty (basic rules without which society collapses) from the morality of aspiration (striving toward excellence); apart from minimal thresholds, the eight canons of legality are ideals of craftsmanship admitting of degrees.',
      distractorAnalysis: {
        0: {
          trapName: 'Optionality Misreading',
          whyTempting: '"Aspiration" sounds supererogatory or purely optional.',
          refutation: 'Fuller insists that a minimum floor on all eight canons is mandatory for a legal system to exist at all.',
        },
        1: {
          trapName: 'Substantive Perfectionism Trap',
          whyTempting: 'Fuller alludes to Greek ideals of excellence.',
          refutation: 'The excellence here is procedural craftsmanship in lawmaking, not citizens\' substantive moral perfection.',
        },
        3: {
          trapName: 'Domain Restriction Error',
          whyTempting: 'International law lacks a central sovereign.',
          refutation: 'Fuller develops the eight desiderata primarily for domestic municipal legal systems.',
        },
      },
    },
    {
      id: 'app-q24',
      number: 24,
      tier: 'Intermediate',
      topic: 'Dworkin\'s Riggs v. Palmer',
      sourceAnchor: 'Ronald Dworkin, Taking Rights Seriously (1977), Ch. 2',
      stem: 'Why does Ronald Dworkin cite the 1889 New York case Riggs v. Palmer (in which a grandson murdered his grandfather to inherit under a valid will)?',
      options: [
        'To prove that statutes of wills always take lexical precedence over moral intuitions',
        'To show that judges appeal to legal principles (such as "no one shall profit from his own wrong") that outweigh clear statutory rules',
        'To demonstrate that legal positivists forbid judges from citing prior cases',
        'To illustrate Hart\'s concept of linguistic open texture in the word "will"',
      ],
      correctIndex: 1,
      correctExplanation:
        'The New York statute of wills clearly gave the property to Elmer, with no open texture in the text; yet the court barred him using an overarching principle, showing law includes weighted principles beyond social-pedigree rules.',
      distractorAnalysis: {
        0: {
          trapName: 'Outcome Reversal',
          whyTempting: 'Judge Gray\'s dissent in Riggs v. Palmer argued the statute should be applied literally.',
          refutation: 'Dworkin cites the *majority* decision barring the murderer to refute the rule-only model.',
        },
        2: {
          trapName: 'Positivist Caricature',
          whyTempting: 'Positivism distinguishes law from morality.',
          refutation: 'Positivists fully recognize precedent; Dworkin\'s target is their claim that non-pedigreed moral principles are not already binding law.',
        },
        3: {
          trapName: 'Open-Texture Misdiagnosis',
          whyTempting: 'Hard cases are often blamed on vague language.',
          refutation: 'Riggs v. Palmer is striking precisely because the statutory language was crystal clear—not vague or penumbral.',
        },
      },
    },
    {
      id: 'app-q25',
      number: 25,
      tier: 'Intermediate',
      topic: 'Dworkin\'s Rights as Trumps',
      sourceAnchor: 'Ronald Dworkin, Taking Rights Seriously (1977), Introduction & Ch. 7',
      stem: 'What does Ronald Dworkin mean by characterizing individual rights as "political trumps held by individuals"?',
      options: [
        'A collective goal (such as aggregate social utility) is normally not a sufficient justification for denying individuals what they have a right to do or have',
        'Individual rights are absolute and may never be limited even to prevent catastrophe',
        'Rights exist only when explicitly written into a constitution by a supermajority',
        'Rights are tools used by sovereigns to suppress judicial review',
      ],
      correctIndex: 0,
      correctExplanation:
        'For Dworkin, rights function as anti-utilitarian shields: even if overriding a right (e.g., free speech) would yield a slight or moderate gain in general welfare, the right "trumps" the collective goal.',
      distractorAnalysis: {
        1: {
          trapName: 'Absolutism Overstatement',
          whyTempting: '"Trump" sounds unoverridable in any circumstance.',
          refutation: 'Dworkin allows that rights can yield to other competing rights or genuinely grave emergencies—they simply outweigh routine utilitarian gains.',
        },
        2: {
          trapName: 'Positivist Constitutionalism',
          whyTempting: 'Constitutional bills of rights function as legal trumps.',
          refutation: 'Dworkin treats moral/political rights against the state as foundational, not merely artifacts of positive constitutional text.',
        },
        3: {
          trapName: 'Power Inversion',
          whyTempting: 'Sovereign authority is a theme in jurisprudence.',
          refutation: 'Rights as trumps belong to *individuals* against state or majoritarian goals, empowering rather than suppressing judicial protection.',
        },
      },
    },
    // ==================== ADVANCED (Q26-Q38) ====================
    {
      id: 'app-q26',
      number: 26,
      tier: 'Advanced',
      topic: 'Hart\'s Separability & Minimum Content',
      sourceAnchor: 'H.L.A. Hart, The Concept of Law (1961), Ch. 9',
      stem: 'How does H.L.A. Hart reconcile his legal positivist "separability thesis" with his acknowledgment of a "minimum content of natural law"?',
      options: [
        'He concedes that any statute violating natural justice is legally invalid',
        'He abandons positivism in Chapter 9 and adopts Thomistic natural law',
        'He argues that given contingent facts of human vulnerability, approximate equality, and limited altruism/resources, any viable society needs basic rules against violence, theft, and fraud—without making moral merit a criterion of legal validity',
        'He restricts the minimum content to international human rights treaties',
      ],
      correctIndex: 2,
      correctExplanation:
        'Hart\'s "minimum content of natural law" rests on survival as a shared human aim plus five truisms of human nature; it explains why legal systems overlap with basic moral prohibitions functionally, without making justice a condition of legal validity (an unjust system can still satisfy survival rules for a privileged class).',
      distractorAnalysis: {
        0: {
          trapName: 'Radbruch Formula Conflation',
          whyTempting: 'Gustav Radbruch held that intolerably unjust statutes lose legal validity.',
          refutation: 'Hart explicitly rejects Radbruch\'s thesis in Ch. 9, holding that "This is law; but it is too iniquitous to be obeyed" is clearer than denying legal validity.',
        },
        1: {
          trapName: 'Conversion Myth',
          whyTempting: 'The phrase "minimum content of natural law" surprises readers expecting strict positivism.',
          refutation: 'Hart treats this as an empirical/teleological necessity for societal survival, fully compatible with the conceptual separation of law and morality.',
        },
        3: {
          trapName: 'Modern Human Rights Anachronism',
          whyTempting: 'Natural law is frequently associated with modern universal human rights.',
          refutation: 'Hart notes that a minimum content system can coexist with slavery or brutal oppression of an out-group so long as insiders have mutual protections.',
        },
      },
    },
    {
      id: 'app-q27',
      number: 27,
      tier: 'Advanced',
      topic: 'Hart-Fuller Debate on Efficacy vs. Morality',
      sourceAnchor: 'H.L.A. Hart, Essays in Jurisprudence and Philosophy; Lon L. Fuller, The Morality of Law',
      stem: 'What is H.L.A. Hart\'s classic objection to Lon Fuller\'s claim that the eight desiderata constitute an "inner morality" of law?',
      options: [
        'Fuller omitted the requirement that statutes be passed by democratic majorities',
        'Clarity and generality are impossible to achieve in any modern administrative state',
        'Retroactive laws are always morally superior to prospective laws in criminal trials',
        'The eight desiderata are principles of instrumental efficacy—analogous to a "morality of poisoning"—fully compatible with pursuing heinous substantive ends',
      ],
      correctIndex: 3,
      correctExplanation:
        'Hart argues that clarity, consistency, and congruence make law *effective* as an instrument of control, just as sharp rules for poisoning make poisoning effective; calling efficacy "morality" conflates purposive efficiency with moral goodness.',
      distractorAnalysis: {
        0: {
          trapName: 'Democratic Reduction',
          whyTempting: 'Modern legitimacy focuses on democratic consent.',
          refutation: 'Hart\'s famous critique targets the conceptual conflation of *efficacy* with *morality*, not the absence of democracy.',
        },
        1: {
          trapName: 'Skeptical Realist Overstatement',
          whyTempting: 'Administrative states rely on broad delegated standards.',
          refutation: 'Hart accepts general rule-guidance as central to law; his critique is conceptual, not skeptical about clarity.',
        },
        2: {
          trapName: 'Nuremberg-Case Inversion',
          whyTempting: 'In the Hart-Fuller debate, Hart discusses using retroactive legislation to punish Nazi informers.',
          refutation: 'Hart treats retroactive punishment as a lesser evil in extraordinary cases, never claiming retroactivity is generally superior.',
        },
      },
    },
    {
      id: 'app-q28',
      number: 28,
      tier: 'Advanced',
      topic: 'Dworkin\'s Semantic Sting',
      sourceAnchor: 'Ronald Dworkin, Law\'s Empire (1986), Ch. 1–2',
      stem: 'What mistake does Ronald Dworkin diagnose as the "semantic sting" in Law\'s Empire?',
      options: [
        'The assumption that lawyers share implicit semantic criteria for the word "law," which makes genuine theoretical disagreement about the grounds of law look impossible or illusory',
        'The claim that legal terms are entirely meaningless outside courtroom behavior',
        'The view that statutory ambiguity can always be resolved by consulting a dictionary',
        'The confusion between moral "ought" and factual "is" in legal positivism',
      ],
      correctIndex: 0,
      correctExplanation:
        'Dworkin argues that semantic theories (including Hart\'s as Dworkin reads it) assume participants must share linguistic rules for when propositions of law are true; thus when judges disagree theoretically (e.g., Riggs v. Palmer or TVA v. Hill), positivists must misdescribe them as talking past each other or arguing about what law *ought* to be.',
      distractorAnalysis: {
        1: {
          trapName: 'Nihilist Misreading',
          whyTempting: 'Realists sometimes express skepticism about legal concepts.',
          refutation: 'The semantic sting targets over-rigid linguistic consensus, not semantic nihilism.',
        },
        2: {
          trapName: 'Plain-Meaning Literalism',
          whyTempting: '"Semantic" suggests dictionary definitions.',
          refutation: 'Dworkin\'s target is philosophical criterial semantics about the concept of *law* itself, not statutory textualism.',
        },
        3: {
          trapName: 'Hume\'s Guillotine Swap',
          whyTempting: 'Positivism insists on separating what law *is* from what it *ought* to be.',
          refutation: 'While related, the semantic sting specifically diagnoses why criterial semantics fails to explain *theoretical disagreement* about what the law *is*.',
        },
      },
    },
    {
      id: 'app-q29',
      number: 29,
      tier: 'Advanced',
      topic: 'Judge Hercules: Fit & Justification',
      sourceAnchor: 'Ronald Dworkin, Law\'s Empire (1986), Ch. 2 & 7',
      stem: 'In Dworkin\'s "Law as Integrity," how does Judge Hercules adjudicate between two competing interpretations of past legal decisions?',
      options: [
        'He flips a coin whenever statutory text is ambiguous',
        'He selects the interpretation that both adequately fits institutional legal history and shows the community\'s political morality in its best light (justification)',
        'He applies whichever interpretation maximizes short-term economic efficiency (pragmatism)',
        'He strictly follows only explicit prior rulings and invents new law wherever precedent lacks an exact match (conventionalism)',
      ],
      correctIndex: 1,
      correctExplanation:
        'Constructive interpretation balances two interdependent dimensions: *fit* (concordance with the bulk of statutes and precedents) and *justification* (substantive political-moral coherence that makes the legal practice the best it can be).',
      distractorAnalysis: {
        0: {
          trapName: 'Arbitrariness Parody',
          whyTempting: 'Skeptics caricature non-mechanical adjudication as arbitrary.',
          refutation: 'Hercules explicitly defends the "right answer" thesis through disciplined principle, not randomness.',
        },
        2: {
          trapName: 'Pragmatism Trap',
          whyTempting: 'Law-and-economics and legal pragmatism focus on forward-looking efficiency.',
          refutation: 'Dworkin explicitly contrasts Law as Integrity with *pragmatism* (which treats past decisions merely as strategic tools for future consequences).',
        },
        3: {
          trapName: 'Conventionalism Trap',
          whyTempting: 'Respecting explicit precedent sounds like legal fidelity.',
          refutation: 'Dworkin contrasts Law as Integrity with *conventionalism* (which limits law to explicit past conventions and defaults to discretion elsewhere).',
        },
      },
    },
    {
      id: 'app-q30',
      number: 30,
      tier: 'Advanced',
      topic: 'Naess\'s Self-Realization & Ecosophy T',
      sourceAnchor: 'Arne Naess, Ecology, Community and Lifestyle (1989); Deep Ecology Platform (1985)',
      stem: 'In Arne Naess\'s Ecosophy T, how does the ultimate norm "Self-realization!" function without collapsing into egoistic selfishness?',
      options: [
        'It defines self-realization strictly as consumer preference satisfaction',
        'It requires adopting a single uniform metaphysical doctrine before joining the Deep Ecology movement',
        'It forbids all human resource consumption, even for basic survival',
        'It distinguishes the narrow egoistic self from the wider ecological Self formed through identification with all living beings',
      ],
      correctIndex: 3,
      correctExplanation:
        'Naess distinguishes small-s "self" (ego) from capital-S "Self" (ecological identification, influenced by Spinoza and Gandhi): when one\'s Self expands to encompass forests and rivers, protecting nature becomes self-defense rather than reluctant altruism.',
      distractorAnalysis: {
        0: {
          trapName: 'Neoclassical Egoism Confusion',
          whyTempting: '"Self-realization" sounds individualistic in consumer culture.',
          refutation: 'Naess explicitly critiques narrow egoistic self-interest as an artifact of alienated modern ontology.',
        },
        1: {
          trapName: 'Platform-Ecosophy Conflation',
          whyTempting: 'Ecosophy T is Naess\'s own philosophy.',
          refutation: 'Naess\'s "apron diagram" stresses that diverse ecosophies (Christian, Buddhist, Spinozist, Ecosophy T) can all endorse the shared 8-point Deep Ecology platform.',
        },
        2: {
          trapName: 'Vital-Needs Omission',
          whyTempting: 'Biospheric egalitarianism can sound prohibitive of any use of nature.',
          refutation: 'Naess qualifies biospheric egalitarianism as "in principle," explicitly recognizing that humans may satisfy *vital* needs (and kill/consume to live).',
        },
      },
    },
    {
      id: 'app-q31',
      number: 31,
      tier: 'Advanced',
      topic: 'Leopold vs. Regan on Culling',
      sourceAnchor: 'Aldo Leopold, "The Land Ethic" (1949); Tom Regan, The Case for Animal Rights (1983)',
      stem: 'Why did Tom Regan characterize Aldo Leopold\'s holistic Land Ethic as risking "environmental fascism"?',
      options: [
        'Because Leopold endorsed totalitarian state ownership of private farms',
        'Because Leopold denied that non-human animals exist as biological organisms',
        'Because subordinating the moral status of individual sentient beings entirely to the integrity of the biotic community permits sacrificing individuals for the collective whole',
        'Because Leopold restricted moral standing exclusively to European landscapes',
      ],
      correctIndex: 2,
      correctExplanation:
        'In *The Case for Animal Rights*, Regan warns that pure holism treats individual animals (and logically even individual humans) as expendable cells whenever their removal benefits ecosystem stability—hence "environmental fascism."',
      distractorAnalysis: {
        0: {
          trapName: 'Political-Economy Misreading',
          whyTempting: '"Fascism" usually denotes state authoritarianism.',
          refutation: 'Leopold distrusted top-down government coercion and advocated private landowner ecological conscience; Regan\'s charge is structural/moral, not economic.',
        },
        1: {
          trapName: 'Ontological Absurdity',
          whyTempting: 'Holism emphasizes wholes over parts.',
          refutation: 'Leopold recognizes individual organisms as parts of the biotic community; the dispute is over *primary* moral standing.',
        },
        3: {
          trapName: 'Geographic Parochialism',
          whyTempting: 'A Sand County Almanac focuses on Wisconsin.',
          refutation: 'Leopold\'s land ethic is a universal ecological principle, not geographically restricted.',
        },
      },
    },
    {
      id: 'app-q32',
      number: 32,
      tier: 'Advanced',
      topic: 'Beauchamp & Childress: Conditions for Justified Infringement',
      sourceAnchor: 'Beauchamp & Childress, Principles of Biomedical Ethics (8th ed.), Ch. 1',
      stem: 'Which condition is explicitly required by Beauchamp and Childress when balancing leads an agent to infringe one prima facie principle in favor of another?',
      options: [
        'The infringement must be necessary to achieve the overriding objective, be the least restrictive alternative, and minimize negative effects',
        'The infringed principle must be permanently erased from the institution\'s ethical code',
        'A unanimous vote of all hospital staff must precede every urgent clinical decision',
        'The agent need not leave any moral trace or regret once the outweighing principle wins',
      ],
      correctIndex: 0,
      correctExplanation:
        'Beauchamp and Childress list six conditions for justified infringement: better reasons for the overriding norm, realistic prospect of achieving the goal, no morally preferable alternative, selection of the least infringement possible, minimization of negative effects, and impartial action.',
      distractorAnalysis: {
        1: {
          trapName: 'Prima Facie Erasure Error',
          whyTempting: 'Overridden rules can seem invalidated.',
          refutation: 'A prima facie principle remains binding in general and leaves "moral traces" (like apology, compensation, or mitigation) when overridden.',
        },
        2: {
          trapName: 'Procedural Paralysis Trap',
          whyTempting: 'Consensus is valued in clinical ethics.',
          refutation: 'Emergency clinical balancing cannot wait for unanimous staff votes and is judged by substantive justification conditions.',
        },
        3: {
          trapName: 'Moral-Trace Denial',
          whyTempting: 'If one duty wins, regret might look irrational.',
          refutation: 'Following Ross, Beauchamp and Childress emphasize that overridden prima facie duties generate residual obligations (such as explanation or minimization of harm).',
        },
      },
    },
    {
      id: 'app-q33',
      number: 33,
      tier: 'Advanced',
      topic: 'Autonomy Conditions in Bioethics',
      sourceAnchor: 'Beauchamp & Childress, Principles of Biomedical Ethics (8th ed.), Ch. 4',
      stem: 'In Beauchamp and Childress\'s three-condition analysis of autonomous action (as distinct from idealized autonomous persons), what makes a patient\'s consent genuinely autonomous?',
      options: [
        'It matches the physician\'s clinical recommendation and undergoes philosophical reflection on second-order desires',
        'It is performed intentionally, with substantial understanding, and without controlling influences',
        'It is signed on a hospital legal waiver form regardless of comprehension',
        'It is completely free of any emotional input, family advice, or past habits',
      ],
      correctIndex: 1,
      correctExplanation:
        'Beauchamp and Childress analyze autonomous *action* along three criteria: (1) intentionality, (2) understanding (need only be substantial, not exhaustive), and (3) noncontrol (absence of external coercion/manipulation and internal controlling disorders).',
      distractorAnalysis: {
        0: {
          trapName: 'Ideal-Agent Over-Demandingness',
          whyTempting: 'Frankfurt and Dworkin emphasize second-order reflection.',
          refutation: 'Beauchamp and Childress reject overly intellectualized second-order standards as too demanding for ordinary patients, and autonomous patients can refuse medical advice.',
        },
        2: {
          trapName: 'Legalistic Formalism',
          whyTempting: 'Hospitals treat signed forms as proof of consent.',
          refutation: 'They explicitly critique "event-model" legal signatures without genuine understanding as empty ritual.',
        },
        3: {
          trapName: 'Atomistic Isolation Myth',
          whyTempting: 'Noncontrol can be confused with total social isolation.',
          refutation: 'Non-controlling persuasion, family counsel, and emotion are compatible with substantial autonomy; only *controlling* coercion or manipulation vitiates it.',
        },
      },
    },
    {
      id: 'app-q34',
      number: 34,
      tier: 'Advanced',
      topic: 'Thomson on Right Not to Be Killed Unjustly',
      sourceAnchor: 'Judith Jarvis Thomson, "A Defense of Abortion" (1971)',
      stem: 'How does Judith Jarvis Thomson distinguish "a right to life" from "a right not to be killed unjustly" using her Henry Fonda example?',
      options: [
        'She argues that if only Henry Fonda\'s cool hand on your brow can save your life, you have a right to his flying across the country to touch you',
        'She argues that Henry Fonda has a legal duty as a celebrity to rescue strangers',
        'She argues that even if Henry Fonda\'s touch would save your life, you have no right to it—demonstrating that killing or letting die is unjust only when it violates a right to what is needed to survive',
        'She uses Henry Fonda to show that killing and letting die are always morally identical',
      ],
      correctIndex: 2,
      correctExplanation:
        'Thomson notes it would be frightfully nice of Henry Fonda to fly in and save your life, yet you have *no right* to his touch. Likewise, the right to life is not a right to be given everything required for survival, only a right not to be killed unjustly.',
      distractorAnalysis: {
        0: {
          trapName: 'Polarity Reversal',
          whyTempting: 'Life-saving urgency feels like a claim-right.',
          refutation: 'Thomson\'s entire point is that you do *not* have a right against Fonda even though your life depends on him.',
        },
        1: {
          trapName: 'Role-Duty Fabrication',
          whyTempting: 'Public figures sometimes face special expectations.',
          refutation: 'Fonda is simply an arbitrarily chosen person across the continent, not under a special rescue duty.',
        },
        3: {
          trapName: 'Rachels Conflation',
          whyTempting: 'James Rachels argued killing and letting die are often morally equivalent.',
          refutation: 'Thomson actually invokes the distinction between unjust killing and withholding aid to which the recipient has no right.',
        },
      },
    },
    {
      id: 'app-q35',
      number: 35,
      tier: 'Advanced',
      topic: 'Singer on Marginal Utility & Numbers',
      sourceAnchor: 'Peter Singer, "Famine, Affluence, and Morality" (1972)',
      stem: 'In "Famine, Affluence, and Morality," how does Singer respond to the objection that if everyone else at the pond ignores drowning children, you are obligated to do no more than your "fair share"?',
      options: [
        'He argues that while ideal coordination would divide the burden, others\' noncompliance leaves preventable deaths within your power—increasing rather than reducing what you ought to do',
        'He concedes that fair-share limits cap individual donations even when children still drown',
        'He claims that saving one child satisfies your duty even if saving ten costs no more',
        'He shifts the principle from consequentialism to Kantian universalizability',
      ],
      correctIndex: 0,
      correctExplanation:
        'Singer insists that numbers of bystanders affect *how much* each must give if everyone acts, not whether you must save an additional dying child when others refuse to help.',
      distractorAnalysis: {
        1: {
          trapName: 'Fair-Share Cap Trap (Liam Murphy)',
          whyTempting: 'Later philosophers like Liam Murphy proposed a "collective principle of beneficence" capping fair shares.',
          refutation: 'Singer explicitly rejects fair-share caps in the 1972 paper because preventable deaths remain on the table.',
        },
        2: {
          trapName: 'Satisficing Confusion',
          whyTempting: 'Satisficing theories cap obligations at "enough."',
          refutation: 'Singer\'s maximizing rescue principle keeps binding until comparable moral importance is reached.',
        },
        3: {
          trapName: 'Kantian Shift Error',
          whyTempting: 'Universalizing fair shares sounds Kantian.',
          refutation: 'Singer remains consequentialist throughout, evaluating preventable badness rather than fair-share maxims.',
        },
      },
    },
    {
      id: 'app-q36',
      number: 36,
      tier: 'Advanced',
      topic: 'Regan\'s Miniride & Worse-Off Principles',
      sourceAnchor: 'Tom Regan, The Case for Animal Rights (1983), Ch. 8',
      stem: 'When rights-holders face an unavoidable lifeboat conflict (e.g., four normal humans and one dog on an overcrowding lifeboat), how does Regan decide without reverting to utilitarianism?',
      options: [
        'He flips an unbiased coin giving the dog and each human an equal 1-in-5 chance',
        'He forbids throwing anyone overboard, letting all five drown',
        'He aggregates total future pleasure across all five beings to maximize utility',
        'He applies the Worse-Off Principle—sacrificing the dog because death harms a human (who loses more opportunities for satisfaction) more severely than a dog—while the Miniride Principle applies only when harms are comparable',
      ],
      correctIndex: 3,
      correctExplanation:
        'Regan defends two non-utilitarian conflict principles: when harms are comparable, minimize overriding rights (Miniride); when harms are not comparable (Worse-Off Principle), avoid inflicting the greater harm—so throwing one dog overboard rather than any human avoids the greater death-harm without summing across lives.',
      distractorAnalysis: {
        0: {
          trapName: 'Equal-Worth = Equal-Harm Confusion',
          whyTempting: 'If humans and dogs have equal inherent value, lottery equality seems consistent.',
          refutation: 'Regan carefully distinguishes *equal inherent value* from *magnitude of harm*—death deprives a richer life of more possibilities.',
        },
        1: {
          trapName: 'Pacifist Absolutism',
          whyTempting: 'Absolute rights can seem unable to handle tragic conflicts.',
          refutation: 'Regan explicitly formulates the Miniride and Worse-Off principles precisely to adjudicate tragic conflicts among prima facie rights.',
        },
        2: {
          trapName: 'Utilitarian Relapse',
          whyTempting: 'Weighing magnitudes of harm resembles utilitarianism.',
          refutation: 'Regan insists the Worse-Off Principle forbids aggregating many small harms against one massive harm (e.g., saving 1,000 dogs cannot outweigh killing one human).',
        },
      },
    },
    {
      id: 'app-q37',
      number: 37,
      tier: 'Advanced',
      topic: 'Hart\'s Rule of Recognition vs. Ultimate Criteria',
      sourceAnchor: 'H.L.A. Hart, The Concept of Law (1961), Ch. 6',
      stem: 'Why does H.L.A. Hart say the ultimate Rule of Recognition can neither be valid nor invalid?',
      options: [
        'Because it is an unwritten axiom of natural theology beyond human reason',
        'Because validity is a property of subordinate rules judged *by* the Rule of Recognition; the Rule of Recognition itself simply exists as a matter of complex social fact in officials\' practice',
        'Because supreme courts may ignore it whenever they issue constitutional rulings',
        'Because it is identical to Kelsen\'s purely hypothetical transcendental Basic Norm (Grundnorm)',
      ],
      correctIndex: 1,
      correctExplanation:
        'Just as the standard meter bar in Paris cannot be measured as "correct" or "incorrect" in meters (being the standard itself), the Rule of Recognition is the test of validity for other rules; its own existence is an empirical fact of official acceptance.',
      distractorAnalysis: {
        0: {
          trapName: 'Theological Mystification',
          whyTempting: 'Ultimate foundations often sound metaphysical.',
          refutation: 'Hart treats the Rule of Recognition as an observable social practice, not a metaphysical axiom.',
        },
        2: {
          trapName: 'Judicial Supremacy Error',
          whyTempting: 'Supreme courts have final interpretive authority.',
          refutation: 'Supreme courts derive their own authority *from* the Rule of Recognition; ignoring it would shatter the system\'s unity.',
        },
        3: {
          trapName: 'Kelsen Conflation',
          whyTempting: 'Hart\'s Rule of Recognition and Kelsen\'s Grundnorm occupy parallel structural slots.',
          refutation: 'Hart explicitly contrasts his empirical social rule with Kelsen\'s presupposed, non-empirical *Grundnorm*.',
        },
      },
    },
    {
      id: 'app-q38',
      number: 38,
      tier: 'Advanced',
      topic: 'Callicott\'s Defense of Leopold',
      sourceAnchor: 'J. Baird Callicott, In Defense of the Land Ethic (1989); Aldo Leopold (1949)',
      stem: 'How does J. Baird Callicott\'s influential philosophical reconstruction defend Leopold\'s Land Ethic against the charge of committing Hume\'s naturalistic fallacy ("deriving ought from is")?',
      options: [
        'By claiming ecosystems literally issue linguistic commands to human agents',
        'By redefining "good" as whatever increases biomass regardless of human attitudes',
        'By grounding the Land Ethic in Humean and Darwinian moral sentiments—evolutionary sympathy naturally expands once ecology reveals all organisms belong to one biotic community',
        'By showing Leopold actually intended his maxim only as a legal statute',
      ],
      correctIndex: 2,
      correctExplanation:
        'Callicott links Leopold to Darwin and Hume: moral sentiments ("ought") are already present in human psychology; ecology supplies the empirical realization ("is") that plants, soils, and animals are kin in a shared community, activating our pre-existing social instincts toward the land.',
      distractorAnalysis: {
        0: {
          trapName: 'Literal Command Fallacy',
          whyTempting: '"The land speaks" is a common poetic trope.',
          refutation: 'Callicott offers a rigorous Humean-Darwinian metaethics, not animistic command theory.',
        },
        1: {
          trapName: 'Crude Naturalism',
          whyTempting: 'Defining moral goodness directly as a natural property bypasses Hume\'s gap—at the cost of Moore\'s open question.',
          refutation: 'Callicott carefully respects Hume\'s fact-value distinction by pairing empirical ecological beliefs with sentimental moral capacities.',
        },
        3: {
          trapName: 'Positivist Reduction',
          whyTempting: 'Statutes use imperative "oughts."',
          refutation: 'Leopold explicitly calls the land ethic an *ethic* extending beyond legal enforcement ("ecological conscience").',
        },
      },
    },
    // ==================== EXPERT (Q39-Q50) ====================
    {
      id: 'app-q39',
      number: 39,
      tier: 'Expert',
      topic: 'Inclusive vs. Exclusive Legal Positivism',
      sourceAnchor: 'H.L.A. Hart, The Concept of Law (2nd ed., 1994 Postscript); Joseph Raz, The Authority of Law',
      stem: 'What divides "inclusive" (soft) legal positivists like the later Hart from "exclusive" (hard) legal positivists like Joseph Raz?',
      options: [
        'Whether unjust laws should be disobeyed in court',
        'Whether a system\'s Rule of Recognition *can* contingently incorporate moral criteria of legal validity, or whether legal validity must *always* be determined solely by social sources without moral argument',
        'Whether Austin\'s command theory provides a better account of international law than Hart\'s primary/secondary union',
        'Whether Dworkin\'s Judge Hercules actually exists in appellate practice',
      ],
      correctIndex: 1,
      correctExplanation:
        'In his 1994 Postscript, Hart embraces soft/inclusive positivism: a Rule of Recognition *may* incorporate moral standards (like "no cruel and unusual punishment") if officials conventionally accept them. Raz\'s exclusive positivism replies that law\'s claim to authority requires identifying law purely by social sources without reopening the underlying moral debates it exists to settle.',
      distractorAnalysis: {
        0: {
          trapName: 'Fidelity-vs-Validity Trap',
          whyTempting: 'Civil disobedience debates often involve positivism.',
          refutation: 'Both inclusive and exclusive positivists distinguish legal validity from moral obligation to obey.',
        },
        2: {
          trapName: 'Anachronistic Austin Trap',
          whyTempting: 'International law lacks a sovereign.',
          refutation: 'Both Raz and the later Hart reject Austin\'s command theory.',
        },
        3: {
          trapName: 'Literalism Trap',
          whyTempting: 'Hercules is an idealization.',
          refutation: 'Everyone agrees Hercules is a heuristic idealization; the dispute concerns the concept of legal validity and authority.',
        },
      },
    },
    {
      id: 'app-q40',
      number: 40,
      tier: 'Expert',
      topic: 'Dworkin\'s Two Objections to Soft Positivism',
      sourceAnchor: 'Ronald Dworkin, "Thirty Years On" (2002) & Justice in Robes (2006)',
      stem: 'Why does Ronald Dworkin argue that Hart\'s 1994 Postscript concession to "inclusive (soft) positivism" fails to rescue positivism?',
      options: [
        'Because soft positivism permits statutes to be unwritten customs',
        'Because soft positivism bans judges from ever consulting moral philosophy',
        'Because soft positivism secretly collapses into Austin\'s gunman theory',
        'Because when judges disagree over which moral reading of a constitutional clause is right (theoretical disagreement), there is no shared social convention determining the outcome—defeating the social-fact thesis of positivism',
      ],
      correctIndex: 3,
      correctExplanation:
        'Dworkin argues that positivism was supposed to provide a plain social-fact test distinguishing law from unsettled morality; if the Rule of Recognition tells judges to apply "fairness" or "equality," judges must engage in substantive moral reasoning on which conventions give no consensus—collapsing positivism into interpretivism.',
      distractorAnalysis: {
        0: {
          trapName: 'Customary-Law Distractor',
          whyTempting: 'Customary law is recognized by positivism.',
          refutation: 'Positivism has always accommodated customary rules via recognition criteria; Dworkin targets the loss of social-fact determinacy.',
        },
        1: {
          trapName: 'Exclusive-Positivism Swap',
          whyTempting: 'Exclusionary rules sound like banning moral philosophy.',
          refutation: 'Soft positivism explicitly *allows* moral tests in the Rule of Recognition; Dworkin\'s point is that doing so undermines positivism\'s core purpose.',
        },
        2: {
          trapName: 'Austin Regression',
          whyTempting: 'Critics sometimes lump all positivism together.',
          refutation: 'Soft positivism moves *closer* to Dworkin, not back toward Austin.',
        },
      },
    },
    {
      id: 'app-q41',
      number: 41,
      tier: 'Expert',
      topic: 'Thomson\'s Self-Defense vs. Unjust Killing Distinction',
      sourceAnchor: 'Judith Jarvis Thomson, "A Defense of Abortion" (1971) & "Self-Defense" (1991)',
      stem: 'Suppose an anti-abortion critic accepts Thomson\'s violinist analogy yet objects that unplugging the violinist is merely *letting die*, whereas surgical abortion actively *kills* the fetus. What is Thomson\'s response in the 1971 paper?',
      options: [
        'She notes that even if the violinist is attached to you in a tiny coat room and will crush you unless you actively shoot or expel him, self-defense and property rights over one\'s body permit active removal when the occupant has no right to remain',
        'She concedes that only medical hysterotomy resulting in passive death is morally permissible',
        'She denies that any surgical abortion involves active killing',
        'She switches from bodily-rights arguments to denying fetal moral status in the first trimester',
      ],
      correctIndex: 0,
      correctExplanation:
        'Thomson addresses the killing/letting-die asymmetry via cases like the rapidly growing child in a tiny house: you are not required to wait passively while your own body/house is crushed or occupied without right—though you still may not kill a detached fetus if it survives removal.',
      distractorAnalysis: {
        1: {
          trapName: 'Method-Restriction Trap',
          whyTempting: 'Later commentators (e.g., McMahan) heavily debated extraction vs. lethal craniotomy.',
          refutation: 'In 1971, Thomson explicitly defends active removal when passive detachment is impossible, while noting you have no right to ensure the fetus\'s death *after* safe detachment.',
        },
        2: {
          trapName: 'Empirical Denial',
          whyTempting: 'Some medical descriptions frame early abortion gently.',
          refutation: 'Thomson confronts active killing head-on rather than denying the mechanics of abortion.',
        },
        3: {
          trapName: 'Thesis Abandonment',
          whyTempting: 'Denying fetal personhood would sidestep the killing/letting-die issue.',
          refutation: 'Thomson maintains her concessive personhood premise throughout the article.',
        },
      },
    },
    {
      id: 'app-q42',
      number: 42,
      tier: 'Expert',
      topic: 'Dworkin\'s Hercules vs. Right-Answer Thesis',
      sourceAnchor: 'Ronald Dworkin, Taking Rights Seriously (1977), Ch. 4 & 13; Law\'s Empire (1986), Ch. 7',
      stem: 'What is the precise logical status of Ronald Dworkin\'s "Right Answer Thesis" in hard cases?',
      options: [
        'A metaphysical claim that Platonic legal answers float independently of human legal institutions',
        'An empirical claim that all Supreme Court justices always reach unanimous agreement',
        'An internal claim of legal argument: once fit and justification are weighed, it is ordinarily false to assert there is "no right answer" (a tie), even when human judges lack a mechanical proof procedure',
        'A positivist rule stating that the majority vote of an appellate bench is infallible',
      ],
      correctIndex: 2,
      correctExplanation:
        'Dworkin distinguishes *demonstrability* from *truth*: an answer can be the best constructive interpretation (true within interpretive practice) even if reasonable judges disagree and cannot prove it mechanically. Ties in fit-plus-justification are rare rather than the default.',
      distractorAnalysis: {
        0: {
          trapName: 'Platonist Caricature',
          whyTempting: 'Talk of "one right answer" sounds like legal Platonism ("brooding omnipresence in the sky").',
          refutation: 'Dworkin repeatedly disavows legal Platonism; answers are grounded in interpretive truth within a specific community\'s history and principles.',
        },
        1: {
          trapName: 'Demonstrability-Truth Conflation',
          whyTempting: 'Disagreement among judges looks like evidence of no right answer.',
          refutation: 'Dworkin explicitly argues that controversiality does not entail indeterminacy.',
        },
        3: {
          trapName: 'Institutional Infallibility',
          whyTempting: 'Final courts have legal finality.',
          refutation: 'Dworkin holds supreme courts can get the right answer *wrong*—finality is not infallibility.',
        },
      },
    },
    {
      id: 'app-q43',
      number: 43,
      tier: 'Expert',
      topic: 'Beauchamp & Childress: Common Morality',
      sourceAnchor: 'Beauchamp & Childress, Principles of Biomedical Ethics (8th ed.), Ch. 1 & 10',
      stem: 'What role does "the common morality" play in Beauchamp and Childress\'s mature theoretical justification of principlism (alongside Rawlsian reflective equilibrium)?',
      options: [
        'It denotes the majority opinion of contemporary American bioethics committees only',
        'It denotes the set of universal norms shared by all persons committed to morality—providing starting points that are then refined into coherent specific rules via wide reflective equilibrium',
        'It functions as an infallible deductive axiom system immune from revision',
        'It replaces respect for autonomy with cultural relativism in non-Western clinics',
      ],
      correctIndex: 1,
      correctExplanation:
        'Beauchamp and Childress distinguish the *common morality* (universal baseline norms like not killing, telling the truth, nurturing the young) from *particular moralities* (cultural/professional traditions); they pair common-morality starting points with Rawlsian reflective equilibrium.',
      distractorAnalysis: {
        0: {
          trapName: 'Particular-Morality Trap',
          whyTempting: 'Critics accuse principlism of reflecting Western mid-20th-century liberalism.',
          refutation: 'The authors explicitly define common morality as transcultural and universal, contrasting it with particular institutional moralities.',
        },
        2: {
          trapName: 'Foundationalist Absolutism',
          whyTempting: 'Universal starting points sound foundationalist.',
          refutation: 'Their method is explicitly *coherentist* (reflective equilibrium), allowing principles and considered judgments to adjust mutually.',
        },
        3: {
          trapName: 'Relativist Collapse',
          whyTempting: 'Respecting local traditions can slide into relativism.',
          refutation: 'Common morality acts precisely as an anti-relativist universal anchor.',
        },
      },
    },
    {
      id: 'app-q44',
      number: 44,
      tier: 'Expert',
      topic: 'Naess vs. Callicott / Leopold on Anthropocentrism',
      sourceAnchor: 'Arne Naess, "The Shallow and the Deep..." (1973); Ramachandra Guha, "Radical American Environmentalism" (1989)',
      stem: 'What postcolonial/social-justice critique did Ramachandra Guha level against Deep Ecology\'s wilderness preservationism, and how does it contrast with Naess\'s 1973 formulation?',
      options: [
        'Guha warned that exporting Western wilderness-preservation models to the Global South displaces indigenous/peasant livelihoods and obscures global overconsumption—whereas Naess\'s 1973 essay actually included an "anti-class posture" and resource equity',
        'Guha argued deep ecology is too anthropocentric, whereas Naess advocated total extinction of human agriculture',
        'Guha rejected all environmental protection as neo-colonial, whereas Naess defended shallow ecology',
        'Guha defended Regan\'s animal rights against Naess\'s utilitarianism',
      ],
      correctIndex: 0,
      correctExplanation:
        'Guha critiqued American-style deep ecology for prioritizing pristine wilderness reserves over agrarian subsistence and blaming Third World population rather than First World overconsumption; ironically, Naess\'s 1973 manifesto explicitly included an "anti-class posture" and global fairness.',
      distractorAnalysis: {
        1: {
          trapName: 'Double Inversion',
          whyTempting: 'Both deep ecology and postcolonial critiques are radical.',
          refutation: 'Guha accused deep ecology of *misplaced* anti-anthropocentrism neglecting human inequality, and Naess never advocated human extinction.',
        },
        2: {
          trapName: 'Anti-Environmental Misreading',
          whyTempting: 'Critiquing wilderness reserves can sound anti-environmental.',
          refutation: 'Guha championed agrarian ecological sustainability ("environmentalism of the poor"), not indifference to ecology.',
        },
        3: {
          trapName: 'Wrong Debate Import',
          whyTempting: 'Regan vs. utilitarianism is a standard applied ethics debate.',
          refutation: 'Neither Guha nor Naess frames this dispute around Regan vs. Singer.',
        },
      },
    },
    {
      id: 'app-q45',
      number: 45,
      tier: 'Expert',
      topic: 'Singer\'s Effective Altruism & Institutional Critique',
      sourceAnchor: 'Peter Singer, "Famine, Affluence, and Morality" (1972) & The Life You Can Save (2009)',
      stem: 'Which structural objection challenges Singer\'s pond analogy on the grounds that global poverty is sustained by coercive economic institutions rather than isolated bad luck?',
      options: [
        'The objection that drowning children cannot give informed consent to rescue',
        'The objection that utilitarianism rejects all positive duties to strangers',
        'The objection that money given to charities never reaches anyone outside Europe',
        'Thomas Pogge\'s institutional-justice critique (and structural political critiques): affluent nations aren\'t merely failing positive duties of rescue, they are violating *negative* duties not to uphold unjust global trade and resource-extraction rules',
      ],
      correctIndex: 3,
      correctExplanation:
        'Pogge argues Singer\'s pond analogy frames poverty as an innocent bystander problem (positive duty of rescue), missing the deeper moral reality that affluent states actively impose harmful global institutional orders (negative duty not to harm).',
      distractorAnalysis: {
        0: {
          trapName: 'Bioethics Transplant',
          whyTempting: 'Informed consent is huge in applied ethics.',
          refutation: 'Consent is irrelevant to rescuing a drowning child or structural poverty critique.',
        },
        1: {
          trapName: 'Metaethical Inversion',
          whyTempting: 'Libertarianism rejects positive duties to strangers.',
          refutation: 'Utilitarianism strongly *endorses* positive duties; it is libertarianism that restricts obligations mainly to negative duties.',
        },
        2: {
          trapName: 'Crude Empirical Skepticism',
          whyTempting: 'Aid-effectiveness skepticism exists in economics.',
          refutation: 'Structural critiques like Pogge\'s focus on *negative duties and global institutional design*, not merely charity logistics.',
        },
      },
    },
    {
      id: 'app-q46',
      number: 46,
      tier: 'Expert',
      topic: 'Fuller on Wicked Legal Systems',
      sourceAnchor: 'Lon L. Fuller, "Positivism and Fidelity to Law" (1958) & The Morality of Law (1964)',
      stem: 'Why did Lon Fuller argue against H.L.A. Hart that the Nazi regime did not merely enact "evil laws," but largely failed to maintain a genuine legal system at all?',
      options: [
        'Because Germany had a parliamentary system prior to 1933',
        'Because Hart proved that Nazi courts followed Dworkin\'s Judge Hercules method too strictly',
        'Because Nazi governance relied pervasively on secret decrees, retroactive validation of murders, vague "sound sentiment of the people" clauses, and extralegal Gestapo violence—violating the inner morality of law',
        'Because all authoritarian regimes automatically lack a Rule of Recognition',
      ],
      correctIndex: 2,
      correctExplanation:
        'In his 1958 Harvard Law Review reply to Hart, Fuller argues that tyranny rarely leaves formal legality intact: Nazi rule depended on secret unpublished laws, retroactive enactments (e.g., after the Röhm purge), and official disregard for declared statutes.',
      distractorAnalysis: {
        0: {
          trapName: 'Historical Irrelevance',
          whyTempting: 'Weimar\'s collapse is part of historical background.',
          refutation: 'Fuller\'s jurisprudential claim concerns Nazi *methods of governance*, not Weimar\'s prior constitution.',
        },
        1: {
          trapName: 'Anachronistic Nonsense',
          whyTempting: 'Appeals to "Dworkin" in advanced questions can lure inattentive readers.',
          refutation: 'Dworkin\'s work appeared decades after the 1958 Hart-Fuller debate.',
        },
        3: {
          trapName: 'Positivist Self-Contradiction',
          whyTempting: 'Authoritarian rules look arbitrary.',
          refutation: 'Authoritarian regimes can have a clear Rule of Recognition ("whatever the dictator decrees"); Fuller\'s point concerns procedural rule-governance, not Hart\'s recognition test.',
        },
      },
    },
    {
      id: 'app-q47',
      number: 47,
      tier: 'Expert',
      topic: 'Animal Ethics & Marginal Cases',
      sourceAnchor: 'Peter Singer, Animal Liberation (1975); Tom Regan, The Case for Animal Rights (1983)',
      stem: 'What role does the "Argument from Marginal Cases" (species overlap) play in both Singer\'s and Regan\'s defenses of nonhuman animals?',
      options: [
        'It shows that any cognitive criterion (like rationality or language) invoked to exclude all nonhuman animals from equal consideration or inherent value would also exclude some humans (infants, severe cognitive disabilities)—exposing speciesism unless rejected',
        'It argues that severely cognitively impaired humans should lose all legal protections',
        'It proves that chimpanzees possess greater mathematical ability than adult humans',
        'It demonstrates that environmental holism protects rocks better than sentient mammals',
      ],
      correctIndex: 0,
      correctExplanation:
        'Used via modus tollens against rationalist exclusions: if moral status required autonomous rationality or syntax, many humans would lack it; since we rightly affirm the moral status of those humans, rationality cannot be a necessary condition for moral status.',
      distractorAnalysis: {
        1: {
          trapName: 'Lowering-the-Bar Misreading',
          whyTempting: 'Critics sometimes accuse Singer/Regan of degrading vulnerable humans.',
          refutation: 'Both use the parity argument to *raise* the moral status of nonhuman animals, not to lower protections for vulnerable humans (though critics dispute Singer\'s nuanced views on personhood).',
        },
        2: {
          trapName: 'Empirical Exaggeration',
          whyTempting: 'Animal cognition research narrows gaps.',
          refutation: 'The argument does not claim animals exceed typical adult humans in math; it compares overlapping capacities across species.',
        },
        3: {
          trapName: 'Ecocentric Drift',
          whyTempting: 'Holism is another branch of applied ethics.',
          refutation: 'The Argument from Marginal Cases compares individual humans and individual sentient animals, not biotic wholes.',
        },
      },
    },
    {
      id: 'app-q48',
      number: 48,
      tier: 'Expert',
      topic: 'Hart on Judicial Discretion vs. Realist Skepticism',
      sourceAnchor: 'H.L.A. Hart, The Concept of Law (1961), Ch. 7 ("Formalism and Rule-Scepticism")',
      stem: 'How does H.L.A. Hart position his theory of adjudication as a middle path between "formalism" (mechanical jurisprudence) and "rule-scepticism" (radical Legal Realism)?',
      options: [
        'He holds that rules never determine outcomes, so judges consult only personal digestion, while pretending to use logic',
        'He adopts Dworkin\'s view that principles close every penumbral gap without discretion',
        'He holds that statutes are binding only after a jury ratifies them in each trial',
        'He holds that rules genuinely determine clear "core" cases objectively, while leaving bounded interstitial discretion only in "penumbral" cases of open texture',
      ],
      correctIndex: 3,
      correctExplanation:
        'Hart critiques both extremes in Ch. 7: formalism ("heaven of concepts") pretends rules eliminate choice everywhere, while radical rule-skepticism ("law is merely predictions of what courts do") ignores that rules clearly settle the vast core of routine cases and even constitute judicial authority itself.',
      distractorAnalysis: {
        0: {
          trapName: 'Realist Caricature Assimilation',
          whyTempting: '"Judicial discretion" sounds like radical realism.',
          refutation: 'Hart explicitly refutes the "breakfast/digestion" caricature of rule-skepticism.',
        },
        1: {
          trapName: 'Dworkinian Assimilation',
          whyTempting: 'Dworkin also rejects formalism and rule-skepticism.',
          refutation: 'Unlike Dworkin, Hart insists genuine judicial discretion *does* exist in penumbral cases.',
        },
        2: {
          trapName: 'Jury-Nullification Error',
          whyTempting: 'Juries play a role in common-law trials.',
          refutation: 'Hart\'s Ch. 7 analysis concerns linguistic open texture and judicial rule-application, not jury ratification.',
        },
      },
    },
    {
      id: 'app-q49',
      number: 49,
      tier: 'Expert',
      topic: 'Deep Ecology vs. Social Ecology',
      sourceAnchor: 'Arne Naess (1973); Murray Bookchin, "Social Ecology versus Deep Ecology" (1987)',
      stem: 'What core philosophical disagreement separates Murray Bookchin\'s "Social Ecology" from Arne Naess\'s "Deep Ecology"?',
      options: [
        'Bookchin favors corporate free-market environmentalism, while Naess favors state socialism',
        'Bookchin traces ecological crisis primarily to *social hierarchies* (human domination of humans), accusing deep ecology of blurring class/power into an undifferentiated "humanity," whereas Naess traces crisis to anthropocentric ontology',
        'Naess rejects local decentralization, while Bookchin advocates centralized global governance',
        'Bookchin grants rights only to domestic pets, while Naess grants rights only to corporations',
      ],
      correctIndex: 1,
      correctExplanation:
        'Social ecology argues that domination of nature stems from intra-human hierarchy (capitalism, patriarchy, state); Bookchin attacked deep ecology for treating "humanity" as a monolithic biological species rather than analyzing social power structures.',
      distractorAnalysis: {
        0: {
          trapName: 'Ideological Inversion',
          whyTempting: 'Social ecology sounds moderate compared to "deep" ecology.',
          refutation: 'Bookchin was a libertarian-municipalist eco-anarchist, fiercely anti-capitalist and anti-market.',
        },
        2: {
          trapName: 'Decentralization Swap',
          whyTempting: 'One might guess one favors centralization.',
          refutation: 'Both Naess (Point 8: local autonomy and decentralization) and Bookchin (libertarian municipalism) favor radical decentralization.',
        },
        3: {
          trapName: 'Absurd Fabrication',
          whyTempting: 'Uses real terms from the domain.',
          refutation: 'Neither thinker limits standing to pets or corporations.',
        },
      },
    },
    {
      id: 'app-q50',
      number: 50,
      tier: 'Expert',
      topic: 'Dworkin\'s Constructive Interpretation & Wicked Law',
      sourceAnchor: 'Ronald Dworkin, Law\'s Empire (1986), Ch. 3 & 7',
      stem: 'In Law\'s Empire, how does Ronald Dworkin\'s interpretive framework handle a thoroughly wicked legal system (such as Apartheid South Africa or Nazi Germany) when "fit" and "justification" pull apart?',
      options: [
        'He insists Judge Hercules must always enforce wicked statutes literally because fit always overrides morality',
        'He concedes Hart\'s exclusive positivism is true for wicked systems but false for liberal democracies',
        'He distinguishes skeptical internal interpretation from moral duty: if no minimally decent moral principle can justify a wicked regime\'s rules, judges may conclude either that the Nazi rules are not law in the interpretive sense or that moral duty overrides whatever legal rights exist',
        'He claims that wicked statutes fail only because they are written in German or Afrikaans rather than English',
      ],
      correctIndex: 2,
      correctExplanation:
        'Dworkin acknowledges in Ch. 3 that in an evil regime, any interpretation fitting wicked statutes lacks moral justification ("threshold of fit" vs. moral soundness). Thus Law as Integrity distinguishes whether wicked rules count as *law* (interpretively doubtful) from whether a judge ought to lie or subvert them morally.',
      distractorAnalysis: {
        0: {
          trapName: 'Formalist Misattribution',
          whyTempting: 'Fit is a strict constraint in Hercules\'s first stage.',
          refutation: 'Dworkin explicitly states that when fit yields only morally abhorrent principles, moral duty overrides legal fidelity.',
        },
        1: {
          trapName: 'Jurisprudential Relativism',
          whyTempting: 'Dworkin focuses mainly on Anglo-American democracies.',
          refutation: 'Dworkin defends interpretivism as the general account of legal practice, using "flexible" interpretive concepts to diagnose wicked systems rather than conceding exclusive positivism.',
        },
        3: {
          trapName: 'Linguistic Absurdity',
          whyTempting: 'Language plays a role in semantic sting discussions.',
          refutation: 'Interpretive legitimacy turns on political morality, never natural language.',
        },
      },
    },
  ],
};

export default suite;
