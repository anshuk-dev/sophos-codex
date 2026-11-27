import type { PhilosophySuite } from '../../types/philosophy';

const suite: PhilosophySuite = {
  id: 'recent-philosophy',
  code: '22',
  title: 'Recent Philosophy',
  subtitle: 'Quinean Naturalism, Kripkean Semantics, Parfit & Critical Theory',
  group: 'Society, Applied & Emerging',
  guideWords: 'TWO DOGMAS — NON-IDENTITY',
  summary:
    'Recent Philosophy traces the post-1950 transformations across analytic and continental thought. In the analytic tradition, Quine\'s attack on analyticity, Wittgenstein\'s turn to ordinary use and rule-following, Sellars\'s dismantling of the Myth of the Given, Kripke\'s modal and causal-historical semantics, Parfit\'s reductionism about personal identity and future generations, and Frankfurt\'s hierarchical agency reshaped metaphysics, epistemology, and ethics. Simultaneously, Habermas\'s communicative rationality, Foucault\'s genealogy of power/knowledge and biopower, and Butler\'s gender performativity reconfigured social and critical theory.',
  primarySources: [
    'W.V.O. Quine, "Two Dogmas of Empiricism" (1951), Word and Object (1960) & "Epistemology Naturalized" (1969)',
    'Ludwig Wittgenstein, Philosophical Investigations (1953)',
    'Wilfrid Sellars, "Empiricism and the Philosophy of Mind" (1956)',
    'Saul Kripke, Naming and Necessity (1972/1980) & Wittgenstein on Rules and Private Language (1982)',
    'Derek Parfit, Reasons and Persons (1984)',
    'Harry G. Frankfurt, "Alternate Possibilities and Moral Responsibility" (1969) & "Freedom of the Will and the Concept of a Person" (1971)',
    'Jürgen Habermas, The Theory of Communicative Action (1981)',
    'Michel Foucault, Discipline and Punish (1975) / History of Sexuality Vol. 1 (1976) & Judith Butler, Gender Trouble (1990)',
  ],
  etymologyLexicon: [
    {
      term: 'Sprachspiel (Language-Game)',
      transliteration: 'Sprachspiel',
      tradition: 'Later Wittgenstein / Ordinary Language Philosophy',
      meaning:
        'The whole consisting of language and the actions into which it is woven; illustrates that linguistic meaning emerges from rule-governed social practices within a form of life (Lebensform).',
      source: 'Ludwig Wittgenstein, Philosophical Investigations (1953), §7, §23',
    },
    {
      term: 'Myth of the Given',
      tradition: 'Analytic Epistemology / Pittsburgh School',
      meaning:
        'Sellars\'s label for the mistaken foundationalist view that non-conceptual sensory episodes can stand outside the space of reasons yet epistemically justify empirical beliefs.',
      source: 'Wilfrid Sellars, "Empiricism and the Philosophy of Mind" (1956)',
    },
    {
      term: 'Rigid Designator',
      tradition: 'Modal Semantics / Reference Theory',
      meaning:
        'An expression that designates the very same object in every possible world in which that object exists (e.g., proper names and natural kind terms, unlike typical definite descriptions).',
      source: 'Saul Kripke, Naming and Necessity (1980), Lecture I',
    },
    {
      term: 'Relation R',
      tradition: 'Reductionist Metaphysics of Personal Identity',
      meaning:
        'Parfit\'s term for psychological connectedness and/or continuity with any cause (or the right kind of cause)—what actually matters in survival, distinct from one-one numerical identity.',
      source: 'Derek Parfit, Reasons and Persons (1984), Part III',
    },
    {
      term: 'Second-Order Volition',
      tradition: 'Philosophy of Action / Compatibilism',
      meaning:
        'A second-order desire that a particular first-order desire be effective in moving one to action—one\'s will. Essential to personhood and freedom of the will, absent in the "wanton."',
      source: 'Harry Frankfurt, "Freedom of the Will and the Concept of a Person" (1971)',
    },
    {
      term: 'Lebenswelt (Lifeworld)',
      transliteration: 'Lebenswelt',
      tradition: 'Critical Theory / Habermas',
      meaning:
        'The pre-theoretical horizon of shared cultural meanings, norms, and socialization reproduced through communicative action; threatened by "colonization" from economic and bureaucratic steering media.',
      source: 'Jürgen Habermas, The Theory of Communicative Action (1981), Vol. 2',
    },
    {
      term: 'Biopower',
      transliteration: 'biopouvoir',
      tradition: 'Post-Structuralism / Genealogy',
      meaning:
        'Foucault\'s term for modern power directed at administering, optimizing, and regulating life itself—combining anatomo-politics of individual bodies and biopolitics of populations.',
      source: 'Michel Foucault, The History of Sexuality, Vol. 1 (1976), Part 5',
    },
    {
      term: 'Performativity & Citationality',
      tradition: 'Feminist & Queer Theory',
      meaning:
        'Butler\'s thesis that gender is not an inner essence expressed outward, but an effect produced through stylized, repeated acts that reiterate and cite regulatory norms.',
      source: 'Judith Butler, Gender Trouble (1990) & Bodies That Matter (1993)',
    },
  ],
  progressionLadder: [
    {
      tier: 'Basic',
      focus: 'Core Revolutions Against Classical Foundationalism & Essentialism',
      competency:
        'Identify Quine\'s two dogmas, Wittgenstein\'s language-games and family resemblance, Kripke\'s rigid designators, Parfit\'s teletransportation, Frankfurt\'s first/second-order desires, and Foucault\'s panopticism.',
      diagnosticCheck:
        'Distinguish analytic holism from positivist verificationism, and distinguish Foucault\'s productive power from purely repressive sovereignty.',
    },
    {
      tier: 'Intermediate',
      focus: 'Mechanisms of Meaning, Justification, Agency & Discourse',
      competency:
        'Explain Quine\'s Gavagai indeterminacy, Sellars\'s space of reasons, Kripke\'s separation of necessary/a priori, Frankfurt cases against PAP, Habermas\'s communicative vs. strategic action, and Butler\'s critique of the sex/gender divide.',
      diagnosticCheck:
        'Show why "necessary a posteriori" truths do not contradict Hume or Kant once metaphysical modality and epistemology are decoupled.',
    },
    {
      tier: 'Advanced',
      focus: 'Paradoxes of Rules, Reference, Population & Colonization',
      competency:
        'Analyze Wittgenstein\'s §201 rule-following paradox vs. Kripke\'s skeptical solution, Parfit\'s Non-Identity Problem and Repugnant Conclusion, Habermas\'s lifeworld colonization, and Butler\'s citationality against theatrical voluntarism.',
      diagnosticCheck:
        'Explain why Parfit claims "identity is not what matters" in fission and branch-line teletransportation.',
    },
    {
      tier: 'Expert',
      focus: 'Meta-Critiques, Normative Foundations & Cross-Tradition Tensions',
      competency:
        'Evaluate Quine\'s normativity problem in naturalized epistemology, contrast Sellars\'s Myth of Jones with Cartesian introspection, adjudicate Kripke vs. Searle-Lewis descriptivism, and assess Foucault-Habermas debates over normative grounding.',
      diagnosticCheck:
        'Diagnose why Kripke\'s dispositionalist refutation of "plus vs. quus" targets *normativity* rather than merely finite memory.',
    },
  ],
  coreConcepts: [
    {
      id: 'quine-holism-naturalism',
      name: 'Confirmation Holism, Indeterminacy & Naturalized Epistemology',
      tier: 'Intermediate',
      definition:
        'Quine\'s triad dismantling logical empiricism: beliefs face experience as an interconnected web, translation is underdetermined by behavioral dispositions, and epistemology becomes empirical psychology.',
      mechanism:
        'Rejecting a principled analytic/synthetic boundary and sentence-by-sentence reductionism means even logical laws sit near the center of the web and are revisable under recalcitrant experience; radical translation ("Gavagai") reveals ontological relativity.',
      primarySource: 'W.V.O. Quine, "Two Dogmas" (1951); Word and Object (1960); "Epistemology Naturalized" (1969)',
      recallAnchor: 'Corporate tribunal of experience + Gavagai inscrutability + psychology replaces first philosophy.',
    },
    {
      id: 'wittgenstein-use-rules-private',
      name: 'Language-Games, Rule-Following & Private Language Argument',
      tier: 'Basic',
      definition:
        'Later Wittgenstein\'s shift from logical atomism to seeing meaning as rule-governed public use embedded in shared human forms of life.',
      mechanism:
        'Family resemblance replaces essentialist definitions; §201 dissolves the paradox that any action accords with some interpretation by showing grasping a rule is a practical custom; §258 shows a strictly private sensation language lacks any distinction between seeming right and being right.',
      primarySource: 'Ludwig Wittgenstein, Philosophical Investigations (1953), §§7, 43, 66, 201, 258',
      recallAnchor: 'No private criterion of correctness; rule-following rests on custom/form of life.',
    },
    {
      id: 'sellars-given-space-reasons',
      name: 'Critique of the Myth of the Given & Space of Reasons',
      tier: 'Intermediate',
      definition:
        'Sellars\'s anti-foundationalist argument that raw sensory intake cannot by itself serve as an epistemic premise without conceptual and inferential mastery.',
      mechanism:
        'Calling a state "knowledge" places it in the normative "logical space of reasons" (justifying and being able to justify), separating causal sensory triggers from epistemic entitlement.',
      primarySource: 'Wilfrid Sellars, "Empiricism and the Philosophy of Mind" (1956)',
      recallAnchor: 'Causal sensations ≠ normative reasons; conceptual mastery precedes observational knowledge.',
    },
    {
      id: 'kripke-rigidity-necessity',
      name: 'Rigid Designation, Causal Reference & Kripkenstein',
      tier: 'Intermediate',
      definition:
        'Kripke\'s revolution decoupling metaphysical modality (necessary/contingent) from epistemology (a priori/a posteriori), alongside his skeptical reading of Wittgenstein on rule-following.',
      mechanism:
        'Names designate rigidly via causal-historical chains from initial baptism, yielding necessary a posteriori identities ("Water is H₂O"); in 1982, the plus/quus paradox challenges fact-based theories of meaning in favor of community assertability conditions.',
      primarySource: 'Saul Kripke, Naming and Necessity (1980); Wittgenstein on Rules and Private Language (1982)',
      recallAnchor: 'Metaphysics ≠ epistemology; rigid names trace causal chains; plus/quus skeptical solution.',
    },
    {
      id: 'parfit-relation-r-nonidentity',
      name: 'Relation R, Non-Identity Problem & Repugnant Conclusion',
      tier: 'Advanced',
      definition:
        'Parfit\'s reductionism about persons and population ethics, showing numerical identity is non-essential and person-affecting ethics breaks down across reproductive/intergenerational choices.',
      mechanism:
        'In fission or teletransportation, psychological continuity (Relation R) secures what matters without one-one identity; actions changing *who* exists harm no specific person worse off than they would have been (Non-Identity), while Total Utilitarianism implies Population Z (Repugnant Conclusion).',
      primarySource: 'Derek Parfit, Reasons and Persons (1984), Parts III–IV',
      recallAnchor: 'Survival = Relation R (not identity); Non-Identity stumps harm-to-individual ethics.',
    },
    {
      id: 'frankfurt-pap-volitions',
      name: 'Frankfurt Cases & Hierarchical Volitions',
      tier: 'Basic',
      definition:
        'Frankfurt\'s separation of moral responsibility from alternative possibilities (PAP) and his hierarchical account of personhood via second-order volitions.',
      mechanism:
        'A counterfactual intervener (Black) removes Jones\'s ability to do otherwise without playing any causal role in Jones\'s own decision, preserving responsibility; freedom of will consists in conforming one\'s effective first-order will to one\'s second-order volitions.',
      primarySource: 'Harry Frankfurt, J. Phil. (1969, 1971)',
      recallAnchor: 'Actual sequence matters (not PAP); persons care which desire wins (wantons do not).',
    },
    {
      id: 'habermas-communicative-lifeworld',
      name: 'Communicative Rationality & Lifeworld Colonization',
      tier: 'Intermediate',
      definition:
        'Habermas\'s reconstruction of Critical Theory around mutual understanding via testable validity claims (truth, rightness, sincerity) rather than purely instrumental reason.',
      mechanism:
        'Healthy social reproduction relies on communicative action inside the lifeworld; modern pathology arises when steering media of money and bureaucratic power colonize symbolic domains of culture, solidarity, and socialization.',
      primarySource: 'Jürgen Habermas, The Theory of Communicative Action (1981)',
      recallAnchor: 'Unforced force of better argument; system media (money/power) colonize lifeworld.',
    },
    {
      id: 'foucault-butler-power-performativity',
      name: 'Power/Knowledge, Biopower & Gender Performativity',
      tier: 'Intermediate',
      definition:
        'Foucault\'s analysis of productive disciplinary and biopolitical regimes, extended by Butler\'s theory that sexed/gendered subjectivity is constituted through citational repetition of norms.',
      mechanism:
        'Rather than merely saying "no," disciplinary surveillance (panopticism) and population biopower produce normalized subjects; similarly, gender performativity generates the illusion of an inner gender core via compelled, reiterated acts.',
      primarySource: 'Foucault, Discipline and Punish (1975) & History of Sexuality Vol. 1 (1976); Butler, Gender Trouble (1990)',
      recallAnchor: 'Power produces subjects (not just represses); gender is citational doing without pre-existing doer.',
    },
  ],
  conceptualChains: [
    {
      id: 'post-positivist-epistemology-chain',
      title: 'Dismantling Logical Empiricism: Quine, Sellars & Wittgenstein',
      arcSummary:
        'Shows how three mid-century critiques collapsed the positivist edifice of pure analytic truths, raw sense-data foundations, and atomistic naming.',
      steps: [
        {
          stepNumber: 1,
          label: 'Logical Empiricist Orthodoxy',
          thinkerOrText: 'Carnap / Early Wittgenstein',
          claim: 'Knowledge splits cleanly into analytic truths of convention and synthetic empirical statements verified by sense-data.',
          transitionWhy: 'Relies on an unexplicated circle of analyticity/synonymy and isolated sentence-by-sentence confirmation.',
        },
        {
          stepNumber: 2,
          label: 'Confirmation Holism',
          thinkerOrText: 'W.V.O. Quine, "Two Dogmas of Empiricism" (1951)',
          claim: 'Statements face experience only as a corporate web; no statement is analytic or immune to empirical revision.',
          transitionWhy: 'Still leaves open whether raw sensory "givens" directly justify observational beliefs.',
        },
        {
          stepNumber: 3,
          label: 'Rejecting the Myth of the Given',
          thinkerOrText: 'Wilfrid Sellars, "Empiricism and the Philosophy of Mind" (1956)',
          claim: 'Pre-conceptual sensory episodes cause beliefs but cannot justify them outside the normative space of reasons.',
          transitionWhy: 'Shows normative justification is inherently social and linguistic.',
        },
        {
          stepNumber: 4,
          label: 'Public Forms of Life & Naturalism',
          thinkerOrText: 'Wittgenstein (1953) / Quine (1969)',
          claim: 'Meaning and rule-following reside in public language-games (Wittgenstein), while epistemology turns to empirical science (Quine).',
          transitionWhy: 'Splits contemporary analytic philosophy between normativist pragmatism and scientistic naturalism.',
        },
      ],
    },
    {
      id: 'kripke-parfit-frankfurt-agency-chain',
      title: 'Modality, Reference, Survival & Responsibility',
      arcSummary:
        'Traces how late-20th-century analytic metaphysics redefined essence, personal persistence, and moral agency without Cartesian substances or naive libertarianism.',
      steps: [
        {
          stepNumber: 1,
          label: 'Causal Reference & A Posteriori Necessity',
          thinkerOrText: 'Saul Kripke, Naming and Necessity (1980)',
          claim: 'Rigid designation and causal chains anchor metaphysical essences ("Water is H₂O") independently of a priori descriptions.',
          transitionWhy: 'Separates deep metaphysical identity conditions from superficial cognitive criteria.',
        },
        {
          stepNumber: 2,
          label: 'Reductionism & Relation R',
          thinkerOrText: 'Derek Parfit, Reasons and Persons (1984)',
          claim: 'Persons are not Cartesian egos; survival depends on psychological continuity (Relation R) rather than one-one numerical identity.',
          transitionWhy: 'Shifts moral concern from rigid personal boundaries to impersonal/intergenerational consequences (Non-Identity).',
        },
        {
          stepNumber: 3,
          label: 'Hierarchical Volitions & Frankfurt Cases',
          thinkerOrText: 'Harry Frankfurt (1969, 1971)',
          claim: 'Moral responsibility survives absence of alternate possibilities, rooted in second-order volitions endorsing one\'s actual will.',
          transitionWhy: 'Establishes a naturalistic, structural account of personhood and compatibilist accountability.',
        },
      ],
    },
    {
      id: 'critical-power-subjectivity-chain',
      title: 'From Communicative Rationality to Biopower and Performativity',
      arcSummary:
        'Maps late-20th-century debates in social and critical theory over whether norms can be grounded in undistorted discourse or are always imbricated with power and citation.',
      steps: [
        {
          stepNumber: 1,
          label: 'Communicative Action & Ideal Speech',
          thinkerOrText: 'Jürgen Habermas, Theory of Communicative Action (1981)',
          claim: 'Everyday speech presupposes redeemable validity claims (truth, rightness, sincerity) resisting system colonization.',
          transitionWhy: 'Foucault questions whether any "ideal discourse" ever stands outside historical power relations.',
        },
        {
          stepNumber: 2,
          label: 'Power/Knowledge & Biopower',
          thinkerOrText: 'Michel Foucault (1975, 1976)',
          claim: 'Disciplinary surveillance and population biopolitics do not merely repress pre-existing subjects; they produce truth regimes and docile/normalized subjects.',
          transitionWhy: 'Prompts feminist theorists to ask how sexed and gendered subjects themselves are produced.',
        },
        {
          stepNumber: 3,
          label: 'Gender Performativity & Citationality',
          thinkerOrText: 'Judith Butler (1990, 1993)',
          claim: 'Even biological "sex" is materialized through regulatory heterosexual matrices; gender is a citational repetition that can be subverted from within.',
          transitionWhy: 'Replaces essentialist identity politics with genealogical critique of normative repetition.',
        },
      ],
    },
  ],
  argumentReconstructions: [
    {
      id: 'quine-circularity-arg',
      title: 'Quine\'s Circularity Argument Against the Analytic-Synthetic Distinction',
      proponent: 'W.V.O. Quine',
      sourceWork: '"Two Dogmas of Empiricism" (1951)',
      premises: [
        'P1: Logical truths (e.g., "No unmarried man is married") are clear only once we already presuppose logical particles, leaving non-logical analytic statements ("No bachelor is married") needing explanation via synonymy.',
        'P2: Attempts to define "analytic" or "cognitive synonymy" invoke either (a) lexicographical definition (which presupposes pre-existing synonymy), (b) interchangeability salva veritate in modal contexts ("necessarily all bachelors are unmarried," which presupposes analyticity), or (c) artificial Carnapian semantical rules (which merely stipulate "analytic-in-L" without explaining general analyticity).',
        'P3: Every attempted explication moves inside a tight circle of unreduced intensional notions (analyticity, synonymy, necessity, semantical rule).',
      ],
      conclusion:
        'The analytic-synthetic distinction lacks an empirical or non-circular explanatory boundary and is an ungrounded "dogma" of empiricism.',
      classicObjection:
        'Grice & Strawson ("In Defense of a Dogma", 1956): Circularity within a family of inter-definable concepts (like "morally wrong," "blameworthy," "duty") does not prove those concepts lack real application or clear intuitive boundaries.',
      counterReply:
        'Quine argues that unlike observational or behavioral concepts, intensional concepts fail to earn their keep in a rigorous scientific ontology and dissolve once replaced by stimulus-analyticity and holistic web revision.',
    },
    {
      id: 'kripke-modal-descriptivism-arg',
      title: 'Kripke\'s Modal & Epistemic Refutation of Descriptivism',
      proponent: 'Saul Kripke',
      sourceWork: 'Naming and Necessity (1980), Lectures I–II',
      premises: [
        'P1 (Descriptivist Thesis): According to Frege-Russell descriptivism, a proper name like "Aristotle" is synonymous with (or has its reference fixed by) a definite description or cluster of descriptions like "the teacher of Alexander and author of the Metaphysics."',
        'P2 (Modal Discrepancy): It is coherent and metaphysically possible that Aristotle existed without teaching Alexander or writing metaphysics (say, he died in infancy or became a fisherman); thus "Aristotle taught Alexander" is contingent, whereas if "Aristotle" meant "the teacher of Alexander," the sentence would express a necessary truth (given Aristotle\'s existence).',
        'P3 (Epistemic/Semantic Error — Gödel/Schmidt Case): Even if a man named Schmidt actually proved the incompleteness theorem and Gödel stole the manuscript, our uses of "Gödel" still refer to Gödel, not Schmidt.',
      ],
      conclusion:
        'Proper names are rigid designators whose reference is determined by a causal-historical chain tracing back to an initial baptism, not by associated descriptions.',
      classicObjection:
        'Descriptivist Rigidification (e.g., David Lewis, Frank Jackson): Descriptivists can rigidify using "actual"—defining "Aristotle" as "the *actual* person who taught Alexander"—preserving rigidity across counterfactual worlds.',
      counterReply:
        'Kripke\'s epistemic/semantic Gödel-Schmidt counterexample still refutes actualized descriptivism: speakers who know *only* "the man who proved incompleteness" still refer to Gödel rather than Schmidt, showing actual-world descriptions need not even be true of the referent.',
    },
    {
      id: 'parfit-non-identity-arg',
      title: 'Parfit\'s Non-Identity Argument on Future Generations',
      proponent: 'Derek Parfit',
      sourceWork: 'Reasons and Persons (1984), Ch. 16',
      premises: [
        'P1 (Time-Dependence of Identity): Each person\'s numerical identity depends essentially on the particular gametes (and timing of conception) from which they originate.',
        'P2 (Policy Choice): Suppose society chooses "Depletion" (reckless resource use yielding higher short-term comfort, then severely degraded quality of life two centuries later—yet lives still worth living) over "Conservation."',
        'P3 (Different Populations): Because Depletion alters travel, work, and marriage patterns globally, within a couple of centuries *completely different* individuals are conceived under Depletion than would have been born under Conservation.',
        'P4 (No Worse-Off Harm): Those living two centuries after Depletion have lives worth living and would never have existed under Conservation; hence Depletion makes *no individual* worse off than they otherwise would have been.',
      ],
      conclusion:
        'Purely person-affecting moral principles ("an act is wrong only if it harms or makes some specific person worse off") cannot explain why choosing Depletion (or the 14-year-old girl\'s premature conception) is wrong.',
      classicObjection:
        'Rights-Based / Threshold Harm Objections (e.g., Seana Shiffrin, Elizabeth Harman): Causing someone to exist in a flawed or burdened condition can still violate their rights or inflict non-comparative harm even if non-existence wasn\'t a better alternative.',
      counterReply:
        'Parfit welcomes non-comparative principles as moves toward an impersonal or wide person-affecting "Theory X," while insisting comparative harm alone demonstrably collapses in Non-Identity cases.',
    },
    {
      id: 'frankfurt-pap-arg',
      title: 'Frankfurt\'s Counterexample to the Principle of Alternate Possibilities (PAP)',
      proponent: 'Harry G. Frankfurt',
      sourceWork: '"Alternate Possibilities and Moral Responsibility" (1969)',
      premises: [
        'P1 (PAP): A person is morally responsible for what they have done only if they could have done otherwise.',
        'P2 (Frankfurt Case): Black wants Jones to shoot Smith and covertly implants a neural monitor that will force Jones to shoot *if and only if* Jones shows the slightest prior sign of deciding not to shoot. As it happens, Jones decides entirely for his own reasons and shoots Smith; Black\'s device never activates.',
        'P3 (No Alternatives): Because Black\'s mechanism stood ready to intervene, Jones could not have done otherwise than shoot Smith.',
        'P4 (Responsibility Intact): Black\'s dormant device played zero role in Jones\'s actual deliberation or action; Jones acted for his own reasons exactly as he would have had Black not existed, so Jones is morally responsible.',
      ],
      conclusion:
        'PAP is false: moral responsibility depends on the actual causal sequence of an agent\'s will, not on the availability of alternative possibilities.',
      classicObjection:
        'Dilemma Defense (e.g., Carl Ginet, David Widerker): Either the prior sign deterministically guarantees Jones will shoot (begging the question against libertarians by assuming determinism) or it is indeterministic (leaving a tiny "flicker of freedom" where Jones could still refrain before intervention).',
      counterReply:
        'Compatibilists and Frankfurt defenders (e.g., John Martin Fischer) reply that a non-robust "flicker" (merely twitching or failing to deliberate without deciding differently) is far too thin to ground moral responsibility, and "buffer-zone" cases avoid presupposing determinism.',
    },
  ],
  operationalAnalysis: {
    title: 'Post-1950 Diagnostic Analysis Protocol',
    purpose:
      'Operational procedure for diagnosing conceptual illusions across meaning, epistemology, personal identity, agency, and social power.',
    steps: [
      {
        phase: '1. Modal vs. Epistemic Separation (Kripke Test)',
        operation:
          'Check whether a claim is being classified by *metaphysical* status (necessary/contingent across possible worlds) or *epistemic* access (a priori/a posteriori), and whether names/kind terms are rigid designators or descriptions.',
        edgeCaseFailure:
          'Assuming every necessary truth must be knowable a priori falsely turns empirical identities like "Water is H₂O" into contingent accidents.',
      },
      {
        phase: '2. Normative vs. Causal Disambiguation (Sellars / Wittgenstein Test)',
        operation:
          'Separate physical/dispositional regularities (what causes a belief or what a finite speaker is disposed to say) from normative entitlement (reasons inside the space of reasons or public criteria of correctness).',
        edgeCaseFailure:
          'Treating raw sensory irritation or finite mental states as self-justifying repeats the Myth of the Given or falls to Kripkenstein\'s quus paradox.',
      },
      {
        phase: '3. Identity vs. Impersonal Continuity Audit (Parfit / Frankfurt Test)',
        operation:
          'When evaluating survival, blame, or future policy, test whether one-one numerical identity or alternative possibilities are doing real moral work, or whether Relation R, actual-sequence volitions, and Non-Identity effects govern.',
        edgeCaseFailure:
          'Assuming a choice harms future people only if it makes *those exact individuals* worse off misses the Non-Identity Problem.',
      },
      {
        phase: '4. Genealogy & Validity-Claim Critique (Habermas / Foucault / Butler Test)',
        operation:
          'Inspect institutions and identity categories simultaneously for (a) undistorted communicative validity claims vs. system colonization (Habermas) and (b) productive normalization, biopower, and citational repetition (Foucault/Butler).',
        edgeCaseFailure:
          'Reducing power solely to explicit legal prohibitions ("sovereign repression") overlooks panoptic self-policing and performative materialization.',
      },
    ],
    workedCase: {
      scenario:
        'A genomic-screening AI claims to identify an essential biological marker of "criminal disposition," guiding state reproductive incentives that alter which citizens are born a century later.',
      diagnosis:
        'Sellarsian/Quinean audit rejects the idea that raw biometric data speaks normatively outside socio-linguistic classification; Kripke distinguishes genuine biological kind discovery from socially constructed traits; Foucault & Butler diagnose biopolitical population sorting and productive normalization masking contingent categories as natural essences; and Parfit\'s Non-Identity Problem shows that evaluating the policy purely by whether resulting citizens are "worse off than non-existence" fails.',
    },
  },
  wisdomOutline: [
    'Quine (1951, 1960, 1969): Rejects analytic/synthetic and reductionism for confirmation holism ("web of belief"), argues radical translation ("Gavagai") is indeterminate, and naturalizes epistemology into empirical psychology.',
    'Wittgenstein (1953): Meaning is public use in language-games; concepts share family resemblances rather than essences; §201 grounds rule-following in practice/custom; §258 refutes private sensation languages.',
    'Sellars (1956): Exposes the Myth of the Given—raw sense-data cannot justify beliefs outside the conceptual, normative "logical space of reasons."',
    'Kripke (1980, 1982): Rigid designators + causal chains yield necessary a posteriori truths and contingent a priori stipulations; Kripkenstein poses the plus/quus paradox solved via community assertability.',
    'Parfit (1984): Numerical identity is not what matters in survival (Relation R is); future-affecting policies hit the Non-Identity Problem; Total Utilitarianism threatens the Repugnant Conclusion.',
    'Frankfurt (1969, 1971): Counterfactual interveners refute PAP; persons are distinguished from wantons by second-order volitions endorsing which first-order desire becomes their will.',
    'Habermas (1981): Communicative action raises claims to truth, rightness, and sincerity against an ideal speech horizon, defending the lifeworld against colonization by money and bureaucratic power.',
    'Foucault (1975, 1976) & Butler (1990): Power is productive (panopticism, biopower), not merely repressive; gender is a compelled citational performance producing the illusion of an inner sexed essence.',
  ],
  connectionsAndPatterns: {
    recurringPatterns: [
      {
        name: 'Anti-Foundationalist & Anti-Essentialist Turn',
        mechanics:
          'Quine (web of belief), Sellars (space of reasons), Wittgenstein (family resemblance), Foucault (genealogy), and Butler (performativity) all dismantle timeless, self-evident foundations in favor of holistic, historical, or practical matrices.',
      },
      {
        name: 'Separating Entangled Philosophical Axes',
        mechanics:
          'Kripke decouples metaphysical necessity from apriority; Parfit decouples survival-value (Relation R) from numerical identity; Frankfurt decouples moral responsibility from alternate possibilities.',
      },
      {
        name: 'Normativity vs. Mere Regularity',
        mechanics:
          'Whether in Sellars (reasons vs. causes), Wittgenstein/Kripke (following a rule vs. mere disposition), or Habermas (communicative validity vs. strategic manipulation), mere empirical regularity cannot by itself ground normative correctness.',
      },
    ],
    crossConnections: [
      {
        targetSuiteId: 'epistemology',
        targetSuiteTitle: 'Epistemology',
        bridgeConcept: 'Coherentism, Foundationalism & Naturalized Epistemology',
        structuralParallel:
          'Quine\'s web of belief and Sellars\'s attack on the Myth of the Given directly drive the twentieth-century shift from classical Cartesian foundationalism to coherentism and naturalism.',
      },
      {
        targetSuiteId: 'metaphysics',
        targetSuiteTitle: 'Metaphysics',
        bridgeConcept: 'Modality, Natural Kinds & Personal Identity',
        structuralParallel:
          'Kripke\'s rigid designation and essentialism revitalize de re modality, while Parfit\'s teletransportation and Relation R reshape debates over persistence and substance.',
      },
      {
        targetSuiteId: 'social-philosophy',
        targetSuiteTitle: 'Social Philosophy',
        bridgeConcept: 'Power, Norms, Lifeworld & Performativity',
        structuralParallel:
          'Habermas\'s communicative lifeworld, Foucault\'s disciplinary power/knowledge, and Butler\'s citational gender norms anchor contemporary social ontology and structural critique.',
      },
    ],
  },
  keyDistractors: [
    {
      id: 'dist-kripke-epistemic-modal',
      trapName: 'Necessary = A Priori Confusion',
      confusedPair: 'Metaphysical necessity vs. Epistemic apriority',
      whySmartLearnersFallForIt:
        'Kant and logical positivists largely equated necessary truths with analytic/a priori truths.',
      exactDistinction:
        'Kripke shows "Hesperus is Phosphorus" and "Water is H₂O" are metaphysically necessary (true in all possible worlds) yet discovered empirically (a posteriori), while "Stick S is one meter at t₀" is contingent yet stipulatively a priori.',
    },
    {
      id: 'dist-butler-voluntarism',
      trapName: 'Theatrical Voluntarism Trap',
      confusedPair: 'Gender performativity vs. Free consumer choice of gender each morning',
      whySmartLearnersFallForIt:
        '"Performance" sounds like an actor choosing a costume at will.',
      exactDistinction:
        'Butler explicitly rejects voluntarism in *Bodies That Matter*: performativity is a *compelled citational repetition* of regulatory norms that precedes and constitutes the gendered subject rather than an autonomous ego picking outfits.',
    },
    {
      id: 'dist-parfit-branchline',
      trapName: 'Teletransporter Copy = Murder Only Confusion',
      confusedPair: 'Reductionist Relation R survival vs. Non-reductionist numerical identity',
      whySmartLearnersFallForIt:
        'Intuition insists a Mars replica is merely a copy while the dying Earth body is "you."',
      exactDistinction:
        'Parfit argues that in the Branch-Line Case, being psychologically continuous with the Mars replica provides everything that fundamentally matters (Relation R), even though numerical identity is one-one and fails.',
    },
    {
      id: 'dist-wittgenstein-kripkenstein',
      trapName: 'Wittgenstein = Kripke\'s Skeptical Solution Trap',
      confusedPair: 'Wittgenstein\'s §201 dissolution vs. Kripke\'s community-assertability skepticism',
      whySmartLearnersFallForIt:
        'Kripke\'s 1982 book is titled *Wittgenstein on Rules and Private Language*, leading many to equate the two.',
      exactDistinction:
        'Kripke concedes a skeptical paradox (there is no fact of what I meant) and offers a skeptical solution via community assertability; many scholars (Baker & Hacker, McDowell) note Wittgenstein §201 actually *dissolves* the paradox by showing grasping a rule is a non-interpretive practice, not skepticism about meaning-facts.',
    },
    {
      id: 'dist-foucault-repressive',
      trapName: 'Power = Mere Censorship Trap',
      confusedPair: 'Juridico-discursive sovereign repression vs. Productive disciplinary/biopower',
      whySmartLearnersFallForIt:
        'Everyday politics equates power with laws, bans, and censorship.',
      exactDistinction:
        'Foucault critiques the "repressive hypothesis," arguing modern power operates productively—multiplying sexual classifications, medical norms, and self-surveilling subjectivity rather than merely saying "no."',
    },
  ],
  questions: [
    // ==================== BASIC (Q1-Q12) ====================
    {
      id: 'rec-q01',
      number: 1,
      tier: 'Basic',
      topic: 'Quine: Two Dogmas',
      sourceAnchor: 'W.V.O. Quine, "Two Dogmas of Empiricism" (1951)',
      stem: 'What are the "two dogmas" of modern empiricism that W.V.O. Quine attacks in his landmark 1951 essay?',
      options: [
        'A sharp analytic-synthetic distinction and verificationist reductionism',
        'Cartesian dualism and Kantian synthetic a priori geometry',
        'Modal realism and the causal theory of reference',
        'Moral non-naturalism and utilitarian aggregation',
      ],
      correctIndex: 0,
      correctExplanation:
        'Quine targets (1) the belief in a fundamental cleavage between truths analytic (true by meaning alone) and synthetic (grounded in fact), and (2) reductionism—the belief that each meaningful statement equals a logical construct from immediate experience.',
      distractorAnalysis: {
        1: {
          trapName: 'Early-Modern Target Swap',
          whyTempting: 'Empiricists historically opposed Cartesian dualism and Kantian synthetic a priori.',
          refutation: 'Quine targets internal dogmas of twentieth-century logical empiricism (like Carnap\'s), not Descartes or Kant.',
        },
        2: {
          trapName: 'Anachronistic Attribution',
          whyTempting: 'Quine later opposed modal logic and Kripkean essentialism.',
          refutation: 'Modal realism (Lewis) and causal reference (Kripke) emerged decades after Quine\'s 1951 paper.',
        },
        3: {
          trapName: 'Domain Misplacement',
          whyTempting: 'G.E. Moore and metaethics appear in 20th-century analytic philosophy.',
          refutation: '"Two Dogmas" is a treatise in epistemology and philosophy of logic/language, not metaethics.',
        },
      },
    },
    {
      id: 'rec-q02',
      number: 2,
      tier: 'Basic',
      topic: 'Wittgenstein: Family Resemblance',
      sourceAnchor: 'Ludwig Wittgenstein, Philosophical Investigations (1953), §§65–67',
      stem: 'Why does Wittgenstein use the example of "games" (board games, card games, ball games, Olympic games) in Philosophical Investigations?',
      options: [
        'To show that all games share one hidden necessary and sufficient essence—competition',
        'To prove that language is fundamentally imprecise and must be replaced by symbolic logic',
        'To illustrate "family resemblance": a complicated network of overlapping and criss-crossing similarities with no single common feature shared by all instances',
        'To argue that private mental images define word meanings',
      ],
      correctIndex: 2,
      correctExplanation:
        'Wittgenstein challenges essentialism by inviting us to "look and see" whether all games share something in common—concluding they form a family with overlapping fibers like a thread, not one common core.',
      distractorAnalysis: {
        0: {
          trapName: 'Socratic Essence Reversal',
          whyTempting: 'Classical definitions seek a single common trait like competition.',
          refutation: 'Solitaire and ring-a-ring-o\'-roses refute competition as universal; Wittgenstein explicitly denies a single essence.',
        },
        1: {
          trapName: 'Tractatus Relapse',
          whyTempting: 'Ideal-language philosophers (early Wittgenstein, Russell, Carnap) sought formal replacement.',
          refutation: 'Later Wittgenstein defends ordinary vague concepts as completely in order as they are.',
        },
        3: {
          trapName: 'Augustinian/Lockean Confusion',
          whyTempting: 'Mental images often accompany words.',
          refutation: 'Wittgenstein systematically dismantles the idea that inner mental pictures fix meaning.',
        },
      },
    },
    {
      id: 'rec-q03',
      number: 3,
      tier: 'Basic',
      topic: 'Sellars: Myth of the Given',
      sourceAnchor: 'Wilfrid Sellars, "Empiricism and the Philosophy of Mind" (1956)',
      stem: 'What does Wilfrid Sellars reject under the name "the Myth of the Given"?',
      options: [
        'The view that physical objects exist independently of human minds',
        'The thesis that scientific theories inevitably revise commonsense beliefs',
        'The doctrine that moral norms are universally valid across cultures',
        'The claim that foundational knowledge rests on non-conceptual sensory episodes capable of justifying beliefs without prior conceptual or inferential capacities',
      ],
      correctIndex: 3,
      correctExplanation:
        'Sellars attacks the epistemic Given: the notion that raw, pre-conceptual sensory awareness (e.g., sense-data) can both exist independently of concept mastery and serve as the foundational justification for empirical knowledge.',
      distractorAnalysis: {
        0: {
          trapName: 'Idealism Misreading',
          whyTempting: 'Critiquing sensory givens can sound anti-realist.',
          refutation: 'Sellars is a staunch scientific realist; he rejects foundationalist sense-data epistemology, not mind-independent objects.',
        },
        1: {
          trapName: 'Position Inversion',
          whyTempting: 'Sellars discusses the "manifest image" vs. "scientific image."',
          refutation: 'Sellars *endorses* scientific revision of commonsense ontology; he opposes sense-datum foundationalism.',
        },
        2: {
          trapName: 'Ethics Conflation',
          whyTempting: '"Given" can sound like natural moral law.',
          refutation: 'Sellars\'s target in 1956 is empiricist epistemology and philosophy of mind.',
        },
      },
    },
    {
      id: 'rec-q04',
      number: 4,
      tier: 'Basic',
      topic: 'Kripke: Rigid Designators',
      sourceAnchor: 'Saul Kripke, Naming and Necessity (1980), Lecture I',
      stem: 'In Saul Kripke\'s modal semantics, what defines a "rigid designator"?',
      options: [
        'A term whose dictionary definition never changes historically',
        'A term that designates the same object in every possible world in which that object exists',
        'Any definite description containing proper names',
        'A scientific predicate knowable strictly a priori',
      ],
      correctIndex: 1,
      correctExplanation:
        'Kripke defines a rigid designator as an expression picking out the exact same entity across all counterfactual situations (possible worlds) where it exists—for example, "Richard Nixon" rather than "the U.S. President in 1970."',
      distractorAnalysis: {
        0: {
          trapName: 'Etymological Stability Error',
          whyTempting: '"Rigid" sounds like unchanging historical grammar.',
          refutation: 'Rigidity is a modal-semantic property across possible worlds, not historical resistance to linguistic drift.',
        },
        2: {
          trapName: 'Description Confusion',
          whyTempting: 'Descriptions like "the teacher of Alexander" appear alongside names in Kripke\'s examples.',
          refutation: 'Definite descriptions are the paradigm *non-rigid* designators (someone else could have taught Alexander).',
        },
        3: {
          trapName: 'Epistemic Criterion Trap',
          whyTempting: 'Kripke discusses a priori vs. necessary.',
          refutation: 'Natural kind terms like "water" are rigid designators whose essence (H₂O) is discovered a posteriori.',
        },
      },
    },
    {
      id: 'rec-q05',
      number: 5,
      tier: 'Basic',
      topic: 'Parfit: Teletransportation',
      sourceAnchor: 'Derek Parfit, Reasons and Persons (1984), Ch. 10',
      stem: 'What conclusion does Derek Parfit draw from his "Teletransportation" thought experiments (including the Branch-Line Case)?',
      options: [
        'Personal survival requires an immaterial Cartesian soul that travels at light speed',
        'Because the Mars replica shares no physical atoms with the Earth body, stepping into the teletransporter is always irrational suicide',
        'Numerical identity is not what matters in survival; what matters is Relation R (psychological connectedness and continuity)',
        'Human persons lack any psychological continuity across more than one day',
      ],
      correctIndex: 2,
      correctExplanation:
        'Parfit uses Simple Teletransportation and the Branch-Line Case (where the damaged original coexists briefly with the Mars replica) to show that while numerical identity cannot hold one-to-two, Relation R holds—and Relation R is what rationally matters.',
      distractorAnalysis: {
        0: {
          trapName: 'Cartesian Non-Reductionism',
          whyTempting: 'Teletransportation tests intuitions about souls.',
          refutation: 'Parfit explicitly refutes Cartesian Ego non-reductionism in Part III.',
        },
        1: {
          trapName: 'Body-Continuity Absolutism',
          whyTempting: 'Biological/physicalists (e.g., Bernard Williams, Eric Olson) view Simple Teletransportation as death.',
          refutation: 'Parfit argues the opposite: psychological continuity with the Mars replica is roughly as good as ordinary survival.',
        },
        3: {
          trapName: 'Extreme Buddhist Distortion',
          whyTempting: 'Parfit compares his reductionism to Buddhist *anatta*.',
          refutation: 'Parfit affirms real psychological connectedness and continuity over decades; he denies only a separately existing ego.',
        },
      },
    },
    {
      id: 'rec-q06',
      number: 6,
      tier: 'Basic',
      topic: 'Frankfurt: Wantons vs. Persons',
      sourceAnchor: 'Harry G. Frankfurt, "Freedom of the Will and the Concept of a Person" (1971)',
      stem: 'In Harry Frankfurt\'s taxonomy of desire, what distinguishes a "person" from a "wanton"?',
      options: [
        'A person possesses second-order volitions—caring which first-order desire becomes their effective will—whereas a wanton lacks second-order volitions',
        'A person never experiences conflicting first-order desires',
        'A wanton acts exclusively from moral duty rather than inclination',
        'A person can always do otherwise in every counterfactual scenario',
      ],
      correctIndex: 0,
      correctExplanation:
        'Frankfurt argues that non-human animals, infants, and adult "wantons" have first-order desires (and a wanton might even have curious second-order desires), yet lack *second-order volitions* regarding which desire actually moves them to act.',
      distractorAnalysis: {
        1: {
          trapName: 'Harmony Myth',
          whyTempting: 'Integrated agency sounds conflict-free.',
          refutation: 'Frankfurt\'s famous "unwilling addict" has fierce internal conflict yet is unequivocally a *person* because of his second-order volition against the addiction.',
        },
        2: {
          trapName: 'Kantian Polarity Flip',
          whyTempting: 'Duty vs. inclination is a major theme in action theory.',
          refutation: 'A wanton drifts passively with whichever first-order impulse is strongest, quite the opposite of Kantian duty.',
        },
        3: {
          trapName: 'PAP Reinsertion',
          whyTempting: 'Freedom is often linked to alternate possibilities.',
          refutation: 'Frankfurt famously *rejects* the Principle of Alternate Possibilities in his 1969 companion paper.',
        },
      },
    },
    {
      id: 'rec-q07',
      number: 7,
      tier: 'Basic',
      topic: 'Habermas: Action Typology',
      sourceAnchor: 'Jürgen Habermas, The Theory of Communicative Action (1981), Vol. 1',
      stem: 'How does Jürgen Habermas distinguish "communicative action" from "strategic action"?',
      options: [
        'Communicative action occurs only in art museums, whereas strategic action occurs only in parliaments',
        'Strategic action is always illegal under democratic constitutional law',
        'Communicative action forbids asserting factual truth claims',
        'Communicative action is oriented toward reaching mutual understanding through criticizable validity claims, whereas strategic action treats others as means to success',
      ],
      correctIndex: 3,
      correctExplanation:
        'In communicative action, speakers coordinate plans consensually by offering redeemable claims to truth, rightness, and sincerity; in strategic action, actors influence opponents causally (via threats, incentives, or manipulation) to achieve egocentric success.',
      distractorAnalysis: {
        0: {
          trapName: 'Sphere Isolation Error',
          whyTempting: 'Habermas analyzes differentiated value spheres (science, law, art).',
          refutation: 'Communicative action is fundamental to everyday lifeworld coordination, politics, and law—not confined to aesthetics.',
        },
        1: {
          trapName: 'Moral-Legal Conflation',
          whyTempting: 'Manipulation sounds illicit.',
          refutation: 'Strategic bargaining and market competition are legally permitted forms of success-oriented action.',
        },
        2: {
          trapName: 'Fact-Value Exclusion',
          whyTempting: 'Communicative ethics sounds purely normative.',
          refutation: 'Propositional *truth* about the objective world is explicitly the first of Habermas\'s three universal validity claims.',
        },
      },
    },
    {
      id: 'rec-q08',
      number: 8,
      tier: 'Basic',
      topic: 'Foucault: Panopticism',
      sourceAnchor: 'Michel Foucault, Discipline and Punish (1975), Part 3, Ch. 3',
      stem: 'Why does Michel Foucault treat Jeremy Bentham\'s architectural "Panopticon" as the diagram of modern disciplinary power?',
      options: [
        'Because it symbolizes absolute monarchs executing rebels in public spectacles',
        'Because asymmetrical visibility ("seen without seeing") induces subjects to internalize surveillance and police themselves automatically',
        'Because it eliminates all prisons in favor of purely communicative dialogue',
        'Because it restricts power exclusively to sovereign state legislatures',
      ],
      correctIndex: 1,
      correctExplanation:
        'In the Panopticon, prisoners never know when the central tower observer is watching; consequently, inmates assume permanent visibility and become the principle of their own subjection, generalizing across schools, hospitals, barracks, and factories.',
      distractorAnalysis: {
        0: {
          trapName: 'Sovereign-Spectacle Reversal',
          whyTempting: 'Discipline and Punish opens with the gruesome 1757 public execution of Damiens.',
          refutation: 'Foucault uses Damiens as the *contrast* case of sovereign spectacle before modern disciplinary panopticism replaced it.',
        },
        2: {
          trapName: 'Habermasian Intrusion',
          whyTempting: 'Prison reform sounded humane in the 18th century.',
          refutation: 'Panopticism represents covert normalization and surveillance, not communicative dialogue.',
        },
        3: {
          trapName: 'State-Centric Reduction',
          whyTempting: 'Prisons are state institutions.',
          refutation: 'Foucault insists disciplinary power is "capillary," operating across non-state clinics, workshops, and schools.',
        },
      },
    },
    {
      id: 'rec-q09',
      number: 9,
      tier: 'Basic',
      topic: 'Butler: Gender Performativity',
      sourceAnchor: 'Judith Butler, Gender Trouble (1990), Ch. 1 & 3',
      stem: 'What does Judith Butler mean by claiming that gender is "performative"?',
      options: [
        'Gender is constituted through the stylized repetition of acts over time—there is no pre-existing gendered "doer" behind the deed',
        'Gender is an innate biological essence expressed outward through social behavior',
        'Gender exists exclusively inside theatrical stage productions',
        'Biological sex is an unconstructed natural foundation upon which culture freely paints gender roles',
      ],
      correctIndex: 0,
      correctExplanation:
        'Adapting Nietzsche\'s claim that there is no "being" behind doing, Butler argues gender is an effect retroactively stabilized by repeated bodily gestures, enactments, and discourses under regulatory norms.',
      distractorAnalysis: {
        1: {
          trapName: 'Expressive Model Trap',
          whyTempting: 'Ordinary speech treats behavior as "expressing" an inner identity.',
          refutation: 'Butler explicitly contrasts *performative* (productive of the illusion of an interior core) against *expressive* models.',
        },
        2: {
          trapName: 'Literal Stage Misreading',
          whyTempting: 'Butler discusses drag performances in Ch. 3.',
          refutation: 'Butler cites drag as an illuminating parody of everyday gender performativity, not its sole locus.',
        },
        3: {
          trapName: 'Classical Sex/Gender Binary Retention',
          whyTempting: 'Second-wave feminism separated biological "sex" from cultural "gender."',
          refutation: 'Butler\'s radical move in Gender Trouble is to argue that "sex" itself is already discursively produced as a foundational effect of gender norms.',
        },
      },
    },
    {
      id: 'rec-q10',
      number: 10,
      tier: 'Basic',
      topic: 'Quine: Web of Belief',
      sourceAnchor: 'W.V.O. Quine, "Two Dogmas of Empiricism" (1951), §6',
      stem: 'In Quine\'s metaphor of total knowledge as a "man-made fabric" or web of belief, how do logical and mathematical laws relate to empirical experience?',
      options: [
        'They float completely outside the web in a Platonic realm immune to empirical pressure',
        'They are strictly analytic truths guaranteed by Carnapian semantical rules',
        'They sit on the outermost sensory periphery and change with every glance',
        'They lie near the center of the web—highly protected from revision for pragmatic conservatism, yet not in principle immune from revision',
      ],
      correctIndex: 3,
      correctExplanation:
        'Quine writes that total science is a field of force whose boundary conditions are experience; logical laws lie deep inside, so we rarely revise them because doing so reverberates everywhere—yet even the law of excluded middle could be revised (as in quantum logic).',
      distractorAnalysis: {
        0: {
          trapName: 'Platonist Immunity',
          whyTempting: 'Quine is famously a mathematical Platonist of sorts (indispensability argument).',
          refutation: 'Even on Quine\'s indispensability view, mathematical posits remain continuous with natural science and revisable in principle.',
        },
        1: {
          trapName: 'Carnapian Relapse',
          whyTempting: 'Carnap defended analyticity via linguistic frameworks.',
          refutation: '"Two Dogmas" explicitly rejects Carnap\'s semantical-rule defense of analyticity.',
        },
        2: {
          trapName: 'Center-Periphery Inversion',
          whyTempting: 'Holism puts all statements on one continuum.',
          refutation: 'Observation sentences sit at the periphery; logic and mathematics occupy the maximally entrenched center.',
        },
      },
    },
    {
      id: 'rec-q11',
      number: 11,
      tier: 'Basic',
      topic: 'Wittgenstein: Meaning as Use',
      sourceAnchor: 'Ludwig Wittgenstein, Philosophical Investigations (1953), §43',
      stem: 'What does Wittgenstein propose in Philosophical Investigations §43 for a large class of cases of the word "meaning"?',
      options: [
        'The meaning of a word is the physical object it stands for in the Tractarian world',
        'The meaning of a word is the private neurological state accompanying utterance',
        'The meaning of a word is its use in the language',
        'Words lack meaning entirely outside formal predicate calculus',
      ],
      correctIndex: 2,
      correctExplanation:
        'Rejecting the Augustinian picture (word = name of object), Wittgenstein famously writes: "For a large class of cases—though not for all—in which we employ the word \'meaning\' it can be defined thus: the meaning of a word is its use in the language."',
      distractorAnalysis: {
        0: {
          trapName: 'Early-Wittgenstein Swap',
          whyTempting: 'The Tractatus championed a picture/referential theory.',
          refutation: 'Philosophical Investigations opens by repudiating that referential-naming picture.',
        },
        1: {
          trapName: 'Psychologism Trap',
          whyTempting: 'Cognitive psychology studies brain states during speech.',
          refutation: 'Wittgenstein insists meaning is public rule-governed *use*, not an inner mental or neural accompaniment.',
        },
        3: {
          trapName: 'Formalist Restriction',
          whyTempting: 'Logical positivists privileged formal calculus.',
          refutation: 'Wittgenstein celebrates the rich diversity of everyday language-games (commanding, joking, thanking, praying).',
        },
      },
    },
    {
      id: 'rec-q12',
      number: 12,
      tier: 'Basic',
      topic: 'Foucault: Biopower',
      sourceAnchor: 'Michel Foucault, The History of Sexuality, Vol. 1 (1976), Part 5',
      stem: 'How does Michel Foucault contrast modern "biopower" with classical sovereign power?',
      options: [
        'Sovereign power relied on demographic statistics, whereas biopower relies solely on public torture',
        'Sovereign power was the right to "take life or let live," whereas biopower seeks to "foster life or disallow it to the point of death"',
        'Biopower abolishes all state institutions in favor of anarchist communes',
        'Sovereign power regulated sexuality through medical clinics, whereas biopower ignores the body',
      ],
      correctIndex: 1,
      correctExplanation:
        'In *History of Sexuality Vol. 1*, Foucault marks the threshold of modernity when power shifts from deductive sovereign seizure ("make die and let live") to administering, optimizing, and regulating biological life ("make live and let die").',
      distractorAnalysis: {
        0: {
          trapName: 'Historical Inversion',
          whyTempting: 'Both poles appear in Foucault\'s contrast.',
          refutation: 'Demographic statistics belong to modern *biopolitics*, whereas public torture belonged to *sovereign* spectacle.',
        },
        2: {
          trapName: 'Utopian Confabulation',
          whyTempting: '"Bio-" can sound naturalistic or emancipatory.',
          refutation: 'Biopower is a pervasive modern mode of state and institutional governance, not anarchist liberation.',
        },
        3: {
          trapName: 'Anatomo-Politics Erasure',
          whyTempting: 'Biopower operates at the population level.',
          refutation: 'Foucault explicitly defines biopower as two-poled: anatomo-politics of the individual body *plus* biopolitics of the population.',
        },
      },
    },
    // ==================== INTERMEDIATE (Q13-Q25) ====================
    {
      id: 'rec-q13',
      number: 13,
      tier: 'Intermediate',
      topic: 'Quine: Indeterminacy of Translation',
      sourceAnchor: 'W.V.O. Quine, Word and Object (1960), Ch. 2',
      stem: 'What does Quine\'s "Gavagai" thought experiment in radical translation demonstrate?',
      options: [
        'A field linguist can uniquely decode native ontology by pointing carefully at rabbits',
        'Children learn language by consulting an innate Chomskyan universal lexicon',
        'Foreign languages lack nouns and consist solely of verbs',
        'Because multiple incompatible analytical hypotheses ("rabbit," "undetached rabbit part," "rabbit stage") fit the exact same stimulus conditions, translation and reference are indeterminate',
      ],
      correctIndex: 3,
      correctExplanation:
        'Even if a native assents to "Gavagai" in every sensory circumstance where a rabbit appears, sensory stimulus meaning cannot distinguish "rabbit" from "undetached rabbit part" or "temporal rabbit-stage" without an imposed, non-unique apparatus of individuation.',
      distractorAnalysis: {
        0: {
          trapName: 'Ostensive Certainty Myth',
          whyTempting: 'Pointing seems to fix concrete objects directly.',
          refutation: 'Quine\'s whole point is that ostension of a rabbit simultaneously ostends rabbit parts and rabbit stages.',
        },
        1: {
          trapName: 'Chomskyan Confusion',
          whyTempting: 'Quine and Chomsky famously debated language acquisition.',
          refutation: 'Chomsky\'s nativism is Quine\'s foil; Quine argues there is no objective "fact of the matter" about determinate reference underneath speech dispositions.',
        },
        2: {
          trapName: 'Linguistic Exoticism',
          whyTempting: 'Some radical-translation examples mention unfamiliar grammar.',
          refutation: 'The indeterminacy holds for *any* two languages (even English-to-English!) because ontology is underdetermined by behavioral evidence.',
        },
      },
    },
    {
      id: 'rec-q14',
      number: 14,
      tier: 'Intermediate',
      topic: 'Quine: Epistemology Naturalized',
      sourceAnchor: 'W.V.O. Quine, "Epistemology Naturalized" (1969)',
      stem: 'What role does Quine assign to epistemology after the failure of Carnap\'s rational reconstruction?',
      options: [
        'Epistemology falls into place as a chapter of empirical psychology—studying how meager sensory input produces torrential scientific output',
        'Epistemology must return to Cartesian indubitable first philosophy',
        'Epistemology becomes purely a branch of speculative metaphysics',
        'Epistemology must be abandoned completely because empirical science is irrational',
      ],
      correctIndex: 0,
      correctExplanation:
        'Because "the Humean predicament is the human predicament" and translational reduction of science to sense-data failed, Quine urges giving up Cartesian foundationalism: use psychology and natural science themselves to study how human cognition constructs theory from sensory stimulation.',
      distractorAnalysis: {
        1: {
          trapName: 'Foundationalist Regression',
          whyTempting: 'Traditional epistemology aims to validate science from outside science.',
          refutation: 'Quine explicitly declares "no first philosophy" prior to natural science.',
        },
        2: {
          trapName: 'Metaphysical Shift',
          whyTempting: 'Quine also wrote "On What There Is."',
          refutation: 'Naturalized epistemology turns specifically to *empirical psychology*, not a priori metaphysics.',
        },
        3: {
          trapName: 'Skeptical Nihilism',
          whyTempting: 'Abandoning foundationalism sounds like skepticism.',
          refutation: 'Quine retains epistemology within science rather than dismissing scientific inquiry as irrational.',
        },
      },
    },
    {
      id: 'rec-q15',
      number: 15,
      tier: 'Intermediate',
      topic: 'Wittgenstein: Private Language Argument',
      sourceAnchor: 'Ludwig Wittgenstein, Philosophical Investigations (1953), §§243–258, 293',
      stem: 'In Philosophical Investigations §258, why does Wittgenstein argue that a diarist cannot establish a strictly private sign "S" for a recurring inner sensation?',
      options: [
        'Because human memory is biologically incapable of recalling feelings for more than five minutes',
        'Because sensations do not exist and behaviorism proves pain is merely wincing',
        'Because without an independent public criterion of correctness, "whatever is going to seem right to me is right"—collapsing the distinction between following a rule and merely thinking one is',
        'Because English dictionaries forbid inventing new alphabetical symbols',
      ],
      correctIndex: 2,
      correctExplanation:
        'A private ostensive definition ("I concentrate my attention on the sensation and write S") lacks any independent check; memory alone cannot validate itself without circularity, so there is no genuine right or wrong usage.',
      distractorAnalysis: {
        0: {
          trapName: 'Empirical-Memory Misreading',
          whyTempting: '§258 mentions relying on memory.',
          refutation: 'Wittgenstein\'s argument is *conceptual* (lack of an independent criterion), not an empirical claim about poor human memory.',
        },
        1: {
          trapName: 'Crude Behaviorist Trap',
          whyTempting: 'Critics constantly accuse Wittgenstein of denying inner pain.',
          refutation: 'In §304 Wittgenstein explicitly denies behaviorism ("It is not a something, but not a nothing either!"). Pain is real, just not named via private ostension.',
        },
        3: {
          trapName: 'Conventionalist Triviality',
          whyTempting: 'Public rules involve convention.',
          refutation: 'A code anyone else *could* learn (a personal diary cipher) is not what Wittgenstein means by a logically "private language."',
        },
      },
    },
    {
      id: 'rec-q16',
      number: 16,
      tier: 'Intermediate',
      topic: 'Sellars: Space of Reasons',
      sourceAnchor: 'Wilfrid Sellars, "Empiricism and the Philosophy of Mind" (1956), §36',
      stem: 'What does Wilfrid Sellars mean by saying that characterizing a state as knowledge places it in "the logical space of reasons"?',
      options: [
        'Knowledge is identical to neurochemical firing inside the prefrontal cortex',
        'Epistemic attribution is normative—placing a claim in the practice of justifying and being able to justify what one says, rather than giving an empirical causal description',
        'Only deductive mathematical proofs count as genuine knowledge',
        'Observational reports require no reliability or environmental interaction',
      ],
      correctIndex: 1,
      correctExplanation:
        'Sellars separates causal explanation from epistemic justification: to know "this is green" requires not merely reacting reliably to green light (like a parrot or thermostat), but grasping concepts and inferential/evidential relations in the normative space of reasons.',
      distractorAnalysis: {
        0: {
          trapName: 'Naturalistic Fallacy in Epistemology',
          whyTempting: 'Naturalism tries to reduce justification to causation.',
          refutation: 'Sellars explicitly warns that reducing epistemic justification to natural description commits the epistemic equivalent of the naturalistic fallacy.',
        },
        2: {
          trapName: 'Rationalist Overreach',
          whyTempting: '"Space of reasons" sounds inferential.',
          refutation: 'Sellars affirms non-inferential *observational* knowledge—provided the reporter possesses concepts and reliability, not that every belief is deduced.',
        },
        3: {
          trapName: 'Coherentist Frictionless-Spinning Trap',
          whyTempting: 'Emphasizing reasons over raw givens can sound cut off from the world.',
          refutation: 'Sellars insists observational reports also require *causal reliability* ("authority" + reliable responsiveness), avoiding pure frictionless coherentism.',
        },
      },
    },
    {
      id: 'rec-q17',
      number: 17,
      tier: 'Intermediate',
      topic: 'Kripke: Necessary A Posteriori & Contingent A Priori',
      sourceAnchor: 'Saul Kripke, Naming and Necessity (1980), Lectures I & III',
      stem: 'Which pair correctly exemplifies Kripke\'s distinction between the "necessary a posteriori" and the "contingent a priori"?',
      options: [
        'Necessary a posteriori: "Hesperus is Phosphorus" (or "Gold has atomic number 79"); Contingent a priori: "The standard meter bar S is one meter long at t₀" (as stipulated by the reference-fixer)',
        'Necessary a posteriori: "All bachelors are unmarried"; Contingent a priori: "Water is H₂O"',
        'Necessary a posteriori: "2 + 2 = 4"; Contingent a priori: "Cats are mammals"',
        'Both categories are empty because every necessary truth is a priori',
      ],
      correctIndex: 0,
      correctExplanation:
        'Because "Hesperus" and "Phosphorus" rigidly designate Venus, their identity holds in all possible worlds (necessary) though discovered astronomically (a posteriori). Conversely, fixing "one meter" by Stick S at t₀ lets the stipulator know "S is 1m at t₀" a priori, though S could contingently have been heated to another length.',
      distractorAnalysis: {
        1: {
          trapName: 'Category Swap',
          whyTempting: 'Contains classic examples from the literature.',
          refutation: '"Bachelors are unmarried" is analytic/a priori, and "Water is H₂O" is necessary a posteriori, not contingent.',
        },
        2: {
          trapName: 'Classical Alignment',
          whyTempting: '"2+2=4" is necessary a priori; "cats are mammals" looks empirical.',
          refutation: 'Neither example illustrates the non-classical cross-classifications Kripke introduced (and for Kripke, biological/kind essences are actually necessary a posteriori).',
        },
        3: {
          trapName: 'Pre-Kripkean Dogma',
          whyTempting: 'Kant and positivists treated necessity and apriority as coextensive.',
          refutation: 'Kripke\'s central achievement in Naming and Necessity is prying metaphysical modality apart from epistemology.',
        },
      },
    },
    {
      id: 'rec-q18',
      number: 18,
      tier: 'Intermediate',
      topic: 'Kripke: Causal-Historical Reference',
      sourceAnchor: 'Saul Kripke, Naming and Necessity (1980), Lecture II',
      stem: 'According to Kripke\'s causal-historical picture, how does an ordinary speaker successfully refer to Richard Feynman using the name "Feynman" even if they know only "a famous physicist" (unable to distinguish him from Gell-Mann)?',
      options: [
        'By mentally grasping a uniquely identifying cluster of descriptions about Feynman\'s Nobel work',
        'They fail to refer to anyone at all until they learn Feynman\'s unique biography',
        'By stipulating a brand-new private baptism of Feynman in their own mind',
        'By standing at the end of a historical chain of communication tracing back to an initial baptism of Feynman, intending to use the name with the same reference as those from whom they heard it',
      ],
      correctIndex: 3,
      correctExplanation:
        'Kripke stresses that speakers borrow reference socially along a causal chain rooted in initial baptism, needing only the minimal intention to preserve the reference of the speakers from whom they acquired the name.',
      distractorAnalysis: {
        0: {
          trapName: 'Searle Cluster-Descriptivism',
          whyTempting: 'John Searle refined descriptivism into a weighted cluster of descriptions.',
          refutation: 'Kripke uses the Feynman/Gell-Mann example precisely to show a speaker can refer successfully *without* any uniquely identifying description.',
        },
        1: {
          trapName: 'Epistemic Gatekeeping',
          whyTempting: 'Descriptivism demands uniquely identifying knowledge.',
          refutation: 'Kripke proves semantic reference succeeds even under profound epistemic ignorance.',
        },
        2: {
          trapName: 'Re-Baptism Confusion',
          whyTempting: 'Initial baptism is part of Kripke\'s theory.',
          refutation: 'Ordinary speakers participate in reference-preserving links, not independent private baptisms.',
        },
      },
    },
    {
      id: 'rec-q19',
      number: 19,
      tier: 'Intermediate',
      topic: 'Parfit: Non-Identity Problem',
      sourceAnchor: 'Derek Parfit, Reasons and Persons (1984), Ch. 16',
      stem: 'Why does Parfit\'s "14-year-old girl" case (or the Depletion policy) pose a puzzle for standard harm-based morality?',
      options: [
        'Because the child born to the 14-year-old has a life worse than nothing (unworth living)',
        'Because had the girl waited until adulthood, a numerically *different* child would have been conceived—so the actual child (whose life is worth living) is not made worse off by her choice to conceive early',
        'Because future generations have zero moral standing in consequentialism',
        'Because Parfit believes teenagers always make optimal parenting decisions',
      ],
      correctIndex: 1,
      correctExplanation:
        'On the Time-Dependence Claim, waiting years means different egg and sperm fuse; thus conceiving now does not harm *that* child (who would not otherwise exist), yet intuitively we still judge waiting morally better.',
      distractorAnalysis: {
        0: {
          trapName: 'Wrongful-Life Threshold Error',
          whyTempting: 'If a life were pure torture, existence itself could be a harm.',
          refutation: 'Parfit explicitly stipulates the child has a decent life worth living—making the puzzle sharper.',
        },
        2: {
          trapName: 'Presentist Discounting',
          whyTempting: 'Some economists heavily discount future utility.',
          refutation: 'Parfit insists future people have full equal moral weight; the puzzle concerns *person-affecting* comparative harm.',
        },
        3: {
          trapName: 'Evaluative Inversion',
          whyTempting: 'The argument shows no specific child is harmed.',
          refutation: 'Parfit explicitly shares the intuition that she *ought* to wait—using the mismatch to refute narrow person-affecting ethics.',
        },
      },
    },
    {
      id: 'rec-q20',
      number: 20,
      tier: 'Intermediate',
      topic: 'Frankfurt: Freedom of Action vs. Freedom of Will',
      sourceAnchor: 'Harry G. Frankfurt, "Freedom of the Will and the Concept of a Person" (1971)',
      stem: 'In Frankfurt\'s hierarchical theory, how can someone possess "freedom of action" yet lack "freedom of the will"?',
      options: [
        'By being locked in a room while wanting to leave',
        'By having no desires whatsoever',
        'By acting unimpeded on their strongest first-order desire (e.g., an unwilling addict taking the drug) while wishing at the second-order level that a different desire (abstinence) were their effective will',
        'By acting purely out of rational second-order volitions with no external obstacles',
      ],
      correctIndex: 2,
      correctExplanation:
        'The unwilling addict acts freely in the shallow sense of doing what he wants at the first order (taking the drug without physical coercion), yet lacks freedom of the will because he fails to have the will he wants to have (his second-order volition is defeated).',
      distractorAnalysis: {
        0: {
          trapName: 'Locked-Room Swap',
          whyTempting: 'Frankfurt uses a locked room in his 1969 paper (or Locke\'s locked-room example).',
          refutation: 'Being locked in a room removes *freedom of action* (ability to leave), not specifically freedom of the will.',
        },
        1: {
          trapName: 'Stoic Apathy Confabulation',
          whyTempting: 'Having no desires avoids conflict.',
          refutation: 'An agent with no desires lacks any will at all, rather than illustrating freedom of action without freedom of will.',
        },
        3: {
          trapName: 'Full-Freedom Description',
          whyTempting: 'Uses Frankfurt\'s exact terms.',
          refutation: 'Acting unimpeded on a first-order will endorsed by second-order volitions defines *having* freedom of the will (like the willing addict).',
        },
      },
    },
    {
      id: 'rec-q21',
      number: 21,
      tier: 'Intermediate',
      topic: 'Habermas: Three Validity Claims',
      sourceAnchor: 'Jürgen Habermas, The Theory of Communicative Action (1981), Vol. 1, Ch. 3',
      stem: 'According to Habermas, which three implicit validity claims are raised whenever a speaker performs a communicative speech act?',
      options: [
        'Empirical falsifiability, logical tautology, and aesthetic sublimity',
        'Literal meaning, metaphorical resonance, and performative irony',
        'Economic efficiency, bureaucratic legality, and charismatic authority',
        'Propositional truth (objective world), normative rightness (social world), and subjective truthfulness/sincerity (subjective world)',
      ],
      correctIndex: 3,
      correctExplanation:
        'Habermas maps every communicative utterance onto three worlds: it claims *truth* about states of affairs (objective), *rightness* regarding shared norms (social), and *sincerity/truthfulness* regarding the speaker\'s inner intentions (subjective).',
      distractorAnalysis: {
        0: {
          trapName: 'Popperian/Positivist Mixing',
          whyTempting: 'Falsifiability and tautology are standard philosophy-of-science criteria.',
          refutation: 'Habermas rejects restricting rationality to empirical-analytic validity.',
        },
        1: {
          trapName: 'Literary Criticism Drift',
          whyTempting: 'Speech-act theory intersects aesthetics (Derrida/Butler).',
          refutation: 'Habermas anchors discourse ethics in truth, rightness, and sincerity, not irony.',
        },
        2: {
          trapName: 'Weberian/System Confusion',
          whyTempting: 'Weberian authority types and system efficiency feature in Habermas\'s sociology.',
          refutation: 'Money/efficiency and bureaucratic power belong to *system* steering media, not communicative validity claims.',
        },
      },
    },
    {
      id: 'rec-q22',
      number: 22,
      tier: 'Intermediate',
      topic: 'Foucault: Power/Knowledge & Genealogy',
      sourceAnchor: 'Michel Foucault, Discipline and Punish (1975); "Nietzsche, Genealogy, History" (1971)',
      stem: 'What does Foucault\'s hyphenated notion "power/knowledge" (pouvoir-savoir) assert?',
      options: [
        'Power and knowledge directly imply one another: there is no power relation without the correlative constitution of a field of knowledge, nor any knowledge that does not presuppose and constitute power relations',
        'Scientific knowledge is merely intentional propaganda fabricated by politicians to deceive citizens',
        'Only powerful individuals are cognitively intelligent enough to acquire scientific truths',
        'True philosophical knowledge stands completely outside all historical institutions and practices',
      ],
      correctIndex: 0,
      correctExplanation:
        'In *Discipline and Punish*, Foucault rejects the Baconian myth that knowledge thrives only in the absence of power: clinical, criminological, and pedagogical disciplines emerge inside institutional surveillance and simultaneously authorize new practices of power.',
      distractorAnalysis: {
        1: {
          trapName: 'Crude Ideology/Propaganda Reduction',
          whyTempting: 'Power-knowledge sounds cynical like "might makes truth."',
          refutation: 'Foucault explicitly rejects reducing knowledge to conscious ideological lies; "games of truth" produce real objects and scientific disciplines.',
        },
        2: {
          trapName: 'Individual-Possession Fallacy',
          whyTempting: 'Everyday usage treats power as a personal possession.',
          refutation: 'Foucault treats power as relational and non-subjective, not an individual cognitive trait.',
        },
        3: {
          trapName: 'Enlightenment Pure-Reason Myth',
          whyTempting: 'Bacon and Kant separate disinterested inquiry from power.',
          refutation: 'That pure separation is precisely what Foucault\'s power/knowledge thesis rejects.',
        },
      },
    },
    {
      id: 'rec-q23',
      number: 23,
      tier: 'Intermediate',
      topic: 'Butler: Subversive Repetition & Citationality',
      sourceAnchor: 'Judith Butler, Gender Trouble (1990) & Bodies That Matter (1993)',
      stem: 'If gender performativity is compelled by regulatory norms rather than freely chosen, where does Judith Butler locate the possibility of political agency and subversion?',
      options: [
        'In escaping language completely to recover an authentic, pre-discursive biological self',
        'In passing legislation banning all theatrical drag performances',
        'Inside the *necessity* of ongoing repetition itself: because norms must be continually cited and reiterated to persist, parody and citational misfires can expose their contingency and resignify them',
        'In replacing gender norms with purely economic class categories',
      ],
      correctIndex: 2,
      correctExplanation:
        'Because gender has no ontological foundation outside its ongoing reiterations, it is perpetually vulnerable to "trouble": subversive repetition (like drag or queer resignification) reveals that even "original" heteronormative gender is an imitation without an original.',
      distractorAnalysis: {
        0: {
          trapName: 'Pre-Discursive Nostalgia',
          whyTempting: 'Liberation movements often appeal to an authentic inner self.',
          refutation: 'Butler explicitly critiques appeals to a pre-discursive "before the law" sexed nature as illusory.',
        },
        1: {
          trapName: 'Political Inversion',
          whyTempting: 'Drag appears in Butler\'s analysis.',
          refutation: 'Butler analyzes drag as exposing gender\'s imitative structure, never advocating banning it.',
        },
        3: {
          trapName: 'Orthodox Marxist Reduction',
          whyTempting: 'Critical theory often prioritizes class.',
          refutation: 'Butler insists gender/sex norms cannot be collapsed into base-superstructure economics.',
        },
      },
    },
    {
      id: 'rec-q24',
      number: 24,
      tier: 'Intermediate',
      topic: 'Frankfurt: PAP & Compatibilism',
      sourceAnchor: 'Harry G. Frankfurt, "Alternate Possibilities and Moral Responsibility" (1969)',
      stem: 'Why are "Frankfurt-style counterexamples" (Black and Jones) so consequential for the free-will debate?',
      options: [
        'They prove causal determinism is physically true at the quantum level',
        'They undermine a central incompatibilist premise—that moral responsibility requires the ability to do otherwise—opening space for "semicompatibilism"',
        'They show that coercive brainwashing never diminishes moral blame',
        'They refute compatibilism by proving humans possess libertarian agent-causation',
      ],
      correctIndex: 1,
      correctExplanation:
        'Traditional incompatibilists argued: if determinism is true, no one can do otherwise; by PAP, no one is responsible. By refuting PAP, Frankfurt allows compatibilists (and semicompatibilists like Fischer) to defend responsibility even without alternative possibilities.',
      distractorAnalysis: {
        0: {
          trapName: 'Physics Drift',
          whyTempting: 'Free will debates sometimes invoke quantum indeterminism.',
          refutation: 'Frankfurt cases are purely conceptual thought experiments about responsibility, independent of physics.',
        },
        2: {
          trapName: 'Intervention Confusion',
          whyTempting: 'Black implants a brain device in Jones.',
          refutation: 'Jones is responsible *only because Black\'s device never activates*; had Black triggered it to force Jones, Jones would *not* be responsible.',
        },
        3: {
          trapName: 'Libertarian Inversion',
          whyTempting: 'Libertarians strongly engage Frankfurt cases.',
          refutation: 'Frankfurt cases bolster compatibilism against libertarian PAP requirements, not vice versa.',
        },
      },
    },
    {
      id: 'rec-q25',
      number: 25,
      tier: 'Intermediate',
      topic: 'Habermas: Colonization of the Lifeworld',
      sourceAnchor: 'Jürgen Habermas, The Theory of Communicative Action (1981), Vol. 2',
      stem: 'In Habermas\'s social theory, what happens when "system" imperatives "colonize the lifeworld"?',
      options: [
        'Steering media of money and administrative power (juridification/monetization) intrude into domains like family, education, and public culture that require communicative mutual understanding, generating meaning and legitimacy crises',
        'Citizens abolish markets and return to subsistence barter',
        'Scientific laboratories adopt ideal speech norms over experimental measurement',
        'Constitutional courts forbid private corporations from lobbying legislators',
      ],
      correctIndex: 0,
      correctExplanation:
        'Habermas differentiates system (economy/state coordinated by money and power) from lifeworld (cultural reproduction, social integration, socialization coordinated by communicative reason). Pathology arises when monetized or bureaucratic logic displaces communicative consensus in lifeworld spheres.',
      distractorAnalysis: {
        1: {
          trapName: 'Anti-System Primitivism',
          whyTempting: 'Critiquing markets sounds anti-modern.',
          refutation: 'Habermas accepts functional economic/administrative systems as indispensable in complex societies; he opposes only their *overreach* into lifeworld reproduction.',
        },
        2: {
          trapName: 'Science Inversion',
          whyTempting: 'Truth claims belong to communicative discourse.',
          refutation: 'Colonization moves from *system* (money/power) into *lifeworld*, not from discourse into lab instrumentation.',
        },
        3: {
          trapName: 'Legal-Reform Narrowing',
          whyTempting: 'Lobbying involves money entering politics.',
          refutation: 'Habermas\'s concept specifically diagnoses structural monetization and juridification inside everyday symbolic reproduction (schools, welfare, family).',
        },
      },
    },
    // ==================== ADVANCED (Q26-Q38) ====================
    {
      id: 'rec-q26',
      number: 26,
      tier: 'Advanced',
      topic: 'Wittgenstein §201 vs. Kripkenstein',
      sourceAnchor: 'Ludwig Wittgenstein, Philosophical Investigations §201; Saul Kripke, Wittgenstein on Rules and Private Language (1982)',
      stem: 'How does Saul Kripke\'s "plus vs. quus" skeptical paradox differ from Wittgenstein\'s own resolution in Philosophical Investigations §201?',
      options: [
        'Kripke concludes there is a Cartesian mental fact fixing "plus," whereas Wittgenstein argues no rule can ever be followed',
        'Kripke applies the paradox only to moral terms, whereas Wittgenstein applies it only to geometry',
        'Kripke concedes the skeptic\'s premise that no fact determines meaning and proposes a "skeptical solution" (community assertability conditions), whereas §201 rejects the paradox\'s assumption that grasping a rule must be an interpretation',
        'Both agree that biological brain dispositions cleanly solve the paradox without appeal to social practice',
      ],
      correctIndex: 2,
      correctExplanation:
        'In §201, Wittgenstein says the paradox arises from a misunderstanding: "there is a way of grasping a rule which is *not* an interpretation," shown in public practice. Kripke instead accepts the skeptical conclusion (no truth-making meaning-fact exists) and replaces truth conditions with community-grounded assertability conditions.',
      distractorAnalysis: {
        0: {
          trapName: 'Double Distortion',
          whyTempting: 'Both texts deal with rule-following skepticism.',
          refutation: 'Kripke explicitly refutes Cartesian mental facts of meaning, and Wittgenstein affirms that rule-following genuinely exists in practice.',
        },
        1: {
          trapName: 'Domain Restriction Error',
          whyTempting: 'Wittgenstein uses a mathematical sequence (+2) and Kripke uses addition (plus/quus).',
          refutation: 'Both intend the rule-following argument to generalize across *all* linguistic meaning and concepts.',
        },
        3: {
          trapName: 'Dispositionalist Error',
          whyTempting: 'Dispositionalism is the most common attempted straight solution.',
          refutation: 'Kripke devotes Chapter 2 specifically to *refuting* dispositionalism because dispositions are finite and non-normative.',
        },
      },
    },
    {
      id: 'rec-q27',
      number: 27,
      tier: 'Advanced',
      topic: 'Kripkenstein Against Dispositionalism',
      sourceAnchor: 'Saul Kripke, Wittgenstein on Rules and Private Language (1982), Ch. 2',
      stem: 'Why does Kripke\'s rule-following skeptic reject the dispositionalist reply ("By \'+\' I meant addition because I am *disposed* to answer 125 to 68 + 57")?',
      options: [
        'Because humans never make arithmetic errors when tired',
        'Because Kripke rejects all causal processes in philosophy of language',
        'Because mathematical addition is strictly an empirical generalization about pebbles',
        'Because dispositions are finite (there are numbers too huge to compute) and purely descriptive—they tell us what we *would* do (including systematic mistakes), not what we *ought* to do',
      ],
      correctIndex: 3,
      correctExplanation:
        'Kripke raises three fatal problems for dispositionalism: finitude (my dispositions give out for astronomical numbers), systematic error (someone disposed to forget carrying errs relative to what they mean), and above all *normativity*—meaning justifies what answer I *ought* to give.',
      distractorAnalysis: {
        0: {
          trapName: 'Competence-Error Inversion',
          whyTempting: 'Mistakes happen when tired.',
          refutation: 'Precisely *because* people make systematic mistakes, disposition ≠ normative correctness.',
        },
        1: {
          trapName: 'Causal-Theory Contradiction',
          whyTempting: 'Dispositions are causal.',
          refutation: 'Kripke famously authored the causal theory of *reference* in 1972; in 1982 he targets causal *dispositions* only as inadequate to ground *meaning-normativity*.',
        },
        2: {
          trapName: 'Millian Empiricism Import',
          whyTempting: 'J.S. Mill treated arithmetic as empirical.',
          refutation: 'The skeptical paradox concerns semantic normativity of meaning, not Millian philosophy of math.',
        },
      },
    },
    {
      id: 'rec-q28',
      number: 28,
      tier: 'Advanced',
      topic: 'Sellars: The Myth of Jones',
      sourceAnchor: 'Wilfrid Sellars, "Empiricism and the Philosophy of Mind" (1956), §§48–63',
      stem: 'Why does Wilfrid Sellars invent the fictional "Myth of Jones" (our Rylean ancestors discovering inner thoughts and sense impressions)?',
      options: [
        'To show how inner episodes (thoughts and impressions) can be legitimately posited as theoretical models—originally modeled on overt speech—without treating them as epistemically "Given" foundations',
        'To prove that inner mental states do not exist (eliminative materialism)',
        'To argue that Cartesian dualism is historically innate in all human cultures',
        'To demonstrate that behaviorism successfully reduces all thoughts to muscle twitches',
      ],
      correctIndex: 0,
      correctExplanation:
        'Sellars steers between Rylean logical behaviorism and Cartesian Givenness: "Jones" introduces thoughts as inner, non-behavioral theoretical entities modeled on overt linguistic episodes, which people then learn to self-ascribe directly—showing private reliability doesn\'t require foundational Givenness.',
      distractorAnalysis: {
        1: {
          trapName: 'Churchland-Rorty Retrojection',
          whyTempting: 'Sellars influenced Rorty and Churchland\'s eliminativism.',
          refutation: 'In the Myth of Jones, Sellars *defends* the reality of inner thoughts and impressions as genuine entities, merely denying they are pre-conceptually Given.',
        },
        2: {
          trapName: 'Cartesian Assimilation',
          whyTempting: 'Self-ascription of inner thoughts sounds Cartesian.',
          refutation: 'In Sellars\'s account, inner-episode discourse is *conceptually derivative* from public intersubjective language, reversing Descartes.',
        },
        3: {
          trapName: 'Rylean Reduction Error',
          whyTempting: 'Sellars starts the myth with "Rylean" ancestors who lack inner-state talk.',
          refutation: 'Sellars starts there precisely to *move beyond* Rylean behaviorism by having Jones legitimately enrich their framework with inner episodes.',
        },
      },
    },
    {
      id: 'rec-q29',
      number: 29,
      tier: 'Advanced',
      topic: 'Parfit: Repugnant Conclusion',
      sourceAnchor: 'Derek Parfit, Reasons and Persons (1984), Ch. 17',
      stem: 'What does Derek Parfit\'s "Repugnant Conclusion" state against Total Utilitarianism in population ethics?',
      options: [
        'That bringing any happy child into existence is always morally wrong',
        'That for any possible population of at least ten billion people, all with a very high quality of life, there must be some much larger imaginable population whose existence would be better, even though its members have lives that are barely worth living',
        'That Average Utilitarianism demands sacrificing one miserable person to raise the mean',
        'That future people count for zero moral value after 500 years',
      ],
      correctIndex: 1,
      correctExplanation:
        'Under Total Utilitarianism (summing positive well-being across all lives), sufficiently vast numbers of drab, barely-worth-living lives ("Population Z") outscore a finite paradise ("Population A"), which Parfit finds deeply repugnant yet difficult to block without triggering other paradoxes.',
      distractorAnalysis: {
        0: {
          trapName: 'Antinatalist Confusion (Benatar)',
          whyTempting: 'Population ethics includes asymmetry arguments against procreation.',
          refutation: 'David Benatar\'s antinatalism argues existence is always a net harm; Parfit\'s Repugnant Conclusion concerns *Total* aggregation preferring quantity over quality.',
        },
        2: {
          trapName: 'Average-Principle Swap',
          whyTempting: 'Average Utilitarianism is Parfit\'s main foil in Ch. 17–19.',
          refutation: 'Average Utilitarianism avoids the Repugnant Conclusion—only to fall into other absurdities (such as refusing to add happy lives below a very high existing average).',
        },
        3: {
          trapName: 'Social-Discounting Error',
          whyTempting: 'Discounting appears in Ch. 16.',
          refutation: 'The Repugnant Conclusion compares timeless static populations A and Z regardless of temporal distance.',
        },
      },
    },
    {
      id: 'rec-q30',
      number: 30,
      tier: 'Advanced',
      topic: 'Parfit: Fission & Branching Identity',
      sourceAnchor: 'Derek Parfit, Reasons and Persons (1984), Ch. 12',
      stem: 'In Derek Parfit\'s "My Division" (cerebral hemisphere transplant into two identical decerebrated bodies), why does Parfit conclude that "identity is not what matters"?',
      options: [
        'Because after division, the original person becomes numerically identical to both survivors simultaneously',
        'Because only the left hemisphere can ever house moral personhood',
        'Because dividing the brain destroys all memories in both hemispheres instantly',
        'Because numerical identity is transitive and one-one (so I cannot be both Lefty and Righty, nor arbitrarily only one), yet I stand in Relation R to both—so double success cannot be as bad as death',
      ],
      correctIndex: 3,
      correctExplanation:
        'Since Lefty and Righty are distinct from each other, by transitivity of identity the original person cannot be identical to both; saying he is *only* one is arbitrary, and saying he dies contradicts the fact that surviving as just one (if the other failed) would count as survival. Hence Relation R, not identity, matters.',
      distractorAnalysis: {
        0: {
          trapName: 'Transitivity Violation',
          whyTempting: 'Both survivors feel like "me."',
          refutation: 'If A = B and A = C, then B = C; since Lefty and Righty lead separate lives, A cannot be numerically identical to both.',
        },
        1: {
          trapName: 'Hemispheric Asymmetry Error',
          whyTempting: 'Language centers are often left-lateralized.',
          refutation: 'Parfit explicitly constructs the thought experiment with functionally symmetrical hemispheres.',
        },
        2: {
          trapName: 'Empirical Premise Denial',
          whyTempting: 'Split-brain surgeries are complex.',
          refutation: 'Parfit stipulates equal redundant distribution across both hemispheres so full Relation R holds with both.',
        },
      },
    },
    {
      id: 'rec-q31',
      number: 31,
      tier: 'Advanced',
      topic: 'Kripke: Epistemic vs. Metaphysical Possibility (Mind-Body)',
      sourceAnchor: 'Saul Kripke, Naming and Necessity (1980), Lecture III',
      stem: 'Why does Saul Kripke argue in Lecture III of Naming and Necessity that the Mind-Brain Identity Theory ("Pain = C-fiber firing") cannot simply appeal to the analogy of "Heat = molecular motion"?',
      options: [
        'Because "heat" and "molecular motion" are both non-rigid descriptions',
        'Because neuroscience proved in 1972 that C-fibers do not exist in mammals',
        'Because in "Heat = molecular motion," the *appearance* of heat (the sensation of warmth) is contingent and distinct from molecular motion, whereas for pain, *feeling like pain* IS essential to pain—so the apparent contingency of C-fibers without pain cannot be explained away as a mere epistemic illusion',
        'Because mental states cannot be referred to by rigid designators',
      ],
      correctIndex: 2,
      correctExplanation:
        'For "heat = molecular motion," we explain away the illusion of contingency by saying a world could lack creatures feeling warmth (the epistemic mode of presentation). For pain, "pain" rigidly designates the qualitative feel itself—so there is no distinct non-painful appearance to absorb the contingency.',
      distractorAnalysis: {
        0: {
          trapName: 'Rigidity Reversal',
          whyTempting: 'Contingency suggests non-rigidity.',
          refutation: 'Kripke holds both "heat" and "molecular motion" *are* rigid designators, making their identity necessary a posteriori.',
        },
        1: {
          trapName: 'Empirical Fabrication',
          whyTempting: 'Neuroscience updates terms.',
          refutation: 'C-fibers are a standard philosopher\'s placeholder; Kripke\'s modal argument holds against *any* physical neural correlate.',
        },
        3: {
          trapName: 'Reference Inversion',
          whyTempting: 'Mental terms seem subjective.',
          refutation: 'Kripke explicitly argues "pain" *is* a rigid designator picked out by an essential phenomenal property.',
        },
      },
    },
    {
      id: 'rec-q32',
      number: 32,
      tier: 'Advanced',
      topic: 'Frankfurt: Manipulation & Guidance Control',
      sourceAnchor: 'Harry G. Frankfurt (1971) & "Three Concepts of Free Action" (1975)',
      stem: 'What classic problem does Gary Watson (and later manipulation arguments) raise against Frankfurt\'s hierarchical second-order volition account of free will?',
      options: [
        'The "Regress / Authority Problem": why does a second-order volition speak for the *real* self any more than a first-order desire, especially if the second-order volition itself was implanted by manipulation or neurosis?',
        'Second-order volitions are always subconscious and impossible to report',
        'Frankfurt ignores that humans have bodily limbs required for action',
        'Second-order volitions collapse into Quinean indeterminacy of translation',
      ],
      correctIndex: 0,
      correctExplanation:
        'Watson ("Free Agency", 1975) asks why higher-order desires carry special authority rather than simply initiating an infinite regress (requiring third-order desires) or reflecting external brainwashing; Frankfurt later replies via "wholeheartedness" and "satisfaction" (no conflict/need to ascend endlessly).',
      distractorAnalysis: {
        1: {
          trapName: 'Freudian Confusion',
          whyTempting: 'Higher-order motives can sound subconscious.',
          refutation: 'Frankfurt\'s unwilling addict is explicitly conscious of his second-order volition.',
        },
        2: {
          trapName: 'Embodiment Strawman',
          whyTempting: 'Action theory discusses physical agency.',
          refutation: 'Frankfurt explicitly distinguishes bodily freedom of action from internal freedom of the will.',
        },
        3: {
          trapName: 'Cross-Thinker Mismatch',
          whyTempting: 'Both are mid-century analytic stars.',
          refutation: 'Watson\'s regress/authority critique is unrelated to Quinean translation.',
        },
      },
    },
    {
      id: 'rec-q33',
      number: 33,
      tier: 'Advanced',
      topic: 'Habermas: Ideal Speech Situation',
      sourceAnchor: 'Jürgen Habermas, "Wahrheitstheorien" (1973) & Theory of Communicative Action (1981)',
      stem: 'What is the precise theoretical status of Habermas\'s "ideal speech situation" (symmetry of participation, absence of coercion)?',
      options: [
        'A historical golden age achieved in classical Athenian democracy',
        'A counterfactual pragmatic presupposition necessarily anticipated by speakers whenever they engage in serious argumentation—serving as a critical yardstick against distorted communication',
        'A binding United Nations treaty drafted in 1981',
        'A psychological technique for suppressing emotional disagreement during therapy',
      ],
      correctIndex: 1,
      correctExplanation:
        'Habermas stresses the ideal speech situation is neither an existing empirical reality nor a utopian blueprint to impose by force, but an unavoidable counterfactual presupposition built into argumentative discourse ("the unforced force of the better argument").',
      distractorAnalysis: {
        0: {
          trapName: 'Historical Idealization Error',
          whyTempting: 'Hannah Arendt praised the Greek polis.',
          refutation: 'Habermas explicitly treats it as an analytic-pragmatic idealization, noting Athens excluded women and enslaved people.',
        },
        2: {
          trapName: 'Institutional Literalism',
          whyTempting: 'Habermas writes extensively on international law.',
          refutation: 'The ideal speech situation is a philosophical-pragmatic concept, not a legal treaty.',
        },
        3: {
          trapName: 'Therapeutic Misreading',
          whyTempting: 'Habermas earlier compared ideology critique to psychoanalysis in Knowledge and Human Interests.',
          refutation: 'The ideal speech situation tests public rational discourse norms, not emotional suppression.',
        },
      },
    },
    {
      id: 'rec-q34',
      number: 34,
      tier: 'Advanced',
      topic: 'Foucault: Archaeology vs. Genealogy',
      sourceAnchor: 'Michel Foucault, The Archaeology of Knowledge (1969) & "Nietzsche, Genealogy, History" (1971)',
      stem: 'How does Foucault\'s later "genealogical" method (Discipline and Punish, History of Sexuality Vol. 1) extend his earlier "archaeological" method?',
      options: [
        'Archaeology excavates literal pottery shards, while genealogy studies royal family trees',
        'Genealogy abandons all concern with history in favor of Habermasian universal pragmatics',
        'Archaeology analyzes the synchronic rules governing discursive formations (epistemes), whereas genealogy traces how non-discursive power struggles, institutions, and bodily practices produce and transform those truth regimes over time',
        'Archaeology focuses on power/knowledge, while genealogy denies that power exists',
      ],
      correctIndex: 2,
      correctExplanation:
        'Archaeology (*The Order of Things*, *Archaeology of Knowledge*) maps the internal rules of what counts as sayable in a given epoch; genealogy (inspired by Nietzsche) adds dynamic *power*—showing how contingent institutional struggles and bodily disciplines generate new knowledges and subjects.',
      distractorAnalysis: {
        0: {
          trapName: 'Literal Dictionary Trap',
          whyTempting: 'Uses everyday meanings of both words.',
          refutation: 'Foucault uses both terms strictly as philosophical-historical methodologies.',
        },
        1: {
          trapName: 'Habermasian Assimilation',
          whyTempting: 'Both are European social theorists.',
          refutation: 'Genealogy is sharply opposed to universalist transhistorical rationalism.',
        },
        3: {
          trapName: 'Methodological Swap',
          whyTempting: 'Reverses the two Foucault phases.',
          refutation: 'Power/knowledge is the hallmark of Foucault\'s *genealogical* phase (1970s), not pre-power archaeology.',
        },
      },
    },
    {
      id: 'rec-q35',
      number: 35,
      tier: 'Advanced',
      topic: 'Butler: Sex/Gender Deconstruction & Heterosexual Matrix',
      sourceAnchor: 'Judith Butler, Gender Trouble (1990), Ch. 1',
      stem: 'Why does Judith Butler reject the standard feminist formula "sex is biological, gender is cultural"?',
      options: [
        'Because the very grid of intelligibility through which bodies are divided into binary "sex" is already framed by cultural norms of gender and compulsory heterosexuality (the heterosexual matrix)',
        'Because biological chromosomes and anatomy do not physically exist',
        'Because gender is strictly genetic and unchangeable',
        'Because Butler prefers returning to Aristotelian teleology',
      ],
      correctIndex: 0,
      correctExplanation:
        'Butler asks: if gender is the cultural meaning sex assumes, what is "sex" itself? She argues sex is not a mute pre-discursive bedrock upon which gender is inscribed, but is already gendered through regulatory practices demanding binary coherence among sex, gender, and desire.',
      distractorAnalysis: {
        1: {
          trapName: 'Idealism Caricature',
          whyTempting: 'Critics routinely accuse Butler of denying physical bodies.',
          refutation: 'In *Bodies That Matter*, Butler clarifies that matter and biology exist, yet their *materialization* as intelligible binary sex is always mediated by regulatory norms.',
        },
        2: {
          trapName: 'Biological Determinist Flip',
          whyTempting: 'Collapsing the distinction could go in either direction.',
          refutation: 'Butler deconstructs sex *into* discursive performativity rather than reducing gender to genetics.',
        },
        3: {
          trapName: 'Teleological Absurdity',
          whyTempting: 'Ancient philosophy treats natural kinds teleologically.',
          refutation: 'Butler is thoroughly anti-teleological and anti-essentialist.',
        },
      },
    },
    {
      id: 'rec-q36',
      number: 36,
      tier: 'Advanced',
      topic: 'Wittgenstein: Rule-Following & Custom',
      sourceAnchor: 'Ludwig Wittgenstein, Philosophical Investigations (1953), §§185, 198–202',
      stem: 'In Philosophical Investigations §185, what does the case of the pupil who continues "+2" as "1000, 1004, 1008, 1012" (insisting he is doing the same thing) show?',
      options: [
        'Elementary school math teachers fail to explain addition clearly',
        'The pupil proves that mathematics is purely subjective opinion',
        'Addition changes its mathematical rules automatically above 1,000',
        'No finite set of examples, mental formula, or isolated interpretation compels one continuation over all deviant ones by itself; following a rule presupposes training within a shared custom/institution',
      ],
      correctIndex: 3,
      correctExplanation:
        'Every finite series and every mental picture can be reinterpreted to fit the deviant continuation ("add 2 up to 1000, 4 up to 2000..."). Wittgenstein concludes rule-following is not a private cognitive rail stretching into infinity, but a public technique rooted in shared training and agreement in forms of life.',
      distractorAnalysis: {
        0: {
          trapName: 'Pedagogical Literalism',
          whyTempting: 'The example portrays a teacher and pupil.',
          refutation: 'Even an ideal teacher cannot supply infinitely many examples; the issue is conceptual, not pedagogical.',
        },
        1: {
          trapName: 'Relativist Collapse',
          whyTempting: 'Highlighting custom sounds arbitrary.',
          refutation: 'Shared agreement in judgments (§242) secures objectivity rather than making math arbitrary opinion.',
        },
        2: {
          trapName: 'Arithmetical Conventionalism Caricature',
          whyTempting: 'Wittgenstein does link mathematics to human practice.',
          refutation: 'Wittgenstein is not saying 1000 + 2 = 1004; he is examining *what makes* 1002 the right continuation.',
        },
      },
    },
    {
      id: 'rec-q37',
      number: 37,
      tier: 'Advanced',
      topic: 'Quine: Confirmation Holism & Duhem-Quine Thesis',
      sourceAnchor: 'W.V.O. Quine, "Two Dogmas" (1951); Pierre Duhem, The Aim and Structure of Physical Theory (1906)',
      stem: 'What distinguishes Quine\'s holism ("Two Dogmas") from Pierre Duhem\'s earlier holism about physics?',
      options: [
        'Duhem applied holism only to biology, whereas Quine applied it only to ethics',
        'Duhem restricted underdetermination of theory-testing to physics (treating mathematics and logic as separate), whereas Quine extended holism to *all* human knowledge, including logic and mathematics',
        'Quine held that single empirical observations decisively falsify isolated hypotheses',
        'Duhem denied that auxiliary hypotheses play any role in experiments',
      ],
      correctIndex: 1,
      correctExplanation:
        'Duhem argued a physicist never tests an isolated hypothesis without auxiliary assumptions and instruments, yet preserved logic and mathematics outside the holistic web. Quine radicalized holism across the entirety of science, mathematics, and logic.',
      distractorAnalysis: {
        0: {
          trapName: 'Subject Swap',
          whyTempting: 'Duhem was a physicist and historian of science.',
          refutation: 'Duhem analyzed physics specifically, and Quine did not restrict holism to ethics.',
        },
        2: {
          trapName: 'Naive Popperian Inversion',
          whyTempting: 'Falsificationism is a familiar philosophy of science view.',
          refutation: 'The Duhem-Quine thesis is precisely the *anti-naive-falsificationist* insight that stubborn experience can be accommodated by adjusting auxiliary premises instead of the target hypothesis.',
        },
        3: {
          trapName: 'Position Reversal',
          whyTempting: 'Misremembers who emphasized auxiliaries.',
          refutation: 'Auxiliaries are the very engine of Duhem\'s holism.',
        },
      },
    },
    {
      id: 'rec-q38',
      number: 38,
      tier: 'Advanced',
      topic: 'Foucault: Critique of the Repressive Hypothesis',
      sourceAnchor: 'Michel Foucault, The History of Sexuality, Vol. 1 (1976), Parts 1–2',
      stem: 'Why does Michel Foucault reject the "repressive hypothesis" regarding Victorian and modern Western sexuality?',
      options: [
        'Because Victorian society openly celebrated all sexual behaviors without taboo',
        'Because Freud proved that repression does not exist in individual psychology',
        'Because since the seventeenth century there has been a *discursive explosion*—confession, psychiatry, pedagogy, and demography incessantly inciting, classifying, and producing sexual identities rather than merely silencing sex',
        'Because power operates only through medieval Catholic confessionals and never modern medicine',
      ],
      correctIndex: 2,
      correctExplanation:
        'Foucault argues that framing modernity as mere Victorian censorship misses how power *multiplied* discourses on sex—inventing "the homosexual" as a species, medicalizing perversions, and tying personal truth to sexual confession.',
      distractorAnalysis: {
        0: {
          trapName: 'Empirical Denial Error',
          whyTempting: 'Rejecting "repressive hypothesis" sounds like saying Victorians weren\'t prudish.',
          refutation: 'Foucault acknowledges taboos and prohibitions existed, arguing they were localized tactical elements inside a broader *productive* apparatus of incitement to discourse.',
        },
        1: {
          trapName: 'Freudian Endorsement Trap',
          whyTempting: 'Psychoanalysis revolves around repression.',
          refutation: 'Foucault treats psychoanalysis itself as a continuation of the confessional technology of sexual truth-production, not his authority.',
        },
        3: {
          trapName: 'Historical Cutoff Error',
          whyTempting: 'Foucault traces modern confession back to the Counter-Reformation pastoral.',
          refutation: 'His explicit point is that confessional truth-extraction *migrated* into modern psychiatry, sexology, and medicine.',
        },
      },
    },
    // ==================== EXPERT (Q39-Q50) ====================
    {
      id: 'rec-q39',
      number: 39,
      tier: 'Expert',
      topic: 'Quine: Normativity Objection to Naturalized Epistemology',
      sourceAnchor: 'Jaegwon Kim, "What Is \'Naturalized Epistemology\'?" (1988); W.V.O. Quine (1969, 1990)',
      stem: 'What is Jaegwon Kim\'s celebrated critique of Quine\'s "Epistemology Naturalized" (and how does Quine respond in later works like Pursuit of Truth)?',
      options: [
        'Kim argues psychology is too mathematical, and Quine replies by endorsing Cartesian skepticism',
        'Kim argues that replacing justification with purely causal psychological description abandons the *normative* concept of knowledge/evidence altogether; Quine later replies that normative epistemology survives inside science as "engineering" (instrumental norms for predicting sensory checkpoints)',
        'Kim argues Quine was secretly a Carnapian analytic philosopher',
        'Quine concedes that logic must be abandoned in psychological laboratories',
      ],
      correctIndex: 1,
      correctExplanation:
        'Kim objects that without epistemic normativity (justified vs. unjustified belief), naturalized epistemology isn\'t epistemology at all ("changing the subject"). Quine later clarifies in *Pursuit of Truth* (1990) that naturalism retains normative epistemology as *technology/engineering*—instrumental rules for maximizing predictive success.',
      distractorAnalysis: {
        0: {
          trapName: 'Irrelevant Objection',
          whyTempting: 'Uses Cartesian terminology.',
          refutation: 'Kim\'s critique is specifically about the erasure of epistemic *normativity*, not math in psychology.',
        },
        2: {
          trapName: 'Absurd Attribution',
          whyTempting: 'Quine and Carnap were close colleagues.',
          refutation: 'Kim never calls Quine a Carnapian; Kim highlights Quine\'s break from traditional normative justification.',
        },
        3: {
          trapName: 'Anti-Logic Caricature',
          whyTempting: 'Quine allows logical revision in principle.',
          refutation: 'Quine uses classical first-order logic throughout his scientific and philosophical work.',
        },
      },
    },
    {
      id: 'rec-q40',
      number: 40,
      tier: 'Expert',
      topic: 'Sellars vs. McDowell on Perceptual Justification',
      sourceAnchor: 'Wilfrid Sellars (1956); John McDowell, Mind and World (1994)',
      stem: 'How does John McDowell\'s Pittsburgh-School development of Sellars resolve the apparent tension between empirical constraint by the world and Sellars\'s ban on the Myth of the Given?',
      options: [
        'By returning to Russellian non-conceptual sense-data as foundational premises',
        'By adopting Quinean eliminativism toward intentional content',
        'By endorsing Donald Davidson\'s claim that "nothing can count as a reason for holding a belief except another belief"',
        'By arguing that perceptual *experiences themselves* are already passively informed by conceptual capacities, so the world constrains beliefs from *within* the space of reasons rather than as an alien pre-conceptual Given',
      ],
      correctIndex: 3,
      correctExplanation:
        'Facing the oscillation between the Myth of the Given and Davidsonian frictionless coherentism, McDowell argues that conceptual capacities are already drawn into operation passively in receptivity—allowing experience to provide rational (not merely causal) constraint without invoking a non-conceptual Given.',
      distractorAnalysis: {
        0: {
          trapName: 'Foundationalist Relapse',
          whyTempting: 'McDowell wants external constraint from perception.',
          refutation: 'McDowell strictly upholds Sellars\'s rejection of non-conceptual Givenness.',
        },
        1: {
          trapName: 'Eliminativist Misread',
          whyTempting: 'Quinean naturalism also follows Sellars chronologically.',
          refutation: 'McDowell opposes "bald naturalism" precisely to preserve intentionality inside the space of reasons.',
        },
        2: {
          trapName: 'Davidsonian Coherentism Trap',
          whyTempting: 'Davidson is the other famous post-Sellarsian anti-Given thinker.',
          refutation: 'McDowell explicitly critiques Davidson\'s "only a belief can justify a belief" slogan for losing rational friction with the world.',
        },
      },
    },
    {
      id: 'rec-q41',
      number: 41,
      tier: 'Expert',
      topic: 'Foucault vs. Habermas Debate',
      sourceAnchor: 'Jürgen Habermas, The Philosophical Discourse of Modernity (1985); Michel Foucault, "What Is Enlightenment?" (1984)',
      stem: 'What is Jürgen Habermas\'s central philosophical charge against Michel Foucault\'s genealogy of power/knowledge—known as the "cryptonormativism" objection?',
      options: [
        'By treating all truth claims and rational norms as effects of power without any normative standard like communicative reason, Foucault covertly presupposes moral outrage against domination while lacking any principled ground to justify why resistance is better than submission',
        'Foucault borrows Christian natural law explicitly in every lecture',
        'Foucault focuses too narrowly on Habermas\'s own ideal speech situation',
        'Genealogy relies strictly on quantitative neoclassical economics',
      ],
      correctIndex: 0,
      correctExplanation:
        'In *The Philosophical Discourse of Modernity*, Habermas charges Foucault with a performative contradiction / cryptonormativism: Foucault\'s critique of prisons, normalization, and biopower clearly invites condemnation, yet his relativistic reduction of truth/norms to power leaves him unable to state *why* one should resist.',
      distractorAnalysis: {
        1: {
          trapName: 'Theological Fabrication',
          whyTempting: 'Foucault wrote about Christian pastoral power.',
          refutation: 'Foucault analyzes pastoral power genealogically, never endorsing Christian natural law.',
        },
        2: {
          trapName: 'Debate Reversal',
          whyTempting: 'They are paired as famous interlocutors.',
          refutation: 'Foucault criticized universalist communicative consensus; he never built his genealogy around Habermas\'s model.',
        },
        3: {
          trapName: 'Discipline Mismatch',
          whyTempting: 'Foucault lectured on neoliberalism in *The Birth of Biopolitics*.',
          refutation: 'He analyzed neoliberalism as a governmental rationality, not as his own normative methodology.',
        },
      },
    },
    {
      id: 'rec-q42',
      number: 42,
      tier: 'Expert',
      topic: 'Butler vs. Foucault on Subjectivity & Sex',
      sourceAnchor: 'Judith Butler, Gender Trouble (1990), Ch. 3 ("Subversive Bodily Acts")',
      stem: 'How does Judith Butler critically extend—and challenge—Michel Foucault\'s analysis of "sex" in her reading of Herculine Barbin\'s nineteenth-century memoirs?',
      options: [
        'She argues Foucault underestimated how thoroughly biological chromosomes determine behavior',
        'She rejects Foucault\'s genealogical method entirely in favor of Rawlsian contractarianism',
        'She charges that Foucault romanticizes Herculine\'s intersex body as a "happy limbo of a non-identity" outside the law, contradicting his own insight that sexuality and bodies are always already constituted within power/discourse',
        'She contends that medical classification played no historical role in shaping binary sex',
      ],
      correctIndex: 2,
      correctExplanation:
        'Even as Butler builds directly on Foucault\'s *History of Sexuality*, she catches Foucault slipping into an emancipatory fantasy when introducing Herculine Barbin\'s journals—treating Herculine\'s pleasure before legal-medical classification as pre-discursive, whereas Butler insists there is no outside-the-law body.',
      distractorAnalysis: {
        0: {
          trapName: 'Biological Determinism Error',
          whyTempting: 'Mentions chromosomes in gender debates.',
          refutation: 'Butler deepens anti-essentialism further than Foucault\'s Herculine reading, not toward genetic determinism.',
        },
        1: {
          trapName: 'Liberal Turn Fabrication',
          whyTempting: 'Rawls is prominent in recent political philosophy.',
          refutation: 'Butler remains squarely within post-structuralist genealogy and psychoanalytic/deconstructive critique.',
        },
        3: {
          trapName: 'Medical-Neutrality Error',
          whyTempting: 'Contrast with Foucault\'s focus on clinics.',
          refutation: 'Both Foucault and Butler stress the decisive role of medical classification in enforcing binary sex.',
        },
      },
    },
    {
      id: 'rec-q43',
      number: 43,
      tier: 'Expert',
      topic: 'Parfit: Mere Addition Paradox',
      sourceAnchor: 'Derek Parfit, Reasons and Persons (1984), Ch. 19',
      stem: 'In Derek Parfit\'s "Mere Addition Paradox," how do three seemingly intuitive premises combine to force us toward the Repugnant Conclusion?',
      options: [
        'Adding extra happy lives to an existing happy population (A → A+) without harming anyone makes things worse, unless we divide wealth equally',
        'If Mere Addition of happy lives (A+) is not worse than A; if equalizing A+ upward to a higher total/average (B) is better than A+; and if "better than" is transitive, iterating this step leads from A all the way down to Population Z',
        'Killing existing happy people increases average utility when the average is already low',
        'Non-identity guarantees that Population A and Population Z contain the exact same people',
      ],
      correctIndex: 1,
      correctExplanation:
        'Parfit shows the Repugnant Conclusion isn\'t merely a quirk of Total Utilitarianism: any theory accepting (1) Mere Addition is not worse, (2) moving from unequal A+ to a higher-total equal B is better, and (3) transitivity of "better than" slides stepwise down from A to Z.',
      distractorAnalysis: {
        0: {
          trapName: 'Premise Inversion',
          whyTempting: 'Equality and welfare conflict in A+.',
          refutation: 'The paradox precisely assumes Mere Addition is *not* worse, rather than asserting it is worse.',
        },
        2: {
          trapName: 'Average-Utilitarian Sadistic Conclusion',
          whyTempting: 'Average Utilitarianism faces a "sadistic" counterexample with miserable lives.',
          refutation: 'Killing existing people is not part of the Mere Addition sequence (which adds *new* lives worth living).',
        },
        3: {
          trapName: 'Identity Misapplication',
          whyTempting: 'Confuses Ch. 16 (Non-Identity) with Ch. 19 (Mere Addition).',
          refutation: 'Populations A and Z can be entirely non-overlapping possible worlds; identity across them is irrelevant.',
        },
      },
    },
    {
      id: 'rec-q44',
      number: 44,
      tier: 'Expert',
      topic: 'Kripke: Two-Dimensional Semantics / Contingent A Priori',
      sourceAnchor: 'Saul Kripke, Naming and Necessity (1980), Lecture I; Keith Donnellan (1977)',
      stem: 'What paradox does Keith Donnellan (and later Kripke commentators) highlight regarding Kripke\'s claim that the Parisian stipulator knows *a priori* that "Stick S is one meter long at t₀"?',
      options: [
        'Before looking at Stick S, the stipulator knows only a *metalinguistic* truth ("\'one meter\' denotes the length of S at t₀"), whereas knowing the *proposition* expressed (that S has length L) may still depend on perceiving S or knowing S exists with a length',
        'The stipulator has no way of knowing whether "meter" is an English or French word',
        'Stick S automatically shrinks to zero length in all other possible worlds',
        'Because S is rigid, "S is one meter long" must be metaphysically necessary',
      ],
      correctIndex: 0,
      correctExplanation:
        'Donnellan ("The Contingent A Priori and Rigid Designators") argued that stipulative reference-fixing yields *de dicto* knowledge that the sentence expresses a truth, without giving substantive *de re* a priori knowledge of the physical length property itself unless perceptual acquaintance is smuggled in.',
      distractorAnalysis: {
        1: {
          trapName: 'Lexical Triviality',
          whyTempting: 'Mentions Paris/French.',
          refutation: 'Language identity is irrelevant to the metaphysical/epistemic distinction.',
        },
        2: {
          trapName: 'Modal Nonsense',
          whyTempting: 'Mentions length across possible worlds.',
          refutation: 'S could have been heated or cooled to different lengths—never "shrinking to zero in all worlds."',
        },
        3: {
          trapName: 'Description Rigidity Error',
          whyTempting: '"Stick S" is rigid, and "one meter" becomes rigid.',
          refutation: '"One meter" rigidly designates *that specific length* (say, 39.37 inches), whereas Stick S only *contingently* has that length at t₀.',
        },
      },
    },
    {
      id: 'rec-q45',
      number: 45,
      tier: 'Expert',
      topic: 'Wittgenstein: Beetle in a Box',
      sourceAnchor: 'Ludwig Wittgenstein, Philosophical Investigations (1953), §293',
      stem: 'What is the point of Wittgenstein\'s "beetle in a box" analogy in Philosophical Investigations §293?',
      options: [
        'To prove that every human mind literally houses a unique private beetle',
        'To defend entomological taxonomy against Quine\'s Gavagai indeterminacy',
        'To endorse Cartesian dualism by showing inner boxes are epistemically transparent',
        'To show that if we construe the grammar of sensation-expressions (like "pain") on the model of "object and designation," the private inner object drops out of consideration as irrelevant to the public language-game',
      ],
      correctIndex: 3,
      correctExplanation:
        'If everyone had a box containing something called a "beetle" that only they could see—even if contents constantly changed or boxes were empty—the word "beetle" could not function as the name of a private object in public discourse: the private "thing" cancels out.',
      distractorAnalysis: {
        0: {
          trapName: 'Literalist Absurdity',
          whyTempting: 'Echoes the metaphor words.',
          refutation: 'It is a reductio ad absurdum of the "object-and-designation" model for private sensations.',
        },
        1: {
          trapName: 'Anachronistic Quine Mix',
          whyTempting: 'Both use animal examples (beetle vs. rabbit).',
          refutation: 'Wittgenstein wrote §293 years before Quine\'s 1960 *Word and Object*.',
        },
        2: {
          trapName: 'Cartesian Inversion',
          whyTempting: 'The box resembles the Cartesian theater.',
          refutation: 'Wittgenstein uses the box precisely to *dissolve* the Cartesian privacy model.',
        },
      },
    },
    {
      id: 'rec-q46',
      number: 46,
      tier: 'Expert',
      topic: 'Quine: Analyticity via Stimulus-Analyticity',
      sourceAnchor: 'W.V.O. Quine, Word and Object (1960), §12 & "Two Dogmas Revisited" (1991)',
      stem: 'In Word and Object (1960), what behavioral surrogate does Quine allow to salvage a limited, empirical cousin of "analyticity" without abandoning his Two Dogmas critique?',
      options: [
        'Platonic Fregean senses grasped by rational intuition',
        'Carnapian state-descriptions and meaning postulates',
        '"Stimulus-analyticity": sentences to which every fluent speaker in a linguistic community would assent under every non-verbal stimulation (which still blurs "All dogs are animals" with deeply entrenched empirical platitudes like "There have been black dogs")',
        'Kripkean metaphysical necessity across all possible worlds',
      ],
      correctIndex: 2,
      correctExplanation:
        'Quine defines a sentence as *stimulus-analytic* for a community if speakers assent come what may across stimulations; however, this behavioral notion famously fails to separate linguistic truths ("bachelors are unmarried") from ultra-obvious empirical truisms ("there have been black dogs").',
      distractorAnalysis: {
        0: {
          trapName: 'Intensional Platonism',
          whyTempting: 'Fregean senses traditionally ground analyticity.',
          refutation: 'Quine fiercely rejects Fregean senses and propositions as "creatures of darkness."',
        },
        1: {
          trapName: 'Carnap Return',
          whyTempting: 'Meaning postulates were Carnap\'s reply to Quine.',
          refutation: 'Quine rejected meaning postulates as arbitrary stipulations lacking explanatory content.',
        },
        3: {
          trapName: 'Kripkean Import',
          whyTempting: 'Modality became popular later.',
          refutation: 'Quine remained deeply skeptical of quantified modal logic and essentialism throughout his career.',
        },
      },
    },
    {
      id: 'rec-q47',
      number: 47,
      tier: 'Expert',
      topic: 'Frankfurt: Wholeheartedness & Identification',
      sourceAnchor: 'Harry G. Frankfurt, The Importance of What We Care About (1988) & Necessity, Volition, and Love (1999)',
      stem: 'How does the later Harry Frankfurt solve the infinite-regress objection raised against his 1971 hierarchy of first- and second-order desires?',
      options: [
        'By introducing "identification" / "wholeheartedness" and "satisfaction": when an agent is decisively satisfied with a desire-hierarchy (having no inclination to alter it), the regress terminates without requiring a higher-order desire',
        'By postulating an infinite chain of third-, fourth-, and nth-order desires inside every human mind',
        'By retreating to pure libertarian indeterminism requiring alternative possibilities',
        'By declaring that only first-order animal impulses are real',
      ],
      correctIndex: 0,
      correctExplanation:
        'In "Identification and Wholeheartedness" (1987) and "The Faintest Passion" (1992), Frankfurt argues one need not keep forming higher-order desires ad infinitum; decisive *satisfaction* (lack of ambivalence or impulse to change one\'s volitional state) grounds wholehearted agency.',
      distractorAnalysis: {
        1: {
          trapName: 'Regress Acceptance Fallacy',
          whyTempting: 'The 1971 paper noted third-order desires are possible.',
          refutation: 'Accepting an actual infinite hierarchy is psychologically impossible; Frankfurt solves it via *satisfaction*.',
        },
        2: {
          trapName: 'Libertarian Conversion',
          whyTempting: 'Critics pressured Frankfurt toward libertarianism.',
          refutation: 'Frankfurt stayed a steadfast compatibilist/anti-PAP theorist.',
        },
        3: {
          trapName: 'Wanton Collapse',
          whyTempting: 'Avoids higher-order regresses cleanly.',
          refutation: 'That would erase the person/wanton distinction entirely.',
        },
      },
    },
    {
      id: 'rec-q48',
      number: 48,
      tier: 'Expert',
      topic: 'Habermas vs. Rawls on Political Justification',
      sourceAnchor: 'Jürgen Habermas, "Reconciliation Through the Public Use of Reason" (J. Phil., 1995); John Rawls (1995)',
      stem: 'In their 1995 Journal of Philosophy exchange, what core methodological objection does Jürgen Habermas raise against John Rawls\'s "original position"?',
      options: [
        'Rawls grants too much weight to direct participatory democracy over judicial review',
        'Rawls relies too heavily on Foucault\'s concept of biopower',
        'Rawls ignores distributive inequality entirely',
        'The veil of ignorance forces a *monological* thought experiment by isolated rational calculators rather than an actual intersubjective *discourse*, and Rawls treats citizens\' basic liberties as pre-political constraints rather than co-original with popular sovereignty',
      ],
      correctIndex: 3,
      correctExplanation:
        'Habermas argues Rawls\'s original position reduces moral-political justification to a single theorist\'s monological deduction behind a veil of ignorance, and privileges liberal rights over democratic self-legislation instead of recognizing their "co-originality" (co-implication).',
      distractorAnalysis: {
        0: {
          trapName: 'Direction Inversion',
          whyTempting: 'Both defend constitutional democracy.',
          refutation: 'Habermas accuses Rawls of *under-valuing* active public democratic discourse, not over-valuing it.',
        },
        1: {
          trapName: 'Foucault Confabulation',
          whyTempting: 'Habermas debated Foucault too.',
          refutation: 'Rawlsian political liberalism has nothing to do with Foucauldian biopower.',
        },
        2: {
          trapName: 'Difference-Principle Erasure',
          whyTempting: 'Libertarians critique Rawls from the right.',
          refutation: 'Rawls\'s Difference Principle squarely addresses distributive inequality; Habermas\'s critique is procedural/intersubjective.',
        },
      },
    },
    {
      id: 'rec-q49',
      number: 49,
      tier: 'Expert',
      topic: 'Butler: Citationality vs. Austinian Performative',
      sourceAnchor: 'Judith Butler, Bodies That Matter (1993) & Excitable Speech (1997); Jacques Derrida, "Signature Event Context"',
      stem: 'How does Judith Butler (following Jacques Derrida\'s critique of J.L. Austin) reinterpret the source of a performative\'s force in gender and speech?',
      options: [
        'A performative succeeds solely because an isolated sovereign speaker possesses pure inner psychological sincerity',
        'A performative succeeds not by an autonomous subject\'s sovereign intention, but because it *cites* and reiterates a conventional, historically sedimented chain of norms—whose iterability always leaves room for misappropriation',
        'Performative utterances are incapable of having any real social consequences',
        'Austin\'s distinction between constative and performative holds absolutely in every context',
      ],
      correctIndex: 1,
      correctExplanation:
        'Whereas Austin grounded felicity partly in a present speaker\'s intention and fixed context, Derrida and Butler argue every performative ("It\'s a girl!", "I pronounce you...") works only through *citationality* (repeating prior conventions), which simultaneously breaks any absolute tie to original context.',
      distractorAnalysis: {
        0: {
          trapName: 'Sovereign-Intention Illusion',
          whyTempting: 'Austin discusses speaker sincerity in *How to Do Things with Words*.',
          refutation: 'Butler and Derrida explicitly critique grounding performative force in sovereign inner intention.',
        },
        2: {
          trapName: 'Impoverished Speech Trap',
          whyTempting: 'Deconstruction is sometimes misread as linguistic impotence.',
          refutation: 'In *Excitable Speech* and *Bodies That Matter*, Butler stresses performatives have profound material and bodily force.',
        },
        3: {
          trapName: 'Constative-Performative Dogma',
          whyTempting: 'Austin introduces the contrast in his early lectures.',
          refutation: 'Austin himself destabilizes the constative/performative divide by the end of *How to Do Things with Words*, and Butler shows "descriptive" sex declarations ("It\'s a girl") are performative.',
        },
      },
    },
    {
      id: 'rec-q50',
      number: 50,
      tier: 'Expert',
      topic: 'Parfit: Non-Reductionism vs. Reductionism & Morality',
      sourceAnchor: 'Derek Parfit, Reasons and Persons (1984), Ch. 13–15',
      stem: 'What moral consequence does Derek Parfit claim follows if we accept his Reductionist view of personal identity over Non-Reductionism?',
      options: [
        'Egoistic self-interest becomes the sole rational principle of morality',
        'Moral responsibility for past crimes ceases immediately after five minutes',
        'Because the unity of a single life is shallower than supposed and interpersonal boundaries are less deep, self-interest theory loses force, extreme present-bias or utilitarian impersonality gains plausibility, and death becomes less terrifying ("loss of the glass tunnel")',
        'Utilitarian distribution becomes impossible because pleasure cannot exist without a Cartesian soul',
      ],
      correctIndex: 2,
      correctExplanation:
        'Parfit argues in Ch. 14–15 that weakening the metaphysical boundary between persons (and strengthening the analogy between future selves and other people) weakens both pure Self-Interest Theory and retributive desert, making distributive equality/impersonal utilitarianism more plausible and diminishing the dread of death.',
      distractorAnalysis: {
        0: {
          trapName: 'Rational-Egoism Inversion',
          whyTempting: 'Personal identity and rational prudence are tightly linked.',
          refutation: 'Parfit explicitly argues Reductionism *undermines* the rationality of Self-Interest Theory (S) across distant future stages.',
        },
        1: {
          trapName: 'Extreme-Discontinuity Caricature',
          whyTempting: 'Short-term memory gaps could excuse responsibility.',
          refutation: 'Parfit affirms strong psychological connectedness across ordinary years, weakening desert only gradually as connectedness fades over decades.',
        },
        3: {
          trapName: 'Cartesian Utility Myth',
          whyTempting: 'Non-reductionists think experiences require a simple soul.',
          refutation: 'Reductionism views utilitarianism as *more* natural once personal boundaries soften.',
        },
      },
    },
  ],
};

export default suite;
