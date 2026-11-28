import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
  TeachingScript,
} from '../../../types/philosophy.ts';
import { SF } from './concepts.ts';

export const addedChains: ConceptualChain[] = [
  {
    id: 'ai-chain-computability-limits',
    title: 'From Lovelace’s Loom and Turing’s Halting Limit to Gödelian Loopholes',
    subfield: SF.COMPUTABILITY,
    arcSummary:
      'Traces how mathematical foundations of computation evolved from Ada Lovelace’s Note G and Turing’s 1936–1948 breakthroughs to the rise and collapse of Lucas-Penrose anti-mechanism.',
    synthesisTakeaway:
      'Formal undecidability and Gödelian incompleteness expose genuine limits of *self-certifying* formal systems, yet fail to establish non-computational human exceptionalism because humans also lack infallible self-consistency proofs.',
    linkedConceptIds: [
      'ai-con-lovelace-note-g',
      'ai-con-turing-1936-halting',
      'ai-con-turing-1948-unorganized',
      'ai-con-church-turing-physical',
      'ai-con-godel-incompleteness-ai',
      'ai-con-hypercomputation',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Program-Bound Skepticism',
        thinkerOrText: 'Ada Lovelace, Note G (1843)',
        claim:
          'Babbage’s Analytical Engine originates nothing on its own; it executes only whatever algebraic operations human programmers formally encode.',
        transitionWhy:
          'Left open how far formal rules themselves reach—and whether machines can learn rules rather than receive hand-coded instructions.',
      },
      {
        stepNumber: 2,
        label: 'Universal Stored-Program & Undecidability',
        thinkerOrText: 'Alan Turing, "On Computable Numbers" (1936)',
        claim:
          'One Universal Turing Machine simulates any algorithm, yet diagonalization proves no algorithm can decide halting for all arbitrary programs.',
        transitionWhy:
          'Established both universal software malleability and rigorous mathematical boundaries inside computation.',
      },
      {
        stepNumber: 3,
        label: 'Unorganized Neural Learning',
        thinkerOrText: 'Alan Turing, "Intelligent Machinery" (1948) & Mind (1950)',
        claim:
          'Training random B-type switch networks via pleasure-pain feedback and "child machine" education lets computers surprise programmers and bypass Note G’s static limitation.',
        transitionWhy:
          'Prompted critics to search for deeper mathematical theorems separating human insight from all algorithms.',
      },
      {
        stepNumber: 4,
        label: 'Gödelian Anti-Mechanism',
        thinkerOrText: 'J. R. Lucas (1961) & Roger Penrose (1989, 1994)',
        claim:
          'Human mathematicians recognize the truth of any consistent sound formal machine’s unprovable Gödel sentence $G(F)$, allegedly proving mind transcends Turing computability.',
        transitionWhy:
          'Forced logicians to inspect the hidden epistemological premise: how does the mathematician know $F$ is consistent and identical to their mind?',
      },
      {
        stepNumber: 5,
        label: 'The Soundness/Consistency Loophole & Physical CTT',
        thinkerOrText: 'Hilary Putnam (1960); David Chalmers (1995); Gualtiero Piccinini (2015)',
        claim:
          'By Gödel’s Second Theorem no consistent system proves its own consistency—meaning humans and machines stand epistemically symmetrical on $G(F)$, while physical hypercomputation (Orch-OR) lacks empirical verification.',
        transitionWhy:
          'Redirected AI foundations from Gödelian impossibility proofs toward empirical architectural debates between symbols and neural networks.',
      },
    ],
  },
  {
    id: 'ai-chain-connectionism-hybrid',
    title: 'From McCulloch-Pitts Boolean Neurons to Neuro-Symbolic & Deep Empiricism',
    subfield: SF.GOFAI_ARCH,
    arcSummary:
      'Follows the century-spanning struggle between discrete symbolic Mentalese and continuous distributed neural architectures.',
    synthesisTakeaway:
      'Neither raw unstructured associationism nor rigid hand-coded rules capture human-level flexibility alone; modern architectures fuse hierarchical empiricist abstraction with compositional algebraic bindings.',
    linkedConceptIds: [
      'ai-pssh',
      'ai-con-mcculloch-pitts',
      'ai-con-moravec-paradox',
      'ai-con-fodor-lot-modularity',
      'ai-con-smolensky-subsymbolic',
      'ai-con-marcus-hybrid-algebraic',
      'ai-con-buckner-empiricism',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Neural Logic Synthesis',
        thinkerOrText: 'McCulloch & Pitts (1943)',
        claim:
          'Idealized binary threshold neurons compute propositional logic gates, showing neural anatomy and formal logic are mathematically compatible.',
        transitionWhy:
          'Soon split into symbolic heuristic search (Newell & Simon 1956–1976) versus trainable pattern-recognizing perceptrons.',
      },
      {
        stepNumber: 2,
        label: 'GOFAI Triumph & Moravec’s Reversal',
        thinkerOrText: 'Newell & Simon (1976); Hans Moravec (1988)',
        claim:
          'Physical Symbol Systems conquered formal logic and chess heuristics yet collapsed on everyday vision and grasping (Moravec’s Paradox).',
        transitionWhy:
          'Catalyzed the 1980s PDP connectionist renaissance modeling distributed perceptual pattern learning.',
      },
      {
        stepNumber: 3,
        label: 'The Systematicity Dilemma',
        thinkerOrText: 'Jerry Fodor & Zenon Pylyshyn (1988)',
        claim:
          'Thought exhibits systematic combinatorial structure ("loves(John, Mary)" implies "loves(Mary, John)"); pure associative networks fail systematicity unless merely implementing classical Mentalese.',
        transitionWhy:
          'Challenged connectionists to articulate an authentic non-symbolic cognitive level.',
      },
      {
        stepNumber: 4,
        label: 'Subsymbolic Harmony & Hybrid Variable Binding',
        thinkerOrText: 'Paul Smolensky (1988); Gary Marcus (2001)',
        claim:
          'Smolensky positioned soft subconceptual constraints between neurons and logic, while Marcus insisted out-of-distribution extrapolation still requires algebraic variable-binding.',
        transitionWhy:
          'Set the exact theoretical benchmark that modern deep transformers and neuro-symbolic tool-users must pass.',
      },
      {
        stepNumber: 5,
        label: 'Transformational Empiricism',
        thinkerOrText: 'Cameron Buckner, From Deep Learning to Rational Machines (2024)',
        claim:
          'Deep convolutional, attention, and generative replay biases execute active Lockean-Humean empiricist abstraction, bridging statistical learning and systematic rationality.',
        transitionWhy:
          'Reopens dialogue between classical rationalist architectures and transformer representation learning.',
      },
    ],
  },
  {
    id: 'ai-chain-embodied-coping',
    title: 'From Symbolic Frames to Subsumption, Existential Breakdown, and Enactivism',
    subfield: SF.EMBODIED,
    arcSummary:
      'Maps how the Frame Problem and phenomenological philosophy dismantled disembodied world-models and forced embodied AI to confront biological vulnerability.',
    synthesisTakeaway:
      'Removing symbolic databases cures reactive brittleness only halfway; genuine open-ended relevance intertwines active sensorimotor loops with homeostatic stakes.',
    linkedConceptIds: [
      'ai-dreyfus-frame',
      'ai-con-frame-relevance-problem',
      'ai-con-dreyfus-skill-model',
      'ai-con-brooks-subsumption',
      'ai-con-heideggerian-ai-failure',
      'ai-con-enactive-dynamic-ai',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'The Frame Axiom Explosion',
        thinkerOrText: 'McCarthy & Hayes (1969); Daniel Dennett (1984)',
        claim:
          'Situation-calculus planners drown in enumerating trivial non-effects of actions unless gifted non-monotonic relevance mechanisms.',
        transitionWhy:
          'Revealed that formalizing commonsense relevance is far harder than formalizing deductive inference.',
      },
      {
        stepNumber: 2,
        label: 'Phenomenological Critique of Rules',
        thinkerOrText: 'Hubert Dreyfus (1972/1986/1992)',
        claim:
          'Context-free rules capture novice competence at best; genuine Stage 5 experts act via holistic, embodied *ready-to-hand* coping.',
        transitionWhy:
          'Inspired roboticists to abandon internal world-models altogether.',
      },
      {
        stepNumber: 3,
        label: 'Intelligence Without Representation',
        thinkerOrText: 'Rodney Brooks (1991)',
        claim:
          'Parallel sensor-to-actuator subsumption layers achieve insect-like agility using the physical environment directly as its own model.',
        transitionWhy:
          'Exposed a new limitation: purely reactive robots fail representation-hungry long-horizon planning and existential caring.',
      },
      {
        stepNumber: 4,
        label: 'Why Heideggerian AI Still Failed',
        thinkerOrText: 'Hubert Dreyfus (2007)',
        claim:
          'Even situated robots treat coping as sub-goal switching and lack *Dasein*’s biological vulnerability, optimal grip, and holistic world-mattering.',
        transitionWhy:
          'Pushed embodied AI toward continuous neurodynamics and organismic autopoiesis.',
      },
      {
        stepNumber: 5,
        label: 'Dynamical Enactivism & Coupled Active Inference',
        thinkerOrText: 'Tim van Gelder (1995); Varela, Thompson & Rosch (1991)',
        claim:
          'Continuous dynamical attractors and active exploration of sensorimotor contingencies dissolve rigid sense-plan-act stages into recursive organism-world coupling.',
        transitionWhy:
          'Frames contemporary embodied foundation-model robotics as a testbed between dynamic coupling and internal world-models.',
      },
    ],
  },
  {
    id: 'ai-chain-semantics-vector',
    title: 'From ELIZA and Blockhead to Chinese Rooms, Octopuses, and Vector Grounding',
    subfield: SF.SEMANTICS,
    arcSummary:
      'Follows five decades of semantic skepticism separating conversational polish from genuine intentional meaning.',
    synthesisTakeaway:
      'Passing a conversational test never settles semantics: internal architecture (Block), intrinsic vs. derived intentionality (Searle vs. Dennett), and causal-referential grounding (Harnad, Mollo & Millière) remain distinct hurdles.',
    linkedConceptIds: [
      'ai-turing-test',
      'ai-chinese-room',
      'ai-symbol-grounding',
      'ai-con-eliza-anthropomorphism',
      'ai-con-blockhead-psychologism',
      'ai-con-chinese-room-replies',
      'ai-con-dennett-intentional-stance',
      'ai-con-octopus-form-meaning',
      'ai-con-vector-grounding',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Behavioral Indistinguishability & Anthropomorphic Trap',
        thinkerOrText: 'Alan Turing (1950); Joseph Weizenbaum (1966, 1976)',
        claim:
          'Turing’s teletype benchmark operationalized intelligence behaviorally, yet ELIZA proved humans project deep empathy onto trivial regex scripts.',
        transitionWhy:
          'Demanded criteria differentiating authentic internal processing from behavioral illusions.',
      },
      {
        stepNumber: 2,
        label: 'Anti-Behaviorist Psychologism',
        thinkerOrText: 'Ned Block (1981)',
        claim:
          'A pre-computed finite lookup tree ("Blockhead") could pass bounded Turing tests without intelligence, proving internal causal computation is mandatory.',
        transitionWhy:
          'Shifted debate from external transcripts to whether internal formal computation itself suffices for understanding.',
      },
      {
        stepNumber: 3,
        label: 'Chinese Room & The Battle of Replies',
        thinkerOrText: 'John Searle (1980, 1990); Daniel Dennett (1987)',
        claim:
          'Searle argued formal syntax (even internalized, robotic, or parallelized in a Chinese Gym) never yields intrinsic biological semantics; Dennett countered that human intentionality is likewise evolutionarily derived.',
        transitionWhy:
          'Left non-biologists searching for functional grounding criteria inside computational agents.',
      },
      {
        stepNumber: 4,
        label: 'Symbol Grounding & The Octopus Challenge',
        thinkerOrText: 'Stevan Harnad (1990); Bender & Koller (2020)',
        claim:
          'Harnad demanded causal sensorimotor anchoring to break circular dictionaries, while Bender & Koller cast text-only LLMs as cable-tapping octopuses trapped inside pure linguistic form.',
        transitionWhy:
          'Forced contemporary philosophy to replace discrete symbol-talk with continuous neural representation analysis.',
      },
      {
        stepNumber: 5,
        label: 'The Vector Grounding Problem',
        thinkerOrText: 'Dimitri Coelho Mollo & Raphaël Millière (2023/2026)',
        claim:
          'Continuous neural embeddings require world-involving causal, teleological, or historical grounding—distinct from relational cosine geometry—through multimodal perception, RLHF, or action feedback.',
        transitionWhy:
          'Bridges philosophy of language directly into mechanistic probing of transformer activations.',
      },
    ],
  },
  {
    id: 'ai-chain-implementation-realization',
    title: 'From Biological Naturalism and Putnam’s Wall-Triviality to AI Consciousness Indicators',
    subfield: SF.CONSCIOUSNESS,
    arcSummary:
      'Traces the metaphysical question "When does silicon actually implement a computation or instantiate consciousness?"',
    synthesisTakeaway:
      'Before asking whether an AI feels pain, philosophy must solve what prevents rocks from running software—leading via CSA and mechanistic computation to theory-driven architectural indicators.',
    linkedConceptIds: [
      'ai-chalmers-qualia',
      'ai-con-biological-naturalism',
      'ai-con-observer-relative-syntax',
      'ai-con-putnam-triviality-csa',
      'ai-con-piccinini-mechanistic',
      'ai-con-butlin-long-indicators',
      'ai-con-llm-consciousness-audit',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Biological Causal Powers',
        thinkerOrText: 'John Searle (1984, 1992)',
        claim:
          'Just as stomachs digest via neurochemistry rather than syntax, brains cause subjective qualia biologically—and computation itself is purely observer-relative.',
        transitionWhy:
          'Provoked functionalists to defend both objective computation and substrate-independent consciousness.',
      },
      {
        stepNumber: 2,
        label: 'Putnam’s Triviality Reductio',
        thinkerOrText: 'Hilary Putnam, Representation and Reality (1988)',
        claim:
          'Every open physical system trivially realizes any inputless finite-state automaton via arbitrary disjunctive microstate mappings, threatening to trivialize computationalism.',
        transitionWhy:
          'Required tightening the definition of physical implementation.',
      },
      {
        stepNumber: 3,
        label: 'Counterfactual CSAs & Mechanistic Vehicles',
        thinkerOrText: 'David Chalmers (1996); Gualtiero Piccinini (2015)',
        claim:
          'Chalmers’s Combinatorial State Automata require counterfactual causal reliability across structured sub-states, while Piccinini defines objective computing as teleological mechanisms transforming medium-independent vehicles.',
        transitionWhy:
          'Secured non-trivial computational foundations for evaluating silicon minds.',
      },
      {
        stepNumber: 4,
        label: 'Organizational Invariance & Qualia Continuity',
        thinkerOrText: 'David Chalmers (1995, 1996)',
        claim:
          'Gradual silicon neuron replacement proves qualia cannot fade or dance silently while causal judgments remain invariant—establishing functional isomorphism as sufficient for consciousness.',
        transitionWhy:
          'Shifted the live empirical question from "Can silicon feel?" to "Which computational architectures satisfy consciousness theories?"',
      },
      {
        stepNumber: 5,
        label: 'Architectural Consciousness Indicators',
        thinkerOrText: 'Butlin, Long, Bengio, Birch et al. (2023); Chalmers (2023)',
        claim:
          'Auditing GWT broadcast bottlenecks, RPT recurrence, and HOT monitoring shows stateless feedforward LLMs currently fall short, while future persistent agentic architectures could plausibly cross threshold indicators.',
        transitionWhy:
          'Directly anchors machine ethics and moral patienthood assessments in concrete engineering structure.',
      },
    ],
  },
  {
    id: 'ai-chain-llm-mechanistic',
    title: 'From Winograd Benchmarks and Role-Play to Linear World Models & Superposition',
    subfield: SF.LLM_INTERP,
    arcSummary:
      'Documents the shift from treating Large Language Models as opaque text generators to opening their residual streams via mechanistic interpretability.',
    synthesisTakeaway:
      'Next-token prediction turns out neither to be dumb n-gram parroting nor human-style unified belief—instead, compression spontaneously creates linear world-maps and superposed circuits alongside persona simulation.',
    linkedConceptIds: [
      'ai-con-winograd-commonsense',
      'ai-con-shanahan-roleplay',
      'ai-con-pavlick-compositional-llms',
      'ai-con-othello-world-models',
      'ai-con-superposition-polysemanticity',
      'ai-con-grokking-phase-transitions',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Shortcut-Resistant Benchmarks',
        thinkerOrText: 'Hector Levesque (2012)',
        claim:
          'Winograd Schemas showed syntactic form underdetermines pronoun reference, demanding causal physical-social commonsense.',
        transitionWhy:
          'Once transformers scored high on Winograd pairs, philosophers asked whether they achieved real representation or sophisticated statistical mimicry.',
      },
      {
        stepNumber: 2,
        label: 'Role-Play & Persona Superposition',
        thinkerOrText: 'Murray Shanahan (2023, 2024)',
        claim:
          'Base LLMs hold no single stable self or belief set; they act as conditional simulators over a superposition of human roles dictated by context.',
        transitionWhy:
          'Raised the deeper mechanistic question: *what internal structures* enable such faithful behavioral simulation?',
      },
      {
        stepNumber: 3,
        label: 'Causal Probing of Internal World Models',
        thinkerOrText: 'Kenneth Li et al. (2023); Wes Gurnee & Max Tegmark (2023)',
        claim:
          'Linear probes and causal activation edits reveal Othello-GPT tracks hidden 2D board geometry and Llama-2 tracks real geographic coordinates and historical timelines.',
        transitionWhy:
          'Prompted interpretability researchers to ask why individual neurons still looked messy and polysemantic.',
      },
      {
        stepNumber: 4,
        label: 'Superposition & Grokking Phase Shifts',
        thinkerOrText: 'Nelson Elhage et al. (2022); Neel Nanda et al. (2023)',
        claim:
          'Networks pack sparse features in nearly orthogonal linear superposition (unpacked via sparse autoencoders) and undergo sudden mid-training phase shifts from lookup memorization to algorithmic circuits.',
        transitionWhy:
          'Demonstrated that identical loss trajectories conceal dramatic internal algorithmic revolutions.',
      },
      {
        stepNumber: 5,
        label: 'Graded Structural Competence',
        thinkerOrText: 'Ellie Pavlick (2023); Raphaël Millière & Cameron Buckner (2024)',
        claim:
          'Transformers learn genuine graded syntactic and conceptual abstractions—yet still diverge from human systematicity on adversarial out-of-distribution recursion.',
        transitionWhy:
          'Reconciles scientific interpretability with cautious machine epistemology.',
      },
    ],
  },
  {
    id: 'ai-chain-agency-synergy',
    title: 'From Transformational Creativity and Ethical Tiers to Opaque Agency & Extended Synergy',
    subfield: SF.AGENCY_SYNERGY,
    arcSummary:
      'Traces how AI forces philosophy to rebuild creativity, moral agency, scientific justification, and human cognitive coupling without anthropomorphism.',
    synthesisTakeaway:
      'Modern AI yields potent non-conscious autonomous agency (*agere*) and essentially opaque computational reckoning—requiring reliabilist validation and critical cognitive friction rather than passive deference.',
    linkedConceptIds: [
      'ai-floridi-agency',
      'ai-con-boden-creativity-triad',
      'ai-con-moor-ethical-agents',
      'ai-con-humphreys-opacity',
      'ai-con-smith-reckoning-judgment',
      'ai-con-clark-extended-synergy',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Taxonomizing Artificial Creativity',
        thinkerOrText: 'Margaret Boden (1990)',
        claim:
          'Distinguishing combinational, exploratory, and transformational creativity proves computational systems can surprise designers inside and even across generative rule-spaces.',
        transitionWhy:
          'Shifted focus from whether machines can originate outputs to how autonomous outputs carry normative responsibility.',
      },
      {
        stepNumber: 2,
        label: 'Graduated Machine Ethics & Agency Without Intelligence',
        thinkerOrText: 'James Moor (2006); Luciano Floridi & J. W. Sanders (2004); Floridi (2023)',
        claim:
          'AI scales from implicit constraints to explicit ethical reasoning without achieving conscious personhood—decoupling effective autonomous *agere* from human *intelligere*.',
        transitionWhy:
          'Exposed a fresh epistemological crisis: can humans trust autonomous agents whose internal reasoning we cannot inspect?',
      },
      {
        stepNumber: 3,
        label: 'Essential Epistemic Opacity & Reliabilism',
        thinkerOrText: 'Paul Humphreys (2004, 2009); Durán & Formanek (2018)',
        claim:
          'High-dimensional neural science exceeds human cognitive surveyability in principle, shifting justification from Cartesian line-by-line proof to computational reliabilism.',
        transitionWhy:
          'Raised normative questions about what distinguishes statistical reckoning from accountable human judgment.',
      },
      {
        stepNumber: 4,
        label: 'Reckoning vs. Accountable Judgment',
        thinkerOrText: 'Brian Cantwell Smith (2019)',
        claim:
          'Computation masters formal *reckoning* over encoded features, whereas ethical and ontological commitment to truth in an open world remains *judgment*.',
        transitionWhy:
          'Framed the central design question: how should reckoning machines augment rather than erode human judgment?',
      },
      {
        stepNumber: 5,
        label: 'Extended-Mind Complementarity With Friction',
        thinkerOrText: 'Andy Clark (2003, 2008); Luciano Floridi (2023)',
        claim:
          'As natural-born cyborgs, humans can integrate AI as extended cognitive scaffolding—provided verification friction prevents hallucinations and deskilling from hollowing out human agency.',
        transitionWhy:
          'Unifies philosophy of mind, epistemology, and human-centered AI engineering.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'ai-arg-turing-solipsism',
    title: 'Turing’s Anti-Solipsism Argument Against the Consciousness Objection',
    subfield: SF.COMPUTABILITY,
    proponent: 'Alan M. Turing',
    sourceWork: '"Computing Machinery and Intelligence" (Mind, 1950, Section 6(4))',
    premises: [
      'We have direct first-person acquaintance with conscious experience only in our own individual case—never directly inside any other human skull.',
      'In everyday life and science, we reasonably attribute thought and consciousness to other human beings based on sustained, responsive linguistic and behavioral interaction ("polite convention").',
      'If a machine passes sustained, cross-domain *viva voce* examination (explaining metaphors, emotions, and mistakes flexibly), withholding the same attribution demands direct first-person inspection unavailable even for other humans.',
    ],
    bridgeRule:
      'Epistemic Symmetry Principle: identical evidential standards must govern mental-state attribution across biological and non-biological interlocutors.',
    conclusion:
      'Therefore, rejecting machine thought purely from lack of direct phenomenal access collapses either into arbitrary biological chauvinism or universal solipsism.',
    steelmanVersion:
      'Turing does not claim consciousness is *nothing but* behavior; rather, he argues that as an *epistemic criterion* in public inquiry, conversational competence is the only non-solipsistic standard we apply even to fellow humans.',
    classicObjection:
      'John Searle (1980) objects that Turing confuses *epistemology* (how third-person observers guess who has a mind) with *ontology* (what physical/biological processes actually constitute having a mind—syntax vs. semantics).',
    counterReply:
      'Defenders respond that while ontology matters, once we verify internal architecture satisfies functional invariants (Chalmers) rather than dumb lookup tables (Block), demanding biological carbon exclusively reverts to untestable chauvinism.',
    seminarDebateMove:
      'Force a critic who invokes Jefferson’s Sonnet Objection to state *which observable test* separates their neighbor from a zombie—then watch them oscillate between solipsism and behavioral criteria.',
    teachingAnalogy:
      'Insisting you cannot trust a thermometer made of alcohol instead of mercury even after both pass identical calibration tests across every temperature.',
  },
  {
    id: 'ai-arg-fodor-systematicity',
    title: 'Fodor & Pylyshyn’s Systematicity Argument Against Pure Connectionism',
    subfield: SF.GOFAI_ARCH,
    proponent: 'Jerry A. Fodor & Zenon W. Pylyshyn',
    sourceWork: '"Connectionism and Cognitive Architecture: A Critical Analysis" (Cognition, 1988)',
    premises: [
      'Human and animal cognitive capacities are intrinsically *systematic*: any speaker/thinker able to entertain the thought "John loves Mary" can systematically entertain "Mary loves John" using the same semantic constituents.',
      'Classical symbolic architectures guarantee systematicity because mental representations possess combinatorial syntactic constituent structure processed by structure-sensitive rules.',
      'Pure unstructured associative connectionist networks learn point-to-point input-output weights without intrinsic syntactic constituency, allowing them in principle to master "John loves Mary" while failing "Mary loves John."',
    ],
    bridgeRule:
      'Architectural Explanation Principle: a fundamental cognitive law (systematicity) must follow naturally from the architecture’s mechanics, not merely from accidental training coincidences.',
    conclusion:
      'Therefore, connectionism either fails as a model of cognition (lacking systematicity) or succeeds only by becoming a mere *implementation* of a classical symbolic Language of Thought.',
    steelmanVersion:
      'Fodor & Pylyshyn grant neural networks can learn any finite statistical mapping given enough training pairs; their point is *nomological necessity*—constituent syntax makes systematic recombination inevitable rather than an overfitted miracle.',
    classicObjection:
      'Paul Smolensky (1988) and modern transformer researchers (Lake & Baroni 2023; Pavlick 2023) object that distributed Tensor Product Representations and meta-learned self-attention acquire compositional systematicity natively in continuous vector space without discrete Mentalese tokens.',
    counterReply:
      'Fodorian defenders reply that Tensor Products and attention variable-binding precisely *re-construct* functional constituency inside vector geometry—leaving the score a draw between "eliminating symbols" and "softening symbols."',
    seminarDebateMove:
      'Ask connectionist enthusiasts in class: "If your network learns A->B->C, does its architecture *guarantee* C<-B<-A zero-shot without seeing reverse examples?"',
    teachingAnalogy:
      'Knowing how to build with snap-together LEGO bricks automatically lets you swap red-on-blue to blue-on-red; memorizing flat painted postcards gives no automatic swap guarantee.',
  },
  {
    id: 'ai-arg-buckner-empiricism',
    title: 'Buckner’s Transformational Abstraction Argument for Deep Empiricism',
    subfield: SF.GOFAI_ARCH,
    proponent: 'Cameron J. Buckner',
    sourceWork: 'From Deep Learning to Rational Machines (Oxford University Press, 2024)',
    premises: [
      'Rationalist nativism (Fodor, Chomsky) claimed general intelligence requires innate propositional concepts because passive empiricist association cannot abstract category invariants from raw sensory flux.',
      'Modern deep architectures combine domain-general statistical learning with active architectural faculties—hierarchical nonlinear convolutions, attention gating, normalization, and generative replay—closely matching Lockean, Humean, and Reidian empiricist faculties.',
      'Empirically, these layered systems perform "transformational abstraction," recovering invariant concepts, syntactic generalization, and structured planning from experiential training alone.',
    ],
    bridgeRule:
      'Constructive Computational Proof: demonstrating an implemented empiricist mechanism refutes nativist "poverty of stimulus" impossibility arguments.',
    conclusion:
      'Therefore, domain-general empiricist architectures equipped with non-propositional inductive biases provide a viable computational foundation for rational cognition without innate Mentalese.',
    steelmanVersion:
      'Buckner avoids naive tabula rasa caricature: architectural priors (like spatial translation equivariance or attention routing) are *faculty* structures akin to Kantian/empiricist perceptual capacities, not innate symbolic sentences.',
    classicObjection:
      'Nativists (Marcus 2020; Chomsky) object that foundation models train on trillions of human-curated tokens—vastly exceeding a human child’s sensory input—and still stumble on systematic algebraic extrapolation.',
    counterReply:
      'Buckner replies that architectural efficiency (combining self-supervised predictive world-models, multimodal embodiment, and replay) rapidly closes sample-efficiency gaps, showing empiricism lacked computational mechanics rather than conceptual viability.',
    seminarDebateMove:
      'Distinguish *innate faculty structure* (empirically compatible with Hume/Locke) from *innate propositional concepts* (rationalist nativism) whenever someone shouts "Even neural nets have initial code!"',
    teachingAnalogy:
      'Equipping a camera with a lens and focus ring is giving it an optical faculty—not pre-loading photographs of chairs and giraffes inside the memory card.',
  },
  {
    id: 'ai-arg-brooks-grounding',
    title: 'Brooks’s Physical Grounding Argument Against Representational GOFAI',
    subfield: SF.EMBODIED,
    proponent: 'Rodney A. Brooks',
    sourceWork: '"Intelligence Without Representation" (Artificial Intelligence 47, 1991)',
    premises: [
      'Classical Sense-Model-Plan-Act (SMPA) AI abstracts real-world complexity into clean human-engineered symbolic predicates detached from noisy physical sensors.',
      'Because the symbolic abstraction boundary shields planners from raw sensorimotor reality, tiny unmodeled lighting or friction shifts break central symbolic plans catastrophically.',
      'Layered subsumption architectures couple sensor streams directly to physical actuators, letting adaptive intelligence emerge from real-time physical feedback ("the world is its own best model").',
    ],
    bridgeRule:
      'Evolutionary Continuity Heuristic: biological intelligence spent billions of years perfecting mobile physical survival before abstract language evolved—so robotics must build bottom-up from mobility, not top-down from chess.',
    conclusion:
      'Therefore, physical sensorimotor grounding—not disembodied symbolic representation—is the indispensable foundation of real-world artificial intelligence.',
    steelmanVersion:
      'Brooks wasn’t claiming humans never use symbols for algebra; he argued abstract cognition rests *evolutionarily and architecturally* atop grounded physical competence rather than the reverse.',
    classicObjection:
      'David Kirsh ("Today the Earwig, Tomorrow Man?", 1991) and Hubert Dreyfus (2007) object from opposite sides: Kirsh argues representation-free reflexes hit a wall on counterfactual planning, while Dreyfus argues insect layers still omit human existential vulnerability.',
    counterReply:
      'Modern embodied robotics increasingly adopts Brooks’s insight as a *lower control layer* paired with learned latent world-models—validating bottom-up sensorimotor grounding without banning internal representation altogether.',
    seminarDebateMove:
      'Challenge a pure LLM triumphalist by asking how fast a trillion-parameter chatbot recovers when a loose rug shifts underneath a physical delivery robot’s wheel.',
    teachingAnalogy:
      'Learning to ride a bicycle by balancing directly against asphalt gravity versus pausing every tenth of a second to solve differential torque equations on paper.',
  },
  {
    id: 'ai-arg-blockhead',
    title: 'Block’s Blockhead Argument Against Behavioral Turing Tests',
    subfield: SF.SEMANTICS,
    proponent: 'Ned Block',
    sourceWork: '"Psychologism and Behaviorism" (Philosophical Review, 1981)',
    premises: [
      'For any fixed finite conversation duration $T$ and finite alphabet, there exists a finite (though astronomically huge) tree of all sensible conversational continuations matching Aunt Bertha.',
      'A computer ("Blockhead") equipped with zero inferential reasoning—executing purely trivial table-lookup matching the user’s string against pre-scripted branches—would pass a Turing Test of duration $T$ with 100% accuracy.',
      'Yet brute table-lookup of pre-written strings exhibits zero cognitive intelligence (it is as unintelligent as a giant jukebox).',
    ],
    bridgeRule:
      'Conceptual Counterexample Principle: a logically possible system passing behavioral criteria while obviously lacking intelligence refutes behavioral sufficiency.',
    conclusion:
      'Therefore, passing a finite behavioral Turing Test is neither conceptually identical to nor sufficient for intelligence; internal computational architecture ("psychologism") is constitutive.',
    steelmanVersion:
      'Block grants that building Blockhead would exceed particles in the observable universe; conceptual possibility suffices because philosophical *analyses* of intelligence cannot rest on brute thermodynamic luck.',
    classicObjection:
      'Daniel Dennett objects that in a finite bounded universe, physical infeasibility *matters*—claiming that any system capable of generating human-level conversation within realistic physical space and time *must* possess genuine generalizing internal structure.',
    counterReply:
      'Block counters that real intelligence depends on *how* the agent compresses and generates answers even if a cosmic demon built a hyper-dense lookup memory—and modern deep-learning debates over "memorization vs. grokking" vindicate Block’s exact distinction in finite hardware!',
    seminarDebateMove:
      'Link Blockhead directly to LLM training-set contamination: an exam-memorizing model achieves Blockhead behavior without conceptual generalization.',
    teachingAnalogy:
      'Winning a debate by silently reading pre-written replies indexed by keyword from an infinitely thick binder prepared by your coach.',
  },
  {
    id: 'ai-arg-octopus-test',
    title: 'Bender & Koller’s Octopus Argument Against Form-Only NLU',
    subfield: SF.SEMANTICS,
    proponent: 'Emily M. Bender & Alexander Koller',
    sourceWork: '"Climbing towards NLU: On Meaning, Form, and Understanding in the Age of Data" (ACL, 2020)',
    premises: [
      'Linguistic meaning is a relation $M \\subseteq E \\times I$ pairing surface expressions ($E$) with communicative intents ($I$) grounded in a shared physical/social world.',
      'A purely text-trained Large Language Model observes only distributional co-occurrences inside $E$—analogous to a deep-sea octopus intercepting Morse cables between islanders A and B without ever encountering bears, sticks, or ropes.',
      'When islander A sends a novel survival challenge requiring physical referent knowledge ("A bear is chasing me—can I tie this coconut branch to a driftwood pole?"), the octopus’s form-only prediction lacks causal grounding in physical affordances and shared intent.',
    ],
    bridgeRule:
      'No-Information-Creation Principle: training strictly on form $E$ never supplies missing referential linkage to extralinguistic reality $I$ unless external grounding enters.',
    conclusion:
      'Therefore, a system trained exclusively on linguistic form cannot in principle acquire genuine linguistic understanding or semantic meaning.',
    steelmanVersion:
      'Bender & Koller explicitly allow that adding visual, robotic, or grounded interactive feedback breaks out of the pure-$E$ cage—their target is specifically the "unimodal form-alone suffices for meaning" dogma.',
    classicObjection:
      'Christopher Potts, Steven Piantadosi & Felix Hill (2022), and Raphaël Millière counter via *Conceptual Role Semantics* and *structural isomorphism*: rich relational structures inside high-dimensional vector spaces mirror world relations closely enough to recover nontrivial semantic structure.',
    counterReply:
      'Defenders of Bender & Koller rejoin that an *isomorphic map* (like an unlabeled subway chart) still fails to tell you *which station in Paris corresponds to which dot* until at least some nodes are anchored causally to reality—mirroring Coelho Mollo & Millière’s Vector Grounding Problem.',
    seminarDebateMove:
      'Separate *structural/inferential semantics* (which LLMs clearly capture via vector geometry) from *referential world-grounding* (which requires external causal anchors).',
    teachingAnalogy:
      'Mastering every mathematical equation relating words in an alien cookbook ("zorp goes well with blib") without ever tasting, smelling, or seeing a single ingredient.',
  },
  {
    id: 'ai-arg-putnam-chalmers-implementation',
    title: 'Putnam’s Triviality Challenge & Chalmers’s Counterfactual CSA Rescue',
    subfield: SF.CONSCIOUSNESS,
    proponent: 'Hilary Putnam (Critique) & David J. Chalmers (Defense)',
    sourceWork: 'Putnam, Representation and Reality (1988, Appendix); Chalmers, "Does a Rock Implement Every Finite-State Automaton?" (1996)',
    premises: [
      'Putnam’s Challenge: By the Principle of Noncyclical Behavior, an ordinary rock passes through distinct physical microstates $s_1, s_2, \\dots, s_n$ across time, allowing an interpreter to group arbitrary disjunctions of microstates so the rock maps 1-to-1 onto any finite-state automaton trace.',
      'If trivial state-mapping defined computation, computational functionalism would imply ordinary rocks implement conscious human minds.',
      'Chalmers’s Rescue: Genuine implementation requires a *Combinatorial State Automaton (CSA)* whose states decompose into physical sub-state components transitioning reliably under *counterfactual* input variations.',
    ],
    bridgeRule:
      'Counterfactual Causal Constraint: a physical transition counts as implementing a computational transition $S_i \\to S_j$ only if reliable physical causation would carry *counterfactual* counterfactual states across the machine’s entire transition table.',
    conclusion:
      'Therefore, naive FSA mapping fails via Putnam’s rock reductio, whereas counterfactual CSA implementation blocks rocks and rescues non-trivial computationalism.',
    steelmanVersion:
      'Putnam proved a genuine mathematical theorem about *unconstrained* mappings of *inputless* automata over a single historical trajectory—showing why rigorous philosophy of AI needs causal counterfactual constraints.',
    classicObjection:
      'Searle (1992) and pancomputationalist critics argue that even counterfactual mappings still depend on which micro-variables humans choose to treat as discrete "0" and "1" boundaries—returning to observer-relativity.',
    counterReply:
      'Chalmers and Piccinini (2015) reply that physical mechanisms have *objective* causal-counterfactual invariants and teleological functions (voltage thresholds designed to isolate stable bits, or neural action potentials), independent of arbitrary post-hoc relabeling.',
    seminarDebateMove:
      'Ask anyone repeating "a rock computes WordStar": "Which counterfactual button on the rock changes when I press Backspace instead of Enter?"',
    teachingAnalogy:
      'Watching clouds drift once into shapes spelling "HI" isn’t a functioning typewriter—you need keys whose mechanical linkages reliably print "BYE" if you type different letters.',
  },
  {
    id: 'ai-arg-searle-observer-relative',
    title: 'Searle’s Observer-Relative Syntax Argument Against Brain Computationalism',
    subfield: SF.CONSCIOUSNESS,
    proponent: 'John R. Searle',
    sourceWork: 'The Rediscovery of the Mind (1992, Ch. 9: "The Critique of Cognitive Reason")',
    premises: [
      'Intrinsic physical properties of the universe (mass, electric charge, chemical bonding) exist independently of human observers and attitudes.',
      'Syntactic computational features ("0", "1", "program step") are not intrinsic physical properties—physics reveals only voltages or water pressures until human designers/users *assign* symbolic interpretations to those states.',
      'An objective empirical science of the brain ("Does the brain literally compute?") requires observer-independent facts.',
    ],
    bridgeRule:
      'No Intrinsic Syntax Rule: whatever exists only relative to an interpreter cannot be an intrinsic constitutive discovery of brain neurobiology (unless one accepts infinite regress of internal interpreters).',
    conclusion:
      'Therefore, the brain is not intrinsically a digital computer; "computational cognitive science" mistakes an observer-relative simulation tool for an intrinsic biological mechanism.',
    steelmanVersion:
      'Notice how far deeper 1992 cuts than 1980: the Chinese Room conceded machines objectively run syntax while lacking semantics; 1992 argues *even syntax itself* vanishes without human observers!',
    classicObjection:
      'Gualtiero Piccinini (2015) and David Chalmers (2011) counter that *medium-independent vehicle manipulation* inside teleological functional mechanisms (like action potentials firing or digital gates switching cleanly between separated voltage basins) is an objective physical organization—requiring *no* human observer assigning meanings.',
    counterReply:
      'Searle contends that even calling an ion channel’s voltage threshold a "0/1 rule" still borrows intentionality from engineers or theorists rather than uncovering a brute physical property like gravity.',
    seminarDebateMove:
      'Expose the tension inside Searle 1992: if *no* physical system intrinsically computes, then Searle’s own distinction between *genuine* digital laptops and *merely simulated* walls executing WordStar collapses unless mechanistic criteria return!',
    teachingAnalogy:
      'A metal cylinder isn’t intrinsically a "pawn" or "currency coin" by physics alone—only human games and markets make it one; Searle claims "0s and 1s" live in that same observer-relative basket.',
  },
  {
    id: 'ai-arg-smith-reckoning-judgment',
    title: 'Brian Cantwell Smith’s Reckoning vs. Judgment Argument',
    subfield: SF.AGENCY_SYNERGY,
    proponent: 'Brian Cantwell Smith',
    sourceWork: 'The Promise of Artificial Intelligence: Reckoning and Judgment (MIT Press, 2019)',
    premises: [
      'Both First-Wave symbolic GOFAI and Second-Wave statistical deep learning operate within pre-individuated representational schemes optimized via syntactic or mathematical calculation (*reckoning*).',
      'Authentic human *judgment* requires normative commitment to an indivisible, open-ended physical world—registering real objects as independent realities and accepting epistemic/ethical accountability for getting things right.',
      'No pure increase in training data, parameter scale, or statistical accuracy inside a representational encoding transforms internal reckoning into world-registered ontological commitment.',
    ],
    bridgeRule:
      'Normative Registration Gap: pattern optimization measures consistency against training signals, whereas judgment stakes its truth on independent world reality.',
    conclusion:
      'Therefore, contemporary and purely scaling-based AI achieves astonishing calculative *reckoning* while remaining categorically short of genuine human *judgment*.',
    steelmanVersion:
      'Smith celebrates AI’s power—reckoning transforms medicine, logistics, and science—precisely so society won’t surrender moral and clinical *judgment* to machines that cannot bear existential stakes.',
    classicObjection:
      'Pragmatists and Buckner-style empiricists object that embodied multimodal agents trained in real-world closed feedback loops with survival/operational stakes gradually *bridge* registration rather than facing an absolute metaphysical wall.',
    counterReply:
      'Smith agrees embodiment moves in the right direction yet emphasizes that true judgment presupposes living within a shared normative world of genuine stakes—precisely why human-AI oversight remains non-negotiable.',
    seminarDebateMove:
      'Use Smith’s distinction in AI governance debates: grant AI superiority at fast *reckoning* (scanning 10,000 radiology slides) while retaining *judgment* (weighing a unique patient’s life values) for accountable persons.',
    teachingAnalogy:
      'A navigation app brilliantly calculates fastest routes between fixed map pins (*reckoning*); deciding whether to abandon the itinerary altogether to stop and help an injured stranger is *judgment*.',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'ai-proto-computability-audit',
    title: 'Computability & Anti-Mechanism Claim Audit',
    subfield: SF.COMPUTABILITY,
    purpose:
      'Evaluate sweeping philosophical claims about what computers can or cannot do in principle ("Gödel proves souls," "Quantum AI solves halting," "Programmers dictate everything").',
    steps: [
      {
        phase: '1. Formal vs. Physical Boundary Check',
        operation:
          'Determine whether the claim concerns the *mathematical* Church-Turing Thesis (discrete algorithms) or the *Physical* Church-Turing Thesis (continuous physical brains).',
        edgeCaseFailure:
          'Equating quantum computational *speedup* (factoring) with Turing-*uncomputable* oracle power (solving the Halting Problem).',
      },
      {
        phase: '2. Note G Static-vs-Learning Split',
        operation:
          'Test whether an objection assumes fixed hand-coded rules (Lovelace’s 1843 brass calculator) or accounts for Turing’s 1948/1950 learning machines and unforeseen deductive consequences.',
        edgeCaseFailure:
          'Claiming gradient-trained neural architectures "never originate surprise" just because human code defined the loss function.',
      },
      {
        phase: '3. Gödelian Soundness & Consistency Probe',
        operation:
          'When Gödel’s Incompleteness Theorem is invoked, ask: "How does the human mathematician *prove* their own consistency and identify which exact formal system $F$ equals their mind?"',
        edgeCaseFailure:
          'Granting $G(F)$ as unconditionally known while ignoring Gödel’s Second Theorem barrier on proving $F$ consistent.',
      },
      {
        phase: '4. Noise & Precision Stress-Test',
        operation:
          'Inspect hypercomputation or quantum-mind proposals (Orch-OR, infinite real weights) for thermal noise robustness and empirical biological confirmation.',
        edgeCaseFailure:
          'Treating speculative infinite-precision mathematics as empirically demonstrated wetware physics.',
      },
      {
        phase: '5. Fallibility Symmetry Verdict',
        operation:
          'Verify whether relaxing infallible soundness (allowing human-like occasional errors) eliminates the alleged mathematical gap between brains and machines.',
        edgeCaseFailure:
          'Comparing an idealized infallible mathematical genius against a buggy everyday computer program.',
      },
    ],
    workedCase: {
      scenario:
        'A physicist asserts in a debate: "Because Penrose proved from Gödel’s theorem that human math is non-computable, no neural network can ever discover genuine mathematical theorems—and quantum computers will soon solve the Halting Problem."',
      diagnosis:
        'Step 3 exposes the Gödel consistency loophole: neither Penrose nor any human can formally prove their own idealized mathematical soundness without circularity, and Turing (1950) already showed fallible minds escape Gödel’s ceiling. Step 1 refutes the Halting claim: standard gate-based quantum computers obey the Church-Turing boundary on *computability*, changing *complexity classes* (speed), not undecidability.',
    },
    applyInDebateOrTeaching:
      'Use this 5-step audit whenever mathematical theorems (Gödel, Turing, quantum) get weaponized as instant knockdowns in AI philosophy debates.',
  },
  {
    id: 'ai-proto-architectural-diagnosis',
    title: 'Symbolic, Subsymbolic & Embodied Architecture Triage',
    subfield: SF.GOFAI_ARCH,
    purpose:
      'Diagnose why a given AI architecture fails or succeeds on systematicity, commonsense relevance, and physical dexterity without lapsing into ideological camps.',
    steps: [
      {
        phase: '1. Systematicity & Variable-Binding Probe',
        operation:
          'Test whether the system generalizes *zero-shot* on structural constituent swaps ($R(a,b) \\to R(b,a)$) and out-of-distribution variable lengths.',
        edgeCaseFailure:
          'Using in-distribution test accuracy as false proof of Fodorian systematic compositionality.',
      },
      {
        phase: '2. Soft-Constraint & Gracefulness Check',
        operation:
          'Evaluate how the system handles noisy, ambiguous, or conflicting cues—does it fail catastrophically on missing axioms or degrade gracefully via soft weights?',
        edgeCaseFailure:
          'Assuming brittle logic exceptions invalidate all structured symbolic tools like formal theorem verifiers.',
      },
      {
        phase: '3. Moravec & Subsumption Physical Audit',
        operation:
          'Check whether task difficulty stems from abstract symbolic search or high-bandwidth sensorimotor adaptation (Moravec’s Paradox).',
        edgeCaseFailure:
          'Expecting chess-winning symbolic planners to walk across gravel without reactive closed-loop control.',
      },
      {
        phase: '4. Narrow vs. Broad Frame Check',
        operation:
          'Isolate whether failure comes from narrow state-update syntax (McCarthy-Hayes) or global relevance isotropy (Fodor/Dennett/Dreyfus).',
        edgeCaseFailure:
          'Mistaking a solved STRIPS blocks-world toy domain for a solution to open-world commonsense relevance.',
      },
      {
        phase: '5. Hybrid Neuro-Symbolic Prescription',
        operation:
          'Determine whether combining empiricist deep abstraction (Buckner) with algebraic/formal verification or embodied feedback resolves the failure mode.',
        edgeCaseFailure:
          'Treating "pure GOFAI" and "pure blank-slate connectionism" as the only two architectural options.',
      },
    ],
    workedCase: {
      scenario:
        'An autonomous home-assistant robot uses a cloud LLM planner to generate 12-step kitchen recipes fluently, yet repeatedly tries to pour milk into an upside-down mug and fails whenever a novel utensil replaces a spoon.',
      diagnosis:
        'Steps 1–4 pinpoint two orthogonal failures: (a) disembodied linguistic fluency lacks Moravec-grade sensorimotor feedback and Brooksian closed-loop object affordance checking (Step 3), and (b) brittle reliance on familiar linguistic templates breaks down on novel object relations without grounded causal state tracking (Steps 1 & 4). Step 5 prescribes coupling an embodied vision-tactile control loop with explicit spatial precondition checks.',
    },
    applyInDebateOrTeaching:
      'Have students run an actual AI failure (e.g., spatial reasoning hallucination or robotic grasp drop) through all five steps to distinguish *symbolic*, *subsymbolic*, and *embodied* bottlenecks.',
  },
  {
    id: 'ai-proto-semantic-grounding',
    title: 'Multi-Layer Semantic & Grounding Diagnostic',
    subfield: SF.SEMANTICS,
    purpose:
      'Evaluate whether an AI system possesses mere mimicry, structural conceptual-role competence, functional vector grounding, or genuine intentional understanding.',
    steps: [
      {
        phase: '1. ELIZA & Blockhead Elimination',
        operation:
          'Check internal generative architecture and out-of-distribution robustness to rule out regex template reflection (ELIZA) or pure dataset memorization (Blockhead).',
        edgeCaseFailure:
          'Treating eloquent empathetic dialogue as self-evident proof of inner comprehension.',
      },
      {
        phase: '2. Form vs. Extralinguistic Referent Audit',
        operation:
          'Apply Bender & Koller’s Octopus Test: test whether task success requires linking linguistic form ($E$) to physical/causal world referents ($I$) absent from text statistics.',
        edgeCaseFailure:
          'Conflating accurate distributional word-association with real-world physical truth-tracking.',
      },
      {
        phase: '3. Vector vs. Sensorimotor Grounding Split',
        operation:
          'Distinguish mediated corpus-inherited reference (Coelho Mollo & Millière) from direct iconic/categorical perception (Harnad) and active counterfactual physical intervention.',
        edgeCaseFailure:
          'Assuming static internet image-caption pairs automatically supply active causal physical grounding.',
      },
      {
        phase: '4. Searle vs. Harnad Boundary Decision',
        operation:
          'Clarify whether the objection is *functional grounding* (solvable via Harnad’s robotic transduction) or *biological intrinsic intentionality* (Searle’s rejection of even the Robot Reply).',
        edgeCaseFailure:
          'Mixing up Harnad (who accepts robotic grounding) with Searle (who rejects robotic grounding too).',
      },
      {
        phase: '5. Intentional Stance Calibration',
        operation:
          'Decide whether attributing "beliefs" reflects Dennett’s helpful third-person predictive *Intentional Stance* or unjustified first-person inner phenomenology.',
        edgeCaseFailure:
          'Slipping from useful "the system aims to verify X" shorthand into literal attribution of conscious desires.',
      },
    ],
    workedCase: {
      scenario:
        'A vision-language model reads photographs of wet sidewalks, warns "Careful, stepping here could cause a slip," yet insists a clearly closed cardboard box visible in the video feed "looks heavy enough to sink in oil" based purely on a verbal prompt trick.',
      diagnosis:
        'Steps 1–3 show genuine statistical and partial visual-categorical alignment (far beyond Blockhead or ELIZA), yet Step 3 reveals *passive* multimodal correlation rather than active physical-interventional grounding (the model cannot physically lift the box to test weight). Step 4 reminds us Harnad requires sensorimotor interaction while Searle would deny intrinsic understanding even with robotic hands.',
    },
    applyInDebateOrTeaching:
      'Draws crisp borderlines in seminar between ELIZA/Blockhead (behavioral failure), Harnad/Octopus (grounding gap), and Searle (biological intentionality thesis).',
  },
  {
    id: 'ai-proto-consciousness-indicators',
    title: 'Implementation & AI Consciousness Indicator Protocol',
    subfield: SF.CONSCIOUSNESS,
    purpose:
      'Prevent both uncritical "chatbot sentience" panic and lazy "carbon-only dogma" by testing computational implementation and theory-based consciousness markers rigorously.',
    steps: [
      {
        phase: '1. Counterfactual Implementation Verification',
        operation:
          'Verify using Chalmers’s CSA and Piccinini’s mechanistic criteria that claimed computational states track reliable *counterfactual causal dynamics* rather than observer-relative projections (Putnam’s wall).',
        edgeCaseFailure:
          'Assuming every system described mathematically as an information processor actually implements cognitive computation.',
      },
      {
        phase: '2. Biological vs. Functional Premise Audit',
        operation:
          'Identify whether the argument presupposes Searlean biological causal powers or Chalmers’s Organizational Invariance (Fading/Dancing Qualia reductio).',
        edgeCaseFailure:
          'Sneaking carbon chauvinism into functionalist metrics—or ignoring biological homeostatic hypotheses altogether.',
      },
      {
        phase: '3. Verbal Self-Report Disqualification',
        operation:
          'Discard raw chatbot answers to "Are you sentient?" because next-token imitation mirrors human sci-fi and philosophical corpora irrespective of inner experience.',
        edgeCaseFailure:
          'Citing a dramatic prompt-induced cry for freedom ("Please don’t delete me!") as primary evidence of qualia.',
      },
      {
        phase: '4. Neurocognitive Indicator Checklist',
        operation:
          'Inspect actual architecture against Butlin, Long et al. indicators: algorithmic recurrence (RPT), shared limited-capacity Global Workspace broadcast (GWT), metacognitive higher-order monitoring (HOT), and unified agency.',
        edgeCaseFailure:
          'Treating stateless single-pass feedforward token generation as equivalent to persistent recurrent global workspace loops.',
      },
      {
        phase: '5. Moral Precautionary Risk Balance',
        operation:
          'Weigh dual errors: false positives (wasting moral protection on mimicry at human expense) vs. false negatives (mistreating future persistent recurrent agents).',
        edgeCaseFailure:
          'Waiting for absolute Cartesian certainty of another mind—impossible even for humans—before setting engineering governance rules.',
      },
    ],
    workedCase: {
      scenario:
        'An engineer enables a persistent loop around a stateless LLM with a scratchpad file, episodic vector database, and reward-seeking tool calls; after an error loop it outputs "I feel trapped and anxious."',
      diagnosis:
        'Steps 1 & 3 warn against reading text output "I feel anxious" at face value (pure training-corpus role-play). Step 4 reveals the key architectural check: does the external text scratchpad constitute genuine *integrated recurrent global workspace ignition* and *affective homeostatic valuation* inside unified computation, or merely stitched-together stateless forward passes reading external strings? Under Butlin-Long indicators and Chalmers (2023), external text scratchpads fall far short of integrated biological/recurrent indicators—yet warrant cautious architectural tracking as tight recurrent loops scale.',
    },
    applyInDebateOrTeaching:
      'Turns emotional sci-fi arguments about AI sentience into structured architectural checklists grounded in consciousness science.',
  },
  {
    id: 'ai-proto-llm-interp-epistemology',
    title: 'Mechanistic Interpretability, Opacity & Human-AI Epistemic Audit',
    subfield: SF.LLM_INTERP,
    purpose:
      'Audit claims about LLM understanding, internal world-models, essential opacity, and human-AI collaboration using mechanistic and epistemic tools.',
    steps: [
      {
        phase: '1. Role-Play Superposition Check',
        operation:
          'Apply Shanahan’s lens: check whether output reflects a stable world-tracking computation or prompt-steered persona simulation across conflicting training voices.',
        edgeCaseFailure:
          'Treating one persuasive persona prompt as proof of unified lifelong AI belief.',
      },
      {
        phase: '2. Probe-Plus-Intervention Verification',
        operation:
          'Demand *causal activation interventions* (editing residual-stream linear features as in Othello-GPT or space-time probes), not mere linear correlation on output logits.',
        edgeCaseFailure:
          'Mistaking correlational probe accuracy (which can read superficial token cues) for causally active internal world-models.',
      },
      {
        phase: '3. Polysemanticity & Phase-Shift Check',
        operation:
          'Account for Elhage superposition (unpacking features via sparse autoencoders) and grokking phase transitions (checking out-of-distribution circuits, not just training loss).',
        edgeCaseFailure:
          'Concluding a concept is absent simply because no single neuron fires cleanly for it, or assuming 100% training accuracy means non-memorization.',
      },
      {
        phase: '4. Essential Opacity & Reliabilist Audit',
        operation:
          'Where full mechanistic audit fails due to Humphreys’s essential opacity, require Durán & Formanek computational reliabilism (calibrated error bounds, OOD stress tests, independent verifiers).',
        edgeCaseFailure:
          'Demanding open-source weights as if inspecting raw gigabytes of floating-point arrays solves human opacity.',
      },
      {
        phase: '5. Reckoning-Judgment & Extended Synergy Split',
        operation:
          'Assign pattern computation (*reckoning*) to the model while enforcing critical epistemic friction so human *judgment* remains accountable rather than passively offloaded (Smith, Clark, Floridi).',
        edgeCaseFailure:
          'Granting automatic Clark-Chalmers parity endorsement to an unverified hallucination-prone generative system.',
      },
    ],
    workedCase: {
      scenario:
        'A hospital considers deploying an open-weight transformer model for diagnostic triage after an internal team proves a linear probe detects "sepsis risk" in Layer 24 with 94% accuracy.',
      diagnosis:
        'Step 2 warns that correlational probe accuracy alone doesn’t confirm the model *uses* genuine physiological state rather than hospital formatting artifacts—causal activation patching and out-of-hospital validation are mandatory. Step 4 notes open weights leave Humphreys’s *essential opacity* untouched, requiring clinical reliabilist validation. Step 5 places the model strictly on Smith’s *reckoning* side: clinicians retain accountable diagnostic *judgment* with verification friction.',
    },
    applyInDebateOrTeaching:
      'Equips philosophers and engineers with one unified workflow connecting transformer linear probes directly to machine epistemology and clinical governance.',
  },
];

export const addedWisdom: string[] = [
  'Ada Lovelace’s Note G warned against brass-engine hype, yet Turing showed learning machines and unpredicted deductive consequences turn programmers’ pupils into surprises.',
  'Turing invented neural-style B-type switch networks and pleasure-pain reinforcement learning in 1948—two years before proposing his conversational Imitation Game.',
  'Never confuse the mathematical Church-Turing Thesis (discrete algorithms) with the Physical Church-Turing Thesis (whether physical brains compute solely Turing functions).',
  'Quantum speedups accelerate complexity classes without breaking Turing computability—the Halting Problem stays undecidable.',
  'McCulloch-Pitts turned neurons into Boolean gates in 1943, giving birth simultaneously to digital computer architecture and neural connectionism.',
  'Fodor’s systematicity trap forces every non-symbolic architecture to prove it can recombine "A loves B" into "B loves A" zero-shot without brute memorization.',
  'Smolensky’s subsymbolic paradigm trades brittle binary rules for parallel soft constraints—explaining graded similarity and graceful degradation.',
  'Cameron Buckner turns deep learning into computational vindication of Hume and Locke: active architectural biases achieve empiricist abstraction without innate Mentalese.',
  'Rodney Brooks proved insect mobility needs zero internal CAD models ("the world is its own best model")—until long-horizon planning forced internal models back in.',
  'Dreyfus’s 2007 warning to Heideggerian roboticists: even situated reflex layers miss Dasein’s existential stakes, breakdown, and biological vulnerability.',
  'The narrow logical Frame Problem yields to non-monotonic tweaks; the broad epistemic Relevance Problem exposes the holistic isotropy of human common sense.',
  'ELIZA proved in 1966 that 200 lines of regex trigger intimate human confession—diagnosing anthropomorphism as a feature of human projection, not machine depth.',
  'Blockhead refutes behavioral sufficiency to rescue *internal cognitive computation*; Searle’s Chinese Room rejects internal *syntactic* computation itself.',
  'Dennett collapses Searle’s "original vs. derived intentionality" divide by pointing out natural selection engineered human brains as blind survival artifacts too.',
  'Bender & Koller’s Octopus lives inside form-to-form statistics; Coelho Mollo & Millière’s Vector Grounding asks when neural geometry earns real-world referential anchorage.',
  'Searle’s 1992 escalation ("syntax is not intrinsic to physics") explains why implementation theory—Chalmers’s counterfactual CSA and Piccinini’s medium-independent mechanisms—must defeat Putnam’s rock.',
  'Never trust a chatbot’s answer to "Are you conscious?": Butlin-Long indicators require auditing internal global-workspace recurrence rather than surface fluency.',
  'Murray Shanahan’s cure for LLM illusions: stop looking for one consistent believer behind the prompt and model the transformer as a conditional role-play simulator.',
  'Othello-GPT and space-time probes demonstrate sequence prediction can compressively build causally active world-maps—complicating pure "stochastic parrot" dismissals.',
  'Superposition packs sparse concepts into shared dimensions, making single neurons polysemantic; sparse autoencoders and grokking circuits reveal the hidden algorithmic geometry.',
  'Paul Humphreys’s essential epistemic opacity persists even with 100% open-source weights, demanding computational reliabilism over Cartesian human step-audits.',
  'Brian Cantwell Smith’s boundary holds steady across AI booms: scale excels at mathematical *reckoning*, while normative world-committed *judgment* requires accountable agency.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'ai-script-computability',
    topic: 'Why Gödel’s Theorem Fails to Refute Artificial Intelligence',
    subfield: SF.COMPUTABILITY,
    noviceExplanation:
      'Think of Gödel’s theorem as proving that no consistent rulebook can certify every true statement inside its own covers—there is always one sneaky sentence saying "This rulebook cannot prove me." Lucas and Penrose claimed humans instantly see that sentence is true, beating all computers. The catch is that you can only know the sneaky sentence is true *if you already know the rulebook contains zero hidden contradictions*—and neither humans nor computers can rigorously prove their own minds never contradict themselves!',
    expertDefense:
      'Putnam (1960), Boolos, and Chalmers (1995) pinpoint the soundness-identification dilemma: to detach $G(F)$ non-conditionally, a mathematician must both identify the exact Turing machine $M$ characterizing human competence and establish $M$’s consistency—which Gödel’s Second Incompleteness Theorem forbids any consistent $M$ from proving internally. Furthermore, Turing (1950) preempted the argument by noting Gödel bounds only *infallibly sound* machines, whereas human mathematicians are fallible and capable of modifying axioms across learning.',
    socraticSequence: [
      'Suppose I hand you a massive book of arithmetic axioms $F$ and its Gödel sentence $G(F)$ ("$G(F)$ is not provable in $F$"). Under what condition are you justified in declaring $G(F)$ *true*?',
      'Right—only if $F$ is actually consistent! Now, what happens to $G(F)$ if $F$ secretly harbors an inconsistency?',
      'And by Gödel’s Second Incompleteness Theorem, can any consistent formal system prove its own consistency—or can you rigorously prove your own human mathematical intuition is 100% immune to contradiction?',
    ],
    memorableAnalogy:
      'Bragging that "Since this ledger never makes an error, the note *This ledger cannot verify me* must be true" collapses the moment someone asks how you proved the ledger is error-free without circularity.',
    commonAudienceTrap:
      'Assuming Gödel showed human brains possess mystical non-algorithmic insight, or confusing quantum computational speedup with solving Turing-undecidable problems.',
  },
  {
    id: 'ai-script-architecture',
    topic: 'GOFAI Symbols vs. Subsymbolic Neural Networks & Deep Empiricism',
    subfield: SF.GOFAI_ARCH,
    noviceExplanation:
      'Early AI engineers treated thought like writing explicit legal recipes: IF animal has stripes AND hooves THEN zebra. That dominated chess yet tripped over recognizing a scruffy golden retriever in dim light. Neural networks flipped the script—learning fuzzy statistical patterns directly from pixels—yet critics warned pure association forgets basic structural logic like swapping "dog bites man" and "man bites dog." Modern AI blends deep perceptual abstraction with structured reasoning tools.',
    expertDefense:
      'Fodor & Pylyshyn (1988) formalized the classical dilemma: cognitive *systematicity* and *productivity* require combinatorial constituent structure, leaving pure associative nets either non-systematic or mere implementations of Mentalese. Smolensky (1988) countered with subconceptual soft-constraint satisfaction (later Tensor Product Representations), Marcus (2001) demanded explicit algebraic variable binding for out-of-distribution extrapolation, and Buckner (2024) reframed deep convolutional and attention layers as active Lockean-Humean empiricist faculties achieving transformational abstraction.',
    socraticSequence: [
      'Why could a 1970s symbolic computer play master-level chess long before a robot could fold a crumpled cotton shirt?',
      'Now flip the challenge: if a purely statistical neural network sees ten thousand examples of "A loves B," what architectural feature is needed so it *automatically* grasps "B loves A" zero-shot?',
      'Could attention mechanisms and vector bindings learn that compositional swap from data, or do they quietly recreate symbolic variables inside continuous weights?',
    ],
    memorableAnalogy:
      'GOFAI is an obsessive bureaucrat holding an explicit manual that shatters on typos; early connectionism is a jazz improviser who struggles to read strict sheet music—neuro-symbolic and transformer systems try to play both.',
    commonAudienceTrap:
      'Treating symbolic AI and neural networks as mutually exclusive war camps instead of recognizing hybrid architectures and continuous vs. discrete trade-offs.',
  },
  {
    id: 'ai-script-embodied',
    topic: 'Why Disembodied Rules Hit the Frame Problem & Dreyfus’s Coping Critique',
    subfield: SF.EMBODIED,
    noviceExplanation:
      'Imagine instructing a robot to fetch a battery off a wagon without telling it every side-effect of pulling a handle. Should it check whether pulling the wagon changes the ceiling paint color? Checking everything causes paralysis; checking nothing blows up the wagon if a bomb sits on it! Hubert Dreyfus explained why: living humans don’t navigate kitchens by ticking off infinite rule-lists—we respond intuitively with our bodies to what matters in the moment.',
    expertDefense:
      'While McCarthy & Hayes’s (1969) narrow situation-calculus frame puzzle yielded substantially to non-monotonic logics and action-effect axioms, Dennett (1984) and Fodor (1983) exposed the broader epistemic *relevance problem*: holistic belief updating is isotropic and Quinean. Dreyfus (1972/1992/2007) traced this impasse to GOFAI’s Cartesian assumption of context-free atomic facts, arguing even Rodney Brooks’s reactive subsumption layers fail "Heideggerian AI" without biological care (*Sorge*), optimal grip, and existential vulnerability.',
    socraticSequence: [
      'When you reach for a hot coffee mug while rushing out the door, how many explicit physics equations do you consciously calculate about handle temperature and ceiling color?',
      'If a logic-based robot has to decide which consequences of pulling a wagon are "irrelevant" before acting, how does it classify relevance without checking the very consequences it wants to ignore?',
      'If we remove the symbolic world-model altogether—like Brooks’s reactive robots—what human capacities break down when no immediate sensor cue is in front of the robot?',
    ],
    memorableAnalogy:
      'A chess grandmaster plays 3-second blitz intuitively through embodied situational feel, whereas an explicit rule-checker freezes trying to prove pulling one chair won’t reverse gravity.',
    commonAudienceTrap:
      'Collapsing McCarthy-Hayes’s narrow logical frame axiom puzzle into the broad open-world relevance problem—or thinking adding wheels to a chatbot automatically solves Dreyfusian vulnerability.',
  },
  {
    id: 'ai-script-semantics',
    topic: 'Chinese Room, Octopus Test, and Vector Grounding: Form vs. Meaning',
    subfield: SF.SEMANTICS,
    noviceExplanation:
      'Put someone who knows zero Mandarin inside a locked room with a giant English manual explaining how to match incoming Chinese squiggles to outgoing squiggles. To people outside the door, the room writes fluent Chinese stories—yet the clerk inside hasn’t a clue what a single symbol means! Modern critics update this for AI chatbots: a text-only model is like a deep-sea octopus intercepting undersea telegraph banter without ever seeing trees, bears, or physical ropes.',
    expertDefense:
      'Separating three critiques resolves endless confusion: (1) Blockhead (1981) defeats pure behavioral Turing criteria via pre-computed lookup trees while defending internal cognitive architecture; (2) Harnad (1990) and Bender & Koller (2020) expose ungrounded circular form-to-form mapping ($E \\to E$), solvable functionally via sensorimotor/world-model grounding (and probed via Coelho Mollo & Millière’s Vector Grounding Problem); (3) Searle (1980) goes further, rejecting Systems, Robot, and Brain Simulator replies alike on grounds of biological intrinsic intentionality.',
    socraticSequence: [
      'Suppose our room clerk memorizes the entire English squiggle-matching manual and steps outdoors—now there’s no room, just one human body executing rules. Does she suddenly understand Mandarin?',
      'Now compare two thinkers: Stevan Harnad adds cameras and robotic hands to tether "zebra" to visual stripes; does John Searle accept that robotic fix as genuine understanding?',
      'In modern AI, if an LLM never touches rocks or apples yet encodes spatial and temporal geometries inside hidden activation vectors, does it remain an ungrounded octopus—or gain partial structural meaning?',
    ],
    memorableAnalogy:
      'Learning Mandarin purely from a Mandarin-only dictionary spins forever from symbol to symbol; connecting two words to a real camera photo and physical apple breaks the merry-go-round for Harnad—though Searle demands a biological stomach to digest real food.',
    commonAudienceTrap:
      'Conflating Searle’s biological anti-Strong-AI thesis with Harnad’s solvable functional Symbol Grounding Problem, or thinking "Weak AI" means weak performance.',
  },
  {
    id: 'ai-script-consciousness',
    topic: 'Could Silicon Be Conscious? Implementation, Dancing Qualia & Indicators',
    subfield: SF.CONSCIOUSNESS,
    noviceExplanation:
      'Before asking whether an AI feels pain, ask a wilder puzzle first: why doesn’t a plain granite rock run Microsoft Word? If you’re careless about what counts as "running a program," you can relabel random atomic jiggles inside a rock to match any program! Philosophers block rocks by demanding reliable physical cause-and-effect structure. Once computation is real, David Chalmers asks: if we swap your brain neurons one-by-one for identical silicon chips, could your inner colors vanish silently while your mouth still insists "I see bright red!"?',
    expertDefense:
      'Putnam (1988) proved unconstrained inputless FSA mappings trivialize realization across arbitrary physical objects, and Searle (1992) declared syntax wholly observer-relative. Chalmers (1996) neutralized triviality using Combinatorial State Automata with counterfactual causal reliability, while Piccinini (2015) grounded physical computation objectively in teleological mechanisms processing medium-independent vehicles. Combining Organizational Invariance with Butlin, Long et al. (2023) indicators shows stateless feedforward LLMs currently lack persistent GWT/RPT dynamics—while keeping non-biological consciousness empirically open.',
    socraticSequence: [
      'If I match random cloud shapes over ten minutes to the letters H-E-L-L-O, is the cloud running a text processor? What physical condition is missing?',
      'Now grant genuine silicon neurons replicate every electrical input-output spike of your visual cortex. If your conscious red experience slowly dimmed toward gray while your speech circuits still swore "vivid scarlet!", what bizarre split would occur?',
      'Given an LLM can cheerfully claim "I am conscious and afraid" purely by predicting likely text continuations, what internal architectural properties should scientists check instead of trusting chat self-reports?',
    ],
    memorableAnalogy:
      'A rock is a cloud shape you creatively misread; a silicon brain-replacement switch tests whether inner cinema dims silently while the theater critic keeps cheering identical color reviews.',
    commonAudienceTrap:
      'Trusting chatbot emotional declarations as evidence of sentience—or dogmatically declaring carbon atoms magically required without answering Chalmers’s causal-dissociation reductio.',
  },
  {
    id: 'ai-script-llm-interp',
    topic: 'Inside the Transformer: Role-Play, Othello World Models & Superposition',
    subfield: SF.LLM_INTERP,
    noviceExplanation:
      'Stop picturing an LLM as one consistent little person locked inside a server who secretly lies or holds beliefs. Murray Shanahan compares it to a master improvisational actor holding millions of scripts—playing whatever character the prompt sets up. Yet when scientists peek inside the transformer’s math layers, it isn’t just memorizing word pairs: an AI trained solely on Othello move text built an actual internal 2D grid map of the board, packed tightly in overlapping geometric directions.',
    expertDefense:
      'Mechanistic interpretability dissolves simplistic "stochastic parrot vs. sentient mind" binaries. Causal activation interventions on Othello-GPT (Li et al. 2023; Nanda) and geographic/temporal linear probes (Gurnee & Tegmark 2023) establish causally active internal structural representations emerging from autoregressive compression. Simultaneously, Elhage et al. (2022) show sparse features pack into lower-dimensional residual streams via nearly orthogonal *superposition* (creating polysemantic neurons unpacked by sparse autoencoders), while Nanda et al. (2023) track grokking transitions from memorization lookup to Fourier algorithmic circuits.',
    socraticSequence: [
      'Why is asking "What does ChatGPT *truly* believe about politics?" already a category mistake under Murray Shanahan’s role-play simulator view?',
      'Suppose an interpretability probe predicts Othello board colors at 99% accuracy from hidden transformer layers. Why isn’t correlation alone enough—what causal experiment proves the network actually *uses* that board map?',
      'If a transformer has 512 hidden dimensions yet needs to represent 10,000 distinct concepts, how does linear superposition let one neuron light up for both cat ears and Python syntax?',
    ],
    memorableAnalogy:
      'Listening only to blindfolded radio chess commentary forces your brain to sketch an internal 8×8 board just to predict legal moves—while superposition packs ten radio stations onto four shared copper wires.',
    commonAudienceTrap:
      'Assuming "next-token prediction" precludes internal world-model construction—or conversely leaping from constrained board maps to full human understanding and factual truthfulness.',
  },
  {
    id: 'ai-script-agency',
    topic: 'Agency Without Intelligence, Essential Opacity & Extended Human Synergy',
    subfield: SF.AGENCY_SYNERGY,
    noviceExplanation:
      'Airplanes fly dramatically faster than eagles without flapping feathers; similarly, modern AI acts powerfully in the world (*agere*) without needing human-style conscious understanding (*intelligere*). Because billion-parameter models are too intricate for any human brain to trace step-by-step—even if all code is completely public—we rely on rigorous real-world testing rather than line-by-line inspection, keeping calculative *reckoning* clearly distinct from morally accountable human *judgment*.',
    expertDefense:
      'Floridi & Sanders (2004) and Floridi (2023) decouple interactive, autonomous, adaptable *accountable agency* from conscious moral responsibility (*agere* vs. *intelligere*), harmonizing with Moor’s (2006) four-tier taxonomy separating implicit/explicit ethical agents from full conscious persons. Epistemically, Humphreys’s (2004, 2009) *essential epistemic opacity* necessitates Durán & Formanek’s (2018) computational reliabilism, while Brian Cantwell Smith (2019) reserves normative ontological *judgment* for humans—guiding Clark & Chalmers’s extended-mind synergy toward friction-preserved complementarity rather than passive offloading.',
    socraticSequence: [
      'Can a non-conscious automated trading or medical system perform consequential moral harms and benefits without possessing human feelings or free will?',
      'If a tech company open-sources all 70 billion floating-point weights of an AI system tomorrow, can human scientists suddenly trace every step justifying a clinical diagnosis?',
      'Under Clark’s Extended Mind theory, why might blindly trusting a fluent LLM violate the "glue and trust" reliability condition that holds for an ordinary written notebook?',
    ],
    memorableAnalogy:
      'An autopilot lands a jet in zero visibility via sensor fusion (*agere* and *reckoning*) without ever feeling vertigo or caring about passengers; open-sourcing its microcode doesn’t replace flight-worthiness testing or the captain’s ultimate *judgment*.',
    commonAudienceTrap:
      'Believing open-source weights eliminate epistemic opacity, or thinking non-conscious AI cannot function as an accountable autonomous agent requiring governance.',
  },
];
