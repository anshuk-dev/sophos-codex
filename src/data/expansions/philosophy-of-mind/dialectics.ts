import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
  TeachingScript,
} from '../../../types/philosophy.ts';
import { SF } from './concepts.ts';

export const addedChains: ConceptualChain[] = [
  {
    id: 'chain-dualism-splintering',
    title: 'Cartesian Interaction → Occasionalism & Harmony → Epiphenomenalism → Non-Cartesian Dualism',
    subfield: SF.DUALISM,
    arcSummary:
      'How Princess Elisabeth’s 1643 contact objection fractured Cartesian substance dualism into theological parallelism, naturalistic epiphenomenalism, property dualism, and embodied non-Cartesian person-dualism.',
    synthesisTakeaway:
      'Every non-reductive dualism must decide which pillar to relinquish: mind-to-body causal efficacy (epiphenomenalism), natural-law autonomy (occasionalism/harmony), substance-level separateness (property dualism), or Cartesian disembodiment (Lowe).',
    linkedConceptIds: [
      'substance-dualism-interaction',
      'occasionalism-preestablished-harmony',
      'epiphenomenalism-huxley-jackson',
      'property-dualism-emergentism',
      'lowe-noncartesian-substance-dualism',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Cartesian Real Distinction',
        thinkerOrText: 'Descartes, Meditations VI (1641)',
        claim:
          'Res cogitans (unextended thinking substance) and res extensa (non-thinking extended substance) are wholly distinct substances capable of existing apart.',
        transitionWhy:
          'Raises the immediate mechanistic question of how an unextended soul can push extended bodily spirits at the pineal gland.',
      },
      {
        stepNumber: 2,
        label: 'Elisabeth’s Contact Critique',
        thinkerOrText: 'Princess Elisabeth of Bohemia (May 1643)',
        claim:
          'Physical motion transfers via spatial surface contact; an unextended mind lacks contact surfaces and cannot intelligibly steer matter.',
        transitionWhy:
          'Early modern Cartesians refused to surrender dualism, so they severed direct finite mind-body causation instead.',
      },
      {
        stepNumber: 3,
        label: 'Occasionalism & Pre-Established Harmony',
        thinkerOrText: 'Malebranche (1674) & Leibniz (1695)',
        claim:
          'God correlates mind and body either on every individual occasion (Malebranche) or by pre-tuning two clockwork substances at creation (Leibniz).',
        transitionWhy:
          'Secular scientific naturalism rejected continuous divine choreography yet still struggled to give non-physical qualia physical force.',
      },
      {
        stepNumber: 4,
        label: 'Naturalistic Epiphenomenalism & Emergent Property Dualism',
        thinkerOrText: 'T.H. Huxley (1874), C.D. Broad (1925), Chalmers (1996)',
        claim:
          'Brain physiology causes emergent phenomenal properties as one-way steam whistles, leaving physical causal closure intact.',
        transitionWhy:
          'Sacrificing mind-to-body causation leaves conscious beliefs unable to justify or cause our verbal claims about consciousness.',
      },
      {
        stepNumber: 5,
        label: 'Non-Cartesian Embodied Person Dualism',
        thinkerOrText: 'E.J. Lowe, Subjects of Experience (1996)',
        claim:
          'Rejects disembodied ghosts while treating the conscious person as a distinct psychological substance constituted alongside (not identical to) its physical animal body.',
        transitionWhy:
          'Shows that dualism survives only by abandoning either downward physical causation or Cartesian unextended substance.',
      },
    ],
  },
  {
    id: 'chain-behaviorism-to-functional-role',
    title: 'Rylean Dispositions → Super-Spartans → Topic-Neutrality → Causal-Role vs. Filler Functionalism',
    subfield: SF.BEHAVIORISM_IDENTITY,
    arcSummary:
      'The post-war analytic transition from behaviorist anti-Cartesianism through contingent brain-identity theory into the divide between role-functionalism and filler-functionalism.',
    synthesisTakeaway:
      'Smart’s attempt to rescue type identity via topic-neutral paraphrases ("something going on like...") accidentally created the blueprint for Armstrong and Lewis’s causal-role functionalism.',
    linkedConceptIds: [
      'ryle-behaviorism',
      'logical-vs-methodological-behaviorism',
      'putnam-super-spartans-perfect-actors',
      'topic-neutral-translations',
      'armstrong-causal-theory-mind',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Category-Mistake Behaviorism',
        thinkerOrText: 'Gilbert Ryle (1949) & Carl Hempel (1949)',
        claim:
          'Mental attributions map onto observable behavioral dispositions rather than occult inner states inside a private theater.',
        transitionWhy:
          'Collapses if pain and its behavioral dispositions can come apart cleanly in thought experiments.',
      },
      {
        stepNumber: 2,
        label: 'Dissociating Pain & Behavior',
        thinkerOrText: 'Hilary Putnam, "Brains and Behavior" (1963)',
        claim:
          'Super-Spartans feel pain with zero wincing dispositions, while Perfect Actors display flawless wincing with zero pain.',
        transitionWhy:
          'Forces materialists to restore inner causal episodes—identifying them empirically with brain processes.',
      },
      {
        stepNumber: 3,
        label: 'Topic-Neutral Identity Theory',
        thinkerOrText: 'U.T. Place (1956) & J.J.C. Smart (1959)',
        claim:
          'Sensation reports describe an inner causal intermediary topic-neutrally ("like what happens when seeing an orange"), which neuroscience discovers is a brain process.',
        transitionWhy:
          'Leaves two challenges: Kripke’s modal rigidity ("pain = C-fibers" cannot be merely contingent) and Putnam’s octopuses (multiple realizability).',
      },
      {
        stepNumber: 4,
        label: 'Armstrong–Lewis Filler Functionalism',
        thinkerOrText: 'D.M. Armstrong (1968) & David Lewis (1972)',
        claim:
          'Folk psychology Ramsey-fies mental states by causal roles, while the actual mental state in humans is identical to the first-order physical realizer filling that role.',
        transitionWhy:
          'Preserves species-specific physical identity while inviting Putnam and Fodor’s split toward substrate-independent role functionalism.',
      },
      {
        stepNumber: 5,
        label: 'Role Functionalism & Multiple Realizability',
        thinkerOrText: 'Hilary Putnam (1967) & Ned Block (1978)',
        claim:
          'Mental kinds are second-order functional roles shared across species, not their diverse first-order biological realizers.',
        transitionWhy:
          'Opens functionalism to absent-qualia objections (China Brain) and triviality puzzles.',
      },
    ],
  },
  {
    id: 'chain-computationalism-limits',
    title: 'Turing Tables → Mentalese Syntax → China Brain & Blockhead → Putnam’s Triviality → Extended Mind',
    subfield: SF.FUNCTIONALISM,
    arcSummary:
      'How computational functionalism matured from rigid Turing tables to compositional Mentalese, confronted semantic/qualia/triviality limits, and spilled outside the skull into extended cognition.',
    synthesisTakeaway:
      'Functionalism cannot live on abstract state-transitions alone: avoiding Blockhead, China Brain, and Putnam’s rock-automaton triviality demands compositional structure, robust counterfactuals, and embodied/environmental coupling.',
    linkedConceptIds: [
      'turing-machine-functionalism',
      'fodor-lot',
      'block-china-brain-absent-qualia',
      'blockhead-string-lookup',
      'putnam-triviality-theorem',
      'clark-chalmers-extended-mind',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Automaton Functionalism',
        thinkerOrText: 'Hilary Putnam (1960, 1967)',
        claim:
          'A mind is a probabilistic finite-state Turing machine defined by input-state-output transition probabilities.',
        transitionWhy:
          'Single-state machine tables cannot capture combinatorial productivity or simultaneous overlapping beliefs.',
      },
      {
        stepNumber: 2,
        label: 'Compositional Mentalese (LOT)',
        thinkerOrText: 'Jerry Fodor, The Language of Thought (1975)',
        claim:
          'Propositional attitudes are computational relations to syntactically structured internal symbols explaining productivity and systematicity.',
        transitionWhy:
          'Faces both internalist/externalist qualia gaps and pure black-box behavioral objections.',
      },
      {
        stepNumber: 3,
        label: 'Absent Qualia & Anti-Behaviorist Architecture',
        thinkerOrText: 'Ned Block (1978 China Brain; 1981 Blockhead)',
        claim:
          'China Brain shows functional equivalence may lack qualia; Blockhead shows canned lookup behavior lacks intelligence.',
        transitionWhy:
          'Meanwhile, mathematical implementation theorems questioned whether physical state transitions even constrain computation.',
      },
      {
        stepNumber: 4,
        label: 'Triviality & Counterfactual Rescue',
        thinkerOrText: 'Hilary Putnam (1988) & David Chalmers (1996)',
        claim:
          'Unconstrained physical state mappings allow any wall to implement every FSA; Chalmers blocks triviality via counterfactual combinatorial state constraints.',
        transitionWhy:
          'Once functional realization is properly constrained by counterfactual causal coupling, why stop at skull boundaries?',
      },
      {
        stepNumber: 5,
        label: 'Active Externalism / Extended Mind',
        thinkerOrText: 'Andy Clark & David Chalmers, "The Extended Mind" (1998)',
        claim:
          'Under the Parity Principle, Otto’s reliably coupled notebook plays the same functional role as Inga’s biological memory.',
        transitionWhy:
          'Redraws the boundary of cognitive functionalism across brain, body, and artifact.',
      },
    ],
  },
  {
    id: 'chain-causation-exclusion-replies',
    title: 'Anomalous Monism → Supervenience Taxonomy → Exclusion Crisis → Subset Powers & Proportionality',
    subfield: SF.MENTAL_CAUSATION,
    arcSummary:
      'The high-stakes dialectic over whether non-reductive physicalism can defend genuine mental causation against Jaegwon Kim’s Supervenience/Exclusion Argument without triggering Causal Drainage.',
    synthesisTakeaway:
      'Simple supervenience cannot secure mental causation; non-reductive physicalists must either adopt constitutive power-inclusion (Shoemaker), interventionist proportionality (Yablo/List-Menzies), or retreat to functional reduction.',
    linkedConceptIds: [
      'davidson-anomalous-monism',
      'weak-strong-global-supervenience',
      'physical-causal-closure',
      'kim-causal-exclusion',
      'shoemaker-subset-powers',
      'yablo-proportionality-interventionism',
      'block-causal-drainage',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Davidson’s Token Monism',
        thinkerOrText: 'Donald Davidson, "Mental Events" (1970)',
        claim:
          'Every causally interacting mental event is token-identical to a physical event, though no strict psychophysical laws exist.',
        transitionWhy:
          'Kim objects that Davidson’s events cause effects strictly in virtue of their physical properties, leaving mental properties inert.',
      },
      {
        stepNumber: 2,
        label: 'Formalizing Supervenience',
        thinkerOrText: 'Jaegwon Kim (1984, 1993)',
        claim:
          'Distinguishes weak (intra-world), strong (cross-world local), and global supervenience—showing correlation alone explains nothing.',
        transitionWhy:
          'Uses strong supervenience together with physical causal closure to construct the Exclusion Argument.',
      },
      {
        stepNumber: 3,
        label: 'The Exclusion Squeeze',
        thinkerOrText: 'Jaegwon Kim, Mind in a Physical World (1998)',
        claim:
          'If P is already a sufficient physical cause of `P*` and M supervenes on P, irreducible M is excluded into epiphenomenalism.',
        transitionWhy:
          'Critics show the exact same exclusion reasoning threatens chemistry and biology too.',
      },
      {
        stepNumber: 4,
        label: 'Causal Drainage Counterattack',
        thinkerOrText: 'Ned Block, "Do Causal Powers Drain Away?" (2003)',
        claim:
          'Exclusion drains causal power downward from mind to neurons, molecules, and potentially bottomless quantum levels.',
        transitionWhy:
          'Motivates metaphysical models where higher-level properties inherit rather than compete with lower-level causation.',
      },
      {
        stepNumber: 5,
        label: 'Subset Powers & Interventionist Proportionality',
        thinkerOrText: 'Sydney Shoemaker (2007); Stephen Yablo (1992); List & Menzies (2009)',
        claim:
          'Realized mental powers are proper subsets of physical powers (non-competing), and mental causes are often more proportionate difference-makers than hyper-specific neural microstates.',
        transitionWhy:
          'Defines the frontier debate between reductive functionalists (Kim) and non-reductive causal realists.',
      },
    ],
  },
  {
    id: 'chain-intentionality-naturalization-vs-pip',
    title: 'Brentano & Chisholm → Searle’s Background → Dretske/Millikan/Fodor → Phenomenal Intentionality',
    subfield: SF.INTENTIONALITY,
    arcSummary:
      'How twentieth-century analytic philosophy sought to explain intentional "aboutness" and error in naturalistic terms—and why contemporary Phenomenal Intentionality flips the explanatory order back to consciousness.',
    synthesisTakeaway:
      'Purely mechanical correlation fails the Disjunction Problem; solving error forces either evolutionary history (Millikan), counterfactual asymmetry (Fodor), pragmatic stances (Dennett), or conscious givenness (PIP).',
    linkedConceptIds: [
      'brentano-intentionality',
      'chisholm-intentional-idioms',
      'searle-intrinsic-derived-background',
      'dretske-structuring-triggering-causes',
      'fodor-disjunction-asymmetric-dependence',
      'phenomenal-intentionality-program',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'The Linguistic Impenetrability of Aboutness',
        thinkerOrText: 'Brentano (1874) & Chisholm (1957)',
        claim:
          'Intentional attitudes exhibit existence-independence, truth-indifference, and referential opacity resistant to simple physical translation.',
        transitionWhy:
          'Prompts naturalists to construct non-semantic causal/biological mechanisms capable of misrepresentation.',
      },
      {
        stepNumber: 2,
        label: 'Crude Covariation & The Disjunction Problem',
        thinkerOrText: 'Fred Dretske (1981) & Jerry Fodor (1987)',
        claim:
          'Pure nomic indication cannot err: if cows-in-fog cause "HORSE," crude covariation makes "HORSE" mean horse-or-cow.',
        transitionWhy:
          'Naturalists split over whether to break symmetry synchronically or historically.',
      },
      {
        stepNumber: 3,
        label: 'Teleosemantics vs. Asymmetric Dependence',
        thinkerOrText: 'Ruth Millikan (1984), Dretske (1988) vs. Fodor (1987)',
        claim:
          'Millikan and Dretske ground normativity and error in evolutionary Proper Functions or recruited structuring causes; Fodor uses synchronic counterfactual dependence.',
        transitionWhy:
          'Still leaves Swampman puzzles and Searlean skepticism toward unconscious symbol manipulation.',
      },
      {
        stepNumber: 4,
        label: 'Intrinsic vs. Derived & Pragmatic Stance',
        thinkerOrText: 'John Searle (1980/83) vs. Daniel Dennett (1987/91)',
        claim:
          'Searle anchors intrinsic intentionality in biological brains plus Background skills; Dennett treats all intentionality as real predictive patterns from the Intentional Stance.',
        transitionWhy:
          'Leaves open whether consciousness itself is what first confers original aboutness.',
      },
      {
        stepNumber: 5,
        label: 'The Phenomenal Intentionality Reversal',
        thinkerOrText: 'Horgan & Tienson (2002); Uriah Kriegel (2013)',
        claim:
          'Original narrow intentionality is constitutively grounded in phenomenal consciousness ("what it is like" to think/perceive), with external reference built atop it.',
        transitionWhy:
          'Reunites Brentano’s intentionality directly with phenomenology and consciousness studies.',
      },
    ],
  },
  {
    id: 'chain-externalism-epistemic-fallout',
    title: 'Putnam Twin Earth → Burge Social Deference → Narrow Content → McKinsey & Slow Switching → First-Person Authority',
    subfield: SF.EXTERNALISM,
    arcSummary:
      'How semantic externalism triggered an epistemological crisis over armchair self-knowledge and mental causation, forcing new theories of non-observational self-authority and triangulation.',
    synthesisTakeaway:
      'Externalism shows meanings depend on world and society, yet self-knowledge survives because second-order cogito judgments inherit rather than observe first-order externalist contents.',
    linkedConceptIds: [
      'semantic-externalism',
      'burge-social-anti-individualism',
      'narrow-vs-wide-content',
      'mckinsey-boghossian-self-knowledge-puzzle',
      'burge-davidson-first-person-authority',
      'davidson-swampman-triangulation',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Natural-Kind & Social Externalism',
        thinkerOrText: 'Hilary Putnam (1975) & Tyler Burge (1979)',
        claim:
          'Physical duplicates differ in mental content if their environment (H2O vs. XYZ) or community usage ("arthritis") differs.',
        transitionWhy:
          'Immediately raises two alarms: how can wide content drive local skull-bound behavior, and how can we know our own thoughts from an armchair?',
      },
      {
        stepNumber: 2,
        label: 'The Narrow-Content Retreat',
        thinkerOrText: 'Jerry Fodor (1980, 1987) & Two-Factor Semantics',
        claim:
          'Splits internal syntactic/narrow functional role (shared across Twins) from wide external truth-conditions.',
        transitionWhy:
          'Eventually questioned even by Fodor (1994), while epistemologists raised a deeper incompatibility challenge.',
      },
      {
        stepNumber: 3,
        label: 'McKinsey’s Recipe & Slow Switching',
        thinkerOrText: 'Paul Boghossian (1989) & Michael McKinsey (1991)',
        claim:
          'Armchair knowledge of thinking "water" plus philosophical externalism seems to prove empirical facts (H2O exists!) without empirical inquiry; slow teleporting defeats inward discrimination.',
        transitionWhy:
          'Presses externalists to abandon Cartesian "inner scan" self-knowledge.',
      },
      {
        stepNumber: 4,
        label: 'Non-Observational Authority & Transmission Limits',
        thinkerOrText: 'Tyler Burge (1988), Donald Davidson (1984), Crispin Wright',
        claim:
          'Second-order cogito thoughts ("I judge that water is wet") directly embed and inherit the first-order content without observation, while epistemic warrant fails to transmit from armchair externalism to empirical chemistry.',
        transitionWhy:
          'Refines externalism from a crude causal story into a nuanced social-intersubjective theory of self-knowledge and triangulation.',
      },
      {
        stepNumber: 5,
        label: 'Swampman & Triangulation Limits',
        thinkerOrText: 'Donald Davidson (1987, 1992)',
        claim:
          'Causal history and two-person triangulation fix determinate reference—at the counterintuitive cost of stripping accidental molecular duplicates of initial thought.',
        transitionWhy:
          'Draws the clearest boundary between synchronic internalist and historical-social externalist minds.',
      },
    ],
  },
  {
    id: 'chain-person-agency-other-minds',
    title: 'Locke’s Memory → Butler/Reid → Parfit’s Fission → Olson’s Animalism → Frankfurt’s Volitions',
    subfield: SF.PERSONAL_IDENTITY,
    arcSummary:
      'From early modern forensic memory theories of the person through fission-induced reductionism and biological Animalism to hierarchical theories of responsible agency.',
    synthesisTakeaway:
      'Whether we persist as psychological streams (Relation R) or biological organisms (Animalism), personhood as moral agency additionally demands reflective endorsement (second-order volitions) and intersubjective recognition.',
    linkedConceptIds: [
      'locke-psychological-memory-criterion',
      'parfit-relation-r-fission',
      'olson-animalism-vs-williams',
      'frankfurt-hierarchical-volitions-cases',
      'other-minds-analogy-vs-tom',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Locke’s Forensic Consciousness',
        thinkerOrText: 'John Locke, Essay II.27 (1694)',
        claim:
          'Distinguishes biological "man" from moral "person," tying personal identity over time to appropriated conscious memory.',
        transitionWhy:
          'Collapsed under Butler’s circularity objection and Reid’s Brave Officer transitivity counterexample.',
      },
      {
        stepNumber: 2,
        label: 'Overlapping Continuity & Fission',
        thinkerOrText: 'Sydney Shoemaker & Derek Parfit (1984)',
        claim:
          'Replaces direct memory with overlapping q-memory continuity (Relation R)—revealing in double-hemisphere fission that survival matters even where numerical identity fails.',
        transitionWhy:
          'Critics challenge psychological intuition via body-framing asymmetry and biological organism persistence.',
      },
      {
        stepNumber: 3,
        label: 'Body Framing & Biological Animalism',
        thinkerOrText: 'Bernard Williams (1970) & Eric Olson (1997)',
        claim:
          'Williams shows torture fears follow the body under memory-erasure framing; Olson argues via the "Too Many Thinkers" puzzle that we are essentially human animals.',
        transitionWhy:
          'Separates *metaphysical persistence* (organism vs. stream) from *moral personhood and free agency*.',
      },
      {
        stepNumber: 4,
        label: 'Hierarchical Volitions & Alternate Possibilities',
        thinkerOrText: 'Harry Frankfurt (1969, 1971)',
        claim:
          'Personhood depends on second-order volitions endorsing which first-order desire moves us; moral responsibility survives without alternate possibilities in Black/Jones cases.',
        transitionWhy:
          'Connects inner agential endorsement directly to how we attribute minds and responsibility to others.',
      },
      {
        stepNumber: 5,
        label: 'Attributing Minds & Agency to Others',
        thinkerOrText: 'Mill (1865), Wittgenstein (1953), Goldman / Gopnik',
        claim:
          'Moves beyond shaky N=1 analogy toward public expressive criteria, folk theory-building, and empathetic offline simulation.',
        transitionWhy:
          'Unifies personal identity, agency, and social cognition inside a single philosophy of mind.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'arg-elisabeth-interaction',
    title: 'Princess Elisabeth’s Contact & Mechanistic Interaction Argument',
    subfield: SF.DUALISM,
    proponent: 'Princess Elisabeth of Bohemia',
    sourceWork: 'Letter to René Descartes, 6 May 1643 (AT III 661)',
    premises: [
      '1. Every causal determination of physical motion in Cartesian mechanics requires impulse—specifically physical contact between the mover’s surface and the moved body, plus spatial extension in both.',
      '2. By Descartes’s Real Distinction, the soul (res cogitans) is wholly immaterial and strictly non-extended.',
      '3. Nothing wholly non-extended can touch, push, or physically impel an extended bodily organ (such as animal spirits at the pineal gland).',
    ],
    bridgeRule:
      'Cross-categorical causation between disjoint essence-domains lacks an intelligible transfer mechanism under Cartesian physics.',
    conclusion:
      'Therefore, an immaterial Cartesian soul cannot intelligibly initiate or redirect physical motion in the human body.',
    steelmanVersion:
      'Even without assuming naive billiard-ball push-contact, Cartesian dualism specifies no law-governed quantity or interface explaining how non-spatial mental volitions alter spatial momentum vectors without violating energy/momentum conservation.',
    classicObjection:
      'Descartes (21 May 1643) replied that we possess a third "primitive notion" of mind-body *union*—analogous to how scholastic gravity acts across bodies without contact—experienced directly in everyday sensory life rather than purely geometric intellect.',
    counterReply:
      'Elisabeth retorted (10 June 1643) that citing scholastic "heavy quality" analogies only repeats an unintelligible occult physics Descartes himself rejected, and that feeling union does not explain *how* an unextended substance steers physiological motion.',
    seminarDebateMove:
      'When a defender appeals to quantum indeterminacy or "union" to save Cartesian dualism, ask Elisabeth’s question sharply: "Changing the physical threshold from pineal push to synaptic quantum probabilities still fails to specify how a *non-spatial* decision biases a *spatial* probability distribution."',
    teachingAnalogy:
      'Asking how a non-extended thought pushes an extended neuron is like asking what color the number seven is so it can trigger a light sensor.',
  },
  {
    id: 'arg-putnam-spartans',
    title: 'Putnam’s Super-Spartan Refutation of Logical Behaviorism',
    subfield: SF.BEHAVIORISM_IDENTITY,
    proponent: 'Hilary Putnam',
    sourceWork: '"Brains and Behavior" (1963)',
    premises: [
      '1. Logical behaviorism asserts that having pain is logically/analytically equivalent to exhibiting or being disposed to exhibit pain-behavior under appropriate stimuli.',
      '2. We can coherently conceive a community of "Super-Spartans" conditioned from birth never to wince, flinch, or report pain—even altering their dispositions—yet genuinely feeling intense physical agony when cut or burned.',
      '3. Conversely, "Perfect Actors" can exhibit every overt pain disposition while experiencing zero pain.',
    ],
    bridgeRule:
      'Conceptual equivalence fails whenever either side of the biconditional can obtain coherently without the other.',
    conclusion:
      'Therefore, pain cannot be analytically reduced to behavioral dispositions; pain is an internal state that causes (rather than consists in) pain behavior.',
    steelmanVersion:
      'Even if we refine behaviorism with rich counterfactuals ("would groan *if* given truth serum"), those conditionals work only by referencing *other* mental states (desire to conceal, beliefs about truth serum), rendering behaviorism circular or false.',
    classicObjection:
      'Sophisticated Ryleans argue we never even attribute "pain" to Super-Spartans unless *some* public or neurological manifestation connects the state to ordinary human concepts, or else we rely on hidden counterfactual dispositions ("if not trained, they would groan").',
    counterReply:
      'Putnam pushes further with "X-worlders" whose neurophysiology lacks pain-motor links entirely yet retains sensory pain circuits, showing causal-explanatory primacy belongs to inner states rather than counterfactual conditionals.',
    seminarDebateMove:
      'Trap behaviorists in the Circularity-or-Counterexample Squeeze: either specify dispositions purely physically (killed by Super-Spartans/Perfect Actors), or sneak beliefs and desires into the ceteris paribus clause (admitting inner mental states!).',
    teachingAnalogy:
      'Saying pain is just "disposed to groan" is like saying polio is just "limping"—a person suppressing a limp or an actor faking one separates the hidden disease from its outward symptom.',
  },
  {
    id: 'arg-kripke-modal-identity',
    title: 'Kripke’s Modal Rigidity Argument Against Pain-Brain Identity',
    subfield: SF.BEHAVIORISM_IDENTITY,
    proponent: 'Saul A. Kripke',
    sourceWork: 'Naming and Necessity (1980), Lecture III',
    premises: [
      '1. Both "pain" and "C-fiber firing" are rigid designators (each picks out the exact same phenomenon across every possible world where it exists).',
      '2. If A = B and both "A" and "B" are rigid designators, then A = B must be metaphysically *necessary* (true in every possible world), even if discovered empirically a posteriori.',
      '3. In standard scientific identities like "Heat = mean molecular motion," the seeming contingency ("couldn’t heat exist without molecular motion?") is explained away because "heat" fixes its reference via a contingent *epistemic appearance* (how heat feels to skin—one could feel that sensation without molecular motion).',
      '4. For "pain," however, the qualitative feeling *is* pain itself—there is no non-pain intermediary appearance to peel away from C-fiber firing.',
    ],
    bridgeRule:
      'Absent an appearance/reality split that explains away the intuition of contingency, apparent modal separability tracks genuine metaphysical non-identity.',
    conclusion:
      'Therefore, neither Type Identity ("pain = C-fiber firing") nor Token Identity ("this pain = this neural firing") can treat the identity as merely contingent; since pain without C-fibers (and C-fibers without felt pain) appears coherently conceivable, the identity fails.',
    steelmanVersion:
      'Kripke grants physicalists every single a posteriori triumph ("Water = H2O," "Lightning = electrical discharge")—and then shows the exact structural reason why pain refuses that template: water’s essence isn’t its watery look, whereas pain’s essence IS its painful feel.',
    classicObjection:
      'Phenomenal Concept Strategists (Brian Loar, David Papineau) reply that "pain" rigidly designates a brain state via a *direct recognitional/phenomenal concept* that shares no a priori conceptual links with neuroscientific concepts—generating an *epistemic* illusion of contingency without requiring distinct non-physical properties.',
    counterReply:
      'Kripkeans and Chalmers reply that if a concept picks out C-fibers directly via its felt phenomenal mode of presentation, then either that mode of presentation already introduces a distinct qualitative property (reopening dualism), or else it leaves unexplained how an opaque concept could yield transparent acquaintance with pain’s essence.',
    seminarDebateMove:
      'Stop anyone saying "Kripke thinks identity is analytic!" immediately: "No—Kripke *proved* a posteriori necessary identities exist! His sting is that *unlike* water/H2O, pain has no contingent appearance-shell to blame for the illusion of separability."',
    teachingAnalogy:
      'You can separate "a 100°F thermometer reading or warm feel" from molecular kinetic energy (that’s how heat *shows up* to us). You cannot separate "feeling excruciating" from pain—that IS pain.',
  },
  {
    id: 'arg-block-china-brain',
    title: 'Block’s China Brain (Absent Qualia) Argument Against Functionalism',
    subfield: SF.FUNCTIONALISM,
    proponent: 'Ned Block',
    sourceWork: '"Troubles with Functionalism" (1978)',
    premises: [
      '1. Functionalism claims that any system instantiating the exact functional organization (input-state-output causal roles) of a conscious human mind possesses every mental state, including qualitative experience (pain, visual redness).',
      '2. We could organize one billion citizens across China with two-way radios, satellite boards, and rule sheets to mirror the exact causal signal-flow of a human brain driving a robot body for one hour.',
      '3. It is deeply dubious—and certainly not conceptually guaranteed—that the nation-wide crowd system possesses genuine subjective qualia (Absent Qualia).',
    ],
    bridgeRule:
      'A candidate metaphysical reduction of mental states fails if a system can satisfy all defining conditions while plausibly lacking the target phenomenon.',
    conclusion:
      'Therefore, pure causal-role functionalism is overly liberal and cannot adequately account for phenomenal consciousness.',
    steelmanVersion:
      'Even if biological neurons happen to realize functional states in us, functionalism claims the *abstract organization alone* suffices regardless of substrate scale or medium—yet scaling neurons up to radio-equipped citizens exposes that functional organization alone fails to entail phenomenal feel.',
    classicObjection:
      'Functionalists (Daniel Dennett, David Chalmers in his "organizational invariance" defense, Lycan) reply that the China Brain looks absurd only because we imagine slow scale and secretly identify with individual citizens ("Little Sam doesn’t feel the pain!")—just as shrinking inside a human brain shows individual neurons don’t feel pain either.',
    counterReply:
      'Block grants that *intuition alone* isn’t an apodictic proof, yet points out functionalists owe a positive account of why macro-radio organization suffices for subjective feel when its components are themselves conscious agents unaware of the macro-state—leaving functionalism with the burden of explaining away absent-qualia plausibility.',
    seminarDebateMove:
      'Never confuse China Brain with Searle’s Chinese Room! Ask: "Does the China Brain refute *intentional belief/syntax* or *phenomenal qualia*?" Answer: Block’s China Brain targets *qualia* (experiential feel) via scale-substitution; Searle’s Chinese Room targets *semantic understanding* via syntax.',
    teachingAnalogy:
      'If every citizen in Tokyo flips switches mimicking one neuron in your visual cortex, Tokyo’s power grid executes the math—does Tokyo collectively see the color crimson?',
  },
  {
    id: 'arg-fodor-special-sciences',
    title: 'Fodor’s "Special Sciences" Autonomy Argument Against Type Reduction',
    subfield: SF.MENTAL_CAUSATION,
    proponent: 'Jerry Fodor',
    sourceWork: '"Special Sciences (Or: The Disunity of Science as a Working Hypothesis)" (1974)',
    premises: [
      '1. Classical Nagel-style intertheoretic reduction requires biconditional bridge laws linking every natural kind predicate S in a special science (psychology, economics) with a single unified natural kind predicate P in fundamental physics.',
      '2. Multiply realizable special-science kinds—such as "monetary exchange" (paper bills, cowrie shells, ledger bytes) or "pain" (human C-fibers, octopod ganglia, alien circuits)—correspond only to wildly open-ended, heterogeneous physical disjunctions (P1 ∨ P2 ∨ P3...).',
      '3. An arbitrary messy disjunction of physical events is NOT a unified physical natural kind capable of supporting counterfactual physical laws.',
    ],
    bridgeRule:
      'Explanatory kinds in a higher-level science cannot be reduced to physics if their physical realizers share no unified physical kind-properties.',
    conclusion:
      'Therefore, psychology and other special sciences exhibit genuine explanatory autonomy under token physicalism—without type-identity bridge laws.',
    steelmanVersion:
      'Even though every single dollar transaction is strictly physical (token physicalism), Gresham’s Law ("bad money drives out good") captures real counterfactual economic patterns wholly invisible in quantum electrodynamics.',
    classicObjection:
      'Jaegwon Kim ("Multiple Realization and the Metaphysics of Reduction", 1992) objects that if P1, P2, P3 share *zero* causal uniformity physically, then M ("pain") is not a genuine causal natural kind either—merely a heterogeneous disjunctive concept—and genuine scientific laws splinter into *species-specific* local reductions (human-pain = P_human).',
    counterReply:
      'Fodor ("Special Sciences: Still Autonomous After All These Years", 1997) replies that unified counterfactual regularities *do* hold across diverse realizers at the functional/psychological level (making "pain" or "belief" projectible causal kinds even when realized heterogeneously), so Kim begs the question by privileging physical microstructure as the sole arbiter of "real kindhood."',
    seminarDebateMove:
      'Use Fodor’s monetary-exchange example when someone claims "everything real reduces to particle physics": ask them to write a particle-physics law explaining why cryptocurrency and gold coins both obey supply-and-demand!',
    teachingAnalogy:
      'You can build a working mousetrap from wood, titanium, or laser sensors. No metallurgical equation unites all three, yet "mousetrap" predicts mice getting caught reliably across all materials.',
  },
  {
    id: 'arg-fodor-disjunction-asymmetric',
    title: 'Fodor’s Asymmetric Dependence Argument for Naturalized Content',
    subfield: SF.INTENTIONALITY,
    proponent: 'Jerry Fodor',
    sourceWork: 'Psychosemantics (1987), Ch. 4 ("Meaning and the World Order")',
    premises: [
      '1. Under crude causal covariation, mental symbol "HORSE" represents whatever nomically causes it—forcing cow-at-dusk errors to collapse "HORSE" into meaning the disjunction (horse ∨ cow-at-dusk) and eliminating the possibility of false representation.',
      '2. True and false causal links are not symmetric: dark-night cows trigger "HORSE" *only because* horses already trigger "HORSE" (the cow-law is parasitic on the horse-law), whereas horses would still trigger "HORSE" even if cows never did.',
      '3. Adding teleological history (Millikan) fails to separate causal relevance from evolutionary accidents in Swampman-like or non-adapted concepts.',
    ],
    bridgeRule:
      'Where one causal-nomic law depends counterfactually on a second law without the converse holding, the primary law fixes determinate semantic content while the dependent law constitutes error.',
    conclusion:
      'Therefore, a symbol S means X (excluding false positives Y) when X’s causing S is nomically independent of Y’s causing S, while Y’s causing S asymmetrically depends on X’s causing S.',
    steelmanVersion:
      'Asymmetric dependence rescues truth-and-error inside pure physics/nomic counterfactuals without borrowing unreduced intentionality or invoking biological evolutionary history.',
    classicObjection:
      'Ruth Millikan and Karen Neander object that in real biology (e.g., a frog snapping at flies vs. indistinguishable lead BBs, or poisonous Batesian mimics), breaking the *fly* link in nearby counterfactual worlds might not cleanly erase the *black-dot* response—whereas evolutionary Proper Function explains directly why the frog’s detector was selected for flies, not BBs.',
    counterReply:
      'Fodor counters that biological selection cannot discriminate *co-extensive* properties (e.g., flies vs. little-black-moving-nutritious-dots, "the frog’s-eye problem"), arguing synchronic counterfactual laws cut finer than Darwinian fitness—though critics respond asymmetric dependence struggles with the exact same co-extension problem.',
    seminarDebateMove:
      'Challenge a Fodorian in seminar with "Twin-Fly": if an indistinguishable non-nutritious robot fly triggers the frog’s snap identically by surface geometry, does erasing real flies really stop robot flies from triggering the visual detector?',
    teachingAnalogy:
      'Counterfeit $100 bills only fool cashiers because real $100 bills exist; wipe out genuine currency and counterfeits lose their power—not the other way around.',
  },
  {
    id: 'arg-mckinsey-externalism',
    title: 'McKinsey’s Anti-Individualism vs. Privileged Access Reductio',
    subfield: SF.EXTERNALISM,
    proponent: 'Michael McKinsey',
    sourceWork: '"Anti-Individualism and Privileged Access" (Analysis, 1991)',
    premises: [
      '1. Privileged Access (Armchair Self-Knowledge): I can know *a priori* (from the armchair, without empirical world-investigation) that I am currently thinking the thought *that water is wet*.',
      '2. Armchair Externalism: Semantic externalism (Putnam/Burge) can be known *a priori* by philosophical thought-experiment reflection—yielding the conditional: "If I am thinking *that water is wet*, then an external physical/social environment (e.g., H2O or linguistic experts) exists outside my mind."',
      '3. Epistemic Closure: If I know P a priori and know (P -> Q) a priori, I can deduce and thereby come to know Q a priori.',
    ],
    bridgeRule:
      'Any conjunction of premises that implies we can acquire substantive empirical knowledge of the external physical environment purely from the armchair forms a reductio.',
    conclusion:
      'Therefore, Semantic Externalism (as knowable from the armchair) and Armchair Privileged Access cannot both be true without restricting epistemic closure/warrant.',
    steelmanVersion:
      'McKinsey’s three-line argument appears to give Descartes’s armchair meditator a ridiculous one-minute refutation of external-world skepticism—just think "water is wet," invoke Putnam, and deduce H2O exists outside without looking out the window!',
    classicObjection:
      'Martin Davies and Crispin Wright argue **Failure of Warrant Transmission**: although closure holds for truth, the warrant I have for premise 1 (introspecting "I’m thinking water is wet") *presupposes* external environmental reliability, so it cannot transmit new non-circular justification to premise 3 ("H2O exists"). Separately, Tyler Burge points out thinking "water" only requires *social* or *possible* natural-kind grounding rather than personally verifying H2O.',
    counterReply:
      'McKinsey and Boghossian reply that denying warrant transmission across basic modus ponens ("P, P->Q, therefore Q") destabilizes ordinary deductive reasoning—or forces externalists to admit our own thought-contents aren’t purely transparent to introspection.',
    seminarDebateMove:
      'Always write McKinsey’s 3 steps verbatim and force your opponent to pick a horn: drop Armchair Self-Knowledge, drop A Priori Externalism, or reject Warrant Transmission across `P, P -> Q |- Q`.',
    teachingAnalogy:
      'Like trying to verify your house has a basement by sitting blindfolded in the attic: "I know I’m in the attic; philosophy says attics require basements; therefore I know empirically a basement exists!"—something fishy happened with justification transmission.',
  },
  {
    id: 'arg-parfit-fission',
    title: 'Parfit’s Branching Fission Argument ("Identity Is Not What Matters")',
    subfield: SF.PERSONAL_IDENTITY,
    proponent: 'Derek Parfit',
    sourceWork: 'Reasons and Persons (1984), Ch. 12',
    premises: [
      '1. Suppose your brain’s left and right hemispheres are equipotent; destroying one hemisphere while transplanting the other into a brainless body yields survival with full Relation R (psychological connectedness and continuity).',
      '2. Now transplant BOTH hemispheres simultaneously into two separate brainless bodies, creating Lefty and Righty—each fully psychologically continuous with you.',
      '3. Because Lefty and Righty are distinct people living separate lives (Lefty ≠ Righty), by the logic of numerical identity (one-to-one transitivity), you cannot be identical to *both*; nor can you arbitrarily be identical only to one.',
      '4. Yet having *two* survivors who carry forward your memories, values, and projects cannot rationally be *worse* than survival (how could a double success equal death?!).',
    ],
    bridgeRule:
      'If everything rational prudence values in survival ("Relation R") obtains cleanly in a scenario where strict numerical identity fails, then strict numerical identity is not what prudentially matters.',
    conclusion:
      'Therefore, personal identity is NOT a deep indivisible Cartesian fact and is NOT what matters in survival—what matters is Relation R (psychological continuity/connectedness).',
    steelmanVersion:
      'Parfit turns Locke and Shoemaker’s psychological criterion inside out: rather than patching continuity with an artificial "non-branching" clause to mimic identity, Parfit embraces branching to prove identity itself is merely an extrinsic bookkeeping label.',
    classicObjection:
      'David Lewis ("Survival and Identity", 1976) objects with 4D Perdurantism ("worm theory"): two overlapping four-dimensional spacetime persons shared your pre-fission body stages all along, so identity survives cleanly via multiple-person overlap! Meanwhile, Eric Olson (Animalism) denies *either* hemisphere transplant preserves the human biological organism—both Lefty and Righty are new cerebrum-recipients, or the living animal stayed behind.',
    counterReply:
      'Parfit counters Lewis by asking whether two distinct people were literally thinking my single pre-fission thoughts (counting too many thinkers before fission!)—and challenges Olson’s Animalism by asking why anyone should care more about a cerebrum-less biological organism left in a hospital bed than the conscious person waking up with all one’s memories.',
    seminarDebateMove:
      'Ask any opponent of Parfit: "Suppose the surgeon drops and destroys the right hemisphere by accident—you survive in Lefty. Now suppose she saves BOTH hemispheres—did saving the second hemisphere kill you?" Watch the non-branching intuition crumble.',
    teachingAnalogy:
      'If a single river splits cleanly into two equal forks downstream, neither fork is exclusively "the original river," yet not a drop of water disappeared.',
  },
  {
    id: 'arg-frankfurt-pap',
    title: 'Frankfurt’s Counterexample Against the Principle of Alternate Possibilities',
    subfield: SF.PERSONAL_IDENTITY,
    proponent: 'Harry G. Frankfurt',
    sourceWork: '"Alternate Possibilities and Moral Responsibility" (Journal of Philosophy, 1969)',
    premises: [
      '1. The Principle of Alternate Possibilities (PAP) states: A person is morally responsible for what they have done only if they could have done otherwise.',
      '2. Neuroscientist Black implants a hidden monitoring-and-control chip in Jones’s brain: if Jones shows any neural sign of deciding *not* to vote for Candidate A, Black’s chip will immediately activate and force Jones to vote for A; if Jones decides on his own to vote for A, the chip stays completely dormant.',
      '3. On election day, Jones deliberates autonomously and chooses on his own to vote for A, so Black’s chip never fires.',
      '4. Intuitively, Jones is fully morally responsible for voting for A (since Black played zero causal role in Jones’s actual deliberation), even though Jones could NOT have done otherwise.',
    ],
    bridgeRule:
      'A necessary condition (PAP) is refuted by a single coherent case where moral responsibility holds while alternate possibilities are absent.',
    conclusion:
      'Therefore, PAP is false: moral responsibility depends on the *actual causal sequence* issuing from the agent’s own endorsed volitions, not on the availability of alternative possibilities.',
    steelmanVersion:
      'Even if causal determinism closes off every counterfactual branch into the future, moral responsibility survives provided the actual deterministic chain runs authentically through the agent’s own reasons-responsive second-order volitions rather than coercion.',
    classicObjection:
      'Libertarian critics (David Widerker, Carl Ginet, Robert Kane) raise the **Dilemma Defense**: how can Black’s chip tell whether Jones is going to decide for A *without* already assuming determinism? If Black watches a prior neurological sign ("blushing before choosing B"), either that sign *determines* the choice (begging the question against libertarians!) or it is merely probabilistic (leaving Jones a tiny "flicker of freedom" to choose differently before the chip fires!).',
    counterReply:
      'Compatibilists (John Martin Fischer, Alfred Mele) build "Buffer" / "Blockage" Frankfurt cases where even any flicker of freedom is an involuntary neural quirk rather than a robust morally relevant alternative—arguing a mere involuntary neural twitch cannot ground genuine moral responsibility.',
    seminarDebateMove:
      'When someone says "Determinism kills free will because nobody could do otherwise," immediately separate **Leeway Freedom** (ability to do otherwise -> PAP) from **Sourcehood / Actual-Sequence Freedom** (whether *you* authored the choice -> Frankfurt).',
    teachingAnalogy:
      'If you happily choose to stay inside a cozy library for two hours, the fact that someone secretly locked the door from the outside without your ever trying the handle doesn’t make your staying involuntary.',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'proto-dualism-taxonomy',
    title: 'Dualism, Monism & Interaction Audit Protocol',
    subfield: SF.DUALISM,
    purpose:
      'A 5-phase diagnostic workflow for pinpointing the exact ontological commitments of any dualist or monist theory of mind without collapsing substance, property, and neutral monist positions together.',
    steps: [
      {
        phase: '1. Audit Substance Count vs. Property Count',
        operation:
          'Verify whether the theorist posits two distinct kinds of *substances* capable of independent existence (Descartes, Lowe) or one physical substance bearing two irreducible families of *properties* (Broad, Chalmers).',
        edgeCaseFailure:
          'Calling Chalmers or Nagel a "substance dualist" simply because they reject reductive materialism.',
      },
      {
        phase: '2. Check Causal Architecture (Two-Way vs. One-Way vs. Parallel)',
        operation:
          'Determine whether mind affects body directly (Cartesian interaction), only receives one-way neural effects (epiphenomenalism), or runs cleanly without direct cross-interaction (Malebranche occasionalism, Leibniz pre-established harmony).',
        edgeCaseFailure:
          'Attacking epiphenomenalism with Elisabeth’s pineal-contact problem when epiphenomenalism already denies mind-to-body causation.',
      },
      {
        phase: '3. Test Conceivability-to-Possibility Bridges',
        operation:
          'Check how the theorist defends moving from imagining mind without body to real metaphysical separability (Descartes’s complete notions vs. Arnauld’s triangle ignorance vs. Kripke’s rigid designation).',
        edgeCaseFailure:
          'Treating "I can picture floating outside my skull" as equivalent to ideal positive conceivability.',
      },
      {
        phase: '4. Audit Epistemic Self-Knowledge Under Epiphenomenalism',
        operation:
          'If the model denies mind-to-body causation, test whether it can explain how we know and talk about our own sensations without making phenomenal beliefs causally detached from qualia.',
        edgeCaseFailure:
          'Assuming epiphenomenalism is "safe" simply because it respects physical causal closure.',
      },
      {
        phase: '5. Separate Neutral Monism from Panpsychism & Materialism',
        operation:
          'Check whether the basic reality is genuinely *neither* mental nor physical (James/Russell Neutral Monism) rather than intrinsically proto-experiential (Russellian Panpsychism) or strictly non-mental (Physicalism).',
        edgeCaseFailure:
          'Lumping Russell’s 1921 neutral monism and Strawson’s 2006 panpsychism together as identical views.',
      },
    ],
    workedCase: {
      scenario:
        'A student writes: "Leibniz’s pre-established harmony and Huxley’s epiphenomenalism are basically identical to Descartes’s interactionism because both are dualist views where pineal glands violate physics."',
      diagnosis:
        'Three errors require separation: (1) Neither Leibniz nor Huxley violates physical energy conservation or relies on pineal push-interaction—Leibniz keeps mental and physical realms strictly parallel without transeunt contact, while Huxley makes causation strictly one-way (brain -> mind) precisely to protect physical closure; (2) Leibniz is a monadological idealist/parallelism theorist whereas Huxley posits physical bodies generating inert mental byproducts; (3) Only Descartes’s two-way interactionism triggers Elisabeth’s direct-contact conservation critique, whereas epiphenomenalism faces the *epistemic* self-stultification critique instead.',
    },
    applyInDebateOrTeaching:
      'Before critiquing any dualist opponent, draw a 2×2 matrix on the board (`Substance vs. Property` × `Interactive vs. Non-Interactive`) and force them to plant their flag in one cell.',
  },
  {
    id: 'proto-functional-reduction-test',
    title: 'Behaviorism, Identity & Functionalism Stress-Test Protocol',
    subfield: SF.FUNCTIONALISM,
    purpose:
      'A 5-phase procedure for separating behavioral, hardware-identity, filler-functional, role-functional, and extended-cognition theories under canonical counterexamples.',
    steps: [
      {
        phase: '1. Distinguish Meaning-Reduction from Empirical Realizer',
        operation:
          'Ask whether mental terms analytically mean dispositions (Ryle/Hempel), analytically specify causal roles via Ramsey sentences (Lewis/Armstrong), or refer via empirical cognitive psychology (Fodor/Block psychofunctionalism).',
        edgeCaseFailure:
          'Confusing Smart’s topic-neutral empirical identity ("something like X turns out to be C-fibers") with analytical synonymy ("pain means C-fibers").',
      },
      {
        phase: '2. Run the Behaviorist Dissociation Pair',
        operation:
          'Apply Putnam’s Super-Spartans (pain without behavior) and Perfect Actors (behavior without pain) plus Blockhead (lookup-table Turing compliance) to test whether inner causal processing is required.',
        edgeCaseFailure:
          'Assuming Turing-test input-output equivalence automatically guarantees internal cognitive processing.',
      },
      {
        phase: '3. Audit Role vs. Filler Functionalism',
        operation:
          'Determine whether "pain" denotes the *second-order functional role* (Putnam/Fodor -> multiply realizable across octopuses) or the *first-order physical occupant* playing that role in humans (Armstrong/Lewis -> species-local physical reduction).',
        edgeCaseFailure:
          'Assuming all functionalists reject type-identity when Armstrong and Lewis actually *use* functional definitions to deduce physical identity.',
      },
      {
        phase: '4. Apply Chauvinism vs. Liberalism & Triviality Checks',
        operation:
          'Test against Octopuses (too chauvinistic -> hits type identity), China Brain (too liberal -> hits absent qualia), and Putnam’s Triviality Theorem (requires counterfactual combinatorial constraints to stop rocks implementing FSAs).',
        edgeCaseFailure:
          'Confusing Searle’s semantic Chinese Room with Block’s qualia-targeting China Brain.',
      },
      {
        phase: '5. Audit Vehicle Boundaries (Skull vs. Extended Mind)',
        operation:
          'Apply Clark & Chalmers’s Parity Principle plus "glue and trust" criteria alongside Adams & Aizawa’s "Mark of the Cognitive" (non-derived content + cognitive processes) to evaluate external notebooks.',
        edgeCaseFailure:
          'Equating Putnam’s passive semantic externalism (meaning fixed by distant H2O) with active vehicle externalism (Otto’s causally coupled notebook).',
      },
    ],
    workedCase: {
      scenario:
        'An AI engineer argues: "Since Blockhead passes a 1-hour chat test, Putnam’s multiple realizability proves Blockhead is conscious and proves Clark & Chalmers’s Extended Mind is false because notebooks aren’t biological."',
      diagnosis:
        'Three conceptual inversions occur here: (1) Blockhead is a *counterexample* to pure behavioral Turing criteria—its internal brute lookup table lacks genuine compositional cognition, let alone phenomenal consciousness; (2) Putnam’s multiple realizability explicitly *rejects* biological chauvinism ("carbon isn’t required if silicon plays the role"), which actually aligns in spirit with Clark & Chalmers’s Parity Principle rather than refuting it; (3) To critique Extended Mind credibly, one must press Adams & Aizawa’s *Coupling-Constitution Fallacy* or demand intrinsic non-derived representation, not appeal to bio-chauvinism.',
    },
    applyInDebateOrTeaching:
      'Use the "Goldilocks Ruler" when teaching 20th-century mind: Behaviorism & China Brain risk being *too liberal*; Type Identity & Bio-chauvinism risk being *too restrictive*; Role Functionalism + LOT tries to thread the needle.',
  },
  {
    id: 'proto-mental-causation-exclusion',
    title: 'Kim’s Exclusion & Non-Reductive Causation Adjudication Protocol',
    subfield: SF.MENTAL_CAUSATION,
    purpose:
      'A 5-phase analytical audit for evaluating whether a physicalist model actually secures genuine mental causation or covertly collapses into epiphenomenalism, reduction, or overdetermination.',
    steps: [
      {
        phase: '1. Diagnose Supervenience Strength',
        operation:
          'Classify the theory’s supervenience commitment as Weak (intra-world only), Strong (cross-world local), or Global (whole-world)—and note whether it supplies a *grounding explanation* or merely records modal covariance.',
        edgeCaseFailure:
          'Claiming "supervenience guarantees mental causation" when Kim’s Exclusion Argument uses supervenience as a premise generating the crisis.',
      },
      {
        phase: '2. Map Davidson’s Trilemma vs. Kim’s Property Worry',
        operation:
          'Check whether mental causation is defended solely at the *extensional event level* (Davidson: same concrete event has both mental and physical descriptions) vs. *property-efficacy* ("causing `P*` *qua* mental property M").',
        edgeCaseFailure:
          'Missing that Davidson explicitly saves *token event* causation while exposing *mental property* irrelevance unless further defended.',
      },
      {
        phase: '3. Audit the Exclusion Triad',
        operation:
          'Inspect the inconsistent quartet: (i) Mental property Irreducibility (M ≠ P), (ii) Mind-Body Supervenience, (iii) Physical Causal Closure, (iv) No Systematic Overdetermination. Identify which premise the theorist modifies.',
        edgeCaseFailure:
          'Asserting both M ≠ P and non-overdetermined independent downward mental forces without dropping physical causal closure.',
      },
      {
        phase: '4. Test Non-Reductive Rescues (Subset vs. Proportionality vs. Drainage)',
        operation:
          'Evaluate Shoemaker’s Subset View (powers of M ⊂ powers of P), Yablo/List-Menzies Proportionality (M is the difference-maker matching effect grain), and Block’s Causal Drainage (does exclusion erase chemistry/biology too?).',
        edgeCaseFailure:
          'Treating Shoemaker’s subset inclusion as "two independent causes firing together" (ordinary overdetermination).',
      },
      {
        phase: '5. Audit Physicalism’s Foundation via Hempel’s Dilemma',
        operation:
          'Verify how the position defines "physical" (current physics, future ideal physics, or *via negativa* non-mental ultimates) so the Closure premise stays substantive.',
        edgeCaseFailure:
          'Defining "physical" as "whatever future physics discovers," accidentally allowing panpsychism to count as physicalism.',
      },
    ],
    workedCase: {
      scenario:
        'A philosopher claims: "Davidson proved mental properties don’t follow strict laws, and strong local supervenience proves mental properties cause actions independently of brain neurons without reducing to physics or risking epiphenomenalism."',
      diagnosis:
        'Four critical flaws surface under the protocol: (1) Davidson’s *Mental Events* defends token-event causation via extensional physical laws—not independent causal efficacy of irreducible mental *properties* (which Kim targets); (2) Strong *local* supervenience clashes with Putnam/Burge semantic externalism (forcing global supervenience for wide content); (3) Invoking supervenience does *not* escape Kim’s Exclusion Argument—it directly triggers the dilemma that P already suffices for `P*`, pushing irreducible M toward epiphenomenalism; (4) Securing irreducible mental efficacy requires an explicit anti-exclusion bridge such as Shoemaker’s Subset View or Yablo’s Proportionality.',
    },
    applyInDebateOrTeaching:
      'Print Kim’s 4-premise Exclusion Quartet on a slide and ask every speaker claiming to be a "non-reductive physicalist": "Which exact premise (Closure, Exclusion, Irreducibility, or Supervenience) are you reinterpreting, and why?"',
  },
  {
    id: 'proto-intentionality-externalism',
    title: 'Naturalized Intentionality & Externalism Diagnostic Protocol',
    subfield: SF.INTENTIONALITY,
    purpose:
      'A 5-phase protocol for testing whether an account of mental representation handles error, opacity, external environment, social norms, and self-knowledge simultaneously.',
    steps: [
      {
        phase: '1. Run Chisholm’s Opacity & Anscombe’s Fit Audits',
        operation:
          'Check whether the state exhibits existence-independence, embedded truth-indifference, and referential opacity, and classify its normative direction of fit (mind-to-world vs. world-to-mind).',
        edgeCaseFailure:
          'Treating referential opacity as sufficient by itself without noting modal physical logic ("necessarily 9 > 7") also blocks substitution.',
      },
      {
        phase: '2. Stress-Test Misrepresentation (The Disjunction Problem)',
        operation:
          'Determine how the theory prevents false positives (dark-night cows, toy flies) from widening symbol meaning into a disjunction, comparing Fodor’s synchronic Asymmetric Dependence against Millikan’s historical Proper Functions and Dretske’s structuring causes.',
        edgeCaseFailure:
          'Assuming reliable causal covariance ("smoke means fire") already explains false beliefs ("misrepresentation").',
      },
      {
        phase: '3. Run the Swampman & Intrinsic-vs-Derived Split',
        operation:
          'Ask whether an instantaneous molecular duplicate (Swampman) has immediate thoughts (yes for internalist/PIP/synchronic functionalism; no for Millikan teleosemantics & Davidson historical externalism), and audit Searle’s Background.',
        edgeCaseFailure:
          'Forgetting that Swampman hits *both* Millikan’s Darwinian biosemantics and Davidson’s causal-history externalism.',
      },
      {
        phase: '4. Audit Externalism Type & Narrow/Wide Causation',
        operation:
          'Separate Putnam’s physical-kind externalism (H2O/XYZ) from Burge’s social-expert externalism ("arthritis"), then check whether behavioral explanations rely on Fodor’s narrow content or wide relational individuation.',
        edgeCaseFailure:
          'Treating Twin Earth as a social-deference puzzle or reducing Burge’s arthritis case to mere linguistic misuse.',
      },
      {
        phase: '5. Test Against McKinsey & First-Person Authority',
        operation:
          'Check how externalism preserves armchair self-knowledge without granting absurd a priori proofs of H2O (warrant transmission failure vs. Burge’s content-inheriting cogito self-verifying thoughts).',
        edgeCaseFailure:
          'Claiming Burge says we know *chemical composition* from the armchair rather than simply knowing *what thought we are thinking*.',
      },
    ],
    workedCase: {
      scenario:
        'A cognitive engineer asserts: "Our robot tracks cats whenever its pixel sensor reliably activates for cats, which solves Brentano’s intentionality, prevents Fodor’s Disjunction Problem automatically, and guarantees Swampman would have identical cat beliefs—while Putnam’s Twin Earth only applies to words, not thoughts."',
      diagnosis:
        'Four crisp errors appear: (1) Mere reliable pixel activation cannot fix *error*—if bad lighting triggers the sensor on raccoons, crude covariation yields the disjunction `cat ∨ raccoon-in-dim-light` unless Fodor’s asymmetric dependence or Millikan’s Proper Function breaks symmetry; (2) Swampman has *zero* evolutionary or causal-learning history, so teleosemantics and Dretske’s recruitment theory *deny* Swampman genuine cat thoughts (only synchronic internalism or PIP grants them immediately); (3) Searle objects that purely syntactic robot sensors have only *derived/as-if* intentionality unless backed by intrinsic biological/phenomenal aboutness; (4) Putnam explicitly extends Twin Earth from public words to internal psychological attitudes ("meanings—and concepts—just ain’t in the head").',
    },
    applyInDebateOrTeaching:
      'Use a 3-column scorecard (`Error/Disjunction?`, `Swampman?`, `Armchair Self-Knowledge?`) to test any theory of intentionality in 90 seconds.',
  },
  {
    id: 'proto-personal-identity-agency',
    title: 'Personal Identity, Volitional Agency & Other-Minds Protocol',
    subfield: SF.PERSONAL_IDENTITY,
    purpose:
      'A 5-phase operational method to adjudicate personal-identity puzzles, moral-responsibility disputes, and mindreading hypotheses without conflating numerical identity, survival-value, organism persistence, and autonomous agency.',
    steps: [
      {
        phase: '1. Separate Person, Biological Organism & Soul',
        operation:
          'Check whether the debate tracks the persistence of a Lockean forensic *person* (psychological continuity), a biological *animal* (Olson’s Animalism), or an immaterial/non-Cartesian *substance* (Descartes, Lowe).',
        edgeCaseFailure:
          'Assuming "What am I?" (organism vs. psychology) automatically answers "What should I care about in survival?"',
      },
      {
        phase: '2. Test Memory Criteria Against Butler & Reid',
        operation:
          'Audit any memory theory for Butler’s circularity (requires Shoemaker’s non-circular *q-memory*) and Reid’s Brave Officer non-transitivity (requires overlapping chains of psychological connectedness).',
        edgeCaseFailure:
          'Equating Parfit’s Relation R with simple direct childhood-to-old-age memory.',
      },
      {
        phase: '3. Apply Fission & Too-Many-Thinkers Diagnostics',
        operation:
          'Run Parfit’s double-hemisphere fission to separate one-to-one numerical identity from branching survival-value (Relation R), then run Olson’s Too-Many-Thinkers check ("is the human animal in your chair thinking your thoughts?").',
        edgeCaseFailure:
          'Invoking an ad hoc "non-branching" clause as a rescue when Parfit uses branching precisely to argue identity isn’t what matters.',
      },
      {
        phase: '4. Audit Moral Agency via Frankfurt & Deviant Chains',
        operation:
          'Test action causation for Davidsonian *deviant causal chains* (did the reason guide execution rationally rather than via nervous trembling?), distinguish first-order impulse from *second-order volitions* (wanton vs. person), and test PAP against Black/Jones counterfactual interveners.',
        edgeCaseFailure:
          'Confusing a *second-order desire* (curiously wanting to feel a craving) with a *second-order volition* (wanting that desire to actually be one’s effective will).',
      },
      {
        phase: '5. Diagnose Other-Minds Methodology',
        operation:
          'Classify mind-attribution claims into N=1 Inductive Analogy (Mill), Inference to the Best Explanation, Theory-Theory vs. Offline Simulation (Gopnik/Goldman), or Direct Criterial/Embodied Perception (Wittgenstein/Gallagher).',
        edgeCaseFailure:
          'Treating Wittgenstein’s criterial rejection of private-beetle skepticism as a reduction of pain to outward behavior.',
      },
    ],
    workedCase: {
      scenario:
        'A bioethicist argues: "Because Locke’s direct memory theory handles Reid’s Brave Officer seamlessly, teletransporting to Mars preserves strict one-to-one numerical identity even if the original Earth scanner fails to destroy the Earth body—and an addict who doesn’t care which desire wins still possesses a second-order volition."',
      diagnosis:
        'Three clear missteps emerge: (1) Locke’s *direct* memory criterion actually *fails* Reid’s Brave Officer (Boy = Officer = General fails when General forgets Boy)—only overlapping psychological continuity (Neo-Lockeanism) repairs transitivity; (2) If the Earth teletransporter fails to destroy the original body, creating a duplicate on Mars produces *branching fission* (two distinct survivors!), which destroys strict one-to-one numerical identity—precisely Parfit’s argument that Relation R, not identity, is preserved; (3) An addict who has zero reflective preference over which desire moves them is Frankfurt’s *wanton*, lacking *second-order volitions* altogether.',
    },
    applyInDebateOrTeaching:
      'Distinguish three crisp questions on the whiteboard whenever discussing personal identity: **(1) Metaphysics:** Am I a biological animal or psychology? **(2) Survival:** Does branching Relation R suffice without strict identity? **(3) Agency:** Are my actions endorsed by second-order volitions?',
  },
];

export const addedWisdom: string[] = [
  'Substance dualism posits two distinct kinds of things (res cogitans vs. res extensa); property dualism posits one physical brain bearing irreducible phenomenal properties.',
  'Occasionalism (Malebranche) delegates every mind-body correlation to continual divine action; Leibniz’s pre-established harmony synchronizes two non-interacting clocks once at creation.',
  'Epiphenomenalism preserves physical causal closure at the cost of making mental states causally inert—raising the epistemic threat that our reports about qualia are causally blind to qualia.',
  'Russellian Neutral Monism treats both mental biographies and physical laws as relational organizations of one intrinsically neutral underlying stuff.',
  'E.J. Lowe’s non-Cartesian substance dualism distinguishes the conscious person from the biological body via distinct persistence conditions without reviving disembodied Cartesian ghosts.',
  'Logical behaviorism (Ryle, Hempel) analyzes mind as public behavioral dispositions; methodological behaviorism (Skinner) restricts experimental psychology to observable stimulus-response data.',
  'Putnam’s Super-Spartans (pain without behavior) and Perfect Actors (behavior without pain) break analytic behaviorism from both directions, clearing space for causal inner states.',
  'Wittgenstein’s Beetle-in-the-Box rejects private ostensive naming of inner objects—not the reality of felt pain ("not a something, but not a nothing either").',
  'Smart’s topic-neutral sensation reports ("something going on in me like...") enabled empirical Type Identity, while Armstrong and Lewis turned that causal slot into filler functionalism.',
  'Kripke’s modal argument insists rigid identities must be necessary: unlike "heat = molecular motion," pain cannot blame a contingent appearance-feel because feeling painful IS pain.',
  'Block’s Goldilocks critique: Type Identity is too chauvinistic (excludes octopuses), whereas Liberal Functionalism is too liberal (China Brain absent qualia; Blockhead mindless lookup).',
  'Putnam’s 1988 triviality theorem proves unconstrained FSA mapping lets any ordinary object implement every machine—forcing Chalmers to add counterfactual combinatorial constraints.',
  'Clark and Chalmers’s Extended Mind moves externalism from semantic content (Twin Earth) to active cognitive vehicles (Otto’s reliably coupled notebook under the Parity Principle).',
  'Weak supervenience is intra-world only (allowing zombie duplicates); strong supervenience holds across worlds locally; global supervenience accommodates Putnam/Burge externalism across whole worlds.',
  'Kim’s Exclusion Quartet pits irreducibility, supervenience, physical closure, and non-overdetermination against one another—prompting Shoemaker’s subset-powers and Yablo’s proportionality replies.',
  'Block’s Causal Drainage warns that if micro-bases exclude mental causes, quantum microphysics threatens to drain causal efficacy away from chemistry, biology, and neuroscience too.',
  'Hempel’s Dilemma challenges physicalism’s definition: current physics is incomplete (false), future physics is open-ended (vacuous)—escaped via *via negativa* ("fundamentally non-mental").',
  'Fodor’s Disjunction Problem exposes crude causal covariation ("cow-at-dusk makes HORSE mean horse-or-cow"); Fodor repairs it with synchronic Asymmetric Dependence, Millikan with evolutionary Proper Functions.',
  'McKinsey’s Recipe and Boghossian’s Slow Switching test whether armchair self-knowledge collides with semantic externalism—answered by Burge’s content-inheriting cogito authority and warrant-transmission limits.',
  'Locke’s memory theory meets Butler’s circularity (repaired by q-memory) and Reid’s Brave Officer transitivity failure (repaired by overlapping continuity), before Parfit’s fission separates Relation R from numerical identity and Olson’s Animalism asserts we are biological organisms.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'script-dualism-interaction',
    topic: 'Elisabeth vs. Descartes & Modern Epiphenomenalism',
    subfield: SF.DUALISM,
    noviceExplanation:
      'Descartes argued that your thinking mind has zero spatial size, height, or weight, while your physical brain is an extended material machine. Princess Elisabeth spotted the immediate catch in 1643: in physics, pushing something requires physical contact and location. If your mind has no size or surface anywhere in space, how could an immaterial decision nudge neurons inside your brain? Later thinkers tried four escapes: Malebranche said God performs the nudge every single moment (Occasionalism); Leibniz said mind and brain are two non-touching clocks pre-set at creation (Pre-Established Harmony); Huxley said the brain creates consciousness like steam off a train whistle that pushes nothing back (Epiphenomenalism); and modern physicalists dropped immaterial substances altogether.',
    expertDefense:
      'Sophisticated contemporary dualists abandon Descartes’s pineal mechanical push-contact and turn either to naturalistic property dualism (Chalmers: physical brains instantiate fundamental irreducible phenomenal properties via psychophysical bridge laws) or non-Cartesian person-dualism (Lowe: persons are distinct psychological subjects with persistence conditions diverging from animal bodies, acting via intentional fact-causation without injecting physical energy). Yet any dualist allowing *downward* causal differences faces conservation and microphysical completeness objections, while epiphenomenalist dualism confronts epistemic self-stultification: if felt qualia exert zero causal influence on speech centers, our beliefs and reports about our own inner pain would occur identically in a zombie devoid of pain.',
    socraticSequence: [
      'If two things share zero spatial dimensions—no surface, no mass, no location—how can one change the velocity of the other?',
      'Suppose we save physics by making consciousness a purely one-way "steam whistle" (epiphenomenalism): if pain causes zero physical neural firing, why did your mouth just say "That hurts"?',
      'What changes if we keep *one* physical substance (the brain) but admit irreducible phenomenal *properties* instead of an unextended Cartesian soul?',
    ],
    memorableAnalogy:
      'An immaterial mind pushing a physical neuron is like a musical melody trying to lift a grand piano lid—and making the melody an epiphenomenal "steam whistle" stops the physics problem only by silencing the melody’s influence on everything you ever say about music.',
    commonAudienceTrap:
      'Students routinely assume Descartes’s problem was picking the wrong brain organ (the pineal gland instead of the prefrontal cortex), missing that Elisabeth’s contact objection applies equally to *any* physical organ whatsoever.',
  },
  {
    id: 'script-behaviorism-identity-kripke',
    topic: 'From Behaviorism & Type Identity to Kripke’s Modal Sting',
    subfield: SF.BEHAVIORISM_IDENTITY,
    noviceExplanation:
      'To banish Descartes’s invisible "ghost in the machine," Gilbert Ryle argued that mental words like "intelligent" or "in pain" describe behavioral dispositions—how you tend to act—not hidden ghostly triggers. Then Hilary Putnam ruined pure behaviorism with Super-Spartans (who feel agony without flinching) and Perfect Actors (who scream without pain). So U.T. Place and J.J.C. Smart proposed Type Identity Theory: pain isn’t behavior; it’s literally a brain process like C-fiber firing, discovered empirically just like scientists discovered lightning equals electrical discharge! Smart used "topic-neutral" descriptions so you don’t have to claim gray neurons look yellow. Later, Saul Kripke struck back using modal logic: if "pain" and "C-fiber firing" both name their objects rigidly in every possible world, their identity must be *necessary*—yet unlike "heat = molecular motion," pain doesn’t have a separate outer feel to explain why C-fibers without pain still seem conceivable.',
    expertDefense:
      'Kripke’s Lecture III argument in *Naming and Necessity* concedes Smart’s a posteriori status for scientific identities ("Water = H2O" and "Heat = mean kinetic energy" are necessary a posteriori truths). Where the physicalist analogy snaps is the *reference-fixing mode*: we fix "heat" via a contingent sensation ("whatever causes this warm feel"), allowing an epistemic illusion of contingency when we imagine heat-sensations without molecular motion. Because pain’s reference-fixing feel IS pain’s essence, no secondary contingent appearance remains to absorb the seeming contingency of pain without C-fibers or C-fibers without felt pain. Materialists respond either via Armstrong/Lewis filler-functionalism paired with Loar/Papineau’s Phenomenal Concept Strategy (isolated recognitional brain concepts create epistemic opacity without ontological duality) or by moving to Putnam’s multiple realizability functionalism.',
    socraticSequence: [
      'If you trained a stoic Super-Spartan never to twitch or speak when burned, does she stop feeling pain—or did behaviorism just confuse the symptom with the state?',
      'Smart says "Water = H2O" wasn’t known from the dictionary either, so why shouldn’t "Pain = C-fiber firing" be just like water and H2O?',
      'For water, you can imagine fool’s water (clear tasteless XYZ) that *looks* watery without being H2O; can something *feel* identically like excruciating pain without being pain?',
    ],
    memorableAnalogy:
      'Water can wear a Halloween disguise (twin-earth XYZ looks watery without being H2O); pain cannot wear a pain-disguise, because *feeling painful* isn’t the mask—it’s the face.',
    commonAudienceTrap:
      'Thinking Kripke refuted Type Identity by insisting identities must be known *a priori* like "bachelor = unmarried man"—the exact opposite of Kripke’s actual *a posteriori necessity* framework!',
  },
  {
    id: 'script-functionalism-china-extended',
    topic: 'Functionalism’s Goldilocks Dilemma & The Extended Mind',
    subfield: SF.FUNCTIONALISM,
    noviceExplanation:
      'Putnam realized Type Identity was too "carbon-chauvinist": an octopus or clever silicon alien has completely different brain wiring yet could still feel pain or hold beliefs. Functionalism says mental states are defined by *what job they do* (causal role between inputs, other states, and outputs)—like software independent of whether it runs on Mac or PC. But Ned Block showed functionalism swings too far the other way: if a billion radio-equipped citizens in China mimicked your brain’s exact functional flowchart for an hour (China Brain), would the crowd collectively *feel* pain? And what about Blockhead, a giant canned lookup table that chats fluently without thinking? Worse, Putnam later worried any cooling wall could trivially be mapped onto an automaton unless counterfactual structure is tightly constrained. Still, if function beats mere biology, Clark and Chalmers push one daring step further: Alzheimer’s patient Otto’s faithfully consulted notebook does the exact job of Inga’s neural memory—so his mind literally extends outside his skull!',
    expertDefense:
      'Functionalism’s viability hinges on separating three commitments: (1) Analytic Ramsey-functionalism (Armstrong/Lewis) vs. empirical psychofunctionalism (Block/Fodor), and Role vs. Filler identity; (2) Combinatorial counterfactual implementation constraints (Chalmers 1996) neutralizing Putnam’s 1988 triviality theorem; and (3) scoping functionalism accurately across cognitive/propositional states versus qualitative consciousness. While Block’s China Brain forces functionalists either to bite the macro-consciousness bullet (appealing to scale intuition bias) or admit non-functional phenomenal ingredients, Clark & Chalmers’s active externalism triggers Adams & Aizawa’s sharp boundary test: mere causal coupling with an artifact does not constitute a cognitive process unless the artifact bears non-derived intrinsic representations integrated inside genuine cognitive causal mechanisms.',
    socraticSequence: [
      'Suppose an octopus feels pain with completely different chemistry than human C-fibers: what feature do human pain and octopus pain still share?',
      'If one billion radio operators execute your brain’s exact transition chart for 60 minutes, why does intuition resist saying the crowd feels crimson redness?',
      'If Otto relies on his pocket notebook with the exact speed, automatic trust, and causal role as Inga’s biological memory, why does skull bone mark a sacred boundary?',
    ],
    memorableAnalogy:
      'Type identity is like saying "only brass watches can tell time"; Functionalism upgrades to "anything keeping the right time-role counts"—and Extended Mind asks why a pocket watch glued to your habit loop can’t count as part of your timekeeping mind.',
    commonAudienceTrap:
      'Conflating Putnam’s Twin Earth ("what my word *water* means depends on distant H2O") with Clark & Chalmers’s Extended Mind ("Otto’s notebook is an active physical vehicle of his belief right now").',
  },
  {
    id: 'script-kim-exclusion',
    topic: 'Davidson’s Anomalous Monism & Kim’s Exclusion Crisis',
    subfield: SF.MENTAL_CAUSATION,
    noviceExplanation:
      'Donald Davidson tried to keep both non-reduction and physicalism: every individual mental event (your deciding to raise a cup at noon) *is* a physical brain event (token identity), yet mental talk ("rationality") obeys holistic norms that can never translate into strict physics laws ("anomalism"). That sounded ideal until Jaegwon Kim asked a devastating follow-up: Wait—if your physical brain firing at noon is *already* completely sufficient under physical laws to lift your arm, what causal work is left for the *mental property* of your decision? Calling on two separate causes for every arm raise looks like absurd "two-snipers-one-window" overdetermination. So either mental properties reduce to physical properties, or they are pushed out into powerless epiphenomenalism! Defenders strike back with three moves: Block’s Causal Drainage (Kim’s argument wipes out biology and chemistry too!), Shoemaker’s Subset View (mental powers are *part of* physical powers, not a rival sniper), and Yablo’s Proportionality (a pigeon pecks because it’s RED, not specifically SCARLET).',
    expertDefense:
      'Precisely diagnosing Kim’s Exclusion Argument requires separating supervenience strength (weak intra-world covariance fails physicalism; strong local supervenience conflicts with externalism; global supervenience accommodates wide content) from causal competition. Davidsonians escape Kim at the *event* level via extensional causation, yet face "quausation" challenges ("did the event cause the arm motion *qua* mental?"). Kim’s functional reduction (functionalize cognitive mental properties to physical realizers while leaving qualia stranded) saves special-science efficacy only by denying irreducible mental property autonomy. Against this, Shoemaker’s subset-realization model and List & Menzies’s Woodwardian interventionist proportionality show that macro-properties can enjoy genuine non-competing difference-making efficacy—precisely when lower-level micro-realizers are overly specific to track counterfactual behavioral invariants.',
    socraticSequence: [
      'Suppose every physical movement of your hand already has a 100% sufficient neural cause at time t: can an irreducible mental property also cause that same movement without double-counting?',
      'Wait—if Kim’s rule excludes mental properties because micro-neurons suffice, doesn’t atomic physics exclude neurons, and quantum fields exclude atoms ("Causal Drainage")?',
      'If a pigeon is trained to peck at ANY red triangle and sees a scarlet one, was the *proportionate* cause "red" or "scarlet"—and what does that imply for mental beliefs vs. exact neural microstates?',
    ],
    memorableAnalogy:
      'Mental and physical properties don’t compete like two billiard balls colliding; under Shoemaker’s Subset View they relate like "being a triangle" and "being an equilateral triangle"—one’s causal profile is literally nested inside the other.',
    commonAudienceTrap:
      'Saying "Davidson’s anomalous monism means mental events break physical laws," or "Supervenience solves mental causation"—when in truth Davidson affirms strict physical laws and Kim uses supervenience as the very trap that triggers exclusion!',
  },
  {
    id: 'script-naturalizing-intentionality',
    topic: 'Brentano’s Aboutness, The Disjunction Problem & Teleosemantics',
    subfield: SF.INTENTIONALITY,
    noviceExplanation:
      'Franz Brentano observed that mental states have "aboutness" (intentionality): you can think about Santa Claus or fear a non-existent monster, even though physical rocks can’t be "about" unicorns. Roderick Chisholm spotted this in grammar too: "Lois believes Superman flies" can be true while "Lois believes Clark Kent flies" is false (referential opacity). Now ask the naturalist’s toughest riddle: how can purely physical brain circuits represent—and specifically *misrepresent* falsely? If a brain symbol fires whenever horses appear, why doesn’t a cow on a foggy night triggering that same symbol make the symbol mean "horse-OR-foggy-cow" (Fodor’s Disjunction Problem), erasing all mistakes? Fodor answers synchronically with *Asymmetric Dependence* (cow-errors piggyback counterfactually on horses, like counterfeits on real dollars); Millikan answers historically with *Teleosemantics* (biological evolutionary Proper Functions determine what the detector is *supposed* to track, even when it misfires); and Phenomenal Intentionality flips the game by arguing original aboutness comes from conscious experience first!',
    expertDefense:
      'Any adequate theory of intentionality must navigate four distinct stress tests: (1) Anscombe’s Direction of Fit distinguishing cognitive truth-tracking from conative satisfaction conditions; (2) Searle’s boundary between intrinsic biological intentionality (backed by pre-intentional Background capacities) and observer-relative derived symbols; (3) the Disjunction / Indeterminacy Dilemma separating causal covariation from genuine normative misrepresentation (where Dretske’s structuring causes, Millikan’s consumer-oriented biosemantics, and Fodor’s synchronic asymmetric dependence diverge starkly on Swampman and distal-vs-proximal content); and (4) the contemporary Phenomenal Intentionality challenge (Horgan & Tienson, Kriegel) arguing that unconscious tracking systems possess only derived/quasi-intentionality unless anchored in phenomenal narrow content.',
    socraticSequence: [
      'A smoke detector beeps when burned toast fills the kitchen: did the detector *falsely represent* fire, or does "beep" naturally just indicate "fire-or-burnt-toast-particles"?',
      'What breaks that tie for a human brain symbol: counterfactual dependence if cows vanished (Fodor), or what natural selection designed the brain circuit to do for ancestors (Millikan)?',
      'If lightning accidentally assembled an atom-for-atom Swampman twin with zero evolutionary or causal history, would his brain symbols mean anything on minute one?',
    ],
    memorableAnalogy:
      'A counterfeit $20 bill only works because genuine $20 bills back the currency—erase genuine horses (or Darwinian selection for horses) and misty-cow mistakes lose their anchor.',
    commonAudienceTrap:
      'Equating Brentano’s "intentionality" with "acting deliberately on purpose," or thinking simple causal correlation ("A reliably triggers B") automatically solves error and representation.',
  },
  {
    id: 'script-externalism-self-knowledge',
    topic: 'Twin Earth, Burge’s Arthritis & McKinsey’s Self-Knowledge Paradox',
    subfield: SF.EXTERNALISM,
    noviceExplanation:
      'Hold two molecularly identical people fixed inside their skulls: Oscar on Earth (where water is H2O) and Twin-Oscar on Twin Earth (where "water" is chemically XYZ). Putnam says their thoughts differ in meaning ("meanings just ain’t in the head"). Tyler Burge goes even further: leave chemistry unchanged and alter only the *medical dictionary* of the surrounding society—in one town "arthritis" means joint inflammation only, in another it includes thigh aches—and identical brains again think different thoughts! That immediately sparks a clever paradox from Michael McKinsey: if I know purely from my armchair that I’m thinking "water is wet," AND philosophy tells me thinking "water" requires external H2O, can’t I prove H2O exists outside without opening my eyes?! Burge and Davidson rescue self-knowledge without absurd magic: second-order thoughts ("I judge water is wet") directly inherit their content from the thought inside them, and basic deductive warrant doesn’t magically generate brand-new empirical chemistry proof from the armchair.',
    expertDefense:
      'Disentangling semantic externalism requires keeping Putnam’s natural-kind physical externalism, Burge’s social-deference anti-individualism (plus later perceptual anti-individualism in *Origins of Objectivity*), and Davidson’s historical triangulation sharply distinguished. Against narrow-content compromises (early Fodor’s context-to-wide-content functions, later abandoned in *The Elm and the Expert*), externalists maintain behavioral explanation itself tracks wide relational kinds. Meanwhile, the McKinsey–Boghossian compatibility threat exposes the collapse of Cartesian "inner-telescope" observational models of introspection: Burge’s cogito-style self-verifying judgments require no internal discrimination against counterfactual slow-switching twins, while Davies and Wright’s diagnostics show epistemic warrant fails to transmit across `I think water is wet` + `water thoughts require external environment` -> `H2O exists` without begging external reliability.',
    socraticSequence: [
      'Why does Tyler Burge’s "arthritis" case prove something even stronger than Putnam’s Twin Earth H2O/XYZ case?',
      'Look at McKinsey’s 3-line armchair proof of H2O: which step goes wrong—armchair knowledge of your own thought, armchair externalism, or warrant transmission across modus ponens?',
      'How can Burge say you know *what you are thinking* without looking outside, even while admitting you *cannot* know water’s chemical formula from the armchair?',
    ],
    memorableAnalogy:
      'Knowing what you’re thinking under Burge’s cogito authority is like reading a sealed letter written in your native language: you know directly what sentence you just authored without needing a lab microscope to analyze the paper’s chemistry or trace the printer’s history.',
    commonAudienceTrap:
      'Assuming semantic externalism implies you lack first-person authority over your thoughts—or conversely, claiming McKinsey means externalists can deduce chemistry without science.',
  },
  {
    id: 'script-personal-identity-agency',
    topic: 'Locke, Parfit’s Fission, Olson’s Animalism & Frankfurt’s Volitions',
    subfield: SF.PERSONAL_IDENTITY,
    noviceExplanation:
      'What makes 60-year-old you the same person as 6-year-old you? John Locke said *conscious memory*—not soul substance or biological body. Thomas Reid tripped up simple direct memory with the Brave Officer (the old general remembers capturing the flag as a young officer, the young officer remembered stealing apples as a boy, yet the general forgot stealing apples—breaking identity’s logical chain). Modern Neo-Lockeans use overlapping chains of psychological continuity instead—until Derek Parfit split both brain hemispheres into two separate survivors (Lefty and Righty)! Neither is exclusively you, yet surviving twice looks no worse than surviving once—proving strict numerical identity "isn’t what matters" (Relation R is!). Eric Olson fights back with Animalism: you were once a mindless fetus and could persist in a vegetative state, so you’re essentially a living human *animal*, not a psychology. Meanwhile, Harry Frankfurt explains what makes us moral *persons* right now: not just acting on urges like a wanton, but holding *second-order volitions* endorsing which desires move us—even if Black’s hidden brain chip leaves no alternative options!',
    expertDefense:
      'Contemporary personal-identity and agency debates bifurcate over two orthogonal axes: (1) *Persistence ontology*: Neo-Lockean psychological continuity (Shoemaker’s q-memory, Parfit’s non-branching Relation R reductionism, Baker’s constitutionalism) vs. Animalism (Olson’s Too-Many-Thinkers and Fetus arguments) vs. 4D Perdurantist stage/worm views (Lewis, Sider) and Bernard Williams’s first-person body-torture framing asymmetry; and (2) *Agential self-constitution & responsibility*: resolving Davidsonian deviant causal chains via rational guidance, defending Frankfurtian hierarchical identification against Watson’s authority regress, and defending Sourcehood Compatibilism against Libertarian Widerker/Ginet Dilemma objections in Black/Jones counterfactual-intervener cases.',
    socraticSequence: [
      'Why does Reid’s Brave Officer destroy Locke’s *direct* memory criterion—and how does overlapping continuity fix Reid yet immediately run into Parfit’s brain-fission trap?',
      'Look at the living human animal sitting in your chair right now: if you are a purely psychological being distinct from that animal, aren’t there *two* thinking beings reading this screen?',
      'Suppose Black installs a dormant control chip in your brain that never fires because you willingly act on your endorsed second-order volition: did lacking alternatives erase your responsibility?',
    ],
    memorableAnalogy:
      'Parfit’s fission is a river dividing cleanly into two equal tributaries (both carry the waters forward without either being solely "the original river"), whereas Frankfurt’s wanton vs. person is the difference between being dragged by whichever wave hits first versus steering which wind fills your sails.',
    commonAudienceTrap:
      'Conflating Parfit’s metaphysical claim ("I survive cleanly via Relation R without strict identity") with Olson’s ontological question ("What kind of entity am I fundamentally—an animal or a psychological stream?"), or mistaking Frankfurt’s *second-order desire* for a *second-order volition*.',
  },
];
