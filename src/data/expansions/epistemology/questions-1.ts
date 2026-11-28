import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questions1: ExamQuestion[] = [
  {
    id: 'epi-q51',
    number: 51,
    tier: 'Basic',
    subfield: 'Classical & Pramana Epistemology',
    topic: 'Theaetetus Aviary vs. Wax Tablet',
    sourceAnchor: 'Plato, Theaetetus 191c–200c',
    stem: 'In Plato’s Theaetetus, why does Socrates replace the Wax Tablet model of memory with the Aviary model when trying to explain false judgment?',
    options: [
      'The Wax Tablet model cannot account for sensory illusions caused by distant objects.',
      'The Wax Tablet only explains mismatches between current perception and stored memory, not purely mathematical or abstract errors like mistaking 7 + 5 for 11.',
      'The Aviary model shows that all false judgment arises from forgetting an innate Form.',
      'The Wax Tablet presupposes empiricism, whereas Socrates defends radical skepticism.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Theaetetus 195c–197a, Socrates shows that the Wax Tablet explains how someone misaligns a present perception with an older imprint, yet it fails when no perception is involved—such as miscalculating 7 + 5 = 11. The Aviary distinguishes merely possessing knowledge (birds in the cage) from actively grasping it (catching a bird).',
    teachingTakeaway:
      'Plato distinguishes latent epistemic possession from active deployment, exposing a gap in purely empiricist memory metaphors.',
    distractorAnalysis: {
      0: {
        trapName: 'Perceptual Confabulation',
        whyTempting: 'The Wax Tablet discusses perception-memory pairings.',
        refutation: 'Socrates explicitly handles perceptual mismatch with the Wax Tablet; the breakdown occurs in non-perceptual arithmetic judgment.',
      },
      2: {
        trapName: 'Meno Anamnesis Import',
        whyTempting: 'Plato uses recollection (anamnesis) in the Meno and Phaedo.',
        refutation: 'The Theaetetus intentionally avoids the Theory of Forms and innate recollection while probing aporia.',
      },
      3: {
        trapName: 'Socratic Skepticism Misreading',
        whyTempting: 'The dialogue ends in aporia without a final definition of episteme.',
        refutation: 'Aporia signals dissatisfaction with flawed accounts, not endorsement of radical skepticism.',
      },
    },
  },
  {
    id: 'epi-q52',
    number: 52,
    tier: 'Basic',
    subfield: 'Classical & Pramana Epistemology',
    topic: 'Nyāya Anumāna and Vyāpti',
    sourceAnchor: 'Gautama, Nyāya Sūtra 1.1.5; Vātsyāyana, Nyāyabhāṣya',
    stem: 'In classical Nyāya epistemology, what makes a valid inference (anumāna) from seeing smoke on a hill to knowing there is fire on the hill epistemically secure?',
    options: [
      'Purely deductive syntactic derivation from self-evident verbal axioms.',
      'Direct unmediated perceptual contact between the eye and the hidden fire.',
      'Social consensus among Vedic elders that smoke resembles fire.',
      'A known invariable concomitance (vyāpti) linking the reason-sign (hetu, smoke) to the target property (sādhya, fire), combined with seeing the sign in the subject locus (pakṣadharmatā).',
    ],
    correctIndex: 3,
    correctExplanation:
      'Nyāya inference (anumāna) is neither bare deduction nor guesswork: it rests on parāmarśa—grasping that the locus (hill) possesses a sign (smoke) qualified by vyāpti (wherever smoke is, fire is). Both vyāpti and pakṣadharmatā are required.',
    teachingTakeaway:
      'Nyāya anumāna integrates empirical regularity (vyāpti) with local instantiation (pakṣadharmatā).',
    distractorAnalysis: {
      0: {
        trapName: 'Formalist Projection',
        whyTempting: 'Western logic often separates deduction from empirical generalization.',
        refutation: 'Nyāya treats vyāpti as a real ontic invariable relation discovered through positive/negative instances and tarka, not pure syntax.',
      },
      1: {
        trapName: 'Pratyakṣa Collapse',
        whyTempting: 'Smoke itself is perceived by pratyakṣa.',
        refutation: 'Fire is unseen; knowing fire via smoke is precisely why anumāna is an irreducible second pramāṇa.',
      },
      2: {
        trapName: 'Śabda Substitution',
        whyTempting: 'Nyāya accepts śabda (reliable testimony) as one of four pramāṇas.',
        refutation: 'Inference from smoke relies on causal concomitance (vyāpti), not verbal testimony.',
      },
    },
  },
  {
    id: 'epi-q53',
    number: 53,
    tier: 'Basic',
    subfield: 'Classical & Pramana Epistemology',
    topic: 'Nyāya Upamāna',
    sourceAnchor: 'Gautama, Nyāya Sūtra 1.1.6; Jayanta Bhaṭṭa, Nyāyamañjarī',
    stem: 'In Nyāya epistemology, how does upamāna (comparison or analogical identification) produce distinct knowledge when a traveler learns what a wild ox (gavaya) looks like?',
    options: [
      'By linking an earlier descriptive analogy ("a gavaya is like a cow") with a present perception of the animal to yield knowledge of word-object denotation.',
      'By deriving the anatomical structure of all mammals through pure rational reflection.',
      'By repeating a testimonial sentence until memory turns into direct sensory intuition.',
      'By inferring the non-existence of cows wherever wild oxen are absent.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In the classic Nyāya account of upamāna, a forester says a gavaya resembles a cow (śabda). Later, seeing an unfamiliar cow-like beast (pratyakṣa) and recalling the similarity enables the cognition: "This animal is what the word gavaya denotes." That resultant denotative knowledge (saṃjñā-saṃjñi-sambandha) is the unique fruit of upamāna.',
    teachingTakeaway:
      'Nyāya upamāna is not vague metaphor; it is specifically the knowledge of a term’s referent achieved via similarity.',
    distractorAnalysis: {
      1: {
        trapName: 'A Priori Rationalism',
        whyTempting: 'Comparison can feel conceptual.',
        refutation: 'Upamāna requires direct perception of the unfamiliar creature alongside memory of the forester’s statement.',
      },
      2: {
        trapName: 'Śabda Reduction',
        whyTempting: 'Advaita and Buddhist critics tried to reduce upamāna to testimony or perception.',
        refutation: 'Orthodox Nyāya rejects that reduction because the forester’s testimony alone did not yet pick out this perceived individual.',
      },
      3: {
        trapName: 'Anupalabdhi Confusion',
        whyTempting: 'Both are specialized Indian pramāṇas.',
        refutation: 'Knowledge of absences is anupalabdhi (non-apprehension) in Bhāṭṭa Mīmāṃsā/Advaita, not upamāna.',
      },
    },
  },
  {
    id: 'epi-q54',
    number: 54,
    tier: 'Basic',
    subfield: 'Classical & Pramana Epistemology',
    topic: 'Mīmāṃsā Arthāpatti',
    sourceAnchor: 'Śabara, Mīmāṃsābhāṣya 1.1.5; Kumārila Bhaṭṭa, Ślokavārttika',
    stem: 'Devadatta is alive and growing heavier, yet he is never seen eating during the day. Why do Mīmāṃsakas classify the conclusion "Devadatta eats at night" as arthāpatti (postulation) rather than ordinary inference?',
    options: [
      'Because nighttime eating is perceived directly via extrasensory yogic intuition.',
      'Because the conclusion rests purely on trusting Devadatta’s private diary.',
      'Because two independently established facts ("alive and gaining weight" + "does not eat by day") appear contradictory unless a third fact ("eats at night") is postulated to dissolve the conflict.',
      'Because Devadatta’s fasting proves that causal laws in biology fail after sunset.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Arthāpatti (presumption/postulation) resolves an apparent incompatibility (anupapatti) between two known facts. Whereas Nyāya tries to reframe it as negative inference (vyatireki anumāna), Mīmāṃsakas and Advaitins insist it operates via explanatory conflict-resolution rather than a prior observed vyāpti between daytime fasting and night eating.',
    teachingTakeaway:
      'Arthāpatti prefigures abductive explanation: posit whatever is strictly required to make known facts jointly intelligible.',
    distractorAnalysis: {
      0: {
        trapName: 'Yogaja Pratyakṣa Swap',
        whyTempting: 'Nobody sees Devadatta eating at night.',
        refutation: 'Arthāpatti does not invoke extraordinary perception; it reasons from an explanatory tension.',
      },
      1: {
        trapName: 'Testimonial Substitution',
        whyTempting: 'Testimony could tell us about someone’s habits.',
        refutation: 'The scenario assumes no testimony about night eating; it is postulated purely to reconcile the two known facts.',
      },
      3: {
        trapName: 'Causal Breakdown',
        whyTempting: 'The premises seem paradoxical at first glance.',
        refutation: 'Arthāpatti preserves biological causation—nourishment is needed for life—by finding when it occurs.',
      },
    },
  },
  {
    id: 'epi-q55',
    number: 55,
    tier: 'Basic',
    subfield: 'Justification & Epistemic Architecture',
    topic: 'Foundationalism and the Regress Argument',
    sourceAnchor: 'Aristotle, Posterior Analytics I.3; Roderick Chisholm, Theory of Knowledge (1966)',
    stem: 'How does classical epistemological foundationalism halt the infinite regress of inferential justification?',
    options: [
      'By claiming that every belief supports every other belief in a mutually reinforcing web.',
      'By positing basic (non-inferentially justified) beliefs that derive justification directly from experience or self-evidence rather than from other beliefs.',
      'By accepting that an infinite chain of distinct reasons confers justification.',
      'By denying that any belief can ever be justified above mere probability 0.5.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Foundationalism halts the Agrippan regress at non-inferentially justified basic beliefs (e.g., direct experiential or self-evident truths), from which non-basic beliefs inherit justification upward.',
    teachingTakeaway:
      'Foundationalism accepts the Agrippan premise that justification cannot run in circles or infinity, and escapes via justified stopping points.',
    distractorAnalysis: {
      0: {
        trapName: 'Coherentist Architecture',
        whyTempting: 'Coherentism is the chief rival reply to the regress.',
        refutation: 'Mutual web-support is coherentism, not foundationalism.',
      },
      2: {
        trapName: 'Infinitist Architecture',
        whyTempting: 'Peter Klein champions non-repeating infinite chains.',
        refutation: 'Foundationalism rejects infinite chains as unable to generate finite epistemic support.',
      },
      3: {
        trapName: 'Skeptical Surrender',
        whyTempting: 'Skeptics use the regress to deny justification altogether.',
        refutation: 'Foundationalism is an anti-skeptical structural answer, not a skeptical concession.',
      },
    },
  },
  {
    id: 'epi-q56',
    number: 56,
    tier: 'Basic',
    subfield: 'Justification & Epistemic Architecture',
    topic: 'Propositional vs. Doxastic Justification',
    sourceAnchor: 'Roderick Firth, "Are Epistemic Concepts Reducible to Ethical Concepts?" (1978)',
    stem: 'Suppose Priya possesses decisive medical test results establishing that she has vitamin D deficiency, yet she forms the belief "I am vitamin D deficient" solely because an astrologer told her so, ignoring the lab report. How do epistemologists diagnose her belief?',
    options: [
      'She has propositional justification for the proposition, but lacks doxastic justification for her belief.',
      'She has doxastic justification for her belief, but lacks propositional justification.',
      'She has full knowledge because the belief is true and evidence exists in her possession.',
      'She lacks both propositional and doxastic justification because astrologers are unreliable.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Propositional justification concerns whether the evidence available to Priya supports p (it does—she holds decisive lab results). Doxastic justification requires that her actual believing of p be properly based on that good evidence rather than on astrology.',
    teachingTakeaway:
      'Doxastic justification = propositional justification + proper basing.',
    distractorAnalysis: {
      1: {
        trapName: 'Inverted Distinction',
        whyTempting: 'Both terms describe epistemic justification.',
        refutation: 'Doxastic justification attaches to the agent’s actual belief state and fails when the basing relation goes through bad reasons.',
      },
      2: {
        trapName: 'Truth-Plus-Available-Evidence Shortcut',
        whyTempting: 'She has true belief and good evidence in her folder.',
        refutation: 'Without proper basing, her belief is accidentally true relative to her actual reason (astrology), defeating knowledge.',
      },
      3: {
        trapName: 'Basing Collapse',
        whyTempting: 'Her actual reason (astrology) is awful.',
        refutation: 'Propositional justification evaluates whether the proposition is well-supported by her total evidence, regardless of why she believes it.',
      },
    },
  },
  {
    id: 'epi-q57',
    number: 57,
    tier: 'Basic',
    subfield: 'Justification & Epistemic Architecture',
    topic: 'Accessibilism vs. Mentalism',
    sourceAnchor: 'Earl Conee and Richard Feldman, "Internalism Defended" (2001)',
    stem: 'Both accessibilism and mentalism are forms of epistemic internalism. What distinguishes Conee and Feldman’s mentalism from traditional accessibilism?',
    options: [
      'Mentalism holds that external causal reliability is sufficient for justification.',
      'Mentalism denies that perceptual states can justify beliefs about physical objects.',
      'Accessibilism rejects foundationalism, whereas mentalism requires Cartesian infallibility.',
      'Accessibilism requires that justifiers be reflectively accessible upon introspection, whereas mentalism holds only that justification supervenes on the agent’s non-factive mental states (even if some are hard to access reflectively).',
    ],
    correctIndex: 3,
    correctExplanation:
      'Conee and Feldman define mentalism via supervenience: two agents who are exact mental duplicates must be identically justified. Unlike accessibilism, mentalism does not demand that an agent can always introspectively identify or articulate every stored memory or background mental state doing justificatory work.',
    teachingTakeaway:
      'All accessibilists lean internalist, but mentalists avoid over-intellectualizing reflection requirements.',
    distractorAnalysis: {
      0: {
        trapName: 'Externalist Confusion',
        whyTempting: 'Mentalism relaxes reflective-access demands.',
        refutation: 'Relaxing access does not admit external reliability; mentalism restricts justifiers strictly to mental states.',
      },
      1: {
        trapName: 'Skeptical Veil',
        whyTempting: 'Internalists sometimes face external-world skepticism.',
        refutation: 'Mentalist evidentialists argue sensory appearances strongly justify physical-object beliefs.',
      },
      2: {
        trapName: 'Cartesian Conflation',
        whyTempting: 'Descartes coupled internalism with infallibility.',
        refutation: 'Neither modern accessibilists (like Chisholm or BonJour) nor mentalists require infallibility.',
      },
    },
  },
  {
    id: 'epi-q58',
    number: 58,
    tier: 'Basic',
    subfield: 'Gettier, Luck & Modal Epistemology',
    topic: 'Russell’s Stopped Clock Case',
    sourceAnchor: 'Bertrand Russell, Human Knowledge: Its Scope and Limits (1948)',
    stem: 'In Bertrand Russell’s pre-Gettier example, you glance at a reliable-looking public clock that reads 3:00, form the belief that it is 3:00, and it actually is 3:00—except the clock stopped exactly twelve hours ago. Why does this fail to be knowledge?',
    options: [
      'Because clock-reading is a testimonial rather than perceptual source.',
      'Because you failed to check two independent timepieces first.',
      'Because your belief is only true by coincidence (veritic luck): your justification comes from a broken mechanism whose truth at 3:00 is disconnected from the clock’s working.',
      'Because time-beliefs are indexical and therefore cannot be true propositions.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Russell introduced the Stopped Clock case in 1948—fifteen years before Gettier’s famous paper—to show that true belief derived from ordinarily reasonable evidence can still fall short of knowledge when truth is secured only by lucky coincidence.',
    teachingTakeaway:
      'Even without false intermediate inferences, a reliable-seeming source broken in a coincidental way defeats knowledge.',
    distractorAnalysis: {
      0: {
        trapName: 'Source-Type Misdiagnosis',
        whyTempting: 'Clocks convey conventional human-standardized time.',
        refutation: 'Even if clock-reading counts as instrument perception, the epistemic flaw is coincidental alignment with a stopped dial.',
      },
      1: {
        trapName: 'Over-Demanding Standard',
        whyTempting: 'Double-checking would have revealed the problem.',
        refutation: 'When a clock actually works, reading a single reliable clock suffices for knowledge; no general two-clock rule holds.',
      },
      3: {
        trapName: 'Indexical Skepticism',
        whyTempting: '"It is 3:00 now" is context-sensitive.',
        refutation: 'Indexical beliefs routinely express truth-evaluable propositions and constitute knowledge when the clock works.',
      },
    },
  },
  {
    id: 'epi-q59',
    number: 59,
    tier: 'Basic',
    subfield: 'Gettier, Luck & Modal Epistemology',
    topic: 'Veritic vs. Benign Evidential Luck',
    sourceAnchor: 'Duncan Pritchard, Epistemic Luck (2005)',
    stem: 'If you happen to look up at the exact second a hidden bird darts past your window and you see it clearly, you were lucky to acquire the evidence. Why does Duncan Pritchard argue this "evidential luck" does NOT undermine your knowledge?',
    options: [
      'Because evidential luck only explains how you came to be in a position to know, whereas veritic luck undermines knowledge by making a belief’s truth accidental given how it was formed.',
      'Because perceptual knowledge is immune to any form of luck whatsoever.',
      'Because birds are natural kinds rather than artificial artifacts like clocks.',
      'Because evidential luck makes your belief unfalsifiable across all possible worlds.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Pritchard distinguishes benign luck (capacity luck, content luck, evidential luck—being fortunate to encounter good evidence) from knowledge-destroying veritic luck (given how you formed the belief, it could easily have been false). Looking up at the right moment only explains why you got good evidence; once looking, your perceptual system reliably tracks the bird.',
    teachingTakeaway:
      'Not all luck kills knowledge: only veritic luck—luck that bridges the gap between belief-formation and truth—is fatal.',
    distractorAnalysis: {
      1: {
        trapName: 'Zero-Luck Absolutism',
        whyTempting: 'Anti-luck epistemology sounds like it bans all luck.',
        refutation: 'Almost every empirical fact we learn depends on the contingent luck of our birth, location, and gaze.',
      },
      2: {
        trapName: 'Artifact Bias',
        whyTempting: 'Stopped clocks and fake barns happen to be artifacts.',
        refutation: 'Veritic luck can involve natural events too (e.g., mistaking a rare lookalike species in a storm when an actual specimen happened to wander behind it).',
      },
      3: {
        trapName: 'Infallibilist Inflation',
        whyTempting: 'Anti-luck invokes nearby possible worlds.',
        refutation: 'Safety requires avoiding falsity in close worlds, not across all logically possible worlds.',
      },
    },
  },
  {
    id: 'epi-q60',
    number: 60,
    tier: 'Basic',
    subfield: 'Skepticism, Closure & Contextualism',
    topic: 'Academic vs. Pyrrhonian Skepticism',
    sourceAnchor: 'Sextus Empiricus, Outlines of Pyrrhonism I.1–4, I.226–235',
    stem: 'According to Sextus Empiricus, what separates Pyrrhonian skeptics from Academic skeptics like Carneades and Clitomachus?',
    options: [
      'Pyrrhonians accept sensory appearances as infallible knowledge, whereas Academics reject all perception.',
      'Pyrrhonians refuse any intellectual inquiry, whereas Academics investigate natural science.',
      'Academics negatively dogmatize by asserting that nothing can be known, whereas Pyrrhonians suspend judgment (epochē) even on whether knowledge is possible, continuing to inquire.',
      'Academics were ancient Indian materialists, whereas Pyrrhonians were Aristotelian logicians.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Outlines of Pyrrhonism, Sextus distinguishes three stances: Dogmatists (claim to have found truth), Academics (claim truth cannot be apprehended—a negative dogma), and Pyrrhonians (keep inquiring while suspending judgment due to equipollence, isostheneia).',
    teachingTakeaway:
      'Pyrrhonism refuses even the negative assertion "we cannot know"; it is an ongoing therapeutic suspension, not a thesis.',
    distractorAnalysis: {
      0: {
        trapName: 'Phainomena Misreading',
        whyTempting: 'Pyrrhonians follow appearances (phainomena) in daily life.',
        refutation: 'Following appearances passively without assenting to their underlying truth is not claiming infallible knowledge.',
      },
      1: {
        trapName: 'Quietism Caricature',
        whyTempting: 'Suspension of judgment sounds like quitting inquiry.',
        refutation: 'The word skeptikos literally means "inquirer"; Sextus stresses that Pyrrhonians keep investigating.',
      },
      3: {
        trapName: 'Historical Conflation',
        whyTempting: 'Pyrrho did travel to India with Alexander, sparking comparative scholarship.',
        refutation: 'The Academy was Plato’s Athenian school; Pyrrhonism is a distinct Hellenistic tradition.',
      },
    },
  },
  {
    id: 'epi-q61',
    number: 61,
    tier: 'Basic',
    subfield: 'Skepticism, Closure & Contextualism',
    topic: 'Descartes’s Cogito Foundation',
    sourceAnchor: 'René Descartes, Meditations on First Philosophy, Meditation II (1641)',
    stem: 'Why does Descartes regard "I am, I exist" as immune even to the Malicious Demon hypothesis in Meditation II?',
    options: [
      'Because sensory experience of one’s own body persists inside dreams.',
      'Because the very act of being deceived by a demon presupposes a thinking subject who is thinking and therefore exists whenever entertaining the thought.',
      'Because syllogistic deduction from "Everything that thinks exists" requires no further premise.',
      'Because God immediately reveals the truth of the Cogito before any doubt begins.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Descartes stresses in Meditation II that even if an all-powerful deceiver tricks him, "he can never bring it about that I am nothing so long as I think that I am something." The existence of the doubting/thinking self is verified within the very performance of doubting.',
    teachingTakeaway:
      'The Cogito resists hyperbolic doubt because doubting oneself to be thinking is self-verifying, not a fragile external inference.',
    distractorAnalysis: {
      0: {
        trapName: 'Bodily Survival Error',
        whyTempting: 'In ordinary life we locate ourselves via our bodies.',
        refutation: 'At the start of Meditation II, Descartes still suspends belief in having a body or senses.',
      },
      2: {
        trapName: 'Syllogism Trap',
        whyTempting: 'In the Discourse, "I think, therefore I am" looks like an enthymeme.',
        refutation: 'In the Second Replies and Meditations, Descartes denies it is a syllogism derived from a major premise; it is grasped as a self-evident simple intuition.',
      },
      3: {
        trapName: 'Premature Theology',
        whyTempting: 'Descartes proves a non-deceiving God in Meditation III.',
        refutation: 'The Cogito precedes the proof of God and must stand solely against the Evil Demon.',
      },
    },
  },
  {
    id: 'epi-q62',
    number: 62,
    tier: 'Basic',
    subfield: 'Virtue & Knowledge-First Epistemology',
    topic: 'Sosa’s AAA Virtue Architecture',
    sourceAnchor: 'Ernest Sosa, A Virtue Epistemology (2007)',
    stem: 'In Ernest Sosa’s archer analogy for epistemic evaluation, what makes a true belief "apt" rather than merely accurate and adroit?',
    options: [
      'The agent must reflectively verify that atmospheric conditions are normal before believing.',
      'The belief must be held with maximal subjective confidence (credence 1.0).',
      'The belief must have beneficial practical consequences for the community.',
      'The belief’s truth (accuracy) must manifest—and be explained by—the agent’s epistemic competence (adroitness), rather than coincidence.',
    ],
    correctIndex: 3,
    correctExplanation:
      'On Sosa’s AAA model: Accuracy = hitting the target (truth); Adroitness = shooting skillfully (epistemic competence); Aptness = hitting the target because of the skill. If a gust blows an arrow off course and another gust blows it back onto the bullseye, the shot is accurate and adroit, yet NOT apt.',
    teachingTakeaway:
      'Aptness = success because of competence—Sosa’s virtue-theoretic cure for Gettier coincidence.',
    distractorAnalysis: {
      0: {
        trapName: 'Reflective Overreach',
        whyTempting: 'Sosa also defines higher-level "reflective knowledge" requiring aptness of aptness.',
        refutation: 'Basic animal knowledge only requires first-order aptness, not reflective verification of conditions.',
      },
      1: {
        trapName: 'Cartesian Certainty Trap',
        whyTempting: 'Competence sounds like infallibility.',
        refutation: 'Skilled archers and competent knowers are fallible and need not hold credence 1.0.',
      },
      2: {
        trapName: 'Pragmatist Collapse',
        whyTempting: 'Epistemic performance evaluation sounds consequentialist.',
        refutation: 'Aptness is purely an internal-to-performance success-from-skill relation, independent of social utility.',
      },
    },
  },
  {
    id: 'epi-q63',
    number: 63,
    tier: 'Basic',
    subfield: 'Virtue & Knowledge-First Epistemology',
    topic: 'Ryle on Knowing-How vs. Knowing-That',
    sourceAnchor: 'Gilbert Ryle, The Concept of Mind, ch. 2 (1949)',
    stem: 'What is Gilbert Ryle’s core regress argument against the intellectualist claim that every skilled action ("knowing-how") reduces to contemplating a proposition ("knowing-that")?',
    options: [
      'Skilled performers rarely learn any vocabulary while practicing physical skills.',
      'Every proposition requires empirical verification before any bodily movement can begin.',
      'Non-human animals lack concepts and yet obviously possess propositional knowledge.',
      'If acting intelligently required first considering a regulative proposition, then choosing and applying the right proposition would itself be an intelligent act requiring yet another prior proposition, generating an infinite regress.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Ryle argues that intelligent rule-application cannot itself be an act of consulting rules all the way down. Selecting which maxim fits the situation and applying it intelligently is itself a piece of knowing-how; insisting that all knowing-how requires an antecedent mental recitation of knowing-that triggers a vicious regress.',
    teachingTakeaway:
      'Ryle’s regress forces intellectualists either to concede primitive know-how or explain practical grasp without infinite rule-consultation.',
    distractorAnalysis: {
      0: {
        trapName: 'Articulation Fallacy',
        whyTempting: 'Athletes often struggle to verbalize how they balance.',
        refutation: 'Ryle’s philosophical argument is a logical regress about applying rules, not a mere empirical note about verbal fluency.',
      },
      1: {
        trapName: 'Verificationist Distractor',
        whyTempting: 'Mid-century British philosophy engaged verificationism.',
        refutation: 'Ryle’s target is Cartesian "ghost in the machine" intellectualism, not empirical verification conditions.',
      },
      2: {
        trapName: 'Animal-Cognition Inversion',
        whyTempting: 'Animal skill is often cited in know-how debates.',
        refutation: 'The regress targets the structure of intelligent execution in humans too, not animal concept possession.',
      },
    },
  },
  {
    id: 'epi-q64',
    number: 64,
    tier: 'Basic',
    subfield: 'Formal & Bayesian Epistemology',
    topic: 'Bayes’s Theorem and Prior Probability',
    sourceAnchor: 'Thomas Bayes, "An Essay towards solving a Problem in the Doctrine of Chances" (1763)',
    stem: 'Suppose a diagnostic test for a rare condition (prevalence 1 in 1,000) has a 99% true-positive rate and a 5% false-positive rate. Why is a Bayesian agent’s posterior probability that a randomly tested person with a positive result actually has the condition far below 95%?',
    options: [
      'Because Bayesian updating forbids using medical statistics as evidence.',
      'Because the very low prior probability (base rate) of the condition means false positives from the vast healthy population outnumber true positives.',
      'Because the false-positive rate must always be subtracted directly from 100% regardless of base rate.',
      'Because probabilities of mutually exclusive hypotheses need not sum to 1.',
    ],
    correctIndex: 1,
    correctExplanation:
      'By Bayes’s theorem, P(H|E) = [P(E|H)P(H)] / P(E). Out of 1,000 people, roughly 1 sick person tests positive, whereas 5% of 999 healthy people (~50 people) also test positive. Ignoring P(H)—the base-rate fallacy—overestimates P(H|E), which is actually around 1.9%.',
    teachingTakeaway:
      'Posterior odds equal prior odds times the likelihood ratio; ignoring priors produces the classic base-rate fallacy.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Statistical Strawman',
        whyTempting: 'Subjective Bayesians call credences personal degrees of belief.',
        refutation: 'Bayesians eagerly incorporate objective frequencies via likelihoods and calibration.',
      },
      2: {
        trapName: 'Likelihood Inversion Fallacy',
        whyTempting: 'Many confuse P(+|healthy) = 0.05 with P(healthy|+) = 0.05.',
        refutation: 'Confusing P(E|~H) with P(~H|E) is the inverse conditional (prosecutor’s) fallacy.',
      },
      3: {
        trapName: 'Axiom Violation',
        whyTempting: 'Non-Bayesian ranking systems relax additivity.',
        refutation: 'Standard Kolmogorov probability requires mutually exclusive exhaustive hypotheses to sum to 1.',
      },
    },
  },
  {
    id: 'epi-q65',
    number: 65,
    tier: 'Basic',
    subfield: 'Formal & Bayesian Epistemology',
    topic: 'Bayesian Conditionalization',
    sourceAnchor: 'Richard Jeffrey, The Logic of Decision (1965); Paul Teller (1973)',
    stem: 'Under standard Bayesian Conditionalization, when an agent learns a proposition E with certainty, how should her new credence P_new(H) in hypothesis H relate to her prior probability distribution P_old?',
    options: [
      'P_new(H) becomes equal to P_old(H) + P_old(E).',
      'P_new(H) resets to 0.5 until a second independent experiment is run.',
      'P_new(H) is set equal to the old conditional probability P_old(H | E).',
      'P_new(H) remains permanently unchanged unless H entails ~E.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Strict Bayesian Conditionalization prescribes setting your posterior credence in H upon learning E (and nothing stronger) equal to your prior conditional credence P_old(H | E) = P_old(H & E) / P_old(E), provided P_old(E) > 0.',
    teachingTakeaway:
      'Conditionalization turns static prior conditional commitments into dynamic belief-revision rules.',
    distractorAnalysis: {
      0: {
        trapName: 'Additive Arithmetic Error',
        whyTempting: 'Adding probabilities is used for disjoint events.',
        refutation: 'Adding P(H) + P(E) can easily exceed 1 and ignores correlation between H and E.',
      },
      1: {
        trapName: 'Indifference Reset Trap',
        whyTempting: 'The Principle of Indifference assigns equal priors before evidence.',
        refutation: 'Conditionalization explicitly preserves prior structure rather than wiping memory back to 0.5.',
      },
      3: {
        trapName: 'Deductivist Rigidity',
        whyTempting: 'Popperian falsificationism emphasizes deductive refutation.',
        refutation: 'Bayesian learning incrementally raises or lowers credences based on probabilistic support, not merely falsification.',
      },
    },
  },
  {
    id: 'epi-q66',
    number: 66,
    tier: 'Basic',
    subfield: 'Social Epistemology, Testimony & Disagreement',
    topic: 'Epistemic Bubbles vs. Echo Chambers',
    sourceAnchor: 'C. Thi Nguyen, "Echo Chambers and Epistemic Bubbles," Episteme (2020)',
    stem: 'According to C. Thi Nguyen, what is the critical structural difference between an epistemic bubble and an echo chamber?',
    options: [
      'An epistemic bubble merely omits outside voices by accident or filtering, whereas an echo chamber actively discredits outsiders in advance so that counter-evidence reinforces insiders’ distrust.',
      'An epistemic bubble exists only online, whereas an echo chamber exists only in political parties.',
      'An echo chamber contains false beliefs, whereas an epistemic bubble contains only true beliefs.',
      'An epistemic bubble blocks distrust of experts, whereas an echo chamber destroys testimonial reductionism.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Nguyen distinguishes bubbles (mere social structures of omission/coverage failure, easily popped by exposure to missed evidence) from echo chambers (trust-manipulation structures that preemptively inoculate members to treat disagreement from outsiders as proof of malice or conspiracy).',
    teachingTakeaway:
      'Popping an epistemic bubble takes exposure; escaping an echo chamber requires rebuilding trust.',
    distractorAnalysis: {
      1: {
        trapName: 'Medium Stereotype',
        whyTempting: 'Social media algorithms famously create filter bubbles.',
        refutation: 'Both phenomena occur offline (e.g., isolated neighborhoods, cults, partisan talk radio) as well as online.',
      },
      2: {
        trapName: 'Veritistic Misclassification',
        whyTempting: 'We worry about bubbles because they distort truth.',
        refutation: 'Even a bubble of mostly true beliefs is fragile by omission, and the defining difference lies in omission vs active distrust-inoculation.',
      },
      3: {
        trapName: 'Jargon Scramble',
        whyTempting: 'Both involve trust in testimony.',
        refutation: 'Echo chambers exploit testimony asymmetrically rather than refuting philosophical theories of testimonial reductionism.',
      },
    },
  },
  {
    id: 'epi-q67',
    number: 67,
    tier: 'Basic',
    subfield: 'Social Epistemology, Testimony & Disagreement',
    topic: 'Conciliationism vs. Steadfastness',
    sourceAnchor: 'David Christensen, "Epistemology of Disagreement: The Good News" (2007); Adam Elga (2007)',
    stem: 'You and a colleague whom you justifiably regard as your epistemic peer (equally informed and equally competent) independently split a restaurant bill in your heads and get different answers. What does Conciliationism require you to do upon discovering the disagreement?',
    options: [
      'Trust your private intuition completely because you have first-person access to your mental steps.',
      'Lower your confidence in your original answer (moving toward your peer’s figure or suspending judgment) because the peer’s disagreement is higher-order evidence of possible error.',
      'Conclude that arithmetic truths are socially relative rather than objective.',
      'Immediately reject the peer as cognitively incompetent solely because they disagree with you.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Christensen’s classic restaurant-bill case, discovering an epistemic peer disagrees gives you reason to doubt your reliability on this occasion. Conciliationism demands epistemic compromise—reducing confidence rather than remaining steadfast—and strictly forbids demoting a peer merely to protect your own answer ("independence").',
    teachingTakeaway:
      'Conciliationism treats peer disagreement as higher-order evidence that symmetrically undermines both parties’ initial confidence.',
    distractorAnalysis: {
      0: {
        trapName: 'First-Person Privilege Trap',
        whyTempting: 'Your own arithmetic felt completely clear to you.',
        refutation: 'Conciliationists argue your peer had the exact same kind of first-person clarity, so privilege begs the question.',
      },
      2: {
        trapName: 'Relativist Leap',
        whyTempting: 'Disagreement sometimes triggers relativism in value domains.',
        refutation: 'Peer disagreement epistemology presupposes an objective fact about the bill and asks how rational agents should adjust credences.',
      },
      3: {
        trapName: 'Bootstrapped Demotion',
        whyTempting: 'If you are right, they must have made a mistake.',
        refutation: 'Demoting a peer solely on the basis of the disputed judgment violates Christensen’s Independence Principle.',
      },
    },
  },
  {
    id: 'epi-q68',
    number: 68,
    tier: 'Basic',
    subfield: 'Perception, A Priori & Epistemic Norms',
    topic: 'Kant’s Synthetic A Priori',
    sourceAnchor: 'Immanuel Kant, Critique of Pure Reason, Introduction (B10–B20, 1787)',
    stem: 'Why did Kant classify mathematical truths like "7 + 5 = 12" and geometric axioms as synthetic a priori rather than analytic a priori?',
    options: [
      'Because the concept of 12 is not already contained inside the concepts of 7, 5, and addition, yet the necessity and universality of the equation cannot derive from empirical observation.',
      'Because humans discover arithmetic solely by counting pebbles and memorizing averages.',
      'Because mathematical statements are arbitrary stipulations whose truth-values change across cultures.',
      'Because "synthetic" means "empirically probable" in Kant’s critical terminology.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Kant splits metaphysical/semantic structure (analytic vs synthetic) from epistemic justification (a priori vs a posteriori). "7 + 5 = 12" is synthetic because 12 goes beyond analyzing 7 + 5 (requiring pure intuition/synthesis), yet a priori because it holds with strict necessity and universality independent of sensory induction.',
    teachingTakeaway:
      'Kant broke Hume’s Fork by separating the a priori/a posteriori axis from the analytic/synthetic axis.',
    distractorAnalysis: {
      1: {
        trapName: 'Millian Empiricism Swap',
        whyTempting: 'J.S. Mill later claimed arithmetic is inductive/empirical.',
        refutation: 'Kant explicitly rejects empiricism about arithmetic because experience never yields strict necessity.',
      },
      2: {
        trapName: 'Conventionalist Caricature',
        whyTempting: 'Logical positivists later treated a priori truths as linguistic conventions.',
        refutation: 'Kant treats mathematical necessity as rooted in the pure forms of human sensibility (space and time), not arbitrary convention.',
      },
      3: {
        trapName: 'Terminology Conflation',
        whyTempting: 'Empirical claims are indeed synthetic.',
        refutation: 'For Kant, "synthetic" means ampliative (predicate adds content outside subject concept), not "empirical."',
      },
    },
  },
  {
    id: 'epi-q69',
    number: 69,
    tier: 'Basic',
    subfield: 'Perception, A Priori & Epistemic Norms',
    topic: 'Memory Preservationism vs. Generativism',
    sourceAnchor: 'Tyler Burge, "Content Preservation" (1993); Jennifer Lackey, "Why Memory Really Is Generative" (2005)',
    stem: 'What is the core thesis of pure preservationism in the epistemology of memory?',
    options: [
      'Memory actively creates brand-new perceptual justification whenever we reminisce vividly.',
      'Remembered beliefs are justified only if you can still recall the original arguments or perceptions that supported them.',
      'Memory never preserves justification; every remembered proposition must be re-proved from scratch.',
      'Memory only transmits or preserves justification a belief already possessed when originally formed; it cannot generate justification where none existed.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Pure preservationism holds that memory is an epistemic conduit, not an original source like perception: if S was justified in believing p at t1, memory preserves that status at t2—and if S was unjustified at t1, merely storing and recalling p cannot make S justified at t2.',
    teachingTakeaway:
      'Preservationism treats memory like testimony from your past self: garbage in, garbage out.',
    distractorAnalysis: {
      0: {
        trapName: 'Generativist View',
        whyTempting: 'Generativism is the direct rival theory.',
        refutation: 'Creating new justification from memory is precisely what preservationism denies.',
      },
      1: {
        trapName: 'Accessibilist Over-Demand',
        whyTempting: 'Forgetting your original evidence feels worrying.',
        refutation: 'Preservationism was specifically designed to explain how we retain knowledge (like historical dates) even after forgetting where we learned it.',
      },
      2: {
        trapName: 'Mnemonic Skepticism',
        whyTempting: 'Extreme skeptics doubt past experience.',
        refutation: 'Preservationists affirm that memory routinely preserves justified belief and knowledge.',
      },
    },
  },
  {
    id: 'epi-q70',
    number: 70,
    tier: 'Intermediate',
    subfield: 'Classical & Pramana Epistemology',
    topic: 'Dignāga’s Apoha Semantics',
    sourceAnchor: 'Dignāga, Pramāṇasamuccaya ch. 5 (c. 500 CE); Dharmakīrti, Pramāṇavārttika I',
    stem: 'How does Dignāga’s apoha (exclusion) theory explain general words like "cow" without admitting real Platonic or Nyāya universals (sāmānya)?',
    options: [
      'A word refers to an eternal abstract essence hovering inside each individual animal.',
      'A word has no semantic function at all and is purely an emotional cry.',
      'A word denotes conceptually by excluding what it is not ("not non-cow"), coordinating mental constructs to serve practical action without positing real universals in nature.',
      'A word literally names the single non-conceptual particular (svalakṣaṇa) directly.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Buddhist nominalists reject Nyāya-Vaiśeṣika real universals (jāti/sāmānya) as metaphysically incoherent. Dignāga’s apoha theory holds that conceptual terms operate negatively via anyāpoha ("exclusion of the other"): "cow" picks out whatever falls outside the class of non-cows, explaining shared linguistic practice without reifying universals.',
    teachingTakeaway:
      'Apoha pairs radical ontological nominalism (only particulars exist) with conceptual pragmatism (words carve via exclusion).',
    distractorAnalysis: {
      0: {
        trapName: 'Nyāya-Vaiśeṣika Realism',
        whyTempting: 'Nyāya explicitly posits real universals (gotva, "cowness") inhering in particulars.',
        refutation: 'Dignāga invented apoha specifically to refute Nyāya-Mīmāṃsā universal realism.',
      },
      1: {
        trapName: 'Semantic Nihilism',
        whyTempting: 'Buddhists say concepts distort ultimate reality (paramārtha).',
        refutation: 'Dignāga accounts for reliable conventional communication and inference (anumāna), not semantic nihilism.',
      },
      3: {
        trapName: 'Pratyakṣa-Śabda Collapse',
        whyTempting: 'For Dharmakīrti and Dignāga, only svalakṣaṇas are ultimately real.',
        refutation: 'Unique momentary particulars (svalakṣaṇa) are ineffable and grasped only by non-conceptual perception (pratyakṣa), never directly named by words.',
      },
    },
  },
  {
    id: 'epi-q71',
    number: 71,
    tier: 'Intermediate',
    subfield: 'Classical & Pramana Epistemology',
    topic: 'Svalakṣaṇa vs. Sāmānyalakṣaṇa',
    sourceAnchor: 'Dharmakīrti, Nyāyabindu I.12–17; Pramāṇavārttika III',
    stem: 'In Dharmakīrti’s two-pramāṇa system, why is the object of inference (anumāna) restricted to sāmānyalakṣaṇa (universal-characterized), whereas perception (pratyakṣa) grasps only svalakṣaṇa (unique particular)?',
    options: [
      'Because inference works faster than perception and skips sensory details for convenience.',
      'Because perception accesses timeless unchanging Platonic forms while inference tracks fluctuating matter.',
      'Because only svalakṣaṇa is causally efficacious (arthakriyāsāmartha) and momentary, so conceptual inference—which operates through general signs and exclusions—cannot grasp raw causal particularity.',
      'Because Dharmakīrti follows Nyāya in holding that perception grasps real universals alongside substances.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Dharmakīrti enforces a strict division of epistemic labor (pramāṇa-vyavasthā) rather than Nyāya’s convergence (pramāṇa-saṃplava): the real is strictly the causally potent momentary particular (svalakṣaṇa), grasped only by non-conceptual perception; inference deals in constructed generalities (sāmānyalakṣaṇa) via concepts/apoha.',
    teachingTakeaway:
      'Dharmakīrti matches two irreducible pramāṇas to two strictly disjoint epistemic domains: real particulars vs. conceptual generalities.',
    distractorAnalysis: {
      0: {
        trapName: 'Speed Heuristic',
        whyTempting: 'Perception feels fast, inference deliberate.',
        refutation: 'The divide rests on metaphysics of causal efficacy and conceptual mediation, not cognitive speed.',
      },
      1: {
        trapName: 'Inverted Platonism',
        whyTempting: 'In Plato, intellect grasps Forms and senses grasp particulars.',
        refutation: 'Dharmakīrti inverts Plato: raw sensory particularity is ultimately real, while general forms are mental constructions.',
      },
      3: {
        trapName: 'Nyāya-Buddhist Syncretism',
        whyTempting: 'Nyāya famously allows different pramāṇas to verify the same object (pramāṇa-saṃplava).',
        refutation: 'Dharmakīrti sharply opposes Nyāya by defending strict domain separation (pramāṇa-vyavasthā).',
      },
    },
  },
  {
    id: 'epi-q72',
    number: 72,
    tier: 'Intermediate',
    subfield: 'Classical & Pramana Epistemology',
    topic: 'Akhyāti vs. Anyathākhyāti Theories of Error',
    sourceAnchor: 'Prabhākara Mīmāṃsā vs. Nyāya (Khyātivāda debates; Jayanta, Nyāyamañjarī)',
    stem: 'When someone mistakes a shiny piece of mother-of-pearl (śukti) for silver (rajata), how does Prabhākara’s akhyātivāda (non-apprehension theory) avoid admitting that error projects a single false representational content?',
    options: [
      'By claiming the mother-of-pearl briefly transforms physically into real silver.',
      'By holding that the silver is a newly created mental illusion residing inside the skull.',
      'By treating silver as an unreal nothingness (asat) somehow directly seen by the eyes.',
      'By splitting the mistake into two intrinsically valid cognitions—a perception ("this shiny thing") and a memory ("silver")—coupled with a mere failure to notice the difference (akhyāti) between them.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Prabhākara preserves his strict view that every genuine awareness is intrinsically valid (svataḥ prāmāṇya): "error" is not a positive mis-presentation of X as Y (Nyāya’s anyathākhyāti), nor an inexplicable projection (Advaita’s anirvacanīyakhyāti), but two individually valid states—perceiving "this" and remembering "silver"—whose distinction goes unnoticed (bhedāgraha).',
    teachingTakeaway:
      'Prabhākara preserves intrinsic infallibility of individual cognitions by turning illusion into an omission between perception and memory.',
    distractorAnalysis: {
      0: {
        trapName: 'Satkārya / Quintescence Confusion',
        whyTempting: 'Rāmānuja’s satkhyāti claims real silver elements are mixed in.',
        refutation: 'Prabhākara denies actual silver is present in the shell; the silver comes from memory.',
      },
      1: {
        trapName: 'Ātmakhyāti (Yogācāra)',
        whyTempting: 'Yogācāra idealists explain error as an internal mental form appearing external.',
        refutation: 'Mīmāṃsā and Nyāya are external-world realists who sharply reject Yogācāra ātmakhyāti.',
      },
      2: {
        trapName: 'Asatkhyāti (Mādhyamaka)',
        whyTempting: 'Asatkhyāti explains error as perceiving the nonexistent.',
        refutation: 'Nyāya and Prabhākara both insist cognition cannot take absolute non-being as an intentional object.',
      },
    },
  },
  {
    id: 'epi-q73',
    number: 73,
    tier: 'Intermediate',
    subfield: 'Classical & Pramana Epistemology',
    topic: 'Anupalabdhi (Non-Apprehension)',
    sourceAnchor: 'Kumārila Bhaṭṭa, Ślokavārttika (Abhāva section); Dharmarāja Adhvarīndra, Vedāntaparibhāṣā ch. 6',
    stem: 'When you look into a well-lit empty room and immediately know "There is no elephant in this room," why do Bhāṭṭa Mīmāṃsakas and Advaita Vedāntins invoke anupalabdhi (non-apprehension) as a sixth pramāṇa rather than ordinary perception?',
    options: [
      'Because absence (abhāva) cannot enter into physical sense-organ contact (sannikarṣa), so knowledge of an absence requires recognizing that an elephant would have been perceived had it been present (yogya-anupalabdhi).',
      'Because elephants are invisible unless illuminated by Vedic ritual fire.',
      'Because perception can only grasp universal properties, never spatial absences or emptiness.',
      'Because non-existence is an empty illusion that cannot ever be known truly.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Nyāya maintains that sense-organs grasp absence via a special relation (viśeṣaṇatā) with the floor, whereas Bhāṭṭa Mīmāṃsā and Advaita argue that absence is not an entity capable of physical contact with an eye. Thus, knowing an absence requires yogya-anupalabdhi—appropriate non-perception under conditions where the object would have been perceived if present.',
    teachingTakeaway:
      'Counterfactual appropriateness ("if X were here, I would see X") turns mere non-seeing into knowledge of absence.',
    distractorAnalysis: {
      1: {
        trapName: 'Ritualistic Parody',
        whyTempting: 'Mīmāṃsā is famous for Vedic ritual exegesis.',
        refutation: 'The debate over anupalabdhi is a rigorous secular epistemological dispute about how negative facts are known.',
      },
      2: {
        trapName: 'Buddhist Flip',
        whyTempting: 'Dharmakīrti reduces anupalabdhi to inference from the perception of the bare locus.',
        refutation: 'Neither Bhāṭṭas nor Advaitins deny perceptual grasp of particulars; they doubt sense-contact with non-being.',
      },
      3: {
        trapName: 'Parmenidean Denial',
        whyTempting: 'Parmenides denied non-being is thinkable.',
        refutation: 'Bhāṭṭas and Advaitins explicitly affirm that absences are genuinely known—via anupalabdhi.',
      },
    },
  },
  {
    id: 'epi-q74',
    number: 74,
    tier: 'Intermediate',
    subfield: 'Justification & Epistemic Architecture',
    topic: 'Haack’s Foundherentism',
    sourceAnchor: 'Susan Haack, Evidence and Inquiry (1993)',
    stem: 'In Susan Haack’s crossword puzzle analogy for Foundherentism, what do the clues and the already filled-in intersecting words represent respectively?',
    options: [
      'Clues represent deductive logic; intersecting words represent social testimony.',
      'Clues represent experiential evidence grounding entries from the outside, while intersecting entries represent mutual coherentist support among beliefs.',
      'Clues represent infallible Cartesian axioms; intersecting words represent pragmatic desires.',
      'Clues represent sensory illusions; intersecting words represent evolutionary biases.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Haack’s Foundherentism bridges foundationalism and coherentism: clues anchor the crossword in experiential input (so beliefs cannot float free of the world, avoiding BonJour’s isolation problem), while intersecting entries constrain and reinforce one another reciprocally (permitting mutual support without strict one-way foundational hierarchy).',
    teachingTakeaway:
      'Foundherentism allows bidirectional reinforcement among beliefs while remaining anchored by empirical "clues."',
    distractorAnalysis: {
      0: {
        trapName: 'Narrowing Clues',
        whyTempting: 'Crossword clues are literally verbal hints.',
        refutation: 'In Haack’s philosophical analogy, clues stand for the agent’s direct experiential evidence.',
      },
      2: {
        trapName: 'Cartesian Hybrid Error',
        whyTempting: 'Foundationalism is often caricatured as infallible.',
        refutation: 'Haack rejects infallible foundations: just as a tentatively penciled crossword entry can be erased if intersections clash, empirical clues are fallible and revisable.',
      },
      3: {
        trapName: 'Debunking Swap',
        whyTempting: 'Biases do shape webs of belief.',
        refutation: 'The analogy models positive epistemic justification, not cognitive distortion.',
      },
    },
  },
  {
    id: 'epi-q75',
    number: 75,
    tier: 'Intermediate',
    subfield: 'Justification & Epistemic Architecture',
    topic: 'Klein’s Infinitism',
    sourceAnchor: 'Peter Klein, "Human Knowledge and the Infinite Regress of Reasons" (1999)',
    stem: 'How does Peter Klein defend infinitism against the standard objection that finite human minds cannot explicitly hold an infinite number of beliefs in memory?',
    options: [
      'By distinguishing being propositionally justified (there exists an infinite non-repeating chain of reasons available) from having actively articulated every reason in conscious memory; an agent only needs the disposition to produce further reasons when challenged.',
      'By proving that the brain actually contains infinitely many neurons encoding infinitely many propositions.',
      'By redefining "infinite" to mean a closed loop of at least ten mutually supporting reasons.',
      'By abandoning doxastic justification and conceding skepticism about all everyday beliefs.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Klein’s infinitism relies on two constraints: Principle of Avoiding Circularity (PAC) and Principle of Avoiding Arbitrariness (PAA). Finite minds need not store infinitely many completed beliefs consciously—just as we know infinitely many arithmetic sums dispositionally—so long as reasons are non-repeating and indefinitely extendable on demand.',
    teachingTakeaway:
      'Infinitism turns justification from a finished static warehouse into an open-ended, non-circular capacity to keep giving reasons.',
    distractorAnalysis: {
      1: {
        trapName: 'Neuro-Infinity Absurdity',
        whyTempting: 'Critics often attack infinitism as psychologically impossible.',
        refutation: 'Klein accepts human brains are finite and defends infinitism via dispositional availability rather than infinite occurrent storage.',
      },
      2: {
        trapName: 'Circularity Collapse',
        whyTempting: 'Ten-step loops feel hard to notice.',
        refutation: 'Any closed loop violates Klein’s Principle of Avoiding Circularity (PAC).',
      },
      3: {
        trapName: 'Skeptical Concession',
        whyTempting: 'Agrippa uses infinite regress as a skeptical horn.',
        refutation: 'Klein treats the regress horn as a constructive anti-skeptical structure, not a defeat.',
      },
    },
  },
  {
    id: 'epi-q76',
    number: 76,
    tier: 'Intermediate',
    subfield: 'Justification & Epistemic Architecture',
    topic: 'BonJour’s Isolation Objection to Coherentism',
    sourceAnchor: 'Laurence BonJour, The Structure of Empirical Knowledge (1985)',
    stem: 'What is the "Isolation (or Input) Objection" raised against pure coherentism?',
    options: [
      'Coherentism forbids scientists from collaborating across laboratories.',
      'If justification depends solely on internal coherence among beliefs, an airtight fairy tale or hallucinated dream-system could be maximally coherent yet completely detached from empirical reality.',
      'Coherentism entails that only one individual mind can hold true beliefs.',
      'Coherentism cannot distinguish Modus Ponens from affirming the consequent.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Pure coherentism struggles to explain how external reality constrains our belief system. Without some non-doxastic experiential input (which BonJour initially tried to fix via his "Observation Requirement" before later converting back to foundationalism), internally consistent fiction could rank equally justified with science.',
    teachingTakeaway:
      'Internal consistency alone cannot guarantee contact with the world—the central vulnerability of pure coherentism.',
    distractorAnalysis: {
      0: {
        trapName: 'Literal Social Isolation',
        whyTempting: 'The word "isolation" has an everyday social sense.',
        refutation: 'Epistemic isolation means cut off from extra-doxastic reality/experience, not cut off from colleagues.',
      },
      2: {
        trapName: 'Solipsism Confusion',
        whyTempting: 'Descartes worried about solipsism briefly.',
        refutation: 'A coherent belief web can include beliefs about other minds; the issue is world-to-belief anchoring.',
      },
      3: {
        trapName: 'Logical Competence Error',
        whyTempting: 'Coherence involves logical consistency.',
        refutation: 'Coherentists routinely enforce standard deductive and probabilistic coherence rules.',
      },
    },
  },
  {
    id: 'epi-q77',
    number: 77,
    tier: 'Intermediate',
    subfield: 'Justification & Epistemic Architecture',
    topic: 'Modest vs. Classical Foundationalism',
    sourceAnchor: 'James Pryor (2000); William Alston, "Two Types of Foundationalism" (1976)',
    stem: 'How does "modest" (fallibilist) foundationalism differ from "classical" Cartesian foundationalism regarding basic beliefs?',
    options: [
      'Modest foundationalism abolishes basic beliefs altogether and endorses infinitism.',
      'Modest foundationalism claims only testimony—never perception—can be basic.',
      'Modest foundationalism allows basic beliefs to be fallible and defeasible (defeated by further evidence) while still conferring non-inferential prima facie justification.',
      'Classical foundationalism denies that deductive reasoning preserves certainty.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Classical foundationalism required basic beliefs to be infallible, indubitable, or incorrigible (like "I seem to see red"), making it nearly impossible to bridge to external physical objects. Modest foundationalism accepts fallible, defeasible basic beliefs about ordinary surroundings (e.g., "There is a red cup here") provided no defeaters are present.',
    teachingTakeaway:
      'Modest foundationalism trades Cartesian infallibility for prima facie, defeasible basic justification.',
    distractorAnalysis: {
      0: {
        trapName: 'Architecture Collapse',
        whyTempting: 'Dropping infallibility weakens the foundation.',
        refutation: 'Foundationalism requires non-inferential justification, not infallibility.',
      },
      1: {
        trapName: 'Source Inversion',
        whyTempting: 'Reid championed non-inferential trust in testimony too.',
        refutation: 'Modest foundationalists primarily treat ordinary perceptual beliefs (not solely testimony) as basic.',
      },
      3: {
        trapName: 'Deductive Mischaracterization',
        whyTempting: 'Classical foundationalists held strict views on bridge rules.',
        refutation: 'Descartes and classical rationalists prized deductive certainty above all.',
      },
    },
  },
  {
    id: 'epi-q78',
    number: 78,
    tier: 'Intermediate',
    subfield: 'Gettier, Luck & Modal Epistemology',
    topic: 'Dretske’s Relevant Alternatives',
    sourceAnchor: 'Fred Dretske, "Epistemic Operators," Journal of Philosophy (1970)',
    stem: 'In Fred Dretske’s famous zoo example, you look into a zebra pen at a reputable zoo and form the belief "That is a zebra," without checking whether the animal is a cleverly disguised mule. Why does Dretske conclude you STILL know it is a zebra, even though you don’t know it isn’t a disguised mule?',
    options: [
      'Because "being a zebra" does not logically entail "not being a cleverly disguised mule."',
      'Because you must have unconsciously tested the stripes with chemical solvent.',
      'Because knowing requires eliminating every logically conceivable hypothesis.',
      'Because "cleverly disguised mule" is an irrelevant alternative in ordinary zoo contexts, and epistemic closure fails across heavyweight skeptical or irrelevant possibilities.',
    ],
    correctIndex: 3,
    correctExplanation:
      'On Dretske’s Relevant Alternatives theory, knowing p requires ruling out all *relevant* alternatives to p, not every logical possibility. In an ordinary zoo, disguised mules are not relevant alternatives; yet if someone explicitly asks "Do you know it’s not a disguised mule?", that alternative becomes relevant (and your visual evidence can’t rule it out), yielding a famous rejection of unrestricted epistemic closure.',
    teachingTakeaway:
      'Dretske’s relevant-alternatives model saves everyday knowledge at the cost of rejecting full epistemic closure.',
    distractorAnalysis: {
      0: {
        trapName: 'Entailment Denial',
        whyTempting: 'Closure requires knowing known entailments.',
        refutation: 'Being a zebra blatantly entails not being a mule; Dretske accepts the entailment and instead rejects closure of knowledge across it.',
      },
      1: {
        trapName: 'Hidden Evidence Fabrication',
        whyTempting: 'Chemical testing would solve the mule possibility.',
        refutation: 'Dretske’s case explicitly stipulates you only looked visually and did no extra test.',
      },
      2: {
        trapName: 'Infallibilist Standard',
        whyTempting: 'Skeptics say knowledge must rule out every logical possibility.',
        refutation: 'Relevant Alternatives was invented precisely to oppose universal eliminationism.',
      },
    },
  },
  {
    id: 'epi-q79',
    number: 79,
    tier: 'Intermediate',
    subfield: 'Gettier, Luck & Modal Epistemology',
    topic: 'Tom Grabit and Misleading Defeaters',
    sourceAnchor: 'Keith Lehrer and Thomas Paxson, "Knowledge: Undefeated Justified True Belief" (1969)',
    stem: 'In Keith Lehrer and Thomas Paxson’s Tom Grabit case, you see Tom steal a library book. Unknown to you, Tom’s mother tells police that Tom was out of town and his identical twin John stole it—except Tom has no twin, and his mother is lying delusionally. What does this case show against simple "no-defeaters" accounts of knowledge?',
    options: [
      'That perceptual evidence is never sufficient to accuse anyone of theft.',
      'That memory of identical twins automatically defeats visual recognition.',
      'That all defeaters must be psychologically believed by the knower to count.',
      'That an unpossessed "misleading defeater" (a false testimonial claim you never heard) threatens to strip you of genuine knowledge unless defeasibility distinguishes genuine defeaters from misleading ones.',
    ],
    correctIndex: 3,
    correctExplanation:
      'You genuinely saw Tom steal the book and know he did. Yet if knowledge required the absence of ANY proposition that, if added to your evidence, would undermine justification, the mother’s unpossessed false statement would defeat your knowledge! Thus, Lehrer and Paxson restrict knowledge-defeating conditions to non-misleading defeaters.',
    teachingTakeaway:
      'External "misleading defeaters" force defeasibility theories into delicate distinctions so false rumors don’t erase real knowledge.',
    distractorAnalysis: {
      0: {
        trapName: 'Eyewitness Skepticism',
        whyTempting: 'Eyewitness testimony is empirically fallible in courts.',
        refutation: 'The philosophical point assumes reliable clear perception of Tom; the anomaly comes from the mother’s unheard false story.',
      },
      1: {
        trapName: 'Twin Possibility Inflation',
        whyTempting: 'Twins appear in several Gettier/modal scenarios.',
        refutation: 'Here Tom does NOT actually have a twin—that’s why the mother’s claim is a *misleading* defeater.',
      },
      2: {
        trapName: 'Pure Internalist Retreat',
        whyTempting: 'If you never heard the mother, internalists say you remain justified.',
        refutation: 'Lehrer and Paxson’s puzzle targets *external* factual defeaters, showing pure internalism doesn’t capture Gettier cases while naive external defeaters over-defeat.',
      },
    },
  },
  {
    id: 'epi-q80',
    number: 80,
    tier: 'Intermediate',
    subfield: 'Gettier, Luck & Modal Epistemology',
    topic: 'Intervening vs. Environmental Luck',
    sourceAnchor: 'Duncan Pritchard, "Anti-Luck Virtue Epistemology," Journal of Philosophy (2012)',
    stem: 'How does the epistemic structure of Ginet’s Fake Barn County differ from Russell’s Stopped Clock or Gettier’s original cases?',
    options: [
      'In Fake Barn County, the observer uses false testimonial premises rather than perception.',
      'In Fake Barn County, the observer violates Bayesian conditionalization.',
      'Fake Barn County exhibits environmental luck (your cognitive connection to the real barn is normal, yet nearby fakes make falsity easy), whereas Stopped Clock exhibits intervening luck (something actually broke between evidence and fact, then luck rescued truth).',
      'Fake Barn County shows that perceptual beliefs cannot be justified without reflective check.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Pritchard distinguishes intervening epistemic luck (a mishap severs the normal cognitive link, as in a stopped clock or sheep-shaped rock, and a second coincidence restores truth) from environmental epistemic luck (Henry sees the one real barn properly, nothing goes wrong inside the causal link, yet surrounding facades put him at extreme modal risk).',
    teachingTakeaway:
      'Virtue epistemology handles intervening luck well, while modal safety handles environmental luck better—motivating hybrid views.',
    distractorAnalysis: {
      0: {
        trapName: 'Source Mix-Up',
        whyTempting: 'Gettier’s Smith/Jones case uses inference/testimony.',
        refutation: 'Henry in Fake Barn County relies purely on direct clear vision.',
      },
      1: {
        trapName: 'Formal Projection',
        whyTempting: 'High fake proportions suggest low prior probability.',
        refutation: 'Henry has no evidence that he entered Fake Barn County, so he violates no Bayesian updating rule.',
      },
      3: {
        trapName: 'Internalist Overreaction',
        whyTempting: 'Inspecting the barn closely would reveal it’s real.',
        refutation: 'Standard virtue theorists like Sosa actually grant Henry *animal knowledge* here while denying reflective knowledge.',
      },
    },
  },
  {
    id: 'epi-q81',
    number: 81,
    tier: 'Intermediate',
    subfield: 'Skepticism, Closure & Contextualism',
    topic: 'Agrippa’s Five Modes',
    sourceAnchor: 'Sextus Empiricus, Outlines of Pyrrhonism I.164–177',
    stem: 'Before the modern three-horned Agrippan Trilemma (regress, circle, arbitrary assumption), Sextus Empiricus listed Five Modes of Agrippa. Which two additional modes trigger the three-horned regress in the first place?',
    options: [
      'The Mode from Divine Revelation and the Mode from Mathematical Paradox.',
      'The Mode from Dispute/Disagreement (diaphōnia) and the Mode from Relativity (pros ti).',
      'The Mode from Conceivability and the Mode from Memory Decay.',
      'The Mode from Inductive Underdetermination and the Mode from Pragmatic Cost.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Agrippa’s Five Modes open with Dispute (experts and schools conflict interminably) and Relativity (things appear differently relative to perceiver, circumstance, and vantage point). When a dogmatist tries to adjudicate those conflicts by giving reasons, the Three Structural Modes (infinite regress, circularity, unsupported hypothesis) trap every reply.',
    teachingTakeaway:
      'Dispute and Relativity force the demand for justification; Regress, Circularity, and Hypothesis prevent satisfying it.',
    distractorAnalysis: {
      0: {
        trapName: 'Modern/Medieval Insertion',
        whyTempting: 'Theology and logic paradoxes are famous epistemological topics.',
        refutation: 'Neither appears in Sextus’s Five Modes of Agrippa.',
      },
      2: {
        trapName: 'Cartesian Drift',
        whyTempting: 'Descartes uses conceivability (evil demon) and memory worries.',
        refutation: 'Pyrrhonian modes rely on observed disagreement and perceptual relativity rather than Cartesian hyperbolic scenarios.',
      },
      3: {
        trapName: 'Contemporary Jargon Swap',
        whyTempting: 'Underdetermination and pragmatic stakes resemble skeptical triggers.',
        refutation: 'Those belong to Quine/philosophy of science and contextualism, not Agrippa’s Five Modes.',
      },
    },
  },
  {
    id: 'epi-q82',
    number: 82,
    tier: 'Intermediate',
    subfield: 'Skepticism, Closure & Contextualism',
    topic: 'Wittgenstein’s Hinge Propositions',
    sourceAnchor: 'Ludwig Wittgenstein, On Certainty §§94–99, §§341–344 (1969)',
    stem: 'In On Certainty, when Wittgenstein writes that "the questions that we raise and our doubts depend on the fact that some propositions are exempt from doubt, are as it were like hinges on which those turn," what is his core claim about "hinge" propositions like "I have two hands" or "The Earth existed long before my birth"?',
    options: [
      'That doubt and justification themselves presuppose an ungrounded background framework of basic certainties that cannot coherently be tested as ordinary empirical hypotheses.',
      'That hinge propositions are known via infallible Cartesian introspection.',
      'That hinge propositions are analytic truths true purely by dictionary definition.',
      'That skeptics are psychologically insincere unless they refuse to eat or walk.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Using his riverbed metaphor (On Certainty §§96–99), Wittgenstein argues that testing, evidence, and even meaningful doubt require stable "hinges" that stay fixed. Trying to prove a hinge by pointing at your hand is as confused as doubting it, because your eyesight is no more certain than having hands.',
    teachingTakeaway:
      'Hinges aren’t super-justified foundations; they are the rules of the epistemic game that make justification and doubt possible.',
    distractorAnalysis: {
      1: {
        trapName: 'Cartesian Misreading',
        whyTempting: 'The title On Certainty echoes Descartes.',
        refutation: 'Wittgenstein explicitly opposes Moore and Descartes: hinges are groundless certainties in practice, not introspected indubitable truths.',
      },
      2: {
        trapName: 'Analyticity Error',
        whyTempting: 'Grammar and rules play big roles in Wittgenstein.',
        refutation: '"The Earth existed 100 years ago" looks empirical, not a dictionary definition—yet in our epistemic practice it plays a hinge-like role.',
      },
      3: {
        trapName: 'Humean Practical Dismissal',
        whyTempting: 'Hume observed that nature cures skepticism over backgammon.',
        refutation: 'Wittgenstein offers a conceptual diagnosis of what doubt presupposes, not merely a psychological observation about hypocrisy.',
      },
    },
  },
  {
    id: 'epi-q83',
    number: 83,
    tier: 'Intermediate',
    subfield: 'Skepticism, Closure & Contextualism',
    topic: 'Pragmatic Encroachment (Knowledge-Action Link)',
    sourceAnchor: 'Jeremy Fantl and Matthew McGrath, Knowledge in an Uncertain World (2009)',
    stem: 'Suppose Hannah and Sarah possess identical perceptual evidence and identical confidence that the bank will be open tomorrow, yet Hannah faces catastrophic financial ruin if wrong whereas Sarah faces zero cost. According to Fantl and McGrath’s Knowledge-Action Principle (KJ), why might Sarah know the bank is open while Hannah does NOT?',
    options: [
      'Because Hannah’s stress chemically degrades her retinal processing.',
      'Because knowing p requires that p is warranted enough to act on as a reason; higher practical stakes raise the threshold of warrant needed for p to be rationally actionable.',
      'Because "knows" shifts its semantic meaning depending on who utters the sentence.',
      'Because rational agents must never take any financial risk under uncertainty.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Fantl and McGrath endorse the Knowledge-Action Principle (If you know p, then p is warranted enough to justify you in φ-ing, where φ-ing is rational given p). Because Sarah’s stakes are trivial, her evidence suffices to make acting on p rational; Hannah’s extreme stakes mean she ought to double-check, so by contraposition she lacks knowledge—despite identical evidence!',
    teachingTakeaway:
      'Pragmatic encroachment ties knowledge directly to practical rationality rather than treating it as pure truth-tracking.',
    distractorAnalysis: {
      0: {
        trapName: 'Causal Psychology Distractor',
        whyTempting: 'Stress really can hurt memory or attention.',
        refutation: 'Pragmatic encroachment stipulates identical evidence and cognitive reliability; stakes shift the *epistemic threshold*, not biology.',
      },
      2: {
        trapName: 'Contextualist Confusion',
        whyTempting: 'Contextualism uses the exact same Bank Cases!',
        refutation: 'Contextualism explains Bank Cases via the *attributor’s* shifting semantic standards for the word "knows." Pragmatic encroachment (SSI) says the *subject’s* own practical stakes affect whether she literally knows.',
      },
      3: {
        trapName: 'Risk-Aversion Extremism',
        whyTempting: 'High stakes dictate caution.',
        refutation: 'High stakes simply raise the evidential threshold for action/knowledge; once met, action is rational.',
      },
    },
  },
  {
    id: 'epi-q84',
    number: 84,
    tier: 'Intermediate',
    subfield: 'Virtue & Knowledge-First Epistemology',
    topic: 'Zagzebski’s Virtue Responsibilism',
    sourceAnchor: 'Linda Zagzebski, Virtues of the Mind (1996)',
    stem: 'How does Linda Zagzebski’s neo-Aristotelian virtue responsibilism define an intellectual virtue, and how does it contrast with Ernest Sosa’s virtue reliabilism?',
    options: [
      'Virtues are purely involuntary sub-personal brain modules such as color vision.',
      'Virtues require only social praise from peers regardless of truth-conduciveness.',
      'Virtues are innate mathematical axioms hardwired at birth.',
      'Virtues are acquired, motivationally grounded character traits—such as open-mindedness and intellectual courage—combining a love of truth with reliable success in reaching it.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Whereas Sosa includes reliable faculties (eyesight, memory) as epistemic virtues, Zagzebski models intellectual virtues strictly on Aristotelian moral virtues: they are acquired character traits requiring both an affective-motivational component (love of cognitive contact with reality) and a reliability/success component.',
    teachingTakeaway:
      'Reliabilists start with faculties (eyesight); responsibilists start with praiseworthy intellectual character (courage, fairness).',
    distractorAnalysis: {
      0: {
        trapName: 'Faculty-Reliabilist View',
        whyTempting: 'Sosa and Greco treat reliable vision/memory as paradigm virtues.',
        refutation: 'Zagzebski explicitly separates natural faculties from *virtues*, which require agency and motive.',
      },
      1: {
        trapName: 'Anti-Veritist Trap',
        whyTempting: 'Character traits are praised socially.',
        refutation: 'Zagzebski insists an intellectual virtue must actually be reliably truth-conducive, not merely admired.',
      },
      2: {
        trapName: 'Nativist Error',
        whyTempting: 'Innate modules sound reliable.',
        refutation: 'Following Aristotle’s Nicomachean Ethics, Zagzebski stresses virtues are *acquired* through habituation and education.',
      },
    },
  },
  {
    id: 'epi-q85',
    number: 85,
    tier: 'Intermediate',
    subfield: 'Virtue & Knowledge-First Epistemology',
    topic: 'Intellectual Humility as Owning Limitations',
    sourceAnchor: 'Dennis Whitcomb, Heather Battaly, Jason Baehr, and Daniel Howard-Snyder, "Intellectual Humility: Owning Our Limitations," PPR (2017)',
    stem: 'Why do Whitcomb et al. reject defining intellectual humility simply as "underestimating or lowering your confidence in your own intellect"?',
    options: [
      'Because humility is actually an epistemic vice incompatible with scientific progress.',
      'Because intellectual humility requires refusing ever to assert any proposition publicly.',
      'Because underestimating your real strengths is epistemic servility (an inaccuracy), whereas genuine intellectual humility involves being properly attentive to and owning your cognitive limitations.',
      'Because only experts with PhDs can suffer from intellectual arrogance.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In their landmark limitations-owning account, Whitcomb et al. situate intellectual humility as an Aristotelian mean between intellectual arrogance (ignoring/denying limitations) and intellectual servility (exaggerating limitations or demeaning real strengths). Owning limitations means noticing them, caring appropriately, and revising beliefs/behavior accordingly.',
    teachingTakeaway:
      'Humility is accurate, non-defensive ownership of epistemic limits—not false modesty or self-deprecation.',
    distractorAnalysis: {
      0: {
        trapName: 'Nietzschean Inversion',
        whyTempting: 'Some critics worry humility breeds passivity.',
        refutation: 'Whitcomb et al. treat intellectual humility as a core epistemic virtue enabling better inquiry.',
      },
      1: {
        trapName: 'Quietist Caricature',
        whyTempting: 'Humble people hedge more often.',
        refutation: 'Owning limitations doesn’t stop justified assertion where one is genuinely competent.',
      },
      3: {
        trapName: 'Elitist Restriction',
        whyTempting: 'Expertise often invites hubris.',
        refutation: 'Arrogance and humility apply across every level of inquiry, from novices to specialists.',
      },
    },
  },
  {
    id: 'epi-q86',
    number: 86,
    tier: 'Intermediate',
    subfield: 'Virtue & Knowledge-First Epistemology',
    topic: 'Cassam’s Obstructivism and Epistemic Vices',
    sourceAnchor: 'Quassim Cassam, Vices of the Mind (2019)',
    stem: 'In Quassim Cassam’s "obstructivist" vice epistemology, what defines "epistemic insouciance"?',
    options: [
      'A casual indifference to whether one’s claims are grounded in truth or evidence, distinct from ordinary ignorance or mere lying.',
      'Extreme anxiety about making tiny deductive errors in formal logic.',
      'The principled Pyrrhonian refusal to assent to unproven metaphysical theories.',
      'An inability to remember names and dates due to normal aging.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Borrowing inspiration from Harry Frankfurt’s analysis of bullshit, Cassam characterizes epistemic insouciance as a culpable attitude of indifference toward truth, evidence, and epistemic standards—treating inquiry as a game or performance rather than something answerable to reality. Under obstructivism, vices are attitudes or traits that systematically obstruct gaining or sharing knowledge.',
    teachingTakeaway:
      'Epistemic insouciance is worse than an honest mistake: it is not caring whether one’s assertions track reality at all.',
    distractorAnalysis: {
      1: {
        trapName: 'Scrupulosity Swap',
        whyTempting: 'Over-anxiety is an epistemic flaw too.',
        refutation: 'Insouciance means carefree indifference—the exact opposite of anxious over-caution.',
      },
      2: {
        trapName: 'Pyrrhonian Confusion',
        whyTempting: 'Pyrrhonians aim at ataraxia (tranquility).',
        refutation: 'Pyrrhonians suspend judgment *because* they care rigorously about avoiding rash falsehood; insouciants assert recklessly without caring.',
      },
      3: {
        trapName: 'Non-Culpable Cognitive Deficit',
        whyTempting: 'Forgetfulness also obstructs knowledge.',
        refutation: 'Cassam separates blameworthy epistemic vices (attitudes/character traits we are responsible for) from mere non-culpable cognitive impairments.',
      },
    },
  },
  {
    id: 'epi-q87',
    number: 87,
    tier: 'Intermediate',
    subfield: 'Formal & Bayesian Epistemology',
    topic: 'Jeffrey Conditionalization',
    sourceAnchor: 'Richard Jeffrey, The Logic of Decision, ch. 11 (1965/1983)',
    stem: 'Suppose you glance at a cloth by candlelight and do not become 100% certain it is blue; instead your credence in "blue" shifts from 0.3 to 0.7 (and "green" shifts to 0.3). Why does Richard Jeffrey propose Jeffrey Conditionalization (probability kinematics) instead of strict conditionalization?',
    options: [
      'Because strict conditionalization requires assigning credence 1.0 to the input proposition E, whereas real perceptual shifts change credences across a partition without yielding absolute certainty.',
      'Because strict conditionalization forbids updating on colors or sensory qualities.',
      'Because Jeffrey Conditionalization guarantees that the order in which evidence arrives never affects final credences.',
      'Because Jeffrey’s rule assigns probability 0 to every hypothesis inconsistent with the majority opinion.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Strict conditionalization updates via P_new(H) = P_old(H|E) only when P_new(E) = 1. Jeffrey recognized that uncertain sensory impressions shift our credence across a partition {E_i} (e.g., Blue=0.7, Green=0.2, Violet=0.1) without reaching 1. His rule updates P_new(H) = sum_i P_old(H|E_i) × P_new(E_i), preserving "rigidity" of conditional probabilities P(H|E_i).',
    teachingTakeaway:
      'Jeffrey Conditionalization lets Bayesians learn from uncertain sensory evidence without pretending perception grants credence 1.0.',
    distractorAnalysis: {
      1: {
        trapName: 'Domain Restriction Myth',
        whyTempting: 'Color examples dominate Jeffrey’s textbook.',
        refutation: 'Strict conditionalization handles colors fine if you become certain; the issue is *uncertainty* of the sensory input.',
      },
      2: {
        trapName: 'Commutativity Failure',
        whyTempting: 'Strict conditionalization IS commutative (order-independent).',
        refutation: 'Famously, Jeffrey Conditionalization is actually NON-commutative in general (order of uncertain updates can matter), which is a known difficulty.',
      },
      3: {
        trapName: 'Majoritarian Distortion',
        whyTempting: 'Testimony involves aggregating opinions.',
        refutation: 'Jeffrey kinematics is an individual probabilistic updating rule, not a voting rule.',
      },
    },
  },
  {
    id: 'epi-q88',
    number: 88,
    tier: 'Intermediate',
    subfield: 'Formal & Bayesian Epistemology',
    topic: 'Sleeping Beauty Problem: Thirder Position',
    sourceAnchor: 'Adam Elga, "Self-Locating Belief and the Sleeping Beauty Problem," Analysis (2000)',
    stem: 'In the Sleeping Beauty Problem, a fair coin is tossed Sunday. If Heads, Beauty wakes Monday only; if Tails, she wakes Monday, is given an amnesia drug, and wakes Tuesday too. Upon waking (knowing the setup but not what day it is), how does Adam Elga argue she should assign credence 1/3 to Heads?',
    options: [
      'Because unfair memory-erasing drugs alter the physical bias of the coin.',
      'Because she gains uncentered evidence that the sun rose twice.',
      'Because the three indistinguishable centered possibilities—(Heads, Monday), (Tails, Monday), and (Tails, Tuesday)—are equally probable once she checks that P(H&Mon) = P(T&Mon) via conditionalizing on Monday and P(T&Mon) = P(T&Tue) by indifference.',
      'Because Beauty must always apply the Inverse Gambler’s Fallacy when waking.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Elga splits the reasoning in two steps: first, if told it’s Monday, Beauty has no new information discriminating Heads from Tails, so P(H & Mon) = P(T & Mon). Second, under Tails, Monday-waking and Tuesday-waking are subjectively indistinguishable, so by a Restricted Principle of Indifference P(T & Mon) = P(T & Tue). Since these three centered worlds sum to 1, each gets 1/3, making P(Heads) = 1/3.',
    teachingTakeaway:
      'Elga’s Thirder view updates credences across centered "where/when am I" worlds, not just uncentered coin-flip worlds.',
    distractorAnalysis: {
      0: {
        trapName: 'Physical Coin Confusion',
        whyTempting: '1/3 looks like an unfair coin.',
        refutation: 'Beauty still agrees the coin itself is physically fair (chance 1/2); the shift comes from self-locating frequency over awakenings.',
      },
      1: {
        trapName: 'Uncentered Evidence Error',
        whyTempting: 'Learning something new usually justifies updating.',
        refutation: 'Elga agrees she knew she would wake up at least once; the crucial point is centered self-location, not new uncentered facts.',
      },
      3: {
        trapName: 'Fallacy Smear',
        whyTempting: 'Critics accuse Thirders of probability sleight-of-hand.',
        refutation: 'Elga’s argument is a careful coherence proof from indifference and conditionalization, not the gambler’s fallacy.',
      },
    },
  },
  {
    id: 'epi-q89',
    number: 89,
    tier: 'Intermediate',
    subfield: 'Formal & Bayesian Epistemology',
    topic: 'Sleeping Beauty Problem: Halfer Position',
    sourceAnchor: 'David Lewis, "Sleeping Beauty: Reply to Elga," Analysis (2001)',
    stem: 'How does David Lewis defend the "Halfer" answer (P(Heads) = 1/2 upon waking) against Elga’s Thirder argument?',
    options: [
      'By insisting that the amnesia drug fails completely so Beauty remembers Monday on Tuesday.',
      'By rejecting Kolmogorov’s additivity axiom for conditional probabilities.',
      'By arguing that Tuesday awakenings are impossible worlds with zero metaphysical weight.',
      'By claiming Beauty gains no new relevant evidence upon waking—she knew on Sunday she would wake—so P(Heads) must remain 1/2 while the remaining 1/2 for Tails splits equally (1/4, 1/4) between Monday and Tuesday.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Lewis insists only new *evidence* warrants changing credence in an uncentered proposition like Heads: on Sunday Beauty already knew she would wake up at least once, so waking on Monday or Tuesday adds zero relevant information about the coin. Hence P(Heads) stays 1/2, forcing P(H&Mon)=1/2, P(T&Mon)=1/4, and P(T&Tue)=1/4—meaning P(Heads | Monday) surprisingly jumps to 2/3.',
    teachingTakeaway:
      'Lewis’s Halferism preserves P(Heads)=1/2 on waking, at the counterintuitive cost that learning "today is Monday" bumps Heads to 2/3.',
    distractorAnalysis: {
      0: {
        trapName: 'Stipulation Violation',
        whyTempting: 'If she remembered Monday, Tuesday would obviously signal Tails.',
        refutation: 'Lewis accepts the exact amnesia setup and argues purely within it.',
      },
      1: {
        trapName: 'Axiom Rejection',
        whyTempting: 'Self-locating puzzles strain standard updating.',
        refutation: 'Lewis strictly preserves probability axioms: 1/2 + 1/4 + 1/4 = 1.',
      },
      2: {
        trapName: 'Modal Elimination',
        whyTempting: 'Tuesday only occurs half the time.',
        refutation: 'Lewis assigns (Tails & Tuesday) a positive credence of 1/4, not zero.',
      },
    },
  },
  {
    id: 'epi-q90',
    number: 90,
    tier: 'Intermediate',
    subfield: 'Social Epistemology, Testimony & Disagreement',
    topic: 'Coady’s Critique of Testimonial Reductionism',
    sourceAnchor: 'C.A.J. Coady, Testimony: A Philosophical Study (1992)',
    stem: 'What is C.A.J. Coady’s fundamental objection to Humean global reductionism about testimony (the claim that we must independently verify speakers’ track records via personal perception before trusting testimony)?',
    options: [
      'Speakers always tell the truth unless financially bribed.',
      'No individual could ever verify a broad track record for testimony without already relying on the testimony of others—even to learn the meanings of words in the language used to check reports.',
      'Hume proved that induction itself works better on words than on causal events.',
      'Reductionism implies that written books count as testimony while spoken remarks do not.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Coady mounts a circularity and scarcity critique against Hume: to test whether speakers correlate with reality across history, geography, science, and even ordinary vocabulary ("what is this tree called?"), an individual would run out of life before checking a tiny fraction—and even formulating the check relies on trusting linguistic testimony.',
    teachingTakeaway:
      'Individual track-record verification is too thin and already testimony-laden to ground all testimonial trust.',
    distractorAnalysis: {
      0: {
        trapName: 'Naive Gullibility Strawman',
        whyTempting: 'Non-reductionism can sound naive.',
        refutation: 'Coady requires the absence of defeaters and defends default entitlement, not blind belief in liars.',
      },
      2: {
        trapName: 'Humean Inversion',
        whyTempting: 'Humean reductionism relies on inductive correlation.',
        refutation: 'Hume worried about induction overall, and Coady shows Hume’s empirical base for testimony is nowhere near broad enough.',
      },
      3: {
        trapName: 'Medium Distinction Error',
        whyTempting: 'Written vs spoken matters in legal evidence.',
        refutation: 'The philosophical debate treats written and spoken testimony uniformly.',
      },
    },
  },
  {
    id: 'epi-q91',
    number: 91,
    tier: 'Intermediate',
    subfield: 'Social Epistemology, Testimony & Disagreement',
    topic: 'Lackey’s Creationist Teacher (Selfless Assertion)',
    sourceAnchor: 'Jennifer Lackey, Learning from Words (2008)',
    stem: 'In Jennifer Lackey’s "Creationist Teacher" case, Stella personally rejects evolutionary theory on religious grounds, yet out of professional duty she rigorously studies paleontology and accurately teaches her students the fossil evidence for evolution. If a student forms justified belief/knowledge from Stella’s lesson, what classical principle of testimony does this refute?',
    options: [
      'The principle that testimony requires spoken language rather than textbooks.',
      'The principle that testimony is always inferior to direct perception.',
      'The transmission-chain necessity thesis ("a speaker must know or believe p in order to generate knowledge of p in a hearer").',
      'The principle that teachers must hold formal academic credentials to testify.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Traditional transmission theories (Burge, Audi, Dummett) held that a speaker cannot pass on knowledge or justified belief that p unless the speaker herself believes/knows p. Stella neither believes nor knows evolutionary theory, yet she transmits reliable evidence faithfully—showing testimony generates knowledge via reliable *statement*, not speaker *belief*.',
    teachingTakeaway:
      'Lackey’s Creationist Teacher decouples reliable testifying from speaker belief: listeners learn from words, not just speaker convictions.',
    distractorAnalysis: {
      0: {
        trapName: 'Medium Distractor',
        whyTempting: 'Stella uses textbooks in class.',
        refutation: 'Stella herself testifies orally in the classroom; the puzzle concerns her lack of personal belief.',
      },
      1: {
        trapName: 'Hierarchy Swap',
        whyTempting: 'Locke ranked testimony lower than direct observation.',
        refutation: 'The scenario grants the student actually acquires genuine knowledge from testimony, attacking speaker-belief necessity instead.',
      },
      3: {
        trapName: 'Credentialism Confabulation',
        whyTempting: 'Teachers have professional roles.',
        refutation: 'Any reliable reporter who suppresses personal disbelief to report well-evidenced facts illustrates the same counterexample.',
      },
    },
  },
  {
    id: 'epi-q92',
    number: 92,
    tier: 'Intermediate',
    subfield: 'Social Epistemology, Testimony & Disagreement',
    topic: 'Dotson’s Testimonial Quieting vs. Smothering',
    sourceAnchor: 'Kristie Dotson, "Tracking Epistemic Violence, Tracking Practices of Silencing," Hypatia (2011)',
    stem: 'How does Kristie Dotson distinguish "testimonial quieting" from "testimonial smothering"?',
    options: [
      'In quieting, an audience fails to recognize the speaker as a knower and discounts her words; in smothering, the speaker herself truncates or alters her own speech because she perceives the audience is unwilling or unable to uptake it safely.',
      'Quieting occurs exclusively in courtrooms, whereas smothering occurs exclusively in families.',
      'Quieting is always intentional censorship by the state, whereas smothering is accidental deafness.',
      'Smothering increases a speaker’s credibility excess, whereas quieting fixes hermeneutical gaps.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dotson extends Spivak and Fricker to distinguish two forms of epistemic violence: testimonial quieting (audience-side failure of uptake—refusing to treat marginalized speakers as knowers) versus testimonial smothering (self-silencing under coerced sensitivity to an audience’s demonstrated incompetence or hostility, such as withholding complex testimony so it won’t be weaponized).',
    teachingTakeaway:
      'Silencing isn’t only being ignored when you speak (quieting); it’s also editing yourself silent before unsafe audiences (smothering).',
    distractorAnalysis: {
      1: {
        trapName: 'Institutional Narrowing',
        whyTempting: 'Fricker’s famous examples often involve legal or courtroom settings.',
        refutation: 'Dotson tracks both practices across everyday, academic, political, and community discourse.',
      },
      2: {
        trapName: 'Intentionality Misreading',
        whyTempting: 'Silencing sounds deliberate.',
        refutation: 'Both quieting and smothering can stem from structural, unreflective prejudice rather than explicit state censorship.',
      },
      3: {
        trapName: 'Injustice Inversion',
        whyTempting: 'Credibility excess is another category from Medina/Fricker.',
        refutation: 'Smothering is coerced self-truncation of testimony, never credibility excess.',
      },
    },
  },
  {
    id: 'epi-q93',
    number: 93,
    tier: 'Intermediate',
    subfield: 'Social Epistemology, Testimony & Disagreement',
    topic: 'Kelly’s Total Evidence View',
    sourceAnchor: 'Thomas Kelly, "Peer Disagreement and Higher-Order Evidence" (2010)',
    stem: 'How does Thomas Kelly’s "Total Evidence View" mediate between extreme Steadfastness and pure Equal Weight Conciliationism?',
    options: [
      'It requires always averaging your credence 50/50 with every dissenter regardless of who evaluated the original data better.',
      'It holds that rational response depends on the combined force of BOTH the original first-order evidence and the higher-order evidence of disagreement—meaning whoever actually reasoned accurately from strong first-order evidence need not equalize 50/50.',
      'It rejects the concept of higher-order evidence as logically incoherent.',
      'It claims only moral beliefs—never empirical or mathematical beliefs—face peer disagreement.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Kelly argues against pure Equal Weight View because Equal Weight throws away asymmetry in who actually followed the first-order evidence properly. On the Total Evidence View, your total evidence includes both the original object-level evidence E and the fact that peer S disagrees. If E strongly favors p and you responded well to E, p remains better supported than ~p, though confidence may moderate somewhat.',
    teachingTakeaway:
      'Total Evidence refuses to let peer disagreement erase the actual weight of first-order evidence.',
    distractorAnalysis: {
      0: {
        trapName: 'Equal Weight Confusion',
        whyTempting: 'Equal Weight is the rival conciliationist formula.',
        refutation: 'Kelly specifically attacks Equal Weight for ignoring asymmetries in first-order reasoning.',
      },
      2: {
        trapName: 'Pure First-Order Steadfastness',
        whyTempting: 'In an earlier 2005 paper, Kelly leaned much more steadfast.',
        refutation: 'In his 2010 Total Evidence revision, Kelly explicitly grants that disagreement IS higher-order evidence inside the total pool.',
      },
      3: {
        trapName: 'Domain Exclusion',
        whyTempting: 'Moral disagreement feels more intractable.',
        refutation: 'Kelly uses logic, mathematics, and science puzzles directly.',
      },
    },
  },
  {
    id: 'epi-q94',
    number: 94,
    tier: 'Intermediate',
    subfield: 'Perception, A Priori & Epistemic Norms',
    topic: 'Epistemological Disjunctivism',
    sourceAnchor: 'John McDowell, "Criteria, Defeasibility, and Knowledge" (1982); Duncan Pritchard, Epistemological Disjunctivism (2012)',
    stem: 'How does Epistemological Disjunctivism (as developed by John McDowell and Duncan Pritchard) claim we defeat external-world skepticism without abandoning epistemic internalism?',
    options: [
      'By retreating to neutral sense-data ("it seems to me as if there is a barn") shared identically with hallucinations.',
      'By conceding that perception gives purely externalist reliability with zero reflective access.',
      'By proving inductively that hallucinations occur in fewer than 0.01% of waking hours.',
      'By claiming that when perceiving normally, you can possess a factive, reflectively accessible rational support ("I *see* that p") that is NOT shared by a hallucinating counterpart.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Epistemological Disjunctivism denies the "highest common factor" assumption shared by skeptics and traditional internalists—namely that a veridical perceiver and a brain-in-a-vat have identical rational support. In good cases, the perceiver’s reflectively accessible reason is factive ("I see that there is a barn"), which entails the truth of p and blocks skepticism from inside internalism.',
    teachingTakeaway:
      'Disjunctivism breaks skepticism by rejecting the "Highest Common Factor" thesis: good perception gives stronger rational grounds than matched hallucination.',
    distractorAnalysis: {
      0: {
        trapName: 'Highest Common Factor Trap',
        whyTempting: 'Sense-datum internalists make this exact move.',
        refutation: 'Rejecting the highest common factor is the entire point of Disjunctivism.',
      },
      1: {
        trapName: 'Externalist Capitulation',
        whyTempting: 'Externalists reject reflective access altogether.',
        refutation: 'Pritchard specifically frames Epistemological Disjunctivism as an *internalist* rescue of perceptual knowledge.',
      },
      2: {
        trapName: 'Inductive Circularity',
        whyTempting: 'Statistics on hallucinations look reassuring.',
        refutation: 'Cartesian skepticism questions whether you are hallucinating *right now*, making empirical hallucination rates dialectically useless.',
      },
    },
  },
  {
    id: 'epi-q95',
    number: 95,
    tier: 'Intermediate',
    subfield: 'Perception, A Priori & Epistemic Norms',
    topic: 'Kripke’s Contingent A Priori and Necessary A Posteriori',
    sourceAnchor: 'Saul Kripke, Naming and Necessity, Lecture I (1972/1980)',
    stem: 'Before Saul Kripke, philosophers routinely equated necessity with apriority and contingency with aposteriority. How does Kripke’s Standard Meter Stick example illustrate the "contingent a priori"?',
    options: [
      'We discover only by chemical spectroscopy that "Water is H2O" is a contingent truth.',
      'By stipulating that "one meter" refers to the length of Stick S at time t0, the stipulator knows a priori that "Stick S is one meter long at t0," even though Stick S could contingently have been heated or stretched to a different length.',
      'Anyone who measures a meter stick with another ruler knows empirically that all measurement is relative.',
      'Kripke argues that mathematical axioms are empirically falsifiable and therefore contingent.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Kripke separates metaphysics (necessary/contingent: truth across possible worlds) from epistemology (a priori/a posteriori: how known). When we fix the reference of "one meter" via Stick S at t0, "one meter" becomes a rigid designator for that abstract length; the stipulator knows a priori that S has that length at t0, even though S itself might have been longer or shorter (making the proposition metaphysically contingent).',
    teachingTakeaway:
      'Kripke’s reference-fixing shows that how we know something (a priori) does not fix whether it holds in every possible world (necessity).',
    distractorAnalysis: {
      0: {
        trapName: 'Wrong Diagonal',
        whyTempting: '"Water is H2O" is Kripke’s other famous category!',
        refutation: '"Water is H2O" is Kripke’s paradigm of the *necessary a posteriori* (true in all worlds, known empirically), not the contingent a priori.',
      },
      2: {
        trapName: 'Operationalist Confusion',
        whyTempting: 'Physical rulers expand with heat.',
        refutation: 'Wait—the stipulator didn’t measure S with another ruler; she fixed the meaning of "meter" using S at t0 without empirical inquiry.',
      },
      3: {
        trapName: 'Quinean Misattribution',
        whyTempting: 'Quine doubted apriority of logic/math.',
        refutation: 'Kripke strongly defends traditional necessary truths; he splits epistemic status from modal status rather than collapsing necessity.',
      },
    },
  },
  {
    id: 'epi-q96',
    number: 96,
    tier: 'Advanced',
    subfield: 'Classical & Pramana Epistemology',
    topic: 'Gaṅgeśa’s Definition of Pramā (Tadvati Tatprakārakatva)',
    sourceAnchor: 'Gaṅgeśa, Tattvacintāmaṇi, Prāmāṇyavāda (c. 1320 CE)',
    stem: 'In Navya-Nyāya, Gaṅgeśa defines veridical cognition (pramā) as "tadvati tatprakārakānubhava"—an apprehension having qualification F in something possessing F. Why does Gaṅgeśa specify "anubhava" (non-recollective apprehension) and carefully pair the qualifier (prakāra) with its locus (viśeṣya)?',
    options: [
      'To exclude memory (smṛti) from primary pramā while guaranteeing that a cognition is true only when the specific qualifier attributed in awareness actually inheres in the specific subject-locus presented.',
      'To prove that all true knowledge is innate and present before sensory experience.',
      'To reduce all propositional knowledge to Buddhist non-conceptual perception (nirvikalpaka).',
      'To deny that relations like inherence (samavāya) or contact (saṃyoga) matter for truth.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Gaṅgeśa’s hyper-precise definition blocks Gettier-like mismatch and mere memory: (1) anubhava excludes smṛti (memory), which borrows validity from original cognition; (2) tadvati tatprakāraka ensures that the predication-qualifier (tat-prakāra, e.g., silverness) is ascribed specifically to a locus that actually possesses that qualifier (tad-vat), preventing accidental swaps like attributing waterness to a shimmering mirage.',
    teachingTakeaway:
      'Navya-Nyāya achieves extreme precision by locking epistemic truth to structured qualifier-locus correspondence in fresh awareness.',
    distractorAnalysis: {
      1: {
        trapName: 'Rationalist Nativism',
        whyTempting: 'Excluding memory might suggest something non-learned.',
        refutation: 'Anubhava means fresh experience/apprehension (perception, inference, comparison, testimony), squarely empirical/relational—not innate.',
      },
      2: {
        trapName: 'Buddhist Collapse',
        whyTempting: 'Prakāra analysis deals with qualificative structure.',
        refutation: 'Gaṅgeśa treats pramā as *savikalpaka* (qualificative/propositional); Buddhist nirvikalpaka lacks prakāra-viśeṣya structure altogether.',
      },
      3: {
        trapName: 'Relation-Blindness',
        whyTempting: 'English translations sometimes look purely predicative.',
        refutation: 'Navya-Nyāya famously specifies exact relational delimiters (saṃsargatā)—having a pot *by contact* on the floor differs from *inherence*.',
      },
    },
  },
  {
    id: 'epi-q97',
    number: 97,
    tier: 'Advanced',
    subfield: 'Classical & Pramana Epistemology',
    topic: 'Svataḥ vs. Parataḥ Prāmāṇya (Utpattau and Jñaptau)',
    sourceAnchor: 'Kumārila Bhaṭṭa, Ślokavārttika; Prabhākara; Gaṅgeśa, Prāmāṇyavāda',
    stem: 'In Indian debates on prāmāṇya (epistemic validity), theorists distinguish validity in origination (utpattau) from validity in ascertainment (jñaptau). What is the classic Mīmāṃsā position (svataḥ prāmāṇya) on both dimensions?',
    options: [
      'A cognition’s truth is produced exclusively by the standard causal factors of cognition itself (no extra "virtue" needed), AND when we apprehend a cognition we take it to be valid by default without needing a second verifying cognition—only falsity requires external defeaters (parataḥ aprāmāṇya).',
      'Both truth and falsity require independent external verification (parataḥ) via subsequent practical success (arthakriyā).',
      'A cognition is intrinsically false (svataḥ aprāmāṇya) until confirmed by Vedic scripture.',
      'Validity arises intrinsically from memory alone, never from sense perception.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Mīmāṃsā defends *svataḥ prāmāṇya* (intrinsic validity) + *parataḥ aprāmāṇya* (extrinsic invalidity) to block skeptical regress and defend Vedic authority: the normal causal conditions producing awareness already produce true awareness (falsity comes from extra defects like jaundice), and epistemically we are entitled to trust cognition immediately unless a defeater appears (prefiguring Phenomenal Conservatism). Nyāya argues the reverse: *parataḥ* for both!',
    teachingTakeaway:
      'Mīmāṃsā’s svataḥ prāmāṇya anticipates modern "innocent until proven guilty" epistemic conservatism; Nyāya’s parataḥ anticipates externalist verificationism.',
    distractorAnalysis: {
      1: {
        trapName: 'Nyāya / Buddhist Flip',
        whyTempting: 'External verification via practical success sounds rigorous.',
        refutation: 'That is the Nyāya/Buddhist *parataḥ prāmāṇya* thesis—precisely what Mīmāṃsā refutes using infinite-regress arguments.',
      },
      2: {
        trapName: 'Skeptical Default Error',
        whyTempting: 'Skeptics say doubt comes first.',
        refutation: 'Intrinsic *aprāmāṇya* is the Sāṅkhya or radical skeptical foil, rejected by Mīmāṃsā.',
      },
      3: {
        trapName: 'Mnemonic Distortion',
        whyTempting: 'Prabhākara discusses memory in error cases.',
        refutation: 'Mīmāṃsā applies svataḥ prāmāṇya primarily to fresh cognitions like perception and testimony.',
      },
    },
  },
  {
    id: 'epi-q98',
    number: 98,
    tier: 'Advanced',
    subfield: 'Classical & Pramana Epistemology',
    topic: 'Nyāya Alaukika Sannikarṣa and Yogaja Pratyakṣa',
    sourceAnchor: 'Viśvanātha, Bhāṣāpariccheda / Siddhāntamuktāvalī vv. 63–66; Jayanta, Nyāyamañjarī',
    stem: 'In late Nyāya, how does *sāmānyalakṣaṇa pratyāsatti* (perception via universal-characterization, an extraordinary/alaukika sense-contact) help explain how we grasp universal concomitance (vyāpti) from finite observations?',
    options: [
      'By claiming the eye directly sees every future instance in time travel.',
      'By reducing all perception to verbal testimony from sages.',
      'When you perceive a single patch of smoke, perceptual contact with the universal "smokeness" (dhūmatva) serves as the extraordinary sense-link presenting all smoke-particulars qua possessors of smokeness to awareness, aiding universal grasp.',
      'By denying that universals exist outside linguistic conventions.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Nyāya distinguishes ordinary (laukika) sense contacts from three extraordinary (alaukika) contacts: sāmānyalakṣaṇa (seeing all Fs via seeing F-ness in one F), jñānalakṣaṇa (synesthetic/acquired perception like "seeing the sandalwood looks fragrant"), and yogaja (yogic perception). Sāmānyalakṣaṇa explains how finite minds even think about "all smoke" to raise and resolve induction.',
    teachingTakeaway:
      'Navya-Nyāya invokes extraordinary universal-mediated perception (sāmānyalakṣaṇa) to bridge single observations to general quantification.',
    distractorAnalysis: {
      0: {
        trapName: 'Paranormal Caricature',
        whyTempting: '"Extraordinary" (alaukika) sounds mystical.',
        refutation: 'While *yogaja* concerns yogis, *sāmānyalakṣaṇa* and *jñānalakṣaṇa* are postulated for everyday human cognition (grasping universals and cross-modal familiarity).',
      },
      1: {
        trapName: 'Śabda Reduction',
        whyTempting: 'Testimony uses general words.',
        refutation: 'Sāmānyalakṣaṇa is a perceptual contact mechanism, not testimony.',
      },
      3: {
        trapName: 'Buddhist Nominalist Import',
        whyTempting: 'Dignāga denies real universals.',
        refutation: 'Nyāya’s sāmānyalakṣaṇa presupposes strict metaphysical realism about universals (sāmānya).',
      },
    },
  },
  {
    id: 'epi-q99',
    number: 99,
    tier: 'Advanced',
    subfield: 'Classical & Pramana Epistemology',
    topic: 'Theaetetus Final Refutation: Logos as Distinguishing Mark',
    sourceAnchor: 'Plato, Theaetetus 208c–210a',
    stem: 'At the climax of Plato’s Theaetetus, Socrates tests the third sense of "logos" (account): true judgment plus grasping the "distinguishing mark" (diaphorotēs) that separates Theaetetus from everyone else. Why does this final candidate fail?',
    options: [
      'Because no two human beings actually share any physical features.',
      'Because either you already only have a true judgment of the distinguishing mark (adding nothing to turn true belief into knowledge), or if you *know* the distinguishing mark, the definition circularly uses "knowledge" to define "knowledge."',
      'Because language can never refer to individual human beings, only to abstract numbers.',
      'Because Protagoras proved that all judgments are equally true regardless of distinguishing marks.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Socrates delivers a razor-sharp dilemma at 209d–210a: in order to judge that this snub-nosed man is Theaetetus at all, you must already grasp his distinguishing mark in true judgment; merely *adding* another true judgment of his uniqueness is redundant, while demanding that you *know* his uniqueness renders "knowledge = true judgment + knowledge of difference" viciously circular!',
    teachingTakeaway:
      'The Theaetetus ends by exposing the circularity trap in analyzing knowledge via "knowing an epistemic difference."',
    distractorAnalysis: {
      0: {
        trapName: 'Metaphysical Absurdity',
        whyTempting: 'Everyone has unique traits.',
        refutation: 'Socrates grants Theaetetus has distinguishing traits; the flaw is epistemological circularity.',
      },
      2: {
        trapName: 'Eleatic Distortion',
        whyTempting: 'Earlier dialogues emphasize Forms over individuals.',
        refutation: 'The argument explicitly uses everyday names and features of Theaetetus to expose circularity.',
      },
      3: {
        trapName: 'Protagorean Revival',
        whyTempting: 'Protagoras was refuted in Part I of the dialogue.',
        refutation: 'Socrates already refuted Protagorean relativism via the self-refutation argument long before Part III.',
      },
    },
  },
  {
    id: 'epi-q100',
    number: 100,
    tier: 'Advanced',
    subfield: 'Justification & Epistemic Architecture',
    topic: 'Alston’s Epistemic Circularity',
    sourceAnchor: 'William Alston, The Reliability of Sense Perception (1993)',
    stem: 'William Alston argues that any attempt to prove sense perception is reliable (by observing that predictions from vision succeed, checking them with touch and vision) exhibits "epistemic circularity." How does this differ from ordinary logical circularity?',
    options: [
      'In logical circularity, the conclusion literally appears among the premises; in epistemic circularity, you don’t use "perception is reliable" as an explicit premise, yet your justification for believing the empirical premises still depends on perception actually being reliable.',
      'Epistemic circularity is deductively invalid, whereas logical circularity is deductively sound.',
      'Epistemic circularity applies only to mathematical axioms, never to perception.',
      'Epistemic circularity guarantees Cartesian infallibility once repeated ten times.',
    ],
    correctIndex: 0,
    correctExplanation:
      'A track-record argument ("Perception got p1 right, p2 right... therefore perception is reliable") does not contain its conclusion as a written premise, so it avoids crass premise-conclusion circularity. Yet you can only be justified in believing the track-record premises if perception is *already* reliable—making the argument epistemically circular and dialectically useless against a skeptic.',
    teachingTakeaway:
      'Epistemic circularity hides in the *source* of your premises rather than the wording of your premises.',
    distractorAnalysis: {
      1: {
        trapName: 'Validity Confusion',
        whyTempting: 'Circularity feels like a logical fallacy.',
        refutation: 'Both logical circularity ("P, therefore P") and epistemic circularity can be formally valid or strong; the defect is *epistemic* (generating no independent warrant against doubt).',
      },
      2: {
        trapName: 'Domain Misattribution',
        whyTempting: 'Rule-circularity occurs in logic (Boghossian on Modus Ponens).',
        refutation: 'Alston introduced epistemic circularity specifically regarding basic belief-forming practices like sense perception and memory.',
      },
      3: {
        trapName: 'Bootstrapping Illusion',
        whyTempting: 'Bootstrappers think track-record updates work.',
        refutation: 'Alston agrees with critics like Vogel that epistemic circularity blocks genuine dialectical persuasion of a skeptic, leading him to pragmatic "doxastic practice" epistemology.',
      },
    },
  },
  {
    id: 'epi-q101',
    number: 101,
    tier: 'Advanced',
    subfield: 'Justification & Epistemic Architecture',
    topic: 'Sellars’s Space of Reasons and Brandom’s Inferentialism',
    sourceAnchor: 'Wilfrid Sellars, Empiricism and the Philosophy of Mind §36 (1956); Robert Brandom, Making It Explicit (1994)',
    stem: 'When Wilfrid Sellars characterizes knowledge as standing in the "logical space of reasons, of justifying and being able to justify what one says," what does Robert Brandom infer about non-conceptual causal responses (like a parrot trained to squawk "Red!" at red tiles)?',
    options: [
      'A parrot possesses full perceptual knowledge because its vocalizations reliably covary with red light.',
      'Only entities capable of making and defending inferential moves—understanding what follows from "this is red" (e.g., it is colored, not green) and giving/asking for reasons—occupy the space of reasons required for genuine conceptual knowledge.',
      'Causal reliability is irrelevant even to externalist perception in humans.',
      'Brandom concludes that perceptual concepts are innate biological modules untouched by social practice.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Sellars’s anti-Given argument separates mere reliable differential responsive dispositions (RDRDs—which a thermostat or trained parrot has) from conceptual, normative standing in the game of giving and asking for reasons. Brandom develops this into inferentialism: grasping "red" means mastering its inferential commitments and incompatibilities.',
    teachingTakeaway:
      'Causally tracking the world isn’t yet knowing: a thermometer reacts reliably to heat without occupying the normative space of reasons.',
    distractorAnalysis: {
      0: {
        trapName: 'Crude Thermometer Reliabilism',
        whyTempting: 'Pure causal-covariation theories struggle with thermostats/parrots.',
        refutation: 'Sellars and Brandom argue reliability without inferential/normative mastery falls short of conceptual content and knowledge.',
      },
      2: {
        trapName: 'Anti-Causal Overreaction',
        whyTempting: 'Normativity opposes bare naturalism.',
        refutation: 'Brandom embraces RDRDs as *necessary* empirical anchors ("observation reports")—just not *sufficient* without inferential articulation.',
      },
      3: {
        trapName: 'Chomskyan/Fodorian Swap',
        whyTempting: 'Fodor defended extreme concept nativism.',
        refutation: 'Brandom is a social pragmatist who grounds normativity in social discursive practice, the antithesis of Fodorian nativism.',
      },
    },
  },
  {
    id: 'epi-q102',
    number: 102,
    tier: 'Advanced',
    subfield: 'Justification & Epistemic Architecture',
    topic: 'Goldman’s Strong vs. Weak Justification',
    sourceAnchor: 'Alvin Goldman, "Strong and Weak Justification" (1988)',
    stem: 'Faced with Stewart Cohen’s New Evil Demon Problem (a demon-world twin has identical sensory experiences and reasons responsibly, yet all her visual beliefs are false), how did Alvin Goldman revise strict process reliabilism?',
    options: [
      'He abandoned reliabilism entirely and embraced Cartesian accessibilism.',
      'He argued that evil-demon victims actually know everything about the external world.',
      'He denied that our world’s reliable processes are epistemically justified.',
      'He distinguished "strong justification" (actually reliable belief-formation, which demon victims lack) from "weak justification" (blameless, non-culpable conformity to normal epistemic standards, which demon victims possess).',
    ],
    correctIndex: 3,
    correctExplanation:
      'In his 1988 reply to the New Evil Demon Problem, Goldman concedes our intuition that demon victims are *not* epistemically blameworthy, while insisting they miss objective truth-tracking reliability. Thus he splits justification: strong (reliable in the actual world—necessary for knowledge) vs weak (blameless, or reliable in normal worlds).',
    teachingTakeaway:
      'Goldman’s split turns the New Evil Demon clash into two distinct virtues: objective truth-tracking (strong) vs. subjective blamelessness (weak).',
    distractorAnalysis: {
      0: {
        trapName: 'Conversion Myth',
        whyTempting: 'Laurence BonJour famously switched from coherentism to foundationalism.',
        refutation: 'Goldman remained a steadfast externalist reliabilist and explicitly maintained strong justification tracks actual reliability.',
      },
      1: {
        trapName: 'Anti-Factive Absurdity',
        whyTempting: 'Sympathy for the victim runs high.',
        refutation: 'Even internalists agree demon victims have *false* beliefs and therefore cannot have *knowledge*.',
      },
      2: {
        trapName: 'Reliabilist Self-Betrayal',
        whyTempting: 'Actual reliability varies across worlds.',
        refutation: 'Goldman anchors strong justification precisely in actual-world (or normal-world) reliability.',
      },
    },
  },
  {
    id: 'epi-q103',
    number: 103,
    tier: 'Advanced',
    subfield: 'Justification & Epistemic Architecture',
    topic: 'Cognitive Penetration and Phenomenal Conservatism',
    sourceAnchor: 'Susanna Siegel, "Cognitive Penetrability and Perceptual Justification" (2012); Peter Markie (2005)',
    stem: 'Suppose Jill irrationally fears snakes so intensely that whenever she sees coiled garden hoses in dim light, it genuinely *looks* to her like a snake (cognitive penetration). Why does this pose a severe counterexample to unqualified Phenomenal Conservatism ("if it seems to S that p, S thereby has prima facie justification for p")?',
    options: [
      'Because Jill’s visual seeming was causally hijacked by her own irrational belief/fear, so letting that seeming confer new justification on "there is a snake" creates illegitimate epistemic bootstrapping from an unjustified fear.',
      'Because Phenomenal Conservatism denies that visual experiences count as "seemings."',
      'Because cognitive penetration proves that human eyes have no cones or rods.',
      'Because Jill cannot introspectively notice that it seems to her there is a snake.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Phenomenal Conservatism (Huemer) grants prima facie justification to *every* seeming absent defeaters. Siegel’s hijacked-experience objection (and Markie’s gold-panning case) shows that when prior bias, desire, or irrational fear penetrates perception and generates a seeming that p, taking that seeming as a fresh reason for p allows irrationality to launder itself into epistemic justification.',
    teachingTakeaway:
      'When desires or biases shape what *seems* true, taking seemings at face value risks circular self-rationalization.',
    distractorAnalysis: {
      1: {
        trapName: 'Scope Misreading',
        whyTempting: 'Some distinguish sensory experiences from intellectual seemings.',
        refutation: 'Huemer explicitly includes sensory, mnemonic, and intellectual seemings under Phenomenal Conservatism.',
      },
      2: {
        trapName: 'Neurobiology Strawman',
        whyTempting: 'Cognitive penetration is also debated in vision science.',
        refutation: 'The epistemological objection takes cognitive penetration as a premise about top-down modulation, not retinal anatomy.',
      },
      3: {
        trapName: 'Access Failure Error',
        whyTempting: 'Implicit biases operate unconsciously.',
        refutation: 'Jill is fully aware that it visually looks like a snake; the flaw is the *etiological hijacking* behind that appearance.',
      },
    },
  },
  {
    id: 'epi-q104',
    number: 104,
    tier: 'Advanced',
    subfield: 'Gettier, Luck & Modal Epistemology',
    topic: 'Zagzebski’s Inescapable Gettier Recipe',
    sourceAnchor: 'Linda Zagzebski, "The Inescapability of Gettier Problems," Philosophical Quarterly (1994)',
    stem: 'What is Linda Zagzebski’s structural proof in "The Inescapability of Gettier Problems" regarding ANY fallibilist analysis of knowledge of the form "True Belief + X"?',
    options: [
      'Any successful definition of knowledge must drop the truth condition altogether.',
      'Gettier cases arise exclusively when an agent commits a formal deductive fallacy.',
      'Only internalist theories fall prey to Gettier cases; externalist reliabilism is mathematically immune.',
      'As long as condition X does not logically entail truth (fallibilism), you can construct a two-step "bad luck + canceling good luck" case where X holds, p would be false, yet a freak accident makes p true anyway—producing a Gettier counterexample.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Zagzebski proved a general recipe: take ANY non-truth-entailing warrant condition X (internalist, reliabilist, coherentist, or virtue-based). First, arrange a case where S satisfies X but gets bad luck so S would be wrong; second, superimpose a stroke of independent good luck that makes p true anyway for an unrelated reason. Thus X + True Belief is satisfied without knowledge—forcing either infallibilism or primitive luck/aptness conditions.',
    teachingTakeaway:
      'Any fallible "True Belief + X" formula can be Gettiered via Zagzebski’s double-luck recipe unless X directly links truth to the belief’s basis.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Truth Absurdity',
        whyTempting: 'If truth + X fails, maybe drop truth?',
        refutation: 'Knowledge is universally factive; Zagzebski uses the recipe to motivate virtue-aptness or knowledge-first primitivism, not non-factivity.',
      },
      1: {
        trapName: 'Deductive Blame',
        whyTempting: 'Gettier’s Smith case used disjunction introduction.',
        refutation: 'Russell’s clock, fake barns, and Zagzebski’s recipe require zero deductive error.',
      },
      2: {
        trapName: 'Externalist Immunity Myth',
        whyTempting: 'Early externalists hoped reliability beat Gettier.',
        refutation: 'Goldman’s Fake Barns proved reliabilism is just as vulnerable to Zagzebski’s double-luck schema.',
      },
    },
  },
  {
    id: 'epi-q105',
    number: 105,
    tier: 'Advanced',
    subfield: 'Gettier, Luck & Modal Epistemology',
    topic: 'Pritchard’s Anti-Luck Virtue Epistemology',
    sourceAnchor: 'Duncan Pritchard, "Anti-Luck Virtue Epistemology," Journal of Philosophy (2012)',
    stem: 'Why does Duncan Pritchard combine BOTH an anti-luck condition (modal safety) AND a virtue-theoretic ability condition ("cognitive agency"), arguing neither alone suffices for knowledge?',
    options: [
      'Because virtue ability applies only to moral knowledge while safety applies only to mathematics.',
      'Because safety alone passes "Temp" cases (where a hidden guardian guarantees truth externally without your skill), while ability alone passes "Fake Barn" environmental-luck cases where your skill succeeds despite extreme modal luck.',
      'Because combining them turns fallible knowledge into Cartesian infallibility.',
      'Because safety entails sensitivity, which entails universal epistemic closure.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Pritchard shows that safety alone fails on Lehrer-style "Temp" cases (someone secretly sets the thermostat whenever Temp checks the broken wall thermometer, making Temp’s belief safe without cognitive skill), while bare virtue-ability fails on Fake Barn environmental luck (Henry exercises good vision yet could easily have looked at a facade). Knowing requires cognitive success *significantly* attributable to ability AND safe from easy error.',
    teachingTakeaway:
      'Neither bare reliability/safety nor bare cognitive skill alone handles both Temp-style helpers and Fake Barn luck.',
    distractorAnalysis: {
      0: {
        trapName: 'Artificial Domain Split',
        whyTempting: 'Virtue terms sound ethical.',
        refutation: 'Both epistemic ability and safety apply universally across perception, inference, and science.',
      },
      2: {
        trapName: 'Infallibilist Distortion',
        whyTempting: 'Adding conditions looks stricter.',
        refutation: 'Pritchard’s anti-luck virtue epistemology remains resolutely fallibilist.',
      },
      3: {
        trapName: 'Modal Equivalence Error',
        whyTempting: 'Safety and sensitivity are contrapositive-adjacent conditionals.',
        refutation: 'Safety neither entails sensitivity nor validates unrestricted multi-premise closure (actually safety helps preserve single-premise closure where sensitivity breaks it).',
      },
    },
  },
  {
    id: 'epi-q106',
    number: 106,
    tier: 'Advanced',
    subfield: 'Gettier, Luck & Modal Epistemology',
    topic: 'Sosa’s Animal vs. Reflective Knowledge in Fake Barn County',
    sourceAnchor: 'Ernest Sosa, A Virtue Epistemology, ch. 2 & ch. 5 (2007)',
    stem: 'How does Ernest Sosa diagnose Henry’s epistemic standing when Henry looks straight at the single real barn in Fake Barn County?',
    options: [
      'Henry lacks even basic animal knowledge because nearby facades cause retinal interference.',
      'Henry possesses full reflective knowledge because he has no evidence of fake barns.',
      'Henry possesses "animal knowledge" (his first-order perceptual belief is apt—true because of his competent eyesight), yet lacks "reflective knowledge" because he lacks an apt second-order endorsement that conditions are friendly to barn-spotting.',
      'Henry’s belief is neither accurate nor adroit.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Sosa distinguishes animal knowledge (apt belief) from reflective knowledge (apt belief aptly noted—meta-aptness). Looking at the one genuine barn in broad daylight, Henry’s perceptual competence explains why he gets the truth (animal knowledge). Yet his implicit background confidence that his barn-belief is safe/normal is *not* apt given the surrounding county of fakes, depriving him of reflective knowledge.',
    teachingTakeaway:
      'Sosa saves perceptual aptness in Fake Barn County as "animal knowledge" while isolating the flaw at the higher, reflective tier.',
    distractorAnalysis: {
      0: {
        trapName: 'Causal Interference Fabrication',
        whyTempting: 'Gettier cases often break causal links.',
        refutation: 'Nearby fake barns do not touch light waves traveling from the *real* barn to Henry’s retina.',
      },
      1: {
        trapName: 'Internalist Conflation',
        whyTempting: 'Subjectively Henry did nothing blamable.',
        refutation: 'Sosa’s reflective knowledge demands *apt* second-order tracking of epistemic safety, which fails when conditions are deceptive.',
      },
      3: {
        trapName: 'Performance Collapse',
        whyTempting: 'Denying full knowledge tempts people to deny every A in AAA.',
        refutation: 'Henry hits the truth (accurate) using healthy eyes (adroit).',
      },
    },
  },
  {
    id: 'epi-q107',
    number: 107,
    tier: 'Advanced',
    subfield: 'Gettier, Luck & Modal Epistemology',
    topic: 'Safety vs. Counterexamples in Modal Epistemology',
    sourceAnchor: 'Juan Comesaña, "Unsafe Knowledge," Synthese (2005); Ernest Sosa (1999)',
    stem: 'In Juan Comesaña’s "Halloween Party" counterexample to Safety, Judy plans to disguise herself at an intersection and flip a coin: if Heads she wears a scary mask (inducing someone to believe "Judy is wearing a scary mask" only if true), if Tails she skips the party entirely. Wait—actually in Comesaña’s setup, a reliable witness Andy tells you Judy is there because Andy only stays if Judy is at the corner wearing a specific costume, EXCEPT there is a coin-flip chance Andy would have lied had Judy picked a different corner. What is Comesaña’s general challenge to modal Safety?',
    options: [
      'That Safety requires checking all logically impossible worlds.',
      'That Safety fails whenever an agent knows p only via a narrow epistemic path where an equally easy nearby contingency would have triggered false belief on the *same* or closely related basis.',
      'That an agent can genuinely *know* p even when a near-by world exists where the agent falsely believes p on a similar basis—showing strict Safety may be too strong.',
      'That Safety reduces epistemic justification to deductive logical entailment.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Comesaña’s Halloween Party case (2005), Andy normally tells the truth, and when you pass the corner you recognize Judy directly—or rely on a quirky arrangement where in the actual world your belief is well-grounded knowledge, yet a coin flip made a false belief via the same apparent route very easy (Michael is at the party wearing a mask only on Tails, say, tricking you if Tails came up). Comesaña uses this to argue that you can have genuine *knowledge* that is *unsafe*.',
    teachingTakeaway:
      'Comesaña’s Halloween Party argues that even modal Safety can sometimes exclude genuine knowledge when deceptive possibilities lie modally close.',
    distractorAnalysis: {
      0: {
        trapName: 'Infallibilism Confusion',
        whyTempting: 'Safety talks about possible worlds.',
        refutation: 'Safety explicitly limits quantification to *nearby* (close) worlds, never impossible or remote ones.',
      },
      1: {
        trapName: 'Concession Trap',
        whyTempting: 'Safety advocates themselves point out basis-relativity fixes.',
        refutation: 'Comesaña’s point is precisely that *despite* knowing p in the actual case, nearby error threatens Safety—making Safety too strong rather than too weak.',
      },
      3: {
        trapName: 'Deductivist Misattribution',
        whyTempting: 'Modality sounds logical.',
        refutation: 'Safety is a subjunctive counterfactual tracking condition, not deductive entailment.',
      },
    },
  },
  {
    id: 'epi-q108',
    number: 108,
    tier: 'Advanced',
    subfield: 'Skepticism, Closure & Contextualism',
    topic: 'Lewis’s Rules of Proper Ignoring',
    sourceAnchor: 'David Lewis, "Elusive Knowledge," Australasian Journal of Philosophy (1996)',
    stem: 'In David Lewis’s contextualist account ("S knows p iff S’s evidence eliminates every ~p-possibility except those properly ignored"), why does even *mentioning* the Evil Demon hypothesis temporarily destroy our knowledge of ordinary facts like "I have hands"?',
    options: [
      'Because mentioning a skeptical scenario proves empirically that we live in a simulation.',
      'By the Rule of Attention: any possibility that is actually attended to in the conversational context is automatically NOT properly ignored—making it relevant, uneliminated by sensory evidence, and fatal to knowledge-claims in that context.',
      'Because the Rule of Resemblance makes brains-in-vats physically indistinguishable from oak trees.',
      'Because contextualism defines "knows" to mean "cannot possibly be wrong across any conversation."',
    ],
    correctIndex: 1,
    correctExplanation:
      'Lewis pairs six permissive/restrictive rules of proper ignoring with the explosive Rule of Attention: "a possibility not ignored at all is ipso facto not properly ignored." Merely bringing up BIVs in a philosophy seminar forces conversationalists to attend to uneliminated ~p-worlds, raising the semantic standard of "knows" until they turn back to normal life (hence "Elusive Knowledge").',
    teachingTakeaway:
      'For Lewis, philosophy classrooms destroy knowledge not by refuting science, but by violating the Rule of Attention—making skeptical worlds unignorable.',
    distractorAnalysis: {
      0: {
        trapName: 'Metaphysical Leap',
        whyTempting: 'Attending to a scenario feels spooky.',
        refutation: 'Attending to a possibility shifts conversational semantics; it says nothing about its empirical probability.',
      },
      2: {
        trapName: 'Rule Misapplication',
        whyTempting: 'The Rule of Resemblance is another genuine rule in Lewis (1996).',
        refutation: 'Resemblance explains *lottery* and *fake barn* cases (salient uneliminated worlds resemble actual ones), whereas the Rule of Attention explains why raising BIVs shifts standards.',
      },
      3: {
        trapName: 'Invariantist Scepticism',
        whyTempting: 'High-stakes standards look invariant.',
        refutation: 'Lewis explicitly defends semantic *contextualism*, where "knows" easily holds in everyday low-standard contexts.',
      },
    },
  },
  {
    id: 'epi-q109',
    number: 109,
    tier: 'Advanced',
    subfield: 'Skepticism, Closure & Contextualism',
    topic: 'Wright’s Warrant Transmission Failure',
    sourceAnchor: 'Crispin Wright, "(Anti-)Sceptics Simple and Subtle: G.E. Moore and John McDowell," PPR (2002)',
    stem: 'Why does Crispin Wright argue that Moore’s inference ("Here is one hand; if here is a hand, there is an external world; therefore there is an external world") exhibits *transmission failure* EVEN IF closure of knowledge holds?',
    options: [
      'Because Moore’s conditional premise "if here is a hand, there is an external world" is logically false.',
      'Because perceptual belief in hands cannot be justified under any theory.',
      'Because epistemic closure applies only to formal arithmetic, never empirical statements.',
      'Because perceptual warrant for "here is a hand" already presupposes (depends on) prior antecedent entitlement to "there is an external world"; therefore warrant cannot *transmit* across the entailment from premise to conclusion without vicious circularity.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Wright separates Epistemic Closure (if you have warrant for P and know P entails Q, you have warrant for Q) from Warrant Transmission (you *acquire* warrant for Q *in virtue of* inferring it from P). In Moore’s proof, perceptual appearances only count as evidence for a real hand if an external world isn’t a dream/matrix—so you must already be entitled to Q before P gains perceptual warrant.',
    teachingTakeaway:
      'Closure says "if justified in P, justified in entailed Q"; Transmission says "warrant *flows* from P to Q." Wright preserves Closure while rejecting Transmission for Moore.',
    distractorAnalysis: {
      0: {
        trapName: 'Logical Validity Error',
        whyTempting: 'Faulty arguments often fail on validity.',
        refutation: 'Every party agrees Moore’s argument is deductively valid.',
      },
      1: {
        trapName: 'Radical Skepticism Confusion',
        whyTempting: 'Denying Moore’s proof looks skeptical.',
        refutation: 'Wright is an *anti-skeptic* who defends non-evidential "entitlement" to the external world; he only rejects Moore’s claim to *prove* it perceptually.',
      },
      2: {
        trapName: 'Scope Restriction',
        whyTempting: 'Mathematical proofs cleanly transmit warrant.',
        refutation: 'Ordinary empirical inferences (e.g., "Here is a footprint, so someone walked here") transmit warrant cleanly; only foundational anti-skeptical proofs fail transmission.',
      },
    },
  },
  {
    id: 'epi-q110',
    number: 110,
    tier: 'Advanced',
    subfield: 'Skepticism, Closure & Contextualism',
    topic: 'Pritchard’s Non-Epistemic Hinge Commitment',
    sourceAnchor: 'Duncan Pritchard, Epistemic Angst (2015)',
    stem: 'How does Duncan Pritchard’s "non-epistemic" hinge epistemology avoid violating Epistemic Closure while still denying that we *know* anti-skeptical hinges like "I am not a Brain-in-a-Vat"?',
    options: [
      'Because hinge commitments are arational, non-belief propositional commitments ("über hinge commitment") that are not in the market for knowledge or epistemic evaluation at all—so Closure (which governs *beliefs* acquired by competent deduction) never fires across them.',
      'Because Pritchard rejects single-premise Epistemic Closure altogether alongside Nozick and Dretske.',
      'Because brains-in-vats actually possess hands made of simulated code.',
      'Because Pritchard treats hinges as high-probability inductive hypotheses confirmed by neurology.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Epistemic Angst, Pritchard distinguishes genuine *knowledge-apt beliefs* (subject to rational assessment and Epistemic Closure) from *hinge commitments* (visceral, arational commitments constitutive of being a rational inquirer at all). Because you don’t acquire a belief in "I am not a BIV" through ratiocinative belief-formation—it isn’t an ordinary belief at all—the Closure principle simply does not apply across the hinge!',
    teachingTakeaway:
      'Pritchard’s anti-skeptical judo: keep Epistemic Closure intact by arguing anti-skeptical hinges aren’t epistemically evaluable *beliefs* in the first place.',
    distractorAnalysis: {
      1: {
        trapName: 'Nozickian Assimilation',
        whyTempting: 'Denying K(~BIV) while keeping K(hands) looks like Closure denial.',
        refutation: 'Pritchard explicitly rejects Closure-denial as "abominable conjunctions" and restricts Closure carefully to belief-yielding competent deduction.',
      },
      2: {
        trapName: 'Chalmers Virtual Realism Swap',
        whyTempting: 'David Chalmers argues simulated hands might still count as real digital objects.',
        refutation: 'That is Chalmers’s metaphysical simulation realism, completely distinct from Pritchard’s Wittgensteinian hinge epistemology.',
      },
      3: {
        trapName: 'Inductive Misreading',
        whyTempting: 'Neurology gives practical plausibility.',
        refutation: 'Any empirical evidence from neurology already presupposes our perceptual hinges aren’t radically deceived.',
      },
    },
  },
  {
    id: 'epi-q111',
    number: 111,
    tier: 'Advanced',
    subfield: 'Skepticism, Closure & Contextualism',
    topic: 'Multi-Premise Closure and the Lottery Paradox',
    sourceAnchor: 'John Hawthorne, Knowledge and Lotteries (2004)',
    stem: 'In John Hawthorne’s Knowledge and Lotteries, how does the Lottery Paradox create a sharp dilemma for *Multi-Premise Epistemic Closure*?',
    options: [
      'It proves that buying lottery tickets is always prudentially rational.',
      'It shows that nobody can know the sum of two positive integers.',
      'It proves that testimonial knowledge cannot survive probabilistic uncertainty.',
      'If you knew each individual ticket i will lose (based on 1-in-N odds) and closed knowledge across conjunction (multi-premise closure), you would deduce you know Ticket 1 loses & ... & Ticket N loses—contradicting the known fact that one ticket must win.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Hawthorne shows a deep trilemma among (1) ordinary fallibilist statistical knowledge ("I can’t afford a safari—my lottery ticket won’t win"), (2) our intuition that purely probabilistic lottery beliefs aren’t knowledge, and (3) Multi-Premise Closure. If mere 0.999999 probability sufficed for knowledge of each ticket losing, closing knowledge under conjunction would yield knowing a contradiction with the guaranteed draw!',
    teachingTakeaway:
      'Lotteries block pure high-probability fallibilism: statistical odds alone, no matter how high, clash with conjunctive closure.',
    distractorAnalysis: {
      0: {
        trapName: 'Expected Utility Confusion',
        whyTempting: 'Lotteries also feature in decision theory.',
        refutation: 'Lotteries usually have negative expected monetary value; the paradox is purely epistemic.',
      },
      1: {
        trapName: 'Arithmetic Scepticism',
        whyTempting: 'Lottery odds involve numbers.',
        refutation: 'Deductive arithmetic knowledge is completely unaffected.',
      },
      2: {
        trapName: 'Testimony Conflation',
        whyTempting: 'A newspaper report saying "you lost" *does* give knowledge!',
        refutation: 'Indeed, Hawthorne highlights that *testimony* from an official draw gives knowledge, whereas bare *statistical odds* beforehand do not.',
      },
    },
  },
  {
    id: 'epi-q112',
    number: 112,
    tier: 'Advanced',
    subfield: 'Virtue & Knowledge-First Epistemology',
    topic: 'The Swamping Problem for Reliabilism',
    sourceAnchor: 'Linda Zagzebski, "The Search for the Source of Epistemic Good" (2003); Jonathan Kvanvig (2003)',
    stem: 'Why does the Swamping Problem threaten simple process reliabilism’s ability to explain Plato’s Meno question (why knowledge is more valuable than mere true belief)?',
    options: [
      'Because if the reliability of a belief-forming process is valuable solely instrumentally (as a reliable means to truth), then once a belief actually achieves truth, the extra instrumental value of being reliably caused adds zero further value—just as a great espresso tastes no better for having come from a reliable machine.',
      'Because reliable processes always produce false beliefs more often than true ones.',
      'Because process reliabilism claims that truth has no epistemic value whatsoever.',
      'Because the Swamping Problem proves that externalism collapses into Pyrrhonian skepticism.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Zagzebski’s Espresso Machine analogy crystallizes the Swamping Problem: suppose a reliable espresso maker usually brews delicious coffee, whereas a broken one gets lucky once. Once both cups are on the table and taste equally delicious (truth), the reliable origin adds nothing to the cup’s value. Likewise, pure instrumentalist reliabilism ("veritism") sees truth as the sole final epistemic good, letting truth "swamp" the extra value of reliability.',
    teachingTakeaway:
      'If justification is merely instrumental to truth, then once you have truth, reliability adds no final value—motivating virtue-credit views.',
    distractorAnalysis: {
      1: {
        trapName: 'Definition Contradiction',
        whyTempting: 'Swamping sounds like error flooding truth.',
        refutation: 'Reliability by definition produces a high ratio of true beliefs.',
      },
      2: {
        trapName: 'Veritist Inversion',
        whyTempting: 'Swamping makes truth-value seem paradoxical.',
        refutation: 'Veritist reliabilism treats truth as *the* fundamental epistemic good—that is precisely why truth swamps mere instrumental means.',
      },
      3: {
        trapName: 'Skeptical Overreach',
        whyTempting: 'A theory’s value gap feels damaging.',
        refutation: 'The Swamping Problem concerns axiology of knowledge (Meno value problem), not skepticism about whether knowledge exists.',
      },
    },
  },
  {
    id: 'epi-q113',
    number: 113,
    tier: 'Advanced',
    subfield: 'Virtue & Knowledge-First Epistemology',
    topic: 'Williamson’s Anti-Luminosity Argument',
    sourceAnchor: 'Timothy Williamson, Knowledge and Its Limits, ch. 4 (2000)',
    stem: 'How does Timothy Williamson argue in Knowledge and Its Limits that no non-trivial mental condition—not even "feeling cold" or "being in pain"—is luminous (such that whenever it obtains, one is always in a position to know it obtains)?',
    options: [
      'By denying that conscious sensations exist at all (eliminative materialism).',
      'By invoking Freudian unconscious repression in every human action.',
      'By constructing a gradual Sorites series from feeling freezing cold at t_0 to feeling warm at t_n (imperceptible millisecond increments), combined with a safety/margin-for-error principle: if luminosity held everywhere, knowing C at t_i would require C to still hold at nearby indistinguishable t_(i+1), forcing C to hold all the way to t_n—contradiction.',
      'By claiming human memory fades after one millisecond.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Williamson’s anti-luminosity theorem challenges Cartesian transparency of the mind from the inside. Assume condition C is luminous: whenever C holds, you can know C holds. Because human discrimination has finite resolution, knowing C at t_i requires C not to fail at imperceptibly close t_(i+1) (margin-for-error / safety). Iterating across a slow warming series from freezing to warm forces C to obtain when you clearly feel warm!',
    teachingTakeaway:
      'Finite cognitive discrimination + safety rules out Cartesian "luminous" mental states—breaking the internalist dream of an infallible mental sanctuary.',
    distractorAnalysis: {
      0: {
        trapName: 'Eliminativist Misreading',
        whyTempting: 'Williamson attacks Cartesian introspection.',
        refutation: 'Williamson fully affirms genuine qualia and feelings; he denies only that we have guaranteed *infallible epistemic access* across every border case.',
      },
      1: {
        trapName: 'Psychoanalytic Drift',
        whyTempting: 'Subconscious feelings seem non-luminous.',
        refutation: 'Williamson’s argument targets fully conscious, attended phenomenal states along Sorites boundaries, not repressed desires.',
      },
      3: {
        trapName: 'Mnemonic Confusion',
        whyTempting: 'The series moves through time t_0...t_n.',
        refutation: 'The step from t_i to t_(i+1) relies on finite perceptual discrimination and safety, not memory decay.',
      },
    },
  },
  {
    id: 'epi-q114',
    number: 114,
    tier: 'Advanced',
    subfield: 'Virtue & Knowledge-First Epistemology',
    topic: 'Stanley and Williamson’s Intellectualism about Knowing-How',
    sourceAnchor: 'Jason Stanley and Timothy Williamson, "Knowing How," Journal of Philosophy (2001)',
    stem: 'How do Jason Stanley and Timothy Williamson defend "intellectualism" (that knowing how to ride a bicycle is a species of knowing-that) against Ryle’s regress objection?',
    options: [
      'By agreeing with Ryle that knowing-how is a non-propositional behavioral habit.',
      'By analyzing "Hannah knows how to F" via standard linguistics as knowing a proposition "w is a way for Hannah to F" entertained under a *practical mode of presentation*, without requiring prior conscious rule-recitation.',
      'By insisting every cyclist silently recites Newton’s equations of angular momentum before pedaling.',
      'By eliminating propositional knowledge entirely in favor of embodied skill.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Stanley and Williamson treat "knows how to F" uniformly with "knows where/when/who to F" as propositional knowledge (knowing for some way w that w is a way to F). To explain why someone who watched a lecture still might not know how to swim, they invoke Fregean *modes of presentation*: knowing-how grasps the proposition under a *practical* mode of presentation, avoiding Ryle’s rule-consulting regress.',
    teachingTakeaway:
      'Stanley & Williamson rescue propositionalism about know-how via practical modes of presentation—turning know-how into embodied knowing-that.',
    distractorAnalysis: {
      0: {
        trapName: 'Rylean Anti-Intellectualism',
        whyTempting: 'Ryle championed behavioral dispositions.',
        refutation: 'Stanley and Williamson explicitly *oppose* Ryle’s anti-intellectualism.',
      },
      2: {
        trapName: 'Regress Caricature',
        whyTempting: 'Ryle accused intellectualists of requiring conscious rule recitation.',
        refutation: 'Stanley & Williamson explicitly deny that knowing a proposition requires consciously reciting or entertaining it as an explicit maxim prior to acting.',
      },
      3: {
        trapName: 'Radical Pragmatism Flip',
        whyTempting: 'Hetherington proposes reducing knowing-that to knowing-how!',
        refutation: 'Stanley & Williamson argue the exact reverse: reducing knowing-how to knowing-that.',
      },
    },
  },
  {
    id: 'epi-q115',
    number: 115,
    tier: 'Advanced',
    subfield: 'Virtue & Knowledge-First Epistemology',
    topic: 'The Tertiary Value Problem',
    sourceAnchor: 'Duncan Pritchard, "Recent Work on Epistemic Value," American Philosophical Quarterly (2007)',
    stem: 'Duncan Pritchard divides the Meno Value Problem into three distinct levels. What is the "Tertiary Value Problem"?',
    options: [
      'Explaining why knowledge is not merely *slightly more* valuable than true belief, but *different in kind*—possessing a distinctive non-instrumental final value not reducible to summing truth plus reliability.',
      'Explaining why true belief is more valuable than false belief.',
      'Explaining why three true beliefs are more valuable than two true beliefs.',
      'Explaining why mathematical knowledge pays higher salaries than artistic skill.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Pritchard distinguishes: Primary (why is knowledge > mere true belief?), Secondary (why is knowledge > ANY proper subset of its parts, e.g., Gettierized JTB?), and Tertiary (why does knowledge possess *distinctive* value—different in kind, not merely degree, like a cup of coffee vs an artwork?). Virtue theorists argue cognitive achievement through ability has intrinsic final value.',
    teachingTakeaway:
      'Primary asks "better than true belief?"; Secondary asks "better than its parts?"; Tertiary asks "uniquely valuable in kind?"',
    distractorAnalysis: {
      1: {
        trapName: 'Zero-Order Confusion',
        whyTempting: 'Truth beats falsehood trivially.',
        refutation: 'Comparing truth to falsity isn’t even the Primary Meno problem, which compares knowledge to *true* belief.',
      },
      2: {
        trapName: 'Quantitative Parody',
        whyTempting: '"Tertiary" sounds like "three."',
        refutation: 'Tertiary marks the third, deepest tier of the value hierarchy—qualitative distinctiveness.',
      },
      3: {
        trapName: 'Pragmatic/Economic Conflation',
        whyTempting: 'Instrumental financial utility is easy to explain.',
        refutation: 'The Tertiary Value Problem strictly concerns *epistemic* (especially final/non-instrumental) value.',
      },
    },
  },
  {
    id: 'epi-q116',
    number: 116,
    tier: 'Advanced',
    subfield: 'Formal & Bayesian Epistemology',
    topic: 'Makinson’s Preface Paradox',
    sourceAnchor: 'David Makinson, "The Paradox of the Preface," Analysis (1965)',
    stem: 'An accomplished historian writes a 400-page nonfiction book containing thousands of well-researched claims p_1, p_2, ..., p_n, believing each individual claim justifiably, yet humbly writes in the preface "Surely at least one claim in this book is mistaken." Why does this Preface Paradox expose a deeper tension than simple intellectual carelessness?',
    options: [
      'Because historians are required by academic norms to write false disclaimers.',
      'Because it proves Bayesian conditionalization violates Kolmogorov’s first axiom.',
      'Because each individual belief and the preface belief ("not all p_1...p_n are true") appear simultaneously epistemically rational, even though their joint set is deductively inconsistent—forcing epistemologists to question either Conjunctive Closure of rational belief or Consistency.',
      'Because the historian secretly intends to deceive readers in Chapter 1.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Unlike Kyburg’s Lottery Paradox (which relies on purely statistical ticket odds), the Preface Paradox arises in real-world scientific and historical inquiry where every single claim is strongly evidentially supported. Yet inductive humility toward human fallibility makes believing "at least one error exists" rational too—yielding a rational yet inconsistent belief set unless we distinguish high-probability credence from binary deductive closure.',
    teachingTakeaway:
      'The Preface Paradox forces epistemology to choose between Consistency, Multi-Premise Closure, and Rational Fallibilism.',
    distractorAnalysis: {
      0: {
        trapName: 'Social Etiquette Reduction',
        whyTempting: 'Prefaces are conventional.',
        refutation: 'The paradox assumes the historian genuinely and rationally *believes* an error lurks somewhere among thousands of hard claims.',
      },
      1: {
        trapName: 'Credence Confusion',
        whyTempting: 'Probabilities behave cleanly here!',
        refutation: 'For a Bayesian, there is *no* paradox in credences: assigning 0.999 to each of 1,000 independent claims naturally makes the conjunction probability ~0.37 (expecting errors)! The paradox hits *binary full belief*.',
      },
      3: {
        trapName: 'Bad-Faith Misreading',
        whyTempting: 'Knowing an error exists sounds dishonest.',
        refutation: 'The author has no idea *which* claim is mistaken, only that human fallibility across 1,000 claims practically guarantees an oversight.',
      },
    },
  },
  {
    id: 'epi-q117',
    number: 117,
    tier: 'Advanced',
    subfield: 'Formal & Bayesian Epistemology',
    topic: 'Goodman’s New Riddle of Induction (Grue)',
    sourceAnchor: 'Nelson Goodman, Fact, Fiction, and Forecast, ch. 3 (1955)',
    stem: 'Nelson Goodman defines "grue" as applying to all things examined before time t just in case they are green, OR not so examined and blue. Given all emeralds observed before t have been green—and therefore ALSO grue—what foundational challenge does this pose to formal confirmation theory?',
    options: [
      'It shows that induction fails unless we possess Cartesian innate ideas of color.',
      'It shows that syntactic confirmation rules (like "all observed Fs are Gs confirms All Fs are Gs") cannot distinguish lawlike/projectible predicates ("green") from gruesome non-projectible ones ("grue") without appealing to pragmatic entrenchment or natural kinds.',
      'It proves that emeralds actually change physical color at midnight on January 1, 3000.',
      'It demonstrates that Bayes’s theorem cannot update on color evidence.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Hume’s Old Riddle asked why observed regularities justify unobserved predictions at all. Goodman’s New Riddle asks *which* regularities project! Syntactically, "All observed emeralds are green" and "All observed emeralds are grue" have identical positive instances, yet project opposite predictions post-t. Goodman solves this via historical "entrenchment" of predicates; realists invoke natural kinds; Bayesians encode asymmetry in unequal priors.',
    teachingTakeaway:
      'Syntactic logic alone cannot tell "green" from "grue": confirmation requires substantive asymmetry in predicates, natural kinds, or priors.',
    distractorAnalysis: {
      0: {
        trapName: 'Rationalist Leap',
        whyTempting: 'Syntax fails, so maybe innate concepts help.',
        refutation: 'Goodman himself is a nominalist/pragmatist who solves projectibility via linguistic *entrenchment*, not innate ideas.',
      },
      2: {
        trapName: 'Semantic Misunderstanding',
        whyTempting: '"Grue" sounds like turning from green to blue.',
        refutation: 'Crucially, an emerald stays *grue* forever only if examined before t—for an unexamined emerald found after t, being grue means being *blue*. No single emerald needs to "change color"!',
      },
      3: {
        trapName: 'Bayesian Incompetence Claim',
        whyTempting: 'Equal likelihoods initially confirm both.',
        refutation: 'Bayesians handle grue by assigning far higher prior probability to "all emeralds are green" than "all emeralds are grue."',
      },
    },
  },
  {
    id: 'epi-q118',
    number: 118,
    tier: 'Advanced',
    subfield: 'Formal & Bayesian Epistemology',
    topic: 'Van Fraassen’s Reflection Principle and Violations',
    sourceAnchor: 'Bas van Fraassen, "Belief and the Will," Journal of Philosophy (1984)',
    stem: 'Bas van Fraassen’s Reflection Principle states that your current credence in A conditional on believing tomorrow your credence in A will be r should equal r: P_t(A | P_(t+1)(A) = r) = r. Under what standard condition do epistemologists show Reflection rationally FAILS?',
    options: [
      'Whenever you expect to gain new empirical evidence through careful scientific experiments tomorrow.',
      'Whenever you expect your reasoning tomorrow to remain completely optimal and unbiased.',
      'Whenever you flip a fair coin and plan to update by strict conditionalization.',
      'When you anticipate future cognitive impairment (like drinking too much, taking an amnesia pill, or suffering epistemic brainwashing) so you distrust your future self’s judgment.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Reflection holds when you treat your future self as an ideally rational Bayesian updater retaining all current evidence (a diachronic Dutch Book punishes violations when you expect honest learning). However, if you foresee becoming drunk ("Ulysses driving home") or forgetting crucial facts (Christensen’s sleeping-drug cases), deferring to your anticipated impaired future credence would be irrational!',
    teachingTakeaway:
      'Reflection treats your future self as an epistemic expert over your present self—which breaks down when you anticipate impairment or information loss.',
    distractorAnalysis: {
      0: {
        trapName: 'Honest Learning Confusion',
        whyTempting: 'New evidence changes future credences.',
        refutation: 'Expecting honest new evidence via Bayesian updating is *precisely* where Reflection holds! Today you average over what future-you will rationally see.',
      },
      1: {
        trapName: 'Optimal-Updater Error',
        whyTempting: 'Optimality is a delicate condition.',
        refutation: 'Expected future rationality (without memory loss) preserves Reflection.',
      },
      2: {
        trapName: 'Standard Coin-Flip Misreading',
        whyTempting: 'Conditionalizing changes P(Heads) from 0.5 to 1 or 0.',
        refutation: 'Before flipping, P(Heads | future P(Heads)=1) = 1 and P(Heads | future P(Heads)=0) = 0—Reflection passes cleanly!',
      },
    },
  },
  {
    id: 'epi-q119',
    number: 119,
    tier: 'Advanced',
    subfield: 'Formal & Bayesian Epistemology',
    topic: 'Joyce’s Accuracy-First Epistemology',
    sourceAnchor: 'James Joyce, "A Nonpragmatic Vindication of Probabilism," Philosophy of Science (1998)',
    stem: 'Why was James Joyce’s Accuracy-First theorem considered a major advance over traditional Dutch Book arguments for Probabilism (requiring credences to obey Kolmogorov’s axioms)?',
    options: [
      'Because Joyce proved that Dutch Book arguments depend on violating deductive logic.',
      'Because Dutch Book arguments appeal to pragmatic betting losses, whereas Joyce showed purely *epistemically* that under a strictly proper scoring rule like the Brier score, any incoherent credence function is strictly accuracy-dominated by some coherent probability function in *every* possible world.',
      'Because Joyce’s theorem requires assigning probability 0.5 to every contingent proposition.',
      'Because Accuracy-First proofs eliminate the need for evidence or conditionalization.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Critics of Dutch Book arguments objected that pragmatic vulnerability to smart bookies shouldn’t determine *epistemic* rationality (maybe rational agents simply refuse to bet, or value things besides money). Joyce bypassed betting completely: measuring pure epistemic closeness to truth (e.g., Brier score squared-error loss), any non-probabilistic credence set is guaranteed to be strictly *less accurate* in every possible world than an available coherent replacement.',
    teachingTakeaway:
      'Accuracy-First replaces pragmatic fear of losing money with pure epistemic pursuit of closeness to truth.',
    distractorAnalysis: {
      0: {
        trapName: 'Logical Misdiagnosis',
        whyTempting: 'Dutch Books punish incoherent betting.',
        refutation: 'The classic complaint against Dutch Books is pragmatic contamination ("betting isn’t epistemic"), not deductive invalidity.',
      },
      2: {
        trapName: 'Indifference Collapse',
        whyTempting: '0.5 minimizes worst-case error for single propositions.',
        refutation: 'Accuracy-First defends Probabilism (satisfying Kolmogorov axioms across *any* coherent distribution), not flat 0.5 priors.',
      },
      3: {
        trapName: 'Dynamic Neglect Myth',
        whyTempting: 'Joyce’s 1998 paper focused on static probabilism.',
        refutation: 'Later Accuracy-First work (Greaves & Wallace, Pettigrew) extends expected-accuracy proofs directly to conditionalization and the Principal Principle.',
      },
    },
  },
  {
    id: 'epi-q120',
    number: 120,
    tier: 'Advanced',
    subfield: 'Social Epistemology, Testimony & Disagreement',
    topic: 'Willful Hermeneutical Ignorance and Contributory Injustice',
    sourceAnchor: 'Gaile Pohlhaus Jr., "Relational Knowing and Epistemic Injustice" (2012); Kristie Dotson, "A Cautionary Tale" (2012)',
    stem: 'How does Kristie Dotson’s concept of "contributory injustice" (building on Gaile Pohlhaus Jr.’s "willful hermeneutical ignorance") go beyond Miranda Fricker’s original category of hermeneutical injustice?',
    options: [
      'Contributory injustice assumes no marginalized community has yet coined concepts for their experiences.',
      'Contributory injustice occurs only when speakers intentionally falsify financial records.',
      'Contributory injustice is equivalent to an epistemic bubble with zero prejudice.',
      'Unlike Fricker’s scenario where *no* collective interpretive resource exists yet, contributory injustice occurs when marginalized groups ALREADY possess apt concepts/resources, yet dominant perceivers willfully refuse to learn or employ them.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In Fricker’s classic example (Carmita Wood before the phrase "sexual harassment" existed), a gap affected everyone’s shared conceptual pool. Dotson and Pohlhaus point out this misses cases where marginalized communities have long developed rich vocabulary and interpretive tools—yet dominant knowers exercise *willful hermeneutical ignorance*, rejecting alternative hermeneutical resources and silencing speakers’ epistemic contributions.',
    teachingTakeaway:
      'Sometimes the interpretive gap isn’t missing words in the world—it’s dominant knowers refusing to recognize concepts marginalized communities already built.',
    distractorAnalysis: {
      0: {
        trapName: 'Fricker Baseline Confusion',
        whyTempting: 'Fricker’s original definition cited a collective lacuna.',
        refutation: 'Dotson created contributory injustice specifically to handle cases where marginalized resources *do* already exist.',
      },
      1: {
        trapName: 'Criminal Fraud Distractor',
        whyTempting: '"Contributory" appears in legal contexts.',
        refutation: 'In social epistemology, "contributory" refers to obstructing someone’s epistemic *contributions* via stubborn conceptual refusal.',
      },
      2: {
        trapName: 'Innocence Assumption',
        whyTempting: 'Bubbles omit things without ill will.',
        refutation: 'Willful hermeneutical ignorance involves culpable, motivated resistance to learning non-dominant frameworks.',
      },
    },
  },
  {
    id: 'epi-q121',
    number: 121,
    tier: 'Advanced',
    subfield: 'Social Epistemology, Testimony & Disagreement',
    topic: 'Conciliationism’s Self-Defeat Objection',
    sourceAnchor: 'Adam Elga, "How to Disagree about How to Disagree" (2010); David Christensen (2013)',
    stem: 'Critics point out that epistemologists disagree just as fiercely about Conciliationism vs. Steadfastness as about anything else. Why does this create a "self-defeat" puzzle for Conciliationism, and how do Adam Elga and David Christensen reply?',
    options: [
      'If Conciliationism tells you to lower confidence whenever peers disagree, then since epistemic peers reject Conciliationism, Conciliationism seemingly orders you to lower confidence in Conciliationism itself; Elga replies with a principled exception ("normative frameworks aren’t self-undermining") while Christensen accepts level-splitting tension.',
      'Conciliationism solves self-defeat by declaring all philosophers non-peers by decree.',
      'Conciliationism applies only to empirical perception and never to philosophical theses.',
      'Elga abandons Conciliationism completely in his 2010 reply.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Wait—philosophers who accept Equal Weight Conciliationism discover that smart colleagues (Kelly, van Inwagen, Sosa) reject it! Does Conciliationism self-undermine? Elga argues coherent epistemic rules cannot smoothly mandate abandoning their own rule-status without paralysis (just like inductive rules shouldn’t self-suspend), whereas Christensen treats epistemic tension ("rational dilemmas") as real when higher-order and rule-level pressures collide.',
    teachingTakeaway:
      'Disagreement about disagreement tests whether an epistemic rule can coherently govern doubts about its own authority.',
    distractorAnalysis: {
      1: {
        trapName: 'Arbitrary Peer-Stripping',
        whyTempting: 'Demoting critics avoids conciliating.',
        refutation: 'Stripping respected colleagues like Thomas Kelly of peer status solely for disagreeing violates Independence.',
      },
      2: {
        trapName: 'Empirical-Only Escape',
        whyTempting: 'Restaurant bills are simpler than philosophy.',
        refutation: 'Philosophical peer disagreement is a central testbed for conciliationist debates.',
      },
      3: {
        trapName: 'False Recantation',
        whyTempting: 'Self-defeat sounds lethal.',
        refutation: 'Elga explicitly defends Conciliationism in his 2010 paper by carving out a coherence exception for fundamental epistemic policies.',
      },
    },
  },
  {
    id: 'epi-q122',
    number: 122,
    tier: 'Advanced',
    subfield: 'Social Epistemology, Testimony & Disagreement',
    topic: 'Epistemic Permissivism vs. The Uniqueness Thesis',
    sourceAnchor: 'Roger White, "Epistemic Permissiveness," Philosophical Perspectives (2005); Miriam Schoenfield (2014)',
    stem: 'What does Roger White’s "Arbitrariness Objection" try to prove against Epistemic Permissivism (the claim that a single body of evidence E can rationally permit believing p OR believing ~p)?',
    options: [
      'That permissive agents must reject Bayes’s theorem for coin flips.',
      'That peer disagreement is impossible if Uniqueness fails.',
      'That if you believe p knowing your exact evidence E equally permits believing ~p, your choice of p becomes as epistemically arbitrary as tossing a coin—making belief feel disconnected from truth-tracking unless you appeal to hidden standards.',
      'That Uniqueness entails radical skepticism about all empirical knowledge.',
    ],
    correctIndex: 2,
    correctExplanation:
      'White defends the Uniqueness Thesis (for any E and p, there is at most one rational doxastic attitude). If interpersonal or intrapersonal permissivism held, then switching to a belief-forming pill yielding p vs ~p would look no more truth-aimed than guessing. Miriam Schoenfield replies via "epistemic standards": each agent rationally follows her own truth-calibrated standard, which isn’t arbitrary from her lights.',
    teachingTakeaway:
      'The Uniqueness vs. Permissivism debate governs whether rational peer disagreement can persist even after full evidence-sharing.',
    distractorAnalysis: {
      0: {
        trapName: 'Formal Distortion',
        whyTempting: 'White uses Bayesian priors in his argument.',
        refutation: 'Subjective Bayesians actually *embrace* permissivism (multiple coherent prior distributions are permissible)! White defends *objective* Bayesian/evidential Uniqueness.',
      },
      1: {
        trapName: 'Inverse Error',
        whyTempting: 'Disagreement and permissivism go together.',
        refutation: 'Permissivism makes *persistent rational peer disagreement* MORE possible (two peers share E and reasonably hold different standards), not impossible.',
      },
      3: {
        trapName: 'Skeptical Attribution',
        whyTempting: 'Demanding one unique rational response looks strict.',
        refutation: 'Uniqueness says *one* attitude (sometimes high confidence, sometimes suspension) is uniquely supported by E—not always skepticism.',
      },
    },
  },
  {
    id: 'epi-q123',
    number: 123,
    tier: 'Advanced',
    subfield: 'Perception, A Priori & Epistemic Norms',
    topic: 'Lackey’s Memory Generativism',
    sourceAnchor: 'Jennifer Lackey, "Why Memory Really Is Generative," Philosophy and Phenomenological Research (2005)',
    stem: 'How does Jennifer Lackey’s "defeater-removal" counterexample aim to refute pure preservationism about memory?',
    options: [
      'A witness misremembers a car’s color due to leading police questions.',
      'A person invents a vivid childhood memory out of thin air and thereby acquires historical knowledge.',
      'An agent forgets why she believes 2 + 2 = 4 and loses arithmetic justification.',
      'Arthur initially perceives a reliable event truly, yet possesses a misleading defeater (so he is unjustified at t1); later he forgets the misleading defeater while retaining the true perceptual memory, becoming justified/knowing at t2 via memory alone.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Suppose Arthur sees a reliable friend put keys on the desk, then hears a false rumor that makes him rationally doubt his eyesight (defeating his justification at t1). Years later, Arthur forgets the false rumor entirely while accurately recalling seeing the keys placed there—or more cleanly, in Lackey’s case Arthur forgets an irrational prejudice that previously blocked his justification. Memory strips the defeater, *generating* justification at t2 that wasn’t present at t1!',
    teachingTakeaway:
      'Memory isn’t purely passive playback: selective forgetting of misleading defeaters or epistemic blocks can newly unlock justification.',
    distractorAnalysis: {
      0: {
        trapName: 'False Memory Strawman',
        whyTempting: 'Eyewitness distortion shows memory is fallible.',
        refutation: 'Fallibility attacks Cartesian trust, not the preservationist thesis "no new justification created."',
      },
      1: {
        trapName: 'Confabulation Absurdity',
        whyTempting: '"Generative" sounds like inventing facts.',
        refutation: 'Epistemic generativism means generating *justification/knowledge*, never fabricating fictional events.',
      },
      2: {
        trapName: 'Preservationist Test Case',
        whyTempting: 'Forgetting original evidence is classic preservationism.',
        refutation: 'Actually preservationists *celebrate* forgetting sources while keeping justified belief; Lackey’s counterexample runs the opposite direction (unjustified at t1 → justified at t2).',
      },
    },
  },
  {
    id: 'epi-q124',
    number: 124,
    tier: 'Advanced',
    subfield: 'Perception, A Priori & Epistemic Norms',
    topic: 'Quine’s Naturalized Epistemology and Kim’s Normativity Critique',
    sourceAnchor: 'W.V.O. Quine, "Epistemology Naturalized" (1969); Jaegwon Kim, "What Is Naturalized Epistemology?" (1988)',
    stem: 'What is Jaegwon Kim’s central objection to Quine’s proposal that epistemology should be abandoned as "first philosophy" and absorbed as a chapter of empirical cognitive psychology?',
    options: [
      'Psychology is strictly descriptive (how sensory inputs *cause* belief outputs), whereas genuine epistemology is essentially *normative* (what we ought to believe, what counts as justification or good evidence)—so dropping normativity changes the subject rather than answering epistemological questions.',
      'Empirical psychologists lack access to brain-imaging machines.',
      'Quine refused to admit that sense perception plays any causal role in belief formation.',
      'Kim argued that all philosophical claims are analytic tautologies proven a priori by Carnap’s Aufbau.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Quine urged replacing normative foundations ("how should we justify science?") with descriptive psychology ("how does the human organism project a rich three-dimensional world from meager two-dimensional retinal stimulations?"). Kim countered that *justification* is an irreducibly normative concept: merely cataloging causal stimulus-response laws leaves out whether beliefs are *rational* or *warranted*.',
    teachingTakeaway:
      'Kim’s "changing the subject" critique: replacing epistemic normativity ("ought") with cognitive psychology ("is") abandons epistemology rather than solving it.',
    distractorAnalysis: {
      1: {
        trapName: 'Methodological Anachronism',
        whyTempting: 'Neuroscience tools evolved later.',
        refutation: 'Kim’s objection is conceptual/meta-normative and holds regardless of how advanced brain scans become.',
      },
      2: {
        trapName: 'Anti-Empiricist Inversion',
        whyTempting: 'Quine criticized classical empiricist *dogmas*.',
        refutation: 'Quine is a thoroughgoing empiricist who puts "irritation of nerve endings" at the center of cognition.',
      },
      3: {
        trapName: 'Positivist Misattribution',
        whyTempting: 'Kim discusses Quine’s critique of Carnap.',
        refutation: 'Kim agrees with Quine against Carnapian foundationalism; Kim’s point is that *even non-foundational* epistemology requires normative criteria of justification.',
      },
    },
  },
  {
    id: 'epi-q125',
    number: 125,
    tier: 'Expert',
    subfield: 'Classical & Pramana Epistemology',
    topic: 'Jñātatā (Cognizedness) vs. Anuvyavasāya (Apperception)',
    sourceAnchor: 'Kumārila Bhaṭṭa, Ślokavārttika vs. Gaṅgeśa / Vācaspati Miśra (Prāmāṇyavāda & Savikalpaka)',
    stem: 'How do Bhāṭṭa Mīmāṃsakas and Nyāya philosophers clash over *how* a subject comes to know that she is having a perception (e.g., "I am perceiving a blue pot")?',
    options: [
      'Bhāṭṭas hold cognition is immediately self-luminous like a lamp, while Nyāya insists no cognition can ever be known.',
      'Nyāya relies on Vedic testimony for introspection, while Bhāṭṭas rely on Buddhist yogic awareness.',
      'Bhāṭṭas deny that cognitions are directly perceived at all, arguing we *infer* a prior mental act from a newly produced property in the object called "cognizedness" (jñātatā); Nyāya rejects jñātatā and posits a distinct second-order mental perception (anuvyavasāya).',
      'Both schools agree with Prabhākara’s tripuṭī-pratyakṣa that every act simultaneously manifests subject, object, and cognition.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Classical India splits four ways on higher-order awareness of cognition: (1) Buddhists (Dharmakīrti) and Advaita/Prabhākara affirm self-illumination (svaprakāśa/svasaṃvedana/tripuṭī); (2) Nyāya defends paraprakāśa via *anuvyavasāya* (a second-order inner perception via manas: "I know the pot"); (3) Kumārila’s Bhāṭṭa school famously refuses even inner perception of the mental act, holding cognition is imperceptible and inferred from *jñātatā* ("knownness" arising on the object).',
    teachingTakeaway:
      'India’s four-way split on self-awareness spans self-luminous awareness (Buddhist/Advaita), higher-order perception (Nyāya anuvyavasāya), and inference from object-knownness (Bhāṭṭa jñātatā).',
    distractorAnalysis: {
      0: {
        trapName: 'School Inversion',
        whyTempting: 'Mīmāṃsā has two branches!',
        refutation: 'Prabhākara Mīmāṃsā holds cognitions are self-luminous (tripuṭī), NOT Kumārila’s Bhāṭṭa school—and Nyāya clearly holds cognitions *can* be known via anuvyavasāya.',
      },
      1: {
        trapName: 'Pramāṇa Mix-Up',
        whyTempting: 'Mīmāṃsā emphasizes Veda.',
        refutation: 'Vedic śabda governs dharma, not everyday introspection of perceiving pots.',
      },
      3: {
        trapName: 'Intra-Mīmāṃsā Collapse',
        whyTempting: 'Kumārila and Prabhākara are both Mīmāṃsakas.',
        refutation: 'Kumārila sharply rejects Prabhākara’s tripuṭī self-luminosity, and Nyāya rejects both tripuṭī and jñātatā.',
      },
    },
  },
  {
    id: 'epi-q126',
    number: 126,
    tier: 'Expert',
    subfield: 'Classical & Pramana Epistemology',
    topic: 'Dharmakīrti’s Svasaṃvedana Regress Argument',
    sourceAnchor: 'Dignāga, Pramāṇasamuccaya I.9–12; Dharmakīrti, Pramāṇavārttika III.320–540',
    stem: 'What is Dignāga and Dharmakīrti’s famous regress argument for *svasaṃvedana* (reflexive self-awareness of every cognition) against higher-order perception models like Nyāya’s *anuvyavasāya*?',
    options: [
      'Higher-order perception requires physical light inside the brain, which is anatomically false.',
      'If a primary cognition C_1 required a numerically distinct second-order cognition C_2 to be known (and remember, you can’t recall C_1 unless it was experienced!), then C_2 would require C_3 ad infinitum—either launching an infinite regress or leaving C_1 forever unconscious.',
      'Because memory requires two independent sensory organs seeing the same universal simultaneously.',
      'Because *svasaṃvedana* proves that an eternal substantial soul (ātman) observes every momentary thought.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Dignāga and Dharmakīrti pair a memory argument with a regress argument: to later remember "I saw blue," you must remember not just blue, but *seeing* blue; if seeing blue (C_1) needed a separate apperception (C_2) to become conscious, C_2 would either remain dark (requiring C_3, regress) or halt arbitrarily—whereas if C_2 illuminates itself, why deny C_1 illuminates itself like a lamp?',
    teachingTakeaway:
      'Dharmakīrti’s anti-regress argument for *svasaṃvedana* prefigures contemporary same-order vs. higher-order theories of consciousness.',
    distractorAnalysis: {
      0: {
        trapName: 'Literal Lamp Fallacy',
        whyTempting: 'Indian texts routinely debate the "lamp illuminating itself" metaphor.',
        refutation: 'The lamp is an epistemological analogy for reflexivity, not optical biology.',
      },
      2: {
        trapName: 'Nyāya Concept Misattribution',
        whyTempting: 'Nyāya distinguishes external senses from internal manas.',
        refutation: 'Buddhists don’t argue from universal-perception; they reject universals altogether.',
      },
      3: {
        trapName: 'Ātmavāda Contradiction',
        whyTempting: 'Self-awareness sounds like "the Self."',
        refutation: 'Dharmakīrti upholds Buddhist *anātman* (no-self): *svasaṃvedana* is the momentary reflexive aspect of a cognition-event itself, NOT a permanent soul!',
      },
    },
  },
  {
    id: 'epi-q127',
    number: 127,
    tier: 'Expert',
    subfield: 'Classical & Pramana Epistemology',
    topic: 'Pyrrhonian Epochē and the Apraxia Charge',
    sourceAnchor: 'Sextus Empiricus, Outlines of Pyrrhonism I.21–24; Against the Ethicists 162–167',
    stem: 'Critics charged Pyrrhonian skeptics with *apraxia* (total paralysis of action: if you suspend belief about everything, how can you avoid walking off cliffs or eating poison?). How does Sextus Empiricus reply while remaining consistent with global *epochē*?',
    options: [
      'He concedes that skeptics quietly believe common-sense propositions in private while arguing skeptically only in debates.',
      'He claims Pyrrhonians follow Stoic cataleptic impressions as certain guides to action.',
      'He invokes the fourfold observance of *phainomena* (guidance of nature, compulsion of affections, handed-down laws/customs, and teaching of arts): skeptics yield passively to how things appear without dogmatically assenting that reality *is* as it appears.',
      'He admits that radical skepticism entails accepting paralysis as a spiritual ideal.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Sextus distinguishes dogmatic belief (*dogma*—assenting to something non-evident about the hidden nature of reality) from non-dogmatic acquiescence to passive appearances (*phainomena*). Hunger moves the skeptic to eat and cliff-appearances move her to step aside by natural compulsion and custom—requiring zero theoretical assent to "bread truly nourishes by essence." (Modern scholars still debate whether Sextus allows "urban" everyday beliefs vs pure "rustic" non-belief!)',
    teachingTakeaway:
      'Pyrrhonism answers the paralysis charge by separating involuntary responsiveness to appearances from epistemic assent to truth-claims.',
    distractorAnalysis: {
      0: {
        trapName: 'Humean Retreat Attribution',
        whyTempting: 'Hume famously admitted nature forces us to drop skepticism outside the study.',
        refutation: 'Sextus insists the Pyrrhonian way of life *consistently* preserves epochē even while walking, eating, and practicing medicine!',
      },
      1: {
        trapName: 'Stoic Conversion',
        whyTempting: 'Stoics invented "cognitive impressions" (phantasia katalēptikē).',
        refutation: 'Pyrrhonians and Academics spent centuries attacking Stoic cognitive impressions as impossible.',
      },
      3: {
        trapName: 'Quietist Surrender',
        whyTempting: 'Ancient caricatures claimed Pyrrho had to be pulled away from wagons by friends.',
        refutation: 'Sextus explicitly mocks those caricatures and shows active skeptics worked as empirical physicians.',
      },
    },
  },
  {
    id: 'epi-q128',
    number: 128,
    tier: 'Expert',
    subfield: 'Justification & Epistemic Architecture',
    topic: 'Vogel’s Bootstrapping vs. Cohen’s Easy Knowledge',
    sourceAnchor: 'Jonathan Vogel, "Reliabilism Leveled," Journal of Philosophy (2000); Stewart Cohen, "Basic Knowledge and the Problem of Easy Knowledge" (2002)',
    stem: 'How does Jonathan Vogel’s "Roxanne" gas-gauge bootstrapping case embarrass pure process reliabilism?',
    options: [
      'Roxanne’s gas gauge is broken and gives false readings.',
      'By repeatedly reading a genuinely reliable gas gauge (never checking the tank directly), concluding "the gauge reads F & the tank is F" at t1, t2, ..., tn, and inducing "the gauge is reliable," Roxanne uses entirely reliable steps—yet intuitively acquires illegitimate bootstrapped knowledge of her instrument’s reliability.',
      'Bootstrapping requires Deductive Closure, which reliabilists reject.',
      'Bootstrapping works only for testimony and never for scientific instruments.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Roxanne’s gas gauge really IS reliable. Step 1 (perception of gauge → "tank is F") is reliable under reliabilism; Step 2 (conjunction of "gauge says F" + "tank is F" → "gauge read accurately on occasion i") is deductively valid; Step 3 (enumerative induction over n cases → "gauge is reliable") is reliable! Thus pure reliabilism seems forced to say Roxanne knows her gauge is reliable *without ever opening the tank*—an absurd epistemic "bootstrapping."',
    teachingTakeaway:
      'Bootstrapping turns valid/reliable local steps into an illicit track-record proof of a source’s own reliability without independent checking.',
    distractorAnalysis: {
      0: {
        trapName: 'Broken-Gauge Misreading',
        whyTempting: 'Many scenarios feature faulty instruments.',
        refutation: 'If the gauge were broken, reliabilism would easily reject it; the whole bite of Vogel’s puzzle is that the gauge *is* actually reliable!',
      },
      2: {
        trapName: 'Closure Avoidance Trap',
        whyTempting: 'Cohen’s *Easy Knowledge* uses Closure ("red wall → not white wall lit red"), whereas Vogel’s *Bootstrapping* uses conjunction + induction.',
        refutation: 'Even if you tinker with closure, bootstrapping uses basic perception + conjunction + induction—and externalists usually *defend* closure.',
      },
      3: {
        trapName: 'Instrument Narrowing',
        whyTempting: 'Roxanne uses a car gauge.',
        refutation: 'Cohen and Vogel immediately generalize the problem to human *vision* and *dogmatism* ("I seem to see red → it’s red → vision wasn’t tricked today").',
      },
    },
  },
  {
    id: 'epi-q129',
    number: 129,
    tier: 'Expert',
    subfield: 'Justification & Epistemic Architecture',
    topic: 'Conee and Feldman’s Generality Problem Diagnosis',
    sourceAnchor: 'Earl Conee and Richard Feldman, "The Generality Problem for Reliabilism," Philosophical Studies (1998)',
    stem: 'Why do Earl Conee and Richard Feldman argue that appeals to "natural kinds" or "psychological realism" fail to solve the Generality Problem for process reliabilism?',
    options: [
      'Because psychological experiments cannot measure reaction times.',
      'Because reliabilists claim every token belief belongs to only one single process type.',
      'Because internalist accessibilism relies on the exact same process-typing dilemma.',
      'Because every concrete belief-forming token simultaneously instantiates multiple genuinely psychological, causal, and natural-kind types at differing breadths ("visual perception in good light," "glancing at a blurry oak at dusk," "forming a bird belief quickly") with wildly divergent truth-ratios—leaving no principled non-ad-hoc rule picking "the" relevant type.',
    ],
    correctIndex: 3,
    correctExplanation:
      'To evaluate whether a *token* cognitive event is reliable, reliabilism must assign it to a repeatable *type* (since tokens only happen once and have truth-ratio 0 or 1). Conee & Feldman systematically test proposed rules—narrowest type (singleton problem!), widest type, "statistically relevant" partitions, cognitive-science levels—and show that natural-kind psychology still admits overlapping functional descriptions with conflicting reliability scores.',
    teachingTakeaway:
      'Conee & Feldman’s challenge isn’t just "processes can be typed many ways"; it’s that *even scientifically real* types cross-cut one another without a principled selector.',
    distractorAnalysis: {
      0: {
        trapName: 'Empirical Measurement Distractor',
        whyTempting: 'Science limits look technical.',
        refutation: 'The objection is conceptual/structural, holding even with complete knowledge of neuroscience.',
      },
      1: {
        trapName: 'Naive Token Collapse',
        whyTempting: 'One event feels like one process.',
        refutation: 'A single event necessarily belongs to infinitely many nested and cross-cutting types.',
      },
      2: {
        trapName: 'Tu Quoque Fallacy',
        whyTempting: 'Some externalists argue *evidence* has a generality problem too.',
        refutation: 'Even if evidentialism faces typing issues, Conee & Feldman argue mental states fix evidential support intrinsically, whereas reliabilism lives or dies by objective frequency over a chosen reference class.',
      },
    },
  },
  {
    id: 'epi-q130',
    number: 130,
    tier: 'Expert',
    subfield: 'Justification & Epistemic Architecture',
    topic: 'Berker’s Critique of Epistemic Teleology',
    sourceAnchor: 'Selim Berker, "Epistemic Teleology and the Separateness of Propositions," Philosophical Review (2013)',
    stem: 'What is Selim Berker’s "Separateness of Propositions" objection against veritistic epistemic teleology (the view that epistemic justification maximizes expected truth / minimizes falsity across one’s beliefs)?',
    options: [
      'Just as utilitarianism permits sacrificing one innocent person to save five, veritistic consequentialism counterintuitively permits forming an epistemically *unjustified* belief in P if doing so causally helps you acquire many true beliefs later (e.g., believing a flattering falsehood boosts confidence so you prove ten theorems).',
      'Epistemic teleology forbids assigning probabilities strictly between 0 and 1.',
      'Epistemic teleology implies that true beliefs are less valuable than false ones.',
      'Separateness of propositions means no two propositions can ever share logical implication.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Drawing a famous parallel to Rawls’s "separateness of persons" critique of act utilitarianism, Berker constructs "epistemic trade-off" cases: suppose an eccentric billionaire (or cognitive psychology quirk) ensures that if you believe "there are an even number of stars" on zero evidence, you’ll gain 100 true beliefs in astrophysics. Veritistic teleology ranks believing that unsupported claim epistemically optimal—violating the intuition that justification for P cannot be bought by causal truth-payoffs on *other* propositions Q!',
    teachingTakeaway:
      'Berker’s parallel to Rawls: just as moral rights forbid sacrificing one person for others’ utility, epistemic norms forbid sacrificing justification for P to get more true beliefs elsewhere.',
    distractorAnalysis: {
      1: {
        trapName: 'Formal Strawman',
        whyTempting: 'Expected-value models use credences.',
        refutation: 'Epistemic teleology (e.g., accuracy-first or Goldmanian veritism) explicitly operates with graded credences.',
      },
      2: {
        trapName: 'Anti-Truth Inversion',
        whyTempting: 'Counterexamples involve adopting falsehoods.',
        refutation: 'Teleology prizes truth above all—which is precisely why it would trade one bad belief for ten true ones!',
      },
      3: {
        trapName: 'Logical Isolation Misreading',
        whyTempting: '"Separateness" sounds atomistic.',
        refutation: 'Berker means epistemic justification respects the *deontological autonomy* of each proposition’s own evidential status rather than aggregating across propositions.',
      },
    },
  },
  {
    id: 'epi-q131',
    number: 131,
    tier: 'Expert',
    subfield: 'Gettier, Luck & Modal Epistemology',
    topic: 'Neta & Rohrbaugh’s Counterexamples to Safety',
    sourceAnchor: 'Ram Neta and Guy Rohrbaugh, "Luminosity and the Safety of Knowledge," Pacific Philosophical Quarterly (2004)',
    stem: 'In Neta and Rohrbaugh’s famous "Water Glass" counterexample against Williamson/Sosa’s Safety condition, you drink pure water from a glass, not realizing someone almost slipped an odorless memory-distorting drug into it (missing by sheer luck, or someone rolled a die and only *barely* didn’t drug you so you’d misjudge how much water you drank). If you judge "I am drinking pure water" safely? Wait—how does their counterexample test Safety?',
    options: [
      'It argues that Safety collapses into Cartesian infallibility.',
      'By arranging that in the actual world you accurately perceive you drank a glass of water, while in a very close possible world you received the tasteless toxin (causing you to hallucinate/falsely judge the same proposition on the same apparent basis)—testing whether genuine knowledge survives close modal hazards when luck kept the poison away.',
      'It shows that liquids cannot be objects of perceptual knowledge.',
      'It demonstrates that Sensitivity is strictly weaker than Safety in every world.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Neta and Rohrbaugh construct scenarios where you actually know p (drinking pure water, or feeling cold at a threshold), yet a near-miss threat (a coin/die nearly put a tasteless hallucinogen in your glass that would induce the *very same* experiential basis and false belief "I am drinking pure water") violates simple basis-relative Safety—pushing defenders of Safety either to refine how "closeness" and "basis" are individuated or concede that knowledge can occasionally be unsafe.',
    teachingTakeaway:
      'Near-miss deceptive threats challenge modal Safety just as Fake Barns challenge bare Reliability.',
    distractorAnalysis: {
      0: {
        trapName: 'Modal Scope Confusion',
        whyTempting: 'Safety uses modal quantification.',
        refutation: 'Safety quantifies only over close worlds, remaining far weaker than infallibility.',
      },
      2: {
        trapName: 'Substance Distractor',
        whyTempting: 'Water appears in Twin-Earth semantics too.',
        refutation: 'The chemical composition of water plays no role here; the case turns on near-miss cognitive interference.',
      },
      3: {
        trapName: 'Logical Direction Error',
        whyTempting: 'Sensitivity and Safety swap antecedent and consequent.',
        refutation: 'Neither strictly entails the other across all worlds (Kripke’s Red Barn is sensitive yet unsafe; inductive/distant cases can be safe yet insensitive).',
      },
    },
  },
  {
    id: 'epi-q132',
    number: 132,
    tier: 'Expert',
    subfield: 'Gettier, Luck & Modal Epistemology',
    topic: 'DeRose vs. Nozick on Sensitivity and Inductive Knowledge',
    sourceAnchor: 'Keith DeRose, "Solving the Skeptical Problem" (1995); Jonathan Vogel, "Tracking, Closure, and Inductive Knowledge" (1987)',
    stem: 'Why does Keith DeRose (following Jonathan Vogel) argue that Nozick’s *Sensitivity* requirement breaks ordinary *inductive* knowledge—such as dropping a trash bag down a 10th-floor garbage chute and knowing "the bag is in the basement"?',
    options: [
      'Because in the closest possible world where the bag isn’t in the basement (it snagged unexpectedly on a nail in the chute), you still didn’t watch it snag, so you would STILL believe it’s in the basement—making ordinary inductive beliefs insensitive!',
      'Because garbage chutes violate single-premise closure only when observed directly.',
      'Because inductive beliefs can never satisfy Safety either.',
      'Because Nozick restricted Sensitivity solely to mathematical theorems.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Vogel’s Garbage Chute (and DeRose’s analysis) exposes a fatal flaw in treating Sensitivity as a necessary condition for knowledge: in the nearest world where the dropped bag failed to reach the basement (because it got stuck halfway down), your evidence—hearing it fall down the chute—looks identical, so you’d still falsely believe it reached the basement! Thus Sensitivity wrongly strips us of ordinary inductive knowledge.',
    teachingTakeaway:
      'Vogel’s Garbage Chute shows Sensitivity over-kills everyday inductive knowledge, motivating DeRose to use Sensitivity only as a conversational *standard-raiser* rather than an absolute condition.',
    distractorAnalysis: {
      1: {
        trapName: 'Observation Confusion',
        whyTempting: 'If you walked downstairs and saw the bag, it *would* be sensitive.',
        refutation: 'Before checking downstairs, the belief is formed purely inductively from dropping it—and closure isn’t even needed to break Sensitivity here.',
      },
      2: {
        trapName: 'Safety Conflation',
        whyTempting: 'Safety and Sensitivity sound interchangeable.',
        refutation: 'If the chute almost never snags, the nearest snag-world is *not* close, so your belief IS *safe* even though *insensitive*!',
      },
      3: {
        trapName: 'Nozick Misattribution',
        whyTempting: 'Nozick discussed math separately.',
        refutation: 'Nozick explicitly aimed Sensitivity at empirical external-world knowledge to answer skepticism.',
      },
    },
  },
  {
    id: 'epi-q133',
    number: 133,
    tier: 'Expert',
    subfield: 'Gettier, Luck & Modal Epistemology',
    topic: 'Turri’s Manifestation vs. Credit in Fake Barn County',
    sourceAnchor: 'John Turri, "Manifest Failure: The Gettier Problem Solved," Philosophers’ Imprint (2011)',
    stem: 'How does John Turri’s "manifestation" account of epistemic competence diagnose Gettier cases—and why does he provocatively suggest standard intuition about Fake Barn County might actually point the opposite way from Ginet/Goldman?',
    options: [
      'Turri claims Gettierized subjects always hallucinate completely.',
      'Turri argues epistemic competence requires infallibility in all remote worlds.',
      'Turri argues knowledge is true belief *manifesting* a competence (not merely *caused* by it via a freak chain); and because in Fake Barn County Henry’s sight of the *real* barn cleanly manifests his visual competence (unlike hidden intervening luck), empirical studies and manifestation favor granting Henry knowledge—or isolating Fake Barns differently from standard Gettier cases.',
      'Turri reduces cognitive manifestation to Bayesian conditionalization.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In "Manifest Failure" (2011) and follow-up empirical philosophy papers (Colaço et al., Turri), Turri shows that "caused by competence" isn’t tight enough (deviant causal chains in Gettier cases). Knowledge requires truth *manifesting* competence. Intriguingly, experimental studies show ordinary speakers widely attribute knowledge in Fake Barn cases where the *real* barn directly triggers proper perceptual manifestation—separating Fake Barns from broken-chain Gettier cases!',
    teachingTakeaway:
      'Turri’s manifestation test separates deviant Gettier chains (competence fails to manifest) from intact perceptual links in Fake Barn environments.',
    distractorAnalysis: {
      0: {
        trapName: 'Hallucination Misreading',
        whyTempting: 'Illusions appear in perception.',
        refutation: 'Turri analyzes standard Gettier cases with normal perception/inference.',
      },
      1: {
        trapName: 'Infallibilist Overstretch',
        whyTempting: 'Competence sounds demanding.',
        refutation: 'Manifesting a fallible disposition does not require infallibility.',
      },
      3: {
        trapName: 'Formalist Swap',
        whyTempting: 'Many epistemologists formalize reliability.',
        refutation: 'Turri draws on metaphysical disposition-manifestation (Aristotle/Sosa), not Bayesian probability.',
      },
    },
  },
  {
    id: 'epi-q134',
    number: 134,
    tier: 'Expert',
    subfield: 'Skepticism, Closure & Contextualism',
    topic: 'Pragmatic Encroachment vs. Nagel’s Psychological Stakes Effect',
    sourceAnchor: 'Jennifer Nagel, "Knowledge Ascriptions and the Psychological Consequences of Thinking about Error," Philosophical Quarterly (2010)',
    stem: 'How does Jennifer Nagel explain the intuitive appeal of DeRose’s High-Stakes Bank Cases WITHOUT embracing either semantic Contextualism or Pragmatic Encroachment (SSI)?',
    options: [
      'She argues that high stakes alter the objective truth-makers of banking schedules.',
      'She concedes that high-stakes agents literally lose knowledge due to higher pragmatic thresholds.',
      'She claims attributors are suffering from semantic blindness about the word "bank."',
      'She argues via psychological "epistemic anxiety": thinking about high stakes increases an attributor’s perceived difficulty and triggers "adaptive caution" (attributing need for extra evidence), making observers hesitate to ascribe knowledge even though invariantist truth-conditions of "knows" never changed.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Nagel offers a subtle *Invariantist* psychological rescue: in high-stakes cases, readers project the subject’s raised *epistemic anxiety* and need-for-closure onto the situation—feeling intuitively that the subject *hasn’t settled the matter yet* or *would double-check* (undermining confident belief or triggering caution), creating the *illusion* of a shifting semantic/pragmatic threshold for knowledge!',
    teachingTakeaway:
      'Nagel’s "epistemic anxiety" lets traditional non-pragmatic Invariantists explain away Bank-Case intuitions as cognitive psychology rather than epistemic stakes.',
    distractorAnalysis: {
      0: {
        trapName: 'Metaphysical Absurdity',
        whyTempting: 'Stakes matter to outcomes.',
        refutation: 'Whether a bank is open Saturday clearly does not depend on Hannah’s mortgage deadline.',
      },
      1: {
        trapName: 'SSI Concession',
        whyTempting: 'Stanley and Fantl-McGrath conclude stakes affect knowledge.',
        refutation: 'Nagel specifically defends *classical intellectualist invariantism* against both Contextualism and SSI.',
      },
      2: {
        trapName: 'Lexical Pun',
        whyTempting: '"Semantic blindness" is a famous contextualist debate term.',
        refutation: 'Nobody confuses river banks and money banks here; "semantic blindness" concerns "knows," and is a charge *against* Contextualism, not Nagel’s psychological explanation.',
      },
    },
  },
  {
    id: 'epi-q135',
    number: 135,
    tier: 'Expert',
    subfield: 'Skepticism, Closure & Contextualism',
    topic: 'White’s Bayesian Critique of Perceptual Dogmatism',
    sourceAnchor: 'Roger White, "Problems for Dogmatism," Philosophical Studies (2006)',
    stem: 'How does Roger White deploy Bayesian confirmation theory to attack James Pryor’s Perceptual Dogmatism (the claim that having a visual experience as of hands *immediately* justifies believing you have hands—and thereby via closure justifies rejecting BIV skepticism without prior anti-skeptical evidence)?',
    options: [
      'White claims Pryor violates Kolmogorov’s axioms by assigning credence > 1 to perceptions.',
      'White argues Bayesianism forbids taking sensory appearance E as evidence for external reality H.',
      'White observes that since BIV-with-hallucinations predicts visual experience E with probability 1 just like Real-Hands does—P(E|Hands) = P(E|~Hands&BIV)—conditionalizing on E CANNOT raise your credence in ~BIV! In fact, Dogmatism permits a "miraculous" confidence-boost in ~BIV regardless of whether E occurs or not.',
      'White shows that only coherentists can use Bayes’s theorem.',
    ],
    correctIndex: 2,
    correctExplanation:
      'White’s Bayesian objection is devastatingly crisp: let E = "it appears I have hands" and BIV = "I’m a handless envatted brain fed hand-experiences." Notice P(E | ~BIV) <= P(E | BIV) = 1! By Bayes’s theorem, learning E therefore CANNOT increase P(~BIV): P(~BIV | E) <= P(~BIV)! Yet Pryor’s Dogmatist says seeing E gives fresh justification for "hands" and via Moorean inference lifts doubt about BIV—seemingly raising confidence regardless of outcome (a violation of Bayesian martingale/reflection norms)!',
    teachingTakeaway:
      'If two hypotheses predict the exact same appearance E equally well, Bayes’s theorem forbids using E to disconfirm the skeptical rival.',
    distractorAnalysis: {
      0: {
        trapName: 'Axiom Strawman',
        whyTempting: 'Dogmatism looks overly confident.',
        refutation: 'Pryor’s account is fallibilist and doesn’t assign probability > 1.',
      },
      1: {
        trapName: 'Anti-Empirical Distortion',
        whyTempting: 'White restricts what E confirms.',
        refutation: 'Bayesianism happily lets E confirm "I have hands" *relative to normal alternatives* like my hands being hidden, just not against BIV-tailored to produce E.',
      },
      3: {
        trapName: 'Architecture Monopoly',
        whyTempting: 'Bayesianism demands coherent networks.',
        refutation: 'Foundationalists routinely adopt Bayesian frameworks; White’s target is specifically Moorean/Dogmatist anti-skeptical bootstrapping.',
      },
    },
  },
  {
    id: 'epi-q136',
    number: 136,
    tier: 'Expert',
    subfield: 'Skepticism, Closure & Contextualism',
    topic: 'Kripke’s Dogmatism Paradox',
    sourceAnchor: 'Saul Kripke, "On Two Paradoxes of Knowledge" (2011; circulated since 1970s); Gilbert Harman, Thought (1973)',
    stem: 'What generates "Kripke’s Dogmatism Paradox" once an agent accepts that she *knows* proposition p?',
    options: [
      'Knowing p requires never listening to testimony from anyone else.',
      'Knowing p forces the agent to accept every contradictory belief simultaneously.',
      'Knowing p reduces epistemic probability below 0.5.',
      'If you know p, you know that any future evidence arguing *against* p must be *misleading*—so rationally, shouldn’t you dismiss future counter-evidence in advance as misleading (paradoxically justifying stubborn dogmatism)?',
    ],
    correctIndex: 3,
    correctExplanation:
      'Harman (1973) and Kripke formulate this classic paradox: suppose I know p. By deduction, if q is evidence against p, then since p is true, q must be misleading evidence! Thus knowing p seemingly entails knowing that future counter-evidence against p will be misleading—suggesting I should pre-commit to ignoring counter-evidence! Resolving it requires showing that *receiving* new total evidence alters my epistemic position (defeating my prior knowledge of p rather than letting me dismiss the counter-evidence).',
    teachingTakeaway:
      'Known truths imply counter-evidence is misleading, yet actually *encountering* counter-evidence undermines your claim to still know the original truth.',
    distractorAnalysis: {
      0: {
        trapName: 'Social Closure Confusion',
        whyTempting: 'Testimony is one source of counter-evidence.',
        refutation: 'The paradox applies equally to future *perceptual* or *experimental* counter-evidence, not just testimony.',
      },
      1: {
        trapName: 'Paraconsistent Drift',
        whyTempting: 'Paradoxes threaten contradiction.',
        refutation: 'The dogmatism paradox threatens irrational *stubbornness* (refusing to update on genuine counter-evidence), not paraconsistency.',
      },
      2: {
        trapName: 'Probability Collapse',
        whyTempting: 'Conditioning on misleading evidence lowers P(p).',
        refutation: 'Before encountering counter-evidence, knowing p does not lower probability below 0.5.',
      },
    },
  },
  {
    id: 'epi-q137',
    number: 137,
    tier: 'Expert',
    subfield: 'Virtue & Knowledge-First Epistemology',
    topic: 'Williamson’s E = K and Internalist Challenges',
    sourceAnchor: 'Timothy Williamson, Knowledge and Its Limits, ch. 9 (2000); Aidan McGlynn, Knowledge First? (2014)',
    stem: 'If Timothy Williamson’s "E = K" (one’s total evidence equals one’s total knowledge) holds, what radical consequence follows when comparing you with an indistinguishable Brain-in-a-Vat (BIV) who suffers identical sensory experiences?',
    options: [
      'You and the BIV have identical evidence because evidence supervenes purely on internal mental appearances.',
      'Because you *know* external facts ("my hands are on the keyboard") while the BIV does *not*, you actually possess *vastly more evidence* than the BIV—so the BIV can be blamelessly reasonable without having your evidence or matching your epistemic justification.',
      'Neither you nor the BIV possesses any propositional evidence at all.',
      'The BIV possesses more evidence because virtual sensory stimuli carry extra digital information.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Under E = K, all evidence is propositional and factive (if e is in your evidence, e is true—because you know e!). Therefore, in the good case you have "I have hands" and "there is a mug here" *in your evidence set*; in the bad case the BIV lacks them. Critics like Aidan McGlynn and Conee & Feldman object that if evidence doesn’t match across internal duplicates, we can’t explain why the BIV is equally *rational* to form the same beliefs.',
    teachingTakeaway:
      'E = K shatters the internalist assumption that you and a matched BIV share identical evidence—turning external world facts into part of your evidence.',
    distractorAnalysis: {
      0: {
        trapName: 'Internalist Default Trap',
        whyTempting: 'Traditional evidentialists define evidence via phenomenal appearances.',
        refutation: 'Williamson explicitly rejects phenomenal/internalist conceptions of evidence in ch. 9.',
      },
      2: {
        trapName: 'Skeptical Nihilism',
        whyTempting: 'If BIV loses external evidence, maybe nobody has it.',
        refutation: 'Williamson is vigorously anti-skeptical: normal humans know lots of things, so their evidence set is huge.',
      },
      3: {
        trapName: 'Information-Theoretic Red Herring',
        whyTempting: 'Simulations run on bits.',
        refutation: 'False representations generated by a vat computer are not knowledge and therefore cannot be evidence under E = K.',
      },
    },
  },
  {
    id: 'epi-q138',
    number: 138,
    tier: 'Expert',
    subfield: 'Virtue & Knowledge-First Epistemology',
    topic: 'Littlejohn vs. Williamson on Factive Norms of Belief and Assertion',
    sourceAnchor: 'Clayton Littlejohn, Justification and the Truth-Connection (2012); Timothy Williamson (2000)',
    stem: 'How do knowledge-firsters like Timothy Williamson and Clayton Littlejohn unify the constitutive norms governing Assertion, Action, and Belief?',
    options: [
      'All three are governed by factive (specifically knowledge or truth) norms—e.g., assert p only if you know p, treat p as a reason for action only if you know p, and believe p only if you know p—so even an excusable, blameless false belief violates the primary epistemic norm while retaining secondary "excuse."',
      'Belief is governed only by subjective coherence, while assertion is governed only by politeness.',
      'All three norms require only > 0.5 subjective credence regardless of truth.',
      'Littlejohn holds that false beliefs can still constitute genuine knowledge if formed virtuously.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Knowledge-first normativity replaces internalist non-factive norms with unified factive standards (Knowledge Norm of Assertion KNA, Knowledge Norm of Practical Reasoning KNPR, and Knowledge Norm of Belief KNB). To accommodate our intuition that a fooled BIV or honest victim isn’t vicious, Williamson and Littlejohn invoke a sharp normative distinction between *justification/propriety* (meeting the norm) and *blameless excuse* (excusably violating it from misleading appearances).',
    teachingTakeaway:
      'Factive norm theorists protect strict knowledge norms against "blameless fool" counterexamples by separating *satisfaction* from *excuse*.',
    distractorAnalysis: {
      1: {
        trapName: 'Pragmatic Split',
        whyTempting: 'Gricean norms involve conversational cooperativeness.',
        refutation: 'Williamson argues KNA is the unique *constitutive* rule distinguishing assertion from guessing or supposing.',
      },
      2: {
        trapName: 'Threshold Relativization',
        whyTempting: 'Lockean threshold views set belief at high probability.',
        refutation: 'Lockean probability views fail lottery/Moore-paradox cases (e.g., asserting "your ticket lost" when odds are 99.99%), which motivates KNA.',
      },
      3: {
        trapName: 'Non-Factive Absurdity',
        whyTempting: 'Virtue/excuse sounds generous.',
        refutation: 'Littlejohn explicitly argues *justification itself* is factive—never mind knowledge—so false beliefs are never even justified, only *excused*.',
      },
    },
  },
  {
    id: 'epi-q139',
    number: 139,
    tier: 'Expert',
    subfield: 'Virtue & Knowledge-First Epistemology',
    topic: 'Greco’s Credit View vs. Lackey’s Testimony Counterexample',
    sourceAnchor: 'John Greco, Achieving Knowledge (2010); Jennifer Lackey, "Why We Don’t Deserve Credit for Everything We Know" (2007)',
    stem: 'In Jennifer Lackey’s "Morris at the Chicago Train Station" counterexample against John Greco’s Credit View of knowledge ("S knows p iff S believes the truth *because of* S’s intellectual ability, earning primary epistemic credit"), why does Morris’s learning where the Sears Tower is from a passerby pose a threat?',
    options: [
      'Because Morris exercises only minimal, routine competence (asking a random stranger and believing a reliable answer), so the *primary* explanatory credit for his true belief belongs to the *testifier*, not Morris—yet Morris undeniably knows where the Sears Tower is!',
      'Because Chicago maps are constantly changing and cannot support knowledge.',
      'Because Greco denies that testimony can ever count as an epistemic source.',
      'Because Morris must verify the stranger’s driver’s license before acquiring credit.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Virtue credit views solve the Swamping Problem by saying knowledge is a personal *achievement* for which the knower deserves credit. Lackey’s Chicago Train Station case flips this against strong credit views: Morris asks the first stranger he sees "Where is the Sears Tower?" and accepts the true answer. Almost ALL the cognitive work and explanatory credit goes to the knowledgeable informant—showing you can *know* via testimony without being the *primary* credit-earner.',
    teachingTakeaway:
      'Testimonial knowledge often rests primarily on the *speaker’s* cognitive achievement rather than the hearer’s—challenging individualistic credit theories.',
    distractorAnalysis: {
      1: {
        trapName: 'Empirical Irrelevance',
        whyTempting: 'Cities do change.',
        refutation: 'The Sears (Willis) Tower’s location is a stable, trivially knowable landmark.',
      },
      2: {
        trapName: 'Anti-Testimony Strawman',
        whyTempting: 'Credit sounds individualistic.',
        refutation: 'Greco strongly accepts testimonial knowledge and responds by refining "explanatory salience" within social-epistemic division of labor.',
      },
      3: {
        trapName: 'Hyper-Reductionist Trap',
        whyTempting: 'Checking IDs gives hearer effort.',
        refutation: 'Morris simply trusts a normal stranger without background checks, yet still clearly gains knowledge.',
      },
    },
  },
  {
    id: 'epi-q140',
    number: 140,
    tier: 'Expert',
    subfield: 'Formal & Bayesian Epistemology',
    topic: 'Lewis’s Principal Principle and the Big Bad Bug',
    sourceAnchor: 'David Lewis, "A Subjectivist’s Guide to Objective Chance" (1980) & "Humean Supervenience Debugged" (1994)',
    stem: 'What was David Lewis’s own "Big Bad Bug" clash between Humean Supervenience and the Principal Principle, and how did his 1994 "New Principal Principle" resolve it?',
    options: [
      'Humean Supervenience denied that Bayesian priors can ever be updated by observation.',
      'Under Humean Supervenience, complete future histories determine overall chance laws; thus an "undermining future" F has positive chance of occurring, yet *if* F occurred the chance law itself would be different (making Ch(F|T_w) > 0 while P(F | Ch(F)=x & T_w) = 0!). Lewis fixed this by conditionalizing chance on *histories plus total theory* (New Principal Principle).',
      'Lewis concluded that objective physical chance does not exist anywhere in quantum mechanics.',
      'The Big Bad Bug proved that Dutch Book theorems apply only to deterministic worlds.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Lewis’s original Principal Principle says Cr(A | Ch_t(A)=x & E) = x for admissible E. Under Lewis’s Humeanism, the complete theory of chance T_w supervenes on the *entire* world mosaic (past + future!). So a weird future mosaic F (like 1000 tritium atoms failing to decay) could be physically possible under our actual laws T_w (Ch(F) > 0), yet *had* F happened, the best-system chance law T_w wouldn’t even hold! Conditionalizing on T_w exposes a contradiction—solved by replacing x with Ch(A | T_w).',
    teachingTakeaway:
      'If laws supervene on the entire future, "admissible" background theories subtly leak future-mosaic information—requiring Lewis’s 1994 New Principal Principle fix.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Updating Confusion',
        whyTempting: 'Admissibility restricts evidence.',
        refutation: 'Humean Supervenience is a metaphysical thesis about what laws/chances supervene on, not an anti-updating rule.',
      },
      2: {
        trapName: 'Determinist Retreat',
        whyTempting: 'Quantum chance sparked the debate.',
        refutation: 'Lewis explicitly kept non-trivial objective quantum/Humean chances in his metaphysics.',
      },
      3: {
        trapName: 'Dutch Book Mislink',
        whyTempting: 'Probability calibration connects to betting.',
        refutation: 'The Big Bad Bug is a tension between *Humean supervenience of chances* and the *Principal Principle*, not Dutch Books.',
      },
    },
  },
  {
    id: 'epi-q141',
    number: 141,
    tier: 'Expert',
    subfield: 'Formal & Bayesian Epistemology',
    topic: 'The Problem of Old Evidence and Garber’s Solution',
    sourceAnchor: 'Clark Glymour, Theory and Evidence (1980); Daniel Garber, "Old Evidence and Logical Omniscience in Bayesian Confirmation Theory" (1983)',
    stem: 'How does Daniel Garber attempt to solve Clark Glymour’s Problem of Old Evidence (e.g., how Mercury’s long-known anomalous perihelion precession E, where P(E) ≈ 1, could still strongly confirm Einstein’s General Relativity T when it was formulated)?',
    options: [
      'By claiming that astronomers in 1915 temporarily erased their memories of Mercury’s orbit.',
      'By denying that Mercury’s perihelion advance actually confirmed General Relativity.',
      'By replacing Bayesian conditionalization with Popperian deductive falsification.',
      'By dropping strict *logical omniscience*: before 1915, physicists knew E and formulated T, yet did NOT yet know the logical/mathematical entailment (T ⊢ E); discovering that T entails E raises P(T) via conditionalization on the *newly learned logical connection*.',
    ],
    correctIndex: 3,
    correctExplanation:
      'If P(E) = 1 already, then standard Bayes’s theorem yields P(T|E) = P(T)·P(E|T)/P(E) = P(T)·1/1 = P(T)—zero confirmation! Counterfactual solutions ("imagine subtracting E") run into coherence issues. Garber famously localized the learning in *bounded rationality*: physicists didn’t learn E (old evidence); they learned the *deductive derivation* "T entails E" (which previously had credence < 1), updating P_new(T) = P_old(T | "T ⊢ E").',
    teachingTakeaway:
      'Garber resolves Old Evidence by relaxing ideal logical omniscience: discovering a deductive link between theory and known data IS genuinely new evidence!',
    distractorAnalysis: {
      0: {
        trapName: 'Counterfactual Amnesia',
        whyTempting: 'Howson’s counterfactual strategy imagines counterfactual priors without E.',
        refutation: 'Garber explicitly *rejects* counterfactual history-rewinding and models actual bounded-rationality learning of "T ⊢ E."',
      },
      1: {
        trapName: 'Historical Revisionism',
        whyTempting: 'Confirming old data feels strange formally.',
        refutation: 'Mercury’s perihelion shift is universally recognized as one of the sharpest confirmations in the history of physics.',
      },
      2: {
        trapName: 'Popperian Escape',
        whyTempting: 'Popper attacked Bayesianism over confirmation.',
        refutation: 'Garber defends Bayesianism from within by repairing logical omniscience rather than abandoning Bayesian updating.',
      },
    },
  },
  {
    id: 'epi-q142',
    number: 142,
    tier: 'Expert',
    subfield: 'Formal & Bayesian Epistemology',
    topic: 'Epistemic Utility, Proper Scoring Rules, and Dominance',
    sourceAnchor: 'Hilary Greaves and David Wallace, "Justifying Conditionalization: Conditionalization Maximizes Expected Epistemic Utility," BJPS (2006)',
    stem: 'Why must an Accuracy-First scoring rule used to vindicate Bayesian updating (like the Brier score or Log score) be *strictly proper*?',
    options: [
      'Because only strictly proper scoring rules are mathematically linear in probabilities.',
      'Because strict propriety requires an agent to assign credence 0 or 1 to every proposition.',
      'Because a strictly proper scoring rule guarantees that from the perspective of your own coherent credences P, P strictly maximizes expected epistemic accuracy (you never expect any *other* credence function Q to be more accurate than your own!).',
      'Because strict propriety eliminates the need for conditional probabilities altogether.',
    ],
    correctIndex: 2,
    correctExplanation:
      'If a scoring rule weren’t strictly proper (say, linear error |1 - p|), a coherent agent with credence 0.7 in rain would compute higher expected accuracy by lying and reporting 1.0! Strictly proper rules (Brier score, logarithmic score, spherical score) satisfy *immodesty*: any coherent credence function expects *itself* to uniquely maximize epistemic accuracy, enabling Greaves & Wallace’s expected-accuracy proof of Conditionalization.',
    teachingTakeaway:
      'Strict propriety enforces epistemic "immodesty": if you genuinely believe your credences are calibrated, you shouldn’t expect faking different numbers to get closer to truth.',
    distractorAnalysis: {
      0: {
        trapName: 'Linearity Fallacy',
        whyTempting: 'Simple absolute difference |truth - credence| is linear.',
        refutation: 'Linear absolute loss is famously *improper* (it rewards rounding 0.6 up to 1.0)! Proper scoring rules like Brier (quadratic) and Log are strictly *nonlinear*.',
      },
      1: {
        trapName: 'Dogmatic Extremism',
        whyTempting: '0 and 1 yield zero error when right.',
        refutation: 'Strict propriety precisely stops fractional credences (like 0.7) from wanting to round to 0 or 1.',
      },
      3: {
        trapName: 'Static Reduction Error',
        whyTempting: 'Scoring evaluates static forecasts.',
        refutation: 'Greaves and Wallace use strictly proper scoring rules specifically to vindicate *conditionalization* (updating rules) via maximizing expected utility.',
      },
    },
  },
  {
    id: 'epi-q143',
    number: 143,
    tier: 'Expert',
    subfield: 'Social Epistemology, Testimony & Disagreement',
    topic: 'Lackey’s Dualism vs. Moran’s Assurance View of Testimony',
    sourceAnchor: 'Jennifer Lackey, Learning from Words (2008); Richard Moran, "Getting Told and Being Believed" (2005)',
    stem: 'How does Richard Moran’s "Assurance View" of testimony differ fundamentally from Jennifer Lackey’s "Dualism"?',
    options: [
      'Moran insists listeners must treat speaker utterances purely as natural causal symptoms like smoke indicating fire.',
      'Lackey rejects any role for hearer background evidence, whereas Moran endorses extreme Humean reductionism.',
      'Both views deny that speakers bear epistemic responsibility when making assertions.',
      'Moran argues telling gives a unique *second-personal, non-evidential reason* rooted in the speaker’s freely assumed responsibility and assurance, whereas Lackey treats testimony as ordinary *epistemic evidence* requiring both speaker reliability and hearer positive reasons.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In his Assurance View, Moran contrasts treating a speaker’s words like an inanimate barometer (purely evidential) with accepting the speaker’s *assurance* ("trust me, I’m telling you p")—an interpersonal act where speaker responsibility grounds belief non-evidentially. Lackey rejects Assurance Views via cases like eavesdropping and the Creationist Teacher, defending Dualism: testimonial knowledge requires *both* a reliable speaker statement AND positive non-defeating reasons on the hearer’s side.',
    teachingTakeaway:
      'Moran grounds testimony in interpersonal *assurance* and responsibility; Lackey insists all epistemic justification remains *evidential*, split across speaker and hearer.',
    distractorAnalysis: {
      0: {
        trapName: 'Barometer Conflation',
        whyTempting: 'Moran discusses treating speakers like barometers at length.',
        refutation: 'Moran’s entire essay attacks the barometer/evidential picture of telling.',
      },
      1: {
        trapName: 'Inverted Labels',
        whyTempting: 'Reductionism vs non-reductionism terms overlap.',
        refutation: 'Lackey’s Dualism explicitly retains a modified *hearer-evidence* requirement (hybridizing reductionism and non-reductionism), whereas Moran is resolutely anti-reductionist.',
      },
      2: {
        trapName: 'Responsibility Denial',
        whyTempting: 'Selfless assertion breaks belief-sharing.',
        refutation: 'Moran makes speaker responsibility the *core* of assurance, and Lackey demands speakers reliably ensure statement truth.',
      },
    },
  },
  {
    id: 'epi-q144',
    number: 144,
    tier: 'Expert',
    subfield: 'Social Epistemology, Testimony & Disagreement',
    topic: 'Medina’s Epistemic Friction and Active Ignorance',
    sourceAnchor: 'José Medina, The Epistemology of Resistance (2013)',
    stem: 'In José Medina’s The Epistemology of Resistance, what are the epistemic vices of the privileged ("meta-blindness" and "active ignorance"), and what is his corrective ideal of "epistemic friction"?',
    options: [
      'Epistemic friction is an echo-chamber mechanism that prevents outsiders from entering a discourse.',
      'Active ignorance is simple biological forgetfulness curable by better memory pills.',
      'Privileged knowers suffer from *meta-blindness* (failing even to recognize their own cognitive gaps) sustained by *active ignorance*; curing this requires *epistemic friction*—deliberately seeking out marginalized counter-perspectives that resist and contest dominant assumptions.',
      'Medina argues that epistemic friction requires rejecting all scientific objectivity as mere power.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Medina diagnoses how structural privilege produces epistemic *arrogance*, *laziness*, and *closed-mindedness*—culminating in *meta-blindness* (being blind to one’s own blindness). Unlike naive passive gaps, *active ignorance* defends itself against correction. The remedy is *epistemic friction* (comparing notes across diverse social standpoints) and cultivating *kaleidoscopic consciousness*.',
    teachingTakeaway:
      'Privileged blind spots reproduce themselves effortlessly; only deliberate *epistemic friction* from dissenting standpoints breaks meta-blindness.',
    distractorAnalysis: {
      0: {
        trapName: 'Bubble/Chamber Flip',
        whyTempting: '"Friction" sounds negative or obstructive.',
        refutation: 'For Medina, epistemic friction is a *virtuous* critical tension (like Wittgenstein’s "back to the rough ground!"), not an echo chamber.',
      },
      1: {
        trapName: 'Passive Deficit Error',
        whyTempting: 'Ignorance usually means simply lacking facts.',
        refutation: 'Drawing on Charles Mills’s epistemology of ignorance, Medina stresses *active* ignorance involves motivated defensive practices.',
      },
      3: {
        trapName: 'Relativist Smear',
        whyTempting: 'Social-standpoint theories get accused of relativism.',
        refutation: 'Medina seeks deeper objectivity and truth by exposing systemic distortion, not abandoning objectivity.',
      },
    },
  },
  {
    id: 'epi-q145',
    number: 145,
    tier: 'Expert',
    subfield: 'Social Epistemology, Testimony & Disagreement',
    topic: 'Goldberg’s Social Reliance and Epistemic Coverage',
    sourceAnchor: 'Sanford Goldberg, Relying on Others (2010) & To the Best of Our Knowledge (2018)',
    stem: 'How does Sanford Goldberg’s "social coverage" phenomenon demonstrate that even what you seem to know *individually* ("there is no news that the Prime Minister resigned today") depends constitutively on your epistemic community?',
    options: [
      'Your justification for believing ~p ("no resignation occurred") when you check nothing depends on "coverage-reliability"—the counterfactual sensitivity of your social-media/news environment to broadcast p rapidly if p *had* happened.',
      'Goldberg argues all empirical facts are socially constructed by vote rather than reality.',
      'Goldberg defends strict Cartesian individualism where community reliability never enters personal justification.',
      'Social coverage guarantees that rumor mills never spread falsehoods.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Goldberg highlights "if it were true, I’d have heard about it by now" inferences. Even without receiving any explicit message, your rational confidence that major events haven’t happened relies externally on the reliability of *other people’s* investigative, editorial, and communicative networks ("coverage-supported knowledge"), extending reliabilism deeply into social infrastructure.',
    teachingTakeaway:
      'Not just positive testimony, even *silence* ("I would have heard if p!") depends epistemically on the reliability of your social network’s coverage.',
    distractorAnalysis: {
      1: {
        trapName: 'Constructivist Collapse',
        whyTempting: 'Social dependence sounds social-constructivist.',
        refutation: 'Goldberg is an externalist realist: facts happen independently, while our *epistemic access* to absences relies on reliable community reporting.',
      },
      2: {
        trapName: 'Individualist Inversion',
        whyTempting: 'Internalists focus on single minds.',
        refutation: 'Goldberg explicitly champions *anti-individualism* (social externalism) in epistemology.',
      },
      3: {
        trapName: 'Utopian Misreading',
        whyTempting: 'Coverage relies on good journalists.',
        refutation: 'Goldberg analyzes *conditions* under which coverage fails (propaganda, bubbles), explaining why social dysfunction degrades individual justification.',
      },
    },
  },
  {
    id: 'epi-q146',
    number: 146,
    tier: 'Expert',
    subfield: 'Social Epistemology, Testimony & Disagreement',
    topic: 'Ahlstrom-Vij’s Conditions for Justified Epistemic Paternalism',
    sourceAnchor: 'Kristoffer Ahlstrom-Vij, Epistemic Paternalism (2013); Alvin Goldman (1991)',
    stem: 'Under Kristoffer Ahlstrom-Vij’s taxonomy, when does an epistemic interference (such as a judge withholding prejudicial inadmissible evidence from jurors) qualify as *justified* epistemic paternalism?',
    options: [
      'Whenever the interferer disagrees politically with the jury’s expected verdict.',
      'When (1) the interference blocks an agent from conducting inquiry purely as she wishes without consulting her, (2) it is aimed at *her own epistemic improvement* (more truth/fewer false beliefs), and (3) the net epistemic benefit genuinely outweighs non-interference risks without patronizing abuse.',
      'Only when the interfered agent explicitly signs a prior waiver consenting to censorship.',
      'Never—Ahlstrom-Vij argues all epistemic paternalism violates Millian autonomy unconditionally.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Building on Goldman (1991), Ahlstrom-Vij defines epistemic paternalism via interference + lack of consultation + epistemic-welfare motive (making *the target* epistemically better off, e.g., accurate jury verdicts). He argues it is *justified* when two conditions align: the *Alignment Condition* (our cognitive biases mean we’re likely to do worse unassisted) and the *Burden-of-Proof Condition* (robust evidence the gatekeeper’s intervention actually improves epistemic accuracy).',
    teachingTakeaway:
      'Unlike moral/political paternalism aimed at safety or profit, epistemic paternalism restricts inquiry *for the inquirer’s own truth-accuracy*—requiring strict reliability justification.',
    distractorAnalysis: {
      0: {
        trapName: 'Manipulative Propaganda Error',
        whyTempting: 'Censorship often disguises political aims.',
        refutation: 'Manipulating jurors for political outcomes fails the epistemic-benefit condition; it isn’t genuine epistemic paternalism.',
      },
      2: {
        trapName: 'Consent Contradiction',
        whyTempting: 'Prior consent legitimizes Ulysses contracts.',
        refutation: 'By definition, *paternalism* acts *without* consulting or obtaining the target’s present consent.',
      },
      3: {
        trapName: 'Absolutist Anti-Paternalism',
        whyTempting: 'Mill’s On Liberty famously champions free-marketplace truth.',
        refutation: 'Ahlstrom-Vij explicitly *defends* limited, evidence-backed epistemic paternalism (e.g., rules of evidence, peer review blinding, algorithmic nudges against misinformation).',
      },
    },
  },
  {
    id: 'epi-q147',
    number: 147,
    tier: 'Expert',
    subfield: 'Perception, A Priori & Epistemic Norms',
    topic: 'Epistemic Akrasia and Lasonen-Aarnio’s Level-Splitting',
    sourceAnchor: 'Maria Lasonen-Aarnio, "Higher-Order Evidence and the Limits of Defeat," Philosophy and Phenomenological Research (2014)',
    stem: 'Confronted with puzzling higher-order evidence cases ("Your first-order arithmetic proves p, yet a trusted doctor says you took a hypoxia pill that secretly ruins calculation 50% of the time"), how does Maria Lasonen-Aarnio’s knowledge-first level-splitting reply challenge Anti-Akratic Enkrasia ("never believe p while believing your belief p is irrational")?',
    options: [
      'She argues that hypoxia pills improve deductive accuracy.',
      'She defends Bayesian Conditionalization as incapable of handling drugs.',
      'She asserts that higher-order evidence about drug impairment makes p *certain* rather than doubtful.',
      'She argues that an agent who actually reasoned cleanly from first-order evidence can still *know* p, while higher-order evidence about the drug simultaneously makes her reasonable to doubt her reliability—generating a genuine clash of distinct cognitive norms ("level-splitting") rather than easy defeat.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Lasonen-Aarnio argues against "defeat" models (Christensen/Horowitz) that require higher-order doubts to automatically strip away first-order knowledge. On her externalist/knowledge-first dispositional account, executing a valid calculation still manifests knowledge-conducive competence, even if reasonable sensitivity to higher-order evidence pushes toward doubting one’s state—suggesting apparent epistemic akrasia can arise when first-order and second-order epistemic virtues pull apart.',
    teachingTakeaway:
      'Level-splitting treats first-order competence and higher-order self-monitoring as distinct epistemic norms that can tragically conflict without automatically canceling each other.',
    distractorAnalysis: {
      0: {
        trapName: 'Empirical Nonsense',
        whyTempting: 'Cases involve strange pills.',
        refutation: 'The drug strictly impairs calculation half the time in the thought experiment.',
      },
      1: {
        trapName: 'Bayesian Distractor',
        whyTempting: 'Horowitz models higher-order evidence in Bayesian tables.',
        refutation: 'Lasonen-Aarnio’s primary framework is knowledge-first dispositionalism, not anti-Bayesianism.',
      },
      2: {
        trapName: 'Polarity Inversion',
        whyTempting: 'High stakes sometimes boost attention.',
        refutation: 'Learning you took an error-inducing pill obviously gives reason to *doubt* p, never to be certain of p.',
      },
    },
  },
  {
    id: 'epi-q148',
    number: 148,
    tier: 'Expert',
    subfield: 'Perception, A Priori & Epistemic Norms',
    topic: 'Boghossian’s Blind Reasoning and Rule-Circularity',
    sourceAnchor: 'Paul Boghossian, "Knowledge of Logic," New Essays on the A Priori (2000)',
    stem: 'How does Paul Boghossian argue we can be entitled to rely on basic logical inference rules like Modus Ponens without falling into Lewis Carroll’s infinite regress (adding the rule as another premise) OR relying on blind arbitrary faith?',
    options: [
      'By proving Modus Ponens empirically using sociological surveys of logicians.',
      'By claiming Modus Ponens is a false inference rule useful only heuristically.',
      'Via *meaning-constitutive rule-circularity*: grasping the very concept of the conditional "if..., then..." consists partly in being disposed to reason via Modus Ponens—allowing non-blind entitlement ("rule-circular" warrant) that doesn’t beg the question the way premise-circularity does.',
      'By declaring all basic rules of inference epistemically unjustifiable.',
    ],
    correctIndex: 2,
    correctExplanation:
      'As Lewis Carroll’s Tortoise showed, you cannot *justify* Modus Ponens purely by adding "If P and (If P then Q), then Q" as a premise, because applying *that* premise still uses Modus Ponens! Boghossian argues any justification of MP must use MP (*rule-circularity*). Unlike vicious premise-circularity, rule-circularity isn’t bad *when* accepting MP is constitutive of possessing the concept "if-then" itself ("implicit definition" / inferential role).',
    teachingTakeaway:
      'You can’t prove Modus Ponens without using Modus Ponens; Boghossian grounds that non-vicious rule-circularity in concept-possession.',
    distractorAnalysis: {
      0: {
        trapName: 'Psychologism Collapse',
        whyTempting: 'Sociology studies how humans actually reason.',
        refutation: 'Boghossian strongly defends *a priori* logical normativity against psychologism and empiricism.',
      },
      1: {
        trapName: 'Radical Logic Revisionism',
        whyTempting: 'McGee offered disputed counterexamples to nested MP.',
        refutation: 'Boghossian takes simple Modus Ponens as a paradigm valid, a priori rule.',
      },
      3: {
        trapName: 'Logical Skepticism',
        whyTempting: 'Rule-circularity looks bleak at first.',
        refutation: 'Boghossian specifically aims to *rescue* epistemic entitlement to logic, rejecting skepticism about deduction.',
      },
    },
  },
  {
    id: 'epi-q149',
    number: 149,
    tier: 'Expert',
    subfield: 'Perception, A Priori & Epistemic Norms',
    topic: 'Markie’s Gold-Panning Counterexample to Phenomenal Conservatism',
    sourceAnchor: 'Peter Markie, "The Mystery of Direct Perceptual Justification," Philosophical Studies (2005); Michael Huemer (2007)',
    stem: 'In Peter Markie’s "Gold-Panning" counterexample against Michael Huemer’s Phenomenal Conservatism, a novice and an expert mineralogist pan side by side and look at identical yellow nuggets. Because of wishful gold-fever, it visually *seems* to the novice just as strongly as to the expert that "this nugget is gold." What epistemic asymmetry does Markie argue Phenomenal Conservatism wrongly erases?',
    options: [
      'Both have equally strong *seemings* and zero defeaters, yet the expert’s perceptual belief is justified (grounded in trained perceptual expertise/reliability) whereas the wishful novice’s belief is NOT justified—showing mere "seeming" without proper cognitive grounding cannot confer justification.',
      'The novice actually knows it is gold via Phenomenal Conservatism, while the expert lacks justification because she used learned concepts.',
      'Gold cannot be identified visually without mass spectrometry.',
      'Huemer’s Phenomenal Conservatism applies exclusively to mathematical intuition, never visual nuggets.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Markie’s Gold-Panning pair is a razor-sharp internalist-vs-etiological test: the expert and the wishful novice share the exact same phenomenology ("looks like gold!") and lack explicit defeaters. Pure Phenomenal Conservatism must grant both equal prima facie justification. Critics argue the novice’s seeming—generated by wishful gold-fever rather than perceptual discrimination—obviously fails to justify, forcing Huemer to claim wishful thinking doesn’t produce *genuine* perceptual seemings (or to bite the bullet on internalist blamelessness).',
    teachingTakeaway:
      'Identical-seeming pairs (wishful novice vs. trained expert) isolate whether justification tracks *how a seeming feels* or *what reliable skill produced it*.',
    distractorAnalysis: {
      1: {
        trapName: 'Expert Penalty Absurdity',
        whyTempting: 'Cognitive penetration worries trained vision too.',
        refutation: 'Markie clearly holds the trained expert *is* justified—the puzzle is that PC wrongly elevates the wishful novice alongside her.',
      },
      2: {
        trapName: 'Laboratory Reduction',
        whyTempting: 'Fool’s gold (pyrite) tricks novices.',
        refutation: 'Trained geologists routinely distinguish gold from pyrite visually by luster and malleability.',
      },
      3: {
        trapName: 'Scope Error',
        whyTempting: 'Huemer uses math examples too.',
        refutation: 'Huemer built Phenomenal Conservatism primarily as a theory of perceptual and general epistemic justification.',
      },
    },
  },
  {
    id: 'epi-q150',
    number: 150,
    tier: 'Expert',
    subfield: 'Perception, A Priori & Epistemic Norms',
    topic: 'Siegel’s Epistemic Charge of Perceptual Experience',
    sourceAnchor: 'Susanna Siegel, The Rationality of Perception (2017)',
    stem: 'In The Rationality of Perception, Susanna Siegel introduces "epistemic charge": what radical revision to classical epistemology does she defend regarding perceptual experiences themselves?',
    options: [
      'That perceptual experiences are purely mechanical retinal inputs completely exempt from rational evaluation ("beyond good and evil" epistemically).',
      'That perceptual experiences themselves can be *epistemically assessable* (rational or irrational, "epistemically charged") depending on their psychological etiology—for instance, when prior prejudices or fearful expectations hijack visual experience, downgrading the resulting experience’s rational power.',
      'That only beliefs—never sensory experiences—can be affected by prior racial bias or expectation.',
      'That rational perception requires shutting down the visual cortex and trusting pure a priori deduction.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Traditional epistemology treats perception as a rational *input* that is never itself rational or irrational ("epistemically neutral" baseline). Siegel challenges this orthodoxy: when top-down biases, prejudices, or irrational fears shape how an object visually looks (e.g., misperceiving a tool as a weapon due to racial bias, or Jill seeing hoses as snakes), the perceptual *experience itself* is epistemically ill-founded and loses its normal power to justify belief.',
    teachingTakeaway:
      'Siegel brings normativity *inside* perception: how an experience came to be—bias vs. clean sensory tracking—determines whether seeing truly justifies believing.',
    distractorAnalysis: {
      0: {
        trapName: 'Orthodox Baseline View',
        whyTempting: 'Almost all 20th-century epistemologists held perception isn’t rationally evaluable.',
        refutation: 'That neutral-input orthodoxy is the exact view Siegel’s book sets out to dismantle.',
      },
      2: {
        trapName: 'Modularity Dogma',
        whyTempting: 'Jerry Fodor defended strict cognitive impenetrability of early vision.',
        refutation: 'Siegel draws on empirical psychology showing top-down modulation (expectation, bias, emotion) alters perceptual phenomenology and content.',
      },
      3: {
        trapName: 'Cartesian Extremism',
        whyTempting: 'Critiquing vision sounds rationalist.',
        refutation: 'Siegel wholeheartedly affirms well-grounded perceptual justification when experience isn’t hijacked.',
      },
    },
  },
];

