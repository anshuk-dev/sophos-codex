import type {
  CoreConcept,
  LexiconEntry,
  SubfieldOverview,
} from '../../../types/philosophy.ts';

export const SF = {
  TAXONOMY: 'Value Taxonomy & Intrinsic/Final Grounding',
  FORMAL: 'Formal Value Logic & Organic Unities',
  FA: 'Fitting-Attitude, Buck-Passing & WKR',
  WELLBEING: 'Prudential Value & Theories of Well-Being',
  PARITY: 'Comparability, Parity & Incommensurability',
  POPULATION: 'Population Axiology & Intergenerational Aggregation',
  THICK: 'Thick Value Concepts, Moralism & Pluralism',
} as const;

export const addedPrimarySources: string[] = [
  'Henry Sidgwick — The Methods of Ethics (1907, 7th ed.)',
  'Nicolai Hartmann — Ethics, Vol. I: Moral Phenomena & Vol. II: Moral Values (1926/1932)',
  'C. I. Lewis — An Analysis of Knowledge and Valuation (1946)',
  'R. M. Hare — The Language of Morals (1952)',
  'Sören Halldén — On the Logic of "Better" (1957)',
  'Georg Henrik von Wright — The Logic of Preference (1963) & The Varieties of Goodness (1963)',
  'Bernard Williams — Ethics and the Limits of Philosophy (1985)',
  'Roderick Chisholm — Brentano and Intrinsic Value (1986)',
  'Joseph Raz — The Morality of Freedom (1986), Ch. 13 [Incommensurability]',
  'L. W. Sumner — Welfare, Happiness, and Ethics (1996)',
  'Justin D’Arms & Daniel Jacobson — "The Moralistic Fallacy: On the ‘Appropriateness’ of Emotions" (2000)',
  'Thomas Hurka — Virtue, Vice, and Value (2001)',
  'Michael J. Zimmerman — The Nature of Intrinsic Value (2001)',
  'Stephen Darwall — Welfare and Rational Care (2002)',
  'Fred Feldman — Pleasure and the Good Life (2004)',
  'Harry Frankfurt — The Reasons of Love (2004)',
  'John Broome — Weighing Lives (2004)',
  'Graham Oddie — Value, Reality, and Desire (2005)',
  'Roger Crisp — Reasons and the Good (2006)',
  'Richard Kraut — What Is Good and Why: The Ethics of Well-Being (2007)',
  'Judith Jarvis Thomson — Normativity (2008)',
  'Gustaf Arrhenius — "An Impossibility Theorem for Welfarist Axiologies" (2000)',
  'Kauṭilya — Arthaśāstra I.7 & Classical Dharmaśāstra Caturvarga Literature (Puruṣārthas)',
  'Vātsyāyana — Nyāyasūtrabhāṣya (Abhyudaya & Niḥśreyasa)',
];

export const subfields: SubfieldOverview[] = [
  {
    id: 'value-taxonomy-grounding',
    name: SF.TAXONOMY,
    summary:
      'Classifies value by ontological ground (intrinsic vs. extrinsic) and practical role (final vs. instrumental vs. contributory), while adjudicating whether "good" names a non-natural property (Moore), an attributive kind-relative standard (Geach/Thomson), or a structured Indian puruṣārtha hierarchy.',
    coreTension:
      'Whether "goodness" is a univocal, non-natural property supervening solely on internal properties or whether final worth can be relationally grounded, conditional, and kind-relative.',
    whyOftenOverlooked:
      'Students routinely treat "intrinsic" and "final" as synonyms and ignore attributivist challenges denying that "good simpliciter" even exists.',
  },
  {
    id: 'formal-value-logic-organic-unities',
    name: SF.FORMAL,
    summary:
      'Formalizes the logical behavior of "good," "bad," "better than," organic unities, defeat/intensification (Chisholm), recursive higher-order attitudes (Hurka), and preference logic (Halldén, von Wright).',
    coreTension:
      'Whether intrinsic value obeys additive separability across bearers or requires holistic, context-sensitive aggregation rules where parts amplify, invert, or defeat one another.',
    whyOftenOverlooked:
      'Formal axiology sits between symbolic logic and substantive ethics, so seminars often skip preference axioms, basic intrinsic value states (Zimmerman), and recursive value generation.',
  },
  {
    id: 'fitting-attitude-buck-passing-wkr',
    name: SF.FA,
    summary:
      'Analyzes value in terms of warranted attitudes and reasons (Brentano, Scanlon), confronting the Wrong Kind of Reasons (Evil Demon) challenge, Bykvist’s No Good Fit problem, personal "good-for" value, and Frankfurtian volitional caring.',
    coreTension:
      'How to separate object-given fittingness reasons from state-given pragmatic incentives without circularly appealing to "valuable" to define the right kind of reason.',
    whyOftenOverlooked:
      'Buck-passing is often presented as an effortless victory over Moorean non-naturalism while overlooking the deep circularity and state-of-world existence paradoxes.',
  },
  {
    id: 'prudential-value-well-being',
    name: SF.WELLBEING,
    summary:
      'Examines what makes a life go best for the subject living it—contrasting sensory and attitudinal hedonism, authentic life-satisfaction, desire-fulfillment, rational care, developmental flourishing, and narrative shape.',
    coreTension:
      'Whether prudential value requires subjective endorsement ("resonance constraint") or consists in objective goods and developmental capacities regardless of felt approval.',
    whyOftenOverlooked:
      'Introductory surveys reduce well-being to a cartoon triad while missing Feldman’s desert adjustment, Crisp’s hedonic tone, Darwall’s rational care, and Velleman’s narrative non-additivity.',
  },
  {
    id: 'comparability-parity-incommensurability',
    name: SF.PARITY,
    summary:
      'Investigates limits of the classical better/worse/equal trichotomy—developing constitutive incommensurability (Raz), comparative parity (Chang), supervaluationist preference models (Rabinowicz), hybrid voluntarism, and spectrum intransitivity (Temkin).',
    coreTension:
      'Whether hard choices between qualitatively heterogeneous goods reflect epistemic ignorance of hidden cardinal weights, genuine non-trichotomous parity, or structural failure of transitivity.',
    whyOftenOverlooked:
      'Decision theory and economics take completeness and transitivity as axioms, masking how multi-dimensional value trade-offs shatter scalar ranking.',
  },
  {
    id: 'population-axiology-aggregation',
    name: SF.POPULATION,
    summary:
      'Evaluates worlds with differing population sizes and identities—tracing total vs. average utilitarianism, Parfit’s Mere Addition and Non-Identity Problems, critical-level theories, Broome’s Greediness of Neutrality, and Arrhenius’s impossibility theorems.',
    coreTension:
      'Every straightforward aggregation rule either endorses the Repugnant Conclusion, triggers the Sadistic Conclusion, violates Dominance, or collapses neutrality into intransitivity.',
    whyOftenOverlooked:
      'Because variable-population comparisons defy fixed-person intuitions, policy and ethics discussions neglect formal impossibility proofs governing intergenerational justice.',
  },
  {
    id: 'thick-concepts-moralism-pluralism',
    name: SF.THICK,
    summary:
      'Bridges descriptive and evaluative content via thick concepts (Williams), phenomenological value-blindness and height-vs.-strength laws (Scheler, Hartmann), expressive pluralism (Anderson), and the separation of emotion fittingness from moralism (D’Arms & Jacobson).',
    coreTension:
      'Whether thick evaluations disentangle cleanly into neutral description plus thin approval, and how plural modes of valuation resist both commodification and moralistic distortion.',
    whyOftenOverlooked:
      'Metaethics focuses disproportionately on thin terms ("good," "ought"), leaving rich phenomenological hierarchies and thick emotion-value interfaces unexplored.',
  },
];

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Kalon / Honestum',
    transliteration: 'τὸ καλόν / honestum',
    tradition: 'Aristotelian & Stoic Axiology',
    meaning:
      'The noble, fine, or morally admirable good—valued intrinsically for its own inherent splendor rather than merely as useful (sympheron) or pleasant (hēdu).',
    source: 'Aristotle, Nicomachean Ethics II.3 & IX.8; Cicero, De Finibus II–III',
    contrastTerm: 'Sympheron (the merely expedient/useful)',
    teachingCue:
      'Ask students why an act of quiet courage feels distinct from a clever tax deduction: kalon captures admirable fineness, not utility.',
  },
  {
    term: 'Telos & Teleion',
    transliteration: 'τέλος / τέλειον',
    tradition: 'Classical Greek Teleology',
    meaning:
      'An end or goal, and specifically what is "complete" or "most final" (teleiotaton)—chosen strictly for itself and never as an instrument toward a further end.',
    source: 'Aristotle, Nicomachean Ethics I.7 (1097a25–b6)',
    contrastTerm: 'Hēneka tou (for the sake of another / instrumental)',
    teachingCue:
      'Use Aristotle’s bridal-bridle chain: bridle-making serves riding, which serves strategy, terminating in the unconditionally complete telos.',
  },
  {
    term: 'Ataraxia & Aponia',
    transliteration: 'ἀταραξία / ἀπονία',
    tradition: 'Epicurean Axiology',
    meaning:
      'Mental untroubledness (ataraxia) and absence of bodily pain (aponia)—the paired states constituting Epicurus’s highest, katastematic pleasure.',
    source: 'Epicurus, Letter to Menoeceus 128–132',
    contrastTerm: 'Kinetic Pleasure (hedonē en kinēsei / pleasure in motion)',
    teachingCue:
      'Contrast scratching an itch (kinetic) with resting effortlessly in full health without hunger or dread (katastematic).',
  },
  {
    term: 'Bonum Simpliciter',
    transliteration: 'bonum simpliciter',
    tradition: 'Scholastic & Moorean Axiology',
    meaning:
      'Absolute or unqualified goodness—the property of being good full stop (as a state of affairs or world), independent of relativization to a kind F or beneficiary S.',
    source: 'Aquinas, ST I q.5; G. E. Moore, Principia Ethica; Judith Jarvis Thomson, Normativity (2008)',
    contrastTerm: 'Attributive Good ("good F") & Relational Good ("good for S")',
    teachingCue:
      'Ask: "A good assassin is good *as* an assassin, not good full stop—does the universe ever hold absolute good simpliciter?"',
  },
  {
    term: 'Inherent Value',
    transliteration: 'Inherent Value (Lewis)',
    tradition: 'American Pragmatist Value Theory',
    meaning:
      'A physical object’s objective capacity to yield intrinsically valuable aesthetic or cognitive experience when directly encountered by an attentive subject.',
    source: 'C. I. Lewis, An Analysis of Knowledge and Valuation (1946), Ch. XIII',
    contrastTerm: 'Intrinsic Value (held solely by direct experience for Lewis)',
    teachingCue:
      'In Lewis’s strict idiom, an unviewed painting has *inherent* value (a power to delight), while the viewing experience itself has *intrinsic* value.',
  },
  {
    term: 'Contributory Value',
    transliteration: 'Contributory Value (Lewis)',
    tradition: 'Part-Whole Axiology',
    meaning:
      'The value a part possesses by serving as an internal ingredient that enhances an encompassing experiential or structural whole, distinct from external causal means.',
    source: 'C. I. Lewis, An Analysis of Knowledge and Valuation (1946), Ch. XIII',
    contrastTerm: 'Instrumental Value (external causal tool)',
    teachingCue:
      'A dissonant chord isn’t a separate tool that causes a finale later; it contributes inside the symphony’s beauty right where it sits.',
  },
  {
    term: 'Attributive vs. Predicative',
    transliteration: 'Attributive Adjective (Geach)',
    tradition: 'Analytic Value Semantics',
    meaning:
      'A grammatical/logical distinction: "red" is predicative ("X is a red car" splits into "X is red & X is a car"), whereas "good" is attributive ("X is a good thief" does not split).',
    source: 'Peter Geach, "Good and Evil" (1956)',
    contrastTerm: 'Predicative Adjective (conjunctive detachment)',
    teachingCue:
      'Test with "big flea": a big flea is not big; likewise, a good counterfeit is not good—showing the noun supplies the standard.',
  },
  {
    term: 'Richtige Liebe',
    transliteration: 'richtige Liebe (Correct Love)',
    tradition: 'Brentanian Value Psychology',
    meaning:
      'Love experienced as internally evident and fittingly directed toward its object—serving in Brentano as the non-circular evaluative counterpart to evident judgment.',
    source: 'Franz Brentano, The Origin of Our Knowledge of Right and Wrong (1889)',
    contrastTerm: 'Blinde Liebe (mere empirical or habitual fondness)',
    teachingCue:
      'Loving knowledge isn’t just an arbitrary mood like liking licorice; Brentano compares its rightness to seeing a self-evident truth.',
  },
  {
    term: 'Vorziehen',
    transliteration: 'richtiges Vorziehen (Correct Preference)',
    tradition: 'Brentanian Comparative Axiology',
    meaning:
      'An intentional act of preferring A over B that is characterized as right/fitting—grounding "A is better than B" without assuming cardinal numerical units.',
    source: 'Franz Brentano (1889); Roderick Chisholm, Brentano and Intrinsic Value (1986)',
    contrastTerm: 'Cardinal Utility Measurement (Benthamite units)',
    teachingCue:
      'You don’t need to know how many "utils" joy equals to see directly that joy-plus-insight is rightly preferred to joy alone.',
  },
  {
    term: 'Bonum Progressionis',
    transliteration: 'bonum progressionis',
    tradition: 'Brentanian & Narrative Axiology',
    meaning:
      'The asymmetric good of an ascending trajectory: a temporal whole moving from bad to good has greater value than a descending arc with identical momentary parts.',
    source: 'Franz Brentano, Lectures on Practical Philosophy; J. David Velleman (1991)',
    contrastTerm: 'Momentary Additive Separability',
    teachingCue:
      'Compare two athletes with identical total wins: struggling early and winning gold feels far better as a life arc than peaking at 18 and declining.',
  },
  {
    term: 'Wertblindheit',
    transliteration: 'Wertblindheit (Value-Blindness)',
    tradition: 'Phenomenological Ethics',
    meaning:
      'Partial or total incapacity to apprehend specific objective value modalities (e.g., vital nobility or sacredness) through distorted or atrophied intentional feeling.',
    source: 'Max Scheler (1913/1916); Nicolai Hartmann, Ethics Vol. I (1926)',
    contrastTerm: 'Wertfühlen (intact intentional value-cognition)',
    teachingCue:
      'Like color-blindness for values: someone who reduces every friendship to networking isn’t seeing deeper truth, they are value-blind to higher strata.',
  },
  {
    term: 'Guise of the Good',
    transliteration: 'sub ratione boni',
    tradition: 'Scholastic / Anscombean Action & Value Theory',
    meaning:
      'The thesis that intentional action and desire present their objects under the aspect of something good (or apparently good), linking motivation to evaluation.',
    source: 'Aquinas, ST I-II q.8 a.1; G. E. M. Anscombe, Intention (1957); Graham Oddie (2005)',
    contrastTerm: 'Blind Impulse / Satanic Perversity ("Evil, be thou my good")',
    teachingCue:
      'Even a thief steals because wealth appears good—or in St. Augustine’s pears case, because camaraderie or rebellious thrill felt appealing.',
  },
  {
    term: 'Hedonic Tone',
    transliteration: 'Hedonic Tone (Broad / Crisp)',
    tradition: 'Contemporary Hedonic Axiology',
    meaning:
      'A common felt evaluative quality ("feeling good" / enjoyable) shared by heterogeneous pleasures—solving the problem that Bach, peaches, and proofs feel sensory-wise utterly different.',
    source: 'C. D. Broad, Five Types of Ethical Theory (1930); Roger Crisp, Reasons and the Good (2006)',
    contrastTerm: 'Distinctive Sensory-Feel Hedonism (Benthamite tingle view)',
    teachingCue:
      'Ask what eating dark chocolate and solving a theorem share: not one localized tingle, but a shared positive tone—feeling good.',
  },
  {
    term: 'Attitudinal Pleasure',
    transliteration: 'Propositional Pleased-That',
    tradition: 'Feldman’s Analytic Hedonism',
    meaning:
      'A cognitive-affective pro-attitude ("taking pleasure in the fact that p"), such as being glad one’s friend recovered, requiring no bodily sensory thrill.',
    source: 'Fred Feldman, Pleasure and the Good Life (2004)',
    contrastTerm: 'Sensory Pleasure (bodily felt sensation)',
    teachingCue:
      'A stoic martyr or peaceful parent can take deep attitudinal pleasure that their child is safe without any sensory rush.',
  },
  {
    term: 'Adaptive Preference',
    transliteration: 'Sour-Grapes / Happy-Slave Distortion',
    tradition: 'Welfare & Capability Axiology',
    meaning:
      'Desire or satisfaction adjusted downward to fit oppressive or severely constrained options—exposing why unfiltered desire-satisfaction understates deprivation.',
    source: 'Jon Elster, Sour Grapes (1983); Amartya Sen (1985); L. W. Sumner (1996)',
    contrastTerm: 'Autonomous Informed Endorsement (Sumner)',
    teachingCue:
      'If a prisoner conditioned since birth claims satisfaction with bread and a dark cell, unfiltered desire theory mistakes indoctrination for thriving.',
  },
  {
    term: 'Thick Evaluative Concept',
    transliteration: 'Thick vs. Thin Concepts',
    tradition: 'Williamsian Meta-Axiology',
    meaning:
      'An evaluative concept (courageous, cruel, tactful, brutal, garish) that simultaneously conveys rich descriptive world-guided criteria and action-guiding evaluation.',
    source: 'Bernard Williams, Ethics and the Limits of Philosophy (1985), Ch. 8',
    contrastTerm: 'Thin Evaluative Concept (good, bad, right, ought)',
    teachingCue:
      'Calling someone "good" gives no factual portrait; calling them "generous" or "petty" binds descriptive conduct and evaluation in one stroke.',
  },
  {
    term: 'Moralistic Fallacy',
    transliteration: 'Moralistic Fallacy (D’Arms & Jacobson)',
    tradition: 'Fitting-Attitude Emotion Theory',
    meaning:
      'The mistake of inferring from "feeling emotion E here is morally wrong or imprudent" to "E is unfitting to its object" (e.g., claiming an offensive joke isn’t funny).',
    source: 'Justin D’Arms & Daniel Jacobson, "The Moralistic Fallacy" (2000)',
    contrastTerm: 'Naturalistic Fallacy (inferring "ought" from "is")',
    teachingCue:
      'A joke can be genuinely funny yet wrong to laugh at—just as envying a rival’s real triumph can be accurate to success yet vicious.',
  },
  {
    term: 'Mere Addition',
    transliteration: 'Mere Addition Principle',
    tradition: 'Population Axiology',
    meaning:
      'The premise that adding extra people with lives worth living—without making anyone else worse off—does not make an outcome worse than before.',
    source: 'Derek Parfit, Reasons and Persons (1984), Ch. 19',
    contrastTerm: 'Critical-Level Threshold Subtraction (Blackorby et al.)',
    teachingCue:
      'Parfit’s trap begins gently: surely adding a separate island of genuinely happy people cannot turn a good world worse—yet iterating it reaches Z!',
  },
  {
    term: 'Greediness of Neutrality',
    transliteration: 'Broome’s Neutrality Collapse',
    tradition: 'Formal Population Axiology',
    meaning:
      'Broome’s theorem proving that if adding lives across a broad neutral welfare range leaves the world *equally good* as without them, transitivity forces disparate lives to be equally good.',
    source: 'John Broome, Weighing Lives (2004), Chs. 10–12',
    contrastTerm: 'Point-Zero Neutrality or Incompleteness',
    teachingCue:
      'If A + miserable-free good life L1 = A and A + ecstatic life L2 = A, then "=" forces L1 = L2—so neutrality swallows value differences greedily!',
  },
  {
    term: 'Incommensurability vs. Incomparability',
    transliteration: 'Cardinal vs. Ordinal Failure',
    tradition: 'Comparative Value Theory',
    meaning:
      'Incommensurability strictly means two goods lack a common cardinal unit of measure; incomparability means no positive comparative relation (better, worse, equal, or par) holds.',
    source: 'Joseph Raz, The Morality of Freedom (1986); Ruth Chang (1997, 2002)',
    contrastTerm: 'Parity (comparable without common cardinal unit or tie)',
    teachingCue:
      'Two novels can be incommensurable (no shared "literary score" in points) while still comparable (one clearly better, or on a par).',
  },
  {
    term: 'Puruṣārtha & Caturvarga',
    transliteration: 'पुरुषार्थ / चतुर्वर्ग',
    tradition: 'Classical Indian Axiology',
    meaning:
      'The four canonical aims of human life: artha (material/political means), kāma (sensory/aesthetic enjoyment), dharma (cosmic-moral duty), and mokṣa (final liberation).',
    source: 'Kauṭilya, Arthaśāstra I.7; Mahābhārata; Dharmaśāstra',
    contrastTerm: 'Trivarga (the three worldly aims excluding mokṣa)',
    teachingCue:
      'Map Caturvarga onto Korsgaard: artha is structured instrumentality, kāma and dharma structure worldly flourishing, and mokṣa is parama-puruṣārtha.',
  },
  {
    term: 'Abhyudaya & Niḥśreyasa',
    transliteration: 'अभ्युदय / निःश्रेयस',
    tradition: 'Nyāya-Vaiśeṣika Axiology',
    meaning:
      'Twin axiological ends in Vaiśeṣika-Nyāya: abhyudaya (worldly prosperity and heavenly elevation via dharma) versus niḥśreyasa (supreme, unconditioned cessation of suffering / liberation).',
    source: 'Kaṇāda, Vaiśeṣika Sūtra 1.1.2; Vātsyāyana, Nyāyasūtrabhāṣya 1.1.1',
    contrastTerm: 'Svarga (contingent, exhaustible merit-heaven)',
    teachingCue:
      'Show why Indian systems split worldly elevation (exhaustible, conditional) from niḥśreyasa (permanent, unconditional supreme good).',
  },
];

export const addedConcepts: CoreConcept[] = [
  // ================= SUBFIELD 1: VALUE TAXONOMY & GROUNDING =================
  {
    id: 'moore-open-question-nonnaturalism',
    name: 'Moore’s Open Question Argument & Non-Naturalism',
    tier: 'Basic',
    subfield: SF.TAXONOMY,
    definition:
      'The argument that "good" cannot be analytically defined by any natural or metaphysical property N because the question "Is X, which is N, good?" always remains intelligible and open.',
    intuitiveAnalogy:
      'Asking "Is this unmarried adult male a bachelor?" feels silly because the concepts are identical; asking "Is this pleasant (or evolutionarily fit) sensation truly good?" feels like a real, serious debate.',
    mechanism:
      'Moore holds that every purported reductive definition (e.g., "good = pleasant" or "good = what we desire to desire") commits the Naturalistic Fallacy by confusing a simple, sui generis non-natural property with properties that merely accompany or possess goodness. Like "yellow," goodness cannot be broken into simpler constituent notions.',
    nuanceAndEdgeCases:
      'Crucially, Moore targets not only empirical natural properties (pleasure, survival) but also metaphysical/theological ones ("commanded by God" or "realizing the Absolute"), calling all such reductions instances of the Naturalistic Fallacy. Post-Kripke/Putnam synthetic naturalists (Cornell Realists like Boyd and Brink) reply that property identity ("water = H2O") can be synthetic a posteriori rather than analytic synonymy—meaning an open conceptual question does not refute metaphysical property identity.',
    argueAndTeachPlaybook:
      'In seminar debate, distinguish Moore’s semantic test (openness of question) from Hume’s Is-Ought Gap (logical inference without normative premises). Concede the synthetic-identity objection, then pivot to Darwall-Gibbard-Railton’s "normative force" defense: even if pleasure and goodness co-refer, "good" carries action-guiding endorsement that bare descriptive biology omits.',
    linkedConceptIds: [
      'korsgaard-two-distinctions',
      'moore-intrinsic-nature-supervenience',
      'fitting-attitude-buck-passing',
    ],
    linkedSuiteIds: ['ethics', 'recent-philosophy', 'western-philosophy'],
    primarySource: 'G. E. Moore, Principia Ethica (1903), §§10–14',
    recallAnchor: 'Open question blocks analytic reduction—natural or supernatural.',
  },
  {
    id: 'moore-intrinsic-nature-supervenience',
    name: 'Moore’s 1922 Supervenience of Intrinsic Value',
    tier: 'Advanced',
    subfield: SF.TAXONOMY,
    definition:
      'Moore’s refined thesis that although intrinsic value is not itself an "intrinsic property" describing what a thing is made of, it depends solely and with unconditional necessity on the thing’s intrinsic nature.',
    intuitiveAnalogy:
      'Two exact molecular and experiential twin paintings cannot differ in intrinsic beauty unless their internal brush-strokes or experienced qualities differ—yet beauty isn’t a chemical pigment alongside oil and canvas.',
    mechanism:
      'In "The Conception of Intrinsic Value" (1922), Moore distinguishes two senses of "depending solely on intrinsic nature": (a) empirical invariability, and (b) unconditional necessity (if X possesses value V in any possible world, anything with X’s exact intrinsic nature must possess V to the exact same degree in every possible world).',
    nuanceAndEdgeCases:
      'Why does Moore say intrinsic value is *not* an "intrinsic property" despite supervening only on intrinsic properties? Because in Moore’s 1922 terminology, "intrinsic properties" (like yellow, spherical, painful) describe the *intrinsic nature* of a thing—and value is an evaluative consequence of that nature rather than a descriptive constituent of it. This anticipates modern global/strong moral supervenience.',
    argueAndTeachPlaybook:
      'Use this to rescue Moore from naïve textbooks claiming he had no account of how value relates to physical facts: Moorean non-naturalism isn’t spooky floating detachment; it combines *irreducibility* with *unconditional supervenience*. Challenge Korsgaardians by asking whether historical relics lose Moorean supervenience if their causal past counts as external.',
    linkedConceptIds: [
      'moore-open-question-nonnaturalism',
      'moore-organic-unities',
      'korsgaard-two-distinctions',
    ],
    linkedSuiteIds: ['metaphysics', 'ethics'],
    primarySource: 'G. E. Moore, "The Conception of Intrinsic Value" (1922)',
    recallAnchor: 'Not an intrinsic descriptive property, yet unconditionally supervenient on intrinsic nature.',
  },
  {
    id: 'kagan-conditional-final-value',
    name: 'Kagan’s Conditional & Instrumental-Yet-Final Value',
    tier: 'Intermediate',
    subfield: SF.TAXONOMY,
    definition:
      'The thesis that a good’s value as an end (final value) can depend conditionally on external circumstances—and that even instrumental capacities or means can simultaneously be valued for their own sake.',
    intuitiveAnalogy:
      'A master chef’s knife-skill or a vintage Ferrari’s precision isn’t valued purely like a disposable paper cup; we value the craft for its own sake *provided* it operates inside real cooking or racing rather than a meaningless void.',
    mechanism:
      'Shelly Kagan argues Moore conflated two distinct contrasts: (1) whether value is intrinsic vs. relational/extrinsic, and (2) whether value depends on an item’s being useful as a means. Crucially, Kagan shows *unconditionality* (still having value no matter what surrounds it) differs from *finality* (being valued as an end): a thing can have final value only conditionally upon background conditions.',
    nuanceAndEdgeCases:
      'Rabinowicz & Rønnow-Rasmussen (2000) build on Kagan via examples like Napoleon’s hat or a rare wilderness grove: their final worth depends on relational historical properties (who wore it, unbroken lineage). Watch out for the subtle distinction between *conditional final value* (where external context enables/conditions final value, like culinary skill given tasty dishes) and *mere instrumental value* (valued solely as a causal lever).',
    argueAndTeachPlaybook:
      'When an opponent asserts "Either something is good in an empty universe or it is merely a tool," deploy Kagan’s culinary skill and Napoleon’s hat counterexamples. Ask: "If we destroyed all food, culinary skill would lose its point—does that prove great chefs are valued only like plastic spoons?"',
    linkedConceptIds: [
      'korsgaard-two-distinctions',
      'lewis-inherent-contributory-value',
      'chisholm-defeat-and-intensification',
    ],
    linkedSuiteIds: ['ethics', 'aesthetics'],
    primarySource: 'Shelly Kagan, "Rethinking Intrinsic Value" (1998)',
    recallAnchor: 'Final value can be relational and conditional—not Moorean-isolated.',
  },
  {
    id: 'lewis-inherent-contributory-value',
    name: 'C. I. Lewis’s Fourfold Value Taxonomy',
    tier: 'Basic',
    subfield: SF.TAXONOMY,
    definition:
      'C. I. Lewis’s sharp division of goodness into intrinsic value (experienced directly), inherent value (object’s capacity to occasion intrinsically good experience), instrumental value (producing separate goods), and contributory value (parts inside a whole).',
    intuitiveAnalogy:
      'A Stradivarius violin in a locked case has *inherent* value (its power to move listeners); the listener’s rapt experience has *intrinsic* value; the violin case has *instrumental* value; and the cello’s bass line inside the quartet has *contributory* value.',
    mechanism:
      'By restricting strict *intrinsic* value to direct conscious realizations (experiences), Lewis gives physical artworks, landscapes, and tools clear objective status without falling into mysterious unexperienced intrinsic goods. Meanwhile, *contributory* value captures mereological enhancement within experienced wholes without collapsing into causal means.',
    nuanceAndEdgeCases:
      'Unlike Moore, who insisted an unperceived beautiful universe still retains faint intrinsic value, Lewis denies any insentient object possesses intrinsic value—yet saves object-centered aesthetics by making *inherent value* an objective dispositional property of the artwork itself relative to normal human sensibility.',
    argueAndTeachPlaybook:
      'Use Lewis’s fourfold grid whenever a debate stalls over "Does a Rembrandt have intrinsic value if nobody ever sees it?" You can say cleanly: "It has *inherent* value (objective potential to sustain valuable aesthetic experience) even if strict *intrinsic* value arises only in conscious encounter."',
    linkedConceptIds: [
      'korsgaard-two-distinctions',
      'moore-organic-unities',
      'kagan-conditional-final-value',
    ],
    linkedSuiteIds: ['aesthetics', 'philosophical-schools'],
    primarySource: 'C. I. Lewis, An Analysis of Knowledge and Valuation (1946), Ch. XIII',
    recallAnchor: 'Experience = intrinsic; object power = inherent; causal = instrumental; part-in-whole = contributory.',
  },
  {
    id: 'geach-thomson-attributive-good',
    name: 'Geach & Thomson on Attributive Goodness',
    tier: 'Intermediate',
    subfield: SF.TAXONOMY,
    definition:
      'The semantic-axiological thesis that "good" is always logically attributive ("good F") or relational ("good for X"), never denoting an absolute, kind-free property of being "good simpliciter."',
    intuitiveAnalogy:
      'You can split "a red Ferrari" into "Ferrari AND red," because red means the same thing everywhere. You cannot split "a good burglar" into "burglar AND good," or "a big ant" into "ant AND big."',
    mechanism:
      'Peter Geach (1956) argued that "good" depends semantically on the noun it modifies ("good eye," "good knife," "good human"). Judith Jarvis Thomson (2008) extends this to deny Moorean goodness of states of affairs altogether: every genuine goodness is "goodness-in-a-way" (useful for, skillful at, pleasant for, morally just, etc.).',
    nuanceAndEdgeCases:
      'Attributivism does *not* collapse into relativism or subjectivism: given the functional kind "steak knife," whether a blade cuts cleanly is completely objective. Defenders of Moorean/Brentanian "good simpliciter" (Michael Zimmerman, Roger Crisp, Richard Kraut in part) push back by distinguishing *ethical/final* goodness ("worthy of being favored for its own sake") as a non-kind-relative normative status applied to states of affairs ("it is good that suffering ceased").',
    argueAndTeachPlaybook:
      'Challenge consequentialists directly with Thomson’s razor: "Maximize the good? Good *what*—good mosquitoes, good humans, good states of affairs? Without fixing a way of being good, \'the world is better\' has no truth-conditions." Then teach Zimmerman’s counter-move: "worthy of impartial favoring" supplies a univocal sense.',
    linkedConceptIds: [
      'moore-open-question-nonnaturalism',
      'zimmerman-basic-intrinsic-value',
      'fitting-attitude-buck-passing',
    ],
    linkedSuiteIds: ['ethics', 'logic', 'recent-philosophy'],
    primarySource: 'Peter Geach, "Good and Evil" (1956); Judith Jarvis Thomson, Normativity (2008)',
    recallAnchor: 'No detachment from noun F: "good burglar" != "good"; all goodness is goodness-in-a-way.',
  },
  {
    id: 'purusartha-caturvarga-hierarchy',
    name: 'Puruṣārtha Caturvarga & Parama-Puruṣārtha',
    tier: 'Basic',
    subfield: SF.TAXONOMY,
    definition:
      'Classical Indian axiology’s fourfold hierarchy of human ends—artha (material/political wealth), kāma (pleasure/aesthetic desire), dharma (moral-cosmic order), and mokṣa (final liberation).',
    intuitiveAnalogy:
      'Think of a four-tier life compass: fuel and toolkit (artha), joyful living (kāma), steering rules that keep society coherent (dharma), and escaping the maze altogether into unconditional freedom (mokṣa).',
    mechanism:
      'Early Dharmaśāstra and Kauṭilya’s Arthaśāstra harmonize the *trivarga* (dharma, artha, kāma), treating artha as foundational instrument for regulated enjoyment (kāma) bounded by duty (dharma). Philosophical darśanas (Vedānta, Sāṃkhya, Nyāya) add mokṣa (or niḥśreyasa) as *parama-puruṣārtha*—an unconditional, non-exhaustible final good surpassing worldly heaven (abhyudaya/svarga).',
    nuanceAndEdgeCases:
      'Crucial intra-Indian debates mirror Western axiology: Cārvāka materialists collapse caturvarga to kāma and artha; early Pūrva Mīmāṃsā elevates ritual dharma and svarga above liberation; Advaita Vedānta holds mokṣa alone is non-relational and permanent because all karma-born goods eventually deplete. Notice also that Indian *kāma* spans refined aesthetic enjoyment (Alaṅkāraśāstra), not crude biological appetite.',
    argueAndTeachPlaybook:
      'Bring Indian axiology into comparative seminars by placing Caturvarga next to Aristotle and Korsgaard: "Artha is pure instrumental power; dharma sets normative constraints; mokṣa mirrors Aristotle’s *teleiotaton*—chosen strictly for itself and ending all further lack."',
    linkedConceptIds: [
      'korsgaard-two-distinctions',
      'aristotle-eudaimonia-teleion-autarkes',
      'stoic-kalon-vs-proegmena',
    ],
    linkedSuiteIds: ['indian-philosophy', 'ethics', 'aesthetics'],
    primarySource: 'Kauṭilya, Arthaśāstra I.7; Vātsyāyana, Nyāyasūtrabhāṣya 1.1.1',
    recallAnchor: 'Artha = instrument; Kāma & Dharma = worldly trivarga; Mokṣa = unconditional parama-puruṣārtha.',
  },

  // ================= SUBFIELD 2: FORMAL VALUE LOGIC & ORGANIC UNITIES =================
  {
    id: 'chisholm-defeat-and-intensification',
    name: 'Chisholm’s Defeat, Enhancement & Transvaluation',
    tier: 'Intermediate',
    subfield: SF.FORMAL,
    definition:
      'Roderick Chisholm’s formal classification of how organic unities invert or amplify value—specifically distinguishing *enhancement/intensification* from *defeat* of intrinsic goodness or badness.',
    intuitiveAnalogy:
      'Adding whipped cream to strawberries *enhances* the dessert beyond adding separate bowls. Adding genuine joy to watching an innocent victim suffer *defeats* the joy’s goodness, making the total state worse than no joy at all.',
    mechanism:
      'Building on Moore and Brentano, Chisholm defines *defeat* precisely: part P is intrinsically good (e.g., pleasure), yet the encompassing state of affairs W ("S takes pleasure in innocent suffering") is *intrinsically worse* than the closely parallel state W′ lacking P. Conversely, deserved punishment or tragic courage can partially defeat/mitigate intrinsic evil (pain) inside a morally fitting whole.',
    nuanceAndEdgeCases:
      'Do not confuse *instrumental* badness ("smoking is pleasant now but causes cancer later") with *axiological defeat*: in Chisholm’s malicious-pleasure case, the sadist’s pleasure needs zero bad future consequences to worsen the state *intrinsically* right then and there. Also distinguish *balancing off* (two independent items +10 and -4 netting +6 additively) from genuine *defeat* (where the positive part flips the whole’s comparative standing downward).',
    argueAndTeachPlaybook:
      'Test students’ grasp of non-additivity with one question: "Does malicious glee add +2 pleasure to -10 suffering for -8, or make -10 *even worse* (say -15)?" Chisholm gives formal vocabulary for why cruel pleasure isn’t an offsetting silver lining—it is defeated goodness.',
    linkedConceptIds: [
      'moore-organic-unities',
      'hurka-recursive-virtue-vice',
      'zimmerman-basic-intrinsic-value',
    ],
    linkedSuiteIds: ['logic', 'ethics'],
    primarySource: 'Roderick Chisholm, Brentano and Intrinsic Value (1986), Chs. 7–9',
    recallAnchor: 'Balancing nets additively; defeat makes a good part worsen the encompassing whole.',
  },
  {
    id: 'ross-pluralistic-intrinsic-goods',
    name: 'Ross’s Pluralistic Intrinsic Goods & Holistic Proportionment',
    tier: 'Basic',
    subfield: SF.FORMAL,
    definition:
      'W. D. Ross’s four-item pluralism of intrinsic goods—virtue, knowledge, pleasure, and the just proportionment of pleasure to virtue—combining individual goods with an organic relational good.',
    intuitiveAnalogy:
      'Imagine two worlds with identical total happiness and identical virtue, except in World A the saint flourishes and the tyrant suffers, while in World B the tyrant feasts and the saint starves—Ross says World A holds a fourth distinct good.',
    mechanism:
      'In Chapter V of The Right and the Good (1930), Ross rejects both hedonistic monism and Kantian rigorism ("nothing good without qualification except a good will"). While assigning virtue lexical/overwhelming weight over mere pleasure, Ross insists the allocation of happiness according to desert is itself a distinct intrinsic good (an organic relation across lives).',
    nuanceAndEdgeCases:
      'Subtle detail often missed: Ross explicitly distinguishes *knowledge* (true justified insight) from *right opinion* (true belief falling short of knowledge), treating right opinion as a lesser cognitive good—and famously remarks in Ch. V that no amount of bare pleasure can ever outweigh any positive moral virtue (a quasi-lexical weighting between value dimensions).',
    argueAndTeachPlaybook:
      'Use Ross’s two-world comparison ("equal total pleasure, opposite moral distribution") to prove in 30 seconds why bare utilitarian summation misses retributive/desert structure even before leaving pure axiology.',
    linkedConceptIds: [
      'moore-organic-unities',
      'chisholm-defeat-and-intensification',
      'feldman-desert-adjusted-hedonism',
    ],
    linkedSuiteIds: ['ethics', 'political-philosophy'],
    primarySource: 'W. D. Ross, The Right and the Good (1930), Ch. V ("What Things Are Good?")',
    recallAnchor: 'Virtue, knowledge, pleasure, and pleasure proportioned to virtue.',
  },
  {
    id: 'hurka-recursive-virtue-vice',
    name: 'Hurka’s Recursive Theory of Virtue & Vice',
    tier: 'Advanced',
    subfield: SF.FORMAL,
    definition:
      'Thomas Hurka’s formal axiology defining moral virtues and vices recursively as higher-order intentional attitudes (loving, desiring, pursuing, or hating) directed toward base-level intrinsic goods and evils.',
    intuitiveAnalogy:
      'Base goods (pleasure, knowledge, achievement) are ground-floor wealth; loving a base good or hating a base evil adds a second-floor dividend of virtue, while enjoying someone’s pain compounds vice.',
    mechanism:
      'Starting from base-clause intrinsic goods (G) and evils (E), Hurka applies two recursion clauses: (1) Loving (favoring, desiring, taking pleasure in) G—or hating E—is itself intrinsically good (virtue); (2) Loving E or hating G is intrinsically evil (vice). Crucially, the recursion iterates: admiring virtue or condemning vice generates higher-order moral goodness.',
    nuanceAndEdgeCases:
      'Hurka carefully differentiates his *recursive* account from *organic unities* (Moore/Chisholm): for Hurka, malicious pleasure retains its small base hedonic value (+2) while the sadistic *attitude* of loving another’s pain carries a large negative moral value (-10)—so total value drops to -8 without requiring the pleasure itself to flip sign or undergo mysterious holistic defeat. He also introduces a "proportionality principle" (virtuous love shouldn’t exceed what the object’s value merits).',
    argueAndTeachPlaybook:
      'Compare Hurka directly against Chisholm in seminar: "When a sadist smiles, Chisholm says the *pleasure*’s value gets defeated; Hurka says keep arithmetic clean—the sensation stays slightly positive, and the *bad attitude* adds a huge separate negative score."',
    linkedConceptIds: [
      'chisholm-defeat-and-intensification',
      'moore-organic-unities',
      'fitting-attitude-buck-passing',
    ],
    linkedSuiteIds: ['ethics', 'logic'],
    primarySource: 'Thomas Hurka, Virtue, Vice, and Value (2001), Chs. 1–4',
    recallAnchor: 'Pro-attitude to good = virtue (good); pro-attitude to evil = vice (evil).',
  },
  {
    id: 'von-wright-preference-logic',
    name: 'Von Wright’s Logic of Preference & Varieties of Goodness',
    tier: 'Advanced',
    subfield: SF.FORMAL,
    definition:
      'G. H. von Wright’s twin foundational projects: formalizing ceteris paribus preference relations ("P is preferred to Q, other things being equal") and mapping the diverse non-reducible "varieties" of goodness.',
    intuitiveAnalogy:
      'Before asking whether pleasure beats virtue in abstract cosmos-calculus, von Wright checks the grammar of preference ("Would I still prefer tea to coffee if everything else stayed fixed?") and separates medical, technical, instrumental, and hedonic uses of "good."',
    mechanism:
      'In The Logic of Preference (1963) (following Sören Halldén, 1957), von Wright treats "better than" (P > Q) via conjunctive expansion under ceteris paribus states of affairs: preferring p over q means preferring (p & ~q) over (~p & q) in otherwise identical worlds. In The Varieties of Goodness (1963), he maps instrumental, technical, utilitarian, medical, hedonic, and beneficial ("good for") forms without assuming a single Moorean essence.',
    nuanceAndEdgeCases:
      'Von Wright’s ceteris paribus preference axiom faces deep clashes with organic unities and conditional value: if the value of (p & ~q) depends heavily on background variable r, "other things equal" varies across background r—an early formal precursor to separability failures studied by Erik Carlson and Larry Temkin.',
    argueAndTeachPlaybook:
      'Show why formal axiology needs both logic and taxonomy: Halldén/von Wright teach you the formal inference rules of "better than" (transitivity, asymmetry, conjunctive expansion), while *Varieties of Goodness* warns against flattening "good for a liver" into "good poem."',
    linkedConceptIds: [
      'geach-thomson-attributive-good',
      'carlson-additive-separability-limits',
      'zimmerman-basic-intrinsic-value',
    ],
    linkedSuiteIds: ['logic', 'ethics'],
    primarySource: 'Georg Henrik von Wright, The Logic of Preference (1963) & The Varieties of Goodness (1963)',
    recallAnchor: 'Ceteris paribus world-state preference + irreducible varieties of good.',
  },
  {
    id: 'zimmerman-basic-intrinsic-value',
    name: 'Zimmerman’s Basic Intrinsic Value & Computation',
    tier: 'Expert',
    subfield: SF.FORMAL,
    definition:
      'Michael J. Zimmerman’s rigorous framework distinguishing *basic* intrinsic value bearers (minimal evaluative states containing zero irrelevant padding) from derivative world-values.',
    intuitiveAnalogy:
      'You cannot simply add the value of "Alice feels happy," "Alice feels happy on Tuesday," and "Alice feels happy while grass is green"—or you double-count the same joy endlessly. You must isolate the atomic *basic* bearers.',
    mechanism:
      'In The Nature of Intrinsic Value (2001), Zimmerman combines a Brentanian fitting-favoring definition of ethical goodness with a structural ontology of *concrete states of affairs* (Chisholm/Kim). Only *basic* intrinsic value states (containing just the essential value-making properties—neither super-states with redundant extras nor incomplete fragments) enter summation, avoiding double-counting and padding paradoxes.',
    nuanceAndEdgeCases:
      'Because basic bearers can still interact organically (or stand in defeat relations), Zimmerman rigorously states summation conditions: the intrinsic value of a complex state equals the sum of the values of its non-overlapping *basic* intrinsic-value constituents only once organic-unity wholes themselves are counted at the appropriate basic level (treating organic wholes as single irreducible basic bearers when needed).',
    argueAndTeachPlaybook:
      'Spring Zimmerman’s "double-counting paradox" on any naive sum-the-good-facts utilitarian: "If \'S feels joy\' has +5, and \'S feels joy AND 2+2=4\' also obtains, does the universe get +10?" Only identifying *basic* bearers prevents infinite arithmetic explosion.',
    linkedConceptIds: [
      'moore-organic-unities',
      'chisholm-defeat-and-intensification',
      'carlson-additive-separability-limits',
    ],
    linkedSuiteIds: ['logic', 'metaphysics'],
    primarySource: 'Michael J. Zimmerman, The Nature of Intrinsic Value (2001), Chs. 3–5',
    recallAnchor: 'Sum only non-overlapping *basic* bearers to stop infinite state double-counting.',
  },
  {
    id: 'carlson-additive-separability-limits',
    name: 'Carlson on Additive Separability & Organic Worlds',
    tier: 'Expert',
    subfield: SF.FORMAL,
    definition:
      'Erik Carlson’s formal analysis of when the value of complex states/worlds decomposes additively across factors and how organic unities systematically violate independence axioms.',
    intuitiveAnalogy:
      'If soup tastes better with salt than without, additive separability assumes adding salt improves *every* dish by the same margin. Putting salt on ice cream reveals non-separable interaction.',
    mechanism:
      'In decision theory and formal axiology (Debreu, Broome, Carlson), *strong separability* requires that the marginal value contribution of dimension X remains invariant regardless of fixed levels on dimension Y. Carlson proves that holistic features—such as egalitarianism, desert-proportionment (Ross), and Moorean organic unities—violate separability, forcing non-additive aggregation functions or irreducible holism.',
    nuanceAndEdgeCases:
      'Watch a key nuance: sometimes apparent violations of additivity can be *re-indexed* by redefining the basic bearers (as Hurka’s recursive virtue or Broome’s teleological re-individuation does, packing relational properties inside outcomes). Carlson shows precisely when re-individuation succeeds cleanly versus when genuine holistic interaction resists decomposition.',
    argueAndTeachPlaybook:
      'In advanced debates over egalitarianism or organic unities, ask: "Are you rejecting *additivity* (whole != sum of parts) or merely re-individuating outcomes to include relational fairness inside the outcome?" That question cuts straight to Carlson and Broome’s formal heart.',
    linkedConceptIds: [
      'moore-organic-unities',
      'zimmerman-basic-intrinsic-value',
      'temkin-spectrum-intransitivity',
    ],
    linkedSuiteIds: ['logic', 'recent-philosophy'],
    primarySource: 'Erik Carlson, "Organic Unities, Non-Trade-Off, and the Additivity of Intrinsic Value" (2001/2010)',
    recallAnchor: 'Holistic/relational goods break separability unless outcomes are re-individuated.',
  },

  // ================= SUBFIELD 3: FITTING-ATTITUDE, BUCK-PASSING & WKR =================
  {
    id: 'brentano-richtige-liebe-vorziehen',
    name: 'Brentano’s Correct Love & Evident Preference',
    tier: 'Basic',
    subfield: SF.FA,
    definition:
      'Franz Brentano’s foundational fitting-attitude thesis: X is good iff X is worthy of being loved with a love experienced as internally *right/fitting*, and A is better than B iff preferring A to B is fitting.',
    intuitiveAnalogy:
      'Just as we recognize "2+2=4" not by checking a separate magical object called "Truth," we recognize joy and insight as good because our inner awareness grasps loving them as objectively fitting rather than blind whim.',
    mechanism:
      'Drawing on Cartesian inner evidence, Brentano separates three classes of mental phenomena: presentations, judgments (true/false), and phenomena of love/hate (interest/emotion). Just as "true" reduces to "worthy of evident affirmation," "good" reduces to "worthy of love characterized as right" (*als richtig charakterisiert*), grounding an objectivist yet non-Platonist axiology.',
    nuanceAndEdgeCases:
      'Unlike contemporary Scanlonian buck-passers who analyze value via *normative reasons*, Brentano uses primitive *correctness/fittingness* of emotion—and unlike modern subjectivists, he denies "what people actually love" defines good. Notice also his asymmetry thesis: Brentano allows we know "better than" directly via *Vorziehen* (correct preference) without claiming goods carry cardinal numerical degrees.',
    argueAndTeachPlaybook:
      'Introduce Brentano as the bridge between phenomenology and analytic value theory: "Moore asks you to intuit an unanalyzable yellow-like glow; Brentano asks you to notice when love itself feels *evidently warranted* by its object."',
    linkedConceptIds: [
      'fitting-attitude-buck-passing',
      'chisholm-defeat-and-intensification',
      'object-given-vs-state-given-reasons',
    ],
    linkedSuiteIds: ['phenomenology', 'ethics'],
    primarySource: 'Franz Brentano, The Origin of Our Knowledge of Right and Wrong (1889)',
    recallAnchor: 'Good = fitting to love rightly; Better = fitting to prefer (Vorziehen).',
  },
  {
    id: 'object-given-vs-state-given-reasons',
    name: 'Object-Given vs. State-Given Reasons (Solving WKR)',
    tier: 'Intermediate',
    subfield: SF.FA,
    definition:
      'The principal distinction deployed against the Wrong Kind of Reasons objection: separating reasons grounded in features of the attitude’s *object* from pragmatic incentives grounded in benefits of *holding the mental state*.',
    intuitiveAnalogy:
      'A brilliant joke gives you an *object-given* reason to laugh (it is funny); a boss’s threat "laugh at my terrible pun or you’re fired" gives a *state-given* reason to laugh (keeping your job), which never makes the pun funny.',
    mechanism:
      'In Rabinowicz & Rønnow-Rasmussen’s Evil Demon case, a demon threatens torture unless you admire a saucer of mud. Derek Parfit (2011), Pamela Hieronymi (2005), and Mark Schroeder argue that FA/Buck-Passing analyzes value solely in terms of *object-given* (or constitutive/fit-making) reasons—never state-given consequences of adopting the attitude.',
    nuanceAndEdgeCases:
      'Here is the Lethal WKR Circularity trap: if you try to define "the right kind of reason" as "reasons grounded in the *value-making* features of the object," you smuggle *value* back into the definiens and make FA circular! Hieronymi responds via constitutive "constitutiveness for settling the attitude’s question" (e.g., truth-directedness for belief, admirability/merit-criteria for admiration); Schroeder distinguishes "shared" vs. "idiosyncratic" reasons.',
    argueAndTeachPlaybook:
      'Never let a student answer the Evil Demon with "We just exclude bad reasons!" Ask immediately: "How do you identify *object-given* merit reasons without circularly calling them \'the ones that track value\'?" Then introduce Hieronymi’s constitutive-question move.',
    linkedConceptIds: [
      'wrong-kind-of-reasons',
      'fitting-attitude-buck-passing',
      'darms-jacobson-moralistic-fallacy',
    ],
    linkedSuiteIds: ['ethics', 'epistemology'],
    primarySource: 'Pamela Hieronymi, "The Wrong Kind of Reason" (2005); Derek Parfit, On What Matters Vol. I (2011)',
    recallAnchor: 'Object merits attitude (right kind) vs. holding state pays off (wrong kind)—avoid circularity!',
  },
  {
    id: 'bykvist-no-good-fit-puzzle',
    name: 'Bykvist’s "No Good Fit" Self-Defeating World Puzzle',
    tier: 'Expert',
    subfield: SF.FA,
    definition:
      'Krister Bykvist’s formal objection showing that fitting-attitude accounts struggle with states of affairs (such as "no conscious valuers exist") whose obtaining prevents any attitude from fittingly co-existing inside them.',
    intuitiveAnalogy:
      'Suppose a peaceful empty universe devoid of suffering is better than a world filled with unremitting agony. Yet inside the empty universe, *nobody exists* to admire or favor its peacefulness!',
    mechanism:
      'Bykvist (2009) formulates the "No Good Fit" challenge: if X being good requires that one ought/has reason to favor X *given that X obtains* (or within the world of X), then states like "there are no valuers" or "I am entirely solitary and unremembered" cannot co-exist with someone having a fitting pro-attitude toward them—yielding false verdicts on valuable non-sentient or extinction-contrast states.',
    nuanceAndEdgeCases:
      'FA defenders adjust the modal index: favoring X need not occur *inside* the world where X obtains; an evaluator in our actual/external deliberative standpoint has fitting reason to prefer or wish for X counterfactually (e.g., preferring "no suffering world" over "pure agony world" when choosing which world to bring about). Still, subtle variants arise when X is "no attitudes ever existed anywhere, including counterfactual contemplation."',
    argueAndTeachPlaybook:
      'Put the Empty World vs. Torture World choice on the board: "If good means \'fitting to admire when present,\' how can an empty world outrank a torture world?" Watching students realize the *standpoint* of fittingness sits outside the evaluated state teaches modal-index precision.',
    linkedConceptIds: [
      'fitting-attitude-buck-passing',
      'wrong-kind-of-reasons',
      'object-given-vs-state-given-reasons',
    ],
    linkedSuiteIds: ['ethics', 'logic', 'metaphysics'],
    primarySource: 'Krister Bykvist, "No Good Fit: On the Fitting-Attitude Analysis of Value" (2009)',
    recallAnchor: 'Empty peaceful worlds contain no valuers—forcing external standpoint indexing in FA.',
  },
  {
    id: 'ronnow-rasmussen-personal-value-for',
    name: 'Rønnow-Rasmussen on Personal Value ("Good For")',
    tier: 'Advanced',
    subfield: SF.FA,
    definition:
      'Toni Rønnow-Rasmussen’s fitting-attitude analysis of *personal value* ("X is good for person A") via attitudes that are fitting specifically *for A’s sake*.',
    intuitiveAnalogy:
      'Saying clean water is "good for Maya" isn’t saying "the cosmos likes Maya’s hydration" (impersonal good) nor merely "Maya’s body works better like a tuned engine" (attributive); it means we have reason to favor clean water *for Maya’s own sake*.',
    mechanism:
      'In Personal Value (2011), Rønnow-Rasmussen bridges FA theory and prudential value by distinguishing *impersonal* final value (fitting to favor simpliciter) from *personal* final value (fitting to favor *for the sake of* a particular person A). Thus "good for A" preserves normativity while escaping Moorean skepticism (which struggled to explain how relational "good for" relates to absolute "good").',
    nuanceAndEdgeCases:
      'Compare Rønnow-Rasmussen’s *FA* account of "good for A" with Stephen Darwall’s *rational care* theory (well-being is what someone who cares for A for A’s sake has reason to want for A) and Richard Kraut’s *flourishing* view (good-for is developmental suitability, like sunlight for an oak). Rønnow-Rasmussen’s model handles *both* agent-neutral reasons to care for Maya and Maya’s special non-well-being interests.',
    argueAndTeachPlaybook:
      'Recall Moore’s notorious claim in Principia Ethica (§59) that "good for me" is incoherent ("my own good" must just mean "good absolutely happening in my vicinity"). Use Rønnow-Rasmussen & Darwall to show how contemporary FA heals Moore’s blind spot.',
    linkedConceptIds: [
      'darwall-rational-care-welfare',
      'fitting-attitude-buck-passing',
      'geach-thomson-attributive-good',
    ],
    linkedSuiteIds: ['ethics', 'recent-philosophy'],
    primarySource: 'Toni Rønnow-Rasmussen, Personal Value (2011)',
    recallAnchor: 'Personal value ("good for A") = fitting to favor specifically *for A’s sake*.',
  },
  {
    id: 'hierarchical-buck-passing-critique',
    name: 'Buck-Passing vs. The "Redundancy / Double-Counting" Problem',
    tier: 'Advanced',
    subfield: SF.FA,
    definition:
      'Scanlon’s central argument for Buck-Passing—that calling an object "good" adds no extra independent reason alongside its good-making features—and the major objections alleging buck-passing fails for thick values, non-instrumental ends, or teleological direction.',
    intuitiveAnalogy:
      'When a chef praises a soup as "delicious" because of its crisp broth and balanced herbs, "deliciousness" doesn’t sit in the bowl as a fourth spice giving you an *additional* reason to eat it.',
    mechanism:
      'Scanlon argues that if "being good" were a separate reason-giving property alongside "pleasurable, insightful, or noble," it would either be redundant or double-count reasons. Critics (Crisp, Stratton-Lake, Crisp’s "solitary-reason objection," and Väyrynen) object that sometimes goodness *itself* acts as a weighty unifying summary, or that certain features give reasons to desire/protect *only* because they make something good ("value-first" direction, like beauty giving reasons to admire).',
    nuanceAndEdgeCases:
      'Watch Roger Crisp’s "hedonic buck-passing" challenge: why does intense pleasure give you a reason to seek it? A Moorean or value-realist answers "Because pleasure is *good*!" Scanlon must say "Because of its felt enjoyable character *itself*, not its goodness"—which critics think leaves out why pleasantness justifies pursuit in the first place.',
    argueAndTeachPlaybook:
      'Stage the Scanlon vs. Crisp showdown: ask the room, "Do you take aspirin because pain hurts, or because pain is *bad*?" Scanlon wins with "because it hurts!"—then press Crisp’s reply: "Why does hurting justify avoidance while feeling warmth doesn’t, unless hurting bears negative evaluative significance?"',
    linkedConceptIds: [
      'fitting-attitude-buck-passing',
      'wrong-kind-of-reasons',
      'object-given-vs-state-given-reasons',
    ],
    linkedSuiteIds: ['ethics', 'aesthetics'],
    primarySource: 'T. M. Scanlon, What We Owe to Each Other (1998), Ch. 2; Roger Crisp, Reasons and the Good (2006)',
    recallAnchor: 'Scanlon: goodness adds no fourth spice; Critics: value explains why natural features justify favoring.',
  },
  {
    id: 'frankfurt-volitional-caring-constitutive',
    name: 'Frankfurt’s Volitional Caring & Source of Value',
    tier: 'Intermediate',
    subfield: SF.FA,
    definition:
      'Harry Frankfurt’s thesis inverting objectivism: in foundational personal loves (such as loving one’s child or cherished vocation), caring and loving actively *create* value and reasons rather than merely tracking antecedent objective worth.',
    intuitiveAnalogy:
      'A parent doesn’t inspect nursery rankings to check whether their baby scores higher in cosmic intrinsic worth than another child before deciding to love them; rather, the love itself makes that child’s well-being non-negotiably valuable and reason-giving.',
    mechanism:
      'In The Reasons of Love (2004), Frankfurt posits *volitional necessity*: what we fundamentally care about (second-order identification with our guiding cares) determines what counts as important to us and supplies final ends without needing prior impartial justification.',
    nuanceAndEdgeCases:
      'Critics (Susan Wolf in Meaning in Life and Why It Matters) push back with the "Blob" or Sisyphus objection: caring passionately about counting blades of grass or rolling a stone doesn’t automatically make a life meaningful—true meaningfulness requires subjective caring ("being gripped") meeting *objective worthiness* ("something worthy of love"). Thus Frankfurt must either accept extreme voluntarism or incorporate minimal objective constraints.',
    argueAndTeachPlaybook:
      'Pair Frankfurt with Wolf in every classroom discussion of meaning and love: "Frankfurt nails why personal love isn’t based on cosmic merit badges; Wolf prevents him from saying counting floor tiles becomes deeply valuable just because someone obsessively cares about it."',
    linkedConceptIds: [
      'chang-hybrid-voluntarism',
      'darwall-rational-care-welfare',
      'fitting-attitude-buck-passing',
    ],
    linkedSuiteIds: ['ethics', 'recent-philosophy'],
    primarySource: 'Harry Frankfurt, The Reasons of Love (2004); Susan Wolf, Meaning in Life and Why It Matters (2010)',
    recallAnchor: 'Frankfurt: love generates reasons; Wolf adds objective worthiness constraint.',
  },

  // ================= SUBFIELD 4: PRUDENTIAL VALUE & WELL-BEING =================
  {
    id: 'aristotle-eudaimonia-teleion-autarkes',
    name: 'Aristotle’s Eudaimonia: Teleion, Autarkes & Ergon',
    tier: 'Basic',
    subfield: SF.WELLBEING,
    definition:
      'Aristotle’s perfectionist-functional conception of the highest human good (eudaimonia) as rational activity of the soul in accordance with complete virtue over a complete life, marked by finality (teleion) and self-sufficiency (autarkes).',
    intuitiveAnalogy:
      'Just as a great harpist isn’t a harp sitting idle in a museum case, human flourishing isn’t a passive trophy or mood—it is playing the human instrument skillfully across an entire life-symphony with friends and resources.',
    mechanism:
      'In Nicomachean Ethics I.7, Aristotle eliminates wealth (purely instrumental), honor (dependent on bestowers), and passive pleasure (brutish) using two formal criteria: *most complete/final* (chosen always for itself, never for another) and *self-sufficient* (making life desirable and lacking nothing—expressly inclusive of family, friends, and polis). He then applies the *ergon* (function) argument to locate human flourishing in virtuous practical and contemplative activity.',
    nuanceAndEdgeCases:
      'Two classic scholarly tensions: (1) *Dominant vs. Inclusive* readings—Book I treats eudaimonia as an inclusive whole of moral and intellectual virtues plus external goods, whereas Book X.7–8 treats theoretical contemplation (*theōria*) as the supreme divine element; (2) *Moral vulnerability*—because eudaimonia requires active exercise and minimal fortune (Priam test, EN I.10), Aristotle denies a virtuous person being tortured on the rack can flourish fully, sparking the famous break with Stoicism.',
    argueAndTeachPlaybook:
      'Immediately crush the #1 student error: "self-sufficient (autarkes)" does NOT mean lonely hermit! Quote EN 1097b8–11 directly: humans are political animals, so self-sufficiency explicitly includes parents, spouse, children, friends, and fellow citizens.',
    linkedConceptIds: [
      'stoic-kalon-vs-proegmena',
      'kraut-developmentalism-flourishing',
      'purusartha-caturvarga-hierarchy',
    ],
    linkedSuiteIds: ['western-philosophy', 'ethics'],
    primarySource: 'Aristotle, Nicomachean Ethics I.1–10 & X.6–8',
    recallAnchor: 'Most final (teleion) + inclusive self-sufficient (autarkes) + virtuous soul-activity.',
  },
  {
    id: 'epicurus-katastematic-hedonism',
    name: 'Epicurus’s Katastematic Hedonism & Desire Taxonomy',
    tier: 'Basic',
    subfield: SF.WELLBEING,
    definition:
      'Epicurus’s sober, minimalist hedonism identifying the highest good (summum bonum) not with intense kinetic stimulation but with *katastematic* (static) equilibrium: bodily painlessness (aponia) and mental tranquility (ataraxia).',
    intuitiveAnalogy:
      'Most people mistake pleasure for turning the stereo louder; Epicurus treats pleasure like silencing static and hunger—once pain and anxiety reach zero, pleasure hits its natural ceiling and cannot increase, only vary.',
    mechanism:
      'Epicurus divides desires into three classes: (1) natural and necessary (water, simple food, shelter, philosophy, friendship), (2) natural and unnecessary (luxury gourmet banquets), and (3) unnatural and empty (*kenodoxia*: fame, limitless wealth, political power, fear of death/gods). Pruning away empty desires maximizes katastematic *aponia* and *ataraxia*.',
    nuanceAndEdgeCases:
      'Epicurus radically diverges from Cyrenaic hedonists (Aristippus), who valued intense bodily kinetic thrills in the present moment. In Principal Doctrine 18, Epicurus insists pleasure has a strict upper limit once all pain from need is removed—so bread and cheese provide as much total hedonic ceiling as royal feasts, while avoiding next-day indigestion and political anxiety.',
    argueAndTeachPlaybook:
      'Start by reading aloud Epicurus’s own defense from *Letter to Menoeceus* ("not drinking bouts and revelries... but sober reasoning"): students expect decadent gluttony and discover philosophical ascetic-friendly minimalism.',
    linkedConceptIds: [
      'aristotle-eudaimonia-teleion-autarkes',
      'mill-crisp-qualitative-hedonic-tone',
      'feldman-desert-adjusted-hedonism',
    ],
    linkedSuiteIds: ['philosophical-schools', 'western-philosophy'],
    primarySource: 'Epicurus, Letter to Menoeceus 127–132 & Principal Doctrines 3, 18, 29',
    recallAnchor: 'Ceiling of pleasure = aponia + ataraxia; prune empty desires (kenodoxia).',
  },
  {
    id: 'mill-crisp-qualitative-hedonic-tone',
    name: 'Mill’s Qualitative Hedonism & Crisp’s Hedonic Tone',
    tier: 'Basic',
    subfield: SF.WELLBEING,
    definition:
      'The qualitative refinement of classical quantitative hedonism—J. S. Mill ranking higher intellectual/moral pleasures via competent judges, and Roger Crisp uniting diverse pleasures under a single felt "hedonic tone."',
    intuitiveAnalogy:
      'Bentham measures pleasure like pouring identical scoops of water into a bucket; Mill insists crystal spring water differs qualitatively from swamp water, while Crisp asks what "wetness" unites poetry, espresso, and friendship.',
    mechanism:
      'In Utilitarianism Ch. 2, Mill breaks Bentham’s pure quantity model ("better to be Socrates dissatisfied than a fool satisfied"), appealing to competent judges acquainted with both sensory and intellectual joys. In Reasons and the Good (2006), Roger Crisp solves the *Heterogeneity Problem* (Sidgwick’s worry that reading Plato and eating gelato share no single localized sensation) by proposing *hedonic tone*: a common felt "feeling good" determinable realized across diverse determinate experiences.',
    nuanceAndEdgeCases:
      'G. E. Moore famously criticized Mill for inconsistently sneaking non-hedonic value (dignity/nobility) into "higher quality," violating pure hedonism. Crisp replies that *nobility* or *achievement* can act as an *intrinsic intensifier* of pleasure’s quality/enjoyableness, or else forces "enjoyable-value" pluralism where pleasure isn’t strictly quantitative.',
    argueAndTeachPlaybook:
      'Test Mill’s competent-judge standard in class: "If Socrates hasn’t genuinely lived as a contented pig, is he really a competent judge of both? And if someone prefers video games to Shakespeare after reading both, does Mill dismiss them as a \'fool\' circularly?" That sparks instant debate.',
    linkedConceptIds: [
      'epicurus-katastematic-hedonism',
      'feldman-desert-adjusted-hedonism',
      'nozick-parfit-welfare-triad',
    ],
    linkedSuiteIds: ['ethics', 'philosophical-schools'],
    primarySource: 'J. S. Mill, Utilitarianism (1861), Ch. 2; Roger Crisp, Reasons and the Good (2006), Ch. 4',
    recallAnchor: 'Mill: quality > quantity via competent judges; Crisp: common felt hedonic tone defeats heterogeneity.',
  },
  {
    id: 'nozick-parfit-welfare-triad',
    name: 'Parfit’s Welfare Triad & Nozick’s Experience Machine',
    tier: 'Basic',
    subfield: SF.WELLBEING,
    definition:
      'Derek Parfit’s canonical three-way map of theories of individual well-being (Hedonism, Desire-Fulfillment, Objective List) alongside Robert Nozick’s Experience Machine counterexample to internal mental-state accounts.',
    intuitiveAnalogy:
      'Imagine three scorecards for a good life: (1) How good does it *feel* inside? (Hedonism); (2) Did you *get* what you actually wanted in reality? (Desire); (3) Did your life realize objectively valuable things like love, truth, and mastery? (Objective List).',
    mechanism:
      'In Reasons and Persons Appendix I, Parfit separates subjective feeling (Hedonism), world-involving preference satisfaction (Desire-Fulfillment, including *success theories* limited to desires about one’s own life), and attitude-independent goods (Objective List). Nozick’s Experience Machine shows why most refuse permanent virtual bliss: we want to *actually do* actions, *be* genuine agents, and *connect* with reality beyond simulated qualia.',
    nuanceAndEdgeCases:
      'Recent X-Phi and philosophical defenses (Felipe De Brigard’s "reverse Experience Machine," Feldman, Crisp) object that refusal stems from status-quo bias, suspicion of machine failure, or leaving loved ones behind—when told *you are already inside* a machine and unplugging returns you to a bleak grey life, many refuse to unplug! Additionally, unconstrained Desire-Fulfillment fails Parfit’s "Stranger on a Train" case (satisfying a passing desire that a stranger recovers secretly does not improve *your* well-being).',
    argueAndTeachPlaybook:
      'Run De Brigard’s reversal right after Nozick’s original prompt: watching half the class hesitate to unplug exposes status-quo bias, forcing sharper defenses of objective reality and genuine agency.',
    linkedConceptIds: [
      'sumner-authentic-happiness',
      'feldman-desert-adjusted-hedonism',
      'darwall-rational-care-welfare',
    ],
    linkedSuiteIds: ['ethics', 'recent-philosophy', 'emerging-philosophy'],
    primarySource: 'Robert Nozick, Anarchy, State, and Utopia (1974), pp. 42–45; Derek Parfit, Reasons and Persons (1984), App. I',
    recallAnchor: 'Parfit Triad: Hedonism / Desire / Objective List; Nozick: agency & reality beat simulated qualia.',
  },
  {
    id: 'feldman-desert-adjusted-hedonism',
    name: 'Feldman’s Attitudinal & Desert-Adjusted Hedonism',
    tier: 'Intermediate',
    subfield: SF.WELLBEING,
    definition:
      'Fred Feldman’s twin revisions of classical hedonism: replacing raw sensory feelings with propositional *attitudinal* pleasure ("being pleased that p") and weighting pleasure’s intrinsic value by truth and moral desert.',
    intuitiveAnalogy:
      'A proud parent reading a graduation letter feels deep joy with zero bodily tingle (attitudinal pleasure)—while a sadist enjoying torture or a fool living in a fake VR illusion gets their pleasure score sharply discounted or inverted.',
    mechanism:
      'In Pleasure and the Good Life (2004), Feldman tackles Moore’s "Heap of Filth," "Sadist," and Nozick’s Experience Machine while keeping pleasure as the *sole basic intrinsic value bearer*. Under *Truth-Adjusted* and *Desert-Adjusted* Intrinsic Attitudinal Hedonism (DAIAH), pleasure taken in a true or worthy/deserved state of affairs gains enhanced intrinsic value, whereas pleasure taken in falsehoods or undeserved harm is deflated—or turns intrinsically negative.',
    nuanceAndEdgeCases:
      'Critics ask: once Feldman lets *truth* and *desert* drastically alter (and even flip negative) the intrinsic value of pleasures, hasn’t he quietly abandoned hedonism for a Moorean/Rossian pluralism? Feldman responds precisely: truth and desert never possess intrinsic value *by themselves* without pleasure (unlike Moore/Ross)—they function purely as *axiological modifiers* upon pleasure, the sole bearer.',
    argueAndTeachPlaybook:
      'Use the *bearer vs. modifier* distinction to unlock advanced value theory: "Feldman insists only pleasure is on the ballot for bearer of value; desert just acts as the multiplier coefficient on that ballot."',
    linkedConceptIds: [
      'mill-crisp-qualitative-hedonic-tone',
      'nozick-parfit-welfare-triad',
      'chisholm-defeat-and-intensification',
    ],
    linkedSuiteIds: ['ethics', 'recent-philosophy'],
    primarySource: 'Fred Feldman, Pleasure and the Good Life (2004), Chs. 4–6',
    recallAnchor: 'Attitudinal ("pleased that p") + truth/desert modifiers keep pleasure as sole value-bearer.',
  },
  {
    id: 'sumner-authentic-happiness',
    name: 'Sumner’s Authentic Happiness & Resonance Constraint',
    tier: 'Intermediate',
    subfield: SF.WELLBEING,
    definition:
      'L. W. Sumner’s subjectivist welfare theory holding that well-being consists in *authentic happiness* (cognitive-affective life-satisfaction that is both factually informed and autonomously formed).',
    intuitiveAnalogy:
      'Two requirements keep welfare anchored to *your* own life without collapsing into delusion: it must resonate with your own genuine endorsement (not imposed from outside), yet cannot rest on systematic lies or brainwashing.',
    mechanism:
      'In Welfare, Happiness, and Ethics (1996), Sumner argues every purely objective list violates the *internalism / resonance constraint*: nothing can make *my* life go better for me if it leaves me cold and alienated. Yet bare happiness fails on Nozick’s Experience Machine and Sen’s adaptive "happy slave." Sumner therefore filters life-satisfaction through two authenticity tests: epistemic reliability (non-deception) and autonomy (freedom from manipulative indoctrination).',
    nuanceAndEdgeCases:
      'Ask carefully: does Sumner require you to know *every* trivial truth (e.g., whether a distant acquaintance quietly dislikes you)? No—Sumner restricts the information filter to deception/ignorance *relevant* to the grounds of your satisfaction (e.g., thinking your spouse loves you when they despise you). Also, critics note that if *reality* matters independently via the information test, objective elements subtly re-enter through the back door.',
    argueAndTeachPlaybook:
      'Contrast Sumner directly with Parfit’s Objective List: "Suppose an objectively great symphony makes someone miserable—does forcing them into season tickets boost *their* well-being?" Sumner’s *resonance constraint* cleanly defends subjectivism before tightening it with authenticity.',
    linkedConceptIds: [
      'nozick-parfit-welfare-triad',
      'darwall-rational-care-welfare',
      'kraut-developmentalism-flourishing',
    ],
    linkedSuiteIds: ['ethics', 'political-philosophy'],
    primarySource: 'L. W. Sumner, Welfare, Happiness, and Ethics (1996), Chs. 6–7',
    recallAnchor: 'Welfare = subjective life-satisfaction + informedness + autonomy.',
  },
  {
    id: 'darwall-rational-care-welfare',
    name: 'Darwall’s Rational Care Theory of Welfare',
    tier: 'Advanced',
    subfield: SF.WELLBEING,
    definition:
      'Stephen Darwall’s relational, norm-based theory of well-being: what is good *for* someone (their welfare) is what someone who cares sympathetically *for them for their own sake* has reason to desire for them.',
    intuitiveAnalogy:
      'Instead of asking "What ticks off boxes inside S’s brain?", ask "If you deeply, rationally loved S for S’s own sake, what would you earnestly hope and work for S’s life to contain?"',
    mechanism:
      'In Welfare and Rational Care (2002), Darwall dissolves the puzzle of how *welfare* connects to *reasons* (bypassing Aristotle’s/Moore’s metaphysical gap). Loving/caring for a person involves a direct normative stance toward their flourishing; thus prudential value ("good for S") is grounded in *rational sympathetic care*, explaining why genuine engagement with worthwhile activities and authentic relationships—not mere simulated pleasure—figures centrally in what a caring friend wants for you.',
    nuanceAndEdgeCases:
      'Darwall neatly splits *welfare value* (what benefits S out of care for S) from *merit/excellence/perfectionist value* (admirable artistic genius that destroys S’s health or happiness—something you admire *impersonally*, yet might hesitate to wish upon a friend out of care for S). Compare closely with Rønnow-Rasmussen’s *Personal Value*: Darwall anchors welfare specifically in *care*, whereas Rønnow-Rasmussen generalizes to any fitting pro-attitude "for S’s sake."',
    argueAndTeachPlaybook:
      'Teach Darwall’s sharpest diagnostic contrast: "Van Gogh’s paintings hold colossal *aesthetic/impersonal* value, yet rational care wouldn’t wish Van Gogh’s agonizing mental suffering upon a friend just to produce masterpieces." That sharply isolates prudential welfare from perfectionist/aesthetic value.',
    linkedConceptIds: [
      'ronnow-rasmussen-personal-value-for',
      'fitting-attitude-buck-passing',
      'sumner-authentic-happiness',
    ],
    linkedSuiteIds: ['ethics', 'recent-philosophy'],
    primarySource: 'Stephen Darwall, Welfare and Rational Care (2002)',
    recallAnchor: 'Good for S = what one who rationally cares for S for S’s sake has reason to want for S.',
  },
  {
    id: 'kraut-developmentalism-flourishing',
    name: 'Kraut’s Developmentalism & Aristotelian Good-For',
    tier: 'Intermediate',
    subfield: SF.WELLBEING,
    definition:
      'Richard Kraut’s neo-Aristotelian *developmentalism*: what is good for a living being (plant, animal, or human) is flourishing through the healthy growth and exercise of its natural cognitive, affective, social, and physical capacities.',
    intuitiveAnalogy:
      'We know without asking a sapling’s opinion that sunlight and deep soil are good *for* an oak tree; Kraut extends that same biological-developmental grammar to human cognitive, emotional, and social powers.',
    mechanism:
      'In What Is Good and Why (2007), Kraut bridges "good for an oak" and "good for a human," arguing that humans flourish by developing and actively exercising their characteristic physical, perceptual, intellectual, and affective capacities in socially connected ways—while rejecting G. E. Moore’s impersonal "good simpliciter" (claiming goodness is fundamentally *relational* good-for, plus moral rightness).',
    nuanceAndEdgeCases:
      'Two critical pressure points on Kraut: (1) *Alienation / Resonance*—what if an agent finds genuine happiness in quiet simplicity rather than cultivating every possible high capacity? Kraut answers that flourishing admits plural paths, not an athletic perfectionist checklist; (2) *Natural vs. Evil Capacities*—humans also possess capacities for cruelty and domination, forcing Kraut to add normative filters determining which capacities genuinely constitute flourishing rather than pathology.',
    argueAndTeachPlaybook:
      'Use Kraut to counter Moorean mystery: "Start from oak trees and dogs, where \'good for X\' is obviously objective yet non-mysterious, then ask what changes—and what stays grounded—when X is a linguistic, social human being."',
    linkedConceptIds: [
      'aristotle-eudaimonia-teleion-autarkes',
      'geach-thomson-attributive-good',
      'darwall-rational-care-welfare',
    ],
    linkedSuiteIds: ['ethics', 'western-philosophy'],
    primarySource: 'Richard Kraut, What Is Good and Why: The Ethics of Well-Being (2007)',
    recallAnchor: 'Good-for = flourishing via healthy growth & exercise of natural species capacities.',
  },
  {
    id: 'velleman-narrative-shape-well-being',
    name: 'Velleman on Narrative Shape & Lifetime Well-Being',
    tier: 'Advanced',
    subfield: SF.WELLBEING,
    definition:
      'J. David Velleman’s thesis that the overall prudential value of a life depends irreducibly on its *narrative trajectory* (upward redemption vs. tragic decline), refuting additive summation of momentary welfare slices.',
    intuitiveAnalogy:
      'Two 200-page novels containing the exact same number of joyful paragraphs and tragic paragraphs do not have equal artistic worth if Novel A moves from struggle to triumph while Novel B collapses from brilliance into ruin.',
    mechanism:
      'Expanding Brentano’s *bonum progressionis* and Michael Slote’s time-preference examples in "Well-Being and Time" (1991), Velleman contrasts Life 1 (struggling early marriage followed by steady mutual love) with Life 2 (blissful honeymoon decaying into bitter alienation), holding momentary pleasure-pain totals constant. Because later events *retrospectively alter the narrative meaning* of earlier struggles (making early setbacks worthwhile learning rather than wasted misery), lifetime welfare is non-additive.',
    nuanceAndEdgeCases:
      'Do not confuse Velleman’s narrative shape with *Daniel Kahneman’s* psychological "peak-end bias" (a descriptive memory flaw where subjects judge colonoscopy discomfort mainly by its peak and ending). Velleman proposes an *objective normative structure* of diachronic selfhood and narrative meaning across the *entire* life trajectory, not a cognitive illusion about memory.',
    argueAndTeachPlaybook:
      'Draw two mirror-image graphs on the board (ascending diagonal vs. descending diagonal, identical area under the curve): "Economists say area under the curve = total lifetime utility. Brentano and Velleman ask why almost nobody chooses the descending life."',
    linkedConceptIds: [
      'moore-organic-unities',
      'carlson-additive-separability-limits',
      'nozick-parfit-welfare-triad',
    ],
    linkedSuiteIds: ['ethics', 'recent-philosophy'],
    primarySource: 'J. David Velleman, "Well-Being and Time" (1991, Philosophical Review)',
    recallAnchor: 'Ascending narrative redeems early hardship; lifetime well-being != integral of momentary slices.',
  },
  {
    id: 'sidgwick-dualism-practical-reason',
    name: 'Sidgwick’s Dualism of Practical Reason',
    tier: 'Intermediate',
    subfield: SF.THICK,
    definition:
      'Henry Sidgwick’s unsettling conclusion in The Methods of Ethics that two equally self-evident axioms of practical reason—Rational Egoism (my own greatest good) and Universalistic Utilitarianism (greatest universal good)—stand in irreconcilable deadlock when self-interest and impartiality collide.',
    intuitiveAnalogy:
      'Practical reason tries to serve two equally undeniable judges on the bench: one commands "Do not sacrifice your entire lifelong good for strangers," while the other commands "Your good matters no more than any stranger’s"—and neither outranks the other.',
    mechanism:
      'In Book III Ch. 13 and the Concluding Chapter of The Methods of Ethics (7th ed., 1907), Sidgwick establishes three axioms: Justice, Prudence (equal concern for all parts of one’s own conscious life), and Rational Benevolence (adopting the "Point of View of the Universe"). Yet Sidgwick sees no rational way to prove to a consistent egoist that they must sacrifice net personal happiness for universal happiness without an unverified postulate of cosmic/theological harmony.',
    nuanceAndEdgeCases:
      'Sidgwick explicitly distinguishes *Psychological Hedonism* (false descriptive claim that humans only desire their own pleasure) from *Ethical Hedonism*—and within the latter splits *Egoistic* from *Universalistic* hedonism. Notice how Sidgwick anticipates 20th-century axiological debates: Parfit devotes Part II of *Reasons and Persons* to trying to bridge Sidgwick’s Dualism via Reductionism about personal identity!',
    argueAndTeachPlaybook:
      'Frame Sidgwick’s Concluding Chapter as the dramatic cliffhanger of modern axiology: "Sidgwick didn’t think egoists are *stupid*—he feared reason itself splits into two rival rationalities unless personal identity or cosmic order rescues impartiality."',
    linkedConceptIds: [
      'parfit-non-identity-problem',
      'mill-crisp-qualitative-hedonic-tone',
      'anderson-expressive-value-pluralism',
    ],
    linkedSuiteIds: ['ethics', 'western-philosophy', 'recent-philosophy'],
    primarySource: 'Henry Sidgwick, The Methods of Ethics (1907, 7th ed.), Bk. III Ch. 13 & Concluding Chapter',
    recallAnchor: 'Egoism vs. Point of View of the Universe = deadlock of practical reason.',
  },

  // ================= SUBFIELD 5: COMPARABILITY, PARITY & INCOMMENSURABILITY =================
  {
    id: 'raz-constitutive-incommensurability',
    name: 'Raz’s Constitutive Incommensurability',
    tier: 'Intermediate',
    subfield: SF.PARITY,
    definition:
      'Joseph Raz’s thesis that certain personal bonds and sacred commitments (like friendship or parenthood) *constitutively depend* on refusing to treat them as exchangeable against cash or mere utility.',
    intuitiveAnalogy:
      'Asking a parent "How many million dollars would make selling your child rationally comparable?" isn’t merely getting the exchange rate wrong—accepting that a price *even makes sense* disqualifies you from authentic parenthood.',
    mechanism:
      'In The Morality of Freedom (1986), Ch. 13, Raz introduces *incommensurability* (for Raz, meaning *incomparability*: neither better, worse, nor equal) alongside *constitutive incommensurability*: refusing to rank money against friendship isn’t an epistemic shortcoming; the very social/normative existence of deep friendship requires believing money and friendship cannot be traded off on a common scale.',
    nuanceAndEdgeCases:
      'Observe the strict terminological evolution from Raz (1986) to Ruth Chang (1997/2002): Raz often used "incommensurable" and "incomparable" interchangeably, arguing that hard career/value choices fall into *incomparability* ("reason runs out"). Chang sharpens the terminology: *incommensurability* = no common cardinal unit of measure; *incomparability* = no comparative relation holds; and *parity* recovers comparability even under incommensurability!',
    argueAndTeachPlaybook:
      'Run Raz’s "Friend vs. $100,000" diagnostic: "Why does even *considering* whether $5 million makes betraying a friend a close call show you never understood friendship?" That illustrates *constitutive* incommensurability vividly.',
    linkedConceptIds: [
      'chang-parity',
      'anderson-expressive-value-pluralism',
      'chang-hybrid-voluntarism',
    ],
    linkedSuiteIds: ['ethics', 'political-philosophy'],
    primarySource: 'Joseph Raz, The Morality of Freedom (1986), Ch. 13',
    recallAnchor: 'Refusing cash-vs-friendship comparisons is constitutive of having genuine friendship.',
  },
  {
    id: 'rabinowicz-supervaluation-parity-model',
    name: 'Rabinowicz’s Interval & Permissible-Orderings Model of Parity',
    tier: 'Expert',
    subfield: SF.PARITY,
    definition:
      'Wlodek Rabinowicz’s formal fitting-attitude model representing parity and incomparability via a set K of admissible preference orderings (or multi-dimensional weightings).',
    intuitiveAnalogy:
      'Think of comparing Mozart and Michelangelo across a panel of equally rational, unbiased evaluative standards: every permissible weighing agrees Mozart beats Salieri, while permissible weightings flip between Mozart and Michelangelo—proving they are on a par.',
    mechanism:
      'In "Value Relations" (2008), Rabinowicz models the space of permissible evaluative rankings K (each member ordering in K consistent and transitive): (1) A is *better than* B iff A > B in *every* ordering in K; (2) A is *equally good* as B iff A ~ B in *every* ordering in K; (3) A and B are *on a par* iff some ordering in K ranks A > B while another ranks B > A (making preferring either permissible); and (4) *incomparable* iff persistent preference gaps exist across K.',
    nuanceAndEdgeCases:
      'Notice the crucial formal elegance of Rabinowicz’s framework: each individual permissible ordering inside K obeys standard completeness/transitivity, yet the *overall* value relation generated across K satisfies Chang’s four-way taxonomy (better, worse, equal, par) plus incomparability—and naturally predicts the Small Improvement Argument (adding $1,000 to Career A still leaves admissible artistic-weighted rankings preferring Career B).',
    argueAndTeachPlaybook:
      'Use Rabinowicz whenever formal economists dismiss parity as "illogical hand-waving": draw a 3-row matrix of admissible weightings K showing that universal agreement = better/equal, while principled disagreement across K = parity—completely mathematically clean.',
    linkedConceptIds: [
      'chang-parity',
      'chang-hybrid-voluntarism',
      'fitting-attitude-buck-passing',
    ],
    linkedSuiteIds: ['logic', 'ethics'],
    primarySource: 'Wlodek Rabinowicz, "Value Relations" (2008, Theoria)',
    recallAnchor: 'All K say A>B = better; some K say A>B and some B>A = parity.',
  },
  {
    id: 'chang-hybrid-voluntarism',
    name: 'Chang’s Hybrid Voluntarism & Will-Based Reasons',
    tier: 'Expert',
    subfield: SF.PARITY,
    definition:
      'Ruth Chang’s theory of practical agency explaining how rational agents resolve choices under parity: objective *given reasons* establish parity, and the agent then exercises agency by committing (*will-based reasons*) to one path.',
    intuitiveAnalogy:
      'Objective given reasons get you to the fork in the road between law and philosophy and tell you "Neither dominates; both are on a par." Your act of staking your identity ("I put my whole will behind philosophy") creates a new tie-breaking reason for *you*.',
    mechanism:
      'In "Grounding Practical Normativity: Going Hybrid" (2013), Chang rejects both pure realism (which leaves agents stuck like Buridan’s Ass when given reasons tie/par) and extreme existentialist voluntarism (Sartre’s view that sheer choice makes cruelty as good as kindness). On Chang’s *hybrid* view, objective *given reasons* set the strict normative perimeter—limiting parity zones—within which *will-based reasons* generated by commitment make one option all-things-considered justified for the agent.',
    nuanceAndEdgeCases:
      'Contrast Chang sharply with standard Buridan’s Ass ties: in a Buridan tie between two identical bales of hay, flipping a coin breaks indifference arbitrarily without creating deeper normative identity. Under parity between monumental life vocations, commitment doesn’t pretend A was objectively better all along—it self-constitutes normative allegiance.',
    argueAndTeachPlaybook:
      'Ask students: "When faced with two deeply meaningful careers on a par, should you flip a coin?" Use Chang’s *will-based reasons* to explain why existential commitment differs from a random coin toss *without* falling into "anything goes" relativism.',
    linkedConceptIds: [
      'chang-parity',
      'frankfurt-volitional-caring-constitutive',
      'rabinowicz-supervaluation-parity-model',
    ],
    linkedSuiteIds: ['ethics', 'recent-philosophy', 'philosophical-schools'],
    primarySource: 'Ruth Chang, "Grounding Practical Normativity: Going Hybrid" (2013)',
    recallAnchor: 'Given reasons leave parity open; commitment creates will-based reasons inside that zone.',
  },
  {
    id: 'temkin-spectrum-intransitivity',
    name: 'Temkin’s Spectrum Arguments & Essentially Comparative View',
    tier: 'Advanced',
    subfield: SF.PARITY,
    definition:
      'Larry Temkin’s argument that across massive trade-offs in quality, duration, or number (such as agonizing pain vs. vast quantities of trivial hangnails), "all-things-considered better than" can violate transitivity.',
    intuitiveAnalogy:
      'Trading two years of brutal torture for ten thousand years of moderate headaches looks acceptable; iterating step by step reaches trading torture for a cosmic ocean of trivial mosquito bites—forcing either absurd aggregation or rejecting transitivity.',
    mechanism:
      'In Rethinking the Good (2012), Temkin constructs *Spectrum Arguments* (following Rachels and Parfit) showing three axioms collide: (1) Extreme torture is worse than a vast population of mild hangnails/mosquito bites; (2) Mild trade-offs along each small step (e.g., 2 years pain worse than 20 years slightly lesser pain) seem compulsory; (3) "Better than" is transitive. Temkin defends the *Essentially Comparative View*: which evaluative factors matter—and with what weight—varies depending on *which two alternatives* are currently being compared.',
    nuanceAndEdgeCases:
      'Notice the sharp divide between Temkin and totalist defenders of transitivity like *Alastair Norcross* ("Comparing Harms: Headaches and Human Lives"): Norcross bites the bullet and asserts that yes, enough trivial headaches genuinely are worse than one death or torture! John Broome, conversely, worries that abandoning transitivity destroys rational choice via money-pumps; Temkin replies that money-pumps track *choice*, not impersonal axiological *betterness*.',
    argueAndTeachPlaybook:
      'Set up the three-way collision on the board: "Stepwise moderation + Transitivity => Torture < Mosquito Bites." Make students pick one of the three bullets to bite—Norcross (accept mosquito bites win), Lexical Threshold (deny a small step), or Temkin (abandon transitivity).',
    linkedConceptIds: [
      'parfit-population-axiology',
      'kamm-irrelevant-utilities-principle',
      'carlson-additive-separability-limits',
    ],
    linkedSuiteIds: ['ethics', 'logic', 'recent-philosophy'],
    primarySource: 'Larry Temkin, Rethinking the Good: Moral Ideals and the Nature of Practical Reasoning (2012)',
    recallAnchor: 'Essentially Comparative View: relevant ideals shift with the comparison pair, breaking transitivity.',
  },
  {
    id: 'kamm-irrelevant-utilities-principle',
    name: 'Kamm’s Principle of Irrelevant Utilities',
    tier: 'Advanced',
    subfield: SF.PARITY,
    definition:
      'Frances Kamm’s anti-aggregative distributive principle holding that when equal, monumental stakes (such as saving one life vs. another) are balanced, adding a trivial collateral benefit (like curing a sore throat) is axiologically irrelevant and must not defeat fairness.',
    intuitiveAnalogy:
      'Two patients need the sole life-saving ICU bed. Suppose saving Patient B also happens to clear a third bystander’s mild hiccups. Should the hiccups strip Patient A of a fair 50/50 coin flip?',
    mechanism:
      'In Morality, Mortality Vol. I (1993), Kamm challenges straightforward utilitarian tie-breaking (and Scanlon’s early sore-throat discussion): relative to life-or-death stakes, trivial goods like curing a headache or sore throat count as *irrelevant utilities*. Allowing a sore throat to turn a fair lottery into a 100% vs. 0% verdict fails to treat each endangered person’s equal claim to life with proper respect.',
    nuanceAndEdgeCases:
      'Do NOT confuse Kamm with John Taurek ("Should the Numbers Count?", 1977)! Taurek radically denied that saving five lives is even better than saving one (arguing we should flip a weighted or 50/50 coin because suffering doesn’t aggregate across heads). Kamm *strongly insists* five lives beat one life—she rejects only *trivial* goods overriding equal claims, invoking *Sought-After vs. Irrelevant* goods.',
    argueAndTeachPlaybook:
      'Explicitly contrast Taurek ("5 lives != > 1 life") with Kamm ("5 lives > 1 life, yet 1 life + headache != > 1 life"): this razor separates radical anti-aggregation from nuanced threshold aggregation.',
    linkedConceptIds: [
      'temkin-spectrum-intransitivity',
      'anderson-expressive-value-pluralism',
      'chang-parity',
    ],
    linkedSuiteIds: ['ethics', 'applied-philosophy', 'political-philosophy'],
    primarySource: 'F. M. Kamm, Morality, Mortality Vol. I: Death and Whom to Save from It (1993)',
    recallAnchor: 'Trivial goods (sore throat) cannot override equal life-claims in fair rescue lotteries.',
  },

  // ================= SUBFIELD 6: POPULATION AXIOLOGY & AGGREGATION =================
  {
    id: 'total-vs-average-utilitarianism',
    name: 'Total vs. Average Utilitarianism in Variable Populations',
    tier: 'Basic',
    subfield: SF.POPULATION,
    definition:
      'The fundamental divergence in variable-population axiology between summing total lifetime well-being (Totalism) and maximizing mean per-capita well-being (Averagism).',
    intuitiveAnalogy:
      'Should a university double its size with smart, flourishing students who score 88 instead of the existing elite’s 95? Totalism cheers "more net learning!" while Averagism complains "you dragged down our mean!"',
    mechanism:
      'When population size is fixed, total and average rankings coincide identically. Once choices alter *how many* people exist, Totalism generates Parfit’s Repugnant Conclusion (vast barely-positive Population Z beats high-quality A), while Averagism generates the *Absurd Addition / Hermit Paradox*: adding genuinely ecstatic lives at +90 is condemned as making the world *worse* if the existing cosmic average is +95—and adding a miserable life at -10 to a hellish -50 world counts as an *improvement* because it raises the mean!',
    nuanceAndEdgeCases:
      'Notice the devastating dual asymmetry of Average Utilitarianism: not only does it block adding very happy lives in rich worlds, it implies that in a deeply suffering population, creating *slightly less miserable* net-negative lives is actually good! That is why almost no formal population axiologist accepts pure Averagism unfiltered.',
    argueAndTeachPlaybook:
      'Teach Averagism’s two instant refutations: (1) adding ecstatic lives that sit 1 point below ancient Olympians lowers the average; (2) adding a wretched life of -5 to a -20 world raises the average. Both immediately show why abandoning Totalism isn’t easy.',
    linkedConceptIds: [
      'parfit-population-axiology',
      'blackorby-critical-level-utilitarianism',
      'arrhenius-population-impossibility',
    ],
    linkedSuiteIds: ['ethics', 'recent-philosophy', 'emerging-philosophy'],
    primarySource: 'Derek Parfit, Reasons and Persons (1984), Chs. 17–19; Henry Sidgwick, Methods of Ethics IV.1',
    recallAnchor: 'Totalism triggers Repugnant Z; Averagism blocks happy additions & improves hell via misery.',
  },
  {
    id: 'parfit-non-identity-problem',
    name: 'Parfit’s Non-Identity Problem & Time-Dependence Claim',
    tier: 'Intermediate',
    subfield: SF.POPULATION,
    definition:
      'Derek Parfit’s puzzle showing that major policies or reproductive timing choices determine *which specific individuals* come into existence—meaning reckless policies often harm *no particular future person* if their lives remain worth living.',
    intuitiveAnalogy:
      'If a government drains aquifers recklessly, people alive 150 years later meet different partners and conceive at different seconds; the specific citizens born in 2175 would never have existed under conservation, so conservation wouldn’t have benefited *them*.',
    mechanism:
      'Grounded in the *Time-Dependence Claim* (if any particular person had not been conceived within roughly a month of when they actually were, they would never have existed), Parfit tests pure *person-affecting* ethics ("an outcome can only be worse if it is worse *for* someone"). In both the "14-Year-Old Girl" and "Depletion" cases, the resultant individual has a life worth living and no alternative non-depleted existence—forcing Parfit toward an impersonal or *No-Difference View*.',
    nuanceAndEdgeCases:
      'Beware conflating the Non-Identity Problem (Ch. 16: same population size, *different* numerical individuals, where no one seems harmed) with the Mere Addition / Repugnant Conclusion (Chs. 17–19: *varying* population sizes). Also note contemporary responses: *threshold/deontological harm* accounts (Elizabeth Harman, Seana Shiffrin) argue causing a painful condition still harms even when unavoidable for existence, whereas Parfit himself leans toward impersonal axiology.',
    argueAndTeachPlaybook:
      'Ask students: "If the Depletion policy made 2175 citizens exist with good-enough lives, who exactly has a personal complaint?" Watching the "worse-for-whom?" test break down motivates why impersonal value exists alongside personal welfare.',
    linkedConceptIds: [
      'parfit-population-axiology',
      'benatar-procreative-asymmetry',
      'arrhenius-population-impossibility',
    ],
    linkedSuiteIds: ['recent-philosophy', 'ethics', 'applied-philosophy'],
    primarySource: 'Derek Parfit, Reasons and Persons (1984), Ch. 16 ("The Non-Identity Problem")',
    recallAnchor: 'Identity-fixing choices leave future people unharmed personally yet yield worse worlds.',
  },
  {
    id: 'broome-greediness-of-neutrality',
    name: 'Broome’s Greediness of Neutrality Theorem',
    tier: 'Expert',
    subfield: SF.POPULATION,
    definition:
      'John Broome’s formal proof that treating any non-degenerate *neutral range* of added lives as leaving the world *equally good* destroys transitivity and collapses into contradiction against dominance.',
    intuitiveAnalogy:
      'Common sense says: "Creating a decent life neither makes the world better nor worse—it’s neutral." Broome proves that if both a decent life (+20) and an extraordinary life (+90) leave the world *equally good* as baseline A, logic forces +20 and +90 to be equally good!',
    mechanism:
      'In Weighing Lives (2004), Chs. 10–12, Broome models the widespread *Neutrality Intuition* (adding people across a neutral band [c1, c2] leaves total world value unchanged). Suppose A+L1 (good life) ~ A, and A+L2 (far better life) ~ A. Because "equally good" (~) is symmetric and transitive, A+L1 ~ A+L2—directly contradicting *Weak Dominance / Pareto* (since A+L2 has everyone at identical welfare except one person who is vastly better off than in A+L1!).',
    nuanceAndEdgeCases:
      'How can Broome react to "greediness" (so named because neutrality greedily swallows all comparisons within the band into equality)? Broome explores replacing *equally good* (~) with *incommensurability/parity* between A and A+L (blocking transitivity of ~ because "incomparable with A" is non-transitive!), though he ultimately finds even *neutrality as incommensurability* faces severe technical challenges and cautiously leans toward *critical-level* intuition.',
    argueAndTeachPlaybook:
      'Put the 3-line proof right on the board: "1) A+L1 = A; 2) A+L2 = A; 3) Therefore A+L1 = A+L2—absurd!" Takes 45 seconds and permanently transforms how students think about "neutral" population additions.',
    linkedConceptIds: [
      'arrhenius-population-impossibility',
      'blackorby-critical-level-utilitarianism',
      'benatar-procreative-asymmetry',
    ],
    linkedSuiteIds: ['ethics', 'logic', 'recent-philosophy'],
    primarySource: 'John Broome, Weighing Lives (2004), Chs. 10–12',
    recallAnchor: 'Broad neutral range treated as "equally good" forces L1 = L2 by transitivity, violating dominance.',
  },
  {
    id: 'blackorby-critical-level-utilitarianism',
    name: 'Critical-Level Utilitarianism & The Sadistic Conclusion',
    tier: 'Advanced',
    subfield: SF.POPULATION,
    definition:
      'Blackorby, Bossert, and Donaldson’s population rule evaluating worlds by summing (u_i − c) above a positive welfare threshold c > 0—dodging the Repugnant Conclusion while risking the Sadistic Conclusion.',
    intuitiveAnalogy:
      'To stop millions of drab "barely worth living" lives (+1) from beating high flourishing (+100), Critical-Level theory sets an admissions bar (say c = 10) so every added life below +10 counts negatively—but that means adding one miserable life (-2) loses less than adding a million decent +1 lives!',
    mechanism:
      'Under Critical-Level Generalized Utilitarianism (CLGU), the social value of population X is Σ(u_i − c), where c > 0 is the positive critical level. Because lives with 0 < u_i < c contribute negative terms (u_i − c < 0), vast drab Population Z scores worse than A, avoiding the Repugnant Conclusion. Yet as Gustaf Arrhenius proved, if c = 10, adding one life at welfare −1 contributes −11, whereas adding 100 lives at positive welfare +5 contributes 100 × (−5) = −500—ranking the addition of *suffering* above adding *hundreds of happy lives* (the Sadistic Conclusion).',
    nuanceAndEdgeCases:
      'Don’t confuse *c* (the positive critical level for adding *new* people to the world) with the *zero-level* of a life personally worth living for the individual! Lives between 0 and c are genuinely good *for the people living them*, which is precisely why penalizing their addition generates the Sadistic Conclusion.',
    argueAndTeachPlaybook:
      'Give students the quick math check with c = 10: "One miserable person (-1) subtracts 11; 100 decent positive people (+5 each) subtract 500!" Nothing makes the Sadistic Conclusion click faster than doing that 5-second subtraction aloud.',
    linkedConceptIds: [
      'arrhenius-population-impossibility',
      'total-vs-average-utilitarianism',
      'broome-greediness-of-neutrality',
    ],
    linkedSuiteIds: ['ethics', 'logic', 'emerging-philosophy'],
    primarySource: 'C. Blackorby, W. Bossert, & D. Donaldson, Population Issues in Social Choice Theory (2005); Gustaf Arrhenius (2000)',
    recallAnchor: 'Sum(u_i - c) blocks Z when c > 0, but scores small misery higher than massive sub-c happiness.',
  },
  {
    id: 'arrhenius-population-impossibility',
    name: 'Arrhenius’s Population Impossibility Theorems',
    tier: 'Expert',
    subfield: SF.POPULATION,
    definition:
      'Gustaf Arrhenius’s mathematical theorems proving that no consistent, complete population axiology can simultaneously satisfy a short list of seemingly minimal, widely endorsed adequacy conditions.',
    intuitiveAnalogy:
      'Just as Kenneth Arrow proved no voting system satisfies a handful of obvious fairness axioms, Arrhenius proved no possible ranking of population sizes avoids every paradox at once.',
    mechanism:
      'In "An Impossibility Theorem for Welfarist Axiologies" (2000) and subsequent generalizations, Arrhenius pairs five minimal axioms—such as Egalitarian Dominance (equalizing/raising everyone helps), Quality (there is a perfectly egalitarian high-welfare population not beaten by huge low-welfare ones), Non-Anti-Egalitarianism, Avoidance of the Repugnant Conclusion, and Avoidance of the Sadistic Conclusion—and proves by formal construction across intermediate population steps that they are jointly logically contradictory.',
    nuanceAndEdgeCases:
      'Students often misread Arrhenius as merely criticizing *Total Utilitarianism*. On the contrary, his impossibility results apply symmetrically to *every* welfarist population ordering—including Averagism, Critical-Level theories, Rank-Discounted theories, and Person-Affecting rules—forcing theorists to choose explicitly which compelling axiom (completeness, transitivity, Quality, Non-Sadism, or Non-Repugnance) to surrender.',
    argueAndTeachPlaybook:
      'Frame Arrhenius as the "Arrow’s Theorem of Axiology": stop asking "Which formula has zero ugly counterexamples?" and start asking "Which counterintuitive bullet is least devastating to bite?"',
    linkedConceptIds: [
      'parfit-population-axiology',
      'blackorby-critical-level-utilitarianism',
      'broome-greediness-of-neutrality',
    ],
    linkedSuiteIds: ['ethics', 'logic', 'emerging-philosophy'],
    primarySource: 'Gustaf Arrhenius, "An Impossibility Theorem for Welfarist Axiologies" (2000, Economics and Philosophy)',
    recallAnchor: 'Arrow’s Theorem for populations: Dominance + Quality + Non-Repugnance + Non-Sadism are inconsistent.',
  },
  {
    id: 'benatar-procreative-asymmetry',
    name: 'Procreative Asymmetry & Narveson’s Person-Affecting Intuition',
    tier: 'Intermediate',
    subfield: SF.POPULATION,
    definition:
      'The widespread axiological asymmetry—initially formulated by Jan Narveson and radicalized by David Benatar—holding strong reasons against creating miserable lives alongside no symmetric obligation to create merely happy lives.',
    intuitiveAnalogy:
      'Almost everyone agrees it is wrong to bring a child into a life of unremitting agony, yet feels no moral duty to maximize babies on empty planets just because they would be happy.',
    mechanism:
      'Jan Narveson ("Moral Problems of Population," 1973) famously summarized person-affecting asymmetry: "We are in favor of making people happy, not making happy people." David Benatar (Better Never to Have Been, 2006) pushes a sharper *hedonic asymmetry*: while pain’s presence is bad and absence good, pleasure’s presence is good yet its *absence* is not bad unless someone exists to be deprived—concluding existence always brings net harm.',
    nuanceAndEdgeCases:
      'Notice the sharp distinction between *moderate asymmetry* (McMahan, Narveson: there is no duty to bring happy people into existence, though happy existence itself can be good/neutral) and *Benatar’s anti-natalist asymmetry* (treating absent pain as strictly *good* even with no subject, while absent pleasure is *not bad*—which critics like Christine Overall, Elizabeth Harman, and David Wasserman fault for asymmetrically evaluating non-existent absences).',
    argueAndTeachPlaybook:
      'Separately test Narveson ("No duty to create happy people") from Benatar ("Better never to exist even for mostly happy lives") so students don’t mistakenly assume rejecting totalist breeding obligations entails anti-natalism.',
    linkedConceptIds: [
      'broome-greediness-of-neutrality',
      'parfit-non-identity-problem',
      'arrhenius-population-impossibility',
    ],
    linkedSuiteIds: ['ethics', 'applied-philosophy'],
    primarySource: 'Jan Narveson (1973); Jeff McMahan (1981); David Benatar, Better Never to Have Been (2006)',
    recallAnchor: 'Narveson: make people happy, not happy people; Benatar radicalizes asymmetry of absent pain vs. pleasure.',
  },

  // ================= SUBFIELD 7: THICK CONCEPTS, MORALISM & PLURALISM =================
  {
    id: 'williams-thick-vs-thin-concepts',
    name: 'Bernard Williams on Thick vs. Thin Evaluative Concepts',
    tier: 'Basic',
    subfield: SF.THICK,
    definition:
      'Bernard Williams’s distinction between *thin* evaluative terms ("good," "right," "ought") and *thick* concepts ("courageous," "treacherous," "brutal," "tactful") that are simultaneously world-guided and action-guiding.',
    intuitiveAnalogy:
      'Calling an action "good" gives no concrete picture of what happened—like stamping "Approved" on a blank form. Calling a remark "tactless" or "cruel" paints the factual conduct and evaluates it in one indivisible brushstroke.',
    mechanism:
      'In Ethics and the Limits of Philosophy (1985), Ch. 8, Williams argues against R. M. Hare’s prescriptivist "disentangling" thesis (that thick terms cleanly factor into neutral factual description + thin positive/negative attitude). Because someone outside a practice cannot predict which diverse behaviors count as "tactful" or "chaste" using value-free criteria alone, thick concepts are non-disentanglably *world-guided* (tracking real social/human patterns) and *action-guiding* (providing reasons).',
    nuanceAndEdgeCases:
      'Williams notes a deep tension: *reflection* can destroy thick knowledge! When hyper-theoretical societies replace local thick concepts with abstract thin utility calculations, they gain reflective detachment at the cost of losing lived evaluative certainty—leaving us unable to return naively to traditional thick concepts once challenged.',
    argueAndTeachPlaybook:
      'Ask students to write a 100% value-free dictionary definition of "tactful" or "lewd" that picks out the exact right cases without relying on evaluative sensibility: their failure proves McDowell and Williams’s *non-disentanglability* point experimentally.',
    linkedConceptIds: [
      'darms-jacobson-moralistic-fallacy',
      'anderson-expressive-value-pluralism',
      'moore-open-question-nonnaturalism',
    ],
    linkedSuiteIds: ['ethics', 'recent-philosophy'],
    primarySource: 'Bernard Williams, Ethics and the Limits of Philosophy (1985), Ch. 8',
    recallAnchor: 'Thick concepts fuse world-guidedness & action-guidance; resist neutral disentangling.',
  },
  {
    id: 'darms-jacobson-moralistic-fallacy',
    name: 'D’Arms & Jacobson on the Moralistic Fallacy & Shape/Size',
    tier: 'Intermediate',
    subfield: SF.THICK,
    definition:
      'Justin D’Arms and Daniel Jacobson’s distinction between whether an evaluative emotion (amusement, envy, fear, disgust) *fits* its object’s shape and size versus whether feeling it is morally or prudentially desirable.',
    intuitiveAnalogy:
      'An edgy roast can be genuinely biting and funny (fitting amusement) even if laughing in public would be cruel and tactless (morally improper); denying it’s funny because it’s unkind commits the Moralistic Fallacy.',
    mechanism:
      'In "The Moralistic Fallacy" (2000), D’Arms & Jacobson analyze thick emotional responses along two fittingness dimensions: *shape* (does the object actually instantiate the evaluative features the emotion presents, e.g., real threat for fear, genuine inferiority-plus-status loss for envy, incongruity for amusement?) and *size* (is the intensity proportionate?). Confusing moral/prudential reasons *against* feeling an emotion (state-given WKR) with reasons showing the emotion is *unfitting* commits the Moralistic Fallacy.',
    nuanceAndEdgeCases:
      'Notice the symmetry between D’Arms & Jacobson (2000) and the Evil Demon WKR puzzle (Rabinowicz & Rønnow-Rasmussen, 2004): the Moralistic Fallacy is the *negative* mirror of the Evil Demon! Whereas a demon’s *threat* bribes you into feeling pro-attitudes toward worthless mud (Wrong Kind of Reason *for*), moral censorship bribes you into denying fittingness toward genuinely funny or enviable features (Wrong Kind of Reason *against*).',
    argueAndTeachPlaybook:
      'Unify WKR and the Moralistic Fallacy in one clean sentence: "Demon bribes = wrong kind of reason *for* admiring mud; Moralistic Fallacy = wrong kind of reason *against* finding a cruel joke funny."',
    linkedConceptIds: [
      'wrong-kind-of-reasons',
      'object-given-vs-state-given-reasons',
      'williams-thick-vs-thin-concepts',
    ],
    linkedSuiteIds: ['ethics', 'aesthetics'],
    primarySource: 'Justin D’Arms & Daniel Jacobson, "The Moralistic Fallacy: On the ‘Appropriateness’ of Emotions" (2000)',
    recallAnchor: 'Shape & size govern fittingness; moral impropriety != unfittingness.',
  },
  {
    id: 'anderson-expressive-value-pluralism',
    name: 'Anderson’s Expressive Theory & Irreducible Pluralism',
    tier: 'Intermediate',
    subfield: SF.THICK,
    definition:
      'Elizabeth Anderson’s anti-monistic axiology arguing that goods have qualitatively distinct *modes of valuation* (respect, reverence, love, honor, market use), so consequentialist scalar maximization distorts non-commodity values.',
    intuitiveAnalogy:
      'Trying to express deep love for a spouse by optimizing their "total dollar-equivalent well-being" or trying to price sacred burial grounds via willingness-to-pay treats priceless relations as commodities.',
    mechanism:
      'In Value in Ethics and Economics (1993), Anderson grounds rational action in *adequate expression of our diverse evaluative attitudes*: to value a person with respect, a friend with affection, nature with awe, or a hammer with utility calls for distinct social norms. Consequentialism makes the structural mistake of treating every good as a uniform scalar to be *maximized*, legitimating market commodification of civic, bodily, and ecological values.',
    nuanceAndEdgeCases:
      'Anderson anticipates and rebuts the "Consequentialist Co-optation" reply ("Why not just say honoring norms maximizes value?"): valuing a friend *expressively* forbids trading off one friend’s betrayal even if doing so statistically creates two slightly happier friendships elsewhere—proving expressive norms constrain outcome-maximization rather than reducing to it.',
    argueAndTeachPlaybook:
      'Apply Anderson directly to real cost-benefit dilemmas (carbon offsets, organ markets, endangered wilderness): ask "Is the conflict about *how high* the price tag should be, or whether *pricing itself* expresses the wrong mode of valuation?"',
    linkedConceptIds: [
      'raz-constitutive-incommensurability',
      'chang-parity',
      'kamm-irrelevant-utilities-principle',
    ],
    linkedSuiteIds: ['ethics', 'political-philosophy', 'applied-philosophy'],
    primarySource: 'Elizabeth Anderson, Value in Ethics and Economics (1993), Chs. 1–3, 9',
    recallAnchor: 'Diverse goods demand distinct expressive attitudes (respect, love, use), not scalar maximization.',
  },
  {
    id: 'hartmann-height-vs-strength-values',
    name: 'Hartmann’s Two Laws: Height vs. Strength of Values',
    tier: 'Advanced',
    subfield: SF.THICK,
    definition:
      'Nicolai Hartmann’s phenomenological refinement of Scheler’s hierarchy, pairing two inverse laws of value rank: *Height* (higher moral/spiritual values confer nobility when realized) versus *Strength* (lower foundational values inflict sharper catastrophe when violated).',
    intuitiveAnalogy:
      'Murder violates a lower, foundational value (bodily life) and ruins everything above it—far graver than failing to appreciate subtle symphonic harmony, yet achieving heroic integrity shines far nobler than merely surviving without murder.',
    mechanism:
      'In Ethics Vol. II: Moral Values (1926), Hartmann develops a subtle anti-fanatical balance across value strata: higher values (*Höhe*: nobility, fidelity, love of truth, spiritual splendor) have *greater merit* when fulfilled, while lower elemental values (*Stärke*: life preservation, non-harm, trustworthiness/reliability) possess *greater urgency and foundational strength*—so violating a lower elementary duty is far worse than missing a higher ideal, even though higher ideals sit higher in excellence.',
    nuanceAndEdgeCases:
      'Hartmann exposes the classic error in simplistic readings of Scheler’s hierarchy ("always pick Spiritual over Vital/Sensible!"): if "higher always overrides lower," an artist could rightly starve their children to buy marble. Hartmann’s Height-vs.-Strength polarity explains why *protecting lower foundational goods* outranks *chasing higher excellence* in emergencies, while *excelling at higher values* earns superior praise once foundations hold.',
    argueAndTeachPlaybook:
      'Use Hartmann’s twin-axis diagram (Vertical = Height/Merit; Base = Strength/Urgency) to resolve trolley/artist dilemmas: "Violating bread-and-water survival is a *stronger* sin than failing pure beauty, even though beauty stands *higher* on the pyramid."',
    linkedConceptIds: [
      'scheler-material-values',
      'scheler-ressentiment-value-blindness',
      'ross-pluralistic-intrinsic-goods',
    ],
    linkedSuiteIds: ['phenomenology', 'ethics', 'western-philosophy'],
    primarySource: 'Nicolai Hartmann, Ethics, Vol. II: Moral Values (1926/1932), Part II',
    recallAnchor: 'Higher values yield greater merit; lower foundational values carry stronger moral urgency.',
  },
  {
    id: 'scheler-ressentiment-value-blindness',
    name: 'Scheler on Ressentiment, Ordo Amoris & Value-Illusion',
    tier: 'Advanced',
    subfield: SF.THICK,
    definition:
      'Max Scheler’s axiological psychology of *ressentiment* and *Werttäuschung* (value-illusion): how impotent envy falsifies our felt perception of the objective *ordo amoris*, devaluing unattainable higher goods.',
    intuitiveAnalogy:
      'Like Aesop’s fox declaring high grapes "sour," a resentful soul cannot bear its incapacity for vital nobility or beauty—and ends up genuinely *feeling* as if utility and comfortable mediocrity outrank greatness.',
    mechanism:
      'In Ressentiment (1912/1915) and Ordo Amoris (1916), Scheler adopts Nietzsche’s mechanism of repressed vengefulness inverting value tables, yet pivots decisively: values themselves are objective *a priori* essences—so ressentiment creates subjective *value-blindness* (*Wertblindheit*) and *Werttäuschung* (false rank reversal, elevating mere utility above vital and spiritual values), rather than proving values are mere social inventions. Crucially, Scheler defends authentic Christian *agapē* as overflowing strength rather than ressentiment, attributing ressentiment instead to bourgeois utilitarian leveling.',
    nuanceAndEdgeCases:
      'Exam favorite: Nietzsche treats *ressentiment* as the historical engine *creating* slave morality and Christian universal love out of weakness; Scheler turns Nietzsche’s psychological weapon *back against* modern quantitative utilitarianism ("greatest comfort for the mediocre many") while preserving objective value realism.',
    argueAndTeachPlaybook:
      'Stage the Nietzsche vs. Scheler debate: "Both agree impotent envy flips values upside down! Yet Nietzsche concludes values are genealogical power masks, while Scheler concludes you are staring through cracked glasses at real objective ranks."',
    linkedConceptIds: [
      'scheler-material-values',
      'hartmann-height-vs-strength-values',
      'brentano-richtige-liebe-vorziehen',
    ],
    linkedSuiteIds: ['phenomenology', 'western-philosophy', 'social-philosophy'],
    primarySource: 'Max Scheler, Ressentiment (1912/1915) & Ordo Amoris (1916)',
    recallAnchor: 'Ressentiment induces value-blindness/illusion against objective ordo amoris; Christian love != envy.',
  },
  {
    id: 'stoic-kalon-vs-proegmena',
    name: 'Stoic Value Lexicality: Kalon vs. Preferred Indifferents',
    tier: 'Basic',
    subfield: SF.TAXONOMY,
    definition:
      'Stoicism’s radical lexical boundary between the sole moral good (*kalon*/virtue), the sole evil (vice), and natural *adiaphora* ranked by selective worth (*axia*) as *preferred* (*proēgmena*) vs. *dispreferred* (*apoproēgmena*).',
    intuitiveAnalogy:
      'In Stoic arithmetic, virtue sits in an infinite currency while health, money, and reputation sit in play-chips: you rationally pick 100 play-chips over 10 when choosing fairly—yet no mountain of play-chips ever buys a single ounce of virtue.',
    mechanism:
      'Reported by Cicero in De Finibus III and Diogenes Laertius VII, orthodox Stoics (Zeno, Chrysippus) reject both Aristotle (who makes external goods partial constituents of *eudaimonia*) and Aristo of Chios (an austere Stoic dissident who claimed all indifferents are completely indistinguishable). Health and wealth carry natural selective value (*axia*) through *oikeiōsis* (natural affinity), guiding everyday *kathekonta* (appropriate actions) without contributing even marginally to moral happiness.',
    nuanceAndEdgeCases:
      'Watch the crisp three-way ancient split: (1) *Peripatetics/Aristotle*: health adds genuine value to eudaimonia; (2) *Orthodox Stoics (Chrysippus)*: health is a *preferred indifferent* (*proēgmenon*)—rational to select, zero impact on eudaimonia; (3) *Aristo / Cynics*: reject *proēgmena* entirely, declaring health and sickness wholly equal.',
    argueAndTeachPlaybook:
      'Draw the Stoic lexical barrier cleanly: "Why does a Stoic visit a doctor if health isn’t \'good\'? Because health has *axia* (selective preference over sickness), even though moral happiness belongs strictly to virtue alone."',
    linkedConceptIds: [
      'aristotle-eudaimonia-teleion-autarkes',
      'purusartha-caturvarga-hierarchy',
      'chang-parity',
    ],
    linkedSuiteIds: ['philosophical-schools', 'western-philosophy', 'ethics'],
    primarySource: 'Cicero, De Finibus Bonorum et Malorum III.50–54; Diogenes Laertius VII.101–107',
    recallAnchor: 'Only virtue = good; health = preferred indifferent (axia), lexically below virtue.',
  },
  {
    id: 'oddie-desire-value-realism',
    name: 'Oddie’s Value Realism & Desires as Perceptions of Value',
    tier: 'Expert',
    subfield: SF.FA,
    definition:
      'Graham Oddie’s robust value realism modeling desires not as blind behavioral pushes or creations of value, but as *fallible experiential apprehensions* ("appearances") of objective value—analogous to sensory perception.',
    intuitiveAnalogy:
      'Visual experiences aren’t infallible (optical illusions occur), nor do our eyes *invent* geometry—yet seeing a stick look bent or straight provides fallible perceptual evidence of objective shapes. Likewise, desiring a good *presents* its goodness.',
    mechanism:
      'In Value, Reality, and Desire (2005), Oddie fuses Moorean robust non-natural realism with the *guise of the good* (*sub ratione boni*): just as perceptual experience has representational content ("red surface over there"), desire is an *experience of the object as good*—delivering defeasible epistemic access to objective value facts while explaining why desire directly motivates action without Humean mystery.',
    nuanceAndEdgeCases:
      'Contrast Oddie directly against two rivals: (1) *Desire-Satisfaction / Subjectivism* (says X is good *because* we desire X—Oddie reverses direction: we desire X because X *appears good*); (2) *Buck-Passing / Scanlon* (Oddie argues *goodness itself* serves as the genuine causal/explanatory feature explaining why desires track value and why rational agents converge across moral progress, resisting Scanlon’s reductive buck-passing).',
    argueAndTeachPlaybook:
      'Flip the Humean arrow on the board: "Subjectivism says desire -> creates -> value; Oddie says value -> appears in -> desire (just like color -> appears in -> vision)!" That clarifies robust realism’s epistemology immediately.',
    linkedConceptIds: [
      'fitting-attitude-buck-passing',
      'brentano-richtige-liebe-vorziehen',
      'moore-open-question-nonnaturalism',
    ],
    linkedSuiteIds: ['epistemology', 'ethics', 'phenomenology'],
    primarySource: 'Graham Oddie, Value, Reality, and Desire (2005), Chs. 2–3',
    recallAnchor: 'Desires are fallible perceptual appearances of objective value, not blind Humean pushes.',
  },
];
