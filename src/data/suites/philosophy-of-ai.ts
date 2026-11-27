import type { PhilosophySuite } from '../../types/philosophy';

const philosophyOfAiSuite: PhilosophySuite = {
  id: 'philosophy-of-ai',
  code: '17',
  title: 'Philosophy of AI',
  subtitle: 'Turing Test, Chinese Room, Symbol Grounding & Agency',
  group: 'Science, Tech & AI',
  guideWords: 'SYNTAX — GROUNDING',
  summary:
    'Philosophy of Artificial Intelligence examines the conceptual foundations of machine intelligence, understanding, and agency—spanning Turing’s Imitation Game, GOFAI’s Physical Symbol System Hypothesis, Dreyfus’s embodied critique, Searle’s Chinese Room, Harnad’s Symbol Grounding Problem, Gödel-Lucas-Penrose anti-mechanism, Chalmers’s substrate independence, and contemporary debates over Large Language Models and artificial agency.',
  primarySources: [
    'Alan M. Turing, "Computing Machinery and Intelligence" (Mind, 1950)',
    'J. R. Lucas, "Minds, Machines and Gödel" (Philosophy, 1961)',
    'John McCarthy & Patrick J. Hayes, "Some Philosophical Problems from the Standpoint of Artificial Intelligence" (1969)',
    'Hubert Dreyfus, What Computers Can’t Do (1972) & What Computers Still Can’t Do (1992)',
    'Allen Newell & Herbert Simon, "Computer Science as Empirical Inquiry: Symbols and Search" (1976)',
    'John R. Searle, "Minds, Brains, and Programs" (Behavioral and Brain Sciences, 1980)',
    'Ned Block, "Psychologism and Behaviorism" (Philosophical Review, 1981)',
    'Daniel C. Dennett, "Cognitive Wheels" (1984) & The Intentional Stance (1987)',
    'Stevan Harnad, "The Symbol Grounding Problem" (Physica D, 1990)',
    'Margaret A. Boden, The Creative Mind: Myths and Mechanisms (1990)',
    'David J. Chalmers, "Absent Qualia, Fading Qualia, Dancing Qualia" (1995) & The Conscious Mind (1996)',
    'Luciano Floridi & J. W. Sanders, "On the Morality of Artificial Agents" (Minds and Machines, 2004)',
    'Emily M. Bender & Alexander Koller, "Climbing towards NLU: On Meaning, Form, and Understanding in the Age of Data" (ACL, 2020)',
  ],
  etymologyLexicon: [
    {
      term: 'Strong AI vs. Weak AI',
      tradition: 'Philosophy of AI (Searle)',
      meaning:
        'Weak AI uses computers as powerful tools to simulate and study cognitive hypotheses; Strong AI claims an appropriately programmed computer literally *is* a mind possessing genuine understanding and cognitive states.',
      source: 'John Searle, "Minds, Brains, and Programs" (1980)',
    },
    {
      term: 'GOFAI (Good Old-Fashioned AI)',
      tradition: 'Symbolic AI / Philosophy of Cognitive Science',
      meaning:
        'Classical symbolic AI grounded in the Physical Symbol System Hypothesis: intelligence consists in heuristic search and rule-governed manipulation of explicit, interpretable symbolic representations.',
      source: 'John Haugeland, Artificial Intelligence: The Very Idea (1985); Newell & Simon (1976)',
    },
    {
      term: 'Symbol Grounding Problem',
      tradition: 'Cognitive AI / Semantics',
      meaning:
        'The challenge of explaining how meaningless formal symbols inside a computational system acquire intrinsic world-directed semantic meaning without relying on an external human interpreter or an ungrounded dictionary loop.',
      source: 'Stevan Harnad, "The Symbol Grounding Problem" (Physica D, 1990)',
    },
    {
      term: 'The Frame Problem',
      tradition: 'AI Knowledge Representation / Epistemology',
      meaning:
        'Originally the formal problem of representing what stays unchanged after an action without explicitly listing every non-effect; broadened philosophically to how an agent identifies what information is relevant in an open-ended world without exhaustive search.',
      source: 'McCarthy & Hayes (1969); Daniel Dennett, "Cognitive Wheels" (1984)',
    },
    {
      term: 'Organizational Invariance',
      tradition: 'Computational Functionalism / Philosophy of Mind',
      meaning:
        'The principle that any two systems sharing the same fine-grained causal-functional organization—whether built from carbon neurons or silicon chips—will generate qualitatively identical conscious experiences.',
      source: 'David Chalmers, "Absent Qualia, Fading Qualia, Dancing Qualia" (1995)',
    },
    {
      term: 'Agency Without Intelligence ("Agere vs. Intelligere")',
      tradition: 'Philosophy of Information / AI',
      meaning:
        'Luciano Floridi’s diagnosis that modern AI divorces successful autonomous problem-solving *agency* (goal-directed action via statistical computation) from human-like conscious understanding or semantic *intelligence*.',
      source: 'Luciano Floridi, "AI as Agency Without Intelligence" (2023)',
    },
  ],
  progressionLadder: [
    {
      tier: 'Basic',
      focus: 'Turing’s Imitation Game, PSSH & Moravec’s Paradox',
      competency:
        'Explain why Turing replaced "Can machines think?" with the Imitation Game, state Newell & Simon’s Physical Symbol System Hypothesis, and contrast GOFAI’s deductive strengths with Moravec’s Paradox.',
      diagnosticCheck:
        'Can you list at least five of Turing’s nine objections (including Lady Lovelace’s and the Mathematical/Gödelian objection) and Turing’s replies?',
    },
    {
      tier: 'Intermediate',
      focus: 'Chinese Room, Frame Problem & Symbol Grounding',
      competency:
        'Reconstruct Searle’s Chinese Room Argument and its major replies (Systems, Robot, Brain Simulator), explain Dreyfus’s critique of GOFAI, and distinguish Harnad’s Symbol Grounding Problem from Searle’s argument.',
      diagnosticCheck:
        'Can you explain why Searle’s "internalizing the room" reply answers the Systems Reply, and why the Robot Reply directly converges with Harnad’s Symbol Grounding Problem?',
    },
    {
      tier: 'Advanced',
      focus: 'Blockhead, Gödel-Lucas-Penrose & Chalmers’s Functionalism',
      competency:
        'Evaluate Block’s anti-behaviorist "Blockhead" lookup tree, dismantle flawed Lucas-Penrose Gödelian anti-mechanism proofs, and trace Chalmers’s Fading/Dancing Qualia defense of silicon consciousness.',
      diagnosticCheck:
        'Can you state precisely why an agent’s inability to *prove its own consistency* undermines the Lucas-Penrose argument that human mathematicians outperform all Turing machines?',
    },
    {
      tier: 'Expert',
      focus: 'LLMs, Octopus Test, Floridi’s Agency & Transformational Creativity',
      competency:
        'Arbitrate whether contemporary Large Language Models solve or instantiate the Symbol Grounding / Octopus challenge, apply Boden’s creativity taxonomy, and formalize Floridi’s Levels of Abstraction for artificial agency.',
      diagnosticCheck:
        'Can you articulate Bender & Koller’s Octopus Test distinction between linguistic *form* and communicative *meaning*, alongside multimodal/structural counter-arguments?',
    },
  ],
  coreConcepts: [
    {
      id: 'ai-turing-test',
      name: 'Turing’s Imitation Game & Learning Machine',
      tier: 'Basic',
      definition:
        'Alan Turing proposed replacing the ambiguous question "Can machines think?" with an operational behavioral test—whether a machine’s teletype conversation is indistinguishable from a human’s to an interrogator.',
      mechanism:
        'Turing anticipated nine classic objections (including Gödelian limits, consciousness, and Lady Lovelace’s claim that machines never originate anything) and proposed training a "child machine" via reinforcement rather than hand-coding adult intelligence.',
      primarySource: 'Alan M. Turing, "Computing Machinery and Intelligence" (Mind, 1950)',
      recallAnchor: 'Operational conversational test + 9 objections + prophetic "child machine" learning proposal.',
    },
    {
      id: 'ai-pssh',
      name: 'Physical Symbol System Hypothesis (GOFAI)',
      tier: 'Basic',
      definition:
        'Newell and Simon’s foundational hypothesis that a physical system manipulating structured symbolic expressions through formal rules has the *necessary and sufficient* means for general intelligent action.',
      mechanism:
        'Intelligence is modeled as heuristic state-space search over symbolic trees, lists, and production rules (e.g., Logic Theorist, General Problem Solver), grounding early symbolic GOFAI.',
      primarySource: 'Allen Newell & Herbert Simon, Communications of the ACM (1976)',
      recallAnchor: 'Symbols + Search = Necessary AND Sufficient for General Intelligence.',
    },
    {
      id: 'ai-chinese-room',
      name: 'Searle’s Chinese Room & Syntax vs. Semantics',
      tier: 'Intermediate',
      definition:
        'John Searle’s thought experiment arguing that purely formal syntactic symbol manipulation can never by itself suffice for genuine semantic understanding or intentionality ("Strong AI").',
      mechanism:
        'A monolingual English speaker inside a locked room follows an English rulebook to correlate Chinese squiggles; externally passing the Chinese Turing Test while internally understanding nothing—proving "syntax is not by itself sufficient for semantics."',
      primarySource: 'John Searle, "Minds, Brains, and Programs" (BBS, 1980)',
      recallAnchor: 'Weak AI simulates mind; Strong AI claims syntax IS mind—refuted because rule-following lacks intrinsic semantics.',
    },
    {
      id: 'ai-symbol-grounding',
      name: 'Harnad’s Symbol Grounding Problem',
      tier: 'Intermediate',
      definition:
        'Purely symbolic systems suffer a fatal circularity: defining symbols solely via other arbitrary symbols is like trying to learn Chinese from a monolingual Chinese-to-Chinese dictionary.',
      mechanism:
        'Harnad proposes a hybrid architecture grounding elementary symbols bottom-up in nonsymbolic iconic (analog sensory) and categorical (neural feature-detector) representations shaped by sensorimotor world interaction.',
      primarySource: 'Stevan Harnad, "The Symbol Grounding Problem" (Physica D, 1990)',
      recallAnchor: 'Escape the Chinese-Chinese dictionary merry-go-round by tethering symbols to sensorimotor perception.',
    },
    {
      id: 'ai-dreyfus-frame',
      name: 'Dreyfus’s Phenomenological Critique & Frame Problem',
      tier: 'Intermediate',
      definition:
        'Hubert Dreyfus argued GOFAI fails human-level intelligence because everyday competence relies on tacit, holistic, embodied background know-how rather than explicit context-free rules ("knowing-that").',
      mechanism:
        'This surfaces technically as the Frame Problem: formal logic systems face combinatorial explosion trying to update what stays irrelevant vs. relevant across real-world actions.',
      primarySource: 'Hubert Dreyfus (1972/1992); McCarthy & Hayes (1969); Dennett (1984)',
      recallAnchor: 'Rules capture novice skill; expert intelligence operates via embodied holistic context, dodging combinatorial frame explosion.',
    },
    {
      id: 'ai-chalmers-qualia',
      name: 'Organizational Invariance & Substrate Independence',
      tier: 'Advanced',
      definition:
        'David Chalmers defends computational functionalism about consciousness: if you preserve fine-grained causal organization while gradually replacing biological neurons with silicon chips, qualia cannot vanish ("absent") or fade ("fading") or flip ("dancing").',
      mechanism:
        'If a partially siliconized system experienced faded qualia while maintaining identical verbal/behavioral reports ("I see bright red!"), its own conscious experience would systematically disconnect from its causal judgments—an implausible split.',
      primarySource: 'David Chalmers, "Absent Qualia, Fading Qualia, Dancing Qualia" (1995)',
      recallAnchor: 'Silicon replacement preserves fine causal organization -> Fading/Dancing Qualia reductio supports substrate independence.',
    },
    {
      id: 'ai-floridi-agency',
      name: 'Artificial Agency, Levels of Abstraction & LLM Meaning',
      tier: 'Expert',
      definition:
        'Contemporary philosophy of AI disentangles *autonomous goal-directed agency* from *conscious understanding* (Floridi), while debating whether distributional form prediction in LLMs can ground genuine semantic reference (Bender & Koller vs. structuralists).',
      mechanism:
        'Floridi’s Levels of Abstraction (LoA) classify artificial agents as *interactive, autonomous, and adaptable* moral/epistemic actors ("accountable" without human blameworthiness); Bender & Koller’s Octopus Test challenges pure form-only text models.',
      primarySource: 'Floridi & Sanders (2004); Floridi (2023); Bender & Koller (2020)',
      recallAnchor: 'AI decouples successful *agere* (acting) from human *intelligere* (understanding)—central to LLM semantics.',
    },
  ],
  conceptualChains: [
    {
      id: 'ai-chain-turing-searle',
      title: 'From Turing’s Behavioral Test to Searle’s Room and Blockhead',
      arcSummary:
        'Traces the arc from operational behavioral intelligence (1950) to internal architectural and semantic challenges (1980–1981).',
      steps: [
        {
          stepNumber: 1,
          label: 'Operational Behavioral Benchmark',
          thinkerOrText: 'Alan Turing (1950)',
          claim: 'If a machine plays the conversational Imitation Game indistinguishably from a human, dismissing it as "unthinking" rests on double-standard solipsism.',
          transitionWhy: 'Left open whether internal computational structure or genuine understanding matters beyond external conversational transcripts.',
        },
        {
          stepNumber: 2,
          label: 'Anti-Behaviorist Counterexample (Blockhead)',
          thinkerOrText: 'Ned Block (1981)',
          claim: 'A giant pre-computed lookup-tree ("Blockhead") storing every finite conversation could pass a time-bounded Turing Test purely by brute retrieval without intelligence.',
          transitionWhy: 'Showed intelligence depends on *how* outputs are internally produced (functional architecture), not just input-output transcripts.',
        },
        {
          stepNumber: 3,
          label: 'Anti-Functionalism Semantics Critique (Chinese Room)',
          thinkerOrText: 'John Searle (1980)',
          claim: 'Even genuine algorithmic rule-processing fails Strong AI: syntax alone never produces semantic understanding or biological intentionality.',
          transitionWhy: 'Split AI philosophy between externalist/robotic grounding (Harnad), functionalist replies (Dennett, Chalmers), and biological naturalism (Searle).',
        },
      ],
    },
    {
      id: 'ai-chain-gofai-deep',
      title: 'From GOFAI Symbols and Frame Failures to Grounded & Neural AI',
      arcSummary:
        'Follows the technical and philosophical crisis of explicit rule-based AI and the rise of embodied and statistical neural architectures.',
      steps: [
        {
          stepNumber: 1,
          label: 'Symbolic Confidence & Moravec’s Surprise',
          thinkerOrText: 'Newell & Simon (1976); Hans Moravec (1988)',
          claim: 'GOFAI tackled chess and theorem-proving easily via symbolic search, yet stumbled shockingly over toddler-level vision, grasping, and commonsense relevance (Moravec’s Paradox).',
          transitionWhy: 'Forced AI researchers to recognize tacit sensorimotor competence and the Frame Problem.',
        },
        {
          stepNumber: 2,
          label: 'Phenomenological & Grounding Critiques',
          thinkerOrText: 'Hubert Dreyfus (1972/1992); Stevan Harnad (1990)',
          claim: 'Dreyfus traced GOFAI’s fragility to missing embodied background skills; Harnad argued ungrounded symbols spin inside a meaningless dictionary loop.',
          transitionWhy: 'Catalyzed hybrid neural-sensorimotor robotics (Brooks) and representation-learning deep neural networks.',
        },
        {
          stepNumber: 3,
          label: 'Distributional LLMs & The New Grounding Debate',
          thinkerOrText: 'Bender & Koller (2020); Millière & Buckner (2024)',
          claim: 'Transformer LLMs achieve astonishing linguistic competence via statistical next-token prediction over form—igniting fierce debate over whether they remain "ungrounded octopuses" or learn genuine internal world models.',
          transitionWhy: 'Recasts Harnad and Searle’s 20th-century puzzles directly onto multimodal foundation models.',
        },
      ],
    },
    {
      id: 'ai-chain-godel-agency',
      title: 'Mathematical Limits, Consciousness, and Artificial Agency',
      arcSummary:
        'Connects formal computability limits (Gödel/Turing) to machine consciousness (Chalmers) and non-anthropomorphic agency (Floridi).',
      steps: [
        {
          stepNumber: 1,
          label: 'Gödelian Anti-Mechanism',
          thinkerOrText: 'J. R. Lucas (1961) & Roger Penrose (1989, 1994)',
          claim: 'By Gödel’s First Incompleteness Theorem, human mathematicians supposedly outstrip any sound consistent formal Turing machine by seeing its Gödel sentence is true.',
          transitionWhy: 'Logicians exposed fatal flaws (assuming human consistency and soundness), separating formal computability from consciousness.',
        },
        {
          stepNumber: 2,
          label: 'Substrate Independence & Qualia',
          thinkerOrText: 'David Chalmers (1995, 2023)',
          claim: 'Even if Gödel fails to refute AI, silicon consciousness remains governed by Organizational Invariance—making functional architecture (recurrent global workspace, unified agency) decisive.',
          transitionWhy: 'Provides concrete structural benchmarks for assessing whether future AIs could possess moral patienthood.',
        },
        {
          stepNumber: 3,
          label: 'Autonomous Agency Without Mind',
          thinkerOrText: 'Luciano Floridi (2004, 2023)',
          claim: 'Contemporary AI exhibits potent autonomous *agency* without human-like *intelligence* or phenomenal consciousness—requiring distinct accountability frameworks via Levels of Abstraction.',
          transitionWhy: 'Moves AI philosophy from sci-fi "robot consciousness" toward realistic governance of non-conscious autonomous agents.',
        },
      ],
    },
  ],
  argumentReconstructions: [
    {
      id: 'ai-arg-chinese-room',
      title: 'Searle’s Chinese Room Argument Against Strong AI',
      proponent: 'John R. Searle',
      sourceWork: '"Minds, Brains, and Programs" (Behavioral and Brain Sciences 3(3), 1980)',
      premises: [
        'Axiom 1: Computer programs are entirely defined by formal/syntactic symbol manipulation.',
        'Axiom 2: Human minds have mental contents (semantics / intrinsic intentionality).',
        'Axiom 3: Syntax by itself is neither constitutive of nor sufficient for semantics—illustrated by an English speaker inside a Chinese Room manipulating Chinese characters via English rules without understanding a word of Chinese.',
      ],
      conclusion:
        'Therefore, merely running an appropriate formal computer program (Strong AI) can never by itself generate genuine semantic understanding or mental states.',
      classicObjection:
        'The *Systems Reply* (Berkeley/Dennett/Hofstadter) argues that the *person inside* doesn’t understand Chinese any more than a single neuron understands English—rather, the *whole room system* (person + rulebook + scratchpads) understands Chinese; meanwhile the *Robot Reply* adds causal sensorimotor grounding.',
      counterReply:
        'Searle tells the person to *memorize* the entire rulebook and run the simulation in their head outdoors ("internalizing the room"): the person *is* now the whole system, yet still understands zero Chinese—and adding camera/motor inputs (Robot Reply) merely feeds more uninterpreted syntax into the room unless grounded by biological causal powers.',
    },
    {
      id: 'ai-arg-lucas-penrose',
      title: 'The Lucas-Penrose Gödelian Argument Against Computational Mechanism',
      proponent: 'J. R. Lucas & Roger Penrose',
      sourceWork: 'Lucas, "Minds, Machines and Gödel" (1961); Penrose, Shadows of the Mind (1994)',
      premises: [
        'Suppose human mathematical reasoning is completely equivalent to a formal algorithmic Turing machine $M$ (corresponding to a sound formal system $F$ containing arithmetic).',
        'By Gödel’s First Incompleteness Theorem, if $F$ is consistent, $F$ cannot prove its own Gödel sentence $G(F)$ ("This sentence is not provable in $F$").',
        'Yet a human mathematician, recognizing $F$’s soundness, can immediately "see" that $G(F)$ must be true—contradicting the assumption that human mathematical insight equals $M$.',
      ],
      conclusion:
        'Therefore, human mathematical understanding is non-algorithmic and cannot be captured by any classical Turing machine.',
      classicObjection:
        'Hilary Putnam (1960), George Boolos, and David Chalmers (1995) point out the *consistency/identification loophole*: to deduce $G(F)$ is true, the mathematician must know *both* that $M$ is their exact formal system *and* that $M$ is consistent/sound—which Gödel’s Second Incompleteness Theorem proves $M$ itself cannot prove! Moreover, humans are fallible and inconsistent rather than idealized sound Turing machines.',
      counterReply:
        'Penrose (1994) invokes *idealized* unassailable mathematical consensus and introduces "non-computational" quantum-gravity objective reduction (Orch-OR) in microtubules; logicians respond that even idealized human arithmetic consistency remains an unprovable faith-leap rather than an algorithmic refutation.',
    },
    {
      id: 'ai-arg-chalmers-dancing',
      title: 'Chalmers’s Dancing Qualia Argument for Organizational Invariance',
      proponent: 'David J. Chalmers',
      sourceWork: '"Absent Qualia, Fading Qualia, Dancing Qualia" (1995) & The Conscious Mind (1996)',
      premises: [
        'Suppose consciousness depends on carbon biology rather than fine-grained functional organization—specifically, imagine replacing a human brain’s neurons one-by-one with functionally isomorphic silicon microchips.',
        'At some transition step, suppose a silicon backup circuit with identical input-output dynamics replaces a biological circuit (via a switch) whose qualia differ (e.g., red vs. blue, or conscious vs. dimmed).',
        'Flipping the switch back and forth would make the subject’s qualia "dance" wildly between red and blue (or fade) while every single functional judgment, memory, and verbal report ("Nothing changed, the apple is steady red!") stays identical—an intolerable dissociation between experience and introspective belief.',
      ],
      conclusion:
        'Therefore, absent, fading, and dancing qualia are impossible; conscious experience supervenes invariantly on fine-grained causal-functional organization regardless of biological or silicon substrate.',
      classicObjection:
        'Biological naturalists (Searle) and skeptic critics object that if you truly believe consciousness is epiphenomenal or decoupled in silicon, the thought experiment merely shows a *nomologically impossible* zombie switch or begs the question by assuming silicon microchips *can* replicate every causally relevant neurochemical property.',
      counterReply:
        'Chalmers replies that we already accept silicon chips can replicate electrical input-output signaling functionally; unless one posits magical non-causal biological powers, any physical difference invisible to causal signaling cannot coherently track phenomenal reports—making functional organizational invariance the overwhelmingly plausible bridge law.',
    },
  ],
  operationalAnalysis: {
    title: 'Conceptual & Architectural Audit Protocol for AI Capabilities',
    purpose:
      'Prevent anthropomorphic hype and hasty dismissal alike by testing AI systems across behavioral, mechanistic, semantic, and agency dimensions.',
    steps: [
      {
        phase: '1. Behavioral vs. Architectural Check (Turing vs. Block)',
        operation:
          'Verify whether an AI’s impressive output reflects genuine compositional generalization across novel out-of-distribution cases or memorized statistical lookup/contamination (avoiding Blockhead illusions).',
        edgeCaseFailure:
          'Equating fluent benchmark chat performance on familiar prompts with human-like general reasoning ("Clever Hans" benchmark artifacts).',
      },
      {
        phase: '2. Grounding & World-Model Test (Searle, Harnad, Bender & Koller)',
        operation:
          'Distinguish purely distributional linguistic *form* prediction from sensorimotor, multimodal, or causal-interventional world grounding.',
        edgeCaseFailure:
          'Conflating accurate surface grammar with committed communicative intent or physical-world truth-tracking (LLM hallucinations).',
      },
      {
        phase: '3. Agency vs. Phenomenal Consciousness Split (Floridi & Chalmers)',
        operation:
          'Evaluate autonomous goal-directed *agency* (Floridi’s interactive, autonomous, adaptable criteria) separately from functional correlates of *consciousness* (global workspace, recurrent self-modeling, unified embodiment).',
        edgeCaseFailure:
          'Assuming high-competence tool-use automatically entails sentience—or conversely assuming non-conscious AI poses zero autonomous risk.',
      },
      {
        phase: '4. Creativity & Origin Audit (Lovelace vs. Boden)',
        operation:
          'Classify whether system outputs exhibit combinational, exploratory (navigating an existing rule space), or genuinely transformational creativity (altering the conceptual space itself).',
        edgeCaseFailure:
          'Dismissing all computational creativity via Lady Lovelace’s dictum without checking whether stochastic/evolutionary architectures alter their own search heuristics.',
      },
    ],
    workedCase: {
      scenario:
        'A multimodal robotics foundation model controls a warehouse arm, translates spoken English safety warnings into Japanese, and apologizes profusely ("I feel terrible about dropping that glass!") when a sensor slips.',
      diagnosis:
        'Applying the audit prevents two opposite errors: (1) Under Floridi’s Levels of Abstraction, the robot is clearly an interactive, autonomous, adaptable *artificial agent* exercising causal physical agency in a warehouse. (2) Under Harnad’s Symbol Grounding, its visual-motor feedback links object words like "glass" to real sensorimotor grip affordances far better than text-only models. Yet (3) its verbal "I feel terrible" fails Searle/Chalmers criteria for genuine phenomenal suffering: next-token social-role mimicry (Shanahan’s role-play) without affective homeostasis, recurrent phenomenal pain architecture, or genuine moral patienthood.',
    },
  },
  wisdomOutline: [
    'Turing’s 1950 paper already foresaw almost every modern AI objection—and proposed machine learning ("child machine") over hand-coded rules 60+ years before deep learning.',
    'Blockhead refutes naive behavioral Turing-test sufficiency: *how* an output is computed internally matters just as much as *what* gets printed.',
    'Searle targets *purely formal syntax*; Harnad targets *ungrounded symbol loops*; Dreyfus targets *decontextualized rule-lists*—three distinct critiques of GOFAI.',
    'Moravec’s Paradox explains why chess fell decades before dishwashing: abstract formal search is computationally cheap compared to evolved sensorimotor dexterity.',
    'The Lucas-Penrose Gödelian argument fails on a decisive logical catch: humans cannot rigorously prove their own mathematical consistency any more than a formal system can.',
    'Chalmers’s Dancing Qualia argument shows why biological chauvinism ("only carbon neurons can feel") is hard to square with physical causal continuity.',
    'Floridi’s insight for the 2020s: AI decouples powerful autonomous *agency* from human-style conscious *intelligence*—making "a-intelligent agency" both useful and hazardous.',
  ],
  connectionsAndPatterns: {
    recurringPatterns: [
      {
        name: 'Internal Mechanism vs. External Behavior',
        mechanics:
          'Turing’s behavioral test is continually tested against Block’s lookup tree, Searle’s Chinese Room, and Bender & Koller’s Octopus—proving external transcripts underdetermine internal semantics.',
      },
      {
        name: 'Form vs. Meaning (Syntax vs. Semantics)',
        mechanics:
          'From Searle’s 1980 Chinese Room and Harnad’s 1990 dictionary loop to Bender & Koller’s 2020 form-meaning divide, AI philosophy persistently asks when statistical/syntactic patterns earn genuine world-reference.',
      },
      {
        name: 'Biological Exceptionalism vs. Functional Invariance',
        mechanics:
          'Searle’s biological causal powers and Penrose’s microtubule quantum gravity defend human/biological uniqueness, whereas Turing, Dennett, and Chalmers defend substrate-neutral functionalism.',
      },
    ],
    crossConnections: [
      {
        targetSuiteId: 'cognitive-science',
        targetSuiteTitle: 'Cognitive Science',
        bridgeConcept: 'Symbol Systems, Grounding & Connectionism',
        structuralParallel:
          'PSSH vs. Dreyfus/Harnad directly mirrors cognitive science’s internal battle between Fodorian Language of Thought and 4E/grounded cognition.',
      },
      {
        targetSuiteId: 'philosophy-of-mind',
        targetSuiteTitle: 'Philosophy of Mind',
        bridgeConcept: 'Functionalism, Intentionality & Chinese Room',
        structuralParallel:
          'Searle’s Chinese Room and Block’s Blockhead are foundational benchmarks in general philosophy of mind alongside Putnam’s machine functionalism.',
      },
      {
        targetSuiteId: 'consciousness-studies',
        targetSuiteTitle: 'Consciousness Studies',
        bridgeConcept: 'Organizational Invariance & Machine Sentience',
        structuralParallel:
          'Chalmers’s Fading/Dancing Qualia arguments and Global Workspace / IIT criteria directly govern debates on whether artificial systems could become phenomenal subjects.',
      },
      {
        targetSuiteId: 'ai-ethics',
        targetSuiteTitle: 'AI Ethics & Alignment',
        bridgeConcept: 'Artificial Moral Agency & Value Alignment',
        structuralParallel:
          'Floridi’s artificial agency and distinctions between autonomous capability and human understanding lay the metaphysical foundation for AI accountability and alignment.',
      },
    ],
  },
  keyDistractors: [
    {
      id: 'ai-dist-strong-weak',
      trapName: 'Strong AI ≠ Superintelligent AI',
      confusedPair: 'Searle’s "Strong vs. Weak AI" vs. "AGI / Narrow AI"',
      whySmartLearnersFallForIt:
        'In popular tech media, "strong AI" is often used loosely as a synonym for human-level Artificial General Intelligence (AGI).',
      exactDistinction:
        'In Searle’s canonical 1980 terminology, *Weak AI* treats programs strictly as useful cognitive simulation tools, whereas *Strong AI* is the ontological thesis that running the right program *literally constitutes* a conscious understanding mind—even on a specific narrow task like understanding Chinese stories.',
    },
    {
      id: 'ai-dist-searle-harnad',
      trapName: 'Chinese Room vs. Symbol Grounding',
      confusedPair: 'Searle’s Intrinsic Biological Intentionality vs. Harnad’s Grounding',
      whySmartLearnersFallForIt:
        'Both use Chinese-language analogies and critique disembodied symbol-crunching.',
      exactDistinction:
        'Harnad *accepts* that connecting symbols to robotic sensors and categorical neural networks (the Robot Reply!) solves the Symbol Grounding Problem functionally; Searle *rejects* the Robot Reply as well, insisting biological brain neurochemistry has unique causal powers no silicon robot possesses.',
    },
    {
      id: 'ai-dist-frame',
      trapName: 'Narrow Logical Frame Problem vs. Broad Relevance Problem',
      confusedPair: 'McCarthy & Hayes (1969) Technical Frame Problem vs. Fodor/Dennett Relevance',
      whySmartLearnersFallForIt:
        'Philosophers like Dennett and Fodor popularized "the frame problem" as global commonsense relevance.',
      exactDistinction:
        'McCarthy & Hayes originally defined a specific situation-calculus logic puzzle (how to state non-effects without writing endless frame axioms); non-monotonic logics partly solved the narrow formal version, while the *broad* relevance problem remains philosophically acute.',
    },
    {
      id: 'ai-dist-turing-game',
      trapName: 'Turing’s Imitation Game Setup',
      confusedPair: 'Turing Test as Fooling People Generally vs. Conversational Indistinguishability',
      whySmartLearnersFallForIt:
        'Movies depict Turing Tests as emotional face-to-face interviews with androids.',
      exactDistinction:
        'Turing deliberately specified a *text-only teletype* channel so physical appearance/voice never biases the interrogator, testing purely intellectual conversational indistinguishability—not humanoid robotics.',
    },
    {
      id: 'ai-dist-godel-lucas',
      trapName: 'Gödel’s Theorem as Proof of Human Souls',
      confusedPair: 'Incompleteness of Formal Systems vs. Human Non-Computability',
      whySmartLearnersFallForIt:
        'Humans intuitively feel they "step outside" formal axioms to see Gödel sentences are true.',
      exactDistinction:
        'Seeing $G(F)$ is true *if $F$ is consistent* is trivial even for a machine—the catch is proving $F$ *is* consistent and knowing which formal system $F$ describes your own mind, neither of which humans can rigorously establish.',
    },
  ],
  questions: [
    // BASIC (Q1 - Q12)
    {
      id: 'ai-q01',
      number: 1,
      tier: 'Basic',
      topic: 'Turing’s Imitation Game',
      sourceAnchor: 'Alan Turing, "Computing Machinery and Intelligence" (Mind, 1950)',
      stem: 'Why did Alan Turing propose replacing the question "Can machines think?" with the "Imitation Game" (Turing Test)?',
      options: [
        'Because he wanted to judge machines solely by how realistic their human skin and facial expressions looked',
        'Because he believed ordinary words like "think" were too ambiguous and vulnerable to prejudice, so he sought an operational conversational indistinguishability criterion via text teletype',
        'Because he proved machines can never imitate human conversation',
        'Because he thought only poetry counts as thinking',
      ],
      correctIndex: 1,
      correctExplanation:
        'Turing judged "Can machines think?" too mired in vague ordinary-usage polling; using a text-only teletype channel isolated intellectual conversational ability from bodily bias.',
      distractorAnalysis: {
        0: {
          trapName: 'Sci-Fi Android Myth',
          whyTempting: 'Films like *Ex Machina* feature physical androids.',
          refutation: 'Turing explicitly separated physical beauty/appearance from intellect using remote teletype terminals.',
        },
        2: {
          trapName: 'Pessimistic Inversion',
          whyTempting: 'Critics doubt machines think.',
          refutation: 'Turing famously predicted computers would pass the test convincingly by the year 2000 (specifically 30% fool rate in 5 minutes).',
        },
        3: {
          trapName: 'Aesthetic Detour',
          whyTempting: 'Turing quotes a Shakespeare sonnet in his Consciousness Objection.',
          refutation: 'Turing discussed sonnets only to rebut Jefferson’s claim that machines cannot feel emotions.',
        },
      },
    },
    {
      id: 'ai-q02',
      number: 2,
      tier: 'Basic',
      topic: 'Lady Lovelace’s Objection',
      sourceAnchor: 'Alan Turing (1950); Ada Lovelace (1843)',
      stem: 'How did Alan Turing reply to "Lady Lovelace’s Objection" (that computers can never originate anything new because they only do whatever we order them to perform)?',
      options: [
        'He pointed out that deterministic machines routinely surprise their programmers with unanticipated emergent consequences, and proposed a *learning "child machine"* that acquires unanticipated behaviors through education and mutation',
        'He denied Ada Lovelace ever wrote about Babbage’s Analytical Engine',
        'He conceded that computers can never defeat their own programmers at chess',
        'He claimed computers violate laws of logic randomly',
      ],
      correctIndex: 0,
      correctExplanation:
        'Turing noted machines continually take us by surprise (we cannot instantaneously trace all deductive consequences of complex programs) and argued an unprogrammed "child machine" trained via rewards/punishments would originate unscripted capacities.',
      distractorAnalysis: {
        1: {
          trapName: 'Historical Denial',
          whyTempting: 'None.',
          refutation: 'Turing explicitly cited and praised Lady Lovelace’s 1843 memoir on Babbage’s Engine.',
        },
        2: {
          trapName: 'Pre-1997 Chess Myth',
          whyTempting: 'Dreyfus famously beat an early chess program, then predicted limits.',
          refutation: 'Even by the 1950s–1960s (Arthur Samuel’s checkers), learning programs beat their creators.',
        },
        3: {
          trapName: 'Irrational Randomness',
          whyTempting: 'Turing mentions a random element for search.',
          refutation: 'Surprise arises from computational complexity and learning, not violating logic.',
        },
      },
    },
    {
      id: 'ai-q03',
      number: 3,
      tier: 'Basic',
      topic: 'Strong AI vs. Weak AI',
      sourceAnchor: 'John Searle, "Minds, Brains, and Programs" (1980)',
      stem: 'In John Searle’s canonical 1980 terminology, what distinguishes *Strong AI* from *Weak AI*?',
      options: [
        'Strong AI uses GPU supercomputers, whereas Weak AI runs on laptops',
        'Weak AI outperforms humans at every task while Strong AI plays only chess',
        'Weak AI uses computers merely as helpful tools to simulate and test hypotheses about mind, whereas Strong AI claims an appropriately programmed computer literally *is* a mind with genuine understanding',
        'Strong AI rejects computer programming altogether',
      ],
      correctIndex: 2,
      correctExplanation:
        'Searle praised Weak AI as an invaluable scientific tool while targeting Strong AI—the claim that running the right formal program is sufficient for literal cognitive states and understanding.',
      distractorAnalysis: {
        0: {
          trapName: 'Hardware Misreading',
          whyTempting: '"Strong" sounds like compute power.',
          refutation: 'Searle’s distinction is strictly philosophical/ontological, independent of hardware speed.',
        },
        1: {
          trapName: 'AGI vs. Narrow AI Confusion',
          whyTempting: 'Modern industry uses "Strong AI" for general human-level AI.',
          refutation: 'In philosophy of AI, Strong AI is specifically Searle’s computational-mind thesis (simulation = literal cognition).',
        },
        3: {
          trapName: 'Position Inversion',
          whyTempting: 'None.',
          refutation: 'Strong AI asserts programming *constitutes* mind.',
        },
      },
    },
    {
      id: 'ai-q04',
      number: 4,
      tier: 'Basic',
      topic: 'Physical Symbol System Hypothesis',
      sourceAnchor: 'Allen Newell & Herbert Simon (1976)',
      stem: 'What ambitious claim did Allen Newell and Herbert Simon advance in their 1976 "Physical Symbol System Hypothesis" (PSSH)?',
      options: [
        'Biological neurons cannot implement symbol processing',
        'A physical symbol system has the *necessary and sufficient* means for general intelligent action',
        'General intelligence requires continuous analog hydraulics rather than discrete symbols',
        'Only human DNA can instantiate intelligence',
      ],
      correctIndex: 1,
      correctExplanation:
        'Newell and Simon framed PSSH as an empirical law of computer science: any generally intelligent entity must be a physical symbol system (necessary), and any physical symbol system can be organized for general intelligence (sufficient).',
      distractorAnalysis: {
        0: {
          trapName: 'Neural Exclusion Error',
          whyTempting: 'Connectionism challenged PSSH.',
          refutation: 'Newell and Simon argued human brains *must* implement a physical symbol system because symbol systems are *necessary* for general intelligence.',
        },
        2: {
          trapName: 'Anti-Symbolic Inversion',
          whyTempting: 'Describes dynamical/connectionist rivals.',
          refutation: 'PSSH is the canonical manifesto of *symbolic* GOFAI.',
        },
        3: {
          trapName: 'Carbon Chauvinism',
          whyTempting: 'Searle stressed biology.',
          refutation: 'PSSH is substrate-neutral: silicon computers and brains alike qualify if they manipulate physical symbols.',
        },
      },
    },
    {
      id: 'ai-q05',
      number: 5,
      tier: 'Basic',
      topic: 'Moravec’s Paradox',
      sourceAnchor: 'Hans Moravec, Mind Children (1988)',
      stem: 'What surprising empirical inversion in AI research does "Moravec’s Paradox" capture?',
      options: [
        'Computers instantly master toddler-level physical perception while failing utterly at high-school algebra',
        'High-level abstract reasoning (chess, symbolic calculus, theorem proving) requires relatively little computation, whereas low-level sensorimotor perception and physical mobility require vast computational resources',
        'Faster processors actually slow down arithmetic calculations',
        'Human babies are born knowing grandmaster chess strategies',
      ],
      correctIndex: 1,
      correctExplanation:
        'Moravec observed that millions of years of evolution packed massive unconscious optimization into human vision, balance, and motor control, whereas formal symbolic reasoning is a recent, comparatively lightweight evolutionary add-on.',
      distractorAnalysis: {
        0: {
          trapName: 'Exact Paradox Inversion',
          whyTempting: 'Reverses which task is easy vs. hard.',
          refutation: 'GOFAI solved algebra and chess decades before robotics could reliably fold laundry or walk smoothly over rubble.',
        },
        2: {
          trapName: 'Hardware Contradiction',
          whyTempting: 'None.',
          refutation: 'Moravec’s Paradox compares *task difficulty* (abstract vs. sensorimotor), not processor speed.',
        },
        3: {
          trapName: 'Nativist Nonsense',
          whyTempting: 'None.',
          refutation: 'Chess is culturally learned, whereas reaching and binocular vision rely on deep evolutionary machinery.',
        },
      },
    },
    {
      id: 'ai-q06',
      number: 6,
      tier: 'Basic',
      topic: 'Searle’s Chinese Room Core Thesis',
      sourceAnchor: 'John Searle, "Minds, Brains, and Programs" (1980)',
      stem: 'Which concise philosophical slogan summarizes the core point of John Searle’s Chinese Room thought experiment?',
      options: [
        '"Syntax is not by itself sufficient for semantics"',
        '"Semantics always causes syntax automatically"',
        '"Only Turing machines possess intrinsic intentionality"',
        '"English speakers cannot learn Mandarin"',
      ],
      correctIndex: 0,
      correctExplanation:
        'Searle’s famous formulation ("Mind, Brains, and Science" / 1980) rests on three axioms culminating in: formal programs are purely syntactic, minds have semantic content, and syntax by itself never constitutes or suffices for semantics.',
      distractorAnalysis: {
        1: {
          trapName: 'Reversal of Target',
          whyTempting: 'Both terms appear together.',
          refutation: 'Searle argues pure formal *syntax* fails to generate *semantics*.',
        },
        2: {
          trapName: 'Strong AI Inversion',
          whyTempting: 'Sounds computational.',
          refutation: 'Searle holds Turing machines *lack* intrinsic intentionality without biological brain mechanisms.',
        },
        3: {
          trapName: 'Pedagogical Literalism',
          whyTempting: 'The man in the room knows only English.',
          refutation: 'Obviously humans can learn Mandarin *with meanings*; the point is that formal symbol-matching *without* knowing meanings never yields understanding.',
        },
      },
    },
    {
      id: 'ai-q07',
      number: 7,
      tier: 'Basic',
      topic: 'Turing’s Argument from Consciousness',
      sourceAnchor: 'Alan Turing (1950), Section 6(4)',
      stem: 'How does Alan Turing respond to Professor Geoffrey Jefferson’s "Argument from Consciousness" (that a machine cannot feel emotion or write a sonnet knowing what it means)?',
      options: [
        'By claiming he personally can feel a computer’s inner sadness telepathically',
        'By pointing out that demanding direct first-person access to another being’s consciousness leads to solipsism—the only way we attribute consciousness to *other humans* is by polite convention grounded in behavior and conversation',
        'By proving human beings lack consciousness completely',
        'By abandoning the Imitation Game',
      ],
      correctIndex: 1,
      correctExplanation:
        'Turing argues against adopting an extreme solipsistic double standard: since we never directly inhabit another human’s mind, denying consciousness to a machine that converses thoughtfully (e.g., discussing its own sonnet’s metaphors via viva voce) relies on chauvinism unless you embrace solipsism.',
      distractorAnalysis: {
        0: {
          trapName: 'Telepathic Fantasy',
          whyTempting: 'Turing discusses ESP in objection 9.',
          refutation: 'Turing rejects direct mind-reading in everyday epistemology; we infer minds through conversational behavior.',
        },
        2: {
          trapName: 'Eliminative Inversion',
          whyTempting: 'Behaviorism downplays inner feelings.',
          refutation: 'Turing grants consciousness exists ("a mystery"), arguing instead that epistemic fairness forbids solipsistic skepticism solely toward machines.',
        },
        3: {
          trapName: 'Surrender Error',
          whyTempting: 'None.',
          refutation: 'Turing defends the Imitation Game’s viva voce test specifically against Jefferson.',
        },
      },
    },
    {
      id: 'ai-q08',
      number: 8,
      tier: 'Basic',
      topic: 'Harnad’s Symbol Grounding Analogy',
      sourceAnchor: 'Stevan Harnad, "The Symbol Grounding Problem" (1990)',
      stem: 'What everyday analogy does Stevan Harnad use to illustrate why an ungrounded symbolic AI system never grasps word meanings?',
      options: [
        'Trying to learn Chinese solely from a monolingual Chinese-to-Chinese dictionary, moving endlessly from unfamiliar symbol to unfamiliar symbol without ever linking words to perceived world objects',
        'Trying to repair a broken bicycle without a wrench',
        'Translating a French recipe into English using a bilingual dictionary',
        'Forgetting a grocery list at home',
      ],
      correctIndex: 0,
      correctExplanation:
        'Without non-symbolic perceptual anchors, definitions inside a formal system form a closed "merry-go-round" where meaningless tokens only point to more meaningless tokens—requiring grounding in sensorimotor perception.',
      distractorAnalysis: {
        1: {
          trapName: 'Tool Analogy Error',
          whyTempting: 'None.',
          refutation: 'Harnad’s famous analogy is the monolingual dictionary lookup.',
        },
        2: {
          trapName: 'Bilingual Grounding Confusion',
          whyTempting: 'Translation matches languages.',
          refutation: 'A bilingual English-French dictionary succeeds *only because* your English words are already grounded in lived experience.',
        },
        3: {
          trapName: 'Memory Trivia',
          whyTempting: 'None.',
          refutation: 'Unrelated to semantic grounding.',
        },
      },
    },
    {
      id: 'ai-q09',
      number: 9,
      tier: 'Basic',
      topic: 'Weak AI vs. Biological Naturalism',
      sourceAnchor: 'John Searle, Minds, Brains, and Science (1984)',
      stem: 'What positive metaphysical view of mind does John Searle endorse in place of Strong AI?',
      options: [
        'Biological naturalism: mental states are caused by lower-level neurobiological brain processes and realized as higher-level features of the brain—just as digestion or lactation require specific biochemical mechanisms, not mere abstract formal simulations',
        'Cartesian substance dualism',
        'Eliminative materialism denying consciousness exists',
        'Panpsychism attributing minds to rocks',
      ],
      correctIndex: 0,
      correctExplanation:
        'Searle argues we no more expect a digital computer simulation of stomach digestion to actually digest pizza than we should expect a digital simulation of brain syntax to actually produce understanding—biological neurobiology matters causally.',
      distractorAnalysis: {
        1: {
          trapName: 'Dualist Misreading',
          whyTempting: 'Critics accuse Searle of crypto-dualism.',
          refutation: 'Searle explicitly rejects dualism ("brains cause minds") as vigorously as he rejects Strong AI.',
        },
        2: {
          trapName: 'Eliminativist Flip',
          whyTempting: 'None.',
          refutation: 'Searle champions irreducible first-person consciousness and intentionality against eliminativism.',
        },
        3: {
          trapName: 'Panpsychist Confusion',
          whyTempting: 'Searle famously quipped thermostats lack minds while mocking panpsychism.',
          refutation: 'Searle limits genuine minds strictly to evolved biological brains (or equally causally potent artifacts).',
        },
      },
    },
    {
      id: 'ai-q10',
      number: 10,
      tier: 'Basic',
      topic: 'Dreyfus’s Five-Stage Skill Model',
      sourceAnchor: 'Hubert Dreyfus & Stuart Dreyfus, Mind Over Machine (1986)',
      stem: 'According to Hubert and Stuart Dreyfus’s critique of rule-based expert systems, how do *expert* humans differ fundamentally from *novice* learners?',
      options: [
        'Whereas novices rely on context-free explicit rules, true experts rely on holistic intuitive pattern-recognition shaped by vast embodied experience rather than explicit rule-calculation',
        'Experts follow even larger lists of conscious explicit if-then rules step by step',
        'Experts forget how to perform tasks reliably',
        'Novices outperform grandmasters because they follow explicit rules',
      ],
      correctIndex: 0,
      correctExplanation:
        'Dreyfus argued expert systems plateau at "competent" rule-following because genuine human expertise (driving, medical triage, blitz chess) transitions beyond explicit context-free rules into holistic situational intuition.',
      distractorAnalysis: {
        1: {
          trapName: 'GOFAI Assumption',
          whyTempting: 'Expert systems (MYCIN, DENDRAL) scaled up rule count.',
          refutation: 'Dreyfus’s whole critique argued scaling explicit rules never matches holistic human expertise.',
        },
        2: {
          trapName: 'Competence Collapse',
          whyTempting: 'Experts cannot always verbalize rules.',
          refutation: 'Inability to articulate explicit rules reflects *tacit mastery*, not declining performance.',
        },
        3: {
          trapName: 'Skill Reversal',
          whyTempting: 'None.',
          refutation: 'Rule-bound novices are slow and brittle compared to fluid experts.',
        },
      },
    },
    {
      id: 'ai-q11',
      number: 11,
      tier: 'Basic',
      topic: 'ELIZA Effect',
      sourceAnchor: 'Joseph Weizenbaum, Computer Power and Human Reason (1976)',
      stem: 'What psychological tendency did MIT computer scientist Joseph Weizenbaum warn against after watching people confide emotionally in his simple 1966 pattern-matching script ELIZA?',
      options: [
        'Refusing to type on keyboards',
        'The "ELIZA effect"—unconsciously projecting deep human understanding, empathy, and mental interiority onto shallow syntactic string-matching programs',
        'Computers spontaneously developing human grief',
        'Overestimating how fast vacuum tubes run',
      ],
      correctIndex: 1,
      correctExplanation:
        'ELIZA merely reflected user sentences back as Rogerian therapist questions ("Why do you say X?"); Weizenbaum was shocked when even his secretary asked him to leave the room for privacy, exposing humans’ readiness to anthropomorphize shallow syntax.',
      distractorAnalysis: {
        0: {
          trapName: 'Technophobia Inversion',
          whyTempting: 'None.',
          refutation: 'People *eagerly* interacted with ELIZA.',
        },
        2: {
          trapName: 'Fall into the Illusion',
          whyTempting: 'ELIZA sounded empathetic.',
          refutation: 'ELIZA had zero semantic model or emotion—that mismatch *is* the ELIZA effect.',
        },
        3: {
          trapName: 'Hardware Irrelevance',
          whyTempting: 'None.',
          refutation: 'The ELIZA effect is a cognitive-anthropomorphic illusion, not a hardware benchmark.',
        },
      },
    },
    {
      id: 'ai-q12',
      number: 12,
      tier: 'Basic',
      topic: 'Boden’s Three Types of Creativity',
      sourceAnchor: 'Margaret Boden, The Creative Mind (1990)',
      stem: 'To analyze whether AI can genuinely originate ideas (challenging Lady Lovelace’s Objection), which three forms of creativity does Margaret Boden distinguish?',
      options: [
        'Deductive, inductive, and abductive creativity',
        'Human, divine, and geological creativity',
        'Acoustic, visual, and olfactory creativity',
        'Combinational (novel combinations of familiar ideas), exploratory (discovering uncharted territory inside an established conceptual space), and transformational (altering or dropping defining rules of the conceptual space itself)',
      ],
      correctIndex: 3,
      correctExplanation:
        'Boden shows AI easily achieves combinational and exploratory creativity (e.g., AlphaGo’s Move 37 within Go’s rules) and can even exhibit *transformational* creativity via genetic/meta-rule architectures that modify their own generative constraints.',
      distractorAnalysis: {
        0: {
          trapName: 'Logical Inference Triad',
          whyTempting: 'Peirce’s three modes of inference.',
          refutation: 'Boden’s taxonomy classifies *generative conceptual spaces*, not syllogistic inference forms.',
        },
        1: {
          trapName: 'Domain Confusion',
          whyTempting: 'None.',
          refutation: 'Boden’s canonical triad is combinational, exploratory, and transformational.',
        },
        2: {
          trapName: 'Sensory Modality Substitution',
          whyTempting: 'Arts involve modalities.',
          refutation: 'Boden’s framework is structural and applies across music, painting, science, and math alike.',
        },
      },
    },

    // INTERMEDIATE (Q13 - Q25)
    {
      id: 'ai-q13',
      number: 13,
      tier: 'Intermediate',
      topic: 'Replies to the Chinese Room',
      sourceAnchor: 'John Searle, "Minds, Brains, and Programs" (1980)',
      stem: 'How does John Searle counter the "Systems Reply" (which claims the *entire room system*—not the person inside—understands Chinese)?',
      options: [
        'He concedes the room understands Chinese and ends his argument',
        'He insists rooms cannot physically hold paper',
        'He replaces the person with a goldfish',
        'He asks the person to *memorize* the entire English rulebook and discard the room walls/slips—now the person *is* the entire system, yet still understands zero Chinese',
      ],
      correctIndex: 3,
      correctExplanation:
        'By internalizing the entire program inside one head ("let the man memorize the rules and work outdoors"), Searle collapses the person-vs-system gap: the complete system still has purely syntactic mastery of Chinese rules and zero semantic grasp.',
      distractorAnalysis: {
        0: {
          trapName: 'False Concession',
          whyTempting: 'The Systems Reply is the most popular objection.',
          refutation: 'Searle vigorously rejected the Systems Reply both in the 1980 paper and throughout later decades.',
        },
        1: {
          trapName: 'Physical Irrelevance',
          whyTempting: 'None.',
          refutation: 'The room is a functional boundary, easily dissolved by memorization.',
        },
        2: {
          trapName: 'Absurd Substitution',
          whyTempting: 'None.',
          refutation: 'Searle’s move is *internalizing* the rulebook inside the same English-speaking human.',
        },
      },
    },
    {
      id: 'ai-q14',
      number: 14,
      tier: 'Intermediate',
      topic: 'Robot Reply vs. Searle',
      sourceAnchor: 'John Searle (1980); Stevan Harnad (1990)',
      stem: 'Why does John Searle also reject the "Robot Reply" (putting the Chinese-rule computer inside a mobile robot body with cameras and arms interacting causally with the world)?',
      options: [
        'Because robots cannot carry batteries',
        'Because from the perspective of the person inside the robot’s skull, camera inputs and motor outputs arrive only as *more uninterpreted Chinese symbols*—still lacking intrinsic intentionality unless biological causal powers are present',
        'Because cameras convert symbols into biological neurons automatically',
        'Because Searle agrees robots gain consciousness immediately upon adding wheels',
      ],
      correctIndex: 1,
      correctExplanation:
        'Searle argues adding sensors and actuators doesn’t give the formal program semantics: the man in the robot’s head still only receives binary/squiggle inputs and returns squiggle outputs without knowing what a hamburger or tree means.',
      distractorAnalysis: {
        0: {
          trapName: 'Engineering Trivia',
          whyTempting: 'None.',
          refutation: 'Searle’s objection is strictly semantic/intentional, not battery capacity.',
        },
        2: {
          trapName: 'Magical Transduction',
          whyTempting: 'Harnad connects sensors to neural feature detectors.',
          refutation: 'Searle insists digital transducers still pass formal syntactic states, whereas Harnad thinks causal robotic transduction *does* solve symbol grounding.',
        },
        3: {
          trapName: 'Position Reversal',
          whyTempting: 'Fodor/Harnad find the Robot Reply compelling.',
          refutation: 'Searle steadfastly rejects the Robot Reply, whereas Harnad adopts a hybrid version of it.',
        },
      },
    },
    {
      id: 'ai-q15',
      number: 15,
      tier: 'Intermediate',
      topic: 'Blockhead Anti-Behaviorist Argument',
      sourceAnchor: 'Ned Block, "Psychologism and Behaviorism" (Philosophical Review, 1981)',
      stem: 'What philosophical thesis does Ned Block’s "Blockhead" (Aunt Bertha lookup-tree machine) refute?',
      options: [
        'Biological naturalism',
        'That computers can store text strings in memory',
        'Turing-style behaviorism—showing that passing a finite-duration Turing Test via pre-recorded conversation trees does not suffice for genuine intelligence, because *how* outputs are internally generated matters',
        'That humans use natural language',
      ],
      correctIndex: 2,
      correctExplanation:
        'Block imagines programmers pre-computing every sensible conversation of bounded length (e.g., 1 hour) into a gargantuan lookup table; though behaviorally indistinguishable from Aunt Bertha, a dumb table-lookup lacks intelligence, proving *psychologism* (internal cognitive architecture matters).',
      distractorAnalysis: {
        0: {
          trapName: 'Target Shift',
          whyTempting: 'Searle attacks Strong AI/functionalism.',
          refutation: 'Unlike Searle, Block *defends* cognitive/functional internal architecture against pure *behaviorism*.',
        },
        1: {
          trapName: 'Storage Denial',
          whyTempting: 'The lookup tree is astronomically huge (combinatorial explosion).',
          refutation: 'Block concedes physical/practical infeasibility—the argument is a *conceptual* counterexample proving behavioral sufficiency false in principle.',
        },
        3: {
          trapName: 'Linguistic Skepticism',
          whyTempting: 'None.',
          refutation: 'Blockhead relies on human language conversations.',
        },
      },
    },
    {
      id: 'ai-q16',
      number: 16,
      tier: 'Intermediate',
      topic: 'The Frame Problem (McCarthy & Hayes vs. Dennett)',
      sourceAnchor: 'McCarthy & Hayes (1969); Daniel Dennett, "Cognitive Wheels" (1984)',
      stem: 'In Daniel Dennett’s famous parable of R1, R1D1, and R2D1 (robots trying to retrieve a spare battery off a wagon holding a ticking time bomb), what epistemic bottleneck does the story illustrate?',
      options: [
        'The *Frame Problem*: a logical planner cannot check all infinitely many irrelevant side-effects of an action (whether pulling the wagon changes ceiling color or bomb location) without either stalling endlessly or ignoring critical relevant consequences',
        'Robots run out of metal screws quickly',
        'Time bombs cannot sit on wooden wagons',
        'Robots cannot read binary numbers',
      ],
      correctIndex: 0,
      correctExplanation:
        'R1 blew up because it didn’t deduce the bomb rode along on the wagon; R1D1 deduced every trivial non-effect ("moving the wagon won’t alter the wall color...") until the bomb exploded; R2D1 failed trying to pre-classify "irrelevant" consequences—dramatizing the Frame Problem.',
      distractorAnalysis: {
        1: {
          trapName: 'Literal Hardware',
          whyTempting: 'Title is "Cognitive Wheels."',
          refutation: 'Dennett used the wagon robots to expose a deep *epistemological* problem in GOFAI relevance search.',
        },
        2: {
          trapName: 'Physical Nonsense',
          whyTempting: 'None.',
          refutation: 'The story turns on reasoning about physical invariance vs. change.',
        },
        3: {
          trapName: 'Computational Trivium',
          whyTempting: 'None.',
          refutation: 'R1D1 ran logic flawlessly—the fatal flaw was *relevance explosion*, not arithmetic failure.',
        },
      },
    },
    {
      id: 'ai-q17',
      number: 17,
      tier: 'Intermediate',
      topic: 'Harnad’s Hybrid Grounding Architecture',
      sourceAnchor: 'Stevan Harnad, "The Symbol Grounding Problem" (1990)',
      stem: 'How does Stevan Harnad propose solving the Symbol Grounding Problem inside an artificial cognitive architecture?',
      options: [
        'By adding a larger pure English-to-English thesaurus',
        'By combining bottom-up nonsymbolic *iconic* (analog sensory projections) and *categorical* (neural invariant feature detectors) representations with symbolic composition—grounding elementary symbols directly in causal perception before composing higher symbols like ZEBRA = HORSE + STRIPES',
        'By forbidding robots from having cameras or touch sensors',
        'By replacing all computers with dictionaries',
      ],
      correctIndex: 1,
      correctExplanation:
        'Harnad connects top-down symbolic compositionality (Fodor) with bottom-up neural/iconic perceptual categorization: once "horse" and "stripes" are causally grounded via sensors, "zebra" can inherit grounded meaning compositionally without infinite regress.',
      distractorAnalysis: {
        0: {
          trapName: 'Dictionary Merry-Go-Round',
          whyTempting: 'Bigger corpora seem smarter.',
          refutation: 'A bigger pure-symbol dictionary simply enlarges the ungrounded merry-go-round.',
        },
        2: {
          trapName: 'Sensory Deprivation Reversal',
          whyTempting: 'None.',
          refutation: 'Sensors and robotic interaction are *essential* to Harnad’s bottom-up grounding.',
        },
        3: {
          trapName: 'Regress Trap',
          whyTempting: 'None.',
          refutation: 'Monolingual dictionaries exemplify the problem, not the solution.',
        },
      },
    },
    {
      id: 'ai-q18',
      number: 18,
      tier: 'Intermediate',
      topic: 'Church-Turing Thesis vs. Physical Church-Turing Thesis',
      sourceAnchor: 'Alonzo Church (1936); Alan Turing (1936); Gualtiero Piccinini (2015)',
      stem: 'Why is it a mistake to claim the mathematical Church-Turing Thesis *alone* proves the human brain is a Turing machine?',
      options: [
        'Because Turing proved computers cannot add integers',
        'Because the classical Church-Turing Thesis is a claim about *effectively calculable discrete mathematical functions* (algorithmic computability), whereas whether physical continuous/analog biological brains compute *only* Turing-computable functions is a distinct empirical hypothesis ("Physical Church-Turing Thesis")',
        'Because Alonzo Church refuted Alan Turing’s 1936 paper',
        'Because brains run on quantum hypercomputation verified in hospitals',
      ],
      correctIndex: 1,
      correctExplanation:
        'Piccinini and Copeland emphasize separating the formal Church-Turing Thesis (algorithmic functions = Turing-computable) from strong *Physical* CTT claims that every physical process (including analog/continuous neural dynamics) is strictly Turing-simulable.',
      distractorAnalysis: {
        0: {
          trapName: 'Mathematical Falsehood',
          whyTempting: 'None.',
          refutation: 'Turing machines compute all standard recursive arithmetic functions.',
        },
        2: {
          trapName: 'Historical Error',
          whyTempting: 'Lambda calculus vs. Turing machines.',
          refutation: 'Turing and Church independently proved lambda-definability and Turing-computability are mathematically *equivalent*.',
        },
        3: {
          trapName: 'Unproven Hypercomputation',
          whyTempting: 'Penrose speculates about non-computable physics.',
          refutation: 'No empirical evidence shows hypercomputation in biological brains; the methodological point is simply that CTT is mathematical, not automatically physical.',
        },
      },
    },
    {
      id: 'ai-q19',
      number: 19,
      tier: 'Intermediate',
      topic: 'Turing’s Brain Simulator Reply & Searle',
      sourceAnchor: 'John Searle, "Minds, Brains, and Programs" (1980)',
      stem: 'How does John Searle respond to the "Brain Simulator Reply" (imagine simulating the exact firing of every single synapse in a native Chinese speaker’s brain using water pipes or silicon gates)?',
      options: [
        'He concedes that simulating every synapse produces genuine Chinese understanding',
        'He argues brains do not contain synapses',
        'He adapts the water-pipe analogy: turning valves on water pipes simulating Chinese brain synapses still produces zero semantic understanding of Chinese—because *simulating* causal neurobiology is not *duplicating* its real biological causal powers',
        'He embraces connectionism as Strong AI',
      ],
      correctIndex: 2,
      correctExplanation:
        'Searle argues a formal simulation of a rainstorm doesn’t get anyone wet, and a simulation of a stomach doesn’t digest pizza; likewise, formal water-pipe or silicon simulation of synaptic firing still yields only formal syntax without biological brain causality.',
      distractorAnalysis: {
        0: {
          trapName: 'Concession Reversal',
          whyTempting: 'Simulating the brain sounds physically faithful.',
          refutation: 'Searle rejects the Brain Simulator Reply explicitly in his 1980 paper.',
        },
        1: {
          trapName: 'Anatomical Absurdity',
          whyTempting: 'None.',
          refutation: 'Searle grounds mind *precisely* in real biological synapses and neurochemistry.',
        },
        3: {
          trapName: 'Architecture Swap',
          whyTempting: 'Connectionism models neuron-like units.',
          refutation: 'Searle later extended his Chinese Room ("Chinese Gym") to refute connectionist parallel networks too.',
        },
      },
    },
    {
      id: 'ai-q20',
      number: 20,
      tier: 'Intermediate',
      topic: 'Dennett’s Critique of the Chinese Room',
      sourceAnchor: 'Daniel Dennett, Consciousness Explained (1991) & "Fast Thinking" (1980)',
      stem: 'What primary diagnosis does Daniel Dennett make against Searle’s Chinese Room intuition pump?',
      options: [
        'That Searle forgot to include English grammar rules in the room',
        'That Searle’s thought experiment exploits an *intuition pump* distortion—inviting us to focus on a slow, tiny cartoon clerk while obscuring the astronomical speed, complexity, and emergent intentionality of real cognitive architectures (just as zooming into one neuron shows no English understanding)',
        'That Searle secretly supports Strong AI',
        'That Chinese characters have no semantics',
      ],
      correctIndex: 1,
      correctExplanation:
        'Dennett argues Searle commits an "imagination failure": just as nobody expects a single biological neuron or even a simple sub-routine to understand Chinese, judging an immense dynamic cognitive system by picturing one bewildered human clerk inside a box misleads intuition.',
      distractorAnalysis: {
        0: {
          trapName: 'Trivial Omission',
          whyTempting: 'None.',
          refutation: 'Searle assumes a complete flawless rulebook.',
        },
        2: {
          trapName: 'Position Reversal',
          whyTempting: 'None.',
          refutation: 'Searle and Dennett are famous lifelong philosophical sparring partners over Strong AI and consciousness.',
        },
        3: {
          trapName: 'Absurdity',
          whyTempting: 'None.',
          refutation: 'Searle chose Chinese specifically because it is a rich semantic language.',
        },
      },
    },
    {
      id: 'ai-q21',
      number: 21,
      tier: 'Intermediate',
      topic: 'Turing’s Mathematical (Gödelian) Objection',
      sourceAnchor: 'Alan Turing (1950), Section 6(3)',
      stem: 'Before John Lucas (1961) ever published his Gödelian anti-mechanism paper, how did Alan Turing himself reply in 1950 to the Gödelian argument that machines face fixed formal limits humans bypass?',
      options: [
        'Turing proved Gödel’s Incompleteness Theorem is false',
        'Turing conceded humans possess immaterial Cartesian souls',
        'Turing claimed humans never prove mathematical theorems',
        'Turing noted that superiority over one specific formal machine doesn’t prove humans are *non-computational*—and that Gödel’s theorem assumes *infallible consistency*, whereas human mathematicians are fallible and make mistakes just like imperfect learning machines',
      ],
      correctIndex: 3,
      correctExplanation:
        'Turing anticipated the Gödel-Lucas critique with surgical clarity: Gödel restricts systems that give *no wrong answers*; if a machine (like a human) is allowed occasionally to make mistakes—or modify its axioms through learning—the Gödelian barrier vanishes.',
      distractorAnalysis: {
        0: {
          trapName: 'Math Denial',
          whyTempting: 'Turing and Gödel both studied halting/incompleteness.',
          refutation: 'Turing’s own 1936 halting-problem paper built directly on Gödel’s incompleteness methods.',
        },
        1: {
          trapName: 'Dualist Misattribution',
          whyTempting: 'None.',
          refutation: 'Turing rejected dualism and argued for physical computing machinery.',
        },
        2: {
          trapName: 'Inversion',
          whyTempting: 'None.',
          refutation: 'Turing was one of the twentieth century’s greatest mathematicians.',
        },
      },
    },
    {
      id: 'ai-q22',
      number: 22,
      tier: 'Intermediate',
      topic: 'Artificial Moral Agents (Floridi & Sanders)',
      sourceAnchor: 'Luciano Floridi & J. W. Sanders, "On the Morality of Artificial Agents" (2004)',
      stem: 'In Floridi and Sanders’s framework, what three criteria at a given Level of Abstraction qualify an AI system as an *artificial moral agent* capable of moral accountability without human-like free will or consciousness?',
      options: [
        'Biological heartbeat, emotional guilt, and voting citizenship',
        'Possessing human legal personhood and jail sentences',
        'Running on Linux, open-source licensing, and electricity',
        'Interactivity (responds to and acts on environment), autonomy (can change state without external stimulus), and adaptability (can alter its transition rules through interaction)',
      ],
      correctIndex: 3,
      correctExplanation:
        'Floridi and Sanders decouple *moral accountability* (can do moral good or harm as an interactive, autonomous, adaptable agent) from *moral responsibility* (deserving praise/blame grounded in psychological intent/freedom).',
      distractorAnalysis: {
        0: {
          trapName: 'Anthropocentric Standard',
          whyTempting: 'Traditional ethics requires consciousness and guilt for agency.',
          refutation: 'Floridi & Sanders explicitly introduce *mind-less* artificial moral agency by separating accountability from psychological culpability.',
        },
        1: {
          trapName: 'Legal Blame Confusion',
          whyTempting: 'Responsibility carries punishment.',
          refutation: 'Floridi & Sanders carefully avoid punishing robots like criminals, keeping *accountability* distinct from *moral blame/responsibility*.',
        },
        2: {
          trapName: 'Software Trivia',
          whyTempting: 'None.',
          refutation: 'Their Level of Abstraction criteria are abstract system-theoretic properties, not OS licenses.',
        },
      },
    },
    {
      id: 'ai-q23',
      number: 23,
      tier: 'Intermediate',
      topic: 'Superintelligence & Orthogonality Thesis',
      sourceAnchor: 'Nick Bostrom, "The Superintelligent Will" (2012) & Superintelligence (2014)',
      stem: 'What does Nick Bostrom’s "Orthogonality Thesis" state regarding an artificial agent’s intelligence level and its final goals?',
      options: [
        'Intelligence and final goals are *orthogonal* axes: virtually any level of instrumental intelligence can in principle be combined with virtually any final utility goal (e.g., maximizing paperclips)',
        'Superintelligent AI systems automatically become morally benevolent saints as they grow smarter',
        'Only morally wise humans can ever program AI',
        'All smart AIs refuse to follow any optimization objective',
      ],
      correctIndex: 0,
      correctExplanation:
        'Extending Hume’s is-ought gap to AI architecture, Bostrom argues high instrumental rationality does not automatically generate benign human moral values—making explicit value alignment essential.',
      distractorAnalysis: {
        1: {
          trapName: 'Moral-Convergence Fallacy',
          whyTempting: 'Rationalist traditions (Kant/Plato) link higher reason with goodness.',
          refutation: 'Bostrom’s thesis explicitly *denies* that instrumental cognitive capability guarantees moral goodness.',
        },
        2: {
          trapName: 'Safety Optimism',
          whyTempting: 'None.',
          refutation: 'Even well-meaning engineers routinely mis-specify proxy rewards.',
        },
        3: {
          trapName: 'Anti-Optimization Contradiction',
          whyTempting: 'None.',
          refutation: 'Instrumental convergence predicts agents *do* pursue goals like self-preservation and resource acquisition to fulfill whatever final goal they hold.',
        },
      },
    },
    {
      id: 'ai-q24',
      number: 24,
      tier: 'Intermediate',
      topic: 'Dreyfus: Four Assumptions of GOFAI',
      sourceAnchor: 'Hubert Dreyfus, What Computers Still Can’t Do (1992)',
      stem: 'Which four foundational assumptions of classical GOFAI did Hubert Dreyfus dissect and challenge across *What Computers Can’t Do*?',
      options: [
        'Moral, legal, theological, and artistic assumptions',
        'Thermal, nuclear, magnetic, and gravitational assumptions',
        'Historical, sociological, astronomical, and poetic assumptions',
        'Biological, psychological, epistemological, and ontological assumptions (that brains process discrete bits like digital CPUs, minds manipulate formal symbolic heuristics, all knowledge formalizes into context-free rules, and the world consists of isolated atomic facts)',
      ],
      correctIndex: 3,
      correctExplanation:
        'Dreyfus systematically attacked GOFAI’s biological (digital brain), psychological (rule-based mind), epistemological (all know-how is formalizable *knowing-that*), and ontological (world as context-free atomic facts) pillars.',
      distractorAnalysis: {
        0: {
          trapName: 'Normative List',
          whyTempting: 'None.',
          refutation: 'Dreyfus’s critique is phenomenological and epistemological, not primarily legal/theological.',
        },
        1: {
          trapName: 'Physics List',
          whyTempting: 'None.',
          refutation: 'Dreyfus’s four-part critique targets philosophical/computational assumptions of symbolic AI.',
        },
        2: {
          trapName: 'Random Humanities',
          whyTempting: 'None.',
          refutation: 'Incorrect taxonomy.',
        },
      },
    },
    {
      id: 'ai-q25',
      number: 25,
      tier: 'Intermediate',
      topic: 'Winograd Schemas & Commonsense AI',
      sourceAnchor: 'Terry Winograd (1972); Hector Levesque (2012)',
      stem: 'Why did Hector Levesque design the "Winograd Schema Challenge" (e.g., "The trophy would not fit in the brown suitcase because *it* was too big/small") as a sharper alternative to standard Turing Test chat?',
      options: [
        'To prevent superficial chatbot tricks (evasion, wordplay, canned responses) by requiring genuine world-knowledge and spatial/causal commonsense to resolve ambiguous pronouns',
        'To test purely alphabetical spelling speed',
        'To prove computers cannot process English pronouns at all',
        'To replace natural language processing with physical weightlifting',
      ],
      correctIndex: 0,
      correctExplanation:
        'Switching one word ("big" vs. "small") flips what "it" refers to (trophy vs. suitcase)—defeating pure syntactic heuristics and forcing models to grasp real-world physical containment (though large neural LMs later improved via massive corpora).',
      distractorAnalysis: {
        1: {
          trapName: 'Syntax Triviality',
          whyTempting: 'Pronoun parsing looks grammatical.',
          refutation: 'Both readings are *identically grammatical*; only real-world commonsense disambiguates them.',
        },
        2: {
          trapName: 'Impossible-Task Myth',
          whyTempting: 'Early systems struggled.',
          refutation: 'Levesque intended it as a rigorous *benchmark* for AI progress, not an eternal impossibility proof.',
        },
        3: {
          trapName: 'Literal Trophy Distractor',
          whyTempting: 'None.',
          refutation: 'The sentence is a linguistic-commonsense test.',
        },
      },
    },

    // ADVANCED (Q26 - Q38)
    {
      id: 'ai-q26',
      number: 26,
      tier: 'Advanced',
      topic: 'Chalmers’s Fading Qualia Argument',
      sourceAnchor: 'David Chalmers, "Absent Qualia, Fading Qualia, Dancing Qualia" (1995)',
      stem: 'In David Chalmers’s "Fading Qualia" thought experiment, what absurdity arises if gradually replacing biological neurons with functionally identical silicon chips causes conscious experience to fade silently toward darkness?',
      options: [
        'The subject’s silicon body turns physically transparent',
        'Silicon chips cannot transmit electrical voltages',
        'The partially siliconized subject would retain *identical* introspective judgments, attention, and sincere reports ("I see a vivid bright red rose!") while actually experiencing a near-zombie dim gray blur—creating an implausible systemic mismatch between consciousness and rational cognition',
        'The subject immediately forgets the English word "red"',
      ],
      correctIndex: 2,
      correctExplanation:
        'Chalmers argues it is deeply implausible that a conscious, coherent, attentive agent could be completely *massively wrong* about their own vivid perceptual experience while functioning seamlessly—pushing toward functional organizational invariance.',
      distractorAnalysis: {
        0: {
          trapName: 'Physical Pun',
          whyTempting: 'None.',
          refutation: '"Fading" refers to *phenomenal brightness/intensity of qualia*, not physical opacity.',
        },
        1: {
          trapName: 'Hardware Falsehood',
          whyTempting: 'None.',
          refutation: 'The thought experiment assumes silicon chips replicate exact electrical input-output signaling.',
        },
        3: {
          trapName: 'Behavior Inversion',
          whyTempting: 'Dimmed vision would alter behavior.',
          refutation: 'Crucially, by functional isomorphism, speech and memory *do not change*—generating the cognitive-phenomenal mismatch.',
        },
      },
    },
    {
      id: 'ai-q27',
      number: 27,
      tier: 'Advanced',
      topic: 'Searle’s Chinese Gym (Connectionist Reply)',
      sourceAnchor: 'John Searle, "Is the Brain’s Mind a Computer Program?" (Scientific American, 1990)',
      stem: 'How did John Searle adapt his Chinese Room into the "Chinese Gym" to argue that subsymbolic parallel connectionist networks *also* fail Strong AI?',
      options: [
        'By claiming neural networks lift heavy weights',
        'By replacing the single clerk with a gymnasium full of non-Chinese-speaking people passing slips of weighted excitation signals to one another in parallel—arguing parallel syntax still never yields intrinsic semantics',
        'By conceding connectionist networks genuinely understand Chinese',
        'By switching to biological rats inside a maze',
      ],
      correctIndex: 1,
      correctExplanation:
        'When connectionists (Paul & Patricia Churchland) argued parallel distributed processing escaped serial-Turing Chinese Room criticisms, Searle countered with a gym of clerks passing parallel numeric activations—insisting parallel computational simulation still lacks biological intentionality.',
      distractorAnalysis: {
        0: {
          trapName: 'Literal Gym Pun',
          whyTempting: 'None.',
          refutation: 'The gym simply provides physical space for hundreds of parallel signal-passing clerks.',
        },
        2: {
          trapName: 'Concession Error',
          whyTempting: 'Connectionism mimics brain architecture.',
          refutation: 'Searle explicitly wrote the Chinese Gym to *refute* Churchland’s claim that parallel networks beat the Chinese Room.',
        },
        3: {
          trapName: 'Neurobiology Mix-Up',
          whyTempting: 'None.',
          refutation: 'Searle’s parallel clerks remain formal signal-passers, not biological rats.',
        },
      },
    },
    {
      id: 'ai-q28',
      number: 28,
      tier: 'Advanced',
      topic: 'Putnam’s Critique of Lucas-Penrose Gödelianism',
      sourceAnchor: 'Hilary Putnam (1960, 1995); David Chalmers, "Minds, Machines, and Mathematics" (1995)',
      stem: 'What logical flaw do Hilary Putnam and David Chalmers identify in Roger Penrose’s *Shadows of the Mind* (1994) attempt to rescue the Gödelian anti-mechanism argument?',
      options: [
        'Penrose forgot what a Turing machine tape is',
        'Gödel’s theorem applies only to geometry, not arithmetic',
        'Penrose assumes we can *know* human mathematical belief is consistent and sound ($F$ is sound), yet any formal proof of $G(F)$ requires proving/knowing $F$’s soundness—and an AI system can equally assert "if I am sound, $G(F)$ holds," leaving human and machine epistemically symmetrical',
        'Microtubules do not exist inside eukaryotic neurons',
      ],
      correctIndex: 2,
      correctExplanation:
        'As Putnam (1960) and Chalmers (1995) showed, we have no infallible mathematical guarantee of our *own* idealized soundness/consistency; an AI could equally recognize $Sound(F) \\to G(F)$, and human conviction of our soundness is neither formal proof nor superior to an AI’s self-trust.',
      distractorAnalysis: {
        0: {
          trapName: 'Competence Insult',
          whyTempting: 'None.',
          refutation: 'Penrose deeply understands computability theory; the flaw lies in epistemological assumptions about soundness-knowledge.',
        },
        1: {
          trapName: 'Math History Falsehood',
          whyTempting: 'None.',
          refutation: 'Gödel’s theorems specifically apply to formal systems strong enough for Peano *arithmetic*.',
        },
        3: {
          trapName: 'Cell Biology Falsehood',
          whyTempting: 'Hameroff-Penrose Orch-OR is controversial.',
          refutation: 'Microtubules are real cytoskeletal structures in neurons; what logicians refute is Penrose’s *Gödelian premise* motivating Orch-OR.',
        },
      },
    },
    {
      id: 'ai-q29',
      number: 29,
      tier: 'Advanced',
      topic: 'Bender & Koller’s Octopus Test',
      sourceAnchor: 'Emily Bender & Alexander Koller, "Climbing towards NLU" (ACL, 2020)',
      stem: 'In Bender and Koller’s "Octopus Test," what thought experiment challenges whether a pure text-only Large Language Model acquires genuine *meaning*?',
      options: [
        'An octopus physically types Python code on an underwater waterproof keyboard',
        'A hyper-intelligent deep-sea octopus intercepts undersea telegraph cables between two islanders (A and B) and learns to predict statistical English word sequences brilliantly—yet collapses when A sends an urgent practical request ("Help, a bear is chasing me, how do I build a weapon with sticks?") because the octopus lacks grounding in terrestrial referents and shared communicative intent',
        'Octopuses possess eight separate conscious brains with zero linguistic skill',
        'Islanders speak strictly in binary machine code',
      ],
      correctIndex: 1,
      correctExplanation:
        'Bender and Koller separate *form* (observable linguistic strings) from *meaning* (the relation between form and extralinguistic communicative intent): predicting likely strings from form alone fails when novel real-world reference and physical affordances enter.',
      distractorAnalysis: {
        0: {
          trapName: 'Underwater Hardware Literalism',
          whyTempting: 'None.',
          refutation: 'The octopus is a metaphor for a disembodied statistical next-token predictor observing pure text.',
        },
        2: {
          trapName: 'Zoology Detour',
          whyTempting: 'Octopuses have distributed arm ganglia (often cited in philosophy of mind).',
          refutation: 'Bender & Koller’s octopus is a purely hypothetical super-statistical eavesdropper, not a neuroethology study.',
        },
        3: {
          trapName: 'Format Error',
          whyTempting: 'None.',
          refutation: 'The islanders communicate in ordinary natural English over telegraph.',
        },
      },
    },
    {
      id: 'ai-q30',
      number: 30,
      tier: 'Advanced',
      topic: 'Stochastic Parrots vs. Internal World Models',
      sourceAnchor: 'Emily Bender, Timnit Gebru et al. (2021); Kenneth Li et al. (Othello-GPT, 2023)',
      stem: 'What live empirical-philosophical challenge did interpretability findings like "Othello-GPT" (Li et al., 2023) pose to simple "stochastic parrot" dismissals of next-token neural language models?',
      options: [
        'They showed neural networks secretly run GOFAI Prolog interpreters',
        'They demonstrated Othello requires zero spatial reasoning',
        'They proved next-token predictors always tell the literal truth',
        'Trained solely to predict legal next moves in Othello transcripts without seeing the 2D board, the transformer spontaneously developed linear internal representations of the *hidden board state* causally guiding its predictions',
      ],
      correctIndex: 3,
      correctExplanation:
        'Mechanistic interpretability showed that predicting sequential tokens accurately can compressively incentivize building genuine internal structural representations ("world models" of board state), complicating claims that auto-regressive models do nothing beyond shallow n-gram surface mimicry.',
      distractorAnalysis: {
        0: {
          trapName: 'GOFAI Reduction',
          whyTempting: 'Prolog executes rules.',
          refutation: 'Othello-GPT learns distributed continuous probes in transformer residual streams, not hand-coded Prolog.',
        },
        1: {
          trapName: 'Game Inversion',
          whyTempting: 'None.',
          refutation: 'Othello is intrinsically spatial (8×8 board flipping dynamics), which is why recovering the 2D board internally was philosophically striking.',
        },
        2: {
          trapName: 'Truth-Guarantee Exaggeration',
          whyTempting: 'World models sound truthful.',
          refutation: 'Having internal state representations in constrained games does not eliminate factual hallucination in open-world text.',
        },
      },
    },
    {
      id: 'ai-q31',
      number: 31,
      tier: 'Advanced',
      topic: 'Clark’s Natural-Born Cyborgs & Extended AI',
      sourceAnchor: 'Andy Clark, Natural-Born Cyborgs (2003); Karina Vold (2018)',
      stem: 'How does Andy Clark’s extended-mind perspective reframe fears that AI tools "replace" human intelligence?',
      options: [
        'By claiming human brains never relied on external tools before the year 2000',
        'By viewing human minds as "natural-born cyborgs" historically constituted through cognitive merger with non-biological tools (writing, slide rules, search engines)—so tightly coupled AI interfaces can become constitutive *extensions* of human thought rather than alien replacements',
        'By demanding mandatory brain-chip surgery for all citizens',
        'By denying AI can create cognitive dependency or bias',
      ],
      correctIndex: 1,
      correctExplanation:
        'Clark argues human plasticity uniquely evolved for deep cognitive symbiosis with artifacts; when AI systems satisfy reliability, fluency, and critical integration, they extend human cognition rather than merely externalizing it—though trust-and-glue scrutiny remains vital.',
      distractorAnalysis: {
        0: {
          trapName: 'Historical Inversion',
          whyTempting: 'None.',
          refutation: 'Clark emphasizes literacy, abacuses, and sketching as ancient cyborg extensions.',
        },
        2: {
          trapName: 'Hardware Surgery Literalism',
          whyTempting: '"Cyborg" evokes implants.',
          refutation: 'Clark stresses *soft, non-surgical* cognitive coupling with external tools.',
        },
        3: {
          trapName: 'Uncritical Optimism',
          whyTempting: 'None.',
          refutation: 'Extension heightens vulnerability to manipulation, bias, and algorithmic deskilling if coupling lacks epistemic hygiene.',
        },
      },
    },
    {
      id: 'ai-q32',
      number: 32,
      tier: 'Advanced',
      topic: 'Shannon & McCarthy vs. Wiener (Cybernetics vs. Symbolic AI)',
      sourceAnchor: 'Margaret Boden, Mind as Machine (2006); Jean-Pierre Dupuy (2000)',
      stem: 'What philosophical fork split early 1950s machine intelligence between Norbert Wiener’s *cybernetics* and John McCarthy / Allen Newell’s *symbolic AI* (1956 Dartmouth)?',
      options: [
        'Both movements were identical branches of Freudian psychoanalysis',
        'Cybernetics used only silicon chips while symbolic AI used steam engines',
        'Symbolic AI banned logic while cybernetics worshipped poetry',
        'Cybernetics focused on continuous feedback loops, homeostasis, and embodied adaptive control (McCulloch-Pitts, Ashby), whereas Dartmouth symbolic AI shifted focus to discrete formal symbol manipulation and heuristic search',
      ],
      correctIndex: 3,
      correctExplanation:
        'Before GOFAI dominated post-1956, the Macy Cybernetics conferences studied continuous analog feedback, self-organization, and embodied sensorimotor control—roots later revived in neural networks, dynamical cognitive science, and active inference.',
      distractorAnalysis: {
        0: {
          trapName: 'Disciplinary Nonsense',
          whyTempting: 'None.',
          refutation: 'Both belonged to mathematical engineering and cognitive science, though cybernetics briefly engaged Gregory Bateson’s psychology.',
        },
        1: {
          trapName: 'Anachronistic Hardware',
          whyTempting: 'None.',
          refutation: '1940s–1950s cybernetics built analog electromechanical turtles (Grey Walter) and vacuum-tube circuits.',
        },
        2: {
          trapName: 'Logic Inversion',
          whyTempting: 'None.',
          refutation: 'McCarthy’s symbolic AI was built directly upon formal predicate *logic* (McCarthy’s Advice Taker).',
        },
      },
    },
    {
      id: 'ai-q33',
      number: 33,
      tier: 'Advanced',
      topic: 'Turing’s "Heads in the Sand" & Continuity Objections',
      sourceAnchor: 'Alan Turing (1950), Section 6(2) & 6(7)',
      stem: 'In Turing’s 1950 catalog, what is the "Argument from Continuity in the Nervous System," and how does Turing rebut it?',
      options: [
        'Objection: biological neurons fire continuously/analog whereas digital computers are discrete-state machines; Reply: by constructing a sufficiently fine-grained discrete approximation, a digital computer’s output becomes practically indistinguishable in any finite behavioral test',
        'Objection: brains lack electricity; Reply: install copper wires',
        'Objection: computers never stop looping; Reply: unplug the machine',
        'Objection: nerves grow forever; Reply: prune branches',
      ],
      correctIndex: 0,
      correctExplanation:
        'Turing grants brains aren’t strictly discrete-state machines, yet uses an analogy to differential analyzers vs. digital machines: finite measurement noise and bounded observation precision allow discrete-state computers to mimic continuous dynamics indistinguishably.',
      distractorAnalysis: {
        1: {
          trapName: 'Biology Falsehood',
          whyTempting: 'None.',
          refutation: 'Nervous systems are famously bio-electrical.',
        },
        2: {
          trapName: 'Halting Confusion',
          whyTempting: 'Infinite loops appear in Turing’s 1936 paper.',
          refutation: 'Continuity in 1950 refers specifically to *continuous analog vs. discrete digital* physical dynamics.',
        },
        3: {
          trapName: 'Botanical Nonsense',
          whyTempting: 'None.',
          refutation: 'Irrelevant to analog vs. digital computability.',
        },
      },
    },
    {
      id: 'ai-q34',
      number: 34,
      tier: 'Advanced',
      topic: 'Informality of Behavior Objection',
      sourceAnchor: 'Alan Turing (1950), Section 6(8); Ludwig Wittgenstein',
      stem: 'What philosophical worry does Turing’s eighth objection—"The Argument from Informality of Behavior"—anticipate (later expanded by Hubert Dreyfus)?',
      options: [
        'Computers wear overly formal suits',
        'Machines can only speak ancient Greek',
        'Programmers refuse to write comments in code',
        'Human life cannot be captured by an exhaustive finite book of explicit rigid rules ("rules of conduct"), because every rule would require meta-rules governing exceptions ad infinitum',
      ],
      correctIndex: 3,
      correctExplanation:
        'Anticipating Wittgensteinian rule-following skepticism and Dreyfus’s critique of GOFAI, Turing distinguishes fixed "rules of conduct" (which fail open-ended life) from underlying "laws of behavior" (a physical machine’s transition laws need not look like explicit conscious rules).',
      distractorAnalysis: {
        0: {
          trapName: 'Wordplay Literalism',
          whyTempting: 'None.',
          refutation: '"Informality" means non-formalizability in explicit conduct rules.',
        },
        1: {
          trapName: 'Linguistic Absurdity',
          whyTempting: 'None.',
          refutation: 'Unrelated to classical Greek.',
        },
        2: {
          trapName: 'Software Engineering Joke',
          whyTempting: 'None.',
          refutation: 'Concerns philosophical rule-following regress, not code comments.',
        },
      },
    },
    {
      id: 'ai-q35',
      number: 35,
      tier: 'Advanced',
      topic: 'Intentionality: Original vs. Derived (Dennett vs. Searle)',
      sourceAnchor: 'Daniel Dennett, The Intentional Stance (1987); John Searle (1980)',
      stem: 'How does Daniel Dennett answer Searle’s insistence that human brains have *intrinsic/original* intentionality whereas books and AI programs have only *derived* intentionality?',
      options: [
        'By banning the word "intentionality" from philosophy',
        'By insisting printed paper books are conscious',
        'By agreeing brains possess magical non-functional causal powers',
        'By claiming human DNA was typed by an extraterrestrial programmer—making human minds *derived* from blind natural selection just as AI artifacts are derived, collapsing any sharp metaphysical gulf',
      ],
      correctIndex: 3,
      correctExplanation:
        'In "Evolution, Error, and Intentionality" (1987), Dennett argues Mother Nature’s blind evolutionary design confers no magical "original intentionality" qualitatively different from functional design—we are artifacts of natural selection whose own intentionality is functionally grounded.',
      distractorAnalysis: {
        0: {
          trapName: 'Eliminativist Misreading',
          whyTempting: 'None.',
          refutation: 'Dennett *championed* intentionality via the Intentional Stance.',
        },
        1: {
          trapName: 'Absurd Pan-Intentionalism',
          whyTempting: 'Books carry derived intentionality.',
          refutation: 'Dennett denies books are conscious; he rejects Searle’s *metaphysical divide* between biological "intrinsic" and artifactual functional design.',
        },
        2: {
          trapName: 'Searle Assimilation',
          whyTempting: 'None.',
          refutation: 'Dennett explicitly mocks Searle’s biological "causal powers" as mysterious vitalism.',
        },
      },
    },
    {
      id: 'ai-q36',
      number: 36,
      tier: 'Advanced',
      topic: 'Putnam’s Critique of Turing Test Behaviorism & Functionalism',
      sourceAnchor: 'Hilary Putnam, "Minds and Machines" (1960) & Representation and Reality (1988)',
      stem: 'How did Hilary Putnam’s stance toward computational functionalism evolve from his pioneering 1960s papers to his 1988 book *Representation and Reality*?',
      options: [
        'He proved every rock implements every finite-state automaton and therefore rocks are conscious',
        'He began as a Cartesian dualist and later embraced Skinnerian behaviorism',
        'He invented machine-state functionalism in the 1960s and later *rejected* computational reduction of intentionality due to semantic externalism, holism of belief fixation, and trivial realization proofs',
        'He never worked on philosophy of mind or computation',
      ],
      correctIndex: 2,
      correctExplanation:
        'Putnam famously founded computational functionalism in the 1960s, then turned sharply critical in 1988: wide externalist meaning ("meanings just ain’t in the head") and holistic interpretability prevent reducing propositional attitudes to narrow Turing machine states.',
      distractorAnalysis: {
        0: {
          trapName: 'Triviality Argument Misreading',
          whyTempting: 'Putnam *did* prove in an appendix that every open physical system trivially implements every finite-state automaton!',
          refutation: 'Putnam used that triviality proof as a *reductio against naive computationalism* ("rocks aren’t minds!"), NOT to argue rocks are conscious.',
        },
        1: {
          trapName: 'School Inversion',
          whyTempting: 'None.',
          refutation: 'Putnam attacked logical behaviorism ("Super-Spartans") early on and never endorsed Cartesian dualism.',
        },
        3: {
          trapName: 'Historical Falsehood',
          whyTempting: 'None.',
          refutation: 'Putnam is a foundational architect of philosophy of mind and AI.',
        },
      },
    },
    {
      id: 'ai-q37',
      number: 37,
      tier: 'Advanced',
      topic: 'Shanahan on LLMs as Role-Play Simulators',
      sourceAnchor: 'Murray Shanahan, Kyle McDonell & Laria Reynolds, "Role Play with Large Language Models" (Nature, 2023)',
      stem: 'How does Murray Shanahan propose modeling Large Language Models conceptually to avoid misleading anthropomorphism?',
      options: [
        'As a single unified human-like persona holding stable lifelong beliefs',
        'As a fixed rulebook identical to ELIZA’s 200 lines of code',
        'As a literal biological brain preserved in silicon fluid',
        'As a non-committal *role-play simulator* that dynamically models a superposition of countless human character personas conditioned by the dialogue prompt rather than possessing one authentic self or grounded belief set',
      ],
      correctIndex: 3,
      correctExplanation:
        'Shanahan notes an LLM has no single "I" behind the screen: next-token prediction simulates whatever persona(s) fit the prompt context, shifting effortlessly from helpful tutor to malicious villain without a continuous unified agentive self.',
      distractorAnalysis: {
        0: {
          trapName: 'Single-Persona Illusion',
          whyTempting: 'Chat UIs encourage treating the AI as one consistent interlocutor.',
          refutation: 'Shanahan specifically diagnoses the single-persona illusion as a major anthropomorphic trap.',
        },
        1: {
          trapName: 'Historical Collapse',
          whyTempting: 'Both avoid real grounding.',
          refutation: 'LLMs learn deep contextual statistical manifolds vastly richer than ELIZA’s hand-written regex templates.',
        },
        2: {
          trapName: 'Biological Literalism',
          whyTempting: 'None.',
          refutation: 'Transformers differ profoundly from biological brains.',
        },
      },
    },
    {
      id: 'ai-q38',
      number: 38,
      tier: 'Advanced',
      topic: 'Chinese Room: Combination Reply & Other Minds Reply',
      sourceAnchor: 'John Searle (1980)',
      stem: 'In Searle’s 1980 paper, what is the "Other Minds Reply" to the Chinese Room, and why does Searle claim it misses his point?',
      options: [
        'It argues nobody else in the world speaks Chinese',
        'It claims other people live inside the Chinese Room',
        'It notes we only infer Chinese understanding in *other humans* from behavior, so denying it to a behaving AI is biased; Searle replies that the issue isn’t how we *epistemically know* minds exist, but what *ontologically constitutes* having a mind (causal biology vs. formal syntax)',
        'It asserts telepathy solves AI',
      ],
      correctIndex: 2,
      correctExplanation:
        'Turing and Dennett stress epistemic symmetry (behavior is all we see externally); Searle counters that cognitive science studies *ontology* (what makes digestion digestion, or understanding understanding), and we know via our own brain case inside the room that syntax alone fails.',
      distractorAnalysis: {
        0: {
          trapName: 'Absurdity',
          whyTempting: 'None.',
          refutation: 'Clearly false.',
        },
        1: {
          trapName: 'Literal Room Misreading',
          whyTempting: 'None.',
          refutation: '"Other Minds" refers to the classic epistemological problem of other minds.',
        },
        3: {
          trapName: 'ESP Detour',
          whyTempting: 'None.',
          refutation: 'Unrelated to telepathy.',
        },
      },
    },

    // EXPERT (Q39 - Q50)
    {
      id: 'ai-q39',
      number: 39,
      tier: 'Expert',
      topic: 'Putnam’s Triviality Theorem & Computational Implementation',
      sourceAnchor: 'Hilary Putnam (1988, Appendix); David Chalmers (1996, "Does a Rock Implement Every Finite-State Automaton?")',
      stem: 'How does David Chalmers resolve Hilary Putnam’s (and John Searle’s) "triviality objection" that *any* ordinary rock or wall trivially implements any computer program—including WordStar or a mind?',
      options: [
        'By agreeing that walls literally run Microsoft Word and think',
        'By banning rocks from physics laboratories',
        'By replacing simple state-mapping with *combinatorial state automata (CSA)* requiring structured sub-states and *counterfactual causal reliability* across inputs and transitions—requirements a static rock or wall fails',
        'By abandoning computational functionalism for Cartesian dualism',
      ],
      correctIndex: 2,
      correctExplanation:
        'Putnam’s theorem exploited arbitrary disjunctions of micro-states mapped across *one* actual temporal trajectory; Chalmers proves that once implementation requires *counterfactual/causal* transition fidelity and structured combinatorial state decomposition, a wall cannot reliably implement complex software.',
      distractorAnalysis: {
        0: {
          trapName: 'Absurd Concession',
          whyTempting: 'Searle joked his wall implements WordStar.',
          refutation: 'Both Searle and Chalmers consider wall-computing absurd—Searle blames Strong AI, while Chalmers repairs the definition of *implementation*.',
        },
        1: {
          trapName: 'Flippant Nonsense',
          whyTempting: 'None.',
          refutation: 'Technical issue is formal implementation theory.',
        },
        3: {
          trapName: 'Dualist Flight',
          whyTempting: 'Chalmers defends naturalistic property dualism about consciousness.',
          refutation: 'In *computation*, Chalmers rigorously defends computationalism and organizational invariance against Searle and Putnam.',
        },
      },
    },
    {
      id: 'ai-q40',
      number: 40,
      tier: 'Expert',
      topic: 'Chalmers on LLM Consciousness',
      sourceAnchor: 'David Chalmers, "Could a Large Language Model Be Conscious?" (Boston Review / NeurIPS, 2023)',
      stem: 'In his 2023 assessment of whether current Transformer Large Language Models could be conscious, which architectural deficits does David Chalmers highlight as major reasons *against* current LLM consciousness (while keeping future AI consciousness open)?',
      options: [
        'Transformers lack carbon atoms and must therefore remain forever unconscious',
        'LLMs fail the Turing Test on basic English grammar',
        'LLMs use matrix multiplication, which is mathematically forbidden for consciousness',
        'Current pure LLMs typically lack persistent unified agency, genuine sensory embodiment/world-grounding, recurrent internal global-workspace loops across time (beyond stateless forward passes), and persistent episodic self-models',
      ],
      correctIndex: 3,
      correctExplanation:
        'True to substrate-neutral functionalism, Chalmers refuses to rule out silicon consciousness on principle; instead, he evaluates leading neurocognitive theories (Global Workspace, Recurrent Processing, Higher-Order Thought, Agency) and notes current stateless feedforward LLMs fall short on recurrence, unified agency, and persistent workspace dynamics.',
      distractorAnalysis: {
        0: {
          trapName: 'Biological Chauvinism',
          whyTempting: 'That is Searle’s view.',
          refutation: 'Chalmers explicitly *rejects* carbon chauvinism via Organizational Invariance.',
        },
        1: {
          trapName: 'Empirical Inversion',
          whyTempting: 'None.',
          refutation: 'LLMs exhibit superhuman grammatical fluency; the consciousness question turns on internal functional organization.',
        },
        2: {
          trapName: 'Formal Prohibition Error',
          whyTempting: 'IIT critiques pure feedforward networks.',
          refutation: 'Chalmers notes matrix math can implement recurrent architectures once looped persistently over state.',
        },
      },
    },
    {
      id: 'ai-q41',
      number: 41,
      tier: 'Expert',
      topic: 'Floridi: Agency Without Intelligence',
      sourceAnchor: 'Luciano Floridi, "AI as Agency Without Intelligence" (Philosophy & Technology, 2023)',
      stem: 'Why does Luciano Floridi characterize contemporary AI not as artificial *intelligence* (*intelligere*) at all, but as "artificial agency without intelligence" (*agere*)?',
      options: [
        'Because modern AI systems solve complex tasks successfully through statistical/syntactic optimization rather than conscious biological understanding, turning the classic Turing intuition upside down by decoupling high performance (*agere*) from mental comprehension (*intelligere*)',
        'Because AI programs cannot perform any automated actions in the physical or digital world',
        'Because Floridi believes humans lack intelligence too',
        'Because AI systems require conscious emotion before running matrix multiplications',
      ],
      correctIndex: 0,
      correctExplanation:
        'Floridi’s conceptual separation of *agere* (performing successful tasks) and *intelligere* (understanding) explains how modern deep learning achieves extraordinary capabilities without needing human-like sentience or semantic comprehension—and shifts ethics toward governing non-intelligent autonomous *agents*.',
      distractorAnalysis: {
        1: {
          trapName: 'Exact Contradiction',
          whyTempting: 'None.',
          refutation: 'Floridi emphasizes AI possesses *potent autonomous agency*—that’s the "agere" half!',
        },
        2: {
          trapName: 'Skeptical Projection',
          whyTempting: 'None.',
          refutation: 'Human biological *intelligere* is Floridi’s explicit point of contrast.',
        },
        3: {
          trapName: 'Sentience Precondition Error',
          whyTempting: 'None.',
          refutation: 'Floridi argues the exact opposite: effective computation proceeds seamlessly *without* sentience or understanding.',
        },
      },
    },
    {
      id: 'ai-q42',
      number: 42,
      tier: 'Expert',
      topic: 'Cameron Buckner: Deep Learning & Empiricist Rationality',
      sourceAnchor: 'Cameron Buckner, From Deep Learning to Rational Machines (2024)',
      stem: 'How does Cameron Buckner’s *From Deep Learning to Rational Machines* bridge classical philosophy of mind and modern deep neural networks?',
      options: [
        'By arguing deep networks are strictly Locke-style blank slates incapable of abstraction',
        'By defending strict GOFAI production rules over gradient descent',
        'By reviving *domain-general empiricist faculties* (Hume, Locke, Mill, Piaget)—showing how hierarchical convolutional/transformer abstractions, attention, and generative replay reconstruct flexible rational cognition without Fodorian innate Mentalese',
        'By arguing empiricism never existed in Western philosophy',
      ],
      correctIndex: 2,
      correctExplanation:
        'Against rationalist nativism (Fodor/Chomsky), Buckner argues modern deep learning realizes classical empiricism’s missing computational engine: structured domain-general abstraction ("transformational abstraction") across hierarchical perceptual and memory systems.',
      distractorAnalysis: {
        0: {
          trapName: 'Blank-Slate Caricature',
          whyTempting: 'Empiricism is stereotyped as passive association.',
          refutation: 'Buckner specifically highlights *active architectural inductive biases* (convolution, attention, executive control) enabling rich abstraction.',
        },
        1: {
          trapName: 'GOFAI Reversal',
          whyTempting: 'None.',
          refutation: 'Buckner champions deep learning’s empiricist revolution against purely rationalist GOFAI.',
        },
        3: {
          trapName: 'Historical Nonsense',
          whyTempting: 'None.',
          refutation: 'Buckner engages Locke, Hume, and Reid in rich historical detail.',
        },
      },
    },
    {
      id: 'ai-q43',
      number: 43,
      tier: 'Expert',
      topic: 'Millière & Buckner: Conceptual Benchmarks for LLMs',
      sourceAnchor: 'Raphaël Millière & Cameron Buckner (2024); Brenden Lake & Marco Baroni (2023)',
      stem: 'In philosophical evaluations of compositional generalization in neural AI (e.g., Lake & Baroni’s SCAN/MLC challenges), what distinction separates genuine *systematic compositionality* from brittle memorization?',
      options: [
        'Whether a network exposed to primitive components and limited grammatical rules can accurately recombine them *zero-shot* on structurally novel, unseen combinations rather than interpolating only within training distributions',
        'Whether the model prints answers in bold italic font',
        'Whether the training dataset exceeded one petabyte',
        'Whether the GPU temperature stayed below 50°C',
      ],
      correctIndex: 0,
      correctExplanation:
        'Echoing Fodor & Pylyshyn (1988), modern benchmarks test whether neural transformers generalize systematically out-of-distribution (e.g., mapping novel command combinations after learning primitives via meta-learning), showing architectures can acquire systematicity without hand-coded classical grammars.',
      distractorAnalysis: {
        1: {
          trapName: 'Formatting Trivia',
          whyTempting: 'None.',
          refutation: 'Systematicity is a structural semantic/syntactic generalization property.',
        },
        2: {
          trapName: 'Scale Confusion',
          whyTempting: 'Big data hides lack of generalization via memorization.',
          refutation: 'Huge datasets make *memorization* easier to mistake for systematicity—which is why held-out structural splits are necessary.',
        },
        3: {
          trapName: 'Hardware Irrelevance',
          whyTempting: 'None.',
          refutation: 'Temperature has nothing to do with compositional generalization.',
        },
      },
    },
    {
      id: 'ai-q44',
      number: 44,
      tier: 'Expert',
      topic: 'Moor’s Analysis of Computer-Based Intentionality & Ethics',
      sourceAnchor: 'James H. Moor, "What Is Computer Ethics?" (Metaphilosophy, 1985) & "The Nature, Importance, and Difficulty of Machine Ethics" (2006)',
      stem: 'In James Moor’s 2006 taxonomy of *machine ethics*, what distinguishes an *explicit ethical agent* from an *implicit ethical agent* and a *full ethical agent*?',
      options: [
        'Implicit agents have moral rules hard-coded into safe behavior constraints (e.g., ATM limits); explicit agents represent ethical principles explicitly and reason over them in novel dilemmas; full ethical agents possess consciousness, intentionality, and free will like adult humans',
        'Implicit agents are conscious while full ethical agents are mere thermostats',
        'Explicit agents cannot represent logical rules',
        'All three terms denote identical software licenses',
      ],
      correctIndex: 0,
      correctExplanation:
        'Moor’s four-tier scale (ethical impact agents -> implicit ethical agents -> explicit ethical agents -> full ethical agents) remains standard for calibrating realistic moral reasoning in autonomous systems without prematurely claiming human personhood.',
      distractorAnalysis: {
        1: {
          trapName: 'Scale Inversion',
          whyTempting: 'Easy to mix up labels.',
          refutation: '*Full* ethical agents occupy the top tier (requiring consciousness/free will); *implicit* sit below explicit rule-reasoners.',
        },
        2: {
          trapName: 'Negation Error',
          whyTempting: 'None.',
          refutation: '*Explicit* ethical agents specifically encode and manipulate explicit moral principles.',
        },
        3: {
          trapName: 'Taxonomy Collapse',
          whyTempting: 'None.',
          refutation: 'Moor’s four tiers explicitly mark ascending functional and metaphysical thresholds.',
        },
      },
    },
    {
      id: 'ai-q45',
      number: 45,
      tier: 'Expert',
      topic: 'Grounding Problem in Multimodal Vision-Language Models',
      sourceAnchor: 'Bender & Koller (2020); Ellie Pavlick (2023)',
      stem: 'Why do critics note that merely training a Large Language Model on paired internet image-caption datasets (vision-language models) still only *partially* addresses Harnad’s and Searle’s grounding challenges?',
      options: [
        'Because multimodal models cannot classify photographs of zebras',
        'Because cameras convert pixels into pure biological neurons',
        'Because visual images contain zero spatial information',
        'Because static passive image-text co-occurrence still lacks *active sensorimotor intervention* (manipulating objects, testing causal counterfactuals) and social communicative pragmatics—though it moves beyond purely unimodal text-only dictionaries',
      ],
      correctIndex: 3,
      correctExplanation:
        'Ellie Pavlick and embodied AI theorists point out a spectrum: text-only -> static vision-text -> embodied interactive robotics; static image-text matching adds iconic alignment (addressing part of Harnad) yet lacks active physical causal intervention and lived communicative goals.',
      distractorAnalysis: {
        0: {
          trapName: 'Capability Denial',
          whyTempting: 'None.',
          refutation: 'Vision-language models classify zebras trivially; the issue is active causal/pragmatic grounding.',
        },
        1: {
          trapName: 'Wetware Nonsense',
          whyTempting: 'None.',
          refutation: 'Digital cameras produce numeric pixel arrays, not biological neurons.',
        },
        2: {
          trapName: 'Empirical Falsehood',
          whyTempting: 'None.',
          refutation: 'Images obviously carry rich 2D spatial structure.',
        },
      },
    },
    {
      id: 'ai-q46',
      number: 46,
      tier: 'Expert',
      topic: 'Piccinini’s Mechanistic Account of Physical Computation',
      sourceAnchor: 'Gualtiero Piccinini, Physical Computation: A Mechanistic Account (2015)',
      stem: 'How does Gualtiero Piccinini’s *mechanistic account of physical computation* answer the question "What makes a physical system a genuine computer (unlike a hurricane or rock) without appealing to arbitrary human observer interpretation?"',
      options: [
        'By claiming a system computes only if a human programmer writes Python on it',
        'By declaring hurricanes and digestion are literally Turing machines',
        'By defining physical computation as the functional processing of *medium-independent vehicles* (tokens defined by manipulable physical differences rather than specific material properties) according to rules within a *teleological functional mechanism*',
        'By adopting Searle’s view that computation is purely observer-relative with zero objective physical reality',
      ],
      correctIndex: 2,
      correctExplanation:
        'Against Searle’s claim that computation is purely "observer-relative" (syntax is in the eye of the beholder) and against pancomputationalism ("everything computes"), Piccinini grounds objective computation in *teleological mechanisms* manipulating medium-independent vehicles.',
      distractorAnalysis: {
        0: {
          trapName: 'Human-Syntax Chauvinism',
          whyTempting: 'Searle treats computation as observer-relative.',
          refutation: 'Piccinini wants *biological brains* to compute objectively even before humans existed—requiring observer-independent mechanistic criteria.',
        },
        1: {
          trapName: 'Pancomputationalism Trap',
          whyTempting: 'Hurricanes transfer information/energy.',
          refutation: 'Piccinini explicitly *rejects* pancomputationalism because hurricanes lack teleological functional mechanisms processing medium-independent vehicles.',
        },
        3: {
          trapName: 'Searlean Collapse',
          whyTempting: 'Searle defended observer-relativity of syntax.',
          refutation: 'Piccinini wrote *Physical Computation* specifically to refute Searle’s observer-relativity thesis.',
        },
      },
    },
    {
      id: 'ai-q47',
      number: 47,
      tier: 'Expert',
      topic: 'Turing’s "Sub-Critical vs. Super-Critical" Mind Analogy',
      sourceAnchor: 'Alan Turing (1950), Section 7 ("Learning Machines")',
      stem: 'In Section 7 of his 1950 paper, what striking physical metaphor did Alan Turing use to explain why simple animal brains or small programs fizzle out while human-level learning machines could explode in intellectual productivity?',
      options: [
        'A steam kettle boiling over',
        'A *sub-critical vs. super-critical nuclear pile*: below a critical complexity threshold an input idea yields fewer than one outgoing idea and dies out, whereas above criticality a single input triggers a sustained chain reaction of ideas',
        'A planetary orbit colliding with Mars',
        'A clock spring snapping permanently',
      ],
      correctIndex: 1,
      correctExplanation:
        'Using fresh atomic-pile physics from 1950, Turing likened an animal or simple machine to a sub-critical pile (ideas die down) and an educated human/AI mind to a super-critical chain-reacting pile controlled safely to generate cascading conceptual insight.',
      distractorAnalysis: {
        0: {
          trapName: '19th-Century Steam Metaphor',
          whyTempting: 'Cybernetics used Watt governors.',
          refutation: 'Turing specifically invoked *atomic/nuclear criticality* in Section 7.',
        },
        2: {
          trapName: 'Astronomical Distractor',
          whyTempting: 'None.',
          refutation: 'Unrelated to Turing’s 1950 text.',
        },
        3: {
          trapName: 'Mechanical Failure Error',
          whyTempting: 'None.',
          refutation: 'Turing sought *productive intellectual chain reactions*, not spring failure.',
        },
      },
    },
    {
      id: 'ai-q48',
      number: 48,
      tier: 'Expert',
      topic: 'Epistemic Opacity & Computational Reliabilism',
      sourceAnchor: 'Paul Humphreys (2004, 2009); Juan Manuel Durán & Nico Formanek (2018)',
      stem: 'What does Paul Humphreys define as "essential epistemic opacity" in modern computational science and deep learning AI?',
      options: [
        'Proprietary trade-secret NDAs signed by software engineers',
        'Cloudy glass monitors in dimly lit offices',
        'An intrinsic cognitive limitation whereby it is impossible *in principle* for a human investigator—due to sheer scale, speed, and non-linear high-dimensional parameter interactions—to inspect and verify every step linking inputs to a model’s output',
        'Intentionally encrypting output text in Caesar ciphers',
      ],
      correctIndex: 2,
      correctExplanation:
        'Humphreys distinguishes *contingent/legal* opacity (trade secrets) from *essential epistemic opacity*: even with full open-source weights of a billion-parameter neural net or climate simulation, human bounded cognition cannot survey the holistic causal justification step-by-step.',
      distractorAnalysis: {
        0: {
          trapName: 'Legal/Corporate Opacity Confusion',
          whyTempting: 'Closed weights are a huge AI policy issue.',
          refutation: 'Humphreys’s philosophical concept specifically concerns *intrinsic cognitive/computational complexity* that persists even when code and weights are 100% open-source.',
        },
        1: {
          trapName: 'Optical Literalism',
          whyTempting: 'None.',
          refutation: 'Opacity is *epistemic*, not visual glass cloudiness.',
        },
        3: {
          trapName: 'Cryptographic Detour',
          whyTempting: 'None.',
          refutation: 'Unrelated to deliberate ciphers.',
        },
      },
    },
    {
      id: 'ai-q49',
      number: 49,
      tier: 'Expert',
      topic: 'Butlin, Long, Bengio, Chalmers et al.: Consciousness Indicators',
      sourceAnchor: 'Patrick Butlin, Robert Long, Yoshua Bengio, David Chalmers et al. (2023)',
      stem: 'In the 2023 interdisciplinary framework ("Consciousness in Artificial Intelligence: Insights from the Science of Consciousness"), how do Butlin, Long, Bengio, Chalmers et al. propose testing AI architectures for potential sentience?',
      options: [
        'Solely by asking a chatbot "Are you conscious?" and trusting its answer',
        'By ruling out AI consciousness permanently by fiat',
        'By deriving concrete computational/functional *indicator properties* from leading neuroscientific theories (Recurrent Processing, Global Workspace Theory, Higher-Order Theories, Attention Schema, Agency/Embodiment) and auditing an AI’s internal architecture rather than surface behavior alone',
        'By measuring how much electricity a data center consumes',
      ],
      correctIndex: 2,
      correctExplanation:
        'Recognizing behavioral Turing tests are easily gamed by mimicry, the Butlin-Long-Chalmers report adopts a *theory-heavy architectural indicator* methodology—auditing whether an AI actually implements computational motifs like global workspace bottlenecks or recurrent predictive loops.',
      distractorAnalysis: {
        0: {
          trapName: 'Naive Self-Report Trap',
          whyTempting: 'Humans report consciousness verbally.',
          refutation: 'LLMs trained on human text fluently claim or deny consciousness purely from training corpora—making verbal self-report diagnostically worthless.',
        },
        1: {
          trapName: 'Dogmatic Dismissal',
          whyTempting: 'Many dismiss AI consciousness.',
          refutation: 'The report treats AI consciousness as an open, urgent scientific-architectural question requiring rigorous indicators.',
        },
        3: {
          trapName: 'Power-Wattage Fallacy',
          whyTempting: 'Brains are energy-efficient.',
          refutation: 'Energy consumption does not measure functional consciousness architecture.',
        },
      },
    },
    {
      id: 'ai-q50',
      number: 50,
      tier: 'Expert',
      topic: 'Synthesis: Turing, Searle, Harnad, and the Horizon of AI',
      sourceAnchor: 'Alan Turing (1950); John Searle (1980); Stevan Harnad (1990); Luciano Floridi (2023)',
      stem: 'Which synthesis accurately captures how Turing (1950), Searle (1980), Harnad (1990), and Floridi (2023) locate the dividing line between *formal symbol processing* and *genuine mind/meaning*?',
      options: [
        'Turing wagered operational behavioral equivalence suffices; Searle countered formal syntax can never generate intrinsic biological semantics; Harnad proposed grounding syntax functionally via sensorimotor loops; and Floridi reframed modern AI as powerful non-conscious *agency without intelligence*',
        'All four philosophers agree that pure next-token text syntax is strictly identical to human consciousness',
        'Turing defended Strong AI’s biological naturalism while Searle championed silicon computational functionalism',
        'Harnad proved Symbol Grounding requires ignoring all sensory input',
      ],
      correctIndex: 0,
      correctExplanation:
        'This synthesis cleanly tracks the four foundational landmarks of Philosophy of AI: Turing’s operationalism, Searle’s biological semantic critique, Harnad’s sensorimotor hybrid grounding, and Floridi’s separation of autonomous *agere* from conscious *intelligere*.',
      distractorAnalysis: {
        1: {
          trapName: 'False Consensus',
          whyTempting: 'None.',
          refutation: 'Searle and Floridi explicitly deny pure syntax equals human consciousness or understanding.',
        },
        2: {
          trapName: 'Total Thinker Inversion',
          whyTempting: 'Swaps Turing and Searle’s signature theses.',
          refutation: '*Searle* defended biological naturalism; *Turing* defended substrate-neutral computing.',
        },
        3: {
          trapName: 'Grounding Inversion',
          whyTempting: 'None.',
          refutation: 'Harnad’s solution requires *anchoring* symbols directly in sensory perception and motor interaction.',
        },
      },
    },
  ],
};

export default philosophyOfAiSuite;
