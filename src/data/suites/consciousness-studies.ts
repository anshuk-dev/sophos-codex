import type { PhilosophySuite } from '../../types/philosophy';

const consciousnessStudiesSuite: PhilosophySuite = {
  id: 'consciousness-studies',
  code: '11',
  title: 'Consciousness Studies',
  subtitle: 'Hard Problem, Qualia, Panpsychism, IIT & Global Workspace',
  group: 'Mind, Brain & Phenomenology',
  guideWords: 'QUALIA — ILLUSIONISM',
  summary:
    'A comprehensive philosophical and cognitive-neuroscientific architecture of conscious experience—spanning Nagel’s "what it is like," Chalmers’s Hard Problem and philosophical zombies, Jackson’s Knowledge Argument and physicalist replies (Ability, Acquaintance, Phenomenal Concepts), Block’s P- vs. A-consciousness, Levine’s Explanatory Gap, Global Neuronal Workspace (Baars/Dehaene), Integrated Information Theory (Tononi), Russellian Panpsychism (Strawson), Higher-Order theories, and Illusionism (Dennett/Frankish).',
  primarySources: [
    'Thomas Nagel, "What Is It Like to Be a Bat?" (1974)',
    'Frank Jackson, "Epiphenomenal Qualia" (1982) & "What Mary Didn’t Know" (1986)',
    'Joseph Levine, "Materialism and Qualia: The Explanatory Gap" (1983)',
    'David Lewis, "What Experience Teaches" (1988) & Brian Loar, "Phenomenal States" (1990/1997)',
    'Daniel C. Dennett, Consciousness Explained (1991)',
    'David J. Chalmers, "Facing Up to the Problem of Consciousness" (1995) & The Conscious Mind (1996)',
    'Ned Block, "On a Confusion about a Function of Consciousness" (1995) & Behavioral and Brain Sciences (2007)',
    'Bernard J. Baars, A Cognitive Theory of Consciousness (1988)',
    'Stanislas Dehaene, Consciousness and the Brain (2014)',
    'Giulio Tononi, "An Information Integration Theory of Consciousness" (2004) & IIT 3.0/4.0',
    'Galen Strawson, "Realistic Monism: Why Physicalism Entails Panpsychism" (2006)',
    'Keith Frankish, "Illusionism as a Theory of Consciousness" (2016)',
    'David M. Rosenthal, Consciousness and Mind (2005)',
    'Michael Tye, Ten Problems of Consciousness (1995)',
  ],
  etymologyLexicon: [
    {
      term: 'Qualia',
      transliteration: 'qualia (singular: quale)',
      tradition: 'Analytic Philosophy of Mind (C.I. Lewis, Nagel, Jackson)',
      meaning:
        'The introspectively accessible, qualitative, "what-it-is-like" phenomenal features of conscious experiences—such as the felt redness of a ripe tomato or the hurtfulness of pain.',
      source: 'C.I. Lewis, Mind and the World-Order (1929); Frank Jackson (1982)',
    },
    {
      term: 'Hard Problem',
      transliteration: 'hard problem of consciousness',
      tradition: 'Philosophy of Consciousness (Chalmers)',
      meaning:
        'The puzzle of why and how physical neural processing gives rise to subjective inner experience at all—contrasted with the "easy problems" of explaining cognitive functions like discrimination, attention, and verbal report.',
      source: 'David Chalmers, "Facing Up to the Problem of Consciousness" (1995)',
    },
    {
      term: 'Explanatory Gap',
      transliteration: 'explanatory gap',
      tradition: 'Philosophy of Mind (Levine)',
      meaning:
        'The epistemic failure of physical-functional explanations to render intelligible why a given brain mechanism feels like this specific quale rather than another or nothing at all.',
      source: 'Joseph Levine, "Materialism and Qualia: The Explanatory Gap" (1983)',
    },
    {
      term: 'P-Consciousness vs. A-Consciousness',
      transliteration: 'phenomenal vs. access consciousness',
      tradition: 'Philosophy & Cognitive Neuroscience (Block)',
      meaning:
        'Phenomenal consciousness (P-consciousness) is experiential "what-it-is-likeness"; Access consciousness (A-consciousness) is a representation’s availability for reasoning, global broadcast, and voluntary report/action control.',
      source: 'Ned Block, "On a Confusion about a Function of Consciousness" (1995)',
    },
    {
      term: 'Phi (Φ)',
      transliteration: 'Φ (integrated information)',
      tradition: 'Integrated Information Theory (Tononi)',
      meaning:
        'The quantity of irreducibly integrated cause-effect power possessed by a physical system as a whole above and beyond its partitioned parts—proposed as identical with the degree of consciousness.',
      source: 'Giulio Tononi, BMC Neuroscience (2004); Oizumi, Albantakis & Tononi (2014)',
    },
    {
      term: 'Panpsychism / Russellian Monism',
      transliteration: 'pan- (all) + psyche (mind/experience)',
      tradition: 'Metaphysics of Consciousness (Strawson, Chalmers, Goff)',
      meaning:
        'The view that experiential/proto-experiential properties are fundamental and ubiquitous features of basic physical reality, serving as the intrinsic categorical nature behind physics’ relational/dispositional laws.',
      source: 'Galen Strawson, "Realistic Monism" (2006); Bertrand Russell, Analysis of Matter (1927)',
    },
    {
      term: 'Illusionism',
      transliteration: 'illusionism',
      tradition: 'Neuro-Cognitive Philosophy (Dennett, Frankish)',
      meaning:
        'The physicalist view that phenomenal consciousness (intrinsic, ineffable, non-functional qualia) does not literally exist; rather, introspective systems misrepresent complex physical/informational states ("quasi-phenomenal properties") as having magical qualitative feels.',
      source: 'Keith Frankish, "Illusionism as a Theory of Consciousness" (2016)',
    },
  ],
  progressionLadder: [
    {
      tier: 'Basic',
      focus: 'Subjectivity, Easy vs. Hard Problems & Core Thought Experiments',
      competency:
        'Distinguish Nagel’s bat subjectivity, Chalmers’s easy vs. hard problems, Jackson’s Mary’s Room, and philosophical zombies.',
      diagnosticCheck:
        'Can explain why "easy problems" are scientifically difficult yet conceptually solvable by functional mechanism, whereas the Hard Problem persists even after functions are explained.',
    },
    {
      tier: 'Intermediate',
      focus: 'Physicalist Replies & Empirical Theories (GNW, IIT, HOT, FOR)',
      competency:
        'Map the main scientific and philosophical responses: Ability/Acquaintance/Phenomenal Concept replies to Mary, Block’s P/A split, Dehaene/Baars Global Workspace, Tononi’s IIT, and Higher-Order vs. First-Order theories.',
      diagnosticCheck:
        'Can contrast Global Neuronal Workspace (fronto-parietal broadcast/A-consciousness) with IIT (posterior-cortical/integrated cause-effect Φ) and explain the Sperling overflow debate.',
    },
    {
      tier: 'Advanced',
      focus: 'Modal Semantics, Russellian Monism & Illusionism',
      competency:
        'Analyze Chalmers’s Type-A/B/C/D/E/F taxonomy, 2D-semantic zombie arguments, Strawson’s anti-emergence panpsychism, and Frankish’s Illusion Problem.',
      diagnosticCheck:
        'Can articulate why Type-B physicalists accept an epistemic gap (phenomenal concepts) while denying an ontological gap, and why Russellian monism targets physics’ purely structural/relational ontology.',
    },
    {
      tier: 'Expert',
      focus: 'Formal Axioms, Combination Problem & Subtle Theoretical Fault-Lines',
      competency:
        'Evaluate the Combination Problem for panpsychism (subject-summing), IIT’s Exclusion postulate and Aaronson’s expander-graph objection, Dennett’s Multiple Drafts anti-Cartesian-Theater critique, and phenomenal transparency vs. mental paint.',
      diagnosticCheck:
        'Can dissect any research-level dispute between IIT, GNW, HOT, Panpsychism, and Illusionism without conflating epistemic, functional, and metaphysical claims.',
    },
  ],
  coreConcepts: [
    {
      id: 'nagel-bat-subjectivity',
      name: 'Subjective Character ("What It Is Like")',
      tier: 'Basic',
      definition:
        'An organism has conscious mental states if and only if there is something that it is like to be that organism—an irreducibly first-person, perspectival phenomenology.',
      mechanism:
        'Objective physical reductions move away from particular points of view toward perspective-free structure; applied to conscious bat echolocation, dropping the subjective viewpoint drops the very phenomenon to be explained.',
      primarySource: 'Thomas Nagel, "What Is It Like to Be a Bat?" (1974)',
      recallAnchor: 'Objective physics drops viewpoints; consciousness IS a viewpoint.',
    },
    {
      id: 'chalmers-hard-problem',
      name: 'Easy Problems vs. The Hard Problem & Zombies',
      tier: 'Basic',
      definition:
        'Easy problems concern cognitive mechanisms (attention, report, wakefulness, sensory integration); the Hard Problem asks why any physical/functional process is accompanied by subjective experience rather than occurring "in the dark" like a philosophical zombie.',
      mechanism:
        'Because structure and dynamics explain only further structure and dynamics, no reductive functional account logically entails phenomenal consciousness.',
      primarySource: 'David Chalmers, "Facing Up to the Problem of Consciousness" (1995) & The Conscious Mind (1996)',
      recallAnchor: 'Structure & function solve easy problems; experience remains extra.',
    },
    {
      id: 'jackson-knowledge-argument',
      name: 'Mary’s Room & Physicalist Defenses',
      tier: 'Intermediate',
      definition:
        'Color scientist Mary knows all physical/neurobiological facts about color vision from inside a black-and-white room, yet learns something new ("what it is like to see red") upon stepping outside—challenging physicalism’s completeness.',
      mechanism:
        'Physicalists counter via Ability Hypothesis (Lewis/Nemirow: Mary gains know-how, not new propositional facts), Acquaintance Hypothesis (Conee), or Phenomenal Concept Strategy (Loar/Papineau: Mary grasps an old physical brain fact under a new first-person phenomenal concept).',
      primarySource: 'Frank Jackson (1982, 1986); David Lewis (1988); Brian Loar (1990)',
      recallAnchor: 'All physical facts known != what red looks like; replies split new fact vs. new mode of access.',
    },
    {
      id: 'block-p-vs-a',
      name: 'Phenomenal (P) vs. Access (A) Consciousness & Overflow',
      tier: 'Intermediate',
      definition:
        'Ned Block’s conceptual distinction between raw experiential quality (P-consciousness) and cognitive availability for reasoning/report (A-consciousness), empirically probed via Sperling’s iconic memory grid.',
      mechanism:
        'Subjects in Sperling experiments report seeing ALL 12 letters vividly (P-richness) yet can report only 3–4 unless cued—suggesting P-consciousness overflows limited A-consciousness working memory.',
      primarySource: 'Ned Block (1995); BBS (2007); George Sperling (1960)',
      recallAnchor: 'P = felt experience; A = cognitive broadcast/report; Sperling tests whether P > A.',
    },
    {
      id: 'global-neuronal-workspace',
      name: 'Global Workspace Theory (Baars / Dehaene)',
      tier: 'Intermediate',
      definition:
        'A cognitive-neuroscientific theory identifying consciousness with non-linear "global ignition" that broadcasts modular sensory representations across a fronto-parietal network of long-range cortical neurons.',
      mechanism:
        'Subliminal stimuli activate local sensory cortex briefly and fade; conscious access occurs when top-down amplification triggers sustained recurrent fronto-parietal broadcast (marked by P3b / late MEG signatures).',
      primarySource: 'Bernard Baars (1988); Stanislas Dehaene, Consciousness and the Brain (2014)',
      recallAnchor: 'Local specialized modules vs. global fronto-parietal broadcast ("fame in the brain").',
    },
    {
      id: 'integrated-information-theory',
      name: 'Integrated Information Theory (Tononi’s IIT)',
      tier: 'Advanced',
      definition:
        'An axiom-first theory starting from essential phenomenological properties of experience (intrinsic existence, composition, information, integration, exclusion) to identify consciousness with a system’s maximally irreducible cause-effect structure (Φ).',
      mechanism:
        'Unlike functionalist theories, IIT depends strictly on internal causal-architecture integration (not input-output behavior alone): two functionally identical systems—one feedforward, one recurrent—can differ radically in Φ.',
      primarySource: 'Giulio Tononi (2004); Oizumi, Albantakis & Tononi, PLoS Comp Bio (2014)',
      recallAnchor: 'Starts from phenomenology -> axioms -> physical Φ max; recurrent integration beats feedforward behavior.',
    },
    {
      id: 'strawson-panpsychism',
      name: 'Russellian Monism & Panpsychism vs. Combination Problem',
      tier: 'Advanced',
      definition:
        'Galen Strawson argues true "realistic physicalism" cannot conjure consciousness ex nihilo out of utterly non-experiential stuff, motivating Russellian panpsychism: basic physics characterizes only relational structure while experientiality supplies physics’ intrinsic categorical nature.',
      mechanism:
        'Avoids brute radical emergence and Cartesian dualism, yet confronts William James’s Combination Problem: how billions of micro-subjects or micro-experiences combine into one unified macro-subject.',
      primarySource: 'Galen Strawson, "Realistic Monism" (2006); William James, Principles of Psychology (1890)',
      recallAnchor: 'No brute emergence from wholly dead matter -> intrinsic experience at bottom -> how do little minds sum?',
    },
    {
      id: 'frankish-dennett-illusionism',
      name: 'Illusionism & The Multiple Drafts Model',
      tier: 'Expert',
      definition:
        'The radical physicalist thesis (Dennett, Frankish) that phenomenal qualia—understood as intrinsic, ineffable, non-functional properties—are an introspective illusion generated by heuristic self-monitoring.',
      mechanism:
        'In place of the Hard Problem, illusionism faces the "Illusion Problem": explaining how physical neural mechanisms produce the compelling representational appearance of magical qualia ("quasi-phenomenal properties").',
      primarySource: 'Daniel Dennett, Consciousness Explained (1991); Keith Frankish, "Illusionism" (2016)',
      recallAnchor: 'Qualia aren’t real non-physical jewels; introspection misrepresents functional states as phenomenal.',
    },
  ],
  conceptualChains: [
    {
      id: 'chain-anti-physicalist-escalation',
      title: 'Bat Subjectivity → Explanatory Gap → Mary’s Room → Zombies',
      arcSummary:
        'How four landmark arguments escalated from pointing out an epistemic perspective limit to challenging the metaphysical completeness of physicalism.',
      steps: [
        {
          stepNumber: 1,
          label: 'Perspectival Limit',
          thinkerOrText: 'Thomas Nagel (1974)',
          claim: 'Objective third-person physical descriptions omit first-person "what it is like" subjectivity.',
          transitionWhy: 'Nagel stopped short of endorsing dualism, calling for an "objective phenomenology"—leaving room for sharper diagnosis.',
        },
        {
          stepNumber: 2,
          label: 'Epistemic Explanatory Gap',
          thinkerOrText: 'Joseph Levine (1983)',
          claim: 'Even if pain IS C-fiber firing, physics gives no transparent deduction showing WHY C-fibers hurt rather than tickle.',
          transitionWhy: 'Raises the decisive question: is this gap merely epistemic (in our concepts) or genuinely ontological?',
        },
        {
          stepNumber: 3,
          label: 'Knowledge & Modal Leap',
          thinkerOrText: 'Frank Jackson (1982/86) & David Chalmers (1996)',
          claim: 'Complete physical knowledge leaves Mary ignorant of phenomenal redness, and physical duplicates without qualia (zombies) are ideally conceivable—hence physicalism omits phenomenal facts.',
          transitionWhy: 'Forces physicalists either to refute conceivability-to-possibility (Type-B), deny extra phenomenal facts (Type-A/Illusionism), or revise physics (Russellian Monism).',
        },
      ],
    },
    {
      id: 'chain-scientific-theories-divergence',
      title: 'Phenomenal/Access Split → GNW vs. IIT Adversarial Clash',
      arcSummary:
        'How a conceptual distinction in philosophy of consciousness (P vs. A) crystallized into opposing empirical neuroscience predictions.',
      steps: [
        {
          stepNumber: 1,
          label: 'Conceptual Bifurcation',
          thinkerOrText: 'Ned Block (1995, 2007)',
          claim: 'Experiential feel (P-consciousness) and cognitive global availability/report (A-consciousness) are conceptually and perhaps empirically dissociable.',
          transitionWhy: 'Divides empirical researchers on what neural signature tracks consciousness itself versus downstream cognitive report.',
        },
        {
          stepNumber: 2,
          label: 'Global Ignition Model',
          thinkerOrText: 'Bernard Baars (1988) & Stanislas Dehaene (2014)',
          claim: 'Consciousness IS global availability via fronto-parietal recurrent broadcast (GNW), leaving un-broadcast sensory activity unconscious.',
          transitionWhy: 'Predicts prefrontal cortex ignition is essential—and challenges whether P can ever overflow A.',
        },
        {
          stepNumber: 3,
          label: 'Posterior Intrinsic Integration',
          thinkerOrText: 'Giulio Tononi (IIT 3.0/4.0) & COGITATE Adversarial Collaboration',
          claim: 'Consciousness depends on sustained integrated cause-effect structure (maximum Φ) centered in a posterior cortical "hot zone" even without prefrontal report.',
          transitionWhy: 'Demonstrates how philosophical definitions of consciousness directly alter empirical localization in the brain.',
        },
      ],
    },
    {
      id: 'chain-russellian-to-illusionism',
      title: 'Type-B Stalemate → Russellian Panpsychism vs. Illusionism',
      arcSummary:
        'The two diametrically opposed radical exits from the Hard Problem when standard physicalism appears deadlocked.',
      steps: [
        {
          stepNumber: 1,
          label: 'Standard Physicalist Deadlock',
          thinkerOrText: 'Chalmers’s Meta-Problem / Type-A vs. Type-B impasse',
          claim: 'Saying "experience IS just neural firing" leaves the explanatory gap haunting, while saying "experience is non-physical epiphenomenon" threatens causal isolation.',
          transitionWhy: 'Both horns push theorists toward deeper ontological or diagnostic revisions.',
        },
        {
          stepNumber: 2,
          label: 'Radical Realism Exit (Panpsychism)',
          thinkerOrText: 'Galen Strawson (2006) & Philip Goff',
          claim: 'Experience is undeniably real and cannot emerge from wholly non-experiential matter; therefore basic physics itself carries intrinsic experiential nature.',
          transitionWhy: 'Solves emergence at the cost of the Combination Problem.',
        },
        {
          stepNumber: 3,
          label: 'Radical Eliminative Exit (Illusionism)',
          thinkerOrText: 'Daniel Dennett (1991) & Keith Frankish (2016)',
          claim: 'What cannot emerge from dead matter—ineffable non-functional qualia—never existed; introspection merely represents complex physical states under a simplified, misleading user-interface illusion.',
          transitionWhy: 'Dissolves the Hard Problem completely—provided it can solve the "Illusion Problem" without smuggling qualia back into "seeming."',
        },
      ],
    },
  ],
  argumentReconstructions: [
    {
      id: 'arg-chalmers-zombie',
      title: 'Chalmers’s 2D Conceivability (Zombie) Argument Against Materialism',
      proponent: 'David J. Chalmers',
      sourceWork: 'The Conscious Mind (1996); "The Two-Dimensional Argument Against Materialism" (2009)',
      premises: [
        '1. P & ~Q is ideally positively conceivable: a microphysical duplicate of our world lacking any phenomenal consciousness (a zombie world) involves no hidden logical contradiction under primary intension.',
        '2. If P & ~Q is ideally conceivable, then P & ~Q is 1-possible (metaphysically possible under primary intensions).',
        '3. Because fundamental physical and phenomenal concepts have coinciding primary and secondary intensions (unlike "water" / H2O, where appearance-water differs from essence-H2O—since for consciousness, feeling conscious IS consciousness), 1-possibility entails 2-possibility (genuine metaphysical possibility of P & ~Q).',
        '4. If materialism (physicalism) is true, every positive fact—including consciousness Q—is metaphysically necessitated by the complete physical truth P (so P & ~Q is metaphysically impossible).',
      ],
      conclusion: 'Therefore, materialism is false (phenomenal consciousness does not supervene logically/metaphysically on the physical).',
      classicObjection:
        'Type-B physicalists (Loar, Papineau, Balog) reject the leap from conceivability to metaphysical possibility: "phenomenal concepts" are isolated first-person recognitional concepts lacking a priori semantic ties to physical concepts, so P & ~Q can remain ideally conceivable even though Q is metaphysically identical to P.',
      counterReply:
        'Chalmers objects with the "Master Argument": either the physical facts about why we form phenomenal concepts explain our phenomenal beliefs (leaving consciousness unaccounted for—unless Type-A), or else the zombie’s phenomenal concepts differ from ours—requiring a non-physical phenomenal property as their distinct referent.',
    },
    {
      id: 'arg-jackson-mary',
      title: 'Jackson’s Knowledge Argument (Mary’s Black-and-White Room)',
      proponent: 'Frank Jackson',
      sourceWork: '"Epiphenomenal Qualia" (1982) & "What Mary Didn’t Know" (1986)',
      premises: [
        '1. Before leaving her black-and-white room, Mary knows every physical fact about human color vision, wavelengths, optics, and neurophysiology.',
        '2. Upon stepping outside and seeing a ripe red tomato for the first time, Mary learns something new about the world and human visual experience (namely, what it is like to see red).',
        '3. If Mary knows all physical facts beforehand yet learns a new fact afterward, then not all facts are physical facts.',
      ],
      conclusion: 'Therefore, physicalism is false (there exist irreducible non-physical phenomenal facts).',
      classicObjection:
        'David Lewis and Laurence Nemirow (Ability Hypothesis) argue Mary learns no new factual proposition ("knowing-that"), only new practical skills ("knowing-how" to imagine, recognize, and remember red). Meanwhile, Phenomenal Concept theorists (Loar) argue she learns an old physical fact under a new conceptual guise.',
      counterReply:
        'Jackson (1986) initially replied against Ability Hypothesis that Mary learns facts about *other people’s* experiences ("so *this* is what others experience when seeing tomatoes!"), though famously Jackson himself converted to physicalism in the late 1990s by adopting representationalism.',
    },
    {
      id: 'arg-strawson-panpsychism',
      title: 'Strawson’s Anti-Emergence Argument for Panpsychism',
      proponent: 'Galen Strawson',
      sourceWork: '"Realistic Monism: Why Physicalism Entails Panpsychism" (2006)',
      premises: [
        '1. Realistic physicalism must begin with the undeniable certainty that conscious experience exists.',
        '2. Unlike liquidity emerging from non-liquid H2O molecules (where shape, motion, and spatial arrangement transparently make liquidity intelligible), experiential phenomena cannot arise by brute, unintelligible emergence from wholly non-experiential ("ultradimensional/purely non-mental") physical ultimates.',
        '3. Eliminativism about experience is "the silliest claim ever made," and Cartesian dualism violates physicalist monism.',
      ],
      conclusion: 'Therefore, realistic physicalism entails that the fundamental physical ultimates themselves already involve experiential (or proto-experiential) being—i.e., panpsychism.',
      classicObjection:
        'Physicalist emergentists and illusionists object either that Strawson begs the question by demanding a priori transparent intelligibility for physical emergence (just as physics once abandoned mechanical contact intuition for electromagnetism), or that brute micro-experience fails to explain macro-subject unity anyway (Combination Problem).',
      counterReply:
        'Strawson replies that liquidity reduces smoothly to spatio-temporal geometry of molecules, whereas experientiality and pure non-experiential spatial extension are categorically disparate—and admits the Combination Problem is the major remaining frontier for panpsychism.',
    },
    {
      id: 'arg-frankish-illusionism',
      title: 'Frankish’s Case for Illusionism Over Hard-Problem Realism',
      proponent: 'Keith Frankish',
      sourceWork: '"Illusionism as a Theory of Consciousness" (2016)',
      premises: [
        '1. If phenomenal properties are defined as intrinsic, non-physical, non-functional "raw feels" (classic qualia), they create an intractable Hard Problem and threaten epiphenomenalism (how could non-functional qualia ever cause our verbal reports about them?).',
        '2. Introspective mechanisms evolved for rapid self-monitoring do not provide transparent metaphysical access to brain states; they can systematically represent complex physical/reactive brain patterns ("quasi-phenomenal properties") as simple, ineffable, intrinsic feels.',
        '3. Explaining why brains *seem* to have magical qualia ("the Illusion Problem") relies strictly on ordinary Type-A cognitive-functional neuroscience.',
      ],
      conclusion: 'Therefore, phenomenal consciousness as classic qualia is an introspective illusion, and the Hard Problem dissolves into the tractable Illusion Problem.',
      classicObjection:
        'Phenomenal realists (Chalmers, Strawson, Goff) object that "illusion" presupposes a conscious subject to whom things *seem* a certain way: you can be mistaken about whether a bent stick is really bent, but you cannot be under an illusion that you are in pain when it *feels* excruciating—the seeming itself IS consciousness.',
      counterReply:
        'Frankish distinguishes phenomenal "seeming" (which presupposes qualia and begs the question) from epistemic/doxastic "seeming" (being disposed to judge, react, and report as if intrinsic qualia existed).',
    },
  ],
  operationalAnalysis: {
    title: 'Consciousness Theory Adjudication Protocol',
    purpose:
      'A 4-step analytical matrix for classifying any philosophical or neuroscientific model of consciousness and exposing hidden leaps between epistemic, functional, and metaphysical claims.',
    steps: [
      {
        phase: '1. Classify P- vs. A-Target',
        operation:
          'Verify whether the theory targets Access consciousness (reportability, global broadcast, working memory) or Phenomenal consciousness (raw subjective feel).',
        edgeCaseFailure:
          'Declaring the Hard Problem solved by exhibiting a mechanism (e.g., prefrontal ignition) that only accounts for cognitive report/access.',
      },
      {
        phase: '2. Map onto Chalmers’s Type-A through Type-F Taxonomy',
        operation:
          'Check whether the author denies an epistemic/explanatory gap (Type-A: Dennett, Frankish), accepts an epistemic gap but denies an ontological gap (Type-B: Loar, Papineau, Levine), appeals to future physics revolution (Type-C: Nagel), embraces interactionist/epiphenomenal dualism (Type-D/E), or adopts Russellian panpsychism (Type-F: Strawson, Chalmers).',
        edgeCaseFailure:
          'Conflating Type-B physicalism (real qualia = physical states accessed via special concepts) with Type-A illusionism (qualia are non-existent illusions).',
      },
      {
        phase: '3. Audit the Explanatory Bridge',
        operation:
          'Inspect how the model connects mechanism to experience: representational transparency (Tye/Dretske), higher-order representation (Rosenthal), global broadcast (Dehaene), or integrated cause-effect Φ (Tononi).',
        edgeCaseFailure:
          'Assuming correlation ("neural correlate of consciousness," NCC) by itself explains why that neural firing feels like anything.',
      },
      {
        phase: '4. Apply the Signature Stress Test',
        operation:
          'Test the model against its sharpest counterexample: Absent/Inverted Qualia (functionalism/GNW), Rock/Transducer/Expander-Graph Φ (IIT), Swampman/Inverted Spectrum (FOR), "Seeming = Consciousness" (Illusionism), and Subject-Summing (Panpsychism).',
        edgeCaseFailure:
          'Attacking IIT for failing behavioral Turing tests when IIT explicitly rejects behavioral functionalism in favor of intrinsic causal structure.',
      },
    ],
    workedCase: {
      scenario:
        'A researcher claims: "Since functional MRI shows fronto-parietal ignition whenever subjects press a button saying they saw a stimulus, Dehaene’s Global Neuronal Workspace proves that Chalmers’s Hard Problem is false and qualia are identical to fronto-parietal axons."',
      diagnosis:
        'Three conceptual errors appear here: (1) Button-pressing and verbal report directly measure Access Consciousness (A-consciousness), not Phenomenal Consciousness—Block’s overflow critics and IIT proponents argue phenomenal richness can occur in posterior cortex without prefrontal report ignition; (2) Finding a Neural Correlate of Consciousness (NCC) establishes correlation, which dualists, Type-B physicalists, and panpsychists all accept—it does not by itself close Levine’s Explanatory Gap; (3) Equating "qualia" with anatomical "fronto-parietal axons" commits a crude hardware type-identity error that even GNW (a functional cognitive architecture) does not endorse.',
    },
  },
  wisdomOutline: [
    'Nagel (1974) anchors consciousness in first-person subjectivity ("what it is like"); Levine (1983) diagnoses the Explanatory Gap; Chalmers (1995) separates functional Easy Problems from the experiential Hard Problem.',
    'Jackson’s Mary’s Room argues physical omniscience omits phenomenal facts; physicalists respond via Ability Hypothesis (Lewis), Acquaintance (Conee), or Phenomenal Concept Strategy (Loar/Papineau).',
    'Chalmers’s 2D Zombie Argument moves from ideal conceivability (1-possibility) to metaphysical possibility (2-possibility) because consciousness has no gap between appearance and essence.',
    'Block’s P-consciousness vs. A-consciousness split separates experiential quality from global cognitive availability, tested empirically by Sperling’s iconic-memory overflow debate.',
    'Baars/Dehaene’s Global Neuronal Workspace identifies consciousness with non-linear fronto-parietal broadcast, whereas Tononi’s IIT starts from phenomenological axioms to equate consciousness with maximally irreducible integrated information (Φ).',
    'First-Order Representationalists (Dretske, Tye) appeal to "transparency of experience" (introspection sees only object properties, not mental paint), while Higher-Order Thought (Rosenthal) requires an unconscious target state to be represented by a higher-order mental thought.',
    'Facing the Hard Problem stalemate, Russellian Panpsychism (Strawson) builds proto-experience into basic physics (triggering the Combination Problem), while Illusionism (Dennett, Frankish) treats intrinsic qualia as an introspective user-illusion (triggering the Illusion Problem).',
  ],
  connectionsAndPatterns: {
    recurringPatterns: [
      {
        name: 'Epistemic Gap vs. Ontological Gap Pivot',
        mechanics:
          'Every anti-physicalist thought experiment (Bat, Mary, Zombies) relies on moving from what we cannot deduce or conceive (epistemic/conceptual) to what reality must contain (ontological); Type-B physicalists block that very bridge via phenomenal concepts.',
      },
      {
        name: 'Internalism vs. Transparency in Qualia',
        mechanics:
          'Sense-datum / intrinsic-qualia theorists locate redness as "mental paint" inside the mind, whereas First-Order Representationalists use Harman/Tye’s "transparency" observation to argue experience looks straight through to world-properties—mirroring internalist/externalist battles in Philosophy of Mind.',
      },
      {
        name: 'Report-Confound in Neuroscience',
        mechanics:
          'Empirical paradigms that rely on subjects pressing buttons or speaking risk measuring prefrontal decision/access mechanisms rather than raw sensory phenomenology, driving adversarial collaborations (e.g., no-report paradigms between GNW and IIT).',
      },
    ],
    crossConnections: [
      {
        targetSuiteId: 'philosophy-of-mind',
        targetSuiteTitle: 'Philosophy of Mind',
        bridgeConcept: 'Multiple Realizability, Kripke’s Modal Rigidity & Epiphenomenalism',
        structuralParallel:
          'Chalmers’s zombie argument directly generalizes Kripke’s modal argument against Smart’s pain-identity, while Block’s China Brain initiated the qualia challenge to functionalism.',
      },
      {
        targetSuiteId: 'phenomenology',
        targetSuiteTitle: 'Phenomenology',
        bridgeConcept: 'First-Person Givenness, Pre-Reflective Self-Awareness & Zahavi',
        structuralParallel:
          'Continental phenomenologists (Husserl, Sartre, Zahavi) critique Higher-Order Thought theories for infinite regress, arguing all consciousness already includes pre-reflective mineness.',
      },
      {
        targetSuiteId: 'neurophilosophy',
        targetSuiteTitle: 'Neurophilosophy',
        bridgeConcept: 'Neural Correlates (NCC) & Eliminative Materialism',
        structuralParallel:
          'Patricia and Paul Churchland’s skepticism toward folk-psychological qualia directly anticipates contemporary illusionism and informs debates over Crick/Koch’s NCC program.',
      },
      {
        targetSuiteId: 'philosophy-of-ai',
        targetSuiteTitle: 'Philosophy of AI',
        bridgeConcept: 'Machine Consciousness, Organizational Invariance & Moral Status',
        structuralParallel:
          'GNW favors silicon AI consciousness once global broadcast is implemented, whereas IIT predicts purely feedforward deep-learning transformers have Φ ≈ 0 despite human-like output.',
      },
    ],
  },
  keyDistractors: [
    {
      id: 'trap-easy-equals-trivial',
      trapName: 'The "Easy = Simple" Trap',
      confusedPair: 'Chalmers’s "easy problems" vs. scientifically trivial or already solved problems',
      whySmartLearnersFallForIt:
        'The word "easy" makes it sound like explaining attention or memory takes little scientific effort.',
      exactDistinction:
        'Chalmers explicitly stresses the "easy problems" may take a century of hard neuroscience; they are "easy" solely conceptually, because we already know what kind of explanation (computational/neural mechanism performing a cognitive function) would solve them.',
    },
    {
      id: 'trap-levine-equals-dualist',
      trapName: 'The Gap-Equals-Dualism Trap',
      confusedPair: 'Levine’s Explanatory Gap vs. Chalmers’s ontological Property Dualism',
      whySmartLearnersFallForIt:
        'Both argue physical accounts leave a mystery about why brain states feel the way they do.',
      exactDistinction:
        'Joseph Levine originally introduced the Explanatory Gap as an epistemological problem for materialism, cautiously withholding full endorsement of metaphysical dualism; Chalmers goes further from epistemic conceivability to metaphysical anti-physicalism.',
    },
    {
      id: 'trap-type-a-vs-type-b',
      trapName: 'The Physicalist Monolith Trap',
      confusedPair: 'Type-A Materialism (Dennett/Frankish) vs. Type-B Materialism (Loar/Papineau)',
      whySmartLearnersFallForIt:
        'Both reject dualism and claim consciousness is physical.',
      exactDistinction:
        'Type-A denies there is even an epistemic/explanatory gap (zombies aren’t genuinely conceivable once all functions are understood); Type-B concedes zombies ARE conceivable and Mary experiences an epistemic shock, yet insists phenomenal concepts simply pick out physical states.',
    },
    {
      id: 'trap-panpsychism-rocks',
      trapName: 'The Thinking-Rock Caricature',
      confusedPair: 'Strawson/Chalmers panpsychism vs. claiming rocks have beliefs, pains, and emotions',
      whySmartLearnersFallForIt:
        '"Pan-psychism" literally sounds like "everything has a psyche/human mind."',
      exactDistinction:
        'Modern micropsychism attributes rudimentary experiential/proto-experiential qualities only to fundamental physical ultimates (like quarks/fields), NOT to arbitrary macroscopic aggregates like rocks or chairs (which lack unified integration).',
    },
    {
      id: 'trap-transparency-invisible',
      trapName: 'The Invisible-Consciousness Trap',
      confusedPair: 'Representational "transparency of experience" vs. consciousness being non-existent',
      whySmartLearnersFallForIt:
        '"Transparent" suggests you can’t notice experience at all.',
      exactDistinction:
        'Harman and Tye’s transparency thesis claims when you introspect a blue visual experience, you look *through* the experience to apparent properties of the blue sky (not intrinsic "mental paint"), explaining qualia as representational content rather than denying consciousness.',
    },
    {
      id: 'trap-iit-functionalism',
      trapName: 'The IIT-Is-Functionalism Trap',
      confusedPair: 'Tononi’s IIT vs. functionalist theories like Global Workspace',
      whySmartLearnersFallForIt:
        'IIT uses mathematical information theory ("Integrated Information"), sounding computational.',
      exactDistinction:
        'IIT is emphatically ANTI-functionalist: Tononi shows two systems with identical input-output behavior (e.g., an integrated recurrent network vs. an unrolled feedforward lookup network) have radically different Φ and hence different consciousness.',
    },
  ],
  questions: [
    // BASIC (Q1–Q12)
    {
      id: 'cons-q01',
      number: 1,
      tier: 'Basic',
      topic: 'Nagel: Subjective Character',
      sourceAnchor: 'Thomas Nagel, "What Is It Like to Be a Bat?" (1974)',
      stem: 'What criterion does Thomas Nagel propose for whether an organism possesses conscious experience?',
      options: [
        'Whether there is "something that it is like to be" that organism—a subjective, first-person point of view',
        'Whether the organism can pass a linguistic Turing test',
        'Whether the organism has a human-sized prefrontal cortex',
        'Whether the organism can solve mathematical equations',
      ],
      correctIndex: 0,
      correctExplanation:
        'Nagel writes that "fundamentally an organism has conscious mental states if and only if there is something that it is like to be that organism—something it is like for the organism."',
      distractorAnalysis: {
        1: {
          trapName: 'Linguistic Chauvinism Trap',
          whyTempting: 'Language is a standard cognitive marker.',
          refutation: 'Bats lack human language altogether, yet Nagel treats bats as unmistakably conscious.',
        },
        2: {
          trapName: 'Anthropocentric Anatomy Trap',
          whyTempting: 'Prefrontal cortex features in human consciousness theories.',
          refutation: 'Nagel deliberately chooses bats (with alien echolocation) to escape human neural chauvinism.',
        },
        3: {
          trapName: 'Intellectualist Bias',
          whyTempting: 'Cognition is often equated with higher reasoning.',
          refutation: 'Raw sensory/echolocatory phenomenology does not require mathematical reasoning.',
        },
      },
    },
    {
      id: 'cons-q02',
      number: 2,
      tier: 'Basic',
      topic: 'Chalmers: Easy vs. Hard Problems',
      sourceAnchor: 'David Chalmers, "Facing Up to the Problem of Consciousness" (1995)',
      stem: 'In David Chalmers’s distinction, which of the following belongs to the "easy problems" of consciousness rather than the "hard problem"?',
      options: [
        'Explaining why neural information integration is accompanied by subjective inner feel at all',
        'Bridging the metaphysical gap between physical structure and qualia',
        'Resolving why redness feels different from middle C rather than occurring in the dark',
        'Explaining how the brain discriminates stimuli, focuses attention, integrates information, and produces verbal reports',
      ],
      correctIndex: 3,
      correctExplanation:
        'Chalmers classifies cognitive-functional capacities—discrimination, categorization, reportability, attention, wake/sleep control—as "easy problems" because explaining a mechanism that performs those functions answers the question completely.',
      distractorAnalysis: {
        0: {
          trapName: 'Hard Problem Core',
          whyTempting: 'Both mention information.',
          refutation: 'Why physical processing gives rise to subjective experience at all is the very definition of the Hard Problem.',
        },
        2: {
          trapName: 'Qualitative Contrast Confusion',
          whyTempting: 'Sensory discrimination looks functional.',
          refutation: 'Explaining *behavioral* discrimination is easy; explaining why the *subjective feels* differ qualitatively is part of the Hard Problem.',
        },
        1: {
          trapName: 'Ontological Bridge Confusion',
          whyTempting: 'Metaphysics enters the paper.',
          refutation: 'Bridging structure and qualia is the Hard Problem itself, not an easy problem.',
        },
      },
    },
    {
      id: 'cons-q03',
      number: 3,
      tier: 'Basic',
      topic: 'Jackson: Mary’s Room Setup',
      sourceAnchor: 'Frank Jackson, "Epiphenomenal Qualia" (1982)',
      stem: 'In Frank Jackson’s "Mary’s Room" thought experiment, what is Mary supposed to know BEFORE leaving her black-and-white room?',
      options: [
        'Nothing at all about human biology or optics',
        'Only artistic poetry about sunsets',
        'Every physical, chemical, and neurophysiological fact about color vision (wavelengths, cones, V4 cortex, neural firing)',
        'Only what it feels like subjectively to see green',
      ],
      correctIndex: 2,
      correctExplanation:
        'Jackson stipulates Mary is a brilliant color scientist who acquires complete physical information about color perception via black-and-white lectures and monitors, so that any new knowledge upon seeing red challenges physical completeness.',
      distractorAnalysis: {
        0: {
          trapName: 'Ignorance Strawman',
          whyTempting: 'She is confined in a room.',
          refutation: 'The argument requires Mary to possess *complete* physical knowledge of color vision; otherwise a physicalist could just say she lacked physics facts.',
        },
        1: {
          trapName: 'Humanities Distractor',
          whyTempting: 'Poetry discusses color emotionally.',
          refutation: 'Mary is specifically a neuroscientist/physicist mastering exhaustive physical science.',
        },
        3: {
          trapName: 'Room-Condition Violation',
          whyTempting: 'Green is not red.',
          refutation: 'Mary’s room is strictly black-and-white (achromatic), depriving her of all chromatic experience.',
        },
      },
    },
    {
      id: 'cons-q04',
      number: 4,
      tier: 'Basic',
      topic: 'Philosophical Zombies',
      sourceAnchor: 'David Chalmers, The Conscious Mind (1996)',
      stem: 'How is a "philosophical zombie" defined in contemporary consciousness studies?',
      options: [
        'A brain-dead corpse reanimated by magic that stumbles clumsily',
        'A molecule-for-molecule physical and functional duplicate of a normal human being that lacks any conscious inner experience ("all is dark inside")',
        'A person in deep anesthesia who makes no physical movements',
        'A conscious robot made of silicon chips',
      ],
      correctIndex: 1,
      correctExplanation:
        'A philosophical zombie is physically, behaviorally, and functionally indistinguishable from a normal human—saying "I feel pain!" and passing every neurological scan—yet possesses zero phenomenal consciousness.',
      distractorAnalysis: {
        0: {
          trapName: 'Hollywood Zombie Trap',
          whyTempting: 'Pop culture uses "zombie" for undead monsters.',
          refutation: 'Philosophical zombies behave identically to ordinary humans in every observable detail.',
        },
        2: {
          trapName: 'Coma/Anesthesia Error',
          whyTempting: 'Anesthetized patients lack consciousness.',
          refutation: 'Anesthetized patients are neither physically nor behaviorally identical to waking humans.',
        },
        3: {
          trapName: 'Substrate Replacement Confusion',
          whyTempting: 'Robots test substrate dependence.',
          refutation: 'A zombie is microphysically identical (carbon neurons and all) to a conscious human.',
        },
      },
    },
    {
      id: 'cons-q05',
      number: 5,
      tier: 'Basic',
      topic: 'Definition of Qualia',
      sourceAnchor: 'C.I. Lewis (1929); Nagel (1974); Jackson (1982)',
      stem: 'Which phrase best captures what philosophers mean by "qualia"?',
      options: [
        'Unconscious computational subroutines in early visual cortex',
        'The felt, subjective, qualitative properties of conscious experience (like the hurtfulness of pain or felt redness)',
        'Public behavioral dispositions to say "ouch"',
        'Purely objective electromagnetic wavelength frequencies in nanometers',
      ],
      correctIndex: 1,
      correctExplanation:
        'Qualia (singular: quale) are the intrinsic qualitative "feels" or phenomenal characters of conscious states—what it is like subjectively to taste espresso or see vermilion.',
      distractorAnalysis: {
        0: {
          trapName: 'Subpersonal Confusion',
          whyTempting: 'Visual cortex processes color.',
          refutation: 'Unconscious subroutines by definition lack phenomenal feel.',
        },
        2: {
          trapName: 'Behaviorist Reduction',
          whyTempting: 'Pain-behavior tracks pain.',
          refutation: 'Qualia denote the inner felt quality, explicitly contrasted with outward dispositions.',
        },
        3: {
          trapName: 'Physical Stimulus Confusion',
          whyTempting: '700 nm light causes red perception.',
          refutation: 'Wavelengths are external physical quantities, whereas redness-as-experienced is qualitative.',
        },
      },
    },
    {
      id: 'cons-q06',
      number: 6,
      tier: 'Basic',
      topic: 'Levine’s Explanatory Gap',
      sourceAnchor: 'Joseph Levine, "Materialism and Qualia: The Explanatory Gap" (1983)',
      stem: 'Why does Joseph Levine argue that "pain = C-fiber firing" suffers from an "explanatory gap" that "water = H2O" does not?',
      options: [
        'Because once we know H2O’s molecular bonding and kinetic behavior, boiling at 100°C and liquidity follow intelligibly—whereas knowing C-fiber anatomy leaves unexplained WHY it feels painful rather than something else',
        'Because water is not made of physical molecules',
        'Because neuroscience has never found any brain correlations for pain',
        'Because C-fibers exist only in reptiles',
      ],
      correctIndex: 0,
      correctExplanation:
        'Levine highlights that chemical microstructure transparently explains water’s macro-causal roles (boiling, dissolving), leaving no mystery; by contrast, brain physiology fails to make intelligible why neural firing produces *this* subjective pain-feel.',
      distractorAnalysis: {
        1: {
          trapName: 'Chemistry Denial',
          whyTempting: 'None.',
          refutation: 'Levine treats water = H2O as the paradigm of a successful reductive explanation.',
        },
        2: {
          trapName: 'Empirical Ignorance Misattribution',
          whyTempting: 'C-fibers are a philosopher’s shorthand.',
          refutation: 'Even given complete neural-correlate knowledge, the *why-it-feels-like-this* explanatory gap persists.',
        },
        3: {
          trapName: 'Biological Falsehood',
          whyTempting: 'None.',
          refutation: 'Mammals (including humans) have nociceptive C-fibers.',
        },
      },
    },
    {
      id: 'cons-q07',
      number: 7,
      tier: 'Basic',
      topic: 'Block: P vs. A Consciousness',
      sourceAnchor: 'Ned Block, "On a Confusion about a Function of Consciousness" (1995)',
      stem: 'In Ned Block’s distinction between Phenomenal (P) consciousness and Access (A) consciousness, what defines A-consciousness?',
      options: [
        'A mental state’s informational content being poised for direct use in reasoning, rational control of action, and verbal report',
        'Purely ineffable sensory redness independent of any cognitive use',
        'Dreamless slow-wave sleep',
        'Unconscious blindsight processing',
      ],
      correctIndex: 0,
      correctExplanation:
        'Block defines a state as A-conscious if its content is broadcast/poised for free use in reasoning and direct control of speech and action—distinguishing cognitive accessibility from experiential feel (P-consciousness).',
      distractorAnalysis: {
        1: {
          trapName: 'P/A Reversal',
          whyTempting: 'Both terms belong to Block’s pair.',
          refutation: 'Ineffable experiential feel defines P-consciousness, not A-consciousness.',
        },
        2: {
          trapName: 'Unconscious State Trap',
          whyTempting: 'Sleep alters consciousness.',
          refutation: 'Slow-wave sleep typically lacks A-consciousness.',
        },
        3: {
          trapName: 'Blindsight Conflation',
          whyTempting: 'Block famously discusses blindsight.',
          refutation: 'Standard blindsight lacks BOTH P-consciousness and spontaneous A-consciousness (patients must be forced to guess).',
        },
      },
    },
    {
      id: 'cons-q08',
      number: 8,
      tier: 'Basic',
      topic: 'Global Workspace Theory',
      sourceAnchor: 'Bernard Baars (1988); Stanislas Dehaene (2014)',
      stem: 'What central metaphor and mechanism defines Global Workspace Theory (Baars) and Global Neuronal Workspace (Dehaene)?',
      options: [
        'A lonely homunculus viewing an immaterial Cartesian cinema',
        'A central "theater stage" / fronto-parietal broadcast network where specialized unconscious modules compete to gain global ignition and share information brain-wide',
        'A single master neuron located inside the pineal gland',
        'Quantum entanglement inside microtubules alone without cortical networks',
      ],
      correctIndex: 1,
      correctExplanation:
        'Baars’s theater/blackboard metaphor—neuralized by Dehaene, Kerszberg, and Changeux—holds that information becomes conscious when long-range fronto-parietal pyramidal neurons ignite to broadcast it globally across specialized subsystems.',
      distractorAnalysis: {
        0: {
          trapName: 'Cartesian Theater Misreading',
          whyTempting: 'Baars uses the "theater" metaphor.',
          refutation: 'Baars explicitly distinguishes his Global Workspace (distributed audience/broadcast architecture) from Dennett’s condemned Cartesian Theater with an inner homunculus.',
        },
        2: {
          trapName: 'Cartesian Pineal Trap',
          whyTempting: 'Both seek neural integration.',
          refutation: 'GNW emphasizes widely distributed fronto-parietal cortical networks, not a single pineal point.',
        },
        3: {
          trapName: 'Orch-OR Confusion',
          whyTempting: 'Penrose and Hameroff study consciousness.',
          refutation: 'Microtubule quantum gravity is Penrose-Hameroff’s Orch-OR theory, entirely distinct from Dehaene’s GNW.',
        },
      },
    },
    {
      id: 'cons-q09',
      number: 9,
      tier: 'Basic',
      topic: 'Integrated Information Theory (IIT)',
      sourceAnchor: 'Giulio Tononi (2004, 2014)',
      stem: 'In Giulio Tononi’s Integrated Information Theory (IIT), what does the scalar quantity Φ (Phi) measure?',
      options: [
        'The sheer number of neurons or transistors regardless of wiring',
        'The amount of glucose consumed by the brain per minute',
        'The speed of motor reflexes in milliseconds',
        'The degree of irreducible integrated information generated by a system’s parts working as a unified whole beyond what independent parts generate',
      ],
      correctIndex: 3,
      correctExplanation:
        'Φ measures how much cause-effect information is lost if a system is partitioned at its Minimum Information Partition (MIP)—capturing both differentiation (richness of states) and integration (unity).',
      distractorAnalysis: {
        0: {
          trapName: 'Neuron-Count Trap',
          whyTempting: 'Larger brains often seem more conscious.',
          refutation: 'The cerebellum has far more neurons than the cortex (~69 billion vs. ~16 billion), yet IIT predicts low Φ for the cerebellum because its modules are largely parallel and un-integrated.',
        },
        2: {
          trapName: 'Behavioral Speed Trap',
          whyTempting: 'Fast reflexes look responsive.',
          refutation: 'Feedforward reflex arcs can be lightning-fast while having Φ = 0.',
        },
        1: {
          trapName: 'Metabolic Reduction Trap',
          whyTempting: 'PET scans measure glucose metabolism.',
          refutation: 'Metabolic energy expenditure does not measure causal integration.',
        },
      },
    },
    {
      id: 'cons-q10',
      number: 10,
      tier: 'Basic',
      topic: 'Strawson’s Panpsychism',
      sourceAnchor: 'Galen Strawson, "Realistic Monism: Why Physicalism Entails Panpsychism" (2006)',
      stem: 'Why does Galen Strawson claim that true "realistic physicalism" leads to panpsychism?',
      options: [
        'Because ancient myths say rivers have human personalities',
        'Because physics proves human souls leave the body at death',
        'Because conscious experience is undeniably real, and it cannot emerge miraculously from wholly non-experiential physical ultimates—so basic physical matter must already have experiential nature',
        'Because panpsychism denies physical reality altogether',
      ],
      correctIndex: 2,
      correctExplanation:
        'Strawson argues that since experience exists and radical "ex nihilo" emergence from utterly non-experiential stuff is incoherent, a consistent physicalist monist must hold that fundamental physical entities possess experientiality.',
      distractorAnalysis: {
        0: {
          trapName: 'Animist Caricature',
          whyTempting: 'Panpsychism sounds like animism.',
          refutation: 'Strawson’s argument is analytic metaphysics of emergence and physics, not mythological animism.',
        },
        1: {
          trapName: 'Substance Dualism Trap',
          whyTempting: 'Both oppose standard materialism.',
          refutation: 'Strawson calls his view physicalist monism—explicitly rejecting Cartesian disembodied souls.',
        },
        3: {
          trapName: 'Anti-Physicalist Misreading',
          whyTempting: 'Panpsychism sounds idealistic.',
          refutation: 'Strawson titles his paper "Why Physicalism Entails Panpsychism"—arguing experientiality IS physical reality’s intrinsic nature.',
        },
      },
    },
    {
      id: 'cons-q11',
      number: 11,
      tier: 'Basic',
      topic: 'Frankish’s Illusionism',
      sourceAnchor: 'Keith Frankish, "Illusionism as a Theory of Consciousness" (2016)',
      stem: 'What does Keith Frankish’s "illusionism" assert about phenomenal consciousness (classic intrinsic qualia)?',
      options: [
        'That human beings are asleep 24 hours a day',
        'That consciousness exists only in human language after 1900',
        'That dualism is obviously true',
        'That phenomenal properties (ineffable, non-physical/non-functional feels) do not literally exist; introspection merely represents complex physical/reactive states as if they had such qualitative properties',
      ],
      correctIndex: 3,
      correctExplanation:
        'Illusionism denies phenomenal realism (classic qualia) while taking seriously our introspective impression of them—arguing that internal monitoring systems paint complex physical/functional states ("quasi-phenomenal properties") in illusory phenomenal colors.',
      distractorAnalysis: {
        0: {
          trapName: 'Literal Sleep Distractor',
          whyTempting: 'None.',
          refutation: 'Illusionists fully accept waking perceptual discrimination and cognitive access.',
        },
        2: {
          trapName: 'Opposing-Camp Inversion',
          whyTempting: 'Both talk extensively about qualia.',
          refutation: 'Illusionism is the most radical physicalist rejection of dualist qualia.',
        },
        1: {
          trapName: 'Julian Jaynes Confusion',
          whyTempting: 'Jaynes proposed a late historical origin of bicameral consciousness.',
          refutation: 'Frankish’s illusionism is a cognitive-architecture thesis about human/animal introspection, not a 20th-century historical invention.',
        },
      },
    },
    {
      id: 'cons-q12',
      number: 12,
      tier: 'Basic',
      topic: 'Higher-Order Thought (HOT) Theory',
      sourceAnchor: 'David Rosenthal, Consciousness and Mind (2005)',
      stem: 'According to David Rosenthal’s Higher-Order Thought (HOT) theory, what makes a mental state (such as a visual perception of blue) a *conscious* state?',
      options: [
        'Being located inside the retina rather than the cortex',
        'Having high Φ regardless of self-representation',
        'Being the intentional target of an accompanying higher-order thought to the effect that one is currently in that mental state',
        'Having intrinsic non-representational mental paint',
      ],
      correctIndex: 2,
      correctExplanation:
        'Rosenthal’s Transitivity Principle states a conscious state is a state we are aware of being in; HOT theory explains that awareness via an assertoric, non-inferential higher-order thought representing oneself as in the first-order state.',
      distractorAnalysis: {
        0: {
          trapName: 'Peripheral Organ Error',
          whyTempting: 'Vision begins in the retina.',
          refutation: 'Retinal firing is unconscious sensory transduction.',
        },
        1: {
          trapName: 'IIT Conflation',
          whyTempting: 'IIT is a competing theory.',
          refutation: 'IIT is a first-order intrinsic integration theory, rejecting higher-order thought necessity.',
        },
        3: {
          trapName: 'First-Order Qualia Trap',
          whyTempting: 'Qualia realists rely on intrinsic first-order feel.',
          refutation: 'HOT holds that first-order states in isolation (without a HOT) remain completely unconscious.',
        },
      },
    },

    // INTERMEDIATE (Q13–Q25)
    {
      id: 'cons-q13',
      number: 13,
      tier: 'Intermediate',
      topic: 'Mary’s Room: Ability Hypothesis',
      sourceAnchor: 'David Lewis, "What Experience Teaches" (1988); Laurence Nemirow (1980)',
      stem: 'How does David Lewis’s "Ability Hypothesis" defend physicalism against Jackson’s Mary’s Room argument?',
      options: [
        'By claiming Mary already experienced red inside her womb',
        'By arguing Mary acquires no new propositional information/fact ("knowing-that"), only new practical capacities ("knowing-how" to recognize, imagine, and remember red)',
        'By conceding that Mary learns a non-physical quale',
        'By denying that Mary knew neurophysiology beforehand',
      ],
      correctIndex: 1,
      correctExplanation:
        'Lewis and Nemirow argue that knowing what an experience is like is practical know-how (like knowing how to ride a bike or wiggle one’s ears), not propositional factual knowledge—so physical omniscience leaves no missing factual truth.',
      distractorAnalysis: {
        0: {
          trapName: 'Empirical Loophole Trap',
          whyTempting: 'Some critics question whether a human eye develops normally in monochrome.',
          refutation: 'Jackson stipulates ideal neuro-development; Lewis meets the argument head-on conceptually rather than via developmental biology loopholes.',
        },
        2: {
          trapName: 'Anti-Physicalist Surrender',
          whyTempting: 'That is Jackson’s original conclusion.',
          refutation: 'Lewis explicitly defends physicalism against Jackson.',
        },
        3: {
          trapName: 'Premise Denial Trap',
          whyTempting: 'Physicalists sometimes doubt future science.',
          refutation: 'Lewis grants Premise 1 (complete physical propositional knowledge) to defeat Premise 2–3.',
        },
      },
    },
    {
      id: 'cons-q14',
      number: 14,
      tier: 'Intermediate',
      topic: 'Mary’s Room: Phenomenal Concept Strategy',
      sourceAnchor: 'Brian Loar, "Phenomenal States" (1990/1997); David Papineau (2002)',
      stem: 'How does the "Phenomenal Concept Strategy" (Loar, Papineau, Balog) differ from the Ability Hypothesis in answering Jackson’s Knowledge Argument?',
      options: [
        'It grants Mary gains genuinely new propositional knowledge—an old physical/neurophysiological state grasped under a brand-new, conceptually isolated first-person phenomenal concept',
        'It denies Mary learns any new concepts at all',
        'It endorses Cartesian dualism',
        'It claims phenomenal concepts are meaningless sounds',
      ],
      correctIndex: 0,
      correctExplanation:
        'Unlike Lewis (who reduces "what it’s like" to non-factual abilities), Phenomenal Concept theorists grant Mary forms new *beliefs/propositions* ("So *this* is what seeing red is!"), yet explain that novelty via a distinct recognitional mode of presentation referring to the very same physical brain state she already knew third-personally.',
      distractorAnalysis: {
        1: {
          trapName: 'Eliminativist Collapse',
          whyTempting: 'Both defend physicalism.',
          refutation: 'The entire point of Loar’s strategy is positing genuine *phenomenal concepts* acquired only via experience.',
        },
        2: {
          trapName: 'Dualist Misreading',
          whyTempting: 'Granting new propositional thoughts sounds anti-physicalist.',
          refutation: 'Just as learning "Clark Kent = Superman" creates a new belief without creating a second person, new phenomenal concepts need not introduce new non-physical properties.',
        },
        3: {
          trapName: 'Logical Positivism Trap',
          whyTempting: 'Verificationists dismissed metaphysical terms.',
          refutation: 'Phenomenal concepts are rich, meaningful indexical/quotational concepts.',
        },
      },
    },
    {
      id: 'cons-q15',
      number: 15,
      tier: 'Intermediate',
      topic: 'Chalmers’s Type-A through Type-F Map',
      sourceAnchor: 'David Chalmers, "Consciousness and Its Place in Nature" (2003)',
      stem: 'In Chalmers’s taxonomy (Types A–F), what defines "Type-B Materialism"?',
      options: [
        'Denying consciousness exists or denying any epistemic gap between physical functions and experience',
        'Holding that consciousness is a non-physical immaterial soul interacting via the pineal gland',
        'Accepting that zombies are conceivable and an epistemic/explanatory gap exists, while maintaining that phenomenal consciousness is nonetheless metaphysically identical to physical states (an a posteriori identity)',
        'Holding that fundamental physical particles carry intrinsic proto-experiential properties',
      ],
      correctIndex: 2,
      correctExplanation:
        'Type-A (Dennett, Frankish) denies the epistemic gap; Type-B (Loar, Papineau, Tye, Block) accepts the epistemic gap/zombie conceivability yet insists on a posteriori metaphysical identity; Type-D is interactionist dualism; Type-F is Russellian monism/panpsychism.',
      distractorAnalysis: {
        0: {
          trapName: 'Type-A Confusion',
          whyTempting: 'Both Type-A and Type-B are materialisms.',
          refutation: 'Denying the epistemic gap/zombie conceivability defines Type-A, not Type-B.',
        },
        1: {
          trapName: 'Type-D Confusion',
          whyTempting: 'Part of the same A–F taxonomy.',
          refutation: 'Interactionist dualism is Type-D ("D" for Descartes/Dualism).',
        },
        3: {
          trapName: 'Type-F Confusion',
          whyTempting: 'Part of the same A–F taxonomy.',
          refutation: 'Russellian panpsychism/protopanpsychism is Type-F.',
        },
      },
    },
    {
      id: 'cons-q16',
      number: 16,
      tier: 'Intermediate',
      topic: 'Dennett’s Multiple Drafts Model',
      sourceAnchor: 'Daniel Dennett, Consciousness Explained (1991), Ch. 5',
      stem: 'What philosophical myth is Daniel Dennett’s "Multiple Drafts Model" explicitly designed to dismantle?',
      options: [
        'The existence of human visual retinas',
        'The "Cartesian Theater"—the lingering assumption (even among materialists) of a central finish line in the brain where "everything comes together" for a single conscious spectator',
        'The possibility of computer memory',
        'The evolutionary selection of color vision',
      ],
      correctIndex: 1,
      correctExplanation:
        'Dennett argues that even theorists who reject Descartes’s immaterial soul often unconsciously preserve a physical "Cartesian Theater"—a central point where unconscious drafts cross into conscious screening—whereas in reality parallel editorial revisions happen across brain networks with no single finish line.',
      distractorAnalysis: {
        0: {
          trapName: 'Biological Denial Error',
          whyTempting: 'None.',
          refutation: 'Dennett grounds his model in perceptual timing illusions (phi phenomenon, cutaneous rabbit) and visual neuroscience.',
        },
        2: {
          trapName: 'Computational Denial Error',
          whyTempting: 'Dennett critiques strict serialism.',
          refutation: 'Dennett models consciousness via Joycean virtual machines running on parallel neural hardware.',
        },
        3: {
          trapName: 'Adaptationist Confusion',
          whyTempting: 'Dennett wrote Darwin’s Dangerous Idea.',
          refutation: 'Dennett strongly supports evolutionary accounts of vision.',
        },
      },
    },
    {
      id: 'cons-q17',
      number: 17,
      tier: 'Intermediate',
      topic: 'Block’s Overflow & Sperling Paradigm',
      sourceAnchor: 'Ned Block, BBS (2007); George Sperling (1960)',
      stem: 'How does Ned Block interpret George Sperling’s 12-letter tachistoscopic grid experiment to argue that Phenomenal consciousness overflows Access consciousness?',
      options: [
        'Subjects experience seeing all 12 letters sharply ("P-richness"), yet can report only 3–4—and because a delayed tone cue enables reporting *any* row reliably, all 12 letter-identities must have been represented phenomenally before working-memory bottlenecks filtered A-access',
        'Subjects remember all 12 letters for several hours without cues',
        'Subjects hallucinate letters that were never flashed',
        'The experiment proves prefrontal cortex generates visual qualia directly',
      ],
      correctIndex: 0,
      correctExplanation:
        'In Sperling’s partial-report task, subjects feel they saw all 12 letters; un-cued whole report yields ~4, yet a post-stimulus tone cuing *any* random row yields near-perfect row recall—which Block takes as evidence for high-capacity sensory P-consciousness in visual cortex overflowing limited prefrontal A-consciousness.',
      distractorAnalysis: {
        1: {
          trapName: 'Long-Term Memory Error',
          whyTempting: 'High capacity sounds like long retention.',
          refutation: 'Iconic sensory persistence decays within a few hundred milliseconds.',
        },
        2: {
          trapName: 'Illusionist Counter-Spin',
          whyTempting: 'GNW/illusionists (Kouider, Dennett) argue subjects only represent generic "letter-ness" until cued.',
          refutation: 'That is the *opponent’s* ("fridge-light illusion") reply to Block, not Block’s own overflow argument.',
        },
        3: {
          trapName: 'Prefrontal Localization Reversal',
          whyTempting: 'Prefrontal cortex is central in GNW.',
          refutation: 'Block argues the rich P-mesh lives in posterior sensory cortex, independent of prefrontal working-memory access.',
        },
      },
    },
    {
      id: 'cons-q18',
      number: 18,
      tier: 'Intermediate',
      topic: 'First-Order Representationalism & Transparency',
      sourceAnchor: 'Gilbert Harman (1990); Michael Tye, Ten Problems of Consciousness (1995)',
      stem: 'What is the "transparency of experience" argument advanced by Gilbert Harman and Michael Tye in support of First-Order Representationalism?',
      options: [
        'X-rays pass straight through human brains without scattering',
        'Consciousness plays no role in biological evolution',
        'All human thoughts are immediately readable by other people',
        'When we introspect a visual experience (e.g., looking at a blue ocean), we are aware only of the apparent external properties represented (the blue expanse), never of intrinsic non-representational "mental paint" qualities of the experience itself',
      ],
      correctIndex: 3,
      correctExplanation:
        'Harman and Tye argue that trying to attend to "the experience itself" yields only the worldly objects and qualities represented—showing phenomenal character (qualia) supervenes on or is identical with poised, abstract, non-conceptual intentional content (Tye’s PANIC).',
      distractorAnalysis: {
        0: {
          trapName: 'Physical Optics Literalism',
          whyTempting: '"Transparency" literally applies to glass or X-rays.',
          refutation: 'In consciousness studies, transparency is G.E. Moore’s / Harman’s phenomenological metaphor for introspection looking straight through to represented objects.',
        },
        2: {
          trapName: 'Mind-Reading Confusion',
          whyTempting: '"Transparent" can mean obvious to observers.',
          refutation: 'Transparency concerns first-person introspection, not third-person telepathy.',
        },
        1: {
          trapName: 'Epiphenomenalist Misattribution',
          whyTempting: 'Qualia debates touch epiphenomenalism.',
          refutation: 'Dretske and Tye are naturalists who treat conscious intentional representation as biologically functional.',
        },
      },
    },
    {
      id: 'cons-q19',
      number: 19,
      tier: 'Intermediate',
      topic: 'GNW: Subliminal vs. Conscious Ignition',
      sourceAnchor: 'Stanislas Dehaene, Consciousness and the Brain (2014), Ch. 4–5',
      stem: 'In Stanislas Dehaene’s Global Neuronal Workspace experiments comparing masked (unconscious) versus unmasked (conscious) words, what neural transition distinguishes conscious access?',
      options: [
        'Complete silence in primary visual cortex during unconscious trials',
        'Instantaneous 5 ms response in the brainstem',
        'Activity confined strictly to the spinal cord',
        'An all-or-none, late (~250–300 ms) non-linear "global ignition" across prefrontal and parietal association cortices accompanied by a P3b event-related potential and sustained gamma/beta synchrony',
      ],
      correctIndex: 3,
      correctExplanation:
        'Dehaene’s masking and attentional-blink studies show subliminal words still trigger strong feedforward waves into visual and semantic areas, but only conscious stimuli cross a threshold into sudden, non-linear fronto-parietal ignition (~300 ms, P3b wave).',
      distractorAnalysis: {
        0: {
          trapName: 'Feedforward Suppression Error',
          whyTempting: 'Unconscious feels like zero brain activity.',
          refutation: 'Dehaene famously showed masked words activate V1, word-form areas, and even motor priming without conscious awareness.',
        },
        2: {
          trapName: 'Subcortical Reflex Error',
          whyTempting: 'Spinal reflexes are unconscious.',
          refutation: 'Conscious access in GNW is explicitly cortical (long-range layer 2/3 pyramidal fronto-parietal networks).',
        },
        1: {
          trapName: 'Timing Inversion',
          whyTempting: 'Early potentials exist (e.g., N1/P1).',
          refutation: 'GNW identifies late (~300 ms) P3b ignition, NOT early 5–100 ms sensory sweeps, as the signature of conscious broadcast.',
        },
      },
    },
    {
      id: 'cons-q20',
      number: 20,
      tier: 'Intermediate',
      topic: 'IIT: Five Phenomenological Axioms',
      sourceAnchor: 'Oizumi, Albantakis & Tononi, "From the Phenomenology to the Mechanisms of Consciousness: IIT 3.0" (2014)',
      stem: 'Why does Tononi’s Integrated Information Theory begin with five phenomenological "axioms" (intrinsic existence, composition, information, integration, exclusion) before formulating physical postulates?',
      options: [
        'Because IIT rejects all empirical neuroscience',
        'Because Aristotle’s five elements map one-to-one onto consciousness',
        'To derive necessary physical substrate properties directly from undeniable, immediate features of conscious experience itself—rather than trying to guess how behavior produces experience',
        'Because Tononi believes language creates consciousness',
      ],
      correctIndex: 2,
      correctExplanation:
        'IIT flips the standard third-person strategy: starting from what every experience manifestly is (it exists for itself, is structured, is specifically this way rather than others, is unified, and is definite in grain/border), it translates each axiom into a matching causal-physical postulate for substrates.',
      distractorAnalysis: {
        0: {
          trapName: 'Anti-Empirical Caricature',
          whyTempting: 'IIT starts from Descartes-style first-person axioms.',
          refutation: 'Tononi tests IIT extensively with TMS-EEG perturbation (Perturbational Complexity Index) in coma and anesthesia patients.',
        },
        1: {
          trapName: 'Ancient Cosmology Intrusion',
          whyTempting: 'Both count five.',
          refutation: 'IIT’s five axioms derive from information geometry and phenomenology, not ancient elements.',
        },
        3: {
          trapName: 'Linguistic Idealism Trap',
          whyTempting: '"Axioms" sounds linguistic.',
          refutation: 'IIT predicts infants and non-verbal animals possess rich Φ without language.',
        },
      },
    },
    {
      id: 'cons-q21',
      number: 21,
      tier: 'Intermediate',
      topic: 'Organizational Invariance (Fading/Dancing Qualia)',
      sourceAnchor: 'David Chalmers, "Absent Qualia, Fading Qualia, Dancing Qualia" (1995)',
      stem: 'What does David Chalmers aim to prove with his "Fading Qualia" and "Dancing Qualia" thought experiments (gradually replacing biological neurons one by one with functionally isomorphic silicon chips)?',
      options: [
        'That silicon chips can never run neural computations',
        'The Principle of Organizational Invariance: any two systems with the same fine-grained functional organization must have qualitatively identical conscious experiences—even if consciousness itself is non-reductive',
        'That consciousness disappears completely whenever even one neuron is replaced',
        'That physicalism is strictly true',
      ],
      correctIndex: 1,
      correctExplanation:
        'Chalmers argues that if replacing neurons with silicon chips caused qualia to fade or dance while functional behavior and introspective judgments stayed invariant ("I see bright red!"), the subject’s qualia and conscious beliefs would become bizarrely dissociated—supporting organizational invariance even under property dualism.',
      distractorAnalysis: {
        0: {
          trapName: 'Biological Chauvinism Confusion',
          whyTempting: 'Searle argues silicon lacks biological causal powers.',
          refutation: 'Chalmers’s argument specifically refutes Searle-style biological chauvinism in favor of substrate-neutral functional invariance.',
        },
        2: {
          trapName: 'Sudden-Drop Absurdity',
          whyTempting: 'One-by-one replacement tests continuity.',
          refutation: 'Chalmers asks whether qualia vanish suddenly or fade gradually—arguing both lead to implausible dissociation between experience and intact reports.',
        },
        3: {
          trapName: 'Physicalism Collapse Trap',
          whyTempting: 'Invariance sounds like functionalism.',
          refutation: 'Chalmers combines functional *invariance* (nomological correlation) with *non-reductive* naturalistic dualism (functionalism isn’t *identity*).',
        },
      },
    },
    {
      id: 'cons-q22',
      number: 22,
      tier: 'Intermediate',
      topic: 'HOT vs. Higher-Order Perception (Inner Sense)',
      sourceAnchor: 'David Rosenthal (2005) vs. William Lycan (1996) / D.M. Armstrong (1968)',
      stem: 'What distinguishes Higher-Order Thought (HOT, Rosenthal) from Higher-Order Perception / Inner Sense (HOP, Armstrong/Lycan)?',
      options: [
        'HOT explains consciousness via an assertoric conceptual thought about the target state (without a dedicated sensory organ or new phenomenology), whereas HOP models higher-order awareness on quasi-perceptual inner scanning',
        'HOT denies unconscious mental states exist, whereas HOP affirms them',
        'HOP is dualist, whereas HOT is panpsychist',
        'HOT requires linguistic speech aloud',
      ],
      correctIndex: 0,
      correctExplanation:
        'Both HOT and HOP are higher-order representational theories, but Armstrong/Lycan’s HOP treats introspection like an internal perceptual scanner (analogous to sensory organs), whereas Rosenthal insists there is no inner sense organ or extra higher-order sensory quality—only a thought.',
      distractorAnalysis: {
        1: {
          trapName: 'Unconscious Denial Trap',
          whyTempting: 'Both distinguish conscious from unconscious states.',
          refutation: 'Both HOT and HOP explicitly accept unconscious first-order mental states (e.g., subliminal perception).',
        },
        2: {
          trapName: 'Metaphysical Mislabeling',
          whyTempting: 'Both oppose naive qualia.',
          refutation: 'Both Rosenthal and Lycan are materialists/physicalists.',
        },
        3: {
          trapName: 'Vocalization Error',
          whyTempting: '"Thought" is linked to language.',
          refutation: 'Rosenthal allows non-verbal animals and infants to have simple non-linguistic higher-order thoughts.',
        },
      },
    },
    {
      id: 'cons-q23',
      number: 23,
      tier: 'Intermediate',
      topic: 'Inverted Spectrum Thought Experiment',
      sourceAnchor: 'John Locke, Essay II.xxxii.15; Ned Block (1990); Sydney Shoemaker (1982)',
      stem: 'What philosophical puzzle does the "Inverted Spectrum" thought experiment (two functionally and behaviorally identical observers whose phenomenal red and green are swapped) pose for functionalism and representationalism?',
      options: [
        'Whether light waves have objective physical frequencies',
        'Whether qualitative phenomenal character can vary independently of causal-functional role and external tracking relations',
        'Whether colorblindness exists empirically',
        'Whether mirrors invert left and right',
      ],
      correctIndex: 1,
      correctExplanation:
        'If Invert sees what Non-Invert experiences on green grass when looking at ripe tomatoes—while learning the exact same color words and behavioral discriminations—then functional role and external reference underdetermine phenomenal quality.',
      distractorAnalysis: {
        0: {
          trapName: 'Optics Distractor',
          whyTempting: '"Spectrum" comes from optics.',
          refutation: 'Physical wavelengths are held fixed; the inversion is strictly experiential.',
        },
        2: {
          trapName: 'Asymmetry Error',
          whyTempting: 'Colorblindness alters qualia.',
          refutation: 'Colorblindness collapses distinctions behaviorally, whereas a symmetric spectrum inversion is behaviorally undetectable (note: human perceptual space actually has asymmetries in red-green-blue-yellow hue spacing, complicating clean inversion).',
        },
        3: {
          trapName: 'Mirror Geometry Distractor',
          whyTempting: '"Inverted" appears in optics.',
          refutation: 'The thought experiment concerns qualitative color experience, not spatial reflection.',
        },
      },
    },
    {
      id: 'cons-q24',
      number: 24,
      tier: 'Intermediate',
      topic: 'Split-Brain & Unity of Consciousness',
      sourceAnchor: 'Thomas Nagel, "Brain Bisection and the Unity of Consciousness" (1971); Michael Gazzaniga',
      stem: 'Why did split-brain (corpus callosotomy) patients studied by Roger Sperry and Michael Gazzaniga puzzle philosophers of consciousness like Thomas Nagel?',
      options: [
        'Because split-brain patients lose all ability to speak or walk',
        'Because both hemispheres always experience identical hallucinations',
        'Because cutting the corpus callosum proves dualism',
        'Because under lateralized experimental presentation, left and right hemispheres can behave as two uncommunicating streams of perception and action—challenging the assumption that every human body houses a single indivisible Cartesian ego',
      ],
      correctIndex: 3,
      correctExplanation:
        'When sensory input is restricted to one hemisphere, split-brain patients can verbally name what the right visual field sees while their left hand (controlled by the mute right hemisphere) picks a different object matching the left visual field—prompting Nagel to argue there is no clean whole-number count ("one mind or two?") at the boundary.',
      distractorAnalysis: {
        0: {
          trapName: 'Clinical Exaggeration',
          whyTempting: 'Cutting major white-matter tracts sounds catastrophic.',
          refutation: 'In everyday life with free eye movements, split-brain patients behave remarkably normally and fluently.',
        },
        2: {
          trapName: 'Cartesian Misreading',
          whyTempting: 'Descartes argued the mind is indivisible.',
          refutation: 'Splitting consciousness via surgical severance of nerve fibers empirically undermines Descartes’s claim of an indivisible mental substance.',
        },
        1: {
          trapName: 'Symmetry Fabrication',
          whyTempting: 'Two hemispheres are anatomically symmetric.',
          refutation: 'Language and perceptual specializations are strongly lateralized, producing disunified rather than identical streams.',
        },
      },
    },
    {
      id: 'cons-q25',
      number: 25,
      tier: 'Intermediate',
      topic: 'Neural Correlates of Consciousness (NCC)',
      sourceAnchor: 'Francis Crick & Christof Koch (1990); David Chalmers (2000)',
      stem: 'How does David Chalmers precisely define a "Neural Correlate of Consciousness" (NCC) in contrast to a full causal-explanatory theory?',
      options: [
        'As an immaterial soul-anchor inside the hypothalamus',
        'As every atom in the entire universe',
        'As the minimal neural system N whose states are sufficient (within normal background conditions) for a specific conscious percept',
        'As a behavioral questionnaire administered after waking up',
      ],
      correctIndex: 2,
      correctExplanation:
        'Chalmers (2000) clarifies that an NCC is a *minimal* neural representational system sufficient for a conscious experience (excluding non-specific enabling conditions like blood oxygen or brainstem arousal unless directly constitutive)—remaining metaphysically neutral on why N yields consciousness.',
      distractorAnalysis: {
        0: {
          trapName: 'Dualist Anatomy Trap',
          whyTempting: 'Early theorists sought a single seat of the soul.',
          refutation: 'NCC research is neurobiological and typically targets distributed cortical/thalamic circuits.',
        },
        1: {
          trapName: 'Trivial Sufficiency Error',
          whyTempting: 'The whole universe suffices for everything inside it.',
          refutation: 'Chalmers includes the *minimal* clause specifically to rule out the whole brain or whole universe.',
        },
        3: {
          trapName: 'Method-vs-Substrate Swap',
          whyTempting: 'Experiments use subjective reports.',
          refutation: 'Questionnaires are measurement tools; the NCC itself is a neural state/process.',
        },
      },
    },

    // ADVANCED (Q26–Q38)
    {
      id: 'cons-q26',
      number: 26,
      tier: 'Advanced',
      topic: '2D Semantics in the Zombie Argument',
      sourceAnchor: 'David Chalmers, "The Two-Dimensional Argument Against Materialism" (2009)',
      stem: 'Why does Kripke/Chalmers’s reply to the "Water = H2O" objection turn on distinguishing "primary intension" (1-intension) from "secondary intension" (2-intension) for pain/consciousness?',
      options: [
        'Because water has no chemical formula',
        'Because H2O has two hydrogens and one oxygen',
        'For "water," its primary intension (clear drinkable liquid) comes apart from its secondary intension (H2O), letting us falsely imagine "water without H2O" by really imagining XYZ; for "consciousness," feeling conscious IS consciousness, so its primary and secondary intensions coincide and block that escape',
        'Because secondary intensions are always unknowable',
      ],
      correctIndex: 2,
      correctExplanation:
        'Physicalists argue "zombies" are an epistemic illusion like "water without H2O." Chalmers uses 2D semantics to reply: any world appearing watery (primary intension) without H2O only gives us a water-lookalike (XYZ), whereas any world appearing/feeling conscious IS genuinely conscious—so a world lacking consciousness under primary intension genuinely lacks consciousness metaphysically.',
      distractorAnalysis: {
        0: {
          trapName: 'Chemistry Absurdity',
          whyTempting: 'None.',
          refutation: '2D semantics affirms water = H2O necessarily under secondary intension.',
        },
        1: {
          trapName: 'Literal "2D" Pun',
          whyTempting: 'H2O contains a "2".',
          refutation: 'Two-dimensional semantics refers to two axes of possible worlds (worlds considered as actual vs. counterfactual), not molecular subscripts.',
        },
        3: {
          trapName: 'Epistemic Pessimism Trap',
          whyTempting: 'Essences require science.',
          refutation: 'Secondary intensions (like H2O) are routinely discovered by empirical science.',
        },
      },
    },
    {
      id: 'cons-q27',
      number: 27,
      tier: 'Advanced',
      topic: 'Chalmers’s Master Argument Against Type-B',
      sourceAnchor: 'David Chalmers, "Phenomenal Concepts and the Explanatory Gap" (2007)',
      stem: 'What dilemma does Chalmers’s "Master Argument" pose against the Phenomenal Concept Strategy (Type-B physicalism)?',
      options: [
        'Phenomenal concepts are too expensive to store in neurons',
        'Either our possession and behavior of phenomenal concepts CAN be fully explained physically (in which case a zombie also shares them, meaning those concepts don’t explain OUR genuine explanatory gap!), or they CANNOT be physically explained (refuting physicalism)',
        'Phenomenal concepts violate Modus Ponens',
        'Type-B physicalists reject empirical neuroscience',
      ],
      correctIndex: 1,
      correctExplanation:
        'Chalmers defines a psychological feature C (our epistemic situation regarding phenomenal concepts). If C is physically explainable, zombies share C yet lack consciousness—so C fails to explain why *conscious* beings face an explanatory gap; if C isn’t physically explainable, physicalism fails directly.',
      distractorAnalysis: {
        0: {
          trapName: 'Metabolic Fabrication',
          whyTempting: 'None.',
          refutation: 'The Master Argument is a modal/explanatory dilemma, not metabolic.',
        },
        2: {
          trapName: 'Formal Logic Error',
          whyTempting: 'Chalmers is rigorous formally.',
          refutation: 'Modus Ponens is untouched.',
        },
        3: {
          trapName: 'Empirical Caricature',
          whyTempting: 'Type-B is philosophical.',
          refutation: 'Type-B theorists (Papineau, Prinz, Loar) strongly embrace empirical neuroscience.',
        },
      },
    },
    {
      id: 'cons-q28',
      number: 28,
      tier: 'Advanced',
      topic: 'Panpsychism: The Combination Problem',
      sourceAnchor: 'William James (1890); David Chalmers, "The Combination Problem for Panpsychism" (2016)',
      stem: 'What is the "Subject-Summing" core of the Combination Problem confronting constitutive panpsychism?',
      options: [
        'Adding up electric charges in a circuit violates arithmetic',
        'Even if billions of micro-subjects (quarks/electrons) each have tiny individual experiences, it is utterly unintelligible how many distinct subjects combine into a single unified macro-subject (you) without each micro-subject’s experience remaining isolated',
        'Panpsychists cannot count neurons accurately',
        'Micro-experiences travel slower than the speed of light',
      ],
      correctIndex: 1,
      correctExplanation:
        'First pressed by William James (Principles of Psychology, Ch. VI: "Mind-Stuff Theory"), a hundred minds feeling individual small feelings do not automatically produce one super-mind feeling all of them together—making subject-combination look nearly as mysterious as emergence from non-experiential matter.',
      distractorAnalysis: {
        0: {
          trapName: 'Physics Confusion',
          whyTempting: 'Charges do sum linearly.',
          refutation: 'Physical quantities like mass and charge sum unproblematically; *conscious subjects* resist simple vector addition.',
        },
        2: {
          trapName: 'Counting Distractor',
          whyTempting: 'None.',
          refutation: 'Subject-summing is a conceptual/metaphysical puzzle, not a census difficulty.',
        },
        3: {
          trapName: 'Relativity Distractor',
          whyTempting: 'Panpsychism engages physics.',
          refutation: 'Relativistic speed limits do not generate the ontological privacy of subjects.',
        },
      },
    },
    {
      id: 'cons-q29',
      number: 29,
      tier: 'Advanced',
      topic: 'Russellian Monism & Structuralism of Physics',
      sourceAnchor: 'Bertrand Russell, The Analysis of Matter (1927); Philip Goff, Consciousness and Fundamental Reality (2017)',
      stem: 'What thesis about modern physics (borrowed from Bertrand Russell and Arthur Eddington) makes Russellian Monism attractive to anti-materialists?',
      options: [
        'Physics characterizes fundamental entities purely mathematically, relationally, and dispositionally (what mass or charge *does*), remaining silent on their intrinsic categorical nature ("quiddities")—leaving room for consciousness/proto-consciousness to be that intrinsic nature',
        'Physics is completely false and should be discarded',
        'Physics already defines electrons as conscious little humans',
        'Eddington proved tables have immaterial souls',
      ],
      correctIndex: 0,
      correctExplanation:
        'Russell argued physics gives us only abstract mathematical structure (causal/dispositional profiles: mass resists acceleration, charge attracts opposite charge), never what matter *is in itself*. Russellian Monism slots phenomenal or protophenomenal qualities into that categorical/intrinsic role.',
      distractorAnalysis: {
        1: {
          trapName: 'Anti-Science Strawman',
          whyTempting: 'Criticizing physics’ completeness sounds anti-science.',
          refutation: 'Russellian monists treat physics as wholly accurate within its structural/relational domain.',
        },
        2: {
          trapName: 'Micro-Anthropomorphism',
          whyTempting: 'Panpsychism attributes proto-experience widely.',
          refutation: 'Physics equations say nothing about mentality, and Russellians ascribe ultra-simple qualities—never human thoughts—to particles.',
        },
        3: {
          trapName: 'Two-Tables Misreading',
          whyTempting: 'Eddington famously contrasted the solid table with the atomic table.',
          refutation: 'Eddington’s point was about phenomenal experience and micro-physics, not table-souls.',
        },
      },
    },
    {
      id: 'cons-q30',
      number: 30,
      tier: 'Advanced',
      topic: 'IIT: The Exclusion Postulate & Subsystems',
      sourceAnchor: 'Oizumi, Albantakis & Tononi (2014), IIT 3.0',
      stem: 'In IIT, why does the "Exclusion" postulate stipulate that only the single spatiotemporal grain and boundary possessing the LOCAL MAXIMUM of integrated information (Φ_max) is conscious?',
      options: [
        'To forbid two different people in the same room from being conscious simultaneously',
        'Because IIT denies non-human animals can have Φ',
        'To prevent absurd proliferation of overlapping nested conscious minds (e.g., your whole brain, your brain minus one neuron, and each sub-circuit all being simultaneously conscious inside your skull)',
        'Because exclusion eliminates all feedforward connections from physics',
      ],
      correctIndex: 2,
      correctExplanation:
        'Without Exclusion, every subset of neurons in a cortex with non-zero Φ would constitute a separate conscious sub-subject nested inside you. IIT’s Exclusion postulate asserts only the single system-complex achieving maximal irreducible cause-effect power (Φ_max) actually exists as an experience.',
      distractorAnalysis: {
        0: {
          trapName: 'Solipsistic Misreading',
          whyTempting: 'Exclusion picks one winner.',
          refutation: 'Two separate people have separate local maxima (their respective cortices have far higher Φ internally than across air between them), so both are conscious.',
        },
        1: {
          trapName: 'Species Exclusion Error',
          whyTempting: 'The word "exclusion" sounds restrictive.',
          refutation: 'IIT is famously liberal across biological species, predicting rich consciousness in many mammals and birds.',
        },
        3: {
          trapName: 'Wiring Erasure Error',
          whyTempting: 'Feedforward nets have low Φ.',
          refutation: 'Physical feedforward wires still exist; Exclusion determines which causal boundary constitutes the conscious complex.',
        },
      },
    },
    {
      id: 'cons-q31',
      number: 31,
      tier: 'Advanced',
      topic: 'Critique of IIT: Scott Aaronson’s Expander Grids',
      sourceAnchor: 'Scott Aaronson, "Why I Am Not an Integrated Information Theorist" (2014); Tononi reply (2014)',
      stem: 'What counterexample did computer scientist Scott Aaronson construct to challenge Tononi’s claim that Φ is both necessary and sufficient for consciousness?',
      options: [
        'A biological octopus passing a mirror test',
        'A purely feedforward neural network winning at chess',
        'Simple passive two-dimensional grids of XOR logic gates or expander graphs arranged solely to maximize mathematical Φ while doing zero intelligent cognition or perceptual processing',
        'A human patient under general anesthesia',
      ],
      correctIndex: 2,
      correctExplanation:
        'Aaronson proved mathematically that an inert-looking grid of simple XOR gates / Vandermonde error-correcting circuitry can achieve arbitrarily astronomical Φ—seemingly implying an inactive logic-gate grid is vastly more conscious than a human being (which Tononi boldly bit the bullet on, arguing simple grid-like experiences feel uniform rather than human-rich).',
      distractorAnalysis: {
        0: {
          trapName: 'Animal Cognition Distractor',
          whyTempting: 'Octopuses test neural diversity.',
          refutation: 'Aaronson’s critique is purely mathematical-computational about trivial gate arrays.',
        },
        1: {
          trapName: 'Zero-Phi Inversion',
          whyTempting: 'Feedforward chess engines test the *opposite* direction.',
          refutation: 'Feedforward systems challenge Φ’s *necessity* (having intelligence with Φ=0), whereas Aaronson’s XOR expander grid directly targets Φ’s *sufficiency* (having giant Φ with zero cognitive sophistication).',
        },
        3: {
          trapName: 'Clinical Test Mix-Up',
          whyTempting: 'Anesthesia lowers PCI/Φ.',
          refutation: 'Anesthesia studies generally *support* IIT’s empirical clinical correlations rather than refuting Φ.',
        },
      },
    },
    {
      id: 'cons-q32',
      number: 32,
      tier: 'Advanced',
      topic: 'Illusionism vs. Eliminativism & Quasi-Phenomenal Properties',
      sourceAnchor: 'Keith Frankish, "Illusionism as a Theory of Consciousness" (2016)',
      stem: 'In Keith Frankish’s Illusionist framework, what are "quasi-phenomenal properties," and why does he introduce them?',
      options: [
        'Tiny non-physical souls attached to brain cells',
        'Real, non-illusory physical/functional properties of brain states (complex sensory-affective dispositions) that introspection *misrepresents* as simple, intrinsic, ineffable phenomenal qualia',
        'Optical illusions like the Müller-Lyer arrows only',
        'Cartesian clear and distinct innate ideas',
      ],
      correctIndex: 1,
      correctExplanation:
        'To avoid saying "nothing happens when you stub your toe," Frankish distinguishes *phenomenal* properties (non-physical/intrinsic illusions) from *quasi-phenomenal* properties: genuine physical/neurofunctional states that reliably trigger our illusory introspective judgments of "ineffable pain-feel."',
      distractorAnalysis: {
        0: {
          trapName: 'Dualist Contamination',
          whyTempting: 'None.',
          refutation: 'Frankish’s entire aim is eliminating non-physical qualia.',
        },
        2: {
          trapName: 'Perceptual-Only Reduction',
          whyTempting: 'Illusionists cite optical illusions as analogies.',
          refutation: 'Quasi-phenomenal properties are internal physical brain states misread by *introspection*, not external visual illusions.',
        },
        3: {
          trapName: 'Rationalist Innatism Trap',
          whyTempting: 'None.',
          refutation: 'Frankish works squarely inside empirical cognitive science and Type-A physicalism.',
        },
      },
    },
    {
      id: 'cons-q33',
      number: 33,
      tier: 'Advanced',
      topic: 'HOT Theory: Empty Higher-Order Thoughts',
      sourceAnchor: 'Ned Block (2011); David Rosenthal (2005, 2011)',
      stem: 'What famous objection to David Rosenthal’s Higher-Order Thought (HOT) theory concerns "targetless" or misrepresented higher-order thoughts?',
      options: [
        'Higher-order thoughts cannot occur in French',
        'Rosenthal denies humans can think about their own minds',
        'Higher-order thoughts travel backward in time',
        'If consciousness depends solely on a higher-order thought ("I am seeing red") rather than the first-order state itself, then an erroneous HOT with *no* matching first-order visual state at all would supposedly still produce a conscious experience of red—making first-order sensory cortex weirdly irrelevant',
      ],
      correctIndex: 3,
      correctExplanation:
        'Critics (Neander, Block, Byrne) ask: if I unconsciously see green (or nothing) while a misfiring HOT says "I am seeing red," what is it like for me? Rosenthal bites the bullet that subjective awareness tracks the HOT (even without a matching target), which critics argue severs consciousness implausibly from sensory perceptual machinery.',
      distractorAnalysis: {
        0: {
          trapName: 'Linguistic Absurdity',
          whyTempting: 'None.',
          refutation: 'HOT is language-independent.',
        },
        2: {
          trapName: 'Libet Timing Confusion',
          whyTempting: 'Libet discussed subjective antedating.',
          refutation: 'The targetless-HOT objection is structural (mismatch between higher- and first-order states), not backward causation.',
        },
        1: {
          trapName: 'Theory Reversal',
          whyTempting: 'None.',
          refutation: 'Thinking about one’s own mental states is the *very mechanism* of HOT theory.',
        },
      },
    },
    {
      id: 'cons-q34',
      number: 34,
      tier: 'Advanced',
      topic: 'Dennett’s "Quining Qualia"',
      sourceAnchor: 'Daniel C. Dennett, "Quining Qualia" (1988)',
      stem: 'In "Quining Qualia," which four traditional defining properties of "qualia" does Daniel Dennett argue are mutually incoherent via his "Chase and Sanborn" coffee-tasters thought experiment?',
      options: [
        'Ineffable, intrinsic, private, and directly/immediately apprehensible in consciousness',
        'Mass, charge, spin, and momentum',
        'Causal, physical, computational, and public',
        'Spatial, temporal, chemical, and evolutionary',
      ],
      correctIndex: 0,
      correctExplanation:
        'Dennett defines traditional qualia as properties that are ineffable, intrinsic, private, and directly apprehensible; using Chase and Sanborn (whose enjoyment of Maxwell House changes over years), he argues we cannot separate genuine qualitative change from shifting reactive judgments/memories, dissolving the four criteria.',
      distractorAnalysis: {
        1: {
          trapName: 'Physics Properties Trap',
          whyTempting: 'None.',
          refutation: 'Those are quantum/physical particle properties.',
        },
        2: {
          trapName: 'Opposite-Criteria Inversion',
          whyTempting: 'Those are properties Dennett *favors* in cognitive explanation.',
          refutation: 'Traditional qualia are explicitly defined as non-public, non-extrinsic, and non-computational.',
        },
        3: {
          trapName: 'Naturalistic Distractor',
          whyTempting: 'Dennett naturalizes mind.',
          refutation: 'Dennett targets the four classic Cartesian-inspired attributes of qualia.',
        },
      },
    },
    {
      id: 'cons-q35',
      number: 35,
      tier: 'Advanced',
      topic: 'Phenomenal Overflow vs. Fridge-Light Illusion',
      sourceAnchor: 'Sid Kouider et al. (2010); Ned Block (2007, 2011); Cohen & Dennett (2011)',
      stem: 'How do Global Workspace / Illusionist critics (like Cohen, Dennett, and Kouider) counter Block’s Sperling overflow argument using the "refrigerator-light illusion" analogy?',
      options: [
        'By arguing that just as opening the fridge makes it seem the light is *always* on, shifting attention to any cued Sperling row rapidly retrieves detailed letters from unconscious iconic memory—creating a false retrospective impression that all 12 letters were consciously detailed simultaneously',
        'By claiming refrigerators emit conscious photons',
        'By proving iconic memory lasts ten minutes',
        'By accepting Block’s P > A overflow completely',
      ],
      correctIndex: 0,
      correctExplanation:
        'Kouider and Dennett argue that before the cue, subjects have only an un-differentiated summary/gist ("a grid of generic letters"); whenever post-cue attention probes a row, details enter conscious access—tricking subjects into thinking every un-probed item was already phenomenally detailed (like thinking the fridge light stays on when closed).',
      distractorAnalysis: {
        1: {
          trapName: 'Literal Appliance Pun',
          whyTempting: 'None.',
          refutation: 'The fridge light is strictly an epistemic metaphor for attentional probing.',
        },
        2: {
          trapName: 'Memory Duration Error',
          whyTempting: 'Sperling studies iconic persistence.',
          refutation: 'Iconic trace fades in ~300–500 ms regardless of whether it is conscious or unconscious.',
        },
        3: {
          trapName: 'Agreement Reversal',
          whyTempting: 'Both cite Sperling.',
          refutation: 'The refrigerator-light analogy is specifically an *attack* on Block’s overflow thesis.',
        },
      },
    },
    {
      id: 'cons-q36',
      number: 36,
      tier: 'Advanced',
      topic: 'Epiphenomenalism & Self-Stultification',
      sourceAnchor: 'David Chalmers, The Conscious Mind (1996), Ch. 5; Frank Jackson (1982)',
      stem: 'Why do critics charge epiphenomenalism about qualia with "epistemic self-stultification" (the paradox of phenomenal judgment)?',
      options: [
        'Because epiphenomenalists deny brains obey physics',
        'Because epiphenomenalism proves computers are conscious',
        'Because epiphenomenalism violates multiple realizability',
        'Because if qualia have zero causal influence on physical brain states and vocal cords, then our beliefs, memories, and spoken utterances ("I am feeling red qualia!") would occur identically even in a zombie world without qualia—leaving us no causal route to know about our own qualia',
      ],
      correctIndex: 3,
      correctExplanation:
        'If qualia are causally idle by-products, then physical brain processes alone cause me to write papers about qualia; hence my belief "I have qualia" cannot be causally sensitive to the qualia themselves—raising a severe puzzle of how we could reliably know or refer to epiphenomenal qualia.',
      distractorAnalysis: {
        0: {
          trapName: 'Physics Violation Error',
          whyTempting: 'Dualism often collides with physics.',
          refutation: 'Epiphenomenalism was specifically invented to *preserve* physical causal closure by keeping qualia causally inert.',
        },
        2: {
          trapName: 'Functionalism Mismatch',
          whyTempting: 'Multiple realizability is a standard mind topic.',
          refutation: 'Self-stultification concerns epistemic access and causal reference, not substrate multiplicity.',
        },
        1: {
          trapName: 'AI Confusion',
          whyTempting: 'None.',
          refutation: 'Epiphenomenalism says nothing directly affirming silicon consciousness.',
        },
      },
    },
    {
      id: 'cons-q37',
      number: 37,
      tier: 'Advanced',
      topic: 'Representationalism & "Mental Paint" vs. Inverted Earth',
      sourceAnchor: 'Ned Block, "Inverted Earth" (1990) & "Mental Paint and Mental Latex" (2003)',
      stem: 'What is Ned Block’s "Inverted Earth" thought experiment designed to refute against Externalist Representationalism?',
      options: [
        'That gravity pulls upward on Inverted Earth',
        'That visual cortex is unnecessary for seeing colors',
        'That language determines gravity',
        'By sending a person fitted with color-inverting lenses to a world where objects have inverted actual colors (blue bananas, yellow skies) and swapped color-word usages, external intentional content changes over time while *internal* phenomenal feel stays fixed—showing qualia cannot reduce to wide representational content',
      ],
      correctIndex: 3,
      correctExplanation:
        'On Inverted Earth, the inverting lenses cancel out the inverted external colors so the visitor’s internal brain states and felt qualia remain identical to Earth—yet once acclimated, their visual states track and represent Inverted Earth’s swapped colors, purporting to separate wide representational content from unchanged phenomenal character ("mental paint").',
      distractorAnalysis: {
        0: {
          trapName: 'Physics Distractor',
          whyTempting: 'None.',
          refutation: 'Only object colors and color vocabulary are inverted.',
        },
        2: {
          trapName: 'Semantic Absurdity',
          whyTempting: 'None.',
          refutation: 'The argument targets externalist representational theories of qualia (Harman, Dretske, Tye).',
        },
        1: {
          trapName: 'Neurobiology Denial',
          whyTempting: 'None.',
          refutation: 'Block relies directly on unchanged internal visual cortex activity sustaining unchanged qualia.',
        },
      },
    },
    {
      id: 'cons-q38',
      number: 38,
      tier: 'Advanced',
      topic: 'Mysterianism (Colin McGinn)',
      sourceAnchor: 'Colin McGinn, "Can We Solve the Mind-Body Problem?" (1989)',
      stem: 'What position does Colin McGinn defend under the label "Transcendental Naturalism" (often called New Mysterianism)?',
      options: [
        'Consciousness is an immaterial miracle outside all natural law',
        'Illusionism has already completely solved consciousness',
        'Consciousness is completely natural and physical-neural in reality, yet human brains are "cognitively closed" to grasping the psychophysical link—just as a dog’s brain is cognitively closed to calculus',
        'Only mystical meditation can reveal neurobiology',
      ],
      correctIndex: 2,
      correctExplanation:
        'McGinn insists there IS a naturalistic property P linking brain and consciousness, so dualism is false; however, our evolved cognitive faculties (introspection, which lacks spatial perception of neurons, and outer perception, which lacks inner feel) are constitutionally incapable of forming the bridging concept.',
      distractorAnalysis: {
        0: {
          trapName: 'Supernatural Dualism Trap',
          whyTempting: '"Mysterian" sounds mystical/supernatural.',
          refutation: 'McGinn emphasizes consciousness is 100% natural, not supernatural—the mystery lies strictly in our species’ evolved cognitive limits.',
        },
        1: {
          trapName: 'Type-A Inversion',
          whyTempting: 'Both avoid dualism.',
          refutation: 'McGinn is a staunch realist about qualia who calls the mind-body link permanently opaque to human reason.',
        },
        3: {
          trapName: 'Contemplative Reduction Trap',
          whyTempting: 'McGinn discusses introspection.',
          refutation: 'McGinn argues *no* human method—neither introspection nor neuroscience—can bridge the two.',
        },
      },
    },

    // EXPERT (Q39–Q50)
    {
      id: 'cons-q39',
      number: 39,
      tier: 'Expert',
      topic: 'The Meta-Problem of Consciousness',
      sourceAnchor: 'David Chalmers, "The Meta-Problem of Consciousness" (2018)',
      stem: 'How does David Chalmers define the "Meta-Problem of Consciousness," and why does he treat it as a powerful diagnostic test across Illusionism, Type-B Materialism, and Dualism?',
      options: [
        'The problem of explaining why physical human organisms *believe, report, and find it deeply puzzling* that consciousness is hard to explain—a purely behavioral/psychological phenomenon that even physicalists must solve without circularly invoking non-physical qualia',
        'Why physics uses differential equations',
        'Whether philosophical journals should accept papers on qualia',
        'How to calculate Φ in quantum computers',
      ],
      correctIndex: 0,
      correctExplanation:
        'The Meta-Problem asks why we utter "problem reports" ("consciousness feels non-physical and mysterious!"). Because uttering words and holding beliefs are physical-functional facts, *every* theory—including dualism and illusionism—can study topic-neutral cognitive mechanisms producing our intuition of a Hard Problem.',
      distractorAnalysis: {
        1: {
          trapName: 'Philosophy of Physics Drift',
          whyTempting: 'None.',
          refutation: 'The Meta-Problem is strictly about our phenomenal-problem judgments.',
        },
        2: {
          trapName: 'Sociological Trivialization',
          whyTempting: '"Meta-" sounds academic.',
          refutation: 'Chalmers’s Meta-Problem is a rigorous cognitive-architectural question, not academic politics.',
        },
        3: {
          trapName: 'IIT Calculation Error',
          whyTempting: 'IIT offers a framework.',
          refutation: 'Chalmers explicitly compares how IIT, GNW, HOT, and Illusionism fare in explaining problem reports.',
        },
      },
    },
    {
      id: 'cons-q40',
      number: 40,
      tier: 'Expert',
      topic: 'Kripke/Chalmers vs. Loar on Phenomenal Concepts',
      sourceAnchor: 'Brian Loar (1990/1997); Katalin Balog (2012)',
      stem: 'How does Katalin Balog’s "Constitutional Account" of phenomenal concepts try to escape Chalmers’s objection that physicalist concepts can’t explain why Mary feels surprised?',
      options: [
        'By claiming phenomenal concepts contain immaterial soul-stuff',
        'By arguing a token phenomenal concept actually *incorporates* the physical brain state it refers to as its own mode of presentation ("quoting" the state directly), making its grasp radically distinct from third-person theoretical concepts without needing non-physical referents',
        'By agreeing with Jackson that physicalism is false',
        'By denying Mary feels surprised upon seeing red',
      ],
      correctIndex: 1,
      correctExplanation:
        'Following Papineau and Loar’s quotational model, Balog argues a phenomenal concept uses a token of the experience itself (a physical neural state) inside its conceptual vehicle; because third-person neuroscientific concepts don’t instantiate the state itself, there is an irreducible conceptual gap even though both refer strictly to the physical brain state.',
      distractorAnalysis: {
        0: {
          trapName: 'Dualist Violation',
          whyTempting: 'Constitutional sounds intrinsic.',
          refutation: 'Balog is a staunch physicalist; the incorporated token is wholly physical.',
        },
        2: {
          trapName: 'Target Inversion',
          whyTempting: 'She grants an explanatory gap.',
          refutation: 'Balog’s constitutional account is specifically a Type-B defense of physicalism.',
        },
        3: {
          trapName: 'Denial Trap',
          whyTempting: 'Type-A thinkers question Mary’s surprise.',
          refutation: 'Type-B theorists explicitly acknowledge Mary’s dramatic epistemic shift.',
        },
      },
    },
    {
      id: 'cons-q41',
      number: 41,
      tier: 'Expert',
      topic: 'Dennett & Kinsbourne: Orwellian vs. Stalinesque',
      sourceAnchor: 'Daniel Dennett & Marcel Kinsbourne, "Time and the Observer" (1992)',
      stem: 'In Dennett and Kinsbourne’s analysis of the color-phi illusion (red dot flashing left then green dot right, seen as moving and turning green *midway*), why do they argue "Orwellian" (post-hoc memory revision) and "Stalinesque" (delayed pre-conscious stage-show) accounts collapse into indistinguishability?',
      options: [
        'Because neither Orwell nor Stalin wrote about neuroscience',
        'Because subjects do not actually see motion in color-phi',
        'Because below ~100–200 ms micro-intervals, there is no objective fact of the matter whether a pre-conscious buffer edited the film before the "Cartesian Theater" or memory rewrote it immediately afterward—dissolving the fiction of a sharp conscious screening moment',
        'Because color-phi proves retinas operate faster than light',
      ],
      correctIndex: 2,
      correctExplanation:
        'Wait—how can the dot appear to turn green *before* the second green flash actually happens? A Stalinesque theorist says a buffer delays conscious presentation; an Orwellian says you consciously saw red then green and immediately rewrote memory. Dennett argues no empirical test or subjective fact separates them once drafts settle, refuting any single Cartesian finish line.',
      distractorAnalysis: {
        0: {
          trapName: 'Political Literalism',
          whyTempting: 'The labels use Orwell and Stalin.',
          refutation: 'Dennett coined "Orwellian" (rewriting historical archives) and "Stalinesque" (staging a show trial before presentation) as competing Cartesian-Theater temporal models.',
        },
        1: {
          trapName: 'Empirical Denial',
          whyTempting: 'None.',
          refutation: 'Color-phi apparent motion is a robust, replicated psychophysical illusion (Kolers & von Grünau 1976).',
        },
        3: {
          trapName: 'Retrocausality Myth',
          whyTempting: 'Midway greenness precedes the second flash logically.',
          refutation: 'No backward-in-time physics is involved; neural processing takes ~100–200 ms, allowing later input to shape the settled narrative.',
        },
      },
    },
    {
      id: 'cons-q42',
      number: 42,
      tier: 'Expert',
      topic: 'Goff & Cosmopsychism vs. Micropsychism',
      sourceAnchor: 'Philip Goff (2017); Nagasawa & Wager (2017)',
      stem: 'Why have some contemporary Russellian panpsychists shifted from "micropsychism" (bottom-up particles) to "cosmopsychism" (the whole cosmos as the fundamental conscious bearer)?',
      options: [
        'To abandon physics in favor of astrology',
        'To endorse Frankish’s illusionism',
        'Because micro-particles have higher IQ than humans',
        'To replace the seemingly intractable bottom-up "Combination Problem" (how billions of tiny subjects merge upward) with a top-down "Decombination Problem" aligned with priority monism and holistic quantum entanglement',
      ],
      correctIndex: 3,
      correctExplanation:
        'Inspired by Jonathan Schaffer’s Priority Monism ("the whole cosmos is ontologically prior to its parts"), cosmopsychists hold the universe’s fundamental conscious state differentiates/decombines into localized human perspectives—seeking an easier structural route than gluing micro-subjects together.',
      distractorAnalysis: {
        0: {
          trapName: 'Astrology Caricature',
          whyTempting: '"Cosmo-" sounds mystical.',
          refutation: 'Cosmopsychism draws on Schaffer’s metaphysical Priority Monism and non-local quantum cosmology.',
        },
        2: {
          trapName: 'Cognitive Inflation Trap',
          whyTempting: 'None.',
          refutation: 'Neither micropsychists nor cosmopsychists claim particles or the cosmos deliberate like human intellectuals.',
        },
        1: {
          trapName: 'Camp Inversion',
          whyTempting: 'Both are contemporary positions.',
          refutation: 'Cosmopsychism is hyper-realist about consciousness; illusionism eliminates phenomenal consciousness.',
        },
      },
    },
    {
      id: 'cons-q43',
      number: 43,
      tier: 'Expert',
      topic: 'IIT 4.0 vs. Functionalism: Unfolding Argument',
      sourceAnchor: 'Adrien Doerig, Aaron Schurger, Kathryn Hess & Michael Herzog, "The Unfolding Argument" (2019)',
      stem: 'What is the "Unfolding Argument" raised by Doerig et al. (2019) against causal-structure theories of consciousness like IIT?',
      options: [
        'That origami folds reveal neural circuits',
        'That GNW cannot model vision',
        'That feedforward networks always have higher Φ than recurrent brains',
        'Because any recurrent neural network with high Φ can be mathematically "unfolded" into an input-output functionally equivalent feedforward network with Φ = 0, either consciousness violates empirical testability (you cannot tell from behavior/reports which network has Φ > 0) or causal-structure theories must drop behavioral reporting as evidence',
      ],
      correctIndex: 3,
      correctExplanation:
        'Doerig et al. note that by the universal approximation theorem, a single-pass feedforward network (Φ = 0 in IIT) can match the exact input-output report mapping of a recurrent brain over finite time—creating an epistemological dilemma for how IIT can empirically validate Φ using subjective reports without trusting functional equivalence.',
      distractorAnalysis: {
        0: {
          trapName: 'Literal Folding Distractor',
          whyTempting: '"Unfolding" means opening up.',
          refutation: 'Unfolding is a standard neural-network theorem mapping recurrent time-steps onto layered feedforward depth.',
        },
        2: {
          trapName: 'Phi Reversal',
          whyTempting: 'Both involve feedforward networks.',
          refutation: 'In IIT, strictly feedforward networks ALWAYS have Φ = 0 because downstream layers cannot constrain upstream causes.',
        },
        1: {
          trapName: 'Target Error',
          whyTempting: 'Doerig et al. compare theories.',
          refutation: 'Functional theories like GNW survive the unfolding argument (if functional role suffices), whereas causal-structure theories (IIT, recurrent processing theory) face the falsifiability challenge.',
        },
      },
    },
    {
      id: 'cons-q44',
      number: 44,
      tier: 'Expert',
      topic: 'IIT’s Unfolded-Network Reply & Axiom Method',
      sourceAnchor: 'Tononi, Albantakis, Boly, Cirelli & Koch (2023/2024); Ellia et al.',
      stem: 'How do IIT defenders respond to the Unfolding Argument (that an unfolded feedforward twin gives identical verbal reports with Φ = 0)?',
      options: [
        'By abandoning Φ and adopting functionalism',
        'By proving feedforward networks cannot run in Python',
        'By biting the bullet that identical input-output behavior does NOT guarantee identical consciousness—and insisting empirical science already tests internal causal structure (e.g., TMS-EEG perturbation in locked-in or anesthetized brains) rather than trusting black-box verbal reports alone',
        'By conceding zombies are physically impossible under IIT',
      ],
      correctIndex: 2,
      correctExplanation:
        'IIT explicitly rejects behavioral functionalism from the outset: an unfolded feedforward lookup table would act like a philosophical zombie ("saying I’m conscious without feeling anything"). IIT validates itself via internal causal-perturbation indices (like PCI) on human brains where phenomenology and structure co-vary.',
      distractorAnalysis: {
        0: {
          trapName: 'Surrender Error',
          whyTempting: 'The unfolding argument targets non-functionalism.',
          refutation: 'IIT embraces non-functionalism as a core feature, not a bug.',
        },
        1: {
          trapName: 'Computational Denial',
          whyTempting: 'None.',
          refutation: 'IIT grants feedforward networks can emulate finite input-output functions.',
        },
        3: {
          trapName: 'Zombie Inversion',
          whyTempting: 'Chalmers’s zombies are microphysical duplicates.',
          refutation: 'IIT actually predicts *functional* zombies (behaviorally identical feedforward systems with Φ=0) ARE possible, while *microphysical* duplicates necessarily share Φ.',
        },
      },
    },
    {
      id: 'cons-q45',
      number: 45,
      tier: 'Expert',
      topic: 'Jackson’s Later Conversion to Physicalism',
      sourceAnchor: 'Frank Jackson, "Mind and Illusion" (2003); "Postscript on Qualia" (1998)',
      stem: 'Why did Frank Jackson himself famously renounce his own Knowledge Argument and embrace physicalism/representationalism in the late 1990s–2000s?',
      options: [
        'Because he became a Cartesian substance dualist',
        'Because he adopted Tononi’s IIT',
        'Because he discovered Mary never existed historically',
        'Because he grew convinced that sensory experience is thoroughly representational (transparent to represented physical/relational properties) and that epiphenomenal qualia cannot explain how Mary’s experience causally anchors our beliefs and reports about qualia',
      ],
      correctIndex: 3,
      correctExplanation:
        'In "Postscript on Qualia" and "Mind and Illusion," Jackson argued (1) epiphenomenal qualia render our knowledge of them inexplicable, and (2) under representationalism, seeing red doesn’t acquaint Mary with a non-physical property—it places her in a new direct representational relation toward physical color properties she already knew abstractly.',
      distractorAnalysis: {
        0: {
          trapName: 'Direction Error',
          whyTempting: 'Dualism is anti-physicalist.',
          refutation: 'Jackson moved *toward* physicalism (away from dualism/epiphenomenalism), not toward Cartesianism.',
        },
        2: {
          trapName: 'Thought-Experiment Literalism',
          whyTempting: 'None.',
          refutation: 'Mary was always a hypothetical thought experiment.',
        },
        1: {
          trapName: 'Anachronistic Attribution',
          whyTempting: 'IIT emerged in 2004.',
          refutation: 'Jackson’s conversion rested on analytic representationalism and causal-epistemic worries about epiphenomenalism.',
        },
      },
    },
    {
      id: 'cons-q46',
      number: 46,
      tier: 'Expert',
      topic: 'COGITATE Adversarial Collaboration (GNW vs. IIT)',
      sourceAnchor: 'Cogitate Consortium (Melloni, Mudrik, Pitts, Tononi, Dehaene et al., 2023/2025)',
      stem: 'What primary neuroanatomical and temporal divergence between Global Neuronal Workspace (GNW) and Integrated Information Theory (IIT) was tested by the adversarial COGITATE consortium?',
      options: [
        'Prefrontal "global ignition" at ~300 ms and offset (GNW) versus sustained content-specific decoding and connectivity in a posterior sensory "hot zone" (IIT)',
        'Cerebellum vs. spinal cord',
        'Pineal gland vs. pituitary gland',
        'Left hemisphere vs. enteric gut nervous system',
      ],
      correctIndex: 0,
      correctExplanation:
        'GNW predicted transient prefrontal ignition at stimulus onset/offset (~300 ms) tracking conscious content, whereas IIT predicted sustained conscious-content maintenance and inter-areal connectivity across posterior temporo-parieto-occipital cortex throughout stimulus duration.',
      distractorAnalysis: {
        1: {
          trapName: 'Wrong Brain Regions',
          whyTempting: 'IIT discusses the cerebellum as low-Φ.',
          refutation: 'Neither GNW nor IIT places conscious perceptual content in the cerebellum or spinal cord.',
        },
        2: {
          trapName: 'Historical Anatomy Trap',
          whyTempting: 'Pineal gland appears in Descartes.',
          refutation: 'Modern cortical adversarial collaborations test prefrontal vs. posterior cortical networks.',
        },
        3: {
          trapName: 'Somatic Distractor',
          whyTempting: 'None.',
          refutation: 'COGITATE tests cortical neurophysiology (fMRI, MEG, iEEG).',
        },
      },
    },
    {
      id: 'cons-q47',
      number: 47,
      tier: 'Expert',
      topic: 'Illusionism vs. Phenomenal Self-Knowledge',
      sourceAnchor: 'Keith Frankish (2016); Galen Strawson (2018); David Chalmers (2018)',
      stem: 'What is the sharpest philosophical objection raised by realists (like Strawson and Chalmers) against Frankish’s claim that phenomenal consciousness is an "illusion"?',
      options: [
        'In the case of consciousness, "seeming to feel pain" IS already feeling pain—there is no appearance/reality distinction for raw experience, so calling it an illusion either presupposes conscious seeming (refuting itself) or denies undeniable experience',
        'Illusionism cannot explain optical mirages in deserts',
        'Illusionists believe human brains lack neurons',
        'Illusionism entails panpsychism',
      ],
      correctIndex: 0,
      correctExplanation:
        'Borrowing Kripke/Searle ("where consciousness is concerned, the existence of the appearance IS the reality"), realists argue you cannot have an *experiential* illusion of pain without genuinely experiencing painfulness—forcing illusionists to analyze "seeming" strictly non-phenomenally as dispositional belief/judgment.',
      distractorAnalysis: {
        1: {
          trapName: 'Optical Mirage Confusion',
          whyTempting: 'Optical illusions show sensory error.',
          refutation: 'Illusionists actually *use* optical illusions as analogies; realists target the coherence of *introspective* illusions about qualia.',
        },
        2: {
          trapName: 'Anti-Neuroscience Strawman',
          whyTempting: 'None.',
          refutation: 'Illusionism is deeply neuro-cognitive.',
        },
        3: {
          trapName: 'Diametric Opposite Trap',
          whyTempting: 'Both solve the Hard Problem.',
          refutation: 'Illusionism and panpsychism occupy opposite ends of Chalmers’s realism spectrum.',
        },
      },
    },
    {
      id: 'cons-q48',
      number: 48,
      tier: 'Expert',
      topic: 'Pre-Reflective Self-Awareness Critique of HOT',
      sourceAnchor: 'Dan Zahavi (2005); Uriah Kriegel (2009); David Rosenthal (2005)',
      stem: 'How do "Same-Order" / Self-Representational theorists (like Uriah Kriegel) and phenomenologists (like Dan Zahavi) critique standard Higher-Order Thought (HOT) theory?',
      options: [
        'By claiming unconscious states are impossible',
        'By arguing HOT introduces an artificial split between an unconscious target state and a separate meta-thought—creating either an infinite regress (if the HOT itself must be conscious) or a mystery of how an *unconscious* HOT magically illuminates a first-order state',
        'By rejecting all forms of subjectivity',
        'By identifying HOT with the cerebellum',
      ],
      correctIndex: 1,
      correctExplanation:
        'If a state is conscious only when targeted by another state, then either the HOT itself is conscious (triggering infinite regress of HOTs) or the HOT is unconscious—raising the puzzle of how adding an unconscious thought about an unconscious perception suddenly turns on the inner light of phenomenality (motivating Kriegel’s same-order self-representation and Zahavi’s pre-reflective mineness).',
      distractorAnalysis: {
        0: {
          trapName: 'Freudian Denial Error',
          whyTempting: 'Phenomenologists study conscious lived experience.',
          refutation: 'Zahavi and Kriegel do not deny subpersonal or unconscious processing; they reject explaining conscious experience via a separate extrinsic meta-thought.',
        },
        2: {
          trapName: 'Eliminativist Inversion',
          whyTempting: 'None.',
          refutation: 'Zahavi and Kriegel center subjectivity more intimately than HOT does.',
        },
        3: {
          trapName: 'Anatomical Distractor',
          whyTempting: 'None.',
          refutation: 'The critique is conceptual and phenomenological.',
        },
      },
    },
    {
      id: 'cons-q49',
      number: 49,
      tier: 'Expert',
      topic: 'Block’s "Mental Latex" & Phenomenal Contrast',
      sourceAnchor: 'Ned Block, "Mental Paint and Mental Latex" (2003); Susanna Siegel (2010)',
      stem: 'In debates over whether cognitive/attentional shifts or "mental paint" refute pure externalist representationalism, what does Block mean by "mental paint" versus "mental latex"?',
      options: [
        'Chemical pigments used in neuroimaging stains',
        'Two types of synthetic brain implants',
        '"Mental paint" refers to intrinsic non-representational phenomenal properties of experience that represent external features, while "mental latex" refers to non-representational properties of experience that don’t even represent external properties (like pure blurriness or orgasmic sensation)',
        'Visual illusions caused by glossy surfaces',
      ],
      correctIndex: 2,
      correctExplanation:
        'Block (adapting Harman’s "mental paint" phrase) distinguishes mental properties that contribute to phenomenal feel *while* representing worldly qualities (paint) from phenomenal features like unfocused blurriness, phosphenes, or non-localized bodily sensations that seem devoid of external representational content (latex).',
      distractorAnalysis: {
        0: {
          trapName: 'Histology Literalism',
          whyTempting: '"Paint" and "latex" are physical materials.',
          refutation: 'Harman and Block use them strictly as philosophical metaphors for intrinsic non-intentional experiential qualities.',
        },
        1: {
          trapName: 'Bioengineering Trap',
          whyTempting: 'None.',
          refutation: 'Purely conceptual terminology in philosophy of perception.',
        },
        3: {
          trapName: 'External Optics Trap',
          whyTempting: 'Externalists talk about surface gloss.',
          refutation: 'Block introduces mental paint/latex precisely against pure externalist transparency.',
        },
      },
    },
    {
      id: 'cons-q50',
      number: 50,
      tier: 'Expert',
      topic: 'Chalmers on Russellian Monism & Structural Causation',
      sourceAnchor: 'David Chalmers, "Panpsychism and Panprotopsychism" (2015)',
      stem: 'Why does Chalmers distinguish "constitutive panpsychism" (Type-F) from "emergentist panpsychism" (a hybrid of Type-D and Type-F), and why does constitutive panpsychism preserve mental causation better than epiphenomenalist dualism?',
      options: [
        'Because constitutive panpsychists deny physical laws exist',
        'Because in constitutive panpsychism, macro-phenomenal consciousness is constituted out of the intrinsic categorical grounds of microphysical causal dispositions themselves—avoiding causal competition with physics—whereas emergentist panpsychism posits novel macro-laws creating downward causal worries',
        'Because constitutive panpsychism equals Frankish’s illusionism',
        'Because emergentist panpsychism rejects microphysics',
      ],
      correctIndex: 1,
      correctExplanation:
        'In constitutive Russellian panpsychism, micro-phenomenal properties *are* the intrinsic categorical bases carrying out microphysical causal roles (mass, charge), so macro-consciousness inherits real causal relevance without violating physical closure; emergentist panpsychism adds novel macro-experiential laws, re-exposing it to Kim-style exclusion or closure worries.',
      distractorAnalysis: {
        0: {
          trapName: 'Anti-Physics Distortion',
          whyTempting: 'Panpsychism sounds non-physical.',
          refutation: 'Russellian monists embrace all equations of fundamental physics as describing relational structure.',
        },
        2: {
          trapName: 'Spectrum Opposition Error',
          whyTempting: 'Both address mental causation.',
          refutation: 'Constitutive panpsychism is maximally realist about qualia; illusionism eliminates them.',
        },
        3: {
          trapName: 'Microphysics Denial Error',
          whyTempting: 'Emergentists focus on macro-wholes.',
          refutation: 'Emergentist panpsychism accepts microphysics and micro-experientiality while adding macro-experiential emergence laws.',
        },
      },
    },
  ],
};

export default consciousnessStudiesSuite;
