import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
} from '../../../types/philosophy.ts';
import { SF } from './concepts.ts';

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Act–Content–Object Anti-Container Triangulation',
    subfield: SF.brentanoEarlyHusserl,
    mechanics:
      'Whenever philosophers collapse mental state, representational medium, and intended target into one box, phenomenology splits real temporal *act*, ideal/noematic *sense-matter*, and transcendent *object*—preserving intentionality even toward unicorns or contradictions without populating the skull with miniature doubles.',
    canonicalExamples: [
      'Twardowski’s 1894 tripartite distinction between presentation act, immanent content, and object',
      'Husserl’s Logical Investigation V separating act-quality, act-matter, and fulfilling intuition',
      'East Coast noema reading rejecting Fregean mental intermediaries (Drummond, Sokolowski)',
    ],
    recognitionCue:
      'Look for puzzles asking "How can we think about Pegasus or round squares if they don’t exist?" or claims that intentionality traps us inside internal copies.',
    teachingHook:
      'Point through the telescope lens to Jupiter: differing descriptions ("Morning Star" vs. "Evening Star") vary the lens, not the planet.',
    linkedConceptIds: [
      'brentano-intentional-inexistence',
      'twardowski-content-vs-object',
      'west-vs-east-coast-noema',
    ],
  },
  {
    name: 'Empty-to-Fulfilled Epistemic Gradients',
    subfield: SF.brentanoEarlyHusserl,
    mechanics:
      'Phenomenology treats cognition not as binary "true belief vs. zero belief," but as an intentional spectrum moving from *empty signitive speech* (talking blindly about a glacier) toward partial intuitive *fulfillment* (*Evidenz*) across sensory and founded *categorial intuition*.',
    canonicalExamples: [
      'Husserl’s Logical Investigation VI distinction between signitive intention and intuitive fulfillment',
      'Categorial intuition fulfilling states of affairs ("the paper IS white")',
      'Crisis Appendix III distinction between empty symbolic technization and reactivated evidence',
    ],
    recognitionCue:
      'Appears whenever an account contrasts understanding words fluently in the dark versus encountering the state of affairs firsthand.',
    teachingHook:
      'Contrast reciting a friend’s description of Paris (empty intention) with turning the corner and seeing the Eiffel Tower in morning fog (intuitive fulfillment).',
    linkedConceptIds: [
      'husserl-expression-vs-indication',
      'husserl-mereology-categorial-intuition',
      'husserl-habituality-sedimentation',
    ],
  },
  {
    name: 'Attitudinal Shift Over Metaphysical Multiplication',
    subfield: SF.transcendentalEidetic,
    mechanics:
      'Rather than inventing ghostly second realms behind everyday reality, Husserlian reductions change our *reflective attitude*—bracketed epoché shifts gaze from naive factual positing toward *how* meaning is constituted, while the personalistic attitude shifts from blind physicalism back to lived motivation.',
    canonicalExamples: [
      'Epoché suspending the general thesis of the natural attitude without negating external reality (Ideas I §31)',
      'East Coast reading of noema as the same worldly tree viewed strictly *as intended*',
      'Ideas II contrast between naturalistic and personalistic attitudes toward the same human tears',
    ],
    recognitionCue:
      'Spot debates asking "Where does the noema live?" or "Does Husserl believe there are two trees—one physical and one phenomenal?"',
    teachingHook:
      'Watching a movie as a gripping drama versus watching the exact same screen as an editing technician requires zero extra screens—only a shift of attitude.',
    linkedConceptIds: [
      'husserl-epoche-vs-cartesian-doubt',
      'west-vs-east-coast-noema',
      'husserl-ideas-ii-personalistic-attitude',
    ],
  },
  {
    name: 'Horizonality & Necessary Perspectival Incompleteness',
    subfield: SF.transcendentalEidetic,
    mechanics:
      'Spatial transcendence never delivers total 360-degree omniscience at once; every perceived face (*Abschattung*) relies on co-intended unseen inner/outer horizons and kinesthetic "if–then" paths, explaining both solid 3D objectivity and perceptual surprise.',
    canonicalExamples: [
      'Husserl’s Ideas I §§41–44 argument that even God perceives spatial solids via profiles',
      'The hollow wax apple exploding empty tactile horizons upon pickup (Experience and Judgment)',
      'Determinable X anchoring shifting predicates across continuous perception',
    ],
    recognitionCue:
      'Look for arguments testing whether perceptual completeness is physically impossible vs. eidetically contradictory for spatial solids.',
    teachingHook:
      'Ask why an unexpected hollow plastic fruit shocks you: surprise proves your eyes already wrote an implicit tactile check on the object’s horizon.',
    linkedConceptIds: [
      'husserl-abschattungen-horizon-structure',
      'husserl-principle-of-all-principles',
      'husserl-imaginative-variation-eidos',
    ],
  },
  {
    name: 'Eidetic Boundary-Testing via Free Phantasy',
    subfield: SF.transcendentalEidetic,
    mechanics:
      'Instead of generalizing inductively over past surveys, phenomenology deliberately varies accidental qualities in imagination until hitting an absolute collapse threshold—distinguishing contingent facts from synthetic a priori *eidos* and founded mereological laws.',
    canonicalExamples: [
      'Husserl’s imaginative variation in Ideas I §70 and Experience and Judgment §87',
      'Mereological proof that color cannot exist independent of spatial extension (LU III)',
      'Eidetic distinction between dependent *moments* and separable *pieces*',
    ],
    recognitionCue:
      'Watch for "try imagining X without Y—does X cease to be an X altogether?" tests.',
    teachingHook:
      'You can imagine a silent purple piano concerto played underwater, yet strip away temporal succession and "melody" disappears—free variation found the invariant floor.',
    linkedConceptIds: [
      'husserl-imaginative-variation-eidos',
      'husserl-mereology-categorial-intuition',
    ],
  },
  {
    name: 'Self-Unifying Temporal Stream Without Meta-Observer',
    subfield: SF.timePassiveLifeworld,
    mechanics:
      'To avoid infinite regresses of higher-order inner eyes watching inner eyes, phenomenology discovers horizontal temporal self-manifestation: *Längsintentionalität* (longitudinal retention) and pre-reflective *conscience (de) soi* unify experience intrinsically within one streaming present.',
    canonicalExamples: [
      'Husserl’s Internal Time-Consciousness §39 double intentionality (Quer- vs. Längsintentionalität)',
      'Sartre’s non-thetic *conscience (de) soi* avoiding a hidden ego behind consciousness',
      'Zahavi’s one-level *for-me-ness* refuting Rosenthal’s Higher-Order Thought regress',
    ],
    recognitionCue:
      'Triggers whenever a theory posits a separate unconscious monitor or second-order reflection to explain why experience is conscious.',
    teachingHook:
      'Light does not require a second tiny flashlight to illuminate the light beam; consciousness illuminates itself horizontally as it streams.',
    linkedConceptIds: [
      'husserl-protention-and-double-intentionality',
      'zahavi-minimal-self',
      'sartre-transcendence-of-ego-freedom',
    ],
  },
  {
    name: 'Sedimentation–Reactivation Oscillation in Culture & Science',
    subfield: SF.timePassiveLifeworld,
    mechanics:
      'Human knowledge advances by compressing hard-won intuitive discoveries into handy habits and written symbols (*sedimentation*), yet every leap forward risks amnesiac *technization*—requiring periodic *Crisis*-style reactivation back to concrete lifeworld evidence.',
    canonicalExamples: [
      'Husserl’s "Origin of Geometry" analysis of written transmission and forgotten evidence',
      'Galilean physics mistaking the idealized mathematical *Ideenkleid* for concrete reality (Crisis §9)',
      'Egoic *Habitualitäten* solidifying past decisions into character traits (Cartesian Meditations §32)',
    ],
    recognitionCue:
      'Look for critiques of blind rule-following, automated equations, or scientific models that forget how measurements connect to ordinary experience.',
    teachingHook:
      'Compare using calculator buttons you no longer understand with clicking "accept" on statistical dashboards detached from real patients.',
    linkedConceptIds: [
      'husserl-habituality-sedimentation',
      'crisis-lebenswelt',
      'husserl-static-genetic-generative',
    ],
  },
  {
    name: 'Passive Pre-Configuration Beneath Active Judgment',
    subfield: SF.timePassiveLifeworld,
    mechanics:
      'Before any explicit conceptual judgment or linguistic assertion fires, passive temporal flow, sensory contrast (*Affektion*), bodily kinesthesia, and sedimented associations have already structured an alluring figure-ground world.',
    canonicalExamples: [
      'Husserl’s Passive Synthesis lectures on affective allure and associative fusion',
      'Heidegger’s pre-predicative hermeneutic "as" grounding propositional *apophantic* "as" (§33)',
      'Merleau-Ponty’s motor intentionality and figure-ground gestalt prior to intellectualism',
    ],
    recognitionCue:
      'Spotted whenever an argument proves active reason or explicit propositions arrive *late* on a scene already organized bodily and affectively.',
    teachingHook:
      'Notice how a flashing brake light captures your foot and gaze long before an inner narrator says "That red object is decelerating."',
    linkedConceptIds: [
      'husserl-passive-synthesis-affection',
      'heidegger-befindlichkeit-verstehen-rede',
      'merleau-ponty-embodiment',
    ],
  },
  {
    name: 'Non-Fusion Boundary Preservation in Genuine Empathy',
    subfield: SF.intersubjectivitySocial,
    mechanics:
      'True phenomenological intersubjectivity protects the asymmetry between self and other: if my experience fused completely with yours, I would just suffer *my own* pain and lose the capacity to recognize or help *you* as genuinely other.',
    canonicalExamples: [
      'Husserl’s 5th Meditation insistence that the Other’s interiority is *appresented*, never given firsthand',
      'Edith Stein’s contrast between primordial empathizing act and non-primordial empathized content',
      'Max Scheler’s razor dividing genuine *Mitgefühl* from blind emotional contagion and identification',
    ],
    recognitionCue:
      'Appears when debating emotional contagion, mirror neurons, or naive definitions of empathy as "literally becoming one with someone."',
    teachingHook:
      'A lifeguard who catches a drowning swimmer’s panic drowns alongside them; empathy grasps terror *as theirs* while staying anchored to act.',
    linkedConceptIds: [
      'husserl-eigenheitssphaere-pairing',
      'stein-empathy-three-stages',
      'scheler-sympathy-contagion',
    ],
  },
  {
    name: 'Direct Expressive Perception vs. Hidden-Mind Inference',
    subfield: SF.intersubjectivitySocial,
    mechanics:
      'Phenomenology rejects the Cartesian dogma that we first see colorless skin-puppets and infer hidden ghostly minds behind them; instead, anger, shyness, and joy shine immediately in expressive posture, blush, and shared practical action.',
    canonicalExamples: [
      'Max Scheler’s direct perception of shame in a blush and joy in laughter',
      'Heidegger’s co-original *Mitsein* refuting solitary analogical bridges (§26)',
      'Shaun Gallagher & Dan Zahavi’s Interaction Theory opposing Theory-Theory and Simulation-Theory',
    ],
    recognitionCue:
      'Look for critiques of "Theory of Mind" mindreading or "problem of other minds" puzzles built on hidden mental boxes.',
    teachingHook:
      'You don’t compute an algebraic hypothesis when someone glares and slams a fist—you immediately encounter anger in the room.',
    linkedConceptIds: [
      'scheler-sympathy-contagion',
      'gallagher-front-loaded-interaction-theory',
      'schutz-lifeworld-typifications',
    ],
  },
  {
    name: 'Typification Tension: Intimate Consociate vs. Anonymous System',
    subfield: SF.intersubjectivitySocial,
    mechanics:
      'Social reality requires two structurally contrasting modes: immediate face-to-face reciprocity (*Umwelt* We-relation) capable of correcting stereotypes, and abstract institutional scripts (*Mitwelt* typifications) enabling coordination among strangers at the cost of flattening uniqueness.',
    canonicalExamples: [
      'Alfred Schutz’s *Umwelt* (consociates) vs. *Mitwelt* (contemporaries) stratification',
      'Husserl’s generative *Heimwelt* (homeworld) vs. *Fremdwelt* (alienworld) border dynamics',
      'Levinas’s tension between immediate Face-to-Face encounter and universal *Third*-party justice',
    ],
    recognitionCue:
      'Fires whenever an inquiry compares face-to-face vulnerability against bureaucratic labels, stereotypes, or institutional laws.',
    teachingHook:
      'Compare talking openly with a sister across the kitchen table versus mailing an application to an anonymous "licensing clerk."',
    linkedConceptIds: [
      'schutz-lifeworld-typifications',
      'husserl-static-genetic-generative',
      'levinas-saying-vs-said-substitution',
    ],
  },
  {
    name: 'Privative Breakdown Revealing Concealed Background',
    subfield: SF.heideggerOntology,
    mechanics:
      'Smooth everyday immersion hides the very world-structures carrying us; only when fluency stalls—broken hammers, sudden anxiety, neurological lesions, chronic illness—do background networks, spatiality, and tacit bodily certainty light up vividly.',
    canonicalExamples: [
      'Heidegger’s Being and Time §16 conspicuous, obtrusive, and obstinate tool-breakdowns',
      'Existential *Angst* collapsing *das Man* familiarity to expose bare Being-in-the-world (§40)',
      'Merleau-Ponty’s Schneider lesion and Havi Carel’s *bodily doubt* in illness exposing normal *I can*',
    ],
    recognitionCue:
      'Spot anytime an analysis extracts universal ontology from malfunction, pain, amnesia, or vertigo rather than ideal smooth function.',
    teachingHook:
      'You never notice every stair step’s exact height until one broken step trips your foot—then the entire stairwell’s geometry snaps into view.',
    linkedConceptIds: [
      'heidegger-dasein-tools',
      'heidegger-angst-care-death-conscience',
      'merleau-ponty-schneider-intentional-arc',
      'petitmengin-microphenomenology-carel',
    ],
  },
  {
    name: 'Ontic vs. Ontological Priority Inversion',
    subfield: SF.heideggerOntology,
    mechanics:
      'Heidegger repeatedly separates *ontic* facts about things inside the world (rocks predating humans, medical death statistics, biological anatomy) from *ontological* conditions of intelligibility—dissolving naive realist objections without denying empirical science.',
    canonicalExamples: [
      'Heidegger’s Ontological Difference between *Sein* and *Seiendes* (§§1–4)',
      'Biological *Ableben* (demise) vs. existential *Sterben* (Being-toward-death) (§§46–53)',
      'Ontological guilt (*Schuldigsein*) as null-basis finitude vs. breaking legal/moral rules (§58)',
    ],
    recognitionCue:
      'Trigger when an opponent asks "Wait, didn’t dinosaurs exist before Dasein?" or confuses existential structures with moral flaws.',
    teachingHook:
      'Laws of optics explain lenses *ontically*; phenomenology examines what *light/intelligibility* means so lenses and stars can appear meaningfully at all.',
    linkedConceptIds: [
      'heidegger-ontological-difference-seinsfrage',
      'heidegger-angst-care-death-conscience',
      'heidegger-aletheia-ecstatic-temporality',
    ],
  },
  {
    name: 'Future-Led Ecstatic Temporality vs. Linear Now-Points',
    subfield: SF.heideggerOntology,
    mechanics:
      'Rejecting clock-time’s endless parade of uniform "nows," Heidegger roots existential temporality in Dasein’s future-oriented projection (*ahead-of-itself*) retrieving its thrown past (*having-been*) to disclose its present situation—revealing *Destruktion*’s target: Greek *ousia*’s obsession with static presence.',
    canonicalExamples: [
      'Heidegger’s Being and Time §65 ecstatic unity of *Sorge*',
      'Destruktion (§6) exposing Plato/Aristotle/Descartes reducing Being to constant presence (*parousia*)',
      'Anticipatory resoluteness (*vorlaufende Entschlossenheit*) liberating heritage dynamically',
    ],
    recognitionCue:
      'Look for contrasts between lived narrative/project time ("what I am heading toward") and geometric wristwatch ticks.',
    teachingHook:
      'You understand what you’re doing right now in a kitchen *backward from the meal you’re cooking*—the future pulls present chopping and past recipes together.',
    linkedConceptIds: [
      'heidegger-aletheia-ecstatic-temporality',
      'heidegger-angst-care-death-conscience',
      'heidegger-befindlichkeit-verstehen-rede',
    ],
  },
  {
    name: 'Bad Faith Metastable Oscillation (Facticity vs. Transcendence)',
    subfield: SF.existentialEmbodied,
    mechanics:
      'Self-deception exploits consciousness’s double nature by swapping sides opportunistically: hiding behind fixed biological/social labels (*facticity*) to dodge responsibility, or pretending pure airy freedom (*transcendence*) untouched by actual past deeds.',
    canonicalExamples: [
      'Sartre’s café waiter automating himself like an *en-soi* inkwell',
      'The woman on a first date splitting her resting hand (inert meat) from pure intellectual talk',
      'Beauvoir’s "serious man" idolizing absolute external causes to flee moral ambiguity',
    ],
    recognitionCue:
      'Flag whenever someone says "That’s just how I’m wired, I had no choice" OR "My past actions don’t define me at all."',
    teachingHook:
      'Think of bad faith as double-entry existential accounting—writing down only your constraints on Tuesday and only your limitless freedom on Wednesday.',
    linkedConceptIds: [
      'sartre-bad-faith-and-the-look',
      'sartre-transcendence-of-ego-freedom',
      'beauvoir-ambiguity-situated-gender',
    ],
  },
  {
    name: 'Freedom Situated in Embodied Habit & Reversible Flesh',
    subfield: SF.existentialEmbodied,
    mechanics:
      'Correcting early Sartrean voluntarism, Beauvoir and Merleau-Ponty prove human freedom gains real traction solely *through* sedimented motor habits, historical institutions, and shared reversible Flesh (*la chair*)—where constraints don’t negate freedom, they give freedom actual levers to push against.',
    canonicalExamples: [
      'Beauvoir’s distinction between abstract ontological *freedom* and concrete worldly *power*',
      'Merleau-Ponty’s *Phenomenology of Perception* Part III.3 ("Freedom") critique of Sartre’s cliff',
      'Touch-touched reversibility and productive *écart* in *The Visible and the Invisible*',
    ],
    recognitionCue:
      'Spot critiques of "absolute unconditioned choice" arguing constraints and body habits enable rather than abolish agency.',
    teachingHook:
      'A rock climber isn’t "free" in weightless empty space—she is free *precisely because* rough granite holds provide friction for skilled hands to ascend.',
    linkedConceptIds: [
      'beauvoir-ambiguity-situated-gender',
      'merleau-ponty-schneider-intentional-arc',
      'merleau-ponty-flesh-chiasm',
    ],
  },
  {
    name: 'Ethical Inversion: From Constituting Ego to Addressed Hostage',
    subfield: SF.alterityHermeneutics,
    mechanics:
      'Upending Husserlian subjectivity (which shines its constituting beam outward onto objects), Levinas and Marion invert the vector of intentionality: the Other’s vulnerable Face or a *saturated phenomenon* strikes the subject *first*, exposing an unmastered passive receiver (*hostage* / *l’adonné*).',
    canonicalExamples: [
      'Levinas’s *Totality and Infinity* Face shattering conceptual mastery',
      'Levinas’s *Otherwise than Being* Saying (*le Dire*) and Substitution as ethical hostage',
      'Marion’s *Being Given* converting the constituting Kantian "I" into *l’adonné* (the gifted)',
    ],
    recognitionCue:
      'Triggered whenever phenomenological direction flips from "I intend/constitute X" to "X summons, wounds, or constitutes me."',
    teachingHook:
      'Husserl is a spotlight operator scanning the stage; Levinas and Marion turn the spotlight onto the startled operator when a stranger walks into the booth.',
    linkedConceptIds: [
      'levinas-face-totality-infinity',
      'levinas-saying-vs-said-substitution',
      'marion-saturated-phenomenon',
    ],
  },
  {
    name: 'Deconstructive & Hermeneutic Mediation of Self-Presence',
    subfield: SF.alterityHermeneutics,
    mechanics:
      'Gadamer, Ricoeur, and Derrida systematically challenge unmediated, ahistorical self-transparency: understanding always unfolds through inherited historical horizons, textual *distanciation*, narrative promise-keeping (*ipse*), and retentional temporal spacing (*trace*).',
    canonicalExamples: [
      'Gadamer’s *Wirkungsgeschichte* (historically effected consciousness) rehabilitating *Vorurteil*',
      'Ricoeur’s hermeneutic arc uniting structural explanation and lived appropriation',
      'Derrida’s *Speech and Phenomena* locating retentional *différance* inside Husserlian *auto-affection*',
    ],
    recognitionCue:
      'Watch for critiques of "pure zero-bias presuppositionless reading" or claims of instant unmediated inner voice.',
    teachingHook:
      'Trying to step completely outside language and history to understand truthfully is like trying to scrub all glass off a window so you can see better—ignoring that the lens is what focuses sight.',
    linkedConceptIds: [
      'gadamer-ricoeur-hermeneutic-phenomenology',
      'derrida-voice-presence-trace',
      'husserl-expression-vs-indication',
    ],
  },
  {
    name: 'Minimal Ownership vs. Agentive Initiation Dissociation',
    subfield: SF.neurophenomenologyMind,
    mechanics:
      'Contemporary clinical and cognitive phenomenology splits pre-reflective selfhood finely by isolating where minimal *for-me-ness* (ownership) holds intact while causal authorship (agency) fails—or where minimal *ipseity* itself frays into hyperreflexive alienation before narrative confusion sets in.',
    canonicalExamples: [
      'Gallagher’s passive-shove test separating *sense of ownership* from *sense of agency*',
      'Ian Waterman compensating lost proprioceptive *body schema* using conscious visual *body image*',
      'Sass & Parnas’s *Ipseity-Hyperreflexivity* EASE markers in prodromal schizophrenia',
    ],
    recognitionCue:
      'Spot clinical cases (anarchic hand, thought insertion, deafferentation) dissociating implicit bodily control from explicit authorship.',
    teachingHook:
      'When someone bumps your arm or a hiccup jerks your diaphragm, it’s still unambiguously *your* body moving—yet *you* didn’t launch it.',
    linkedConceptIds: [
      'gallagher-ownership-agency-body-image',
      'sass-parnas-ipseity-hyperreflexivity',
      'zahavi-minimal-self',
    ],
  },
  {
    name: 'Reciprocal Constraints Without Transcendental Psychologism',
    subfield: SF.neurophenomenologyMind,
    mechanics:
      'Phenomenology partners productively with neuroscience and medicine—via Varela’s trained epoché clusters, Gallagher’s front-loaded task designs, and Petitmengin’s micro-interviews—so first-person structure refines lab categories while avoiding the category error of reducing transcendental sense to MRI voxels.',
    canonicalExamples: [
      'Varela’s 1996 *neurophenomenology* and Lutz et al. (2002) EEG phase-synchrony experiment',
      'Gallagher’s *front-loaded phenomenology* building agency/ownership into fMRI protocols',
      'Zahavi’s "mutual enlightenment" preserving anti-psychologism while welcoming empirical constraints',
    ],
    recognitionCue:
      'Appears in debates over whether brain imaging "disproves" consciousness/free will or how phenomenology integrates with 4E science.',
    teachingHook:
      'Musicians and acoustic engineers need each other: spectrograms don’t replace hearing dissonance, yet fine-tuned ear training reveals patterns buried in waveform noise.',
    linkedConceptIds: [
      'varela-thompson-neurophenomenology-enaction',
      'gallagher-front-loaded-interaction-theory',
      'petitmengin-microphenomenology-carel',
    ],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'philosophy-of-mind',
    targetSuiteTitle: 'Philosophy of Mind',
    bridgeConcept: 'Brentano’s Mark of the Mental, Twardowski & Anti-HOT Self-Awareness',
    structuralParallel:
      'Analytical philosophy of mind inherits Brentano’s intentionality problem, Putnam/Burge content externalism echoes Husserl/Merleau-Ponty’s anti-internalism, and Zahavi/Sartre engage Rosenthal’s Higher-Order Thought theories directly.',
    keyContrast:
      'Analytic philosophy of mind often seeks naturalistic physical reduction of intentionality (teleosemantics, causal covariation), whereas transcendental phenomenology insists intentional correlation is the condition of intelligibility for physical science itself.',
    teachingBridge:
      'Pair Brentano (1874) and Twardowski (1894) alongside Chalmers/Kim to show both traditions share one root puzzle—just taking opposite methodological directions.',
  },
  {
    targetSuiteId: 'neurophilosophy',
    targetSuiteTitle: 'Neurophilosophy',
    bridgeConcept: 'Varela’s Mutual Constraints, Body Schema Lesions & Ipseity Psychiatry',
    structuralParallel:
      'Clinical lesions (Schneider, Ian Waterman) and psychiatric syndromes (schizophrenic thought insertion, anarchic hand) provide shared empirical terrain for neurophilosophers and neurophenomenologists.',
    keyContrast:
      'Ruthless neuro-reductionism (Bickle, Churchland) aims to eliminate folk/first-person concepts in favor of cellular mechanisms, whereas Varela, Gallagher, and Zahavi refine first-person invariants to guide neural dynamics reciprocally.',
    teachingBridge:
      'Compare Patricia Churchland’s eliminative forecast with Sass & Parnas’s EASE psychiatric interviews to show why precise phenomenology *improves* clinical neuroscience.',
  },
  {
    targetSuiteId: 'epistemology',
    targetSuiteTitle: 'Epistemology',
    bridgeConcept: 'Principle of All Principles, Evidenz, Fulfilling Intuition & Hermeneutic Horizons',
    structuralParallel:
      'Phenomenological *Evidenz* (empty signitive intention vs. intuitive fulfillment), Gadamer’s *Vorurteil*, and Husserl’s horizontal revisability map directly onto debates over foundationalism, fallibilism, and perceptual justification.',
    keyContrast:
      'Mainstream analytic epistemology models knowledge largely via Gettier-proof propositional belief states, whereas phenomenology grounds propositional truth in pre-predicative perceptual fulfillment, horizons, and unconcealment (*aletheia*).',
    teachingBridge:
      'Use Husserl’s *Cartesian Meditations* §6 split between apodictic indubitability and inadequate infallibility to show students how fallibilist phenomenology defeats classic Cartesian skepticism.',
  },
  {
    targetSuiteId: 'metaphysics',
    targetSuiteTitle: 'Metaphysics',
    bridgeConcept: 'Husserlian Mereology (LU III), Ontological Difference & Flesh Ontology',
    structuralParallel:
      'Husserl’s Third Investigation pioneered formal mereology (dependent *moments* vs. *pieces* and *Fundierung*), directly paralleling contemporary analytic grounding/dependence metaphysics, while Heidegger’s *Seinsfrage* and Merleau-Ponty’s *Flesh* overhaul substance ontology.',
    keyContrast:
      'Analytic metaphysics often asks *which* fundamental entities exist inside objective nature (ontic inventory), whereas Heidegger’s *ontological difference* interrogates what lets any entity appear as meaningful at all.',
    teachingBridge:
      'Bridge Kit Fine’s ontological dependence straight back to Husserl’s *Logical Investigations* III (acknowledged by Barry Smith and Peter Simons).',
  },
  {
    targetSuiteId: 'logic',
    targetSuiteTitle: 'Logic & Hetuvidya',
    bridgeConcept: 'Anti-Psychologism, Pure Logical Grammar & Categorial Intuition',
    structuralParallel:
      'Husserl’s Prolegomena parallels Frege’s anti-psychologistic defense of objective logical validity, while Investigation IV (*Unsinn* vs. *Widersinn*) pioneers type-theoretic formal grammar and Investigation VI tackles the perceptual fulfillment of logical constants.',
    keyContrast:
      'Formal logic studies syntactic/semantic validity abstracted from cognitive acts, whereas Husserl’s *Formal and Transcendental Logic* integrates formal apophantics with transcendental evidence-constitution.',
    teachingBridge:
      'Compare Husserl’s Prolegomena with Frege’s *Foundations of Arithmetic*—and note how Husserl goes further by explaining *categorial intuition* of states of affairs.',
  },
  {
    targetSuiteId: 'ethics',
    targetSuiteTitle: 'Ethics & Metaethics',
    bridgeConcept: 'Scheler’s Ordo Amoris, Beauvoir’s Ambiguity & Levinas’s Face',
    structuralParallel:
      'Phenomenological ethicists attack dry formalist/utilitarian calculation by grounding moral normativity in direct affective value-disclosure (*Wertfühlen*), mutual liberation (Beauvoir), and asymmetrical encounter with the vulnerable Other (Levinas).',
    keyContrast:
      'Kantian deontology and consequentialism begin from impartial third-person symmetry or universalizable rules, whereas Levinas begins from *asymmetrical* infinite responsibility before reciprocal contracts.',
    teachingBridge:
      'Show how Scheler’s *Formalism in Ethics* offers a rigorous non-Kantian, non-hedonist moral realism via intentional *Wertfühlen*.',
  },
  {
    targetSuiteId: 'aesthetics',
    targetSuiteTitle: 'Aesthetics',
    bridgeConcept: 'Sartre’s Analogon, Merleau-Ponty’s Painterly Flesh, Gadamer’s Spiel & Marion’s Idol',
    structuralParallel:
      'Phenomenologists place aesthetic experience at the center of philosophy—from Merleau-Ponty’s Cézanne painting primordial depth before geometry and Gadamer’s *Spiel* (play) to Marion’s bedazzling *Idol* overwhelming concepts.',
    keyContrast:
      'Anglo-American analytic aesthetics often focuses on defining "art" or institutional properties, whereas phenomenology uses art to reveal pre-reflective perception, earth/world strife (Heidegger), and excessive givenness.',
    teachingBridge:
      'Use Merleau-Ponty’s analysis of Cézanne’s tilted plates and vibrating outlines ("Eye and Mind") to explain *Abschattungen* and bodily depth effortlessly.',
  },
  {
    targetSuiteId: 'social-philosophy',
    targetSuiteTitle: 'Social Philosophy',
    bridgeConcept: 'Schutz’s Typifications, Beauvoir’s Situation & Stein/Scheler’s Empathy',
    structuralParallel:
      'Alfred Schutz’s *Umwelt/Mitwelt* framework directly birthed social constructionism (Berger & Luckmann), while Beauvoir’s *The Second Sex* and Husserl’s generative *Heimwelt/Fremdwelt* illuminate structural oppression and shared norms.',
    keyContrast:
      'Analytic social ontology (Searle, Bratman, Gilbert) constructs collective status-functions from individual beliefs/intentions, whereas Schutz, Heidegger (*Mitsein*), and Merleau-Ponty treat shared social worlds as pre-reflective starting ground.',
    teachingBridge:
      'Connect Searle’s "collective intentionality" directly with Alfred Schutz’s We-relation and Max Scheler’s *Miteinanderfühlen* (community of feeling).',
  },
  {
    targetSuiteId: 'philosophy-of-science',
    targetSuiteTitle: 'Philosophy of Science',
    bridgeConcept: 'Galilean Mathematization, Sedimentation & Lebenswelt Grounding',
    structuralParallel:
      'Husserl’s *Crisis* (§9, Appendix III) anticipates Thomas Kuhn and post-positivist science studies by tracing how scientific paradigms sediment idealizations that obscure the pre-theoretical observational practices sustaining them.',
    keyContrast:
      'Standard scientific realism debates whether unobservable entities like quarks literally exist; Husserl’s *Crisis* concedes physics’ methodological success while exposing *scientistic objectivism* (forgetting the *Lebenswelt* foundation).',
    teachingBridge:
      'Compare Husserl’s *Ideenkleid* ("garb of ideas") directly with Bas van Fraassen’s constructive empiricism and Nancy Cartwright’s "how the laws of physics lie."',
  },
  {
    targetSuiteId: 'philosophy-of-ai',
    targetSuiteTitle: 'Philosophy of AI',
    bridgeConcept: 'Dreyfus’s Frame Problem Critique, Optimal Grip & Non-Symbolic Skill',
    structuralParallel:
      'Hubert Dreyfus weaponized Heidegger’s *Zuhandenheit* and Merleau-Ponty’s *optimal grip* to predict GOFAI’s frame-problem collapse—arguing disembodied symbol-lists cannot capture holistic background relevance or bodily intuition.',
    keyContrast:
      'Classical symbolic and LLM engineering scale statistical/syntactic pattern processing without biological autopoiesis or vulnerability, whereas phenomenology (Thompson, Gallagher, Dreyfus) locates genuine intelligence in *sense-making* lived bodies.',
    teachingBridge:
      'Contrast West Coast Husserlian cognitivism (which Dreyfus critiqued) with Merleau-Ponty’s blind man’s cane and *optimal grip* when evaluating modern embodied robotics.',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'trap-brentano-nonexistence',
    trapName: 'The "In-Existence Means Non-Existent" Etymology Trap',
    subfield: SF.brentanoEarlyHusserl,
    severity: 'Classic',
    confusedPair: 'Brentano’s "intentional inexistence" vs. "objects that don’t exist"',
    whySmartLearnersFallForIt:
      'In modern English, "inexistence" looks identical to "non-existence"—and Brentano indeed notes we can think about non-existent things like Pegasus.',
    exactDistinction:
      'Brentano drew the Scholastic Latin term *in-esse* ("existing *in*"): intentional in-existence means an object dwells *as the target inside* a mental act’s directedness, whether that target exists physically (a real apple) or does not (a unicorn).',
    primarySourceDisproof:
      'Franz Brentano, Psychology from an Empirical Standpoint (1874), Book II, Ch. 1 §5: explicitly translates *intentionale Inexistenz* as "relation to a content, direction toward an object... immanent objectivity."',
    quickDiagnosticTest:
      'Ask: Does seeing a real oak tree also exhibit Brentano’s *intentional inexistence*? Answer MUST be YES—it marks *every* mental act, not merely hallucinations.',
    argueToExposeIt:
      'Never confuse Latin *in-* (locative "within") with negative *in-* ("not")—otherwise Brentano’s criterion would exclude ordinary perception from being mental!',
  },
  {
    id: 'trap-husserl-immanent-picture',
    trapName: 'The Immanent Mental-Copy Trap',
    subfield: SF.brentanoEarlyHusserl,
    severity: 'Subtle',
    confusedPair: 'Husserl’s intentional object/sense vs. Twardowski’s or Locke’s inner mental double',
    whySmartLearnersFallForIt:
      'Husserl speaks of "noematic sense" and "immanent vs. transcendent," tempting readers to picture the noema as an inner mental portrait of the outer tree.',
    exactDistinction:
      'In *Logical Investigations* V (Appendix to §§11 & 20) and *Ideas I* §90, Husserl fiercely rejects the "picture theory" (*Bildertheorie*) and immanent-double theories: the object of a real perception and of a hallucination is directly the transcendent worldly object itself (Jupiter, the apple tree)—we never look at an internal miniature screen first.',
    primarySourceDisproof:
      'Husserl, Logical Investigations V Appendix to §§11 & 20: "The intentional object of a presentation is the *same* as its actual object... it is absurd to distinguish between the two."',
    quickDiagnosticTest:
      'Test whether a theory adds a second "mental tree" standing between you and the oak tree in the yard; if yes, you’ve slid into Lockean/West-Coast representationalism, not East Coast Husserl.',
    argueToExposeIt:
      'Challenge the picture theorist with Husserl’s own regress: if perceiving X required viewing an inner picture of X, what eyes inside your head would look at the inner picture?',
  },
  {
    id: 'trap-noema-west-vs-east-conflation',
    trapName: 'The Undisputed Fregean-Noema Trap',
    subfield: SF.brentanoEarlyHusserl,
    severity: 'Lethal',
    confusedPair: 'West Coast Fregean *Sinn* reading vs. Husserl’s unambiguous text',
    whySmartLearnersFallForIt:
      'Føllesdal’s 1969 paper is so clear and famous in analytic philosophy that many syllabi present "the noema IS a Fregean abstract intensional mediator" as uncontested fact.',
    exactDistinction:
      'While West Coast scholars (Føllesdal, Dreyfus, Smith & McIntyre) treat noema as an abstract intensional entity distinct from the physical object, East Coast scholars (Sokolowski, Drummond, Zahavi) marshal textual proof from *Ideas I* §§88–90, 129–131 showing the noema IS the transcendent object itself considered strictly in its phenomenological mode of givenness under epoché.',
    primarySourceDisproof:
      'John J. Drummond, Husserlian Intentionality and Non-Foundational Realism (1990), citing Ideas I §90 & §129 against ontological duplication of object and sense.',
    quickDiagnosticTest:
      'Check if someone blames Husserl for GOFAI "mental representations mediating reality"—that critique presupposes the contested West Coast reading.',
    argueToExposeIt:
      'Remind Dreyfusians that East Coast Husserl eliminates intermediate mental screens completely—making Husserl a direct perceptual realist under transcendental correlation.',
  },
  {
    id: 'trap-categorial-sensory-glue',
    trapName: 'The Categorial-as-Sensory-Tag Trap',
    subfield: SF.brentanoEarlyHusserl,
    severity: 'Subtle',
    confusedPair: 'Husserl’s categorial intuition vs. sensory perception or arbitrary linguistic convention',
    whySmartLearnersFallForIt:
      'Students either assume "is" is just one more visual patch OR assume it is a purely subjective linguistic word slapped onto raw sensory blobs.',
    exactDistinction:
      'In Investigation VI §§40–52, Husserl proves categorial forms ("being," "and," "all," states of affairs) have zero independent sensory impressions yet are genuinely *intuited* in founded higher-order acts—making them objective phenomenological data rather than subjective Kantian mental glue or mere grammar.',
    primarySourceDisproof:
      'Husserl, Logical Investigations VI §§43–47: distinguishes sensuous intuition (simple objects) from founded categorial intuition (*Sachverhalte*).',
    quickDiagnosticTest:
      'Ask: Can you verify "A is larger than B" visually without having a separate retinal receptor specifically for the word "larger-than"? Yes—via founded categorial fulfillment.',
    argueToExposeIt:
      'Pin empiricists between blind sensory static and arbitrary syntax: only founded categorial intuition explains how empirical facts directly verify logical propositions.',
  },
  {
    id: 'trap-evidenz-infallibility',
    trapName: 'The Cartesian-Infallibility Evidenz Trap',
    subfield: SF.transcendentalEidetic,
    severity: 'Lethal',
    confusedPair: 'Husserlian *Evidenz* and *apodicticity* vs. infallible exhaustive *adequacy*',
    whySmartLearnersFallForIt:
      'Husserl calls philosophy a "rigorous science" seeking "apodictic" foundations in *Cartesian Meditations*, sounding just like Descartes’s quest for infallibility.',
    exactDistinction:
      'In *Cartesian Meditations* §6, Husserl explicitly separates *adequacy* (exhaustive, zero-horizon completeness—unreachable for worldly things and even most ego-acts) from *apodicticity* (indubitability of "I experience" in the living present). Husserl explicitly declares *all* phenomenological evidence fallible and open to correction.',
    primarySourceDisproof:
      'Husserl, Cartesian Meditations §6 & Formal and Transcendental Logic §58: "The possibility of deception is inherent in the evidence of experience... even apodictic evidence need not be adequate."',
    quickDiagnosticTest:
      'Check if a summary says "Husserl claimed the epoché grants infallible God’s-eye omniscience"—instant red flag!',
    argueToExposeIt:
      'Quote *Formal and Transcendental Logic* §58 directly: Husserl explicitly rejects infallibilism—even self-evident *Evidenz* can require future correction.',
  },
  {
    id: 'trap-psych-vs-transcendental-reduction',
    trapName: 'The Mundane Psychology Reduction Trap',
    subfield: SF.transcendentalEidetic,
    severity: 'Lethal',
    confusedPair: 'Phenomenological psychology (mundane reduction) vs. transcendental reduction',
    whySmartLearnersFallForIt:
      'Both suspend external physical assumptions to describe first-person experience carefully.',
    exactDistinction:
      'Phenomenological psychology still treats the subject as a real empirical human psyche occurring *inside* an assumed natural world (an intra-mundane animal); the *transcendental reduction* brackets even one’s mundane human status inside the world to ask how the sense "world" and "human psyche" get constituted in the first place.',
    primarySourceDisproof:
      'Husserl, Crisis of European Sciences §§40–43 & 53–57 ("The Way from Psychology"): warns explicitly against conflating psychological reduction with transcendental phenomenology.',
    quickDiagnosticTest:
      'Ask: "Is this analysis describing experiences *inside* an already-taken-for-granted human organism, or questioning how objective nature itself gains sense?"',
    argueToExposeIt:
      'Without this split, "phenomenology" collapses into *transcendental psychologism*—trying to explain how the whole objective world becomes meaningful using a small causal piece (a brain/psyche) inside that world.',
  },
  {
    id: 'trap-eidetic-induction',
    trapName: 'The Survey-Generalization Eidetic Trap',
    subfield: SF.transcendentalEidetic,
    severity: 'Classic',
    confusedPair: 'Free imaginative variation (*Wesensschau*) vs. empirical inductive generalization',
    whySmartLearnersFallForIt:
      'Both move from particular examples ("this triangle," "this red cup") to universal claims about the whole kind.',
    exactDistinction:
      'Empirical induction collects real observed samples to estimate contingent statistical probabilities ("99% of swans seen so far are white"); eidetic variation plays freely across *pure imaginary fictions* (even impossible-in-fact sizes or aliens) to uncover necessary structural invariants (*eidos*) that could never be otherwise.',
    primarySourceDisproof:
      'Husserl, Ideas I §70: "Phantasy is the vital element of phenomenology... far above actual empirical observation."',
    quickDiagnosticTest:
      'Ask: Does discovering an eidetic law require testing 10,000 physical samples in a lab, or can *one* vividly varied imaginary case expose the invariant limit?',
    argueToExposeIt:
      'A single counter-example in imagination defeats an empirical rule—or reveals an unbreakable invariant edge—whereas empirical surveys never establish necessity.',
  },
  {
    id: 'trap-hyle-empiricism-acceptance',
    trapName: 'The Uncontested Hyletic-Data Trap',
    subfield: SF.transcendentalEidetic,
    severity: 'Subtle',
    confusedPair: 'Husserl’s early hyle/morphe split vs. universal phenomenological consensus',
    whySmartLearnersFallForIt:
      'Husserl introduces *hyletic data* clearly in *Ideas I* §85, making it look like standard phenomenological bedrock.',
    exactDistinction:
      'While Husserl posited non-intentional raw *hyle* animated by noetic *morphē* in *Ideas I*, later phenomenologists (especially Sartre in *Being and Nothingness* Intro and Merleau-Ponty in *Phenomenology of Perception* Intro) repudiated *hyle* as a covert remnant of atomistic empiricism—insisting pure shapeless sensations never exist inside experience.',
    primarySourceDisproof:
      'Merleau-Ponty, Phenomenology of Perception (1945), Intro Ch. 1 ("The Sensation"): explicitly criticizes Husserlian *hyle* alongside classic empiricist sense-data.',
    quickDiagnosticTest:
      'Notice whether an exam question refers strictly to *Ideas I*’s static schema or asks how existential/embodied phenomenology critiqued Husserl.',
    argueToExposeIt:
      'Point out the internal family fight: Merleau-Ponty agrees with Husserl’s intentionality precisely by purging Husserl’s remaining raw *hyle*.',
  },
  {
    id: 'trap-passive-means-unconscious',
    trapName: 'The "Passive Synthesis = Unconscious Neurons" Trap',
    subfield: SF.timePassiveLifeworld,
    severity: 'Subtle',
    confusedPair: 'Husserlian passive synthesis vs. unconscious physiological mechanism or lazy stupor',
    whySmartLearnersFallForIt:
      'English "passive" suggests sleeping, inert reception, or subpersonal neural reflexes outside awareness.',
    exactDistinction:
      'In Husserl’s genetic phenomenology, *passive synthesis* denotes active, living intentional consciousness operating *prior to voluntary egoic deliberation*—time-flow, associative contrast, affective allure (*Affektion*), and bodily kinesthesia actively organizing experience before "I" issue explicit judgments.',
    primarySourceDisproof:
      'Husserl, Analyses Concerning Passive and Active Synthesis (Hua XI), §29–35: passive *Affektion* is conscious intentional attraction motivating egoic turning-toward.',
    quickDiagnosticTest:
      'Ask: Are you aware of a flashing siren pulling your gaze *before* you consciously decide to inspect it? Yes—that’s lived passive allure, not coma.',
    argueToExposeIt:
      'Never equate "pre-reflective / passive" with "non-conscious physical reflexes": passive synthesis IS the silent floor of conscious world-constitution.',
  },
  {
    id: 'trap-crisis-anti-science',
    trapName: 'The Luddite Anti-Science Crisis Trap',
    subfield: SF.timePassiveLifeworld,
    severity: 'Classic',
    confusedPair: 'Husserl’s critique of Galilean *objectivism/scientism* vs. rejecting physics itself',
    whySmartLearnersFallForIt:
      'Saying physics wears a deceptive "garb of ideas" (*Ideenkleid*) sounds hostile to modern natural science.',
    exactDistinction:
      'Trained as a mathematician under Weierstrass, Husserl explicitly praises Galileo’s mathematization as a breathtaking methodological triumph; his *Crisis* attacks only the metaphysical *forgetfulness* that mistakes mathematical prediction-models for ultimate reality while dismissing the qualitative *Lebenswelt* that makes science possible.',
    primarySourceDisproof:
      'Husserl, Crisis of European Sciences §9h: clarifies Galileo is a "discovering and concealing genius"—criticizing philosophical *substitution*, never mathematical physics’ predictive validity.',
    quickDiagnosticTest:
      'Check if a statement accuses Husserl of saying physics equations are false or useless—immediately wrong; he insists physics *works brilliantly* precisely as an idealizing technique rooted in the lifeworld.',
    argueToExposeIt:
      'Remind critics: a physicist reading an oscilloscope must first see dials, needles, and colleagues inside the shared perceptual *Lebenswelt*.',
  },
  {
    id: 'trap-contagion-as-empathy',
    trapName: 'The Emotional-Contagion Empathy Trap',
    subfield: SF.intersubjectivitySocial,
    severity: 'Classic',
    confusedPair: 'Genuine empathy (*Einfühlung* / *Mitgefühl*) vs. emotional contagion (*Gefühlsansteckung*)',
    whySmartLearnersFallForIt:
      'Everyday English calls catching someone’s sadness or laughing along with a sitcom track "being empathetic."',
    exactDistinction:
      'Both Edith Stein (1917) and Max Scheler (1923) draw a sharp structural line: emotional contagion transmits an affective state causally without intentional awareness of the Other as another subject (like panic sweeping a subway car), whereas genuine empathy/fellow-feeling preserves the distinction between *my* comprehending act and *your* lived sorrow.',
    primarySourceDisproof:
      'Max Scheler, The Nature of Sympathy (1923), Part I Ch. 2: explicitly excludes *Gefühlsansteckung* and *Einsfühlung* from true fellow-feeling (*Mitgefühl*).',
    quickDiagnosticTest:
      'Ask: Does the person actually understand *whose* grief they are sharing and *why*, or are they blindly vibrating with ambient room tension?',
    argueToExposeIt:
      'Expose viral social-media outrage as Schelerian contagion—high emotional heat paired with zero awareness of the target’s concrete lived situation.',
  },
  {
    id: 'trap-fifth-meditation-inference',
    trapName: 'The Slow Analogical-Guesswork Trap (5th Meditation)',
    subfield: SF.intersubjectivitySocial,
    severity: 'Subtle',
    confusedPair: 'Husserl’s passive *Paarung* (pairing) vs. explicit syllogistic inference by analogy',
    whySmartLearnersFallForIt:
      'Meditation V talks about my *Leib* pairing with another body *There*, looking superficially like Mill’s "argument from analogy for other minds."',
    exactDistinction:
      'Husserl explicitly denies (§50) that empathy is a slow cognitive inference ("My body behaves like X when sad; that body behaves like X; therefore..."). *Paarung* is an *immediate, passive associative synthesis* instantaneously transferring sense across expressive bodies in perception—and Scheler/Gallagher go even further toward direct expressive perception.',
    primarySourceDisproof:
      'Husserl, Cartesian Meditations V §50: expressly rejects analogical inference (*Analogieschluss*), grounding pairing in passive perceptual association.',
    quickDiagnosticTest:
      'Check if a distractor describes Husserl’s Fifth Meditation as "deductive or inductive reasoning from behavioral premises"—false.',
    argueToExposeIt:
      'An infant responds empathetically to a mother’s smile long before mastering deductive syllogisms—proving pairing operates pre-predicatively.',
  },
  {
    id: 'trap-schutz-motives-reversal',
    trapName: 'The Schutzian Motive Reversal Trap',
    subfield: SF.intersubjectivitySocial,
    severity: 'Subtle',
    confusedPair: 'Alfred Schutz’s *in-order-to* motives (*Um-zu-Motive*) vs. *because* motives (*Weil-Motive*)',
    whySmartLearnersFallForIt:
      'In casual speech, people use "in order to" and "because" interchangeably ("I took a cab because I wanted to arrive early").',
    exactDistinction:
      'Schutz rigorously divides temporal orientation: *in-order-to motives* look forward from the actor’s ongoing project toward a projected future state ("opening an umbrella *in order to* stay dry"), whereas genuine *because motives* look backward in pluperfect reflection toward past biographical/causal conditions ("because it started raining / because I once caught pneumonia").',
    primarySourceDisproof:
      'Alfred Schutz, The Phenomenology of the Social World (1932), §19: strictly separates future-projected *Um-zu* from past-tense *Weil* motives.',
    quickDiagnosticTest:
      'Check the verb tense in the actor’s mind: future project = *in-order-to*; retrospective past explanation = *because*.',
    argueToExposeIt:
      'Note Schutz’s crisp test: translating "I opened an umbrella because I didn’t want to get wet" exposes a disguised future *in-order-to* motive, not a true past-tense *because* motive.',
  },
  {
    id: 'trap-authenticity-hermit',
    trapName: 'The Solitary-Hero Authenticity Trap',
    subfield: SF.heideggerOntology,
    severity: 'Classic',
    confusedPair: 'Heideggerian authenticity (*Eigentlichkeit*) vs. escaping society and rejecting *das Man*',
    whySmartLearnersFallForIt:
      'Heidegger attacks *das Man*’s idle talk and calls Angst "uncanny" (*Unheimlichkeit*), tempting readers to picture authenticity as lonely forest rebellion.',
    exactDistinction:
      'Heidegger explicitly writes (*Being and Time* §§27, 53, 60) that authentic existence is NOT floating detached above everyday sociality: *das Man* is an essential structural existentiale, and resoluteness brings Dasein straight back into shared *Mitsein*—owning up lucidly to inherited social roles rather than fleeing into a mountain cabin.',
    primarySourceDisproof:
      'Heidegger, Being and Time §27 & §38: "Authentic Being-one’s-Self does not rest upon an exceptional condition detached from the ‘they’; it is rather an existentiell modification of the ‘they’."',
    quickDiagnosticTest:
      'Whenever a claim equates Heideggerian authenticity with anti-social isolation or ignoring shared cultural traditions, reject it immediately.',
    argueToExposeIt:
      'Remind readers that §60 explicitly says resoluteness pushes Dasein straight back into *authentic solicitude* (*leaping-ahead*) with other people!',
  },
  {
    id: 'trap-sorge-emotional-worry',
    trapName: 'The "Care = Tender Worry" Lexical Trap',
    subfield: SF.heideggerOntology,
    severity: 'Classic',
    confusedPair: 'Heidegger’s ontological *Sorge* (Care) vs. psychological anxiety/compassion',
    whySmartLearnersFallForIt:
      'In German and English, "Sorge" / "Care" normally means fretting, nurturing, or caring warmly about loved ones.',
    exactDistinction:
      'In *Being and Time* §41, *Sorge* names Dasein’s *universal structural ontology*—even cold apathy, cruelty, and serene indifference are ontic modes of *Sorge*! It designates the unified temporal triad: ahead-of-itself (projection), already-in-a-world (thrown facticity), and alongside entities (falling).',
    primarySourceDisproof:
      'Heidegger, Being and Time §41 & §42: stresses *Sorge* is purely existential-ontological, preceding every moral virtue or worried emotional mood.',
    quickDiagnosticTest:
      'Ask: Does a careless, apathetic couch-potato still instantiate Heideggerian *Sorge*? YES—apathy is a privative mode of Care.',
    argueToExposeIt:
      'Reserve nurturing interpersonal care for *Fürsorge* (solicitude, §26), never confusing it with the foundational structural triad *Sorge* (§41).',
  },
  {
    id: 'trap-aletheia-relativism',
    trapName: 'The "Aletheia Abolishes Objective Facts" Trap',
    subfield: SF.heideggerOntology,
    severity: 'Subtle',
    confusedPair: 'Heidegger’s truth as *aletheia* (unconcealment) vs. relativism denying empirical correspondence',
    whySmartLearnersFallForIt:
      'Saying correspondence truth isn’t primordial makes Heidegger sound like he rejects objective factual truth ("2+2=4" or "the nail is bent").',
    exactDistinction:
      'In §44, Heidegger never claims propositional correspondence is *false*—he argues correspondence *presupposes* a prior clearing (*aletheia* / disclosedness). Before you can verify whether "the picture hangs crookedly" agrees with the picture, the wall, picture, and space must already be uncovered.',
    primarySourceDisproof:
      'Heidegger, Being and Time §44b: explicitly maintains "Newton’s laws were neither true nor false before Newton" strictly in the sense that *uncoveredness* only occurs alongside Dasein—while the entities themselves already *were* what Newton uncovered.',
    quickDiagnosticTest:
      'Spot the difference between "entities exist only inside Dasein’s head" (FALSE for Heidegger) and "truth as uncovering presupposes Dasein’s clearing" (TRUE).',
    argueToExposeIt:
      'Quote §44’s exact distinction: Newton’s entities existed beforehand, yet "truth" as active *uncovering* happens only when a world-disclosing entity uncovers them.',
  },
  {
    id: 'trap-sartre-anything-goes-freedom',
    trapName: 'The Omnipotent-Wish Sartrean Freedom Trap',
    subfield: SF.existentialEmbodied,
    severity: 'Subtle',
    confusedPair: 'Sartre’s ontological freedom (choosing meaning inside situation) vs. omnipotent magical control',
    whySmartLearnersFallForIt:
      'Sartre’s famous paradox "a prisoner is always free" gets caricatured as claiming willpower bends prison bars or erases material reality.',
    exactDistinction:
      'In *Being and Nothingness* Part IV, Sartre explicitly distinguishes ontological freedom ("freedom of choice" in how I project significance onto obstacles—the "coefficient of adversity") from *obtaining what one wishes* ("power/success"). A rock cliff stops me physically, yet *only my project of climbing* reveals that cliff as "unclimbable obstacle" vs. "scenic vista."',
    primarySourceDisproof:
      'Sartre, Being and Nothingness (1943), Part IV Ch. 1 §2: "The technical and philosophical concept of freedom... means only: autonomy of choice" *not* "ability to obtain what one wishes."',
    quickDiagnosticTest:
      'Notice if an opponent attacks Sartre by saying "Can you choose to fly like Superman?"—they’ve confused *freedom of project* with *magical physical omnipotence*.',
    argueToExposeIt:
      'Acknowledge Sartre’s real nuance—then pivot to Beauvoir and Merleau-Ponty’s sharper critique showing that even *meaningful choice* depends on concrete worldly *power* and bodily sedimentation.',
  },
  {
    id: 'trap-beauvoir-sex-biology-denial',
    trapName: 'The "Beauvoir Denies Biological Bodies" Trap',
    subfield: SF.existentialEmbodied,
    severity: 'Classic',
    confusedPair: 'Beauvoir’s "One is not born, but rather becomes, woman" vs. disembodied blank-slate idealism',
    whySmartLearnersFallForIt:
      'Reading her famous slogan out of context makes it sound as though biology doesn’t exist or bodies are pure arbitrary linguistic myths.',
    exactDistinction:
      'In *The Second Sex* Vol. I Ch. 1 ("The Data of Biology"), Beauvoir rigorously integrates Merleau-Ponty: the body is NOT an inert thing, nor a destiny, nor nothing—it is a *situation*, "our grasp on the world and the outline for our projects." Biology supplies real concrete facts whose existential meaning and hierarchy are produced solely by society.',
    primarySourceDisproof:
      'Simone de Beauvoir, The Second Sex (1949), Vol. I Part I Ch. 1: directly cites Merleau-Ponty to state "the body is not a thing, it is a situation."',
    quickDiagnosticTest:
      'Ask: Does Beauvoir claim physical anatomy is unreal, OR that anatomy has zero inherent normative hierarchy outside social situation?',
    argueToExposeIt:
      'Cite Beauvoir’s exact philosophical lineage—*The Second Sex* is an existential-phenomenological analysis of *lived situation*, not disembodied idealism.',
  },
  {
    id: 'trap-flesh-equals-meat',
    trapName: 'The "Flesh = Biological Muscle / Panpsychism" Trap',
    subfield: SF.existentialEmbodied,
    severity: 'Lethal',
    confusedPair: 'Merleau-Ponty’s ontological *Flesh* (*la chair*) vs. physical meat or panpsychic matter',
    whySmartLearnersFallForIt:
      'Saying "the world and my body share one Flesh" sounds either weirdly anatomical ("trees are made of animal tissue") or panpsychist ("rocks are conscious").',
    exactDistinction:
      'In *The Visible and the Invisible* Ch. 4, Merleau-Ponty explicitly clarifies *la chair* has no classical philosophical name—it is an ontological *element* (like Earth, Air, Fire, Water in pre-Socratics) naming the shared relational fabric of *visibility/tangibility* where seer and seen fold over one another without ever collapsing into identical mind-dust (*écart*).',
    primarySourceDisproof:
      'Merleau-Ponty, The Visible and the Invisible (1964), p. 139: "The flesh is not matter, is not mind, is not substance... to designate it, we should need the old term *element*."',
    quickDiagnosticTest:
      'If an answer claims *la chair* means rocks feel human pain or humans are purely biological corpses, rule it out immediately.',
    argueToExposeIt:
      'Point directly to *écart* (non-coincidence): if Flesh collapsed into homogeneous pantheist consciousness, touching-touched reversibility would vanish.',
  },
  {
    id: 'trap-levinas-biometric-face',
    trapName: 'The Biometric-Portrait Face Trap (Levinas)',
    subfield: SF.alterityHermeneutics,
    severity: 'Classic',
    confusedPair: 'Levinas’s *visage* (ethical epiphany of the Face) vs. visual geometry of eyes, nose, and mouth',
    whySmartLearnersFallForIt:
      'Everyday French *visage* literally means a person’s physical facial appearance.',
    exactDistinction:
      'In *Totality and Infinity* Section III, Levinas insists the Face exceeds visual form altogether: focusing on eye color or cheekbone shape reduces the Other back into an aesthetic object inside *Totality*. The *visage* is ethical expressivity breaking through plastic appearance—"Do not kill me"—occurring equally in an outstretched back, voice, or weeping.',
    primarySourceDisproof:
      'Levinas, Totality and Infinity (1961), p. 194 & Ethics and Infinity Ch. 7: "The best way of encountering the Other is not even to notice the color of his eyes!"',
    quickDiagnosticTest:
      'Ask: Does a blind person encounter the Levinasian Face? YES—because the Face is ethical vulnerability, not retinal photography.',
    argueToExposeIt:
      'Quote Levinas’s own famous quip ("not even noticing the color of their eyes") to kill the biometric misconception instantly.',
  },
  {
    id: 'trap-gadamer-bigotry-prejudice',
    trapName: 'The "Gadamer Endorses Closed-Minded Bigotry" Trap',
    subfield: SF.alterityHermeneutics,
    severity: 'Classic',
    confusedPair: 'Gadamer’s hermeneutic *Vorurteil* (enabling pre-judgment) vs. dogmatic racist/irrational bias',
    whySmartLearnersFallForIt:
      'English "prejudice" carries almost exclusively pejorative moral connotations, making Gadamer’s phrase "rehabilitation of prejudice" look reactionary.',
    exactDistinction:
      'In *Truth and Method* Part II, Gadamer retrieves the legal/hermeneutic sense of *Vorurteil* ("provisional judgment rendered before final verification"): finite historical interpreters always enter dialogue with inherited linguistic questions and expectations (*horizon*)—which must then be *put at risk* and revised through genuine *fusion of horizons*, never stubbornly dogmatized.',
    primarySourceDisproof:
      'Hans-Georg Gadamer, Truth and Method (1960), Part II.2.1: explicitly distinguishes legitimate *enabling* pre-judgments from blind authoritarian prejudices (*Vorurteile* that block understanding).',
    quickDiagnosticTest:
      'Ask whether Gadamer wants interpreters to keep their initial biases frozen unchanged (FALSE) or test and expand them through dialogical encounter (TRUE).',
    argueToExposeIt:
      'Point out the "Enlightenment’s own prejudice against prejudice": pretending you start from a godlike zero-tradition standpoint merely hides your unexamined assumptions deeper.',
  },
  {
    id: 'trap-hyperreflexivity-philosophy',
    trapName: 'The Voluntary-Philosophy Hyperreflexivity Trap',
    subfield: SF.neurophenomenologyMind,
    severity: 'Lethal',
    confusedPair: 'Schizophrenic *hyperreflexivity* (Sass & Parnas) vs. deliberate intellectual overthinking',
    whySmartLearnersFallForIt:
      'Both involve heightened self-awareness and noticing details other people ignore.',
    exactDistinction:
      'Philosophical reflection or shy self-consciousness is *voluntary, thematic, and layered atop intact minimal selfhood* ("*I* am wondering about my posture"). Clinical *hyperreflexivity* in Sass & Parnas’s EASE model is *involuntary, operative/automatic objectification* triggered by fading pre-reflective *for-me-ness*—where inner speech, blinking, or bodily kinesthesia suddenly pop out as alien mechanical things happening *at* you.',
    primarySourceDisproof:
      'Louis A. Sass & Josef Parnas, "Schizophrenia, Consciousness, and the Self" (2003): explicitly distinguish operative (involuntary basal) hyperreflexivity from reflective philosophical contemplation.',
    quickDiagnosticTest:
      'Test whether the subject still feels seamless tacit *for-me-ness* beneath their overthinking (ordinary reflection) or experiences thoughts as foreign inserted objects (ipseity disturbance).',
    argueToExposeIt:
      'Show why cognitive therapy telling a prodromal patient "just stop overthinking!" fails completely—because the fracture lies in pre-reflective passive synthesis and minimal *ipseity*, not voluntary philosophy.',
  },
];
