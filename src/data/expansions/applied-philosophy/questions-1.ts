import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questions1: ExamQuestion[] = [
  // ==================== SET II (Q51-Q100): 10B, 13I, 14A, 13E ====================
  {
    id: 'app-q51',
    number: 51,
    tier: 'Basic',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    topic: 'Informed Consent Disclosure Standards',
    sourceAnchor: 'Canterbury v. Spence (1972); Beauchamp & Childress, Principles of Biomedical Ethics, Ch. 4',
    stem: 'What does the "Reasonable Person" standard of informed-consent disclosure (established in Canterbury v. Spence) require physicians to reveal to a patient?',
    options: [
      'Only whatever medical colleagues in the same local hospital customarily disclose',
      'Any risk or alternative that a hypothetical reasonable person in the patient’s position would consider material to deciding whether to undergo treatment',
      'Every known biochemical side effect listed in pharmacological databases regardless of relevance or frequency',
      'Nothing beyond the physician’s recommended course once a generic surgical admission form is signed',
    ],
    correctIndex: 1,
    correctExplanation:
      'Canterbury v. Spence shifted legal and ethical bioethics away from physician-guild custom toward a patient-centered Reasonable Person test: a risk is material if a reasonable person in the patient’s circumstances would attach significance to it.',
    teachingTakeaway:
      'Contrast the three standards cleanly: Peer Custom (Professional Practice) -> Average Reasonable Patient (Canterbury) -> This Specific Patient (Subjective).',
    distractorAnalysis: {
      0: {
        trapName: 'Professional Practice Standard Confusion',
        whyTempting: 'Historically, courts deferred to peer physician custom under the Professional Practice standard.',
        refutation: 'Canterbury v. Spence explicitly rejected physician custom because custom can perpetuate paternalistic silence.',
      },
      2: {
        trapName: 'Information-Dump Fallacy',
        whyTempting: 'Materiality sounds like disclosing literally everything.',
        refutation: 'Beauchamp and Childress warn that overwhelming patients with irrelevant data impairs substantial understanding; materiality filters for decision-relevant significance.',
      },
      3: {
        trapName: 'Event-Model Formalism',
        whyTempting: 'Hospital admissions rely heavily on standardized consent signatures.',
        refutation: 'Signing a generic form without communicative disclosure of material risks fails both legal and ethical informed consent.',
      },
    },
  },
  {
    id: 'app-q52',
    number: 52,
    tier: 'Basic',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    topic: 'Surrogate Decision-Making Hierarchy',
    sourceAnchor: 'Allen E. Buchanan & Dan W. Brock, Deciding for Others (1989), Ch. 2',
    stem: 'In Buchanan and Brock’s ethical hierarchy for surrogate medical decisions on behalf of incapacitated adults, in what order should standards be applied?',
    options: [
      'First Best Interests, then family consensus, then advance directives',
      'First the attending physician’s prognosis, then Substituted Judgment, then hospital legal counsel',
      'First hospital cost-effectiveness, then Best Interests, then prior written wishes',
      'First explicit Advance Directives, then Substituted Judgment based on the patient’s known values, and finally the Best Interests standard',
    ],
    correctIndex: 3,
    correctExplanation:
      'Respect for prior self-determination gives priority to explicit advance directives, followed by substituted judgment reconstructing what this patient would choose if competent, defaulting to objective best interests only when prior preferences are unavailable or indeterminate.',
    teachingTakeaway:
      'Move from most direct personal voice to most general welfare: Written Directive -> Reconstructed Patient Values -> Objective Best Interests.',
    distractorAnalysis: {
      0: {
        trapName: 'Hierarchy Inversion',
        whyTempting: 'Best interests sounds intuitively safest when a patient cannot speak.',
        refutation: 'Defaulting straight to objective best interests overrides a patient’s known autonomous values and directives.',
      },
      1: {
        trapName: 'Paternalistic Displacement',
        whyTempting: 'Physicians and legal risk teams guide surrogate meetings clinically.',
        refutation: 'Clinical prognosis informs facts, but normative decision authority follows patient directives and values first.',
      },
      2: {
        trapName: 'Financial Override Error',
        whyTempting: 'Hospital resource constraints matter in macro-triage.',
        refutation: 'Bedside surrogate standards govern fidelity to the incapacitated patient, not institutional revenue.',
      },
    },
  },
  {
    id: 'app-q53',
    number: 53,
    tier: 'Basic',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    topic: 'Nuremberg Code & Research Consent',
    sourceAnchor: 'The Nuremberg Code (1947), Principle 1',
    stem: 'What Principle opens the 1947 Nuremberg Code as an indispensable threshold for ethical experimentation on human subjects?',
    options: [
      'The voluntary consent of the human subject is absolutely essential',
      'Every clinical experiment must be statistically randomized against an inert placebo',
      'Researchers may waive participant consent whenever societal medical benefit is high',
      'Peer-reviewed publication overrides subject withdrawal rights once a trial begins',
    ],
    correctIndex: 0,
    correctExplanation:
      'Drafted in the wake of Nazi medical atrocities, Principle 1 of the Nuremberg Code declares that voluntary, informed, competent human consent is "absolutely essential"—together with Principle 9 securing the subject’s liberty to withdraw at any time.',
    teachingTakeaway:
      'Nuremberg Principle 1 makes uncoerced voluntary consent non-negotiable; later codes (Helsinki/Belmont) added nuance for incapacitated proxy consent.',
    distractorAnalysis: {
      1: {
        trapName: 'Methodological Anachronism',
        whyTempting: 'Randomized controlled trials dominate modern clinical research.',
        refutation: 'The 1947 Nuremberg Code establishes consent and risk-avoidance rules, not mandatory placebo randomization.',
      },
      2: {
        trapName: 'Utilitarian Waiver Trap',
        whyTempting: 'Epidemics or breakthroughs create intense social pressure for data.',
        refutation: 'The Code was enacted precisely to reject sacrificing non-consenting subjects for collective medical progress.',
      },
      3: {
        trapName: 'Irrevocable Enrollment Myth',
        whyTempting: 'Dropouts complicate trial statistics.',
        refutation: 'Principle 9 guarantees subjects remain free to halt participation whenever continuing seems impossible to them.',
      },
    },
  },
  {
    id: 'app-q54',
    number: 54,
    tier: 'Basic',
    subfield: 'Animal Ethics & Moral Status',
    topic: 'Orthodox Kantian Indirect Duties',
    sourceAnchor: 'Immanuel Kant, Lectures on Ethics ("Duties Towards Animals and Spirits")',
    stem: 'Why did historical Immanuel Kant hold that human beings have moral duties *regarding* nonhuman animals, yet no direct duties *to* them?',
    options: [
      'Because Kant believed animals are incapable of feeling physical pain',
      'Because Kant treated animals as citizens of the Kingdom of Ends who reject human help',
      'Because Kant restricted end-in-itself moral standing to rational self-legislators, warning that cruelty to animals dulls the sympathetic disposition we owe other humans',
      'Because Kant adopted utilitarianism for nonhuman animals while keeping deontology for humans',
    ],
    correctIndex: 2,
    correctExplanation:
      'Kant acknowledged animals feel pain and explicitly condemned cruelty, yet argued we have only *indirect* duties toward them: mistreating loyal dogs or sentient creatures coarsens our moral sensibility toward human persons.',
    teachingTakeaway:
      'Distinguish "cruelty is wrong only because it harms human character" (orthodox Kant) from "animals themselves are ends" (Korsgaard’s contemporary revision).',
    distractorAnalysis: {
      0: {
        trapName: 'Cartesian Assimilation',
        whyTempting: 'Descartes famously compared animals to unfeeling automata.',
        refutation: 'Kant rejected Cartesian insensibility; his point concerned moral *standing* (rational autonomy), not lack of animal pain.',
      },
      1: {
        trapName: 'Korsgaard Retrojection',
        whyTempting: 'Contemporary Kantians bring animals into the Kingdom of Ends.',
        refutation: 'Historical Kant excluded non-rational animals from membership as ends-in-themselves.',
      },
      3: {
        trapName: 'Dual-Theory Fabrication',
        whyTempting: 'Nozick later joked about "utilitarianism for animals, Kantianism for people."',
        refutation: 'That slogan belongs to Robert Nozick (Anarchy, State, and Utopia), never Kant.',
      },
    },
  },
  {
    id: 'app-q55',
    number: 55,
    tier: 'Basic',
    subfield: 'Animal Ethics & Moral Status',
    topic: 'Zoopolis Political Categories',
    sourceAnchor: 'Sue Donaldson & Will Kymlicka, Zoopolis (2011)',
    stem: 'In Sue Donaldson and Will Kymlicka’s *Zoopolis*, how are political statuses distributed across domesticated, liminal (urban/peri-urban), and wild animals?',
    options: [
      'All animals are granted full voting citizenship in human municipalities regardless of habitat',
      'Domesticated animals are co-citizens, liminal animals are denizens, and wild animal communities are sovereign nations',
      'Wild animals are co-citizens, domesticated animals are temporary guests, and liminal animals are property',
      'Only endangered wild species hold rights while domesticated animals remain chattel property',
    ],
    correctIndex: 1,
    correctExplanation:
      'Zoopolis models interspecies political justice on citizenship theory: domesticated animals living cooperatively in human society are *co-citizens*, uninvited urban wildlife (pigeons, squirrels) are *denizens* with residency rights, and wild communities are *sovereigns* owed non-invasion.',
    teachingTakeaway:
      'Remember the three political zones of Zoopolis: Domestic = Co-Citizen; Urban/Liminal = Denizen; Wilderness = Sovereign.',
    distractorAnalysis: {
      0: {
        trapName: 'Undifferentiated Citizenship Trap',
        whyTempting: 'The title *Zoopolis* implies bringing animals into the polis.',
        refutation: 'Applying domestic citizenship rules to wilderness wolves would violate wild animal autonomy and territory.',
      },
      2: {
        trapName: 'Category Permutation',
        whyTempting: 'Contains the exact correct labels shuffled onto the wrong animal groups.',
        refutation: 'Wild animals cannot participate in shared mixed communities as co-citizens, whereas domesticated animals cannot simply be pushed out as foreign sovereigns.',
      },
      3: {
        trapName: 'Welfarist Property Regression',
        whyTempting: 'Current law treats domesticated animals as property.',
        refutation: 'Donaldson and Kymlicka build directly upon Regan’s abolition of animal property status.',
      },
    },
  },
  {
    id: 'app-q56',
    number: 56,
    tier: 'Basic',
    subfield: 'Environmental & Climate Ethics',
    topic: 'Routley’s Last Man Argument',
    sourceAnchor: 'Richard Routley, "Is There a Need for a New, an Environmental, Ethic?" (1973)',
    stem: 'What conclusion is Richard Routley’s "Last Man" thought experiment designed to establish?',
    options: [
      'Non-human natural entities possess non-instrumental moral value independent of human interests or spectators',
      'Human beings are inherently evil and ought to pursue voluntary extinction to heal the planet',
      'Only ecosystems supporting sentient mammals matter morally once humans vanish',
      'Future generations hold stronger legal property deeds than the final survivor',
    ],
    correctIndex: 0,
    correctExplanation:
      'Because the Last Man’s wanton destruction of remaining non-sentient ecosystems harms zero present or future humans yet still strikes us as morally wrong, Routley concludes Western ethics’ "basic human chauvinism" fails.',
    teachingTakeaway:
      'Zero spectators, zero future heirs, zero sentient victims—yet burning the forest remains wrong -> non-instrumental natural value.',
    distractorAnalysis: {
      1: {
        trapName: 'Misanthropic Caricature',
        whyTempting: 'Thought experiments imagining the last human can sound anti-human.',
        refutation: 'Routley affirms human value while denying that *only* humans matter ("human chauvinism").',
      },
      2: {
        trapName: 'Sentientist Narrowing',
        whyTempting: 'Routley sometimes adjusts the example to remove animals too.',
        refutation: 'Routley explicitly stipulates non-sentient redwoods and ecosystems to prove value extends beyond sentientism as well as anthropocentrism.',
      },
      3: {
        trapName: 'Future-Generations Slip',
        whyTempting: 'Environmental ethics often cites duties to future people.',
        refutation: 'The entire force of the Last Man setup is stipulating there are *no* future generations left to inherit.',
      },
    },
  },
  {
    id: 'app-q57',
    number: 57,
    tier: 'Basic',
    subfield: 'General Jurisprudence & Legal Authority',
    topic: 'Holmes’s Prediction Theory of Law',
    sourceAnchor: 'Oliver Wendell Holmes Jr., "The Path of the Law" (Harvard Law Review, 1897)',
    stem: 'Why does Oliver Wendell Holmes Jr. urge law students to adopt the perspective of the "bad man" in "The Path of the Law"?',
    options: [
      'To encourage lawyers to break statutes whenever fines are profitable',
      'To prove that positive statutes automatically mirror natural theology',
      'To replace judicial trials with purely psychiatric profiling of defendants',
      'To separate law cleanly from moral rhetoric by defining legal duties as prophecies of what courts will actually do in fact',
    ],
    correctIndex: 3,
    correctExplanation:
      'Holmes’s "bad man" cares nothing for moral axioms or lofty natural-law rhetoric; he strictly wants to know what material consequences public force via the courts will impose—crystallizing Holmes’s predictive account of law.',
    teachingTakeaway:
      'Holmes’s Bad Man isn’t praising immorality; he is a heuristic scalpel separating legal consequences from moral confusion.',
    distractorAnalysis: {
      0: {
        trapName: 'Immoralist Advice Misreading',
        whyTempting: 'Naming a perspective the "bad man" sounds cynical toward obedience.',
        refutation: 'Holmes was an American Supreme Court Justice clarifying analytical legal prediction, not advocating crime.',
      },
      1: {
        trapName: 'Natural Law Inversion',
        whyTempting: 'Moral axioms appear in Holmes’s opening polemic.',
        refutation: 'Holmes specifically critiques confusing moral duties with legal predictions.',
      },
      2: {
        trapName: 'Criminology Distractor',
        whyTempting: '"Bad man" resembles forensic psychology.',
        refutation: 'The "bad man" is an abstract jurisprudential heuristic about court enforcement, not a clinical profile.',
      },
    },
  },
  {
    id: 'app-q58',
    number: 58,
    tier: 'Basic',
    subfield: 'Punishment, Criminal & Tort Justice',
    topic: 'Restorative Justice & Reintegrative Shaming',
    sourceAnchor: 'John Braithwaite, Crime, Shame and Reintegration (1989)',
    stem: 'In John Braithwaite’s restorative-justice criminology, what distinguishes "reintegrative shaming" from "stigmatizing shaming"?',
    options: [
      'Reintegrative shaming uses anonymous social-media humiliation to deter strangers permanently',
      'Stigmatizing shaming prioritizes financial restitution to victims over incarceration',
      'Reintegrative shaming condemns the wrongful *act* while preserving respect for the offender as a person and offering rituals of forgiveness and community re-entry',
      'Reintegrative shaming abandons any moral disapproval of the crime to protect the offender’s self-esteem',
    ],
    correctIndex: 2,
    correctExplanation:
      'Braithwaite argues stigmatization treats the offender as an irredeemable outcast, pushing them into criminal subcultures—whereas reintegrative shaming pairs clear moral disapproval of the deed with respectful repair and restoration to community belonging.',
    teachingTakeaway:
      'Condemn the *deed*, repair the *victim*, welcome back the *person* = reintegrative shaming.',
    distractorAnalysis: {
      0: {
        trapName: 'Digital Vigilante Trap',
        whyTempting: 'Modern public shaming happens online.',
        refutation: 'Anonymous permanent branding is paradigm *stigmatizing* shaming, the exact opposite of Braithwaite’s restorative model.',
      },
      1: {
        trapName: 'Polarity Swap',
        whyTempting: 'Reverses the two key concepts.',
        refutation: 'Financial and relational restitution belong to *reintegrative* restorative processes, not permanent stigmatization.',
      },
      3: {
        trapName: 'Permissive Therapy Myth',
        whyTempting: 'Critics imagine restorative justice goes soft on wrongdoing.',
        refutation: 'Braithwaite insists strong confrontation with the harm and accountability ("shaming") is indispensable before reintegration.',
      },
    },
  },
  {
    id: 'app-q59',
    number: 59,
    tier: 'Basic',
    subfield: 'Just War Theory & Intervention',
    topic: 'Jus ad Bellum vs. Jus in Bello',
    sourceAnchor: 'Michael Walzer, Just and Unjust Wars (1977), Ch. 2–3',
    stem: 'Within classical Just War Theory, what fundamental distinction separates *jus ad bellum* from *jus in bello*?',
    options: [
      '*Jus ad bellum* evaluates the justice of resorting to war (e.g., just cause, last resort), whereas *jus in bello* evaluates the justice of how war is conducted (e.g., discrimination, proportionality)',
      '*Jus ad bellum* applies exclusively to guerrilla insurgencies, whereas *jus in bello* applies solely to nuclear powers',
      '*Jus ad bellum* governs post-war reparations, whereas *jus in bello* governs pre-war diplomacy',
      '*Jus ad bellum* allows targeting civilians whenever the cause is just, whereas *jus in bello* bans all defensive weapons',
    ],
    correctIndex: 0,
    correctExplanation:
      'Just War Theory partitions moral appraisal into going to war (*ad bellum*: just cause, legitimate authority, right intention, last resort, probability of success, macro-proportionality) and conduct within war (*in bello*: noncombatant immunity/discrimination and tactical proportionality).',
    teachingTakeaway:
      'Ad bellum = *going* to war; In bello = *fighting* in war; Post bellum = *ending* war justly.',
    distractorAnalysis: {
      1: {
        trapName: 'Asymmetric Conflict Fabrication',
        whyTempting: 'Irregular warfare stresses traditional war rules.',
        refutation: 'Both categories apply across state and non-state armed conflicts alike.',
      },
      2: {
        trapName: 'Jus Post Bellum Swap',
        whyTempting: 'Post-war reparations sound Latin-related.',
        refutation: 'Post-war peace settlements belong to *jus post bellum*, not *ad bellum* or *in bello*.',
      },
      3: {
        trapName: 'Holy-War Collapse',
        whyTempting: 'People often feel righteous wars deserve total latitude.',
        refutation: 'Even traditional Just War Theory strictly forbids targeting noncombatants regardless of how just the war’s cause is.',
      },
    },
  },
  {
    id: 'app-q60',
    number: 60,
    tier: 'Basic',
    subfield: 'Business, Engineering, Information & Research Ethics',
    topic: 'Research Misconduct (FFP)',
    sourceAnchor: 'David B. Resnik, The Ethics of Science (1998); U.S. OSTP Federal Policy on Research Misconduct (2000)',
    stem: 'Under standard scientific integrity policy (FFP), which triad constitutes formal "research misconduct"—and what crucial boundary excludes accidental failure?',
    options: [
      'Funding bias, failure to replicate, and patent disputes; excludes peer review',
      'Fabrication, Falsification, and Plagiarism; explicitly excludes honest error or differences of opinion',
      'Fraud, favoritism, and publication speed; excludes senior principal investigators',
      'Free riding, footnote errors, and privacy leaks; excludes private corporate labs',
    ],
    correctIndex: 1,
    correctExplanation:
      'OSTP policy and research-ethics scholarship define misconduct strictly as Fabrication (making up data), Falsification (manipulating data/processes or omitting results inaccurately), and Plagiarism (uncredited appropriation), explicitly carving out honest error and scholarly disagreement.',
    teachingTakeaway:
      'Memorize FFP: Fabrication (inventing), Falsification (distorting/omitting), Plagiarism (stealing)—and honest error is NEVER misconduct.',
    distractorAnalysis: {
      0: {
        trapName: 'Reproducibility Conflation',
        whyTempting: 'Failed replication is a crisis in contemporary science.',
        refutation: 'Honest non-reproducibility without data fabrication or distortion is normal fallible science, not FFP misconduct.',
      },
      2: {
        trapName: 'F-Alliteration Trap',
        whyTempting: 'Uses similar F-words related to academic politics.',
        refutation: 'The canonical statutory definition is universally Fabrication, Falsification, and Plagiarism, binding senior PIs just as strictly.',
      },
      3: {
        trapName: 'Formatting Overreaction',
        whyTempting: 'Citation mistakes feel plagiarism-adjacent.',
        refutation: 'Careless clerical typos differ from culpable plagiarism, and FFP standards govern publicly funded and private medical research.',
      },
    },
  },
  {
    id: 'app-q61',
    number: 61,
    tier: 'Intermediate',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    topic: 'Subjective vs. Reasonable Person Disclosure',
    sourceAnchor: 'Beauchamp & Childress, Principles of Biomedical Ethics (8th ed.), Ch. 4',
    stem: 'A surgeon omits mentioning a 0.2% risk of subtle finger-tip numbness before routine wrist surgery—a risk a typical patient considers negligible, yet catastrophic for this patient, a concert cellist. Which disclosure standard is violated?',
    options: [
      'The Professional Practice standard, because medical colleagues always disclose 0.2% risks',
      'The Best Interests standard, because cellists cannot grant valid consent',
      'The Subjective standard, because adequate disclosure must address the specific informational needs of this individual patient when known or discoverable through dialogue',
      'The Therapeutic Privilege doctrine, which forbids telling artists about nerve risks',
    ],
    correctIndex: 2,
    correctExplanation:
      'Beauchamp and Childress advocate incorporating the *Subjective standard*: while the Reasonable Person standard tracks generic materiality, true respect for *this* patient’s autonomy requires disclosing facts vital to their personal life plans once elicited in clinical conversation.',
    teachingTakeaway:
      'When an individual’s profession, religion, or specific values make a "minor" risk decisive, only the Subjective Standard catches it.',
    distractorAnalysis: {
      0: {
        trapName: 'Peer-Custom Inflation',
        whyTempting: 'Rare complications are sometimes discussed in consent forms.',
        refutation: 'The Professional Practice standard relies on typical physician habits, which routinely skip sub-1% minor sensory risks.',
      },
      1: {
        trapName: 'Competence Confusion',
        whyTempting: 'Best interests is a familiar bioethics phrase.',
        refutation: 'The concert cellist is fully competent; surrogate standards do not apply.',
      },
      3: {
        trapName: 'Therapeutic Privilege Abuse',
        whyTempting: 'Doctors sometimes withhold alarming odds to calm anxious patients.',
        refutation: 'Therapeutic privilege applies narrowly only if disclosure itself causes severe acute psychological/medical harm, never to shield routine surgical risks.',
      },
    },
  },
  {
    id: 'app-q62',
    number: 62,
    tier: 'Intermediate',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    topic: 'Rachels on Active vs. Passive Euthanasia',
    sourceAnchor: 'James Rachels, "Active and Passive Euthanasia" (NEJM, 1975)',
    stem: 'What methodological function do Smith and Jones (who both inherit money if a young cousin drowns in the bathtub) perform in James Rachels’s critique of the killing vs. letting-die distinction?',
    options: [
      'They hold motives, likelihood of death, and lack of cost constant to isolate the *bare difference* between killing and letting die—showing it has no intrinsic moral significance',
      'They prove that physicians have a duty to let terminal patients die without pain medication',
      'They demonstrate that passive negligence is legally punished more severely than drowning someone',
      'They establish that every refusal of medical treatment by a patient is morally identical to murder',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ordinary medical comparisons confuse active/passive with differences in motive, patient agony, or chance of recovery. Smith (actively pushes cousin under) and Jones (stands ready as cousin hits head and lets him drown) isolate *only* killing vs. letting die—revealing identical moral atrocity.',
    teachingTakeaway:
      'Smith vs. Jones is a controlled philosophical experiment: hold every confounder equal before testing whether the causal mode alone alters guilt.',
    distractorAnalysis: {
      1: {
        trapName: 'Clinical Conclusion Inversion',
        whyTempting: 'Rachels writes about hospital policy.',
        refutation: 'Rachels argues *against* forcing terminal patients to endure protracted passive dying when humane active aid is requested.',
      },
      2: {
        trapName: 'Legal-Moral Swap',
        whyTempting: 'Law treats commission and omission differently.',
        refutation: 'Rachels addresses *moral* equivalence in the bare difference, explicitly criticizing existing legal/AMA asymmetry.',
      },
      3: {
        trapName: 'Overgeneralization Fallacy',
        whyTempting: 'Critics accuse Rachels of equating treatment refusal with homicide.',
        refutation: 'Patient-authorized withdrawal differs completely in consent and motive from Jones’s greed; Rachels denies only that the *bare* active/passive gap makes a moral difference.',
      },
    },
  },
  {
    id: 'app-q63',
    number: 63,
    tier: 'Intermediate',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    topic: 'Doctrine of Double Effect Conditions',
    sourceAnchor: 'Thomas Aquinas, ST II-II Q. 64 a. 7; Warren Quinn (1989); Beauchamp & Childress, Ch. 5',
    stem: 'Under the classical Doctrine of Double Effect (DDE), why does high-dose palliative morphine for a dying cancer patient pass ethical scrutiny while administering a lethal dose of potassium chloride fails?',
    options: [
      'Because morphine acts slower than potassium chloride, which guarantees patient autonomy',
      'Because DDE evaluates only the physician’s overall compassion rather than causal means',
      'Because physicians have legal immunity for opioids regardless of whether death is intended',
      'Because in palliative sedation pain relief is intended and hastened death is a merely foreseen proportionate side effect—whereas potassium uses death itself as the causal means to end pain',
    ],
    correctIndex: 3,
    correctExplanation:
      'DDE requires four joint conditions: the act itself is permissible, only the good effect (analgesia) is intended, the bad effect (death) is *not* the causal means to the good, and proportion holds. Potassium eliminates suffering *by causing death*, violating Condition 3 (means) and Condition 2 (intent).',
    teachingTakeaway:
      'Check DDE Condition 3 carefully: even if your ultimate goal is stopping agony, using death as the causal bridge to stop agony fails Double Effect.',
    distractorAnalysis: {
      0: {
        trapName: 'Speed-of-Action Distractor',
        whyTempting: 'Palliative sedation often takes hours or days while potassium acts instantly.',
        refutation: 'DDE turns on intentional and causal structure (means vs. side effect), not physiological speed.',
      },
      1: {
        trapName: 'Pure-Motive Reduction',
        whyTempting: '"Good intention" is central to DDE.',
        refutation: 'Good ultimate motives cannot redeem an act that intentionally uses evil as a causal means.',
      },
      2: {
        trapName: 'Legal Immunity Confabulation',
        whyTempting: 'Palliative sedation is legally protected in medical practice.',
        refutation: 'If a clinician administers high-dose opioids *specifically intending* to kill the patient, DDE and law both condemn it.',
      },
    },
  },
  {
    id: 'app-q64',
    number: 64,
    tier: 'Intermediate',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    topic: 'The Belmont Report Principles',
    sourceAnchor: 'The National Commission for the Protection of Human Subjects, The Belmont Report (1979)',
    stem: 'Which pairing accurately matches the three foundational principles of the 1979 Belmont Report to their concrete operational applications in human-subjects research?',
    options: [
      'Autonomy -> placebo randomization; Non-maleficence -> IRB institutional prestige; Solidarity -> data sharing',
      'Respect for Persons -> informed consent & protecting diminished autonomy; Beneficence -> systematic risk-benefit assessment; Justice -> fair selection of subjects',
      'Justice -> absolute prohibition of Phase I trials; Beneficence -> guaranteed cure for participants; Fidelity -> NDA enforcement',
      'Respect for Persons -> automatic enrollment of prisoners; Utility -> maximizing pharmaceutical patents; Veracity -> blinding',
    ],
    correctIndex: 1,
    correctExplanation:
      'Issued after the Tuskegee Syphilis Study scandal, the Belmont Report anchors human research ethics in Respect for Persons (informed consent + special safeguards for vulnerable groups), Beneficence (do no harm + maximize benefits/minimize risks), and Justice (fair distribution of research burdens and benefits).',
    teachingTakeaway:
      'Belmont’s Big Three map 1-to-1: Respect for Persons = Consent; Beneficence = Risk/Benefit Ratio; Justice = Fair Subject Selection.',
    distractorAnalysis: {
      0: {
        trapName: 'Beauchamp-Childress Four-Principle Mix',
        whyTempting: 'Beauchamp helped draft Belmont and uses overlapping names.',
        refutation: 'Belmont combines non-maleficence and beneficence under Beneficence, yielding three principles rather than four, and maps them specifically to consent, risk-benefit, and subject selection.',
      },
      2: {
        trapName: 'Therapeutic-Benefit Overreach',
        whyTempting: 'Beneficence sounds like curing every subject.',
        refutation: 'Belmont recognizes research generates generalizable knowledge and requires favorable risk-benefit balance, never guaranteed personal cure.',
      },
      3: {
        trapName: 'Vulnerability Inversion',
        whyTempting: 'Prisoners were historically over-studied for convenience.',
        refutation: 'Belmont specifically protects prisoners and disadvantaged groups against convenient exploitative enrollment.',
      },
    },
  },
  {
    id: 'app-q65',
    number: 65,
    tier: 'Intermediate',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    topic: 'Enhancement: Savulescu vs. Sandel',
    sourceAnchor: 'Julian Savulescu, "Procreative Beneficence" (2001); Michael Sandel, The Case Against Perfection (2007)',
    stem: 'How does Michael Sandel’s bioconservative critique of genetic enhancement clash directly with Julian Savulescu’s Principle of Procreative Beneficence?',
    options: [
      'Sandel argues parents must maximize embryo IQ, whereas Savulescu forbids all pre-implantation genetic screening',
      'Savulescu limits genetic choice to fatal diseases, whereas Sandel promotes cosmetic athletic gene editing',
      'Savulescu holds parents have a significant moral reason to select the embryo expected to have the best life, whereas Sandel warns hyper-agency erodes openness to life’s "giftedness," humility, and social solidarity',
      'Both thinkers endorse mandatory state eugenics to reduce public healthcare expenses',
    ],
    correctIndex: 2,
    correctExplanation:
      'Savulescu defends a beneficence obligation to use genetic data (when IVF/PGD occurs) to pick embryos with maximal expected well-being—even on non-disease traits like memory or temperament. Sandel counters that treating children as engineered products rather than unbidden gifts undermines parental unconditional love and social solidarity with the unlucky.',
    teachingTakeaway:
      'Sandel’s core objection isn’t safety or coercion alone—it’s the *Promethean drive to mastery* destroying appreciation of giftedness.',
    distractorAnalysis: {
      0: {
        trapName: 'Author Reversal',
        whyTempting: 'Presents the exact positions swapped between the two philosophers.',
        refutation: 'Savulescu advocates Procreative Beneficence; Sandel defends "the ethics of giftedness" against enhancement.',
      },
      1: {
        trapName: 'Scope Inversion',
        whyTempting: 'Therapy vs. enhancement is a famous bright line.',
        refutation: 'Savulescu explicitly applies Procreative Beneficence to *non-disease* traits affecting well-being, while Sandel distinguishes curing pathology from enhancing normal human capacities.',
      },
      3: {
        trapName: 'Coercive-Eugenics Strawman',
        whyTempting: 'Critics warn enhancement revives eugenics.',
        refutation: 'Savulescu defends voluntary parental moral reasons without state coercion, and Sandel opposes enhancement altogether.',
      },
    },
  },
  {
    id: 'app-q66',
    number: 66,
    tier: 'Intermediate',
    subfield: 'Animal Ethics & Moral Status',
    topic: 'Nussbaum’s Nonhuman Capabilities',
    sourceAnchor: 'Martha C. Nussbaum, Frontiers of Justice (2006), Ch. 6 & Justice for Animals (2022)',
    stem: 'Why does Martha Nussbaum argue that John Rawls’s contractarian theory cannot deliver genuine justice to nonhuman animals—and what does her Capabilities Approach put in its place?',
    options: [
      'Rawls ties justice to rough equality of power and mutual advantage among contracting citizens; Nussbaum replaces reciprocity with threshold flourishing entitlements tailored to each animal’s species norm',
      'Rawls excludes animals because they lack market income; Nussbaum instead grants animals universal monetary basic income',
      'Rawls allows eating animals only on holidays; Nussbaum mandates immediate global extinction of carnivores',
      'Rawls grounds animal rights in utilitarian pleasure; Nussbaum limits standing exclusively to domesticated pets',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Frontiers of Justice*, Nussbaum diagnoses why contractarianism (which assumes contractors have roughly equal strength and seek mutual cooperation) relegates nonhuman animals and severely impaired humans to mere "compassion." Her Capabilities Approach secures direct political justice thresholds (bodily integrity, health, play, affiliation) indexed to each species’ flourishing.',
    teachingTakeaway:
      'Contractarianism fails beings who cannot bargain back; Capabilities ties justice to dignified species-specific flourishing.',
    distractorAnalysis: {
      1: {
        trapName: 'Crude Monetary Literalism',
        whyTempting: 'Capabilities often relate to economic welfare policies for humans.',
        refutation: 'Nonhuman capabilities center on habitat, nutrition, mobility, non-abuse, and social bonds—not cash transfers.',
      },
      2: {
        trapName: 'Anti-Predation Caricature',
        whyTempting: 'Nussbaum discusses whether wild predation raises moral questions.',
        refutation: 'Nussbaum explicitly warns against destructive ecological upheaval and rejects reckless predator elimination.',
      },
      3: {
        trapName: 'Theory Swap',
        whyTempting: 'Mixes Rawls with Singer.',
        refutation: 'Rawls is a Kantian contractarian, never a utilitarian; and Nussbaum’s capabilities encompass wild and marine animals alongside pets.',
      },
    },
  },
  {
    id: 'app-q67',
    number: 67,
    tier: 'Intermediate',
    subfield: 'Animal Ethics & Moral Status',
    topic: 'Marginal Cases & Kind-Essentialism Reply',
    sourceAnchor: 'Peter Singer (1975); Tom Regan (1983); Carl Cohen (1986); Evelyn Pluhar (1995)',
    stem: 'How do philosophers like Carl Cohen try to block the Argument from Marginal Cases (Species Overlap) without denying direct moral standing to human infants or severely cognitively impaired humans?',
    options: [
      'By conceding that infants actually hold zero moral rights until acquiring college-level logic',
      'By denying that nonhuman animals possess central nervous systems',
      'By endorsing pure act utilitarianism for both humans and animals',
      'By defending "kind-based" moral status: arguing that moral standing attaches to the normal natural *kind* (humanity as a rational species) rather than an individual’s realized cognitive traits',
    ],
    correctIndex: 3,
    correctExplanation:
      'To save human-only moral superiority against species-overlap parity, Cohen (1986) argues an infant or impaired human still belongs to a *species whose normal nature* is autonomous moral agency. Critics (McMahan, Pluhar, Rachels) counter that judging an individual’s moral status by group averages rather than their own capacities violates moral individualism.',
    teachingTakeaway:
      'Know the classic countermove to Marginal Cases: *Species-Kind Essentialism* (Cohen)—and the rebuttal (*Moral Individualism*: treat individuals by their own traits, not group averages).',
    distractorAnalysis: {
      0: {
        trapName: 'Bullet-Biting Confusion',
        whyTempting: 'A few philosophers (like Tooley on newborns) question infant personhood.',
        refutation: 'Carl Cohen vehemently defends full human infant rights; the question explicitly asks how critics protect infants *while* excluding animals.',
      },
      1: {
        trapName: 'Empirical Denial',
        whyTempting: 'Descartes doubted animal consciousness.',
        refutation: 'Cohen openly grants animals suffer and have nervous systems, resting his boundary on Kantian moral agency of the human kind.',
      },
      2: {
        trapName: 'Utilitarian Assimilation',
        whyTempting: 'Utilitarianism counts everyone equally.',
        refutation: 'Pure act utilitarianism does *not* privilege humans over animals of equal sentience.',
      },
    },
  },
  {
    id: 'app-q68',
    number: 68,
    tier: 'Intermediate',
    subfield: 'Environmental & Climate Ethics',
    topic: 'Taylor’s Biocentric Individualism',
    sourceAnchor: 'Paul W. Taylor, Respect for Nature (1986), Ch. 2–3',
    stem: 'On what basis does Paul W. Taylor’s Biocentric Individualism assign equal inherent worth to every individual organism (including non-sentient plants and bacteria)?',
    options: [
      'Every organism exhibits human-like conscious desires and autobiographical memory',
      'Every organism contributes positive economic value to human agriculture and timber markets',
      'Every individual organism is a "teleological center of life," pursuing its own biological good (survival, growth, reproduction) in its own way',
      'Every organism can freely merge into an undifferentiated ecological collective whole',
    ],
    correctIndex: 2,
    correctExplanation:
      'Taylor argues you do not need consciousness or subjective desires to have a good of your own: a tree’s roots seek water and its leaves seek light toward its biological flourishing—making every living organism a teleological center of life with equal inherent worth.',
    teachingTakeaway:
      'Biocentric Individualism = *every living individual organism* (even an oak tree) has a good of its own as a teleological center of life.',
    distractorAnalysis: {
      0: {
        trapName: 'Sentientist Projection',
        whyTempting: 'Regan uses beliefs and memories to ground inherent value.',
        refutation: 'Taylor intentionally expands moral standing *below* sentience and memory to encompass plants and microorganisms.',
      },
      1: {
        trapName: 'Shallow Resource Utilitarianism',
        whyTempting: 'Forestry conservation focuses on timber yields.',
        refutation: 'Economic utility is *instrumental* value, whereas Taylor grounds *inherent* worth independent of human use.',
      },
      3: {
        trapName: 'Ecocentric Holism Mix',
        whyTempting: 'Leopold and Naess emphasize ecological wholes and total fields.',
        refutation: 'Taylor is explicitly an *individualist*, denying ecosystems or species wholes possess inherent worth separate from their member organisms.',
      },
    },
  },
  {
    id: 'app-q69',
    number: 69,
    tier: 'Intermediate',
    subfield: 'Environmental & Climate Ethics',
    topic: 'Gardiner’s Perfect Moral Storm',
    sourceAnchor: 'Stephen M. Gardiner, A Perfect Moral Storm (2011), Ch. 1–2',
    stem: 'Which three converging "storms" constitute Stephen Gardiner’s *Perfect Moral Storm* explaining humanity’s chronic paralysis on climate change?',
    options: [
      'The technological storm, the corporate profit storm, and the parliamentary gridlock storm',
      'The global spatial storm, the intergenerational temporal storm, and the theoretical inadequacy storm',
      'The atmospheric storm, the biodiversity storm, and the population density storm',
      'The colonial storm, the biocentric storm, and the deep-ecology storm',
    ],
    correctIndex: 1,
    correctExplanation:
      'Gardiner identifies (1) the Global Storm (causes/effects dispersed across rival states), (2) the Intergenerational Storm ("tyranny of the contemporary" passing harms to unborn people lacking reciprocity), and (3) the Theoretical Storm (limits of cost-benefit, non-identity, and catastrophe ethics), creating intense vulnerability to moral corruption.',
    teachingTakeaway:
      'Three dimensions of Gardiner’s Storm: Space (Global) + Time (Intergenerational) + Concepts (Theoretical) -> Moral Corruption.',
    distractorAnalysis: {
      0: {
        trapName: 'Policy-Jargon Substitute',
        whyTempting: 'Technology, corporations, and politics dominate climate news.',
        refutation: 'Gardiner’s philosophical taxonomy strictly analyzes spatial dispersion, temporal asymmetry, and ethical theory deficits.',
      },
      2: {
        trapName: 'Physical Science Translation',
        whyTempting: 'Literally names storms and biodiversity.',
        refutation: 'Gardiner’s "storms" are *normative and structural ethical obstacles*, not meteorological or ecological phenomena.',
      },
      3: {
        trapName: 'Sibling-Debate Transplant',
        whyTempting: 'Uses real terms from other environmental philosophy chapters.',
        refutation: 'Those labels summarize Guha, Taylor, and Naess, not Gardiner’s analytical framework.',
      },
    },
  },
  {
    id: 'app-q70',
    number: 70,
    tier: 'Intermediate',
    subfield: 'General Jurisprudence & Legal Authority',
    topic: 'The Radbruch Formula',
    sourceAnchor: 'Gustav Radbruch, "Statutory Lawlessness and Supra-Statutory Law" (1946)',
    stem: 'How does Gustav Radbruch’s famous post-1945 formula resolve conflicts between enacted statutory certainty and substantive justice?',
    options: [
      'Positive statutes prevail even when somewhat unjust to protect legal certainty—unless the contradiction between statute and justice reaches an *intolerable degree*, or the statute deliberately disavows equality altogether, in which case it forfeits legal validity',
      'Every statute containing even minor procedural or distributive unfairness is automatically void ab initio',
      'Judges must strictly enforce even genocidal decrees so long as parliament observed formal promulgation canons',
      'Only international treaties, never domestic courts, may recognize supra-statutory principles of justice',
    ],
    correctIndex: 0,
    correctExplanation:
      'Radbruch weaves *two* thresholds into his formula: the *Intolerability Formula* (positive certainty beats ordinary injustice, but yields when injustice becomes unbearable) and the *Disavowal Formula* (laws that don’t even strive for equality lack legal character altogether—"statutory lawlessness").',
    teachingTakeaway:
      'Radbruch protects 99% of imperfect laws for certainty’s sake; invalidation triggers ONLY at intolerable injustice or intentional inequality.',
    distractorAnalysis: {
      1: {
        trapName: 'Crude Natural-Law Strawman',
        whyTempting: 'Critics accuse natural law of destabilizing every imperfect law.',
        refutation: 'Radbruch explicitly grants legal certainty strong prima facie priority over ordinary unfair statutes.',
      },
      2: {
        trapName: 'Extreme Formalist Positivism',
        whyTempting: 'Postwar German defense lawyers argued "statute is statute."',
        refutation: 'Radbruch wrote his 1946 essay expressly to repudiate "statute is statute" compliance with Nazi atrocities.',
      },
      3: {
        trapName: 'Jurisdictional Restriction',
        whyTempting: 'Nuremberg was an international tribunal.',
        refutation: 'Radbruch addressed ordinary domestic German courts prosecuting Nazi-era informers and officials.',
      },
    },
  },
  {
    id: 'app-q71',
    number: 71,
    tier: 'Intermediate',
    subfield: 'General Jurisprudence & Legal Authority',
    topic: 'Hart-Devlin Debate & Offense Principle',
    sourceAnchor: 'Patrick Devlin (1965); H.L.A. Hart (1963); Joel Feinberg, Offense to Others (1985)',
    stem: 'What separates Joel Feinberg’s "Offense Principle" from Lord Patrick Devlin’s "Legal Moralism" regarding when the state may criminalize conduct?',
    options: [
      'Feinberg bans private consensual acts between adults whenever a majority disapproves, whereas Devlin allows them',
      'Feinberg limits criminalization strictly to physical violence, banning public nuisance statutes completely',
      'Devlin requires proof of tangible economic harm, whereas Feinberg bans blasphemy regardless of audience consent',
      'Devlin permits punishing private immorality to preserve society’s shared moral fabric, whereas Feinberg allows restricting only serious, universally disliked *public* affronts from which victims cannot reasonably escape',
    ],
    correctIndex: 3,
    correctExplanation:
      'Devlin argues society disintegrates if shared moral sentiments erode, justifying criminalization of even private consensual acts. Feinberg rejects moralism entirely: his Offense Principle permits limited bans solely on *captive-audience* public offenses (like blaring slurs on an inescapable bus), never private choices behind closed doors.',
    teachingTakeaway:
      'Escapability test: if citizens can avoid seeing/hearing it (private home, warning label), Feinberg bars banning it; Devlin would still punish it.',
    distractorAnalysis: {
      0: {
        trapName: 'Position Reversal',
        whyTempting: 'Swaps Devlin and Feinberg cleanly.',
        refutation: 'Devlin defends enforcing shared morals against private acts; Feinberg fiercely defends private consensual liberty.',
      },
      1: {
        trapName: 'Pure Harm-Principle Reduction',
        whyTempting: 'Mill’s Harm Principle restricts intervention to harm.',
        refutation: 'Feinberg explicitly supplements Mill’s Harm Principle with a tightly constrained Offense Principle specifically to explain public nuisance laws.',
      },
      2: {
        trapName: 'Misattributed Criterion',
        whyTempting: 'Links economic harm to Devlin by mistake.',
        refutation: 'Hart criticized Devlin precisely for offering zero empirical evidence of tangible harm or disintegration.',
      },
    },
  },
  {
    id: 'app-q72',
    number: 72,
    tier: 'Intermediate',
    subfield: 'Punishment, Criminal & Tort Justice',
    topic: 'Hart’s Mixed Theory of Punishment',
    sourceAnchor: 'H.L.A. Hart, "Prolegomenon to the Principles of Punishment" (1959)',
    stem: 'How does H.L.A. Hart reconcile consequentialist deterrence and retributive justice in "Prolegomenon to the Principles of Punishment"?',
    options: [
      'By letting judges choose deterrence for theft and pure revenge for violent felonies',
      'By arguing deterrence applies to juvenile offenses while retribution applies to adult offenses',
      'By assigning crime reduction (consequentialism) as the *General Justifying Aim* of the penal system, while imposing retributive constraints (*only* the voluntary guilty, proportionally) on *Distribution*',
      'By declaring all punishment unjust and replacing courts with involuntary psychiatric therapy',
    ],
    correctIndex: 2,
    correctExplanation:
      'Borrowing Rawls’s institutional distinction, Hart separates "Why have punishment at all?" (preventing socially harmful crime) from "Who may be punished and how severely?" (strictly retributive liability and mens rea limits—barring framing the innocent for general deterrence).',
    teachingTakeaway:
      'Hart’s famous split: Utilitarian *General Justifying Aim* + Retributive *Principles of Distribution*.',
    distractorAnalysis: {
      0: {
        trapName: 'Offense-Type Patchwork',
        whyTempting: 'Different crimes provoke different public passions.',
        refutation: 'Hart offers a unified structural theory of criminal justice rather than an ad hoc felony/theft split.',
      },
      1: {
        trapName: 'Age-Bracket Fabrication',
        whyTempting: 'Juvenile courts emphasize rehabilitation.',
        refutation: 'Hart’s division concerns the conceptual levels of justification, not defendant age.',
      },
      3: {
        trapName: 'Lady Wootton Eliminationism',
        whyTempting: 'Barbara Wootton advocated replacing mens rea punishment with preventive psychiatric treatment.',
        refutation: 'Hart explicitly attacked Wootton’s elimination of mens rea in *Punishment and Responsibility* because it destroys individual liberty safeguards.',
      },
    },
  },
  {
    id: 'app-q73',
    number: 73,
    tier: 'Intermediate',
    subfield: 'Business, Engineering, Information & Research Ethics',
    topic: 'De George’s Whistleblowing Criteria',
    sourceAnchor: 'Richard T. De George, Business Ethics (1982; 7th ed. 2010), Ch. 14',
    stem: 'In Richard De George’s five-condition framework, what separates external whistleblowing that is *morally permissible* from whistleblowing that becomes *morally obligatory*?',
    options: [
      'Whistleblowing is permissible only after quitting the company, and obligatory only if journalists pay a fee',
      'Conditions 1–3 (serious public harm + reporting to superiors + exhausting internal channels) make it permissible; adding Conditions 4–5 (documented convincing evidence + reasonable chance of preventing harm) make it obligatory',
      'Conditions 1–3 protect corporate trade secrets, while Conditions 4–5 require unanimous union approval',
      'External whistleblowing is always morally obligatory at the first rumor of unsafe design without internal reporting',
    ],
    correctIndex: 1,
    correctExplanation:
      'De George balances public protection against severe retaliatory costs to employees: exhausting internal escalation over serious harm (1–3) justifies speaking out, while actually compelling the sacrifice requires solid documentation (4) and realistic efficacy in preventing harm (5).',
    teachingTakeaway:
      '1–3 = Green light (Permissible); 1–5 = Moral duty (Obligatory—evidence + probable prevention).',
    distractorAnalysis: {
      0: {
        trapName: 'Resignation & Profit Fallacy',
        whyTempting: 'Some whistleblowers resign first or seek whistleblower bounty statutes.',
        refutation: 'De George imposes neither resignation nor financial reward; public safety duties bind current employees.',
      },
      2: {
        trapName: 'Procedural Fabrication',
        whyTempting: 'Unions and trade secrets arise in labor disputes.',
        refutation: 'Neither union approval nor trade-secret absolutism appears in De George’s five conditions.',
      },
      3: {
        trapName: 'Reckless Bypass Trap',
        whyTempting: 'Urgent safety threats feel all-important.',
        refutation: 'Bypassing internal channels on unverified rumors risks unfair reputational devastation and futile martyrdom.',
      },
    },
  },
  {
    id: 'app-q74',
    number: 74,
    tier: 'Advanced',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    topic: 'Marquis FLO vs. Warren Personhood',
    sourceAnchor: 'Don Marquis, "Why Abortion Is Immoral" (1989); Mary Anne Warren (1973)',
    stem: 'How does Don Marquis’s "Future-Like-Ours" (FLO) argument attempt to circumvent both Mary Anne Warren’s cognitive personhood criteria and standard anti-abortion appeals to biological human species membership?',
    options: [
      'By arguing killing is seriously wrong because it deprives the victim of all valuable future experiences and projects—an explanation that neither limits standing to present rational traits (Warren) nor commits arbitrary speciesism (biology alone)',
      'By claiming human DNA possesses sacred dignity absent from any non-human life form',
      'By proving that early embryos experience self-conscious regret when aborted',
      'By adopting Thomson’s Violinist analogy to prove pregnant patients owe unlimited hospitality',
    ],
    correctIndex: 0,
    correctExplanation:
      'Marquis faults anti-abortion appeals to "human genetics" as arbitrary speciesism and faults pro-choice personhood criteria (like Warren’s consciousness/reasoning checklist) for failing to explain why killing temporarily comatose adults or infants is wrong—offering FLO deprivation as a secular, species-neutral account.',
    teachingTakeaway:
      'Marquis neutralizes personhood debates completely: focus on what killing *takes away* (a valuable future), not what cognitive traits exist right now.',
    distractorAnalysis: {
      1: {
        trapName: 'Biological-Sanctity Misattribution',
        whyTempting: 'Anti-abortion positions frequently cite human biology.',
        refutation: 'Marquis explicitly calls bare "all human life is sacred" arguments question-begging and explicitly notes non-human rational beings would also have FLOs.',
      },
      2: {
        trapName: 'Fetal-Consciousness Fabrication',
        whyTempting: 'Sentience matters in many bioethics papers.',
        refutation: 'Marquis fully grants early embryos lack conscious experiences or desires today—his point rests on *future* valuable experiences.',
      },
      3: {
        trapName: 'Thomson Confusion',
        whyTempting: 'Both Marquis and Thomson write classic papers on abortion.',
        refutation: 'Thomson argues *for* abortion permissibility even granting personhood; Marquis argues *against* abortion while bypassing personhood.',
      },
    },
  },
  {
    id: 'app-q75',
    number: 75,
    tier: 'Advanced',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    topic: 'Pandemic Triage & Disability Bias',
    sourceAnchor: 'Ezekiel Emanuel et al. (NEJM, 2020); John Harris, "QALYfying the Value of Life" (1987)',
    stem: 'Why do John Harris and disability-justice bioethicists critique allocating scarce life-saving ventilators solely by maximizing Quality-Adjusted Life Years (QALYs), even in frameworks like Emanuel et al. (2020) that prioritize saving lives and life-years?',
    options: [
      'Because QALYs prohibit allocating ventilators to doctors or nurses on the front lines',
      'Because QALYs guarantee equal lottery odds to every patient regardless of prognosis',
      'Because QALY math requires hospitals to charge patients market auction prices',
      'Because assigning chronic disabilities a lower baseline quality multiplier (e.g., 0.6 vs. 1.0) penalizes disabled patients twice ("double jeopardy") even when saving their lives yields equal survival and personal value',
    ],
    correctIndex: 3,
    correctExplanation:
      'While Emanuel et al. endorse maximizing lives and life-years saved alongside front-line instrumental value and prioritizing the worst off, strict QALY comparisons downgrade chronically disabled survivors via health-utility weights below 1.0—effectively treating a disabled person’s saved year as worth less than an able-bodied person’s.',
    teachingTakeaway:
      'Saving *lives* and *life-years* (short-term survival prognosis) differs sharply from *QALY quality-weights* that penalize chronic disability.',
    distractorAnalysis: {
      0: {
        trapName: 'Instrumental-Value Confusion',
        whyTempting: 'Frontline priority is one of Emanuel et al.’s explicit principles.',
        refutation: 'QALY maximization doesn’t forbid prioritizing frontline staff as an instrumental multiplier; the disability critique targets quality weighting.',
      },
      1: {
        trapName: 'Lottery Reversal',
        whyTempting: 'Random selection appears in egalitarian triage.',
        refutation: 'QALYs explicitly *reject* random lotteries whenever expected quality-adjusted years differ even slightly.',
      },
      2: {
        trapName: 'Market-Pricing Conflation',
        whyTempting: 'Health economics uses QALYs for cost-effectiveness ($/QALY).',
        refutation: 'Hospital triage applies QALY life-expectancy metrics without charging individual patients auction prices.',
      },
    },
  },
  {
    id: 'app-q76',
    number: 76,
    tier: 'Advanced',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    topic: 'Clinical Equipoise vs. Theoretical Equipoise',
    sourceAnchor: 'Benjamin Freedman, "Equipoise and the Ethics of Clinical Research" (NEJM, 1987)',
    stem: 'Why did Benjamin Freedman replace "theoretical equipoise" with "clinical equipoise" as the ethical prerequisite for randomizing patients in clinical trials?',
    options: [
      'Because theoretical equipoise bans placebo controls in every behavioral psychology study',
      'Because theoretical equipoise requires a single investigator to have fragile 50/50 personal indifference that collapses at the slightest hint, whereas clinical equipoise rests on genuine uncertainty across the expert clinical community',
      'Because clinical equipoise allows researchers to conceal known fatal toxicity from enrolled patients until publication',
      'Because clinical equipoise proves randomized trials never require IRB review or informed consent',
    ],
    correctIndex: 1,
    correctExplanation:
      'An individual physician rarely holds razor-sharp 50/50 indifference after hearing early anecdotal results (theoretical equipoise), which would prematurely halt trials before definitive evidence emerges. Clinical equipoise asks whether competent medical experts as a community still genuinely disagree—satisfying fiduciary duty while enabling rigorous testing.',
    teachingTakeaway:
      'Theoretical Equipoise = 1 doctor’s fragile 50/50 coin toss; Clinical Equipoise = honest disagreement across the expert medical community.',
    distractorAnalysis: {
      0: {
        trapName: 'Domain Restriction Error',
        whyTempting: 'Placebo ethics is closely related to equipoise.',
        refutation: 'Freedman analyzed therapeutic medical RCTs; his critique concerned individual epistemic fragility, not psychology.',
      },
      2: {
        trapName: 'Data-Secrecy Inversion',
        whyTempting: 'Double-blind trials hide arm assignments.',
        refutation: 'Blinding never permits hiding known lethal toxicity; Data Safety Monitoring Boards stop trials immediately when clinical equipoise breaks.',
      },
      3: {
        trapName: 'Consent-Bypass Fallacy',
        whyTempting: 'Equipoise justifies randomization.',
        refutation: 'Clinical equipoise is a *necessary* condition alongside informed consent and IRB oversight, never a replacement for consent.',
      },
    },
  },
  {
    id: 'app-q77',
    number: 77,
    tier: 'Advanced',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    topic: 'Specification of Medical Confidentiality',
    sourceAnchor: 'Beauchamp & Childress, Principles of Biomedical Ethics (8th ed.), Ch. 1 & 8; Tarasoff v. Regents (1976)',
    stem: 'In Beauchamp and Childress’s account of specification, how should a principlist resolve a clinical case where a psychiatric patient credibly threatens to murder an identifiable third party (as in Tarasoff)?',
    options: [
      'Discard the principle of autonomy permanently across all psychiatric clinics',
      'Maintain absolute silence under all circumstances because confidentiality is lexically supreme',
      'Specify the rule of medical confidentiality by building in a narrower contextual clause—permitting breach strictly to the extent necessary to protect an identifiable person from imminent grave violence',
      'Refer the decision solely to a hospital utilitarian cost-benefit spreadsheet measuring hospital legal fees',
    ],
    correctIndex: 2,
    correctExplanation:
      'Using Henry Richardson’s method of specification, Beauchamp and Childress do not leave confidentiality as an unworkable absolute nor abandon it ad hoc; they narrow its scope ("Respect confidentiality *except* when credible, imminent threats of grave physical harm target identifiable persons and non-breaching means fail").',
    teachingTakeaway:
      'Specification adds "who, what, when, and how" conditions to general norms so they stay binding yet actionable in hard conflicts.',
    distractorAnalysis: {
      0: {
        trapName: 'Norm-Elimination Fallacy',
        whyTempting: 'Overriding confidentiality feels like scrapping autonomy.',
        refutation: 'Specification refines the rule’s boundary rather than discarding autonomy or confidentiality in routine therapy.',
      },
      1: {
        trapName: 'Absolutism Error',
        whyTempting: 'Hippocratic confidentiality is foundational to therapeutic trust.',
        refutation: 'All four principles and derivative confidentiality rules are *prima facie*, never absolute.',
      },
      3: {
        trapName: 'Institutional Liability Reduction',
        whyTempting: 'Tarasoff created legal liability for therapists.',
        refutation: 'Ethical specification aims at moral coherence and third-party life protection, not minimizing hospital tort payouts.',
      },
    },
  },
  {
    id: 'app-q78',
    number: 78,
    tier: 'Advanced',
    subfield: 'Animal Ethics & Moral Status',
    topic: 'Korsgaard’s Constructivist Animal Ethics',
    sourceAnchor: 'Christine M. Korsgaard, Fellow Creatures (2018), Ch. 6–8',
    stem: 'How does Christine Korsgaard’s Kantian constructivism in *Fellow Creatures* transform Kantian ethics to treat nonhuman animals as ends-in-themselves?',
    options: [
      'She argues that when rational agents legislate moral worth for their own *animal* nature (what is good-for a sentient living creature), consistency requires conferring end-in-itself standing on all fellow creatures who share that natural good',
      'She discovers that nonhuman mammals actually possess subconscious mastery of Kant’s Formula of Universal Law',
      'She abandons Kantianism completely and adopts Peter Singer’s act-utilitarian calculus of pleasure',
      'She argues only animals capable of entering human property contracts hold direct rights',
    ],
    correctIndex: 0,
    correctExplanation:
      'Korsgaard distinguishes *moral agents* (who construct and follow universal normative principles) from beings who have a *final good* (sentient creatures for whom life goes better or worse). Because human rational legislators endorse their own embodied animal interests as objectively valuable, rational consistency prohibits excluding other sentient animals.',
    teachingTakeaway:
      'Korsgaard: Rational legislators author the law, *and* what they legislate protection for is our shared sentient animal nature.',
    distractorAnalysis: {
      1: {
        trapName: 'Empirical Rationalization Fallacy',
        whyTempting: 'Some researchers study animal proto-morality.',
        refutation: 'Korsgaard explicitly grants animals lack human-style normative self-government; moral standing doesn’t require authoring moral laws.',
      },
      2: {
        trapName: 'Utilitarian Defection Error',
        whyTempting: 'Both Korsgaard and Singer defend animals vigorously.',
        refutation: 'Korsgaard vigorously *critiques* utilitarianism in *Fellow Creatures* for aggregating across distinct subjects rather than respecting each creature’s individual good.',
      },
      3: {
        trapName: 'Contractarian Transplant',
        whyTempting: 'Reciprocity appears in contract theories.',
        refutation: 'Korsgaard’s constructivism grounds obligations in rational self-constitution, explicitly rejecting contractarian reciprocity limits.',
      },
    },
  },
  {
    id: 'app-q79',
    number: 79,
    tier: 'Advanced',
    subfield: 'Animal Ethics & Moral Status',
    topic: 'Zoopolis vs. Abolitionist Extinctionism',
    sourceAnchor: 'Donaldson & Kymlicka, Zoopolis (2011), Ch. 4–5; Gary Francione',
    stem: 'On what crucial point do Sue Donaldson and Will Kymlicka (*Zoopolis*) disagree with strict abolitionist theorists like Gary Francione regarding domesticated animals?',
    options: [
      'Donaldson and Kymlicka defend factory farming if barns are enriched, whereas Francione opposes industrial slaughter',
      'Francione advocates granting dogs voting proxies, whereas Zoopolis advocates hunting wild deer',
      'Zoopolis denies domesticated animals hold moral rights against unnecessary killing',
      'Abolitionists argue all human-animal domestication is inherently exploitative and should peacefully end, whereas Zoopolis argues non-exploitative symbiotic co-citizenship honors domesticated animals’ historical membership and positive rights',
    ],
    correctIndex: 3,
    correctExplanation:
      'While wholeheartedly sharing Francione’s rejection of animal property status and exploitation, Donaldson and Kymlicka argue phasing out all domesticated animals treats human-animal interdependence as inherently corrupt—missing how dogs, horses, and rescued farm animals can thrive as genuine co-citizens.',
    teachingTakeaway:
      'Zoopolis = keep Regan/Francione’s anti-property rights, reject Francione’s anti-domestication extinctionism in favor of co-citizenship.',
    distractorAnalysis: {
      0: {
        trapName: 'Welfarist Assimilation',
        whyTempting: 'Accepting continued existence of farm animals sounds like "humane meat" welfarism.',
        refutation: 'Zoopolis strictly opposes killing or exploiting domesticated animals for food or labor, treating them as non-property co-citizens.',
      },
      1: {
        trapName: 'Inverted Positions',
        whyTempting: 'Swaps political representation onto the abolitionist.',
        refutation: 'Representation/citizenship is Zoopolis’s hallmark, not Francione’s.',
      },
      2: {
        trapName: 'Rights Denial Misreading',
        whyTempting: 'Contrasting with an animal-rights thinker can imply rejecting rights.',
        refutation: 'Zoopolis builds *upon* universal inviolable animal rights before adding relational political duties.',
      },
    },
  },
  {
    id: 'app-q80',
    number: 80,
    tier: 'Advanced',
    subfield: 'Environmental & Climate Ethics',
    topic: 'Rolston III’s Systemic Value',
    sourceAnchor: 'Holmes Rolston III, Environmental Ethics (1988), Ch. 4–6',
    stem: 'In Holmes Rolston III’s environmental axiology, why does he introduce the category of *systemic value* for ecosystems alongside intrinsic and instrumental value?',
    options: [
      'To prove that ecosystems hold value exclusively as raw materials for human pharmaceutical discovery',
      'To defend Hume’s claim that all ecological value originates strictly inside subjective human emotions',
      'To capture the projective, generative creativity of ecosystems as evolutionary matrices producing and sustaining species and organisms—not reducible to a conscious individual’s intrinsic welfare',
      'To argue that individual endangered plants hold zero biological good of their own',
    ],
    correctIndex: 2,
    correctExplanation:
      'Because ecosystems lack a single brain or organismic genome, calling an ecosystem "intrinsically valuable" in the individualist sense stretches concepts awkwardly. Rolston coins *systemic value* for the projective natural matrix generating biological life and speciation.',
    teachingTakeaway:
      'Rolston’s triad: Organism = intrinsic biological value; Species = historical evolutionary line; Ecosystem = projective systemic value.',
    distractorAnalysis: {
      0: {
        trapName: 'Instrumental Collapse',
        whyTempting: 'Pharmaceutical prospecting is a real utilitarian conservation argument.',
        refutation: 'Rolston insists nature holds objective value prior to and independent of human industry.',
      },
      1: {
        trapName: 'Subjectivist Inversion',
        whyTempting: 'Callicott adopts a Humean subjectivist metaethic.',
        refutation: 'Rolston is an outspoken *value objectivist* who directly opposes Callicott’s valuer-dependent subjectivism.',
      },
      3: {
        trapName: 'Organism Erasure',
        whyTempting: 'Emphasizing ecosystems can look like erasing individuals.',
        refutation: 'Rolston explicitly affirms individual organisms defend objective biological goods—he simply adds species and systemic value above them.',
      },
    },
  },
  {
    id: 'app-q81',
    number: 81,
    tier: 'Advanced',
    subfield: 'Environmental & Climate Ethics',
    topic: 'Taylor’s Five Priority Principles',
    sourceAnchor: 'Paul W. Taylor, Respect for Nature (1986), Ch. 6',
    stem: 'If every individual tree, beetle, and human holds equal inherent worth under Paul Taylor’s biocentric egalitarianism, how does his Proportionality Principle prevent humans from starving rather than eating plants?',
    options: [
      'It drops non-human plants from inherent worth whenever humans feel mildly inconvenienced',
      'It distinguishes *basic* survival interests from *non-basic* luxury interests, forbidding humans from overriding any organism’s basic interests merely for human non-basic wants while permitting self-defense and basic nourishment subject to minimum wrong',
      'It requires humans to obtain legal consent from plant ecosystems before harvesting crops',
      'It reverts to utilitarian aggregation counting human pleasures ten times higher than non-human survival',
    ],
    correctIndex: 1,
    correctExplanation:
      'Taylor’s five priority principles (Self-Defense, Proportionality, Minimum Wrong, Distributive Justice, Restitutive Justice) resolve conflicts without betraying biocentric equality: just as equal human worth lets you defend against threats and satisfy vital needs, basic human survival overrides non-basic interests—while non-basic luxuries (ivory trinkets, manicured lawns) may never override non-human basic survival.',
    teachingTakeaway:
      'Equal inherent worth ≠ equal outcomes in conflict: *Basic* human nutrition beats plants, while *non-basic* human vanity loses to animal/plant survival.',
    distractorAnalysis: {
      0: {
        trapName: 'Anthropocentric Exception',
        whyTempting: 'Practical eating sounds like prioritizing humans overall.',
        refutation: 'Taylor strictly bars sacrificing non-human basic interests for mere human convenience.',
      },
      2: {
        trapName: 'Consent Absurdity',
        whyTempting: 'Informed consent appears in bioethics.',
        refutation: 'Plants are non-conscious teleological centers; Taylor never posits absurd contractual consent with crops.',
      },
      3: {
        trapName: 'Utilitarian Weighting',
        whyTempting: 'Weighing interests resembles utilitarianism.',
        refutation: 'Taylor constructs a *deontological* biocentric theory rejecting species-weighted utilitarian summation.',
      },
    },
  },
  {
    id: 'app-q82',
    number: 82,
    tier: 'Advanced',
    subfield: 'General Jurisprudence & Legal Authority',
    topic: 'Finnis on Focal Meaning & Unjust Law',
    sourceAnchor: 'John Finnis, Natural Law and Natural Rights (1980), Ch. 1 & 12',
    stem: 'How does John Finnis interpret the classical natural-law maxim *lex iniusta non est lex* ("an unjust law is not law") without denying the social existence of wicked statutes?',
    options: [
      'He distinguishes positive intra-systemic validity from law’s *focal meaning* (ordinances by legitimate authority for the common good), explaining that radically unjust enactments are peripheral, defective cases lacking moral obligation to obey',
      'He asserts that no unjust decree ever existed in positive court archives anywhere in history',
      'He abandons natural law entirely and adopts Hans Kelsen’s sanction-based Pure Theory',
      'He holds that every citizen has a strict moral duty to revolt violently against any mildly unfair tax code',
    ],
    correctIndex: 0,
    correctExplanation:
      'Using Aristotelian *pros hen* focal analysis, Finnis clarifies that just as an unnutritious rotten apple is a defective case of apple, an unjust statute can be positively valid inside a court docket yet fail law’s *focal meaning* (serving the common good), forfeiting direct moral obligation in conscience.',
    teachingTakeaway:
      'Finnis saves natural law from caricature: *lex iniusta non est lex* diagnoses defective *moral authority/focal meaning*, not sociological non-existence.',
    distractorAnalysis: {
      1: {
        trapName: 'Positivist Strawman',
        whyTempting: 'Textbooks frequently mock natural law for pretending unjust laws aren’t enforced.',
        refutation: 'Finnis explicitly disavows denying intra-systemic positive existence in Ch. 12.',
      },
      2: {
        trapName: 'Tradition Swap',
        whyTempting: 'Finnis engages closely with Hart and Kelsen.',
        refutation: 'Finnis is the foremost analytic *natural law* theorist, grounding ethics in seven self-evident basic human goods.',
      },
      3: {
        trapName: 'Anarchic Overstatement',
        whyTempting: 'Lacking moral obligation sounds like mandatory rebellion.',
        refutation: 'Finnis explicitly notes citizens may have *collateral* moral duties to comply with mildly unjust laws to preserve public order and legal stability.',
      },
    },
  },
  {
    id: 'app-q83',
    number: 83,
    tier: 'Advanced',
    subfield: 'General Jurisprudence & Legal Authority',
    topic: 'Kelsen’s Grundnorm vs. Hart’s Rule of Recognition',
    sourceAnchor: 'Hans Kelsen, Pure Theory of Law (1960), §34; H.L.A. Hart, The Concept of Law (1961), Ch. 6',
    stem: 'What fundamental philosophical divergence separates Hans Kelsen’s *Grundnorm* (Basic Norm) from H.L.A. Hart’s *Rule of Recognition* at the foundation of a legal system?',
    options: [
      'Kelsen’s Grundnorm requires conformity with Thomistic natural justice, whereas Hart’s Rule of Recognition permits wicked laws',
      'Hart’s Rule of Recognition is written into every constitution’s preamble, whereas Kelsen’s Grundnorm is enforced by police fines',
      'Kelsen’s Grundnorm applies only to international treaties, whereas Hart’s Rule of Recognition governs only municipal ordinances',
      'Kelsen treats the Grundnorm as a non-empirical *transcendental-logical presupposition* bridging the Is/Ought divide, whereas Hart treats the Rule of Recognition as an *observable empirical social fact* of official practice',
    ],
    correctIndex: 3,
    correctExplanation:
      'Because Kelsen rigorously observes Hume’s Is-Ought gap (*Sein* vs. *Sollen*), no social fact of legislative voting can generate a legal "Ought" without presupposing the higher norm ("One ought to obey the first constitution"). Hart rejects this neo-Kantian presupposition as redundant, grounding legal validity directly in the empirical social fact of officials’ internal acceptance.',
    teachingTakeaway:
      'Kelsen = presupposed neo-Kantian logical condition (Sollen from Sollen); Hart = empirical social rule practiced by judges.',
    distractorAnalysis: {
      0: {
        trapName: 'Natural Law Confusion',
        whyTempting: 'Grundnorm sounds like a higher moral standard.',
        refutation: 'Kelsen is a strict legal positivist whose Pure Theory explicitly expels moral evaluation; any efficacious regime has a Grundnorm.',
      },
      1: {
        trapName: 'Textual Literalism',
        whyTempting: 'Constitutions look like ultimate rules.',
        refutation: 'Hart emphasizes the Rule of Recognition is frequently uncodified practice, and Kelsen’s Grundnorm sits *above* the written constitution.',
      },
      2: {
        trapName: 'Jurisdictional Error',
        whyTempting: 'Kelsen wrote major works on international law and monism.',
        refutation: 'Both Grundnorm and Rule of Recognition explain domestic municipal legal systems primarily.',
      },
    },
  },
  {
    id: 'app-q84',
    number: 84,
    tier: 'Advanced',
    subfield: 'Punishment, Criminal & Tort Justice',
    topic: 'Expressive vs. Communicative Punishment',
    sourceAnchor: 'Joel Feinberg, "The Expressive Function of Punishment" (1965); R.A. Duff, Punishment, Communication, and Community (2001)',
    stem: 'How does R.A. Duff’s *communicative* theory of punishment advance beyond Joel Feinberg’s earlier *expressive* account?',
    options: [
      'Duff denies punishment expresses any public moral condemnation, reducing it solely to economic restitution',
      'Feinberg favors restorative conferences exclusively, whereas Duff restricts punishment to corporal sanctions',
      'Feinberg highlights one-way symbolic *expression* of public reprobation separating punishments from fees, whereas Duff demands two-way moral *communication* addressing the offender as a rational fellow citizen through secular penance',
      'Duff restricts criminal law strictly to strict-liability regulatory offenses',
    ],
    correctIndex: 2,
    correctExplanation:
      'Feinberg insightfully explained why criminal imprisonment carries conventional moral stigma missing from administrative fees—yet mere expression can talk *past* or *at* an offender unilaterally. Duff turns punishment into a two-way communicative dialogue seeking the offender’s moral repentance, reform, and civic reconciliation.',
    teachingTakeaway:
      'Expression = broadcasting public condemnation (Feinberg); Communication = calling a rational neighbor to moral reckoning and repair (Duff).',
    distractorAnalysis: {
      0: {
        trapName: 'Condemnation Erasure',
        whyTempting: '"Communication" sounds gentler than condemnation.',
        refutation: 'Duff preserves emphatic moral censure ("hard treatment") as the very vehicle communicating the gravity of the public wrong.',
      },
      1: {
        trapName: 'Method Caricature',
        whyTempting: 'Contrasts modern and historical penal imagery.',
        refutation: 'Duff engages constructively with restorative mediation and opposes brutal dehumanizing punishment.',
      },
      3: {
        trapName: 'Strict-Liability Inversion',
        whyTempting: 'Strict liability speeds up regulatory trials.',
        refutation: 'Duff insists moral communication makes sense *only* for culpable *mens rea* public wrongs.',
      },
    },
  },
  {
    id: 'app-q85',
    number: 85,
    tier: 'Advanced',
    subfield: 'Just War Theory & Intervention',
    topic: 'Walzer’s Supreme Emergency & Dirty Hands',
    sourceAnchor: 'Michael Walzer, Just and Unjust Wars (1977), Ch. 16 & "The Problem of Dirty Hands" (1973)',
    stem: 'Why does Michael Walzer’s "Supreme Emergency" doctrine conditionally excuse Britain’s early-WWII city bombing in 1940–41 while condemning the 1945 bombing of Dresden?',
    options: [
      'Because Supreme Emergency applies *only* when an existential moral catastrophe (Nazi conquest) is both *imminent* and *unavoidable otherwise*—both of which vanished once Allied victory became assured, leaving even excused acts stained by "dirty hands"',
      'Because in 1940 Britain lacked precision bombsights, whereas by 1945 utilitarian math flipped against air power',
      'Because Supreme Emergency suspends noncombatant immunity permanently once an enemy commits any war crime',
      'Because Walzer accepts McMahan’s view that enemy civilians become morally liable to attack once their government starts an unjust war',
    ],
    correctIndex: 0,
    correctExplanation:
      'Supreme Emergency requires *two* extraordinary triggers together: extreme moral horror *plus* imminent unavoidable catastrophe. By 1945, Nazi defeat was assured, destroying necessity—and even in 1940–41, Walzer insists breaking civilian immunity leaves leaders morally stained ("dirty hands") rather than innocent.',
    teachingTakeaway:
      'Supreme Emergency demands BOTH Imminence AND Existential Catastrophe—and even then leaves "dirty hands," never pure exoneration.',
    distractorAnalysis: {
      1: {
        trapName: 'Technological Determinism',
        whyTempting: 'WWII radar and bombsight limits did force area bombing.',
        refutation: 'Walzer emphasizes moral threshold necessity (imminence of Nazi victory), not mere targeting accuracy.',
      },
      2: {
        trapName: 'Reprisal Symmetry Error',
        whyTempting: 'Reprisal doctrines exist in historical war law.',
        refutation: 'Walzer explicitly rejects tit-for-tat slaughter of innocent enemy civilians simply because their regime committed atrocities.',
      },
      3: {
        trapName: 'Civilian Liability Fabrication',
        whyTempting: 'Collective guilt tempts wartime commentators.',
        refutation: 'Both Walzer and McMahan overwhelmingly protect noncombatants from direct intentional attack.',
      },
    },
  },
  {
    id: 'app-q86',
    number: 86,
    tier: 'Advanced',
    subfield: 'Just War Theory & Intervention',
    topic: 'Humanitarian Intervention & R2P',
    sourceAnchor: 'Michael Walzer, Just and Unjust Wars (1977), Ch. 6; ICISS Responsibility to Protect (2001); Brian Orend (2006)',
    stem: 'How does the 2001 *Responsibility to Protect* (R2P) framework—echoing Michael Walzer’s exceptions to the Legalist Paradigm—reconceptualize state sovereignty?',
    options: [
      'It abolishes national borders permanently in favor of a single centralized world parliament',
      'It redefines sovereignty not as an absolute shield to commit domestic atrocities, but as conditional responsibility: when a state fails to protect its citizens from mass atrocities, protection duties shift to the international community subject to *jus ad bellum* and *jus post bellum*',
      'It authorizes any major power to invade neighboring states preemptively to promote democratic tax reform',
      'It forbids foreign intervention even during active genocide unless every victim signs an individual waiver',
    ],
    correctIndex: 1,
    correctExplanation:
      'Walzer’s Legalist Paradigm presumes non-intervention to honor communal self-determination *except* for secession, counter-intervention, or atrocities that "shock the moral conscience of mankind." R2P institutionalizes this threshold: sovereignty entails protective responsibility, unlocking international intervention only for genocide, war crimes, ethnic cleansing, or crimes against humanity—coupled with *jus post bellum* rebuilding duties.',
    teachingTakeaway:
      'R2P turns sovereignty from *immunity to abuse* into *duty to protect*—triggered strictly by mass conscience-shocking atrocities.',
    distractorAnalysis: {
      0: {
        trapName: 'World-Government Overreach',
        whyTempting: 'Cosmopolitanism challenges Westphalian borders.',
        refutation: 'Both Walzer and R2P preserve a strong default presumption favoring sovereign state boundaries.',
      },
      2: {
        trapName: 'Regime-Change Expansionism',
        whyTempting: 'Intervention arguments have been stretched for ideological regime change.',
        refutation: 'R2P explicitly restricts armed intervention to halting mass atrocities (genocide, ethnic cleansing, war crimes), not enforcing ideological preferences.',
      },
      3: {
        trapName: 'Pacifist Absolutism',
        whyTempting: 'Strict sovereignty rules resist foreign armies.',
        refutation: 'Mass slaughter destroys the very communal integrity sovereignty exists to shelter.',
      },
    },
  },
  {
    id: 'app-q87',
    number: 87,
    tier: 'Advanced',
    subfield: 'Business, Engineering, Information & Research Ethics',
    topic: 'Floridi’s Infosphere & Ontological Entropy',
    sourceAnchor: 'Luciano Floridi, The Ethics of Information (2013), Ch. 4–5',
    stem: 'In Luciano Floridi’s Information Ethics, what does the central normative injunction against generating "entropy" in the *infosphere* prohibit?',
    options: [
      'Excessive electrical heat dissipation inside server data centers under the Second Law of Thermodynamics',
      'Maximizing Shannon statistical uncertainty in cryptographic encryption keys',
      'Restricting moral status strictly to sentient human writers and software programmers',
      'Any unnecessary destruction, corruption, or impoverishment of informational entities (ontological entropy) across an ontocentric world where all structured informational beings hold minimal moral worth',
    ],
    correctIndex: 3,
    correctExplanation:
      'Floridi explicitly warns against confusing his metaphysical *ontological entropy* (impoverishment/annihilation of being within the infosphere) with physical thermodynamics or Shannon bit-compression. His patient-oriented ontocentrism accords minimal prima facie respect to every informational entity (biological, cultural, archival, digital).',
    teachingTakeaway:
      'Floridi’s entropy = *impoverishment/destruction of informational being* (ontological), NOT thermodynamic heat or Shannon noise.',
    distractorAnalysis: {
      0: {
        trapName: 'Thermodynamic Conflation',
        whyTempting: '"Entropy" in physics means thermodynamic disorder and server cooling.',
        refutation: 'Floridi repeatedly clarifies that information-ethical entropy is metaphysical/ontological destruction, not physics.',
      },
      1: {
        trapName: 'Shannon Bit-Theory Mix',
        whyTempting: 'Cryptographers praise high-entropy random keys.',
        refutation: 'Shannon statistical randomness is completely distinct from Floridi’s ontocentric ethical decay.',
      },
      2: {
        trapName: 'Anthropocentric Regression',
        whyTempting: 'Traditional ethics limits moral standing to sentient beings or humans.',
        refutation: 'Floridi’s whole revolution extends minimal moral patienthood beyond anthropocentrism, biocentrism, and ecocentrism to *ontocentrism*.',
      },
    },
  },
  {
    id: 'app-q88',
    number: 88,
    tier: 'Expert',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    topic: 'Global Clinical Trials & Placebo Controls',
    sourceAnchor: 'Marcia Angell (NEJM, 1997); Robert Levine (1999); WMA Declaration of Helsinki',
    stem: 'During the 1990s debate over placebo-controlled vertical-HIV transmission trials in Sub-Saharan Africa, what core conflict divided Marcia Angell from defenders like Robert Levine?',
    options: [
      'Whether informed consent forms should be written in Latin or Greek',
      'Whether pregnant subjects automatically lose clinical competence during labor',
      'Whether researchers may ethically test cheaper regimens against an inert placebo in poor regions where the globally proven standard (ACT 076) is locally unaffordable—or whether double standards violate universal Helsinki ethics',
      'Whether randomized clinical trials can ever demonstrate statistical efficacy without placebo',
    ],
    correctIndex: 2,
    correctExplanation:
      'Angell condemned using placebo arms when ACT 076 was already proven globally effective, equating local economic affordability gaps with exploitative double standards reminiscent of Tuskegee. Levine and pragmatic defenders countered that testing against *locally attainable* care answered urgent local health needs faster when ACT 076 remained financially out of reach.',
    teachingTakeaway:
      'Global standard of care (Angell/Helsinki anti-exploitation) vs. Local attainable baseline (pragmatic local utility—contested unless non-harmful).',
    distractorAnalysis: {
      0: {
        trapName: 'Trivial Linguistic Distractor',
        whyTempting: 'Translation of consent forms is a real research logistics issue.',
        refutation: 'The landmark NEJM dispute centered on standard-of-care placebo arms, not classical languages.',
      },
      1: {
        trapName: 'Competence Fabrication',
        whyTempting: 'Labor pain complicates acute consent.',
        refutation: 'Participants enrolled during prenatal visits; the moral crisis concerned withholding proven antiretroviral prophylaxis in the control arm.',
      },
      3: {
        trapName: 'Statistical Misconception',
        whyTempting: 'Placebo controls simplify trial design statistically.',
        refutation: 'Active-controlled superiority or non-inferiority trials routinely evaluate drugs without inert placebos.',
      },
    },
  },
  {
    id: 'app-q89',
    number: 89,
    tier: 'Expert',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    topic: 'Precedent Autonomy vs. Experiential Interests',
    sourceAnchor: 'Ronald Dworkin, Life’s Dominion (1993), Ch. 8; Rebecca Dresser, "Dworkin on Dementia" (1995)',
    stem: 'In the famous "Margo" dementia dilemma debated between Ronald Dworkin and Rebecca Dresser, why does Dresser challenge enforcing Margo’s earlier advance directive refusing life-saving antibiotics?',
    options: [
      'Dresser denies that advance directives have any legal force for conscious surgical patients',
      'Dresser claims Margo’s family can override her living will solely to avoid nursing-home costs',
      'Dresser holds that physicians always know better than patients under Hippocratic paternalism',
      'Dresser argues Margo’s critical interests before dementia carry less weight than her current *experiential interests*—since the pleasantly content dementia patient may lack psychological continuity with her past writer and is directly harmed now by withholding simple care',
    ],
    correctIndex: 3,
    correctExplanation:
      'Dworkin privileges *precedent autonomy* and *critical interests* (maintaining the coherent narrative of Margo’s whole life). Dresser counters that when severe dementia breaks psychological continuity and the present patient genuinely enjoys listening to music and eating peanut-butter sandwiches, sacrificing her joyful present life to satisfy an earlier cognitively intact self’s disgust at dementia ignores immediate experiential welfare.',
    teachingTakeaway:
      'Dworkin = *Critical Interests* & Precedent Autonomy win; Dresser = Present *Experiential Interests* (plus diminished personal identity continuity) resist sacrificing a happy dementia patient.',
    distractorAnalysis: {
      0: {
        trapName: 'Overbroad Rejection',
        whyTempting: 'Critiquing advance directives looks like rejecting living wills altogether.',
        refutation: 'Dresser specifically targets *severe cognitive discontinuity* where past directives clash starkly with current happy experiential states.',
      },
      1: {
        trapName: 'Financial-Motive Fabrication',
        whyTempting: 'Nursing costs burden families.',
        refutation: 'Neither Dworkin nor Dresser bases the Margo dilemma on nursing-home bills.',
      },
      2: {
        trapName: 'Paternalistic Reduction',
        whyTempting: 'Overriding a written refusal feels paternalistic.',
        refutation: 'Dresser frames her argument around *present patient welfare and changed identity*, not unchecked physician authority.',
      },
    },
  },
  {
    id: 'app-q90',
    number: 90,
    tier: 'Expert',
    subfield: 'Animal Ethics & Moral Status',
    topic: 'Logic of the Larder & Replaceability',
    sourceAnchor: 'Henry Salt (1914); Peter Singer, Practical Ethics (3rd ed.), Ch. 4–5; Derek Parfit, Reasons and Persons (1984)',
    stem: 'How do Tom Regan and Derek Parfit’s "prior-existence" distinction undermine the *Logic of the Larder* (the claim that meat-eating benefits farm animals because otherwise they would never exist)?',
    options: [
      'Before an animal is conceived, there is no actual waiting subject harmed by non-existence; once an animal exists, it holds a direct right/interest against being killed—and total-utility replacement improperly treats sentient individuals as mere vessels',
      'Farm animals inevitably lead miserable lives with zero net pleasure even on idyllic organic pastures',
      'Total utilitarianism actually forbids bringing any new sentient creatures into existence under all circumstances',
      'Conscious non-human mammals lack any preference to continue living from one moment to the next',
    ],
    correctIndex: 0,
    correctExplanation:
      'The Logic of the Larder treats *non-existent* future pigs as if they get cheated out of life unless we eat bacon—and treats *living* pigs as replaceable containers of pleasure. Under Regan’s rights and Parfit’s person-affecting/prior-existence insights, failing to create a happy being harms nobody, whereas killing an existing subject-of-a-life wrongs that actual being.',
    teachingTakeaway:
      'Don’t confuse *preventing a non-existent being’s creation* (harms no one) with *killing an actual existing animal* (harms a living subject).',
    distractorAnalysis: {
      1: {
        trapName: 'Empirical Escape Hatch',
        whyTempting: 'Factory farming *is* overwhelmingly miserable.',
        refutation: 'The philosophical Logic of the Larder puzzle deliberately stipulates *genuinely happy* pasture lives to test the conceptual flaw in replaceability itself.',
      },
      2: {
        trapName: 'Total-Utilitarian Inversion',
        whyTempting: 'Anti-natalism opposes creating lives.',
        refutation: 'Classical *total* utilitarianism actually creates the Repugnant Conclusion by *encouraging* creating merely positive replaceable lives—which is the problem Singer must constrain.',
      },
      3: {
        trapName: 'Singerian Narrowing Confusion',
        whyTempting: 'Singer famously distinguished self-conscious future-oriented beings from non-self-conscious beings.',
        refutation: 'For mammals (pigs, cows), even Singer grants future preferences—and Regan/Parfit refute replaceability regardless.',
      },
    },
  },
  {
    id: 'app-q91',
    number: 91,
    tier: 'Expert',
    subfield: 'Animal Ethics & Moral Status',
    topic: 'Wild Animal Suffering & Predation',
    sourceAnchor: 'Mark Sagoff (1984); Jeff McMahan, "The Meat Eaters" (2010); Oscar Horta (2017); Donaldson & Kymlicka (2011)',
    stem: 'Why does the issue of *wild animal suffering* (r-selected starvation, disease, and predation) create a deep theoretical fault line between strict sentientist consequentialists (like Oscar Horta) and holistic environmental ethicists or Zoopolis theorists?',
    options: [
      'Sentientists deny wild animals feel pain outside captivity, whereas holists insist predators feel moral guilt',
      'Holists endorse torturing wild herbivores for scientific education, whereas sentientists reject vaccines',
      'Zoopolis classifies wolves as domesticated citizens owed vegan kibble rations',
      'Strict sentientists view vast natural suffering in wild ecosystems as an urgent moral evil warranting safe intervention, whereas ecocentric holists prize natural predation as ecologically vital and Zoopolis respects wild communities’ sovereign autonomy',
    ],
    correctIndex: 3,
    correctExplanation:
      'Because most wild animals reproduce by spawning thousands of offspring that starve or get eaten young, Horta argues wild suffering exceeds human farming—and McMahan asks whether safely phasing out predation would be good. Holists (Leopold/Callicott/Sagoff) counter that predation sustains biotic equilibrium, while Zoopolis respects wild communities’ territorial sovereignty while allowing non-imperial disaster/vaccination aid.',
    teachingTakeaway:
      'Wild predation divides the three camps cleanly: Sentientism = minimize suffering everywhere; Holism = preserve trophic processes; Zoopolis = non-invasive wild sovereignty.',
    distractorAnalysis: {
      0: {
        trapName: 'Inverted Premise',
        whyTempting: 'Misattributes views about sentience and predator agency.',
        refutation: 'Sentientists emphasize wild pain is *vast*; predators aren’t moral agents experiencing guilt.',
      },
      1: {
        trapName: 'Caricature Distortion',
        whyTempting: 'Exaggerates both sides unreasonably.',
        refutation: 'Neither holists endorse gratuitous torture nor sentientists reject wildlife vaccination (many explicitly advocate safe vaccination!).',
      },
      2: {
        trapName: 'Zoopolis Misclassification',
        whyTempting: 'McMahan playfully explored sci-fi carnivore modification.',
        refutation: 'Donaldson & Kymlicka explicitly classify wild animals as *sovereigns*, opposing domestic engineering of wilderness food webs.',
      },
    },
  },
  {
    id: 'app-q92',
    number: 92,
    tier: 'Expert',
    subfield: 'Environmental & Climate Ethics',
    topic: 'Climate Economics & Pure Time Discounting',
    sourceAnchor: 'John Broome, Climate Matters (2012), Ch. 8; Nicholas Stern (2007); William Nordhaus (2008)',
    stem: 'In climate-justice debates over the Ramsey social discount rate ($r = \\delta + \\eta g$), why do John Broome and Nicholas Stern insist $\\delta$ (pure time preference) must sit near zero, against William Nordhaus’s higher market-calibrated rates?',
    options: [
      'Because Stern and Broome claim future generations will inevitably be poorer than 19th-century peasants',
      'Because Broome holds market interest rates legally bind the United Nations Security Council',
      'Because while $\\eta g$ ethically reflects diminishing marginal utility of extra *commodities* if future descendants are richer, a high $\\delta$ discounts future people’s *well-being itself* solely because they live later—violating moral impartiality across time',
      'Because economic growth models mathematically forbid setting $\\eta g$ above zero',
    ],
    correctIndex: 2,
    correctExplanation:
      'Broome and Stern distinguish *commodity* discounting (an extra $100 buys less additional happiness for a richer grandchild—captured by $\\eta g$) from *well-being* discounting ($\\delta$). Treating a child’s blindness or death in 2120 as intrinsically worth far less than the same suffering today merely because of calendar distance is temporal bias, not impartiality.',
    teachingTakeaway:
      'Never confuse $\\eta g$ (richer future people get less boost per extra dollar) with $\\delta$ (biasing against future people’s well-being for living later).',
    distractorAnalysis: {
      0: {
        trapName: 'Growth Assumption Reversal',
        whyTempting: 'Climate disasters threaten future growth.',
        refutation: 'Stern actually assumes substantial baseline positive economic growth ($g > 0$); his dispute with Nordhaus centers specifically on pure time preference ($\\delta$).',
      },
      1: {
        trapName: 'Legal-Authority Fabrication',
        whyTempting: 'Economic models affect UN negotiations.',
        refutation: 'Broome’s argument is strictly ethical-axiological, not about UN legal jurisdiction.',
      },
      3: {
        trapName: 'Formula Confusion',
        whyTempting: 'Ramsey equations can confuse readers.',
        refutation: 'Both Stern and Nordhaus keep $\\eta g > 0$ under positive growth; the ethical flashpoint is pure time preference $\\delta$.',
      },
    },
  },
  {
    id: 'app-q93',
    number: 93,
    tier: 'Expert',
    subfield: 'Environmental & Climate Ethics',
    topic: 'Individual Emissions as Injustice',
    sourceAnchor: 'John Broome, Climate Matters (2012), Ch. 4–5; Henry Shue (1993); Walter Sinnott-Armstrong (2005)',
    stem: 'How does John Broome refute Walter Sinnott-Armstrong’s skeptical claim that an individual’s Sunday joyride causes no detectable climate harm and therefore violates no personal moral duty?',
    options: [
      'By denying that CO2 stays in the atmosphere longer than twenty-four hours',
      'By arguing that each person’s lifetime greenhouse emissions impose real *expected* statistical harm (months of lost healthy life aggregated globally), making uncompensated luxury emissions a violation of *negative duties of justice* rather than mere optional charity',
      'By claiming individual drivers bear no responsibility unless governments pass criminal carbon bans first',
      'By adopting Henry Shue’s thesis that *all* human emissions—even subsistence cooking—are morally evil',
    ],
    correctIndex: 1,
    correctExplanation:
      'Sinnott-Armstrong argued one lone joyride makes no perceptible difference to storms, failing individual harm principles. Broome counters using expected-value ethics: cumulative emissions inflict real statistical harm across billions, meaning personal emissions impose tiny probable harms adding up to substantial expected harm—and harming others violates *justice* (requiring mitigation or truly effective offsetting).',
    teachingTakeaway:
      'Broome shifts personal climate ethics from *goodness/charity* ("help the planet") to *justice* ("don’t inflict uncompensated expected harm via luxury emissions").',
    distractorAnalysis: {
      0: {
        trapName: 'Empirical Inversion',
        whyTempting: 'Atmospheric residence time matters in climate science.',
        refutation: 'CO2 persists for centuries—which reinforces, rather than refutes, Broome’s cumulative harm thesis.',
      },
      2: {
        trapName: 'Sinnott-Armstrong Assimilation',
        whyTempting: 'Sinnott-Armstrong argues individuals only owe *political action*, not curbing driving.',
        refutation: 'This option restates Sinnott-Armstrong’s own thesis rather than Broome’s *refutation* of it.',
      },
      3: {
        trapName: 'Shue Misreading',
        whyTempting: 'Henry Shue authored a classic climate justice paper.',
        refutation: 'Shue (1993) famously *defends* poor peoples’ *subsistence* emissions against global caps targeting rich nations’ *luxury* emissions.',
      },
    },
  },
  {
    id: 'app-q94',
    number: 94,
    tier: 'Expert',
    subfield: 'General Jurisprudence & Legal Authority',
    topic: 'Raz’s Service Conception & Exclusionary Reasons',
    sourceAnchor: 'Joseph Raz, Practical Reason and Norms (1975) & The Morality of Freedom (1986), Ch. 2–3',
    stem: 'According to Joseph Raz’s Service Conception of practical authority, how do authoritative legal directives guide a rational subject’s reasoning?',
    options: [
      'They operate as *protected reasons*—combining a first-order reason to perform the directed act with a second-order *exclusionary reason* not to act on conflicting private cost-benefit calculations—justified when compliance better aligns the subject with background right reason (Normal Justification Thesis)',
      'They merely add one weak probabilistic weight onto the subject’s private utilitarian scale alongside convenience',
      'They coerce compliance strictly through bodily terror, bypassing practical rationality entirely',
      'They guarantee that every democratically enacted statute is morally infallible regardless of content',
    ],
    correctIndex: 0,
    correctExplanation:
      'If law were merely an extra tip on the balance of first-order reasons, subjects would still have to weigh all merits on every single occasion—defeating coordination and expertise. Raz’s Pre-emption Thesis models authoritative directives as exclusionary reasons replacing private balancing whenever the Normal Justification Thesis holds.',
    teachingTakeaway:
      'Protected Reason = First-Order Reason to Act + Second-Order Exclusionary Reason to refrain from re-weighing background reasons.',
    distractorAnalysis: {
      1: {
        trapName: 'First-Order Balancing Fallacy',
        whyTempting: 'Practical deliberation usually weighs competing pros and cons.',
        refutation: 'Raz coined "exclusionary reason" precisely to prove authority *pre-empts* ordinary first-order balancing rather than joining it as one extra weight.',
      },
      2: {
        trapName: 'Austinian Sanction Regression',
        whyTempting: 'Law uses enforcement sanctions.',
        refutation: 'Like Hart, Raz sharply separates genuine practical authority from brute coercion.',
      },
      3: {
        trapName: 'Infallibility Trap',
        whyTempting: 'Normal justification requires outperforming solo judgment.',
        refutation: 'Raz emphasizes authorities are fallible and piecemeal: an authority satisfies NJT if subjects conform *better* on balance, never infallibly.',
      },
    },
  },
  {
    id: 'app-q95',
    number: 95,
    tier: 'Expert',
    subfield: 'General Jurisprudence & Legal Authority',
    topic: 'Exclusive Positivism vs. Constitutional Moral Clauses',
    sourceAnchor: 'Joseph Raz, Ethics in the Public Domain (1994), Ch. 10; Jules Coleman, The Practice of Principle (2001)',
    stem: 'How does Joseph Raz’s Exclusive Legal Positivism explain constitutional clauses referencing moral concepts (such as bans on "cruel and unusual punishment" or guarantees of "due fairness") without conceding Inclusive Positivism?',
    options: [
      'He claims constitutional courts silently apply Dworkinian Judge Hercules interpretivism outside positivism',
      'He denies that constitutional clauses referencing moral terms exist in modern democracies',
      'He treats such clauses as moral validity criteria already incorporated into the Rule of Recognition by official convention',
      'He classifies them as *directed legislative/judicial powers* instructing courts to draw upon *extra-legal* moral reasoning to *create* new determinate legal rules going forward, keeping existing law source-based',
    ],
    correctIndex: 3,
    correctExplanation:
      'Inclusive positivists (Coleman, Hart’s Postscript) see moral clauses as proof that a Rule of Recognition can make morality a legal validity test. Raz replies via his Authority Argument: because unmediated moral criteria cannot pre-empt moral disputes, moral constitutional standards do not determine *pre-existing* legal validity—they empower judges to make discretionary new law grounded in moral standards.',
    teachingTakeaway:
      'Inclusive Positivism: moral clause = already inside law’s validity test; Raz’s Exclusive Positivism: moral clause = *directed power* telling judges to create law using outside morality.',
    distractorAnalysis: {
      0: {
        trapName: 'Dworkin Surrender Myth',
        whyTempting: 'Both Raz and Dworkin criticize Inclusive Positivism.',
        refutation: 'Raz remains the leading Exclusive Positivist, rejecting Dworkin’s one-right-answer interpretivism.',
      },
      1: {
        trapName: 'Empirical Denial',
        whyTempting: 'Sources Thesis sounds exclusively statutory.',
        refutation: 'Raz explicitly analyzes real-world constitutional bills of rights in *Ethics in the Public Domain*.',
      },
      2: {
        trapName: 'Inclusive-Positivism Definition',
        whyTempting: 'Accurately describes Coleman and the later Hart.',
        refutation: 'That is the exact *Inclusive* positivist view that Raz’s Exclusive Sources Thesis refutes.',
      },
    },
  },
  {
    id: 'app-q96',
    number: 96,
    tier: 'Expert',
    subfield: 'Punishment, Criminal & Tort Justice',
    topic: 'Resultant Moral Luck in Criminal Law',
    sourceAnchor: 'Thomas Nagel, "Moral Luck" (1979); Sanford Kadish (1994); R.A. Duff (1996)',
    stem: 'In criminal-law theory, what puzzle does "resultant moral luck" pose regarding two assassins who fire identical lethal shots with identical intent—when Assassin A’s shot kills while Assassin B’s shot hits a passing pigeon?',
    options: [
      'Whether strict-liability traffic tickets violate constitutional due process',
      'Whether witnesses can accurately testify regarding ballistics angles in jury trials',
      'Whether punishing completed murder far more harshly than an identically executed attempt violates the Control Principle (which ties culpability solely to factors within the agent’s control), or whether outcome responsibility justifies harsher penalties',
      'Whether attempted crimes lack both *actus reus* and *mens rea* entirely',
    ],
    correctIndex: 2,
    correctExplanation:
      'Because the passing pigeon lay totally outside both shooters’ control, Kantian control theorists (Kadish, Ashworth, Alexander & Ferzan) argue completed and failed attempts should receive equal punishment. Outcome-responsibility defenders (Duff, Moore, Honoré) reply that our agency genuinely enters the world through what we succeed in doing—justifying distinct public condemnation.',
    teachingTakeaway:
      'Identical *mens rea* + identical trigger pull + luck-dependent bullet path = Resultant Moral Luck.',
    distractorAnalysis: {
      0: {
        trapName: 'Wrong Criminal Doctrine',
        whyTempting: 'Strict liability also removes standard control over fault.',
        refutation: 'Strict liability omits *mens rea* altogether, whereas the pigeon-deflection case holds *mens rea* identically murderous.',
      },
      1: {
        trapName: 'Evidentiary Distractor',
        whyTempting: 'Attempt trials debate intent evidence.',
        refutation: 'Moral luck assumes full epistemic certainty about identical subjective intent; the dilemma is purely normative.',
      },
      3: {
        trapName: 'Doctrine Error',
        whyTempting: 'Failed attempts lack the fatal harm.',
        refutation: 'Pulling the trigger supplies *actus reus* (substantial step) and intent supplies *mens rea*—only the *result* differs.',
      },
    },
  },
  {
    id: 'app-q97',
    number: 97,
    tier: 'Expert',
    subfield: 'Punishment, Criminal & Tort Justice',
    topic: 'Corrective Justice vs. Economic Deterrence',
    sourceAnchor: 'Jules Coleman, Risks and Wrongs (1992); Ernest Weinrib (1995); Arthur Ripstein, Private Wrongs (2016)',
    stem: 'Why do corrective-justice philosophers like Jules Coleman, Ernest Weinrib, and Arthur Ripstein argue that Economic Analysis of Law (Calabresi, Posner) fails to explain the structural form of private tort litigation?',
    options: [
      'Because economic analysis recommends doubling jury awards purely to punish defendants emotionally',
      'Because framing tort liability solely as forward-looking accident deterrence cannot explain tort law’s *bilateral correlativity*—why *this* specific wrongdoer owes repair directly to *this* specific injured victim rather than paying a deterrent fine to the state',
      'Because corrective justice forbids negligent drivers from ever purchasing liability insurance',
      'Because Posner denied that car accidents impose financial costs on society',
    ],
    correctIndex: 1,
    correctExplanation:
      'Under economic deterrence, plaintiffs act mainly as private bounty hunters incentivized to sue careless actors, and damages needn’t track the victim’s loss or match the specific causal link once optimal care incentives are achieved. Corrective justice accounts for the unified relational structure tying plaintiff’s violated right directly to defendant’s duty of repair.',
    teachingTakeaway:
      'Tort’s A-versus-B structure (causation + victim-specific compensation) matches *bilateral corrective justice*, not detached systemic deterrence.',
    distractorAnalysis: {
      0: {
        trapName: 'Retributive-Tort Mix',
        whyTempting: 'Punitive damages exist in rare tort cases.',
        refutation: 'Law-and-economics optimizes efficient deterrence cost-minimization, not emotional retribution.',
      },
      2: {
        trapName: 'Insurance-Ban Myth',
        whyTempting: 'Direct personal payment sounds incompatible with pooled insurance.',
        refutation: 'Coleman explicitly explains how third-party liability insurance and no-fault schemes coexist with or displace corrective duties without erasing tort’s corrective rationale.',
      },
      3: {
        trapName: 'Caricature of Posner',
        whyTempting: 'Posner focuses on wealth maximization.',
        refutation: 'Calabresi and Posner analyze minimizing the total social cost of accidents precisely because accidents impose severe economic costs.',
      },
    },
  },
  {
    id: 'app-q98',
    number: 98,
    tier: 'Expert',
    subfield: 'Just War Theory & Intervention',
    topic: 'McMahan’s Revisionist Liability & Two-Level Distinction',
    sourceAnchor: 'Jeff McMahan, Killing in War (2009), Ch. 1, 3 & 5',
    stem: 'While Jeff McMahan rejects Walzer’s Moral Equality of Combatants at the level of *deep morality*, why does he nonetheless endorse maintaining symmetrical rights and protections in international *laws* of war?',
    options: [
      'Because deep morality holds unjust combatants morally liable for posing unjust threats (even when coerced or misled into blameless *excuse*), yet pragmatic international law lacks neutral wartime courts to verify *ad bellum* justice and needs symmetric combatant rules to deter punitive slaughter upon surrender',
      'Because McMahan concedes Walzer was right that conscripted aggressors possess genuine moral rights to kill just defenders',
      'Because international law strictly requires executing all surrendering soldiers from aggressive states',
      'Because McMahan grounds deep morality in absolute pacifism forbidding even self-defense',
    ],
    correctIndex: 0,
    correctExplanation:
      'Wait—check precision: McMahan holds unjust combatants *are* morally liable (so they *lack* moral equality), yet sincere misled conscripts may be morally *excused* from blame—and because both sides always believe their war is just, symmetric *legal* rules (granting POW immunity regardless of *ad bellum* side) prevent escalating brutality and summary execution.',
    teachingTakeaway:
      'Wait carefully on McMahan’s two levels: Deep Morality = Asymmetric Liability (unjust fighters act impermissibly); Pragmatic International Law = Symmetric POW/combatant equality to prevent total war.',
    distractorAnalysis: {
      1: {
        trapName: 'Walzerian Capitulation',
        whyTempting: 'Endorsing symmetric *laws* looks like endorsing Walzer’s symmetric *morality*.',
        refutation: 'McMahan emphatically rejects moral equality throughout *Killing in War*; law diverges from deep morality for institutional pragmatism.',
      },
      2: {
        trapName: 'Punitivist Reversal',
        whyTempting: 'Treating unjust fighters as wrongdoers might suggest war-crimes trials for every foot soldier.',
        refutation: 'McMahan opposes prosecuting ordinary unjust combatants under international law precisely to preserve compliance and mercy.',
      },
      3: {
        trapName: 'Pacifism Misattribution',
        whyTempting: 'McMahan sharply restricts morally justified wars.',
        refutation: 'McMahan’s entire liability model is built directly on *permissible* interpersonal and collective self-defense against unjust threats.',
      },
    },
  },
  {
    id: 'app-q99',
    number: 99,
    tier: 'Expert',
    subfield: 'Business, Engineering, Information & Research Ethics',
    topic: 'Heath’s Market Failures Approach vs. Friedman',
    sourceAnchor: 'Joseph Heath, Morality, Competition, and the Firm (2014); Milton Friedman (1970)',
    stem: 'How does Joseph Heath’s *Market Failures Approach* expose an internal contradiction in defenders of Milton Friedman who claim firms may legally exploit unpriced pollution loopholes or hidden consumer fine print?',
    options: [
      'By proving corporate charters require firms to redistribute 50% of revenues to global poverty NGOs',
      'By replacing competitive market pricing with central state production quotas',
      'By showing adversarial profit-seeking is morally justified *only* because markets under ideal conditions yield Pareto efficiency—so profiting by exploiting market failures (externalities, asymmetries, monopoly) sabotages the sole rationale authorizing competitive business',
      'By arguing Milton Friedman’s essay explicitly encouraged corporate executives to commit accounting fraud',
    ],
    correctIndex: 2,
    correctExplanation:
      'Friedmanite defenders invoke invisible-hand efficiency to justify prioritizing profit over direct benevolence. Heath turns that exact efficiency argument into an adversarial ethics guardrail: whenever firms profit from *failures* of the market mechanism (dumping unpriced toxins, deceiving boundedly rational buyers, rigging monopolies), profit diverges from efficiency and breaks institutional trust.',
    teachingTakeaway:
      'Heath outflanks Friedman on efficiency grounds: competitive markets justify profit *only* where markets don’t fail—never profit from externalities or asymmetry.',
    distractorAnalysis: {
      0: {
        trapName: 'Philanthropic CSR Conflation',
        whyTempting: 'Business ethics is commonly equated with corporate charity donations.',
        refutation: 'Heath *critiques* philanthropic CSR rhetoric as unfocused and anchors duties in market-failure non-exploitation.',
      },
      1: {
        trapName: 'Socialist Caricature',
        whyTempting: 'Critics of profit maximization often advocate command economies.',
        refutation: 'Heath defends regulated competitive markets and tough price rivalry inside clean rules.',
      },
      3: {
        trapName: 'Friedman Fraud Strawman',
        whyTempting: 'Friedman sounds hyper-permissive on profit.',
        refutation: 'Friedman explicitly prohibited "deception or fraud"; Heath goes *beyond* Friedman by condemning *legal* exploitation of externalities and loopholes.',
      },
    },
  },
  {
    id: 'app-q100',
    number: 100,
    tier: 'Expert',
    subfield: 'Business, Engineering, Information & Research Ethics',
    topic: 'Authorship, QRPs & Conflicts of Interest',
    sourceAnchor: 'David B. Resnik, The Ethics of Science (1998); ICMJE Authorship Criteria',
    stem: 'Why do ICMJE research-integrity guidelines simultaneously condemn honorary ("gift") authorship and pharmaceutical "ghost" authorship—and how do Questionable Research Practices (QRPs) like p-hacking complicate enforcement?',
    options: [
      'Honorary authorship rewards silent donors legally, whereas p-hacking constitutes formal Fabrication under OSTP statutes',
      'Gift authorship inflates senior credit without accountability while ghostwriting conceals sponsor conflicts of interest behind respected names—and QRPs like p-hacking and HARKing sit in gray zones outside formal FFP while severely warping scientific reproducibility',
      'ICMJE guidelines require listing every lab janitor as co-author while permitting sponsor writers to omit statistical failures',
      'Financial conflicts of interest automatically prove deliberate data falsification unless researchers hold zero outside consulting',
    ],
    correctIndex: 1,
    correctExplanation:
      'ICMJE requires every listed author to contribute substantially to design/analysis, draft/revise critically, approve the final text, and take public accountability—eliminating both undeserved "gift" prestige and concealed "ghost" industry spin. Meanwhile, QRPs (p-hacking, HARKing, selective reporting) evade bright-line FFP rules while eroding epistemic reliability.',
    teachingTakeaway:
      'ICMJE Authorship = real work + real accountability (no gifts, no ghosts); QRPs hurt science deeply even when falling short of overt FFP.',
    distractorAnalysis: {
      0: {
        trapName: 'Statutory Boundary Error',
        whyTempting: 'P-hacking distorts statistical findings.',
        refutation: 'While p-hacking damages truth, OSTP FFP historically differentiates overt data fabrication/falsification from ambiguous analytical QRPs—and gift authorship violates ICMJE.',
      },
      2: {
        trapName: 'Absurd Over-Inclusion',
        whyTempting: 'Acknowledgment sections thank technical support.',
        refutation: 'Technical or administrative assistance earns *acknowledgment*, not ICMJE co-authorship.',
      },
      3: {
        trapName: 'COI Moral-Guilt Conflation',
        whyTempting: 'Conflicts of interest create genuine public skepticism.',
        refutation: 'A COI is an *objective structural risk* of bias requiring transparency and independent management—not automatic proof of intentional fraud.',
      },
    },
  },
  // ==================== SET III (Q101-Q150): 10B, 13I, 14A, 13E ====================
  {
    id: 'app-q101',
    number: 101,
    tier: 'Basic',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    topic: 'Therapeutic Privilege Limits',
    sourceAnchor: 'Beauchamp & Childress, Principles of Biomedical Ethics (8th ed.), Ch. 4 & 8',
    stem: 'In informed-consent bioethics, what is the narrow scope of "therapeutic privilege," and why do Beauchamp and Childress treat it with acute suspicion?',
    options: [
      'It grants attending surgeons blanket authority to omit disclosing any surgical complication below 20% probability',
      'It allows physicians to falsify laboratory findings whenever family members prefer comforting lies',
      'It permits withholding medical information only when sound clinical judgment shows disclosure itself would directly cause severe, immediate psychological or physical harm—yet risks collapsing into unjustified paternalism',
      'It immunizes clinical researchers from obtaining Nuremberg Code consent during emergency pandemic trials',
    ],
    correctIndex: 2,
    correctExplanation:
      'Therapeutic privilege is a strictly bounded exception permitting non-disclosure only where truthful communication itself poses direct, serious medical harm (not mere distress or fear the patient might refuse beneficial care).',
    teachingTakeaway:
      'Therapeutic privilege does NOT justify silence just because truth might upset a patient or prompt treatment refusal.',
    distractorAnalysis: {
      0: {
        trapName: 'Materiality Threshold Fabrication',
        whyTempting: 'Low-probability risks sometimes fall outside routine disclosure.',
        refutation: 'Materiality depends on risk severity and patient significance (e.g., 1% paralysis risk must be disclosed), not a 20% therapeutic privilege cutoff.',
      },
      1: {
        trapName: 'Active Deception Error',
        whyTempting: 'Family requests to shield elders from bad news occur frequently.',
        refutation: 'Therapeutic privilege never authorizes lying or fabricating false lab values; veracity strongly constrains deception.',
      },
      3: {
        trapName: 'Research Exception Swap',
        whyTempting: 'Emergency resuscitation trials use narrow deferred-consent waivers.',
        refutation: 'Emergency research waivers apply to unconscious trauma subjects, not competent patients under therapeutic privilege.',
      },
    },
  },
  {
    id: 'app-q102',
    number: 102,
    tier: 'Basic',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    topic: 'Substituted Judgment vs. Best Interests',
    sourceAnchor: 'Buchanan & Brock, Deciding for Others (1989), Ch. 2',
    stem: 'What fundamental question separates the *Substituted Judgment* standard from the *Best Interests* standard in surrogate medical decision-making?',
    options: [
      'Substituted Judgment asks what this specific incapacitated patient would decide if competent based on their values; Best Interests asks what course maximizes objective medical welfare for an anonymous reasonable person',
      'Substituted Judgment enforces hospital budget limits, whereas Best Interests honors written living wills',
      'Substituted Judgment applies solely to newborn infants, whereas Best Interests applies exclusively to competent elders',
      'Substituted Judgment grants the attending nurse unilateral decision authority over family proxies',
    ],
    correctIndex: 0,
    correctExplanation:
      'Substituted judgment exercises fidelity to the patient’s *particular subjective values* when reconstructible; best interests becomes the fallback when the patient never held or communicated relevant preferences (e.g., infants or lifelong profoundly incapacitated adults).',
    teachingTakeaway:
      'Substituted Judgment = *subjective value reconstruction*; Best Interests = *objective welfare fallback* (when wishes are unknown/never existed).',
    distractorAnalysis: {
      1: {
        trapName: 'Criteria Swap',
        whyTempting: 'Written living wills and objective standards both belong to surrogate care.',
        refutation: 'Living wills (advance directives) sit *above* substituted judgment, and neither prioritizes hospital budgets.',
      },
      2: {
        trapName: 'Population Inversion',
        whyTempting: 'Age groups are decisive in choosing surrogate standards.',
        refutation: 'Newborn infants *never* had prior values, so they *must* be governed by Best Interests—the exact opposite of this option.',
      },
      3: {
        trapName: 'Institutional Authority Error',
        whyTempting: 'Clinicians advise surrogates intimately.',
        refutation: 'Surrogate decision standards guide designated family/legal proxies, not unilateral nursing overrides.',
      },
    },
  },
  {
    id: 'app-q103',
    number: 103,
    tier: 'Basic',
    subfield: 'Animal Ethics & Moral Status',
    topic: 'Sentientism vs. Contractarianism',
    sourceAnchor: 'Peter Singer, Animal Liberation (1975); Martha Nussbaum, Frontiers of Justice (2006)',
    stem: 'Why do both utilitarian sentientists (Singer) and capabilities theorists (Nussbaum) criticize social-contract theories of justice regarding nonhuman animals?',
    options: [
      'Because contractarians insist nonhuman animals must run for democratic political office',
      'Because social-contract models grant domestic pets higher priority than impoverished human citizens',
      'Because contractarians rely exclusively on evolutionary biology rather than moral reasoning',
      'Because social-contract theories base obligations of justice on reciprocal bargaining among rough equals—leaving animals (and severely disabled humans) outside direct justice as mere recipients of charity',
    ],
    correctIndex: 3,
    correctExplanation:
      'Whether in Hobbesian mutual advantage or Rawlsian justice-as-fairness among mutually reciprocating moral persons, contract theories exclude beings who cannot negotiate or reciprocate duties—a structural flaw attacked by Singer, Regan, and Nussbaum alike.',
    teachingTakeaway:
      'If justice requires *mutual bargaining power*, vulnerable beings who cannot bargain back get locked outside justice.',
    distractorAnalysis: {
      0: {
        trapName: 'Absurd Literalism',
        whyTempting: 'Political animal rights sound novel.',
        refutation: 'Contractarians exclude animals from contracting rather than pushing them into office.',
      },
      1: {
        trapName: 'Priority Inversion',
        whyTempting: 'Critics accuse animal ethicists of neglecting poor humans.',
        refutation: 'Contractarianism historically excludes *both* animals and certain vulnerable humans from equal reciprocity, never prioritizing pets over humans.',
      },
      2: {
        trapName: 'Methodology Confusion',
        whyTempting: 'Evolutionary cooperation models resemble mutual advantage.',
        refutation: 'Rawls and Scanlon use idealized normative choice situations, not crude biological determinism.',
      },
    },
  },
  {
    id: 'app-q104',
    number: 104,
    tier: 'Basic',
    subfield: 'Environmental & Climate Ethics',
    topic: 'Shue on Subsistence vs. Luxury Emissions',
    sourceAnchor: 'Henry Shue, "Subsistence Emissions and Luxury Emissions" (Law & Policy, 1993)',
    stem: 'What ethical principle does Henry Shue establish by distinguishing "subsistence emissions" from "luxury emissions" in international climate negotiations?',
    options: [
      'Poor agrarian countries must halt basic cooking and heating immediately before wealthy nations cut recreational travel',
      'Survival-essential emissions enabling basic human necessities hold strict moral priority over affluent luxury emissions when allocating shrinking global carbon budgets',
      'All carbon emissions carry identical moral weight per ton regardless of whether they heat a slum clinic or fuel a private jet',
      'Only industrial factories emit greenhouse gases morally relevant to climate treaties',
    ],
    correctIndex: 1,
    correctExplanation:
      'Shue argues not all tons of carbon are morally equal: demanding poor populations sacrifice minimal survival energy ("subsistence emissions") so affluent consumers keep optional high-carbon lifestyles ("luxury emissions") violates basic fairness.',
    teachingTakeaway:
      'One ton of survival cooking ≠ one ton of private-jet leisure: Shue grounds differentiated climate budgets in basic human rights.',
    distractorAnalysis: {
      0: {
        trapName: 'Burden Inversion',
        whyTempting: 'Developing countries produce rising aggregate emissions.',
        refutation: 'Shue explicitly shields subsistence development from immediate equal-percentage caps.',
      },
      2: {
        trapName: 'Atmospheric Equivalence Confusion',
        whyTempting: 'Physically, every CO2 molecule traps identical heat in the atmosphere.',
        refutation: 'Atmospheric *physical* equivalence does not entail *normative* moral equivalence.',
      },
      3: {
        trapName: 'Sector Exclusion Trap',
        whyTempting: 'Industrial regulation targets smokestacks.',
        refutation: 'Shue evaluates household luxury consumption and agricultural survival equally on normative grounds.',
      },
    },
  },
  {
    id: 'app-q105',
    number: 105,
    tier: 'Basic',
    subfield: 'General Jurisprudence & Legal Authority',
    topic: 'Raz’s Sources Thesis',
    sourceAnchor: 'Joseph Raz, The Authority of Law (1979), Ch. 3',
    stem: 'What does Joseph Raz’s *Sources Thesis* assert about how the existence and content of a valid law are identified?',
    options: [
      'Law is valid only when its moral content aligns with utilitarian welfare maximization',
      'Law’s content depends necessarily on judges consulting Dworkin’s Judge Hercules moral narrative',
      'Valid law derives ultimately from Thomistic natural reasonableness shared by citizens',
      'What the law is and what it contains can always be determined exclusively by reference to social facts (legislation, precedent, custom) without recourse to moral argument',
    ],
    correctIndex: 3,
    correctExplanation:
      'Raz’s Sources Thesis defines Exclusive (Hard) Legal Positivism: moral merit never serves as a condition of legal validity, because law can mediate moral disputes as an authority only if subjects can identify its directives purely via source-based social facts.',
    teachingTakeaway:
      'Sources Thesis = identify what the law *is* purely from social pedigree facts, zero moral debate required.',
    distractorAnalysis: {
      0: {
        trapName: 'Utilitarian Reduction',
        whyTempting: 'Bentham and Austin combined utilitarianism with positivism.',
        refutation: 'Utilitarian *reform* of law differs completely from Raz’s source-based *validity test*.',
      },
      1: {
        trapName: 'Dworkin Interpretivism',
        whyTempting: 'Hercules interprets institutional practice.',
        refutation: 'Raz’s Sources Thesis is the direct *antithesis* of Dworkin’s moralized Law as Integrity.',
      },
      2: {
        trapName: 'Natural-Law Transplant',
        whyTempting: 'Finnis grounds practical law in natural reasonableness.',
        refutation: 'Exclusive positivism rejects natural law’s claim that moral reasonableness determines legal validity.',
      },
    },
  },
  {
    id: 'app-q106',
    number: 106,
    tier: 'Basic',
    subfield: 'General Jurisprudence & Legal Authority',
    topic: 'Harm Principle vs. Soft Paternalism',
    sourceAnchor: 'J.S. Mill, On Liberty (1859), Ch. 1 & 5; Joel Feinberg, Harm to Self (1986)',
    stem: 'Using J.S. Mill’s famous broken-bridge example, what distinguishes justified *soft paternalism* from illegitimate *hard paternalism*?',
    options: [
      'Hard paternalism stops only children, whereas soft paternalism uses imprisonment for every risky hobby',
      'Soft paternalism intervenes solely to verify whether an agent’s self-endangering choice is genuinely informed and voluntary (e.g., stopping someone unaware the bridge is unsafe), whereas hard paternalism overrides fully informed voluntary self-harm',
      'Soft paternalism enforces religious orthodoxy in private homes to preserve communal cohesion',
      'Hard paternalism applies solely to commercial contracts while soft paternalism applies solely to traffic laws',
    ],
    correctIndex: 1,
    correctExplanation:
      'Mill permits forcibly pulling someone back from an unsafe bridge *only* to warn them—because they presumably do not wish to fall in ignorance. Once fully informed and uncoerced, overriding their voluntary choice for their own good becomes hard paternalism.',
    teachingTakeaway:
      'Soft paternalism protects *voluntariness* (checking knowledge/freedom); Hard paternalism overrides fully voluntary self-risk.',
    distractorAnalysis: {
      0: {
        trapName: 'Severity Inversion',
        whyTempting: '"Hard" sounds harsher legally.',
        refutation: 'The soft/hard line tracks whether the restricted act is *non-voluntary/uninformed* (soft) or *fully voluntary/informed* (hard), not penalty size.',
      },
      2: {
        trapName: 'Legal Moralism Mix',
        whyTempting: 'Devlin defends enforcing shared morals.',
        refutation: 'Enforcing community morals is *legal moralism*, distinct from paternalism aimed at the actor’s own welfare.',
      },
      3: {
        trapName: 'Domain Fabrication',
        whyTempting: 'Seatbelt rules are classic soft/modest paternalism discussions.',
        refutation: 'Both concepts apply generally across autonomy-limiting laws, not contract-vs-traffic splits.',
      },
    },
  },
  {
    id: 'app-q107',
    number: 107,
    tier: 'Basic',
    subfield: 'Punishment, Criminal & Tort Justice',
    topic: 'Actus Reus, Mens Rea & Strict Liability',
    sourceAnchor: 'H.L.A. Hart, Punishment and Responsibility (1968), Ch. 6',
    stem: 'In criminal law doctrine, what two core elements must standardly concur for criminal guilt, and how does "strict liability" depart from that rule?',
    options: [
      'Voluntary wrongful act (*actus reus*) and culpable mental state (*mens rea*, such as intent or recklessness); strict liability dispenses with proving *mens rea* for the offense',
      'Tort compensation and administrative penalty; strict liability requires proving malicious premeditation',
      'Written confession and victim forgiveness; strict liability applies solely to murder trials',
      'Statutory promulgation and appellate review; strict liability eliminates *actus reus* requirements',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ordinary criminal liability demands *actus reus* (prohibited conduct) plus *mens rea* (guilty mind). Strict liability removes the *mens rea* requirement—found mostly in regulatory health/traffic offenses rather than serious stigmatizing crimes.',
    teachingTakeaway:
      'Crime = Actus Reus (act) + Mens Rea (faulty mind); Strict Liability = Actus Reus WITHOUT Mens Rea.',
    distractorAnalysis: {
      1: {
        trapName: 'Culpability Inflation',
        whyTempting: '"Strict" sounds like strictest intent standard.',
        refutation: 'Strict liability *lowers* the prosecutorial burden by dropping *mens rea*, rather than requiring premeditation.',
      },
      2: {
        trapName: 'Confession & Felony Mix',
        whyTempting: 'Murder requires high culpability.',
        refutation: 'Murder almost universally requires malice/intent (*mens rea*), never strict liability.',
      },
      3: {
        trapName: 'Element Swap',
        whyTempting: 'Swaps *actus reus* for *mens rea*.',
        refutation: 'Strict liability still requires proving the defendant committed the prohibited physical act (*actus reus*).',
      },
    },
  },
  {
    id: 'app-q108',
    number: 108,
    tier: 'Basic',
    subfield: 'Just War Theory & Intervention',
    topic: 'Jus in Bello Discrimination & Proportionality',
    sourceAnchor: 'Michael Walzer, Just and Unjust Wars (1977), Ch. 9',
    stem: 'Which pair summarizes the two central constraints governing conduct inside armed conflict (*jus in bello*)?',
    options: [
      'Legitimate sovereign authority and macro-political last resort',
      'Unconditional total-war annihilation and winner-takes-all reparations',
      'Discrimination (noncombatant immunity separating combatants from civilians) and tactical proportionality (avoiding excessive collateral civilian harm relative to concrete military advantage)',
      'Asymmetric surrender terms and secret preventive cyberstrikes',
    ],
    correctIndex: 2,
    correctExplanation:
      '*Jus in bello* regulates *how* war is fought via Discrimination (never intentionally targeting civilians) and Proportionality (forbidding attacks whose foreseen incidental civilian harm is excessive compared to the direct military objective).',
    teachingTakeaway:
      'In Bello’s Twin Pillars: Discrimination (WHO may be targeted) + Proportionality (HOW MUCH collateral risk is tolerable).',
    distractorAnalysis: {
      0: {
        trapName: 'Jus ad Bellum Swap',
        whyTempting: 'Legitimate authority and last resort are genuine Just War criteria.',
        refutation: 'Those belong to *jus ad bellum* (deciding to go to war), not battlefield *jus in bello*.',
      },
      1: {
        trapName: 'Realist Total War',
        whyTempting: 'Sherman famously argued "war is hell."',
        refutation: 'Just War Theory rejects *Kriegsraison* ("war overrides morality") explicitly.',
      },
      3: {
        trapName: 'Mixed Irrelevance',
        whyTempting: 'Touches adjacent military terms.',
        refutation: 'Surrender terms fall under *jus post bellum*, and secrecy violates discrimination accountability.',
      },
    },
  },
  {
    id: 'app-q109',
    number: 109,
    tier: 'Basic',
    subfield: 'Business, Engineering, Information & Research Ethics',
    topic: 'Friedman’s Actual Constraints on Profit',
    sourceAnchor: 'Milton Friedman, "The Social Responsibility of Business Is to Increase Its Profits" (NYT Magazine, 1970)',
    stem: 'Even while rejecting corporate philanthropy as an unauthorized tax on shareholders, what explicit side-constraints does Milton Friedman place on profit maximization?',
    options: [
      'Executives may engage in covert bribery and false labeling provided shareholders earn higher dividends',
      'Executives must pursue profits only through open and free competition without deception or fraud, while conforming to both law and ethical custom',
      'Executives must distribute 25% of net income equally across non-shareholder community charities',
      'Executives bear zero legal or moral duties toward contractual honesty with suppliers',
    ],
    correctIndex: 1,
    correctExplanation:
      'Friedman explicitly qualifies his thesis twice: managers must play within "the rules of the game" (no deception, no fraud) and conform to "the basic rules of the society, both those embodied in law and those embodied in ethical custom."',
    teachingTakeaway:
      'Never strawman Friedman as endorsing illegal fraud: he explicitly builds law, ethical custom, and non-deception into shareholder agency.',
    distractorAnalysis: {
      0: {
        trapName: 'Caricature Misreading',
        whyTempting: 'Friedman’s provocative title leads critics to assume "anything goes for profit."',
        refutation: 'Friedman literally quotes *Capitalism and Freedom* prohibiting "deception or fraud."',
      },
      2: {
        trapName: 'Stakeholder-Charity Mix',
        whyTempting: 'Reflects modern CSR targets.',
        refutation: 'Friedman argues mandatory executive charity taxes shareholders without democratic consent.',
      },
      3: {
        trapName: 'Contractual Absurdity',
        whyTempting: 'Anti-business rhetoric equates markets with lawlessness.',
        refutation: 'Market agency depends entirely on honoring voluntary contractual commitments.',
      },
    },
  },
  {
    id: 'app-q110',
    number: 110,
    tier: 'Basic',
    subfield: 'Business, Engineering, Information & Research Ethics',
    topic: 'Engineering as Social Experimentation',
    sourceAnchor: 'Mike W. Martin & Roland Schinzinger, Ethics in Engineering (4th ed., 2005), Ch. 3',
    stem: 'Why do Mike Martin and Roland Schinzinger model modern engineering projects as "social experiments" rather than routine execution of fixed rules?',
    options: [
      'Because engineers deliberately test random catastrophic collapse on commuters without design safety factors',
      'Because software and structural engineering lack any mathematical physics or testing standards',
      'Because engineering students prefer sociological surveys over thermodynamics',
      'Because novel designs interact unpredictably with real environments and human users under uncertainty—requiring conscientious monitoring, risk transparency, and accountability analogous to human-subjects ethics',
    ],
    correctIndex: 3,
    correctExplanation:
      'Even meticulous calculations cannot predict every interaction in real-world bridges, medical implants, or aircraft. Viewing deployment as an ongoing social experiment shifts engineers from blind corporate compliance toward active surveillance, safety margins, and respect for public informed consent.',
    teachingTakeaway:
      'Deployment ≠ finished certainty: novel scale turns users into subjects inside an ongoing live experiment requiring vigilance and honesty.',
    distractorAnalysis: {
      0: {
        trapName: 'Recklessness Caricature',
        whyTempting: '"Experimenting on the public" sounds sinister.',
        refutation: 'Martin and Schinzinger *condemn* reckless exposure; the experimental metaphor demands heightened *precaution* and moral autonomy.',
      },
      1: {
        trapName: 'Anti-Scientific Overstatement',
        whyTempting: 'Highlighting uncertainty sounds skeptical of engineering science.',
        refutation: 'Uncertainty persists precisely at the frontier of scaling proven equations into complex real environments.',
      },
      2: {
        trapName: 'Disciplinary Pun',
        whyTempting: 'Plays on the word "social."',
        refutation: '"Social" means affecting *society as experimental subjects*, not sociological polling.',
      },
    },
  },
  {
    id: 'app-q111',
    number: 111,
    tier: 'Intermediate',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    topic: 'Warren’s Five Personhood Criteria',
    sourceAnchor: 'Mary Anne Warren, "On the Moral and Legal Status of Abortion" (The Monist, 1973)',
    stem: 'Which list correctly captures the five traits Mary Anne Warren identifies as central to *moral personhood* (in contrast to mere genetic membership in *Homo sapiens*)?',
    options: [
      'Fertilization, implantation, heartbeat, chromosomal uniqueness, and birth certificate',
      'Consciousness, reasoning, self-motivated activity, capacity to communicate, and presence of self-concepts/self-awareness',
      'Pain sensitivity, biological metabolism, ability to reproduce, sleep cycles, and DNA',
      'Legal citizenship, voting age, language fluency, wealth ownership, and rational autonomy',
    ],
    correctIndex: 1,
    correctExplanation:
      'Warren draws a sharp divide between *genetic humanity* (species DNA) and *moral humanity/personhood* (a cluster of five psychological/cognitive capacities: consciousness, reasoning, self-motivated activity, communication, and self-awareness)—concluding fetuses lack moral personhood.',
    teachingTakeaway:
      'Warren’s Five Traits of Moral Personhood: Consciousness, Reasoning, Self-Motivated Activity, Communication, Self-Concept.',
    distractorAnalysis: {
      0: {
        trapName: 'Biological-Humanity Conflation',
        whyTempting: 'Embryological milestones dominate abortion biology debates.',
        refutation: 'Warren explicitly distinguishes *genetic* human markers from *moral* personhood.',
      },
      2: {
        trapName: 'Sentience/Organism Checklist',
        whyTempting: 'Lists genuine biological criteria.',
        refutation: 'Metabolism and DNA belong to biological organisms, not Warren’s cognitive personhood cluster.',
      },
      3: {
        trapName: 'Civic-Status Distractor',
        whyTempting: 'Legal personhood is often confused with moral personhood.',
        refutation: 'Voting age and citizenship are institutional conventions irrelevant to Warren’s moral-personhood criteria.',
      },
    },
  },
  {
    id: 'app-q112',
    number: 112,
    tier: 'Intermediate',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    topic: 'Sliding-Scale Decision Capacity',
    sourceAnchor: 'Allen E. Buchanan & Dan W. Brock, Deciding for Others (1989), Ch. 1',
    stem: 'According to Buchanan and Brock’s "sliding-scale" (process/risk-relative) account of decision-making competence, how does the threshold for clinical capacity behave?',
    options: [
      'Competence is an all-or-nothing lifelong trait: once diagnosed with mild dementia, a patient loses authority over every preference',
      'Capacity rises automatically whenever a patient agrees with the doctor and drops only when they refuse',
      'Capacity depends solely on achieving an above-average score on general IQ testing',
      'Competence is task-specific and risk-relative: higher stakes (e.g., refusing high-benefit, low-risk life-saving surgery) demand higher cognitive understanding/appreciation than trivial choices',
    ],
    correctIndex: 3,
    correctExplanation:
      'Buchanan and Brock treat decision-making capacity as *decision-relative* rather than global, and calibrate the required threshold of understanding and appreciation to the expected balance of benefits and harms of the choice at hand.',
    teachingTakeaway:
      'Capacity is *task-specific* and *risk-scaled*: choosing dinner requires low comprehension; refusing low-risk life-saving care demands clear understanding.',
    distractorAnalysis: {
      0: {
        trapName: 'Global-Incompetence Fallacy',
        whyTempting: 'Legal guardianship sometimes declares broad incompetence.',
        refutation: 'Clinical bioethics rejects all-or-nothing global labels: a mildly impaired patient may still choose palliative comfort or appoint a trusted proxy.',
      },
      1: {
        trapName: 'Asymmetric-Refusal Abuse',
        whyTempting: 'Clinicians frequently question capacity only when patients decline treatment.',
        refutation: 'Buchanan and Brock warn that *risk-relativity* turns on stakes (high-harm choices require careful verification), not merely disagreeing with the doctor.',
      },
      2: {
        trapName: 'Abstract-IQ Error',
        whyTempting: 'Reasoning correlates broadly with cognition.',
        refutation: 'Capacity tests concrete grasp of *this* clinical choice, risks, and values—not abstract puzzle IQ.',
      },
    },
  },
  {
    id: 'app-q113',
    number: 113,
    tier: 'Intermediate',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    topic: 'Therapy vs. Enhancement & Healthspan',
    sourceAnchor: 'Norman Daniels (2000); Nick Bostrom, "Human Genetic Enhancements" (2003); Michael Sandel (2007)',
    stem: 'How does Nick Bostrom challenge the rigid moral boundary between medical *therapy* (treating disease) and *enhancement* (extending healthy lifespan or cognitive capacities beyond species-typical norms)?',
    options: [
      'He argues preventing cellular aging, frailty, and cognitive vulnerability shares the exact same welfare-protecting rationale as vaccines or preventive medicine, making "species-typical normal functioning" morally arbitrary',
      'He concedes all enhancement violates Kantian dignity and should be outlawed internationally',
      'He argues enhancements only benefit wealthy elites and therefore are inherently unjust by definition',
      'He defines disease strictly as whatever fails religious norms of bodily purity',
    ],
    correctIndex: 0,
    correctExplanation:
      'While Norman Daniels ties healthcare justice to restoring "species-typical normal functioning" (therapy), Bostrom objects that aging, vulnerability to dementia, and limited memory cause real human suffering even when statistically "normal"—making enhancement continuous with preventive therapy.',
    teachingTakeaway:
      'Daniels/Sandel defend the Therapy vs. Enhancement line via species-typical health; Bostrom exposes "normal" aging/frailty as an arbitrary baseline.',
    distractorAnalysis: {
      1: {
        trapName: 'Bioconservative Swap',
        whyTempting: 'Leon Kass and Sandel invoke dignity/giftedness limits.',
        refutation: 'Bostrom is a leading pro-enhancement transhumanist philosopher, not a bioconservative.',
      },
      2: {
        trapName: 'Distributive Determinism',
        whyTempting: 'Access inequality is a major enhancement concern.',
        refutation: 'Bostrom argues unequal access is a *policy distribution* problem solvable by public subsidy, not an inherent flaw in enhancement itself.',
      },
      3: {
        trapName: 'Theological Fabrication',
        whyTempting: 'Some critics invoke religious natural limits.',
        refutation: 'Bostrom writes from secular consequentialist/axiological bioethics.',
      },
    },
  },
  {
    id: 'app-q114',
    number: 114,
    tier: 'Intermediate',
    subfield: 'Animal Ethics & Moral Status',
    topic: 'Zoopolis on Liminal Denizens',
    sourceAnchor: 'Sue Donaldson & Will Kymlicka, Zoopolis (2011), Ch. 7',
    stem: 'In Donaldson and Kymlicka’s *Zoopolis*, what defines "liminal" animals (such as urban pigeons, raccoons, foxes, and squirrels), and what political status are they owed?',
    options: [
      'They are invasive invaders subject to routine lethal extermination to protect human lawns',
      'They are domesticated co-citizens entitled to indoor housing and veterinary registration',
      'They are *denizens*—non-domesticated animals adapting autonomously alongside human settlements, owed secure non-lethal residency and urban design accommodation rather than full citizen integration or forced expulsion',
      'They are wild sovereigns living completely apart from human infrastructure',
    ],
    correctIndex: 2,
    correctExplanation:
      'Urban wildlife neither depend on human households like dogs (co-citizens) nor inhabit untouched wilderness like caribou (wild sovereigns). Calling them *denizens* (like permanent non-citizen human residents) secures anti-stigma, habitat accommodation (wildlife overpasses, bird-safe glass), and non-lethal coexistence.',
    teachingTakeaway:
      'Urban pigeons, squirrels, and coyotes aren’t alien invaders or pets—Zoopolis protects them as *liminal denizens*.',
    distractorAnalysis: {
      0: {
        trapName: 'Pest-Management Default',
        whyTempting: 'Cities routinely label urban wildlife "pests."',
        refutation: 'Zoopolis explicitly attacks "pest" eradication mentality as xenophobic injustice toward co-resident animals.',
      },
      1: {
        trapName: 'Domestic Assimilation',
        whyTempting: 'Urban animals live close to humans.',
        refutation: 'Liminal animals avoid human authority and prefer independence, lacking co-citizenship reciprocity.',
      },
      3: {
        trapName: 'Wilderness Myth',
        whyTempting: 'Squirrels and raccoons are technically "wild" species.',
        refutation: 'Donaldson and Kymlicka specifically critique the domestic/wild binary for erasing millions of urban-adapted liminal animals.',
      },
    },
  },
  {
    id: 'app-q115',
    number: 115,
    tier: 'Intermediate',
    subfield: 'Animal Ethics & Moral Status',
    topic: 'Korsgaard: Moral Agents vs. Fellow Creatures',
    sourceAnchor: 'Christine M. Korsgaard, Fellow Creatures (2018), Ch. 6 & 8',
    stem: 'How does Christine Korsgaard respond to the objection that nonhuman animals cannot be ends-in-themselves because they lack the Kantian rational capacity to understand or reciprocate moral duties?',
    options: [
      'She concedes animals are mere property unless trained to pass basic conditional logic tasks',
      'She distinguishes *moral agents* (active citizens who legislate and obey moral law) from *moral patients / passive citizens* (fellow creatures whose tethered natural good rational legislators must respect as an end)',
      'She claims rational human infants lack moral standing until age seven as well',
      'She abandons Kantian practical reason entirely in favor of Benthamite hedonism',
    ],
    correctIndex: 1,
    correctExplanation:
      'Just as political republics include passive citizens (infants, cognitively impaired persons) protected *by* laws drafted exclusively by active voters, the Kantian Kingdom of Ends includes sentient animals as *passive citizens* whose natural good rational legislators cannot consistently devalue.',
    teachingTakeaway:
      'Being bound by moral duties (Moral Agent) ≠ being protected by moral duties (Fellow Creature / Passive Citizen).',
    distractorAnalysis: {
      0: {
        trapName: 'Orthodox Kantian Concession',
        whyTempting: 'Historical Kant linked ends-in-themselves to rational reciprocity.',
        refutation: 'Korsgaard explicitly overturns that link, proving animals are ends-in-themselves without requiring moral agency.',
      },
      2: {
        trapName: 'Infant Exclusion Error',
        whyTempting: 'Infants share non-agency with animals.',
        refutation: 'Korsgaard uses the protection of human infants precisely to illustrate *passive* citizenship in the Kingdom of Ends.',
      },
      3: {
        trapName: 'Benthamite Swap',
        whyTempting: 'Sentience plays a major role in Korsgaard.',
        refutation: 'Korsgaard remains staunchly *anti-utilitarian* and Kantian constructivist throughout.',
      },
    },
  },
  {
    id: 'app-q116',
    number: 116,
    tier: 'Intermediate',
    subfield: 'Environmental & Climate Ethics',
    topic: 'Bookchin’s Social Ecology',
    sourceAnchor: 'Murray Bookchin, The Ecology of Freedom (1982) & "Social Ecology versus Deep Ecology" (1987)',
    stem: 'What causal claim lies at the heart of Murray Bookchin’s *Social Ecology* regarding the origin of ecological crisis?',
    options: [
      'Ecological crisis arises strictly from biological overpopulation among impoverished Global South nations',
      'Human technological tool-use inherently violates sacred wilderness essence regardless of economic organization',
      'Industrial markets naturally self-correct all pollution once property rights are privatized globally',
      'The very idea of dominating nature originated historically from *human domination of other humans* (gerontocracy, patriarchy, class, and state hierarchies)—so ecological liberation requires dismantling intra-human hierarchy',
    ],
    correctIndex: 3,
    correctExplanation:
      'Bookchin argues "second nature" (human society) distorted its relation to "first nature" only when hierarchical elites first dominated elders, women, slaves, and workers—projecting hierarchical mastery onto the biosphere. Thus, decentralized libertarian-municipalist democracy replaces both capitalism and state coercion.',
    teachingTakeaway:
      'Bookchin’s thesis: Social hierarchy came *before* ecological domination; heal nature by dismantling oppressive social hierarchies.',
    distractorAnalysis: {
      0: {
        trapName: 'Neo-Malthusian Target',
        whyTempting: 'Population rhetoric dominated 1980s environmentalism.',
        refutation: 'Bookchin fiercely attacked neo-Malthusian population blame as reactionary eco-mysticism.',
      },
      1: {
        trapName: 'Primitivist Misreading',
        whyTempting: 'Radical ecology often sounds anti-technology.',
        refutation: 'Bookchin explicitly opposed anti-technological primitivism, advocating democratic liberatory eco-technologies.',
      },
      2: {
        trapName: 'Free-Market Environmentalism',
        whyTempting: 'Decentralization sometimes sounds pro-market.',
        refutation: 'Bookchin was a staunch anti-capitalist eco-anarchist and communal municipalist.',
      },
    },
  },
  {
    id: 'app-q117',
    number: 117,
    tier: 'Intermediate',
    subfield: 'Environmental & Climate Ethics',
    topic: 'Guha’s Environmentalism of the Poor',
    sourceAnchor: 'Ramachandra Guha, "Radical American Environmentalism and Wilderness Preservation" (1989)',
    stem: 'How does Ramachandra Guha contrast the "environmentalism of the poor" (exemplified by movements like Chipko in India) with Western preservationist Deep Ecology?',
    options: [
      'Whereas Western wilderness preservation splits humans from "untouched" nature (often evicting forest dwellers), the environmentalism of the poor intertwines ecological sustainability directly with peasant livelihood security and critiques First World overconsumption',
      'Whereas Deep Ecology protects rainforests, the environmentalism of the poor endorses strip-mining habitats for short-term industrial wages',
      'Guha argues Western deep ecology focuses too heavily on North American corporate consumption and ignores rural Third World birth rates',
      'Guha defends fenced game reserves managed strictly for foreign luxury ecotourists',
    ],
    correctIndex: 0,
    correctExplanation:
      'Guha shows that movements like Chipko ("tree-huggers" defending Himalayan forests against commercial logging contractors) demonstrate profound ecological care rooted in *agrarian survival and justice*—challenging both Western anthropocentrism and Western anti-human wilderness romanticism.',
    teachingTakeaway:
      'Environmentalism of the poor = defending forests *with* subsistence communities rather than evicting peasants for tourist wilderness parks.',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Conservation Fabrication',
        whyTempting: 'Critiquing wilderness reserves can sound anti-green.',
        refutation: 'Chipko villagers literally halted commercial deforestation where industrial contractors wanted clear-cutting.',
      },
      2: {
        trapName: 'Inversion of Guha’s Critique',
        whyTempting: 'Uses Guha’s exact vocabulary backwards.',
        refutation: 'Guha argued the exact *opposite*: deep ecology obsessively blamed Third World population while neglecting First World overconsumption and militarism.',
      },
      3: {
        trapName: 'Fortress-Conservation Endorsement',
        whyTempting: 'Project Tiger models operate like this.',
        refutation: 'Guha explicitly targeted luxury tourist parks like Project Tiger for displacing indigenous poor.',
      },
    },
  },
  {
    id: 'app-q118',
    number: 118,
    tier: 'Intermediate',
    subfield: 'General Jurisprudence & Legal Authority',
    topic: 'Legal Realism: Llewellyn vs. Frank',
    sourceAnchor: 'Karl Llewellyn, The Bramble Bush (1930) & "Some Realism About Realism" (1931); Jerome Frank, Courts on Trial (1949)',
    stem: 'Within American Legal Realism, what distinguishes Karl Llewellyn’s *rule-skepticism* from Jerome Frank’s deeper *fact-skepticism*?',
    options: [
      'Llewellyn believed trial juries are always 100% objective, whereas Frank adopted Dworkin’s Judge Hercules',
      'Frank argued written statutes determine appellate rulings mechanically without judicial choice',
      'Llewellyn doubted that abstract "paper rules" uniquely dictate *appellate* decisions (given rival interpretive canons and commercial "situation-sense"), whereas Frank argued even stable rules fail predictably because *trial-level fact-finding* is irreducibly subjective and uncertain',
      'Llewellyn rejected empirical sociology of courts, whereas Frank defended Kelsen’s Pure Theory',
    ],
    correctIndex: 2,
    correctExplanation:
      'Frank classified earlier Realists like Llewellyn as mere "rule-skeptics" focused on appellate uncertainty while trusting lower-court facts. Frank’s *fact-skepticism* argued that witnesses’ faulty memory, bias, and trial judges’ reactions make lower-court factual verdicts radically unpredictable—rendering rule certainty illusory.',
    teachingTakeaway:
      'Rule-skepticism (Llewellyn) = paper rules don’t dictate appellate law alone; Fact-skepticism (Frank) = trial witnesses and juries make *facts* unpredictable too.',
    distractorAnalysis: {
      0: {
        trapName: 'Anachronistic Attribution',
        whyTempting: 'Links appellate theories carelessly.',
        refutation: 'Frank wrote decades before Dworkin, and distrusted juries fiercely.',
      },
      1: {
        trapName: 'Formalist Reversal',
        whyTempting: 'Applies mechanical jurisprudence to a Realist.',
        refutation: 'Both Llewellyn and Frank fiercely attacked classical Langdellian legal formalism.',
      },
      3: {
        trapName: 'Tradition Mismatch',
        whyTempting: 'Sociology and Kelsen are key jurisprudential coordinates.',
        refutation: 'Llewellyn championed sociological jurisprudence (the Cheyenne Way, UCC commercial usage), and Frank was an anti-formalist psychologist-jurist, never a Kelsenite.',
      },
    },
  },
  {
    id: 'app-q119',
    number: 119,
    tier: 'Intermediate',
    subfield: 'General Jurisprudence & Legal Authority',
    topic: 'Finnis’s Basic Human Goods & Hume’s Law',
    sourceAnchor: 'John Finnis, Natural Law and Natural Rights (1980), Ch. 2–4',
    stem: 'How does John Finnis’s "New Natural Law" avoid committing Hume’s naturalistic fallacy (illegitimately inferring moral "ought" from biological "is")?',
    options: [
      'By conceding moral values are arbitrary subjective emotions with zero objective basis',
      'By holding that seven basic human goods (life, knowledge, play, aesthetic experience, sociability/friendship, practical reasonableness, religion) are grasped *directly* as self-evident underived first principles of practical reason, not deduced from biological observations',
      'By deriving natural law solely from evolutionary fitness statistics in primate genetics',
      'By adopting Hart’s Rule of Recognition as the ultimate moral axiom',
    ],
    correctIndex: 1,
    correctExplanation:
      'Drawing on Germain Grisez’s reading of Aquinas *ST* I-II Q.94 a.2, Finnis agrees fully with Hume that you cannot deduce an "ought" purely from factual "is" premises about human nature. Instead, *practical* reason starts immediately with self-evident intelligible goods (like knowledge and friendship), requiring no biological deduction.',
    teachingTakeaway:
      'Finnis *accepts* Hume’s Is/Ought gap and sidesteps it: basic human goods are primary underived axioms of *practical* reason, not inferred from factual biology.',
    distractorAnalysis: {
      0: {
        trapName: 'Emotivist Defeat',
        whyTempting: 'Hume himself leaned toward sentimentalist anti-rationalism.',
        refutation: 'Finnis defends strict practical rational objectivity, rejecting emotivism completely.',
      },
      2: {
        trapName: 'Evolutionary Naturalism',
        whyTempting: '"Natural" evokes evolutionary biology.',
        refutation: 'Finnis specifically warns against trying to squeeze ethical duties out of biological or evolutionary facts.',
      },
      3: {
        trapName: 'Positivist Collapse',
        whyTempting: 'Finnis respects Hart’s conceptual analysis.',
        refutation: 'Finnis insists positivist official social rules cannot supply ultimate moral reasonableness.',
      },
    },
  },
  {
    id: 'app-q120',
    number: 120,
    tier: 'Intermediate',
    subfield: 'Punishment, Criminal & Tort Justice',
    topic: 'Feinberg’s Expressive Function of Punishment',
    sourceAnchor: 'Joel Feinberg, "The Expressive Function of Punishment" (The Monist, 1965)',
    stem: 'According to Joel Feinberg, what distinguishes genuine *punishment* (like criminal imprisonment) from a mere administrative *penalty* (like a parking ticket or business license surcharge)?',
    options: [
      'Punishment carries conventional symbolic *expression of public moral condemnation* and resentment toward a wrongful act, whereas penalties lack moral reprobation and function merely as regulatory price-tags',
      'Penalties always cost more money than criminal restitution orders',
      'Penalties apply exclusively to violent crimes whereas punishments apply solely to tax errors',
      'Punishment imposes physical hard treatment without communicating any societal message',
    ],
    correctIndex: 0,
    correctExplanation:
      'Feinberg points out that two acts—a $100 parking surcharge and a $100 criminal contempt fine—can inflict identical financial hard treatment; what defines *punishment* is the authoritative moral stigma expressing community disapproval, disavowal of the wrong, and symbolic vindication of the broken law.',
    teachingTakeaway:
      'Penalty = regulatory price tag; Punishment = hard treatment + authoritative symbolic *moral condemnation*.',
    distractorAnalysis: {
      1: {
        trapName: 'Financial-Scale Error',
        whyTempting: 'Corporate regulatory fines reach millions.',
        refutation: 'Large civil penalties can dwarf small misdemeanor criminal fines—proving the difference is *moral stigma*, not dollar sum.',
      },
      2: {
        trapName: 'Inverted Scope',
        whyTempting: 'Violent offenses carry the harshest sanctions.',
        refutation: 'Violent crimes carry *punishments* precisely because they trigger acute moral reprobation.',
      },
      3: {
        trapName: 'Mute Coercion Reduction',
        whyTempting: 'Hard treatment is common to both.',
        refutation: 'Feinberg defines punishment specifically via its *expressive/communicative* reprobation over and above brute hard treatment.',
      },
    },
  },
  {
    id: 'app-q121',
    number: 121,
    tier: 'Intermediate',
    subfield: 'Punishment, Criminal & Tort Justice',
    topic: 'Ripstein on Tort Means vs. Mere Adverse Welfare',
    sourceAnchor: 'Arthur Ripstein, Private Wrongs (2016), Ch. 1–3',
    stem: 'In Arthur Ripstein’s Kantian account of tort law (*Private Wrongs*), why is opening a rival bakery across the street that drives your competitor bankrupt *not* a compensable tort, whereas negligently breaking the competitor’s delivery window *is*?',
    options: [
      'Because economic ruin never hurts anyone’s practical well-being',
      'Because Ripstein limits tort compensation exclusively to violent intentional felonies',
      'Because tort law only governs public highways, never commercial storefronts',
      'Because tort law protects each person’s independence over their *own body and property (means)*—competition merely changes the external context of value without using or damaging your means, whereas breaking your window wrongs your property directly',
    ],
    correctIndex: 3,
    correctExplanation:
      'Ripstein constructs private law around equal reciprocal freedom ("nobody is in charge of anyone else’s means"): rival business competition affects how profitable your bakery is, yet does not trespass upon or damage your body or property—whereas negligence damages your actual *means*, grounding corrective repair.',
    teachingTakeaway:
      'Private law guards *your means* (body & property), not guaranteed market value—harm without wronging someone’s means isn’t a tort.',
    distractorAnalysis: {
      0: {
        trapName: 'Welfare Denial',
        whyTempting: 'Saying bankruptcy isn’t a wrong sounds callous.',
        refutation: 'Ripstein readily grants economic loss hurts welfare—his Kantian point is that adverse welfare change without violating *rights to means* is *damnum absque injuria* (loss without legal wrong).',
      },
      1: {
        trapName: 'Negligence Exclusion Error',
        whyTempting: 'Intentional harm looks clearest.',
        refutation: 'Ripstein extensively explains *negligence* (unreasonable risk to others’ means) as central to tort law.',
      },
      2: {
        trapName: 'Domain Fabrication',
        whyTempting: 'Negligence cases often involve cars.',
        refutation: 'Private property and commercial premises sit squarely inside Ripstein’s framework.',
      },
    },
  },
  {
    id: 'app-q122',
    number: 122,
    tier: 'Intermediate',
    subfield: 'Just War Theory & Intervention',
    topic: 'Walzer’s Grounding of Combatant Symmetry',
    sourceAnchor: 'Michael Walzer, Just and Unjust Wars (1977), Ch. 3',
    stem: 'How does Michael Walzer justify granting ordinary soldiers fighting in an *unjust* war symmetrical permissions to target enemy soldiers under the *Moral Equality of Combatants*?',
    options: [
      'He believes state propaganda makes every unjust war objectively morally justified',
      'He denies that aggressive wars violate *jus ad bellum* prohibitions',
      'He argues frontline combatants generally fight under state coercion, patriotic duty, and shared mutual lethal jeopardy—making war an institutional duel among instruments of states rather than personal criminal aggression',
      'He contends that all soldiers permanently surrender human rights upon enlisting, allowing anyone to kill them recreationally',
    ],
    correctIndex: 2,
    correctExplanation:
      'Walzer treats *jus ad bellum* guilt as belonging to political leaders and citizens authorizing war; ordinary soldiers enter combat under conscription/obedience and face immediate mutual threat ("kill or be killed"), establishing symmetrical *jus in bello* rights against enemy combatants while leaving noncombatants inviolable.',
    teachingTakeaway:
      'Walzer’s Moral Equality rests on mutual lethal threat + institutional servitude/coercion—separating soldiers’ battlefield rules from leaders’ *ad bellum* crime.',
    distractorAnalysis: {
      0: {
        trapName: 'Epistemic Relativism Trap',
        whyTempting: 'Soldiers often believe their war is just.',
        refutation: 'Walzer rigorously maintains aggressive wars are objectively unjust—symmetry lives inside *jus in bello*, not *ad bellum*.',
      },
      1: {
        trapName: 'Realist Collapse',
        whyTempting: 'Symmetry can resemble amoral realism.',
        refutation: 'Walzer’s Legalist Paradigm explicitly treats *aggression* as the supreme crime in international morality.',
      },
      3: {
        trapName: 'Moral-Forfeiture Caricature',
        whyTempting: 'Walzer notes combatants waive peacetime immunity toward *opposing soldiers*.',
        refutation: 'Soldiers lose immunity strictly to lawful opposing combatants during active combat—never to murder, torture, or execution as POWs.',
      },
    },
  },
  {
    id: 'app-q123',
    number: 123,
    tier: 'Intermediate',
    subfield: 'Business, Engineering, Information & Research Ethics',
    topic: 'Bowie’s Kantian Capitalism & Meaningful Work',
    sourceAnchor: 'Norman E. Bowie, Business Ethics: A Kantian Perspective (1999), Ch. 2–3',
    stem: 'In Norman Bowie’s Kantian Capitalism, what positive obligation toward employees follows from applying Kant’s Formula of Humanity ("never treat humanity merely as a means, always at the same time as an end") inside the firm?',
    options: [
      'Managers must eliminate all wage differentials and turn firms into pure unpaid volunteer collectives',
      'Managers must avoid coercion and deception AND structure jobs to support *meaningful work*—respecting employee rational autonomy, safe conditions, fair pay, and participatory development',
      'Managers must maximize quarterly share buybacks regardless of factory hazards so long as workers signed initial waivers',
      'Managers must prohibit employees from switching jobs voluntarily',
    ],
    correctIndex: 1,
    correctExplanation:
      'Bowie differentiates negative Kantian constraints (never deceive customers/workers or coerce vulnerable labor) from positive respect for rational human agency: since workers spend waking life inside firms, Kantian firms must promote autonomous, skill-developing *meaningful work* rather than treating employees as disposable cogs.',
    teachingTakeaway:
      'Bowie’s Formula of Humanity in business = Negative bar (no coercion/fraud) + Positive design (meaningful, autonomy-supporting work).',
    distractorAnalysis: {
      0: {
        trapName: 'Egalitarian Overreach',
        whyTempting: 'Kantian respect implies human equality.',
        refutation: 'Bowie defends *Kantian Capitalism*—preserving market firms and differentiated compensation within moral respect boundaries.',
      },
      2: {
        trapName: 'Crude Libertarian Waiver',
        whyTempting: 'Employment contracts appear voluntary.',
        refutation: 'Bowie explicitly rejects treating bare market contracts under economic desperation as excusing degrading or deceptive work conditions.',
      },
      3: {
        trapName: 'Autonomy Inversion',
        whyTempting: 'Loyalty matters in business.',
        refutation: 'Restricting worker exit directly violates Kantian autonomous self-determination.',
      },
    },
  },
  {
    id: 'app-q124',
    number: 124,
    tier: 'Advanced',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    topic: 'Emanuel et al. on Pandemic Triage Principles',
    sourceAnchor: 'Ezekiel J. Emanuel et al., "Fair Allocation of Scarce Medical Resources in the Time of Covid-19" (NEJM, 2020)',
    stem: 'Why does the landmark Emanuel et al. (2020) pandemic triage framework reject "first-come, first-served" ventilator allocation even though it superficially looks impartial?',
    options: [
      'Because "first-come, first-served" favors wealthy, well-connected, or proximately situated patients over sicker urgent arrivals—and fails the overarching pandemic imperatives to maximize lives/life-years saved and prioritize frontline instrumental value',
      'Because Emanuel et al. endorse awarding ICU beds via open financial hospital auctions',
      'Because random lottery selection is inherently biased toward elderly retirees',
      'Because first-come, first-served requires genetic sequencing before emergency intubation',
    ],
    correctIndex: 0,
    correctExplanation:
      'Emanuel et al. expressly reject both "sickest first" (when survival odds are near zero) and "first-come, first-served" (which rewards geographic proximity, privilege, and faster cars while wasting scarce ventilators on patients unlikely to survive—favoring lotteries only as fair tie-breakers among comparable prognoses).',
    teachingTakeaway:
      'First-come, first-served hides privilege and wastes survival chances; fair tie-breaking among equal prognoses uses *random lottery*, never queues.',
    distractorAnalysis: {
      1: {
        trapName: 'Market-Triage Fabrication',
        whyTempting: 'Wealth impacts healthcare access globally.',
        refutation: 'Emanuel et al. explicitly forbid wealth-based allocation.',
      },
      2: {
        trapName: 'Lottery Mischaracterization',
        whyTempting: 'Lotteries treat candidates equally.',
        refutation: 'Emanuel et al. actually *endorse* random selection (lotteries) among comparable prognoses precisely to avoid queue privilege.',
      },
      3: {
        trapName: 'Technical Fabrication',
        whyTempting: 'Mentions emergency logistics.',
        refutation: 'Queues require zero genetic sequencing; their flaw is unfair arbitrary timing and lost lives.',
      },
    },
  },
  {
    id: 'app-q125',
    number: 125,
    tier: 'Advanced',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    topic: 'The Therapeutic Misconception',
    sourceAnchor: 'Paul Appelbaum et al. (1982); Belmont Report (1979); Benjamin Freedman (1987)',
    stem: 'What ethical hazard in human-subjects trials did Paul Appelbaum diagnose as the "therapeutic misconception," and how does it undermine informed consent?',
    options: [
      'Patients incorrectly fear that placebo sugar pills contain addictive toxic chemicals',
      'Investigators accidentally confuse Phase I animal toxicology with Phase III statistical endpoints',
      'Enrolled patient-subjects falsely assume every trial decision (including randomized dosing and protocol tests) is tailored strictly for their *individualized medical benefit*, failing to grasp that trials aim primarily to generate generalizable scientific knowledge',
      'IRBs mistakenly reject beneficial observational surveys out of bureaucratic caution',
    ],
    correctIndex: 2,
    correctExplanation:
      'When sick patients hear their trusted doctor propose a clinical trial, they naturally assume the physician is choosing the best individualized cure for *them*—overlooking randomization, blinding, washout periods, and protocol rigidity designed for scientific knowledge.',
    teachingTakeaway:
      'Therapeutic Misconception = patient assumes "research protocol = personalized medical care," corrupting informed consent.',
    distractorAnalysis: {
      0: {
        trapName: 'Placebo-Toxicity Confusion',
        whyTempting: 'Patients sometimes misunderstand placebos.',
        refutation: 'The misconception is *over-expecting personal clinical benefit* from research design, not fearing inert placebos.',
      },
      1: {
        trapName: 'Investigator Error Swap',
        whyTempting: 'Phase confusions occur in translational medicine.',
        refutation: 'The therapeutic misconception afflicts *research participants’* understanding of clinical trial aims.',
      },
      3: {
        trapName: 'IRB Bureaucracy Trap',
        whyTempting: 'IRB delays frustrate researchers.',
        refutation: 'Unrelated to patients conflating scientific research with individualized clinical therapy.',
      },
    },
  },
  {
    id: 'app-q126',
    number: 126,
    tier: 'Advanced',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    topic: 'Quinn’s Agency Refinement of Double Effect',
    sourceAnchor: 'Philippa Foot (1967); Warren Quinn, "Actions, Intentions, and Consequences: The Doctrine of Double Effect" (1989)',
    stem: 'How does Warren Quinn refine the Doctrine of Double Effect to answer Philippa Foot’s "closeness problem" (e.g., why crushing a stuck fetus’s skull to save a mother feels indistinguishable from intending death)?',
    options: [
      'By dropping intention entirely and adopting pure utilitarian consequence summation',
      'By distinguishing *direct harmful agency* (where the agent intentionally involves the victim in an injurious way precisely so that involvement advances the agent’s goal—as in craniotomy or terror bombing) from *indirect harmful agency* (foreseen collateral side effects not intentionally recruited)',
      'By claiming physicians who feel personal sadness never violate Double Effect even when harvesting organs from healthy donors',
      'By prohibiting palliative sedation whenever respiratory slowing exceeds 1% probability',
    ],
    correctIndex: 1,
    correctExplanation:
      'Foot asked how a craniotomy surgeon could plausibly claim "I only intended shrinking the skull’s diameter, not killing!" Quinn rescues DDE via *direct vs. indirect agency*: deliberately treating another person’s body/involvement as an instrument for your purpose (even if you wish they somehow survived!) counts as direct harmful agency rather than merely foreseen collateral effect.',
    teachingTakeaway:
      'Quinn’s DDE fix: if your plan deliberately recruits *harmful involvement of the victim’s body* to work, wishing they survived doesn’t turn it into a side effect.',
    distractorAnalysis: {
      0: {
        trapName: 'Consequentialist Collapse',
        whyTempting: 'Solving closeness puzzles tempts thinkers toward utilitarianism.',
        refutation: 'Quinn is a staunch non-consequentialist *defending* DDE against consequentialist critique.',
      },
      2: {
        trapName: 'Subjective-Regret Trap',
        whyTempting: 'Regret feels distinct from malice.',
        refutation: 'Organ harvesting involves *direct harmful agency* using the donor’s body as causal means—precisely what Quinn bars regardless of subjective regret.',
      },
      3: {
        trapName: 'Proportion Misstatement',
        whyTempting: 'Risk thresholds matter in palliative care.',
        refutation: 'Palliative sedation remains permissible *indirect* agency even when hastened death is highly likely, given proportionate refractory agony.',
      },
    },
  },
  {
    id: 'app-q127',
    number: 127,
    tier: 'Advanced',
    subfield: 'Animal Ethics & Moral Status',
    topic: 'Singer’s Replaceability Argument Nuance',
    sourceAnchor: 'Peter Singer, Practical Ethics (3rd ed., 2011), Ch. 5',
    stem: 'Why did Peter Singer acknowledge in *Practical Ethics* that the utilitarian "replaceability argument" creates an acute puzzle for non-self-conscious animals—yet *not* for self-conscious persons (human or ape)?',
    options: [
      'Because Singer holds self-conscious persons cannot feel physical pain when slaughtered',
      'Because Singer adopts Regan’s Kantian rights theory exclusively for whales and apes',
      'Because Singer thinks non-self-conscious fish lack interests against painful factory treatment',
      'Because for a self-conscious being with future-oriented preferences, painless death thwarts existing future desires that an equally happy replacement cannot satisfy—whereas a purely momentary being lacks future-directed desires',
    ],
    correctIndex: 3,
    correctExplanation:
      'In *Practical Ethics* Ch. 5, Singer confronts Henry Salt and Leslie Stephen’s replaceability puzzle: under pure classical hedonistic utilitarianism, replacing one happy chicken with another leaves total happiness equal; *preference utilitarianism* blocks replacing self-conscious persons (whose desire to live tomorrow goes unfulfilled), though Singer still relies on non-replacement ecological/practical arguments for poultry and fish.',
    teachingTakeaway:
      'Preference utilitarianism blocks replacing *self-conscious* beings (thwarting future desires) far more cleanly than momentary sentients—the exact gap Regan attacks.',
    distractorAnalysis: {
      0: {
        trapName: 'Pain-Immunity Absurdity',
        whyTempting: 'Self-consciousness marks a moral division.',
        refutation: 'Self-conscious beings obviously feel intense pain; the distinction concerns *painless* killing and replacement.',
      },
      1: {
        trapName: 'Deontological Import',
        whyTempting: 'Protecting apes sounds like Regan.',
        refutation: 'Singer remains a preference/hedonic utilitarian throughout, never adopting Regan’s inherent-value rights.',
      },
      2: {
        trapName: 'Pain-Exclusion Error',
        whyTempting: 'Replaceability tests killing.',
        refutation: 'Singer explicitly states industrial farming causes vast *pain* that condemns it regardless of replaceability puzzles.',
      },
    },
  },
  {
    id: 'app-q128',
    number: 128,
    tier: 'Advanced',
    subfield: 'Animal Ethics & Moral Status',
    topic: 'Nussbaum vs. Singer on Confined Flourishing',
    sourceAnchor: 'Martha C. Nussbaum, Frontiers of Justice (2006), Ch. 6 & Justice for Animals (2022)',
    stem: 'Suppose an intelligent, social chimpanzee is confined alone inside a spotless, painless enclosure with delicious food and mood-stabilizing sedatives so it feels zero physical agony. Why does Martha Nussbaum argue this still constitutes a grave moral *wrong* that pure hedonic utilitarianism struggles to capture?',
    options: [
      'Because depriving the chimpanzee of species-characteristic capabilities (social affiliation, complex foraging, free movement, emotional play) stunts its dignified flourishing even if subjective pain is chemically masked',
      'Because sedated chimpanzees lose sentience and revert to non-living plant status',
      'Because pure utilitarianism prohibits feeding animals comfortable nutritious diets',
      'Because Nussbaum believes animals possess inviolable property titles over jungle land',
    ],
    correctIndex: 0,
    correctExplanation:
      'Just as human justice rejects drugging citizens into passive contentment in tiny rooms, Nussbaum’s Capabilities Approach insists animal flourishing requires *active functioning* across species-specific capabilities (affiliation, play, bodily integrity, control over environment)—not merely feeling tranquil pleasure.',
    teachingTakeaway:
      'Capabilities > Hedonic Tranquility: a painless drugged cage still strips a social animal of its dignified *doing and being*.',
    distractorAnalysis: {
      1: {
        trapName: 'Ontological Shift Absurdity',
        whyTempting: 'Sedatives blunt awareness.',
        refutation: 'The chimp remains an animal subject whose *capabilities* are thwarted—not transformed into a plant.',
      },
      2: {
        trapName: 'Utilitarian Caricature',
        whyTempting: 'Contrasts Nussbaum against Singer.',
        refutation: 'Utilitarianism applauds good nutrition; its weakness lies in valuing *subjective experience* over *objective flourishing* when drugged satisfaction masks captivity.',
      },
      3: {
        trapName: 'Property-Title Fabrication',
        whyTempting: 'Control over environment sounds like property.',
        refutation: 'Nussbaum specifically refers to *habitat protection and territorial liberty*, not human commercial deeds.',
      },
    },
  },
  {
    id: 'app-q129',
    number: 129,
    tier: 'Advanced',
    subfield: 'Environmental & Climate Ethics',
    topic: 'Taylor’s Minimum Wrong & Distributive Justice',
    sourceAnchor: 'Paul W. Taylor, Respect for Nature (1986), Ch. 6',
    stem: 'When genuine basic human interests (e.g., constructing an essential municipal hospital or sustainable agricultural plot) unavoidably collide with wild organism habitats under Paul Taylor’s biocentric ethics, what do his *Minimum Wrong* and *Distributive Justice* rules mandate?',
    options: [
      'Both principles automatically halt every human building project worldwide permanently',
      'They permit destroying entire endangered habitats freely whenever economic GDP rises',
      'Minimum Wrong requires choosing the alternative causing the fewest organism deaths/harms, and Distributive Justice demands leaving equitable wild habitat shares across humans and non-human living communities',
      'They replace all ecological restoration duties with cash compensation to human landowners',
    ],
    correctIndex: 2,
    correctExplanation:
      'Taylor balances vital human needs against biocentric egalitarianism: when non-trivial or basic human interests justify development (or when basic survival choices collide equitably), Minimum Wrong minimizes organismal harm and Distributive Justice shares Earth’s finite habitat space fairly.',
    teachingTakeaway:
      'Taylor’s conflict toolkit: Proportionality (basic > non-basic) + Minimum Wrong (least organismal harm) + Distributive Justice (fair shared habitat).',
    distractorAnalysis: {
      0: {
        trapName: 'Paralysis Misreading',
        whyTempting: 'Equal organismal worth sounds paralyzing.',
        refutation: 'Taylor drafted the five priority principles *specifically* to avoid moral paralysis while checking human excess.',
      },
      1: {
        trapName: 'GDP Override Fallacy',
        whyTempting: 'Cost-benefit models weigh GDP.',
        refutation: 'Non-basic commercial luxuries fail Taylor’s Proportionality test completely.',
      },
      3: {
        trapName: 'Anthropocentric Restitution Mix',
        whyTempting: 'Restitutive Justice is Taylor’s fifth principle.',
        refutation: 'Taylor’s Restitutive Justice targets restoring ecosystems, not compensating human developers.',
      },
    },
  },
  {
    id: 'app-q130',
    number: 130,
    tier: 'Advanced',
    subfield: 'Environmental & Climate Ethics',
    topic: 'Rolston vs. Callicott on Objective Value',
    sourceAnchor: 'Holmes Rolston III, Environmental Ethics (1988); J. Baird Callicott, In Defense of the Land Ethic (1989)',
    stem: 'What core metaethical disagreement divides Holmes Rolston III from J. Baird Callicott regarding the nature of intrinsic value in wild ecosystems?',
    options: [
      'Callicott argues ecosystems are valueless resources for human factories, whereas Rolston limits value strictly to domestic gardens',
      'Rolston treats value as purely linguistic convention invented by English poets, whereas Callicott grounds value in Thomistic natural law',
      'Both thinkers reject evolutionary biology completely as irrelevant to environmental norms',
      'Callicott adopts Humean subjectivism (nature has *inherent* value *only* because evolved human valuers project caring sentiments onto it), whereas Rolston defends *value objectivism* (organisms and ecosystems carry real biological/systemic value prior to human minds)',
    ],
    correctIndex: 3,
    correctExplanation:
      'This is the flagship metaethical debate in environmental philosophy: Callicott insists "no valuer, no value" (intrinsic value is *projected* by human moral sentiments onto nature for its own sake), whereas Rolston counters that DNA-directed life, pain avoidance, and ecological creativity realize objective value independently of any human observer.',
    teachingTakeaway:
      'Callicott = "Value is *anthropogenic* (human valuers project it) yet *non-anthropocentric* (aimed at nature)"; Rolston = "Value is *objective* in nature before humans arrive."',
    distractorAnalysis: {
      0: {
        trapName: 'Shallow Conservation Distortion',
        whyTempting: 'Subjectivism sounds instrumental.',
        refutation: 'Callicott fiercely defends *non-instrumental* intrinsic value of the biotic community via Humean sympathy.',
      },
      1: {
        trapName: 'Tradition Mismatch',
        whyTempting: 'Mixes poetic and scholastic categories.',
        refutation: 'Callicott is Humean-Darwinian; Rolston is evolutionary-ecological value realist.',
      },
      2: {
        trapName: 'Science-Hostile Fabrication',
        whyTempting: 'Philosophers often distrust reductionism.',
        refutation: 'Both Callicott and Rolston anchor their ethics deeply in Darwinian ecology.',
      },
    },
  },
  {
    id: 'app-q131',
    number: 131,
    tier: 'Advanced',
    subfield: 'General Jurisprudence & Legal Authority',
    topic: 'Radbruch vs. Hart on Nazi Informer Trials',
    sourceAnchor: 'Gustav Radbruch (1946); H.L.A. Hart, "Positivism and the Separation of Law and Morals" (1958)',
    stem: 'In the postwar "Grudge Informer" case debated between Gustav Radbruch and H.L.A. Hart (where a wife denounced her husband under Nazi secret-criticism decrees), how do their diagnoses diverge?',
    options: [
      'Radbruch argues the wife should go free because statutory certainty overrides all cruelty, whereas Hart insists the Nazi statute was automatically void',
      'Radbruch invokes his formula to declare the extreme Nazi statute "statutory lawlessness" (never valid law), whereas Hart argues it is morally and conceptually clearer to recognize the statute *was* valid law yet punish the informer openly via candid retroactive legislation',
      'Both Hart and Radbruch agree Nazi decrees reflected genuine moral integrity',
      'Hart recommends executing the judges while immunizing the informant under natural law',
    ],
    correctIndex: 1,
    correctExplanation:
      'German postwar courts used Radbruch’s Formula to hold that the wife acted illegally because the Nazi terror statute contradicted core justice so intolerably it lacked legal validity. Hart warned against pretending wicked laws weren’t laws at all: better to face the painful dilemma honestly ("this *was* valid law, yet too wicked to shield you, so we enact a narrow retroactive criminal statute").',
    teachingTakeaway:
      'Hart prefers transparent retroactive override of *valid wicked law*; Radbruch prefers declaring intolerably wicked statutes *legally void*.',
    distractorAnalysis: {
      0: {
        trapName: 'Total Position Reversal',
        whyTempting: 'Swaps Hart and Radbruch cleanly.',
        refutation: 'Radbruch invalidated the extreme terror decree; Hart held it remained formally valid positive law.',
      },
      2: {
        trapName: 'Absurd Alignment',
        whyTempting: 'Both struggled over rule-of-law continuity.',
        refutation: 'Both scholars unequivocally condemned the Nazi terror decrees as monstrous.',
      },
      3: {
        trapName: 'Outcome Confabulation',
        whyTempting: 'Fuller actually focused heavily on Nazi courts.',
        refutation: 'Hart criticized only the court’s *conceptual reasoning* (pretending the statute wasn’t law), not letting Nazi crimes go unpunished.',
      },
    },
  },
  {
    id: 'app-q132',
    number: 132,
    tier: 'Advanced',
    subfield: 'General Jurisprudence & Legal Authority',
    topic: 'Raz’s Normal Justification & Dependence Theses',
    sourceAnchor: 'Joseph Raz, The Morality of Freedom (1986), Ch. 3',
    stem: 'In Joseph Raz’s Service Conception of practical authority, how do the *Dependence Thesis* and the *Normal Justification Thesis* (NJT) work together to constrain legitimate lawmaking?',
    options: [
      'Dependence requires directives to reflect background reasons already applying to subjects, and NJT holds authority is normally justified when subjects comply *better* with right reason by following its directives than by acting on their own private judgment',
      'Dependence requires authorities to obey whatever arbitrary whims maximize sovereign prestige regardless of subjects’ well-being',
      'NJT holds subjects should ignore medical or safety regulations whenever personal intuition disagrees',
      'Dependence states authorities need no reasons at all so long as they command overwhelming police power',
    ],
    correctIndex: 0,
    correctExplanation:
      'Authority isn’t master-servant domination in Raz: under Dependence, legitimate directives must be anchored in the background moral/prudential reasons independently applying to subjects; under NJT, obeying earns justification precisely because superior coordination or expertise makes subjects conform better to reason overall.',
    teachingTakeaway:
      'Authority as Service: Dependence (rooted in your background reasons) + Normal Justification (following it serves reason better than going solo).',
    distractorAnalysis: {
      1: {
        trapName: 'Sovereign Whim Inversion',
        whyTempting: 'Austin defined law via uncommanded sovereign commands.',
        refutation: 'Raz’s Service Conception explicitly opposes arbitrary unaccountable sovereign command.',
      },
      2: {
        trapName: 'Anarchic Misreading',
        whyTempting: 'Raz denies an automatic blanket duty to obey all law.',
        refutation: 'Where expertise or coordination genuinely obtains (traffic codes, pharmaceutical testing), NJT *justifies* deferring to authority over solo intuition.',
      },
      3: {
        trapName: 'Coercive Reduction',
        whyTempting: 'Police backing marks state power.',
        refutation: 'Raz rigorously separates legitimate practical authority (normative service) from raw de facto coercion.',
      },
    },
  },
  {
    id: 'app-q133',
    number: 133,
    tier: 'Advanced',
    subfield: 'Punishment, Criminal & Tort Justice',
    topic: 'Duff on Public Wrongs vs. Private Immorality',
    sourceAnchor: 'R.A. Duff, Punishment, Communication, and Community (2001), Ch. 2; Answering for Crime (2007)',
    stem: 'Given R.A. Duff’s communicative theory of punishment as moral dialogue, how does he prevent the criminal law from turning into intrusive Devlinite policing of all private sins?',
    options: [
      'By dropping moral wrongfulness altogether and returning to Benthamite utilitarian deterrence',
      'By prohibiting courts from expressing moral censure of violent crimes',
      'By restricting criminal jurisdiction strictly to *public wrongs*—conduct that violates the defining core values of the political community and for which citizens owe each other public civic accountability, leaving private vices outside state reach',
      'By limiting criminal trials strictly to offenses exceeding $100,000 in financial damage',
    ],
    correctIndex: 2,
    correctExplanation:
      'If punishment communicates moral blame, liberal critics ask why the state shouldn’t punish marital infidelity or petty rudeness. Duff answers with *public wrongs*: criminal law addresses only wrongs violating shared civic standing and public concern, preserving a protected liberal private sphere.',
    teachingTakeaway:
      'Duff’s liberal guardrail: State punishment calls citizens to account strictly for *public wrongs* touching our civic polity, not private sins.',
    distractorAnalysis: {
      0: {
        trapName: 'Utilitarian Retreat',
        whyTempting: 'Bentham limits punishment by utility costs.',
        refutation: 'Duff remains an anti-utilitarian communicative retributivist.',
      },
      1: {
        trapName: 'Censure Erasure',
        whyTempting: 'Restraint sounds non-judgmental.',
        refutation: 'Duff requires robust moral censure for *public wrongs* like assault, theft, and fraud.',
      },
      3: {
        trapName: 'Arbitrary Dollar Threshold',
        whyTempting: 'Distinguishes petty vs. grand crime.',
        refutation: 'Public wrongs turn on *civic relational standing* (assault, violation of basic rights), not arbitrary wealth figures.',
      },
    },
  },
  {
    id: 'app-q134',
    number: 134,
    tier: 'Advanced',
    subfield: 'Punishment, Criminal & Tort Justice',
    topic: 'Critiques of Restorative Justice',
    sourceAnchor: 'Andrew Ashworth, "Responsibilities, Rights and Restorative Justice" (2002); John Braithwaite (2002)',
    stem: 'What two major rule-of-law and fairness critiques do legal theorists like Andrew Ashworth raise against informal *restorative justice* conferences replacing formal criminal sentencing?',
    options: [
      'Restorative justice inevitably executes more defendants and eliminates victim testimony',
      'Allowing victims and local conferences to dictate penalties threatens *proportionality* (producing wildly unequal outcomes for identical crimes) and risks coercing vulnerable victims under hidden power imbalances',
      'Restorative justice completely refuses to hold offenders accountable for property damage',
      'Restorative justice forces offenders to undergo lifelong solitary confinement',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ashworth highlights rule-of-law worries: if two identical assaults end in harsh burden for an unforgiving victim versus a light apology for a forgiving victim, *consistency and proportionality* erode—and feminist critics warn private mediation in intimate partner violence can subtly pressure victims into unsafe reconciliation.',
    teachingTakeaway:
      'Restorative justice strengths (repair & reintegration) face two classic rule-of-law tensions: *disparate proportionality* and *private power asymmetry*.',
    distractorAnalysis: {
      0: {
        trapName: 'Severity Inversion',
        whyTempting: 'Punitive critics think informal groups go rogue.',
        refutation: 'Restorative justice maximizes victim voice and opposes capital punishment.',
      },
      2: {
        trapName: 'Accountability Denial',
        whyTempting: 'Anti-prison looks soft on restitution.',
        refutation: 'Direct material restitution to harmed victims is literally central to restorative agreements.',
      },
      3: {
        trapName: 'Incarceration Misattribution',
        whyTempting: 'Confuses retributive prison with restorative conferences.',
        refutation: 'Restorative justice explicitly seeks alternatives to isolating incarceration.',
      },
    },
  },
  {
    id: 'app-q135',
    number: 135,
    tier: 'Advanced',
    subfield: 'Just War Theory & Intervention',
    topic: 'Orend on Jus Post Bellum',
    sourceAnchor: 'Brian Orend, The Morality of War (2006), Ch. 6; Michael Walzer (1977)',
    stem: 'Which combination accurately reflects Brian Orend’s *jus post bellum* principles governing the moral termination of a just war?',
    options: [
      'Collective punishment of all defeated civilians, permanent economic plunder, and secret annexation',
      'Immediate unilateral withdrawal of all forces leaving collapsed institutions and armed warlords behind',
      'Banning trials of victorious war criminals while executing every defeated conscript',
      'Vindication of violated rights, proportional public peace terms, discrimination separating guilty political leaders from ordinary citizens, and measured socio-political reconstruction',
    ],
    correctIndex: 3,
    correctExplanation:
      'Orend extends Just War Theory beyond surrender: just victors must avoid vengeful Versailles-style impoverishment of ordinary civilians, prosecute culpable leaders fairly (on *all* sides), secure proportional reparations/security guarantees, and help restore viable rights-respecting institutions.',
    teachingTakeaway:
      'Jus Post Bellum balances rights vindication with restraint: punish culpable architects, spare defeated civilians, and rebuild stable peace.',
    distractorAnalysis: {
      0: {
        trapName: 'Carthaginian Peace Trap',
        whyTempting: 'Historical victors often imposed crushing reparations.',
        refutation: 'Orend explicitly condemns punitive collective impoverishment (e.g., Versailles) as seeding future wars.',
      },
      1: {
        trapName: 'Abandonment Error',
        whyTempting: 'Anti-imperialists warn against prolonged occupation.',
        refutation: 'While opposing colonial occupation, *jus post bellum* recognizes bounded reconstructive obligations after regime collapse.',
      },
      2: {
        trapName: 'Victor’s Justice Bias',
        whyTempting: 'Victors rarely prosecute their own personnel.',
        refutation: 'Orend explicitly insists war-crimes accountability applies symmetrically to *both* defeated and victorious forces.',
      },
    },
  },
  {
    id: 'app-q136',
    number: 136,
    tier: 'Advanced',
    subfield: 'Business, Engineering, Information & Research Ethics',
    topic: 'Freeman’s Normative Stakeholder Theory',
    sourceAnchor: 'R. Edward Freeman, Strategic Management: A Stakeholder Approach (1984) & "A Stakeholder Theory of the Modern Corporation" (1998)',
    stem: 'How does R. Edward Freeman’s *normative* Stakeholder Theory differ from merely strategic "enlightened shareholder value" (treating employees well solely because doing so boosts long-term shareholder stock returns)?',
    options: [
      'Normative Stakeholder Theory treats each stakeholder group (employees, suppliers, customers, community, financiers) as holding intrinsic standing whose legitimate interests are ends in themselves—requiring fair balancing even when squeezing one group could raise share price',
      'Normative Stakeholder Theory strips shareholders of any fiduciary protection or dividend return entirely',
      'Enlightened shareholder value bans corporations from obeying environmental or labor statutes',
      'Freeman treats corporate ethics as reducible solely to short-term quarterly stock performance',
    ],
    correctIndex: 0,
    correctExplanation:
      'While *instrumental* stakeholder management uses worker satisfaction strictly as a tool to enrich shareholders, Freeman’s *normative* stakeholder thesis (grounded Kantianly with Evan) insists stakeholders are autonomous partners in value creation whose interests cannot simply be sacrificed whenever exploitation boosts share prices.',
    teachingTakeaway:
      'Instrumental stakeholder care = "Be nice to staff so stock rises"; Normative Stakeholder Theory = "Staff and community interests count directly."',
    distractorAnalysis: {
      1: {
        trapName: 'Shareholder Erasure Myth',
        whyTempting: 'Contrasting shareholders with stakeholders sounds anti-investor.',
        refutation: 'Shareholders remain one vital stakeholder group entitled to fair returns inside Freeman’s model.',
      },
      2: {
        trapName: 'Lawless Caricature',
        whyTempting: 'Critics exaggerate shareholder primacy.',
        refutation: 'Even standard enlightened shareholder value explicitly assumes compliance with law.',
      },
      3: {
        trapName: 'Position Reversal',
        whyTempting: 'Describes myopic shareholderism.',
        refutation: 'Freeman spent four decades challenging pure shareholder maximization.',
      },
    },
  },
  {
    id: 'app-q137',
    number: 137,
    tier: 'Advanced',
    subfield: 'Business, Engineering, Information & Research Ethics',
    topic: 'Managing Financial Conflicts of Interest',
    sourceAnchor: 'David B. Resnik, The Ethics of Science (1998), Ch. 6; Institute of Medicine (2009)',
    stem: 'Why do research-ethics panels warn that mere public *disclosure* of a principal investigator’s equity stake in a drug trial sponsor is often necessary yet *insufficient* to protect scientific integrity?',
    options: [
      'Because financial conflicts exist only when investigators secretly fake raw laboratory measurements',
      'Because disclosure forces scientific journals to suppress positive clinical breakthroughs permanently',
      'Because psychological bias operates subconsciously on study design, p-value choices, and subject safety—so severe COIs require institutional recusal, independent data monitoring, or divestment rather than disclosure alone',
      'Because disclosing conflicts violates patient confidentiality under the Nuremberg Code',
    ],
    correctIndex: 2,
    correctExplanation:
      'Empirical psychology shows that disclosure doesn’t erase subconscious framing bias—and can even create perverse "moral licensing" where disclosed advisers feel freer to give biased counsel. Accordingly, high-stakes human trials require structural separation (independent DSMBs, blinded analysis, recusal, or prohibiting direct equity in trial outcomes).',
    teachingTakeaway:
      'Transparency ≠ Elimination: serious financial COIs distort unconscious judgment and demand *structural safeguards* (recusal/independent oversight), not just footnotes.',
    distractorAnalysis: {
      0: {
        trapName: 'Intentional-Fraud Conflation',
        whyTempting: 'Scandals often combine undisclosed COIs with fraud.',
        refutation: 'A Conflict of Interest exists *before* any misconduct occurs—it is a structural risk condition affecting even well-meaning scientists.',
      },
      1: {
        trapName: 'Suppression Myth',
        whyTempting: 'Disclosed conflicts invite skepticism.',
        refutation: 'Transparency allows readers to scrutinize methods closely; it never bans publishing valid positive findings.',
      },
      3: {
        trapName: 'Privacy Mix',
        whyTempting: 'Patient names are confidential.',
        refutation: 'Investigator financial disclosures protect trial patients without revealing any patient identities.',
      },
    },
  },
  {
    id: 'app-q138',
    number: 138,
    tier: 'Expert',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    topic: 'Fair Benefits vs. Universal Standard of Care',
    sourceAnchor: 'Emanuel, Wendler & Grady (JAMA, 2000); Participants in the 2001 Conference on Ethical Aspects of Research in Developing Countries',
    stem: 'In debates over multinational medical trials in low-income nations, how does the "Fair Benefits" framework challenge the traditional "Reasonable Availability" requirement (that sponsors must guarantee post-trial access to the tested drug)?',
    options: [
      'By dropping community consent and scientific validity entirely in poor nations',
      'By insisting rich sponsors may ethically run placebo trials using dangerous untreated controls whenever local clinics lack funds',
      'By endorsing undisclosed covert experimentation whenever local governments sign trade waivers',
      'By arguing anti-exploitation depends on the *overall fair distribution of benefits* (such as local clinics, training, capacity building, or infrastructure negotiated transparently by the community) rather than rigidly insisting solely on post-trial supply of one expensive drug',
    ],
    correctIndex: 3,
    correctExplanation:
      'Reasonable Availability protects against "hit-and-run" research by demanding post-trial access to successful trial interventions—yet fails in Phase I/II trials where no drug works yet, or where a poor town prefers clean water and primary clinics over an ultra-expensive niche biologic. The Fair Benefits framework broadens anti-exploitation via transparent community-negotiated benefit sharing.',
    teachingTakeaway:
      'Reasonable Availability = post-trial access to the *tested intervention*; Fair Benefits = broader *collaboratively negotiated benefits* avoiding unfair exploitation.',
    distractorAnalysis: {
      0: {
        trapName: 'Standards Collapse Myth',
        whyTempting: 'Relaxing one specific post-trial rule sounds like weakening ethics overall.',
        refutation: 'Emanuel, Wendler, and Grady maintain strict informed consent, independent review, and favorable risk-benefit ratios.',
      },
      1: {
        trapName: 'Placebo-Exploitation Conflation',
        whyTempting: 'Both debates govern developing-world trials.',
        refutation: 'Fair Benefits sets *benefit-sharing* standards to prevent exploitation—it never licenses harmful placebo deprivation.',
      },
      2: {
        trapName: 'Covert Waiver Absurdity',
        whyTempting: 'Sovereign deals occur in global pharma.',
        refutation: 'Transparency and direct community partnership are mandatory pillars of the Fair Benefits framework.',
      },
    },
  },
  {
    id: 'app-q139',
    number: 139,
    tier: 'Expert',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    topic: 'Critiques of Marquis’s FLO Account',
    sourceAnchor: 'Don Marquis (1989); Jeff McMahan, The Ethics of Killing (2002); Alastair Norcross (1990)',
    stem: 'How does Jeff McMahan’s *Time-Relative Interest Account* (TRIA) pose a major challenge to Don Marquis’s claim that aborting an early non-conscious fetus inflicts a harm morally equal to killing an adult?',
    options: [
      'McMahan argues that an adult shares strong psychological connectedness (memories, intentions, personality) with their future self, whereas a pre-conscious early fetus has *zero psychological unity* with the future adult—dramatically discounting its present time-relative interest in that future',
      'McMahan argues that early fetuses already possess superior cognitive capacities compared to newborns',
      'McMahan claims killing adults is morally wrong solely because adults pay taxes and hold property deeds',
      'McMahan argues contraception deprives millions of sperm cells of a unified Future-Like-Ours equally with murder',
    ],
    correctIndex: 0,
    correctExplanation:
      'Granting Marquis that death removes an identical *total* future life, McMahan (building on Parfit) argues how much an entity *currently loses* depends on psychological unity (*Relation R*) binding it now to its future experiences. Since an un-minded early fetus lacks psychological unity, its *time-relative interest* against death is vanishingly weak compared to a self-conscious adult’s.',
    teachingTakeaway:
      'Marquis looks at total *unlived future years*; McMahan’s TRIA multiplies future value by *present psychological connectedness* (weak/zero before consciousness).',
    distractorAnalysis: {
      1: {
        trapName: 'Empirical Absurdity',
        whyTempting: 'Tests comparative fetal status.',
        refutation: 'Early fetuses lack functional cerebral cortex for consciousness entirely.',
      },
      2: {
        trapName: 'Social-Utility Reduction',
        whyTempting: 'Marquis critiques side-effects arguments.',
        refutation: 'McMahan grounds personal harm in *psychological connectedness* to one’s own future, never tax contributions.',
      },
      3: {
        trapName: 'Norcross Contraception Mix',
        whyTempting: 'Alastair Norcross pressed the contraception objection against Marquis.',
        refutation: 'Norcross (not McMahan’s TRIA) pushes the sperm-egg contraception counterexample—and neither endorses equating contraception with murder.',
      },
    },
  },
  {
    id: 'app-q140',
    number: 140,
    tier: 'Expert',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    topic: 'Expressivist & Social-Context Objections to Procreative Beneficence',
    sourceAnchor: 'Julian Savulescu (2001, 2009); Adrienne Asch & Erik Parens (2000)',
    stem: 'What tension arises when Julian Savulescu’s *Principle of Procreative Beneficence* is applied to selecting embryos for non-medical traits (such as lighter skin color, heteronormative temperament, or extreme height) solely because social prejudice rewards them?',
    options: [
      'Savulescu defines "best life" exclusively as matching traditional pre-industrial religious purity',
      'Savulescu mandates state confiscation of any embryo scoring below the top 10% on polygenic IQ estimates',
      'Procreative Beneficence legally forbids selecting *against* fatal childhood diseases like Tay-Sachs',
      'Critics argue that maximizing expected child welfare inside unjust prejudiced societies risks ratifying and entrenching discriminatory norms ("complicity with injustice"), forcing Savulescu to qualify Procreative Beneficence as a *prima facie* reason bounded by anti-discrimination and justice',
    ],
    correctIndex: 3,
    correctExplanation:
      'In his famous "asthma vs. race/sex prejudice" thought experiments, Savulescu acknowledges the awkward implication: if prejudice makes minority traits statistically harder in an unfair society, pure welfare maximization leans toward conforming to bias. Savulescu responds by framing Procreative Beneficence as *one prima facie reason* among others—overridden when selection reinforces social injustice—while disability expressivists (Asch) critique even medical embryo selection for devaluing disabled lives.',
    teachingTakeaway:
      'Procreative Beneficence inside an unjust society risks catering to prejudice unless tempered by *equality and justice* side-constraints.',
    distractorAnalysis: {
      0: {
        trapName: 'Bioconservative Swap',
        whyTempting: 'Sandel/Kass invoke natural limits.',
        refutation: 'Savulescu uses pluralistic well-being (hedonic, desire, objective list), not traditional purity norms.',
      },
      1: {
        trapName: 'Coercive-State Error',
        whyTempting: 'Critics accuse Savulescu of neo-eugenics.',
        refutation: 'Savulescu explicitly opposes state coercion and preserves legal reproductive freedom.',
      },
      2: {
        trapName: 'Inversion of Principle',
        whyTempting: 'Tests boundary between disease and enhancement.',
        refutation: 'Procreative Beneficence *most clearly favors* avoiding severe diseases like Tay-Sachs.',
      },
    },
  },
  {
    id: 'app-q141',
    number: 141,
    tier: 'Expert',
    subfield: 'Animal Ethics & Moral Status',
    topic: 'Korsgaard vs. Regan on Metaethical Grounding',
    sourceAnchor: 'Christine Korsgaard, Fellow Creatures (2018), Ch. 6; Tom Regan, The Case for Animal Rights (1983), Ch. 7',
    stem: 'Although Christine Korsgaard and Tom Regan both reject utilitarian aggregation and champion direct non-instrumental duties to nonhuman animals, what *metaethical* divide separates Korsgaard’s *Fellow Creatures* from Regan’s *Case for Animal Rights*?',
    options: [
      'Regan defends utilitarian replaceability whereas Korsgaard defends indirect duties only',
      'Korsgaard restricts moral standing to primates whereas Regan protects bacteria and oak trees',
      'Regan adopts *moral realism/intuitionism* (inherent value exists objectively as an independent property inside subjects-of-a-life), whereas Korsgaard defends *Kantian constructivism* (value is conferred relationally by rational agents legislating respect for tethered animal goods)',
      'Regan permits testing cosmetics on rabbits whereas Korsgaard endorses sport hunting',
    ],
    correctIndex: 2,
    correctExplanation:
      'Regan explicitly posits inherent value as an objective non-reductive moral property discovered by reflective intuition in subjects-of-a-life. Korsgaard’s neo-Kantian constructivism rejects mind-independent value realism ("value doesn’t float inside animals like invisible glow"), arguing *good-for* arises naturally in sentient life while *moral standing* is legislated by rational agents recognizing shared animal nature.',
    teachingTakeaway:
      'Same abolitionist destination, different metaethical engines: Regan = *realist* inherent value; Korsgaard = *Kantian constructivist* universal legislation.',
    distractorAnalysis: {
      0: {
        trapName: 'Doubly False Inversion',
        whyTempting: 'Tests recall of both theorists.',
        refutation: 'Regan fiercely *attacks* utilitarian replaceability, and Korsgaard rejects indirect-duty Kantianism.',
      },
      1: {
        trapName: 'Scope Swaps',
        whyTempting: 'Contrasts biological cutoffs.',
        refutation: 'Korsgaard protects all sentient fellow creatures (far wider than primates), and Regan stops at *subjects-of-a-life*, excluding plants/bacteria.',
      },
      3: {
        trapName: 'Applied Conclusion Inversion',
        whyTempting: 'Both debate standard animal uses.',
        refutation: 'Both Regan and Korsgaard firmly *oppose* animal experimentation and sport hunting.',
      },
    },
  },
  {
    id: 'app-q142',
    number: 142,
    tier: 'Expert',
    subfield: 'Animal Ethics & Moral Status',
    topic: 'Moral Individualism vs. Kind-Based Species Status',
    sourceAnchor: 'James Rachels, Created from Animals (1990); Jeff McMahan (2005); Carl Cohen (1986)',
    stem: 'How does James Rachels’s "moral individualism" refute Carl Cohen’s defense of human moral superiority based on the normal *kind* or *species* to which an individual belongs?',
    options: [
      'By claiming human DNA confers higher status only if accompanied by political citizenship',
      'By arguing infants should enjoy zero legal protection until achieving moral agency',
      'By insisting animals actually belong to the same biological species as humans',
      'By showing moral treatment must depend on an *individual’s own actual capacities* rather than statistical generalizations about their group—just as judging a person by racial or gender averages is unjust prejudice',
    ],
    correctIndex: 3,
    correctExplanation:
      'Cohen says a profoundly impaired infant inherits full Kantian dignity from belonging to *Homo sapiens*, a kind typically capable of moral agency. Rachels and McMahan counter with *Moral Individualism*: how an individual may be treated must supervene on *their own* traits (sentience, desires, capacities), never unearned privilege borrowed from a biological group statistical norm.',
    teachingTakeaway:
      'Moral Individualism = judge *this* individual by *its own* traits, never by biological species averages.',
    distractorAnalysis: {
      0: {
        trapName: 'Legal-Privilege Mix',
        whyTempting: 'Citizenship grants group rights.',
        refutation: 'Moral individualism rejects grounding *fundamental moral standing* in genetic species membership altogether.',
      },
      1: {
        trapName: 'Leveling-Down Strawman',
        whyTempting: 'Critics accuse anti-speciesists of demoting infants.',
        refutation: 'Rachels protects infants firmly via *sentience and vulnerability*, using species parity to *elevate* animals.',
      },
      2: {
        trapName: 'Biological Absurdity',
        whyTempting: 'Darwinian continuity blurs hierarchies.',
        refutation: 'Evolutionary kinship proves gradual trait continuity, not identical species taxonomy.',
      },
    },
  },
  {
    id: 'app-q143',
    number: 143,
    tier: 'Expert',
    subfield: 'Environmental & Climate Ethics',
    topic: 'Gardiner’s Theoretical Storm & Non-Identity Problem',
    sourceAnchor: 'Stephen Gardiner, A Perfect Moral Storm (2011); Derek Parfit, Reasons and Persons (1984), Ch. 16',
    stem: 'Why does Derek Parfit’s *Non-Identity Problem* amplify Stephen Gardiner’s "Theoretical Storm" in intergenerational climate ethics?',
    options: [
      'Because dramatic climate mitigation policies alter marriage, travel, and energy choices—changing *which specific future individuals* get conceived decades later, so high-emission policies arguably leave no *particular future individual* worse off than they would otherwise have been (provided their lives remain worth living)',
      'Because atmospheric carbon molecules swap chemical identity between northern and southern hemispheres',
      'Because future citizens forfeit human rights automatically under constitutional time limits',
      'Because non-identity proves immediate global warming decreases average global surface temperatures',
    ],
    correctIndex: 0,
    correctExplanation:
      'Standard person-affecting ethics says an act is wrong only if it harms *some specific person* by making them worse off than they would otherwise have been. Because aggressive decarbonization alters timing of conception across millions of families, a person born in 2120 under business-as-usual *would never have existed* under strict abatement—forcing climate ethicists to invoke non-person-affecting principles or threshold human-rights sufficiency.',
    teachingTakeaway:
      'Non-Identity Problem: sweeping climate policies change *who* exists in 2120, breaking naive "you made *that specific person* worse off" harm tests.',
    distractorAnalysis: {
      1: {
        trapName: 'Chemistry Literalism',
        whyTempting: 'Plays on the phrase "non-identity."',
        refutation: 'Parfit’s Non-Identity Problem concerns *numerical identity of future human beings*, not carbon isotopes.',
      },
      2: {
        trapName: 'Legal Fabrication',
        whyTempting: 'Temporal limits appear in property law (rule against perpetuities).',
        refutation: 'The philosophical puzzle arises from *conception contingency*, not statutory time bars.',
      },
      3: {
        trapName: 'Empirical Absurdity',
        whyTempting: 'Random climate opposite.',
        refutation: 'Warming accelerates dangers; non-identity challenges *how we formulate the moral wrong*, not climate physics.',
      },
    },
  },
  {
    id: 'app-q144',
    number: 144,
    tier: 'Expert',
    subfield: 'Environmental & Climate Ethics',
    topic: 'Callicott’s Second-Order Priority Rules',
    sourceAnchor: 'J. Baird Callicott, In Defense of the Land Ethic (1989) & Beyond the Land Ethic (1999)',
    stem: 'How does J. Baird Callicott revise Aldo Leopold’s Land Ethic to defeat Tom Regan’s "environmental fascism" objection (that holistic preservation would permit culling surplus humans to stabilize ecosystems)?',
    options: [
      'He rejects ecological holism entirely and reverts to strict Singerian sentientist individualism',
      'He introduces *second-order priority principles* holding that earlier-evolved intimate human community duties (family, human rights) normally take priority over wider biotic community duties—and biotic duties override non-vital human wants, never basic human survival/rights',
      'He restricts biotic community membership exclusively to North American national parks',
      'He concedes culling impoverished human populations is morally permissible when ecosystems exceed carrying capacity',
    ],
    correctIndex: 1,
    correctExplanation:
      'Using a Darwinian concentric-rings model (similar to Mary Midgley’s *mixed community*), Callicott insists newer ecological accretions *add* duties rather than erasing earlier human moral commitments: SOP-1 gives precedence to closer communal ties when vital interests clash, while SOP-2 gives precedence to stronger ecological interests over trivial human desires.',
    teachingTakeaway:
      'Callicott’s Two Priority Rules save Leopold from ecofascism: Land Ethic *adds* biotic citizenship without erasing prior human rights.',
    distractorAnalysis: {
      0: {
        trapName: 'Holism Surrender',
        whyTempting: 'Rejecting holism avoids the fascism charge.',
        refutation: 'Callicott remains the foremost philosophical champion of *holistic* Leopoldian Land Ethics.',
      },
      2: {
        trapName: 'Geographic Restriction',
        whyTempting: 'Land ethics focuses on wilderness.',
        refutation: 'Callicott’s holistic ethic is universal across the biosphere.',
      },
      3: {
        trapName: 'Ecofascist Bite-the-Bullet',
        whyTempting: 'Regan claimed holism implies this.',
        refutation: 'Callicott emphatically *repudiates* human culling via his first second-order priority rule.',
      },
    },
  },
  {
    id: 'app-q145',
    number: 145,
    tier: 'Expert',
    subfield: 'General Jurisprudence & Legal Authority',
    topic: 'Raz: Law Claims Authority vs. Philosophical Anarchism',
    sourceAnchor: 'Joseph Raz, The Authority of Law (1979), Ch. 2 & 12 ("The Obligation to Obey the Law")',
    stem: 'Why can Joseph Raz simultaneously maintain that *every legal system necessarily claims legitimate authority* AND endorse "philosophical anarchism" (denying there is any general prima facie moral obligation to obey the law even in a reasonably just democracy)?',
    options: [
      'Because claiming authority means violently abolishing courts and statutes globally',
      'Because Raz insists only divine monarchs ever satisfy his Normal Justification Thesis',
      'Because *claiming* moral authority is an essential conceptual feature of how law presents itself, whereas actually *possessing* legitimate authority is a piecemeal empirical achievement under the Normal Justification Thesis—often failing for competent experts or unjust/foolish statutes',
      'Because philosophical anarchism claims no statutes have social-source validity under Hart’s Rule of Recognition',
    ],
    correctIndex: 2,
    correctExplanation:
      'Raz famously separates conceptual claim from moral justification: officials speak as though statutes bind subjects via exclusionary reasons (essential conceptual claim), yet whether a particular driver at 3 a.m. in the desert or a biochemist knows better than a statute varies case-by-case under NJT—so there is *no* blanket moral duty to obey all laws just because they are laws.',
    teachingTakeaway:
      'Claiming authority (essential to law’s concept) ≠ Actually *having* authority over every citizen and rule (piecemeal NJT test).',
    distractorAnalysis: {
      0: {
        trapName: 'Political vs. Philosophical Anarchism',
        whyTempting: '"Anarchism" suggests burning institutions down.',
        refutation: 'Philosophical anarchism denies a *universal prima facie moral obligation to obey*, while granting pragmatic reasons (avoiding harm/supporting good coordination) to comply most of the time.',
      },
      1: {
        trapName: 'Monarchical Absurdity',
        whyTempting: 'Authority sounds hierarchical.',
        refutation: 'Raz views democratic technical regulators and traffic agencies as prime candidates satisfying NJT piecemeal.',
      },
      3: {
        trapName: 'Validity-Obligation Conflation',
        whyTempting: 'Blurs legal validity with moral obligation.',
        refutation: 'As an exclusive positivist, Raz affirms wicked or pointless statutes can possess *legal validity* while totally lacking *moral authority*.',
      },
    },
  },
  {
    id: 'app-q146',
    number: 146,
    tier: 'Expert',
    subfield: 'General Jurisprudence & Legal Authority',
    topic: 'Kelsen on Efficacy, Revolution & Grundnorm Shift',
    sourceAnchor: 'Hans Kelsen, Pure Theory of Law (1960), §34(e)–(f)',
    stem: 'In Hans Kelsen’s Pure Theory of Law, how does a successful coup d’état or revolution alter legal validity without violating Kelsen’s claim that *efficacy* (fact) is never identical to *validity* (norm)?',
    options: [
      'Kelsen concedes validity is strictly identical to brute physical violence, collapsing into Austin’s gunman theory',
      'Kelsen argues pre-revolutionary constitutions remain eternally valid regardless of empirical collapse',
      'Kelsen distinguishes *condition* from *reason*: general social efficacy is a *conditio sine qua non* (necessary factual condition) for jurists to presuppose a new Grundnorm validating the revolutionary order, not the *reason* why individual norms are valid',
      'Kelsen requires the International Court of Justice to ratify every domestic revolution before domestic laws exist',
    ],
    correctIndex: 2,
    correctExplanation:
      'To explain how new constitutional orders arise after coups without breaking his Is/Ought wall, Kelsen carefully distinguishes a *necessary condition* (*conditio sine qua non*: a constitution must be by-and-large socially effective to merit juristic presupposition) from the *normative reason/ground* of validity (the presupposed *Grundnorm* itself).',
    teachingTakeaway:
      'Efficacy ≠ Validity (Is ≠ Ought); yet broad social *efficacy* is the precondition triggering presupposition of a new *Grundnorm*.',
    distractorAnalysis: {
      0: {
        trapName: 'Power-Validity Collapse',
        whyTempting: 'Revolutions seem to make "might makes right."',
        refutation: 'Kelsen explicitly wrote his *Grundnorm* theory precisely to avoid reducing legal *ought* to brute empirical force.',
      },
      1: {
        trapName: 'Inflexible Legitimism',
        whyTempting: 'Pure normativity resists empirical takeover.',
        refutation: 'Kelsen explicitly notes a legal order ceases to be valid once it loses minimum general social efficacy.',
      },
      3: {
        trapName: 'International Monism Overreach',
        whyTempting: 'Kelsen defended international legal monism where international law validates domestic regimes via the principle of effectiveness.',
        refutation: 'Even within domestic Pure Theory (and without ICJ ratification votes), general local efficacy triggers the Grundnorm presupposition.',
      },
    },
  },
  {
    id: 'app-q147',
    number: 147,
    tier: 'Expert',
    subfield: 'Punishment, Criminal & Tort Justice',
    topic: 'Coleman’s Mixed Corrective Justice vs. Weinrib',
    sourceAnchor: 'Jules L. Coleman, Risks and Wrongs (1992), Ch. 16–18; Ernest Weinrib (1995)',
    stem: 'What philosophical shift separated Jules Coleman’s mature *Mixed Conception* of Corrective Justice in *Risks and Wrongs* from Ernest Weinrib’s Kantian formalism?',
    options: [
      'Coleman holds corrective justice imposes a relational *moral duty on the injurer to repair wrongful losses*—yet unlike Weinrib’s pure formalism, Coleman accepts that collective no-fault schemes (e.g., New Zealand accident pools) can extinguish tort duties by removing wrongful losses from the tort framework legitimately',
      'Coleman abandoned corrective justice completely in 1992 to embrace Richard Posner’s wealth maximization',
      'Weinrib argued tort liability exists strictly to redistribute income from wealthy corporations to poor plaintiffs',
      'Coleman insisted criminal imprisonment must replace all civil tort damage awards',
    ],
    correctIndex: 0,
    correctExplanation:
      'After abandoning his earlier "annulment" thesis (which couldn’t explain why *the injurer specifically* must pay), Coleman adopted a *mixed conception* grounding corrective repair in wrongfulness + agent-relative responsibility—while preserving room for democratic social insurance (like New Zealand’s no-fault system) to supersede tort, whereas Weinrib views bilateral tort correlativity as normatively immanent and non-instrumental.',
    teachingTakeaway:
      'Weinrib = pure Kantian immanent private correlativity; Coleman = relational wrongful-loss repair *compatible* with displacing tort via socialized insurance.',
    distractorAnalysis: {
      1: {
        trapName: 'Economic Capitulation Myth',
        whyTempting: 'Coleman wrote *Risks and Wrongs* engaging heavily with rational-choice economics.',
        refutation: 'Coleman is one of economic-tort theory’s fiercest *critics*, grounding Parts I–II vs. Part III specifically on corrective justice.',
      },
      2: {
        trapName: 'Distributive Swap',
        whyTempting: 'Confuses corrective with distributive justice.',
        refutation: 'Weinrib is famous above all for rigorously purging *all* distributive or economic goals from tort law.',
      },
      3: {
        trapName: 'Criminal Reduction Error',
        whyTempting: 'Links tort and criminal law.',
        refutation: 'Coleman strictly defends distinct private-law repair for civil wrongs.',
      },
    },
  },
  {
    id: 'app-q148',
    number: 148,
    tier: 'Expert',
    subfield: 'Punishment, Criminal & Tort Justice',
    topic: 'Wootton’s Preventive Eliminationism vs. Hart',
    sourceAnchor: 'Barbara Wootton, Crime and the Criminal Law (1963); H.L.A. Hart, Punishment and Responsibility (1968), Ch. 8',
    stem: 'Why did H.L.A. Hart fiercely resist Lady Barbara Wootton’s progressive proposal to eliminate *mens rea* from criminal conviction and replace retributive sentencing with purely forward-looking medical/preventive treatment?',
    options: [
      'Because Hart denied psychiatric therapy can ever rehabilitate juvenile offenders',
      'Because eliminating *mens rea* from liability would empower the state to seize and coercively detain blameless accidental actors simply whenever experts predict future risk—destroying citizens’ fair-opportunity freedom to avoid coercion through lawful choice',
      'Because Hart defended mandatory capital punishment for strict-liability parking violations',
      'Because Wootton argued criminal law should abolish all prisons and release violent offenders unconditionally',
    ],
    correctIndex: 1,
    correctExplanation:
      'Wootton argued judging inner *mens rea* is epistemically murky and backward-looking; focus purely on whether the person did the dangerous act and how best to prevent recurrence. Hart replied in *Punishment and Responsibility* that dropping *mens rea* eliminates the vital liberal shield protecting citizens who choose rightly from involuntary preventive intervention.',
    teachingTakeaway:
      'Hart’s defense of *mens rea*: requiring voluntary fault isn’t vengeful cruelty—it is the citizen’s shield guaranteeing you stay free unless you choose wrong.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Rehabilitation Strawman',
        whyTempting: 'Defending *mens rea* sounds anti-rehab.',
        refutation: 'Hart warmly welcomed rehabilitative therapy *within* sentences—so long as *liability* still required voluntary *mens rea*.',
      },
      2: {
        trapName: 'Retributive Caricature',
        whyTempting: 'Contrasts Hart with a progressive reformer.',
        refutation: 'Hart championed humane sentencing reform and firmly opposed strict-liability felonies.',
      },
      3: {
        trapName: 'Abolitionist Misreading',
        whyTempting: 'Rejecting punishment sounds like releasing everyone.',
        refutation: 'Wootton advocated *more* expansive preventive detention/compulsory treatment untethered from *mens rea*, not unconditional release.',
      },
    },
  },
  {
    id: 'app-q149',
    number: 149,
    tier: 'Expert',
    subfield: 'Just War Theory & Intervention',
    topic: 'Walzer’s "Due Care" Revision of Double Effect',
    sourceAnchor: 'Michael Walzer, Just and Unjust Wars (1977), Ch. 9 ("Noncombatant Immunity and Military Necessity")',
    stem: 'Why does Michael Walzer insist that traditional Catholic Doctrine of Double Effect is *too permissive* in wartime unless supplemented by a strict requirement of "Due Care"?',
    options: [
      'Because traditional DDE permits bombing hospitals whenever soldiers sleep inside neighboring houses',
      'Because traditional DDE forbids tactical commanders from taking any military risk to capture enemy bases',
      'Because merely *not intending* civilian deaths is too passive: soldiers must take positive, costly measures—including accepting *additional risk to themselves*—to minimize foreseeable collateral civilian casualties',
      'Because Walzer replaces *jus in bello* proportionality with pure utilitarian victory maximization',
    ],
    correctIndex: 2,
    correctExplanation:
      'Traditional DDE only bars *intending* civilian harm and requires overall *proportionality*—allowing artillery crews to fire wildly from safe altitude while shrugging "we only meant to hit the bunker!" Walzer’s *Double Intention / Due Care* demands soldiers actively aim *away* from civilians and accept personal risk (e.g., closer verification) to spare noncombatants.',
    teachingTakeaway:
      'Walzer upgrades DDE to *Double Intention*: don’t just *not intend* civilian deaths—actively take *risk to your own troops* to avoid them.',
    distractorAnalysis: {
      0: {
        trapName: 'Proportionality Ignorance',
        whyTempting: 'DDE allows unintended collateral damage.',
        refutation: 'Even classical DDE Condition 4 prohibits disproportionate hospital destruction.',
      },
      1: {
        trapName: 'Risk-Prohibition Inversion',
        whyTempting: 'Misreads the direction of risk.',
        refutation: 'Walzer *mandates* combatants accept additional risk to protect civilians, not refuse combat risk.',
      },
      3: {
        trapName: 'Realist-Utilitarian Mix',
        whyTempting: 'Victory-first commanders invoke military necessity.',
        refutation: 'Walzer explicitly rejects trading noncombatant lives merely to spare soldier casualties or speed victory.',
      },
    },
  },
  {
    id: 'app-q150',
    number: 150,
    tier: 'Expert',
    subfield: 'Business, Engineering, Information & Research Ethics',
    topic: 'Floridi’s Four Laws & Priority in Infosphere Conflicts',
    sourceAnchor: 'Luciano Floridi, The Ethics of Information (2013), Ch. 4–5',
    stem: 'In Luciano Floridi’s four laws of Information Ethics, how does granting *minimal* baseline moral worth to all informational entities avoid paralyzing ethics into absurdly valuing a corrupt spam file equally with a human patient?',
    options: [
      'Because Floridi denies digital software or archives belong to the infosphere at all',
      'Because baseline intrinsic moral worth is *minimal and overridable*: higher-complexity conscious and biological inforgs hold exponentially richer moral status, while Floridi’s four laws govern non-trivial conflicts by minimizing total *ontological entropy* across the infosphere',
      'Because Floridi restricts ethical priority strictly to copyrighted commercial software packages',
      'Because the zeroth law authorizes destroying historical libraries whenever electricity prices rise',
    ],
    correctIndex: 1,
    correctExplanation:
      'Just as Albert Schweitzer’s reverence for life or Paul Taylor’s biocentric equality must resolve conflicts without equating a mosquito with a surgeon, Floridi emphasizes *minimal* universal standing (*prima facie* respect against gratuitous destruction/entropy) paired with graded ontological richness and entropy-minimization across biological, human, and artificial informational beings.',
    teachingTakeaway:
      'Minimal universal moral patienthood ≠ equal moral weight: Floridi assigns every informational structure baseline non-destruction respect without equating spam to human life.',
    distractorAnalysis: {
      0: {
        trapName: 'Infosphere-Scope Exclusion',
        whyTempting: 'Excludes low-value files from the model.',
        refutation: 'Floridi explicitly treats all informational entities as inside the infosphere with *minimal* (though tiny) intrinsic standing.',
      },
      2: {
        trapName: 'Commercial-IP Mix',
        whyTempting: 'Digital ethics frequently protects proprietary code.',
        refutation: 'Ontological worth tracks informational structure and flourishing, never commercial copyright status.',
      },
      3: {
        trapName: 'Law-0 Inversion',
        whyTempting: 'Tests recall of Floridi’s four numbered laws.',
        refutation: 'Law 0 states "Entropy *ought not* to be caused in the infosphere"—it actively *condemns* destroying archives.',
      },
    },
  },
];

