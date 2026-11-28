import type { ExamQuestion } from '../../../types/philosophy.ts';
import { SF } from './concepts.ts';

export const addedQuestionsPart2: ExamQuestion[] = [
  // SET IV: Q151–Q200 (9 Basic, 13 Intermediate, 15 Advanced, 13 Expert)
  // BASIC (Q151–Q159)
  {
    id: 'mind-q151',
    number: 151,
    tier: 'Basic',
    subfield: SF.DUALISM,
    topic: 'Dual-Aspect Monism (Spinoza)',
    sourceAnchor: 'Baruch Spinoza, Ethics (1677), Part II, Proposition 7 Scholium',
    stem: 'How does Spinoza’s Dual-Aspect Monism avoid Princess Elisabeth’s interaction problem between mind and body?',
    options: [
      'By holding that mind and body are not two separate substances pushing each other, but *one and the same single substance* expressed simultaneously under the attributes of Thought and Extension',
      'By asserting God continuously nudges the pineal gland whenever blood hits sensory nerves',
      'By eliminating mental consciousness completely as an unscientific folk-psychology myth',
      'By defining mental events as pure behavioral dispositions without inner experience',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Ethics IIP7S, Spinoza argues a thinking idea and its physical body are one identical thing expressed in two ways ("modes of Thought and Extension follow parallel order"), eliminating cross-substance interaction altogether.',
    teachingTakeaway:
      'Dual-Aspect Monism: one underlying reality, two irreducible perspectives (Thought & Extension)—so no mystery of one pushing the other.',
    distractorAnalysis: {
      1: {
        trapName: 'Malebranche Swap',
        whyTempting: 'Both are 17th-century Cartesians responding to Descartes.',
        refutation: 'Continuous divine intervention at the pineal/body belongs to Malebranche’s occasionalism, not Spinoza.',
      },
      2: {
        trapName: 'Churchland Anachronism',
        whyTempting: 'Spinoza rejects Cartesian soul-interaction.',
        refutation: 'Spinoza treats Thought as an infinite real attribute of Substance—the opposite of eliminativism.',
      },
      3: {
        trapName: 'Rylean Behaviorist Swap',
        whyTempting: 'Ryle also rejects Cartesian dualism.',
        refutation: 'Spinoza affirms genuine inner mental ideas parallel to bodily extension, not behavioral dispositions.',
      },
    },
  },
  {
    id: 'mind-q152',
    number: 152,
    tier: 'Basic',
    subfield: SF.BEHAVIORISM_IDENTITY,
    topic: 'Place: Three Senses of "Is"',
    sourceAnchor: 'U.T. Place, "Is Consciousness a Brain Process?" (1956)',
    stem: 'In U.T. Place’s classic defense of Identity Theory, which sense of "is" parallels the claim "Consciousness is a brain process"?',
    options: [
      'The "is" of composition/contingent empirical identity (as in "Lightning is a motion of electric charges" or "A cloud is a mass of suspended water droplets")',
      'The "is" of analytic dictionary definition (as in "A square is an equilateral rectangle")',
      'The "is" of class predication (as in "Her hat is red")',
      'The "is" of fictional metaphor (as in "Juliet is the sun")',
    ],
    correctIndex: 0,
    correctExplanation:
      'Place separates logical definition ("bachelor = unmarried man") from empirical scientific composition identity ("lightning = electrical discharge"): scientists discover empirically, not from dictionary meanings, that consciousness is a brain process.',
    teachingTakeaway:
      'Place’s key move: "Consciousness = brain process" works like "Cloud = water droplets" (a posteriori scientific discovery), NOT like "Bachelor = unmarried man."',
    distractorAnalysis: {
      1: {
        trapName: 'Analytic-Synonymy Trap',
        whyTempting: 'Identities often look definitional.',
        refutation: 'Place explicitly denies "pain" and "brain process" are synonymous dictionary definitions.',
      },
      2: {
        trapName: 'Predication Confusion',
        whyTempting: 'Basic grammar distinguishes identity from predication.',
        refutation: 'Predicating a property ("is red") differs from identifying two descriptions of one phenomenon ("cloud = droplets").',
      },
      3: {
        trapName: 'Metaphorical Dismissal',
        whyTempting: 'Critics think mind-brain identity sounds poetic.',
        refutation: 'Place intends literal scientific composition identity, not poetry.',
      },
    },
  },
  {
    id: 'mind-q153',
    number: 153,
    tier: 'Basic',
    subfield: SF.FUNCTIONALISM,
    topic: 'Block’s Chauvinism vs. Liberalism Test',
    sourceAnchor: 'Ned Block, "Troubles with Functionalism" (1978)',
    stem: 'When Ned Block evaluates theories of mind as either "too chauvinistic" or "too liberal," what do those two charges mean?',
    options: [
      '"Too chauvinistic" wrongly excludes genuinely minded aliens/octopuses (e.g., Type Identity), while "too liberal" wrongly attributes minds or qualia to non-minded systems (e.g., China Brain or thermostats)',
      '"Too chauvinistic" grants minds to laptops, while "too liberal" restricts minds strictly to humans',
      '"Too chauvinistic" endorses property dualism, while "too liberal" endorses Cartesian souls',
      '"Too chauvinistic" refers solely to linguistic externalism, while "too liberal" refers solely to memory loss',
    ],
    correctIndex: 0,
    correctExplanation:
      'Block diagnoses the classic oscillation: biological type identity is *too chauvinistic* (excluding creatures without human C-fibers), whereas simple behaviorism and functionalism risk being *too liberal* (counting mindless lookup tables or China Brains as conscious).',
    teachingTakeaway:
      'Chauvinistic = excludes real minds (e.g., Type Identity); Liberal = counts fake minds (e.g., China Brain, Blockhead).',
    distractorAnalysis: {
      1: {
        trapName: 'Polarity Reversal',
        whyTempting: 'Both label boundary errors.',
        refutation: 'You swapped the two terms: chauvinism *under*-attributes minds; liberalism *over*-attributes minds.',
      },
      2: {
        trapName: 'Dualist Misreading',
        whyTempting: 'Dualism also disagrees with functionalism.',
        refutation: 'Block’s terms evaluate *physicalist/functionalist extension errors*, not Cartesian dualism.',
      },
      3: {
        trapName: 'Subfield Mismatch',
        whyTempting: 'Externalism and identity also appear in mind.',
        refutation: 'Chauvinism/liberalism is Block’s diagnostic scale specifically for functionalist mind criteria.',
      },
    },
  },
  {
    id: 'mind-q154',
    number: 154,
    tier: 'Basic',
    subfield: SF.INTENTIONALITY,
    topic: 'Searle’s Intrinsic vs. As-If Intentionality',
    sourceAnchor: 'John R. Searle, Intentionality (1983), Ch. 1; The Rediscovery of the Mind (1992)',
    stem: 'How does John Searle classify the statement "My thirsty lawn wants to be watered" compared to a human thinking about Paris?',
    options: [
      'The lawn exhibits *as-if* metaphorical intentionality (non-literal projection), whereas human thought exhibits *intrinsic/original* intentionality',
      'Both the lawn and the human possess intrinsic biological intentionality equally',
      'The lawn exhibits *derived* intentionality assigned by city zoning maps, whereas the human exhibits *as-if* intentionality',
      'Neither humans nor lawns exhibit any intentionality according to Searle',
    ],
    correctIndex: 0,
    correctExplanation:
      'Searle separates three phenomena: *intrinsic* intentionality (actual human/animal mental states), *derived* intentionality (conventional symbols like road signs and books), and *as-if* intentionality (purely metaphorical attribution to lawns, rivers, or thermostats).',
    teachingTakeaway:
      'Intrinsic = real mental aboutness (your thirst); Derived = conventional symbols (a "WATER" sign); As-if = metaphor ("my lawn wants water").',
    distractorAnalysis: {
      1: {
        trapName: 'Panpsychist Projection',
        whyTempting: 'Lawns are living organisms.',
        refutation: 'Searle strictly limits intrinsic intentionality to conscious nervous systems, calling plant "wanting" purely metaphorical.',
      },
      2: {
        trapName: 'Category Swap',
        whyTempting: 'Both "derived" and "as-if" contrast with intrinsic.',
        refutation: 'A human thought is *intrinsic*, not as-if; grass has no conventional symbol-system.',
      },
      3: {
        trapName: 'Dennett/Eliminativist Misread',
        whyTempting: 'Some theorists treat intentionality instrumentally.',
        refutation: 'Searle is a staunch realist about biological intrinsic intentionality.',
      },
    },
  },
  {
    id: 'mind-q155',
    number: 155,
    tier: 'Basic',
    subfield: SF.MENTAL_CAUSATION,
    topic: 'Davidson’s Principle of Charity',
    sourceAnchor: 'Donald Davidson, "Mental Events" (1970) & "Radical Interpretation" (1973)',
    stem: 'In Donald Davidson’s philosophy of mind, what role does the "Principle of Charity" play in attributing beliefs and desires to another speaker?',
    options: [
      'An interpreter must assume speakers hold mostly true and logically coherent beliefs by our lights in order to interpret their language and mental states at all',
      'Interpreters should forgive speakers even when all of their thoughts lack truth conditions',
      'Every human brain executes identical deterministic psychophysical bridge laws',
      'Interpreters must rely strictly on Cartesian introspection before talking to others',
    ],
    correctIndex: 0,
    correctExplanation:
      'Davidson argues mental attribution is holistically governed by constitutive rationality norms (Charity): unless we optimize agreement and coherence across a speaker’s beliefs, we lose any rational basis for identifying what their words or thoughts mean.',
    teachingTakeaway:
      'Charity isn’t polite etiquette—it’s the constitutive rationality constraint making interpretation possible (and preventing strict psychophysical laws!).',
    distractorAnalysis: {
      1: {
        trapName: 'Colloquial "Charity" Trap',
        whyTempting: 'Everyday "charity" means being generous or forgiving.',
        refutation: 'Davidson’s Charity is a *methodological requirement* optimizing truth and rational coherence, not forgiving total incoherence.',
      },
      2: {
        trapName: 'Anti-Anomalism Contradiction',
        whyTempting: 'Both appear in "Mental Events."',
        refutation: 'Davidson invokes Charity precisely to explain *why* there are NO strict psychophysical bridge laws!',
      },
      3: {
        trapName: 'Cartesian Internalism Trap',
        whyTempting: 'Mind interpretation uses first-person parallels.',
        refutation: 'Davidson’s radical interpretation starts strictly from third-person observation of speech and world.',
      },
    },
  },
  {
    id: 'mind-q156',
    number: 156,
    tier: 'Basic',
    subfield: SF.EXTERNALISM,
    topic: 'Putnam: "Meanings Just Ain’t in the Head"',
    sourceAnchor: 'Hilary Putnam, "The Meaning of \'Meaning\'" (1975)',
    stem: 'In Hilary Putnam’s Twin Earth argument, what are the two traditional semantic assumptions that Putnam proves cannot both hold together?',
    options: [
      '(1) Knowing a word’s meaning is purely a narrow psychological state inside the head, AND (2) Meaning (intension) determines reference/extension',
      '(1) Water is H2O, AND (2) Earth speakers know modern chemistry in 1750',
      '(1) Physical brain states determine behavioral dispositions, AND (2) Animals cannot feel pain',
      '(1) Every sentence exhibits referential opacity, AND (2) No sentence has truth conditions',
    ],
    correctIndex: 0,
    correctExplanation:
      'Earth-Oscar (1750) and Twin-Oscar share every skull-internal narrow psychological state yet refer to different substances (H2O vs. XYZ); therefore either meaning isn’t purely inside the head (Putnam’s conclusion) or intension doesn’t fix extension.',
    teachingTakeaway:
      'Twin Earth breaks the conjunction: `Meaning = Internal Mind-State` + `Meaning Fixes Reference` -> since references differ (H2O vs. XYZ), meaning ain’t in the head!',
    distractorAnalysis: {
      1: {
        trapName: 'Historical Fact Mismatch',
        whyTempting: 'Putnam specifically sets the thought experiment in 1750.',
        refutation: 'Putnam sets the year at 1750 *precisely* so NEITHER twin knows chemistry—isolating environmental kind from internal knowledge!',
      },
      2: {
        trapName: 'Behaviorism Intrusion',
        whyTempting: 'Mentions dispositions and pain.',
        refutation: 'Putnam’s 1975 paper targets internalist semantics, not animal pain.',
      },
      3: {
        trapName: 'Chisholm Opacity Mix-Up',
        whyTempting: 'Both involve semantics and mind.',
        refutation: 'Referential opacity is Chisholm’s test of intentionality, not Putnam’s Twin Earth dilemma.',
      },
    },
  },
  {
    id: 'mind-q157',
    number: 157,
    tier: 'Basic',
    subfield: SF.PERSONAL_IDENTITY,
    topic: 'Reid’s Brave Officer Transitivity Objection',
    sourceAnchor: 'Thomas Reid, Essays on the Intellectual Powers of Man (1785), Essay III.6',
    stem: 'What logical flaw in Locke’s direct-memory theory of personal identity does Thomas Reid’s "Brave Officer" story expose?',
    options: [
      'Violation of transitivity of identity: the Old General remembers the Young Officer, the Officer remembered the flogged Schoolboy, yet the General forgot the Schoolboy—making `General = Officer = Boy` yet `General ≠ Boy`',
      'Violation of physical causal closure when memories cross biological generations',
      'Circularity because remembering an event assumes the person already knew who they were',
      'Inability to distinguish biological humans from Cartesian disembodied angels',
    ],
    correctIndex: 0,
    correctExplanation:
      'Numerical identity (`=`) is necessarily transitive: if A = B and B = C, then A = C. Direct memory fails transitivity across long lifespans where early memories drop out, forcing Neo-Lockeans to use *overlapping chains* of continuity instead.',
    teachingTakeaway:
      'General remembers Officer; Officer remembered Boy; General forgot Boy -> direct memory breaks `A=B & B=C => A=C`.',
    distractorAnalysis: {
      1: {
        trapName: 'Kim Exclusion Blend',
        whyTempting: 'Causal closure is central in mind.',
        refutation: 'Reid wrote in 1785 about logical transitivity, not modern physical causal closure.',
      },
      2: {
        trapName: 'Butler-Reid Swap',
        whyTempting: 'Joseph Butler and Thomas Reid are always paired against Locke.',
        refutation: 'Circularity is *Joseph Butler’s* objection (1736); *transitivity* in the Brave Officer is *Thomas Reid’s* objection (1785).',
      },
      3: {
        trapName: 'Angel Speculation Trap',
        whyTempting: 'Locke mentions rational beings generally.',
        refutation: 'Reid’s counterexample relies purely on human aging and forgetting across three life stages.',
      },
    },
  },
  {
    id: 'mind-q158',
    number: 158,
    tier: 'Basic',
    subfield: SF.PERSONAL_IDENTITY,
    topic: 'Frankfurt: First-Order vs. Second-Order Volitions',
    sourceAnchor: 'Harry Frankfurt, "Freedom of the Will and the Concept of a Person" (1971)',
    stem: 'How does Harry Frankfurt distinguish a "second-order desire" from a "second-order volition"?',
    options: [
      'A second-order desire merely wants to *have* a certain desire (like a therapist curiously wanting to feel craving), whereas a second-order volition wants a specific first-order desire to *actually constitute one’s effective will* moving one to act',
      'A second-order desire applies only to moral duties, whereas a second-order volition applies only to food cravings',
      'A second-order desire is unconscious, whereas a second-order volition is formed solely by Black’s neurosurgical chip',
      'Both terms are completely identical synonyms for acting impulsively like a wanton',
    ],
    correctIndex: 0,
    correctExplanation:
      'Frankfurt’s physician may want to *experience* the desire for a narcotic purely to empathize with patients (second-order desire) while emphatically *not* wanting that craving to determine his action (no second-order volition).',
    teachingTakeaway:
      '2nd-order *desire* = "I want to feel craving X"; 2nd-order *volition* = "I want desire X to win and move me to act."',
    distractorAnalysis: {
      1: {
        trapName: 'Kantian Scope Restriction',
        whyTempting: 'Reflective endorsement sounds moral.',
        refutation: 'Second-order volitions cover non-moral preferences too (e.g., wanting to keep writing rather than nap).',
      },
      2: {
        trapName: '1969 Paper Intrusion',
        whyTempting: 'Black’s chip belongs to Frankfurt’s 1969 essay.',
        refutation: 'Second-order volitions are internal reflective attitudes of autonomous agents, not brain chips.',
      },
      3: {
        trapName: 'Wanton Collapse',
        whyTempting: 'Both appear in the same 1971 essay.',
        refutation: 'Wantons are defined specifically by *lacking* second-order volitions.',
      },
    },
  },
  {
    id: 'mind-q159',
    number: 159,
    tier: 'Basic',
    subfield: SF.INTENTIONALITY,
    topic: 'Fodor: Language of Thought (Mentalese)',
    sourceAnchor: 'Jerry Fodor, The Language of Thought (1975); Fodor & Pylyshyn (1988)',
    stem: 'In Jerry Fodor’s Representational Theory of Mind, what is "Mentalese"?',
    options: [
      'An innate, syntactically structured internal language of mental representations composed of atomic symbols and combinatorial rules implemented in the brain',
      'The spoken native dialect (English, Mandarin, Spanish) a child first hears from parents',
      'A set of purely behavioral dispositions to utter grammatical sentences aloud',
      'An immaterial Platonic dictionary floating independently of physical causation',
    ],
    correctIndex: 0,
    correctExplanation:
      'Fodor posits that thinking happens in an inner symbolic medium ("Mentalese" / Language of Thought) prior to natural language, explaining productivity, systematicity, and how non-verbal infants and animals can think.',
    teachingTakeaway:
      'Mentalese = inner compositional mental code (not spoken English!) whose causal syntax drives thought and inference.',
    distractorAnalysis: {
      1: {
        trapName: 'Public-Language Confusion',
        whyTempting: 'The word "Language" suggests English or French.',
        refutation: 'Fodor explicitly argues learning your first spoken language *requires* already possessing an innate Language of Thought!',
      },
      2: {
        trapName: 'Rylean Behaviorist Misread',
        whyTempting: 'Linguistic behavior involves sentences.',
        refutation: 'Fodor is a realist about internal causal representations, directly opposing behaviorism.',
      },
      3: {
        trapName: 'Platonist Distortion',
        whyTempting: 'Symbols and propositions look abstract.',
        refutation: 'Fodor treats Mentalese tokens as *physically instantiated neural states* with causal syntactic shapes.',
      },
    },
  },

  // INTERMEDIATE (Q160–Q172)
  {
    id: 'mind-q160',
    number: 160,
    tier: 'Intermediate',
    subfield: SF.DUALISM,
    topic: 'Locke’s "Thinking Matter" Hypothesis',
    sourceAnchor: 'John Locke, An Essay Concerning Human Understanding (1690), IV.iii.6',
    stem: 'What revolutionary epistemological concession did John Locke make in Book IV, Ch. 3 of his *Essay* regarding mind-body substance dualism?',
    options: [
      'Although he leaned toward immaterial souls, human intellect cannot prove whether God could not equally "superadd" the power of thinking to suitably disposed systems of physical matter',
      'He claimed physical matter automatically thinks on its own without any superaddition or organization',
      'He proved mathematically that extended matter can never be conscious under any conceivable physics',
      'He adopted Malebranche’s occasionalism to deny finite bodily causation',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Essay* IV.iii.6, Locke startled Cartesians by arguing that since we lack insight into the real essences of substances, we cannot rule out God superadding the faculty of thought to fitly organized material bodies.',
    teachingTakeaway:
      'Locke’s "Thinking Matter" humility (1690): we can’t deduce from our finite concepts that God couldn’t endow organized matter with thought.',
    distractorAnalysis: {
      1: {
        trapName: 'Hylozoist Overstatement',
        whyTempting: 'Matter is said to be capable of thought.',
        refutation: 'Locke denied bare inert matter naturally thinks on its own (calling that unintelligible without divine superaddition).',
      },
      2: {
        trapName: 'Cartesian Dogmatism Swap',
        whyTempting: 'That was Descartes’s (and later Leibniz’s) position against Locke.',
        refutation: 'Locke wrote IV.iii.6 precisely to *challenge* Cartesian certainty that matter cannot think.',
      },
      3: {
        trapName: 'Malebranche Mix-Up',
        whyTempting: 'Both discuss divine power and mind-matter.',
        refutation: 'Locke criticized Malebranche explicitly and did not adopt occasionalism.',
      },
    },
  },
  {
    id: 'mind-q161',
    number: 161,
    tier: 'Intermediate',
    subfield: SF.DUALISM,
    topic: 'Jackson’s Evolutionary Puzzle for Epiphenomenalism',
    sourceAnchor: 'Frank Jackson, "Epiphenomenal Qualia" (1982), Section IV',
    stem: 'When critics ask how painful qualia could evolve by natural selection if epiphenomenalism claims qualia cause zero bodily behavior, how does Frank Jackson (1982) reply?',
    options: [
      'Qualia could evolve as non-causal "byproducts" (spandrels/pleiotropic effects) reliably linked to adaptive neural states—just as a polar bear’s heavy warm coat is selected for warmth while its sheer *heaviness* tags along without helping survival',
      'Pain qualia actually evolved by physically pushing withdrawal muscles in early reptiles',
      'Natural selection only preserves immaterial Cartesian souls rather than bodily traits',
      'Epiphenomenal qualia are completely random and never correlate with survival-relevant brain damage',
    ],
    correctIndex: 0,
    correctExplanation:
      'Jackson compares epiphenomenal qualia to the *heaviness* of a polar bear’s thick coat: heaviness isn’t adaptive (it slows the bear down), yet evolves reliably because it is nomically/structurally tied to the adaptive thickness.',
    teachingTakeaway:
      'Jackson’s Polar-Bear-Coat defense: evolution selects *brain wiring* that withdraws from tissue damage, while felt pain rides along like a coat’s weight.',
    distractorAnalysis: {
      1: {
        trapName: 'Interactionist Contradiction',
        whyTempting: 'Sounds like common-sense Darwinism.',
        refutation: 'Saying pain *pushes muscles* directly abandons epiphenomenalism for interactionism.',
      },
      2: {
        trapName: 'Cartesian Evolution Confusion',
        whyTempting: 'Dualism meets Darwin.',
        refutation: 'Jackson’s 1982 view is *property* epiphenomenalism, not immaterial soul evolution.',
      },
      3: {
        trapName: 'Randomness Fallacy',
        whyTempting: 'Causally inert sounds disconnected.',
        refutation: 'Epiphenomenalism holds brain states *reliably cause* matching qualia under psychophysical laws.',
      },
    },
  },
  {
    id: 'mind-q162',
    number: 162,
    tier: 'Intermediate',
    subfield: SF.BEHAVIORISM_IDENTITY,
    topic: 'Hempel’s Verificationist Logical Behaviorism',
    sourceAnchor: 'Carl G. Hempel, "The Logical Analysis of Psychology" (1949)',
    stem: 'How did Logical Positivist Carl Hempel originally justify translating mental statements like "Paul has a toothache" into physical behavioral test-sentences?',
    options: [
      'Via the verificationist criterion of meaning: the entire meaningful content of any psychological statement consists in the physical/behavioral conditions that publicly verify it',
      'Via Cartesian introspection of immaterial pineal impressions',
      'Via evolutionary Proper Functions selecting frog tongue reflexes',
      'Via Parfit’s Relation R across overlapping teletransporter memories',
    ],
    correctIndex: 0,
    correctExplanation:
      'Before Ryle’s ordinary-language version, Hempel used Vienna Circle verificationism to claim statements about Paul’s toothache translate without remainder into observable physical-behavioral statements (clutching cheek, utterances, blood pressure).',
    teachingTakeaway:
      'Hempel (1949) = Positivist/Verificationist Logical Behaviorism; Ryle (1949) = Ordinary-Language Dispositional Behaviorism.',
    distractorAnalysis: {
      1: {
        trapName: 'Cartesian Inversion',
        whyTempting: 'Positivists mention observation.',
        refutation: 'Hempel explicitly sought to eliminate private Cartesian inner events via public physicalism.',
      },
      2: {
        trapName: 'Millikan Anachronism',
        whyTempting: 'Both are naturalistic.',
        refutation: 'Teleosemantics emerged 35 years later and posits internal evolutionary representations.',
      },
      3: {
        trapName: 'Subfield Mismatch',
        whyTempting: 'Both involve psychological identity.',
        refutation: 'Parfit’s Relation R addresses diachronic personal survival, not verificationist semantics.',
      },
    },
  },
  {
    id: 'mind-q163',
    number: 163,
    tier: 'Intermediate',
    subfield: SF.BEHAVIORISM_IDENTITY,
    topic: 'Galen Strawson’s "Weather-Watchers"',
    sourceAnchor: 'Galen Strawson, Mental Reality (1994), Ch. 9',
    stem: 'What are Galen Strawson’s "Weather-Watchers" designed to refute in philosophy of mind?',
    options: [
      'Neo-behaviorist and functionalist claims that genuine beliefs, desires, and conscious experiences essentially require *behavioral dispositions* to act on the world',
      'Putnam’s semantic externalism regarding H2O and Twin Earth XYZ',
      'Locke’s distinction between biological organisms and forensic persons',
      'Davidson’s claim that physical laws govern fundamental physics',
    ],
    correctIndex: 0,
    correctExplanation:
      'Strawson imagines rooted creatures deeply interested in watching weather changes—possessing rich beliefs, hopes, and feelings about rain while constitutionally incapable of forming *any* behavioral action dispositions—challenging action-centric functionalism and behaviorism.',
    teachingTakeaway:
      'Weather-Watchers are wholly immobile observers with rich inner mental life and zero motor action—pressuring views tying mind strictly to behavioral output.',
    distractorAnalysis: {
      1: {
        trapName: 'Twin-Earth Swap',
        whyTempting: 'Weather involves rain and water.',
        refutation: 'Weather-Watchers still interact perceptually with external rain; Strawson targets *behavioral output dispositions*, not semantic externalism.',
      },
      2: {
        trapName: 'Personal Identity Intrusion',
        whyTempting: 'Exotic creatures often appear in identity puzzles.',
        refutation: 'Weather-Watchers test behaviorism/functionalism, not personal identity over time.',
      },
      3: {
        trapName: 'Physics Confusion',
        whyTempting: 'Weather obeys physical laws.',
        refutation: 'Strawson accepts physical reality while targeting *output-disposition* conditions of mentality.',
      },
    },
  },
  {
    id: 'mind-q164',
    number: 164,
    tier: 'Intermediate',
    subfield: SF.BEHAVIORISM_IDENTITY,
    topic: 'Feigl’s "Nomological Danglers"',
    sourceAnchor: 'Herbert Feigl, "The \'Mental\' and the \'Physical\'" (1958)',
    stem: 'What did Identity Theorist Herbert Feigl mock as unacceptable "nomological danglers" in dualism?',
    options: [
      'Brute, unreduced psychophysical laws connecting physical brain states to ghostly immaterial qualia that dangle uselessly outside the unified explanatory web of natural science',
      'Fodor’s combinatorial Mentalese syntax trees',
      'Millikan’s evolutionary Proper Functions of honeybee dances',
      'Burge’s social community norms governing medical terms',
    ],
    correctIndex: 0,
    correctExplanation:
      'Alongside Place and Smart, Feigl argued parsimony favors identifying raw feels with physical central states rather than tolerating odd "danglers"—unexplained bridge laws hanging off complete physics without doing causal work.',
    teachingTakeaway:
      'Feigl’s "nomological danglers": unexplained psycho-physical bridge laws hanging off physics like loose wires—motivating reductive Identity Theory.',
    distractorAnalysis: {
      1: {
        trapName: 'Syntactic Anachronism',
        whyTempting: '"Danglers" sounds like hanging tree branches.',
        refutation: 'Feigl wrote in 1958 targeting dualist laws, 17 years before Fodor’s *Language of Thought*.',
      },
      2: {
        trapName: 'Teleosemantic Error',
        whyTempting: 'Biological traits can look useless.',
        refutation: 'Feigl’s term targets non-physical *laws* in philosophy of science/mind, not evolved signals.',
      },
      3: {
        trapName: 'Social Externalism Mix-Up',
        whyTempting: 'Social norms seem non-physical.',
        refutation: 'Burge’s social externalism addresses linguistic deference, not Feigl’s psychophysical law parsimony.',
      },
    },
  },
  {
    id: 'mind-q165',
    number: 165,
    tier: 'Intermediate',
    subfield: SF.FUNCTIONALISM,
    topic: 'Clark & Chalmers: Four "Glue and Trust" Criteria',
    sourceAnchor: 'Andy Clark & David Chalmers, "The Extended Mind" (1998)',
    stem: 'Why do Clark and Chalmers count Otto’s pocket notebook as part of his extended belief system while denying that every encyclopedia in a public library counts as part of your beliefs?',
    options: [
      'Because Otto’s notebook meets strict functional coupling criteria ("glue and trust"): it is constantly carried/available, automatically endorsed without critical scrutiny, and easily retrieved whenever relevant',
      'Because public libraries charge overdue fees that break causal closure',
      'Because Otto’s notebook contains intrinsic Cartesian qualia whereas library books contain derived ink',
      'Because library books contain wide semantic content whereas notebooks contain only narrow syntax',
    ],
    correctIndex: 0,
    correctExplanation:
      'To forestall "cognitive bloat" objections, Clark and Chalmers require reliable availability, automatic non-skeptical endorsement, direct accessibility, and (tentatively) past conscious endorsement—conditions Otto’s notebook meets and distant library volumes fail.',
    teachingTakeaway:
      'Extended Mind ≠ "everything on Google is in my head!" Otto’s notebook qualifies only via constant portability, automatic trust, and fluent retrieval.',
    distractorAnalysis: {
      1: {
        trapName: 'Facetious Distractor',
        whyTempting: 'Public libraries have rules.',
        refutation: 'Overdue fees are irrelevant; the distinction rests on reliable functional availability and automatic endorsement.',
      },
      2: {
        trapName: 'Qualia Conflation',
        whyTempting: 'Both notebooks and books use ink.',
        refutation: 'Paper notebooks have no qualia—Extended Mind concerns *dispositional belief vehicles*, not conscious feels.',
      },
      3: {
        trapName: 'Wide-vs-Narrow Mix-Up',
        whyTempting: 'Extended Mind is called active externalism.',
        refutation: 'Ink words in both books carry public semantics; the difference is real-time *functional integration*.',
      },
    },
  },
  {
    id: 'mind-q166',
    number: 166,
    tier: 'Intermediate',
    subfield: SF.INTENTIONALITY,
    topic: 'Searle’s "The Background"',
    sourceAnchor: 'John R. Searle, Intentionality (1983), Ch. 5',
    stem: 'What problem does John Searle’s concept of "The Background" solve using the contrast between "Cut the grass," "Cut the cake," and "Cut the hair"?',
    options: [
      'Even literal sentences radically underdetermine action unless backed by pre-intentional, non-representational biological and cultural capacities ("Background") rather than an infinite regress of explicit rules',
      'Computers cannot process the English word "cut" because English is not a Mentalese language',
      'Every intentional verb lacks truth-conditions unless verified by Twin Earth chemistry',
      'Human intentions require unconscious Cartesian pineal impulses to distinguish cakes from grass',
    ],
    correctIndex: 0,
    correctExplanation:
      'The verb "cut" remains literally univocal, yet calls for a lawnmower on grass, a knife on cake, and scissors on hair. Explicit rules explaining how to apply rules would regress infinitely—halted only by non-representational Background know-how.',
    teachingTakeaway:
      'Why don’t we try mowing birthday cakes? Not because we stored an infinite list of rules, but because non-representational Background skills ground interpretation.',
    distractorAnalysis: {
      1: {
        trapName: 'Mentalese Reversal',
        whyTempting: 'Fodor and Searle disagree.',
        refutation: 'The argument targets *any* rule-representation regress (including human explicit mental rules), not English vs. Mentalese.',
      },
      2: {
        trapName: 'Twin-Earth Intrusion',
        whyTempting: 'Context alters meaning.',
        refutation: 'Searle’s Background is *neuro-biological and cultural skill*, not Putnam’s natural-kind microchemistry.',
      },
      3: {
        trapName: 'Cartesian Insertion',
        whyTempting: 'Pre-intentional sounds mysterious.',
        refutation: 'Searle treats the Background as thoroughly biological neural know-how.',
      },
    },
  },
  {
    id: 'mind-q167',
    number: 167,
    tier: 'Intermediate',
    subfield: SF.INTENTIONALITY,
    topic: 'Millikan: Proper Functions & Rare Success',
    sourceAnchor: 'Ruth Millikan, Language, Thought, and Other Biological Categories (1984), Ch. 1',
    stem: 'Why does Ruth Millikan insist that a biological trait’s "Proper Function" CANNOT be equated with what it *statistically usually* does today?',
    options: [
      'Because many traits (like sperm cells or alarm calls) fail statistically most of the time, yet retain their Proper Function of fertilizing or warning because past ancestral successes caused the trait to be copied',
      'Because biological organs only gain Proper Functions through conscious human language conventions',
      'Because statistical regularities violate the Causal Closure of the Physical',
      'Because Fodor’s Asymmetric Dependence requires traits to succeed 100% of the time without exception',
    ],
    correctIndex: 0,
    correctExplanation:
      'Over 99.9% of mammalian sperm never fertilize an egg, and many eyes/hearts malfunction in disease—yet their *Proper Function* is fixed historically by what ancestral tokens did that explained their reproductive survival, not present statistical averages.',
    teachingTakeaway:
      'Proper Function = *historical evolutionary why* (why the trait survived), NOT *statistical frequency* (most alarms or sperm miss!).',
    distractorAnalysis: {
      1: {
        trapName: 'Conventionalist Error',
        whyTempting: 'Later chapters cover human language.',
        refutation: 'Millikan builds bio-functions first in *non-linguistic evolutionary biology* before explaining human speech.',
      },
      2: {
        trapName: 'Physical-Closure Confusion',
        whyTempting: 'Normativity raises physicalist questions.',
        refutation: 'Millikan naturalizes Proper Functions completely within causal Darwinian physics.',
      },
      3: {
        trapName: 'Fodorian Mischaracterization',
        whyTempting: 'Fodor requires nomic laws.',
        refutation: 'Fodor’s nomic laws are ceteris paribus (not 100% exceptionless), and Millikan specifically opposes Fodor’s synchronic approach.',
      },
    },
  },
  {
    id: 'mind-q168',
    number: 168,
    tier: 'Intermediate',
    subfield: SF.EXTERNALISM,
    topic: 'Davidson’s Swampman Thought Experiment',
    sourceAnchor: 'Donald Davidson, "Knowing One’s Own Mind" (1987)',
    stem: 'When lightning converts a dead log into an exact molecular duplicate of Donald Davidson ("Swampman"), what does Davidson famously maintain about Swampman’s first utterances?',
    options: [
      'At the moment of creation, Swampman’s sounds mean nothing and express no real thoughts about Davidson’s friends because he lacks any past causal history connecting him to those objects or speakers',
      'Swampman instantly inherits every memory and semantic reference belonging to Davidson',
      'Swampman proves substance dualism because lightning cannot assemble functional neurons',
      'Swampman possesses narrow Mentalese concepts superior to evolutionary human concepts',
    ],
    correctIndex: 0,
    correctExplanation:
      'Because Davidson ties word-meaning and intentional content constitutively to historical causal interaction and triangulation, accidental Swampman initially utters noise without genuine referential thoughts—until he interacts with the world over time.',
    teachingTakeaway:
      'Same internal brain at t=0, zero causal history = zero determinate reference initially (testing historical externalism vs. synchronic functionalism).',
    distractorAnalysis: {
      1: {
        trapName: 'Internalist Intuition Trap',
        whyTempting: 'Many philosophers think Swampman *would* have thoughts immediately!',
        refutation: 'Internalists hold that intuition, whereas *Davidson himself* explicitly denies initial thought/meaning to Swampman.',
      },
      2: {
        trapName: 'Physical Impossibility Miss',
        whyTempting: 'Lightning making a human is physically astronomical.',
        refutation: 'Davidson explicitly stipulates Swampman IS an atom-for-atom physical duplicate to isolate causal history conceptually.',
      },
      3: {
        trapName: 'Fodorian Projection',
        whyTempting: 'Fodor argues Swampman has Mentalese.',
        refutation: 'Davidson does not endorse Mentalese narrow concepts; he uses Swampman to defend historical externalism.',
      },
    },
  },
  {
    id: 'mind-q169',
    number: 169,
    tier: 'Intermediate',
    subfield: SF.MENTAL_CAUSATION,
    topic: 'Davidson: Deviant Causal Chains',
    sourceAnchor: 'Donald Davidson, "Freedom to Act" (1973)',
    stem: 'What does Davidson’s "Nervous Mountain Climber" case demonstrate about the causal theory of intentional action?',
    options: [
      'Having an appropriate belief and desire that *cause* the desired physical outcome is insufficient for intentional action if the causal route is "deviant" (e.g., nervousness at holding the intention makes him lose his grip accidentally)',
      'Desires can never cause any bodily muscle contractions under physical laws',
      'Intentional actions occur solely inside an immaterial realm outside physical causation',
      'Mountain climbers lack second-order volitions whenever they experience fear',
    ],
    correctIndex: 0,
    correctExplanation:
      'A climber wants to lighten his load by dropping his partner and believes letting go will achieve this; that very thought so unnerves him that his fingers tremble open involuntarily. Belief + desire caused the drop, yet *not intentionally*—exposing deviant causal chains.',
    teachingTakeaway:
      'Right Reason + Right Effect ≠ Intentional Action if the causal path detours through involuntary trembling ("caused in the wrong way")!',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Causalist Regression',
        whyTempting: 'Deviant chains challenge Davidson’s own 1963 causal theory.',
        refutation: 'Davidson still defends causalism, acknowledging deviant chains mark a sharp unsolved constraint on *how* reasons must cause action.',
      },
      2: {
        trapName: 'Dualist Fabrication',
        whyTempting: 'Action theory mentions mental agency.',
        refutation: 'Davidson rejects dualist non-physical action realms completely.',
      },
      3: {
        trapName: 'Frankfurt Swap',
        whyTempting: 'Second-order volitions regulate fear/impulses.',
        refutation: 'Frankfurt’s hierarchical volitions concern autonomy/personhood, not Davidson’s deviant-pathway causal trigger.',
      },
    },
  },
  {
    id: 'mind-q170',
    number: 170,
    tier: 'Intermediate',
    subfield: SF.PERSONAL_IDENTITY,
    topic: 'Parfit’s Branch-Line Teletransporter',
    sourceAnchor: 'Derek Parfit, Reasons and Persons (1984), Ch. 10',
    stem: 'Why does Derek Parfit introduce the "Branch-Line" Teletransporter variant (where the Earth scanner malfunctions and leaves the original human alive briefly while a duplicate wakes on Mars)?',
    options: [
      'To undermine "survival = strict one-to-one numerical identity": the dying Earth person knows his duplicate on Mars holds full Relation R, showing that having an exact survivor on Mars matters prudentially even when strict identity fails',
      'To prove teletransportation is strictly identical to murder because atoms never physically fly to Mars',
      'To demonstrate that Cartesian immaterial souls travel faster than light between Earth and Mars',
      'To vindicate Thomas Reid’s claim that direct childhood memory alone determines identity',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Simple Teletransportation, the Earth body is vaporized so Mars-you looks like survival; in the Branch-Line malfunction, two coexisting people share your past—forcing us to separate one-to-one numerical identity from survival-via-Relation-R.',
    teachingTakeaway:
      'Simple Teletransporter looks like normal travel; Branch-Line (original stays alive for a few days!) exposes why Relation R doesn’t obey one-to-one identity.',
    distractorAnalysis: {
      1: {
        trapName: 'Biological-Continuity Premise Swap',
        whyTempting: 'Critics think blueprint-replication is death.',
        refutation: 'Parfit specifically uses Branch-Line to argue the exact *opposite*: knowing Mars-you survives should console the dying Earth original!',
      },
      2: {
        trapName: 'Soul-Teleportation Fiction',
        whyTempting: 'Personal survival evokes souls.',
        refutation: 'Parfit is a strict Reductionist rejecting immaterial soul-substances.',
      },
      3: {
        trapName: 'Direct-Memory Misattribution',
        whyTempting: 'Mars-you remembers Earth life.',
        refutation: 'Reid attacked direct memory; Parfit repairs it with overlapping continuity and challenges *identity* itself.',
      },
    },
  },
  {
    id: 'mind-q171',
    number: 171,
    tier: 'Intermediate',
    subfield: SF.PERSONAL_IDENTITY,
    topic: 'Olson: Fetus & Persistent Vegetative State Arguments',
    sourceAnchor: 'Eric T. Olson, The Human Animal (1997), Ch. 4',
    stem: 'How does Eric Olson use the early human fetus and Persistent Vegetative State (PVS) patients to argue for Animalism against Neo-Lockeanism?',
    options: [
      'Every biological human animal begins life as a mindless fetus and can persist biologically in PVS without psychology; therefore if we are essentially psychological persons, you were never that fetus and die before your biological body stops breathing',
      'Human fetuses already possess rich episodic autobiographical memories before brain development',
      'PVS patients prove immaterial souls leave the body prior to brain injury',
      'Animalism concludes psychological continuity never exists in adult human beings',
    ],
    correctIndex: 0,
    correctExplanation:
      'Olson confronts Neo-Lockeans with stark consequences: if you are essentially a psychological continuant, then the fetus in your mother’s womb wasn’t *you* (it never had psychology!), and severe cortical loss leaving a living biological body in PVS destroys *you* while leaving a living human organism in the bed.',
    teachingTakeaway:
      'Olson’s Fetus/PVS squeeze: "Look at your baby ultrasound and think of late Alzheimer’s/PVS—didn’t *you* exist before your cerebrum formed, and don’t *you* survive biologically in that bed?"',
    distractorAnalysis: {
      1: {
        trapName: 'Empirical Absurdity',
        whyTempting: 'Fetuses are continuous with adults.',
        refutation: 'Early fetuses lack functional cortices and autobiographical episodic memories altogether.',
      },
      2: {
        trapName: 'Cartesian Injection',
        whyTempting: 'Consciousness loss resembles death.',
        refutation: 'Olson is a naturalistic materialist arguing strictly about biological organisms, not souls.',
      },
      3: {
        trapName: 'Non-Sequitur Extremism',
        whyTempting: 'Animalism downplays psychology as essential.',
        refutation: 'Olson readily grants adults *have* rich psychology—he merely denies psychological continuity is our *persistence condition*.',
      },
    },
  },
  {
    id: 'mind-q172',
    number: 172,
    tier: 'Intermediate',
    subfield: SF.INTENTIONALITY,
    topic: 'Anscombe: Knowledge Without Observation',
    sourceAnchor: 'G.E.M. Anscombe, Intention (1957), §§8, 28–32',
    stem: 'What does G.E.M. Anscombe identify as "practical knowledge" or "knowledge without observation" in intentional bodily action?',
    options: [
      'Knowing directly what you are intentionally doing (e.g., sawing a plank or the position of your crossed legs) without gathering sensory evidence or watching yourself from outside',
      'A priori mathematical certainty derived strictly from Cartesian clear and distinct ideas',
      'Purely behavioral predictions inferred statistically from other people’s bodily twitches',
      'Telepathic knowledge of another person’s Twin Earth H2O environment',
    ],
    correctIndex: 0,
    correctExplanation:
      'When asked "Why are you waving your arm?" or "What are you writing?", an intentional agent answers directly without peeking in a mirror or inspecting muscle telemetry—practical knowledge is the *cause* of what it understands, reversing passive observational epistemology.',
    teachingTakeaway:
      'Observational knowledge tracks what already happened (detective); Practical knowledge is non-observational agential grasp of what you are doing right now.',
    distractorAnalysis: {
      1: {
        trapName: 'Cartesian A Priori Error',
        whyTempting: '"Without observation" sounds rationalist a priori.',
        refutation: 'Knowing you are making coffee without peeking at your hands is empirical practical agency, not innate rationalist geometry.',
      },
      2: {
        trapName: 'Third-Person Inversion',
        whyTempting: 'Statistical prediction helps read others.',
        refutation: 'Anscombe characterizes *first-person* agential knowledge of one’s own movements.',
      },
      3: {
        trapName: 'Semantic Externalism Mix-Up',
        whyTempting: 'Self-knowledge overlaps with externalism debates.',
        refutation: 'Anscombe’s 1957 *Intention* focuses on practical agency, predating Putnam’s Twin Earth.',
      },
    },
  },

  // ADVANCED (Q173–Q187)
  {
    id: 'mind-q173',
    number: 173,
    tier: 'Advanced',
    subfield: SF.DUALISM,
    topic: 'Chalmers’s Conceivability & 2D Semantics Link',
    sourceAnchor: 'David Chalmers, The Conscious Mind (1996); "The Two-Dimensional Argument" (2009)',
    stem: 'In modern modal arguments for property dualism, why must a dualist distinguish *prima facie* conceivability from *ideal positive* conceivability?',
    options: [
      'Because naive *prima facie* imaginability often overlooks hidden contradictions (like imagining a largest prime number before doing the proof), whereas dualists claim mind-without-body (or zombie world) survives ideal rational reflection without contradiction',
      'Because *prima facie* conceivability guarantees metaphysical impossibility automatically',
      'Because *ideal* conceivability applies strictly to Descartes’s pineal gland anatomy',
      'Because physicalists accept ideal conceivability while rejecting prima facie imaginability',
    ],
    correctIndex: 0,
    correctExplanation:
      'Arnauld-style critics note superficial conceiving ("Goldbach’s conjecture is false" or "Water isn’t H2O") proves nothing if rational reflection or a posteriori facts expose contradiction; only *ideal positive* conceivability under primary intensions supports modal possibility.',
    teachingTakeaway:
      'Superficial imagining (prima facie) fails all the time; serious modal dualism demands coherent reflection surviving full ideal scrutiny (ideal positive).',
    distractorAnalysis: {
      1: {
        trapName: 'Modal Polarity Error',
        whyTempting: 'Conceivability links to possibility.',
        refutation: 'Prima facie errors certainly do not entail metaphysical *impossibility*—they just fail to *establish* possibility.',
      },
      2: {
        trapName: 'Anatomical Anachronism',
        whyTempting: 'Descartes pioneered conceivability.',
        refutation: 'Ideal positive conceivability is contemporary modal epistemology (Chalmers/Yablo), wholly independent of pineal anatomy.',
      },
      3: {
        trapName: 'Type-A/B Inversion',
        whyTempting: 'Type-B physicalists grant some conceivability.',
        refutation: 'Type-A physicalists deny *ideal* conceivability of zombies altogether once functional truths are grasped!',
      },
    },
  },
  {
    id: 'mind-q174',
    number: 174,
    tier: 'Advanced',
    subfield: SF.BEHAVIORISM_IDENTITY,
    topic: 'Smart’s Objection 4 & Topic-Neutrality Limits',
    sourceAnchor: 'J.J.C. Smart, "Sensations and Brain Processes" (1959)',
    stem: 'What hidden dilemma did critics quickly detect in J.J.C. Smart’s "topic-neutral" strategy for identifying yellow afterimages with gray neural firing?',
    options: [
      'Smart translates "I see a yellow-orange afterimage" via "something like what happens when an orange is before me"—yet what explains the *similarity* ("like") between afterimages and real oranges if not the phenomenal yellowishness itself?',
      'Smart’s translations assume Cartesian immaterial substances exist inside gray matter',
      'Smart concedes every mental word is analytically synonymous with a neurochemical equation',
      'Topic-neutrality only applies to auditory hallucinations and fails for physical pain',
    ],
    correctIndex: 0,
    correctExplanation:
      'Smart’s brilliant topic-neutral move ("something going on like...") clears semantic space for physicalism, yet critics (and later Kripke/Levine) press that *what makes* seeing an orange and an afterimage "alike" seems to reintroduce the phenomenal feel Smart meant to neutralize.',
    teachingTakeaway:
      'Smart’s topic-neutrality dodges "yellow neurons"—yet critics ask: "What fixes the ‘like’ in *something like seeing an orange*, other than qualitative yellow feel?"',
    distractorAnalysis: {
      1: {
        trapName: 'Dualist Attribution Error',
        whyTempting: 'Topic-neutrality avoids assuming physicality in its wording.',
        refutation: '"Topic-neutral" simply leaves materiality *open* in ordinary language so empirical science—not dualism—can settle it as physical.',
      },
      2: {
        trapName: 'Synonymy Reversal',
        whyTempting: 'Topic-neutrality is a translation.',
        refutation: 'Smart crafted topic-neutrality *specifically to avoid* claiming mental words are synonymous with neural terms.',
      },
      3: {
        trapName: 'Scope Fabrication',
        whyTempting: 'His classic example is a yellow-orange afterimage.',
        refutation: 'Smart applies topic-neutral translations broadly across aches, pains, and sensory experiences.',
      },
    },
  },
  {
    id: 'mind-q175',
    number: 175,
    tier: 'Advanced',
    subfield: SF.FUNCTIONALISM,
    topic: 'Shoemaker vs. Block on Absent Qualia',
    sourceAnchor: 'Sydney Shoemaker, "Absent Qualia Are Impossible" (1975/1981); Ned Block (1980)',
    stem: 'How did Sydney Shoemaker argue against Ned Block that "Absent Qualia" (two functionally identical systems where one feels pain and the other feels nothing) are impossible?',
    options: [
      'If a state’s qualitative character played ZERO causal role in producing introspective judgments, attention, and memory reports, then even a conscious person could never notice or report her own qualia; hence any functional duplicate sharing all introspective belief-causes must share qualia',
      'By claiming the entire population of China forms a biological brain atom by atom',
      'By adopting Frankish’s Illusionism and denying qualitative experience exists anywhere',
      'By proving functionalism reduces strictly to human C-fiber neuroanatomy',
    ],
    correctIndex: 0,
    correctExplanation:
      'Shoemaker presses an epistemic dilemma on Absent Qualia: if qualia affect your introspective beliefs ("I feel red!"), then a functional duplicate lacking qualia cannot share identical introspective causal wiring—so Absent Qualia collapses into epiphenomenalism unless functional role entails qualia.',
    teachingTakeaway:
      'Shoemaker’s trap for Absent Qualia: if qualia cause *nothing* in introspection, how do you know you have them? If they *do* play an introspective causal role, functional duplicates can’t lack them!',
    distractorAnalysis: {
      1: {
        trapName: 'Empirical Distortion',
        whyTempting: 'Refers to Block’s China Brain.',
        refutation: 'China Brain uses citizens on radios, not human neurons—Shoemaker’s point is causal-functional symmetry, not carbon atoms.',
      },
      2: {
        trapName: 'Illusionist Anachronism',
        whyTempting: 'Denying absent qualia looks radical.',
        refutation: 'Shoemaker affirms qualia are wholly real and functionally active—not an illusion.',
      },
      3: {
        trapName: 'Type-Identity Flip',
        whyTempting: 'Both reject functional-absent gaps.',
        refutation: 'Shoemaker defends functionalism *against* biological chauvinism.',
      },
    },
  },
  {
    id: 'mind-q176',
    number: 176,
    tier: 'Advanced',
    subfield: SF.FUNCTIONALISM,
    topic: 'Rupert vs. Clark & Chalmers: Hypothesis of Embedded Cognition',
    sourceAnchor: 'Robert Rupert, "Challenges to the Hypothesis of Extended Cognition" (2004)',
    stem: 'What more conservative alternative does Robert Rupert defend against Clark and Chalmers’s Extended Mind ("Hypothesis of Extended Cognition")?',
    options: [
      'The Hypothesis of *Embedded* Cognition (HEMC): cognitive systems remain strictly skull-bound organisms whose internal neural mechanisms cleverly exploit and scaffold onto external props without absorbing those props into mind itself',
      'Radical Rylean behaviorism treating all internal neural memories as category mistakes',
      'Cartesian substance dualism placing Otto’s memories inside an unextended soul',
      'Complete eliminativism denying that either Otto or Inga holds genuine beliefs',
    ],
    correctIndex: 0,
    correctExplanation:
      'Rupert notes empirical memory psychology (negative transfer, generation effects, chunking limits) tracks internal biological memory traces cleanly, making "embedded scaffolding" methodologically cleaner than merging notebooks and neurons into one "extended" natural kind.',
    teachingTakeaway:
      'Extended Mind = brain + notebook form ONE literal mind; Embedded Cognition (Rupert) = skull-bound brain tightly *uses* external tools without becoming them.',
    distractorAnalysis: {
      1: {
        trapName: 'Behaviorist Misread',
        whyTempting: 'Both look outward at bodily action.',
        refutation: 'Rupert preserves internal neural memory psychology explicitly against behaviorism.',
      },
      2: {
        trapName: 'Dualist Injection',
        whyTempting: 'Resisting extended notebooks sounds conservative.',
        refutation: 'Rupert’s defense rests strictly on empirical cognitive-psychology methodology, not dualism.',
      },
      3: {
        trapName: 'Eliminativist Error',
        whyTempting: 'Critiquing Otto’s belief sounds skeptical.',
        refutation: 'Rupert affirms internal beliefs (Inga) while debating where Otto’s notebook sits ontologically.',
      },
    },
  },
  {
    id: 'mind-q177',
    number: 177,
    tier: 'Advanced',
    subfield: SF.MENTAL_CAUSATION,
    topic: 'Davidson: Homonomic vs. Heteronomic Laws',
    sourceAnchor: 'Donald Davidson, "Mental Events" (1970)',
    stem: 'In Donald Davidson’s "Mental Events," what crucial distinction separates *homonomic* from *heteronomic* generalizations?',
    options: [
      'Homonomic generalizations can be sharpened into strict, exceptionless laws within a single closed vocabulary (physics), whereas heteronomic psychophysical generalizations ("beliefs lead to movements") cross disparate vocabularies and can never become strict laws',
      'Homonomic laws apply strictly to identical twins on Twin Earth, whereas heteronomic laws govern octopuses',
      'Homonomic laws are formulated purely by behaviorists, whereas heteronomic laws belong to Descartes',
      'Davidson argues mental concepts obey strict homonomic laws inside psychology alone',
    ],
    correctIndex: 0,
    correctExplanation:
      'Davidson grants rough predictive correlations between mental and physical descriptions (*heteronomic* generalizations), yet argues only a closed physical system governed by unified constitutive principles admits strict exceptionless *homonomic* laws.',
    teachingTakeaway:
      'Heteronomic = rough cross-level rules of thumb (can’t be made strict); Homonomic = closed within physics (strict deterministic laws).',
    distractorAnalysis: {
      1: {
        trapName: 'Semantic Externalism Blend',
        whyTempting: 'Prefixes homo-/hetero- invite twin pairs.',
        refutation: 'Davidson’s 1970 distinction concerns *scientific vocabularies* (same-vocabulary vs. cross-vocabulary), not Twin Earth.',
      },
      2: {
        trapName: 'Historical Error',
        whyTempting: 'Behaviorism and Descartes also debate laws.',
        refutation: 'These are Davidson’s own technical terms for intra-level vs. bridge-law predictability.',
      },
      3: {
        trapName: 'Psychological Law Inversion',
        whyTempting: 'Fodor treats psychology as autonomous.',
        refutation: 'Davidson explicitly denies *strict* exceptionless homonomic laws exist in psychology either (mental is anomalous both psychophysically and intra-psychologically!).',
      },
    },
  },
  {
    id: 'mind-q178',
    number: 178,
    tier: 'Advanced',
    subfield: SF.MENTAL_CAUSATION,
    topic: 'Kim: Epiphenomenalism vs. Overdetermination in Exclusion',
    sourceAnchor: 'Jaegwon Kim, Mind in a Physical World (1998), Ch. 2',
    stem: 'Why does Jaegwon Kim reject defending non-reductive mental causation by embracing "benign causal overdetermination" (allowing both M and its supervenience base P to cause `P*`)?',
    options: [
      'Because unlike two independent bullets, M *supervenes* on P: if P had not occurred, M wouldn’t automatically cause `P*` on its own anyway—and claiming `P*` gets doubly caused every single time you move a finger violates physical causal economy and closure',
      'Because overdetermination implies P has zero physical causal power of its own',
      'Because Kim believes supervenience is logically false in every possible world',
      'Because benign overdetermination forces non-reductive physicalists to adopt Rylean behaviorism',
    ],
    correctIndex: 0,
    correctExplanation:
      'In genuine double-bullet overdetermination, either sniper suffices if the other misses; in supervening mental causation, M depends asymmetrically on P (so M can’t fire without some physical base) and physical closure renders any extra causal push by irreducible M either redundant or closure-breaking.',
    teachingTakeaway:
      'Two independent bullets = real overdetermination; M supervening on P = M isn’t independent of physical bases, so calling it a second full cause collapses under exclusion.',
    distractorAnalysis: {
      1: {
        trapName: 'Physical Power Inversion',
        whyTempting: 'Exclusion pits M against P.',
        refutation: 'Kim never doubts P’s physical causal sufficiency—it’s M whose causal role is threatened.',
      },
      2: {
        trapName: 'Supervenience Misreading',
        whyTempting: 'Kim critiques supervenience models.',
        refutation: 'Kim accepts physical-to-mental supervenience; he argues *that very supervenience* exposes the exclusion dilemma!',
      },
      3: {
        trapName: 'Behaviorist Non-Sequitur',
        whyTempting: 'Behaviorists bypass brain causation.',
        refutation: 'Overdetermination does not entail behaviorism.',
      },
    },
  },
  {
    id: 'mind-q179',
    number: 179,
    tier: 'Advanced',
    subfield: SF.INTENTIONALITY,
    topic: 'Dennett’s "Real Patterns" vs. Instrumentalism & Fodor',
    sourceAnchor: 'Daniel C. Dennett, "Real Patterns" (Journal of Philosophy, 1991)',
    stem: 'In "Real Patterns," how does Daniel Dennett position his "mild realism" about beliefs between Jerry Fodor’s industrial-strength realism and Churchland’s eliminativism?',
    options: [
      'Like Conway’s Game of Life gliders, beliefs are genuine objective informational patterns offering massive algorithmic data compression over raw pixel/neural noise—real without being discrete Mentalese sentences in the head',
      'Beliefs are purely convenient linguistic illusions with zero objective predictive basis',
      'Beliefs are identical to immaterial Cartesian ideas unaccessible from a third-person behavioral stance',
      'Beliefs exist only when printed in explicit English sentences inside frontal cortex neurons',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dennett uses Chaitin-Kolmogorov algorithmic compressibility and Conway’s *Game of Life* gliders to argue beliefs are *real* patterns (against eliminativism/fictionalism), yet observer-and-pattern-level rather than discrete Fodorian Mentalese boxes in the brain.',
    teachingTakeaway:
      'Fodor = beliefs are real syntactic tokens inside the head; Churchland = beliefs are false myths; Dennett = beliefs are genuine, compressible behavioral *glider* patterns.',
    distractorAnalysis: {
      1: {
        trapName: 'Pure Fictionalism Trap',
        whyTempting: 'Critics constantly accuse Dennett of instrumentalism.',
        refutation: 'Dennett wrote "Real Patterns" specifically to refute pure fictionalism/instrumentalism via objective algorithmic compressibility.',
      },
      2: {
        trapName: 'Cartesian Misreading',
        whyTempting: 'Beliefs resist microphysical reduction.',
        refutation: 'Dennett’s mild realism is fiercely naturalistic and anti-Cartesian.',
      },
      3: {
        trapName: 'Fodorian Collapse',
        whyTempting: 'Fodor is Dennett’s direct interlocutor.',
        refutation: 'Discrete brain-sentences define *Fodor’s* Language of Thought, which Dennett explicitly opposes.',
      },
    },
  },
  {
    id: 'mind-q180',
    number: 180,
    tier: 'Advanced',
    subfield: SF.INTENTIONALITY,
    topic: 'Dretske: Digital vs. Analog Information Encoding',
    sourceAnchor: 'Fred Dretske, Knowledge and the Flow of Information (1981), Ch. 6',
    stem: 'Why does Fred Dretske distinguish "analog" from "digital" information encoding when explaining perceptual belief formation?',
    options: [
      'Sensory experience carries rich *analog* information (a cup’s exact shade, shape, and angle together), whereas conceptual belief extracts *digital* information ("that the cup is red") by stripping away irrelevant nested details',
      'Analog signals exist exclusively in vacuum tubes whereas digital signals exist exclusively in human languages',
      'Digital encoding causes Fodor’s Disjunction Problem while analog signals possess Cartesian infallibility',
      'Digital states carry infinitely more fine-grained visual detail than analog perceptual states',
    ],
    correctIndex: 0,
    correctExplanation:
      'A photograph carries *analog* information (every pixel detail simultaneously), whereas saying "There is coffee in the cup" converts one piece into *digital* propositional form—explaining how belief abstracts discrete categories out of rich perception.',
    teachingTakeaway:
      'Perception = rich Analog stream (bundles of nested detail); Belief = Digitized extraction ("the cup is red" ignores exact shade & angle).',
    distractorAnalysis: {
      1: {
        trapName: 'Engineering Literalism Trap',
        whyTempting: '"Analog" and "digital" come from electronics.',
        refutation: 'Dretske redefines them information-theoretically: analog = carries additional nested facts; digital = carries *just* the fact that *s is F*.',
      },
      2: {
        trapName: 'Disjunction Confusion',
        whyTempting: 'Information theory underlies both.',
        refutation: 'Neither analog nor digital encoding grants Cartesian infallibility.',
      },
      3: {
        trapName: 'Resolution Reversal',
        whyTempting: '"Digital HD" sounds sharper in modern marketing.',
        refutation: 'In Dretske’s information sense, *analog* perception carries vastly more unextracted detail than discrete *digital* categorization!',
      },
    },
  },
  {
    id: 'mind-q181',
    number: 181,
    tier: 'Advanced',
    subfield: SF.EXTERNALISM,
    topic: 'Burge: Reply to the "Idiolect / Word-Misuse" Objection',
    sourceAnchor: 'Tyler Burge, "Individualism and the Mental" (1979), Section II–III',
    stem: 'How does Tyler Burge refute critics who argue the "arthritis in my thigh" patient simply misunderstands English and really holds a *true* private belief about an idiosyncratic concept (`tharthritis`)?',
    options: [
      'The patient explicitly defers to medical experts’ usage, accepts correction ("Oh, I didn’t know arthritis is only in joints!"), and ordinary psychological practice genuinely evaluates him as mistaken *about arthritis*—showing community norms individuate his concept',
      'Burge proves human minds lack any private concepts whatsoever about bodily pain',
      'Burge argues the patient’s molecular twin in Twin-Community has different internal brain tissue',
      'Burge claims dictionaries are legally binding on neurobiology via physical causal closure',
    ],
    correctIndex: 0,
    correctExplanation:
      'If the patient held a private `tharthritis` belief meaning "joint-or-thigh pain," he wouldn’t treat the doctor’s correction as falsifying his belief! His linguistic deference proves he was thinking with the community’s shared *arthritis* concept all along.',
    teachingTakeaway:
      'Test for social externalism: when the doctor says "Arthritis only occurs in joints," the patient agrees "Oh, then I was *wrong*!"—proving he meant *arthritis*, not a private `tharthritis`.',
    distractorAnalysis: {
      1: {
        trapName: 'Overstatement Trap',
        whyTempting: 'Burge limits pure individualism.',
        refutation: 'Burge does not deny people can coin private stipulative terms; his point concerns ordinary deferential public concepts.',
      },
      2: {
        trapName: 'Thought-Experiment Violation',
        whyTempting: 'External differences often correlate internally.',
        refutation: 'Burge explicitly stipulates both twins are *microphysically identical* inside their bodies.',
      },
      3: {
        trapName: 'Category Mismatch',
        whyTempting: 'Dictionaries represent social norms.',
        refutation: 'Semantic deference is normative-epistemic, not a causal law of neurobiology.',
      },
    },
  },
  {
    id: 'mind-q182',
    number: 182,
    tier: 'Advanced',
    subfield: SF.EXTERNALISM,
    topic: 'Davidson’s Epistemic Triangulation',
    sourceAnchor: 'Donald Davidson, "The Second Person" (1992) & "The Emergence of Thought" (1997)',
    stem: 'What problem in naturalistic reference does Donald Davidson’s "Triangulation" try to solve that a solitary organism interacting with a world cannot solve alone?',
    options: [
      'Pinpointing *where* along the causal chain (photons at the retina vs. the distal barking dog) an isolated creature’s response is directed—requiring a *second* creature mutually reacting to both the first creature and the shared distal stimulus',
      'Explaining why Swampman immediately remembers childhood poetry upon lightning creation',
      'Proving three Cartesian substances (mind, body, pineal gland) form a geometric triangle',
      'Showing how private ostensive definition fixes mathematical meanings in isolation',
    ],
    correctIndex: 0,
    correctExplanation:
      'A solitary creature’s stimulus-response chain runs through retina, optic nerve, dog, and sun—so what fixes *the distal dog* as its object? Intersecting two speakers’ responses triangulates on the shared external cause (and creates the concept of objective error!).',
    teachingTakeaway:
      'One creature = ambiguous line from world to brain; Two creatures watching each other react to the same dog = two lines intersecting on the *dog* (Triangulation)!',
    distractorAnalysis: {
      1: {
        trapName: 'Swampman Contradiction',
        whyTempting: 'Davidson authored both Swampman and Triangulation.',
        refutation: 'Davidson explicitly *denies* Swampman has thoughts initially precisely because he lacks historical triangulation!',
      },
      2: {
        trapName: 'Literal Geometry Trap',
        whyTempting: '"Triangulation" sounds spatial-Cartesian.',
        refutation: 'Davidson’s triangle connects *Speaker 1, Speaker 2, and Shared World Object*, not Descartes’s pineal gland.',
      },
      3: {
        trapName: 'Anti-Wittgensteinian Error',
        whyTempting: 'Looks at reference-fixing.',
        refutation: 'Triangulation actually echoes Wittgenstein’s anti-solitary rule-following insight: isolated solitary minds cannot fix objective error.',
      },
    },
  },
  {
    id: 'mind-q183',
    number: 183,
    tier: 'Advanced',
    subfield: SF.PERSONAL_IDENTITY,
    topic: 'Baker’s Constitution View vs. Olson’s Animalism',
    sourceAnchor: 'Lynne Rudder Baker, Persons and Bodies (2000)',
    stem: 'How does Lynne Rudder Baker’s "Constitution View" respond to Eric Olson’s "Too-Many-Thinkers" objection without abandoning non-animal personhood?',
    options: [
      'Just as a lump of marble *constitutes* Michelangelo’s *David* without creating two separate statues, the biological animal *constitutes* the person (sharing its thoughts derivatively) rather than creating two independent thinking subjects',
      'By claiming the biological animal has zero brain activity while an immaterial soul thinks nearby',
      'By accepting that there really are two unrelated Cartesian minds inside every human skull',
      'By collapsing personhood strictly into animal metabolism so you died only when biological breathing stops',
    ],
    correctIndex: 0,
    correctExplanation:
      'Baker distinguishes "x is *nonderivatively* F" from "x is *derivatively* F": the person has first-person perspective essentially/nonderivatively, and the constituting human animal thinks *derivatively* solely by constituting that single thinking person—like statue and marble sharing weight.',
    teachingTakeaway:
      'Baker’s answer to Too-Many-Thinkers: Statue and marble share *one* weight without double-counting weight; Person and animal share *one* thought via constitution!',
    distractorAnalysis: {
      1: {
        trapName: 'Dualist Fabrication',
        whyTempting: 'Distinguishing person from animal sounds dualist.',
        refutation: 'Baker’s Constitution View is strictly materialist/physicalist—rejecting immaterial souls.',
      },
      2: {
        trapName: 'Bullet-Biting Distortion',
        whyTempting: 'Two thinkers is Olson’s reductio.',
        refutation: 'Baker specifically designs derivative/non-derivative property sharing to *avoid* two independent thinkers.',
      },
      3: {
        trapName: 'Animalist Collapse',
        whyTempting: 'Both treat humans as physical organisms.',
        refutation: 'Collapsing person into biological metabolism is *Olson’s Animalism*, which Baker opposes because persons require first-person perspective.',
      },
    },
  },
  {
    id: 'mind-q184',
    number: 184,
    tier: 'Advanced',
    subfield: SF.PERSONAL_IDENTITY,
    topic: 'Watson’s Critique of Frankfurt’s Hierarchy',
    sourceAnchor: 'Gary Watson, "Free Agency" (Journal of Philosophy, 1975)',
    stem: 'What penetrating objection did Gary Watson press in "Free Agency" (1975) against Harry Frankfurt’s hierarchy of second-order volitions?',
    options: [
      'What gives a second-order volition special authority as the "true self"? A person could equally be alienated from a neurotic second-order desire, triggering either an infinite third-order regress or an arbitrary stop unless anchored in normative *values* rather than mere higher-order desires',
      'Second-order volitions violate physical causal closure because desires lack mass',
      'Wantons always possess stronger second-order volitions than willing addicts',
      'Watson argued Black’s counterfactual neuroscientist chip actually fires in Frankfurt cases',
    ],
    correctIndex: 0,
    correctExplanation:
      'Watson points out mere ascending "order" (2nd, 3rd, 4th...) confers no automatic agential authority—why shouldn’t a compulsive person have a compulsive 2nd-order desire? Watson instead anchors free agency in alignment between *motivational desires* and *evaluative judgments* (Platonic values).',
    teachingTakeaway:
      'Watson’s Regress against Frankfurt: "Why is a 2nd-order desire *really you* any more than a 1st-order desire? You need *values*, not just stacked desires!"',
    distractorAnalysis: {
      1: {
        trapName: 'Physics Intrusion Trap',
        whyTempting: 'Mental causation always raises physical worries.',
        refutation: 'Watson’s 1975 critique targets the *normative/agential authority* of desire hierarchies, not energy conservation.',
      },
      2: {
        trapName: 'Definition Reversal',
        whyTempting: 'Both discuss addicts and wantons.',
        refutation: 'Wantons are defined by having *no* second-order volitions at all.',
      },
      3: {
        trapName: '1969 Paper Mix-Up',
        whyTempting: 'Both critique Frankfurt.',
        refutation: 'Black’s chip attacks PAP (1969); Watson targets Frankfurt’s hierarchical free-will model (1971).',
      },
    },
  },
  {
    id: 'mind-q185',
    number: 185,
    tier: 'Advanced',
    subfield: SF.PERSONAL_IDENTITY,
    topic: 'Parfit: Extreme vs. Moderate Claims & Non-Reductionism',
    sourceAnchor: 'Derek Parfit, Reasons and Persons (1984), Ch. 14 ("Personal Identity and Rationality")',
    stem: 'In evaluating how Reductionism about personal identity affects moral responsibility and prudential concern, what distinguishes Parfit’s "Moderate Claim" from the "Extreme Claim"?',
    options: [
      'The Extreme Claim says if Reductionism is true we have *no* reason at all for special concern about our own future or past guilt; the Moderate Claim says Relation R *still* grounds rational concern and responsibility (weakening gradually as psychological connectedness fades over decades)',
      'The Extreme Claim endorses Cartesian soul immortality, whereas the Moderate Claim adopts Animalism',
      'The Extreme Claim identifies personal identity with strict numerical transitivity in fission',
      'Both claims deny that Relation R has any ethical relevance whatsoever',
    ],
    correctIndex: 0,
    correctExplanation:
      'Against critics warning Reductionism destroys all prudence and desert (Extreme Claim), Parfit favors the Moderate Claim: Relation R gives real, though *gradable*, reasons for concern—so weakening connectedness over 50 years softens desert and egoism into greater impartiality.',
    teachingTakeaway:
      'Extreme Claim: "No deep soul-identity = zero reason to care about future self!" -> Moderate Claim (Parfit): "Relation R still matters, just by degrees!"',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Reductionist Swap',
        whyTempting: 'Extreme positions can sound dualist.',
        refutation: 'Both Extreme and Moderate Claims are drawn *conditional on accepting Reductionism*, not Cartesianism or Animalism.',
      },
      2: {
        trapName: 'Fission Contradiction',
        whyTempting: 'Fission triggers Reductionism.',
        refutation: 'Both claims presuppose that *strict numerical identity* is NOT the deep further fact.',
      },
      3: {
        trapName: 'Nihilistic Misread',
        whyTempting: 'Parfit softens egoism.',
        refutation: 'Parfit writes Part III specifically to derive transformative *ethical* consequences from Relation R.',
      },
    },
  },
  {
    id: 'mind-q186',
    number: 186,
    tier: 'Advanced',
    subfield: SF.BEHAVIORISM_IDENTITY,
    topic: 'Armstrong’s "Headless Woman Illusion"',
    sourceAnchor: 'D.M. Armstrong, A Materialist Theory of the Mind (1968), Ch. 4 & "The Nature of Mind" (1981)',
    stem: 'Why does D.M. Armstrong invoke the carnival "Headless Woman Illusion" against dualists who say introspection directly shows thoughts aren’t brain processes?',
    options: [
      'To expose the fallacy of mistaking *not perceiving a mental state as physical* for *positively perceiving it to be non-physical*—just as spectators fail to see a dark-velvet-shrouded head and falsely conclude they see a genuinely headless body',
      'To prove that decapitated human bodies continue experiencing visual qualia',
      'To defend Descartes’s Real Distinction argument in Meditation VI',
      'To demonstrate that logical behaviorists deny the existence of human heads',
    ],
    correctIndex: 0,
    correctExplanation:
      'Introspection gives zero insight into microscopic neurons—we don’t *observe* C-fibers when feeling pain. Armstrong warns that confusing *absence of physical perception* ("I don’t feel it as neurons") with *perception of non-physicality* ("I perceive it lacks neurons!") commits the Headless Woman fallacy.',
    teachingTakeaway:
      'Not seeing X as physical ≠ seeing X as non-physical! (Like the carnival trick where a black hood hides the head rather than proving there is no head.)',
    distractorAnalysis: {
      1: {
        trapName: 'Literalism Error',
        whyTempting: 'Takes the illusion name literally.',
        refutation: 'The trick works via black velvet lighting—the woman’s head is wholly intact!',
      },
      2: {
        trapName: 'Cartesian Reversal',
        whyTempting: 'Addresses Meditation VI introspection.',
        refutation: 'Armstrong uses this analogy specifically to *demolish* Cartesian introspection-based dualism.',
      },
      3: {
        trapName: 'Behaviorist Fabrication',
        whyTempting: 'Mentioning behaviorism vs. materialism.',
        refutation: 'Armstrong is a central-state materialist defending physical brain identity, not a behaviorist denying skulls.',
      },
    },
  },
  {
    id: 'mind-q187',
    number: 187,
    tier: 'Advanced',
    subfield: SF.MENTAL_CAUSATION,
    topic: 'Hempel’s Dilemma: Via Negativa Escape',
    sourceAnchor: 'Barbara Montero (1999); David Papineau (2002); Carl Hempel (1969)',
    stem: 'How do contemporary physicalists like Barbara Montero and David Papineau rescue "physicalism" from Hempel’s Dilemma (where current physics is incomplete and future physics is vacuous)?',
    options: [
      'Via the *via negativa*: defining the physical negatively as whatever fundamentally lacks irreducible mental, experiential, or teleological properties—preserving a clear anti-dualist thesis regardless of how future quantum equations evolve',
      'By asserting current 21st-century quantum field theory already contains every final law of nature',
      'By conceding dualism and panpsychism both count as forms of physicalism under future science',
      'By retreating to Rylean ordinary-language behaviorism and abandoning metaphysics',
    ],
    correctIndex: 0,
    correctExplanation:
      'If future physics discovered fundamental irreducibly conscious particles ("mentons"), calling that "physicalism" would trivialize the debate. Defining the physical *negatively* ("fundamentally non-mental") keeps physicalism falsifiable and distinct from panpsychism/dualism.',
    teachingTakeaway:
      'Via negativa escape from Hempel’s Dilemma: "Physical" = *fundamentally non-mental*—no prophecy about future textbooks needed!',
    distractorAnalysis: {
      1: {
        trapName: 'Current-Physics Horn Trap',
        whyTempting: 'Sounds pro-science.',
        refutation: 'Nobody seriously claims current incomplete physics already explains dark matter and quantum gravity.',
      },
      2: {
        trapName: 'Future-Physics Vacuity Trap',
        whyTempting: 'Future physics could absorb anything.',
        refutation: 'That is the exact trap *via negativa* avoids—it refuses to let panpsychism steal the name "physicalism."',
      },
      3: {
        trapName: 'Behaviorist Dodge',
        whyTempting: 'Avoids physics altogether.',
        refutation: 'Montero and Papineau are serious metaphysicians defending substantive physicalism, not retreating to behaviorism.',
      },
    },
  },

  // EXPERT (Q188–Q200)
  {
    id: 'mind-q188',
    number: 188,
    tier: 'Expert',
    subfield: SF.DUALISM,
    topic: 'Descartes vs. Leibniz on Energy vs. Momentum Conservation',
    sourceAnchor: 'René Descartes, Principles II.36; G.W. Leibniz, Theodicy §60–61',
    stem: 'What historically accurate distinction explains why Descartes thought immaterial mind could redirect bodily motion *without* breaking his physics, whereas Leibniz argued conservation *refutes* Cartesian interaction?',
    options: [
      'Descartes conserved only scalar "quantity of motion" (`mass × speed`, allowing the soul to alter vector *direction* without changing total speed), whereas Leibniz proved vector *momentum* and vis viva (`mv²`) are conserved—forbidding directional steering too',
      'Descartes rejected all physical conservation laws completely, whereas Leibniz discovered quantum mechanics',
      'Descartes believed minds inject positive kinetic energy directly into pineal arteries, whereas Leibniz believed minds subtract energy',
      'Leibniz claimed physical conservation applies only to rocks, excluding biological animal fluids',
    ],
    correctIndex: 0,
    correctExplanation:
      'Descartes conserved scalar speed (`m|v|`), thinking a non-extended soul could redirect pineal spirits’ *direction* cost-free! Leibniz demonstrated vector momentum conservation (`mv` with direction), proving even directional steering without speed change breaks physical mechanics.',
    teachingTakeaway:
      'Descartes thought steering direction cost zero scalar motion; Leibniz proved vector momentum conservation forbids unextended directional steering too!',
    distractorAnalysis: {
      1: {
        trapName: 'Anachronistic Physics Error',
        whyTempting: 'Quantum physics is invoked by modern interactionists.',
        refutation: 'Descartes formulated a major conservation law (Principles II.36), and Leibniz wrote centuries before quantum mechanics.',
      },
      2: {
        trapName: 'Energy-Injection Myth',
        whyTempting: 'Textbook summaries often say Descartes broke energy conservation directly.',
        refutation: 'Historically, Descartes’s scalar conservation allowed directional redirection—it was *Leibniz’s* vector discovery that closed that loophole!',
      },
      3: {
        trapName: 'Vitalist Misattribution',
        whyTempting: 'Early physiology debated animal spirits.',
        refutation: 'Leibniz insists physical mechanics holds uniformly across animal bodies and inorganic machines alike.',
      },
    },
  },
  {
    id: 'mind-q189',
    number: 189,
    tier: 'Expert',
    subfield: SF.BEHAVIORISM_IDENTITY,
    topic: 'Phenomenal Concept Strategy Reply to Kripke',
    sourceAnchor: 'Brian Loar, "Phenomenal States" (1990/97); David Papineau (2002)',
    stem: 'How does the Phenomenal Concept Strategy (Loar, Papineau, Balog) counter Kripke’s modal rigidity argument against Pain = C-Fiber Firing?',
    options: [
      'By arguing "pain" is a *direct recognitional phenomenal concept* that rigidly picks out a physical brain state *without* using descriptive physical concepts—explaining why we feel an epistemic gap ("could C-fibers exist without pain?") even though they refer to the exact same necessary essence',
      'By agreeing with Kripke that "pain" and "C-fiber firing" are non-rigid contingent descriptions',
      'By claiming C-fiber firing is an immaterial non-physical property in another possible world',
      'By adopting eliminativism and denying anyone ever experiences pain or forms pain-concepts',
    ],
    correctIndex: 0,
    correctExplanation:
      'Loar argues Kripke assumes every rigid designator must either fix reference via a *contingent external feel* (like heat) or disclose its physical essence transparently. Phenomenal concepts directly recognize a physical brain state without neuroscientific concepts—creating conceptual isolation without ontological dualism.',
    teachingTakeaway:
      'Phenomenal Concept Strategy: ONE physical property (`C-fibers`), TWO conceptually isolated modes of access (empirical EEG concept vs. first-person phenomenal concept).',
    distractorAnalysis: {
      1: {
        trapName: 'Rigidity Surrender Error',
        whyTempting: 'Conceding contingency sounds easier.',
        refutation: 'Loar *accepts* Kripkean rigidity and necessary identity—he explains why a *necessary* identity can still look contingent conceptually!',
      },
      2: {
        trapName: 'Dualist Inversion',
        whyTempting: 'Phenomenal concepts highlight qualitative feel.',
        refutation: 'Loar and Papineau are staunch Type-B *physicalists*, not dualists.',
      },
      3: {
        trapName: 'Type-A Eliminativist Swap',
        whyTempting: 'Both reply to anti-physicalism.',
        refutation: 'Type-A/Illusionism denies phenomenal qualia; Type-B Phenomenal Concept Strategy treats qualia as real physical brain states.',
      },
    },
  },
  {
    id: 'mind-q190',
    number: 190,
    tier: 'Expert',
    subfield: SF.FUNCTIONALISM,
    topic: 'Putnam’s 1988 Triviality Proof Structure',
    sourceAnchor: 'Hilary Putnam, Representation and Reality (1988), Appendix ("A Theorem")',
    stem: 'Which two physical premises power Putnam’s 1988 mathematical theorem claiming every ordinary open macro-object (like a cooling stone wall) implements every finite-state automaton over `[t0, tn]`?',
    options: [
      '(1) The Principle of Continuity (smooth evolution over non-zero intervals) and (2) The Principle of Noncyclical Behavior (every open system interacts with cosmic/gravitational shifts serving as an internal non-repeating clock)',
      '(1) Quantum entanglement across Twin Earth and (2) Burge’s linguistic community deference',
      '(1) Blockhead’s branching conversation tree and (2) Searle’s Chinese Room rulebook',
      '(1) Cartesian real distinction and (2) Malebranche’s occasionalist intervention',
    ],
    correctIndex: 0,
    correctExplanation:
      'Putnam proves that because any open macro-object has continuous non-repeating phase states (`r_1, r_2, ...`) clocked over `[t0, tn]`, one can simply define disjunctive "computational states" as unions of matching phase-space regions to force any FSA sequence!',
    teachingTakeaway:
      'Putnam’s Appendix trick: Continuous physics + non-repeating open-system clocks -> carve disjunctive state regions -> wall maps any FSA.',
    distractorAnalysis: {
      1: {
        trapName: 'Externalist Intrusion',
        whyTempting: 'Putnam also invented Twin Earth.',
        refutation: 'The Appendix proof uses continuous deterministic/phase-space dynamics, not Twin Earth or Burge.',
      },
      2: {
        trapName: 'Wrong Anti-AI Argument',
        whyTempting: 'Blockhead and Chinese Room critique AI.',
        refutation: 'Neither Blockhead nor Chinese Room provides Putnam’s continuous phase-space theorem.',
      },
      3: {
        trapName: 'Early-Modern Confusion',
        whyTempting: 'Dualism contrasts with computationalism.',
        refutation: 'Putnam’s 1988 Appendix is purely a physical/mathematical representation theorem.',
      },
    },
  },
  {
    id: 'mind-q191',
    number: 191,
    tier: 'Expert',
    subfield: SF.MENTAL_CAUSATION,
    topic: 'Kim’s Critique of Davidson’s Extensional Causation',
    sourceAnchor: 'Jaegwon Kim, "Can Supervenience and \'Non-Strict Laws\' Save Anomalous Monism?" (1993)',
    stem: 'Why does Jaegwon Kim argue that Davidson’s Anomalous Monism still faces "type epiphenomenalism" even though every mental event is identical to a causally active physical event?',
    options: [
      'Because under Davidson’s Principle of the Nomological Character of Causality, an event causes an effect solely in virtue of falling under a strict *physical* law—meaning changing an event’s *mental* properties (or having zero mental properties) leaves its causal trajectory untouched',
      'Because Davidson denies concrete physical events can ever interact causally with other physical events',
      'Because Davidson equates mental events with Cartesian immaterial substances outside spacetime',
      'Because Davidson adopts Yablo’s proportionality criterion directly in "Mental Events"',
    ],
    correctIndex: 0,
    correctExplanation:
      'Causation for Davidson is extensional between bare events (`c` caused `e`), yet explanation ("c caused e *in virtue of* its physical properties") appears to leave the mental description causally idle—an objection known as the "Quausation" / type-epiphenomenalism challenge.',
    teachingTakeaway:
      'Davidson saves *event* causation ("c = p caused e"), yet Kim asks: "Did c cause e *because it was a pain* (M), or solely because it was C-fibers (P)?"',
    distractorAnalysis: {
      1: {
        trapName: 'Token-Epiphenomenalism Distortion',
        whyTempting: 'Sounds like mental events are totally dead.',
        refutation: 'Davidson explicitly affirms token mental events *do* cause physical effects (they ARE physical tokens!); Kim’s charge is *type* epiphenomenalism.',
      },
      2: {
        trapName: 'Dualist Fabrication',
        whyTempting: 'Epiphenomenalism is linked with dualism.',
        refutation: 'Davidson’s anomalous *monism* is strictly token-physicalist.',
      },
      3: {
        trapName: 'Anachronistic Attribution',
        whyTempting: 'Yablo responds to mental-causation problems.',
        refutation: 'Yablo introduced proportionality in 1992 to *solve* Kim’s exclusion worry—Davidson’s 1970 paper didn’t use proportionality.',
      },
    },
  },
  {
    id: 'mind-q192',
    number: 192,
    tier: 'Expert',
    subfield: SF.MENTAL_CAUSATION,
    topic: 'Bennett & McLaughlin on Global Supervenience Splits',
    sourceAnchor: 'Karen Bennett, "Global Supervenience and Dependence" (2004); Brian McLaughlin (1995)',
    stem: 'Why did metaphysicians like Brian McLaughlin and Karen Bennett split "Global Supervenience" into **Weak** vs. **Strong** Global Supervenience?',
    options: [
      'Because naive ("Weak") global supervenience allows two worlds with almost identical physical patterns (differing by one lone particle out in Pluto) to scramble mental distributions wildly across Earth—whereas Strong Global Supervenience enforces matching mental profiles across *isomorphisms* preserving individual-level relations',
      'Because Global Supervenience applies strictly within a single room inside our actual world',
      'Because Weak Global Supervenience denies Putnam’s Twin Earth externalism',
      'Because Strong Global Supervenience proves Descartes’s Real Distinction argument',
    ],
    correctIndex: 0,
    correctExplanation:
      'If World 2 differs physically from World 1 by one tiny dust speck on Neptune, Weak Global Supervenience technically stops enforcing *any* mental match on Earth! Strong Global Supervenience requires every physical *isomorphism* between worlds (or regions) to preserve mental distributions.',
    teachingTakeaway:
      'Naive Global Supervenience is brittle ("move one electron on Mars and all human minds on Earth could swap!"); Strong Global enforces isomorphism preservation.',
    distractorAnalysis: {
      1: {
        trapName: 'Weak-Local Confusion',
        whyTempting: 'Shares the word "Weak."',
        refutation: 'Intra-world local restriction defines *Weak Local* supervenience, not *Weak Global* supervenience.',
      },
      2: {
        trapName: 'Externalism Inversion',
        whyTempting: 'Externalists love global supervenience.',
        refutation: 'Weak Global still covers whole worlds (accommodating Twin Earth)—its defect is failing to track *local physical duplicates inside globally distinct worlds*!',
      },
      3: {
        trapName: 'Dualist Non-Sequitur',
        whyTempting: 'Modal terms overlap.',
        refutation: 'Strong Global Supervenience is crafted specifically to rescue *physicalism* alongside externalism, not Cartesian dualism.',
      },
    },
  },
  {
    id: 'mind-q193',
    number: 193,
    tier: 'Expert',
    subfield: SF.INTENTIONALITY,
    topic: 'Cummins’s Target-Fixation & Swampman Reply',
    sourceAnchor: 'Robert Cummins, Representations, Targets, and Attitudes (1996); Karen Neander (2017)',
    stem: 'How does Karen Neander’s "Informational Teleosemantics" differ from Ruth Millikan’s consumer-based teleosemantics in handling Fodor’s Frog’s Eye and distal content?',
    options: [
      'Neander anchors mental content in *producer sensory-response functions* (what a neural mechanism was selected to *respond to* by producing an internal state—e.g., responding to *small dark moving configurations* rather than "frog food"), separating sensory content from downstream consumer utility',
      'Neander rejects Darwinian evolution completely in favor of Fodor’s synchronic counterfactuals',
      'Neander attributes original intentionality exclusively to conscious phenomenal pain without sensory tracking',
      'Neander concludes frogs cannot misrepresent lead BBs under any ecological condition',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *A Mark of the Mental* (2017), Neander argues Millikan’s consumer focus overshoots into distal ecological utility ("frog food"), whereas producer *response-functions* explain how visual detectors misrepresent static illusions yet only represent proximal/visual categories (`small dark moving thing`) rather than biological nutrition.',
    teachingTakeaway:
      'Millikan = Consumer Teleosemantics (what downstream behavior needs -> *frog food/fly*); Neander = Producer Response-Function Teleosemantics (what sensory unit evolved to track -> *small dark moving thing*).',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Darwinian Error',
        whyTempting: 'Critiques of Millikan often come from Fodor.',
        refutation: 'Neander is a leading *teleosemanticist* building directly on evolutionary selection.',
      },
      2: {
        trapName: 'PIP Mix-Up',
        whyTempting: 'Book title *A Mark of the Mental* evokes Brentano/PIP.',
        refutation: 'Neander defends naturalistic informational teleosemantics, not Phenomenal Intentionality.',
      },
      3: {
        trapName: 'Misrepresentation Reversal',
        whyTempting: 'Small dark moving BBs match the visual cue!',
        refutation: 'Neander carefully accounts for error (e.g., stationary dots triggered artificially or illusions), distinguishing *what counts as error* at sensory vs. cognitive tiers.',
      },
    },
  },
  {
    id: 'mind-q194',
    number: 194,
    tier: 'Expert',
    subfield: SF.INTENTIONALITY,
    topic: 'Cognitive Phenomenology & Strawson’s French-Radio Contrast',
    sourceAnchor: 'Galen Strawson, Mental Reality (1994); David Pitt (2004); Horgan & Tienson (2002)',
    stem: 'What phenomenon does Galen Strawson’s "understanding vs. non-understanding French news broadcast" thought experiment aim to establish for the Phenomenal Intentionality Program?',
    options: [
      'Two listeners (one fluent in French, one ignorant of French) hear identical acoustic sounds while experiencing radically different *understanding-experience* ("cognitive phenomenology")—showing high-level intentional thought itself has an irreducible qualitative "what-it-is-like"',
      'Acoustic sensory qualia exist only in fluent native speakers of Romance languages',
      'Purely unconscious computational syntax generates identical subjective experiences across speakers',
      'Semantic externalism proves neither listener hears physical acoustic sound waves',
    ],
    correctIndex: 0,
    correctExplanation:
      'Strawson isolates "understanding-experience": hearing French before learning French vs. after mastering French shares identical acoustic sensations, yet *feels* completely different consciously—supporting David Pitt and Horgan & Tienson’s claim that intentional thought has intrinsic phenomenal character.',
    teachingTakeaway:
      'Same acoustic French sounds, totally different felt experience once you *understand* French -> proof of Cognitive Phenomenology!',
    distractorAnalysis: {
      1: {
        trapName: 'Acoustic Absurdity',
        whyTempting: 'Auditory experience changes.',
        refutation: 'Both listeners hear identical auditory/acoustic pitches—the difference is *cognitive understanding phenomenology*.',
      },
      2: {
        trapName: 'Anti-PIP Inversion',
        whyTempting: 'Unconscious syntax processes language.',
        refutation: 'Strawson uses this contrast explicitly to *prove* subjective phenomenology varies with understanding.',
      },
      3: {
        trapName: 'Externalism Misread',
        whyTempting: 'French is a public social language.',
        refutation: 'Strawson isolates internal conscious phenomenology *holding acoustics fixed*, not denying sound waves.',
      },
    },
  },
  {
    id: 'mind-q195',
    number: 195,
    tier: 'Expert',
    subfield: SF.INTENTIONALITY,
    topic: 'Dennett vs. Searle on Intrinsic vs. Derived',
    sourceAnchor: 'Daniel Dennett (1987, Ch. 8 "Evolution, Error, and Intentionality"); John Searle (1980/83)',
    stem: 'How does Daniel Dennett attack John Searle’s sharp boundary between "intrinsic" human intentionality and "derived" artifact intentionality?',
    options: [
      'By arguing human brain intentionality is ITSELF "derived" from blind Darwinian natural selection ("Mother Nature" acting as designer)—so there is no magical ontological chasm between evolved neural design and human-designed machines',
      'By agreeing with Searle that only carbon-based biology produces genuine non-derived intentionality',
      'By asserting thermostats possess superior intrinsic intentionality over human brains',
      'By claiming Searle’s Background proves rocks contain implicit linguistic rules',
    ],
    correctIndex: 0,
    correctExplanation:
      'In "Evolution, Error, and Intentionality," Dennett puts Searle’s contrast under pressure: if artifacts have "derived" intentionality because we designed them for purposes, human minds have *equally* derived intentionality because Mother Nature’s blind selection designed our circuits for survival.',
    teachingTakeaway:
      'Searle: "Brains = Intrinsic; Machines = Derived." -> Dennett: "Mother Nature designed your brain too—so your intentionality is derived from evolution!"',
    distractorAnalysis: {
      1: {
        trapName: 'Bio-Chauvinist Surrender',
        whyTempting: 'Dennett accepts evolution.',
        refutation: 'Dennett explicitly rejects Searle’s carbon/biological mystique, defending silicon AI possibilities.',
      },
      2: {
        trapName: 'Thermostat Exaggeration',
        whyTempting: 'Dennett famously applies the intentional stance even to thermostats.',
        refutation: 'Dennett calls thermostats *extremely simple* intentional systems—never claiming they surpass human brains.',
      },
      3: {
        trapName: 'Background Distortion',
        whyTempting: 'Searle invokes Background capacities.',
        refutation: 'Dennett mocks neither rocks nor Background rules in that way; his move is evolutionary derivation.',
      },
    },
  },
  {
    id: 'mind-q196',
    number: 196,
    tier: 'Expert',
    subfield: SF.EXTERNALISM,
    topic: 'Burge: Self-Verifying "Cogito" Authority vs. Chemistry',
    sourceAnchor: 'Tyler Burge, "Individualism and Self-Knowledge" (Journal of Philosophy, 1988)',
    stem: 'Exactly which class of self-ascriptions does Tyler Burge defend as "self-verifying" against externalist skepticism—and what epistemic claim does he carefully *withhold*?',
    options: [
      'He defends basic occurrent second-order judgments like *"I am thinking that water is wet"* (where the meta-thought directly uses/inherits the first-order content), while *withholding* armchair authority over standing unconscious beliefs or water’s chemical nature (`H2O`)',
      'He claims speakers know water’s atomic composition (`H2O`) and community medical definitions infallibly from the armchair',
      'He restricts self-verifying authority solely to pure logical tautologies like `P = P`, excluding empirical concepts',
      'He concludes externalism undermines self-knowledge for all occurrent thoughts unless verified by MRI scans',
    ],
    correctIndex: 0,
    correctExplanation:
      'Burge’s precision avoids McKinsey’s trap: thinking *"I hereby judge that water is wet"* guarantees you are thinking *that water is wet* because the exact same environmental concept token sits inside both clauses—without letting you deduce *what chemistry* makes water wet!',
    teachingTakeaway:
      'Burge’s scope: Armchair self-verifying authority covers *"I think [water is wet]"* (inheriting whatever water means), NOT *"water = H2O"* or *"I never confuse concepts."*',
    distractorAnalysis: {
      1: {
        trapName: 'McKinsey Overclaim Trap',
        whyTempting: 'McKinsey alleges externalism + authority yields H2O.',
        refutation: 'Burge explicitly *denies* armchair authority reveals physical essences like H2O or medical definitions.',
      },
      2: {
        trapName: 'Scope Under-Estimation',
        whyTempting: 'Empirical concepts are environment-dependent.',
        refutation: 'Burge wrote his 1988 paper *specifically* to include empirical externalist concepts like *water* and *arthritis* inside cogito authority.',
      },
      3: {
        trapName: 'Neuroscience Intrusion',
        whyTempting: 'Physicalists study MRI.',
        refutation: 'Burge defends *armchair non-observational* first-person authority without empirical brain scans.',
      },
    },
  },
  {
    id: 'mind-q197',
    number: 197,
    tier: 'Expert',
    subfield: SF.EXTERNALISM,
    topic: 'Wide Content & Individuation of Behavior',
    sourceAnchor: 'Tyler Burge (1986); Fred Dretske (1988); Jerry Fodor (1987)',
    stem: 'When internalists ask "How can wide externalist content (`H2O` vs. `XYZ`) explain local bodily behavior if Earth-Oscar and Twin-Oscar move identical muscles?", how do externalists reply?',
    options: [
      'Intentional *actions* (such as "Oscar reached for *water*" vs. "Twin-Oscar reached for *twater*") are themselves individuated widely by environmental relations, AND environmental causal laws link wide perceptions to wide behavioral patterns',
      'Wide externalist content operates via supernatural non-physical action-at-a-distance on local muscles',
      'Muscle contractions in Earth-Oscar and Twin-Oscar actually move at different physical speeds',
      'Externalists concede wide mental content plays zero explanatory role in human psychology',
    ],
    correctIndex: 0,
    correctExplanation:
      'Burge and Dretske note that *muscular twitching* isn’t the sole unit of psychology: psychological explanation predicts intentional actions ("drinking water," "avoiding poison," "mailing a letter"), which are already relationally individuated alongside wide content!',
    teachingTakeaway:
      'Wide inputs explain *wide actions* ("drinking H2O" ≠ "drinking XYZ")—only raw colorless muscle twitches look identical across worlds.',
    distractorAnalysis: {
      1: {
        trapName: 'Spooky Action Trap',
        whyTempting: 'Distant XYZ sounds causally cut off from Earth.',
        refutation: 'Externalists accept local brain mechanics completely; relational individuation works via historical learning and action descriptions, not telekinesis.',
      },
      2: {
        trapName: 'Thought-Experiment Violation',
        whyTempting: 'Different environments can alter physics.',
        refutation: 'Twin Earth stipulates Earth and Twin Earth share identical macro-behavior and microphysical laws up to H2O/XYZ.',
      },
      3: {
        trapName: 'Internalist Surrender Error',
        whyTempting: 'Early Fodor pushed that line.',
        refutation: 'Externalists reject relinquishing wide psychological explanation.',
      },
    },
  },
  {
    id: 'mind-q198',
    number: 198,
    tier: 'Expert',
    subfield: SF.PERSONAL_IDENTITY,
    topic: 'Fischer & Ravizza: Guidance Control vs. Regulative Control',
    sourceAnchor: 'John Martin Fischer & Mark Ravizza, Responsibility and Control (1998)',
    stem: 'In building a post-Frankfurt compatibilist theory of moral agency, how do John Martin Fischer and Mark Ravizza distinguish "Guidance Control" from "Regulative Control"?',
    options: [
      'Regulative control requires dual power to choose or do otherwise (ruled out in Frankfurt cases), whereas *Guidance control* requires only that the actual mechanism issuing in action be the agent’s own *reasons-responsive* mechanism—suffice for moral responsibility',
      'Guidance control belongs exclusively to Black’s external neurosurgical chip, whereas regulative control belongs to Jones',
      'Regulative control governs emotional desires, whereas guidance control governs solely involuntary reflexes',
      'Fischer and Ravizza reject Frankfurt cases and reinstate the Principle of Alternate Possibilities',
    ],
    correctIndex: 0,
    correctExplanation:
      'Imagine driving a dual-control driver’s-ed car whose instructor’s brake would engage *only if* you swerved off course: you steer cleanly on your own without touching the brake. You lack *regulative* control (couldn’t steer off the road) yet possess full *guidance* control.',
    teachingTakeaway:
      'Dual-control car analogy: you have *Guidance Control* (your own reasons-responsive steering actually drives the car) even without *Regulative Control* (backup brake blocks swerving).',
    distractorAnalysis: {
      1: {
        trapName: 'Agency Inversion',
        whyTempting: 'Black monitors and guides.',
        refutation: 'Guidance control is *Jones’s* own autonomous reasons-responsive deliberation, active when Black’s chip stays dormant.',
      },
      2: {
        trapName: 'Reflex Misreading',
        whyTempting: '"Guidance" sounds automatic.',
        refutation: 'Reflexes are *not* moderately reasons-responsive, so they fail guidance control.',
      },
      3: {
        trapName: 'Libertarian Misattribution',
        whyTempting: 'Control debates involve PAP.',
        refutation: 'Fischer and Ravizza are premier **semi-compatibilists** accepting Frankfurt’s refutation of PAP.',
      },
    },
  },
  {
    id: 'mind-q199',
    number: 199,
    tier: 'Expert',
    subfield: SF.PERSONAL_IDENTITY,
    topic: 'Gallagher’s Interaction Theory vs. Simulation/Theory-Theory',
    sourceAnchor: 'Shaun Gallagher, "Understanding Interpersonal Problems in Autism" (2004) & The Phenomenological Mind (2008)',
    stem: 'How does Shaun Gallagher’s "Interaction Theory" challenge *both* Theory-Theory and Simulation Theory regarding our primary everyday access to other minds?',
    options: [
      'Both Theory-Theory and Simulation Theory wrongly presuppose other minds are hidden behind opaque bodily shells requiring third-person theoretical inference or offline simulation, whereas primary intersubjectivity begins in direct embodied perception of expressive faces, gestures, and shared pragmatic contexts',
      'Interaction Theory insists children solve false-belief Sally-Anne tests purely through innate deductive syllogisms',
      'Interaction Theory revives Mill’s N=1 argument from analogy as the foundational infant cognitive mechanism',
      'Interaction Theory claims other minds are literally non-existent linguistic illusions',
    ],
    correctIndex: 0,
    correctExplanation:
      'Drawing on phenomenology (Scheler, Merleau-Ponty, Husserl) and developmental psychology, Gallagher argues infants interact directly with expressive emotions and intentions in eye-gaze and movement—rendering detached third-person "mindreading" secondary rather than basic.',
    teachingTakeaway:
      'Theory-Theory and Simulation both start from "mind hidden behind meat"; Interaction Theory starts from "we perceive anger/joy directly in embodied engagement."',
    distractorAnalysis: {
      1: {
        trapName: 'Theory-Theory Inversion',
        whyTempting: 'Sally-Anne tests dominate ToM literature.',
        refutation: 'Gallagher uses infant primary intersubjectivity to argue verbal false-belief tasks measure late reflective cognition, not primary social access.',
      },
      2: {
        trapName: 'Analogy Return Error',
        whyTempting: 'Both oppose pure rationalism.',
        refutation: 'Mill’s analogical inference presupposes the very private-inner-theater picture Gallagher rejects.',
      },
      3: {
        trapName: 'Eliminativist Misreading',
        whyTempting: 'Rejects inner mindreading modules.',
        refutation: 'Gallagher affirms minds are *more* directly visible in embodied expression—the exact opposite of denying other minds.',
      },
    },
  },
  {
    id: 'mind-q200',
    number: 200,
    tier: 'Expert',
    subfield: SF.DUALISM,
    topic: 'Samkhya Purusha–Prakriti vs. Cartesian Mind–Body Dualism',
    sourceAnchor: 'Ishvarakrishna, Samkhyakarika §§17–23; Comparative Philosophy of Mind',
    stem: 'What fundamental structural contrast separates Classical Indian Samkhya dualism (*Purusha* vs. *Prakriti*) from René Descartes’s substance dualism (*res cogitans* vs. *res extensa*)?',
    options: [
      'Descartes places intellect, thoughts, memories, and sensations inside immaterial *res cogitans*, whereas Samkhya classifies *buddhi* (intellect), *ahamkara* (ego), and *manas* (mind) as subtle evolutions of material *Prakriti*, separating them from pure non-cognitive witness awareness (*Purusha*)',
      'Samkhya identifies *Purusha* with physiological C-fiber firing, whereas Descartes rejects immaterial consciousness',
      'Samkhya accepts occasionalism via Malebranche’s pineal gland, whereas Descartes embraces Buddhist *anatta*',
      'Both systems define mind identically as unextended propositional reasoning devoid of sensory organs',
    ],
    correctIndex: 0,
    correctExplanation:
      'One of the deepest comparative insights in philosophy of mind: Samkhya’s dualism runs *between* pure witness consciousness (*Purusha*) and ALL mental-cognitive processing (*buddhi/manas* = subtle *Prakriti*), whereas Descartes lumps all cognition and raw feeling together against bare extended matter.',
    teachingTakeaway:
      'Cartesian split: `(Mind + Intellect + Qualia)` vs. `(Matter)`. Samkhya split: `(Pure Witness Purusha)` vs. `(Matter + Subtle Mind/Intellect Prakriti)`!',
    distractorAnalysis: {
      1: {
        trapName: 'Materialist Inversion',
        whyTempting: 'Prakriti includes physical and subtle-mental organs.',
        refutation: '*Purusha* is strictly immaterial pure witness consciousness, and Descartes *defends* immaterial mind.',
      },
      2: {
        trapName: 'Tradition Scrambling',
        whyTempting: 'Comparative mind touches Buddhism and early modern Europe.',
        refutation: 'Samkhya is an orthodox *astika* dualism opposing Buddhist *anatta*, and predates Malebranche by over a millennium.',
      },
      3: {
        trapName: 'False Equivalence Trap',
        whyTempting: 'Both are called "dualisms."',
        refutation: 'Treating Samkhya’s dualism as identical to Descartes’s conceals the profound structural reassignment of *buddhi/manas* to *Prakriti*.',
      },
    },
  },
  // SET V: Q201–Q250 (9 Basic, 13 Intermediate, 14 Advanced, 14 Expert)
  // BASIC (Q201–Q209)
  {
    id: 'mind-q201',
    number: 201,
    tier: 'Basic',
    subfield: SF.DUALISM,
    topic: 'Property Dualism vs. Epiphenomenalism Distinction',
    sourceAnchor: 'David Chalmers (1996); T.H. Huxley (1874)',
    stem: 'What is the logical relationship between Property Dualism and Epiphenomenalism?',
    options: [
      'Property dualism is a thesis about *ontology* (one physical substance bearing irreducible mental properties), whereas epiphenomenalism is a thesis about *causation* (mental properties cause no physical effects)—so property dualists can be either interactionists or epiphenomenalists',
      'Every property dualist must accept Cartesian disembodied soul-substance',
      'Epiphenomenalism asserts mental properties directly push physical limbs via pineal spirits',
      'Property dualism is synonymous with Rylean behavioral dispositionalism',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ontology ("what exists?") and causal structure ("what causes what?") are distinct axes: property dualism says non-physical mental properties exist alongside physical ones; epiphenomenalism says those mental properties exert zero downward causal power.',
    teachingTakeaway:
      'Property Dualism answers "How many *kinds of properties*?" (Two); Epiphenomenalism answers "Do mental properties *push physical matter*?" (No).',
    distractorAnalysis: {
      1: {
        trapName: 'Substance-Dualism Collapse',
        whyTempting: 'Both share the word "dualism."',
        refutation: 'Property dualism explicitly *rejects* disembodied Cartesian substances.',
      },
      2: {
        trapName: 'Interactionism Reversal',
        whyTempting: 'Causal terms often blur.',
        refutation: 'Epiphenomenalism explicitly *denies* mind-to-body causation.',
      },
      3: {
        trapName: 'Behaviorism Swap',
        whyTempting: 'Both avoid ghostly souls.',
        refutation: 'Behaviorism eliminates irreducible inner mental properties, directly opposing property dualism.',
      },
    },
  },
  {
    id: 'mind-q202',
    number: 202,
    tier: 'Basic',
    subfield: SF.BEHAVIORISM_IDENTITY,
    topic: 'Skinner’s Radical Behaviorism vs. Private Events',
    sourceAnchor: 'B.F. Skinner, Science and Human Behavior (1953) & About Behaviorism (1974)',
    stem: 'Unlike naive stimulus-response behaviorism, how did B.F. Skinner’s "Radical Behaviorism" treat private inner events like toothaches or silent self-talk?',
    options: [
      'He refused to deny inner sensations exist, treating them as "private stimuli inside the skin" governed by physical operant conditioning rather than as autonomous causal origins of action',
      'He treated toothaches as immaterial Cartesian properties inside a res cogitans',
      'He used Rylean ordinary-language philosophy to translate "toothache" into analytic synonyms',
      'He held that private inner thoughts cause behavior independently of environmental reinforcement histories',
    ],
    correctIndex: 0,
    correctExplanation:
      'Watson’s classical methodological behaviorism largely ignored private events as unscientific; Skinner’s "radical" behaviorism brought private stimuli/covert responses inside behavioral science while still denying they serve as autonomous inner mental explanations.',
    teachingTakeaway:
      'Skinner didn’t deny you feel a private toothache—he treated it as "behavior/stimulus within the skin" shaped by reinforcement history rather than a ghostly inner cause.',
    distractorAnalysis: {
      1: {
        trapName: 'Cartesian Fabrication',
        whyTempting: 'Acknowledging inner feelings sounds mentalist.',
        refutation: 'Skinner is staunchly anti-Cartesian and materialist.',
      },
      2: {
        trapName: 'Ryle-Skinner Swap',
        whyTempting: 'Both are 20th-century behaviorists.',
        refutation: 'Analytic linguistic translation belongs to Hempel/Ryle, not Skinner’s experimental operant psychology.',
      },
      3: {
        trapName: 'Autonomous-Agent Reversal',
        whyTempting: 'Skinner accepts covert inner events.',
        refutation: 'Skinner famously insisted autonomous inner "mental initiates" are explanatory fictions; reinforcement environment remains primary.',
      },
    },
  },
  {
    id: 'mind-q203',
    number: 203,
    tier: 'Basic',
    subfield: SF.BEHAVIORISM_IDENTITY,
    topic: 'Type vs. Token Identity Distinction',
    sourceAnchor: 'J.J.C. Smart (1959); Jerry Fodor, "Special Sciences" (1974)',
    stem: 'What separates **Type Identity** from **Token Identity** in philosophy of mind?',
    options: [
      'Type identity equates general mental *kinds* (e.g., all pains everywhere = C-fiber firing), whereas token identity requires only that each *individual occurrence* of a mental event be identical to some physical event (even if pains across species have different physical bases)',
      'Type identity allows Cartesian souls, whereas token identity rejects physical matter',
      'Token identity requires every species to share identical C-fibers, whereas type identity embraces octopuses',
      'Type identity applies exclusively to spoken language tokens written on paper',
    ],
    correctIndex: 0,
    correctExplanation:
      'Think of "chair": every individual token chair is identical to some physical object (wood, steel, or plastic), yet the *type* "chair" isn’t identical to "oak-wood." Non-reductive physicalists embrace token identity while rejecting type identity.',
    teachingTakeaway:
      'Token = every particular mental episode IS physical; Type = every mental *kind* equals ONE uniform physical *kind* (broken by octopuses!).',
    distractorAnalysis: {
      1: {
        trapName: 'Dualist Injection',
        whyTempting: 'Token physicalists sound softer on reduction.',
        refutation: 'Both type and token identity are forms of *physicalist monism* rejecting Cartesian souls.',
      },
      2: {
        trapName: 'Type-Token Polarity Swap',
        whyTempting: 'Easy to confuse which accommodates multiple realizability.',
        refutation: 'Type identity is *species-chauvinistic* (one physical type); token identity allows octopuses and silicon.',
      },
      3: {
        trapName: 'Peirce Semiotics Trap',
        whyTempting: 'Peirce coined type/token for words.',
        refutation: 'In philosophy of mind, type/token classifies *events and properties* (mental vs. physical), not merely printed ink.',
      },
    },
  },
  {
    id: 'mind-q204',
    number: 204,
    tier: 'Basic',
    subfield: SF.FUNCTIONALISM,
    topic: 'Blockhead vs. Behaviorism',
    sourceAnchor: 'Ned Block, "Psychologism and Behaviorism" (Philosophical Review, 1981)',
    stem: 'What does Ned Block’s "Blockhead" machine use to converse fluently with human interrogators without possessing genuine intelligence?',
    options: [
      'A gigantic pre-compiled lookup tree storing every possible finite string of conversation responses so it mechanically outputs a matched reply without real-time reasoning',
      'One billion citizens across China speaking into two-way radios',
      'An innate compositional Mentalese Language of Thought inside a neural network',
      'Causal interaction with Twin Earth XYZ lakes',
    ],
    correctIndex: 0,
    correctExplanation:
      'Block imagines programmers encoding all possible grammatical responses for a 1-hour chat into an astronomical lookup tree: Blockhead passes the Turing Test behaviorally yet has zero intelligence because its internal computation is mindless canned lookup.',
    teachingTakeaway:
      'Blockhead = giant pre-programmed Q&A cheat-sheet passing Turing’s chat test with zero comprehension—proving internal *how* matters for mind!',
    distractorAnalysis: {
      1: {
        trapName: 'China Brain Confusion',
        whyTempting: 'Both were invented by Ned Block.',
        refutation: 'China Brain uses a billion radio operators (1978, targeting qualia); Blockhead uses a pre-computed string lookup tree (1981, targeting intelligence/behaviorism).',
      },
      2: {
        trapName: 'Mentalese Reversal',
        whyTempting: 'Compositional thinking is the alternative.',
        refutation: 'Mentalese represents *genuine* internal reasoning—precisely what Blockhead lacks!',
      },
      3: {
        trapName: 'Twin-Earth Mix-Up',
        whyTempting: 'Both critique narrow internal views.',
        refutation: 'Twin Earth addresses semantic reference, not pre-computed conversational lookup trees.',
      },
    },
  },
  {
    id: 'mind-q205',
    number: 205,
    tier: 'Basic',
    subfield: SF.INTENTIONALITY,
    topic: 'Brentano: Non-Existent Intentional Objects',
    sourceAnchor: 'Franz Brentano, Psychology from an Empirical Standpoint (1874), Book II, Ch. 1',
    stem: 'Why does "thinking about a golden mountain" illustrate Franz Brentano’s Thesis that intentionality distinguishes the mental from the physical?',
    options: [
      'Because purely physical relations (like kicking, weighing, or orbiting) require both related physical objects to exist, whereas mental acts can be genuinely directed toward non-existent objects',
      'Because golden mountains exist physically inside a Cartesian pineal gland',
      'Because golden mountains prove physical gold cannot exist in space',
      'Because thinking about mountains is identical to acting deliberately on moral intentions',
    ],
    correctIndex: 0,
    correctExplanation:
      'You cannot physically sit on, paint, or kick a non-existent golden mountain, yet you can vividly imagine, search for, or fear non-existent entities—demonstrating existence-independent mental directedness ("intentional inexistence").',
    teachingTakeaway:
      'Physical relations demand real targets (`kicking X -> X exists`); Mental intentionality targets even non-existent unicorns and golden mountains!',
    distractorAnalysis: {
      1: {
        trapName: 'Mental-Box Literalism',
        whyTempting: 'Brentano wrote "intentional inexistence."',
        refutation: 'A mountain is not literally physically present inside your skull or pineal gland.',
      },
      2: {
        trapName: 'Absurd Inference',
        whyTempting: 'None.',
        refutation: 'Imagining golden mountains neither denies real gold nor real mountains.',
      },
      3: {
        trapName: 'Intentional-On-Purpose Trap',
        whyTempting: 'Everyday "intentional" means deliberate.',
        refutation: 'Dreaming passively of a golden mountain is Brentano-intentional without any deliberate moral plan.',
      },
    },
  },
  {
    id: 'mind-q206',
    number: 206,
    tier: 'Basic',
    subfield: SF.INTENTIONALITY,
    topic: 'Searle’s Derived vs. Intrinsic Example',
    sourceAnchor: 'John Searle, Intentionality (1983), Ch. 1',
    stem: 'According to John Searle, why do the printed English words *"Danger: High Voltage"* on a metal sign possess only *derived* intentionality?',
    options: [
      'Because dried paint and metal atoms have no native aboutness of their own; the sign refers to electrical danger solely because conscious minds confer linguistic conventions upon those shapes',
      'Because metal signs only warn people who live on Twin Earth',
      'Because printed signs possess stronger intrinsic intentionality than human brains',
      'Because the sign violates Anscombe’s mind-to-world direction of fit',
    ],
    correctIndex: 0,
    correctExplanation:
      'Destroy every conscious mind in the universe and the metal sign ceases to mean "Danger" (becoming mere pigment on aluminum); its semantic directedness derives wholly from human conventional interpretation.',
    teachingTakeaway:
      'Ink on paper, street signs, and binary bits carry meaning *on loan* from conscious minds (= *derived* intentionality).',
    distractorAnalysis: {
      1: {
        trapName: 'Twin-Earth Distractor',
        whyTempting: 'Putnam’s water sign examples exist.',
        refutation: 'Whether on Earth or Twin Earth, sign-meaning is still *derived* from interpreters.',
      },
      2: {
        trapName: 'Priority Inversion',
        whyTempting: 'Public signs are enduring and precise.',
        refutation: 'Searle explicitly treats *conscious brains* as having primary *intrinsic* intentionality, and signs as purely *derived*.',
      },
      3: {
        trapName: 'Direction-of-Fit Mix-Up',
        whyTempting: 'Warnings have imperative force.',
        refutation: 'Direction of fit classifies assertions vs. commands—not why ink lacks intrinsic biological aboutness.',
      },
    },
  },
  {
    id: 'mind-q207',
    number: 207,
    tier: 'Basic',
    subfield: SF.EXTERNALISM,
    topic: 'Two-Factor Semantics Basics',
    sourceAnchor: 'Ned Block (1986); Brian Loar (1988)',
    stem: 'What are the two distinct components combined by "Two-Factor" theories of mental content (defended by Ned Block and others) in response to Twin Earth?',
    options: [
      '(1) An *internal narrow conceptual/functional role* inside the head (shared by Earth and Twin-Earth duplicates) PLUS (2) an *external referential truth-condition* fixed by the physical/social environment',
      '(1) A Cartesian immaterial soul PLUS (2) Malebranche’s occasionalist divine decrees',
      '(1) Rylean behavioral wincing PLUS (2) Skinnerian operant food pellets',
      '(1) Reid’s Brave Officer memory PLUS (2) Olson’s biological liver cells',
    ],
    correctIndex: 0,
    correctExplanation:
      'Two-Factor semantics reconciles internal psychology with Putnam/Burge externalism by splitting content into a skull-internal conceptual-role factor (explaining why twins act alike locally) and an external wide-reference factor (fixing truth/falsity in their worlds).',
    teachingTakeaway:
      'Two-Factor Theory = `Inside Head (conceptual role)` + `Outside World (truth-conditional reference)`!',
    distractorAnalysis: {
      1: {
        trapName: 'Early-Modern Dualist Mix-Up',
        whyTempting: '"Two-Factor" sounds like "Two Substances."',
        refutation: 'Two-Factor semantics is a wholly naturalistic/functionalist theory of *meaning*, not Cartesian souls.',
      },
      2: {
        trapName: 'Behaviorist Swap',
        whyTempting: 'Focuses on behavior + environment.',
        refutation: 'Internal *conceptual role* among mental representations directly opposes anti-representational behaviorism.',
      },
      3: {
        trapName: 'Personal-Identity Crossover',
        whyTempting: 'Both distinguish mental and bodily factors.',
        refutation: 'Reid and Olson debate diachronic survival, unrelated to Two-Factor semantic theories.',
      },
    },
  },
  {
    id: 'mind-q208',
    number: 208,
    tier: 'Basic',
    subfield: SF.PERSONAL_IDENTITY,
    topic: 'Locke’s Prince and Cobbler Thought Experiment',
    sourceAnchor: 'John Locke, Essay Concerning Human Understanding (1694), II.xxvii.15',
    stem: 'What conclusion does John Locke draw from imagining the soul and conscious memories of a Prince entering the body of a Cobbler?',
    options: [
      'The resulting individual is the *same person* as the Prince (responsible for the Prince’s past deeds), even though he shares the *same biological man/body* as the Cobbler',
      'He remains the Cobbler morally because moral responsibility follows outer bodily fingerprints',
      'Both the Prince and the Cobbler immediately cease to exist as persons',
      'Consciousness proves immaterial souls are physically identical to cobblers’ boots',
    ],
    correctIndex: 0,
    correctExplanation:
      'Locke separates personal identity (carried by conscious memory appropriation) from bodily identity ("man"): everyone seeing the Cobbler’s body would call him the Cobbler by sight, yet inside consciousness he is the Prince.',
    teachingTakeaway:
      'Prince’s consciousness in Cobbler’s body = Prince *person* inside Cobbler *man* (splitting personal identity from bodily identity).',
    distractorAnalysis: {
      1: {
        trapName: 'Bodily-Criterion Inversion',
        whyTempting: 'Courts and neighbors look at bodies.',
        refutation: 'Locke explicitly contrasts outward biological continuity ("man") with true forensic *personal* identity ("person").',
      },
      2: {
        trapName: 'Nihilist Misread',
        whyTempting: 'Swapping souls looks chaotic.',
        refutation: 'Locke cleanly preserves the Prince’s personal identity inside the new body.',
      },
      3: {
        trapName: 'Absurd Literalism',
        whyTempting: 'None.',
        refutation: 'Locke uses "cobbler" purely as an everyday contrast of social station against a royal prince.',
      },
    },
  },
  {
    id: 'mind-q209',
    number: 209,
    tier: 'Basic',
    subfield: SF.PERSONAL_IDENTITY,
    topic: 'Olson’s Animalism Core Claim',
    sourceAnchor: 'Eric T. Olson, The Human Animal (1997)',
    stem: 'Under Eric Olson’s "Animalism," what single condition determines whether you persist from one time to another?',
    options: [
      'Continuity of your *biological organism’s life-sustaining metabolic organization*—whether or not any memories or psychological continuity survive',
      'Unbroken chains of overlapping q-memories across Parfit’s teletransporter',
      'Retention of identical second-order Frankfurtian moral volitions',
      'Persistence of an unextended Cartesian res cogitans outside spacetime',
    ],
    correctIndex: 0,
    correctExplanation:
      'Animalism identifies us numerically with biological human animals (*Homo sapiens*): just like an oak tree or cat, our persistence requires continued biological life-organization, surviving even complete amnesia or vegetative coma—and never surviving brainless blueprint teletransportation.',
    teachingTakeaway:
      'Animalism: You are fundamentally a biological animal, so your survival follows your *living organism*, not your memory-stream!',
    distractorAnalysis: {
      1: {
        trapName: 'Neo-Lockean Swap',
        whyTempting: 'Memory continuity is the rival view.',
        refutation: 'Olson crafted Animalism expressly *against* Parfit and Locke’s psychological criterion.',
      },
      2: {
        trapName: 'Agential-Identity Confusion',
        whyTempting: 'Personhood sounds moral.',
        refutation: 'Olson argues "person" is merely a temporary *phase sortal* (like "child" or "president"), not our fundamental substance sortal ("animal").',
      },
      3: {
        trapName: 'Cartesian Injection',
        whyTempting: 'Non-psychological persistence sounds mysterious.',
        refutation: 'Animalism is thoroughly materialist and biological, rejecting disembodied souls.',
      },
    },
  },

  // INTERMEDIATE (Q210–Q222)
  {
    id: 'mind-q210',
    number: 210,
    tier: 'Intermediate',
    subfield: SF.DUALISM,
    topic: 'Descartes vs. Broad on Interactionist vs. Epiphenomenal Property Dualism',
    sourceAnchor: 'C.D. Broad (1925); David Chalmers (1996)',
    stem: 'Why are contemporary naturalistic Property Dualists divided internally between *Interactionist* Property Dualism and *Epiphenomenalist* Property Dualism?',
    options: [
      'Interactionist property dualists give emergent qualia real downward physical causal power (forcing them to deny or qualify physical causal closure), whereas epiphenomenalist property dualists preserve causal closure at the cost of making qualia causally inert',
      'Interactionist property dualists posit immortal immaterial souls, whereas epiphenomenalists adopt behaviorism',
      'Epiphenomenalist property dualists deny consciousness exists altogether (Illusionism)',
      'Both variants identify qualia directly with C-fiber firing via type identity',
    ],
    correctIndex: 0,
    correctExplanation:
      'Every property dualist rejects type reduction, creating a fork on physical closure: keep closure intact (pushing qualia into one-way epiphenomenalism) OR allow downward causal efficacy (challenging strict microphysical causal completeness, e.g., via quantum gaps or emergence).',
    teachingTakeaway:
      'Property Dualist Fork: Keep Physical Closure (-> Epiphenomenalism) OR Keep Downward Mental Power (-> Reject/Modify Closure).',
    distractorAnalysis: {
      1: {
        trapName: 'Substance/Behaviorism Scramble',
        whyTempting: 'Confuses labels.',
        refutation: 'Neither variant of property dualism posits Cartesian substances or adopts Rylean behaviorism.',
      },
      2: {
        trapName: 'Illusionism Conflation',
        whyTempting: 'Powerless qualia sound unreal.',
        refutation: 'Epiphenomenalists insist qualia are *utterly real* irreducible properties—just causally downstream!',
      },
      3: {
        trapName: 'Type-Identity Inversion',
        whyTempting: 'Materialists accept brains.',
        refutation: 'Identifying qualia with C-fibers is physicalist Type Identity, directly rejecting property dualism.',
      },
    },
  },
  {
    id: 'mind-q211',
    number: 211,
    tier: 'Intermediate',
    subfield: SF.BEHAVIORISM_IDENTITY,
    topic: 'Ryle’s "Multi-Track Dispositions" vs. Single-Track Habits',
    sourceAnchor: 'Gilbert Ryle, The Concept of Mind (1949), Ch. 2 & 5',
    stem: 'Why does Gilbert Ryle characterize beliefs, vanity, and intelligence as "multi-track dispositions" rather than simple stimulus-response habits like a knee-jerk or smoking?',
    options: [
      'Because a single-track habit yields one fixed uniform reaction (e.g., always lighting a cigarette after dinner), whereas a multi-track mental disposition manifests in endlessly diverse context-sensitive ways (boasting, fishing for compliments, hiding mirrors, etc.)',
      'Because multi-track dispositions are invisible immaterial ghosts pulling bodily strings inside the skull',
      'Because multi-track dispositions reduce directly to Pavlovian classical conditioning salivation',
      'Because Ryle restricts intelligence exclusively to mathematical calculations written on paper',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ryle rejects portraying logical behaviorism as crude single-stimulus "muscle-twitchism": "knowing French" or "being vain" isn’t one reflex—it’s an indefinitely varied, open-ended repertoire of apt responses across speech, silence, gesture, and judgment.',
    teachingTakeaway:
      'Single-track = rigid reflex/habit; Multi-track (Ryle) = rich adaptive family of context-sensitive behaviors ("being brave," "knowing Spanish").',
    distractorAnalysis: {
      1: {
        trapName: 'Ghost-in-Machine Reversal',
        whyTempting: 'Ryle talks about multi-track capacities.',
        refutation: 'Ryle’s entire project abolishes hidden ghostly causes pulling levers.',
      },
      2: {
        trapName: 'Pavlovian Caricature',
        whyTempting: 'Critics accuse behaviorism of Pavlovian reflexology.',
        refutation: 'Ryle explicitly distinguishes *intelligent capacities* from blind single-track conditioned reflexes.',
      },
      3: {
        trapName: 'Intellectualist Trap',
        whyTempting: 'Math counts as intelligence.',
        refutation: 'Ryle fights intellectualism throughout Ch. 2, showing humor, surgery, and conversation exhibit non-theoretical intelligence.',
      },
    },
  },
  {
    id: 'mind-q212',
    number: 212,
    tier: 'Intermediate',
    subfield: SF.FUNCTIONALISM,
    topic: 'Putnam vs. Block: Hardware-Independent Functionalism vs. Phenomenal Qualia',
    sourceAnchor: 'Hilary Putnam (1967); Ned Block (1978)',
    stem: 'Why did Ned Block concede that functionalism captures **cognitive/propositional** states (like beliefs and calculations) far more plausibly than **phenomenal qualia** (like sharp pain or crimson redness)?',
    options: [
      'Because functional role plausibly exhausts inferential/behavioral processing (e.g., adding numbers or believing a door is locked), whereas China Brain and Inverted Spectrum suggest a system can match functional wiring without capturing qualitative "what-it-is-like" feel',
      'Because functionalism proves propositional beliefs do not exist in physical brains',
      'Because only biological C-fibers can perform mathematical addition',
      'Because qualia are purely external social dictionary definitions like "arthritis"',
    ],
    correctIndex: 0,
    correctExplanation:
      'Block separates "cognitive/functional mind" from "phenomenal consciousness": functional architecture explains causal-inferential roles cleanly, yet absent/inverted qualia scenarios leave qualitative experience unaccounted for by pure relational wiring.',
    teachingTakeaway:
      'Even functionalism’s strongest critics often accept it for *beliefs/computation* while arguing it hits a wall at *phenomenal qualia*!',
    distractorAnalysis: {
      1: {
        trapName: 'Eliminativist Fabrication',
        whyTempting: 'Functionalists debate beliefs.',
        refutation: 'Block defends realism about *both* propositional attitudes and qualia.',
      },
      2: {
        trapName: 'Bio-Chauvinism Error',
        whyTempting: 'C-fibers appear in pain debates.',
        refutation: 'Silicon calculators add numbers effortlessly without any biological C-fibers.',
      },
      3: {
        trapName: 'Burge Mix-Up',
        whyTempting: 'Both distinguish mental kinds.',
        refutation: 'Social deference defines linguistic concepts like *arthritis*, not raw pain or crimson qualia.',
      },
    },
  },
  {
    id: 'mind-q213',
    number: 213,
    tier: 'Intermediate',
    subfield: SF.FUNCTIONALISM,
    topic: 'Extended Mind: Socially Extended Cognition',
    sourceAnchor: 'Andy Clark & David Chalmers, "The Extended Mind" (1998), Section 5',
    stem: 'In the final section of "The Extended Mind," what provocative question do Clark and Chalmers raise beyond Otto’s paper notebook?',
    options: [
      'Whether one person’s mental states might be *socially extended* into another trusted person’s closely coupled memory (e.g., a long-married couple relying seamlessly on each other’s recall in a shared life)',
      'Whether Twin Earth water molecules automatically create mental beliefs in inanimate oceans',
      'Whether Otto’s notebook refutes Davidson’s Anomalous Monism by obeying strict laws',
      'Whether neurons inside Otto’s brain disappear permanently whenever he writes notes',
    ],
    correctIndex: 0,
    correctExplanation:
      'Closing their 1998 paper, Clark & Chalmers observe that *socially coupled partners* (a waiter relying on trusted customers, or interdependent spouses routinely querying one another automatically) could satisfy the same functional coupling criteria as notebooks!',
    teachingTakeaway:
      'If silicon chips and notebooks can join an extended cognitive loop under "glue and trust," Clark & Chalmers note *another person* might sometimes act as your external memory module too!',
    distractorAnalysis: {
      1: {
        trapName: 'Panpsychist Ocean Error',
        whyTempting: 'Twin Earth involves oceans.',
        refutation: 'Oceans fail functional cognitive coupling criteria completely.',
      },
      2: {
        trapName: 'Davidson Intrusion',
        whyTempting: 'Both discuss mental events.',
        refutation: 'Clark & Chalmers do not argue notebooks create strict psychophysical laws against Davidson.',
      },
      3: {
        trapName: 'Biological Absurdity',
        whyTempting: 'Otto has Alzheimer’s.',
        refutation: 'Otto’s biological brain remains active and essential to reading, writing, and interpreting the notebook.',
      },
    },
  },
  {
    id: 'mind-q214',
    number: 214,
    tier: 'Intermediate',
    subfield: SF.MENTAL_CAUSATION,
    topic: 'Davidson’s Trilemma: Why Drop Strict Psychophysical Laws?',
    sourceAnchor: 'Donald Davidson, "Mental Events" (1970)',
    stem: 'Why does Donald Davidson’s "Anomalous Monism" deny Principle 3-rival strict psychophysical bridge laws while retaining Principle 1 (Interaction) and Principle 2 (Nomological Causality)?',
    options: [
      'Because mental attribution is governed holistically by normative rationality (coherence, charity, evidence sensitivity), whose open-ended rational adjustments cannot be captured inside a closed physical law-system like physics',
      'Because mental events exist in an immaterial Cartesian realm wholly outside physical spacetime',
      'Because physics contains zero strict deterministic laws anywhere in nature',
      'Because Fodor’s Language of Thought already proves mental predicates reduce analytically to C-fibers',
    ],
    correctIndex: 0,
    correctExplanation:
      'Whenever new evidence enters a thinker’s mind, holistic rationality can adjust *any* combination of beliefs and desires to restore coherence—a normative "disparate commitment" wholly foreign to physics’ closed quantitative equations.',
    teachingTakeaway:
      'Physics is closed, quantitative, and non-normative; Mind is holistic and governed by rationality norms -> no strict psychophysical bridge laws!',
    distractorAnalysis: {
      1: {
        trapName: 'Lawless Dualism Trap',
        whyTempting: '"Anomalous" sounds ghostly.',
        refutation: 'Davidson explicitly affirms *monism*: every mental event token IS a physical event obeying physics!',
      },
      2: {
        trapName: 'Principle-2 Contradiction',
        whyTempting: 'Contemporary physics uses quantum probabilities.',
        refutation: 'Davidson’s Principle 2 explicitly asserts strict deterministic laws govern causality under physical descriptions.',
      },
      3: {
        trapName: 'Reduction Inversion',
        whyTempting: 'Fodor and Davidson both reject type reduction.',
        refutation: 'Fodor does *not* reduce mental predicates to C-fibers—and Davidson relies on rationality holism, not Mentalese syntax.',
      },
    },
  },
  {
    id: 'mind-q215',
    number: 215,
    tier: 'Intermediate',
    subfield: SF.INTENTIONALITY,
    topic: 'Chisholm’s "First Thesis" Against Physicalist Reduction',
    sourceAnchor: 'Roderick Chisholm, Perceiving (1957), Ch. 11 & Sentence Analysis',
    stem: 'What did Roderick Chisholm argue in his "First Thesis" (building on Franz Brentano) about translating intentional mental sentences into non-intentional behavioral/physical language?',
    options: [
      'Any behavioral or physical paraphrase of a belief or desire sentence inevitably smuggles *another* intentional idiom back in (or alters truth conditions), showing intentional language cannot be eliminated into purely non-intentional physical idioms',
      'Every intentional belief sentence translates cleanly into Hempel’s physical observation statements',
      'Intentional sentences only appear in spoken French and disappear in symbolic logic',
      'Non-existent objects like unicorns possess physical mass inside brain synapses',
    ],
    correctIndex: 0,
    correctExplanation:
      'Chisholm challenged behaviorists to translate "John expects rain" into purely non-intentional physical movements: every attempt ("John carries an umbrella if he *recognizes* clouds and *wants* to stay dry") smuggles intentional attitudes back inside!',
    teachingTakeaway:
      'Chisholm’s challenge: try translating "S believes p" into purely non-intentional behavior/physics—every honest attempt sneaks another "believes/wants/means" back into the translation!',
    distractorAnalysis: {
      1: {
        trapName: 'Hempel Reversal',
        whyTempting: 'Hempel attempted exact physical translations in 1949.',
        refutation: 'Chisholm’s 1957 chapter explicitly *refutes* Hempel/Carnap/behaviorist reduction programs.',
      },
      2: {
        trapName: 'Linguistic Absurdity',
        whyTempting: 'Refers to logical analysis.',
        refutation: 'Intentional idioms govern every human language and are analyzed formally via intensional modal/epistemic logics.',
      },
      3: {
        trapName: 'Meinongian Physics Error',
        whyTempting: 'Unicorns appear in existence-independence tests.',
        refutation: 'Chisholm treats non-existence as an *intentional linguistic feature*, not physical unicorn mass in brains.',
      },
    },
  },
  {
    id: 'mind-q216',
    number: 216,
    tier: 'Intermediate',
    subfield: SF.INTENTIONALITY,
    topic: 'Searle’s "Background" vs. Rule-Following Regress',
    sourceAnchor: 'John Searle, Intentionality (1983), Ch. 5 & Rediscovery of the Mind (1992)',
    stem: 'Why does John Searle argue that the "Background" making intentionality possible must consist of *non-representational* neuro-biological capacities rather than further unconscious mental rules?',
    options: [
      'Because any explicit rule explaining how to apply another explicit rule requires yet another rule for *its* application, triggering an infinite regress unless grounded in pre-intentional embodied know-how',
      'Because human brains lack any unconscious neurobiological neurons altogether',
      'Because Searle adopts Ryle’s claim that conscious intentional states do not exist',
      'Because unconscious rules cannot be translated into Chinese symbols inside the Chinese Room',
    ],
    correctIndex: 0,
    correctExplanation:
      'Echoing Wittgenstein’s rule-following insight, Searle shows explicit beliefs and rules ("hold the knife handle, not the blade") only govern action when supported by non-representational bodily and perceptual Background capacities ("knowing how to handle solids") that aren’t themselves further beliefs.',
    teachingTakeaway:
      'Rules can’t interpret rules forever: intentionality bottoms out in non-representational Background know-how (converging with Ryle and Merleau-Ponty!).',
    distractorAnalysis: {
      1: {
        trapName: 'Neurobiology Denial Error',
        whyTempting: 'Searle critiques computational cognitive science.',
        refutation: 'Searle explicitly describes the Background as implemented neurobiologically in brains.',
      },
      2: {
        trapName: 'Behaviorist Misread',
        whyTempting: 'Both use "know-how" against rule-regress.',
        refutation: 'Unlike Ryle, Searle strongly defends real, intrinsic, irreducible *conscious intentional states* riding atop the Background.',
      },
      3: {
        trapName: 'Chinese Room Conflation',
        whyTempting: 'Searle links AI and intentionality.',
        refutation: 'The Background argument targets *any* pure rule-representation model of human understanding, even inside biological minds.',
      },
    },
  },
  {
    id: 'mind-q217',
    number: 217,
    tier: 'Intermediate',
    subfield: SF.EXTERNALISM,
    topic: 'Fodor’s "Methodological Solipsism"',
    sourceAnchor: 'Jerry Fodor, "Methodological Solipsism Considered as a Research Strategy in Cognitive Psychology" (1980)',
    stem: 'What did Jerry Fodor advocate under the provocative label "Methodological Solipsism" in cognitive psychology?',
    options: [
      'Not that the external world fails to exist, but that computational psychology should individuate internal mental processes strictly by local syntactic form inside the skull—ignoring wide Twin-Earth environment relations when explaining brain mechanics',
      'That every human mind literally exists wholly alone without external physical planets',
      'That psychologists should replace experiments with Descartes’s solitary meditative doubt',
      'That Burge’s social community medical norms completely dictate brain synapse firing locally',
    ],
    correctIndex: 0,
    correctExplanation:
      'Because computers and brains only respond causally to local *syntactic shapes* of internal symbols (Earth-Oscar and Twin-Oscar move identical hands), Fodor urged cognitive psychology in 1980 to bracket external semantic reference and study local skull-bound computations.',
    teachingTakeaway:
      '*Metaphysical* solipsism = "only my mind exists"; Fodor’s *Methodological* solipsism = "computational psychology need only inspect skull-internal syntax!"',
    distractorAnalysis: {
      1: {
        trapName: 'Metaphysical Solipsism Trap',
        whyTempting: 'The word "solipsism" triggers extreme skepticism.',
        refutation: 'Fodor explicitly distinguishes *methodological* solipsism (a scientific taxonomy rule) from insane metaphysical solipsism.',
      },
      2: {
        trapName: 'Cartesian Introspection Error',
        whyTempting: 'Descartes invented methodical doubt.',
        refutation: 'Fodor’s computational psychology is third-person empirical cognitive science, not Cartesian introspection.',
      },
      3: {
        trapName: 'Anti-Individualist Reversal',
        whyTempting: 'Burge wrote just one year earlier (1979).',
        refutation: 'Burge’s social externalism was Fodor’s chief *opponent* in "Methodological Solipsism."',
      },
    },
  },
  {
    id: 'mind-q218',
    number: 218,
    tier: 'Intermediate',
    subfield: SF.EXTERNALISM,
    topic: 'Comparing Putnam vs. Burge Externalism Axes',
    sourceAnchor: 'Hilary Putnam (1975); Tyler Burge (1979)',
    stem: 'Which precise counterfactual variable separates Hilary Putnam’s Twin Earth case from Tyler Burge’s "arthritis" case?',
    options: [
      'Putnam varies the *microphysical chemistry of the natural environment* (`H2O` vs. `XYZ`) while leaving social practices similar; Burge holds the *physical body and chemistry identical* and varies *only the surrounding community’s expert linguistic usage*',
      'Putnam keeps brain physiology fixed whereas Burge alters brain C-fibers',
      'Putnam defends semantic internalism whereas Burge defends Cartesian dualism',
      'Burge applies externalism only to natural elements like gold, whereas Putnam applies it only to medical terms',
    ],
    correctIndex: 0,
    correctExplanation:
      'Keeping the two landmark externalisms straight: Putnam (1975) shifts hidden physical microstructure (Earth `H2O` vs. Twin `XYZ`); Burge (1979) shifts purely social-linguistic practice around non-natural/medical concepts ("arthritis" covering joints only vs. thigh ailments).',
    teachingTakeaway:
      'Putnam = *Physical-Environment* Externalism (swap H2O -> XYZ); Burge = *Social-Community* Externalism (swap dictionary usage)!',
    distractorAnalysis: {
      1: {
        trapName: 'Duplicate Violation',
        whyTempting: 'Looks for a physical contrast.',
        refutation: '*Both* Putnam and Burge hold the subject’s internal brain/body states fixed across the twin comparison!',
      },
      2: {
        trapName: 'Position Fabrication',
        whyTempting: 'Contrasts major figures.',
        refutation: '*Both* Putnam and Burge defend semantic *externalism* against Cartesian individualism.',
      },
      3: {
        trapName: 'Axis Reversal',
        whyTempting: 'Simply swaps the two philosophers’ names.',
        refutation: 'Gold/water/elms are *Putnam’s* natural-kind examples; medical/artifact terms like *arthritis/sofa* are *Burge’s* social examples.',
      },
    },
  },
  {
    id: 'mind-q219',
    number: 219,
    tier: 'Intermediate',
    subfield: SF.PERSONAL_IDENTITY,
    topic: 'Parfit vs. Buddhist Anatta',
    sourceAnchor: 'Derek Parfit, Reasons and Persons (1984), Appendix J ("Buddha’s View")',
    stem: 'Why does Derek Parfit explicitly align his Reductionist account of personal identity with the Buddha’s doctrine of *anatta* (non-self) in *Reasons and Persons*?',
    options: [
      'Both argue there is no deep, indivisible unchanging subject/soul standing behind experiences; what we call a "person" is simply a causally/psychologically linked stream of events described conventionally without an underlying ego',
      'Both teach that personal survival requires transmitting an immortal Cartesian substance across bodies',
      'Both endorse Eric Olson’s biological Animalism identifying persons with physical DNA',
      'Both conclude that because there is no Cartesian ego, nobody ever feels pain or owes moral care to others',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Appendix J (and Ch. 10–13), Parfit quotes classical Buddhist texts (*Milindapanha* / Visuddhimagga chariot analogy) showing both traditions treat the "self" as a convenient nominal label over causally linked psychological/physical elements—softening egoistic anxiety.',
    teachingTakeaway:
      'Parfit & Buddha (*anatta*): There is no hidden indivisible owner *behind* the stream of thoughts—just the interconnected stream itself ("chariot" metaphor).',
    distractorAnalysis: {
      1: {
        trapName: 'Atman/Cartesian Swap',
        whyTempting: 'Rebirth sounds like soul transfer.',
        refutation: 'Buddhism’s *anatta* (no-self) and Parfit’s Reductionism explicitly *reject* permanent unchanging soul-substances.',
      },
      2: {
        trapName: 'Biological DNA Projection',
        whyTempting: 'Physical continuity exists in streams.',
        refutation: 'Neither *anatta* nor Parfit identifies us essentially with biological organisms.',
      },
      3: {
        trapName: 'Ethical Nihilism Trap',
        whyTempting: 'Losing the self sounds amoral.',
        refutation: 'Both Parfit and Buddhist ethics derive *greater universal compassion* and *less egoism* from seeing through the deep-self illusion.',
      },
    },
  },
  {
    id: 'mind-q220',
    number: 220,
    tier: 'Intermediate',
    subfield: SF.PERSONAL_IDENTITY,
    topic: 'Shoemaker’s "Brownson" Brain Transplant Case',
    sourceAnchor: 'Sydney Shoemaker, Self-Knowledge and Self-Identity (1963)',
    stem: 'What thought experiment did Sydney Shoemaker invent in 1963 to test bodily vs. psychological continuity before Derek Parfit’s teletransporter?',
    options: [
      'Brain-swap between Brown and Robinson ("Brownson"): Brown’s brain is transplanted into Robinson’s brainless body; the resulting waking individual possesses all of Brown’s memories, personality, and skills—intuitively favoring Brown’s psychological survival over bodily appearance',
      'Lightning creating an instantaneous physical duplicate of Donald Davidson in a swamp',
      'One billion citizens operating two-way radios across China',
      'A neuroscientist installing a dormant election-monitoring chip inside Jones’s skull',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Self-Knowledge and Self-Identity*, Shoemaker’s Brownson transplant separates physical organism continuity (Robinson’s body + Brown’s brain) cleanly from outer bodily identity, giving powerful support to Neo-Lockean psychological continuity—while Animalists reply it merely transplants one organ (a brain)!',
    teachingTakeaway:
      'Shoemaker’s Brownson (Brown’s brain in Robinson’s body -> remembers Brown): intuition votes Brown! (Though Olson asks: did Brown move, or did Robinson just get a brain transplant?)',
    distractorAnalysis: {
      1: {
        trapName: 'Davidson Swampman Swap',
        whyTempting: 'Both are classic mind thought experiments.',
        refutation: 'Lightning swamp duplicates belong to Davidson (1987) on semantic externalism.',
      },
      2: {
        trapName: 'Block China Brain Swap',
        whyTempting: 'Both involve brain structure.',
        refutation: 'China Brain belongs to Ned Block (1978) on functionalism and qualia.',
      },
      3: {
        trapName: 'Frankfurt Chip Swap',
        whyTempting: 'Both involve brains and scenarios.',
        refutation: 'The dormant election chip is Frankfurt (1969) on PAP and moral responsibility.',
      },
    },
  },
  {
    id: 'mind-q221',
    number: 221,
    tier: 'Intermediate',
    subfield: SF.INTENTIONALITY,
    topic: 'Chisholm’s Third Criterion vs. Modal Opacity',
    sourceAnchor: 'Roderick Chisholm (1957), Ch. 11; W.V.O. Quine (1960)',
    stem: 'Why does Chisholm’s *existence-independence* criterion ("thinking of Pegasus") differ from mere *truth-value indifference* ("believing snow is green")?',
    options: [
      'Existence-independence characterizes transitive mental verbs targeting objects ("fears ghosts," "seeks unicorns") where the target object needn’t exist, whereas truth-value indifference characterizes *propositional* attitude clauses ("believes that p") whose truth stays independent of whether `p` itself is true or false',
      'Existence-independence proves Pegasus lives inside physical space, whereas truth-value indifference proves all beliefs are true',
      'Both criteria apply strictly to physical billiard-ball collisions',
      'Truth-value indifference eliminates referential opacity completely',
    ],
    correctIndex: 0,
    correctExplanation:
      'Chisholm isolates two distinct grammatical forms of intentionality: object-directed idioms (`X seeks/imagines Y`, which can succeed when Y doesn’t exist) and whole-proposition idioms (`X believes that P`, whose truth doesn’t determine whether P is true or false).',
    teachingTakeaway:
      'Two intentional grammars: *Object* idioms (`seeks Pegasus` -> object needn’t exist) vs. *Propositional* idioms (`believes p` -> `p` can be false!).',
    distractorAnalysis: {
      1: {
        trapName: 'Existence Misread',
        whyTempting: 'Pegasus is named.',
        refutation: 'Existence-independence explicitly denies Pegasus must exist anywhere.',
      },
      2: {
        trapName: 'Physicalist Reversal',
        whyTempting: 'Criteria test physicality.',
        refutation: 'Physical verbs ("kicks," "melts") *fail* Chisholm’s criteria cleanly—marking the physical/mental divide.',
      },
      3: {
        trapName: 'Criterion Collapse',
        whyTempting: 'Both characterize intentional idioms.',
        refutation: 'Propositional attitudes exhibit *both* truth-indifference and referential opacity simultaneously.',
      },
    },
  },
  {
    id: 'mind-q222',
    number: 222,
    tier: 'Intermediate',
    subfield: SF.MENTAL_CAUSATION,
    topic: 'Chisholm’s Nephew (Deviant Causal Chain)',
    sourceAnchor: 'Roderick Chisholm, "Freedom and Action" (1966); Donald Davidson (1973)',
    stem: 'What makes Roderick Chisholm’s reckless-driving nephew a classic companion to Davidson’s nervous mountain climber regarding "deviant causal chains"?',
    options: [
      'The nephew wants to inherit his uncle’s fortune and plans to drive to his uncle’s house to kill him; thinking excitedly about killing his uncle causes him to speed recklessly and accidentally hit a pedestrian—who turns out to be his uncle! His murderous intention *caused* the death, yet NOT as an intentional killing',
      'The nephew lacks any desire to inherit his uncle’s estate whatsoever',
      'The nephew’s car violates physical laws by running without fuel',
      'The case proves Frankfurt’s Principle of Alternate Possibilities is true',
    ],
    correctIndex: 0,
    correctExplanation:
      'Both Chisholm’s nephew (1966) and Davidson’s climber (1973) satisfy naive "belief + desire caused the outcome"—yet the actual causal pathway went rogue through reckless distraction rather than controlled agential execution, breaking naive causal theories of intentional action.',
    teachingTakeaway:
      'Chisholm’s Nephew & Davidson’s Climber: `Intention -> Nervous/Excited Mistake -> Accidental Exact Outcome` = NOT intentional action!',
    distractorAnalysis: {
      1: {
        trapName: 'Desire Denial Error',
        whyTempting: 'Accident means unintentional.',
        refutation: 'The puzzle works *specifically because* the nephew actually held the murderous desire and belief!',
      },
      2: {
        trapName: 'Physics Nonsense',
        whyTempting: 'None.',
        refutation: 'Every link in the accident obeys normal automotive physics.',
      },
      3: {
        trapName: 'Frankfurt PAP Confusion',
        whyTempting: 'Both concern moral responsibility.',
        refutation: 'Chisholm’s nephew probes *deviant action causation*, unrelated to Black’s counterfactual PAP chip.',
      },
    },
  },

  // ADVANCED (Q223–Q236)
  {
    id: 'mind-q223',
    number: 223,
    tier: 'Advanced',
    subfield: SF.DUALISM,
    topic: 'Russellian Neutral Monism vs. Russellian Panpsychism',
    sourceAnchor: 'Bertrand Russell, Analysis of Mind (1921) vs. Analysis of Matter (1927); Galen Strawson (2006)',
    stem: 'How does classical **Neutral Monism** (James, Russell 1921) differ subtly from contemporary **Russellian Panpsychism** (Strawson, Chalmers, Goff)?',
    options: [
      'Neutral Monism holds the fundamental stuff is *intrinsically neither mental nor physical* (generating mind and matter only through different relational arrangements), whereas Russellian Panpsychism makes the intrinsic categorical ground of physics explicitly *experiential or proto-experiential*',
      'Neutral Monism asserts rocks think complex philosophical thoughts, whereas Panpsychism denies physical electrons exist',
      'Panpsychism endorses Cartesian substance dualism, whereas Neutral Monism endorses Skinnerian behaviorism',
      'Both positions claim fundamental reality consists purely of non-experiential physical mass and charge',
    ],
    correctIndex: 0,
    correctExplanation:
      'Contemporary panpsychists borrow Russell’s 1927 *structuralism* ("physics captures only relational structure, leaving intrinsic natures unknown") and fill that intrinsic slot with *proto-experience*; classical Neutral Monism insisted the neutral base is genuinely *neither* mental nor physical.',
    teachingTakeaway:
      'Classical Neutral Monism = base stuff is *neutral* (neither mind nor matter); Russellian Panpsychism = intrinsic base of physics is *proto-experiential*!',
    distractorAnalysis: {
      1: {
        trapName: 'Thinking-Rock Caricature',
        whyTempting: 'Panpsychism often gets caricatured.',
        refutation: 'Neither view claims macroscopic rocks think complex thoughts.',
      },
      2: {
        trapName: 'Wrong Camp Pairing',
        whyTempting: 'All reject naive physicalism.',
        refutation: 'Panpsychism is a monistic/Russellian view rejecting Cartesian two-substance ghosts; Neutral Monism rejects behaviorism.',
      },
      3: {
        trapName: 'Standard Physicalism Swap',
        whyTempting: 'Russellian views respect physics.',
        refutation: 'Treating base reality as *purely non-experiential mass/charge* is standard *physicalism*, opposing both Neutral Monism and Panpsychism.',
      },
    },
  },
  {
    id: 'mind-q224',
    number: 224,
    tier: 'Advanced',
    subfield: SF.BEHAVIORISM_IDENTITY,
    topic: 'Wittgenstein §308: "The First Unnoticed Step"',
    sourceAnchor: 'Ludwig Wittgenstein, Philosophical Investigations (1953), §308',
    stem: 'In §308 of *Philosophical Investigations*, what does Wittgenstein diagnose as "the decisive movement in the conjuring trick" that creates the seemingly unsolvable mind-body problem?',
    options: [
      'The *very first unexamined step* of framing inner mental life on the model of hidden *processes and states* analogous to invisible physical mechanisms—before we even ask whether those inner states are physical neurons or immaterial ghosts',
      'Denying that human beings feel pain when injured physically',
      'Failing to measure brain firing with modern electroencephalography',
      'Assuming semantic externalism applies to medical terms like "arthritis"',
    ],
    correctIndex: 0,
    correctExplanation:
      'In §308, Wittgenstein warns that the mind-body debate starts with an innocent grammatical trap: "we talk of processes and states and leave their nature undecided! Sometime perhaps we shall know more about them..."—locking philosophers into arguing *which* hidden object/process pain is (neural vs. ghostly) instead of questioning the "inner process/object" grammar itself.',
    teachingTakeaway:
      '§308 "Conjuring Trick": Both dualists and physicalists fall for step 1—treating pain like a hidden *object/process* whose inner stuff we just need to discover!',
    distractorAnalysis: {
      1: {
        trapName: 'Behaviorism Misreading',
        whyTempting: 'Wittgenstein critiques inner-process talk.',
        refutation: 'Wittgenstein calls this step innocent *grammatical framing*, never denying that humans genuinely feel agony.',
      },
      2: {
        trapName: 'Empirical Measurement Trap',
        whyTempting: 'Brain research illuminates states.',
        refutation: 'Wittgenstein says empirical neuroscience never dissolves a *conceptual/grammatical* confusion.',
      },
      3: {
        trapName: 'Burge Anachronism',
        whyTempting: 'Language norms matter to both.',
        refutation: 'Wittgenstein died decades before Burge’s 1979 paper.',
      },
    },
  },
  {
    id: 'mind-q225',
    number: 225,
    tier: 'Advanced',
    subfield: SF.BEHAVIORISM_IDENTITY,
    topic: 'Kripke: Rigid Designators vs. Contingent Reference Fixers',
    sourceAnchor: 'Saul A. Kripke, Naming and Necessity (1980), Lectures I & III',
    stem: 'In Kripke’s semantics, how can an expression like *"one meter"* (fixed as *"the length of Stick S at t0"*) explain why `"Heat = molecular motion"` feels contingent, while failing to rescue `"Pain = C-fiber firing"`?',
    options: [
      '*"Heat"* fixes its reference contingently via *how heat feels to human sensory nerves* (we can imagine experiencing that warm feel without molecular motion); *"pain"* has no separate non-pain contingent reference-fixer—feeling painful IS essential to being pain',
      '*"Heat"* is a non-rigid description, whereas *"pain"* is a non-rigid description referring strictly to wincing',
      '*"Stick S"* proves all empirical identities are purely contingent and false in other worlds',
      'Kripke holds C-fiber firing is an immaterial Cartesian substance',
    ],
    correctIndex: 0,
    correctExplanation:
      'Kripke explains two distinct epistemic illusions cleanly: in "Stick S is one meter," the contingent *reference-fixer* ("length of Stick S") could differ across worlds even though "one meter" rigidly designates 100cm. Similarly, "heat" uses a contingent sensory appearance—whereas pain’s appearance IS pain itself.',
    teachingTakeaway:
      'You can peel the "warm sensation" label off molecular motion; you cannot peel "feeling painful" off pain without erasing pain itself!',
    distractorAnalysis: {
      1: {
        trapName: 'Rigidity Reversal',
        whyTempting: 'Flips rigid vs. non-rigid.',
        refutation: 'Kripke argues *both* "heat" (as a natural kind) and "pain" are **rigid designators**!',
      },
      2: {
        trapName: 'Contingency Misreading',
        whyTempting: 'Stick S could have been heated/stretched.',
        refutation: 'That shows `"Stick S is one meter"` is *contingent a priori*, whereas true rigid identities (`Heat = molecular motion`) are *necessary a posteriori*!',
      },
      3: {
        trapName: 'Dualist Projection',
        whyTempting: 'Kripke concludes dualism.',
        refutation: 'C-fiber firing is wholly physical—Kripke argues *pain* cannot be identical to it.',
      },
    },
  },
  {
    id: 'mind-q226',
    number: 226,
    tier: 'Advanced',
    subfield: SF.FUNCTIONALISM,
    topic: 'Block: "Psychofunctionalism’s Chauvinism Threat"',
    sourceAnchor: 'Ned Block, "Troubles with Functionalism" (1978)',
    stem: 'Why does Ned Block warn that empirical **Psychofunctionalism** (defining mental kinds using detailed human cognitive-psychology theories) risks creeping back into a subtle form of human **chauvinism**?',
    options: [
      'Because empirical psychology tracks species-specific human quirks (like particular working-memory decay curves, reaction-time timings, or priming speeds)—so requiring an alien mind to share *human psychological micro-laws* risks wrongly excluding intelligent aliens',
      'Because psychofunctionalism identifies every mental state strictly with human biological blood cells',
      'Because psychofunctionalism adopts Rylean logical behaviorism rejecting all internal states',
      'Because empirical cognitive psychologists refuse to study human memory experimentally',
    ],
    correctIndex: 0,
    correctExplanation:
      'Block diagnoses Functionalism’s impossible squeeze: *Analytic* functionalism’s sparse folk platitudes look *too liberal* (letting China Brain in), yet tightening the definition using *empirical human cognitive psychology* (Psychofunctionalism) ties mental kinds to human psychological processing speeds and biases—risking *chauvinism* against aliens!',
    teachingTakeaway:
      'Analytic Functionalism (folk roles) = risk of *Liberalism* (China Brain); Psychofunctionalism (detailed human cognitive-psych laws) = risk of *Chauvinism* against aliens!',
    distractorAnalysis: {
      1: {
        trapName: 'Hardware-Chauvinism Swap',
        whyTempting: 'Chauvinism usually means C-fiber biology.',
        refutation: 'Psychofunctionalism still abstracts above neurons to cognitive psychology—its chauvinism risk is *software/cognitive-parameter chauvinism*!',
      },
      2: {
        trapName: 'Behaviorist Fabrication',
        whyTempting: 'Psychology uses behavioral timing.',
        refutation: 'Psychofunctionalism posits rich *internal cognitive representations and mechanisms*, opposing behaviorism.',
      },
      3: {
        trapName: 'Experimental Denial',
        whyTempting: 'None.',
        refutation: 'Psychofunctionalism *relies directly* on empirical experimental cognitive psychology.',
      },
    },
  },
  {
    id: 'mind-q227',
    number: 227,
    tier: 'Advanced',
    subfield: SF.FUNCTIONALISM,
    topic: 'Extended Mind: Cognitive Bloat Objection',
    sourceAnchor: 'Fred Adams & Kenneth Aizawa (2001); Andy Clark (2008, Supersizing the Mind)',
    stem: 'What is the "Cognitive Bloat" objection raised by critics against Clark and Chalmers’s Extended Mind thesis?',
    options: [
      'If Otto’s casually accessed external notebook counts as literally *part of his mind*, why wouldn’t smartphones, search engines, encyclopedias, and telephone directories similarly swell each person’s mind to absurd cosmic proportions?',
      'Physical brains physically expand in cranial volume whenever humans memorize notebooks',
      'Extended minds hold infinitely fewer beliefs than biological skull-bound brains',
      'Cognitive bloat proves Searle’s Chinese Room understands Chinese grammar',
    ],
    correctIndex: 0,
    correctExplanation:
      'Critics warn relaxing the skull boundary lacks a principled stopping point, risking "cognitive bloat" where the entire Internet becomes your beliefs—forcing Clark & Chalmers to defend strict "glue and trust" constraints (constant availability, automatic non-critical endorsement, fluency).',
    teachingTakeaway:
      'Cognitive Bloat: "If Otto’s notebook is his mind, isn’t Wikipedia part of my mind?" -> Clark/Chalmers: "No—you don’t automatically endorse Wikipedia instantly like Inga’s memory!"',
    distractorAnalysis: {
      1: {
        trapName: 'Anatomical Literalism',
        whyTempting: 'Takes "bloat" biologically.',
        refutation: 'Cognitive bloat refers to *ontological proliferation of external cognitive parts*, not skull swelling.',
      },
      2: {
        trapName: 'Scope Reversal',
        whyTempting: 'None.',
        refutation: 'The objection worries minds expand *too far* (over-attribution), not shrink.',
      },
      3: {
        trapName: 'Chinese Room Conflation',
        whyTempting: 'Both address computers and minds.',
        refutation: 'Cognitive bloat critiques Extended Mind boundaries, wholly separate from Searle’s syntax-semantics test.',
      },
    },
  },
  {
    id: 'mind-q228',
    number: 228,
    tier: 'Advanced',
    subfield: SF.MENTAL_CAUSATION,
    topic: 'Kim: Generalizing Exclusion from Dualism to Non-Reductive Physicalism',
    sourceAnchor: 'Jaegwon Kim, Mind in a Physical World (1998) & Physicalism, or Something Near Enough (2005)',
    stem: 'Why does Jaegwon Kim contend that Non-Reductive Physicalism offers *no real escape* from the causal dilemma that plagued Cartesian substance dualism?',
    options: [
      'Because once physical causal closure guarantees physical base P already suffices for physical effect `P*`, an irreducible supervening mental property M faces the exact same exclusion pressure as a Cartesian soul—forcing M either to reduce to P or become epiphenomenal',
      'Because non-reductive physicalists deny physical brain events exist inside human skulls',
      'Because non-reductive physicalists embrace Malebranche’s occasionalist divine decrees',
      'Because supervenience makes mental properties identical to C-fibers automatically',
    ],
    correctIndex: 0,
    correctExplanation:
      'Non-reductive physicalists thought dropping ghostly *substances* cured Princess Elisabeth’s puzzle cleanly. Kim showed *causal closure + irreducibility of properties + supervenience* recreates the exact exclusion crisis at the *property* level!',
    teachingTakeaway:
      'Kim’s sting: dropping Descartes’s immaterial *substance* didn’t save irreducible mental *properties*—Exclusion hits non-reductive physicalism too!',
    distractorAnalysis: {
      1: {
        trapName: 'Idealism Attribution',
        whyTempting: 'Both fight materialism.',
        refutation: 'Non-reductive physicalists emphatically accept physical brains.',
      },
      2: {
        trapName: 'Theological Fabrication',
        whyTempting: 'Solves dualist causality.',
        refutation: 'Non-reductive physicalists are naturalistic physicalists.',
      },
      3: {
        trapName: 'Supervenience-Reduction Trap',
        whyTempting: 'Covariance feels reductive.',
        refutation: 'Non-reductive physicalists adopt supervenience specifically while *denying* M reduces to P!',
      },
    },
  },
  {
    id: 'mind-q229',
    number: 229,
    tier: 'Advanced',
    subfield: SF.INTENTIONALITY,
    topic: 'Dretske: Learning Period vs. Swampman / Error',
    sourceAnchor: 'Fred Dretske, Knowledge and the Flow of Information (1981), Ch. 8 & Explaining Behavior (1988)',
    stem: 'Why did Fred Dretske’s 1981 attempt to solve misrepresentation via an initial "learning period" give way to his 1988 teleological recruitment account?',
    options: [
      'Critics (especially Fodor) showed separating an arbitrary "learning period" (where error supposedly cannot occur) from "post-learning error" is unprincipled—whereas naturalizing error via *evolutionary/associative recruitment* for a biological function grounds misrepresentation objectively',
      'Dretske concluded misrepresentation never actually occurs in human perception',
      'Dretske converted to Searle’s claim that formal brain circuits have zero intentionality',
      'Dretske decided analog visual perceptions carry fewer facts than digital sentences',
    ],
    correctIndex: 0,
    correctExplanation:
      'In 1981, Dretske tried stipulating a "learning period" during which a teacher only reinforces true correlations (`100% probability`), calling post-learning glitches "errors"—yet mistakes happen *during* learning too! By 1988 (*Explaining Behavior*), Dretske shifted to historical teleological recruitment.',
    teachingTakeaway:
      '1981 Dretske = "Learning Period" (too artificial—what if error happens while learning?); 1988 Dretske = *Teleological Structuring Causes*!',
    distractorAnalysis: {
      1: {
        trapName: 'Infallibilist Absurdity',
        whyTempting: '1981 learning period restricted error temporarily.',
        refutation: 'Explaining *false belief/misrepresentation* is the primary goal of all Dretske’s semantic works.',
      },
      2: {
        trapName: 'Searlean Surrender Myth',
        whyTempting: 'Both debate semantics.',
        refutation: 'Dretske remained a staunch naturalist representationalist.',
      },
      3: {
        trapName: 'Analog/Digital Inversion',
        whyTempting: 'Both terms come from Dretske 1981.',
        refutation: 'Dretske consistently holds *analog* sensory experience carries *richer* nested information than *digital* beliefs.',
      },
    },
  },
  {
    id: 'mind-q230',
    number: 230,
    tier: 'Advanced',
    subfield: SF.INTENTIONALITY,
    topic: 'Millikan: Producer–Consumer Asymmetry & Camouflage',
    sourceAnchor: 'Ruth Garrett Millikan, "Biosemantics" (1989) & Varieties of Meaning (2004)',
    stem: 'How does Ruth Millikan’s consumer-based teleosemantics handle an organism whose predator-alarm call is mostly triggered falsely by harmless blowing leaves (say, 95% false alarms)?',
    options: [
      'The alarm call STILL means *"predator present!"* (false 95% of the time) because the *consumer* system (fleeing/hiding) only succeeded evolutionarily on the 5% occasions when a genuine predator actually existed—frequency doesn’t alter Normal truth-conditions',
      'The alarm call automatically switches meaning to *"harmless blowing leaf"* because leaves cause 95% of calls',
      'The alarm call collapses into Fodor’s disjunction `(predator ∨ leaf)` without any error',
      'Millikan concedes animal alarm calls lack Proper Functions unless spoken in human English',
    ],
    correctIndex: 0,
    correctExplanation:
      'Fleeing from leaves wastes calories and never boosted ancestral fitness; fleeing *only helped when a predator was actually there*. Hence even if real predators trigger only 5% of calls, *predator presence* remains the sole Normal condition explaining why the consumer-producer system survived!',
    teachingTakeaway:
      'Why doesn’t a 95%-false alarm mean "leaf"? Because the *consumer’s* hiding response only paid off evolutionarily on the 5% real predators!',
    distractorAnalysis: {
      1: {
        trapName: 'Crude-Statistics Trap',
        whyTempting: '95% correlation dominates pure statistics.',
        refutation: 'Millikan explicitly defeats *statistical-majority* reductions via evolutionary *benefit explanations*!',
      },
      2: {
        trapName: 'Fodorian Disjunction Failure',
        whyTempting: 'Disjunction happens in pure covariation.',
        refutation: 'Teleosemantics was specifically engineered to *solve* Fodor’s Disjunction Problem.',
      },
      3: {
        trapName: 'Linguistic Chauvinism Trap',
        whyTempting: 'Language is high-level.',
        refutation: 'Bee dances and rabbit foot-thumps are Millikan’s signature non-human examples.',
      },
    },
  },
  {
    id: 'mind-q231',
    number: 231,
    tier: 'Advanced',
    subfield: SF.EXTERNALISM,
    topic: 'Fodor’s "Narrow Content as Function" in Psychosemantics',
    sourceAnchor: 'Jerry Fodor, Psychosemantics (1987), Ch. 2',
    stem: 'Before abandoning narrow content in 1994, how did Jerry Fodor mathematically define "narrow content" in *Psychosemantics* (1987) to avoid giving Earth and Twin-Earth duplicates distinct psychological explanations?',
    options: [
      'As a mathematical *mapping (function)* from environmental contexts to wide truth-conditions—so both Earth-Oscar and Twin-Oscar share the identical function `f`, which outputs `H2O` on Earth and `XYZ` on Twin Earth',
      'As an ineffable qualitative red quale invisible to physics',
      'As Burge’s social community medical dictionary entries inside the skull',
      'As Rylean outward dispositions to drink clear liquids regardless of chemical structure',
    ],
    correctIndex: 0,
    correctExplanation:
      'Inspired by David Kaplan’s "character" vs. "content" for indexicals (`I`), Fodor treated narrow content as a *context-to-truth-condition function*: identical inside Earth and Twin-Earth heads, yet yielding distinct wide contents once anchored to Earth (`H2O`) or Twin Earth (`XYZ`).',
    teachingTakeaway:
      '1987 Fodor: Narrow Content = `Context -> Wide Content` function (shared across Twins!), like the rule for `"I"` yielding Alice when Alice speaks and Bob when Bob speaks.',
    distractorAnalysis: {
      1: {
        trapName: 'Qualia Conflation',
        whyTempting: 'Narrow states are internal.',
        refutation: 'Fodor’s narrow content characterizes *propositional semantic potential*, not phenomenal redness.',
      },
      2: {
        trapName: 'Burge Inversion',
        whyTempting: 'Burge discusses content individuation.',
        refutation: 'Community dictionaries are explicitly *external/wide* in Burge, the exact opposite of Fodor’s skull-internal narrow content.',
      },
      3: {
        trapName: 'Behaviorist Reduction Trap',
        whyTempting: 'Twins behave identically drinking water/twater.',
        refutation: 'Fodor posits *computational mental syntax* driving that behavior, opposing Rylean behaviorism.',
      },
    },
  },
  {
    id: 'mind-q232',
    number: 232,
    tier: 'Advanced',
    subfield: SF.EXTERNALISM,
    topic: 'Skeptical "BIV" Argument via Semantic Externalism (Putnam 1981)',
    sourceAnchor: 'Hilary Putnam, Reason, Truth and History (1981), Ch. 1 ("Brains in a Vat")',
    stem: 'How did Hilary Putnam deploy his own Semantic Externalism in 1981 to argue that *"I am a Brain in a Vat"* (always envatted from birth in an empty vat-world) is self-refuting?',
    options: [
      'Under causal externalism, a permanently envatted brain’s internal word *"vat"* tracks vat-simulation computer signals ("vats-in-the-image") rather than real physical vats—making *"I am a Brain in a Vat"* false even inside the vat world!',
      'Because envatted brains feel zero sensory experiences and therefore cannot form thoughts',
      'Because Putnam proved brains in vats possess Cartesian immaterial souls immune to computer wires',
      'Because Tyler Burge’s arthritis doctors cure envatted brains via community linguistic norms',
    ],
    correctIndex: 0,
    correctExplanation:
      'If I am NOT a BIV, then "I am a BIV" is false. If I *AM* an eternal BIV with zero causal contact with real brains or real glass vats, externalism says my term `"BIV"` refers to *simulated electrical impulses*—so in Vat-ese, *"I am a BIV"* is STILL false!',
    teachingTakeaway:
      'Putnam’s semantic anti-skepticism: Eternal BIVs never touched real vats, so in their language *"vat"* means *vat-simulation* -> *"I am a BIV"* is false either way!',
    distractorAnalysis: {
      1: {
        trapName: 'Experiential Denial Error',
        whyTempting: 'Envatted brains sit in dark labs.',
        refutation: 'The BIV scenario stipulates full rich illusory sensory experience fed by computer electrodes.',
      },
      2: {
        trapName: 'Cartesian Injection',
        whyTempting: 'Refuting Descartes’s Demon sounds Cartesian.',
        refutation: 'Putnam uses *causal-semantic externalism*, rejecting Cartesian disembodied souls.',
      },
      3: {
        trapName: 'Burge Misapplication',
        whyTempting: 'Both are famous externalists.',
        refutation: 'Putnam’s 1981 BIV argument relies strictly on *causal-referential* constraints, not Burge’s medical dictionaries.',
      },
    },
  },
  {
    id: 'mind-q233',
    number: 233,
    tier: 'Advanced',
    subfield: SF.PERSONAL_IDENTITY,
    topic: 'Parfit vs. Non-Branching Neo-Lockean Clause',
    sourceAnchor: 'Derek Parfit, Reasons and Persons (1984), Ch. 12; Sydney Shoemaker',
    stem: 'Why did Derek Parfit reject patching Neo-Lockeanism with an artificial *"non-branching"* clause (`Person A = Person B iff A and B stand in Relation R AND nobody else branches from A`)?',
    options: [
      'Because making *whether you survive* depend on an utterly extrinsic accident (whether a surgeon accidentally drops or saves the *other* brain hemisphere across the room) proves strict numerical identity (`=`) is trivial and *cannot* be what rationally matters in survival',
      'Because non-branching clauses violate Leibniz’s Law inside physical atoms',
      'Because Parfit accepts Eric Olson’s Animalism identifying survival with unbroken heartbeat',
      'Because branching fission never creates distinct people in separate rooms',
    ],
    correctIndex: 0,
    correctExplanation:
      'Parfit’s "Only X and Y Principle" / Intrinsic Survival test: my survival in Lefty shouldn’t depend magically on whether the right hemisphere in another surgical room happens to survive or be dropped on the floor! That extrinsic dependence exposes identity (`=`) as merely conventional rather than what matters.',
    teachingTakeaway:
      'Non-branching clause paradox: "If the nurse drops the other hemisphere, I *live*; if she saves it cleanly, I *die*?!" -> proves identity ≠ what matters!',
    distractorAnalysis: {
      1: {
        trapName: 'Physics Confusion',
        whyTempting: 'Leibniz’s Law applies to identity.',
        refutation: 'Actually the non-branching clause *protects* Leibniz’s Law/transitivity—Parfit attacks it as *prudentially absurd*, not logically contradictory!',
      },
      2: {
        trapName: 'Animalist Swap',
        whyTempting: 'Animalists also critique psychological branching.',
        refutation: 'Parfit fiercely defends *psychological Reductionism* (Relation R), rejecting biological Animalism.',
      },
      3: {
        trapName: 'Single-Person Absurdity',
        whyTempting: 'Branching links back to one origin.',
        refutation: 'Lefty and Righty live wholly independent conscious lives across the room—obviously two distinct people.',
      },
    },
  },
  {
    id: 'mind-q234',
    number: 234,
    tier: 'Advanced',
    subfield: SF.PERSONAL_IDENTITY,
    topic: 'Skeptical Challenges to Theory-Theory & Simulation',
    sourceAnchor: 'Alvin Goldman, Simulating Minds (2006); Alison Gopnik',
    stem: 'What classic developmental finding (e.g., the Wimmer & Perner "Sally-Anne" false-belief task) initially favored **Theory-Theory**, and how do hybrid **Simulationists** respond?',
    options: [
      'Three-year-olds systematically fail to attribute false beliefs before age ~4 (suggesting acquisition of a conceptual belief-desire theory), while hybrid Simulationists reply that four-year-olds develop enhanced *inhibitory executive control* needed to quarantine their own true knowledge during offline simulation',
      'Three-year-olds fail Sally-Anne because infants are Rylean logical behaviorists',
      'Four-year-olds solve false-belief tasks solely by running Mill’s N=1 analogical statistics',
      'Simulationists deny children can imagine counterfactual perspectives before adulthood',
    ],
    correctIndex: 0,
    correctExplanation:
      'Gopnik’s Theory-Theory explains the sharp age-3-to-4 shift as a conceptual paradigm shift ("discovering beliefs can misrepresent"); Goldman’s Simulationism replies that 3-year-olds lack *executive inhibition* to suppress their own salient knowledge (`chocolate is in the cupboard!`) while simulating Sally.',
    teachingTakeaway:
      'Age-4 False-Belief Shift: Theory-Theory = "child discovers representational concept of belief"; Simulation Theory = "child gains executive control to suppress own knowledge!"',
    distractorAnalysis: {
      1: {
        trapName: 'Behaviorist Fabrication',
        whyTempting: 'Toddlers attend to visible behavior.',
        refutation: 'Neither Gopnik nor Goldman views toddlers as Rylean logical behaviorists.',
      },
      2: {
        trapName: 'Millian Anachronism',
        whyTempting: 'Analogical projection looks like simulation.',
        refutation: 'Goldman’s cognitive simulation relies on *offline neural pretense engines*, not conscious N=1 inductive reasoning.',
      },
      3: {
        trapName: 'Development Reversal',
        whyTempting: 'Young toddlers struggle on false belief.',
        refutation: 'Simulationists point out toddlers engage in rich *pretend play* as early as age 18–24 months!',
      },
    },
  },
  {
    id: 'mind-q235',
    number: 235,
    tier: 'Advanced',
    subfield: SF.MENTAL_CAUSATION,
    topic: 'Yablo’s "Required and Enough" Criteria for Proportionality',
    sourceAnchor: 'Stephen Yablo, "Mental Causation" (1992)',
    stem: 'In Stephen Yablo’s proportionality framework, what two symmetrical errors prevent a candidate property from being the *proportionate* cause of effect E?',
    options: [
      'Being *insufficient / under-specific* (leaving out conditions required for E, e.g., merely "colored" when Sophie pecks only at red) OR being *excessive / over-specific* (including extraneous detail not required for E, e.g., "scarlet" when crimson works equally well)',
      'Violating strong local supervenience OR violating Putnam’s Twin Earth externalism',
      'Possessing intrinsic intentionality OR exhibiting Chisholm’s referential opacity',
      'Being realized in biological neurons OR lacking a Cartesian pineal gland',
    ],
    correctIndex: 0,
    correctExplanation:
      'Yablo formalizes four conditions capturing causal proportionality (*contingent, adequate, required, enough*): causes shouldn’t omit what the effect demands ("colored" is too broad) nor include superfluous micro-specificity ("exact neural firing pattern P_319" is too narrow when any pain-realizer suffices).',
    teachingTakeaway:
      'Proportionality steers between *Too Broad* ("merely colored" fails adequacy) and *Too Specific* ("exact scarlet / exact microstate" fails necessity/requiredness)!',
    distractorAnalysis: {
      1: {
        trapName: 'Externalism Intrusion',
        whyTempting: 'Supervenience is part of Yablo’s backdrop.',
        refutation: 'Yablo assumes supervenience cleanly; his proportionality errors concern *determinable/determinate specificity*, not Twin Earth.',
      },
      2: {
        trapName: 'Semantics Swap',
        whyTempting: 'Intentionality and opacity appear in mind.',
        refutation: 'Proportionality is a strictly *causal-metaphysical* criterion applying equally to red triangles and mental beliefs.',
      },
      3: {
        trapName: 'Cartesian Injection',
        whyTempting: 'Mentions neural realization.',
        refutation: 'Yablo is a non-reductive physicalist rejecting Cartesian pineal interactions.',
      },
    },
  },
  {
    id: 'mind-q236',
    number: 236,
    tier: 'Advanced',
    subfield: SF.BEHAVIORISM_IDENTITY,
    topic: 'Smart’s Reply to "Nobody Knows Brain Science Yet" (Objection 1)',
    sourceAnchor: 'J.J.C. Smart, "Sensations and Brain Processes" (1959), Objection 1',
    stem: 'How did J.J.C. Smart dismantle "Objection 1" against Type Identity Theory: *"Any illiterate peasant or ancient Greek can talk accurately about pain without knowing the slightest thing about neurons or brain processes"*?',
    options: [
      'By separating *ignorance of empirical identity* from *non-identity*: someone can talk fluently about "lightning" or "the Morning Star" without knowing anything about electrical discharge or the planet Venus—yet lightning IS electrical discharge',
      'By claiming ancient Greeks secretly possessed intuitive knowledge of mammalian C-fibers',
      'By admitting "pain" and "C-fiber firing" are dictionary synonyms taught to children',
      'By conceding Type Identity holds only for neuroscientists who pass neurology exams',
    ],
    correctIndex: 0,
    correctExplanation:
      'This objection confuses *conceptual/epistemic access* ("what speakers know a priori") with *ontological identity* ("what the phenomenon actually is in nature"). Empirically discovered identities hold regardless of whether ordinary speakers know the underlying science.',
    teachingTakeaway:
      'You didn’t need chemistry to drink H2O or physics to fear lightning—and you don’t need neuroanatomy to feel C-fiber pain!',
    distractorAnalysis: {
      1: {
        trapName: 'Anachronism Error',
        whyTempting: 'None.',
        refutation: 'Smart freely grants ancient Greeks knew nothing about C-fibers or neurochemistry.',
      },
      2: {
        trapName: 'Synonymy Reversal',
        whyTempting: 'Synonyms require conceptual equivalence.',
        refutation: 'Smart explicitly denies synonymy—meaning *isn’t* identical even when the *thing referred to* is!',
      },
      3: {
        trapName: 'Epistemic-Identity Trap',
        whyTempting: 'Knowledge varies by person.',
        refutation: 'Ontological identities don’t suddenly become true only after earning a neurology degree.',
      },
    },
  },

  // EXPERT (Q237–Q250)
  {
    id: 'mind-q237',
    number: 237,
    tier: 'Expert',
    subfield: SF.DUALISM,
    topic: 'Leibniz’s Mill vs. Materialism & Monadology',
    sourceAnchor: 'G.W. Leibniz, Monadology (1714), §§17–21',
    stem: 'In evaluating Leibniz’s "Mill" argument (§17), why does contemporary philosophy of mind emphasize BOTH its anti-mechanistic insight AND the subtle limit noted by materialist critics?',
    options: [
      'Leibniz rightly anticipates the explanatory gap (mechanical pushes among macro-parts don’t transparently entail subjective perception), yet critics warn inferring *ontological immateriality* from *macroscopic failure to visualize* commits a composition fallacy (just as enlarging water to look at H2O molecules wouldn’t look "wet")',
      'Leibniz’s Mill actually proves water molecules lack chemical properties unless perceived by conscious windmills',
      'Materialist critics concede mechanical pushes prove Cartesian pineal interaction is physically intelligible',
      'Leibniz retracted §17 after adopting Huxley’s epiphenomenalism',
    ],
    correctIndex: 0,
    correctExplanation:
      'Leibniz brilliantly spotted why spatial mechanical pushes leave perception mysterious; yet contemporary physicalists (e.g., Paul Churchland, Searle) press the "water/wetness" composition critique: failing to *see* macro-properties (like liquidity or consciousness) while walking among magnified components doesn’t by itself refute physical realization.',
    teachingTakeaway:
      'Leibniz’s Mill captures the Explanatory Gap (1714)—yet physicalists answer: "Walking among magnified H2O molecules wouldn’t show *liquidity* either!" (Leaving Kripke/Chalmers to sharpen why *consciousness* differs from liquidity.)',
    distractorAnalysis: {
      1: {
        trapName: 'Water-Idealism Absurdity',
        whyTempting: 'Water/liquidity is the standard physicalist analogy.',
        refutation: 'Neither Leibniz nor physicalists claim water chemistry requires conscious windmills.',
      },
      2: {
        trapName: 'Cartesian Reversal',
        whyTempting: 'Both Leibniz and Descartes are rationalist dualists.',
        refutation: 'Materialist critics reject Cartesian pineal interaction just as firmly as Leibniz did!',
      },
      3: {
        trapName: 'Chronological Error',
        whyTempting: 'Both reject mind-to-body mechanical pushes.',
        refutation: 'Huxley wrote 160 years after Leibniz died.',
      },
    },
  },
  {
    id: 'mind-q238',
    number: 238,
    tier: 'Expert',
    subfield: SF.BEHAVIORISM_IDENTITY,
    topic: 'Kripke vs. Davidson: Token Identity Under Modal Scrutiny',
    sourceAnchor: 'Saul Kripke (1980), Lecture III; Donald Davidson (1970)',
    stem: 'Why does Saul Kripke’s modal argument pose an unresolved tension for Donald Davidson’s "token physicalism" (`every token mental event m = a token physical event p`)?',
    options: [
      'If token `m` (this sharp pain) is strictly identical to token `p` (this C-fiber discharge), rigid identity forces `m = p` in every possible world—yet Kripke argues we can conceive `p` occurring without felt pain, OR `m` occurring without `p`, threatening token identity unless Davidson explains away apparent modal separability',
      'Because Davidson explicitly agrees with Kripke that mental events are immaterial Cartesian substances',
      'Because token physicalism requires strict deterministic psychophysical bridge laws linking types',
      'Because Davidson denies concrete physical events possess causal efficacy',
    ],
    correctIndex: 0,
    correctExplanation:
      'Many textbooks say "Kripke only refuted Type Identity, sparing Token Identity." In fact, Kripke’s final pages of Lecture III explicitly extend his rigid-designation proof to *particular token events* (`this pain = this neural token`), pressing Davidsonian token monists equally hard!',
    teachingTakeaway:
      'Don’t assume token identity skips past Kripke! Rigid particular identity (`this pain = this brain event`) STILL forces necessity (`□(m = p)`), inviting Kripke’s modal test.',
    distractorAnalysis: {
      1: {
        trapName: 'Dualist Misattribution',
        whyTempting: 'Kripke draws anti-materialist consequences.',
        refutation: 'Davidson staunchly maintains token physicalist monism, rejecting Cartesian substances.',
      },
      2: {
        trapName: 'Anomalism Contradiction',
        whyTempting: 'Types vs. tokens get muddled.',
        refutation: 'Davidson explicitly *denies* strict psychophysical type laws.',
      },
      3: {
        trapName: 'Causal Denial Error',
        whyTempting: 'Mental properties are questioned.',
        refutation: 'Davidson treats physical events as the fundamental causal relata under strict physical laws.',
      },
    },
  },
  {
    id: 'mind-q239',
    number: 239,
    tier: 'Expert',
    subfield: SF.FUNCTIONALISM,
    topic: 'Chalmers’s "Dancing Qualia" Reply to Block’s China Brain',
    sourceAnchor: 'David Chalmers, "Absent Qualia, Fading Qualia, Dancing Qualia" (1995/96)',
    stem: 'How does David Chalmers’s "Fading & Dancing Qualia" argument push back against Ned Block’s Absent Qualia worry about non-biological (silicon or China Brain) functional duplicates?',
    options: [
      'If replacing neurons one-by-one with functionally identical silicon chips made qualia slowly *fade* or *dance* while functional speech, attention, and memory stayed completely blind ("Everything looks vivid red as usual!"), consciousness would become bizarrely detached from rational notice—supporting Organizational Invariance',
      'By proving biological neurons cannot experience qualia without silicon implants',
      'By adopting Frankish’s Illusionism and denying qualia exist in biological humans too',
      'By conceding Putnam’s triviality theorem lets rocks experience vivid red qualia',
    ],
    correctIndex: 0,
    correctExplanation:
      'Chalmers grants property dualism *about* consciousness while defending *functional organizational invariance* (same fine-grained functional organization -> same qualia): if replacing half a visual cortex with a silicon prosthetic made qualia flicker between red and blue with zero change in introspective judgment ("looks stable red!"), mind and phenomenology would split absurdly.',
    teachingTakeaway:
      'Chalmers’s squeeze on Bio-Chauvinism (and Absent Qualia): gradually swap neurons for silicon chips—if qualia *fade or dance* while you sincerely swear nothing changed, introspection becomes bizarrely blind!',
    distractorAnalysis: {
      1: {
        trapName: 'Absurd Reversal',
        whyTempting: 'Talks about replacing neurons.',
        refutation: 'Chalmers obviously grants biological neurons have full qualia; he extends invariance to silicon.',
      },
      2: {
        trapName: 'Illusionism Misread',
        whyTempting: 'Dennett uses similar continuity intuitions.',
        refutation: 'Chalmers is the foremost *qualia realist*, using dancing qualia to defend *phenomenal* invariance, not illusionism.',
      },
      3: {
        trapName: 'Triviality Confusion',
        whyTempting: 'Chalmers answered Putnam’s triviality in 1996.',
        refutation: 'Chalmers restricts invariance to *fine-grained combinatorial causal structure*, explicitly excluding rocks.',
      },
    },
  },
  {
    id: 'mind-q240',
    number: 240,
    tier: 'Expert',
    subfield: SF.FUNCTIONALISM,
    topic: 'Extended Mind: Intrinsic Content vs. Derived Notebook Marks',
    sourceAnchor: 'Fred Adams & Kenneth Aizawa (2001, 2008); Andy Clark (2005)',
    stem: 'Why do Fred Adams and Kenneth Aizawa insist that "non-derived (intrinsic) content" forms part of the "Mark of the Cognitive" against Otto’s notebook, and how does Andy Clark reply?',
    options: [
      'Adams & Aizawa argue neural processes carry non-derived content whereas pencil marks carry only conventional *derived* content; Clark replies that *individual neural firing spikes* aren’t intrinsically English either, AND that *dispositional beliefs* stored safely in biological long-term memory may require no active ongoing intrinsic qualia either',
      'Adams & Aizawa argue Otto’s ink marks possess divine Cartesian intentionality absent from neurons',
      'Clark concedes extended cognition requires notebooks to emit biological neurotransmitters',
      'Adams & Aizawa endorse Rylean behaviorism, denying internal representations exist anywhere',
    ],
    correctIndex: 0,
    correctExplanation:
      'Adams & Aizawa borrow Searle’s intrinsic/derived divide to firewall skull-bound cognition ("Otto’s ink = purely conventional derived symbols"). Clark counters both that internal cognitive vehicles can manipulate *syntactic/derived* codes (e.g., mental arithmetic using visual Arabic numerals!) and that a total coupled system can house non-derived belief.',
    teachingTakeaway:
      'Adams/Aizawa: "Only *intrinsic* representations inside brains count as cognitive!" -> Clark: "What if I solve math using mental images of derived Arabic digits?!"',
    distractorAnalysis: {
      1: {
        trapName: 'Searlean Inversion',
        whyTempting: 'Intrinsic/derived sounds Searlean.',
        refutation: 'Adams & Aizawa deny ink has intrinsic content—they restrict intrinsic content to *brains* and are naturalists, not Cartesians.',
      },
      2: {
        trapName: 'Bio-Surrender Myth',
        whyTempting: 'Brains use neurotransmitters.',
        refutation: 'Clark staunchly defends substrate-neutral functional Parity against requiring neurotransmitters.',
      },
      3: {
        trapName: 'Behaviorist Attribution Error',
        whyTempting: 'Both fight Extended Mind.',
        refutation: 'Adams & Aizawa are classic *Fodorian internal cognitivists*, the opposite of Rylean behaviorists.',
      },
    },
  },
  {
    id: 'mind-q241',
    number: 241,
    tier: 'Expert',
    subfield: SF.MENTAL_CAUSATION,
    topic: 'Kim’s "Supervenient Causation" & Functional Reduction Scope',
    sourceAnchor: 'Jaegwon Kim, Physicalism, or Something Near Enough (2005), Ch. 2 & 6',
    stem: 'In *Physicalism, or Something Near Enough* (2005), what two starkly different fates does Jaegwon Kim assign to *intentional/cognitive states* versus *phenomenal qualia*?',
    options: [
      'Intentional/cognitive states can be *functionally reduced* to physical neural realizers (saving physicalism & mental causation for beliefs/desires), whereas *phenomenal qualia* resist functional definition and remain an irreducible non-physical epiphenomenal remainder ("Physicalism, or Something Near Enough")',
      'Phenomenal qualia reduce cleanly to neural C-fibers, whereas beliefs remain immaterial Cartesian substances',
      'Both beliefs and qualia are completely eliminated into folk-psychology fictions like phlogiston',
      'Both beliefs and qualia exert independent downward non-physical forces breaking energy conservation',
    ],
    correctIndex: 0,
    correctExplanation:
      'Kim’s 2005 title ("Physicalism, or Something Near Enough") signals an extraordinary concession: functionalizing cognitive/intentional states succeeds, rescuing belief-desire causation via physical reduction—yet intrinsic qualia defy functionalization, leaving physicalism "near enough" rather than 100% complete!',
    teachingTakeaway:
      'Kim’s 2005 bottom line: *Functionalize* beliefs/desires -> reduced & causally saved! *Qualia* -> non-functionalizable, left outside pure physicalism!',
    distractorAnalysis: {
      1: {
        trapName: 'Dual-Fate Reversal',
        whyTempting: 'Early Place/Smart targeted sensations directly.',
        refutation: 'Kim reverses 1950s optimism: *intentionality* reduces via functional roles, whereas *qualia* resist reduction!',
      },
      2: {
        trapName: 'Churchland Collapse',
        whyTempting: 'Reduction often looks eliminative.',
        refutation: 'Kim defends *conservative functional reduction* of beliefs and *realism* about irreducible qualia—rejecting eliminativism.',
      },
      3: {
        trapName: 'Closure Rejection Error',
        whyTempting: 'Qualia resist reduction.',
        refutation: 'Kim’s bedrock commitment to physical causal closure prevents granting qualia downward causal power—pushing qualia toward epiphenomenalism.',
      },
    },
  },
  {
    id: 'mind-q242',
    number: 242,
    tier: 'Expert',
    subfield: SF.MENTAL_CAUSATION,
    topic: 'Davidson vs. Kim on "Quausation" (Causal Relevance)',
    sourceAnchor: 'Ernest Sosa (1984); Brian McLaughlin (1989); Donald Davidson (1993 "Thinking Causes")',
    stem: 'When Donald Davidson finally replied directly in "Thinking Causes" (1993) to Kim’s charge that Anomalous Monism makes mental properties causally irrelevant, what was Davidson’s core move?',
    options: [
      'He insisted causation holds strictly between *concrete extensional events* (not properties "doing causal pushing"), AND argued supervenience ensures changing a mental property would still alter physical structure—though critics reply causal explanation still demands property relevance ("in virtue of what?")',
      'He conceded mental events have zero causal efficacy on physical arm motions',
      'He withdrew Anomalism and formulated strict mathematical psychophysical bridge laws',
      'He adopted Shoemaker’s Subset View of Conditional Causal Powers',
    ],
    correctIndex: 0,
    correctExplanation:
      'In "Thinking Causes," Davidson held his nominalist/extensionalist line: events—not properties—are causes, and since mental properties supervene on physical ones, you cannot flip an event’s mental character without altering its physical character. Yet Kim, Sosa, and McLaughlin countered that *in virtue of which* properties the causal law obtains still matters!',
    teachingTakeaway:
      'Davidson (1993): "Events—not abstract properties—cause things, and supervenience prevents free-floating mental swaps!" -> Kim: "Still, only *physical* properties connect to the causal law!"',
    distractorAnalysis: {
      1: {
        trapName: 'Epiphenomenalist Surrender Myth',
        whyTempting: 'Critics accuse Davidson of epiphenomenalism.',
        refutation: 'Davidson emphatically *rejected* epiphenomenalism throughout his career.',
      },
      2: {
        trapName: 'Anomalism Recantation Myth',
        whyTempting: 'Bridge laws would silence Kim.',
        refutation: 'Davidson never surrendered the Anomalism of the Mental.',
      },
      3: {
        trapName: 'Shoemaker Attribution Error',
        whyTempting: 'Shoemaker offers a clean anti-Kim reply.',
        refutation: 'Shoemaker’s causal-powers ontology is sharply opposed to Davidson’s extensional event nominalism.',
      },
    },
  },
  {
    id: 'mind-q243',
    number: 243,
    tier: 'Expert',
    subfield: SF.INTENTIONALITY,
    topic: 'Millikan vs. Cummins: Teleosemantics & Isomorphism',
    sourceAnchor: 'Ruth Millikan (1984/89); Robert Cummins, Representations, Targets, and Attitudes (1996)',
    stem: 'In naturalizing representation, how does Robert Cummins’s "Structural Isomorphism / Picture" theory differ from both Fodor’s nomic covariance and Millikan’s teleosemantics?',
    options: [
      'Cummins decouples *representation* (structural isomorphism/homomorphism between internal states and a relational domain, like a road map) from *application/truth* (which target domain the system actually applies the map to on a given occasion—allowing false application without needing evolutionary history or asymmetric dependence)',
      'Cummins equates mental representation strictly with evolutionary Darwinian selection of frog reflexes',
      'Cummins argues every mental representation is a non-physical Cartesian picture inside the soul',
      'Cummins adopts Searle’s Chinese Room conclusion denying physical systems can represent anything',
    ],
    correctIndex: 0,
    correctExplanation:
      'Cummins compares mental representation to an internal *map* or *coordinate matrix*: the map intrinsically represents a spatial layout via *structural isomorphism* regardless of use, and error happens simply when an agent *targets* the wrong city/domain with an otherwise accurate map!',
    teachingTakeaway:
      'Cummins’s Map/Target split: `Content = Structural Isomorphism (the map itself)`; `Error = Applying the map to the wrong real-world Target`!',
    distractorAnalysis: {
      1: {
        trapName: 'Millikan Collapse',
        whyTempting: 'Both discuss naturalizing error.',
        refutation: 'Cummins explicitly critiques teleosemantics ("Teleology is the wrong horse!").',
      },
      2: {
        trapName: 'Cartesian Picture Error',
        whyTempting: '"Picture" sounds Cartesian.',
        refutation: 'Cummins models isomorphism rigorously in computational/cognitive robotics and neuroscience.',
      },
      3: {
        trapName: 'Anti-Representation Swap',
        whyTempting: 'Both mention representations.',
        refutation: 'Cummins is a staunch computational representationalist.',
      },
    },
  },
  {
    id: 'mind-q244',
    number: 244,
    tier: 'Expert',
    subfield: SF.INTENTIONALITY,
    topic: 'Pitt vs. Tye: Cognitive Phenomenology Epistemic Argument',
    sourceAnchor: 'David Pitt, "The Phenomenology of Cognition" (2004); Michael Tye (2009)',
    stem: 'What epistemic argument does David Pitt advance in "The Phenomenology of Cognition" (2004) to prove conscious thoughts possess proprietary *cognitive* phenomenology beyond mere visual/auditory imagery?',
    options: [
      'We immediately, non-inferentially know *which* conscious thought we are entertaining (distinguishing *"Banks hold money"* from *"Rivers have banks"* even if the exact same acoustic word-image plays in inner speech)—requiring each distinct thought to possess a distinct conscious cognitive phenomenology',
      'Human thought consists strictly of silent inner English sound-waves plus retinal images',
      'Unconscious subpersonal Fodorian Mentalese tokens directly cause verbal self-knowledge without awareness',
      'Semantic externalism proves speakers can never identify ambiguous sentences internally',
    ],
    correctIndex: 0,
    correctExplanation:
      'Pitt notes sensory imagery (hearing the inner voice say "Visiting relatives can be boring") is radically ambiguous across meanings, yet you immediately know *which* meaning you thought! Without proprietary *cognitive phenomenology* differentiating meanings consciously, immediate non-inferential knowledge of *what* you think would vanish.',
    teachingTakeaway:
      'Same inner spoken sound ("Visiting relatives can be boring"), two completely different immediately known thoughts -> inner acoustic imagery alone isn’t enough (Pitt 2004)!',
    distractorAnalysis: {
      1: {
        trapName: 'Imagism Trap',
        whyTempting: 'Anti-cognitive-phenomenology empiricists (Prinz, Tye) say inner speech/imagery suffices.',
        refutation: 'Pitt constructs his argument *explicitly against* sensory-imagism!',
      },
      2: {
        trapName: 'Unconscious-Access Error',
        whyTempting: 'Fodorian Mentalese separates meanings syntactically.',
        refutation: 'Pitt argues *unconscious* brain syntax wouldn’t yield immediate *conscious* self-knowledge of thought-type without phenomenology.',
      },
      3: {
        trapName: 'Externalist Denial Error',
        whyTempting: 'Externalists debate discrimination.',
        refutation: 'Pitt defends robust first-person epistemic discrimination among *currently entertained thoughts*.',
      },
    },
  },
  {
    id: 'mind-q245',
    number: 245,
    tier: 'Expert',
    subfield: SF.EXTERNALISM,
    topic: 'Kripke’s Puzzle About Belief ("Pierre" in London/Londres)',
    sourceAnchor: 'Saul A. Kripke, "A Puzzle About Belief" (1979)',
    stem: 'How does Saul Kripke’s "Pierre" puzzle (*Londres* vs. *London*) deepen Frege’s opacity puzzles for philosophy of mind and attitude attribution?',
    options: [
      'Bilingual Pierre sincerely assents in French to *"Londres est jolie"* after viewing pretty postcards and later in English to *"London is not pretty"* while living in a grim London slum—exposing a crisis *even without substituting different names*, strictly under standard disquotation and translation principles',
      'Pierre proves bilingual humans possess two independent Cartesian souls',
      'Pierre shows semantic externalism makes translating French into English logically impossible',
      'Pierre refutes Twin Earth because London water and Paris water share H2O',
    ],
    correctIndex: 0,
    correctExplanation:
      'Unlike classic Frege cases (`Cicero` vs. `Tully`) or Quinean opacity, Pierre holds *no logical irrationality*, uses standard translation (`Londres` = `London`), and yet simple disquotation makes us attribute both `believes(London is pretty)` and `believes(London is not pretty)`—showing belief-attribution rules clash internally.',
    teachingTakeaway:
      'Frege needed two different names (`Hesperus`/`Phosphorus`); Kripke’s *Pierre* (`Londres`/`London`) and *Peter* (`Paderewski`) trigger contradiction even across *one* translated/homophonic name!',
    distractorAnalysis: {
      1: {
        trapName: 'Cartesian Injection',
        whyTempting: 'Splits Pierre’s beliefs cleanly.',
        refutation: 'Kripke’s puzzle is a semantic/logical puzzle about *belief-ascription practices*, not Cartesian substance splits.',
      },
      2: {
        trapName: 'Quinean Indeterminacy Confuse',
        whyTempting: 'Both involve French-English translation.',
        refutation: 'Kripke specifically highlights `Londres/London` as a *rock-solid unambiguous translation*, generating the paradox *because* translation succeeds!',
      },
      3: {
        trapName: 'Twin-Earth Mix-Up',
        whyTempting: 'Both Kripke and Putnam transform reference.',
        refutation: 'Pierre’s puzzle stays on Earth with one city (London), independent of H2O/XYZ chemistry.',
      },
    },
  },
  {
    id: 'mind-q246',
    number: 246,
    tier: 'Expert',
    subfield: SF.EXTERNALISM,
    topic: 'Burge: "Anti-Individualism and Self-Knowledge" vs. Comparative Knowledge',
    sourceAnchor: 'Tyler Burge, "Our Entitlement to Self-Knowledge" (1996) & "Memory and Self-Knowledge" (1998)',
    stem: 'How does Tyler Burge address whether Slow Switching disrupts **preserving knowledge over time in memory** ("I believed ten years ago on Earth that water is wet")?',
    options: [
      'Burge distinguishes *synchronic cogito self-knowledge* ("I am thinking p right now") from *diachronic memory*—arguing preservative memory normally transmits the *originally anchored* concept unless hijacked by long-term switchers, while admitting slow switchers *can* suffer subtle non-culpable equivocation over decades without threatening present self-authority',
      'Burge insists slow switchers retain infallible memory of Earth chemistry even after 30 years on Twin Earth',
      'Burge concedes slow switching proves externalists lack *all* self-knowledge even in the present tense',
      'Burge claims memory transfers concepts strictly through biological DNA rather than social continuity',
    ],
    correctIndex: 0,
    correctExplanation:
      'In "Memory and Self-Knowledge" (1998), Burge carefully separates *present* self-verifying authority (wholly immune to slow switching) from *diachronic memory preservation* (which relies on preservative memory carrying the original concept unless replaced by extensive Twin-Earth retraining).',
    teachingTakeaway:
      'Slow Switching doesn’t touch *present* self-knowledge (`I now think p`), and Burge concedes rare cross-decade memory equivocation without threatening everyday authority!',
    distractorAnalysis: {
      1: {
        trapName: 'Infallibilist Trap',
        whyTempting: 'Burge defends self-knowledge strongly.',
        refutation: 'Burge explicitly rejects Cartesian infallibility across memory and conceptual shifts.',
      },
      2: {
        trapName: 'Skeptical Surrender Myth',
        whyTempting: 'Boghossian argued slow switching defeats all privileged access.',
        refutation: 'Burge fiercely *resists* Boghossian’s skeptical conclusion about present self-knowledge.',
      },
      3: {
        trapName: 'Biological DNA Error',
        whyTempting: 'Animalism uses biology.',
        refutation: 'Preservative memory is a cognitive-epistemic capacity, not DNA transmission.',
      },
    },
  },
  {
    id: 'mind-q247',
    number: 247,
    tier: 'Expert',
    subfield: SF.PERSONAL_IDENTITY,
    topic: 'Schechtman’s Narrative Self-Constitution vs. Parfit',
    sourceAnchor: 'Marya Schechtman, The Constitution of Selves (1996)',
    stem: 'How does Marya Schechtman’s "Characterization Question" challenge Derek Parfit and classic Neo-Lockean *Reidentification* theories of personal identity?',
    options: [
      'Traditional theorists conflate *reidentification* (numerical continuity across time: "is X = Y?") with *characterization* (which traits, values, and actions belong authentically to someone’s unified autobiographical *narrative* self—explaining agency, survival-concern, and responsibility without reducing survival to detached memory links)',
      'Schechtman defends Eric Olson’s pure biological Animalism devoid of psychological narrative',
      'Schechtman claims only unconscious infants possess fully articulated autobiographical narratives',
      'Schechtman endorses Reid’s claim that direct childhood memory solves numerical transitivity',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *The Constitution of Selves*, Schechtman traces how Locke’s forensic concern (moral accountability, self-interested care, compensation) tracks *narrative characterization* (how experiences weave meaningfully into a self-understood life story), rather than abstract reidentification criteria puzzled by fission.',
    teachingTakeaway:
      'Schechtman splits Locke’s confusion: *Reidentification* (`Is X = Y?`) vs. *Characterization* (`What makes experiences/actions authentically MINE in a narrative self?`).',
    distractorAnalysis: {
      1: {
        trapName: 'Animalist Swap',
        whyTempting: 'Both critique Neo-Lockean puzzle cases.',
        refutation: 'Animalism relies on pure *biological organism*, whereas Schechtman anchors personhood in *psychological/social narrative*.',
      },
      2: {
        trapName: 'Developmental Inversion',
        whyTempting: 'Infants raise edge cases.',
        refutation: 'Narrative self-constitution is a *developmental social-linguistic achievement*, raising familiar puzzles about pre-narrative infants.',
      },
      3: {
        trapName: 'Reid Misattribution',
        whyTempting: 'Reid critiqued Locke too.',
        refutation: 'Reid *attacked* Locke’s direct memory criterion via the Brave Officer rather than defending it.',
      },
    },
  },
  {
    id: 'mind-q248',
    number: 248,
    tier: 'Expert',
    subfield: SF.PERSONAL_IDENTITY,
    topic: 'Frankfurt vs. Strawson’s "Basic Argument" Against Ultimate Responsibility',
    sourceAnchor: 'Galen Strawson, "The Impossibility of Moral Responsibility" (1994); Harry Frankfurt (1971)',
    stem: 'What radical challenge does Galen Strawson’s "Basic Argument" press against *both* libertarian free will and Frankfurtian hierarchical compatibilism regarding "ultimate moral responsibility"?',
    options: [
      'You do what you do because of the way you are (`second-order volitions` included); to be *ultimately* responsible for your choices, you must have intentionally created the way you are—which requires already having an earlier self-creating nature, triggering an impossible infinite regress (*causa sui*)',
      'Second-order volitions are impossible because human brains lack second-order neurons',
      'Moral responsibility requires branching into two survivors via Parfit’s brain fission',
      'Black’s unactivated brain chip proves libertarianism holds in deterministic physics',
    ],
    correctIndex: 0,
    correctExplanation:
      'Strawson’s Basic Argument attacks ultimate *desert-based* moral responsibility (heaven/hell): even if your action aligns with Frankfurtian second-order volitions, *why* do you hold those second-order volitions? Ultimately from genetics and upbringing you never chose—unless you somehow bootstrapped yourself *causa sui*!',
    teachingTakeaway:
      'Strawson’s Basic Argument: `You act from how you are` -> to be *ultimately* responsible, you’d have to *create* how you are -> impossible *causa sui* regress!',
    distractorAnalysis: {
      1: {
        trapName: 'Neuroanatomical Fabrication',
        whyTempting: 'Higher-order states sound complex.',
        refutation: 'Strawson grants humans form second-order desires—his claim is you didn’t ultimately choose *which* second-order preferences you ended up with!',
      },
      2: {
        trapName: 'Parfitian Crossover Error',
        whyTempting: 'Both challenge everyday ego-desert.',
        refutation: 'Strawson’s 1994 Basic Argument focuses on *causa sui* regress, unrelated to Parfitian fission.',
      },
      3: {
        trapName: 'Frankfurt Inversion',
        whyTempting: 'Both engage Frankfurt cases.',
        refutation: 'Black’s chip supports *compatibilism*, not libertarian physics.',
      },
    },
  },
  {
    id: 'mind-q249',
    number: 249,
    tier: 'Expert',
    subfield: SF.BEHAVIORISM_IDENTITY,
    topic: 'Wittgenstein vs. Kripkenstein on Rule-Following & Meaning',
    sourceAnchor: 'Saul Kripke, Wittgenstein on Rules and Private Language (1982); Wittgenstein PI §§185–243',
    stem: 'How does Saul Kripke’s "plus vs. quus" skeptical paradox ("Kripkenstein") generalize the Private Language Argument across ALL mental intentionality and rule-following?',
    options: [
      'No past finite history of thoughts, mental images, or brain states uniquely determines whether your past word `"+"` meant *addition* (`x+y`) rather than bizarre *quaddition* (`x+y` for `x,y < 57`, else `5`)—pushing Kripke’s Wittgenstein toward a *skeptical community-assertibility solution* rather than intrinsic mental meaning-facts',
      'Because numbers above 57 cannot physically exist inside human neurons',
      'Because Fodor’s Mentalese symbols resolve quaddition via Putnam’s Twin Earth H2O',
      'Because Descartes’s clear and distinct mathematical ideas immunize `"+"` from rule-following puzzles',
    ],
    correctIndex: 0,
    correctExplanation:
      'Kripke argues *no intrinsic fact inside a solitary mind* (neither behavioral dispositions, which are finite/error-prone, nor conscious qualia, nor Mentalese symbols, which still require rules for interpretation!) fixes that I meant *plus* over *quus*—leaving meaning grounded only in community assertibility agreements.',
    teachingTakeaway:
      'Plus vs. Quus: What finite past fact inside your brain proves you meant *plus* (`68+57=125`) instead of *quus* (`68+57=5`)? Kripkenstein says: no private fact—only shared community criteria!',
    distractorAnalysis: {
      1: {
        trapName: 'Finitist Literalism',
        whyTempting: 'Mentions finite experience below 57.',
        refutation: 'The number 57 is an arbitrary threshold illustrating *finite past cases vs. infinite rule extension*—not an anatomical limit on brains!',
      },
      2: {
        trapName: 'Fodorian Escape Trap',
        whyTempting: 'Fodor tried to fight Kripkenstein with asymmetric dependence.',
        refutation: 'Kripke explicitly argues Mentalese symbols just push the question back ("why does that symbol mean plus rather than quus?").',
      },
      3: {
        trapName: 'Cartesian Dogmatism Error',
        whyTempting: 'Mathematics feels indubitable.',
        refutation: 'Kripkenstein’s puzzle specifically challenges *semantic determinacy* even for basic arithmetic.',
      },
    },
  },
  {
    id: 'mind-q250',
    number: 250,
    tier: 'Expert',
    subfield: SF.INTENTIONALITY,
    topic: 'Grand Synthesis: Mind–Body, Exclusion, Content & Personhood',
    sourceAnchor: 'Descartes (1641); Kim (1998/2005); Fodor (1987); Burge (1979); Parfit (1984)',
    stem: 'Which overarching triadic tension unifies the metaphysics of mental causation, naturalized intentionality, and externalist self-knowledge across contemporary Philosophy of Mind?',
    options: [
      'Reconciling (1) *intrinsic first-person authority & normative rationality/phenomenality* with (2) *external environmental/historical constitution of content* and (3) *microphysical causal closure without causal drainage or epiphenomenalism*',
      'Proving Cartesian disembodied substances operate inside biological pineal glands via Rylean dispositions',
      'Showing Putnam’s Twin Earth proves physicalism reduces effortlessly to logical behaviorism',
      'Demonstrating Parfit’s fission confirms Eric Olson’s Animalism and McKinsey’s armchair chemistry proof',
    ],
    correctIndex: 0,
    correctExplanation:
      'Contemporary philosophy of mind balances three pulling forces: upward/downward *causal exclusion* (Kim vs. Shoemaker/Yablo/Block), *externalist/historical content vs. armchair self-knowledge* (Putnam/Burge/McKinsey), and *intentional normativity/phenomenal consciousness* (Fodor/Millikan/PIP).',
    teachingTakeaway:
      'Philosophy of Mind’s master knot ties together three threads: (1) Causal Power under Physics, (2) World-Involving Content & Error, and (3) First-Person Subjectivity & Agency.',
    distractorAnalysis: {
      1: {
        trapName: 'Impossible Mashup',
        whyTempting: 'Combines famous terms.',
        refutation: 'Cartesian pineal dualism and Rylean behaviorism are flatly contradictory opposites.',
      },
      2: {
        trapName: 'Category Scramble',
        whyTempting: 'Uses Putnam and physicalism.',
        refutation: 'Putnam refuted *both* type identity and logical behaviorism rather than reducing physicalism to behaviorism.',
      },
      3: {
        trapName: 'Position Contradiction',
        whyTempting: 'Combines identity and externalism names.',
        refutation: 'Parfit’s fission opposes Animalism, and McKinsey’s puzzle argues *against* armchair chemistry proofs.',
      },
    },
  },
];
