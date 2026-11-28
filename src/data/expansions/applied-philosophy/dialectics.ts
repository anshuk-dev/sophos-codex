import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
  TeachingScript,
} from '../../../types/philosophy.ts';

export const addedChains: ConceptualChain[] = [
  {
    id: 'bioethics-end-of-life-research-chain',
    title: 'From Clinical Consent to Research Equipoise & Pandemic Triage',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    arcSummary:
      'Traces how biomedical ethics expanded from individual clinical refusal and end-of-life intention distinctions into human-subjects research regulation and population-level scarce-resource triage.',
    synthesisTakeaway:
      'Individual consent remains foundational (Nuremberg/Canterbury), yet clinical uncertainty requires community equipoise (Freedman) and catastrophic scarcity compels transparent prioritarian triage rules (Emanuel et al.).',
    linkedConceptIds: [
      'informed-consent-disclosure-standards',
      'rachels-active-passive-euthanasia',
      'doctrine-of-double-effect-bioethics',
      'clinical-equipoise-research-ethics',
      'placebo-controls-standard-of-care',
      'scarce-resource-triage-qalys',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Informed Consent Disclosure Standards',
        thinkerOrText: 'Canterbury v. Spence (1972) / Beauchamp & Childress',
        claim:
          'Disclosure shifts from physician-guild custom toward what a reasonable or specific patient needs to exercise authentic self-governance.',
        transitionWhy:
          'When patients are conscious and competent, autonomy governs treatment—but critical illness raises life-or-death withdrawal questions.',
      },
      {
        stepNumber: 2,
        label: 'Active vs. Passive Euthanasia & Bare Difference',
        thinkerOrText: 'James Rachels, "Active and Passive Euthanasia" (1975)',
        claim:
          'Holding motives and outcomes fixed (Smith vs. Jones), killing is not inherently worse than intentionally letting die.',
        transitionWhy:
          'Defenders of clinical limits respond that palliative care differs via intention versus mere foresight.',
      },
      {
        stepNumber: 3,
        label: 'Doctrine of Double Effect in Palliative Care',
        thinkerOrText: 'Aquinas / Philippa Foot / Warren Quinn',
        claim:
          'High-dose analgesia foreseeably hastening death is permissible when pain relief—not death—is the intended end or causal means.',
        transitionWhy:
          'Beyond individual bedside care, experimenting on human subjects exposes structural conflicts between knowledge and patient welfare.',
      },
      {
        stepNumber: 4,
        label: 'Belmont Framework & Clinical Equipoise',
        thinkerOrText: 'Belmont Report (1979) / Benjamin Freedman (1987)',
        claim:
          'Randomized trials are ethically justified only while genuine uncertainty persists across the expert clinical community.',
        transitionWhy:
          'When trials move to resource-poor regions, global disparities challenge what counts as an ethically permissible control arm.',
      },
      {
        stepNumber: 5,
        label: 'Global Placebo Controls & Exploitation',
        thinkerOrText: 'Marcia Angell (1997) / Declaration of Helsinki',
        claim:
          'Using placebo instead of globally proven care risks double-standard exploitation unless compelling science and non-irreversible harm hold.',
        transitionWhy:
          'When acute pandemics exhaust ventilators and ICU beds everywhere, allocation cannot rely on individualized consent alone.',
      },
      {
        stepNumber: 6,
        label: 'Pandemic Triage & Anti-Ableist Priority',
        thinkerOrText: 'Emanuel et al. (NEJM, 2020) / John Harris',
        claim:
          'Scarce-resource triage combines saving most lives/life-years with instrumental worker priority and fair lotteries while guarding against QALY disability bias.',
        transitionWhy:
          'Completes the arc from one patient’s refusal right to population-scale justice under lethal scarcity.',
      },
    ],
  },
  {
    id: 'bioethics-beginnings-enhancement-chain',
    title: 'Beginnings of Life, Precedent Autonomy & Genetic Enhancement',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    arcSummary:
      'Follows moral status and reproductive/surrogate agency from fetal personhood and deprivation arguments through surrogate standards to genetic selection and enhancement.',
    synthesisTakeaway:
      'Bioethics repeatedly tests whether moral status tracks present psychological capacities, future-oriented deprivation, or unchosen biological giftedness.',
    linkedConceptIds: [
      'right-to-life-vs-unjust-killing',
      'marquis-flo-vs-warren-personhood',
      'surrogate-substituted-judgment-best-interests',
      'human-enhancement-procreative-beneficence',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Bodily Rights Concession',
        thinkerOrText: 'Judith Jarvis Thomson (1971)',
        claim:
          'Even granting fetal personhood, the right to life does not confer an unlimited right to another person’s bodily support.',
        transitionWhy:
          'Other philosophers resist bypassing personhood and seek direct criteria for who counts as a moral person.',
      },
      {
        stepNumber: 2,
        label: 'Psychological Personhood Criteria',
        thinkerOrText: 'Mary Anne Warren (1973)',
        claim:
          'Moral personhood requires active cognitive traits (consciousness, reasoning, self-concept), excluding early fetuses.',
        transitionWhy:
          'If cognitive criteria threaten infants or sleeping humans, critics seek an alternative account of why killing is wrong.',
      },
      {
        stepNumber: 3,
        label: 'Future-Like-Ours Deprivation',
        thinkerOrText: 'Don Marquis (1989)',
        claim:
          'Killing is prima facie wrong because it deprives the victim of a valuable future-like-ours—which early fetuses already possess.',
        transitionWhy:
          'Later in life, neurodegenerative decline reverses the trajectory: psychological personhood wanes while past autonomous values persist.',
      },
      {
        stepNumber: 4,
        label: 'Surrogate Hierarchy & Precedent Autonomy',
        thinkerOrText: 'Buchanan & Brock (1989) / Ronald Dworkin (1993)',
        claim:
          'Surrogates honor advance directives and substituted judgment before defaulting to best interests—though experiential well-being in dementia complicates strict precedent autonomy.',
        transitionWhy:
          'Advances in genomics shift the focus upstream from choosing treatment at life’s end to selecting traits before life begins.',
      },
      {
        stepNumber: 5,
        label: 'Procreative Beneficence vs. Giftedness',
        thinkerOrText: 'Julian Savulescu (2001) / Michael Sandel (2007)',
        claim:
          'Savulescu obligates parents to select the best expected genetic life, while Sandel warns designer mastery erodes humility, openness to the unbidden, and solidarity.',
        transitionWhy:
          'Connects reproductive autonomy directly to debates over human nature and social equality.',
      },
    ],
  },
  {
    id: 'animal-ethics-political-turn-chain',
    title: 'From Indirect Duties to Political Citizenship in Animal Ethics',
    subfield: 'Animal Ethics & Moral Status',
    arcSummary:
      'Maps the evolution of animal philosophy from Kant’s indirect duties through sentientist utility, inherent rights, neo-Kantian fellow-creatures, capabilities, and Zoopolis citizenship.',
    synthesisTakeaway:
      'Contemporary animal ethics moves beyond negative duties against cruelty toward affirmative political, relational, and species-specific theories of justice.',
    linkedConceptIds: [
      'equal-consideration-vs-subjects',
      'argument-from-marginal-cases',
      'korsgaard-fellow-creatures',
      'nussbaum-nonhuman-capabilities',
      'donaldson-kymlicka-zoopolis',
      'wild-animal-suffering-intervention',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Orthodox Kantian Indirect Duties',
        thinkerOrText: 'Immanuel Kant, Lectures on Ethics',
        claim:
          'Non-rational animals are not ends-in-themselves; mistreating them is wrong only because it desensitizes humans toward human neighbors.',
        transitionWhy:
          'Bentham and Singer attack rationalist exclusion as arbitrary speciesism once sentience is recognized.',
      },
      {
        stepNumber: 2,
        label: 'Utilitarian Sentientism & Species Overlap',
        thinkerOrText: 'Peter Singer (1975)',
        claim:
          'Equal consideration of suffering applies across species lines, exposing cognitive exclusion via the Argument from Marginal Cases.',
        transitionWhy:
          'Aggregation permits painless killing and replacement ("Logic of the Larder"), prompting deontological protection.',
      },
      {
        stepNumber: 3,
        label: 'Subjects-of-a-Life Inherent Value',
        thinkerOrText: 'Tom Regan (1983)',
        claim:
          'Animals with psychological continuity hold equal inherent value and inviolable rights against utilitarian sacrifice.',
        transitionWhy:
          'Kantian scholars ask whether Kantianism itself can ground direct animal duties without abandoning rational constructivism.',
      },
      {
        stepNumber: 4,
        label: 'Kantian Fellow Creatures',
        thinkerOrText: 'Christine Korsgaard (2018)',
        claim:
          'Because animals pursue their own natural good, rational self-legislators must accord fellow creatures end-in-itself standing.',
        transitionWhy:
          'Moving from moral theory into political justice asks what specific lives and institutions society owes nonhuman animals.',
      },
      {
        stepNumber: 5,
        label: 'Species-Norm Capabilities',
        thinkerOrText: 'Martha Nussbaum (2006, 2022)',
        claim:
          'Justice requires securing central flourishing capabilities tailored to each species’ characteristic form of life.',
        transitionWhy:
          'Still leaves open how duties differ toward pets, urban wildlife, and untouched wild ecosystems.',
      },
      {
        stepNumber: 6,
        label: 'Zoopolis & Wild-Suffering Limits',
        thinkerOrText: 'Donaldson & Kymlicka (2011) / Horta / McMahan',
        claim:
          'Zoopolis differentiates domesticated co-citizens, liminal denizens, and sovereign wild communities—framing debates over assisting wild animals.',
        transitionWhy:
          'Establishes a mature political philosophy of interspecies coexistence.',
      },
    ],
  },
  {
    id: 'environmental-axiological-arc-chain',
    title: 'Environmental Axiology & the Climate Justice Challenge',
    subfield: 'Environmental & Climate Ethics',
    arcSummary:
      'Traces environmental philosophy from anthropocentric conservation through Routley’s Last Man, Taylor’s biocentrism, Rolston’s systemic value, and Gardiner/Broome/Guha on justice.',
    synthesisTakeaway:
      'Environmental ethics must defend non-instrumental natural value without erasing human inequality, intergenerational justice, or postcolonial livelihoods.',
    linkedConceptIds: [
      'land-ethic-vs-deep-ecology',
      'routley-last-man-argument',
      'taylor-biocentric-egalitarianism',
      'rolston-systemic-objective-value',
      'bookchin-social-ecology',
      'guha-environmentalism-of-poor',
      'gardiner-perfect-moral-storm',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Refuting Pure Instrumentalism',
        thinkerOrText: 'Richard Routley, "Last Man Argument" (1973)',
        claim:
          'Destroying non-sentient nature when no human survives to suffer proves non-instrumental value resides outside human welfare.',
        transitionWhy:
          'Establishes *that* nature holds non-instrumental worth, leaving open *what* in nature holds it: organisms or whole ecosystems?',
      },
      {
        stepNumber: 2,
        label: 'Biocentric Individualism',
        thinkerOrText: 'Paul W. Taylor, Respect for Nature (1986)',
        claim:
          'Every individual organism is a teleological center of life with equal inherent worth, ordered by priority rules for basic vs. non-basic needs.',
        transitionWhy:
          'Ecosystem and species conservationists object that protecting endangered lineages requires valuing wholes beyond individual organisms.',
      },
      {
        stepNumber: 3,
        label: 'Systemic & Projective Value',
        thinkerOrText: 'Holmes Rolston III, Environmental Ethics (1988)',
        claim:
          'Species carry historical value and ecosystems carry generative systemic value—making extinction morally catastrophic.',
        transitionWhy:
          'Radical political ecologists argue purely axiological debates conceal human class power and imperialism.',
      },
      {
        stepNumber: 4,
        label: 'Social Ecology & Postcolonial Critique',
        thinkerOrText: 'Murray Bookchin (1982) / Ramachandra Guha (1989)',
        claim:
          'Bookchin links ecological destruction to social hierarchies, while Guha exposes how human-free wilderness preserves harm poor agrarian communities.',
        transitionWhy:
          'Global warming fuses ecological integrity with stark intergenerational and economic justice across centuries.',
      },
      {
        stepNumber: 5,
        label: 'Perfect Moral Storm & Pure Time Discounting',
        thinkerOrText: 'Stephen Gardiner (2011) / John Broome (2012)',
        claim:
          'Spatial dispersion, intergenerational buck-passing, and unjust pure time discounting tempt present generations into moral corruption.',
        transitionWhy:
          'Synthesizes nature’s intrinsic/systemic value with concrete political and economic duties toward distant future persons.',
      },
    ],
  },
  {
    id: 'jurisprudence-authority-natural-law-chain',
    title: 'Normativity, Sources & Authority in General Jurisprudence',
    subfield: 'General Jurisprudence & Legal Authority',
    arcSummary:
      'Follows modern analytic jurisprudence from Legal Realism and Kelsen’s Grundnorm through Hart, Radbruch, Finnis’s focal meaning, and Raz’s Service Conception.',
    synthesisTakeaway:
      'The central dispute shifts from "What rules exist?" to "How can positive social rules create genuine exclusionary practical reasons without collapsing into unexamined moralism?"',
    linkedConceptIds: [
      'legal-realism-holmes-llewellyn',
      'kelsen-pure-theory-grundnorm',
      'hart-secondary-rules',
      'radbruch-formula-wicked-law',
      'finnis-new-natural-law',
      'raz-service-conception-authority',
      'exclusive-vs-inclusive-positivism',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Realist Prediction & Skepticism',
        thinkerOrText: 'Holmes (1897) / Karl Llewellyn (1930)',
        claim:
          'Law for the "bad man" is a prediction of what courts will do in fact, exposing formalism’s inability to account for judicial choice.',
        transitionWhy:
          'Reduction to mere empirical predictions misses law’s internal normative language of "ought" and jurisdiction.',
      },
      {
        stepNumber: 2,
        label: 'Kelsen’s Pure Theory & Grundnorm',
        thinkerOrText: 'Hans Kelsen, Pure Theory of Law (1934/1960)',
        claim:
          'Normative validity flows down a hierarchical Stufenbau anchored by a presupposed transcendental Grundnorm, purified of sociology and morals.',
        transitionWhy:
          'Hart rejects Kelsen’s non-empirical Grundnorm in favor of an observable social Rule of Recognition—raising the question of wicked statutes.',
      },
      {
        stepNumber: 3,
        label: 'Radbruch’s Threshold of Injustice',
        thinkerOrText: 'Gustav Radbruch (1946)',
        claim:
          'While positive law normally beats ordinary injustice for legal certainty, intolerably unjust or equality-denying decrees forfeit legal validity.',
        transitionWhy:
          'Contemporary natural law seeks a systematic Thomistic defense compatible with analytic clarity.',
      },
      {
        stepNumber: 4,
        label: 'New Natural Law & Focal Meaning',
        thinkerOrText: 'John Finnis, Natural Law and Natural Rights (1980)',
        claim:
          'Law’s focal case serves the common good and seven basic goods; wicked regimes are peripheral, defective legal systems.',
        transitionWhy:
          'Positivists answer by clarifying why law must be identifiable strictly by social sources precisely *so* it can serve as an authority.',
      },
      {
        stepNumber: 5,
        label: 'Raz’s Service Conception & Sources Thesis',
        thinkerOrText: 'Joseph Raz (1979, 1986)',
        claim:
          'Law claims legitimate authority via pre-emptive exclusionary reasons under the Normal Justification Thesis—requiring exclusive reliance on social sources.',
        transitionWhy:
          'Polarizes positivism into Razian Exclusivists versus Hartian/Coleman Inclusivists over constitutional moral clauses.',
      },
    ],
  },
  {
    id: 'punishment-tort-justification-chain',
    title: 'Institutional Aim, Communication & Bilateral Repair in Law',
    subfield: 'Punishment, Criminal & Tort Justice',
    arcSummary:
      'Traces legal accountability from the utilitarian/retributivist impasse through Hart’s mixed two-level theory, Feinberg/Duff communicative condemnation, restorative justice, and tort corrective justice.',
    synthesisTakeaway:
      'Both criminal and private law resist pure forward-looking deterrence by anchoring liability in voluntary agency, moral communication, and bilateral victim-wrongdoer correlativity.',
    linkedConceptIds: [
      'hart-prolegomenon-punishment',
      'mens-rea-moral-luck-criminal',
      'expressive-communicative-punishment',
      'restorative-justice-paradigm',
      'corrective-justice-tort-law',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Two-Level Institutional Separation',
        thinkerOrText: 'John Rawls (1955) / H.L.A. Hart (1959)',
        claim:
          'The General Justifying Aim of punishment is crime prevention, while Distribution strictly requires voluntary guilt (mens rea) and proportionality.',
        transitionWhy:
          'Resultant moral luck puzzles why completed crimes draw stiffer penalties than identical attempts—and deterrence fails to capture moral blame.',
      },
      {
        stepNumber: 2,
        label: 'Expressive Reprobation',
        thinkerOrText: 'Joel Feinberg (1965)',
        claim:
          'Punishment differs from mere administrative fees by expressing authoritative public moral condemnation of the crime.',
        transitionWhy:
          'One-way condemnation risks lecturing passive objects unless transformed into reciprocal moral dialogue.',
      },
      {
        stepNumber: 3,
        label: 'Communicative Secular Penance',
        thinkerOrText: 'R.A. Duff (2001)',
        claim:
          'Liberal punishment calls fellow citizens to answer for public wrongs, using proportional burdens as communicative secular penance.',
        transitionWhy:
          'Restorative critics warn state-centered prosecution sidelines concrete victims and community repair.',
      },
      {
        stepNumber: 4,
        label: 'Restorative Reintegrative Shaming',
        thinkerOrText: 'John Braithwaite (1989) / Howard Zehr',
        claim:
          'Accountability circles condemn the harmful deed while reintegrating the offender through direct reparation to harmed persons.',
        transitionWhy:
          'Parallel structural reasoning illuminates why private tort litigation links plaintiff and defendant bilaterally.',
      },
      {
        stepNumber: 5,
        label: 'Corrective Justice in Tort Law',
        thinkerOrText: 'Jules Coleman (1992) / Ernest Weinrib / Arthur Ripstein',
        claim:
          'Wrongful loss generates a correlative bilateral obligation on the injurer to repair that specific victim, opposing economic deterrence fragmentation.',
        transitionWhy:
          'Unifies public criminal censure and private tort repair around responsible human agency.',
      },
    ],
  },
  {
    id: 'just-war-traditional-to-revisionist-chain',
    title: 'From Walzerian Symmetry to Revisionist Moral Liability',
    subfield: 'Just War Theory & Intervention',
    arcSummary:
      'Follows just war philosophy from Walzer’s Legalist Paradigm and Moral Equality of Combatants through Humanitarian Intervention, Jus Post Bellum, and McMahan’s revisionist critique.',
    synthesisTakeaway:
      'The decisive fault line separates Walzer’s collective-institutional separation of ad bellum from in bello against McMahan’s reduction of wartime killing to individual moral liability.',
    linkedConceptIds: [
      'walzer-moral-equality-combatants',
      'jus-post-bellum-humanitarian-intervention',
      'walzer-supreme-emergency',
      'mcmahan-revisionist-just-war',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Legalist Paradigm & Moral Equality',
        thinkerOrText: 'Michael Walzer, Just and Unjust Wars (1977)',
        claim:
          'Jus ad bellum binds states, whereas jus in bello grants symmetric combatant permissions and requires strict noncombatant immunity.',
        transitionWhy:
          'Sovereignty shields states from aggression—yet mass genocide inside borders forces exceptions to non-intervention.',
      },
      {
        stepNumber: 2,
        label: 'Humanitarian Intervention & R2P',
        thinkerOrText: 'Walzer (Ch. 6) / ICISS Responsibility to Protect (2001)',
        claim:
          'Sovereignty is conditional; conscience-shocking atrocities permit external intervention subject to necessity and proportionality.',
        transitionWhy:
          'Stopping an atrocity or aggression leaves open how victory must end without sowing future resentment.',
      },
      {
        stepNumber: 3,
        label: 'Jus Post Bellum & Supreme Emergency',
        thinkerOrText: 'Brian Orend (2006) / Walzer (Ch. 16)',
        claim:
          'War morality extends into reconstructive peace terms (jus post bellum), while rare imminent existential crises test dirty-hands exceptions.',
        transitionWhy:
          'Analytic ethicists challenge Walzer’s foundational premise: how can an aggressor soldier hold an equal moral right to kill a defender?',
      },
      {
        stepNumber: 4,
        label: 'Rejection of Independent Jus in Bello',
        thinkerOrText: 'Jeff McMahan, Killing in War (2009)',
        claim:
          'Moral permission to kill in war derives from interpersonal self-defense: unjust combatants pose wrongful threats and are morally liable, while just defenders are innocent.',
        transitionWhy:
          'Forces revisionists to explain why symmetric laws of war should still remain legally enforced for pragmatic reasons.',
      },
      {
        stepNumber: 5,
        label: 'Two-Level Deep Morality vs. Laws of War',
        thinkerOrText: 'McMahan (2009), Ch. 3 & 5',
        claim:
          'Deep morality is radically asymmetric, yet pragmatic international law retains symmetric combatant protections to restrain wartime brutality under uncertainty.',
        transitionWhy:
          'Clarifies how ideal moral liability coexists with prudent institutional war conventions.',
      },
    ],
  },
  {
    id: 'applied-professions-infosphere-chain',
    title: 'Institutional Role-Morality: Markets, Engineering & the Infosphere',
    subfield: 'Business, Engineering, Information & Research Ethics',
    arcSummary:
      'Connects corporate governance (Friedman, Freeman, Bowie, Heath), engineering experimentation and whistleblowing (Martin & Schinzinger, De George), research integrity, and Floridi’s information ethics.',
    synthesisTakeaway:
      'Applied institutional ethics replaces vague appeals to private benevolence with structural role-duties: market efficiency constraints, experimental public consent, scientific truth, and infosphere stewardship.',
    linkedConceptIds: [
      'friedman-shareholder-vs-freeman-stakeholder',
      'bowie-kantian-capitalism',
      'heath-market-failures-approach',
      'engineering-social-experimentation',
      'whistleblowing-loyalty-dissent',
      'research-integrity-ffp-coi',
      'floridi-infosphere-entropy',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Shareholder Agency vs. Stakeholder Balance',
        thinkerOrText: 'Milton Friedman (1970) / R. Edward Freeman (1984)',
        claim:
          'Friedman confines executives to shareholder profit within law and ethical custom, while Freeman mandates balancing value across all constitutive stakeholders.',
        transitionWhy:
          'Critics seek deeper moral grounding than strategic stakeholder management or arbitrary charity.',
      },
      {
        stepNumber: 2,
        label: 'Kantian Side-Constraints & Market Failures',
        thinkerOrText: 'Norman Bowie (1999) / Joseph Heath (2014)',
        claim:
          'Bowie enforces non-deception and meaningful work, while Heath bars firms from exploiting externalities, monopolies, and information asymmetries.',
        transitionWhy:
          'Even compliant firms launch complex physical systems that expose citizens to unconsented technical hazards.',
      },
      {
        stepNumber: 3,
        label: 'Engineering as Social Experimentation',
        thinkerOrText: 'Martin & Schinzinger (1983/2005)',
        claim:
          'Engineers design live societal experiments without IRBs, requiring diligent monitoring and public risk disclosure.',
        transitionWhy:
          'When management suppresses fatal risk alerts, engineers face acute conflicts between loyalty and public safety.',
      },
      {
        stepNumber: 4,
        label: 'Permissible vs. Obligatory Whistleblowing',
        thinkerOrText: 'Richard De George (1982)',
        claim:
          'External dissent becomes permissible after internal escalation fails on serious harm, and obligatory with solid evidence and likely efficacy.',
        transitionWhy:
          'Scientific and digital knowledge systems rely equally on trustworthy data stewardship and epistemic norms.',
      },
      {
        stepNumber: 5,
        label: 'Research Integrity: FFP & COI Governance',
        thinkerOrText: 'David Resnik (1998) / ICMJE / OSTP',
        claim:
          'Truthfulness bars Fabrication, Falsification, and Plagiarism while managing financial conflicts and fair authorship credit.',
        transitionWhy:
          'Digital automation expands moral stewardship beyond human data producers to the informational fabric itself.',
      },
      {
        stepNumber: 6,
        label: 'Ontocentric Information Ethics',
        thinkerOrText: 'Luciano Floridi (2013)',
        claim:
          'The four laws of information ethics require preventing and removing ontological entropy across all entities in the infosphere.',
        transitionWhy:
          'Unifies corporate, engineering, scientific, and digital ethics under custodial responsibility for shared human-informational worlds.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'marquis-flo-abortion-arg',
    title: 'Marquis’s Future-Like-Ours Deprivation Argument',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    proponent: 'Don Marquis',
    sourceWork: '"Why Abortion Is Immoral" (Journal of Philosophy, 1989)',
    premises: [
      'P1 (Explanatory Test): The best explanation of why killing an adult human is prima facie gravely wrong is not the effect on others, nor the victim’s past desires, but the loss of all experiences, projects, and enjoyments of their valuable future.',
      'P2 (Generalization): Any being possessing a valuable Future-Like-Ours (FLO) suffers an equivalent fundamental loss when killed.',
      'P3 (Biological Continuity): Standard human fetuses already possess a biological trajectory toward a valuable FLO.',
    ],
    bridgeRule:
      'Moral Wrongness via Deprivation: If deprivation of an FLO makes killing standard adults seriously wrong, then anything sharing an FLO falls under the same prima facie prohibition.',
    conclusion:
      'Abortion is prima facie seriously morally wrong on the exact same basis as killing adult human beings, without needing to prove present psychological personhood.',
    steelmanVersion:
      'Marquis bypasses intractable metaphysical fights over "when personhood begins" by unifying standard intuitions about why killing infants, sleeping adults, and temporarily comatose patients is gravely wrong.',
    classicObjection:
      'Contraception & Non-Identity Reply (Alistair Norcross) + Time-Relative Interest Account (Jeff McMahan): Why doesn’t contraception deprive a sperm-egg pair of an FLO, and how can an un-minded zygote suffer a personal loss before psychological continuity begins?',
    counterReply:
      'Marquis answers that prior to conception there is no single determinate individual subject who could be the victim of deprivation; once fertilization establishes a determinate organism, *that* individual would have experienced the FLO.',
    seminarDebateMove:
      'Concede Marquis’s deprivation premise momentarily, then apply McMahan’s Time-Relative Interest test or Thomson’s bodily-rights distinction: loss of a future still doesn’t grant a property claim over another’s uterus.',
    teachingAnalogy:
      'Burning down a concert hall before the symphony starts doesn’t interrupt notes currently playing—yet it destroys the entire evening’s music.',
  },
  {
    id: 'rachels-active-passive-arg',
    title: 'Rachels’s Bare-Difference Argument on Active vs. Passive Euthanasia',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    proponent: 'James Rachels',
    sourceWork: '"Active and Passive Euthanasia" (NEJM, 1975)',
    premises: [
      'P1 (Equivalence Pair): Smith drowns his cousin for inheritance (active killing); Jones watches his cousin accidentally slip and intentionally lets him drown for inheritance (passive letting die).',
      'P2 (Moral Parity Intuition): Both Smith and Jones act equally monstrously despite the active/passive difference.',
      'P3 (Controlled Comparison): Therefore, the bare distinction between killing and letting die has no intrinsic moral significance once motive, certainty, and outcome are held constant.',
      'P4 (Clinical Suffering): In terminal cases where death is already chosen as merciful, passive starvation/withdrawal often prolongs agony far beyond humane active euthanasia.',
    ],
    bridgeRule:
      'Methodological Isolation: If variable X (active vs. passive) makes no moral difference in a controlled pair, X cannot justify a blanket clinical prohibition.',
    conclusion:
      'The bare active/passive distinction cannot justify prohibiting active voluntary euthanasia while permitting passive withdrawal of life support.',
    steelmanVersion:
      'Rachels isn’t endorsing involuntary murder; he isolates *one* variable in medical policy to prove that prolonging terminal pain via slow withdrawal is often crueler than swift mercy when death is sought.',
    classicObjection:
      'Steinbock & Foot Reply: Rachels’s Smith/Jones pair compares two *murderous* agents violating rescue duties, whereas doctors withdrawing futile ventilators lack lethal intent and respect patients’ refusal of burdensome invasion.',
    counterReply:
      'Rachels replies that even if doctors have humane motives, humane motives apply equally to both active and passive euthanasia—so when death is genuinely best, active means remain more compassionate.',
    seminarDebateMove:
      'Ask opponents: "In a terminal ICU case where both doctor and patient want peaceful death tonight, what moral value is served by stretching dying across four agonizing days of dehydration?"',
    teachingAnalogy:
      'Comparing two identically motivated saboteurs: one cuts the brake line (active), one refuses to warn the driver of a broken brake line he caused no part of—both bear identical guilt.',
  },
  {
    id: 'freedman-clinical-equipoise-arg',
    title: 'Freedman’s Argument for Clinical Equipoise Over Theoretical Equipoise',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    proponent: 'Benjamin Freedman',
    sourceWork: '"Equipoise and the Ethics of Clinical Research" (NEJM, 1987)',
    premises: [
      'P1 (Therapeutic Duty): Physicians enrolling patients in clinical trials retain a fiduciary duty not to assign any patient to a known inferior treatment.',
      'P2 (Collapse of Theoretical Equipoise): Requiring an individual investigator to maintain exact 50/50 personal indifference (theoretical equipoise) shatters the moment preliminary hints, anecdotes, or trial arms tilt slightly—making rigorous RCTs practically impossible.',
      'P3 (Community Standard): Clinical equipoise exists whenever honest, well-informed disagreement persists across the expert medical community regarding which arm is superior.',
    ],
    bridgeRule:
      'Epistemic Threshold of Non-Inferiority: Individual clinicians properly defer to collective medical uncertainty until statistical rigor settles community consensus.',
    conclusion:
      'Clinical equipoise—not fragile individual theoretical equipoise—is the proper ethical condition permitting randomized controlled clinical trials.',
    steelmanVersion:
      'Freedman rescues randomized medicine from ethical paralysis without compromising patient protection: a hunch by one doctor does not prove inferiority; only community-decisive evidence terminates a trial.',
    classicObjection:
      'Miller & Brody Critique: Clinical trials inevitably perform non-therapeutic protocol procedures (extra biopsies, blinded randomization) governed by research-ethics non-exploitation rather than pure therapeutic fiduciary rules.',
    counterReply:
      'Freedman’s defenders grant distinct research risks require explicit consent, yet insist clinical equipoise remains essential whenever doctor-investigators treat ill patients hoping for therapeutic care.',
    seminarDebateMove:
      'Expose the trap when students demand single-doctor 50/50 agnosticism: show how stopping a trial at the first noisy 55/45 trend condemns millions of future patients to unproven treatments.',
    teachingAnalogy:
      'A jury isn’t dismissed simply because one juror leans toward one verdict after opening statements; deliberation continues until evidence persuades the institutional body.',
  },
  {
    id: 'korsgaard-fellow-creatures-arg',
    title: 'Korsgaard’s Kantian Argument for Direct Duties to Fellow Creatures',
    subfield: 'Animal Ethics & Moral Status',
    proponent: 'Christine M. Korsgaard',
    sourceWork: 'Fellow Creatures (2018), Ch. 6–8',
    premises: [
      'P1 (Source of Value): Moral value is conferred by rational self-legislators when they endorse what is good-for sentient beings like themselves.',
      'P2 (Dual Aspects of Human Nature): Humans value themselves not solely as abstract rational legislators, but also as *animal* beings for whom pain, survival, and flourishing are final goods.',
      'P3 (Consistency of Legislation): Rational legislation cannot arbitrarily restrict protection of animal goods solely to our biological species without violating universality.',
    ],
    bridgeRule:
      'Passive vs. Active Citizenship in the Kingdom of Ends: One need not be able to *author* universal moral laws to be protected *by* them as a fellow creature.',
    conclusion:
      'Sentient nonhuman animals are ends-in-themselves to whom rational human agents owe direct moral duties—refuting Kant’s own indirect-duty restriction.',
    steelmanVersion:
      'Korsgaard preserves Kant’s constructivist metaethics (refusing brute realist moral properties floating in animals) while demonstrating from the inside why rational dignity encompasses all sentient fellow creatures.',
    classicObjection:
      'Orthodox Kantian Objection: Only autonomy capable of binding itself under the Moral Law possesses *Würde* (dignity) rather than *Preis* (price); non-rational animals lack moral personality.',
    counterReply:
      'Korsgaard answers that the *object* of legislative protection isn’t merely rational lawmaking itself, but the lived natural good of the sentient creatures we are—making every sentient creature’s final good count directly.',
    seminarDebateMove:
      'Ask an orthodox Kantian: "When I claim a moral right not to be tortured for fun, am I demanding protection solely for my faculty of universalizable logic, or for my aching sentient animal body?"',
    teachingAnalogy:
      'Adults alone draft traffic codes, yet toddlers crossing the street enjoy direct legal protection under the code rather than being treated like replaceable road cones.',
  },
  {
    id: 'routley-last-man-arg',
    title: 'Routley’s Last Man Argument Against Basic Human Chauvinism',
    subfield: 'Environmental & Climate Ethics',
    proponent: 'Richard Routley (Sylvan)',
    sourceWork: '"Is There a Need for a New, an Environmental, Ethic?" (1973)',
    premises: [
      'P1 (Scenario): The last surviving human being after a global catastrophe deliberately rigs a failsafe device to destroy all remaining non-sentient ecosystems and redwood forests immediately upon his own death.',
      'P2 (Zero Human Harm): By stipulation, no human (present or future) and no sentient creature suffers, loses resources, or experiences aesthetic deprivation from this destruction.',
      'P3 (Moral Verdict): The Last Man’s act is intuitively morally wrong.',
    ],
    bridgeRule:
      'Eliminative Counterexample: If an act is wrong while harming zero human/sentient welfare, then ethical frameworks grounding value exclusively in human or sentient interests are incomplete.',
    conclusion:
      'Non-human natural entities hold non-instrumental moral value independent of human utility or sentience, proving the need for a non-anthropocentric environmental ethic.',
    steelmanVersion:
      'Routley systematically strips away every contingent excuse (future descendants, air pollution, aesthetic spectators) to isolate pure non-instrumental ecological value.',
    classicObjection:
      'Thomas Hill Jr.’s Virtue Critique: What repels us in the Last Man isn’t violated "forest rights," but the destroyer’s arrogant, ungrateful character defect—meaning anthropocentric virtue ethics suffices.',
    counterReply:
      'Environmental axiologists reply that calling the Last Man’s vandalism "ingratitude" or "lack of appreciation" presupposes that ancient ecosystems genuinely *merit* appreciation—re-admitting their intrinsic natural worth.',
    seminarDebateMove:
      'Press the virtue objector: "If destroying plastic lawn flamingos left by no one feels silly rather than gravely wrong, why does burning the last redwood grove appall you? The object’s own value drives the virtue verdict."',
    teachingAnalogy:
      'Smashing the last masterpiece in an empty museum minutes before humanity ends feels wicked precisely because the painting matters—not just because someone else might buy a ticket.',
  },
  {
    id: 'gardiner-perfect-storm-arg',
    title: 'Gardiner’s Perfect Moral Storm & Moral Corruption Argument',
    subfield: 'Environmental & Climate Ethics',
    proponent: 'Stephen M. Gardiner',
    sourceWork: 'A Perfect Moral Storm (2011)',
    premises: [
      'P1 (Spatial Dispersion): Greenhouse emissions mix globally across sovereign states lacking global enforcement, creating collective-action free-riding.',
      'P2 (Intergenerational Asymmetry): Present generations reap fossil energy gains while shifting catastrophic impacts decades forward onto unborn generations powerless to reciprocate.',
      'P3 (Theoretical Deficit): Existing ethical, economic, and political theories falter under deep uncertainty, non-identity, and cross-century discounting.',
    ],
    bridgeRule:
      'Structural Temptation & Epistemic Rationalization: When self-interest aligns with structural buck-passing and conceptual fog, agents succumb to moral corruption.',
    conclusion:
      'Climate inaction is not merely a technical coordination failure, but an acute intergenerational moral tragedy masked by self-serving rationalization.',
    steelmanVersion:
      'Gardiner explains *why* intelligent democracies fail despite overwhelming climate science: unlike symmetric tragedy-of-the-commons games, intergenerational tyranny lacks bilateral feedback.',
    classicObjection:
      'Optimistic Growth Objection (Nordhaus / Lomborg): Future generations will be vastly richer technologically, so investing heavily in general growth today leaves them better able to adapt than aggressive near-term abatement.',
    counterReply:
      'Gardiner counters that treating irreversible climate tipping points as smoothly substitutable monetary growth exemplifies the very theoretical storm and moral corruption hiding catastrophic tail risks.',
    seminarDebateMove:
      'Draw the asymmetry matrix on the board: in a spatial commons, neighbors can sanction you tomorrow; in Gardiner’s generational storm, 22nd-century citizens cannot strike back against 21st-century voters.',
    teachingAnalogy:
      'A crooked landlord mortgaging an apartment building, spending the cash on champagne, and leaving structural collapse to tenants who won’t move in for fifty years.',
  },
  {
    id: 'raz-sources-authority-arg',
    title: 'Raz’s Authority Argument for Exclusive Legal Positivism',
    subfield: 'General Jurisprudence & Legal Authority',
    proponent: 'Joseph Raz',
    sourceWork: 'The Authority of Law (1979) & Ethics in the Public Domain (1994)',
    premises: [
      'P1 (Essential Claim): Every legal system necessarily claims legitimate practical authority over its subjects.',
      'P2 (Service Conception): To perform its mediating role under the Normal Justification Thesis, an authoritative directive must replace subjects’ messy underlying moral debates with an identifiable pre-emptive rule.',
      'P3 (Identification Constraint): If identifying *what the law is* required subjects to evaluate the very moral merits the directive was meant to settle, law could not function as a mediating authority.',
    ],
    bridgeRule:
      'Sources Thesis Requirement: Whatever can intelligibly claim practical authority must be identifiable by content-independent social facts alone.',
    conclusion:
      'Legal validity cannot depend on moral criteria (refuting both natural law and inclusive legal positivism); all valid law is determined exclusively by social sources.',
    steelmanVersion:
      'Unlike naive positivists, Raz links legal positivism *directly* to law’s moral-practical function of mediating disagreement—arguing exclusive social sources are an analytical prerequisite of claiming authority.',
    classicObjection:
      'Inclusive Positivist Reply (Jules Coleman / Wil Waluchow): Even if moral clauses in constitutions require moral judgment on narrow constitutional edges, ordinary statutes still settle 99% of disputes—and Raz confuses *making* authority claims with *maximizing* determinate ease.',
    counterReply:
      'Raz rejoins that any norm requiring substantive moral adjudication to verify its validity fails to be pre-emptive law yet; rather, constitutional moral terms empower courts to *create* determinate legal rules going forward.',
    seminarDebateMove:
      'Ask inclusive positivists: "If two citizens disagree over whether a tax statute is \'fundamentally unfair,\' and the law tells them \'apply whatever is fundamentally unfair,\' did the law settle their dispute or re-open it?"',
    teachingAnalogy:
      'Two disputing hikers hire an arbitrator to settle who carries the tent; if the arbitrator rules "Whoever morally deserves rest carries less," the hikers are right back to arguing.',
  },
  {
    id: 'hart-punishment-mixed-arg',
    title: 'Hart’s Mixed-Theory Separation of Aim and Distribution',
    subfield: 'Punishment, Criminal & Tort Justice',
    proponent: 'H.L.A. Hart',
    sourceWork: '"Prolegomenon to the Principles of Punishment" (1959)',
    premises: [
      'P1 (Institutional Question): Any rational public institution of coercion needs a forward-looking social justification—for criminal law, reducing socially harmful offenses.',
      'P2 (Failure of Pure Deterrence): Applying utilitarianism directly to *distribution* permits punishing the innocent ("telishment") or imposing disproportionate scapegoat penalties whenever net fear drops.',
      'P3 (Failure of Pure Retribution): Treating inflicted suffering as an intrinsic good regardless of crime reduction turns state coercion into blind cosmic vengeance.',
    ],
    bridgeRule:
      'Two-Level Division: Different normative principles govern the *General Justifying Aim* of an institution versus *Distribution* of burdens within it.',
    conclusion:
      'Punishment is coherently justified only by pairing a utilitarian General Justifying Aim (crime prevention) with retributive Principles of Distribution (voluntary guilt and proportionality).',
    steelmanVersion:
      'Hart honors both halves of common moral intuition without logical contradiction: society builds courts to stay safe, yet individual citizens retain due-process rights not to be used as mere deterrent tools.',
    classicObjection:
      'Pure Retributivist Critique (Michael Moore / Antony Duff): If deterrence is the justifying aim, why wouldn’t strict liability or framing the innocent still tempt officials whenever detection guarantees secrecy?',
    counterReply:
      'Hart insists the distributive restriction ("retribution in distribution") is an independent fairness principle—respect for individual choosing agency—not a malleable utilitarian rule-of-thumb.',
    seminarDebateMove:
      'Separate two distinct questions explicitly on slides: (1) Why have the criminal-justice system at all? (2) Who may we lock up inside it? Never let one answer swallow the other.',
    teachingAnalogy:
      'Sports leagues institute penalties to keep play clean and exciting (utilitarian aim), yet referees may still penalize *only* players who actually committed a foul (retributive distribution).',
  },
  {
    id: 'mcmahan-revisionist-liability-arg',
    title: 'McMahan’s Revisionist Critique of Combatant Moral Equality',
    subfield: 'Just War Theory & Intervention',
    proponent: 'Jeff McMahan',
    sourceWork: 'Killing in War (2009), Ch. 1–2',
    premises: [
      'P1 (Self-Defense Continuity): Morality of killing in war is continuous with ordinary interpersonal morality: killing a non-liable person is permissible only in extreme necessity/lesser-evil cases, never routinely.',
      'P2 (Basis of Liability): A person forfeits their right not to be attacked (becomes morally liable to defensive force) only by bearing moral responsibility for posing an objectively *unjust* threat.',
      'P3 (Asymmetry in War): Just combatants defending against aggression pose no *unjust* threat and remain non-liable, whereas unjust combatants (even if conscripted or misled) pose objective unjust threats.',
    ],
    bridgeRule:
      'Non-Independence of Jus in Bello: Because liability tracks objective injustice of the threat, *jus in bello* permissions cannot stand independent of *jus ad bellum* justice.',
    conclusion:
      'Walzer’s Moral Equality of Combatants is false as a matter of deep morality: unjust combatants generally act impermissibly whenever they kill just combatants.',
    steelmanVersion:
      'McMahan avoids harsh vindictiveness by distinguishing *moral liability* (losing immunity to defense) from *culpable blame* (sincere duped soldiers may be excused despite acting impermissibly), while endorsing symmetric *laws* of war for pragmatic restraint.',
    classicObjection:
      'Institutional & Epistemic Reply (Walzer / Seth Lazar): Soldiers cannot practically verify *ad bellum* justice amidst state propaganda, and symmetrical wartime permissions protect civilians and prevent total wars of punitive annihilation.',
    counterReply:
      'McMahan accepts pragmatic symmetry in *public international law* while refusing to confuse legal expediency with deep moral truth: difficulty knowing whether an attack is wrongful explains *excuse*, not *justification*.',
    seminarDebateMove:
      'Distinguish sharply between *Justification* (acting rightly), *Excuse* (blameless error under duress), and *Pragmatic Law* (rules drafted to minimize wartime carnage).',
    teachingAnalogy:
      'An innocent passerby tricked by a crime boss into shooting a police officer is *excused* from blame, yet the officer does not become *morally liable* to be killed by the deceived shooter.',
  },
  {
    id: 'heath-market-failures-arg',
    title: 'Heath’s Market Failures Argument Against Amoral Profit-Seeking',
    subfield: 'Business, Engineering, Information & Research Ethics',
    proponent: 'Joseph Heath',
    sourceWork: 'Morality, Competition, and the Firm (2014)',
    premises: [
      'P1 (Institutional Rationale): Adversarial profit-seeking is morally justified solely because competitive pricing under ideal market conditions yields Pareto-efficient resource allocation.',
      'P2 (Breakdown Condition): Where market failures occur—unpriced externalities, information asymmetries, monopolies, or missing contracts—profit maximization destroys social efficiency rather than promoting it.',
      'P3 (Role Fidelity): Participating legitimately in an adversarial institution forbids exploiting structural breakdowns that defeat the institution’s very public justification.',
    ],
    bridgeRule:
      'Adversarial Constraint: Just as courtroom lawyers may argue zealously without bribing judges, managers may compete fiercely without exploiting market failures.',
    conclusion:
      'Managers have a strict institutional duty not to profit from externalities, deceptive information asymmetries, anti-competitive collusion, or regulatory capture—even when legally unpenalized.',
    steelmanVersion:
      'Heath outflanks Friedman on Friedman’s *own* free-market turf: you need not embrace anti-capitalism or ask CEOs to become philanthropists to forbid polluting rivers or hiding toxic side effects.',
    classicObjection:
      'Competitive Disadvantage Objection: If Firm A refuses to exploit an unpriced loophole while Firm B exploits it freely, Firm B undercuts prices and drives Firm A out of business.',
    counterReply:
      'Heath recognizes collective-action traps require industry self-regulation and public enforcement—yet individual actors remain barred from predatory abuse just as athletes don’t get to dope merely because enforcement lags.',
    seminarDebateMove:
      'Ask corporate defenders: "Do you justify profit-seeking by market efficiency? If yes, then profiting from unpriced pollution contradicts the *only* moral reason society permits profit-seeking."',
    teachingAnalogy:
      'Hockey players are allowed to body-check aggressively inside rules designed for spirited competition—not to loosen their opponent’s helmet straps when the referee looks away.',
  },
  {
    id: 'de-george-whistleblowing-arg',
    title: 'De George’s Two-Threshold Whistleblowing Argument',
    subfield: 'Business, Engineering, Information & Research Ethics',
    proponent: 'Richard T. De George',
    sourceWork: 'Business Ethics (1982; 7th ed. 2010), Ch. 14',
    premises: [
      'P1 (Prima Facie Loyalty vs. Public Harm): Employees owe prima facie loyalty to employers, yet protecting the public from serious, foreseeable bodily or systemic harm overrides institutional secrecy.',
      'P2 (Permissibility Threshold): Once serious public harm looms and internal reporting up the organizational ladder fails, external whistleblowing becomes morally *permissible*.',
      'P3 (Heroism Cap): Because external whistleblowing frequently triggers severe career ruin and retaliation, morality obligates personal self-sacrifice only when documented proof exists and disclosure can realistically prevent harm.',
    ],
    bridgeRule:
      'Ought-Implies-Feasible-Sacrifice: Heroic martyrdom without evidence or reasonable prospect of averting harm remains supererogatory rather than obligatory.',
    conclusion:
      'External whistleblowing is morally permissible under conditions 1–3 (grave harm + exhausted internal hierarchy) and morally obligatory only when epistemic documentation (4) and preventative efficacy (5) also hold.',
    steelmanVersion:
      'De George steers cleanly between naive silence ("always obey management") and reckless martyrdom ("obligate every junior worker with a hunch to ruin their family for futile press leaks").',
    classicObjection:
      'Michael Davis / Complicity Critique: Requiring employees to exhaust boards of directors wastes fatal time in imminent emergencies (like launch disasters) and overlooks that simply refusing to participate in unsafe sign-offs differs from external blowing.',
    counterReply:
      'De George acknowledges immediate emergencies bypass slow internal escalation, and treats conditions 1–5 as paradigm safeguards for ordinary corporate safety disputes.',
    seminarDebateMove:
      'Use a 2-step classroom drill: first prove Conditions 1–3 (permission), then ask what happens when an engineer has zero documentation and management already fixed the flaw—testing Conditions 4–5 (obligation).',
    teachingAnalogy:
      'Pulling an emergency train brake requires warning the conductor first if time permits; stopping the train publicly is permitted once brakes fail, and obligatory once you hold the clear red warning light.',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'protocol-clinical-surrogate-triage',
    title: 'Clinical Consent, Surrogate Authority & Scarce-Resource Triage Audit',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    purpose:
      'Operational five-phase decision tree for bedside consent dilemmas, incapacitated patients, end-of-life withdrawal vs. double effect, and emergency allocation under scarcity.',
    steps: [
      {
        phase: '1. Competence & Disclosure Standard Audit',
        operation:
          'Verify decision-making capacity (understanding, appreciation, reasoning, expression) and test whether disclosure satisfies the Reasonable Person and Subjective patient standards.',
        edgeCaseFailure:
          'Equating refusal of physician advice with incompetence, or mistaking a signature on a consent form for genuine communicative comprehension.',
      },
      {
        phase: '2. Surrogate Ladder Sequencing',
        operation:
          'When capacity fails, climb the Buchanan-Brock hierarchy strictly: (a) applicable Advance Directive -> (b) Substituted Judgment grounded in patient values -> (c) Best Interests only if wishes remain unknown.',
        edgeCaseFailure:
          'Allowing distressed relatives to substitute *their own* preferences under the label of substituted judgment, or ignoring current experiential distress in severe dementia.',
      },
      {
        phase: '3. Intention vs. Foresight Separation (End-of-Life)',
        operation:
          'Distinguish non-treatment refusal (autonomy), palliative sedation under DDE (pain relief intended, hastened death foreseen), and active termination (death intended).',
        edgeCaseFailure:
          'Disguising covert lethal intent as palliative sedation—or conversely withholding essential terminal morphine out of exaggerated fear of DDE.',
      },
      {
        phase: '4. Research Protection & Equipoise Check',
        operation:
          'For experimental interventions, verify Nuremberg/Belmont consent, therapeutic-misconception warnings, community clinical equipoise (Freedman), and absence of placebo exploitation.',
        edgeCaseFailure:
          'Randomizing vulnerable populations onto placebo where effective standard treatment is ethically mandated solely to obtain faster or cheaper data.',
      },
      {
        phase: '5. Scarcity Triage & Anti-Bias Calibration',
        operation:
          'Under absolute ventilator/ICU scarcity, apply transparent multi-principle scoring (lives/life-years saved + essential worker priority + random tie-breakers) while scrubbing disability-penalizing QALY weights.',
        edgeCaseFailure:
          'Defaulting to first-come-first-served queues (rewarding affluent proximity) or using baseline quality scores to push disabled patients to the back of the line.',
      },
    ],
    workedCase: {
      scenario:
        'During an ICU surge, an incapacitated 68-year-old ALS patient with a valid directive declining long-term invasive ventilation faces acute pneumonia; his family demands maximal ICU allocation while a hospital QALY algorithm auto-ranks him below healthier patients.',
      diagnosis:
        'Phase 1–2 establish that the patient’s explicit advance directive governs via precedent autonomy, forbidding unwanted prolonged intubation regardless of family anxiety—whereas Phase 5 simultaneously voids the hospital’s QALY penalty against chronic disability in deciding emergency short-term antibiotics or comfort-focused palliative beds.',
    },
    applyInDebateOrTeaching:
      'Use this 5-step audit to separate *who decides* (competence/surrogate ladder) from *what counts as fair allocation* (triage rules) before arguing outcomes.',
  },
  {
    id: 'protocol-animal-standing-policy',
    title: 'Moral Standing & Political Membership Assessment for Animals',
    subfield: 'Animal Ethics & Moral Status',
    purpose:
      'Diagnostic protocol distinguishing sentientist welfare, deontological rights, Kantian fellow-creature duties, capabilities flourishing, and Zoopolis political status.',
    steps: [
      {
        phase: '1. Sentience & Psychological Complexity Mapping',
        operation:
          'Identify whether affected animals possess valenced consciousness (Singer), subject-of-a-life continuity (Regan), or teleological natural good (Korsgaard).',
        edgeCaseFailure:
          'Treating "cannot use human syntax" as a boundary while failing the Argument from Marginal Cases / Species Overlap.',
      },
      {
        phase: '2. Aggregation vs. Inviolability Check',
        operation:
          'Test whether the policy treats animals as replaceable utility vessels ("Logic of the Larder") or as inviolable bearers of direct rights and fellow-creature standing.',
        edgeCaseFailure:
          'Endorsing painless industrial slaughter simply because replacement calves will be bred to enjoy brief lives.',
      },
      {
        phase: '3. Species-Norm Capabilities Specification',
        operation:
          'Audit concrete living conditions against Nussbaum’s capabilities (mobility, social affiliation, play, bodily integrity) tailored to species ecology.',
        edgeCaseFailure:
          'Assuming physical nutrition and shelter alone satisfy justice while stripping social primates or herd animals of behavioral agency.',
      },
      {
        phase: '4. Zoopolis Political Categorization',
        operation:
          'Classify animals relationally as Domesticated Co-Citizens (positive care/representation), Liminal Denizens (safe urban accommodation), or Wild Sovereigns (territorial non-domination).',
        edgeCaseFailure:
          'Demanding immediate release of domesticated sheep to "set them free" or treating wild predator communities as human municipal wards.',
      },
      {
        phase: '5. Wild Suffering & Ecological Restraint Balance',
        operation:
          'Evaluate wild-intervention proposals (vaccination, disaster rescue vs. predation interference) against ecological trophic risk and Regan/Leopold holism conflicts.',
        edgeCaseFailure:
          'Confusing compassionate localized wildlife aid (e.g., rabies baiting or disaster rescue) with reckless re-engineering of entire food webs.',
      },
    ],
    workedCase: {
      scenario:
        'A municipality proposes lethally poisoning urban coyotes (liminal animals) to protect free-roaming suburban cats, while also opening an "ethical" slaughterhouse claiming heritage pigs have happy short lives.',
      diagnosis:
        'Phase 2 exposes the heritage slaughterhouse as relying on the Logic of the Larder, which both Regan’s rights and Korsgaard’s fellow-creature Kantianism reject. Phase 3–4 diagnose urban coyotes as *liminal denizens* under Zoopolis owed non-lethal coexistence and wildlife corridors rather than extermination, while requiring cat guardians to protect both cats and wild songbirds indoors.',
    },
    applyInDebateOrTeaching:
      'Have seminar teams run the exact same policy through Singer, Regan, Nussbaum, and Donaldson-Kymlicka to reveal where policy consensus converges and where rights vs. welfare diverge.',
  },
  {
    id: 'protocol-climate-ecological-evaluation',
    title: 'Multi-Scale Environmental Axiology & Climate Justice Audit',
    subfield: 'Environmental & Climate Ethics',
    purpose:
      'Evaluates conservation and climate policies across individual organisms, holistic ecosystems, social power structures, and cross-century discounting.',
    steps: [
      {
        phase: '1. Instrumental vs. Non-Instrumental Axiology Test',
        operation:
          'Check using Routley’s Last Man heuristic whether non-human entities hold value independent of human preference or market price.',
        edgeCaseFailure:
          'Reducing ancient biodiversity to "ecotourism revenue" or aesthetic scenery alone.',
      },
      {
        phase: '2. Biocentric Individual vs. Systemic Holism Reconciliation',
        operation:
          'Apply Taylor’s priority principles (basic vs. non-basic interests) alongside Rolston’s systemic ecosystem value when individual organisms conflict with endangered species/habitats.',
        edgeCaseFailure:
          'Falling into Regan’s "environmental fascism" trap by treating sentient individuals as disposable—or paralyzing ecological restoration out of pure atomism.',
      },
      {
        phase: '3. Social Ecology & Postcolonial Justice Screen',
        operation:
          'Run Bookchin and Guha diagnostics: identify whether the conservation policy displaces poor subsistence livelihoods while leaving elite overconsumption untouched.',
        edgeCaseFailure:
          'Fencing pristine wilderness reserves by evicting indigenous stewards while subsidizing urban fossil infrastructure.',
      },
      {
        phase: '4. Climate Storm & Corruption Diagnosis',
        operation:
          'Check policy rhetoric against Gardiner’s three storms (global, intergenerational, theoretical) to spot moral corruption and buck-passing.',
        edgeCaseFailure:
          'Framing irreversible planetary tipping points as routine short-term market trade-offs.',
      },
      {
        phase: '5. Discount Rate & Emissions Duty Audit',
        operation:
          'Decompose the social discount rate ($r = \\delta + \\eta g$) to ensure pure time preference ($\\delta$) does not devalue distant generations, separating Shue’s subsistence from luxury emissions.',
        edgeCaseFailure:
          'Using market interest rates as an unexamined ethical proxy for $\\delta$, treating future lives as worth pennies per century.',
      },
    ],
    workedCase: {
      scenario:
        'A multilateral climate fund proposes financing massive monoculture carbon-offset plantations by clearing community-managed tropical forest lands in the Global South, justified by a 5% market discount model favoring delayed domestic decarbonization.',
      diagnosis:
        'Phase 2 rejects monoculture displacement for destroying Rolston’s systemic biodiversity; Phase 3 flags Guha’s postcolonial critique (displacing poor livelihoods for Northern luxury emissions); Phase 4–5 expose Gardiner’s moral corruption and unjustified time discounting.',
    },
    applyInDebateOrTeaching:
      'Require climate-policy debaters to unpack any discount rate into its growth component ($\\eta g$) and pure time preference ($\\delta$) before citing cost-benefit numbers.',
  },
  {
    id: 'protocol-legal-validity-authority',
    title: 'Legal Validity, Authority & Extreme Injustice Diagnostic',
    subfield: 'General Jurisprudence & Legal Authority',
    purpose:
      'Rigorous jurisprudential workflow for determining legal validity, practical authority, judicial discretion, and moral limits on enforcement and criminalization.',
    steps: [
      {
        phase: '1. Pedigree & Structural Norm Audit',
        operation:
          'Trace statutory validity through Hart’s Rule of Recognition (official social practice) vs. Kelsen’s Stufenbau (higher norm empowerment terminating in the presupposed Grundnorm).',
        edgeCaseFailure:
          'Confusing Kelsen’s transcendental epistemic presupposition with Hart’s observable sociological rule of official acceptance.',
      },
      {
        phase: '2. Exclusive vs. Inclusive & Interpretive Test',
        operation:
          'Determine whether constitutional moral phrases act as directed lawmaking powers (Raz’s Sources Thesis), contingent validity criteria (Coleman/Hart), or integrity principles (Dworkin).',
        edgeCaseFailure:
          'Assuming inclusive positivism means "any moral truth is automatically law" without conventional official recognition.',
      },
      {
        phase: '3. Authority & Exclusionary Reason Check',
        operation:
          'Test under Raz’s Normal Justification Thesis whether obeying the rule helps subjects conform better to background reasons via pre-emptive exclusionary guidance.',
        edgeCaseFailure:
          'Treating authority as blind deference even where officials manifestly lack superior coordination or expertise.',
      },
      {
        phase: '4. Wicked Law Threshold (Fuller, Finnis, Radbruch)',
        operation:
          'Examine whether the regime fails Fuller’s eight procedural canons, forfeits Finnis’s focal moral obligation, or crosses Radbruch’s Intolerability / Disavowal threshold.',
        edgeCaseFailure:
          'Asserting "all unjust taxes aren’t law," missing both Finnis’s focal distinction and Radbruch’s extreme-injustice threshold.',
      },
      {
        phase: '5. Criminalization Boundary Audit (Mill, Hart, Devlin, Feinberg)',
        operation:
          'Verify whether criminal prohibition targets genuine wrongful Harm, non-trivial inescapable Offense (Feinberg), narrow soft paternalism, or impermissible Legal Moralism (Devlin).',
        edgeCaseFailure:
          'Equating private consensual offense to captive-audience nuisance or treating majority disgust as harm to societal survival.',
      },
    ],
    workedCase: {
      scenario:
        'An authoritarian parliament passes a secret retroactive decree stripping citizenship and property from a minority group, alongside a vague statute criminalizing private unpopular art to preserve "public moral cohesion."',
      diagnosis:
        'Phase 4 invalidates the retroactive confiscation decree under Fuller’s promulgation/prospectivity canons and Radbruch’s Disavowal/Intolerability formulas (while Hart insists it was evil positive law requiring retroactive accountability). Phase 5 strikes down the private-art ban under Mill/Hart/Feinberg because private expression inflicts neither third-party Harm nor inescapable public Offense, exposing pure Devlinite legal moralism.',
    },
    applyInDebateOrTeaching:
      'Train students to run every statute through two independent columns: "Legally Valid?" (Hart/Raz/Kelsen/Radbruch) and "Morally Obligatory / Legitimately Criminalized?" (Finnis/Raz NJT/Feinberg).',
  },
  {
    id: 'protocol-punishment-tort-war',
    title: 'Criminal Attribution, Tort Repair & Wartime Liability Protocol',
    subfield: 'Punishment, Criminal & Tort Justice',
    purpose:
      'Cross-domain liability protocol connecting criminal punishment theories, private tort repair, and defensive liability in armed conflict.',
    steps: [
      {
        phase: '1. Aim vs. Distribution Separation',
        operation:
          'Justify the penal institution via general prevention (Hart’s General Justifying Aim) while locking guilt, mens rea, and proportionality strictly at distribution.',
        edgeCaseFailure:
          'Justifying harsh mandatory minimums or strict-liability felony penalties purely on aggregate deterrence.',
      },
      {
        phase: '2. Communicative & Restorative Calibration',
        operation:
          'Audit whether sanction communicates proportional public condemnation (Feinberg/Duff) and opens structured restorative repair (Braithwaite) without coercing victims.',
        edgeCaseFailure:
          'Reducing punishment to administrative fee pricing or imposing stigmatizing exclusion that prevents reintegration.',
      },
      {
        phase: '3. Moral Luck & Attempt Parity Check',
        operation:
          'Identify whether diverging outcomes reflect culpable risk-taking vs. resultant moral luck, weighing Duff’s outcome sensitivity against Kadish’s control parity.',
        edgeCaseFailure:
          'Assuming chance diversion of a bullet proves lower subjective culpability in the shooter.',
      },
      {
        phase: '4. Bilateral Tort Correlativity Audit',
        operation:
          'Verify whether tort liability preserves the Coleman/Weinrib/Ripstein nexus linking *this* tortfeasor’s breach to *this* victim’s wrongful loss rather than pure deterrence pooling.',
        edgeCaseFailure:
          'Designing tort damages solely around efficient accident deterrence while severing plaintiff-defendant causation.',
      },
      {
        phase: '5. Defensive Liability & War Convention Distinction',
        operation:
          'When force crosses into armed conflict, evaluate deep moral liability (McMahan: unjust threat vs. non-liable defender) separately from pragmatic war law (Walzer symmetry, DDE due care, jus post bellum).',
        edgeCaseFailure:
          'Inferring from McMahan’s asymmetric morality that captured unjust soldiers should be executed without POW protections.',
      },
    ],
    workedCase: {
      scenario:
        'A drunk factory driver injures a cyclist whose helmet breaks by chance, while across a border a conscripted soldier coerced under misinformation shoots at defending border guards.',
      diagnosis:
        'In criminal law, Phase 1–3 weigh culpable recklessness vs. resultant moral luck and prioritize restorative repair alongside communicative censure; in tort, Phase 4 grounds the driver’s direct duty to compensate the cyclist in corrective justice rather than solely deterrence. In war, Phase 5 notes that while the conscripted soldier is *excused* from severe personal guilt under duress, under McMahan he lacks moral justification to kill non-liable defenders—even though Walzerian POW laws rightly protect him upon surrender.',
    },
    applyInDebateOrTeaching:
      'Use this unified protocol to highlight how voluntary agency, bilateral relationality, and institutional rules govern responsibility across criminal, tort, and military domains.',
  },
  {
    id: 'protocol-engineering-corporate-info',
    title: 'Corporate, Engineering, Research & Infosphere Governance Audit',
    subfield: 'Business, Engineering, Information & Research Ethics',
    purpose:
      'Operational audit for firms, engineers, scientists, and digital architects balancing market competition, public experimentation risks, whistleblower escalation, research integrity, and infosphere care.',
    steps: [
      {
        phase: '1. Market Failure & Stakeholder Boundary Check',
        operation:
          'Test any profit strategy against Heath’s Market Failures constraints (no unpriced externalities, hidden asymmetries, or collusion) and Bowie’s Kantian bar on coercion/deception.',
        edgeCaseFailure:
          'Invoking Friedman’s fiduciary duty to rationalize predatory fine print or dumping unregulated pollutants.',
      },
      {
        phase: '2. Social Experimentation & Consent Audit',
        operation:
          'Apply Martin & Schinzinger’s experimental model: track long-run failure modes, maintain safety margins, and provide affected publics intelligible risk transparency.',
        edgeCaseFailure:
          'Shipping novel autonomous firmware or structural materials under commercial deadlines while silencing field anomaly reports.',
      },
      {
        phase: '3. Whistleblower Escalation Matrix',
        operation:
          'Verify De George’s five thresholds: (1–3) grave harm + internal escalation up to the board establish moral *permission*; (4–5) verified documentation + realistic harm prevention establish *obligation*.',
        edgeCaseFailure:
          'Equating blind silence with loyalty, or demanding employees leak unverified rumors without exhausting safety channels when non-emergency time allows.',
      },
      {
        phase: '4. Research Integrity & COI Firewall',
        operation:
          'Audit manuscripts and datasets for FFP (Fabrication, Falsification, Plagiarism), ICMJE authorship accuracy (no ghost/gift authors), and independent management of financial COIs.',
        edgeCaseFailure:
          'Sanctioning honest experimental error as misconduct while overlooking ghostwritten sponsor trials or p-hacked selective reporting.',
      },
      {
        phase: '5. Infosphere Ontological Entropy Review',
        operation:
          'Evaluate data governance against Floridi’s four laws of information ethics to minimize destruction, corruption, or impoverishment of valuable informational entities.',
        edgeCaseFailure:
          'Confusing Floridi’s metaphysical entropy with thermodynamic energy or treating digital archives as morally disposable noise.',
      },
    ],
    workedCase: {
      scenario:
        'A biotech firm’s clinical software team discovers an undocumented dosing bug endangering patients; management delays patching to protect an IPO and offers lead-author credit to a prominent physician who never analyzed the data.',
      diagnosis:
        'Phase 1 condemns hiding safety defects as an information-asymmetry Market Failure (Heath) and Kantian deception (Bowie). Phase 2–3 establish that if board escalation fails to halt unsafe deployment, documented engineering whistleblowing becomes morally *obligatory* (De George 1–5). Phase 4 blocks honorary "gift" authorship under ICMJE standards and requires full COI disclosure.',
    },
    applyInDebateOrTeaching:
      'Walk applied-ethics teams through all five gates sequentially: business cases almost always fail at Phase 1 (market failure) or Phase 4 (COI/authorship) long before hitting dramatic whistleblowing.',
  },
];

export const addedWisdom: string[] = [
  'Informed consent disclosure ascends three tiers: Professional Practice (peer custom) -> Reasonable Person (Canterbury) -> Subjective Standard (this patient’s idiosyncratic values).',
  'Surrogate decision-making follows a strict ladder: explicit Advance Directive -> Substituted Judgment (what this patient would choose) -> Best Interests (objective welfare when wishes are unknown).',
  'Scarce-resource triage (Emanuel et al.) rejects first-come-first-served and warns against QALY quality weights that penalize chronically disabled patients twice.',
  'Don Marquis (1989) bypasses fetal personhood completely: killing is wrong because it deprives a being of a valuable Future-Like-Ours (FLO).',
  'James Rachels’s Smith and Jones bathtub cases isolate the *bare difference* between killing and letting die—showing neither act is inherently less wrong when motives and outcomes match.',
  'Doctrine of Double Effect permits foreseen harm (palliative sedation hastening death) only when the act is permissible, harm is neither intended end nor causal means, and proportion holds.',
  'Benjamin Freedman’s Clinical Equipoise requires genuine disagreement across the expert medical community—preventing individual 50/50 hunches from aborting vital trials.',
  'Sandel warns hyper-agency in genetic enhancement erodes *giftedness* and solidarity, whereas Savulescu’s Procreative Beneficence urges selecting the child expected to have the best life.',
  'Christine Korsgaard revises Kant: animals can’t author moral law, yet rational legislators must treat fellow creatures as ends-in-themselves sharing our embodied animal good.',
  'Martha Nussbaum grounds nonhuman justice in enabling ten species-specific flourishing capabilities rather than Rawlsian mutual-advantage bargaining.',
  'Donaldson and Kymlicka’s Zoopolis classifies domesticated animals as co-citizens, liminal urban animals as denizens, and wild animal communities as sovereign nations.',
  'The Logic of the Larder falsely claims slaughter benefits livestock by causing their existence; non-existent beings have no pre-birth claim, and existing beings hold interests in continuing to live.',
  'Routley’s Last Man refutes human chauvinism: destroying the remaining biosphere after all humans perish remains morally wrong.',
  'Paul Taylor’s biocentric individualism makes every organism a teleological center of life with equal worth, resolved in conflict via basic vs. non-basic priority rules.',
  'Holmes Rolston III places projective *systemic value* in evolutionary ecosystems and historical value in species lineages above individual organism welfare.',
  'Gardiner’s Perfect Moral Storm explains climate paralysis via three reinforcing traps—Global, Intergenerational, and Theoretical—breeding self-serving moral corruption.',
  'John Broome separates diminishing commodity utility ($\\eta g$) from pure time preference ($\\delta \\approx 0$): mere temporal distance never diminishes a future person’s moral worth.',
  'Ramachandra Guha exposes how exporting human-free wilderness parks displaces Global South poor while obscuring rich-world overconsumption; Bookchin traces ecological domination to social hierarchy.',
  'Joseph Raz’s Service Conception holds authority serves reason via pre-emptive *exclusionary reasons* under the Normal Justification Thesis—requiring his exclusive Sources Thesis.',
  'Kelsen’s Grundnorm is a presupposed transcendental norm unifying the hierarchical Stufenbau, unlike Hart’s observable social Rule of Recognition.',
  'Radbruch’s Formula preserves legal certainty against ordinary injustice yet voids statutes whose extreme injustice or denial of equality turns them into statutory lawlessness.',
  'Joel Feinberg pairs Mill’s Harm Principle with a constrained Offense Principle targeting serious, inescapable public affronts—distinguishing liberal restraint from Devlin’s legal moralism.',
  'Hart’s Punishment Prolegomenon pairs a forward-looking utilitarian General Justifying Aim with backward-looking retributive guilt and proportionality in Distribution; Duff adds communicative penance.',
  'Tort Corrective Justice (Coleman, Weinrib, Ripstein) anchors bilateral repair between injurer and victim; Walzer’s symmetric Moral Equality of Combatants faces McMahan’s asymmetric Moral Liability; Heath bars firms from exploiting market failures.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'script-bioethics-surrogate-triage',
    topic: 'Surrogate Decision-Making, DDE & Pandemic Triage',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    noviceExplanation:
      'When patients can’t speak for themselves, doctors don’t just guess or let relatives vote their own feelings: we check written directives first, then ask what *this* patient valued (substituted judgment), and only lastly ask what helps any generic person (best interests). Similarly, in palliative care or scarce-ICU triage, intentions, side effects, and anti-discrimination fairness rules keep care humane without turning patients into utility numbers.',
    expertDefense:
      'Buchanan and Brock’s three-tier surrogate hierarchy preserves autonomous agency over paternalistic welfare until epistemic access fails, though Dworkin’s precedent autonomy collides sharply with Dresser’s experiential-interests challenge in dementia. Meanwhile, Rachels’s controlled Smith/Jones thought experiment forces defenders of the active/passive distinction to retreat to Warren Quinn’s agency-intent reconstruction of Double Effect, while Emanuel et al.’s triage ethics disentangles life-years saved from QALY weights that systematically devalue disabled lives.',
    socraticSequence: [
      'If an estranged child begs doctors to keep a comatose parent on full ventilation against the parent’s lifelong handwritten living will, whose autonomy governs—and why?',
      'Compare giving high-dose morphine that relieves terminal pain while foreseeably slowing breathing versus injecting lethal potassium: what changes morally if death is equally certain?',
      'Suppose one ICU ventilator remains for two COVID patients with identical survival odds, except one uses a wheelchair: why does raw QALY maximization punish the disabled patient twice?',
    ],
    memorableAnalogy:
      'Ordering food for a friend in surgery: check their written note first (advance directive), recall their actual allergies and tastes second (substituted judgment), and only pick the healthiest soup blindly if you’re total strangers (best interests).',
    commonAudienceTrap:
      'Audiences frequently claim "Substituted Judgment means the family gets to decide what feels best for everyone," or assume Doctrine of Double Effect excuses reckless harm merely because the agent claims good wishes.',
  },
  {
    id: 'script-animal-rights-capabilities',
    topic: 'From Fellow Creatures to Zoopolis & Logic of the Larder',
    subfield: 'Animal Ethics & Moral Status',
    noviceExplanation:
      'Animal ethics isn’t just "be nice to pets" or Singer versus Regan. Kantians like Korsgaard now argue animals have direct moral standing as fellow creatures; Nussbaum asks what every species needs to flourish; and Donaldson and Kymlicka map political duties—treating dogs as neighbors/co-citizens, squirrels as urban denizens, and wild wolves as independent nations.',
    expertDefense:
      'Against orthodox Kantian indirect duties, Korsgaard proves rational legislators value their own embodied animal goods as ends, compelling universal respect across sentient life. Against Singerian replaceability puzzles like the Logic of the Larder, Regan’s subjecthood and Parfit’s existence asymmetry demonstrate that non-existent lives have zero pre-birth claim to be bred for slaughter. Finally, Zoopolis bridges abolitionist negative rights and welfare duties without collapsing domestic care into wild ecological paternalism.',
    socraticSequence: [
      'If human infants cannot grasp the Moral Law yet hold direct moral rights not to be harmed, how can rationality remain the dividing line separating humans from chimpanzees or pigs?',
      'If raising a pig on an idyllic pasture and painlessly slaughtering it at year one creates a happy life that otherwise wouldn’t exist, would that justify doing the same to a human child?',
      'Should wild wolves be fenced and fed plant-based kibble to stop deer suffering, or do wild ecosystems possess political sovereignty limiting human intervention?',
    ],
    memorableAnalogy:
      'States owe positive healthcare and representation to citizens (domesticated animals), non-discrimination residency rights to permanent urban immigrants (liminal raccoons and pigeons), and border respect to sovereign neighbors (wild animals).',
    commonAudienceTrap:
      'Listeners assume animal rights must treat wolves, pets, and humans identically in all respects, or assume Kantianism intrinsically denies direct duties to nonhuman animals.',
  },
  {
    id: 'script-climate-environmental-value',
    topic: 'Nature’s Value, Climate Discounting & Postcolonial Ecology',
    subfield: 'Environmental & Climate Ethics',
    noviceExplanation:
      'Why save an ancient forest if no human ever visits it? Routley’s Last Man thought experiment shows destroying nature still feels wrong even with zero human witnesses. Yet protecting wilderness shouldn’t mean evicting poor forest communities while rich nations stall on climate change and shrug off distant centuries with steep economic discount rates.',
    expertDefense:
      'Environmental axiology splits between Taylor’s biocentric individualism (equal inherent worth for every teleological center of life, ordered by proportionality and basic-interest rules) and Rolston’s objective systemic value in evolutionary lineages and ecosystems. Simultaneously, Bookchin and Guha dismantle apolitical wilderness preservation for erasing class power and Global South subsistence, while Gardiner’s Perfect Moral Storm and Broome’s dismantling of pure time preference ($\\delta \\approx 0$) expose intergenerational climate buck-passing as a violation of negative duties of justice.',
    socraticSequence: [
      'Imagine the last human survivor torches the world’s remaining redwood groves five minutes before dying: nobody suffers, nobody misses the view—is that act morally neutral?',
      'When a conservation NGO evicts indigenous villagers to establish a pristine tiger reserve while suburban SUVs double emissions, what blind spot do Guha and Bookchin expose?',
      'Should one unit of agonizing lung harm occurring in the year 2125 count for 95% less morally than the same harm today merely because of the calendar date?',
    ],
    memorableAnalogy:
      'Climate inaction is a relay race where early runners pocket bonuses to sprint slowly while secretly adding fifty pounds of lead to the baton handed to unborn runners who aren’t yet on the track to complain.',
    commonAudienceTrap:
      'Students confuse discounting future *commodities* (because rich descendants value an extra dollar less) with pure time discounting of *human welfare itself* ($\delta$), and conflate Taylor’s individual organism biocentrism with Leopold’s holistic Land Ethic.',
  },
  {
    id: 'script-legal-authority-positivism',
    topic: 'Raz’s Authority, Kelsen’s Grundnorm, Finnis & Radbruch',
    subfield: 'General Jurisprudence & Legal Authority',
    noviceExplanation:
      'What turns a government threat into genuine legal authority? Raz says real authority does us a service: by following clear, source-based rules, we make better decisions than improvising alone. Yet when regimes turn monstrous—like Nazi racial decrees—Radbruch argues extreme injustice strips a statute of legal validity, while Finnis shows corrupt laws fail the moral purpose law exists to serve.',
    expertDefense:
      'Analytic jurisprudence turns on whether law’s essential claim to pre-emptive authority (Raz’s Normal Justification Thesis and exclusionary reasons) requires identifying legal content strictly by social sources (Exclusive Positivism), excluding moral validity tests (Inclusive Positivism). Meanwhile, Kelsen’s neo-Kantian Stufenbau separates Sein from Sollen via a presupposed Grundnorm (contrasting with Hart’s empirical Rule of Recognition), while Finnis’s focal meaning and Radbruch’s Intolerability/Disavowal thresholds challenge positivist neutrality at the limits of wicked governance.',
    socraticSequence: [
      'If a judge must decide what is "morally just" to figure out what the law currently *says*, can the statute still settle moral disagreements as a Razian exclusionary authority?',
      'How does Hart’s Rule of Recognition—an observable habit and critical practice of judges—differ logically from Kelsen’s presupposed Grundnorm?',
      'When an appellate court puts a former regime’s border guard on trial for obeying written shoot-to-kill orders, is it more coherent to say the decree was never valid law (Radbruch) or valid wicked law overridden by retroactive justice (Hart)?',
    ],
    memorableAnalogy:
      'Air-traffic control doesn’t merely suggest "fly safely if you think it’s wise"; its clearance excludes your private guesswork so everyone lands without collision—yet if a controller orders you to fly into a mountain, authority evaporates.',
    commonAudienceTrap:
      'Learners routinely claim Finnis says "any unjust tax ceases to exist as law," or mistake Kelsen’s Pure Theory for a moral purity doctrine rather than methodological separation from sociology and ethics.',
  },
  {
    id: 'script-punishment-tort-attribution',
    topic: 'Punishment Mixed Theory, Moral Luck & Tort Repair',
    subfield: 'Punishment, Criminal & Tort Justice',
    noviceExplanation:
      'Why have prisons at all, and who deserves them? Hart separates those two questions: we maintain punishment to prevent crime overall, yet we may punish *only* people who voluntarily broke the law and proportionally to their guilt. Meanwhile, Duff adds moral communication, restorative justice prioritizes repairing harm, and tort law makes negligent injurers compensate the specific person they hurt.',
    expertDefense:
      'Hart’s Prolegomenon adapts Rawls’s two-level institutionalism to preserve retributive constraints on liability and mens rea against utilitarian framing without swallowing pure retributivist metaphysics. Yet Feinberg’s conventional reprobation and Duff’s communicative secular penance show punishment addresses offenders as civic moral agents—while resultant moral luck (attempted vs. completed murder) tests Kantian control principles, and Coleman/Weinrib/Ripstein expose economic deterrence models of tort as blind to bilateral victim-wrongdoer correlativity.',
    socraticSequence: [
      'If framing one innocent suspect secretly prevented a massive riot, why does Hart’s two-level mixed theory forbid it even though its General Justifying Aim is crime reduction?',
      'Two drunk drivers run the identical red light: one misses everyone, one hits a child by sheer timing luck. Should they receive radically different prison terms, or identical punishment?',
      'Why does tort law make the negligent driver pay compensation directly to the injured cyclist instead of paying a deterrence fine into the city treasury?',
    ],
    memorableAnalogy:
      'A sports league introduces red cards to deter dangerous tackles across the season (General Justifying Aim), yet referees remain strictly barred from issuing a red card to an innocent player to calm an unruly crowd (Distribution).',
    commonAudienceTrap:
      'Students conflate *General Justifying Aim* with *Distribution*, assume restorative justice eliminates accountability, or reduce tort lawsuits to public accident-prevention pricing.',
  },
  {
    id: 'script-just-war-symmetry',
    topic: 'Moral Equality of Combatants vs. Revisionist Liability',
    subfield: 'Just War Theory & Intervention',
    noviceExplanation:
      'Traditional just war theory says politicians take the blame for starting an unjust war, while ordinary soldiers on both sides play by the same battlefield rules—targeting combatants and sparing civilians. Jeff McMahan challenges that symmetry: if a soldier invades an innocent neighbor, how can an unjust attacker hold an equal moral right to kill someone defending their home?',
    expertDefense:
      'Walzer’s Legalist Paradigm shields *jus in bello* from *jus ad bellum* via coercion, ignorance, and symmetric threat—saving strict noncombatant immunity except in narrow imminent existential Supreme Emergencies (where dirty hands remains guilty). McMahan’s *Killing in War* anchors defensive killing in moral responsibility for objective *unjust* threats: unjust combatants are morally liable while just defenders retain full immunity—yet McMahan crucially separates deep morality (asymmetric) from pragmatic international laws of war (symmetrical to prevent total wartime slaughter).',
    socraticSequence: [
      'When an invader’s conscripted soldier faces a defending citizen soldier in combat, does duress give the invader an equal *moral right* to kill, or only an *excuse* reducing blame?',
      'Why did Michael Walzer argue Britain’s 1940 terror bombing could plead Supreme Emergency while condemning the 1945 bombing of Dresden?',
      'If McMahan is right that unjust soldiers commit moral wrongs with every lethal shot, why does McMahan still endorse symmetric POW protections in international law?',
    ],
    memorableAnalogy:
      'A tricked or coerced robber firing at a store guard may deserve sympathy or a reduced criminal sentence (excuse), yet he does not acquire a symmetrical "right" to shoot the innocent guard defending the shop.',
    commonAudienceTrap:
      'Audiences confuse McMahan’s *moral liability* with *culpable malice* (assuming misled soldiers can’t be liable), or assume rejecting Moral Equality entails executing captured unjust soldiers as war criminals.',
  },
  {
    id: 'script-business-engineering-info',
    topic: 'Market Failures, Whistleblowing, Research & Infosphere Ethics',
    subfield: 'Business, Engineering, Information & Research Ethics',
    noviceExplanation:
      'Business and tech ethics isn’t asking CEOs to ignore profit and run charities. Joseph Heath shows market competition only works morally when firms *don’t* exploit market failures like hidden defects or pollution. Engineers design live public experiments needing transparent risk tracking, De George specifies when whistleblowing becomes an obligation, science guards against FFP misconduct, and Floridi extends respect to informational heritage across the infosphere.',
    expertDefense:
      'Heath’s Market Failures Approach outflanks Friedman on competitive-efficiency grounds without sacrificing institutional realism, complementing Bowie’s Kantian bar on deception and coercion in meaningful work. Martin & Schinzinger reframe technological deployment as unconsented social experimentation demanding De George’s structured whistleblowing escalations (conditions 1–3 for permission; 4–5 for obligation). Parallel epistemic duties govern research integrity (strictly separating FFP and COI management from honest scientific error) and Floridi’s patient-oriented ontocentrism curbing ontological entropy in the infosphere.',
    socraticSequence: [
      'If a chemical plant legally dumps an unpriced toxin into a river because local regulators haven’t passed a statute yet, why does Joseph Heath call that unethical even under market principles?',
      'An engineer suspects a design flaw without firm proof and leaks confidential blueprints directly to journalists before alerting management: which De George criteria does she violate?',
      'Why does scientific misconduct policy exclude honest experimental error from FFP while treating financial Conflicts of Interest as structural risks requiring disclosure?',
    ],
    memorableAnalogy:
      'Competitive markets are like a boxing match: throwing hard legal punches is part of the game, but hiding horseshoes in your gloves (information asymmetry) or cutting the referee’s mic (regulatory capture) cheats the game’s sole justification.',
    commonAudienceTrap:
      'Speakers routinely claim Milton Friedman endorsed illegal corporate fraud (ignoring his explicit "without deception or fraud" and "ethical custom" clause), or equate Floridi’s *ontological entropy* with physics thermodynamics.',
  },
];
