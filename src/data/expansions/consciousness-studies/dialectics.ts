import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
  TeachingScript,
} from '../../../types/philosophy.ts';
import { SF } from './concepts.ts';

export const addedChains: ConceptualChain[] = [
  {
    id: 'chain-kripke-to-type-b-impasse',
    title: 'Kripke’s Rigidity → Chalmers’s 2D Zombies → Phenomenal Concept Strategy → Master Argument',
    subfield: SF.hardProblemModal,
    arcSummary:
      'Traces how modal anti-physicalism evolved from Kripke’s rigid designator critique through Chalmers’s 2D framework to the Type-B Phenomenal Concept defense and Chalmers’s Master Argument counter-strike.',
    synthesisTakeaway:
      'Every stage in modal philosophy of consciousness revolves around whether conceptual isolation (phenomenal vs. physical concepts) can absorb conceivability without admitting an extra metaphysical realm.',
    linkedConceptIds: [
      'kripke-modal-argument',
      'modal-argument-2d-semantics',
      'phenomenal-concept-strategy',
      'balog-constitutional-quotationalism',
      'meta-problem-of-consciousness',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Rigid Identity Asymmetry',
        thinkerOrText: 'Saul Kripke, Naming and Necessity (1980)',
        claim:
          'Unlike "heat = molecular motion," "pain = C-fiber firing" cannot dismiss apparent contingency via a deceptive superficial appearance, because feeling like pain IS pain.',
        transitionWhy:
          'Invited physicalists to explain why phenomenal concepts behave differently from ordinary natural-kind terms.',
      },
      {
        stepNumber: 2,
        label: '2D Intension Machinery',
        thinkerOrText: 'David Chalmers, The Conscious Mind (1996) & 2D Argument (2009)',
        claim:
          'Distinguishing 1-intension from 2-intension shows ideal zombie conceivability (P & ~Q) establishes 1-possibility, which collapses into 2-possibility when physical/phenomenal intensions coincide.',
        transitionWhy:
          'Left physicalists needing an explanation for how P & ~Q could be ideally conceivable yet metaphysically impossible.',
      },
      {
        stepNumber: 3,
        label: 'Phenomenal Concept Shield',
        thinkerOrText: 'Brian Loar (1990/1997) & David Papineau (2002)',
        claim:
          'First-person recognitional/quotational concepts pick out brain states directly with zero a priori inferential links to neuroscientific concepts, blocking the conceivability-to-possibility inference.',
        transitionWhy:
          'Prompted scrutiny over whether physically explainable concepts can explain our substantive qualitative surprise.',
      },
      {
        stepNumber: 4,
        label: 'Constitutional Refinement',
        thinkerOrText: 'Katalin Balog (2012)',
        claim:
          'A token phenomenal concept literally incorporates the physical brain state itself as its mode of presentation, accounting for intimate cognitive acquaintance without dualism.',
        transitionWhy:
          'Tested directly by Chalmers’s Master Argument regarding zombie concept-tokens.',
      },
      {
        stepNumber: 5,
        label: 'The Master Argument Dilemma',
        thinkerOrText: 'David Chalmers (2007, 2018)',
        claim:
          'Either physical facts fully explain our phenomenal concepts (so zombies share them, failing to explain our epistemic gap), or they do not (refuting physicalism directly).',
        transitionWhy:
          'Sets the stage for the Meta-Problem debate between Type-A Illusionists and Russellian Monists.',
      },
    ],
  },
  {
    id: 'chain-mary-evolution-arc',
    title: 'Mary’s Room → Ability & Acquaintance → PCS → Jackson’s Representationalist Conversion',
    subfield: SF.maryPhysicalism,
    arcSummary:
      'Follows the forty-year dialectic ignited by Frank Jackson’s color-deprived neuroscientist—from anti-physicalist triumph through non-propositional replies to Jackson’s dramatic reversal.',
    synthesisTakeaway:
      'The Knowledge Argument’s fate turns on whether knowing "what it is like" involves a new non-physical object of acquaintance, a new mode of accessing physical states, or pure representational engagement.',
    linkedConceptIds: [
      'jackson-knowledge-argument',
      'ability-vs-acquaintance-hypothesis',
      'phenomenal-concept-strategy',
      'robomary-and-nida-rumelin-marianna',
      'epiphenomenalism-phenomenal-judgment',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'The Black-and-White Room',
        thinkerOrText: 'Frank Jackson (1982, 1986)',
        claim:
          'Complete physical omniscience about color neurobiology still leaves Mary learning something new ("what red looks like") upon stepping outside—refuting physicalism.',
        transitionWhy:
          'Challenged physicalists to explain Mary’s undeniable post-exit shift without admitting non-physical facts.',
      },
      {
        stepNumber: 2,
        label: 'Non-Factual Know-How',
        thinkerOrText: 'Laurence Nemirow (1980) & David Lewis (1988)',
        claim:
          'Mary gains practical skills (imagining, recognizing, remembering red), not new propositional "knowing-that."',
        transitionWhy:
          'Countered by cases where subjects lack imaginative ability yet know what red feels like while experiencing it, and by Nida-Rümelin’s Marianna.',
      },
      {
        stepNumber: 3,
        label: 'Objectual Acquaintance & New Guise',
        thinkerOrText: 'Earl Conee (1994) & Brian Loar (1990)',
        claim:
          'Mary gains direct acquaintance with—or a novel first-person phenomenal concept of—neural states she already knew third-personally.',
        transitionWhy:
          'Forced anti-physicalists to embrace epiphenomenalism or defend non-physical property acquaintance.',
      },
      {
        stepNumber: 4,
        label: 'Type-A Denial (RoboMary)',
        thinkerOrText: 'Daniel Dennett (2006)',
        claim:
          'A truly physically omniscient Mary would already compute her own V4 red-state beforehand and never be fooled by a blue banana.',
        transitionWhy:
          'Pushed realists and Jackson himself to examine the causal mechanics of phenomenal judgment.',
      },
      {
        stepNumber: 5,
        label: 'Jackson’s Representationalist Turn',
        thinkerOrText: 'Frank Jackson, "Mind and Illusion" (2003)',
        claim:
          'Epiphenomenal qualia render our knowledge of them inexplicable; sensory experience is thoroughly representational, placing Mary in a new causal-representational relation to physical properties.',
        transitionWhy:
          'Demonstrated how causal-epistemic worries about epiphenomenalism drive physicalist representationalism.',
      },
    ],
  },
  {
    id: 'chain-overflow-to-no-report',
    title: 'Sperling Grid → P > A Overflow → Fridge-Light Critique → No-Report Paradigms',
    subfield: SF.accessOverflow,
    arcSummary:
      'Connects classical 1960 psychophysics to modern adversarial neuroimaging over whether phenomenal consciousness exceeds working-memory access.',
    synthesisTakeaway:
      'Separating experience itself from the machinery of verbal report transformed consciousness research from button-press correlations to physiological no-report designs.',
    linkedConceptIds: [
      'block-p-vs-a',
      'sperling-overflow-vs-partial-awareness',
      'inattentional-and-change-blindness',
      'no-report-paradigms',
      'lamme-recurrent-processing-theory',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Partial-Report Baseline',
        thinkerOrText: 'George Sperling (1960)',
        claim:
          'Observers exposed to a 12-letter grid report only ~4 freely, yet accurately recall any random row when cued right after offset.',
        transitionWhy:
          'Prompted philosophical debate over whether pre-cue iconic storage is conscious or unconscious.',
      },
      {
        stepNumber: 2,
        label: 'Phenomenal Overflow Hypothesis',
        thinkerOrText: 'Ned Block (1995, 2007)',
        claim:
          'Sensory cortex sustains all 12 specific letter experiences phenomenally (P-richness), overflowing the 4-slot prefrontal bottleneck of Access consciousness.',
        transitionWhy:
          'Challenged Global Workspace models that equate consciousness strictly with global broadcast.',
      },
      {
        stepNumber: 3,
        label: 'Partial Awareness & Fridge-Light Reply',
        thinkerOrText: 'Sid Kouider et al. (2010) & Cohen/Dennett (2011)',
        claim:
          'Subjects consciously experience only low-level generic "letter-ness" until post-cue attention elevates unconscious iconic details into full identification.',
        transitionWhy:
          'Created an empirical stalemate because traditional experiments always relied on post-stimulus reports.',
      },
      {
        stepNumber: 4,
        label: 'Local Sensory Recurrence',
        thinkerOrText: 'Victor Lamme (2006)',
        claim:
          'Electrophysiology shows feedback loops inside posterior sensory cortex generate phenomenology before prefrontal broadcast occurs.',
        transitionWhy:
          'Motivated experimentalists to measure consciousness without requiring overt button-press tasks.',
      },
      {
        stepNumber: 5,
        label: 'No-Report Paradigm Isolation',
        thinkerOrText: 'Tsuchiya, Wilke, Frässle & Lamme (2015)',
        claim:
          'Tracking optokinetic nystagmus or pupil dilation during binocular rivalry strips out prefrontal report/decision activity, testing core sensory NCCs cleanly.',
        transitionWhy:
          'Reshaped the experimental protocols adopted in the COGITATE adversarial collaboration.',
      },
    ],
  },
  {
    id: 'chain-first-to-higher-to-same-order',
    title: 'Transparency (FOR) → Mental Paint → HOT / HOP / Dispositional → Same-Order Self-Awareness',
    subfield: SF.representationalHot,
    arcSummary:
      'Maps the architectural tug-of-war among naturalistic representational theories over whether consciousness lies outward in world-directed content, upward in meta-thoughts, or reflexively within one unified act.',
    synthesisTakeaway:
      'Each theory repairs the signature pathology of its neighbor—transparency defeats sense-data yet struggles with blur/Inverted Earth, HOT solves subliminal states yet risks empty meta-thoughts, and Same-Order unites them via peripheral self-representation.',
    linkedConceptIds: [
      'first-order-transparency-panic',
      'block-mental-paint-vs-prinz-air',
      'rosenthal-transitivity-and-hot',
      'hop-vs-dispositional-hot',
      'self-representational-same-order',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'First-Order Transparency',
        thinkerOrText: 'Gilbert Harman (1990), Fred Dretske (1995) & Michael Tye (1995)',
        claim:
          'Introspection reveals only external represented qualities ("blue ocean"), showing qualia reduce to poised, abstract, non-conceptual first-order intentional content (PANIC).',
        transitionWhy:
          'Confronted Block’s counterexamples of blurriness, phosphenes, and Inverted Earth.',
      },
      {
        stepNumber: 2,
        label: 'Internalist Paint & Attentional Gating',
        thinkerOrText: 'Ned Block (2003) & Jesse Prinz (2012)',
        claim:
          'Experience contains non-representational medium qualities ("mental paint/latex"), or requires gamma-attended intermediate 2.5D representations (AIR) to become conscious.',
        transitionWhy:
          'Invited Higher-Order theorists to demand *why* an unattended or non-self-monitored state could ever feel like anything for a subject.',
      },
      {
        stepNumber: 3,
        label: 'Extrinsic Higher-Order Thought & Inner Sense',
        thinkerOrText: 'David Rosenthal (2005) & William Lycan (1996)',
        claim:
          'By the Transitivity Principle, an unconscious first-order perception becomes conscious only when targeted by an assertoric HOT (Rosenthal) or quasi-perceptual scanner (Lycan).',
        transitionWhy:
          'Triggered objections over cognitive overload in infants/animals and "targetless/empty" HOTs.',
      },
      {
        stepNumber: 4,
        label: 'Dispositionalist & Wide-Intrinsicality Revisions',
        thinkerOrText: 'Peter Carruthers (2000) & Rocco Gennaro (2012)',
        claim:
          'Carruthers shifts to dispositional Theory-of-Mind availability ("dual content"), while Gennaro folds the HOT internally into the conscious mental complex.',
        transitionWhy:
          'Paved the way toward unifying target and meta-awareness inside a single mental state.',
      },
      {
        stepNumber: 5,
        label: 'Same-Order Self-Representationalism',
        thinkerOrText: 'Uriah Kriegel (2009) & Dan Zahavi (2005)',
        claim:
          'Every conscious state represents the external object focally and itself peripherally ("for-me-ness") as one indivisible act—echoing Brentano, Sartre, and Dharmakirti.',
        transitionWhy:
          'Avoids extrinsic targetless-HOT puzzles while respecting subjective mineness.',
      },
    ],
  },
  {
    id: 'chain-neuro-empirical-clash',
    title: 'Global Ignition (GNW) & Interoception (Seth) vs. IIT Axioms, PCI, Unfolding & COGITATE',
    subfield: SF.neuroScientific,
    arcSummary:
      'Traces modern empirical consciousness science from clinical bedside biomarkers and computational predictive models to the formal mathematical and adversarial clashes testing GNW against IIT.',
    synthesisTakeaway:
      'Competing neural theories locate consciousness differently—fronto-parietal broadcast vs. posterior causal integration vs. visceral predictive regulation—and adversarial tests force sharper empirical demarcation.',
    linkedConceptIds: [
      'global-neuronal-workspace',
      'gnw-ignition-and-p3b',
      'seth-friston-interoceptive-beast-machine',
      'iit-axioms-and-exclusion',
      'unfolding-argument-aaronson-cogitate',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Fronto-Parietal Ignition (GNW)',
        thinkerOrText: 'Bernard Baars (1988) & Stanislas Dehaene (2014)',
        claim:
          'Unconscious sensory sweeps become conscious solely upon crossing a non-linear threshold into sustained prefrontal-parietal global broadcast (~300 ms, P3b).',
        transitionWhy:
          'Leaves open why broadcast correlates with subjective feeling and faces posterior-only no-report critiques.',
      },
      {
        stepNumber: 2,
        label: 'Interoceptive Predictive Selfhood',
        thinkerOrText: 'Antonio Damasio (1999) & Anil Seth (2021)',
        claim:
          'Consciousness evolved primarily as homeostatic predictive inference ("controlled hallucination" & Beast Machine), anchoring perception in living visceral regulation.',
        transitionWhy:
          'Highlights embodied biology while leaving abstract causal structure metrics undefined.',
      },
      {
        stepNumber: 3,
        label: 'Phenomenological Axioms & Clinical PCI',
        thinkerOrText: 'Giulio Tononi (2004/2014/2023) & Casali/Massimini (2013)',
        claim:
          'Deriving physical postulates from five experiential axioms yields Φ_max in a posterior cortical hot zone and bedside TMS-EEG complexity (PCI) tracking coma/anesthesia.',
        transitionWhy:
          'Provoked mathematical and falsifiability counter-attacks due to IIT’s strict anti-functionalism.',
      },
      {
        stepNumber: 4,
        label: 'Formal Mathematical & Epistemic Stress Tests',
        thinkerOrText: 'Scott Aaronson (2014) & Doerig et al. (2019)',
        claim:
          'Inactive XOR logic grids exhibit massive Φ (challenging sufficiency), while unfolding recurrent circuits into Φ=0 feedforward twins yields identical behavioral reports (challenging testability).',
        transitionWhy:
          'Underscored the need for pre-registered head-to-head empirical neuroimaging tests.',
      },
      {
        stepNumber: 5,
        label: 'COGITATE Adversarial Collaboration',
        thinkerOrText: 'Cogitate Consortium (Melloni, Mudrik, Pitts et al., 2023/2025)',
        claim:
          'Pre-registered iEEG/MEG/fMRI tests found sustained posterior content/connectivity consistent with IIT while challenging prefrontal offset ignition predicted by GNW—producing nuanced setbacks for both.',
        transitionWhy:
          'Demonstrates rigorous adversarial falsification across competing neuroscientific paradigms.',
      },
    ],
  },
  {
    id: 'chain-panpsychism-dialectic',
    title: 'Russellian Structuralism → Micropsychism → Combination Problem → Panqualityism & Cosmopsychism',
    subfield: SF.panpsychismMonism,
    arcSummary:
      'Follows the internal evolution of Type-F Russellian Monism as theorists attempt to secure physics’ missing intrinsic nature without succumbing to James’s Combination Problem.',
    synthesisTakeaway:
      'Solving brute physical emergence by placing experience at the base of reality immediately shifts the explanatory burden onto mereological combination or cosmic decombination.',
    linkedConceptIds: [
      'russell-eddington-quiddity-structuralism',
      'strawson-panpsychism',
      'constitutive-vs-emergent-panpsychism',
      'combination-problem-three-dimensions',
      'panqualityism-unexperienced-qualia',
      'cosmopsychism-and-decombination',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Physics’ Relational Gap',
        thinkerOrText: 'Bertrand Russell (1927) & Arthur Eddington (1928)',
        claim:
          'Physics characterizes matter solely mathematically and relationally, leaving intrinsic categorical quiddities unspecified.',
        transitionWhy:
          'Opened a non-dualist metaphysical slot for intrinsic experiential reality inside fundamental physics.',
      },
      {
        stepNumber: 2,
        label: 'Anti-Emergence Realistic Monism',
        thinkerOrText: 'Galen Strawson (2006)',
        claim:
          'Because experience cannot emerge ex nihilo from wholly non-experiential stuff, fundamental physical ultimates must themselves carry experientiality.',
        transitionWhy:
          'Forced panpsychists to choose between constitutive grounding and emergentist macro-laws.',
      },
      {
        stepNumber: 3,
        label: 'Constitutive Causation vs. Combination Barrier',
        thinkerOrText: 'William James (1890) & David Chalmers (2015/2016)',
        claim:
          'Constitutive micropsychism preserves physical causal closure, yet collides with Subject-Summing, the Quality Palette Problem, and Structural Grain.',
        transitionWhy:
          'Spurred two distinct internal escapes: dropping micro-subjects or flipping bottom-up to top-down.',
      },
      {
        stepNumber: 4,
        label: 'Non-Subjective Panqualityism',
        thinkerOrText: 'Sam Coleman (2014)',
        claim:
          'Attributes unexperienced qualitative properties ("panqualities") rather than little conscious subjects to particles, avoiding subject-summing altogether.',
        transitionWhy:
          'Critics objected that unfelt qualities struggle to explain how subjectivity emerges from organization.',
      },
      {
        stepNumber: 5,
        label: 'Priority Cosmopsychism',
        thinkerOrText: 'Philip Goff (2017) & Nagasawa/Wager (2017)',
        claim:
          'Treats the entire cosmos as the single fundamental conscious whole from which localized human subjects differentiate—trading Combination for Decombination.',
        transitionWhy:
          'Connects contemporary analytic metaphysics directly with classical Indian non-dual consciousness models.',
      },
    ],
  },
  {
    id: 'chain-indian-consciousness-dialectic',
    title: 'Samkhya Purusha-Prakriti → Advaita Sakshi → Nyaya Anuvyavasaya vs. Dignaga Svasamvedana → Shaiva Vimarsha',
    subfield: SF.indianTraditions,
    arcSummary:
      'Maps the classical millennium-long Indian philosophical dialectic over whether consciousness is passive dualistic witness, non-dual self-luminous ground, other-cognized mental event, momentary reflexive self-cognition, or dynamic self-reflective freedom.',
    synthesisTakeaway:
      'South Asian traditions anticipated—and in several respects out-argued—modern splits between cognitive access, passive qualia, higher-order thought, and same-order pre-reflective awareness.',
    linkedConceptIds: [
      'samkhya-purusha-prakriti-reflection',
      'advaita-sakshi-chaitanya',
      'svaprakashatva-vs-paraprakashatva',
      'buddhist-svasamvedana-debate',
      'kashmir-shaivism-prakasha-vimarsha',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Functional Cognition Inside Matter',
        thinkerOrText: 'Ishvarakrishna, Samkhyakarika (c. 4th c. CE)',
        claim:
          'All perception, memory, intellect (Buddhi), and ego-sense belong to insentient Prakriti; plural Purushas are purely inactive witness consciousness reflected in luminous sattva.',
        transitionWhy:
          'Left dualists facing how plural detached witnesses avoid non-duality and how mere proximity triggers reflection.',
      },
      {
        stepNumber: 2,
        label: 'Non-Dual Self-Luminous Witness',
        thinkerOrText: 'Adi Shankara & Vidyaranya, Panchadasi',
        claim:
          'One undivided self-luminous Witness (Sakshi / Turiya) shines indifferently across waking, dreaming, and deep sleep without itself modifying into changing mental vrittis.',
        transitionWhy:
          'Provoked realist Nyaya and Mimamsa schools to question whether any cognition is intrinsically self-illuminating.',
      },
      {
        stepNumber: 3,
        label: 'Other-Illumination vs. Regress',
        thinkerOrText: 'Gautama / Gangesha (Nyaya) vs. Citsukha (Advaita)',
        claim:
          'Nyaya holds first-order cognition reveals only external pots and requires a distinct second-order cognition (anuvyavasaya) to be known; Advaita replies this triggers infinite regress (anavastha).',
        transitionWhy:
          'Parallel epistemological debates arose inside Buddhist logic regarding momentary mental episodes.',
      },
      {
        stepNumber: 4,
        label: 'Reflexive Svasamvedana & Madhyamaka Critique',
        thinkerOrText: 'Dignaga / Dharmakirti vs. Candrakirti / Shantideva',
        claim:
          'Dignaga’s Memory Argument holds every fleeting cognition reflexively intuits itself like a lamp; Madhyamaka counters that a sword cannot cut itself and memory works inferentially.',
        transitionWhy:
          'Kept alive the core tension between static/momentary witness and genuine active subjectivity.',
      },
      {
        stepNumber: 5,
        label: 'Dynamic Prakasha-Vimarsha',
        thinkerOrText: 'Utpaladeva & Abhinavagupta (Kashmir Shaivism)',
        claim:
          'Pure light (Prakasha) stripped of self-reflective creative agency (Vimarsha) would be an inert crystal mirror; living consciousness unites intrinsic luminosity with dynamic self-resonance.',
        transitionWhy:
          'Synthesizes self-luminosity, self-awareness, and world-manifestation without reducing mind to illusion or dead matter.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'arg-kripke-pain-rigidity',
    title: 'Kripke’s Modal Argument Against Type-Identity Theory',
    subfield: SF.hardProblemModal,
    proponent: 'Saul A. Kripke',
    sourceWork: 'Naming and Necessity (1980), Lecture III',
    premises: [
      '1. Both "pain" and "C-fiber stimulation" are rigid designators naming their respective phenomena across all possible worlds.',
      '2. Any true identity between two rigid designators ("A = B") must be metaphysically necessary (holding in every possible world).',
      '3. When true identities like "heat = molecular kinetic motion" appear contingent, we explain away the illusion by noting we can imagine feeling *heat-like sensations* caused by something other than molecular motion.',
      '4. For "pain," there is no distinct intermediary sensory appearance: anything that feels like pain IS pain—so we cannot explain away the apparent possibility of C-fiber firing without pain (or pain without C-fibers).',
    ],
    bridgeRule:
      'Rigidity Principle + Asymmetric Appearance-Reality Elimination: only mediated natural-kind terms permit epistemic appearance without metaphysical essence.',
    conclusion:
      'Therefore, "pain = C-fiber stimulation" cannot be saved as a contingent or ordinary a posteriori physical identity; type-identity materialism is false.',
    steelmanVersion:
      'Even granting Kripke that "Water = H2O" is necessary a posteriori, Kripke spots a strict semantic asymmetry: "water" is fixed by a watery appearance contingent to H2O, whereas "pain" is picked out essentially by its immediate felt quality—so imagining C-fiber firing un-felt cannot be dismissed as mistaking a mere pain-impostor for C-fibers.',
    classicObjection:
      'Type-B physicalists (Loar, Papineau, Block & Stalnaker) reply that Kripke overlooks non-sensory *conceptual* modes of presentation: "pain" picks out C-fiber firing *directly* via an isolated phenomenal concept without an intermediate illusion, allowing necessary identity alongside persistent conceivability.',
    counterReply:
      'Kripke and Chalmers respond that if the phenomenal concept reveals pain’s essence directly as hurtfulness while the neuroscientific concept does not reveal hurtfulness, we still face a distinct property—unless a zombie’s bare physical concept acts differently without phenomenal feel.',
    seminarDebateMove:
      'Force identity theorists to state *what* fills the role of "epistemic counterpart" when we imagine C-fibers firing cleanly under anesthesia without felt pain.',
    teachingAnalogy:
      'You can fake a diamond with cubic zirconia because "sparkly hard stone" differs from carbon lattice; you cannot "fake" feeling excruciating pain with a painless substitute—feeling painful IS the real diamond.',
  },
  {
    id: 'arg-chalmers-master-type-b',
    title: 'Chalmers’s Master Argument Against the Phenomenal Concept Strategy',
    subfield: SF.maryPhysicalism,
    proponent: 'David J. Chalmers',
    sourceWork: '"Phenomenal Concepts and the Explanatory Gap" (2007)',
    premises: [
      '1. Let C be the psychological-epistemic feature of human beings responsible for our special epistemic situation regarding consciousness (e.g., possessing cognitively isolated phenomenal concepts that generate Mary’s surprise and zombie intuitions).',
      '2. Either C itself is physically explainable (deducible from physical truths P), or C is NOT physically explainable.',
      '3. If C is NOT physically explainable, then physicalism fails directly (there exist non-physical facts explaining our concepts).',
      '4. If C IS physically explainable, then our microphysical zombie twins (in P & ~Q) also instantiate C identically—yet zombies lack consciousness and genuine phenomenal knowledge, meaning C cannot genuinely explain *our* explanatory gap!',
    ],
    bridgeRule:
      'Explanatory Adequacy Dilemma: a physicalist explanation of our epistemic gap must simultaneously remain wholly physical AND differentiate conscious humans from philosophical zombies.',
    conclusion:
      'Therefore, the Phenomenal Concept Strategy (Type-B physicalism) fails either to preserve physicalism or to explain our real epistemic situation.',
    steelmanVersion:
      'Chalmers grants Type-B physicalists every detail of Loar, Papineau, and Balog’s psychology of concepts—then springs a pure structural trap: any physical story telling why humans use quotational brain-concepts applies equally to physically identical zombies, leaving real experiential acquaintance unexplained.',
    classicObjection:
      'Katalin Balog (2012) and Christopher Hill reply that Chalmers smuggles in a dualist standard for "explaining our epistemic situation": if phenomenal concepts constitutively incorporate physical states, zombies only *seem* to lack genuine acquaintance because Chalmers presupposes zombies lack consciousness—begging the question against Type-B physicalism.',
    counterReply:
      'Chalmers answers that even without assuming zombies are metaphysically *possible*, we only need zombies to be *ideally conceivable* with feature C: since C is purely topic-neutral neural architecture, grasping C fails to entail anything conscious—revealing C does no explanatory work regarding real experience.',
    seminarDebateMove:
      'Challenge a Type-B defender: "Draw the functional wiring diagram of a quotational phenomenal concept—now ask whether that diagram *requires* inner light or runs equally well in the dark."',
    teachingAnalogy:
      'If a security badge’s barcode mechanism works identically for counterfeit plastic cards (zombies) as for real gold cards, the barcode mechanism alone cannot explain why the real card contains gold.',
  },
  {
    id: 'arg-conee-acquaintance',
    title: 'Conee’s Acquaintance Critique of the Ability Hypothesis',
    subfield: SF.maryPhysicalism,
    proponent: 'Earl Conee',
    sourceWork: '"Phenomenal Knowledge" (Australasian Journal of Philosophy, 1994)',
    premises: [
      '1. Suppose Martha enters a color room with total physical knowledge, lacks any capacity to imagine or remember colors afterward, and sees a crimson wall for one brief second.',
      '2. During that very second while staring at the crimson wall, Martha clearly knows what it is like to see crimson.',
      '3. Yet by stipulation, Martha gains no lasting ability to visualize, recall, or recognize crimson once she looks away—and she already had the capacity to respond to light physically.',
      '4. Therefore, knowing what it is like cannot be identical with (nor require) Lewis-Nemirow imaginative/memory abilities.',
    ],
    bridgeRule:
      'Counterexample Dissociation: knowledge-of-what-it-is-like obtains cleanly in the absence of post-perceptual practical skills.',
    conclusion:
      'Therefore, the Ability Hypothesis fails; knowing what an experience is like consists in direct Acquaintance (objectual awareness of the experience) rather than pure know-how.',
    steelmanVersion:
      'Conee strengthens physicalist options by cleanly refuting Lewis’s over-pragmatic reduction while proposing an alternative epistemic category—"knowledge by acquaintance" (Russellian familiarity with an object/property)—compatible with physical identity if the state encountered IS neural.',
    classicObjection:
      'Ability defenders argue Martha gains at least the *occurrent* capacity to discriminate crimson *while looking at it* ("online recognition ability"), while anti-physicalists (Tye, Gertler) object that direct acquaintance still reveals an intrinsic qualitative nature Mary could never infer from brain diagrams.',
    counterReply:
      'Conee notes that mere online perceptual discrimination already occurred unconsciously in blindsight or digital colorimeters; genuine phenomenal acquaintance requires direct conscious apprehension of the experienced quality itself.',
    seminarDebateMove:
      'Use Conee’s amnesia variation ("Mary sees red for one second with anterograde amnesia preventing future memory/imagery") to defeat pure Ability accounts instantly.',
    teachingAnalogy:
      'Watching a brilliant magic trick once before losing your memory of how to repeat it still means you genuinely *knew what it looked like* during that moment—knowledge isn’t just muscle memory.',
  },
  {
    id: 'arg-block-overflow-sperling',
    title: 'Block’s Sperling Overflow Argument (P-Consciousness > A-Consciousness)',
    subfield: SF.accessOverflow,
    proponent: 'Ned Block',
    sourceWork: '"Perceptual Consciousness Overflows Cognitive Access" (BBS, 2007)',
    premises: [
      '1. In Sperling’s 12-letter tachistoscopic display (50 ms), subjects report vivid phenomenal experience of all 12 sharp letters simultaneously, yet can report at most ~4 un-cued items due to working-memory capacity limits.',
      '2. When a post-stimulus audio cue randomly selects any of the 3 rows immediately after the display vanishes, subjects report nearly all letters in the cued row—proving specific identity representations of *all* 12 letters persisted briefly prior to working-memory bottlenecks.',
      '3. Neural and psychophysical continuity favors treating that rich high-capacity iconic representation in posterior sensory cortex as already phenomenally conscious (rather than non-conscious until prefrontal entry).',
    ],
    bridgeRule:
      'Inference to Best Psychophysical Explanation: subjects’ vivid phenomenological reports combined with post-cue universal row-retrievability imply determinate pre-cue P-consciousness.',
    conclusion:
      'Therefore, Phenomenal consciousness (P) has greater representational capacity than—and empirically overflows—Access consciousness (A).',
    steelmanVersion:
      'Block does not claim subjects experience *zero-access* ghosts; rather, each of the 12 items sits poised inside high-capacity posterior sensory phenomenology (P), while prefrontal working memory acts like a narrow 4-lane highway (A) that can admit only one cued row at a time.',
    classicObjection:
      'Cohen & Dennett (2011) and Kouider et al. (2010) invoke the "refrigerator-light illusion" and Partial Awareness: subjects consciously possess only generic, blurry "letter-array" gist until post-cue attention retrieves unconscious iconic fragments, rendering overflow empirically untestable without access.',
    counterReply:
      'Block responds via "mesh" methodology and no-report neural markers: when behavioral, phenomenal, and neural-recurrence data converge (Lamme’s posterior sensory loops), we possess objective grounds to separate sensory phenomenology from prefrontal working-memory report.',
    seminarDebateMove:
      'Ask GNW/overflow skeptics: "If you flashed a single faint blurry \'X\' at the center of an array of gibberish shapes, would subjects still confuse generic gibberish with crisp English letters before the cue?"',
    teachingAnalogy:
      'Taking a high-resolution 12-megapixel photograph on your camera sensor (P) and then only having bandwidth to text 4 cropped thumbnails to your friend (A)—the high-res image existed even before cropping.',
  },
  {
    id: 'arg-harman-transparency',
    title: 'Harman & Tye’s Transparency Argument for First-Order Representationalism',
    subfield: SF.representationalHot,
    proponent: 'Gilbert Harman & Michael Tye',
    sourceWork: 'Harman (1990); Tye, Ten Problems of Consciousness (1995)',
    premises: [
      '1. When you inspect a conscious visual experience introspectively (e.g., Eloise admiring a green tree), every qualitative property you notice presents itself as an apparent property of the external tree (greenness, leaf texture, spatial depth).',
      '2. You never encounter intrinsic, non-representational properties of the mental state itself ("mental paint" hovering between you and the world)—introspection is completely transparent.',
      '3. If phenomenal feel consists entirely in the apparent properties presented when experience functions cleanly, then phenomenal character supervenes on (or is identical with) representational intentional content.',
    ],
    bridgeRule:
      'Phenomenological Exhaustion Principle: what does not appear under attentive introspection cannot constitute the felt qualitative character of experience.',
    conclusion:
      'Therefore, qualia are not intrinsic non-intentional mental properties; phenomenal character reduces to poised, abstract, non-conceptual intentional content (FOR / PANIC).',
    steelmanVersion:
      'Harman and Tye explain *why* qualia seem non-physical to dualists: when you try to stare at redness inside your brain, you see only external surface-redness (which obviously isn’t inside gray neurons!), confusing represented properties of apples with properties of experiences.',
    classicObjection:
      'Ned Block ("Mental Paint and Mental Latex") counters with defocused blurry vision, phosphenes after pressing your eye, and emotional moods: you can look at sharp black print through removed glasses and experience blurriness *without* representing the world’s text itself as physically fuzzy.',
    counterReply:
      'Tye responds that blurry vision simply represents surfaces *imprecisely* (with lower spatial-frequency precision—representing "somewhere around here" rather than sharp boundaries), preserving externalist representationalism without needing intrinsic mental paint.',
    seminarDebateMove:
      'Test transparency live with your seminar: ask everyone to focus strictly on "their experience of the blue slide rather than the slide itself"—and watch them fail to spot anything besides blueness and layout.',
    teachingAnalogy:
      'Looking through spotless museum glass at a Rembrandt painting: trying to inspect the glass surface itself reveals only brushstrokes on the canvas behind it.',
  },
  {
    id: 'arg-unfolding-iit',
    title: 'Doerig et al.’s Unfolding Argument Against Causal-Structure Theories',
    subfield: SF.neuroScientific,
    proponent: 'Adrien Doerig, Aaron Schurger, Kathryn Hess & Michael H. Herzog',
    sourceWork: '"The Unfolding Argument: Why IIT and Other Causal Structure Theories Cannot Explain Consciousness" (2019)',
    premises: [
      '1. Any finite physical system with recurrent loops (such as a human cortex with high Φ > 0) computes an input-output function over finite behavioral/report intervals.',
      '2. By neural-network approximation theorems, any such recurrent system can be mathematically "unfolded" into a strictly feedforward network possessing identical input-output behavior (including verbal reports like "I am vividly conscious!"), yet strictly Φ = 0 under IIT.',
      '3. Scientific validation of consciousness theories relies on matching theoretical predictions against subjective behavioral/verbal reports.',
      '4. If two systems yield identical behavioral/verbal reports while one has Φ > 0 (conscious per IIT) and its unfolded twin has Φ = 0 (unconscious per IIT), then behavioral reporting cannot distinguish conscious from unconscious systems—leaving IIT either empirically unfalsifiable or detached from subjective reporting.',
    ],
    bridgeRule:
      'Empirical Observability Dilemma: theories declaring functionally identical systems radically different in consciousness forfeit behavioral report as reliable evidence.',
    conclusion:
      'Therefore, either causal-structure theories like IIT are empirically untestable via reports, or consciousness depends strictly on functional input-output properties rather than internal recurrent Φ.',
    steelmanVersion:
      'Notice Doerig et al. do NOT claim IIT is logically contradictory; they pose a razor-sharp philosophy-of-science dilemma—how can an investigator validate Φ on human brains using subjective reports if IIT itself insists an unfolded Φ=0 system produces identical reports completely unconsciously?',
    classicObjection:
      'Tononi, Koch, and Ellia et al. reply that IIT deliberately rejects black-box behavioral functionalism: we verify consciousness internally in humans via physical causal structure (e.g., TMS-EEG Perturbational Complexity Index in non-communicating locked-in or anesthetized patients) and phenomenology-first axioms, never trusting external chat output alone.',
    counterReply:
      'Doerig et al. counter that establishing *which* internal physical property (PCI/Φ) maps to consciousness in the first place still required calibrating against awake human subjects’ *reports*—meaning any appeal to calibration presupposes reports weren’t decoupled from consciousness inside natural brains, yet leaves unfolded biological/artificial twins undecidable.',
    seminarDebateMove:
      'Separate clearly for your students: an unfolded feedforward twin behaves like a functional zombie ("talking without Φ"); IIT embraces that possibility explicitly—the debate is over *scientific falsifiability*, not logic.',
    teachingAnalogy:
      'You can rewrite a compact recursive loop in software into one giant unrolled lookup script producing identical screen output—asking whether the CPU *felt* anything differently inside.',
  },
  {
    id: 'arg-goff-subject-summing',
    title: 'Goff’s Conceivability Argument Against Subject-Summing',
    subfield: SF.panpsychismMonism,
    proponent: 'Philip Goff',
    sourceWork: 'Consciousness and Fundamental Reality (2017), Ch. 7',
    premises: [
      '1. Suppose micro-entities (quarks/electrons) possess individual micro-experiences and micro-subjectivity.',
      '2. It is ideally positively conceivable (free of contradiction) that all micro-subjects exist in the exact physical/experiential arrangement of a human brain *without* any overarching unified macro-subject ("micro-zombies" lacking a macro-I).',
      '3. By the very same epistemic-to-metaphysical conceivability principle panpsychists invoke against materialism, if micro-subjects without macro-subjectivity are conceivable, micro-experiences do not metaphysically necessitate macro-consciousness.',
    ],
    bridgeRule:
      'Panpsychist Symmetry Principle: constitutive panpsychists cannot wield conceivability against physicalism while banning conceivability against micro-subject combination.',
    conclusion:
      'Therefore, standard constitutive micropsychism fails to dissolve the explanatory gap via subject-summing (motivating cosmopsychism or non-constitutive variants).',
    steelmanVersion:
      'Goff turns Chalmers’s anti-materialist weapon inward on panpsychism itself: you cannot cry "no a priori entailment from dead quarks to mind!" and then quietly allow an opaque, brute jump from billions of tiny minds to one unified mind.',
    classicObjection:
      'Luke Roelofs and Galen Strawson argue micro-subjects might merge via deep *phenomenal bonding* (a fundamental relational experiential tie unknown to standard physics) or shared overlapping experiences so that conceiving them un-combined overlooks their true intrinsic relational nature.',
    counterReply:
      'Goff admits "phenomenal bonding" rescues constitutive panpsychism in principle, yet notes we lack any positive, intelligible grasp of what a conscious bonding relation feels like—leaving top-down Priority Cosmopsychism or agnostic Russellian monism cleaner.',
    seminarDebateMove:
      'Ask a micropsychist in seminar: "Can you imagine 86 billion conscious neuron-subjects firing in sync without a 86-billion-and-first big subject appearing?" If yes, Goff’s symmetry trap snaps shut.',
    teachingAnalogy:
      'You defeated materialism by arguing Lego bricks can’t magically feel like a castle—now show how 86 billion miniature sentient ants suddenly fuse into *one* single daydreaming giant.',
  },
  {
    id: 'arg-kammarer-illusion-resistance',
    title: 'Kammerer’s Cognitive-Architecture Solution to the Illusion Resistance Objection',
    subfield: SF.illusionismTime,
    proponent: 'François Kammerer',
    sourceWork: '"The Illusion of Conscious Experience" (Synthese, 2021)',
    premises: [
      '1. Critics of Illusionism object that unlike optical illusions (which yield easily to theoretical explanation or cross-modal checks), reading Frankish or Dennett never stops pain from feeling undeniably real and qualitative.',
      '2. However, perceptual cognitive impenetrability (such as the Müller-Lyer arrows continuing to look unequal even when measured identical) already shows theoretical belief does not turn off entrenched modular representations.',
      '3. Specifically, our introspective mind-reading/phenomenal-concept system evolved with built-in "anti-physicalist" inference rules treating any introspected sensory-affective state as directly revealing a simple, essential quality where appearance equals reality.',
    ],
    bridgeRule:
      'Introspective Impenetrability Hypothesis: a self-monitoring system hardwired with "appearance = essence" axioms will systematically represent physical states as irreducibly phenomenal even after intellectual rejection.',
    conclusion:
      'Therefore, the stubborn persistence of qualitative "seeming" after accepting illusionism does not refute illusionism—it is predicted by the cognitive architecture solving the Illusion Problem.',
    steelmanVersion:
      'Instead of waving hands at vague "user illusions," Kammerer explains the *uniquely incorrigible* feel of conscious experience: introspection applies a fast heuristic ("if it triggers pain-concept, essence = felt badness") that automatically flags any reductionist claim as false on arrival.',
    classicObjection:
      'Phenomenal realists (Chalmers, Strawson) reply that optical illusions leave an *experiential visual appearance* of unequal lines intact even after we disbelieve them; Kammerer’s analogy merely proves you can *intellectually doubt* a visual appearance while still *experiencing* it—whereas pain itself IS the experiential appearance!',
    counterReply:
      'Kammerer insists the realist begs the question by sneaking *phenomenal* experience into "appearance": in cognitive architecture, the persistence is merely an automatic non-conceptual disposition to classify and trigger affective alarm signals—not an irreducible non-physical jewel.',
    seminarDebateMove:
      'Challenge illusionism critics: "Why should learning evolutionary neuroscience rewrite deep subcortical/introspective representation modules any more than holding a ruler next to the Müller-Lyer illusion stops the lines from looking mismatched?"',
    teachingAnalogy:
      'Knowing a magician’s mirror trick intellectually doesn’t rewire your visual cortex; similarly, reading Dennett doesn’t rewrite evolved introspective alarm software.',
  },
  {
    id: 'arg-dignaga-memory-svasamvedana',
    title: 'Dignaga & Dharmakirti’s Memory Argument for Reflexive Svasamvedana',
    subfield: SF.indianTraditions,
    proponent: 'Dignaga & Dharmakirti',
    sourceWork: 'Pramanasamuccaya I.11; Pramanavarttika III (Pratyaksha)',
    premises: [
      '1. You can later recall not merely the external object ("there was a blue lotus yesterday"), but the past subjective experience itself ("I vividly *saw* blue yesterday").',
      '2. Memory (smriti) can reproduce only what was previously apprehended/experienced (anubhava); you cannot remember what was never cognized at the time.',
      '3. If the initial blue-cognition C1 were *unconscious* of itself (paraprakasha) and required a separate second-order cognition C2 (Nyaya’s anuvyavasaya) to cognize C1, then either C2 also remains unconscious of itself—launching an infinite regress (anavastha) where one could never remember experiencing anything within finite time—or some cognition must apprehend itself directly.',
    ],
    bridgeRule:
      'Epistemic Memory Closure + Anti-Regress Principle: memory of experiencing presupposes immediate non-regressive self-apprehension at the original moment.',
    conclusion:
      'Therefore, every momentary conscious cognition must reflexively apprehend both its object-aspect and itself directly (svasamvedana), like a lamp lighting itself.',
    steelmanVersion:
      'Over a millennium before Rosenthal and Kriegel, Dignaga formalized the decisive anti-HOT dilemma: you cannot explain first-person memory of seeing blue by invoking a second-order thought C2 unless either C2 illuminates itself (conceding reflexive self-awareness!) or triggers an infinite chain C3, C4...',
    classicObjection:
      'Madhyamaka philosophers (Candrakirti, Shantideva) and Nyaya realists counter on two fronts: Nyaya accepts halting at C2 (though C2 itself isn’t introspected unless a C3 arises, stopping *finite* chains without needing C1 to be self-luminous), while Madhyamaka argues remembering "I saw blue" is simply an *inference* reconstructed from remembering "blue" plus causal agency ("a sword cannot cut itself").',
    counterReply:
      'Dharmakirti responds that inferential reconstruction misses the immediate non-inferential vividness of autobiographical recall ("I felt that sharp pain"), and against the "sword cutting itself" metaphor notes cognition is *illuminating awareness*, not mechanical physical contact.',
    seminarDebateMove:
      'Compare Dignaga directly with Rosenthal’s response to infinite regress: Rosenthal bites the bullet that C2 is *unconscious* unless introspected by C3—ask whether Dignaga’s Memory Argument exposes a blind spot in Rosenthal’s story of episodic memory.',
    teachingAnalogy:
      'You don’t need a second camera filming the first camera in order to remember later that *you* took the photograph—the photograph’s immediacy is stamped into the moment of capture itself.',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'proto-modal-conceivability-audit',
    title: 'Modal Conceivability & 2D-Semantics Diagnostic Protocol',
    subfield: SF.hardProblemModal,
    purpose:
      'Systematically evaluate any anti-physicalist modal argument (Kripke, Jackson, Chalmers) to separate legitimate epistemic gaps from illicit leaps to dualism.',
    steps: [
      {
        phase: '1. Specify Conceivability Standard',
        operation:
          'Test whether the scenario (P & ~Q) is merely prima facie conceivable (inattention) or ideally positively conceivable under coherent full reflection.',
        edgeCaseFailure:
          'Dismissing Chalmers’s zombies as mere "superficial ignorance" like imagining Goldbach’s Conjecture false without running ideal reasoning.',
      },
      {
        phase: '2. Compute Primary vs. Secondary Intensions',
        operation:
          'Determine whether the key terms (e.g., "water/H2O" vs. "pain/C-fibers") exhibit diverging 1-intensions and 2-intensions.',
        edgeCaseFailure:
          'Treating "pain" as having an accidental surface appearance separable from true pain, violating Kripke’s rigidity asymmetry.',
      },
      {
        phase: '3. Audit Type-B Phenomenal Concept Shields',
        operation:
          'Check whether the physicalist invokes recognitional/quotational concepts (Loar, Papineau, Balog) to explain conceivability without ontological dualism.',
        edgeCaseFailure:
          'Conflating Type-B conceptual dualism with Type-A denial that Mary/zombies face any epistemic shock.',
      },
      {
        phase: '4. Apply the Master Argument & Russellian Test',
        operation:
          'Test if the physicalist’s conceptual mechanism works identically in zombies (Master Argument), or if physics hides Russellian categorical quiddities (Type-F escape).',
        edgeCaseFailure:
          'Assuming 1-possibility unconditionally forces Cartesian dualism while forgetting Chalmers’s own Type-F Russellian exit.',
      },
      {
        phase: '5. Render Verdict on Gap Status',
        operation:
          'Classify whether the scenario proves an epistemic gap only, an ontological breach (Type-D/E), or structural incompleteness of physics (Type-F).',
        edgeCaseFailure:
          'Equating Levine’s cautious epistemic Explanatory Gap directly with metaphysical dualism.',
      },
    ],
    workedCase: {
      scenario:
        'An author argues: "Since physicists once couldn’t deduce heat from mechanics before Boltzmann, and nobody can imagine Hesperus = Phosphorus a priori, Kripke and Chalmers’s zombie argument just repeats old scientific ignorance about empirical brain identities."',
      diagnosis:
        'Fails Steps 2 and 4 cleanly: (1) Once Boltzmann gives molecular kinetic structure, temperature/heat’s functional behavior (expansion, thermal equilibrium) follows transparently a priori—whereas full neural dynamics never transparently entail felt redness (Levine); (2) Hesperus/Phosphorus and Water/H2O split primary appearances from secondary essences, whereas for pain/consciousness feeling conscious IS the essence (Kripke/2D semantics); only Type-B phenomenal concepts or Type-F Russellian grounds directly challenge this bridge.',
    },
    applyInDebateOrTeaching:
      'Use this 5-step audit whenever someone brings up "Water = H2O" in a consciousness debate—pinpoint Step 2 in under 60 seconds.',
  },
  {
    id: 'proto-overflow-access-adjudication',
    title: 'Empirical Overflow & No-Report Design Protocol',
    subfield: SF.accessOverflow,
    purpose:
      'Evaluate neuroscientific claims of "unconscious perception" or "phenomenal overflow" without falling prey to report-confound or refrigerator-light biases.',
    steps: [
      {
        phase: '1. Separate Task Performance from Phenomenology',
        operation:
          'Identify whether above-chance accuracy requires forced guessing (blindsight Type 1) or supports confident spontaneous report (A-consciousness).',
        edgeCaseFailure:
          'Labeling clinical V1 blindsight "A-consciousness without P-consciousness" despite patients lacking spontaneous action/report.',
      },
      {
        phase: '2. Audit Iconic Persistence vs. Conceptual Bandwidth',
        operation:
          'In partial-report tasks (Sperling), distinguish high-capacity sensory buffers from low-capacity (~4 item) prefrontal working-memory retrieval.',
        edgeCaseFailure:
          'Assuming failure to report 12 items proves subjects only saw 4 blurred blobs.',
      },
      {
        phase: '3. Test the Partial-Awareness Counter-Hypothesis',
        operation:
          'Check whether subjects might consciously access degraded generic gist ("letter-like shapes") while post-cue attention fills details retrospectively (Kouider/Dennett).',
        edgeCaseFailure:
          'Treating subjects’ confidence ("I saw all 12 clearly!") as immune to retrospective fridge-light inflation.',
      },
      {
        phase: '4. Strip Prefrontal Report Confounds',
        operation:
          'Inspect whether neuroimaging uses no-report markers (eye nystagmus, pupil dilation, iEEG) to decouple core NCC from decision/button-press networks.',
        edgeCaseFailure:
          'Equating button-press P3b ERP waves exclusively with sensory phenomenal consciousness.',
      },
      {
        phase: '5. Synthesize Neural & Behavioral Mesh',
        operation:
          'Triangulate behavioral sensitivity, subjective confidence, and posterior vs. prefrontal dynamics (Lamme RPT vs. Dehaene GNW).',
        edgeCaseFailure:
          'Declaring "no-report = no-consciousness" when passive subjects merely lose task engagement or covertly self-report.',
      },
    ],
    workedCase: {
      scenario:
        'A paper reports: "In our visual masking task, subjects pressed ‘No’ when asked if they saw a word, yet fMRI showed semantic priming and motor cortex activation—proving P-consciousness occurs without awareness, OR proving GNW is right that unconscious perception equals non-broadcast."',
      diagnosis:
        'Applies Steps 1–4 cleanly: subliminal semantic/motor priming under masking (Dehaene) involves rapid feedforward cascades without sustained local recurrence OR prefrontal ignition—so neither Block/Lamme nor Dehaene calls masked subliminal priming "P-conscious." Real P-vs-A friction occurs specifically in *unmasked, un-cued rich displays* (Sperling) or *no-report binocular rivalry* where posterior sensory recurrence persists without prefrontal P3b.',
    },
    applyInDebateOrTeaching:
      'Deploy this protocol to teach cognitive neuroscientists why "button-press absence" ≠ "phenomenal absence" and why "priming" ≠ "phenomenal overflow."',
  },
  {
    id: 'proto-representational-architecture-classifier',
    title: 'First-Order vs. Higher-Order vs. Same-Order Classifier',
    subfield: SF.representationalHot,
    purpose:
      'Pinpoint exactly how any representationalist theory generates conscious awareness and match it against its decisive counterexample.',
    steps: [
      {
        phase: '1. Locate the Consciousness-Maker',
        operation:
          'Ask: does consciousness require (a) external-world representation poised for use (FOR), (b) a separate meta-thought/scanner (HOT/HOP), or (c) intrinsic peripheral self-representation (Same-Order)?',
        edgeCaseFailure:
          'Grouping all representational theories together without checking whether a separate higher-order state is required.',
      },
      {
        phase: '2. Audit the Transitivity & Regress Horn',
        operation:
          'If extrinsic HOT is posited, check whether the meta-thought itself is unconscious (triggering empty/unfelt HOT worries) or conscious (triggering infinite regress).',
        edgeCaseFailure:
          'Claiming Rosenthal’s HOT requires *conscious* introspection for every ordinary sensation.',
      },
      {
        phase: '3. Audit Attention & Intermediate Format',
        operation:
          'Check whether sensory content is 2.5D intermediate-level and attention-gated (Prinz AIR) or raw non-conceptual abstract content (Tye PANIC).',
        edgeCaseFailure:
          'Conflating Prinz’s attention-gated first-order AIR theory with Dehaene’s prefrontal global workspace or Rosenthal’s conceptual meta-thoughts.',
      },
      {
        phase: '4. Stress-Test Transparency vs. Mental Paint',
        operation:
          'Test the theory on blurry vision, phosphenes, Inverted Earth, and Swampman to expose externalist vs. internalist commitments.',
        edgeCaseFailure:
          'Assuming "transparency" means consciousness is invisible rather than transparent to external intentional properties.',
      },
      {
        phase: '5. Cross-Check Classical Parallels',
        operation:
          'Map the structure onto Indian debates (Nyaya Anuvyavasaya vs. Advaita/Buddhist Svaprakashatva/Svasamvedana) to test logical consistency.',
        edgeCaseFailure:
          'Overlooking Dignaga’s Memory Argument or Shantideva’s anti-reflexive regress critiques.',
      },
    ],
    workedCase: {
      scenario:
        'A theorist writes: "Seeing a red rose becomes conscious only when a separate unconscious cognitive module forms a conceptual judgment \'I am seeing red,\' which explains why subliminal V1 flashes remain unconscious."',
      diagnosis:
        'Steps 1–2 identify this immediately as Rosenthal’s *extrinsic* Higher-Order Thought (HOT) model (not FOR, not Lycan’s sensory HOP, not Kriegel’s same-order). The decisive stress tests are (a) Block’s *targetless/empty HOT* objection (what if that unconscious module misfires "I am seeing red" while V1 shows green?), (b) infant/animal conceptual demand (can pre-conceptual organisms form "I-am-in-state-M" thoughts?), and (c) Dignaga’s Memory Argument.',
    },
    applyInDebateOrTeaching:
      'Run any representational model through these 5 steps to predict immediately whether it breaks on Swampman, Empty HOTs, or Regress.',
  },
  {
    id: 'proto-neuro-theory-stress-test',
    title: 'Neuroscientific Theory Benchmarking Protocol (GNW / IIT / RPT / Beast Machine)',
    subfield: SF.neuroScientific,
    purpose:
      'Compare empirical theories of consciousness across anatomical predictions, clinical biomarkers, AI implications, and formal counterexamples.',
    steps: [
      {
        phase: '1. Pinpoint Anatomical & Temporal Signature',
        operation:
          'Check whether the theory predicts early/local posterior recurrence (RPT), sustained posterior hot-zone integration (IIT), late ~300 ms fronto-parietal ignition (GNW), or insular-brainstem interoceptive loops (Seth/Damasio).',
        edgeCaseFailure:
          'Misreading COGITATE as testing cerebellum vs. spinal cord instead of prefrontal ignition vs. posterior sustained decoding.',
      },
      {
        phase: '2. Evaluate Clinical Dissociation Coverage',
        operation:
          'Verify how the theory explains anesthesia, deep NREM vs. REM dreaming, split-brain patients, cerebellar agenesis, and covert awareness in vegetative states (Owen/PCI).',
        edgeCaseFailure:
          'Judging consciousness purely from motor/verbal responsiveness when locked-in or vegetative patients show high PCI or fMRI imagery.',
      },
      {
        phase: '3. Audit Functionalism vs. Causal Architecture',
        operation:
          'Determine whether two input-output identical networks (recurrent brain vs. unfolded feedforward transformer) have equal consciousness (GNW/AST) or radically divergent consciousness (IIT/RPT).',
        edgeCaseFailure:
          'Applying Turing-test behavioral arguments directly against IIT without realizing IIT explicitly rejects behavioral functionalism.',
      },
      {
        phase: '4. Apply Signature Formal Paradoxes',
        operation:
          'Run Aaronson’s XOR expander-grid test and Doerig’s Unfolding Argument on causal theories; run Overflow and No-Report critiques on GNW.',
        edgeCaseFailure:
          'Confusing Aaronson’s sufficiency critique (high-Φ dumb gate grid) with Doerig’s testability dilemma (Φ=0 behavioral clone).',
      },
      {
        phase: '5. Check Hard Problem Status',
        operation:
          'Clarify whether the model attempts a constitutive metaphysical identity (IIT axioms -> Φ), a functionalist reduction (GNW), or leaves the Hard Problem open/dissolved (Seth’s "real problem" strategy).',
        edgeCaseFailure:
          'Claiming a Neural Correlate of Consciousness (NCC) automatically closes Levine’s Explanatory Gap.',
      },
    ],
    workedCase: {
      scenario:
        'An AI lab builds a purely feedforward deep transformer that passes every conversational test about pain and visual experience, and claims "Both GNW and IIT imply this system is conscious."',
      diagnosis:
        'Steps 3–4 dismantle the claim immediately: Under IIT 3.0/4.0, a strictly feedforward network has **Φ = 0** (because downstream layers have zero causal effect on upstream layers), so IIT flatly denies it is conscious despite fluent conversation! Under GNW, whether a transformer qualifies depends on whether it implements genuine recurrent global workspace competition and sustained self-broadcast rather than single-pass next-token prediction.',
    },
    applyInDebateOrTeaching:
      'Essential framework for seminars bridging computational neuroscience, clinical neurology, and AI consciousness debates.',
  },
  {
    id: 'proto-cross-cultural-awareness-map',
    title: 'Cross-Cultural Analytic–Indian Consciousness Mapping Protocol',
    subfield: SF.indianTraditions,
    purpose:
      'Translate between Western analytic theories of consciousness and classical Indian darshanas without projecting anachronistic Western categories onto Sanskrit traditions.',
    steps: [
      {
        phase: '1. Distinguish Functional Cognition from Pure Witnessing',
        operation:
          'Check whether intellect, memory, and emotion (*buddhi*, *manas*, *antahkarana*) sit inside insentient matter (Samkhya/Advaita) or on the immaterial soul side (Descartes).',
        edgeCaseFailure:
          'Assuming Samkhya’s *Purusha* thinks propositional thoughts like Descartes’s *res cogitans*.',
      },
      {
        phase: '2. Classify Luminosity Architecture',
        operation:
          'Map whether awareness is self-luminous (*svaprakasha*: Advaita/Dignaga/Prabhakara) or other-illuminated (*paraprakasha*: Nyaya *anuvyavasaya*, Kumarila’s inferred *jñatata*).',
        edgeCaseFailure:
          'Lumping Advaita’s timeless undivided *Chit* with Dignaga’s strictly *momentary* (*kshanika*) reflexive *svasamvedana*.',
      },
      {
        phase: '3. Audit Static vs. Dynamic Self-Awareness',
        operation:
          'Determine whether consciousness is passive non-agentive mirroring (*Sakshi* / *Purusha*) or intrinsically dynamic creative self-resonance (*Prakasha-Vimarsha* in Kashmir Shaivism).',
        edgeCaseFailure:
          'Treating Abhinavagupta’s *Vimarsha* as an Advaita illusion (*maya*) rather than real non-dual self-reflective freedom (*svatantrya*).',
      },
      {
        phase: '4. Run the Regress & Memory Cross-Test',
        operation:
          'Apply Citsukha’s *anavastha* regress and Dignaga’s Memory Argument against Nyaya/Rosenthal HOT, and Shantideva’s anti-reflexive sword objection against *svasamvedana*.',
        edgeCaseFailure:
          'Assuming Dignaga uses *svasamvedana* to prove an eternal substantial Atman (Buddhism strictly denies Atman!).',
      },
      {
        phase: '5. Align Phenomenal & Meta-Problem Parallels',
        operation:
          'Bridge deep-sleep witness analysis (*Turiya*), *Adhyasa* (subject-object superimposition), and modern debates over pre-reflective self-awareness (Zahavi/Kriegel) and Illusionism.',
        edgeCaseFailure:
          'Equating Advaita *Maya* (relative empirical appearance grounded in real non-dual *Sat-Chit*) with Frankish’s physicalist Type-A Illusionism (which eliminates experiential consciousness completely!).',
      },
    ],
    workedCase: {
      scenario:
        'A student writes: "Advaita Vedanta and Keith Frankish’s Illusionism say the exact same thing—that consciousness is an illusion (*maya*)."',
      diagnosis:
        'Step 5 exposes a complete inversion: Frankish’s Strong Illusionism declares *phenomenal consciousness itself* is an illusion generated by wholly non-experiential physical brain states; Advaita Vedanta declares *pure self-luminous consciousness* (*Brahman/Chit*) is the SOLE ultimate non-sublatable reality, whereas the *illusory* (*mithya/adhyasa*) element is the apparent separation of finite insentient objects and ego-constructs from pure awareness!',
    },
    applyInDebateOrTeaching:
      'Prevents the single biggest comparative philosophy blunder in East-West consciousness courses.',
  },
];

export const addedWisdom: string[] = [
  'Kripke breaks the "Water = H2O" analogy cleanly: heat has an appearance separate from molecular kinetic energy, whereas pain’s appearance IS pain.',
  'Chalmers’s 2D semantics isolates deceptive conceivability from rock-bottom zombie conceivability because fundamental consciousness has coinciding primary and secondary intensions.',
  'Never treat Type-A and Type-B physicalists alike: Type-A denies the epistemic gap altogether, while Type-B grants an epistemic gap via isolated phenomenal concepts.',
  'McGinn’s New Mysterianism is naturalistic rather than supernatural: human minds may be as cognitively closed to the brain-qualia link as dogs are to prime number theory.',
  'Chalmers’s Meta-Problem asks a purely physical question—why do humans say consciousness is hard?—forcing physicalists and realists onto shared explanatory turf.',
  'Conee’s non-imaging Mary refutes pure Ability accounts: knowing what red feels like while seeing it requires direct acquaintance, not post-experiential skills.',
  'Balog’s constitutional account lets a phenomenal concept literally incorporate a token brain state as its own mode of presentation, sharpening Type-B physicalism.',
  'Epiphenomenalism buys harmony with physical causal closure at the devastating cost of decoupling our beliefs about qualia from qualia themselves.',
  'Dennett’s Blue Banana thought experiment challenges Jackson from the Type-A extreme: a physically omniscient RoboMary wouldn’t be surprised by color at all.',
  'Real blindsight patients lack both P-consciousness and spontaneous A-consciousness; only Block’s hypothetical super-blindsight exemplifies A without P.',
  'Sperling’s grid splits Block (12 vivid phenomenal letters overflowing 4-slot access) from Kouider and Dennett (generic gist inflated by fridge-light attention).',
  'No-report paradigms strip away button-press prefrontal signals, testing whether late P3b tracks consciousness itself or downstream cognitive report.',
  'Split-brain callosotomy dismantles Descartes’s indivisible mental substance while sparking debate between dual-stream disunity and Bayne’s switch-unity.',
  'Higher-Order Thought (Rosenthal) posits an unconscious assertoric thought making a first-order state conscious—exposing itself to targetless-HOT puzzles.',
  'Kriegel and Zahavi replace extrinsic higher-order spotlights with same-order pre-reflective mineness—a flame lighting both table and itself.',
  'Prinz’s AIR theory bridges first-order sensory content and attention: consciousness arises at 2.5D intermediate representations gated into working memory.',
  'Victor Lamme’s Recurrent Processing Theory places phenomenology inside local sensory feedback loops, contesting GNW’s fronto-parietal ignition requirement.',
  'Anil Seth’s "Beast Machine" roots conscious selfhood in interoceptive Bayesian predictions maintaining visceral bodily homeostasis.',
  'Aaronson’s XOR grids attack IIT’s sufficiency (giant Φ without cognition), while Doerig’s Unfolding Argument attacks behavioral falsifiability (Φ = 0 twins giving identical reports).',
  'Advaita Sakshi-chaitanya, Dignaga’s Svasamvedana, and Shaiva Prakasha-Vimarsha rigorously prefigured contemporary debates between Same-Order self-awareness, HOT, and passive qualia.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'script-kripke-2d-zombies',
    topic: 'Why "Pain = C-Fibers" Isn’t Like "Water = H2O" (Kripke & 2D Semantics)',
    subfield: SF.hardProblemModal,
    noviceExplanation:
      'People often dismiss philosophical zombies by saying science discovered water is H2O even though water doesn’t look like hydrogen and oxygen. Kripke pointed out a crucial twist: you can imagine a clear drinkable liquid that isn’t H2O (fool’s water), because "water" means whatever clear liquid fills lakes. But you cannot imagine "fool’s pain" that feels agonizing without really being pain—feeling painful IS what pain is.',
    expertDefense:
      'Formalized in Chalmers’s two-dimensional semantics, "water" has distinct primary and secondary intensions, so conceiving "water without H2O" only shows a 1-possible scenario containing watery XYZ. Because phenomenal terms like "pain" or "conscious" have coinciding primary and secondary intensions (and fundamental microphysics lacks hidden superficial roles unless Russellian quiddities intervene), ideal 1-possibility of a microphysical zombie world entails metaphysical 2-possibility—forcing materialists onto Type-A denial or Type-B phenomenal concepts.',
    socraticSequence: [
      'When someone imagines boiling water in 1400 CE without knowing chemistry, are they really imagining H2O lacking oxygen, or something superficially indistinguishable from water?',
      'Now try the same move for agonizing toothache: what could count as "superficially indistinguishable from feeling a toothache" without actually being a toothache?',
      'If nothing separates the *appearance* of pain from *being* pain, how can an identity theorist dismiss the conceivability of C-fibers firing cleanly without any pain?',
    ],
    memorableAnalogy:
      'Water has a public costume ("clear wet liquid") that a clever impostor liquid (XYZ) can wear; pain has no costume—the felt hurt IS the actor.',
    commonAudienceTrap:
      'Thinking Kripke claims "Pain = C-fibers" is merely contingently false rather than realizing rigid designators force true identities to be necessary across all worlds.',
  },
  {
    id: 'script-mary-strategies',
    topic: 'Sorting Physicalist Escapes from Mary’s Room',
    subfield: SF.maryPhysicalism,
    noviceExplanation:
      'Mary knows every textbook fact about wavelengths and brain cells before seeing red—yet clearly gets shocked when she steps outside. Physicalists disagree fiercely on what happened: Lewis says she only learned a practical skill like riding a bike (Ability); Conee says she personally met a brain state she only read about (Acquaintance); Loar says she learned a new private brain-word for an old brain state (Phenomenal Concept); Dennett says a truly omniscient Mary wouldn’t even be surprised (RoboMary).',
    expertDefense:
      'Each physicalist response targets a different premise of Jackson’s Knowledge Argument and faces a distinct counter-move: Lewis/Nemirow deny Premise 2’s propositional gain, yet fail Conee’s non-imaging momentary-awareness case and Nida-Rümelin’s Marianna; Type-B Phenomenal Concept accounts (Loar, Papineau, Balog) preserve propositional novelty via quotational/constitutional modes of presentation while hitting Chalmers’s Master Argument dilemma; and Jackson himself later converged on externalist representationalism to escape epiphenomenalist self-stultification.',
    socraticSequence: [
      'Suppose Mary walks out, sees a tomato, and immediately forgets everything after one second—did she still know what red was like during that single second?',
      'If she knew it *while* staring without retaining practical skills afterward, what happens to the Ability Hypothesis?',
      'Now suppose she learns a brand-new true thought ("So *this* is what others experience"): can two genuinely distinct thoughts still refer to a single physical neural event, like Hesperus and Phosphorus?',
    ],
    memorableAnalogy:
      'Learning to swim (Ability), meeting a pen-pal face to face (Acquaintance), realizing Clark Kent is Superman (Phenomenal Concepts), or already computing the movie from the script (RoboMary).',
    commonAudienceTrap:
      'Lumping Loar/Balog’s Type-B Phenomenal Concept Strategy together with Lewis’s Ability Hypothesis—when Type-B *accepts* Mary gains new propositional beliefs.',
  },
  {
    id: 'script-overflow-no-report',
    topic: 'P vs. A Consciousness, Sperling Overflow & No-Report Paradigms',
    subfield: SF.accessOverflow,
    noviceExplanation:
      'Have you ever glimpsed a flash of twelve letters and felt sure you saw all of them clearly, only to find you can barely name four? Ned Block calls raw vivid seeing "Phenomenal consciousness" and naming/reporting "Access consciousness." Scientists fight over whether you really experienced all twelve letters vividly before memory narrowed down, or whether your brain only made you *think* you saw all twelve clearly.',
    expertDefense:
      'Block leverages Sperling partial-report grids and Lamme’s posterior recurrent processing to argue sensory P-consciousness possesses richer representational capacity than prefrontal working-memory A-access. Conversely, Kouider’s Partial Awareness Hypothesis and Cohen/Dennett’s fridge-light critique warn that unaccessed phenomenal detail collapses into empirical untestability without report—catalyzing Tsuchiya et al.’s no-report paradigms (optokinetic nystagmus, pupilometry) to isolate core sensory NCCs from prefrontal task-report confounds.',
    socraticSequence: [
      'If someone flashes 12 letters for 50 milliseconds and a tone lets you name whichever row I pick afterward, were those letter identities encoded in your brain before the tone?',
      'What two competing interpretations divide Block and Kouider on whether those pre-tone letter identities were *consciously experienced* vs. *unconsciously buffered gist*?',
      'Why does measuring eye-tracking reflexes in binocular rivalry (no-report) remove brain activity that standard button-pressing mistakenly counts as consciousness?',
    ],
    memorableAnalogy:
      'The refrigerator light: opening the fridge (shifting attention) always finds the light on—tricking you into thinking all 12 corners of the shelf were brightly lit before you looked.',
    commonAudienceTrap:
      'Calling clinical V1 blindsight "A-consciousness without P-consciousness"—forgetting real blindsight patients must be *forced to guess* and lack spontaneous A-access.',
  },
  {
    id: 'script-hot-vs-for-same-order',
    topic: 'Transparency, Higher-Order Thought & Same-Order Self-Awareness',
    subfield: SF.representationalHot,
    noviceExplanation:
      'What turns a mindless visual signal in your brain into a conscious experience? First-order theorists say you just look through experience straight at the world (like clean glass). Higher-Order Thought theorists say an unconscious sight only becomes conscious when another unconscious thought notices "Hey, I’m seeing blue!" Same-order theorists say wait—you don’t need a second thought spotlight; a conscious experience lights up both the sky and itself at once, like a candle flame.',
    expertDefense:
      'Dretske and Tye’s PANIC relies on Harman’s transparency to reduce qualia to poised, abstract, non-conceptual externalist content, facing Block’s mental paint/latex and Inverted Earth; Rosenthal’s assertoric HOT satisfies the Transitivity Principle via an extrinsic normally-unconscious meta-thought, yet suffers targetless-HOT paradoxes and Carruthers’s cognitive-overload worry; Kriegel’s Same-Order Self-Representationalism and Zahavi’s pre-reflective mineness eliminate extrinsic regress while echoing Brentano and Dignaga.',
    socraticSequence: [
      'When you stare at a blue ocean and try to inspect "the blueness inside your experience" rather than the ocean itself, what do you actually observe?',
      'If Rosenthal says a first-order perception is completely dark until a separate unconscious thought represents it, what happens if that meta-thought misfires when no perception exists?',
      'Can a single unified mental state represent an external object *and* peripherally represent itself without requiring an endless stack of observers?',
    ],
    memorableAnalogy:
      'Clean windowpane (FOR transparency) vs. a dark painting lit by a separate spotlight (HOT) vs. a glowing candle lighting both room and wick simultaneously (Same-Order).',
    commonAudienceTrap:
      'Assuming Rosenthal’s Higher-Order Thought must itself be *conscious*—which would instantly launch an infinite regress of third- and fourth-order thoughts.',
  },
  {
    id: 'script-gnw-iit-cogitate',
    topic: 'GNW vs. IIT, Unfolding Argument & COGITATE Verdict',
    subfield: SF.neuroScientific,
    noviceExplanation:
      'Neuroscience’s two biggest rival theories look at opposite ends of the brain. Global Neuronal Workspace (Dehaene) says consciousness happens late (~300 ms) when information explodes across fronto-parietal executive hubs. Integrated Information Theory (Tononi) says consciousness is how tightly a physical circuit weaves causes and effects together (Φ) in the back of the cortex—even without prefrontal broadcasting. Mathematicians and the COGITATE team have been putting both head-to-head.',
    expertDefense:
      'GNW operationalizes A-consciousness via layer 2/3 pyramidal global ignition and P3b signatures, whereas IIT derives physical cause-effect postulates from five phenomenological axioms, crowning a posterior hot-zone maximum Φ_max and generating clinical TMS-EEG PCI biomarkers. Yet IIT faces Aaronson’s sufficiency objection (high-Φ passive XOR grids) and Doerig et al.’s Unfolding Argument (input-output equivalent Φ=0 feedforward clones), while pre-registered COGITATE testing supported sustained posterior content decoding/connectivity (favoring IIT) while questioning predicted prefrontal offset ignition (challenging GNW) without declaring a clean knockout.',
    socraticSequence: [
      'Why does the cerebellum hold roughly four times more neurons than the cerebral cortex, yet people born without a cerebellum stay consciously awake?',
      'If you mathematically unfold a recurrent brain network into a giant single-pass feedforward network giving identical spoken answers, what happens to its Φ in IIT?',
      'Why does finding an fMRI correlation in fronto-parietal cortex fail by itself to decide between GNW (access broadcast) and IIT (intrinsic integration)?',
    ],
    memorableAnalogy:
      'GNW is a nationwide breaking-news broadcast from the executive desk; IIT is the irreducibly tight interdependence of an ensemble where cutting any string breaks the whole chord.',
    commonAudienceTrap:
      'Believing COGITATE proved IIT completely right or GNW completely wrong—when in fact key predictions from *both* frameworks encountered mixed empirical evidence.',
  },
  {
    id: 'script-panpsychism-combination',
    topic: 'From Russellian Monism to the Combination & Decombination Problems',
    subfield: SF.panpsychismMonism,
    noviceExplanation:
      'Serious philosophers who defend panpsychism aren’t claiming coffee mugs write poetry. They start from Bertrand Russell’s point: physics equations tell us what particles *do* (mass resists pushing, charge attracts charge), never what particles *are in themselves*. Putting tiny bits of experience at the bottom avoids magic emergence out of dead dust—but creates a huge puzzle: how do billions of little particle-feels add up into *your* single mind?',
    expertDefense:
      'Strawson’s anti-emergence Realistic Monism adopts Russellian structuralism (quiddity grounding physical dispositions), cleanly preserving causal closure under Chalmers’s constitutive panpsychism. However, William James’s Combination Problem fractures into Subject-Summing (sharpened by Goff’s micro-zombie conceivability symmetry), Quality Palette, and Structural Grain—motivating either Coleman’s non-subjectivist panqualityism (unfelt qualities) or Goff and Nagasawa’s top-down Priority Cosmopsychism (trading Combination for Decombination).',
    socraticSequence: [
      'Does Newton’s or Maxwell’s physics tell us what mass or electric charge *is intrinsically*, or only how particles push and pull each other?',
      'Even if every electron in your brain had a tiny speck of feeling, why don’t 100 people feeling toothaches automatically form one unified 101st super-mind?',
      'If you flip the pyramid upside down so the *universe* is the sole fundamental conscious whole (cosmopsychism), what new puzzle replaces gluing micro-minds together?',
    ],
    memorableAnalogy:
      'Physics gives the subway map of stations and travel times; Russellian monism asks what the trains are made of—and Combination asks how individual sparks fuse into one spotlight.',
    commonAudienceTrap:
      'Caricaturing modern panpsychism as claiming rocks or thermostats think thoughts—ignoring Exclusion/integration limits on macroscopic aggregates.',
  },
  {
    id: 'script-illusionism-time',
    topic: 'Illusionism, Attention Schema & Why Time Trickery Breaks the Cartesian Theater',
    subfield: SF.illusionismTime,
    noviceExplanation:
      'Illusionists like Dennett and Frankish don’t deny you feel pain when stubbing your toe—they deny that pain contains a mysterious non-physical "magical glow" beyond your brain’s physical alarm reactions. Your internal self-monitoring system takes messy neural alarms and paints a simplified shortcut icon ("awful raw feel"), just like Michael Graziano’s attention schema makes selective attention feel like an immaterial inner spotlight.',
    expertDefense:
      'Strong Illusionism eliminates classic qualia while retaining real physical *quasi-phenomenal properties* that trigger the Illusion Problem (echoed in Chalmers’s Meta-Problem and Kammerer’s cognitively impenetrable phenomenal-concept architecture). Combined with Graziano’s TPJ attention-schema model and Dennett/Kinsbourne’s Orwellian-vs-Stalinesque collapse in Color-Phi (plus Schurger’s stochastic threshold account of Libet’s Readiness Potential), Type-A cognitive neuroscience explains "problem reports" without reifying non-functional qualia—though realists persist that *experiential seeming* already equals consciousness.',
    socraticSequence: [
      'When your desktop shows a little metal trash-can icon, is there a real tin can inside the CPU—or is the icon a simplified shortcut representing real physical file-deletion operations?',
      'In the Color-Phi illusion, if a green flash happens *after* the dot appears to turn green midway, what separates pre-conscious delay (Stalinesque) from post-conscious memory editing (Orwellian)?',
      'What is the sharpest reply a phenomenal realist makes when Frankish calls pain’s qualitative feel an "illusion"?',
    ],
    memorableAnalogy:
      'A desktop trash-can icon (user-interface shortcut representing messy physical operations) paired with the Müller-Lyer lines that stay stubbornly mismatched even when measured equal.',
    commonAudienceTrap:
      'Confusing Strong Illusionism with claiming "humans don’t feel pain or notice red"—missing Frankish’s crucial category of *quasi-phenomenal* physical states.',
  },
  {
    id: 'script-indian-sakshi-svasamvedana',
    topic: 'Sakshi, Svasamvedana & Prakasha-Vimarsha Across Indian Traditions',
    subfield: SF.indianTraditions,
    noviceExplanation:
      'Over a thousand years before contemporary analytic debates, Indian philosophers asked the exact same deepest question: Does consciousness need a *second* thought to light it up (like Nyaya’s follow-up awareness), or does it shine by itself like a lamp (Advaita Vedanta and Buddhist Dignaga)? Meanwhile Samkhya put *all* thinking, memory, and ego inside physical nature (*Prakriti*), leaving pure witness awareness (*Purusha*) completely silent—and Kashmir Shaivism replied that silent light without dynamic self-awareness would be no better than a crystal mirror.',
    expertDefense:
      'Classical Sanskrit traditions map a five-cornered matrix: Samkhya’s dualistic *Purusha* reflected in *sattvic Buddhi*; Advaita’s non-dual invariant *Sakshi-chaitanya* (*Turiya*, Vidyaranya’s *Natakadipa*) and self-luminosity (*svaprakashatva*) defeating Nyaya’s *anuvyavasaya* via infinite regress (*anavastha*); Dignaga/Dharmakirti’s momentary non-substantial *svasamvedana* defended by the Memory Argument and attacked by Candrakirti/Shantideva’s anti-reflexivity; and Utpaladeva/Abhinavagupta’s synthesis uniting static manifestive *Prakasha* with dynamic self-reflective *Vimarsha*.',
    socraticSequence: [
      'Why does Samkhya classify reasoning, memory, and ego-identity (*buddhi* and *ahamkara*) on the *matter* side (*Prakriti*) rather than on the conscious *Purusha* side?',
      'How does Dignaga’s Memory Argument ("you remember *seeing* blue yesterday, not just blue") challenge both Nyaya’s *anuvyavasaya* and Rosenthal’s Higher-Order Thought?',
      'Why does Abhinavagupta accuse purely passive witness consciousness (*Prakasha* without *Vimarsha*) of collapsing into an insentient crystal?',
    ],
    memorableAnalogy:
      'Advaita’s theater lamp shining on actor, crowd, and empty stage alike—challenged by Kashmir Shaivism’s warning that an un-self-knowing crystal isn’t living awareness.',
    commonAudienceTrap:
      'Confusing Advaita’s *Sakshi* with an active Cartesian ego-thinker, OR conflating Buddhist momentary *svasamvedana* with a permanent eternal Self (*Atman*).',
  },
];
