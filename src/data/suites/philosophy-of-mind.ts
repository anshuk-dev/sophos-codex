import type { PhilosophySuite } from '../../types/philosophy';

const philosophyOfMindSuite: PhilosophySuite = {
  id: 'philosophy-of-mind',
  code: '10',
  title: 'Philosophy of Mind',
  subtitle: 'Dualism, Functionalism, Intentionality & Mental Causation',
  group: 'Mind, Brain & Phenomenology',
  guideWords: 'INTENTIONALITY — SUPERVENIENCE',
  summary:
    'A foundational-to-research synthesis of the metaphysics of mind, intentionality, and mental causation—spanning Cartesian substance dualism and Princess Elisabeth’s interaction objection, Brentano’s intentionality, Ryle’s anti-Cartesian behaviorism, Place/Smart type identity, Putnam’s multiple realizability and Twin Earth externalism, Fodor’s Representational Theory of Mind, Davidson’s anomalous monism, Kim’s causal exclusion argument, and Dennett’s intentional stance.',
  primarySources: [
    'René Descartes, Meditations on First Philosophy II & VI (1641) & Passions of the Soul (1649)',
    'Princess Elisabeth of Bohemia & René Descartes, Correspondence (1643)',
    'Franz Brentano, Psychology from an Empirical Standpoint (1874)',
    'Gilbert Ryle, The Concept of Mind (1949)',
    'U.T. Place, "Is Consciousness a Brain Process?" (1956) & J.J.C. Smart, "Sensations and Brain Processes" (1959)',
    'Hilary Putnam, "The Nature of Mental States" (1967) & "The Meaning of \'Meaning\'" (1975)',
    'Tyler Burge, "Individualism and the Mental" (1979)',
    'Jerry Fodor, "Special Sciences" (1974), The Language of Thought (1975) & Psychosemantics (1987)',
    'Donald Davidson, "Mental Events" (1970)',
    'Jaegwon Kim, Mind in a Physical World (1998) & Physicalism, or Something Near Enough (2005)',
    'Daniel C. Dennett, The Intentional Stance (1987)',
    'Ruth Garrett Millikan, Language, Thought, and Other Biological Categories (1984)',
    'Ned Block, "Troubles with Functionalism" (1978)',
  ],
  etymologyLexicon: [
    {
      term: 'Intentionality',
      transliteration: 'intentio / intentionale Inexistenz',
      tradition: 'Scholastic / Brentano (Descriptive Psychology)',
      meaning:
        'The "aboutness" or directedness of mental states toward an object or state of affairs—even when that object does not exist in reality (e.g., thinking of Pegasus). Not to be confused with acting "on purpose."',
      source: 'Franz Brentano, Psychology from an Empirical Standpoint (1874), Book II, Ch. 1',
    },
    {
      term: 'Category Mistake',
      transliteration: 'category mistake',
      tradition: 'Analytic Ordinary Language (Ryle)',
      meaning:
        'Treating a concept belonging to one logical type as though it belonged to another—exemplified by expecting to see "Oxford University" alongside its colleges, or treating "mind" as a ghostly extra mechanism alongside bodily capacities.',
      source: 'Gilbert Ryle, The Concept of Mind (1949), Ch. 1',
    },
    {
      term: 'Multiple Realizability',
      transliteration: 'multiple realizability',
      tradition: 'Functionalism (Putnam, Fodor)',
      meaning:
        'The thesis that a single mental type (e.g., pain or belief) can be physically implemented by structurally diverse physical substrates across humans, octopuses, or silicon machines.',
      source: 'Hilary Putnam, "The Nature of Mental States" (1967)',
    },
    {
      term: 'Anomalous Monism',
      transliteration: 'anomalous monism',
      tradition: 'Non-Reductive Physicalism (Davidson)',
      meaning:
        'The view that every individual mental event is identical with a physical event (token monism), yet there are no strict deterministic laws connecting mental types with physical types (anomalism of the mental).',
      source: 'Donald Davidson, "Mental Events" (1970)',
    },
    {
      term: 'Supervenience',
      transliteration: 'supervenience',
      tradition: 'Metaphysics of Mind (Davidson, Kim)',
      meaning:
        'An asymmetric covariance relation: no mental difference is possible without a physical difference ("M-properties supervene on P-properties"). Supervenience states covariance, not by itself ontological reduction.',
      source: 'Donald Davidson, "Mental Events" (1970); Jaegwon Kim, Supervenience and Mind (1993)',
    },
    {
      term: 'Propositional Attitude',
      transliteration: 'propositional attitude',
      tradition: 'Philosophy of Mind & Language (Russell, Fodor)',
      meaning:
        'A mental state consisting of a psychological relation (believing, desiring, fearing) directed toward a proposition or mental representation (e.g., believing that snow is white).',
      source: 'Bertrand Russell (1918); Jerry Fodor, Psychosemantics (1987)',
    },
    {
      term: 'Teleosemantics',
      transliteration: 'telos + semantics',
      tradition: 'Naturalized Intentionality (Millikan, Papineau)',
      meaning:
        'A naturalistic theory grounding representational content and misrepresentation in biological Proper Functions selected by evolutionary history rather than mere instantaneous causal covariation.',
      source: 'Ruth Garrett Millikan, Language, Thought, and Other Biological Categories (1984)',
    },
  ],
  progressionLadder: [
    {
      tier: 'Basic',
      focus: 'Core Mind-Body Theories & Intentionality Basics',
      competency:
        'Distinguish Substance Dualism, Behaviorism, Type Identity Theory, Functionalism, and Eliminativism, and identify Brentano’s intentionality as "aboutness."',
      diagnosticCheck:
        'Can explain why Ryle calls dualism "the ghost in the machine" and why intentionality applies to beliefs and fears rather than only deliberate intentions.',
    },
    {
      tier: 'Intermediate',
      focus: 'Arguments Across the Twentieth-Century Mind-Body Arc',
      competency:
        'Trace how multiple realizability refutes naive type-identity, how Putnam’s Twin Earth refutes internalism, and how Block’s China Brain challenges pure machine functionalism.',
      diagnosticCheck:
        'Can articulate why "lightning = electrical discharge" is a contingent/a posteriori identity model for Place/Smart and how Putnam’s octopus example undermines it.',
    },
    {
      tier: 'Advanced',
      focus: 'Anomalous Monism, Naturalized Content & Stance Theories',
      competency:
        'Analyze Davidson’s three seemingly inconsistent principles, Fodor’s asymmetric dependence vs. Millikan’s teleosemantics, and Dennett’s three stances.',
      diagnosticCheck:
        'Can show why Davidson invokes rationality constraints to deny strict psychophysical laws while preserving causal interaction.',
    },
    {
      tier: 'Expert',
      focus: 'Mental Causation, Exclusion & Fine-Grained Supervenience',
      competency:
        'Evaluate Kim’s Causal Exclusion Argument, local vs. global supervenience, wide vs. narrow content, and non-reductive physicalist replies (interventionism, subset view of powers).',
      diagnosticCheck:
        'Can distinguish weak, strong, and global supervenience and diagnose whether causal closure forces epiphenomenalism or type reduction.',
    },
  ],
  coreConcepts: [
    {
      id: 'substance-dualism-interaction',
      name: 'Cartesian Substance Dualism & the Interaction Problem',
      tier: 'Basic',
      definition:
        'Descartes’s thesis that mind (res cogitans, unextended thinking substance) and body (res extensa, non-thinking extended substance) are wholly distinct substances capable of existing apart.',
      mechanism:
        'If mind and body share no spatial extension, Princess Elisabeth asks how an unextended mind can impart physical motion to the pineal gland without violating mechanics or intelligibility.',
      primarySource: 'Descartes, Meditations VI; Princess Elisabeth Letter of 6 May 1643',
      recallAnchor: 'Two distinct substances -> Elisabeth asks how unextended mind pushes extended body.',
    },
    {
      id: 'brentano-intentionality',
      name: 'Brentano’s Thesis & Intentional Inexistence',
      tier: 'Basic',
      definition:
        'Every mental phenomenon—unlike any purely physical phenomenon—exhibits reference to a content or direction toward an object ("intentional inexistence"), whether or not that object exists outside the mind.',
      mechanism:
        'Linguistic tests (Chisholm) reflect this via referential opacity (substituting co-referential terms can alter truth-value inside belief contexts) and existence-independence.',
      primarySource: 'Brentano, Psychology from an Empirical Standpoint (1874), II.1',
      recallAnchor: 'Aboutness + existence-independence = Brentano’s mark of the mental.',
    },
    {
      id: 'ryle-behaviorism',
      name: 'Rylean Logical Behaviorism & Dispositions',
      tier: 'Basic',
      definition:
        'The view that mental-state attributions do not report occult inner episodes in a private theater, but express multi-track behavioral dispositions and capacities to act under observable conditions.',
      mechanism:
        'Treating mind as an invisible extra cause commits a category mistake—like looking for "team spirit" as a separate cricketer on the pitch.',
      primarySource: 'Gilbert Ryle, The Concept of Mind (1949), Ch. 1–2',
      recallAnchor: 'Mind is dispositional patterning, not an occult ghost pulling bodily levers.',
    },
    {
      id: 'type-identity-vs-functionalism',
      name: 'Type Identity Theory vs. Multiple Realizability Functionalism',
      tier: 'Intermediate',
      definition:
        'Type Identity (Place, Smart) identifies each mental state type (pain) with a neurochemical state type (C-fiber firing), whereas Functionalism (Putnam, Lewis) defines mental states by their causal role mediating inputs, internal states, and outputs.',
      mechanism:
        'Because alien or octopod brains with different neurochemistry can still feel pain (multiple realizability), mental types correspond to functional roles rather than one physical material.',
      primarySource: 'Smart (1959); Putnam, "The Nature of Mental States" (1967)',
      recallAnchor: 'Type identity = hardware kind; functionalism = causal role across hardware.',
    },
    {
      id: 'semantic-externalism',
      name: 'Semantic & Mental Externalism (Twin Earth & Arthritis)',
      tier: 'Intermediate',
      definition:
        'The thesis that what a thinker’s beliefs and concepts are about depends constitutively on their physical environment (Putnam) and linguistic community (Burge), not solely on internal brain states.',
      mechanism:
        'Microphysical duplicates on Earth (H2O) and Twin Earth (XYZ) differ in the content of their "water" thoughts despite identical internal neurophysiology—"meanings just ain’t in the head."',
      primarySource: 'Putnam, "The Meaning of \'Meaning\'" (1975); Burge, "Individualism and the Mental" (1979)',
      recallAnchor: 'Internal duplicates + different environment/community = different thought content.',
    },
    {
      id: 'fodor-lot',
      name: 'Representational Theory of Mind & Language of Thought',
      tier: 'Advanced',
      definition:
        'Jerry Fodor’s hypothesis that propositional attitudes are computational relations to syntactically structured mental symbols ("Mentalese") instantiated in the brain.',
      mechanism:
        'Productivity and systematicity of thought (if one can think "John loves Mary," one can think "Mary loves John") require compositional mental syntax paired with truth-preserving causal transitions.',
      primarySource: 'Jerry Fodor, The Language of Thought (1975) & Psychosemantics (1987)',
      recallAnchor: 'Thought works like inner compositional syntax implemented physically.',
    },
    {
      id: 'davidson-anomalous-monism',
      name: 'Davidson’s Anomalous Monism',
      tier: 'Advanced',
      definition:
        'Token identity paired with lawlessness across levels: every causally interacting mental event is a physical event, yet no strict exceptionless psychophysical laws link mental and physical predicates.',
      mechanism:
        'Mental attribution is governed holistically by the constitutive ideal of rationality (Principle of Charity), which cannot be captured by closed physical law-vocabularies.',
      primarySource: 'Donald Davidson, "Mental Events" (1970)',
      recallAnchor: 'Token physicalism + strict physical laws + no strict psychophysical laws.',
    },
    {
      id: 'kim-causal-exclusion',
      name: 'Kim’s Causal Exclusion Argument',
      tier: 'Expert',
      definition:
        'Jaegwon Kim’s challenge showing that non-reductive physicalism struggles to preserve genuine mental causation without violating physical causal closure or positing systematic overdetermination.',
      mechanism:
        'If physical event `P*` already has a sufficient physical cause P at t, any distinct irreducible mental property M supervening on P seems causally redundant—pushed into epiphenomenalism unless M reduces to P.',
      primarySource: 'Jaegwon Kim, Mind in a Physical World (1998) & Physicalism, or Something Near Enough (2005)',
      recallAnchor: 'Supervenience + physical closure + no overdetermination -> mental causes get excluded unless reduced.',
    },
  ],
  conceptualChains: [
    {
      id: 'chain-reduction-to-nonreductive',
      title: 'Dualism → Behaviorism → Type Identity → Functionalism → Exclusion',
      arcSummary:
        'The century-long dialectical progression in analytic philosophy of mind attempting to reconcile physical science with mental reality and causal efficacy.',
      steps: [
        {
          stepNumber: 1,
          label: 'Dualist Impasse',
          thinkerOrText: 'Descartes (Meditations VI) & Princess Elisabeth (1643)',
          claim: 'Mind and body are distinct substances, leaving non-physical causation mysterious.',
          transitionWhy: 'To avoid spooky ghost-causation, twentieth-century thinkers turned toward physical or behavioral analyses.',
        },
        {
          stepNumber: 2,
          label: 'Behaviorism & Type Identity',
          thinkerOrText: 'Ryle (1949); Place (1956) & Smart (1959)',
          claim: 'Mind is reduced either to behavioral dispositions (Ryle) or directly to brain-state types (Smart).',
          transitionWhy: 'Behaviorism misses inner causation and concealed sensations; type identity fails across non-human species.',
        },
        {
          stepNumber: 3,
          label: 'Functionalism & Token Physicalism',
          thinkerOrText: 'Putnam (1967), Fodor (1974), Davidson (1970)',
          claim: 'Mental types are multiply realizable functional roles or rational patterns supervening on physical tokens.',
          transitionWhy: 'Separating mental properties from physical properties raises a new worry: do mental properties themselves do any causal work?',
        },
        {
          stepNumber: 4,
          label: 'The Exclusion Revenge',
          thinkerOrText: 'Jaegwon Kim, Mind in a Physical World (1998)',
          claim: 'Because physical micro-causes are already causally sufficient, irreducible supervening mental properties face causal exclusion.',
          transitionWhy: 'Reopens the dilemma between reductive physicalism, dualist overdetermination, and non-reductive causal-power theories.',
        },
      ],
    },
    {
      id: 'chain-naturalizing-intentionality',
      title: 'Brentano’s Problem → Asymmetric Dependence & Teleosemantics',
      arcSummary:
        'How contemporary naturalism attempts to explain "aboutness" and the possibility of misrepresentation purely out of non-intentional physical and biological relations.',
      steps: [
        {
          stepNumber: 1,
          label: 'Brentano’s Challenge',
          thinkerOrText: 'Brentano (1874) & Roderick Chisholm (1957)',
          claim: 'Intentional directedness—especially toward non-existent objects or under misrepresentation—resists physical reduction.',
          transitionWhy: 'Pure physics has causation, not truth or falsity; naturalists need a physical criterion for representation and error.',
        },
        {
          stepNumber: 2,
          label: 'Crude Causal Covariation Fails',
          thinkerOrText: 'Jerry Fodor, Psychosemantics (1987), Ch. 4 ("Disjunction Problem")',
          claim: 'If mental token "HORSE" means whatever reliably causes it, then a cow on a dark night causing "HORSE" would make "HORSE" mean horse-or-cow, making error impossible.',
          transitionWhy: 'Naturalized semantics must break the symmetry between true causes and false-tokening causes.',
        },
        {
          stepNumber: 3,
          label: 'Asymmetric Dependence & Teleosemantics',
          thinkerOrText: 'Fodor (1987) vs. Ruth Millikan (1984)',
          claim: 'Fodor requires cow-caused "HORSE" tokens to depend asymmetrically on horse-caused ones; Millikan grounds error in failure to perform an evolutionarily selected Proper Function.',
          transitionWhy: 'Shows intentional content can be naturalized either synchronically (nomic asymmetries) or historically (biological selection).',
        },
      ],
    },
    {
      id: 'chain-externalism-causation',
      title: 'Internalism → Twin Earth Externalism → Narrow vs. Wide Content',
      arcSummary:
        'How Putnam and Burge broke Cartesian individualism about mental content and forced philosophy of mind to ask whether wide content can explain local behavior.',
      steps: [
        {
          stepNumber: 1,
          label: 'Cartesian Individualism',
          thinkerOrText: 'Descartes; early Fodor ("Methodological Solipsism", 1980)',
          claim: 'Internal physical/functional duplicates must share the exact same mental states relevant to psychological causation.',
          transitionWhy: 'Seems obvious if behavior is driven locally by brain states.',
        },
        {
          stepNumber: 2,
          label: 'Twin Earth & Social Externalism',
          thinkerOrText: 'Putnam (1975); Tyler Burge (1979)',
          claim: 'Environmental chemistry (H2O vs. XYZ) and expert linguistic norms ("arthritis" in thigh vs. joint) alter belief content without changing internal brain structure.',
          transitionWhy: 'Creates a tension: if mental causation is local inside the skull, how can external environmental facts matter causally?',
        },
        {
          stepNumber: 3,
          label: 'Two-Factor & Wide-Causation Replies',
          thinkerOrText: 'Fodor (1987) vs. Burge & Dretske',
          claim: 'Fodor splits narrow functional content from wide truth-conditions; externalists argue behavioral explanations (e.g. reaching for water vs. twater) themselves individuate actions relationally.',
          transitionWhy: 'Demonstrates that how we individuate behavior dictates whether psychological explanation is internalist or externalist.',
        },
      ],
    },
  ],
  argumentReconstructions: [
    {
      id: 'arg-descartes-conceivability',
      title: 'Descartes’s Real Distinction (Conceivability) Argument',
      proponent: 'René Descartes',
      sourceWork: 'Meditations on First Philosophy, Meditation VI (AT VII 78)',
      premises: [
        '1. Whatever I can clearly and distinctly understand apart from another thing can be created by God apart from that thing, and hence is really distinct from it.',
        '2. I have a clear and distinct idea of myself insofar as I am solely a thinking, non-extended thing (res cogitans).',
        '3. I have a distinct idea of body insofar as it is solely an extended, non-thinking thing (res extensa).',
      ],
      conclusion: 'Therefore, my mind is really distinct from my body and can exist without it.',
      classicObjection:
        'Antoine Arnauld (Fourth Objections) and modern physicalists object that conceiving mind without body might reflect epistemic ignorance of mind’s physical essence (just as someone can conceive a right triangle without realizing the Pythagorean theorem holds of it).',
      counterReply:
        'Descartes replies that his idea of mind as thinking and body as extended are complete notions of substances rather than partial abstractions, so excluding extension from thought is positive modal insight—though contemporary modal metaphysics notes conceivability entails metaphysical possibility only under strict semantic conditions.',
    },
    {
      id: 'arg-putnam-multiple-realizability',
      title: 'Putnam’s Multiple Realizability Argument Against Type Identity',
      proponent: 'Hilary Putnam',
      sourceWork: '"Psychological Predicates" / "The Nature of Mental States" (1967)',
      premises: [
        '1. If Type Identity Theory is true, every mental state type M (such as pain) must be identical to a single physico-chemical brain-state type P (such as mammalian C-fiber excitation).',
        '2. It is empirically plausible—and certainly nomologically possible—that creatures with radically different neuroanatomy (octopuses, silicon robots, aliens) experience pain without possessing mammalian C-fibers.',
        '3. By Leibniz’s Law, if M exists where P is absent, M cannot be identical to P.',
      ],
      conclusion:
        'Therefore, mental state types cannot be identical to specific physico-chemical brain-state types; mental states are better identified with functional organizational states.',
      classicObjection:
        'Jaegwon Kim and David Lewis object with "species-specific identity": perhaps pain-in-humans = P_human and pain-in-octopuses = P_octopus, preserving local type reductions while treating general "pain" as a merely disjunctive second-order concept.',
      counterReply:
        'Fodor ("Special Sciences", 1974) replies that replacing unified psychological kinds with wildly heterogeneous physical disjunctions forfeits genuine explanatory generalizations in cognitive psychology.',
    },
    {
      id: 'arg-davidson-anomalous',
      title: 'Davidson’s Trilemma for Anomalous Monism',
      proponent: 'Donald Davidson',
      sourceWork: '"Mental Events" (1970)',
      premises: [
        '1. Principle of Causal Interaction: At least some mental events interact causally with physical events.',
        '2. Principle of the Nomological Character of Causality: Where there is causality, there must be a strict deterministic law under some description of the events.',
        '3. Anomalism of the Mental: There are no strict deterministic laws on the basis of which mental events can be predicted and explained (because mental concepts obey holistic rationality norms incommensurable with closed physics).',
      ],
      conclusion:
        'Therefore, every causally interacting mental event must possess a physical description under which it instantiates a strict physical law—meaning every token mental event is identical to a physical event.',
      classicObjection:
        'Jaegwon Kim objects that if an event causes a physical effect solely in virtue of its physical description/properties, its mental properties become causally inert (epiphenomenal) rather than genuinely efficacious.',
      counterReply:
        'Davidsonians reply that causation is an extensional relation between concrete events, not between properties—though critics counter that "in virtue of what" an event causes another still matters for causal explanation.',
    },
    {
      id: 'arg-kim-exclusion',
      title: 'Kim’s Causal Exclusion (Supervenience) Argument',
      proponent: 'Jaegwon Kim',
      sourceWork: 'Mind in a Physical World (1998), Ch. 2; Physicalism, or Something Near Enough (2005)',
      premises: [
        '1. Mental-to-physical causation requires that mental property M at t causes physical property `P*` at `t*`.',
        '2. By Mind-Body Supervenience, M at t has a physical supervenience base P at t.',
        '3. By Causal Closure of the Physical, P at t is already a sufficient physical cause of `P*` at `t*`.',
        '4. By Causal Exclusion, no single effect `P*` has two distinct sufficient causes at t (ruling out systematic causal overdetermination).',
      ],
      conclusion:
        'Therefore, either M = P (reductive physicalism) or M is causally excluded by P and collapses into epiphenomenalism.',
      classicObjection:
        'Sydney Shoemaker (Subset View of Powers) and Christian List/Peter Menzies (Interventionism) object that M and P do not compete like two independent billiard balls: M’s causal powers are a proper subset of P’s powers, or M can be a difference-making proportionate cause.',
      counterReply:
        'Kim counters that if M’s powers are just a subset of P’s micro-powers, M’s causal work is still wholly exhausted by physical micro-powers unless M introduces genuine downward novelty—which would violate physical closure.',
    },
  ],
  operationalAnalysis: {
    title: 'Mind-Body & Intentionality Diagnostic Protocol',
    purpose:
      'A 4-step procedure to determine precisely which ontological, semantic, and causal commitments a theory of mind holds—and where it breaks under classic counterexamples.',
    steps: [
      {
        phase: '1. Separate Token vs. Type Claims',
        operation:
          'Check whether the theory identifies individual event occurrences (token physicalism: Davidson, Fodor) or universal kinds/properties (type physicalism: Place, Smart, Kim).',
        edgeCaseFailure:
          'Assuming "physicalism" automatically requires type-identity, thereby missing non-reductive physicalism and functionalism.',
      },
      {
        phase: '2. Test Against Multiple Realizability & Inverted/Absent Qualia',
        operation:
          'Ask two diagnostic questions: (a) Could an octopus or silicon system instantiate the state? (tests hardware-chauvinism); (b) Could a system instantiate the functional role without inner feel or understanding? (tests Block’s China Brain / Absent Qualia).',
        edgeCaseFailure:
          'Conflating functionalism’s victory over type-identity with victory over phenomenal consciousness objections.',
      },
      {
        phase: '3. Audit Content Individuation (Internal vs. External)',
        operation:
          'Run Putnam’s Twin Earth and Burge’s Arthritis tests: ask whether changing external chemistry or expert social usage changes what the mental state is about while holding neural firing constant.',
        edgeCaseFailure:
          'Confusing Putnam’s natural-kind externalism (H2O/XYZ) with Burge’s social-deference externalism (arthritis).',
      },
      {
        phase: '4. Audit Causal Efficacy via Kim’s Triangle',
        operation:
          'Check the triad: (i) irreducibility of mental properties, (ii) physical causal closure, (iii) non-overdetermination. Identify which premise the theorist modifies or drops.',
        edgeCaseFailure:
          'Claiming supervenience alone secures mental causation when Kim’s argument explicitly assumes supervenience as a premise generating the exclusion crisis.',
      },
    ],
    workedCase: {
      scenario:
        'A theorist asserts: "Pain is nothing over and above C-fiber firing, yet octopuses feel pain with completely different neurons, and supervenience guarantees that pain causes wincing without being reducible to physics."',
      diagnosis:
        'This position contains three internal contradictions: (1) claiming pain = C-fiber firing (type identity) contradicts octopus pain without C-fibers (multiple realizability); (2) holding both type identity and irreducibility is incoherent; (3) invoking supervenience to "guarantee" irreducible mental causation ignores Kim’s Supervenience/Exclusion Argument, which shows that supervenience plus physical closure threatens to make the irreducible mental property causally redundant.',
    },
  },
  wisdomOutline: [
    'Substance dualism faces Elisabeth’s interaction problem; epiphenomenalism sacrifices mental causation; parallelism/occasionalism invoke harmony or divine intervention.',
    'Brentano’s intentionality is mental "aboutness," diagnosed linguistically by Chisholm via referential opacity and existence-independence (thinking of unicorns).',
    'Ryle attacks Cartesian "ghost in the machine" as a category mistake, analyzing mind through multi-track behavioral dispositions—yet struggles with silent inner episodes and circular belief-desire links.',
    'Place/Smart type identity equates mental types with brain types (a posteriori, like lightning = electrical discharge); Putnam’s multiple realizability splits mental functional roles from specific neural hardware.',
    'Putnam’s Twin Earth and Burge’s arthritis case prove intentional content depends on physical and social environments ("meanings just ain’t in the head").',
    'Fodor’s Language of Thought explains productivity and systematicity via compositional Mentalese syntax, while asymmetric dependence and Millikan’s teleosemantics tackle Fodor’s Disjunction Problem.',
    'Davidson’s anomalous monism combines token physicalism with strict anomalism of the mental, while Kim’s causal exclusion argument pushes non-reductive physicalists to defend mental causation without overdetermination.',
  ],
  connectionsAndPatterns: {
    recurringPatterns: [
      {
        name: 'Type vs. Token Split as Rescue Strategy',
        mechanics:
          'Whenever strict reduction between mental and physical types fails (via multiple realizability or rationality holism), philosophers retreat from type-identity to token-identity—only to trigger Kim’s exclusion dilemma over property-level causation.',
      },
      {
        name: 'Opacity as Diagnostic Signature',
        mechanics:
          'Failure of substitutivity of co-referential terms ("Oedipus wanted to marry Jocasta" vs. "his mother") marks both Brentano/Chisholm intentionality and the semantic gap between narrow functional role and wide reference.',
      },
      {
        name: 'The Trilemma of Naturalizing Content',
        mechanics:
          'Pure causal covariation collapses into the Disjunction Problem (making error impossible); solving error requires adding either nomic asymmetric dependence (Fodor) or historical-biological teleology (Millikan).',
      },
    ],
    crossConnections: [
      {
        targetSuiteId: 'consciousness-studies',
        targetSuiteTitle: 'Consciousness Studies',
        bridgeConcept: 'Absent Qualia & The Explanatory Gap',
        structuralParallel:
          'Ned Block’s China Brain and Nagel/Chalmers’s Hard Problem show why causal-functional role theories of mind leave phenomenal experience ("what it is like") uncaptured.',
      },
      {
        targetSuiteId: 'cognitive-science',
        targetSuiteTitle: 'Cognitive Science',
        bridgeConcept: 'Language of Thought & Computationalism',
        structuralParallel:
          'Fodor’s RTM/Mentalese directly anchors classical symbolic cognitive science, later challenged by connectionism, predictive processing, and 4E embodied cognition.',
      },
      {
        targetSuiteId: 'neurophilosophy',
        targetSuiteTitle: 'Neurophilosophy',
        bridgeConcept: 'Intertheoretic Reduction & Eliminativism',
        structuralParallel:
          'Where functionalists and Davidsonians resist type reduction, Patricia and Paul Churchland embrace neuroscientific co-evolution and eliminative materialism against folk psychology.',
      },
      {
        targetSuiteId: 'metaphysics',
        targetSuiteTitle: 'Metaphysics',
        bridgeConcept: 'Supervenience, Grounding & Causal Closure',
        structuralParallel:
          'Kim’s exclusion argument, Leibniz’s Law in Descartes’s real distinction, and modal conceivability-to-possibility inferences rely directly on general metaphysical tools.',
      },
    ],
  },
  keyDistractors: [
    {
      id: 'trap-intentionality-intention',
      trapName: 'The Purposeful Action Trap',
      confusedPair: 'Philosophical intentionality ("aboutness") vs. acting intentionally ("on purpose")',
      whySmartLearnersFallForIt:
        'In everyday English, "intentional" means deliberate or planned.',
      exactDistinction:
        'Brentano’s intentionality characterizes involuntary thoughts, perceptions, fears, and hallucinations—any mental state directed at an object—even when there is no deliberate plan.',
    },
    {
      id: 'trap-anomalous-dualism',
      trapName: 'The Lawless-Spookiness Trap',
      confusedPair: 'Davidson’s anomalous monism vs. substance dualism or denial of physical laws',
      whySmartLearnersFallForIt:
        '"Anomalous" sounds like mental events violate physical laws miraculously.',
      exactDistinction:
        'Davidson explicitly affirms that every token mental event IS a physical event obeying strict physical laws; "anomalous" means solely that no strict bridge laws connect mental predicates to physical predicates.',
    },
    {
      id: 'trap-functionalism-behaviorism',
      trapName: 'The Input-Output Collapse Trap',
      confusedPair: 'Functionalism vs. Logical Behaviorism',
      whySmartLearnersFallForIt:
        'Both reject dualism and define mental states relationally rather than anatomically.',
      exactDistinction:
        'Behaviorism tries to eliminate internal mental causes in favor of stimulus-response dispositions alone, whereas functionalism defines mental states causally via their relations to inputs, outputs, AND other internal mental states (solving the "super-spartan" objection).',
    },
    {
      id: 'trap-supervenience-reduction',
      trapName: 'The Covariance-Equals-Reduction Trap',
      confusedPair: 'Mind-body supervenience vs. reductive identity or ontological grounding',
      whySmartLearnersFallForIt:
        '"No mental difference without a physical difference" sounds like physicalism has reduced the mind.',
      exactDistinction:
        'Supervenience is purely a modal covariance claim compatible even with emergentism or non-reductive dual-aspect views; as Kim stresses, supervenience states a pattern needing explanation rather than supplying an explanation by itself.',
    },
    {
      id: 'trap-putnam-burge',
      trapName: 'The Generic Twin-Earth Trap',
      confusedPair: 'Putnam’s physical-kind externalism vs. Burge’s social externalism',
      whySmartLearnersFallForIt:
        'Both use twin-counterfactual scenarios where internal states are held fixed.',
      exactDistinction:
        'Putnam varies the underlying physical microstructure of the environment (H2O vs. XYZ), whereas Burge holds physical environment and subject constant and varies only the surrounding linguistic community’s usage of "arthritis."',
    },
    {
      id: 'trap-dennett-eliminativism',
      trapName: 'The Instrumentalism-vs-Realism Trap',
      confusedPair: 'Dennett’s intentional stance ("real patterns") vs. Churchland’s eliminative materialism',
      whySmartLearnersFallForIt:
        'Dennett denies "beliefs in the head" as Fodorian brain-sentences, sounding like an eliminativist.',
      exactDistinction:
        'In "Real Patterns" (1991) and The Intentional Stance, Dennett defends "mild realism": beliefs and desires are genuinely predictive, objective patterns in behavior—not fictitious myths to be discarded like phlogiston.',
    },
  ],
  questions: [
    // BASIC (Q1–Q12)
    {
      id: 'mind-q01',
      number: 1,
      tier: 'Basic',
      topic: 'Cartesian Substance Dualism',
      sourceAnchor: 'Descartes, Meditations II & VI; Principles I.53',
      stem: 'According to René Descartes’s substance dualism, what are the respective principal attributes of mind and body?',
      options: [
        'Thought (consciousness) for mind (res cogitans); spatial extension for body (res extensa)',
        'Motion for mind; sensation for body',
        'Free will for body; mechanical determinism for mind',
        'Linguistic syntax for mind; intentionality for body',
      ],
      correctIndex: 0,
      correctExplanation:
        'Descartes defines mind as an unextended thinking substance (res cogitans) whose principal attribute is thought/consciousness, and body as a non-thinking extended substance (res extensa) whose principal attribute is spatial extension.',
      distractorAnalysis: {
        1: {
          trapName: 'Attribute Inversion',
          whyTempting: 'Both motion and sensation are involved in human life.',
          refutation: 'For Descartes, motion is a mode of extension (body), while sensation—as conscious awareness—belongs to mind.',
        },
        2: {
          trapName: 'Determinism Reversal',
          whyTempting: 'Descartes contrasts free will with mechanistic physics.',
          refutation: 'Body operates deterministically as extended mechanism, whereas will/judgment belongs to thinking mind.',
        },
        3: {
          trapName: 'Contemporary Jargon Projection',
          whyTempting: 'Intentionality and syntax are core modern mind concepts.',
          refutation: 'Descartes assigns no intentionality to unthinking extended matter.',
        },
      },
    },
    {
      id: 'mind-q02',
      number: 2,
      tier: 'Basic',
      topic: 'Interaction Problem',
      sourceAnchor: 'Princess Elisabeth of Bohemia to Descartes, 6 May 1643',
      stem: 'What fundamental objection did Princess Elisabeth of Bohemia press against Descartes’s account of mind-body interaction?',
      options: [
        'How an unextended, immaterial mind can make contact with and impart physical motion to an extended body',
        'That the pineal gland does not exist in human anatomy',
        'That Descartes’s God is not omnipotent enough to create extended matter',
        'That animals possess immortal rational souls just like humans',
      ],
      correctIndex: 0,
      correctExplanation:
        'In her May 1643 letter, Elisabeth asks how the soul—defined by Descartes as wholly non-extended—can determine bodily animal spirits to move, given that physical determination requires surface contact and extension.',
      distractorAnalysis: {
        1: {
          trapName: 'Anatomical Error Trap',
          whyTempting: 'Descartes famously located interaction at the pineal gland.',
          refutation: 'The pineal gland is anatomically real; Elisabeth’s objection is metaphysical, applying regardless of which brain organ is chosen.',
        },
        2: {
          trapName: 'Theological Diversion',
          whyTempting: 'Descartes invokes divine omnipotence in the Real Distinction proof.',
          refutation: 'Elisabeth asks for an intelligible causal mechanism in nature, not a denial of God’s power.',
        },
        3: {
          trapName: 'Animal-Soul Misattribution',
          whyTempting: 'Descartes’s "bête-machine" view was widely criticized.',
          refutation: 'Elisabeth’s 1643 letters specifically target the causal mechanics between human immaterial mind and human body.',
        },
      },
    },
    {
      id: 'mind-q03',
      number: 3,
      tier: 'Basic',
      topic: 'Brentano’s Intentionality',
      sourceAnchor: 'Franz Brentano, Psychology from an Empirical Standpoint (1874), II.1',
      stem: 'What does Franz Brentano mean by calling "intentionality" the distinctive mark of mental phenomena?',
      options: [
        'Every mental act is performed with deliberate moral planning',
        'Every mental state causes intentional bodily movement',
        'Every mental phenomenon is directed toward an object or exhibits "aboutness," whether or not that object exists physically',
        'Mental phenomena are identical to electrical impulses in synapses',
      ],
      correctIndex: 2,
      correctExplanation:
        'Brentano defines mental phenomena by "intentional inexistence" or reference to a content/direction toward an object—for example, fearing a ghost or imagining a golden mountain.',
      distractorAnalysis: {
        0: {
          trapName: 'Purposeful Action Trap',
          whyTempting: 'Colloquial "intentional" means done on purpose.',
          refutation: 'Passively noticing a red apple or dreaming of a dragon is intentional in Brentano’s sense without being deliberate.',
        },
        1: {
          trapName: 'Volitional Reduction',
          whyTempting: 'Action theory links intentions to movement.',
          refutation: 'Pure beliefs, memories, and visual experiences possess Brentanian intentionality without necessarily causing action.',
        },
        3: {
          trapName: 'Physicalist Replacement',
          whyTempting: 'Contemporary neuroscience studies synapses.',
          refutation: 'Brentano explicitly held that intentionality separates psychology from purely physical science.',
        },
      },
    },
    {
      id: 'mind-q04',
      number: 4,
      tier: 'Basic',
      topic: 'Ryle’s Category Mistake',
      sourceAnchor: 'Gilbert Ryle, The Concept of Mind (1949), Ch. 1',
      stem: 'Why does Gilbert Ryle label Cartesian substance dualism "the dogma of the Ghost in the Machine"?',
      options: [
        'Because Descartes literally believed haunted ghosts inhabit human skulls',
        'Because treating the mind as an extra hidden substance alongside bodily behaviors commits a category mistake—like asking to see "the University" after touring all the colleges and libraries',
        'Because behaviorism proves consciousness is an immaterial soul outside mechanics',
        'Because Ryle thinks mechanical robots possess subjective qualia',
      ],
      correctIndex: 1,
      correctExplanation:
        'Ryle argues that speaking of "mind" as a separate shadowy entity coordinating bodily actions misrepresents concepts of capacities, habits, and dispositions as though they named a second ghostly object.',
      distractorAnalysis: {
        0: {
          trapName: 'Literalism Trap',
          whyTempting: 'The phrase uses the word "Ghost."',
          refutation: '"Ghost in the Machine" is Ryle’s deliberately polemical metaphor for Cartesian res cogitans inside a mechanical body.',
        },
        2: {
          trapName: 'Dualist Inversion',
          whyTempting: 'Ryle writes extensively about mind and spirit.',
          refutation: 'Ryle is an anti-dualist logical behaviorist who rejects any immaterial soul.',
        },
        3: {
          trapName: 'Qualia Anachronism',
          whyTempting: 'Modern debates focus on robot qualia.',
          refutation: 'Ryle resists inner-theater talk of qualia altogether, analyzing mental terms via public dispositions.',
        },
      },
    },
    {
      id: 'mind-q05',
      number: 5,
      tier: 'Basic',
      topic: 'Type Identity Theory',
      sourceAnchor: 'U.T. Place (1956); J.J.C. Smart, "Sensations and Brain Processes" (1959)',
      stem: 'How do U.T. Place and J.J.C. Smart characterize the claim "Pain is C-fiber firing" (or "Sensations are brain processes")?',
      options: [
        'As an analytic truth discoverable purely from the dictionary meaning of "pain"',
        'As a contingent, empirical, a posteriori identity akin to "lightning is an electrical discharge"',
        'As a mere metaphorical comparison between two unrelated substances',
        'As a proof that pain does not exist at all',
      ],
      correctIndex: 1,
      correctExplanation:
        'Place and Smart stress that "pain" and "C-fiber firing" do not mean the same thing (so the identity is not analytic/a priori); rather, empirical science discovers they refer to the very same physical process, just as "water = H2O" or "lightning = electrical discharge."',
      distractorAnalysis: {
        0: {
          trapName: 'Analytic Equivalence Trap',
          whyTempting: 'Logical behaviorists sought analytic definitions.',
          refutation: 'Smart explicitly rejects analytic synonymy: ancient Greeks knew pain without knowing neuroscience.',
        },
        2: {
          trapName: 'Correlation-Only Trap',
          whyTempting: 'Dualists accept correlation without identity.',
          refutation: 'Identity theorists insist on strict numerical identity ("nothing over and above"), not mere correlation.',
        },
        3: {
          trapName: 'Eliminativist Confusion',
          whyTempting: 'Identity theory is reductive.',
          refutation: 'Saying lightning is an electrical discharge affirms that lightning is real; likewise, Place/Smart affirm sensations really exist as brain processes.',
        },
      },
    },
    {
      id: 'mind-q06',
      number: 6,
      tier: 'Basic',
      topic: 'Functionalism Basics',
      sourceAnchor: 'Hilary Putnam, "The Nature of Mental States" (1967)',
      stem: 'According to philosophical functionalism, what makes a state count as a belief, desire, or pain?',
      options: [
        'The specific carbon-based chemical element from which the brain is built',
        'Its ineffable, non-causal private feel divorced from all behavior',
        'Its causal or computational role—how it relates to sensory inputs, other mental states, and behavioral outputs',
        'Its membership in a non-physical Cartesian soul',
      ],
      correctIndex: 2,
      correctExplanation:
        'Functionalism individuates mental states by what they DO within a cognitive economy (their causal/functional relations to inputs, other internal states, and outputs) rather than the physical stuff realizing them.',
      distractorAnalysis: {
        0: {
          trapName: 'Material Chauvinism Trap',
          whyTempting: 'Human brains are carbon-based.',
          refutation: 'Functionalism was explicitly invented to avoid carbon/neural chauvinism via multiple realizability.',
        },
        1: {
          trapName: 'Epiphenomenal Qualia Trap',
          whyTempting: 'Qualia debates emphasize intrinsic feel.',
          refutation: 'Pure epiphenomenal feel with zero causal role is the exact antithesis of functionalism.',
        },
        3: {
          trapName: 'Substance Dualism Trap',
          whyTempting: 'Functionalists allow non-biological substrates.',
          refutation: 'While technically compatible with ectoplasm, functionalism developed as a physicalism-friendly scientific alternative to substance dualism.',
        },
      },
    },
    {
      id: 'mind-q07',
      number: 7,
      tier: 'Basic',
      topic: 'Multiple Realizability',
      sourceAnchor: 'Putnam, "The Nature of Mental States" (1967)',
      stem: 'Which empirical/conceptual consideration did Hilary Putnam use to challenge Mind-Brain Type Identity Theory?',
      options: [
        'Brains have no electrical activity during sleep',
        'Pain is strictly an illusion produced by language',
        'Every human brain has identical neuron counts down to the single cell',
        'Multiple realizability: diverse organisms (like mammals and octopuses) or machines can share the same mental state type (pain) without sharing the same physical brain-state type',
      ],
      correctIndex: 3,
      correctExplanation:
        'Putnam argued that if mammals and mollusks (octopuses) can both feel pain despite lacking identical neurochemical states, then the mental kind "pain" cannot be identical to a single mammalian neural state.',
      distractorAnalysis: {
        0: {
          trapName: 'Neuroscientific Falsehood',
          whyTempting: 'None; dreams show active brains.',
          refutation: 'Brain activity never ceases during sleep, and Putnam’s argument is cross-species functional equivalence.',
        },
        2: {
          trapName: 'Uniformity Fabrication',
          whyTempting: 'Type identity requires cross-creature physical uniformity.',
          refutation: 'Variation across individuals and species is precisely what undermines type identity.',
        },
        1: {
          trapName: 'Eliminativist Misreading',
          whyTempting: 'Rejecting type identity sounds skeptical about pain.',
          refutation: 'Putnam is a realist about pain who moves from type-identity to functionalism.',
        },
      },
    },
    {
      id: 'mind-q08',
      number: 8,
      tier: 'Basic',
      topic: 'Supervenience Defined',
      sourceAnchor: 'Davidson (1970); Kim, Supervenience and Mind (1993)',
      stem: 'What does the slogan "the mental supervenes on the physical" minimally assert?',
      options: [
        'Mind causes physical changes in the universe without itself being physical',
        'There can be no mental difference without a physical difference (two physically identical worlds or systems cannot differ mentally)',
        'Every mental state can be translated synonymously into physics sentences',
        'Physical atoms possess conscious desires',
      ],
      correctIndex: 1,
      correctExplanation:
        'Supervenience expresses asymmetric dependency/covariance: physical indiscernibility guarantees mental indiscernibility (though two distinct physical states can realize the same mental state).',
      distractorAnalysis: {
        0: {
          trapName: 'Interactionist Confusion',
          whyTempting: '"Super-" sounds like standing above and pushing down.',
          refutation: 'Supervenience means upward dependence of the mental on the physical, not dualist downward intervention.',
        },
        2: {
          trapName: 'Analytic Reduction Trap',
          whyTempting: 'Logical positivists wanted analytic translations.',
          refutation: 'Non-reductive physicalists embrace supervenience precisely because it avoids semantic or type reduction.',
        },
        3: {
          trapName: 'Panpsychism Confusion',
          whyTempting: 'Panpsychism links mind and basic physics.',
          refutation: 'Standard physicalist supervenience treats microphysics as non-mental.',
        },
      },
    },
    {
      id: 'mind-q09',
      number: 9,
      tier: 'Basic',
      topic: 'Propositional Attitudes',
      sourceAnchor: 'Russell (1918); Fodor, Psychosemantics (1987)',
      stem: 'Which of the following is a classic example of a "propositional attitude"?',
      options: [
        'Experiencing a sharp toothache without any belief about its cause',
        'The anatomical weight of the human cerebellum',
        'A knee-jerk patellar reflex triggered by a hammer',
        'Believing that Paris is the capital of France (or hoping that it will rain)',
      ],
      correctIndex: 3,
      correctExplanation:
        'A propositional attitude combines an intentional psychological attitude (believing, desiring, hoping, fearing) with a "that"-clause proposition ("that Paris is the capital of France").',
      distractorAnalysis: {
        0: {
          trapName: 'Raw Sensation Trap',
          whyTempting: 'Toothaches are paradigmatic mental states.',
          refutation: 'Raw sensory/phenomenal states (qualia) are standardly contrasted with propositional attitudes, which take "that"-clause contents.',
        },
        2: {
          trapName: 'Sub-Mental Reflex Trap',
          whyTempting: 'Stimulus-response reflexes are studied in psychology.',
          refutation: 'Spinal reflexes lack propositional content and cognitive attitude structure.',
        },
        1: {
          trapName: 'Physical Measure Trap',
          whyTempting: 'Cerebellum is part of the brain.',
          refutation: 'Mass in grams is a non-intentional physical measurement.',
        },
      },
    },
    {
      id: 'mind-q10',
      number: 10,
      tier: 'Basic',
      topic: 'Semantic Externalism',
      sourceAnchor: 'Hilary Putnam, "The Meaning of \'Meaning\'" (1975)',
      stem: 'What famous conclusion did Hilary Putnam draw from his "Twin Earth" thought experiment (comparing H2O on Earth with qualitatively identical XYZ on Twin Earth)?',
      options: [
        'Water does not exist on Earth',
        'Science cannot distinguish H2O from XYZ chemically',
        'People on Twin Earth have no consciousness',
        '"Meanings just ain’t in the head"—narrow internal brain states alone do not determine the reference or content of natural-kind concepts',
      ],
      correctIndex: 3,
      correctExplanation:
        'Oscar on Earth and Twin-Oscar on Twin Earth can be atom-for-atom physical duplicates internally (prior to modern chemistry), yet Oscar’s word/thought "water" refers to H2O while Twin-Oscar’s refers to XYZ—showing semantic content depends partly on external reality.',
      distractorAnalysis: {
        0: {
          trapName: 'Skeptical Denial Trap',
          whyTempting: 'Thought experiments often challenge ordinary beliefs.',
          refutation: 'Putnam assumes H2O really exists on Earth and determines extension.',
        },
        2: {
          trapName: 'Zombie Confusion',
          whyTempting: 'Duplicates in thought experiments recall philosophical zombies.',
          refutation: 'Twin-Oscar is fully conscious and has the exact same qualitative experiences of "water."',
        },
        1: {
          trapName: 'Epistemic Misreading',
          whyTempting: 'In 1750, neither Oscar nor Twin-Oscar knew chemistry.',
          refutation: 'Putnam stipulates that chemists in 1950 easily tell H2O apart from XYZ—the point is about 1750 speakers’ reference.',
        },
      },
    },
    {
      id: 'mind-q11',
      number: 11,
      tier: 'Basic',
      topic: 'Dennett’s Intentional Stance',
      sourceAnchor: 'Daniel C. Dennett, The Intentional Stance (1987)',
      stem: 'According to Daniel Dennett, when we adopt the "intentional stance" toward a chess computer or human agent, how are we predicting its behavior?',
      options: [
        'By calculating quantum mechanics at the level of every quark (physical stance)',
        'By opening the casing to inspect circuit blueprints (design stance)',
        'By treating the system as a rational agent possessing beliefs and desires and predicting it will act to satisfy its desires given its beliefs',
        'By assuming the system houses an immaterial Cartesian soul',
      ],
      correctIndex: 2,
      correctExplanation:
        'Dennett distinguishes the physical stance (microphysics), the design stance (engineered or evolved function), and the intentional stance (interpreting an entity as rational with beliefs and desires to predict behavior efficiently).',
      distractorAnalysis: {
        0: {
          trapName: 'Physical Stance Conflation',
          whyTempting: 'All three stances are in Dennett’s framework.',
          refutation: 'Physics/chemistry calculations exemplify the physical stance, hopelessly intractable for live chess prediction.',
        },
        1: {
          trapName: 'Design Stance Conflation',
          whyTempting: 'Computers are designed systems.',
          refutation: 'Circuit blueprints belong to the design stance; treating the chess engine as "wanting to protect its queen" is the intentional stance.',
        },
        3: {
          trapName: 'Dualist Projection',
          whyTempting: 'Beliefs/desires are mental.',
          refutation: 'Dennett applies the intentional stance to thermostats and chess software purely pragmatically without dualist souls.',
        },
      },
    },
    {
      id: 'mind-q12',
      number: 12,
      tier: 'Basic',
      topic: 'Epiphenomenalism',
      sourceAnchor: 'T.H. Huxley (1874); Frank Jackson (1982)',
      stem: 'Which position holds that physical brain processes cause mental states, while mental states themselves have zero causal power over physical behavior?',
      options: [
        'Epiphenomenalism',
        'Interactionist dualism',
        'Logical behaviorism',
        'Type identity theory',
      ],
      correctIndex: 0,
      correctExplanation:
        'Epiphenomenalism views conscious mental states as causally inert by-products ("steam-whistle" on a locomotive) caused by physical brain events without causing anything back.',
      distractorAnalysis: {
        1: {
          trapName: 'Two-Way Causation Trap',
          whyTempting: 'Both are dualist-adjacent views.',
          refutation: 'Interactionist dualism asserts bidirectional causal traffic between mind and body.',
        },
        2: {
          trapName: 'Behavioral Collapse',
          whyTempting: 'Behaviorists reject inner causes.',
          refutation: 'Behaviorism reduces mental talk to behavioral dispositions rather than treating inner qualia as idle by-products.',
        },
        3: {
          trapName: 'Identity Inversion',
          whyTempting: 'Both are physicalist-era topics.',
          refutation: 'If mental states ARE brain states (type identity), they possess all the causal efficacy of brain states.',
        },
      },
    },

    // INTERMEDIATE (Q13–Q25)
    {
      id: 'mind-q13',
      number: 13,
      tier: 'Intermediate',
      topic: 'Chisholm’s Criteria of Intentionality',
      sourceAnchor: 'Roderick Chisholm, Perceiving (1957), Ch. 11',
      stem: 'Which linguistic feature did Roderick Chisholm highlight as a hallmark of intentional idioms (such as "John believes that Hesperus is bright")?',
      options: [
        'Referential opacity: substituting a co-referential expression ("Phosphorus" for "Hesperus") can change the truth value of the belief sentence',
        'Truth-functionality: the truth value of the whole sentence depends solely on the truth value of the embedded clause',
        'Existential generalization: believing in Pegasus entails Pegasus exists',
        'Strict geometric measurability in centimeters',
      ],
      correctIndex: 0,
      correctExplanation:
        'Chisholm formulated three marks of intentional sentences: (1) existence-independence (failure of existential generalization), (2) non-truth-functionality (believing p neither entails p nor ~p), and (3) referential opacity (substituting co-referring names salva veritate can fail).',
      distractorAnalysis: {
        1: {
          trapName: 'Extensional Logic Trap',
          whyTempting: 'Standard propositional logic is truth-functional.',
          refutation: '"Mary believes 2+2=5" can be true even though "2+2=5" is false; intentional contexts are non-truth-functional.',
        },
        2: {
          trapName: 'Existential Entailment Trap',
          whyTempting: 'Physical relations ("John kicked X") entail X exists.',
          refutation: 'Intentional states famously violate existential generalization: Ponce de León sought the Fountain of Youth even though it does not exist.',
        },
        3: {
          trapName: 'Spatial Physicalism Trap',
          whyTempting: 'Physical properties are measurable.',
          refutation: 'Chisholm uses these criteria precisely to argue intentionality resists purely extensional physical language.',
        },
      },
    },
    {
      id: 'mind-q14',
      number: 14,
      tier: 'Intermediate',
      topic: 'Critique of Logical Behaviorism',
      sourceAnchor: 'Hilary Putnam, "Brains and Behavior" (1963); Chisholm (1957)',
      stem: 'What are the two classic philosophical objections that undermined Rylean logical behaviorism (the attempt to define mental states strictly in terms of behavioral dispositions)?',
      options: [
        'Multiple realizability and Twin Earth externalism',
        'Pineal-gland anatomy and conservation of energy',
        'The "Super-Spartans" / perfect actors (having pain with no outward disposition) and the Chisholm-Geach holism problem (translating any belief into behavior already presupposes other desires and beliefs)',
        'Neural plasticity and Libet readiness potentials',
      ],
      correctIndex: 2,
      correctExplanation:
        'Putnam’s Super-Spartans feel intense pain while suppressing all pain-behavior, refuting behavioral sufficiency/necessity; meanwhile, Chisholm and Geach proved no single belief entails specific behavior without citing an open-ended web of desires and background beliefs (defeating non-circular translation).',
      distractorAnalysis: {
        0: {
          trapName: 'Wrong Target Trap',
          whyTempting: 'Those are two towering 20th-century arguments.',
          refutation: 'Multiple realizability targeted Type Identity Theory; Twin Earth targeted internalist semantics.',
        },
        1: {
          trapName: 'Dualist Objection Mismatch',
          whyTempting: 'Those target Cartesian interactionism.',
          refutation: 'Behaviorism already rejects Cartesian inner ghosts.',
        },
        3: {
          trapName: 'Neuroscience Intrusion',
          whyTempting: 'Libet concerns conscious free will.',
          refutation: 'Logical behaviorism collapsed under semantic and conceptual objections in the late 1950s–60s.',
        },
      },
    },
    {
      id: 'mind-q15',
      number: 15,
      tier: 'Intermediate',
      topic: 'Smart’s Topic-Neutrality',
      sourceAnchor: 'J.J.C. Smart, "Sensations and Brain Processes" (1959)',
      stem: 'Why did J.J.C. Smart introduce "topic-neutral" translations (e.g., "There is something going on in me like what goes on when I see an orange") to defend Type Identity Theory?',
      options: [
        'To block Max Black’s objection that even if a sensation equals a brain process, its non-physical phenomenal properties ("yellowishness") remain left over as irreducibly non-physical',
        'To prove that sensations are immaterial properties',
        'To concede that mental states cannot be located in space',
        'To reduce brain processes to linguistic metaphors',
      ],
      correctIndex: 0,
      correctExplanation:
        'Max Black objected that if an afterimage’s "yellowish" property isn’t physically inside the brain, identity theory still faces dualism of properties. Smart replied that phenomenal reports are topic-neutral ("something like what happens when..."), leaving science free to discover that "something" is purely physical.',
      distractorAnalysis: {
        1: {
          trapName: 'Dualist Inversion',
          whyTempting: 'Smart engages phenomenal vocabulary.',
          refutation: 'Topic-neutrality is a materialist defense designed to avoid property dualism.',
        },
        2: {
          trapName: 'Location Concession Trap',
          whyTempting: 'Smart considers objections about locating thoughts.',
          refutation: 'Smart affirms sensations occur spatially in the brain.',
        },
        3: {
          trapName: 'Anti-Realist Trap',
          whyTempting: 'Translations concern language.',
          refutation: 'Smart is a scientific realist about brain states, not a linguistic anti-realist.',
        },
      },
    },
    {
      id: 'mind-q16',
      number: 16,
      tier: 'Intermediate',
      topic: 'Block’s China Brain',
      sourceAnchor: 'Ned Block, "Troubles with Functionalism" (1978)',
      stem: 'What is Ned Block’s "China Brain" (homunculi-headed system) thought experiment designed to show against functionalism?',
      options: [
        'That population size prevents any physical system from processing information',
        'That human brains are actually made of silicon rather than carbon',
        'That a system (a billion people linked by radios simulating every neuron’s functional profile) could satisfy a functionalist definition of a mind while plausibly lacking phenomenal consciousness (absent qualia)',
        'That functionalism entails Cartesian substance dualism',
      ],
      correctIndex: 2,
      correctExplanation:
        'Block imagines the entire population of China using two-way radios to implement the exact functional state-transitions of a human brain for an hour; intuition suggests the nation-system lacks qualitative feels (pain/redness), implying functionalism omits phenomenal consciousness.',
      distractorAnalysis: {
        0: {
          trapName: 'Engineering Feasibility Trap',
          whyTempting: 'Coordination of a billion people seems slow.',
          refutation: 'Block stipulates a thought experiment where timing and functional isomorphism hold perfectly.',
        },
        1: {
          trapName: 'Literal Substrate Confusion',
          whyTempting: 'Functionalism compares brains to computers.',
          refutation: 'Silicon vs. carbon is an empirical/biological question, not Block’s conceptual point.',
        },
        3: {
          trapName: 'Dualist Attribution Trap',
          whyTempting: 'Block’s argument helps anti-functionalist qualia theorists.',
          refutation: 'Block shows functionalism is overly liberal (counts non-conscious functional duplicates as conscious), not that functionalism entails dualism.',
        },
      },
    },
    {
      id: 'mind-q17',
      number: 17,
      tier: 'Intermediate',
      topic: 'Burge’s Social Externalism',
      sourceAnchor: 'Tyler Burge, "Individualism and the Mental" (1979)',
      stem: 'In Tyler Burge’s "arthritis" thought experiment, what changes between the actual world and the counterfactual world—and why does it matter?',
      options: [
        'The patient’s internal physical/functional history stays identical, while the linguistic community’s standard definition of "arthritis" is broadened to include thigh ailments—changing the patient’s belief content without changing his brain',
        'The patient’s actual thigh inflammation changes biologically into a knee fracture',
        'The patient learns Greek in the counterfactual world',
        'Twin Earth substitutes XYZ for H2O inside human joints',
      ],
      correctIndex: 0,
      correctExplanation:
        'In the actual world, the patient falsely believes he has arthritis in his thigh (because "arthritis" applies only to joints); in the counterfactual world where doctors use "tharthritis"/"arthritis" for all rheumatoid ailments including thighs, the physically identical patient holds a true non-arthritis belief—proving social norms individuate mental content.',
      distractorAnalysis: {
        1: {
          trapName: 'Bodily Change Error',
          whyTempting: 'The patient complains of thigh pain.',
          refutation: 'Burge explicitly holds every physical fact about the patient’s body, brain, and sensation constant across both worlds.',
        },
        2: {
          trapName: 'Idiolect Variation Error',
          whyTempting: 'Language differences matter.',
          refutation: 'The patient uses the exact same English phonetic word "arthritis" with identical personal memories.',
        },
        3: {
          trapName: 'Putnam Conflation Trap',
          whyTempting: 'Both Putnam and Burge are famous externalists.',
          refutation: 'H2O vs. XYZ is Putnam’s natural-kind externalism; Burge’s arthritis case proves social/linguistic externalism.',
        },
      },
    },
    {
      id: 'mind-q18',
      number: 18,
      tier: 'Intermediate',
      topic: 'Fodor: Productivity & Systematicity',
      sourceAnchor: 'Jerry Fodor, The Language of Thought (1975); Fodor & Pylyshyn (1988)',
      stem: 'Why do Jerry Fodor and Zenon Pylyshyn argue that human thought exhibits "systematicity" and "productivity," favoring a Language of Thought (LOT)?',
      options: [
        'Because human beings speak English before they are born',
        'Because connectionist networks have zero ability to learn patterns',
        'Because human brains store infinitely many unrelated photographs',
        'Because the capacity to entertain one thought ("John loves Mary") is intrinsically tied to the capacity to entertain structurally recombined variants ("Mary loves John"), pointing to compositional syntax over unstructured associations',
      ],
      correctIndex: 3,
      correctExplanation:
        'Systematicity (cognitive capacities come in structural families) and productivity (finite means generate unboundedly many novel thoughts) are effortlessly explained if mental representations have combinatorial constituent structure akin to syntactic sentences in Mentalese.',
      distractorAnalysis: {
        0: {
          trapName: 'Natural-Language Literalism',
          whyTempting: 'LOT is called "Language of Thought."',
          refutation: 'Fodor insists Mentalese is an innate, sub-personal representational code shared across species/pre-verbal infants—not English or French.',
        },
        2: {
          trapName: 'Imagistic Storage Trap',
          whyTempting: 'Mental imagery is studied in cognitive science.',
          refutation: 'Unstructured pictures lack discrete syntactic predicate-argument constituency needed for logical systematicity.',
        },
        1: {
          trapName: 'Connectionist Strawman',
          whyTempting: 'Fodor & Pylyshyn critiqued classical connectionism.',
          refutation: 'They acknowledged connectionist networks excel at pattern association; their critique targeted whether unstructured associative nets can explain systematicity without merely implementing classical LOT.',
        },
      },
    },
    {
      id: 'mind-q19',
      number: 19,
      tier: 'Intermediate',
      topic: 'Davidson: Principle of Charity & Anomalism',
      sourceAnchor: 'Donald Davidson, "Mental Events" (1970)',
      stem: 'Why does Donald Davidson maintain in "Mental Events" that there can be no strict deterministic laws linking mental kinds to physical kinds?',
      options: [
        'Because neuroscientists in 1970 lacked fMRI scanners',
        'Because mental concepts (belief, desire) are constitutively governed by holistic norms of rationality and coherence ("constitutive ideal of rationality") that have no echo in closed physical theory',
        'Because mental events exist in a Cartesian non-physical realm outside causality',
        'Because Davidson rejects all causal relations between mind and body',
      ],
      correctIndex: 1,
      correctExplanation:
        'Assigning a belief requires interpreting an agent as largely rational and consistent across a whole web of attitudes; since physical predicates obey non-normative quantitative laws with different individuation principles, the two vocabularies are nomologically disparate (irreducible).',
      distractorAnalysis: {
        0: {
          trapName: 'Technological Deficit Trap',
          whyTempting: 'Brain science has advanced hugely since 1970.',
          refutation: 'Davidson’s argument is a priori and conceptual—resting on the constitutive normative holism of the mental, not temporary instrument limits.',
        },
        2: {
          trapName: 'Substance Dualism Intrusion',
          whyTempting: 'Rejecting psychophysical laws sounds dualist.',
          refutation: 'Davidson is a token physicalist (monist): every mental event IS a physical event.',
        },
        3: {
          trapName: 'Parallelism Trap',
          whyTempting: 'Some views deny mind-body causation.',
          refutation: 'Premise 1 of Davidson’s own argument explicitly affirms mental-physical causal interaction.',
        },
      },
    },
    {
      id: 'mind-q20',
      number: 20,
      tier: 'Intermediate',
      topic: 'Fodor’s Disjunction Problem',
      sourceAnchor: 'Jerry Fodor, Psychosemantics (1987), Ch. 4',
      stem: 'What is the "Disjunction Problem" that threatens crude causal-informational theories of mental content?',
      options: [
        'If a symbol X means whatever reliably causes X to token, then if horses AND misty cows both cause X, X would truthfully mean "horse OR cow"—making false representation (misrepresentation) impossible',
        'Mental states cannot represent logical OR statements',
        'Split-brain patients have disconnected hemispheres',
        'Disjunctive physical kinds prevent special sciences from existing',
      ],
      correctIndex: 0,
      correctExplanation:
        'A viable theory of representation must allow for error (mistaking a cow on a dark night for a horse). Under a naive causal theory where meaning equals the disjunction of all actual reliable causes, a cow triggering "HORSE" merely widens its meaning to horse-or-cow, erasing error.',
      distractorAnalysis: {
        1: {
          trapName: 'Logical Connective Literalism',
          whyTempting: '"Disjunction" is the logical OR operator.',
          refutation: 'The problem is about disjunctive extensions ("horse OR cow") swallowing misrepresentation, not our ability to think logical OR.',
        },
        2: {
          trapName: 'Split-Brain Intrusion',
          whyTempting: 'Neurophilosophy studies hemispheric disconnection.',
          refutation: 'Split-brain cases concern unity of consciousness, not semantic content fixation.',
        },
        3: {
          trapName: 'Special-Sciences Mix-Up',
          whyTempting: 'Fodor wrote famously on disjunctive kinds in "Special Sciences" (1974).',
          refutation: 'That is Kim’s critique of disjunctive kinds; the Disjunction Problem in Psychosemantics concerns misrepresentation.',
        },
      },
    },
    {
      id: 'mind-q21',
      number: 21,
      tier: 'Intermediate',
      topic: 'Millikan’s Teleosemantics',
      sourceAnchor: 'Ruth Garrett Millikan, Language, Thought, and Other Biological Categories (1984)',
      stem: 'How does Ruth Millikan’s teleosemantics solve the problem of misrepresentation (error) using biological Proper Functions?',
      options: [
        'By claiming natural selection only ever produces infallible perceptions',
        'A mental representation’s content is fixed by what it was historically selected to correspond to for consumer systems—so when a frog snaps at a BB pellet, the representation still means "fly" (and misfires) because flies were the historical selective condition',
        'By appealing to an immaterial soul’s conscious intentions',
        'By defining truth as whatever helps an organism survive right now',
      ],
      correctIndex: 1,
      correctExplanation:
        'For Millikan, Proper Function is historical (what past tokens did that led to ancestral reproductive success). Even if a frog’s neural detector fires reliably to BBs in a lab, its Proper Function remains tracking nutritious flies—rendering the BB-triggered state genuinely false/erroneous.',
      distractorAnalysis: {
        0: {
          trapName: 'Optimality Fallacy',
          whyTempting: 'Evolution tunes organisms.',
          refutation: 'Selection produces "good enough" heuristics prone to systematic illusions (e.g. snapping at BBs).',
        },
        2: {
          trapName: 'Anti-Naturalist Intrusion',
          whyTempting: 'Intentionality is often treated as non-natural.',
          refutation: 'Teleosemantics is explicitly a naturalistic, Darwinian reduction of intentionality.',
        },
        3: {
          trapName: 'Crude Pragmatist Collapse',
          whyTempting: 'Selection involves fitness/survival.',
          refutation: 'Millikan’s account is historical-etiological (ancestral selection), and distinguishes representational truth-conditions from current practical utility.',
        },
      },
    },
    {
      id: 'mind-q22',
      number: 22,
      tier: 'Intermediate',
      topic: 'Causal Closure of the Physical',
      sourceAnchor: 'Jaegwon Kim, Mind in a Physical World (1998)',
      stem: 'What does the principle of the "Causal Closure of the Physical" state in contemporary philosophy of mind?',
      options: [
        'Mental events do not exist in the universe',
        'Every physical event that has a cause at time t has a sufficient physical cause at time t (one never needs to leave the physical domain to find a complete cause of a physical effect)',
        'Physics has already discovered all fundamental laws of nature',
        'Physical events can never cause mental experiences',
      ],
      correctIndex: 1,
      correctExplanation:
        'Causal closure asserts that if you trace the causal history of any physical event, you never have to step outside the physical realm to find a sufficient cause—putting severe pressure on interactionist dualism and irreducible mental causation.',
      distractorAnalysis: {
        0: {
          trapName: 'Eliminativist Confusion',
          whyTempting: 'Closure sounds anti-mental.',
          refutation: 'Closure is compatible with mental events existing (either reduced to physical events, identical as tokens, or epiphenomenal).',
        },
        2: {
          trapName: 'Completed-Physics Strawman',
          whyTempting: 'Critics sometimes attack "physics" as incomplete.',
          refutation: 'Causal closure is a structural completeness principle about physical explanation—not the claim that today’s textbooks are finished (cf. Hempel’s Dilemma).',
        },
        3: {
          trapName: 'Epiphenomenalist Reversal',
          whyTempting: 'Epiphenomenalism limits causation.',
          refutation: 'Closure limits non-physical causes of physical effects; it says nothing forbidding physical events from causing mental ones.',
        },
      },
    },
    {
      id: 'mind-q23',
      number: 23,
      tier: 'Intermediate',
      topic: 'David Lewis’s Causal-Role Functionalism',
      sourceAnchor: 'David Lewis, "An Argument for the Identity Theory" (1966) & "Psychophysical and Theoretical Identifications" (1972)',
      stem: 'How does David Lewis’s "analytic functionalism" (using Ramsey sentences) arrive at a surprising reconciliation of functionalism and type physicalism?',
      options: [
        'By rejecting all causal roles in favor of dualism',
        'By arguing Ramsey sentences eliminate the need for physical brains',
        'By proving octopuses cannot feel pain',
        'By defining a mental state (e.g., pain) functionally as "whatever occupies causal role R" (the designator), and identifying pain in humans with the physical neural state that contingently fills role R in humans',
      ],
      correctIndex: 3,
      correctExplanation:
        'Lewis treats "pain" as a non-rigid definite description ("the occupant of causal role R"). Since C-fiber firing occupies role R in humans, Lewis concludes pain-in-humans IS C-fiber firing—showing functional role specification can actually serve an argument FOR identity theory.',
      distractorAnalysis: {
        0: {
          trapName: 'Dualist Misreading',
          whyTempting: 'Functionalists often oppose identity theory.',
          refutation: 'Lewis is a leading Australian materialist defending physicalist identity.',
        },
        2: {
          trapName: 'Species Exclusion Error',
          whyTempting: 'Putnam used octopuses against Smart.',
          refutation: 'Lewis accommodates octopuses by relativizing "pain-in-species-S" to whatever physical state fills role R in species S.',
        },
        1: {
          trapName: 'Instrumentalist Misreading',
          whyTempting: 'Ramsey sentences existentially quantify over theoretical terms.',
          refutation: 'Lewis uses Ramsey-Carnap-Lewis Ramsification realistically to pick out physical brain states filling the theoretical roles.',
        },
      },
    },
    {
      id: 'mind-q24',
      number: 24,
      tier: 'Intermediate',
      topic: 'Dennett’s "Real Patterns"',
      sourceAnchor: 'Daniel Dennett, "Real Patterns" (1991)',
      stem: 'In "Real Patterns," why does Dennett describe his stance toward beliefs and desires as "mild realism" rather than outright eliminativism or Fodorian realism?',
      options: [
        'Because beliefs are literally etched sentences in Mentalese inside neurons',
        'Because beliefs are mere fictions with zero predictive accuracy',
        'Because intentional-stance attributions capture genuine, algorithmically compressible predictive patterns in behavior—objective like centers of gravity, without requiring discrete sentence-boxes in the brain',
        'Because only quantum mechanics contains real patterns',
      ],
      correctIndex: 2,
      correctExplanation:
        'Drawing on algorithmic information theory, Dennett argues a pattern is real if describing a system via that pattern enables significantly better-than-chance compression and prediction than brute bitmaps—making beliefs real patterns without Fodor’s concrete inner symbol-boxes.',
      distractorAnalysis: {
        0: {
          trapName: 'Industrial-Strength Fodorism Trap',
          whyTempting: 'Fodor calls himself an intentional realist.',
          refutation: 'Dennett explicitly rejects Fodor’s "industrial-strength realism" (literal Mentalese sentence tokens in the head).',
        },
        1: {
          trapName: 'Fictionalism / Eliminativism Trap',
          whyTempting: 'Dennett sometimes compares beliefs to "abstracta" like equators.',
          refutation: 'Dennett distinguishes useful fictions from objective, indispensable predictive patterns.',
        },
        3: {
          trapName: 'Microphysical Chauvinism',
          whyTempting: 'Physics is fundamental.',
          refutation: 'Dennett argues macro-level patterns (like Conway’s Game of Life gliders or beliefs) are invisible unless viewed at higher levels.',
        },
      },
    },
    {
      id: 'mind-q25',
      number: 25,
      tier: 'Intermediate',
      topic: 'Other Minds: Analogical vs. Criterion Approaches',
      sourceAnchor: 'Mill (1865); Wittgenstein, Philosophical Investigations §§243–315; Sartre (1943)',
      stem: 'How does the classic "argument from analogy" for other minds proceed, and what is its standard epistemological vulnerability?',
      options: [
        'It deduces other minds logically from Descartes’s ontological proof; vulnerability: circularity',
        'It relies on Putnam’s Twin Earth; vulnerability: chemistry',
        'It observes other people’s qualia directly via microscope; vulnerability: optical blur',
        'It infers from my own observed correlation of inner pain and outward wincing that others’ similar bodies/behaviors have similar inner states; vulnerability: generalizing inductively from a sample size of one (my own case)',
      ],
      correctIndex: 3,
      correctExplanation:
        'J.S. Mill’s argument from analogy reasons inductively from one’s own correlated mind-body pairing to other human bodies—leaving it vulnerable to the criticism that an inductive inference from a single uncheckable case (n=1) is weak, prompting abductive (inference to best explanation) or Wittgensteinian criterial alternatives.',
      distractorAnalysis: {
        0: {
          trapName: 'Theological Mismatch',
          whyTempting: 'Descartes addresses skepticism.',
          refutation: 'Mill’s analogical argument is empirical/inductive, not ontological-theological.',
        },
        2: {
          trapName: 'Direct Observation Fiction',
          whyTempting: 'Neuroimaging shows neural correlates.',
          refutation: 'Neural correlates are physical; one still does not literally observe another’s first-person pain directly.',
        },
        1: {
          trapName: 'Semantic Externalism Mismatch',
          whyTempting: 'Twin Earth addresses mental content.',
          refutation: 'Twin Earth presupposes other speakers already have minds and linguistic communities.',
        },
      },
    },

    // ADVANCED (Q26–Q38)
    {
      id: 'mind-q26',
      number: 26,
      tier: 'Advanced',
      topic: 'Mental Causation: Kim’s Exclusion Dilemma',
      sourceAnchor: 'Jaegwon Kim, Mind in a Physical World (1998), Ch. 2',
      stem: 'In Kim’s Supervenience/Exclusion Argument, why can a non-reductive physicalist NOT escape epiphenomenalism merely by saying "mental state M causes physical state `P*` via M’s physical base P"?',
      options: [
        'Because if P already suffices to cause `P*` by physical closure, M’s apparent causal role either reduces to P’s (collapsing non-reductive physicalism) or duplicates P’s work as illegitimate systematic overdetermination',
        'Because P is incapable of causing `P*`',
        'Because `P*` has no physical properties',
        'Because supervenience forbids physical events from having causes',
      ],
      correctIndex: 0,
      correctExplanation:
        'Kim’s "downward causation" critique shows that even mental-to-mental causation (M causing M*) requires M to cause M*’s physical subvenient base P*—putting M in direct causal competition with its own base P, which already suffices for P*.',
      distractorAnalysis: {
        1: {
          trapName: 'Closure Denial Error',
          whyTempting: 'If P couldn’t cause `P*`, M would be needed.',
          refutation: 'Physical causal closure guarantees P is causally sufficient for `P*`.',
        },
        2: {
          trapName: 'Category Reversal',
          whyTempting: '`M*` is mental.',
          refutation: 'By supervenience, `M*` requires physical realization base `P*`, which is physical.',
        },
        3: {
          trapName: 'Supervenience Misdefinition',
          whyTempting: 'Supervenience involves dependence.',
          refutation: 'Supervenience is synchronically vertical (M on P), placing no ban on horizontal physical causation (`P → P*`).',
        },
      },
    },
    {
      id: 'mind-q27',
      number: 27,
      tier: 'Advanced',
      topic: 'Varieties of Supervenience',
      sourceAnchor: 'Jaegwon Kim, "Concepts of Supervenience" (1984) in Supervenience and Mind',
      stem: 'What is the precise logical difference between "weak supervenience" and "strong supervenience" as formalized by Jaegwon Kim?',
      options: [
        'Weak supervenience applies to humans; strong supervenience applies to computers',
        'Weak supervenience entails type-identity; strong supervenience denies physicalism',
        'Weak supervenience holds only within a single possible world (intraworld covariance), whereas strong supervenience holds across all possible worlds (modal force ensuring any physical duplicate in any world has the same mental properties)',
        'Strong supervenience permits mental differences without physical differences',
      ],
      correctIndex: 2,
      correctExplanation:
        'Weak supervenience (□ ∀x∀y (P-indiscernible in w -> M-indiscernible in w)) does not stop a physically identical twin in another world `w*` from having totally different mental states (or none—zombies!). Strong supervenience binds M-properties to P-bases across possible worlds (□∀x∀F∈M (Fx -> ∃G∈P (Gx ∧ □∀y(Gy -> Fy)))).',
      distractorAnalysis: {
        0: {
          trapName: 'Domain Misattribution',
          whyTempting: 'Multiple realizability mentions computers.',
          refutation: 'Weak vs. strong is a purely modal distinction (intra-world vs. cross-world quantifier scope).',
        },
        1: {
          trapName: 'Strength Reversal',
          whyTempting: '"Strong" sounds like a stronger constraint.',
          refutation: 'It is actually strong (or global) supervenience—not weak supervenience—that physicalists require to rule out zombie worlds.',
        },
        3: {
          trapName: 'Definition Violation',
          whyTempting: 'None; that directly contradicts supervenience.',
          refutation: 'Every form of mental-on-physical supervenience forbids mental differences without physical differences.',
        },
      },
    },
    {
      id: 'mind-q28',
      number: 28,
      tier: 'Advanced',
      topic: 'Global vs. Local Supervenience',
      sourceAnchor: 'Kim (1987); Frank Jackson (1998); Externalism literature',
      stem: 'Why do semantic externalists (following Putnam and Burge) favor "global supervenience" over "local (individualistic) supervenience" for intentional mental content?',
      options: [
        'Because global supervenience allows ghosts outside physical spacetime',
        'Because global supervenience eliminates the environment from philosophy of mind',
        'Because local supervenience holds across possible worlds while global does not',
        'Because Earth-Oscar and Twin-Earth-Oscar are locally/internally physically identical yet differ in "water"-thought content—meaning content supervenes only on the total global distribution of physical and social facts, not on skull-bound neural states alone',
      ],
      correctIndex: 3,
      correctExplanation:
        'Local supervenience claims two internally identical brains must share identical mental properties—which Twin Earth refutes for wide intentional content. Global supervenience claims any two worlds physically identical everywhere (including oceans and linguistic communities) are mentally identical.',
      distractorAnalysis: {
        0: {
          trapName: 'Anti-Physicalist Misreading',
          whyTempting: 'Weakening local to global sounds less materialist.',
          refutation: 'Global supervenience remains strictly physicalist: no mental difference across worlds without SOME physical difference somewhere in the world.',
        },
        2: {
          trapName: 'Cross-World Confusion',
          whyTempting: 'Global vs. local sounds like weak vs. strong.',
          refutation: 'Global vs. local concerns spatial/individual scope (whole world vs. individual organism), orthogonal to intra-world vs. cross-world modal force.',
        },
        1: {
          trapName: 'Internalist Inversion',
          whyTempting: 'Local means inside the head.',
          refutation: 'Global supervenience explicitly incorporates the wider physical and social environment into the supervenience base.',
        },
      },
    },
    {
      id: 'mind-q29',
      number: 29,
      tier: 'Advanced',
      topic: 'Fodor: Asymmetric Dependence',
      sourceAnchor: 'Jerry Fodor, Psychosemantics (1987), Ch. 4 & A Theory of Content (1990)',
      stem: 'How does Fodor’s "Asymmetric Dependence" condition try to separate true content ("HORSE" means horse) from erroneous causes (cows at dusk) without invoking Darwinian evolution?',
      options: [
        'By claiming cows never cause horse-thoughts in any world',
        'By requiring that cow-caused "HORSE" tokens asymmetrically depend on horse-caused "HORSE" tokens: breaking the cow->HORSE link wouldn’t break the horse->HORSE link, whereas breaking horse->HORSE would break cow->HORSE',
        'By redefining horses as biological ancestors of cows',
        'By appealing to conscious introspective certainty',
      ],
      correctIndex: 1,
      correctExplanation:
        'Fodor grounds error synchronically in counterfactual nomic hierarchy: cows only fool you into thinking "horse" because there is already an underlying law linking horses to "HORSE" (and cows resemble horses in bad light), not vice versa.',
      distractorAnalysis: {
        0: {
          trapName: 'Infallibilist Trap',
          whyTempting: 'Solving error seems to block false causes.',
          refutation: 'Cows clearly DO cause mistaken horse-thoughts; the goal is to explain why that tokening is an error rather than part of the concept’s meaning.',
        },
        2: {
          trapName: 'Teleosemantic Conflation',
          whyTempting: 'Millikan uses evolutionary history.',
          refutation: 'Fodor famously rejected Darwinian teleosemantics ("Mother Nature doesn’t care about truth, only fitness") and insisted on purely synchronic nomic relations.',
        },
        3: {
          trapName: 'Cartesian Retreat',
          whyTempting: 'Fodor defends folk psychology.',
          refutation: 'Asymmetric dependence is an externalist, non-introspective naturalistic relation.',
        },
      },
    },
    {
      id: 'mind-q30',
      number: 30,
      tier: 'Advanced',
      topic: 'Fodor’s "Special Sciences" & Token Physicalism',
      sourceAnchor: 'Jerry Fodor, "Special Sciences (Or: The Disunity of Science as a Working Hypothesis)" (1974)',
      stem: 'In "Special Sciences," why does Jerry Fodor invoke Gresham’s Law or monetary exchanges to argue against classical Ernest Nagel-style intertheoretic reduction?',
      options: [
        'Because money violates the conservation of energy',
        'Because physics contains no exceptionless laws',
        'Because Fodor thinks economics is a branch of Cartesian theology',
        'Because economic kinds like "monetary exchange" are wildly disjunctive physically (coins, paper, shells, electronic bits), so reducing economics to physics loses the unifying special-science generalization',
      ],
      correctIndex: 3,
      correctExplanation:
        'Every single monetary transaction is a physical event (token physicalism), yet there is no natural physical kind uniting dollar bills, cowrie shells, and bank ledger pulses—so demanding physical type-bridge-laws would dissolve legitimate scientific generalizations in psychology and economics.',
      distractorAnalysis: {
        0: {
          trapName: 'Emergent Energy Trap',
          whyTempting: 'Anti-reductionists sometimes challenge physics.',
          refutation: 'Fodor accepts token physicalism and physical laws completely—he rejects only type-to-type bridge reductions.',
        },
        2: {
          trapName: 'Anti-Naturalism Caricature',
          whyTempting: 'Disunity of science sounds anti-scientific.',
          refutation: 'Fodor defends the autonomy and scientific legitimacy of special sciences like cognitive psychology.',
        },
        1: {
          trapName: 'Physics Anomalism Trap',
          whyTempting: 'Fodor notes special sciences have ceteris paribus laws.',
          refutation: 'Fodor contrasts ceteris paribus special-science laws with basic physics, which aims at strict universal laws.',
        },
      },
    },
    {
      id: 'mind-q31',
      number: 31,
      tier: 'Advanced',
      topic: 'Mental Causation: Wide Content Dilemma',
      sourceAnchor: 'Fodor, "Methodological Solipsism" (1980) & Psychosemantics (1987); Dretske (1988)',
      stem: 'Why does mental externalism ("meanings aren’t in the head") generate a specific puzzle about the causal efficacy of belief content?',
      options: [
        'Because externalists deny that brains receive sensory inputs',
        'Because two internal brain duplicates (Earth Oscar and Twin Oscar) have identical local neural firings and identical bodily trajectories, making wide external differences ("H2O" vs. "XYZ") look causally idle at the point of muscle movement',
        'Because Twin Earth has stronger gravity than Earth',
        'Because narrow content requires Cartesian souls',
      ],
      correctIndex: 1,
      correctExplanation:
        'If causal powers depend strictly on intrinsic local microphysics inside the skin, then since Oscar and Twin-Oscar move their arms identically when thirsty, wide content differences seem epiphenomenal—prompting Fodor’s early push for "narrow content" and externalists’ response that distal behavior ("drinking water" vs. "drinking twater") is itself causally explained by wide content.',
      distractorAnalysis: {
        0: {
          trapName: 'Anti-Perception Strawman',
          whyTempting: 'Externalists reject internalism.',
          refutation: 'Externalism depends precisely on sensory/causal interaction with the environment.',
        },
        2: {
          trapName: 'Irrelevant Physics Fabrication',
          whyTempting: 'Twin Earth differs chemically.',
          refutation: 'Putnam stipulates Twin Earth is identical to Earth in every respect except H2O vs. XYZ.',
        },
        3: {
          trapName: 'Dualist Misattribution',
          whyTempting: 'Methodological solipsism echoes Descartes.',
          refutation: 'Fodor’s methodological solipsism is purely computational-physicalist (individuating states by local brain syntax/function), not dualist.',
        },
      },
    },
    {
      id: 'mind-q32',
      number: 32,
      tier: 'Advanced',
      topic: 'Kripke’s Modal Argument Against Identity Theory',
      sourceAnchor: 'Saul Kripke, Naming and Necessity (1972/1980), Lecture III',
      stem: 'How does Saul Kripke’s Naming and Necessity disrupt J.J.C. Smart’s claim that "Pain = C-fiber firing" is a contingent identity parallel to "Heat = mean molecular kinetic energy"?',
      options: [
        'Because "pain" and "C-fiber firing" are rigid designators, any true identity between them must be metaphysically necessary; whereas "heat" feels contingent only via a contingent sensory appearance (sensation of heat), for pain there is no gap between pain and its felt appearance',
        'Kripke proves heat does not equal molecular motion',
        'Kripke shows Smart’s theory is a category mistake via ordinary language',
        'Kripke proves brains are made of immaterial ectoplasm',
      ],
      correctIndex: 0,
      correctExplanation:
        'Kripke argues true identities between rigid designators are necessary. We can explain away the apparent contingency of "heat = molecular motion" because we could have experienced the "heat-feeling" caused by something else without it being heat; but anything that feels like pain IS pain, blocking that standard epistemic-illusion escape.',
      distractorAnalysis: {
        1: {
          trapName: 'Scientific Denial Error',
          whyTempting: 'Kripke contrasts pain with heat.',
          refutation: 'Kripke fully accepts that heat = mean molecular kinetic energy (and is necessary, though known a posteriori).',
        },
        2: {
          trapName: 'Rylean Conflation',
          whyTempting: 'Ryle and Kripke both critique reduction.',
          refutation: 'Ryle critiques dualism via category mistakes; Kripke critiques physicalist type-identity via modal semantics of rigid designators.',
        },
        3: {
          trapName: 'Ectoplasm Overreach',
          whyTempting: 'Kripke’s argument favors dualism.',
          refutation: 'Kripke’s argument rejects type physicalism on modal-semantic grounds without defending Cartesian ectoplasm.',
        },
      },
    },
    {
      id: 'mind-q33',
      number: 33,
      tier: 'Advanced',
      topic: 'Davidson: Mental Events & Epiphenomenalism Charge',
      sourceAnchor: 'Kim (1989); McLaughlin (1989); Davidson, "Thinking Causes" (1993)',
      stem: 'Why did Jaegwon Kim and others accuse Davidson’s Anomalous Monism of collapsing into "type epiphenomenalism"?',
      options: [
        'Because Davidson denies that mental events are physical events',
        'Because Davidson rejects the Principle of Charity',
        'Because if an event causes another strictly in virtue of instantiating physical properties falling under strict physical laws, its mental properties play no explanatory or causal-relevance role',
        'Because Davidson claims human actions are uncaused',
      ],
      correctIndex: 2,
      correctExplanation:
        'Critics object that Davidson saves causal interaction only for the concrete event token (via its physical properties), leaving the event’s BEING mental causally irrelevant—turning Anomalous Monism into property/type epiphenomenalism.',
      distractorAnalysis: {
        0: {
          trapName: 'Monism Denial Error',
          whyTempting: 'Dualism also faces epiphenomenalism.',
          refutation: 'Davidson explicitly defends token monism (every mental event is physical).',
        },
        1: {
          trapName: 'Charity Reversal',
          whyTempting: 'Rationality creates the problem.',
          refutation: 'Davidson relies heavily on the Principle of Charity to explain mental anomalism.',
        },
        3: {
          trapName: 'Libertarian Misreading',
          whyTempting: '"Anomalous" sounds free/uncaused.',
          refutation: 'Davidson is a causal compatibilist ("Actions, Reasons, and Causes") who insists reasons ARE causes.',
        },
      },
    },
    {
      id: 'mind-q34',
      number: 34,
      tier: 'Advanced',
      topic: 'Non-Reductive Replies to Exclusion: Subset View',
      sourceAnchor: 'Sydney Shoemaker, Physical Realization (2007); Jessica Wilson (2011)',
      stem: 'How does Sydney Shoemaker’s "subset view of causal powers" attempt to rescue non-reductive mental causation from Kim’s Exclusion Argument?',
      options: [
        'By denying the causal closure of the physical domain',
        'By endorsing Cartesian pineal interaction',
        'By arguing that a realized mental property M’s causal powers are a proper subset of its physical realizer P’s causal powers—so M and P do not compete as two separate causes any more than "crimson" competes with "red"',
        'By proving mental states are epiphenomenal illusions',
      ],
      correctIndex: 2,
      correctExplanation:
        'Just as a pigeon trained to peck at "red" pecks because the triangle is red (and crimson’s powers include red’s powers as a subset), mental property M is realized by P precisely because M’s causal profile is a proper subset of P’s—eliminating causal competition.',
      distractorAnalysis: {
        0: {
          trapName: 'Emergentist Rejection Trap',
          whyTempting: 'Violating closure is one exit from Kim’s argument.',
          refutation: 'Shoemaker explicitly aims to preserve physicalism and physical causal closure.',
        },
        1: {
          trapName: 'Cartesian Regression',
          whyTempting: 'Interactionism saves mental causation.',
          refutation: 'Shoemaker is a non-reductive physicalist, not a Cartesian dualist.',
        },
        3: {
          trapName: 'Surrender Error',
          whyTempting: 'Kim pushes toward epiphenomenalism.',
          refutation: 'The subset view is an anti-epiphenomenalist defense of mental efficacy.',
        },
      },
    },
    {
      id: 'mind-q35',
      number: 35,
      tier: 'Advanced',
      topic: 'Intentionality: Searle’s Derived vs. Intrinsic Intentionality',
      sourceAnchor: 'John Searle, Intentionality (1983) & "Minds, Brains, and Programs" (1980)',
      stem: 'What distinction does John Searle draw between "intrinsic (original) intentionality" and "derived intentionality" (plus "as-if intentionality")?',
      options: [
        'Humans have derived intentionality from dictionaries; books have intrinsic intentionality',
        'Derived intentionality requires biological neurons, whereas intrinsic intentionality is silicon-based',
        'Thermostats possess intrinsic intentionality, whereas human desires are merely "as-if"',
        'Conscious minds possess intrinsic intentionality independently of observers, whereas sentences, road signs, and computer symbols possess derived intentionality only because conscious users interpret them',
      ],
      correctIndex: 3,
      correctExplanation:
        'Searle argues my hunger or belief about rain is intrinsically directed regardless of what anyone else thinks; by contrast, "STOP" on a sign or bits in a computer only mean something derivatively via human minds, and saying "the lawn is thirsty" is merely metaphorical "as-if" intentionality.',
      distractorAnalysis: {
        0: {
          trapName: 'Direction Reversal',
          whyTempting: 'Both terms belong to Searle’s taxonomy.',
          refutation: 'Dictionaries and books are observer-dependent artifacts (derived); conscious minds are intrinsic.',
        },
        2: {
          trapName: 'Dennett Assimilation Error',
          whyTempting: 'Dennett applies the intentional stance to thermostats.',
          refutation: 'Searle sharply attacks Dennett’s intentional stance for blurring the line between intrinsic mind and metaphorical "as-if" attribution.',
        },
        1: {
          trapName: 'Substrate Inversion',
          whyTempting: 'Searle discusses silicon computers.',
          refutation: 'Searle contends digital syntax alone lacks intrinsic intentionality, whereas biological brains generate it.',
        },
      },
    },
    {
      id: 'mind-q36',
      number: 36,
      tier: 'Advanced',
      topic: 'Causal Theory of Action: Davidson’s Wayward Chains',
      sourceAnchor: 'Donald Davidson, "Actions, Reasons, and Causes" (1963) & "Freedom to Act" (1973)',
      stem: 'What problem do "deviant (wayward) causal chains" pose for the causal theory of intentional action?',
      options: [
        'They prove reasons can never cause bodily movements',
        'An agent’s belief and desire can cause the intended outcome in the "wrong" accidental way (e.g., a nervous climber’s desire to drop a partner makes him tremble and accidentally let go), showing mere belief-desire causation is insufficient for intentional action',
        'They demonstrate that physical causation obeys teleological purposes',
        'They show behaviorism succeeds where causalism fails',
      ],
      correctIndex: 1,
      correctExplanation:
        'Davidson’s famous climber wants to lighten his weight by dropping the man below, knows letting go will do so, and becomes so unnerved by that very thought that his grip loosens unintentionally—proving causal theories must specify "causing in the right way."',
      distractorAnalysis: {
        0: {
          trapName: 'Anti-Causalist Overreaction',
          whyTempting: 'Wittgensteinians denied reasons are causes.',
          refutation: 'Davidson himself introduced deviant causal chains while defending the causal theory of action.',
        },
        2: {
          trapName: 'Teleological Intrusion',
          whyTempting: 'Intentional action is goal-directed.',
          refutation: 'Wayward chains show accidental causation without proper agential control, not cosmic teleology.',
        },
        3: {
          trapName: 'Behaviorist Rescue Error',
          whyTempting: 'Inner causes go wrong here.',
          refutation: 'Behaviorism cannot distinguish intentional dropping from accidental slipping any better when outward motion looks identical.',
        },
      },
    },
    {
      id: 'mind-q37',
      number: 37,
      tier: 'Advanced',
      topic: 'Functionalism: Psychofunctionalism vs. Analytic Functionalism',
      sourceAnchor: 'Ned Block, "Troubles with Functionalism" (1978)',
      stem: 'How does Ned Block distinguish "analytic (commonsense/conceptual) functionalism" from empirical "psychofunctionalism"?',
      options: [
        'Analytic functionalism defines mental states via platitudes of everyday folk psychology (Lewis), whereas psychofunctionalism identifies mental states via the empirical laws and sub-personal information-processing roles uncovered by scientific cognitive psychology (Fodor/Putnam)',
        'Analytic functionalism studies chimpanzees; psychofunctionalism studies rocks',
        'Psychofunctionalism rejects multiple realizability',
        'Analytic functionalism is a form of Cartesian substance dualism',
      ],
      correctIndex: 0,
      correctExplanation:
        'Block distinguishes analytic functionalism (whose Ramsey sentence extracts folk-psychological conceptual platitudes) from psychofunctionalism (which lets empirical cognitive science determine the real functional architecture and internal states of mind).',
      distractorAnalysis: {
        1: {
          trapName: 'Irrelevant Domain Split',
          whyTempting: 'None beyond distraction.',
          refutation: 'Both apply to human and animal cognition; they differ on whether folk conceptual analysis or empirical psychology supplies the functional theory.',
        },
        2: {
          trapName: 'Type-Identity Confusion',
          whyTempting: 'Psychofunctionalism uses empirical science.',
          refutation: 'Psychofunctionalism remains functionalist and multiple-realizability friendly, defining roles computationally rather than anatomically.',
        },
        3: {
          trapName: 'Dualist Mislabeling',
          whyTempting: '"Analytic" sounds non-empirical.',
          refutation: 'Analytic functionalists like Lewis and Armstrong are staunch physicalists.',
        },
      },
    },
    {
      id: 'mind-q38',
      number: 38,
      tier: 'Advanced',
      topic: 'Dual-Aspect & Neutral Monism',
      sourceAnchor: 'Bertrand Russell, The Analysis of Mind (1921); Spinoza, Ethics II',
      stem: 'What distinguishes "neutral monism" (associated with William James and Bertrand Russell) from standard reductive physicalism?',
      options: [
        'Neutral monism claims two completely independent substances coexist',
        'Neutral monism holds that ultimate reality consists of fundamental elements that are intrinsically neither mental nor physical, with "mind" and "matter" arising as different structural arrangements or perspectives on those neutral elements',
        'Neutral monism reduces all reality to immaterial Cartesian souls',
        'Neutral monism rejects all scientific inquiry into physics',
      ],
      correctIndex: 1,
      correctExplanation:
        'Neutral monism denies both physicalist reduction (everything is fundamentally physical) and idealism (everything is fundamentally mental), treating both mental and physical categories as organizational constructions out of neutral primitives.',
      distractorAnalysis: {
        0: {
          trapName: 'Substance Dualism Trap',
          whyTempting: 'Dualism contrasts mind and matter.',
          refutation: 'Monism explicitly affirms ONE fundamental ontological kind—neither dual substances nor purely physical/mental.',
        },
        2: {
          trapName: 'Idealist Collapse',
          whyTempting: 'Russell’s neutral elements resemble sense-data.',
          refutation: 'Neutral monism carefully insists the base elements are not inherently subjective mental possessions.',
        },
        3: {
          trapName: 'Anti-Science Caricature',
          whyTempting: 'Russell criticized naive physicalism.',
          refutation: 'Russell’s neutral monism was explicitly motivated by relativity physics and psychology.',
        },
      },
    },

    // EXPERT (Q39–Q50)
    {
      id: 'mind-q39',
      number: 39,
      tier: 'Expert',
      topic: 'Descartes’s Argument Against Property/Modal Replies',
      sourceAnchor: 'Descartes, Fourth Replies (to Arnauld), AT VII 219–229',
      stem: 'When Antoine Arnauld objected that Descartes might be mistaking an incomplete abstraction of mind (ignoring body, as one ignores the Pythagorean property when thinking of a right triangle) for a complete substance capable of independent existence, how did Descartes reply?',
      options: [
        'He admitted his conceivability argument is fallacious and retracted Meditation VI',
        'He claimed triangles are physical bodies rather than mathematical entities',
        'He argued that while a triangle can be conceived without noticing the Pythagorean ratio, one cannot clearly and distinctly deny the ratio while knowing the triangle completely—whereas we possess complete adequate ideas of mind as thinking-without-extension and body as extended-without-thought',
        'He deferred the problem to Leibniz’s pre-established harmony',
      ],
      correctIndex: 2,
      correctExplanation:
        'In the Fourth Replies, Descartes distinguishes inadequate abstraction from "complete things": a property like the Pythagorean theorem cannot be positively excluded from a right triangle without contradiction, whereas extension can be cleanly excluded from thought and thought from extension as two complete substantial natures.',
      distractorAnalysis: {
        0: {
          trapName: 'Fictional Recantation',
          whyTempting: 'Arnauld’s objection is devastatingly sharp.',
          refutation: 'Descartes warmly praised Arnauld’s acuity yet vigorously defended his Real Distinction proof in the Fourth Replies.',
        },
        1: {
          trapName: 'Ontology Dodge Error',
          whyTempting: 'Geometry concerns extension.',
          refutation: 'Descartes uses Arnauld’s own geometric analogy directly to contrast incomplete properties with complete substances.',
        },
        3: {
          trapName: 'Chronological Anachronism',
          whyTempting: 'Both are Rationalists.',
          refutation: 'Leibniz was not yet born in 1641 when Descartes answered Arnauld.',
        },
      },
    },
    {
      id: 'mind-q40',
      number: 40,
      tier: 'Expert',
      topic: 'Interventionism & Proportionate Mental Causation',
      sourceAnchor: 'Stephen Yablo, "Mental Causation" (1992); List & Menzies (2009)',
      stem: 'How does Stephen Yablo’s "proportionality" constraint (later paired with Woodward’s interventionism) argue that a mental cause like "Sophie’s belief/desire" or "redness" can actually OUTPERFORM its microphysical realizer as a cause?',
      options: [
        'Because microphysical events occur outside spacetime',
        'Because a cause should be proportional (neither too specific nor too broad) to its effect: Sophie pecks at crimson because it is red—had the target been scarlet instead of crimson, she still would have pecked, so "red" captures the true difference-making invariant',
        'Because macro-causes violate physical conservation laws when needed',
        'Because Kim’s Exclusion Argument endorses proportionality',
      ],
      correctIndex: 1,
      correctExplanation:
        'Yablo adapts determinable/determinate proportionality: if the pigeon pecks at any red patch, citing "crimson" includes irrelevant specificity (false negative on scarlet); likewise, a mental state captures the invariant counterfactual difference-maker across multiple microphysical realizations, rather than competing with its determinate base.',
      distractorAnalysis: {
        0: {
          trapName: 'Spacetime Absurdity',
          whyTempting: 'None.',
          refutation: 'Microphysical realizers are squarely spatiotemporal.',
        },
        2: {
          trapName: 'Anti-Closure Violation',
          whyTempting: 'Downward causation sounds anti-physicalist.',
          refutation: 'Yablo treats mental properties as determinables of physical determinates—fully respecting physicalism.',
        },
        3: {
          trapName: 'Agreement Misattribution',
          whyTempting: 'Both Kim and Yablo discuss the pigeon/determinable analogy.',
          refutation: 'Kim explicitly critiques Yablo’s determinable/determinate defense in Mind in a Physical World, arguing determinables aren’t genuinely distinct causal powers over determinates.',
        },
      },
    },
    {
      id: 'mind-q41',
      number: 41,
      tier: 'Expert',
      topic: 'Kim’s Drainage Problem',
      sourceAnchor: 'Ned Block, "Do Causal Powers Drain Away?" (2003); Jaegwon Kim (2005)',
      stem: 'What is Ned Block’s "Causal Drainage" objection against Jaegwon Kim’s Causal Exclusion Argument?',
      options: [
        'That if higher-level supervenient properties are always excluded by lower-level realizers, then neural states are excluded by molecular states, molecular by atomic, and—if physics has an infinite descent of levels—all causal power drains away into nothingness',
        'That blood drainage from the brain ends consciousness',
        'That mental causation leaks out into Twin Earth',
        'That functionalism drains energy from physical batteries',
      ],
      correctIndex: 0,
      correctExplanation:
        'Block turns Kim’s exclusion principle recursively downward: if every macro-property is excluded by its micro-supervenience base, then psychology loses to neuroscience, neuroscience to chemistry, chemistry to atomic physics—and if there is no fundamental bottom level ("infinite descent"), causality vanishes altogether, proving exclusion proves too much.',
      distractorAnalysis: {
        1: {
          trapName: 'Literal Medical Distractor',
          whyTempting: '"Drainage" sounds physiological.',
          refutation: 'Block’s metaphor refers strictly to causal power draining down the hierarchy of supervening levels.',
        },
        2: {
          trapName: 'Externalism Mix-Up',
          whyTempting: 'Wide content reaches outside the skull.',
          refutation: 'Causal drainage is a vertical inter-level metaphysics problem, not a horizontal semantic externalism issue.',
        },
        3: {
          trapName: 'Thermodynamic Distractor',
          whyTempting: 'Energy conservation often enters mind-body debates.',
          refutation: 'The drainage problem targets Kim’s exclusionary principle across ontological levels, not thermodynamics.',
        },
      },
    },
    {
      id: 'mind-q42',
      number: 42,
      tier: 'Expert',
      topic: 'Hempel’s Dilemma for Physicalism',
      sourceAnchor: 'Carl Hempel (1969/1980); Tim Crane & D.H. Mellor (1990); Stoljar (2001)',
      stem: 'What is "Hempel’s Dilemma," and why does it challenge the formulation of physicalism in philosophy of mind?',
      options: [
        'If "physical" means what CURRENT physics posits, physicalism is almost certainly false (since current physics is incomplete); if it means what an IDEAL FUTURE physics will posit, the thesis is vacuous/indeterminate unless we restrict future physics from adding mental primitives',
        'Either physics is false today or mathematicians cannot formalize it',
        'Either mental states are identical to atoms or logic is invalid',
        'Either induction fails or deduction fails',
      ],
      correctIndex: 0,
      correctExplanation:
        'Hempel pointed out that defining physicalism via current physics makes it false (incomplete Standard Model/gravity), whereas defining it via a hypothetical completed physics leaves open what future physics might include—potentially even fundamental phenomenal properties (via negative "via negativa" definitions trying to escape the horns).',
      distractorAnalysis: {
        1: {
          trapName: 'Formalization Trap',
          whyTempting: 'Hempel worked in formal philosophy of science.',
          refutation: 'The dilemma turns on current vs. ideal future physics, not mathematical notation.',
        },
        2: {
          trapName: 'Atomistic Strawman',
          whyTempting: 'Physicalists care about fundamental physics.',
          refutation: 'Physicalists recognize fields, spacetime, and quantum states, not merely classical atoms.',
        },
        3: {
          trapName: 'Humean Confusion',
          whyTempting: 'Hempel also formulated the Raven Paradox.',
          refutation: 'Induction vs. deduction is Hume’s problem; Hempel’s Dilemma specifically concerns defining "the physical."',
        },
      },
    },
    {
      id: 'mind-q43',
      number: 43,
      tier: 'Expert',
      topic: 'Fodor’s Narrow Content & Twin Earth',
      sourceAnchor: 'Jerry Fodor, Psychosemantics (1987), Ch. 2',
      stem: 'In Psychosemantics, how did Jerry Fodor initially define "narrow content" as a mathematical function in order to reconcile intentional psychology with Twin Earth externalism?',
      options: [
        'As a conscious sensation with no semantic meaning',
        'As the exact chemical formula of neurotransmitters',
        'As a function mapping external physical/social contexts onto wide truth-conditional contents—allowing Earth-Oscar and Twin-Oscar to share the same narrow function despite differing contexts yielding H2O vs. XYZ',
        'As a linguistic convention agreed upon by Oxford philosophers',
      ],
      correctIndex: 2,
      correctExplanation:
        'To preserve psychological generalization across brain duplicates without denying Twin Earth, Fodor proposed narrow content is not itself truth-evaluable in isolation; rather, it is a shared context-to-wide-content mapping (similar to Kaplan’s character of indexicals like "I" or "here").',
      distractorAnalysis: {
        0: {
          trapName: 'Qualia Conflation',
          whyTempting: 'Both narrow content and qualia stay inside the head.',
          refutation: 'Fodor’s narrow content is a semantic-computational mapping for propositional attitudes, not raw sensory qualia.',
        },
        1: {
          trapName: 'Molecular Reduction Trap',
          whyTempting: 'Neurotransmitters are internal.',
          refutation: 'Fodor is a functionalist/computationalist who rejects identifying mental content with specific neurochemistry.',
        },
        3: {
          trapName: 'Ordinary Language Trap',
          whyTempting: 'Ryle and Austin belonged to Oxford.',
          refutation: 'Fodor models narrow content after Kaplanian indexical semantics in formal philosophy of language, not Oxford ordinary-language convention.',
        },
      },
    },
    {
      id: 'mind-q44',
      number: 44,
      tier: 'Expert',
      topic: 'Putnam’s Critique of His Own Functionalism',
      sourceAnchor: 'Hilary Putnam, Representation and Reality (1988), Ch. 5–6',
      stem: 'Why did Hilary Putnam famously turn against his own earlier Machine Functionalism in Representation and Reality (1988)?',
      options: [
        'Because he converted to Cartesian substance dualism',
        'Because holistic interpretation (rational charity) plus environmental/social externalism mean propositional attitudes cannot be pinned to context-free local computational Turing-table states inside a brain—and too many systems trivially realize arbitrary finite automata',
        'Because he proved computers cannot run algorithms',
        'Because he adopted J.J.C. Smart’s biological C-fiber type identity',
      ],
      correctIndex: 1,
      correctExplanation:
        'In Representation and Reality, Putnam argued (extending Quine/Davidson holism and his own externalism) that meaning and belief are thoroughly holistic and environment-dependent rather than fixed local computational states—and added a theorem showing virtually any open physical system (a wall, a rock) can be mapped onto almost any finite automaton without interpretation constraints.',
      distractorAnalysis: {
        0: {
          trapName: 'Dualist Conversion Myth',
          whyTempting: 'Rejecting computationalism sounds dualist.',
          refutation: 'Putnam moved toward pragmatic realism ("natural realism" / Wittgensteinian pluralism), never Cartesian dualism.',
        },
        2: {
          trapName: 'Computability Error',
          whyTempting: 'Putnam was a mathematician.',
          refutation: 'Putnam’s triviality theorem shows too MANY physical objects implement automata, not that computers cannot run algorithms.',
        },
        3: {
          trapName: 'Type-Identity Regression',
          whyTempting: 'Putnam debated Smart.',
          refutation: 'Putnam never abandoned multiple realizability to return to Smart’s biological type-identity.',
        },
      },
    },
    {
      id: 'mind-q45',
      number: 45,
      tier: 'Expert',
      topic: 'Phenomenal Intentionality Program',
      sourceAnchor: 'Brian Loar (2003); Terence Horgan & John Tienson (2002); Uriah Kriegel (2013)',
      stem: 'What central reversal does the contemporary "Phenomenal Intentionality" research program propose against purely externalist/tracking theories of mental content?',
      options: [
        'That only rocks and thermostats possess original intentionality',
        'That natural selection alone creates consciousness',
        'That intentionality and consciousness are completely unrelated',
        'That a fundamental, intrinsic form of intentionality is grounded directly in phenomenal consciousness itself—meaning a "brain in a vat" experiencing redness or seeming-to-see a sphere still shares genuine phenomenal intentional content with a normal perceiver',
      ],
      correctIndex: 3,
      correctExplanation:
        'Against pure causal-tracking or teleosemantic externalism (which imply an envatted brain without causal history lacks real content), Phenomenal Intentionality theorists argue that what-it-is-like experience inherently presents objects/properties, serving as the bedrock of original intentionality.',
      distractorAnalysis: {
        0: {
          trapName: 'Pan-Intentionalist Caricature',
          whyTempting: 'Externalism stretches to simple detectors.',
          refutation: 'Phenomenal intentionality restricts original intentionality specifically to conscious subjects, excluding unconscious thermostats.',
        },
        2: {
          trapName: 'Separatist Trap',
          whyTempting: 'Mid-20th-century philosophy split qualia from intentionality.',
          refutation: 'The Phenomenal Intentionality movement specifically rejects that split, uniting consciousness and aboutness.',
        },
        1: {
          trapName: 'Teleosemantic Inversion',
          whyTempting: 'Millikan emphasizes natural selection.',
          refutation: 'Phenomenal intentionality opposes making historical selection necessary for intrinsic mental directedness.',
        },
      },
    },
    {
      id: 'mind-q46',
      number: 46,
      tier: 'Expert',
      topic: 'Davidson on Supervenience Compatibility',
      sourceAnchor: 'Davidson, "Mental Events" (1970) & "Thinking Causes" (1993)',
      stem: 'Why does Davidson think Anomalous Monism is compatible with—indeed supports—supervenience of the mental on the physical despite denying strict psychophysical laws?',
      options: [
        'Because Davidson rejects supervenience entirely in "Mental Events"',
        'Because supervenience only requires that indiscernible physical states share mental properties—a dependence relation that does not supply finite, projectible, lawlike bridge-predicates linking specific physical formulas to mental types',
        'Because supervenience is a strict deterministic bridge law',
        'Because Davidson reduces all mental predicates to quantum wavefunctions',
      ],
      correctIndex: 1,
      correctExplanation:
        'Davidson explicitly introduces supervenience in "Mental Events" (p. 214) as compatible with anomalism: mental characteristics cannot vary without physical variation, yet the physical realization base of a rational belief state may be infinitely complex, holistic, and non-projectible as a strict law.',
      distractorAnalysis: {
        0: {
          trapName: 'Historical Error',
          whyTempting: 'Kim later used supervenience against Davidson.',
          refutation: 'Davidson himself famously introduced the modern philosophy-of-mind sense of supervenience in "Mental Events."',
        },
        2: {
          trapName: 'Law-Collapse Trap',
          whyTempting: 'Kim showed strong supervenience can yield bridge conditionals.',
          refutation: 'Weak supervenience (and infinitely disjunctive bases) do not generate finite, epistemically usable, lawlike psychophysical predictions in Davidson’s sense.',
        },
        3: {
          trapName: 'Quantum Reduction Trap',
          whyTempting: 'Monism involves physics.',
          refutation: 'Davidson strictly opposes reducing mental predicates to physics predicates.',
        },
      },
    },
    {
      id: 'mind-q47',
      number: 47,
      tier: 'Expert',
      topic: 'Functionalism & Kim’s Disjunctive Kind Critique',
      sourceAnchor: 'Jaegwon Kim, "Multiple Realization and the Metaphysics of Reduction" (1992)',
      stem: 'How does Jaegwon Kim turn Fodor’s multiple realizability argument upside down in "Multiple Realization and the Metaphysics of Reduction"?',
      options: [
        'By arguing that if pain is realized by wildly heterogeneous physical mechanisms (P1 in humans, P2 in octopuses, P3 in Martians) with different causal profiles, then "pain" is not a unified causal-scientific kind at all—and local reduction (pain-in-humans = P1) succeeds',
        'By claiming octopuses and humans have identical brains',
        'By proving non-reductive physicalism is the only coherent view',
        'By adopting Rylean behaviorism',
      ],
      correctIndex: 0,
      correctExplanation:
        'Kim invokes the "Causal Inheritance Principle": any token of M inherits all its causal powers from its physical realizer Pi. If P1, P2, P3 have radically disparate nomic/causal profiles, M lacks a unified causal essence and fragments into species-specific (structure-specific) physical kinds.',
      distractorAnalysis: {
        1: {
          trapName: 'Empirical Denial Error',
          whyTempting: 'That would directly refute Putnam.',
          refutation: 'Kim accepts Putnam’s multiple realizability premise and argues it leads to fragmentation of higher-level kinds, not anti-reduction.',
        },
        2: {
          trapName: 'Target Inversion',
          whyTempting: 'Kim discusses non-reductive physicalism extensively.',
          refutation: 'Kim argues non-reductive physicalism is unstable and forces a choice between reduction and eliminativism/epiphenomenalism.',
        },
        3: {
          trapName: 'Rylean Misattribution',
          whyTempting: 'Ryle rejected inner kinds.',
          refutation: 'Kim defends local psychoneural type reductions, completely rejecting logical behaviorism.',
        },
      },
    },
    {
      id: 'mind-q48',
      number: 48,
      tier: 'Expert',
      topic: 'Brentano vs. Physicalist Intentionality',
      sourceAnchor: 'Brentano (1874); Dennett (1987); Millikan (1984); Crane (1998)',
      stem: 'Why do contemporary defenders of Brentano’s Thesis (like Tim Crane) argue that "physical" non-mental objects—such as thermostats or un-interpreted photographs—still fail Brentano’s criterion of original intentionality?',
      options: [
        'Because photographs cannot depict living animals',
        'Because causal covariance is impossible in physical circuits',
        'Because Brentano proved cameras are conscious',
        'Because a photograph’s "aboutness" depends on a conscious observer interpreting resemblance, and a thermostat’s causal covariation with temperature fails existence-independence (it cannot misrepresent or point to a non-existent temperature)',
      ],
      correctIndex: 3,
      correctExplanation:
        'Physical causal tracking requires both terms to exist (you cannot physically interact with Pegasus), and photographic similarity is observer-relative; hence purely non-mental physical states lack intrinsic directedness toward non-existent objects or non-observer-dependent intentional aspectual shape.',
      distractorAnalysis: {
        0: {
          trapName: 'Trivial Falsehood',
          whyTempting: 'None.',
          refutation: 'Photographs trivially depict animals via observer interpretation.',
        },
        2: {
          trapName: 'Panpsychist Fabrication',
          whyTempting: 'Cameras "capture" objects.',
          refutation: 'Brentano strictly reserves intentionality for mental phenomena.',
        },
        1: {
          trapName: 'Engineering Denial',
          whyTempting: 'Covariation is hard to turn into truth.',
          refutation: 'Thermostats reliably covary causally with temperature; what they lack is normatively evaluable original representation.',
        },
      },
    },
    {
      id: 'mind-q49',
      number: 49,
      tier: 'Expert',
      topic: 'Burge vs. Davidson on First-Person Authority',
      sourceAnchor: 'Tyler Burge, "Individualism and Self-Knowledge" (1988); Donald Davidson, "Knowing One’s Own Mind" (1987)',
      stem: 'When critics charged that semantic externalism undermines privileged self-knowledge (because Oscar wouldn’t know whether he’s thinking about H2O or XYZ without doing chemistry), how did Burge and Davidson defend self-knowledge?',
      options: [
        'By abandoning externalism and returning to Cartesian solipsism',
        'By arguing self-knowledge relies on empirical MRI brain scans',
        'By claiming human beings never know what they are thinking',
        'By noting that in self-reflective second-order thoughts ("I am thinking that water is wet"), whatever external conditions fix the content of the first-order thought ("water") simultaneously fix the content of the embedded clause in the self-attribution, securing self-knowledge without first investigating the environment',
      ],
      correctIndex: 3,
      correctExplanation:
        'Burge’s "cogito-like" self-verifying judgments ("I judge that water is wet") inherit the exact same external concept-determinants inside the embedded that-clause as the first-order thought itself—meaning you need not rule out Twin Earth to know *what* you are thinking, even if empirical inquiry is needed to know the chemical essence of water.',
      distractorAnalysis: {
        0: {
          trapName: 'Retraction Myth',
          whyTempting: 'The incompatibility objection looks severe.',
          refutation: 'Both Burge and Davidson vigorously maintained both semantic externalism and authoritative first-person self-knowledge.',
        },
        2: {
          trapName: 'Skeptical Surrender',
          whyTempting: 'Boghossian and McKinsey pressed anti-self-knowledge objections.',
          refutation: 'Burge and Davidson explicitly refute that skeptical conclusion.',
        },
        1: {
          trapName: 'Observational Model Trap',
          whyTempting: 'Empiricists treat introspection like inner perception.',
          refutation: 'Both Burge and Davidson reject observational/scan models of basic self-knowledge.',
        },
      },
    },
    {
      id: 'mind-q50',
      number: 50,
      tier: 'Expert',
      topic: 'Ryle’s Intellectualist Legend Regress',
      sourceAnchor: 'Gilbert Ryle, The Concept of Mind (1949), Ch. 2 ("Knowing How and Knowing That")',
      stem: 'What is Gilbert Ryle’s infinite-regress argument against the "intellectualist legend" (the view that every intelligent action requires first silently consulting a theoretical proposition)?',
      options: [
        'Because human short-term memory only holds seven propositions',
        'Because propositions cannot be spoken aloud during chess games',
        'Because selecting and applying an inner theoretical proposition intelligently is itself an action requiring intelligence—which, by the intellectualist’s own rule, would require consulting a prior meta-proposition ad infinitum',
        'Because knowing-that is identical to knowing-how under physicalism',
      ],
      correctIndex: 2,
      correctExplanation:
        'Ryle argues that "considering a regulative proposition" is itself a mental performance that can be done skillfully or foolishly; if intelligent action always presupposed an antecedent act of theorizing, theorizing intelligently would require a prior theorizing act, launching a vicious regress—proving "knowing-how" cannot be reduced to "knowing-that."',
      distractorAnalysis: {
        0: {
          trapName: 'Empirical Memory Trap',
          whyTempting: 'Miller’s 7±2 rule is famous in cognitive psychology.',
          refutation: 'Ryle’s regress is purely logical/conceptual (inspired by Lewis Carroll’s Achilles and the Tortoise), not about working-memory capacity.',
        },
        1: {
          trapName: 'Pragmatic Distractor',
          whyTempting: 'Ryle uses chess and clowning examples.',
          refutation: 'Even silent inner recitation triggers the regress.',
        },
        3: {
          trapName: 'Anti-Intellectualist Inversion',
          whyTempting: 'Stanley and Williamson (2001) later argued knowing-how IS a kind of knowing-that.',
          refutation: 'Ryle’s own argument concludes the exact opposite: knowing-how is conceptually independent of and prior to knowing-that.',
        },
      },
    },
  ],
};

export default philosophyOfMindSuite;
