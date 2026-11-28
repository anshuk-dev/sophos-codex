import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
  TeachingScript,
} from '../../../types/philosophy.ts';

export const ADDED_WISDOM: string[] = [
  'Anaximander posits the neutral apeiron precisely because any infinite single element like water or fire would devour its cosmic opposites.',
  'Heraclitus’s river never flows into irrational chaos: Logos preserves identity *through* measured opposite-tension, like a strung bow.',
  'Plato’s Sophist solves Parmenides without absolute nothingness: "what-is-not" simply means Difference among interwoven Greatest Kinds.',
  'Aristotle’s Posterior Analytics II.19 rejects both innate recollection and blind empiricism: perception yields empeiria, which stabilizes into universal nous.',
  'Epicurean ataraxia is strictly austere boundary-hedonism (absence of bodily pain and mental dread), never luxury indulgence.',
  'Stoics are vitalist physicalists—pneuma, soul, and virtue are bodies—with only four incorporeals: void, place, time, and propositional lekta.',
  'Pyrrhonists neither deny nor affirm knowledge; equipping opposing arguments to balance (isostheneia) triggers epochē, and ataraxia follows like a shadow.',
  'Plotinus’s One stands above Being and intellect (henology before ontology); emanation radiates eternally without diminishing the source.',
  'Avicenna distinguishes finite essence from existence (mumkin al-wujūd) to anchor cosmological proofs in the Necessary Existent (Wājib al-Wujūd).',
  'Al-Ghazālī anticipates Hume by 650 years in Tahāfut XVII ("with fire, not by fire"); Averroes counters that stripping causal natures destroys intelligibility.',
  'Maimonides treats positive divine attributes as pure homonyms leaving only negative and actional predication; Aquinas bridges the gap via proportional analogy.',
  'Abelard dismantles both ultra-realism and crude vocalism: universals are meaningful words grounded in shared non-thing "status" ("being human").',
  'Ockham’s supposition theory dissolves Platonic realism grammatically without doubting objective empirical science about individual things.',
  'Francis Bacon’s Novum Organum warns against simple enumerative induction; truth emerges by purging four Idols and eliminating candidate forms.',
  'Malebranche is the missing link between Descartes and Hume: seeing no necessary connection between finite events, he credits God as sole occasional cause.',
  'Thomas Reid exposes the shared premise linking Descartes, Locke, Berkeley, and Hume: drop the intermediate "idea" screen to recover direct realism.',
  'Kant’s Schematism translates timeless logical Categories into temporal procedures (persistence, irreversible rule, simultaneity) so concepts grip sensory flux.',
  'Fichte’s self-positing Tathandlung halts the infinite mirror-regress of reflection, while his intersubjective Summons (Aufforderung) anticipates Hegelian recognition.',
  'Hegel’s dialectic is immanent self-correction of thought (never mechanical thesis-antithesis-synthesis), realizing Moralität inside concrete Sittlichkeit.',
  'Frege splits Logic from Psychology and saturated Objects from unsaturated Concepts; Russell replaces Meinongian ghosts with quantifiers; Wittgenstein shifts from logical pictures to public rule-following.',
];

export const TEACHING_SCRIPTS: TeachingScript[] = [
  {
    id: 'script-presocratics-eleatics',
    topic: 'How Parmenides Forced Greek Physics to Invent Atoms and Forms',
    subfield: 'presocratics-eleatics',
    noviceExplanation:
      'Early Greek philosophers started with a bold detective question: if the universe wasn’t just a soap opera of angry gods, what single natural stuff or rule holds everything together? Thales guessed water, Heraclitus noticed balanced flux, and then Parmenides dropped a logical bombshell: "Nothing can come from nothing, so real Being can never start, stop, or change at all!" Every thinker after him had to obey that rule.',
    expertDefense:
      'Parmenides DK B2 and B8 formulate the first rigorous deduction in Western ontology: speaking or thinking requires determinately "what-is," whereas absolute "what-is-not" has no epistemic or semantic purchase. Whether read as strict numerical monism (Owen) or predicational purity monism (Mourelatos/Curd), Eleatic logic rules out ex nihilo emergence and qualitative mutability in basic entities—leaving Empedocles (4 roots), Anaxagoras (unmixed Nous separating seeds), and Democritus (indestructible atoms plus real void) as disciplined post-Eleatic reconstruction strategies.',
    socraticSequence: [
      'When an ice cube melts into liquid water, did something *truly* vanish into sheer nothingness, or did underlying stuff change arrangement?',
      'If absolutely nothing existed anywhere, could anything ever spark itself into existence out of zero?',
      'Given Parmenides’s rule ("no absolute coming-from-nothing"), would you explain change by denying change altogether (Zeno), mixing indestructible ingredients (Empedocles), or admitting empty space between eternal bricks (Democritus)?',
    ],
    memorableAnalogy:
      'Imagine a strict conservation-of-Lego rule: you are forbidden to create or destroy a single plastic brick, so every apparent castle birth or demolition must be rearrangement of eternal bricks.',
    commonAudienceTrap:
      'Thinking Pre-Socratics were guessing blindly at chemistry ("Thales liked water!"), missing the continuous logical argument running from Milesian opposites through Parmenides to Plato and Democritus.',
  },
  {
    id: 'script-plato-aristotle',
    topic: 'Why Plato Critiqued His Own Forms—and Why Aristotle Moved Form Inside Matter',
    subfield: 'plato-aristotle',
    noviceExplanation:
      'Plato saw that every drawn circle on a chalkboard is slightly bumpy, yet geometry proves exact truths about *the* Circle—so he placed perfect eternal Forms above the shifting physical world. Later, Plato himself spotted a puzzle in *Parmenides*: if a Form acts like a giant super-copy above physical things, you need an infinite staircase of Forms! Aristotle kept the intelligible Form, brought it right inside physical bronze and flesh, and made science explain *why* things grow and act.',
    expertDefense:
      'Tracing Plato’s trajectory from Republic V–VII through Parmenides 132a (Third Man regress) to Sophist 251–264b reveals a profound self-revision: Forms cease behaving as isolated self-exemplifying paradigms and become interwoven Kinds (Symplokē Eidōn) where negation is relational Difference. Aristotle retains immanent formal essentialism in Metaphysics Z while abandoning Platonic separation (khōrismos), pairing fourfold causal explanation in Physics II with apodeictic demonstration (to dioti) grounded by induction and nous in Posterior Analytics II.19.',
    socraticSequence: [
      'When we say two dogs and an elephant are all "large," must the idea of Largeness itself be a giant fourth object sitting beside them?',
      'If a sculptor turns a block of bronze into a statue of Athena, did the "Athena-shape" fly down from a separate heaven, or was it potential inside the bronze realized by craft?',
      'Does observing a thousand nights without twinkling *explain* why planets are near, or only reveal a symptom until we grasp the causal reason why?',
    ],
    memorableAnalogy:
      'Plato put the architectural blueprint in a pristine heavenly vault outside the building; Aristotle etched the blueprint directly into the living genetic code of the acorn itself.',
    commonAudienceTrap:
      'Caricaturing Aristotle as a pure anti-form empiricist or thinking Plato never answered his own Third Man critique in the Sophist.',
  },
  {
    id: 'script-hellenistic-neoplatonism',
    topic: 'Three Hellenistic Paths to Peace of Mind—and Plotinus’s Ascent Beyond Being',
    subfield: 'hellenistic-neoplatonism',
    noviceExplanation:
      'After Aristotle, empires grew huge and individuals felt powerless, so philosophy became medicine for anxiety. Epicureans taught: understand atoms, fear neither gods nor death, enjoy simple friends. Stoics taught: control your own rational judgments, not external storms. Pyrrhonian skeptics noticed arguing endlessly caused stress—so suspending certainty brought unexpected calm. Finally, Plotinus turned inward and upward toward the One unifying all reality.',
    expertDefense:
      'Far from "mere self-help," Hellenistic philosophy anchored ethics in competing epistemological criteria: Epicurus’s empirical canonics and atomic clinamen, Stoic corporeal pneuma paired with incorporeal propositional lekta and self-warranting kataleptic impressions, and Sextus Empiricus’s devastating deployment of Agrippa’s Five Modes to achieve equipollence (isostheneia) and epochē. Plotinus overcomes skeptical doubt about external sensory copies by identifying knower and intelligible Forms inside Nous, grounding Nous in the ineffable transcendent One—a henology later systematized into Proclus’s triad of Remaining, Procession, and Reversion.',
    socraticSequence: [
      'If you lose your job or get caught in rain, is your distress caused strictly by the rain itself, or by your added judgment "this is catastrophic"?',
      'Can any sensory test guarantee that an experience couldn’t come from an indistinguishable twin or dream—and if not, what happens when opposing arguments feel equally weighty?',
      'Wait: if knowing always compares an inner picture against an outer thing, could truth ever be completely direct unless knower and known converge?',
    ],
    memorableAnalogy:
      'Stoicism is emotional aikido over your own judgments; Pyrrhonism drops the tug-of-war rope altogether and discovers peace in the sudden quiet; Plotinus walks up the light-beam straight to the sun.',
    commonAudienceTrap:
      'Confusing Epicureanism with gourmet gluttony, Stoicism with robotic emotionlessness, or Pyrrhonism with stubbornly asserting "nothing can be known."',
  },
  {
    id: 'script-medieval-scholasticism',
    topic: 'From Baghdad and Córdoba to Paris and Oxford: Reason, Essence, and Causation',
    subfield: 'medieval-scholasticism',
    noviceExplanation:
      'Medieval philosophy wasn’t one dusty Latin monolith—it was a thrilling multi-century conversation connecting Islamic Baghdad and Córdoba, Jewish Cairo, and Christian Paris and Oxford. Avicenna split *what* something is from *whether* it exists; Al-Ghazālī questioned whether fire strictly *must* burn cotton; Averroes defended natural science; Maimonides stripped away literalist God-talk; and Aquinas, Scotus, and Ockham sharpened those tools into medieval logic.',
    expertDefense:
      'Avicenna’s Ilāhiyyāt distinction between contingent essence (māhiyya) and bestowed existence (wujūd) refashioned Aristotelian First-Mover physics into modal-existential metaphysics (Wājib al-Wujūd). Al-Ghazālī’s Tahāfut XVII separated observable conjunction ("with") from logical causal necessity ("by"), provoking Averroes’s essentialist defense and Maimonides’s apophatic homonymy. Latin Scholasticism metabolized these debates directly: Aquinas adopted Avicennian essence/esse and rejected Maimonidean pure equivocity via proportional analogy; Duns Scotus pushed univocity of being, haecceitas, and synchronic contingency; and Abelard and Ockham forged semantic nominalism via status theory and supposition.',
    socraticSequence: [
      'Can you thoroughly understand what a unicorn or newly designed airplane *is* without knowing whether a single one *exists* right now?',
      'When fire touches dry cotton and ash appears, did your eyes actually *see* a necessary force inside fire, or only fire followed consistently by ash?',
      'If we say "God is wise" and "Socrates is wise," does "wise" mean the exact same thing (univocal), completely unrelated things (equivocal), or proportionally related things (analogical)?',
    ],
    memorableAnalogy:
      'Think of medieval Scholasticism as an international relay team: Avicenna forged the essence-existence baton in Persia, Al-Ghazālī and Averroes stress-tested causation in Baghdad and Córdoba, Maimonides calibrated God-talk in Cairo, and Aquinas, Scotus, and Ockham sprinted the semantic lap in Paris and Oxford.',
    commonAudienceTrap:
      'Treating medieval thinkers as uncritical theology echo chambers or falsely attributing the "Double Truth" doctrine to Averroes.',
  },
  {
    id: 'script-early-modern',
    topic: 'How the "Way of Ideas" Turned Cartesian Certainty into Humean Skepticism—and Reid’s Fix',
    subfield: 'early-modern',
    noviceExplanation:
      'Descartes tried to beat skepticism by locking himself inside his own mind ("I think, therefore I am") and treating immediate objects of awareness as mental "ideas." Spinoza and Leibniz built soaring rational systems, while Locke, Berkeley, and Hume asked what happens if every idea comes solely from experience. Bit by bit, Locke’s invisible substratum, Berkeley’s physical matter, and Hume’s solid Self and causal power dissolved—until Thomas Reid spotted the trap: stop treating perception like inspecting inner pictures!',
    expertDefense:
      'Despite fierce disputes over innate ideas vs. tabula rasa, Descartes, Malebranche, Locke, Berkeley, and Hume shared a fateful representationalist premise (the Way of Ideas). Once Malebranche decoupled causal necessity from finite bodies and Locke separated primary/secondary qualities over an unknowable substratum, Berkeley needed only anti-abstractionism and the likeness principle ("an idea can be like nothing but an idea") to collapse matter into esse est percipi, and Hume needed only the Copy Principle to reduce causation to custom and selfhood to a perceptual bundle. Reid’s Inquiry and Intellectual Powers break the chain by separating non-intentional subjective sensation from immediate intentional perception.',
    socraticSequence: [
      'When you look at a red apple, do you first inspect an internal mind-picture of red and guess an apple caused it—or directly perceive the apple itself?',
      'If every real concept must copy a sensory impression, show me the sensory impression of "necessary causal glue" or of an unchanging "Self" separate from thoughts.',
      'Between two billiard balls colliding, does Malebranche blaming God or Hume blaming psychological habit look closer—and how does Reid escape needing either rescue?',
    ],
    memorableAnalogy:
      'The Way of Ideas locked every philosopher inside a dark movie theater trying to prove an external world exists outside the screen; Berkeley deleted the hidden projector beyond God, Hume deleted the audience seat, and Reid simply walked out the front door.',
    commonAudienceTrap:
      'Treating Locke’s secondary qualities as fake hallucinations, calling Berkeley a solipsist, or ignoring Malebranche and Thomas Reid.',
  },
  {
    id: 'script-kant-german-idealism',
    topic: 'Why Kant Needed the Schematism—and Why Fichte, Schelling & Hegel Dropped the Thing-in-Itself',
    subfield: 'kant-german-idealism',
    noviceExplanation:
      'Kant saved science from Hume’s skepticism by arguing our own minds contribute Space, Time, and causal rules to any world we experience—while warning we can never know "things-in-themselves." But Kant’s brilliant German successors asked: wait, if you say we can’t apply Cause to things-in-themselves, how can things-in-themselves *cause* our sensations?! So Fichte, Schelling, and Hegel dropped the hidden unknowable world and traced how Reason and Nature unfold together.',
    expertDefense:
      'Kant’s Critical system rests on the twin stems of Sensibility and Understanding bridged operationally by the temporal Schematism and Analogies of Experience (securing empirical realism inside transcendental idealism), while Critique of Judgment introduces reflective teleology to connect mechanistic nature with autonomous moral freedom. Post-Kantian Jacobi and Maimon exposed a fatal tension in the Thing-in-Itself’s putative affection of sensibility. Fichte resolved it via self-positing Tathandlung and practical Anstoss; Schelling restored Nature’s autonomous productivity in Naturphilosophie; and Hegel systematically dismantled external epistemological testing ("swimming before entering water") in favor of immanent dialectical self-development in Phenomenology, Science of Logic, and Sittlichkeit.',
    socraticSequence: [
      'Can you imagine an object stripped of space and time altogether—and if not, does that prove Space and Time belong to our perceptual frame rather than things-in-themselves?',
      'Suppose Kant strictly forbids applying the category "Cause" beyond appearances; can he consistently say unknowable things-in-themselves *cause* our sensory raw material?',
      'When Hegel shows "Here" and "Now" slip away the moment we speak them, is he rejecting sensory facts or proving even immediate experience is conceptually mediated?',
    ],
    memorableAnalogy:
      'Kant put tinted 3D glasses permanently on humanity and said "don’t peek behind the glasses!"; Fichte, Schelling, and Hegel asked "how do you know there’s a behind-the-glasses world at all if the glasses define intelligibility?"',
    commonAudienceTrap:
      'Calling Kant a subjectivist relativist or reciting "thesis-antithesis-synthesis" as Hegel’s actual method.',
  },
  {
    id: 'script-early-analytic',
    topic: 'From Frege and Russell’s Quantifiers to Wittgenstein’s Language Games',
    subfield: 'early-analytic',
    noviceExplanation:
      'Around 1900, Frege, Moore, and Russell rebelled against cloudy idealism by sharpening logic like a surgical laser. Frege split what an expression *presents* ("Morning Star") from what it *points to* (Venus), and Russell showed "The present King of France is bald" doesn’t need a ghostly invisible king to make sense. Young Wittgenstein pushed that crystal-clear logic to its limit in the *Tractatus*—then mature Wittgenstein realized everyday language is a messy living toolkit, not a frozen crystal.',
    expertDefense:
      'Early analytic philosophy launched from anti-psychologistic realism: Frege’s Begriffsschrift function-argument logic, Grundlagen Context Principle, and Sinn/Bedeutung distinction; Moore’s act-object distinction in "Refutation of Idealism" and Open Question Argument; and Russell’s Theory of Descriptions ("On Denoting") dissolving Meinongian subsistence via quantifier scope alongside Ramified Type Theory resolving Russell’s Paradox against Frege’s Basic Law V. Wittgenstein’s Tractatus radicalized logical atomism into bipolar truth-functional picturing—demarcating senseless tautologies (sinnlos) from showing-nonsense (unsinnig)—before Philosophical Investigations dismantled essentialist naming via family resemblance, the Rule-Following Paradox (§201), and the Anti-Private Language Argument (§258).',
    socraticSequence: [
      'Why does "The Morning Star is the Evening Star" teach astronomers something huge, whereas "Venus is Venus" teaches zero?',
      'When we say "The present King of France does not exist," must there be a ghostly non-existent king sitting somewhere in our sentence just so we can deny him?',
      'If you invent a secret symbol "S" privately in a diary with zero outside rule-checks, how could you ever distinguish *actually following* your rule from merely *thinking* you remembered it?',
    ],
    memorableAnalogy:
      'Early analytic philosophy traded a crowded attic full of ghostly objects (Meinongian golden mountains, Bradleyan Absolutes) for a minimalist blueprint—until late Wittgenstein pointed out that an icy frictionless logic blueprint cannot walk on rough everyday ground.',
    commonAudienceTrap:
      'Thinking Russell called "The King of France is bald" meaningless (he declared it *false*), or misreading Late Wittgenstein’s Private Language Argument as denying that pain hurts.',
  },
];

export const ADDED_PATTERNS: RecurringPattern[] = [
  {
    name: 'Eleatic Compliance Engineering (Preserving Permanence Under Change)',
    subfield: 'presocratics-eleatics',
    mechanics:
      'Whenever Parmenides bans absolute coming-to-be from nothing, successor thinkers preserve Eleatic immutability inside plural micro-constituents (Empedoclean roots, Anaxagorean seeds, Democritean atoms, Platonic Forms) and explain observable flux strictly by spatial rearrangement or participation.',
    canonicalExamples: [
      'Empedocles mixing/separating Earth, Water, Air, Fire via Love and Strife',
      'Democritus placing immutable Parmenidean atoms inside real Void',
      'Plato concentrating Parmenidean timeless Being inside intelligible Forms',
    ],
    recognitionCue: 'Look for a philosopher insisting "nothing really begins or perishes—things only mix and separate."',
    teachingHook: 'Ask: "How do you keep conservation laws intact while allowing soup to boil?"—that is Eleatic compliance.',
    linkedConceptIds: ['arche-being-becoming', 'pluralist-synthesis-empedocles-anaxagoras', 'eleatic-esti-semantics'],
  },
  {
    name: 'Reductio via Infinite Regress (Third Man / Reflection / Agrippa)',
    subfield: 'presocratics-eleatics',
    mechanics:
      'An explanatory principle designed to halt explanation (separated Form, mental reflection, epistemic justification, causal reason) ends up exhibiting the very feature it was meant to explain—triggering an endless vicious staircase unless grounded in non-regressive immediacy.',
    canonicalExamples: [
      'Plato’s Third Man regress in Parmenides 132a',
      'Agrippa’s Infinite Regress mode in Sextus Empiricus PH I.166',
      'Fichte’s Anti-Reflection Regress for self-consciousness (Tathandlung)',
    ],
    recognitionCue: 'Any formula of the form "to explain X you need a meta-X, which itself is X, requiring meta-meta-X..."',
    teachingHook: 'Compare it to standing between two facing mirrors: the mechanism must terminate in something self-grounding (immanent form, nous, Tathandlung).',
    linkedConceptIds: ['zeno-eleatic-paradoxes', 'pyrrhonian-skepticism-tropes', 'fichte-tathandlung-self-positing'],
  },
  {
    name: 'Grammatical Disambiguation Dissolving Metaphysical Paradox',
    subfield: 'plato-aristotle',
    mechanics:
      'Seeming ontological contradictions dissolve once distinct grammatical or semantic functions of the same surface word ("is," "man," "the F," "exists") are separated into logical categories.',
    canonicalExamples: [
      'Plato’s Sophist separating identity/predication and absolute non-being from Difference',
      'Ockham’s Supposition Theory separating personal, simple, and material reference',
      'Russell’s Theory of Descriptions eliminating surface subject-noun illusions via quantifiers',
    ],
    recognitionCue: 'A paradox hinges on treating a relation, syncategorematic quantifier, or difference as a concrete spooky object.',
    teachingHook: 'Surface grammar is a trickster: "Nobody walked faster than me" does not introduce Mr. Nobody.',
    linkedConceptIds: ['plato-sophist-greatest-kinds', 'scholastic-modal-semantics-suppositio', 'russell-acquaintance-descriptions'],
  },
  {
    name: 'Self-Refutation & Transcendental Pragmatic Retorsion',
    subfield: 'plato-aristotle',
    mechanics:
      'Turning an opponent’s skeptical or relativistic denial back upon the act of asserting it: denying truth, non-contradiction, self-existence, or conceptual mediation presupposes those very principles in the denial itself.',
    canonicalExamples: [
      'Aristotle Metaphysics Γ.4 elenctic defense of Non-Contradiction',
      'Plato’s Theaetetus peritropē (turning the tables) against Protagoras',
      'Augustine’s Si fallor sum & Descartes’s Cogito against total deception',
    ],
    recognitionCue: 'Watch for "Even to doubt/deny X coherently, the speaker must perform or assume X."',
    teachingHook: 'Like sawing off the very branch you are sitting on while announcing gravity is false.',
    linkedConceptIds: ['socratic-elenchus-aporia', 'augustine-illumination-evil', 'descartes-methodic-doubt-cogito'],
  },
  {
    name: 'Immanent Teleology vs. Mechanical Reduction',
    subfield: 'plato-aristotle',
    mechanics:
      'A recurring pendulum across Western history: naturalists explain order solely by blind local particle collisions (Democritus, Hobbes, Spinoza), while teleologists insist living structure and rational agency demand end-directed formal principles (Aristotle, Leibniz, Kant’s Third Critique).',
    canonicalExamples: [
      'Plato’s Phaedo disappointment over Anaxagoras’s Nous',
      'Aristotle’s Physics II.8 critique of Empedocles’s accidental teeth',
      'Kant’s Critique of Judgment balancing Newtonian mechanism with regulative organism teleology',
    ],
    recognitionCue: 'Contrast "pushed from behind by past collisions" (efficient-only) with "organized toward functional form" (teleological).',
    teachingHook: 'Show how Bacon and Spinoza purged cosmic final causes from physics, yet Kant revived *regulative* purposiveness for biology.',
    linkedConceptIds: ['aristotle-four-causes-teleology', 'bacon-idols-induction', 'kant-practical-freedom-teleology'],
  },
  {
    name: 'Moral Interiorization & Relocation of Good Within Agency',
    subfield: 'hellenistic-neoplatonism',
    mechanics:
      'To make human flourishing invulnerable to fortune, war, or tyranny, ethical systems shrink the locus of genuine good strictly inside rational choice/intention rather than external wealth, status, or physical outcomes.',
    canonicalExamples: [
      'Stoic Epictetus dividing eph’ hēmin (prohairesis) from indifferent externals',
      'Epicurean limiting desires strictly to natural and necessary internal tranquility',
      'Kant grounding moral worth exclusively in the autonomous Good Will rather than outcomes',
    ],
    recognitionCue: 'External misfortune is stripped of moral power; only corrupt assent or maxim ruins the agent.',
    teachingHook: 'Trace the direct arc from Epictetus’s Enchiridion to Kant’s Groundwork Good Will.',
    linkedConceptIds: ['stoic-oikeiosis-assent', 'epicurean-atomism-tetrapharmakos', 'kant-practical-freedom-teleology'],
  },
  {
    name: 'Criterion-Skepticism Driving Metaphysical Relocation',
    subfield: 'hellenistic-neoplatonism',
    mechanics:
      'When skeptics expose an unbridgeable gap between sensory appearances and hidden external objects, subsequent metaphysicians close the gap either by internalizing knowledge inside Intellect (Plotinus), grounding certainty in God (Augustine/Descartes), or absorbing objects into appearances (Berkeley/Kant).',
    canonicalExamples: [
      'Pyrrhonian critique of Stoic katalepsis prompting Plotinus’s Nous-identity',
      'Academic skepticism prompting Augustine’s inner illumination and Si fallor sum',
      'Humean external-world skepticism prompting Kant’s Copernican Revolution',
    ],
    recognitionCue: 'Skeptics separate appearance from reality -> dogmatist makes reality-for-us or highest reality self-presenting to mind.',
    teachingHook: 'Skepticism rarely leaves philosophy dead—it serves as the engine forcing epistemologists to move the goalposts of immediacy.',
    linkedConceptIds: ['pyrrhonian-skepticism-tropes', 'plotinus-henology-emanation', 'kant-transcendental-idealism'],
  },
  {
    name: 'Upward Emanation vs. Downward Causal Priority',
    subfield: 'hellenistic-neoplatonism',
    mechanics:
      'In Neoplatonic and medieval hierarchical metaphysics, simplicity and universality rank higher than complexity: the higher and simpler a cause, the deeper and wider its ontological penetration downward (Proclus’s Rule).',
    canonicalExamples: [
      'Plotinus’s One -> Nous -> Soul -> Matter cascade',
      'Proclus’s Elements of Theology §§56–65 (the One sustains even bare matter)',
      'Aquinas adopting Liber de Causis on Esse as the first and deepest divine effect',
    ],
    recognitionCue: 'Look for "what is simplest and most universal penetrates farthest down into being."',
    teachingHook: 'Invert modern physicalism: instead of tiny bricks building mind upward, cosmic unity radiates intelligibility downward.',
    linkedConceptIds: ['plotinus-henology-emanation', 'proclus-remaining-procession-return', 'medieval-scholastic-triad'],
  },
  {
    name: 'Modal Shift: Essence-Existence Split to Necessary Being',
    subfield: 'medieval-scholasticism',
    mechanics:
      'Separating conceptual definition ("what X is") from actual instantiation ("that X is") renders every finite thing intrinsically dependent on an outside existential bestower—terminating necessarily in a unique Being whose essence *is* existence.',
    canonicalExamples: [
      'Avicenna’s Ilāhiyyāt distinction between māhiyya and wujūd (Wājib al-Wujūd)',
      'Aquinas’s De Ente et Essentia Ch. 4 (essence as potency to act of esse)',
      'Leibniz’s PSR argument from contingent world-series to necessary extramundane reason',
    ],
    recognitionCue: 'Any argument moving from "its essence doesn’t include existing" to "it borrows existence from an unborrowed source."',
    teachingHook: 'Notice how Avicenna turns Aristotle’s physical Prime Mover of *motion* into a metaphysical sustainer of *existence*.',
    linkedConceptIds: ['avicenna-floating-man-essence', 'medieval-scholastic-triad', 'leibniz-psr-complete-concept'],
  },
  {
    name: 'Divine Predication Trilemma (Equivocity / Analogy / Univocity)',
    subfield: 'medieval-scholasticism',
    mechanics:
      'Any theology affirming radical divine transcendence faces a semantic trilemma: if words mean the exact same thing of God and creatures, transcendence collapses (univocity risk); if wholly unrelated, theology falls silent (equivocity risk); analogy tries walking the middle razor.',
    canonicalExamples: [
      'Maimonides defending pure homonymy + apophatic negation (Guide I.56–58)',
      'Aquinas defending proportional analogy (ST I, q. 13, a. 5)',
      'Duns Scotus restoring core univocity of being to save valid theological syllogisms',
    ],
    recognitionCue: 'Debate over how predicates like "wise," "good," or "being" apply across finite/infinite gap.',
    teachingHook: 'Ask students: "If God’s \'good\' has zero shared meaning with human \'good,\' why call God good rather than square?"—instantly generating the medieval debate.',
    linkedConceptIds: ['maimonides-negative-theology', 'medieval-scholastic-triad', 'scholastic-modal-semantics-suppositio'],
  },
  {
    name: 'Causal Skepticism: Conjunction Without Necessary Efficacy',
    subfield: 'medieval-scholasticism',
    mechanics:
      'Observing A consistently precede B provides no sensory or deductive proof that A *necessitates* B—forcing a sharp fork between occasionalist divine causality (Al-Ghazālī, Malebranche) and naturalistic custom/habit (Hume).',
    canonicalExamples: [
      'Al-Ghazālī’s cotton-and-fire argument in Tahāfut XVII',
      'Malebranche’s Search After Truth VI.2.3 on billiard balls and volition',
      'Hume’s Enquiry VII tracing "necessary connection" to internal felt expectation',
    ],
    recognitionCue: 'Temporal proximity + constant succession ("with") separated from hidden power ("by").',
    teachingHook: 'Show Al-Ghazālī, Malebranche, and Hume side by side: same critical scalpel, three utterly different conclusions (miracles, divine vision, secular skepticism).',
    linkedConceptIds: ['ghazali-averroes-causation', 'malebranche-occasionalism-vision', 'empiricist-trajectory'],
  },
  {
    name: 'Representational "Way of Ideas" Escalation',
    subfield: 'early-modern',
    mechanics:
      'Once philosophers insert internal mental "ideas" as the immediate screen of awareness between mind and world, skeptical decay unfolds relentlessly: primary/secondary splits crumble (Locke -> Berkeley), then external world, substance, and self crumble (Hume)—until someone either reconstructs experience from within (Kant) or demolishes the screen (Reid).',
    canonicalExamples: [
      'Descartes & Locke interposing representative ideas',
      'Berkeley collapsing physical matter using Locke’s own idea-premise',
      'Thomas Reid diagnosing the entire arc as one shared false representational hypothesis',
    ],
    recognitionCue: 'Look for "we only directly inspect our own perceptions/ideas, never external bodies directly."',
    teachingHook: 'Draw a three-step domino chain: Idea-veil -> Berkeley drops Matter -> Hume drops Self -> Reid & Kant smash the domino table.',
    linkedConceptIds: ['descartes-methodic-doubt-cogito', 'empiricist-trajectory', 'reid-common-sense-realism'],
  },
  {
    name: 'Continuous Creation -> Loss of Finite Causal Autonomy',
    subfield: 'early-modern',
    mechanics:
      'Pushing Descartes’s conservation thesis ("God preserves the world by recreating it each instant") eliminates real causal power in finite creatures—splitting Rationalism into Malebranche’s Occasionalism, Spinoza’s Modal Monism, and Leibniz’s Pre-established Harmony.',
    canonicalExamples: [
      'Descartes’s Meditation III conservation-as-recreation premise',
      'Malebranche concluding finite bodies cannot move one another if God recreates them every moment',
      'Leibniz preserving finite monadic force (vis activa) via windowless pre-harmonized spontaneity',
    ],
    recognitionCue: 'If God causes every successive state directly, what work is left for created billiard balls or muscles?',
    teachingHook: 'Show how Elisabeth’s pineal-gland puzzle wasn’t just mind-to-body—even body-to-body causation collapsed in post-Cartesian metaphysics!',
    linkedConceptIds: ['rationalist-substance-debate', 'malebranche-occasionalism-vision', 'leibniz-psr-complete-concept'],
  },
  {
    name: 'Epistemic Ignorance vs. Metaphysical Separability Trap',
    subfield: 'early-modern',
    mechanics:
      'Testing whether conceiving X without thinking of Y genuinely proves X can *exist* without Y in reality (valid real distinction) or merely commits the Masked Man intensional fallacy from incomplete knowledge.',
    canonicalExamples: [
      'Avicenna’s Floating Man affirming self while ignorant of organs',
      'Arnauld’s triangle objection against Descartes’s Meditation VI Real Distinction',
      'Descartes’s Fourth Replies distinguishing incomplete abstraction from complete attribute-concepts',
    ],
    recognitionCue: '"I can doubt/imagine A without B; therefore A is not B."',
    teachingHook: 'Ask: "I can clearly imagine water without knowing H2O, so is water distinct from H2O?"—to force Descartes’s full Meditation VI reply.',
    linkedConceptIds: ['avicenna-floating-man-essence', 'descartes-methodic-doubt-cogito'],
  },
  {
    name: 'Transcendental Inversion (Conditions of Possibility as Ground)',
    subfield: 'kant-german-idealism',
    mechanics:
      'Instead of inferring unseen metaphysical realities behind experience, reverse the question: take an undeniable fact (unified self-consciousness, objective temporal succession, moral obligation) and deduce the a priori rules that *must* hold for it to be possible at all.',
    canonicalExamples: [
      'Kant’s Transcendental Deduction (unity of apperception requires Categories)',
      'Kant’s Second Analogy (objective event-order requires causal rule)',
      'Kant’s B-Refutation of Idealism (inner temporal awareness requires outer spatial permanence)',
    ],
    recognitionCue: 'Arguments following "Experience X is possible *only if* structural condition C obtains."',
    teachingHook: 'Compare it to software architecture: you don’t infer the CPU empirically from screenshots; you deduce the rendering rules required for any coherent display.',
    linkedConceptIds: ['kant-transcendental-idealism', 'kant-transcendental-aesthetic-categories', 'kant-schematism-analogies'],
  },
  {
    name: 'Eliminating the Unknowable Substrate (Berkeley / Fichte / Hegel)',
    subfield: 'kant-german-idealism',
    mechanics:
      'Whenever a dualistic system posits an inert, utterly unknowable "X behind appearances" (Locke’s substratum, Kant’s Ding an sich), radical critics argue an unknowable substrate is either idle contradiction or collapses—leaving only experience/Spirit unfolding from within.',
    canonicalExamples: [
      'Berkeley deleting Locke’s "I know not what" material substratum',
      'Jacobi & Fichte deleting Kant’s causal Thing-in-Itself in favor of Tathandlung',
      'Hegel sublating the Kantian Thing-in-Itself inside Absolute Spirit and Concept',
    ],
    recognitionCue: 'Attack on a supposed mind-independent X that can neither be experienced nor coherently spoken of.',
    teachingHook: 'Quote Jacobi’s famous verdict on Kant: "Without the thing-in-itself I cannot enter the Critique; with it I cannot remain inside!"',
    linkedConceptIds: ['empiricist-trajectory', 'fichte-tathandlung-self-positing', 'hegel-dialectical-science-logic'],
  },
  {
    name: 'Immanent Critique & Dialectical Sublation (Aufhebung)',
    subfield: 'kant-german-idealism',
    mechanics:
      'Rather than attacking an opposing theory using outside criteria it rejects, test the position *strictly by its own stated criterion*; watch it refute itself through internal tension, preserving its genuine kernel inside a richer conceptual framework.',
    canonicalExamples: [
      'Hegel’s Sense-Certainty failing its own indexical "Here/Now" immediacy test',
      'Hegel’s Lord failing to secure genuine recognition from a subjugated Slave',
      'Hegel’s Science of Logic moving from pure Being -> Nothing -> Becoming',
    ],
    recognitionCue: 'A stance collapses *because fulfilling its own standard contradicts its own claim*.',
    teachingHook: 'Think of Socratic elenchus writ historical: Hegel makes worldviews cross-examine themselves until they outgrow their partiality.',
    linkedConceptIds: ['hegel-dialectical-science-logic', 'socratic-elenchus-aporia', 'schelling-nature-identity-philosophy'],
  },
  {
    name: 'Anti-Psychologism & Public Normativity of Meaning',
    subfield: 'early-analytic',
    mechanics:
      'Splitting public, objective logical or normative structure (Fregean Sinn/Gedanke, Moorean diaphanous objects, Wittgensteinian public language games) from private fleeting mental images or inner feelings—protecting shared truth from subjective relativism.',
    canonicalExamples: [
      'Frege’s Foundations Intro separating logical Thoughts from psychological ideas',
      'Moore’s "Refutation of Idealism" separating consciousness-act from blue-object',
      'Late Wittgenstein’s Anti-Private Language Argument (§258) rejecting inner subjective criteria',
    ],
    recognitionCue: 'Sharp separation between *private psychological occurrence* in one head and *public rule/truth-condition* shareable by all.',
    teachingHook: 'Ask: "Can two people share the exact same toothache? No. Can two people grasp the exact same Pythagorean theorem? Yes—that is Frege’s Third Realm."',
    linkedConceptIds: ['frege-anti-psychologism-context', 'moore-refutation-idealism-common-sense', 'wittgenstein-rule-following-family'],
  },
  {
    name: 'Quantificational Dissolution vs. Ordinary-Language Return',
    subfield: 'early-analytic',
    mechanics:
      'Early analytic philosophy divides internally between *ideal-language logical reconstruction* (Frege, Russell, Tractatus—uncovering hidden quantifier grammar beneath deceptive sentences) and *ordinary-language therapy* (Moore, Late Wittgenstein—treating crisp formal essences as philosophical bewitchment).',
    canonicalExamples: [
      'Russell’s "On Denoting" translating "the King of France" into hidden existential quantifiers',
      'Wittgenstein’s Tractatus reducing complex claims to truth-functions of atomic pictures',
      'Wittgenstein’s Philosophical Investigations dissolving essentialism via family resemblance',
    ],
    recognitionCue: 'Contrast "ordinary speech hides true formal syntax" with "formal metaphysics misunderstands everyday grammar."',
    teachingHook: 'Notice Wittgenstein embodies *both* halves of this pattern in one lifetime: Tractatus (ideal logical crystal) vs. Investigations (rough ground of ordinary life).',
    linkedConceptIds: ['russell-acquaintance-descriptions', 'wittgenstein-tractatus-picture-theory', 'wittgenstein-rule-following-family'],
  },
];

export const ADDED_CROSS_CONNECTIONS: CrossConnection[] = [
  {
    targetSuiteId: 'logic',
    targetSuiteTitle: 'Logic & Hetuvidya',
    bridgeConcept: 'Aristotelian Syllogistic, Stoic Propositional Lekta, Supposition & Fregean Quantifiers',
    structuralParallel:
      'Traces the historic leap from Aristotle’s term logic (Prior Analytics) and Chrysippus’s propositional connectives through Ockham’s supposition theory to Frege’s Begriffsschrift and Russell’s Theory of Types.',
    keyContrast:
      'Classical syllogistic struggles with multi-quantifier relations ("every lover loves someone"); Frege’s function-argument notation captures multiple generality cleanly.',
    teachingBridge:
      'Use Plato’s Sophist, Stoic lekta, and Frege’s Sinn/Bedeutung together to show logic always evolves alongside metaphysical puzzles about non-being and identity.',
  },
  {
    targetSuiteId: 'ethics',
    targetSuiteTitle: 'Ethics & Metaethics',
    bridgeConcept: 'Eudaimonia, Stoic Virtue, Spinozan Freedom, Kantian Autonomy & Moorean Open Question',
    structuralParallel:
      'Connects Socratic intellectualism, Aristotle’s Nicomachean Ethics (phronēsis, akrasia), Epicurean/Stoic therapy, Kant’s Categorical Imperative, and Moore’s Principia Ethica non-naturalism directly into contemporary metaethics.',
    keyContrast:
      'Aristotle grounds virtue in flourishing human character (eudaimonia), whereas Kant insulates moral duty from empirical inclination via pure rational autonomy.',
    teachingBridge:
      'Pair Aristotle’s akrasia analysis (NE VII) with Stoic assent and Kantian maxims to test whether moral failure is cognitive clouding, false value-judgment, or freely chosen egoism.',
  },
  {
    targetSuiteId: 'aesthetics',
    targetSuiteTitle: 'Aesthetics',
    bridgeConcept: 'Platonic Mimesis, Aristotelian Katharsis, Plotinian Beauty, Kantian Disinterest & Schelling',
    structuralParallel:
      'Maps Western aesthetics from Plato’s critique of mimetic art and Plotinus’s Ennead I.6 ("On Beauty" as intelligible radiance) to Kant’s Critique of Judgment (§§1–9 purposiveness without a purpose) and Schelling’s art-organon.',
    keyContrast:
      'Plato fears poetic mimesis widens the gap from Truth (shadows of shadows), whereas Schelling crowns art as the sole objective revelation uniting conscious freedom and nature.',
    teachingBridge:
      'Show how Kant’s disinterested aesthetic pleasure mediates between pure sensory appetite ("agreeable") and moral duty ("good"), anchoring the Third Critique bridge.',
  },
  {
    targetSuiteId: 'axiology',
    targetSuiteTitle: 'Axiology',
    bridgeConcept: 'Summum Bonum, Epicurean Measure, Leibnizian Optimization & Moorean Organic Unities',
    structuralParallel:
      'Connects ancient debates over the Highest Good (Aristotle’s eudaimonia, Stoic sole good vs. preferred indifferents) with Kant’s Highest Good postulates, Leibniz’s compossible world-optimization, and Moore’s Intrinsic Value.',
    keyContrast:
      'Stoics refuse to rank health as additive good alongside virtue; Aristotle includes external goods as genuine preconditions for complete flourishing.',
    teachingBridge:
      'Use Moore’s Principle of Organic Unities (Principia Ethica) alongside Leibniz’s Theodicy to illustrate why whole-value need not equal the mere sum of isolated parts.',
  },
  {
    targetSuiteId: 'philosophy-of-mind',
    targetSuiteTitle: 'Philosophy of Mind',
    bridgeConcept: 'Aristotelian Hylomorphism, Avicenna’s Floating Man, Cartesian Union, Spinoza Parallelism & Reid',
    structuralParallel:
      'Provides historical depth to mind-body debates: Aristotle’s soul as form of living body (De Anima), Avicenna’s Floating Man, Descartes/Elisabeth interaction, Malebranche’s occasionalism, Spinoza IIp7 parallelism, and Late Wittgenstein on inner criteria.',
    keyContrast:
      'Cartesian substance dualism treats mind and body as separable complete essences; Aristotelian hylomorphism treats soul as the living functional organization of an organic body (except possibly active nous).',
    teachingBridge:
      'Pair Princess Elisabeth’s 1643 objection to Descartes with Jaegwon Kim’s causal exclusion problem to show 17th-century debates remain alive today.',
  },
  {
    targetSuiteId: 'phenomenology',
    targetSuiteTitle: 'Phenomenology',
    bridgeConcept: 'Augustinian Interiority, Kantian Transcendental Unity, Fichte’s Tathandlung & Hegelian Consciousness',
    structuralParallel:
      'Reveals the direct genealogy behind Husserl and Heidegger: Pyrrhonian epochē, Augustine’s inward return, Kant’s apperception, Fichte’s pre-reflective self-awareness, and Hegel’s Phenomenology of Spirit.',
    keyContrast:
      'Hume inspects consciousness and finds only isolated impression-bundles; Kant and Husserl uncover intentional synthesis and temporal horizon structuring every appearance.',
    teachingBridge:
      'Trace the word "epochē" from Sextus Empiricus (suspending assent for tranquility) to Husserl (bracketing the natural attitude to examine noesis-noema).',
  },
  {
    targetSuiteId: 'philosophy-of-science',
    targetSuiteTitle: 'Philosophy of Science',
    bridgeConcept: 'Aristotelian Epistēmē, Baconian Tables, Ghazālī/Hume Causation & Kantian Synthetic A Priori',
    structuralParallel:
      'Links Aristotle’s Posterior Analytics (explanation vs. symptom), Bacon’s eliminative induction and Crucial Instances, Leibniz-Clarke relational space, Hume’s inductive skepticism, and Kant’s Second Analogy.',
    keyContrast:
      'Aristotle’s epistēmē demands invariant causal essences; Hume reduces causal laws to regularities; Kant stabilizes causal necessity inside possible experience.',
    teachingBridge:
      'Use Leibniz’s relational shift argument against Newton’s absolute space (3rd–4th Clarke letters) as a concrete bridge from 1700s metaphysics to spacetime physics.',
  },
  {
    targetSuiteId: 'political-philosophy',
    targetSuiteTitle: 'Political Philosophy',
    bridgeConcept: 'Platonic Philosopher-Ruler, Aristotelian Zōon Politikon, Hobbesian Leviathan & Hegelian Sittlichkeit',
    structuralParallel:
      'Connects Plato’s Republic Cave-return and Aristotle’s Politics I ("humans are by nature political animals") through Hobbes’s mechanistic Leviathan and Kant’s Kingdom of Ends to Hegel’s Philosophy of Right.',
    keyContrast:
      'Hobbes grounds political authority in individual fear-driven artifice escaping the state of nature; Aristotle and Hegel view ethical community as intrinsic to human rational actualization.',
    teachingBridge:
      'Contrast Locke’s social-contract protection of individual rights with Hegel’s critique in Philosophy of Right that civil society alone cannot supply rational ethical solidarity (Sittlichkeit).',
  },
  {
    targetSuiteId: 'recent-philosophy',
    targetSuiteTitle: 'Recent Philosophy',
    bridgeConcept: 'Fregean Anti-Psychologism, Russell’s Descriptions, Moorean Realism & Wittgensteinian Rule-Following',
    structuralParallel:
      'Shows how every pillar of contemporary analytic philosophy grows out of Early Analytic crises: Russell’s Paradox, Meinongian reference, Tractarian atomism, and Wittgenstein’s rule-following paradox feeding directly into Quine, Kripke, and Strawson.',
    keyContrast:
      'Early analytic philosophers chased complete logical analysis into simples (Russell/Tractatus), whereas late-20th-century successors embraced Quinean holism and Kripkean causal-historical reference.',
    teachingBridge:
      'Follow "The present King of France is bald" straight from Russell (1905) to Strawson (1950) and Kripke’s speaker/semantic reference split.',
  },
];

export const ADDED_DISTRACTORS: KeyDistractor[] = [
  {
    id: 'dist-heraclitus-no-identity',
    trapName: 'Heraclitus as Irrational Chaos Denier',
    subfield: 'presocratics-eleatics',
    severity: 'Classic',
    confusedPair: 'Heraclitus’s lawful Logos-in-flux vs. Cratylus’s chaotic anti-identity ("not even once")',
    whySmartLearnersFallForIt:
      'Everyone quotes "you cannot step into the same river twice," assuming Heraclitus denies stable identity or rational order.',
    exactDistinction:
      'Fragment B12 teaches that *precisely because* fresh waters keep flowing, it remains the *same* river; Heraclitus grounds flux in strict rational measure (Logos, B1, B30, B50), unlike his radicalized student Cratylus.',
    primarySourceDisproof: 'Heraclitus DK 22 B12 ("Upon those who step into the same rivers different waters flow") & B51 ("back-turning harmony like bow and lyre").',
    quickDiagnosticTest: 'Ask: Does the claim affirm *lawful measure* (Heraclitus) or claim even naming anything once is impossible (Cratylus)?',
    argueToExposeIt:
      'If everything changed without rational Logos or measure, there would be no river to fail to step into twice—Logos is the invariant syntax of Heraclitean flux.',
  },
  {
    id: 'dist-plato-sophist-nothingness',
    trapName: 'Plato’s Sophist Reifying Absolute Nothingness',
    subfield: 'plato-aristotle',
    severity: 'Lethal',
    confusedPair: 'Relational Difference (thateron) in Sophist vs. Absolute Non-Being (mēdamōs on)',
    whySmartLearnersFallForIt:
      'The Eleatic Stranger announces "parricide" against Parmenides to defend speaking of "what is not," sounding like he proves pure Nothingness exists.',
    exactDistinction:
      'Plato explicitly *concedes* to Parmenides that absolute non-being (the sheer contrary of Being) is unspeakable and unthinkable (258e); the fifth Greatest Kind is *Difference* (being other than), which explains negation without positing a void of sheer nothingness.',
    primarySourceDisproof: 'Plato, Sophist 257b–259b ("when we say what-is-not, we do not say something *contrary* to what-is, only something *different*").',
    quickDiagnosticTest: 'Rewrite "X is not F" as "X is different from F": if that saves meaning, you are in Plato’s Sophist, not reifying absolute Nothing.',
    argueToExposeIt:
      'Saying "motion is not rest" requires Difference between two real Kinds—it never requires summoning absolute Zero into existence.',
  },
  {
    id: 'dist-aristotle-prime-matter-substance',
    trapName: 'Aristotle Metaphysics Z Crowning Matter as Primary Substance',
    subfield: 'plato-aristotle',
    severity: 'Subtle',
    confusedPair: 'Substrate-as-Matter test (Metaphysics Z.3) vs. Aristotle’s actual conclusion crowning Immanent Form',
    whySmartLearnersFallForIt:
      'In Z.3 Aristotle first defines substance as "ultimate subject of predication" and strips away all qualities until only bare indeterminate matter remains—leading readers who skim early Z.3 to think matter wins.',
    exactDistinction:
      'Aristotle immediately *rejects* bare matter as primary ousia in 1029a27–30 because primary substance must possess separability and "thisness" (tode ti), which indeterminate matter lacks—crowning immanent *form/essence* (eidos) in Z.17.',
    primarySourceDisproof: 'Aristotle, Metaphysics Z.3 (1029a26–30: "it is impossible [for matter to be substance most of all], for both separability and \'thisness\' seem to belong chiefly to substance").',
    quickDiagnosticTest: 'Check whether the passage is *stating* the substrate aporia (Z.3) or *resolving* it via formal cause ("why is this brick-pile a house?", Z.17).',
    argueToExposeIt:
      'If bare matter were primary substance, Aristotle would fall right back into Milesian material monism, which Metaphysics A explicitly critiques.',
  },
  {
    id: 'dist-aristotle-akrasia-socrates',
    trapName: 'Conflating Socratic and Aristotelian Akrasia',
    subfield: 'plato-aristotle',
    severity: 'Classic',
    confusedPair: 'Socratic denial of akrasia (Protagoras) vs. Aristotelian analysis of akrasia (NE VII)',
    whySmartLearnersFallForIt:
      'Aristotle nods respectfully to Socrates in Nicomachean Ethics VII.2–3 and denies the *universal* premise is destroyed, sounding like he agrees with Socrates.',
    exactDistinction:
      'Socrates held true knowledge can never be dragged around like a slave by passion (Protagoras 352b), making genuine akrasia impossible. Aristotle *affirms* real akrasia by splitting having knowledge dispositionally from *actively using* the minor particular premise under appetite.',
    primarySourceDisproof: 'Aristotle, Nicomachean Ethics VII.3 (1146b31–1147b17: the akratic has universal knowledge yet appetite blocks exercising the minor particular premise).',
    quickDiagnosticTest: 'Ask: Does the agent fail because they literally lacked knowledge (Socrates) or because passion eclipsed applying the concrete minor premise (Aristotle)?',
    argueToExposeIt:
      'Aristotle saves appearances ("everyone knows weak-willed people act against better judgment") *and* honors Socrates’s insight by keeping universal moral knowledge temporarily inactive.',
  },
  {
    id: 'dist-epicurus-decadent-hedonism',
    trapName: 'Epicurus as Cyrenaic Luxury Hedonist',
    subfield: 'hellenistic-neoplatonism',
    severity: 'Classic',
    confusedPair: 'Epicurean katastematic pleasure (aponia + ataraxia) vs. Cyrenaic kinetic sensory indulgence',
    whySmartLearnersFallForIt:
      'Modern English "epicurean" means gourmet indulgence, and Epicurus famously calls pleasure the starting point and goal of a blessed life.',
    exactDistinction:
      'Epicurus explicitly repudiates drunken parties and rich delicacies (Letter to Menoeceus 131–132), defining the highest pleasure negatively as freedom from bodily pain (*aponia*) and soul-turmoil (*ataraxia*)—achievable via simple bread, water, and philosophy.',
    primarySourceDisproof: 'Epicurus, Letter to Menoeceus 130–132 & Principal Doctrines III ("The limit of quantity of pleasures is the removal of all that is painful").',
    quickDiagnosticTest: 'Does the doctrine chase maximal *intensity of sensory thrills* (Aristippus/Cyrenaics) or *tranquil absence of pain and fear* (Epicurus)?',
    argueToExposeIt:
      'By Epicurus’s own math, once hunger and pain vanish, luxury foods add *variety*, never *greater* net pleasure—while creating anxiety over losing them.',
  },
  {
    id: 'dist-stoic-apatheia-repression',
    trapName: 'Stoic Apatheia as Emotional Suppression or Dualist Mind-Control',
    subfield: 'hellenistic-neoplatonism',
    severity: 'Subtle',
    confusedPair: 'Stoic cognitive transformation of false evaluative judgments (apatheia) vs. bottling up feelings or being unfeeling stone',
    whySmartLearnersFallForIt:
      'Popular "stoic" means clenching your jaw and hiding feelings inside while an irrational beast rages beneath.',
    exactDistinction:
      'Chrysippus rejects Plato’s irrational soul-parts: destructive passions (anger, panic, envy) *are* false evaluative judgments in the unified rational commanding faculty (hēgemonikon). Meanwhile, Stoics embrace rational healthy emotions (*eupatheiai*: joy, caution, wishing) and involuntary startle-reflexes (*propatheiai*).',
    primarySourceDisproof: 'Seneca, Epistles 85 & De Ira II.1–4 (involuntary first movements ≠ passionate assent); Diogenes Laertius VII.116 (eupatheiai).',
    quickDiagnosticTest: 'Check whether the account splits mind into fighting rider/horse (Plato) or treats emotion itself as mistaken assent (Chrysippus/Epictetus).',
    argueToExposeIt:
      'You cannot "suppress" a false belief like "2+2=5" by clenching teeth—you dissolve it by refusing assent, leaving room for rational joy (*chara*).',
  },
  {
    id: 'dist-pyrrhonism-academic-skepticism',
    trapName: 'Pyrrhonism as Negative Dogmatism ("Nothing Can Be Known")',
    subfield: 'hellenistic-neoplatonism',
    severity: 'Lethal',
    confusedPair: 'Pyrrhonian non-dogmatic suspension (epochē) vs. Academic Skeptical assertion that nothing is apprehensible',
    whySmartLearnersFallForIt:
      'Both schools oppose Stoic dogmatism and share roots in Plato’s Academy and Hellenistic debates.',
    exactDistinction:
      'In the opening sentences of Outlines of Pyrrhonism (PH I.1–4), Sextus Empiricus explicitly splits philosophy into Dogmatists (claim to have found truth), Academics (dogmatically declare truth *cannot* be apprehended), and Pyrrhonists (keep inquiring, suspending judgment even on whether knowledge is possible).',
    primarySourceDisproof: 'Sextus Empiricus, Outlines of Pyrrhonism I.1–4 & I.226–235.',
    quickDiagnosticTest: 'If a thinker asserts "We *know* knowledge is impossible," mark Academic negative dogmatism—NOT Sextus’s Pyrrhonism.',
    argueToExposeIt:
      'Negative dogmatism violates Pyrrhonian epochē by turning anti-knowledge into a dogma; Sextus drops even that meta-claim like a laxative purging itself.',
  },
  {
    id: 'dist-plotinus-pantheism',
    trapName: 'Plotinus’s Emanation as Pantheistic Substance Spilling',
    subfield: 'hellenistic-neoplatonism',
    severity: 'Subtle',
    confusedPair: 'Plotinian non-diminishing transcendent emanation vs. Stoic/Spinozan immanent pantheism',
    whySmartLearnersFallForIt:
      'Calling the universe an "overflow" of the One makes the One sound like cosmic dough stretched into trees and stars.',
    exactDistinction:
      'Plotinus insists the One remains *utterly transcendent, undiminished, and simple* ("everywhere and nowhere"): Intellect and Soul are distinct lower hypostases generated by eternal contemplation, never pieces carved out of the One.',
    primarySourceDisproof: 'Plotinus, Enneads V.1.6, V.2.1, VI.9.3–6 ("it abides in itself... neither divided nor located within its effects").',
    quickDiagnosticTest: 'Ask: Does the source physically become its parts (pantheism) or abide wholly distinct and unmixed above Being (Neoplatonism)?',
    argueToExposeIt:
      'Sunlight does not break pieces off the physical sun; similarly, the One remains completely beyond Being (epekeina tēs ousias) while sustaining Nous and Soul.',
  },
  {
    id: 'dist-averroes-double-truth',
    trapName: 'The "Double Truth" Myth Attributed to Averroes',
    subfield: 'medieval-scholasticism',
    severity: 'Lethal',
    confusedPair: 'Averroes’s single truth expressed at three pedagogical levels (Faṣl al-Maqāl) vs. Latin anti-Averroist caricature ("true in philosophy, false in theology")',
    whySmartLearnersFallForIt:
      'In 1277, Parisian critics accused Latin Averroists of claiming mutually contradictory doctrines could simultaneously be true—one in philosophy and its opposite in faith.',
    exactDistinction:
      'In The Decisive Treatise (Faṣl al-Maqāl), Ibn Rushd explicitly asserts **"Truth does not contradict truth, but agrees with it and bears witness to it."** When literal scripture conflicts with proven philosophical demonstration, scripture requires non-literal allegorical *taʾwīl*—there is only ONE truth.',
    primarySourceDisproof: 'Ibn Rushd (Averroes), Faṣl al-Maqāl §§11–18.',
    quickDiagnosticTest: 'Spot any claim that Averroes allowed P in reason and ¬P in revelation—Averroes strictly forbade dual contradictory truths.',
    argueToExposeIt:
      'Read Faṣl al-Maqāl §12 verbatim: Averroes’s entire project harmonizes *one* truth across demonstrative, dialectical, and rhetorical audiences.',
  },
  {
    id: 'dist-ghazali-anti-logic',
    trapName: 'Al-Ghazālī as Anti-Rational Fideist Rejecting All Logic & Science',
    subfield: 'medieval-scholasticism',
    severity: 'Classic',
    confusedPair: 'Al-Ghazālī’s targeted critique of 20 specific metaphysical theses vs. rejecting mathematics, demonstration, or medicine',
    whySmartLearnersFallForIt:
      'The title *The Incoherence of the Philosophers* (Tahāfut al-Falāsifa) sounds like blanket hostility to philosophy and science.',
    exactDistinction:
      'In both the Tahāfut Prefaces and his autobiography Deliverer from Error (al-Munqidh), Al-Ghazālī praises mathematical logic (calling Aristotelian syllogistics "the balance of knowledge" in Miʿyār al-ʿIlm) and criticizes *only* specific unproved metaphysical claims (eternity of world, denial of God’s knowledge of particulars, denial of bodily resurrection, and necessary secondary causation).',
    primarySourceDisproof: 'Al-Ghazālī, Tahāfut al-Falāsifa Introduction (distinguishing mathematics/logic from metaphysical errors) & al-Munqidh min al-Ḍalāl.',
    quickDiagnosticTest: 'Does the objection claim Al-Ghazālī banned geometry/logic (false) or showed Avicenna’s metaphysics exceeded demonstrative proof (true)?',
    argueToExposeIt:
      'Al-Ghazālī authored textbooks *teaching* Aristotelian logic to jurists—he beat Avicennians at logic’s own game rather than rejecting logic.',
  },
  {
    id: 'dist-maimonides-positive-analogy',
    trapName: 'Conflating Maimonides’s Apophaticism with Aquinas’s Analogy',
    subfield: 'medieval-scholasticism',
    severity: 'Subtle',
    confusedPair: 'Maimonides’s pure homonymy + negation (Guide I.56–58) vs. Aquinas’s proportional analogy (ST I, q. 13)',
    whySmartLearnersFallForIt:
      'Both Aquinas and Maimonides oppose anthropomorphic God-talk and cite each other’s traditions respectfully.',
    exactDistinction:
      'Maimonides insists words like "wise" or "living" share *nothing* in common between God and humans except the phonetic sound (pure equivocity/homonymy), leaving strictly negative and actional predicates. Aquinas explicitly names and *rejects* "Rabbi Moses" in ST I, q. 13, a. 2–5, defending proportional *analogy* so affirmative names touch God’s substance imperfectly.',
    primarySourceDisproof: 'Moses Maimonides, Guide for the Perplexed I.56–58 vs. Thomas Aquinas, Summa Theologiae I, q. 13, a. 2 & a. 5.',
    quickDiagnosticTest: 'Does "God is wise" assert a positive perfection proportionally shared (Aquinas) or deny divine ignorance without positive shared content (Maimonides)?',
    argueToExposeIt:
      'Show Aquinas’s exact objection to Maimonides: under pure equivocity, humans couldn’t know *any* reason why "God is wise" beats "God is a body/rock."',
  },
  {
    id: 'dist-scotus-haecceitas-property',
    trapName: 'Treating Scotus’s Haecceitas as a Shareable Qualitative Bundle',
    subfield: 'medieval-scholasticism',
    severity: 'Subtle',
    confusedPair: 'Non-qualitative numerical "thisness" (haecceitas) vs. unique combination of universal qualities',
    whySmartLearnersFallForIt:
      'Saying "thisness makes Socrates Socrates" tempts students to translate it as Socrates’s distinctive height, wit, or DNA.',
    exactDistinction:
      'For Scotus (Ordinatio II, d. 3), *all* qualitative properties (even rare combinations) remain inherently repeatable common natures in principle; *haecceitas* is strictly non-qualitative, non-shareable primitive individuality contracting a common nature to this unique individual.',
    primarySourceDisproof: 'John Duns Scotus, Ordinatio II, d. 3, p. 1, qq. 1–6 (rejecting accidents, matter, and negation as principle of individuation).',
    quickDiagnosticTest: 'Ask: Could two twins theoretically share every qualitative feature yet still be two distinct individuals? If yes, qualitative bundles fail and haecceitas is non-qualitative.',
    argueToExposeIt:
      'Notice the direct contrast with Leibniz’s Identity of Indiscernibles: Scotus grants qualitatively identical particulars differing solely by haecceitas; Leibniz forbids them via PSR.',
  },
  {
    id: 'dist-descartes-cogito-syllogism',
    trapName: 'Reading Descartes’s Cogito as a Hidden Aristotelian Syllogism',
    subfield: 'early-modern',
    severity: 'Subtle',
    confusedPair: 'Descartes’s immediate performative intuition ("I am, I exist") vs. deductive syllogism ("Whatever thinks exists; I think; therefore...")',
    whySmartLearnersFallForIt:
      'The Latin tagline "Cogito, ergo sum" contains *ergo* ("therefore"), making it look like the conclusion of an enthymeme missing its major premise.',
    exactDistinction:
      'When Gassendi and Mersenne accused Descartes of circularly smuggling the universal rule "whatever thinks must exist" past the Evil Demon, Descartes explicitly replied (Second Replies, AT VII 140) that the Cogito is NOT deduced from a major universal premise, but grasped immediately by a single simple mental intuition ("simple intuitus mentis") whenever one conceives it.',
    primarySourceDisproof: 'René Descartes, Second Set of Replies (AT VII 140–141) & Meditation II (AT VII 25).',
    quickDiagnosticTest: 'Check whether the Evil Demon could deceive me about a general major rule: yes, *unless* the Cogito is self-verifying immediate performance, not syllogism.',
    argueToExposeIt:
      'In Meditation II, Descartes deliberately omits the "ergo" formula altogether, writing purely: "I am, I exist, is necessarily true every time I pronounce or conceive it."',
  },
  {
    id: 'dist-spinoza-pantheism-teleology',
    trapName: 'Conflating Spinoza’s Immanent Necessity with Intentional Divine Providence',
    subfield: 'early-modern',
    severity: 'Classic',
    confusedPair: 'Spinoza’s geometric causal necessity (Deus sive Natura) vs. purposeful personal providence ("Nature creates things for our benefit")',
    whySmartLearnersFallForIt:
      'Spinoza calls his one substance "God" and speaks of "the intellectual love of God" in Ethics V.',
    exactDistinction:
      'In the Ethics Part I Appendix, Spinoza delivers the most ferocious critique of final causes in the 17th century: Nature acts from neither purposes, desires, nor moral preferences ("Nature has no end set before it"); geometric necessity flows from Substance just as a triangle’s angles equal two right angles.',
    primarySourceDisproof: 'Baruch Spinoza, Ethics Part I, Prop. 17 Scholium, Prop. 33, and Part I Appendix.',
    quickDiagnosticTest: 'Ask: Does God act by free choice aiming at the Best (Leibniz) or produce all possible realities strictly from geometric necessity without final ends (Spinoza)?',
    argueToExposeIt:
      'For Spinoza, attributing human intellect, will, or purposes to God is as absurd as confusing the Dog Star in heaven with a barking dog (Ethics Ip17s).',
  },
  {
    id: 'dist-leibniz-optimism-candide',
    trapName: 'Voltaire’s Pangloss Caricature of Leibniz’s Best Possible World',
    subfield: 'early-modern',
    severity: 'Classic',
    confusedPair: 'Leibniz’s global law/phenomena optimization (Theodicy) vs. Candide’s "every local bruise is delightful"',
    whySmartLearnersFallForIt:
      'Voltaire’s *Candide* mercilessly mocked Pangloss cheering the Lisbon earthquake as "everything is for the best," overshadowing Leibniz’s actual text.',
    exactDistinction:
      'Leibniz never denies genuine physical or moral evil exists, nor claims every local episode is good taken in isolation; he argues God maximizes *global* compossibility—producing the richest diversity of phenomena via the simplest possible general laws—and removing one tragic local link would alter the whole interconnected possible world into a worse total system.',
    primarySourceDisproof: 'G. W. Leibniz, Discourse on Metaphysics §§5–6; Theodicy §§8–10 & §§118–124.',
    quickDiagnosticTest: 'Ask: Does "best world" mean zero suffering (false) or the optimal global balance of richness of phenomena with simplicity of universal laws (true)?',
    argueToExposeIt:
      'A master architect may include dark shadows inside a painting so the whole canvas achieves supreme harmony—not because dark paint alone looks cheerful.',
  },
  {
    id: 'dist-bacon-simple-enumeration',
    trapName: 'Equating Baconian Induction with Naive "All Swans Are White" Enumeration',
    subfield: 'early-modern',
    severity: 'Subtle',
    confusedPair: 'Bacon’s eliminative Tables + Crucial Instances vs. naive enumerative induction',
    whySmartLearnersFallForIt:
      'Modern textbooks pair Bacon with "inductivism" and Popperians attack simple enumeration, blurring the two together.',
    exactDistinction:
      'In Novum Organum I.105, Bacon *explicitly condemns* induction by simple enumeration (listing confirming cases without seeking negative counterexamples) as "a childish thing" vulnerable to a single contradictory instance—pioneering *eliminative* falsification via Tables of Absence and Crucial Instances.',
    primarySourceDisproof: 'Francis Bacon, Novum Organum I.105 & II.15–20, II.36.',
    quickDiagnosticTest: 'Look for *Tables of Absence* and *refutation of rival candidates*: that is Bacon’s true eliminative method, not piling up white swans.',
    argueToExposeIt:
      'Long before Popper’s falsificationism, Bacon insisted in I.46 that one well-tested *negative* instance outweighs a heap of affirmative anecdotes.',
  },
  {
    id: 'dist-kant-empirical-idealism',
    trapName: 'Conflating Kant’s Transcendental Idealism with Empirical Idealism',
    subfield: 'kant-german-idealism',
    severity: 'Lethal',
    confusedPair: 'Kant’s Empirical Realism + Transcendental Idealism vs. Berkeleyan/Cartesian reduction of physical bodies to mental ideas',
    whySmartLearnersFallForIt:
      'The word "idealism" triggers instant association with Berkeley’s immaterialism ("tables are in minds").',
    exactDistinction:
      'Kant insists in A370–375 and B274 that *empirically* (inside spatiotemporal experience), physical matter is just as directly real as inner thoughts—and the B-Refutation of Idealism *proves* inner temporal self-consciousness depends on permanent outer spatial objects! Transcendental idealism denies only that human spatiotemporal forms characterize things-in-themselves apart from possible experience.',
    primarySourceDisproof: 'Immanuel Kant, Critique of Pure Reason A369–378 & B274–279; Prolegomena §13 Note III.',
    quickDiagnosticTest: 'Ask: Are external objects *dependent on my private mental act* (empirical idealism—rejected by Kant) or *structured by a priori forms of human cognition* (transcendental idealism)?',
    argueToExposeIt:
      'Kant explicitly called Berkeley a "dogmatic idealist" and revised the 1787 Critique specifically to prove outer spatial permanence is prior to inner temporal determination.',
  },
  {
    id: 'dist-kant-analytic-empiricism-begin',
    trapName: 'Misreading "All Knowledge Begins With Experience" as Empiricism',
    subfield: 'kant-german-idealism',
    severity: 'Subtle',
    confusedPair: 'Temporal occasion ("begins with" experience) vs. justificatory source ("arises from" experience)',
    whySmartLearnersFallForIt:
      'The famous opening line of the Critique of Pure Reason (B1) reads: "There is no doubt whatever that all our cognition begins with experience."',
    exactDistinction:
      'In the very next sentence (B1–2), Kant draws his foundational critical distinction: *"Though all our cognition begins with experience, it does not follow that it all arises out of experience."* Experience awakens our cognitive faculty, yet universality and strict necessity belong purely to the a priori rules our own faculty supplies.',
    primarySourceDisproof: 'Immanuel Kant, Critique of Pure Reason B1–4.',
    quickDiagnosticTest: 'Separate *chronological trigger* ("when I first start thinking") from *epistemic warrant* ("what justifies 7+5=12 or every event has a cause").',
    argueToExposeIt:
      'Reading only B1’s first sentence without reading sentence two turns the father of Synthetic A Priori into John Locke!',
  },
  {
    id: 'dist-hegel-thesis-antithesis-synthesis',
    trapName: 'The Mechanical "Thesis–Antithesis–Synthesis" Textbook Myth',
    subfield: 'kant-german-idealism',
    severity: 'Classic',
    confusedPair: 'Hegel’s immanent dialectical unfolding (Verstand -> Dialectic -> Speculative Vernunft) vs. external triadic formula "thesis-antithesis-synthesis"',
    whySmartLearnersFallForIt:
      'Nearly every secondary survey labels Hegelian dialectics "thesis + antithesis = synthesis."',
    exactDistinction:
      'Hegel himself *explicitly dismissed* mechanical triadic schemas (calling Fichtean-Schellingian formalism a "lifeless table" in Phenomenology Preface §50) and never used "thesis–antithesis–synthesis" as his logical method. Instead, a single finite category (e.g., pure Being) turns into its opposite (Nothing) *from its own internal emptiness*, sublating into Becoming through immanent self-negation.',
    primarySourceDisproof: 'G. W. F. Hegel, Phenomenology of Spirit Preface §50 & Encyclopedia Logic §§79–82.',
    quickDiagnosticTest: 'Ask: Are two external opposites slapped together by an outside referee ("thesis/antithesis"), or does the *first concept itself* generate its own contradiction from within?',
    argueToExposeIt:
      'In Science of Logic Ch. 1, "Nothing" is NOT brought in externally as an "antithesis" against "Being"—pure indeterminate Being literally *proves to be* Nothing upon inspection.',
  },
  {
    id: 'dist-frege-sinn-mental-idea',
    trapName: 'Equating Fregean Sinn (Sense) with Subjective Mental Images (Vorstellung)',
    subfield: 'early-analytic',
    severity: 'Lethal',
    confusedPair: 'Objective, public, shareable Fregean Sense (Sinn) vs. private psychological mental representation (Vorstellung)',
    whySmartLearnersFallForIt:
      'Calling Sinn "cognitive mode of presentation" makes it sound like whatever private daydream pops into your brain when hearing "Evening Star."',
    exactDistinction:
      'In "On Sense and Reference" (1892), Frege explicitly splits *three* levels: Reference (the physical Moon), Sense (the objective public route to the Moon grasped by every speaker of the language—like the shared astronomical image on a telescope lens), and Idea/Vorstellung (the private subjective retinal/mental feeling locked inside one skull).',
    primarySourceDisproof: 'Gottlob Frege, "Über Sinn und Bedeutung" (1892), Telescope Analogy & "The Thought" (1918).',
    quickDiagnosticTest: 'Ask: Can two different people grasp the exact same *item*? If yes, it is Sinn/Thought; if strictly locked inside one person’s mind, it is Vorstellung.',
    argueToExposeIt:
      'If Sinn were a private mental image, "2+2=4" or "Hesperus = Phosphorus" would mean something different in every person’s head, destroying Frege’s entire anti-psychologistic revolution!',
  },
  {
    id: 'dist-russell-king-of-france-meaningless',
    trapName: 'Conflating Russell and Strawson on "The Present King of France Is Bald"',
    subfield: 'early-analytic',
    severity: 'Subtle',
    confusedPair: 'Russell’s "meaningful and strictly FALSE" quantifier expansion vs. Strawson’s "presupposition failure / neither true nor false"',
    whySmartLearnersFallForIt:
      'Later logical positivists and Strawson ("On Referring," 1950) made truth-value gaps famous using Russell’s exact monarch example.',
    exactDistinction:
      'Russell explicitly argues in "On Denoting" (1905) that "The present King of France is bald" is completely meaningful and **strictly false** (because its first existential conjunct ∃x(Kx) is false)—whereas P. F. Strawson later objected that uttering it today fails to refer and therefore lacks any truth value.',
    primarySourceDisproof: 'Bertrand Russell, "On Denoting" (1905) vs. P. F. Strawson, "On Referring" (1950).',
    quickDiagnosticTest: 'Check the verdict on truth-value: *False* (Russell) vs. *Neither true nor false / presupposition failure* (Strawson) vs. *Arbitrary stipulated referent 0* (Frege).',
    argueToExposeIt:
      'Remember Russell’s second puzzle: if "The King of France is not bald" has *wide/secondary* scope ("It is not the case that [∃x(Kx ∧ Bald(x))]"), it becomes straightforwardly *true* under classical bivalence!',
  },
  {
    id: 'dist-wittgenstein-behaviorism',
    trapName: 'Reading Late Wittgenstein’s Private Language Argument as Crude Behaviorism',
    subfield: 'early-analytic',
    severity: 'Lethal',
    confusedPair: 'Wittgenstein’s grammatical critique of private ostensive rules vs. behaviorist denial of inner pain/sensation',
    whySmartLearnersFallForIt:
      'Attacking the "beetle in the box" (§293) and insisting inner sensations require outward public criteria sounds like reducing pain to wincing and groaning.',
    exactDistinction:
      'In Philosophical Investigations §§304–308, Wittgenstein confronts an interlocutor calling him a disguised behaviorist and explicitly replies: **"Not a something, but not a nothing either!"** Pain really hurts; what fails is the *Cartesian grammatical model* treating inner sensation-words as names pinned to private objects decoupled from natural expressive behavior and public criteria.',
    primarySourceDisproof: 'Ludwig Wittgenstein, Philosophical Investigations §§243–258, §293, §§304–308.',
    quickDiagnosticTest: 'Ask: Does the claim reduce pain to twitching limbs (behaviorism) or show first-person pain-avowals aren’t private descriptive inferences (Wittgenstein)?',
    argueToExposeIt:
      'Wittgenstein denies *both* Cartesian inner-object naming *and* behaviorist elimination ("only the behavior is real"): pain is genuine, yet pain-*grammar* lives inside shared human forms of life.',
  },
];
