import type { ExamQuestion } from '../../../types/philosophy.ts';
import { SF } from './concepts.ts';

export const addedQuestionsPart1: ExamQuestion[] = [
  // ================= SET II (Q51 - Q100): 10B, 13I, 14A, 13E =================
  // BASIC (Q51 - Q60)
  {
    id: 'eth-q51',
    number: 51,
    tier: 'Basic',
    subfield: SF.metaethics,
    topic: 'Humean Moral Psychology',
    sourceAnchor: 'David Hume, A Treatise of Human Nature II.III.3 (1739–40)',
    stem: 'What does David Hume mean by his famous declaration that "Reason is, and ought only to be the slave of the passions"?',
    options: [
      'Reason alone cannot generate a motivational impulse to act without an antecedent desire or passion supplying an end',
      'Human beings ought to indulge every violent bodily urge without reflection',
      'Empirical science cannot discover cause-and-effect regularities in nature',
      'Moral rules are strictly innate deductive axioms grasped by pure mathematics',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Treatise II.III.3, Hume argues reason only discovers relations of ideas or matters of fact, both motivationally inert; only passions/desires supply motivational force, while reason serves by identifying means and correcting factual mistakes.',
    teachingTakeaway:
      'Reason is a map, passion is the engine: a map tells you which road leads home, never why you want to go home.',
    distractorAnalysis: {
      1: {
        trapName: 'Libertine Caricature',
        whyTempting: '"Slave of the passions" sounds like surrendering to irrational impulse.',
        refutation: 'Hume explicitly values calm passions (e.g., settled benevolence and prudence) over violent momentary urges.',
      },
      2: {
        trapName: 'Induction Conflation',
        whyTempting: 'Hume is famous for skepticism about causal necessity in Book I.',
        refutation: 'Book II.III.3 specifically addresses practical motivation, not empirical inductive inference.',
      },
      3: {
        trapName: 'Moral Rationalist Inversion',
        whyTempting: 'Clarke and Cudworth held that view in Hume’s era.',
        refutation: 'Hume wrote Treatise III.I.1 explicitly to refute rationalists who modeled moral truth on mathematical relations.',
      },
    },
  },
  {
    id: 'eth-q52',
    number: 52,
    tier: 'Basic',
    subfield: SF.metaethics,
    topic: 'Ayer vs. Subjectivism',
    sourceAnchor: 'A. J. Ayer, Language, Truth and Logic (1936, Ch. 6)',
    stem: 'How does A. J. Ayer’s Emotivism differ from simple Moral Subjectivism ("X is wrong" means "I personally disapprove of X")?',
    options: [
        'Simple subjectivism denies that any individual ever holds moral feelings',
        'Emotivism proves moral judgments via Bentham’s hedonic calculus',
        'Simple subjectivism treats moral claims as true-or-false reports of the speaker’s psychology, whereas emotivism denies moral utterances express truth-apt propositions at all',
        'Emotivism holds that moral facts are non-natural properties grasped by rational intuition',
      ],
    correctIndex: 2,
    correctExplanation:
      'Ayer explicitly rejects subjectivism because "I disapprove of stealing" is an empirical psychological statement that could be true or false (and fails to yield genuine disagreement). Emotivism treats "Stealing is wrong" as pure expressive venting ("Stealing!!"), neither true nor false.',
    teachingTakeaway:
      'Subjectivism = autobiography (truth-apt report about my feelings); Emotivism = exclamation (non-truth-apt expression).',
    distractorAnalysis: {
        0: {
        trapName: 'Strawman Subjectivism',
        whyTempting: 'Contrasts feelings and truth.',
        refutation: 'Subjectivism explicitly centers on reporting a speaker’s moral attitudes.',
      },
        1: {
        trapName: 'Utilitarian Reduction Error',
        whyTempting: 'Ayer’s logical positivism values empirical science.',
        refutation: 'Ayer classified normative ethics outside verifiable science, rejecting utilitarian definitions too.',
      },
        3: {
        trapName: 'Moorean Mix-Up',
        whyTempting: 'Moore was Ayer’s immediate British predecessor.',
        refutation: 'Ayer rejected Moore’s non-natural moral properties as empirically unverifiable nonsense.',
      },
      },
  },
  {
    id: 'eth-q53',
    number: 53,
    tier: 'Basic',
    subfield: SF.consequentialism,
    topic: 'Bentham’s Felicific Calculus',
    sourceAnchor: 'Jeremy Bentham, An Introduction to the Principles of Morals and Legislation (1789, Ch. 4)',
    stem: 'In Bentham’s seven-parameter felicific calculus, which criterion measures how likely a pleasure is to generate further subsequent pleasures?',
    options: [
        'Extent',
        'Propinquity',
        'Fecundity',
        'Purity',
      ],
    correctIndex: 2,
    correctExplanation:
      'Bentham defines fecundity as the chance a sensation has of being followed by sensations of the same kind (pleasures leading to further pleasures), whereas purity measures the chance it will *not* be followed by opposite sensations (pain).',
    teachingTakeaway:
      'Fecundity = pleasure breeding more pleasure; Purity = freedom from later pain hangovers; Extent = number of beings affected.',
    distractorAnalysis: {
        0: {
        trapName: 'Social Scope Swap',
        whyTempting: 'Extent is Bentham’s final crucial variable.',
        refutation: 'Extent counts the total number of sentient beings affected, not downstream temporal ripples.',
      },
        1: {
        trapName: 'Nearness Parameter Swap',
        whyTempting: 'Propinquity sounds technical and close in Bentham’s list.',
        refutation: 'Propinquity measures temporal nearness/remoteness of the pleasure, not causal reproduction.',
      },
        3: {
        trapName: 'Purity Confusion',
        whyTempting: 'Purity also deals with follow-on consequences.',
        refutation: 'Purity tracks the absence of subsequent pain (negative hangover), whereas fecundity tracks production of subsequent pleasure.',
      },
      },
  },
  {
    id: 'eth-q54',
    number: 54,
    tier: 'Basic',
    subfield: SF.consequentialism,
    topic: 'Peter Singer’s Shallow Pond',
    sourceAnchor: 'Peter Singer, "Famine, Affluence, and Morality" (Philosophy & Public Affairs, 1972)',
    stem: 'What moral principle does Peter Singer derive from his "drowning child in a shallow pond" analogy?',
    options: [
        'If it is in our power to prevent something very bad from happening without sacrificing anything of comparable moral significance, we ought morally to do it',
        'Monetary donations never count as direct action compared with physical rescue',
        'We ought to rescue only children within our own nation-state',
        'Donating to famine relief is strictly supererogatory praiseworthy charity, never obligatory',
      ],
    correctIndex: 0,
    correctExplanation:
      'Singer argues distance and the presence of other bystanders do not alter the basic duty: sacrificing muddy shoes (or luxury consumption) is not morally comparable to a child’s death from preventable poverty.',
    teachingTakeaway:
      'Singer shifts extreme global aid from optional "charity" to strict moral obligation whenever comparable moral significance isn’t sacrificed.',
    distractorAnalysis: {
        1: {
        trapName: 'Physical Proximity Fallacy',
        whyTempting: 'Pond involves direct physical wading.',
        refutation: 'Singer emphasizes modern charitable infrastructure makes global aid practically equivalent to wading into the pond.',
      },
        2: {
        trapName: 'Parochial Scope Error',
        whyTempting: 'Special-obligation theorists invoke nationality.',
        refutation: 'Singer explicitly argues geographic distance and citizenship have zero intrinsic moral weight in rescue.',
      },
        3: {
        trapName: 'Commonsense Charity Trap',
        whyTempting: 'Ordinary culture views overseas donations as optional generosity.',
        refutation: 'Singer’s central provocative thesis is precisely that failing to give collapses into moral wrongdoing, not mere lack of heroism.',
      },
      },
  },
  {
    id: 'eth-q55',
    number: 55,
    tier: 'Basic',
    subfield: SF.deontology,
    topic: 'Rossian Moral Residue',
    sourceAnchor: 'W. D. Ross, The Right and the Good (1930, Ch. 2)',
    stem: 'In W. D. Ross’s pluralism, suppose you break a minor lunch promise to rush an injured cyclist to the hospital. How does Ross characterize your broken promise?',
    options: [
      'Fidelity was merely an illusory appearance that vanished completely once the emergency arose',
      'You acted wrongly overall because breaking any promise violates a categorical prohibition',
      'Fidelity remained a genuine overridden prima facie duty, leaving moral residue (such as owing an apology or rescheduling)',
      'Your duty of beneficence and duty of fidelity are both merely instrumental calculations of happiness',
    ],
    correctIndex: 2,
    correctExplanation:
      'For Ross, overriding a prima facie duty does not annihilate it: breaking the promise was your *duty proper* (right all-things-considered), yet the infringed prima facie duty of fidelity explains compunction and duties of reparation/apology.',
    teachingTakeaway:
      'Overridden prima facie duties don’t vanish like refuted guesses—they leave behind moral residue (remorse, explanation, make-up acts).',
    distractorAnalysis: {
      0: {
        trapName: 'Latin Literalism Trap',
        whyTempting: 'In ordinary English "prima facie" means "seeming at first glance."',
        refutation: 'Ross warns explicitly against calling prima facie duties mere illusions—they are real objective right-making tendencies.',
      },
      1: {
        trapName: 'Kantian Rigorism Swap',
        whyTempting: 'Absolute deontologists prohibit promise-breaking.',
        refutation: 'Ross allows non-maleficence or urgent beneficence to outweigh minor fidelity as one’s actual duty.',
      },
      3: {
        trapName: 'Utilitarian Reduction Error',
        whyTempting: 'Both Ross and utilitarians evaluate consequences of emergency aid.',
        refutation: 'Ross insists fidelity and gratitude carry non-consequentialist intrinsic moral weight independent of utility.',
      },
    },
  },
  {
    id: 'eth-q56',
    number: 56,
    tier: 'Basic',
    subfield: SF.deontology,
    topic: 'Kant’s Formula of Humanity',
    sourceAnchor: 'Immanuel Kant, Groundwork II (Ak. 4:429–430)',
    stem: 'Which everyday economic transaction is strictly *permissible* under Kant’s Formula of Humanity ("never treat humanity merely as a means")?',
    options: [
        'Treating oneself as a mere tool for momentary euphoria via self-destructive intoxication',
        'Paying a postal worker fairly and respectfully to deliver your package, since you use their labor *as a means* while simultaneously respecting their rational consent and dignity as an end',
        'Deceiving an investor into funding a secret Ponzi scheme so you can donate profits to hospitals',
        'Coercing an employee via blackmail while paying an above-market salary',
      ],
    correctIndex: 1,
    correctExplanation:
      'Kant carefully includes the word *merely* ("bloß als Mittel"): human cooperation routinely treats others as means (teachers, doctors, mail carriers), which is wholly moral when transparent, non-deceptive, non-coercive, and consistent with their ends.',
    teachingTakeaway:
      'Never drop the word "merely" in Kant’s Formula of Humanity: mutual voluntary service uses another’s skill as a means *and* honors them as an end.',
    distractorAnalysis: {
        0: {
        trapName: 'Self-Exception Error',
        whyTempting: 'Harming only oneself seems consensual.',
        refutation: 'Kant explicitly specifies humanity "whether in your own person or in the person of any other"—generating duties to oneself.',
      },
        2: {
        trapName: 'Benevolent Deception Trap',
        whyTempting: 'The investor’s money helps hospitals.',
        refutation: 'Deception precludes the victim from sharing the end of the action—Kant’s paradigmatic violation of treating someone merely as a means.',
      },
        3: {
        trapName: 'Compensation Myth',
        whyTempting: 'High pay mimics fairness.',
        refutation: 'Blackmail destroys rational autonomy and consent regardless of financial compensation.',
      },
      },
  },
  {
    id: 'eth-q57',
    number: 57,
    tier: 'Basic',
    subfield: SF.virtue,
    topic: 'Stoic Oikeiōsis & Indifferents',
    sourceAnchor: 'Cicero, De Finibus III.16–54; Hierocles (Stobaeus 4.671)',
    stem: 'In Stoic ethics, how does the concept of *oikeiōsis* (appropriation/familiarization) relate personal survival to cosmopolitan duty?',
    options: [
        'It traces moral development from natural self-preservation outward across concentric social circles until all rational beings are treated as fellow citizens',
        'It asserts that wealth and physical health are intrinsic components of eudaimonia alongside virtue',
        'It argues moral laws are arbitrary conventions invented by rulers to subdue appetites',
        'It holds that wise sages abandon all family and civic affection to pursue private sensory pleasure',
      ],
    correctIndex: 0,
    correctExplanation:
      'Stoics ground *oikeiōsis* in an animal’s primal care for its own constitution (not pleasure!), showing human reason expands that natural affinity across family, friends, neighbors, and all rational humanity.',
    teachingTakeaway:
      'Hierocles’s concentric circles show Stoicism isn’t cold individualism: reason pulls distant strangers inward toward the circle of kin.',
    distractorAnalysis: {
        1: {
        trapName: 'Peripatetic Conflation',
        whyTempting: 'Aristotle includes external goods (health, friends) as needed for full eudaimonia.',
        refutation: 'Stoics insist virtue alone is good, ranking health and wealth strictly as *preferred indifferents* (proēgmena).',
      },
        2: {
        trapName: 'Sophistic Conventionalism',
        whyTempting: 'Thrasymachus and Callicles hold convention views.',
        refutation: 'Stoic ethics grounds cosmopolitan duty in universal rational Nature (*Logos*), the exact opposite of arbitrary convention.',
      },
        3: {
        trapName: 'Epicurean Swap',
        whyTempting: 'Both Hellenistic schools value tranquility (*ataraxia* / *apatheia*).',
        refutation: 'Epicureans retreat to private gardens for *hedonē/aponia*; Stoics command active cosmic citizenship and reject pleasure as primary impulse.',
      },
      },
  },
  {
    id: 'eth-q58',
    number: 58,
    tier: 'Basic',
    subfield: SF.virtue,
    topic: 'Mengzi’s Four Sprouts',
    sourceAnchor: 'Mengzi (Mencius) 2A6',
    stem: 'Why does Mengzi introduce the scenario of seeing a toddler about to fall into an open well in *Mengzi* 2A6?',
    options: [
        'To endorse Mohist impartialism denying any special duties toward one’s own parents',
        'To prove that human beings calculate reputational rewards before helping strangers',
        'To argue that coercive penal laws (*fa*) are the sole effective restraint on selfish desires',
        'To show that every human spontaneously possesses innate moral "sprouts" (specifically uncalculated alarm and compassion, the root of *ren*) prior to strategic calculation',
      ],
    correctIndex: 3,
    correctExplanation:
      'Mengzi observes anyone watching a toddler approach a well feels sudden alarm and distress—not to curry favor with the parents, win praise, or avoid cries—demonstrating innate incipient moral tendencies (*siduan*) requiring cultivation.',
    teachingTakeaway:
      'Mengzi’s Child at the Well proves goodness isn’t stitched onto selfish humans from outside; compassion is a real sprout needing nourishment.',
    distractorAnalysis: {
        0: {
        trapName: 'Mohist Conflation',
        whyTempting: 'Feeling alarm for a stranger’s child sounds impartial.',
        refutation: 'In 3A5, Mengzi fiercely criticizes Mohist *jian ai*, insisting innate compassion begins intensely in filial devotion and radiates outward in graded degrees.',
      },
        1: {
        trapName: 'Psychological Egoism Reversal',
        whyTempting: 'Mengzi lists reputational motives specifically inside the passage.',
        refutation: 'Mengzi lists seeking parents’ favor or neighbors’ praise precisely to rule them out as the source of that immediate flash of alarm.',
      },
        2: {
        trapName: 'Legalist / Xunzi Swap',
        whyTempting: 'Han Feizi and Xunzi emphasize strict institutional shaping.',
        refutation: 'Mengzi represents the optimistic innate-goodness wing of Confucianism against Legalist coercion and Xunzi’s artifice model.',
      },
      },
  },
  {
    id: 'eth-q59',
    number: 59,
    tier: 'Basic',
    subfield: SF.psychology,
    topic: 'Aristotle: Continence vs. Virtue',
    sourceAnchor: 'Aristotle, Nicomachean Ethics VII.1–9',
    stem: 'In Aristotle’s taxonomy of moral character, what separates the *continent* person (*enkratēs*) from the genuinely *temperate/virtuous* person (*sōphrōn*)?',
    options: [
        'The continent person resists strong rebellious appetites via rational self-control, whereas the temperate person’s educated desires harmonize effortlessly with right reason',
        'The continent person possesses *akolasia* (principled vice) rather than rational agency',
        'Only the continent person acts rightly in public while secretly hating all friends',
        'The continent person fails to follow reason and gives in to every passing urge',
      ],
    correctIndex: 0,
    correctExplanation:
      'Aristotle ranks *sōphrosynē* (true virtue) above *enkrateia* (continence): both end up choosing the right action, yet the *enkratēs* feels bad appetites pulling in the opposite direction while the virtuous agent delights in acting well.',
    teachingTakeaway:
      'Kant praises duty overcoming reluctant desire; Aristotle says inner struggle marks incomplete habituation (*enkrateia*), not full virtue (*aretē*).',
    distractorAnalysis: {
        1: {
        trapName: 'Akolasia Confusion',
        whyTempting: 'Both appear in Book VII.',
        refutation: '*Akolasia* (self-indulgence) endorses pursuing excessive pleasure on principle, whereas *enkrateia* opposes base appetites.',
      },
        2: {
        trapName: 'Cynical Hypocrisy Error',
        whyTempting: 'Internal struggle sounds insincere.',
        refutation: 'Aristotle regards *enkrateia* as genuinely admirable self-mastery on the road toward character harmony, not cynical deceit.',
      },
        3: {
        trapName: 'Akrasia Inversion',
        whyTempting: '*Enkrateia* and *akrasia* share the root *kratos* (power/rule).',
        refutation: '*A-krasia* lacks self-mastery and yields to passion; *en-krateia* holds power over unruly passion and chooses rightly.',
      },
      },
  },
  {
    id: 'eth-q60',
    number: 60,
    tier: 'Basic',
    subfield: SF.population,
    topic: 'Animal Moral Status: Singer vs. Regan',
    sourceAnchor: 'Peter Singer, Animal Liberation (1975); Tom Regan, The Case for Animal Rights (1983)',
    stem: 'How does Tom Regan’s deontological basis for animal rights differ fundamentally from Peter Singer’s utilitarian Animal Liberation?',
    options: [
        'Singer denies non-human animals can experience pain or pleasure',
        'Regan rejects factory farming only when it harms human aesthetic sensibilities',
        'Singer bases equal consideration on sentience (capacity to suffer/enjoy), whereas Regan grounds inherent non-instrumental rights in being an experiencing "subject-of-a-life"',
        'Regan defends utilitarian aggregation across animals as long as total pleasure rises',
      ],
    correctIndex: 2,
    correctExplanation:
      'Singer applies Benthamite utilitarianism ("Can they suffer?"), making painless killing replaceable in principle if total utility increases; Regan invokes Kantian inherent worth for "subjects-of-a-life" (beliefs, desires, memory, welfare over time) who must never be used merely as resources.',
    teachingTakeaway:
      'Singer = Sentience + Utilitarian balance (replaceability risk); Regan = Subject-of-a-Life + Deontological inviolable rights.',
    distractorAnalysis: {
        0: {
        trapName: 'Cartesian Mechanism Error',
        whyTempting: 'Descartes treated animals as non-feeling automata.',
        refutation: 'Singer’s foundational premise is precisely shared sentience across species.',
      },
        1: {
        trapName: 'Kantian Indirect-Duty Swap',
        whyTempting: 'Traditional Kantians argue animal cruelty mainly hardens human hearts.',
        refutation: 'Regan extends *direct* inherent rights to animals rather than basing protection on human sensibilities.',
      },
        3: {
        trapName: 'Utilitarian Attribution Error',
        whyTempting: 'Both Singer and Regan advocate sweeping vegan/anti-experiment reforms.',
        refutation: 'Regan famously rejects Singer’s utilitarian calculus ("receptacles of utility") in favor of absolute rights.',
      },
      },
  },

  // INTERMEDIATE (Q61 - Q73)
  {
    id: 'eth-q61',
    number: 61,
    tier: 'Intermediate',
    subfield: SF.metaethics,
    topic: 'Prior’s Counterexample & Hume’s Law',
    sourceAnchor: 'A. N. Prior, "The Autonomy of Ethics" (Australasian Journal of Philosophy, 1960)',
    stem: 'How did logician A. N. Prior challenge purely *syntactic* readings of Hume’s "No ought from an is" rule?',
    options: [
        'By constructing trivially valid mixed disjunctions like "Tea-drinking is common; therefore either tea-drinking is common or all New Zealanders ought to be shot"',
        'By proving modal logic makes every descriptive fact logically necessary',
        'By arguing imperatives cannot enter disjunctive syllogisms',
        'By showing moral truths are empirical measurements of dopamine',
      ],
    correctIndex: 0,
    correctExplanation:
      'Prior showed that by standard disjunction introduction (`P ⊢ P ∨ Q`), any descriptive premise entails a conclusion containing normative vocabulary ("ought"), forcing philosophers to refine Hume’s Law using *substantial/non-vacuous* normative occurrence.',
    teachingTakeaway:
      'Prior’s disjunctive trick shows Hume’s Guillotine needs semantic substance (non-vacuous normative conclusions), not naive grammar bans.',
    distractorAnalysis: {
        1: {
        trapName: 'Modal Collapse Confusion',
        whyTempting: 'Prior pioneered temporal and deontic modal logic.',
        refutation: 'His 1960 paper turns on classical disjunction introduction, not modal necessitarianism.',
      },
        2: {
        trapName: 'Jørgensen Dilemma Mix-Up',
        whyTempting: 'Imperative logic struggles with truth-values.',
        refutation: 'Prior intentionally framed the "ought" statement indicatively so standard disjunction introduction applies.',
      },
        3: {
        trapName: 'Neuro-Reductionist Error',
        whyTempting: 'Naturalists look for empirical proxies.',
        refutation: 'Prior used purely formal propositional logic, not neurochemistry.',
      },
      },
  },
  {
    id: 'eth-q62',
    number: 62,
    tier: 'Intermediate',
    subfield: SF.metaethics,
    topic: 'Harman vs. Sturgeon Explanatory Test',
    sourceAnchor: 'Gilbert Harman, The Nature of Morality (1977, Ch. 1); Nicholas Sturgeon (1985)',
    stem: 'In Gilbert Harman’s "Observation" test (watching hoodlums ignite a cat and immediately thinking "That’s wrong!"), why does Harman hold moral facts suspect compared with scientific facts?',
    options: [
        'Because our judgment "that’s wrong" can be fully explained by our psychological moral sensibilities plus natural facts about pain—without moral properties doing any independent causal-explanatory work',
        'Because hoodlums in psychological experiments always deny hurting animals',
        'Because protons in cloud chambers are directly visible to the naked eye without instruments',
        'Because scientific truths never rely on background assumptions or theory',
      ],
    correctIndex: 0,
    correctExplanation:
      'Harman contrasts the physicist seeing a vapor trail (where the proton *helps explain* the observation) with moral observation (where your upbringing/moral sensibility + natural suffering suffice, rendering objective moral wrongness explanatorily epiphenomenal).',
    teachingTakeaway:
      'Harman’s razor: if psychology + non-moral facts explain all our moral beliefs, objective moral facts fail inference to the best explanation.',
    distractorAnalysis: {
        1: {
        trapName: 'Empirical Fabrication',
        whyTempting: 'Mentions psychological experiments.',
        refutation: 'Harman’s cat-burning case is a conceptual thought experiment about explanation.',
      },
        2: {
        trapName: 'Observational Directness Inversion',
        whyTempting: 'Harman uses a cloud-chamber physicist example.',
        refutation: 'Harman emphasizes protons are *unobservable* posits justified solely by explanatory indispensability.',
      },
        3: {
        trapName: 'Naive Positivism Trap',
        whyTempting: 'Contrasts science with ethics.',
        refutation: 'Harman explicitly grants *both* science and ethics depend on background theories—the difference lies in whether the postulated entity explains observations.',
      },
      },
  },
  {
    id: 'eth-q63',
    number: 63,
    tier: 'Intermediate',
    subfield: SF.metaethics,
    topic: 'Thick vs. Thin Ethical Concepts',
    sourceAnchor: 'Bernard Williams, Ethics and the Limits of Philosophy (1985, Ch. 8)',
    stem: 'According to Bernard Williams, why can non-cognitivists NOT easily "disentangle" thick ethical concepts like *brutal*, *courageous*, or *chaste* into a neutral descriptive component plus a pure "boo/hurrah" attitude?',
    options: [
        'Because grasping which disparate natural cases fall under the concept (its "shapelessness") requires sharing the evaluative perspective or point of the concept',
        'Because thick ethical concepts have zero descriptive empirical content whatsoever',
        'Because thick ethical concepts apply only to aesthetic artworks and never to human actions',
        'Because thick terms appear only in ancient Greek dictionaries and lack modern translations',
      ],
    correctIndex: 0,
    correctExplanation:
      'Following John McDowell’s "shapelessness thesis," Williams argues the natural features grouped together by "cruel" or "courageous" appear jagged and ununified unless understood via the evaluative point—so an outsider rejecting the evaluation cannot even predict extension cleanly.',
    teachingTakeaway:
      'Thick terms aren’t 50% neutral fact + 50% detached cheer: evaluation dictates how the descriptive boundary is drawn.',
    distractorAnalysis: {
        1: {
        trapName: 'Thin-Concept Inversion',
        whyTempting: 'Thin concepts lack rich descriptive criteria.',
        refutation: 'Thick concepts are defined by being *simultaneously* world-guided (descriptive) and action-guiding (evaluative).',
      },
        2: {
        trapName: 'Domain Restriction Error',
        whyTempting: 'Aesthetics uses thick concepts like *garish* or *graceful*.',
        refutation: 'Williams applies thick concepts centrally to moral psychology and cultural ethics.',
      },
        3: {
        trapName: 'Antiquarian Myth',
        whyTempting: 'Williams invokes ancient Greek *kalon* and *aidōs* elsewhere.',
        refutation: 'Williams relies on living English thick concepts like *cowardice*, *lie*, *brutality*, and *gratitude*.',
      },
      },
  },
  {
    id: 'eth-q64',
    number: 64,
    tier: 'Intermediate',
    subfield: SF.consequentialism,
    topic: 'Hooker’s Ideal-Code Rule Consequentialism',
    sourceAnchor: 'Brad Hooker, Ideal Code, Real World (2000, Ch. 1–4)',
    stem: 'How does Brad Hooker prevent his Rule Consequentialism from collapsing extensionally into Act Consequentialism under Smart’s objection?',
    options: [
      'By claiming moral rules were commanded directly by God without regard to consequences',
      'By evaluating moral codes according to the expected value of their *general internalization* (including teaching, guilt, and trust costs), rather than costless perfect compliance',
      'By instructing agents to break any rule whenever doing so secretly increases net pleasure',
      'By rejecting impartiality and maximizing only the agent’s own personal wealth',
    ],
    correctIndex: 1,
    correctExplanation:
      'Hooker evaluates candidate moral codes by asking what happens when ~90% of society internalizes them. A code stuffed with act-utilitarian exception clauses destroys social predictability and imposes immense cognitive/education costs, preserving distinct anti-collapse rules.',
    teachingTakeaway:
      'Internalization cost blocks collapse: teaching a society "Keep promises unless breaking one adds +1 utile" destroys trust itself.',
    distractorAnalysis: {
      0: {
        trapName: 'Divine Command Swap',
        whyTempting: 'Prevents collapse by discarding consequences.',
        refutation: 'Hooker remains strictly consequentialist about *evaluating the ideal code*, not theological.',
      },
      2: {
        trapName: 'Act-Utilitarian Capitulation',
        whyTempting: 'Describes Smart’s "rule-of-thumb" horn.',
        refutation: 'Allowing secret utility-maximizing exceptions *is* the collapse into Act Consequentialism that Hooker rejects.',
      },
      3: {
        trapName: 'Ethical Egoism Error',
        whyTempting: 'Contrasts partiality and impartiality.',
        refutation: 'Rule consequentialism ranks ideal codes by *impartial* aggregate well-being (with disaster-prevention clauses).',
      },
    },
  },
  {
    id: 'eth-q65',
    number: 65,
    tier: 'Intermediate',
    subfield: SF.consequentialism,
    topic: 'Satisficing vs. Scalar Consequentialism',
    sourceAnchor: 'Michael Slote (1985); Alastair Norcross, "Reasons Without Demands" (2006)',
    stem: 'How does Alastair Norcross’s Scalar Consequentialism differ from Michael Slote’s Satisficing Consequentialism?',
    options: [
        'Satisficing requires every agent to sacrifice all personal projects up to marginal exhaustion',
        'Both abolish any comparative ranking between better and worse outcomes',
        'Satisficing lowers the binary threshold for "right/permissible" to "good enough," whereas Scalar Consequentialism eliminates binary right/wrong verdicts altogether in favor of comparative degrees of better/worse',
        'Scalar Consequentialism relies strictly on Kant’s Categorical Imperative',
      ],
    correctIndex: 2,
    correctExplanation:
      'Slote keeps binary deontic categories ("permissible/impermissible") while replacing maximization with a "good enough" sufficiency bar; Norcross rejects any binary boundary separating permissible from wrong, leaving only comparative reasons to produce more good.',
    teachingTakeaway:
      'Satisficing = lower the pass/fail line; Scalar = scrap pass/fail grades entirely and use a continuous scale.',
    distractorAnalysis: {
        0: {
        trapName: 'Maximizing Inversion',
        whyTempting: 'Traditional Singer-style act utilitarianism creates extreme demands.',
        refutation: 'Slote introduced satisficing specifically to *relieve* extreme maximizing demandingness.',
      },
        1: {
        trapName: 'Axiological Nihilism Trap',
        whyTempting: 'Dropping "wrong" sounds anti-moral.',
        refutation: 'Scalar consequentialists insist "saving 100 is far better than saving 10" remains fully meaningful and action-guiding.',
      },
        3: {
        trapName: 'Deontological Swap',
        whyTempting: 'Norcross rejects strict obligations.',
        refutation: 'Norcross remains thoroughly consequentialist—evaluating options solely by comparative good produced.',
      },
      },
  },
  {
    id: 'eth-q66',
    number: 66,
    tier: 'Intermediate',
    subfield: SF.consequentialism,
    topic: 'Scheffler’s Agent-Centered Prerogatives',
    sourceAnchor: 'Samuel Scheffler, The Rejection of Consequentialism (1982)',
    stem: 'In Samuel Scheffler’s hybrid moral theory, what distinguishes an *agent-centered prerogative* from an *agent-centered restriction (constraint)*?',
    options: [
        'A constraint requires maximizing net pleasure at every waking moment',
        'Scheffler defends absolute agent-centered constraints while rejecting all personal prerogatives',
        'A prerogative *permits* an agent to give greater weight to personal projects than impartial utility requires, whereas a constraint *forbids* violating rights even to minimize overall rights-violations',
        'A prerogative strictly forbids saving one’s own family member ahead of two strangers',
      ],
    correctIndex: 2,
    correctExplanation:
      'Scheffler argues it makes deep sense to grant agents a *prerogative* reflecting the personal point of view (you needn’t endlessly sacrifice your life projects), yet finds deontological *constraints* paradoxical ("why am I forbidden to kill 1 to prevent 5 killings?").',
    teachingTakeaway:
      'Prerogative = permission to care more about *your* projects; Constraint = ban on committing a lesser wrong to prevent greater wrongs.',
    distractorAnalysis: {
        0: {
        trapName: 'Maximizing Consequentialist Swap',
        whyTempting: 'Contrasts constraints and utility.',
        refutation: 'Maximizing pleasure defines act utilitarianism, the opposite of a deontic constraint.',
      },
        1: {
        trapName: 'Scheffler Position Reversal',
        whyTempting: 'Deontologists endorse both prerogatives and constraints.',
        refutation: 'Scheffler’s landmark thesis famously accepts *prerogatives* while challenging the rationality of *constraints*.',
      },
        3: {
        trapName: 'Impartiality Inversion',
        whyTempting: 'Utilitarianism forbids partiality.',
        refutation: 'Agent-centered prerogatives are expressly designed to *permit* partial attention to personal projects.',
      },
      },
  },
  {
    id: 'eth-q67',
    number: 67,
    tier: 'Intermediate',
    subfield: SF.consequentialism,
    topic: 'Foot’s Closeness Problem in Double Effect',
    sourceAnchor: 'Philippa Foot, "The Problem of Abortion and the Doctrine of the Double Effect" (1967)',
    stem: 'Why does Philippa Foot invoke the contrasting obstetric cases of *Craniotomy* vs. *Hysterectomy* to diagnose the "Closeness Problem" in the Doctrine of Double Effect?',
    options: [
      'Because in Craniotomy, crushing the fetus’s skull is causally *too close* to its death to credibly claim "we only intended shrinking head size while foreseeing death as a side effect"',
      'Because Aquinas explicitly permitted craniotomy while banning hysterectomy',
      'Because both procedures rely solely on consequentialist utility aggregation',
      'Because Double Effect applies exclusively to military bombing rather than medicine',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Hysterectomy (removing a cancerous uterus), the death of the fetus is genuinely incidental to removing the lethal tumor; in Craniotomy, a defender could absurdly say "I only intended reducing cranial volume, not death"—exposing how arbitrary redescription breaks DDE unless causal closeness is constrained.',
    teachingTakeaway:
      'If crushing a skull can be spun as "merely foreseen death, intended head-shrinking," Double Effect turns into verbal sophistry.',
    distractorAnalysis: {
      1: {
        trapName: 'Historical Verdict Swap',
        whyTempting: 'Both involve tragic fetal loss.',
        refutation: 'Catholic casuistry traditionally forbade craniotomy as direct killing while permitting cancerous hysterectomy under DDE.',
      },
      2: {
        trapName: 'Consequentialist Misreading',
        whyTempting: 'One mother dies vs. one fetus dies.',
        refutation: 'Foot’s puzzle specifically examines non-consequentialist DDE intention-boundaries, not net utility.',
      },
      3: {
        trapName: 'Domain Restriction Myth',
        whyTempting: 'Strategic vs. Terror Bomber is the standard classroom case.',
        refutation: 'Foot’s 1967 paper originates modern trolley analysis precisely inside a medical-ethics article on DDE!',
      },
    },
  },
  {
    id: 'eth-q68',
    number: 68,
    tier: 'Intermediate',
    subfield: SF.deontology,
    topic: 'Kant’s Fact of Reason',
    sourceAnchor: 'Immanuel Kant, Critique of Practical Reason (1788, Ak. 5:4n, 5:31)',
    stem: 'How does Kant’s *Critique of Practical Reason* (1788) reverse the epistemic strategy of *Groundwork III* regarding freedom and the moral law?',
    options: [
      'It abandons transcendental freedom completely in favor of Humean determinism',
      'Instead of trying to prove freedom theoretically first, it takes consciousness of the moral law as an undeniable "Fact of Reason" (*ratio cognoscendi*) that reveals our practical freedom (*ratio essendi*)',
      'It replaces the Categorical Imperative with utilitarian hedonic calculation',
      'It argues freedom is revealed directly through empirical introspection of brain impulses',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Groundwork III, Kant attempted a theoretical deduction of freedom to ground morality. In the Second Critique, Kant treats moral obligation as a primitive *Faktum der Vernunft*: freedom is the ontological condition (*ratio essendi*) of the moral law, while the moral law is our epistemic clue (*ratio cognoscendi*) to freedom.',
    teachingTakeaway:
      'Ratio essendi = freedom makes moral duty possible; Ratio cognoscendi = feeling moral duty lets us know we’re free.',
    distractorAnalysis: {
      0: {
        trapName: 'Compatibilist Conversion Error',
        whyTempting: 'Kant admits empirical actions fall under natural causation.',
        refutation: 'Kant calls compatibilism "the freedom of a turnspit" in the Second Critique, insisting on transcendental practical autonomy.',
      },
      2: {
        trapName: 'Empiricist Inversion',
        whyTempting: 'Second Critique analyzes the *highest good* (happiness proportionate to virtue).',
        refutation: 'Kant rigorously subordinates happiness to moral worth and duty throughout the Analytic.',
      },
      3: {
        trapName: 'Phenomenal Introspection Trap',
        whyTempting: 'Fact of Reason sounds empirical.',
        refutation: 'Kant insists *Faktum der Vernunft* is a rational non-empirical consciousness of pure practical law, never sensory introspection.',
      },
    },
  },
  {
    id: 'eth-q69',
    number: 69,
    tier: 'Intermediate',
    subfield: SF.deontology,
    topic: 'Threshold Deontology & Marginal Paradox',
    sourceAnchor: 'Robert Nozick (1974, p. 30n); Michael S. Moore, Placing Blame (1997); Larry Alexander',
    stem: 'What structural vulnerability do critics press against "Threshold Deontology" (the view that side-constraints hold except to avert catastrophic horror, e.g., 1,000 deaths)?',
    options: [
        'It reduces every duty directly to Bentham’s felicific calculus from the start',
        'It holds that lying is permitted even to save zero lives',
        'It faces arbitrariness in fixing the exact cutoff (999 vs. 1,000) and a marginal paradox where once 999 deaths are already on the line, a single additional life justifies torturing an innocent',
        'It denies consequences ever matter morally under any conceivable disaster',
      ],
    correctIndex: 2,
    correctExplanation:
      'Even defenders like Larry Alexander note threshold deontology struggles to justify why 999 lives don’t permit violating a right while 1,000 do—and at 999, saving *one* extra life magically flips torture from strictly forbidden to permitted.',
    teachingTakeaway:
      'Thresholds avoid Kantian fanaticism at extreme stakes, yet pay an arbitrariness cost right at the cliff edge (999 vs. 1,000).',
    distractorAnalysis: {
        0: {
        trapName: 'Act-Utilitarian Collapse Error',
        whyTempting: 'At extreme scale, thresholds look consequentialist.',
        refutation: 'For 99% of ordinary trade-offs (1 vs. 5 or 1 vs. 50), threshold deontology upholds non-utilitarian constraints.',
      },
        1: {
        trapName: 'Permissive Inversion',
        whyTempting: 'Thresholds permit exceptions.',
        refutation: 'Below the catastrophic threshold, threshold deontology rigorously *forbids* violating rights.',
      },
        3: {
        trapName: 'Absolutist Conflation',
        whyTempting: 'Kant is associated with rigorism.',
        refutation: 'Denying consequences can ever override rights defines *absolutist* deontology, the very view threshold theorists modify.',
      },
      },
  },
  {
    id: 'eth-q70',
    number: 70,
    tier: 'Intermediate',
    subfield: SF.deontology,
    topic: 'Gauthier’s Constrained Maximizers',
    sourceAnchor: 'David Gauthier, Morals by Agreement (1986, Ch. 6)',
    stem: 'How does David Gauthier’s Hobbesian *contractarianism* attempt to prove it is instrumentally rational to keep agreements even when nobody is looking?',
    options: [
        'By appealing to Kant’s non-empirical Fact of Reason',
        'By invoking Scanlon’s non-aggregative pairwise complaint standard',
        'By claiming human beings have an innate non-rational sympathy for kittens and strangers',
        'By contrasting "straightforward maximizers" with "constrained maximizers" who dispose themselves to cooperate among like-minded peers, gaining long-run surplus excluded from untrustworthy defectors',
      ],
    correctIndex: 3,
    correctExplanation:
      'To answer Hobbes’s "Foole" (who defects when undetected), Gauthier argues adopting a *disposition* to cooperate conditionally ("constrained maximization") pays off in expectation among transparent or translucent partners who exclude known straightforward maximizers.',
    teachingTakeaway:
      'Gauthier answers the Foole via *disposition choice*: trustworthy cooperators earn profitable deals closed to opportunistic cheaters.',
    distractorAnalysis: {
        0: {
        trapName: 'Kantian Hybrid Error',
        whyTempting: 'Both derive universal cooperation norms.',
        refutation: 'Gauthier derives morality from instrumental utility maximization, rejecting non-empirical categorical imperatives.',
      },
        1: {
        trapName: 'Contractualist Merger Trap',
        whyTempting: 'Contractarianism and contractualism share the "contract" root.',
        refutation: 'Gauthier builds strictly on bargaining advantage rather than Scanlonian equal moral standing.',
      },
        2: {
        trapName: 'Humean Sympathy Swap',
        whyTempting: 'Explains altruism.',
        refutation: 'Gauthier explicitly starts from cool, non-tuistic (mutually disinterested) rational maximization.',
      },
      },
  },
  {
    id: 'eth-q71',
    number: 71,
    tier: 'Intermediate',
    subfield: SF.virtue,
    topic: 'Hursthouse’s Action-Guidance & V-Rules',
    sourceAnchor: 'Rosalind Hursthouse, On Virtue Ethics (1999, Ch. 1 & Ch. 3)',
    stem: 'How does Rosalind Hursthouse defend Neo-Aristotelian Virtue Ethics against the objection that it fails to offer concrete action-guidance ("tell me what to do, not just what trait to admire")?',
    options: [
        'By specifying right action via what a virtuous agent would characteristically do, unpacked into substantive "V-rules" ("do what is honest," "avoid what is cruel")',
        'By conceding virtue ethics evaluates only past intentions and never actions',
        'By insisting every ethical question has an exact mathematical decision table',
        'By borrowing Bentham’s hedonic calculus to compute every action’s utility',
      ],
    correctIndex: 0,
    correctExplanation:
      'Hursthouse formulates an agent-centered criterion ("An action is right iff it is what a virtuous agent would characteristically do in the circumstances") and shows virtues/vices immediately generate rich V-rules far thicker than mere "don’t lie."',
    teachingTakeaway:
      'Virtue ethics isn’t ruleless: every thick virtue term generates its own substantive V-rule ("act kindly, avoid cruelty").',
    distractorAnalysis: {
        1: {
        trapName: 'Agent-Evaluation Capitulation',
        whyTempting: 'Early critics said virtue ethics covers only *aretaic* character, not *deontic* action.',
        refutation: 'Hursthouse explicitly shows virtue ethics yields a distinctive account of *right action* alongside tragic remainders.',
      },
        2: {
        trapName: 'Algorithmic Demand Error',
        whyTempting: 'Students crave mechanical flowcharts.',
        refutation: 'Like Aristotle, Hursthouse stresses practical wisdom requires mature perception rather than a foolproof algorithm for adolescents.',
      },
        3: {
        trapName: 'Consequentialist Colonization',
        whyTempting: 'Consequentialism excels at crisp calculations.',
        refutation: 'Hursthouse insists virtuous judgment avoids reducing heterogeneous human goods to one welfare scalar.',
      },
      },
  },
  {
    id: 'eth-q72',
    number: 72,
    tier: 'Intermediate',
    subfield: SF.psychology,
    topic: 'Frankfurt’s Hierarchy & The Wanton',
    sourceAnchor: 'Harry Frankfurt, "Freedom of the Will and the Concept of a Person" (Journal of Philosophy, 1971)',
    stem: 'In Harry Frankfurt’s hierarchy of desires, why does a "wanton" addict fail to qualify as a full *person* enjoying freedom of the will?',
    options: [
        'Because a wanton always chooses his first-order cravings against his deepest rational values',
        'Because a wanton accepts Kantian autonomy over empirical desire',
        'Because a wanton is physically paralyzed and cannot act on any first-order desires',
        'Because a wanton lacks *second-order volitions*—he may have conflicting first-order urges, yet has no reflective preference over which desire moves his will to action',
      ],
    correctIndex: 3,
    correctExplanation:
      'Frankfurt’s wanton acts strictly on whichever first-order impulse proves strongest without forming a *second-order volition* (caring which desire becomes his effective will). Unlike both the unwilling addict and willing addict, he is passive toward his own will.',
    teachingTakeaway:
      'Unwilling addict = fighting first-order urge; Willing addict = endorsing it; Wanton = indifferent to which urge wins.',
    distractorAnalysis: {
        0: {
        trapName: 'Unwilling Addict Swap',
        whyTempting: 'Conflicts look messy.',
        refutation: 'An *unwilling* addict actively fights his craving via a second-order volition to resist; the wanton doesn’t even take sides.',
      },
        1: {
        trapName: 'Kantian Conflation',
        whyTempting: 'Involves higher-order agency.',
        refutation: 'Wantons represent non-reflective impulse creatures, the polar opposite of Kantian autonomous lawgivers.',
      },
        2: {
        trapName: 'Action vs. Will Confusion',
        whyTempting: 'Paralysis removes freedom.',
        refutation: 'A wanton can enjoy full *freedom of action* (getting the drug he wants) while lacking personhood/freedom of the *will*.',
      },
      },
  },
  {
    id: 'eth-q73',
    number: 73,
    tier: 'Intermediate',
    subfield: SF.luck,
    topic: 'Williams’s Gauguin & Agent-Regret',
    sourceAnchor: 'Bernard Williams, "Moral Luck" (1976/1981)',
    stem: 'In Bernard Williams’s famous "Gauguin" example (an artist abandons his family to paint in Tahiti), what crucial point does Williams draw about *retrospective justification* and *agent-regret*?',
    options: [
        'Agent-regret occurs only when an agent deliberately committed a malicious crime',
        'Gauguin’s moral innocence is guaranteed ahead of time purely by his earnest subjective intentions',
        'Only if Gauguin achieves genuine artistic greatness—dependent partly on external *extrinsic* luck—is his choice retrospectively justified; otherwise he faces bitter *agent-regret*, distinct from mere bystander sorrow',
        'Utilitarianism proves Gauguin must return home regardless of his artistic talent',
      ],
    correctIndex: 2,
    correctExplanation:
      'Williams challenges Kantian luck-immunity: Gauguin takes an uninsurable gamble where *intrinsic* failure (losing artistic vision) or *extrinsic* luck (a falling crate crushing his painting hand—though Williams distinguishes luck *unmaking* the project vs. internal artistic failure!) determines justification. Meanwhile, a faultless lorry driver hitting a child feels *agent-regret* beyond spectator regret.',
    teachingTakeaway:
      'Agent-regret belongs uniquely to "I did it" even without fault; Gauguin shows some life-gambles depend on how luck treats their outcome.',
    distractorAnalysis: {
        0: {
        trapName: 'Guilt-Regret Conflation',
        whyTempting: 'Sounds like moral remorse.',
        refutation: 'Williams’s lorry driver kills a child *without negligence or fault*, yet naturally experiences personal *agent-regret* that no bystander shares.',
      },
        1: {
        trapName: 'Kantian Good-Will Projection',
        whyTempting: 'Kantians tie worth purely to prior intention.',
        refutation: 'Williams specifically designs Gauguin to attack the Kantian claim that justification is settled independently of downstream luck.',
      },
        3: {
        trapName: 'Moralistic Simplification',
        whyTempting: 'Abandoning one’s family seems obviously wrong.',
        refutation: 'Williams argues human life includes non-moral artistic values that clash with morality and depend on lucky realization.',
      },
      },
  },

  // ADVANCED (Q74 - Q87)
  {
    id: 'eth-q74',
    number: 74,
    tier: 'Advanced',
    subfield: SF.metaethics,
    topic: 'Expressivism & The Negation Problem',
    sourceAnchor: 'Mark Schroeder, Being For (2008, Ch. 3); Nicholas Unwin (1999)',
    stem: 'Why does the "Negation Problem" pose such a stubborn obstacle for non-cognitivist expressivists beyond standard conditional embeddings?',
    options: [
        'Because an expressivist must systematically distinguish three distinct attitude-states—"thinking murder is wrong," "NOT thinking murder is wrong" (agnosticism), and "thinking murder is NOT wrong" (tolerance)—using only non-cognitive attitudes',
        'Because cognitivists cannot parse double negations in propositional logic',
        'Because emotivism claims "Murder is not wrong" is always syntactically ungrammatical',
        'Because expressivists refuse to allow negative prefixes like "un-" in English dictionaries',
      ],
    correctIndex: 0,
    correctExplanation:
      'For cognitivists, negation cleanly flips belief content (`B(~P)` vs. `~B(P)` vs. `B(P)`). For simple expressivism (`Disapprove(M)`), *not* disapproving of M (`~Disapprove(M)`) matches agnostic suspension of judgment—leaving no distinct non-cognitive stance for actively judging "Murder is *not* wrong" unless a messy new attitude-operator is built.',
    teachingTakeaway:
      'Negation Problem: you must cleanly distinguish agnostic silence (`not[believing X is wrong]`) from active moral clearance (`believing [X is NOT wrong]`).',
    distractorAnalysis: {
        1: {
        trapName: 'Cognitivist Projection',
        whyTempting: 'Reverses who has the problem.',
        refutation: 'Cognitivists explain internal vs. external negation effortlessly via truth-functional content.',
      },
        2: {
        trapName: 'Grammar Fabrication',
        whyTempting: 'Ayer called moral claims pseudo-propositions.',
        refutation: 'Expressivists readily grant "Murder is not wrong" is grammatical; the crisis is giving it distinct compositional semantics.',
      },
        3: {
        trapName: 'Morphological Caricature',
        whyTempting: 'Negation involves "not/un-."',
        refutation: 'The puzzle is compositional semantics of logical negation inside attitude psychology, not English morphology.',
      },
      },
  },
  {
    id: 'eth-q75',
    number: 75,
    tier: 'Advanced',
    subfield: SF.metaethics,
    topic: 'Creeping Minimalism & Quasi-Realism',
    sourceAnchor: 'Jamie Dreier, "Metaethics and the Problem of Creeping Minimalism" (Philosophical Perspectives, 2004)',
    stem: 'What is Jamie Dreier’s "Problem of Creeping Minimalism" confronting Blackburn’s Quasi-Realism and Parfit/Scanlon’s Quietist Realism?',
    options: [
        'Moral fictionalists refuse to speak any English declarative sentences',
        'Quasi-realists accidentally prove that moral skepticism is empirically verified in brains',
        'Once expressivists adopt minimalist deflationary notions of "truth," "fact," "belief," and "property," every realist-sounding sentence becomes assertible by *both* camps—making it unclear what metaphysical difference remains between Quasi-Realism and Quietist Realism',
        'Minimalism shrinks Bentham’s felicific calculus down to a single parameter',
      ],
    correctIndex: 2,
    correctExplanation:
      'If Blackburn successfully earns the right to say "It is a true mind-independent fact that cruelty is wrong," while quietist realists deny ghostly platonic properties, the surface claims look indistinguishable—prompting Dreier’s "Explanation Test" checking *what explains* having a moral belief.',
    teachingTakeaway:
      'Creeping Minimalism: when quasi-realism mimics realism *too* well, only an explanatory test ("do attitudes explain moral talk, or do moral facts?") separates them.',
    distractorAnalysis: {
        0: {
        trapName: 'Fictionalist Swap',
        whyTempting: 'Fictionalists also engage truth-talk.',
        refutation: 'Fictionalists treat moral truth as false-yet-pretended, whereas quasi-realists genuinely assert truth via deflationary semantics.',
      },
        1: {
        trapName: 'Neuro-Skepticism Error',
        whyTempting: 'Anti-realism often links to brain science.',
        refutation: 'Quasi-realism actively *defends* ordinary moral conviction against skepticism.',
      },
        3: {
        trapName: 'Calculus Pun',
        whyTempting: 'Uses the word "minimalism."',
        refutation: 'Dreier’s minimalism refers to *deflationary/minimalist* theories of truth and facthood (Horwich), not utility parameters.',
      },
      },
  },
  {
    id: 'eth-q76',
    number: 76,
    tier: 'Advanced',
    subfield: SF.metaethics,
    topic: 'Hermeneutic vs. Revolutionary Fictionalism',
    sourceAnchor: 'Richard Joyce, The Myth of Morality (2001); Mark Eli Kalderon, Moral Fictionalism (2005)',
    stem: 'What cleanly separates Mark Kalderon’s *Hermeneutic* Moral Fictionalism from Richard Joyce’s *Revolutionary* Moral Fictionalism?',
    options: [
        'Kalderon claims only ancient texts use moral predicates',
        'Kalderon diagnoses ordinary moral discourse as *already* involving non-doxastic make-believe/quasi-assertion rather than literal false beliefs, whereas Joyce concedes ordinary beliefs are false (Error Theory) and *prescribes* adopting fiction as a reform',
        'Kalderon is a Moorean non-naturalist, whereas Joyce is a Benthamite act utilitarian',
        'Joyce advocates abolishing every moral word from human conversation',
      ],
    correctIndex: 1,
    correctExplanation:
      'Hermeneutic fictionalists interpret existing linguistic practice ("people aren’t really committing error because they already only accept moral sentences as useful fictional vehicles"); Revolutionary fictionalists accept Mackie’s Error Theory about current moral beliefs and recommend switching to make-believe.',
    teachingTakeaway:
      'Hermeneutic = descriptive ("we already pretend"); Revolutionary = prescriptive ("stop falsely believing, start pretending usefully!").',
    distractorAnalysis: {
        0: {
        trapName: 'Hermeneutic Etymology Trap',
        whyTempting: '"Hermeneutic" relates to textual interpretation.',
        refutation: 'In contemporary metaphysics/metaethics, "hermeneutic fictionalism" describes interpreting *current ordinary speaker attitudes*, not ancient manuscripts.',
      },
        2: {
        trapName: 'Realist Swap',
        whyTempting: 'Both avoid burning down moral practice.',
        refutation: 'Neither Kalderon nor Joyce accepts robust objective moral truths.',
      },
        3: {
        trapName: 'Abolitionism Confusion',
        whyTempting: 'Richard Garner advocates moral abolitionism after Error Theory.',
        refutation: 'Joyce specifically invents revolutionary *fictionalism* as an alternative *against* Garner’s abolitionism!',
      },
      },
  },
  {
    id: 'eth-q77',
    number: 77,
    tier: 'Advanced',
    subfield: SF.consequentialism,
    topic: 'Thomson’s 2008 Trolley Reversal',
    sourceAnchor: 'Judith Jarvis Thomson, "Turning the Trolley" (Philosophy & Public Affairs, 2008)',
    stem: 'Why did Judith Jarvis Thomson shock moral philosophers in 2008 by retracting her classic 1985 permission to flip the Bystander switch in the Trolley Problem?',
    options: [
      'She converted to Benthamite Act Utilitarianism and endorsed pushing the Footbridge bystander too',
      'She argued that if the bystander wouldn’t permissibly sacrifice *her own* life (Option 3: diving onto the track), she lacks moral authority to force an unconsenting stranger on the sidetrack to pay with *his* life instead of the 5',
      'She discovered Philippa Foot never actually wrote the 1967 Double Effect paper',
      'She concluded flipping switches violates physical conservation laws',
    ],
    correctIndex: 1,
    correctExplanation:
      'In "Turning the Trolley" (2008), Thomson tests Bystander against a Three-Option scenario (Do nothing; Turn trolley onto 1 stranger; Turn trolley onto *yourself*). Since no third party could force you onto the track—and you aren’t obligated to dive—why can you force an unconsenting victim to pay the cost of saving 5?',
    teachingTakeaway:
      'Thomson 1985: Bystander switch is permissible threat-diversion. Thomson 2008: even Bystander switch wrongly kills an unconsenting 1 to save 5!',
    distractorAnalysis: {
      0: {
        trapName: 'Utilitarian Reversal Error',
        whyTempting: 'Aligns Bystander and Footbridge verdicts.',
        refutation: 'Thomson aligned Bystander and Footbridge in the *opposite* direction—declaring *both* impermissible without the victim’s altruistic consent!',
      },
      2: {
        trapName: 'Citation Fabrication',
        whyTempting: 'Foot coined the original tram scenario.',
        refutation: 'Thomson explicitly builds on Foot (1967) throughout both her 1985 and 2008 articles.',
      },
      3: {
        trapName: 'Physical Red Herring',
        whyTempting: 'Physics determines momentum.',
        refutation: 'Her 2008 reversal is strictly rights-theoretic and comparative ("Three Options"), not physical.',
      },
    },
  },
  {
    id: 'eth-q78',
    number: 78,
    tier: 'Advanced',
    subfield: SF.consequentialism,
    topic: 'Railton’s Sophisticated Consequentialism',
    sourceAnchor: 'Peter Railton, "Alienation, Consequentialism, and the Demands of Morality" (1984)',
    stem: 'How does Peter Railton’s "Sophisticated Consequentialism" answer Bernard Williams’s objection that utilitarianism alienates agents from love and friendship?',
    options: [
      'By advising partners to openly inform spouses "I love you strictly because maximizing happiness demands it"',
      'By distinguishing a *criterion of rightness* (objective consequentialist justification) from a *decision procedure*—allowing agents to cultivate non-maximizing, deeply committed personal dispositions that in fact produce better lives overall',
      'By adopting Kantian Categorical Imperatives over all outcome evaluation',
      'By declaring romantic loyalty morally irrelevant',
    ],
    correctIndex: 1,
    correctExplanation:
      'Railton’s *Juan* loves *Linda* intrinsically without checking felicific ledgers at every kiss: an agent can possess genuinely non-consequentialist loving dispositions whose *overall institutional adoption* meets the objective consequentialist criterion (avoiding alienation while remaining self-effacing or indirect).',
    teachingTakeaway:
      'Separate Criterion of Rightness (why an act/character is objectively justified) from Decision Procedure (what thoughts motivate you in the moment).',
    distractorAnalysis: {
      0: {
        trapName: 'Subjective Consequentialism Trap',
        whyTempting: 'Crude consequentialism demands constant utility calculation.',
        refutation: 'Railton introduces Juan precisely to reject *subjective* consequentialist deliberation in intimate relationships.',
      },
      2: {
        trapName: 'Deontological Conversion',
        whyTempting: 'Refuses calculating spouses.',
        refutation: 'Railton keeps an objective consequentialist standard at the justificatory foundation rather than switching to Kant.',
      },
      3: {
        trapName: 'Stoic Detachment Error',
        whyTempting: 'Impersonal theories appear cold.',
        refutation: 'Railton insists deep partial affection is empirically vital to human flourishing.',
      },
    },
  },
  {
    id: 'eth-q79',
    number: 79,
    tier: 'Advanced',
    subfield: SF.deontology,
    topic: 'Dancy’s Enablers vs. Favorers',
    sourceAnchor: 'Jonathan Dancy, Ethics Without Principles (2004, Ch. 3)',
    stem: 'In Jonathan Dancy’s Reasons Holism, how does a *favorer* (a reason) differ structurally from an *enabler*?',
    options: [
        'A favorer is an emotional desire, whereas an enabler is an unconditional Kantian maxim',
        'Enablers always reverse the moral valence of lying from bad to good',
        'Favorers only exist in consequentialism, whereas enablers only exist in virtue ethics',
        'A favorer counts directly in favor of an action, whereas an enabler is a background condition (like "the promise wasn’t coerced") that makes it possible for the favorer to count without being a reason itself',
      ],
    correctIndex: 3,
    correctExplanation:
      'Suppose I promised to return your book: "I promised" is the *favorer* (reason to return it). Yet that it wasn’t forced at gunpoint and you actually own it are *enablers*—removing a disabler enables the promise to count, even though "you weren’t holding a gun" isn’t a standalone reason to return books!',
    teachingTakeaway:
      'Favorer = gasoline pushing the act; Enabler/Disabler = electrical ignition switch turning that reason ON or OFF.',
    distractorAnalysis: {
        0: {
        trapName: 'Humean-Kantian Mashup',
        whyTempting: 'Uses motivational vs. structural labels.',
        refutation: 'Dancy rejects Humean psychologism—both favorers and enablers are objective normative features of situations.',
      },
        1: {
        trapName: 'Modifier Confusion',
        whyTempting: 'Holism stresses polarity flips.',
        refutation: 'A background condition enabling a promise doesn’t magically turn lying good; polarity shifts are separate holistic phenomena.',
      },
        2: {
        trapName: 'Theory-Partition Fabrication',
        whyTempting: 'Categorizes ethical schools.',
        refutation: 'Dancy proposes reasons/enablers as a general metanormative structure across practical reason.',
      },
      },
  },
  {
    id: 'eth-q80',
    number: 80,
    tier: 'Advanced',
    subfield: SF.deontology,
    topic: 'Kittay’s Dependency Critique & Doulia',
    sourceAnchor: 'Eva Feder Kittay, Love’s Labor: Essays on Women, Equality, and Dependency (1999)',
    stem: 'What foundational assumption of Rawlsian-style social contract theories does Eva Feder Kittay’s feminist Ethics of Care expose through her concept of *doulia*?',
    options: [
      'That justice requires maximizing total GDP before protecting civil liberties',
      'That moral and political contracts presume symmetrical, fully independent, mutually reciprocating equals—rendering invisible asymmetrical human dependency and the social justice owed to "dependency workers"',
      'That family bonds should be abolished entirely by state nurseries',
      'That disabled persons lack moral status unless they sign economic treaties',
    ],
    correctIndex: 1,
    correctExplanation:
      'Kittay emphasizes that infancy, severe disability, illness, and old age make dependency an inevitable core of human life; standard contract models treat citizens as self-sufficient bargainers, ignoring how caregivers ("dependency workers") become vulnerable unless protected by public *doulia* ("who cares for the caregiver?").',
    teachingTakeaway:
      '*Doulia* extends Rawlsian justice to asymmetric vulnerability: society owes structural support to those caring for dependents who cannot reciprocate.',
    distractorAnalysis: {
      0: {
        trapName: 'Utilitarian Economics Trap',
        whyTempting: 'Mentions economic distribution.',
        refutation: 'Rawls already rejects GDP utilitarianism via the Difference Principle; Kittay’s critique targets his assumption of symmetrical reciprocity.',
      },
      2: {
        trapName: 'Plato Republic Book V Swap',
        whyTempting: 'Plato proposed communal child-rearing for Guardians.',
        refutation: 'Kittay affirms intimate family/caregiver relationships while demanding public economic and institutional backing for them.',
      },
      3: {
        trapName: 'Contractarian Endorsement Error',
        whyTempting: 'Describes the very gap Kittay attacks.',
        refutation: 'Kittay highlights that exclusion specifically as a *decisive flaw* in purely symmetrical contract theories.',
      },
    },
  },
  {
    id: 'eth-q81',
    number: 81,
    tier: 'Advanced',
    subfield: SF.virtue,
    topic: 'Xunzi vs. Mengzi & Zhuangzi on Moral Cultivation',
    sourceAnchor: 'Xunzi Ch. 23 ("Human Nature Is Bad"); Zhuangzi Ch. 2–3',
    stem: 'How does Xunzi’s defense of Confucian *li* (ritual) break with Mengzi, and how does Zhuangzi’s Daoism critique *both* Confucian projects?',
    options: [
        'Both Xunzi and Zhuangzi claim human beings are born innately morally perfected',
        'Zhuangzi embraces Kantian categorical duties while Xunzi endorses utilitarian hedonism',
        'Xunzi holds human nature (*xing*) is untutored and unruly, requiring deliberate artificial bending like steamed wood via *li*; Zhuangzi warns rigid moralizing distinctions distort effortless natural responsiveness (*wu-wei*)',
        'Xunzi rejects ritual entirely in favor of individual intuition, while Zhuangzi demands strict Mohist state discipline',
      ],
    correctIndex: 2,
    correctExplanation:
      'Xunzi flips Mengzi’s agricultural sprout metaphor into craft metaphors (straightening warped wood, firing clay): goodness is conscious human artifice (*wei*). Zhuangzi (Ch. 2–3, Cook Ding) mocks Confucian rigid binaries ("shi/fei") as unnatural meddling that wears down spontaneous Dao attunement.',
    teachingTakeaway:
      'Mengzi = nurture innate sprouts; Xunzi = steam-bend crooked wood via ritual (*li*); Zhuangzi = drop rigid preaching and glide like Cook Ding (*wu-wei*).',
    distractorAnalysis: {
        0: {
        trapName: 'Innate Perfection Trap',
        whyTempting: 'Mengzi holds innate goodness.',
        refutation: 'Even Mengzi says sprouts must be nurtured (not perfection at birth), and Xunzi explicitly titles Ch. 23 "Human Nature Is Bad."',
      },
        1: {
        trapName: 'Western Anachronism',
        whyTempting: 'Matches broad normative families.',
        refutation: 'Neither Xunzi (ritual moralist) nor Zhuangzi (Daoist perspectivist) adopts Kantian or Benthamite frameworks.',
      },
        3: {
        trapName: 'Thinker Reversal',
        whyTempting: 'Scrambles Chinese classics.',
        refutation: 'Xunzi champions *li* as humanity’s highest craft, while Zhuangzi explicitly skewers both Confucians and Mohists.',
      },
      },
  },
  {
    id: 'eth-q82',
    number: 82,
    tier: 'Advanced',
    subfield: SF.virtue,
    topic: 'Kamtekar’s Anti-Situationist Reply',
    sourceAnchor: 'Rachana Kamtekar, "Situationism and Virtue Ethics on the Content of Our Character" (Ethics, 2004)',
    stem: 'How does Rachana Kamtekar refute John Doris’s claim that Darley & Batson’s Good Samaritan rush study and Milgram’s obedience data undermine Aristotelian Virtue Ethics?',
    options: [
        'By showing Aristotelian virtue never attributes unified *phronēsis* to untrained statistical majorities—and single-act snapshots ignore how subjects *construed* competing moral duties (like keeping an appointment to teach!)',
        'By conceding virtues do not exist and switching to Act Utilitarianism',
        'By proving ancient Athenians had wholly different human genetics',
        'By showing Darley & Batson fabricated all laboratory records',
      ],
    correctIndex: 0,
    correctExplanation:
      'Kamtekar exposes a mismatch between the psychology Doris attacks (context-blind behavioral dispositions measured on untrained undergraduates) and Aristotelian character (cultivated *phronēsis* integrating attention, emotion, and construal of competing obligations—which is expressly rare).',
    teachingTakeaway:
      'Aristotle already predicted most untrained crowds fail stress tests; moreover, rushing past someone while late to give a talk reflects *perceived duty-conflict*, not zero character.',
    distractorAnalysis: {
        1: {
        trapName: 'Capitulation Trap',
        whyTempting: 'Some ethicists abandoned traits.',
        refutation: 'Kamtekar is a leading neo-Aristotelian defender of virtue ethics against situationism.',
      },
        2: {
        trapName: 'Historical Essentialism Myth',
        whyTempting: 'Ancient vs. modern contexts differ.',
        refutation: 'Kamtekar’s defense rests on *philosophical psychology and training*, not evolutionary genetics.',
      },
        3: {
        trapName: 'Data Denial Error',
        whyTempting: 'Replication crises occur in psychology.',
        refutation: 'Kamtekar accepts the empirical findings while challenging Doris’s philosophical inference from them to Aristotelian character.',
      },
      },
  },
  {
    id: 'eth-q83',
    number: 83,
    tier: 'Advanced',
    subfield: SF.psychology,
    topic: 'Arpaly’s Huckleberry Finn & Inverse Akrasia',
    sourceAnchor: 'Nomy Arpaly, Unprincipled Virtue (2003, Ch. 1–3)',
    stem: 'What philosophical thesis does Nomy Arpaly defend through Mark Twain’s Huckleberry Finn (who breaks his conscious racist principles to protect Jim from slave catchers)?',
    options: [
        'Huck’s act has zero moral worth because it rested on emotional sympathy rather than Kantian duty',
        'Moral praiseworthiness belongs solely to agents who act consciously from explicit universal principles',
        'An agent can act morally praiseworthily—displaying "inverse akrasia"—by responding directly to genuine moral reasons (Jim’s humanity) *against* her own mistaken explicit moral judgment',
        'Weakness of will is impossible whenever an agent feels guilt',
      ],
    correctIndex: 2,
    correctExplanation:
      'Contrary to intellectualist theories insisting moral worth requires acting from explicit principles or wholehearted endorsement, Arpaly argues Huck’s sympathy tracks Jim’s real personhood (acting *for the right-making reasons*, even unconsciously), earning deep moral praise despite Huck feeling ashamed!',
    teachingTakeaway:
      'Inverse Akrasia: when your explicit conscious conscience is corrupted, acting against it out of sensitivity to real moral reasons earns moral worth.',
    distractorAnalysis: {
        0: {
        trapName: 'Bennett Misreading',
        whyTempting: 'Jonathan Bennett (1974) treated Huck as sympathy defeating bad morality.',
        refutation: 'Arpaly goes further to prove Huck acts *for moral reasons* (just unconceptualized ones), conferring genuine moral worth.',
      },
        1: {
        trapName: 'Kantian Hyper-Intellectualism',
        whyTempting: 'Orthodox Kantianism ties moral worth strictly to acting *from* the motive of duty.',
        refutation: 'Arpaly’s *Unprincipled Virtue* explicitly dismantles this requirement using Huck Finn.',
      },
        3: {
        trapName: 'Socratic Reversal',
        whyTempting: 'Guilt accompanies internal conflict.',
        refutation: 'Huck’s guilt *proves* his action genuinely ran counter to his conscious normative judgment—confirming akrasia happened!',
      },
      },
  },
  {
    id: 'eth-q84',
    number: 84,
    tier: 'Advanced',
    subfield: SF.psychology,
    topic: 'Watson’s Critique of Frankfurt',
    sourceAnchor: 'Gary Watson, "Free Agency" (Journal of Philosophy, 1975)',
    stem: 'What decisive objection does Gary Watson raise against Harry Frankfurt’s hierarchy of first-order and second-order desires?',
    options: [
        'First-order desires are always morally superior to second-order reflections',
        'Frankfurt endorses libertarian agent-causation incompatible with neuroscience',
        'Second-order desires are simply *more desires*, leaving unexplained why a second-order desire holds rational authority over a first-order one without threatening an infinite regress of higher orders',
        'Human beings are wholly incapable of thinking about their own desires',
      ],
    correctIndex: 2,
    correctExplanation:
      'Watson asks: if a person can be alienated from a first-order appetite, why can’t she have a wanton, unreflective, or compulsive *second-order* desire? To stop infinite regress (3rd-, 4th-order desires), Watson replaces Frankfurt’s desire-stack with Plato’s split between the *valuational system* (judging good) and *motivational system*.',
    teachingTakeaway:
      'Stacking desires higher doesn’t explain authority ("why trust level 2 over level 1?"): Watson anchors agency in *what you judge valuable*.',
    distractorAnalysis: {
        0: {
        trapName: 'Romantic Anti-Reflection Swap',
        whyTempting: 'Critiques higher-order control.',
        refutation: 'Watson explicitly values rational valuation over raw appetite—just distinguishing value judgments from higher urges.',
      },
        1: {
        trapName: 'Metaphysics Confusion',
        whyTempting: 'Both discuss free will.',
        refutation: 'Frankfurt is a flagship compatibilist, not an agent-causal libertarian.',
      },
        3: {
        trapName: 'Psychological Denial Error',
        whyTempting: 'Rejects Frankfurt’s model.',
        refutation: 'Watson grants second-order reflection exists; he challenges its *explanatory authority* and regress vulnerability.',
      },
      },
  },
  {
    id: 'eth-q85',
    number: 85,
    tier: 'Advanced',
    subfield: SF.luck,
    topic: 'Fischer & Ravizza’s Guidance Control',
    sourceAnchor: 'John Martin Fischer & Mark Ravizza, Responsibility and Control (1998)',
    stem: 'In Fischer & Ravizza’s "semi-compatibilist" response to Frankfurt cases, what two components constitute *guidance control* even without alternate possibilities (regulative control)?',
    options: [
      'Indeterministic quantum leaps inside the cortex and absence of genetics',
      'Ownership of one’s deliberative mechanism plus *moderate reasons-responsiveness* (regular receptivity to reasons and weak reactivity to sufficient reasons)',
      'Blind adherence to cultural convention without personal reflection',
      'The power to reverse past causal laws at will',
    ],
    correctIndex: 1,
    correctExplanation:
      'Fischer & Ravizza distinguish *regulative control* (requiring alternate possibilities, unneeded per Frankfurt cases) from *guidance control*: acting from a mechanism you have taken historical ownership of, which is *moderately reasons-responsive* (especially receptive to patterns of good reasons and capable of reacting in some conceivable scenarios).',
    teachingTakeaway:
      'Regulative control = two steering paths (killed by Frankfurt); Guidance control = owning your steering wheel and responding rationally to road signs.',
    distractorAnalysis: {
      0: {
        trapName: 'Libertarian Quantum Swap',
        whyTempting: 'Robert Kane invokes quantum indeterminacy.',
        refutation: 'Fischer & Ravizza are semi-compatibilists—explicitly holding moral responsibility requires NO indeterminism.',
      },
      2: {
        trapName: 'Conformist Caricature',
        whyTempting: 'Ownership involves social accountability.',
        refutation: 'Reasons-responsiveness demands critical responsiveness to objective reasons, not blind conformity.',
      },
      3: {
        trapName: 'Backtracking Miracle Error',
        whyTempting: 'David Lewis discusses local-miracle compatibilism.',
        refutation: 'Guidance control assesses actual-sequence mechanism sensitivity without invoking law-breaking miracles.',
      },
    },
  },
  {
    id: 'eth-q86',
    number: 86,
    tier: 'Advanced',
    subfield: SF.luck,
    topic: 'Angela Smith’s Attributionism',
    sourceAnchor: 'Angela M. Smith, "Responsibility for Attitudes: Activity and Passivity in Mental Life" (Ethics, 2005)',
    stem: 'How does Angela Smith’s "Rational Relations" / Attributionist view challenge standard *volitionalism* about moral responsibility?',
    options: [
        'It argues nobody is ever responsible for any belief or desire',
        'It reduces moral blame entirely to forward-looking legal deterrence',
        'It claims people are responsible *only* for conscious bodily movements preceded by explicit choices',
        'It holds we can be directly blameworthy for unchosen attitudes, emotional reactions, or forgetting a friend’s birthday because those passive states reflect our underlying *evaluative judgments* and quality of care',
      ],
    correctIndex: 3,
    correctExplanation:
      'Against volitionalists (who limit blame to voluntary choices or prior negligent acts), Smith observes we legitimately blame a partner who *forgets* an anniversary or laughs instinctively at cruelty—because what notices/escapes our mind reveals our genuine evaluative commitments.',
    teachingTakeaway:
      'Attributionism: you don’t *choose* to forget a friend’s crisis—yet forgetting exposes what mattered (or didn’t) to your judgment.',
    distractorAnalysis: {
        0: {
        trapName: 'Hard Incompatibilist Swap',
        whyTempting: 'Eliminates voluntary control.',
        refutation: 'Smith *expands* responsibility to rational-evaluative attitudes rather than denying responsibility.',
      },
        1: {
        trapName: 'Consequentialist Quarantine Error',
        whyTempting: 'Smart and Pereboom favor forward-looking deterrence.',
        refutation: 'Attributionism defends genuine backward-looking moral appraisal of character/evaluative attitudes.',
      },
        2: {
        trapName: 'Volitionalist Reversal',
        whyTempting: 'Describes the traditional control condition.',
        refutation: 'That describes the *volitionalist* view (Neil Levy, Gideon Rosen) that Smith’s Attributionism explicitly attacks.',
      },
      },
  },
  {
    id: 'eth-q87',
    number: 87,
    tier: 'Advanced',
    subfield: SF.population,
    topic: 'Kagan’s Threshold Chicken Reply',
    sourceAnchor: 'Shelly Kagan, "Do I Make a Difference?" (Philosophy & Public Affairs, 2011)',
    stem: 'How does Shelly Kagan refute the "causal inefficacy" excuse ("Buying one factory-farmed chicken makes zero difference to how many chickens are killed")?',
    options: [
        'By claiming individual buyers possess magical telekinetic control over distant farms',
        'By denying supply chains respond to consumer demand at all',
        'By demonstrating that discrete wholesale ordering thresholds mean one purchase either makes zero difference (most days) OR triggers a large batch reduction `N` with probability `1/N`—yielding an expected impact equal to 1 whole chicken!',
        'By arguing consumer boycotts matter purely symbolically even with zero expected effect',
      ],
    correctIndex: 2,
    correctExplanation:
      'Even if a grocery orders crates of 25 chickens once inventory crosses a threshold, 24 out of 25 abstentions leave orders unchanged while 1 out of 25 prevents an entire 25-chicken reorder—giving `(1/25) × 25 = 1` expected chicken saved per abstention!',
    teachingTakeaway:
      'Threshold math defeats inefficacy excuses: `1/N` chance of shifting an `N`-unit reorder still yields expected harm = 1 whole animal.',
    distractorAnalysis: {
        0: {
        trapName: 'Causal Mysticism Strawman',
        whyTempting: 'Tiny triggers sound mysterious.',
        refutation: 'Threshold expectations follow elementary probability over discrete inventory accounting.',
      },
        1: {
        trapName: 'Inefficacy Concession Error',
        whyTempting: 'Restates the skeptic’s premise.',
        refutation: 'Kagan specifically proves market thresholds transmit consumer signals in expectation.',
      },
        3: {
        trapName: 'Pure Expressivism Retreat',
        whyTempting: 'Some ethicists appeal to complicity/symbolism when causal effect fails.',
        refutation: 'Kagan shows you don’t need mere symbolism: expected consequential harm remains strictly non-negligible.',
      },
      },
  },

  // EXPERT (Q88 - Q100)
  {
    id: 'eth-q88',
    number: 88,
    tier: 'Expert',
    subfield: SF.metaethics,
    topic: 'McPherson’s Supervenience Objection',
    sourceAnchor: 'Tristram McPherson, "Ethical Non-Naturalism and the Metaphysics of Supervenience" (2012)',
    stem: 'Why does Tristram McPherson argue that the universal metaethical datum of *moral supervenience* poses an acute metaphysical problem specifically for Robust Non-Naturalist Realism?',
    options: [
        'Because treating moral properties as *sui generis* and metaphysically discontinuous from natural facts leaves unexplained why there is a *brute necessary modal connection* forbidding natural duplicates from diverging morally (violating Hume’s Dictum)',
        'Because supervenience entails that non-natural moral truths cannot be known via intuition',
        'Because expressivists deny moral supervenience holds across worlds',
        'Because robust non-naturalists claim two identical worlds can differ morally without any natural difference',
      ],
    correctIndex: 0,
    correctExplanation:
      'Non-naturalists accept supervenience yet deny moral properties reduce to or consist in natural properties. McPherson presses Hume’s Dictum against necessary connections between wholly distinct existences: naturalists explain supervenience via identity, expressivists via consistency norms on guides to choice, whereas non-naturalists face an unexplained brute modal mystery.',
    teachingTakeaway:
      'Supervenience isn’t free for non-naturalists: if moral facts aren’t natural facts, *why* can’t God vary moral facts independently of physics?',
    distractorAnalysis: {
        1: {
        trapName: 'Epistemic Shift Error',
        whyTempting: 'Mackie raised an epistemic queerness worry.',
        refutation: 'McPherson’s 2012 argument is strictly *metaphysical/modal* (explanatory modesty vs. brute necessity), not epistemic.',
      },
        2: {
        trapName: 'Expressivist Inversion',
        whyTempting: 'Expressivists are anti-realists.',
        refutation: 'Blackburn famously *championed* supervenience as an advantage for quasi-realism over realism!',
      },
        3: {
        trapName: 'Anti-Supervenience Fabrication',
        whyTempting: 'Sounds like separating two realms.',
        refutation: 'Non-naturalists like Moore, Ross, Enoch, and Parfit emphatically *endorse* supervenience—creating the explanatory puzzle.',
      },
      },
  },
  {
    id: 'eth-q89',
    number: 89,
    tier: 'Expert',
    subfield: SF.metaethics,
    topic: 'Companions in Guilt: Epistemic vs. Moral Norms',
    sourceAnchor: 'Terence Cuneo, The Normative Web (2007); Christopher Cowie, Morality and Epistemic Judgment (2019)',
    stem: 'How does Christopher Cowie attempt to block Terence Cuneo’s "Companions in Guilt" parity argument on behalf of moral skeptics/error theorists?',
    options: [
        'By conceding Mackie’s Queerness Argument fails against moral realism',
        'By denying humans hold any beliefs about mathematics or empirical science',
        'By arguing epistemic reasons ("believe what evidence supports") are reducible to *instrumental/hypothetical* norms (for agents seeking truth) or constitutive truth-aims of belief—unlike categorical moral demands that supposedly bind regardless of desire',
        'By proving evolutionary selection directly selected human brains for non-natural moral truths',
      ],
    correctIndex: 2,
    correctExplanation:
      'Cuneo argues rejecting categorical moral reasons forces epistemic nihilism too. Cowie counters by breaking the parity: epistemic "oughts" may simply reflect the descriptive aim of belief (truth-tracking) or hypothetical norms conditional on caring about true belief, whereas categorical morality demands irreducible non-instrumental authority.',
    teachingTakeaway:
      'Parity stands or falls on whether epistemic norms are *also* categorically binding (Cuneo) or merely truth-aimed / instrumental (Cowie).',
    distractorAnalysis: {
        0: {
        trapName: 'Surrender Misreading',
        whyTempting: 'Parity forces tough choices.',
        refutation: 'Cowie preserves Queerness specifically against morality by severing epistemic parity.',
      },
        1: {
        trapName: 'Global Pyrrhonism Fabrication',
        whyTempting: 'Companions in guilt threatens global skepticism.',
        refutation: 'Cowie tries precisely to *save* science/logic from collapsing alongside morality.',
      },
        3: {
        trapName: 'Third-Factor Realist Swap',
        whyTempting: 'Third-factor replies defend moral realism.',
        refutation: 'Cowie writes as an error theorist / parity-breaker resisting moral realism, not defending evolutionary tracking.',
      },
      },
  },
  {
    id: 'eth-q90',
    number: 90,
    tier: 'Expert',
    subfield: SF.metaethics,
    topic: 'Enoch vs. Ferrero on Inescapability',
    sourceAnchor: 'David Enoch (2006, 2011); Luca Ferrero, "Constitutivism and the Inescapability of Agency" (2009)',
    stem: 'How do constitutivists like Christine Korsgaard and Luca Ferrero answer David Enoch’s "Schmagency" challenge ("Why play the game of agency rather than schmess")?',
    options: [
        'By showing "schmagency" is merely an empirical chemical disorder',
        'By claiming Kantianism forbids asking reflective philosophical questions',
        'By conceding agency is completely optional like chess and switching to divine command',
        'By arguing agency is *practically inescapable*: any coherent attempt to deliberate or ask "Why be an agent?" already exercises the constitutive standards of agency you pretend to step outside',
      ],
    correctIndex: 3,
    correctExplanation:
      'Unlike chess (which you can quit anytime), Ferrero and Korsgaard contend you cannot voluntarily exit practical agency without acting for reasons; Enoch replies that even psychological inescapability does not itself convert structural necessity into normative *justification*.',
    teachingTakeaway:
      'Constitutivists invoke *inescapability* ("you can’t step out of the courtroom of reasons"); Enoch replies inescapability ≠ normative authority.',
    distractorAnalysis: {
        0: {
        trapName: 'Medicalization Error',
        whyTempting: 'Schmagency sounds strange.',
        refutation: 'Enoch coined "schmagent" as a purely conceptual foil parallel to chess/schmess.',
      },
        1: {
        trapName: 'Anti-Reflective Inversion',
        whyTempting: 'Reflective questioning tests agency.',
        refutation: 'Korsgaard views reflective self-endorsement as the very hallmark of rational agency.',
      },
        2: {
        trapName: 'Theological Retreat',
        whyTempting: 'Divine command escapes constitutivism.',
        refutation: 'Korsgaard firmly rejects theological voluntarism in favor of human practical autonomy.',
      },
      },
  },
  {
    id: 'eth-q91',
    number: 91,
    tier: 'Expert',
    subfield: SF.consequentialism,
    topic: 'Consequentializing & Explanatory Order',
    sourceAnchor: 'Jamie Dreier (1993); Douglas Portmore (2011); Mark Schroeder, "Teleology, Agent-Relative Value, and \'Good\'" (2007)',
    stem: 'What deeper critique do Mark Schroeder and Paul Hurley press against Jamie Dreier and Douglas Portmore’s "Consequentializing" project?',
    options: [
      'That consequentializers cannot numerically rank world-outcomes unless numbers are integers',
      'Even if agent-relative world-rankings match deontology’s *extensional* action verdicts, they invert the *explanatory order*: deontology says an outcome is unchoiceworthy *because* the act wrongs a victim, not that acting wrongly reduces to bringing about an evaluator-indexed worse world',
      'That consequentializing mathematically prohibits using probabilities under risk',
      'That deontology itself claims intentions never play any role in moral assessment',
    ],
    correctIndex: 1,
    correctExplanation:
      'Dreier and Portmore show virtually any deontic ranking can be represented formally by indexing goodness to the evaluator ("mine-killing-1 is worse than strangers-killing-5"). Schroeder objects that "good-relative-to-me" is an ad hoc placeholder unless backed by independent teleology—missing deontology’s relational *wronging* explanation.',
    teachingTakeaway:
      'Extensional mimicry ≠ theoretical equivalence: consequentializing gets the verdicts right only by hiding deontological wrongings inside indexed outcome-weights.',
    distractorAnalysis: {
      0: {
        trapName: 'Mathematical Scale Error',
        whyTempting: 'Formal representation uses utilities.',
        refutation: 'Ordinal rankings suffice for deterministic consequentializing without integer limits.',
      },
      2: {
        trapName: 'Probability Fabrication',
        whyTempting: 'Risk complicates deontic constraints.',
        refutation: 'Portmore explicitly develops expected-utility consequentializing under uncertainty.',
      },
      3: {
        trapName: 'Anti-Intent Strawman',
        whyTempting: 'Scanlon questions intention-based permissibility.',
        refutation: 'Classical deontology (Kant, Aquinas, Nagel) explicitly centers maxims, intentions, and respectful agency.',
      },
    },
  },
  {
    id: 'eth-q92',
    number: 92,
    tier: 'Expert',
    subfield: SF.consequentialism,
    topic: 'Moral Uncertainty: Intertheoretic Comparison',
    sourceAnchor: 'William MacAskill, Krister Bykvist & Toby Ord, Moral Uncertainty (2020, Ch. 3–5)',
    stem: 'Why does William MacAskill’s *Maximize Expected Choiceworthiness* (MEC) face both the "Intertheoretic Value Comparison" problem and the "Fanaticism" hazard when comparing Total Utilitarianism against non-aggregative theories?',
    options: [
      'Because utilitarianism forbids assigning any numerical probabilities to empirical outcomes',
      'Because different moral theories lack a common unit of moral stakes—and an unbounded cardinal scale (e.g., astronomical future populations) with tiny credence can swamp high-credence everyday deontic duties unless normalized (e.g., via variance voting)',
      'Because MEC automatically mandates always obeying whichever theory currently has 51% credence',
      'Because Borda voting works only when every moral theory produces cardinal ratio scales',
    ],
    correctIndex: 1,
    correctExplanation:
      'If Total Utilitarianism assigns infinite or galactic astronomical stakes while Kantianism lacks cardinal ratios, naive expected value lets 0.001% credence in galactic utility dictate ignoring clear everyday duties (fanaticism). MacAskill proposes *variance normalization* for cardinal theories and *Borda rule* for ordinal ones.',
    teachingTakeaway:
      'MEC beats "My Favorite Theory" under split credences, yet demands scale-normalization to stop 1% cosmic fanaticism from hijacking action.',
    distractorAnalysis: {
      0: {
        trapName: 'Probability Swap',
        whyTempting: 'Utilitarianism uses expected value.',
        refutation: 'Utilitarianism pioneered expected-value probability; the crisis here is comparing scales *across distinct moral theories*.',
      },
      2: {
        trapName: 'My-Favorite-Theory Swap',
        whyTempting: '51% sounds decisive.',
        refutation: 'Obeying solely the modal 51% theory ("My Favorite Theory") is precisely the naive rule MEC rejects.',
      },
      3: {
        trapName: 'Borda Scale Reversal',
        whyTempting: 'Borda appears in Moral Uncertainty.',
        refutation: 'Borda voting specifically rescues *ordinal* theories (like Rossian/Kantian rankings) that *lack* cardinal ratio scales!',
      },
    },
  },
  {
    id: 'eth-q93',
    number: 93,
    tier: 'Expert',
    subfield: SF.deontology,
    topic: 'Scanlon’s Tie-Breaker vs. Otsuka',
    sourceAnchor: 'T. M. Scanlon (1998, Ch. 5); Michael Otsuka, "Scanlon and the Claims of the Many Versus the One" (Analysis, 2000)',
    stem: 'What objection does Michael Otsuka press against T. M. Scanlon’s contractualist "tie-breaker" argument for saving 5 strangers on Rock B over 1 stranger on Rock A without aggregating?',
    options: [
        'That Scanlon relies strictly on Bentham’s felicific calculus from page one',
        'That Rock A’s victim has no personal complaint against dying',
        'That Scanlon unfairly favors Rock A even when zero people stand on Rock A',
        'If in a 1-vs-1 case A’s claim would be fairly handled by a 50% lottery, adding 4 extra claimants on B shouldn’t cancel out A’s claim entirely to 0% without implicitly letting aggregated numbers defeat A’s individual fairness claim',
      ],
    correctIndex: 3,
    correctExplanation:
      'Scanlon pairs A with one victim on B (neutralizing them) and lets the extra four victims on B tip the tie. Otsuka objects that in a 1-vs-1 choice, A had an equal 50% chance; moving from 1-vs-1 to 1-vs-5 strips A of that 50% chance precisely because the *combined force* of the extra victims outweighs A—sneaking aggregation back in!',
    teachingTakeaway:
      'Otsuka’s sting: either A keeps a weighted lottery chance (`1/6` vs `5/6`), or cancelling A against B1 quietly lets extra numbers override A.',
    distractorAnalysis: {
        0: {
        trapName: 'Utilitarian Misattribution',
        whyTempting: 'Both save the 5.',
        refutation: 'Scanlon explicitly rejects utilitarian aggregation—Otsuka argues his tie-breaker fails *by Scanlon’s own non-aggregative lights*.',
      },
        1: {
        trapName: 'Complaint Denial Myth',
        whyTempting: 'Dismisses A’s claim.',
        refutation: 'Both Scanlon and Otsuka recognize A’s dying carries maximal individual complaint weight.',
      },
        2: {
        trapName: 'Vacuous Case Error',
        whyTempting: 'Numbers vary across rescue cases.',
        refutation: 'Otsuka explicitly analyzes live 1-vs-1 vs. 1-vs-5 conflict scenarios.',
      },
      },
  },
  {
    id: 'eth-q94',
    number: 94,
    tier: 'Expert',
    subfield: SF.deontology,
    topic: 'Scanlon’s Redundancy Objection',
    sourceAnchor: 'Derek Parfit, On What Matters Vol. I (2011, Ch. 9); Judith Jarvis Thomson (1990)',
    stem: 'What constitutes the "Redundancy Objection" (pressed by Judith Jarvis Thomson and Derek Parfit) against Scanlonian Contractualism?',
    options: [
        'Contractualism repeats every clause of Hobbes’s Leviathan verbatim',
        'Scanlon’s book accidentally reprints chapters on population ethics twice',
        'Reasonable rejectability implies moral obligations hold only among written contract signatories',
        'To determine whether someone can "reasonably reject" a principle permitting torture, we must *already* rely on first-order moral facts about torture’s severe wrongness/harm—making the contractualist "reasonable rejectability" apparatus explanatorily idle',
      ],
    correctIndex: 3,
    correctExplanation:
      'Thomson asks: why can’t I complain about paying $10 in tax while you *can* reasonably reject being tortured? Because torture is catastrophically worse—so the first-order harm/wronging facts do all the moral work, leaving "no one could reasonably reject" as a redundant summary!',
    teachingTakeaway:
      'Redundancy Objection: does "reasonably rejectable" *explain* why torture is wrong, or merely *record* that torture is intolerably harmful?',
    distractorAnalysis: {
        0: {
        trapName: 'Hobbesian Merger Error',
        whyTempting: 'Both are contract theories.',
        refutation: 'Scanlon explicitly breaks with Hobbesian egoistic bargaining.',
      },
        1: {
        trapName: 'Literal Editorial Fabrication',
        whyTempting: '"Redundancy" means repetition.',
        refutation: 'In meta-ethics, "redundancy" means *explanatory* idleness (epicycles), not accidental text duplication.',
      },
        2: {
        trapName: 'Literal Signature Error',
        whyTempting: 'Legal contracts need signatures.',
        refutation: 'Scanlonian contractualism evaluates hypothetical mutual justifiability, never actual signed documents.',
      },
      },
  },
  {
    id: 'eth-q95',
    number: 95,
    tier: 'Expert',
    subfield: SF.virtue,
    topic: 'Prabhākara Mīmāṃsā Duty vs. Kant',
    sourceAnchor: 'Prabhākara Miśra, Bṛhatī; Śabara’s Mīmāṃsā Sūtra Bhāṣya; Bhagavad Gītā comparisons',
    stem: 'In classical Indian Mīmāṃsā philosophy of action, why do scholars compare Prabhākara Miśra’s doctrine of *niyoga* (pure Vedic command-duty) with Kantian deontology—against Bhaṭṭa Kumārila’s instrumentalism?',
    options: [
        'Prabhākara translated Kant’s *Groundwork* into Sanskrit in the 8th century',
        'Prabhākara denied that Vedic injunctions carry any normative force whatsoever',
        'Kumārila endorsed Buddhist *anātman* and abandoned sacrificial action altogether',
        'Prabhākara held moral-ritual duty (*kārya/niyoga*) binds *solely because it is commanded as duty itself*, independent of desirable personal rewards (*phala*), whereas Kumārila linked motivation to anticipated personal good (*iṣṭasādhanatā*)',
      ],
    correctIndex: 3,
    correctExplanation:
      'Prabhākara (7th c. CE) argued Vedic mandatory injunctions (*nitya-naimittika*) bind unconditionally without relying on egoistic desire for heaven (*phala*), matching Kantian duty-for-duty’s-sake structurally—whereas Kumārila Bhaṭṭa insisted human volition always needs a goal-oriented desire for perceived personal benefit (*iṣṭasādhanatā*).',
    teachingTakeaway:
      'Prabhākara vs. Kumārila mirrors Kant vs. Hume/eudaimonism inside Indian Mīmāṃsā: bare duty (*niyoga*) vs. desire-mediated benefit (*phala*).',
    distractorAnalysis: {
        0: {
        trapName: 'Anachronistic Fabrication',
        whyTempting: 'Scholars note striking structural parallels.',
        refutation: 'Prabhākara lived over a millennium before Kant (7th century CE vs. 18th century CE).',
      },
        1: {
        trapName: 'Cārvāka Inversion',
        whyTempting: 'Contrasts Mīmāṃsā positions.',
        refutation: 'Both Prabhākara and Kumārila are hyper-orthodox Vedic injunction theorists (*vidhi*), disagreeing purely over motivational mechanism.',
      },
        2: {
        trapName: 'Buddhist Conflation',
        whyTempting: 'Kumārila engaged Dharmakīrti intensively.',
        refutation: 'Kumārila was Buddhism’s fiercest Brahmanical opponent, affirming an enduring *ātman* and Vedic *dharma*.',
      },
      },
  },
  {
    id: 'eth-q96',
    number: 96,
    tier: 'Expert',
    subfield: SF.psychology,
    topic: 'Greene vs. Berker on Dual-Process Neuroscience',
    sourceAnchor: 'Joshua Greene (2008, 2013); Selim Berker, "The Normative Insignificance of Neuroscience" (Philosophy & Public Affairs, 2009)',
    stem: 'How does Selim Berker critique Joshua Greene’s claim that fMRI evidence (showing Footbridge activates emotional brain areas while Switch engages cognitive control) debunks deontological moral intuitions?',
    options: [
        'Berker defends evolutionary debunking as validating Footbridge intuition purely via natural selection',
        'Berker argues MRI scanners cannot detect blood oxygen levels reliably in humans',
        'Berker shows Greene’s inference either commits the genetic fallacy or smuggles in a wholly *non-empirical substantive moral premise* ("emotional processing is unreliable")—leaving the empirical brain localization normatively inert on its own',
        'Berker proves Benthamite utilitarianism occurs strictly inside the cerebellum',
      ],
    correctIndex: 2,
    correctExplanation:
      'Berker dissects Greene’s syllogism: knowing *where* Footbridge vs. Switch processes fire doesn’t show Footbridge is wrong unless you already know *why* "being pushed directly as a means" is morally irrelevant—yet whether personal force or means-use is morally relevant is a *normative* question no fMRI scan can decide!',
    teachingTakeaway:
      'Brain localization ≠ normative invalidation: to call emotional heuristic "misfiring," Greene must presuppose consequentialism is already true.',
    distractorAnalysis: {
        0: {
        trapName: 'Debunking Reversal',
        whyTempting: 'Both discuss evolutionary heuristics.',
        refutation: 'Berker exposes how Greene’s appeal to evolutionary heuristics begs the question against non-consequentialist sensitivity.',
      },
        1: {
        trapName: 'Methodological Nitpick Trap',
        whyTempting: 'fMRI has spatial/statistical limits.',
        refutation: 'Berker grants Greene’s fMRI findings *for the sake of argument* and proves the normative inference still fails logically.',
      },
        3: {
        trapName: 'Neuro-Anatomical Fabrication',
        whyTempting: 'Greene contrasts amygdala/vmPFC with DLPFC.',
        refutation: 'Neither Greene nor Berker claims utilitarianism resides in the cerebellum.',
      },
      },
  },
  {
    id: 'eth-q97',
    number: 97,
    tier: 'Expert',
    subfield: SF.luck,
    topic: 'Galen Strawson’s Basic Argument',
    sourceAnchor: 'Galen Strawson, "The Impossibility of Moral Responsibility" (Philosophical Studies, 1994)',
    stem: 'Why does Galen Strawson’s "Basic Argument" conclude that *ultimate moral responsibility* (making sense of eternal heaven/hell desert) is impossible *regardless* of whether determinism or indeterminism is true?',
    options: [
        'Because you do what you do because of the way you *already are* mentally—so to be ultimately responsible for your act, you would have to have *causa sui* responsibility for how you initially became that way, triggering an impossible infinite regress',
        'Because quantum physics proves determinism holds strictly at human neural scales',
        'Because Strawson’s father P. F. Strawson refuted compatibilism in 1962',
        'Because human beings lack sensory organs capable of perceiving moral properties',
      ],
    correctIndex: 0,
    correctExplanation:
      'Galen Strawson argues: (1) How you act rationally stems from your mental makeup `M`; (2) to be *ultimately* responsible for acting, you must be ultimately responsible for `M`; (3) changing `M` via earlier choices still depends on an earlier makeup `M0`—which either arose deterministically or randomly (indeterministically), never *causa sui*.',
    teachingTakeaway:
      'No *causa sui* (self-creation) -> no ultimate desert under *either* determinism or random indeterminism!',
    distractorAnalysis: {
        1: {
        trapName: 'Determinism Premise Error',
        whyTempting: 'Hard determinists rely on physics.',
        refutation: 'Strawson explicitly makes his Basic Argument *neutral* between determinism and indeterminism (random flips give no control either!).',
      },
        2: {
        trapName: 'Father-Son Position Swap',
        whyTempting: 'Shares the famous surname Strawson.',
        refutation: 'P. F. Strawson (the father) *defended* ordinary reactive-attitude responsibility against skepticism; Galen (the son) argues for *impossibility* of ultimate responsibility!',
      },
        3: {
        trapName: 'Mackie Epistemic Swap',
        whyTempting: 'Both reach skeptical verdicts.',
        refutation: 'Mackie doubts perception of moral properties; Galen Strawson targets self-creation regress in moral responsibility.',
      },
      },
  },
  {
    id: 'eth-q98',
    number: 98,
    tier: 'Expert',
    subfield: SF.luck,
    topic: 'Rosen vs. FitzPatrick on Culpable Ignorance',
    sourceAnchor: 'Gideon Rosen (2004); William FitzPatrick, "Moral Responsibility and Normative Ignorance" (Ethics, 2008)',
    stem: 'How does William FitzPatrick reject Gideon Rosen’s skepticism about blameworthiness for moral ignorance (the demand for a clear-eyed prior *akrasia* / "benighting act")?',
    options: [
        'By claiming ancient slaveholders always read modern human-rights treaties',
        'By showing nobody ever makes factual mistakes about anything',
        'By arguing agents can be directly culpable for *vicious epistemic laziness, arrogance, and self-serving rationalization* within normal epistemic capacities without needing a prior clear-eyed moment of deliberate akratic ignorance-seeking',
        'By accepting Strawson’s objective stance toward every wrongdoer in history',
      ],
    correctIndex: 2,
    correctExplanation:
      'Rosen argues that if you act wrongly out of sincere moral ignorance, you aren’t blameworthy unless your ignorance traces back to an earlier clear-eyed *akratic* neglect ("benighting act")—making culpable ignorance rare. FitzPatrick replies that complacent arrogance and motivated refusal to inspect suffering directly manifest culpable quality of will.',
    teachingTakeaway:
      'Rosen demands a traceable clear-eyed akratic root; FitzPatrick locates culpability directly in self-serving epistemic laziness and moral arrogance.',
    distractorAnalysis: {
        0: {
        trapName: 'Historical Absurdity',
        whyTempting: 'Slaveholders are Rosen’s and Moody-Adams’s canonical test case.',
        refutation: 'FitzPatrick argues ancient masters had *available human empathy and moral criticism* right around them without modern treaties.',
      },
        1: {
        trapName: 'Infallibility Absurdity',
        whyTempting: 'Rejects ignorance excuses.',
        refutation: 'FitzPatrick recognizes legitimate non-culpable ignorance (e.g., unavoidable lack of scientific data) while rejecting cultural-complacency excuses.',
      },
        3: {
        trapName: 'Skeptical Concession Error',
        whyTempting: 'Rosen arrives near skepticism about blame.',
        refutation: 'FitzPatrick defends widespread moral blameworthiness *against* Rosen’s near-skepticism.',
      },
      },
  },
  {
    id: 'eth-q99',
    number: 99,
    tier: 'Expert',
    subfield: SF.population,
    topic: 'Arrhenius Impossibility & Sadistic Conclusion',
    sourceAnchor: 'Gustaf Arrhenius, Population Ethics; Blackorby, Bossert & Donaldson (1995)',
    stem: 'How does Critical-Level Utilitarianism avoid Parfit’s Repugnant Conclusion, and what fatal counterexample does it trigger in Gustaf Arrhenius’s impossibility matrix?',
    options: [
      'By assigning negative net value to lives above zero yet below a positive critical level *c*—which blocks Population Z from beating A, yet yields the *Sadistic Conclusion* (preferring a small number of deeply suffering lives over a large number of mildly positive lives below *c*)',
      'By counting only lives of aristocrats while ignoring working citizens',
      'By switching to Average Utilitarianism, which guarantees avoiding every paradox',
      'By denying human well-being can ever fall below zero',
    ],
    correctIndex: 0,
    correctExplanation:
      'Subtracting positive threshold `c` from each person’s utility (`∑(u_i - c)`) makes huge populations at low positive utility `0 < u < c` net negative, avoiding Repugnant Z. Yet because adding many mildly positive lives (`c - ε` below `c`) racks up huge negative sums, Critical-Level absurdly prefers adding a *few* severely tortured lives (`u < 0`) instead!',
    teachingTakeaway:
      'Set threshold `c > 0` -> mildly good lives (`0 < u < c`) count *negative* -> Sadistic Conclusion prefers 1 tortured life over millions of mildly good ones!',
    distractorAnalysis: {
      1: {
        trapName: 'Elitist Caricature',
        whyTempting: 'Sounds like favoring high utility elites.',
        refutation: 'Critical-level applies uniformly to *all* lives equally via a mathematical threshold `c`, not social class.',
      },
      2: {
        trapName: 'Average Escape Myth',
        whyTempting: 'Average also avoids Repugnant Z.',
        refutation: 'Average Utilitarianism triggers *Egyptology* and recommends adding miserable lives when average is worse.',
      },
      3: {
        trapName: 'Pollyanna Error',
        whyTempting: 'Positive well-being sits above neutral.',
        refutation: 'Critical-Level specifically relies on genuinely negative agonizing lives (`u < 0`) existing for the Sadistic comparison.',
      },
    },
  },
  {
    id: 'eth-q100',
    number: 100,
    tier: 'Expert',
    subfield: SF.population,
    topic: 'Broome: Neutrality vs. Procreative Asymmetry',
    sourceAnchor: 'John Broome, Weighing Lives (2004, Ch. 10 & Ch. 13); Jan Narveson (1978)',
    stem: 'In John Broome’s *Weighing Lives*, why does combining the widely held "Neutrality Intuition" (a range of good lives whose addition neither improves nor worsens the world) with the "Procreative Asymmetry" lead to formal contradiction?',
    options: [
      'Because Neutrality requires creating as many billion lives as physically possible',
      'By transitivity: if adding a happy life A keeps world value equal (`W+A = W`), while adding a miserable life B makes it strictly worse (`W+B < W`), then comparing `W+A` and `W+B` (same people/number!) reveals `W+A` must be strictly better than `W`—collapsing neutral range into a knife-edge zero',
      'Because Broome assumes no person ever has moral duties toward children once born',
      'Because Procreative Asymmetry asserts we have a strict duty to create *every* possible happy child',
    ],
    correctIndex: 1,
    correctExplanation:
      'Broome’s "Greedy Neutrality" proof shows: suppose any life quality in neutral interval `[0, N]` is neither better nor worse than non-existence. Take a happy life at `N` (equally good to world without it: `W+N = W`) and compare two worlds where the *same* person lives at `N` vs. `N - ε` (clearly worse: `W+(N-ε) < W+N`). By transitivity, `W+(N-ε) < W`—collapsing neutrality down to a single razor-thin point (`W` can’t be equally good to *both* `W+N` and `W+(N-ε)`)!',
    teachingTakeaway:
      'Broome’s "Equally Good" transitivity trick collapses a broad neutral zone down to zero width—threatening both Neutrality and Asymmetry.',
    distractorAnalysis: {
      0: {
        trapName: 'Total Utilitarian Swap',
        whyTempting: 'Total views favor expanding happy lives.',
        refutation: 'The Neutrality Intuition says adding happy lives is *ethically neutral* ("for making happy people, not making people happy" per Narveson).',
      },
      2: {
        trapName: 'Post-Birth Neglect Fabrication',
        whyTempting: 'Focuses on procreation.',
        refutation: 'Broome carefully restricts Neutrality strictly to *adding* lives into existence, affirming full duties toward existing children.',
      },
      3: {
        trapName: 'Asymmetry Inversion',
        whyTempting: 'Reverses Narveson/McMahan’s asymmetry.',
        refutation: 'Procreative Asymmetry holds precisely the opposite: there is a duty *not* to create miserable lives, and *no* general duty to create happy ones.',
      },
    },
  },

  // ================= SET III (Q101 - Q150): 10B, 13I, 14A, 13E =================
  // BASIC (Q101 - Q110)
  {
    id: 'eth-q101',
    number: 101,
    tier: 'Basic',
    subfield: SF.metaethics,
    topic: 'Mackie’s Argument from Relativity',
    sourceAnchor: 'J. L. Mackie, Ethics: Inventing Right and Wrong (1977, Ch. 1)',
    stem: 'Alongside the Argument from Queerness, how does J. L. Mackie’s "Argument from Relativity" support his moral Error Theory?',
    options: [
        'Moral disagreements can always be resolved quickly by surveying dictionary definitions',
        'Deep, persistent moral disagreement across cultures and historical epochs is far better explained as different ways of life rather than varying perceptions of objective mind-independent moral truths',
        'Scientific cultures never disagree about physics, whereas moralists disagree about every fact',
        'Cultural relativism proves every culture’s moral code is simultaneously objectively true',
      ],
    correctIndex: 1,
    correctExplanation:
      'Mackie uses *inference to the best explanation*: unlike scientific disagreements (which stem from differing empirical assumptions or instrumentation), radical moral disagreements across cultures (e.g., monogamy vs. polygamy, honor vs. humility) reflect diverging social practices rather than distorted perceptions of objective "prescriptive" facts.',
    teachingTakeaway:
      'Mackie’s Relativity ≠ Relativism: Mackie argues cultural divergence is best explained by *invented social practices* (making objective claims false), not relative truth.',
    distractorAnalysis: {
        0: {
        trapName: 'Analytic Dictionary Myth',
        whyTempting: 'R. M. Hare emphasizes conceptual logic.',
        refutation: 'Mackie emphasizes stubborn substantive disagreement surviving full factual agreement.',
      },
        2: {
        trapName: 'Naive Science Contrast',
        whyTempting: 'Contrasts physics consensus with ethics.',
        refutation: 'Mackie explicitly acknowledges scientific disputes exist—his claim is about *divergent explanatory roots* (observation vs. ways of life).',
      },
        3: {
        trapName: 'Normative Relativism Swap',
        whyTempting: 'Both cite cultural variation.',
        refutation: 'Mackie rejects cultural relativism as a semantic analysis of moral claims—he holds moral talk asserts objective truth, and fails.',
      },
      },
  },
  {
    id: 'eth-q102',
    number: 102,
    tier: 'Basic',
    subfield: SF.metaethics,
    topic: 'Moore’s Theological Naturalistic Fallacy',
    sourceAnchor: 'G. E. Moore, Principia Ethica (1903, §§10–14 & Ch. 4)',
    stem: 'Why does G. E. Moore classify defining "good" as "commanded by God" under the *Naturalistic Fallacy* alongside "pleasant" or "evolutionarily evolved"?',
    options: [
      'Because Moore believes God’s properties are wholly empirical biological traits',
      'Because Moore uses "naturalistic fallacy" broadly for identifying the simple, indefinable property "good" with *any* other property—whether empirical/natural or supernatural/metaphysical',
      'Because Moore denies that believers are sincere when using religious language',
      'Because the Open Question test applies exclusively to theological predicates',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Principia Ethica Ch. 4 ("Metaphysical Ethics"), Moore shows that substituting a supersensible property ("willed by God," "realizing the Absolute Spirit") for "good" commits the exact same definitional mistake as substituting pleasure: "Is what God wills good?" remains an open question.',
    teachingTakeaway:
      'Moore’s "Naturalistic Fallacy" includes *supernatural/metaphysical* reductions too—any attempt to define simple "good" via another concept.',
    distractorAnalysis: {
      0: {
        trapName: 'Wordplay Literalism',
        whyTempting: 'Assumes "naturalistic" means strictly physical nature.',
        refutation: 'Moore explicitly names metaphysical and theological ethics as species of the naturalistic fallacy.',
      },
      2: {
        trapName: 'Positivist Projection',
        whyTempting: 'Ayer dismissed theological talk as meaningless.',
        refutation: 'Moore never held logical positivist verifiability; he tested conceptual identity via the Open Question.',
      },
      3: {
        trapName: 'Scope Restriction Error',
        whyTempting: 'Mentions theological predicates.',
        refutation: 'Moore applied the Open Question first to Benthamite pleasure and Spencerian evolution before extending it to metaphysics.',
      },
    },
  },
  {
    id: 'eth-q103',
    number: 103,
    tier: 'Basic',
    subfield: SF.consequentialism,
    topic: 'Mill’s Harm Principle vs. Utilitarianism',
    sourceAnchor: 'J. S. Mill, Utilitarianism (1861) & On Liberty (1859, Ch. 1)',
    stem: 'In John Stuart Mill’s broader moral philosophy, how does the "Harm Principle" of *On Liberty* cohere with his foundational utilitarianism?',
    options: [
      'Mill defends individual liberty as an absolute natural right overriding all aggregate well-being',
      'Mill grounds liberty itself in "utility in the largest sense, grounded on the permanent interests of man as a progressive being"—arguing coercion over self-regarding acts reduces long-term happiness and individuality',
      'Mill abandons utilitarianism completely between 1859 and 1861',
      'Mill endorses paternalistic coercion whenever an adult makes an imprudent dietary choice',
    ],
    correctIndex: 1,
    correctExplanation:
      'In On Liberty Ch. 1, Mill explicitly refuses "abstract right, as a thing independent of utility," grounding free thought, speech, and experiments in living in the long-run utility of autonomous human self-development and truth discovery.',
    teachingTakeaway:
      'Mill’s Harm Principle isn’t anti-utilitarian Lockean natural rights—it is *indirect utility* rooted in humanity as a progressive being.',
    distractorAnalysis: {
      0: {
        trapName: 'Lockean Misattribution',
        whyTempting: 'On Liberty defends fierce protections against the majority.',
        refutation: 'Mill expressly disclaims "abstract right independent of utility" in Ch. 1 of *On Liberty*.',
      },
      2: {
        trapName: 'Chronological Split Myth',
        whyTempting: 'Notices tonal differences between the two short classics.',
        refutation: 'Mill wrote *On Liberty* (1859) and *Utilitarianism* (1861) in the same period as complementary pieces.',
      },
      3: {
        trapName: 'Paternalist Reversal',
        whyTempting: 'Coercion can protect health.',
        refutation: 'Mill explicitly rejects paternalistic coercion ("his own good, either physical or moral, is not a sufficient warrant").',
      },
    },
  },
  {
    id: 'eth-q104',
    number: 104,
    tier: 'Basic',
    subfield: SF.deontology,
    topic: 'Kant: Autonomy vs. Heteronomy',
    sourceAnchor: 'Immanuel Kant, Groundwork II (Ak. 4:440–444)',
    stem: 'Why does Kant classify obeying moral rules strictly to gain eternal heavenly bliss—or out of natural compassionate sympathy—as *heteronomy* rather than *autonomy*?',
    options: [
        'Because Kant forbids believers from hoping for divine justice altogether',
        'Because compassionate feeling is inherently malicious according to Kant',
        'Because autonomy means inventing arbitrary private rules with no universal validity',
        'Because in both cases the will is governed by an external incentive or empirical inclination rather than legislating the universal moral law solely out of pure practical reason itself',
      ],
    correctIndex: 3,
    correctExplanation:
      'Autonomy means the rational will is the author of the universal law it obeys. Whenever the determining ground of the will is fear of punishment, desire for reward (even divine), or non-rational impulse, the will submits heteronomously to an external object/desire.',
    teachingTakeaway:
      'Heteronomy includes *every* external driver—even fear of hell or sweet sympathy—whenever it replaces self-legislated universal law as your motive.',
    distractorAnalysis: {
        0: {
        trapName: 'Anti-Theism Misreading',
        whyTempting: 'Kant excludes theological reward from duty’s motive.',
        refutation: 'In the Second Critique, Kant treats God and immortality as practical postulates for the Highest Good—just never as the *egoistic incentive* of duty.',
      },
        1: {
        trapName: 'Schiller Caricature',
        whyTempting: 'Kant says sympathetic action lacks *moral worth* when done purely from inclination.',
        refutation: 'Kant calls cultivated sympathy an indirect duty and "beautiful/amiable," merely denying it substitutes for duty’s unconditional ground.',
      },
        2: {
        trapName: 'Existentialist Subjectivism',
        whyTempting: 'Modern English uses "autonomy" for personal lifestyle freedom.',
        refutation: 'Kantian autonomy (*auto-nomos*) strictly means rational *self-legislation of universal law*, never arbitrary license.',
      },
      },
  },
  {
    id: 'eth-q105',
    number: 105,
    tier: 'Basic',
    subfield: SF.deontology,
    topic: 'Kant’s Murderer at the Door',
    sourceAnchor: 'Immanuel Kant, "On a Supposed Right to Lie from Philanthropy" (1797, Ak. 8:425–430)',
    stem: 'In Kant’s notorious 1797 essay responding to Benjamin Constant, why does Kant argue you still lack a right to lie to an inquiring murderer asking where your innocent friend is hiding?',
    options: [
        'Because silence or pushing the murderer away is also strictly forbidden by Kant',
        'Because lying makes you an accomplice to undermining the universal credibility of declarations—violating strict juridical duty (*Recht*) even when motivated by benevolence',
        'Because Kant thinks the murderer actually deserves to murder your friend',
        'Because Kant allows lying whenever doing so maximizes happiness',
      ],
    correctIndex: 1,
    correctExplanation:
      'Kant argues truthfulness in formal declarations is an unconditional duty of right (*Recht*) because lying undermines the source of all rightful contracts/statements—and if you lie and your friend unexpectedly slipped out the back door right into the killer’s arms, your lie makes you legally accountable for the unforeseen outcome.',
    teachingTakeaway:
      'Kant’s 1797 rigorism forbids lying even to the Murderer at the Door (though you aren’t forced to answer—remaining silent or resisting isn’t lying!).',
    distractorAnalysis: {
        0: {
        trapName: 'Silence Ban Fabrication',
        whyTempting: 'Assumes the only options are "lie" or "betray."',
        refutation: 'Kant explicitly notes refusing to answer or forcibly shutting the door avoids lying without betraying your friend.',
      },
        2: {
        trapName: 'Malice Attribution',
        whyTempting: 'The conclusion feels horrifying.',
        refutation: 'Kant obviously abhors murder and stresses you may physically protect your friend or refuse to speak; he strictly forbids *lying*.',
      },
        3: {
        trapName: 'Utilitarian Swap',
        whyTempting: 'Benjamin Constant defended a duty-to-tell-truth-only-to-those-with-a-right.',
        refutation: 'That describes Constant’s view—Kant wrote the essay explicitly to reject consequentialist/conditional exceptions.',
      },
      },
  },
  {
    id: 'eth-q106',
    number: 106,
    tier: 'Basic',
    subfield: SF.virtue,
    topic: 'Aristotle on Character Friendship',
    sourceAnchor: 'Aristotle, Nicomachean Ethics VIII.3–4 (1156a6–1157b5)',
    stem: 'In *Nicomachean Ethics* Book VIII, what distinguishes complete *character friendship* (*philia teleia*) from friendships of utility and pleasure?',
    options: [
        'Character friendship occurs instantaneously between strangers upon first meeting',
        'Utility and pleasure friendships are incidental and dissolve once benefit or amusement fades, whereas character friendship wishes the friend’s good *for the friend’s own sake* grounded in mutual virtue',
        'Character friendship is formed purely for political voting blocs',
        'Aristotle ranks business partnerships above lifelong virtuous friendship',
      ],
    correctIndex: 1,
    correctExplanation:
      'Aristotle divides *philia* into three forms: utility (mutual benefit, typical of elderly/merchants), pleasure (mutual enjoyment, typical of youth), and complete character friendship between good persons who love each other’s virtue intrinsically ("another self")—requiring shared life and time.',
    teachingTakeaway:
      'Utility & Pleasure friendships track what you *get*; Complete Character Friendship wills the friend’s flourishing *for her own sake*.',
    distractorAnalysis: {
        0: {
        trapName: 'Instantaneous Bond Myth',
        whyTempting: 'Goodwill (*eunoia*) can happen at first sight.',
        refutation: 'Aristotle specifies complete friendship cannot happen quickly—it requires "consuming the proverbial bushel of salt together."',
      },
        2: {
        trapName: 'Civic Utility Reduction',
        whyTempting: 'Aristotle analyzes civic friendship (*homonoia*) too.',
        refutation: 'Political utility partnership is an inferior, non-complete species compared with intrinsic virtue friendship.',
      },
        3: {
        trapName: 'Priority Inversion',
        whyTempting: 'Modern economics prioritizes contracts.',
        refutation: 'Aristotle explicitly declares virtue friendship primary and calls utility friendships friendships only by analogy.',
      },
      },
  },
  {
    id: 'eth-q107',
    number: 107,
    tier: 'Basic',
    subfield: SF.virtue,
    topic: 'Confucian Ren, Li & Shu',
    sourceAnchor: 'Confucius, Analects 4.15, 12.1–2, 15.24',
    stem: 'In the *Analects*, how does Confucius summarize the "single thread" uniting his ethical way (*dao*) through *zhong* (conscientiousness) and *shu* (sympathetic reciprocity)?',
    options: [
        'Strict mathematical equality between strangers and one’s own parents in every resource',
        'Maximal accumulation of legal punishments and military treaties',
        '"Do not impose upon others what you yourself do not desire" (sympathetic analogical consideration grounded in inner devotion to *ren*)',
        'Complete monastic withdrawal from family obligations and ancestral rites',
      ],
    correctIndex: 2,
    correctExplanation:
      'In Analects 4.15, Zengzi explains Confucius’s one thread as *zhong* (wholehearted conscientiousness) and *shu* (putting oneself in another’s place—formulated in 15.24 as "Do not impose on others what you do not desire yourself"), cultivating *ren* through *li*.',
    teachingTakeaway:
      'Confucius’s Silver Rule (*shu*) pairs empathetic reversal ("put yourself in their shoes") with wholehearted integrity (*zhong*) inside ritual roles (*li*).',
    distractorAnalysis: {
        0: {
        trapName: 'Mohist Projection',
        whyTempting: 'Reciprocity sounds impartial.',
        refutation: 'Mohist *jian ai* demands equal treatment without family grading; Confucianism grounds *ren* in filial priority (*xiao*) radiating outward.',
      },
        1: {
        trapName: 'Legalist Swap',
        whyTempting: 'Han Feizi advocated penal *fa*.',
        refutation: 'Analects 2.3 explicitly rejects ruling primarily by penal threats in favor of virtue and ritual.',
      },
        3: {
        trapName: 'Ascetic / Hermit Error',
        whyTempting: 'Daoist recluses sometimes mocked Confucian politics.',
        refutation: 'Analects 18.6 explicitly rebukes recluses who abandon human social responsibility ("cannot flock with birds and beasts").',
      },
      },
  },
  {
    id: 'eth-q108',
    number: 108,
    tier: 'Basic',
    subfield: SF.psychology,
    topic: 'Socratic Denial of Akrasia',
    sourceAnchor: 'Plato, Protagoras 352b–358d',
    stem: 'In Plato’s *Protagoras*, how does Socrates explain what ordinary people call "being overcome by pleasure" (*akrasia*)?',
    options: [
        'God implants temporary weakness of will to test human faith',
        'A non-rational animal appetite physically hijacks the soul against clear current knowledge',
        'It is actually a cognitive *error of measurement*: near pleasures look falsely larger than distant greater goods, so nobody ever acts against what they *currently* judge best overall',
        'Humans possess three independent soul parts that permanently overthrow reason in every action',
      ],
    correctIndex: 2,
    correctExplanation:
      'In the *Protagoras*, Socrates argues knowledge cannot be dragged around like a slave; apparent weakness of will stems from a "perspectival optical illusion" misweighing immediate pleasure against future pain—so virtue requires the *art of measurement* (*metrētikē technē*).',
    teachingTakeaway:
      'Protagoras Socrates = radical intellectualism: no one willingly picks the worse; "akrasia" is simply a failure to measure distant costs accurately.',
    distractorAnalysis: {
        0: {
        trapName: 'Theological Fabrication',
        whyTempting: 'Medieval thinkers link akrasia to sin.',
        refutation: 'Socrates’s *Protagoras* explanation is strictly cognitive/measurement-based, without divine testing.',
      },
        1: {
        trapName: 'Republic / Aristotle Swap',
        whyTempting: 'Plato’s *Republic IV* (Leontius!) and Aristotle’s *NE VII* accept psychic conflict.',
        refutation: 'Socrates in *Protagoras* specifically *denies* that passion drags genuine current knowledge around!',
      },
        3: {
        trapName: 'Republic IV Anachronism',
        whyTempting: 'Both are Platonic dialogues.',
        refutation: 'The tripartite soul (reason, spirit, appetite) appears in *Republic IV*—precisely modifying *Protagoras*’s strict unitary intellectualism.',
      },
      },
  },
  {
    id: 'eth-q109',
    number: 109,
    tier: 'Basic',
    subfield: SF.luck,
    topic: 'Nagel’s Four Types of Moral Luck',
    sourceAnchor: 'Thomas Nagel, "Moral Luck" in Mortal Questions (1979)',
    stem: 'Two military officers hold identical cowardly ambitions: Officer X is stationed safely in peacetime headquarters and stays blameless, while Officer Y is ordered to the front and commits cowardly desertion. Which category of Thomas Nagel’s moral luck does this illustrate?',
    options: [
      'Resultant moral luck',
      'Circumstantial moral luck',
      'Constitutive moral luck',
      'Epistemic luck',
    ],
    correctIndex: 1,
    correctExplanation:
      'Nagel defines *circumstantial luck* as luck in the moral tests and situations one happens to confront (e.g., living in peaceful 1920s Munich vs. Nazi Germany, or peacetime vs. frontline command). Resultant luck concerns outcomes of actions already performed; constitutive luck concerns innate temperament.',
    teachingTakeaway:
      '4 Nagel Lucks: Constitutive (who you are) -> Causal (what shaped you) -> Circumstantial (which crisis hits you) -> Resultant (how your act turns out).',
    distractorAnalysis: {
      0: {
        trapName: 'Resultant Swap',
        whyTempting: 'One commits a crime, one doesn’t.',
        refutation: 'Resultant luck tracks different *outcomes* of identical attempts (drunk drivers hitting lamppost vs. child); here Officer X never faced the combat test.',
      },
      2: {
        trapName: 'Constitutive Swap',
        whyTempting: 'Both have cowardly traits.',
        refutation: 'The scenario stipulates they share *identical* constitutive cowardice, differing purely in external stationing circumstances.',
      },
      3: {
        trapName: 'Epistemology Drift',
        whyTempting: 'Knowledge luck is famous in epistemology.',
        refutation: 'Epistemic luck (veritic/environmental) is Gettier theory, not one of Nagel’s four moral luck categories.',
      },
    },
  },
  {
    id: 'eth-q110',
    number: 110,
    tier: 'Basic',
    subfield: SF.population,
    topic: 'Korsgaard’s Fellow Creatures on Animals',
    sourceAnchor: 'Christine Korsgaard, Fellow Creatures: Our Obligations to the Other Animals (2018)',
    stem: 'How does Christine Korsgaard’s *Fellow Creatures* overturn Immanuel Kant’s own position on duties toward non-human animals?',
    options: [
        'She adopts Benthamite utilitarianism and abandons Kant’s Formula of Humanity entirely',
        'She claims animals possess full legislative moral agency capable of voting in the Kingdom of Ends',
        'She agrees with Kant that animals are mere property things lacking direct moral claims',
        'She argues Kantian ethics supports *direct* duties to animals as ends-in-themselves (creatures with a tethered natural good), rejecting Kant’s claim that cruelty to animals is merely an *indirect* duty to protect human sympathy',
      ],
    correctIndex: 3,
    correctExplanation:
      'Kant held we only have duties *regarding* animals (indirect duties not to brutalize our own sympathy toward humans). Korsgaard argues our own rational self-legislation recognizes that valuing ourselves *as living sentient ends* logically requires valuing all creatures who pursue their own functional good (*tethered good*).',
    teachingTakeaway:
      'Kant: indirect duty (cruelty hardens humans). Korsgaard: *direct* Kantian duty to animals as fellow passive citizens with a natural good!',
    distractorAnalysis: {
        0: {
        trapName: 'Utilitarian Swap',
        whyTempting: 'Both Singer and Korsgaard defend animals.',
        refutation: 'Korsgaard fiercely critiques utilitarianism and mounts an explicitly *Kantian* constructivist defense of animals.',
      },
        1: {
        trapName: 'Moral-Agent Overattribution',
        whyTempting: 'Calls animals ends-in-themselves.',
        refutation: 'Korsgaard cleanly distinguishes passive moral *patients* (animals possessing a final natural good) from autonomous moral *legislators*.',
      },
        2: {
        trapName: 'Orthodox Kantian Trap',
        whyTempting: 'Accurate summary of historical Kant (Metaphysics of Morals §17).',
        refutation: 'The question specifically asks how Korsgaard *overturns* historical Kant’s indirect-duty doctrine.',
      },
      },
  },

  // INTERMEDIATE (Q111 - Q123)
  {
    id: 'eth-q111',
    number: 111,
    tier: 'Intermediate',
    subfield: SF.metaethics,
    topic: 'Firth’s Ideal Observer Theory',
    sourceAnchor: 'Roderick Firth, "Ethical Absolutism and the Ideal Observer" (Philosophy and Phenomenological Research, 1952)',
    stem: 'How does Roderick Firth’s "Ideal Observer" analysis improve upon simple speaker relativism while staying within an attitude-based naturalistic/relational framework?',
    options: [
        'It denies omniscience and consistency have any relevance to moral judgment',
        'It adopts non-cognitivism, denying "X is right" has truth conditions',
        'It equates "X is right" with what an omniscient, omnipercipient, disinterested, dispassionate, and consistent observer *would* approve—making moral claims objective across speakers and correcting bias/ignorance',
        'It asserts that whatever a majority of voters currently endorses is infallible',
      ],
    correctIndex: 2,
    correctExplanation:
      'Firth defines moral predicates dispositional-analytically via an idealized spectator free of factual ignorance, partial passion, and inconsistency—allowing two actual people to genuinely disagree over what such an ideal observer would approve.',
    teachingTakeaway:
      'Ideal Observer = cognitivist dispositional realism fixing moral truth via an omniscient, wholly impartial, consistent spectator.',
    distractorAnalysis: {
        0: {
        trapName: 'Criteria Inversion',
        whyTempting: 'Opposes idealization.',
        refutation: 'Omniscience, omnipercipience, disinterestedness, dispassionateness, and consistency are literally Firth’s five defining traits!',
      },
        1: {
        trapName: 'Expressivist Swap',
        whyTempting: 'Uses emotional approval responses.',
        refutation: 'Firth’s analysis is strictly *cognitivist* ("X is good" is true iff an Ideal Observer approves X), unlike Ayer’s non-cognitivism.',
      },
        3: {
        trapName: 'Majoritarian Relativism',
        whyTempting: 'Appeals to observers.',
        refutation: 'An Ideal Observer can condemn an entire biased society that lacks omnipercipience or impartiality.',
      },
      },
  },
  {
    id: 'eth-q112',
    number: 112,
    tier: 'Intermediate',
    subfield: SF.metaethics,
    topic: 'Cornell Realism & Homeostatic Property Clusters',
    sourceAnchor: 'Richard Boyd, "How to Be a Moral Realist" (1988)',
    stem: 'In Richard Boyd’s Cornell Moral Realism, why does he model moral goodness as a *homeostatic property cluster* rather than a single simple physical property?',
    options: [
      'Because moral goodness consists in mutually reinforcing natural goods (psychological needs, cooperation, autonomy, health) stabilized in human flourishing, much like biological species concepts',
      'Because moral properties have zero causal connection to human psychology or observation',
      'Because moral terms change their reference arbitrarily whenever a single speaker wishes',
      'Because goodness is an unanalyzable Platonic Form outside space and time',
    ],
    correctIndex: 0,
    correctExplanation:
      'Drawing from philosophy of biology, Boyd characterizes moral goodness not via a single essence ("hedonic voltage"), but a cluster of naturally co-occurring human needs and cooperative mechanisms whose causal feedback maintains flourishing and regulates moral terms.',
    teachingTakeaway:
      'Boyd bridges natural science and ethics: moral goodness is a biological-style Homeostatic Property Cluster, not a single simple atom.',
    distractorAnalysis: {
      1: {
        trapName: 'Non-Naturalist Swap',
        whyTempting: 'Non-naturalists deny causal efficacy.',
        refutation: 'Cornell realists specifically defend *causal explanatory power* for moral facts against Harman.',
      },
      2: {
        trapName: 'Subjectivist Drift',
        whyTempting: 'Clusters sound vague.',
        refutation: 'Homeostatic causal regulation anchors reference rigidly across speakers regardless of individual whims.',
      },
      3: {
        trapName: 'Moorean Inversion',
        whyTempting: 'Moore called good "simple."',
        refutation: 'Boyd rejects Moore’s non-naturalism completely, offering a thoroughgoing *naturalistic* realism.',
      },
    },
  },
  {
    id: 'eth-q113',
    number: 113,
    tier: 'Intermediate',
    subfield: SF.consequentialism,
    topic: 'R. M. Hare’s Two Levels of Thinking',
    sourceAnchor: 'R. M. Hare, Moral Thinking: Its Levels, Method, and Point (1981)',
    stem: 'In R. M. Hare’s *Moral Thinking*, how do the "Archangel" (critical thinking) and the "Prole" (intuitive thinking) cooperate inside one moral agent?',
    options: [
      'Everyday decisions rely on deep, emotionally internalized prima facie principles (Prole level) to curb bias and time pressure, while rare conflicts or rule-design invoke fully informed preference-utilitarian reflection (Archangel level)',
      'Critical thinking forbids having any stable moral instincts or feelings',
      'The Prole level calculates Act Utilitarianism minute by minute while the Archangel blindly obeys etiquette',
      'Hare argues only clergy or elite philosophers should practice intuitive principles',
    ],
    correctIndex: 0,
    correctExplanation:
      'Combining Universal Prescriptivism with Act Utilitarianism, Hare shows humans cannot calculate impartial utility under urgency and self-deception; thus critical reflection *justifies cultivating* sturdy intuitive rules/virtues for normal life, reserving critical overrides for severe conflicts.',
    teachingTakeaway:
      'Hare’s Two-Level Utilitarianism: live like a principled Prole day-to-day, reserve Archangel calculation for deep dilemmas and rule calibration.',
    distractorAnalysis: {
      1: {
        trapName: 'Robot Utilitarian Caricature',
        whyTempting: 'Early critics painted utilitarians as cold calculators.',
        refutation: 'Hare stresses deeply ingrained moral compunction (feeling bad at breaking intuitive rules) is *essential* for good human agency.',
      },
      2: {
        trapName: 'Role Inversion',
        whyTempting: 'Mixes up the names.',
        refutation: 'The *Archangel* represents idealized omniscient critical calculation; the *Prole* represents intuitive rule-following.',
      },
      3: {
        trapName: 'Esoteric Sidgwick Conflation',
        whyTempting: 'Sidgwick famously floated "esoteric morality" where an elite governs differently from the masses.',
        refutation: 'Hare explicitly locates *both* levels inside *every* ordinary moral agent, not across social castes!',
      },
    },
  },
  {
    id: 'eth-q114',
    number: 114,
    tier: 'Intermediate',
    subfield: SF.consequentialism,
    topic: 'Rachels’s Active vs. Passive Euthanasia Symmetry',
    sourceAnchor: 'James Rachels, "Active and Passive Euthanasia" (NEJM, 1975)',
    stem: 'Why does James Rachels compare Smith (who drowns his six-year-old cousin in a bathtub for an inheritance) with Jones (who watches his cousin slip, hit his head, and intentionally lets him drown for the same inheritance)?',
    options: [
        'To endorse utilitarian organ harvesting in hospitals',
        'To argue parents lack any positive duties toward children',
        'To prove passive letting die is always morally *worse* than active killing',
        'To demonstrate that the bare distinction between killing (*doing*) and letting die (*allowing*) carries no intrinsic moral difference once motive, effort, and certainty of outcome are held equal',
      ],
    correctIndex: 3,
    correctExplanation:
      'Rachels’s Bare Difference Argument holds all variables constant except active drowning vs. passive watching: both Smith and Jones look equally atrocious, proving *how* an act produces death (active vs. passive) doesn’t automatically dictate moral difference—often making quick active euthanasia kinder than slow passive starvation.',
    teachingTakeaway:
      'Rachels’s Smith/Jones symmetry tests *bare* killing vs. letting die—later critiques (Foot, Nesbitt) ask if motive-equivalence hides structural rights asymmetries.',
    distractorAnalysis: {
        0: {
        trapName: 'Organ Transplant Drift',
        whyTempting: 'Both appear in bioethics.',
        refutation: 'Rachels addresses voluntary/medical euthanasia where the patient is already terminally ill, never involuntary organ harvesting.',
      },
        1: {
        trapName: 'Duty Denial Error',
        whyTempting: 'Jones fails to rescue.',
        refutation: 'Jones’s guilt in Rachels’s case precisely *confirms* he held a strict duty to save the drowning boy!',
      },
        2: {
        trapName: 'Reversal Trap',
        whyTempting: 'Rachels argues prolonged passive dying can cause worse pain in medicine.',
        refutation: 'In the Smith/Jones comparison, Rachels explicitly concludes *both* acts are equally reprehensible, not passive worse.',
      },
      },
  },
  {
    id: 'eth-q115',
    number: 115,
    tier: 'Intermediate',
    subfield: SF.consequentialism,
    topic: 'Sidgwick’s Esoteric Morality',
    sourceAnchor: 'Henry Sidgwick, The Methods of Ethics (7th ed., 1907, Book IV, Ch. 5)',
    stem: 'What controversial thesis does Henry Sidgwick call "esoteric morality" (dubbed "Government House Utilitarianism" by Bernard Williams)?',
    options: [
        'Only acts performed in complete darkness have moral worth',
        'Every citizen must publicly publish all private calculations daily',
        'Utilitarians may find it utility-maximizing for the general public to believe strict deontological rules—while enlightened utilitarian leaders discreetly permit selective exceptions without advertising them',
        'Moral rules must be inscribed exclusively in secret Sanskrit manuscripts',
      ],
    correctIndex: 2,
    correctExplanation:
      'In Book IV.5, Sidgwick concedes that because ordinary agents miscalculate under bias, it might maximize utility if common-sense deontic rules remain strictly held by the public while utilitarian exceptions remain *esoteric*—raising deep publicity-condition objections from Rawls and Williams.',
    teachingTakeaway:
      'Esoteric morality trades transparency for utility—provoking Rawls’s Publicity Principle ("principles of justice must be publicly defensible to all").',
    distractorAnalysis: {
        0: {
        trapName: 'Invisibility Pun',
        whyTempting: 'Echoes Ring of Gyges.',
        refutation: 'Esoteric morality addresses social *publicity* of moral codes, not hidden physical actions.',
      },
        1: {
        trapName: 'Rawlsian Inversion',
        whyTempting: 'Publicity is the standard alternative.',
        refutation: 'Publicity is *Rawls’s* requirement that Sidgwick’s esoteric utilitarianism famously violates!',
      },
        3: {
        trapName: 'Mysticism Literalism',
        whyTempting: '"Esoteric" suggests occult manuscripts.',
        refutation: 'Sidgwick uses "esoteric" strictly for non-publicized elite exceptions inside utilitarian rule design.',
      },
      },
  },
  {
    id: 'eth-q116',
    number: 116,
    tier: 'Intermediate',
    subfield: SF.deontology,
    topic: 'Hegel’s Empty Formalism Objection',
    sourceAnchor: 'G. W. F. Hegel, Elements of the Philosophy of Right (1820, §135)',
    stem: 'What does Hegel mean by charging Kant’s Formula of Universal Law with "empty formalism" in §135 of the *Philosophy of Right*?',
    options: [
        'That Hegel prefers Benthamite hedonic calculation to institutional ethics',
        'That pure non-contradiction alone cannot condemn stealing or failing to return a deposit unless one *already presupposes* the concrete historical institution of private property (*Sittlichkeit*)',
        'That Kant never wrote out logical formulas clearly in German prose',
        'That Kantian ethics rejects all universal laws in favor of particularism',
      ],
    correctIndex: 1,
    correctExplanation:
      'Hegel argues "everyone stealing" yields a contradiction *only* if we independently assume property ought to exist: a world with zero private property contains no formal logical contradiction! Hence universalizability only generates duties once embedded in concrete ethical life (*Sittlichkeit*).',
    teachingTakeaway:
      'Hegel §135: non-contradiction is an empty mill until *Sittlichkeit* (concrete social institutions like property and family) pours grain into it.',
    distractorAnalysis: {
        0: {
        trapName: 'Utilitarian Swap',
        whyTempting: 'Both critique Kant.',
        refutation: 'Hegel thoroughly rejects Benthamite hedonism in favor of historical freedom embodied in institutions (*Sittlichkeit*).',
      },
        2: {
        trapName: 'Stylistic Caricature',
        whyTempting: 'Kant’s prose is famously dense.',
        refutation: 'Hegel’s objection is deeply structural (syntactic consistency vs. institutional content), never literary style.',
      },
        3: {
        trapName: 'Anti-Universalism Error',
        whyTempting: 'Critiques Kant’s formula.',
        refutation: 'Kant explicitly anchors ethics in universal law; Hegel argues *abstract* universality cannot derive concrete duties alone.',
      },
      },
  },
  {
    id: 'eth-q117',
    number: 117,
    tier: 'Intermediate',
    subfield: SF.deontology,
    topic: 'Gilligan vs. Kohlberg on Care',
    sourceAnchor: 'Carol Gilligan, In a Different Voice (1982); Lawrence Kohlberg (1981)',
    stem: 'How did Carol Gilligan reinterpret Lawrence Kohlberg’s "Heinz Dilemma" findings (asking whether Heinz should steal an unaffordable drug to save his dying wife)?',
    options: [
      'She argued women are incapable of understanding abstract legal rights',
      'She argued Kohlberg’s stage-scoring mistook a mature relational "ethic of care" (focusing on preserving human relationships, communication, and vulnerability) for lower-stage moral reasoning simply because it did not frame the dilemma purely as abstract competing rights',
      'She proved Heinz should always obey the druggist’s property rights unconditionally',
      'She replaced all empirical moral psychology with Benthamite hedonic calculus',
    ],
    correctIndex: 1,
    correctExplanation:
      'Where "Jake" framed Heinz cleanly as life-right trumping property-right (scoring Kohlberg Stage 4–5), "Amy" asked whether Heinz and the druggist could talk or consider what happens to the wife if Heinz goes to prison—showing a mature contextual Care perspective misclassified as Stage 3.',
    teachingTakeaway:
      'Gilligan’s "Different Voice" exposed how Kohlberg’s justice-only rubric penalized relational, dependency-attuned reasoning.',
    distractorAnalysis: {
      0: {
        trapName: 'Essentialist Inversion',
        whyTempting: 'Critics sometimes accused Gilligan of gender stereotyping.',
        refutation: 'Gilligan explicitly argues *both* care and justice voices are accessible to all humans, challenging Kohlberg’s narrow scoring scale.',
      },
      2: {
        trapName: 'Property-Absolutist Error',
        whyTempting: 'Mentions the druggist’s rights.',
        refutation: 'Amy’s care voice prioritized preserving the wife’s life and ongoing care *alongside* mending social trust.',
      },
      3: {
        trapName: 'Utilitarian Reduction',
        whyTempting: 'Saves a life vs. druggist’s money.',
        refutation: 'Care Ethics emphasizes non-interchangeable interpersonal responsiveness, resisting impersonal utility tallying.',
      },
    },
  },
  {
    id: 'eth-q118',
    number: 118,
    tier: 'Intermediate',
    subfield: SF.virtue,
    topic: 'Zagzebski’s Exemplarist Moral Theory',
    sourceAnchor: 'Linda Zagzebski, Exemplarist Moral Theory (2017)',
    stem: 'How does Linda Zagzebski adapt Kripke-Putnam "direct reference" semantics (like "water is whatever is identical in nature to *this* liquid") to construct her Exemplarist Moral Theory?',
    options: [
        'By reducing moral admiration to evolutionary disgust instincts',
        'By claiming no living or historical human being has ever exhibited admirable traits',
        'By defining "virtuous person" descriptively from a priori Kantian axioms first',
        'By anchoring basic moral concepts ("virtue," "good life," "right act") directly to concrete moral exemplars (heroes, sages, saints) identified through reflective admiration rather than prior abstract definitions',
      ],
    correctIndex: 3,
    correctExplanation:
      'Just as humans picked out gold or water ostensively ("stuff like *that*") long before discovering atomic number 79 or H2O, Zagzebski grounds moral theory ostensively in exemplars grasped via *admiration* checked by conscientious reflection—allowing cross-cultural narratives to refine theory.',
    teachingTakeaway:
      'Exemplarism = Kripke-Putnam ostensive reference applied to ethics: point to admired sages/heroes first, then investigate their unifying traits.',
    distractorAnalysis: {
        0: {
        trapName: 'Debunking Reduction',
        whyTempting: 'Mentions emotion (admiration).',
        refutation: 'Zagzebski treats admiration, when disciplined by reflection, as an epistemically reliable moral emotion, not blind instinct.',
      },
        1: {
        trapName: 'Stoic Sage Perfectionism',
        whyTempting: 'Orthodox Stoics said the Sage is rarer than a phoenix.',
        refutation: 'Zagzebski includes accessible historical and everyday exemplars (e.g., Jean Vanier, Leopold Socha, Confucius) as genuine anchors.',
      },
        2: {
        trapName: 'Descriptivist Reversal',
        whyTempting: 'Traditional ethics defines concepts first, then identifies instances.',
        refutation: 'Zagzebski explicitly inverts that order, treating direct ostensive reference via admiration as *conceptually prior* to abstract definitions.',
      },
      },
  },
  {
    id: 'eth-q119',
    number: 119,
    tier: 'Intermediate',
    subfield: SF.virtue,
    topic: 'Jain Ahiṃsā & Pramāda',
    sourceAnchor: 'Tattvārtha Sūtra 7.13; Ācārāṅga Sūtra 1.4',
    stem: 'In Jain moral philosophy (*Tattvārtha Sūtra* 7.13), why does the definition of *hiṃsā* (violence) highlight *pramāda* (heedlessness/carelessness) alongside active malice?',
    options: [
        'Because *ahiṃsā* protects only human beings while excluding plants and insects',
        'Because severing life-forces (*prāṇa*) through careless, passion-clouded inattention binds karmic harm even without overt hatred—demanding meticulous mindfulness across *manas*, *vacana*, and *kāya* (thought, speech, body)',
        'Because Jainism forbids taking any physical action whatsoever, including speaking or breathing',
        'Because accidental tripping carries strictly greater karmic guilt than premeditated murder',
      ],
    correctIndex: 1,
    correctExplanation:
      'Umāsvāti’s *Tattvārtha Sūtra* 7.13 defines *hiṃsā* as severing vitalities (*prāṇa-vyaparopaṇa*) driven by *pramatta-yoga* (passionate/heedless activity). Hence cultivating vigilance (*apramāda*) in thought, word, and bodily movement is central to practicing *ahiṃsā* without self-destruction.',
    teachingTakeaway:
      'Jain *ahiṃsā* links ethics directly to epistemic mindfulness (*apramāda*): negligence born of passion (*kaṣāya*) counts as *hiṃsā*, not just open hatred.',
    distractorAnalysis: {
        0: {
        trapName: 'Anthropocentric Error',
        whyTempting: 'Applies Western anthropocentrism.',
        refutation: 'Jainism famously extends moral considerability across all five classes of sensed *jīvas*, down to single-sensed micro-organisms.',
      },
        2: {
        trapName: 'Quietist Caricature',
        whyTempting: 'Ascetic Jain practices are famously strict.',
        refutation: 'Jainism distinguishes rigorous *mahāvrata* (monastic vows) from practical lay *aṇuvrata* (small vows permitting daily life and self-defense).',
      },
        3: {
        trapName: 'Weight Inversion',
        whyTempting: 'Highlights carelessness.',
        refutation: 'Intentional violence fueled by fierce passions (*saṅkalpī hiṃsā*) carries vastly heavier karmic weight than unavoidable survival acts (*ārambhajā*).',
      },
      },
  },
  {
    id: 'eth-q120',
    number: 120,
    tier: 'Intermediate',
    subfield: SF.virtue,
    topic: 'African Ubuntu Ethics (Metz)',
    sourceAnchor: 'Thaddeus Metz, "Toward an African Moral Theory" (Journal of Political Philosophy, 2007)',
    stem: 'In Thaddeus Metz’s influential philosophical reconstruction of sub-Saharan *Ubuntu* ethics ("a person is a person through other persons"), what two relational capacities anchor moral rightness and dignity?',
    options: [
      'Solitary intellectual contemplation and minimal state non-interference',
      'Shared communal *identity* ("we"-thinking and coordinated participation) paired with *solidarity* (sympathetic aid for others’ good)—rendering harmony the fundamental moral good',
      'Absolute obedience to colonial statutory law regardless of community harm',
      'Pure utilitarian aggregation ignoring personal relationships',
    ],
    correctIndex: 1,
    correctExplanation:
      'Drawing from Mogobe Ramose and Desmond Tutu, Metz distills *Ubuntu*’s supreme moral principle: an action is right insofar as it prizes friendly relational *harmony*—defined jointly by *identity* (identifying as part of a shared "we") and *solidarity* (acting with goodwill for others’ welfare)—and wrong insofar as it promotes discord and ill-will.',
    teachingTakeaway:
      'Metz’s Ubuntu formula: Moral Harmony = Identity ("we-ness") + Solidarity (goodwill)—grounding dignity in our *capacity for communion*.',
    distractorAnalysis: {
      0: {
        trapName: 'Western Individualism Projection',
        whyTempting: 'Libertarian and contemplative models stress atomistic autonomy.',
        refutation: '*Ubuntu* explicitly challenges atomistic individualism by treating relational communion as constitutive of moral personhood.',
      },
      2: {
        trapName: 'Authoritarian Conformism Myth',
        whyTempting: 'Critics worry communitarianism suppresses dissent.',
        refutation: 'Metz emphasizes harmony excludes coercive subjugation—true solidarity demands respecting another’s flourishing and consent.',
      },
      3: {
        trapName: 'Impersonal Utility Swap',
        whyTempting: 'Solidarity promotes well-being.',
        refutation: 'Unlike utilitarianism, *Ubuntu* gives intrinsic weight to relational identity and reconciliation, not bare hedonic totals.',
      },
    },
  },
  {
    id: 'eth-q121',
    number: 121,
    tier: 'Intermediate',
    subfield: SF.psychology,
    topic: 'Aristotle’s Syllogistic Akrasia',
    sourceAnchor: 'Aristotle, Nicomachean Ethics VII.3 (1147a24–b19)',
    stem: 'How does Aristotle explain the akratic person’s error in *Nicomachean Ethics* VII.3 without reducing it to Socratic ignorance of the universal moral rule?',
    options: [
      'The akratic person knows the universal premise ("Excess sweets are harmful"), yet appetite clouds or prevents *active use* of the particular minor premise ("This pastry is an excess sweet"), activating an opposing appetite syllogism ("Sweet things are pleasant; this is sweet")',
      'The akratic person has forgotten every general ethical principle since childhood',
      'Appetite creates an entirely new rational universal rule claiming excess sweets cure disease',
      'Aristotle denies akrasia exists and agrees completely with Plato’s *Protagoras*',
    ],
    correctIndex: 0,
    correctExplanation:
      'Aristotle compares the akratic agent to a sleeper or drunk reciting Empedocles’s verses: she possesses the universal rule dispositionally, yet passion disables live perception of the concrete *particular* ("this here is forbidden"), letting the competing appetite syllogism produce the action.',
    teachingTakeaway:
      'In NE VII.3, the universal premise ("don’t overindulge") stays intact while appetite hijacks the particular premise ("eat *this* sweet!").',
    distractorAnalysis: {
      1: {
        trapName: 'Total Amnesia Error',
        whyTempting: 'Simplifies ignorance.',
        refutation: 'Aristotle stresses the akratic still *has* the universal knowledge—just unactualized on the particular token.',
      },
      2: {
        trapName: 'Akolasia Swap',
        whyTempting: 'Vice involves corrupted principles.',
        refutation: 'Endorsing a false universal rule ("always chase maximal bodily pleasure") defines the *akolastos* (intemperate person), not the conflicted *akratēs*.',
      },
      3: {
        trapName: 'Socratic Conflation',
        whyTempting: 'Aristotle concedes Socrates was partly right about the *particular* knowledge failing.',
        refutation: 'Aristotle expressly says Socrates’s outright denial conflicts violently with plain experience (*ta phainomena*).',
      },
    },
  },
  {
    id: 'eth-q122',
    number: 122,
    tier: 'Intermediate',
    subfield: SF.luck,
    topic: 'Strawson: Excuses vs. Exemptions',
    sourceAnchor: 'P. F. Strawson, "Freedom and Resentment" (1962, §IV)',
    stem: 'In P. F. Strawson’s "Freedom and Resentment," what separates a Type-1 plea (*excuse*) from a Type-2 plea (*exemption*)?',
    options: [
        'An excuse invokes physical determinism, whereas an exemption invokes libertarian free will',
        'Excuses apply only to legal felonies, whereas exemptions apply only to manners',
        'Both permanently exclude the person from human moral community',
        'An excuse denies ill will in a specific episode ("I slipped," "he didn’t know") while keeping the person as a normal moral partner, whereas an exemption (infancy, severe psychosis) signals general incapacity for participant relationships, inviting the *objective attitude*',
      ],
    correctIndex: 3,
    correctExplanation:
      'Strawson carefully splits pleas that disarm resentment: Type 1 ("he was pushed," "he hadn’t realized") confirm normal agency lacked malice in *that* act; Type 2 ("she’s only a toddler" or "under psychotic delusion") suspend ordinary interpersonal address via the detached therapeutic/protective *objective stance*.',
    teachingTakeaway:
      'Excuse = "Good partner, accidental bump"; Exemption = "Not currently a participant partner -> step into the objective stance."',
    distractorAnalysis: {
        0: {
        trapName: 'Metaphysical Determinism Error',
        whyTempting: 'Determinism often gets invoked as an excuse.',
        refutation: 'Strawson argues general determinism matches *neither* Type 1 nor Type 2—we cannot adopt the objective stance toward all humanity forever.',
      },
        1: {
        trapName: 'Institutional Split Fabrication',
        whyTempting: 'Courts distinguish legal excuses.',
        refutation: 'Strawson explicitly analyzes everyday informal moral psychology (resentment, gratitude, hurt feelings), not statutory law.',
      },
        2: {
        trapName: 'Over-Exclusion Error',
        whyTempting: 'Exemptions suspend participant attitudes.',
        refutation: 'Type 1 excuses keep the person *squarely inside* ordinary participant moral fellowship.',
      },
      },
  },
  {
    id: 'eth-q123',
    number: 123,
    tier: 'Intermediate',
    subfield: SF.population,
    topic: 'Ramsey Discounting Equation',
    sourceAnchor: 'Frank Ramsey (1928); John Broome, Climate Matters (2012); Derek Parfit (1984, Appendix F)',
    stem: 'In climate ethics and intergenerational welfare economics (`r = δ + ηg`), why do Frank Ramsey, Derek Parfit, and John Broome distinguish `δ` (pure time preference) from `ηg` (growth discounting)?',
    options: [
      'Rejecting `δ > 0` refuses to treat future people’s suffering as intrinsically less important simply because of calendar date, whereas `ηg` reflects declining marginal value of money *conditional* on future generations being materially wealthier (`g > 0`)',
      'Because `δ` measures volcanic eruptions while `ηg` measures sea-level temperature',
      'Because Parfit insists rich future generations must always receive larger charitable transfers than poor present people',
      'Because growth discounting proves climate change will never lower future living standards',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Ramsey’s formula `r = δ + ηg`, `δ` discounts pure utility/well-being solely for being later in time (which Ramsey called "ethically indefensible"). Meanwhile `ηg` legitimately discounts *commodities/dollars* if economic growth `g` makes descendants much richer—though catastrophic climate damage could make `g` negative!',
    teachingTakeaway:
      'Pure time bias (`δ > 0`) = calendar prejudice against future humans; Growth discounting (`ηg`) = an extra dollar helps a billionaire less than a pauper.',
    distractorAnalysis: {
      1: {
        trapName: 'Physical Variable Fabrication',
        whyTempting: 'Uses climate-modeling letters.',
        refutation: 'Ramsey’s equation is pure normative welfare economics (`δ` = pure rate of time preference, `η` = elasticity of marginal utility, `g` = consumption growth rate).',
      },
      2: {
        trapName: 'Distribution Inversion',
        whyTempting: 'Talks about wealth across generations.',
        refutation: 'If `g > 0` (future people are wealthier), `ηg` prioritizes the *poorer present* over rich future luxuries—the exact opposite!',
      },
      3: {
        trapName: 'Panglossian Assumption',
        whyTempting: 'Economists often assume positive `g`.',
        refutation: 'Broome and Stern emphasize if climate catastrophe collapses growth (`g < 0`), the commodity discount rate can actually turn *negative*!',
      },
    },
  },

  // ADVANCED (Q124 - Q137)
  {
    id: 'eth-q124',
    number: 124,
    tier: 'Advanced',
    subfield: SF.metaethics,
    topic: 'Väyrynen on Thick Terms & Pragmatics',
    sourceAnchor: 'Pekka Väyrynen, The Lewd, the Rude and the Nasty (2013)',
    stem: 'How does Pekka Väyrynen challenge Bernard Williams’s and John McDowell’s claim that thick ethical concepts (like *lewd*, *cruel*, *chaste*) semantically entail evaluation?',
    options: [
        'He proves thick ethical terms contain zero descriptive content whatsoever',
        'He shows thick terms occur solely in poetry and never in moral philosophy',
        'He claims "good" is actually thicker than "courageous"',
        'He argues evaluation in thick terms is *pragmatically conveyed* (like a presupposition or conversational implicature) rather than embedded in literal semantic truth-conditions—explaining why outsiders can reject the evaluation ("I don’t think premarital dancing is *lewd*, or rather *lewdness* is a silly standard")',
      ],
    correctIndex: 3,
    correctExplanation:
      'Against Semantic Inherence views, Väyrynen uses linguistic projection tests (questions, conditionals, negations): if I ask "Was Madonna’s show lewd?", the disapproval isn’t necessarily asserted cleanly in the semantic content—suggesting a *Pragmatic View* compatible with a cleaner fact-value distinction.',
    teachingTakeaway:
      'Semantic Inherence (Williams/McDowell) = evaluation sits inside literal meaning; Pragmatic View (Väyrynen) = evaluation travels as projective background presupposition.',
    distractorAnalysis: {
        0: {
        trapName: 'Thin-Concept Confusion',
        whyTempting: 'Reverses thick vs. thin.',
        refutation: 'Väyrynen expressly *retains* the descriptive truth-conditions of thick concepts while relocating evaluation to pragmatics.',
      },
        1: {
        trapName: 'Literary Dismissal',
        whyTempting: 'Mentions expressive language.',
        refutation: 'Väyrynen analyzes everyday evaluative adjectives across moral, aesthetic, and legal discourse.',
      },
        2: {
        trapName: 'Thick-Thin Inversion',
        whyTempting: 'Confuses the terms.',
        refutation: '"Good" and "right" are the paradigmatic *thin* terms; *courageous* and *cruel* are *thick*.',
      },
      },
  },
  {
    id: 'eth-q125',
    number: 125,
    tier: 'Advanced',
    subfield: SF.metaethics,
    topic: 'Searle’s Institutional Is-to-Ought',
    sourceAnchor: 'John R. Searle, "How to Derive \'Ought\' from \'Is\'" (Philosophical Review, 1964)',
    stem: 'How did John Searle famously attempt to derive a genuine normative "ought" from factual "is" premises in 1964, and how do Humeans critique his derivation?',
    options: [
      'Searle moved from "Jones uttered \'I hereby promise to pay Smith $5\'" through institutional constitutive rules to "Jones ought to pay Smith $5"—which Humeans argue succeeds only via an implicit evaluative endorsement of the *institution of promising* itself',
      'Searle deduced "ought" strictly from quantum mechanics using modal necessity',
      'Searle agreed with Ayer that "I promise" expresses only an emotional cheer',
      'Searle proved moral obligations apply exclusively to bank clerks',
    ],
    correctIndex: 0,
    correctExplanation:
      'Searle invoked *institutional facts* (unlike brute physical facts): uttering "I promise" under normal conditions places one under an obligation by the constitutive rules of promising. Critics (Hare, Mackie) respond that *external* to endorsing the social institution, "Jones has an institutional obligation" yields only an *inverted-commas* ought, not an unconditional moral ought.',
    teachingTakeaway:
      'Searle bridges "is -> ought" *inside* an institution (like chess or promising); Humeans reply you still need an "ought" to step inside the institution!',
    distractorAnalysis: {
      1: {
        trapName: 'Physics Deduction Myth',
        whyTempting: 'Mentions deriving ought from brute facts.',
        refutation: 'Searle specifically invented *institutional facts* (speech acts, money, marriage) against brute physicalism.',
      },
      2: {
        trapName: 'Emotivist Conflation',
        whyTempting: 'Both analyze speech acts.',
        refutation: 'Searle treats promising as generating objective institutional facts, rejecting Ayer’s emotivist reduction.',
      },
      3: {
        trapName: 'Literal Example Trap',
        whyTempting: 'Searle’s famous example uses paying Smith $5.',
        refutation: 'The $5 promise is merely an illustration for any constitutive speech-act rule.',
      },
    },
  },
  {
    id: 'eth-q126',
    number: 126,
    tier: 'Advanced',
    subfield: SF.consequentialism,
    topic: 'Quinn’s Direct vs. Indirect Agency',
    sourceAnchor: 'Warren Quinn, "Actions, Intentions, and Consequences: The Doctrine of Double Effect" (Philosophy & Public Affairs, 1989)',
    stem: 'How does Warren Quinn reformulate the Doctrine of Double Effect to fix Philippa Foot’s Closeness Problem in cases like *Craniotomy* or *Guinea Pig*?',
    options: [
        'He declares all medical emergencies governed strictly by Act Utilitarianism',
        'He insists intentions never affect moral permissibility',
        'He permits crushing an innocent victim as long as the surgeon feels sincere sorrow',
        'He replaces mental wishfulness with the distinction between *direct harmful agency* (where the victim’s involvement is deliberately co-opted as part of the agent’s causal plan/means) and *indirect harmful agency* (where harm is an unintended side effect of an action involving the victim only incidentally)',
      ],
    correctIndex: 3,
    correctExplanation:
      'To defeat sophistical redescription ("I didn’t intend his death, only flattening his head!"), Quinn grounds DDE in respect for persons: *direct opportunistic or eliminative agency* treats the victim’s body/presence as an intentional causal target in the plan, giving victims a special veto against involuntary co-optation.',
    teachingTakeaway:
      'Quinn moves DDE from private mental wishes ("hope he survives") to *whether the victim’s involvement is intentionally drafted into your plan*.',
    distractorAnalysis: {
        0: {
        trapName: 'Utilitarian Collapse',
        whyTempting: 'Revises classic DDE.',
        refutation: 'Quinn provides a strongly *Kantian/deontological* defense of DDE constraints against consequentialism.',
      },
        1: {
        trapName: 'Scanlon Swap',
        whyTempting: 'T. M. Scanlon (2008) later argued intentions don’t determine first-order permissibility.',
        refutation: 'Quinn (1989) expressly defends the moral relevance of intentional agency structure!',
      },
        2: {
        trapName: 'Affective Loophole Error',
        whyTempting: 'Confusion over regret vs. intent.',
        refutation: 'Quinn’s test explicitly bars feeling sad while still using the victim’s body as an intentional target.',
      },
      },
  },
  {
    id: 'eth-q127',
    number: 127,
    tier: 'Advanced',
    subfield: SF.consequentialism,
    topic: 'Scanlon on Intention & Permissibility',
    sourceAnchor: 'T. M. Scanlon, Moral Dimensions: Permissibility, Meaning, Blame (2008, Ch. 1–2)',
    stem: 'In *Moral Dimensions*, how does T. M. Scanlon challenge traditional Doctrine of Double Effect accounts regarding a Terror Bomber vs. a Strategic Bomber?',
    options: [
        'He claims Strategic Bomber and Terror Bomber are morally indistinguishable in every respect',
        'He adopts Aquinas’s 13th-century mental-intent criterion verbatim',
        'He insists *first-order permissibility* depends objectively on whether dropping the bomb causes impermissible collateral casualties—not on the pilot’s inner *intention*—while inner intention alters the act’s second-order *meaning* and moral fault',
        'He endorses terror bombing civilians whenever a pilot has compassionate intentions',
      ],
    correctIndex: 2,
    correctExplanation:
      'Scanlon uses his "Doctor Giving Lethal Dose" test: if an action saving five patients with one lethal side effect is objectively permissible when done cleanly, it doesn’t magically flip to *impermissible* because a hateful doctor privately hopes the victim dies! Intentions bear on *meaning/blame*, whereas permissibility tracks objective justificatory paths.',
    teachingTakeaway:
      'Scanlon’s split: Permissibility = objective justification of what you do; Meaning/Blame = the reasons/intentions for which you do it.',
    distractorAnalysis: {
        0: {
        trapName: 'Collapse Misreading',
        whyTempting: 'Denies intention flips permissibility.',
        refutation: 'Scanlon explicitly preserves a stark *moral* difference in character, meaning, and blame between the two pilots.',
      },
        1: {
        trapName: 'Orthodox DDE Attribution',
        whyTempting: 'Both discuss Terror vs. Strategic Bomber.',
        refutation: 'Scanlon wrote Ch. 1 of *Moral Dimensions* explicitly to *reject* traditional intention-based DDE permissibility.',
      },
        3: {
        trapName: 'Permissive Inversion',
        whyTempting: 'Questions DDE’s intent criterion.',
        refutation: 'Scanlon condemns *both* targeting civilians *and* reckless bombing—he explains the wrongness via objective rights/avoidability, not private wishes.',
      },
      },
  },
  {
    id: 'eth-q128',
    number: 128,
    tier: 'Advanced',
    subfield: SF.deontology,
    topic: 'McKeever & Ridge vs. Particularism',
    sourceAnchor: 'Sean McKeever & Michael Ridge, Principled Ethics: Generalism as a Regulative Ideal (2006)',
    stem: 'How do Sean McKeever and Michael Ridge defend Moral Generalism against Jonathan Dancy’s claim that Reasons Holism destroys moral principles?',
    options: [
      'By denying context ever alters whether a feature counts as a moral reason',
      'By showing *holism of reasons* is wholly compatible with *hedged, defeasible moral principles* (explicitly listing standard disablers/enablers) and arguing particularism struggles to explain moral learning and modal supervenience',
      'By asserting only Benthamite pleasure ever functions as a reason',
      'By conceding moral judgments are pure non-cognitive cheers',
    ],
    correctIndex: 1,
    correctExplanation:
      'McKeever & Ridge distinguish *atomism* (which they concede fails!) from *generalism*: even if "pleasure" flips valence when sadistic, a hedged principle ("unless sadistic/unjust, pleasure counts in favor") preserves real general guidance without atomistic rigidity.',
    teachingTakeaway:
      'Holism refutes naive *atomism*, NOT sophisticated *hedged generalism*—you can write principled rules containing explicit disablers!',
    distractorAnalysis: {
      0: {
        trapName: 'Atomistic Strawman',
        whyTempting: 'Conflates generalism with atomism.',
        refutation: 'McKeever & Ridge explicitly *accept* Dancy’s holism of reasons while showing generalism survives it.',
      },
      2: {
        trapName: 'Hedonist Reduction',
        whyTempting: 'One simple rule avoids nuance.',
        refutation: 'They defend pluralistic *hedged principles* spanning promises, harm, fairness, and pleasure.',
      },
      3: {
        trapName: 'Expressivist Swap',
        whyTempting: 'Non-cognitivism also debates supervenience.',
        refutation: 'McKeever & Ridge mount an internal cognitivist/normative defense of general principles.',
      },
    },
  },
  {
    id: 'eth-q129',
    number: 129,
    tier: 'Advanced',
    subfield: SF.deontology,
    topic: 'Kamm’s Principle of Irrelevant Goods',
    sourceAnchor: 'Frances Kamm, Morality, Mortality Vol. I (1993, Ch. 5–6)',
    stem: 'In rescue triage cases, what does Frances Kamm’s "Principle of Irrelevant Goods/Utilities" assert when choosing between saving Life A alone versus saving Life B *plus* curing a bystander’s sore throat?',
    options: [
        'You ought to cure the sore throat and let both A and B die',
        'Numbers never count even when choosing between saving 1 life and 1,000 lives',
        'Curing the bystander’s sore throat breaks the tie decisively so you must save B automatically without a coin flip',
        'The bystander’s minor sore throat is morally *irrelevant* compared to each victim’s life-and-death stake—so A should NOT lose her equal 50% lottery chance simply because B comes bundled with a trivial minor benefit',
      ],
    correctIndex: 3,
    correctExplanation:
      'Kamm challenges pure maximizing aggregation: if A and B each stand to lose their entire lives, letting a minor trivial utility (sore throat, broken flower vase) strip A of her equal 50% rescue lottery treats A’s life disrespectfully; trivial utilities are excluded as "irrelevant goods" when weighed against life-stakes!',
    teachingTakeaway:
      'Kamm’s Principle of Irrelevant Goods: a minor headache shouldn’t tip a 1-life vs. 1-life lottery—though 1 life vs. 5 lives *does* aggregate relevant equivalents!',
    distractorAnalysis: {
        0: {
        trapName: 'Absurd Aggregation Error',
        whyTempting: 'Mocking utilitarianism.',
        refutation: 'Only millions of sore throats in an extreme spectrum worry anyone; one sore throat never beats two lives.',
      },
        1: {
        trapName: 'Taurek Conflation',
        whyTempting: 'Both Kamm and Taurek resist simplistic summing.',
        refutation: 'Unlike Taurek (who refuses to save 5 over 1), Kamm defends saving 5 over 1 via *relevant equivalent aggregation* while blocking *irrelevant* trivial utilities.',
      },
        2: {
        trapName: 'Lexical Tie-Breaker Inversion',
        whyTempting: 'Intuitively "saving a life + curing a throat" sounds strictly better.',
        refutation: 'Kamm specifically argues *against* letting trivial tie-breakers strip an equal life-claimant of her 50% lottery chance.',
      },
      },
  },
  {
    id: 'eth-q130',
    number: 130,
    tier: 'Advanced',
    subfield: SF.virtue,
    topic: 'Christian Miller’s Mixed Traits Reply',
    sourceAnchor: 'Christian B. Miller, Moral Character: An Empirical Theory (2013) & The Character Gap (2018)',
    stem: 'Responding to John Doris’s situationism, what empirical alternative to both "no traits exist" and "most people have full Aristotelian virtues" does Christian Miller propose?',
    options: [
        'Virtue ethics must discard character completely in favor of Act Utilitarianism',
        'Human adults predominantly possess *Mixed Traits*—empirically real, cross-situationally stable clusters combining positive helping tendencies with self-serving, mood-, and conformity-sensitive dispositions',
        'Social psychology proves human traits change completely at random every ten seconds',
        'All human beings are born Stoic sages unless corrupted by formal schooling',
      ],
    correctIndex: 1,
    correctExplanation:
      'Miller synthesizes decades of empirical social psychology to show Doris went too far in reducing traits to tiny fragmented local slivers, while classic virtue optimism overestimated ordinary goodness: most humans possess stable *Mixed Traits* (neither pure virtue nor pure vice), leaving a real "Character Gap" moral education must bridge.',
    teachingTakeaway:
      'Doris = fragmented local slivers; Traditional optimism = widespread global virtues; Christian Miller = real yet morally *Mixed Traits*.',
    distractorAnalysis: {
        0: {
        trapName: 'Consequentialist Surrender',
        whyTempting: 'Harman urged dropping virtue theory.',
        refutation: 'Miller develops Mixed-Trait empiricism specifically to *revitalize* realistic character cultivation in virtue ethics.',
      },
        2: {
        trapName: 'Radical Situationism Swap',
        whyTempting: 'Doris doubts global consistency.',
        refutation: 'Miller specifically argues empirical longitudinal data *confirm* stable personality clusters—just ethically mixed ones.',
      },
        3: {
        trapName: 'Rousseauvian Perfection Myth',
        whyTempting: 'Echoes Mengzi/Rousseau.',
        refutation: 'Miller documents pervasive mixed flaws (conformity, dishonesty under low detection) across normal adults.',
      },
      },
  },
  {
    id: 'eth-q131',
    number: 131,
    tier: 'Advanced',
    subfield: SF.virtue,
    topic: 'Plato’s Gorgias: Socratic Eudaimonism',
    sourceAnchor: 'Plato, Gorgias 469b–508e',
    stem: 'In Plato’s *Gorgias*, why does Socrates insist against Polus and Callicles that *doing* injustice is strictly worse for one’s own soul than *suffering* injustice—and that escaping just punishment makes a tyrant *more* miserable?',
    options: [
        'Because injustice is a psychic disease corrupting internal rational harmony (*kosmos/taxis* of the soul), so evading corrective punishment leaves the soul permanently diseased while suffering injustice leaves one’s own character uncorrupted',
        'Because Socrates believes victims secretly rule cities behind the scenes',
        'Because suffering torture produces greater physical hedonic pleasure than eating',
        'Because tyrannical power maximizes bodily appetites and pleasure',
      ],
    correctIndex: 0,
    correctExplanation:
      'Against Callicles’s thesis that natural justice is the superior strong indulging boundless appetites (the leaky jar!), Socrates defends psychic order: bodily harms merely damage external life, whereas committing injustice destroys internal harmony (*dikaiosynē* as soul health), and punishment acts as medicine curing psychic disease.',
    teachingTakeaway:
      'Gorgias health analogy: committing injustice infects your own soul’s order; escaping punishment is refusing surgery on a lethal tumor.',
    distractorAnalysis: {
        1: {
        trapName: 'Conspiracy Fabrication',
        whyTempting: 'Mentions power reversals.',
        refutation: 'Socrates’s proof centers strictly on internal *psychic* well-being, not hidden political dominance.',
      },
        2: {
        trapName: 'Hedonist Misreading',
        whyTempting: 'Socrates challenges pleasure in *Gorgias*.',
        refutation: 'Socrates explicitly refutes identifying the good with pleasant sensation—separating psychic health from bodily pain/pleasure.',
      },
        3: {
        trapName: 'Callicles Position Swap',
        whyTempting: 'Callicles delivers this speech brilliantly in *Gorgias*.',
        refutation: 'That is *Callicles’s* hedonistic pleonexia that Socrates dismantles with the leaky-jars and scratching-itch analogies.',
      },
      },
  },
  {
    id: 'eth-q132',
    number: 132,
    tier: 'Advanced',
    subfield: SF.psychology,
    topic: 'Davidson’s Partitioned Mind & Irrationality',
    sourceAnchor: 'Donald Davidson, "Paradoxes of Irrationality" (1982) & "Deception and Division" (1985)',
    stem: 'Why does Donald Davidson supplement his 1970 conditional-judgment theory of *akrasia* with a "partitioned mind" model in "Paradoxes of Irrationality" (1982)?',
    options: [
        'To retract his belief-desire causalism in favor of Cartesian dualism',
        'To explain how a desire can *causally* trigger an action or irrational belief *without* functioning as a rational reason inside one unified logical workspace—splitting the mind into semi-autonomous boundary-separated territories',
        'To embrace Freudian unconscious sexual instincts literally as evolutionary genetics',
        'To argue that two completely separate biological brains inhabit every human skull',
      ],
    correctIndex: 1,
    correctExplanation:
      'In pure logical space, holding "X is better all things considered" while acting against X violates the Principle of Continence ("perform the act judged best on total evidence"). Davidson posits semi-autonomous mental compartments so desire *causes* an unconditioned verdict or self-deception across a boundary without needing a logical bridge between them.',
    teachingTakeaway:
      'Mental partitioning lets desire cause irrational choice *across* sub-personal boundaries—avoiding either "pure stupidity" or "two literal homunculi."',
    distractorAnalysis: {
        0: {
        trapName: 'Cartesian Swap',
        whyTempting: 'Mind-body terms overlap.',
        refutation: 'Davidson remains a staunch *Anomalous Monist* (physicalist token identity), never Cartesian dualist.',
      },
        2: {
        trapName: 'Genetic Determinism Error',
        whyTempting: 'Davidson cites Freud’s structural insight.',
        refutation: 'Davidson adopts Freud’s *functional partitioning* metaphor conceptually without adopting instinctual drive-biology.',
      },
        3: {
        trapName: 'Split-Brain Literalism',
        whyTempting: 'Neuroscience discusses corpus callosum splits.',
        refutation: 'Davidson models *functional cognitive partitioning* in ordinary neurotypical humans, not surgical hemispherectomy.',
      },
      },
  },
  {
    id: 'eth-q133',
    number: 133,
    tier: 'Advanced',
    subfield: SF.psychology,
    topic: 'McDowell vs. Williams on External Reasons',
    sourceAnchor: 'John McDowell, "Might There Be External Reasons?" (1995); Bernard Williams (1979)',
    stem: 'How does John McDowell respond to Bernard Williams’s argument that an agent lacks an "external reason" whenever no sound deliberative route leads from her current motivational set *S* to φ-ing?',
    options: [
        'McDowell proves even psychopaths always already carry compassionate desires inside *S*',
        'McDowell denies false factual beliefs ever modify someone’s subjective motivational set',
        'McDowell argues Williams wrongly assumes rational deliberation can only work like *Humean calculation* from pre-existing desires—whereas coming to appreciate a moral truth (ethical upbringing / conversion) can itself rationally *generate* new motivations in *S*',
        'McDowell grants Williams is right and embraces full non-cognitivism',
      ],
    correctIndex: 2,
    correctExplanation:
      'Williams claimed external reason statements either bluff or rely on a preexisting hook in *S*. McDowell diagnoses Williams’s hidden premise: assuming all rational transitions from *S* must be instrumental or imaginative extensions of *existing* desires, overlooking non-Humean *conversion* via seeing moral reality rightly.',
    teachingTakeaway:
      'Williams: sound deliberation only mines existing *S*. McDowell: genuine ethical insight can *create* a new element in *S* rationally!',
    distractorAnalysis: {
        0: {
        trapName: 'Empirical Psychological Myth',
        whyTempting: 'Makes externalism look internal.',
        refutation: 'McDowell explicitly addresses agents lacking compassionate desires *prior* to ethical conversion.',
      },
        1: {
        trapName: 'Petrol-Gin Inversion',
        whyTempting: 'Williams famously cites the petrol-vs-gin case.',
        refutation: 'Both Williams and McDowell agree false factual beliefs prevent real internal reasons (no reason to drink petrol).',
      },
        3: {
        trapName: 'Anti-Realist Reversal',
        whyTempting: 'Both are towering British philosophers.',
        refutation: 'McDowell is a foremost neo-Aristotelian *moral realist*, defending external reasons against Williams’s Humeanism.',
      },
      },
  },
  {
    id: 'eth-q134',
    number: 134,
    tier: 'Advanced',
    subfield: SF.luck,
    topic: 'Widerker’s Flicker of Freedom Dilemma',
    sourceAnchor: 'David Widerker, "Libertarianism and Frankfurt’s Attack on the Principle of Alternative Possibilities" (Philosophical Review, 1995)',
    stem: 'What logical dilemma do David Widerker and Carl Ginet mount against Harry Frankfurt’s counterfactual-intervenor counterexamples to PAP (Jones shooting Smith while Black’s chip stays idle)?',
    options: [
        'Because neurosurgeons in 1969 lacked wireless brain-monitoring equipment',
        'Because Frankfurt forgot to define moral blameworthiness in his paper',
        'Because Jones was actually forced by Black’s chip to shoot Smith against his will',
        'Either Black uses an *infallible prior sign* (like a blush guaranteeing Jones shoots—which covertly assumes *determinism*, begging the question against libertarians!) OR Jones’s sign is fallible/absent, leaving an unblocked indeterministic "flicker of freedom" where Jones could still refrain before Black intervenes',
      ],
    correctIndex: 3,
    correctExplanation:
      'Widerker exposes a structural fork in Frankfurt’s Black-Jones setup: if Jones’s decision is *indeterministic*, how can Black’s chip wait to block refraining *without* acting too late (after Jones already begins deciding otherwise—a "flicker") or relying on an infallible deterministic predictor (begging the question against libertarians)?',
    teachingTakeaway:
      'Widerker Dilemma: infallible sign -> smuggles determinism in; fallible/late sign -> libertarian "flicker of freedom" escapes Black!',
    distractorAnalysis: {
        0: {
        trapName: 'Technological Literalism',
        whyTempting: 'Brain chips sound sci-fi.',
        refutation: 'Thought experiments evaluate conceptual modal sufficiency regardless of 1969 neuro-engineering.',
      },
        1: {
        trapName: 'Textual Fabrication',
        whyTempting: 'Criticizes Frankfurt’s precision.',
        refutation: 'Frankfurt’s classic 1969 article directly targets responsibility and PAP cleanly.',
      },
        2: {
        trapName: 'Actual-Sequence Misreading',
        whyTempting: 'Black has a chip.',
        refutation: 'Crucially, in *every* Frankfurt case Black’s mechanism remains *counterfactually idle*—it never fires!',
      },
      },
  },
  {
    id: 'eth-q135',
    number: 135,
    tier: 'Advanced',
    subfield: SF.luck,
    topic: 'Pereboom’s Quarantine Analogy',
    sourceAnchor: 'Derk Pereboom, Living Without Free Will (2001, Ch. 6) & Free Will, Agency, and Meaning in Life (2014)',
    stem: 'If hard incompatibilism denies that criminals ever possess *basic desert* moral blameworthiness, how does Derk Pereboom justify criminal incapacitation without endorsing unchecked utilitarian cruelty?',
    options: [
      'By appealing to *preventive quarantine*: just as we permissibly quarantine infectious carriers of deadly disease without blaming them as basically deserving punishment, society has a right to self-protection using the *least restrictive* rehabilitation and containment needed',
      'By declaring all prisons abolished immediately without any protective measures',
      'By sentencing petty shoplifters to lifelong execution for maximum general deterrence',
      'By shifting criminal justice strictly to astrological risk screening',
    ],
    correctIndex: 0,
    correctExplanation:
      'Pereboom’s Quarantine Analogy separates *retributive desert* (eliminated by hard incompatibilism) from *self-defense rights*: quarantining a contagious carrier requires NO blame, imposes NO punitive suffering beyond safety necessity, and obligates society to care for and rehabilitate detained individuals humanely.',
    teachingTakeaway:
      'Hard Incompatibilism ≠ anarchy or harsh utilitarian deterrence: Pereboom models criminal containment on humane medical *quarantine*.',
    distractorAnalysis: {
      1: {
        trapName: 'Abolitionist Caricature',
        whyTempting: 'Denying desert sounds soft on crime.',
        refutation: 'Pereboom explicitly defends robust public self-defense containment for violent offenders.',
      },
      2: {
        trapName: 'Pure Deterrence Strawman',
        whyTempting: 'Rejects retributivism.',
        refutation: 'Pereboom expressly rejects raw utilitarian deterrence that uses detainees merely as terrorizing examples (violating Kantian anti-means limits).',
      },
      3: {
        trapName: 'Pseudoscience Fabrication',
        whyTempting: 'Mentions predictive risk.',
        refutation: 'Pereboom grounds preventive incapacitation strictly in demonstrated dangerous conduct parallel to infectious diagnosis.',
      },
    },
  },
  {
    id: 'eth-q136',
    number: 136,
    tier: 'Advanced',
    subfield: SF.population,
    topic: 'Harman & Shiffrin on Non-Comparative Harm',
    sourceAnchor: 'Elizabeth Harman (2004, 2009); Seana Shiffrin, "Wrongful Life, Procreative Responsibility, and the Significance of Harm" (1999)',
    stem: 'How do Seana Shiffrin and Elizabeth Harman try to rescue *person-affecting* wrongdoing inside Non-Identity cases (even when the resulting child’s overall life is worth living)?',
    options: [
        'By appealing strictly to Benthamite total aggregate happiness across planets',
        'By denying genetic conditions ever involve pain or disability',
        'By replacing *counterfactual-comparative* harm ("made worse off than you’d otherwise be") with *non-comparative / threshold harm*—arguing causing a person to exist in an impaired/suffering state inflicts a genuine harm even if their overall life beats non-existence',
        'By agreeing with David Boonin that Non-Identity cases are completely harmless and permissible',
      ],
    correctIndex: 2,
    correctExplanation:
      'Against Parfit’s dilemma ("wouldn’t have existed otherwise, so not harmed"), Harman argues an act harms someone whenever it causes them to be in a *bad state* (pain, limb loss) regardless of comparison to non-existence; Shiffrin adds asymmetrical consent worries—you cannot impose unconsented burdens just to bestow pure non-rescued benefits.',
    teachingTakeaway:
      'Non-comparative harm breaks Parfit’s person-affecting bind: breaking someone’s leg harms them *even if* their overall life remains worth living!',
    distractorAnalysis: {
        0: {
        trapName: 'Impersonal Total Swap',
        whyTempting: 'Parfit favors impersonal/wide principles.',
        refutation: 'Harman and Shiffrin seek a *person-affecting* victim-harm explanation rather than pure impersonal utility totals.',
      },
        1: {
        trapName: 'Absurd Denial',
        whyTempting: 'Life overall is worth living.',
        refutation: 'Both acknowledge the life is worth living overall while insisting specific burdens inflicted remain real harms.',
      },
        3: {
        trapName: 'Boonin Conflation',
        whyTempting: 'David Boonin defends the Implausible Conclusion.',
        refutation: 'Harman and Shiffrin write specifically to *vindicate* the intuition that Non-Identity choices wrong the resulting child!',
      },
      },
  },
  {
    id: 'eth-q137',
    number: 137,
    tier: 'Advanced',
    subfield: SF.population,
    topic: 'Gardiner’s Perfect Moral Storm',
    sourceAnchor: 'Stephen M. Gardiner, A Perfect Moral Storm: The Ethical Tragedy of Climate Change (2011)',
    stem: 'Which three converging structural storms define Stephen Gardiner’s "Perfect Moral Storm" explaining severe collective inaction on climate change—and what fourth threat amplifies them?',
    options: [
      'The Global Storm (spatial dispersion/tragedy of the commons), the Intergenerational Storm (incentive to buck-pass costs onto unborn generations), and the Theoretical Storm (inadequate ethical/population tools like Non-Identity)—compounded by *moral corruption* (self-serving rationalizations)',
      'Meteorological hurricanes, volcanic eruptions, and tectonic shifts',
      'Market monopolies, inflation, and stock volatility',
      'Lack of solar panels, wind turbines, and nuclear physics equations',
    ],
    correctIndex: 0,
    correctExplanation:
      'Gardiner analyzes climate change as a uniquely lethal convergence of three asymmetries: *Global* (emitters shift burdens globally), *Intergenerational* (the present holds total power over voiceless future cohorts, encouraging "tyranny of the contemporary"), and *Theoretical* (Non-Identity, uncertainty)—inviting *moral corruption* disguising selfishness as lofty prudence.',
    teachingTakeaway:
      'Gardiner’s 3 Storms + 1: Global dispersion + Intergenerational buck-passing + Theoretical gaps -> fertile soil for *moral corruption*.',
    distractorAnalysis: {
      1: {
        trapName: 'Meteorological Literalism',
        whyTempting: 'Uses the word "storm."',
        refutation: 'Gardiner’s "Perfect Moral Storm" is a structural ethical metaphor about moral agency traps, not physical weather.',
      },
      2: {
        trapName: 'Economic Narrowing',
        whyTempting: 'Climate debates involve carbon pricing.',
        refutation: 'Gardiner emphasizes standard cost-benefit economics itself collapses inside the Intergenerational and Theoretical storms.',
      },
      3: {
        trapName: 'Engineering Reduction',
        whyTempting: 'Green tech matters practically.',
        refutation: 'Gardiner shows inaction persists *despite* scientific clarity because structural moral incentives favor buck-passing.',
      },
    },
  },

  // EXPERT (Q138 - Q150)
  {
    id: 'eth-q138',
    number: 138,
    tier: 'Expert',
    subfield: SF.metaethics,
    topic: 'Street vs. Third-Factor Replies',
    sourceAnchor: 'Sharon Street (2006); David Enoch, Taking Morality Seriously (2011, Ch. 7); Erik Wielenberg (2010)',
    stem: 'Why does Sharon Street reject "Third-Factor" responses (by David Enoch, Erik Wielenberg, and Derek Parfit) to her Darwinian Dilemma against non-naturalist moral realism?',
    options: [
        'She proves David Enoch actually denies Darwinian natural selection occurred',
        'She demonstrates mathematics is equally debunked by evolutionary survival',
        'She concedes third-factor accounts refute Moral Twin Earth cleanly',
        'She argues third-factor defenders beg the question: claiming "evolution selected survival/kin-care, and survival/kin-care *independently happens to be good*" presupposes substantive mind-independent moral truths whose mysterious alignment with random evolutionary pressures is the very coincidence under challenge',
      ],
    correctIndex: 3,
    correctExplanation:
      'Enoch proposes "survival is good" as an un-caused third factor linking evolutionary utility to truth without causal tracking. Street counters in "Reply to Copp" / "Mind-Independence Without the Mystery": assuming *survival is objectively good* helps yourself to the exact kind of substantive realist verdict whose improbable coincidence with blind evolutionary forces the skeptic challenges!',
    teachingTakeaway:
      'Third-Factor: "Evolution selected X, and X happens to be good!" Street: "Assuming *your* evolved intuition that X is good begs the exact reliability question!"',
    distractorAnalysis: {
        0: {
        trapName: 'Creationist Fabrication',
        whyTempting: 'Debating evolution.',
        refutation: 'Enoch explicitly embraces full Darwinian science while proposing a pre-established *third-factor* correlation.',
      },
        1: {
        trapName: 'Math-Ethics Parity Reversal',
        whyTempting: 'Justin Clarke-Doane compares math and morality.',
        refutation: 'Street argues mathematical tracking aided concrete physical navigation/survival in ways mind-independent moral truths didn’t.',
      },
        2: {
        trapName: 'Domain Cross-Over Error',
        whyTempting: 'Both target realism.',
        refutation: 'Moral Twin Earth targets *naturalist* causal semantics (Boyd/Brink), whereas Street targets *non-naturalist* mind-independent realism.',
      },
      },
  },
  {
    id: 'eth-q139',
    number: 139,
    tier: 'Expert',
    subfield: SF.metaethics,
    topic: 'Leary’s Hybrid Non-Naturalism on Supervenience',
    sourceAnchor: 'Stephanie Leary, "Non-Naturalism and Normative Necessities" (Oxford Studies in Metaethics, 2017)',
    stem: 'How does Stephanie Leary attempt to solve McPherson’s brute-supervenience puzzle for Ethical Non-Naturalism using Kit Fine’s *essence and grounding* metaphysics?',
    options: [
        'By positing *hybrid normative properties* (like *being painful-and-bad* or *thick* bridging natures) whose *essence* connects natural conditions directly to thin non-natural normative properties—making supervenience grounded in essence rather than brute mystery',
        'By reducing all moral properties completely to neurobiological dopamine patterns',
        'By abandoning moral supervenience altogether',
        'By claiming non-naturalists must accept brutal, inexplicable modal coincidences across every possible world',
      ],
    correctIndex: 0,
    correctExplanation:
      'Drawing from Kit Fine’s essentialist grounding framework, Leary introduces *hybrid properties* (whose real definitions link natural grounds like pain to thin non-natural properties like "reason against"): because essence entails metaphysical necessity, supervenience ceases to look like an arbitrary violation of Hume’s Dictum.',
    teachingTakeaway:
      'Leary’s Finean fix: insert *hybrid properties* with essential bridges (`Natural feature -> Normative property`) so supervenience flows from essence, not brute magic.',
    distractorAnalysis: {
        1: {
        trapName: 'Analytic Naturalist Collapse',
        whyTempting: 'Connects natural and moral.',
        refutation: 'Leary keeps *thin* normative properties irreducibly non-natural while letting *hybrid* properties provide essential grounding.',
      },
        2: {
        trapName: 'Anti-Supervenience Move',
        whyTempting: 'Gideon Rosen sometimes tests rejecting pure metaphysical supervenience in favor of *normative* necessity.',
        refutation: 'Leary specifically aims to *explain and preserve* full metaphysical supervenience.',
      },
        3: {
        trapName: 'Quietist Surrender',
        whyTempting: 'Enoch sometimes accepts normative necessity as primitive.',
        refutation: 'Leary specifically constructs an *essentialist explanation* to avoid brute-necessity objections.',
      },
      },
  },
  {
    id: 'eth-q140',
    number: 140,
    tier: 'Expert',
    subfield: SF.metaethics,
    topic: 'Olson’s Conservationism vs. Fictionalism',
    sourceAnchor: 'Jonas Olson, Moral Error Theory: History, Critique, Defence (2014, Ch. 9)',
    stem: 'After defending Mackie’s Error Theory, why does Jonas Olson advocate Moral *Conservationism* rather than Richard Joyce’s Revolutionary *Fictionalism*?',
    options: [
        'Olson proves Mackie’s Error Theory is actually false and becomes a Kantian realist',
        'Olson insists humanity must abolish every normative word immediately',
        'Olson claims ordinary people already believe morality is a fictional theater play',
        'Olson argues we should *continue holding ordinary false moral beliefs* in daily uncritical life (only suspending them inside the philosophy seminar room!) because deliberately pretending via fictional make-believe lacks motivational stability against selfish temptation',
      ],
    correctIndex: 3,
    correctExplanation:
      'Comparing Joyce’s revolutionary fictionalism (pretending without literal belief), Garner’s abolitionism (dropping moral talk), and *conservationism*, Olson concludes keeping ordinary false beliefs ("torture is irreducibly wrong") outside critical philosophy better stabilizes cooperation and self-restraint than fragile make-believe.',
    teachingTakeaway:
      'Post-Error-Theory triad: Abolitionism (quit moral talk, Garner) vs. Fictionalism (make-believe, Joyce) vs. Conservationism (keep false beliefs outside the seminar, Olson).',
    distractorAnalysis: {
        0: {
        trapName: 'Realist Inversion',
        whyTempting: 'Defends ordinary moral talk.',
        refutation: 'Olson’s book is a major contemporary *defense* of Mackie’s Moral Error Theory.',
      },
        1: {
        trapName: 'Abolitionist Swap',
        whyTempting: 'Both react to Error Theory.',
        refutation: 'Abolitionism belongs to Richard Garner and Ian Hinckfuss; Olson strongly opposes abolition.',
      },
        2: {
        trapName: 'Hermeneutic Swap',
        whyTempting: 'Confuses Kalderon with Olson.',
        refutation: 'Claiming speakers *already* only make-believe is Kalderon’s *hermeneutic fictionalism*, rejected by both Joyce and Olson.',
      },
      },
  },
  {
    id: 'eth-q141',
    number: 141,
    tier: 'Expert',
    subfield: SF.consequentialism,
    topic: 'Moral Fetishism Objection to Moral Uncertainty',
    sourceAnchor: 'Brian Weatherson (2014); Elizabeth Harman (2015); MacAskill, Bykvist & Ord (2020, Ch. 8)',
    stem: 'What is Brian Weatherson’s "Moral Fetishism" (echoing Michael Smith’s *de dicto* motivation worry) objection against acting to Maximize Expected Choiceworthiness under moral uncertainty?',
    options: [
      'It charges that hedging across rival theories makes an agent care about maximizing an abstract second-order score ("doing what’s likely morally *choiceworthy*") rather than responding directly to first-order human facts like saving a friend or avoiding cruelty',
      'It claims expected value theory forbids consulting empirical science',
      'It argues nobody can ever hold less than 100% credence in a moral principle',
      'It equates moral uncertainty strictly with logical positivist emotivism',
    ],
    correctIndex: 0,
    correctExplanation:
      'Adapted from Michael Smith’s critique of caring *de dicto* about "whatever is right," Weatherson and Elizabeth Harman object that if you refrain from eating meat purely to hedge 30% credence in animal rights (despite privately doubting animal status), you treat morality like an alien scoreboard rather than caring directly about suffering or fairness.',
    teachingTakeaway:
      'Moral Fetishism objection: caring *de dicto* about hedging your "moral scorecard" alienates you from genuine first-order reasons (pain, promises, rights).',
    distractorAnalysis: {
      1: {
        trapName: 'Empirical Confusion',
        whyTempting: 'Decisions involve probabilities.',
        refutation: 'Weatherson contrasts *empirical* uncertainty (fully legitimate hedging!) sharply with *normative* uncertainty.',
      },
      2: {
        trapName: 'Dogmatism Error',
        whyTempting: 'Rejects normative hedging.',
        refutation: 'Weatherson readily admits agents have non-100% credences in ethics; he argues normative uncertainty shouldn’t govern action the way empirical risk does.',
      },
      3: {
        trapName: 'Metaethical Swap',
        whyTempting: 'Expressivism also questions normative truth.',
        refutation: 'Weatherson argues directly about rational first-order virtue and practical motivation, not Ayer’s semantics.',
      },
    },
  },
  {
    id: 'eth-q142',
    number: 142,
    tier: 'Expert',
    subfield: SF.consequentialism,
    topic: 'Parfit’s Harmless Torturers',
    sourceAnchor: 'Derek Parfit, Reasons and Persons (1984, Ch. 3, "Five Mistakes in Moral Mathematics")',
    stem: 'Why does Derek Parfit construct the "Harmless Torturers" thought experiment (where 1,000 torturers each press a switch increasing 1,000 victims’ electric current by an *imperceptible* thousandth of an increment, collectively causing agonizing torture)?',
    options: [
      'To prove imperceptible harms carry zero moral weight even when summed',
      'To refute the "Mistake in Moral Mathematics" that an individual act cannot be wrong if its marginal effect on any victim is imperceptible—showing collective sets of acts can inflict massive genuine harm together',
      'To demonstrate individual pain thresholds are physically linear',
      'To endorse threshold deontology over utilitarianism',
    ],
    correctIndex: 1,
    correctExplanation:
      'Each torturer’s single flip produces a sub-threshold *imperceptible* tweak (`1/1,000` turn of the dial), so a shortsighted person-affecting rule ("wrong only if my act noticeably hurts someone") acquits *every single torturer*—even while 1,000 victims scream in agony! Parfit shows we must count collective *sets of acts* and sub-threshold contributions.',
    teachingTakeaway:
      'Harmless Torturers: 1,000 imperceptible turns equal hideous torture—refuting the illusion that sub-threshold individual impacts are morally innocent.',
    distractorAnalysis: {
      0: {
        trapName: 'Mistake Endorsement Trap',
        whyTempting: 'Parfit calls that exact premise one of the "Five Mistakes."',
        refutation: 'Parfit designed Harmless Torturers specifically to *destroy* the "imperceptible effects don’t matter" premise!',
      },
      2: {
        trapName: 'Psychophysics Distractor',
        whyTempting: 'Talks about sensory increments.',
        refutation: 'Parfit explicitly builds *in-transitivity of imperceptible differences* ("just noticeable difference" thresholds) into his case.',
      },
      3: {
        trapName: 'Theory Swap',
        whyTempting: 'Torture invokes deontology.',
        refutation: 'Parfit uses Harmless Torturers to reform *consequentialist and collective* moral mathematics (climate, pollution, voting).',
      },
    },
  },
  {
    id: 'eth-q143',
    number: 143,
    tier: 'Expert',
    subfield: SF.deontology,
    topic: 'Korsgaard’s Two-Level Non-Ideal Kant',
    sourceAnchor: 'Christine Korsgaard, "The Right to Lie: Kant on Dealing with Evil" (1986)',
    stem: 'How does Christine Korsgaard reconcile Kant’s Universal Law / Kingdom of Ends spirit with lying to the Murderer at the Door—without abandoning Kantianism for utilitarianism?',
    options: [
        'By claiming the Formula of Universal Law permits all lies whenever convenient',
        'By abandoning the Formula of Humanity entirely',
        'By adopting a *double-level* non-ideal theory: in ideal compliance, truthfulness preserves rational agency, yet when a murderer initiates coercive manipulation *outside* the Kingdom of Ends, lying treats the deceiver’s own coercive plan according to non-ideal self-defense rather than abandoning humanity',
        'By discovering a hidden handwritten footnote where Kant endorsed Act Utilitarianism',
      ],
    correctIndex: 2,
    correctExplanation:
      'Korsgaard argues the murderer attempts to use *you* as a tool of murder: under Universal Law, universalizing a maxim "lie specifically to frustrate someone trying to coerce you into assisting murder" passes without destroying normal trust (since the murderer already assumes coercion!), whereas Formula of Humanity permits non-ideal defense of the Kingdom of Ends.',
    teachingTakeaway:
      'Korsgaard’s Non-Ideal Kant: Formula of Universal Law allows lying to a *known coercer* without breaking ideal trust—leaving Kingdom of Ends as an aspirational guide.',
    distractorAnalysis: {
        0: {
        trapName: 'Permissive Overgeneralization',
        whyTempting: 'Mentions Universal Law passing lies.',
        refutation: 'Everyday convenience lies fail Universal Law catastrophically; Korsgaard restricts exceptions narrowly to resisting *coercive evil*.',
      },
        1: {
        trapName: 'Formula Abandonment Error',
        whyTempting: 'Formula of Humanity feels strained here.',
        refutation: 'Korsgaard adapts Rawls’s ideal/non-ideal distinction *inside* Kant’s Formula of Humanity and Kingdom of Ends.',
      },
        3: {
        trapName: 'Historical Fabrication',
        whyTempting: 'Kantians wish Kant hadn’t written the 1797 essay.',
        refutation: 'Kant never retracted his 1797 rigorism; Korsgaard develops a *reconstruction* explicitly departing from Kant’s own 1797 verdict.',
      },
      },
  },
  {
    id: 'eth-q144',
    number: 144,
    tier: 'Expert',
    subfield: SF.virtue,
    topic: 'Swanton’s Target-Centered Virtue Ethics',
    sourceAnchor: 'Christine Swanton, Virtue Ethics: A Pluralistic View (2003)',
    stem: 'How does Christine Swanton’s pluralistic "Target-Centered" Virtue Ethics break with strict Neo-Aristotelian *eudaimonism*?',
    options: [
        'By claiming virtues are reducible to Benthamite hedonic calculation',
        'By endorsing situationism and abolishing all character concepts',
        'By asserting only Greek citizens can possess virtue',
        'By denying human flourishing (*eudaimonia*) is the sole ground of virtue—defining rightness via *hitting the target of the relevant virtues* (including Nietzschean creativity, ecological reverence, and universal love) even when an act does not personally maximize the agent’s own flourishing',
      ],
    correctIndex: 3,
    correctExplanation:
      'Swanton (2003) warns eudaimonism risks collapsing virtue into egoistic flourishing if every sacrifice must pay off for the agent’s life. Her Target-Centered theory treats virtues as distinct *modes of responsiveness* to world items (value, status, bonds, constraints), making an act right when it hits the virtue’s characteristic target (e.g., benevolence relieves suffering).',
    teachingTakeaway:
      'Neo-Aristotelianism links all virtue back to *eudaimonia*; Swanton’s Target-Centered pluralism links rightness to *hitting each virtue’s world-directed target*.',
    distractorAnalysis: {
        0: {
        trapName: 'Consequentialist Swap',
        whyTempting: '"Target" sounds teleological.',
        refutation: 'Swanton includes non-consequentialist modes of responsiveness like respect, honoring status, and creative expression alongside promotion.',
      },
        1: {
        trapName: 'Anti-Trait Misreading',
        whyTempting: 'Swanton engages empirical psychology.',
        refutation: 'Swanton actively defends virtue ethics against situationism rather than abandoning traits.',
      },
        2: {
        trapName: 'Ethnocentric Caricature',
        whyTempting: 'Mentions Aristotle.',
        refutation: 'Swanton draws heavily on Nietzsche, Confucianism, and environmental ethics beyond Athens.',
      },
      },
  },
  {
    id: 'eth-q145',
    number: 145,
    tier: 'Expert',
    subfield: SF.psychology,
    topic: 'Svavarsdóttir’s Amoralist Externalism',
    sourceAnchor: 'Sigrún Svavarsdóttir, "Moral Cognitivism and Motivation" (Philosophical Review, 1999)',
    stem: 'How does Sigrún Svavarsdóttir press the "Amoralist" objection against Michael Smith’s *rationalist* motivational internalism?',
    options: [
        'She argues amoralists cannot understand English moral vocabulary at all',
        'She switches to non-cognitivism, claiming amoralists only pretend to believe moral truths',
        'She claims Smith’s ideal-advisor model proves internalism is analytically trivial',
        'She shows a cool, coherent agent can sincerely judge an act morally right while feeling *zero* motivation—without exhibiting *practical irrationality*—and explains ordinary moral motivation externally via a standing *desire to do what is right* (*de dicto* or *de re*)',
      ],
    correctIndex: 3,
    correctExplanation:
      'Smith saves internalism by insisting any unmotivated moral judge is either depressed/weak-willed or practically irrational. Svavarsdóttir argues an unmoved cool amoralist (someone genuinely judging moral facts truthfully while utterly uninterested in morality, like an indifferent spy or cynic) displays *moral indifference*, not logical/practical irrationality—and accuses Smith of making moral motivation overly *fetishistic* if reliant on *de dicto* desire-to-do-right.',
    teachingTakeaway:
      'Internalists say the unmotivated amoralist either misunderstands "wrong" (inverted commas) or is irrational; Externalists (Brink, Svavarsdóttir) say she’s simply *bad/indifferent*!',
    distractorAnalysis: {
        0: {
        trapName: 'Inverted-Commas Reply',
        whyTempting: 'Hare and Smith use the "inverted commas" move to dismiss amoralists.',
        refutation: 'That is the *internalist* countermove—Svavarsdóttir argues genuine competence doesn’t conceptually require caring.',
      },
        1: {
        trapName: 'Expressivist Swap',
        whyTempting: 'Expressivism struggles with amoralists too.',
        refutation: 'Svavarsdóttir is a moral *cognitivist* and *externalist*, holding amoralists form real moral beliefs without caring.',
      },
        2: {
        trapName: 'Internalist Endorsement Error',
        whyTempting: 'Reverses her thesis.',
        refutation: 'Svavarsdóttir directly refutes Smith’s rationalist internalism.',
      },
      },
  },
  {
    id: 'eth-q146',
    number: 146,
    tier: 'Expert',
    subfield: SF.psychology,
    topic: 'Haidt’s Moral Dumbfounding',
    sourceAnchor: 'Jonathan Haidt, "The Emotional Dog and Its Rational Tail" (Psychological Review, 2001)',
    stem: 'What empirical phenomenon did Jonathan Haidt term "moral dumbfounding," and what meta-psychological model did he derive from it?',
    options: [
        'Subjects calculate Kantian universal law deductions prior to experiencing any emotion',
        'Dumbfounding proves utilitarian harm calculations explain 100% of human moral judgment',
        'Subjects steadfastly insist harmless taboo violations (like consensual protected sibling incest or cleaning a toilet with a dead flag) are morally wrong *even after every plausible harm-based justification is refuted*—supporting his Social Intuitionist Model where fast gut intuitions drive judgment and conscious reasoning acts mostly as post-hoc *lawyer-like rationalization*',
        'Subjects forget moral rules whenever exposed to classical music',
      ],
    correctIndex: 2,
    correctExplanation:
      'Haidt showed participants repeatedly invented harm excuses ("they’ll be traumatized!"), withdrew them when reminded the vignette stipulated total secrecy and zero regret, yet persisted "I don’t know, I can’t explain it—it’s just wrong!"—challenging pure Kohlbergian rationalism via Social Intuitionism.',
    teachingTakeaway:
      'Haidt’s Emotional Dog & Rational Tail: gut moral intuitions often fire first, turning conscious reason into a post-hoc press secretary searching for excuses.',
    distractorAnalysis: {
        0: {
        trapName: 'Kantian Rationalist Reversal',
        whyTempting: 'Kohlberg assumed conscious reason leads judgment.',
        refutation: 'Haidt’s Social Intuitionist Model explicitly *inverts* Kohlberg’s rationalist sequence.',
      },
        1: {
        trapName: 'Harm-Monist Error',
        whyTempting: 'Subjects instinctively search for harm.',
        refutation: 'Dumbfounding specifically *refutes* harm-monism empirically by showing strong moral condemnation survives zero harm (purity/loyalty foundations).',
      },
        3: {
        trapName: 'Attention Distractor Fabrication',
        whyTempting: 'Experiments often use sensory primes.',
        refutation: 'Haidt’s dumbfounding arises specifically from *harmless taboo vignettes*, not musical distraction.',
      },
      },
  },
  {
    id: 'eth-q147',
    number: 147,
    tier: 'Expert',
    subfield: SF.luck,
    topic: 'Cohen & Todd on Standing to Blame',
    sourceAnchor: 'G. A. Cohen, "Casting the First Stone" (2006); Patrick Todd, "A Unified Account of the Moral Standing to Blame" (Noûs, 2019)',
    stem: 'In contemporary ethics of blame, how does Patrick Todd’s "Commitment Account" explain why a shameless hypocrite loses the *moral standing to blame* someone who genuinely acted wrongly?',
    options: [
        'Because moral blame inherently presupposes the blamer’s own genuine commitment to the moral value being enforced—so a hypocrite who refuses to condemn that exact fault in herself forfeits authority to deploy that norm against others',
        'Because only legally elected judges possess any standing to feel moral indignation',
        'Because blaming anyone violates P. F. Strawson’s reactive-attitude theory',
        'Because hypocrisy secretly changes past historical facts so the victim wasn’t harmed after all',
      ],
    correctIndex: 0,
    correctExplanation:
      'Building on G. A. Cohen’s *tu quoque* analysis ("Who are you to criticize?"), Todd argues standing to blame requires *commitment* to the violated value (explaining hypocrisy’s forfeiture) alongside *relation/business* limits (explaining meddlesome third-party rebuke)—without exonerating the target’s guilt!',
    teachingTakeaway:
      'Lack of standing silences the *hypocritical speaker*, NOT the *wrongness of the offender’s act*—standing tracks normative commitment, not target innocence.',
    distractorAnalysis: {
        1: {
        trapName: 'Legalism Fabrication',
        whyTempting: 'Courts require legal standing.',
        refutation: 'Moral standing operates informally across friends, peers, and citizens without judicial office.',
      },
        2: {
        trapName: 'Strawson Reversal',
        whyTempting: 'Both discuss reactive blame.',
        refutation: 'Strawson treats reactive attitudes as foundational to normal human morality; Todd investigates *conversational conditions* governing when they are in place.',
      },
        3: {
        trapName: 'Ad Hominem Truth Confusion',
        whyTempting: 'Conflates critic’s authority with truth of accusation.',
        refutation: 'Cohen and Todd explicitly stress the hypocrite’s accusation can be *wholly true* even while her standing to voice blame collapses.',
      },
      },
  },
  {
    id: 'eth-q148',
    number: 148,
    tier: 'Expert',
    subfield: SF.luck,
    topic: 'Zimmerman & Levy on Luck-Free Blame',
    sourceAnchor: 'Michael J. Zimmerman, "Taking Luck Seriously" (Journal of Philosophy, 2002); Neil Levy, Hard Luck (2011)',
    stem: 'What radical revision does Michael J. Zimmerman propose in "Taking Luck Seriously" to uphold Kant’s Control Principle against Resultant and Circumstantial Moral Luck?',
    options: [
        'He insists legal sentencing should punish accidental outcomes ten times harsher than attempts',
        'He reduces blameworthiness purely to genetics (constitutive luck)',
        'He accepts that luck makes blameworthiness wholly impossible',
        'He argues moral blameworthiness depends *solely* on what an agent *would freely choose* across counterfactual circumstances (*counterfactual freedom* / *strictly internal scope*), so the lucky clerk who *would* have murdered under Nazi orders shares equal blameworthiness with the actual camp guard',
      ],
    correctIndex: 3,
    correctExplanation:
      'To eliminate *resultant* and *circumstantial* luck without abandoning responsibility, Zimmerman equates the degree of moral blameworthiness of someone who never met temptation with someone who fell—via *counterfactuals of freedom* ("would have freely chosen wrongly if tested"), a heroic move Neil Levy attacks as erasing *actual* agential luck too!',
    teachingTakeaway:
      'Zimmerman purges circumstantial luck by blaming people *counterfactually* for what they would have freely done—even if they lived peacefully!',
    distractorAnalysis: {
        0: {
        trapName: 'Resultant Endorsement',
        whyTempting: 'Criminal law punishes completed murder more than attempt.',
        refutation: 'Zimmerman explicitly condemns punishing resultant luck more harshly as morally indefensible.',
      },
        1: {
        trapName: 'Constitutive Determinism',
        whyTempting: 'Constitutive luck challenges Zimmerman too.',
        refutation: 'Zimmerman assumes libertarian counterfactual agency rather than genetic determinism.',
      },
        2: {
        trapName: 'Levy/Pereboom Swap',
        whyTempting: 'Neil Levy uses luck to defend moral-responsibility *skepticism* (*Hard Luck*, 2011).',
        refutation: 'Zimmerman defends real moral responsibility *against* skepticism by shrinking its locus strictly to internal counterfactual choice.',
      },
      },
  },
  {
    id: 'eth-q149',
    number: 149,
    tier: 'Expert',
    subfield: SF.population,
    topic: 'Temkin’s Spectrum Arguments & Intransitivity',
    sourceAnchor: 'Larry Temkin, Rethinking the Good: Moral Ideals and the Nature of Practical Reasoning (2012)',
    stem: 'What revolutionary axiological conclusion does Larry Temkin draw from "Spectrum Arguments" (trading one year of excruciating torture for many people enduring mild mosquito-bite discomfort, iterated across a continuous chain)?',
    options: [
        'That mild inconveniences can never be compared to intense suffering unless converted to dollars',
        'That Total Utilitarianism avoids all Spectrum paradoxes cleanly',
        'That one mosquito bite equals ten minutes of intense torture in intrinsic disvalue',
        'That "all-things-considered better than" is **intransitive**: small trade-offs at high-quality levels and huge trade-offs across massive intensity gaps are governed by *different* moral ideals, so A can beat B, B beat C, yet A not beat Z',
      ],
    correctIndex: 3,
    correctExplanation:
      'Temkin constructs step-by-step comparisons where lowering pain intensity slightly while vastly multiplying duration/numbers seems better at each small step—until comparing the extreme endpoints (one person tortured for years vs. billions getting a brief mild hangnail) forces accepting *intransitivity* of "better than" due to shifting *essentially comparative* ideals.',
    teachingTakeaway:
      'Temkin’s bombshell: "Better than" isn’t a single fixed number line—different comparative ideals activate across scales, breaking transitivity!',
    distractorAnalysis: {
        0: {
        trapName: 'Monetary Reduction',
        whyTempting: 'Economists price disutility.',
        refutation: 'Temkin strictly examines non-monetary intrinsic/all-things-considered goodness.',
      },
        1: {
        trapName: 'Total Utilitarian Swap',
        whyTempting: 'Total utilitarianism stays fully transitive.',
        refutation: 'Total utilitarianism stays transitive *only* by swallowing the Repugnant Conclusion and endorsing torturing one person to spare billions from tiny hangnails!',
      },
        2: {
        trapName: 'Linear Equivalence Error',
        whyTempting: 'Total utilitarianism treats pain linearly.',
        refutation: 'Temkin constructs the Spectrum precisely to show you *cannot* stably equate torture with arbitrarily many hangnails/mosquito bites!',
      },
      },
  },
  {
    id: 'eth-q150',
    number: 150,
    tier: 'Expert',
    subfield: SF.population,
    topic: 'Arrhenius’s Non-Sadism & Dominance Matrix',
    sourceAnchor: 'Gustaf Arrhenius, "An Impossibility Theorem for Welfarist Axiologies" (Economics and Philosophy, 2000)',
    stem: 'In Gustaf Arrhenius’s formal impossibility theorem for population ethics, why does combining *Egalitarian Dominance* (more equally distributed higher average welfare at fixed size is better), *Quality* (there exists a flourishing population better than any huge barely-worth-living population), and *Non-Sadism* prove mathematically impossible alongside *Non-Extreme Priority*?',
    options: [
        'Because Arrhenius assumes human welfare can never be measured even ordinally',
        'Because Egalitarian Dominance forces valuing inequality strictly above well-being',
        'Because Arrhenius theorems apply only to non-human insects',
        'Because any welfarist ordering avoiding the Repugnant Conclusion (satisfying Quality) without granting extreme lexical priority to tiny gains over massive populations inevitably ranks some population of tortured lives *above* a sufficiently huge population of mildly positive lives (violating Non-Sadism)',
      ],
    correctIndex: 3,
    correctExplanation:
      'Arrhenius generalizes Parfit’s Mere Addition into exact axiomatic proofs: every coherent welfarist function satisfying minimal dominance, non-sadism, and non-anti-egalitarianism collapses into either the Repugnant Conclusion (violating Quality), Sadistic Conclusion (violating Non-Sadism), or absurd elitist priority—without relying on Mere Addition alone!',
    teachingTakeaway:
      'Arrhenius generalizes Parfit mathematically: avoid Repugnant Z -> risk Sadistic preference for agony over huge mildly positive crowds!',
    distractorAnalysis: {
        0: {
        trapName: 'Measurability Denial',
        whyTempting: 'Welfare measurement is tricky.',
        refutation: 'Arrhenius deliberately uses *minimal* finite ordinal/difference assumptions so measurability skepticism can’t dismiss the proof.',
      },
        1: {
        trapName: 'Egalitarian Inversion',
        whyTempting: 'Sounds anti-egalitarian.',
        refutation: 'Egalitarian Dominance *favors* perfectly equal higher-welfare fixed-size populations.',
      },
        2: {
        trapName: 'Species Restriction Myth',
        whyTempting: 'Bioethics considers insects.',
        refutation: 'Arrhenius’s theorems govern *any* welfarist population ordering of sentient lives.',
      },
      },
  },
];

