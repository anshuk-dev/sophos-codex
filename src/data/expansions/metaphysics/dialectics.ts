import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
  TeachingScript,
} from '../../../types/philosophy';

export const addedChains: ConceptualChain[] = [
  {
    id: 'chain-mereology-composition',
    title: 'From Commonsense Composites to Nihilism, Universalism & Easy Ontology',
    subfield: 'Mereology',
    arcSummary:
      'Traces how van Inwagen\'s Special Composition Question destabilizes ordinary ontology into extreme poles, triggers puzzles of material coincidence, and invites metametaphysical deflation.',
    synthesisTakeaway:
      'Any principled restriction on composition between "never" and "always" struggles with sorites-style vagueness, forcing philosophers toward nihilism, organicism, universalism, or quantifier variance.',
    linkedConceptIds: [
      'mereological-nihilism',
      'organicism-van-inwagen',
      'mereological-universalism',
      'material-constitution',
      'coincident-objects-puzzle',
      'thomasson-easy-ontology',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'The Special Composition Question',
        thinkerOrText: 'Peter van Inwagen, Material Beings (1990)',
        claim: 'Under what non-trivial conditions do some objects xs compose a further object y?',
        transitionWhy: 'Ordinary appeal to spatial contact or fastening fails because arbitrary things can touch without forming a new thing.',
      },
      {
        stepNumber: 2,
        label: 'Compositional Nihilism',
        thinkerOrText: 'Cian Dorr (2005); Trenton Merricks (2001)',
        claim: 'Never: only mereological simples exist, and apparent tables are merely simples arranged table-wise.',
        transitionWhy: 'Eliminating composites dodges coincidence puzzles, yet leaves the existence of conscious thinkers awkward unless thinkers are simples.',
      },
      {
        stepNumber: 3,
        label: 'Organicism as Principled Restriction',
        thinkerOrText: 'Peter van Inwagen, Material Beings (1990)',
        claim: 'Only when the activity of the xs constitutes a biological life does genuine composition occur.',
        transitionWhy: 'Preserves persons as organisms, though critics argue even biological boundaries exhibit borderline vagueness.',
      },
      {
        stepNumber: 4,
        label: 'Mereological Universalism',
        thinkerOrText: 'David Lewis (1991); Theodore Sider (2001)',
        claim: 'Always: any non-empty collection of objects automatically composes a fusion, eliminating vague existence.',
        transitionWhy: 'Accepting unrestricted fusions multiplies co-located wholes whenever parts undergo different modal histories.',
      },
      {
        stepNumber: 5,
        label: 'Constitution Without Identity',
        thinkerOrText: 'Lynne Rudder Baker (2000)',
        claim: 'A lump of clay constitutes a statue without being identical to it, allowing co-located objects with distinct persistence conditions.',
        transitionWhy: 'Critics recoil at ontological overcrowding, motivating deflationary diagnoses of the whole dispute.',
      },
      {
        stepNumber: 6,
        label: 'Easy Ontology Deflation',
        thinkerOrText: 'Amie Thomasson, Ontology Made Easy (2015)',
        claim: 'Once empirical facts about simples arranged table-wise obtain, conceptual application rules trivially settle that a table exists.',
        transitionWhy: 'Shifts the debate from first-order inventory counting to metametaphysical questions about joint-carving.',
      },
    ],
  },
  {
    id: 'chain-time-ontology',
    title: 'McTaggart\'s Paradox to Relativity, Moving Spotlights & Buddhist Momentariness',
    subfield: 'Time & Tense',
    arcSummary:
      'Follows the dialectical tension between dynamic temporal passage and tenseless physics, culminating in hybrid A/B models and Dharmakirti\'s radical causal momentariness.',
    synthesisTakeaway:
      'Defending objective temporal passage requires either restricting ontology to the present (and solving the past-truthmaker problem) or adding a moving spotlight over an eternalist block.',
    linkedConceptIds: [
      'mctaggart-unreality-time',
      'presentism-and-tense',
      'eternalism-block-universe',
      'moving-spotlight',
      'temporal-parts-stages',
      'dharmakirti-momentariness',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'The A-Series vs. B-Series Split',
        thinkerOrText: 'J. M. E. McTaggart, "The Unreality of Time" (1908)',
        claim: 'Change demands the A-series (past/present/future), yet every event bears all three incompatible predicates, generating a vicious regress.',
        transitionWhy: 'Philosophers divide over whether to discard the A-series (B-theory) or dissolve the regress via tensed truth.',
      },
      {
        stepNumber: 2,
        label: 'Presentist Reduction of Reality',
        thinkerOrText: 'Arthur Prior (1967); Ned Markosian (2004)',
        claim: 'Only present objects exist; past and future predicates are primitive tense operators rather than relations to non-present realms.',
        transitionWhy: 'Prior avoids McTaggart\'s contradiction, yet struggles to ground past truths and fit Special Relativity\'s lack of absolute simultaneity.',
      },
      {
        stepNumber: 3,
        label: 'Eternalism & Minkowski Spacetime',
        thinkerOrText: 'Hermann Minkowski (1908); D. H. Mellor (1998)',
        claim: 'All events in the four-dimensional manifold are equally real, and "now" functions indexically like "here".',
        transitionWhy: 'Relativistic compatibility is secured, yet pure B-theories appear to freeze becoming into static geometry.',
      },
      {
        stepNumber: 4,
        label: 'The Moving Spotlight Hybrid',
        thinkerOrText: 'C. D. Broad (1923); Ross Cameron (2015); Bradford Skow (2015)',
        claim: 'All times exist equally in the block, while a primitive property of objective presentness sweeps across them.',
        transitionWhy: 'Preserves eternalist truthmakers and A-theoretic passage simultaneously, though skeptics press the "rate of passage" puzzle.',
      },
      {
        stepNumber: 5,
        label: 'Stage Theory (Exdurantism)',
        thinkerOrText: 'Theodore Sider (2001); Katherine Hawley (2001)',
        claim: 'Everyday continuants are instantaneous stages related across time by temporal counterpart relations.',
        transitionWhy: 'Provides a clean account of temporary intrinsics and coincidence, echoing classical South Asian flux analyses.',
      },
      {
        stepNumber: 6,
        label: 'Radical Momentariness (Ksanikavada)',
        thinkerOrText: 'Dharmakirti, Pramanavarttika',
        claim: 'What exists must be causally efficacious now; an enduring entity cannot act sequentially, so reality consists of momentary causal series.',
        transitionWhy: 'Pushes temporal ontology beyond persistence puzzles into the metaphysical link between existence and causal power.',
      },
    ],
  },
  {
    id: 'chain-vagueness-paradox',
    title: 'The Sorites Paradox to Epistemicism, Supervaluationism & Vague Identity',
    subfield: 'Vagueness',
    arcSummary:
      'Maps how borderline cases force a choice among sharp hidden cutoffs, multi-precisification semantics, and the rejection of ontic vagueness in identity.',
    synthesisTakeaway:
      'Because Evans\'s proof blocks vague identity under classical Leibnizian abstraction, theorists either locate vagueness in ignorance (Williamson), semantic indecision (Fine), or deny the abstraction step.',
    linkedConceptIds: [
      'epistemicism-vagueness',
      'supervaluationism-vagueness',
      'evans-vague-identity',
      'mereological-universalism',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'The Classical Sorites Trap',
        thinkerOrText: 'Eubulides of Miletus (Megarian School)',
        claim: 'If 1 grain is not a heap and adding 1 grain never makes a heap, then 10,000 grains is not a heap.',
        transitionWhy: 'Saving classical bivalence and modus ponens requires rejecting either the tolerance premise or standard knowledge of meaning.',
      },
      {
        stepNumber: 2,
        label: 'Epistemicism & Inexact Knowledge',
        thinkerOrText: 'Timothy Williamson, Vagueness (1994)',
        claim: 'Every vague predicate draws a sharp hidden boundary fixed by total linguistic use, which we cannot know due to margins for error.',
        transitionWhy: 'Preserves classical logic intact, though many reject the idea that tiny shifts in community usage silently fix exact hair counts.',
      },
      {
        stepNumber: 3,
        label: 'Supervaluationism & Admissible Sharpenings',
        thinkerOrText: 'Kit Fine (1975); Rosanna Keefe (2000)',
        claim: 'Truth is truth on all admissible precisifications ("super-truth"), leaving borderline claims indeterminate while keeping "P v ~P" super-true.',
        transitionWhy: 'Removes hidden sharp boundaries, yet opens the question whether worldly objects themselves can be ontically vague.',
      },
      {
        stepNumber: 4,
        label: 'Evans\'s Proof Against Ontic Vague Identity',
        thinkerOrText: 'Gareth Evans, "Can There Be Vague Objects?" (1978)',
        claim: 'If it were indeterminate whether a = b, b would have "indeterminately identical to a" while a lacks it, entailing a != b determinately.',
        transitionWhy: 'Forces defenders of ontic vagueness to attack predicate abstraction over modal/indeterminacy operators.',
      },
      {
        stepNumber: 5,
        label: 'Metaphysical Fallout for Composition',
        thinkerOrText: 'Theodore Sider, Four-Dimensionalism (2001)',
        claim: 'If ontic vagueness and vague existence are incoherent, mereological composition cannot turn on vague degrees of bonding.',
        transitionWhy: 'Connects semantic vagueness directly back to Sider\'s argument for unrestricted mereological universalism.',
      },
    ],
  },
  {
    id: 'chain-properties-laws',
    title: 'Universals, Tropes & Resemblance to Humean Mosaics vs. Powers Metaphysics',
    subfield: 'Properties & Tropes',
    arcSummary:
      'Connects the ancient "One over Many" debate on property ontology directly to contemporary disagreements over whether laws govern from above, supervene on the mosaic, or flow from dispositional powers.',
    synthesisTakeaway:
      'Your choice of property ontology—universals, tropes, or nominalism—constrains your theory of laws of nature: Armstrong needs universals for N(F,G), Lewis needs sparse naturalness, and Bird turns properties into necessary powers.',
    linkedConceptIds: [
      'universals-realism',
      'trope-theory',
      'resemblance-nominalism',
      'sparse-vs-abundant-properties',
      'humean-supervenience-detail',
      'dta-laws-of-nature',
      'pandispositionalism-powers',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Immanent Universals (One Over Many)',
        thinkerOrText: 'Aristotle; D. M. Armstrong (1978)',
        claim: 'Numerically identical, repeatable universals exist wholly within each concrete instance, grounded in empirical science rather than Plato\'s heaven.',
        transitionWhy: 'Nominalists ask why one entity should be multiply located at all, motivating particularized properties.',
      },
      {
        stepNumber: 2,
        label: 'Abstract Particulars (Tropes)',
        thinkerOrText: 'D. C. Williams (1953); Keith Campbell (1990)',
        claim: 'Each apple possesses its own numerically distinct redness-trope; objects are compresent bundles of tropes.',
        transitionWhy: 'Avoids multiple location, yet requires a primitive exact-resemblance relation that itself threatens a regress.',
      },
      {
        stepNumber: 3,
        label: 'Resemblance Nominalism & Class Construction',
        thinkerOrText: 'H. H. Price (1953); Gonzalo Rodriguez-Pereyra (2002)',
        claim: 'Only concrete particulars exist; sharing a property reduces to membership in a maximal resemblance class.',
        transitionWhy: 'Eliminates both universals and tropes, yet struggles to separate genuinely natural kinds from gerrymandered classes.',
      },
      {
        stepNumber: 4,
        label: 'Sparse vs. Abundant Distinction',
        thinkerOrText: 'David Lewis, "New Work for a Theory of Universals" (1983)',
        claim: 'Every class defines an abundant property, while only an elite sparse minority carves nature at the joints to ground similarity and laws.',
        transitionWhy: 'Once sparse properties are in place, Humeans treat laws merely as the Best System summarizing their local mosaic.',
      },
      {
        stepNumber: 5,
        label: 'DTA Necessitation Between Universals',
        thinkerOrText: 'D. M. Armstrong (1983); Fred Dretske (1977); Michael Tooley (1977)',
        claim: 'Laws are higher-order necessitation relations N(F, G) between universals that govern and explain particular regularities.',
        transitionWhy: 'Van Fraassen objects that how N(F,G) entails "all Fs are Gs" remains mysterious unless properties themselves entail their causal profiles.',
      },
      {
        stepNumber: 6,
        label: 'Pandispositionalism & Necessitarian Laws',
        thinkerOrText: 'Stephen Mumford (1998); Alexander Bird (2007)',
        claim: 'All fundamental properties are essentially dispositional powers, making the laws of nature metaphysically necessary.',
        transitionWhy: 'Solves van Fraassen\'s inference problem while inviting the "always packing, never traveling" regress critique.',
      },
    ],
  },
  {
    id: 'chain-grounding-metametaphysics',
    title: 'Quinean Existence to Quantifier Variance, Joint-Carving & Meta-Grounding',
    subfield: 'Grounding & Fundamentality',
    arcSummary:
      'Follows the 21st-century post-Quinean revolution from asking flatly "what exists?" to asking "what is fundamental, what grounds what, and what grounds grounding itself?"',
    synthesisTakeaway:
      'Contemporary metaphysics shifts from Quine\'s flat existential inventory to hyperintensional priority structures, requiring an answer to Bennett and deRosset on the meta-grounding regress.',
    linkedConceptIds: [
      'carnap-internal-external',
      'quantifier-variance-hirsch',
      'sider-joint-carving',
      'grounding-formal-properties',
      'meta-grounding-problem',
      'metaphysical-foundationalism-infinitism',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Carnap\'s Framework Skepticism vs. Quine',
        thinkerOrText: 'Rudolf Carnap (1950); W. V. O. Quine (1948/1951)',
        claim: 'Carnap treats external existence questions as pragmatic choices; Quine collapses the analytic/synthetic line to ask what our best theories quantify over.',
        transitionWhy: 'Quineanism produces flat inventories ("everything exists equally") that fail to capture asymmetric dependence.',
      },
      {
        stepNumber: 2,
        label: 'Quantifier Variance Challenge',
        thinkerOrText: 'Eli Hirsch, Quantifier Variance and Realism (2011)',
        claim: 'Ontologists talking past one another on composition merely speak languages with equally admissible quantifier meanings.',
        transitionWhy: 'To rescue substantive ontology from verbalism, realists need structure to run deeper than predicates.',
      },
      {
        stepNumber: 3,
        label: 'Joint-Carving Quantifiers',
        thinkerOrText: 'Theodore Sider, Writing the Book of the World (2011)',
        claim: 'Objective structural naturalness extends to logical constants and quantifiers, breaking the tie among Hirsch\'s candidate languages.',
        transitionWhy: 'Even with a privileged quantifier, Kit Fine and Jonathan Schaffer argue ontology must map vertical dependence rather than mere existence.',
      },
      {
        stepNumber: 4,
        label: 'The Hyperintensional Grounding Revolution',
        thinkerOrText: 'Jonathan Schaffer (2009); Kit Fine (2012)',
        claim: 'Grounding is a strict partial order (asymmetric, irreflexive, transitive) and hyperintensional relation capturing "in virtue of" explanation.',
        transitionWhy: 'Positing primitive grounding immediately prompts an upward-level question about the status of grounding facts themselves.',
      },
      {
        stepNumber: 5,
        label: 'The Meta-Grounding Dilemma',
        thinkerOrText: 'Karen Bennett (2017); Louis deRosset (2013)',
        claim: 'If [A] grounds [B], what grounds [A grounds B]? Either A grounds the link too ("upward anti-primitivism") or grounding facts are ungrounded/autonomous.',
        transitionWhy: 'Forces theorists to reconcile well-founded grounding chains with the threat of infinite meta-regresses.',
      },
      {
        stepNumber: 6,
        label: 'Foundationalism vs. Metaphysical Infinitism',
        thinkerOrText: 'Ricki Bliss (2013); Matteo Morganti (2014)',
        claim: 'Must every grounding chain bottom out in an ungrounded fundamental base, or can reality sustain non-terminating descent?',
        transitionWhy: 'Mirrors the epistemic Agrippan trilemma inside pure ontology.',
      },
    ],
  },
  {
    id: 'chain-indian-substance-ontology',
    title: 'Vaisheshika Categories to Abhidharma Dharmas, Momentariness & Advaita Non-Dualism',
    subfield: 'Grounding & Fundamentality',
    arcSummary:
      'Traces classical South Asian metaphysics across realist category-pluralism, Buddhist reductionist dharma-atomism, momentariness, and Advaita Vedanta\'s radical non-dualism.',
    synthesisTakeaway:
      'Indian metaphysical systems debate the exact same structural fault lines as analytic ontology—wholes vs. parts (avayavin), persistence vs. flux, and pluralist grounding vs. monistic Brahman—with rigorous pramana-driven proofs.',
    linkedConceptIds: [
      'nyaya-vaisheshika-padarthas',
      'abhidharma-dharma-theory',
      'dharmakirti-momentariness',
      'advaita-maya-brahman',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Vaisheshika Realist Pluralism',
        thinkerOrText: 'Kanada, Vaisheshika Sutra; Prashastapada',
        claim: 'Reality is sorted into irreducible categories (padarthas) including substances, qualities, universals, and a real whole (avayavin) distinct from parts.',
        transitionWhy: 'Positing a separate whole plus eternal inherence (samavaya) attracts immediate Buddhist deconstruction.',
      },
      {
        stepNumber: 2,
        label: 'Abhidharma Dharma Reductionism',
        thinkerOrText: 'Vasubandhu, Abhidharmakosa',
        claim: 'Macro-wholes and selves are mere conceptual designations (prajnaptisat); only ultimate constituent dharmas possess intrinsic nature (svabhava).',
        transitionWhy: 'Sautrantika and Yogacara thinkers push reduction further against Sarvastivada eternalism across past, present, and future.',
      },
      {
        stepNumber: 3,
        label: 'Dharmakirti\'s Causal Momentariness',
        thinkerOrText: 'Dharmakirti, Pramanavarttika',
        claim: 'To exist is to be causally efficacious; non-momentary entities cannot stagger their effects, proving every real particular perishes at the instant it arises.',
        transitionWhy: 'Madhyamaka attacks even momentary svabhava as incoherent under dependent origination, while Vedanta moves in the opposite monistic direction.',
      },
      {
        stepNumber: 4,
        label: 'Nagarjuna\'s Anti-Foundational Emptiness',
        thinkerOrText: 'Nagarjuna, Mulamadhyamakakarika Ch. 15 & 24',
        claim: 'Anything dependently arisen lacks intrinsic own-being (svabhava), and emptiness itself is a dependent designation rather than a hidden ground.',
        transitionWhy: 'Sets up a stark contrast with Advaita Vedanta, which affirms a single changeless non-dual ground.',
      },
      {
        stepNumber: 5,
        label: 'Advaita Vedanta: Brahman & Anirvachaniya Maya',
        thinkerOrText: 'Shankara, Brahma Sutra Bhashya',
        claim: 'Only non-dual nirguna Brahman is ultimately real (paramarthika); plurality arises through superimposition (adhyasa) and indeterminable maya.',
        transitionWhy: 'Completes the South Asian spectrum from extreme category realism to pure non-dual monism.',
      },
    ],
  },
  {
    id: 'chain-social-artifact-agency',
    title: 'Status Functions & Artifacts to Anchoring, Consequence & Moral Agency',
    subfield: 'Social & Artifact Ontology',
    arcSummary:
      'Links the metaphysics of mind-dependent institutions and intended-function artifacts to multi-level social grounding and the modal metaphysics of free action.',
    synthesisTakeaway:
      'Social and artifact kinds show that real causal and deontic powers need not reduce to microstructure, while Epstein\'s anchoring/grounding split prevents collapsing legal frameworks into isolated individual intentions.',
    linkedConceptIds: [
      'searle-social-ontology',
      'artifact-function-theory',
      'grounding-chains-social',
      'consequence-argument',
      'frankfurt-cases',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Constitutive Rules & Collective Intentionality',
        thinkerOrText: 'John Searle, The Construction of Social Reality (1995)',
        claim: 'Institutional reality rests on "X counts as Y in context C" backed by collective acceptance that assigns deontic powers.',
        transitionWhy: 'Leaves unclear how non-institutional human-made objects (screwdrivers, chairs) acquire kind essences.',
      },
      {
        stepNumber: 2,
        label: 'Authorial Intention in Artifact Kinds',
        thinkerOrText: 'Amie Thomasson, "Artifacts and Human Concepts" (2007)',
        claim: 'An artifact belongs to kind K iff created with a substantive conception of K and largely successful execution.',
        transitionWhy: 'Demonstrates mind-dependent yet objective ontological essences, prompting deeper scrutiny of institutional structures.',
      },
      {
        stepNumber: 3,
        label: 'Separating Anchoring from Grounding',
        thinkerOrText: 'Brian Epstein, The Ant Trap (2015)',
        claim: 'Historical statutes and practices anchor the constitutive frame-principles, whereas particular local facts ground who counts as a senator.',
        transitionWhy: 'Shows individual agency operates inside pre-anchored institutional and physical constraints, paralleling the free-will debate.',
      },
      {
        stepNumber: 4,
        label: 'The Consequence Argument for Incompatibilism',
        thinkerOrText: 'Peter van Inwagen, An Essay on Free Will (1983)',
        claim: 'Because neither the distant past nor the laws of nature are up to us, deterministic consequences of both are not up to us.',
        transitionWhy: 'Forces compatibilists to decouple moral responsibility from alternative possibilities.',
      },
      {
        stepNumber: 5,
        label: 'Frankfurt Counterexamples Against PAP',
        thinkerOrText: 'Harry Frankfurt (1969)',
        claim: 'A counterfactual neurosurgical intervener removes all alternative possibilities without influencing the actual deliberative sequence, preserving responsibility.',
        transitionWhy: 'Grounds responsibility in actual-sequence mesh or reasons-responsiveness rather than brute modal leeway.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'arg-sider-vagueness-universalism',
    title: 'Sider\'s Argument from Vagueness for Mereological Universalism',
    subfield: 'Mereology',
    proponent: 'Theodore Sider',
    sourceWork: 'Four-Dimensionalism (2001, §4.9); adapted from David Lewis, On the Plurality of Worlds (1986)',
    premises: [
      'P1 (No Vague Composition): If composition is restricted, there must be a continuous sorites-like series of cases connecting a case where composition clearly occurs to one where it clearly does not.',
      'P2 (No Sharp Cutoffs in Moderate Restrictions): No plausible non-universal, non-nihilist restriction (e.g., spatial contact or fastening) draws a sharp, non-arbitrary cutoff along such a continuum.',
      'P3 (Numerical Existence Cannot Be Vague): If composition could be vague, there could be a world with finite simples where it is indeterminate how many concrete objects exist—meaning a purely numerical sentence expressed solely in logical vocabulary ("There exist exactly N objects") would lack a determinate truth value.',
      'P4 (Rejection of Nihilism): At least some composite objects (or organisms/persons) exist, ruling out compositional nihilism.',
    ],
    bridgeRule: 'By P1–P3, compositional restriction cannot admit borderline cases without infecting the existential quantifier itself with ontic vagueness; by P4, the only sharp alternative left is unrestricted composition.',
    conclusion: 'Composition must be completely unrestricted: every non-empty set of objects composes a fusion (Mereological Universalism).',
    steelmanVersion: 'Even if predicates like "chair" are semantically vague, unrestricted composition guarantees that every precisification simply picks out a different fully determinate fusion in the domain rather than rendering existence itself indeterminate.',
    classicObjection: 'Nihilists (Dorr, Rosen) embrace the fork at P4: denying all composite objects yields an equally sharp, vagueness-free ontology with far fewer strange scattered fusions. Meanwhile, organicists (van Inwagen) deny P2 by arguing biological life introduces an objective discontinuity, or accept indeterminate membership at the cell boundary.',
    counterReply: 'Sider replies that nihilism conflicts with the undeniable reality of conscious composite beings (or forces bizarre dualism/simple-self views), while biological boundaries still face microscopic borderline atoms where "constituting a life" goes fuzzy.',
    seminarDebateMove: 'Force your opponent onto the horns of the numerical sentence: write "∃=n x (x = x)" using pure logic and ask how pure logical constants could fail to have a sharp truth value.',
    teachingAnalogy: 'You can argue vaguely over when a scattered crowd becomes a "parade," because "parade" is a fuzzy label—but you cannot have a room where it is genuinely fuzzy whether there are 4 or 5 physical individuals inside.',
  },
  {
    id: 'arg-evans-vague-identity',
    title: 'Gareth Evans\'s Proof Against Vague Identity',
    subfield: 'Vagueness',
    proponent: 'Gareth Evans',
    sourceWork: '"Can There Be Vague Objects?" (Analysis 38, 1978)',
    premises: [
      'P1 (Reductio Assumption): Suppose for contradiction that there is an indeterminate identity statement: ∇(a = b) [where ∇ means "it is indeterminate whether"].',
      'P2 (Predicate Abstraction): From P1, object b possesses the property expressed by λx[∇(x = a)], i.e., "being indeterminately identical to a".',
      'P3 (Determinate Self-Identity): Everything is determinately identical to itself, so ¬∇(a = a).',
      'P4 (Abstraction on a): By P3, object a lacks the property λx[∇(x = a)], i.e., ¬λx[∇(x = a)]a.',
    ],
    bridgeRule: 'By the contrapositive of Leibniz\'s Law (Indiscernibility of Identicals: ∀x∀y (Fx ∧ ¬Fy → x ≠ y)), since b has λx[∇(x = a)] and a does not, a and b cannot be identical.',
    conclusion: 'Determinately ¬(a = b), contradicting the supposition that a = b was indeterminate (at least if ¬∇(a ≠ b) follows under S5-like modal rules for indeterminacy).',
    steelmanVersion: 'Read carefully, the proof only blocks ontic vagueness in objects under rigid designation ("a" and "b" denoting objects directly); it remains fully compatible with semantic vagueness where "Princeton" ambiguously picks out multiple sharp boundaries.',
    classicObjection: 'Terence Parsons and Richmond Thomason object that the inference from ∇(a = b) to λx[∇(x = a)]b is invalid whenever ∇ is an intensional/non-extensional operator, just as "It is contingent that Hesperus = the morning star" does not entail that the morning star has the de re property of being contingently identical to Hesperus.',
    counterReply: 'Defenders reply that if "a" and "b" are genuinely rigid singular terms naming worldly vague objects—rather than non-rigid descriptions—then λ-abstraction is legitimate, because the indeterminacy is supposed to live in the object rather than the name.',
    seminarDebateMove: 'Draw the exact parallel with Kripke\'s "Necessity of Identity": ask whether the defender of vague objects rejects rigid designation or rejects Leibniz\'s Law.',
    teachingAnalogy: 'If you and a shadowy twin seem "fuzzily identical," notice that YOU are definitely identical to yourself, whereas the twin is only fuzzily identical to you—that asymmetry alone shows you and the twin have different profiles and therefore cannot be the same thing.',
  },
  {
    id: 'arg-consequence-incompatibilism',
    title: 'Peter van Inwagen\'s Consequence Argument',
    subfield: 'Modality',
    proponent: 'Peter van Inwagen',
    sourceWork: 'An Essay on Free Will (1983, Ch. 3)',
    premises: [
      'P1 (Past & Laws Fix the Future): Let P₀ be a complete proposition describing the state of the universe in the remote past, L be the conjunction of the laws of nature, and P be any present action. If determinism is true, then □((P₀ ∧ L) → P).',
      'P2 (No Power Over the Past): Nobody has, or ever had, any choice about whether P₀ holds (NP₀).',
      'P3 (No Power Over the Laws): Nobody has, or ever had, any choice about whether L holds (NL).',
      'P4 (Rule Alpha & Rule Beta): What is necessarily true is up to nobody (□p ⊢ Np), and "not up to anyone" transfers across strict implication: (Np ∧ N(p → q)) ⊢ Nq.',
    ],
    bridgeRule: 'Export □((P₀ ∧ L) → P) to □(P₀ → (L → P)), apply Rule Alpha to get N(P₀ → (L → P)), apply Rule Beta with P2 to get N(L → P), and apply Rule Beta again with P3.',
    conclusion: 'NP: Nobody has, or ever had, any choice about whether P occurs—so determinism is incompatible with the ability to do otherwise.',
    steelmanVersion: 'Unlike crude fatalism, the Consequence Argument explicitly invokes laws of nature plus initial conditions and isolates the modal transfer principle Beta as the exact pivot between compatibilists and libertarians.',
    classicObjection: 'Thomas McKay and Michael Johnson (1996) proved that the original Rule Beta is invalid for the N-operator ("no one has a choice about"): neither coin flip A nor coin flip B being heads might be up to you independently (Wait—neither you control A nor you control B, yet neither-nor? Specifically, two independent random events you didn\'t trigger: you have no choice about A, no choice about B, yet if you could have stopped both—or in Widerker/Lewis\'s local-miracle reply, compatibilists distinguish "could have acted so that a law is false" from "could break a law").',
    counterReply: 'Van Inwagen (2000) reformulated Beta with an updated "no one has any choice" operator or restricted determinism to deterministic worlds where chance Counterexamples do not invalidate transfer, keeping pressure on compatibilist counterfactuals.',
    seminarDebateMove: 'Never let a compatibilist merely assert "I could have chosen differently if I had wanted." Ask: "Holding the actual past P₀ and actual laws L fixed, was a different choice logically consistent with P₀ ∧ L?"',
    teachingAnalogy: 'If a locked clockwork track runs from a button pressed before you were born (P₀) via steel gears you cannot bend (L) straight to your hand raising at noon (P), claiming you had a choice about raising your hand is like claiming you have a choice about what happens at the end of a sealed domino chain.',
  },
  {
    id: 'arg-frankfurt-pap-refutation',
    title: 'Frankfurt\'s Counterexample Against the Principle of Alternative Possibilities',
    subfield: 'Modality',
    proponent: 'Harry Frankfurt',
    sourceWork: '"Alternate Possibilities and Moral Responsibility" (Journal of Philosophy 66, 1969)',
    premises: [
      'P1 (PAP Statement): The Principle of Alternative Possibilities (PAP) asserts that a person is morally responsible for what they have done only if they could have done otherwise.',
      'P2 (Counterfactual Intervener Setup): Black implants a device in Jones\'s brain to guarantee Jones votes for candidate A; if Jones shows the slightest neurological sign of wavering, Black activates the device and forces Jones to vote for A.',
      'P3 (Inert Mechanism in Actual Sequence): Jones decides entirely on his own, for his own reasons, to vote for A; Black never triggers the device and plays zero causal role in Jones\'s decision.',
      'P4 (Intuitive Moral Verdict): Because Black\'s device remained completely dormant, Jones appears fully morally responsible for voting for A despite having no alternative possibility.',
    ],
    bridgeRule: 'One valid counterexample where an agent is responsible yet could not have done otherwise refutes the universal necessity claim in PAP.',
    conclusion: 'PAP is false: moral responsibility depends on the actual-sequence motivational mesh (or reasons-responsiveness), not on leeway to do otherwise.',
    steelmanVersion: 'Even if determinism obtains everywhere, Frankfurt cases suggest responsibility tracks whether an agent\'s first-order desires align with their second-order volitions rather than requiring libertarian branching futures.',
    classicObjection: 'The Flicker of Freedom & Dilemma Defense (David Widerker, Carl Ginet, John Martin Fischer debates): For Black to know whether to intervene, there must be an earlier sign (blushing, neural cue) that occurs if and only if Jones is about to refrain. Either that cue is deterministically linked to the decision (making the setup beg the question against libertarians) or Jones still had control over the tiny prior "flicker" of showing or withholding the cue.',
    counterReply: 'Mele & Robb and Pereboom construct "blockage" or buffer-zone Frankfurt cases where an independent pre-emptive stop blocks alternatives without relying on any voluntary prior sign, eliminating controllable flickers.',
    seminarDebateMove: 'Immediately test any Frankfurt variant with Widerker\'s fork: "In your setup, is the prior trigger sign deterministically sufficient for Jones\'s choice, or could Jones avoid triggering it?"',
    teachingAnalogy: 'You freely choose to take the only unlocked exit out of a room, unaware that a guard silently locked every other door from the outside. Since you never tried the other doors, the locked doors did not force your choice—yet you could not have exited elsewhere.',
  },
  {
    id: 'arg-mctaggart-a-series',
    title: 'McTaggart\'s Paradox of the A-Series and the Unreality of Time',
    subfield: 'Time & Tense',
    proponent: 'J. M. E. McTaggart',
    sourceWork: '"The Unreality of Time" (Mind 17, 1908); The Nature of Existence Vol. II (1927)',
    premises: [
      'P1 (Time Requires Change): Time essentially involves genuine change.',
      'P2 (B-Series Insufficiency): The tenseless B-series ("e₁ is earlier than e₂") is permanent and unchanging, so change requires the tensed A-series (events moving from future to present to past).',
      'P3 (A-Predicate Contradiction): Past, present, and future are mutually incompatible determinations, yet every event in time must possess all three.',
      'P4 (Vicious Regress of Relativization): Explaining away the contradiction by saying event E IS present at t₂, WILL BE past at t₃, and WAS future at t₁ merely introduces second-order temporal moments (t₁, t₂, t₃) that themselves must each be past, present, and future.',
    ],
    bridgeRule: 'If time requires the A-series (P1–P2) and the A-series is inherently contradictory or viciously regressive (P3–P4), then no real series can instantiate time.',
    conclusion: 'Time is unreal (or, as B-theorists conclude by dropping P2, real temporal order consists solely in the tenseless B-series).',
    steelmanVersion: 'McTaggart\'s crucial insight is not a crude tense blunder ("E is past, present, and future simultaneously") but the observation that any tenseless perspective trying to state all A-facts at once renders them contradictory, whereas tensed truth cannot be unified into a single tenseless reality.',
    classicObjection: 'C. D. Broad and Arthur Prior argue P3 commits a blatant fallacy of detensing: no event IS simultaneously past, present, and future; it WAS future, IS present, and WILL BE past. Adding "is past/present/future at t" is redundant tensed predication, not a new A-series needing infinite iteration.',
    counterReply: 'Kit Fine ("Tense and Reality", 2005) shows McTaggart\'s deeper challenge survives Broad\'s grammar fix: A-theorists must abandon either "Neutrality" (no time is privileged), "Absoluteness" (reality isn\'t relative to perspectives), or "Coherence" (one unified reality), proving tense realism forces genuine metaphysical fragmentation.',
    seminarDebateMove: 'Concede Broad\'s grammatical point up front ("Of course nothing is past, present, and future AT ONCE"), then immediately pivot to Fine\'s trilemma of Neutrality, Absoluteness, and Coherence.',
    teachingAnalogy: 'Imagine trying to draw a single map that shows "You Are Here" for yesterday, today, and tomorrow all in one static ink mark: either the arrow points to three incompatible spots at once, or you need a moving finger outside the map—and then what tracks the finger\'s motion?',
  },
  {
    id: 'arg-olson-thinking-animal',
    title: 'Eric Olson\'s Thinking Animal Argument for Animalism',
    subfield: 'Mereology',
    proponent: 'Eric T. Olson',
    sourceWork: 'The Human Animal (1997); "An Argument for Animalism" (2003)',
    premises: [
      'P1 (Animal Presence): There is a human animal sitting in your chair right now.',
      'P2 (Animal Thinking): That human animal is currently thinking (it possesses a functioning brain and nervous system indistinguishable from yours).',
      'P3 (One-Thinker Constraint): You are the thinking thing sitting in your chair, and there are not two numerically distinct thinkers sharing your brain and reading these exact words.',
    ],
    bridgeRule: 'If the animal in your chair thinks (P1–P2) and you are not numerically distinct from the thinker in your chair (P3), then by transitivity/uniqueness of identity, you must be identical to that animal.',
    conclusion: 'We are human animals (biological organisms), so our persistence conditions are biological rather than psychological.',
    steelmanVersion: 'Even if brain-transplant thought experiments strongly pull our intuitions toward psychological continuity, denying animalism forces you either to deny that human animals can think or to accept an eerie crowd of two coincident thinkers in every chair.',
    classicObjection: 'Constitutionalists (Lynne Rudder Baker) reply that the person and the human animal share one thought derivatively—the person thinks non-derivatively while the animal thinks "derivatively" in virtue of constituting a person—so there are not two independent centers of consciousness, only two ways of counting by constitution.',
    counterReply: 'Olson presses back: if both the person and the animal realize the exact same conscious event, what mysterious metaphysical property prevents the animal from being a conscious subject in its own right just like the person?',
    seminarDebateMove: 'Make the psychological-continuity theorist pick a poison aloud: "Does the animal in your chair fail to think, OR are there two conscious thinkers reading this page—and if two, how do you know you are the person rather than the confused animal?"',
    teachingAnalogy: 'A ventriloquist and a dummy don\'t share one mind, because the dummy is wood. But here the "animal" has your exact living brain! How can a living human animal with an identical working brain NOT be thinking—or if it is, how can you avoid being it?',
  },
  {
    id: 'arg-williamson-barcan-necessitism',
    title: 'Williamson\'s Higher-Order Modal Argument for Necessitism',
    subfield: 'Modality',
    proponent: 'Timothy Williamson',
    sourceWork: 'Modal Logic as Metaphysics (2013)',
    premises: [
      'P1 (S5 Quantified Modal Logic): Modal logic S5 holds for metaphysical modality, along with standard universal instantiation and necessitation.',
      'P2 (Converse Barcan Formula): ∀x □Fx → □∀x Fx (everything necessarily in the domain remains in the domain at all accessible worlds).',
      'P3 (Symmetric Accessibility → Barcan Formula): Under S5 symmetry, the Converse Barcan Formula entails the Barcan Formula: ◇∃x Fx → ∃x ◇Fx.',
      'P4 (Identity Application): Take Fx to be ∃y (y = x); since ∀x □∃y(y = x) follows in constant-domain S5 (every existing thing necessarily exists), apply universal quantifier to obtain ∀x □∃y (y = x).',
    ],
    bridgeRule: 'By P1–P4, if S5 and constant-domain quantification capture unrestricted metaphysical reality, contingency of existence collapses into contingent concreteness.',
    conclusion: 'Necessitism is true: everything that exists necessarily exists (∀x □∃y (y = x)); merely possible objects like Wittgenstein\'s unbegotten daughter actually exist as non-concrete entities.',
    steelmanVersion: 'Necessitism avoids the severe technical distortions of contingentist modal logic—where truth-conditions for singular propositions about non-existent objects require tricky "gappy" semantics or free logic—and achieves a clean, unified higher-order modal theory.',
    classicObjection: 'Contingentists (Robert Stalnaker, Saul Kripke, Kit Fine) reject constant-domain quantification (P2/P3) by adopting free logic or variable domains, insisting that genuine existence is substantive: "existing non-concretely" is an ontological cheat that blurs genuine contingency.',
    counterReply: 'Williamson argues that contingentism cannot even coherently state many higher-order modal generalizations (about properties or haecceities of merely possible individuals) without implicitly quantifying over the very domain it claims doesn\'t exist.',
    seminarDebateMove: 'Pin contingentists on haecceities: "Does the property of being identical to the brother I never had exist in the actual world? If yes, how can a singular haecceity exist without the individual it picks out?"',
    teachingAnalogy: 'Think of reality as a permanent theatre cast list that never shrinks or grows across any possible performance: actors who sit out a particular play haven\'t ceased to exist—they simply lack a concrete role on stage in that world.',
  },
  {
    id: 'arg-benacerraf-math-knowledge',
    title: 'Benacerraf\'s Epistemological Dilemma for Mathematical Platonism',
    subfield: 'Grounding & Fundamentality',
    proponent: 'Paul Benacerraf',
    sourceWork: '"Mathematical Truth" (Journal of Philosophy 70, 1973)',
    premises: [
      'P1 (Semantic Uniformity): Our best semantics for mathematical statements (e.g., "There is a prime number greater than 2") should be continuous with Tarskian truth-conditions for empirical statements, requiring real abstract referents (numbers, sets).',
      'P2 (Acausal Abstractness): Under Mathematical Platonism, numbers and sets are non-spatiotemporal and causally inert.',
      'P3 (Causal/Reliability Constraint on Knowledge): A satisfactory epistemology requires some causal or reliable explanatory connection between our belief-forming mechanisms and the truthmakers of what we know.',
    ],
    bridgeRule: 'Satisfying Semantic Uniformity (P1) pushes us into Platonism (P2), which renders our mathematical beliefs causally isolated from mathematical truthmakers (P3), creating a stark dilemma.',
    conclusion: 'Standard Platonism renders mathematical knowledge inexplicable, forcing either Field-style fictionalism (dropping truth of mathematical claims) or non-causal reliability theories (Field\'s later formulation / Balaguer\'s plenitudinous Platonism).',
    steelmanVersion: 'Hartry Field sharpened Benacerraf\'s challenge beyond crude causal theories of knowledge: even without insisting on physical causation, the Platonist faces an unexplained mystery—why do mathematicians\' actual beliefs systematically correlate with facts in an acausal Platonic realm?',
    classicObjection: 'Quinean Naturalists / Colyvan reply via the Indispensability Argument that mathematical entities are indirectly confirmed alongside empirical physics; while Plenitudinous Platonists (Mark Balaguer) argue every consistent mathematical theory describes some real realm, so reliability reduces to mere consistency.',
    counterReply: 'Field counters that if consistency alone makes mathematicians reliable, we still lack an explanation of how our finite brains track consistency, and nominalization shows mathematics is an instrumentally conservative tool rather than an empirical posit.',
    seminarDebateMove: 'Always update Benacerraf to Field\'s 1989 reliability framing ("Explain the correlation between human proof beliefs and Platonic facts!") so opponents cannot dismiss the argument by attacking Goldman\'s 1967 causal theory of knowledge.',
    teachingAnalogy: 'Imagine knowing with 100% certainty every move in a chess game locked inside a parallel universe with zero light, radio, or gravity connecting it to Earth: if there is zero information channel, how could your guesses ever reliably match the board?',
  },
  {
    id: 'arg-dharmakirti-momentariness',
    title: 'Dharmakirti\'s Causal-Efficacy Proof of Momentariness (Sattvanumana)',
    subfield: 'Time & Tense',
    proponent: 'Dharmakirti (systematized later by Ratnakirti)',
    sourceWork: 'Pramanavarttika & Hetubindu (c. 7th century CE)',
    premises: [
      'P1 (Existence = Causal Efficacy): To exist ultimately (sat / svalakshana) is to possess causal efficacy (arthakriyakaritva); non-efficacious fictions like a "sky-flower" do not exist.',
      'P2 (Exhaustive Bifurcation): Whatever is causally efficacious must produce its effects either all at once (yugapat) or gradually in sequence (kramena).',
      'P3 (Dilemma Against Endurance): An allegedly permanent/enduring entity cannot act gradually (for if it has the power at t₁ to produce effect E at t₂, why wait—unless it awaits auxiliary conditions, which entails changing when combined with them); nor can it produce all future effects simultaneously at t₁ and yet continue unchanged without losing causal efficacy at t₂.',
    ],
    bridgeRule: 'Since enduring entities can act neither simultaneously nor sequentially without losing identity or ceasing efficacy (P2–P3), and existence entails causal efficacy (P1), no enduring substance exists.',
    conclusion: 'Every real existent is strictly momentary (ksanika), enduring for a single instant and immediately generating its successor in a causal continuum.',
    steelmanVersion: 'Even if an enduring seed "waits for water," Dharmakirti asks whether the seed-with-water has a new capacity the dry seed lacked: if yes, the dry seed already perished into a new state; if no, the water added nothing and the sprout should have appeared without water.',
    classicObjection: 'Nyaya-Vaisheshika realists (Udayana, Jayanta Bhatta) counter that auxiliary conditions (sahakari-karana) trigger effects without changing the intrinsic substance of the seed, and that without an enduring agent or perceiver, memory and perceptual recognition ("this is the very pot I touched") become impossible.',
    counterReply: 'Buddhist epistemologists reply that recognition confuses qualitative similarity in an uninterrupted causal stream (santana) with numerical identity—just as a river or candle flame appears continuous across constantly replaced drops or sparks.',
    seminarDebateMove: 'Spring the dry-seed trap: "Does the wet seed possess a causal potency the dry seed lacked? Either it changed (momentary!), or water was causally irrelevant!"',
    teachingAnalogy: 'A single match head cannot burn sequentially for an hour unless different microscopic layers undergo chemical change each microsecond; what stays literally identical cannot produce staggered effects over time.',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'proto-mereological-constitution',
    title: 'The Composition & Coincidence Diagnostic Protocol',
    subfield: 'Mereology',
    purpose: 'Systematically diagnose puzzles of parthood, material coincidence, and persistence across rival ontological frameworks.',
    steps: [
      {
        phase: '1. Clarify the Composition Claim',
        operation: 'Identify whether the puzzle asks when parts compose a whole (SCQ) or whether two wholes sharing parts are identical.',
        edgeCaseFailure: 'Conflating mereological parthood (transitive, concrete) with set membership (non-transitive, abstract).',
      },
      {
        phase: '2. Map the Modal/Historical Profile',
        operation: 'Test Leibniz\'s Law: compare creation time, destruction conditions, and counterfactual survival (e.g., surviving squashing).',
        edgeCaseFailure: 'Assuming shared spatiotemporal location at t automatically proves strict numerical identity.',
      },
      {
        phase: '3. Audit the Four Coincidence Responses',
        operation: 'Test Constitutionalism (two objects), Nihilism (zero composites), Stage/Worm Theory (overlap/counterparts), and Contingent Identity.',
        edgeCaseFailure: 'Forgetting that Stage Theory solves coincidence via multiple counterpart relations at a single instant.',
      },
      {
        phase: '4. Check Vagueness & Sider\'s Cutoff Trap',
        operation: 'Ask whether the proposed composition rule yields borderline cases where "∃=n x" would lack determinate truth.',
        edgeCaseFailure: 'Leaving a restricted rule (like "glued together") undefined under microscopic atomic borderline cases.',
      },
      {
        phase: '5. Verify Metametaphysical Stakes',
        operation: 'Ask whether Hirsch (quantifier variance) or Thomasson (easy ontology) dissolves the dispute as verbal, or Sider rescues it via joint-carving.',
        edgeCaseFailure: 'Declaring the puzzle "purely linguistic" without answering Sider\'s objection about objective logical structure.',
      },
    ],
    workedCase: {
      scenario: 'A lump of clay (Lumpl) and a statue (Goliath) are created simultaneously at noon by fusing two pre-shaped halves, and vaporized together at 5pm. Did Lumpl and Goliath ever differ?',
      diagnosis: 'Even with identical actual timelines (Gibbard\'s test case!), they still differ modally: Lumpl could have survived being squashed at 2pm while Goliath could not. Constitutionalists deny identity via modal Leibniz\'s Law; Gibbard accepts contingent identity via counterpart theory; Sider resolves it via distinct 4D/modal counterpart lines on one world-bound stage.',
    },
    applyInDebateOrTeaching: 'Draw two columns on the board—Actual History vs. Counterfactual Survival—and show how Gibbard eliminates historical differences while modal differences still force the Leibniz\'s Law crisis.',
  },
  {
    id: 'proto-temporal-persistence',
    title: 'The Time, Tense & Persistence Diagnostic Protocol',
    subfield: 'Time & Tense',
    purpose: 'Diagnose any argument about temporal becoming, Special Relativity, or persistence across endurantist, perdurantist, and stage-theoretic ontologies.',
    steps: [
      {
        phase: '1. Separate Ontology from Grammar',
        operation: 'Determine whether the claim is about which times EXIST (Presentism, Growing Block, Eternalism) or whether TENSE is reducible.',
        edgeCaseFailure: 'Equating Eternalism with fatalism (all times existing equally does not erase causal or counterfactual dependence).',
      },
      {
        phase: '2. Run the Truthmaker Stress Test',
        operation: 'Ask what presently existing entity necessitates past-tensed truths ("Dinosaurs roamed Earth") if non-present entities do not exist.',
        edgeCaseFailure: 'Allowing presentists to invoke past facts without specifying a present Lucretian property of the world.',
      },
      {
        phase: '3. Check Special Relativity Compatibility',
        operation: 'Ask whether the theory requires an absolute cosmic hyperplane of simultaneity ("the universal NOW").',
        edgeCaseFailure: 'Claiming Moving Spotlight preserves relativity effortlessly without explaining how a global spotlight avoids picking a preferred foliation.',
      },
      {
        phase: '4. Run Temporary Intrinsics on Change',
        operation: 'Test how a continuant can be both bent at t₁ and straight at t₂ without contradiction.',
        edgeCaseFailure: 'Treating temporary intrinsic shapes (bent) as disguised relations-to-times without answering Lewis\'s relationalization objection.',
      },
      {
        phase: '5. Cross-Check Momentariness',
        operation: 'Test Dharmakirti\'s causal efficacy dilemma: can an unchanged enduring cause stagger its effects without changing?',
        edgeCaseFailure: 'Assuming "persistence" is trivially unproblematic without answering how an unchanged cause waits for auxiliary triggers.',
      },
    ],
    workedCase: {
      scenario: 'A philosopher claims: "Einstein proved time does not pass, yet I still feel the present moving, so Presentism must be saved by adding a soul."',
      diagnosis: 'Untangle three conflated theses: (1) Special Relativity undermines observer-independent simultaneity (pressuring Presentism and Moving Spotlight), not passage-phenomenology; (2) B-theorists like Mellor explain felt passage indexically inside an eternalist block; (3) adding a soul still leaves past-truthmakers unexplained if only the present exists.',
    },
    applyInDebateOrTeaching: 'Use a 2×2 matrix crossing Ontology (Present-only vs. All-times) with Passage (Objective A-change vs. Indexical B-order) so students can locate Moving Spotlight cleanly in the hybrid quadrant.',
  },
  {
    id: 'proto-properties-powers-laws',
    title: 'The Properties, Powers & Laws Audit',
    subfield: 'Properties & Tropes',
    purpose: 'Evaluate metaphysical theories of properties (universals, tropes, nominalism) and their downstream commitments for causation and laws of nature.',
    steps: [
      {
        phase: '1. Run the One-Over-Many Test',
        operation: 'Ask what makes two distinct electrons share negative charge: a repeatable universal, two resembling tropes, or membership in a natural class.',
        edgeCaseFailure: 'Confusing predicate satisfaction ("both satisfy \'is red\'") with real sparse property sharing.',
      },
      {
        phase: '2. Audit Resemblance & Bradley\'s Regress',
        operation: 'Check whether the relation binding a property to its bearer (instantiation, inherence/samavaya, resemblance) is itself a further entity.',
        edgeCaseFailure: 'Assuming tropes escape Bradley\'s Regress effortlessly when exact resemblance between tropes still asks for grounding.',
      },
      {
        phase: '3. Classify Categorical vs. Dispositional',
        operation: 'Determine whether fundamental properties have purely qualitative/quiddistic essences or essentially dispositional causal profiles.',
        edgeCaseFailure: 'Treating "fragility" (macroscopic) as the test case rather than fundamental charge, mass, or spin.',
      },
      {
        phase: '4. Map the Theory of Laws',
        operation: 'Match property metaphysics to law metaphysics: Humean Best System (categorical mosaic), DTA N(F,G) (universals), or Necessitarian Powers (Bird).',
        edgeCaseFailure: 'Claiming Humeanism makes laws "unreal" (Humeans accept laws exist as Best-System theorems, just non-governing ones).',
      },
      {
        phase: '5. Trigger Key Counter-Tests',
        operation: 'Run Quidditism/Humility against categoricalists, Van Fraassen\'s Inference Problem against DTA, and the Powers Regress against pandispositionalists.',
        edgeCaseFailure: 'Granting DTA N(F,G) without checking how a second-order fact necessitates first-order particulars.',
      },
    ],
    workedCase: {
      scenario: 'A physicist argues: "Electrons could have had identical mass and spin yet repelled positrons if the laws of physics had been slightly different."',
      diagnosis: 'This thought experiment commits the speaker to Categoricalism/Quidditism (properties have intrinsic identities independent of their nomic roles) and Humean/DTA Contingency of laws. Pandispositionalists like Alexander Bird reject the scenario as metaphysically impossible: whatever repels positrons wouldn\'t be negative electric charge.',
    },
    applyInDebateOrTeaching: 'Ask students: "Could we swap the causal roles of charge and mass while keeping the properties themselves identical?" Their intuitive yes/no instantly sorts them into Categoricalists vs. Dispositionalists.',
  },
  {
    id: 'proto-metametaphysics-substantivity',
    title: 'The Metametaphysical Substantivity Protocol',
    subfield: 'Metametaphysics',
    purpose: 'Determine whether a metaphysical controversy marks a genuine disagreement about reality\'s structure, an easy conceptual fact, or a merely verbal dispute.',
    steps: [
      {
        phase: '1. Apply Carnap\'s Internal/External Filter',
        operation: 'Check whether the existential question is answered trivially inside an adopted framework or asks pragmatically whether to adopt the framework.',
        edgeCaseFailure: 'Accepting Carnap\'s distinction without testing it against Quine\'s critique of analyticity.',
      },
      {
        phase: '2. Run Hirsch\'s Charity Translation Test',
        operation: 'See if rival camps (e.g., universalists vs. nihilists) can each be interpreted as speaking truths in languages with different quantifier meanings.',
        edgeCaseFailure: 'Equating every disagreement in technical jargon with a verbal dispute without checking charitable truth-preservation.',
      },
      {
        phase: '3. Test Thomasson\'s Application Conditions',
        operation: 'Check whether ordinary conceptual rules combined with uncontroversial empirical facts already settle existence ("simples arranged table-wise" → table).',
        edgeCaseFailure: 'Applying easy ontology smoothly to tables while ignoring whether abstract math or non-concrete objects lack clear empirical triggers.',
      },
      {
        phase: '4. Apply Sider\'s Joint-Carving Criterion',
        operation: 'Ask whether one side\'s existential quantifier or primitive vocabulary captures objective structural joints better than rivals.',
        edgeCaseFailure: 'Limiting naturalness to predicates while forgetting Sider extends joint-carving to quantifiers and logical constants.',
      },
      {
        phase: '5. Shift to Grounding Priority',
        operation: 'If existence claims settle easily ("both wholes and parts exist"), relocate the substantive question to which entity grounds which.',
        edgeCaseFailure: 'Stopping at Quinean existence counting instead of asking Schaffer\'s priority question ("what is fundamental?").',
      },
    ],
    workedCase: {
      scenario: 'Two philosophers argue endlessly: A says "Only particles exist; tables are illusions," while B says "Tables exist because particles are arranged table-wise."',
      diagnosis: 'Hirsch diagnoses a verbal dispute over quantifier meanings; Thomasson says B wins trivially on easy application rules; Schaffer intervenes to dissolve the flat existence fight by shifting to grounding: both particles and tables exist, and the real substantive debate is whether particles ground the table (pluralism) or the cosmos grounds both (priority monism).',
    },
    applyInDebateOrTeaching: 'Show how moving from "Does X exist?" (Quine) to "What grounds X?" (Schaffer) rescues metaphysics from Carnapian and Thomassonian triviality.',
  },
  {
    id: 'proto-social-grounding-anchors',
    title: 'The Social Ontology Anchor-vs.-Ground Audit',
    subfield: 'Social & Artifact Ontology',
    purpose: 'Analyze institutional facts, legal statuses, and artifacts cleanly by separating causal history, frame-anchoring, local grounding, and collective intentionality.',
    steps: [
      {
        phase: '1. Identify the Status or Artifact Kind',
        operation: 'Specify the target entity or fact (e.g., "$20 bill", "senator", "paperweight", "recession") and its deontic or functional powers.',
        edgeCaseFailure: 'Treating institutional entities as purely physical objects or purely subjective mental projections.',
      },
      {
        phase: '2. Isolate Collective Intentionality (Searle)',
        operation: 'Formulate the constitutive rule ("X counts as Y in C") and locate the deontic rights, duties, or authorizations it confers.',
        edgeCaseFailure: 'Overlooking that collective acceptance need not involve explicit mental awareness by every participant of the underlying rule.',
      },
      {
        phase: '3. Separate Anchors from Grounds (Epstein)',
        operation: 'Identify what historical/legal/practice facts ANCHOR the constitutive rule itself versus what token facts GROUND an instance falling under it.',
        edgeCaseFailure: 'Treating all social facts as anchored purely by present-tense individual attitudes in the heads of current participants.',
      },
      {
        phase: '4. Check Artifact Function vs. Structure',
        operation: 'For artifacts, distinguish intended design function (Thomasson/Preston) from accidental repurposing or microstructure.',
        edgeCaseFailure: 'Claiming identical physical microstructure guarantees identical artifact kind (ignoring knife vs. letter-opener design history).',
      },
      {
        phase: '5. Verify Mind-Dependence vs. Objectivity',
        operation: 'Check epistemic objectivity: social kinds are ontologically mind-dependent yet support epistemically objective truth claims.',
        edgeCaseFailure: 'Confusing ontological subjectivity (created by minds) with epistemic relativism ("anyone can declare a rock to be legal tender").',
      },
    ],
    workedCase: {
      scenario: 'Is the fact "Jane is an eligible US presidential voter" wholly inside the heads of living Americans right now?',
      diagnosis: 'No. Searle emphasizes current collective acceptance, but Epstein\'s audit separates what GROUNDS Jane\'s status (her age, citizenship, registration) from what ANCHORS the constitutive rule (constitutional amendments, statutory law, and long-standing legal practices). Even if everyone momentarily forgets the rule, the legal anchor remains operative.',
    },
    applyInDebateOrTeaching: 'Use the board-game split: "The 19th-century committee who wrote the rulebook ANCHORED what counts as a home run; the runner touching home plate tonight GROUNDS that a run scored."',
  },
];

export const addedWisdom: string[] = [
  'Mereology studies parthood (concrete overlap, transitive); set theory studies membership (abstract hierarchy, non-transitive).',
  'Vagueness of composition threatens numerical existence sentences ("∃=n x") unless composition is either never (nihilism) or always (universalism).',
  'Constitution is asymmetric and irreflexive; identity is symmetric, reflexive, and subject to Leibniz\'s Law across all modal contexts.',
  'Gibbard\'s Lumpl/Goliath shows two coinciding objects can share their entire actual history yet still differ modally.',
  'Olson\'s Thinking Animal Argument pins psychological theorists between denying animals think and doubling thinkers in every chair.',
  'Carnap\'s internal questions are settled inside a framework; external questions are pragmatic choices of which framework to adopt.',
  'Hirsch deflates ontology via multiple charitable quantifier meanings; Sider restores substance by making quantifiers themselves carve at nature\'s joints.',
  'Thomasson\'s Easy Ontology turns "Do tables exist?" into triviality from "simples arranged table-wise" plus ordinary application rules.',
  'McTaggart\'s deeper challenge isn\'t confused tense grammar—it is Fine\'s conflict between temporal Neutrality, Absoluteness, and Coherence.',
  'Presentists save tensed intuition without non-present realms, yet owe a present truthmaker for every true sentence about the past.',
  'Moving Spotlight tries to marry an eternalist spacetime block with an objective sweeping NOW, raising the "rate of passage" puzzle.',
  'Dharmakirti derives momentariness from causal efficacy: an unchanging enduring substance could neither delay its effects nor spend them all at once.',
  'Epistemicism keeps classical bivalence intact by blaming vagueness on margins-for-error ignorance of sharp use-fixed cutoffs.',
  'Supervaluationism validates "Tim is bald or not bald" as super-true even when neither disjunct is true on every admissible precisification.',
  'Evans\'s proof blocks ontic vague identity only if indeterminacy admits de re predicate abstraction over rigid designators.',
  'Epstein splits social ontology in two: anchors establish the constitutive frame-principles, while grounds satisfy them in particular cases.',
  'Tropes avoid multiple location by making properties non-repeatable particulars, shifting the explanatory burden onto primitive resemblance.',
  'Humean Supervenience reduces laws to Best-System summaries of local mosaics; DTA posits N(F,G) above; Bird embeds laws inside necessary powers.',
  'Benacerraf\'s dilemma turns in Field\'s hands into a reliability puzzle: explain how finite brains track an acausal mathematical realm.',
  'Ground is hyperintensional and asymmetric: Socrates grounds {Socrates} even though each necessarily exists whenever the other does.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'script-mereology-coincidence',
    topic: 'Mereological Composition & the Statue-Clay Puzzle',
    subfield: 'Mereology',
    noviceExplanation:
      'Pick up a pen and a coffee mug. Did holding them together create a brand-new third object, the "pen-mug"? Most people laugh and say no. Yet we think Lego bricks DO create a Lego house. Mereology asks the exact rule separating real wholes from random heaps—and why a clay statue and its lump of clay seem to occupy the exact same space while having different survival rules.',
    expertDefense:
      'Under Sider\'s Argument from Vagueness, any intermediate restriction on composition between Nihilism ("never") and Universalism ("always") introduces sorites-like borderline cases of composition. Because existence expressed in pure logical vocabulary cannot be ontically vague, restricted ontologies face collapse—pushing serious metaphysics toward Universalism, Nihilism, or Hirsch\'s Quantifier Variance, while coincidence cases force a choice among Baker\'s asymmetric constitution, Gibbard\'s contingent identity, and Sider\'s stage-theoretic counterpart sorting.',
    socraticSequence: [
      'When two bricks are glued, do we gain a third object—and if yes, what if they are held half a millimeter apart?',
      'If two things share every single atom and every cubic millimeter at noon, how could one survive being squashed while the other perishes?',
      'If no middle-ground gluing rule stays sharp under quantum distances, must composition occur never, always, or only when life is constituted?',
    ],
    memorableAnalogy:
      'The Lump and the Statue are like a single smartphone running an app: the phone can survive deleting the app, the app cannot survive destroying the phone, yet they occupy the exact same pocket.',
    commonAudienceTrap:
      'Thinking "statue and clay are just two names for one thing" without noticing that Leibniz\'s Law fails as soon as you compare their modal property "can survive being flattened into a ball."',
  },
  {
    id: 'script-metametaphysics-substantive',
    topic: 'Are Metaphysical Disputes Real or Verbal?',
    subfield: 'Metametaphysics',
    noviceExplanation:
      'Suppose one philosopher insists tables do not exist—only atoms arranged table-wise—while another insists tables obviously exist. Neither disagrees about what you will bump your shin on in the dark! Metametaphysics asks whether they are having a deep discovery debate about reality\'s invisible skeleton, or just arguing over different dictionaries for the word "exists."',
    expertDefense:
      'Rudolf Carnap diagnosed external existence disputes as pragmatic framework choices, which Eli Hirsch revived via Quantifier Variance: different quantifier rules make both nihilist and commonsense English come out true under charitable translation, while Amie Thomasson\'s Easy Ontology derives "tables exist" analytically from empirical arrangement plus conceptual application rules. Theodore Sider blocks deflation by extending David Lewis\'s objective naturalness from predicates to logical constants and quantifiers—claiming one privileged "joint-carving" quantifier structure settles which ontology captures reality.',
    socraticSequence: [
      'If a nihilist and a realist predict the exact same experimental meter readings, what could possibly decide between them?',
      'Could two speakers disagree over "Are there any bachelors at the party?" simply by defining "bachelor" differently—and could "exists" work the same way?',
      'If reality has preferred "natural joints" like charge vs. grue, why couldn\'t reality also prefer one fundamental existential quantifier over gerrymandered ones?',
    ],
    memorableAnalogy:
      'Like two chefs arguing whether a tomato belongs in a fruit salad: one is using botanical rules, the other culinary rules—unless nature itself has a privileged "fruit" joint at the botanical boundary.',
    commonAudienceTrap:
      'Assuming Carnap\'s internal/external split automatically defeats metaphysics without noticing Quine\'s "Two Dogmas" attack on the analytic/synthetic distinction that props Carnap\'s frameworks up.',
  },
  {
    id: 'script-time-passage-relativity',
    topic: 'Presentism, Eternalism & Special Relativity',
    subfield: 'Time & Tense',
    noviceExplanation:
      'Common sense says the past is gone, the future isn\'t built yet, and only the present is real. But Einstein\'s Special Relativity shows that two astronauts moving past each other disagree on which distant events are happening "right now"! So physicists often view spacetime as a four-dimensional block where past, present, and future all exist equally, making "now" work just like "here."',
    expertDefense:
      'J. M. E. McTaggart exposed the tension between the dynamic A-series and static B-series, which Kit Fine sharpened into a trilemma among Neutrality, Absoluteness, and Coherence. Presentism preserves tensed intuition at the double cost of requiring a preferred cosmic foliation incompatible with standard Minkowski spacetime and owing presently existing truthmakers for past truths ("Dinosaurs existed"). Moving Spotlight accounts attempt to retain eternalist truthmakers plus objective becoming, while Dharmakirti arrives at radical momentariness from the opposite direction: causal efficacy.',
    socraticSequence: [
      'If dinosaurs no longer exist anywhere in reality, what present object or property makes "Dinosaurs existed" true right now?',
      'If "here" doesn\'t mean Paris is the only real city on Earth, why think "now" means 2026 is the only real moment in history?',
      'If a moving spotlight sweeps across an eternalist block, how fast does the spotlight move—one second per what?',
    ],
    memorableAnalogy:
      'Think of a printed film reel vs. a movie theater beam: Eternalism says all 24 frames per second exist equally on the strip; Presentism burns every frame except the one in the lens; Moving Spotlight keeps the strip intact while shining a moving beam.',
    commonAudienceTrap:
      'Equating the eternalist block universe with fatalism—forgetting that B-series events are still causally and counterfactually linked to earlier events and human choices inside the block.',
  },
  {
    id: 'script-vagueness-evans',
    topic: 'Why Can\'t Objects Be Fuzzy? (Sorites & Evans)',
    subfield: 'Vagueness',
    noviceExplanation:
      'Pluck one hair from a full head and nobody turns bald; pluck one more and still not bald. Repeat 100,000 times and you have a paradox! Either there is a secret exact hair number where baldness snaps on (Epistemicism), or "bald" is simply blurred across multiple acceptable ways to draw the line (Supervaluationism). Surprisingly, Gareth Evans offered a five-line proof claiming fuzziness cannot live in identity between physical objects themselves.',
    expertDefense:
      'Timothy Williamson preserves classical bivalence and logic by arguing linguistic use fixes sharp boundaries beyond our margins-for-error epistemic reach, whereas Kit Fine\'s supervaluationism secures classical tautologies ("Bald or not-bald") via super-truth across admissible precisifications without positing hidden cutoffs. Gareth Evans\'s proof targets ontic vagueness directly: assuming ∇(a = b) allows λ-abstraction to ascribe "indeterminately identical to a" to b while a determinately lacks it, forcing a != b by Leibniz\'s Law unless de re abstraction into indeterminacy operators is blocked.',
    socraticSequence: [
      'If there really IS an exact cutoff between "not bald" and "bald," why can no experiment or dictionary ever reveal it to us?',
      'If neither "Tim is tall" nor "Tim is not tall" is true, how can "Tim is tall OR Tim is not tall" still come out definitely true?',
      'Look at Evans\'s step from "∇(a = b)" to "b has the property of being fuzzily identical to a": does fuzziness live in the object or only in our naming?',
    ],
    memorableAnalogy:
      'Epistemicism is like an unlabelled border fence buried deep in fog—sharp, real, yet unknowable; Supervaluationism is like overlapping draft maps drawn by ten cartographers that only count as true where every map agrees.',
    commonAudienceTrap:
      'Thinking Supervaluationism simply assigns borderline cases a third truth value and throws out the Law of Excluded Middle—in fact, "P or not-P" stays 100% super-true because every individual sharpening is classical!',
  },
  {
    id: 'script-social-anchoring-grounding',
    topic: 'Money, Status Functions & Social Anchoring',
    subfield: 'Social & Artifact Ontology',
    noviceExplanation:
      'Physically, a twenty-dollar bill is just printed cotton and linen. What makes it buy groceries while an identical photocopy lands you in jail? John Searle says human groups collectively treat paper with certain features as money, giving it powers of obligation and entitlement. Brian Epstein adds an extra layer: what MAKES the rule hold (historical laws and practices) is different from what MAKES this specific piece of paper satisfy the rule.',
    expertDefense:
      'Searle\'s formula "X counts as Y in C" grounds institutional deontic powers in collective intentionality, while Amie Thomasson parallels this for artifacts by rooting kind membership in makers\' substantive intentions. Brian Epstein\'s The Ant Trap critiques excessive anthropocentrism in Searle by distinguishing grounding (the particular facts—serial numbers, votes, birth certificates—that satisfy a rule) from anchoring (the broader historical, legal, and material apparatus that sets up the constitutive rule in the first place).',
    socraticSequence: [
      'If every human fell asleep with amnesia for ten minutes, would a $20 bill lose its atomic mass—or its purchasing power?',
      'Are two physically indistinguishable blades automatically the same artifact kind if one was forged as a surgeon\'s scalpel and the other as a model-kit hobby knife?',
      'Does a constitution merely rest on what citizens happen to think today, or do historical legal anchors fix rules even when individuals ignore or misunderstand them?',
    ],
    memorableAnalogy:
      'Anchoring writes the rulebook of baseball ("Three strikes = out"); grounding is the umpire watching the pitcher throw a third strike past the batter in tonight\'s inning.',
    commonAudienceTrap:
      'Confusing ontological mind-dependence with epistemic subjectivity: money depends on social practices to exist, yet it is an objective truth—not a matter of personal opinion—that a valid bill is legal tender.',
  },
  {
    id: 'script-properties-laws-powers',
    topic: 'Universals, Tropes & Do Laws Govern Reality?',
    subfield: 'Properties & Tropes',
    noviceExplanation:
      'Look at two identical red billiard balls. Does a single ghostly "Redness" inhabit both balls at once (Universals), or does each ball carry its own separate little patch of red that resembles the other\'s (Tropes)? Even bigger stakes follow for physics: are the laws of nature merely tidy human summaries of what happens across the universe (Humeanism), or do built-in powers inside electrons force them to attract and repel?',
    expertDefense:
      'Property ontology constrains nomic ontology directly. David Lewis pairs sparse natural properties with Humean Supervenience, treating laws as axioms of the Best System maximizing simplicity, strength, and fit over a contingent mosaic of local qualities. D. M. Armstrong, Fred Dretske, and Michael Tooley require immanent universals to sustain second-order governing necessitation N(F, G), though struggling with van Fraassen\'s Inference Problem. Alexander Bird\'s pandispositionalism eliminates contingent laws altogether by packing nomic profiles directly into the essentially dispositional identities of fundamental properties.',
    socraticSequence: [
      'Could two exact duplicate universes obey completely different laws of nature while sharing identical particle positions at every instant?',
      'If a governing law N(F,G) sits "above" individual electrons, what mechanism forces an electron here in Cairo to obey it?',
      'If every fundamental property is purely a power to trigger other powers, does anything ever manifest a non-power quality—or is it "all packing and never traveling"?',
    ],
    memorableAnalogy:
      'Humean laws are like a sports statistician writing the smartest summary of a completed game; DTA laws are like a referee blowing a whistle from above; Powers metaphysics makes the rules part of each player\'s very muscles.',
    commonAudienceTrap:
      'Thinking Humean Supervenience denies laws of nature exist—Humeans fully affirm real laws and counterfactuals, only denying that laws are extra metaphysical governors pushing the mosaic around.',
  },
  {
    id: 'script-modality-barcan-powers',
    topic: 'Possible Worlds, Necessitism & Free Will',
    subfield: 'Modality',
    noviceExplanation:
      'When we say "I could have had tea instead of coffee," what makes that true? David Lewis famously took possible worlds literally as real parallel universes; actualists call them abstract blueprints; fictionalists treat them as handy stories. Meanwhile, Timothy Williamson shocked philosophers by using modal logic to argue that everything that could exist actually exists right now—just non-concretely—and free will debates test whether physics leaves room for us to choose differently.',
    expertDefense:
      'Modal metaphysics pits Lewisian concrete modal realism against Plantinga/Adams actualist ersatzism (which faces Lewis\'s magical-representation objection), Rosen\'s modal fictionalism (pressed by the Brock-Rosen existence dilemma), and Barbara Vetter\'s dispositionalism grounding possibility in actual potentialities. Higher-order quantified S5 modal logic drives Williamson\'s necessitism via the Barcan Formula and its converse, while van Inwagen\'s Consequence Argument and Frankfurt\'s counterexamples against PAP reshape whether moral responsibility needs libertarian leeway.',
    socraticSequence: [
      'If an abstract "possible world" is just a set of propositions or states of affairs, what connects that abstract list to concrete talking donkeys?',
      'If you accept S5 and "If it\'s possible that something is a purple tiger, then there exists something that is possibly a purple tiger," aren\'t you stuck with an actual object that is a possible purple tiger?',
      'In Frankfurt\'s brain-chip story, if Black never pressed the button, why would Black\'s dormant chip remove Jones\'s blame?',
    ],
    memorableAnalogy:
      'Williamson\'s necessitism treats reality like an unchanging library catalog: books never get added or deleted across possible worlds—some just sit on the shelf (non-concrete) instead of being printed on paper (concrete).',
    commonAudienceTrap:
      'Thinking "necessarily exists" in Williamson means "necessarily concrete/physical"—Williamson explicitly insists tables, humans, and stars are only CONTINGENTLY concrete while necessarily existing.',
  },
  {
    id: 'script-grounding-benacerraf-indian',
    topic: 'Grounding, Meta-Grounding, Platonism & Asian Monisms',
    subfield: 'Grounding & Fundamentality',
    noviceExplanation:
      'Is a smiling face fundamental, or does it exist "in virtue of" atoms arranged smiling-wise? Twenty-first-century metaphysics shifted from asking "what exists?" to asking "what grounds what?"—and even "what grounds the grounding relation itself?" Across cultures, Vaisheshika realists, Buddhist Abhidharmikas, Nagarjuna, and Shankara fought parallel battles over whether reality bottoms out in ultimate atoms, dissolves into empty interdependence, or unifies in non-dual Brahman.',
    expertDefense:
      'Kit Fine and Jonathan Schaffer replace modal supervenience with asymmetric, irreflexive, hyperintensional grounding—illustrated by Socrates vs. {Socrates}—opening the meta-grounding regress addressed by Karen Bennett (upward grounding in base facts) and Louis deRosset (explanatory autonomy) alongside metaphysical infinitism and Ontic Structural Realism. In mathematical ontology, Benacerraf\'s dilemma and Field\'s nominalization challenge Quine-Putnam indispensability, while classical South Asian traditions independently map the full space from Vaisheshika seven-category realism and Abhidharma svabhava-atomism to Nagarjuna\'s anti-foundational sunyata and Shankara\'s paramarthika/vyavaharika non-dualism.',
    socraticSequence: [
      'Socrates exists in the exact same possible worlds as {Socrates}, so why does Socrates ground the singleton set rather than the reverse?',
      'If [Physical P] grounds [Mental M], what grounds the bridge fact [P grounds M]—P itself, nothing, or an infinite ladder?',
      'Compare Abhidharma dharma-atoms with physical simples, and Nagarjuna\'s emptiness of svabhava with anti-foundational structuralism: where do they converge and split?',
    ],
    memorableAnalogy:
      'Quine draws a flat guest list of everyone at the party; Grounding draws the family tree showing who came into existence in virtue of whom.',
    commonAudienceTrap:
      'Confusing grounding with causation or modal supervenience: causation connects earlier to later events in time, and supervenience is symmetric across logically equivalent truths, whereas grounding is synchronic, asymmetric, and hyperintensional.',
  },
];
