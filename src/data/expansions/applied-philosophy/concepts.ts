import type {
  CoreConcept,
  LexiconEntry,
  SubfieldOverview,
} from '../../../types/philosophy.ts';

export const subfields: SubfieldOverview[] = [
  {
    id: 'bioethics-clinical-triage',
    name: 'Bioethics, Autonomy & Clinical Triage',
    summary:
      'Investigates informed consent, surrogate authority, end-of-life distinctions, scarce-resource triage, abortion personhood debates, enhancement ethics, and clinical research protections.',
    coreTension:
      'Respecting individual patient autonomy and non-maleficence when clinical urgency, scarcity, or impaired competence pulls toward paternalism or population-level utility.',
    whyOftenOverlooked:
      'Introductory surveys stop at the four principles slogan without tracing specification, precedent autonomy conflicts, clinical equipoise, or QALY vs. prioritarian triage math.',
  },
  {
    id: 'animal-ethics-status',
    name: 'Animal Ethics & Moral Status',
    summary:
      'Examines sentience, subjecthood-of-a-life, Kantian respect for fellow creatures, nonhuman capabilities, political membership in mixed communities, and wild-animal welfare.',
    coreTension:
      'Whether moral obligations to nonhuman animals derive from aggregate welfare, inviolable individual rights, species-specific flourishing, or relational political citizenship.',
    whyOftenOverlooked:
      'Popular accounts reduce animal ethics to Singer vs. Regan, missing Korsgaard’s non-anthropocentric Kantianism, Nussbaum’s capabilities, and Donaldson & Kymlicka’s Zoopolis.',
  },
  {
    id: 'environmental-climate-ethics',
    name: 'Environmental & Climate Ethics',
    summary:
      'Analyzes intrinsic vs. systemic value in nature, biocentric individualism, ecocentric holism, intergenerational climate justice, discounting, social ecology, and postcolonial conservation critiques.',
    coreTension:
      'Reconciling individual organismal worth, holistic ecosystem integrity, and global human justice across vast spatial and temporal horizons.',
    whyOftenOverlooked:
      'Climate discounting disputes, Routley’s Last Man thought experiment, Taylor’s priority rules, and Guha’s Third World critique of wilderness romanticism are frequently neglected.',
  },
  {
    id: 'jurisprudence-legal-authority',
    name: 'General Jurisprudence & Legal Authority',
    summary:
      'Studies legal positivism (inclusive vs. exclusive), Kelsen’s Pure Theory, Raz’s Service Conception of authority, New Natural Law, Legal Realism, Radbruch’s Formula, and limits of criminalization.',
    coreTension:
      'Whether law’s claim to legitimate practical authority requires identifying legal validity strictly by social sources or necessarily incorporates moral reasoning and formal legality.',
    whyOftenOverlooked:
      'Teaching stops at Hart vs. Dworkin, omitting Raz’s exclusionary reasons, Kelsen’s Grundnorm, Finnis’s focal meaning, and Feinberg’s refinement of Mill’s Harm Principle.',
  },
  {
    id: 'punishment-criminal-tort',
    name: 'Punishment, Criminal & Tort Justice',
    summary:
      'Dissects retributive, deterrent, expressive, communicative, and restorative theories of punishment alongside mens rea, resultant moral luck, and corrective justice in private tort wrongs.',
    coreTension:
      'Separating the general justifying aim of a legal institution from the principles governing who may be held liable, how severely, and for whose repair.',
    whyOftenOverlooked:
      'Analytic ethics often skips Hart’s two-level punishment distinction, Duff’s secular penance, and the private-law debate between Coleman/Ripstein corrective justice and law-and-economics.',
  },
  {
    id: 'just-war-intervention',
    name: 'Just War Theory & Intervention',
    summary:
      'Evaluates jus ad bellum, jus in bello, jus post bellum, Walzer’s Moral Equality of Combatants and Supreme Emergency, McMahan’s revisionist liability account, and humanitarian intervention.',
    coreTension:
      'Whether wartime permissions and combatant equality stand independent of a war’s ad bellum justice or collapse into individual moral liability for unjust threats.',
    whyOftenOverlooked:
      'Non-specialists cite just war checklists mechanically without grasping how McMahan’s revisionism dismantles symmetric combatant equality or how Walzer limits supreme emergency.',
  },
  {
    id: 'business-engineering-info-research',
    name: 'Business, Engineering, Information & Research Ethics',
    summary:
      'Examines shareholder vs. stakeholder governance, Kantian capitalism, the Market Failures Approach, engineering as social experimentation, whistleblowing, infosphere ethics, and research integrity.',
    coreTension:
      'Defining rigorous role-obligations under competitive markets, technological uncertainty, and epistemic authority without collapsing into naive altruism or amoral opportunism.',
    whyOftenOverlooked:
      'Professional ethics is often dismissed as compliance checklists, obscuring sophisticated normative frameworks like Heath’s Market Failures Approach and Floridi’s ontological information ethics.',
  },
];

export const addedPrimarySources: string[] = [
  'Don Marquis, "Why Abortion Is Immoral" (Journal of Philosophy, 1989) & Mary Anne Warren, "On the Moral and Legal Status of Abortion" (The Monist, 1973)',
  'James Rachels, "Active and Passive Euthanasia" (New England Journal of Medicine, 1975)',
  'The National Commission, The Belmont Report (1979) & Benjamin Freedman, "Equipoise and the Ethics of Clinical Research" (NEJM, 1987)',
  'Allen E. Buchanan & Dan W. Brock, Deciding for Others: The Ethics of Surrogate Decision Making (1989)',
  'Ezekiel J. Emanuel et al., "Fair Allocation of Scarce Medical Resources in the Time of Covid-19" (NEJM, 2020)',
  'Michael J. Sandel, The Case Against Perfection (2007) & Julian Savulescu, "Procreative Beneficence" (Bioethics, 2001)',
  'Christine M. Korsgaard, Fellow Creatures: Our Obligations to the Other Animals (2018)',
  'Martha C. Nussbaum, Frontiers of Justice (2006) & Sue Donaldson & Will Kymlicka, Zoopolis (2011)',
  'Paul W. Taylor, Respect for Nature (1986) & Holmes Rolston III, Environmental Ethics (1988)',
  'Richard Routley, "Is There a Need for a New, an Environmental, Ethic?" (1973) & Stephen M. Gardiner, A Perfect Moral Storm (2011)',
  'John Broome, Climate Matters (2012), Murray Bookchin, The Ecology of Freedom (1982), & Ramachandra Guha, "Radical American Environmentalism" (1989)',
  'Joseph Raz, The Authority of Law (1979) & The Morality of Freedom (1986)',
  'John Finnis, Natural Law and Natural Rights (1980; 2nd ed. 2011) & Hans Kelsen, Pure Theory of Law (2nd ed., 1960)',
  'Oliver Wendell Holmes Jr., "The Path of the Law" (1897), Patrick Devlin, The Enforcement of Morals (1965), & Joel Feinberg, Harm to Others / Offense to Others (1984–1985)',
  'H.L.A. Hart, Punishment and Responsibility (1968), R.A. Duff, Punishment, Communication, and Community (2001), & Jules L. Coleman, Risks and Wrongs (1992)',
  'Michael Walzer, Just and Unjust Wars (1977) & Jeff McMahan, Killing in War (2009)',
  'Milton Friedman (1970), R. Edward Freeman, Strategic Management: A Stakeholder Approach (1984), Norman E. Bowie, Business Ethics: A Kantian Perspective (1999), & Joseph Heath, Morality, Competition, and the Firm (2014)',
  'Mike W. Martin & Roland Schinzinger, Ethics in Engineering (4th ed., 2005), Richard T. De George, Business Ethics (1982), Luciano Floridi, The Ethics of Information (2013), & David B. Resnik, The Ethics of Science (1998)',
];

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Clinical Equipoise',
    tradition: 'Research Bioethics',
    meaning:
      'Genuine uncertainty within the expert medical community—not merely in the mind of a single investigator—regarding the comparative therapeutic merits of each arm in a randomized clinical trial.',
    source: 'Benjamin Freedman, "Equipoise and the Ethics of Clinical Research" (NEJM, 1987)',
    contrastTerm: 'Theoretical Equipoise',
    teachingCue:
      'Ask: If one doctor has a hunch Drug A wins, must the trial stop? No—equipoise requires community-wide disagreement, not fragile personal 50/50 ignorance.',
  },
  {
    term: 'Substituted Judgment',
    tradition: 'Clinical Bioethics',
    meaning:
      'A surrogate decision-making standard requiring the proxy to choose the medical course the now-incapacitated patient would have chosen if competent, based on their known values and past statements.',
    source: 'Buchanan & Brock, Deciding for Others (1989), Ch. 2',
    contrastTerm: 'Best Interests Standard',
    teachingCue:
      'Substituted judgment asks "What would this patient choose?", whereas best interests asks "What benefits a reasonable person here?" when patient wishes are unknown.',
  },
  {
    term: 'Future-Like-Ours (FLO)',
    tradition: 'Bioethics / Ethics of Killing',
    meaning:
      'Don Marquis’s deprivation account holding that killing is prima facie seriously wrong because it deprives the victim of all the experiences, activities, projects, and enjoyments of a valuable future.',
    source: 'Don Marquis, "Why Abortion Is Immoral" (Journal of Philosophy, 1989)',
    contrastTerm: 'Psychological Personhood',
    teachingCue:
      'Marquis bypasses "Is a fetus a person now?" by asking why killing an adult is wrong: not for past achievements, but for stealing tomorrow’s future.',
  },
  {
    term: 'Doctrine of Double Effect (DDE)',
    transliteration: 'praeter intentionem (outside intention)',
    tradition: 'Thomistic Moral Philosophy / Bioethics',
    meaning:
      'Principle distinguishing an intended means/end from a merely foreseen side effect: an act producing both good and bad effects is permissible only if the bad is not intended, not the means to the good, and proportionate.',
    source: 'Aquinas, Summa Theologiae II-II, Q. 64, Art. 7; Warren Quinn (1989)',
    contrastTerm: 'Consequentialist Equivalence',
    teachingCue:
      'Compare terminal morphine sedation relieving pain (foreseen respiratory depression) with lethal potassium injection (death is the intended means).',
  },
  {
    term: 'Procreative Beneficence',
    tradition: 'Reproductive & Enhancement Ethics',
    meaning:
      'Savulescu’s principle that prospective parents have a significant moral reason to select the child, among the possible children they could have, expected to have the best life based on available genetic information.',
    source: 'Julian Savulescu, "Procreative Beneficence" (Bioethics, 2001)',
    contrastTerm: 'Giftedness / Procreative Autonomy',
    teachingCue:
      'Contrast Savulescu’s maximizing duty ("pick the healthiest embryo") with Sandel’s warning against hyper-agency erasing unconditional acceptance of the given.',
  },
  {
    term: 'QALY',
    transliteration: 'Quality-Adjusted Life Year',
    tradition: 'Health Economics & Scarce-Resource Triage',
    meaning:
      'A composite health metric multiplying life-years gained by a health-related quality weight (0 = death, 1 = full health) to measure cost-effectiveness across diverse interventions.',
    source: 'Emanuel et al. (NEJM, 2020); Alan Williams / John Harris debate',
    contrastTerm: 'Fair Innings / Prioritarianism',
    teachingCue:
      'Point out the double-jeopardy trap: strict QALY maximization can disfavor disabled patients whose baseline quality score is scored below 1.0 even when saving their life equally matters.',
  },
  {
    term: 'Fellow Creature',
    tradition: 'Kantian Animal Ethics',
    meaning:
      'Korsgaard’s reconstruction of animals as beings who, like humans, have a natural good and pursue their own ends functionally—entitling them to be treated as ends-in-themselves by rational legislators.',
    source: 'Christine M. Korsgaard, Fellow Creatures (2018), Ch. 6–8',
    contrastTerm: 'Indirect-Duty View (Orthodox Kant)',
    teachingCue:
      'Distinguish Kant’s own view ("cruelty dulls sympathy for humans") from Korsgaard’s revision ("our own rational legislation must value the animal nature we share with them").',
  },
  {
    term: 'Zoopolis',
    transliteration: 'zoion + polis',
    tradition: 'Political Theory of Animal Rights',
    meaning:
      'A relational political framework classifying domesticated animals as co-citizens, wild animals as sovereign communities, and liminal urban animals as denizens with distinct positive and negative rights.',
    source: 'Sue Donaldson & Will Kymlicka, Zoopolis (2011)',
    contrastTerm: 'Abolitionist Extinctionism',
    teachingCue:
      'Don’t lump all animal rights into "leave every animal alone": Zoopolis says domesticated dogs and sheep deserve democratic membership, while wild wolves have territorial sovereignty.',
  },
  {
    term: 'Logic of the Larder',
    tradition: 'Animal & Population Ethics',
    meaning:
      'The argument (satirized by Henry Salt, analyzed by Leslie Stephen and Singer) that raising and slaughtering animals benefits them because they otherwise would never have existed to enjoy decent lives.',
    source: 'Henry Salt (1914); Peter Singer, Practical Ethics, Ch. 4–5',
    contrastTerm: 'Prior-Existence View / Non-Replaceability',
    teachingCue:
      'Test it on humans: if bringing a happy child into existence does not justify painlessly killing them at age twenty, why would bringing a calf into existence justify slaughter?',
  },
  {
    term: 'Biocentric Individualism',
    tradition: 'Environmental Ethics',
    meaning:
      'Paul Taylor’s thesis that every individual living organism—human, animal, plant, or microbe—is a teleological center of life possessing inherent worth, independent of ecosystem utility.',
    source: 'Paul W. Taylor, Respect for Nature (1986), Ch. 2–3',
    contrastTerm: 'Ecocentric Holism',
    teachingCue:
      'Taylor grounds worth in *individual organisms* striving to survive and reproduce, whereas Leopold locates primary rightness in the *biotic community* as a whole.',
  },
  {
    term: 'Systemic Value',
    tradition: 'Environmental Axiology',
    meaning:
      'Holmes Rolston III’s category for the projective, productive creative value of ecosystems themselves—neither merely instrumental to organisms nor a single conscious individual’s intrinsic value.',
    source: 'Holmes Rolston III, Environmental Ethics (1988), Ch. 5',
    contrastTerm: 'Subjectivist Intrinsic Value',
    teachingCue:
      'Think of an ecosystem as an ongoing creative workshop: valuable not because it has feelings, nor merely as timber, but as the generative matrix of species and life.',
  },
  {
    term: 'Perfect Moral Storm',
    tradition: 'Climate Ethics',
    meaning:
      'Gardiner’s diagnosis of climate change as a convergence of three mutually reinforcing obstacles—global spatial dispersion, intergenerational temporal dispersion, and theoretical inadequacy—encouraging moral corruption.',
    source: 'Stephen M. Gardiner, A Perfect Moral Storm (2011), Ch. 1–2',
    contrastTerm: 'Simple Tragedy of the Commons',
    teachingCue:
      'Unlike an ordinary shared pasture where today’s overgrazers hurt themselves later, climate emissions let current generations pass catastrophic costs onto future people who cannot retaliate.',
  },
  {
    term: 'Exclusionary Reason',
    tradition: 'Practical Reason & Jurisprudence',
    meaning:
      'A second-order reason to refrain from acting on certain first-order reasons; in Raz’s theory, authoritative legal directives function as protected reasons (a first-order reason plus an exclusionary reason).',
    source: 'Joseph Raz, Practical Reason and Norms (1975) & The Authority of Law (1979)',
    contrastTerm: 'First-Order Balancing Reason',
    teachingCue:
      'An authoritative traffic law doesn’t just add a tiny extra weight to your personal cost-benefit scale—it tells you to *stop weighing* whether running the red light at 3 a.m. seems safe.',
  },
  {
    term: 'Sources Thesis',
    tradition: 'Exclusive Legal Positivism',
    meaning:
      'Raz’s claim that the existence and content of every valid law can be identified purely by reference to social facts (statutes, precedents, customs) without recourse to moral argument.',
    source: 'Joseph Raz, The Authority of Law (1979), Ch. 3',
    contrastTerm: 'Incorporationism / Inclusive Positivism',
    teachingCue:
      'Ask: If a court has to decide what is "morally fair" to know what the law *is*, can the law still settle moral disputes authoritatively? Raz says no.',
  },
  {
    term: 'Grundnorm',
    transliteration: 'Basic Norm (German)',
    tradition: 'Pure Theory of Law',
    meaning:
      'Hans Kelsen’s presupposed transcendental-logical norm ("One ought to obey the historically first constitution") that imparts unified normative validity to a hierarchical legal system without appealing to fact alone.',
    source: 'Hans Kelsen, Pure Theory of Law (2nd ed., 1960), §34',
    contrastTerm: 'Rule of Recognition',
    teachingCue:
      'Hart’s Rule of Recognition is an *observable social practice* of officials; Kelsen’s Grundnorm is an *epistemological presupposition* required to read power as normative "ought."',
  },
  {
    term: 'Focal Meaning',
    transliteration: 'pros hen homonymy (Aristotelian)',
    tradition: 'New Natural Law Jurisprudence',
    meaning:
      'Finnis’s method identifying the central case of law—rules made by a legitimate authority for the common good—against which wicked or corrupt legal systems count as diluted, peripheral instances.',
    source: 'John Finnis, Natural Law and Natural Rights (1980), Ch. 1 & 12',
    contrastTerm: 'All-or-Nothing Validity Denial',
    teachingCue:
      'Finnis does *not* claim "an unjust law isn’t law in the positivist docket"; he says an unjust law fails the *focal* moral purpose of law—like a broken clock that is still technically a clock.',
  },
  {
    term: 'Offense Principle',
    tradition: 'Liberal Criminalization Theory',
    meaning:
      'Joel Feinberg’s mediating principle permitting state restriction of wrongful acts that inflict serious, non-trivial offended states (disgust, shock, humiliation) from which others cannot reasonably escape.',
    source: 'Joel Feinberg, Offense to Others (1985), Ch. 1–2',
    contrastTerm: 'Legal Moralism',
    teachingCue:
      'Public nudity or loud slurs on a bus aren’t physical "harm" in Mill’s strict sense, yet banning captive-audience affronts differs from Devlin’s ban on private immorality.',
  },
  {
    term: 'General Justifying Aim',
    tradition: 'Philosophy of Punishment',
    meaning:
      'H.L.A. Hart’s term for the overarching forward-looking social purpose of maintaining an institution of punishment (deterrence/crime reduction), separated from the backward-looking rules of distribution.',
    source: 'H.L.A. Hart, "Prolegomenon to the Principles of Punishment" (1959)',
    contrastTerm: 'Principle of Distribution',
    teachingCue:
      'Two distinct questions: "Why have punishment at all?" (consequentialist deterrence) vs. "Who may be punished and how much?" (retributive guilt constraint—never punish the innocent).',
  },
  {
    term: 'Corrective Justice',
    tradition: 'Philosophy of Tort Law',
    meaning:
      'The principle that a tortfeasor who wrongfully injures another bears a bilateral duty to repair that specific victim’s wrongful loss, restoring transactional equality between doer and sufferer.',
    source: 'Aristotle, Nicomachean Ethics V.4; Jules Coleman (1992); Arthur Ripstein (2016)',
    contrastTerm: 'Distributive Justice / Deterrence',
    teachingCue:
      'Ask why a negligent driver pays *her* victim directly rather than paying into a general social insurance pool or the state treasury: bilateral repair explains tort law’s A-vs-B structure.',
  },
  {
    term: 'Jus ad Bellum',
    transliteration: 'Justice of Going to War (Latin)',
    tradition: 'Just War Theory',
    meaning:
      'The set of moral criteria governing the decision to resort to armed force: just cause, right intention, legitimate authority, last resort, probability of success, and macro-proportionality.',
    source: 'Aquinas, ST II-II Q.40; Michael Walzer, Just and Unjust Wars (1977)',
    contrastTerm: 'Jus in Bello / Jus post Bellum',
    teachingCue:
      'Separate the three phases: *ad bellum* (starting war), *in bello* (fighting cleanly), and *post bellum* (just peace and reconstruction).',
  },
  {
    term: 'Moral Equality of Combatants',
    tradition: 'Traditional Just War Theory',
    meaning:
      'Walzer’s thesis that soldiers fighting an unjust war and soldiers fighting a just war hold identical moral permissions to target enemy combatants and identical duties to spare noncombatants.',
    source: 'Michael Walzer, Just and Unjust Wars (1977), Ch. 3',
    contrastTerm: 'Asymmetric Moral Liability',
    teachingCue:
      'Walzer treats unjust soldiers as coerced tools of the state sharing symmetric wartime rights; McMahan retorts that fighting for an unjust cause makes you morally liable while just defenders are innocent.',
  },
  {
    term: 'Stakeholder',
    tradition: 'Business Ethics & Corporate Governance',
    meaning:
      'Any group or individual who can affect or is affected by the achievement of an organization’s objectives—employees, customers, suppliers, local communities, and financiers alike.',
    source: 'R. Edward Freeman, Strategic Management: A Stakeholder Approach (1984)',
    contrastTerm: 'Shareholder Primacy',
    teachingCue:
      'Freeman doesn’t deny profit matters; he denies equity holders hold exclusive fiduciary standing over the constitutive interests of workers, customers, and communities.',
  },
  {
    term: 'Market Failures Approach',
    tradition: 'Business Ethics',
    meaning:
      'Joseph Heath’s view that business managers are morally constrained not to profit by exploiting market failures (externalities, information asymmetries, monopolies), even when legal loopholes allow it.',
    source: 'Joseph Heath, Morality, Competition, and the Firm (2014), Ch. 1 & 4',
    contrastTerm: 'Corporate Social Responsibility (Charity Model)',
    teachingCue:
      'Instead of asking firms to act like moral saints, Heath asks them to act like fair competitors who don’t cheat the efficiency-justifying rules of the market game.',
  },
  {
    term: 'Infosphere',
    tradition: 'Philosophy & Ethics of Information',
    meaning:
      'Floridi’s overarching environment constituted by all informational entities (human, biological, digital, institutional), their properties, interactions, processes, and mutual relations.',
    source: 'Luciano Floridi, The Ethics of Information (2013), Ch. 1 & 4',
    contrastTerm: 'Biosphere / Digital Cyberspace',
    teachingCue:
      'Infosphere is *not* just the internet: any structured reality viewed informationally—from DNA and libraries to servers—is an informational patient worthy of non-entropic care.',
  },
];

export const addedConcepts: CoreConcept[] = [
  // ==================== 1. BIOETHICS, AUTONOMY & CLINICAL TRIAGE (9) ====================
  {
    id: 'informed-consent-disclosure-standards',
    name: 'Informed Consent & Legal Disclosure Standards',
    tier: 'Basic',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    definition:
      'The moral and legal requirement that medical interventions proceed only after voluntary, competent authorization informed by adequate disclosure of risks, benefits, and alternatives.',
    intuitiveAnalogy:
      'An architect cannot tear down and rebuild a homeowner’s kitchen merely because the renovation raises property value; the homeowner decides what happens inside their own walls.',
    mechanism:
      'Courts and bioethicists distinguish three disclosure standards: (1) Professional Practice (what peers customarily disclose), (2) Reasonable Person (what a typical patient needs to decide, Canterbury v. Spence), and (3) Subjective Standard (tailored to this individual patient’s specific values).',
    nuanceAndEdgeCases:
      'Beauchamp and Childress reject reducing informed consent to signed paperwork ("event model"), emphasizing ongoing communicative understanding; therapeutic privilege—withholding data likely to cause direct grave harm—is narrowly bounded and easily abused.',
    argueAndTeachPlaybook:
      'In debates, ask which disclosure standard governs a concert pianist facing a 1% finger-nerve risk: Professional Practice might omit it, while the Subjective Standard mandates disclosure.',
    linkedConceptIds: [
      'principlism-spec-balancing',
      'surrogate-substituted-judgment-best-interests',
      'clinical-equipoise-research-ethics',
    ],
    linkedSuiteIds: ['ethics', 'social-philosophy'],
    primarySource:
      'Beauchamp & Childress, Principles of Biomedical Ethics (8th ed., 2019), Ch. 4; Canterbury v. Spence (1972)',
    recallAnchor:
      'Three disclosure thresholds: Peer Custom, Reasonable Person, Specific Patient; signed form ≠ consent.',
  },
  {
    id: 'surrogate-substituted-judgment-best-interests',
    name: 'Surrogate Standards: Substituted Judgment vs. Best Interests',
    tier: 'Intermediate',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    definition:
      'The hierarchical framework governing proxy medical decisions for incapacitated patients: prioritizing explicit advance directives, then substituted judgment, and finally the best interests standard.',
    intuitiveAnalogy:
      'Choosing a restaurant for an unconscious friend by first checking their handwritten note, next recalling their lifelong hatred of spicy food, and only if you never knew their tastes picking the healthiest meal.',
    mechanism:
      'Buchanan and Brock order surrogate standards by fidelity to autonomy: advance directives reflect prior self-determination; substituted judgment reconstructs what this patient would decide if competent; best interests evaluates net welfare objectively when prior preferences are absent or incoherent.',
    nuanceAndEdgeCases:
      'Ronald Dworkin’s precedent autonomy vs. Rebecca Dresser’s experiential-interests challenge: what if an advanced-dementia patient now visibly enjoys simple pleasures, contradicting an earlier directive refusing life extension?',
    argueAndTeachPlaybook:
      'Never let students collapse substituted judgment into "what the family wants." Surrogates must channel the *patient’s* values, not their own grief or guilt.',
    linkedConceptIds: [
      'informed-consent-disclosure-standards',
      'principlism-spec-balancing',
      'rachels-active-passive-euthanasia',
    ],
    linkedSuiteIds: ['philosophy-of-mind', 'ethics'],
    primarySource:
      'Buchanan & Brock, Deciding for Others (1989), Ch. 2; Dworkin, Life’s Dominion (1993), Ch. 8',
    recallAnchor:
      'Advance Directive -> Substituted Judgment (their values) -> Best Interests (objective welfare).',
  },
  {
    id: 'scarce-resource-triage-qalys',
    name: 'Pandemic & Scarce-Resource Triage: QALYs vs. Priority',
    tier: 'Advanced',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    definition:
      'Ethical allocation principles for life-saving medical resources (ventilators, organs, vaccines) when demand catastrophically exceeds supply, balancing utilitarian life-years saved against equity and priority.',
    intuitiveAnalogy:
      'On a sinking ship with too few lifeboats, choosing between saving the largest total headcount, saving the youngest who haven’t had a full life yet, or drawing fair straws.',
    mechanism:
      'Emanuel et al. synthesize four core values: maximizing benefits (lives and life-years saved), treating people equally (random selection among comparable prognoses), rewarding instrumental value (frontline health workers), and giving priority to the worst off (youngest or sickest). QALYs quantify life-years adjusted for morbidity.',
    nuanceAndEdgeCases:
      'Disability-rights scholars (e.g., Elizabeth Barnes, John Harris’s critique of QALYs) warn that using baseline quality-of-life weights discriminates twice against disabled patients ("double jeopardy"), and raw "first-come, first-served" disguises socioeconomic privilege as fairness.',
    argueAndTeachPlaybook:
      'Separate saving *most lives* from saving *most life-years* from *QALY-weighted* years: a 20-year-old paraplegic vs. a 20-year-old non-disabled patient exposes whether quality weights introduce ableist bias.',
    linkedConceptIds: [
      'principlism-spec-balancing',
      'surrogate-substituted-judgment-best-interests',
    ],
    linkedSuiteIds: ['axiology', 'political-philosophy'],
    primarySource:
      'Emanuel et al., "Fair Allocation of Scarce Medical Resources in the Time of Covid-19" (NEJM, 2020); John Harris, "QALYfying the Value of Life" (1987)',
    recallAnchor:
      'Maximize lives/life-years vs. Fair Innings vs. Lottery; watch out for QALY disability double-jeopardy.',
  },
  {
    id: 'human-enhancement-procreative-beneficence',
    name: 'Human Enhancement & Procreative Beneficence',
    tier: 'Intermediate',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    definition:
      'The debate over non-therapeutic biomedical and genetic interventions, pitting enhancement optimists (Savulescu, Bostrom) against bioconservatives (Sandel, Kass) on agency, humility, and justice.',
    intuitiveAnalogy:
      'Contrast tuning a violin so it plays in pitch (therapy) with genetically engineering a child’s absolute pitch and height before birth so they win competitions (enhancement).',
    mechanism:
      'Julian Savulescu’s Principle of Procreative Beneficence argues parents ought to select embryos expected to have the greatest well-being (including non-disease cognitive/temperamental traits); Nick Bostrom defends enhancing posthuman healthspans. Michael Sandel counters that hyper-agency erodes openness to the "giftedness" of life and weakens solidarity with the unfortunate.',
    nuanceAndEdgeCases:
      'Therapy-vs.-enhancement boundaries blur in vaccines or preventive gene editing; furthermore, Savulescu concedes Procreative Beneficence is a prima facie reason that can be overridden by social inequality or expressive harm (e.g., selecting for traits only rewarded by unjust prejudice).',
    argueAndTeachPlaybook:
      'Challenge both sides: ask Sandel whether corrective eyeglasses or tutoring also erode "giftedness," and ask Savulescu whether selecting against minority traits validates social bias.',
    linkedConceptIds: [
      'principlism-spec-balancing',
      'marquis-flo-vs-warren-personhood',
    ],
    linkedSuiteIds: ['emerging-philosophy', 'ethics', 'axiology'],
    primarySource:
      'Michael Sandel, The Case Against Perfection (2007); Julian Savulescu, "Procreative Beneficence" (2001); Nick Bostrom, "Human Genetic Enhancements" (2003)',
    recallAnchor:
      'Savulescu: select best expected life; Sandel: hyper-agency destroys giftedness, humility & solidarity.',
  },
  {
    id: 'marquis-flo-vs-warren-personhood',
    name: 'Future-Like-Ours vs. Psychological Personhood Criteria',
    tier: 'Advanced',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    definition:
      'Two sharply opposed frameworks on fetal moral status: Don Marquis’s deprivation-of-a-future argument against abortion versus Mary Anne Warren’s cognitive criteria for moral personhood.',
    intuitiveAnalogy:
      'Warren checks whether the house currently has working lights, locks, and inhabitants (present cognitive capacities); Marquis checks whether burning the blueprint destroys decades of future living inside.',
    mechanism:
      'Warren identifies five traits central to personhood (consciousness, reasoning, self-motivated activity, communication, self-concept), concluding fetuses are genetically human but not moral persons. Marquis sidesteps personhood entirely: killing any adult is wrong because it deprives them of a "future-like-ours" (FLO), and an early fetus already possesses an FLO.',
    nuanceAndEdgeCases:
      'Critics press Marquis on contraception (does an unfertilized sperm-egg pair lack a determinately single subject with an FLO?) and on non-conscious early fetuses lacking psychological continuity (McMahan’s time-relative interest account); Warren faces infanticide parity objections.',
    argueAndTeachPlaybook:
      'Map the triangle cleanly: Warren denies fetal personhood; Thomson grants personhood yet defends abortion via bodily rights; Marquis ignores personhood and grounds wrongness in future-deprivation.',
    linkedConceptIds: [
      'right-to-life-vs-unjust-killing',
      'argument-from-marginal-cases',
    ],
    linkedSuiteIds: ['metaphysics', 'philosophy-of-mind', 'ethics'],
    primarySource:
      'Don Marquis, "Why Abortion Is Immoral" (1989); Mary Anne Warren, "On the Moral and Legal Status of Abortion" (1973)',
    recallAnchor:
      'Warren = present psychological traits; Marquis = deprivation of a valuable Future-Like-Ours (FLO).',
  },
  {
    id: 'rachels-active-passive-euthanasia',
    name: 'Active vs. Passive Euthanasia & Killing vs. Letting Die',
    tier: 'Basic',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    definition:
      'James Rachels’s argument against the American Medical Association’s traditional policy permitting passive euthanasia (withholding/withdrawing treatment) while condemning active euthanasia (lethal administration).',
    intuitiveAnalogy:
      'Smith drowns his six-year-old cousin in the bathtub for inheritance money; Jones watches his cousin accidentally slip, hit his head, and drown while standing ready to push him down if needed. Neither is less monstrous.',
    mechanism:
      'Rachels compares Smith (active killing) and Jones (intentional letting die) to neutralize confounding variables (motive, certainty, effort), arguing the bare difference between killing and letting die carries no intrinsic moral weight—and active euthanasia is often *more* humane because it avoids protracted agony.',
    nuanceAndEdgeCases:
      'Rachels does *not* claim all killings equal all lettings-die—only that the distinction *in itself* makes no moral difference once motives and consequences match. Critics (Bonnie Steinbock, Philippa Foot) argue clinicians withholding futile extraordinary care differ in intention and causal structure from Jones’s murderous neglect.',
    argueAndTeachPlaybook:
      'Emphasize Rachels’s methodological move ("bare difference"): hold motives and outcomes fixed before testing whether active vs. passive actually changes your verdict.',
    linkedConceptIds: [
      'doctrine-of-double-effect-bioethics',
      'surrogate-substituted-judgment-best-interests',
      'principlism-spec-balancing',
    ],
    linkedSuiteIds: ['ethics'],
    primarySource: 'James Rachels, "Active and Passive Euthanasia" (NEJM, 1975)',
    recallAnchor:
      'Smith & Jones bathtub cases isolate the bare active/passive difference; intention & agony govern outcome.',
  },
  {
    id: 'doctrine-of-double-effect-bioethics',
    name: 'Doctrine of Double Effect & Palliative Sedation',
    tier: 'Intermediate',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    definition:
      'A non-consequentialist rule permitting an act with a foreseen harmful side effect when the harm is neither intended as an end nor used as the causal means to the good outcome.',
    intuitiveAnalogy:
      'A tactical bomber targets an ammunition factory knowing nearby civilians will tragically die (foreseen side effect), whereas a terror bomber targets the civilians themselves to force surrender (intended means).',
    mechanism:
      'Four classical conditions must all hold: (1) the act itself is morally permissible/neutral, (2) the agent intends only the good effect and merely foresees the bad, (3) the bad effect is not the causal means to the good, and (4) there is a proportionately grave reason to permit the bad effect.',
    nuanceAndEdgeCases:
      'In bioethics, DDE justifies high-dose opioids or palliative sedation for refractory terminal pain even if death is hastened—yet critics (Rachels, Scanlon, Bennett) press the "closeness problem": how finely can intention be sliced when a craniotomy crushes a fetal skull to save a mother?',
    argueAndTeachPlaybook:
      'Test DDE using the Counterfactual Intention Test: if the patient survived pain-free after morphine, the palliative doctor succeeded; if they survived after lethal injection, the euthanizing act failed.',
    linkedConceptIds: [
      'rachels-active-passive-euthanasia',
      'walzer-supreme-emergency',
    ],
    linkedSuiteIds: ['ethics'],
    primarySource:
      'Thomas Aquinas, Summa Theologiae II-II, Q. 64, Art. 7; Philippa Foot, "The Problem of Abortion and the Doctrine of the Double Effect" (1967); Warren Quinn (1989)',
    recallAnchor:
      '4 DDE checks: permissible act, bad not intended, bad not means, proportionate good.',
  },
  {
    id: 'clinical-equipoise-research-ethics',
    name: 'Clinical Equipoise, Nuremberg Code & Belmont Report',
    tier: 'Intermediate',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    definition:
      'The foundational ethical architecture of human-subjects research: voluntary consent (Nuremberg), Respect for Persons, Beneficence, Justice (Belmont), and community-wide therapeutic uncertainty (Freedman’s clinical equipoise).',
    intuitiveAnalogy:
      'A judge cannot ethically flip a coin to assign one patient to a known inferior surgery just to gather cleaner statistical data; randomization is fair only while honest experts genuinely disagree on which treatment works better.',
    mechanism:
      'The Nuremberg Code (1947) makes voluntary, informed subject consent absolute; the Belmont Report (1979) anchors research regulation in three principles (informed consent, risk-benefit assessment, fair subject selection). Benjamin Freedman (1987) replaces fragile individual "theoretical equipoise" with "clinical equipoise"—honest disagreement among competent clinical experts.',
    nuanceAndEdgeCases:
      'Clinical equipoise governs therapeutic trials (preventing exploitation of patient-subjects under the therapeutic misconception), whereas Phase I healthy-volunteer toxicity studies rely on informed non-therapeutic consent and stringent risk caps rather than equipoise.',
    argueAndTeachPlaybook:
      'Highlight the "therapeutic misconception": trial subjects routinely assume randomization aims at *their* individualized care, making clinical equipoise and candid consent essential.',
    linkedConceptIds: [
      'informed-consent-disclosure-standards',
      'placebo-controls-standard-of-care',
      'research-integrity-ffp-coi',
    ],
    linkedSuiteIds: ['philosophy-of-science', 'ethics'],
    primarySource:
      'Nuremberg Code (1947); Belmont Report (1979); Benjamin Freedman, "Equipoise and the Ethics of Clinical Research" (NEJM, 1987)',
    recallAnchor:
      'Nuremberg = absolute consent; Belmont = Respect, Beneficence, Justice; Freedman = community clinical equipoise.',
  },
  {
    id: 'placebo-controls-standard-of-care',
    name: 'Placebo Controls & Standard-of-Care Exploitation',
    tier: 'Expert',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    definition:
      'The fierce debate in global clinical research over when trials in resource-poor settings may test new drugs against placebo rather than the best globally proven standard of care.',
    intuitiveAnalogy:
      'Testing a cheaper fire extinguisher in a poor neighborhood by giving half the houses an empty canister instead of the standard extinguisher available across town.',
    mechanism:
      'Following the 1990s perinatal HIV/AZT trials in Sub-Saharan Africa, Marcia Angell condemned placebo arms where an effective regimen (076) existed globally, equating it to Tuskegee double standards. Defenders (Robert Levine, Ezekiel Emanuel) countered that local "best attainable" controls yield faster actionable answers for poor health systems when global regimens are unaffordable.',
    nuanceAndEdgeCases:
      'The Declaration of Helsinki generally restricts placebo use when proven interventions exist, allowing exceptions only for compelling scientific reasons *and* no risk of serious or irreversible harm; Emanuel, Wendler, and Grady add "fair benefits" and collaborative partnership benchmarks against exploitation.',
    argueAndTeachPlaybook:
      'Distinguish non-exploitation (are subjects made worse off than locally available care?) from universal justice (does sponsoring a cheaper local trial ratify unjust global drug pricing?).',
    linkedConceptIds: [
      'clinical-equipoise-research-ethics',
      'principlism-spec-balancing',
    ],
    linkedSuiteIds: ['political-philosophy', 'philosophy-of-science'],
    primarySource:
      'Marcia Angell, "The Ethics of Clinical Research in the Third World" (NEJM, 1997); WMA Declaration of Helsinki; Emanuel, Wendler & Grady (JAMA, 2000)',
    recallAnchor:
      'Global best proven standard (Angell/Helsinki) vs. Local pragmatic relevance without irreversible harm.',
  },

  // ==================== 2. ANIMAL ETHICS & MORAL STATUS (6) ====================
  {
    id: 'korsgaard-fellow-creatures',
    name: 'Kantian Animal Ethics: Fellow Creatures',
    tier: 'Advanced',
    subfield: 'Animal Ethics & Moral Status',
    definition:
      'Christine Korsgaard’s revision of Kantian ethics arguing that sentient animals are ends-in-themselves whom moral agents owe direct duties, reversing Kant’s own indirect-duty restriction.',
    intuitiveAnalogy:
      'Even if only human lawmakers write traffic statutes, those statutes protect children and pedestrians directly as valuable lives, not merely so drivers don’t scratch each other’s fenders.',
    mechanism:
      'Orthodox Kant claimed we owe duties only *regarding* animals (indirect duties not to erode human compassion). Korsgaard distinguishes *normative* self-government (unique to rational humans) from being a *subject for whom things can be good or bad* (shared by all sentient creatures). When rational agents legislate universal value for their own animal nature, consistency compels valuing all fellow creatures’ final good.',
    nuanceAndEdgeCases:
      'Korsgaard differs sharply from Singer (she is non-utilitarian and refuses to aggregate pain across lives) and even refines Regan by grounding direct duties in *self-constitution* and shared tethered-to-life good rather than intrinsic Platonic properties.',
    argueAndTeachPlaybook:
      'Use Korsgaard to dismantle the cliché that "Kantianism necessarily excludes animals": distinguish who can *author* moral law (moral agents) from whose good moral law *protects* (fellow creatures).',
    linkedConceptIds: [
      'equal-consideration-vs-subjects',
      'nussbaum-nonhuman-capabilities',
      'argument-from-marginal-cases',
    ],
    linkedSuiteIds: ['ethics', 'western-philosophy'],
    primarySource:
      'Christine M. Korsgaard, Fellow Creatures: Our Obligations to the Other Animals (2018), Ch. 6–8; Immanuel Kant, Lectures on Ethics',
    recallAnchor:
      'Orthodox Kant: indirect duties only; Korsgaard: shared tethered good makes animals direct ends-in-themselves.',
  },
  {
    id: 'nussbaum-nonhuman-capabilities',
    name: 'Nussbaum’s Nonhuman Capabilities Approach',
    tier: 'Intermediate',
    subfield: 'Animal Ethics & Moral Status',
    definition:
      'Martha Nussbaum’s extension of the Capabilities Approach to nonhuman animals, grounding justice in enabling each sentient being to flourish according to its characteristic species form of life.',
    intuitiveAnalogy:
      'An eagle needs sky to fly, a dolphin needs pods and ocean sonar space, and a dog needs playful social bonding: denying any creature its species-appropriate capabilities is an injustice, not merely unpleasant.',
    mechanism:
      'Critiquing Rawlsian contractarianism for excluding nonhuman animals as non-reciprocators, Nussbaum proposes ten cross-species capability thresholds (life, bodily health, bodily integrity, senses/imagination/thought, emotions, practical reason, affiliation, other species, play, control over environment) indexed to species norms.',
    nuanceAndEdgeCases:
      'Unlike strict Singerian hedonism, capabilities respect *dignity and diverse flourishing* (a well-fed caged ape deprived of social movement is harmed even without acute physical pain); yet balancing predatory conflicts in the wild pushes Nussbaum toward cautious "respectful stewardship" where feasible.',
    argueAndTeachPlaybook:
      'Contrast Nussbaum with Rawls and Singer: Rawls misses animals because justice isn’t mutual advantage; Singer flattens flourishing into pleasure/pain; Nussbaum asks what each creature can *do and be*.',
    linkedConceptIds: [
      'equal-consideration-vs-subjects',
      'korsgaard-fellow-creatures',
      'wild-animal-suffering-intervention',
    ],
    linkedSuiteIds: ['political-philosophy', 'axiology'],
    primarySource:
      'Martha C. Nussbaum, Frontiers of Justice (2006), Ch. 6 & Justice for Animals (2022)',
    recallAnchor:
      'Justice ≠ mutual contract; every sentient animal deserves threshold species-norm capabilities to flourish.',
  },
  {
    id: 'donaldson-kymlicka-zoopolis',
    name: 'Zoopolis: Animal Citizenship, Denizenship & Sovereignty',
    tier: 'Advanced',
    subfield: 'Animal Ethics & Moral Status',
    definition:
      'Sue Donaldson and Will Kymlicka’s political theory assigning differentiated relational rights to animals based on how they stand relative to human political communities.',
    intuitiveAnalogy:
      'States owe distinct obligations to naturalized citizens, non-citizen permanent residents, and neighboring foreign nations; likewise we owe distinct political duties to dogs, urban raccoons, and wilderness wolves.',
    mechanism:
      'Adding political relationality to Regan’s universal negative rights ("don’t kill or torture"), Zoopolis divides animals into three groups: (1) domesticated animals are *co-citizens* owed positive care, representation, and non-exploitation; (2) wild animals form *sovereign* communities owed non-invasion and habitat protection; (3) liminal animals (squirrels, pigeons) are *denizens* with secure residency rights.',
    nuanceAndEdgeCases:
      'Clashes directly with abolitionist theorists (Gary Francione) who demand ending all animal domestication entirely; Zoopolis holds respectful symbiotic domestication can be non-exploitative and that radical separation harms domesticated animals unable to survive in the wild.',
    argueAndTeachPlaybook:
      'Show how Zoopolis bridges the impasse between "treat all animals identically" and "ignore animals politically": relationality creates positive duties without denying wild autonomy.',
    linkedConceptIds: [
      'equal-consideration-vs-subjects',
      'nussbaum-nonhuman-capabilities',
      'wild-animal-suffering-intervention',
    ],
    linkedSuiteIds: ['political-philosophy', 'social-philosophy'],
    primarySource: 'Sue Donaldson & Will Kymlicka, Zoopolis: A Political Theory of Animal Rights (2011)',
    recallAnchor:
      'Domesticated = Co-Citizens; Wild = Sovereign Nations; Liminal = Denizens.',
  },
  {
    id: 'logic-of-the-larder',
    name: 'The Logic of the Larder & Replaceability',
    tier: 'Expert',
    subfield: 'Animal Ethics & Moral Status',
    definition:
      'The utilitarian puzzle asking whether bringing happy farm animals into existence justifies painlessly killing and replacing them—and whether abolitionist veganism would tragically erase "happy livestock" lives.',
    intuitiveAnalogy:
      'Claiming a farmer is a steer’s greatest benefactor because without the steakhouse demand, the steer would never have grazed sunny pastures for eighteen months.',
    mechanism:
      'Leslie Stephen famously quipped the pig has a stronger interest in bacon-eating than anyone; total classical utilitarianism faces "replaceability": if creature A has a net-positive life and is painlessly replaced by an equally happy creature B, total utility stays constant or rises. Singer initially struggled with non-self-conscious fish/chickens under replaceability before narrowing it via preference/existence asymmetry.',
    nuanceAndEdgeCases:
      'Both Regan’s deontological rights (individuals are not replaceable receptacles) and Derek Parfit’s *prior-existence* distinction dissolve the larder trick: non-existent beings have no frustrated desire to be born, while existing animals have a concrete interest in not being killed.',
    argueAndTeachPlaybook:
      'Expose the larder fallacy via human symmetry: nobody accepts creating happy toddlers to harvest organs at age four under a "better to have lived briefly" rationale.',
    linkedConceptIds: [
      'equal-consideration-vs-subjects',
      'marquis-flo-vs-warren-personhood',
    ],
    linkedSuiteIds: ['axiology', 'recent-philosophy', 'ethics'],
    primarySource:
      'Henry Salt, Animals’ Rights (1892/1914); Peter Singer, Practical Ethics (3rd ed., 2011), Ch. 5; Tom Regan (1983)',
    recallAnchor:
      'Total-utility replaceability vs. non-existent beings having no claim to be born for slaughter.',
  },
  {
    id: 'argument-from-marginal-cases',
    name: 'Argument from Marginal Cases (Species Overlap)',
    tier: 'Intermediate',
    subfield: 'Animal Ethics & Moral Status',
    definition:
      'A consistency argument proving that no cognitive threshold (rationality, syntax, moral agency) separates *all* humans from *all* nonhuman animals without disenfranchising infants or severely cognitively disabled humans.',
    intuitiveAnalogy:
      'If a nightclub bouncer claims "Only people over six feet tall may enter" yet routinely lets in five-foot members of his own family while barring six-foot outsiders, height is a pretext for nepotism.',
    mechanism:
      'Structured as a modus tollens dilemma: (1) If rationality or moral reciprocity were necessary for direct moral standing, then human infants and individuals with profound cognitive impairments would lack direct standing. (2) Since they manifestly possess direct moral standing, cognitive agency is not necessary. Therefore, excluding nonhuman animals with equal or higher cognitive/sentient capacities solely for species membership is arbitrary speciesism.',
    nuanceAndEdgeCases:
      'Sophisticated critics respond via "kind-based" or "modal personhood" defenses (Carl Cohen, Tibor Machan): infants belong to a *rational kind/species* whose nature is rational agency. Animal ethicists reply (McMahan, James Rachels) that moral status must supervene on an individual’s *own* properties rather than statistical traits of their biological group (analogous to judging an individual by race/sex averages).',
    argueAndTeachPlaybook:
      'Rename it "Argument from Species Overlap" in seminar to avoid ableist connotations, and show the exact fork: either embrace species-level kind essentialism or accept cross-species parity.',
    linkedConceptIds: [
      'equal-consideration-vs-subjects',
      'korsgaard-fellow-creatures',
      'marquis-flo-vs-warren-personhood',
    ],
    linkedSuiteIds: ['ethics', 'logic'],
    primarySource:
      'Peter Singer, Animal Liberation (1975); Tom Regan (1983); Evelyn Pluhar, Beyond Prejudice (1995); Carl Cohen (1986)',
    recallAnchor:
      'No non-speciesist cognitive bar includes all humans while excluding all animals; watch the kind-essentialist reply.',
  },
  {
    id: 'wild-animal-suffering-intervention',
    name: 'Wild Animal Suffering & The Predation Dilemma',
    tier: 'Expert',
    subfield: 'Animal Ethics & Moral Status',
    definition:
      'The severe tension between sentientist duties to reduce immense natural suffering (starvation, parasitism, predation) in the wild and ecological/sovereignty prohibitions against engineering nature.',
    intuitiveAnalogy:
      'If a hiker sees a deer impaled on a tree branch, sentientist ethics urges rescue; scaling up to redesigning entire predator-prey food webs pits compassion against ecological collapse.',
    mechanism:
      'Because r-selected wild organisms produce thousands of offspring that quickly starve or get eaten, Oscar Horta argues aggregate wild suffering dwarfs anthropogenic farming. Jeff McMahan asks whether we would have prima facie reason to phase out predation if ecologically safe; Martha Nussbaum and Donaldson-Kymlicka weigh paternalistic rescue against wild sovereignty and unforeseen trophic cascades.',
    nuanceAndEdgeCases:
      'Marks the sharpest collision between Animal Liberation (Singer/Horta) and Environmental Holism (Leopold/Callicott): Mark Sagoff famously quipped that animal liberationists would pave wilderness or turn lions vegetarian, whereas holistic conservation protects predator populations regardless of prey terror.',
    argueAndTeachPlaybook:
      'Use predation as the ultimate diagnostic litmus test distinguishing Sentientism (suffering matters everywhere), Zoopolis (wild sovereignty vs. disaster aid), and Land Ethic Holism (predators preserve trophic stability).',
    linkedConceptIds: [
      'equal-consideration-vs-subjects',
      'land-ethic-vs-deep-ecology',
      'donaldson-kymlicka-zoopolis',
      'nussbaum-nonhuman-capabilities',
    ],
    linkedSuiteIds: ['ethics', 'axiology'],
    primarySource:
      'Mark Sagoff, "Animal Liberation and Environmental Ethics: Bad Marriage, Quick Divorce" (1984); Jeff McMahan, "The Meat Eaters" (2010); Oscar Horta (2017)',
    recallAnchor:
      'Sentientism flags massive r-selected wild suffering; holism & wild sovereignty resist engineering predation.',
  },

  // ==================== 3. ENVIRONMENTAL & CLIMATE ETHICS (7) ====================
  {
    id: 'rolston-systemic-objective-value',
    name: 'Rolston III: Intrinsic, Instrumental & Systemic Value',
    tier: 'Advanced',
    subfield: 'Environmental & Climate Ethics',
    definition:
      'Holmes Rolston III’s objective environmental axiology distinguishing individual organisms’ intrinsic biological value from the generative "systemic value" of species lineages and ecosystems.',
    intuitiveAnalogy:
      'An individual tree has value like a poem; a species is the poetic form across generations; an ecosystem is the creative language itself producing poems we did not invent.',
    mechanism:
      'Rejecting subjectivist anthropocentrism ("value exists only in a human valuer’s mind"), Rolston argues organisms defend objective biological goods (DNA-encoded telos) before humans arrive. Above organisms stand species (historical evolutionary lines) and ecosystems, which possess *systemic value*—not conscious experience, but projective creativity.',
    nuanceAndEdgeCases:
      'Callicott faults Rolston for ignoring Hume’s guillotine and sounding metaphysically realist about unperceived values; Rolston counters that natural selection already embodies normativity ("struggle for defended life") which human moral observers *discover* rather than fabricate.',
    argueAndTeachPlaybook:
      'Show how Rolston solves the dilemma of why species extinction is worse than an individual deer dying: a deer’s death ends one token, whereas extinction destroys an evolutionary narrative.',
    linkedConceptIds: [
      'land-ethic-vs-deep-ecology',
      'taylor-biocentric-egalitarianism',
      'routley-last-man-argument',
    ],
    linkedSuiteIds: ['axiology', 'metaphysics'],
    primarySource: 'Holmes Rolston III, Environmental Ethics: Duties to and Values in the Natural World (1988)',
    recallAnchor:
      'Organism = intrinsic biological good; Species = historical lineage; Ecosystem = projective systemic value.',
  },
  {
    id: 'taylor-biocentric-egalitarianism',
    name: 'Paul Taylor: Respect for Nature & Biocentric Individualism',
    tier: 'Intermediate',
    subfield: 'Environmental & Climate Ethics',
    definition:
      'A deontological environmental ethic holding that every individual organism is a "teleological center of life" with equal inherent worth, governed by four duties and five conflict-resolution principles.',
    intuitiveAnalogy:
      'Even a non-conscious wildflower strives toward sunlight and water to sustain its own biological flourishing; treating all living beings as equal citizens requires rules when human buildings displace meadows.',
    mechanism:
      'Taylor builds Respect for Nature like Kantian ethics without requiring consciousness: being alive with an individual biological good confers inherent worth (equal across species—rejection of human superiority). To prevent paralysis, he articulates four basic rules (non-maleficence, non-interference, fidelity, restitutive justice) and five priority principles (self-defense, proportionality, minimum wrong, distributive justice, restitutive justice) weighing *basic* against *non-basic* interests.',
    nuanceAndEdgeCases:
      'Unlike Leopold, Taylor denies ecosystems themselves have inherent worth because ecosystems lack an unified individual biological good; unlike Singer, Taylor extends standing to non-sentient plants and bacteria while refusing to crush human survival needs under naive egalitarianism.',
    argueAndTeachPlaybook:
      'Show how Taylor rescues biocentric egalitarianism from absurdity: "equal inherent worth" does not ban picking an apple to survive—his Proportionality Principle forbids sacrificing *basic* survival interests for *non-basic* luxury ones.',
    linkedConceptIds: [
      'land-ethic-vs-deep-ecology',
      'rolston-systemic-objective-value',
      'routley-last-man-argument',
    ],
    linkedSuiteIds: ['ethics', 'axiology'],
    primarySource: 'Paul W. Taylor, Respect for Nature: A Theory of Environmental Ethics (1986)',
    recallAnchor:
      'Teleological centers of life -> equal inherent worth; resolve conflicts via basic vs. non-basic priority rules.',
  },
  {
    id: 'routley-last-man-argument',
    name: 'Routley’s Last Man Argument & Non-Instrumental Value',
    tier: 'Basic',
    subfield: 'Environmental & Climate Ethics',
    definition:
      'Richard Routley’s (Sylvan’s) thought experiment demonstrating that destroying nature remains morally wrong even when no human or sentient observer remains to suffer from the destruction.',
    intuitiveAnalogy:
      'If the sole survivor of a plague spends their final afternoon torching the remaining redwood groves and extincting non-sentient flora before dying painlessly, our revulsion proves redwoods matter beyond human use.',
    mechanism:
      'Traditional Western ethics assumed "basic human chauvinism": nothing matters except human welfare or conscious states. In the Last Man case, zero human interests, aesthetic viewers, or future descendants are harmed—yet bulldozing the biosphere feels wrong. Therefore, non-instrumental value must reside in nature independently of human utility.',
    nuanceAndEdgeCases:
      'Critics (e.g., Thomas Hill Jr. in "Ideals of Human Excellence") argue the Last Man exposes a *virtue defect* (vandalism, lack of humility) in the destroyer rather than proving objective intrinsic value in rocks or trees—forcing environmental ethicists to clarify intrinsic vs. agent-relative explanations.',
    argueAndTeachPlaybook:
      'Ask students: "Why is burning the last forest wrong if the last person dies ten minutes later?" Watch how quickly utilitarian anthropocentrism runs out of reasons.',
    linkedConceptIds: [
      'land-ethic-vs-deep-ecology',
      'rolston-systemic-objective-value',
      'taylor-biocentric-egalitarianism',
    ],
    linkedSuiteIds: ['axiology', 'ethics'],
    primarySource:
      'Richard Routley, "Is There a Need for a New, an Environmental, Ethic?" (Proceedings of the XVth World Congress of Philosophy, 1973)',
    recallAnchor:
      'Last survivor destroys harmless biosphere -> intuitive wrongness refutes pure anthropocentric instrumentalism.',
  },
  {
    id: 'gardiner-perfect-moral-storm',
    name: 'Gardiner’s Perfect Moral Storm & Moral Corruption',
    tier: 'Intermediate',
    subfield: 'Environmental & Climate Ethics',
    definition:
      'Stephen Gardiner’s structural diagnosis explaining why humanity repeatedly fails to act on climate science: global dispersion, intergenerational buck-passing, and theoretical blind spots invite self-serving rationalization.',
    intuitiveAnalogy:
      'Imagine a relay race where every runner gets a cash bonus for sprinting lazily while handing a heavier backpack to the next runner—who isn’t born yet to protest.',
    mechanism:
      'Gardiner dissects three converging storms: (1) Global Storm (causes and impacts span disconnected nations, creating a classic spatial collective-action problem); (2) Intergenerational Storm (an asymmetric "tyranny of the contemporary" where earlier generations capture fossil benefits and export harms forward); (3) Theoretical Storm (ethical theories struggle with non-identity, uncertainty, and catastrophe). Together they breed "moral corruption"—distracting rhetoric that rationalizes inaction.',
    nuanceAndEdgeCases:
      'The Intergenerational Storm is *strictly worse* than a symmetric Prisoner’s Dilemma: in a spatial game, victims can retaliate or bargain; unborn generations have zero reciprocal leverage over today’s emitters.',
    argueAndTeachPlaybook:
      'Connect Gardiner directly to Derek Parfit’s Non-Identity Problem: if climate policy changes *who* gets born in 2100, standard person-affecting harm principles falter—intensifying Gardiner’s Theoretical Storm.',
    linkedConceptIds: [
      'broome-climate-justice-discounting',
      'guha-environmentalism-of-poor',
    ],
    linkedSuiteIds: ['recent-philosophy', 'emerging-philosophy', 'political-philosophy'],
    primarySource: 'Stephen M. Gardiner, A Perfect Moral Storm: The Ethical Tragedy of Climate Change (2011)',
    recallAnchor:
      'Global + Intergenerational + Theoretical storms -> Tyranny of the Contemporary & Moral Corruption.',
  },
  {
    id: 'broome-climate-justice-discounting',
    name: 'Climate Justice, Pure Time Discounting & Emissions Duties',
    tier: 'Expert',
    subfield: 'Environmental & Climate Ethics',
    definition:
      'The normative economics and justice debate over how much present policy should value future people’s welfare (social discount rate) and whether individual carbon footprints violate duties of justice.',
    intuitiveAnalogy:
      'Setting an interest rate on your grandchildren’s lungs: a high pure time discount treats agony in 2120 as morally trivial compared to minor comfort today.',
    mechanism:
      'In the Ramsey equation ($r = \\delta + \\eta g$), economic discounting combines growth-adjusted diminishing marginal utility ($\\eta g$) with pure time preference ($\\delta$). Nicholas Stern and John Broome argue $\\delta$ must be near zero (aside from tiny extinction risk) because mere calendar date does not reduce a person’s moral worth, whereas William Nordhaus uses higher market-calibrated rates. Broome also frames emitting greenhouse gases as an *injustice* (harming others) rather than mere suboptimal charity, while Henry Shue distinguishes *subsistence* from *luxury* emissions.',
    nuanceAndEdgeCases:
      'Philosophers distinguish *individual causal inefficacy* objections (Sinnott-Armstrong: my Sunday drive causes no detectable harm alone) from Broome’s expected-harm and aggregate-justice reply (average lifetime emissions inflict statistical years of lost life, generating strict duties to cut or genuinely offset).',
    argueAndTeachPlaybook:
      'Always separate $\\eta g$ (discounting *commodities* because future people may be wealthier) from $\\delta$ (discounting *well-being itself* just for occurring later—ethically indefensible impartiality failure).',
    linkedConceptIds: [
      'gardiner-perfect-moral-storm',
      'guha-environmentalism-of-poor',
    ],
    linkedSuiteIds: ['axiology', 'emerging-philosophy', 'political-philosophy'],
    primarySource:
      'John Broome, Climate Matters (2012); Nicholas Stern, The Economics of Climate Change (2007); Henry Shue, "Subsistence Emissions and Luxury Emissions" (1993)',
    recallAnchor:
      'Separate commodity growth discounting from pure time preference (delta ≈ 0); emissions = injustice, not charity.',
  },
  {
    id: 'bookchin-social-ecology',
    name: 'Bookchin’s Social Ecology & Hierarchy Critique',
    tier: 'Advanced',
    subfield: 'Environmental & Climate Ethics',
    definition:
      'Murray Bookchin’s thesis that ecological destruction originates in institutionalized human-over-human hierarchies (class, patriarchy, state, capital) rather than an abstract biological "humanity" dominating nature.',
    intuitiveAnalogy:
      'Blaming "Homo sapiens as a species" for toxic rivers is like blaming "passengers" for an oil spill when the shipping cartel deliberately dumped ballast.',
    mechanism:
      'Social ecology pairs evolutionary naturalism ("first nature" giving rise to self-conscious "second nature") with libertarian municipalism. Bookchin sharply attacked Deep Ecology (especially misanthropic population rhetoric in the late 1980s) for erasing power, capitalism, and racism under vague mysticism ("biospheric egalitarianism") that blames starving peasants equally with industrial elites.',
    nuanceAndEdgeCases:
      'Ironically, Arne Naess’s original 1973 manifesto explicitly endorsed an "anti-class posture" and decentralized autonomy—meaning Bookchin’s sharpest targets were often North American neo-Malthusian deep ecologists rather than Naess’s own egalitarian formulation.',
    argueAndTeachPlaybook:
      'Draw the diagnostic contrast: Deep Ecology diagnoses an *ontological* disease (anthropocentrism); Social Ecology diagnoses a *political-structural* disease (intra-human domination projected onto nature).',
    linkedConceptIds: [
      'land-ethic-vs-deep-ecology',
      'guha-environmentalism-of-poor',
    ],
    linkedSuiteIds: ['social-philosophy', 'political-philosophy'],
    primarySource:
      'Murray Bookchin, The Ecology of Freedom (1982) & "Social Ecology versus Deep Ecology" (1987)',
    recallAnchor:
      'Domination of nature stems from human-over-human hierarchy; democratize municipalities rather than mystifying "man."',
  },
  {
    id: 'guha-environmentalism-of-poor',
    name: 'Guha’s Postcolonial Critique & Environmentalism of the Poor',
    tier: 'Advanced',
    subfield: 'Environmental & Climate Ethics',
    definition:
      'Ramachandra Guha’s critique showing that exporting Western "pristine wilderness" preservation models to the Global South displaces indigenous agrarian communities while ignoring First World overconsumption and militarism.',
    intuitiveAnalogy:
      'Fencing off a villager’s ancestral forest as an "untouched tiger sanctuary" for wealthy ecotourists while ignoring the suburban highway culture warming the entire planet.',
    mechanism:
      'In his landmark 1989 essay, Guha exposes two blind spots of American deep ecology: (1) treating wilderness preservation (excluding humans from nature) as universally appropriate harms subsistence forest-dwellers in India and the Global South; (2) framing the crisis around population growth rather than overconsumption by wealthy industrialized nations and industrial militarism.',
    nuanceAndEdgeCases:
      'With Joan Martinez-Alier, Guha champions "the environmentalism of the poor"—movements like Chipko in India where peasant women defend forests precisely because their ecological livelihoods depend on living nature, proving environmentalism need not be anti-human or post-materialist.',
    argueAndTeachPlaybook:
      'Defuse the false binary between "Western ecocentrism" and "anti-environmental development": show how subsistence justice protects biodiversity *with* local communities rather than *against* them.',
    linkedConceptIds: [
      'land-ethic-vs-deep-ecology',
      'bookchin-social-ecology',
      'broome-climate-justice-discounting',
    ],
    linkedSuiteIds: ['social-philosophy', 'political-philosophy'],
    primarySource:
      'Ramachandra Guha, "Radical American Environmentalism and Wilderness Preservation: A Third World Critique" (Environmental Ethics, 1989)',
    recallAnchor:
      'Exporting human-free wilderness models harms Global South poor & hides rich-world overconsumption.',
  },

  // ==================== 4. GENERAL JURISPRUDENCE & LEGAL AUTHORITY (7) ====================
  {
    id: 'raz-service-conception-authority',
    name: 'Raz’s Service Conception & Exclusionary Reasons',
    tier: 'Expert',
    subfield: 'General Jurisprudence & Legal Authority',
    definition:
      'Joseph Raz’s theory of practical authority holding that law legitimately claims to serve subjects by helping them conform better to underlying moral/prudential reasons via content-independent exclusionary directives.',
    intuitiveAnalogy:
      'An experienced air-traffic controller issues landing clearances not because controllers are morally wiser in the abstract, but because pilots who obey rather than improvise their own trajectory land much more safely.',
    mechanism:
      'Raz links three theses: (1) Dependence Thesis (directives must reflect background reasons already applying to subjects); (2) Normal Justification Thesis (authority is justified when subjects better comply with right reason by following the directive than by deciding independently); (3) Pre-emption Thesis (directives are *protected reasons*—a first-order reason to act plus a second-order *exclusionary reason* not to act on conflicting first-order balance).',
    nuanceAndEdgeCases:
      'Crucially, Raz observes that law *necessarily claims* legitimate authority even when particular regimes are unjust and lack it; that very *claim* conceptually constrains what counts as law—grounds for his Exclusive Positivism.',
    argueAndTeachPlaybook:
      'Make sure learners see why authority isn’t "doing something just because someone told you": under the Service Conception, obeying legitimate authority is an indirect way to satisfy reason itself.',
    linkedConceptIds: [
      'exclusive-vs-inclusive-positivism',
      'hart-secondary-rules',
      'dworkin-integrity-hercules',
    ],
    linkedSuiteIds: ['epistemology', 'political-philosophy'],
    primarySource:
      'Joseph Raz, The Morality of Freedom (1986), Ch. 2–3 & Practical Reason and Norms (1975)',
    recallAnchor:
      'Dependence + Normal Justification + Pre-emption (protected exclusionary reasons) = Authority as Service.',
  },
  {
    id: 'exclusive-vs-inclusive-positivism',
    name: 'Exclusive vs. Inclusive Legal Positivism',
    tier: 'Expert',
    subfield: 'General Jurisprudence & Legal Authority',
    definition:
      'The central intra-positivist schism over whether a legal system’s Rule of Recognition may contingently incorporate moral criteria of legal validity (inclusive) or must identify law solely by social sources (exclusive).',
    intuitiveAnalogy:
      'Inclusive positivists allow a club rulebook to say "no unfair penalties," whereas exclusive positivists argue that if umpires must debate fairness to find out what the rule *is*, the rulebook hasn’t settled the dispute yet.',
    mechanism:
      'Inclusive/Soft Positivists (Hart 1994 Postscript, Jules Coleman, W.J. Waluchow) hold that while law and morality are *separable* (no necessary link), a constitution’s Equal Protection or Cruel and Unusual clauses can make moral soundness a contingent legal test. Raz’s Exclusive/Hard Positivism responds with the Authority Argument: if identifying law requires reopening underlying moral debate, law cannot mediate disputes via pre-emptive directives—so moral clauses in constitutions merely *direct judges to make new law* using moral criteria.',
    nuanceAndEdgeCases:
      'Dworkin attacks *both*: inclusive positivism collapses into interpretivism because officials theoretically disagree over moral meanings without a social convention, while exclusive positivism misdescribes judges applying constitutional rights as legislating ex post facto.',
    argueAndTeachPlaybook:
      'Pinpoint the exact difference in how an Exclusive Positivist reads constitutional equality clauses: they aren’t moral *validity tests* for law—they are *directed powers* telling judges to draw on extra-legal morality.',
    linkedConceptIds: [
      'raz-service-conception-authority',
      'hart-secondary-rules',
      'dworkin-integrity-hercules',
    ],
    linkedSuiteIds: ['recent-philosophy', 'ethics'],
    primarySource:
      'Joseph Raz, The Authority of Law (1979) & Ethics in the Public Domain (1994); Jules Coleman, The Practice of Principle (2001); Hart, Concept of Law Postscript (1994)',
    recallAnchor:
      'Inclusive = Rule of Recognition *may* incorporate morality; Exclusive = Sources Thesis forbids moral validity tests.',
  },
  {
    id: 'finnis-new-natural-law',
    name: 'Finnis’s New Natural Law & Focal Meaning of Law',
    tier: 'Advanced',
    subfield: 'General Jurisprudence & Legal Authority',
    definition:
      'John Finnis’s Thomistic-analytic jurisprudence grounding practical reasonableness in seven self-evident basic human goods and defining law’s central case ("focal meaning") by service to the common good.',
    intuitiveAnalogy:
      'A counterfeit $20 bill or a shattered chair still appears in the inventory of bills/furniture in a secondary sense, yet understanding what a chair *is* requires studying an intact, functional chair.',
    mechanism:
      'Rejecting Humean accusations that natural law derives "ought" from biological "is," Finnis posits basic goods (life, knowledge, play, aesthetic experience, sociability/friendship, practical reasonableness, religion) grasped directly by practical reason, plus nine methodological requirements (no arbitrary exclusion of persons, etc.). Law’s *focal meaning* is coordination by reasonable authority for the common good.',
    nuanceAndEdgeCases:
      'Finnis famously clarifies *lex iniusta non est lex* ("an unjust law is not law"): positivists caricature this as denying wicked regimes enforce "laws" in any social sense; Finnis holds unjust enactments *are* intra-systemically valid positive rules yet defective, non-focal cases lacking moral obligation to obey (unless collateral chaos demands compliance).',
    argueAndTeachPlaybook:
      'Disarm the classic strawman of natural law: Finnis agrees with Hart that wicked rules appear in law books—his claim is *explanatory centrality* and *moral authority*, not linguistic denial.',
    linkedConceptIds: [
      'fuller-inner-morality',
      'radbruch-formula-wicked-law',
      'hart-secondary-rules',
    ],
    linkedSuiteIds: ['ethics', 'axiology', 'western-philosophy'],
    primarySource: 'John Finnis, Natural Law and Natural Rights (1980; 2nd ed. 2011), Ch. 1, 3–4, 12',
    recallAnchor:
      'Seven basic goods + practical reasonableness; unjust law = peripheral/corrupt case lacking moral obligation, not non-existent rule.',
  },
  {
    id: 'kelsen-pure-theory-grundnorm',
    name: 'Kelsen’s Pure Theory of Law & the Grundnorm',
    tier: 'Advanced',
    subfield: 'General Jurisprudence & Legal Authority',
    definition:
      'Hans Kelsen’s neo-Kantian legal positivism purifying legal science from both sociology and moral ideology by grounding a hierarchical norm pyramid (Stufenbau) in a presupposed Basic Norm (Grundnorm).',
    intuitiveAnalogy:
      'Why does a municipal parking ticket bind you? Because a city bylaw authorized it, which rests on a state code, which rests on the constitution—and at the apex sits a logical "Suppose the first constitution is binding" premise.',
    mechanism:
      'Strict Humean separation of Is (*Sein*) and Ought (*Sollen*): a factual act of legislation cannot by itself create a normative legal duty unless interpreted through a higher empowering norm. Because tracing chains of validity cannot continue infinitely, jurists must presuppose a *Grundnorm* ("One ought to behave as the historically first constitution prescribes") whenever a system is *by and large efficacious*.',
    nuanceAndEdgeCases:
      'Compare Kelsen and Hart carefully: both are legal positivists separating law from morality, yet Hart rejects Kelsen’s reduction of every law to sanction-directing norms aimed at officials AND replaces Kelsen’s non-empirical transcendental Grundnorm with an observable social Rule of Recognition.',
    argueAndTeachPlaybook:
      'Never equate "Pure Theory" with moral purity: Kelsen means methodologically *pure* of both empirical psychology/sociology and moral natural law.',
    linkedConceptIds: [
      'hart-secondary-rules',
      'radbruch-formula-wicked-law',
      'exclusive-vs-inclusive-positivism',
    ],
    linkedSuiteIds: ['epistemology', 'logic'],
    primarySource: 'Hans Kelsen, Pure Theory of Law (2nd ed., 1960; trans. Max Knight, 1967)',
    recallAnchor:
      'Ought comes only from Ought; dynamic norm hierarchy (Stufenbau) capped by presupposed Grundnorm (not empirical fact).',
  },
  {
    id: 'legal-realism-holmes-llewellyn',
    name: 'American Legal Realism: Holmes’s Bad Man & Rule Skepticism',
    tier: 'Basic',
    subfield: 'General Jurisprudence & Legal Authority',
    definition:
      'The anti-formalist movement analyzing law not as deductive geometry from abstract paper rules, but as predictions of what courts will do in fact, shaped by social context and judicial judgment.',
    intuitiveAnalogy:
      'A weather forecast tells a farmer whether rain will soak the fields tomorrow; likewise, Holmes’s "bad man" doesn’t care about lofty legal axioms—he wants to know what check the judge will actually make him write.',
    mechanism:
      'Oliver Wendell Holmes Jr. separated law from moralistic rhetoric ("The life of the law has not been logic; it has been experience"), proposing the Prediction Theory. Later Realists split: Karl Llewellyn (*rule-skepticism* toward "paper rules" vs. "real rules" and judicial "situation-sense") and Jerome Frank (*fact-skepticism*, emphasizing the unpredictability of witness testimony and trial fact-finding).',
    nuanceAndEdgeCases:
      'H.L.A. Hart sharply critiqued radical rule-skepticism in *The Concept of Law* Ch. 7: a judge inside a courtroom cannot use "what I predict I will do" as a rule of decision, and judicial authority itself presupposes valid secondary rules of adjudication.',
    argueAndTeachPlaybook:
      'Distinguish the caricature ("what the judge ate for breakfast") from serious Legal Realism (Llewellyn’s empirical study of commercial custom and rival equally valid canons of statutory interpretation).',
    linkedConceptIds: [
      'hart-secondary-rules',
      'dworkin-integrity-hercules',
    ],
    linkedSuiteIds: ['philosophical-schools', 'social-philosophy'],
    primarySource:
      'Oliver Wendell Holmes Jr., "The Path of the Law" (Harvard Law Review, 1897); Karl Llewellyn, The Bramble Bush (1930)',
    recallAnchor:
      'Holmes’s Bad Man = prediction of court sanctions; Llewellyn = paper vs. real rules; Hart’s reply = judges can’t predict themselves.',
  },
  {
    id: 'radbruch-formula-wicked-law',
    name: 'The Radbruch Formula & Extreme Statutory Injustice',
    tier: 'Intermediate',
    subfield: 'General Jurisprudence & Legal Authority',
    definition:
      'Gustav Radbruch’s post-WWII legal-philosophical threshold holding that while positive statutes normally prevail even when unjust for the sake of legal certainty, intolerably unjust or deliberately unequal statutes lose legal character.',
    intuitiveAnalogy:
      'An imperfect referee’s call stands to keep the match orderly—until the referee starts disqualifying players purely by ethnicity and rewriting rules mid-play, ceasing to officiate a real game at all.',
    mechanism:
      'Radbruch posits three antinomic pillars of the idea of law: justice, purposiveness, and legal certainty. Normally certainty trumps mild injustice; under the *Intolerability Formula*, when statutory injustice reaches an intolerable degree, certainty yields to justice. Under the *Disavowal Formula*, where equality is not even striven for (e.g., Nazi racial expropriation decrees), the statute is "statutory lawlessness" (*gesetzliches Unrecht*) lacking legal nature.',
    nuanceAndEdgeCases:
      'Robert Alexy defends the Radbruch Formula in post-Nazi and Berlin Wall border-guard trials to preserve constitutional human rights without retroactive criminal punishment, whereas Hart (1958) contends it is more intellectually honest to keep wicked laws legally valid and openly punish perpetrators via transparent retroactive statutes.',
    argueAndTeachPlaybook:
      'Contrast Radbruch’s *extreme threshold* with crude natural law: Radbruch actually *defends* legal certainty for 99% of imperfect laws, invoking invalidation only at the abyss.',
    linkedConceptIds: [
      'fuller-inner-morality',
      'finnis-new-natural-law',
      'hart-secondary-rules',
    ],
    linkedSuiteIds: ['political-philosophy', 'ethics'],
    primarySource:
      'Gustav Radbruch, "Statutory Lawlessness and Supra-Statutory Law" (1946); Robert Alexy, The Argument from Injustice (2002)',
    recallAnchor:
      'Certainty usually beats mild injustice; *intolerable* injustice or deliberate denial of equality voids legal validity.',
  },
  {
    id: 'hart-devlin-offense-harm',
    name: 'Hart-Devlin Debate, Legal Moralism & Feinberg’s Offense Principle',
    tier: 'Intermediate',
    subfield: 'General Jurisprudence & Legal Authority',
    definition:
      'The classic debate over whether criminal law may punish private consensual immorality to preserve societal cohesion (Devlin), or is bounded by harm to others (Mill/Hart) and captive-audience offense (Feinberg).',
    intuitiveAnalogy:
      'Outlawing private conduct between consenting adults inside a locked home to prevent moral "unraveling" (Devlin) vs. banning blaring hate slurs or public exposure on a crowded subway train you cannot escape (Feinberg).',
    mechanism:
      'Following the 1957 Wolfenden Report recommending decriminalizing private consensual homosexuality, Lord Patrick Devlin argued society shares a constitutive moral fabric like a common bond—so gross violations of shared moral sentiment threaten social disintegration as surely as treason. H.L.A. Hart replied that Devlin offers zero empirical proof of social collapse, confuses changing conventional morals with societal extinction, and ignores the acute suffering inflicted by criminalizing intimate conduct. Joel Feinberg later mapped liberty-limiting principles systematically, refining Mill’s Harm Principle (wrongful setback to interests) and adding a carefully constrained Offense Principle.',
    nuanceAndEdgeCases:
      'Notice Hart actually parted ways with pure Millian anti-paternalism, defending *soft paternalism* (e.g., seatbelt laws or drug controls preventing unfree self-harm) while firmly rejecting Devlin’s *legal moralism*.',
    argueAndTeachPlaybook:
      'Clarify the three distinct justifications often jumbled together: Harm to Others (Mill/Feinberg), Soft Paternalism (Hart), Captive Offense (Feinberg), and Pure Legal Moralism (Devlin).',
    linkedConceptIds: [
      'hart-secondary-rules',
      'raz-service-conception-authority',
    ],
    linkedSuiteIds: ['political-philosophy', 'ethics'],
    primarySource:
      'Patrick Devlin, The Enforcement of Morals (1965); H.L.A. Hart, Law, Liberty, and Morality (1963); Joel Feinberg, Harm to Others (1984) & Offense to Others (1985)',
    recallAnchor:
      'Devlin = society disintegrates without enforced shared morals; Hart = rejects moralism, accepts narrow paternalism; Feinberg = Harm + non-trivial captive Offense.',
  },

  // ==================== 5. PUNISHMENT, CRIMINAL & TORT JUSTICE (5) ====================
  {
    id: 'hart-prolegomenon-punishment',
    name: 'Hart’s Mixed Theory: Aim vs. Distribution of Punishment',
    tier: 'Intermediate',
    subfield: 'Punishment, Criminal & Tort Justice',
    definition:
      'H.L.A. Hart’s reconciliation of utilitarian deterrence and Kantian retributivism by separating the *General Justifying Aim* of criminal punishment from the *Principles of Distribution*.',
    intuitiveAnalogy:
      'Why does a soccer league have red cards? To keep matches safe and fair (forward-looking aim). Who may get a red card? Only a player who actually committed a qualifying foul (backward-looking distribution rule).',
    mechanism:
      'Extending John Rawls’s distinction ("Two Concepts of Rules", 1955) between justifying an institution and justifying an action within it, Hart rejects pure utilitarianism (which struggles to bar framing an innocent scapegoat if riots are averted) and pure retributivism (which treats inflicting suffering as an intrinsic good independent of crime reduction). Hart assigns crime-prevention as the *General Justifying Aim*, while *Retribution in Distribution* strictly requires a guilty offense committed voluntarily.',
    nuanceAndEdgeCases:
      'Hart further distinguishes *liability* ("only punish the guilty") from *amount* (proportionality constraints—preventing exemplary life sentences for minor parking violations even if maximally deterrent).',
    argueAndTeachPlaybook:
      'This is the cleanest bridge across the punishment deadlock: ask students "Why have prisons?" (utilitarian) separately from "Who goes to prison?" (retributive desert/voluntary guilt).',
    linkedConceptIds: [
      'expressive-communicative-punishment',
      'restorative-justice-paradigm',
      'mens-rea-moral-luck-criminal',
    ],
    linkedSuiteIds: ['ethics', 'political-philosophy'],
    primarySource:
      'H.L.A. Hart, "Prolegomenon to the Principles of Punishment" in Punishment and Responsibility (1968); John Rawls, "Two Concepts of Rules" (1955)',
    recallAnchor:
      'General Justifying Aim = crime reduction (utilitarian); Distribution = voluntary guilt & proportionality (retributive guardrails).',
  },
  {
    id: 'expressive-communicative-punishment',
    name: 'Expressive & Communicative Theories of Punishment',
    tier: 'Advanced',
    subfield: 'Punishment, Criminal & Tort Justice',
    definition:
      'Theories viewing hard treatment not merely as deterrence or metaphysical payback, but as authoritative moral condemnation (Feinberg) or reciprocal secular penance appealing to the offender’s moral agency (Duff).',
    intuitiveAnalogy:
      'A stern fine or apology differs from a parking fee: a fee prices an allowed transaction, whereas punishment publicly declares "this act was wrongful and we stand with the victim."',
    mechanism:
      'Joel Feinberg ("The Expressive Function of Punishment", 1965) distinguishes penalties (parking tickets) from *punishments*, which carry conventional symbols of societal reprobation, disavowal, and vindication of law. R.A. Duff (*Punishment, Communication, and Community*, 2001) upgrades mere *expression* (one-way broadcast) to two-way *moral communication*: hard treatment serves as secular penance seeking the offender’s repentance, reform, and reconciliation with the political community.',
    nuanceAndEdgeCases:
      'Duff concedes liberal state punishment risks paternalism unless justified as calling fellow citizens to account for *public wrongs* (acts violating core civic bonds), leaving private vices unpunished. Critics question whether coercive prison genuinely fosters moral dialogue.',
    argueAndTeachPlaybook:
      'Highlight Feinberg’s penalty-vs.-punishment test and Duff’s shift from *expression* (talking *at* an offender) to *communication* (calling a rational fellow citizen to answer).',
    linkedConceptIds: [
      'hart-prolegomenon-punishment',
      'restorative-justice-paradigm',
      'hart-devlin-offense-harm',
    ],
    linkedSuiteIds: ['social-philosophy', 'ethics'],
    primarySource:
      'Joel Feinberg, "The Expressive Function of Punishment" (1965); R.A. Duff, Punishment, Communication, and Community (2001)',
    recallAnchor:
      'Feinberg = conventional reprobation distinguishing punishment from mere fees; Duff = communicative secular penance.',
  },
  {
    id: 'restorative-justice-paradigm',
    name: 'Restorative Justice & Reintegrative Shaming',
    tier: 'Basic',
    subfield: 'Punishment, Criminal & Tort Justice',
    definition:
      'An alternative justice paradigm framing crime primarily as a rupture of human relationships and harm to concrete victims and communities rather than solely an abstract breach of state statute.',
    intuitiveAnalogy:
      'Instead of merely locking a vandal in a distant cage while the injured neighbor gets nothing, bringing offender, victim, and community together to confront the harm, repair the damage, and reintegrate the wrongdoer.',
    mechanism:
      'Pioneered by Howard Zehr and John Braithwaite (*Crime, Shame and Reintegration*, 1989), restorative justice contrasts *stigmatizing* shaming (which labels the offender permanently outcast and breeds subcultures of crime) with *reintegrative* shaming (condemning the *deed* strongly within a supportive circle followed by gestures of forgiveness and restitution).',
    nuanceAndEdgeCases:
      'Duff and Ashworth debate whether restorative conferences replace punishment or represent an *alternative mode* of communicative accountability; serious objections arise where power imbalances (e.g., domestic abuse) expose vulnerable victims to informal pressure or wildly unequal outcomes for identical crimes.',
    argueAndTeachPlaybook:
      'Compare the three core questions: Retribution asks "What rule was broken and what desert is owed?" Restorative justice asks "Who was harmed, what are their needs, and who owes repair?"',
    linkedConceptIds: [
      'hart-prolegomenon-punishment',
      'expressive-communicative-punishment',
      'corrective-justice-tort-law',
    ],
    linkedSuiteIds: ['social-philosophy', 'political-philosophy'],
    primarySource:
      'John Braithwaite, Crime, Shame and Reintegration (1989); Howard Zehr, Changing Lenses (1990)',
    recallAnchor:
      'Crime = relational harm; reintegrative shaming condemns the act while welcoming repaired belonging.',
  },
  {
    id: 'mens-rea-moral-luck-criminal',
    name: 'Mens Rea, Strict Liability & Resultant Moral Luck',
    tier: 'Expert',
    subfield: 'Punishment, Criminal & Tort Justice',
    definition:
      'The criminal-law puzzle of why actual outcomes beyond an agent’s control (like whether a reckless shot hits a bird or a hidden hiker) double criminal sentences despite identical culpability (*mens rea*).',
    intuitiveAnalogy:
      'Two equally drunk drivers run the identical red light: one hits nothing and gets a fine; the other kills a pedestrian stepping off the curb by sheer tragic timing and faces manslaughter prison.',
    mechanism:
      'Criminal culpability normally requires both *actus reus* (wrongful conduct) and *mens rea* (intent, knowledge, recklessness, or negligence), excepting narrow *strict liability* offenses. Drawing on Bernard Williams and Thomas Nagel’s analysis of *resultant moral luck*, legal theorists ask whether punishing completed murder far more harshly than an identically executed *attempted* murder (where a bird happens to deflect the bullet) violates the control principle.',
    nuanceAndEdgeCases:
      'Anti-luck theorists (Sanford Kadish, Andrew Ashworth) argue attempts and completions deserve equal punishment; defenders of outcome-sensitivity (Tony Honoré’s outcome responsibility, Michael Moore, R.A. Duff) counter that our agency genuinely extends into the consequences we bring about—and success gives different public grounds for condemnation.',
    argueAndTeachPlaybook:
      'Use the "intercepted bullet" scenario in seminar: students almost universally feel tempted to punish the killer more than the attempter, forcing them to defend or abandon Kantian control.',
    linkedConceptIds: [
      'hart-prolegomenon-punishment',
      'expressive-communicative-punishment',
      'corrective-justice-tort-law',
    ],
    linkedSuiteIds: ['ethics', 'recent-philosophy'],
    primarySource:
      'Thomas Nagel, "Moral Luck" (1979); Sanford Kadish, "Foreword: The Criminal Law and the Luck of the Draw" (1994); R.A. Duff (1996)',
    recallAnchor:
      'Identical mens rea + chance divergence in outcome = resultant moral luck challenging equal punishment of attempts.',
  },
  {
    id: 'corrective-justice-tort-law',
    name: 'Corrective Justice vs. Economic Deterrence in Tort Law',
    tier: 'Expert',
    subfield: 'Punishment, Criminal & Tort Justice',
    definition:
      'The fundamental divide in tort philosophy between accounts explaining liability as bilateral repair of wrongful losses (Coleman, Weinrib, Ripstein) versus forward-looking cost minimization and deterrence (Calabresi, Posner).',
    intuitiveAnalogy:
      'If A negligently breaks B’s arm, Law-and-Economics asks "How do we price accidents so fewer arms break next year?", whereas Corrective Justice asks "Why does A specifically owe B repair for this wrong?"',
    mechanism:
      'Jules Coleman (*Risks and Wrongs*, 1992) develops a mixed corrective justice model: wrongful losses generate an agent-relative duty on the injurer to repair them, even if public insurance could pool risks cleanly. Ernest Weinrib and Arthur Ripstein (*Private Wrongs*, 2016) advance a Kantian relational view where plaintiff and defendant form a unified normative correlativity—one’s right against interference matches the other’s duty—which economic deterrence breaks apart by treating victim and injurer as independent instrumental incentives.',
    nuanceAndEdgeCases:
      'Strict liability in tort (e.g., blasting or defective products) tests pure fault-based corrective justice: Ripstein defends strict liability in ultra-hazardous acts or property trespass as preserving equal freedom without fault-blame, while Coleman distinguishes fault-grounding from *wrongful* takings.',
    argueAndTeachPlaybook:
      'Ask why tort damages are paid *to the plaintiff* rather than fined to the state treasury, and why proof of *causation* between *this* defendant and *this* plaintiff matters—Economic deterrence struggles with both.',
    linkedConceptIds: [
      'restorative-justice-paradigm',
      'mens-rea-moral-luck-criminal',
    ],
    linkedSuiteIds: ['ethics', 'political-philosophy'],
    primarySource:
      'Jules L. Coleman, Risks and Wrongs (1992); Ernest J. Weinrib, The Idea of Private Law (1995); Arthur Ripstein, Private Wrongs (2016)',
    recallAnchor:
      'Tort links *this* doer to *this* sufferer (bilateral correlativity), resisting instrumental economic decoupling.',
  },

  // ==================== 6. JUST WAR THEORY & INTERVENTION (4) ====================
  {
    id: 'walzer-moral-equality-combatants',
    name: 'Traditional Just War: Ad Bellum, In Bello & Moral Equality',
    tier: 'Basic',
    subfield: 'Just War Theory & Intervention',
    definition:
      'Michael Walzer’s classical "Legalist Paradigm" holding that the justice of fighting cleanly (*jus in bello*) is logically independent of whether one’s state had a just cause to start the war (*jus ad bellum*).',
    intuitiveAnalogy:
      'Like boxing rules inside a ring: even if a fighter’s manager bullied the opponent into scheduling an unfair match, both boxers inside the ropes face the same prohibition against low blows.',
    mechanism:
      'Walzer divides wartime morality strictly: political leaders answer for *jus ad bellum* (aggression vs. self-defense), while ordinary conscripted or dutiful soldiers operate under the *War Convention* (*jus in bello*: discrimination between combatants and noncombatants, proportionality of collateral harm). Because soldiers face coercion, ignorance, and mutual lethal threat, *both* just and unjust combatants enjoy symmetrical permissions to target enemy soldiers—the Moral Equality of Combatants.',
    nuanceAndEdgeCases:
      'Notice *noncombatant immunity* does not forbid all civilian deaths: via a modified Doctrine of Double Effect, Walzer requires soldiers not merely to avoid intending civilian deaths, but to accept *positive risk* to themselves ("due care") to minimize collateral harm.',
    argueAndTeachPlaybook:
      'Stress that Walzer’s Moral Equality applies *only* to targeting enemy *combatants*; an unjust war’s soldiers remain war criminals if they intentionally target civilians or mistreat POWs.',
    linkedConceptIds: [
      'walzer-supreme-emergency',
      'mcmahan-revisionist-just-war',
      'jus-post-bellum-humanitarian-intervention',
    ],
    linkedSuiteIds: ['political-philosophy', 'ethics'],
    primarySource: 'Michael Walzer, Just and Unjust Wars (1977), Ch. 3, 6 & 9',
    recallAnchor:
      'Walzer separates *ad bellum* (leaders) from *in bello* (soldiers); mutual threat grants combatants symmetric fighting rights.',
  },
  {
    id: 'walzer-supreme-emergency',
    name: 'Supreme Emergency Exemption & Dirty Hands',
    tier: 'Advanced',
    subfield: 'Just War Theory & Intervention',
    definition:
      'Walzer’s narrow threshold-deontological exception permitting deliberate violations of noncombatant immunity only when a political community faces an imminent, morally catastrophic existential threat (such as Nazi conquest in 1940–41).',
    intuitiveAnalogy:
      'Breaking a fire-alarm glass or smashing into a neighbor’s cabin during an unsurvivable blizzard: the rule against vandalism stays valid, yet total catastrophe forces the leader to bear moral guilt ("dirty hands").',
    mechanism:
      'Two conjunctive conditions define a *Supreme Emergency*: (1) the danger must be *imminent* (not speculative long-term advantage), and (2) the evil threatened must be of an *unusual and horrifying kind* (enslavement or extermination of an entire moral community). Walzer illustrates this with Britain’s early-WWII terror bombing of German cities when Britain stood alone, while arguing the excuse expired once Allied victory turned inevitable (so Dresden and Hiroshima were unjustified).',
    nuanceAndEdgeCases:
      'Crucially, invoking a supreme emergency does *not* sanitize the act into moral innocence: Walzer links it to his *Dirty Hands* thesis—the statesman acts as necessity demands yet remains stained by the breach of innocent rights.',
    argueAndTeachPlaybook:
      'Test students with Walzer’s own sharpest distinction: why did he conditionally excuse 1940–41 RAF raids yet condemn 1945 Dresden and Hiroshima? Because *imminence* and *last-resort necessity* vanished.',
    linkedConceptIds: [
      'walzer-moral-equality-combatants',
      'doctrine-of-double-effect-bioethics',
      'mcmahan-revisionist-just-war',
    ],
    linkedSuiteIds: ['ethics', 'political-philosophy'],
    primarySource:
      'Michael Walzer, Just and Unjust Wars (1977), Ch. 16 & "Political Action: The Problem of Dirty Hands" (Philosophy & Public Affairs, 1973)',
    recallAnchor:
      'Supreme Emergency = imminent + existential moral catastrophe; excuses *doing* the wrong while retaining dirty-hands guilt.',
  },
  {
    id: 'mcmahan-revisionist-just-war',
    name: 'McMahan’s Revisionist Just War & Moral Liability',
    tier: 'Expert',
    subfield: 'Just War Theory & Intervention',
    definition:
      'Jeff McMahan’s individualist critique dismantling Walzer’s Moral Equality of Combatants by grounding wartime killing permissions strictly in ordinary interpersonal self-defense and moral responsibility.',
    intuitiveAnalogy:
      'If an armed bank robber shoots at a bank guard, the robber’s duress doesn’t magically give him a "moral equality" to kill the innocent guard defending customers.',
    mechanism:
      'McMahan (*Killing in War*, 2009) rejects the independence of *jus in bello* from *jus ad bellum*: a person loses their right not to be attacked only by becoming morally responsible for posing an *unjust* lethal threat (moral liability, distinct from moral blame/guilt). Because unjust combatants pose wrongful lethal threats, they are liable to defensive force; conversely, *just* combatants have done nothing to forfeit their rights—meaning almost every shot fired by an unjust combatant violates an innocent right to life.',
    nuanceAndEdgeCases:
      'McMahan draws a vital two-level distinction between *deep morality of war* (asymmetric liability) and the *laws of war* (pragmatic international law): because ordinary soldiers often cannot tell whether their war is just and would fight ruthlessly if threatened with criminal trials, legal equality may remain pragmatically wise even though *moral* equality is false.',
    argueAndTeachPlaybook:
      'Prevent the classic misconception: McMahan distinguishes *moral liability* (objective responsibility for an unjust threat—possible even under sincere misinformation) from *culpable guilt* (excused by duress/ignorance), AND separates deep morality from international law.',
    linkedConceptIds: [
      'walzer-moral-equality-combatants',
      'walzer-supreme-emergency',
    ],
    linkedSuiteIds: ['ethics', 'political-philosophy'],
    primarySource: 'Jeff McMahan, Killing in War (2009), Ch. 1–3',
    recallAnchor:
      'Unjust threat creates moral liability; just soldiers remain non-liable; deep morality ≠ pragmatic laws of war.',
  },
  {
    id: 'jus-post-bellum-humanitarian-intervention',
    name: 'Humanitarian Intervention, R2P & Jus Post Bellum',
    tier: 'Intermediate',
    subfield: 'Just War Theory & Intervention',
    definition:
      'The ethics of crossing sovereign borders to halt mass atrocities (Walzer’s exceptions and Responsibility to Protect) paired with post-war duties of reconstruction, proportionality, and justice (*jus post bellum*).',
    intuitiveAnalogy:
      'You must not break down a neighbor’s door just because they argue loudly—unless you witness them committing murder inside; and if you break in to stop it, you cannot smash the furnace and walk away.',
    mechanism:
      'Under Walzer’s Legalist Paradigm, state sovereignty generally protects political self-determination (*communal integrity*), barring intervention *except* in three grave cases: secession movements, counter-intervention against prior foreign meddling, and mass atrocities ("acts that shock the moral conscience of mankind"). The 2001 ICISS *Responsibility to Protect* (R2P) reframes sovereignty as responsibility. Brian Orend formalizes *jus post bellum*: rights vindication, proportional peace treaties, discriminating against ordinary citizens vs. culpable leaders, and institutional reconstruction.',
    nuanceAndEdgeCases:
      'Tensions flare over punitive reparations vs. post-war recovery (Versailles vs. Marshall Plan) and whether humanitarian intervention creates a moral hazard encouraging reckless rebellions or veiled neo-imperialism.',
    argueAndTeachPlaybook:
      'Connect *jus post bellum* back to *jus ad bellum*: if an unjust occupier leaves chaos behind, even a rightful victory can lose overall moral justification if peace terms breed future war.',
    linkedConceptIds: [
      'walzer-moral-equality-combatants',
      'mcmahan-revisionist-just-war',
    ],
    linkedSuiteIds: ['political-philosophy', 'social-philosophy'],
    primarySource:
      'Michael Walzer, Just and Unjust Wars (1977), Ch. 6; Brian Orend, The Morality of War (2006), Ch. 6; ICISS, Responsibility to Protect (2001)',
    recallAnchor:
      'R2P: sovereignty = conditional duty; intervention only for mass conscience-shocking atrocities; post bellum = proportional, reconstructive peace.',
  },

  // ==================== 7. BUSINESS, ENGINEERING, INFO & RESEARCH ETHICS (7) ====================
  {
    id: 'friedman-shareholder-vs-freeman-stakeholder',
    name: 'Shareholder Primacy vs. Stakeholder Theory',
    tier: 'Basic',
    subfield: 'Business, Engineering, Information & Research Ethics',
    definition:
      'The foundational debate in corporate governance pitting Milton Friedman’s fiduciary focus on shareholder profit within law and custom against R. Edward Freeman’s multi-constituency stakeholder balance.',
    intuitiveAnalogy:
      'Is a ship captain hired exclusively to deliver the ship’s owners the maximum cargo profit within maritime laws, or to steward the joint enterprise uniting owners, crew, port communities, and passengers?',
    mechanism:
      'Friedman (1970) argues executives are *agents* of corporate shareholders (principals): spending company funds on non-mandatory social charity imposes an unauthorized tax on owners, customers, or workers. Freeman (1984) argues firms succeed and hold legitimacy only by managing value across all interdependent *stakeholders* (employees, suppliers, customers, local communities, financiers) as constitutive participants rather than mere inputs.',
    nuanceAndEdgeCases:
      'Carefully note Friedman’s actual qualifier: maximize profits "while conforming to the basic rules of the society, both those embodied in law and those embodied in ethical custom" and *without deception or fraud*. Thus Friedman is *not* endorsing illegal or fraudulent profiteering, even though critics argue "ethical custom" collapses his purely fiduciary model.',
    argueAndTeachPlaybook:
      'Steelman Friedman before critiquing him: his strongest worry isn’t cruelty—it’s *democratic legitimacy* (unelected CEOs substituting private pet charities for public legislation).',
    linkedConceptIds: [
      'bowie-kantian-capitalism',
      'heath-market-failures-approach',
    ],
    linkedSuiteIds: ['political-philosophy', 'social-philosophy'],
    primarySource:
      'Milton Friedman, "The Social Responsibility of Business Is to Increase Its Profits" (NYT Magazine, 1970); R. Edward Freeman, Strategic Management: A Stakeholder Approach (1984)',
    recallAnchor:
      'Friedman = fiduciary profit within law & ethical custom without fraud; Freeman = balance constitutive interests of all stakeholders.',
  },
  {
    id: 'bowie-kantian-capitalism',
    name: 'Bowie’s Kantian Capitalism & Meaningful Work',
    tier: 'Intermediate',
    subfield: 'Business, Engineering, Information & Research Ethics',
    definition:
      'Norman Bowie’s Kantian framework applying the Categorical Imperative to firms—forbidding deceptive/coercive market practices and demanding organizational autonomy and meaningful work.',
    intuitiveAnalogy:
      'A workplace cannot treat human employees like replaceable conveyor belts whose minds are rented and discarded; it must honor rational autonomy just like a moral community.',
    mechanism:
      'Applying Kant’s three formulations of the Categorical Imperative to business: (1) Universal Law rules out self-defeating commercial practices like breach of contract, bribery, and embezzlement; (2) Humanity as an End forbids coercion and deception while requiring positive respect—specifically designing *meaningful work* (autonomy, fair pay, skill development, safe conditions); (3) Kingdom of Ends frames the firm as a participatory moral community governed by fair stakeholder rules.',
    nuanceAndEdgeCases:
      'Bowie stresses that Kantianism does *not* require managers to sacrifice profits out of sheer altruism; rather, moral constraints act as strict side-constraints on permissible business strategies, often harmonizing long-run trust with rational dignity.',
    argueAndTeachPlaybook:
      'Show students why Kant’s Formula of Universal Law defeats commercial fraud cleanly: lying in contracts works *only* as a free-rider parasitizing an institution of trust that universal lying would destroy.',
    linkedConceptIds: [
      'friedman-shareholder-vs-freeman-stakeholder',
      'heath-market-failures-approach',
      'whistleblowing-loyalty-dissent',
    ],
    linkedSuiteIds: ['ethics', 'western-philosophy'],
    primarySource: 'Norman E. Bowie, Business Ethics: A Kantian Perspective (1999; 2nd ed. 2017)',
    recallAnchor:
      'Universal Law bars free-riding fraud; Humanity Formula mandates non-coercion + meaningful work; firm = Kingdom of Ends.',
  },
  {
    id: 'heath-market-failures-approach',
    name: 'Heath’s Market Failures Approach to Business Ethics',
    tier: 'Expert',
    subfield: 'Business, Engineering, Information & Research Ethics',
    definition:
      'Joseph Heath’s institutional approach deriving business-ethics duties from the normative justification of competitive markets: firms must never profit by creating or exploiting market failures.',
    intuitiveAnalogy:
      'In adversarial courtroom advocacy, lawyers aren’t required to argue both sides neutrally—yet they *are* strictly forbidden from bribing jurors or hiding evidence because that breaks the truth-finding game itself.',
    mechanism:
      'Rejecting naive CSR appeals that demand managers ignore competition (inviting worse competitors to drive ethical firms bankrupt), Heath argues markets exist morally to achieve *Pareto efficiency* under competitive price signals. Competition justifies tough adversarial pricing *only* where markets don’t fail. Consequently, managers bear binding ethical obligations *not* to dump unpriced externalities (pollution), exploit information asymmetries (hidden defects, predatory fine print), erect monopolies, or capture regulators.',
    nuanceAndEdgeCases:
      'Crucially, where regulation fails to price an externality (e.g., weak carbon laws), Friedmanite managers might say "it’s legal, so maximize profit"—whereas Heath’s Market Failures Approach treats exploiting an unpriced externality or regulatory loophole as cheating the very institutional justification for markets.',
    argueAndTeachPlaybook:
      'Highlight Heath’s brilliance: you don’t need anti-market socialism to condemn corporate greenwashing or predatory fees—the *moral logic of market efficiency itself* condemns profiting from market failures.',
    linkedConceptIds: [
      'friedman-shareholder-vs-freeman-stakeholder',
      'bowie-kantian-capitalism',
      'broome-climate-justice-discounting',
    ],
    linkedSuiteIds: ['political-philosophy', 'ethics'],
    primarySource: 'Joseph Heath, Morality, Competition, and the Firm (2014), Ch. 1, 2 & 4',
    recallAnchor:
      'Adversarial market competition is justified by Pareto efficiency—so never profit by exploiting externalities, asymmetries, or monopoly.',
  },
  {
    id: 'engineering-social-experimentation',
    name: 'Engineering as Social Experimentation',
    tier: 'Basic',
    subfield: 'Business, Engineering, Information & Research Ethics',
    definition:
      'Mike Martin and Roland Schinzinger’s paradigm framing large-scale technological engineering projects as real-world experiments on society requiring informed public consent, continuous monitoring, and moral accountability.',
    intuitiveAnalogy:
      'Launching an unprecedented bridge, chemical plant, or autonomous braking firmware isn’t executing a dead textbook recipe—the public are living experimental subjects inside a live test.',
    mechanism:
      'Because engineering designs inevitably confront novel stresses, imperfect models, and unanticipated interactions, Martin and Schinzinger compare engineering directly to medical human-subjects research—except engineering rarely has an IRB or explicit subject opt-in. Therefore, engineers must satisfy heightened obligations: conscientiousness, relevant information tracking, moral autonomy over blind corporate compliance, accountability for long-run failures, and genuine respect for public informed consent.',
    nuanceAndEdgeCases:
      'Contrasts sharply with standard biomedical trials in two structural respects: (1) lack of clean control groups, and (2) inability of ordinary citizens to opt out individually from bridges, power grids, or air-quality systems—raising collective democratic consent requirements.',
    argueAndTeachPlaybook:
      'Connect engineering social experimentation back to the Belmont Report: whenever engineers conceal failure margins to save launch deadlines (e.g., Challenger O-ring warnings), they strip citizens of experimental consent.',
    linkedConceptIds: [
      'whistleblowing-loyalty-dissent',
      'clinical-equipoise-research-ethics',
      'informed-consent-disclosure-standards',
    ],
    linkedSuiteIds: ['philosophy-of-technology', 'ai-ethics'],
    primarySource: 'Mike W. Martin & Roland Schinzinger, Ethics in Engineering (1983; 4th ed. 2005), Ch. 3',
    recallAnchor:
      'Novel engineering = unconsented live experiment on society -> demands monitoring, moral autonomy & public transparency.',
  },
  {
    id: 'whistleblowing-loyalty-dissent',
    name: 'Organizational Loyalty & Justified Whistleblowing',
    tier: 'Intermediate',
    subfield: 'Business, Engineering, Information & Research Ethics',
    definition:
      'Richard De George’s five-condition moral framework distinguishing when external whistleblowing is morally permissible versus when it becomes morally obligatory—against simplistic notions of absolute employee loyalty.',
    intuitiveAnalogy:
      'Reporting a drunk bus driver isn’t betraying the bus company; genuine loyalty doesn’t obligate silence while passengers ride toward a cliff.',
    mechanism:
      'De George argues external whistleblowing is *morally permissible* when three conditions hold: (1) the firm’s product or policy will cause serious and considerable harm to the public; (2) the employee reports the threat to immediate superiors; (3) failing internal action, the employee exhausts internal corporate channels up to the board. It becomes *morally obligatory* only when two further epistemic/efficacy conditions hold: (4) the employee has documented, convincing evidence, and (5) going public has a reasonable chance of preventing the harm without gratuitous futility.',
    nuanceAndEdgeCases:
      'Critics (Michael Davis, Gene James) argue De George’s fourth and fifth conditions demand too much martyrdom or unrealistic certainty before speaking up, and note that true organizational loyalty aligns with the organization’s *legitimate* purpose rather than cover-ups.',
    argueAndTeachPlaybook:
      'Walk students through the exact split between *permissible* (Conditions 1–3: serious harm + exhausted internal reporting) and *obligatory* (add Conditions 4–5: solid documentation + reasonable chance of preventing harm).',
    linkedConceptIds: [
      'engineering-social-experimentation',
      'bowie-kantian-capitalism',
    ],
    linkedSuiteIds: ['philosophy-of-technology', 'social-philosophy'],
    primarySource: 'Richard T. De George, Business Ethics (1982; 7th ed. 2010), Ch. 14',
    recallAnchor:
      'Conditions 1–3 (grave harm + exhausted internal chain) = Permissible; add 4–5 (evidence + likely efficacy) = Obligatory.',
  },
  {
    id: 'floridi-infosphere-entropy',
    name: 'Floridi’s Information Ethics & Infosphere Entropy',
    tier: 'Advanced',
    subfield: 'Business, Engineering, Information & Research Ethics',
    definition:
      'Luciano Floridi’s patient-oriented macroethics treating all informational entities in the *infosphere* as possessing minimal intrinsic moral worth threatened by *ontological entropy* (destruction or impoverishment of being).',
    intuitiveAnalogy:
      'Expanding environmental ethics one concentric circle beyond the biosphere: vandalizing ancient manuscripts, corrupting scientific datasets, or erasing cultural memory diminishes the richness of reality just as polluting a river diminishes the biosphere.',
    mechanism:
      'Moving from anthropocentrism -> biocentrism -> ecocentrism -> *ontocentrism*, Floridi shifts from agent-centered virtue/duty to *patient-oriented* ethics: any organized informational structure ("inforgs" and inert informational objects alike) holds a baseline moral claim to persist and flourish, though lower than sentient or conscious beings. Floridi formulates four core laws: (0) Entropy ought not to be caused in the infosphere; (1) Entropy ought to be prevented; (2) Entropy ought to be removed; (3) Information welfare ought to be promoted.',
    nuanceAndEdgeCases:
      'Here "entropy" is *metaphysical/ontological impoverishment* (loss or destruction of informational entities), *not* thermodynamic heat death or Shannon statistical surprise—nor does baseline worth mean a spam file equals a human life.',
    argueAndTeachPlaybook:
      'Guard immediately against the #1 misreading: Floridi’s "entropy" = destruction/corruption of meaningful informational being, NOT physics/thermodynamic entropy or raw Shannon bits.',
    linkedConceptIds: [
      'routley-last-man-argument',
      'rolston-systemic-objective-value',
    ],
    linkedSuiteIds: ['emerging-philosophy', 'philosophy-of-technology', 'ai-ethics'],
    primarySource: 'Luciano Floridi, The Ethics of Information (2013), Ch. 4–5',
    recallAnchor:
      'Ontocentrism: every informational entity has minimal worth; 4 laws curb ontological (not thermodynamic) entropy.',
  },
  {
    id: 'research-integrity-ffp-coi',
    name: 'Research Integrity: FFP, Authorship & Conflicts of Interest',
    tier: 'Basic',
    subfield: 'Business, Engineering, Information & Research Ethics',
    definition:
      'The core epistemic and normative standards governing scientific inquiry: avoiding Fabrication, Falsification, and Plagiarism (FFP), allocating fair authorship credit, and disclosing or managing financial/personal conflicts of interest.',
    intuitiveAnalogy:
      'Scientific journals are the shared public water supply of knowledge: poisoning measurements, stealing wells, or letting secret sponsors dictate test results collapses public trust and hurts real patients.',
    mechanism:
      'U.S. federal research-misconduct norms and David Resnik’s *Ethics of Science* define core misconduct around **FFP**: *Fabrication* (inventing data/results), *Falsification* (manipulating materials, equipment, or omitting data so the record isn’t accurate), and *Plagiarism* (appropriating another’s ideas, results, or words without credit)—explicitly excluding honest error or interpretive disagreement. ICMJE authorship requires substantive conceptual/analytical contribution, drafting/revising, final approval, and public accountability (barring honorary "gift" authorship and hidden "ghost" authorship). Financial Conflicts of Interest (COI) create structural bias risks even among honest scientists, requiring disclosure and independent oversight.',
    nuanceAndEdgeCases:
      'Questionable Research Practices (QRPs) like p-hacking, HARKing (Hypothesizing After Results are Known), and selective non-publication of negative trials often inflict more cumulative damage on reproducibility than overt FFP despite falling in grey zones.',
    argueAndTeachPlaybook:
      'Remind students that **honest error is never research misconduct** under FFP, while **COI is a structural risk condition**, not an accusation of deliberate corruption.',
    linkedConceptIds: [
      'clinical-equipoise-research-ethics',
      'placebo-controls-standard-of-care',
    ],
    linkedSuiteIds: ['philosophy-of-science', 'epistemology'],
    primarySource:
      'David B. Resnik, The Ethics of Science (1998); U.S. OSTP Federal Policy on Research Misconduct (2000); ICMJE Authorship Recommendations',
    recallAnchor:
      'FFP = Fabrication, Falsification, Plagiarism (excludes honest error); COI = structural bias risk requiring disclosure/management.',
  },
];
