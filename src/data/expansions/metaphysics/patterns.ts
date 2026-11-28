import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
} from '../../../types/philosophy';

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'The Vagueness-to-Universalism Escalation',
    subfield: 'Mereology',
    mechanics:
      'Whenever a restriction on composite objecthood relies on graded physical relations (contact, cohesion, electromagnetic bonding), critics construct a sorites series to prove the restriction either draws an arbitrary cutoff or infects numerical existence with ontic vagueness.',
    canonicalExamples: [
      'Theodore Sider\'s Argument from Vagueness in Four-Dimensionalism',
      'David Lewis\'s rejection of vague composition in On the Plurality of Worlds',
    ],
    recognitionCue:
      'Watch for pure logical existence sentences ("there exist exactly n objects") paired with continuous physical spectra.',
    teachingHook:
      'Show that "heap" can be vague in English without creating vague numbers of grains—unless existence itself depends on a fuzzy condition.',
    linkedConceptIds: ['mereological-universalism', 'mereological-nihilism', 'epistemicism-vagueness'],
  },
  {
    name: 'The Coincident Objects Leibniz Trap',
    subfield: 'Mereology',
    mechanics:
      'Identifies two materially overlapping entities at t that diverge in historical origins or modal resilience ("could survive squashing"), triggering Leibniz\'s Law to force a choice between distinct co-located objects and revising modal identity.',
    canonicalExamples: [
      'Lynne Rudder Baker\'s Statue and Clay (Goliath and Lumpl)',
      'Eric Olson\'s Thinking Animal vs. Person',
    ],
    recognitionCue:
      'Look for identical spatial parts paired with one counterfactual predicate ("could survive flattening") that one accepts and the other rejects.',
    teachingHook:
      'Ask why sharing 100% of your atoms at noon still leaves you able to survive different future events.',
    linkedConceptIds: ['material-constitution', 'coincident-objects-puzzle', 'contingent-identity-gibbard'],
  },
  {
    name: 'The Nihilist Paraphrase Strategy',
    subfield: 'Mereology',
    mechanics:
      'Replaces apparent singular reference to macroscopic composites ("a table sits in the room") with plural quantification over simples arranged F-wise ("there are simples arranged table-wise"), preserving ordinary empirical predictions without composite ontology.',
    canonicalExamples: [
      'Peter van Inwagen\'s "simples arranged chair-wise" (excepting organisms)',
      'Cian Dorr and Trenton Merricks on eliminating inanimate objects',
    ],
    recognitionCue:
      'Look for hyphenated "-wise" plural modifiers applied to basic simples.',
    teachingHook:
      'Compare how astronomy says "the sun rose" while meaning "Earth rotated"—paraphrase preserves everyday speech while revising ontology.',
    linkedConceptIds: ['mereological-nihilism', 'organicism-van-inwagen'],
  },
  {
    name: 'The Meta-Semantic Deflation Move',
    subfield: 'Metametaphysics',
    mechanics:
      'Dissolves an apparently fierce first-order ontological clash by claiming both camps use candidate semantic rules or quantifier meanings that describe the same underlying worldly facts equally well.',
    canonicalExamples: [
      'Rudolf Carnap\'s internal vs. external framework distinction',
      'Eli Hirsch\'s Quantifier Variance on composition debates',
      'Amie Thomasson\'s Easy Ontology via conceptual application conditions',
    ],
    recognitionCue:
      'Spot phrases like "merely verbal dispute," "charitable translation," or "trivial conceptual entailment from uncontroversial premises."',
    teachingHook:
      'Ask: "If two physicists disagree only on whether \'mile\' or \'kilometer\' is the real unit, is there a deep fact about distance they are missing?"',
    linkedConceptIds: ['carnap-internal-external', 'quantifier-variance-hirsch', 'thomasson-easy-ontology'],
  },
  {
    name: 'The Naturalness Extension Counter-Move',
    subfield: 'Metametaphysics',
    mechanics:
      'Breaks ties among rival equally expressive languages or frameworks by postulating objective structural privilege ("joint-carving") not only for physical predicates like mass and charge, but also for quantifiers and logical structure.',
    canonicalExamples: [
      'David Lewis\'s "New Work for a Theory of Universals" (sparse vs. abundant)',
      'Theodore Sider\'s Writing the Book of the World (structural quantifiers)',
    ],
    recognitionCue:
      'Look for "joint-carving," "elite classes," "gerrymandered," and "structural naturalness of quantifiers."',
    teachingHook:
      'Demonstrate Goodman\'s "grue" vs. "green" first, then apply the exact same intuition to rival meanings of "there exists."',
    linkedConceptIds: ['sider-joint-carving', 'sparse-vs-abundant-properties'],
  },
  {
    name: 'The Truthmaker-for-Absence Squeeze',
    subfield: 'Grounding & Fundamentality',
    mechanics:
      'Presses realist theories that tie truth to existing truthmakers with negative or past-tensed truths ("There are no dragons," "Dinosaurs existed"), forcing either inflationary totality/Lucretian facts or restrictions on Truthmaker Maximalism.',
    canonicalExamples: [
      'D. M. Armstrong\'s totality states of affairs for negative existentials',
      'Presentist Lucretian properties ("the world being such that Caesar crossed the Rubicon")',
    ],
    recognitionCue:
      'Check whenever an ontology banishes an entity (non-present objects, non-existent unicorns) while still needing true negative or historical propositions.',
    teachingHook:
      'Ask for a receipt for an item you did NOT buy—why is proving an absence harder than proving a presence?',
    linkedConceptIds: ['truthmaker-theory', 'truthmaker-maximalism-negative', 'presentism-and-tense'],
  },
  {
    name: 'The Detensing vs. Fragmentation Cycle',
    subfield: 'Time & Tense',
    mechanics:
      'Defends A-theoretic time against McTaggart\'s contradiction by restoring tense to the copula ("was future, is present"), only to discover via Kit Fine that irreducibly tensed reality cannot satisfy Neutrality, Absoluteness, and Coherence simultaneously.',
    canonicalExamples: [
      'C. D. Broad and Arthur Prior\'s grammatical critique of McTaggart',
      'Kit Fine\'s "Tense and Reality" trilemma for tense realism',
    ],
    recognitionCue:
      'Look for attempts to state "all tensed facts" from an external perspective without privileging one present.',
    teachingHook:
      'Explain why "It WAS raining, IS sunny, WILL snow" escapes contradiction inside one moment yet fractures into incompatible "world-books" across moments.',
    linkedConceptIds: ['mctaggart-unreality-time', 'presentism-and-tense', 'moving-spotlight'],
  },
  {
    name: 'The Relativistic Simultaneity Pin',
    subfield: 'Time & Tense',
    mechanics:
      'Uses Einstein\'s relativity of simultaneity to show there is no observer-independent cosmic hyperplane separating present from non-present events, undermining theories that privilege a global physical NOW.',
    canonicalExamples: [
      'Hilary Putnam (1967) and Wim Rietdijk on Special Relativity vs. Presentism',
      'Dean Zimmerman and Thomas Crisp\'s neo-Lorentzian replies',
    ],
    recognitionCue:
      'Watch for spacelike-separated events whose temporal ordering flips across inertial reference frames.',
    teachingHook:
      'Sketch two spaceships passing Earth at half light speed to show why "occurring right now on Andromeda" depends on velocity.',
    linkedConceptIds: ['eternalism-block-universe', 'presentism-and-tense', 'moving-spotlight'],
  },
  {
    name: 'The Epistemic-Semantic-Ontic Vagueness Triad',
    subfield: 'Vagueness',
    mechanics:
      'Sorts every response to Sorites paradoxes along a three-way diagnostic: sharp hidden facts (Epistemicism), multi-sharpening linguistic indeterminacy (Supervaluationism), or genuine worldly blur (Ontic Vagueness blocked by Evans).',
    canonicalExamples: [
      'Timothy Williamson\'s Vagueness vs. Kit Fine\'s Supervaluationism vs. Gareth Evans',
    ],
    recognitionCue:
      'Check whether the theory preserves bivalence ("P is either true or false, we just don\'t know which") or only classical disjunction ("P v ~P is super-true").',
    teachingHook:
      'Use the three-box checklist: Unknown Cutoff? Blurred Dictionary? Fuzzy Atom?',
    linkedConceptIds: ['epistemicism-vagueness', 'supervaluationism-vagueness', 'evans-vague-identity'],
  },
  {
    name: 'The Bradley / Resemblance Regress Trigger',
    subfield: 'Properties & Tropes',
    mechanics:
      'Whenever an ontology invokes a relation (instantiation, samavaya, exact resemblance) as a distinct connector uniting entities, critics ask what binds the connector to its relata, generating an infinite regress unless the connector is non-relational ("non-relational tie") or brute.',
    canonicalExamples: [
      'F. H. Bradley\'s Appearance and Reality regress of relations',
      'Indian Nyaya vs. Buddhist critiques of samavaya (inherence)',
      'D. M. Armstrong and Russell on trope resemblance',
    ],
    recognitionCue:
      'Look for any bridge relation R introduced between x and F, followed immediately by "What relates x to R?"',
    teachingHook:
      'Glue two wooden blocks together—if glue is another physical block, what glues the glue to the blocks?',
    linkedConceptIds: ['universals-realism', 'trope-theory', 'resemblance-nominalism', 'nyaya-vaisheshika-padarthas'],
  },
  {
    name: 'The Humean Mosaic vs. Governing Engine Split',
    subfield: 'Modality',
    mechanics:
      'Contrasts bottom-up reductionists who treat laws, chances, and causes as global descriptive summaries of local categorical qualities against top-down/power realists who posit governing necessities or essential dispositions.',
    canonicalExamples: [
      'David Lewis\'s Best System Account vs. Armstrong-Dretske-Tooley (DTA)',
      'Alexander Bird\'s Pandispositionalism',
    ],
    recognitionCue:
      'Test whether holding the entire 4D distribution of local point-qualities fixed fixes the laws, or whether different laws could govern an identical history.',
    teachingHook:
      'Ask: "Do laws follow the universe\'s history like a biography, or write it like a legal code?"',
    linkedConceptIds: ['humean-supervenience-detail', 'dta-laws-of-nature', 'pandispositionalism-powers'],
  },
  {
    name: 'The Magical Ersatzism vs. Incredulity Trade-Off',
    subfield: 'Modality',
    mechanics:
      'Balances the ontological cost of David Lewis\'s concrete parallel universes ("incredulous stare") against the semantic mystery of actualist abstract worlds ("magical" unanalyzed representation of concrete ways things could be).',
    canonicalExamples: [
      'David Lewis\'s critique of linguistic and magical ersatzism in On the Plurality of Worlds',
      'Gideon Rosen\'s Modal Fictionalism vs. Brock-Rosen objection',
    ],
    recognitionCue:
      'Watch for debates over whether abstract states of affairs or proposition-sets need modal primitives inside them to represent possibility.',
    teachingHook:
      'Ask: "If a blueprint represents a house without any concrete builder, how do we tell consistent blueprints from impossible ones without already using \'possible\'?"',
    linkedConceptIds: ['actualist-ersatzism', 'fictionalism-about-worlds', 'dispositionalism-modality'],
  },
  {
    name: 'The Barcan Collapse of Contingency',
    subfield: 'Modality',
    mechanics:
      'Demonstrates how combining S5 modal axioms with unrestricted classical quantifiers forces constant domains across all accessible worlds, converting contingent existence into contingent concreteness.',
    canonicalExamples: [
      'Timothy Williamson\'s Modal Logic as Metaphysics (2013)',
      'Ruth Barcan Marcus\'s original Barcan Formula derivations',
    ],
    recognitionCue:
      'Look for quantifiers crossing modal boxes and diamonds: "◇∃x Fx → ∃x ◇Fx" and "∀x □∃y(y=x)".',
    teachingHook:
      'Show how moving the diamond outside the quantifier ("Possibly there\'s a green swan") to inside ("There exists something that is possibly a green swan") quietly stocks the actual world with merely possible beings.',
    linkedConceptIds: ['williamson-necessitism', 'actualist-ersatzism'],
  },
  {
    name: 'The Causal-Exclusion / Anchor-Ground Layering',
    subfield: 'Social & Artifact Ontology',
    mechanics:
      'Prevents flattening complex social and functional kinds into simple individual mental states by separating micro-grounding facts at an instant from macro-historical rules or norms that anchor the whole institutional frame.',
    canonicalExamples: [
      'Brian Epstein\'s The Ant Trap (anchoring vs. grounding)',
      'John Searle\'s status functions vs. brute physical substrate',
    ],
    recognitionCue:
      'Ask BOTH "What makes THIS bill valid today?" (ground) AND "What historical law/convention established bills as money?" (anchor).',
    teachingHook:
      'Compare a player scoring a point (ground) with the league committee adopting the scoring rule (anchor).',
    linkedConceptIds: ['searle-social-ontology', 'grounding-chains-social', 'artifact-function-theory'],
  },
  {
    name: 'The Actual-Sequence vs. Leeway Fork',
    subfield: 'Modality',
    mechanics:
      'Refutes the necessity of alternative possibilities for moral responsibility by placing a silent, unactivated backup intervener off the actual causal path, isolating genuine deliberation from counterfactual exits.',
    canonicalExamples: [
      'Harry Frankfurt\'s Black/Jones thought experiment (1969)',
      'Alfred Mele & David Robb\'s pre-emptive blockage cases',
    ],
    recognitionCue:
      'Spot any counterfactual monitor who WOULD intervene only if the agent wavered, yet sits completely idle during the real decision.',
    teachingHook:
      'Point out the locked doors never touched by a person who happily stays in a room.',
    linkedConceptIds: ['frankfurt-cases', 'consequence-argument'],
  },
  {
    name: 'The Indispensability vs. Access Dilemma',
    subfield: 'Grounding & Fundamentality',
    mechanics:
      'Traps abstract ontologies between semantic honesty (physics quantifies over numbers, suggesting numbers exist) and epistemic access (abstract numbers sit outside causal spacetime, making reliable human knowledge mysterious).',
    canonicalExamples: [
      'W. V. O. Quine & Hilary Putnam\'s Indispensability Argument',
      'Paul Benacerraf\'s "Mathematical Truth" & Hartry Field\'s Science Without Numbers',
    ],
    recognitionCue:
      'Look for pairs combining "best physical theory quantifies over abstracta" with "causal isolation / reliability explanation."',
    teachingHook:
      'Ask: "If numbers cannot reflect light, bend spacetime, or hit your brain, how did your math textbook get them right?"',
    linkedConceptIds: ['mathematical-platonism', 'field-fictionalism', 'abstract-concrete-distinction'],
  },
  {
    name: 'The Causal-Efficacy Flux Reduction',
    subfield: 'Time & Tense',
    mechanics:
      'Identifies real existence with immediate causal power (arthakriyakaritva) and uses a fork—cannot act both all-at-once and gradually while remaining numerically unchanged—to collapse enduring substances into momentary causal series.',
    canonicalExamples: [
      'Dharmakirti\'s Sattvanumana in Pramanavarttika & Hetubindu',
      'Abhidharma and Sautrantika critiques of permanent substances',
    ],
    recognitionCue:
      'Spot the disjunctive syllogism: "Acts simultaneously OR acts sequentially—if unchanging, neither works."',
    teachingHook:
      'Ask why an identical changeless seed would wait until Tuesday to sprout if water adds nothing new to its internal capacity.',
    linkedConceptIds: ['dharmakirti-momentariness', 'abhidharma-dharma-theory'],
  },
  {
    name: 'The Meta-Regress Mirror (Foundations vs. Infinitism)',
    subfield: 'Grounding & Fundamentality',
    mechanics:
      'Replays the Agrippan trilemma inside metaphysical explanation: either grounding chains hit ungrounded bedrock (Foundationalism), circle back symmetrically (Coherentism—usually blocked by grounding asymmetry), or descend infinitely (Infinitism/Gunk).',
    canonicalExamples: [
      'Jonathan Schaffer\'s Priority Monism vs. Atomistic Pluralism',
      'Ricki Bliss & Matteo Morganti on Metaphysical Infinitism',
      'Karen Bennett & Louis deRosset on Meta-Grounding',
    ],
    recognitionCue:
      'Look for arguments asking whether grounding chains must be well-founded or whether [A grounds B] itself demands a ground.',
    teachingHook:
      'Place Epistemic Foundationalism/Infinitism side-by-side with Metaphysical Foundationalism/Infinitism to show the identical logical tree.',
    linkedConceptIds: ['grounding-formal-properties', 'meta-grounding-problem', 'metaphysical-foundationalism-infinitism'],
  },
  {
    name: 'The Eliminative Structure Shift (OSR)',
    subfield: 'Grounding & Fundamentality',
    mechanics:
      'Resolves quantum underdetermination or object-identity paradoxes (like indistinguishable entangled fermions) by demoting individual objects to nodes and promoting symmetry groups and relations to primary reality.',
    canonicalExamples: [
      'James Ladyman & Steven French\'s Ontic Structural Realism (1998/2003)',
      'Michael Esfeld\'s Moderate OSR',
    ],
    recognitionCue:
      'Watch for arguments moving from entangled non-separability or permutation symmetry to "relations without intrinsic-property relata."',
    teachingHook:
      'Compare a web whose knots only mark intersection points of threads—the web isn\'t made out of pre-existing knots; the knots are where threads cross.',
    linkedConceptIds: ['osr-structural-realism', 'naturalizing-metaphysics'],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'ethics',
    targetSuiteTitle: 'Ethics',
    bridgeConcept: 'Moral Responsibility & Alternative Possibilities',
    structuralParallel:
      'Frankfurt cases and van Inwagen\'s Consequence Argument supply the modal architecture determining whether moral blame requires libertarian leeway or only actual-sequence reasons-responsiveness.',
    keyContrast:
      'Metaphysics audits the modal transfer principles and causal topology of choice, whereas ethics asks what normative blame, desert, and reactive attitudes those modal structures justify.',
    teachingBridge:
      'Use Frankfurt\'s idle brain-chip to separate "could have done otherwise" (metaphysical modality) from "acted for their own reasons" (moral agency).',
  },
  {
    targetSuiteId: 'aesthetics',
    targetSuiteTitle: 'Aesthetics',
    bridgeConcept: 'Material Constitution & Artifact Kinds',
    structuralParallel:
      'Statues vs. lumps of clay (Goliath/Lumpl) and Thomasson\'s intended-function theory of artifacts directly govern how artworks depend on physical substrates and authorial provenance without reducing to them.',
    keyContrast:
      'Metaphysics tests constitutional asymmetry via Leibniz\'s Law and counterfactual squashing, whereas aesthetics investigates why artistic medium, style, and forgery matter normatively.',
    teachingBridge:
      'Ask why a molecule-for-molecule forged Rembrandt differs aesthetically from the original—just like two identical metal blades forged for different intended functions.',
  },
  {
    targetSuiteId: 'philosophy-of-science',
    targetSuiteTitle: 'Philosophy of Science',
    bridgeConcept: 'Laws of Nature, Humean Best Systems & Structural Realism',
    structuralParallel:
      'DTA universals, Lewisian Humean Supervenience, Bird\'s dispositional necessitarianism, and Ladyman-French Ontic Structural Realism operate simultaneously as metaphysics of modality/properties and interpretations of physical theory.',
    keyContrast:
      'Philosophy of science evaluates predictive confirmation, underdetermination, and symmetry practices in physics; metaphysics audits whether laws govern, supervene, or flow from essences.',
    teachingBridge:
      'Show how quantum entanglement challenges Lewis\'s purely local point-mosaic and motivates Ontic Structural Realism.',
  },
  {
    targetSuiteId: 'social-philosophy',
    targetSuiteTitle: 'Social Philosophy',
    bridgeConcept: 'Status Functions, Anchoring & Grounding',
    structuralParallel:
      'Searle\'s constitutive rules ("X counts as Y in C") and Epstein\'s distinction between anchoring rules and grounding instances provide the ontological scaffolding for money, borders, marriage, and social kinds.',
    keyContrast:
      'Social philosophy analyzes power, ideology, and justice within institutions; social metaphysics analyzes the formal dependence relations constituting institutional facts.',
    teachingBridge:
      'Use Epstein\'s anchor-vs-ground split to distinguish changing legal criteria (re-anchoring) from auditing who meets existing criteria (grounding).',
  },
  {
    targetSuiteId: 'political-philosophy',
    targetSuiteTitle: 'Political Philosophy',
    bridgeConcept: 'Constitutive Legitimacy & Corporate Agency',
    structuralParallel:
      'States, legislatures, and constitutions depend on Epstein-style historical anchoring and Searlean deontic powers, while artifact/social ontology clarifies how collective entities persist despite turnover of citizens.',
    keyContrast:
      'Political philosophy evaluates normative authority and justice; metaphysics explains how a state persists like the Ship of Theseus across generations of changing members.',
    teachingBridge:
      'Apply the Ship of Theseus to a constitutional republic whose every citizen, building, and statute changes across centuries.',
  },
  {
    targetSuiteId: 'phenomenology',
    targetSuiteTitle: 'Phenomenology',
    bridgeConcept: 'Temporal Passage & Retention-Protention',
    structuralParallel:
      'McTaggart\'s A-series paradox and the clash between Eternalism and Presentism intersect directly with Husserl\'s account of lived inner time-consciousness (retention, primal impression, protention).',
    keyContrast:
      'Analytic metaphysics asks whether the universe objectively contains a moving NOW in Minkowski spacetime; phenomenology investigates how lived experience constitutes temporal flow.',
    teachingBridge:
      'Contrast B-theorists calling temporal passage a psychological illusion with phenomenologists analyzing the exact temporal structure of experiencing a melody.',
  },
  {
    targetSuiteId: 'consciousness-studies',
    targetSuiteTitle: 'Consciousness Studies',
    bridgeConcept: 'Thinking Animals, Combination & Grounding',
    structuralParallel:
      'Olson\'s Thinking Animal Argument ("too many thinkers"), mereological composition puzzles, and formal metaphysical grounding directly shape panpsychist combination problems and physicalist grounding of qualia.',
    keyContrast:
      'Consciousness studies focuses on phenomenal character and the explanatory gap; metaphysics maps the strict partial order of grounding and whether composites can inherit mentality from simples.',
    teachingBridge:
      'Compare van Inwagen\'s Special Composition Question ("When do physical simples form a body?") with the panpsychist Combination Question ("When do micro-subjects form a macro-subject?").',
  },
  {
    targetSuiteId: 'western-philosophy',
    targetSuiteTitle: 'Western Philosophy',
    bridgeConcept: 'Aristotelian Categories to Leibnizian PSR & Kantian Antinomies',
    structuralParallel:
      'Contemporary debates over universals, PSR, vagueness, and temporal finitude directly formalize arguments first forged by Plato, Aristotle, Hobbes (Ship of Theseus), Leibniz (PSR), Hume (anti-necessary connection), and Kant.',
    keyContrast:
      'History of Western philosophy contextualizes arguments within each philosopher\'s system; contemporary metaphysics abstracts and sharpens those formal moves using modal and mereological tools.',
    teachingBridge:
      'Trace Hobbes\'s 1655 De Corpore reassembled Ship of Theseus straight into Baker and Sider on coincident objects.',
  },
  {
    targetSuiteId: 'philosophical-schools',
    targetSuiteTitle: 'Philosophical Schools',
    bridgeConcept: 'Logical Empiricism, Ordinary Language & Naturalism',
    structuralParallel:
      'Carnap\'s anti-metaphysical Vienna Circle deflationism, Quine\'s naturalistic rejection of analyticity, and contemporary Canberra/Pittsburgh analytic schools structure the entire metametaphysics debate.',
    keyContrast:
      'Philosophical Schools charts institutional movements and manifestos; metametaphysics stress-tests whether their verificationist or deflationary tools survive self-application.',
    teachingBridge:
      'Show how Carnap\'s 1950 "Empiricism, Semantics, and Ontology" directly inspires Hirsch and Thomasson over sixty years later.',
  },
  {
    targetSuiteId: 'recent-philosophy',
    targetSuiteTitle: 'Recent Philosophy',
    bridgeConcept: 'The Post-Modal Hyperintensional Turn',
    structuralParallel:
      'Kit Fine\'s "Essence and Modality", Jonathan Schaffer\'s neo-Aristotelian grounding, Timothy Williamson\'s necessitism, and Amie Thomasson\'s easy ontology define the core 21st-century shift beyond 1970s modal semantics.',
    keyContrast:
      'Recent philosophy surveys broader developments across ethics, mind, and language; metaphysics tracks the exact formal pivot from Kripke-Lewis possible worlds to fine-grained grounding and structure.',
    teachingBridge:
      'Tell students: 1970s metaphysics was Possible Worlds; 2010s metaphysics asks what GROUNDS what inside those worlds.',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'dist-mereology-vs-set-theory',
    trapName: 'Conflating Mereological Sum with Set',
    subfield: 'Mereology',
    severity: 'Lethal',
    confusedPair: 'Mereological fusion (x + y) vs. Set ({x, y})',
    whySmartLearnersFallForIt:
      'Both combine multiple entities into a single composite entity, and David Lewis discusses both side-by-side in Parts of Classes.',
    exactDistinction:
      'A set of concrete bricks is an abstract entity with members (non-transitive: a brick is in the set, a quark in the brick is NOT in the set); a mereological fusion of bricks is a concrete spatial object, and parthood is transitive.',
    primarySourceDisproof: 'David Lewis, Parts of Classes (1991, Ch. 1); Peter Simons, Parts (1987).',
    quickDiagnosticTest:
      'Ask: "Is an atom of the brick part of/member of the composite?" Yes for mereology (transitive parthood); No for sets (non-transitive membership).',
    argueToExposeIt:
      'If a fusion were a set, your coffee mug would be an abstract mathematical object lacking weight and unable to hold liquid!',
  },
  {
    id: 'dist-nihilism-vs-organicism',
    trapName: 'Equating Van Inwagen\'s Organicism with Total Nihilism',
    subfield: 'Mereology',
    severity: 'Subtle',
    confusedPair: 'Organicism (only living organisms compose) vs. Mereological Nihilism (nothing composes)',
    whySmartLearnersFallForIt:
      'Both deny that tables, chairs, mountains, and planets exist as genuine composite objects, calling them "simples arranged table-wise."',
    exactDistinction:
      'Compositional nihilists deny ALL composite objects including humans and cats; van Inwagen\'s organicism affirms genuine composite objects whenever the activity of simples constitutes a biological life.',
    primarySourceDisproof: 'Peter van Inwagen, Material Beings (1990, §9 & §12).',
    quickDiagnosticTest:
      'Point to a living cat: nihilists deny the cat exists as one composite object; organicists affirm the cat exists while denying its collar does.',
    argueToExposeIt:
      'Ask how van Inwagen avoids denying his own existence as a composite thinker—his entire exception is built specifically around Life!',
  },
  {
    id: 'dist-perdurantism-vs-stage-theory',
    trapName: 'Confusing Worm Perdurantism with Stage Exdurantism',
    subfield: 'Time & Tense',
    severity: 'Lethal',
    confusedPair: '4D Worm Theory (Perdurantism) vs. Stage Theory (Exdurantism)',
    whySmartLearnersFallForIt:
      'Both belong to four-dimensionalist ontologies accepting temporal parts across an eternalist block universe.',
    exactDistinction:
      'Worm perdurantism identifies an ordinary object like a table with the entire four-dimensional spacetime worm stretched across time; stage theory (Sider, Hawley) identifies the table right now with an instantaneous temporal stage related to earlier/later stages via temporal counterpart relations.',
    primarySourceDisproof: 'Theodore Sider, Four-Dimensionalism (2001, Ch. 5); Katherine Hawley, How Things Persist (2001).',
    quickDiagnosticTest:
      'Ask: "How many statues are on the pedestal right now if a statue and lump only coincide temporarily?" Worm theory counts two overlapping 4D worms; stage theory counts ONE momentary stage.',
    argueToExposeIt:
      'Point out that on worm theory, you right now are only a proper temporal PART of yourself, whereas on stage theory you ARE this instant stage and had past counterparts.',
  },
  {
    id: 'dist-presentism-vs-growing-block',
    trapName: 'Conflating Presentism with the Growing Block Theory',
    subfield: 'Time & Tense',
    severity: 'Classic',
    confusedPair: 'Presentism (only present exists) vs. Growing Block (past + present exist)',
    whySmartLearnersFallForIt:
      'Both reject eternalism, treat the future as genuinely unreal/open, and privilege temporal becoming over a static B-series.',
    exactDistinction:
      'Presentism denies the reality of both past and future (so dinosaurs do not exist); Growing Block (Broad, Tooley) affirms that the past and present both exist as reality accumulates, only denying the future.',
    primarySourceDisproof: 'C. D. Broad, Scientific Thought (1923, Ch. 2); Arthur Prior (1967).',
    quickDiagnosticTest:
      'Ask: "Do dinosaurs exist in reality (tenselessly speaking)?" Presentist: No. Growing Block: Yes—they sit permanently behind the growing edge of the present.',
    argueToExposeIt:
      'Show that Growing Block faces the "Dead Past Paradox": how do past Napoleons know they are NOT at the objective growing edge of "now"?',
  },
  {
    id: 'dist-moving-spotlight-vs-b-theory',
    trapName: 'Misclassifying Moving Spotlight as Pure B-Theory',
    subfield: 'Time & Tense',
    severity: 'Subtle',
    confusedPair: 'Moving Spotlight (Eternalism + A-series becoming) vs. Pure B-Theory (Eternalism without objective NOW)',
    whySmartLearnersFallForIt:
      'Both agree with Eternalism that all past, present, and future events exist equally in the four-dimensional manifold.',
    exactDistinction:
      'Pure B-theory denies any objective metaphysically privileged present (calling "now" merely indexical); Moving Spotlight keeps the full eternalist block while adding an objective A-theoretic property of presentness sweeping across it.',
    primarySourceDisproof: 'Ross Cameron, The Moving Spotlight (2015); Bradford Skow, Objective Becoming (2015).',
    quickDiagnosticTest:
      'Ask: "Is there a mind-independent fact about which year in the 4D block is objectively NOW?" Moving Spotlight: Yes. B-Theory: No.',
    argueToExposeIt:
      'Remind them that Ontology (which times exist) and Tense/Passage (whether one time is objectively present) are independent axes!',
  },
  {
    id: 'dist-eternalism-vs-fatalism',
    trapName: 'Equating Eternalism with Determinism or Fatalism',
    subfield: 'Time & Tense',
    severity: 'Classic',
    confusedPair: 'Eternalism (block ontology) vs. Causal Determinism / Logical Fatalism',
    whySmartLearnersFallForIt:
      'Picturing future events as "already sitting there" in the spacetime block feels like saying human choices cannot alter them.',
    exactDistinction:
      'Eternalism is a tenseless ontological thesis about what exists at different times; it does not assert that earlier events plus laws necessitate later ones (indeterministic quantum branches could occupy the block) nor that our choices aren\'t causally responsible for what sits in the future region.',
    primarySourceDisproof: 'D. H. Mellor, Real Time II (1998); Theodore Sider, Four-Dimensionalism (2001).',
    quickDiagnosticTest:
      'Ask: "If a 4D block has your choice at t₁ causing the coffee sip at t₂, would the sip sit at t₂ had you chosen tea?" No—counterfactual dependence holds inside the block.',
    argueToExposeIt:
      'Saying "your Tuesday decision sits in the block" just means Tuesday is real—it does NOT mean your Tuesday decision had no causal control over Wednesday!',
  },
  {
    id: 'dist-epistemicism-vs-supervaluationism',
    trapName: 'Thinking Supervaluationism Rejects Excluded Middle Like Intuitionism',
    subfield: 'Vagueness',
    severity: 'Lethal',
    confusedPair: 'Supervaluationism (preserves P ∨ ¬P) vs. Fuzzy/Intuitionistic Logics (drop P ∨ ¬P)',
    whySmartLearnersFallForIt:
      'Because borderline sentences like "Tim is bald" lack determinate truth (are neither super-true nor super-false), learners assume "Tim is bald or not bald" must fail too.',
    exactDistinction:
      'On every individual admissible precisification, classical bivalence holds, so "Tim is bald OR Tim is not bald" comes out true on EVERY sharpening and is therefore super-true—even though neither disjunct alone is super-true.',
    primarySourceDisproof: 'Kit Fine, "Vagueness, Truth and Logic" (Synthese 30, 1975).',
    quickDiagnosticTest:
      'Test a borderline case on disjunction: "Is P ∨ ¬P true without either P or ¬P being true?" Yes = Supervaluationism; No = Fuzzy/Degree logic.',
    argueToExposeIt:
      'Ask: "On sharpening A Tim is bald; on sharpening B Tim is not bald. On WHICH sharpening is \'bald or not bald\' false?" None!',
  },
  {
    id: 'dist-ontic-vs-semantic-vagueness',
    trapName: 'Applying Evans\'s Proof to Semantic Vagueness',
    subfield: 'Vagueness',
    severity: 'Subtle',
    confusedPair: 'Ontic vague identity (world indeterminacy) vs. Semantic vagueness of names ("Princeton")',
    whySmartLearnersFallForIt:
      'Students remember "Evans disproved vague identity!" and apply it indiscriminately whenever any indeterminate identity claim is written down.',
    exactDistinction:
      'Evans\'s proof requires rigid names referring directly to objects so de re property abstraction succeeds; if "Princeton" is merely semantically indeterminate across two crisp boundaries p₁ and p₂, λ-abstraction is blocked just like modal substitution in opaque contexts.',
    primarySourceDisproof: 'Gareth Evans (1978); David Lewis, "Vague Identity: Evans Misunderstood" (Analysis, 1988).',
    quickDiagnosticTest:
      'Check whether the vagueness sits in linguistic reference ("Which boundary does our word pick out?") vs. worldly objects ("The mountain itself has fuzzy identity").',
    argueToExposeIt:
      'Cite Lewis (1988): Evans knew semantic vagueness survives easily—he specifically targeted those who wanted vagueness IN THE WORLD.',
  },
  {
    id: 'dist-carnap-vs-hirsch-vs-thomasson',
    trapName: 'Lumping Carnap, Hirsch & Thomasson Into One Uniform View',
    subfield: 'Metametaphysics',
    severity: 'Lethal',
    confusedPair: 'Carnap (framework pragmatism) vs. Hirsch (quantifier variance) vs. Thomasson (easy ontology)',
    whySmartLearnersFallForIt:
      'All three criticize traditional hard ontology (such as nihilism vs. universalism debates) as misguided or non-substantive.',
    exactDistinction:
      'Carnap rests on an analytic/synthetic internal-external framework split; Hirsch avoids analytic frameworks and uses charitable translation across multiple equally good quantifier meanings ("verbal dispute"); Thomasson argues one side is simply FALSE on ordinary English conceptual application rules ("tables trivially exist").',
    primarySourceDisproof: 'Eli Hirsch (2011); Amie Thomasson, Ontology Made Easy (2015, Ch. 1).',
    quickDiagnosticTest:
      'Ask: "Does the compositional nihilist speak a true alternative English or make a conceptual mistake?" True in their quantifier dialect = Hirsch; False mistake = Thomasson.',
    argueToExposeIt:
      'Remind them: Hirsch thinks nihilism and universalism can BOTH be right in their respective languages; Thomasson thinks nihilists are wrong about ordinary sortal rules.',
  },
  {
    id: 'dist-sparse-vs-abundant-lewis',
    trapName: 'Equating Lewis\'s Abundant Properties with Sparse Universals',
    subfield: 'Properties & Tropes',
    severity: 'Classic',
    confusedPair: 'Abundant properties (any set of possibilia) vs. Sparse natural properties (joint-carving elite)',
    whySmartLearnersFallForIt:
      'Both are called "properties" in David Lewis\'s "New Work for a Theory of Universals."',
    exactDistinction:
      'Abundant properties exist for every arbitrary subset of possible individuals (including "grue" or "being either a quark or the Eiffel Tower"), serving semantics; sparse properties are an elite minority carving objective joints, grounding similarity, causation, and laws.',
    primarySourceDisproof: 'David Lewis, "New Work for a Theory of Universals" (AJP, 1983).',
    quickDiagnosticTest:
      'Ask whether two objects share a property purely because both are "green before 2050 or blue after." Yes for abundant; No for sparse.',
    argueToExposeIt:
      'Without the sparse elite, ANY two things would resemble equally by sharing infinitely many gerrymandered abundant sets!',
  },
  {
    id: 'dist-tropes-vs-universals',
    trapName: 'Thinking Tropes Are Repeatable Across Objects',
    subfield: 'Properties & Tropes',
    severity: 'Classic',
    confusedPair: 'Universals (multiply instantiable repeatables) vs. Tropes (non-repeatable abstract particulars)',
    whySmartLearnersFallForIt:
      'In ordinary English, we say "both cars have the same color," suggesting one shared entity.',
    exactDistinction:
      'A universal (Redness) is numerically one repeatable entity wholly present in both apples; tropes are numerically distinct particulars (Apple-1\'s-redness ≠ Apple-2\'s-redness) bound by primitive exact resemblance.',
    primarySourceDisproof: 'D. C. Williams, "On the Elements of Being" (Review of Metaphysics, 1953).',
    quickDiagnosticTest:
      'Ask: "If Apple 1 is painted blue, did an identical part of Apple 2\'s red disappear, or only an exactly resembling twin?" Twin = Tropes; One shared entity = Universals.',
    argueToExposeIt:
      'Calling tropes "particulars" is the giveaway—a particular cannot be wholly in two places at once!',
  },
  {
    id: 'dist-pandispositionalism-vs-categoricalism',
    trapName: 'Thinking Humean Categoricalists Deny Dispositions',
    subfield: 'Properties & Tropes',
    severity: 'Subtle',
    confusedPair: 'Categoricalism / Dispositionalism about fundamental properties vs. denying "fragile" exists',
    whySmartLearnersFallForIt:
      'Pandispositionalism says all fundamental properties are essentially powers, sounding like categoricalists deny glasses are fragile.',
    exactDistinction:
      'Categoricalists (Armstrong, Lewis) gladly grant that glass is fragile via counterfactuals grounded in categorical microstructure + contingent laws; what they deny is that FUNDAMENTAL properties (charge, mass) are essentially defined by their causal-nomic powers rather than having contingent nomic roles.',
    primarySourceDisproof: 'Alexander Bird, Nature\'s Metaphysics (2007, Ch. 3); David Lewis (1997).',
    quickDiagnosticTest:
      'Ask: "Could negative electric charge exist in a possible world where like charges attracted instead of repelled?" Yes = Categoricalism (Quidditism); No = Dispositional Essentialism.',
    argueToExposeIt:
      'Show the debate isn\'t over whether glass can break—it\'s over whether charge\'s identity IS its power to repel.',
  },
  {
    id: 'dist-dta-vs-humean-laws',
    trapName: 'Confusing DTA Necessitation With Logical Entailment',
    subfield: 'Modality',
    severity: 'Subtle',
    confusedPair: 'Armstrong\'s N(F, G) nomic necessitation vs. logical/metaphysical necessity',
    whySmartLearnersFallForIt:
      'Hearing "laws are relations of necessitation between universals" misleads learners into assuming DTA laws hold in ALL possible worlds.',
    exactDistinction:
      'In D. M. Armstrong\'s DTA theory, N(F, G) is itself a contingent second-order state of affairs (laws could have been otherwise), even though in any world where N(F, G) holds, it governs and necessitates particular F-G regularities; only Bird\'s dispositional essentialism makes laws metaphysically necessary.',
    primarySourceDisproof: 'D. M. Armstrong, What Is a Law of Nature? (1983, Ch. 6 & 11).',
    quickDiagnosticTest:
      'Ask: "On Armstrong\'s DTA view, is N(F, G) true in every possible world?" No! It holds contingently in ours, whereas Bird makes laws hold in every world where those powers exist.',
    argueToExposeIt:
      'Quote Armstrong: "N(F, G) is a contingent relation of nomic necessitation"—that is precisely why van Fraassen accuses him of leaving the inference from N(F,G) to ∀x(Fx→Gx) unexplained!',
  },
  {
    id: 'dist-modal-realism-vs-ersatzism',
    trapName: 'Confusing Lewisian Concrete Worlds With Plantinga\'s Abstract Worlds',
    subfield: 'Modality',
    severity: 'Classic',
    confusedPair: 'Concrete Modal Realism (Lewis) vs. Actualist Ersatzism (Plantinga / Adams)',
    whySmartLearnersFallForIt:
      'Both affirm that possible worlds genuinely exist and serve as truthmakers/indices for modal logic.',
    exactDistinction:
      'For Lewis, non-actual possible worlds are spatiotemporally and causally isolated concrete universes just like ours; for Plantinga and Adams, all possible worlds exist inside the actual world as abstract maximal states of affairs or sets of propositions, with only one concrete world.',
    primarySourceDisproof: 'David Lewis, On the Plurality of Worlds (1986, Ch. 3); Alvin Plantinga (1974).',
    quickDiagnosticTest:
      'Ask: "Are non-actual talking donkeys concrete flesh-and-blood beasts in another spacetime, or unexemplified abstract descriptions here?" Concrete beasts = Lewis; Abstract representations = Ersatzism.',
    argueToExposeIt:
      'Recall the "Indexical Actuality" test: Lewis says "actual" is merely indexical ("this world here"), whereas actualists insist our world is uniquely concrete.',
  },
  {
    id: 'dist-necessitism-vs-concrete-possibilia',
    trapName: 'Thinking Williamson\'s Necessitism Posits Concrete Possible People',
    subfield: 'Modality',
    severity: 'Lethal',
    confusedPair: 'Williamson\'s Necessitism (non-concrete actual existents) vs. Meinongian / Lewisian concrete possibilia',
    whySmartLearnersFallForIt:
      'Hearing "Wittgenstein\'s merely possible daughter actually exists" sounds identical to claiming unactualized flesh-and-blood people hide in another realm.',
    exactDistinction:
      'Williamson explicitly affirms that merely possible persons are NON-CONCRETE in the actual world (having neither mass nor spatial location), yet still belong to the unrestricted existential domain because existence is necessary while concreteness is contingent.',
    primarySourceDisproof: 'Timothy Williamson, Modal Logic as Metaphysics (2013, Ch. 1).',
    quickDiagnosticTest:
      'Ask: "Does Williamson think a non-actual child has height, weight, or consciousness in our world?" No—only non-concrete existence!',
    argueToExposeIt:
      'Point out the modal distinction: ∀x□∃y(y=x) [necessary existence] vs. ¬∀x□Concrete(x) [contingent concreteness].',
  },
  {
    id: 'dist-anchoring-vs-grounding-social',
    trapName: 'Collapsing Epstein\'s Anchoring Into Searlean Grounding',
    subfield: 'Social & Artifact Ontology',
    severity: 'Lethal',
    confusedPair: 'Anchoring (what establishes constitutive rules) vs. Grounding (what satisfies the rule)',
    whySmartLearnersFallForIt:
      'Both explain why social facts hold, and Searle treats collective acceptance as doing nearly all the metaphysical heavy lifting.',
    exactDistinction:
      'Grounding explains why a token X satisfies Y today (e.g., Jane\'s ballot count grounds her senatorship); anchoring explains why that constitutive frame-principle holds at all (e.g., the 17th Amendment and historical legal practice), and anchors need not be strictly individualistic or present-tense mental states.',
    primarySourceDisproof: 'Brian Epstein, The Ant Trap (2015, Ch. 6–8).',
    quickDiagnosticTest:
      'Ask: "Did we change what anchors the rule for money, or only which particular slips of paper ground it?"',
    argueToExposeIt:
      'Show that even if Congress mints no new coins today, changing the legal tender statute re-anchors the rule without touching any single coin\'s grounding facts.',
  },
  {
    id: 'dist-grounding-vs-causal-supervenience',
    trapName: 'Conflating Metaphysical Grounding With Causation or Supervenience',
    subfield: 'Grounding & Fundamentality',
    severity: 'Classic',
    confusedPair: 'Metaphysical Grounding vs. Diachronic Causation / Symmetric Modal Supervenience',
    whySmartLearnersFallForIt:
      'Both grounding and causation use "because," while grounding and supervenience often run parallel across physical-mental examples.',
    exactDistinction:
      'Causation typically links distinct events across time via physical laws; grounding is synchronic, hyperintensional, non-causal "in virtue of" constitution. Supervenience is purely modal and symmetric between necessarily coextensive facts (Socrates and {Socrates} supervene on each other), whereas grounding is asymmetric.',
    primarySourceDisproof: 'Kit Fine, "Essence and Modality" (1994) & "Guide to Ground" (2012); Jonathan Schaffer (2009).',
    quickDiagnosticTest:
      'Run the {Socrates} test: can two necessarily equivalent facts differ in priority? Yes for grounding; No for modal supervenience.',
    argueToExposeIt:
      'Nobody says Socrates *causes* {Socrates} over time, nor does {Socrates} ground Socrates even though each supervenes on the other!',
  },
  {
    id: 'dist-upward-vs-autonomous-metaground',
    trapName: 'Confusing Bennett\'s Upward Grounding With deRosset\'s Autonomy',
    subfield: 'Grounding & Fundamentality',
    severity: 'Lethal',
    confusedPair: 'Karen Bennett (A grounds [A grounds B]) vs. Louis deRosset ([A grounds B] is autonomous/ungrounded)',
    whySmartLearnersFallForIt:
      'Both solve the Meta-Grounding Problem without proliferating mysterious extra fundamentalia in the base.',
    exactDistinction:
      'Bennett holds that grounding facts ARE grounded—specifically by the very first-order grounds A ("upward anti-primitivism": if A grounds B, A also grounds [A grounds B]); deRosset argues grounding facts are "explanatorily autonomous" (neither needing nor possessing further grounds, though benign).',
    primarySourceDisproof: 'Karen Bennett, Making Things Up (2017, Ch. 7); Louis deRosset, "Grounding Explanations" (2013).',
    quickDiagnosticTest:
      'Ask: "Does the grounding fact [A grounds B] ITSELF have a ground?" Bennett: Yes (namely A); deRosset: No (it\'s autonomous).',
    argueToExposeIt:
      'Show that for Bennett, you only pay once at the bottom and get the whole infinite meta-tower grounded for free; for deRosset, the tower terminates immediately because the link is transparent.',
  },
  {
    id: 'dist-abhidharma-vs-madhyamaka-svabhava',
    trapName: 'Confusing Abhidharma Dharmas With Madhyamaka Emptiness',
    subfield: 'Grounding & Fundamentality',
    severity: 'Lethal',
    confusedPair: 'Abhidharma Reductionist Realism (dharmas have svabhava) vs. Madhyamaka Sunyata (even dharmas are empty)',
    whySmartLearnersFallForIt:
      'Both schools are Buddhist and both deny an enduring, substantial human self (atman) and composite chariot.',
    exactDistinction:
      'Abhidharma stops reduction at ultimate atomic psycho-physical constituents (dharmas) which genuinely possess intrinsic own-being (svabhava / dravyasat); Nagarjuna\'s Madhyamaka pushes emptiness all the way down, arguing dharmas themselves arise dependently and therefore lack svabhava.',
    primarySourceDisproof: 'Vasubandhu, Abhidharmakosa VI.4; Nagarjuna, Mulamadhyamakakarika Ch. 15 & 24.',
    quickDiagnosticTest:
      'Ask: "Are ultimate constituent dharmas empty of svabhava?" Abhidharma: No (chariots are empty, dharmas are real). Madhyamaka: Yes (both chariots AND dharmas are empty).',
    argueToExposeIt:
      'Quote Abhidharmakosa: a jug breaks and ceases to be cognized, proving it is merely conventional—yet Abhidharma stops BEFORE breaking fundamental dharmas, whereas Nagarjuna applies the exact same logic to dharmas themselves.',
  },
  {
    id: 'dist-advaita-vs-priority-monism',
    trapName: 'Equating Advaita Non-Dualism With Schaffer\'s Priority Monism',
    subfield: 'Grounding & Fundamentality',
    severity: 'Subtle',
    confusedPair: 'Shankara\'s Advaita Vedanta (plurality is illusion/maya) vs. Schaffer\'s Priority Monism (parts really exist derivatively)',
    whySmartLearnersFallForIt:
      'Both hold that reality is fundamentally One rather than built upward out of independent atoms.',
    exactDistinction:
      'Priority Monism (Schaffer) is an existence-pluralist, priority-monist view: mugs, protons, and stars genuinely exist in the ultimate inventory, grounded by the cosmos; Advaita Vedanta (Shankara) denies ultimate reality (paramarthika satta) to distinct finite particulars altogether, treating multiplicity as vyavaharika superimposition (adhyasa).',
    primarySourceDisproof: 'Jonathan Schaffer, "Monism: The Priority of the Whole" (PR, 2010); Shankara, Brahma Sutra Bhashya.',
    quickDiagnosticTest:
      'Ask: "At the ultimate level of metaphysical reality, do distinct finite objects genuinely exist?" Priority Monism: Yes (derivatively); Advaita: No (only Brahman is ultimately real).',
    argueToExposeIt:
      'Distinguish Existence Monism (only 1 object exists) from Priority Monism (many objects exist, 1 is fundamental); Advaita leans toward ultimate non-duality (no real second thing), unlike Schaffer.',
  },
  {
    id: 'dist-radical-vs-moderate-osr',
    trapName: 'Conflating Eliminative OSR With Moderate OSR',
    subfield: 'Grounding & Fundamentality',
    severity: 'Subtle',
    confusedPair: 'Radical/Eliminative OSR (French/Ladyman: no objects) vs. Moderate OSR (Esfeld: featureless relata nodes)',
    whySmartLearnersFallForIt:
      'Both reject traditional object-centered metaphysics where objects possess intrinsic properties prior to relations.',
    exactDistinction:
      'Eliminative OSR claims individual objects can be discarded completely in favor of pure mathematical/relational structures; Moderate OSR (Esfeld) argues relations still conceptually require relata, so objects exist as bare nodes lacking intrinsic properties.',
    primarySourceDisproof: 'Steven French, The Structure of the World (2014); Michael Esfeld & Vincent Lam (2008).',
    quickDiagnosticTest:
      'Ask: "Do relata exist at all at the fundamental level, even without intrinsic natures?" Radical OSR: No. Moderate OSR: Yes (as symmetrically co-primary bare nodes).',
    argueToExposeIt:
      'Pin them on the classic objection: "Can you have a relation without things standing in the relation?" Radical bites the bullet; Moderate keeps bare relata.',
  },
  {
    id: 'dist-pap-vs-consequence-argument',
    trapName: 'Conflating Van Inwagen\'s Consequence Argument With Frankfurt\'s PAP Attack',
    subfield: 'Modality',
    severity: 'Classic',
    confusedPair: 'Consequence Argument (Determinism destroys leeway) vs. Frankfurt Cases (Responsibility needs no leeway)',
    whySmartLearnersFallForIt:
      'Both are central arguments in the free will debate involving "could have done otherwise."',
    exactDistinction:
      'Van Inwagen argues IF determinism is true, you could NOT have done otherwise (assuming incompatibilism if freedom requires leeway); Frankfurt accepts for the sake of argument that determinism kills leeway, yet argues moral responsibility survives because PAP itself is false.',
    primarySourceDisproof: 'Peter van Inwagen (1983, Ch. 3); Harry Frankfurt (1969).',
    quickDiagnosticTest:
      'Identify the conclusion: "Determinism entails no leeway" = Consequence Argument; "No leeway does NOT destroy responsibility" = Frankfurt Cases.',
    argueToExposeIt:
      'Show how semi-compatibilists (Fischer & Ravizza) accept BOTH arguments at once: determinism removes alternative possibilities (van Inwagen wins), yet responsibility survives (Frankfurt wins)!',
  },
];
