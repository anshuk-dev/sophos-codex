import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questions2: ExamQuestion[] = [
  // ==================== SET IV (Q151-Q200): 9B, 13I, 15A, 13E ====================
  {
    id: 'app-q151',
    number: 151,
    tier: 'Basic',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    topic: 'Competent Refusal of Life-Saving Treatment',
    sourceAnchor: 'Beauchamp & Childress, Principles of Biomedical Ethics (8th ed.), Ch. 4–5',
    stem: 'When a fully competent adult Jehovah’s Witness gives an informed, voluntary refusal of a life-saving blood transfusion after trauma, how do Beauchamp and Childress resolve the conflict between respect for autonomy and beneficence?',
    options: [
      'Respect for autonomy governs: overriding a competent adult’s informed refusal of bodily invasion constitutes unjustifiable strong paternalism',
      'Clinical beneficence automatically overrides religious refusals whenever mortality exceeds 50%',
      'Physicians must administer the transfusion covertly while unconscious to minimize emotional stress',
      'Autonomy applies only to elective cosmetic procedures, never emergency hospital care',
    ],
    correctIndex: 0,
    correctExplanation:
      'While autonomy is a prima facie principle rather than an absolute trump everywhere (e.g., quarantine for contagious epidemics), Beauchamp and Childress hold that competent adults exercising substantial understanding and noncontrol have the right to refuse even life-saving medical invasion on their own bodies.',
    teachingTakeaway:
      'Competent adult refusal of medical invasion = strong autonomy guardrail against paternalistic forced treatment.',
    distractorAnalysis: {
      1: {
        trapName: 'Strong Paternalism Override',
        whyTempting: 'Saving life is the core aim of clinical beneficence.',
        refutation: 'Overriding a genuinely autonomous patient’s own deepest values for their medical good is classic unjustified strong paternalism.',
      },
      2: {
        trapName: 'Deceptive Paternalism Trap',
        whyTempting: 'Hiding an act avoids confrontation.',
        refutation: 'Covert non-consented transfusion violates veracity, bodily integrity, and informed refusal simultaneously.',
      },
      3: {
        trapName: 'Urgency-Exclusion Myth',
        whyTempting: 'Emergencies waive consent when patients arrive unconscious.',
        refutation: 'Presumed emergency consent applies *only* when the patient lacks capacity and prior refusal is unknown—not over a valid contemporaneous refusal.',
      },
    },
  },
  {
    id: 'app-q152',
    number: 152,
    tier: 'Basic',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    topic: 'Pediatric Assent vs. Autonomous Consent',
    sourceAnchor: 'Beauchamp & Childress, Principles of Biomedical Ethics, Ch. 4; AAP Guidelines on Informed Consent',
    stem: 'In clinical bioethics, what distinguishes *pediatric assent* from legal *informed consent* when treating an adolescent or older child?',
    options: [
      'Assent grants children unilateral power to refuse life-saving chemotherapy even at age five',
      'Consent applies only to parents, so clinicians need never inform children about upcoming surgeries',
      'Assent requires obtaining a child’s signature on an enforceable hospital financial contract',
      'Assent solicits the child’s developmentally appropriate understanding and affirmative agreement alongside parental/surrogate legal permission, respecting emerging autonomy',
    ],
    correctIndex: 3,
    correctExplanation:
      'Even when minors lack full legal competence for autonomous consent, clinical ethics requires *assent*—explaining procedures in age-appropriate terms and honoring the child’s developing agency wherever clinical welfare allows, paired with parental permission.',
    teachingTakeaway:
      'Parental Permission (legal authorization) + Child Assent (age-appropriate engagement) honors emerging autonomy.',
    distractorAnalysis: {
      0: {
        trapName: 'Absolute Minor Autonomy',
        whyTempting: 'Assent sounds like full veto power.',
        refutation: 'While adolescent dissent weighs heavily in optional trials, young children’s refusal does not unilaterally veto clearly life-saving essential therapy.',
      },
      1: {
        trapName: 'Exclusion of Minor Voice',
        whyTempting: 'Parents hold formal legal proxy authority.',
        refutation: 'Ignoring the child’s comprehension violates Respect for Persons and erodes clinical trust.',
      },
      2: {
        trapName: 'Contractual Confusion',
        whyTempting: 'Consent forms accompany financial paperwork.',
        refutation: 'Ethical assent concerns bodily understanding and participation, not commercial contracts.',
      },
    },
  },
  {
    id: 'app-q153',
    number: 153,
    tier: 'Basic',
    subfield: 'Animal Ethics & Moral Status',
    topic: 'Moral Agents vs. Moral Patients',
    sourceAnchor: 'Tom Regan, The Case for Animal Rights (1983), Ch. 5',
    stem: 'In Tom Regan’s deontological framework, why do nonhuman mammals count as *moral patients* rather than *moral agents*, and what moral protection follows?',
    options: [
      'Moral patients can be held criminally liable for predation, whereas moral agents cannot',
      'Moral patients lack the rational ability to choose and act on impartial moral principles, yet as subjects-of-a-life they still possess equal inherent value and basic moral rights not to be harmed',
      'Moral patients hold strictly lower inherent value than moral agents, allowing trivial human convenience to override their lives',
      'Moral patients possess rights only when granted them by a companion human owner',
    ],
    correctIndex: 1,
    correctExplanation:
      'Regan distinguishes *moral agents* (capable of deliberating about moral principles and being held morally accountable) from *moral patients* (infants, severely impaired humans, and mammalian subjects-of-a-life who cannot formulate moral duties yet can be harmed or benefitted and possess equal inherent value).',
    teachingTakeaway:
      'Can’t be blamed as a *moral agent* ≠ lacks rights as a *moral patient*. Both hold equal inherent value in Regan.',
    distractorAnalysis: {
      0: {
        trapName: 'Agent-Patient Inversion',
        whyTempting: 'Predators injure prey violently.',
        refutation: 'Only *moral agents* can commit moral wrongs or bear moral blame; lions are moral patients, not murderers.',
      },
      2: {
        trapName: 'Hierarchical Worth Trap',
        whyTempting: 'Moral agency sounds "higher" than moral patienthood.',
        refutation: 'Regan explicitly insists moral agents and moral patients possess *equal* inherent value—no second-class status.',
      },
      3: {
        trapName: 'Relational-Owner Dependency',
        whyTempting: 'Pet protections often track owner property laws.',
        refutation: 'Inherent value belongs directly to the subject-of-a-life, independent of human ownership.',
      },
    },
  },
  {
    id: 'app-q154',
    number: 154,
    tier: 'Basic',
    subfield: 'Environmental & Climate Ethics',
    topic: 'Leopold’s "Thinking Like a Mountain"',
    sourceAnchor: 'Aldo Leopold, A Sand County Almanac ("Thinking Like a Mountain", 1949)',
    stem: 'What ecological lesson does Aldo Leopold dramatize in "Thinking Like a Mountain" after witnessing the death of a mother wolf he shot in his youth?',
    options: [
      'Top predators must be systematically eradicated everywhere so deer populations can grow without limit',
      'Wild mountains possess literal conscious brains identical to mammalian minds',
      'Exterminating predators for short-term hunter convenience triggers deer overpopulation, defoliated slopes, and ecological collapse—revealing long-run systemic interdependence',
      'Recreational hunting is morally wrong under every ecological circumstance',
    ],
    correctIndex: 2,
    correctExplanation:
      'Leopold confesses his youthful error of assuming "fewer wolves meant more deer" (hunters’ paradise): watching a green fierce fire die in the wolf’s eyes, he came to see how mountains need wolves to trim herds and keep flora and soil intact across decades.',
    teachingTakeaway:
      'Thinking like a mountain = seeing systemic trophic cascades over decades instead of short-term single-species maximization.',
    distractorAnalysis: {
      0: {
        trapName: 'Pre-Conversion Error',
        whyTempting: 'Leopold admits he originally held this exact "no wolves = more deer" belief.',
        refutation: 'The essay is Leopold’s famous *repudiation* of predator extermination.',
      },
      1: {
        trapName: 'Literal Animism Misreading',
        whyTempting: 'The poetic title personifies mountains.',
        refutation: 'Leopold uses "thinking like a mountain" metaphorically for long-term ecosystemic perspective, not literal mountain neurology.',
      },
      3: {
        trapName: 'Total Anti-Hunting Misattribution',
        whyTempting: 'Wolf regret sounds anti-hunting.',
        refutation: 'Leopold remained an avid ethical hunter and wildlife manager, arguing *against* predator eradication rather than all hunting.',
      },
    },
  },
  {
    id: 'app-q155',
    number: 155,
    tier: 'Basic',
    subfield: 'General Jurisprudence & Legal Authority',
    topic: 'Fuller’s Eighth Canon: Official Congruence',
    sourceAnchor: 'Lon L. Fuller, The Morality of Law (1964), Ch. 2',
    stem: 'What does Lon Fuller’s eighth desideratum of the inner morality of law—"congruence between official action and declared rule"—require?',
    options: [
      'Police, judges, and administrators must actually apply and enforce the publicly declared statutes rather than acting on arbitrary whim or secret directives',
      'Every statute must align perfectly with divine revelation and Thomistic metaphysics',
      'Parliament must re-vote on every statute annually to guarantee majoritarian approval',
      'Judges must harmonize domestic criminal codes with foreign international treaties',
    ],
    correctIndex: 0,
    correctExplanation:
      'Even perfectly clear, prospective, promulgated statutes collapse into lawlessness if courts and police disregard them in practice. Fuller’s eighth canon—described as the most complex procedural requirement—demands faithful fidelity by officials to declared rules.',
    teachingTakeaway:
      'Canons 1–7 shape rules on paper; Canon 8 ensures officials actually govern by those rules in the streets and courtrooms.',
    distractorAnalysis: {
      1: {
        trapName: 'Substantive Natural Law Import',
        whyTempting: '"Congruence" could sound like matching higher eternal law.',
        refutation: 'Fuller explicitly states his inner morality is procedural—congruence is between *official practice* and *declared positive rules*.',
      },
      2: {
        trapName: 'Constancy Inversion',
        whyTempting: 'Regular updating relates to Fuller’s seventh canon.',
        refutation: 'Fuller’s *constancy through time* actually warns *against* overly frequent chaotic changes, and has nothing to do with annual re-votes.',
      },
      3: {
        trapName: 'International Harmonization Trap',
        whyTempting: '"Congruence" resembles treaty harmonization.',
        refutation: 'Fuller addresses internal institutional fidelity within a municipal legal system.',
      },
    },
  },
  {
    id: 'app-q156',
    number: 156,
    tier: 'Basic',
    subfield: 'Punishment, Criminal & Tort Justice',
    topic: 'Corrective vs. Distributive Justice in Torts',
    sourceAnchor: 'Aristotle, Nicomachean Ethics V.4; Ernest Weinrib (1995); Jules Coleman (1992)',
    stem: 'Suppose an impoverished distracted driver negligently dents a wealthy CEO’s luxury car. Why does *corrective justice* still require the driver to compensate the CEO?',
    options: [
      'Because tort law aims strictly to maximize wealth concentration among corporate executives',
      'Because corrective justice restores transactional equality between *doer* and *sufferer* of a wrongful loss, independent of their broader distributive wealth levels',
      'Because criminal incarceration is banned for traffic accidents',
      'Because distributive justice forbids poor citizens from owning motor vehicles',
    ],
    correctIndex: 1,
    correctExplanation:
      'Following Aristotle’s geometric/arithmetic distinction as reconstructed by Weinrib and Coleman, corrective justice sets aside each party’s background social wealth (distributive justice) and focuses strictly on rectifying the wrongful bilateral transaction between *this* injurer and *this* victim.',
    teachingTakeaway:
      'Distributive justice divides society’s pie fairly; Corrective justice repairs specific wrongful losses regardless of whether the victim was rich or poor.',
    distractorAnalysis: {
      0: {
        trapName: 'Ideological Caricature',
        whyTempting: 'Requiring a poor person to pay a CEO feels distributively harsh.',
        refutation: 'Corrective justice is indifferent to class status—it equally forces a wealthy negligent driver to compensate an indigent pedestrian.',
      },
      2: {
        trapName: 'Criminal-Civil Confusion',
        whyTempting: 'Reckless driving triggers both tort and criminal liability.',
        refutation: 'Tort repair operates independently of criminal penalties rather than merely substituting for them.',
      },
      3: {
        trapName: 'Absurd Policy Distractor',
        whyTempting: 'Links wealth and driving.',
        refutation: 'No theory of distributive justice bans low-income drivers from roads.',
      },
    },
  },
  {
    id: 'app-q157',
    number: 157,
    tier: 'Basic',
    subfield: 'Just War Theory & Intervention',
    topic: 'Walzer on Dirty Hands',
    sourceAnchor: 'Michael Walzer, "Political Action: The Problem of Dirty Hands" (Philosophy & Public Affairs, 1973)',
    stem: 'What does Michael Walzer mean by saying a political leader in a tragic emergency acquires "dirty hands"?',
    options: [
      'The leader commits corrupt bribery for personal financial gain while pretending to serve the public',
      'Because political necessities override ordinary morality completely, no wrong is ever committed in war',
      'Only dictators ever face dirty-hands dilemmas, never constitutional democrats',
      'Sometimes a leader must commit a genuine moral wrong (violating an absolute rule or innocent right) to prevent an intolerable catastrophe—leaving moral guilt rather than clean innocence',
    ],
    correctIndex: 3,
    correctExplanation:
      'Rejecting both pure absolutism ("let the heavens fall rather than break a rule") and pure utilitarianism ("if it’s best overall, you’re totally innocent"), Walzer argues tragic crises force leaders to do what is politically necessary yet *morally wrong*—bearing lingering moral guilt ("dirty hands") as proof of moral seriousness.',
    teachingTakeaway:
      'Dirty Hands rejects utilitarian whitewashing: doing the lesser evil to save your community still leaves genuine moral guilt.',
    distractorAnalysis: {
      0: {
        trapName: 'Everyday Corruption Confusion',
        whyTempting: '"Dirty hands" sounds like crooked bribery or embezzlement.',
        refutation: 'Walzer specifically analyzes *selfless* public crises (torturing a ticking-bomb terrorist or Supreme Emergency), not personal graft.',
      },
      1: {
        trapName: 'Machiavellian / Utilitarian Erasure',
        whyTempting: 'If an act is necessary, it seems wrong to feel guilty.',
        refutation: 'Walzer’s entire thesis is that necessity does *not* wipe away moral guilt.',
      },
      2: {
        trapName: 'Regime-Type Restriction',
        whyTempting: 'Tyrants commit atrocities routinely.',
        refutation: 'Walzer writes expressly about *democratic* officeholders acting on behalf of citizens.',
      },
    },
  },
  {
    id: 'app-q158',
    number: 158,
    tier: 'Basic',
    subfield: 'Business, Engineering, Information & Research Ethics',
    topic: 'ICMJE Ghost Authorship vs. Acknowledgment',
    sourceAnchor: 'ICMJE Recommendations for Authorship; David B. Resnik, The Ethics of Science (1998)',
    stem: 'Why is medical "ghostwriting" (where a pharmaceutical company writer drafts a clinical trial manuscript and leaves their name off while a prestigious academic signs as lead author) condemned by research integrity guidelines?',
    options: [
      'Because corporate researchers are legally barred from publishing peer-reviewed science',
      'Because non-academics lack the PhD credentials required to analyze statistical regression',
      'Because concealing who genuinely wrote and shaped the manuscript deceives readers about financial conflicts of interest and breaks the ICMJE bond between contribution and public accountability',
      'Because ghostwriting automatically qualifies as physical fabrication of lab reagents',
    ],
    correctIndex: 2,
    correctExplanation:
      'Ghostwriting pairs two symmetric abuses: concealing an industry author with vested financial interests ("ghost") while conferring unearned credit on an external figurehead ("gift/guest" author) who cannot vouch fully for raw data integrity.',
    teachingTakeaway:
      'Ghost authorship hides bias; Gift authorship fakes accountability—ICMJE forbids both.',
    distractorAnalysis: {
      0: {
        trapName: 'Industry-Ban Myth',
        whyTempting: 'Industry sponsorship raises conflicts of interest.',
        refutation: 'Corporate scientists *may* co-author transparently so long as they meet ICMJE contribution criteria and disclose sponsorship openly.',
      },
      1: {
        trapName: 'Credentialism Error',
        whyTempting: 'Academic prestige motivates ghostwriting.',
        refutation: 'Authorship rests on intellectual contribution and accountability, never academic rank or degree title.',
      },
      3: {
        trapName: 'FFP Conflation',
        whyTempting: 'Both are serious integrity violations.',
        refutation: 'While deceptive and unethical, ghostwriting is an authorship/COI integrity breach distinct from fabricating physical lab experiments.',
      },
    },
  },
  {
    id: 'app-q159',
    number: 159,
    tier: 'Basic',
    subfield: 'Business, Engineering, Information & Research Ethics',
    topic: 'Floridi’s Inforgs & Infosphere Scope',
    sourceAnchor: 'Luciano Floridi, The Ethics of Information (2013), Ch. 1 & 4',
    stem: 'In Luciano Floridi’s Information Ethics, what belongs to the *infosphere* alongside digital computers and software networks?',
    options: [
      'All informational entities whatsoever—including humans ("inforgs"), biological ecosystems, analog archives, physical books, and institutional knowledge',
      'Strictly encrypted cloud servers and quantum microprocessors',
      'Only conscious carbon-based mammals capable of symbolic reading',
      'Only patented commercial intellectual property owned by technology firms',
    ],
    correctIndex: 0,
    correctExplanation:
      'Floridi stresses that the infosphere is *not* merely cyberspace; viewed at an informational level of abstraction, physical libraries, DNA sequences, artworks, and interconnected human/artificial agents ("inforgs") all inhabit and compose the infosphere.',
    teachingTakeaway:
      'Infosphere = totality of reality viewed informationally (analog + biological + digital), NOT just the internet.',
    distractorAnalysis: {
      1: {
        trapName: 'Cyberspace Reduction',
        whyTempting: '"Info-" prefixes suggest Silicon Valley servers.',
        refutation: 'Floridi explicitly differentiates *cyberspace* (digital subset) from the *infosphere* (the encompassing ontocentric environment).',
      },
      2: {
        trapName: 'Conscious-Reader Limit',
        whyTempting: 'Reading seems necessary for understanding information.',
        refutation: 'Floridi’s ontocentrism grants minimal standing to non-conscious informational objects as well.',
      },
      3: {
        trapName: 'IP Property Reduction',
        whyTempting: 'Digital ethics frequently debates copyright.',
        refutation: 'The infosphere is an ontological ethical framework, not a commercial copyright statute.',
      },
    },
  },
  {
    id: 'app-q160',
    number: 160,
    tier: 'Intermediate',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    topic: 'Phase I Healthy-Volunteer Ethics vs. Equipoise',
    sourceAnchor: 'Franklin Miller & Howard Brody (2003); Belmont Report (1979); Benjamin Freedman (1987)',
    stem: 'Why cannot Phase I toxicity trials using healthy paid volunteers be ethically justified by appeal to *clinical equipoise*?',
    options: [
      'Because Phase I trials always enroll incapacitated coma patients who lack consent',
      'Because healthy volunteers receive double the curative therapeutic benefit of the placebo group',
      'Because healthy volunteers need no treatment and face net medical risk without therapeutic benefit—requiring instead strict risk minimization, uncoerced consent, and scientific validity rather than equipoise',
      'Because the Nuremberg Code banned all Phase I safety testing in 1947',
    ],
    correctIndex: 2,
    correctExplanation:
      'Freedman’s clinical equipoise governs randomized *therapeutic* comparisons among patient-subjects expecting care. Healthy Phase I subjects derive zero clinical therapeutic benefit (they are testing pharmacokinetics/maximum tolerated dose), so ethical protection shifts to stringent risk caps, non-coercive compensation, and rigorous informed consent.',
    teachingTakeaway:
      'Clinical equipoise governs *therapeutic* RCTs; healthy-volunteer Phase I safety tests rely on bounded risk + non-therapeutic voluntary consent.',
    distractorAnalysis: {
      0: {
        trapName: 'Subject-Pool Error',
        whyTempting: 'Incapacitated consent is a hot topic in emergency trials.',
        refutation: 'Standard Phase I toxicity trials enroll *competent* healthy volunteers (aside from select oncology Phase I studies in refractory patients).',
      },
      1: {
        trapName: 'Therapeutic Misconception',
        whyTempting: 'Research participants often hope for personal benefit.',
        refutation: 'Healthy Phase I participants have no disease to cure; assuming therapeutic benefit commits the therapeutic misconception.',
      },
      3: {
        trapName: 'Nuremberg Overstatement',
        whyTempting: 'Nuremberg strictly regulates human experiments.',
        refutation: 'Nuremberg Principle 5–6 expressly permits non-therapeutic human experiments provided risks never exceed humanitarian importance and consent is voluntary.',
      },
    },
  },
  {
    id: 'app-q161',
    number: 161,
    tier: 'Intermediate',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    topic: 'Fair Innings vs. Chronological Age Triage',
    sourceAnchor: 'Alan Williams, "Intergenerational Equity: An Exploration of the Fair Innings Argument" (1997); Emanuel et al. (2020)',
    stem: 'What ethical rationale underlies Alan Williams’s "Fair Innings" principle in healthcare allocation and pandemic triage?',
    options: [
      'Everyone deserves an equal opportunity to live through a normal span of life stages, so giving priority to younger patients who have had fewer life-years avoids compounding the misfortune of an early death',
      'Elderly citizens have already contributed taxes and therefore deserve automatic lexical priority over children',
      'Life-saving allocation must disregard prognosis completely and treat older age as morally superior',
      'Medical insurers should auction ventilators to whichever age bracket holds highest savings',
    ],
    correctIndex: 0,
    correctExplanation:
      'Unlike raw utilitarian life-years maximization (which counts future years regardless of past lifespan), the prioritarian *Fair Innings* argument looks *backward* as well as forward: a 25-year-old who dies has missed most life stages, whereas an 85-year-old has enjoyed a full lifespan—making younger-first tie-breaking egalitarian across whole lives.',
    teachingTakeaway:
      'Fair Innings = Egalitarianism across *whole lifetimes* (giving everyone a fair shot at normal life stages).',
    distractorAnalysis: {
      1: {
        trapName: 'Reciprocity Reversal',
        whyTempting: 'Respect for elders and tax contribution feel intuitively appealing.',
        refutation: 'Fair Innings specifically favors the *younger* who haven’t yet received their fair share of life-years.',
      },
      2: {
        trapName: 'Prognosis Erasure',
        whyTempting: 'Egalitarianism resists judging lives.',
        refutation: 'Fair Innings pairs with survival prognosis and directly justifies age-sensitive priority (though risking ageism if misapplied rigidly).',
      },
      3: {
        trapName: 'Market-Auction Fabrication',
        whyTempting: 'Older cohorts typically accumulate more wealth.',
        refutation: 'Williams proposed Fair Innings within publicly funded egalitarian health policy (NHS), rejecting ability-to-pay auctions.',
      },
    },
  },
  {
    id: 'app-q162',
    number: 162,
    tier: 'Intermediate',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    topic: 'Sandel on Enhancement & Solidarity',
    sourceAnchor: 'Michael J. Sandel, The Case Against Perfection (2007), Ch. 5',
    stem: 'Why does Michael Sandel warn in *The Case Against Perfection* that widespread genetic enhancement threatens social solidarity and mutual insurance?',
    options: [
      'Because gene-edited embryos automatically lose legal citizenship under constitutional law',
      'Because geneticists refuse to share public insurance risks with private hospitals',
      'Because enhanced athletes become physically invincible against all accidental injuries',
      'Because as more human traits shift from unchosen "chance" to deliberate parental "choice," society loses the sense of shared vulnerability that motivates the fortunate to support the disadvantaged',
    ],
    correctIndex: 3,
    correctExplanation:
      'Sandel links humility, responsibility, and solidarity: recognizing that even our talents owe largely to unchosen genetic luck ("giftedness") sustains social insurance and compassion. Once meritocracy becomes engineered genetic design, the successful view themselves as self-made and view the disadvantaged as victims of poor parental choices rather than shared fate.',
    teachingTakeaway:
      'Chance -> Choice shifts misfortune into parental blame, eroding the shared sense of unearned luck holding solidarity together.',
    distractorAnalysis: {
      0: {
        trapName: 'Legal Citizenship Fabrication',
        whyTempting: 'Enhancement raises equality debates.',
        refutation: 'Sandel makes a moral-civic argument about social ethos and solidarity, not constitutional citizenship.',
      },
      1: {
        trapName: 'Guild Dispute Distractor',
        whyTempting: 'Health insurance appears in Sandel’s argument.',
        refutation: 'Sandel speaks of *social solidarity* underlying welfare/insurance systems, not geneticists’ business disputes.',
      },
      2: {
        trapName: 'Biological Absurdity',
        whyTempting: 'Athletic enhancement is Sandel’s opening case.',
        refutation: 'Invincibility isn’t the mechanism—shifting *luck* into *blameworthy parental choice* is.',
      },
    },
  },
  {
    id: 'app-q163',
    number: 163,
    tier: 'Intermediate',
    subfield: 'Animal Ethics & Moral Status',
    topic: 'Zoopolis Critique of "Setting Domestic Animals Free"',
    sourceAnchor: 'Sue Donaldson & Will Kymlicka, Zoopolis (2011), Ch. 4–5',
    stem: 'Why do Sue Donaldson and Will Kymlicka reject the proposal that justice requires terminating all domesticated animal lineages rather than integrating them as co-citizens?',
    options: [
      'Because they endorse continuing dairy and meat farming indefinitely under humane welfare labels',
      'Because domesticated animals have co-evolved alongside humans into our shared society, can flourish through non-exploitative agency and social bonding, and deserve institutional inclusion rather than extinction',
      'Because domesticated sheep and dogs would survive better in Arctic tundra without human support',
      'Because only companion dogs possess sentience under *Zoopolis*, whereas cows do not',
    ],
    correctIndex: 1,
    correctExplanation:
      'Against Francione’s abolitionist demand to end domestication completely, Zoopolis argues domestication isn’t inherently degrading if stripped of property status, forced breeding, and slaughter: domesticated animals belong to our mixed political community and can express genuine preference and flourishing as co-citizens.',
    teachingTakeaway:
      'Abolitionists say "End domestication cleanly"; Zoopolis says "End exploitation and property, keep and enfranchise our domesticated co-citizens."',
    distractorAnalysis: {
      0: {
        trapName: 'Humane-Slaughter Confusion',
        whyTempting: 'Keeping cows alive sounds like humane farming.',
        refutation: 'Zoopolis strictly forbids killing or exploiting domesticated animals for meat, dairy, or wool.',
      },
      2: {
        trapName: 'Ecological Ignorance',
        whyTempting: '"Set them free" sounds romantic.',
        refutation: 'Donaldson and Kymlicka explicitly note domesticated animals are *dependent* on human shelter and veterinary care—abandoning them would be cruel neglect.',
      },
      3: {
        trapName: 'Selective Sentience Myth',
        whyTempting: 'Dogs live inside homes while livestock live on farms.',
        refutation: 'Zoopolis classifies rescued/sanctuary farmed animals alongside companion dogs as co-citizens.',
      },
    },
  },
  {
    id: 'app-q164',
    number: 164,
    tier: 'Intermediate',
    subfield: 'Animal Ethics & Moral Status',
    topic: 'Singer on Self-Consciousness & Killing',
    sourceAnchor: 'Peter Singer, Practical Ethics (3rd ed., 2011), Ch. 4–5',
    stem: 'In *Practical Ethics*, why does Peter Singer treat killing a self-conscious being with desires for the future (human or great ape) differently from painlessly killing a non-self-conscious sentient fish?',
    options: [
      'Because fish do not feel pain under any physiological stimulation',
      'Because Singer grants great apes Kantian moral agency capable of signing treaties',
      'Because preference utilitarianism recognizes that a self-conscious being capable of conceiving itself over time holds future-directed preferences thwarted directly by death—whereas a purely momentary sentient creature does not',
      'Because Singer excludes all aquatic organisms from equal consideration of suffering',
    ],
    correctIndex: 2,
    correctExplanation:
      'Under preference utilitarianism, pain matters whenever *any* sentient being suffers, yet the *wrongness of painless killing* intensifies when a being conceives of itself as existing over time and desires future life (which Singer extends to humans, chimpanzees, whales, dolphins, and other self-aware mammals, while warning against painful fishing).',
    teachingTakeaway:
      'Equal consideration of *pain* spans all sentient beings; *killing painlessly* specifically thwarts future-directed biographies in self-conscious persons.',
    distractorAnalysis: {
      0: {
        trapName: 'Pain-Denial Error',
        whyTempting: 'Singer draws a line at self-consciousness for *killing*.',
        refutation: 'Singer explicitly affirms fish feel pain and condemns cruel industrial fishing.',
      },
      1: {
        trapName: 'Kantian-Treaty Confabulation',
        whyTempting: 'Great apes have near-human intelligence.',
        refutation: 'Singer is a utilitarian rejecting Kantian contractualism, not granting apes treaty-signing agency.',
      },
      3: {
        trapName: 'Sentientist Boundary Breach',
        whyTempting: 'Many people ignore fish suffering.',
        refutation: 'Singer explicitly places sentience (including fish) inside the equal-consideration sphere for suffering.',
      },
    },
  },
  {
    id: 'app-q165',
    number: 165,
    tier: 'Intermediate',
    subfield: 'Environmental & Climate Ethics',
    topic: 'Naess’s Apron Diagram & Plural Foundations',
    sourceAnchor: 'Arne Naess, Ecology, Community and Lifestyle (1989); Naess & Sessions, Eight-Point Platform (1985)',
    stem: 'What does Arne Naess’s "Apron Diagram" illustrate about the relationship between personal metaphysics (*ecosophies*) and the 8-point Deep Ecology Platform?',
    options: [
      'Diverse ultimate religious or philosophical worldviews (Christian stewardship, Buddhist non-duality, Spinozist pantheism, Ecosophy T) can all converge on the shared 8-point Deep Ecology Platform and concrete policy actions',
      'Every participant in Deep Ecology must convert strictly to Naess’s personal Ecosophy T before joining protests',
      'Shallow ecology forms the philosophical foundation from which deep ecology derives logically',
      'Science alone deductively dictates political policies without any normative ultimate premises',
    ],
    correctIndex: 0,
    correctExplanation:
      'Naess designed the four-level Apron Diagram deliberately for pluralistic coalition-building: Level 1 (ultimate normative/religious premises like Ecosophy T, Christianity, or Buddhism) -> Level 2 (the shared 8-point Deep Ecology Platform) -> Level 3 (general normative consequences) -> Level 4 (concrete ecological actions).',
    teachingTakeaway:
      'Many Level-1 roots (Buddhism, Christianity, Ecosophy T) feed one Level-2 shared Deep Ecology Platform.',
    distractorAnalysis: {
      1: {
        trapName: 'Dogmatic Monism Trap',
        whyTempting: 'Ecosophy T is Naess’s signature concept.',
        refutation: 'Naess explicitly insisted Ecosophy T is just *his* personal Level-1 formulation, never a mandatory orthodoxy.',
      },
      2: {
        trapName: 'Shallow-Deep Inversion',
        whyTempting: 'Shallow ecology is more politically mainstream.',
        refutation: 'The Apron Diagram maps Deep Ecology’s internal structure, contrasting throughout with Shallow reformism.',
      },
      3: {
        trapName: 'Scientistic Reduction',
        whyTempting: 'Ecology is an empirical science.',
        refutation: 'Naess stresses "ecology as science" cannot yield *oughts* without normative Level-1/Level-2 value premises.',
      },
    },
  },
  {
    id: 'app-q166',
    number: 166,
    tier: 'Intermediate',
    subfield: 'Environmental & Climate Ethics',
    topic: 'Taylor’s Rule of Restitutive Justice',
    sourceAnchor: 'Paul W. Taylor, Respect for Nature (1986), Ch. 4 & 6',
    stem: 'When human actions necessarily harm wild organisms or destroy habitats for vital human needs under Paul Taylor’s framework, what duty does his Rule of *Restitutive Justice* trigger?',
    options: [
      'A purely retrospective apology with zero ecological action once survival justified the harm',
      'A strict duty to restore or make amends to affected wild populations/habitats—such as creating replacement sanctuaries or restoring degraded ecosystems commensurate with the harm inflicted',
      'Financial cash compensation paid solely to local human timber corporations',
      'Permanent abandonment of biocentric individualism in favor of anthropocentric development',
    ],
    correctIndex: 1,
    correctExplanation:
      'Because even justified overrides (self-defense, basic food/housing via Minimum Wrong) still harm organisms possessing equal inherent worth, Taylor’s fourth basic rule and fifth priority principle require *Restitutive Justice*: restoring balance via habitat restoration, sanctuaries, or offsetting environmental repair.',
    teachingTakeaway:
      'Justified harm still leaves a moral debt: Taylor’s Restitutive Justice mandates ecological restoration wherever basic needs force interference.',
    distractorAnalysis: {
      0: {
        trapName: 'Empty-Regret Reduction',
        whyTempting: 'Justified necessity might seem to cancel further duties.',
        refutation: 'Taylor demands concrete compensatory environmental restoration, never empty regret.',
      },
      2: {
        trapName: 'Anthropocentric Misdirection',
        whyTempting: 'Legal restitution normally pays human plaintiffs.',
        refutation: 'Biocentric restitutive justice aims directly at restoring wild living communities themselves.',
      },
      3: {
        trapName: 'Theory Collapse',
        whyTempting: 'Allowing human construction looks like anthropocentrism.',
        refutation: 'Restitutive justice keeps biocentric respect intact *precisely by* demanding repair after unavoidable human intrusion.',
      },
    },
  },
  {
    id: 'app-q167',
    number: 167,
    tier: 'Intermediate',
    subfield: 'General Jurisprudence & Legal Authority',
    topic: 'Hart’s Soft Paternalism vs. Mill & Devlin',
    sourceAnchor: 'H.L.A. Hart, Law, Liberty, and Morality (1963); J.S. Mill, On Liberty (1859)',
    stem: 'Where did H.L.A. Hart notably depart from J.S. Mill’s strict anti-paternalism in *Law, Liberty, and Morality*, while uniting with Mill against Lord Devlin?',
    options: [
      'Hart agreed with Devlin that private blasphemy must be imprisoned to preserve social cohesion',
      'Hart rejected every restriction on hard narcotics even for uninformed children',
      'Hart replaced the Harm Principle entirely with Kelsen’s sanction-based Grundnorm',
      'Hart defended modest paternalism (such as restricting unsafe drugs or unfree impulsive self-harm when consent is impaired or ill-informed) while firmly rejecting Devlin’s legal moralism',
    ],
    correctIndex: 3,
    correctExplanation:
      'While Mill famously forbade interfering for a competent adult’s "own good" (aside from the temporary unsafe-bridge warning), Hart observed in 1963 that modern societies widely accept limited paternalistic safeguards (narcotics controls, seatbelt rules, cooling-off guards) protecting weakened rational choice—without conceding Devlin’s claim to enforce sheer majority morals.',
    teachingTakeaway:
      'Hart vs. Devlin ≠ Hart = 100% pure Mill: Hart accepted modest *paternalism* for unfree/impulsive self-harm while fiercely opposing *legal moralism*.',
    distractorAnalysis: {
      0: {
        trapName: 'Devlin Alignment Inversion',
        whyTempting: 'Hart defended some limits on liberty.',
        refutation: 'Hart’s 1963 book is the canonical liberal refutation of Devlin’s *Enforcement of Morals*.',
      },
      1: {
        trapName: 'Hyper-Libertarian Assimilation',
        whyTempting: 'Conflates Hart cleanly with pure Millian libertarianism.',
        refutation: 'Hart explicitly criticized Mill’s blanket ban on paternalism as unrealistic regarding modern drug and safety legislation.',
      },
      2: {
        trapName: 'Positivist Category Mix',
        whyTempting: 'Both Hart and Kelsen are positivists.',
        refutation: 'The Hart-Devlin debate concerns *critical morality of criminalization*, not legal validity.',
      },
    },
  },
  {
    id: 'app-q168',
    number: 168,
    tier: 'Intermediate',
    subfield: 'General Jurisprudence & Legal Authority',
    topic: 'Dworkin: Conventionalism & Pragmatism',
    sourceAnchor: 'Ronald Dworkin, Law’s Empire (1986), Ch. 4–5',
    stem: 'In *Law’s Empire*, how does Ronald Dworkin contrast his preferred view (*Law as Integrity*) against its two main interpretive rivals, *Conventionalism* and *Pragmatism*?',
    options: [
      'Conventionalism mirrors natural law, while Pragmatism mirrors divine command theory',
      'Integrity denies judges ever consult prior statutes, whereas Conventionalism invents rights freely',
      'Conventionalism treats past political decisions as exhausting law only where explicit conventions exist (leaving gaps to discretion), Pragmatism ignores past integrity except as strategic instruments for future welfare, whereas Integrity enforces coherent underlying principles extending across history',
      'Pragmatism insists judges obey prior precedent blindly regardless of disastrous consequences',
    ],
    correctIndex: 2,
    correctExplanation:
      'Dworkin maps three rival conceptions of law’s justifying point: *Conventionalism* (positivist-style fidelity strictly to explicit past conventions to ensure notice), *Pragmatism* (forward-looking policy optimization treating rights as instrumental illusions), and *Law as Integrity* (viewing the community as governed by one coherent moral-political scheme of principle).',
    teachingTakeaway:
      'Conventionalism looks *only* to explicit past rules; Pragmatism looks *only* to future effects; Integrity binds past and future via *principle*.',
    distractorAnalysis: {
      0: {
        trapName: 'Wrong Tradition Labels',
        whyTempting: 'Links historical school labels roughly.',
        refutation: 'Conventionalism is Dworkin’s reconstructed interpretivist rendition of positivism, and Pragmatism aligns with realism/law-and-economics.',
      },
      1: {
        trapName: 'Integrity Inversion',
        whyTempting: 'Reverses Integrity’s strict *fit* requirement.',
        refutation: 'Integrity requires strong *fit* with institutional history; it never ignores statutes.',
      },
      3: {
        trapName: 'Pragmatism Definition Reversal',
        whyTempting: 'Everyday "pragmatic" sounds cautious.',
        refutation: 'Legal Pragmatism refuses to let past decisions bind judges independently whenever breaking precedent yields better future utility.',
      },
    },
  },
  {
    id: 'app-q169',
    number: 169,
    tier: 'Intermediate',
    subfield: 'Punishment, Criminal & Tort Justice',
    topic: 'Strict Liability vs. Mens Rea',
    sourceAnchor: 'H.L.A. Hart, Punishment and Responsibility (1968), Ch. 2 & 6; R.A. Duff (2005)',
    stem: 'Why do criminal-law theorists strongly resist extending *strict liability* (conviction without proof of *mens rea*—intent, recklessness, or negligence) from minor regulatory fines to serious felonies carrying imprisonment and moral stigma?',
    options: [
      'Because punishing blameless accidental conduct with severe stigma violates fair notice, treats citizens merely as means to deterrence, and severs punishment from moral culpability',
      'Because strict liability forbids corporations from paying civil damages in environmental spills',
      'Because *mens rea* applies exclusively to juvenile offenders in restorative circles',
      'Because proving *actus reus* becomes legally unnecessary once *mens rea* is required',
    ],
    correctIndex: 0,
    correctExplanation:
      'While public-welfare regulatory infractions (like mislabeled food weights or parking limits) sometimes use strict liability for administrative speed, Hart and Duff emphasize that imposing grave criminal stigma and prison without fault violates the distributive fairness guarantee that individuals had a fair capacity and opportunity to conform to law.',
    teachingTakeaway:
      'Strict liability removes *mens rea*—acceptable only in light regulatory administration, unjustifiable in stigmatizing felonies.',
    distractorAnalysis: {
      1: {
        trapName: 'Civil-Criminal Mix',
        whyTempting: 'Strict liability *is* widely accepted in environmental/ultra-hazardous tort damages.',
        refutation: 'Strict liability expands rather than forbids corporate tort compensation; the controversy lies in *criminal* imprisonment without fault.',
      },
      2: {
        trapName: 'Jurisdictional Fabrication',
        whyTempting: 'Mens rea relates to mental capacity.',
        refutation: '*Mens rea* is the bedrock requirement of standard *adult* criminal liability.',
      },
      3: {
        trapName: 'Actus-Reus Erasure',
        whyTempting: 'Confuses the two Latin criminal elements.',
        refutation: 'Standard crime requires *both* voluntary wrongful conduct (*actus reus*) AND guilty mental state (*mens rea*).',
      },
    },
  },
  {
    id: 'app-q170',
    number: 170,
    tier: 'Intermediate',
    subfield: 'Punishment, Criminal & Tort Justice',
    topic: 'Duff’s Secular Penance vs. Incapacitation',
    sourceAnchor: 'R.A. Duff, Punishment, Communication, and Community (2001), Ch. 3',
    stem: 'Why does R.A. Duff insist that criminal punishment is fundamentally distorted if framed merely as *incapacitation* (analogous to quarantining infectious carriers) rather than communicative secular penance?',
    options: [
      'Because infectious quarantines violate Mill’s Harm Principle universally',
      'Because incapacitation treats moral citizens merely as dangerous tools or diseased carriers—whereas communicative punishment addresses the offender as a rational civic member capable of grasping why the act was wrong through secular penance',
      'Because communicative punishment guarantees offenders immediately confess voluntarily without trials',
      'Because Duff opposes imposing any proportional community service or prison burdens whatsoever',
    ],
    correctIndex: 1,
    correctExplanation:
      'Treating wrongdoers merely as defective hazards to neutralize bypasses their moral agency. Duff insists liberal criminal law must speak *to* offenders as responsible fellow citizens—using proportional hard treatment as secular penance inviting understanding, remorse, and civic reconciliation.',
    teachingTakeaway:
      'Quarantine treats bodies as hazards; Duff’s secular penance treats offenders as responsible fellow citizens owed moral dialogue.',
    distractorAnalysis: {
      0: {
        trapName: 'Harm-Principle Inversion',
        whyTempting: 'Quarantine limits personal liberty.',
        refutation: 'Preventing infectious contagion *is* a textbook valid application of Mill’s Harm Principle—Duff’s point is that *crime* differs morally from contagious disease.',
      },
      2: {
        trapName: 'Coerced-Confession Confusion',
        whyTempting: 'Repentance sounds like forced confession.',
        refutation: 'Duff defends rigorous trial rights and stresses secular penance *invites* voluntary remorse without demanding coerced or insincere internal conversion.',
      },
      3: {
        trapName: 'Hard-Treatment Denial',
        whyTempting: 'Secular penance sounds purely verbal.',
        refutation: 'Duff explicitly defends *hard treatment* (community service, fines, proportionate imprisonment) as the necessary concrete vehicle carrying communicative weight.',
      },
    },
  },
  {
    id: 'app-q171',
    number: 171,
    tier: 'Intermediate',
    subfield: 'Just War Theory & Intervention',
    topic: 'Walzer’s Three Exceptions to Non-Intervention',
    sourceAnchor: 'Michael Walzer, Just and Unjust Wars (1977), Ch. 6 ("Interventions")',
    stem: 'In *Just and Unjust Wars*, while Michael Walzer defends a strong presumption against foreign military intervention to respect self-determination, which three exceptions justify crossing sovereign borders?',
    options: [
      'Trade tariffs, non-democratic tax rates, and currency devaluation',
      'Protecting domestic corporate oil concessions, ideological promotion, and preemptive trade sanctions',
      'Religious conversion, territorial expansion, and historic ancestral claims',
      'Supporting an established national secession/liberation movement, counter-intervening against prior foreign meddling, and halting mass atrocities that "shock the moral conscience of mankind"',
    ],
    correctIndex: 3,
    correctExplanation:
      'Modifying Mill’s non-interventionism, Walzer allows crossing borders strictly to let a genuine secessionist community fight free, to restore a level playing field when another foreign power already intervened in a civil war, or to stop mass slaughter, enslavement, or expulsion.',
    teachingTakeaway:
      'Walzer’s 3 Intervention Exceptions: Secession struggle, Counter-intervention against foreign meddling, and Conscience-shocking mass atrocities.',
    distractorAnalysis: {
      0: {
        trapName: 'Economic-Grievance Distractor',
        whyTempting: 'Economic instability causes conflict.',
        refutation: 'Non-violent economic disputes never justify armed border invasion under Just War Theory.',
      },
      1: {
        trapName: 'Imperialist Expansionism',
        whyTempting: 'Great powers routinely invoke strategic/resource interests.',
        refutation: 'Walzer’s Legalist Paradigm strictly forbids armed aggression for commercial resources or ideological preference.',
      },
      2: {
        trapName: 'Pre-Modern Conquest Rationales',
        whyTempting: 'Historical wars invoked religion and ancestral land.',
        refutation: 'Modern Just War Theory explicitly outlaws religious conquest and historical territorial revanchism.',
      },
    },
  },
  {
    id: 'app-q172',
    number: 172,
    tier: 'Intermediate',
    subfield: 'Business, Engineering, Information & Research Ethics',
    topic: 'Bowie’s Universal Law Test Against Fraud',
    sourceAnchor: 'Norman E. Bowie, Business Ethics: A Kantian Perspective (1999), Ch. 2',
    stem: 'Using Kant’s Formula of Universal Law, how does Norman Bowie demonstrate that commercial bribery, breach of contract, and deceptive fine print are inherently irrational and immoral business practices?',
    options: [
      'Because corporate compliance officers enforce higher federal prison sentences for deception',
      'Because utilitarian focus groups consistently prefer smiling corporate mascots',
      'Because universalizing the maxim "break contracts or deceive buyers whenever profitable" destroys the very public trust that makes contracts and market transactions possible—creating a *contradiction in conception*',
      'Because Milton Friedman explicitly outlawed all corporate advertising budgets',
    ],
    correctIndex: 2,
    correctExplanation:
      'Bowie shows commercial fraud fails Kant’s strictest test (contradiction in conception): a deceptive contract works *only* because most people still trust contracts. If everyone adopted the maxim to deceive whenever profitable, no buyer or supplier would trust contracts—and the practice collapses into logical self-defeat.',
    teachingTakeaway:
      'Fraud free-rides on trust: universalize it, and commercial markets collapse—Bowie’s pure Kantian proof against commercial deception.',
    distractorAnalysis: {
      0: {
        trapName: 'Prudential-Penalty Reduction',
        whyTempting: 'Fear of jail deters fraud.',
        refutation: 'Kantian Universal Law tests *rational self-contradiction of the maxim*, independent of whether enforcement officers catch you.',
      },
      1: {
        trapName: 'Empirical-Preference Swap',
        whyTempting: 'Marketing cares about brand likability.',
        refutation: 'Bowie grounds duties in categorical rational necessity, not consumer focus groups.',
      },
      3: {
        trapName: 'Friedman Fabrication',
        whyTempting: 'Both Friedman and Bowie bar fraud.',
        refutation: 'Friedman never outlawed advertising—and Bowie’s proof rests on Kant’s Categorical Imperative, not Friedman’s essays.',
      },
    },
  },
  {
    id: 'app-q173',
    number: 173,
    tier: 'Advanced',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    topic: 'Pediatric Refusal vs. State Parens Patriae',
    sourceAnchor: 'Beauchamp & Childress, Principles of Biomedical Ethics, Ch. 4–5; Prince v. Massachusetts (1944)',
    stem: 'Why do courts and clinical bioethicists routinely authorize life-saving blood transfusions for a minor child over the religious objection of competent parents, even while upholding a competent adult’s right to refuse the identical transfusion for themselves?',
    options: [
      'Because minors are regarded as property of hospital ethics committees rather than families',
      'Because parental autonomy does not extend to imposing fatal, irreversible harm on a non-autonomous minor—under the Best Interests standard and *parens patriae*, beneficence protects the child’s open future until they reach adult autonomy',
      'Because Beauchamp and Childress hold that religious beliefs forfeit all respect inside hospitals',
      'Because pediatric patients hold zero moral status until reaching age eighteen',
    ],
    correctIndex: 1,
    correctExplanation:
      'In *Prince v. Massachusetts*, the court declared parents may make martyrs of themselves, not of their children. While adult refusal reflects autonomous self-determination, parental proxy refusal of low-risk, life-saving pediatric care violates the child’s Best Interests and forecloses their capacity ever to exercise religious autonomy later.',
    teachingTakeaway:
      'Self-harm vs. proxy harm to a dependent child: competent adults may refuse for themselves, never dictate preventable death for a minor.',
    distractorAnalysis: {
      0: {
        trapName: 'Statist Caricature',
        whyTempting: 'Overriding parents feels intrusive.',
        refutation: 'Clinicians honor vast parental discretion; *parens patriae* intervenes narrowly only for grave, preventable, life/limb-threatening harm.',
      },
      2: {
        trapName: 'Anti-Religious Misreading',
        whyTempting: 'Religious beliefs are overridden here.',
        refutation: 'Bioethics fiercely protects the *adult* Jehovah’s Witness’s religious refusal precisely out of respect for religious autonomy.',
      },
      3: {
        trapName: 'Status Inversion',
        whyTempting: 'Minors lack full legal competence.',
        refutation: 'The state intervenes *specifically because* children possess full moral standing and cannot defend their own life.',
      },
    },
  },
  {
    id: 'app-q174',
    number: 174,
    tier: 'Advanced',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    topic: 'Thomson on Eviction vs. Post-Detachment Death',
    sourceAnchor: 'Judith Jarvis Thomson, "A Defense of Abortion" (1971)',
    stem: 'At the conclusion of "A Defense of Abortion," what strict moral limit does Judith Jarvis Thomson draw regarding a fetus that happens to survive detachment from the pregnant person’s body?',
    options: [
      'She argues that while a pregnant person has no obligation to sustain the fetus’s life using their body, they have *no right to ensure the fetus’s death* if it can be detached alive and safely cared for',
      'She insists parents hold an absolute right to demand the death of a surviving viable infant after delivery',
      'She retracts her violinist analogy whenever safe painless incubation fails',
      'She argues third parties may kill surviving violinists whenever organ space is scarce',
    ],
    correctIndex: 0,
    correctExplanation:
      'Thomson is remarkably precise: the violinist case grants a right *not to supply one’s body*—never a right to *seek the violinist’s death* if unplugging leaves him alive. Thus abortion justifies severing bodily support, not killing an already detached, viable baby.',
    teachingTakeaway:
      'Bodily autonomy = right to *detach/evict*, NOT a right to guarantee the *death* of a viable survivor post-separation.',
    distractorAnalysis: {
      1: {
        trapName: 'Infanticide Confabulation',
        whyTempting: 'Critics sometimes lump abortion defenses with infanticide.',
        refutation: 'Thomson expressly draws the line against killing a detached survivor in the closing pages of her 1971 paper.',
      },
      2: {
        trapName: 'Violinist Retraction Error',
        whyTempting: 'Early pregnancy abortion cannot detach a viable fetus.',
        refutation: 'Thomson maintains the violinist defense applies fully wherever pregnancy cannot terminate safely for the fetus.',
      },
      3: {
        trapName: 'Violinist Extension Absurdity',
        whyTempting: 'Randomly extends violinist analogies.',
        refutation: 'Thomson defends bodily self-determination, never gratuitous killing of detached persons.',
      },
    },
  },
  {
    id: 'app-q175',
    number: 175,
    tier: 'Advanced',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    topic: 'Bostrom vs. Kass on Repugnance & Enhancement',
    sourceAnchor: 'Leon Kass, "The Wisdom of Repugnance" (1997); Nick Bostrom & Toby Ord, "The Reversal Test" (2006)',
    stem: 'How do Nick Bostrom and Toby Ord’s "Reversal Test" and enhancement analysis directly challenge Leon Kass’s "Wisdom of Repugnance" against genetic and cognitive enhancement?',
    options: [
      'They claim disgust emotions are infallible rational proofs whenever novel medical technology triggers them',
      'They argue human cognitive capacities are already metaphysically optimal, proving enhancement impossible',
      'They contend Kass’s *status quo bias* relies on visceral disgust—so asking "Would we want to *lower* intelligence or healthspan down to what we’d lose by refusing enhancement?" exposes irrational attachment to the arbitrary status quo',
      'They propose outlawing human reproduction until artificial wombs replace natural childbirth universally',
    ],
    correctIndex: 2,
    correctExplanation:
      'Kass argued deep emotional repugnance ("the yuck factor") often tracks deep pre-rational wisdom about human dignity (e.g., against cloning). Bostrom and Ord’s *Reversal Test* exposes status-quo bias: if someone objects to raising IQ or healthy memory slightly, ask whether *lowering* current baseline IQ by the exact same amount would be good—if both raising and lowering seem bad, status-quo bias is likely driving the verdict.',
    teachingTakeaway:
      'Bostrom & Ord’s Reversal Test: if changing trait X up AND down both trigger alarm, suspect irrational *status-quo bias* rather than deep moral wisdom.',
    distractorAnalysis: {
      0: {
        trapName: 'Kass Alignment Inversion',
        whyTempting: 'Quotes Kass’s own defense of repugnance.',
        refutation: 'Bostrom and Ord critique Kass’s appeal to repugnance precisely because visceral "yuck" historically opposed anesthesia, IVF, and organ transplants.',
      },
      1: {
        trapName: 'Panglossian Optimality',
        whyTempting: 'Evolutionary design seems well-tuned.',
        refutation: 'Evolution optimizes reproductive fitness, not human flourishing or longevity—the whole basis of Bostrom’s critique.',
      },
      3: {
        trapName: 'Sci-Fi Overstatement',
        whyTempting: 'Transhumanism explores artificial gestation.',
        refutation: 'The Reversal Test is a conceptual diagnostic against status-quo bias, never a mandate banning natural birth.',
      },
    },
  },
  {
    id: 'app-q176',
    number: 176,
    tier: 'Advanced',
    subfield: 'Animal Ethics & Moral Status',
    topic: 'Nussbaum’s Species-Norm Flourishing vs. Utilitarianism',
    sourceAnchor: 'Martha C. Nussbaum, Frontiers of Justice (2006), Ch. 6',
    stem: 'In Martha Nussbaum’s animal capabilities theory, why does the "species norm" play an essential normative role rather than treating every capability identically across humans, elephants, and birds?',
    options: [
      'Because Nussbaum believes biological evolution grants human primates total license to eat non-mammals',
      'Because an animal cannot be wronged unless it fails to pass human college literacy standards',
      'Because flourishing is realized differently by distinct forms of life: denying flight to an eagle or herd migration to an elephant constitutes capability deprivation relative to that creature’s characteristic form of flourishing, even though humans don’t miss wings',
      'Because species norms allow zoos to cage solitary migratory animals provided visitors enjoy viewing them',
    ],
    correctIndex: 2,
    correctExplanation:
      'Nussbaum carefully pairs cross-species political justice with biological specificity: you don’t need voting rights for chimpanzees or flying rights for humans, yet each creature’s characteristic species form defines what bodily integrity, mobility, play, and affiliation require for a dignified animal life.',
    teachingTakeaway:
      'Equal dignity ≠ identical physical capabilities: the *species norm* sets each creature’s baseline threshold for dignified flourishing.',
    distractorAnalysis: {
      0: {
        trapName: 'Dietary License Fabrication',
        whyTempting: 'Some capability thinkers discuss humane farming.',
        refutation: 'Nussbaum strictly prohibits killing animals for unnecessary culinary food and defends marine/avian creatures alike.',
      },
      1: {
        trapName: 'Anthropocentric Standard Swap',
        whyTempting: 'Capabilities originated in human development.',
        refutation: 'Using *human* literacy to judge eagles would destroy the exact point of species-norm tailoring.',
      },
      3: {
        trapName: 'Zoo-Entertainment Justification',
        whyTempting: 'Zoos claim species conservation.',
        refutation: 'Depriving social migratory animals of herd space violates Nussbaum’s mobility and affiliation capabilities.',
      },
    },
  },
  {
    id: 'app-q177',
    number: 177,
    tier: 'Advanced',
    subfield: 'Animal Ethics & Moral Status',
    topic: 'Zoopolis on Wild Disaster Aid vs. Predator Policing',
    sourceAnchor: 'Sue Donaldson & Will Kymlicka, Zoopolis (2011), Ch. 6',
    stem: 'Under Donaldson and Kymlicka’s *Zoopolis*, how should humans distinguish permissible *disaster assistance* to wild animals from impermissible *paternalistic colonization* of sovereign wild communities?',
    options: [
      'Respecting wild sovereignty prohibits large-scale imperial re-engineering of predator-prey food webs or domestication, while allowing targeted, non-intrusive aid (such as rescuing animals stranded by human oil spills or natural disasters and oral wildlife vaccination) that leaves wild autonomy intact',
      'Wild sovereignty prohibits humans from ever rescuing stranded whales or extinguishing accidental forest fires',
      'Wild sovereignty requires building urban municipal police stations inside wilderness preserves to arrest wolves',
      'Humans must leave wilderness untouched only until every carnivore is bioengineered into a herbivore',
    ],
    correctIndex: 0,
    correctExplanation:
      'Just as respecting neighboring sovereign nations forbids invading to micromanage their social structure yet permits humanitarian aid during floods or epidemics (like rabies vaccination drops), Zoopolis pairs non-imperial respect for wild communities with targeted compassionate assistance that restores rather than displaces wild self-regulation.',
    teachingTakeaway:
      'Zoopolis Sovereignty heuristic: Aid disasters like a good neighbor without colonizing or micromanaging wild ecosystems.',
    distractorAnalysis: {
      1: {
        trapName: 'Hands-Off Absolutism',
        whyTempting: 'Non-interference sounds strictly laissez-faire.',
        refutation: 'Zoopolis explicitly criticizes rigid "hands-off" rules that refuse harmless life-saving rescues during disasters.',
      },
      2: {
        trapName: 'Predator-Policing Absurdity',
        whyTempting: 'Satirizes extending domestic citizen protection to wild prey.',
        refutation: 'Donaldson and Kymlicka explicitly condemn treating wild predators like criminal citizens.',
      },
      3: {
        trapName: 'Bioengineering Mandate',
        whyTempting: 'Reflects fringe sci-fi wild-suffering speculation.',
        refutation: 'Zoopolis strongly opposes radical genetic colonization of sovereign wild species.',
      },
    },
  },
  {
    id: 'app-q178',
    number: 178,
    tier: 'Advanced',
    subfield: 'Environmental & Climate Ethics',
    topic: 'Guha vs. Naess’s Own Anti-Class Posture',
    sourceAnchor: 'Ramachandra Guha (1989); Arne Naess, "The Shallow and the Deep, Long-Range Ecology Movement" (1973)',
    stem: 'Why does comparing Ramachandra Guha’s 1989 critique with Arne Naess’s original 1973 manifesto reveal an important historical irony inside Deep Ecology?',
    options: [
      'Naess’s 1973 essay advocated fencing off Indian villages for wealthy American hunters',
      'While Guha rightly attacked American wilderness preservationists for ignoring global inequality and overconsumption, Naess’s own 1973 summary had explicitly included an "anti-class posture," local decentralization, and global equity that many North American followers sidelined',
      'Guha endorsed corporate industrial strip-mining in order to criticize Naess’s anti-class posture',
      'Both Guha and Naess advocated abandoning agrarian communities in favor of total urban automation',
    ],
    correctIndex: 1,
    correctExplanation:
      'Point 6 of Naess’s original 1973 summary explicitly warns against exploitation and class domination, linking deep ecology to Third World fairness. Guha himself acknowledged targeting *American* deep ecologists (like Foreman’s Earth First! rhetoric) who turned deep ecology into an apolitical wilderness cult.',
    teachingTakeaway:
      'Read Naess’s 1973 Point 6 carefully: Norwegian Deep Ecology included an *anti-class posture*—it was North American wilderness rhetoric that erased social justice.',
    distractorAnalysis: {
      0: {
        trapName: 'Historical Inversion',
        whyTempting: 'Projects Project Tiger policies onto Naess.',
        refutation: 'Naess was a Gandhian egalitarian supporting local community autonomy worldwide.',
      },
      2: {
        trapName: 'Development Caricature',
        whyTempting: 'Frames Global South critiques as anti-environmental.',
        refutation: 'Guha pioneered peasant ecological history and condemned destructive industrial mining equally.',
      },
      3: {
        trapName: 'Urban-Automation Fabrication',
        whyTempting: 'Modernists sometimes favor high-tech urbanization.',
        refutation: 'Both Guha and Naess defended rural ecological balance and small-scale autonomy.',
      },
    },
  },
  {
    id: 'app-q179',
    number: 179,
    tier: 'Advanced',
    subfield: 'Environmental & Climate Ethics',
    topic: 'Rolston on Species Duties vs. Individual Organisms',
    sourceAnchor: 'Holmes Rolston III, Environmental Ethics (1988), Ch. 4',
    stem: 'Why does Holmes Rolston III argue that killing two of the last surviving wild California condors is a categorically graver moral tragedy than killing two common deer from an overabundant herd?',
    options: [
      'Because condors possess significantly higher mammalian pain receptors than deer',
      'Because federal fines for condor poaching carry higher monetary penalties than deer tags',
      'Because individual condors hold rational human-like moral agency whereas deer do not',
      'Because *species* represent distinct historical evolutionary lines of biological information and ongoing speciation—so extinguishing a species constitutes "superkilling" by ending an entire generative lineage',
    ],
    correctIndex: 3,
    correctExplanation:
      'Individualist animal rights (Regan/Taylor) struggle to explain why killing one endangered butterfly or condor is far worse than killing an equally sentient common organism, since species aren’t conscious individuals. Rolston solves this by recognizing *species* as historical dynamical forms ("superkilling" terminates an irreplaceable narrative of evolutionary achievement).',
    teachingTakeaway:
      'Killing a token = ending one life; Extinguishing a species = "superkilling" an entire irreplaceable evolutionary narrative (Rolston).',
    distractorAnalysis: {
      0: {
        trapName: 'Sentience-Scale Fabrication',
        whyTempting: 'Pain intensity matters in sentientism.',
        refutation: 'Birds don’t feel greater pain than mammals; the asymmetry lies in *species rarity and evolutionary lineage*.',
      },
      1: {
        trapName: 'Positive-Law Reduction',
        whyTempting: 'Endangered Species Acts impose steep fines.',
        refutation: 'Rolston explains the *moral* ground explaining *why* Endangered Species Acts ought to exist—not vice versa.',
      },
      2: {
        trapName: 'Cognitive Fabrication',
        whyTempting: 'Raptors exhibit sharp vision.',
        refutation: 'Neither condors nor deer possess human moral agency.',
      },
    },
  },
  {
    id: 'app-q180',
    number: 180,
    tier: 'Advanced',
    subfield: 'General Jurisprudence & Legal Authority',
    topic: 'Raz’s Pre-Emption Applied to Mistaken Directives',
    sourceAnchor: 'Joseph Raz, The Morality of Freedom (1986), Ch. 3',
    stem: 'Suppose an authoritative highway safety agency sets a valid 55 mph speed limit that generally prevents fatal crashes (satisfying Raz’s Normal Justification Thesis overall), yet on a specific clear dry night driving 62 mph feels privately safe to a skilled driver. Under Raz’s *Pre-emption Thesis*, why must the driver still obey 55 mph?',
    options: [
      'Because the agency’s speed limit possesses infallibility on every single roadway at every minute',
      'Because the driver risks social ostracism from fellow commuters even on an empty road',
      'Because an authoritative directive functions as an *exclusionary reason* pre-empting private first-order recalculation—even when the directive happens to be suboptimal in an isolated instance, so long as it isn’t clearly outside authority or grossly catastrophic',
      'Because Joseph Raz rejects any distinction between justified authority and brute sovereign intimidation',
    ],
    correctIndex: 2,
    correctExplanation:
      'Raz illustrates pre-emption precisely via fallible arbitration: if subjects only obeyed rules whenever their private assessment independently agreed with the rule, authority would make zero practical difference! Pre-emptive exclusionary force binds precisely in clear ordinary cases *despite* minor disagreement—though "great clear mistakes" or monstrous injustice defeat NJT.',
    teachingTakeaway:
      'If you only obey authority when you privately agree, authority does zero work—exclusionary reasons bind *even when* you’d privately tweak the call.',
    distractorAnalysis: {
      0: {
        trapName: 'Infallibility Fallacy',
        whyTempting: 'Exclusionary compliance sounds like treating officials as infallible.',
        refutation: 'Raz explicitly grants authorities err in particular cases; NJT requires *overall* superior compliance, not infallibility.',
      },
      1: {
        trapName: 'Social-Pressure Reduction',
        whyTempting: 'Peer norms regulate behavior.',
        refutation: 'Empty-road compliance turns on normative pre-emption, not bystander embarrassment.',
      },
      3: {
        trapName: 'Austinian Collapse',
        whyTempting: 'Unquestioned obedience looks coercive.',
        refutation: 'Raz’s entire Service Conception carefully grounds *rational* exclusionary compliance, never fear of gunmen.',
      },
    },
  },
  {
    id: 'app-q181',
    number: 181,
    tier: 'Advanced',
    subfield: 'General Jurisprudence & Legal Authority',
    topic: 'Kelsen’s Imputation (Zurechnung) vs. Psychological Command',
    sourceAnchor: 'Hans Kelsen, Pure Theory of Law (1960), Ch. 1 & 3',
    stem: 'Why does Hans Kelsen reject John Austin’s claim that a legal rule is a *psychological command* of a sovereign, proposing instead a normative "imputation" (*Zurechnung*) linking legal conditions to official sanctions?',
    options: [
      'Because a physical act of will ("Pay taxes!") vanishes once legislators die or forget—whereas a legal *norm* endures as an objective scheme of *imputation* ("If condition X occurs, sanction Y *ought* to follow") empowering officials across time',
      'Because Austin forgot to consult Thomistic natural law texts on divine grace',
      'Because Kelsen argued criminal courts should abolish all coercive sanctions immediately',
      'Because only trial juries, never parliaments, can enact general normative statutes',
    ],
    correctIndex: 0,
    correctExplanation:
      'Like Hart (though via neo-Kantian norm-logic rather than social practices), Kelsen exposes why Austin’s psychological "command" fails: a statute enacted by a long-dead parliament binds living citizens not because anyone currently holds a mental wish, but because valid legal norms establish objective *imputation* (*If delicts occur, officials ought to impose sanctions*) inside the *Stufenbau*.',
    teachingTakeaway:
      'Commands die when the commander blinks or dies; Kelsenian *norms* persist as objective schemes of *ought-imputation*.',
    distractorAnalysis: {
      1: {
        trapName: 'Natural Law Confusion',
        whyTempting: 'Critiquing Austin can look anti-positivist.',
        refutation: 'Kelsen is a strict positivist who expels natural law alongside psychology.',
      },
      2: {
        trapName: 'Sanction-Elimination Inversion',
        whyTempting: 'Contrasts Kelsen with Austin.',
        refutation: 'Unlike Hart (who included non-sanction power-conferring rules), Kelsen famously regarded *all* complete legal norms as authorizing coercive sanctions!',
      },
      3: {
        trapName: 'Institutional Error',
        whyTempting: 'Juries decide facts.',
        refutation: 'Parliaments sit high inside Kelsen’s legislative *Stufenbau* hierarchy.',
      },
    },
  },
  {
    id: 'app-q182',
    number: 182,
    tier: 'Advanced',
    subfield: 'General Jurisprudence & Legal Authority',
    topic: 'Llewellyn’s Thrust and Parry Canons',
    sourceAnchor: 'Karl Llewellyn, "Remarks on the Theory of Appellate Decision and the Rules or Canons About How Statutes Are to Be Construed" (1950)',
    stem: 'What point did Karl Llewellyn demonstrate in his famous paired table ("Thrust and Parry") listing twenty-eight rival canons of statutory interpretation side-by-side?',
    options: [
      'That statutory language is completely meaningless gibberish preventing all social coordination',
      'That for nearly every orthodox formalist canon of interpretation ("Thrust"), an equally accepted counter-canon ("Parry") exists—proving judicial outcomes turn on substantive "situation-sense" and judgment rather than mechanical canon deduction',
      'That appellate judges routinely decide cases by flipping silver coins inside chambers',
      'That statutory canons only bind trial witnesses rather than supreme courts',
    ],
    correctIndex: 1,
    correctExplanation:
      'Llewellyn paired canons like "A statute cannot go beyond its text" (*Thrust*) against "To effect its purpose a statute may be implemented beyond its text" (*Parry*). Far from claiming judicial anarchy (notice Llewellyn emphasized *reckonable* institutional *situation-sense*!), he proved mechanical formalist deduction is an illusion.',
    teachingTakeaway:
      'Llewellyn’s Thrust & Parry: rival orthodox canons cancel mechanical deduction—forcing judges to exercise contextual *situation-sense*.',
    distractorAnalysis: {
      0: {
        trapName: 'Radical Nihilist Caricature',
        whyTempting: 'Realism is stereotyped as "anything goes."',
        refutation: 'Llewellyn explicitly defended predictable commercial predictability ("Grand Style" situation-sense) over nihilism.',
      },
      2: {
        trapName: 'Breakfast/Coin Parody',
        whyTempting: 'Caricatures Legal Realism as pure caprice.',
        refutation: 'Llewellyn analyzed structured *legal craft and commercial practice*, never coin flips.',
      },
      3: {
        trapName: 'Jurisdictional Error',
        whyTempting: 'Applies canons to wrong courtroom actors.',
        refutation: 'Statutory interpretation canons govern appellate judicial opinions.',
      },
    },
  },
  {
    id: 'app-q183',
    number: 183,
    tier: 'Advanced',
    subfield: 'Punishment, Criminal & Tort Justice',
    topic: 'Rawls’s "Two Concepts of Rules" & Telishment',
    sourceAnchor: 'John Rawls, "Two Concepts of Rules" (Philosophical Review, 1955)',
    stem: 'How does John Rawls’s distinction between justifying a *social practice* and justifying a *particular act falling under it* prevent pure rule-utilitarian officials from practicing "telishment" (secretly framing an innocent citizen to deter riots)?',
    options: [
      'Because Rawls holds that framing innocent people maximizes net happiness even inside public practice rules',
      'Because Rawls defends pure Kantian cosmic retribution independent of all social benefits',
      'Because once the *practice* of legal punishment is defined by constitutive public rules ("punish only those found guilty under fair trials") for overall social utility, an official inside the practice has zero authority to secretly frame the innocent—and institutionalizing a "telishment" rule publicly would collapse trust and destroy utility',
      'Because utilitarianism applies exclusively to economic tax policy and never to criminal law',
    ],
    correctIndex: 2,
    correctExplanation:
      'Anticipating Hart’s *Prolegomenon*, Rawls argues critics confuse *summary rules* (rules-of-thumb broken whenever one act gains utility) with *practice rules* (constitutive rules defining an office like baseball’s three-strike rule or criminal trial). You cannot justify *telishment* as "punishment" because the practice’s public definition bars punishing the innocent, and publicly authorizing telishment destroys societal security.',
    teachingTakeaway:
      'Justifying an *institution* (utilitarian benefit) ≠ breaking *practice rules* on the sly inside it (constitutive guilty-only guardrail).',
    distractorAnalysis: {
      0: {
        trapName: 'Act-Utilitarian Collapse',
        whyTempting: 'Rawls explicitly tests act-utilitarian pressure.',
        refutation: 'Rawls rejects framing the innocent *specifically* via practice-level rule design.',
      },
      1: {
        trapName: 'Pure Retributivism Misattribution',
        whyTempting: 'Barring framing sounds pure retributivist.',
        refutation: 'In the 1955 paper, Rawls gives a *two-level utilitarian* defense of retributive distribution rules (before later developing anti-utilitarian justice in 1971).',
      },
      3: {
        trapName: 'Scope Exclusion',
        whyTempting: 'Rawls’s later work famously attacks utilitarianism.',
        refutation: 'His 1955 essay specifically addresses *criminal punishment* and *promising*.',
      },
    },
  },
  {
    id: 'app-q184',
    number: 184,
    tier: 'Advanced',
    subfield: 'Punishment, Criminal & Tort Justice',
    topic: 'Ripstein on Trespass vs. Economic Loss',
    sourceAnchor: 'Arthur Ripstein, Private Wrongs (2016), Ch. 2 & 8',
    stem: 'Why does Arthur Ripstein argue that a harmless trespasser who steps across your locked lawn while you are away on vacation commits an actionable tort (*wrong*), even when causing zero economic or physical damage?',
    options: [
      'Because tort law computes hidden psychological distress damages mathematically for every footprint',
      'Because all trespasses qualify automatically as strict-liability felony assaults',
      'Because Ripstein follows Posner’s economic rule that homeowners must extract maximal land rent',
      'Because tort wrongs consist in *usurping or damaging another person’s means* (using your property without your authorization)—violating equal reciprocal independence regardless of financial welfare loss',
    ],
    correctIndex: 3,
    correctExplanation:
      'Welfare-economics models struggle to explain why harmless trespass ("I didn’t hurt your grass!") triggers legal nominal damages or injunctions. Ripstein shows why cleanly: you hold exclusive authority over *how your property/body is used*; someone stepping onto your lawn without consent *uses your means* for their purpose, committing a relational private wrong even without broken turf.',
    teachingTakeaway:
      'Harm ≠ Wrong in private law: breaking your competitor’s window harms *and* wrongs your means; harmless trespass wrongs your means *without* welfare loss.',
    distractorAnalysis: {
      0: {
        trapName: 'Fictional-Damage Fabrication',
        whyTempting: 'Tort usually awards monetary damages.',
        refutation: 'Nominal damages in harmless trespass explicitly acknowledge zero physical/emotional damage occurred.',
      },
      1: {
        trapName: 'Criminal-Felony Mix',
        whyTempting: 'Trespass can be a misdemeanor.',
        refutation: 'Harmless civil trespass is a classic *private tort*, never a strict-liability felony assault.',
      },
      2: {
        trapName: 'Posnerian Misattribution',
        whyTempting: 'Property rights generate rents.',
        refutation: 'Ripstein is a leading Kantian *opponent* of Posner’s economic-efficiency reduction of tort law.',
      },
    },
  },
  {
    id: 'app-q185',
    number: 185,
    tier: 'Advanced',
    subfield: 'Just War Theory & Intervention',
    topic: 'Macro vs. Tactical Proportionality in War',
    sourceAnchor: 'Jeff McMahan, Killing in War (2009); Thomas Hurka, "Proportionality in the Morality of War" (2005)',
    stem: 'How does *ad bellum* macro-proportionality differ from *in bello* tactical proportionality in Just War Theory?',
    options: [
      '*Ad bellum* proportionality weighs the total expected evils of launching the entire war (destruction, lives lost, instability) against achieving the just cause, whereas *in bello* proportionality weighs the collateral civilian harm of a specific tactical strike against that strike’s direct military advantage',
      '*Ad bellum* proportionality counts only enemy civilian deaths, whereas *in bello* counts only financial equipment damage',
      '*Ad bellum* proportionality binds only victorious armies after peace treaties are signed',
      '*In bello* proportionality allows unlimited civilian destruction so long as the war overall achieves a net good outcome',
    ],
    correctIndex: 0,
    correctExplanation:
      'Thomas Hurka and Jeff McMahan carefully separate proportionality across war’s levels: even if a state has a minor just cause (like recovering an uninhabited border rock), launching a devastating war fails *ad bellum* proportionality; conversely, even inside a fully justified defensive war against genocide, flattening an apartment block merely to destroy one empty truck fails *in bello* tactical proportionality.',
    teachingTakeaway:
      'Macro (*ad bellum*) = is the *whole war* worth the carnage? Micro (*in bello*) = is *this strike* proportionate to its military objective?',
    distractorAnalysis: {
      1: {
        trapName: 'Asset-Category Fabrication',
        whyTempting: 'Equipment costs matter logistically.',
        refutation: 'Human lives (combatant and civilian) dominate *both* proportionality scales.',
      },
      2: {
        trapName: 'Post-Bellum Swap',
        whyTempting: 'Reparations use proportionality too.',
        refutation: '*Ad bellum* proportionality operates *before* initiating war, not after victory.',
      },
      3: {
        trapName: 'Total-War Subsumption',
        whyTempting: 'Having a massive just cause tempts commanders to relax tactical restraints.',
        refutation: 'Tactical *in bello* proportionality forbids disproportionate strikes regardless of *ad bellum* righteousness.',
      },
    },
  },
  {
    id: 'app-q186',
    number: 186,
    tier: 'Advanced',
    subfield: 'Business, Engineering, Information & Research Ethics',
    topic: 'Asymmetries of Engineering Experimentation',
    sourceAnchor: 'Mike W. Martin & Roland Schinzinger, Ethics in Engineering (4th ed., 2005), Ch. 3',
    stem: 'According to Martin and Schinzinger, which crucial structural difference makes "engineering as social experimentation" ethically *more difficult* to govern than standard biomedical clinical trials?',
    options: [
      'Engineering projects always endanger far fewer human beings than biomedical clinical trials',
      'Unlike biomedical trials, large engineering systems typically lack clean randomized control groups and impose exposures on entire public populations who cannot practically give individual opt-in informed consent',
      'Biomedical investigators have zero professional duty to monitor side effects after drug launch',
      'Engineering structures never experience unforeseen real-world environmental stresses',
    ],
    correctIndex: 1,
    correctExplanation:
      'In medicine, IRBs enforce individual voluntary opt-in consent and use randomized control arms. By contrast, citizens cannot opt out of municipal bridges, air-traffic radar, or power grids—and there is rarely an untreated twin city serving as a clean control group, demanding rigorous public transparency and engineering moral vigilance.',
    teachingTakeaway:
      'No IRB + No clean control group + Unavoidable public exposure = heightened engineering vigilance and transparent risk disclosure.',
    distractorAnalysis: {
      0: {
        trapName: 'Scale Inversion',
        whyTempting: 'Clinical trials enroll thousands.',
        refutation: 'Infrastructure, aircraft, and digital platforms routinely expose *millions* of citizens simultaneously.',
      },
      2: {
        trapName: 'Pharmacovigilance Error',
        whyTempting: 'Contrasts medical and engineering oversight.',
        refutation: 'Phase IV post-market surveillance explicitly monitors drug safety after launch.',
      },
      3: {
        trapName: 'Deterministic Fallacy',
        whyTempting: 'Steel and physics look deterministic.',
        refutation: 'Resonance, corrosion, human-machine interaction, and extreme weather routinely create deep experimental uncertainty.',
      },
    },
  },
  {
    id: 'app-q187',
    number: 187,
    tier: 'Advanced',
    subfield: 'Business, Engineering, Information & Research Ethics',
    topic: 'HARKing & Selective Publication Bias',
    sourceAnchor: 'David B. Resnik, The Ethics of Science (1998); Norbert Kerr (1998)',
    stem: 'Why do research-integrity scholars classify *HARKing* (Hypothesizing After the Results are Known) and burying null/negative clinical trials as severe epistemic threats even when raw measurements aren’t fabricated?',
    options: [
      'Because reporting negative results violates federal copyright statutes on pharmaceutical data',
      'Because HARKing guarantees every published scientific hypothesis replicates identically across independent labs',
      'Because presenting post-hoc statistical noise as a pre-registered predictive test inflates false-positive confidence while hiding null trials creates an illusory published literature—distorting clinical safety meta-analyses',
      'Because HARKing constitutes literal plagiarism of another research team’s published manuscript',
    ],
    correctIndex: 2,
    correctExplanation:
      'Classical frequentist p-values assume hypotheses were fixed *before* peeking at data; searching a dataset for significant correlations and pretending they were predicted beforehand (HARKing), combined with throwing non-significant trials in the "file drawer," misleads physicians and patients by overstating drug efficacy and hiding harms.',
    teachingTakeaway:
      'Post-hoc hypothesis dressing (HARKing) + hiding negative trials ("file-drawer effect") breaks statistical inference without inventing a single number.',
    distractorAnalysis: {
      0: {
        trapName: 'Copyright Fabrication',
        whyTempting: 'Pharma claims data proprietary rights.',
        refutation: 'Burying null trials harms scientific truth and patient safety—copyright never compels hiding negative outcomes.',
      },
      1: {
        trapName: 'Reproducibility Inversion',
        whyTempting: 'Makes results look neat in print.',
        refutation: 'HARKing is a leading cause of the *replication crisis*, because chance noise presented as predicted fails to replicate.',
      },
      3: {
        trapName: 'FFP Category Error',
        whyTempting: 'Both are serious scientific misconduct/QRP topics.',
        refutation: 'Plagiarism copies others’ words/ideas; HARKing fabricates *predictive timing*, distorting statistical confirmation.',
      },
    },
  },
  {
    id: 'app-q188',
    number: 188,
    tier: 'Expert',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    topic: 'Miller & Brody’s Critique of Clinical Equipoise',
    sourceAnchor: 'Franklin G. Miller & Howard Brody, "A Critique of Clinical Equipoise" (Hastings Center Report, 2003)',
    stem: 'On what foundational premise do Franklin Miller and Howard Brody challenge Benjamin Freedman’s *clinical equipoise* framework for governing randomized clinical trials?',
    options: [
      'They argue single investigators must maintain 50/50 theoretical equipoise at every second of a trial',
      'They claim clinical trials never need IRB oversight or risk minimization so long as subjects sign waivers',
      'They urge banning all randomized controlled trials permanently as incompatible with Hippocratic medicine',
      'They contend clinical equipoise blurs clinical care with research ("therapeutic obligation" confusion): investigators are NOT providing individualized patient therapy, so trials are ethically governed by non-exploitation, scientific validity, and explicit disclosure of research-risks rather than therapeutic equipoise',
    ],
    correctIndex: 3,
    correctExplanation:
      'Freedman grounded clinical equipoise in the physician’s fiduciary duty to give patient-subjects optimal care. Miller and Brody argue randomized protocols routinely include non-therapeutic elements (placebos, washouts, extra biopsies) that *never* match individualized bedside care—meaning research ethics must openly separate investigator duties (non-exploitation, fair risk-benefit, candid disclosure against therapeutic misconception) from bedside therapy.',
    teachingTakeaway:
      'Freedman: keep clinical research inside therapeutic duty via *community equipoise*; Miller & Brody: acknowledge research ≠ therapy and govern by *non-exploitation*.',
    distractorAnalysis: {
      0: {
        trapName: 'Theoretical-Equipoise Regression',
        whyTempting: 'Attacks Freedman’s community shift.',
        refutation: 'Miller and Brody reject *all* equipoise requirements as confusing clinical therapy with science, not to return to 50/50 theoretical equipoise.',
      },
      1: {
        trapName: 'Deregulation Strawman',
        whyTempting: 'Dropping equipoise sounds like relaxing protections.',
        refutation: 'Miller and Brody replace equipoise with *strict* non-exploitation rules (protecting against serious irreversible harm in placebo trials).',
      },
      2: {
        trapName: 'Anti-RCT Caricature',
        whyTempting: 'Highlighting non-therapeutic trial burdens looks anti-trial.',
        refutation: 'Miller and Brody defend RCTs robustly, wanting clearer ethical foundations—not abolishing trials.',
      },
    },
  },
  {
    id: 'app-q189',
    number: 189,
    tier: 'Expert',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    topic: 'Foot’s Cave Explorers vs. Quinn’s Agency Test',
    sourceAnchor: 'Philippa Foot, "The Problem of Abortion and the Doctrine of the Double Effect" (1967); Warren Quinn (1989)',
    stem: 'In Philippa Foot’s classic "Stuck Cave Explorer" contrast against Double Effect—and Warren Quinn’s agency-based defense—why does dynamiting a fat man blocking a flooded cave mouth fail DDE even if the rescuers claim "we only intended opening the rock passage, not his death"?',
    options: [
      'Under Quinn’s refinement, deliberately blowing apart or manipulating the explorer’s body as an intentional causal step of the rescue plan is *direct harmful agency* involving the victim, rather than a genuinely indirect side effect—whereas Foot originally argued the *killing vs. letting-die* (negative vs. positive duty) divide explains our intuition better than Double Effect',
      'Because Foot argued blowing up the stuck man is morally mandatory whenever five explorers would otherwise drown',
      'Because neither Foot nor Quinn recognized any moral distinction between intending harm and foreseeing harm',
      'Because DDE permits killing one innocent person as a causal means whenever five lives are saved numerically',
    ],
    correctIndex: 0,
    correctExplanation:
      'Foot (1967) invented the fat-man cave-explorer puzzle specifically to show *closeness* makes DDE slippery ("blowing him up" = "moving his body out of the way"!)—proposing instead that negative duties not to injure outweigh positive duties to aid. Quinn (1989) rehabilitated DDE by distinguishing *direct* harmful involvement (exploiting the victim’s presence/body deliberately) from *indirect* collateral harm (tactical bombing or morphine sedation).',
    teachingTakeaway:
      'Foot challenged DDE via *closeness* (favoring negative vs. positive duties); Quinn saved DDE via *direct vs. indirect agency* (never exploit the victim’s involvement).',
    distractorAnalysis: {
      1: {
        trapName: 'Consequentialist Inversion',
        whyTempting: 'Saving five over one appeals to numbers.',
        refutation: 'Both Foot and Quinn emphatically forbid dynamiting the stuck explorer to save the five.',
      },
      2: {
        trapName: 'Elimination Error',
        whyTempting: 'Foot critiqued classical DDE.',
        refutation: 'Quinn vigorously *defended* intention-based DDE distinctions, and Foot still valued intent in character ethics.',
      },
      3: {
        trapName: 'DDE Contradiction',
        whyTempting: 'Proportionality compares five vs. one.',
        refutation: 'DDE Condition 3 *strictly bars* using evil (killing one) as the causal means to good (saving five), regardless of ratio.',
      },
    },
  },
  {
    id: 'app-q190',
    number: 190,
    tier: 'Expert',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    topic: 'Beauchamp & Childress on Moral Traces',
    sourceAnchor: 'Beauchamp & Childress, Principles of Biomedical Ethics (8th ed.), Ch. 1; W.D. Ross, The Right and the Good (1930)',
    stem: 'When clinicians validly override one prima facie principle (e.g., overriding confidentiality to warn an imminent target of violence) after satisfying all six balancing conditions in Beauchamp and Childress, what residual "moral trace" remains?',
    options: [
      'The overridden principle ceases permanently to be a valid rule of biomedical ethics',
      'Zero further moral duty, because the winning principle erases all prima facie claims retroactively',
      'A strict requirement that the clinician resign from medical practice immediately',
      'An ongoing *residual obligation* to minimize the infringement’s harm, notify/explain transparently where safe, apologize or repair disrupted trust, and avoid gratuitous exposure—showing the overridden duty did not simply vanish',
    ],
    correctIndex: 3,
    correctExplanation:
      'Adapting W.D. Ross’s *compunction and residual duty*, Beauchamp and Childress stress that overriding a prima facie obligation is not erasing it: you still owe least-restrictive infringement, minimal harm, explanation to the patient when safe, and repair of therapeutic relations.',
    teachingTakeaway:
      'Overridden prima facie duties leave *moral traces* (residual obligations to minimize fallout, notify/explain, and repair trust).',
    distractorAnalysis: {
      0: {
        trapName: 'Rule-Invalidation Error',
        whyTempting: 'Being overridden looks like failing.',
        refutation: 'Prima facie norms remain universally binding outside the narrow conflicting exception.',
      },
      1: {
        trapName: 'Maximizing Erasure',
        whyTempting: 'Pure act utilitarianism treats overridden options as morally costless.',
        refutation: 'Principlism preserves Rossian *moral residue*, contrasting directly with act-utilitarian clean slates.',
      },
      2: {
        trapName: 'Absurd Sanction',
        whyTempting: 'Dirty hands carries regret.',
        refutation: 'Justified balancing fulfills professional ethics rather than warranting resignation.',
      },
    },
  },
  {
    id: 'app-q191',
    number: 191,
    tier: 'Expert',
    subfield: 'Animal Ethics & Moral Status',
    topic: 'Korsgaard on Catastrophic Rescue Without Hierarchy',
    sourceAnchor: 'Christine M. Korsgaard, Fellow Creatures (2018), Ch. 4 & 10',
    stem: 'How does Christine Korsgaard justify rescuing a human child before a dog from a burning building *without* endorsing the speciesist premise that humans possess greater "absolute intrinsic value" than animals?',
    options: [
      'By concluding that animals actually lack final good and count only as human property',
      'By holding that in tragic lifeboat/fire conflicts, all moral value is *tethered* (good-for someone) rather than floating on a cosmic ranking ladder—so saving a human reflects relational solidarity and richer temporally extended projects without declaring humans "more important to the universe"',
      'By adopting Regan’s claim that rescuing the child is morally wrong whenever the dog was closer to the exit',
      'By invoking Bentham’s calculus proving humans always suffer ten times more intensely than dogs',
    ],
    correctIndex: 1,
    correctExplanation:
      'Korsgaard rejects the very notion of an absolute "scala naturae" ranking creatures from highest to lowest value in the eyes of the universe ("important *simpliciter*" is incoherent; everything good is *good-for* some creature). In tragic conflicts, special human relationships, shared agency, and the depth of human biographical loss explain rescue priorities without turning animals into inferior moral tools.',
    teachingTakeaway:
      'Reject the "cosmic value ladder": value is always *tethered* (good-for *that* creature); tragic ties can choose humans without proclaiming cosmic human superiority.',
    distractorAnalysis: {
      0: {
        trapName: 'Indirect-Duty Regression',
        whyTempting: 'Prioritizing humans sounds anthropocentric.',
        refutation: 'Korsgaard devotes *Fellow Creatures* to proving animals are ends-in-themselves.',
      },
      2: {
        trapName: 'Regan Inversion',
        whyTempting: 'Regan himself defended saving the human in lifeboat cases.',
        refutation: 'Regan’s *Worse-Off Principle* explicitly *saves the humans* over the dog on the overcrowded lifeboat!',
      },
      3: {
        trapName: 'Utilitarian Pain-Scale Error',
        whyTempting: 'Pain magnitudes are simple tie-breakers.',
        refutation: 'Korsgaard explicitly rejects utilitarian cross-species aggregation.',
      },
    },
  },
  {
    id: 'app-q192',
    number: 192,
    tier: 'Expert',
    subfield: 'Animal Ethics & Moral Status',
    topic: 'Horta on Wild Suffering & Appeal to Nature',
    sourceAnchor: 'Oscar Horta, "Debunking the Idyllic View of Natural Processes" (2010) & "Animal Suffering in Nature" (2017)',
    stem: 'How does Oscar Horta refute the common objection that human interventions to relieve wild animal suffering (e.g., wildlife vaccination or habitat weather aid) are inappropriate simply because starvation and disease in the wild are "natural"?',
    options: [
      'By claiming human industrial pollution causes 100% of wild animal parasites and storms',
      'By denying ecosystems have any interdependence or trophic food chains',
      'By abandoning sentientism in favor of Aldo Leopold’s biotic community holism',
      'By exposing the "idyllic view of nature" as false (r-selected reproduction ensures mass early suffering dominates the wild) and arguing treating "natural" as automatically "morally good" commits the naturalistic *appeal to nature* fallacy',
    ],
    correctIndex: 3,
    correctExplanation:
      'Most wild animals are invertebrates, amphibians, and fish spawning thousands of offspring per parent, nearly all dying quickly from predation, hunger, or cold—not idyllic Disney tranquility. Horta shows that inferring "wild suffering ought to continue untouched because it occurs naturally" confuses *is* (natural evolutionary selection) with *ought* (justified welfare neglect).',
    teachingTakeaway:
      'Most wild creatures are r-selected short-lived juveniles; defending mass natural agony merely because it is "natural" commits the *Appeal to Nature* fallacy.',
    distractorAnalysis: {
      0: {
        trapName: 'Anthropogenic-Cause Error',
        whyTempting: 'Climate change does worsen wild disasters.',
        refutation: 'Horta specifically analyzes *pre-human evolutionary r-selection*, not merely human pollution.',
      },
      1: {
        trapName: 'Ecological Ignorance Trap',
        whyTempting: 'Interveners are accused of neglecting ecology.',
        refutation: 'Horta stresses interventions must proceed cautiously through *welfare biology* precisely because trophic cascades matter.',
      },
      2: {
        trapName: 'Holism Swap',
        whyTempting: 'Wild nature evokes Leopold.',
        refutation: 'Horta argues from strict *individual sentientism* directly *against* romanticizing holistic nature.',
      },
    },
  },
  {
    id: 'app-q193',
    number: 193,
    tier: 'Expert',
    subfield: 'Environmental & Climate Ethics',
    topic: 'Hill’s Virtue Reply to Routley’s Last Man',
    sourceAnchor: 'Thomas E. Hill Jr., "Ideals of Human Excellence and Preserving Natural Environments" (1983); Richard Routley (1973)',
    stem: 'How does Thomas Hill Jr.’s virtue-ethics analysis respond to Routley’s Last Man argument—and what counter-objection do non-anthropocentric axiologists press back against Hill?',
    options: [
      'Hill argues the Last Man exhibits vices of arrogance, vandalism, and lack of humility without needing non-human intrinsic value; axiologists reply that calling forest destruction "vandalism" or "ingratitude" presupposes that ancient nature *already possesses objective value* deserving awe',
      'Hill argues the Last Man acts virtuously by tidying up dead wood before humanity ends',
      'Axiologists concede nature has zero value unless observed by wise Aristotelian citizens',
      'Hill defends Routley by attributing legal contract rights directly to redwood trees',
    ],
    correctIndex: 0,
    correctExplanation:
      'Hill famously shifts the question from "Do trees have rights/intrinsic value?" to "What sort of person would destroy the ancient natural world?"—grounding environmental care in human virtues of humility and aesthetic appreciation. Non-anthropocentric axiologists counter via a Euthyphro-style question: why is appreciating nature humility rather than foolish obsession unless nature truly *merits* reverence?',
    teachingTakeaway:
      'Hill: ask "What character flaw destroys redwoods?" (humility/virtue); Axiologists’ reply: "Why is destroying redwoods a *flaw* unless redwoods have genuine worth?"',
    distractorAnalysis: {
      1: {
        trapName: 'Virtue Polarity Reversal',
        whyTempting: 'Tests Hill’s verdict.',
        refutation: 'Hill shares the intuition that destroying the last forest is deeply defective and vicious.',
      },
      2: {
        trapName: 'Axiologist Surrender Myth',
        whyTempting: 'Virtue ethics is persuasive.',
        refutation: 'Non-anthropocentric axiologists (Rolston, Routley) push back hard to defend *mind-independent* value.',
      },
      3: {
        trapName: 'Legal-Rights Import',
        whyTempting: 'Christopher Stone famously asked "Should Trees Have Standing?"',
        refutation: 'Hill’s 1983 article relies on *character virtues*, deliberately avoiding assigning trees moral or legal rights.',
      },
    },
  },
  {
    id: 'app-q194',
    number: 194,
    tier: 'Expert',
    subfield: 'Environmental & Climate Ethics',
    topic: 'Broome on Private Offsetting vs. Political Duty',
    sourceAnchor: 'John Broome, Climate Matters (2012), Ch. 4–6; Walter Sinnott-Armstrong (2005)',
    stem: 'In *Climate Matters*, why does John Broome distinguish *public* duties (lobbying for carbon pricing and clean policy—duties of *goodness*) from *private* duties (cutting or genuinely offsetting personal luxury emissions—duties of *justice*)?',
    options: [
      'He argues political advocacy is morally forbidden until every citizen achieves zero personal carbon output',
      'Because Broome claims corporate factories, unlike individuals, bear zero moral responsibility for emissions',
      'Because offsetting lets rich drivers pollute endlessly without ever reducing global atmospheric CO2 totals',
      'Because failing to lobby for better climate laws leaves an imperfect duty of *beneficence/goodness* undone, whereas emitting uncompensated greenhouse gases inflicts statistical expected harm on others—violating a stricter *negative duty of justice* that requires mitigation or genuine verified offsetting',
    ],
    correctIndex: 3,
    correctExplanation:
      'Philosophers like Sinnott-Armstrong claimed individuals have *only* political duties to push government action, not private duties to curb emissions. Broome flips the hierarchy via Rossian justice: pushing public policy promotes collective *goodness*, while emitting carbon without genuinely neutralizing it violates a stricter individual *duty of justice* ("do not harm others").',
    teachingTakeaway:
      'Broome’s double duty: Political advocacy = duty of *goodness* (promote clean rules); Cutting/offsetting luxury emissions = duty of *justice* (don’t harm).',
    distractorAnalysis: {
      0: {
        trapName: 'Hypocrisy-Trap Fabrication',
        whyTempting: 'Critics accuse climate advocates who fly of hypocrisy.',
        refutation: 'Broome explicitly defends both personal justice *and* urgent collective political action simultaneously.',
      },
      1: {
        trapName: 'Corporate Exemption Error',
        whyTempting: 'Focuses on individual chapters.',
        refutation: 'Broome’s justice framework binds governments, firms, and individuals alike.',
      },
      2: {
        trapName: 'Fake-Offset Caricature',
        whyTempting: 'Many commercial carbon offsets *are* fraudulent or non-additional.',
        refutation: 'Broome strictly specifies *genuine, verifiable, permanent* neutralization (only when cutting emissions further isn’t feasible), exposing junk offsets.',
      },
    },
  },
  {
    id: 'app-q195',
    number: 195,
    tier: 'Expert',
    subfield: 'General Jurisprudence & Legal Authority',
    topic: 'Alexy’s Claim to Correctness & Radbruch Formula',
    sourceAnchor: 'Robert Alexy, The Argument from Injustice: A Reply to Legal Positivism (2002); H.L.A. Hart (1958)',
    stem: 'How does Robert Alexy’s "Argument from Injustice" defend the Radbruch Formula against H.L.A. Hart’s charge that denying legal validity to monstrous statutes sacrifices intellectual candor?',
    options: [
      'Alexy concedes Nazi racial statutes were fully valid law and urges relying solely on international criminal tribunals',
      'Alexy argues every legal system and judicial decision inherently raises a *claim to correctness* (a performative contradiction occurs if a constitution declares "X is a sovereign, unjust state")—grounding Radbruch’s extreme-injustice limit internally within the participant perspective of law',
      'Alexy proves all statutory text reduces exclusively to economic cost-benefit calculation',
      'Alexy adopts Austin’s gunman theory to show dictators lack sovereign legitimacy',
    ],
    correctIndex: 1,
    correctExplanation:
      'Alexy separates the *observer’s* sociological perspective (Hart’s external description) from the *participant’s* internal legal perspective: any constitution or judicial verdict inevitably makes an implicit *claim to moral-legal correctness* (just as an assertion claims truth). Because monstrous statutes blatantly betray that foundational claim beyond the Radbruch threshold, participants rightly refuse them legal validity.',
    teachingTakeaway:
      'Alexy’s Performative Contradiction: a statute declaring itself "unjust" contradicts law’s built-in *claim to correctness*, anchoring Radbruch inside law.',
    distractorAnalysis: {
      0: {
        trapName: 'Positivist Surrender',
        whyTempting: 'Hart’s candor argument is compelling.',
        refutation: 'Alexy’s book is specifically a systematic *non-positivist reply* defending Radbruch.',
      },
      2: {
        trapName: 'Economic-Reduction Import',
        whyTempting: 'Balancing appears in Alexy’s constitutional theory.',
        refutation: 'Alexy’s *proportionality/balancing* weighs moral-constitutional principles, not market wealth.',
      },
      3: {
        trapName: 'Austin Regression',
        whyTempting: 'Contrasts dictators with valid law.',
        refutation: 'Alexy’s entire argument turns on *normative correctness claims*, the opposite of Austin’s brute coercion.',
      },
    },
  },
  {
    id: 'app-q196',
    number: 196,
    tier: 'Expert',
    subfield: 'General Jurisprudence & Legal Authority',
    topic: 'Theoretical Disagreement vs. Soft Positivism',
    sourceAnchor: 'H.L.A. Hart, Postscript (1994); Ronald Dworkin, Law’s Empire (1986) & Justice in Robes (2006)',
    stem: 'Why does Ronald Dworkin insist in *Justice in Robes* that Hart’s 1994 Postscript move to *inclusive (soft) positivism* collapses into Dworkinian interpretivism whenever appellate judges split over "theoretical disagreement"?',
    options: [
      'Because soft positivism forbids judges from reading written constitutional clauses',
      'Because soft positivism secretly restores Austin’s uncommanded sovereign command model',
      'Because Hart’s Postscript abandons secondary rules altogether in favor of legal realism',
      'Because if the Rule of Recognition incorporates moral criteria (e.g., "equal protection"), judges disagree theoretically about *what equality truly demands* with zero shared social convention settling the dispute—meaning legal validity rests on constructive moral interpretation, not social fact',
    ],
    correctIndex: 3,
    correctExplanation:
      'Hart conceded in 1994 that a Rule of Recognition *may* incorporate substantive moral values. Dworkin pounced: the whole point of Hart’s social-fact positivism was giving officials a conventional, non-controversial test separating law from disputed morality. Once the Rule of Recognition says "apply moral fairness," any hard theoretical disagreement forces judges into *Hercules-style substantive moral argument*—vindicating interpretivism.',
    teachingTakeaway:
      'Dworkin’s pincer against Soft Positivism: if the Rule of Recognition points to *contested morality*, social convention runs out and *constructive interpretation* takes over.',
    distractorAnalysis: {
      0: {
        trapName: 'Exclusion Inversion',
        whyTempting: 'Exclusive positivists constrain moral tests.',
        refutation: 'Soft/inclusive positivism expressly *allows* constitutional moral clauses.',
      },
      1: {
        trapName: 'Austin Regression',
        whyTempting: 'Uses a classic positivist foil.',
        refutation: 'The Postscript preserves Hart’s Rule of Recognition against Austin.',
      },
      2: {
        trapName: 'Realist Misattribution',
        whyTempting: 'Discretion sounds realist.',
        refutation: 'Hart maintains bounded penumbral discretion inside a structured Rule of Recognition.',
      },
    },
  },
  {
    id: 'app-q197',
    number: 197,
    tier: 'Expert',
    subfield: 'Punishment, Criminal & Tort Justice',
    topic: 'Honoré’s Outcome Responsibility & Moral Luck',
    sourceAnchor: 'Tony Honoré, Responsibility and Fault (1999), Ch. 2; Thomas Nagel (1979)',
    stem: 'How does Tony Honoré’s concept of *outcome responsibility* defend both tort strict liability and criminal law’s sensitivity to actual results against strict Kantian moral-luck skepticism?',
    options: [
      'He argues our very identity and agency as continuous actors in the world depend on owning *both* the fortunate and unfortunate outcomes we cause under normal conditions—so betting on actions reasonably requires accepting outcome allocation across successes and failures alike',
      'He argues innocent accidents should draw life imprisonment whenever public outrage runs high',
      'He denies that voluntary choice plays any role in criminal culpability or excuse',
      'He asserts outcomes matter solely because jury trials cannot verify mental states empirically',
    ],
    correctIndex: 0,
    correctExplanation:
      'Control theorists claim holding people accountable for luck-tinged outcomes is unfair. Honoré replies brilliantly via *social-agency betting*: if we refused to tie people to lucky or unlucky outcomes of their choices, nobody could take credit for achievements or build stable agency over time—so owning reasonable risk outcomes (provided capacity holds) is foundational to personhood and private tort law.',
    teachingTakeaway:
      'Honoré’s Outcome Responsibility: you take credit when risky shots succeed, so agency consistency binds you when risky shots misfire.',
    distractorAnalysis: {
      1: {
        trapName: 'Draconian Caricature',
        whyTempting: 'Strict liability looks harsh.',
        refutation: 'Honoré uses outcome responsibility primarily for *compensatory tort* liability and mitigated criminal *result* sensitivity—never life imprisonment for innocent mishaps.',
      },
      2: {
        trapName: 'Choice Erasure',
        whyTempting: 'Contrasts with pure *mens rea* control.',
        refutation: 'Honoré explicitly requires general baseline *capacity* and fair-betting fairness, distinguishing tort outcomes from blameless criminal guilt.',
      },
      3: {
        trapName: 'Epistemic Cynicism',
        whyTempting: 'Mental states are hard to observe.',
        refutation: 'Honoré makes a *constitutive normative* argument about human agency, not an evidentiary excuse.',
      },
    },
  },
  {
    id: 'app-q198',
    number: 198,
    tier: 'Expert',
    subfield: 'Punishment, Criminal & Tort Justice',
    topic: 'Duff vs. Radical Restorative Abolitionism',
    sourceAnchor: 'R.A. Duff, "Restoration and Retribution" (2003); John Braithwaite (1989)',
    stem: 'How does R.A. Duff reconcile restorative-justice values with retributive communicative punishment, against radical restorative advocates who demand abolishing the concept of "punishment" altogether?',
    options: [
      'Duff demands banning victim-offender mediation conferences entirely as unconstitutional',
      'Duff argues restitution applies only to corporate taxes, never individual assault or burglary',
      'Duff argues meaningful restorative repair *itself* requires *retributive censure and proportional burdensome reparation* ("punishment as restoration")—so separating restoration completely from retributive desert strips victims of authoritative public vindication',
      'Duff rejects all state criminal courts in favor of purely private monetary settlements among families',
    ],
    correctIndex: 2,
    correctExplanation:
      'Rather than seeing restoration and retribution as mortal enemies ("restoration vs. punishment"), Duff argues genuine reconciliation after a serious wrong *requires* acknowledging blameworthy guilt and undertaking proportional burdensome repair (apology + restitution + community service). Removing desert and public civic condemnation turns crime into a mere private civil dispute.',
    teachingTakeaway:
      'Duff’s synthesis: True restoration isn’t an alternative *to* retributive accountability—it operates *through* proportional communicative censure and repair.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Mediation Strawman',
        whyTempting: 'Contrasts Duff with restorative abolitionists.',
        refutation: 'Duff warmly endorses structured restorative conferences as communicative vehicles *when embedded inside public justice*.',
      },
      1: {
        trapName: 'Domain Restriction',
        whyTempting: 'Restitution is easiest in property crime.',
        refutation: 'Duff specifically addresses violent and personal *public wrongs*, showing symbolic repair applies beyond taxes.',
      },
      3: {
        trapName: 'Privatization Error',
        whyTempting: 'Restorative justice emphasizes victim-offender dialogue.',
        refutation: 'Duff *criticizes* radical restorativists precisely for overly privatizing *public* crimes against the wider polity.',
      },
    },
  },
  {
    id: 'app-q199',
    number: 199,
    tier: 'Expert',
    subfield: 'Just War Theory & Intervention',
    topic: 'McMahan on Lesser-Evil vs. Liability Justification',
    sourceAnchor: 'Jeff McMahan, Killing in War (2009), Ch. 1 & 5',
    stem: 'In Jeff McMahan’s revisionist Just War Theory, when a tactical strike on a crucial weapons depot unavoidably kills innocent nearby noncombatants as foreseen collateral harm, what kind of moral justification must apply—since civilians are *not* morally liable?',
    options: [
      'Walzer’s blanket Moral Equality of Combatants, which automatically transfers soldier liability onto nearby civilians',
      'A *lesser-evil justification* (overriding non-liable civilians’ rights only in rare necessity when the moral good achieved vastly outweighs the grave wrong of killing innocent bystanders—leaving residual duties of apology and compensation)',
      'Automatic military necessity granting commanders unrestricted permission to bomb urban neighborhoods for minor convenience',
      'Full *moral liability justification*, because living near a factory forfeits civilian immunity',
    ],
    correctIndex: 1,
    correctExplanation:
      'Because civilians aren’t morally responsible for unjust lethal threats, killing them cannot be justified by *liability* (they haven’t forfeited their rights). McMahan argues collateral killing can only ever be justified by a stringent *lesser-evil* exception—requiring vastly higher proportionality ratios than killing liable combatants and generating strong restorative compensation duties.',
    teachingTakeaway:
      'Combatant liability ≠ innocent bystander lesser-evil: killing non-liable civilians can *only* invoke an extreme *lesser-evil* justification, never liability.',
    distractorAnalysis: {
      0: {
        trapName: 'Walzerian Misreading',
        whyTempting: 'Cites Walzer’s famous slogan.',
        refutation: 'Neither Walzer nor McMahan transfers combatant liability onto civilians.',
      },
      2: {
        trapName: 'Military-Convenience License',
        whyTempting: 'Tactical bombing often prioritizes troop convenience.',
        refutation: 'McMahan restricts lesser-evil collateral killing far *more* stringently than conventional DDE militaries do.',
      },
      3: {
        trapName: 'Vicinity-Forfeiture Fallacy',
        whyTempting: 'Residing near factories creates risk.',
        refutation: 'Merely living beside a munitions plant does not make a civilian *morally liable* to be killed.',
      },
    },
  },
  {
    id: 'app-q200',
    number: 200,
    tier: 'Expert',
    subfield: 'Business, Engineering, Information & Research Ethics',
    topic: 'Heath vs. Bowie on Adversarial Bargaining & Information',
    sourceAnchor: 'Joseph Heath, Morality, Competition, and the Firm (2014), Ch. 2 & 4; Norman Bowie (1999)',
    stem: 'Where do Joseph Heath’s *Market Failures Approach* and Norman Bowie’s *Kantian Capitalism* diverge most sharply regarding routine competitive business conduct (such as tough price negotiation or driving an inefficient rival out of business)?',
    options: [
      'Heath forbids firms from competing on lower prices entirely, whereas Bowie encourages commercial monopolies',
      'Bowie endorses deceiving consumers via hidden safety defects so long as employees receive meaningful work',
      'Heath explicitly permits predatory pollution dumping whenever courts fail to levy fines',
      'Bowie seeks to harmonize business directly with non-adversarial universal Kantian solidarity (struggling to distinguish benign competitive bankruptcy from treating rivals as mere tools), whereas Heath explicitly defends *adversarial* market rivalry inside clean market-failure guardrails (barring externalities/asymmetries while allowing honest efficient competition to bankrupt rivals)',
    ],
    correctIndex: 3,
    correctExplanation:
      'Heath highlights a subtle tension in Kantian business ethics: putting an inefficient competitor out of business or bargaining firmly over prices can look uncomfortably tense with pure Kantian benevolence unless bounded as an institutional game. By analogy to courtroom lawyers or athletes, Heath justifies tough adversarial competition cleanly *so long as* firms never cheat by exploiting market failures (externalities, hidden asymmetries, collusion).',
    teachingTakeaway:
      'Heath embraces *tough adversarial competition* (including outcompeting rivals) so long as firms *never profit from market failures*; Bowie stresses Kantian dignity & non-deception.',
    distractorAnalysis: {
      0: {
        trapName: 'Monopolistic Inversion',
        whyTempting: 'Links firms and monopolies arbitrarily.',
        refutation: 'Heath *condemns* monopolies as classic market failures and champions fierce price competition.',
      },
      1: {
        trapName: 'Bowie Fraud Fabrication',
        whyTempting: 'Highlights Bowie’s meaningful work pillar.',
        refutation: 'Bowie’s Kantianism strictly forbids deceptive safety omissions under both Universal Law and Humanity.',
      },
      2: {
        trapName: 'Heath Legal-Loophole Inversion',
        whyTempting: 'Confuses Heath with vulgar Friedmanism.',
        refutation: 'Heath’s defining contribution is *forbidding* firms from exploiting unpriced pollution externalities even when regulators haven’t fined them.',
      },
    },
  },
  // ==================== SET V (Q201-Q250): 9B, 13I, 14A, 14E ====================
  {
    id: 'app-q201',
    number: 201,
    tier: 'Basic',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    topic: 'Living Wills vs. Durable Healthcare Proxies',
    sourceAnchor: 'Allen E. Buchanan & Dan W. Brock, Deciding for Others (1989), Ch. 2; Beauchamp & Childress, Ch. 4',
    stem: 'In clinical advance care planning, how does a *Durable Power of Attorney for Healthcare* (healthcare proxy) overcome a primary limitation of a standalone *living will*?',
    options: [
      'It eliminates any need for surrogates to honor the patient’s known values and wishes',
      'It appoints a trusted agent empowered to interpret unforeseen medical contingencies dynamically using Substituted Judgment, rather than relying solely on rigid pre-written instructions',
      'It guarantees physicians will override all treatment refusals whenever mortality rises',
      'It transfers full financial estate inheritance authority automatically upon hospital admission',
    ],
    correctIndex: 1,
    correctExplanation:
      'Living wills often fail in messy clinical reality because written phrasing ("no heroic measures") is vague or inapplicable to unexpected complications. Designating a healthcare proxy empowers an informed trusted surrogate to dialogue with clinicians and apply the patient’s underlying values adaptively.',
    teachingTakeaway:
      'Living Will = static written instructions; Healthcare Proxy = dynamic human voice interpreting your values in unforeseen crises.',
    distractorAnalysis: {
      0: {
        trapName: 'Authority Misunderstanding',
        whyTempting: 'Proxy agents hold broad legal decision power.',
        refutation: 'Proxies remain strictly bound by the Substituted Judgment standard to follow the patient’s known values.',
      },
      2: {
        trapName: 'Paternalistic Override',
        whyTempting: 'Hospitals focus on life preservation.',
        refutation: 'Healthcare proxies exist specifically to empower autonomous patient *refusal* as well as consent when incapacitated.',
      },
      3: {
        trapName: 'Legal-Document Conflation',
        whyTempting: 'Shares the phrase "Power of Attorney."',
        refutation: 'A *healthcare* durable power of attorney governs medical care only, completely separate from financial asset powers.',
      },
    },
  },
  {
    id: 'app-q202',
    number: 202,
    tier: 'Basic',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    topic: 'Double Effect First Condition (Permissibility of Act)',
    sourceAnchor: 'Thomas Aquinas, Summa Theologiae II-II Q. 64 a. 7; Beauchamp & Childress, Ch. 5',
    stem: 'Why does Condition 1 of the Doctrine of Double Effect require that the *act itself* (considered independently of its unintended bad side effect) must already be morally permissible or indifferent?',
    options: [
      'Because utilitarian calculations ignore intentions whenever good outcomes predominate',
      'Because palliative sedation requires unanimous judicial review prior to opioid dosing',
      'Because any action inherently permissible in war becomes instantly immoral inside civilian hospitals',
      'Because good intentions and foreseen side-effect distinctions cannot justify performing an act that is already intrinsically wrongful in its own right (such as deliberate judicial framing or torture)',
    ],
    correctIndex: 3,
    correctExplanation:
      'DDE does not turn intrinsically wrong acts into good ones merely by wishing for a noble outcome: Condition 1 requires the act’s primary nature (like administering analgesic medication or bombing a munitions bunker) to be morally legitimate before Conditions 2–4 test intention, means, and proportionality.',
    teachingTakeaway:
      'DDE Condition 1 gatekeeper: an intrinsically wrongful act cannot be laundered through Double Effect.',
    distractorAnalysis: {
      0: {
        trapName: 'Utilitarian Swap',
        whyTempting: 'Utilitarianism weighs consequences without DDE.',
        refutation: 'DDE is strictly a non-consequentialist constraint rejecting pure consequence maximization.',
      },
      1: {
        trapName: 'Procedural Fabrication',
        whyTempting: 'End-of-life care involves hospital policies.',
        refutation: 'DDE is a philosophical moral principle requiring no court prior-approval order.',
      },
      2: {
        trapName: 'Domain Confusion',
        whyTempting: 'DDE applies in both war and medicine.',
        refutation: 'Condition 1 assesses the act’s intrinsic moral structure, not a crude war/hospital divide.',
      },
    },
  },
  {
    id: 'app-q203',
    number: 203,
    tier: 'Basic',
    subfield: 'Animal Ethics & Moral Status',
    topic: 'Regan’s Abolitionist Implications',
    sourceAnchor: 'Tom Regan, The Case for Animal Rights (1983), Ch. 9',
    stem: 'Why does Tom Regan’s rights theory call for the *total abolition* of commercial animal agriculture and non-therapeutic toxicity testing—rather than merely reforming cages to be slightly larger?',
    options: [
      'Because treating subjects-of-a-life as human property, consumables, or experimental tools violates their equal inherent value and fundamental right never to be treated merely as a means—even inside "humane" enriched facilities',
      'Because Regan argues nonhuman animals cannot experience suffering inside smaller cages',
      'Because larger cages inevitably decrease agricultural corporate profits',
      'Because Regan believes farm animals possess superior mathematical rationality over human farmers',
    ],
    correctIndex: 0,
    correctExplanation:
      'Just as human slavery cannot be morally redeemed by providing larger quarters and better meals, Regan insists "empty cages, not larger cages": commercial slaughter and harmful experimentation treat subjects-of-a-life with inherent value as replaceable human resources.',
    teachingTakeaway:
      'Welfarism = bigger/kinder cages; Regan’s Rights Abolitionism = empty cages (end property/consumable status altogether).',
    distractorAnalysis: {
      1: {
        trapName: 'Pain-Denial Misreading',
        whyTempting: 'Contrasts Regan with utilitarian pain calculus.',
        refutation: 'Regan emphatically condemns cage confinement suffering *and* goes further to reject painless exploitation.',
      },
      2: {
        trapName: 'Economic Distractor',
        whyTempting: 'Agribusiness cites reform costs.',
        refutation: 'Regan’s argument is strictly deontological justice, indifferent to corporate profit margins.',
      },
      3: {
        trapName: 'Rationality Exaggeration',
        whyTempting: 'Regan assigns equal inherent value.',
        refutation: 'Animals are *moral patients* (subjects-of-a-life), not superior mathematical reasoners.',
      },
    },
  },
  {
    id: 'app-q204',
    number: 204,
    tier: 'Basic',
    subfield: 'Environmental & Climate Ethics',
    topic: 'Pinchot Conservationism vs. Muir Preservationism',
    sourceAnchor: 'Gifford Pinchot, The Fight for Conservation (1910); John Muir (1901); Aldo Leopold (1949)',
    stem: 'How did Gifford Pinchot’s early 20th-century "wise-use conservationism" differ fundamentally from John Muir’s preservationism and Aldo Leopold’s later Land Ethic?',
    options: [
      'Pinchot defended non-anthropocentric biospheric egalitarianism, whereas Muir valued trees strictly for paper pulp',
      'Muir favored flooding Hetch Hetchy Valley for municipal water, whereas Pinchot opposed all dams everywhere',
      'Pinchot treated nature anthropocentrically as sustained economic resources ("greatest good for the greatest number for the longest time"), whereas Muir and Leopold recognized spiritual/biotic value beyond commodity yields',
      'Pinchot banned all forestry timber harvesting permanently across national forests',
    ],
    correctIndex: 2,
    correctExplanation:
      'Pinchot pioneered efficient utilitarian resource management (sustainable timber, water, and grazing yields for human prosperity). Muir fought fiercely against drowning Yosemite’s Hetch Hetchy valley to defend wild sacred beauty, and Leopold later criticized narrow commodity conservationism ("Group A" vs. ecological "Group B") in formulating the biotic Land Ethic.',
    teachingTakeaway:
      'Pinchot = scientific *resource conservation* for human use ("shallow" wise use); Muir/Leopold = intrinsic ecological *preservation/land community*.',
    distractorAnalysis: {
      0: {
        trapName: 'Total Reversal',
        whyTempting: 'Swaps Pinchot and Muir neatly.',
        refutation: 'Muir defended wild intrinsic sacredness; Pinchot championed utilitarian sustained commodity yield.',
      },
      1: {
        trapName: 'Hetch Hetchy Inversion',
        whyTempting: 'Hetch Hetchy was their iconic clash.',
        refutation: 'Pinchot *championed* building the Hetch Hetchy dam for San Francisco utility; Muir died heartbroken fighting against flooding the valley.',
      },
      3: {
        trapName: 'Anti-Logging Myth',
        whyTempting: 'Modern forestry regulators restrict clear-cutting.',
        refutation: 'Pinchot was the U.S. Forest Service’s architect of planned commercial sustainable timber extraction.',
      },
    },
  },
  {
    id: 'app-q205',
    number: 205,
    tier: 'Basic',
    subfield: 'General Jurisprudence & Legal Authority',
    topic: 'Pre-Legal Defects & Hart’s Secondary Rules',
    sourceAnchor: 'H.L.A. Hart, The Concept of Law (1961), Ch. 5',
    stem: 'In H.L.A. Hart’s conceptual transition from a purely primary-rule custom regime to a mature legal system, which specific defect does each of the three secondary rules cure?',
    options: [
      'Recognition cures moral evil; Change cures democratic Gridlock; Adjudication cures high lawyer fees',
      'Rule of Recognition cures *uncertainty*; Rules of Change cure *static character*; Rules of Adjudication cure *inefficiency* of diffuse social enforcement',
      'Rules of Change cure uncertainty; Rule of Recognition cures staticness; Rules of Adjudication cure unconstitutional taxes',
      'Rule of Recognition cures Austinian commands; Rules of Change cure natural law; Rules of Adjudication cure open texture completely',
    ],
    correctIndex: 1,
    correctExplanation:
      'Hart diagnoses three fatal flaws in an unwritten primary-rule tribal society: nobody knows for sure which rules count (uncertainty -> Rule of Recognition), nobody has empowered procedures to repeal or amend rules deliberately (staticness -> Rules of Change), and disputes lack authoritative resolution (inefficiency -> Rules of Adjudication).',
    teachingTakeaway:
      'Hart’s 3x3 Match: Uncertainty -> Recognition; Static -> Change; Inefficiency -> Adjudication.',
    distractorAnalysis: {
      0: {
        trapName: 'Substantive-Moral Injection',
        whyTempting: 'Positivism fixes structural clarity.',
        refutation: 'Hart explicitly notes the Rule of Recognition cures *identification uncertainty*, not moral evil.',
      },
      2: {
        trapName: 'Permutation Trap',
        whyTempting: 'Contains Hart’s exact three rules scrambled.',
        refutation: 'Amending/repealing laws cures *staticness* (Change); identifying valid rules cures *uncertainty* (Recognition).',
      },
      3: {
        trapName: 'Open-Texture Cure Myth',
        whyTempting: 'Courts interpret vague words.',
        refutation: 'Hart explicitly insists *open texture* is ineradicable even with mature courts of adjudication.',
      },
    },
  },
  {
    id: 'app-q206',
    number: 206,
    tier: 'Basic',
    subfield: 'Punishment, Criminal & Tort Justice',
    topic: 'General vs. Special Deterrence & Incapacitation',
    sourceAnchor: 'Jeremy Bentham (1789); H.L.A. Hart, Punishment and Responsibility (1968)',
    stem: 'Within consequentialist punishment theory, how does *general deterrence* differ from *special (specific) deterrence* and *incapacitation*?',
    options: [
      'General deterrence relies strictly on Kantian desert, whereas special deterrence protects innocent suspects',
      'Incapacitation operates by persuading potential future criminals through public moral outrage',
      'Special deterrence eliminates all physical imprisonment in favor of monetary tort damages',
      'General deterrence aims to dissuade the *broader public* via example, special deterrence aims to dissuade *this particular offender* from reoffending via painful memory, and incapacitation physically prevents reoffending (e.g., incarceration)',
    ],
    correctIndex: 3,
    correctExplanation:
      'Consequentialist prevention splits into three mechanisms: threatening/making an example for third parties (*general*), conditioning the punished individual not to risk repeat punishment (*special*), and physically removing the offender’s opportunity during custody (*incapacitation*).',
    teachingTakeaway:
      'General = warn *everyone else*; Special = teach *this offender* pain doesn’t pay; Incapacitation = physically lock away capability.',
    distractorAnalysis: {
      0: {
        trapName: 'Kantian Misattribution',
        whyTempting: 'Kantian punishment aims at desert.',
        refutation: 'Both general and special deterrence are strictly *utilitarian/consequentialist*, which Kant condemned as using criminals merely as means.',
      },
      1: {
        trapName: 'Mechanism Confusion',
        whyTempting: 'Moral persuasion belongs to expressive/communicative theories.',
        refutation: 'Incapacitation works via *physical restraint* (walls/bars), not moral persuasion.',
      },
      2: {
        trapName: 'Sanction Elimination Error',
        whyTempting: 'Fines can deter specifically.',
        refutation: 'Special deterrence operates across prison sentences as well as fines.',
      },
    },
  },
  {
    id: 'app-q207',
    number: 207,
    tier: 'Basic',
    subfield: 'Just War Theory & Intervention',
    topic: 'Right Intention & Last Resort in Jus ad Bellum',
    sourceAnchor: 'Aquinas, Summa Theologiae II-II Q. 40; Michael Walzer, Just and Unjust Wars (1977)',
    stem: 'Why does *jus ad bellum* require *Right Intention* and *Last Resort* even when a state undeniably possesses a valid *Just Cause* (such as repelling cross-border aggression)?',
    options: [
      'Because a state with a valid grievance may not exploit self-defense as a pretext for territorial conquest or ethnic hatred (Right Intention), nor rush to lethal force while viable peaceful diplomatic avenues remain open (Last Resort)',
      'Because Right Intention mandates soldiers experience zero fear during combat maneuvers',
      'Because Last Resort requires fighting only after the defender’s entire civilian capital has already fallen',
      'Because Just Cause automatically guarantees *jus in bello* compliance without restraint',
    ],
    correctIndex: 0,
    correctExplanation:
      'Just War criteria are conjunctive rather than redundant: even with a true Just Cause, turning defensive response into land-grab annexation violates Right Intention, and initiating bloodshed when sanctions or negotiation could realistically resolve the threat violates Last Resort.',
    teachingTakeaway:
      'Having a *Just Cause* isn’t a blank check: you must still pursue *Right Intention* (restoring peace, not plunder) at *Last Resort*.',
    distractorAnalysis: {
      1: {
        trapName: 'Psychological Courage Confusion',
        whyTempting: '"Intention" sounds like personal bravery.',
        refutation: 'Right Intention governs the state’s *aim in going to war* (peace/rectification vs. conquest/hatred), not soldier adrenaline.',
      },
      2: {
        trapName: 'Literal Exhaustion Trap',
        whyTempting: '"Last" sounds like trying every conceivable futile gesture forever.',
        refutation: 'Just War theorists clarify Last Resort means exhausting *reasonable, viable* non-violent alternatives, not suicidal delay while overrun.',
      },
      3: {
        trapName: 'Clause-Collapse Error',
        whyTempting: 'Good causes inspire confidence.',
        refutation: '*Jus ad bellum* criteria never substitute for *jus in bello* battlefield restraints.',
      },
    },
  },
  {
    id: 'app-q208',
    number: 208,
    tier: 'Basic',
    subfield: 'Business, Engineering, Information & Research Ethics',
    topic: 'Internal vs. External Whistleblowing & Loyalty',
    sourceAnchor: 'Richard T. De George, Business Ethics (1982; 7th ed. 2010), Ch. 14',
    stem: 'Why does Richard De George argue that *internal* whistleblowing up the management chain usually precedes *external* disclosure to regulators or media in non-immediate crises?',
    options: [
      'Because employees owe unconditional blind obedience to corporate executives even when products kill users',
      'Because internal whistleblowing guarantees employees always receive cash promotions',
      'Because exhausting internal escalation honors prima facie organizational loyalty and gives the firm an opportunity to fix the hazard rapidly without shattering public trust—unless internal routes are corrupt or time-critical emergency forbids delay',
      'Because external journalism is always morally impermissible under corporate trade-secret rules',
    ],
    correctIndex: 2,
    correctExplanation:
      'De George models loyalty critically rather than blindly: true loyalty includes helping an organization avoid disastrous wrongdoing by alerting internal supervisors and the board first—saving external public exposure for when internal channels refuse to act or urgent danger leaves no time.',
    teachingTakeaway:
      'Exhaust internal reporting first when safe and feasible: give the institution a chance to cure the harm before going public.',
    distractorAnalysis: {
      0: {
        trapName: 'Servile-Loyalty Fallacy',
        whyTempting: 'Firms demand loyalty.',
        refutation: 'De George explicitly refutes blind obedience—harm to public safety overrides corporate secrecy.',
      },
      1: {
        trapName: 'Optimistic-Outcome Myth',
        whyTempting: 'Wishful compliance view.',
        refutation: 'Even internal dissent frequently triggers retaliation—the very risk making obligatory external whistleblowing hard.',
      },
      3: {
        trapName: 'Secrecy Absolutism',
        whyTempting: 'NDAs cover corporate internals.',
        refutation: 'Conditions 1–5 explicitly establish when external public whistleblowing is both permissible and morally *obligatory*.',
      },
    },
  },
  {
    id: 'app-q209',
    number: 209,
    tier: 'Basic',
    subfield: 'Business, Engineering, Information & Research Ethics',
    topic: 'OSTP Culpability Standards in Research Misconduct',
    sourceAnchor: 'U.S. OSTP Federal Policy on Research Misconduct (2000); David B. Resnik (1998)',
    stem: 'Under federal U.S. OSTP research-misconduct regulations, beyond proving that Fabrication, Falsification, or Plagiarism occurred, what additional *culpability* and *deviation* thresholds must hold for a formal finding of misconduct?',
    options: [
      'The mistake need only be an accidental spreadsheet typo noticed during proofreading',
      'There must be a *significant departure* from accepted practices of the relevant research community, committed *intentionally, knowingly, or recklessly*, and proven by a preponderance of evidence',
      'The researcher must confess criminal treason before an academic senate',
      'Misconduct occurs only if the falsified paper wins a major international prize',
    ],
    correctIndex: 1,
    correctExplanation:
      'OSTP protects honest fallible science through three conjunctive safeguards: (1) significant departure from accepted disciplinary practices, (2) culpable state of mind—committed intentionally, knowingly, or *recklessly* (excluding mere careless honest error), and (3) evidentiary proof by preponderance of evidence.',
    teachingTakeaway:
      'Formal FFP misconduct requires BOTH *significant departure* AND *intentional, knowing, or reckless* culpability—protecting honest mistakes.',
    distractorAnalysis: {
      0: {
        trapName: 'Honest-Error Conflation',
        whyTempting: 'Spreadsheet typos can invalidate published findings.',
        refutation: 'Genuine accidental mistakes warrant *correction or retraction*, never a career-ending misconduct finding.',
      },
      2: {
        trapName: 'Criminal-Standard Overreach',
        whyTempting: 'Requires confession.',
        refutation: 'Administrative research misconduct uses *preponderance of evidence*, not criminal treason or mandatory confession.',
      },
      3: {
        trapName: 'Impact-Dependency Error',
        whyTempting: 'High-profile fraud makes headlines.',
        refutation: 'Falsifying data in a grant proposal or minor paper constitutes full misconduct regardless of impact.',
      },
    },
  },
  {
    id: 'app-q210',
    number: 210,
    tier: 'Intermediate',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    topic: 'Appelbaum’s Four Clinical Capacity Criteria',
    sourceAnchor: 'Paul S. Appelbaum & Thomas Grisso (NEJM, 1988); Buchanan & Brock (1989)',
    stem: 'Which four cognitive abilities constitute the gold-standard clinical assessment of patient decision-making capacity formulated by Paul Appelbaum and Thomas Grisso?',
    options: [
      'Understanding relevant information, appreciating the situation and consequences to oneself, reasoning rationally about treatment options, and communicating a consistent choice',
      'Memorizing anatomical terminology, holding legal literacy, demonstrating emotional stoicism, and agreeing with the medical team',
      'Having no psychiatric diagnosis, passing a numeracy exam, consulting two relatives, and signing an advance directive',
      'Possessing high IQ, financial solvency, conscious wakefulness, and lack of religious doubt',
    ],
    correctIndex: 0,
    correctExplanation:
      'Appelbaum’s four-factor functional model evaluates: (1) *Communicating* a choice, (2) *Understanding* the disclosed facts, (3) *Appreciating* how those facts apply to *one’s own* personal medical predicament (e.g., insight rather than psychotic denial), and (4) *Reasoning* (comparing options coherently against one’s own values).',
    teachingTakeaway:
      'Four clinical capacity pillars: Communicate + Understand + Appreciate (apply to self) + Reason.',
    distractorAnalysis: {
      1: {
        trapName: 'Agreement-Bias Fallacy',
        whyTempting: 'Doctors frequently question capacity only when patients refuse.',
        refutation: 'Refusing medical advice or showing intense emotion never proves incapacity.',
      },
      2: {
        trapName: 'Diagnostic-Status Stereotype',
        whyTempting: 'Psychiatric diagnoses often impair capacity.',
        refutation: 'A psychiatric diagnosis *never automatically destroys* capacity; assessment must be functional and task-specific.',
      },
      3: {
        trapName: 'Status & Wealth Error',
        whyTempting: 'Conflates broad socioeconomic status with clinical agency.',
        refutation: 'Capacity depends strictly on functional decision comprehension, never IQ tests or wealth.',
      },
    },
  },
  {
    id: 'app-q211',
    number: 211,
    tier: 'Intermediate',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    topic: 'Triage: Utilitarian vs. Lottery vs. Prioritarian Rules',
    sourceAnchor: 'Ezekiel J. Emanuel et al. (NEJM, 2020); Dan Brock (2004)',
    stem: 'Suppose two COVID-19 patients arrive simultaneously needing the single remaining ventilator, and both have identical 70% survival probabilities and comparable expected life-years. How do strict *utilitarian maximization*, *egalitarianism*, and *prioritarianism* break the tie?',
    options: [
      'Utilitarianism flips a coin, whereas egalitarianism saves whichever patient pays the highest ICU fee',
      'Prioritarianism automatically picks the wealthiest patient, whereas utilitarianism discards the ventilator',
      'All three frameworks agree that first-come, first-served arrival time resolves the dilemma cleanly',
      'Utilitarianism remains indifferent between exact equal-utility outcomes (or breaks ties via minor secondary QALY/social-productivity margins), egalitarianism demands a *random lottery* giving equal 50% chances, and prioritarianism gives extra weight to whichever patient is *worse off* (e.g., younger/fewer life-years lived)',
    ],
    correctIndex: 3,
    correctExplanation:
      'Equal-prognosis cases expose subtle ethical contrasts: strict egalitarianism treats equal-claim lives via randomized lottery (every person gets equal 50/50 shot); prioritarianism favors the patient who has lived less or faces worse baseline disadvantage; utilitarianism aggregates marginally higher expected utility—creating the hazard of using controversial social-productivity or QALY tiebreakers.',
    teachingTakeaway:
      'Equal-prognosis tie-breakers: Egalitarian = fair lottery; Prioritarian = favor the worse-off/younger; Utilitarian = maximize marginal utility.',
    distractorAnalysis: {
      0: {
        trapName: 'Lottery-Market Swap',
        whyTempting: 'Pairs random lotteries with the wrong theories.',
        refutation: 'Random lotteries are distinctively *egalitarian* (Broome’s "picking fairly"), never fee-based.',
      },
      1: {
        trapName: 'Prioritarian Inversion',
        whyTempting: 'Distorts "priority."',
        refutation: 'Prioritarianism favors the *worst off*, the exact opposite of wealth bias.',
      },
      2: {
        trapName: 'Queue Myth',
        whyTempting: 'Queues feel fair in grocery stores.',
        refutation: 'Emanuel et al. explicitly warn first-come, first-served rewards socioeconomic privilege rather than ethical principles.',
      },
    },
  },
  {
    id: 'app-q212',
    number: 212,
    tier: 'Intermediate',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    topic: 'Clinical Equipoise & Stopping Rules (DSMBs)',
    sourceAnchor: 'Benjamin Freedman (NEJM, 1987); Ezekiel Emanuel et al. (2000)',
    stem: 'Under Benjamin Freedman’s framework, what specific ethical duty triggers an independent *Data and Safety Monitoring Board* (DSMB) to halt an ongoing randomized clinical trial early?',
    options: [
      'The instant the lead principal investigator personally predicts a 52% trend favoring the experimental drug',
      'When interim unblinded statistical evidence crosses pre-specified boundaries demonstrating clear superiority or unacceptable harm—thereby *disturbing clinical equipoise* across the expert community',
      'Whenever pharmaceutical corporate sponsors decide the trial has already earned sufficient patent publicity',
      'Immediately after the first adverse side effect appears in either trial arm, regardless of statistical significance',
    ],
    correctIndex: 1,
    correctExplanation:
      'DSMBs exist to guard *clinical equipoise* objectively while investigators remain blinded: stopping too early on noisy 52% fluctuations leaves future medical practice unverified (ruining science), whereas continuing once clear statistical evidence settles community uncertainty subjects control-arm patients to proven inferior care.',
    teachingTakeaway:
      'DSMBs protect community *clinical equipoise*: stop early once convincing evidence breaks equipoise—never on noisy hunches or sponsor convenience.',
    distractorAnalysis: {
      0: {
        trapName: 'Theoretical-Equipoise Regression',
        whyTempting: '52% personal hunch breaks individual indifference.',
        refutation: 'Freedman replaced individual hunch thresholds specifically so rigorous trials wouldn’t abort prematurely.',
      },
      2: {
        trapName: 'Commercial Capture Error',
        whyTempting: 'Sponsors sometimes halt trials financially.',
        refutation: 'Halting scientifically promising trials purely for commercial marketing violates Belmont duties to participants who accepted risk for generalizable knowledge.',
      },
      3: {
        trapName: 'Zero-Risk Overreaction',
        whyTempting: 'Safety comes first.',
        refutation: 'Effective drugs (like chemotherapy) carry expected side effects; DSMBs assess *net comparative risk-benefit* across arms.',
      },
    },
  },
  {
    id: 'app-q213',
    number: 213,
    tier: 'Intermediate',
    subfield: 'Animal Ethics & Moral Status',
    topic: 'Nussbaum Against Romanticizing Natural Suffering',
    sourceAnchor: 'Martha C. Nussbaum, Frontiers of Justice (2006), Ch. 6 & Justice for Animals (2022)',
    stem: 'Why does Martha Nussbaum argue in *Frontiers of Justice* against romanticizing "nature’s holistic balance" whenever animal welfare collides with ecological aesthetics?',
    options: [
      'Because Nussbaum believes wild rainforests possess higher inherent dignity than all sentient mammals',
      'Because Nussbaum denies ecosystems obey biological laws of predation and disease',
      'Because focusing on abstract ecological harmony risks ignoring the real pain, premature starvation, and capability deprivation suffered by individual sentient animals—requiring compassionate stewardship over aesthetic nature-worship',
      'Because Nussbaum advocates turning every national park into paved human suburban developments',
    ],
    correctIndex: 2,
    correctExplanation:
      'While cautious about unforeseen trophic cascades, Nussbaum insists the Capabilities Approach is fundamentally *individualistic*: an individual gazelle or urban bird—not an abstract poetic "balance of nature"—is the subject of justice whose bodily integrity and flourishing matter.',
    teachingTakeaway:
      'Nussbaum pairs ecological prudence with *individual sentient flourishing*: abstract nature-worship must never blind justice to concrete animal suffering.',
    distractorAnalysis: {
      0: {
        trapName: 'Ecocentric Swap',
        whyTempting: 'Environmentalists rank ecosystems first.',
        refutation: 'Nussbaum explicitly rejects Leopoldian holism in favor of *individual* animal capability entitlements.',
      },
      1: {
        trapName: 'Ecological Ignorance',
        whyTempting: 'Critiquing nature-worship sounds naive about food chains.',
        refutation: 'Nussbaum engages ecology carefully, advocating *respectful, scientifically grounded* stewardship.',
      },
      3: {
        trapName: 'Sagoff Caricature',
        whyTempting: 'Mark Sagoff mocked animal liberationists as wanting to pave wilderness.',
        refutation: 'Nussbaum fiercely champions wild habitat preservation as indispensable to animal capabilities.',
      },
    },
  },
  {
    id: 'app-q214',
    number: 214,
    tier: 'Intermediate',
    subfield: 'Animal Ethics & Moral Status',
    topic: 'Singer on Arbitrary Species Barriers & Factory Farming',
    sourceAnchor: 'Peter Singer, Animal Liberation (1975), Ch. 1 & 3',
    stem: 'In Peter Singer’s anti-speciesist framework, why does modern factory farming fail the principle of *equal consideration of interests* utterly?',
    options: [
      'Because cows hold identical psychological interests in constitutional democracy as adult humans',
      'Because factory farming violates Tom Regan’s inviolable Kantian property-ban regardless of suffering',
      'Because eating plants causes identical central-nervous agony to slaughtering pigs',
      'Because factory farming sacrifices vital, intense animal interests (freedom from extreme confinement pain, fear, and slaughter) merely to satisfy trivial, non-vital human palate preferences—weighing minor human pleasure above extreme animal agony purely out of species bias',
    ],
    correctIndex: 3,
    correctExplanation:
      'Equal consideration never claims animal and human interests are identical—only that *like* pain counts *alike*. Sacrificing intense lifelong suffering of billions of factory-farmed mammals and birds for minor culinary habits (which nutritious plant diets replace easily) reverses equal consideration purely because the victims aren’t *Homo sapiens*.',
    teachingTakeaway:
      'Intense animal suffering > trivial human palate habit: treating minor human convenience as outweighing acute animal agony is textbook speciesism.',
    distractorAnalysis: {
      0: {
        trapName: 'Equal-Treatment Trap',
        whyTempting: 'Misreads equal consideration as identical rights.',
        refutation: 'Singer explicitly denies animals share human political interests like voting.',
      },
      1: {
        trapName: 'Regan Import',
        whyTempting: 'Both oppose factory farming completely.',
        refutation: 'Singer relies on *utilitarian interest weighing* rather than Regan’s deontological rights.',
      },
      2: {
        trapName: 'Plant-Pain Myth',
        whyTempting: 'Popular anti-vegan meme.',
        refutation: 'Plants lack nociceptors, brains, and conscious pain—and livestock consume far more crops per calorie anyway.',
      },
    },
  },
  {
    id: 'app-q215',
    number: 215,
    tier: 'Intermediate',
    subfield: 'Environmental & Climate Ethics',
    topic: 'Naess on Vital Needs & Biospheric Egalitarianism',
    sourceAnchor: 'Arne Naess, "The Shallow and the Deep..." (1973); Deep Ecology Platform (1985), Point 3',
    stem: 'How does Point 3 of the Deep Ecology Platform (drafted by Arne Naess and George Sessions) prevent "biospheric egalitarianism in principle" from forbidding humans from harvesting food or building shelter?',
    options: [
      'It explicitly states humans have *no right* to reduce ecological richness and diversity *except to satisfy vital needs*—carving out survival necessities while condemning wasteful luxury destruction',
      'It retracts biospheric egalitarianism completely whenever human financial corporations want timber profits',
      'It limits intrinsic ecological worth strictly to untouched Arctic glaciers',
      'It mandates that humans subsist exclusively on synthetic inorganic minerals',
    ],
    correctIndex: 0,
    correctExplanation:
      'Critics often caricature Deep Ecology as forbidding humans from picking an apple or swatting a malarial mosquito. Naess explicitly hedged his 1973 egalitarianism with *"in principle"* precisely because realistic killing and use occur across ecosystems—while Point 3 draws the crucial moral line between *vital human needs* and affluent excess.',
    teachingTakeaway:
      'Vital Needs vs. Luxury Excess: Deep Ecology allows meeting *vital needs*, while forbidding destroying richness for non-vital consumerism.',
    distractorAnalysis: {
      1: {
        trapName: 'Shallow-Ecology Retreat',
        whyTempting: 'Making an exception sounds like anthropocentric compromise.',
        refutation: 'Point 3 explicitly bars corporate overexploitation, protecting only genuine *vital needs*.',
      },
      2: {
        trapName: 'Wilderness-Only Distortion',
        whyTempting: 'Deep ecology treasures wilderness.',
        refutation: 'The platform encompasses biodiversity across forests, farms, oceans, and inhabited watersheds.',
      },
      3: {
        trapName: 'Absurd Primitivism',
        whyTempting: 'Biotic respect sounds extreme.',
        refutation: 'Humans participate naturally in biological metabolism within vital-needs boundaries.',
      },
    },
  },
  {
    id: 'app-q216',
    number: 216,
    tier: 'Intermediate',
    subfield: 'Environmental & Climate Ethics',
    topic: 'Gardiner on Moral Corruption in Climate Discourse',
    sourceAnchor: 'Stephen M. Gardiner, A Perfect Moral Storm (2011), Ch. 9',
    stem: 'What phenomenon does Stephen Gardiner diagnose as "moral corruption" in public climate ethics—distinct from simple greedy refusal to share costs?',
    options: [
      'Purely illegal financial bribery of climate scientists by petroleum executives',
      'The subtle subversion of moral reasoning itself—using selective skepticism, distorted framing, shifting definitions, and comforting distractions to *disguise* self-serving intergenerational buck-passing as principled virtue',
      'A natural meteorological cycle shifting oceanic El Niño currents',
      'Direct military coercion forcing poorer nations to burn coal',
    ],
    correctIndex: 1,
    correctExplanation:
      'Gardiner observes that because the Perfect Moral Storm tempts present generations to pass immense harms forward while victims cannot complain, we rarely admit "we’re selfishly hurting our grandchildren." Instead, moral corruption rationalizes inaction through fake urgency over minor side-issues, convenient economic framing, or pseudo-principled excuses.',
    teachingTakeaway:
      'Moral corruption ≠ blatant bribery: it is *rationalizing away duty* through self-serving distraction and distorted moral concepts.',
    distractorAnalysis: {
      0: {
        trapName: 'Everyday Corruption Literalism',
        whyTempting: '"Corruption" ordinarily means bribery.',
        refutation: 'Gardiner uses Kantian/moral-psychological *corruption of judgment*, not merely criminal payoffs.',
      },
      2: {
        trapName: 'Physical Science Pun',
        whyTempting: 'Matches "storm" literally.',
        refutation: 'Moral corruption is an *epistemic and ethical* failure of reasoning.',
      },
      3: {
        trapName: 'Coercive Imperialism Distractor',
        whyTempting: 'Global injustice is real in climate politics.',
        refutation: 'Gardiner’s specific concept targets *self-deceptive rationalization* masking buck-passing.',
      },
    },
  },
  {
    id: 'app-q217',
    number: 217,
    tier: 'Intermediate',
    subfield: 'General Jurisprudence & Legal Authority',
    topic: 'Raz on Content-Independence of Authority',
    sourceAnchor: 'Joseph Raz, The Morality of Freedom (1986), Ch. 2; H.L.A. Hart, Essays on Bentham (1982)',
    stem: 'What does it mean in jurisprudence (Hart and Raz) to say that authoritative legal directives provide *content-independent* reasons for action?',
    options: [
      'Judges need never read the actual statutory wording of laws before enforcing criminal penalties',
      'Subjects ought to obey even genocidal decrees blindly regardless of moral atrocity',
      'The reason to obey arises from the *source/fact that an authority issued the directive*, rather than from evaluating the specific intrinsic merits of the required action itself',
      'Laws contain zero propositional meaning until interpreted by Dworkin’s Judge Hercules',
    ],
    correctIndex: 2,
    correctExplanation:
      'If I tell you "Stop smoking because cigarettes wreck lungs," your reason depends on the *content* of what I say. When a parent says "Bedtime because I said so" or a valid traffic code says "Drive on the right," the directive itself supplies a *content-independent* reason stemming from who issued it—even if driving on the left would work equally well absent the rule.',
    teachingTakeaway:
      'Content-Independent = the directive binds *because the authority enacted it*, not because you independently verified the act’s standalone merit.',
    distractorAnalysis: {
      0: {
        trapName: 'Text-Illiteracy Absurdity',
        whyTempting: '"Content-independent" sounds like ignoring text.',
        refutation: 'Obviously you must read *what* the law directs; "content-independent" explains *why* its issuance gives you a reason beyond standalone merits.',
      },
      1: {
        trapName: 'Blind-Obedience Trap',
        whyTempting: 'Authority sounds unconditional.',
        refutation: 'Raz explicitly pairs content-independence with the *Normal Justification Thesis*—monstrous decrees fail NJT and forfeit authority.',
      },
      3: {
        trapName: 'Semantic Skepticism Mix',
        whyTempting: 'Sounds like indeterminacy.',
        refutation: 'Content-independence actually *presupposes* clear identifiable directive content via social sources.',
      },
    },
  },
  {
    id: 'app-q218',
    number: 218,
    tier: 'Intermediate',
    subfield: 'General Jurisprudence & Legal Authority',
    topic: 'Fuller on Reciprocity & Fidelity to Law',
    sourceAnchor: 'Lon L. Fuller, The Morality of Law (1964), Ch. 2 & 4',
    stem: 'Why does Lon Fuller characterize the relationship between lawgiver and citizen governed by his eight procedural canons as one of *reciprocity* rather than a one-way projection of sovereign power?',
    options: [
      'Because citizens physically vote on every judicial sentence in daily referenda',
      'Because obeying positive rules requires citizens to renounce moral autonomy completely',
      'Because Fuller replaces legislatures with voluntary neighborhood mediation circles',
      'Because the state implicitly commits to observe its own promulgated, prospective, and clear rules—and when officials break that fidelity via secret or retroactive decrees, citizens’ reciprocal moral duty of legal fidelity dissolves',
    ],
    correctIndex: 3,
    correctExplanation:
      'Unlike Austin’s top-down gunman or Hart’s manager-subordinate "managerial direction," Fuller argues true legality establishes a *reciprocal social bond*: government invites citizens to govern themselves rationally through stable known rules, committing government itself to play by those declared rules.',
    teachingTakeaway:
      'Fuller’s Reciprocity: "Follow declared rules" binds the *lawgiver* too; breaking that bond via arbitrary secret decrees destroys legal fidelity.',
    distractorAnalysis: {
      0: {
        trapName: 'Direct-Democracy Error',
        whyTempting: 'Reciprocity sounds like bilateral voting.',
        refutation: 'Fuller analyzes rule-of-law fidelity across constitutional systems, not direct referenda.',
      },
      1: {
        trapName: 'Autonomy Erasure Inversion',
        whyTempting: 'Obedience sounds passive.',
        refutation: 'Fuller emphasizes that transparent rules *respect* citizens as self-directing rational agents.',
      },
      2: {
        trapName: 'Informalism Confusion',
        whyTempting: 'Fuller also wrote on mediation.',
        refutation: 'In *The Morality of Law*, reciprocity explains *formal statutory rule-governance* itself.',
      },
    },
  },
  {
    id: 'app-q219',
    number: 219,
    tier: 'Intermediate',
    subfield: 'Punishment, Criminal & Tort Justice',
    topic: 'Feinberg’s Offense Principle Mediating Maxims',
    sourceAnchor: 'Joel Feinberg, Offense to Others (1985), Ch. 2',
    stem: 'Which combination of factors limits Joel Feinberg’s *Offense Principle* so it does not justify criminalizing eccentric minorities or mildly annoying public behavior?',
    options: [
      'Offense seriousness (magnitude/duration), reasonable *unavoidability* (whether others can easily avoid/avert eyes), absence of *abnormal susceptibility*, and weighing the offender’s expressive/social value against trivial hurt feelings',
      'Simple majority opinion poll confirming 51% of citizens feel mildly embarrassed',
      'Whether the conduct takes place behind locked private bedroom doors among consenting adults',
      'Whether the conduct causes at least $50,000 in documented physical property destruction',
    ],
    correctIndex: 0,
    correctExplanation:
      'Feinberg balances nuisance seriously against liberty: a hypersensitive onlooker cannot silence provocative art (*abnormal susceptibility*), easily avoidable displays (warnings on adult bookstores) fail *unavoidability*, and deep political/artistic value carries enormous counter-weight.',
    teachingTakeaway:
      'Feinberg’s Offense Gates: Intense/universal disgust + Inescapable captive audience + Normal sensibility + No weighty expressive value.',
    distractorAnalysis: {
      1: {
        trapName: 'Majoritarian Populism',
        whyTempting: 'Offense tracks widespread feelings.',
        refutation: 'Majority dislike alone enables Devlinite intolerance—precisely what Feinberg’s mediating maxims block.',
      },
      2: {
        trapName: 'Privacy Breach',
        whyTempting: 'Private immorality triggers moral shock.',
        refutation: 'Conduct behind closed doors is 100% *reasonably avoidable* and lies wholly outside Feinberg’s Offense Principle.',
      },
      3: {
        trapName: 'Harm-Principle Collapse',
        whyTempting: 'Property destruction is indisputable harm.',
        refutation: 'Physical property destruction triggers the *Harm Principle*, not the Offense Principle.',
      },
    },
  },
  {
    id: 'app-q220',
    number: 220,
    tier: 'Intermediate',
    subfield: 'Punishment, Criminal & Tort Justice',
    topic: 'Strict Tort Liability vs. Negligence Fault',
    sourceAnchor: 'Arthur Ripstein (2016); Jules Coleman (1992); Rylands v. Fletcher (1868)',
    stem: 'Why does private tort law impose *strict liability* (liability for resulting harm even when taking all reasonable care) on abnormally dangerous activities like dynamite blasting or storing toxic reservoirs (*Rylands v. Fletcher*)?',
    options: [
      'Because tort law assumes blasting engineers inevitably act with criminal malice (*mens rea*)',
      'Because creating extraordinary non-reciprocal background hazards—even carefully—exposes neighbors’ property and bodies to disproportionate risk for one’s own enterprise, requiring the risk-creator to internalize resulting wrongful damage',
      'Because corrective justice prohibits industrial construction entirely across liberal democracies',
      'Because insurance corporations pay zero premiums unless courts abolish negligence standards',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ordinary driving imposes mutual, reciprocal baseline risk governed by negligence ("reasonable care"). When someone introduces an extraordinary, non-reciprocal danger (storing massive water pressure or blasting rock), George Fletcher and Arthur Ripstein note that even maximal precaution fails to make the risk reciprocal—so the actor bears direct responsibility if the hazard escapes and damages neighbors.',
    teachingTakeaway:
      'Mutual ordinary risk = Negligence; One-sided extraordinary hazard = Strict Liability.',
    distractorAnalysis: {
      0: {
        trapName: 'Criminal-Mens-Rea Import',
        whyTempting: 'Connects liability to blame.',
        refutation: 'Strict tort liability expressly applies *without* blaming the defendant for carelessness or malice.',
      },
      2: {
        trapName: 'Prohibition Confusion',
        whyTempting: 'Holding someone liable sounds like banning the act.',
        refutation: 'Strict tort liability *permits* socially useful blasting ("conditional permission") provided the actor pays if damage occurs.',
      },
      3: {
        trapName: 'Insurance Fabrication',
        whyTempting: 'Loss spreading drives some strict liability.',
        refutation: 'Negligence remains the primary standard across most tort domains alongside targeted strict-liability doctrines.',
      },
    },
  },
  {
    id: 'app-q221',
    number: 221,
    tier: 'Intermediate',
    subfield: 'Just War Theory & Intervention',
    topic: 'Walzer on Munitions Workers vs. Food Suppliers',
    sourceAnchor: 'Michael Walzer, Just and Unjust Wars (1977), Ch. 9',
    stem: 'Under Michael Walzer’s *jus in bello* discrimination boundary, how does the moral status of civilian workers inside a tank or artillery shell factory differ from civilian farmers feeding soldiers?',
    options: [
      'Both munitions makers and farmers lose all protection equally whenever war begins',
      'Neither group can ever suffer incidental collateral casualties even inside active tank factories',
      'Farmers become prime military targets because soldiers cannot march without calories',
      'Munitions workers directly forge the specific lethal instruments of war—making the factory (and workers while inside it) a legitimate military target subject to proportionality—whereas farmers supply general human necessities, remaining strictly immune noncombatants',
    ],
    correctIndex: 3,
    correctExplanation:
      'Walzer draws a sharp functional line along causal proximity to wartime harm: farmers grow food that soldiers need *as human beings* (not specifically as warriors), preserving noncombatant immunity. Munitions workers produce what soldiers need *strictly to fight and kill*, making the arms factory a legitimate target during operations—though workers remain immune at home after shift.',
    teachingTakeaway:
      'Walzer’s Supply Line Test: Supplying *human* survival needs (food/medicine) = immune; forging *war-specific lethal weapons* = targetable while on shift.',
    distractorAnalysis: {
      0: {
        trapName: 'Total-War Erasure',
        whyTempting: 'Modern economies mobilize whole societies.',
        refutation: 'Walzer specifically draws this distinction to *prevent* sliding into total-war targeting of civilian populations.',
      },
      1: {
        trapName: 'Factory Immunity Absurdity',
        whyTempting: 'Factory workers wear civilian clothes.',
        refutation: 'Walzer explicitly accepts munitions plants as legitimate military objectives despite civilian staff.',
      },
      2: {
        trapName: 'Calorie-Nexus Fallacy',
        whyTempting: '"An army marches on its stomach."',
        refutation: 'Walzer expressly rejects that slogan to protect agricultural civilians and medics.',
      },
    },
  },
  {
    id: 'app-q222',
    number: 222,
    tier: 'Intermediate',
    subfield: 'Business, Engineering, Information & Research Ethics',
    topic: 'Heath’s Lawyer-Competitor Adversarial Analogy',
    sourceAnchor: 'Joseph Heath, Morality, Competition, and the Firm (2014), Ch. 1 & 4',
    stem: 'Why does Joseph Heath compare ethical corporate executives to courtroom defense attorneys inside an adversarial legal system?',
    options: [
      'Because corporate executives hold no legal duties toward consumers unless sued in court',
      'Because defense attorneys may bribe witnesses whenever doing so wins acquittal for clients',
      'Because just as zealous lawyers advocate one-sidedly within strict evidentiary rules designed to reveal truth institutionally, business managers may compete hard for profits *only* within institutional guardrails barring market-failure sabotage (fraud, collusion, unpriced externalities)',
      'Because Heath recommends replacing corporate boards with state-appointed public defenders',
    ],
    correctIndex: 2,
    correctExplanation:
      'Common-sense morality struggles with business because competitive selling feels "selfish" compared to charity. Heath’s institutional *adversarial ethics* illuminates why: adversarial systems work *for the public good* (truth in court; Pareto efficiency in markets) precisely when rivals push hard *without* breaking the game’s core institutional rules.',
    teachingTakeaway:
      'Adversarial roles earn moral license from the *system’s public purpose*—zealous advocacy without bribing jurors; tough competition without exploiting market failures.',
    distractorAnalysis: {
      0: {
        trapName: 'Legal-Minimism Trap',
        whyTempting: 'Adversarial lawyers test legal limits.',
        refutation: 'Heath binds managers *morally* against exploiting unpriced externalities even where statutes fall short.',
      },
      1: {
        trapName: 'Rule-Breaking Inversion',
        whyTempting: 'Zealous pursuit looks ruthless.',
        refutation: 'Bribing witnesses destroys the truth-seeking institution—just as hidden product defects destroy market efficiency.',
      },
      3: {
        trapName: 'Statist Misreading',
        whyTempting: 'Public defenders work for the state.',
        refutation: 'Heath retains private market firms while grounding managerial ethics in competitive efficiency.',
      },
    },
  },
  {
    id: 'app-q223',
    number: 223,
    tier: 'Advanced',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    topic: 'Empirical Evidentiary Limits of Substituted Judgment',
    sourceAnchor: 'Buchanan & Brock, Deciding for Others (1989); David Shalowitz et al. (Archives of Internal Medicine, 2006)',
    stem: 'Why have empirical bioethics studies (showing next-of-kin surrogates accurately predict incapacitated patients’ end-of-life preferences only ~68% of the time) prompted critical revisions to pure *substituted judgment* doctrine?',
    options: [
      'Bioethicists now ban family surrogates completely in favor of hospital financial accountants',
      'Surrogates consistently predict every patient’s wishes with 99% mathematical precision unless doctors intervene',
      'Because without prior detailed values-conversations or advance directives, "substituted judgment" often masks guesswork or proxy projection—motivating stronger advance communication, patient-value narratives, and honest fallback to Best Interests when evidence is weak',
      'It proves competent adults never form genuine preferences about mechanical ventilation',
    ],
    correctIndex: 2,
    correctExplanation:
      'Clinical evidence reveals surrogates frequently project their *own* fears or hopes onto silent patients. Rather than ditching autonomy, bioethicists respond by lowering false confidence in silent assumptions—encouraging specific value-histories early and transparently switching to Best Interests when concrete evidence of patient wishes fails.',
    teachingTakeaway:
      'Low empirical accuracy (~68%) doesn’t kill Substituted Judgment—it demands *real pre-crisis conversations* instead of guessing.',
    distractorAnalysis: {
      0: {
        trapName: 'Family-Ban Fabrication',
        whyTempting: 'Low accuracy challenges family proxies.',
        refutation: 'Families still hold vital relational standing and intimate knowledge; bioethics upgrades preparation rather than handing choices to accountants.',
      },
      1: {
        trapName: 'Empirical Reversal',
        whyTempting: 'Directly contradicts the stem’s factual premise.',
        refutation: 'Meta-analyses consistently show roughly one-third error rates in untrained surrogate predictions.',
      },
      3: {
        trapName: 'Skeptical Overreach',
        whyTempting: 'Surrogates struggle to predict.',
        refutation: 'Patients do hold deep preferences—the gap lies in *communicating* them explicitly beforehand.',
      },
    },
  },
  {
    id: 'app-q224',
    number: 224,
    tier: 'Advanced',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    topic: 'Rachels vs. Brock on Turning Off a Ventilator',
    sourceAnchor: 'James Rachels (1975); Dan W. Brock, "Voluntary Active Euthanasia" (1992); Beauchamp & Childress, Ch. 5',
    stem: 'Why do Dan Brock and Beauchamp & Childress observe that disconnecting a life-sustaining ventilator blurs the neat clinical divide between *passive letting die* and *active killing*?',
    options: [
      'Because flipping a physical switch is literally a physical *act* resulting in death (just as a stranger unplugging an enemy’s ventilator commits murder)—demonstrating that *authorizing justification* (patient refusal / futile burden), not passive physical non-action, does the real moral work',
      'Because disconnecting a ventilator violates every medical ethics code worldwide regardless of patient wishes',
      'Because patients automatically survive without mechanical lungs whenever switches are turned off',
      'Because physicians only commit "killing" when using pharmacological injections, never mechanical removal',
    ],
    correctIndex: 0,
    correctExplanation:
      'If a greedy nephew sneaks into the ICU and flips off a ventilator, nobody calls it innocent "letting die"—it’s active murder! Yet when a doctor performs the *identical physical movement* at a competent dying patient’s autonomous request, law and medicine classify it as permissible "allowing to die" from underlying disease—exposing that *rights and consent*, not mere muscular motion, govern morality.',
    teachingTakeaway:
      'Same physical switch-flip = murder by a stranger, justified withdrawal by a requested doctor -> *moral authorization*, not mere muscle movement, decides.',
    distractorAnalysis: {
      1: {
        trapName: 'Vitalist Prohibition',
        whyTempting: 'Withdrawing machines feels daunting.',
        refutation: 'Competent patient refusal of mechanical ventilation is universally respected in contemporary medical ethics and law.',
      },
      2: {
        trapName: 'Physiological Absurdity',
        whyTempting: 'Weaning succeeds in recovery.',
        refutation: 'The puzzle explicitly involves ventilator-dependent terminal failure.',
      },
      3: {
        trapName: 'Causal-Mechanism Fallacy',
        whyTempting: 'Law treats lethal injection differently from machine withdrawal.',
        refutation: 'Brock’s exact point is that *physically turning off a machine* IS an active causal intervention, making simple act/omission lines incoherent.',
      },
    },
  },
  {
    id: 'app-q225',
    number: 225,
    tier: 'Advanced',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    topic: 'Savulescu’s Reply to Sandel’s Unconditional Love Critique',
    sourceAnchor: 'Michael Sandel (2007); Julian Savulescu (2001) / Guy Kahane & Julian Savulescu (2009)',
    stem: 'How do Julian Savulescu and enhancement defenders reply to Michael Sandel’s claim that using genetic screening or enhancement undermines parents’ *unconditional love* for their children?',
    options: [
      'They concede parents should love only genetically enhanced high-IQ offspring while abandoning others',
      'They argue selecting embryos or improving health before birth aims to give whatever child arrives the *best possible chance at flourishing*—not to condition parental love after birth, just as prenatal vitamins or good schools seek a child’s welfare without making love conditional on results',
      'They contend parental love is completely irrelevant to moral child-rearing under utilitarianism',
      'They insist Sandel endorses prohibiting all prenatal folic acid supplementation and pediatric vaccines',
    ],
    correctIndex: 1,
    correctExplanation:
      'Savulescu separates *ex ante beneficent selection* ("wanting my future child to start with strong health and cognitive opportunities") from *ex post conditional love* ("loving my actual child only if they win trophies"). Just as picking a safe school or taking folic acid expresses care without conditional rejection, genetic selection needn’t diminish unconditional devotion once a child is born.',
    teachingTakeaway:
      'Wanting your future child to have better health/gifts beforehand ≠ refusing to love your actual child unconditionally if traits turn out otherwise.',
    distractorAnalysis: {
      0: {
        trapName: 'Eugenics Strawman',
        whyTempting: 'Enhancement critics accuse defenders of conditional love.',
        refutation: 'Savulescu explicitly defends unconditional devotion toward whichever child parents actually raise.',
      },
      2: {
        trapName: 'Utilitarian Robot Caricature',
        whyTempting: 'Savulescu writes systematically.',
        refutation: 'Parental love is a central constituent of human well-being in Savulescu’s pluralistic account.',
      },
      3: {
        trapName: 'Sandel Distortion',
        whyTempting: 'Tests boundary between therapy and enhancement.',
        refutation: 'Sandel enthusiastically endorses medical cures and prenatal nutrition—he targets *non-therapeutic enhancement mastery*.',
      },
    },
  },
  {
    id: 'app-q226',
    number: 226,
    tier: 'Advanced',
    subfield: 'Animal Ethics & Moral Status',
    topic: 'Korsgaard’s Tethered Good vs. Good Simpliciter',
    sourceAnchor: 'Christine M. Korsgaard, Fellow Creatures (2018), Ch. 2 & 4',
    stem: 'In Christine Korsgaard’s *Fellow Creatures*, why does she argue that "absolute intrinsic value" (G.E. Moore’s *good simpliciter* floating free of any subject) is philosophically confused—and how does her "tethered" *good-for* replace it?',
    options: [
      'She argues value exists only inside human consumer bank accounts',
      'She agrees with Moore that ecosystems possess mind-independent non-natural properties even if no living creature exists',
      'She limits "good-for" strictly to linguistic human beings capable of speaking English',
      'She argues nothing can be good without being *good-for* some valuer/living subject: things are functionally good *for* an organism whose self-maintaining life makes states welcome or harmful—and moral value arises when rational agents legislate respect for every creature’s final good',
    ],
    correctIndex: 3,
    correctExplanation:
      'Korsgaard divides *final good* ("what is good-for a dog or human") from cosmic ranking ("which species is better *simpliciter*"). Every organism with conscious interests has things genuinely *good-for* it; because there is no un-tethered cosmic scoreboard declaring humans "more valuable to the universe," rational legislators must respect every fellow creature’s final good as an end.',
    teachingTakeaway:
      'Value is always *tethered* (good-for someone), never un-tethered ("good *simpliciter* on a cosmic species ladder").',
    distractorAnalysis: {
      0: {
        trapName: 'Market-Price Reduction',
        whyTempting: '"Valuer-dependent" sounds economic.',
        refutation: 'Korsgaard contrasts *Preis* (market price) sharply with *dignity/end-in-itself* standing.',
      },
      1: {
        trapName: 'Moorean Realism Swap',
        whyTempting: 'Quotes G.E. Moore directly.',
        refutation: 'Korsgaard explicitly *rejects* Moorean non-natural *good simpliciter* throughout Chapter 2.',
      },
      2: {
        trapName: 'Linguistic Speciesism',
        whyTempting: 'Kantians used language/reason historically.',
        refutation: 'Korsgaard’s whole thesis extends *good-for* across all sentient animals.',
      },
    },
  },
  {
    id: 'app-q227',
    number: 227,
    tier: 'Advanced',
    subfield: 'Animal Ethics & Moral Status',
    topic: 'Zoopolis on Dependent Agency & Animal Representation',
    sourceAnchor: 'Sue Donaldson & Will Kymlicka, Zoopolis (2011), Ch. 5',
    stem: 'How do Sue Donaldson and Will Kymlicka defend meaningful political *co-citizenship* for domesticated animals when critics object that dogs or cows cannot read ballots or debate public budgets?',
    options: [
      'By forcing domesticated animals into obedience schools until they learn written human symbols',
      'Drawing directly on disability-justice models of *dependent agency*, they show co-citizenship rests on cooperative membership, *embodied communication* of preferences, and empowered human trustees/ombudsmen—just as profoundly cognitively disabled human citizens hold full civic membership without reading legislation',
      'By confining co-citizenship strictly to military working dogs while excluding livestock',
      'By stripping voting rights from all human citizens unable to pass civics exams',
    ],
    correctIndex: 1,
    correctExplanation:
      'Analogizing to Martha Nussbaum and Eva Kittay’s disability political theory, Zoopolis breaks the ableist myth that citizenship equals abstract parliamentary speech: domesticated animals communicate preferences bodily (where to roam, whom to bond with, work discomfort), and democratic institutions owe them formal legal representation and protected status.',
    teachingTakeaway:
      'Disability-theory parallel: Civic membership depends on *belonging + assisted/dependent agency*, not solo ballot literacy.',
    distractorAnalysis: {
      0: {
        trapName: 'Absurd Literacy Fabrication',
        whyTempting: 'Mocks animal citizenship literally.',
        refutation: 'Zoopolis explicitly rejects requiring linguistic/ballot literacy for political citizenship.',
      },
      2: {
        trapName: 'Selective Exclusion',
        whyTempting: 'Service dogs work closely with humans.',
        refutation: 'All domesticated animals bred into human society count as co-citizens.',
      },
      3: {
        trapName: 'Disenfranchisement Inversion',
        whyTempting: 'Highlights parity with disabled humans.',
        refutation: 'Like the Marginal Cases parity argument, Zoopolis *expands* inclusive representation rather than stripping human citizens.',
      },
    },
  },
  {
    id: 'app-q228',
    number: 228,
    tier: 'Advanced',
    subfield: 'Environmental & Climate Ethics',
    topic: 'Rolston’s Holism vs. Animal Rights on Island Culling',
    sourceAnchor: 'Holmes Rolston III, Environmental Ethics (1988); Tom Regan (1983); J. Baird Callicott (1989)',
    stem: 'When non-native feral goats threaten the sole surviving habitat of a critically endangered island plant species, how does Holmes Rolston III resolve the collision between individual animal welfare and systemic species preservation?',
    options: [
      'He bans relocating or removing the feral goats because every individual mammal holds inviolable Reganian rights against interference',
      'He argues non-native plants lack any biological value compared to feral mammals',
      'He prioritizes preserving the endangered *species lineage* and *ecosystemic integrity* over individual invasive animals (preferring humane non-lethal relocation where feasible, yet permitting lethal culling if necessary)—since extinction destroys an irreplaceable evolutionary narrative',
      'He endorses culling native rare plants to convert the island into commercial goat pasture',
    ],
    correctIndex: 2,
    correctExplanation:
      'This real-world case (modeled on San Clemente Island goats vs. endemic island flora) crystallizes the holist/individualist divide: Regan’s rights forbid killing innocent goats even to save rare plants, whereas Rolston (and Leopold/Callicott) judge the *systemic loss of an entire species* vastly graver than removing replaceable non-native individuals.',
    teachingTakeaway:
      'Island Culling Litmus Test: Regan protects individual goats; Rolston/Leopold prioritize irreplaceable *endemic species & biotic integrity*.',
    distractorAnalysis: {
      0: {
        trapName: 'Regan Swap',
        whyTempting: 'Accurately describes Tom Regan’s position.',
        refutation: 'Rolston criticizes purely individualist animal rights specifically for failing to protect threatened species and habitats.',
      },
      1: {
        trapName: 'Sentience-Only Reduction',
        whyTempting: 'Mammals feel pain while plants do not.',
        refutation: 'Rolston insists non-sentient rare plant *species* carry priceless systemic evolutionary value.',
      },
      3: {
        trapName: 'Agricultural Conversion Absurdity',
        whyTempting: 'Inverts environmental conservation completely.',
        refutation: 'Rolston defends native wild biodiversity against human agricultural intrusion.',
      },
    },
  },
  {
    id: 'app-q229',
    number: 229,
    tier: 'Advanced',
    subfield: 'Environmental & Climate Ethics',
    topic: 'Bookchin’s First Nature vs. Second Nature',
    sourceAnchor: 'Murray Bookchin, The Philosophy of Social Ecology (1990) & The Ecology of Freedom (1982)',
    stem: 'In Murray Bookchin’s "dialectical naturalism," how does the distinction between *first nature* (biological evolution) and *second nature* (human social institutions and culture) reject *both* Cartesian dualism and Deep Ecology’s "biocentric leveling"?',
    options: [
      'It holds that human self-consciousness (*second nature*) emerged organically out of evolutionary *first nature*—so humanity shouldn’t dominate nature (dualism) nor erase its uniquely creative moral responsibility into passive biological equivalence (biocentric leveling), but cultivate a rational "free nature"',
      'It holds human culture is totally unnatural pollution that should revert entirely to pre-linguistic caves',
      'It claims biological nature obeys industrial capitalist profit laws naturally',
      'It treats *second nature* as divine supernatural grace unrelated to biological evolution',
    ],
    correctIndex: 0,
    correctExplanation:
      'Bookchin attacks Deep Ecologists who accuse humans of being an unnatural cancer on "first nature" (re-creating dualism upside down!) as well as technocratic exploiters. Because *second nature* evolved from *first nature*, rational, egalitarian democratic communities can become "nature rendered self-conscious"—healing ecological wounds rather than vanishing.',
    teachingTakeaway:
      'Dialectical Naturalism: Culture (*second nature*) grew from biology (*first nature*) -> aim for participatory ecological stewardship ("free nature"), neither domination nor self-hatred.',
    distractorAnalysis: {
      1: {
        trapName: 'Primitivist Misreading',
        whyTempting: 'Some radical greens endorse primitivism.',
        refutation: 'Bookchin explicitly battled eco-primitivism, celebrating rational cities and cooperative democratic culture.',
      },
      2: {
        trapName: 'Social-Darwinist Inversion',
        whyTempting: 'Reads market competition into evolution.',
        refutation: 'Inspired by Kropotkin’s mutual aid, Bookchin emphasizes *cooperation* and complementarity in ecology, condemning capitalist hierarchy.',
      },
      3: {
        trapName: 'Supernatural Dualism',
        whyTempting: 'Separates mind from biology.',
        refutation: 'Bookchin insists *second nature* is strictly natural evolutionary emergence.',
      },
    },
  },
  {
    id: 'app-q230',
    number: 230,
    tier: 'Advanced',
    subfield: 'General Jurisprudence & Legal Authority',
    topic: 'Kelsen’s Dynamic vs. Static Normative Systems',
    sourceAnchor: 'Hans Kelsen, Pure Theory of Law (1960), §27–34',
    stem: 'Why does Hans Kelsen classify moral or traditional natural-law codes as *static* normative systems, whereas positive legal systems are fundamentally *dynamic*?',
    options: [
      'Because positive laws constantly reverse moral truths randomly every morning',
      'Because static systems require courts to hold annual elections while dynamic systems forbid amendments',
      'Because Kelsen restricts *dynamic* systems exclusively to international trade treaties',
      'Because in a *static* system subordinate norms derive by *logical deduction from substantive content* (e.g., deducing "don’t lie" from "be truthful"), whereas in a *dynamic* legal system the Grundnorm strictly *authorizes law-creating organs/procedures*—allowing *any* content enacted validly to become law',
    ],
    correctIndex: 3,
    correctExplanation:
      'Kelsen explains legal positivism cleanly through *dynamic* authorization: the *Grundnorm* does not say "Never enact cruel taxes"; it says "Obey whatever norms the constitution-making organ enacts according to specified procedures." Thus *any* substantive content (even unjust content) becomes legally valid when created through authorized dynamic empowerment (*Stufenbau*).',
    teachingTakeaway:
      'Static = valid by *content deduction* (morality); Dynamic = valid by *authorized procedural empowerment* (positive law).',
    distractorAnalysis: {
      0: {
        trapName: 'Arbitrariness Confusion',
        whyTempting: '"Dynamic" sounds unstable.',
        refutation: 'Dynamic refers to *procedural law-creation empowerment*, fully compatible with stable constitutional order.',
      },
      1: {
        trapName: 'Electoral Literalism',
        whyTempting: 'Associates dynamic change with elections.',
        refutation: 'Kelsen distinguishes *logico-structural* derivation (content vs. authorization), not voting frequency.',
      },
      2: {
        trapName: 'Scope Error',
        whyTempting: 'Kelsen analyzed international law heavily.',
        refutation: 'Dynamic *Stufenbau* structure defines *every* municipal legal system.',
      },
    },
  },
  {
    id: 'app-q231',
    number: 231,
    tier: 'Advanced',
    subfield: 'General Jurisprudence & Legal Authority',
    topic: 'Hart vs. Dworkin on Discretion in Penumbral Gaps',
    sourceAnchor: 'H.L.A. Hart, The Concept of Law (1961), Ch. 7 & Postscript (1994); Ronald Dworkin (1977)',
    stem: 'Why does Ronald Dworkin reject H.L.A. Hart’s view that when linguistic open texture puts a dispute in the "penumbra" of a statute, judges inevitably exercise *strong* quasi-legislative discretion to create new law retroactively?',
    options: [
      'Dworkin insists judges must refuse to issue any ruling in hard cases until parliament amends the code',
      'Dworkin agrees judges exercise unconstrained political policy choice just as Legal Realists claim',
      'Dworkin distinguishes *weak* discretion (judgment needed to apply standards) from *strong* discretion (freedom from binding legal standards)—arguing litigants *already have legal rights* grounded in weighted background moral principles even when clear statutory rules run out',
      'Dworkin claims statutory words never have any settled core meaning at all',
    ],
    correctIndex: 2,
    correctExplanation:
      'For Dworkin, Hart’s quasi-legislative discretion means the losing litigant gets punished under *newly invented retroactive judge-made law*. By incorporating background political-moral *principles* (like those in *Riggs v. Palmer* and *Henningsen*) inside the law itself, judges have *weak* discretion (interpreting principles carefully) without *strong* discretion (legislating freely).',
    teachingTakeaway:
      'Weak discretion = hard judgment under binding legal principles; Strong discretion = legal standards ran out (Hart) — Dworkin denies strong discretion.',
    distractorAnalysis: {
      0: {
        trapName: 'Non-Liquet Invention',
        whyTempting: 'Avoids judicial lawmaking.',
        refutation: 'Dworkin holds judges *must* decide cases by finding the existing principled right answer.',
      },
      1: {
        trapName: 'Realist Inversion',
        whyTempting: 'Uses Dworkin’s terminology loosely.',
        refutation: 'Dworkin *denies* strong legislative discretion—arguing binding principles constrain judges.',
      },
      3: {
        trapName: 'Radical Deconstruction Trap',
        whyTempting: 'Penumbral disputes feel indeterminate.',
        refutation: 'Dworkin readily accepts easy, settled statutory cases alongside hard principled ones.',
      },
    },
  },
  {
    id: 'app-q232',
    number: 232,
    tier: 'Advanced',
    subfield: 'Punishment, Criminal & Tort Justice',
    topic: 'Hegelian Annulment vs. Duff’s Civic Communication',
    sourceAnchor: 'G.W.F. Hegel, Philosophy of Right (1821), §§90–103; R.A. Duff (2001)',
    stem: 'How does R.A. Duff’s communicative theory compare with Hegel’s classical retributive thesis that punishment "annuls the wrong" by demonstrating the right’s enduring validity?',
    options: [
      'Hegel advocated abolishing all state courts in favor of private family blood feuds',
      'Duff builds directly on Hegel’s insight that punishment addresses the offender as a rational moral agent to refute the crime’s false claim of superiority—while turning Hegel’s metaphysical "annulment" into concrete, liberal *civic moral communication* seeking repentance and reconciliation',
      'Duff adopts Hegel’s claim that every crime mathematically dictates the identical physical injury (*lex talionis*)',
      'Hegel relied exclusively on Benthamite general deterrence while rejecting retributive desert',
    ],
    correctIndex: 1,
    correctExplanation:
      'Critics mock Hegel’s "punishment negates the negation of right" as mystical metaphysics. Yet contemporary communicative theorists (Jean Hampton and R.A. Duff) show Hegel’s enduring core: a serious wrong asserts the victim doesn’t matter; proportional public punishment symbolically *reaffirms* the victim’s equal civic worth and calls the wrongdoer back as a rational moral equal.',
    teachingTakeaway:
      'Hegel’s "annulment" stripped of mysticism = public communicative vindication refuting the crime’s insulting message to the victim and community.',
    distractorAnalysis: {
      0: {
        trapName: 'Vengeance Misreading',
        whyTempting: 'Retribution gets confused with private revenge.',
        refutation: 'Hegel expressly contrasts *revenge* (subjective infinite retaliation) with impartial *public legal punishment*.',
      },
      2: {
        trapName: 'Crude Lex Talionis Trap',
        whyTempting: 'Kant/Hegel are linked with "an eye for an eye."',
        refutation: 'Hegel explicitly *mocked* literal *lex talionis* ("what if a thief is toothless or one-eyed?") in favor of proportionate *value equivalence*.',
      },
      3: {
        trapName: 'Utilitarian Swap',
        whyTempting: 'Conflates two German/English poles.',
        refutation: 'Hegel famously attacked Feuerbach’s threat-deterrence theory as "treating a human being like raising a stick against a dog."',
      },
    },
  },
  {
    id: 'app-q233',
    number: 233,
    tier: 'Advanced',
    subfield: 'Punishment, Criminal & Tort Justice',
    topic: 'Calabresi’s Cheapest Cost Avoider vs. Weinrib',
    sourceAnchor: 'Guido Calabresi, The Costs of Accidents (1970); Ernest Weinrib, The Idea of Private Law (1995)',
    stem: 'Why does Ernest Weinrib argue that Guido Calabresi’s economic-tort criterion—assigning liability to the *cheapest cost avoider* (whichever party can prevent accidents at lowest cost)—destroys the coherence of private tort justice?',
    options: [
      'Because "cheapest cost avoider" assesses systemic forward-looking market efficiency *independent of whether that party actually wronged anyone*—severing plaintiff-defendant relational culpability and potentially forcing innocent victims to subsidize reckless injurers if victims could prevent crashes cheaper',
      'Because Calabresi wanted criminal judges to double accident costs artificially',
      'Because economic analysis requires every tort jury to perform quantum thermodynamic modeling',
      'Because Weinrib argues negligent motorists should never compensate pedestrians under corrective justice',
    ],
    correctIndex: 0,
    correctExplanation:
      'Suppose an impatient pedestrian could wear bright neon armor cheaper than a factory installs quiet safety brakes: under pure cheapest-cost-avoider logic, blaming the factory ignores efficient cost allocation. Weinrib protests that assigning tort liability without a *wrongful breach linking defendant to plaintiff* turns private law into covert economic central planning.',
    teachingTakeaway:
      'Cheapest Cost Avoider optimizes *future accident economics*; Corrective Justice enforces *bilateral relational wrongfulness*.',
    distractorAnalysis: {
      1: {
        trapName: 'Cost-Inflation Misreading',
        whyTempting: 'Calabresi analyzes "costs of accidents."',
        refutation: 'Calabresi’s overarching goal is *minimizing* primary, secondary, and tertiary accident costs.',
      },
      2: {
        trapName: 'Absurd Technicality',
        whyTempting: 'Economic models use formal math.',
        refutation: 'Law-and-economics applies microeconomic cost-benefit calculus (Learned Hand formula), not physics.',
      },
      3: {
        trapName: 'Weinrib Reversal',
        whyTempting: 'Tests which side holds which view.',
        refutation: 'Weinrib *strongly affirms* negligent drivers owe direct corrective compensation to injured pedestrians.',
      },
    },
  },
  {
    id: 'app-q234',
    number: 234,
    tier: 'Advanced',
    subfield: 'Just War Theory & Intervention',
    topic: 'Moral Hazard Critique of Humanitarian Intervention',
    sourceAnchor: 'Alan Kuperman, "The Moral Hazard of Humanitarian Intervention" (2008); James Pattison (2010)',
    stem: 'What empirical-moral dilemma does the *moral hazard* objection pose for humanitarian intervention / R2P doctrines?',
    options: [
      'Soldiers intervening abroad inevitably suffer moral guilt for refusing to invade peaceful trade partners',
      'Intervening militarily guarantees permanent economic collapse inside the intervening donor state',
      'Promising international intervention against regime atrocities never influences domestic political actors inside unstable states',
      'Expectation that foreign powers will intervene to rescue oppressed rebels if casualties mount can unintentionally incentivize reckless minority rebellions and provoke brutal regime crackdowns—escalating civilian bloodshed before rescue arrives',
    ],
    correctIndex: 3,
    correctExplanation:
      'Borrowed from insurance economics (where insuring cars against theft reduces drivers’ caution), Alan Kuperman argued the R2P promise of cavalry rescue led weak insurgent groups to escalate armed rebellion expecting NATO air cover—provoking severe genocidal retaliation. Theorists like James Pattison respond by restricting intervention triggers, pairing protective diplomacy, and refusing blanket automatic rescue to reckless escalators.',
    teachingTakeaway:
      'Moral hazard in R2P: the expectation of external rescue can perversely encourage risky armed rebellion and trigger worse civilian reprisals.',
    distractorAnalysis: {
      0: {
        trapName: 'Dirty-Hands Mix',
        whyTempting: '"Moral" appears in both phrases.',
        refutation: 'Moral hazard is an *incentive distortion* mechanism, distinct from Walzerian dirty hands.',
      },
      1: {
        trapName: 'Donor-Budget Error',
        whyTempting: 'Interventions are expensive.',
        refutation: 'The moral hazard mechanism targets *perverse incentives inside the conflict zone*, not donor budgets.',
      },
      2: {
        trapName: 'Incentive-Denial Error',
        whyTempting: 'Downplays strategic deterrence.',
        refutation: 'International expectations palpably reshape rebel and regime calculations—which is the precise puzzle.',
      },
    },
  },
  {
    id: 'app-q235',
    number: 235,
    tier: 'Advanced',
    subfield: 'Business, Engineering, Information & Research Ethics',
    topic: 'Davis’s Complicity Critique of De George',
    sourceAnchor: 'Michael Davis, "Some Paradoxes of Whistleblowing" (Business & Professional Ethics Journal, 1996); Richard De George (1982)',
    stem: 'Why does Michael Davis criticize Richard De George’s high threshold for *obligatory* external whistleblowing (requiring solid documentation plus reasonable chance of preventing harm), offering a "complicity theory" instead?',
    options: [
      'Davis argues employees owe zero obligations ever to report safety hazards because firms assume total corporate liability',
      'Davis argues an engineer’s primary duty isn’t predicting whether public leaks will miraculously save the day (martyrdom efficacy)—rather, once you knowingly remain part of an activity deceiving or endangering the public, simply *refusing complicity* in unsafe work requires speaking up cleanly',
      'Davis concludes external whistleblowing is always morally forbidden unless the company’s stock price increases',
      'Davis replaces De George’s entire framework with Milton Friedman’s shareholder primacy without exception',
    ],
    correctIndex: 1,
    correctExplanation:
      'Davis spots three paradoxes in De George’s standard view: why must whistleblowing be a heroic tragedy where your duty disappears if management is too stubborn to listen (Condition 5)? On Davis’s *complicity* model, professionals must never lend their technical expertise to hidden public harms—meaning truth-telling avoids personal *moral complicity* even when efficacy looks uncertain.',
    teachingTakeaway:
      'De George focuses on *preventing public harm* (efficacy required for obligation); Davis focuses on *avoiding personal complicity* in technical deception.',
    distractorAnalysis: {
      0: {
        trapName: 'Corporate-Shield Inversion',
        whyTempting: 'Corporate structure separates individual employees.',
        refutation: 'Davis holds professionals *personally* morally implicated when participating in dangerous sign-offs.',
      },
      2: {
        trapName: 'Stock-Price Fabrication',
        whyTempting: 'Whistleblowing hurts share prices.',
        refutation: 'Davis defends *stricter* non-complicity responsibilities, not stock-price deference.',
      },
      3: {
        trapName: 'Friedman Swap',
        whyTempting: 'Invokes another business-ethics figure.',
        refutation: 'Davis is an engineering-ethics professionalist, sharply opposing treating engineering safety as mere profit maximization.',
      },
    },
  },
  {
    id: 'app-q236',
    number: 236,
    tier: 'Advanced',
    subfield: 'Business, Engineering, Information & Research Ethics',
    topic: 'Floridi’s Level of Abstraction (LoA) Method',
    sourceAnchor: 'Luciano Floridi, The Ethics of Information (2013), Ch. 3 & 7',
    stem: 'What methodological function does Luciano Floridi’s *Method of Levels of Abstraction* (LoA) serve when evaluating moral agency and responsibility in complex sociotechnical or corporate systems?',
    options: [
      'It obscures exact causal chains so corporate managers can escape accountability indefinitely',
      'It proves artificial chatbots possess identical human consciousness at every descriptive level',
      'It clarifies that attributions of agency, accountability, and moral patienthood depend explicitly on the chosen set of observable properties (*observables* at a given LoA)—allowing us to hold autonomous or distributed artificial agents *morally accountable* without claiming they possess phenomenal sentience',
      'It restricts all ethical philosophy strictly to binary machine assembly code',
    ],
    correctIndex: 2,
    correctExplanation:
      'Rather than getting trapped debating whether an algorithm or corporation "really feels guilt inside," Floridi’s LoA method asks at a specific behavioral/interactional level whether an agent acts *interactively, autonomously, and adaptively*—justifying "mind-less morality" (moral accountability/censure/correction) without requiring biological consciousness.',
    teachingTakeaway:
      'Floridi’s LoA breaks the "no consciousness = no accountability" deadlock by specifying exactly which *observables* ground distributed moral responsibility.',
    distractorAnalysis: {
      0: {
        trapName: 'Accountability-Evasion Inversion',
        whyTempting: '"Abstraction" sounds evasive.',
        refutation: 'Floridi explicitly uses LoA to *close* responsibility gaps rather than let managers hide behind complexity.',
      },
      1: {
        trapName: 'Phenomenal-Consciousness Claim',
        whyTempting: 'AI agency debates often center on sentience.',
        refutation: 'Floridi famously separates *moral agency/accountability* at a functional LoA from phenomenal consciousness.',
      },
      3: {
        trapName: 'Low-Level Code Reduction',
        whyTempting: 'Confuses philosophical "abstraction" with hardware registers.',
        refutation: 'LoAs range across biological, legal, corporate, and socio-informational levels simultaneously.',
      },
    },
  },
  {
    id: 'app-q237',
    number: 237,
    tier: 'Expert',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    topic: 'Buchanan & Brock vs. Dworkin on Identity & Directives',
    sourceAnchor: 'Allen Buchanan & Dan Brock, Deciding for Others (1989), Ch. 3; Ronald Dworkin (1993)',
    stem: 'How do Allen Buchanan and Dan Brock use Derek Parfit’s psychological-continuity theory of personal identity to pinpoint the exact limit of an advance directive’s authority in progressive neurological disease?',
    options: [
      'They argue biological DNA continuity binds every living cell unconditionally regardless of consciousness',
      'They contend advance directives should be legally banned altogether for anyone over age sixty',
      'They assert family proxies never need to respect living wills once a patient loses speech ability',
      'They argue that if severe brain destruction leaves a patient with near-zero psychological continuity with the earlier author—yet the *later* patient retains enough conscious capacity to feel present comfort/pain—the earlier directive loses authority because the author and current conscious subject may no longer share sufficient continuity to govern as one self',
    ],
    correctIndex: 3,
    correctExplanation:
      'While defending advance directives strongly in standard coma/PVS cases (where *no* experiential interests remain) and moderate impairment, Buchanan and Brock tackle the Parfitian edge case: if radical dementia creates a pleasant, distinct "successor consciousness" severed from prior memories and values, treating a past directive as absolute self-rule over a *new* happy conscious subject stretches personal identity past breaking point—paralleling Dresser against Dworkin.',
    teachingTakeaway:
      'Parfitian threshold in advance directives: Zero current consciousness (PVS) -> directive binds; Severe continuity break + happy current life -> critical challenge to precedent autonomy.',
    distractorAnalysis: {
      0: {
        trapName: 'Animalism/DNA Trap',
        whyTempting: 'Biological identity persists across dementia.',
        refutation: 'Buchanan and Brock explicitly adopt a *psychological* Parfitian connectedness model, rejecting bare biological continuity as sufficient.',
      },
      1: {
        trapName: 'Age-Ban Fabrication',
        whyTempting: 'Targets older populations.',
        refutation: 'They staunchly champion advance directives across virtually all standard clinical scenarios.',
      },
      2: {
        trapName: 'Wholesale Directive Dismissal',
        whyTempting: 'Overstates their narrow Parfitian exception.',
        refutation: 'Loss of speech in stroke or coma preserves directive authority fully; only radical discontinuity + flourishing present interests raises the challenge.',
      },
    },
  },
  {
    id: 'app-q238',
    number: 238,
    tier: 'Expert',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    topic: 'Instrumental Priority vs. Social-Worth Eugenics in Triage',
    sourceAnchor: 'Ezekiel Emanuel et al. (NEJM, 2020); Dan Brock (2004)',
    stem: 'In pandemic triage ethics (Emanuel et al. 2020), why is granting priority for scarce vaccines or ventilators to frontline ICU nurses and physicians defended as *narrow instrumental value*, rather than opening the door to judging patients’ general "broad social worth"?',
    options: [
      'Because broad social-worth panels (like Seattle’s infamous 1960s "God Committee" favoring bank executives or churchgoers) introduce discriminatory class and moral bias, whereas narrow instrumental priority during an acute pandemic targets *specific crisis-multiplier utility*—saving one ICU clinician enables saving dozens of future patients',
      'Because medical workers inherently possess superior moral worth as human beings over teachers or parents',
      'Because Emanuel et al. endorse awarding extra triage points to wealthy corporate donors who fund hospitals',
      'Because frontline workers agree to waive all bodily autonomy rights when signing employment contracts',
    ],
    correctIndex: 0,
    correctExplanation:
      'Remember the notorious 1962 Seattle Artificial Kidney Center "God Committee" that allocated scarce dialysis machines based on Boy Scout leadership and net worth! Modern bioethics strictly bans *broad social-worth* scoring. Emanuel et al. defend *narrow instrumental priority* strictly because healthy respiratory therapists and ICU nurses directly multiply lives saved *inside the pandemic emergency itself* (alongside reciprocity for heightened risk).',
    teachingTakeaway:
      'Never confuse *Broad Social Worth* (banned discriminatory class judging) with *Narrow Pandemic Instrumental Value* (saving frontline clinicians saves downstream lives).',
    distractorAnalysis: {
      1: {
        trapName: 'Intrinsic-Hierarchy Fallacy',
        whyTempting: 'Prioritizing clinicians sounds elitist.',
        refutation: 'Their priority is *strictly instrumental* to saving others’ lives, never claiming clinicians hold higher intrinsic human dignity.',
      },
      2: {
        trapName: 'Donor-Privilege Fabrication',
        whyTempting: 'Philanthropy affects hospital influence.',
        refutation: 'Emanuel et al. explicitly forbid wealth, political rank, or philanthropy from entering triage scores.',
      },
      3: {
        trapName: 'Contractual Waiver Myth',
        whyTempting: 'Duty to treat creates professional risk.',
        refutation: 'Frontline clinicians retain full human rights and receive *reciprocity priority*, not stripped autonomy.',
      },
    },
  },
  {
    id: 'app-q239',
    number: 239,
    tier: 'Expert',
    subfield: 'Bioethics, Autonomy & Clinical Triage',
    topic: 'Marquis FLO Meets Thomson’s Bodily Rights Defense',
    sourceAnchor: 'Don Marquis (1989); Judith Jarvis Thomson (1971); David Boonin, A Defense of Abortion (2003)',
    stem: 'Even if Don Marquis’s "Future-Like-Ours" (FLO) argument fully succeeds in proving that a fetus has a prima facie *right to life* as strong as an adult violinist’s, how does Judith Jarvis Thomson’s framework still challenge Marquis’s anti-abortion conclusion?',
    options: [
      'Thomson’s bodily-rights argument proves that an early fetus lacks any Future-Like-Ours completely',
      'Thomson insists an unconscious adult violinist possesses zero valuable future experiences',
      'Because proving a fetus has an FLO only establishes the *right to life* that Thomson *already conceded from page one*—leaving untouched Thomson’s independent argument that the right to life does not confer a right to non-consensual use of another person’s body',
      'Because Marquis agrees abortion is permissible in 100% of pregnancies whenever Thomson’s violinist case applies',
    ],
    correctIndex: 2,
    correctExplanation:
      'As David Boonin observes in *A Defense of Abortion*, Marquis and Thomson debate orthogonal premises: Marquis proves *why* killing a fetus is like killing an adult (same FLO loss -> right to life), yet Thomson’s violinist *already possesses* a full adult FLO! Therefore, unless Marquis refutes Thomson’s separation of *right to life* from *right to bodily support* (e.g., via responsibility/tacit-support objections), FLO alone cannot prove abortion impermissible.',
    teachingTakeaway:
      'Marquis proves *fetal FLO* (right to life); Thomson *granted* right to life on page 1 -> Marquis still has to answer the *bodily-use* Violinist gap!',
    distractorAnalysis: {
      0: {
        trapName: 'Premise Inversion',
        whyTempting: 'Blurs pro-choice arguments together.',
        refutation: 'Thomson grants full adult-equivalent personhood/right to life rather than denying the fetus’s future.',
      },
      1: {
        trapName: 'Violinist Distortion',
        whyTempting: 'The violinist is unconscious in the story.',
        refutation: 'He is temporarily unconscious on life support for nine months—fully possessing an adult FLO once recovered.',
      },
      3: {
        trapName: 'Marquis Concession Myth',
        whyTempting: 'Thinks Marquis drops his thesis.',
        refutation: 'Marquis holds abortion is almost always wrong, relying separately on causal responsibility replies against Thomson.',
      },
    },
  },
  {
    id: 'app-q240',
    number: 240,
    tier: 'Expert',
    subfield: 'Animal Ethics & Moral Status',
    topic: 'Regan’s Worse-Off Principle vs. Aggregation',
    sourceAnchor: 'Tom Regan, The Case for Animal Rights (1983), Ch. 8 ("The Lifeboat Case")',
    stem: 'In Tom Regan’s lifeboat thought experiment, why does his *Worse-Off Principle* choose sacrificing **even a million dogs** rather than one normal human when harms are non-comparable—yet choose saving **four humans** over one dog strictly *without* summing utilities?',
    options: [
      'Because Regan adopts act utilitarianism temporarily whenever emergencies exceed ten individuals',
      'Because Regan insists non-aggregative deontological rights compare *only the worst individual harm each distinct being suffers* (where human death removes vastly more opportunities for satisfaction than a dog’s death), forbidding summing lesser harms across multiple individuals to outweigh one greater harm',
      'Because dogs fail Regan’s subject-of-a-life criterion entirely, possessing zero inherent value',
      'Because Regan restricts the Miniride Principle exclusively to insect species',
    ],
    correctIndex: 1,
    correctExplanation:
      'This is Regan’s crucial non-utilitarian firewall: *Miniride* counts numbers ("sacrifice the few, not the many") *only* when everyone faces roughly *equal/comparable* harm. Under the *Worse-Off Principle* (unequal harms: human death vs. dog death), deontology strictly forbids *summing* many smaller harms across multiple beings ("1,000 dogs’ lesser death-harm") to defeat one greater individual harm—even though critics like Singer and Jamieson question this sharp non-aggregation.',
    teachingTakeaway:
      'Equal harms -> *Miniride* (minimize overridden rights); Unequal harms -> *Worse-Off* (compare individual peak harm—NO utilitarian aggregation across heads!).',
    distractorAnalysis: {
      0: {
        trapName: 'Utilitarian Relapse Trap',
        whyTempting: 'Harm-magnitude comparisons sound consequentialist.',
        refutation: 'Precisely because Regan bans cross-life *summing*, 1,000,000 dogs don’t aggregate past 1 human under Worse-Off.',
      },
      2: {
        trapName: 'Subjecthood Erasure',
        whyTempting: 'Saving the human sounds like demoting dogs.',
        refutation: 'Regan explicitly affirms dogs ARE full subjects-of-a-life with *equal* inherent value—distinguishing equal value from unequal *magnitude of death-harm*.',
      },
      3: {
        trapName: 'Scope Absurdity',
        whyTempting: 'Inverts Regan’s scope.',
        refutation: 'Regan limits subjects-of-a-life largely to mentally normal mammals (over 1 year old) and birds, not insects.',
      },
    },
  },
  {
    id: 'app-q241',
    number: 241,
    tier: 'Expert',
    subfield: 'Animal Ethics & Moral Status',
    topic: 'McMahan on Predation vs. Ecological & Sovereign Restraint',
    sourceAnchor: 'Jeff McMahan, "The Meat Eaters" (NYT / 2010) & "The Moral Problem of Predation" (2015); Donaldson & Kymlicka (2011)',
    stem: 'In "The Meat Eaters" and his follow-up essays on predation, what nuanced stance does Jeff McMahan defend regarding eliminating wild carnivores?',
    options: [
      'He argues we have *pro tanto* instrumental/beneficent reasons to wish wild animal predation ceased *if* ecologically safe painless alternatives existed—while firmly stressing we must *not* recklessly cull predators today because catastrophic ecological collapse would cause vastly greater suffering',
      'He demands immediate military extermination of all wild lions, wolves, and sharks globally',
      'He argues predators commit intentional criminal murder requiring animal criminal trials',
      'He defends eating factory-farmed beef to encourage predator populations in the wild',
    ],
    correctIndex: 0,
    correctExplanation:
      'Critics mocked McMahan as calling for immediate war on lions. In reality, he separates *pro tanto moral desirability* (vast violent tearing-apart of sentient prey is intrinsically regrettable, so hypothetical safe ecological redesign would reduce suffering) from *all-things-considered practical caution* (current ecosystems collapse without apex predators, multiplying starvation—and Zoopolis adds sovereign limits).',
    teachingTakeaway:
      'Separate *pro tanto wish* ("less wild violence if safe") from *practical policy* ("don’t wreck fragile ecosystems with clumsy culling").',
    distractorAnalysis: {
      1: {
        trapName: 'Reckless-Extermination Strawman',
        whyTempting: 'Media headlines caricatured McMahan’s article.',
        refutation: 'McMahan repeatedly warns against reckless predator culling due to catastrophic trophic instability.',
      },
      2: {
        trapName: 'Moral-Agent Attribution Error',
        whyTempting: 'Calls killing bad.',
        refutation: 'Wild lions aren’t *moral agents* committing blameworthy wrongs; predation is a *natural evil* for prey.',
      },
      3: {
        trapName: 'Dietary Inversion',
        whyTempting: 'Mocks vegan philosophy.',
        refutation: 'McMahan argues strictly *against* human meat-eating and factory cruelty.',
      },
    },
  },
  {
    id: 'app-q242',
    number: 242,
    tier: 'Expert',
    subfield: 'Environmental & Climate Ethics',
    topic: 'Weitzman Fat Tails & Non-Substitutable Climate Capital',
    sourceAnchor: 'Martin Weitzman (2009); John Broome, Climate Matters (2012), Ch. 7–8; Mark Sagoff',
    stem: 'How do Martin Weitzman’s "Dismal Theorem" (fat-tailed catastrophic risk) and ecological economics’ critique of *weak sustainability* undermine standard deterministic cost-benefit models of climate delay?',
    options: [
      'They prove rising temperatures double polar agricultural profits exponentially without risk',
      'They insist money and manufactured gadgets substitute seamlessly for collapsed atmospheric oxygen or ocean ecosystems',
      'They endorse setting pure time preference ($\delta$) to 10% annually so distant centuries carry zero policy weight',
      'Because thick uncertainty tails allow extreme low-probability planetary catastrophe to overwhelm finite expected utility—and irreproducible biological systems (*critical natural capital*) cannot simply be substituted infinitely by manufactured cash or consumer goods',
    ],
    correctIndex: 3,
    correctExplanation:
      'Standard IAMs assume smooth predictable damages where slightly richer GDP in 2100 easily compensates lost coral reefs (*weak sustainability*). Weitzman shows structurally uncertain climate sensitivity produces "fat tails" where worst-case collapse dominates expected disutility, while strong sustainability notes stable climate and extinct species cannot simply be bought back with extra laptops.',
    teachingTakeaway:
      'Fat tails (catastrophic ruin risks) + Non-substitutable natural capital (*strong sustainability*) defeat complacent "wait and grow richer" cost-benefit curves.',
    distractorAnalysis: {
      0: {
        trapName: 'Optimistic Fabrication',
        whyTempting: 'Nordhaus notes slight early warming gains in high latitudes.',
        refutation: 'Weitzman demonstrates catastrophic global tipping risks dominate upper warming bands.',
      },
      1: {
        trapName: 'Weak-Sustainability Definition',
        whyTempting: 'Describes the exact assumption *being criticized*.',
        refutation: 'Ecological economists reject infinite substitutability between critical biosphere systems and manufactured goods.',
      },
      2: {
        trapName: 'Discounting Reversal',
        whyTempting: '10% $\delta$ erases future harm.',
        refutation: 'Weitzman and Broome show catastrophic uncertainty *lowers* effective safe discount rates, demanding *urgent* abatement.',
      },
    },
  },
  {
    id: 'app-q243',
    number: 243,
    tier: 'Expert',
    subfield: 'Environmental & Climate Ethics',
    topic: 'Critiques of Taylor’s Biocentric Egalitarianism',
    sourceAnchor: 'Paul W. Taylor (1986); James Sterba (1995); David Schmidtz, "Are All Species Equal?" (1998)',
    stem: 'What paradox do environmental philosophers like David Schmidtz and James Sterba expose inside Paul Taylor’s strict *biocentric egalitarianism* (equal inherent worth for every microbe, oak, and human)?',
    options: [
      'Taylor secretly excludes microbes from the class of living organisms altogether',
      'If humans are genuinely *morally permitted* to kill millions of pathogenic bacteria or weeds under self-defense and basic nutrition while bacteria/wolves cannot reciprocate, critics ask whether calling every organism "equal in inherent worth" retains substantive bite—or whether non-arbitrary *graded moral standing* (e.g., Schmidtz’s speciesism-free hierarchy of capacities) is more honest',
      'Taylor prohibits humans from taking antibiotics even for fatal bacterial meningitis',
      'Taylor grants non-living rocks and granite cliffs identical inherent worth with mammals',
    ],
    correctIndex: 1,
    correctExplanation:
      'Taylor defends *equal inherent worth* while permitting humans to swat mosquitoes, harvest plants, and cure bacterial infections via his priority rules. Schmidtz and Sterba challenge this gap: if you consistently prioritize sentient mammals over blades of grass whenever non-vital conflicts arise (or defend human life over cholera bacteria), why deny *graded degrees* of moral significance grounded in capacities rather than arbitrary species?',
    teachingTakeaway:
      'Egalitarian Biocentric Paradox: Taylor affirms *equal worth* yet constructs priority rules yielding *unequal outcomes*—prompting Schmidtz’s capacity-graded pluralism.',
    distractorAnalysis: {
      0: {
        trapName: 'Scope Misreading',
        whyTempting: 'Microbes feel tiny.',
        refutation: 'Taylor explicitly includes all living organisms (plants, fungi, microbes) as teleological centers of life.',
      },
      2: {
        trapName: 'Self-Defense Omission',
        whyTempting: 'Equality implies non-harm.',
        refutation: 'Taylor’s Principle of Self-Defense explicitly *permits* antibiotics against lethal pathogens.',
      },
      3: {
        trapName: 'Abiotic Overreach',
        whyTempting: 'Leopold’s land ethic covers soils/waters.',
        refutation: 'Taylor draws the biocentric boundary strictly at *living organisms*, excluding non-living rocks.',
      },
    },
  },
  {
    id: 'app-q244',
    number: 244,
    tier: 'Expert',
    subfield: 'General Jurisprudence & Legal Authority',
    topic: 'Coleman’s Conventionality Thesis & Soft Positivism',
    sourceAnchor: 'Jules L. Coleman, The Practice of Principle (2001), Lecture 6–8; Ronald Dworkin (1986)',
    stem: 'How does Jules Coleman’s *Conventionality Thesis* (and shared cooperative activity account) defend Inclusive Legal Positivism against *both* Dworkin’s semantic sting and Raz’s Authority Argument?',
    options: [
      'By denying judges ever use shared social practices when recognizing statutory validity',
      'By conceding that the Sources Thesis is strictly true across every legal system without exception',
      'By arguing the Rule of Recognition is a conventional coordination practice among officials fixing *criteria* of validity (which can contingently point to moral principles—so officials share a convention about *what test applies* even when debating concrete applications), while maintaining authority claims do not demand content-free identification everywhere',
      'By merging Inclusive Positivism completely into John Finnis’s Thomistic natural law',
    ],
    correctIndex: 2,
    correctExplanation:
      'Drawing on Michael Bratman’s shared cooperative activity, Coleman separates agreeing on a *rule* ("enforce Equal Protection") from agreeing on *every concrete application*. Thus officials maintain a social-fact Rule of Recognition (against Dworkin’s theoretical-disagreement attack) while allowing moral criteria inside law without destroying ordinary coordination authority (against Raz).',
    teachingTakeaway:
      'Coleman’s Inclusive Defense: Officials can share a *conventional social rule* pointing to morality while disagreeing about *hard applications*—and still coordinate effectively.',
    distractorAnalysis: {
      0: {
        trapName: 'Positivism Denial',
        whyTempting: 'Tests Coleman’s stance.',
        refutation: 'Official shared practice IS the bedrock of Coleman’s social-fact positivism.',
      },
      1: {
        trapName: 'Exclusive Capitulation',
        whyTempting: 'Raz defends the Sources Thesis.',
        refutation: 'Coleman is the preeminent *opponent* of Raz’s exclusive Sources Thesis inside positivism.',
      },
      3: {
        trapName: 'Natural Law Merge',
        whyTempting: 'Allowing moral tests resembles natural law.',
        refutation: 'Coleman strictly holds moral criteria enter law *only contingently* via official convention, never by conceptual necessity.',
      },
    },
  },
  {
    id: 'app-q245',
    number: 245,
    tier: 'Expert',
    subfield: 'General Jurisprudence & Legal Authority',
    topic: 'Raz on Valid Wicked Law vs. Judicial Moral Duty',
    sourceAnchor: 'Joseph Raz, The Authority of Law (1979) & Ethics in the Public Domain (1994), Ch. 10 & 14',
    stem: 'Under Joseph Raz’s Exclusive Legal Positivism, how should an appellate judge in a morally wicked regime (such as Apartheid South Africa) respond when positive source-based statutes mandate grave racial injustice?',
    options: [
      'Recognize truthfully that the wicked statute IS legally valid under social sources—while acknowledging that *moral duty* (which overrides purely legal duties whenever law lacks legitimate authority) may require the judge to resign, exploit loopholes, or even lie about what the positive law demands in order to achieve justice',
      'Always enforce the wicked statute faithfully because legal validity automatically imposes an absolute moral duty to obey',
      'Declare the statute legally invalid by appealing to Radbruch’s Disavowal Formula as an exclusive positivist',
      'Claim no Apartheid statutes existed as valid law because they failed Dworkin’s constructive justification',
    ],
    correctIndex: 0,
    correctExplanation:
      'Exclusive positivism never teaches blind moral conformity to evil statutes! Raz rigorously splits "What does the valid positive law say?" (determined solely by social sources) from "What ought the judge morally to do?" (determined by all-things-considered moral reason, which in wicked courts can demand judicial disobedience, subversion, or resignation).',
    teachingTakeaway:
      'Valid Law ≠ Moral Duty to Enforce: Raz holds judges are human moral agents first—if valid positive law is deeply wicked, moral duty may require subverting or resigning.',
    distractorAnalysis: {
      1: {
        trapName: 'Positivist Obedience Myth',
        whyTempting: 'Historically critics accused legal positivism of fostering judicial submissiveness.',
        refutation: 'Both Hart and Raz insist calling an unjust rule "valid law" *never* creates a moral obligation to enforce it.',
      },
      2: {
        trapName: 'Radbruch Import',
        whyTempting: 'Radbruch invalidates wicked statutes.',
        refutation: 'Invalidating statutes by moral horror directly contradicts Raz’s social-sources Exclusive Positivism.',
      },
      3: {
        trapName: 'Dworkin Interpretivist Mix',
        whyTempting: 'Dworkin explores wicked-law adjudication similarly.',
        refutation: 'Dworkin relies on *fit + moral justification*; Raz rejects interpretivism and preserves social-fact validity cleanly.',
      },
    },
  },
  {
    id: 'app-q246',
    number: 246,
    tier: 'Expert',
    subfield: 'Punishment, Criminal & Tort Justice',
    topic: 'Alexander & Ferzan vs. Moore on Resultant Luck',
    sourceAnchor: 'Larry Alexander & Kimberly Kessler Ferzan, Crime and Culpability (2009); Michael S. Moore (1997)',
    stem: 'What radical reform of criminal doctrine do strict control-theorists Larry Alexander and Kimberly Kessler Ferzan advocate against Michael Moore’s retributive defense of outcome-sensitivity?',
    options: [
      'Doubling criminal sentences whenever an attempted shooter hits a bystander purely by bad luck',
      'Replacing all subjective *mens rea* intent inquiries with strict-liability corporate fines',
      'Abolishing criminal punishment for unsuccessful attempts altogether until physical injury occurs',
      'Eliminating *results* from criminal desert completely: treating unleashed culpable risk-taking (*mens rea* + releasing risk) as the sole measure of criminal desert, so completed murders and identical failed attempts carry identical retributive punishment',
    ],
    correctIndex: 3,
    correctExplanation:
      'In *Crime and Culpability*, Alexander and Ferzan pursue the anti-moral-luck Control Principle relentlessly: once an assassin pulls the trigger or a drunk driver swerves through an intersection, whether a pedestrian happens to step into the path is pure luck beyond the actor’s control—so criminal desert should track subjective unleashed culpability alone (putting completed harm purely into civil tort compensation).',
    teachingTakeaway:
      'Alexander & Ferzan = pure anti-luck culpability (completed murder = failed attempt); Moore = real-world harm adds independent retributive desert.',
    distractorAnalysis: {
      0: {
        trapName: 'Moore Position Swap',
        whyTempting: 'Describes standard current law’s outcome-sensitivity.',
        refutation: 'Alexander and Ferzan argue precisely *against* harsher punishment for lucky/unlucky completed outcomes.',
      },
      1: {
        trapName: 'Strict-Liability Inversion',
        whyTempting: 'Mentions *mens rea* reform.',
        refutation: 'They champion *pure* subjective *mens rea* culpability and abolish strict criminal liability completely.',
      },
      2: {
        trapName: 'Attempt-Impunity Misreading',
        whyTempting: 'Tries to reverse attempt vs. completion.',
        refutation: 'They punish *failed attempts just as severely* as completed crimes (because culpability is identical), never letting attempts off free.',
      },
    },
  },
  {
    id: 'app-q247',
    number: 247,
    tier: 'Expert',
    subfield: 'Punishment, Criminal & Tort Justice',
    topic: 'Ripstein on Punitive Damages in Private Tort Law',
    sourceAnchor: 'Arthur Ripstein, Private Wrongs (2016), Ch. 9; Ernest Weinrib (1995)',
    stem: 'Within a strict corrective-justice model of tort law (Weinrib and Ripstein), why are *punitive damages* (extra monetary awards designed to punish egregious corporate wrongdoing beyond compensating the victim’s actual loss) theoretically anomalous unless narrowly reconstructed?',
    options: [
      'Because tort defendants never commit intentional or malicious injuries',
      'Because corrective justice limits plaintiff recovery to restoring *the plaintiff’s violated means/loss*—so collecting punitive windfalls aimed at public deterrence or criminal condemnation confuses bilateral private repair with public criminal punishment',
      'Because Ripstein demands transferring all punitive awards directly to unrelated charitable foundations',
      'Because corrective justice forbids awarding monetary compensation even for physical medical bills',
    ],
    correctIndex: 1,
    correctExplanation:
      'For Weinrib, punitive windfalls sever correlativity: if the plaintiff is already made 100% whole for her injury, giving her an extra $10 million solely to deter or punish the defendant turns the private plaintiff into an accidental public prosecutor pocketing a windfall. Ripstein narrowly allows aggravated/dignitary damages only insofar as malicious affront compounds the *victim’s* relational subjugation rather than acting as public criminal deterrence.',
    teachingTakeaway:
      'Corrective justice = restore the plaintiff’s wrongful loss; pure punitive deterrence windfalls cross from private bilateral repair into public criminal law.',
    distractorAnalysis: {
      0: {
        trapName: 'Intent-Denial Error',
        whyTempting: 'Tort focuses heavily on negligence.',
        refutation: 'Both Weinrib and Ripstein recognize intentional torts (battery, fraud, trespass) fully.',
      },
      2: {
        trapName: 'Charitable-Split Fabrication',
        whyTempting: 'Some U.S. state statutes divert shares of punitive awards to public funds.',
        refutation: 'That statutory split proves punitive awards are *public*, not native to Ripstein’s private corrective justice.',
      },
      3: {
        trapName: 'Compensation Denial',
        whyTempting: 'Misreads private repair.',
        refutation: 'Compensating actual physical/property loss IS the literal core of corrective justice.',
      },
    },
  },
  {
    id: 'app-q248',
    number: 248,
    tier: 'Expert',
    subfield: 'Just War Theory & Intervention',
    topic: 'McMahan on Minimally Responsible vs. Non-Responsible Threats',
    sourceAnchor: 'Jeff McMahan, Killing in War (2009), Ch. 4',
    stem: 'Why does Jeff McMahan carefully distinguish an *Innocent/Non-Responsible Threat* (like Robert Nozick’s falling person thrown down a well) from a *Minimally Responsible Threat* (like a conscientious soldier deceived by state propaganda into launching an unjust attack)?',
    options: [
      'Because the falling person holds full culpable malice whereas the deceived soldier acts totally automatically without agency',
      'Because McMahan treats both cases as completely immune from defensive force even when your own life hangs in the balance',
      'Because the falling person exercised zero moral agency and therefore is *not morally liable* to defensive killing (only narrow agent-relative or lesser-evil permissions arise), whereas the conscientious soldier *voluntarily chose* a risk-bearing lethal profession—creating minimal moral responsibility sufficient for defensive *liability*',
      'Because only the falling person counts as a legitimate combatant under Walzer’s War Convention',
    ],
    correctIndex: 2,
    correctExplanation:
      'McMahan draws razor-sharp agency distinctions: a person physically hurled down a well did not act as an agent at all (Non-Responsible Threat—not morally liable!). By contrast, an ordinary conscript or volunteer who sincerely trusts state lies still *chooses* to pick up weapons knowing war risks unjust killing; that *minimal moral responsibility* suffices to make them *morally liable* to defensive force by non-liable defenders, even when blamelessly excused from criminal guilt.',
    teachingTakeaway:
      'Zero agency (falling body) = Non-Responsible (non-liable); Voluntary lethal risk under error (sincere invader) = Minimally Responsible -> *Morally Liable* to defense.',
    distractorAnalysis: {
      0: {
        trapName: 'Agency Inversion',
        whyTempting: 'Swaps the two cases squarely.',
        refutation: 'A hurled person has *zero* agency; a firing soldier exercises intentional lethal agency.',
      },
      1: {
        trapName: 'Hyper-Pacifist Trap',
        whyTempting: 'Both lack evil malice.',
        refutation: 'McMahan explicitly holds the conscientious unjust soldier IS morally liable to defensive killing (and explores narrower self-preservation limits for falling bodies).',
      },
      3: {
        trapName: 'Walzerian Misapplication',
        whyTempting: 'Cites Nozick and Walzer together.',
        refutation: 'Nozick’s falling-person puzzle tests *interpersonal self-defense*, never the War Convention.',
      },
    },
  },
  {
    id: 'app-q249',
    number: 249,
    tier: 'Expert',
    subfield: 'Business, Engineering, Information & Research Ethics',
    topic: 'Heath on Corporate Lobbying & Regulatory Capture',
    sourceAnchor: 'Joseph Heath, Morality, Competition, and the Firm (2014), Ch. 4 & 11',
    stem: 'Why does Joseph Heath’s *Market Failures Approach* condemn corporate lobbying aimed at weakening environmental safety standards or blocking consumer transparency laws—even more severely than exploiting an existing unpriced loophole?',
    options: [
      'Because lobbying to block corrective regulation corrupts the *meta-rules* that legitimate competitive markets depend on to cure externalities and asymmetries—analogous to an attorney bribing legislators to abolish rules against hiding exculpatory evidence',
      'Because corporate executives possess zero constitutional freedom of speech outside boardrooms',
      'Because Milton Friedman advocated outlawing all trade associations in 1970',
      'Because weakened environmental statutes guarantee corporate monopolies automatically vanish',
    ],
    correctIndex: 0,
    correctExplanation:
      'Even defenders of strict shareholder primacy say "let government fix externalities via law, while firms simply follow existing law!" Heath exposes the catch-22: when corporations spend billions lobbying *to prevent* government from pricing carbon or mandating safety disclosures, they actively sabotage the democratic regulatory guardrail that was supposed to justify ignoring CSR.',
    teachingTakeaway:
      'Don’t say "let government regulate externalities" while secretly lobbying to *gut* regulatory capacity—Heath flags regulatory capture as peak institutional cheating.',
    distractorAnalysis: {
      1: {
        trapName: 'Free-Speech Blanket Strawman',
        whyTempting: 'Corporate lobbying involves political speech debates.',
        refutation: 'Heath makes a *normative business-ethics* argument against self-serving sabotage of market-correcting rules, not a blanket speech ban on technical testimony.',
      },
      2: {
        trapName: 'Friedman Fabrication',
        whyTempting: 'Friedman opposed corporate welfare and cronyism too.',
        refutation: 'The formal *Market Failures Approach* to regulatory capture is Joseph Heath’s signature argument, not Friedman’s 1970 essay.',
      },
      3: {
        trapName: 'Economic Absurdity',
        whyTempting: 'Deregulation sometimes invites entrants.',
        refutation: 'Regulatory capture frequently *entrenches* incumbent monopolies via tailored barriers rather than removing them.',
      },
    },
  },
  {
    id: 'app-q250',
    number: 250,
    tier: 'Expert',
    subfield: 'Business, Engineering, Information & Research Ethics',
    topic: 'Integrative Architecture of Applied Philosophy',
    sourceAnchor: 'Beauchamp & Childress (2019); Raz (1986); Hart (1968); Floridi (2013); Routley (1973)',
    stem: 'Across applied philosophy’s domains—from bedside bioethics and jurisprudence to climate policy and the infosphere—which methodological insight unifies *specification* (Beauchamp & Childress), *exclusionary service* (Raz), *two-level institutional separation* (Hart/Rawls), and *non-instrumental patienthood* (Regan/Routley/Floridi)?',
    options: [
      'All four traditions converge on reducing every ethical conflict into a single simple hedonic pleasure equation',
      'All four traditions reject empirical scientific facts as irrelevant to applied normative judgments',
      'All four traditions demand abolishing legal institutions in favor of unguided subjective intuition',
      'Applied philosophy does not mechanically apply one rigid top-down axiom; rather, it resolves hard real-world conflicts by *stratifying normative structure*—narrowing prima facie duties to context, separating institutional aim from individual protection, honoring pre-emptive coordination rules, and mapping direct standing beyond human utility',
    ],
    correctIndex: 3,
    correctExplanation:
      'Across all seven subfields of Applied Philosophy, mature inquiry rejects crude monistic deduction ("just maximize utility" or "just apply one rule blindly"). Instead, Beauchamp & Childress specify prima facie norms, Hart & Rawls separate institutional aims from individual desert, Raz grounds legal rules in service to reason, and Regan/Taylor/Rolston/Routley/Floridi clarify direct standing across sentient, biological, ecological, and informational beings.',
    teachingTakeaway:
      'Mastery of Applied Philosophy = stratifying *standing*, *institutional roles*, *specification*, and *authority* rather than forcing rigid slogans onto messy real worlds.',
    distractorAnalysis: {
      0: {
        trapName: 'Monistic Utilitarian Collapse',
        whyTempting: 'Hedonic calculus looks clean and unified.',
        refutation: 'Deontology, principlism, Razian authority, and non-anthropocentric axiologies explicitly reject reducing all values to hedonic pleasure.',
      },
      1: {
        trapName: 'A Priori Isolationism',
        whyTempting: 'Philosophy analyzes concepts.',
        refutation: 'Applied philosophy relies deeply on empirical ecology, medicine, clinical trials, criminology, and institutional economics.',
      },
      2: {
        trapName: 'Anti-Institutional Intuitionism',
        whyTempting: 'Hard dilemmas expose rule gaps.',
        refutation: 'Hart, Raz, Rawls, and Beauchamp & Childress defend disciplined *institutional and specified principles*, never unguided whim.',
      },
    },
  },
];


