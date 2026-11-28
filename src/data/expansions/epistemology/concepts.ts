import type {
  CoreConcept,
  LexiconEntry,
  SubfieldOverview,
} from '../../../types/philosophy.ts';

export const subfields: SubfieldOverview[] = [
  {
    id: 'classical-pramana',
    name: 'Classical & Pramana Epistemology',
    summary:
      'Investigates the foundational origins of epistemology across ancient Greek dialogues (Plato, Sextus Empiricus), early modern debates (Descartes, Hume), and classical Indian pramāṇa traditions (Nyāya, Mīmāṃsā, Dignāga–Dharmakīrti Buddhism, Navya-Nyāya).',
    coreTension:
      'Whether cognitive validity is established intrinsically by cognition itself (svataḥ prāmāṇya) or extrinsically through external verification (parataḥ prāmāṇya), and whether perception grasps conceptual universals or non-conceptual particulars.',
    whyOftenOverlooked:
      'Standard Anglo-American syllabi frequently jump straight from Descartes and Hume to Gettier (1963), sidelining Sanskrit pramāṇa-śāstra whose structural analyses of error (khyātivāda), relational truth (tadvati tatprakārakatva), and testimonial reliability directly anticipate contemporary epistemology.',
  },
  {
    id: 'justification-architecture',
    name: 'Justification & Epistemic Architecture',
    summary:
      'Analyzes the structure of epistemic support (Foundationalism, Coherentism, Foundherentism, Infinitism) and the dispute over what confers justification (Evidentialist/Accessibilist Internalism vs. Process Reliabilism and Defeasibility).',
    coreTension:
      'How to escape the Agrippan Trilemma without appealing to a Myth of the Given, slipping into vicious bootstrapping/epistemic circularity, or losing internalist accountability under the New Evil Demon intuition.',
    whyOftenOverlooked:
      'Introductory surveys routinely conflate structure (Foundationalism vs. Coherentism) with access (Internalism vs. Externalism), obscuring hybrid architectures such as Haack’s foundherentism and Goldman’s externalist foundationalism.',
  },
  {
    id: 'gettier-luck-modal',
    name: 'Gettier, Luck & Modal Epistemology',
    summary:
      'Examines why Justified True Belief fails under double epistemic luck and environmental luck, and evaluates counterfactual/modal conditions (Causal Theory, No-False-Lemmas, Relevant Alternatives, Sensitivity, Safety, and Anti-Luck Epistemology).',
    coreTension:
      'How to tighten the counterfactual link between belief and truth enough to block both Barn-Facade environmental luck and Kripke Red-Barn anomalies without breaking Epistemic Closure.',
    whyOftenOverlooked:
      'Learners often treat Safety and Sensitivity as stylistic variants or contrapositives, missing how counterfactual non-contraposition separates them completely on skeptical hypotheses and conjunction elimination.',
  },
  {
    id: 'skepticism-closure-contextualism',
    name: 'Skepticism, Closure & Contextualism',
    summary:
      'Addresses Pyrrhonian equipollence (epochē), Cartesian Evil Demon/BIV arguments, Moorean common-sense shifts, Warrant Transmission Failure, Hinge Epistemology, Epistemic Contextualism, and Subject-Sensitive Invariantism (Pragmatic Encroachment).',
    coreTension:
      'Whether skeptical puzzles stem from semantic context-shifts in knowledge ascriptions, practical stakes encroaching on truth-conditions, or arational hinge commitments exempted from evidential appraisal.',
    whyOftenOverlooked:
      'Students routinely treat "closure failure" and "warrant transmission failure" as synonyms and miss Wittgenstein’s distinction between ordinary empirical claims and non-epistemic hinges.',
  },
  {
    id: 'virtue-knowledge-first',
    name: 'Virtue & Knowledge-First Epistemology',
    summary:
      'Explores performance-theoretic Virtue Epistemology (Sosa’s AAA aptness, Greco’s credit theory, Zagzebski’s responsibilism), the Meno/Swamping Value Problem, Knowledge-How vs. Knowledge-That, Intellectual Humility, and Williamson’s Knowledge-First reversal.',
    coreTension:
      'Whether knowledge is explained as truth achieved *because* of cognitive agency/virtue, or whether knowledge itself is an unanalyzable factive mental state (E = K) from which belief, evidence, and assertion norms derive.',
    whyOftenOverlooked:
      'Many conflate Sosa’s faculty-based virtue reliabilism with Zagzebski’s character-based virtue responsibilism, or miss why Williamson’s anti-luminosity argument undermines the KK principle.',
  },
  {
    id: 'formal-bayesian',
    name: 'Formal & Bayesian Epistemology',
    summary:
      'Covers graded credences, Kolmogorov coherence via Synchronic/Diachronic Dutch Books, Accuracy-First scoring rules (Joyce/Brier score), Lewis’s Principal Principle, van Fraassen’s Reflection Principle, Glymour’s Old Evidence, Goodman’s Grue, Sleeping Beauty, and Lottery/Preface Paradoxes.',
    coreTension:
      'How purely formal coherence and updating rules bridge objective physical chance, already-known historical data, self-locating uncertainty, and threshold rules for flat-out rational belief.',
    whyOftenOverlooked:
      'Formal epistemology is frequently relegated to advanced decision theory courses, leaving core epistemologists unaware of how Bayesian theorems resolve or sharpen dogmatism, confirmation, and epistemic akrasia.',
  },
  {
    id: 'social-testimony-disagreement',
    name: 'Social Epistemology, Testimony & Disagreement',
    summary:
      'Investigates testimonial reductionism vs. anti-reductionism, peer disagreement (Conciliationism vs. Steadfastness), Epistemic Injustice (Fricker), Testimonial Quieting/Smothering (Dotson), Echo Chambers vs. Epistemic Bubbles (Nguyen), Standpoint Epistemology, and Epistemic Paternalism.',
    coreTension:
      'How an epistemically autonomous agent should weigh testimony, disagreeing peers, and institutional information curation while correcting structural biases and resisting echo-chamber insulation.',
    whyOftenOverlooked:
      'Traditional Cartesian individualism treats social transmission as secondary, neglecting Coady’s critique of testimonial reductionism and the structural distinction between bubbles and echo chambers.',
  },
  {
    id: 'perception-apriori-norms',
    name: 'Perception, A Priori & Epistemic Norms',
    summary:
      'Examines perceptual justification (Disjunctivism, Phenomenal Conservatism, Dogmatism, Cognitive Penetration), Memory Epistemology (Preservationism vs. Generativism), A Priori justification (Kantian synthetic a priori, Quinean holism, modal conceivability), Epistemic Akrasia, and Naturalized Epistemology.',
    coreTension:
      'Whether justification is governed by objective world-involving norms and empirical psychology or by internalist rational rules linking seemings, memory, higher-order evidence, and a priori insight.',
    whyOftenOverlooked:
      'Memory, cognitive penetration, and higher-order evidence puzzles sit at the borders of philosophy of mind and epistemology, often escaping unified normative synthesis.',
  },
];

export const addedPrimarySources: string[] = [
  'Sextus Empiricus, Outlines of Pyrrhonism (PH I, c. 2nd century CE)',
  'Kumārila Bhaṭṭa, Ślokavārttika; Gaṅgeśa Upādhyāya, Tattvacintāmaṇi (14th century CE)',
  'Thomas Reid, An Inquiry into the Human Mind (1764) & Essays on the Intellectual Powers of Man (1785)',
  'Immanuel Kant, Critique of Pure Reason (1781/1787, Introduction & Transcendental Analytic)',
  'Wilfrid Sellars, "Empiricism and the Philosophy of Mind" (Minnesota Studies in the Philosophy of Science, 1956)',
  'Nelson Goodman, Fact, Fiction, and Forecast (1955)',
  'Ludwig Wittgenstein, On Certainty (1969)',
  'John L. Pollock, Contemporary Theories of Knowledge (1986)',
  'Susan Haack, Evidence and Inquiry: Towards Reconstruction in Epistemology (1993)',
  'Linda Zagzebski, Virtues of the Mind (1996)',
  'James M. Joyce, "A Nonpragmatic Vindication of Probabilism" (Philosophy of Science, 1998)',
  'Kristie Dotson, "Tracking Epistemic Violence, Tracking Practices of Silencing" (Hypatia, 2011); C. Thi Nguyen, "Echo Chambers and Epistemic Bubbles" (Episteme, 2020)',
];

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Svataḥ vs. Parataḥ Prāmāṇya',
    transliteration: 'स्वतः / परतः प्रामाण्य',
    tradition: 'Classical Indian Epistemology (Mīmāṃsā vs. Nyāya)',
    meaning:
      'Svataḥ prāmāṇya (Mīmāṃsā) holds that a cognition’s truth/validity is generated and apprehended intrinsically by the same causal conditions that produce the cognition, requiring external checks only to detect falsity; parataḥ prāmāṇya (Nyāya) holds that both validity and invalidity are produced and verified extrinsically (e.g., via practical success, pravṛtti-samarthya).',
    source: 'Kumārila Bhaṭṭa, Ślokavārttika 2.47; Gaṅgeśa, Tattvacintāmaṇi (Prāmāṇyavāda)',
    contrastTerm: 'Cartesian Infallibilism / Methodological Doubt',
    teachingCue:
      'Think "innocent until proven guilty" (Mīmāṃsā) versus "must pass a lab/action test for accreditation" (Nyāya).',
  },
  {
    term: 'Kalpanāpoḍha & Svalakṣaṇa',
    transliteration: 'कल्पनापोढ / स्वलक्षण',
    tradition: 'Buddhist Pramāṇa Theory (Dignāga & Dharmakīrti)',
    meaning:
      'Kalpanāpoḍha denotes cognition utterly free from conceptual/linguistic construction (kalpanā), while svalakṣaṇa is the causally efficacious, unrepeatable momentary particular that only non-conceptual, non-erroneous perception (pratyakṣa) grasps directly.',
    source: 'Dignāga, Pramāṇasamuccaya I.3; Dharmakīrti, Nyāyabindu I.4–12',
    contrastTerm: 'Savikalpaka Pratyakṣa (Nyāya conceptual determinate perception)',
    teachingCue:
      'The instant you label what you see "a blue pot", Dharmakīrti says pure perception has already handed off to inferential concept-construction.',
  },
  {
    term: 'Apoha',
    transliteration: 'अपोह (अन्यापोह)',
    tradition: 'Buddhist Semantics & Epistemology (Dignāga, Dharmakīrti)',
    meaning:
      'The "exclusion of the other" (anyāpoha) theory of meaning and concepts: general terms like "cow" do not denote a real metaphysical universal (sāmānya), but function epistemically by excluding non-cows based on shared causal effects.',
    source: 'Dignāga, Pramāṇasamuccaya V; Dharmakīrti, Pramāṇavārttika I',
    contrastTerm: 'Nyāya-Vaiśeṣika Sāmānya / Jāti (Realist Universals)',
    teachingCue:
      'Concepts carve reality negatively like a stencil ("not non-cow") rather than mirroring Platonic or Nyāya universals.',
  },
  {
    term: 'Tadvati Tatprakārakatva',
    transliteration: 'तद्वति तत्प्रकारकत्व',
    tradition: 'Navya-Nyāya (Gaṅgeśa Upādhyāya)',
    meaning:
      'Gaṅgeśa’s formal relational definition of veridical experience (pramā): an experience having a qualifier (prakāra, e.g., silverness) directed toward a qualificand (viśeṣya) that genuinely possesses that qualifier.',
    source: 'Gaṅgeśa, Tattvacintāmaṇi, Pratyakṣa-khaṇḍa (Pramālakṣaṇa)',
    contrastTerm: 'Anyathākhyāti (Misattribution of a real qualifier to the wrong locus)',
    teachingCue:
      'Seeing a shell as "silver" fails not because silver doesn’t exist, but because silverness is predicated of a locus that lacks it.',
  },
  {
    term: 'Āptavākya / Śabda',
    transliteration: 'आप्तवाक्य / शब्द',
    tradition: 'Nyāya Epistemology',
    meaning:
      'Verbal testimony as an irreducible fourth pramāṇa: knowledge generated by the utterance (vākya) of a trustworthy, competent speaker (āpta) who directly knows the subject matter and speaks without intent to deceive.',
    source: 'Gautama, Nyāya Sūtra 1.1.7; Vātsyāyana, Nyāya Bhāṣya',
    contrastTerm: 'Buddhist Reduction of Śabda to Anumāna (Inference)',
    teachingCue:
      'Nyāya insists comprehension of reliable speech generates direct testimonial cognition, not a syllogism about the speaker’s vocal cords.',
  },
  {
    term: 'Epochē & Ataraxia',
    transliteration: 'ἐποχή / ἀταραξία',
    tradition: 'Pyrrhonian Skepticism (Sextus Empiricus)',
    meaning:
      'Epochē is the suspension of dogmatic judgment induced when opposing arguments achieve equipollence (isostheneia); ataraxia is the unperturbed tranquility that follows unexpectedly like a shadow once epistemic anxiety over truth ceases.',
    source: 'Sextus Empiricus, Outlines of Pyrrhonism I.8–30',
    contrastTerm: 'Academic Skepticism (dogmatically asserting nothing can be known)',
    teachingCue:
      'Pyrrhonists don’t claim "knowledge is impossible"—they balance pros and cons until judgment stalls and calm ensues.',
  },
  {
    term: 'Foundherentism',
    tradition: 'Contemporary Analytic Epistemology (Susan Haack)',
    meaning:
      'A hybrid epistemic architecture combining foundationalist responsiveness to empirical experience with coherentist mutual support among beliefs, modeled on solving a crossword puzzle where clues (experience) and intersecting letters (coherence) jointly justify entries.',
    source: 'Susan Haack, Evidence and Inquiry (1993, Ch. 4)',
    contrastTerm: 'Pure Foundationalism vs. Pure Coherentism',
    teachingCue:
      'Think crossword puzzle: vertical clues are sensory input; horizontal interlocking answers are belief coherence.',
  },
  {
    term: 'Infinitism',
    tradition: 'Contemporary Analytic Epistemology (Peter Klein)',
    meaning:
      'The view accepting the regress horn of Agrippa’s Trilemma: a belief is justified only if it rests on an infinite, non-repeating series of available reasons, avoiding both dogmatic stopping points and circular loops.',
    source: 'Peter Klein, "Human Knowledge and the Infinite Regress of Reasons" (Philosophical Perspectives, 1999)',
    contrastTerm: 'Foundationalism (basic beliefs) & Coherentism (finite closed loops)',
    teachingCue:
      'Reasons are potentially infinite like natural numbers—we don’t hold them all in mind at once, yet can keep generating non-circular support whenever challenged.',
  },
  {
    term: 'Phenomenal Conservatism',
    tradition: 'Internalist Epistemology (Michael Huemer)',
    meaning:
      'The principle that if it seems to S that p (perceptually, memorially, or intellectually), then in the absence of defeaters, S thereby has at least some prima facie, defeasible justification for believing that p.',
    source: 'Michael Huemer, Skepticism and the Veil of Perception (2001, Ch. 5)',
    contrastTerm: 'Evidential Skepticism / Anti-Dogmatism (Crispin Wright)',
    teachingCue:
      'Seemings are not infallible truths, just default epistemic credit cards that stay valid until a defeater cancels them.',
  },
  {
    term: 'Myth of the Given',
    tradition: 'Analytic / Neo-Pragmatist Epistemology (Wilfrid Sellars)',
    meaning:
      'The fatal empiricist error of supposing that bare, non-conceptual, pre-linguistic sensory episodes can stand in logical, justificatory relations to beliefs without already presupposing conceptual capacities in the "logical space of reasons."',
    source: 'Wilfrid Sellars, "Empiricism and the Philosophy of Mind" (1956, §1–§38)',
    contrastTerm: 'Sense-Datum Foundationalism (Russell, Ayer, C. I. Lewis)',
    teachingCue:
      'A raw patch of red can *cause* a blink, but only a conceptually articulated state can *justify* a claim in the space of reasons.',
  },
  {
    term: 'Rebutting vs. Undercutting Defeater',
    tradition: 'Epistemology of Defeasibility (John Pollock)',
    meaning:
      'A rebutting defeater gives positive evidence for ¬p (attacking the conclusion directly), whereas an undercutting defeater attacks the evidential connection between one’s ground E and p without giving evidence for ¬p.',
    source: 'John L. Pollock, Contemporary Theories of Knowledge (1986, pp. 38–39)',
    contrastTerm: 'Psychological vs. Normative Defeater',
    teachingCue:
      'Learning "someone painted the red widget white" rebuts; learning "a red spotlight shines on the widget" merely undercuts.',
  },
  {
    term: 'Bootstrapping / Easy Knowledge',
    tradition: 'Contemporary Analytic Epistemology (Jonathan Vogel, Stewart Cohen)',
    meaning:
      'The illicit epistemic maneuver whereby a believer uses an unverified basic source (e.g., an unchecked gas gauge) to form true first-order beliefs and inductively infers that the source itself is reliable, gaining higher-order accreditation too cheaply.',
    source: 'Jonathan Vogel, "Reliabilism Leveled" (2000); Stewart Cohen, "Basic Knowledge and the Problem of Easy Knowledge" (2002)',
    contrastTerm: 'Track-Record Externalism vs. Warrant Transmission',
    teachingCue:
      'You cannot prove your speedometer works by watching it read 60 mph and writing down "Needle says 60, speed is 60—what a reliable dial!"',
  },
  {
    term: 'Hinge Proposition',
    tradition: 'Post-Wittgensteinian Epistemology (Ludwig Wittgenstein, Duncan Pritchard)',
    meaning:
      'A foundational certainty (e.g., "The Earth existed long before my birth" or "I have two hands") that stays fixed like the hinges on which the door of ordinary inquiry, doubt, and evidence turns—neither justified nor doubtable within our epistemic practice.',
    source: 'Ludwig Wittgenstein, On Certainty (1969, §§341–344); Duncan Pritchard, Epistemic Angst (2016)',
    contrastTerm: 'Cartesian Basic Belief (justified by indubitable self-evidence)',
    teachingCue:
      'If you try to unbolt the door hinges to test if the door works, the entire doorway collapses—hinges enable testing rather than being tested.',
  },
  {
    term: 'Warrant Transmission Failure',
    tradition: 'Anti-Skeptical Epistemology (Crispin Wright, Martin Davies)',
    meaning:
      'Even when P validly entails Q and S has warrant for P, S’s specific evidence E may fail to *transmit* warrant across the deduction to Q if E confers warrant on P only on the antecedent assumption/entitlement that Q already holds.',
    source: 'Crispin Wright, "Warrant for Nothing (and Foundations for Free)?" (PASS, 2004)',
    contrastTerm: 'Epistemic Closure Failure (Dretske, Nozick)',
    teachingCue:
      'Closure asks whether you can know Q at all; transmission asks whether *this particular proof* ("looks like a hand ⊢ not a BIV") earns Q without circularity.',
  },
  {
    term: 'Virtue Responsibilism',
    tradition: 'Virtue Epistemology (Linda Zagzebski, Jason Baehr)',
    meaning:
      'The branch of virtue epistemology modeling epistemic virtues on Aristotelian moral character traits—such as intellectual courage, open-mindedness, conscientiousness, and humility—rooted in an intrinsic love of truth.',
    source: 'Linda Zagzebski, Virtues of the Mind (1996); Jason Baehr, The Inquiring Mind (2011)',
    contrastTerm: 'Virtue Reliabilism (Sosa, Greco—faculties like vision and memory)',
    teachingCue:
      'Reliabilism celebrates sharp eyesight; responsibilism celebrates an honest, courageous inquirer who checks disconfirming evidence.',
  },
  {
    term: 'Swamping Problem',
    tradition: 'Value-Turn Epistemology (Zagzebski, Swinburne, Kvanvig)',
    meaning:
      'The dilemma showing that if true belief is the sole fundamental epistemic value and reliability is merely instrumentally valuable for hitting truth, then once a belief is true, its truth "swamps" the value of its reliable origin—leaving reliabilism unable to solve Plato’s Meno Value Problem.',
    source: 'Linda Zagzebski, "The Search for the Source of Epistemic Good" (Metaphilosophy, 2003); Jonathan Kvanvig (2003)',
    contrastTerm: 'Credit Theory / Aptness Value (Greco, Sosa)',
    teachingCue:
      'An espresso from a reliable machine tastes no better than an identical espresso from a broken machine that got lucky—reliability adds value only before you look at the cup.',
  },
  {
    term: 'Epistemic Akrasia & Enkrasia',
    tradition: 'Higher-Order Epistemology (Sophie Horowitz, Maria Lasonen-Aarnio)',
    meaning:
      'Epistemic akrasia is holding a first-order belief p (or credence c) while simultaneously judging that one’s own evidence does not support p; Enkrasia is the rational requirement aligning first-order beliefs with one’s higher-order epistemic self-assessments.',
    source: 'Sophie Horowitz, "Epistemic Akrasia" (Noûs, 2014); Maria Lasonen-Aarnio (2014)',
    contrastTerm: 'Level-Splitting vs. Level-Bridging Rationality',
    teachingCue:
      'The epistemic cousin of eating cake while knowing you shouldn’t: "The data says H, though I know my math brain is impaired right now."',
  },
  {
    term: 'Credence & Dutch Book',
    tradition: 'Formal / Bayesian Epistemology (Frank Ramsey, Bruno de Finetti)',
    meaning:
      'Credence is a fine-grained degree of belief in [0,1]; a Dutch Book is a system of bets, each individually fair or favorable by an agent’s credences, that collectively guarantees a sure net loss—proving coherence requires obeying the Kolmogorov probability axioms.',
    source: 'Frank P. Ramsey, "Truth and Probability" (1926); Bruno de Finetti (1937)',
    contrastTerm: 'Full / Binary Belief (Outright Acceptance)',
    teachingCue:
      'If your degrees of belief break probability math, a clever bookie can turn your own odds against you to win money no matter what happens.',
  },
  {
    term: 'Brier Score (Strictly Proper Scoring Rule)',
    tradition: 'Accuracy-First Epistemology (James Joyce, Richard Pettigrew)',
    meaning:
      'A quadratic inaccuracy measure assigning penalty (1 − c)^2 when p is true and (0 − c)^2 when p is false; being "strictly proper" ensures an agent minimizes expected inaccuracy only by reporting her true credences, enabling Joyce’s non-pragmatic accuracy-dominance proof of Probabilism.',
    source: 'James M. Joyce, "A Nonpragmatic Vindication of Probabilism" (Philosophy of Science, 1998)',
    contrastTerm: 'Pragmatic Dutch Book Arguments',
    teachingCue:
      'Replaces bookies and betting money with pure distance-from-truth geometry: incoherent credences are always strictly farther from truth than some probabilistic neighbor.',
  },
  {
    term: 'Principal Principle',
    tradition: 'Bayesian Epistemology (David Lewis)',
    meaning:
      'The rationality norm linking subjective credence to objective physical chance: absent inadmissible future information, one’s initial credence in A conditional on the objective chance of A at time t equaling x must equal x.',
    source: 'David Lewis, "A Subjectivist’s Guide to Objective Chance" (1980)',
    contrastTerm: 'van Fraassen’s Reflection Principle (linking present and future subjective credences)',
    teachingCue:
      'If you know a fair quantum coin’s objective chance is 50% and have no crystal ball, your rational credence must defer to 0.5.',
  },
  {
    term: 'Conciliationism (Equal Weight View)',
    tradition: 'Epistemology of Disagreement (Adam Elga, David Christensen)',
    meaning:
      'The thesis that when an agent discovers an epistemic peer (roughly equal in evidence and cognitive skill) disagrees over p, rationality requires giving equal weight to the peer’s judgment and substantially splitting or lowering confidence rather than remaining steadfast.',
    source: 'Adam Elga, "Reflection and Disagreement" (Noûs, 2007); David Christensen (2007)',
    contrastTerm: 'Steadfastness / Total Evidence View (Thomas Kelly, Peter van Inwagen)',
    teachingCue:
      'Dismissing an equally skilled friend’s tip-calculation just because you got a different number begs the question in your own favor.',
  },
  {
    term: 'Testimonial Quieting & Smothering',
    tradition: 'Social & Feminist Epistemology (Kristie Dotson)',
    meaning:
      'Two forms of testimonial epistemic violence: testimonial quieting occurs when an audience fails to recognize a speaker as a knower due to prejudicial stereotypes; testimonial smothering occurs when a speaker truncates her own testimony because the audience shows testimonial incompetence on unsafe, complex topics.',
    source: 'Kristie Dotson, "Tracking Epistemic Violence, Tracking Practices of Silencing" (Hypatia, 2011)',
    contrastTerm: 'Fricker’s Hermeneutical Injustice (shared conceptual gap)',
    teachingCue:
      'Quieting = the audience won’t hear you as a knower; Smothering = you bite your tongue because you see the audience will weaponize or distort your words.',
  },
  {
    term: 'Epistemic Bubble vs. Echo Chamber',
    tradition: 'Social Epistemology (C. Thi Nguyen)',
    meaning:
      'An epistemic bubble is an information network that omits dissenting voices passively through selective exposure; an echo chamber actively destroys trust in outsiders via a preemptive discrediting mechanism, turning outside counterevidence into confirmation of a hostile conspiracy.',
    source: 'C. Thi Nguyen, "Echo Chambers and Epistemic Bubbles" (Episteme, 2020)',
    contrastTerm: 'Passive Filter Bubble vs. Cultic Disagreement-Reinforcement',
    teachingCue:
      'Pop a bubble by adding missing voices; confront an echo chamber with outside facts and the chamber uses your rebuttal to deepen distrust.',
  },
  {
    term: 'Knowledge-How vs. Knowledge-That',
    tradition: 'Epistemology & Action Theory (Gilbert Ryle vs. Stanley & Williamson)',
    meaning:
      'The debate between anti-intellectualism (Ryle: knowing how to ride a bike is an irreducible practical disposition/ability) and intellectualism (Stanley & Williamson: knowing how to φ reduces to knowing propositional facts about a way to φ under a practical mode of presentation).',
    source: 'Gilbert Ryle, The Concept of Mind (1949, Ch. 2); Jason Stanley & Timothy Williamson, "Knowing How" (2001)',
    contrastTerm: 'Practical Ability vs. Propositional Knowledge under Practical Mode',
    teachingCue:
      'Can a virtuoso pianist who lost her hands in an injury still *know how* to play the sonata? Intellectualists say yes; naive ability views struggle.',
  },
];

export const addedConcepts: CoreConcept[] = [
  {
    id: 'plato-meno-theaetetus',
    name: 'Plato’s Meno Tether & Theaetetus Aporia',
    tier: 'Basic',
    subfield: 'Classical & Pramana Epistemology',
    definition:
      'In Meno (97a–98a), Plato contrasts fleeting true opinion (alēthēs doxa) with epistēmē tethered by an explanatory account (aitias logismos); in Theaetetus, he systematically refutes three candidate definitions: perception, true judgment, and true judgment with logos.',
    intuitiveAnalogy:
      'Like GPS coordinates written on a napkin in the rain versus an internal map anchored by landmarks: both get you to Larissa once, yet only the reasoned account keeps knowledge from washing away.',
    mechanism:
      'Theaetetus exposes fatal flaws at each step: perception fails because Protagorean relativism dissolves truth and perceptual organs cannot grasp being or truth; mere true judgment fails in courtroom persuasion cases (jury swayed by rhetoric rather than knowledge); and adding logos either collapses into circularity ("knowing the difference") or infinite regress.',
    nuanceAndEdgeCases:
      'In Meno, the tether is *aitias logismos* (working out the reason via recollection/explanation), whereas Theaetetus closes in aporia precisely because Plato temporarily brackets the Forms to test whether empiricist or non-metaphysical logos suffices.',
    argueAndTeachPlaybook:
      'Use Plato’s courtroom jury example to dismantle "knowledge = true belief" in sixty seconds: a clever lawyer can persuade a jury of a true verdict using sophistry, giving them true belief without knowledge.',
    linkedConceptIds: ['gettier-problem', 'epistemic-value-swamping', 'agrippan-trilemma'],
    linkedSuiteIds: ['western-philosophy', 'metaphysics', 'logic'],
    primarySource: 'Plato, Meno 97a–98a & Theaetetus 151d–210b',
    recallAnchor: 'Meno tethers true opinion with aitias logismos; Theaetetus breaks perception, true belief, and +logos.',
  },
  {
    id: 'nyaya-mimamsa-pramanya',
    name: 'Nyāya vs. Mīmāṃsā Validity (Svataḥ vs. Parataḥ Prāmāṇya)',
    tier: 'Intermediate',
    subfield: 'Classical & Pramana Epistemology',
    definition:
      'A landmark Sanskrit epistemological debate over how veridicality (prāmāṇya) is both produced (utpatti) and known (jñapti): Mīmāṃsā defends intrinsic validity (svataḥ), while Nyāya defends extrinsic validity (parataḥ).',
    intuitiveAnalogy:
      'Mīmāṃsā treats every perception as a valid passport automatically cleared unless a red stamp of contradiction appears; Nyāya treats a new perception like an unverified ticket whose validity is confirmed only when the gate actually opens (successful action).',
    mechanism:
      'Kumārila Bhaṭṭa and Prabhākara argue that demanding an external verifying cognition to validate C1 launches an infinite regress; thus the cognitive causes themselves yield validity (svataḥ), while falsity arises extrinsically (parataḥ) from defects (doṣa) or sublation (bādha). Nyāya (Vātsyāyana, Udayana, Gaṅgeśa) objects that if validity were apprehended intrinsically, doubt about whether a distant sparkle is water or mirage could never occur—so in unfamiliar cases (anabhyāsadaśā), validity is established extrinsically via inference from fruitful practical behavior (pravṛtti-samarthya / saṃvādi pravṛtti).',
    nuanceAndEdgeCases:
      'Nyāya concedes that in *familiar, habitual* cases (abhyāsadaśā, like seeing one’s own palm in daylight), we don’t need a fresh practical test every second; moreover, the Nyāya practical test is NOT Jamesian pragmatism (truth isn’t constituted by utility—success *reveals* objective correspondence).',
    argueAndTeachPlaybook:
      'Show how Mīmāṃsā anticipates Huemer’s Phenomenal Conservatism and Reidian default trust, while Nyāya’s *parataḥ* anticipates reliabilism and defeater tracking—and use the "doubt about mirage" argument to test Mīmāṃsā.',
    linkedConceptIds: ['navya-nyaya-tadvati', 'nyaya-anyathakhyati-and-khyativada', 'phenomenal-conservatism', 'agrippan-trilemma'],
    linkedSuiteIds: ['indian-philosophy', 'logic'],
    primarySource: 'Kumārila Bhaṭṭa, Ślokavārttika 2.47–61; Gaṅgeśa, Tattvacintāmaṇi (Prāmāṇyavāda)',
    recallAnchor: 'Mīmāṃsā = svataḥ (default valid, regress-stopper); Nyāya = parataḥ (extrinsic test explains perceptual doubt).',
  },
  {
    id: 'dharmakirti-apoha-perception',
    name: 'Dharmakīrti’s Non-Conceptual Perception & Apoha',
    tier: 'Advanced',
    subfield: 'Classical & Pramana Epistemology',
    definition:
      'In the Dignāga–Dharmakīrti Buddhist school, epistemic instruments bifurcate strictly into two: non-conceptual, non-erroneous perception (pratyakṣa) grasping unique momentary particulars (svalakṣaṇa), and conceptual inference (anumāna) operating negatively via exclusion (apoha).',
    intuitiveAnalogy:
      'Raw camera photons hitting a sensor without labels (pratyakṣa) versus software tagging "not-cat, not-car, therefore dog" via negative contrast boundaries (apoha).',
    mechanism:
      'Because only causally efficacious momentary particulars (svalakṣaṇa) exist ultimately, perception must be *kalpanāpoḍha* (free of linguistic/conceptual imposition) and *abhrānta* (free from sensory distortion like moving trees seen from a boat). Once conceptual thought names "fire" or "cow", it constructs a general abstraction (sāmānyalakṣaṇa) not by grasping a real Platonic/Nyāya universal, but via *anyāpoha*—excluding everything failing to produce that practical causal effect.',
    nuanceAndEdgeCases:
      'Dharmakīrti sharpens Dignāga’s *kalpanāpoḍha* by adding *abhrānta* specifically to keep sensory hallucinations (like seeing two moons when pressing one’s eyeball) out of valid perception even though they are non-conceptual. Dharmakīrti also insists self-luminosity/self-awareness (*svasaṃvedana*) validates cognitions internally.',
    argueAndTeachPlaybook:
      'Contrast Dharmakīrti sharply with Wilfrid Sellars: Sellars denies non-conceptual "raw feels" can justify beliefs, whereas Dharmakīrti holds *only* non-conceptual contact hits real particulars, forcing an intricate bridge explaining how perceptual contact triggers conceptual judgment (*niścaya*).',
    linkedConceptIds: ['nyaya-mimamsa-pramanya', 'sellars-myth-of-given', 'navya-nyaya-tadvati'],
    linkedSuiteIds: ['indian-philosophy', 'logic', 'philosophy-of-mind'],
    primarySource: 'Dignāga, Pramāṇasamuccaya I & V; Dharmakīrti, Nyāyabindu I.4–12 & Pramāṇavārttika',
    recallAnchor: 'Pratyakṣa = kalpanāpoḍham abhrāntam (svalakṣaṇa); Concepts = apoha (exclusion of others).',
  },
  {
    id: 'navya-nyaya-tadvati',
    name: 'Navya-Nyāya Structural Prāmāṇya (Tadvati Tatprakārakatva)',
    tier: 'Expert',
    subfield: 'Classical & Pramana Epistemology',
    definition:
      'Gaṅgeśa Upādhyāya’s rigorous relational definition of veridical cognition (pramā) in Tattvacintāmaṇi: a presentational cognition (anubhava) that predicates a qualifier (prakāra) of a qualificand (viśeṣya) that genuinely possesses that qualifier.',
    intuitiveAnalogy:
      'Think of a database assertion `Attribute(Record_A, Silver)` being valid not merely because "Silver" exists somewhere in the database, but because *this specific row* (`Record_A`) actually stands in the possession relation to Silverness.',
    mechanism:
      'Navya-Nyāya decomposes determinate judgment (savikalpaka jñāna) into three logical components: qualificand (viśeṣya, e.g., this pot), qualifier (prakāra, e.g., potness), and their connecting relation (samsarga, e.g., inherence/samavāya). Non-qualificative cognition (nirvikalpaka)—initial bare sensory contact before qualification—is neither true nor false; only qualificative experience can be *pramā* (veridical) or *apramā* (erroneous). Memory (smṛti) is excluded by requiring *anubhava* (fresh/presentational cognition), though Navya-Nyāya debates how memory preserves truth.',
    nuanceAndEdgeCases:
      'Gaṅgeśa deliberately crafts *tadvati tatprakārakatva* to break circularity: older definitions defined *pramā* via *pramāṇa* and *pramāṇa* via *pramā*. Moreover, relational precision catches "wrong-relation errors"—seeing fireness *in* a hill via identity rather than contact fails even though both fire and hill are real!',
    argueAndTeachPlaybook:
      'Pair Gaṅgeśa’s triplet (*viśeṣya-prakāra-samsarga*) with Russell’s theory of judgment or contemporary structured propositions to show how 14th-century Sanskrit logic resolved false-belief and illusion puzzles cleanly.',
    linkedConceptIds: ['nyaya-mimamsa-pramanya', 'nyaya-anyathakhyati-and-khyativada', 'memory-epistemology'],
    linkedSuiteIds: ['indian-philosophy', 'logic', 'metaphysics'],
    primarySource: 'Gaṅgeśa Upādhyāya, Tattvacintāmaṇi, Pratyakṣa-khaṇḍa (c. 1325 CE)',
    recallAnchor: 'Pramā = tadvati tatprakāraka anubhava (qualifier attributed to what actually bears it via right relation).',
  },
  {
    id: 'nyaya-anyathakhyati-and-khyativada',
    name: 'Khyātivāda: Indian Theories of Perceptual Error',
    tier: 'Advanced',
    subfield: 'Classical & Pramana Epistemology',
    definition:
      'The classic Indian taxonomy explaining illusions (like mistaking mother-of-pearl for silver or a rope for a snake) without violating realism: Nyāya’s Anyathākhyāti (misattribution), Prābhākara’s Akhyāti (non-discrimination), and Advaita’s Anirvacanīyakhyāti (indescribable appearance).',
    intuitiveAnalogy:
      'When you cry "Silver!" at a glistening seashell on the beach, either you wrongly pin real elsewhere-silver onto this shell (Nyāya), fail to notice a gap between seeing luster and remembering silver (Prābhākara), or confront an experience neither fully real nor nothing (Advaita).',
    mechanism:
      'Nyāya’s *anyathākhyāti* holds that every component of an illusion is real elsewhere—the shell before your eyes is real, silverness exists in real silver in the market—and error consists in an illicit relational synthesis (*jñānalakṣaṇa* associative perception). Prābhākara Mīmāṃsā’s *akhyāti* denies positive error altogether, claiming two distinct valid cognitions (seeing brightness + remembering silver) fail to be distinguished (*vivekāgraha*), triggering mistaken reaching behavior. Advaita Vedānta’s *anirvacanīyakhyāti* argues that only something immediately present can explain startled reaction, yet illusory silver is sublated (*bādhita*), making it ontologically indescribable (*anirvacanīya*).',
    nuanceAndEdgeCases:
      'Prābhākara’s *akhyāti* lets Mīmāṃsā defend *svataḥ prāmāṇya* cleanly (every positive cognition is true; error is mere omission/confusion), whereas Nyāya leverages *anyathākhyāti* to show genuine falsehood exists and requires extrinsic testing (*parataḥ*).',
    argueAndTeachPlaybook:
      'Connect *khyātivāda* directly to Western perception debates: Nyāya resembles Russellian false relational judgment; Prābhākara resembles epistemic failure-to-discriminate; Advaita anticipates sense-datum / phenomenal-object puzzles.',
    linkedConceptIds: ['nyaya-mimamsa-pramanya', 'navya-nyaya-tadvati', 'perceptual-justification-disjunctivism'],
    linkedSuiteIds: ['indian-philosophy', 'philosophy-of-mind'],
    primarySource: 'Gautama/Vātsyāyana, Nyāya Bhāṣya; Śālikanātha, Prakaraṇapañcikā; Śaṅkara, Brahmasūtrabhāṣya Intro',
    recallAnchor: 'Anyathākhyāti = wrong locus (Nyāya); Akhyāti = non-discrimination (Prābhākara); Anirvacanīya = neither sat nor asat (Advaita).',
  },
  {
    id: 'hume-fork-induction-custom',
    name: 'Hume’s Fork, Induction & Mitigated Skepticism',
    tier: 'Basic',
    subfield: 'Classical & Pramana Epistemology',
    definition:
      'David Hume divides all knowledge into Relations of Ideas (demonstrative, a priori) and Matters of Fact (empirical), arguing that causal and inductive inferences about unobserved matters of fact rest not on rational demonstration or non-circular probability, but on natural custom/habit.',
    intuitiveAnalogy:
      'Watching billiard ball A strike ball B a hundred times creates a mental groove—like a well-worn footpath—causing expectation rather than delivering a deductive proof that tomorrow’s cue ball won’t float into space.',
    mechanism:
      'Any non-circular justification of induction would have to prove the Uniformity of Nature ("the future resembles the past"). Demonstrative proof fails because nature changing course implies no contradiction; inductive proof ("induction worked before") presupposes the very Uniformity Principle at stake. Hume resolves the crisis via "mitigated skepticism" (Enquiry XII): nature compels human belief via custom, curbing dogmatic metaphysics while preserving ordinary science and common life.',
    nuanceAndEdgeCases:
      'Hume does NOT claim causal reasoning is useless or that we ought to starve; rather, he shifts from rationalist justification to descriptive naturalistic psychology ("Custom is the great guide of human life"), directly prefiguring Quine’s naturalized turn.',
    argueAndTeachPlaybook:
      'Highlight the precise modal test for Hume’s Fork: can you conceive the negation without contradiction? "2+2=5" fails (Relation of Ideas); "the sun won’t rise tomorrow" succeeds cleanly (Matter of Fact).',
    linkedConceptIds: ['old-evidence-and-grue', 'quine-naturalized-epistemology-normativity', 'apriori-intuition-and-rationalism'],
    linkedSuiteIds: ['western-philosophy', 'philosophy-of-science', 'philosophical-schools'],
    primarySource: 'David Hume, An Enquiry Concerning Human Understanding, Sec. IV–V, XII (1748)',
    recallAnchor: 'Hume’s Fork: Relations of Ideas vs. Matters of Fact; Induction rests on Custom, not non-circular Reason.',
  },
  {
    id: 'evidentialism-accessibilism',
    name: 'Evidentialism & Epistemic Accessibilism',
    tier: 'Intermediate',
    subfield: 'Justification & Epistemic Architecture',
    definition:
      'Evidentialism (Conee & Feldman) holds that a doxastic attitude D toward p is epistemically justified for S at t iff having D fits the evidence S has at t; Accessibilism requires that what makes a belief justified be reflectively accessible to the subject.',
    intuitiveAnalogy:
      'Like grading a student strictly on the documents inside her own exam folder (Evidentialism/Mentalism), rather than checking whether an outside courier secretly altered the library archive (Externalism).',
    mechanism:
      'Conee and Feldman (1985, 2004) distinguish *Mentalism* (justification supervenes purely on non-factive mental states) from *Accessibilism* (justifiers must be knowable by reflection alone). Both preserve "New Evil Demon" symmetry: cognitive twins sharing identical experiences and reasons share identical justification, even if one is deceived by a demon. Crucial distinction: *propositional justification* (having evidence supporting p even if one believes p for bad reasons like wishful thinking) vs. *doxastic justification* (believing p *properly based* on that good evidence).',
    nuanceAndEdgeCases:
      'Williamson’s anti-luminosity and E = K attack both pillars: anti-luminosity denies any non-trivial condition (even having evidence) is always reflectively accessible, while E = K denies mental twins in BIV vs. normal worlds share identical evidence.',
    argueAndTeachPlaybook:
      'Teach the Propositional vs. Doxastic distinction using the classic courtroom twist: a juror possesses airtight DNA evidence proving guilt (propositionally justified), yet votes "guilty" purely out of racial prejudice (doxastically unjustified!).',
    linkedConceptIds: ['process-reliabilism', 'generality-and-new-evil-demon', 'williamson-knowledge-first', 'epistemic-akrasia-hoe'],
    linkedSuiteIds: ['philosophy-of-mind', 'recent-philosophy'],
    primarySource: 'Richard Feldman & Earl Conee, "Evidentialism" (Philosophical Studies, 1985) & Evidentialism (2004)',
    recallAnchor: 'Evidentialism = fit with S’s mental evidence; Propositional (available) ≠ Doxastic (properly based).',
  },
  {
    id: 'modest-foundationalism',
    name: 'Modest (Fallible) Foundationalism',
    tier: 'Intermediate',
    subfield: 'Justification & Epistemic Architecture',
    definition:
      'An epistemic architecture retaining non-inferentially justified basic beliefs to halt the Agrippan regress, while abandoning the classical Cartesian demand that basic beliefs be infallible, indubitable, or incorrigible.',
    intuitiveAnalogy:
      'Instead of building a skyscraper on mythical unbreakable diamond bedrock (Classical Foundationalism), build it on solid steel pilings that bear load immediately yet remain inspectable and replaceable if cracked (Modest Foundationalism).',
    mechanism:
      'Basic beliefs (such as perceptual judgments "there is a red mug", introspective awareness, or simple a priori intuitions) possess immediate *prima facie* justification not derived from other beliefs, yet remain *defeasible* by rebutting or undercutting counterevidence. Advocates include William Alston, Robert Audi, and Michael Huemer (via Phenomenal Conservatism).',
    nuanceAndEdgeCases:
      'Modest foundationalism can be either *internalist* (justified via phenomenal seemings) or *externalist* (Goldman’s reliabilist basic perceptual beliefs produced by belief-independent processes). It still faces Sellars’s Myth of the Given challenge unless basic states already exhibit conceptual or contentful structure.',
    argueAndTeachPlaybook:
      'Use modest foundationalism to defeat the false dichotomy "either Cartesian infallibility or pure coherentism": fallibilism and foundationalism are completely compatible.',
    linkedConceptIds: ['agrippan-trilemma', 'coherentism-vs-foundherentism', 'sellars-myth-of-given', 'phenomenal-conservatism'],
    linkedSuiteIds: ['western-philosophy', 'recent-philosophy'],
    primarySource: 'Ernest Sosa, "The Raft and the Pyramid" (1980); Robert Audi, The Structure of Justification (1993)',
    recallAnchor: 'Modest Foundationalism = basic beliefs are immediate (non-inferential) yet fallible and defeasible.',
  },
  {
    id: 'coherentism-vs-foundherentism',
    name: 'Coherentism vs. Haack’s Foundherentism',
    tier: 'Intermediate',
    subfield: 'Justification & Epistemic Architecture',
    definition:
      'Pure coherentism holds that a belief is justified solely by mutual inferential relations inside a consistent, mutually explanatory web of beliefs; Susan Haack’s Foundherentism integrates causal-experiential input with holistic mutual coherence.',
    intuitiveAnalogy:
      'Pure coherentism is a novel whose chapters fit together flawlessly yet float untethered from reality; Foundherentism is a crossword puzzle where external clues anchor entries while intersecting answers cross-check and reinforce them.',
    mechanism:
      'Early coherentism (BonJour 1985) confronted the *Isolation Objection* (an internally coherent fairy tale has zero contact with the world—forcing BonJour to add an "Observation Requirement" that critics noted smuggled foundationalism back in) and the *Alternative Coherent Systems* problem. Haack (1993) resolves both by separating *experiential evidence* (non-propositional causal grounding in sensory states) from *reasons* (beliefs supporting beliefs) within a non-linear crossword structure.',
    nuanceAndEdgeCases:
      'BonJour himself famously abandoned pure coherentism in the late 1990s for foundationalism + moderate rationalism precisely because he concluded pure coherentism cannot explain how sensory experience constrains belief without a foundationalist element.',
    argueAndTeachPlaybook:
      'Ask students whether two completely contradictory sci-fi novels can each be 100% internally coherent; when they answer yes, invoke Haack’s crossword clues to motivate Foundherentism.',
    linkedConceptIds: ['agrippan-trilemma', 'modest-foundationalism', 'sellars-myth-of-given', 'klein-infinitism'],
    linkedSuiteIds: ['philosophy-of-science', 'logic'],
    primarySource: 'Laurence BonJour, The Structure of Empirical Knowledge (1985); Susan Haack, Evidence and Inquiry (1993)',
    recallAnchor: 'Pure Coherentism hits Isolation Objection; Haack’s Foundherentism = crossword clues (experience) + intersections (coherence).',
  },
  {
    id: 'klein-infinitism',
    name: 'Klein’s Epistemic Infinitism',
    tier: 'Advanced',
    subfield: 'Justification & Epistemic Architecture',
    definition:
      'Peter Klein’s defense of the infinite-regress horn of Agrippa’s Trilemma: a belief is fully justified only if it rests on an infinite, non-repeating chain of available reasons—rejecting both arbitrary foundational stops and vicious coherentist circles.',
    intuitiveAnalogy:
      'Like the mathematical set of natural numbers: no human holds infinitely many numbers explicitly in head at once, yet for any number n you name, there is always a valid rule generating n + 1 without looping back.',
    mechanism:
      'Klein grounds infinitism in two norms: the *Principle of Avoiding Circularity* (no belief can appear twice in its own reason chain) and the *Principle of Avoiding Arbitrariness* (every reason needs a further reason if challenged). To defeat the "finite mind" objection, Klein distinguishes *occurrent* beliefs from *dispositionally available* reasons: S doesn’t hold infinitely many conscious thoughts at t, but has the capacity to produce an arbitrary number of non-repeating reasons upon sustained inquiry.',
    nuanceAndEdgeCases:
      'Critics (Bergmann, Turri, Sosa) charge that if a finite agent cannot *complete* an infinite chain, then either the finite portion stops arbitrarily or each step confers only conditional justification ("if R_k+1 is justified, R_k is"), leaving zero unconditional justification ("the inheritance objection").',
    argueAndTeachPlaybook:
      'Contrast Klein’s dispositional infinity with finite-mind caricatures, then press the "Inheritance Objection" to show why even sympathetic critics demand a base source of positive epistemic credit.',
    linkedConceptIds: ['agrippan-trilemma', 'modest-foundationalism', 'coherentism-vs-foundherentism'],
    linkedSuiteIds: ['logic', 'recent-philosophy'],
    primarySource: 'Peter D. Klein, "Human Knowledge and the Infinite Regress of Reasons" (Philosophical Perspectives, 1999)',
    recallAnchor: 'Infinitism = non-repeating, dispositionally available infinite reasons (avoids arbitrary stop & circular loop).',
  },
  {
    id: 'phenomenal-conservatism',
    name: 'Phenomenal Conservatism (Huemer’s Seemings Internalism)',
    tier: 'Intermediate',
    subfield: 'Perception, A Priori & Epistemic Norms',
    definition:
      'Michael Huemer’s foundationalist internalist thesis: "If it seems to S that p, then, in the absence of defeaters, S thereby has at least some degree of justification for believing that p."',
    intuitiveAnalogy:
      'Courtroom presumption of innocence for appearances: sensory, memorial, and rational appearances come into court already carrying epistemic credit until counterevidence impeaches them.',
    mechanism:
      'Huemer distinguishes *seemings* (non-doxastic experiential states with propositional content and felt forcefulness, e.g., the Müller-Lyer lines still *seem* unequal even when you don’t *believe* they are unequal) from mere beliefs or raw sensations. Seemings provide immediate, non-inferential yet fallible and defeasible justification across perception, memory, introspection, and a priori intuition—bypassing the Myth of the Given (since seemings have propositional content) and defeating radical skepticism via self-undermining arguments (any skeptical argument itself relies on rational seemings!).',
    nuanceAndEdgeCases:
      'Critics raise the *Cognitive Penetration / Epistemic Laundering* worry (Peter Markie’s "Gold-Prospector"): if wishful thinking or bias causes a rock to *seem* like gold to an amateur, Phenomenal Conservatism risks laundering irrational etiology into instant justification unless checked by reliability or etiology rules.',
    argueAndTeachPlaybook:
      'Use the Müller-Lyer illusion to prove seemings ≠ beliefs in one sentence, then test Markie’s biased prospector objection to reveal the internalism/externalism fault line.',
    linkedConceptIds: ['modest-foundationalism', 'sellars-myth-of-given', 'evidentialism-accessibilism', 'moorean-dogmatism-transmission'],
    linkedSuiteIds: ['phenomenology', 'philosophy-of-mind', 'recent-philosophy'],
    primarySource: 'Michael Huemer, Skepticism and the Veil of Perception (2001, Ch. 5) & "Compassionate Phenomenal Conservatism" (2007)',
    recallAnchor: 'Seeming that p + no defeaters → prima facie justification for p; vulnerable to biased-seeming laundering.',
  },
  {
    id: 'sellars-myth-of-given',
    name: 'Wilfrid Sellars & The Myth of the Given',
    tier: 'Expert',
    subfield: 'Justification & Epistemic Architecture',
    definition:
      'Sellars’s landmark attack on classical sense-datum foundationalism: nothing non-conceptual or outside the normative "logical space of reasons" can stand in justificatory relations to beliefs, because justification requires conceptual mastery and inferential competence.',
    intuitiveAnalogy:
      'A thermostat reacts causally to temperature without knowing anything about thermodynamics; similarly, a bare sensory jolt cannot serve as a courtroom witness unless translated into conceptually structured testimony.',
    mechanism:
      'In "Empiricism and the Philosophy of Mind" (1956), Sellars presents a lethal dilemma for "the Given": if a sensory state S is strictly *non-epistemic / non-conceptual* (mere sense impression), it can causally trigger responses (like a parrot trained to squawk "red") without justifying any claim; if S *does* carry propositional content capable of justifying beliefs, it presupposes mastery of concepts, lighting conditions, and inferential norms (knowing how "looks red" relates to "is red")—so it is no longer an unmediated, presuppositionless Given.',
    nuanceAndEdgeCases:
      'Sellars does NOT eliminate sensory impressions (he defends non-conceptual impressions as explanatory posits in psychology) nor endorse coherentist frictionlessness; instead, he builds a normative inferentialist picture later extended by Robert Brandom and John McDowell (*Mind and World*).',
    argueAndTeachPlaybook:
      'Contrast "space of causes" vs. "space of reasons": hitting someone’s knee causes a reflex kick (causal), whereas citing a thermometer reading supports a diagnosis (justificatory/normative).',
    linkedConceptIds: ['modest-foundationalism', 'coherentism-vs-foundherentism', 'perceptual-justification-disjunctivism', 'dharmakirti-apoha-perception'],
    linkedSuiteIds: ['recent-philosophy', 'philosophy-of-mind', 'phenomenology'],
    primarySource: 'Wilfrid Sellars, "Empiricism and the Philosophy of Mind" (1956, §§1–38)',
    recallAnchor: 'Bare non-conceptual sensations enter the Space of Causes, never the normative Space of Reasons.',
  },
  {
    id: 'generality-and-new-evil-demon',
    name: 'The Generality Problem & New Evil Demon Objection',
    tier: 'Intermediate',
    subfield: 'Justification & Epistemic Architecture',
    definition:
      'The twin classic challenges to Alvin Goldman’s Process Reliabilism: the internalist New Evil Demon intuition (Cohen) and the internal type-individuation dilemma known as the Generality Problem (Conee & Feldman).',
    intuitiveAnalogy:
      'Saying "this car is reliable" depends entirely on whether you type it as "2024 sedans", "cars driven underwater", or "this exact chassis at 3:04 PM"; reliabilism offers no objective rule picking the right bucket.',
    mechanism:
      'In Cohen’s New Evil Demon (1984), a brain-in-a-vat twin shares all our conscious experiences and meticulous reasoning yet gets 0% truth-reliability—making reliabilism deny justification where intuition strongly affirms blameless internal justification. In Conee & Feldman’s Generality Problem (1998), every single belief-forming token instantiates infinitely many psychological/computational types ranging from ultra-narrow ("forming this exact belief on Tuesday—100% reliable if true") to ultra-broad ("guessing—unreliable"). Goldman and Alston try indexing types by natural psychological kinds or normal environments ("Normal Worlds Reliabilism"), yet critics argue either natural kinds remain vague or adding subjective rules collapses into internalism.',
    nuanceAndEdgeCases:
      'Note how Goldman (1988) later distinguished *strong justification* (actual-world reliability) from *weak justification* (blameless non-culpability) to explain why the Evil Demon victim seems blameless without enjoying strong externalist reliability.',
    argueAndTeachPlaybook:
      'Run students through typing a single belief ("seeing a barn at dusk in fog while wearing sunglasses"): show how widening or narrowing the label flips reliability from 99% to 10% and 0%.',
    linkedConceptIds: ['process-reliabilism', 'evidentialism-accessibilism', 'bootstrapping-easy-knowledge'],
    linkedSuiteIds: ['cognitive-science', 'recent-philosophy'],
    primarySource: 'Stewart Cohen (1984); Earl Conee & Richard Feldman, "The Generality Problem for Reliabilism" (1998)',
    recallAnchor: 'New Evil Demon = internal twins lack external reliability; Generality = no principled rule picks the process type.',
  },
  {
    id: 'bootstrapping-easy-knowledge',
    name: 'Bootstrapping & The Problem of Easy Knowledge',
    tier: 'Advanced',
    subfield: 'Justification & Epistemic Architecture',
    definition:
      'An epistemic circularity pathology (Jonathan Vogel, Stewart Cohen) in which theories allowing basic uncertified sources (whether externalist reliabilism or internalist dogmatism) to confer immediate knowledge permit absurd self-certification of reliability without independent checks.',
    intuitiveAnalogy:
      'Like confirming a witness is honest by asking the witness "Are you telling the truth?", nodding along 10 times, and concluding statistically that the witness is 100% reliable.',
    mechanism:
      'Vogel’s Roxanne looks at her car’s reliable fuel gauge (never having tested it): (1) She knows "Gauge reads F" by perception; (2) By reliabilism, she knows "Tank is F"; (3) She conjoins "Gauge reads F ∧ Tank is F" ten times; (4) By simple induction she comes to know "My fuel gauge is reliable!"—an epistemic miracle. Cohen extends this to internalist Basic Knowledge views (like Pryor’s Dogmatism): looking at a red wall lets you know "Wall is red", hence "Wall is not white cleverly lit to look red", obtaining anti-skeptical confirmation for free.',
    nuanceAndEdgeCases:
      'Compare William Alston’s *epistemic circularity* ("track-record arguments for sense perception"): Alston concedes we cannot validate our most fundamental faculties without using them, whereas Vogel targets local derivative instruments like fuel gauges where independent calibration IS required.',
    argueAndTeachPlaybook:
      'Have a student simulate Roxanne’s 4-step deduction on the board; nearly everyone spots step 4 feels illicit immediately, revealing why basic knowledge theories restrict closure or inductive bootstrapping.',
    linkedConceptIds: ['process-reliabilism', 'moorean-dogmatism-transmission', 'generality-and-new-evil-demon'],
    linkedSuiteIds: ['philosophy-of-science', 'logic'],
    primarySource: 'Jonathan Vogel, "Reliabilism Leveled" (Journal of Philosophy, 2000); Stewart Cohen (2002)',
    recallAnchor: 'Bootstrapping: Basic K(Gauge says F & Tank is F) × N → illicitly induces K(Gauge is reliable).',
  },
  {
    id: 'pollock-defeasibility',
    name: 'Pollock’s Defeasibility & Defeater Taxonomy',
    tier: 'Intermediate',
    subfield: 'Justification & Epistemic Architecture',
    definition:
      'John Pollock’s framework modeling non-deductive reasoning as prima facie reasons vulnerable to defeat—splitting defeaters into *rebutting* (evidence against p) and *undercutting* (evidence neutralizing the link between reason and p), plus defeater-defeaters.',
    intuitiveAnalogy:
      'In a trial, a rebutting witness testifies "The defendant was in Paris, not Rome"; an undercutting witness testifies "The prosecution’s security camera clock was off by 12 hours"—discrediting the photo without proving an alibi.',
    mechanism:
      'Defeasibility is fundamental to non-monotonic reasoning: adding true premises can destroy justification that previously obtained. A rebutting defeater D for belief p supported by E gives reason to believe ¬p; an undercutting defeater D gives reason to doubt that E would hold unless p were true (leaving ¬p unsupported). Moreover, a *defeater-defeater* (e.g., learning the technician lied about the red spotlight!) reinstates the original justification.',
    nuanceAndEdgeCases:
      'Externalists also distinguish *psychological defeaters* (beliefs or doubts S actually has) from *normative defeaters* (evidence S *should* have known given readily available clues, even if S ignored it) and *factual defeaters* (hidden truths in the world—like Klein’s/Lehrer-Paxson’s Tom Grabit’s mother saying Tom has an identical twin—used in defeasibility solutions to Gettier!).',
    argueAndTeachPlaybook:
      'Remember the asymmetry test: if someone proves an *undercutting* defeater (the red spotlight), your rational stance moves from "believe red" to *suspend judgment*—never "believe white"!',
    linkedConceptIds: ['modest-foundationalism', 'gettier-problem', 'epistemic-akrasia-hoe'],
    linkedSuiteIds: ['logic', 'philosophy-of-ai', 'cognitive-science'],
    primarySource: 'John L. Pollock, Contemporary Theories of Knowledge (1986, Ch. 2); Keith Lehrer & Thomas Paxson (1969)',
    recallAnchor: 'Rebutting → evidence for ¬p; Undercutting → breaks E→p link without supporting ¬p; Defeater-defeater → restores warrant.',
  },
  {
    id: 'relevant-alternatives-dretske-lewis',
    name: 'Relevant Alternatives & Lewis’s Rules of Proper Ignoring',
    tier: 'Advanced',
    subfield: 'Gettier, Luck & Modal Epistemology',
    definition:
      'The family of theories (Austin, Goldman, Dretske, Lewis) holding that S knows p iff S’s evidence rules out all *relevant* alternatives where ¬p holds—without requiring elimination of far-fetched skeptical possibilities unless made salient.',
    intuitiveAnalogy:
      'To know "that’s a zebra" at the zoo, you must distinguish zebras from antelopes or lions—not from ingeniously painted mules unless a credible hoax alert makes painted mules relevant.',
    mechanism:
      'Fred Dretske (1970) used the Painted Mule case to argue knowledge requires ruling out relevant alternatives, embracing Epistemic Closure denial ("I know it’s a zebra, yet I don’t know it isn’t a cleverly painted mule"). David Lewis ("Elusive Knowledge", 1996) transforms Relevant Alternatives into Contextualism: S knows p iff S’s evidence eliminates every ¬p-possibility *except those properly ignored* in the ascriber’s context—governed by seven rules (Actuality, Belief, Resemblance, Reliability, Method, Conservatism, and the destructive Rule of Attention).',
    nuanceAndEdgeCases:
      'By Lewis’s Rule of Actuality, the actual world can NEVER be properly ignored (protecting factivity and Gettier/Fake Barn exclusion via Resemblance), while the Rule of Attention explains why merely *mentioning* BIVs in a philosophy seminar ruins knowledge temporarily until we step outside.',
    argueAndTeachPlaybook:
      'Compare Dretske (invariantist closure-denier on Painted Mules) directly with Lewis (contextualist closure-preserver via the Rule of Attention) on the exact same zoo scenario.',
    linkedConceptIds: ['nozick-tracking-vs-safety', 'contextualism-vs-ssi', 'gettier-problem'],
    linkedSuiteIds: ['metaphysics', 'logic', 'recent-philosophy'],
    primarySource: 'Fred Dretske, "Epistemic Operators" (1970); David Lewis, "Elusive Knowledge" (Australasian Journal of Philosophy, 1996)',
    recallAnchor: 'Dretske Relevant Alternatives breaks Closure on Painted Mules; Lewis keeps Closure via 7 Rules of Proper Ignoring.',
  },
  {
    id: 'descartes-method-cogito-circle',
    name: 'Descartes’s Method of Doubt, Cogito & Cartesian Circle',
    tier: 'Basic',
    subfield: 'Skepticism, Closure & Contextualism',
    definition:
      'René Descartes’s foundationalist reconstruction: sweeping away every dubitable belief via escalating skeptical hypotheses (sensory error → Dreaming → Evil Demon), anchoring indubitable certainty in the Cogito ("I am, I exist"), and rebuilding science through divine veracity—facing Arnauld’s circularity charge.',
    intuitiveAnalogy:
      'Emptying an entire barrel of apples to inspect every single piece before putting only pristine apples back in, lest hidden rot spoil the entire edifice.',
    mechanism:
      'Sensory illusions undermine naive trust in distant perception; the Dream Argument undermines waking certainty about present bodies; the Evil Demon (*genius malignus*) attacks even clear mathematical truths like 2+3=5. Yet even an omnipotent deceiver cannot falsify *cogito, ergo sum* ("whenever I think, I must exist"). In Meditation III, Descartes leverages Clear and Distinct perception to prove a non-deceiving God—prompting Arnauld’s Cartesian Circle objection in the Fourth Objections.',
    nuanceAndEdgeCases:
      'Note Descartes’s subtle reply to Arnauld: *presently attended* clear and distinct perceptions (e.g., the Cogito or 2+3=5 while directly intuited) are psychologically irresistible and immune to doubt at that moment; God is needed primarily to validate *memory* of past clear-and-distinct proofs and systematic scientific knowledge across time.',
    argueAndTeachPlaybook:
      'Correct the widespread myth that the Dream Argument doubts arithmetic: Descartes explicitly needs the Evil Demon in Meditation I because 2+3=5 remains true even inside dreams!',
    linkedConceptIds: ['modest-foundationalism', 'agrippan-trilemma', 'pyrrhonian-skepticism-isostheneia', 'apriori-intuition-and-rationalism'],
    linkedSuiteIds: ['western-philosophy', 'philosophical-schools', 'metaphysics'],
    primarySource: 'René Descartes, Meditations on First Philosophy I–IV & Replies to Fourth Objections (1641)',
    recallAnchor: 'Dream doubts bodies; Evil Demon doubts math; Cogito resists Demon; Circle asks how C&D proves God before God guarantees C&D.',
  },
  {
    id: 'pyrrhonian-skepticism-isostheneia',
    name: 'Pyrrhonian Skepticism: Modes, Isostheneia & Epochē',
    tier: 'Intermediate',
    subfield: 'Skepticism, Closure & Contextualism',
    definition:
      'An ancient therapeutic practice (Pyrrho, Aenesidemus, Agrippa, Sextus Empiricus) contrasting sharply with modern Cartesian skepticism: rather than doubting the external world or asserting nothing can be known, Pyrrhonism opposes every dogmatic thesis with an equally compelling counter-thesis (isostheneia) to induce suspension of judgment (epochē) and mental tranquility (ataraxia).',
    intuitiveAnalogy:
      'Like a painter (Apelles) failing to paint horse foam until, frustrated, he hurls his sponge at the canvas and creates the exact effect by accident—peace comes when we stop forcing dogmatic certainty.',
    mechanism:
      'Sextus Empiricus catalogs the Ten Modes of Aenesidemus (relativity across species, sense organs, circumstances, customs) and the Five Modes of Agrippa (disagreement, infinite regress, relativity, hypothesis, circularity). Unlike Academic Skeptics (Carneades/Arcesilaus, whom Sextus accuses of negative dogmatism for claiming "nothing can be apprehended"), the Pyrrhonist lives tranquilly by passive *appearances* (*phainomena*): bodily instincts, sensory impressions, local laws, and crafts, without asserting how things are *by nature*.',
    nuanceAndEdgeCases:
      'The famous *apraxia* ("inaction") objection charges that suspending all belief paralyzes life; Sextus replies that Pyrrhonists still follow *non-dogmatic appearances* (feeling cold, putting on a coat) without assenting to hidden metaphysical essences.',
    argueAndTeachPlaybook:
      'Draw a sharp triangle contrasting Dogmatists ("we know truth"), Academic Skeptics ("we know nothing is known"), and Pyrrhonians ("still inquiring—let’s weigh both sides to equipollence").',
    linkedConceptIds: ['agrippan-trilemma', 'descartes-method-cogito-circle', 'hinge-epistemology'],
    linkedSuiteIds: ['western-philosophy', 'philosophical-schools', 'indian-philosophy'],
    primarySource: 'Sextus Empiricus, Outlines of Pyrrhonism I.1–35, I.164–177',
    recallAnchor: 'Opposing accounts → Isostheneia (equipollence) → Epochē (suspension) → Ataraxia (tranquility); lives by appearances.',
  },
  {
    id: 'moorean-dogmatism-transmission',
    name: 'Mooreanism, Dogmatism & Warrant Transmission Failure',
    tier: 'Advanced',
    subfield: 'Skepticism, Closure & Contextualism',
    definition:
      'The three-way debate around G. E. Moore’s "Here is one hand" proof: James Pryor’s Perceptual Dogmatism defends immediate non-circular justification, Crispin Wright counters that warrant fails to transmit from visual appearance to ¬BIV, and Roger White formalizes a Bayesian refutation of Dogmatism.',
    intuitiveAnalogy:
      'Seeing a glowing thermometer gives you warrant to read "102°F" only if you aren’t already doubting whether the thermometer is unplugged—so pointing to "102°F" cannot prove the thermometer is plugged in.',
    mechanism:
      'In Moore’s Proof: (P1) Here is a hand; (P2) If here is a hand, there is an external world (or ¬BIV); (C) Therefore ¬BIV. Pryor’s Liberal/Dogmatist view says visual hand-experience immediately justifies P1, transmitting through P2 to C unless positive defeaters arise. Wright’s Conservative view identifies *warrant transmission failure*: visual experience only justifies "here is a hand" *given* independent antecedent entitlement to ¬BIV. Roger White (2006) shows via Bayes’ Theorem that since P(E | H) = P(E | BIV) = 1, observing hand-experience E cannot raise P(¬BIV), capping P(H | E) ≤ P(¬BIV).',
    nuanceAndEdgeCases:
      'Notice the critical distinction: Wright and Pryor BOTH affirm **Epistemic Closure**! What Wright denies is **Warrant Transmission**—you can know ¬BIV, just not *by running Moore’s perceptual argument*!',
    argueAndTeachPlaybook:
      'Always map the 2×2 matrix: Nozick denies Closure; Pryor keeps both Closure and Transmission; Wright keeps Closure while blocking Transmission on Moorean proofs.',
    linkedConceptIds: ['nozick-tracking-vs-safety', 'hinge-epistemology', 'bootstrapping-easy-knowledge', 'phenomenal-conservatism'],
    linkedSuiteIds: ['recent-philosophy', 'logic'],
    primarySource: 'G. E. Moore (1939); James Pryor (2000); Crispin Wright (2004); Roger White (2006)',
    recallAnchor: 'Pryor Dogmatism = immediate warrant; Wright = Closure holds, Transmission fails; White = Bayes blocks raising P(¬BIV).',
  },
  {
    id: 'hinge-epistemology',
    name: 'Hinge Epistemology (Wittgenstein & Pritchard)',
    tier: 'Advanced',
    subfield: 'Skepticism, Closure & Contextualism',
    definition:
      'Derived from Ludwig Wittgenstein’s On Certainty (1969) and developed by Crispin Wright, Annalisa Coliva, and Duncan Pritchard: our rational practices of doubting and justifying presuppose arational, non-epistemic "hinge" certainties exempt from truth-evaluable evidence.',
    intuitiveAnalogy:
      'Checking a ruler against every plank makes sense; asking "is this standard platinum meter bar actually a meter long?" breaks the game—because the bar defines measurement itself.',
    mechanism:
      'Wittgenstein argues G. E. Moore’s error was treating "I have two hands" or "the world didn’t begin five minutes ago" as ordinary empirical knowledge claims. Skeptical doubt presupposes a coherent system of background certainties ("if I doubt everything, I couldn’t even trust my words mean what they do"). Duncan Pritchard’s *Epistemic Angst* (2016) distinguishes the overarching *über-hinge commitment* ("I am not radically and fundamentally mistaken") from empirical beliefs: because hinge commitments are *not truth-apt epistemic beliefs* at all, Epistemic Closure isn’t violated when we lack evidential knowledge of ¬BIV!',
    nuanceAndEdgeCases:
      'Differentiate three hinge camps: *Non-Epistemic* (Moyal-Sharrock / Pritchard: hinges aren’t propositional beliefs acquired via reasons), *Entitlement* (Wright: non-evidential pragmatic/strategic trust), and *Epistemic* (Coliva: constitutive rationality mandates assuming hinges).',
    argueAndTeachPlaybook:
      'Use Wittgenstein’s dual rule: "The child learns by believing the adult; doubt comes *after* belief." Show how radical doubt is parasitic on a bedrock of unquestioned hinges.',
    linkedConceptIds: ['moorean-dogmatism-transmission', 'contextualism-vs-ssi', 'pyrrhonian-skepticism-isostheneia'],
    linkedSuiteIds: ['recent-philosophy', 'western-philosophy', 'phenomenology'],
    primarySource: 'Ludwig Wittgenstein, On Certainty (1969); Duncan Pritchard, Epistemic Angst (2016)',
    recallAnchor: 'Hinges are neither justified nor doubted—they are the fixed frame making evidential doubt possible.',
  },
  {
    id: 'virtue-responsibilism-vs-reliabilism',
    name: 'Virtue Responsibilism vs. Virtue Reliabilism',
    tier: 'Intermediate',
    subfield: 'Virtue & Knowledge-First Epistemology',
    definition:
      'The internal divide inside Virtue Epistemology between faculty-based Virtue Reliabilists (Sosa, Greco) and character-based Virtue Responsibilists (Zagzebski, Montmarquet, Baehr), alongside hybrid Anti-Luck Virtue Epistemology (Pritchard).',
    intuitiveAnalogy:
      'Like contrasting an athlete’s sharp reflexes and muscle memory (Reliabilism) with her sportsmanship, discipline, and willingness to review game film honestly (Responsibilism).',
    mechanism:
      'Sosa and Greco define epistemic virtues broadly as any stable, reliable cognitive faculty (vision, memory, deduction) whose operation explains true belief ("because of cognitive ability"), cleanly capturing immediate animal perception. Zagzebski and Baehr insist genuine *virtues* require motivational agency (love of truth) and cultivated character habits (intellectual courage, fair-mindedness, humility), illuminating inquiry, wisdom, and understanding—though struggling to explain unreflective perceptual knowledge (opening doors to hybrid/bi-level theories like Pritchard’s).',
    nuanceAndEdgeCases:
      'Watch Sosa’s subtle Fake Barn verdict in *A Virtue Epistemology* (2007): Sosa argues Henry actually *achieves* animal knowledge (apt perceptual belief of the real barn) and only lacks *reflective* knowledge (aptness about his competence fitting a deceptive county)—whereas Pritchard rejects animal knowledge here because Henry’s belief remains environmentally *unsafe*.',
    argueAndTeachPlaybook:
      'Test both theories on two edge cases: (1) a 4-year-old seeing a red ball (easy for Reliabilism, awkward for pure Responsibilism), and (2) an open-minded scientist testing her rival’s theory fairly (illuminated by Responsibilism).',
    linkedConceptIds: ['sosa-virtue-epistemology', 'epistemic-value-swamping', 'intellectual-humility-epistemic-vices'],
    linkedSuiteIds: ['ethics', 'cognitive-science', 'recent-philosophy'],
    primarySource: 'Ernest Sosa (2007); Linda Zagzebski, Virtues of the Mind (1996); Duncan Pritchard (2012)',
    recallAnchor: 'Reliabilism = reliable cognitive faculties (Sosa/Greco); Responsibilism = truth-motivated character traits (Zagzebski/Baehr).',
  },
  {
    id: 'epistemic-value-swamping',
    name: 'The Meno Value Problem, Swamping & Understanding',
    tier: 'Advanced',
    subfield: 'Virtue & Knowledge-First Epistemology',
    definition:
      'The normative inquiry (Plato’s Meno, Zagzebski, Kvanvig, Pritchard) asking why knowledge is more valuable than mere true opinion—and whether the Swamping Problem defeats pure reliabilism, shifting value to credit/aptness or holistic Understanding.',
    intuitiveAnalogy:
      'A master archer hitting bullseye deserves trophy-level praise (intrinsic achievement value), whereas an amateur helped by a lucky gust gets only the score—even though the arrow rests in the same ring.',
    mechanism:
      'Pritchard splits the Meno Problem into three tiers: Primary (knowledge > true belief), Secondary (knowledge > any subset like JTB or reliable true belief), and Tertiary (knowledge has *distinctive* non-instrumental value). If truth is the sole fundamental epistemic value (veritistic monism), reliability is merely instrumental—like a good espresso machine whose value is "swamped" once an identical good cup sits on the table. Virtue epistemologists (Sosa, Greco) avoid swamping by treating *cognitive achievement* (success *because* of ability) as finally valuable; Jonathan Kvanvig instead grants knowledge fails the tertiary problem and argues *Understanding* (grasping explanatory coherence, compatible with certain environmental luck) carries distinctive value.',
    nuanceAndEdgeCases:
      'Can you understand a phenomenon without knowing every proposition? Kvanvig and Elgin argue *understanding* is holistic and admits idealizations ("frictionless planes"), while Grimm and Pritchard debate whether understanding reduces to explanatory knowledge ("knowing why").',
    argueAndTeachPlaybook:
      'Present Zagzebski’s Espresso Machine analogy first—every student immediately grasps why instrumental reliability gets swamped by actual truth—then introduce Sosa’s archer achievement to break the deadlock.',
    linkedConceptIds: ['plato-meno-theaetetus', 'sosa-virtue-epistemology', 'virtue-responsibilism-vs-reliabilism', 'process-reliabilism'],
    linkedSuiteIds: ['axiology', 'ethics', 'philosophy-of-science'],
    primarySource: 'Linda Zagzebski (2003); Jonathan Kvanvig, The Value of Knowledge and the Pursuit of Understanding (2003); Duncan Pritchard (2010)',
    recallAnchor: 'Truth swamps instrumental reliability (Espresso Machine); Achievement/Aptness & Holistic Understanding survive swamping.',
  },
  {
    id: 'knowledge-norms-assertion-action',
    name: 'Knowledge Norms of Assertion & Practical Action',
    tier: 'Advanced',
    subfield: 'Virtue & Knowledge-First Epistemology',
    definition:
      'The thesis (Timothy Williamson, John Hawthorne, Jason Stanley) that knowledge serves as the constitutive normative floor governing both flat-out linguistic assertion (KNA: assert p only if you know p) and rational practical reasoning (KNP: rely on p as a premise only if you know p).',
    intuitiveAnalogy:
      'Saying "the bridge is safe" without knowing it—even if your lucky guess turns out true—is like firing an arrow blindfolded in a crowd and getting lucky: it breaks the rules of the practice.',
    mechanism:
      'Williamson defends KNA via three diagnostics: (1) conversational challenges ("How do you know?"), (2) lottery assertions ("Your ticket lost!" feels illicit despite 99.999% justification because you don’t *know* it), and (3) Moore-paradoxical assertions ("It’s raining, though I don’t know it’s raining"). Paired with KNP (Hawthorne & Stanley), high stakes require acting only on known premises—sparking Pragmatic Encroachment, while also raising Kripke’s Dogmatism Paradox ("If I know p, should I ignore future counterevidence?").',
    nuanceAndEdgeCases:
      'Rival norms challenge KNA: *Truth Norm* (Weiner), *Justification/Reasonable-to-Believe Norm* (Lackey, Douven—citing "selfless assertions" where a creationist biology teacher knows evolution isn’t believed by her personally yet asserts evolutionary facts responsibly!), and *Expressivist/Action-Relative Norms*.',
    argueAndTeachPlaybook:
      'Pit Williamson’s Lottery Assertion puzzle ("Your ticket lost!") directly against Jennifer Lackey’s "Selfless Assertion" counterexample to show both the power and limits of KNA.',
    linkedConceptIds: ['williamson-knowledge-first', 'contextualism-vs-ssi', 'lottery-and-preface-paradoxes'],
    linkedSuiteIds: ['philosophy-of-ai', 'ethics', 'recent-philosophy'],
    primarySource: 'Timothy Williamson, "Knowing and Asserting" (1996) & Knowledge and Its Limits (2000, Ch. 11); Jennifer Lackey (2007)',
    recallAnchor: 'KNA explains Moore’s Paradox & Lottery assertions; challenged by Lackey’s Selfless Assertions.',
  },
  {
    id: 'knowledge-how-vs-that',
    name: 'Knowledge-How vs. Knowledge-That (Ryle vs. Intellectualism)',
    tier: 'Intermediate',
    subfield: 'Virtue & Knowledge-First Epistemology',
    definition:
      'The dispute over whether practical know-how (knowing how to swim or play chess) is an irreducible non-propositional ability/disposition (Gilbert Ryle’s Anti-Intellectualism) or a specialized species of propositional knowledge-that (Stanley & Williamson’s Intellectualism).',
    intuitiveAnalogy:
      'A virtuoso pianist whose hands are later injured still knows *how* to play the piece even though she can no longer perform it—challenging any crude equation of know-how with physical ability.',
    mechanism:
      'Ryle (1949) attacked the "intellectualist legend" via a regress argument: if performing an intelligent act X required first silently contemplating a propositional rule "to do X, do Y", then contemplating that rule intelligently would require contemplating a meta-rule, ad infinitum. Stanley & Williamson (2001) bypass the regress by distinguishing tacit/non-reflective propositional knowledge: "S knows how to φ" means S knows *that* w is a way for S to φ, entertained under a *practical mode of presentation* (mirroring how "I know that *that* person is hungry" uses a first-person indexical mode of presentation).',
    nuanceAndEdgeCases:
      'Notice Stanley & Williamson’s devastating linguistic evidence: embedded questions like "Hannah knows *who* won", "*where* to go", and "*how* to ride" share uniform syntactic/semantic structure across languages, plus counterexamples where an injured ski instructor still knows how to jump without retaining physical ability.',
    argueAndTeachPlaybook:
      'Run the injured ski-instructor thought experiment and Ryle’s regress side by side: ask how an intellectualist stops the regress without collapsing into brute habit.',
    linkedConceptIds: ['williamson-knowledge-first', 'virtue-responsibilism-vs-reliabilism', 'memory-epistemology'],
    linkedSuiteIds: ['cognitive-science', 'philosophy-of-mind', 'philosophy-of-ai'],
    primarySource: 'Gilbert Ryle, The Concept of Mind (1949, Ch. 2); Jason Stanley & Timothy Williamson, "Knowing How" (Journal of Philosophy, 2001)',
    recallAnchor: 'Ryle = Anti-Intellectualist ability/regress; Stanley & Williamson = Propositional knowledge under a practical mode of presentation.',
  },
  {
    id: 'intellectual-humility-epistemic-vices',
    name: 'Intellectual Humility & Vice Epistemology (Cassam)',
    tier: 'Intermediate',
    subfield: 'Virtue & Knowledge-First Epistemology',
    definition:
      'Vice Epistemology (Quassim Cassam) analyzes epistemic defects—such as arrogance, closed-mindedness, dogmatism, and epistemic insouciance—that systematically obstruct knowledge; Intellectual Humility analyzes the positive trait of owning cognitive limitations and calibrating confidence.',
    intuitiveAnalogy:
      'Epistemic insouciance is the political pundit tossing out claims without caring whether they’re true; stealthy arrogance is a driver convinced he’s above average precisely because his arrogance blinds him to his errors.',
    mechanism:
      'Cassam (*Vices of the Mind*, 2019) champions *Obstructivism*: epistemic vices are character traits, attitudes, or thinking styles that systematically get in the way of acquiring, retaining, or transmitting knowledge (distinct from sub-personal biases because we bear evaluative/revision responsibility for vices). Many vices are *stealthy* (blindness to one’s own arrogance resists easy correction). Meanwhile, Dennis Whitcomb, Heather Battaly, Jason Baehr, and Daniel Howard-Snyder analyze Intellectual Humility as *limitations-owning*: attentive awareness of, and proper emotional/intellectual response to, one’s cognitive blind spots without self-deprecation.',
    nuanceAndEdgeCases:
      'Note the distinction between *epistemic insouciance* (casual indifference to evidence, close to Frankfurtian bullshit) and *epistemic arrogance* (overestimating one’s epistemic authority). Intellectual humility is also distinct from spineless *servility* or excessive *self-doubt*.',
    argueAndTeachPlaybook:
      'Map Intellectual Humility as an Aristotelian golden mean between Epistemic Arrogance (excessive confidence/dismissal of limitations) and Epistemic Servility (deficient self-trust).',
    linkedConceptIds: ['virtue-responsibilism-vs-reliabilism', 'peer-disagreement', 'echo-chambers-vs-bubbles'],
    linkedSuiteIds: ['ethics', 'social-philosophy', 'cognitive-science'],
    primarySource: 'Quassim Cassam, Vices of the Mind (2019); Dennis Whitcomb et al., "Intellectual Humility: Owning Our Limitations" (PPR, 2017)',
    recallAnchor: 'Cassam Vice = obstructs knowledge (often stealthy); Humility = owning limitations between arrogance & servility.',
  },
  {
    id: 'epistemic-akrasia-hoe',
    name: 'Epistemic Akrasia & Higher-Order Evidence',
    tier: 'Expert',
    subfield: 'Perception, A Priori & Epistemic Norms',
    definition:
      'The crisis triggered by Higher-Order Evidence (evidence about one’s own cognitive reliability, e.g., hypoxia, bias, or peer disagreement): rational responsiveness to higher-order doubt clashes with first-order evidential support, seeming to demand or forbid Epistemic Akrasia.',
    intuitiveAnalogy:
      'A pilot executes spotless fuel math on paper, then notices her hypoxia alarm flashing—her math on the page still entails "enough fuel", yet evidence *about* her foggy brain commands her not to trust her own calculation.',
    mechanism:
      'Suppose E objectively entails H, and S cleanly infers H. Then S receives misleading higher-order evidence HOE ("You ingested a truth-distorting logic drug that induces mistakes 50% of the time"). *Level-Bridging / Enkrasia* (Christensen, Horowitz) insists S must drop confidence in H to avoid Epistemic Akrasia ("H is true, though my evidence doesn’t justify believing H"). *Level-Splitting* (Lasonen-Aarnio, Coates, Weatherson) argues E genuinely supports H regardless of HOE, or distinguishes *first-order evidential fit* from *second-order dispositional reasonableness*.',
    nuanceAndEdgeCases:
      'Sophie Horowitz’s *Epistemic Akrasia* (2014) sharpens the trap by showing akratic agents accept patently irrational betting asymmetries ("if p, I’ll bet, even while believing it’s irrational to believe p"). Yet Lasonen-Aarnio objects that *always* deferring to misleading higher-order evidence lets external misinformation defeat genuine deductive knowledge!',
    argueAndTeachPlaybook:
      'Walk through Christensen’s Hypoxic Pilot case step by step: ask whether the pilot violates Bayes’ theorem if she lowers confidence in an actual tautology/math entailment.',
    linkedConceptIds: ['peer-disagreement', 'evidentialism-accessibilism', 'bayesian-probabilism-dutch-book', 'pollock-defeasibility'],
    linkedSuiteIds: ['cognitive-science', 'logic', 'recent-philosophy'],
    primarySource: 'David Christensen, "Higher-Order Evidence" (2010); Sophie Horowitz, "Epistemic Akrasia" (Noûs, 2014); Maria Lasonen-Aarnio (2014)',
    recallAnchor: 'HOE pits First-Order Evidential Fit (E ⊢ H) against Enkrasia (no believing p while judging p unwarranted).',
  },
  {
    id: 'bayesian-probabilism-dutch-book',
    name: 'Bayesian Probabilism, Conditionalization & Dutch Books',
    tier: 'Expert',
    subfield: 'Formal & Bayesian Epistemology',
    definition:
      'The formal epistemological framework modeling rational degrees of belief (credences) via Kolmogorov probability axioms (Probabilism) and updating over time via Bayes’ Rule (Conditionalization), justified pragmatically by Synchronic and Diachronic Dutch Book Theorems.',
    intuitiveAnalogy:
      'Credences act like fair betting prices on a slate of outcomes; if your prices fail to add up to $1 across mutually exclusive, exhaustive possibilities, an arbitrageur can buy and sell tickets to drain your wallet guaranteed.',
    mechanism:
      'Ramsey (1926) and de Finetti (1937) proved that an agent’s synchronic betting quotients avoid guaranteed net loss (Dutch Book) iff they obey Non-Negativity (P(A) ≥ 0), Normalization (P(⊤) = 1), and Finite Additivity (P(A ∨ B) = P(A) + P(B) for incompatible A, B). David Lewis (1999, reporting Paul Teller) proved the Diachronic Dutch Book: if an agent commits in advance to any updating rule other than Strict Conditionalization (P_new(H) = P_old(H | E) upon learning E with certainty), a bookie can execute sequential bets across t0 and t1 guaranteeing sure loss. Jeffrey Conditionalization generalizes updating when sensory evidence leaves E uncertain.',
    nuanceAndEdgeCases:
      'Remember the crucial distinction: Dutch Book theorems prove *internal structural coherence*, NOT factual truth or infallibility! Also note logical omniscience idealization: demanding P(T) = 1 for all complex logical tautologies expects superhuman deductive capacity.',
    argueAndTeachPlaybook:
      'Give a concrete 2-line numerical Dutch Book (e.g., P(Rain) = 0.6 and P(¬Rain) = 0.6): let students calculate the guaranteed loss on $1 bets both ways, making Kolmogorov additivity instantly tangible.',
    linkedConceptIds: ['accuracy-first-brier', 'principal-and-reflection-principles', 'old-evidence-and-grue', 'lottery-and-preface-paradoxes'],
    linkedSuiteIds: ['logic', 'philosophy-of-science', 'emerging-philosophy'],
    primarySource: 'Frank P. Ramsey (1926); Bruno de Finetti (1937); Paul Teller / David Lewis (1999)',
    recallAnchor: 'Synchronic Dutch Book → Kolmogorov Axioms; Diachronic Dutch Book → Bayesian Conditionalization.',
  },
  {
    id: 'accuracy-first-brier',
    name: 'Accuracy-First Epistemology & The Brier Score',
    tier: 'Expert',
    subfield: 'Formal & Bayesian Epistemology',
    definition:
      'James Joyce’s non-pragmatic replacement for Dutch Book arguments: treats closeness to truth (epistemic accuracy) measured by strictly proper scoring rules such as the Brier Score as the fundamental norm, proving incoherent credences are strictly accuracy-dominated.',
    intuitiveAnalogy:
      'Measuring an archer’s arrow distance from the bullseye across every possible wind scenario rather than tracking money lost to gamblers—any off-axiom credence sits strictly farther from truth in *all* possible worlds than a coherent neighbor.',
    mechanism:
      'Let indicator v(A) = 1 if A is true and 0 if false. Under the Brier Score (quadratic penalty (v(A) − c(A))^2), Joyce (1998) proves that if credence function c violates Kolmogorov axioms, there exists a coherent probabilistic credence function `c*` whose total inaccuracy is *strictly lower* than c’s in EVERY possible truth-assignment! Richard Pettigrew generalizes this accuracy-dominance framework to Conditionalization, the Principal Principle, and Peer Disagreement.',
    nuanceAndEdgeCases:
      'Vital constraint: the scoring rule MUST be *strictly proper* (meaning expected inaccuracy relative to credence p is uniquely minimized at p itself). Improper scoring rules like absolute linear error |v − c| incentivize dishonest extreme hedging (reporting 0 or 1 rather than 0.6)!',
    argueAndTeachPlaybook:
      'Contrast Dutch Books ("pragmatic liability to clever bookies") with Joyce ("purely alethic dominance"): explain why epistemologists prefer truth-distance over gambling metaphors.',
    linkedConceptIds: ['bayesian-probabilism-dutch-book', 'principal-and-reflection-principles', 'epistemic-value-swamping'],
    linkedSuiteIds: ['logic', 'axiology', 'philosophy-of-science'],
    primarySource: 'James M. Joyce, "A Nonpragmatic Vindication of Probabilism" (1998); Richard Pettigrew, Accuracy and the Laws of Credence (2016)',
    recallAnchor: 'Strictly proper Brier Score proves non-probabilistic credences are strictly farther from truth in every world.',
  },
  {
    id: 'principal-and-reflection-principles',
    name: 'Lewis’s Principal Principle & van Fraassen’s Reflection',
    tier: 'Expert',
    subfield: 'Formal & Bayesian Epistemology',
    definition:
      'Two fundamental Bayesian deference principles: David Lewis’s Principal Principle aligns subjective credence with known objective physical chance, while Bas van Fraassen’s Reflection Principle aligns present credence with anticipated future credence.',
    intuitiveAnalogy:
      'Deference across two axes: Principal Principle says "defer to the universe’s objective dice odds"; Reflection says "trust your wiser future self who will have looked at the data—unless you know your future self will be drunk!"',
    mechanism:
      'Principal Principle: Cr_0(A | ch_t(A) = x ∧ E) = x whenever E contains no *inadmissible* information (like crystal balls peeking past t). Reflection Principle (1984): Cr_t0(A | Cr_t1(A) = r) = r, similarly defended via a diachronic Dutch Book. However, Reflection fails systematically when you expect irrationality (Ulysses expecting intoxication at t1), memory loss, or non-conditionalized self-locating shifts (Sleeping Beauty!).',
    nuanceAndEdgeCases:
      'Notice Lewis’s "Big Bad Bug": in Humean Best-System theories of chance, global laws/chances partly supervene on future outcomes, making the chance proposition itself partially *inadmissible*—forcing Lewis (1994) to tweak the Principal Principle into the *New Principle* using conditional chance given total history.',
    argueAndTeachPlaybook:
      'Contrast when each principle breaks: Principal Principle breaks only under inadmissible time-travel/prophecy foreknowledge; Reflection breaks whenever future updating isn’t pure Bayesian learning (amnesia, bias, intoxication).',
    linkedConceptIds: ['bayesian-probabilism-dutch-book', 'sleeping-beauty-problem', 'epistemic-akrasia-hoe'],
    linkedSuiteIds: ['metaphysics', 'philosophy-of-science', 'logic'],
    primarySource: 'David Lewis, "A Subjectivist’s Guide to Objective Chance" (1980) & (1994); Bas van Fraassen, "Belief and the Will" (1984)',
    recallAnchor: 'Principal Principle = defer to objective chance (bar inadmissible foreknowledge); Reflection = defer to rational future self.',
  },
  {
    id: 'old-evidence-and-grue',
    name: 'Glymour’s Problem of Old Evidence & Goodman’s Grue',
    tier: 'Expert',
    subfield: 'Formal & Bayesian Epistemology',
    definition:
      'Two decisive puzzles for naive confirmation theories: Clark Glymour’s Problem of Old Evidence shows standard Bayes cannot update on facts already assigned credence 1, while Nelson Goodman’s "Grue" exposes syntactic underdetermination of induction.',
    intuitiveAnalogy:
      'Old Evidence: noticing an already-solved clue (Mercury’s orbit) suddenly fits a brand-new suspect (General Relativity) even though you already knew the clue at 100%; Grue: past green emeralds confirm both "all emeralds are green" and "all emeralds are grue" equally.',
    mechanism:
      'In Glymour (1980), if prior P(E) = 1 (Einstein already knew Mercury’s perihelion anomaly before 1915), then P(H | E) = P(H)·P(E|H)/P(E) = P(H)—yielding zero confirmation boost! Solutions invoke Garber/Jeffrey "learning logical entailment" (updating on discovering H ⊢ E) or counterfactual priors where P_counterfactual(E) < 1. Meanwhile, Goodman (1955) defines *grue* = examined before year T and green, OR not examined before T and blue: every green emerald seen before T matches both "green" and "grue", forcing epistemology to privilege *entrenched* natural-kind predicates over syntactically cooked predicates.',
    nuanceAndEdgeCases:
      'Watch the frequent Grue trap: "grue" does NOT mean an emerald literally changes color at time T! A permanently green emerald changes from grue to bleen, while a grue object inspected after T simply IS blue.',
    argueAndTeachPlaybook:
      'Pair Hume and Goodman: Hume showed we cannot prove nature stays uniform; Goodman showed even *assuming* uniformity, we face infinitely many mutually incompatible rules projecting "green" vs. "grue"!',
    linkedConceptIds: ['hume-fork-induction-custom', 'bayesian-probabilism-dutch-book', 'apriori-intuition-and-rationalism'],
    linkedSuiteIds: ['philosophy-of-science', 'logic', 'metaphysics'],
    primarySource: 'Clark Glymour, Theory and Evidence (1980, Ch. 3); Nelson Goodman, Fact, Fiction, and Forecast (1955, Ch. 3)',
    recallAnchor: 'Old Evidence: P(E)=1 blocks Bayesian boost until counterfactual/entailment update; Grue: identical past data supports incompatible projections.',
  },
  {
    id: 'sleeping-beauty-problem',
    name: 'The Sleeping Beauty Problem (Self-Locating Credence)',
    tier: 'Expert',
    subfield: 'Formal & Bayesian Epistemology',
    definition:
      'Elga’s (2000) puzzle of centered-world epistemology and memory erasure: upon waking indistinguishably in a fair-coin experiment with 1 Heads awakening (Monday) vs. 2 Tails awakenings (Monday & Tuesday), should Beauty assign P(Heads) = 1/3 (Thirder) or 1/2 (Halfer)?',
    intuitiveAnalogy:
      'Like stepping into a raffle where Heads puts 1 ticket with your name in Monday’s box while Tails puts 2 tickets in (Monday and Tuesday)—being woken up feels like drawing a random waking ticket, yet no physical coin bias changed.',
    mechanism:
      'Adam Elga (2000) argues that upon waking, Beauty’s three indistinguishable centered possibilities—(Heads, Monday), (Tails, Monday), (Tails, Tuesday)—must carry equal credence (1/3 each): symmetry over Tails days forces P(T&Mon) = P(T&Tue), while conditionalizing on "Today is Monday" leaves a fair coin so P(H&Mon) = P(T&Mon), yielding P(Heads) = 1/3. David Lewis (2001) counters as a *Halfer*: before sleeping, Beauty knew for sure she would wake up at least once; gaining zero non-self-locating evidence about the coin leaves P(Heads) = 1/2 (meaning P(T&Mon) = P(T&Tue) = 1/4, and learning "Today is Monday" raises Heads to 2/3!).',
    nuanceAndEdgeCases:
      'Notice the Double-Halfer variant (Nick Bostrom / Cian Dorr) vs. Lewis’s Halfer: Lewis violates Reflection (before sleep P=1/2, during awakening P=1/2, wait—in Elga P goes from 1/2 to 1/3, violating van Fraassen’s Reflection Principle whenever amnesia deletes temporal orientation!).',
    argueAndTeachPlaybook:
      'Ask students: "If we repeated this experiment 1,000 times and paid $1 each time you guess right upon waking, should you bet Tails or flip a coin?"—immediately revealing why Thirders dominate long-run waking frequency while Halfers defend coin-toss prior invariance.',
    linkedConceptIds: ['principal-and-reflection-principles', 'bayesian-probabilism-dutch-book', 'memory-epistemology'],
    linkedSuiteIds: ['logic', 'emerging-philosophy', 'philosophy-of-science'],
    primarySource: 'Adam Elga, "Self-Locating Belief and the Sleeping Beauty Problem" (Analysis, 2000); David Lewis, "Sleeping Beauty: Reply to Elga" (Analysis, 2001)',
    recallAnchor: 'Elga Thirder = 1/3 over 3 centered states {(H,Mon),(T,Mon),(T,Tue)}; Lewis Halfer = 1/2 unchanged by non-news.',
  },
  {
    id: 'lottery-and-preface-paradoxes',
    name: 'The Lottery Paradox, Preface Paradox & Lockean Thesis',
    tier: 'Advanced',
    subfield: 'Formal & Bayesian Epistemology',
    definition:
      'Two formal paradoxes (Henry Kyburg 1961; David Makinson 1965) showing that the Lockean threshold rule ("rationally believe p iff credence(p) ≥ t for threshold t < 1") collides fatally with deductive consistency and Conjunction Closure.',
    intuitiveAnalogy:
      'In a careful 500-page history book, an author reasonably stands behind every single sentence in Chapters 1–20, yet modestly writes in the Preface: "I am certain errors remain somewhere inside."',
    mechanism:
      'In Kyburg’s fair 1,000,000-ticket Lottery, each proposition "Ticket i loses" has probability 0.999999 ≥ t; Lockeanism licenses believing each individual ticket loses, while Conjunction Closure yields the known contradiction that *no* ticket wins! In Makinson’s Preface Paradox, unlike the Lottery, the author doesn’t even share symmetric statistical ignorance: each historical claim rests on solid archival evidence, yet inductive pessimism about human fallibility guarantees at least one claim in the whole book is false. Epistemologists respond by abandoning Multi-Premise Closure (Kyburg, Foley), rejecting the Lockean threshold for flat-out belief/knowledge (Williamson, Hawthorne, Nelkin), or embracing dual Bayesian/binary norms.',
    nuanceAndEdgeCases:
      'Note the critical structural difference: in the Lottery Paradox, it’s *statistically abnormal* to accept any single ticket loses as outright *knowledge* (as Williamson’s KNA highlights), whereas in the Preface Paradox, historians *do* seem to know many individual claims in their book despite knowing the whole conjunction contains some unknown error!',
    argueAndTeachPlaybook:
      'Contrast Lottery vs. Preface cleanly: Lottery attacks *statistical* high-probability thresholds; Preface attacks *non-statistical* inductive fallibilism even over well-evidenced historical assertions.',
    linkedConceptIds: ['knowledge-norms-assertion-action', 'bayesian-probabilism-dutch-book', 'nozick-tracking-vs-safety'],
    linkedSuiteIds: ['logic', 'recent-philosophy'],
    primarySource: 'Henry Kyburg, Probability and the Logic of Rational Belief (1961); David Makinson, "The Paradox of the Preface" (Analysis, 1965)',
    recallAnchor: 'Lockean threshold (<1) + Conjunction Closure = Lottery & Preface contradictions; forces dropping Closure or Lockeanism.',
  },
  {
    id: 'peer-disagreement',
    name: 'Peer Disagreement: Conciliationism vs. Steadfastness',
    tier: 'Advanced',
    subfield: 'Social Epistemology, Testimony & Disagreement',
    definition:
      'The epistemic dispute over how rational agents should revise beliefs upon discovering that a recognized "epistemic peer" (roughly equal in evidence, time, and cognitive competence) holds a conflicting view on p.',
    intuitiveAnalogy:
      'Two equally skilled calculators independently split a restaurant check and get $43 vs. $45—before re-adding, neither can dismiss the other by saying "my calculation feels right to me!"',
    mechanism:
      'Conciliationists (Elga, Christensen, Feldman) invoke the *Independence Principle*: in weighing a peer’s disagreement, you must evaluate your peer’s track record *independently* of your disputed reasoning on p itself, forcing credence splitting (Equal Weight View). Steadfast theorists (Thomas Kelly, Peter van Inwagen, Ralph Wedgewood) counter via the *Total Evidence View* (Kelly 2010): first-order evidence E matters alongside the psychological fact of disagreement—if E objectively supports p and you reasoned well while your peer made a subtle slip, remaining confident (or giving asymmetric weight) can be uniquely justified. Steadfastness also avoids Conciliationism’s famous *Self-Defeat* puzzle: experts disagree about Conciliationism itself!',
    nuanceAndEdgeCases:
      'Ask what happens to "Epistemic Uniqueness" (Feldman: a single body of evidence justifies at most one rational doxastic attitude): *Permissivism* (Kelly, Schoenfield) denies Uniqueness, arguing peers with identical evidence can legitimately endorse differing epistemic weights (e.g., risk-aversion vs. truth-seeking) without either being irrational.',
    argueAndTeachPlaybook:
      'Spring the Self-Defeat trap in seminar: "Wait—serious epistemologists disagree over whether Conciliationism is true! So if Conciliationism is true, must Conciliationists suspend judgment on Conciliationism?"',
    linkedConceptIds: ['epistemic-akrasia-hoe', 'intellectual-humility-epistemic-vices', 'testimonial-reductionism-antireductionism'],
    linkedSuiteIds: ['social-philosophy', 'ethics', 'logic'],
    primarySource: 'Adam Elga (2007); David Christensen (2007); Thomas Kelly, "Peer Disagreement and Higher-Order Evidence" (2010)',
    recallAnchor: 'Independence Principle → Conciliationism (split difference); Total Evidence / Permissivism → Steadfastness.',
  },
  {
    id: 'testimonial-reductionism-antireductionism',
    name: 'Testimonial Reductionism vs. Anti-Reductionism',
    tier: 'Intermediate',
    subfield: 'Social Epistemology, Testimony & Disagreement',
    definition:
      'The debate over whether knowing via another person’s word (testimony) requires positive independent inductive evidence of speaker reliability (Humean Reductionism) or carries basic non-inferential default justification absent defeaters (Reidian Anti-Reductionism).',
    intuitiveAnalogy:
      'Reductionism treats every stranger’s statement like an unverified secondhand check requiring background credit verification; Anti-Reductionism treats sincere human speech like a standard passport valid at default unless a red flag appears.',
    mechanism:
      'Global Reductionism (often attributed to David Hume in Enquiry X) argues testimonial trust reduces to perception, memory, and personal induction ("I verified past witnesses were accurate"). C. A. J. Coady (1992) delivers a devastating critique: no individual human has ever personally verified more than a tiny sliver of the historical, geographical, and scientific reports they rely on—and the very test ("checking past accuracy") uses shared linguistic meanings learned *from* testimony! Thomas Reid (1764) champions Non-Reductionism via dual innate principles of *Veracity* (inclination to speak truth) and *Credulity* (inclination to trust absent defeaters).',
    nuanceAndEdgeCases:
      'Note contemporary *Local Reductionism* (Elizabeth Fricker) and *Dualism/Interpersonal Views* (Jennifer Lackey, *Learning from Words* 2008): Lackey critiques pure non-reductionism as inviting gullibility and introduces cases ("Creationist Teacher") showing listeners don’t merely *inherit* a speaker’s justification—testimony works as a distinct dual-responsibility transmission.',
    argueAndTeachPlaybook:
      'Cite Coady’s "Have you ever personally verified where Tokyo is or what your blood type is?" to demonstrate immediately why Global Reductionism collapses into massive skepticism.',
    linkedConceptIds: ['nyaya-mimamsa-pramanya', 'dotson-testimonial-silencing', 'peer-disagreement', 'epistemic-paternalism'],
    linkedSuiteIds: ['social-philosophy', 'indian-philosophy', 'political-philosophy'],
    primarySource: 'David Hume (1748, Sec. X); Thomas Reid (1764, VI.xxiv); C. A. J. Coady, Testimony (1992); Jennifer Lackey (2008)',
    recallAnchor: 'Hume Reductionism = inductive track record; Reid/Coady Anti-Reductionism = default Credulity + defeaters.',
  },
  {
    id: 'dotson-testimonial-silencing',
    name: 'Dotson’s Testimonial Quieting & Smothering (Epistemic Violence)',
    tier: 'Advanced',
    subfield: 'Social Epistemology, Testimony & Disagreement',
    definition:
      'Kristie Dotson’s extension of Fricker’s testimonial injustice identifying two distinct mechanisms of *epistemic violence* in communicative exchanges: *testimonial quieting* (prejudicial refusal to recognize a speaker as a knower) and *testimonial smothering* (coerced self-truncation).',
    intuitiveAnalogy:
      'Quieting is speaking loudly into a disconnected microphone because the sound engineer assumes you have nothing credible to say; Smothering is choosing not to speak at all when you realize the listener will dangerously twist your words.',
    mechanism:
      'Drawing on Jennifer Hornsby’s "reciprocity" requirement for speech acts, Dotson (2011) argues successful testimony demands an audience willing and able to understand the speaker’s words as intended. In *testimonial quieting* (illustrated via Patricia Hill Collins’s analysis of "controlling images" against Black women), systemic stereotypes prevent the audience from treating the speaker as an epistemic authority—stopping uptake cold. In *testimonial smothering*, the speaker herself edits, truncates, or withholds unsafe/complex testimony (e.g., Cassandra Byers Harvin’s workplace interaction or Kimberlé Crenshaw’s account of domestic abuse testimony inside marginalized communities) because the audience exhibits *testimonial incompetence* and shared misunderstanding carries severe real-world harm.',
    nuanceAndEdgeCases:
      'Distinguish Dotson’s *contributory injustice* (2012, willful hermeneutical ignorance where privileged listeners refuse to use *already existing* marginalized interpretive concepts!) from Fricker’s *hermeneutical injustice* (where concepts don’t yet exist collectively).',
    argueAndTeachPlaybook:
      'Teach the triad cleanly: Fricker’s *Hermeneutical* (missing collective concept), Dotson’s *Quieting* (listener denies knower status), Dotson’s *Smothering* (speaker self-truncates facing incompetent audience).',
    linkedConceptIds: ['testimonial-reductionism-antireductionism', 'standpoint-epistemology', 'echo-chambers-vs-bubbles'],
    linkedSuiteIds: ['social-philosophy', 'political-philosophy', 'ethics'],
    primarySource: 'Kristie Dotson, "Tracking Epistemic Violence, Tracking Practices of Silencing" (Hypatia, 2011) & "A Cautionary Tale" (2012)',
    recallAnchor: 'Quieting = audience denies knower status; Smothering = coerced self-censorship facing incompetent/unsafe audience.',
  },
  {
    id: 'echo-chambers-vs-bubbles',
    name: 'Echo Chambers vs. Epistemic Bubbles (C. Thi Nguyen)',
    tier: 'Intermediate',
    subfield: 'Social Epistemology, Testimony & Disagreement',
    definition:
      'C. Thi Nguyen’s sharp structural taxonomy distinguishing *epistemic bubbles* (passive omission of outside voices) from *echo chambers* (active social structures that preemptively discredit outsiders so counterevidence reinforces insider dogma).',
    intuitiveAnalogy:
      'An epistemic bubble is wearing noise-canceling headphones in a library—tapping your shoulder pops it easily; an echo chamber is a cult trained to believe anyone tapping your shoulder is a paid saboteur.',
    mechanism:
      'In an *epistemic bubble*, members simply lack exposure to contrary sources due to algorithmic feeds, self-sorting, or selective coverage; crucially, bubbles don’t generate hostile distrust toward outsiders, so introducing missing evidence easily bursts them. By contrast, an *echo chamber* operates through a *disagreement-reinforcement mechanism*: leaders inoculate members in advance ("mainstream experts will attack us precisely because they’re corrupt"), creating vast asymmetry in credibility. When well-meaning debaters present outside counterevidence, the echo chamber treats the very contradiction as predicted proof of external malice.',
    nuanceAndEdgeCases:
      'Note Nguyen’s unsettling moral conclusion: echo-chamber members aren’t necessarily gullible fools violating rationality—given their corrupted *preemptive trust structure* (often inherited socially from childhood), updating inside the chamber can mimic local Bayesian rationality! Breaking echo chambers therefore requires rebuilding social trust (like Derek Black’s Shabbat dinners), not just "more facts".',
    argueAndTeachPlaybook:
      'Ask students why fact-checking podcasts rarely de-radicalize conspiracy adherents while easily correcting innocent misinformation: map the two answers onto Echo Chamber vs. Bubble.',
    linkedConceptIds: ['testimonial-reductionism-antireductionism', 'peer-disagreement', 'epistemic-paternalism', 'intellectual-humility-epistemic-vices'],
    linkedSuiteIds: ['social-philosophy', 'political-philosophy', 'ai-ethics'],
    primarySource: 'C. Thi Nguyen, "Echo Chambers and Epistemic Bubbles" (Episteme, 2020)',
    recallAnchor: 'Bubble = passive omission (popped by missing facts); Echo Chamber = active preemptive discrediting (immune to outside facts).',
  },
  {
    id: 'epistemic-paternalism',
    name: 'Epistemic Paternalism & Informational Autonomy',
    tier: 'Advanced',
    subfield: 'Social Epistemology, Testimony & Disagreement',
    definition:
      'Interfering with an inquirer’s access to evidence or inquiry procedures without consulting them (e.g., exclusionary courtroom evidence rules, content curation, medical nondisclosure), specifically aimed at improving their epistemic accuracy or truth-tracking.',
    intuitiveAnalogy:
      'A judge blocking a jury from hearing a defendant’s irrelevant prior criminal record—deliberately hiding real facts so jurors don’t succumb to cognitive bias and reach a false verdict.',
    mechanism:
      'Alvin Goldman (1991) introduced the concept via courtroom Federal Rules of Evidence: because human listeners predictably overweight vivid prejudicial cues, concealing certain evidence improves aggregate verdict accuracy. Kristoffer Ahlstrom-Vij (2013) proposes strict justification conditions: epistemic paternalism is permissible only when the interference (1) improves epistemic accuracy without consent, (2) overcomes robust cognitive biases where non-paternalistic debiasing fails, and (3) aligns with the subject’s own ultimate epistemic ends.',
    nuanceAndEdgeCases:
      'Paternalism clashes sharply with J. S. Mill’s anti-paternalist *marketplace of ideas* and Kantian *epistemic autonomy* (thinking for oneself)—and note *epistemic* paternalism differs from *moral* paternalism (aiming at happiness/health) and tyrannical *censorship* (which aims to suppress truth rather than enhance the agent’s truth-getting).',
    argueAndTeachPlaybook:
      'Test students with a concrete dilemma: should a blind peer-review editor strip famous authors’ names from manuscripts? Yes—that’s benign epistemic paternalism shielding referees from prestige bias!',
    linkedConceptIds: ['echo-chambers-vs-bubbles', 'testimonial-reductionism-antireductionism', 'process-reliabilism'],
    linkedSuiteIds: ['ethics', 'political-philosophy', 'ai-ethics', 'applied-philosophy'],
    primarySource: 'Alvin Goldman, "Epistemic Paternalism: Communication Control in Law and Society" (1991); Kristoffer Ahlstrom-Vij, Epistemic Paternalism (2013)',
    recallAnchor: 'Epistemic Paternalism = unconsented interference with inquiry FOR the subject’s own epistemic accuracy (e.g., blind review, jury rules).',
  },
  {
    id: 'standpoint-epistemology',
    name: 'Standpoint Epistemology & Strong Objectivity',
    tier: 'Advanced',
    subfield: 'Social Epistemology, Testimony & Disagreement',
    definition:
      'A feminist and critical social epistemology (Sandra Harding, Nancy Hartsock, Patricia Hill Collins, Alison Wylie) holding that knowledge is socially situated and that critically *achieved* marginalized standpoints yield superior insight into systemic power structures ("strong objectivity").',
    intuitiveAnalogy:
      'Notice how building security guards and maintenance staff routinely understand hidden access routes and flaws of an institution far better than executives sitting on the top floor.',
    mechanism:
      'Standpoint theory rests on three coordinated claims: (1) *Situated Knowledge* (social position shapes what questions, evidence, and background assumptions appear salient); (2) *Epistemic Advantage* (marginalized agents must navigate both dominant frameworks and lived exclusions—"double vision"—exposing unexamined orthodoxies); and (3) *Achieved Standpoint* (perspective isn’t automatic biological privilege, but won through critical collective reflection). Harding (1991) argues adding marginalized standpoints produces *Strong Objectivity*—more objective than "weak objectivity", which mistakes dominant unexamined norms for neutral "view from nowhere".',
    nuanceAndEdgeCases:
      'Distinguish standpoint theory strictly from *judgmental relativism*: Harding and Wylie insist objective truth exists and some standpoints are *epistemically superior* for investigating social/scientific bias, rejecting both the "god trick" (Haraway) and anything-goes relativism.',
    argueAndTeachPlaybook:
      'Always emphasize the word **achieved** over **automatic**: marginalized identity creates *potential* epistemic resources, never guaranteed infallibility.',
    linkedConceptIds: ['dotson-testimonial-silencing', 'echo-chambers-vs-bubbles', 'testimonial-reductionism-antireductionism'],
    linkedSuiteIds: ['social-philosophy', 'political-philosophy', 'philosophy-of-science'],
    primarySource: 'Sandra Harding, Whose Science? Whose Knowledge? (1991); Donna Haraway, "Situated Knowledges" (1988); Patricia Hill Collins (1990)',
    recallAnchor: 'Situated Knowledge + Critical Achievement → Double Vision & Strong Objectivity (not relativism or automatic infallibility).',
  },
  {
    id: 'memory-epistemology',
    name: 'Memory Epistemology: Preservationism vs. Generativism',
    tier: 'Advanced',
    subfield: 'Perception, A Priori & Epistemic Norms',
    definition:
      'The debate over whether memory merely preserves previously acquired justification and knowledge (Preservationism) or can generate brand-new epistemic justification not present at encoding (Epistemic Generativism), alongside Causal vs. Simulationist theories of remembering.',
    intuitiveAnalogy:
      'Is memory a sealed freezer preserving yesterday’s soup without adding nutrients (Preservationism), or a fermentation jar that—once an interfering bias dissolves—actually produces new epistemic justification when opened later (Generativism)?',
    mechanism:
      'Classical Preservationism (Audi, Burge, Dummett) holds memory cannot increase epistemic standing above what the subject originally possessed ("garbage in, garbage out"). Jennifer Lackey (2005) refutes universal preservationism via *defeater-removal* cases: suppose at t1 reliable witness Clara sees an event while possessing a misleading defeater (falsely thinking she’s hallucinating), so she isn’t justified at t1; later at t2 she reliably remembers the true perception while having rationally dropped/forgotten the misleading defeater, generating *new* justification and knowledge at t2! Meanwhile, Kourken Michaelian’s *Simulationism* challenges Martin & Deutscher’s (1966) *Causal Theory of Memory* (requiring an uninterrupted causal trace) by modeling episodic memory as reliable constructive mental simulation.',
    nuanceAndEdgeCases:
      'Watch the distinction between *epistemic* preservation/generation (about justification/knowledge) and *metaphysical/cognitive* causal vs. simulation theories (about what distinguishes genuine remembering from lucky confabulation).',
    argueAndTeachPlaybook:
      'Walk students through Lackey’s "defeated-perception later remembered cleanly" counterexample—it demolishes naive Preservationism in three clean steps.',
    linkedConceptIds: ['pollock-defeasibility', 'testimonial-reductionism-antireductionism', 'process-reliabilism'],
    linkedSuiteIds: ['cognitive-science', 'philosophy-of-mind', 'phenomenology'],
    primarySource: 'C. B. Martin & Max Deutscher, "Remembering" (1966); Jennifer Lackey, "Memory as a Generative Epistemic Source" (2005); Kourken Michaelian (2016)',
    recallAnchor: 'Preservationism = memory only carries old warrant; Lackey Generativism = defeater-drop at recall creates new warrant.',
  },
  {
    id: 'perceptual-justification-disjunctivism',
    name: 'Epistemological Disjunctivism & Cognitive Penetration',
    tier: 'Expert',
    subfield: 'Perception, A Priori & Epistemic Norms',
    definition:
      'John McDowell and Duncan Pritchard’s Epistemological Disjunctivism holds that veridical perception yields factive, world-involving rational support ("I *see* that p") fundamentally superior to mere hallucination; Cognitive Penetration asks whether prior beliefs/desires infect perceptual experience itself.',
    intuitiveAnalogy:
      'In Disjunctivism, genuine perception and perfect hallucination are NOT sharing an identical inner gold coin—one is real legal tender giving direct contact with facts, the other a counterfeit indistinguishable from the inside.',
    mechanism:
      'Orthodox New Evil Demon internalists assume the "Highest Common Factor" (HCF) thesis: veridical perceivers and hallucinating twins share the exact same phenomenal evidence. Epistemological Disjunctivism rejects HCF: in paradigmatic good cases, one’s rationally accessible, reflectively available reason *is* factive ("S sees that p", which entails p)—uniting internalist reflective access with externalist factive anti-skepticism! Separately, *Cognitive Penetration* (Siegel 2012) warns that if prior fear or bias alters how things *visually appear* (e.g., making a neutral tool look like a gun or rocks look like gold), relying on perceptual appearances can trigger *circular epistemic hijacking*.',
    nuanceAndEdgeCases:
      'Wait: how can "S sees that p" be *both* factive (entailing p) *and* reflectively accessible? Pritchard (*Epistemological Disjunctivism*, 2012) distinguishes *favoring* epistemic support (my factive visual seeing favors "apple" over "hallucination") from *discriminating* ability (I might not internally spot a perfect hologram if tricked), dodging Williamson’s anti-luminosity!',
    argueAndTeachPlaybook:
      'Draw the fork diagram: Common-Factor views share the bottom layer (looks-like-p) across real and demon worlds; Disjunctivism splits them into two utterly distinct epistemic kinds.',
    linkedConceptIds: ['phenomenal-conservatism', 'evidentialism-accessibilism', 'williamson-knowledge-first', 'moorean-dogmatism-transmission'],
    linkedSuiteIds: ['philosophy-of-mind', 'phenomenology', 'cognitive-science'],
    primarySource: 'John McDowell (1982/2008); Duncan Pritchard, Epistemological Disjunctivism (2012); Susanna Siegel, "Cognitive Penetrability" (2012)',
    recallAnchor: 'Disjunctivism rejects Highest Common Factor: good-case seeing gives factive, reflectively accessible warrant.',
  },
  {
    id: 'apriori-intuition-and-rationalism',
    name: 'The A Priori, Synthetic A Priori & Modal Epistemology',
    tier: 'Advanced',
    subfield: 'Perception, A Priori & Epistemic Norms',
    definition:
      'The epistemology of non-empirical justification—spanning Kant’s synthetic a priori, Quine’s holist assault in "Two Dogmas of Empiricism", Kripke’s separation of apriority from necessity, and contemporary rationalist accounts of modal conceivability.',
    intuitiveAnalogy:
      'Like proving a geometry theorem before measuring any physical wood plank: experience teaches you what "triangle" means, yet logic—not rulers—justifies why interior angles sum to 180° in Euclidean space.',
    mechanism:
      'Kant split the a priori across analytic (conceptual containment) and synthetic a priori (ampliative truths grounded in pure forms of intuition/understanding, like arithmetic and causality). Quine (1951) attacked the analytic/synthetic boundary as circular and declared every statement—even logic—revisable inside an empirical "web of belief". Saul Kripke (1972) later severed epistemic apriority from metaphysical necessity, demonstrating *necessary a posteriori* truths ("Water is H2O") and *contingent a priori* truths ("Stick S is one meter long at t0"). Contemporary moderate rationalists (BonJour 1998, Bealer, Chalmers) defend fallible rational insight as indispensable even for testing Quinean logical coherence.',
    nuanceAndEdgeCases:
      'Notice the self-undermining trap against Radical Empiricism (BonJour, *In Defense of Pure Reason*): even saying "only empirically confirmed theories are justified" requires non-empirical rules of logical consistency and probabilistic inference (*modus ponens* cannot wait on empirical tests without circularity!).',
    argueAndTeachPlaybook:
      'Map Kripke’s four quadrants cleanly ("Necessary A Priori", "Contingent A Posteriori", plus the two surprises: "Water = H2O" and "Standard Meter Stick S") so students never conflate epistemology with metaphysics.',
    linkedConceptIds: ['hume-fork-induction-custom', 'quine-naturalized-epistemology-normativity', 'phenomenal-conservatism'],
    linkedSuiteIds: ['metaphysics', 'logic', 'recent-philosophy'],
    primarySource: 'Immanuel Kant, Critique of Pure Reason (B1–24); W. V. O. Quine (1951); Saul Kripke (1972/1980); Laurence BonJour (1998)',
    recallAnchor: 'A Priori = justification independent of experience (fallible!); Kripke separates apriority from necessity.',
  },
  {
    id: 'quine-naturalized-epistemology-normativity',
    name: 'Naturalized Epistemology & Kim’s Normativity Critique',
    tier: 'Intermediate',
    subfield: 'Perception, A Priori & Epistemic Norms',
    definition:
      'W. V. O. Quine’s program replacing traditional Cartesian/Carnapian justificatory foundations with empirical cognitive science, versus Jaegwon Kim’s objection that purely descriptive psychology abandons epistemic normativity altogether.',
    intuitiveAnalogy:
      'Like abolishing grammar rules and replacing linguistics solely with voice-box anatomy: you learn how throats vibrate without ever explaining what makes an argument valid or a sentence well-formed.',
    mechanism:
      'In "Epistemology Naturalized" (1969), Quine observes that Cartesian certainty failed and Carnap’s logical construction of physical objects from sense-data failed (*Aufbau* couldn’t translate theoretical predicates); hence epistemology should become "a chapter of psychology" studying how sensory stimulation causes scientific theory—accepting circularity ("the Humean predicament is the human predicament"). Jaegwon Kim (1988) counters that *justification* is essentially normative: knowing whether a belief *ought* to be held cannot reduce to bare causal regularities. Later *Cooperative Naturalists* (Alvin Goldman, Hilary Kornblith) bridge the gap: keep normative epistemic criteria (reliability, accuracy) while letting cognitive science investigate which human processes actually satisfy them!',
    nuanceAndEdgeCases:
      'Always separate *Replacement Naturalism* (radical Quine: drop justification/normativity) from *Cooperative/Moderate Naturalism* (Goldman/Kornblith: use empirical psychology to inform normative epistemic engineering). Also note Quine himself backpedaled toward modest normative "engineering" in *Pursuit of Truth* (1990).',
    argueAndTeachPlaybook:
      'Set up a two-round debate: Round 1 lets Quine bury Carnapian reductionism; Round 2 hands Kim the floor to ask whether a psychotic hallucination and Einstein’s relativity are epistemically equal if both are merely causal brain outputs.',
    linkedConceptIds: ['hume-fork-induction-custom', 'apriori-intuition-and-rationalism', 'process-reliabilism', 'evidentialism-accessibilism'],
    linkedSuiteIds: ['cognitive-science', 'philosophy-of-science', 'neurophilosophy'],
    primarySource: 'W. V. O. Quine, "Epistemology Naturalized" (1969); Jaegwon Kim, "What Is ’Naturalized Epistemology’?" (1988)',
    recallAnchor: 'Replacement Naturalism (Quine) risks losing normativity (Kim); Cooperative Naturalism integrates cognitive science with epistemic norms.',
  },
];
