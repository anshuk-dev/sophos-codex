import type {
  CoreConcept,
  LexiconEntry,
  SubfieldOverview,
} from '../../../types/philosophy.ts';

export const SF = {
  DUALISM: 'Substance & Property Dualisms',
  BEHAVIORISM_IDENTITY: 'Behaviorism & Identity Theories',
  FUNCTIONALISM: 'Functionalism & Computational Architecture',
  MENTAL_CAUSATION: 'Mental Causation & Supervenience',
  INTENTIONALITY: 'Intentionality & Naturalized Semantics',
  EXTERNALISM: 'Content Externalism & Self-Knowledge',
  PERSONAL_IDENTITY: 'Personal Identity, Agency & Other Minds',
} as const;

export const SUBFIELDS: SubfieldOverview[] = [
  {
    id: 'dualism-and-monisms',
    name: SF.DUALISM,
    summary:
      'Cartesian substance dualism, early modern interaction alternatives (occasionalism, parallelism), epiphenomenalism, emergent property dualism, Russellian neutral monism, and non-Cartesian dualisms.',
    coreTension:
      'If mental properties or substances are genuinely distinct from physical extension and dynamics, how can they interact causally with the brain without violating conservation or causal closure?',
    whyOftenOverlooked:
      'Introductory courses frequently stop at Descartes vs. Elisabeth, missing Leibniz’s pre-established harmony, C.D. Broad’s emergentism, James/Russell neutral monism, and E.J. Lowe’s non-Cartesian substance dualism.',
  },
  {
    id: 'behaviorism-and-identity',
    name: SF.BEHAVIORISM_IDENTITY,
    summary:
      'Rylean and Hempel’s logical behaviorism, Putnam’s Super-Spartan refutation, Wittgenstein’s Beetle-in-the-Box context, Place/Smart/Feigl type identity, Armstrong’s causal theory, and Kripke’s modal objection.',
    coreTension:
      'Does identifying mental states with behavioral dispositions omit inner episodes, while identifying them with brain-state types succumb to species-chauvinism and Kripkean modal rigidity?',
    whyOftenOverlooked:
      'Learners routinely conflate Skinner’s empirical methodological behaviorism with Ryle’s philosophical logical behaviorism, or treat Smart’s topic-neutrality as an ad hoc trick rather than a bridge to functionalism.',
  },
  {
    id: 'functionalism-and-architecture',
    name: SF.FUNCTIONALISM,
    summary:
      'Turing-machine functionalism, Lewis’s Ramsey-sentence analytic functionalism vs. Block’s psychofunctionalism, absent/inverted qualia (China Brain), Blockhead, Putnam’s triviality theorem, and Clark & Chalmers’s Extended Mind.',
    coreTension:
      'Defining mind by causal-computational role rescues multiple realizability from brain-chauvinism, yet invites charges of missing phenomenal consciousness, trivial implementation, and overly narrow boundaries.',
    whyOftenOverlooked:
      'Putnam’s own 1988 repudiation of machine functionalism (via his triviality theorem and semantic externalism) and the sharp boundary between analytic functionalism and empirical psychofunctionalism are rarely taught clearly.',
  },
  {
    id: 'mental-causation-and-supervenience',
    name: SF.MENTAL_CAUSATION,
    summary:
      'Causal closure of the physical, varieties of supervenience (weak, strong, global), Davidson’s Anomalous Monism, Kim’s Causal Exclusion Argument, Hempel’s Dilemma, Shoemaker’s subset powers, Yablo’s proportionality, Woodward’s interventionism, and Block’s causal drainage.',
    coreTension:
      'Non-reductive physicalists want mental properties to be distinct from physical micro-properties AND causally efficacious—yet physical causal closure plus non-overdetermination threatens to drain all causal power downward.',
    whyOftenOverlooked:
      'Students confuse supervenience with metaphysical explanation, overlook Kim’s Distinction between weak and strong supervenience, and miss modern proportionality and subset-power replies.',
  },
  {
    id: 'intentionality-and-semantics',
    name: SF.INTENTIONALITY,
    summary:
      'Brentano’s intentional inexistence, Chisholm’s linguistic criteria of opacity, Anscombe’s direction of fit, Searle’s intrinsic/derived intentionality and Background, Dretske’s informational semantics, Millikan’s teleosemantics, Fodor’s asymmetric dependence, Dennett’s Intentional Stance, and Phenomenal Intentionality.',
    coreTension:
      'Physical causation knows no truth or error—only nomic regularity—so how can physical brain states mean one determinate thing rather than a disjunction, and thereby make genuine misrepresentation possible?',
    whyOftenOverlooked:
      'Naturalized semantics (Dretske vs. Millikan vs. Fodor) and the reverse Phenomenal Intentionality Program (deriving aboutness from conscious experience) are often siloed away from textbook functionalism.',
  },
  {
    id: 'externalism-and-self-knowledge',
    name: SF.EXTERNALISM,
    summary:
      'Putnam’s Twin Earth and division of linguistic labor, Burge’s social and perceptual anti-individualism, Fodor’s narrow content, McKinsey-Boghossian incompatibility puzzle, Burge/Davidson on first-person authority, and Swampman vs. triangulation.',
    coreTension:
      'If external physical chemistry and linguistic communities partly constitute what we think, how can a thinker still know their own thoughts from the armchair—and how can wide content move local limbs?',
    whyOftenOverlooked:
      'Learners blend Putnam’s natural-kind externalism with Burge’s social externalism and skip the explosive epistemic fallout (McKinsey’s reductio on privileged access and externalism).',
  },
  {
    id: 'personal-identity-and-agency',
    name: SF.PERSONAL_IDENTITY,
    summary:
      'Locke’s consciousness/memory criterion, Butler and Reid’s objections, Parfit’s Relation R and fission cases, Bernard Williams’s body-swap asymmetry, Olson’s Animalism, Frankfurt’s hierarchical volitions and Frankfurt Cases, and the Problem of Other Minds (Mill, criteria, ToM vs. Simulation).',
    coreTension:
      'Am I essentially a biological organism (Animalism), a psychologically continuous stream (Neo-Lockeanism), or is personal identity an all-or-nothing fact that dissolves in fission—and how do second-order desires ground free agency?',
    whyOftenOverlooked:
      'Personal identity and the metaphysics of agency are frequently split off from philosophy of mind despite sharing core puzzles of mental continuity, causal deviance, and epistemic asymmetry between self and others.',
  },
];

export const addedPrimarySources: string[] = [
  'Nicolas Malebranche, The Search After Truth (1674–75) & Dialogues on Metaphysics and on Religion (1688)',
  'G.W. Leibniz, "New System of the Nature and Communication of Substances" (1695) & Monadology (1714)',
  'John Locke, An Essay Concerning Human Understanding (2nd ed., 1694), Book II, Ch. 27 ("Of Identity and Diversity")',
  'Thomas Reid, Essays on the Intellectual Powers of Man (1785), Essay III, Ch. 6',
  'Thomas Henry Huxley, "On the Hypothesis that Animals are Automata, and its History" (1874)',
  'C.D. Broad, The Mind and Its Place in Nature (1925)',
  'Bertrand Russell, The Analysis of Mind (1921) & William James, "Does Consciousness Exist?" (1904)',
  'Ludwig Wittgenstein, Philosophical Investigations (1953), §§243–315',
  'G.E.M. Anscombe, Intention (1957)',
  'Roderick Chisholm, Perceiving: A Philosophical Study (1957), Ch. 11',
  'D.M. Armstrong, A Materialist Theory of the Mind (1968)',
  'Harry G. Frankfurt, "Alternate Possibilities and Moral Responsibility" (1969) & "Freedom of the Will and the Concept of a Person" (1971)',
  'Saul A. Kripke, Naming and Necessity (1980), Lecture III',
  'John R. Searle, "Minds, Brains, and Programs" (1980) & Intentionality (1983)',
  'Derek Parfit, Reasons and Persons (1984), Part III',
  'Fred Dretske, Explaining Behavior: Reasons in a World of Causes (1988)',
  'Stephen Yablo, "Mental Causation" (1992)',
  'Eric T. Olson, The Human Animal: Personal Identity Without Psychology (1997)',
  'Andy Clark & David J. Chalmers, "The Extended Mind" (1998)',
  'Sydney Shoemaker, Physical Realization (2007)',
];

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Res Cogitans vs. Res Extensa',
    transliteration: 'thinking thing vs. extended thing',
    tradition: 'Cartesian Dualism (Descartes)',
    meaning:
      'Descartes’s fundamental ontological division between unextended, indivisible conscious substance whose principal attribute is thought (res cogitans) and non-thinking, spatially divisible material substance whose principal attribute is extension (res extensa).',
    source: 'Descartes, Meditations II & VI (1641); Principles of Philosophy I.53',
    contrastTerm: 'Property Dualism',
    teachingCue:
      'Remind students that substance dualism posits two distinct kinds of *things*, whereas property dualism posits one physical substance bearing two irreducible kinds of *properties*.',
  },
  {
    term: 'Occasionalism',
    transliteration: 'causa occasionalis',
    tradition: 'Early Modern Cartesianism (Malebranche)',
    meaning:
      'The doctrine that finite minds and bodies possess no genuine causal efficacy over each other; bodily events serve solely as "occasions" upon which God directly produces the corresponding mental sensations or bodily motions.',
    source: 'Nicolas Malebranche, The Search After Truth (1674–75), Book VI, Part II, Ch. 3',
    contrastTerm: 'Pre-Established Harmony',
    teachingCue:
      'Contrast Malebranche’s continual divine intervention at every occasion with Leibniz’s pre-established harmony, where God synchronizes two windowless clocks once at creation.',
  },
  {
    term: 'Epiphenomenalism',
    transliteration: 'epi- (upon) + phainomenon (appearance)',
    tradition: 'Philosophy of Mind (T.H. Huxley, Broad, Jackson)',
    meaning:
      'The thesis that physical brain processes cause conscious mental states, while mental states are causally inert byproducts—like steam from a locomotive whistle—that exert zero causal influence back on physical behavior.',
    source: 'T.H. Huxley, "On the Hypothesis that Animals are Automata" (1874)',
    contrastTerm: 'Interactionist Dualism',
    teachingCue:
      'Use Huxley’s steam-whistle analogy, then immediately press the epistemic self-stultification worry: how can you talk about your own pain if pain causes nothing?',
  },
  {
    term: 'Neutral Monism',
    transliteration: 'neutral monism',
    tradition: 'Radical Empiricism / Analytic Monism (James, Russell)',
    meaning:
      'The metaphysical position that neither mind nor matter is fundamental; both mental and physical phenomena are relational constructions out of a single intrinsically "neutral" primal stuff ("pure experience" or neutral events).',
    source: 'William James (1904); Bertrand Russell, The Analysis of Mind (1921)',
    contrastTerm: 'Cartesian Substance Dualism',
    teachingCue:
      'Use James’s paint-and-museum or intersecting-lines analogy: one neutral point belongs simultaneously to a vertical "biography" series (mind) and a horizontal "physics" series (matter).',
  },
  {
    term: 'Topic-Neutral Expression',
    transliteration: 'topic-neutrality',
    tradition: 'Australian Materialism (Smart, Armstrong)',
    meaning:
      'A linguistic paraphrase of sensation reports (e.g., "There is something going on in me like what goes on when an orange is before my eyes") that remains silent about whether the inner process is physical or immaterial, preventing dualist semantic objections to contingent identity.',
    source: 'J.J.C. Smart, "Sensations and Brain Processes" (1959)',
    contrastTerm: 'Analytical Behaviorism',
    teachingCue:
      'Show how Smart avoids claiming "afterimage = brain state" by synonymy; instead, topic-neutral reports point to an inner cause whose empirical identity turns out to be neural.',
  },
  {
    term: 'Ramsey Sentence',
    transliteration: 'Ramseyfication (Frank Ramsey / David Lewis)',
    tradition: 'Analytic Functionalism (Lewis)',
    meaning:
      'A logical device replacing theoretical mental terms ("pain," "belief") in folk psychology with existentially bound variables specifying their total causal network of inputs, internal transitions, and behavioral outputs.',
    source: 'David Lewis, "Psychophysical and Theoretical Identifications" (1972)',
    contrastTerm: 'Psychofunctionalism',
    teachingCue:
      'Explain Ramseyfication as writing an anonymous job description ("there exist states x, y, z such that x is caused by tissue damage and causes y..."): whoever fills the job in a species *is* pain for that species.',
  },
  {
    term: 'Causal Closure of the Physical',
    transliteration: 'completeness of physics',
    tradition: 'Metaphysics of Mind (Kim, Papineau)',
    meaning:
      'The principle that every physical event that has a cause at time t has a sufficient physical cause at time t—leaving no causal gaps for non-physical ectoplasm or irreducible mental forces to fill.',
    source: 'Jaegwon Kim, Mind in a Physical World (1998); David Papineau (2002)',
    contrastTerm: 'Interactive Substance Dualism',
    teachingCue:
      'Clarify that causal closure does NOT by itself say physics has no mental properties; it says you never need to leave the physical domain to find a sufficient cause of any physical effect.',
  },
  {
    term: 'Weak vs. Strong Supervenience',
    transliteration: 'intra-world vs. cross-world covariance',
    tradition: 'Metaphysics of Mind (Kim)',
    meaning:
      'Weak supervenience requires only that within any single possible world, P-indiscernibles are M-indiscernibles; strong supervenience requires this across ALL possible worlds (so M-properties follow P-properties with modal necessity).',
    source: 'Jaegwon Kim, "Concepts of Supervenience" (1984)',
    contrastTerm: 'Global Supervenience',
    teachingCue:
      'Ask: "If a duplicate of my brain in another possible world felt tickles instead of pain, does weak supervenience allow it?" Yes—which is why physicalists need strong or global supervenience.',
  },
  {
    term: 'Referential Opacity',
    transliteration: 'intensionality / failure of substitutivity',
    tradition: 'Logic & Philosophy of Mind (Quine, Chisholm)',
    meaning:
      'A semantic feature of mental-attitude sentences ("Lois believes Superman can fly") where substituting a co-referential name ("Clark Kent") can change the sentence from true to false—serving as Chisholm’s linguistic marker of intentionality.',
    source: 'Roderick Chisholm, Perceiving (1957), Ch. 11',
    contrastTerm: 'Extensional Transparency',
    teachingCue:
      'Compare "Oedipus married Jocasta" (extensional: swapping "his mother" keeps it true) with "Oedipus wanted to marry Jocasta" (opaque: swapping alters truth).',
  },
  {
    term: 'Direction of Fit',
    transliteration: 'mind-to-world vs. world-to-mind',
    tradition: 'Philosophy of Mind & Action (Anscombe, Searle)',
    meaning:
      'The normative asymmetry distinguishing cognitive states like beliefs (which aim to match the world and are faulted if false: mind-to-world) from conative states like desires or intentions (which aim for the world to match them: world-to-mind).',
    source: 'G.E.M. Anscombe, Intention (1957), §32; John Searle, Intentionality (1983)',
    contrastTerm: 'Propositional Content',
    teachingCue:
      'Use Anscombe’s shopper-and-detective list: when the list disagrees with the cart, the detective changes his belief-list (mind-to-world), whereas the shopper changes the cart to match his desire-list (world-to-mind).',
  },
  {
    term: 'Disjunction Problem',
    transliteration: 'Fodor’s misrepresentation dilemma',
    tradition: 'Naturalized Psychosemantics (Fodor)',
    meaning:
      'The puzzle for purely causal-informational theories of meaning: if mental symbol M represents whatever nomically causes it, then when a cow on a dark night causes "HORSE," M seems to mean horse-or-cow, making false representation impossible.',
    source: 'Jerry Fodor, Psychosemantics (1987), Ch. 4',
    contrastTerm: 'Asymmetric Dependence',
    teachingCue:
      'State the paradox crisply: "If everything that causes my ‘horse’ symbol is part of its meaning, I can never make a mistake!"',
  },
  {
    term: 'Asymmetric Dependence',
    transliteration: 'non-symmetric nomic dependency',
    tradition: 'Naturalized Semantics (Fodor)',
    meaning:
      'Fodor’s synchronic condition for solving the Disjunction Problem: cows on dark nights cause "HORSE" tokens only because horses do, whereas horses would still cause "HORSE" even if cows never did (the cow-to-"HORSE" law depends asymmetrically on the horse-to-"HORSE" law).',
    source: 'Jerry Fodor, Psychosemantics (1987), Ch. 4 & A Theory of Content (1990)',
    contrastTerm: 'Teleosemantics',
    teachingCue:
      'Contrast Fodor’s ahistorical counterfactual test ("erase the cow-link and horses still trigger HORSE") with Millikan’s evolutionary history test.',
  },
  {
    term: 'Wide vs. Narrow Content',
    transliteration: 'broad vs. narrow content',
    tradition: 'Externalism & Cognitive Science (Putnam, Fodor)',
    meaning:
      'Wide content is truth-conditional, environment-involving content that differs between Earth (H2O) and Twin Earth (XYZ) duplicates; narrow content is whatever internal semantic/functional factor is shared across microphysical twins.',
    source: 'Hilary Putnam (1975); Jerry Fodor, Psychosemantics (1987), Ch. 2',
    contrastTerm: 'Methodological Solipsism',
    teachingCue:
      'Ask: "If Oscar and Twin-Oscar move identical arms for identical brain reasons, should psychology classify their thoughts identically (narrow) or differently (wide)?"',
  },
  {
    term: 'Anti-Individualism',
    transliteration: 'social & perceptual externalism',
    tradition: 'Philosophy of Mind (Tyler Burge)',
    meaning:
      'Burge’s thesis that the individuation of many intentional mental states depends constitutively on relations to physical kinds and expert social-linguistic practices outside the individual’s skin.',
    source: 'Tyler Burge, "Individualism and the Mental" (1979) & Origins of Objectivity (2010)',
    contrastTerm: 'Cartesian Individualism',
    teachingCue:
      'Highlight Burge’s arthritis patient: his physical brain never changes, yet living in a community where "arthritis" covers thigh pain alters the content of his thoughts.',
  },
  {
    term: 'The Background',
    transliteration: 'pre-intentional capacities (Searle)',
    tradition: 'Philosophy of Mind & Intentionality (Searle)',
    meaning:
      'Searle’s term for the bedrock set of non-representational biological and cultural capacities, skills, and presuppositions (such as knowing solids resist cutting differently from butter) that make literal linguistic and intentional interpretation possible.',
    source: 'John R. Searle, Intentionality (1983), Ch. 5',
    contrastTerm: 'Explicit Rule Representation',
    teachingCue:
      'Use "Cut the grass" vs. "Cut the cake": no mental rule lists every verb sense; our pre-intentional Background fixes how we act without infinite explicit rules.',
  },
  {
    term: 'Hempel’s Dilemma',
    transliteration: 'current physics vs. ideal physics dilemma',
    tradition: 'Metaphysics of Physicalism (Hempel, Crane & Mellor)',
    meaning:
      'A challenge to defining "physicalism": if "physical" means what current physics posits, physicalism is likely false (current physics is incomplete); if it means whatever an unknown future ideal physics posits, the thesis becomes vacuous or could even encompass irreducible mentality.',
    source: 'Carl Hempel (1969); Tim Crane & D.H. Mellor, "There is No Question of Physicalism" (1990)',
    contrastTerm: 'Via Negativa Physicalism',
    teachingCue:
      'Show how modern physicalists escape via the "via negativa": defining the physical fundamentally as non-mental/non-teleological micro-entities, rather than waiting for final physics textbooks.',
  },
  {
    term: 'Deviant Causal Chains',
    transliteration: 'wayward causal chains',
    tradition: 'Philosophy of Action & Mind (Davidson, Chisholm)',
    meaning:
      'Counterexamples to naive causal theories of action or perception where a belief and desire cause the intended bodily result, yet in the wrong non-rational way (e.g., a climber’s nervousness at intending to drop his partner causes him to accidentally lose his grip).',
    source: 'Donald Davidson, "Freedom to Act" (1973); Roderick Chisholm (1966)',
    contrastTerm: 'Rationalizing Primary Reason',
    teachingCue:
      'Point out the killer test: the climber HAD the desire and belief, and they CAUSED the drop—yet he did NOT intentionally drop his partner because causation ran through nervous trembling, not rational guidance.',
  },
  {
    term: 'Relation R',
    transliteration: 'psychological connectedness & continuity',
    tradition: 'Personal Identity (Derek Parfit)',
    meaning:
      'Parfit’s non-branching relation of psychological connectedness (direct memory, character, and intention links) and psychological continuity (overlapping chains of strong connectedness) that he argues is what truly matters in survival—even when strict numerical identity breaks down in fission.',
    source: 'Derek Parfit, Reasons and Persons (1984), Ch. 10–12',
    contrastTerm: 'Animalism',
    teachingCue:
      'Distinguish strict numerical identity (one-to-one, transitive) from Relation R (can hold one-to-many in brain hemisphere fission): "Identity isn’t what matters; Relation R is."',
  },
  {
    term: 'Animalism',
    transliteration: 'biological criterion of personal identity',
    tradition: 'Metaphysics of Mind & Personhood (Olson, Snowdon)',
    meaning:
      'The thesis that we are essentially human biological organisms (animals), so our persistence over time consists in biological continuity of life-sustaining functions rather than continuity of memory or consciousness.',
    source: 'Eric T. Olson, The Human Animal (1997)',
    contrastTerm: 'Neo-Lockean Psychological Continuity',
    teachingCue:
      'Use Olson’s fetus-and-vegetative-state argument: you were once an embryo with zero psychology, and could survive in a permanent vegetative state—so you are an animal, not merely a psychology.',
  },
  {
    term: 'Second-Order Volition',
    transliteration: 'reflective endorsement of desires',
    tradition: 'Agency & Moral Psychology (Frankfurt)',
    meaning:
      'Harry Frankfurt’s distinction between a second-order desire (merely wanting to have a desire, like a curious therapist wanting to feel craving) and a second-order volition (wanting a specific first-order desire to actually move you to action—what constitutes personhood and free will).',
    source: 'Harry Frankfurt, "Freedom of the Will and the Concept of a Person" (1971)',
    contrastTerm: 'Wanton',
    teachingCue:
      'Contrast the willing addict (who endorses his craving with a second-order volition) vs. the unwilling addict (who fights it) vs. the wanton (who acts purely on whichever impulse wins, caring not which will he has).',
  },
];

export const addedConcepts: CoreConcept[] = [
  // SUBFIELD 1: Substance & Property Dualisms (6)
  {
    id: 'occasionalism-preestablished-harmony',
    name: 'Occasionalism & Pre-Established Harmony',
    tier: 'Intermediate',
    subfield: SF.DUALISM,
    definition:
      'Two early modern rescue strategies for Cartesian substance dualism that abandon direct mind-body causal interaction: Malebranche’s occasionalism delegates every mind-body correlation to continual divine action, whereas Leibniz’s pre-established harmony synchronizes mind and body from creation like two perfectly matched clocks.',
    intuitiveAnalogy:
      'Imagine two silent wall clocks built in Geneva that strike noon together forever. Occasionalism says a clockmaker reaches in every second to nudge the hands; pre-established harmony says the clockmaker engineered both mechanisms so accurately at the start that they stay synchronized without ever touching.',
    mechanism:
      'By denying transeunt causation between res cogitans and res extensa, both theories bypass Princess Elisabeth’s contact objection while preserving lawful psychophysical correlation—at the heavy cost of making finite created substances causally impotent across the mind-body boundary.',
    nuanceAndEdgeCases:
      'Leibniz’s view is grounded in his deeper monadology (no finite substance exerts physical influx on another at all; bodies are well-founded phenomena). Malebranche goes even further than mind-body: he denies genuine secondary causation even between billiard balls, reserving true causal power exclusively to God ("no necessary connection" except divine will—anticipating Hume).',
    argueAndTeachPlaybook:
      'When teaching dualism, ask students: "If Elisabeth’s objection succeeds, must we become materialists?" Use Malebranche and Leibniz to reveal that rationalists chose to sacrifice finite interaction rather than dualism—exposing why contemporary naturalists demand causal closure without theological rescue.',
    linkedConceptIds: [
      'substance-dualism-interaction',
      'epiphenomenalism-huxley-jackson',
      'physical-causal-closure',
    ],
    linkedSuiteIds: ['western-philosophy', 'metaphysics'],
    primarySource:
      'Nicolas Malebranche, The Search After Truth (1674–75), VI.2.3; G.W. Leibniz, "New System" (1695)',
    recallAnchor:
      'No mind-body contact -> Occasionalism (God intervenes every time) vs. Harmony (God pre-tuned two clocks).',
  },
  {
    id: 'epiphenomenalism-huxley-jackson',
    name: 'Epiphenomenalism & The Knowledge-Causation Dilemma',
    tier: 'Basic',
    subfield: SF.DUALISM,
    definition:
      'The thesis that neural processes produce conscious mental events as non-physical byproducts, while those mental events exert zero causal power back onto brain processes or bodily actions.',
    intuitiveAnalogy:
      'Like the steam whistle on a steam train or the shadow cast by a runner: the locomotive drives the whistle and the runner casts the shadow, yet neither the whistle blast nor the shadow pushes the train or runner forward.',
    mechanism:
      'Epiphenomenalism reconciles irreducible non-physical qualia with the Causal Closure of the Physical (every physical event has a sufficient physical cause), avoiding overdetermination by making causation one-way: Brain -> Mind, never Mind -> Brain.',
    nuanceAndEdgeCases:
      'Its classic Achilles’ heel is epistemic self-stultification: if my belief and verbal claim "Pain hurts!" are caused strictly by C-fiber firing without any causal contribution from the felt hurtfulness itself, I would utter the exact same claim in a zombie world where pain felt like nothing—making conscious knowledge of qualia mysteriously detached from qualia themselves. Jackson initially embraced epiphenomenalism in 1982 before renouncing it.',
    argueAndTeachPlaybook:
      'In seminar debate, press an epiphenomenalist with the "Causal Theory of Knowledge" trap: if your pain plays zero role in causing your memory or report of pain, how could your belief that you are in pain be non-accidentally justified?',
    linkedConceptIds: [
      'substance-dualism-interaction',
      'kim-causal-exclusion',
      'physical-causal-closure',
    ],
    linkedSuiteIds: ['consciousness-studies', 'epistemology'],
    primarySource:
      'T.H. Huxley, "On the Hypothesis that Animals are Automata" (1874); Frank Jackson, "Epiphenomenal Qualia" (1982)',
    recallAnchor:
      'One-way causation (Brain -> Mind, steam whistle) saves physical closure but threatens self-knowledge of our own experiences.',
  },
  {
    id: 'property-dualism-emergentism',
    name: 'Property Dualism & British Emergentism',
    tier: 'Intermediate',
    subfield: SF.DUALISM,
    definition:
      'The ontological view that there is only one kind of substance (physical organisms/brains), yet complex physical systems instantiate fundamentally non-physical mental properties that do not logically or metaphysically reduce to physical properties.',
    intuitiveAnalogy:
      'Compare a physical canvas bearing purely physical pigment chemistry versus bearing emergent aesthetic properties—except property dualism treats phenomenal properties as fundamental nomological additions to nature, like adding a new basic law of electromagnetism when Maxwell moved beyond Newton.',
    mechanism:
      'Unlike weak (epistemic/explanatory) emergence such as liquidity from H2O molecules, strong ontological emergentism (C.D. Broad) and naturalistic property dualism (Chalmers) claim psycho-physical bridge laws are fundamental contingent laws of nature ("trans-ordinal laws"), not deducible a priori from physics alone.',
    nuanceAndEdgeCases:
      'Critically distinguish "interactionist property dualism" (where emergent mental properties exert genuine downward causal powers, clashing with microphysical causal closure) from "epiphenomenal property dualism" (where emergent properties obey psychophysical laws only one-way). Also keep C.D. Broad’s 1925 emergentism separate from Descartes’s immaterial soul-substance.',
    argueAndTeachPlaybook:
      'When someone calls Chalmers a "Cartesian dualist," clarify sharply: Chalmers rejects disembodied immortal substances (substance dualism) and instead advocates naturalistic property dualism governed by fundamental psychophysical laws.',
    linkedConceptIds: [
      'substance-dualism-interaction',
      'epiphenomenalism-huxley-jackson',
      'kim-causal-exclusion',
    ],
    linkedSuiteIds: ['consciousness-studies', 'metaphysics'],
    primarySource:
      'C.D. Broad, The Mind and Its Place in Nature (1925), Ch. 2; David Chalmers, The Conscious Mind (1996)',
    recallAnchor:
      'One physical substance, two irreducible property families—governed by fundamental psychophysical bridge laws.',
  },
  {
    id: 'russellian-neutral-monism',
    name: 'Neutral Monism (James & Russell)',
    tier: 'Advanced',
    subfield: SF.DUALISM,
    definition:
      'The monistic metaphysics proposing that mind and matter are not two ultimate realities, nor is one reduced to the other; rather, both are distinct structural groupings of a single underlying neutral reality that is in itself neither purely mental nor purely physical.',
    intuitiveAnalogy:
      'Consider a single postal address at the corner of 5th and Main: placed in a "north-south street" ledger it belongs to 5th Avenue; placed in an "east-west street" ledger it belongs to Main Street. The intersection itself is neither purely north-south nor east-west—it enters both systems via different relations.',
    mechanism:
      'William James called this primal stuff "pure experience" and argued consciousness is a functional relation of knowing rather than a ghostly stuff; Bertrand Russell treated basic events ("percepts") as neutral elements whose causal laws yield physics and whose introspective/associative laws yield psychology.',
    nuanceAndEdgeCases:
      'Do not confuse classical Neutral Monism (where the basic stuff is genuinely neither mental nor physical—though critics ask how non-experiential neutral stuff generates subjectivity) with Russellian Panpsychism (which fills physics’ structural skeleton with specifically *proto-phenomenal* or *experiential* intrinsic properties). Russell himself shifted across works between neutral monism (1921) and structural-categorical realism (1927).',
    argueAndTeachPlaybook:
      'Use Neutral Monism to break the false binary "either Cartesian dualism or physicalist reduction." Ask students whether physics only describes mathematical structure (how things push each other), leaving what things are *in themselves* open.',
    linkedConceptIds: [
      'property-dualism-emergentism',
      'substance-dualism-interaction',
      'lowe-noncartesian-substance-dualism',
    ],
    linkedSuiteIds: ['consciousness-studies', 'recent-philosophy'],
    primarySource:
      'William James, "Does Consciousness Exist?" (1904); Bertrand Russell, The Analysis of Mind (1921)',
    recallAnchor:
      'Mind and matter are two relational arrangements of one neutral underlying reality.',
  },
  {
    id: 'lowe-noncartesian-substance-dualism',
    name: 'Lowe’s Non-Cartesian Substance Dualism',
    tier: 'Expert',
    subfield: SF.DUALISM,
    definition:
      'E.J. Lowe’s neo-Aristotelian form of substance dualism defending that the self or person is a distinct psychological substance (subject of experience), yet is NOT disembodied or wholly unextended—sharing physical characteristics derivatively without being identical to its biological body.',
    intuitiveAnalogy:
      'Think of a bronze statue and the lump of bronze: the statue is not identical to the lump (they have different persistence conditions—melting reshapes the lump while destroying the statue), yet the statue does not float in a ghost realm outside the bronze. Similarly, a person is distinct from their body without being a ghostly Cartesian res cogitans.',
    mechanism:
      'Lowe argues persons and bodies have different persistence and identity conditions (a person can have indivisible unified experiences that no fragmented neural ensemble literally possesses as a single subject), while causal interaction avoids Elisabeth’s puzzle because mental decisions cause intentional actions by facilitating/selecting physical neural pathways rather than injecting new energy.',
    nuanceAndEdgeCases:
      'Lowe’s argument turns carefully on "mereological" unity and the "indivisibility of the subject" combined with physical-causal non-competition: mental causation acts at the level of rational explanation and "fact-causation" (enabling macroscopic events) without breaking local physical conservation laws—though physicalists object that any difference in macroscopic bodily trajectory still collides with microphysical closure.',
    argueAndTeachPlaybook:
      'Deploy Lowe to defeat the caricature that "all substance dualists believe in Descartes’s pineal-gland ghost." Distinguish Cartesian Substance Dualism (unextended soul) from Non-Cartesian Substance Dualism (embodied person ≠ animal body).',
    linkedConceptIds: [
      'substance-dualism-interaction',
      'olson-animalism-vs-williams',
      'physical-causal-closure',
    ],
    linkedSuiteIds: ['metaphysics', 'recent-philosophy'],
    primarySource:
      'E.J. Lowe, Subjects of Experience (1996), Ch. 1–2 & Personal Agency (2008)',
    recallAnchor:
      'Person ≠ biological body (different persistence conditions), yet embodied—no ghostly res cogitans.',
  },
  {
    id: 'conceivability-epistemic-intensions',
    name: 'Conceivability, Epistemic Gaps & Arnauld’s Objection',
    tier: 'Expert',
    subfield: SF.DUALISM,
    definition:
      'The methodological debate over when our ability to clearly conceive mind existing apart from physical body (or body functioning without mind) proves genuine metaphysical possibility, from Arnauld’s geometric counterexample against Descartes to contemporary modal semantics.',
    intuitiveAnalogy:
      'A student might clearly conceive a right-angled triangle without yet knowing the Pythagorean theorem holds—and might falsely imagine one whose hypotenuse squared differs from the sum of the other two squares. Epistemic ignorance can masquerade as metaphysical separability.',
    mechanism:
      'In the Fourth Objections (1641), Antoine Arnauld pressed Descartes: maybe thinking is essential to you, while physical brain structure is *also* part of your essence hidden from introspection. Descartes answered that his grasp of res cogitans is a "complete notion" excluding extension positively, not mere ignorance—a move later challenged by Kripke’s discovery of necessary a posteriori truths (water = H2O).',
    nuanceAndEdgeCases:
      'Modern modal epistemology distinguishes *prima facie* conceivability (imagining superficially) from *ideal positive* conceivability (surviving ideally rational reflection), and separates epistemic possibility (might be true for all we know a priori) from metaphysical possibility (could genuinely obtain in reality).',
    argueAndTeachPlaybook:
      'Always separate three steps in class: (1) Can I imagine X without Y? (psychological); (2) Is X-without-Y coherent upon ideal reflection? (epistemic conceivability); (3) Could reality actually contain X without Y? (metaphysical possibility). Every dualism argument lives or dies across steps 2 -> 3.',
    linkedConceptIds: [
      'substance-dualism-interaction',
      'kripke-modal-rigidity-pain',
      'property-dualism-emergentism',
    ],
    linkedSuiteIds: ['consciousness-studies', 'logic', 'metaphysics'],
    primarySource:
      'Antoine Arnauld, Fourth Set of Objections & Descartes’s Replies (1641, AT VII 197–229)',
    recallAnchor:
      'Epistemic conceivability ≠ automatic metaphysical possibility unless we rule out hidden necessary essences (Arnauld’s triangle).',
  },

  // SUBFIELD 2: Behaviorism & Identity Theories (6)
  {
    id: 'logical-vs-methodological-behaviorism',
    name: 'Logical vs. Methodological & Radical Behaviorism',
    tier: 'Basic',
    subfield: SF.BEHAVIORISM_IDENTITY,
    definition:
      'The crucial divide between philosophical/logical behaviorism (Ryle, Hempel: mental predicates mean or express complex behavioral dispositions and observable test conditions) and psychological/methodological behaviorism (Watson, Skinner: scientific psychology should study stimulus-response laws rather than unobservable inner states).',
    intuitiveAnalogy:
      'A traffic engineer deciding to measure only intersection wait-times because dashboard moods are hard to measure is a *methodological* behaviorist; a philosopher claiming "anger just IS a tendency to slam doors and raise one’s voice" is a *logical* behaviorist.',
    mechanism:
      'Carl Hempel ("The Logical Analysis of Psychology", 1949) sought to translate psychological statements into physicalist observation-sentences via verificationism, whereas Ryle analyzed mind as multi-track dispositions ("knowing how," habits, capacities) to dissolve Descartes’s "ghost in the machine." Skinner’s radical behaviorism rejected inner mental causes as explanatory fictions in operant conditioning.',
    nuanceAndEdgeCases:
      'Ryle explicitly distanced himself from crude stimulus-response reduction ("muscle-twitchism") and acknowledged silent soliloquy and twinges, insisting only that we understand them on the model of public capacities rather than occult inner causes. Still, logical behaviorism struggles because dispositions require ceteris paribus background beliefs and desires (circularity: you flee a bear only if you *believe* it is dangerous and *want* to survive).',
    argueAndTeachPlaybook:
      'Never let students lump Ryle and Skinner together without qualification: Ryle offers a conceptual/ordinary-language therapy against category mistakes, whereas Skinner proposes an empirical stimulus-response research program in psychology.',
    linkedConceptIds: [
      'ryle-behaviorism',
      'putnam-super-spartans-perfect-actors',
      'type-identity-vs-functionalism',
    ],
    linkedSuiteIds: ['philosophical-schools', 'cognitive-science'],
    primarySource:
      'Carl Hempel (1949); Gilbert Ryle, The Concept of Mind (1949); B.F. Skinner, Science and Human Behavior (1953)',
    recallAnchor:
      'Methodological behaviorism = lab rule ("ignore inner states"); Logical behaviorism = semantic thesis ("mind-talk means dispositions").',
  },
  {
    id: 'putnam-super-spartans-perfect-actors',
    name: 'Putnam’s Super-Spartans & Perfect Actors',
    tier: 'Intermediate',
    subfield: SF.BEHAVIORISM_IDENTITY,
    definition:
      'Hilary Putnam’s twin thought experiments proving that pain cannot be analytically equated with pain-behavior or behavioral dispositions, because pain can exist without dispositions to behave (Super-Spartans) and full pain-behavior can exist without pain (Perfect Actors).',
    intuitiveAnalogy:
      'Imagine stoic warriors trained from infancy to suppress every wince, groan, and even reflex flinch under torture (Super-Spartans), alongside actors who imitate agony flawlessly under brain scans showing no pain processing (Perfect Actors).',
    mechanism:
      'Logical behaviorism treats pain-attribution as conceptually entailed by actual or counterfactual pain-behavior. By constructing logically coherent scenarios where inner pain and outer behavioral dispositions diverge completely, Putnam shows mental states are internal *causes* of behavior rather than behavior itself—clearing the path for Type Identity and Functionalism.',
    nuanceAndEdgeCases:
      'Could a behaviorist reply that Super-Spartans still have *counterfactual* dispositions ("would groan if their Spartan training broke down")? Putnam preempts this with "X-worlders" who are wired or culturally transformed so deeply that no ordinary conditional test elicits groans even under pain—and notes we normally explain *why* someone groans by citing their pain, whereas a disposition cannot causally explain its own manifestation.',
    argueAndTeachPlaybook:
      'Pair the two cases visually on a 2×2 grid: Pain Present + Behavior Absent (Super-Spartans) vs. Pain Absent + Behavior Present (Perfect Actors). Together they shatter both necessity and sufficiency of behavior for mind.',
    linkedConceptIds: [
      'logical-vs-methodological-behaviorism',
      'ryle-behaviorism',
      'turing-machine-functionalism',
    ],
    linkedSuiteIds: ['consciousness-studies'],
    primarySource: 'Hilary Putnam, "Brains and Behavior" (1963)',
    recallAnchor:
      'Super-Spartans = pain without behavior; Perfect Actors = behavior without pain -> behaviorism fails both directions.',
  },
  {
    id: 'wittgenstein-beetle-private-language',
    name: 'Wittgenstein’s Beetle-in-the-Box & Sensation Grammar',
    tier: 'Advanced',
    subfield: SF.BEHAVIORISM_IDENTITY,
    definition:
      'Ludwig Wittgenstein’s argument in Philosophical Investigations that if mental terms ("pain") got their meaning strictly by pointing inwardly to wholly private, criteria-less objects inside each person’s box, the private object would drop out of public language as irrelevant ("the beetle cancels out").',
    intuitiveAnalogy:
      'Everyone holds a closed box and calls whatever is inside a "beetle." No one can ever peek into anyone else’s box. Perhaps every box holds something completely different, constantly changes, or is empty—so the word "beetle" in public conversation cannot function as the name of that private inner object.',
    mechanism:
      'Wittgenstein is NOT claiming pain is nothing or denying inner sensation (when asked "Are you a behaviorist in disguise?", he replies he only rejects the grammatical model of "inner object and name"). Rather, sensation-language is learned through natural expressive behaviors (groaning, nursing a hurt hand) embedded in public criteria.',
    nuanceAndEdgeCases:
      'The most frequent misreading turns Wittgenstein into a logical behaviorist ("pain just is wincing"). On the contrary, Wittgenstein insists there is a profound difference between pain-behavior *with* pain and pain-behavior *without* pain—his target is specifically the Cartesian/empiricist picture of private ostensive definition where an uncheckable inner sensation guarantees its own rule-following standard of correctness.',
    argueAndTeachPlaybook:
      'Remind readers of §304: "It is not a something, but not a nothing either!" Wittgenstein dismantles the *inner-object grammar* of pain, not the reality of agony.',
    linkedConceptIds: [
      'logical-vs-methodological-behaviorism',
      'other-minds-analogy-vs-tom',
      'ryle-behaviorism',
    ],
    linkedSuiteIds: ['recent-philosophy', 'philosophical-schools'],
    primarySource: 'Ludwig Wittgenstein, Philosophical Investigations (1953), §§243–308 (esp. §293, §304)',
    recallAnchor:
      'Private beetles drop out of public semantics—not because pain isn’t real, but because inner naming needs public criteria.',
  },
  {
    id: 'topic-neutral-translations',
    name: 'Smart’s Topic-Neutral Translations & Leibniz’s Law',
    tier: 'Intermediate',
    subfield: SF.BEHAVIORISM_IDENTITY,
    definition:
      'J.J.C. Smart’s strategy for defending Mind-Brain Type Identity against the objection that sensations feel yellow, blurry, or non-spatial whereas neurons are gray and spatially located: paraphrase first-person experience reports in "topic-neutral" causal terms.',
    intuitiveAnalogy:
      'Saying "There is something inside this locked safe like what normally triggers when a trumpet plays" describes the inner state purely by its typical cause/effect role without committing to whether the mechanism inside is brass, silicon, or magic—until you open the safe and discover an MP3 chip.',
    mechanism:
      'If "I see a yellowish-orange afterimage" meant "I possess a literally yellow immaterial sense-datum," then by Leibniz’s Law (identical things share all properties) an afterimage could not equal a gray cortex. Smart translates the report as: "There is something going on in me which is like what goes on when my eyes are open and an orange is illuminated before me." That "something" turns out empirically (a posteriori) to be a brain process.',
    nuanceAndEdgeCases:
      'Smart’s topic-neutral move solves the "yellow afterimage vs. gray brain" property-objection (Objection 4 in his 1959 paper) and mirrors Place’s "is of composition" vs. "is of identity" ("lightning = electrical discharge"). Yet ironically, by characterizing mental states via causal roles ("what goes on when..."), Smart laid the conceptual stepping-stone that Armstrong, Lewis, and Putnam turned into functionalism!',
    argueAndTeachPlaybook:
      'Walk students through Smart’s two-step move: (1) don’t claim "pain" *means* "C-fiber firing" (analytic identity fails); (2) translate pain reports topic-neutrally so empirical neuroscience can reveal the contingent referent.',
    linkedConceptIds: [
      'type-identity-vs-functionalism',
      'armstrong-causal-theory-mind',
      'kripke-modal-rigidity-pain',
    ],
    linkedSuiteIds: ['neurophilosophy', 'consciousness-studies'],
    primarySource:
      'U.T. Place (1956); J.J.C. Smart, "Sensations and Brain Processes" (1959)',
    recallAnchor:
      'Topic-neutrality avoids "yellow brain" absurdities by describing sensations as "whatever inner state typically tracks X"—leaving science to identify the brain process.',
  },
  {
    id: 'armstrong-causal-theory-mind',
    name: 'Armstrong’s Causal Theory of the Mind',
    tier: 'Advanced',
    subfield: SF.BEHAVIORISM_IDENTITY,
    definition:
      'D.M. Armstrong’s synthesis bridging functionalism and type-identity: mental concepts ("belief," "pain," "purpose") are defined conceptually as inner states apt for bringing about characteristic behaviors, which contingent neuroscience then identifies with physico-chemical brain states.',
    intuitiveAnalogy:
      'Think of the concept "the poison": conceptually, "poison" means "a substance apt to cause death or illness when ingested." Empirically, chemists discover in a given murder case that the poison is arsenic. Concept = causal role; Realizer = physical chemistry.',
    mechanism:
      'Whereas Putnam’s functionalism identifies mental states with the *second-order role* itself (making mental states multiply realizable), Armstrong and David Lewis identify mental states with the *first-order physical occupant* that plays that causal role in humans—preserving reductive physicalism while adopting functional role definitions.',
    nuanceAndEdgeCases:
      'This distinction between **Role Functionalism** (Putnam/Fodor: pain = having some state playing role R) and **Filler / Realizer Functionalism** (Armstrong/Lewis: pain = the physical neural state that actually plays role R in us) is one of the sharpest fault-lines in metaphysics of mind, directly determining whether mental states have real first-order causal powers against Kim’s exclusion critique.',
    argueAndTeachPlaybook:
      'Draw the distinction explicitly: "Is the Mayor the *office* (role) or the *person currently sitting in the office* (filler)?" Putnam picks the office; Armstrong and Lewis pick the person sitting in it.',
    linkedConceptIds: [
      'topic-neutral-translations',
      'analytic-vs-psychofunctionalism',
      'type-identity-vs-functionalism',
    ],
    linkedSuiteIds: ['metaphysics', 'neurophilosophy'],
    primarySource: 'D.M. Armstrong, A Materialist Theory of the Mind (1968), Ch. 6',
    recallAnchor:
      'Conceptual analysis defines mind by causal role ("aptness for behavior"); empirical science identifies the physical filler.',
  },
  {
    id: 'kripke-modal-rigidity-pain',
    name: 'Kripke’s Modal Argument Against Type & Token Identity',
    tier: 'Expert',
    subfield: SF.BEHAVIORISM_IDENTITY,
    definition:
      'Saul Kripke’s modal refutation of Place/Smart’s "contingent identity": because "pain" and "C-fiber firing" are rigid designators naming the same essence in every possible world if identical at all, any genuine identity between them must be *necessary*—yet we can seemingly imagine pain without C-fibers or C-fibers without pain without explaining away the appearance of contingency.',
    intuitiveAnalogy:
      'Why does "Heat = molecular motion" still seem contingent before science? Because "heat" picks out molecular motion via a *contingent intermediary* (how heat feels to human skin—an alien could feel heat differently). But for *pain*, the feeling of pain IS pain itself—there is no non-pain intermediary appearance to peel off!',
    mechanism:
      'In Naming and Necessity (1980), Kripke proves identities between rigid designators ("Hesperus = Phosphorus," "Water = H2O") are metaphysically necessary even when known a posteriori. For "heat = mean kinetic energy," we explain away the illusion of contingency because we could feel *heat-sensations* without molecular motion (qualitative feel ≠ molecular motion). Applied to "pain = C-fiber firing," being felt as pain IS essential to pain—so you cannot separate an "epistemic appearance of pain" from pain itself.',
    nuanceAndEdgeCases:
      'Note that Kripke targets BOTH type-identity ("pain = C-fiber firing") and token-identity ("this token pain = this token neural firing") via rigidity. Physicalists respond primarily by developing the Phenomenal Concept Strategy (Loar, Papineau): arguing "pain" rigidly picks out a brain state via a *non-descriptive phenomenal concept*, allowing an illusion of contingency without dualism.',
    argueAndTeachPlaybook:
      'Always emphasize the exact step students miss: Kripke does NOT reject a posteriori physical identities ("water = H2O" is true!). He argues that *unlike* water/heat, pain’s mode of presentation IS its essence—blocking the physicalist’s standard "water/H2O" escape hatch.',
    linkedConceptIds: [
      'topic-neutral-translations',
      'conceivability-epistemic-intensions',
      'type-identity-vs-functionalism',
    ],
    linkedSuiteIds: ['consciousness-studies', 'recent-philosophy', 'logic'],
    primarySource: 'Saul A. Kripke, Naming and Necessity (1980), Lecture III, pp. 144–155',
    recallAnchor:
      'Rigid identities are necessary; heat’s contingency is illusory via its feel, whereas pain IS its feel—breaking the physicalist analogy.',
  },

  // SUBFIELD 3: Functionalism & Computational Architecture (6)
  {
    id: 'turing-machine-functionalism',
    name: 'Turing-Machine Functionalism (Early Putnam)',
    tier: 'Basic',
    subfield: SF.FUNCTIONALISM,
    definition:
      'Putnam’s foundational proposal modeling a creature’s psychology as a probabilistic finite-state automaton (Turing machine table) whose mental states are defined solely by transition relations among sensory inputs, computational states, and motor outputs.',
    intuitiveAnalogy:
      'A vending machine has internal states ("0 cents," "50 cents," "dispense") governed by a transition table connecting coin inputs to soda outputs—whether built from brass gears, vacuum tubes, or silicon chips. Early Putnam analogized minds to probabilistic transition tables.',
    mechanism:
      'Mental state M1 is defined not by physical composition (neurons or silicon) but by its place in a total machine table: given input I and current state M1, transition with probability p to state M2 and produce output O. This immediately explains multiple realizability across carbon and silicon.',
    nuanceAndEdgeCases:
      'Machine functionalism rapidly hit three internal flaws noticed by Fodor, Block, and Putnam himself: (1) a Turing machine can be in only ONE total computational state at a time, whereas humans hold thousands of simultaneous beliefs and pains; (2) learning/plasticity alters machine tables; (3) probabilistic automata omit structured compositional syntax (Language of Thought) and intentional externalism.',
    argueAndTeachPlaybook:
      'Show how Turing-machine functionalism was the proof-of-concept that broke type identity—then show why functionalists quickly upgraded from single-state Turing tables to rich psychological/computational architectures.',
    linkedConceptIds: [
      'type-identity-vs-functionalism',
      'analytic-vs-psychofunctionalism',
      'fodor-lot',
    ],
    linkedSuiteIds: ['philosophy-of-ai', 'cognitive-science'],
    primarySource:
      'Hilary Putnam, "Minds and Machines" (1960) & "The Nature of Mental States" (1967)',
    recallAnchor:
      'Mind as software transition table (inputs + state -> next state + outputs), independent of hardware.',
  },
  {
    id: 'analytic-vs-psychofunctionalism',
    name: 'Analytic Functionalism vs. Psychofunctionalism',
    tier: 'Intermediate',
    subfield: SF.FUNCTIONALISM,
    definition:
      'Ned Block’s fundamental division between Analytic (Commonsense) Functionalism—which extracts mental causal roles a priori from folk-psychological platitudes via Ramsey sentences (Lewis)—and Psychofunctionalism—which identifies mental roles empirically through mature cognitive psychology (Fodor, Block).',
    intuitiveAnalogy:
      'Analytic functionalism defines "carburetor" by everyday driver platitudes ("mixes air and fuel to help the engine run"); psychofunctionalism defines mental states the way empirical neuro-cognitive science discovers actual working-memory buffers and lexical access architectures.',
    mechanism:
      'Under Lewis’s analytic functionalism, someone lacking all human-like folk reactions (e.g., an exotic Martian or a machine failing common platitudes) might fail conceptually to have pain; under psychofunctionalism, empirical psychology discovers hidden subpersonal causal laws (like reaction-time priming or memory decay curves) not encoded in folk intuition.',
    nuanceAndEdgeCases:
      'Block shows both horns face opposite vulnerabilities: Analytic functionalism looks overly tied to commonsense linguistic chauvinism (struggling with non-human or infant cognition), whereas Psychofunctionalism struggles against "species-specific" micro-details (should an alien with different working-memory decay time fail to have beliefs? That risks creeping back toward neuro-chauvinism!).',
    argueAndTeachPlaybook:
      'Summarize on one axis: "Where do we look up the functional job description? In the Oxford/folk dictionary (Analytic: Lewis) or in cognitive psychology journals (Empirical: Psychofunctionalism)?"',
    linkedConceptIds: [
      'armstrong-causal-theory-mind',
      'turing-machine-functionalism',
      'block-china-brain-absent-qualia',
    ],
    linkedSuiteIds: ['cognitive-science', 'recent-philosophy'],
    primarySource:
      'Ned Block, "Troubles with Functionalism" (1978); David Lewis, "Psychophysical and Theoretical Identifications" (1972)',
    recallAnchor:
      'Analytic functionalism = folk-psychology Ramsey sentences; Psychofunctionalism = empirical cognitive science roles.',
  },
  {
    id: 'block-china-brain-absent-qualia',
    name: 'Block’s China Brain & The Absent Qualia Problem',
    tier: 'Intermediate',
    subfield: SF.FUNCTIONALISM,
    definition:
      'Ned Block’s anti-functionalist thought experiment organizing the entire population of China via two-way radios to mimic the exact functional input-output and internal-transition structure of a human brain for an hour—challenging whether functional equivalence guarantees phenomenal consciousness.',
    intuitiveAnalogy:
      'Instead of neurons firing signals across synapses, one billion citizens pass radio messages according to your exact neural state-table, steering an artificial body. Every functional transition matches yours, yet intuition balks at saying the nation-wide crowd possesses unified subjective qualia.',
    mechanism:
      'If the China Brain is functionally identical to a conscious human yet lacks phenomenal qualia (Absent Qualia), then functionalism cannot capture consciousness—it is "too liberal," attributing minds to non-conscious systems (just as Behaviorism was too liberal for Blockhead and Type Identity was "too chauvinistic" for excluding octopuses).',
    nuanceAndEdgeCases:
      'Functionalists reply either by biting the bullet ("yes, if truly running at real-time speed and full cognitive scale, the China Brain *would* instantiate a conscious subject—our intuition is merely a scale-bias, like refusing to believe microscopic cells make a living tiger") or by restricting functionalism to propositional attitudes while conceding qualia need biological or phenomenal properties.',
    argueAndTeachPlaybook:
      'Frame functionalism via Block’s Goldilocks Dilemma: Type Identity is **too chauvinistic** (excludes aliens), while Liberal Functionalism is **too liberal** (includes the China Brain and economies unless constrained).',
    linkedConceptIds: [
      'type-identity-vs-functionalism',
      'analytic-vs-psychofunctionalism',
      'blockhead-string-lookup',
    ],
    linkedSuiteIds: ['consciousness-studies', 'philosophy-of-ai'],
    primarySource: 'Ned Block, "Troubles with Functionalism" (1978)',
    recallAnchor:
      'One billion citizens on radios replicate brain function—exposing functionalism’s "too liberal / absent qualia" vulnerability.',
  },
  {
    id: 'blockhead-string-lookup',
    name: 'Blockhead & Anti-Behaviorist Intelligence Tests',
    tier: 'Advanced',
    subfield: SF.FUNCTIONALISM,
    definition:
      'Ned Block’s thought experiment ("Aunt Bertha’s giant lookup-tree machine") demonstrating that purely input-output behavioral equivalence over any finite conversation—even passing the Turing Test—can be achieved by a mindless pre-programmed lookup table devoid of genuine thought.',
    intuitiveAnalogy:
      'Imagine a brilliant programmer team writes down every conceivable English conversation lasting up to one hour as a massive branching tree. When a human types a sentence, "Blockhead" mechanically follows the matching branch and prints a witty reply—displaying zero comprehension or reasoning.',
    mechanism:
      'While China Brain attacks *inner-state* functionalism (via qualia), Blockhead attacks *pure behavioral/Turing-test* criteria of intelligence by showing that *how* outputs are computed internally matters constitutively for mentality: genuine intelligence requires internal compositional/rational processing, not just canned stimulus-response pairing.',
    nuanceAndEdgeCases:
      'Critics note a lookup tree covering a one-hour dialogue would exceed the number of atoms in the observable universe—making Blockhead physically impossible. Block explicitly replies that conceptual definitions of mind/intelligence must hold across *logical* possibilities, not merely physically compact devices—and notes modern massive pattern-matching raises live variants of this internal-processing question.',
    argueAndTeachPlaybook:
      'Contrast Blockhead sharply with Searle’s Chinese Room: Searle attacks *all* symbol-manipulation syntax (claiming syntax never yields semantics); Block defends internal computational architecture *against* pure black-box behaviorism!',
    linkedConceptIds: [
      'block-china-brain-absent-qualia',
      'searle-intrinsic-derived-background',
      'fodor-lot',
    ],
    linkedSuiteIds: ['philosophy-of-ai', 'cognitive-science'],
    primarySource: 'Ned Block, "Psychologism and Behaviorism" (1981)',
    recallAnchor:
      'A giant lookup tree passes Turing’s conversational test without thinking—proving internal processing architecture matters, not mere outputs.',
  },
  {
    id: 'putnam-triviality-theorem',
    name: 'Putnam’s Triviality Theorem Against Machine Functionalism',
    tier: 'Expert',
    subfield: SF.FUNCTIONALISM,
    definition:
      'Hilary Putnam’s 1988 formal mathematical argument attempting to show that pure non-semantic computational functionalism is vacuously satisfied: virtually any ordinary open physical system (even a wall or rock) realizes every finite-state automaton over any time interval.',
    intuitiveAnalogy:
      'If you can freely carve arbitrary disjunctive physical regions of a wall’s thermal vibrations at t1, t2, t3 and label those crazy disjunctions "State A" and "State B," then the wall’s natural cooling trajectory can be mapped onto the state transitions of a chess program.',
    mechanism:
      'Using the Principle of Continuity and non-repeating physical clocks inside any macro-object over a finite interval [t0, tn], one can partition phase-space trajectories into arbitrary union-of-intervals sets corresponding to any finite-state machine sequence S1 -> S2 -> S3, proving unconstrained "implementation" trivializes computational theories of mind.',
    nuanceAndEdgeCases:
      'David Chalmers ("Does a Rock Implement Every Finite-State Automaton?", 1996) and Godfrey-Smith rescue computational functionalism by demanding that a physical implementation satisfy *robust counterfactual conditionals* (not merely one accidental temporal run) across *non-gerrymandered combinatorial states* (Combinatorial-State Automata)—so a rock still fails to implement a mind.',
    argueAndTeachPlaybook:
      'Teach Putnam’s self-critique as a dramatic philosophical plot twist: the very founder of machine functionalism (1967) later argued (1988) that unconstrained physical implementation makes "the mind is software" vacuous—forcing functionalists to add counterfactual and causal-structure constraints.',
    linkedConceptIds: [
      'turing-machine-functionalism',
      'semantic-externalism',
      'blockhead-string-lookup',
    ],
    linkedSuiteIds: ['philosophy-of-ai', 'cognitive-science', 'logic'],
    primarySource:
      'Hilary Putnam, Representation and Reality (1988), Ch. 5 & Appendix; David Chalmers (1996)',
    recallAnchor:
      'Without counterfactual and natural-kind constraints, any ordinary physical object trivially maps onto any finite automaton.',
  },
  {
    id: 'clark-chalmers-extended-mind',
    name: 'The Extended Mind & The Parity Principle',
    tier: 'Intermediate',
    subfield: SF.FUNCTIONALISM,
    definition:
      'Andy Clark and David Chalmers’s "active externalism" claiming that when an external artifact (such as Alzheimer’s patient Otto’s faithfully consulted notebook) plays the exact same causal-functional role in guiding behavior as biological memory (Inga’s neural recall), cognitive states literally extend outside skull and skin.',
    intuitiveAnalogy:
      'Inga hears MoMA is on 53rd Street by querying neurons in her temporal lobe; Otto checks his always-carried, automatically-trusted notebook and walks to 53rd Street. Under the Parity Principle, denying Otto’s notebook status as part of his belief substrate just because it is made of paper rather than neurons is pure bio-chauvinism.',
    mechanism:
      'Unlike Putnam/Burge’s passive *semantic* externalism (where distant H2O or doctors fix meaning without playing a local causal role), Clark and Chalmers defend *active/vehicle* externalism: the notebook acts in a real-time coupled loop ("glue and trust" criteria: reliably available, automatically endorsed, easily accessible) driving immediate bodily action.',
    nuanceAndEdgeCases:
      'Critics (Fred Adams & Kenneth Aizawa, 2001) charge Clark and Chalmers with the "Coupling-Constitution Fallacy" and demand a "Mark of the Cognitive" (non-derived intrinsic representations plus distinctively cognitive causal processes rather than mere causal coupling—otherwise my phone or the internet becomes part of my mind).',
    argueAndTeachPlaybook:
      'Always distinguish **Semantic Externalism** (Putnam/Burge: *content* depends on environment/society) from **Extended Mind / Active Externalism** (Clark/Chalmers: the *physical vehicles* of cognition extend into notebooks and tools).',
    linkedConceptIds: [
      'semantic-externalism',
      'type-identity-vs-functionalism',
      'searle-intrinsic-derived-background',
    ],
    linkedSuiteIds: ['cognitive-science', 'philosophy-of-technology', 'philosophy-of-ai'],
    primarySource: 'Andy Clark & David J. Chalmers, "The Extended Mind" (Analysis, 1998)',
    recallAnchor:
      'Parity Principle + Otto’s notebook -> active externalism extends cognitive vehicles beyond skull and skin.',
  },

  // SUBFIELD 4: Mental Causation & Supervenience (6)
  {
    id: 'physical-causal-closure',
    name: 'Causal Closure of the Physical & Overdetermination',
    tier: 'Basic',
    subfield: SF.MENTAL_CAUSATION,
    definition:
      'The metaphysical principle (crucial to physicalism and Kim’s exclusion argument) stating that if any physical event has a cause at time t, it has a wholly sufficient physical cause at time t—rendering systematic non-physical mental causation either impossible or redundant overdetermination.',
    intuitiveAnalogy:
      'Two independent snipers fire bullets that shatter the exact same window at the exact same millisecond: that is *causal overdetermination*. Physicalists think it is deeply implausible that every time you raise your arm, two distinct causes—brain chemistry AND an irreducible mental property—simultaneously fire independently like twin snipers.',
    mechanism:
      'Causal closure does not deny that mental events happen; it closes off physical conservation gaps where an immaterial soul or irreducible force might inject non-physical pushes. Combined with the Exclusion Principle (no single effect routinely has two distinct sufficient causes), physical closure puts enormous pressure on dualism and non-reductive physicalism alike.',
    nuanceAndEdgeCases:
      'Note subtle formulations: "Weak closure" allows non-physical causes to overdetermine physical ones; "Strong closure" (completeness) states every physical event’s full physical chances/causes are fixed exclusively by prior physical events and physical laws. Papineau traces how conservation of energy and modern physiology empirically established closure by the late 19th/20th century.',
    argueAndTeachPlaybook:
      'Make sure students see why causal closure is stronger than "no miracles": even law-governed irreducible mental properties violate closure if they make a physical difference not already fully accounted for by physics.',
    linkedConceptIds: [
      'kim-causal-exclusion',
      'epiphenomenalism-huxley-jackson',
      'shoemaker-subset-powers',
    ],
    linkedSuiteIds: ['metaphysics', 'philosophy-of-science'],
    primarySource:
      'Jaegwon Kim, Mind in a Physical World (1998); David Papineau, Thinking about Consciousness (2002), Appendix',
    recallAnchor:
      'Every physical effect already has a sufficient physical cause—squeezing out distinct mental causes unless non-competing.',
  },
  {
    id: 'weak-strong-global-supervenience',
    name: 'Weak, Strong & Global Supervenience',
    tier: 'Advanced',
    subfield: SF.MENTAL_CAUSATION,
    definition:
      'Jaegwon Kim’s formal modal hierarchy separating intra-world covariance (weak), cross-world local covariance (strong), and whole-world indiscernibility (global supervenience) as increasingly nuanced ways of stating "no mental difference without a physical difference."',
    intuitiveAnalogy:
      'Weak supervenience checks only individuals living inside our actual world; Strong supervenience checks your physical twin in *any* possible world; Global supervenience checks *entire universes* so Twin Earth chemistry or linguistic communities can vary mental content even when your skull matches.',
    mechanism:
      '1. Weak: Necessarily, within any single world w, if x and y have the same P-properties, they share the same M-properties (too weak for physicalism: allows a physical duplicate world filled with zombies!). 2. Strong: Necessarily, for any x in w1 and y in w2, if x’s P in w1 matches y’s P in w2, M matches (captures physical necessitation locally, yet clashes with Putnam/Burge externalism). 3. Global: Any two worlds physically indiscernible overall are mentally indiscernible overall.',
    nuanceAndEdgeCases:
      'Crucially, even Global Supervenience comes in weak, intermediate, and strong variants depending on how cross-world physical isomorphisms preserve relations (Karen Bennett, Brian McLaughlin), and crucially: *supervenience by itself is symmetric with dualist emergentism or occasionalism!* It records correlation without explaining *why* P grounds or realizes M.',
    argueAndTeachPlaybook:
      'Draw a 3-box table on the board (Same World Only = Weak; Across Worlds Individual = Strong; Across Worlds Whole-Universe = Global) and test each against Zombies and Twin Earth!',
    linkedConceptIds: [
      'kim-causal-exclusion',
      'semantic-externalism',
      'burge-social-anti-individualism',
    ],
    linkedSuiteIds: ['metaphysics', 'logic'],
    primarySource:
      'Jaegwon Kim, "Concepts of Supervenience" (1984) & Supervenience and Mind (1993)',
    recallAnchor:
      'Weak = intra-world (allows zombie worlds); Strong = cross-world individual (fails Twin Earth); Global = whole-world covariance.',
  },
  {
    id: 'hempels-dilemma-physicalism',
    name: 'Hempel’s Dilemma for Defining Physicalism',
    tier: 'Expert',
    subfield: SF.MENTAL_CAUSATION,
    definition:
      'Carl Hempel’s foundational challenge asking what "physical" means in the thesis "everything is physical": tying physicalism to current physics renders it almost certainly false, while tying it to an unknown future physics makes it empty or trivial.',
    intuitiveAnalogy:
      'Saying "I bet the winning team will use whatever playbook exists in 2500 AD" makes your bet unfalsifiable today—because for all you know, the 2500 AD playbook might include irreducible mental fields!',
    mechanism:
      'Horn 1 (Current Physics): 21st-century physics lacks unified quantum gravity and dark-matter theory, so asserting everything supervenes solely on today’s standard model is empirically false. Horn 2 (Future Ideal Physics): If physics one day incorporates fundamental phenomenal laws (as panpsychists propose) to explain brains, "physicalism" ends up counting dualism/panpsychism as "physical"!',
    nuanceAndEdgeCases:
      'Leading responses include (1) **Via Negativa Physicalism** (Barbara Montero, David Papineau, Andrew Melnyk): define "physical" negatively as "fundamentally non-mental" entities/laws—so adding irreducible consciousness to physics still refutes physicalism; and (2) **Exemplar / Extrapolative Physicalism** (Melnyk, Janice Dowell): future physics will remain structurally similar to current inorganic non-mental physics.',
    argueAndTeachPlaybook:
      'In debates about materialism, ask both sides: "Wait—by *physicalism*, do you mean today’s textbooks or some future theory?" Introduce the *via negativa* ("no irreducible basic mentality") as the sharpest modern fix.',
    linkedConceptIds: [
      'physical-causal-closure',
      'russellian-neutral-monism',
      'property-dualism-emergentism',
    ],
    linkedSuiteIds: ['philosophy-of-science', 'metaphysics'],
    primarySource:
      'Carl Hempel (1969); Tim Crane & D.H. Mellor (1990); Barbara Montero (1999); David Papineau (2002)',
    recallAnchor:
      'Current physics = likely false; Future physics = potentially empty -> escape via "via negativa" (non-mental ultimates).',
  },
  {
    id: 'shoemaker-subset-powers',
    name: 'Shoemaker’s Subset View of Causal Powers',
    tier: 'Expert',
    subfield: SF.MENTAL_CAUSATION,
    definition:
      'Sydney Shoemaker’s non-reductive physicalist rescue from Kim’s Exclusion Argument: a mental property M is realized by physical property P precisely when M’s causal powers are a *proper subset* of P’s causal powers—meaning M and P no more compete causally than a triangle competes with an equilateral triangle.',
    intuitiveAnalogy:
      'Suppose a color-coded pigeon is trained to peck exclusively at *crimson* patches vs. *red* patches. If a patch is crimson, being red and being crimson do not compete like two billiard balls pushing the pigeon’s eye; red’s causal profile is literally a proper subset of crimson’s.',
    mechanism:
      'Because every realizer P (say, human C-fiber activation) brings along extra neural quirks irrelevant to pain’s generic functional profile (e.g., triggering human MRI signatures), the realized mental property M (pain) retains only the shared subset of powers across all realizers. Since M’s powers are *part of* P’s powers rather than an independent extra force, M causes wincing *without* overdetermination.',
    nuanceAndEdgeCases:
      'Jaegwon Kim sharply objects: if M’s causal powers are merely a proper subset of P’s microphysical powers, then whenever P occurs, all causal work is still wholly executed by P’s microphysical powers—so M only gets "causation by courtesy" unless properties are genuine wholes above micro-bases. Shoemaker replies that micro-reductionism wrongly denies macro-properties real conditional powers.',
    argueAndTeachPlaybook:
      'Contrast "Two Independent Billiard Balls" (overdetermination) with "Part-Whole / Determinable-Determinate Inclusion" (subset view): crimson doesn’t steal causal credit from red; it instantiates red!',
    linkedConceptIds: [
      'kim-causal-exclusion',
      'yablo-proportionality-interventionism',
      'block-causal-drainage',
    ],
    linkedSuiteIds: ['metaphysics'],
    primarySource: 'Sydney Shoemaker, Physical Realization (2007), Ch. 2',
    recallAnchor:
      'Realized M’s powers ⊂ Realizer P’s powers -> non-competing inclusion rather than rival overdetermination.',
  },
  {
    id: 'yablo-proportionality-interventionism',
    name: 'Yablo’s Proportionality & Interventionist Mental Causation',
    tier: 'Expert',
    subfield: SF.MENTAL_CAUSATION,
    definition:
      'Stephen Yablo’s proportionality criterion—later formalized by Christian List & Peter Menzies via James Woodward’s interventionism—arguing that macroscopic mental properties (not microscopic physical details) are often the *only* proportionate difference-making causes of behavioral effects.',
    intuitiveAnalogy:
      'In Yablo’s classic example, pigeon Sophie is conditioned to peck at any *red* triangle, and pecks when shown a *scarlet* triangle. What caused Sophie to peck? "Red" is *proportionate*: had the patch been burgundy instead of scarlet (still red), Sophie still would have pecked; "scarlet" includes extraneous specificity.',
    mechanism:
      'Causation requires proportionality (neither too specific nor too broad: sufficient AND roughly necessary / difference-making across counterfactual interventions). In Woodward’s interventionist framework, intervening on a mental state (e.g., pain-realizing level) systematically alters wincing across multiple neural realizations, whereas intervening on one arbitrary micro-realizer to swap it for another pain-realizer leaves wincing unchanged—showing mental states can actually beat micro-bases as difference-makers!',
    nuanceAndEdgeCases:
      'Kim counters that "proportionality" tracks *causal explanation* (what humans find informative to cite), whereas genuine *causal production* ("biff" / physical energy transfer) stays strictly at the fundamental physical level. Interventionists respond that physical science itself uses difference-making rather than naive metaphysical "oomph."',
    argueAndTeachPlaybook:
      'Use Yablo’s Scarlet/Red pigeon case: it takes 20 seconds to explain and flips Kim’s Exclusion Argument on its head—showing the higher-level property ("red" / "pain") isn’t redundant; the *lower-level* detail is overly specific!',
    linkedConceptIds: [
      'kim-causal-exclusion',
      'shoemaker-subset-powers',
      'davidson-anomalous-monism',
    ],
    linkedSuiteIds: ['philosophy-of-science', 'metaphysics'],
    primarySource:
      'Stephen Yablo, "Mental Causation" (1992); Christian List & Peter Menzies, "Nonreductive Physicalism and the Limits of the Exclusion Principle" (2009)',
    recallAnchor:
      'Proportional causes match their effects without excess specificity: Sophie pecked because it was RED, not specifically SCARLET.',
  },
  {
    id: 'block-causal-drainage',
    name: 'Block’s Causal Drainage Objection',
    tier: 'Expert',
    subfield: SF.MENTAL_CAUSATION,
    definition:
      'Ned Block’s reductio against Jaegwon Kim’s Exclusion Argument warning that if mental properties get causally excluded by their lower-level neural realizers, then neural properties must likewise get excluded by molecular, atomic, and quantum levels—draining all causal power into a bottomless physics abyss.',
    intuitiveAnalogy:
      'If the general manager loses all credit for a company’s profit because the regional directors did the work, and regional directors lose credit to store managers, and store managers lose credit to cashiers—if physics has no rock-bottom elementary level (infinite descent), *nothing* in the universe causes anything!',
    mechanism:
      'Kim’s Exclusion Principle applies indiscriminately across any two supervening levels (Level N+1 supervenes on Level N). Therefore it threatens biology, chemistry, geology, and neuroscience just as severely as psychology—either proving we should not accept naive exclusion, or leaving Kim committed to radical micro-physical fundamentalism that vanishes if physics lacks a bottom layer.',
    nuanceAndEdgeCases:
      'Kim (2003, 2005) bites half the bullet via his "supervenient causation" / reductive move: macro-levels are NOT wiped out if they are *functionalized* (second-order functional properties whose causal efficacy simply *is* the efficacy of their micro-realizers), reserving genuine exclusion strictly for *non-functionalizable qualia*—or assuming physics bottoms out in fundamental particles/fields.',
    argueAndTeachPlaybook:
      'Ask students: "If Kim’s argument knocks out *mental* causation, why doesn’t it also knock out *chemical* and *biological* causation (heart pumping blood)?" That question immediately puts Kim on the defensive via Causal Drainage.',
    linkedConceptIds: [
      'kim-causal-exclusion',
      'shoemaker-subset-powers',
      'physical-causal-closure',
    ],
    linkedSuiteIds: ['metaphysics', 'philosophy-of-science'],
    primarySource:
      'Ned Block, "Do Causal Powers Drain Away?" (Philosophy and Phenomenological Research, 2003); Jaegwon Kim (2005)',
    recallAnchor:
      'If exclusion kills mental causation, it drains biology and chemistry down toward a potentially bottomless microphysics.',
  },

  // SUBFIELD 5: Intentionality & Naturalized Semantics (6)
  {
    id: 'chisholm-intentional-idioms',
    name: 'Chisholm’s Three Linguistic Criteria of Intentionality',
    tier: 'Intermediate',
    subfield: SF.INTENTIONALITY,
    definition:
      'Roderick Chisholm’s analytic reconstruction of Brentano’s Thesis identifying three precise logical features distinguishing psychological sentences ("believes," "seeks," "fears") from purely physical descriptive statements.',
    intuitiveAnalogy:
      'Ordinary physical verbs act like steel pipes connecting real existing things ("Alice kicked the soccer ball": the ball must exist, and swapping "the sphere" keeps it true). Intentional verbs act like enchanted frames ("Alice is looking for the Fountain of Youth"): it might not exist, might be false even if the truth-value of its clause changes, and swaps fail.',
    mechanism:
      'Chisholm’s three criteria are: (1) **Existence-independence** (from "Diogenes looked for an honest man" we cannot infer an honest man exists); (2) **Truth-value indifference** (embedded propositional clauses in "S believes that p" can be either true or false without dictating the truth of the belief attribution); (3) **Referential opacity** (substituting co-referential terms like "Cicero" for "Tully" can flip truth-value).',
    nuanceAndEdgeCases:
      'Philosophers quickly noted that *modal* physical contexts ("Necessarily 9 > 7" vs. "Necessarily the number of planets > 7") also exhibit referential opacity without being mental! Thus Chisholm’s linguistic marks are strong *diagnostic clues* of intentionality rather than an airtight sufficient condition separating mind from modal logic.',
    argueAndTeachPlaybook:
      'Teach Chisholm’s 3-question checklist whenever testing if a sentence reports a psychological intentional attitude: (a) Must the object exist? (b) Does embedded truth settle outer truth? (c) Can you freely substitute synonyms?',
    linkedConceptIds: [
      'brentano-intentionality',
      'anscombe-direction-of-fit',
      'fodor-disjunction-asymmetric-dependence',
    ],
    linkedSuiteIds: ['logic', 'recent-philosophy'],
    primarySource: 'Roderick Chisholm, Perceiving: A Philosophical Study (1957), Ch. 11',
    recallAnchor:
      'Chisholm’s 3 marks: non-existence tolerance, embedded truth-indifference, and failure of co-referential substitution.',
  },
  {
    id: 'anscombe-direction-of-fit',
    name: 'Anscombe’s Direction of Fit (Cognitive vs. Conative)',
    tier: 'Basic',
    subfield: SF.INTENTIONALITY,
    definition:
      'G.E.M. Anscombe’s foundational distinction separating intentional states whose normative standard requires matching an independent world (mind-to-world: belief, perception) from states whose standard requires reshaping the world to match the state (world-to-mind: desire, intention).',
    intuitiveAnalogy:
      'A shopper walks through a supermarket with a grocery list, followed by a detective writing down everything the shopper puts into the cart. Both produce identical lists ("butter, eggs, flour"), yet if the cart holds margarine instead of butter, the *detective* corrects his list (wrong belief), whereas the *shopper* corrects his cart (unfulfilled intention).',
    mechanism:
      'Two propositional attitudes can share the exact same propositional content ("that butter is in the cart") while differing radically in psychological mode and rational role because their *direction of fit* points in opposite normative directions—a point Searle formalized into his taxonomy of Intentional states and speech acts.',
    nuanceAndEdgeCases:
      'Philosophers debate whether single hybrid states ("besires"—e.g., moral judgments or emotions like pride/fear, or perceiving an obstacle as dangerous) can simultaneously possess *both* mind-to-world and world-to-mind directions of fit, challenging Humean sharp splits between inert belief and motivating desire.',
    argueAndTeachPlaybook:
      'Use Anscombe’s shopper-and-detective story every time: ask students "Who made a mistake if the list says butter and the cart has margarine?" Instantly clarifies belief vs. desire.',
    linkedConceptIds: [
      'brentano-intentionality',
      'searle-intrinsic-derived-background',
      'chisholm-intentional-idioms',
    ],
    linkedSuiteIds: ['ethics', 'recent-philosophy'],
    primarySource: 'G.E.M. Anscombe, Intention (1957), §32; John Searle, Intentionality (1983), Ch. 1',
    recallAnchor:
      'Belief = mind-to-world (detective fixes list); Desire/Intention = world-to-mind (shopper fixes cart).',
  },
  {
    id: 'searle-intrinsic-derived-background',
    name: 'Searle’s Intrinsic vs. Derived Intentionality & The Background',
    tier: 'Intermediate',
    subfield: SF.INTENTIONALITY,
    definition:
      'John Searle’s sharp contrast between *intrinsic (original) intentionality* possessed biologically by conscious minds, *derived intentionality* conferred conventionally upon marks, books, or computer symbols by interpreters, and *as-if* metaphorical attribution—all resting on pre-intentional Background capacities.',
    intuitiveAnalogy:
      'When you think about lunch in Paris, your thought is *about* Paris all on its own (intrinsic intentionality). The ink marks "Paris" on a postcard mean Paris only because minds like yours interpret French/English conventions (derived intentionality). Saying "My lawn is thirsty" is merely *as-if* intentionality.',
    mechanism:
      'This distinction powers Searle’s Chinese Room: formal computer programs manipulate purely syntactic tokens whose apparent "meaning" is observer-relative (derived), whereas biological brains produce intrinsic causal intentionality. Meanwhile, intentional states do not interpret themselves via infinite meta-rules—they bottom out in the non-representational Background.',
    nuanceAndEdgeCases:
      'Daniel Dennett fiercely attacks the intrinsic/derived split: in his view, human brain intentionality is ITSELF "derived" from blind evolutionary design (Mother Nature’s engineering, like Millikan’s bio-selection)—so there is no mystical gulf between evolved minds and designed artifacts, only different design hierarchies.',
    argueAndTeachPlaybook:
      'Put three items on the board: (1) My hunger thought (Intrinsic); (2) A "STOP" sign (Derived); (3) A thermostat "wanting" 70°F (As-if/Derived). Then reveal Dennett’s counter-move: "What if Mother Nature is the designer making all our intentionality derived?"',
    linkedConceptIds: [
      'brentano-intentionality',
      'anscombe-direction-of-fit',
      'phenomenal-intentionality-program',
    ],
    linkedSuiteIds: ['philosophy-of-ai', 'consciousness-studies'],
    primarySource:
      'John R. Searle, Intentionality (1983), Ch. 1 & 5; "Minds, Brains, and Programs" (1980)',
    recallAnchor:
      'Intrinsic mind aboutness vs. Derived ink/code conventions vs. As-if metaphors—all grounded in non-representational Background.',
  },
  {
    id: 'dretske-structuring-triggering-causes',
    name: 'Dretske’s Informational Semantics & Structuring Causes',
    tier: 'Advanced',
    subfield: SF.INTENTIONALITY,
    definition:
      'Fred Dretske’s naturalistic program grounding mental representation in objective information-carrying (nomic indication) plus learning/selection, distinguishing *triggering causes* (what fires a neural state right now) from *structuring causes* (what wired that neural state’s semantic content into the control loop).',
    intuitiveAnalogy:
      'Flipping a wall switch is the *triggering cause* of the ceiling light turning on; the electrician’s wiring months earlier is the *structuring cause* explaining why flipping *that* switch lights *this* bulb rather than ringing the doorbell.',
    mechanism:
      'Pure nomic covariation ("smoke indicates fire") cannot represent *falsely* (if there’s no fire, it’s not smoke-indication). To allow misrepresentation and solve Kim’s content-causation problem ("how does meaning move muscles?"), Dretske appeals to associative/evolutionary learning: when an indicator R is *recruited* during learning to drive motor output M because R indicated F, R’s *having content F* is the structuring cause explaining why the brain now moves M whenever R fires—even on false alarms.',
    nuanceAndEdgeCases:
      'Note the shift between Dretske (1981, *Knowledge and the Flow of Information*, using pure channel-condition information during a learning period) and Dretske (1988, *Explaining Behavior*, adding teleological recruitment functions). Critics like Fodor argue Dretske’s "learning period" fails to fix determinate content without circularly presupposing error already exists during learning.',
    argueAndTeachPlaybook:
      'Use Dretske’s triggering-vs-structuring distinction to answer "If wide meaning isn’t inside neurons, how can meaning explain behavior?" Meaning explains *why the circuit was wired that way* (structuring), not the present micro-spark (triggering)!',
    linkedConceptIds: [
      'fodor-disjunction-asymmetric-dependence',
      'narrow-vs-wide-content',
      'kim-causal-exclusion',
    ],
    linkedSuiteIds: ['cognitive-science', 'epistemology'],
    primarySource:
      'Fred Dretske, Knowledge and the Flow of Information (1981) & Explaining Behavior (1988), Ch. 2–4',
    recallAnchor:
      'Triggering cause = present spark; Structuring cause = historical recruitment explaining why an internal indicator controls action.',
  },
  {
    id: 'fodor-disjunction-asymmetric-dependence',
    name: 'Fodor’s Disjunction Problem & Asymmetric Dependence',
    tier: 'Advanced',
    subfield: SF.INTENTIONALITY,
    definition:
      'Jerry Fodor’s synchronic causal-nomic theory of mental content seeking to naturalize Mentalese meaning without evolutionary teleology by requiring false-tokening causes (cows on dark nights) to depend asymmetrically on true-tokening causes (horses).',
    intuitiveAnalogy:
      'Counterfeit $20 bills only exist and circulate because real $20 bills already have authority; if real $20 bills vanished, counterfeit ones would lose their disguise. Similarly, cows trigger my "HORSE" symbol only because horses do, not vice versa.',
    mechanism:
      'Under pure causal covariation, if both horses and dark-night cows cause "HORSE" tokens, the symbol carries information about the disjunction (HORSE ∨ DARK-NIGHT-COW). Fodor breaks the symmetry: "HORSE" means *horse* (and errs on cows) iff (1) horses nomically cause "HORSE," and (2) the nomic law linking cows to "HORSE" depends asymmetrically on the horse-to-"HORSE" law (breaking the horse link destroys the cow link, while breaking the cow link leaves the horse link intact).',
    nuanceAndEdgeCases:
      'Critics (Robert Cummins, Paul Boghossian, Karen Neander) press tough counterexamples: what about evolutionary "mimicry" or chronically misperceived lookalikes (e.g., an organism living where poisonous non-nutritious flies look identical to nutritious ones)? In Fodor’s synchronic counterfactual worlds, breaking the lookalike link might *not* break the mimic link cleanly—pushing many naturalists back toward Millikan’s historical teleosemantics.',
    argueAndTeachPlaybook:
      'Draw two arrows on the board: `Horse -> "HORSE"` and `Cow (at dusk) -> "HORSE"`. Then draw a vertical dependency arrow between the *arrows*: erase the Horse-arrow, and the Cow-arrow vanishes; erase the Cow-arrow, and the Horse-arrow survives.',
    linkedConceptIds: [
      'fodor-lot',
      'dretske-structuring-triggering-causes',
      'brentano-intentionality',
    ],
    linkedSuiteIds: ['cognitive-science', 'philosophy-of-science'],
    primarySource:
      'Jerry Fodor, Psychosemantics (1987), Ch. 4 & A Theory of Content (1990), Ch. 4',
    recallAnchor:
      'Error = parasitic counterfactual dependence: cow-caused "HORSE" depends on horse-caused "HORSE," not vice versa.',
  },
  {
    id: 'phenomenal-intentionality-program',
    name: 'The Phenomenal Intentionality Program (PIP)',
    tier: 'Expert',
    subfield: SF.INTENTIONALITY,
    definition:
      'A contemporary counter-revolution (Horgan & Tienson, Loar, Kriegel, Pitt) reversing reductive externalism by arguing that basic, intrinsic intentionality ("aboutness") originates in—and is constituted by—phenomenal consciousness ("what it is like" to think and perceive), rather than external causal tracking or computational syntax.',
    intuitiveAnalogy:
      'Traditional physicalism splits mind into two separate puzzles: "How does meat track objects (intentionality)?" and "How does meat feel red (qualia)?" Phenomenal Intentionality says they are one intertwined root: your visual experience *presents* a red cube to you precisely *because* of its conscious phenomenological character—even if you are a Brain-in-a-Vat!',
    mechanism:
      'Standard externalist/tracking accounts make an envatted brain or Cartesian deceiver-world duplicate lack determinate reference or match Searle’s mindless syntax. PIP posits "narrow phenomenal intentionality" shared between you and your envatted twin (grounded in conscious experience, including *cognitive phenomenology*—what it is like to understand a thought), while derived/externalist reference attaches relationally on top.',
    nuanceAndEdgeCases:
      'Notice the sharp disagreement *within* PIP vs. Representationalism (Tye/Dretske): Tye reduces *phenomenal qualia* to externalist *causal intentionality* ("Intentionalism/Representationalism"); PIP flips the arrow 180 degrees, grounding *original intentionality* in *phenomenal character*! Critics object that unconscious beliefs and non-phenomenal subpersonal states still seem genuinely intentional.',
    argueAndTeachPlaybook:
      'Show the 180-degree arrow reversal cleanly: **Tye/Dretske** = `Tracking/Intentionality -> Consciousness`; **Horgan/Tienson/Kriegel** = `Phenomenal Consciousness -> Original Intentionality`.',
    linkedConceptIds: [
      'brentano-intentionality',
      'searle-intrinsic-derived-background',
      'narrow-vs-wide-content',
    ],
    linkedSuiteIds: ['consciousness-studies', 'phenomenology'],
    primarySource:
      'Terence Horgan & John Tienson, "The Intentionality of Phenomenology and the Phenomenology of Intentionality" (2002); Uriah Kriegel (ed., 2013)',
    recallAnchor:
      'Flips Tye’s arrow: original aboutness springs from phenomenal consciousness, not blind causal tracking.',
  },

  // SUBFIELD 6: Content Externalism & Self-Knowledge (5)
  {
    id: 'burge-social-anti-individualism',
    name: 'Burge’s Social Anti-Individualism & Perceptual Externalism',
    tier: 'Intermediate',
    subfield: SF.EXTERNALISM,
    definition:
      'Tyler Burge’s thesis that the contents of an individual’s beliefs, concepts, and even perceptual states depend constitutively on the linguistic norms of their social community ("arthritis," "sofa") and the objective physical environment with which their sensory system evolved.',
    intuitiveAnalogy:
      'A patient believes "I have arthritis in my thigh," not knowing doctors define arthritis strictly as joint inflammation. Put his exact molecular twin in a counterfactual community where doctors *do* define "arthritis" to cover rheumatoid ailments in thighs. Both twins have identical brains and histories inside their skin, yet our patient holds a *false* belief about *arthritis* while his twin holds a *true* belief about *tharthritis*!',
    mechanism:
      'Unlike Putnam’s natural-kind Twin Earth (which depends on underlying microchemistry H2O vs. XYZ), Burge proves externalism operates even for *non-natural-kind* concepts ("sofa," "contract") and *incomplete understanding* via epistemic deference to community experts—and later extended anti-individualism to vision (*Origins of Objectivity*, 2010), arguing perceptual constants individuate distal environmental kinds.',
    nuanceAndEdgeCases:
      'Critics object that the patient simply has a linguistic error (misusing the English word "arthritis" while really thinking a true private thought about a thigh-ache). Burge anticipates this explicitly: the patient wants to express his community’s concept, uses medical words deferentially, and we routinely evaluate him as *mistaken about arthritis*, not merely misspelling a private term.',
    argueAndTeachPlaybook:
      'Highlight the crucial contrast with Putnam: Putnam needs exotic chemistry (H2O vs. XYZ); Burge leaves Earth’s chemistry untouched and changes *only the medical dictionary* of the surrounding society!',
    linkedConceptIds: [
      'semantic-externalism',
      'narrow-vs-wide-content',
      'mckinsey-boghossian-self-knowledge-puzzle',
    ],
    linkedSuiteIds: ['social-philosophy', 'epistemology'],
    primarySource:
      'Tyler Burge, "Individualism and the Mental" (1979) & Origins of Objectivity (2010)',
    recallAnchor:
      'Same brain + changed community medical usage = different belief content ("arthritis" vs. "tharthritis").',
  },
  {
    id: 'narrow-vs-wide-content',
    name: 'Narrow Content, Methodological Solipsism & Two-Factor Theories',
    tier: 'Advanced',
    subfield: SF.EXTERNALISM,
    definition:
      'Attempts by internalist-sympathetic theorists (Fodor, Block, Loar) to preserve a skull-internal level of psychological explanation ("narrow content" shared by Earth and Twin-Earth duplicates) alongside environment-dependent truth-conditions ("wide content").',
    intuitiveAnalogy:
      'Think of the word "I": when Alice says "I am hungry" and Bob says "I am hungry," both sentences share the same internal *character* (indexical rule: "the speaker"), even though they have different *wide* truth-conditions (Alice vs. Bob). Fodor modeled narrow content as a mathematical function from environmental context to wide truth-conditions.',
    mechanism:
      'In "Methodological Solipsism" (1980), Fodor argued computational psychology can only causally manipulate internal syntactic shapes (shared by Earth and Twin-Earth twins). In *Psychosemantics* (1987), he defined narrow content as a mapping (`context -> wide content`) that evaluates Twin Earth Oscar’s thought to XYZ-twater when plugged into Twin Earth and H2O-water on Earth. Two-Factor theorists (Block, Loar) pair narrow conceptual role inside the head with wide external reference.',
    nuanceAndEdgeCases:
      'Notice that Fodor himself later *abandoned* narrow content in *The Elm and the Expert* (1994), concluding that wide externalist laws suffice in psychology because Twin Earth situations don’t arise locally! Meanwhile, externalists (Burge, Dretske) press that intentional behavior ("Oscar reached for *water*") is itself already individuated widely.',
    argueAndTeachPlaybook:
      'Use Kaplan’s "I" indexical analogy to explain Fodor’s narrow-content function cleanly, then drop the bombshell that Fodor eventually repudiated narrow content in 1994!',
    linkedConceptIds: [
      'semantic-externalism',
      'fodor-lot',
      'burge-social-anti-individualism',
    ],
    linkedSuiteIds: ['cognitive-science', 'recent-philosophy'],
    primarySource:
      'Jerry Fodor, "Methodological Solipsism" (1980), Psychosemantics (1987), & The Elm and the Expert (1994)',
    recallAnchor:
      'Narrow content = shared function (context -> wide truth-conditions) rescuing local brain causation from Twin Earth.',
  },
  {
    id: 'mckinsey-boghossian-self-knowledge-puzzle',
    name: 'McKinsey’s Recipe & Boghossian’s Slow-Switching Puzzle',
    tier: 'Expert',
    subfield: SF.EXTERNALISM,
    definition:
      'Two famous epistemic paradoxes arguing that Semantic Externalism is incompatible with Privileged Access (knowing the contents of our own thoughts purely from the armchair without empirical investigation of the external world).',
    intuitiveAnalogy:
      'McKinsey’s Recipe goes: (1) I know purely from my armchair that I am thinking "water is wet." (2) By philosophical reflection, I know thinking "water" requires having interacted with H2O (externalism). (3) Therefore, purely from my armchair without doing chemistry, I can deduce "H2O exists in my environment!"—which looks absurd!',
    mechanism:
      'Michael McKinsey (1991) constructs a closure-based reductio claiming armchair self-knowledge + armchair externalism entails armchair empirical knowledge of the external environment. Separately, Paul Boghossian (1989) uses "Slow Switching": if Oscar is secretly teleported between Earth and Twin Earth for years until his concepts shift from water to twater, he cannot tell *from inside* whether he is thinking *water* or *twater* right now.',
    nuanceAndEdgeCases:
      'Externalists deploy sharp replies: against McKinsey, Crispin Wright and Martin Davies question "transmission of warrant" across the deduction, while Sarah Sawyer and others examine whether wide-content dependence requires *actual* H2O versus merely *some* external physical/social world or expert concept-users (note Burge’s view allows thinking about water via experts without personally touching H2O!). Against Boghossian, Burge argues self-knowledge doesn’t require *discriminating* current thoughts from counterfactual Twin-Earth switches—it suffices that second-order thought inherits the exact same content as the first-order thought it embeds.',
    argueAndTeachPlaybook:
      'Present McKinsey’s 3-line derivation as a live logical puzzle on the board and ask the class which premise they reject: (1) Armchair self-knowledge, (2) Armchair externalism, or (3) Epistemic closure/transmission!',
    linkedConceptIds: [
      'burge-davidson-first-person-authority',
      'semantic-externalism',
      'burge-social-anti-individualism',
    ],
    linkedSuiteIds: ['epistemology', 'logic'],
    primarySource:
      'Michael McKinsey, "Anti-Individualism and Privileged Access" (Analysis, 1991); Paul Boghossian, "Content and Self-Knowledge" (1989)',
    recallAnchor:
      'Armchair self-knowledge + Armchair externalism -> absurd armchair proof of H2O? (McKinsey) + Slow-switching blindness (Boghossian).',
  },
  {
    id: 'burge-davidson-first-person-authority',
    name: 'First-Person Authority Without Inner Observation (Burge & Davidson)',
    tier: 'Advanced',
    subfield: SF.EXTERNALISM,
    definition:
      'Accounts by Tyler Burge and Donald Davidson explaining why speakers possess distinctive, non-observational authority over what they currently think—even when externalism determines thought contents.',
    intuitiveAnalogy:
      'When you write "I hereby judge that water is wet," the mental act of forming that reflective judgment literally *carries along* and uses the very same concept "water" embedded inside it—like a nested Russian doll where the outer shell inherits the exact environment-grounded wood of the inner doll.',
    mechanism:
      'Burge ("Individualism and Self-Knowledge", 1988) argues basic self-knowledge ("I am thinking that *water is wet*") is *self-verifying* because the second-order judgment shares and repeats the first-order content token under the exact same external environmental/social context—no inner telescope or H2O lab test is needed. Davidson ("First Person Authority", 1984) roots the asymmetry between self and other in radical interpretation: a speaker cannot systematically hold false beliefs about what their own words mean without undermining interpretability altogether.',
    nuanceAndEdgeCases:
      'Note carefully: Burge’s self-verifying authority applies strictly to *cogito-like* occurrent second-order thoughts ("I am thinking that p"), NOT to standing unconscious beliefs or knowing *what underlying physical chemistry* "water" refers to (which still requires empirical science!). Critics still press Boghossian’s Slow-Switching worry on *comparative* memory ("Am I thinking the *same* concept today as I did ten years ago before teleportation?").',
    argueAndTeachPlaybook:
      'Clarify why Burge rejects the "Inner Eye / Perceptual Scan" model of introspection: inner eyes have to distinguish objects from lookalikes, whereas cogito-thoughts *include* their object directly.',
    linkedConceptIds: [
      'mckinsey-boghossian-self-knowledge-puzzle',
      'burge-social-anti-individualism',
      'davidson-swampman-triangulation',
    ],
    linkedSuiteIds: ['epistemology', 'consciousness-studies'],
    primarySource:
      'Tyler Burge, "Individualism and Self-Knowledge" (1988); Donald Davidson, "First Person Authority" (1984)',
    recallAnchor:
      'Second-order "I judge that p" automatically inherits p’s externally fixed content—giving non-observational self-authority.',
  },
  {
    id: 'davidson-swampman-triangulation',
    name: 'Davidson’s Swampman & Epistemic Triangulation',
    tier: 'Advanced',
    subfield: SF.EXTERNALISM,
    definition:
      'Donald Davidson’s Swampman thought experiment illustrating his historical-causal externalism—and his later "triangulation" thesis arguing that determinate thought content requires two communicating creatures jointly responding to a shared external world.',
    intuitiveAnalogy:
      'Lightning strikes a dead tree in a swamp at the exact instant Donald Davidson walks nearby; by wild quantum coincidence, the molecules in the swamp reassemble into an atom-for-atom physical duplicate ("Swampman") of Davidson, while the real Davidson vaporizes. Swampman walks into Davidson’s office and recognizes Davidson’s friends—yet Davidson insists Swampman initially *has no thoughts or meanings at all* because he has zero causal history with the objects or speakers!',
    mechanism:
      'Swampman separates **synchronic physics** from **causal-historical individuation**: both Davidson and Millikan’s teleosemantics deny genuine intentionality to instantaneous Swampman (Millikan because Swampman lacks evolutionary Proper Functions), whereas internalists and Phenomenal Intentionality theorists treat Swampman as an obvious reductio proving current brain/phenomenal states suffice for thought. Later, Davidson’s *Triangulation* claims one isolated creature alone cannot fix which distal cause (retina vs. table) its response means without a second creature intersecting on the same object.',
    nuanceAndEdgeCases:
      'Be accurate about Davidson’s own nuanced concession: in later replies (e.g., to Burge/Fodor), Davidson reaffirmed that without past causal interaction Swampman could not mean "Davidson’s friends" or "water" initially, though *once* Swampman starts interacting causally with the world and speakers, Swampman rapidly acquires thoughts.',
    argueAndTeachPlaybook:
      'Put Swampman side-by-side with Zombies: Zombies test *physical duplicate minus qualia*; Swampman tests *physical duplicate minus evolutionary/causal history*!',
    linkedConceptIds: [
      'burge-davidson-first-person-authority',
      'davidson-anomalous-monism',
      'phenomenal-intentionality-program',
    ],
    linkedSuiteIds: ['recent-philosophy', 'epistemology'],
    primarySource:
      'Donald Davidson, "Knowing One’s Own Mind" (1987) & "The Second Person" (1992)',
    recallAnchor:
      'Lightning-formed molecular twin lacks causal history & triangulation—testing historical externalism vs. synchronic functionalism.',
  },

  // SUBFIELD 7: Personal Identity, Agency & Other Minds (5)
  {
    id: 'locke-psychological-memory-criterion',
    name: 'Locke’s Consciousness Criterion, Butler & Reid’s Objections',
    tier: 'Basic',
    subfield: SF.PERSONAL_IDENTITY,
    definition:
      'John Locke’s groundbreaking distinction between *substance* (soul/matter), *man* (biological human animal), and *person* (forensic moral agent whose identity extends precisely as far back as conscious memory), paired with Joseph Butler’s circularity charge and Thomas Reid’s Brave Officer transitivity paradox.',
    intuitiveAnalogy:
      'In Reid’s Brave Officer case: an old general remembers capturing the enemy standard as a young officer; the young officer remembered being flogged at school for robbing an orchard; yet the old general has completely forgotten the childhood flogging. Under pure direct memory, General = Officer and Officer = Boy, yet General ≠ Boy—violating logical transitivity of identity!',
    mechanism:
      'Locke separates biological animal identity (continuity of organized life) from personal identity (continuity of reflexive consciousness—demonstrated by the Prince-and-Cobbler soul/consciousness switch). Joseph Butler (1736) objects that consciousness of past actions *presupposes* personal identity rather than constituting it (memory is a true memory only if *I* really did it—otherwise it’s delusion). Reid breaks direct-memory views via transitivity failure.',
    nuanceAndEdgeCases:
      'Contemporary Neo-Lockeans (Sydney Shoemaker, Derek Parfit) solve Reid via *overlapping chains* of psychological continuity (not direct memory!) and solve Butler’s circularity by introducing *quasi-memory (q-memory)*: an apparent memory causally connected to a past experience in the right way, defined without presupposing it happened to *the same* person.',
    argueAndTeachPlaybook:
      'Teach the Prince-and-Cobbler thought experiment, then immediately hit students with the 3-step Brave Officer timeline (Boy -> Officer -> General) to demonstrate why direct-memory identity collapses into overlapping-continuity theories.',
    linkedConceptIds: [
      'parfit-relation-r-fission',
      'olson-animalism-vs-williams',
      'lowe-noncartesian-substance-dualism',
    ],
    linkedSuiteIds: ['western-philosophy', 'metaphysics'],
    primarySource:
      'John Locke, Essay (2nd ed. 1694), II.27; Joseph Butler (1736); Thomas Reid (1785), Essay III.6',
    recallAnchor:
      'Locke splits person from animal via consciousness; Butler spots memory circularity; Reid’s Brave Officer breaks direct-memory transitivity.',
  },
  {
    id: 'parfit-relation-r-fission',
    name: 'Parfit’s Reductionism, Relation R & Fission Cases',
    tier: 'Intermediate',
    subfield: SF.PERSONAL_IDENTITY,
    definition:
      'Derek Parfit’s thesis that personal identity is NOT a "deep further fact" (like an indivisible Cartesian ego), but reduces to physical/psychological continuities—and in branching brain-hemisphere fission, numerical identity breaks down even when everything that truly matters in survival ("Relation R") is preserved.',
    intuitiveAnalogy:
      'Suppose your brain’s left and right hemispheres are each transplanted into two brainless bodies, creating Lefty and Righty, both remembering your life and sharing your values. You cannot be numerically identical to *both* (Lefty ≠ Righty), nor arbitrarily just one—yet facing a double transplantation looks *no worse than ordinary survival*!',
    mechanism:
      'Identity is logically one-to-one, all-or-nothing, and transitive; psychological connectedness and continuity ("Relation R" with any reliable cause) can hold to degrees and branch one-to-many. Parfit concludes (1) personal identity itself is "not what matters" in survival, and (2) Teletransportation (scanning and beaming your blueprint to Mars while destroying Earth’s body) preserves Relation R just as well as ordinary biological survival.',
    nuanceAndEdgeCases:
      'Parfit explicitly links his Psychological Reductionism to the Buddha’s *anatta* (non-self) critique in *Reasons and Persons* (Appendix J) and draws bold ethical conclusions: weakening personal-identity metaphysics softens egoistic self-interest and supports cross-personal impartiality.',
    argueAndTeachPlaybook:
      'Ask the class: "If destroying *one* brain hemisphere in a stroke is survival, why would saving *both* hemispheres in two bodies (fission) count as death?" That single question delivers Parfit’s revolutionary insight.',
    linkedConceptIds: [
      'locke-psychological-memory-criterion',
      'olson-animalism-vs-williams',
      'frankfurt-hierarchical-volitions-cases',
    ],
    linkedSuiteIds: ['recent-philosophy', 'indian-philosophy', 'ethics'],
    primarySource: 'Derek Parfit, Reasons and Persons (1984), Part III (Ch. 10–13)',
    recallAnchor:
      'Double survival ≠ death: fission breaks numerical identity while preserving Relation R—proving identity isn’t what matters.',
  },
  {
    id: 'olson-animalism-vs-williams',
    name: 'Bernard Williams’s Asymmetry & Olson’s Animalism',
    tier: 'Advanced',
    subfield: SF.PERSONAL_IDENTITY,
    definition:
      'Two powerful challenges to Neo-Lockean psychological continuity: Bernard Williams’s famous perspective-flipping body-exchange vs. torture thought experiment, and Eric Olson’s Animalism asserting that we are essentially biological animals, not psychologies.',
    intuitiveAnalogy:
      'Williams tells Version 1: "We will swap memories between you (Body A) and Person B, then torture Body B and give Body A $100,000"—you pick Body B as yours (psychological pull). Then he reframes Version 2 purely physically: "We will scramble *your* memories, implant someone else’s fake memories into your brain, and torture *your* body!" Suddenly you fear torture for Body A regardless of which memories were overwritten!',
    mechanism:
      'Williams shows psychological intuition flips unpredictably depending on whether a scenario is framed as "transferring minds" or "erasing memories and torturing your body." Olson pushes further with the **Thinking-Animal Problem** (and Fetus/PVS arguments): right now, a human biological animal is sitting in your chair. If you are a non-animal psychological person, there are *two* thinking beings in your chair (you and the animal)—or else the animal inexplicably cannot think! Simplicity favors Animalism: you ARE the human animal.',
    nuanceAndEdgeCases:
      'Neo-Lockeans respond to Olson either via *Constitution View* (Lynne Rudder Baker: the animal *constitutes* the person like clay constitutes a statue, sharing its thoughts without strict identity) or by denying the fetus/PVS identity intuition ("I began when my cerebrum became capable of consciousness, not as an unthinking zygote").',
    argueAndTeachPlaybook:
      'Use Olson’s "Too Many Thinkers" argument in 3 sentences: (1) There is a living human animal in your chair; (2) That animal has a healthy brain and thinks; (3) You are thinking too—so unless you want two thinkers inside your skin, you *are* that animal!',
    linkedConceptIds: [
      'parfit-relation-r-fission',
      'locke-psychological-memory-criterion',
      'lowe-noncartesian-substance-dualism',
    ],
    linkedSuiteIds: ['metaphysics', 'recent-philosophy'],
    primarySource:
      'Bernard Williams, "The Self and the Future" (1970); Eric T. Olson, The Human Animal (1997)',
    recallAnchor:
      'Williams exposes body-vs-memory framing instability; Olson’s "Too Many Thinkers" argues we are essentially biological organisms.',
  },
  {
    id: 'frankfurt-hierarchical-volitions-cases',
    name: 'Frankfurt’s Hierarchical Agency & Counterexamples to PAP',
    tier: 'Basic',
    subfield: SF.PERSONAL_IDENTITY,
    definition:
      'Harry Frankfurt’s two landmark contributions to philosophy of mind and agency: defining free will and personhood via reflective identification (second-order volitions endorsing first-order desires) and refuting the Principle of Alternate Possibilities (PAP) using counterfactual neuroscientist Black.',
    intuitiveAnalogy:
      'Suppose neuroscientist Black implants a hidden chip in Jones’s brain to force Jones to vote for Candidate A *if and only if* Jones shows the slightest sign of wavering. Jones decides wholly on his own to vote for A, so the chip never activates. Jones had *zero* alternative possibilities, yet intuitively remains morally responsible!',
    mechanism:
      'In his 1971 paper, Frankfurt argues free action requires acting on the desires you want to move you (*second-order volitions*), contrasting the Unwilling Addict (alienated from his craving) with the Willing Addict (who identifies with it) and the Wanton (no reflective care). In his 1969 paper, Black’s non-intervening chip severs moral responsibility from the ability to do otherwise (PAP), supporting compatibilism.',
    nuanceAndEdgeCases:
      'Libertarian critics (David Widerker, Carl Ginet) press the "Flicker of Freedom" dilemma against Frankfurt cases: how can Black’s chip detect that Jones is *about to* waver unless Jones has an indeterministic prior sign or choice? Also, Gary Watson (1975) challenges Frankfurt’s hierarchy: why should a *second-order* desire carry special rational authority ("what stops someone from having alienated second-order desires too?"), prompting Frankfurt to invoke *wholeheartedness*.',
    argueAndTeachPlaybook:
      'Keep the two Frankfurt papers distinct for students: 1969 ("Alternate Possibilities") = *Black’s counterfactual intervener refutes PAP*; 1971 ("Freedom of the Will") = *Second-order volitions vs. wantons*.',
    linkedConceptIds: [
      'anscombe-direction-of-fit',
      'parfit-relation-r-fission',
      'davidson-anomalous-monism',
    ],
    linkedSuiteIds: ['ethics', 'recent-philosophy'],
    primarySource:
      'Harry Frankfurt, "Alternate Possibilities and Moral Responsibility" (1969) & "Freedom of the Will and the Concept of a Person" (1971)',
    recallAnchor:
      '1971: Persons care which desire moves them (2nd-order volitions); 1969: Unactivated chip shows responsibility without alternate options.',
  },
  {
    id: 'other-minds-analogy-vs-tom',
    name: 'Problem of Other Minds: Analogy, Criteria & Theory of Mind',
    tier: 'Basic',
    subfield: SF.PERSONAL_IDENTITY,
    definition:
      'The classical epistemological-and-mind puzzle of how I am justified in believing other human bodies possess conscious minds—spanning Mill’s Argument from Analogy, Wittgensteinian public criteria, and contemporary cognitive debates between Theory-Theory, Simulation Theory, and Direct Social Perception.',
    intuitiveAnalogy:
      'Before opening anyone else’s skull, I observe only one case firsthand where physical pinching correlates with felt pain: *my own*. Mill reasons by analogy from one sample ("my body behaves like yours and has a mind, so yours probably does too"). Critics complain generalizing from *N = 1* is terrible statistics!',
    mechanism:
      '1. **Analogical Inference (J.S. Mill, 1865)** treats mind-reading as inductive projection from one’s own body-mind correlation, later upgraded by Bertrand Russell / Alec Hyslop to **Inference to the Best Explanation (IBE)** (positing beliefs/pains best explains complex linguistic behavior). 2. **Criterial / Direct Perception (Wittgenstein, McDowell, Gallagher)** rejects viewing inner minds as hidden behind a wall of neutral muscle-twitches; pain-in-a-face is directly perceived in expressive behavior. 3. **Cognitive Science Mindreading**: Theory-Theory (Gopnik: implicit folk-psychological laws) vs. Simulation Theory (Goldman: running one’s own mental machinery offline in the other’s shoes).',
    nuanceAndEdgeCases:
      'Notice Wittgenstein’s deepest logical twist (echoing his Private Language Argument): if I do not even know what counts as "another person’s pain" without public criteria, the Cartesian skeptic cannot even coherently *formulate* the Problem of Other Minds ("If one has to imagine someone else’s pain on the model of one’s own, this is none too easy a thing to do...").',
    argueAndTeachPlaybook:
      'Compare the four exits from the Problem of Other Minds side-by-side: Analogy (N=1), Best Explanation (scientific hypothesis), Simulation/Theory-Theory (cognitive architecture), and Direct Social Perception/Criteria (phenomenology/Wittgenstein).',
    linkedConceptIds: [
      'wittgenstein-beetle-private-language',
      'ryle-behaviorism',
      'frankfurt-hierarchical-volitions-cases',
    ],
    linkedSuiteIds: ['epistemology', 'phenomenology', 'cognitive-science'],
    primarySource:
      'J.S. Mill, Examination of Sir William Hamilton’s Philosophy (1865); Wittgenstein, PI §§243–315; Alvin Goldman (2006)',
    recallAnchor:
      'From N=1 Analogy and IBE to Simulation vs. Theory-Theory vs. Direct Embodied Perception of expressive minds.',
  },
];
