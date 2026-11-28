import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
} from '../../../types/philosophy.ts';
import { SF } from './concepts.ts';

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Conservation & Contact Barrier Against Interactionism',
    subfield: SF.DUALISM,
    mechanics:
      'Whenever an immaterial substance or non-physical property purports to redirect spatial brain trajectories, critics confront it with mechanistic contact/momentum transfer (Elisabeth) or modern physical causal closure (Papineau/Kim)—pushing dualists into parallelism, epiphenomenalism, or non-interactive harmony.',
    canonicalExamples: [
      'Princess Elisabeth questioning Descartes’s pineal-gland impulse transfer (1643)',
      'Malebranche shifting causal efficacy wholly to divine occasions (1674)',
      'Huxley relegating consciousness to an inert locomotive steam-whistle (1874)',
    ],
    recognitionCue:
      'Watch for phrases like "unextended soul," "violates conservation," or "one-way causal arrow."',
    teachingHook:
      'Draw a two-arrow loop between Brain and Mind, then erase the upward or downward arrow to show how each dualist mutant solves Elisabeth at a price.',
    linkedConceptIds: [
      'substance-dualism-interaction',
      'occasionalism-preestablished-harmony',
      'epiphenomenalism-huxley-jackson',
    ],
  },
  {
    name: 'The Epistemic Self-Stultification Boomerang',
    subfield: SF.DUALISM,
    mechanics:
      'Theories that solve mind-body interaction by stripping mental states of all physical causal efficacy (epiphenomenalism, extreme illusionism/eliminativism) inadvertently undercut how we can reliably know, remember, or truthfully report those very mental states.',
    canonicalExamples: [
      'Causal-knowledge objections to T.H. Huxley and early Frank Jackson’s epiphenomenalism',
      'Kripke/Putnam critiques asking how zombie reports would identically utter "Pain hurts!"',
      'McKinsey’s reductio questioning how internal states track external content epistemically',
    ],
    recognitionCue:
      'Look for the move: "If X causes zero difference to brain speech centers, how can you non-accidentally believe or talk about X?"',
    teachingHook:
      'Ask students: "If your headache played zero physical role in making you say ‘Ouch,’ why didn’t your mouth stay silent—or say ‘Tickle’?"',
    linkedConceptIds: [
      'epiphenomenalism-huxley-jackson',
      'physical-causal-closure',
    ],
  },
  {
    name: 'Appearance–Reality Split vs. Essential Phenomenal Identity',
    subfield: SF.BEHAVIORISM_IDENTITY,
    mechanics:
      'In ordinary scientific reductions ("heat = molecular motion," "water = H2O"), an intermediary sensory appearance explains away why the identity looks contingent; whenever mind-body critics show a mental kind’s appearance IS its essence (Kripke on pain), the standard a posteriori escape collapses.',
    canonicalExamples: [
      'Arnauld’s hidden-essence triangle objection to Descartes (1641)',
      'Smart’s topic-neutrality isolating pain’s contingent referent (1959)',
      'Kripke’s rigid-designation contrast between Heat/Molecular Motion and Pain/C-fibers (1980)',
    ],
    recognitionCue:
      'Notice comparisons between "water = H2O," "lightning = electrical discharge," and "pain = C-fiber firing."',
    teachingHook:
      'Hold up two cards: "Water = H2O (has a separate watery disguise)" vs. "Pain = C-fibers (no pain-disguise separable from pain itself)."',
    linkedConceptIds: [
      'kripke-modal-rigidity-pain',
      'topic-neutral-translations',
      'conceivability-epistemic-intensions',
    ],
  },
  {
    name: 'The Chauvinism vs. Liberalism Pendulum',
    subfield: SF.FUNCTIONALISM,
    mechanics:
      'Every criterion of mentality swings between excluding genuinely conscious non-human beings ("too chauvinistic," e.g., Type Identity excluding octopuses) and admitting mindless mechanical lookalikes ("too liberal," e.g., Behaviorism admitting Blockhead or Functionalism admitting China Brain).',
    canonicalExamples: [
      'Putnam’s octopus refuting mammalian C-fiber type identity (1967)',
      'Block’s China Brain accusing liberal functionalism of absent qualia (1978)',
      'Blockhead exposing behavioral Turing-test liberalism via canned lookup trees (1981)',
    ],
    recognitionCue:
      'Spot counterexamples using aliens, octopuses, nationwide crowds, or giant lookup tables.',
    teachingHook:
      'Plot theories along a horizontal slider from "Human-Brain Chauvinism" on the left to "Rocks & China-Brains Count" on the right.',
    linkedConceptIds: [
      'type-identity-vs-functionalism',
      'block-china-brain-absent-qualia',
      'blockhead-string-lookup',
    ],
  },
  {
    name: 'Role vs. Filler (Realizer) Ambiguity in Functionalism',
    subfield: SF.FUNCTIONALISM,
    mechanics:
      'Functional role definitions can pick out either the *second-order abstract property* of having some role-playing state (Putnam/Fodor: multiply realizable, threatened by Kim’s exclusion) OR the *first-order physical realizer* occupying that role in humans (Armstrong/Lewis: preserves physical efficacy at the cost of species-relativity).',
    canonicalExamples: [
      'Putnam’s 1967 role functionalism vs. Armstrong’s 1968 causal-realizer materialism',
      'Lewis’s 1972 Ramsey-sentence "mad pain and Martian pain" species-relativity',
      'Kim’s 1998/2005 functional reduction treating mental concepts as second-order designators of first-order physical causes',
    ],
    recognitionCue:
      'Ask immediately: "Does ‘pain’ name the *job description* itself or the *neural employee currently filling that job*?"',
    teachingHook:
      'Use the Presidency analogy: the abstract office (role) vs. the human sitting at the desk (filler).',
    linkedConceptIds: [
      'armstrong-causal-theory-mind',
      'analytic-vs-psychofunctionalism',
      'kim-causal-exclusion',
    ],
  },
  {
    name: 'Dissociating Internal State from External Disposition',
    subfield: SF.BEHAVIORISM_IDENTITY,
    mechanics:
      'Whenever a theory equates mental life with external behavioral patterns or linguistic criteria, philosophers construct double dissociations—inner sensation without outer expression, or outer expression without inner sensation—to prove internal causal architecture is irreducible.',
    canonicalExamples: [
      'Putnam’s Super-Spartans (pain without wincing) & Perfect Actors (wincing without pain)',
      'Strawson’s "Weather-Watchers" lacking motivational action dispositions altogether',
      'Blockhead mimicking intelligent dialogue internally via mindless branching lookup',
    ],
    recognitionCue:
      'Look for paired thought experiments breaking both necessity ("X without Y") and sufficiency ("Y without X").',
    teachingHook:
      'Draw a 2×2 truth table with Inner State (Yes/No) and Behavior (Yes/No); circle the off-diagonal cells!',
    linkedConceptIds: [
      'putnam-super-spartans-perfect-actors',
      'logical-vs-methodological-behaviorism',
      'blockhead-string-lookup',
    ],
  },
  {
    name: 'Circularity in Behaviorist & Memory Reductions',
    subfield: SF.BEHAVIORISM_IDENTITY,
    mechanics:
      'Attempts to reduce a mental concept to non-mental conditions often smuggle the target mental concept back into the analysis’s background conditions—revealing conceptual interdependence (holism of the mental) rather than reductive elimination.',
    canonicalExamples: [
      'Behaviorist dispositional conditionals ("flinches if burned *unless* desiring to hide pain or believing it’s a test")',
      'Joseph Butler’s charge that Lockean "memory" presupposes genuine personal identity (repaired by q-memory)',
      'Davidson’s holistic rationality norms preventing isolated psychophysical bridge laws',
    ],
    recognitionCue:
      'Inspect the *ceteris paribus* clause or "genuine vs. merely apparent" modifier in any reduction formula.',
    teachingHook:
      'Show students that "believing it’s raining = carrying an umbrella" quietly assumes "IF you also *desire* to stay dry and *believe* umbrellas block rain!"',
    linkedConceptIds: [
      'logical-vs-methodological-behaviorism',
      'locke-psychological-memory-criterion',
      'davidson-anomalous-monism',
    ],
  },
  {
    name: 'Counterfactual Constraints Against Trivial Implementation',
    subfield: SF.FUNCTIONALISM,
    mechanics:
      'Purely historical or extensional mappings between physical states and computational/semantic states allow arbitrary objects (walls, rocks, lookup trees) to qualify trivially; defenders rescue non-triviality by requiring robust *counterfactual* causal dependencies.',
    canonicalExamples: [
      'Putnam’s 1988 wall-implements-every-FSA triviality theorem vs. Chalmers’s 1996 counterfactual CSA constraint',
      'Fodor’s Asymmetric Dependence replacing crude causal covariation with counterfactual law dependence',
      'Woodward/List-Menzies interventionist counterfactuals diagnosing proportionate mental causes',
    ],
    recognitionCue:
      'Look for "What would happen if input I2 had occurred instead?" separating real computation/causation from accidental temporal runs.',
    teachingHook:
      'Compare a broken clock right twice a day (extensional match) with a working gear-train (counterfactual responsiveness across inputs).',
    linkedConceptIds: [
      'putnam-triviality-theorem',
      'fodor-disjunction-asymmetric-dependence',
      'yablo-proportionality-interventionism',
    ],
  },
  {
    name: 'The Parity & Coupling Boundary Debate',
    subfield: SF.FUNCTIONALISM,
    mechanics:
      'Extending cognitive-functionalism beyond skull boundaries via the Parity Principle invites the Coupling-Constitution Fallacy objection: philosophers must specify a principled "Mark of the Cognitive" separating constitutive mental parts from mere external tools.',
    canonicalExamples: [
      'Clark & Chalmers’s Inga (biological neurons) vs. Otto (reliably consulted notebook, 1998)',
      'Adams & Aizawa’s demand for intrinsic non-derived representations ("Mark of the Cognitive", 2001)',
      'Rupert’s "hypothesis of embedded cognition" preserving skull-bound cognitive systems coupled to props',
    ],
    recognitionCue:
      'Spot "Otto," "glue and trust," "coupling-constitution fallacy," or "cognitive bloat."',
    teachingHook:
      'Ask: "If Otto’s notebook is part of his mind, is Google Search or your best friend’s phone number part of your mind too?"',
    linkedConceptIds: [
      'clark-chalmers-extended-mind',
      'searle-intrinsic-derived-background',
    ],
  },
  {
    name: 'Modal Escalation Across Supervenience Strengths',
    subfield: SF.MENTAL_CAUSATION,
    mechanics:
      'Because intra-world covariance (weak supervenience) leaves physicalism open to possible zombie worlds, physicalists escalate to cross-world local supervenience (strong)—only for Putnam/Burge externalism to force a further shift to whole-world (global) supervenience.',
    canonicalExamples: [
      'Kim’s 1984 split between Weak (allows zombie twin-worlds) and Strong cross-world supervenience',
      'Putnam’s Twin Earth and Burge’s arthritis refuting *local* strong supervenience for mental content',
      'Karen Bennett & Brian McLaughlin refining Weak vs. Strong Global Supervenience',
    ],
    recognitionCue:
      'Watch carefully for the modal operator placement: `□∀w∀x` (weak) vs. `∀w1∀w2∀x∀y` (strong) vs. whole-world isomorphism (global).',
    teachingHook:
      'Use three concentric circles: One Room (Weak), Individual Across Universes (Strong Local), Entire Universe Snapshot (Global).',
    linkedConceptIds: [
      'weak-strong-global-supervenience',
      'semantic-externalism',
      'burge-social-anti-individualism',
    ],
  },
  {
    name: 'Downward Exclusion vs. Causal Drainage',
    subfield: SF.MENTAL_CAUSATION,
    mechanics:
      'Whenever an exclusion principle disqualifies higher-level properties because lower-level physical realizers are already causally sufficient, the same logic repeats recursively at every lower boundary—threatening to drain causation out of chemistry and biology into a potentially bottomless physics.',
    canonicalExamples: [
      'Jaegwon Kim’s Supervenience/Exclusion Argument targeting non-reductive mental properties (1998)',
      'Ned Block’s Causal Drainage reductio asking why exclusion spares hearts and enzymes (2003)',
      'Kim’s 2005 functional-reduction defense limiting causal drainage while conceding non-functional qualia',
    ],
    recognitionCue:
      'Look for the recursive slide: "If neurons exclude beliefs, then atoms exclude neurons, and quarks exclude atoms..."',
    teachingHook:
      'Stack five dominoes labeled Mind -> Neurons -> Molecules -> Atoms -> Quarks and ask which domino actually pushes anything if Kim’s rule runs unchecked.',
    linkedConceptIds: [
      'kim-causal-exclusion',
      'block-causal-drainage',
      'shoemaker-subset-powers',
    ],
  },
  {
    name: 'Proportionality & Inclusion Replies to Exclusion',
    subfield: SF.MENTAL_CAUSATION,
    mechanics:
      'Rather than competing as rival causal triggers, higher-level mental properties defeat exclusion either constitutively (their causal powers are a proper subset of physical realizers’ powers) or counterfactually (they match the exact grain of difference-making required by the effect).',
    canonicalExamples: [
      'Stephen Yablo’s scarlet vs. red triangle pigeon Sophie ("red" is the proportionate cause, 1992)',
      'Sydney Shoemaker’s Subset View of Causal Powers (determinable/realized inclusion, 2007)',
      'List & Menzies’s Woodwardian interventionist proof that mental causes can outcompete micro-realizers (2009)',
    ],
    recognitionCue:
      'Notice determinable/determinate analogies ("crimson vs. red," "triangle vs. equilateral") or interventionist counterfactual sensitivity.',
    teachingHook:
      'Hold up a scarlet triangle and ask: "Did the pigeon peck because it was *scarlet* (would burgundy have stopped her?) or because it was *red*?"',
    linkedConceptIds: [
      'shoemaker-subset-powers',
      'yablo-proportionality-interventionism',
      'kim-causal-exclusion',
    ],
  },
  {
    name: 'Definitional Shifting in Hempel’s Dilemma',
    subfield: SF.MENTAL_CAUSATION,
    mechanics:
      'Any metaphysical thesis anchored to an empirical science faces a pincer: anchoring to *present* theory makes it demonstrably incomplete/false, while anchoring to *ideal future* theory makes it unconstrained—unless defined negatively (*via negativa*) by excluding fundamental mentality.',
    canonicalExamples: [
      'Carl Hempel’s original formulation against reductive physicalism (1969)',
      'Tim Crane & D.H. Mellor’s "There is No Question of Physicalism" (1990)',
      'Barbara Montero & David Papineau’s *via negativa* definition ("no fundamental mental ultimates")',
    ],
    recognitionCue:
      'Look for the two-horned trap: "Current physics is false; future physics is open-ended."',
    teachingHook:
      'Ask: "If 24th-century physicists add ‘conscious-ons’ to string theory to explain brains, did physicalism win—or did panpsychism steal the label?"',
    linkedConceptIds: [
      'hempels-dilemma-physicalism',
      'physical-causal-closure',
      'russellian-neutral-monism',
    ],
  },
  {
    name: 'Symmetry-Breaking for Misrepresentation',
    subfield: SF.INTENTIONALITY,
    mechanics:
      'Pure causal/informational tracking cannot distinguish truth from error because both veridical objects and misidentified lookalikes cause tokening; naturalistic semantics always requires an asymmetry—historical selection (Millikan/Dretske) or counterfactual nomic dependency (Fodor)—to privilege the true cause.',
    canonicalExamples: [
      'Fodor’s Disjunction Problem ("horse ∨ cow-on-dark-night") solved by Asymmetric Dependence (1987)',
      'Millikan’s biological Proper Functions distinguishing frog fly-snaps from lead-BB errors (1984)',
      'Dretske’s distinction between mere nomic indication and teleologically recruited structuring causes (1988)',
    ],
    recognitionCue:
      'Spot "Disjunction Problem," "frog snapping at BBs," "cow on a dark night," or "how error becomes possible."',
    teachingHook:
      'Write `X -> M` and `Y -> M` on the board; ask "Why does M mean X rather than (X or Y)?" Every naturalized semantics offers a different symmetry-breaker.',
    linkedConceptIds: [
      'fodor-disjunction-asymmetric-dependence',
      'dretske-structuring-triggering-causes',
    ],
  },
  {
    name: 'Synchronic Internalism vs. Historical-Causal Externalism (Swampman)',
    subfield: SF.INTENTIONALITY,
    mechanics:
      'Duplicate thought experiments test whether mental content depends solely on present brain/phenomenal structure (internalism, Fodorian syntax, Phenomenal Intentionality) or constitutively requires past causal/evolutionary interaction with the world (Millikan, Dretske, Davidson).',
    canonicalExamples: [
      'Davidson’s lightning-formed Swampman lacking causal history & triangulation (1987)',
      'Millikan’s Swampman lacking evolutionary Proper Functions vs. synchronic functionalists',
      'Phenomenal Intentionality (Horgan & Tienson) insisting Swampman shares identical conscious/intentional states',
    ],
    recognitionCue:
      'Look for "instantaneous physical twin," "lightning in a swamp," or "no evolutionary history."',
    teachingHook:
      'Contrast Zombies (identical physics, minus consciousness) with Swampman (identical physics & consciousness, minus historical ancestry).',
    linkedConceptIds: [
      'davidson-swampman-triangulation',
      'phenomenal-intentionality-program',
      'dretske-structuring-triggering-causes',
    ],
  },
  {
    name: 'The Direction-of-Fit Normative Flip',
    subfield: SF.INTENTIONALITY,
    mechanics:
      'Two intentional states with identical propositional content behave asymmetrically under mismatch with reality: mind-to-world states (beliefs, perceptions) incur epistemic fault and must revise to fit the world; world-to-mind states (desires, intentions) direct action to reshape the world.',
    canonicalExamples: [
      'Anscombe’s detective-vs-shopper grocery list mismatch (1957)',
      'Searle’s systematic classification of Intentional states and speech acts (1983)',
      'Debates over hybrid "besires" (evaluative/moral perceptions carrying both directions simultaneously)',
    ],
    recognitionCue:
      'Ask: "When the representation and the world disagree, which one is supposed to change?"',
    teachingHook:
      'Draw two arrows between Mind and World—`Mind => World` (fix belief) vs. `World => Mind` (fix reality/cart).',
    linkedConceptIds: [
      'anscombe-direction-of-fit',
      'searle-intrinsic-derived-background',
    ],
  },
  {
    name: 'The Armchair Self-Knowledge vs. Externalism Pinch',
    subfield: SF.EXTERNALISM,
    mechanics:
      'Holding that external environment/community fixes thought content AND that thinkers know their own thoughts from an armchair creates an apparent deductive bridge to knowing empirical external facts from the armchair—forcing theorists to reject inner-scan introspection or restrict warrant transmission.',
    canonicalExamples: [
      'McKinsey’s 3-line deduction of H2O existence from thinking "water is wet" (1991)',
      'Boghossian’s Slow-Switching teleportation puzzle defeating comparative discrimination (1989)',
      'Burge’s non-observational cogito self-verifying thoughts & Wright/Davies warrant-transmission failure',
    ],
    recognitionCue:
      'Spot "privileged access," "armchair knowledge of H2O," "slow switching," or "transmission of epistemic warrant."',
    teachingHook:
      'Explain why an "inner eye" fails externalism (inner eyes can’t tell Earth H2O from Twin Earth XYZ), whereas Burge’s *nested cogito* carries its content directly.',
    linkedConceptIds: [
      'mckinsey-boghossian-self-knowledge-puzzle',
      'burge-davidson-first-person-authority',
      'burge-social-anti-individualism',
    ],
  },
  {
    name: 'Transitivity & Branching Destruction of Identity',
    subfield: SF.PERSONAL_IDENTITY,
    mechanics:
      'Because numerical identity (`=`) is strictly transitive and one-to-one, any survival criterion built on non-transitive links (direct memory) or potentially branching relations (split brain hemispheres, teletransporter duplicates) breaks logical identity unless patched or abandoned for Relation R.',
    canonicalExamples: [
      'Thomas Reid’s Brave Officer breaking Locke’s direct-memory transitivity (1785)',
      'Derek Parfit’s double-hemisphere fission separating survival-value (Relation R) from `=` (1984)',
      'David Lewis’s 4D overlapping-person worms attempting to restore transitivity',
    ],
    recognitionCue:
      'Look for `A = B`, `B = C`, yet `A ≠ C` (Reid) or `A -> B` and `A -> C` where `B ≠ C` (fission).',
    teachingHook:
      'Write `Lefty = Original` and `Righty = Original` -> therefore `Lefty = Righty` (Contradiction! Two separate guys in one room!).',
    linkedConceptIds: [
      'locke-psychological-memory-criterion',
      'parfit-relation-r-fission',
      'olson-animalism-vs-williams',
    ],
  },
  {
    name: 'Framing Flip & Too-Many-Thinkers Body Challenges',
    subfield: SF.PERSONAL_IDENTITY,
    mechanics:
      'Psychological theories of personhood face two complementary pressures: first-person bodily vulnerability flips intuitive verdicts under torture-framing (Williams), while the biological organism in your chair forces dual-thinker multiplication unless you identify with the animal (Olson).',
    canonicalExamples: [
      'Bernard Williams’s body-exchange vs. memory-erasure torture framing flip (1970)',
      'Eric Olson’s Thinking-Animal / Too-Many-Thinkers argument and Fetus/PVS arguments (1997)',
      'Lynne Rudder Baker’s Constitution View answering Olson without reducing person to animal',
    ],
    recognitionCue:
      'Watch for "there are two thinkers in your chair," "permanent vegetative state," or "erase your memories before torturing your body."',
    teachingHook:
      'Point at a student’s chair: "If there’s a human animal here thinking with a healthy brain, and *you* aren’t that animal, who is the second thinker?"',
    linkedConceptIds: [
      'olson-animalism-vs-williams',
      'parfit-relation-r-fission',
      'lowe-noncartesian-substance-dualism',
    ],
  },
  {
    name: 'Deviant Causation & Counterfactual Sourcehood in Agency',
    subfield: SF.PERSONAL_IDENTITY,
    mechanics:
      'Simply stating "belief + desire caused bodily movement" fails to capture intentional action or free moral responsibility whenever the causal pathway runs through a rogue mechanism (nervous trembling) or avoids alternative possibilities via an unactivated intervener (Black/Jones).',
    canonicalExamples: [
      'Davidson’s nervous mountain climber accidentally dropping his partner (1973)',
      'Harry Frankfurt’s Black/Jones unactivated brain-chip counterexample to PAP (1969)',
      'Frankfurt’s Willing vs. Unwilling Addict separating endorsed second-order volitions from wantons (1971)',
    ],
    recognitionCue:
      'Notice "caused in the wrong way" (deviant chain) or "chip never activated because the agent chose willingly" (Frankfurt).',
    teachingHook:
      'Test every causal theory of action with the Nervous Climber: did the desire cause the drop? Yes. Was it intentional? No—the causation bypassed rational guidance!',
    linkedConceptIds: [
      'frankfurt-hierarchical-volitions-cases',
      'davidson-anomalous-monism',
      'anscombe-direction-of-fit',
    ],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'epistemology',
    targetSuiteTitle: 'Epistemology',
    bridgeConcept: 'Armchair Self-Knowledge, Other Minds & Epistemic Closure',
    structuralParallel:
      'McKinsey’s externalism paradox directly deploys epistemic closure and warrant transmission debates from skepticism, while Mill’s Other Minds and Dretske’s information-theoretic semantics mirror reliabilist tracking.',
    keyContrast:
      'Epistemology focuses on perceptual justification against external-world skepticism, whereas Philosophy of Mind concentrates on first-person authority over our *own* thought contents under Twin-Earth/social externalism.',
    teachingBridge:
      'Pair McKinsey’s 3-step argument alongside Moorean anti-skeptical closure in Epistemology to show identical warrant-transmission rules operating across both subfields.',
  },
  {
    targetSuiteId: 'philosophy-of-ai',
    targetSuiteTitle: 'Philosophy of AI',
    bridgeConcept: 'Turing Tables, Blockhead, Chinese Room & Implementation',
    structuralParallel:
      'Putnam’s machine functionalism, Fodor’s Mentalese syntax, Block’s China Brain/Blockhead, Searle’s intrinsic-vs-derived intentionality, and Putnam’s triviality theorem form the exact conceptual engine of Philosophy of AI.',
    keyContrast:
      'Philosophy of Mind tests functionalism across biological/alien brains and qualia metaphysics, whereas Philosophy of AI evaluates computational architectures, LLMs, and symbol grounding in engineered artifacts.',
    teachingBridge:
      'Trace directly how Block’s 1981 lookup-tree Blockhead prefigures modern debates over whether large statistical token predictors understand meaning or merely mimic syntax.',
  },
  {
    targetSuiteId: 'philosophy-of-science',
    targetSuiteTitle: 'Philosophy of Science',
    bridgeConcept: 'Special Sciences Autonomy, Bridge Laws & Interventionist Causation',
    structuralParallel:
      'Fodor’s anti-reductionism ("Special Sciences"), Hempel’s Dilemma about ideal physics, and Woodward/List-Menzies’s interventionist reply to Kim directly mirror general philosophy of science debates on Nagel reduction and causal explanation.',
    keyContrast:
      'Philosophy of Science covers physics-to-chemistry-to-biology reduction broadly, whereas Philosophy of Mind encounters unique normative rationality barriers (Davidson’s anomalism) and subjective qualia obstacles (Kripke).',
    teachingBridge:
      'Use Fodor’s Gresham’s Law / economics analogy to connect mental multiple realizability with broader philosophy of biology and special-science autonomy.',
  },
  {
    targetSuiteId: 'recent-philosophy',
    targetSuiteTitle: 'Recent Philosophy',
    bridgeConcept: 'Parfit’s Reductionism, Kripkean Rigidity & Wittgensteinian Criteria',
    structuralParallel:
      'Kripke’s *Naming and Necessity*, Davidson’s *Anomalous Monism* and *Triangulation*, Wittgenstein’s Private Language passages, Parfit’s *Reasons and Persons*, and Frankfurt’s volitions stand at the intersection of recent analytic philosophy and mind.',
    keyContrast:
      'Recent Philosophy surveys semantic, metaethical, and political consequences of these thinkers, while Philosophy of Mind drills into their mind-body, content-individuation, and mental-causation mechanics.',
    teachingBridge:
      'Link Kripke’s treatment of "Water = H2O" in Recent Philosophy directly to his Lecture III modal disanalogy for "Pain = C-fiber firing."',
  },
  {
    targetSuiteId: 'ethics',
    targetSuiteTitle: 'Ethics & Metaethics',
    bridgeConcept: 'Frankfurt Cases, Second-Order Volitions & Direction of Fit',
    structuralParallel:
      'Frankfurt’s 1969/1971 papers anchor both moral responsibility/compatibilism in Ethics and hierarchical personhood in Philosophy of Mind, while Anscombe’s Direction of Fit underpins Humean vs. anti-Humean moral psychology.',
    keyContrast:
      'Ethics evaluates blameworthiness, desert, and practical normativity, while Philosophy of Mind analyzes the causal-structural architecture of volitions, deviant causal chains, and beliefs/desires.',
    teachingBridge:
      'Show students how Anscombe’s *Intention* (1957) simultaneously revolutionized philosophy of action/mind and revived modern virtue ethics!',
  },
  {
    targetSuiteId: 'logic',
    targetSuiteTitle: 'Logic & Hetuvidya',
    bridgeConcept: 'Referential Opacity, Rigid Designation & Ramsey Sentences',
    structuralParallel:
      'Chisholm’s intensional opacity tests, Lewis’s Ramsey-sentence existential quantification over theoretical roles, and Kripke’s modal rigidity apply formal modal and predicate logic straight to mental phenomena.',
    keyContrast:
      'Logic studies formal semantics and modal validity abstractly, whereas Philosophy of Mind uses opacity and rigidity as diagnostic tests distinguishing mental aboutness and phenomenal essence from physical extension.',
    teachingBridge:
      'Use `□(Water = H2O)` vs. failure of substitutivity in `S believes Tully is wise` to demonstrate modal/intensional logic at work inside mind debates.',
  },
  {
    targetSuiteId: 'western-philosophy',
    targetSuiteTitle: 'Western Philosophy',
    bridgeConcept: 'Cartesian Dualism, Occasionalism, Leibnizian Harmony & Locke’s Identity',
    structuralParallel:
      'Early modern rationalists and empiricists (Descartes, Elisabeth, Malebranche, Leibniz, Locke, Butler, Reid) forged the exact vocabulary of substance, interaction, parallelism, and personal continuity still debated today.',
    keyContrast:
      'Western Philosophy situates these thinkers inside theological, metaphysical, and political history, whereas Philosophy of Mind abstracts their arguments as live logical moves against physicalism and functionalism.',
    teachingBridge:
      'Show how Malebranche’s critique of mind-body causal necessity directly foreshadowed Hume’s general skepticism about necessary causal connections.',
  },
  {
    targetSuiteId: 'indian-philosophy',
    targetSuiteTitle: 'Indian Philosophy',
    bridgeConcept: 'Purusha–Prakriti Dualism, Manas vs. Atman & Buddhist Anatta vs. Parfit',
    structuralParallel:
      'Indian darshanas examine mind-matter dualism without Cartesian assumptions (Samkhya separates subtle material *buddhi/manas* cognition from pure *purusha* witness-awareness), while Buddhist *anatta* (non-self) parallels Parfit’s Reductionism.',
    keyContrast:
      'Descartes places thoughts, sensations, and intellect inside an immaterial *res cogitans*, whereas Samkhya and Nyaya classify cognitive states (*buddhi*, *manas*) on the natural/material side—distinct from pure witness *purusha* or *atman*.',
    teachingBridge:
      'Use Samkhya’s placement of *intellect* inside *prakriti* (material nature) to show Western students that the Cartesian mind-body map is only one historical partition!',
  },
  {
    targetSuiteId: 'phenomenology',
    targetSuiteTitle: 'Phenomenology',
    bridgeConcept: 'Brentano’s Legacy, Phenomenal Intentionality & Anti-Intellectualist Skills',
    structuralParallel:
      'Husserl launched phenomenology directly from Brentano’s intentionality; Searle’s Background, Ryle’s knowing-how, and Phenomenal Intentionality (Horgan/Tienson/Kriegel) converge deeply with Heidegger and Merleau-Ponty.',
    keyContrast:
      'Analytic Philosophy of Mind models intentionality primarily through third-person naturalized semantics and causal theories, whereas Phenomenology inspects first-person noetic-noematic constitution and embodied *corps propre*.',
    teachingBridge:
      'Compare Searle’s pre-intentional *Background* ("know-how prior to rules") with Merleau-Ponty’s motor intentionality and Heidegger’s absorbed *Zuhandenheit*.',
  },
  {
    targetSuiteId: 'social-philosophy',
    targetSuiteTitle: 'Social Philosophy',
    bridgeConcept: 'Burge’s Linguistic Deference, Triangulation & Extended Social Memory',
    structuralParallel:
      'Burge’s social anti-individualism ("arthritis"), Davidson’s communicative triangulation, and socially extended memory (e.g., coupled spouses or communal artifacts) tie individual mental content to social norms and institutions.',
    keyContrast:
      'Social Philosophy investigates collective agency, institutions, and epistemic injustice, whereas Philosophy of Mind probes how communal linguistic norms penetrate individual skull-bound beliefs and self-knowledge.',
    teachingBridge:
      'Ask students: "If Burge is right that my private medical beliefs depend on medical experts’ norms, can individual psychology ever be wholly autonomous from social institutions?"',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'trap-substance-vs-property-dualism',
    trapName: 'The Cartesian Blanket Trap',
    subfield: SF.DUALISM,
    severity: 'Classic',
    confusedPair: 'Substance Dualism (Descartes) vs. Property Dualism (Broad, Chalmers)',
    whySmartLearnersFallForIt:
      'Both reject reductive physicalism and talk about irreducible mental reality.',
    exactDistinction:
      'Substance dualism posits an immaterial *thing* (res cogitans) capable of existing apart from any body; property dualism accepts only *one* physical substance (the brain/body) while maintaining it bears irreducible non-physical mental properties.',
    primarySourceDisproof:
      'Descartes, Meditations VI (two distinct substances) vs. David Chalmers, The Conscious Mind (1996, Ch. 4: naturalistic property dualism).',
    quickDiagnosticTest:
      'Ask: "Can the mind survive bodily annihilation as a separate non-physical entity?" Yes for Cartesian substance dualism; not necessarily for naturalistic property dualism.',
    argueToExposeIt:
      'Point out that calling Chalmers a "Cartesian dualist" misses that he explicitly endorses one physical world governed by fundamental psychophysical property-laws.',
  },
  {
    id: 'trap-occasionalism-vs-harmony',
    trapName: 'The Two-Clocks Conflation',
    subfield: SF.DUALISM,
    severity: 'Subtle',
    confusedPair: 'Malebranche’s Occasionalism vs. Leibniz’s Pre-Established Harmony',
    whySmartLearnersFallForIt:
      'Both deny finite mind-body transeunt causation and invoke God to explain mind-body correlation.',
    exactDistinction:
      'In Malebranche’s occasionalism, God intervenes *on every single occasion* (each pinprick or volition) to produce the matching effect; in Leibniz’s pre-established harmony, God synchronized mind and body *once at creation* like two flawless clocks requiring zero ongoing intervention.',
    primarySourceDisproof:
      'Malebranche, Search After Truth VI.2.3 (continual divine efficacy) vs. Leibniz, "New System" (1695, postscript of the two clocks).',
    quickDiagnosticTest:
      'Ask: "Does Leibniz think God reaches in continuously to convert bodily impacts into sensations?" No—Leibniz explicitly criticized occasionalism as invoking a perpetual miracle (*deus ex machina*).',
    argueToExposeIt:
      'Quote Leibniz’s famous clock metaphor: occasionalism keeps the clockmaker adjusting the hands every second; pre-established harmony builds two clocks so accurate they match forever without touching.',
  },
  {
    id: 'trap-epiphenomenalism-vs-neutral-monism',
    trapName: 'The One-Way vs. Zero-Hierarchy Confusion',
    subfield: SF.DUALISM,
    severity: 'Subtle',
    confusedPair: 'Epiphenomenalism (Huxley) vs. Neutral Monism (James, Russell)',
    whySmartLearnersFallForIt:
      'Both reject traditional two-way Cartesian interactionism while acknowledging physical science.',
    exactDistinction:
      'Epiphenomenalism privileges physical brain processes as causally sovereign while demoting consciousness to a one-way powerless byproduct; Neutral Monism treats *neither* physical matter nor mental experience as fundamental, deriving both symmetrically from one neutral stuff.',
    primarySourceDisproof:
      'T.H. Huxley (1874, steam whistle byproduct) vs. Bertrand Russell, Analysis of Mind (1921, neutral percepts ordered under physical vs. psychological laws).',
    quickDiagnosticTest:
      'Ask: "Is physical matter ontologically primary over mind?" Yes in Huxley’s epiphenomenalism; no in James/Russell’s neutral monism.',
    argueToExposeIt:
      'Remind the speaker that Neutral Monism refuses to treat physical particles as more basic than experience—making both relational constructs out of a neutral base.',
  },
  {
    id: 'trap-lowe-vs-descartes',
    trapName: 'The Disembodied Dualist Fallacy',
    subfield: SF.DUALISM,
    severity: 'Lethal',
    confusedPair: 'Cartesian Substance Dualism vs. E.J. Lowe’s Non-Cartesian Substance Dualism',
    whySmartLearnersFallForIt:
      'The phrase "substance dualism" immediately triggers the textbook image of an unextended ghost in the pineal gland.',
    exactDistinction:
      'Lowe explicitly rejects Descartes’s wholly unextended disembodied soul; he argues the conscious *person* (subject of experience) is a distinct embodied psychological substance possessing physical attributes derivatively while differing from the biological animal in persistence and individuation conditions.',
    primarySourceDisproof:
      'E.J. Lowe, Subjects of Experience (1996), Ch. 1–2 ("Non-Cartesian Substance Dualism").',
    quickDiagnosticTest:
      'Ask: "Must a substance dualist hold that the subject of experience lacks spatial location or physical properties?" Lowe answers explicitly no.',
    argueToExposeIt:
      'Compare the bronze statue vs. lump of bronze: distinct substances with different persistence conditions that nonetheless occupy the exact same region of space.',
  },
  {
    id: 'trap-logical-vs-methodological-behaviorism',
    trapName: 'The Ryle-Skinner Collapse Trap',
    subfield: SF.BEHAVIORISM_IDENTITY,
    severity: 'Classic',
    confusedPair: 'Ryle/Hempel’s Logical Behaviorism vs. Watson/Skinner’s Methodological/Radical Behaviorism',
    whySmartLearnersFallForIt:
      'Both are labeled "behaviorism" and reject private Cartesian introspection as scientific or conceptual bedrock.',
    exactDistinction:
      'Logical behaviorism is a *semantic/conceptual* thesis about what mental terms mean (multi-track behavioral dispositions or verification-sentence translations); methodological behaviorism is an *empirical scientific* rule restricting lab psychology to observable stimulus-response data without offering a conceptual analysis of English mental vocabulary.',
    primarySourceDisproof:
      'Gilbert Ryle, The Concept of Mind (1949, logical grammar/category mistakes) vs. B.F. Skinner, Science and Human Behavior (1953, operant conditioning science).',
    quickDiagnosticTest:
      'Ask: "Does this author claim ‘pain’ *means* a behavioral disposition, or merely that lab psychology shouldn’t invoke unobservable inner variables?"',
    argueToExposeIt:
      'Point out that Ryle actually allowed silent thinking and twinges as dispositional/episodic idioms—his quarry was Descartes’s logical *category mistake*, not Skinnerian rat-lever reinforcement schedules.',
  },
  {
    id: 'trap-wittgenstein-behaviorist',
    trapName: 'The Wittgenstein-Is-a-Behaviorist Trap',
    subfield: SF.BEHAVIORISM_IDENTITY,
    severity: 'Lethal',
    confusedPair: 'Wittgenstein’s Private Language / Beetle critique vs. Logical Behaviorism ("pain = wincing")',
    whySmartLearnersFallForIt:
      'Wittgenstein denies that "pain" gets its meaning from a wholly private inner object ("the beetle drops out") and stresses outward pain-behavior criteria.',
    exactDistinction:
      'In Philosophical Investigations §§304–308, Wittgenstein explicitly *rejects* being called a behaviorist ("It is not a something, but not a nothing either!"); he rejects only the Cartesian/empiricist grammatical picture of naming a private inner object independently of shared public criteria, while affirming the sharp real difference between agony and mere acting.',
    primarySourceDisproof:
      'Ludwig Wittgenstein, Philosophical Investigations (1953), §§293, 304, 307–308 ("Are you not really a behaviorist in disguise?").',
    quickDiagnosticTest:
      'Ask: "Does Wittgenstein claim pain IS just behavioral dispositions or nothing inner at all?" No—he rejects the ' + "'inner object and name'" + ' grammar, not felt suffering.',
    argueToExposeIt:
      'Cite §304 verbatim: Wittgenstein explicitly says rejecting the private-object model does NOT equate pain with pain-behavior ("if I speak of a fiction, then it is of a grammatical fiction").',
  },
  {
    id: 'trap-kripke-analytic-identity',
    trapName: 'The Contingent-Means-Non-Identical Misreading of Kripke',
    subfield: SF.BEHAVIORISM_IDENTITY,
    severity: 'Lethal',
    confusedPair: 'Kripke’s modal rigidity critique vs. claiming all identities must be analytic/a priori',
    whySmartLearnersFallForIt:
      'Kripke attacks Smart’s "contingent identity" of pain and C-fiber firing, making it sound like Kripke thinks "pain = C-fibers" fails just because we discover it scientifically.',
    exactDistinction:
      'Kripke *invented* the defense of necessary a posteriori scientific identities ("Heat = molecular motion," "Water = H2O")! His actual point is that *because* rigid identities are necessary, Smart cannot retreat to "contingent identity"; and *unlike* heat/molecular motion, pain cannot blame a contingent intermediary sensation for why C-fibers without pain still appear possible.',
    primarySourceDisproof:
      'Saul Kripke, Naming and Necessity (1980), Lecture III, pp. 148–155.',
    quickDiagnosticTest:
      'Ask: "Does Kripke reject ‘Water = H2O’ because scientists discovered it empirically?" No—he affirms it as *necessary a posteriori*, and shows why pain breaks that template.',
    argueToExposeIt:
      'Force the interlocutor to explain Kripke’s exact *Heat vs. Pain* contrast: heat has a contingent phenomenal disguise; pain IS its own phenomenal feel.',
  },
  {
    id: 'trap-smart-analytic-synonymy',
    trapName: 'The Synonymy-Identity Trap',
    subfield: SF.BEHAVIORISM_IDENTITY,
    severity: 'Classic',
    confusedPair: 'Smart’s empirical Type Identity vs. claiming "pain" and "C-fiber firing" mean the same thing',
    whySmartLearnersFallForIt:
      'If two expressions name the exact same thing ("pain = C-fibers"), learners assume they must be synonymous definitions.',
    exactDistinction:
      'Place and Smart carefully distinguish *identity of reference* from *identity of meaning (synonymy)*: just as "lightning" does not *mean* "atmospheric electrical discharge" (Aristotle knew about lightning without knowing electricity), "pain" expresses a topic-neutral report that empirically refers to a brain state.',
    primarySourceDisproof:
      'J.J.C. Smart, "Sensations and Brain Processes" (1959), Objections 1–4.',
    quickDiagnosticTest:
      'Ask: "Can an ancient Greek know she has an afterimage without knowing anything about neurons?" Yes—proving Smart rejects semantic synonymy.',
    argueToExposeIt:
      'Remind them of Place’s "Morning Star = Evening Star" and "Lightning = Electrical Discharge": empirical co-reference without dictionary synonymy.',
  },
  {
    id: 'trap-role-vs-filler-functionalism',
    trapName: 'The Functionalism-Excludes-Identity Trap',
    subfield: SF.FUNCTIONALISM,
    severity: 'Lethal',
    confusedPair: 'Role Functionalism (Putnam/Fodor) vs. Filler/Realizer Functionalism (Armstrong/Lewis)',
    whySmartLearnersFallForIt:
      'Textbooks typically introduce functionalism exclusively as Putnam’s refutation of Type Identity.',
    exactDistinction:
      'Putnam identifies pain with the *second-order functional role* itself (hence not identical to C-fibers); Armstrong and David Lewis use functional-role Ramsey definitions specifically to *identify* pain (in humans) with the *first-order physical realizer* filling that role—reconciling functional analysis with physical reduction!',
    primarySourceDisproof:
      'David Lewis, "Psychophysical and Theoretical Identifications" (1972) & "Mad Pain and Martian Pain" (1980) vs. Putnam (1967).',
    quickDiagnosticTest:
      'Ask: "Is pain the *office/role* or the *occupant filling the office*?" Occupant = Armstrong/Lewis type/species-identity; Office = Putnam/Fodor.',
    argueToExposeIt:
      'Cite Lewis’s "Mad Pain": Lewis literally defends Type-Physicalism ("pain = C-fibers in humans") *using* analytic functionalism!',
  },
  {
    id: 'trap-china-brain-vs-chinese-room',
    trapName: 'The Twin-China Thought-Experiment Swap',
    subfield: SF.FUNCTIONALISM,
    severity: 'Classic',
    confusedPair: 'Ned Block’s China Brain (1978) vs. John Searle’s Chinese Room (1980)',
    whySmartLearnersFallForIt:
      'Both involve China/Chinese and argue against functionalist or computational models of mind.',
    exactDistinction:
      'Block’s **China Brain** organizes one billion Chinese citizens on radios to replicate brain function in order to attack *functionalism about phenomenal qualia* (Absent Qualia); Searle’s **Chinese Room** locks one non-Chinese speaker inside a room manipulating Chinese symbols via syntax rules in order to attack *Strong AI / computationalism about semantic understanding* (syntax ≠ semantics).',
    primarySourceDisproof:
      'Ned Block, "Troubles with Functionalism" (1978) vs. John Searle, "Minds, Brains, and Programs" (1980).',
    quickDiagnosticTest:
      'Ask: "Is the thought experiment testing *raw felt experience (qualia)* via brain-scale substitution, or *semantic linguistic understanding* via rule-book symbol shuffling?"',
    argueToExposeIt:
      'Note that Searle’s Room has only ONE person following syntactic rules (targeting Strong AI semantics), whereas Block’s China Brain distributes a whole connectome across a billion people (targeting qualia).',
  },
  {
    id: 'trap-blockhead-vs-chinese-room',
    trapName: 'The Blockhead-Targets-Computation Trap',
    subfield: SF.FUNCTIONALISM,
    severity: 'Subtle',
    confusedPair: 'Ned Block’s Blockhead (anti-behaviorism) vs. Searle’s Chinese Room (anti-computationalism)',
    whySmartLearnersFallForIt:
      'Both imagine mechanical systems passing conversational tests without real thought.',
    exactDistinction:
      'Blockhead uses an unthinking canned lookup tree to defeat *pure behavioral/Turing-test* definitions and *defend* internal computational/functional architecture ("how outputs are generated internally matters!"); Searle’s Chinese Room argues *even genuine internal rule-governed symbol computation* still misses intrinsic semantics.',
    primarySourceDisproof:
      'Ned Block, "Psychologism and Behaviorism" (1981) vs. Searle (1980).',
    quickDiagnosticTest:
      'Ask: "Would replacing the lookup tree with a genuine compositional mental grammar satisfy Block?" Yes (for intelligence)! Would it satisfy Searle? No (still pure syntax).',
    argueToExposeIt:
      'Highlight the irony: Blockhead actually *defends* cognitivist/computational internalism against black-box Turing behaviorism, whereas Searle attacks cognitivism itself.',
  },
  {
    id: 'trap-semantic-vs-extended-externalism',
    trapName: 'The Passive-vs-Active Externalism Blur',
    subfield: SF.FUNCTIONALISM,
    severity: 'Classic',
    confusedPair: 'Putnam/Burge Semantic Externalism vs. Clark & Chalmers’s Active Extended Mind',
    whySmartLearnersFallForIt:
      'Both insist "the mind isn’t trapped wholly inside the skull."',
    exactDistinction:
      'Putnam/Burge externalism is *historical/semantic*: distant H2O or linguistic experts help fix the *meaning/content* of thoughts whose causal vehicles can sit wholly inside the brain; Clark & Chalmers’s Extended Mind is *active/vehicle externalism*: external artifacts like Otto’s notebook participate right now as *constitutive physical parts* of cognitive memory processing.',
    primarySourceDisproof:
      'Andy Clark & David Chalmers, "The Extended Mind" (1998, Section 1 explicitly contrasting passive Putnam/Burge externalism with active coupled externalism).',
    quickDiagnosticTest:
      'Ask: "Does the external item have to be causally coupled in real time to drive immediate action?" Yes for Clark & Chalmers; no for Putnam’s distant H2O.',
    argueToExposeIt:
      'Point out Section 1 of Clark & Chalmers (1998): they explicitly distinguish their "active externalism" from Putnam/Burge’s "passive externalism" in the opening pages!',
  },
  {
    id: 'trap-weak-vs-strong-supervenience',
    trapName: 'The Intra-World Supervenience Blindspot',
    subfield: SF.MENTAL_CAUSATION,
    severity: 'Lethal',
    confusedPair: 'Weak Supervenience vs. Strong Supervenience vs. Global Supervenience',
    whySmartLearnersFallForIt:
      'All three translate verbally into "No mental difference without a physical difference."',
    exactDistinction:
      'Weak supervenience checks *only within a single possible world*—meaning a physical duplicate of our world filled wholly with painless zombies satisfies weak supervenience! Strong supervenience binds *individuals across all possible worlds* (excluding zombies yet colliding with Twin Earth). Global supervenience binds *whole worlds across possible worlds* (rescuing physicalism + externalism).',
    primarySourceDisproof:
      'Jaegwon Kim, "Concepts of Supervenience" (1984) & Supervenience and Mind (1993).',
    quickDiagnosticTest:
      'Test: "If World 2 is an exact physical copy of World 1 except nobody feels consciousness in World 2, is Weak Supervenience violated?" No! (Each world internally matches P -> M).',
    argueToExposeIt:
      'Show the formal modal trap: Weak supervenience lacks the outer cross-world quantifier (`□∀w` holds intra-world consistency, not cross-world physical determination).',
  },
  {
    id: 'trap-exclusion-solves-by-supervenience',
    trapName: 'The Supervenience-Saves-Causation Trap',
    subfield: SF.MENTAL_CAUSATION,
    severity: 'Lethal',
    confusedPair: 'Thinking supervenience rescues mental causation vs. Kim’s proof that supervenience triggers exclusion',
    whySmartLearnersFallForIt:
      '"If pain supervenes tightly on brain states, of course pain causes wincing!"',
    exactDistinction:
      'Kim explicitly *assumes* Mind-Body Supervenience as Premise 2 of his Exclusion Argument! Precisely because mental M must have a physical supervenience base P, and physical causal closure guarantees P already suffices for effect `P*`, M gets squeezed out as redundant unless M = P or causal powers combine non-competitively (Shoemaker/Yablo).',
    primarySourceDisproof:
      'Jaegwon Kim, Mind in a Physical World (1998), Ch. 2 ("The Supervenience Argument").',
    quickDiagnosticTest:
      'Check: "Is supervenience Kim’s *conclusion*, his *opponent*, or his *premise*?" It is literally his Premise!',
    argueToExposeIt:
      'Notice Kim originally called the argument "The Supervenience Argument" precisely because supervenience creates the causal squeeze.',
  },
  {
    id: 'trap-hempel-dilemma-refutes-science',
    trapName: 'The Anti-Science Misreading of Hempel’s Dilemma',
    subfield: SF.MENTAL_CAUSATION,
    severity: 'Subtle',
    confusedPair: 'Hempel’s Dilemma (problem defining "physicalism") vs. skepticism toward empirical physics itself',
    whySmartLearnersFallForIt:
      'Saying "current physics is incomplete/false" sounds like attacking science.',
    exactDistinction:
      'Hempel’s Dilemma is a *philosophical/semantic challenge* to formulating the metaphysical thesis "Everything is physical"—not an attack on physics’ empirical success! Moreover, *via negativa* physicalists resolve it by defining physical reality fundamentally as *non-mental* entities.',
    primarySourceDisproof:
      'Tim Crane & D.H. Mellor (1990) vs. Barbara Montero (1999, "via negativa").',
    quickDiagnosticTest:
      'Ask: "Does Hempel’s Dilemma question Newton/quantum mechanics, or question what philosophers mean by ‘the physical’?" Strictly the philosophical definition.',
    argueToExposeIt:
      'Point out that *via negativa* physicalism requires zero prophecy about 25th-century equations—it merely asserts fundamental reality contains no basic irreducible mental/phenomenal properties.',
  },
  {
    id: 'trap-chisholm-opacity-sufficient',
    trapName: 'The Modal-Opacity Overreach Trap',
    subfield: SF.INTENTIONALITY,
    severity: 'Subtle',
    confusedPair: 'Referential opacity as a diagnostic clue vs. an airtight sufficient condition for mentality',
    whySmartLearnersFallForIt:
      'Chisholm introduces linguistic criteria explicitly to capture Brentano’s Thesis ("mark of the mental").',
    exactDistinction:
      'Non-mental modal contexts ("Necessarily 9 > 7" is true, yet substituting co-referential "the number of major planets" yields the falsehood "Necessarily the number of major planets > 7") ALSO exhibit referential opacity! Thus opacity marks intensional contexts broadly rather than cleanly isolating mental states from alethic modality.',
    primarySourceDisproof:
      'W.V.O. Quine, Word and Object (1960) & Chisholm’s own subsequent revisions.',
    quickDiagnosticTest:
      'Test: "Is ‘Necessarily 9 is greater than 7’ a psychological belief attribution?" No, yet co-referential substitution still fails!',
    argueToExposeIt:
      'Plug in Quine’s classic `9` vs. `number of planets` modal puzzle to show physical/mathematical necessity already breaks naive substitution.',
  },
  {
    id: 'trap-asymmetric-vs-teleosemantics',
    trapName: 'The Two-Naturalisms Conflation',
    subfield: SF.INTENTIONALITY,
    severity: 'Subtle',
    confusedPair: 'Fodor’s Asymmetric Dependence vs. Millikan’s Teleosemantics',
    whySmartLearnersFallForIt:
      'Both are leading 1980s naturalistic solutions to Fodor’s Disjunction Problem.',
    exactDistinction:
      'Fodor’s Asymmetric Dependence is strictly *synchronic and counterfactual/nomic* (ignoring Darwinian ancestry, so even Swampman could satisfy counterfactual laws); Millikan’s Teleosemantics is strictly *diachronic and historical-biological* (grounding meaning and error in ancestral evolutionary selection / Proper Functions, denying thought to Swampman).',
    primarySourceDisproof:
      'Jerry Fodor, Psychosemantics (1987, Ch. 4) & A Theory of Content (1990) vs. Ruth Millikan (1984, 1989).',
    quickDiagnosticTest:
      'Run the Swampman test: Does an instantaneous lightning duplicate lacking ancestors still have determinate content? Fodorian nomic asymmetry says yes; Millikan’s teleosemantics says no.',
    argueToExposeIt:
      'Highlight Fodor’s famous disdain for evolutionary biosemantics ("Mother Nature selects frogs for catching little black flies—or anything nutritious nearby!"), contrasting history with counterfactual law asymmetry.',
  },
  {
    id: 'trap-pip-vs-tye-representationalism',
    trapName: 'The Representationalism Arrow Reversal',
    subfield: SF.INTENTIONALITY,
    severity: 'Lethal',
    confusedPair: 'Externalist Representationalism (Tye/Dretske) vs. Phenomenal Intentionality (Horgan/Tienson/Kriegel)',
    whySmartLearnersFallForIt:
      'Both claim consciousness and intentionality are deeply unified ("phenomenal character and intentional content go together").',
    exactDistinction:
      'They push in **opposite explanatory directions**: Tye/Dretske reduce *qualia* to externalist causal *tracking intentionality* (`Causal Tracking -> Phenomenal Feel`, making Swampman qualia-less in Dretske’s view); Phenomenal Intentionality grounds *original intentionality* in *phenomenal consciousness* (`Phenomenal Feel -> Original Intentionality`, granting Swampman/BIVs genuine narrow intentionality).',
    primarySourceDisproof:
      'Michael Tye, Ten Problems of Consciousness (1995) vs. Terence Horgan & John Tienson (2002) and Uriah Kriegel (2013).',
    quickDiagnosticTest:
      'Ask: "Does a newly created Brain-in-a-Vat / Swampman possess genuine intentionality right now?" Tye/Dretske (pure tracking externalists) say no/doubtful; PIP says emphatically yes.',
    argueToExposeIt:
      'Draw the two arrows explicitly (`External Tracking => Consciousness` vs. `Consciousness => Original Aboutness`)—they are mirror-image opponents!',
  },
  {
    id: 'trap-mckinsey-disproves-externalism',
    trapName: 'The Armchair-Refutation Fallacy on McKinsey',
    subfield: SF.EXTERNALISM,
    severity: 'Subtle',
    confusedPair: 'McKinsey’s incompatibility puzzle vs. proving externalism means we cannot know our thoughts',
    whySmartLearnersFallForIt:
      'If externalism + armchair self-knowledge entails an absurd armchair proof of H2O, learners assume externalism immediately refutes self-knowledge.',
    exactDistinction:
      'McKinsey presents an *inconsistent triad* (Armchair Self-Knowledge, Armchair Externalism, Warrant Transmission). Externalists like Burge, Davies, and Wright dissolve the paradox either by rejecting warrant transmission across `P, P->Q |- Q` (because self-knowledge presupposes external grounding without *proving* it) or by noting Burge’s social externalism requires only concept-sharing possibilities rather than verifying specific H2O samples.',
    primarySourceDisproof:
      'Tyler Burge (1988); Martin Davies (1998); Crispin Wright (2000) replying to Michael McKinsey (1991).',
    quickDiagnosticTest:
      'Check: "Does Burge claim you can deduce the existence of H2O from your armchair?" No—only that your second-order cogito judgment inherits whatever content your first-order thought has.',
    argueToExposeIt:
      'Show that McKinsey’s puzzle mirrors Dretske/Wright’s failure of warrant transmission in Moore’s hands-vs-BIV proof ("I have hands; if hands exist, I’m not a handless BIV; therefore I’m not a BIV").',
  },
  {
    id: 'trap-locke-vs-parfit-direct-memory',
    trapName: 'The Brave-Officer Blindspot',
    subfield: SF.PERSONAL_IDENTITY,
    severity: 'Classic',
    confusedPair: 'Locke’s direct conscious memory vs. Neo-Lockean overlapping psychological continuity (Parfit)',
    whySmartLearnersFallForIt:
      'Both tie personal identity across time to psychology rather than body or soul.',
    exactDistinction:
      'Direct-memory theories break logical transitivity in Thomas Reid’s Brave Officer case (Old General remembers Officer, Officer remembers Boy, General forgets Boy -> General ≠ Boy). Parfit and Shoemaker replace *direct* memory connectedness with *overlapping chains* of strong connectedness (psychological continuity) plus quasi-memory (to avoid Butler’s circularity).',
    primarySourceDisproof:
      'Thomas Reid, Essays on the Intellectual Powers of Man (1785), Essay III.6 vs. Derek Parfit, Reasons and Persons (1984), Ch. 10.',
    quickDiagnosticTest:
      'Test: "Can a 70-year-old be psychologically continuous with an 8-year-old she has completely forgotten?" Under direct memory, no; under Parfit’s overlapping chains, yes.',
    argueToExposeIt:
      'Draw the 3-node Brave Officer timeline (`Boy -- Officer -- General`) and trace why overlap saves transitivity until branching fission hits.',
  },
  {
    id: 'trap-second-order-desire-vs-volition',
    trapName: 'The Second-Order Desire vs. Volition Trap',
    subfield: SF.PERSONAL_IDENTITY,
    severity: 'Classic',
    confusedPair: 'Frankfurt’s second-order *desire* vs. second-order *volition*',
    whySmartLearnersFallForIt:
      'Both are second-order attitudes directed toward first-order desires.',
    exactDistinction:
      'A psychotherapist who wants to *experience* what a heroin craving feels like purely out of clinical curiosity (without wanting the craving to move him to inject heroin!) has a *second-order desire* without a *second-order volition*. Only a *second-order volition*—wanting a first-order desire to actually constitute one’s effective *will* leading to action—makes someone a morally responsible person rather than a wanton.',
    primarySourceDisproof:
      'Harry Frankfurt, "Freedom of the Will and the Concept of a Person" (1971), Section I–II.',
    quickDiagnosticTest:
      'Use Frankfurt’s own therapist case: "He wants to *have* the desire for heroin, yet emphatically does *not* want that desire to move him to take heroin—does he have a second-order volition for the drug?" No!',
    argueToExposeIt:
      'Recall Frankfurt’s exact distinction between "wanting to have a desire X" and "wanting desire X to *be my will*."',
  },
  {
    id: 'trap-frankfurt-pap-determinism',
    trapName: 'The Black-Intervened Trap in Frankfurt Cases',
    subfield: SF.PERSONAL_IDENTITY,
    severity: 'Subtle',
    confusedPair: 'Black’s chip staying dormant (Frankfurt case) vs. Black’s chip actively forcing Jones',
    whySmartLearnersFallForIt:
      'Learners hear "brain chip eliminating alternative possibilities" and picture the chip actively hijacking Jones’s choice.',
    exactDistinction:
      'If Black’s chip actually fires and overrides Jones, Jones is *not* responsible (ordinary manipulation!). The entire genius of Frankfurt’s counterexample is that the chip *remains wholly inactive and causally idle* because Jones chooses Candidate A entirely on his own—proving lack of alternatives alone doesn’t excuse an uncoerced actual choice.',
    primarySourceDisproof:
      'Harry Frankfurt, "Alternate Possibilities and Moral Responsibility" (1969, Case of Black and Jones4).',
    quickDiagnosticTest:
      'Ask: "In the actual sequence where Jones votes for A, did Black’s neural device send a single impulse?" Zero impulses—that’s why Jones stays responsible!',
    argueToExposeIt:
      'Emphasize that Black’s chip is a *counterfactual backup*, not an *actual trigger*—if it ever activates, the Frankfurt counterexample breaks.',
  },
];
