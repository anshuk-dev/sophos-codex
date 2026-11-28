import type {
  CoreConcept,
  LexiconEntry,
  SubfieldOverview,
} from '../../../types/philosophy.ts';

export const SF = {
  metaethics: 'Metaethics & Moral Semantics',
  consequentialism: 'Consequentialism & Normative Structure',
  deontology: 'Deontology, Contractualism & Care Ethics',
  virtue: 'Virtue Ethics & Global Moral Traditions',
  psychology: 'Moral Psychology, Akrasia & Practical Reason',
  luck: 'Moral Luck, Responsibility & Desert',
  population: 'Population Ethics, Future Generations & Moral Status',
} as const;

export const addedPrimarySources: string[] = [
  'Aristotle, Eudemian Ethics & Politics Book I',
  'Plato, Protagoras (352b–358d) & Gorgias (466a–527e)',
  'Cicero, De Officiis (44 BCE) & Diogenes Laertius, Lives VII (Stoic Ethics)',
  'Mengzi (Mencius), Mengzi (esp. 2A6 Four Sprouts & 6A); Xunzi, Ch. 23 ("Human Nature Is Bad")',
  'Zhuangzi, Inner Chapters (esp. Ch. 2 Qiwulun & Ch. 3 Yangshengzhu)',
  'Thomas Aquinas, Summa Theologiae Ia-IIae q. 94 & IIa-IIae q. 64 art. 7 (Double Effect)',
  'Thomas Hobbes, Leviathan (1651, Ch. 13–15); David Gauthier, Morals by Agreement (1986)',
  'Philippa Foot, "The Problem of Abortion and the Doctrine of the Double Effect" (1967) & Natural Goodness (2001)',
  'Bernard Williams, "A Critique of Utilitarianism" (1973), Moral Luck (1981), Ethics and the Limits of Philosophy (1985)',
  'Thomas Nagel, "Moral Luck" in Mortal Questions (1979)',
  'P. F. Strawson, "Freedom and Resentment" (1962); Harry Frankfurt, "Freedom of the Will and the Concept of a Person" (1971)',
  'Carol Gilligan, In a Different Voice (1982); Nel Noddings, Caring (1984); Virginia Held, The Ethics of Care (2006)',
  'Simon Blackburn, Spreading the Word (1984) & Ruling Passions (1998); Allan Gibbard, Wise Choices, Apt Feelings (1990) & Thinking How to Live (2003)',
  'Michael Smith, The Moral Problem (1994); Jonathan Dancy, Ethics Without Principles (2004)',
  'David Enoch, Taking Morality Seriously (2011); Sharon Street, "A Darwinian Dilemma for Realist Theories of Value" (2006)',
  'Gustaf Arrhenius, Population Ethics (2000/forthcoming); William MacAskill, Moral Uncertainty (2020)',
];

export const subfields: SubfieldOverview[] = [
  {
    id: 'metaethics-semantics',
    name: SF.metaethics,
    summary:
      'Investigates the metaphysical status of moral properties, the semantics of normative language, moral epistemology, and whether moral truths are mind-independent or constructed.',
    coreTension:
      'Moral discourse presents itself as truth-apt and objectively authoritative, yet objective normative facts seem difficult to reconcile with empirical naturalism and evolutionary explanation.',
    whyOftenOverlooked:
      'Novices frequently confuse first-order normative relativism or tolerance with metaethical anti-realism, or lump cognitivist Error Theory together with non-cognitivist Expressivism.',
  },
  {
    id: 'consequentialism-structure',
    name: SF.consequentialism,
    summary:
      'Examines how outcomes determine rightness, refinements from act to rule/scalar/satisficing frameworks, agent-centered constraints (doing vs. allowing, double effect), and decision-making under normative uncertainty.',
    coreTension:
      'Impersonal maximization clashes with personal integrity, special obligations, and structural prohibitions against using innocent people as causal means.',
    whyOftenOverlooked:
      'Learners reduce consequentialism to crude Benthamite act-hedonism, missing ideal-code rule consequentialism, consequentializing, and formal intertheoretic uncertainty puzzles.',
  },
  {
    id: 'deontology-contractualism-care',
    name: SF.deontology,
    summary:
      'Analyzes duty-based constraints, Kantian autonomy and the Fact of Reason, Rossian intuitionist pluralism, Dancyan particularism, contractualist mutual justification, and relational care ethics.',
    coreTension:
      'Universalizable impartial rules struggle both with genuine tragic conflicts between duties and with the embodied, partial demands of dependency and interpersonal care.',
    whyOftenOverlooked:
      'Kantian rigorism often overshadows Rossian pluralism, Dancy’s holism of reasons, and the sharp divide between Hobbesian bargaining contractarianism and Scanlonian contractualism.',
  },
  {
    id: 'virtue-global-traditions',
    name: SF.virtue,
    summary:
      'Compares neo-Aristotelian character ethics and empirical situationist critiques with Stoic oikeiōsis, Confucian ren/li, Daoist spontaneity, Buddhist bodhicitta, Hindu svadharma, and Ubuntu.',
    coreTension:
      'Can character traits provide action-guidance without collapsing into rule-following or circularity, and do psychological experiments show stable virtues do not exist?',
    whyOftenOverlooked:
      'Anglophone curricula often treat virtue ethics purely through Aristotle while omitting Śāntideva’s self-other equalization, Mencian moral sprouts, and Stoic cosmopolitanism.',
  },
  {
    id: 'moral-psychology-akrasia',
    name: SF.psychology,
    summary:
      'Studies practical reasoning, weakness of will (akrasia), hierarchical volitions, motivational vs. reasons internalism, and empirical dual-process findings in moral judgment.',
    coreTension:
      'How can a rational agent lucidly judge X better than Y and still intentionally choose Y, and can belief alone motivate without an antecedent Humean desire?',
    whyOftenOverlooked:
      'Judgment/motivational internalism is routinely conflated with Bernard Williams’s reasons internalism, and Socratic denial of akrasia is misread as sheer stubbornness.',
  },
  {
    id: 'moral-luck-responsibility',
    name: SF.luck,
    summary:
      'Explores moral luck, Strawsonian reactive attitudes, Frankfurt counterexamples against alternate possibilities, manipulation arguments, culpable ignorance, and standing to blame.',
    coreTension:
      'Kantian intuition insists morality must be immune to luck, yet nearly every aspect of our agency, character, circumstances, and outcomes is shaped by factors beyond our control.',
    whyOftenOverlooked:
      'Standard free-will discussions isolate metaphysics from the interpersonal reactive attitudes and epistemic/standing conditions that govern actual praise and blame.',
  },
  {
    id: 'population-moral-status',
    name: SF.population,
    summary:
      'Addresses variable-population paradoxes (Repugnant Conclusion, Non-Identity, Procreative Asymmetry, Arrhenius theorems), non-human animal moral patienthood, and intergenerational climate justice.',
    coreTension:
      'Every seemingly indisputable axiom about adding happy lives, avoiding misery, and preserving equality proves mathematically incompatible with the others.',
    whyOftenOverlooked:
      'Traditional normative theories assume a fixed set of already-existing moral patients, leaving them unequipped when policy changes who comes into existence.',
  },
];

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Aretē',
    transliteration: 'ἀρετή',
    tradition: 'Ancient Greek (Plato, Aristotle)',
    meaning:
      'Excellence or virtue: the trait enabling a thing or human soul to perform its characteristic function (ergon) reliably and well, spanning virtues of character and intellect.',
    source: 'Aristotle, Nicomachean Ethics I.13 & II.1–6',
    contrastTerm: 'Kakia (vice) or Enkrateia (mere continence against conflicted desire)',
    teachingCue:
      'Translate aretē first as "excellence of function" (even a knife has aretē), then show how human moral virtues unite right reason and educated desire.',
  },
  {
    term: 'Enkrateia',
    transliteration: 'ἐγκράτεια',
    tradition: 'Ancient Greek (Aristotle)',
    meaning:
      'Continence or self-mastery: holding firm to rational choice despite experiencing rebellious non-rational appetites, unlike full virtue where desire harmonizes with reason.',
    source: 'Aristotle, Nicomachean Ethics VII.1–2 & VII.9',
    contrastTerm: 'Sōphrosynē (full temperance, where base appetites no longer rebel) & Akrasia (incontinence)',
    teachingCue:
      'Ask students who acts better: someone white-knuckling a diet vs. someone who genuinely delights in healthy food. Aristotle awards full virtue only to the latter.',
  },
  {
    term: 'Oikeiōsis',
    transliteration: 'οἰκείωσις',
    tradition: 'Stoic Ethics (Hierocles, Cicero)',
    meaning:
      'Appropriation or familiarization: the natural developmental process whereby care extends from self-preservation to family, fellow citizens, and ultimately all rational humanity.',
    source: 'Cicero, De Finibus III.16–21; Hierocles (in Stobaeus)',
    contrastTerm: 'Allotriōsis (alienation / treating others as morally foreign)',
    teachingCue:
      'Draw Hierocles’s concentric circles on the board: moral maturity is pulling the outer circles inward until strangers are addressed as brothers and sisters.',
  },
  {
    term: 'Kalon',
    transliteration: 'τὸ καλόν',
    tradition: 'Ancient Greek (Plato, Aristotle, Stoics)',
    meaning:
      'The noble, fine, or morally beautiful: what is choiceworthy and praiseworthy for its own sake rather than merely advantageous (sympheron) or pleasant (hēdy).',
    source: 'Aristotle, Nicomachean Ethics III.7 (1115b12) & IX.8',
    contrastTerm: 'To Sympheron (the merely expedient or instrumentally useful)',
    teachingCue:
      'Point out that Greek links moral nobility and aesthetic beauty in one word—courageous sacrifice is done "for the sake of the fine" (tou kalou heneka).',
  },
  {
    term: 'Ren',
    transliteration: '仁',
    tradition: 'Classical Confucianism (Analects, Mengzi)',
    meaning:
      'Humaneness, authoritative benevolence, or co-humanity: the highest Confucian relational virtue cultivated through filial care and ritual propriety.',
    source: 'Analects 4.1–7, 12.1–2, 12.22; Mengzi 7B16',
    contrastTerm: 'Li (禮, ritual propriety / social forms that structure and express ren)',
    teachingCue:
      'Show the Chinese character 仁 (person + two): virtue is irreducibly relational—you cannot become humanely ren in isolation from others.',
  },
  {
    term: 'Li',
    transliteration: '禮',
    tradition: 'Classical Confucianism (Analects, Xunzi)',
    meaning:
      'Ritual propriety, sacred and social ceremony, and cultivated normative manners that discipline raw desire and embody respect across hierarchical and familial roles.',
    source: 'Analects 3.3, 12.1; Xunzi, Ch. 19 ("Discourse on Ritual")',
    contrastTerm: 'Fa (法, coercive Legalist penal law) & Xing (性, untutored natural impulse in Xunzi)',
    teachingCue:
      'Analects 2.3 contrasts ruling by fa (punishments make people evade shame) with guiding by li (ritual cultivates internal conscience and harmony).',
  },
  {
    term: 'Svadharma',
    transliteration: 'स्वधर्म',
    tradition: 'Indian Moral Philosophy (Bhagavad Gītā, Dharmaśāstra)',
    meaning:
      'One’s own station-specific and nature-grounded moral duty, contrasted with imitating another person’s social or spiritual vocation.',
    source: 'Bhagavad Gītā 3.35 & 18.47',
    contrastTerm: 'Paradharma (another person’s duty) & Sādhāraṇa-dharma (universal duties like ahiṃsā/truthfulness)',
    teachingCue:
      'Contrast Kantian one-size-fits-all universalizability with svadharma: duty is contextually anchored in role and aptitude, yet performed without egoistic attachment.',
  },
  {
    term: 'Lokasaṅgraha',
    transliteration: 'लोकसंग्रह',
    tradition: 'Indian Moral Philosophy (Bhagavad Gītā)',
    meaning:
      'The holding-together or welfare and moral cohesion of the world-order; the non-egoistic motive left intact when personal craving for fruits is renounced.',
    source: 'Bhagavad Gītā 3.20 & 3.25',
    contrastTerm: 'Phalāsaṅga (selfish attachment to personal rewards of action)',
    teachingCue:
      'Answering "if you abandon desire for outcomes, why act at all?": Krishna names lokasaṅgraha—acting to sustain cosmic and social flourishing.',
  },
  {
    term: 'Bodhicitta & Karuṇā',
    transliteration: 'बोधिचित्त / करुणा',
    tradition: 'Mahāyāna Buddhist Ethics (Śāntideva)',
    meaning:
      'The awakened aspiration to attain enlightenment for the sake of liberating all sentient beings (bodhicitta), powered by active compassion (karuṇā) dissolving ego-boundaries.',
    source: 'Śāntideva, Bodhicaryāvatāra Ch. 1 & Ch. 8.90–103',
    contrastTerm: 'Ātmamoha / Ahaṅkāra (ego-grasping that treats "my pain" as privileged over "another’s pain")',
    teachingCue:
      'Quote Śāntideva 8.102: "Pain has no owner"—just as my hand relieves pain in my foot though they are different parts, compassion relieves any suffering.',
  },
  {
    term: 'Ahiṃsā',
    transliteration: 'अहिंसा',
    tradition: 'Jain, Buddhist & Yoga Traditions',
    meaning:
      'Non-harm or non-violence in thought, word, and deed across all living beings (including subtle life forms in Jainism), grounded in recognition of shared sentience.',
    source: 'Ācārāṅga Sūtra 1.4; Tattvārtha Sūtra 7.13; Patañjali Yoga Sūtra 2.35',
    contrastTerm: 'Hiṃsā (intentional or negligent violence driven by passions/pramāda)',
    teachingCue:
      'Explain why Jain ethics links ahiṃsā directly to carelessness (pramāda): even unintended harm born of heedlessness binds karmic residue.',
  },
  {
    term: 'Autonomie vs. Heteronomie',
    transliteration: 'Autonomie / Heteronomie',
    tradition: 'Kantian Ethics',
    meaning:
      'Autonomy is the will’s property of being a law to itself through pure practical reason; heteronomy occurs whenever the will obeys external objects, inclinations, fear, or even divine command.',
    source: 'Kant, Groundwork II (Ak. 4:440–444)',
    contrastTerm: 'Willkür (empirical faculty of choice) when captured by sensible inclination',
    teachingCue:
      'Surprise students: for Kant, obeying God out of fear of punishment or hope of heaven is heteronomous, not moral autonomy!',
  },
  {
    term: 'Faktum der Vernunft',
    transliteration: 'Faktum der Vernunft',
    tradition: 'Kantian Practical Reason',
    meaning:
      'The "Fact of Reason": our immediate, non-deducible conscious awareness of the binding authority of the moral law, from which Kant infers freedom as its ratio essendi.',
    source: 'Kant, Critique of Practical Reason (1788, Ak. 5:4n, 5:31)',
    contrastTerm: 'Theoretical deduction from non-moral premises (attempted in Groundwork III)',
    teachingCue:
      'Distinguish ratio cognoscendi (moral law reveals freedom to us) from ratio essendi (freedom is the ontological condition making moral law possible).',
  },
  {
    term: 'Prima Facie Duty',
    transliteration: 'prima facie',
    tradition: 'British Intuitionism (W. D. Ross)',
    meaning:
      'A conditional, self-evident moral feature (fidelity, reparation, gratitude, justice, beneficence, self-improvement, non-maleficence) that genuinely counts for/against an act unless overridden.',
    source: 'W. D. Ross, The Right and the Good (1930, Ch. 2)',
    contrastTerm: 'Duty Proper / Sans Phrase (actual all-things-considered obligation in the concrete case)',
    teachingCue:
      'Warn against reading "prima facie" as "merely apparent": a broken promise overridden by saving a life leaves moral residue (remorse/reparation).',
  },
  {
    term: 'Cognitivism (Moral)',
    tradition: 'Analytic Metaethics',
    meaning:
      'The semantic/psychological thesis that moral utterances express truth-apt beliefs purporting to represent moral facts (shared by both moral realists and error theorists).',
    source: 'J. L. Mackie (1977); Mark van Roojen, Metaethics (2015)',
    contrastTerm: 'Non-Cognitivism / Expressivism (moral claims express non-truth-apt desires, plans, or attitudes)',
    teachingCue:
      'Draw a 2x2 grid: Cognitivism splits into Realism (some positive moral claims are true) and Error Theory (all are false); Non-Cognitivism sits outside truth-apt belief.',
  },
  {
    term: 'Quasi-Realism',
    tradition: 'Contemporary Expressivism (Simon Blackburn)',
    meaning:
      'The expressivist project that begins from anti-realist metaphysics (no mind-independent moral properties) yet earns the right to realist-sounding talk of moral truth, objectivity, and error.',
    source: 'Simon Blackburn, Spreading the Word (1984) & Essays in Quasi-Realism (1993)',
    contrastTerm: 'Robust Non-Naturalist Realism (Enoch) & Eliminative Error Theory (Mackie)',
    teachingCue:
      'Show the "creeping minimalism" irony: if quasi-realism mimics every realist sentence, how do we still tell it apart from quietist realism?',
  },
  {
    term: 'Thick Ethical Concept',
    tradition: 'Metaethics (Bernard Williams, Philippa Foot)',
    meaning:
      'An evaluative concept (cruel, courageous, chaste, brutal, generous) that simultaneously conveys rich descriptive content and evaluative guidance in a world-guided way.',
    source: 'Bernard Williams, Ethics and the Limits of Philosophy (1985, Ch. 8)',
    contrastTerm: 'Thin Ethical Concept (good, right, ought, bad — maximal evaluation, minimal descriptive constraint)',
    teachingCue:
      'Ask: can a non-cognitivist "disentangle" cruelty into neutral facts + "boo!"? Williams argues the evaluation shapes which natural features even count as similar.',
  },
  {
    term: 'Reactive Attitudes',
    tradition: 'Moral Responsibility (P. F. Strawson)',
    meaning:
      'Interpersonal participant emotions—resentment, indignation, gratitude, guilt, forgiveness—that constitute holding one another morally responsible inside ordinary human relationships.',
    source: 'P. F. Strawson, "Freedom and Resentment" (Proceedings of the British Academy, 1962)',
    contrastTerm: 'Objective Attitude (treating someone purely as an object of management, therapy, or clinical prediction)',
    teachingCue:
      'Strawson flips the free-will debate: responsibility isn’t inferred from libertarian metaphysics; it lives inside our unavoidable interpersonal attitudes.',
  },
  {
    term: 'Supererogation',
    tradition: 'Normative Ethics (J. O. Urmson)',
    meaning:
      'Actions beyond the call of duty—morally praiseworthy and heroic or saintly to perform, yet permissible to omit without blame or wrongdoing.',
    source: 'J. O. Urmson, "Saints and Heroes" (1958); David Heyd, Supererogation (1982)',
    contrastTerm: 'Obligation (strict duty) & Suberogatory (morally bad yet permissible)',
    teachingCue:
      'Classic puzzle: if act utilitarianism requires always maximizing the good, can any act ever go "beyond" what utilitarianism already demands?',
  },
  {
    term: 'Non-Identity Problem',
    tradition: 'Population & Future-Generations Ethics (Derek Parfit)',
    meaning:
      'The paradox that choices altering timing or partners of conception bring different future individuals into existence, making a bleak choice worse for no specific person whose life remains worth living.',
    source: 'Derek Parfit, Reasons and Persons (1984, Ch. 16)',
    contrastTerm: 'Same-Person / Same-Number Choices (where an identifiable victim is directly harmed)',
    teachingCue:
      'Sketch the 14-Year-Old Girl or Depletion case: changing the policy doesn’t cure *that* child’s hardship—it prevents *that* child from ever being born.',
  },
  {
    term: 'Ubuntu (Umuntu ngumuntu ngabantu)',
    tradition: 'Sub-Saharan African Moral Philosophy (Thaddeus Metz, Mogobe Ramose)',
    meaning:
      'Relational personhood and moral harmony: "a person is a person through other persons," grounding moral status and obligation in capacity for communal identity and solidarity.',
    source: 'Mogobe Ramose, African Philosophy through Ubuntu (1999); Thaddeus Metz (2007)',
    contrastTerm: 'Atomistic Individualism (grounding moral status solely in isolated internal rational capacity)',
    teachingCue:
      'Distinguish Desmond Tutu’s practical motto from Thaddeus Metz’s analytic reconstruction: harmony combines shared identity ("we") with active goodwill.',
  },
];

export const addedConcepts: CoreConcept[] = [
  // 1. METAETHICS & MORAL SEMANTICS
  {
    id: 'eth-is-ought-hume',
    name: 'Hume’s Guillotine & Motivational Anti-Rationalism',
    tier: 'Basic',
    subfield: SF.metaethics,
    definition:
      'Two twin Humean theses: logically, no normative "ought" can be deduced strictly from non-normative "is" premises; psychologically, reason alone is "the slave of the passions" and cannot motivate action without desire.',
    intuitiveAnalogy:
      'You cannot pull a prescription rabbit out of a purely descriptive top hat—nor can a GPS map (belief) ever press the gas pedal without an engine destination (desire).',
    mechanism:
      'In Treatise II.III.3, Hume argues reason only discovers relations of ideas or matters of fact, which are representationally inert; in III.I.1, he challenges moralists to justify the sudden shift from "is" to "ought."',
    nuanceAndEdgeCases:
      'Arthur Prior (1960) showed trivial disjunctive tricks ("Tea-drinking is common; therefore either tea-drinking is common or all New Zealanders ought to be shot") evade purely syntactic bans, requiring substance-sensitive formulations of the autonomy of ethics.',
    argueAndTeachPlaybook:
      'Concede Hume’s logic while blocking his anti-realism: non-naturalists say you need at least one fundamental normative premise, not that normative premises are impossible.',
    linkedConceptIds: ['moore-open-question', 'eth-cognitivism-expressivism', 'eth-smith-moral-problem'],
    linkedSuiteIds: ['logic', 'epistemology'],
    primarySource: 'David Hume, A Treatise of Human Nature (1739–40, II.III.3 & III.I.1)',
    recallAnchor: 'No "ought" from bare "is"; reason maps facts, passion supplies motivational push.',
  },
  {
    id: 'eth-cognitivism-expressivism',
    name: 'Expressivism, Quasi-Realism & Norm-Expressivism',
    tier: 'Intermediate',
    subfield: SF.metaethics,
    definition:
      'Sophisticated non-cognitivist theories holding that moral statements express non-belief motivational states (boo/hurrah, endorsed norms, or contingency plans) while attempting to capture moral logic and truth-talk.',
    intuitiveAnalogy:
      'If Ayer’s emotivism is shouting "Boo!", Blackburn’s quasi-realism builds an entire courtroom grammar around cheering and booing, and Gibbard’s expressivism treats ethics as adopting hyperplans for how to live.',
    mechanism:
      'Gibbard (2003) models normative judgments as ruling out combinations of fact-beliefs and action-plans ("hyperstates"), letting conditionals like "If A is wrong, B is wrong" constrain coherent planning and explain modus ponens.',
    nuanceAndEdgeCases:
      'Even sophisticated expressivists struggle with the "Negation Problem" (distinguishing "not thinking X is wrong" from "thinking X is not wrong") and with explaining embedded truth-conditions without collapsing into deflationary realism.',
    argueAndTeachPlaybook:
      'Use the Frege-Geach test in seminar: force any expressivist to translate "I wonder whether euthanasia is wrong" or "If lying is wrong, then X is wrong" without covertly asserting disapproval.',
    linkedConceptIds: ['frege-geach-problem', 'mackie-queerness', 'eth-moral-supervenience'],
    linkedSuiteIds: ['logic', 'recent-philosophy'],
    primarySource: 'Simon Blackburn, Spreading the Word (1984); Allan Gibbard, Thinking How to Live (2003)',
    recallAnchor: 'Ayer (cheers/boos) -> Hare (universal commands) -> Blackburn (quasi-realism) -> Gibbard (plan-states).',
  },
  {
    id: 'eth-cornell-naturalism',
    name: 'Cornell Synthetic Moral Naturalism',
    tier: 'Advanced',
    subfield: SF.metaethics,
    definition:
      'The realist view (Boyd, Brink, Sturgeon) that moral properties are complex, causally efficacious natural properties (e.g., homeostatic clusters of human flourishing) discovered a posteriori rather than via analytic synonymy.',
    intuitiveAnalogy:
      'Just as chemists discovered "water = H2O" empirically even though "Is water H2O?" sounded open before modern chemistry, moral terms rigidly track real natural kinds despite failing Moore’s synonymy test.',
    mechanism:
      'Richard Boyd models moral goodness as a homeostatic property cluster (needs, well-being, cooperation) causally regulating our moral vocabulary; Nicholas Sturgeon argues moral facts (like Hitler’s depravity) pass Harman’s explanatory test.',
    nuanceAndEdgeCases:
      'Critics note that "water = H2O" is accepted because physical science already fixes H2O’s causal profile, whereas two rival moral theories can agree on every empirical natural fact and still disagree over which natural cluster counts as "right."',
    argueAndTeachPlaybook:
      'Defend Cornell realism via Sturgeon’s counterfactual test ("Would Hitler have done the same if he hadn’t been depraved?"), then pivot to Moral Twin Earth to show where its causal semantics breaks.',
    linkedConceptIds: ['moore-open-question', 'eth-moral-twin-earth', 'eth-darwinian-debunking'],
    linkedSuiteIds: ['philosophy-of-science', 'recent-philosophy'],
    primarySource: 'Richard Boyd, "How to Be a Moral Realist" (1988); Nicholas Sturgeon, "Moral Explanations" (1985)',
    recallAnchor: 'Moral terms work like "water = H2O": synthetic a posteriori natural kinds, immune to Open Question synonymy.',
  },
  {
    id: 'eth-moral-twin-earth',
    name: 'Moral Twin Earth Argument',
    tier: 'Advanced',
    subfield: SF.metaethics,
    definition:
      'Horgan & Timmons’s semantic counterexample proving that moral terms cannot have their reference fixed purely by causal regulation with natural properties the way natural-kind terms like "water" do.',
    intuitiveAnalogy:
      'Earthlings calling H2O "water" and Twin-Earthlings calling XYZ "water" aren’t disagreeing about chemistry—they mean different liquids. Yet if Twin-Earthlings regulate "right" by duty while Earthlings regulate it by utility, they genuinely disagree about morality.',
    mechanism:
      'Stipulate identical motivational/action-guiding conceptual roles across Earth and Moral Twin Earth while varying the underlying natural causal regulator (utilitarian N_C vs. deontological N_D); genuine disagreement persists, refuting purely causal-reference semantics.',
    nuanceAndEdgeCases:
      'Naturalists like David Brink reply by widening causal reference to functional-role properties or disputing whether two worlds with distinct underlying normative structures can truly keep all practical dispositions identical.',
    argueAndTeachPlaybook:
      'Put Putnam’s Twin Earth and Horgan-Timmons’s Moral Twin Earth side by side: ask why "Is water wet?" is equivocal across planets while "Should we lie to save five?" remains a genuine normative clash.',
    linkedConceptIds: ['eth-cornell-naturalism', 'moore-open-question', 'eth-cognitivism-expressivism'],
    linkedSuiteIds: ['recent-philosophy', 'philosophy-of-mind'],
    primarySource: 'Terence Horgan & Mark Timmons, "Troubles on Moral Twin Earth" (1992)',
    recallAnchor: 'Water vs. XYZ = talking past; Utilitarian Earth vs. Deontic Twin Earth = genuine moral disagreement.',
  },
  {
    id: 'eth-darwinian-debunking',
    name: 'Street’s Darwinian Dilemma & Third-Factor Replies',
    tier: 'Expert',
    subfield: SF.metaethics,
    definition:
      'Sharon Street’s evolutionary debunking challenge showing that if moral truths are mind-independent, natural selection’s saturation of our evaluative dispositions makes moral knowledge an unexplained miracle unless a "third factor" explains convergence.',
    intuitiveAnalogy:
      'Suppose a wind blows darts into a board purely to maximize cardboard stability, totally blind to a distant hidden bullseye—claiming your darts still hit the bullseye requires an implausible cosmic coincidence.',
    mechanism:
      'Street forces realists onto two horns: (1) deny causal tracking between selection and independent moral truth (yielding massive coincidence/skepticism) or (2) claim tracking truth aided fitness (empirically false, as adaptive behavior suffices without mind-independent moral facts).',
    nuanceAndEdgeCases:
      'David Enoch, Erik Wielenberg, and Derek Parfit respond with "Third-Factor" accounts: evolution selects for survival-promoting traits (e.g., caring for children), and survival/pleasure *independently happens* to be good—though Street objects this begs the question by presupposing substantive realist claims.',
    argueAndTeachPlaybook:
      'Clarify that Street’s target is *robust mind-independent* realism (not Humean constructivism, where reflection works inside evolved attitudes) and emphasize why evolutionary psychology alone doesn’t refute mathematics.',
    linkedConceptIds: ['eth-companions-in-guilt', 'eth-constitutivism-schmagency', 'mackie-queerness'],
    linkedSuiteIds: ['epistemology', 'cognitive-science'],
    primarySource: 'Sharon Street, "A Darwinian Dilemma for Realist Theories of Value" (Philosophical Studies, 2006); David Enoch (2011)',
    recallAnchor: 'No tracking -> massive coincidence; Tracking helps fitness -> scientifically redundant; Third-factor -> begs the question?',
  },
  {
    id: 'eth-constitutivism-schmagency',
    name: 'Korsgaardian Constitutivism & Enoch’s Schmagency',
    tier: 'Expert',
    subfield: SF.metaethics,
    definition:
      'Korsgaard’s neo-Kantian attempt to derive binding moral obligations from the constitutive structure of self-conscious agency itself, challenged by David Enoch’s objection that an agent can shrug off being an "agent" altogether.',
    intuitiveAnalogy:
      'Rules of chess bind anyone playing chess, yet a player can always ask "Why play chess instead of schmess?" Similarly, why care about constitutive rules of full reflective agency rather than drifting as a "schmagent"?',
    mechanism:
      'Korsgaard (1996, 2009) argues that to act rather than merely be pushed by impulse, you must unify yourself under a practical identity and universalizable principles—ultimately valuing humanity as such.',
    nuanceAndEdgeCases:
      'Constitutivists (like Luca Ferrero and Korsgaard) counter that agency is "inescapable" unlike chess: even questioning whether to be an agent requires exercising the very deliberative agency whose constitutive standards you are trying to escape.',
    argueAndTeachPlaybook:
      'Stage the live confrontation: Korsgaard says you cannot step outside the courtroom of agency; Enoch asks why practical inescapability generates normative authority rather than mere psychological compulsion.',
    linkedConceptIds: ['kant-categorical-imperative', 'eth-kingdom-of-ends-autonomy', 'eth-companions-in-guilt'],
    linkedSuiteIds: ['political-philosophy', 'recent-philosophy'],
    primarySource: 'Christine Korsgaard, Self-Constitution (2009); David Enoch, "Agency, Shmagency" (Philosophical Review, 2006)',
    recallAnchor: 'Korsgaard: agency is inescapable; Enoch: even inescapable games need a non-constituted reason to play.',
  },
  {
    id: 'eth-moral-supervenience',
    name: 'Moral Supervenience & Explanatory Challenge',
    tier: 'Expert',
    subfield: SF.metaethics,
    definition:
      'The modal ban on two worlds being identical in all non-moral natural facts while differing morally—a universally accepted constraint that Blackburn and McPherson use as an explanatory weapon against non-naturalism.',
    intuitiveAnalogy:
      'If two paintings have identical pigment placements down to the atom, one cannot be graceful while the other is clumsy; yet non-naturalists treat moral properties as wholly distinct from natural facts, making this necessary covariance seem magical.',
    mechanism:
      'Tristram McPherson argues supervenience posits a "brute necessary connection between wholly distinct existences" (violating Hume’s Dictum), whereas expressivists explain it as a pragmatic consistency rule for guides to choice and naturalists explain it via property identity.',
    nuanceAndEdgeCases:
      'Stephanie Leary, Gideon Rosen, and Derek Parfit reply by distinguishing conceptual/metaphysical necessity from normative necessity, or by arguing that non-naturalist "bridge laws" (normative grounding principles) explain why natural facts necessitate moral facts.',
    argueAndTeachPlaybook:
      'Always separate *local* supervenience (two identical acts) from *global* supervenience (two identical worlds—needed if holistic context matters) and remind students that Blackburn uses supervenience *for* anti-realism.',
    linkedConceptIds: ['eth-cognitivism-expressivism', 'eth-companions-in-guilt', 'mackie-queerness'],
    linkedSuiteIds: ['metaphysics', 'logic'],
    primarySource: 'Simon Blackburn, "Supervenience Revisited" (1985); Tristram McPherson, "Ethical Non-Naturalism and the Metaphysics of Supervenience" (2012)',
    recallAnchor: 'No moral difference without natural difference—easy for naturalism/expressivism, a brute-necessity puzzle for non-naturalism.',
  },
  {
    id: 'eth-thick-thin-concepts',
    name: 'Thick vs. Thin Ethical Concepts',
    tier: 'Intermediate',
    subfield: SF.metaethics,
    definition:
      'Bernard Williams’s distinction between descriptive-rich, world-guided thick concepts (cruel, courageous, treacherous, pious) and minimally descriptive thin concepts (good, right, ought).',
    intuitiveAnalogy:
      '"Good" is an all-purpose stamp of approval; "cruel" tells you specifically *what kind of act* is happening (inflicting pointless suffering) while simultaneously condemning it.',
    mechanism:
      'Williams argues thick concepts are "action-guiding" yet "world-guided," challenging the sharp fact/value split: an outsider who refuses the evaluative point of "blasphemous" or "courageous" cannot even predict how speakers extend the concept to new cases ("shapelessness").',
    nuanceAndEdgeCases:
      'Pekka Väyrynen distinguishes "semantic" vs. "pragmatic" entanglement, arguing that evaluation in thick terms may be pragmatically presupposed rather than hardwired into literal truth-conditions.',
    argueAndTeachPlaybook:
      'Have students try defining "courageous" purely neutrally without using evaluative notions like "worthwhile risk" vs. "foolish dare"—they quickly discover McDowell’s "shapelessness thesis."',
    linkedConceptIds: ['eth-is-ought-hume', 'eth-moral-particularism', 'eth-cognitivism-expressivism'],
    linkedSuiteIds: ['aesthetics', 'epistemology'],
    primarySource: 'Bernard Williams, Ethics and the Limits of Philosophy (1985, Ch. 8); Pekka Väyrynen, The Lewd, the Rude and the Nasty (2013)',
    recallAnchor: 'Thin = high abstraction (good/right); Thick = world-guided + action-guiding (cruel/brave), resisting fact-value disentanglement.',
  },
  {
    id: 'eth-moral-fictionalism',
    name: 'Moral Fictionalism (Hermeneutic vs. Revolutionary)',
    tier: 'Advanced',
    subfield: SF.metaethics,
    definition:
      'The metaethical position accepting Error Theory (literal moral claims are false) while advocating that we treat morality as a useful, emotionally stabilizing fiction rather than abolishing moral talk.',
    intuitiveAnalogy:
      'Adults don’t literally believe Santa checks naughty lists, yet a theater company uses fictional conventions to coordinate behavior; revolutionary fictionalists propose keeping moral talk as a deliberate make-believe discipline against weakness of will.',
    mechanism:
      'Mark Kalderon proposes *hermeneutic* fictionalism (ordinary speakers already only "quasi-assert" moral sentences without literal belief); Richard Joyce proposes *revolutionary* fictionalism (moral claims are false beliefs, so we should replace belief with make-believe to reinforce self-control and cooperation).',
    nuanceAndEdgeCases:
      'Critics object that once agents remind themselves in crises that "torturing innocents isn’t *really* wrong, it’s just a useful make-believe," fictionalist resolve collapses precisely when temptation is strongest.',
    argueAndTeachPlaybook:
      'Compare Mackie’s three post-error-theory options: Abolitionism (Richard Garner: drop moral talk), Conservationism (Jonas Olson: keep false beliefs practically), and Fictionalism (Joyce: make-believe without falsehood-endorsement).',
    linkedConceptIds: ['mackie-queerness', 'eth-cognitivism-expressivism', 'eth-companions-in-guilt'],
    linkedSuiteIds: ['aesthetics', 'recent-philosophy'],
    primarySource: 'Richard Joyce, The Myth of Morality (2001); Mark Eli Kalderon, Moral Fictionalism (2005)',
    recallAnchor: 'Hermeneutic = we already only pretend; Revolutionary = morality is false, so strategically adopt it as useful fiction.',
  },
  {
    id: 'eth-companions-in-guilt',
    name: 'Companions in Guilt & Quietist Realism',
    tier: 'Expert',
    subfield: SF.metaethics,
    definition:
      'The realist counterstrategy arguing that Mackie’s queerness and Street’s debunking apply equally to *epistemic* norms ("you ought to believe on sufficient evidence"), creating self-defeating skepticism unless irreducible normativity is accepted.',
    intuitiveAnalogy:
      'If Mackie burns down the house of categorical reasons because it looks metaphysically "queer," he burns down his own epistemic credentials for arguing that we *ought* to reject moral realism.',
    mechanism:
      'Terence Cuneo ("The Normative Web") contends epistemic and moral facts stand or fall together as irreducibly normative reasons; Derek Parfit (2011) defends "non-metaphysical" (quietist) cognitivism where normative truths exist without floating in a ghostly platonic realm.',
    nuanceAndEdgeCases:
      'Christopher Cowie and error theorists object that epistemic norms might be merely *instrumental* (conditional on wanting true beliefs), breaking the parity with unconditional categorical moral duties.',
    argueAndTeachPlaybook:
      'Force any error theorist to answer: "Do we have a categorical epistemic reason to follow the evidence?" If yes, queerness fails; if no, why should anyone accept their argument for Error Theory?',
    linkedConceptIds: ['mackie-queerness', 'eth-darwinian-debunking', 'eth-moral-supervenience'],
    linkedSuiteIds: ['epistemology', 'metaphysics'],
    primarySource: 'Terence Cuneo, The Normative Web (2007); Derek Parfit, On What Matters Vol. II (2011)',
    recallAnchor: 'Moral and epistemic reasons share one normative boat: sink categorical oughts, and rational argument sinks too.',
  },

  // 2. CONSEQUENTIALISM & NORMATIVE STRUCTURE
  {
    id: 'eth-act-rule-collapse',
    name: 'Act vs. Rule Consequentialism & Smart’s Collapse',
    tier: 'Basic',
    subfield: SF.consequentialism,
    definition:
      'Act consequentialism judges each act by its own expected consequences; Rule consequentialism judges acts by the code whose general internalization maximizes utility—sparking J. J. C. Smart’s charge that rule utilitarianism collapses into act utilitarianism or irrational "rule-worship."',
    intuitiveAnalogy:
      'Why stick to "Never walk on the grass" when nobody else is watching and crossing saves an urgent errand? If exceptions maximize good, adding an exception clause turns the rule back into Act Utilitarianism.',
    mechanism:
      'Brad Hooker defends non-collapsing Rule Consequentialism by evaluating codes via *cost of internalization* and *general acceptance* (not universal compliance): a complex code stuffed with act-utilitarian exceptions would be too cognitively costly to teach or trust.',
    nuanceAndEdgeCases:
      'Even Hooker’s ideal-code view faces the "partial compliance" dilemma: what should you do when following the ideal code in an unjust world produces disaster because almost no one else has internalized it?',
    argueAndTeachPlaybook:
      'Never present Rule Utilitarianism as simplistic "follow helpful rules"—explain why *ideal-code acceptance* differs from *act-level rule-of-thumb* and how Hooker blocks extensional collapse.',
    linkedConceptIds: ['eth-satisficing-scalar', 'eth-demandingness-prerogative', 'eth-consequentializing'],
    linkedSuiteIds: ['political-philosophy', 'ai-ethics'],
    primarySource: 'J. J. C. Smart, "Extreme and Restricted Utilitarianism" (1956); Brad Hooker, Ideal Code, Real World (2000)',
    recallAnchor: 'Smart’s Dilemma: either add exceptions until Rule = Act, or obey harmful rules ("rule-worship").',
  },
  {
    id: 'eth-satisficing-scalar',
    name: 'Satisficing & Scalar Consequentialism',
    tier: 'Intermediate',
    subfield: SF.consequentialism,
    definition:
      'Two radical departures from maximizing act consequentialism: Michael Slote’s Satisficing accepts "good enough" outcomes below the maximum, while Alastair Norcross’s Scalar Consequentialism eliminates binary right/wrong altogether in favor of degrees of better/worse.',
    intuitiveAnalogy:
      'Satisficing is accepting a good sandwich when finding the single best sandwich in town wastes the afternoon; Scalar Consequentialism treats morality like temperature—acts are simply warmer or colder (better or worse), with no magic boiling threshold called "obligatory."',
    mechanism:
      'Slote invokes Herbert Simon’s bounded-rationality satisficing to preserve personal moderation; Norcross rejects the arbitrary cutoff separating a tiny shortfall from perfection as wrongdoing.',
    nuanceAndEdgeCases:
      'Tim Mulgan and Ben Bradley deliver devastating objections to Satisficing: why is it permissible to bring about gratuitously *less* good (inflicting avoidable harm) when producing the better outcome costs you zero extra effort?',
    argueAndTeachPlaybook:
      'Use the "gratuitous lesser-good" test against Slote: if I can save 100 people or 99 people with identical ease, satisficing struggles to explain why saving 99 isn’t wrong.',
    linkedConceptIds: ['eth-act-rule-collapse', 'eth-demandingness-prerogative', 'eth-consequentializing'],
    linkedSuiteIds: ['axiology', 'applied-philosophy'],
    primarySource: 'Michael Slote, Common-Sense Morality and Consequentialism (1985); Alastair Norcross, "Reasons Without Demands" (2006)',
    recallAnchor: 'Satisficing: good enough suffices; Scalar: drop "right/wrong" binary, rank acts continuously from better to worse.',
  },
  {
    id: 'eth-demandingness-prerogative',
    name: 'Demandingness, Alienation & Agent-Centered Prerogatives',
    tier: 'Intermediate',
    subfield: SF.consequentialism,
    definition:
      'The objection (Williams, Scheffler) that impartial maximization reduces moral agents to mere utility-conduits alienated from personal ground projects, motivating Samuel Scheffler’s agent-centered prerogative to weight personal costs disproportionately.',
    intuitiveAnalogy:
      'If every dollar spent on a concert ticket or birthday dinner could save a stranger’s life, maximization turns your deepest loves and commitments into moral embezzlement.',
    mechanism:
      'In Bernard Williams’s "Jim and the Indians" and integrity critique, utilitarianism demands you treat your own agency as a mere causal node in an impersonal ledger; Scheffler’s hybrid model lets agents give greater weight to their own interests without granting agent-centered *constraints* against harming.',
    nuanceAndEdgeCases:
      'Peter Singer counters that extreme demandingness reflects real-world global poverty rather than a defect in moral theory; Liam Murphy proposes a Collective Principle of Beneficence capping an individual’s duty at her fair share under full compliance.',
    argueAndTeachPlaybook:
      'Distinguish Scheffler’s *agent-centered prerogatives* (permission to favor oneself/loved ones) from *agent-centered restrictions* (prohibition against killing 1 to save 5)—Scheffler finds prerogatives easier to justify than constraints!',
    linkedConceptIds: ['eth-act-rule-collapse', 'eth-doing-vs-allowing', 'eth-williams-internal-reasons'],
    linkedSuiteIds: ['applied-philosophy', 'political-philosophy'],
    primarySource: 'Bernard Williams, "A Critique of Utilitarianism" (1973); Samuel Scheffler, The Rejection of Consequentialism (1982); Liam Murphy (2000)',
    recallAnchor: 'Williams: integrity & ground projects; Scheffler: prerogatives allow partiality without deontological side-constraints.',
  },
  {
    id: 'eth-double-effect-closeness',
    name: 'Doctrine of Double Effect & The Closeness Problem',
    tier: 'Intermediate',
    subfield: SF.consequentialism,
    definition:
      'Aquinas and Philippa Foot’s principle permitting an act with a serious foreseen bad effect iff the act itself is good/neutral, the bad effect is neither the end nor the causal *means* to the good effect, and proportionality holds—threatened by the Closeness Problem.',
    intuitiveAnalogy:
      'Strategic bomber bombs a munitions factory knowing civilians nearby will die (foreseen side effect); terror bomber bombs civilians to induce surrender (intended means). Yet what about a cave explorer blowing up a trapped comrade blocking the exit?',
    mechanism:
      'DDE distinguishes *intent* (causal/practical means aimed at) from *foresight* (unintended collateral side effect). Foot’s "closeness problem" asks how tightly linked two descriptions can be: if I only intend to "clear the cave exit by blowing you to pieces," can I pretend your death is "merely foreseen"?',
    nuanceAndEdgeCases:
      'Warren Quinn reformulated DDE around treating victims’ *involvement* as an intentional object ("direct" vs. "indirect" agency), while T. M. Scanlon later rejected intention-based permissibility in favor of objective justificatory principles.',
    argueAndTeachPlaybook:
      'Test students with Foot’s Craniotomy case vs. Hysterectomy case: in both a fetus dies to save a mother, yet craniotomy requires crushing the skull *as the causal route* to extraction.',
    linkedConceptIds: ['eth-doing-vs-allowing', 'kant-categorical-imperative', 'scanlon-contractualism'],
    linkedSuiteIds: ['applied-philosophy', 'philosophy-of-mind'],
    primarySource: 'Thomas Aquinas, Summa Theologiae IIa-IIae q. 64 a. 7; Philippa Foot (1967); Warren Quinn (1989)',
    recallAnchor: 'Harm as causal means = forbidden; harm as proportionate foreseen side effect = permissible—unless Closeness collapses the line.',
  },
  {
    id: 'eth-doing-vs-allowing',
    name: 'Doing vs. Allowing Harm & Threat Redirection',
    tier: 'Advanced',
    subfield: SF.consequentialism,
    definition:
      'The deontological distinction between initiating or driving a lethal sequence (doing harm) and failing to prevent an independently existing threat (allowing harm), alongside Thomson’s puzzle over redirecting pre-existing threats.',
    intuitiveAnalogy:
      'Driving your car over a pedestrian to harvest organs for five patients is *doing* harm; failing to steer toward a bystander in Bystander at the Switch redirects an already rolling lethal threat—whereas pushing a man off the footbridge introduces a new lethal collision.',
    mechanism:
      'Philippa Foot (1967, 1984) separates negative duties (against originating/sustaining harmful sequences) from positive duties (aiding); Judith Jarvis Thomson (1985) shows Bystander isn’t mere "allowing," proposing instead whether a threat is diverted onto someone without violating an infringing means.',
    nuanceAndEdgeCases:
      'James Rachels’s famous Bathtub cases (Smith drowns his cousin vs. Jones watches his cousin drown for inheritance) show that *bare* killing vs. letting die may carry identical malice when motives and effort match, proving context-sensitivity.',
    argueAndTeachPlaybook:
      'Never rely solely on "positive vs. negative duty" for trolley problems: Foot’s Rescue I vs. Rescue II (running over 1 on the road to save 5 from drowning vs. letting 1 drown on a side reef) reveals how threat-origination cuts deeper.',
    linkedConceptIds: ['eth-double-effect-closeness', 'eth-threshold-deontology', 'scanlon-contractualism'],
    linkedSuiteIds: ['applied-philosophy', 'ethics'],
    primarySource: 'Philippa Foot, "Killing and Letting Die" (1984); Judith Jarvis Thomson, "The Trolley Problem" (1985); James Rachels (1975)',
    recallAnchor: 'Initiating a fatal sequence ≠ failing to block one ≠ redirecting an existing threat (Thomson 1985 vs. 2008).',
  },
  {
    id: 'eth-consequentializing',
    name: 'Consequentializing & Deontic Equivalence',
    tier: 'Expert',
    subfield: SF.consequentialism,
    definition:
      'The formal meta-normative thesis (Dreier, Portmore) that virtually any plausible non-consequentialist theory (including deontological side-constraints and agent-relative duties) can be extensionally represented as maximizing an evaluator-relative ranking of outcomes.',
    intuitiveAnalogy:
      'Any non-Euclidean curved geometry can be mapped onto a flat coordinate chart by tweaking the metric; similarly, "Don’t kill an innocent" becomes "Rank *my-killing-1-now* far worse from my perspective than *5-deaths-by-others*."',
    mechanism:
      'Jamie Dreier and Douglas Portmore incorporate the act itself, agent-relativity, and temporal index into the state-of-affairs description ("that I break a promise at t"), yielding identical deontic verdicts across all worlds.',
    nuanceAndEdgeCases:
      'Mark Schroeder and Paul Hurley object that consequentializing achieves mere *extensional* equivalence while distorting *explanatory* order: deontology says an outcome is unchoiceworthy *because* the act wrongs someone, not that wrongness consists in worse evaluator-relative outcomes.',
    argueAndTeachPlaybook:
      'Distinguish extensional equivalence ("both prescribe the same actions") from explanatory priority ("which concept grounds which—the Good or the Right?").',
    linkedConceptIds: ['eth-act-rule-collapse', 'eth-satisficing-scalar', 'eth-taurek-numbers-aggregation'],
    linkedSuiteIds: ['axiology', 'logic'],
    primarySource: 'Jamie Dreier, "Structures of Normative Theories" (1993); Douglas Portmore, Commonsense Consequentialism (2011)',
    recallAnchor: 'Pack agent-relative wrongings into world-states -> extensional match, but explanatory direction dispute remains.',
  },
  {
    id: 'eth-normative-uncertainty',
    name: 'Moral Uncertainty & Intertheoretic Value Comparison',
    tier: 'Expert',
    subfield: SF.consequentialism,
    definition:
      'The decision-theoretic framework (Ted Lockhart, William MacAskill, Krister Bykvist, Toby Ord) analyzing how an agent ought to act when uncertain which fundamental moral theory (e.g., Kantianism vs. Total Utilitarianism) is true.',
    intuitiveAnalogy:
      'If you are 80% sure a painting is worth $100 and 20% sure it is a $10 million masterpiece, you don’t throw it in the trash just because "most likely it’s cheap"; similarly, small credence in huge moral stakes can dominate expected choiceworthiness.',
    mechanism:
      'MacAskill et al. propose Maximize Expected Choiceworthiness (MEC) for cardinal theories (using variance normalization to curb fanaticism) and Borda-score / Nash-bargaining "Moral Parliament" methods when theories lack comparable scales (ordinal vs. cardinal).',
    nuanceAndEdgeCases:
      'Two deep objections persist: (1) *Intertheoretic Value Comparison* (how many units of Kantian duty equal one hedonic utile?); (2) *Moral Fetishism* (Weatherson/Harman ask whether maximizing expected choiceworthiness turns you away from acting on genuine first-order moral reasons).',
    argueAndTeachPlaybook:
      'Contrast "My Favorite Theory" (follow whichever theory has highest credence—fails when 40% Kant vs. 35% Act Utilitarian vs. 25% Virtue) with MEC and Borda-rule voting.',
    linkedConceptIds: ['eth-consequentializing', 'parfit-repugnant-nonidentity', 'eth-arrhenius-procreative-asymmetry'],
    linkedSuiteIds: ['ai-ethics', 'emerging-philosophy'],
    primarySource: 'William MacAskill, Krister Bykvist & Toby Ord, Moral Uncertainty (2020)',
    recallAnchor: '"My Favorite Theory" fails under split credences; MEC requires tackling intertheoretic comparison & fanaticism.',
  },

  // 3. DEONTOLOGY, CONTRACTUALISM & CARE ETHICS
  {
    id: 'eth-kingdom-of-ends-autonomy',
    name: 'Kingdom of Ends, Autonomy & The Fact of Reason',
    tier: 'Intermediate',
    subfield: SF.deontology,
    definition:
      'Kant’s culminating political-moral ideal where every rational agent acts as both universal legislator and subject in a systematic union of ends (Kingdom of Ends), grounded epistemically in the Second Critique’s Fact of Reason.',
    intuitiveAnalogy:
      'Instead of obeying rules handed down by a cosmic monarch, imagine a commonwealth where no law is valid unless every citizen could coherently author it while respecting every other citizen as an end in herself.',
    mechanism:
      'In Groundwork II, Kant asserts all formulas (Universal Law, Humanity, Autonomy/Kingdom of Ends) are formulations of one principle; in Critique of Practical Reason, abandoning Groundwork III’s theoretical proof of freedom, he cites our immediate consciousness of moral duty (Faktum der Vernunft) as proving freedom.',
    nuanceAndEdgeCases:
      'Hegel charged in Philosophy of Right (§135) that Universal Law is "empty formalism" unable to condemn theft without already presupposing the institution of property—Kantian defenders reply that the Formula of Humanity and empirical background give concrete content.',
    argueAndTeachPlaybook:
      'Teach the "Great Reversal" between Groundwork III (try to deduce freedom first, then morality) and Second Critique (morality is our epistemic Fact of Reason, proving practical freedom).',
    linkedConceptIds: ['kant-categorical-imperative', 'eth-constitutivism-schmagency', 'eth-ross-prima-facie'],
    linkedSuiteIds: ['political-philosophy', 'western-philosophy'],
    primarySource: 'Kant, Groundwork (Ak. 4:433–440) & Critique of Practical Reason (Ak. 5:29–33, 5:47)',
    recallAnchor: 'Kingdom of Ends = co-legislating ends-in-themselves; Fact of Reason = moral law reveals our freedom.',
  },
  {
    id: 'eth-ross-prima-facie',
    name: 'Rossian Pluralism & Prima Facie Duties',
    tier: 'Basic',
    subfield: SF.deontology,
    definition:
      'W. D. Ross’s intuitionist deontology recognizing multiple irreducible, self-evident moral duties—fidelity, reparation, gratitude, justice, beneficence, self-improvement, non-maleficence—none absolute, weighed in concrete cases via practical judgment.',
    intuitiveAnalogy:
      'Think of moral duties like real physical vectors (gravity, wind, friction): even when wind overpowers gravity on a kite, gravity doesn’t vanish—it still pulls downward. Overridden duties still leave moral weight and debt.',
    mechanism:
      'Ross separates *prima facie* duties (intrinsic right-making/wrong-making tendencies grasped by mature moral reflection) from *duty proper* (what one ought to do all-things-considered), rejecting both Kantian absolutism and utilitarian reduction to one principle.',
    nuanceAndEdgeCases:
      'Critics object that Ross offers no decision algorithm for weighing conflicting prima facie duties; Robert Audi (2004) responds by integrating Rossian intuitionism with Kantian reflective equilibrium ("Kantian Intuitionism").',
    argueAndTeachPlaybook:
      'Use Ross’s own contrast: breaking a trivial lunch promise to prevent a highway accident is right *sans phrase*, yet the overridden duty of fidelity still obligates an apology and explanation (moral residue).',
    linkedConceptIds: ['kant-categorical-imperative', 'eth-moral-particularism', 'eth-threshold-deontology'],
    linkedSuiteIds: ['epistemology', 'axiology'],
    primarySource: 'W. D. Ross, The Right and the Good (1930, Ch. 2); Robert Audi, The Good in the Right (2004)',
    recallAnchor: '7 prima facie duties = real moral forces, not "merely apparent"; overridden duties leave moral residue.',
  },
  {
    id: 'eth-moral-particularism',
    name: 'Dancy’s Moral Particularism & Reasons Holism',
    tier: 'Advanced',
    subfield: SF.deontology,
    definition:
      'Jonathan Dancy’s radical anti-generalist thesis that moral judgment does not depend on invariable moral principles at all, because a feature’s valence as a reason is holistic and context-sensitive.',
    intuitiveAnalogy:
      'Usually, "making someone happier" counts in favor of an act—except when a sadist enjoys torturing a victim, where the pleasure actually makes the cruelty *worse*. Even "that it is a lie" counts *for* the act in certain games or life-saving deceptions.',
    mechanism:
      'Dancy distinguishes *atomism* (a feature carries constant normative polarity across all contexts) from *holism in the theory of reasons* (a feature that favors action X here can be neutral or count against X elsewhere, modulated by *enablers* and *disablers*).',
    nuanceAndEdgeCases:
      'Sean McKeever and Michael Ridge ("Principled Ethics") counter that holism of reasons is perfectly compatible with hedged, exception-aware principles, and that particularism struggles to explain moral education and moral supervenience.',
    argueAndTeachPlaybook:
      'Draw the distinction between *favorers/disfavorers* (reasons) and *enablers/disablers* (background conditions that switch a reason on or off without themselves being reasons to act).',
    linkedConceptIds: ['eth-ross-prima-facie', 'eth-thick-thin-concepts', 'aristotle-ergon-mean'],
    linkedSuiteIds: ['epistemology', 'logic'],
    primarySource: 'Jonathan Dancy, Ethics Without Principles (2004); McKeever & Ridge, Principled Ethics (2006)',
    recallAnchor: 'Reasons are holistic, not atomistic: even pleasure or lying flips moral valence depending on context.',
  },
  {
    id: 'eth-threshold-deontology',
    name: 'Threshold Deontology & Catastrophe Clauses',
    tier: 'Intermediate',
    subfield: SF.deontology,
    definition:
      'A moderate deontological position holding that rights and side-constraints forbid harming innocents up to a catastrophic threshold (e.g., preventing nuclear devastation), beyond which consequentialist stakes override the constraint.',
    intuitiveAnalogy:
      'A seawall protects coastal homes against ordinary and even severe storms (side-constraints block routine trade-offs), yet if a tsunami exceeds a critical height, emergency spillways intentionally open.',
    mechanism:
      'Defended by Michael S. Moore and Larry Alexander (building on Robert Nozick’s footnote on "catastrophic moral horror"), it reconciles everyday anti-utilitarian protections with avoiding Kantian rigorism ("let justice be done though the heavens perish").',
    nuanceAndEdgeCases:
      'Critics (Ellis, Alexander himself) highlight two structural puzzles: (1) *Arbitrariness*—why is torturing 1 innocent forbidden to save 999 yet suddenly permitted at 1,000? (2) *Marginal Paradox*—if 1,000 is the threshold, does torturing 1 when 999 are already saved justify torturing 1 more?',
    argueAndTeachPlaybook:
      'Ask students whether Kant’s notorious "Murderer at the Door" example (never lie even to save an innocent friend) shows why deontologists feel pulled toward threshold clauses—and watch them struggle to pick a non-arbitrary cutoff.',
    linkedConceptIds: ['eth-ross-prima-facie', 'eth-doing-vs-allowing', 'kant-categorical-imperative'],
    linkedSuiteIds: ['applied-philosophy', 'political-philosophy'],
    primarySource: 'Robert Nozick, Anarchy, State, and Utopia (1974, p. 30n); Michael S. Moore, Placing Blame (1997)',
    recallAnchor: 'Side-constraints hold below a catastrophic threshold, trading off Kantian rigorism against arbitrary cutoffs.',
  },
  {
    id: 'eth-contractarianism-vs-contractualism',
    name: 'Gauthier Contractarianism vs. Scanlonian Contractualism',
    tier: 'Intermediate',
    subfield: SF.deontology,
    definition:
      'The decisive bifurcation in social-contract ethics between Hobbesian-Gauthier *contractarianism* (rational egoists bargaining for mutual advantage) and Kantian-Scanlonian *contractualism* (equal moral agents seeking principles no one could reasonably reject).',
    intuitiveAnalogy:
      'Contractarianism is a treaty between armed rivals who each ask "Does this deal profit me?"; Contractualism is fair co-authorship among equals who ask "Could I justify this rule to you face-to-face without dismissing your standing?"',
    mechanism:
      'David Gauthier’s *Morals by Agreement* argues "constrained maximizers" outperform "straightforward maximizers" in cooperative games, deriving morality from prudential rationality; T. M. Scanlon builds on equal moral respect from the start, empowering the vulnerable.',
    nuanceAndEdgeCases:
      'Both camps face hard limits: Hobbesian contractarianism cannot protect severely disabled humans or future/distant beings who lack bargaining leverage, while Scanlonian contractualism faces the "Redundancy Objection" (does "reasonable rejectability" just piggyback on prior intuitions about harm?) and struggles with non-human animals.',
    argueAndTeachPlaybook:
      'Always ask of any "contract" theory: *Are the contractors self-interested bargainers (Hobbes/Gauthier) or morally constrained equals seeking mutual justification (Scanlon/Rawls)?*',
    linkedConceptIds: ['scanlon-contractualism', 'eth-taurek-numbers-aggregation', 'eth-care-ethics-dependency'],
    linkedSuiteIds: ['political-philosophy', 'applied-philosophy'],
    primarySource: 'David Gauthier, Morals by Agreement (1986); T. M. Scanlon, What We Owe to Each Other (1998)',
    recallAnchor: 'Contractarianism = mutual prudential advantage (Gauthier); Contractualism = mutual moral justifiability (Scanlon).',
  },
  {
    id: 'eth-taurek-numbers-aggregation',
    name: 'Taurek’s Coin Flip & Non-Aggregative Rescue',
    tier: 'Expert',
    subfield: SF.deontology,
    definition:
      'John Taurek’s (1977) radical claim that when forced to save either 1 stranger on Rock A or 5 strangers on Rock B, one should flip a fair coin rather than automatically save the 5—and Scanlon and Kamm’s non-aggregative replies.',
    intuitiveAnalogy:
      'Does a broken leg plus a broken leg hurt twice as much to any single person? Taurek says losses cannot be summed across separate skulls, so giving each of the 6 people an equal 50% chance honors each person equally.',
    mechanism:
      'Scanlon saves the 5 *without* summing utilities across persons via a "tie-breaker" argument: in pairwise comparison, one person on B neutralizes the one person on A, leaving the remaining 4’s decisive objections unopposed; Frances Kamm uses a similar "Substitution/Aggregation of Equivalents" principle.',
    nuanceAndEdgeCases:
      'Taurek’s own argument concedes that if *his personal friend* is among the 1 or if a precious object is on one rock, he needn’t flip—revealing his view denies impersonal *value of lives*, not personal partiality; meanwhile Michael Otsuka challenges Scanlon’s tie-breaker over unfairness to A’s equal claim.',
    argueAndTeachPlaybook:
      'Contrast how Act Utilitarianism (sum 5 > 1), Scanlonian Tie-Breaking (pairwise cancellation leaves 4 uncountered), and Kamm’s Principle of Irrelevant Goods (curing 1 headache shouldn’t tip 1 life vs. 1 life) treat numbers differently.',
    linkedConceptIds: ['scanlon-contractualism', 'eth-contractarianism-vs-contractualism', 'eth-consequentializing'],
    linkedSuiteIds: ['axiology', 'applied-philosophy'],
    primarySource: 'John Taurek, "Should the Numbers Count?" (1977); T. M. Scanlon (1998, Ch. 5); Frances Kamm, Morality, Mortality Vol. I (1993)',
    recallAnchor: 'Taurek: flip a coin (no cross-person sum); Scanlon: pairwise cancellation breaks the tie for 5 without summing.',
  },
  {
    id: 'eth-care-ethics-dependency',
    name: 'Ethics of Care, Partiality & Dependency Critique',
    tier: 'Basic',
    subfield: SF.deontology,
    definition:
      'The feminist ethical framework (Gilligan, Noddings, Held, Kittay) treating embodied attentiveness, responsiveness, trust, and asymmetrical dependency relations—not detached impartial rules—as morally primary.',
    intuitiveAnalogy:
      'Traditional contract theories imagine healthy, independent adults signing mutual deals in a boardroom; Care Ethics starts in the nursery, hospital, and elder-care room where vulnerability and unequal dependency are universal human realities.',
    mechanism:
      'Carol Gilligan challenged Kohlberg’s justice-centered stages as mistaking relational "voice of care" for immaturity; Eva Feder Kittay argues Rawlsian reciprocity erases "dependency workers" and dependent persons who cannot reciprocate symmetrically.',
    nuanceAndEdgeCases:
      'Critics ask how Care Ethics prevents parochial favoritism or burnout in caregivers without importing impartial principles of justice; Virginia Held and Joan Tronto integrate care as a political-ethical framework governing public institutions alongside justice.',
    argueAndTeachPlaybook:
      'Show why Bernard Williams’s "one thought too many" (saving your spouse directly from love, not after checking utilitarian permission) resonates deeply with Care Ethics’s defense of partiality.',
    linkedConceptIds: ['eth-contractarianism-vs-contractualism', 'eth-demandingness-prerogative', 'eth-confucian-ren-li'],
    linkedSuiteIds: ['social-philosophy', 'political-philosophy'],
    primarySource: 'Carol Gilligan, In a Different Voice (1982); Nel Noddings, Caring (1984); Eva Feder Kittay, Love’s Labor (1999)',
    recallAnchor: 'Care Ethics centers asymmetric dependency & relational trust rather than detached contractualist impartiality.',
  },

  // 4. VIRTUE ETHICS & GLOBAL MORAL TRADITIONS
  {
    id: 'eth-situationism-character',
    name: 'Situationist Critique of Virtue & Global Character Traits',
    tier: 'Advanced',
    subfield: SF.virtue,
    definition:
      'Gilbert Harman and John Doris’s empirically driven attack arguing that social psychology experiments (Milgram obedience, Darley & Batson Good Samaritan time-pressure, Isen & Levin phone-booth dime) refute cross-situational global virtues.',
    intuitiveAnalogy:
      'We love believing people carry sturdy moral anchors ("honest," "compassionate") across all weather, yet empirical studies show finding a single dime in a phone booth shifts helping rates dramatically—suggesting behavior tracks tiny situational nudges, not robust character.',
    mechanism:
      'Doris accepts narrow "local" traits (e.g., courage-under-battlefield-peers vs. courage-facing-social-ridicule) while denying broad global virtues needed by Aristotelian ethics; Harman goes further to claim character-based virtue ethics lacks empirical grounding.',
    nuanceAndEdgeCases:
      'Rachana Kamtekar, Julia Annas, and Christian Miller deliver powerful replies: Aristotle never claimed most people possess *full* unified virtue (phronēsis is rare!), and situationist experiments test *external behavior* on strangers while missing the agent’s practical reasoning, construal of the situation, and long-term habits.',
    argueAndTeachPlaybook:
      'Bring up Darley & Batson’s seminary students hurrying past a slumped stranger to deliver a lecture on the Good Samaritan—then ask whether rushing shows absence of virtue or Aristotelian failure of perceptual salience.',
    linkedConceptIds: ['aristotle-ergon-mean', 'eth-exemplarism-hursthouse', 'eth-stoic-oikeiosis'],
    linkedSuiteIds: ['cognitive-science', 'social-philosophy'],
    primarySource: 'John Doris, Lack of Character (2002); Gilbert Harman (1999); Rachana Kamtekar, "Situationism and Virtue Ethics" (Ethics, 2004)',
    recallAnchor: 'Situationists: minor cues trump traits; Virtue reply: real phronēsis is rare, and behavioral snapshots miss internal construal.',
  },
  {
    id: 'eth-exemplarism-hursthouse',
    name: 'Neo-Aristotelian Right Action & Exemplarism',
    tier: 'Intermediate',
    subfield: SF.virtue,
    definition:
      'Rosalind Hursthouse’s agent-centered criterion defining right action via what the fully virtuous agent would characteristically do, paired with Linda Zagzebski’s direct-reference Exemplarist Moral Theory anchored in admiration of concrete exemplars.',
    intuitiveAnalogy:
      'Just as scientists fixed "water" by pointing to real water samples before discovering H2O, Zagzebski proposes grounding "virtue" and "right" by pointing directly to moral exemplars (e.g., Socrates, saints, everyday heroes) grasped through reflective admiration.',
    mechanism:
      'Hursthouse resolves "virtue ethics can’t guide action" via *V-rules* ("do what is honest/courageous, avoid what is cruel") and distinguishes *acting rightly* from *virtuous tragic dilemmas* where even the virtuous person emerges with clean conscience-less guilt or sorrow.',
    nuanceAndEdgeCases:
      'Robert Louden and Ramon Das press the "Euthyphro for Virtue" objection: doesn’t the virtuous agent choose X *because X is independently right* (e.g., saving a drowning child), rather than X becoming right merely because the exemplar chooses it?',
    argueAndTeachPlaybook:
      'Show students Hursthouse’s crucial caveat for imperfect learners: if an unvirtuous person asks "What would a saint do?", copying a saint’s dangerous leap blindly might fail—practical wisdom requires knowing *what you need to do to become better*.',
    linkedConceptIds: ['aristotle-ergon-mean', 'eth-situationism-character', 'eth-thick-thin-concepts'],
    linkedSuiteIds: ['epistemology', 'western-philosophy'],
    primarySource: 'Rosalind Hursthouse, On Virtue Ethics (1999); Linda Zagzebski, Exemplarist Moral Theory (2017)',
    recallAnchor: 'Hursthouse: right = what a virtuous agent characteristically does; Zagzebski: "virtue" is rigidly fixed via admired exemplars.',
  },
  {
    id: 'eth-stoic-oikeiosis',
    name: 'Stoic Oikeiōsis & Cosmopolitan Circle of Concern',
    tier: 'Basic',
    subfield: SF.virtue,
    definition:
      'The Stoic developmental theory (Chrysippus, Hierocles, Cicero) tracing ethics from an infant’s primal impulse toward self-preservation to rational identification with the cosmic community of all rational beings.',
    intuitiveAnalogy:
      'Imagine standing at the bullseye of concentric circles: self, family, neighbors, countrymen, all humanity. Stoic moral progress means pulling each outer circle inward toward the center.',
    mechanism:
      'Unlike Epicurus—who treats pleasure as nature’s primary cradle impulse—Stoics claim animals first seek what preserves their *constitution* (oikeiōsis), which in mature humans shifts to valuing rational consistency and civic kinship (cosmopolis), making virtue the sole good and health/wealth preferred indifferents (proēgmena).',
    nuanceAndEdgeCases:
      'Stoics notoriously equate degrees of vice ("drowning an inch below water drowns as dead as a fathom down") while allowing moral *progress* (prokopē) via appropriate actions (kathēkonta) vs. perfect right actions (katorthōmata).',
    argueAndTeachPlaybook:
      'Never caricature Stoicism as selfish emotional withdrawal: use Hierocles’s concentric circles and Marcus Aurelius’s "what harms the hive harms the bee" to highlight radical cosmopolitan civic duty.',
    linkedConceptIds: ['eth-care-ethics-dependency', 'eth-confucian-ren-li', 'aristotle-ergon-mean'],
    linkedSuiteIds: ['philosophical-schools', 'axiology'],
    primarySource: 'Cicero, De Finibus III.16–68; Diogenes Laertius VII.85–107; Hierocles (Stobaeus 4.671)',
    recallAnchor: 'Self-preservation matures into rational cosmopolis; virtue = sole good, health = preferred indifferent.',
  },
  {
    id: 'eth-confucian-ren-li',
    name: 'Confucian Ren, Li & Mencian Moral Sprouts',
    tier: 'Basic',
    subfield: SF.virtue,
    definition:
      'The classical Confucian ethical architecture uniting inner humane care (ren) with cultivated ritual form (li), debated between Mengzi’s innate "four sprouts" of goodness and Xunzi’s view that human nature requires deliberate artificial shaping.',
    intuitiveAnalogy:
      'For Mengzi, morality grows like tender barley sprouts needing water and soil (don’t yank them up impatiently like the farmer of Song!); for Xunzi, crooked wood requires steam-bending by wise ritual masters before becoming a straight wagon wheel.',
    mechanism:
      'Mengzi’s *Child at the Well* (2A6) proves every human has an uncalculated alarm of compassion (ceyin zhi xin)—the sprout of *ren*—alongside shame (yi), deference (li), and approval/disapproval (zhi); Xunzi (Ch. 23) argues untutored desires clash unless disciplined by ritual.',
    nuanceAndEdgeCases:
      'Contrast Confucian *graded love* (filial devotion first, radiating outward) with Mozi’s impartial *jian ai* (inclusive concern): Mengzi rejects Mozi as neglecting parents ("denying one’s father makes one a beast"), anticipating modern debates over special obligations.',
    argueAndTeachPlaybook:
      'Contrast Mengzi’s *Child at the Well* with Kant: Mengzi locates moral authority in cultivated compassionate feeling rather than pure non-empirical duty, yet denies moral heroism is sheer impulse.',
    linkedConceptIds: ['eth-care-ethics-dependency', 'eth-stoic-oikeiosis', 'eth-gita-svadharma-nishkama'],
    linkedSuiteIds: ['philosophical-schools', 'political-philosophy'],
    primarySource: 'Analects 4 & 12; Mengzi 2A6 & 6A; Xunzi Ch. 23 ("Human Nature Is Bad")',
    recallAnchor: 'Ren (inner humaneness) + Li (ritual form); Mengzi (innate sprouts) vs. Xunzi (craft-bent wood); graded love vs. Mohist impartiality.',
  },
  {
    id: 'eth-shantideva-bodhicitta',
    name: 'Śāntideva’s Equalizing Self and Other (Parātma-samatā)',
    tier: 'Advanced',
    subfield: SF.virtue,
    definition:
      'Śāntideva’s Madhyamaka-Buddhist argument in Bodhicaryāvatāra Ch. 8 proving that because the "self" is an illusory composite over time, privileging one’s own future pain over another’s present pain is rationally indefensible.',
    intuitiveAnalogy:
      'Why does your hand automatically catch a stubbed toe even though hand and foot are distinct organs? Similarly, if "future-me" is causally distinct from "present-me" yet I protect future-me’s pain, refusing to protect a stranger’s pain rests on an arbitrary mental habit.',
    mechanism:
      'Combining Buddhist *anātman* (no-self) with universal compassion (*karuṇā*), Śāntideva first establishes *parātma-samatā* (equalizing self and other: suffering is simply to be removed regardless of "owner") and then *parātma-parivartana* (exchanging self and other in meditation).',
    nuanceAndEdgeCases:
      'Compare Śāntideva directly to Derek Parfit (Reasons and Persons, Ch. 14): both link reductionism about personal identity across time to weakened egoism—yet Śāntideva aims at bodhisattva *karuṇā* grounded in emptiness (*śūnyatā*), not secular utilitarian aggregation.',
    argueAndTeachPlaybook:
      'Present verses 8.90–103 alongside Parfit’s Reductionism: ask students why Śāntideva rejects the objection "Only my pain hurts *me*" by exposing the "me" as a momentary continuum.',
    linkedConceptIds: ['eth-gita-svadharma-nishkama', 'eth-demandingness-prerogative', 'parfit-repugnant-nonidentity'],
    linkedSuiteIds: ['indian-philosophy', 'metaphysics'],
    primarySource: 'Śāntideva, Bodhicaryāvatāra (c. 8th c. CE), Ch. 8.90–140',
    recallAnchor: 'No enduring self -> suffering has no true owner -> care for others’ pain as naturally as hand cares for foot.',
  },
  {
    id: 'eth-gita-svadharma-nishkama',
    name: 'Gītā’s Svadharma, Lokasaṅgraha & Niṣkāma Karma',
    tier: 'Basic',
    subfield: SF.virtue,
    definition:
      'The Bhagavad Gītā’s ethical synthesis commanding wholehearted action within one’s contextual duty (svadharma) aimed at cosmic-social welfare (lokasaṅgraha) while renouncing selfish craving for results (niṣkāma karma).',
    intuitiveAnalogy:
      'Like a master surgeon operating with total skill and focus while remaining emotionally detached from fame or malpractice vanity—renouncing attachment to outcomes sharpens, rather than paralyzes, moral execution.',
    mechanism:
      'Against Arjuna’s crisis of agency—fleeing battle to avoid karmic sin—Krishna argues complete inaction is impossible (Ch. 3.5); moral bondage stems not from physical action itself, but from egoistic desire (*kāma*) and claim of ownership (*ahaṅkāra*) over fruits (*phala*).',
    nuanceAndEdgeCases:
      'Notice the vital contrast with both Kant and Utilitarianism: unlike Kant, Krishna treats equanimous realization and cosmic devotion (*bhakti* / *karma-yoga*) as integral rather than cold rule-following; unlike utilitarianism, outcomes do not license violating *dharma* out of panic or greed.',
    argueAndTeachPlaybook:
      'Refute the common student misconception that niṣkāma karma means "apathy" or "ignoring consequences": you still aim skillfully at *lokasaṅgraha* (world-holding), while relinquishing possessive anxiety over personal payoff.',
    linkedConceptIds: ['eth-shantideva-bodhicitta', 'kant-categorical-imperative', 'eth-confucian-ren-li'],
    linkedSuiteIds: ['indian-philosophy', 'philosophical-schools'],
    primarySource: 'Bhagavad Gītā Ch. 2.47–51, Ch. 3.5–35, Ch. 18.45–48',
    recallAnchor: 'Right to action alone, never to possessive fruits; act for lokasaṅgraha through one’s svadharma.',
  },

  // 5. MORAL PSYCHOLOGY, AKRASIA & PRACTICAL REASON
  {
    id: 'eth-socratic-akrasia-aristotle',
    name: 'Socratic Denial of Akrasia vs. Aristotle’s Syllogistic Diagnosis',
    tier: 'Basic',
    subfield: SF.psychology,
    definition:
      'Socrates (Protagoras 352b–358d) denies strict akrasia—claiming no one knowingly chooses the worse over the better—whereas Aristotle (NE VII.3) preserves genuine weakness of will via a practical syllogism breakdown under appetite.',
    intuitiveAnalogy:
      'Socrates says "weakness of will" is really just bad measurement (optical illusion of near pleasure looming bigger than distant health); Aristotle says the drunk knows the universal rule ("Excess sweets are harmful") yet appetite blinds or silences the particular minor premise ("This cake right here is an excess sweet").',
    mechanism:
      'Aristotle distinguishes *having* knowledge vs. *actively using* it (like a sleeping or intoxicated mathematician reciting Empedocles), explaining how one can possess the universal norm while appetite triggers an alternative syllogism ("Everything sweet is pleasant; this is sweet").',
    nuanceAndEdgeCases:
      'Modern scholarship debates whether Aristotle’s explanation only rescues "impetuous" or "clouded" akrasia while still denying *clear-eyed* synchronic akrasia (fully attending to both premises and acting against them).',
    argueAndTeachPlaybook:
      'Walk students step-by-step through the competing practical syllogisms in NE VII.3 (1147a24–b5)—it makes the difference between Socratic intellectualism and Aristotelian psychology unforgettable.',
    linkedConceptIds: ['eth-davidson-weakness-will', 'aristotle-ergon-mean', 'eth-frankfurt-second-order'],
    linkedSuiteIds: ['western-philosophy', 'philosophy-of-mind'],
    primarySource: 'Plato, Protagoras 352b–358d; Aristotle, Nicomachean Ethics VII.1–3 (1145b21–1147b19)',
    recallAnchor: 'Socrates: all wrongdoing is ignorance; Aristotle: appetite hijacks the particular minor premise.',
  },
  {
    id: 'eth-davidson-weakness-will',
    name: 'Davidson’s Akrasia & All-Things-Considered vs. Unconditional Judgments',
    tier: 'Advanced',
    subfield: SF.psychology,
    definition:
      'Donald Davidson’s seminal resolution ("How Is Weakness of the Will Possible?", 1970) separating a conditional *all-things-considered* judgment from an *unconditional* all-out judgment matched by action, supplemented by mental partitioning.',
    intuitiveAnalogy:
      'You weigh every nutritional and long-term fact and judge "Relative to all these reasons, going to sleep now is better than eating midnight ice cream"—yet a rogue desire triggers an unconditioned verdict "Eat the ice cream!" without falsifying your conditional reasoning.',
    mechanism:
      'Davidson shows three intuitive principles appear to make akrasia impossible: (P1) wanting X more yields doing X; (P2) judging X better yields wanting X more; (P3) intentional action against one’s best judgment exists. He resolves this by reading best judgment as relational ("better *given total evidence R*") while action expresses an unconditioned judgment (*sans phrase*), later adding semi-autonomous mental compartments.',
    nuanceAndEdgeCases:
      'Critics (e.g., Gary Watson, Sarah Stroud) object that clear-eyed akratic agents *already* judge unconditionally "X is simply better than Y" and still do Y, making Davidson’s logical escape fail the hardest cases of self-defeat.',
    argueAndTeachPlaybook:
      'Write Davidson’s P1-P2-P3 triad on the board and compare the logical move (conditional `pf(x > y, r)` vs. `sans phrase`) with Freudian/sub-personal partitioning in "Paradoxes of Irrationality."',
    linkedConceptIds: ['eth-socratic-akrasia-aristotle', 'eth-frankfurt-second-order', 'eth-smith-moral-problem'],
    linkedSuiteIds: ['philosophy-of-mind', 'recent-philosophy'],
    primarySource: 'Donald Davidson, "How Is Weakness of the Will Possible?" (1970) & "Paradoxes of Irrationality" (1982)',
    recallAnchor: 'Conditional "all-things-considered" judgment ≠ unconditional all-out judgment embodied in action.',
  },
  {
    id: 'eth-frankfurt-second-order',
    name: 'Frankfurt’s Volitional Hierarchy & Wholeheartedness',
    tier: 'Intermediate',
    subfield: SF.psychology,
    definition:
      'Harry Frankfurt’s hierarchical model of personhood and freedom of the will: persons are distinguished from "wantons" by forming *second-order volitions* (desiring which first-order desire moves them to action) and achieving wholehearted identification.',
    intuitiveAnalogy:
      'A wanton addict simply follows whichever craving is strongest without caring what kind of will he has; an unwilling addict hates his craving and wants his desire to stay clean to win; a willing addict endorses his craving wholeheartedly.',
    mechanism:
      'Freedom of *action* is doing what you want (animal freedom); freedom of *will* is having the will you want to have—requiring identification with second-order volitions rather than infinite regress.',
    nuanceAndEdgeCases:
      'Gary Watson (1975) raises two famous challenges: (1) Why does a second-order desire carry more authority than a first-order one (couldn’t it just be another blind urge?), proposing instead Plato’s split between *evaluative judgment* and *mere appetite*? (2) What stops an infinite regress of 3rd- and 4th-order desires? Frankfurt answers with "decisive commitment" / satisfaction.',
    argueAndTeachPlaybook:
      'Contrast Frankfurt’s *unwilling addict* vs. *willing addict* vs. *wanton*—this single triad clarifies freedom of action, freedom of will, and moral responsibility simultaneously.',
    linkedConceptIds: ['eth-frankfurt-pap-manipulation', 'eth-davidson-weakness-will', 'eth-williams-internal-reasons'],
    linkedSuiteIds: ['recent-philosophy', 'philosophy-of-mind'],
    primarySource: 'Harry Frankfurt, "Freedom of the Will and the Concept of a Person" (1971) & "Identification and Wholeheartedness" (1987); Gary Watson (1975)',
    recallAnchor: 'First-order desire = freedom of action; second-order volition = freedom of will (vs. Watson’s value/appetite split).',
  },
  {
    id: 'eth-smith-moral-problem',
    name: 'Michael Smith’s Moral Problem & Internalism Split',
    tier: 'Advanced',
    subfield: SF.psychology,
    definition:
      'Michael Smith’s metaethical trilemma between Moral Cognitivism, Judgment Internalism, and Humean Motivation—solved via his rationalist "advice model" separating *normative reasons* from *motivating reasons*.',
    intuitiveAnalogy:
      'Suppose my grumpy, dehydrated self wants to yell at a friend, while my fully informed, calm ideal self advises me to apologize. Smith says my moral obligation expresses what my fully rational self would desire my actual self to do.',
    mechanism:
      'Because belief + desire is Humean (beliefs alone don’t push) yet practical rationality requires our desires to track our beliefs about ideal-advisor reasons, judging an act right *necessarily motivates insofar as we are practically rational* (defeasible internalism), escaping the trilemma without dropping cognitivism.',
    nuanceAndEdgeCases:
      'David Brink and Sigrún Svavarsdóttir embrace *externalism* instead—allowing a fully rational, coherent "amoralist" who genuinely judges X morally right while feeling zero pull to do X; meanwhile Nomy Arpaly shows agents like Huckleberry Finn can act *morally well* out of unprincipled sympathy even against their mistaken explicit moral judgments!',
    argueAndTeachPlaybook:
      'Always keep *Motivating Reasons* (psychological belief+desire states explaining why you moved) separate from *Normative Reasons* (facts counting in favor of acting) and *Weak/Defeasible Internalism* ("absent weakness/depression") separate from strong internalism.',
    linkedConceptIds: ['eth-is-ought-hume', 'eth-williams-internal-reasons', 'eth-cognitivism-expressivism'],
    linkedSuiteIds: ['epistemology', 'philosophy-of-mind'],
    primarySource: 'Michael Smith, The Moral Problem (1994); Nomy Arpaly, Unprincipled Virtue (2003); Sigrún Svavarsdóttir (1999)',
    recallAnchor: 'Cognitivism + Internalism + Humeanism clash; Smith solves it via defeasible internalism & ideal-advisor reasons.',
  },
  {
    id: 'eth-williams-internal-reasons',
    name: 'Williams’s Internal Reasons & Non-Humean Replies',
    tier: 'Advanced',
    subfield: SF.psychology,
    definition:
      'Bernard Williams’s doctrine that "A has a reason to φ" holds true only if there exists a sound deliberative route from A’s subjective motivational set (S) to φ-ing—challenging objective external reasons.',
    intuitiveAnalogy:
      'Telling an utterly cruel tyrant "You have a moral reason to spare the prisoners" when nothing in his desires, loyalties, or values connects to mercy is, says Williams, mere rhetorical bluff unless he can deliberate his way there from who he already is.',
    mechanism:
      'Williams expands S beyond crude selfish appetites to include dispositions, loyalties, projects, and corrects false beliefs (if you want gin and mistakenly think petrol is gin, you have *no* internal reason to drink petrol). Still, pure external reasons fail the Explanatory Constraint.',
    nuanceAndEdgeCases:
      'Derek Parfit, T. M. Scanlon, and John McDowell reply that external reasons aren’t meant to move an unchanged S via instrumental calculation—rather, recognizing a fact (someone’s agony) *itself* provides reason and can convert S when an agent comes to see aright.',
    argueAndTeachPlaybook:
      'Highlight Williams’s Owen Wingrave example (a pacifist son whose military family insists he has a reason to join the army despite nothing in S caring for military honor): notice how Williams’s theory makes it hard to claim a psychopath has reasons against torture!',
    linkedConceptIds: ['eth-smith-moral-problem', 'eth-demandingness-prerogative', 'eth-is-ought-hume'],
    linkedSuiteIds: ['recent-philosophy', 'axiology'],
    primarySource: 'Bernard Williams, "Internal and External Reasons" (1979/1981); John McDowell, "Might There Be External Reasons?" (1995)',
    recallAnchor: 'Sound deliberative route from S (corrected for false beliefs) = internal reason; external reasons = rhetorical bluff?',
  },

  // 6. MORAL LUCK, RESPONSIBILITY & DESERT
  {
    id: 'eth-moral-luck-fourfold',
    name: 'Williams & Nagel’s Four Varieties of Moral Luck',
    tier: 'Intermediate',
    subfield: SF.luck,
    definition:
      'The paradox (Bernard Williams 1976; Thomas Nagel 1979) that we systematically judge agents differently based on luck—divided by Nagel into Resultant, Circumstantial, Constitutive, and Causal moral luck.',
    intuitiveAnalogy:
      'Two German clerks in 1930 carry identical cowardly temperaments: one gets transferred to Argentina and lives innocently (circumstantial luck), the other stays and becomes a concentration-camp guard. Two reckless drivers swerve identically: one hits a lamppost, one kills a child (resultant luck).',
    mechanism:
      'Kant’s Control Principle insists we can only be blamed for what lies within our control; yet Nagel proves every layer shrinks agency down to a "dimensionless point" once we strip away outcomes (resultant), opportunities/tests (circumstantial), genetic/upbringing traits (constitutive), and antecedent causes (causal).',
    nuanceAndEdgeCases:
      'Williams’s "Gauguin" case targets *retrospective justification* rather than blame: Gauguin abandons his family to paint in Tahiti—only artistic success (dependent on external luck) retrospectively redeems his choice, whereas failure leaves him unjustifiable ("agent-regret").',
    argueAndTeachPlaybook:
      'Drilling the 4-way Nagel taxonomy + Williams’s "agent-regret" (the lorry driver who faultlessly kills a child feels non-blamed personal regret distinct from a bystander’s sympathy) yields instant diagnostic clarity.',
    linkedConceptIds: ['eth-strawson-reactive-attitudes', 'eth-frankfurt-pap-manipulation', 'eth-culpable-ignorance-standing'],
    linkedSuiteIds: ['recent-philosophy', 'applied-philosophy'],
    primarySource: 'Bernard Williams, "Moral Luck" (1976); Thomas Nagel, "Moral Luck" (1979)',
    recallAnchor: 'Resultant (outcome), Circumstantial (test faced), Constitutive (temperament), Causal (antecedents); Gauguin = retrospective luck.',
  },
  {
    id: 'eth-strawson-reactive-attitudes',
    name: 'Strawson’s Reactive Attitudes & Objective Stance',
    tier: 'Advanced',
    subfield: SF.luck,
    definition:
      'P. F. Strawson’s naturalist inversion of free-will skepticism: moral responsibility is grounded not in metaphysical libertarian freedom, but in our inescapable interpersonal *participant reactive attitudes* (resentment, gratitude, guilt, forgiveness).',
    intuitiveAnalogy:
      'When someone steps deliberately on your hand out of contempt, you feel resentment; if a doctor explains they suffered a seizure, you shift temporarily to the detached "objective attitude" of clinical understanding—yet you cannot sustain the objective attitude toward everyone forever without dissolving human love.',
    mechanism:
      'Strawson distinguishes *excuses* ("he didn’t mean to / was pushed"—doesn’t deny agency, just denies ill will) from *exemptions* (young children, severe psychosis—suspends participant engagement via the objective stance). Neither depends on verifying whether physics is deterministic.',
    nuanceAndEdgeCases:
      'Galen Strawson and Derk Pereboom object that even if reactive attitudes are psychologically *unavoidable*, that doesn’t show retributive blame is *just* or *true* if nobody is ultimately responsible (Compare: fear of snakes is natural, yet irrational for harmless grass snakes).',
    argueAndTeachPlaybook:
      'Teach the vital difference between Type 1 pleas (*excuses*: normal agent, no ill will this time) and Type 2 pleas (*exemptions*: globally incapacitated from normal participant relationships).',
    linkedConceptIds: ['eth-moral-luck-fourfold', 'eth-frankfurt-pap-manipulation', 'eth-culpable-ignorance-standing'],
    linkedSuiteIds: ['social-philosophy', 'recent-philosophy'],
    primarySource: 'P. F. Strawson, "Freedom and Resentment" (Proceedings of the British Academy, 1962)',
    recallAnchor: 'Responsibility lives in reactive attitudes (not libertarian metaphysics); Excuses ≠ Exemptions (objective attitude).',
  },
  {
    id: 'eth-frankfurt-pap-manipulation',
    name: 'Frankfurt Cases, Reasons-Responsiveness & Four-Case Manipulation',
    tier: 'Expert',
    subfield: SF.luck,
    definition:
      'The contemporary debate over whether moral responsibility requires the ability to do otherwise (PAP), tested by Harry Frankfurt’s counterfactual neurosurgeon, Fischer & Ravizza’s reasons-responsiveness, and Pereboom’s Four-Case Manipulation Argument.',
    intuitiveAnalogy:
      'Black implants a chip in Jones’s brain that triggers *only* if Jones starts deciding not to shoot Smith. Jones chooses on his own and shoots Smith—Black’s chip never fires. Jones couldn’t have done otherwise, yet he seems fully blameworthy!',
    mechanism:
      'John Martin Fischer & Mark Ravizza replace PAP with *guidance control* (acting from one’s own moderately reasons-responsive mechanism). Derk Pereboom counters with Professor Plum: Case 1 (neuroscientists step-by-step control Plum’s brain to murder) -> Case 2 (early programming) -> Case 3 (rigorous training) -> Case 4 (ordinary determinism)—challenging compatibilists to point to any relevant difference.',
    nuanceAndEdgeCases:
      'Libertarians raise the *Flicker of Freedom* / Widerker dilemma against Frankfurt cases: either Black uses an infallible prior sign (smuggling determinism in) or Jones displays an alternative mental flicker before Black intervenes.',
    argueAndTeachPlaybook:
      'Pair Frankfurt (attacks PAP using an idle counterfactual intervener) with Pereboom’s 4-Case Argument (pushes compatibilists along a slippery slope from overt brainwashing down to ordinary deterministic upbringing).',
    linkedConceptIds: ['eth-strawson-reactive-attitudes', 'eth-frankfurt-second-order', 'eth-moral-luck-fourfold'],
    linkedSuiteIds: ['metaphysics', 'neurophilosophy'],
    primarySource: 'Harry Frankfurt (1969); John Martin Fischer & Mark Ravizza, Responsibility and Control (1998); Derk Pereboom, Living Without Free Will (2001)',
    recallAnchor: 'Idle chip refutes PAP; Fischer-Ravizza require reasons-responsiveness; Pereboom’s 4 cases equate determinism with manipulation.',
  },
  {
    id: 'eth-culpable-ignorance-standing',
    name: 'Culpable Ignorance & Moral Standing to Blame',
    tier: 'Expert',
    subfield: SF.luck,
    definition:
      'Two under-studied structural constraints on blameworthiness: the *epistemic condition* (when moral or factual ignorance excuses vs. reflects prior *benighting acts* or *quality of will*) and *moral standing* (why hypocrisy or meddling disqualifies a blamer even when the target is truly guilty).',
    intuitiveAnalogy:
      'A smoker who steals constantly lectures a friend for petty shoplifting: his accusation is *true*, yet his standing to blame is undermined by hypocrisy ("tu quoque"); meanwhile, an ancient slaveholder’s moral ignorance tests whether cultural blindness excuses.',
    mechanism:
      'Gideon Rosen argues culpable ignorance requires a distinct prior *akrasia* ("benighting act")—making culpable ignorance rare—while Elizabeth Harman and William FitzPatrick argue ordinary negligent disregard directly manifests defective quality of will. On standing, G. A. Cohen and Patrick Todd show hypocrites forfeit standing by implicitly asserting an unequal norm-exception for themselves.',
    nuanceAndEdgeCases:
      'Does a repentant former wrongdoer regain standing to blame? Todd and R. Jay Wallace distinguish *unacknowledged* hypocrisy (refusing to condemn oneself for the same fault) from humble, self-condemning criticism.',
    argueAndTeachPlaybook:
      'Always separate three distinct questions about blame: (1) Was the act wrong? (2) Is the agent *blameworthy* (epistemic + control conditions)? (3) Does *this specific speaker* have standing to blame (non-hypocrisy, non-meddling)?',
    linkedConceptIds: ['eth-strawson-reactive-attitudes', 'eth-moral-luck-fourfold', 'eth-socratic-akrasia-aristotle'],
    linkedSuiteIds: ['social-philosophy', 'applied-philosophy'],
    primarySource: 'Gideon Rosen, "Skepticism about Moral Responsibility" (2004); William FitzPatrick (2008); G. A. Cohen, "Casting the First Stone" (2006); Patrick Todd (2019)',
    recallAnchor: 'Wrong act ≠ blameworthy agent (ignorance test) ≠ speaker’s standing to blame (hypocrisy/business conditions).',
  },

  // 7. POPULATION ETHICS, FUTURE GENERATIONS & MORAL STATUS
  {
    id: 'eth-arrhenius-procreative-asymmetry',
    name: 'Arrhenius Impossibility & Procreative Asymmetry',
    tier: 'Expert',
    subfield: SF.population,
    definition:
      'Gustaf Arrhenius’s mathematical proof that no coherent population axiology satisfies basic intuitions simultaneously, intersecting with the Procreative Asymmetry (wrong to create miserable lives, no symmetrical duty to create happy ones).',
    intuitiveAnalogy:
      'Imagine three reasonable wishes for a tax code—flat rates, zero poverty, high revenue—that are algebraically impossible together. Arrhenius proved the same for population ethics: avoiding the Repugnant Conclusion forces even worse paradoxes like the *Sadistic Conclusion* or *Anti-Egalitarianism*.',
    mechanism:
      'Total Utilitarianism yields the Repugnant Conclusion; Average Utilitarianism yields the "Egyptology Objection" (one ecstatic hermit makes adding modestly happy people bad) and advises creating miserable lives if the existing population is even worse off; Critical-Level Utilitarianism creates the Sadistic Conclusion (better to add a few tortured lives than many mildly positive lives below critical level *c*).',
    nuanceAndEdgeCases:
      'Jeff McMahan and Jan Narveson examine the Procreative Asymmetry (why preventing suffering gives reasons against creating lives while creating happiness doesn’t generate symmetrical duties); John Broome (Weighing Lives) shows Neutrality + Asymmetry triggers mathematical contradiction via transitivity.',
    argueAndTeachPlaybook:
      'Draw the impossibility triangle: Total -> Repugnant Conclusion; Average -> Egyptology + Reverse Repugnant; Critical-Level -> Sadistic Conclusion. Nobody escapes unscathed without giving up a deeply held intuition!',
    linkedConceptIds: ['parfit-repugnant-nonidentity', 'eth-normative-uncertainty', 'eth-taurek-numbers-aggregation'],
    linkedSuiteIds: ['axiology', 'applied-philosophy'],
    primarySource: 'Derek Parfit, Reasons and Persons (1984, Part IV); Gustaf Arrhenius, Population Ethics; John Broome, Weighing Lives (2004)',
    recallAnchor: 'Total -> Repugnant; Average -> Egyptology; Critical-level -> Sadistic; Asymmetry clashes with Neutrality.',
  },
  {
    id: 'eth-moral-patienthood-animals',
    name: 'Moral Patienthood, Sentience & Fellow Creatures',
    tier: 'Basic',
    subfield: SF.population,
    definition:
      'Debates over which entities possess moral status (sentient capacity to suffer, Tom Regan’s "subjects-of-a-life," or Christine Korsgaard’s Kantian defense of animals as ends-in-themselves) alongside Shelly Kagan’s causal-inefficacy puzzle for consumer ethics.',
    intuitiveAnalogy:
      'A thermostat reacts to heat without caring how it feels; a pig or crow has a welfare of its own—things can go well or badly *for it*. Even if one consumer boycott looks too tiny to change farm output, expected-threshold effects still assign massive expected harm.',
    mechanism:
      'Peter Singer grounds equal consideration in Benthamite sentience ("Can they suffer?"); Tom Regan replaces utilitarianism with inherent deontological rights for subjects-of-a-life; Korsgaard argues human practical reason legislates protection for all creatures pursuing natural goods; Kagan solves the "no difference" objection via probabilistic tipping-point thresholds.',
    nuanceAndEdgeCases:
      'Korsgaard’s *Fellow Creatures* breaks dramatically with traditional Kantian orthodoxy (Kant treated cruelty to animals merely as an indirect duty damaging human sympathy, whereas Korsgaard argues our own animal nature gives us standing to value animal ends directly).',
    argueAndTeachPlaybook:
      'Contrast Kant’s *indirect duty* view (Lectures on Ethics) with Korsgaard’s *direct Kantian standing* for animals (Fellow Creatures, 2018), then test students with Kagan’s "chicken threshold" expected-utility calculation.',
    linkedConceptIds: ['kant-categorical-imperative', 'eth-contractarianism-vs-contractualism', 'eth-act-rule-collapse'],
    linkedSuiteIds: ['applied-philosophy', 'ai-ethics'],
    primarySource: 'Peter Singer, Animal Liberation (1975); Tom Regan, The Case for Animal Rights (1983); Christine Korsgaard, Fellow Creatures (2018); Shelly Kagan (2011)',
    recallAnchor: 'Singer (sentience), Regan (subjects-of-a-life rights), Korsgaard (Kantian animal ends); Kagan solves consumer impotence via thresholds.',
  },
  {
    id: 'eth-climate-future-discounting',
    name: 'Intergenerational Justice, Discounting & Moral Storm',
    tier: 'Intermediate',
    subfield: SF.population,
    definition:
      'The ethics of long-term obligations to future generations, separating legitimate *growth/opportunity-cost discounting* from indefensible *pure time preference*, alongside Stephen Gardiner’s "Perfect Moral Storm."',
    intuitiveAnalogy:
      'Putting $100 in the bank instead of spending it on someone today makes sense if future people will be richer; treating a child born in 2150 as morally half as valuable as a child born today solely because of the calendar date is mere temporal prejudice.',
    mechanism:
      'Frank Ramsey and Derek Parfit argue pure time preference (utility discount rate δ > 0 purely for distance in time) violates impartial moral equality, whereas a consumption discount rate (Ramsey equation r = δ + ηg) legitimately reflects declining marginal utility if future generations are wealthier.',
    nuanceAndEdgeCases:
      'Stephen Gardiner diagnoses climate inaction as a "Perfect Moral Storm" converging three structural traps: global spatial dispersion (tragedy of the commons), intergenerational buck-passing (present can pass costs indefinitely forward), and theoretical inadequacy (Non-Identity Problem + uncertainty).',
    argueAndTeachPlaybook:
      'Make students separate δ (pure time preference—morally dubious except for existential-extinction risk) from ηg (economic growth adjustment) when debating Stern vs. Nordhaus climate models!',
    linkedConceptIds: ['parfit-repugnant-nonidentity', 'eth-arrhenius-procreative-asymmetry', 'eth-normative-uncertainty'],
    linkedSuiteIds: ['applied-philosophy', 'emerging-philosophy'],
    primarySource: 'Derek Parfit, Reasons and Persons (1984, Appendix F); John Broome, Climate Matters (2012); Stephen Gardiner, A Perfect Moral Storm (2011)',
    recallAnchor: 'Growth discounting ≠ pure time preference; Gardiner’s Perfect Moral Storm = spatial + intergenerational + theoretical traps.',
  },
];
