import type {
  CoreConcept,
  LexiconEntry,
  SubfieldOverview,
} from '../../../types/philosophy';

export const subfields: SubfieldOverview[] = [
  {
    id: 'rec-sf-epist',
    name: 'Post-Positivist Epistemology & Knowledge First',
    summary:
      'Traces the mid- and late-twentieth-century dissolution of logical empiricist foundationalism through Quine’s holism and naturalism, Sellars’s space of reasons, Davidson’s coherentism, Rorty’s anti-representationalism, and Williamson’s knowledge-first reversal.',
    coreTension:
      'Whether epistemic justification is an irreducible normative relation inside a social space of reasons (Sellars, McDowell, Brandom) or an empirical, causal-naturalistic, or primitively factive mental state (Quine, Williamson).',
    whyOftenOverlooked:
      'Introductory surveys treat Quine and Sellars merely as negative critics of positivism, missing how their divergence sparked the ongoing divide between Pittsburgh inferentialism and Oxford knowledge-first realism.',
  },
  {
    id: 'rec-sf-lang',
    name: 'Ordinary Language, Rule-Following & Modal Semantics',
    summary:
      'Maps the twin turns in analytic philosophy of language: Wittgenstein, Austin, Grice, and Strawson anchoring meaning in public use, speech acts, and conversational implicature, alongside Kripke, Donnellan, Putnam, and Burge separating rigid reference and semantic externalism from internal descriptions.',
    coreTension:
      'Whether linguistic meaning and reference are fixed by public use, communicative intentions, and community norms, or by mind-external causal-historical chains and natural-kind essences.',
    whyOftenOverlooked:
      'Modal semantics is often taught purely as formal logic while ordinary language philosophy is dismissed as folk lexicography, obscuring how Kripke’s 1982 Wittgenstein book directly bridges both traditions.',
  },
  {
    id: 'rec-sf-agency',
    name: 'Agency, Personal Identity & Moral Responsibility',
    summary:
      'Covers post-1950 transformations in action theory, moral psychology, and personal persistence: Anscombe’s practical knowledge, Strawson’s reactive attitudes, Frankfurt’s hierarchical volitions and PAP counterexamples, Watson and Fischer on control, Williams and Nagel on moral luck and internal reasons, and Parfit’s Reductionism and Non-Identity.',
    coreTension:
      'Whether accountable personhood and moral reasons require libertarian alternative possibilities, unified identity over time, and impartial detachment, or persist within causal actual sequences, Relation R continuity, and grounded personal projects.',
    whyOftenOverlooked:
      'Students routinely reduce Frankfurt to "free will is doing what you want" and Parfit to "teletransporter puzzles," missing Anscombe’s Aristotelian revival, Strawson’s participant-stance defense, and Parfit’s later convergence thesis in On What Matters.',
  },
  {
    id: 'rec-sf-political',
    name: 'Justice, Deliberative Democracy & Critical Theory',
    summary:
      'Examines the post-1970 renaissance of normative political philosophy and third-generation Frankfurt School theory: Rawls’s justice as fairness and political liberalism, Nozick’s libertarian entitlement, Sen’s capabilities, Scanlon’s contractualism, Habermas’s communicative rationality and co-originality, and Fraser and Honneth on recognition and redistribution.',
    coreTension:
      'Whether legitimate political norms emerge from hypothetical fair agreement behind a veil of ignorance, historical property entitlements, or ongoing democratic deliberation free from economic and bureaucratic colonization.',
    whyOftenOverlooked:
      'Rawls’s later turn from comprehensive justice in A Theory of Justice (1971) to pluralistic public reason in Political Liberalism (1993)—and his 1995 debate with Habermas—is frequently flattened into a single static theory.',
  },
  {
    id: 'rec-sf-power',
    name: 'Genealogy, Deconstruction & Feminist Performativity',
    summary:
      'Explores post-structuralist and feminist critiques of sovereign subjectivity and natural essences: Foucault’s archaeology, disciplinary panopticism, and biopower; Derrida’s différance, trace, and iterability; Butler’s citational performativity and precarious life; Fricker’s epistemic injustice; and Haslanger’s ameliorative social categories.',
    coreTension:
      'How normatively weighty critique, political resistance, and truth-telling remain possible once reason, sex, and the juridical subject are recognized as historically produced within power/knowledge and citational iteration.',
    whyOftenOverlooked:
      'Analytic caricatures reduce Derrida to "anything goes" and Butler to theatrical costume choice, ignoring Derrida’s rigorous reading of Austinian iterability and Butler’s Hegelian-Foucauldian account of compelled materialization.',
  },
  {
    id: 'rec-sf-interpretation',
    name: 'Radical Translation, Interpretation & Anti-Skepticism',
    summary:
      'Synthesizes post-1960 theories of radical semantic reconstruction and anti-skeptical externalism: Quine’s Gavagai indeterminacy and ontological relativity, Davidson’s Principle of Charity, Tarskian radical interpretation, and critique of the third dogma, Putnam’s Brains-in-a-Vat semantic proof, and Wittgenstein’s On Certainty hinge propositions.',
    coreTension:
      'Whether interpretive holism leaves reference inscrutable and translation indeterminate (Quine) or guarantees shared truth and world-contact through charity, triangulation, and causal-semantic externalism (Davidson, Putnam).',
    whyOftenOverlooked:
      'Quine’s indeterminacy of translation and Davidson’s radical interpretation are frequently conflated, overlooking that Davidson retains truth-conditional semantics and argues against conceptual relativism precisely where Quine embraces ontological relativity.',
  },
  {
    id: 'rec-sf-metaphysics',
    name: 'Analytic Metaphysics, Modality & Post-Analytic Synthesis',
    summary:
      'Charts the post-positivist revival of serious metaphysics: Quine’s criterion of ontological commitment, Strawson’s descriptive metaphysics, Lewis’s modal realism and Humean supervenience, Kripke’s de re essentialism and anti-physicalist modal argument, Davidson’s anomalous monism, Kim’s causal exclusion, and Sellars’s stereoscopic vision of manifest and scientific images.',
    coreTension:
      'How irreducible normativity, qualitative experience, and possible-world modality fit into a physicalist or naturalist ontology without collapsing into either Cartesian dualism or eliminative reduction.',
    whyOftenOverlooked:
      'Contemporary metaphysics is often presented as isolated technical puzzles about worlds or minds rather than a sustained dialogue with Quine’s naturalistic austerity and Sellars’s synoptic project.',
  },
];

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Confirmation Holism',
    tradition: 'Quinean Epistemology & Philosophy of Science',
    meaning:
      'The thesis that individual statements do not face the tribunal of sensory experience in isolation, but only collectively as a corporate body ("web of belief"), making any statement revisable in principle.',
    source: 'W.V.O. Quine, "Two Dogmas of Empiricism" (1951), §6',
    contrastTerm: 'Atomistic Verificationism (Reductionism)',
    teachingCue:
      'Draw a spiderweb: tugging one outer observation strand ripples inward, letting us adjust peripheral beliefs or, at higher cost, core logical laws.',
  },
  {
    term: 'Inscrutability of Reference',
    tradition: 'Quinean Semantics / Naturalism',
    meaning:
      'The doctrine that behavioral and stimulus evidence cannot uniquely fix what objects a speaker’s terms refer to (e.g., "rabbit" vs. "undetached rabbit part"), making ontology relative to a background translation manual.',
    source: 'W.V.O. Quine, Word and Object (1960) & "Ontological Relativity" (1968)',
    contrastTerm: 'Causal-Historical Reference Determination (Kripke)',
    teachingCue:
      'Ask students how pointing at a leaping animal distinguishes "rabbit" from "temporal stage of rabbit"—the finger points at both simultaneously.',
  },
  {
    term: 'Logical Space of Reasons',
    tradition: 'Pittsburgh School / Sellarsian Epistemology',
    meaning:
      'The normative domain of justifying and being able to justify what one says, contrasted with merely causal, mechanistic descriptions in the space of natural law.',
    source: 'Wilfrid Sellars, "Empiricism and the Philosophy of Mind" (1956), §36',
    contrastTerm: 'Causal Space of Natural Law (Empirical Triggers)',
    teachingCue:
      'Compare a thermometer registering 30°C (causal response) with a scientist citing thermometer evidence to defend a claim (normative move in the space of reasons).',
  },
  {
    term: 'Manifest vs. Scientific Image',
    tradition: 'Sellarsian Synoptic Philosophy',
    meaning:
      'Two rival overarching frameworks for situating humanity in the world: the manifest image of persons, intentions, and colored solid objects versus the scientific image of imperceptible micro-particles and physical laws.',
    source: 'Wilfrid Sellars, "Philosophy and the Scientific Image of Man" (1962)',
    contrastTerm: 'Naive Eliminativism or Dualistic Isolationism',
    teachingCue:
      'Use Sellars’s stereoscope metaphor: philosophy’s job is fusing two distinct lenses into one unified picture without erasing personhood or physics.',
  },
  {
    term: 'Principle of Charity',
    tradition: 'Davidsonian Interpretation Theory',
    meaning:
      'The methodological constraint requiring an interpreter to optimize agreement and ascribe mostly true, coherent beliefs to a speaker so that their utterances become intelligible at all.',
    source: 'Donald Davidson, "Radical Interpretation" (1973) & "On the Very Idea of a Conceptual Scheme" (1974)',
    contrastTerm: 'Radical Conceptual Relativism (Incommensurable Schemes)',
    teachingCue:
      'Explain that charity is not polite condescension—if someone seems to call snow "black" and trees "elephants," the safer hypothesis is that you mistranslated their words.',
  },
  {
    term: 'Anomalous Monism',
    tradition: 'Davidsonian Philosophy of Mind',
    meaning:
      'The thesis that every concrete mental event is token-identical to a physical event, yet there are no strict deterministic laws linking mental and physical types because rationality governs mental attribution.',
    source: 'Donald Davidson, "Mental Events" (1970)',
    contrastTerm: 'Type-Identity Physicalism (Smart/Place)',
    teachingCue:
      'Distinguish hardware tokens from explanatory rules: every thought is realized in brain events, but interpreting thoughts requires holistic charity rather than strict physics equations.',
  },
  {
    term: 'Knowledge-First Epistemology (E = K)',
    tradition: 'Contemporary Analytic Epistemology',
    meaning:
      'Williamson’s inversion of post-Gettier analysis: knowledge is the most general factive mental state, unanalyzable into belief plus truth plus justification, and one’s total evidence equals everything one knows (E = K).',
    source: 'Timothy Williamson, Knowledge and Its Limits (2000)',
    contrastTerm: 'JTB+ Analysis (Belief-First Internalism)',
    teachingCue:
      'Flip the recipe book: instead of baking knowledge out of belief + truth + anti-luck, treat knowledge as the basic ingredient that explains evidence and rational action.',
  },
  {
    term: 'Illocutionary vs. Perlocutionary Force',
    tradition: 'Ordinary Language / Speech Act Theory',
    meaning:
      'Austin’s distinction between what one does *in* saying something by convention (e.g., promising, warning, marrying—illocution) and the downstream causal effect produced *by* saying it (e.g., frightening or persuading—perlocution).',
    source: 'J.L. Austin, How to Do Things with Words (1962), Lectures VIII–IX',
    contrastTerm: 'Locutionary Meaning (Propositional Content Alone)',
    teachingCue:
      'Saying "I bet you five dollars" *is* making a bet (illocution), whereas making the listener nervous or amused is a downstream effect (perlocution).',
  },
  {
    term: 'Conversational Implicature',
    tradition: 'Gricean Pragmatics',
    meaning:
      'What a speaker communicates beyond literal sentence meaning by exploiting the Cooperative Principle and conversational maxims (Quantity, Quality, Relation, Manner).',
    source: 'H.P. Grice, "Logic and Conversation" (1967/1975)',
    contrastTerm: 'Semantic Entailment (Literal Truth-Conditional Content)',
    teachingCue:
      'Cite Grice’s recommendation letter ("Mr. X has lovely handwriting and regular attendance"): literally true praise that implicates academic mediocrity by flouting Quantity.',
  },
  {
    term: 'Semantic Externalism (Twin Earth)',
    tradition: 'Philosophy of Language & Mind',
    meaning:
      'Putnam’s thesis that "meanings just ain’t in the head": the extension of natural-kind terms like "water" depends on the physical environment and linguistic community rather than purely internal mental states.',
    source: 'Hilary Putnam, "The Meaning of \'Meaning\'" (1975)',
    contrastTerm: 'Semantic Internalism (Fregean Narrow Sense)',
    teachingCue:
      'Imagine identical twins on Earth (H₂O) and Twin Earth (XYZ): identical brain states, different liquids, therefore different referents for "water."',
  },
  {
    term: 'Hinge Proposition',
    tradition: 'Later Wittgenstein / Epistemology',
    meaning:
      'A foundational background certainty (e.g., "Here is a hand," "The Earth has existed for many years") exempt from ordinary doubt because inquiry itself turns on it like a door on fixed hinges.',
    source: 'Ludwig Wittgenstein, On Certainty (1969), §§341–344',
    contrastTerm: 'Cartesian Infallible Self-Evidence',
    teachingCue:
      'Remind students that a door swings only because the hinges stay put; testing every hinge destroys the very practice of questioning.',
  },
  {
    term: 'Reactive Attitudes',
    tradition: 'Strawsonian Moral Psychology',
    meaning:
      'Participant interpersonal attitudes—resentment, gratitude, indignation, forgiveness—embedded in human social life that express moral accountability independently of metaphysical determinism debates.',
    source: 'P.F. Strawson, "Freedom and Resentment" (1962)',
    contrastTerm: 'Objective Attitude (Clinical/Manipulative Stance)',
    teachingCue:
      'Contrast forgiving a friend who apologizes (participant stance) with managing a malfunctioning machine or an incapacitated patient (objective stance).',
  },
  {
    term: 'Descriptive vs. Revisionary Metaphysics',
    tradition: 'Strawsonian Metaphysics',
    meaning:
      'Descriptive metaphysics elucidates the actual, timeless structural core of human conceptual thought (material bodies, persons), whereas revisionary metaphysics aims to replace it with a superior theoretical ontology.',
    source: 'P.F. Strawson, Individuals: An Essay in Descriptive Metaphysics (1959)',
    contrastTerm: 'Eliminative Scientistic Revisionism',
    teachingCue:
      'Aristotle and Kant excavate the blueprint of everyday thought (descriptive); Leibniz and Quine try to redraw the blueprint from scratch (revisionary).',
  },
  {
    term: 'Modal Realism & Counterpart Theory',
    tradition: 'David Lewis / Analytic Metaphysics',
    meaning:
      'Lewis’s thesis that possible worlds are concrete spatiotemporal universes as real as our own ("actual" is merely indexical), and individuals exist only in one world while having qualitative counterparts in others.',
    source: 'David K. Lewis, On the Plurality of Worlds (1986)',
    contrastTerm: 'Modal Actualism / Transworld Numerical Identity (Kripke)',
    teachingCue:
      'For Lewis, "actual" works like "here"—every world’s inhabitants call their own concrete cosmos actual, and Humphrey wins the election via a look-alike counterpart.',
  },
  {
    term: 'Original Position & Veil of Ignorance',
    tradition: 'Rawlsian Political Philosophy',
    meaning:
      'Rawls’s hypothetical impartial choice device in which parties select principles of justice while stripped of knowledge of their class, talents, race, gender, and conception of the good.',
    source: 'John Rawls, A Theory of Justice (1971), §§3–4, 24',
    contrastTerm: 'Utilitarian Impartial Spectator',
    teachingCue:
      'Because you could wake up in the worst-off position once the veil lifts, rational self-interest under uncertainty mimics moral impartiality.',
  },
  {
    term: 'Overlapping Consensus & Public Reason',
    tradition: 'Rawlsian Political Liberalism',
    meaning:
      'The mechanism by which citizens holding conflicting comprehensive religious or philosophical doctrines endorse a shared political conception of justice from within their own moral frameworks, arguing via mutually accessible reasons.',
    source: 'John Rawls, Political Liberalism (1993), Lectures IV & VI',
    contrastTerm: 'Comprehensive Liberalism (Mill / Kantian Autonomy)',
    teachingCue:
      'Think of a bridge supported by different riverbanks: a Thomist, a Kantian, and a secular pragmatist stand on the same constitutional rules for distinct deeper reasons.',
  },
  {
    term: 'Différance',
    transliteration: 'différance',
    tradition: 'Derridean Deconstruction',
    meaning:
      'Derrida’s neologism uniting spatial *differing* and temporal *deferring*: meaning never rests in pure self-presence, but arises continuously from endless differential traces across signs.',
    source: 'Jacques Derrida, "Différance" (1968), in Margins of Philosophy',
    contrastTerm: 'Logocentrism (Metaphysics of Presence)',
    teachingCue:
      'Notice the silent "a" visible only in writing: just like looking up a word in a dictionary sends you endlessly to other words, meaning is forever deferred across signs.',
  },
  {
    term: 'Iterability',
    tradition: 'Derridean Speech Act Critique',
    meaning:
      'The structural repeatability of any mark or utterance across absent senders, contexts, and non-serious citations—the very condition enabling both genuine communication and parasitic misfires.',
    source: 'Jacques Derrida, "Signature Event Context" (1972)',
    contrastTerm: 'Speaker-Centered Presence (Pure Intentionalism)',
    teachingCue:
      'If a signature or wedding vow could never be quoted on stage or forged, it wouldn’t be recognizable as a rule-governed sign in real life either.',
  },
  {
    term: 'Testimonial & Hermeneutical Injustice',
    tradition: 'Feminist & Social Epistemology',
    meaning:
      'Fricker’s twin forms of distinctively epistemic wrong: credibility deficits caused by identity prejudice (testimonial) and gaps in shared interpretive concepts that obscure a marginalized group’s social experience (hermeneutical).',
    source: 'Miranda Fricker, Epistemic Injustice (2007)',
    contrastTerm: 'Non-Prejudicial Innocent Epistemic Error',
    teachingCue:
      'Dismissing a witness solely due to accent or race is testimonial injustice; lacking the legal phrase "sexual harassment" to articulate one’s own trauma is hermeneutical.',
  },
  {
    term: 'Epistemological Behaviorism & Ironism',
    tradition: 'Rortyan Neo-Pragmatism',
    meaning:
      'Rorty’s thesis that justification is purely a matter of social conversational practice rather than mirroring an objective reality, paired with liberal ironism combining private self-redescription and public solidarity against cruelty.',
    source: 'Richard Rorty, Philosophy and the Mirror of Nature (1979) & Contingency, Irony, and Solidarity (1989)',
    contrastTerm: 'Representational Correspondence Realism',
    teachingCue:
      'Rorty stops asking whether our vocabulary matches Nature’s own script and asks instead which vocabulary helps us cope better and reduce suffering.',
  },
];

export const addedConcepts: CoreConcept[] = [
  {
    id: 'quine-web-revisability',
    name: 'Radical Fallibilism & Center-Periphery Web Dynamics',
    tier: 'Intermediate',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    definition:
      'Quine’s structural model of empirical confirmation in which observation statements sit at the sensory boundary and logical-mathematical axioms occupy the deeply entrenched core, yet every node remains revisable.',
    intuitiveAnalogy:
      'Like a city’s power grid where storms hit outer transmission lines first: engineers usually reroute suburban lines, yet in an extreme crisis they can rewire even the central substation.',
    mechanism:
      'When an observation conflicts with prediction, holistic underdetermination allows multiple conservative adjustments—choosing "minimum mutilation" explains why logic feels practically necessary without being metaphysically analytic.',
    nuanceAndEdgeCases:
      'Quine later clarified in Word and Object and Pursuit of Truth that revising classical logic (say, excluded middle for quantum mechanics) changes the subject unless done globally under holistic pragmatic pressure.',
    argueAndTeachPlaybook:
      'When challenged that "2+2=4 cannot be empirical," clarify that Quine does not claim math is tested directly by lab beakers; rather, mathematics earns its certainty indirectly by stabilizing the entire empirical web.',
    linkedConceptIds: ['quine-holism-naturalism', 'quine-indeterminacy-gavagai'],
    linkedSuiteIds: ['epistemology', 'logic', 'philosophy-of-science'],
    primarySource: 'W.V.O. Quine, "Two Dogmas of Empiricism" (1951), §6; Philosophy of Logic (1970)',
    recallAnchor: 'No immunity from revision—only pragmatic conservatism ("minimum mutilation") protects core logic.',
  },
  {
    id: 'sellars-myth-of-jones',
    name: 'The Myth of Jones & Folk Psychology as Theory',
    tier: 'Advanced',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    definition:
      'Sellars’s philosophical fable showing how behavioral speakers ("Rylean ancestors") could introduce private inner thoughts and sense-impressions as theoretical posits modeled on overt speech before learning direct self-reporting.',
    intuitiveAnalogy:
      'Like inventors who first infer invisible magnetic fields from compass needles and only later build handheld meters to read field strength directly.',
    mechanism:
      'Jones posits unobservable inner episodes ("thoughts") on the model of public assertions to explain silent intelligent behavior; once trained to self-ascribe these states, speakers acquire reliable non-inferential introspective reports without Cartesian infallibility.',
    nuanceAndEdgeCases:
      'Sellars rejects both pure Rylean behaviorism (thoughts are genuinely real inner episodes, not mere dispositions) and Cartesianism (introspective authority is culturally acquired, not an unacquired Given).',
    argueAndTeachPlaybook:
      'Use the Myth of Jones to refute the false dichotomy between "introspection is infallible magic" and "inner mental life is a fiction."',
    linkedConceptIds: ['sellars-given-space-reasons', 'sellars-manifest-scientific'],
    linkedSuiteIds: ['philosophy-of-mind', 'epistemology', 'cognitive-science'],
    primarySource: 'Wilfrid Sellars, "Empiricism and the Philosophy of Mind" (1956), §§48–62',
    recallAnchor: 'Inner thoughts enter first as explanatory theory on the model of speech, then become direct self-reports.',
  },
  {
    id: 'sellars-manifest-scientific',
    name: 'The Manifest vs. Scientific Image & Stereoscopic Vision',
    tier: 'Advanced',
    subfield: 'Analytic Metaphysics, Modality & Post-Analytic Synthesis',
    definition:
      'Sellars’s synoptic confrontation between the everyday conceptual framework of persons and norms (manifest image) and the imperceptible theoretical ontology of physics and neurophysiology (scientific image).',
    intuitiveAnalogy:
      'Two 2D photographs in a Victorian stereoscope: neither flat image alone delivers depth, and erasing either lens collapses the three-dimensional world.',
    mechanism:
      'While the scientific image takes ontological primacy in explaining what fundamental entities exist ("in the dimension of describing and explaining, science is the measure of all things"), personhood cannot be reduced away because normative commitments ("joining the community of rational agents") cannot be merely described—they must be endorsed.',
    nuanceAndEdgeCases:
      'Sellars’s dictum "science is the measure of all things" is frequently misread as crude eliminativism; in fact, Sellars fuses descriptive scientific realism with irreducible normative intentionality.',
    argueAndTeachPlaybook:
      'Distinguish clearly between explanatory ontology (where microphysics wins) and normative standing (where the community of persons remains indispensable).',
    linkedConceptIds: ['sellars-myth-of-jones', 'sellars-given-space-reasons'],
    linkedSuiteIds: ['metaphysics', 'philosophy-of-mind', 'philosophy-of-science'],
    primarySource: 'Wilfrid Sellars, "Philosophy and the Scientific Image of Man" (1962)',
    recallAnchor: 'Science measures what exists; normative endorsement keeps persons inside the stereoscopic frame.',
  },
  {
    id: 'mcdowell-second-nature',
    name: 'McDowell’s Conceptualist Empiricism & Second Nature',
    tier: 'Expert',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    definition:
      'John McDowell’s neo-Sellarsian reconciliation of rational constraint by the world with the rejection of the Myth of the Given: passive perceptual experience already involves conceptual capacities.',
    intuitiveAnalogy:
      'Like learning to hear music rather than raw acoustic pressure: musical training updates your sensory receptivity itself so melody is heard directly, not inferred afterward from vibrations.',
    mechanism:
      'To avoid oscillating between coherentism ("frictionless spinning in a void," Davidson) and the Myth of the Given, McDowell invokes Aristotelian *Bildung* (second nature) so conceptual spontaneity is already operative passively in perceptual intake.',
    nuanceAndEdgeCases:
      'Critics (Dreyfus, Peacocke) object that non-human animals and non-conceptual fine-grained color perceptions fall outside linguistic concepts; McDowell later modified his position in Avoiding the Myth of the Given (2009) to speak of intuitional rather than discursive conceptual content.',
    argueAndTeachPlaybook:
      'Present McDowell as navigating between Davidson’s coherentism (world only causes beliefs) and foundationalism (raw sense-data justify beliefs).',
    linkedConceptIds: ['sellars-given-space-reasons', 'davidson-coherence-charity'],
    linkedSuiteIds: ['epistemology', 'philosophy-of-mind', 'phenomenology'],
    primarySource: 'John McDowell, Mind and World (1994); Having the World in View (2009)',
    recallAnchor: 'Conceptual capacities operate passively in experience—escaping both the Given and frictionless coherentism.',
  },
  {
    id: 'brandom-inferentialism',
    name: 'Brandom’s Normative Inferentialism & Deontic Scorekeeping',
    tier: 'Expert',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    definition:
      'Robert Brandom’s inferentialist semantics according to which grasping a concept means mastering its material inferential commitments and entitlements inside a social game of giving and asking for reasons.',
    intuitiveAnalogy:
      'Like baseball scorekeepers tracking balls, strikes, and outs for every player: interlocutors constantly update what each speaker is committed to and entitled to assert.',
    mechanism:
      'Instead of explaining inference from prior truth-conditions or reference, Brandom flips the order of explanation: semantic content is conferred by incompatibility relations and social deontic scorekeeping practices.',
    nuanceAndEdgeCases:
      'Even observational reports like "This is red" require both reliable differential responsive dispositions (shared with parrots) and inferential mastery of what follows from redness (not red → not scarlet, red → colored).',
    argueAndTeachPlaybook:
      'Use the parrot contrast: a trained parrot reliably squawks "red" before red tiles, yet possesses no concept of red because it cannot draw inferences or acknowledge incompatibility.',
    linkedConceptIds: ['sellars-given-space-reasons', 'wittgenstein-use-rules-private'],
    linkedSuiteIds: ['logic', 'epistemology', 'philosophy-of-mind'],
    primarySource: 'Robert B. Brandom, Making It Explicit (1994); Articulating Reasons (2000)',
    recallAnchor: 'Parrots respond reliably; persons keep deontic score in the game of giving and asking for reasons.',
  },
  {
    id: 'rorty-mirror-anti-rep',
    name: 'Rorty’s Anti-Representationalism & Epistemological Behaviorism',
    tier: 'Intermediate',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    definition:
      'Richard Rorty’s radicalization of Quine and Sellars dismantling the modern picture of mind as a "Mirror of Nature" in favor of conversational justification and pragmatic vocabulary shift.',
    intuitiveAnalogy:
      'Treating vocabularies like toolkits rather than photographs: you do not ask whether a hammer "accurately mirrors" a nail, only whether it drives the nail efficiently.',
    mechanism:
      'Combining Quine’s holism against analyticity with Sellars’s critique of the Given leaves zero privileged foundation for Philosophy as an overarching "tribunal of pure reason," turning philosophy into edifying hermeneutics and cultural conversation.',
    nuanceAndEdgeCases:
      'In Contingency, Irony, and Solidarity (1989), Rorty separates private ironic self-creation (Proust, Derrida, Nietzsche) from public liberal solidarity centered on reducing cruelty.',
    argueAndTeachPlaybook:
      'Clarify that Rorty is not denying physical reality exists ("causal pressure"); he denies that *truth* consists in one privileged language mirroring the world’s own intrinsic format.',
    linkedConceptIds: ['quine-holism-naturalism', 'sellars-given-space-reasons'],
    linkedSuiteIds: ['epistemology', 'philosophical-schools', 'political-philosophy'],
    primarySource: 'Richard Rorty, Philosophy and the Mirror of Nature (1979); Contingency, Irony, and Solidarity (1989)',
    recallAnchor: 'Drop the Mirror of Nature: justification is solidarity among peers, not correspondence with an unconceptualized reality.',
  },
  {
    id: 'williamson-knowledge-first',
    name: 'Williamson’s Knowledge-First Program & Anti-Luminosity',
    tier: 'Advanced',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    definition:
      'Timothy Williamson’s paradigm shift treating knowledge as an irreducible factive mental state (E = K) while demonstrating via the anti-luminosity argument that no non-trivial mental condition is always knowable when it obtains.',
    intuitiveAnalogy:
      'Like temperature and safety margins on an icy bridge: even if you feel warm right now, gradual imperceptible cooling breaks any guarantee that feeling warm entails knowing you feel warm.',
    mechanism:
      'Because knowledge requires a safety margin against nearby error, small step-by-step Sorites shifts across indistinguishable states prove internal mental life lacks Cartesian "luminosity"; meanwhile E = K makes worldly known facts—not private experiences—the unit of evidence.',
    nuanceAndEdgeCases:
      'Critics ask how Gettier cases are handled without JTB decomposition; Williamson replies that Gettier cases show belief + truth + justification is *insufficient*, confirming knowledge is explanatorily prior.',
    argueAndTeachPlaybook:
      'Contrast "Knowledge = True Belief + X" (the failed 50-year post-Gettier chase) with Williamson’s insight that knowledge is a natural mental kind like seeing or remembering.',
    linkedConceptIds: ['mcdowell-second-nature', 'sellars-given-space-reasons'],
    linkedSuiteIds: ['epistemology', 'philosophy-of-mind'],
    primarySource: 'Timothy Williamson, Knowledge and Its Limits (2000), Chs. 1, 4, 9',
    recallAnchor: 'E = K and no mental state is luminous: safety margins dissolve Cartesian transparency.',
  },
  {
    id: 'wittgenstein-augustinian-ostension',
    name: 'Critique of the Augustinian Picture & Ostensive Definition',
    tier: 'Basic',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    definition:
      'Later Wittgenstein’s opening diagnosis of the philosophical illusion that every word names an object and sentences are combinations of names learned through isolated pointing.',
    intuitiveAnalogy:
      'Like assuming every tool in a toolbox—hammer, glue, ruler, level—works like a label sticker, ignoring that each performs a radically different physical job.',
    mechanism:
      'The builders’ "Slab!" language-game (§2) reveals that even ostensive teaching presupposes the learner already understands the practical role (grammar) of pointing—whether pointing indicates shape, color, count, or material.',
    nuanceAndEdgeCases:
      'Wittgenstein does not deny ostensive teaching works inside language; he denies ostension can serve as a pre-linguistic foundation that explains how language gets off the ground.',
    argueAndTeachPlaybook:
      'Point at a green coffee mug and say "Tove!"—ask the room whether "tove" means mug, ceramic, green, or cylinder. Without grammar already in place, pointing is ambiguous.',
    linkedConceptIds: ['wittgenstein-use-rules-private', 'quine-indeterminacy-gavagai'],
    linkedSuiteIds: ['epistemology', 'cognitive-science'],
    primarySource: 'Ludwig Wittgenstein, Philosophical Investigations (1953), §§1–32',
    recallAnchor: 'Pointing presupposes grammar; a toolbox of diverse uses replaces the single name-object stencil.',
  },
  {
    id: 'wittgenstein-aspect-seeing',
    name: 'Aspect Perception ("Seeing-As") & Forms of Life',
    tier: 'Intermediate',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    definition:
      'Wittgenstein’s analysis of the dawning of an aspect (the Duck-Rabbit illusion) showing perception is neither purely raw optical input nor detached intellectual interpretation, but embodied conceptual engagement.',
    intuitiveAnalogy:
      'Looking at the Duck-Rabbit drawing: not a single pencil line moves on the page, yet suddenly a duck’s bill flips into rabbit ears.',
    mechanism:
      'Aspect-blindness reveals that recognizing expressions, faces, or musical phrasing intertwines sensory perception with mastery of linguistic and cultural techniques embedded in a form of life.',
    nuanceAndEdgeCases:
      'Unlike ordinary continuous seeing ("I see a knife and fork"), "seeing-as" surfaces specifically during conceptual flips or interpretive shifts—undercutting both pure empiricist sense-data and pure intellectualism.',
    argueAndTeachPlaybook:
      'Project the Duck-Rabbit image and ask what changed—nothing retinal changed, proving perception is structured by conceptual organization without conscious inference.',
    linkedConceptIds: ['wittgenstein-use-rules-private', 'wittgenstein-hinge-certainty'],
    linkedSuiteIds: ['phenomenology', 'aesthetics', 'philosophy-of-mind'],
    primarySource: 'Ludwig Wittgenstein, Philosophical Investigations (1953), Part II, §xi (PPF §§111–260)',
    recallAnchor: 'Nothing on the page alters when the duck flips to a rabbit—concept and perception fuse.',
  },
  {
    id: 'austin-speech-acts',
    name: 'Austin’s Performative Utterances & Speech Act Triad',
    tier: 'Basic',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    definition:
      'J.L. Austin’s discovery that utterances do not merely describe states of affairs (constatives) but execute social actions (performatives) subject to felicity conditions rather than truth or falsity.',
    intuitiveAnalogy:
      'Saying "I do" at an altar or "I name this ship Queen Elizabeth": you are not reporting a marriage or ship-naming occurring elsewhere—the speech act itself brings the institutional status into being.',
    mechanism:
      'After the initial constative/performative dichotomy collapses (even stating facts is performing an act), Austin classifies every utterance across three dimensions: locutionary (sense/reference), illocutionary (conventional force performed *in* saying), and perlocutionary (causal effect *by* saying).',
    nuanceAndEdgeCases:
      'Infelicities split into *misfires* (convention lacks uptake or authority—act is void, e.g. marrying two monkeys) and *abuses* (act succeeds but insincerely—e.g. hollow promise).',
    argueAndTeachPlaybook:
      'Always test a speech act by asking: "What convention makes the act count as valid (illocution) versus what psychological reaction did the listener happen to have (perlocution)?"',
    linkedConceptIds: ['grice-implicature-meaning', 'derrida-iterability-context'],
    linkedSuiteIds: ['social-philosophy', 'ethics', 'political-philosophy'],
    primarySource: 'J.L. Austin, How to Do Things with Words (1962), Lectures I–XI',
    recallAnchor: 'To say is to do: locution (sense), illocution (conventional force), perlocution (causal effect).',
  },
  {
    id: 'grice-implicature-meaning',
    name: 'Gricean Speaker Meaning & Conversational Implicature',
    tier: 'Intermediate',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    definition:
      'H.P. Grice’s intentionalist account grounding non-natural meaning (meaning_NN) in reflexive audience intentions and explaining how speakers communicate unstated truths via the Cooperative Principle.',
    intuitiveAnalogy:
      'Asking "Is there a gas station around here?" and hearing "There’s one around the corner": literally just a geographic fact, pragmatically implicating it is open and sells fuel.',
    mechanism:
      'Speakers follow or conspicuously *flout* four conversational maxims—Quantity, Quality, Relation, and Manner—allowing hearers to infer conversational implicatures that are *cancellable* without logical contradiction (unlike semantic entailments).',
    nuanceAndEdgeCases:
      'Diagnostic tests for conversational implicature include *cancellability* ("She has three kids—in fact, four") and *non-detachability* (rephrasing with synonymous terms still triggers the implicature).',
    argueAndTeachPlaybook:
      'Use Grice to resolve classic semantic paradoxes—for example, showing why "or" feels exclusive in conversation even though logical disjunction is inclusive.',
    linkedConceptIds: ['austin-speech-acts', 'strawson-referring-presupposition'],
    linkedSuiteIds: ['logic', 'cognitive-science'],
    primarySource: 'H.P. Grice, "Meaning" (1957) & "Logic and Conversation" (1975)',
    recallAnchor: 'Meaning via reflexive intention; flouting maxims creates cancellable implicatures.',
  },
  {
    id: 'strawson-referring-presupposition',
    name: 'Strawson’s "On Referring" & Semantic Presupposition',
    tier: 'Intermediate',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    definition:
      'P.F. Strawson’s ordinary-language rebuttal to Russell’s Theory of Descriptions, distinguishing sentences (linguistic types) from speakers’ particular *uses* of expressions to refer.',
    intuitiveAnalogy:
      'Asking "Is the present King of France wise?" does not receive the reply "False!" from ordinary speakers—it causes bewilderment because the presupposition of existence failed.',
    mechanism:
      'Russell treated "The King of France is bald" as asserting existence and therefore flatly false; Strawson argues referring expressions *presuppose* existence rather than asserting it, so reference failure yields a truth-value gap (neither true nor false).',
    nuanceAndEdgeCases:
      'Later linguists and philosophers (Donnellan, Stalnaker) refined this into *pragmatic* presupposition and Keith Donnellan’s distinction between *referential* and *attributive* uses of definite descriptions.',
    argueAndTeachPlaybook:
      'Contrast Russell ("Sentence is false!") vs. Strawson ("Question of truth or falsity simply does not arise!") on empty definite descriptions.',
    linkedConceptIds: ['donnellan-referential-attributive', 'strawson-descriptive-metaphysics'],
    linkedSuiteIds: ['logic', 'epistemology'],
    primarySource: 'P.F. Strawson, "On Referring" (Mind, 1950)',
    recallAnchor: 'Sentences don’t refer—people do; empty descriptions fail presupposition rather than turning false.',
  },
  {
    id: 'donnellan-referential-attributive',
    name: 'Donnellan’s Referential vs. Attributive Descriptions',
    tier: 'Advanced',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    definition:
      'Keith Donnellan’s distinction between using a definite description to pick out a specific perceived object regardless of whether the description holds (referential) versus picking out whoever happens to satisfy it (attributive).',
    intuitiveAnalogy:
      'Seeing a smiling guest holding a martini glass and saying "The man drinking a martini is happy": even if the glass actually holds water, you still succeeded in talking about *that guest*.',
    mechanism:
      'In attributive use ("Smith’s murderer is insane" uttered upon seeing Smith’s mangled body), if Smith died accidentally and has no murderer, reference fails; in referential use ("Smith’s murderer is acting strangely" uttered about Jones in the dock), the speaker refers to Jones even if Jones is innocent.',
    nuanceAndEdgeCases:
      'Kripke ("Speaker’s Reference and Semantic Reference", 1977) replies that Donnellan’s phenomenon is pragmatic *speaker’s reference* diverging from Russellian *semantic reference*, rather than a genuine semantic ambiguity.',
    argueAndTeachPlaybook:
      'Keep the Jones-in-the-dock vs. mangled-body contrast vivid, then immediately introduce Kripke’s pragmatic vs. semantic distinction.',
    linkedConceptIds: ['strawson-referring-presupposition', 'kripke-rigidity-necessity'],
    linkedSuiteIds: ['logic', 'epistemology'],
    primarySource: 'Keith Donnellan, "Reference and Definite Descriptions" (Philosophical Review, 1966)',
    recallAnchor: 'Attributive = whoever fits the bill; Referential = that specific person even if the description misdescribes.',
  },
  {
    id: 'putnam-twin-earth-externalism',
    name: 'Twin Earth, Natural Kinds & Linguistic Division of Labor',
    tier: 'Intermediate',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    definition:
      'Hilary Putnam’s externalist theory of meaning showing that psychological internal states do not determine extension ("meanings just ain’t in the head") and reference relies on expert communities and micro-essences.',
    intuitiveAnalogy:
      'Most people cannot distinguish an elm from a beech in a forest, yet successfully mean elm when speaking because botanists inside their linguistic community maintain the boundary.',
    mechanism:
      'Two assumptions of traditional semantics—(1) knowing meaning is being in a narrow psychological state, and (2) meaning determines extension—cannot jointly hold, as Twin Earth (H₂O vs. XYZ) demonstrates; meanwhile, the division of linguistic labor lets ordinary speakers borrow rigid reference from scientists.',
    nuanceAndEdgeCases:
      'Tyler Burge ("Individualism and the Mental", 1979) generalized externalism beyond natural kinds to *social* anti-individualism: a patient fearing "arthritis" in his thigh holds different mental contents depending on English medical conventions.',
    argueAndTeachPlaybook:
      'Pair Putnam (physical-environment externalism: H₂O/XYZ) with Burge (social-community externalism: arthritis) to show both legs of semantic anti-individualism.',
    linkedConceptIds: ['kripke-rigidity-necessity', 'putnam-brains-vat'],
    linkedSuiteIds: ['philosophy-of-mind', 'epistemology', 'philosophy-of-science'],
    primarySource: 'Hilary Putnam, "The Meaning of \'Meaning\'" (1975); Tyler Burge (1979)',
    recallAnchor: 'Cut the brain from world and society and reference vanishes: natural kinds + division of linguistic labor.',
  },
  {
    id: 'kripkenstein-skeptical-solution',
    name: 'Kripke’s Rule-Following Skepticism & Assertability Solution',
    tier: 'Advanced',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    definition:
      'Saul Kripke’s reconstruction of Wittgenstein’s §201 paradox into a radical skeptical argument that no internal or physical fact determines whether "+" meant *plus* or *quus*, resolved only via community assertability conditions.',
    intuitiveAnalogy:
      'Suppose you have never added numbers larger than 57. A skeptic challenges: what past mental or brain fact proves you always meant "plus" rather than "quus" (which equals 5 whenever an addend ≥ 57)?',
    mechanism:
      'Kripke systematically eliminates past mental images, algorithms (which themselves require rules to interpret), finite dispositions (which fail on error and infinity and lack normativity), and irreducible qualia—concluding meaning is grounded not in truth-conditions (fact-stating) but in *skeptical* community agreement rules.',
    nuanceAndEdgeCases:
      'Important exegetical divide: commentators like McDowell, Goldfarb, and Baker & Hacker reject Kripke’s attribution of meaning-skepticism to the historical Wittgenstein, arguing §201 diagnoses an interpretive fallacy rather than conceding no meaning-facts exist.',
    argueAndTeachPlaybook:
      'Stress that Kripke’s knock-down blow against dispositionalism is *normativity*: a disposition says what I *would* do (including mistakes), whereas meaning says what I *ought* to do.',
    linkedConceptIds: ['wittgenstein-use-rules-private', 'kripke-rigidity-necessity'],
    linkedSuiteIds: ['epistemology', 'logic', 'philosophy-of-mind'],
    primarySource: 'Saul Kripke, Wittgenstein on Rules and Private Language (1982)',
    recallAnchor: 'Dispositions describe mistakes; rules prescribe norms—only community assertability anchors "+".',
  },
  {
    id: 'anscombe-practical-knowledge',
    name: 'Anscombe’s Intention & Practical Knowledge Without Observation',
    tier: 'Advanced',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    definition:
      'G.E.M. Anscombe’s groundbreaking action-theory thesis defining intentional actions as those to which a certain sense of the question "Why?" applies, known by the agent non-observationally as practical knowledge.',
    intuitiveAnalogy:
      'You know you are writing your name with your eyes closed not by watching your pen move on the paper, but because you are directing the motion; if the pen runs out of ink, the failure lies in the performance, not your belief.',
    mechanism:
      'Anscombe distinguishes "direction of fit" (later popularized via her shopping-list vs. detective-list parable): if the groceries in the cart fail to match the wife’s shopping list, the shopper erred, whereas if the detective’s list disagrees with the cart, the detective erred.',
    nuanceAndEdgeCases:
      'In her parallel 1958 essay "Modern Moral Philosophy," Anscombe also launched modern virtue ethics by arguing law-based "moral obligation" lacks coherent force without a divine lawgiver.',
    argueAndTeachPlaybook:
      'Use Anscombe’s detective-versus-shopper list to illuminate practical knowledge and "direction of fit" in thirty seconds.',
    linkedConceptIds: ['frankfurt-pap-volitions', 'williams-internal-reasons'],
    linkedSuiteIds: ['ethics', 'philosophy-of-mind'],
    primarySource: 'G.E.M. Anscombe, Intention (1957); "Modern Moral Philosophy" (1958)',
    recallAnchor: 'Intentional action answers "Why?"; practical knowledge sets the shopping list, not the detective’s report.',
  },
  {
    id: 'strawson-reactive-attitudes',
    name: 'Strawson’s Reactive Attitudes & Participant Stance',
    tier: 'Intermediate',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    definition:
      'P.F. Strawson’s naturalistic defense of moral responsibility anchoring blame, resentment, and praise in non-optional interpersonal participation rather than libertarian metaphysics.',
    intuitiveAnalogy:
      'If someone steps on your foot by accident on a crowded bus, your hurt fades; if they stomp deliberately out of malice, you feel resentment—unless they are genuinely delirious, shifting you into a clinical objective stance.',
    mechanism:
      'Even if universal causal determinism were true, humanity could not and rationally should not abandon the whole framework of participant reactive attitudes; exempting someone applies only locally (childhood, severe psychosis), not globally.',
    nuanceAndEdgeCases:
      'Critics (Galen Strawson, Derk Pereboom) argue that mere psychological impossibility of abandoning reactive attitudes does not prove agents genuinely *deserve* retributive blame if ultimate origination fails.',
    argueAndTeachPlaybook:
      'Distinguish *excuses* ("he was pushed," keeping him a moral agent who didn’t act wrongly here) from *exemptions* ("he is severely delusional," suspending the participant stance altogether).',
    linkedConceptIds: ['frankfurt-pap-volitions', 'fischer-guidance-control'],
    linkedSuiteIds: ['ethics', 'neurophilosophy'],
    primarySource: 'P.F. Strawson, "Freedom and Resentment" (Proceedings of the British Academy, 1962)',
    recallAnchor: 'Accountability lives inside human participant attitudes, not libertarian metaphysics—excuses ≠ exemptions.',
  },
  {
    id: 'fischer-guidance-control',
    name: 'Fischer & Ravizza’s Semicompatibilism & Guidance Control',
    tier: 'Advanced',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    definition:
      'John Martin Fischer and Mark Ravizza’s compatibilist theory separating *regulative control* (power over alternatives) from *guidance control* (moderate reasons-responsiveness + ownership of one’s mechanism), defending moral responsibility even if determinism rules out alternatives.',
    intuitiveAnalogy:
      'Driving a dual-control driver’s-ed car: as long as you steer effortlessly down the lane using your own judgment, you have guidance control—even though the instructor’s hidden brake would stop you if you veered.',
    mechanism:
      'In Frankfurt cases, the agent lacks regulative control (cannot steer off-road) yet retains guidance control because the *actual-sequence* deliberative mechanism is moderately reasons-responsive (receptive and reactive to sufficient moral reasons) and historically taken as the agent’s own.',
    nuanceAndEdgeCases:
      'Semicompatibilism accepts that determinism might preclude the ability to do otherwise (freedom/regulative control) while maintaining it does *not* preclude moral responsibility.',
    argueAndTeachPlaybook:
      'Always pair Fischer & Ravizza’s driver’s-ed car analogy with Frankfurt’s Black-and-Jones neurochip to explain *how* actual-sequence agency works positively.',
    linkedConceptIds: ['frankfurt-pap-volitions', 'strawson-reactive-attitudes'],
    linkedSuiteIds: ['ethics', 'neurophilosophy'],
    primarySource: 'John Martin Fischer & Mark Ravizza, Responsibility and Control (1998)',
    recallAnchor: 'You don’t need two open roads (regulative) if you steer reasons-responsively down the one you take (guidance).',
  },
  {
    id: 'frankfurt-wholeheartedness-caring',
    name: 'Frankfurt’s Wholeheartedness, Caring & Volitional Necessity',
    tier: 'Expert',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    definition:
      'Harry Frankfurt’s mature resolution of the infinite-regress threat to second-order volitions, grounding autonomous agency in wholehearted identification and constitutive bounds of what one cannot help caring about.',
    intuitiveAnalogy:
      'A parent literally unable to abandon their child—not paralyzed physically, yet bounded by "volitional necessity" arising from wholehearted love that defines rather than restricts their freedom.',
    mechanism:
      'To avoid an endless ladder of third- and fourth-order desires, Frankfurt appeals to decisive commitment/satisfaction (wholehearted absence of ambivalence) and non-deliberative *caring*, showing freedom peaks not in arbitrary caprice but in unshakeable constitutive love.',
    nuanceAndEdgeCases:
      'Gary Watson (1975) questioned whether higher-order desires hold special authority over first-order impulses; Frankfurt’s wholeheartedness and Watson’s Platonic *valuational system* remain rival internalist answers.',
    argueAndTeachPlaybook:
      'Highlight the paradox of "volitional necessity": Luther’s "Here I stand, I can do no other" is the pinnacle of personal integrity, not helplessness.',
    linkedConceptIds: ['frankfurt-pap-volitions', 'williams-internal-reasons'],
    linkedSuiteIds: ['ethics', 'axiology'],
    primarySource: 'Harry G. Frankfurt, The Importance of What We Care About (1988); Necessity, Volition, and Love (1999)',
    recallAnchor: 'Wholehearted satisfaction halts desire regress; volitional necessity binds love into autonomy.',
  },
  {
    id: 'williams-internal-reasons',
    name: 'Bernard Williams on Moral Luck, Integrity & Internal Reasons',
    tier: 'Advanced',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    definition:
      'Bernard Williams’s interconnected critiques of impartial modern morality: showing that practical reasons must connect to an agent’s subjective motivational set, that luck infects moral assessment, and that utilitarianism alienates agents from ground projects.',
    intuitiveAnalogy:
      'Gauguin abandoning his family to paint in Tahiti: whether history views his gamble sympathetically depends partly on *intrinsic* artistic success beyond his advance control—revealing moral luck.',
    mechanism:
      'An agent has an *internal reason* to φ only if a sound deliberative route leads from their existing motivations (S) to φ-ing; meanwhile, Jim-and-the-Indians shows utilitarian "negative responsibility" reduces deeply held personal commitments to interchangeable levers in an impersonal utility calculus.',
    nuanceAndEdgeCases:
      'Thomas Nagel (1979) systematized moral luck into four types: resultant (outcome), circumstantial (what tests you face), constitutive (character traits), and causal (antecedent determinism).',
    argueAndTeachPlaybook:
      'Connect Williams’s famous "one thought too many" objection (a husband pausing to ask whether rescuing his drowning wife is permitted by impartial morality) directly to his integrity critique.',
    linkedConceptIds: ['frankfurt-wholeheartedness-caring', 'parfit-triple-theory'],
    linkedSuiteIds: ['ethics', 'axiology'],
    primarySource: 'Bernard Williams, "Persons, Character and Morality" (1976), "Moral Luck" (1976), "Internal and External Reasons" (1979)',
    recallAnchor: 'Reasons require a deliberative path from S; impartial morality demands "one thought too many."',
  },
  {
    id: 'parfit-triple-theory',
    name: 'Parfit’s On What Matters: Triple Theory & Non-Naturalist Realism',
    tier: 'Expert',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    definition:
      'Derek Parfit’s late synthesis arguing that Kantian contractualism, Scanlonian contractualism, and rule consequentialism converge like climbers ascending the same mountain from different sides, underpinned by non-naturalist normative realism.',
    intuitiveAnalogy:
      'Three mountaineers starting on the north, east, and west ridges who discover near the summit that their routes meet at the exact same moral peak.',
    mechanism:
      'By revising Kant’s Universal Law and Humanity formulations carefully, Parfit argues that everyone’s rationally willable universal principles coincide with principles optimizing impartial wellbeing and incapable of reasonable rejection—the *Triple Theory*—grounded in irreducible non-natural normative facts (rejecting moral nihilism).',
    nuanceAndEdgeCases:
      'Parfit distinguishes *non-metaphysical* or *non-ontological* cognitivism: normative truths ("we have reason to avoid agony") are irreducibly true without requiring spooky Platonist ghostly objects floating in spacetime.',
    argueAndTeachPlaybook:
      'Contrast early Parfit (dissolving the ego in Reasons and Persons) with late Parfit (rescuing objective morality from nihilism via the Triple Theory convergence).',
    linkedConceptIds: ['parfit-relation-r-nonidentity', 'scanlon-contractualism'],
    linkedSuiteIds: ['ethics', 'axiology', 'metaphysics'],
    primarySource: 'Derek Parfit, On What Matters, Vols. 1–2 (2011) & Vol. 3 (2017)',
    recallAnchor: 'Kantianism + Rule Consequentialism + Contractualism climb the same mountain; normative truths need no spooky ontology.',
  },
  {
    id: 'rawls-justice-fairness',
    name: 'Rawls’s Original Position, Two Principles & Difference Principle',
    tier: 'Basic',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    definition:
      'John Rawls’s egalitarian social-contract framework selecting basic institutional rules from behind a veil of ignorance via two lexically ordered principles prioritizing equal basic liberties and the worst-off.',
    intuitiveAnalogy:
      'Two siblings dividing a cake where the one who cuts gets the last slice: ignorance of which slice you will receive guarantees fairness.',
    mechanism:
      'Behind the veil of ignorance, rational contractors adopt maximin reasoning: (1) equal scheme of basic liberties (lexically prior—never traded for wealth), and (2a) fair equality of opportunity plus (2b) the Difference Principle allowing socioeconomic inequalities *only* when they maximize the expectations of the least advantaged.',
    nuanceAndEdgeCases:
      'Rawls insists his principles apply to the *basic structure* of society (constitution, property, legal system), not directly to every private dinner choice, and are tested via *reflective equilibrium* between considered judgments and theory.',
    argueAndTeachPlaybook:
      'Always emphasize lexical priority: you cannot sell basic voting rights or freedom of conscience even to raise the income of the poorest tier.',
    linkedConceptIds: ['rawls-political-liberalism', 'nozick-entitlement-wilt'],
    linkedSuiteIds: ['political-philosophy', 'ethics', 'social-philosophy'],
    primarySource: 'John Rawls, A Theory of Justice (1971), §§11–14, 24–26',
    recallAnchor: 'Veil of ignorance → Equal Liberties (first) → Fair Opportunity + Difference Principle (lift the floor).',
  },
  {
    id: 'rawls-political-liberalism',
    name: 'Political Liberalism, Overlapping Consensus & Public Reason',
    tier: 'Advanced',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    definition:
      'Rawls’s later reformulation reconceiving justice as a freestanding "political, not metaphysical" module capable of earning moral endorsement across irreconcilably diverse reasonable religious and philosophical doctrines.',
    intuitiveAnalogy:
      'An operating system kernel that lets incompatible software apps share hardware safely without forcing every app to rewrite its internal code.',
    mechanism:
      'Recognizing the *fact of reasonable pluralism* (burdens of judgment prevent free citizens from agreeing on one theology or metaphysics), legitimate coercive power must be justifiable through *public reason* rather than sectarian dogma—yielding an enduring *overlapping consensus* rather than a fragile truce (*modus vivendi*).',
    nuanceAndEdgeCases:
      'Distinguish an *overlapping consensus* (each group endorses justice for genuine moral reasons within its own worldview, enduring even if power shifts) from a mere *modus vivendi* (strategic compromise broken as soon as one side gets stronger).',
    argueAndTeachPlaybook:
      'Contrast 1971 Rawls (quasi-Kantian comprehensive autonomy) with 1993 Rawls (freestanding political module surviving deep religious/secular pluralism).',
    linkedConceptIds: ['rawls-justice-fairness', 'habermas-discourse-co-originality'],
    linkedSuiteIds: ['political-philosophy', 'social-philosophy'],
    primarySource: 'John Rawls, Political Liberalism (1993), Lectures I, IV, VI',
    recallAnchor: 'Burdens of judgment guarantee pluralism; public reason builds overlapping consensus, not a mere modus vivendi.',
  },
  {
    id: 'nozick-entitlement-wilt',
    name: 'Nozick’s Entitlement Theory & Wilt Chamberlain Argument',
    tier: 'Intermediate',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    definition:
      'Robert Nozick’s right-libertarian challenge to end-state and patterned theories of distributive justice, defending a historical entitlement model constrained by Lockean side-constraints.',
    intuitiveAnalogy:
      'If a million basketball fans freely drop 25 cents each into Wilt Chamberlain’s box to watch him play, calling the resulting unequal million-dollar pot unjust requires continually forbidding free capitalist acts between consenting adults.',
    mechanism:
      'Justice in holdings rests on three historical principles—justice in acquisition, justice in transfer, and rectification of past injustice—meaning any "patterned" distribution (Rawlsian, utilitarian, or egalitarian) gets upset immediately by voluntary exchanges unless a coercive state constantly interferes.',
    nuanceAndEdgeCases:
      'Critics (G.A. Cohen) object that Nozick hides non-consensual coercion inside private property enforcement itself, and assumes initial acquisition satisfies a controversial Lockean proviso ("no one made worse off").',
    argueAndTeachPlaybook:
      'Use Nozick’s clean tripartite taxonomy—*historical vs. current time-slice* and *patterned vs. unpatterned*—to classify any theory of justice on the board.',
    linkedConceptIds: ['rawls-justice-fairness', 'sen-capability-approach'],
    linkedSuiteIds: ['political-philosophy', 'ethics'],
    primarySource: 'Robert Nozick, Anarchy, State, and Utopia (1974), Ch. 7',
    recallAnchor: 'Liberty upsets patterns: justice tracks clean history of acquisition and transfer, not snapshot outcomes.',
  },
  {
    id: 'sen-capability-approach',
    name: 'Sen’s Capability Approach & Comparative Idea of Justice',
    tier: 'Intermediate',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    definition:
      'Amartya Sen’s evaluative framework measuring justice by people’s substantive freedoms ("capabilities") to achieve valuable "functionings," alongside a comparative rather than purely ideal-institutional methodology.',
    intuitiveAnalogy:
      'Giving the same high-end bicycle (Rawlsian primary good) to an able-bodied cyclist and a paraplegic yields radically unequal mobility (*capability* to move), proving resources are only means.',
    mechanism:
      'By focusing on *conversion factors* (personal, social, environmental) turning resources into actual capabilities, Sen corrects both utility-metrics (vulnerable to adaptive preferences of the oppressed) and resource fetishism; in *The Idea of Justice*, he replaces Rawlsian *transcendental institutionalism* with comparative reduction of manifest injustices.',
    nuanceAndEdgeCases:
      'While Sen leaves the list of capabilities open to democratic public deliberation, Martha Nussbaum specifies ten canonical Central Capabilities as constitutional thresholds.',
    argueAndTeachPlaybook:
      'Contrast the starving person and the fasting monk: identical *functioning* (not eating), radically opposite *capability* (freedom to eat if chosen).',
    linkedConceptIds: ['rawls-justice-fairness', 'habermas-discourse-co-originality'],
    linkedSuiteIds: ['political-philosophy', 'axiology', 'applied-philosophy'],
    primarySource: 'Amartya Sen, Development as Freedom (1999); The Idea of Justice (2009)',
    recallAnchor: 'Compare the fasting monk and starving peasant: justice tracks real freedom (capability), not mere income or utility.',
  },
  {
    id: 'scanlon-contractualism',
    name: 'Scanlon’s Contractualism & Reasonable Rejection',
    tier: 'Advanced',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    definition:
      'T.M. Scanlon’s non-consequentialist moral framework defining wrongness by whether an act violates principles that no one could reasonably reject as a basis for informed, unforced general agreement.',
    intuitiveAnalogy:
      'Jones suffers agonizing electric shocks in a broadcast room during a live World Cup match: even if millions enjoy the game more in aggregate, Jones’s individual complaint against enduring torture to entertain viewers outweighs diffuse small gains.',
    mechanism:
      'Unlike aggregative utilitarianism, Scanlon’s *individualist restriction* forbids summing trivial pleasures of millions to outweigh severe burdens on one person—comparing *one-to-one* the strongest individual objection against any alternative principle.',
    nuanceAndEdgeCases:
      'Debates center on the "Redundancy Objection" (doesn’t "reasonable rejection" already smuggle in prior intuitions about fairness/welfare?) and the "Aggregation Problem" when choosing between saving one life versus saving five lives.',
    argueAndTeachPlaybook:
      'Use Scanlon’s World Cup transmitter case to pinpoint the exact divergence between interpersonal *justifiability to each person* and utilitarian *summation across persons*.',
    linkedConceptIds: ['parfit-triple-theory', 'rawls-justice-fairness'],
    linkedSuiteIds: ['ethics', 'political-philosophy'],
    primarySource: 'T.M. Scanlon, What We Owe to Each Other (1998), Chs. 4–5',
    recallAnchor: 'Wrong = prohibited by principles no one can reasonably reject (individual complaints cannot be swamped by millions of trivial joys).',
  },
  {
    id: 'habermas-discourse-co-originality',
    name: 'Habermas’s Discourse Ethics & Co-Originality of Rights and Democracy',
    tier: 'Advanced',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    definition:
      'Jürgen Habermas’s proceduralist account grounding moral norms in Principle U (universalization across all affected) and reconciling liberal human rights with democratic popular sovereignty as co-original.',
    intuitiveAnalogy:
      'Like the two blades of a pair of scissors: private rights protecting individual speech and public democratic procedures creating law cannot exist without cutting against each other.',
    mechanism:
      'Habermas’s Discourse Principle (D) holds that only norms valid under rational discourse among all affected count as legitimate; in morality this specializes into (U) (requiring all to accept consequences freely), while in law it shows individual liberties enable democratic participation just as democratic legislation codifies liberties.',
    nuanceAndEdgeCases:
      'In his 1995 debate with Rawls, Habermas criticized the Original Position for forcing isolated monological veil calculations instead of actual intersubjective democratic deliberation, and warned against placing substantive philosopher-fixed rights *above* democratic self-rule.',
    argueAndTeachPlaybook:
      'Distinguish (D) (neutral over moral vs. legal norms) from (U) (strict moral universalization) and show how Habermas rescues Kantian universalizability from solitary armchair monologism.',
    linkedConceptIds: ['habermas-communicative-lifeworld', 'rawls-political-liberalism'],
    linkedSuiteIds: ['political-philosophy', 'social-philosophy', 'ethics'],
    primarySource: 'Jürgen Habermas, Moral Consciousness and Communicative Action (1983/1990); Between Facts and Norms (1992/1996)',
    recallAnchor: 'Private rights and public democracy are co-original—neither precedes the other; norms pass actual affected discourse.',
  },
  {
    id: 'fraser-honneth-recognition',
    name: 'Fraser & Honneth on Recognition, Redistribution & Counterpublics',
    tier: 'Intermediate',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    definition:
      'Third-generation Frankfurt School debates over whether injustice stems primarily from distorted social recognition (Honneth) or requires a bivalent dualism balancing economic redistribution and cultural status parity (Fraser), plus subaltern counterpublics.',
    intuitiveAnalogy:
      'A worker fired for unionizing faces economic maldistribution, while a dignified worker mocked for their accent faces cultural misrecognition—real emancipation requires repairing both without reducing one to the other.',
    mechanism:
      'Axel Honneth traces social struggles to three spheres of recognition (love, legal rights, social esteem); Nancy Fraser counters with *participatory parity*, treating maldistribution and misrecognition as irreducibly distinct dimensions (plus political *misrepresentation*), and shows how marginalized groups form *subaltern counterpublics* outside Habermas’s idealized single bourgeois public sphere.',
    nuanceAndEdgeCases:
      'Fraser warns against *affirmative* remedies (surface multiculturalism leaving underlying class/status hierarchies intact) in favor of *transformative* restructuring of both economy and recognition codes.',
    argueAndTeachPlaybook:
      'Use Fraser’s two-axis matrix (Economic Class vs. Status Hierarchy) to diagnose contemporary debates where identity politics either complements or crowds out material redistribution.',
    linkedConceptIds: ['habermas-communicative-lifeworld', 'fricker-epistemic-injustice'],
    linkedSuiteIds: ['social-philosophy', 'political-philosophy'],
    primarySource: 'Nancy Fraser & Axel Honneth, Redistribution or Recognition? (2003); Fraser, "Rethinking the Public Sphere" (1990)',
    recallAnchor: 'Honneth: struggle for recognition (love, rights, esteem); Fraser: dual-axis redistribution + recognition for participatory parity.',
  },
  {
    id: 'foucault-archaeology-episteme',
    name: 'Foucault’s Archaeology of Knowledge & Historical Epistemes',
    tier: 'Intermediate',
    subfield: 'Genealogy, Deconstruction & Feminist Performativity',
    definition:
      'Early Michel Foucault’s method uncovering the unconscious historical *a priori* rules ("epistemes") that determine what counts as speakable, true, or scientific in a given epoch.',
    intuitiveAnalogy:
      'Before examining individual sentences inside a library, archaeology excavates the hidden shelving rules that decided which disciplines even existed in Renaissance vs. Classical vs. Modern thought.',
    mechanism:
      'In *The Order of Things*, Foucault tracks sudden, discontinuous shifts between the Renaissance episteme (resemblance), Classical episteme (representation/taxonomy), and Modern episteme (historical Man as both knowing subject and known object—soon to be "erased, like a face drawn in sand").',
    nuanceAndEdgeCases:
      'Archaeology traces silent structural rules of discourse (*savoir*) without reducing them to individual geniuses; Foucault later supplemented this static cross-section with Nietzschean *genealogy* to explain *how* power relations shift one regime into another.',
    argueAndTeachPlaybook:
      'Clarify why Foucault says "Man is a recent invention"—not biological *Homo sapiens*, but the Kantian/modern philosophical figure who is simultaneously empirical object and transcendental foundation.',
    linkedConceptIds: ['foucault-butler-power-performativity', 'foucault-governmentality-self'],
    linkedSuiteIds: ['social-philosophy', 'philosophy-of-science', 'western-philosophy'],
    primarySource: 'Michel Foucault, The Order of Things (1966); The Archaeology of Knowledge (1969)',
    recallAnchor: 'Episteme = unconscious historical rules of thinkability; archaeology maps discontinuities, genealogy tracks power shifts.',
  },
  {
    id: 'foucault-governmentality-self',
    name: 'Governmentality, Conduct of Conduct & Technologies of the Self',
    tier: 'Advanced',
    subfield: 'Genealogy, Deconstruction & Feminist Performativity',
    definition:
      'Late Michel Foucault’s expansion of power analysis beyond enclosed disciplinary institutions into *governmentality* ("conduct of conduct" via security/economics) and ethical *technologies of the self* (care of the self, *parrhesia*).',
    intuitiveAnalogy:
      'Instead of locking prisoners inside panoptic cells (discipline), neoliberal governmentality manages entire populations at a distance through risk metrics, credit scores, and encouraging citizens to treat themselves as self-optimizing enterprises.',
    mechanism:
      'Combining sovereign law, disciplinary surveillance, and pastoral population security, governmentality governs through freedom and statistical norms; simultaneously, Foucault turns to Greco-Roman *care of the self* and fearless truth-telling (*parrhesia*) to examine how subjects actively stylize themselves ethically.',
    nuanceAndEdgeCases:
      'Students often think Foucault left zero room for agency; his late lectures (*The Hermeneutics of the Subject*, *The Birth of Biopolitics*) explicitly rescue ethical self-fashioning within—never wholly outside—power matrices.',
    argueAndTeachPlaybook:
      'Trace Foucault’s three-step trajectory clearly: Archaeology (Knowledge) → Genealogy/Panopticon (Disciplinary & Biopower) → Governmentality & Ethics (Governing Self & Others).',
    linkedConceptIds: ['foucault-butler-power-performativity', 'foucault-archaeology-episteme'],
    linkedSuiteIds: ['political-philosophy', 'social-philosophy', 'ethics'],
    primarySource: 'Michel Foucault, Security, Territory, Population (1977–78); The Birth of Biopolitics (1978–79); History of Sexuality Vol. 3 (1984)',
    recallAnchor: 'Governmentality = conduct of conduct via population security & neoliberal self-enterprise; ethics = care of the self.',
  },
  {
    id: 'derrida-differance-logocentrism',
    name: 'Derrida’s Deconstruction, Logocentrism & Différance',
    tier: 'Intermediate',
    subfield: 'Genealogy, Deconstruction & Feminist Performativity',
    definition:
      'Jacques Derrida’s deconstructive critique of the Western "metaphysics of presence" (logocentrism/phonocentrism), demonstrating that supposedly pure self-present origins depend constitutively on differential traces and supplements.',
    intuitiveAnalogy:
      'Every time Western philosophy calls writing a mere "external crutch" for authentic living speech, deconstruction shows speech itself already relies on repeatable spacing and difference just like writing ("arche-writing").',
    mechanism:
      'Deconstruction operates via a double gesture: (1) overturning traditional hierarchical binaries (speech/writing, nature/culture, presence/absence) inside a text, and (2) displacing the binary entirely through undecidables (*différance*, *pharmakon*, *supplement*) showing the marginalized secondary term already inhabits the primary origin.',
    nuanceAndEdgeCases:
      'Derrida’s famous line "il n’y a pas de hors-texte" ("there is no outside-text" / "nothing outside context") does NOT deny external physical reality exists; it means no pure unmediated meaning stands outside differential contextual chains.',
    argueAndTeachPlaybook:
      'Always emphasize Derrida’s double-gesture protocol—without the second step of displacing the opposition, mere reversal just leaves the hierarchy upside down.',
    linkedConceptIds: ['derrida-iterability-context', 'foucault-butler-power-performativity'],
    linkedSuiteIds: ['philosophical-schools', 'aesthetics', 'western-philosophy'],
    primarySource: 'Jacques Derrida, Of Grammatology (1967); Positions (1972); Margins of Philosophy (1972)',
    recallAnchor: 'Invert then displace binaries: pure presence is already inhabited by trace, supplement, and différance.',
  },
  {
    id: 'derrida-iterability-context',
    name: 'Derrida’s Iterability, Citationality & The Austin-Searle Debate',
    tier: 'Expert',
    subfield: 'Genealogy, Deconstruction & Feminist Performativity',
    definition:
      'Jacques Derrida’s analysis of *iterability* arguing against Austin and Searle that a performative sign’s essential capacity to work in absent, non-serious, or quoted contexts cannot be excluded as an accidental "parasite."',
    intuitiveAnalogy:
      'A theater actor uttering "I now pronounce you married" is not a freak virus infecting real weddings; the very repeatability that lets actors quote vows is what makes legal vows recognizable signs at all.',
    mechanism:
      'In *Limited Inc*, Derrida shows Austin’s exclusion of theatrical "non-serious" utterances tries to anchor meaning in fully present speaker intention; yet any conventional mark requires *iterability* (repeatability across altered contexts), guaranteeing permanent vulnerability to misfire and structural drift.',
    nuanceAndEdgeCases:
      'Judith Butler builds her entire theory of gender performativity directly on this Derridean bridge: if gender acts succeed only by citing prior norms across new contexts, slight citational mis-repetitions generate subversive agency.',
    argueAndTeachPlaybook:
      'Show students the direct chain: Austin (Speech Act) → Derrida (Iterability breaks pure context/intention) → Butler (Citational gender subversion).',
    linkedConceptIds: ['austin-speech-acts', 'derrida-differance-logocentrism', 'foucault-butler-power-performativity'],
    linkedSuiteIds: ['social-philosophy', 'philosophical-schools'],
    primarySource: 'Jacques Derrida, "Signature Event Context" (1972) & Limited Inc (1988)',
    recallAnchor: 'Iterability enables both genuine uptake and playful/subversive citation—Austin cannot quarantine the stage.',
  },
  {
    id: 'butler-bodies-grievability',
    name: 'Butler’s Materialization of Sex, Precarious Life & Grievability',
    tier: 'Advanced',
    subfield: 'Genealogy, Deconstruction & Feminist Performativity',
    definition:
      'Judith Butler’s subsequent expansion of performativity showing how normative power materializes physical bodies (*Bodies That Matter*) and governs whose vulnerability counts as humanly legible and grievable (*Precarious Life*, *Frames of War*).',
    intuitiveAnalogy:
      'When an ultrasound pronounces "It’s a girl!", the announcement doesn’t merely report neutral anatomy—it initiates a lifelong regulatory script shaping how that body becomes socially legible as a subject.',
    mechanism:
      'Against claims that *Gender Trouble* dissolved physical matter into pure talk, Butler clarifies that regulatory schemas produce the *domain of intelligible bodies* while casting non-conforming lives into an uninhabitable "abject" zone; later, she grounds non-violent ethics in universal bodily *precarity* and differential *grievability*.',
    nuanceAndEdgeCases:
      'Distinguish *precariousness* (the shared existential vulnerability of every mortal embodied life) from *precarity* (the politically induced unequal distribution of exposure to injury, poverty, and state violence).',
    argueAndTeachPlaybook:
      'Pair Butler’s early question ("How do regulatory norms materialize sex?") with her late ethical question ("Whose life is framed as worthy of grief?").',
    linkedConceptIds: ['foucault-butler-power-performativity', 'derrida-iterability-context'],
    linkedSuiteIds: ['social-philosophy', 'political-philosophy', 'ethics'],
    primarySource: 'Judith Butler, Bodies That Matter (1993); Precarious Life (2004); Frames of War (2009)',
    recallAnchor: 'Norms materialize legible bodies and ration grievability; universal precariousness vs. politicized precarity.',
  },
  {
    id: 'fricker-epistemic-injustice',
    name: 'Fricker’s Testimonial & Hermeneutical Epistemic Injustice',
    tier: 'Basic',
    subfield: 'Genealogy, Deconstruction & Feminist Performativity',
    definition:
      'Miranda Fricker’s account of distinctively epistemic wrongs in which someone is harmed specifically in their capacity as a knower through identity-prejudicial credibility deficits or structural gaps in shared interpretive concepts.',
    intuitiveAnalogy:
      'A brilliant engineer whose warning is ignored in a meeting until a male colleague repeats the exact same point suffers testimonial injustice; a victim unable to name workplace harassment before the term was coined suffers hermeneutical injustice.',
    mechanism:
      '*Testimonial injustice* arises when identity prejudice deflates a speaker’s credibility (degrading them from informant to mere passive source of clues); *hermeneutical injustice* stems from unequal social participation creating lacunae in collective interpretive resources that disadvantage marginalized knowers in making sense of their own experience.',
    nuanceAndEdgeCases:
      'Fricker contrasts structural *prejudicial* deflation with innocent factual mistakes and later examines whether *credibility excess* constitutes a distinct epistemic injustice or contributes indirectly to marginalization; Kristie Dotson adds *testimonial smothering* and *contributory injustice*.',
    argueAndTeachPlaybook:
      'Always test learners on the difference: testimonial injustice = *individual prejudice targeting credibility*; hermeneutical injustice = *structural gap in shared conceptual vocabulary*.',
    linkedConceptIds: ['fraser-honneth-recognition', 'haslanger-ameliorative-inquiry'],
    linkedSuiteIds: ['social-philosophy', 'epistemology', 'emerging-philosophy'],
    primarySource: 'Miranda Fricker, Epistemic Injustice: Power and the Ethics of Knowing (2007)',
    recallAnchor: 'Wronged as a knower: credibility deficit via prejudice (testimonial) or missing shared concepts (hermeneutical).',
  },
  {
    id: 'haslanger-ameliorative-inquiry',
    name: 'Haslanger’s Ameliorative Inquiry & Social Construction',
    tier: 'Intermediate',
    subfield: 'Genealogy, Deconstruction & Feminist Performativity',
    definition:
      'Sally Haslanger’s three-way methodological taxonomy—separating conceptual, descriptive, and *ameliorative* projects—analyzing gender and race as hierarchical social-structural positions rather than biological essences.',
    intuitiveAnalogy:
      'Instead of merely asking how dictionaries currently use the word "family" (conceptual) or what households share statistically (descriptive), an ameliorative theorist asks what concept of family best promotes care and justice.',
    mechanism:
      'Whereas conceptual inquiry probes our intuitive folk concepts and descriptive inquiry maps objective kinds picked out by current usage, *ameliorative* analysis asks what purpose our concept ought to serve—defining "woman" and "race" around observed/presumed bodily markers that subordinate or privilege within social structures.',
    nuanceAndEdgeCases:
      'Haslanger reconciles real social existence with anti-essentialism: social structures are mind-dependent in origin yet fiercely real in causal consequences ("social construction does not mean unreal or easily wished away").',
    argueAndTeachPlaybook:
      'Contrast Butler (genealogical deconstruction of "woman") with Haslanger (ameliorative structural definition of "woman" for political critique and coalition).',
    linkedConceptIds: ['fricker-epistemic-injustice', 'foucault-butler-power-performativity'],
    linkedSuiteIds: ['social-philosophy', 'emerging-philosophy', 'political-philosophy'],
    primarySource: 'Sally Haslanger, "Gender and Race: (What) Are They?" (Noûs, 2000); Resisting Reality (2012)',
    recallAnchor: 'Conceptual (what we think) vs. Descriptive (what tracks kinds) vs. Ameliorative (what concept serves justice).',
  },
  {
    id: 'quine-indeterminacy-gavagai',
    name: 'Radical Translation, Gavagai & Underdetermination vs. Indeterminacy',
    tier: 'Intermediate',
    subfield: 'Radical Translation, Interpretation & Anti-Skepticism',
    definition:
      'Quine’s thought experiment demonstrating that all observable verbal dispositions to assent and dissent fail to uniquely determine a single translation manual between unfamiliar languages.',
    intuitiveAnalogy:
      'Seeing a rabbit dart past while a native shouts "Gavagai!" leaves three rival field manuals equally consistent with every possible stimulus test: "rabbit," "undetached rabbit part," or "temporal rabbit-stage."',
    mechanism:
      'Because fixing whether "Gavagai" refers to whole objects or undetached parts requires simultaneously fixing native identity predicates, plurals, and quantifiers (*analytical hypotheses*), distinct manuals stay empirically equivalent yet mutually incompatible—going *beyond* normal scientific underdetermination because there is no hidden fact of the matter to discover.',
    nuanceAndEdgeCases:
      'Crucial subtle distinction: *underdetermination of physics* assumes a real physical fact even if evidence underdetermines rival theories; Quine insists *indeterminacy of translation* means no semantic fact of the matter exists above behavioral dispositions.',
    argueAndTeachPlaybook:
      'Hammer the distinction between *empirical underdetermination* (physics still has a truth) and *Quinean semantic indeterminacy* (rival manuals are equally "correct" without a secret fact).',
    linkedConceptIds: ['quine-holism-naturalism', 'davidson-coherence-charity'],
    linkedSuiteIds: ['epistemology', 'philosophy-of-science'],
    primarySource: 'W.V.O. Quine, Word and Object (1960), Ch. 2; "On the Reasons for Indeterminacy of Translation" (1970)',
    recallAnchor: 'Analytical hypotheses trade off nouns and quantifiers—making reference inscrutable with no hidden semantic fact.',
  },
  {
    id: 'davidson-coherence-charity',
    name: 'Davidson’s Radical Interpretation, T-Sentences & Triangulation',
    tier: 'Advanced',
    subfield: 'Radical Translation, Interpretation & Anti-Skepticism',
    definition:
      'Donald Davidson’s program inverting Tarski’s truth definition to build a compositional theory of meaning from observable holding-true attitudes via the Principle of Charity and interpersonal triangulation.',
    intuitiveAnalogy:
      'Two observers tracking a shared moving bird: only because speaker, interpreter, and shared external object form a triangle can words lock onto determinate worldly causes.',
    mechanism:
      'Because belief and meaning co-vary (if Kurt says "Es regnet" when it’s sunny, maybe he means something else OR holds false beliefs), Davidson holds beliefs largely true by *Charity* to solve for meaning via Tarskian T-sentences ("\'Es regnet\' is true-in-German iff it is raining"); external triangulation then fixes the distal stimulus as shared cause and object of thought.',
    nuanceAndEdgeCases:
      'Unlike Quine (who relies on proximal nerve-end *surface stimulations* leaving radical skepticism alive), Davidson ties meaning directly to *distal shared worldly events* ("A Coherence Theory of Truth and Knowledge", 1983), aiming to undercut global skepticism.',
    argueAndTeachPlaybook:
      'Draw the contrast triangle clearly: Quine stops at proximal nerve endings (allowing Gavagai relativity); Davidson locks onto distal external causes via charity + triangulation.',
    linkedConceptIds: ['davidson-third-dogma', 'quine-indeterminacy-gavagai'],
    linkedSuiteIds: ['epistemology', 'logic', 'philosophy-of-mind'],
    primarySource: 'Donald Davidson, Inquiries into Truth and Interpretation (1984); Subjective, Intersubjective, Objective (2001)',
    recallAnchor: 'Hold belief steady via Charity to solve for Tarskian meaning; triangulation anchors thought in shared distal causes.',
  },
  {
    id: 'davidson-third-dogma',
    name: 'Davidson’s Critique of Conceptual Schemes ("The Third Dogma")',
    tier: 'Expert',
    subfield: 'Radical Translation, Interpretation & Anti-Skepticism',
    definition:
      'Donald Davidson’s refutation of radical conceptual relativism arguing that the very dualism between an organizing conceptual scheme and unconceptualized empirical content is an incoherent "third dogma" of empiricism.',
    intuitiveAnalogy:
      'To claim two languages organize the world through totally untranslatable conceptual schemes is like claiming two maps describe completely different worlds while having zero shared coordinates to verify they even refer to space.',
    mechanism:
      'Either a purported alternative language is translatable into ours (meaning its scheme is not radically alien) or it is utterly untranslatable—in which case we lack any grounds for recognizing those noises or marks as a *language* expressing beliefs and concepts at all.',
    nuanceAndEdgeCases:
      'Davidson does not claim everyone holds identical beliefs or values; he argues local conceptual differences are intelligible *only* against a massive background of shared truth and basic rationality.',
    argueAndTeachPlaybook:
      'Connect the three dogmas cleanly: Dogmas 1 & 2 (Quine: analytic/synthetic + reductionism) → Dogma 3 (Davidson: scheme vs. unconceptualized content).',
    linkedConceptIds: ['davidson-coherence-charity', 'quine-holism-naturalism', 'mcdowell-second-nature'],
    linkedSuiteIds: ['epistemology', 'philosophy-of-science'],
    primarySource: 'Donald Davidson, "On the Very Idea of a Conceptual Scheme" (1974)',
    recallAnchor: 'Incommensurable "untranslatable languages" are self-undermining: recognizing speech presupposes charity.',
  },
  {
    id: 'putnam-brains-vat',
    name: 'Putnam’s Brains-in-a-Vat Semantic Refutation of Skepticism',
    tier: 'Advanced',
    subfield: 'Radical Translation, Interpretation & Anti-Skepticism',
    definition:
      'Hilary Putnam’s externalist anti-skeptical proof arguing that the hypothesis "We are always-envatted brains in a vat" is necessarily false or self-refuting because envatted brains cannot causally refer to real vats.',
    intuitiveAnalogy:
      'An ant crawling across sand accidentally traces Winston Churchill’s profile—yet the line isn’t a *picture* of Churchill because the ant had zero causal contact with Churchill.',
    mechanism:
      'By causal constraints on reference ("magical theories of reference fail"), if we *were* always brains in a vat, our word "vat" would refer to vat-images or simulation registers inside the computer—making the sentence "We are brains in a vat" false in vat-English; and if we are not envatted, it is false in normal English.',
    nuanceAndEdgeCases:
      'Notice the crucial limitation: the argument works against *always-envatted* brains (never having touched real brains or vats), NOT against someone kidnapped and envatted last night while retaining prior causal reference!',
    argueAndTeachPlaybook:
      'Always test learners with the "kidnapped last night" edge case—that isolates the exact causal-reference premise doing the heavy lifting in Putnam’s proof.',
    linkedConceptIds: ['putnam-twin-earth-externalism', 'wittgenstein-hinge-certainty'],
    linkedSuiteIds: ['epistemology', 'philosophy-of-mind', 'emerging-philosophy'],
    primarySource: 'Hilary Putnam, Reason, Truth and History (1981), Ch. 1',
    recallAnchor: 'Envatted words refer to simulated pixels, not flesh vats—making "I am always a BIV" self-refuting.',
  },
  {
    id: 'wittgenstein-hinge-certainty',
    name: 'Wittgenstein’s On Certainty & Riverbed Hinge Epistemology',
    tier: 'Advanced',
    subfield: 'Radical Translation, Interpretation & Anti-Skepticism',
    definition:
      'Late Wittgenstein’s response to G.E. Moore and Cartesian skepticism showing that foundational empirical certainties act as non-epistemic rules or "hinges" exempt from justification or doubt.',
    intuitiveAnalogy:
      'A river’s moving water (changing empirical beliefs) and its hardened riverbed (hinge propositions): while riverbeds can shift slowly over centuries, at any moment the bank channels what counts as normal flow.',
    mechanism:
      'Moore erred by claiming "I *know* here is a hand" as an ordinary empirical triumph; Wittgenstein shows "know" and "doubt" make sense only *inside* a language-game anchored by ungrounded acting certainties—if you doubt whether your hands exist, no piece of evidence could be more certain than what you doubted.',
    nuanceAndEdgeCases:
      'Contemporary hinge epistemologists (Crispin Wright, Annalisa Coliva, Duncan Pritchard) debate whether hinge commitments count as non-propositional rules, unearned *entitlements*, or arational animal commitments.',
    argueAndTeachPlaybook:
      'Clarify why Wittgenstein rejects *both* Moore’s "I know!" and the skeptic’s "You don’t know!": both assume hinge rules sit at the same evidential level as empirical hypotheses.',
    linkedConceptIds: ['wittgenstein-aspect-seeing', 'putnam-brains-vat'],
    linkedSuiteIds: ['epistemology'],
    primarySource: 'Ludwig Wittgenstein, On Certainty (1969), §§94–99, 115, 341–344',
    recallAnchor: 'Doubting hinges breaks the yardstick itself; Moorean truisms are rules of the riverbed, not proven facts.',
  },
  {
    id: 'quine-ontological-commitment',
    name: 'Quine’s Criterion of Ontological Commitment ("To Be Is to Be the Value of a Variable")',
    tier: 'Basic',
    subfield: 'Analytic Metaphysics, Modality & Post-Analytic Synthesis',
    definition:
      'Quine’s famous logical test for settling what entities a theory commits us to exist, replacing Plato’s Beard puzzles about non-existent things like Pegasus with first-order quantification.',
    intuitiveAnalogy:
      'When you say "Pegasus does not exist," you are not admitting a ghostly flying horse into an exotic "subsistence" waiting room—you simply state that nothing in the universe *pegasizes*.',
    mechanism:
      'By regimenting theories into canonical first-order predicate logic and applying Russellian paraphrase to singular names, ontological commitment shows up strictly in the bound variables ("∃x Px") required for the theory’s sentences to come out true—including abstract sets if indispensable to physics.',
    nuanceAndEdgeCases:
      'This directly launched the Quine-Putnam *Indispensability Argument* for mathematical Platonism: because best physics quantifies irreducibly over real numbers and functions, naturalists must accept mathematical objects into ontology.',
    argueAndTeachPlaybook:
      'Remind students that "To be is to be the value of a variable" is NOT an answer to what exists—it is a rule for *reading off what a given theory claims exists*.',
    linkedConceptIds: ['quine-holism-naturalism', 'strawson-descriptive-metaphysics'],
    linkedSuiteIds: ['metaphysics', 'logic', 'emerging-philosophy'],
    primarySource: 'W.V.O. Quine, "On What There Is" (1948)',
    recallAnchor: 'Predicates carry zero ontological cost; existential quantifiers ("there is an x...") pay the ontological bill.',
  },
  {
    id: 'strawson-descriptive-metaphysics',
    name: 'Strawson’s Individuals: Basic Particulars & No-Space World',
    tier: 'Advanced',
    subfield: 'Analytic Metaphysics, Modality & Post-Analytic Synthesis',
    definition:
      'P.F. Strawson’s Kantian-analytic argument in *Individuals* establishing that material bodies and persons are conceptually "basic particulars" anchoring objective reference and self-ascription.',
    intuitiveAnalogy:
      'Try navigating an exclusively auditory "No-Space World" of pure sounds: without stable spatial landmarks or bodies, distinguishing "the same sound returning" from "a qualitatively identical new sound" breaks down.',
    mechanism:
      'Because re-identifying particulars over time requires a unified spatiotemporal framework, three-dimensional enduring bodies are prior to momentary private experiences; similarly, *persons* are primitive concepts to whom both M-predicates (height, weight) and P-predicates (pain, belief) apply—blocking Cartesian "pure ego" theories because ascribing P-predicates to oneself presupposes being able to ascribe them to others.',
    nuanceAndEdgeCases:
      'Notice the anti-Cartesian P-predicate argument: you cannot even grasp what "I am in pain" means unless you have public criteria for recognizing when *another* person is in pain.',
    argueAndTeachPlaybook:
      'Link Strawson’s P-predicates directly to Wittgenstein’s Private Language Argument—both prove mental concepts must bridge self and other simultaneously.',
    linkedConceptIds: ['strawson-referring-presupposition', 'wittgenstein-use-rules-private'],
    linkedSuiteIds: ['metaphysics', 'philosophy-of-mind', 'western-philosophy'],
    primarySource: 'P.F. Strawson, Individuals: An Essay in Descriptive Metaphysics (1959), Chs. 1–3',
    recallAnchor: 'Material bodies anchor re-identification; persons are primitive bearers of both bodily M- and mental P-predicates.',
  },
  {
    id: 'lewis-modal-realism-counterparts',
    name: 'David Lewis’s Modal Realism, Counterpart Theory & Humean Supervenience',
    tier: 'Expert',
    subfield: 'Analytic Metaphysics, Modality & Post-Analytic Synthesis',
    definition:
      'David Lewis’s systematic metaphysical program combining concrete possible worlds (modal realism), non-rigid cross-world similarity (counterpart theory), and the mosaic picture of local qualities without hidden necessary connections.',
    intuitiveAnalogy:
      'Like a massive mosaic wall made solely of tiny individual colored tiles: every pattern, law of nature, chance, and counterfactual emerges globally from local pixel arrangements without spooky cosmic glue binding tiles together.',
    mechanism:
      'Treating worlds as concrete mereological sums reduces modality ("possibly P" = true at some world) cleanly to ordinary quantification, justified by vast theoretical utility ("philosophers’ paradise"); meanwhile, *Humean supervenience* denies fundamental non-local necessary connections, grounding laws in the Best System balancing simplicity and strength.',
    nuanceAndEdgeCases:
      'Lewis’s Counterpart Theory clashes sharply with Kripke’s transworld identity: for Lewis, because similarity depends on context, an object’s *essential properties* vary according to how we describe it ("inconstancy of *de re* modality").',
    argueAndTeachPlaybook:
      'Put Lewis and Kripke side by side: Kripke treats worlds as abstract ways our world might have been ("stipulated, not viewed through a telescope"); Lewis treats them as concrete disconnected universes.',
    linkedConceptIds: ['kripke-rigidity-necessity', 'kripke-essentialism-zombies'],
    linkedSuiteIds: ['metaphysics', 'logic', 'philosophy-of-science'],
    primarySource: 'David K. Lewis, Counterfactuals (1973); On the Plurality of Worlds (1986)',
    recallAnchor: 'Possible worlds = concrete islands; "actual" = indexical; laws = Best System summary of the Humean mosaic.',
  },
  {
    id: 'kripke-essentialism-zombies',
    name: 'Kripke’s Essentialism of Origin & Anti-Physicalist Modal Argument',
    tier: 'Advanced',
    subfield: 'Analytic Metaphysics, Modality & Post-Analytic Synthesis',
    definition:
      'Saul Kripke’s defense of *de re* essentialism (origins, material constitution, natural kinds) and his asymmetric modal refutation of mind-brain type identity in Lecture III of *Naming and Necessity*.',
    intuitiveAnalogy:
      'You can imagine feeling *heat* sensations without molecular motion (say, Martian nerves wired differently), so heat-appearance separates from heat itself; but feeling *pain* without pain-feeling is impossible—pain’s essence *is* how it feels.',
    mechanism:
      'If Pain = C-fiber firing were a necessary a posteriori identity like Heat = molecular motion, the apparent contingency of C-fibers without pain (or pain without C-fibers) would need explaining away via an *epistemic counterpart*—a qualitative appearance distinct from the referent; since pain *is* its qualitative feel, appearance and reality coincide, leaving genuine metaphysical contingency.',
    nuanceAndEdgeCases:
      'This 1972 argument directly prefigured David Chalmers’s 1996 conceivability/zombie argument against physicalism.',
    argueAndTeachPlaybook:
      'Walk students through the exact asymmetry: "Heat" fixes reference via contingent appearance (warm sensation), whereas "Pain" picks out its referent rigidly by its essential qualitative feel.',
    linkedConceptIds: ['kripke-rigidity-necessity', 'lewis-modal-realism-counterparts'],
    linkedSuiteIds: ['consciousness-studies', 'philosophy-of-mind', 'metaphysics'],
    primarySource: 'Saul Kripke, Naming and Necessity (1980), Lecture III',
    recallAnchor: 'Heat has a contingent sensory shell we can peel away; pain’s feel *is* pain, blocking the physicalist analogy.',
  },
  {
    id: 'davidson-anomalous-monism',
    name: 'Davidson’s Anomalous Monism & Mental Causation Triad',
    tier: 'Advanced',
    subfield: 'Analytic Metaphysics, Modality & Post-Analytic Synthesis',
    definition:
      'Donald Davidson’s synthesis reconciling physicalism with irreducibly normative rationality by combining mental-physical causal interaction, the nomological character of causality, and the anomalism of the mental.',
    intuitiveAnalogy:
      'Every individual thunderstorm is identical to a specific physical distribution of air molecules, yet meteorology has no strict exceptionless law correlating "thunderstorm" as a folk concept with exact quantum trajectories.',
    mechanism:
      'Because causal relations hold between concrete *events* independently of how we describe them, while strict exceptionless laws exist only in closed physical vocabulary, mental events interact causally with physical events (being token-identical to physical events) *without* psychophysical bridge laws.',
    nuanceAndEdgeCases:
      'Jaegwon Kim launched the classic *epiphenomenalism* objection: if an event causes another solely *in virtue of* its physical properties under physical laws, its mental description looks causally irrelevant.',
    argueAndTeachPlaybook:
      'Write Davidson’s three individually plausible, apparently conflicting premises on the board and show how *token identity* resolves the triad.',
    linkedConceptIds: ['kim-causal-exclusion', 'davidson-coherence-charity'],
    linkedSuiteIds: ['philosophy-of-mind', 'metaphysics'],
    primarySource: 'Donald Davidson, "Mental Events" (1970), in Essays on Actions and Events',
    recallAnchor: 'Token-identical to physical events, type-anomalous due to rational charity—triggering Kim’s causal worries.',
  },
  {
    id: 'kim-causal-exclusion',
    name: 'Jaegwon Kim’s Causal Exclusion & Supervenience Argument',
    tier: 'Expert',
    subfield: 'Analytic Metaphysics, Modality & Post-Analytic Synthesis',
    definition:
      'Jaegwon Kim’s dilemma pressing non-reductive physicalists (like functionalists and anomalous monists) either to reduce mental properties to physical realizers or accept mental epiphenomenalism.',
    intuitiveAnalogy:
      'If a bullet (physical brain state P₁) already suffices completely to shatter the glass (physical state P₂), invoking an irreducible non-physical "desire" floating on P₁ leaves the desire either redundant overdetermination or causally idle.',
    mechanism:
      'Combining (1) Physical Causal Closure (every physical effect has a sufficient physical cause), (2) Causal Exclusion (no event has two distinct sufficient causes absent rare overdetermination), and (3) Mind-Body Supervenience (mental state M₁ causes M₂ only by causing M₂’s subvenient physical base P₂), M₁’s putative causal role is preempted entirely by P₁.',
    nuanceAndEdgeCases:
      'Non-reductive physicalists reply via *proportionality* (Yablo: the crimson vs. red pigeon argument—macro causes fit better than hyper-specific micro causes) or *constitutive realization* (Shoemaker: subset of causal powers), denying distinctness of M₁ and P₁.',
    argueAndTeachPlaybook:
      'Draw Kim’s classic square diagram (M₁ → M₂ sitting above P₁ → P₂) so students see visually how causal closure collapses downward causation.',
    linkedConceptIds: ['davidson-anomalous-monism', 'sellars-manifest-scientific'],
    linkedSuiteIds: ['philosophy-of-mind', 'metaphysics', 'neurophilosophy'],
    primarySource: 'Jaegwon Kim, Mind in a Physical World (1998); Physicalism, or Something Near Enough (2005)',
    recallAnchor: 'Physical Closure + Exclusion + Supervenience squeeze non-reductive mental causation into epiphenomenalism.',
  },
  {
    id: 'nagel-view-from-nowhere',
    name: 'Nagel’s View from Nowhere & Subjective-Objective Polarity',
    tier: 'Intermediate',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    definition:
      'Thomas Nagel’s unifying framework diagnosing the deepest problems in consciousness, free will, knowledge, and ethics as irreducible clashes between the internal subjective perspective and an objective detached standpoint.',
    intuitiveAnalogy:
      'Stepping back to look at Earth from space reveals that every city is tiny—yet back at street level your own pain and love remain undeniably real and urgent.',
    mechanism:
      'Advancing objectivity peels away local subjective viewpoints ("what it is like to be a bat" resists physicalist flattening); in ethics, this produces a tension between *agent-neutral* reasons (anyone’s pain matters equally) and *agent-relative* reasons (special obligations to one’s own child or personal projects).',
    nuanceAndEdgeCases:
      'Unlike Parfit’s Reductionism or Rorty’s anti-realism, Nagel preserves an uneasy realism about *both* poles, warning against false reduction in either direction.',
    argueAndTeachPlaybook:
      'Use Nagel’s distinction between *agent-relative* and *agent-neutral* reasons to unify ethics, moral luck, and epistemology in one clear axis.',
    linkedConceptIds: ['williams-internal-reasons', 'parfit-triple-theory'],
    linkedSuiteIds: ['consciousness-studies', 'ethics', 'epistemology'],
    primarySource: 'Thomas Nagel, Mortal Questions (1979); The View from Nowhere (1986)',
    recallAnchor: 'Objective detachment cannot erase subjective perspective or agent-relative ties without self-mutilation.',
  },
  {
    id: 'parfit-fission-teletransportation',
    name: 'Parfit’s Branching Fission & Psychological Connectedness vs. Continuity',
    tier: 'Advanced',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    definition:
      'Derek Parfit’s sharp formal decomposition of Relation R into overlapping chains of *psychological continuity* versus direct *psychological connectedness*—proving numerical identity breaks under branching division without reducing survival value.',
    intuitiveAnalogy:
      'If an amoeba splits neatly into two healthy daughter amoebas, neither daughter *is* numerically identical to the original (identity is 1-to-1), yet the original didn’t truly "die"—its life continues along two branches.',
    mechanism:
      'Because identity is transitive and one-one (if A = B and A = C, then B = C, which fails when Left-Hemisphere-Twin ≠ Right-Hemisphere-Twin), "My Division" forces Parfit’s crucial conclusion: numerical identity cannot be what matters in survival—what matters is non-branching or branching Relation R, and survival comes in *degrees*.',
    nuanceAndEdgeCases:
      'David Lewis ("Survival and Identity", 1976) tries to rescue identity via four-dimensionalism (two pre-fission persons temporarily overlapped before splitting); Parfit counters that this makes ordinary concern absurdly depend on future surgical accidents.',
    argueAndTeachPlaybook:
      'Contrast *connectedness* (direct memory/character links, which hold in degrees over decades) with *continuity* (overlapping chains, all-or-nothing) before running the fission case.',
    linkedConceptIds: ['parfit-relation-r-nonidentity', 'parfit-triple-theory'],
    linkedSuiteIds: ['metaphysics', 'philosophy-of-mind', 'ethics'],
    primarySource: 'Derek Parfit, Reasons and Persons (1984), Chs. 10–12',
    recallAnchor: 'Double success ≠ death: branching fission proves Relation R matters while 1-to-1 identity fails.',
  },
  {
    id: 'quine-naturalized-epistemology',
    name: 'Epistemology Naturalized & Reciprocal Containment',
    tier: 'Intermediate',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    definition:
      'Quine’s proposal to abandon first-philosophy rational reconstruction of science in favor of studying how sensory stimulations empirically cause human theoretical beliefs.',
    intuitiveAnalogy:
      'Like Otto Neurath’s ship: you cannot haul the boat onto an absolute drydock of pure certainty—you must repair the hull planks while already floating at sea using the boat’s own beams.',
    mechanism:
      'Once Carnap’s translation of physical claims into sense-data fails, epistemology finds its place as a chapter of empirical psychology within natural science, exhibiting "reciprocal containment": science contains epistemology, while epistemology explains how sensory irritation projects science.',
    nuanceAndEdgeCases:
      'Jaegwon Kim (1988) objected that descriptive psychology strips epistemology of *normative* justification ("What makes belief justified?"); Quine replied in Pursuit of Truth (1990) that normativity survives instrumentally as engineering advice for truth-prediction.',
    argueAndTeachPlaybook:
      'Use Neurath’s boat plus Kim’s normativity objection to show both the power and the sharpest vulnerability of radical naturalism.',
    linkedConceptIds: ['quine-holism-naturalism', 'quine-web-revisability'],
    linkedSuiteIds: ['epistemology', 'philosophy-of-science', 'cognitive-science'],
    primarySource: 'W.V.O. Quine, "Epistemology Naturalized" (1969); Pursuit of Truth (1990)',
    recallAnchor: 'Neurath’s boat: epistemology becomes empirical psychology, raising Kim’s normativity challenge.',
  },
  {
    id: 'kripke-natural-kinds-epistemic',
    name: 'Natural Kind Rigidity & Reference-Fixing vs. Meaning-Giving',
    tier: 'Intermediate',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    definition:
      'Kripke’s extension of rigid designation from proper names to natural-kind terms ("gold," "water," "tiger") and his crucial separation between fixing a term’s reference and giving its synonym.',
    intuitiveAnalogy:
      'Pointing at a metallic rock saying "Gold is whatever substance has the internal nature of these yellow samples": even if fools’ gold fools our eyes or genuine gold turns blue under weird lighting, "gold" rigidly tracks atomic number 79.',
    mechanism:
      'Phenomenal traits ("colorless, odorless liquid in lakes") merely *fix reference* contingently in the actual world rather than defining the kind; empirical science then discovers the kind’s necessary internal essence (H₂O), yielding necessary a posteriori identities.',
    nuanceAndEdgeCases:
      'Even if we later discovered tigers had three legs or weren’t mammals due to deceptive appearance, Kripke distinguishes discovering cats are robots (cats turn out not to be animals) from imagining unicorns (which fail metaphysical individuation because myth specifies no real biological essence).',
    argueAndTeachPlaybook:
      'Drill the golden rule: "Reference-fixer = contingent guide on Earth; Rigid designator = invariant track across possible worlds."',
    linkedConceptIds: ['kripke-rigidity-necessity', 'putnam-twin-earth-externalism'],
    linkedSuiteIds: ['metaphysics', 'philosophy-of-science', 'logic'],
    primarySource: 'Saul Kripke, Naming and Necessity (1980), Lecture III',
    recallAnchor: 'Surface traits fix reference; hidden micro-structure gives necessary essence across worlds.',
  },
  {
    id: 'burge-social-externalism',
    name: 'Tyler Burge’s Social Anti-Individualism (Arthritis Case)',
    tier: 'Advanced',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    definition:
      'Tyler Burge’s argument that intentional mental states (even thoughts framed with non-natural-kind terms like "arthritis" or "sofa") are individuated partly by the speaker’s socio-linguistic community norms.',
    intuitiveAnalogy:
      'A patient telling his doctor "I have arthritis in my thigh" has a *false belief about arthritis* in English—yet an identical twin with identical brain history in a counterfactual town where "arthritis" covers any rheumatoid ailment holds a *true belief about tharthritis*.',
    mechanism:
      'Because deference to expert communal usage determines which concept a speaker’s utterance and thought deploy, holding physical brain molecules and internal life constant while altering only social-linguistic practice flips the truth-conditions and content of the subject’s mental state.',
    nuanceAndEdgeCases:
      'Burge extends Putnam’s physical externalism beyond chemical essences to everyday medical, legal, and artifactual vocabulary, proving psychological individualism fails even for non-scientific concepts.',
    argueAndTeachPlaybook:
      'Contrast Putnam (swap H₂O for XYZ) with Burge (keep physical body identical, swap only English dictionary conventions).',
    linkedConceptIds: ['putnam-twin-earth-externalism', 'wittgenstein-use-rules-private'],
    linkedSuiteIds: ['philosophy-of-mind', 'social-philosophy', 'epistemology'],
    primarySource: 'Tyler Burge, "Individualism and the Mental" (Midwest Studies in Philosophy, 1979)',
    recallAnchor: 'Identical brain + altered community usage = different belief content ("arthritis" vs. "tharthritis").',
  },
  {
    id: 'parfit-nonidentity-repugnant',
    name: 'Mere Addition Paradox, Repugnant Conclusion & Theory X',
    tier: 'Expert',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    definition:
      'Derek Parfit’s formal impasse in population axiology demonstrating how innocuous welfare comparisons combine to endorse enormous populations of barely-worth-living lives (Population Z) over smaller flourishing worlds (Population A).',
    intuitiveAnalogy:
      'Adding an extra neighborhood of moderately happy newcomers without hurting anyone seems benign ("Mere Addition")—yet repeating harmless averaging and leveling steps eventually replaces Mozart’s Vienna with trillions living solely on "muzak and potatoes."',
    mechanism:
      'Total Utilitarianism yields Z directly; Average Utilitarianism fails by condemning adding happy lives below a high average ("hellish world" objections); and Parfit’s Mere Addition Paradox exposes an intransitivity or value-collapse across A → A+ → B → Z that leaves ethics searching for an elusive "Theory X."',
    nuanceAndEdgeCases:
      'Later population axiologists (Gustaf Arrhenius) formalized this into impossibility theorems proving *no* population axiology satisfies every plausible intuitive desideratum simultaneously.',
    argueAndTeachPlaybook:
      'Walk step-by-step from A (100 bliss) to A+ (100 bliss + 100 pretty good) to B (200 slightly better than A+ average) so students feel the paradox grip before reaching Z.',
    linkedConceptIds: ['parfit-relation-r-nonidentity', 'parfit-triple-theory'],
    linkedSuiteIds: ['axiology', 'ethics', 'emerging-philosophy'],
    primarySource: 'Derek Parfit, Reasons and Persons (1984), Part IV, Chs. 17–19',
    recallAnchor: 'Totalism hits Z (muzak & potatoes); Averagism rejects happy additions; Mere Addition traps every simple fix.',
  },
  {
    id: 'habermas-system-colonization',
    name: 'System Steering Media & Pathologies of Lifeworld Colonization',
    tier: 'Intermediate',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    definition:
      'Habermas’s two-level social theory diagnosing modern alienation not as instrumental reason *per se*, but as the intrusion of non-linguistic system media (money and administrative power) into symbolic lifeworld spheres.',
    intuitiveAnalogy:
      'Efficiency metrics work wonderfully inside a factory supply chain (system), yet treating family care, classroom mentoring, or friendships purely as billable KPIs hollows out trust and meaning (colonization).',
    mechanism:
      'Modernity profitably uncouples complex economic and bureaucratic systems from consensus-heavy lifeworld talk; pathology strikes only when monetized or juridified imperatives replace communicative understanding in education, law, health, and culture—causing loss of meaning, anomie, and psychopathology.',
    nuanceAndEdgeCases:
      'Unlike Adorno & Horkheimer’s bleak *Dialectic of Enlightenment*, Habermas affirms system complexity as socially necessary so long as democratic lifeworld institutions bound and steer it.',
    argueAndTeachPlaybook:
      'Use "juridification of the family or school" as the textbook concrete case of colonization: turning everyday trust disputes into adversarial legal claims.',
    linkedConceptIds: ['habermas-communicative-lifeworld', 'habermas-discourse-co-originality'],
    linkedSuiteIds: ['social-philosophy', 'political-philosophy'],
    primarySource: 'Jürgen Habermas, The Theory of Communicative Action, Vol. 2 (1981/1987)',
    recallAnchor: 'Uncoupling helps scale; colonization harms meaning when money/bureaucracy replace communicative reasons.',
  },
  {
    id: 'foucault-repressive-biopower',
    name: 'Critique of the Repressive Hypothesis & Scientia Sexualis',
    tier: 'Intermediate',
    subfield: 'Genealogy, Deconstruction & Feminist Performativity',
    definition:
      'Foucault’s counter-history arguing modern Western society did not silence sexuality from the seventeenth century onward, but multiplied incitements to confess, classify, and medically police sex as the secret truth of identity.',
    intuitiveAnalogy:
      'Rather than locking sex in a silent closet, Victorian medicine, psychiatry, demography, and pedagogy built endless clinics, questionnaires, and taxonomy charts demanding everyone speak endlessly about desire.',
    mechanism:
      'Power shifted from juridical prohibition ("sovereign taking of life") toward *scientia sexualis*—linking pastoral confession with psychiatric expertise—so categorizing "the homosexual" as a psychological species paradoxically both policed bodies and created sites for "reverse discourse" resistance.',
    nuanceAndEdgeCases:
      'Foucault never denies censorship occurred; he denies *repression* is the primary engine of modern power, showing instead how proliferation of discourse binds truth to identity.',
    argueAndTeachPlaybook:
      'Highlight Foucault’s famous contrast: pre-modern law punished forbidden *acts* ("sodomy"); 19th-century psychiatry invented a whole *personage/species* ("the homosexual").',
    linkedConceptIds: ['foucault-butler-power-performativity', 'foucault-governmentality-self'],
    linkedSuiteIds: ['social-philosophy', 'applied-philosophy'],
    primarySource: 'Michel Foucault, The History of Sexuality, Vol. 1 (1976), Parts 1–4',
    recallAnchor: 'Modern power didn’t silence sex—it made you confess it as your inner species identity.',
  },
  {
    id: 'davidson-swampman-externalism',
    name: 'Davidson’s Swampman & Non-Observational First-Person Authority',
    tier: 'Expert',
    subfield: 'Radical Translation, Interpretation & Anti-Skepticism',
    definition:
      'Donald Davidson’s lightning-bolt doppelgänger thought experiment separating pure causal-historical semantics from his own interpersonal triangulation account of meaning and self-knowledge.',
    intuitiveAnalogy:
      'Lightning strikes a swamp log and instantaneously assembles a molecule-for-molecule replica of Davidson walking back to Berkeley: though identical internally, Swampman has zero past causal history with Davidson’s friends or words.',
    mechanism:
      'Davidson argues Swampman initially fails to mean "Davidson’s friends" when uttering their names because he lacks any causal-historical interactions connecting his words to shared distal objects via triangulation; meanwhile, real speakers possess asymmetric *first-person authority* not because of private Cartesian peeking, but because an interpreter must assume speakers normally know what their own words mean.',
    nuanceAndEdgeCases:
      'Contrast Swampman’s strict historicism with Fodor’s or Millikan’s teleosemantics (where Swampman also lacks evolutionary proper functions) versus internalist narrow-content defenders who insist Swampman thinks identically to Davidson.',
    argueAndTeachPlaybook:
      'Use Swampman to test every student’s intuition about whether mental content lives inside brain wiring or requires historical world-anchoring.',
    linkedConceptIds: ['davidson-coherence-charity', 'putnam-twin-earth-externalism'],
    linkedSuiteIds: ['philosophy-of-mind', 'epistemology'],
    primarySource: 'Donald Davidson, "Knowing One’s Own Mind" (1987)',
    recallAnchor: 'Same molecules, zero history: Swampman lacks determinate reference until triangulating with world and peers.',
  },
  {
    id: 'stroud-skepticism-transcendental',
    name: 'Barry Stroud on Philosophical Skepticism & Transcendental Arguments',
    tier: 'Expert',
    subfield: 'Radical Translation, Interpretation & Anti-Skepticism',
    definition:
      'Barry Stroud’s influential critique showing why externalist, ordinary-language, and Kantian transcendental replies struggle to defeat Cartesian skepticism without sneaking verificationism back in.',
    intuitiveAnalogy:
      'Pointing out that "in everyday life we say I know my car is parked outside" fails to silence the skeptic, just like pointing out a ship’s captain ignores relativity doesn’t refute Einstein—everyday assertions operate under practical standards that suspend Cartesian dream doubts.',
    mechanism:
      'Stroud’s 1968 dilemma against *transcendental arguments* proves that showing "We must *believe* or *treat* outer objects as persisting in order to have experience" only reveals conditions of our *thought*—bridging from "we must believe P" to "P is actually true" secretly relies on a verificationist bridge premise.',
    nuanceAndEdgeCases:
      'Stroud’s critique pushed later epistemologists (Davidson, McDowell, Williamson) toward *diagnostic* or *externalist* strategies that refuse the Cartesian starting point rather than trying to prove external reality from pure inner appearances.',
    argueAndTeachPlaybook:
      'Summarize Stroud’s dilemma in one crisp move: "From *we must think P* to *P is true* requires verificationism—which begs the question against realism."',
    linkedConceptIds: ['wittgenstein-hinge-certainty', 'putnam-brains-vat'],
    linkedSuiteIds: ['epistemology', 'western-philosophy'],
    primarySource: 'Barry Stroud, "Transcendental Arguments" (1968); The Significance of Philosophical Skepticism (1984)',
    recallAnchor: 'Everyday standards can’t refute Cartesian doubt; transcendental proofs need a hidden verificationist bridge.',
  },
  {
    id: 'quine-stimulus-analyticity',
    name: 'Observation Sentences, Stimulus Meaning & Stimulus-Analyticity',
    tier: 'Advanced',
    subfield: 'Radical Translation, Interpretation & Anti-Skepticism',
    definition:
      'Quine’s constructive behavioral vocabulary in *Word and Object* replacing intensional meanings with sensory-triggered assent/dissent patterns across speakers of a linguistic community.',
    intuitiveAnalogy:
      'Think of "Red!" or "It’s raining" as an entry-gate sensor wired close to human retinas: almost every competent speaker gives the exact same yes/no verdict on the spot without checking theoretical manuals.',
    mechanism:
      'The *stimulus meaning* of an occasion sentence consists of ordered pairs of stimulation patterns prompting assent vs. dissent; sentences assented to under *every* stimulation by almost every speaker count as *stimulus-analytic* ("No bachelor is married"), reconstructing an empirical shadow of analyticity without reviving the Two Dogmas’ supernatural boundary.',
    nuanceAndEdgeCases:
      'Notice the crucial limitation: stimulus-analyticity cannot distinguish trivial conventional definitions ("bachelors are unmarried") from universally obvious empirical truisms ("there have been black dogs")—preserving Quine’s holism.',
    argueAndTeachPlaybook:
      'Use "There have been black dogs" to show why Quine’s behavioral reconstruction deliberately blurs the old analytic/synthetic line.',
    linkedConceptIds: ['quine-indeterminacy-gavagai', 'quine-holism-naturalism'],
    linkedSuiteIds: ['epistemology', 'cognitive-science'],
    primarySource: 'W.V.O. Quine, Word and Object (1960), §§9–14',
    recallAnchor: 'Stimulus-analyticity unites "unmarried bachelors" and "black dogs"—preserving holism behaviorally.',
  },
  {
    id: 'marcus-kripke-de-re-modality',
    name: 'Marcus, Kripke & Quantified Modal Logic Against Quine’s Essentialism Critique',
    tier: 'Advanced',
    subfield: 'Analytic Metaphysics, Modality & Post-Analytic Synthesis',
    definition:
      'The formal and philosophical vindication of *de re* modality ("Cicero is necessarily human") against Quine’s argument that quantifying into modal contexts collapses into incoherent "Aristotelian essentialism."',
    intuitiveAnalogy:
      'Quine argued that "9 is necessarily > 7" turns false if you rename 9 as "the number of planets"—proving necessity attaches only to ways of describing things, not things themselves. Marcus and Kripke replied: names pick out objects rigidly, not descriptions!',
    mechanism:
      'By distinguishing rigid names/variables (assigned the *same* object across possible worlds in Kripke semantics) from non-rigid definite descriptions (whose denotation shifts across worlds), Barcan Marcus (1947/1961) and Kripke (1963/1980) showed Quine’s "cycling mathematician" puzzle trades on a scope fallacy between *de dicto* and *de re* readings.',
    nuanceAndEdgeCases:
      'Instead of fearing Quine’s label "Aristotelian essentialism," Kripke embraced *de re* metaphysical essence openly—sparking the entire revival of contemporary metaphysics and metametaphysics.',
    argueAndTeachPlaybook:
      'Run Quine’s classic "9 vs. number of planets" paradox on the board, then resolve it immediately via Russellian scope + Kripkean rigidity.',
    linkedConceptIds: ['kripke-rigidity-necessity', 'kripke-essentialism-zombies', 'quine-ontological-commitment'],
    linkedSuiteIds: ['logic', 'metaphysics'],
    primarySource: 'Ruth Barcan Marcus, "Modalities and Intensional Languages" (1961); Kripke (1963, 1980)',
    recallAnchor: 'Scope + rigidity defeat Quine’s number-of-planets puzzle, liberating quantified modal logic.',
  },
];
