import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
  TeachingScript,
} from '../../../types/philosophy';

export const addedChains: ConceptualChain[] = [
  {
    id: 'chain-pittsburgh-oxford-epist',
    title: 'From Sellars’s Space of Reasons to Inferentialism & Knowledge First',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    arcSummary:
      'Traces how Sellars’s attack on raw empirical Foundations branched into Pittsburgh conceptualist inferentialism (McDowell, Brandom) and Oxford’s factive Knowledge-First inversion (Williamson).',
    synthesisTakeaway:
      'Rejecting non-conceptual sense-data forces epistemology either deeper into social-conceptual reason-giving or outward into irreducible factive knowledge.',
    linkedConceptIds: [
      'sellars-given-space-reasons',
      'sellars-myth-of-jones',
      'mcdowell-second-nature',
      'brandom-inferentialism',
      'williamson-knowledge-first',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Dismantling the Given',
        thinkerOrText: 'Wilfrid Sellars, "Empiricism and the Philosophy of Mind" (1956)',
        claim: 'Sensory episodes cause dispositions without providing normative justification outside the logical space of reasons.',
        transitionWhy: 'Raises an acute puzzle: if sensation cannot justify beliefs, what keeps coherent talk tethered to reality?',
      },
      {
        stepNumber: 2,
        label: 'Coherentist Causal Detachment',
        thinkerOrText: 'Donald Davidson, "A Coherence Theory of Truth and Knowledge" (1983)',
        claim: 'Nothing can count as a reason for holding a belief except another belief; the world merely causes sensations.',
        transitionWhy: 'Critics warn this leaves rational thought "frictionless spinning in a void."',
      },
      {
        stepNumber: 3,
        label: 'Passive Conceptual Receptivity',
        thinkerOrText: 'John McDowell, Mind and World (1994)',
        claim: 'Conceptual capacities are already passively drawn into sensory receptivity itself via second-nature Bildung.',
        transitionWhy: 'Restores rational constraint while inspiring deeper analysis of how concepts get normative content.',
      },
      {
        stepNumber: 4,
        label: 'Deontic Scorekeeping Inferentialism',
        thinkerOrText: 'Robert Brandom, Making It Explicit (1994)',
        claim: 'Semantic content consists in social inferential commitments and entitlements tracked in giving and asking for reasons.',
        transitionWhy: 'Prompts realists to question whether social scorekeeping underplays objective truth-contact.',
      },
      {
        stepNumber: 5,
        label: 'Knowledge-First Inversion',
        thinkerOrText: 'Timothy Williamson, Knowledge and Its Limits (2000)',
        claim: 'Knowledge is the primitive factive mental state grounding evidence (E = K) and dismantling mental luminosity.',
        transitionWhy: 'Replaces internal belief-building with direct worldly epistemic contact.',
      },
    ],
  },
  {
    id: 'chain-ordinary-language-pragmatics',
    title: 'Use, Speech Acts, Implicature & Semantic Externalism',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    arcSummary:
      'Connects mid-century ordinary language pragmatics (Wittgenstein, Austin, Grice) with the externalist semantic revolution (Kripke, Putnam, Burge).',
    synthesisTakeaway:
      'Linguistic meaning resides neither in private mental pictures nor isolated sentences, but across public conventions, rational cooperation, and physical/social environments.',
    linkedConceptIds: [
      'wittgenstein-augustinian-ostension',
      'austin-speech-acts',
      'grice-implicature-meaning',
      'putnam-twin-earth-externalism',
      'burge-social-externalism',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Refuting the Name-Object Stencil',
        thinkerOrText: 'Ludwig Wittgenstein, Philosophical Investigations (1953), §§1–43',
        claim: 'Words act as diverse tools inside public language-games rather than labels attached to private mental objects.',
        transitionWhy: 'Invites a systematic taxonomy of what speakers actually *do* with words.',
      },
      {
        stepNumber: 2,
        label: 'Illocutionary Speech Acts',
        thinkerOrText: 'J.L. Austin, How to Do Things with Words (1962)',
        claim: 'Utterances execute conventional illocutionary acts (promising, warning) distinct from propositional sense and causal perlocutions.',
        transitionWhy: 'Still requires explaining how speakers reliably communicate far more than literal convention dictates.',
      },
      {
        stepNumber: 3,
        label: 'Cooperative Maxims & Implicature',
        thinkerOrText: 'H.P. Grice, "Logic and Conversation" (1975)',
        claim: 'Exploiting maxims of Quantity, Quality, Relation, and Manner generates cancellable conversational implicatures beyond semantics.',
        transitionWhy: 'Sharply separates pragmatic speaker-meaning from truth-conditional semantic extension.',
      },
      {
        stepNumber: 4,
        label: 'Twin Earth Physical Externalism',
        thinkerOrText: 'Hilary Putnam, "The Meaning of \'Meaning\'" (1975)',
        claim: 'Natural-kind extensions depend on microphysical essence (H₂O vs. XYZ) and expert labor, proving "meanings just ain’t in the head."',
        transitionWhy: 'Raises the question whether non-natural everyday terms also resist psychological individualism.',
      },
      {
        stepNumber: 5,
        label: 'Social Anti-Individualism',
        thinkerOrText: 'Tyler Burge, "Individualism and the Mental" (1979)',
        claim: 'Even thoughts about "arthritis" vary with community linguistic deference while holding brain chemistry fixed.',
        transitionWhy: 'Completes the outward turn from Cartesian solipsism to worldly and social meaning.',
      },
    ],
  },
  {
    id: 'chain-responsibility-moral-psychology',
    title: 'From Practical Knowledge and Reactive Attitudes to Moral Luck',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    arcSummary:
      'Follows late-twentieth-century action theory and ethics from Anscombe and Strawson through Fischer’s guidance control, Williams’s internal reasons, and Parfit’s Triple Theory.',
    synthesisTakeaway:
      'Modern moral psychology relocates agency from supernatural libertarian leaps to embedded practical reasons, responsive mechanisms, and principled interpersonal convergence.',
    linkedConceptIds: [
      'anscombe-practical-knowledge',
      'strawson-reactive-attitudes',
      'fischer-guidance-control',
      'williams-internal-reasons',
      'parfit-triple-theory',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Non-Observational Intention',
        thinkerOrText: 'G.E.M. Anscombe, Intention (1957)',
        claim: 'Intentional action answers the question "Why?" through practical knowledge with world-to-mind direction of fit.',
        transitionWhy: 'Grounds agency in reasons rather than mysterious inner volition-triggers.',
      },
      {
        stepNumber: 2,
        label: 'Participant Reactive Attitudes',
        thinkerOrText: 'P.F. Strawson, "Freedom and Resentment" (1962)',
        claim: 'Blame and forgiveness belong intrinsically to social participant attitudes independent of metaphysical determinism.',
        transitionWhy: 'Still needs an account of what internal mechanism differentiates free agents from manipulated pawns.',
      },
      {
        stepNumber: 3,
        label: 'Semicompatibilist Guidance Control',
        thinkerOrText: 'John Martin Fischer & Mark Ravizza (1998)',
        claim: 'Moral accountability tracks ownership of a moderately reasons-responsive mechanism even when alternatives vanish.',
        transitionWhy: 'Faces deeper scrutiny over whether luck and personal projects destabilize impartial morality.',
      },
      {
        stepNumber: 4,
        label: 'Moral Luck & Integrity',
        thinkerOrText: 'Bernard Williams & Thomas Nagel (1976–1979)',
        claim: 'Outcome and circumstance luck permeate moral judgment, while impartial utilitarianism alienates agents from ground projects.',
        transitionWhy: 'Challenges universal moralists to unite Kantian, consequentialist, and personal standpoints.',
      },
      {
        stepNumber: 5,
        label: 'Triple Theory Convergence',
        thinkerOrText: 'Derek Parfit, On What Matters (2011)',
        claim: 'Revised Kantianism, Scanlonian contractualism, and rule consequentialism converge on non-natural objective moral truths.',
        transitionWhy: 'Offers a unified normative peak resisting both nihilism and reductive naturalism.',
      },
    ],
  },
  {
    id: 'chain-justice-liberalism-recognition',
    title: 'Rawls, Nozick, Sen, Habermas & Fraser on Justice and Pluralism',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    arcSummary:
      'Maps the great post-1971 architecture of distributive justice, libertarian critique, capability freedom, deliberative law, and recognition politics.',
    synthesisTakeaway:
      'Political philosophy evolved from searching for one ideal economic distribution to designing pluralistic public institutions balancing liberties, capabilities, democracy, and cultural recognition.',
    linkedConceptIds: [
      'rawls-justice-fairness',
      'nozick-entitlement-wilt',
      'sen-capability-approach',
      'rawls-political-liberalism',
      'habermas-discourse-co-originality',
      'fraser-honneth-recognition',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Justice as Fairness',
        thinkerOrText: 'John Rawls, A Theory of Justice (1971)',
        claim: 'Parties behind a veil of ignorance choose lexical equal liberties, fair opportunity, and the Difference Principle.',
        transitionWhy: 'Provokes sharp right-libertarian pushback against any fixed distributional pattern.',
      },
      {
        stepNumber: 2,
        label: 'Historical Entitlement Critique',
        thinkerOrText: 'Robert Nozick, Anarchy, State, and Utopia (1974)',
        claim: 'Voluntary transfers ("Wilt Chamberlain") upset any distributional pattern, restricting the state to historical rights protection.',
        transitionWhy: 'Leaves egalitarians asking whether Rawlsian primary goods themselves adequately track real human freedom.',
      },
      {
        stepNumber: 3,
        label: 'Capabilities & Comparative Justice',
        thinkerOrText: 'Amartya Sen, Development as Freedom (1999) / Idea of Justice (2009)',
        claim: 'Justice must measure substantive capabilities rather than identical resource bundles, diagnosing manifest injustices comparatively.',
        transitionWhy: 'Alongside pluralism doubts, pushes Rawls himself to rethink how diverse citizens share a constitution.',
      },
      {
        stepNumber: 4,
        label: 'Public Reason & Co-Originality',
        thinkerOrText: 'Rawls (1993) & Habermas (1992/1995)',
        claim: 'Rawls builds an overlapping consensus via public reason; Habermas insists rights and democratic self-rule co-originate procedurally.',
        transitionWhy: 'Prompts Frankfurt School successors to ask which material and cultural exclusions persist inside formal democracy.',
      },
      {
        stepNumber: 5,
        label: 'Redistribution, Recognition & Counterpublics',
        thinkerOrText: 'Nancy Fraser & Axel Honneth (2003)',
        claim: 'Emancipation demands dual transformation across economic maldistribution and status misrecognition alongside subaltern counterpublics.',
        transitionWhy: 'Bridges liberal normative theory directly into structural feminist and anti-racist critique.',
      },
    ],
  },
  {
    id: 'chain-poststructural-feminist-critique',
    title: 'From Archaeological Epistemes and Différance to Epistemic Injustice',
    subfield: 'Genealogy, Deconstruction & Feminist Performativity',
    arcSummary:
      'Traces continental and feminist philosophy from Foucault’s episteme and Derrida’s deconstruction through Butler’s materialization and analytic feminist epistemology (Fricker, Haslanger).',
    synthesisTakeaway:
      'Deconstructing natural essences does not collapse into nihilism; it reveals exactly how social structures materialize bodies, distribute credibility, and call for ameliorative redesign.',
    linkedConceptIds: [
      'foucault-archaeology-episteme',
      'derrida-differance-logocentrism',
      'derrida-iterability-context',
      'butler-bodies-grievability',
      'fricker-epistemic-injustice',
      'haslanger-ameliorative-inquiry',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Historical Epistemes',
        thinkerOrText: 'Michel Foucault, The Order of Things (1966)',
        claim: 'Unconscious historical rules (epistemes) dictate what counts as coherent truth and invented "Man" in modernity.',
        transitionWhy: 'Parallel deconstruction asks how Western metaphysics privileges pure self-present speech inside all texts.',
      },
      {
        stepNumber: 2,
        label: 'Différance & Iterability',
        thinkerOrText: 'Jacques Derrida, Of Grammatology (1967) & "Signature Event Context" (1972)',
        claim: 'Meaning works via differential traces and repeatable iterability across contexts, destabilizing speaker-presence.',
        transitionWhy: 'Supplies feminist theory with the exact mechanism of citational normativity.',
      },
      {
        stepNumber: 3,
        label: 'Materialization & Grievability',
        thinkerOrText: 'Judith Butler, Bodies That Matter (1993) & Precarious Life (2004)',
        claim: 'Citational norms materialize sexed intelligibility and ration whose bodily vulnerability counts as grievable.',
        transitionWhy: 'Analytic feminist theorists translate structural marginalization into precise epistemic and semantic models.',
      },
      {
        stepNumber: 4,
        label: 'Testimonial & Hermeneutical Harms',
        thinkerOrText: 'Miranda Fricker, Epistemic Injustice (2007)',
        claim: 'Prejudice deflates marginalized speakers’ credibility, while interpretive gaps starve them of words for their experience.',
        transitionWhy: 'Raises the positive project: how should we actively reconstruct broken social categories?',
      },
      {
        stepNumber: 5,
        label: 'Ameliorative Social Engineering',
        thinkerOrText: 'Sally Haslanger, Resisting Reality (2012)',
        claim: 'Ameliorative inquiry intentionally crafts structural definitions of race and gender to expose and dismantle hierarchy.',
        transitionWhy: 'Unites continental genealogy with analytic conceptual engineering.',
      },
    ],
  },
  {
    id: 'chain-interpretation-charity-hinges',
    title: 'Radical Translation, Charity, Swampman & Hinge Anti-Skepticism',
    subfield: 'Radical Translation, Interpretation & Anti-Skepticism',
    arcSummary:
      'Follows semantic anti-skepticism from Quine’s Gavagai indeterminacy through Davidson’s Charity and Third Dogma critique, Putnam’s Brains in a Vat, and Wittgenstein’s On Certainty.',
    synthesisTakeaway:
      'Once meaning depends on shared worldly causes and public hinges, global Cartesian skepticism undermines the very preconditions of articulating intelligible doubt.',
    linkedConceptIds: [
      'quine-indeterminacy-gavagai',
      'quine-stimulus-analyticity',
      'davidson-coherence-charity',
      'davidson-third-dogma',
      'putnam-brains-vat',
      'wittgenstein-hinge-certainty',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Proximal Gavagai Indeterminacy',
        thinkerOrText: 'W.V.O. Quine, Word and Object (1960)',
        claim: 'Stimulus meaning leaves reference inscrutable ("rabbit" vs. "rabbit-stage") across rival analytical hypotheses.',
        transitionWhy: 'Davidson asks whether moving from surface nerve endings to shared external causes removes this relativism.',
      },
      {
        stepNumber: 2,
        label: 'Charity & Triangulation',
        thinkerOrText: 'Donald Davidson, "Radical Interpretation" (1973)',
        claim: 'Interpreting speech requires holding beliefs largely true by Charity and anchoring reference in triangular distal causes.',
        transitionWhy: 'Leads directly to attacking the premise that alien tongues slice raw reality via untranslatable schemes.',
      },
      {
        stepNumber: 3,
        label: 'Rejecting the Third Dogma',
        thinkerOrText: 'Donald Davidson, "On the Very Idea of a Conceptual Scheme" (1974)',
        claim: 'Splitting conceptual scheme from unconceptualized content collapses—untranslatable speech is unrecognizable as speech.',
        transitionWhy: 'Putnam sharpens causal externalism into a direct semantic trap for Cartesian BIV skepticism.',
      },
      {
        stepNumber: 4,
        label: 'Brains in a Vat Self-Refutation',
        thinkerOrText: 'Hilary Putnam, Reason, Truth and History (1981)',
        claim: 'Because words require causal links to referents, an always-envatted speaker’s "I am a BIV" fails to refer to real vats.',
        transitionWhy: 'Yet Barry Stroud and Wittgenstein’s On Certainty note causal semantic proofs leave phenomenological doubt lingering unless we examine the grammar of inquiry itself.',
      },
      {
        stepNumber: 5,
        label: 'Riverbed Hinge Propositions',
        thinkerOrText: 'Ludwig Wittgenstein, On Certainty (1969)',
        claim: 'Basic empirical certainties function as ungrounded hinges turning the door of inquiry; universal doubt collapses the language-game.',
        transitionWhy: 'Reframes anti-skepticism from deductive refutation to diagnosing skeptical incoherence.',
      },
    ],
  },
  {
    id: 'chain-modality-mind-metaphysics',
    title: 'Quantified Modality, Concrete Worlds, Anomalous Monism & Exclusion',
    subfield: 'Analytic Metaphysics, Modality & Post-Analytic Synthesis',
    arcSummary:
      'Maps the post-1950 metaphysical revival from Quine’s bound variables and Marcus-Kripke modality through Lewis’s modal realism and Davidson-Kim battles over mental causation.',
    synthesisTakeaway:
      'Reviving *de re* necessity transformed metaphysics while forcing physicalism into a sharp dilemma between Kimian reduction and non-reductive emergence.',
    linkedConceptIds: [
      'quine-ontological-commitment',
      'strawson-descriptive-metaphysics',
      'marcus-kripke-de-re-modality',
      'lewis-modal-realism-counterparts',
      'kripke-essentialism-zombies',
      'davidson-anomalous-monism',
      'kim-causal-exclusion',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Ontological Commitment & Descriptive Turn',
        thinkerOrText: 'Quine (1948) & P.F. Strawson (1959)',
        claim: 'Quine measures commitment by bound variables; Strawson grounds objective thought in enduring material bodies and persons.',
        transitionWhy: 'Quine still bans quantified modal talk as "Aristotelian essentialism."',
      },
      {
        stepNumber: 2,
        label: 'Vindicating De Re Modality',
        thinkerOrText: 'Ruth Barcan Marcus (1961) & Saul Kripke (1980)',
        claim: 'Rigid names and scope distinctions dissolve Quine’s number-of-planets puzzle, rescuing natural-kind and origin essences.',
        transitionWhy: 'Spurs competing accounts of what possible worlds themselves are.',
      },
      {
        stepNumber: 3,
        label: 'Concrete Plurality & Humean Mosaic',
        thinkerOrText: 'David K. Lewis, On the Plurality of Worlds (1986)',
        claim: 'Worlds are concrete disconnected universes and individuals persist via counterparts across a non-necessary Humean mosaic.',
        transitionWhy: 'Meanwhile, Kripke’s modal dualism challenges mind-brain identity theories directly.',
      },
      {
        stepNumber: 4,
        label: 'Anomalous Monism',
        thinkerOrText: 'Donald Davidson, "Mental Events" (1970)',
        claim: 'Mental events are token-identical to physical events yet lack strict psychophysical bridge laws due to normative rationality.',
        transitionWhy: 'Provokes the sharpest crisis in contemporary philosophy of mind: does the mental actually cause anything?',
      },
      {
        stepNumber: 5,
        label: 'The Causal Exclusion Squeeze',
        thinkerOrText: 'Jaegwon Kim, Mind in a Physical World (1998)',
        claim: 'Physical causal closure plus exclusion threatens non-reductive mental properties with epiphenomenalism unless reduced.',
        transitionWhy: 'Defines the unfinished core agenda bridging metaphysics, mind, and neuroscience.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'arg-sellars-myth-given',
    title: 'Sellars’s Epistemic Dilemma Against the Myth of the Given',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    proponent: 'Wilfrid Sellars',
    sourceWork: '"Empiricism and the Philosophy of Mind" (1956), §§3–8, 32–38',
    premises: [
      'P1: A foundationalist sense-datum theory requires inner sensory episodes ("sensing red") to be (a) epistemically independent—grasped without prior concepts or inferences—yet (b) epistemically efficacious—capable of justifying empirical claims.',
      'P2: If an episode is genuinely non-conceptual (mere causal bodily stimulation or bare awareness of a particular), it lacks propositional/inferential structure and cannot stand as a reason inside the normative logical space of reasons.',
      'P3: Conversely, if the episode has propositional content capable of justifying beliefs ("This looks red"), mastering that concept already presupposes background inferential familiarity with standard lighting, colors, and public language.',
    ],
    bridgeRule:
      'Epistemic Justification Principle: Nothing can justify a proposition unless it stands in normative, conceptually articulated inferential relations.',
    conclusion:
      'No non-conceptual inner state can play the foundational role assigned by the Given; classical empiricist foundationalism collapses.',
    steelmanVersion:
      'Even modest empiricists who treat looks-statements as basic must recognize that knowing "X looks green" is logically and developmentally posterior to mastering "X is green" under standard viewing conditions.',
    classicObjection:
      'Phenomenal Foundationalism (Roderick Chisholm, Laurence BonJour 2000): Immediate acquaintance with a painful or red quale provides non-inferential rational warrant directly by direct phenomenological comparison without linguistic mastery.',
    counterReply:
      'Sellarsians (Brandom, McDowell) counter that mere causal matching or wordless animal pain cannot generate *rational justification* ("knowing why one’s claim holds") unless assimilated into conceptual capacities.',
    seminarDebateMove:
      'Ask the defender of raw sense-data: "Does a newborn or thermometer know *that* it senses red? If not, raw sensation alone cannot be knowledge—and adding concepts surrenders the Given."',
    teachingAnalogy:
      'Like trying to use an uncalibrated barometric twitch as a courtroom witness: raw physical pressure cannot testify until a skilled meteorologist translates it into normative claims.',
  },
  {
    id: 'arg-williamson-antiluminosity',
    title: 'Williamson’s Anti-Luminosity Sorites Argument',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    proponent: 'Timothy Williamson',
    sourceWork: 'Knowledge and Its Limits (2000), Ch. 4 ("Anti-Luminosity")',
    premises: [
      'P1 (Luminosity Definition): A condition C is luminous iff whenever C obtains, the subject is in a position to know that C obtains.',
      'P2 (Safety Margin of Knowledge): If a subject knows at time t_i that she feels cold, she must be safely right—so in an almost indistinguishable millisecond state t_{i+1} where her belief/confidence changes imperceptibly, C must still obtain.',
      'P3 (Gradual Transition Case): Suppose from dawn (freezing cold) to noon (warm), Mr. Davis’s body temperature rises smoothly across tiny indistinguishable increments t_0, t_1, ..., t_n until he definitely no longer feels cold.',
      'P4 (Iterative Cascade): Assuming luminosity at every step where C obtains forces C at t_0 to propagate via safety across t_1, t_2, ..., all the way to t_n—falsely concluding he still feels cold at scorching noon.',
    ],
    bridgeRule:
      'Iterative Safety Modus Ponens: `(K(C_i) -> C_{i+1})` combined with Luminosity `(C_i -> K(C_i))` forces `(C_i -> C_{i+1})` across every micro-step.',
    conclusion:
      'No non-trivial empirical mental condition (feeling cold, pain, appearing red, even believing P) is luminous—dismantling Cartesian mental transparency.',
    steelmanVersion:
      'Even granting introspection near-perfect reliability in clear center cases, cognitive fallibility along borderline transitions proves there is no bright inner stage where appearance guarantees infallible self-knowledge.',
    classicObjection:
      'Internalists (Selim Berker, Brian Weatherson) argue Williamson’s reliability/safety premise illegitimately models continuous mental states like crude physical thermometers rather than recognizing constitutive phenomenal access.',
    counterReply:
      'Williamson responds that unless belief-formation violates basic cognitive realism across micro-steps, a tiny sensory shift leaves internal mechanisms indistinguishable, so safety from false belief inevitably constrains introspection just like external perception.',
    seminarDebateMove:
      'Point out the brilliant irony: Williamson uses a Sorites-like margin-for-error chain *against Cartesian infallibility*, proving outer knowledge and inner introspection obey the exact same fallible safety laws.',
    teachingAnalogy:
      'Think of walking blindfolded across a smooth ramp from icy shade into warm sunlight: no internal buzzer rings at the exact microsecond "feeling cold" vanishes.',
  },
  {
    id: 'arg-putnam-twin-earth',
    title: 'Putnam’s Twin Earth Semantic Externalism Argument',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    proponent: 'Hilary Putnam',
    sourceWork: '"The Meaning of \'Meaning\'" (1975)',
    premises: [
      'P1 (Traditional Semantic Triad): Classical semantics held two joint theses: (I) understanding a word consists in being in a narrow psychological state, and (II) intension/meaning uniquely determines extension.',
      'P2 (Twin Earth Construction): Imagine Twin Earth identical to Earth in 1750 before modern chemistry, except lakes and rain consist of compound XYZ instead of H₂O—phenomenologically indistinguishable to ordinary humans.',
      'P3 (Narrow Identity): Oscar on Earth and Twin Oscar on Twin Earth share molecule-for-molecule identical brains and narrow internal psychological histories in 1750.',
      'P4 (Extension Divergence): Yet Earthian Oscar’s word "water" refers exclusively to H₂O, whereas Twin Oscar’s word "water" refers exclusively to XYZ.',
    ],
    bridgeRule:
      'Leibniz’s Law on Extension-Determination: Identical narrow states + differing extensions proves narrow states cannot fix extension.',
    conclusion:
      'The joint internalist picture fails: "cut the pie any way you like, meanings just ain’t in the head."',
    steelmanVersion:
      'Even if internalists retreat to "narrow content" mapping environments to extensions, actual truth-conditions and what a speaker believes *about water* remain constitutively anchored to external reality and scientific experts.',
    classicObjection:
      'Two-Dimensional / Narrow-Content Internalists (Jerry Fodor, early Chalmers) claim Twin Oscars share an identical *narrow functional meaning* ("whatever watery liquid fills our lakes here") while differing only in context-indexed *reference*.',
    counterReply:
      'Externalists (Putnam, Burge) reply that in counterfactual assessments ("Could *water* be XYZ?"), Oscar doesn’t refer via an indexical description—he refers rigidly to H₂O, so his very mental concepts differ from Twin Oscar’s.',
    seminarDebateMove:
      'Ask: "If Twin Oscar comes to Earth, sees H₂O, and says \'Look, water!\', is he right or mistaken?" Answering "mistaken" immediately concedes externalism.',
    teachingAnalogy:
      'Two identical photos taken inside twin identical rooms in Paris and Tokyo look pixel-identical, yet which actual city each photo is *of* depends on where the shutter clicked, not pixels inside the frame.',
  },
  {
    id: 'arg-strawson-freedom-resentment',
    title: 'Strawson’s Naturalistic Reactive-Attitudes Defense of Responsibility',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    proponent: 'P.F. Strawson',
    sourceWork: '"Freedom and Resentment" (1962)',
    premises: [
      'P1: Both optimistic compatibilists (utilitarian deterrence defenders) and pessimistic incompatibilists over-intellectualize accountability by assuming moral blame demands external libertarian justification.',
      'P2: In reality, holding people responsible is grounded inside non-optional interpersonal *reactive attitudes* (resentment, gratitude, forgiveness) integral to any recognizably human social form of life.',
      'P3: Learning that universal determinism is true gives no coherent reason to suspend the participant stance universally—since exemptions (e.g., severe mental illness, young infancy) operate solely by contrasting incapacitated agents against normal adults.',
      'P4: Even if adopting a universal detached "objective stance" were theoretically conceivable, human beings practically cannot and rationally ought not strip interpersonal life of love, gratitude, and moral demand.',
    ],
    bridgeRule:
      'Practice-Internal Normativity: Justification of moral responsibility occurs *inside* the constitutive human reactive framework, which itself needs no external metaphysical grounding.',
    conclusion:
      'Moral responsibility survives the threat of determinism intact without requiring libertarian contra-causal freedom.',
    steelmanVersion:
      'Even if we accept determinism intellectually, treating everyone permanently as clinical objects to be conditioned destroys the very basis of love, friendship, and mutual moral standing.',
    classicObjection:
      'Hard Incompatibilists (Derk Pereboom, Galen Strawson): Psychological inability to stop blaming proves only human bias, not that agents *justly deserve* retributive suffering—we can preserve love and non-retributive accountability without angry blame.',
    counterReply:
      'Strawsonians (R. Jay Wallace) reply that moral fairness and legitimate moral expectations are conceptually tied to reactive resentment/indignation; stripping accountability down to medical conditioning infantilizes moral agents.',
    seminarDebateMove:
      'Challenge a hard determinist: "When you say \'nobody truly deserves blame,\' do you feel grateful when your partner cares for you—or view them merely as a pleasing biochemical dispenser?"',
    teachingAnalogy:
      'Like trying to abolish jokes by proving acoustics is deterministic physics: comedy doesn’t need an exception to physics to make sense inside human conversation.',
  },
  {
    id: 'arg-rawls-difference-maximin',
    title: 'Rawls’s Maximin Case for the Two Principles Behind the Veil',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    proponent: 'John Rawls',
    sourceWork: 'A Theory of Justice (1971), §§24–28',
    premises: [
      'P1 (Original Position Setup): Representative contractors choose basic constitutional principles stripped of knowledge of class, wealth, race, talent, and personal conception of the good.',
      'P2 (Conditions Favoring Maximin): Stakes are lifelong fundamental life prospects, probabilities of social positions are unknown or unassignable behind the veil, and a guaranteed decent floor satisfies essential moral interests while losing basic rights is catastrophic.',
      'P3 (Rejection of Average Utilitarianism): Average utility permits sacrificing basic liberties or leaving a destitute underclass whenever aggregate/average gains among elites outweigh minority suffering.',
      'P4 (Positive Choice): Rational contractors prioritize securing equal basic liberties lexically first, followed by fair equality of opportunity and permitting socioeconomic inequalities only when maximizing the floor (Difference Principle).',
    ],
    bridgeRule:
      'Maximin Decision Rule under Radical Veil Uncertainty: Maximize the minimum guaranteed life prospects rather than gambling on high average utility.',
    conclusion:
      'Justice as Fairness (Two Principles) uniquely wins rational endorsement in the Original Position over utilitarian alternatives.',
    steelmanVersion:
      'Even if contractors assign equal chances across positions (Harsanyi’s equiprobability critique), Rawls’s "strains of commitment" mean nobody can honestly promise to accept lifelong caste subordination or liberty loss if they wake up at the bottom.',
    classicObjection:
      'Harsanyi & Libertarians (John Harsanyi 1975; Nozick 1974): Maximin exhibits extreme irrational risk-aversion ("never cross a street lest a plane fall"), whereas maximizing expected average utility behind an equiprobable veil is standard Bayesian rationality.',
    counterReply:
      'Rawls responds that the Original Position is NOT an ordinary consumer gamble—losing fundamental liberties or basic dignity violates the "strains of commitment" for free and equal moral persons, making conservative protection uniquely rational.',
    seminarDebateMove:
      'Emphasize *Strains of Commitment*: ask "Could you sign a contract knowing that if you lose the birth lottery, you must peacefully accept slavery to boost average GDP?"',
    teachingAnalogy:
      'Designing emergency airplane doors when you don’t know whether you will sit in First Class or cramped Coach—you insist nobody gets thrown out mid-flight to speed up arrivals.',
  },
  {
    id: 'arg-nozick-wilt-chamberlain',
    title: 'Nozick’s Wilt Chamberlain "Liberty Upsets Patterns" Argument',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    proponent: 'Robert Nozick',
    sourceWork: 'Anarchy, State, and Utopia (1974), Ch. 7 ("How Liberty Upsets Patterns")',
    premises: [
      'P1: Pick any favored patterned distribution D1 (equal wealth, Rawlsian Difference Principle, or meritocracy) and assume it obtains justly at t_0.',
      'P2: One million fans freely pay 25 cents directly into Wilt Chamberlain’s box to watch him play basketball, transferring legitimate property voluntarily.',
      'P3: The resulting distribution D2 leaves Chamberlain vastly richer than everyone else, breaking pattern D1.',
      'P4: Since D1 was just and every voluntary step from D1 to D2 preserved justice, D2 must be just—or else preserving pattern D1 requires continuously banning peaceful capitalist acts between consenting adults.',
    ],
    bridgeRule:
      'Justice-Preservation Under Voluntary Transfer: Whatever arises from a just situation by just steps is itself just.',
    conclusion:
      'No end-state or patterned principle of distributive justice can be continually realized without intrusive interference in individual liberty; justice must be unpatterned and historical.',
    steelmanVersion:
      'Even modest taxation to restore pattern D1 effectively grants the state partial forced ownership over every worker’s time and voluntary agreements.',
    classicObjection:
      'G.A. Cohen & Rawlsians (Cohen 1995; Rawls 1993): Transfers in D1 presupposed background institutional rules—nobody gives Chamberlain absolute untaxed sovereignty over *future systemic power* that degrades equal citizenship, and private property itself constantly restricts non-owners’ liberty.',
    counterReply:
      'Nozickians counter that once you treat background tax-take as pre-owned by the state, you deny full self-ownership of one’s labor and voluntary generosity—slipping back into coercive pattern-policing.',
    seminarDebateMove:
      'Notice the silent premise inside "voluntary transfer": ask whether fans consented *both* to give Wilt 25 cents *and* to let Wilt’s grandchildren monopolize housing prices fifty years later.',
    teachingAnalogy:
      'Starting a Monopoly board game with equal cash: after twenty completely fair, rule-abiding trades and rent deals, equal wealth vanishes immediately unless a referee confiscates profits every turn.',
  },
  {
    id: 'arg-habermas-foucault-normativity',
    title: 'Habermas’s Cryptonormativism Critique of Foucault’s Genealogy',
    subfield: 'Genealogy, Deconstruction & Feminist Performativity',
    proponent: 'Jürgen Habermas',
    sourceWork: 'The Philosophical Discourse of Modernity (1985/1987), Lectures IX–X',
    premises: [
      'P1: Foucault’s genealogy exposes all truth claims, humanism, and emancipatory reason as historically produced effects of power/knowledge regimes.',
      'P2: Yet Foucault’s vivid descriptions of panoptic prisons, psychiatric normalization, and biopolitical cruelty unmistakably condemn domination and summon resistance.',
      'P3: If every normative standard of validity or freedom is merely another power-effect without rational grounding, Foucault lacks any non-arbitrary basis for preferring resistance over submission or distinguishing emancipatory struggle from fresh domination.',
      'P4: Therefore, Foucault covertly borrows moral/normative outrage ("cryptonormativism") while disavowing the communicative rationality needed to justify it.',
    ],
    bridgeRule:
      'Performative Contradiction Constraint: Critiquing domination requires implicit normative standards that cannot coherently be reduced entirely to the power being critiqued.',
    conclusion:
      'Radical genealogy collapses into self-referential paradox unless paired with redeemable communicative validity norms.',
    steelmanVersion:
      'Without distinguishing distorted strategic manipulation from non-coerced consensus, Foucault’s framework leaves us unable to explain why medical care beats torture camps.',
    classicObjection:
      'Foucauldians (Judith Butler, Amy Allen): Critique need not stand outside power on universal Kantian bedrock; *immanent critique* exposes contingent intolerability, costs, and fragility within a regime precisely to open space for local refusal ("how not to be governed *like that*").',
    counterReply:
      'Habermasians insist "not being governed like *that*" still implicitly appeals to a counterfactual less-coercive alternative—meaning communicative freedom remains the unspoken compass guiding Foucault’s very choice of targets.',
    seminarDebateMove:
      'Pinpoint the exact tension cleanly: Habermas asks *"By what standard?"*; Foucault replies *"Every universal standard has a bloody history—let’s audit its local costs!"*',
    teachingAnalogy:
      'Like tearing up every blueprint in the building while yelling that the staircase is unsafe—Habermas asks how you judge "unsafe" without smuggling an alternative standard back in.',
  },
  {
    id: 'arg-putnam-biv-semantic',
    title: 'Putnam’s Semantic Proof That We Are Not Always Brains in a Vat',
    subfield: 'Radical Translation, Interpretation & Anti-Skepticism',
    proponent: 'Hilary Putnam',
    sourceWork: 'Reason, Truth and History (1981), Ch. 1',
    premises: [
      'P1 (Causal Constraint on Reference): Words and mental representations refer to external objects (trees, brains, vats) only when standing in appropriate causal-historical interaction with them (ant-sketch of Churchill analogy).',
      'P2 (Disjunctive Case Split): Suppose (Case A) we are actually embodied humans, or (Case B) we are *always-envatted* brains in a vat stimulated by a supercomputer since eternity.',
      'P3 (Evaluation in Case A): If we are embodied humans, then the sentence "We are always brains in a vat" is factually false.',
      'P4 (Evaluation in Case B): If we are always-envatted BIVs, our English-sounding words "brain" and "vat" have zero causal link to physical fleshy brains or metal vats—referring instead to virtual computer registers or vat-images; hence "We are brains in a vat" means "We are BIVs-in-the-image," which is also false!',
    ],
    bridgeRule:
      'Semantic Self-Refutation via Disquotation: In whichever world the speaker inhabits, the utterance evaluates as false under its own language’s truth-conditions.',
    conclusion:
      'The hypothesis "We are always brains in a vat" is necessarily false whenever entertained or uttered.',
    steelmanVersion:
      'Putnam transforms global skepticism into a self-defeating semantic paradox without needing Cartesian innate ideas or questionable introspection.',
    classicObjection:
      'Recent Envattment & Skeptical Disjunction (Anthony Brueckner, Crispin Wright): Putnam’s proof fails against "kidnapped last night" BIVs (whose words still refer to real vats) AND relies on an unverified meta-premise ("I know my own language isn’t vat-English") which merely shifts skepticism upward.',
    counterReply:
      'Putnam grants recent-envattment lies outside pure semantic self-refutation, yet argues disquotation ("My word \'vat\' refers to vats") holds vacuously inside any coherent self-understanding—blocking radical lifelong Cartesian illusion.',
    seminarDebateMove:
      'Immediately test the class with "What if an evil scientist kidnapped you last night while sleeping?" Watching students spot why Putnam’s causal premise breaks there locks in the whole argument.',
    teachingAnalogy:
      'An AI character born inside Minecraft claiming "I live inside a physical silicon server rack" uses words trained solely on blocky pixels—so in Minecraft-English, "server rack" doesn’t even refer to silicon!',
  },
  {
    id: 'arg-kim-causal-exclusion',
    title: 'Kim’s Causal Exclusion Argument Against Non-Reductive Physicalism',
    subfield: 'Analytic Metaphysics, Modality & Post-Analytic Synthesis',
    proponent: 'Jaegwon Kim',
    sourceWork: 'Mind in a Physical World (1998) & Physicalism, or Something Near Enough (2005)',
    premises: [
      'P1 (Mind-Body Supervenience): Every mental event M occurs in virtue of (supervenes upon) a subvenient physical brain base P.',
      'P2 (Mental Causation): Suppose mental event M1 (feeling thirst) causes another mental event M2 (intention to drink), which has supervenient physical base P2.',
      'P3 (Downward Efficacy): To cause M2, M1 must cause its subvenient physical realizer P2.',
      'P4 (Physical Causal Closure): Every physical event P2 already has a complete sufficient physical cause P1 at its prior moment.',
      'P5 (Causal Exclusion): No single effect P2 can have two distinct, independent sufficient causes (M1 and P1) unless absurd systematic overdetermination holds.',
    ],
    bridgeRule:
      'Exclusion + Closure Elimination: Between the complete micro-physical cause P1 and distinct supervening M1, P1 preempts causal efficacy.',
    conclusion:
      'Either mental states M1 are reduced/identical to physical realizers P1 (type/realizer physicalism) or non-reductive mental properties collapse into causally impotent epiphenomenalism.',
    steelmanVersion:
      'Even Davidsonian anomalous monists escape only if concrete *events* cause *via* physical properties—which still leaves the *mental property* ("being a pain") causally idle.',
    classicObjection:
      'Proportionality & Subset-Realization Replies (Stephen Yablo 1992; Sydney Shoemaker 2001): Determinable macro-properties (like "red" triggering a pigeon trained on red) are *more proportional* causes than hyper-specific micro-shades ("scarlet"), and mental powers are *subsets* of physical powers rather than competing rivals.',
    counterReply:
      'Kim counters that proportionality tracks *explanatory elegance* rather than fundamental causal production: microphysical forces alone transmit energy and momentum, leaving macro-determinables causally derivative.',
    seminarDebateMove:
      'Pose Yablo’s pigeon test ("Sophie pecks at *red* targets—did *red* or *scarlet-47* cause the peck?") directly against Kim’s physical-closure squeeze.',
    teachingAnalogy:
      'Two hands allegedly pushing a single domino—until you notice the hidden physical hand (P1) already pushes hard enough to topple it every single time, leaving the ghostly upper hand (M1) purely decorative.',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'prot-semantic-externalism-audit',
    title: '5-Step Semantic Externalism & Reference-Fixing Audit',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    purpose:
      'Diagnose whether a dispute over meaning, reference, or modality stems from conflating descriptive reference-fixers, speaker pragmatics, or mental individualism with causal/social externalism.',
    steps: [
      {
        phase: '1. Reference-Fixer vs. Synonym Split (Kripke)',
        operation:
          'Separate surface symptoms used to *fix reference* in our world ("colorless liquid in rivers," "man who wrote the Metaphysics") from the expression’s modal behavior across counterfactual worlds.',
        edgeCaseFailure:
          'Treating "Gold is yellow" as analytic rather than a contingent epistemic guide turns chemical discovery into circular stipulation.',
      },
      {
        phase: '2. Narrow Brain State vs. Environmental Anchor (Putnam)',
        operation:
          'Hold internal psychological impressions fixed and swap the external natural kind (H₂O → XYZ) to test whether truth-conditions shift externally.',
        edgeCaseFailure:
          'Assuming phenomenal indistinguishability guarantees identical conceptual content.',
      },
      {
        phase: '3. Community Deference Check (Burge)',
        operation:
          'Test whether the speaker relies on expert social usage ("arthritis," "contract," "elm") so that shifting dictionary conventions alters belief content even without physical environment change.',
        edgeCaseFailure:
          'Confining semantic externalism solely to chemical elements while preserving Cartesian individualism for everyday concepts.',
      },
      {
        phase: '4. Semantic vs. Speaker Reference & Implicature (Donnellan / Grice)',
        operation:
          'Determine whether a surprising truth-value intuition stems from literal semantic truth-conditions, referential speaker-intent ("man with the martini"), or cancellable Gricean implicature.',
        edgeCaseFailure:
          'Revising formal logic just to patch conversational politeness or sarcasm.',
      },
      {
        phase: '5. Skeptical Rule-Following Check (Kripkenstein vs. §201)',
        operation:
          'Verify whether an explanation of rule-application appeals to a finite behavioral disposition (descriptive) or a normative community practice/assertability condition.',
        edgeCaseFailure:
          'Invoking "brain dispositions" to explain mathematical error—dispositions merely encode mistakes rather than correcting them.',
      },
    ],
    workedCase: {
      scenario:
        'In 1750, Twin Oscar visits Earth and orders "water" from an innkeeper while thinking fondly of his home village wells, and a philosopher argues Twin Oscar’s sentence "Water is healthy" expresses the exact same proposition as Earth Oscar’s.',
      diagnosis:
        'Step 1 & 2 (Kripke/Putnam) prove Earth Oscar’s proposition concerns H₂O whereas 1750 Twin Oscar’s concept refers rigidly to XYZ—identical narrow mental states notwithstanding. Step 3 (Burge) adds that once Twin Oscar joins Earth’s linguistic community and defers to Earthian usage, his ongoing deference gradually shifts his standing concepts toward Earthian norms, resolving the puzzle without postulating magic inner essences.',
    },
    applyInDebateOrTeaching:
      'Whenever an opponent says "You can’t refer to Aristotle unless your head holds true facts identifying him," ask immediately: "What about Gödel if Schmidt actually wrote the proof?"',
  },
  {
    id: 'prot-epistemic-postpositivist-audit',
    title: 'Post-Positivist Epistemic & Skeptical Diagnostic Protocol',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    purpose:
      'Evaluate epistemic claims by checking holistic revisability, normative vs. causal standing, conceptual receptivity, hinge status, and factive safety.',
    steps: [
      {
        phase: '1. Analytic-Synthetic & Holism Audit (Quine)',
        operation:
          'Examine whether an argument treats an entrenched core principle as immune to empirical pressure rather than pragmatically protected by minimum mutilation.',
        edgeCaseFailure:
          'Labeling conventional paradigms "logically unrevisable" (e.g. Euclidean geometry before general relativity).',
      },
      {
        phase: '2. Reasons vs. Causes Separation (Sellars / Brandom)',
        operation:
          'Verify whether sensory input or neurochemistry is being treated as raw self-justifying evidence rather than mediated by conceptual and inferential mastery.',
        edgeCaseFailure:
          'Equating a parrot’s reliable red-squawking stimulus-response with justified perceptual knowledge.',
      },
      {
        phase: '3. Coherentism vs. Conceptual Receptivity Check (Davidson / McDowell)',
        operation:
          'Test whether worldly contact acts solely as blind causal nudges (leaving "spinning in a void") or passively engages conceptual capacities in experience.',
        edgeCaseFailure:
          'Forcing a false choice between raw sense-data Givenness and complete detachment from empirical constraint.',
      },
      {
        phase: '4. Hinge Status vs. Ordinary Empirical Claim (Wittgenstein / Stroud)',
        operation:
          'Check if a proposition ("Hands exist," "Earth is old") functions as an ungrounded frame-rule (hinge) rather than an ordinary testable empirical hypothesis.',
        edgeCaseFailure:
          'Accepting Moore’s "I know I have a hand!" as a normal proof—which hands the skeptic an opening to demand prior evidence.',
      },
      {
        phase: '5. Knowledge-First & Safety Margin Audit (Williamson)',
        operation:
          'Evaluate evidence via `E = K` (known worldly facts) and test whether putative Cartesian certainty claims fail anti-luminosity across borderline transitions.',
        edgeCaseFailure:
          'Assuming sincere internal introspection automatically yields safe, luminous knowledge across gradual perceptual shifts.',
      },
    ],
    workedCase: {
      scenario:
        'A neuro-epistemologist claims a brain scanner proves eyewitness certainty is infallible whenever V4 color neurons fire brightly—and concludes Cartesian external-world skepticism is defeated by reading raw neural firing patterns directly.',
      diagnosis:
        'Step 2 (Sellars) flags raw V4 neural firing as a causal state inside the space of natural law—it cannot justify a belief without conceptual calibration. Step 4 (Stroud/Wittgenstein) flags that assuming the scanner itself sits inside external physical space already presupposes what Cartesian skepticism doubts. Step 5 (Williamson) adds anti-luminosity: smoothly varying V4 amplitudes break any guaranteed bright inner threshold.',
    },
    applyInDebateOrTeaching:
      'Deploy this ladder whenever someone claims "raw data speaks for itself" or "introspection proves I can’t be mistaken right now."',
  },
  {
    id: 'prot-agency-identity-audit',
    title: 'Hierarchical Agency, Reactive Attitudes & Personal Survival Protocol',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    purpose:
      'Disentangle free will, moral responsibility, manipulation threats, personal survival, and intergenerational harm across post-1950 moral psychology.',
    steps: [
      {
        phase: '1. Regulative Alternatives vs. Guidance Control (Frankfurt / Fischer)',
        operation:
          'Check whether moral accountability actually requires open counterfactual forks (PAP) or whether an agent’s actual-sequence mechanism is moderately reasons-responsive and owned.',
        edgeCaseFailure:
          'Declaring a willing assassin blameless solely because a hidden backup neurochip stood idle.',
      },
      {
        phase: '2. Volitional Hierarchy & Wholeheartedness Check (Frankfurt / Watson)',
        operation:
          'Examine whether the agent’s effective first-order desire aligns with wholehearted second-order volitions and valuational commitments rather than wanton impulse or external manipulation.',
        edgeCaseFailure:
          'Mistaking compulsive addiction ("doing what one desperately desires to resist") for free will simply because no handcuffs exist.',
      },
      {
        phase: '3. Excuse vs. Exemption Audit (Strawson)',
        operation:
          'Distinguish local situational excuses ("he didn’t see the ice") from wholesale participant-stance exemptions ("severe delusion"), avoiding over-generalized objective stances.',
        edgeCaseFailure:
          'Treating universal neural causation as equivalent to localized clinical brainwashing.',
      },
      {
        phase: '4. Numerical Identity vs. Relation R Split (Parfit)',
        operation:
          'In fission, cloning, or radical transformation puzzles, track continuous overlapping psychological connectedness/continuity separately from one-to-one numerical identity.',
        edgeCaseFailure:
          'Equating branching survival with death purely because `A = B` and `A = C` violate transitivity.',
      },
      {
        phase: '5. Person-Affecting vs. Non-Identity Check (Parfit / Williams)',
        operation:
          'Ask whether a policy alters *who* comes into existence (triggering Non-Identity) and whether impartial demands violate an agent’s foundational ground projects ("one thought too many").',
        edgeCaseFailure:
          'Defending reckless future depletion by claiming no resulting future citizen was made worse off than never being born.',
      },
    ],
    workedCase: {
      scenario:
        'A neural-implant startup offers an executive an algorithmic mood-stabilizer that eliminates ambivalence overnight while secretly overwriting her career goals to favor corporate profits, and she signs up voluntarily because she wanted less stress.',
      diagnosis:
        'Step 1 & 2 (Frankfurt/Watson/Fischer): Even though she "acted without handcuffs," the resulting desires fail *historical ownership* and authentic reasons-responsiveness because external manipulation bypassed her reflective capacities. Step 3 (Strawson): To the extent her modified choices stem from covert neural engineering rather than wholehearted caring, blame and praise shift from participant responsibility toward compromised agency.',
    },
    applyInDebateOrTeaching:
      'Always separate three distinct questions in free-will debates: "Could they do otherwise?", "Did they endorse their own motive wholeheartedly?", and "Who engineered that motive?"',
  },
  {
    id: 'prot-justice-critical-theory-audit',
    title: 'Normative Political, Communicative & Biopolitical Power Audit',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    purpose:
      'Analyze laws, social policies, and institutional reforms simultaneously through Rawlsian/Senian justice metrics, Habermasian discourse validity, and Foucauldian/Butlerian genealogical power.',
    steps: [
      {
        phase: '1. Basic Structure & Lexical Liberties Check (Rawls)',
        operation:
          'Test whether an institution safeguards equal basic liberties lexically before maximizing aggregate utility or tolerating worst-off inequality.',
        edgeCaseFailure:
          'Trading voting rights or religious liberty for GDP boosts—violating Rawls’s lexical priority.',
      },
      {
        phase: '2. Capability Conversion & Historical Entitlement Check (Sen / Nozick)',
        operation:
          'Evaluate real substantive capabilities across varied personal/social conversion factors alongside historical legitimacy of acquisitions and transfers.',
        edgeCaseFailure:
          'Giving unequal individuals identical cash/tools and proclaiming "equal opportunity" while ignoring disability or social stigma.',
      },
      {
        phase: '3. Public Reason vs. Comprehensive Dogma Audit (Rawls / Habermas)',
        operation:
          'Check whether coercive public laws rest on shared political reasons and co-original democratic procedures rather than sectarian doctrines or monological theory.',
        edgeCaseFailure:
          'Mistaking a fragile power-truce (*modus vivendi*) for a stable moral *overlapping consensus*.',
      },
      {
        phase: '4. Lifeworld Colonization & Redistribution-Recognition Balance (Habermas / Fraser)',
        operation:
          'Inspect whether money/bureaucratic KPIs are hollowing out communicative solidarity, and address economic maldistribution alongside cultural misrecognition without collapsing either.',
        edgeCaseFailure:
          'Offering purely symbolic diversity slogans (affirmative recognition) while leaving structural poverty untouched.',
      },
      {
        phase: '5. Productive Biopower, Epistemic Injustice & Citationality (Foucault / Butler / Fricker)',
        operation:
          'Audit how institutional categories actively produce "normal/deviant" subjects, apportion grievability, or inflict testimonial and hermeneutical credibility deficits.',
        edgeCaseFailure:
          'Assuming an institution is neutral simply because no explicit censoring law bans dissent.',
      },
    ],
    workedCase: {
      scenario:
        'A municipal government outsources homeless-shelter intake to a private algorithmic scoring platform that denies beds to residents lacking formal employment records, while city leaders celebrate "neutral data-driven welfare efficiency."',
      diagnosis:
        'Step 1 & 2 (Rawls/Sen): The policy lowers the worst-off floor and penalizes lacking conversion capacities rather than enhancing basic shelter capabilities. Step 4 (Habermas/Fraser): Administrative/economic metrics colonize human solidarity while inflicting class maldistribution and status misrecognition. Step 5 (Foucault/Fricker): The intake algorithm operates as biopolitical classification sorting "deserving" vs. "abject" bodies while inflicting testimonial injustice on unhoused residents whose lived testimony cannot enter rigid data fields.',
    },
    applyInDebateOrTeaching:
      'Use this 5-step dual lens to bridge analytic political philosophy and continental critical theory without falling into tribal caricature.',
  },
  {
    id: 'prot-deconstruction-interpretation-audit',
    title: 'Radical Interpretation, Deconstruction & Conceptual-Scheme Stress Test',
    subfield: 'Radical Translation, Interpretation & Anti-Skepticism',
    purpose:
      'Analyze claims about untranslatable worldviews, binary oppositions, textual origins, and skeptical world-detachment.',
    steps: [
      {
        phase: '1. Charity & Holding-True Calibration (Davidson)',
        operation:
          'Check whether seeming conceptual alienness actually reflects translator bias rather than maximizing shared baseline truths via the Principle of Charity.',
        edgeCaseFailure:
          'Interpreting unfamiliar speakers as believing glaringly self-contradictory absurdities ("2+2=7") instead of questioning one’s translation manual.',
      },
      {
        phase: '2. Scheme-Content Dualism Check (Davidson’s Third Dogma)',
        operation:
          'Examine whether the argument splits raw unconceptualized experience from an arbitrary organizing conceptual grid—and verify whether "untranslatable" languages actually fail translatability.',
        edgeCaseFailure:
          'Treating local lexical differences (e.g., snow vocabulary) as proof of mutually inaccessible metaphysical realities.',
      },
      {
        phase: '3. Causal Triangulation & BIV Externalism Check (Davidson / Putnam)',
        operation:
          'Trace how shared external objects anchor both meaning and first-person authority, checking whether historical causal contact holds (unlike Swampman or lifelong BIVs).',
        edgeCaseFailure:
          'Extending Putnam’s BIV proof to someone kidnapped last night while keeping yesterday’s causal semantic ties.',
      },
      {
        phase: '4. Double-Gesture Deconstruction (Derrida)',
        operation:
          'Locate privileged binary hierarchies (speech/writing, natural/artificial, original/copy), invert their dependency, and show how *iterability* and *différance* already inhabit the "pure" term.',
        edgeCaseFailure:
          'Stopping at simple reversal ("writing beats speech!") or claiming Derrida thinks physical reality is made of ink.',
      },
      {
        phase: '5. Ameliorative vs. Genealogical Reconstruction (Haslanger / Fricker)',
        operation:
          'Assess whether contested social concepts need historical deconstruction, hermeneutical gap-filling, or explicit ameliorative engineering for justice.',
        edgeCaseFailure:
          'Assuming proving a category is socially constructed renders it unreal or powerless.',
      },
    ],
    workedCase: {
      scenario:
        'A cultural theorist declares that two rival political movements inhabit completely untranslatable conceptual schemes governed by pure self-present oral authenticity versus corrupted digital writing, making dialogue impossible.',
      diagnosis:
        'Step 1 & 2 (Davidson): Claiming two factions understand each other’s slogans well enough to fight over them already refutes total untranslatability—disagreement presupposes massive shared truth and charity. Step 4 (Derrida): Elevating "pure oral presence" over digital inscription repeats classic logocentrism; even spoken rallies rely on citational *iterability* and media repetition. Step 5 (Haslanger/Fricker): The genuine deadlock stems not from alien conceptual planets, but from remediable hermeneutical gaps and unequal power over shared social categories.',
    },
    applyInDebateOrTeaching:
      'Whenever someone invokes "totally different conceptual worlds" or "pure original authenticity," deploy Davidson’s charity test and Derrida’s iterability test together.',
  },
];

export const addedWisdom: string[] = [
  'Sellars (1956, Myth of Jones): Private inner thoughts are introduced first as explanatory theoretical posits modeled on overt speech—defeating both Cartesian infallibility and naive behaviorism.',
  'Sellars (1962): Stereoscopic philosophy fuses the scientific image (what fundamentally exists) with the manifest image (the normative community of rational persons).',
  'McDowell (1994): Conceptual capacities are drawn into passive perceptual receptivity via second-nature Bildung—stopping coherentism from "spinning in a void."',
  'Brandom (1994): Semantic content arises from social deontic scorekeeping in the game of giving and asking for reasons—separating concept-users from trained parrots.',
  'Rorty (1979, 1989): Philosophy drops its claim to be the Mirror of Nature, dividing private ironic self-redescription from public liberal solidarity against cruelty.',
  'Williamson (2000): Knowledge is an irreducible factive mental state (`E = K`), and safety margins refute Cartesian mental luminosity via Sorites transitions.',
  'Austin (1962): Utterances execute locutionary sense, conventional illocutionary acts (promising, betting), and downstream perlocutionary causal effects.',
  'Grice (1975): Speakers communicate implicit truths by flouting the Cooperative Principle’s four maxims—producing cancellable conversational implicatures.',
  'Strawson (1950) & Donnellan (1966): People refer, not abstract sentences; definite descriptions operate either attributively (whoever fits) or referentially (picking out *that* specific person even if misdescribed).',
  'Putnam (1975) & Burge (1979): Neither natural kinds (Twin Earth H₂O/XYZ) nor everyday social concepts ("arthritis") are fixed purely inside individual skulls.',
  'Anscombe (1957): Intentional actions answer "Why?" via non-observational practical knowledge, exhibiting world-to-mind ("shopping list") direction of fit.',
  'Strawson (1962): Participant reactive attitudes (resentment, gratitude) sustain moral accountability from inside human social life regardless of determinism.',
  'Fischer & Ravizza (1998): Semicompatibilism grounds responsibility in guidance control—owning a moderately reasons-responsive mechanism—even without regulative alternatives.',
  'Williams (1976, 1979) & Nagel (1979): Outcome and circumstance luck shape moral verdicts, practical reasons must tie to subjective motivations (S), and impartial calculus demands "one thought too many."',
  'Parfit (2011, On What Matters): Revised Kantianism, Scanlonian contractualism, and rule consequentialism converge on the Triple Theory underpinned by non-ontological normative realism.',
  'Rawls (1971, 1993): Veil of ignorance secures lexical equal liberties and the Difference Principle; Political Liberalism anchors pluralistic stability in public reason and overlapping consensus.',
  'Nozick (1974), Sen (1999) & Scanlon (1998): Wilt Chamberlain proves liberty upsets distributional patterns; capabilities measure real freedom over mere goods; contractualism rejects summing trivial joys over severe individual complaints.',
  'Habermas (1992, 1995) & Fraser (2003): Private rights and public democratic autonomy are co-original; social justice requires pairing economic redistribution with cultural status recognition.',
  'Derrida (1967, 1972) & Fricker (2007): Différance and iterability show pure presence relies on repeatable traces; epistemic injustice harms knowers via testimonial prejudice and hermeneutical gaps.',
  'Davidson (1970, 1974), Lewis (1986) & Kim (1998): Charity refutes the Third Dogma of conceptual schemes; Lewis reduces modality to concrete worlds; Kim presses non-reductive anomalous monism into the causal exclusion dilemma.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'script-rec-epist',
    topic: 'Knowledge-First & Anti-Luminosity vs. Myth of the Given',
    subfield: 'Post-Positivist Epistemology & Knowledge First',
    noviceExplanation:
      'For centuries, philosophers thought knowledge started inside your own head with crystal-clear feelings ("I’m 100% sure I feel pain or see red right now") and built outward like Lego blocks. Sellars showed raw feelings without words and concepts cannot serve as courtroom reasons at all, and Williamson proved there is no magic bright spotlight inside your mind where feeling something guarantees knowing you feel it.',
    expertDefense:
      'Pairing Sellars’s normative attack on the Myth of the Given with Williamson’s anti-luminosity Sorites preserves fallibilism without conceding skepticism: while conceptual capacities operate passively in experience (McDowell) and `E = K` anchors evidence directly in known worldly facts, safety margins across micro-transitions forbid treating introspection as an infallible Cartesian foundation.',
    socraticSequence: [
      'If a baby or a thermostat registers red light causally without knowing the concept of color or standard lighting, does that causal reaction *justify* a scientific claim?',
      'Suppose we warm a freezing room by imperceptible fractions of a degree every second: at the exact borderline moment you stop feeling cold, could your mind infallibly distinguish that millisecond from the next?',
      'If internal feelings aren’t luminous foundations and don’t justify claims on their own, why not stop trying to build knowledge out of inner beliefs and start with knowledge itself as our basic link to the world?',
    ],
    memorableAnalogy:
      'Think of stepping out of a freezing lake into gradual noon sunlight: no internal alarm buzzes at the exact instant "cold" turns "neutral," yet you undeniably know you were freezing at dawn and warm at noon.',
    commonAudienceTrap:
      'Assuming rejecting Cartesian foundationalism or luminosity means denying conscious experience exists—Sellars and Williamson reject *epistemic infallibility without concepts*, not phenomenal consciousness.',
  },
  {
    id: 'script-rec-lang',
    topic: 'Rigid Designators, Twin Earth & Rule-Following',
    subfield: 'Ordinary Language, Rule-Following & Modal Semantics',
    noviceExplanation:
      'Before Kripke and Putnam, philosophers assumed a word’s meaning was like a short dictionary checklist inside your skull. Kripke proved names like "Aristotle" stick to the actual person across imagined worlds even if all our biography facts were wrong, and Putnam showed two identical twins on Earth (H₂O) and Twin Earth (XYZ) mean totally different liquids because "meanings just ain’t in the head."',
    expertDefense:
      'Separating reference-fixing contingencies from rigid modal designation accounts cleanly for necessary *a posteriori* identities without collapsing into linguistic convention; meanwhile, Kripke’s 1982 rule-following challenge forces semanticists to recognize that finite individual dispositions lack normative error-correction unless embedded inside communal assertability or custom-grounded practice (§201).',
    socraticSequence: [
      'Suppose tomorrow historians proved a secret scholar named Schmidt actually wrote the incompleteness theorem and Gödel stole it—when you say "Gödel," who are you actually talking about?',
      'If two molecularly identical Earth and Twin Earth speakers in 1750 say "water," why do their sentences have different truth conditions despite identical brains?',
      'If you have never added numbers above 57 before today, what inside your finite past brain stops a skeptic from claiming you always meant *quus* instead of *plus*?',
    ],
    memorableAnalogy:
      'A proper name works like a physical tracking tag attached at birth rather than a resume listing jobs—even if every line on the resume turns out false, the tag stays clipped to the person.',
    commonAudienceTrap:
      'Confusing "necessary" (true across all possible worlds) with "a priori" (knowable from an armchair)—Kripke proved empirical discoveries like "Water = H₂O" can still be metaphysically necessary.',
  },
  {
    id: 'script-rec-agency',
    topic: 'Frankfurt Cases, Reactive Attitudes & Parfit’s Relation R',
    subfield: 'Agency, Personal Identity & Moral Responsibility',
    noviceExplanation:
      'Most people assume two things about responsibility and survival: first, you’re only responsible if you could have done otherwise; second, surviving means keeping the exact same soul or body. Frankfurt’s idle-neurochip thought experiment proves you’re responsible if *you* acted for your own reasons even with backup chains locked; Parfit’s brain-split proves what really matters in surviving is continuing your memories, values, and care—not a single indivisible ego.',
    expertDefense:
      'Integrating Strawson’s participant reactive attitudes with Fischer & Ravizza’s guidance control explains accountability via reasons-responsive ownership of the actual causal pathway without libertarian magic; analogously, Parfit’s decomposition of Relation R dissolves Cartesian non-reductionism in fission cases while generating the Non-Identity Problem for purely person-affecting ethics.',
    socraticSequence: [
      'In a dual-control driver’s-ed car, if you steer smoothly onto the curb purely because you wanted coffee and the instructor’s hidden brake never activated, are you still responsible for steering there?',
      'If an addict desperately hates their craving yet acts on it anyway, do they have freedom of action, freedom of will, both, or neither?',
      'If surgeons split your brain hemispheres into two healthy twin bodies who both remember your childhood and love your family, did you die, become *both* people, or survive along two Relation R branches?',
    ],
    memorableAnalogy:
      'Surviving fission is like a healthy amoeba dividing into two thriving daughter cells—neither equals the single original logically, yet calling division "death" confuses bookkeeping with tragedy.',
    commonAudienceTrap:
      'Reading Parfit’s "identity is not what matters" as saying memories don’t matter or selfishness is great—Parfit claims *psychological continuity (Relation R)* matters deeply, while weakening ego-barriers supports *greater* altruistic concern.',
  },
  {
    id: 'script-rec-political',
    topic: 'Rawls’s Veil, Nozick’s Wilt & Sen’s Capabilities',
    subfield: 'Justice, Deliberative Democracy & Critical Theory',
    noviceExplanation:
      'How do you design a fair society without rigging the rules for yourself? Rawls tells us to pick laws blindfolded ("Veil of Ignorance") so we protect everyone’s basic rights and raise the worst-off floor. Nozick protests that letting fans voluntarily toss quarters to Wilt Chamberlain immediately breaks any equal slice—while Amartya Sen points out that giving everyone the exact same bicycle still fails someone who cannot walk.',
    expertDefense:
      'Comparing Rawls’s lexical Difference Principle, Nozick’s historical entitlement, and Sen’s capability conversion exposes three distinct axes of distributive justice—pattern vs. process, primary resources vs. real substantive freedoms, and monological veil reasoning vs. Habermasian co-original democratic deliberation and Fraserian recognition-redistribution.',
    socraticSequence: [
      'Behind a veil where you could wake up either as a billionaire CEO or a chronically ill janitor, would you gamble away basic speech rights for a tiny chance at higher average GDP?',
      'If a million fans voluntarily pay Wilt Chamberlain 25 cents each in a completely fair starting world, what exactly gives a government moral authority to tax Wilt afterward?',
      'If one person lives a life of malnutrition and another fasts voluntarily for spiritual reasons, why do identical calorie numbers conceal completely opposite degrees of justice?',
    ],
    memorableAnalogy:
      'Think of dividing a pie before knowing which slice you get (Rawls), watching players freely trade slices afterward (Nozick), and checking whether a lactose-intolerant guest can actually digest pie at all (Sen).',
    commonAudienceTrap:
      'Assuming Rawls’s Difference Principle demands equal pay for everyone—it *permits* huge inequalities *provided* those incentives raise the absolute prospects of the least advantaged.',
  },
  {
    id: 'script-rec-power',
    topic: 'Foucault’s Biopower, Derrida’s Iterability & Butler’s Performativity',
    subfield: 'Genealogy, Deconstruction & Feminist Performativity',
    noviceExplanation:
      'When people think of power, they picture a king yelling "Stop!" Foucault noticed modern power works more like fitness trackers, medical charts, and classrooms—shaping what we even consider "normal." Derrida and Butler apply that insight to language and gender: words and gender norms aren’t fixed eternal essences inside us; they stay real only by being endlessly repeated and cited across social life, leaving small openings to shift the script.',
    expertDefense:
      'Tracing the theoretical bridge from Foucault’s productive *pouvoir-savoir* and Derrida’s anti-logocentric *iterability* to Butler’s compelled *materialization* refutes caricature accusations of linguistic idealism or theatrical voluntarism, while connecting seamlessly with Fricker’s epistemic injustice and Haslanger’s ameliorative structural definitions.',
    socraticSequence: [
      'Does a modern university grading rubric merely *repress* pre-existing students, or does it actively *produce* categories of "gifted," "at-risk," and self-monitoring behavior?',
      'Why does a wedding vow spoken on a theater stage fail to marry the actors legally, yet prove something essential about how real wedding vows work?',
      'If nobody wakes up picking a gender like a morning shirt from a closet, how can political subversion occur *within* compelled citational norms?',
    ],
    memorableAnalogy:
      'Gender works not like stepping onto a stage wearing a costume you picked freely, but like rehearsing a legal ritual every day from birth where even slight creative mis-citations gradually alter the script.',
    commonAudienceTrap:
      'Equating Butler’s "performativity" with consumer choice or claiming Derrida said physical reality doesn’t exist—both explicitly analyze material, institutional constraint.',
  },
  {
    id: 'script-rec-interpretation',
    topic: 'Gavagai, Davidson’s Charity & On Certainty Hinges',
    subfield: 'Radical Translation, Interpretation & Anti-Skepticism',
    noviceExplanation:
      'If you land in an unknown culture and a local shouts "Gavagai!" as a rabbit runs past, how do you know they mean "rabbit" instead of "undetached rabbit parts"? Quine says all pointing behavior leaves multiple conflicting dictionaries tied! Davidson replies we understand strangers only by assuming they mostly agree with reality ("Principle of Charity"), and Wittgenstein adds we never prove bedrock certainties like "I have hands"—they are the hinges our whole life swings on.',
    expertDefense:
      'Distinguishing Quine’s proximal stimulus relativity from Davidson’s distal triangular interpretation resolves why Davidson rejects radical conceptual schemes (the Third Dogma), while contrasting Putnam’s causal BIV proof against Wittgenstein’s *On Certainty* clarifies why global skepticism breaks pragmatic grammar rather than falling to ordinary empirical proofs.',
    socraticSequence: [
      'Every time you point at a whole rabbit, aren’t you simultaneously pointing at a connected collection of rabbit parts—so what behavioral test alone separates "rabbit" from "rabbit-stage"?',
      'Suppose an anthropologist translates an isolated village’s words and finds every single sentence translates as "Two plus two equals seven" or "Fire freezes water"—who erred, the villagers or the translator?',
      'If someone kidnaps your brain into a vat *tonight* while you sleep, does Putnam’s "Brains in a Vat" semantic proof still prove your sentence "I am a BIV" is false?',
    ],
    memorableAnalogy:
      'If you want a door to swing freely so you can test and open new rooms (empirical inquiry), you cannot simultaneously unscrew the wall hinges (background world-certainties).',
    commonAudienceTrap:
      'Thinking Davidson’s Principle of Charity means "politely pretend everyone is right about politics"—Charity is a technical constraint requiring shared baseline physical truths so disagreement becomes legible at all.',
  },
  {
    id: 'script-rec-metaphysics',
    topic: 'Lewis’s Concrete Worlds, Anomalous Monism & Kim’s Exclusion',
    subfield: 'Analytic Metaphysics, Modality & Post-Analytic Synthesis',
    noviceExplanation:
      'Philosophers after 1950 stopped dismissing metaphysics and asked two wild questions: First, what makes statements like "I could have been a violinist" true? David Lewis famously bit the bullet and said other possible universes are physically real places just like ours! Second, if thoughts are real brain events without rigid physics-style thought laws (Davidson), how does a thought actually move your arm without your brain chemistry doing 100% of the work (Kim)?',
    expertDefense:
      'Contrasting Marcus/Kripke’s abstract *de re* essentialism with Lewis’s concrete counterpart modal realism reveals deep trade-offs between ontological parsimony and reductive systematicity; simultaneously, Kim’s causal exclusion argument squeezes Davidson’s anomalous monism between physical causal closure and mental irrelevance, setting the central agenda for proportionality and subset-realization replies.',
    socraticSequence: [
      'When Quine complains "the number of planets is > 7" changes truth under "necessarily" depending on how we name 9, is he uncovering a flaw in modal reality or a confusion between *de dicto* and *de re* scope?',
      'If David Lewis claims other possible worlds are real physical universes causally sealed off from ours, what justifies calling *our* universe "the actual world"?',
      'If your neural firing P₁ is already 100% physically sufficient to raise your arm P₂, what causal work remains left over for your irreducible mental pain M₁?',
    ],
    memorableAnalogy:
      'Kim’s exclusion puzzle is like two people claiming credit for flipping a light switch when one person’s finger (brain state) is already physically glued to the breaker—leaving the mental property looking like a backseat passenger with a toy wheel.',
    commonAudienceTrap:
      'Conflating Davidson’s *token identity* (this exact thought = this exact neural firing) with *type identity* (every possible pain across species = identical C-fibers)—Davidson defends token identity precisely while denying type laws.',
  },
];
