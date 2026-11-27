import type { PhilosophySuite } from '../../types/philosophy';

const philosophicalSchoolsSuite: PhilosophySuite = {
  id: 'philosophical-schools',
  code: '09',
  title: 'Philosophical Schools',
  subtitle: 'Stoicism, Rationalism, Empiricism, Pragmatism & Existentialism',
  group: 'Traditions & Schools',
  guideWords: 'ATARAXIA — DIFFERANCE',
  summary:
    'A systematic comparative architecture of major Western philosophical schools and movements—from Hellenistic therapeutic schools (Stoicism, Epicureanism, Pyrrhonism) through Early Modern Rationalism and Empiricism, Kantian and Hegelian Idealism, Classical Pragmatism, Existentialism, and Post-Structuralism—tracing how each tradition redefines the criterion of truth, agency, and reality.',
  primarySources: [
    'Epictetus, Enchiridion & Discourses (trans. W.A. Oldfather / Robin Hard)',
    'Marcus Aurelius, Meditations',
    'Epicurus, Letter to Menoeceus & Principal Doctrines (Kyriai Doxai)',
    'Sextus Empiricus, Outlines of Pyrrhonism (Pyrrhoneioi Hypotyposeis)',
    'René Descartes, Meditations on First Philosophy (1641)',
    'Baruch Spinoza, Ethics (1677)',
    'Gottfried Wilhelm Leibniz, Monadology (1714)',
    'John Locke, An Essay Concerning Human Understanding (1689)',
    'George Berkeley, A Treatise Concerning the Principles of Human Knowledge (1710)',
    'David Hume, An Enquiry Concerning Human Understanding (1748) & Treatise (1739)',
    'Immanuel Kant, Critique of Pure Reason (1781/1787)',
    'G.W.F. Hegel, Phenomenology of Spirit (1807)',
    'Charles Sanders Peirce, "How to Make Our Ideas Clear" (1878)',
    'William James, Pragmatism (1907)',
    'John Dewey, Logic: The Theory of Inquiry (1938)',
    'Søren Kierkegaard, Fear and Trembling (1843) & Concluding Unscientific Postscript (1846)',
    'Jean-Paul Sartre, Being and Nothingness (1943)',
    'Simone de Beauvoir, The Ethics of Ambiguity (1947) & The Second Sex (1949)',
    'Michel Foucault, Discipline and Punish (1975) & The History of Sexuality, Vol. 1 (1976)',
    'Jacques Derrida, Of Grammatology (1967) & Margins of Philosophy (1972)',
  ],
  etymologyLexicon: [
    {
      term: 'Ataraxia',
      transliteration: 'ἀταραξία',
      tradition: 'Epicureanism & Pyrrhonian Skepticism',
      meaning:
        'Untroubledness or imperturbability of soul: in Epicureanism, the tranquil condition achieved by limiting desires and eliminating fear of the gods and death; in Pyrrhonism, the calm that follows epoche "like a shadow".',
      source: 'Epicurus, Letter to Menoeceus 128; Sextus Empiricus, Outlines of Pyrrhonism I.25–30',
    },
    {
      term: 'Prohairesis',
      transliteration: 'προαίρεσις',
      tradition: 'Stoicism (Epictetus)',
      meaning:
        'Moral purpose, volition, or faculty of rational choice—the sole domain strictly "up to us" (eph hemin) because no external force can compel assent without our own judgment.',
      source: 'Epictetus, Discourses I.1, I.17; Enchiridion 1',
    },
    {
      term: 'Epoche',
      transliteration: 'ἐποχή',
      tradition: 'Pyrrhonian Skepticism',
      meaning:
        'Suspension of judgment: a mental standstill in which one neither affirms nor denies non-evident claims because opposing arguments appear equipollent (isostheneia).',
      source: 'Sextus Empiricus, Outlines of Pyrrhonism I.10',
    },
    {
      term: 'Conatus',
      transliteration: 'conatus',
      tradition: 'Rationalism (Spinoza)',
      meaning:
        'Each finite mode’s intrinsic striving to persevere in its own being—identified with the actual essence of the thing itself rather than an external teleological aim.',
      source: 'Spinoza, Ethics Part III, Propositions 6–7',
    },
    {
      term: 'Aufhebung',
      transliteration: 'Aufhebung',
      tradition: 'German Idealism (Hegel)',
      meaning:
        'Sublation: the dialectical movement that simultaneously cancels/negates a one-sided concept, preserves its rational core, and elevates it into a richer, more concrete unity.',
      source: 'Hegel, Science of Logic, Doctrine of Being; Phenomenology of Spirit',
    },
    {
      term: 'Mauvaise Foi',
      transliteration: 'mauvaise foi',
      tradition: 'Existentialism (Sartre)',
      meaning:
        'Bad faith: self-deceptive flight from freedom in which consciousness treats its own transcendence as fixed thing-like facticity, or treats its concrete facticity as pure unbounded freedom.',
      source: 'Jean-Paul Sartre, Being and Nothingness, Part I, Ch. 2',
    },
    {
      term: 'Différance',
      transliteration: 'différance',
      tradition: 'Post-Structuralism (Derrida)',
      meaning:
        'A deliberate neographism combining spatial differing and temporal deferring: the play of differences by which linguistic signs acquire meaning without ever arriving at a self-identical, unmediated presence.',
      source: 'Jacques Derrida, "Différance" in Margins of Philosophy (1972)',
    },
  ],
  progressionLadder: [
    {
      tier: 'Basic',
      focus: 'Foundational School Taxonomy & Core Mottoes',
      competency:
        'Distinguish Hellenistic therapeutic schools, Rationalism vs. Empiricism, Idealism, Pragmatism, Existentialism, and Post-Structuralism by their primary epistemic or existential problem.',
      diagnosticCheck:
        'Can state accurately what Stoic apatheia, Epicurean ataraxia, Humean empiricism, Kantian synthesis, and Sartrean "existence precedes essence" mean without caricature.',
    },
    {
      tier: 'Intermediate',
      focus: 'Internal Mechanisms & Criterion Debates',
      competency:
        'Explain how each school operationalizes its central criterion: Stoic kataleptic impressions, Agrippan modes, Leibnizian PSR, Hume’s Fork, Peirce’s Pragmatic Maxim, and Beauvoir’s immanence/transcendence.',
      diagnosticCheck:
        'Can contrast Pyrrhonian equipollence with Academic negative dogmatism, or Locke’s primary/secondary qualities with Berkeley’s immaterialism.',
    },
    {
      tier: 'Advanced',
      focus: 'Dialectical Transitions & Cross-School Critiques',
      competency:
        'Trace how Kant mediates Rationalism and Empiricism, how Hegel internalizes contradiction against Kantian limits, and how Pragmatism and Post-Structuralism dismantle foundationalism.',
      diagnosticCheck:
        'Can reconstruct why Hume’s critique of causation motivates Kant’s synthetic a priori, or how Derrida’s iterability undermines logocentric presence.',
    },
    {
      tier: 'Expert',
      focus: 'Primary-Text Precision & Subtle Conceptual Traps',
      competency:
        'Resolve technical misreadings: Stoic preferred indifferents vs. Epicurean katastematic pleasure, Hegel’s rejection of fixed "thesis-antithesis-synthesis" formalism, Peirce’s realist vs. James’s nominalist pragmatism, and Foucault’s productive power/knowledge.',
      diagnosticCheck:
        'Can refute plausible textbook oversimplifications across 50-question diagnostics using exact textual anchors.',
    },
  ],
  coreConcepts: [
    {
      id: 'stoic-dichotomy-assent',
      name: 'Stoic Prohairesis, Assent & Preferred Indifferents',
      tier: 'Basic',
      definition:
        'The Stoic doctrine that virtue alone is good (agathon), vice alone is bad (kakon), and external things like health or wealth are indifferents (adiaphora)—some naturally preferred (proegmena) yet never constitutive of eudaimonia.',
      mechanism:
        'An impression (phantasia) strikes the mind involuntarily, but rational assent (synkatathesis) belongs to prohairesis; passions (pathe) arise from false value-assents treating indifferents as genuine goods or evils.',
      primarySource: 'Epictetus, Enchiridion 1 & 5; Diogenes Laertius VII.101–107',
      recallAnchor: 'Impression arrives; assent decides; only virtue is good.',
    },
    {
      id: 'pyrrhonian-equipollence',
      name: 'Pyrrhonian Isostheneia & Epoche',
      tier: 'Intermediate',
      definition:
        'The Pyrrhonian practice of setting appearances and arguments in opposition until equal persuasive weight (isostheneia) induces suspension of judgment (epoche), unexpectedly yielding tranquility (ataraxia).',
      mechanism:
        'Unlike Academic skeptics who dogmatically assert that knowledge is impossible, Pyrrhonists deploy the Five Modes of Agrippa as therapeutic purges that cancel dogmatic claims and leave the inquirer living non-dogmatically by appearances.',
      primarySource: 'Sextus Empiricus, Outlines of Pyrrhonism I.8–30, I.164–177',
      recallAnchor: 'Equal weight -> suspension -> tranquility follows like a shadow.',
    },
    {
      id: 'rationalism-vs-empiricism',
      name: 'Innate Ideas, Substance & Hume’s Fork',
      tier: 'Intermediate',
      definition:
        'Early Modern Rationalists (Descartes, Spinoza, Leibniz) ground substantive metaphysical knowledge in clear and distinct rational principles and substance ontology, whereas Empiricists (Locke, Berkeley, Hume) derive all conceptual content from sensory or reflective experience.',
      mechanism:
        'Hume’s Fork partitions all objects of human reason into "relations of ideas" (demonstratively certain, non-existential) and "matters of fact" (contingent, grounded in custom/habit rather than rational insight into causal necessity).',
      primarySource: 'Hume, An Enquiry Concerning Human Understanding, Section IV, Part I',
      recallAnchor: 'Relations of ideas vs. matters of fact; custom replaces necessary connection.',
    },
    {
      id: 'kantian-transcendental-idealism',
      name: 'Kantian Synthetic A Priori & Transcendental Idealism',
      tier: 'Advanced',
      definition:
        'Kant’s thesis that space, time, and the twelve pure concepts (categories) are a priori conditions supplied by the knowing subject, making universal scientific knowledge possible for appearances (phenomena) while denying speculative knowledge of things-in-themselves (noumena).',
      mechanism:
        'Instead of cognition conforming to objects passively, objects of possible experience must conform to our forms of intuition and categories of understanding, securing synthetic a priori judgments like causality.',
      primarySource: 'Kant, Critique of Pure Reason, B xvi–xviii, A19/B33, A51/B75',
      recallAnchor: 'Intuitions without concepts are blind; thoughts without content are empty.',
    },
    {
      id: 'hegelian-dialectic',
      name: 'Hegelian Immanent Critique & Sublation (Aufhebung)',
      tier: 'Advanced',
      definition:
        'Hegel’s method of testing any putative criterion of knowledge or social form from within its own standard until its internal contradictions compel transformation into a more comprehensive configuration of Geist.',
      mechanism:
        'Consciousness discovers a mismatch between what it takes truth to be (in-itself) and its actual object (for-consciousness); negating that inadequacy preserves its rational kernel (Aufhebung) across history and recognition.',
      primarySource: 'Hegel, Phenomenology of Spirit, Introduction & Ch. IV ("Lordship and Bondage")',
      recallAnchor: 'Internal contradiction drives self-correction without an external judge.',
    },
    {
      id: 'pragmatic-maxim',
      name: 'The Pragmatic Maxim & Inquiry',
      tier: 'Intermediate',
      definition:
        'The rule formulated by Peirce—and adapted by James and Dewey—that the meaning of a concept consists in the conceivable practical consequences or experimental bearings of its truth.',
      mechanism:
        'Belief is a habit of action; genuine doubt irritates habit and initiates inquiry (Peirce), yielding experimental, fallible, socially warranted assertions (Dewey) rather than passive mirroring of a ready-made world.',
      primarySource: 'Peirce, "How to Make Our Ideas Clear" (1878); Dewey, Logic: The Theory of Inquiry (1938)',
      recallAnchor: 'Meaning lies in conceivable practical bearings; inquiry settles genuine doubt.',
    },
    {
      id: 'existential-freedom-ambiguity',
      name: 'Existence Precedes Essence, Bad Faith & Ambiguity',
      tier: 'Basic',
      definition:
        'The existentialist claim that human beings have no pre-given essence determining their purpose; rather, through situated choices in the world, agents project value and confront moral ambiguity.',
      mechanism:
        'Because consciousness (being-for-itself) is a negating gap rather than a static object (being-in-itself), denying choice via social roles constitutes bad faith (Sartre), while Beauvoir shows freedom is always intersubjectively situated.',
      primarySource: 'Sartre, Being and Nothingness (1943); Beauvoir, The Ethics of Ambiguity (1947)',
      recallAnchor: 'No fixed human blueprint; situated freedom bears responsibility.',
    },
    {
      id: 'poststructuralist-power-differance',
      name: 'Power/Knowledge & Différance',
      tier: 'Expert',
      definition:
        'Post-structuralist critiques showing that meaning and subjectivity are not grounded in a sovereign Cartesian ego or self-present signified, but emerge from differential systems of signs (Derrida) and historically contingent power/knowledge regimes (Foucault).',
      mechanism:
        'Signifiers refer endlessly to other signifiers via trace and deferral (différance), while disciplinary institutions produce norms, truth-games, and subjects through constitutive rather than purely prohibitive power.',
      primarySource: 'Derrida, Of Grammatology (1967); Foucault, Discipline and Punish (1975)',
      recallAnchor: 'Meaning is differential deferral; power produces truth-regimes and subjects.',
    },
  ],
  conceptualChains: [
    {
      id: 'chain-hellenistic-therapy',
      title: 'From Dogmatic Distress to Hellenistic Ataraxia',
      arcSummary:
        'How Stoicism, Epicureanism, and Pyrrhonism diagnose human suffering as a cognitive error and engineer distinct therapies for tranquility.',
      steps: [
        {
          stepNumber: 1,
          label: 'Diagnose Value Error',
          thinkerOrText: 'Epicurus (Letter to Menoeceus) & Epictetus (Enchiridion 1)',
          claim: 'Human turbulence stems from false beliefs about gods, death, unlimited desires, or goods outside our control.',
          transitionWhy: 'If suffering is belief-dependent, philosophical therapy rather than wealth accumulation is the cure.',
        },
        {
          stepNumber: 2,
          label: 'Boundary Setting',
          thinkerOrText: 'Epictetus (prohairesis) vs. Epicurus (natural/necessary desires)',
          claim: 'Stoics isolate rational assent as the sole good; Epicureans pare desires down to aponia and ataraxia.',
          transitionWhy: 'Yet both schools still make positive metaphysical claims (Stoic providence vs. Epicurean atomism).',
        },
        {
          stepNumber: 3,
          label: 'Skeptical Counter-Move',
          thinkerOrText: 'Sextus Empiricus, Outlines of Pyrrhonism I.25–30',
          claim: 'Dogmatic insistence on knowing hidden natures itself generates anxiety; equipollence induces epoche.',
          transitionWhy: 'Suspending judgment unintentionally delivers the very ataraxia dogmatists chased through theory.',
        },
        {
          stepNumber: 4,
          label: 'Adoxastic Action',
          thinkerOrText: 'Sextus Empiricus, PH I.21–24',
          claim: 'Without belief in hidden essences, the Pyrrhonist still acts smoothly by following appearances, natural impulses, and customs.',
          transitionWhy: 'Completes the Hellenistic insight that practical life does not require metaphysical certainty.',
        },
      ],
    },
    {
      id: 'chain-modern-epistemic-arc',
      title: 'Rationalism → Empiricism → Kant → Hegel',
      arcSummary:
        'The classic modern dialectic of how foundationalist certainty unravels into Humean skepticism, is reconstructed transcendentally by Kant, and historicized by Hegel.',
      steps: [
        {
          stepNumber: 1,
          label: 'Rationalist Foundation',
          thinkerOrText: 'Descartes, Meditations II–III; Leibniz, Monadology §§31–32',
          claim: 'Clear and distinct innate principles (Cogito, PSR) secure necessary truths about substance and causation.',
          transitionWhy: 'Invites empiricist scrutiny into where non-tautological concepts of substance and cause originate.',
        },
        {
          stepNumber: 2,
          label: 'Empiricist Critique',
          thinkerOrText: 'Locke, Essay II; Berkeley, Principles; Hume, Enquiry IV–VII',
          claim: 'Tracing ideas to sensory impressions strips away material substratum (Berkeley) and rational insight into causal necessity (Hume).',
          transitionWhy: 'Hume’s skepticism awakens Kant from his "dogmatic slumber" by threatening natural science and morality.',
        },
        {
          stepNumber: 3,
          label: 'Transcendental Turn',
          thinkerOrText: 'Kant, Critique of Pure Reason (B xvi–xviii)',
          claim: 'Causality and space-time are necessary a priori structures of possible experience, valid for phenomena though silent on noumena.',
          transitionWhy: 'Leaves a sharp dualism between appearance and unknowable thing-in-itself, and treats categories as fixed.',
        },
        {
          stepNumber: 4,
          label: 'Dialectical Historicization',
          thinkerOrText: 'Hegel, Phenomenology of Spirit, Introduction',
          claim: 'The thing-in-itself is an empty abstraction; standards of knowledge evolve immanently through contradiction and social recognition.',
          transitionWhy: 'Moves philosophy from static transcendental faculties to historical Geist and intersubjectivity.',
        },
      ],
    },
    {
      id: 'chain-antifoundational-turn',
      title: 'Pragmatism, Existentialism & Post-Structuralism',
      arcSummary:
        'Three distinct twentieth-century rebellions against timeless, spectator-based metaphysics—replacing essences with inquiry, situated freedom, and differential power/sign systems.',
      steps: [
        {
          stepNumber: 1,
          label: 'Inquiry Over Mirrors',
          thinkerOrText: 'Peirce ("How to Make Our Ideas Clear") & Dewey (The Quest for Certainty)',
          claim: 'Concepts are tools for resolving problematic situations; truth is fallible convergence of inquiry rather than passive copying.',
          transitionWhy: 'Replaces detached contemplation with engaged practice, yet remains broadly optimistic about scientific method.',
        },
        {
          stepNumber: 2,
          label: 'Existence Before Essence',
          thinkerOrText: 'Kierkegaard, Sartre (Being and Nothingness), Beauvoir (Ethics of Ambiguity)',
          claim: 'No rational system or scientific method can settle an individual’s existential project; freedom precedes fixed human nature.',
          transitionWhy: 'Centers the sovereign, meaning-making subject—which structuralists and post-structuralists will soon decenter.',
        },
        {
          stepNumber: 3,
          label: 'Decentering the Subject',
          thinkerOrText: 'Foucault (Order of Things, Discipline and Punish) & Derrida (Of Grammatology)',
          claim: 'Even the "free existential subject" speaks within inherited sign-systems (différance) and disciplinary power/knowledge regimes.',
          transitionWhy: 'Critique shifts from authentic individual choice to genealogies of institutions and deconstruction of binary hierarchies.',
        },
      ],
    },
  ],
  argumentReconstructions: [
    {
      id: 'arg-stoic-katalepsis',
      title: 'Chrysippus & Epictetus on Moral Responsibility Under Determinism',
      proponent: 'Stoics (Chrysippus; Epictetus)',
      sourceWork: 'Cicero, De Fato 39–43; Epictetus, Enchiridion 1',
      premises: [
        '1. Every event, including external impressions (phantasiai), occurs within the causal nexus of fate (heimarmene).',
        '2. However, Chrysippus distinguishes external "auxiliary/proximate" causes (like pushing a cylinder) from the agent’s internal "principal/perfect" nature (like the cylinder’s own roundness).',
        '3. Rational assent (synkatathesis) to an impression depends on the agent’s internal rational disposition (prohairesis), not merely on the external stimulus.',
      ],
      conclusion:
        'Therefore, moral responsibility and virtue are compatible with Stoic causal determinism because assent remains genuinely ours.',
      classicObjection:
        'Carneades and later incompatibilists object that if the agent’s internal character itself was shaped by prior fated causes, "internal" causation does not secure true moral freedom.',
      counterReply:
        'Stoics reply that compatibilist agency requires non-coercion and rational responsiveness to reasons rather than uncaused indeterminism, which would make action random.',
    },
    {
      id: 'arg-hume-induction',
      title: 'Hume’s Problem of Induction',
      proponent: 'David Hume',
      sourceWork: 'An Enquiry Concerning Human Understanding, Section IV, Part II',
      premises: [
        '1. All inferential reasoning about unobserved matters of fact presupposes the Uniformity Principle: that the future will resemble the past.',
        '2. The Uniformity Principle is neither a relation of ideas (its denial implies no contradiction, so it is not demonstratively certain).',
        '3. Nor can it be non-circularly justified by probable/inductive reasoning from past experience, since using past regularities to prove future regularity begs the very question at issue.',
      ],
      conclusion:
        'Therefore, inductive inference is not founded on rational argument or demonstrative understanding, but on custom/habit.',
      classicObjection:
        'Kant objects that causal uniformity is not inferred empirically after experience; rather, the category of causality is a synthetic a priori condition required for any objective experience of time-order.',
      counterReply:
        'Humean naturalists reply that even Kant’s transcendental move explains why we must think causally without guaranteeing that mind-independent reality cannot abruptly alter its regularities.',
    },
    {
      id: 'arg-kierkegaard-teleological',
      title: 'Kierkegaard’s Teleological Suspension of the Ethical',
      proponent: 'Søren Kierkegaard (as Johannes de Silentio)',
      sourceWork: 'Fear and Trembling (1843), Problema I',
      premises: [
        '1. In Hegelian ethical life (Sittlichkeit), the universal social/moral norm is the highest telos of the individual, so the individual must express himself in the universal.',
        '2. Yet in the biblical case of Abraham and Isaac, Abraham stands in an absolute relation to the Absolute (God) that cannot be mediated or justified through universal ethical norms.',
        '3. If the ethical universal were absolute, Abraham would simply be a murderer rather than the father of faith.',
      ],
      conclusion:
        'Therefore, faith entails a "teleological suspension of the ethical" in which the single individual stands higher than the universal.',
      classicObjection:
        'Rationalists and Kantians (echoing Kant’s Conflict of the Faculties) object that since any putative divine command violating morality lacks an objective criterion, Abraham cannot know it is God rather than madness or temptation.',
      counterReply:
        'Johannes de Silentio accepts that faith offers no objective public guarantee—hence Abraham’s sleepless "fear and trembling" and distress—distinguishing the Knight of Faith from the tragic hero who retains universal justification.',
    },
    {
      id: 'arg-derrida-logocentrism',
      title: 'Derrida’s Critique of Logocentric Presence',
      proponent: 'Jacques Derrida',
      sourceWork: 'Of Grammatology (1967); "Signature Event Context" (1972)',
      premises: [
        '1. Western metaphysics systematically privileges speech (phone) over writing (gramma) as supposedly closer to pure, self-present thought/meaning.',
        '2. Yet any meaningful sign—spoken or written—must be iterable (repeatable across different contexts in the absence of the original speaker and original referent).',
        '3. Iterability entails that the sign’s identity depends on structural difference from other signs and openness to recontextualization, never on an isolated, self-identical mental presence.',
      ],
      conclusion:
        'Therefore, speech already shares the differential and non-present structure attributed to "arche-writing," undermining logocentrism.',
      classicObjection:
        'Analytic philosophers like John Searle object that Derrida conflates conventional repeatability of sentence-types with radical indeterminacy of speaker intention in concrete speech acts.',
      counterReply:
        'Derrida replies that iterability does not destroy contextual meaning; rather, it explains why intention can never completely saturate or freeze a context against misfire or citation.',
    },
  ],
  operationalAnalysis: {
    title: 'Comparative School Diagnosis Protocol',
    purpose:
      'A repeatable 4-step analytical procedure to classify any philosophical claim, diagnose its hidden epistemological commitments, and expose school-boundary conflations.',
    steps: [
      {
        phase: '1. Locate the Criterion of Truth or Value',
        operation:
          'Ask what court of appeal settles disputes in the passage: rational intuition (Rationalism), sensory impressions (Empiricism), transcendental conditions (Kant), practical consequences (Pragmatism), existential appropriation (Existentialism), or historical discourse (Foucault).',
        edgeCaseFailure:
          'Mistaking Peirce’s communal experimental convergence for James’s personal psychological utility.',
      },
      {
        phase: '2. Identify the Locus of Agency',
        operation:
          'Determine whether agency sits in autonomous rational assent (Stoic prohairesis), monadic appetite (Leibniz), radically free consciousness (Sartre), or constituted subject-positions (Foucault).',
        edgeCaseFailure:
          'Conflating Stoic compatibilism with Epicurean atomic swerve (clinamen) or Sartrean libertarian spontaneity.',
      },
      {
        phase: '3. Map the Metaphysical Commitment',
        operation:
          'Check whether the school posits underlying substances (Descartes/Spinoza), suspends belief in non-evident essences (Pyrrhonism), confines knowledge to appearances (Kant), or treats essences as socially/linguistically sedimented (Beauvoir/Derrida).',
        edgeCaseFailure:
          'Reading Derrida’s "il n’y a pas de hors-texte" as subjective idealism rather than the ubiquity of contextual mediation.',
      },
      {
        phase: '4. Stress-Test Against the Signature Objection',
        operation:
          'Apply the canonical counter-argument (Agrippan modes, Hume’s Fork, Hegel’s critique of the thing-in-itself, bad faith) to verify whether the school’s internal architecture absorbs or breaks under the pressure.',
        edgeCaseFailure:
          'Applying an external objection without noticing the school’s own distinction (e.g., attacking Stoics for neglecting health while ignoring preferred indifferents).',
      },
    ],
    workedCase: {
      scenario:
        'A student writes: "Both Pyrrhonian skeptics and Descartes use radical doubt to show that nothing can be known with certainty, proving that appearances are mere illusions."',
      diagnosis:
        'This diagnosis catches three school errors at once: (1) Descartes’ methodic doubt is temporary and foundationalist—aimed at discovering an indubitable certainty (the Cogito)—whereas Pyrrhonian epoche is an ongoing therapeutic suspension; (2) neither Pyrrhonians nor Academic skeptics claim "appearances are mere illusions"—Pyrrhonists explicitly follow phainomena (e.g., feeling cold or hungry) without dogmatizing about underlying essences; (3) claiming "nothing can be known with certainty" is Academic negative dogmatism (which Sextus Empiricus explicitly distinguishes from Pyrrhonism in PH I.1–4).',
    },
  },
  wisdomOutline: [
    'Stoicism separates moral good (virtue/prohairesis) from preferred indifferents (health, wealth); emotions are cognitive assent errors, not brute animal urges.',
    'Epicureanism is austere hedonism: katastematic pleasure (aponia + ataraxia) beats kinetic indulgence; Lucretius adds the clinamen to break atomic fatalism.',
    'Pyrrhonism is neither apathy nor negative dogmatism: Agrippan modes produce isostheneia, which triggers epoche and yields ataraxia while living by appearances.',
    'Early Modern Rationalism (Descartes, Spinoza, Leibniz) vs. Empiricism (Locke, Berkeley, Hume) turns on whether reason supplies substantive synthetic truths beyond sensory impressions.',
    'Kant’s Copernican turn secures synthetic a priori knowledge for phenomena at the price of noumenal unknowability; Hegel abolishes the unknowable beyond via immanent dialectical critique.',
    'Pragmatism shifts philosophy from spectator correspondence to habit, inquiry, and conceivable consequences—Peirce remaining scholastic-realist, James pluralistic, Dewey instrumentalist.',
    'Existentialism refuses pre-written human essence (Sartre’s bad faith, Beauvoir’s situated ambiguity), while Post-Structuralism shows how language (différance) and power/knowledge precede and form the subject.',
  ],
  connectionsAndPatterns: {
    recurringPatterns: [
      {
        name: 'Therapeutic Epoche vs. Foundationalist Doubt',
        mechanics:
          'Compare Pyrrhonian epoche (suspending belief to attain peace) with Cartesian doubt (weaponizing doubt to reach an unshakeable bedrock) and Husserlian phenomenological epoche (bracketing existence claims to inspect intentional structure).',
      },
      {
        name: 'Internalization of the Criterion',
        mechanics:
          'Whenever external metaphysics collapses (Hellenistic polis decline, Humean skepticism, post-war breakdown), schools relocate authority inward—to Stoic prohairesis, Kantian transcendental categories, or Kierkegaardian subjectivity—before social/linguistic turns externalize it again.',
      },
      {
        name: 'Critique of the Spectator Metaphor',
        mechanics:
          'Dewey’s anti-spectator instrumentalism, Heidegger/Sartre’s engaged existence, and Foucault’s situated power/knowledge all reject the view of mind as a disembodied mirror passively reflecting ready-made objects.',
      },
    ],
    crossConnections: [
      {
        targetSuiteId: 'western-philosophy',
        targetSuiteTitle: 'Western Philosophy',
        bridgeConcept: 'Transcendental Turn & Substance Ontology',
        structuralParallel:
          'Chronological Western history traces the metaphysical precursors (Plato, Aristotle, Aquinas) that Early Modern Rationalism, Empiricism, and German Idealism inherit and contest.',
      },
      {
        targetSuiteId: 'epistemology',
        targetSuiteTitle: 'Epistemology',
        bridgeConcept: 'Agrippan Trilemma & Foundationalism',
        structuralParallel:
          'The Pyrrhonian Five Modes of Agrippa directly generate the modern regress problem (infinite regress, circularity, arbitrary assumption) driving foundationalism, coherentism, and pragmatism.',
      },
      {
        targetSuiteId: 'phenomenology',
        targetSuiteTitle: 'Phenomenology',
        bridgeConcept: 'Epoché & Situated Being-in-the-World',
        structuralParallel:
          'Husserl adapts ancient epoche into transcendental method, while Sartre and Beauvoir fuse phenomenological intentionality with Kierkegaardian existential freedom.',
      },
      {
        targetSuiteId: 'social-philosophy',
        targetSuiteTitle: 'Social Philosophy',
        bridgeConcept: 'Recognition, Power/Knowledge & Gendered Immanence',
        structuralParallel:
          'Hegel’s master-slave recognition, Beauvoir’s "Other" in The Second Sex, and Foucault’s disciplinary power form the conceptual backbone of contemporary social ontology and critique.',
      },
    ],
  },
  keyDistractors: [
    {
      id: 'trap-stoic-emotionless',
      trapName: 'The Robotic Stoic Trap',
      confusedPair: 'Stoic apatheia vs. total emotional numbness / suppression',
      whySmartLearnersFallForIt:
        'Modern English "apathy" means indifference or lack of feeling, making it natural to assume Stoics advocate suppressing all emotion.',
      exactDistinction:
        'Apatheia is freedom specifically from irrational, destructive passions (pathe) rooted in false value judgments; Stoics explicitly endorse eupatheiai (good affective states like joy, caution, and rational wishing).',
    },
    {
      id: 'trap-epicurus-hedonism',
      trapName: 'The Cyrenaic Gluttony Trap',
      confusedPair: 'Epicurean katastematic pleasure vs. Aristippus/Cyrenaic sensory indulgence',
      whySmartLearnersFallForIt:
        'Colloquial "epicurean" connotes gourmet luxury, obscuring Epicurus’s own ascetic moderation.',
      exactDistinction:
        'Epicurus explicitly rejects boundless kinetic sensualism in Letter to Menoeceus (131–132), defining the highest pleasure negatively and stably as aponia (absence of bodily pain) and ataraxia (freedom from mental anxiety).',
    },
    {
      id: 'trap-pyrrhonism-academic',
      trapName: 'The Negative Dogmatism Trap',
      confusedPair: 'Pyrrhonian epoche vs. Academic Skepticism ("nothing can be known")',
      whySmartLearnersFallForIt:
        'Both traditions are labeled "ancient skepticism" and argue against Stoic katalepsis.',
      exactDistinction:
        'In Outlines of Pyrrhonism I.1–4, Sextus Empiricus classifies Academics (Clitomachus, Carneades) as negative dogmatists who assert things are inapprehensible, whereas Pyrrhonists keep investigating and suspend judgment even on whether knowledge is impossible.',
    },
    {
      id: 'trap-hegel-triad',
      trapName: 'The Textbook Triad Trap',
      confusedPair: 'Hegel’s immanent dialectic vs. mechanical "thesis-antithesis-synthesis"',
      whySmartLearnersFallForIt:
        'Almost every popular overview summarizes Hegel with the formula thesis-antithesis-synthesis.',
      exactDistinction:
        'That vocabulary belongs to Fichte and Heinrich Moritz Chalybäus; Hegel rarely uses it and explicitly criticizes rigid external triadic schematism, describing dialectic as self-moving immanent negation and Aufhebung.',
    },
    {
      id: 'trap-pragmatism-relativism',
      trapName: 'The Wishful-Thinking Pragmatism Trap',
      confusedPair: 'Pragmatic truth vs. "whatever feels good to believe is true"',
      whySmartLearnersFallForIt:
        'Critics like Bertrand Russell caricatured William James’s "cash-value" phrasing as equating truth with subjective comfort.',
      exactDistinction:
        'Peirce ties truth strictly to the long-run convergence of disciplined communal inquiry constrained by reality; even James insists true beliefs must square with sensory experience and existing verified truths.',
    },
    {
      id: 'trap-derrida-nihilism',
      trapName: 'The Linguistic Solipsism Trap',
      confusedPair: 'Derrida’s "il n’y a pas de hors-texte" vs. denying physical reality exists',
      whySmartLearnersFallForIt:
        'Mistranslated literally as "there is nothing outside the text," it sounds like extreme linguistic idealism.',
      exactDistinction:
        'Derrida’s phrase means "there is no outside-text"—no unmediated, self-present extra-textual anchor that fixes meaning independently of context, trace, and differential interpretation.',
    },
  ],
  questions: [
    // BASIC (Q1–Q12)
    {
      id: 'schools-q01',
      number: 1,
      tier: 'Basic',
      topic: 'Stoicism: Dichotomy of Control',
      sourceAnchor: 'Epictetus, Enchiridion 1',
      stem: 'In the opening chapter of Epictetus’s Enchiridion, which items belong strictly to what is "up to us" (eph’ hemin)?',
      options: [
        'Reputation, physical health, wealth, and civic office',
        'Astrological fate and the external outcomes of political action',
        'Bodily pleasure, longevity, and the loyalty of friends',
        'Opinion, impulse, desire, aversion, and our own mental acts of assent',
      ],
      correctIndex: 3,
      correctExplanation:
        'Epictetus opens Enchiridion 1 by dividing things into those up to us (prohairesis: opinion, impulse, desire, aversion—our own doings) and those not up to us (body, property, reputation, office).',
      distractorAnalysis: {
        0: {
          trapName: 'External Goods Trap',
          whyTempting: 'Aristotelian ethics treats health, wealth, and honor as external aids to eudaimonia.',
          refutation: 'Epictetus explicitly classifies body, property, and reputation as "not up to us" and subject to hindrance.',
        },
        2: {
          trapName: 'Social Eudaimonia Conflation',
          whyTempting: 'Friendship is celebrated in Hellenistic philosophy, especially Epicureanism.',
          refutation: 'While Stoics value community, another person’s loyalty and bodily health remain beyond our absolute control.',
        },
        1: {
          trapName: 'Fatalist Inversion',
          whyTempting: 'Stoics do affirm cosmic fate (heimarmene).',
          refutation: 'Cosmic fate governs external events, whereas Epictetus insists our own rational assent is free from external compulsion.',
        },
      },
    },
    {
      id: 'schools-q02',
      number: 2,
      tier: 'Basic',
      topic: 'Epicureanism: Ataraxia & Aponia',
      sourceAnchor: 'Epicurus, Letter to Menoeceus 128–132',
      stem: 'When Epicurus defines pleasure (hedone) as the highest good (telos), what does he specifically mean?',
      options: [
        'Absence of pain in the body (aponia) and absence of disturbance in the soul (ataraxia)',
        'Achieving public fame and political leadership in Athens',
        'Maximizing intense bodily sensations at every moment',
        'Eliminating all desires, including the desire for food and water',
      ],
      correctIndex: 0,
      correctExplanation:
        'In Letter to Menoeceus 128–131, Epicurus explicitly clarifies that his pleasure is not the "pleasures of the profligate," but bodily freedom from pain (aponia) and mental freedom from turmoil (ataraxia).',
      distractorAnalysis: {
        2: {
          trapName: 'Cyrenaic Gluttony Trap',
          whyTempting: 'Modern English uses "epicurean" for culinary and sensual luxury.',
          refutation: 'Epicurus explicitly distinguishes his sober katastematic goal from Cyrenaic kinetic indulgence.',
        },
        1: {
          trapName: 'Civic Ambition Trap',
          whyTempting: 'Many classical Greek schools tie the good life to polis leadership.',
          refutation: 'Epicurus famously advised "live unnoticed" (lathe biosas) and ranked fame as a vain, unnatural desire.',
        },
        3: {
          trapName: 'Total Asceticism Trap',
          whyTempting: 'Epicurus urges simplicity of diet and living.',
          refutation: 'Epicurus classifies basic food, water, and shelter as natural and necessary desires that ought to be satisfied.',
        },
      },
    },
    {
      id: 'schools-q03',
      number: 3,
      tier: 'Basic',
      topic: 'Pyrrhonism: Epoche',
      sourceAnchor: 'Sextus Empiricus, Outlines of Pyrrhonism I.10, I.25–29',
      stem: 'In Pyrrhonian skepticism as presented by Sextus Empiricus, what is the immediate cognitive state that leads to ataraxia?',
      options: [
        'Demonstrating with certainty that all sensory appearances are false',
        'Choosing whichever belief maximizes practical social utility',
        'Accepting Plato’s realm of Forms as the only true reality',
        'Epoche—suspension of judgment following the equipollence of opposing arguments',
      ],
      correctIndex: 3,
      correctExplanation:
        'Sextus Empiricus explains (PH I.25–29) that when opposing arguments achieve equipollence (isostheneia), the Pyrrhonist suspends judgment (epoche), and tranquility (ataraxia) follows unexpectedly like a shadow.',
      distractorAnalysis: {
        0: {
          trapName: 'Negative Dogmatism Trap',
          whyTempting: 'People assume skeptics deny the truth of appearances.',
          refutation: 'Pyrrhonists accept appearances (phainomena) passively and suspend judgment only on non-evident dogmatic claims.',
        },
        2: {
          trapName: 'Platonist Confusion',
          whyTempting: 'Plato also doubts the stability of sensory flux.',
          refutation: 'Pyrrhonism suspends judgment on transcendent metaphysical entities like Forms just as much as on material dogmas.',
        },
        1: {
          trapName: 'Pragmatist Anachronism',
          whyTempting: 'Later pragmatism handles unresolved theoretical disputes via practical utility.',
          refutation: 'Pyrrhonists follow appearances and customs adoxastically without claiming utility makes a belief true.',
        },
      },
    },
    {
      id: 'schools-q04',
      number: 4,
      tier: 'Basic',
      topic: 'Rationalism: Cartesian Method',
      sourceAnchor: 'Descartes, Meditations on First Philosophy I–II',
      stem: 'What role does radical doubt play in Descartes’s Meditations on First Philosophy?',
      options: [
        'It proves permanently that human beings can never attain knowledge',
        'It demonstrates that sensory perception is superior to pure intellect',
        'It serves as a methodological filter to clear away dubitable beliefs and locate an indubitable foundation',
        'It establishes that external objects exist only when perceived by finite minds',
      ],
      correctIndex: 2,
      correctExplanation:
        'Descartes employs hyperbolical doubt instrumentally in Meditation I to demolish shaky opinions and uncover an unshakeable Archimedean point—leading to the Cogito in Meditation II.',
      distractorAnalysis: {
        0: {
          trapName: 'Pyrrhonian Conflation',
          whyTempting: 'Descartes deploys classic skeptical tropes like dreams and deception.',
          refutation: 'Unlike skeptics, Descartes doubts in order to defeat skepticism and establish foundational scientia.',
        },
        1: {
          trapName: 'Empiricist Inversion',
          whyTempting: 'The wax argument involves observing sensory changes.',
          refutation: 'The wax argument in Meditation II concludes that the wax’s nature is grasped by the intellect alone, not the senses.',
        },
        3: {
          trapName: 'Berkeleyan Attribution',
          whyTempting: 'Meditation I doubts whether physical bodies exist.',
          refutation: 'Descartes later proves mind-independent extended matter exists (Meditation VI); "esse est percipi" is Berkeley’s thesis.',
        },
      },
    },
    {
      id: 'schools-q05',
      number: 5,
      tier: 'Basic',
      topic: 'Empiricism: Locke on Innate Ideas',
      sourceAnchor: 'Locke, An Essay Concerning Human Understanding I.ii & II.i',
      stem: 'In Book I and Book II of An Essay Concerning Human Understanding, how does John Locke characterize the human mind prior to experience?',
      options: [
        'Pre-loaded with innate speculative and moral axioms imprinted by God',
        'A white paper (tabula rasa) void of all characters, furnished by sensation and reflection',
        'A windowless monad containing all future perceptions internally',
        'Structured by twelve innate categories of the pure understanding',
      ],
      correctIndex: 1,
      correctExplanation:
        'Locke rejects innate speculative and practical principles in Book I and writes in Book II.i.2 that the mind begins as "white paper, void of all characters," receiving all its ideas from experience—specifically sensation and reflection.',
      distractorAnalysis: {
        0: {
          trapName: 'Rationalist Innatism',
          whyTempting: 'Descartes and Cambridge Platonists defended innate ideas.',
          refutation: 'Locke devotes the entirety of Book I to refuting innate speculative and moral principles.',
        },
        2: {
          trapName: 'Leibnizian Monadology',
          whyTempting: 'Leibniz wrote New Essays directly responding to Locke.',
          refutation: 'Windowless monads expressing the universe from within are Leibniz’s rationalist counter-model.',
        },
        3: {
          trapName: 'Kantian Anachronism',
          whyTempting: 'Kant’s categories organize sensory experience.',
          refutation: 'The twelve a priori categories belong to Kant’s Critique of Pure Reason (1781), nearly a century after Locke.',
        },
      },
    },
    {
      id: 'schools-q06',
      number: 6,
      tier: 'Basic',
      topic: 'Empiricism: Berkeley’s Immaterialism',
      sourceAnchor: 'Berkeley, Principles of Human Knowledge §§1–6',
      stem: 'What does George Berkeley’s dictum "esse est percipi" (to be is to be perceived) assert regarding sensible objects like apples or stones?',
      options: [
        'Sensible objects exist as unperceived material substrata behind qualities',
        'The existence of unthinking sensible things consists entirely in being perceived by minds',
        'Only human beings exist; tables and trees are hallucinations caused by madness',
        'Matter exists independently, though humans can never perceive its primary qualities',
      ],
      correctIndex: 1,
      correctExplanation:
        'Berkeley argues in Principles §§3–6 that sensible things are collections of ideas whose being is to be perceived (or, for minds/spirits, to perceive—esse est percipere).',
      distractorAnalysis: {
        0: {
          trapName: 'Lockean Substratum',
          whyTempting: 'Locke retained an unknown material "I know not what" supporting qualities.',
          refutation: 'Berkeley attacks Lockean material substratum as incoherent and redundant.',
        },
        2: {
          trapName: 'Illusionist Caricature',
          whyTempting: 'Dr. Johnson famously kicked a stone assuming Berkeley denied real objects.',
          refutation: 'Berkeley insists real sensible things exist and are ordered coherently by God—he denies only mindless "matter."',
        },
        3: {
          trapName: 'Kantian Noumenon Confusion',
          whyTempting: 'Kant posits unknowable things-in-themselves.',
          refutation: 'Berkeley denies mind-independent material substances altogether, rather than treating them as unknowable.',
        },
      },
    },
    {
      id: 'schools-q07',
      number: 7,
      tier: 'Basic',
      topic: 'Kantian Idealism: Phenomena vs. Noumena',
      sourceAnchor: 'Kant, Critique of Pure Reason A235/B294–A260/B315',
      stem: 'In Kant’s Critique of Pure Reason, what distinguishes "phenomena" from "noumena" (in the negative sense)?',
      options: [
        'Phenomena are objects as they appear structured by human sensibility and understanding; noumena denote things considered independently of our sensible intuition',
        'Phenomena are illusions created by sleep; noumena are empirical scientific facts',
        'Phenomena are eternal Platonic Forms; noumena are changing sensory particulars',
        'Phenomena are religious dogmas; noumena are mathematical theorems',
      ],
      correctIndex: 0,
      correctExplanation:
        'Kant defines phenomena as appearances insofar as they are thought as objects under the unity of the categories, whereas a noumenon (in the negative sense) is a boundary concept for a thing insofar as it is not an object of our sensible intuition.',
      distractorAnalysis: {
        1: {
          trapName: 'Illusion vs. Appearance Trap',
          whyTempting: 'Everyday usage equates "phenomenon" or "appearance" with mere illusion.',
          refutation: 'Kant explicitly distinguishes empirical appearance (which yields objective science) from illusion (Schein).',
        },
        2: {
          trapName: 'Platonic Inversion',
          whyTempting: 'Plato uses phainomena for sensory copies and noeta for intelligible Forms.',
          refutation: 'Kant denies we have intellectual intuition capable of positively knowing noumenal Forms.',
        },
        3: {
          trapName: 'Positivist Projection',
          whyTempting: 'Kant places God, freedom, and immortality outside empirical science.',
          refutation: 'Mathematics for Kant depends on pure sensible intuition (space and time) and applies to phenomena, not noumena.',
        },
      },
    },
    {
      id: 'schools-q08',
      number: 8,
      tier: 'Basic',
      topic: 'Pragmatism: Peirce’s Pragmatic Maxim',
      sourceAnchor: 'Peirce, "How to Make Our Ideas Clear" (1878)',
      stem: 'According to Charles Sanders Peirce’s Pragmatic Maxim, how do we attain the clearest grade of apprehension of a concept?',
      options: [
        'By considering what conceivable practical effects or bearings the object of our conception might have',
        'By tracing the concept back to an indubitable innate intuition',
        'By verifying whether believing the concept produces emotional comfort',
        'By showing that the concept can be deduced purely from formal logic without experience',
      ],
      correctIndex: 0,
      correctExplanation:
        'Peirce states in "How to Make Our Ideas Clear": "Consider what effects, that might conceivably have practical bearings, we conceive the object of our conception to have. Then, our conception of these effects is the whole of our conception of the object."',
      distractorAnalysis: {
        1: {
          trapName: 'Cartesian Clarity Trap',
          whyTempting: 'Peirce directly contrasts his third grade of clearness with Descartes’s "clear and distinct" standard.',
          refutation: 'Peirce argues Cartesian introspection mistakes subjective familiarity for genuine conceptual clarity.',
        },
        2: {
          trapName: 'Vulgar Jamesian Caricature',
          whyTempting: 'Pragmatism is often misread as "if it feels comforting, it’s clear and true."',
          refutation: 'Peirce’s maxim specifies conceivable experimental/practical bearings in habit and conduct, not emotional comfort.',
        },
        3: {
          trapName: 'Logicist Confusion',
          whyTempting: 'Peirce made major contributions to formal logic.',
          refutation: 'The Pragmatic Maxim concerns experiential and habitual consequences, not purely analytic tautologies.',
        },
      },
    },
    {
      id: 'schools-q09',
      number: 9,
      tier: 'Basic',
      topic: 'Existentialism: Existence Precedes Essence',
      sourceAnchor: 'Sartre, Existentialism Is a Humanism (1946)',
      stem: 'What does Jean-Paul Sartre mean by his famous formula "existence precedes essence" for human beings?',
      options: [
        'Human bodies exist biologically before they acquire souls at puberty',
        'Only abstract essences exist eternally, while individual humans are illusions',
        'Physical material essence determines human personality before birth',
        'Human beings first exist, encounter themselves in the world, and only afterward define who they are through their choices',
      ],
      correctIndex: 3,
      correctExplanation:
        'Contrasting a human being with an artifact like a paper-knife (whose concept precedes its manufacture), Sartre explains that humans first exist and subsequently define their own essence through free projects and actions.',
      distractorAnalysis: {
        0: {
          trapName: 'Substance Dualist Misreading',
          whyTempting: 'The word "essence" often evokes classical theological debates about the soul.',
          refutation: 'Sartre is an atheist philosopher using "essence" in the sense of a pre-given defining purpose or human nature.',
        },
        2: {
          trapName: 'Essentialist Inversion',
          whyTempting: 'This states the exact opposite—classical or biological determinism.',
          refutation: 'Sartre rejects any fixed human nature or divine blueprint determining human choices in advance.',
        },
        1: {
          trapName: 'Extreme Platonism',
          whyTempting: 'Plato prioritizes eternal Forms over particulars.',
          refutation: 'Sartre reverses traditional essentialism, prioritizing concrete lived existence over abstract essence.',
        },
      },
    },
    {
      id: 'schools-q10',
      number: 10,
      tier: 'Basic',
      topic: 'Existentialism: Beauvoir on Becoming Woman',
      sourceAnchor: 'Simone de Beauvoir, The Second Sex (1949), Vol. II Introduction',
      stem: 'In The Second Sex, what is Simone de Beauvoir’s central point in writing "One is not born, but rather becomes, a woman"?',
      options: [
        'Biological sex differences do not exist at birth',
        'Women lack existential freedom until they enter political office',
        'Femininity and woman’s status as "the Other" are produced through historical, social, and cultural conditioning rather than an eternal "feminine essence"',
        'Gender identity is chosen effortlessly without any bodily or social situation',
      ],
      correctIndex: 2,
      correctExplanation:
        'Beauvoir argues that no biological, psychological, or economic destiny fixes the figure that the human female takes in society; civilization as a whole produces the feminine construct positioned as the Other.',
      distractorAnalysis: {
        0: {
          trapName: 'Biological Erasure Trap',
          whyTempting: 'Modern debates sometimes collapse Beauvoir into denying embodiment.',
          refutation: 'Beauvoir devotes a full chapter ("The Data of Biology") to analyzing biological facts while denying they entail social subordination.',
        },
        1: {
          trapName: 'Agency Denial Trap',
          whyTempting: 'Beauvoir emphasizes heavy structural oppression.',
          refutation: 'As an existentialist, she insists women remain ontologically free consciousnesses even under severe constraints on concrete freedom.',
        },
        3: {
          trapName: 'Radical Voluntarism Trap',
          whyTempting: 'Sartre’s early rhetoric sounds hyper-voluntaristic.',
          refutation: 'Beauvoir stresses situatedness, socialization, and historical obstacles—never effortless choice.',
        },
      },
    },
    {
      id: 'schools-q11',
      number: 11,
      tier: 'Basic',
      topic: 'Post-Structuralism: Foucault’s Power/Knowledge',
      sourceAnchor: 'Foucault, Discipline and Punish (1975); History of Sexuality Vol. 1 (1976)',
      stem: 'How does Michel Foucault depart from classical sovereign or Marxist views of power?',
      options: [
        'He argues power is solely a top-down legal prohibition held by a monarch or ruling class',
        'He treats power as productive and capillary—generating forms of knowledge, norms, and subjectivities across everyday institutions',
        'He claims power has disappeared entirely in modern democratic societies',
        'He identifies power exclusively with physical military violence',
      ],
      correctIndex: 1,
      correctExplanation:
        'Foucault urges us to cease describing power purely negatively ("it represses, censors, conceals"): power produces reality, domains of objects, rituals of truth, and normalized individuals.',
      distractorAnalysis: {
        0: {
          trapName: 'Juridico-Discursive Trap',
          whyTempting: 'That is the standard political-science model of power.',
          refutation: 'Foucault explicitly critiques the "juridico-discursive" sovereignty model as blind to disciplinary and biopolitical power.',
        },
        2: {
          trapName: 'Whig Progressivism Trap',
          whyTempting: 'Modern societies replaced public torture with humane-sounding prisons and clinics.',
          refutation: 'Foucault shows disciplinary power simply shifted from spectacular punishment to pervasive surveillance and normalization.',
        },
        3: {
          trapName: 'Coercion-Only Trap',
          whyTempting: 'State power often relies on police and armies.',
          refutation: 'For Foucault, modern disciplinary power works primarily through examination, classification, and internalized norms (Panopticism).',
        },
      },
    },
    {
      id: 'schools-q12',
      number: 12,
      tier: 'Basic',
      topic: 'Hegelian Idealism: Master-Slave Dialectic',
      sourceAnchor: 'Hegel, Phenomenology of Spirit, Ch. IV.A',
      stem: 'In Hegel’s Lordship and Bondage (Master-Slave) dialectic, why does the Master’s dominance prove dialectically unstable?',
      options: [
        'Because the Slave refuses to perform any material labor',
        'Because God intervenes directly to overthrow the Master',
        'Because recognition from a coerced, degraded subordinate cannot satisfy the Master’s demand for recognition from an equal free consciousness',
        'Because the Master discovers that material wealth has zero economic value',
      ],
      correctIndex: 2,
      correctExplanation:
        'Self-consciousness requires mutual recognition from another free self-consciousness. By reducing the Slave to a dependent instrument, the Master receives recognition from someone he does not recognize as truly free, while the Slave develops formative mastery over nature through labor.',
      distractorAnalysis: {
        0: {
          trapName: 'Labor-Refusal Trap',
          whyTempting: 'Rebellion intuitively seems to mean stopping work.',
          refutation: 'In Hegel’s dialectic, it is precisely through disciplined labor on the material world that the Slave overcomes immediate fear and attains self-consciousness.',
        },
        1: {
          trapName: 'Theological Intervention Trap',
          whyTempting: 'Hegel discusses Spirit (Geist).',
          refutation: 'The dialectic unfolds immanently through the internal contradiction of asymmetrical recognition, not external divine intervention.',
        },
        3: {
          trapName: 'Economic Asceticism Trap',
          whyTempting: 'The Master becomes an idle consumer.',
          refutation: 'The failure is structural and epistemic—an existential impasse of recognition, not a discovery about market prices.',
        },
      },
    },

    // INTERMEDIATE (Q13–Q25)
    {
      id: 'schools-q13',
      number: 13,
      tier: 'Intermediate',
      topic: 'Stoicism: Preferred Indifferents vs. Goods',
      sourceAnchor: 'Cicero, De Finibus III.50–55; Diogenes Laertius VII.102–105',
      stem: 'How do orthodox Stoics explain why a sage rationally chooses health over sickness while denying that health is "good" (agathon)?',
      options: [
        'Health is a minor moral good, though smaller than virtue',
        'Choosing health is merely an irrational concession to bodily pleasure',
        'Health is secretly required to achieve apatheia',
        'Health is a "preferred indifferent" (proegmenon) with selective value (axia) accordant with nature, yet incapable of increasing eudaimonia',
      ],
      correctIndex: 3,
      correctExplanation:
        'Orthodox Stoics (following Zeno and Chrysippus) classify health, wealth, and life as preferred indifferents (proegmena): they possess selective value (axia) guiding appropriate action (kathekon), yet do not add to the perfection of virtuous happiness.',
      distractorAnalysis: {
        0: {
          trapName: 'Peripatetic Compromise Trap',
          whyTempting: 'Aristotle and Antiochus treated health as a genuine, albeit lesser, good.',
          refutation: 'Stoics insist strictly that only moral virtue is good; calling health a "good" collapses the Stoic boundary against Peripatetic ethics.',
        },
        2: {
          trapName: 'Instrumental Necessity Trap',
          whyTempting: 'Sickness makes life harder.',
          refutation: 'Stoics maintain that a virtuous person can flourish even under illness or poverty, because virtue needs no external supplement.',
        },
        1: {
          trapName: 'Cynic Rejection Trap',
          whyTempting: 'Stoicism grew out of Cynicism, and Aristo of Chios rejected preferred indifferents.',
          refutation: 'Mainstream Stoicism rejected Aristo’s indifference-only view, grounding rational selection in natural affinity (oikeiosis).',
        },
      },
    },
    {
      id: 'schools-q14',
      number: 14,
      tier: 'Intermediate',
      topic: 'Epicureanism: Taxonomy of Desires',
      sourceAnchor: 'Epicurus, Principal Doctrines 29–30 & Letter to Menoeceus 127',
      stem: 'In Epicurus’s threefold classification of desires, how does he categorize the desire for fine foods or sexual pleasure versus the desire for wealth or immortality?',
      options: [
        'Fine foods are unnatural; wealth is natural and necessary',
        'Both fine foods and wealth are strictly forbidden in the Garden',
        'Both fine foods and wealth are natural and necessary for friendship',
        'Fine foods are natural and unnecessary; wealth and immortality are unnatural (empty/vain)',
      ],
      correctIndex: 3,
      correctExplanation:
        'Epicurus (KD 29 & scholion) divides desires into: (1) natural and necessary (basic food, shelter, friendship, philosophy), (2) natural and unnecessary (varied/luxury foods, sex—permissible if easily had without pain), and (3) unnatural/empty (fame, political power, crowns, immortality).',
      distractorAnalysis: {
        0: {
          trapName: 'Taxonomy Reversal',
          whyTempting: 'Wealth buys food and shelter.',
          refutation: 'Wealth has no natural limit and rests on empty opinion, whereas varied food still traces to a natural bodily appetite.',
        },
        2: {
          trapName: 'Bourgeois Epicureanism Trap',
          whyTempting: 'Friendship was practically supported by shared Garden property.',
          refutation: 'Epicurus explicitly calls wealth "vain" when it goes beyond basic sufficiency (KD 15).',
        },
        1: {
          trapName: 'Prohibitionist Trap',
          whyTempting: 'Epicurus praised bread and water.',
          refutation: 'Epicurus advises enjoying occasional luxuries when available without becoming dependent on them (Letter to Menoeceus 130–131).',
        },
      },
    },
    {
      id: 'schools-q15',
      number: 15,
      tier: 'Intermediate',
      topic: 'Pyrrhonism: Five Modes of Agrippa',
      sourceAnchor: 'Sextus Empiricus, Outlines of Pyrrhonism I.164–177',
      stem: 'Why do the Modes of Disagreement, Relativity, Infinite Regress, Hypothesis, and Reciprocity (Circularity) form an inescapable skeptical net in Agrippa’s system?',
      options: [
        'They prove deductively that God deceives all human sense organs',
        'They show that sensory experience is completely consistent across all species',
        'Any attempted justification of a disputed claim must either stop at an unargued assumption (hypothesis), argue in a circle (reciprocity), or regress infinitely',
        'They force every philosopher to adopt Stoic kataleptic impressions',
      ],
      correctIndex: 2,
      correctExplanation:
        'Once disagreement and relativity show a claim needs justification, the three formal Agrippan modes (regress, hypothesis, circularity—later called the Münchhausen trilemma) leave the dogmatist with no non-arbitrary stopping point.',
      distractorAnalysis: {
        0: {
          trapName: 'Cartesian Evil-Demon Projection',
          whyTempting: 'Radical skepticism is commonly associated with Cartesian deception scenarios.',
          refutation: 'Agrippa’s modes are structural justificatory problems, not theological demon hypotheses.',
        },
        1: {
          trapName: 'Relativity Inversion',
          whyTempting: 'The mode of relativity mentions sensory variations.',
          refutation: 'Relativity highlights conflict across perceivers and contexts, not cross-species consistency.',
        },
        3: {
          trapName: 'Dogmatic Rescue Trap',
          whyTempting: 'Stoics claimed kataleptic impressions were self-warranting.',
          refutation: 'Pyrrhonists specifically deploy the mode of hypothesis against self-warranting Stoic impressions.',
        },
      },
    },
    {
      id: 'schools-q16',
      number: 16,
      tier: 'Intermediate',
      topic: 'Rationalism: Spinoza’s Substance Monism',
      sourceAnchor: 'Spinoza, Ethics Part I, Propositions 14–15 & 29',
      stem: 'In Spinoza’s Ethics, what is the relation between "Natura naturans" and "Natura naturata"?',
      options: [
        'Two aspects of the one infinite substance (God or Nature): active infinite attributes/essence vs. the system of finite and infinite modes following necessarily from them',
        'Two separate substances: an infinite Creator outside the world and a finite created universe',
        'Mind versus matter as causally interacting substances',
        'Virtuous human reason versus sinful bodily passions',
      ],
      correctIndex: 0,
      correctExplanation:
        'In Ethics IP29S, Spinoza defines Natura naturans ("nature naturing") as God insofar as he is considered as a free cause (substance and its infinite attributes) and Natura naturata ("nature natured") as everything that follows from the necessity of God’s nature (all modes).',
      distractorAnalysis: {
        1: {
          trapName: 'Theistic Dualism Trap',
          whyTempting: 'Classical theology separates transcendent Creator from creation.',
          refutation: 'Spinoza explicitly rejects a transcendent external Creator in favor of Deus sive Natura (immanent causation, IP18).',
        },
        2: {
          trapName: 'Cartesian Dualism Trap',
          whyTempting: 'Spinoza engages Descartes’s thought and extension.',
          refutation: 'For Spinoza, Thought and Extension are attributes of one substance, never two causally interacting substances.',
        },
        3: {
          trapName: 'Moralized Dichotomy Trap',
          whyTempting: 'Book IV contrasts active reason with passive bondage.',
          refutation: 'Natura naturans/naturata is a fundamental ontological distinction in Book I, not a moral conflict.',
        },
      },
    },
    {
      id: 'schools-q17',
      number: 17,
      tier: 'Intermediate',
      topic: 'Rationalism: Leibniz’s Monadology',
      sourceAnchor: 'Leibniz, Monadology §§7, 31–32, 51, 78',
      stem: 'Why does Leibniz claim in Monadology §7 that "monads have no windows through which anything could come in or go out," and how does he still account for apparent interaction?',
      options: [
        'Monads lack perception altogether and exist in chaotic isolation',
        'God constantly intervenes piecemeal at every physical collision (occasionalism)',
        'Monads communicate only via Newtonian gravitational ether',
        'Simple substances cannot undergo physical influx from outside; apparent interaction is explained by divinely instituted pre-established harmony',
      ],
      correctIndex: 3,
      correctExplanation:
        'Because monads are indivisible, non-spatial simple substances, accidents cannot detach and migrate between them; instead, God created each monad’s internal program in pre-established harmony with all others.',
      distractorAnalysis: {
        0: {
          trapName: 'Blind Atom Trap',
          whyTempting: 'Windowless sounds unconscious or blind.',
          refutation: 'Every monad is essentially perceptual (expressing the entire universe from its perspective) and appetitive.',
        },
        2: {
          trapName: 'Newtonian Physics Trap',
          whyTempting: 'Leibniz debated Newtonians via Samuel Clarke.',
          refutation: 'Leibniz treated Newtonian space and physical action-at-a-distance as phenomenal, not fundamental metaphysical interaction.',
        },
        1: {
          trapName: 'Malebranche Occasionalism Trap',
          whyTempting: 'Both occasionalism and pre-established harmony deny finite causal influx.',
          refutation: 'Leibniz explicitly criticized Malebranche’s occasionalism as requiring a "perpetual miracle," preferring harmony set once at creation.',
        },
      },
    },
    {
      id: 'schools-q18',
      number: 18,
      tier: 'Intermediate',
      topic: 'Empiricism: Locke on Primary vs. Secondary Qualities',
      sourceAnchor: 'Locke, Essay Concerning Human Understanding II.viii.9–15',
      stem: 'In Locke’s Essay, what is the crucial difference between primary qualities (such as bulk, figure, motion) and secondary qualities (such as color, taste, sound)?',
      options: [
        'Primary qualities are mental illusions; secondary qualities exist inside atoms',
        'Ideas of primary qualities resemble qualities genuinely in bodies, whereas secondary qualities are powers in bodies (via insensible primary-quality textures) to produce ideas in us that do not resemble anything in the bodies',
        'Primary qualities are known a priori by pure reason; secondary qualities are known by faith',
        'Secondary qualities remain constant even when a body is divided indefinitely, whereas primary qualities vanish',
      ],
      correctIndex: 1,
      correctExplanation:
        'Locke (II.viii.15) argues that ideas of primary qualities are patterns/resemblances of inseparable physical features in bodies, while secondary qualities are mere powers of primary-quality micro-structures to produce non-resembling sensations like redness or sweetness.',
      distractorAnalysis: {
        0: {
          trapName: 'Quality Reversal',
          whyTempting: 'People confuse subjective salience with physical reality.',
          refutation: 'This reverses Locke’s exact distinction in Essay II.viii.',
        },
        2: {
          trapName: 'Rationalist Assimilation',
          whyTempting: 'Descartes also held geometric extension is primary.',
          refutation: 'Locke insists our ideas of primary qualities like solidity and shape still enter the mind via sensation.',
        },
        3: {
          trapName: 'Inseparability Inversion',
          whyTempting: 'Locke uses the grain-of-wheat division test.',
          refutation: 'Locke uses the wheat-division test to show primary qualities (bulk, figure, mobility) remain inseparable at every division, unlike secondary qualities.',
        },
      },
    },
    {
      id: 'schools-q19',
      number: 19,
      tier: 'Intermediate',
      topic: 'Empiricism: Hume’s Fork',
      sourceAnchor: 'Hume, An Enquiry Concerning Human Understanding IV.i',
      stem: 'According to "Hume’s Fork," why can no causal claim about empirical events (e.g., "bread will nourish me tomorrow") be classified as a "relation of ideas"?',
      options: [
        'Because causal claims have no practical importance in daily life',
        'Because bread is a secondary quality that vanishes when unperceived',
        'Because relations of ideas apply only to moral sentiments, not physics',
        'Because the contrary of every matter of fact remains logically conceivable without contradiction',
      ],
      correctIndex: 3,
      correctExplanation:
        'Hume distinguishes relations of ideas (discoverable by mere operation of thought, whose denial implies contradiction, e.g., geometry/arithmetic) from matters of fact, whose contrary—such as bread poisoning rather than nourishing—is always intelligible and non-contradictory.',
      distractorAnalysis: {
        0: {
          trapName: 'Relevance Confusion',
          whyTempting: 'Hume doubts rational demonstration of causal necessity.',
          refutation: 'Hume stresses that custom and causal belief are indispensable for survival and action.',
        },
        2: {
          trapName: 'Moral Sentiment Trap',
          whyTempting: 'Hume grounds ethics in sentiment rather than reason alone.',
          refutation: 'Relations of ideas cover mathematics and demonstrative logic, not moral sentiments.',
        },
        1: {
          trapName: 'Berkeleyan Conflation',
          whyTempting: 'Both Berkeley and Hume are British Empiricists.',
          refutation: 'Hume’s criterion is logical conceivability of the contrary, not immaterialism.',
        },
      },
    },
    {
      id: 'schools-q20',
      number: 20,
      tier: 'Intermediate',
      topic: 'Kantian Idealism: Analytic vs. Synthetic A Priori',
      sourceAnchor: 'Kant, Critique of Pure Reason A6/B10–B20',
      stem: 'Why does Kant introduce the category of "synthetic a priori" judgments as the central problem of the Critique of Pure Reason?',
      options: [
        'To show that all mathematical truths are mere empirical generalizations from counting pebbles',
        'To explain how judgments like "Every alteration has a cause" or "7 + 5 = 12" can both amplify knowledge (synthetic) and hold universally and necessarily (a priori)',
        'To prove that analytic tautologies are impossible in formal logic',
        'To reduce all scientific laws to Humean psychological habits',
      ],
      correctIndex: 1,
      correctExplanation:
        'Kant argues that purely analytic judgments only unpack predicates already contained in a subject concept, whereas synthetic a priori judgments (mathematics, pure physics, and the legitimacy test of metaphysics) extend knowledge with strict universality and necessity.',
      distractorAnalysis: {
        0: {
          trapName: 'Millian Empiricism Trap',
          whyTempting: 'J.S. Mill later argued arithmetic is empirical generalization.',
          refutation: 'Kant explicitly rejects empirical contingency for mathematics, grounding arithmetic and geometry in pure intuition.',
        },
        2: {
          trapName: 'Analytic Denial Trap',
          whyTempting: 'Kant criticizes dogmatic metaphysics.',
          refutation: 'Kant fully accepts analytic a priori truths governed by the principle of non-contradiction.',
        },
        3: {
          trapName: 'Humean Surrender Trap',
          whyTempting: 'Kant’s critique responds to Hume.',
          refutation: 'Reducing necessity to habit is precisely the Humean conclusion Kant seeks to overcome.',
        },
      },
    },
    {
      id: 'schools-q21',
      number: 21,
      tier: 'Intermediate',
      topic: 'Pragmatism: James vs. Peirce',
      sourceAnchor: 'James, Pragmatism (1907), Lecture II & VI; Peirce, CP 5.414',
      stem: 'What philosophical divergence led C.S. Peirce to rename his own doctrine "pragmaticism" in 1905?',
      options: [
        'James rejected democracy in favor of Hegelian absolutism',
        'Peirce insisted truth is completely independent of all conceivable experimental inquiry',
        'Peirce wanted to distance his realist, logic-centered, community-convergence view from James’s nominalistic emphasis on individual psychological satisfaction and particular experiences',
        'James denied that religious hypotheses could ever be live options',
      ],
      correctIndex: 2,
      correctExplanation:
        'Peirce coined "pragmaticism" ("ugly enough to be safe from kidnappers") because popularizers—and James’s emphasis on particular cash-value and individual vital benefits—shifted pragmatism away from Peirce’s scholastic realism about general laws and long-run scientific convergence.',
      distractorAnalysis: {
        0: {
          trapName: 'Ideological Inversion',
          whyTempting: 'Josiah Royce was James’s Hegelian interlocutor at Harvard.',
          refutation: 'James famously defended pluralism against Hegelian monism/absolutism.',
        },
        1: {
          trapName: 'Correspondence Inversion',
          whyTempting: 'Peirce called himself a realist.',
          refutation: 'Peirce’s realism affirms real generals/laws yet defines truth internally via the ideal limit of communal inquiry.',
        },
        3: {
          trapName: 'Will-to-Believe Reversal',
          whyTempting: 'Peirce was more scientifically austere than James.',
          refutation: 'James explicitly defended religious belief as a live, forced, momentous option in The Will to Believe.',
        },
      },
    },
    {
      id: 'schools-q22',
      number: 22,
      tier: 'Intermediate',
      topic: 'Pragmatism: Dewey’s Instrumentalism',
      sourceAnchor: 'Dewey, Logic: The Theory of Inquiry (1938), Ch. I & VI',
      stem: 'Why does John Dewey replace the traditional term "truth" (understood as passive correspondence) with "warranted assertibility" in his Logic?',
      options: [
        'Because he believes all scientific statements are equally false myths',
        'Because only deductive syllogisms deserve the label "truth"',
        'Because inquiry begins in an indeterminate problematic situation and ends in a transformed, settled resolution whose claims are earned through experimental control rather than mirroring an inert reality',
        'Because social consensus alone makes any claim true regardless of empirical feedback',
      ],
      correctIndex: 2,
      correctExplanation:
        'For Dewey, inquiry is an active biological-cultural transaction transforming an unsettled situation into a unified one; "warranted assertibility" highlights that knowledge-claims remain fallible achievements tied to ongoing inquiry rather than timeless snapshots.',
      distractorAnalysis: {
        0: {
          trapName: 'Skeptical Nihilism Trap',
          whyTempting: 'Replacing "truth" sounds relativistic.',
          refutation: 'Dewey deeply respects scientific objectivity and empirical constraint, rejecting only the "spectator theory of knowledge."',
        },
        1: {
          trapName: 'Deductivist Trap',
          whyTempting: 'Formal logicians study deduction.',
          refutation: 'Dewey’s "logic" is a broad theory of empirical and practical inquiry, critical of narrow formalist isolation.',
        },
        3: {
          trapName: 'Pure Conventionalism Trap',
          whyTempting: 'Dewey emphasizes democratic community.',
          refutation: 'Dewey insists inquiry is constrained by existential environmental resistance, not arbitrary group consensus.',
        },
      },
    },
    {
      id: 'schools-q23',
      number: 23,
      tier: 'Intermediate',
      topic: 'Existentialism: Kierkegaard on Stages & Faith',
      sourceAnchor: 'Kierkegaard, Fear and Trembling (1843) & Either/Or (1843)',
      stem: 'In Fear and Trembling, how does Johannes de Silentio distinguish the "Knight of Faith" (Abraham) from a "tragic hero" (such as Agamemnon)?',
      options: [
        'The tragic hero acts out of selfish pleasure, whereas the Knight of Faith acts solely for civic duty',
        'The tragic hero remains within the ethical universal by sacrificing private affection for a higher public duty, whereas the Knight of Faith enters an unmediatable, individual relation to the Absolute',
        'The tragic hero believes in God, whereas the Knight of Faith is an atheist',
        'The tragic hero experiences anxiety, whereas the Knight of Faith feels serene rational certainty',
      ],
      correctIndex: 1,
      correctExplanation:
        'Agamemnon sacrificing Iphigenia for the Greek fleet can be understood and mourned within universal civic ethics, whereas Abraham’s readiness to sacrifice Isaac violates universal ethical duty without any higher communal norm to justify him.',
      distractorAnalysis: {
        0: {
          trapName: 'Ethical Inversion',
          whyTempting: 'Abraham’s test seems "higher" than Agamemnon’s.',
          refutation: 'It is Agamemnon who acts for civic/universal duty, while Abraham suspends the civic universal.',
        },
        2: {
          trapName: 'Secularization Trap',
          whyTempting: 'Existentialism includes atheists like Sartre.',
          refutation: 'Kierkegaard is a Christian existential thinker whose Knight of Faith trusts God absurdly ("by virtue of the absurd").',
        },
        3: {
          trapName: 'Serene Faith Trap',
          whyTempting: 'Popular piety equates faith with calm certainty.',
          refutation: 'The very title Fear and Trembling underscores the acute dread and lack of objective guarantees facing the Knight of Faith.',
        },
      },
    },
    {
      id: 'schools-q24',
      number: 24,
      tier: 'Intermediate',
      topic: 'Existentialism: Sartre’s Bad Faith',
      sourceAnchor: 'Sartre, Being and Nothingness, Part I, Ch. 2',
      stem: 'In Sartre’s famous example of the café waiter in Being and Nothingness, what makes the waiter’s exaggerated performance an instance of "bad faith" (mauvaise foi)?',
      options: [
        'He pretends to coincide completely with his social role as a thing-like being-in-itself, denying that he is a free consciousness choosing to play that role',
        'He secretly hates coffee and prefers tea',
        'He lies deliberately to customers about the price of drinks',
        'He refuses to follow his employer’s work schedule',
      ],
      correctIndex: 0,
      correctExplanation:
        'Sartre’s waiter plays at "being a waiter" the way an inkwell is an inkwell—attempting to flee the unsettling freedom of being-for-itself by collapsing his transcendence into fixed facticity.',
      distractorAnalysis: {
        1: {
          trapName: 'Trivial Preference Trap',
          whyTempting: 'None, except distraction.',
          refutation: 'Bad faith is an ontological stance toward one’s freedom, not culinary dishonesty.',
        },
        2: {
          trapName: 'Cynical Lying Trap',
          whyTempting: 'In ordinary English "bad faith" means deceiving another person.',
          refutation: 'Sartre carefully distinguishes cynical lying-to-others from bad faith, which is self-deception exploiting human ambiguity.',
        },
        3: {
          trapName: 'Rebellion Misreading',
          whyTempting: 'Rebelling against a role sounds "authentic."',
          refutation: 'The waiter is over-performing conformity, not rebelling.',
        },
      },
    },
    {
      id: 'schools-q25',
      number: 25,
      tier: 'Intermediate',
      topic: 'Post-Structuralism: Derrida’s Pharmakon',
      sourceAnchor: 'Derrida, "Plato’s Pharmacy" in Dissemination (1972)',
      stem: 'Why does Derrida focus on Plato’s Greek word "pharmakon" (meaning both "remedy" and "poison") in his deconstructive reading of the Phaedrus?',
      options: [
        'To demonstrate that Plato’s attempt to exclude writing as a harmful poison outside pure living memory relies on an undecidable term whose opposing meanings subvert his binary hierarchy',
        'To show that Plato was ignorant of ancient Greek medical vocabulary',
        'To argue that pharmaceutical drugs prevent philosophical dialogue',
        'To prove that Socrates actually wrote down all of Plato’s dialogues',
      ],
      correctIndex: 0,
      correctExplanation:
        'In "Plato’s Pharmacy," Derrida tracks how writing is condemned in the Phaedrus as a pharmakon—simultaneously external poison to living memory (mneme) and indispensable remedy/supplement (hypomnesis)—revealing that binary oppositions destabilize from within.',
      distractorAnalysis: {
        1: {
          trapName: 'Philological Pedantry Trap',
          whyTempting: 'Deconstruction closely inspects word choices.',
          refutation: 'Derrida reads Plato as exploiting—and being exceeded by—the irreducible ambivalence of pharmakon, not committing a grammar error.',
        },
        2: {
          trapName: 'Literal Medical Trap',
          whyTempting: 'Pharmakon is the root of "pharmacy."',
          refutation: 'Derrida is analyzing metaphysics of speech vs. writing, not medical pharmacology.',
        },
        3: {
          trapName: 'Historical Revisionism Trap',
          whyTempting: 'Plato puts arguments into Socrates’s mouth.',
          refutation: 'Derrida does not claim the historical Socrates wrote Plato’s texts; he deconstructs Plato’s own valorization of speech over writing.',
        },
      },
    },

    // ADVANCED (Q26–Q38)
    {
      id: 'schools-q26',
      number: 26,
      tier: 'Advanced',
      topic: 'Stoicism: Chrysippus’s Cylinder Analogy',
      sourceAnchor: 'Cicero, De Fato 41–43; Aulus Gellius, Noctes Atticae VII.2',
      stem: 'In Cicero’s De Fato, what distinction does Chrysippus use the rolling cylinder analogy to defend?',
      options: [
        'The distinction between uncaused quantum swerves and mechanical collisions',
        'The distinction between Platonic Forms and Aristotelian hylomorphism',
        'The distinction between external auxiliary/proximate causes (the push/impression) and internal principal/perfect causes (the cylinder’s shape / the mind’s character determining assent)',
        'The claim that external physical events have no causes whatsoever',
      ],
      correctIndex: 2,
      correctExplanation:
        'Chrysippus argues that just as a push initiates motion but a cylinder rolls because of its own roundness, an external impression is only an auxiliary cause; rational assent arises from our own internal nature (principal cause), preserving responsibility within fate.',
      distractorAnalysis: {
        0: {
          trapName: 'Epicurean Swerve Intrusion',
          whyTempting: 'Both Stoics and Epicureans debated Carneades/Cicero on fate.',
          refutation: 'The uncaused swerve (clinamen) is Lucretius’s Epicurean device, which Chrysippus fiercely rejected as violating causal order.',
        },
        1: {
          trapName: 'Classical Ontology Misplacement',
          whyTempting: 'Aristotle also distinguished four causes.',
          refutation: 'Chrysippus’s proximate vs. principal distinction is a compatibilist analysis of fate and assent, not Forms vs. matter.',
        },
        3: {
          trapName: 'Indeterminist Denial',
          whyTempting: 'Moral responsibility often triggers incompatibilism.',
          refutation: 'Chrysippus is a strict determinist who insists nothing happens without an antecedent cause.',
        },
      },
    },
    {
      id: 'schools-q27',
      number: 27,
      tier: 'Advanced',
      topic: 'Pyrrhonism: Living Without Beliefs',
      sourceAnchor: 'Sextus Empiricus, Outlines of Pyrrhonism I.21–24',
      stem: 'How does Sextus Empiricus answer the apraxia ("inaction") objection that someone who suspends judgment on all non-evident claims would be paralyzed and walk off a cliff?',
      options: [
        'By admitting Pyrrhonists secretly hold probable beliefs in private',
        'By relying on Stoic kataleptic impressions during emergencies',
        'By adopting a fourfold observance of everyday life: natural guidance, bodily compulsion of feelings, traditional laws/customs, and instruction in arts',
        'By claiming physical danger is an illusion that cannot harm the sage',
      ],
      correctIndex: 2,
      correctExplanation:
        'In PH I.23–24, Sextus replies that Pyrrhonists do not reject passive appearances (phainomena); they act non-dogmatically following nature’s perceptual guidance, bodily drives (hunger/thirst), inherited customs/laws, and practical crafts.',
      distractorAnalysis: {
        0: {
          trapName: 'Carneadean Probabilism Trap',
          whyTempting: 'Carneades (Academic skeptic) used the "plausible/persuasive" (pithanon) to guide action.',
          refutation: 'Sextus criticizes Carneades for still giving a form of assent to plausibility; Pyrrhonists follow appearances without assenting to truth-claims.',
        },
        1: {
          trapName: 'Stoic Capitulation Trap',
          whyTempting: 'Kataleptic impressions were designed to solve apraxia.',
          refutation: 'Accepting katalepsis as a criterion of truth would instantly turn the Pyrrhonist into a Stoic dogmatist.',
        },
        3: {
          trapName: 'Eleatic/Stoic Conflation',
          whyTempting: 'Some extreme ascetics downplayed bodily harm.',
          refutation: 'Sextus explicitly notes that skeptics feel cold, hunger, and pain like anyone else—they merely do not add the dogmatic judgment that pain is intrinsically evil by nature.',
        },
      },
    },
    {
      id: 'schools-q28',
      number: 28,
      tier: 'Advanced',
      topic: 'Rationalism: Spinoza’s Parallelism',
      sourceAnchor: 'Spinoza, Ethics Part II, Proposition 7 & Scholium',
      stem: 'When Spinoza writes in Ethics IIp7 that "The order and connection of ideas is the same as the order and connection of things," what mind-body position is he establishing?',
      options: [
        'Pineal-gland causal interactionism between two distinct substances',
        'Epiphenomenalism in which bodies cause mental states but minds cause nothing',
        'Eliminative materialism reducing all thoughts to brain chemistry',
        'Attribute parallelism: a thinking thing and an extended thing are one and the same mode expressed under two distinct attributes without cross-attribute causal interaction',
      ],
      correctIndex: 3,
      correctExplanation:
        'Because Thought and Extension are two attributes of the one substance, Spinoza denies causal interaction across attributes (IIIp2) while affirming strict structural identity/parallelism: the human mind and body are one and the same individual conceived under different attributes.',
      distractorAnalysis: {
        0: {
          trapName: 'Cartesian Interactionism Trap',
          whyTempting: 'Descartes proposed pineal interaction in Passions of the Soul.',
          refutation: 'Spinoza explicitly mocks Descartes’s pineal-gland hypothesis in the Preface to Ethics Part V.',
        },
        2: {
          trapName: 'Materialist Reduction Trap',
          whyTempting: 'Spinoza rejects an immaterial immortal soul.',
          refutation: 'Spinoza treats Thought as an irreducible, infinite attribute co-equal with Extension—not reducible to extended matter.',
        },
        1: {
          trapName: 'Epiphenomenalist Asymmetry',
          whyTempting: 'Both deny mind-to-body causation.',
          refutation: 'Epiphenomenalism allows body-to-mind causation; Spinoza denies both directions of cross-attribute causation equally.',
        },
      },
    },
    {
      id: 'schools-q29',
      number: 29,
      tier: 'Advanced',
      topic: 'Rationalism: Leibniz’s Identity of Indiscernibles',
      sourceAnchor: 'Leibniz, Monadology §9; Leibniz-Clarke Correspondence, 4th/5th Letters',
      stem: 'How does Leibniz use the Principle of Sufficient Reason (PSR) to derive the Identity of Indiscernibles (PII) against Newtonian absolute space?',
      options: [
        'If two distinct substances differed solo numero (having identical qualitative properties), God would have no sufficient reason to place A here and B there rather than swapping them',
        'He argues two identical drops of water would attract each other infinitely',
        'He asserts human eyes can always detect microscopic differences under magnification',
        'He claims space and time are substances containing infinitely many duplicate monads',
      ],
      correctIndex: 0,
      correctExplanation:
        'In the Leibniz-Clarke Correspondence, Leibniz argues that if absolute space existed or two perfectly indiscernible things existed, God would lack any rational ground (PSR) to orient the universe one way rather than its mirror/swapped counterpart.',
      distractorAnalysis: {
        1: {
          trapName: 'Physical Force Invention',
          whyTempting: 'Gravity appears in Newton debates.',
          refutation: 'The argument is metaphysical and theological (based on PSR), not an empirical gravitational calculation.',
        },
        2: {
          trapName: 'Empirical Verificationism Trap',
          whyTempting: 'Leibniz cites finding no two identical leaves in a garden.',
          refutation: 'The garden-leaf observation illustrates PII; its rigorous proof rests on PSR and complete individual concepts.',
        },
        3: {
          trapName: 'Newtonian Absolute Space Trap',
          whyTempting: 'Clarke defended absolute space.',
          refutation: 'Leibniz holds a relational theory of space and time—explicitly rejecting absolute space as a container.',
        },
      },
    },
    {
      id: 'schools-q30',
      number: 30,
      tier: 'Advanced',
      topic: 'Empiricism: Berkeley Against Abstract Ideas',
      sourceAnchor: 'Berkeley, Principles of Human Knowledge, Introduction §§6–16',
      stem: 'Why does Berkeley attack Locke’s doctrine of "abstract general ideas" (such as an abstract triangle that is neither equilateral, isosceles, nor scalene) in the Introduction to the Principles?',
      options: [
        'Because Berkeley diagnoses belief in abstract general ideas—such as "existence" abstracted from perception—as the root conceptual error sustaining belief in mind-independent matter',
        'Because Berkeley wants to ban geometry and mathematics from university curricula',
        'Because Berkeley thinks all words are proper names referring to single unchanging particulars',
        'Because Locke claimed abstract ideas come directly from God',
      ],
      correctIndex: 0,
      correctExplanation:
        'Berkeley argues we cannot frame an idea of a triangle with no particular angles, nor separate being from being perceived; general words work by letting one particular idea stand representatively for all particulars of a sort, stripping away the abstraction that propped up "matter."',
      distractorAnalysis: {
        1: {
          trapName: 'Anti-Math Misreading',
          whyTempting: 'Berkeley criticizes Newtonian fluxions in The Analyst.',
          refutation: 'Berkeley explains in Principles Intro §12–16 how universal geometric proofs work cleanly using particular representative diagrams.',
        },
        2: {
          trapName: 'Extreme Nominalist Caricature',
          whyTempting: 'Berkeley is often called a nominalist.',
          refutation: 'Berkeley explicitly explains how a particular idea becomes general by functioning as a sign/representative of a class.',
        },
        3: {
          trapName: 'Malebranche Confusion',
          whyTempting: 'Malebranche held we see all things in God.',
          refutation: 'Locke held abstract ideas are formed by the human mind’s power of abstraction, not infused by God.',
        },
      },
    },
    {
      id: 'schools-q31',
      number: 31,
      tier: 'Advanced',
      topic: 'Empiricism: Hume’s Bundle Theory of Self',
      sourceAnchor: 'Hume, Treatise of Human Nature I.4.6 ("Of Personal Identity")',
      stem: 'When Hume looks inward by introspection in the Treatise ("Of Personal Identity"), what does he report failing to find—and how does he subsequently characterize the self?',
      options: [
        'He finds a simple, indivisible spiritual substance enduring identically over time',
        'He never catches himself without a perception and observes nothing but a bundle or collection of different perceptions in perpetual flux',
        'He finds an innate transcendental unity of apperception uniting all experience',
        'He proves that physical brains are the true Cartesian res cogitans',
      ],
      correctIndex: 1,
      correctExplanation:
        'In Treatise I.4.6, Hume famously writes that whenever he enters intimately into what he calls "myself," he always stumbles on some particular perception (heat, cold, pain) and never finds a constant, simple "self"—leading to the bundle theory.',
      distractorAnalysis: {
        0: {
          trapName: 'Cartesian Soul Trap',
          whyTempting: 'That is precisely the theory Hume is refuting.',
          refutation: 'Hume argues no sensory or reflective impression corresponds to a simple, unchanging spiritual substance.',
        },
        2: {
          trapName: 'Kantian Response Anachronism',
          whyTempting: 'Kant’s Transcendental Unity of Apperception answers Hume.',
          refutation: 'The "I think" accompanying representations is Kant’s later transcendental condition, not Hume’s introspective report.',
        },
        3: {
          trapName: 'Reductive Physicalism Trap',
          whyTempting: 'Hume is a naturalist.',
          refutation: 'Hume reduces the experienced self to a bundle of perceptions linked by resemblance and causation, not to brain tissue.',
        },
      },
    },
    {
      id: 'schools-q32',
      number: 32,
      tier: 'Advanced',
      topic: 'Kantian Idealism: Concept-Intuition Synthesis',
      sourceAnchor: 'Kant, Critique of Pure Reason A51/B75, B131–132',
      stem: 'In Kant’s Transcendental Deduction, why is the "Transcendental Unity of Apperception" ("the I think must be able to accompany all my representations") required for objective cognition?',
      options: [
        'Because introspection reveals an immortal Cartesian soul substance',
        'Because moral duty requires every citizen to prioritize self-interest',
        'Because without the "I think," human eyes could not refract light physiologically',
        'Because diverse sensory manifold items can represent a unified object only if they are synthesized into one self-identical consciousness governed by rule-bound categories',
      ],
      correctIndex: 3,
      correctExplanation:
        'Kant argues in the B-Deduction that mere scattered sensory impressions yield no object-cognition unless an active synthetic unity brings the manifold under one consciousness according to the categories.',
      distractorAnalysis: {
        0: {
          trapName: 'Paralogism Trap',
          whyTempting: 'Both Descartes and Kant say "I think."',
          refutation: 'In the Paralogisms of Pure Reason, Kant explicitly warns against mistaking the formal logical unity of apperception for knowledge of a Cartesian soul-substance.',
        },
        2: {
          trapName: 'Empirical Physiology Trap',
          whyTempting: 'Kant discusses sensibility.',
          refutation: 'Transcendental conditions are logical/epistemic conditions for experience of objects, not optical physiology.',
        },
        1: {
          trapName: 'Egoistic Ethics Confusion',
          whyTempting: '"I think" sounds individualistic.',
          refutation: 'Apperception is an epistemic condition of unified cognition, wholly unrelated to moral egoism.',
        },
      },
    },
    {
      id: 'schools-q33',
      number: 33,
      tier: 'Advanced',
      topic: 'Hegelian Idealism: Critique of Kant’s Thing-in-Itself',
      sourceAnchor: 'Hegel, Phenomenology of Spirit, Introduction; Encyclopedia Logic §§41–44',
      stem: 'What is Hegel’s fundamental objection to Kant’s notion of an unknowable "thing-in-itself" (Ding an sich) lying beyond all human categories?',
      options: [
        'Drawing a limit between appearances and an allegedly unknowable beyond already presupposes conceptualizing that beyond—making the "in-itself" an empty product of abstraction rather than an independent barrier',
        'Kant underestimated how powerfully microscopes can reveal things-in-themselves',
        'Kant should have adopted Locke’s secondary qualities instead',
        'Things-in-themselves are known only through Cartesian innate clearness',
      ],
      correctIndex: 0,
      correctExplanation:
        'Hegel argues in the Introduction to the Phenomenology and the Encyclopedia Logic that treating cognition as a distorting medium separating us from an Absolute "in-itself" relies on an incoherent metaphor; once stripped of all determinations, the thing-in-itself is a featureless abstraction generated by thought itself.',
      distractorAnalysis: {
        1: {
          trapName: 'Empirical-Limit Confusion',
          whyTempting: 'We often speak of limits as mere technical obstacles.',
          refutation: 'Kant’s boundary is transcendental, not technological; Hegel attacks its conceptual coherence.',
        },
        2: {
          trapName: 'Pre-Kantian Regression',
          whyTempting: 'Locke also discussed an unknown substratum.',
          refutation: 'Hegel views Locke’s unknown substratum as even more naive than Kant’s critical philosophy.',
        },
        3: {
          trapName: 'Pre-Critical Dogmatism',
          whyTempting: 'Hegel defends metaphysical knowledge.',
          refutation: 'Hegel advances post-Kantian speculative dialectic, not a return to pre-critical Cartesian rationalism.',
        },
      },
    },
    {
      id: 'schools-q34',
      number: 34,
      tier: 'Advanced',
      topic: 'Pragmatism: Peirce’s Fixation of Belief',
      sourceAnchor: 'Peirce, "The Fixation of Belief" (1877)',
      stem: 'In "The Fixation of Belief," why does C.S. Peirce argue that the "method of science" surpasses tenacity, authority, and the a priori method?',
      options: [
        'Because science guarantees infallible certainty on the first experiment',
        'Because science relies exclusively on deductive intuition',
        'Because science ignores doubt and preserves comforting traditions',
        'Because only science submits beliefs to an external permanency ("real things") independent of private whim, institutional force, or mere intellectual fashion',
      ],
      correctIndex: 3,
      correctExplanation:
        'Peirce contrasts tenacity, authority, and the a priori method (which settle belief by subjective preference, social coercion, or what feels agreeable to reason) with the scientific method, whose hypothesis-testing answers to an independent external reality capable of surprising and correcting us.',
      distractorAnalysis: {
        0: {
          trapName: 'Infallibilist Trap',
          whyTempting: 'Science is praised as the supreme method.',
          refutation: 'Peirce is a thoroughgoing fallibilist: science succeeds precisely because it expects correction over the long run.',
        },
        2: {
          trapName: 'Tenacity Conflation',
          whyTempting: 'Comfort stabilizes belief.',
          refutation: 'Clinging to comforting beliefs despite counter-evidence describes Peirce’s "method of tenacity," not science.',
        },
        1: {
          trapName: 'Rationalist Misreading',
          whyTempting: 'Peirce includes deduction alongside abduction and induction.',
          refutation: 'Pure rational preference aligns with Peirce’s "a priori method," which he criticizes as mere intellectual taste.',
        },
      },
    },
    {
      id: 'schools-q35',
      number: 35,
      tier: 'Advanced',
      topic: 'Existentialism: Sartre on "The Look" (Le Regard)',
      sourceAnchor: 'Sartre, Being and Nothingness, Part III, Ch. 1 ("The Look")',
      stem: 'In Sartre’s famous keyhole episode in Being and Nothingness, what ontological transformation occurs the moment the eavesdropper hears footsteps and feels "the Look" of the Other?',
      options: [
        'He shifts from being a pure unreflective subject organizing his world to experiencing himself as an object ("being-for-others") defined from outside',
        'He discovers that the Other is a philosophical zombie without consciousness',
        'He achieves authentic mutual love and merges into one consciousness with the Other',
        'He realizes that moral norms are illusions created by language',
      ],
      correctIndex: 0,
      correctExplanation:
        'Before hearing footsteps, the voyeur is pure unreflective intentionality absorbed in the scene; through shame under the Other’s Look, he directly experiences himself as an object-in-the-world for another sovereign subject ("being-for-others").',
      distractorAnalysis: {
        1: {
          trapName: 'Solipsistic Skepticism Trap',
          whyTempting: 'Analytic philosophy discusses the problem of other minds.',
          refutation: 'Sartre uses shame under the Look specifically to show that the existence of the Other’s subjectivity is directly lived, not inferred probabilistically.',
        },
        2: {
          trapName: 'Harmony Trap',
          whyTempting: 'Intersubjectivity sounds warm or cooperative.',
          refutation: 'In Being and Nothingness, the Look reveals fundamental ontological conflict ("Hell is other people" in No Exit).',
        },
        3: {
          trapName: 'Linguistic Idealism Trap',
          whyTempting: 'Post-structuralists emphasize linguistic norms.',
          refutation: 'Sartre’s analysis is pre-linguistic and phenomenological—focused on shame and objectification.',
        },
      },
    },
    {
      id: 'schools-q36',
      number: 36,
      tier: 'Advanced',
      topic: 'Existentialism: Beauvoir’s Ethics of Ambiguity',
      sourceAnchor: 'Simone de Beauvoir, The Ethics of Ambiguity (1947), Parts I–II',
      stem: 'In The Ethics of Ambiguity, why does Simone de Beauvoir insist against purely individualistic readings of existentialism that "to will oneself free is also to will others free"?',
      options: [
        'Because human beings possess a fixed altruistic biological instinct',
        'Because the state must abolish all private choices in favor of collectivism',
        'Because an individual’s concrete projects and future possibilities have open meaning only within an intersubjective human world where others’ freedom can take them up',
        'Because Kant’s Categorical Imperative proves lying is always wrong',
      ],
      correctIndex: 2,
      correctExplanation:
        'Beauvoir argues that while ontological freedom is universal, concrete realization of my freedom depends on an open future sustained by other free agents; oppressing others reduces the human world into dead facticity, undermining the very horizon of my own transcendence.',
      distractorAnalysis: {
        0: {
          trapName: 'Naturalist Essentialism Trap',
          whyTempting: 'Empathy is often explained evolutionarily.',
          refutation: 'As an existentialist, Beauvoir rejects pre-given biological essences determining moral duties.',
        },
        1: {
          trapName: 'Authoritarian Collectivism Trap',
          whyTempting: 'Beauvoir engaged Marxist politics.',
          refutation: 'She explicitly critiques sacrificing living individuals to abstract collectivist or historical determinisms.',
        },
        3: {
          trapName: 'Kantian Formalism Trap',
          whyTempting: 'Universalizing freedom echoes Kant’s Formula of Humanity.',
          refutation: 'Beauvoir rejects abstract Kantian universalism in favor of concrete, historically situated, ambiguous ethical trade-offs.',
        },
      },
    },
    {
      id: 'schools-q37',
      number: 37,
      tier: 'Advanced',
      topic: 'Post-Structuralism: Foucault’s Archaeology vs. Genealogy',
      sourceAnchor: 'Foucault, The Order of Things (1966) vs. Discipline and Punish (1975)',
      stem: 'How does Foucault’s later "genealogical" work (Discipline and Punish, History of Sexuality) expand beyond his earlier "archaeological" method (The Order of Things)?',
      options: [
        'Archaeology excavated literal ancient pottery, whereas genealogy studies family trees',
        'Archaeology analyzes the unconscious epistemic rules (épistémès) structuring discourses in a period, whereas genealogy traces how non-discursive power struggles, bodily disciplines, and institutions produce truth-regimes over time',
        'Genealogy abandons historical archives to construct timeless metaphysical axioms',
        'Archaeology defends Cartesian subjectivity, whereas genealogy defends Sartrean humanism',
      ],
      correctIndex: 1,
      correctExplanation:
        'Archaeology mapped horizontal discursive rules and épistémès (Renaissance, Classical, Modern), whereas Nietzsche-inspired genealogy explains transformations between regimes by linking knowledge production directly to power relations, prisons, clinics, and bodily practices.',
      distractorAnalysis: {
        0: {
          trapName: 'Literal Wordplay Trap',
          whyTempting: 'Those are the literal dictionary meanings of the words.',
          refutation: 'Foucault uses "archaeology" and "genealogy" strictly as philosophical-historical methodologies.',
        },
        2: {
          trapName: 'Metaphysical Projection',
          whyTempting: 'Philosophers often seek timeless foundations.',
          refutation: 'Genealogy is thoroughly anti-essentialist and archive-driven, exposing the contingent origins of supposedly timeless truths.',
        },
        3: {
          trapName: 'Humanist Misreading',
          whyTempting: 'Foucault debated Sartre.',
          refutation: 'Foucault rejected both Cartesian foundationalism and Sartrean sovereign humanism across both phases.',
        },
      },
    },
    {
      id: 'schools-q38',
      number: 38,
      tier: 'Advanced',
      topic: 'Post-Structuralism: Derrida on Différance',
      sourceAnchor: 'Derrida, "Différance" in Margins of Philosophy (1972)',
      stem: 'Why does Derrida spell "différance" with an "a" instead of an "e" (a graphic difference inaudible in spoken French)?',
      options: [
        'To propose a spelling reform for modern French elementary schools',
        'To performatively show that a silent written mark can generate meaning without spoken presence, while fusing spatial "differing" and temporal "deferring"',
        'To prove that French is superior to ancient Greek for metaphysics',
        'To represent an unchangeable Platonic essence beneath all languages',
      ],
      correctIndex: 1,
      correctExplanation:
        'In French, différence and différance sound identical; the silent "a" visually disrupts the phonocentric assumption that writing merely records living speech, while invoking the participle différant (both differing spatially and deferring temporally).',
      distractorAnalysis: {
        0: {
          trapName: 'Orthographic Literalism',
          whyTempting: 'It literally alters a single letter.',
          refutation: 'It is a philosophical intervention into phonocentrism, not an educational spelling proposal.',
        },
        2: {
          trapName: 'Linguistic Chauvinism Trap',
          whyTempting: 'Derrida plays heavily on French morphology.',
          refutation: 'Derrida explicitly denies that différance is a master-word or unique metaphysical privilege of any single language.',
        },
        3: {
          trapName: 'Essentialist Reification Trap',
          whyTempting: 'Différance sounds like a quasi-transcendental principle.',
          refutation: 'Derrida explicitly states "différance is neither a word nor a concept" and certainly not an unchanging Platonic essence.',
        },
      },
    },

    // EXPERT (Q39–Q50)
    {
      id: 'schools-q39',
      number: 39,
      tier: 'Expert',
      topic: 'Stoicism: Kataleptic Impression Debate',
      sourceAnchor: 'Sextus Empiricus, Against the Mathematicians VII.247–252, 402–410; Cicero, Academica II.77',
      stem: 'In the Stoic-Academic dispute over the "kataleptic impression" (phantasia kataleptike), what third condition did later Stoics add—or emphasize against Carneades—to distinguish a true kataleptic impression from an indistinguishable false duplicate?',
      options: [
        'That the impression must be verified by an oracle at Delphi',
        'That it is "such as could not arise from what is not" (incorporating the absence of external perceptual impediments like madness or lookalike twins)',
        'That it must match Plato’s innate Forms recalled prior to birth',
        'That every impression occurring during daytime is automatically kataleptic',
      ],
      correctIndex: 1,
      correctExplanation:
        'Zeno’s classic definition required an impression (1) arising from what is, (2) stamped in exact accordance with what is, and (3) "of such a kind as could not arise from what is not"—leading later Stoics under Academic pressure (like identical twins/eggs) to qualify that it meets no impediment (enstema).',
      distractorAnalysis: {
        0: {
          trapName: 'Divination Confusion',
          whyTempting: 'Stoics defended divination in Cicero’s De Divinatione.',
          refutation: 'Katalepsis is an everyday cognitive epistemology criterion, not an oracular test.',
        },
        2: {
          trapName: 'Anamnesis Intrusion',
          whyTempting: 'Ancient epistemology includes Platonic recollection.',
          refutation: 'Stoics are empiricist-materialists who treat the soul at birth as a blank sheet receiving sensory impressions.',
        },
        3: {
          trapName: 'Crude Empiricism Trap',
          whyTempting: 'Dreams happen at night.',
          refutation: 'Stoics recognize daytime hallucinations (Orestes seeing Furies) and non-kataleptic sensory errors.',
        },
      },
    },
    {
      id: 'schools-q40',
      number: 40,
      tier: 'Expert',
      topic: 'Epicureanism: Lucretius’s Clinamen',
      sourceAnchor: 'Lucretius, De Rerum Natura II.216–293',
      stem: 'What dual explanatory work does the atomic "swerve" (clinamen) perform in Lucretius’s De Rerum Natura?',
      options: [
        'It explains how immaterial souls enter the cosmos from outside space, and why stars orbit Earth',
        'It proves that matter is infinitely divisible like Aristotelian continua',
        'It initiates atomic collisions in an infinite void where atoms otherwise fall uniformly downward, and breaks the rigid causal chain of fate to allow free volition (libera voluntas)',
        'It demonstrates that gods constantly steer atoms toward human prayers',
      ],
      correctIndex: 2,
      correctExplanation:
        'Lucretius gives two reasons for the minimal, uncaused swerve at an indeterminate time and place: cosmologically, without it atoms falling straight down like raindrops would never collide to form worlds; ethically/psychologically, it prevents an unbroken chain of causes from erasing libera voluntas.',
      distractorAnalysis: {
        0: {
          trapName: 'Aristotelian/Dualist Intrusion',
          whyTempting: 'Ancient cosmologies often invoke immaterial souls and celestial spheres.',
          refutation: 'Epicureanism is strictly materialist: the soul (anima/animus) is composed of fine material atoms.',
        },
        1: {
          trapName: 'Anti-Atomist Inversion',
          whyTempting: 'Infinite divisibility was debated against Zeno and Aristotle.',
          refutation: 'Epicurean atoms (atoma) are strictly indivisible minima.',
        },
        3: {
          trapName: 'Stoic Providence Trap',
          whyTempting: 'Teleological physics invokes divine steering.',
          refutation: 'Epicurean gods live blissfully in the intermundia and never intervene in cosmic mechanics or human affairs.',
        },
      },
    },
    {
      id: 'schools-q41',
      number: 41,
      tier: 'Expert',
      topic: 'Pyrrhonism: Is Epoche Self-Refuting?',
      sourceAnchor: 'Sextus Empiricus, Outlines of Pyrrhonism I.14–15, II.188',
      stem: 'How does Sextus Empiricus respond when dogmatists charge that skeptical formulas like "Nothing is more this than that" (ou mallon) or "I suspend judgment" are themselves dogmatic assertions?',
      options: [
        'He compares skeptical utterances to a purgative drug (cathartic) that expels itself along with the dogmatic humors, canceling itself along with everything else',
        'He concedes that at least one skeptical principle must be an infallible axiom',
        'He restricts skeptical formulas strictly to ethics while accepting physics dogmatically',
        'He claims Pyrrhonian utterances are meaningless nonsense devoid of grammar',
      ],
      correctIndex: 0,
      correctExplanation:
        'In PH I.14–15 and I.206 (and Against the Logicians II.480), Sextus likens skeptical phrases to purgatives (or fire consuming fuel, or kicking away a ladder): they report how things currently appear to the skeptic and cancel themselves along with the dogmatic assertions they target.',
      distractorAnalysis: {
        1: {
          trapName: 'Foundationalist Concession Trap',
          whyTempting: 'Self-referential paradoxes often force philosophers to exempt a meta-principle.',
          refutation: 'Sextus explicitly refuses to exempt skeptical utterances from self-inclusion.',
        },
        2: {
          trapName: 'Domain Restriction Trap',
          whyTempting: 'Some thinkers are skeptics only about ethics or metaphysics.',
          refutation: 'Pyrrhonian epoche ranges across logic, physics, and ethics equally (PH Books II–III).',
        },
        3: {
          trapName: 'Logical Positivist Anachronism',
          whyTempting: 'Early Wittgenstein calls philosophical propositions unsinnig.',
          refutation: 'Sextus treats skeptical utterances as intelligible reports of a current pathos/appearance (biographical avowal), not ungrammatical nonsense.',
        },
      },
    },
    {
      id: 'schools-q42',
      number: 42,
      tier: 'Expert',
      topic: 'Rationalism: Descartes’s Cartesian Circle',
      sourceAnchor: 'Descartes, Meditations III–IV & Objections and Replies (Arnauld, Obj. IV)',
      stem: 'What is the precise circularity charged against Descartes by Antoine Arnauld (the "Cartesian Circle"), and how do standard sympathetic reconstructions attempt to resolve it?',
      options: [
        'Descartes assumes the pineal gland exists to prove the Cogito; defenders reply the Cogito occurs before Meditation VI',
        'Descartes appears to need divine veracity to guarantee clear and distinct perceptions, yet uses clear and distinct perceptions to prove God’s existence; defenders distinguish present indubitable intuition (which needs no guarantee while attended to) from memory/systematic scientia requiring God',
        'Descartes defines God as extended matter in Meditation III while denying extension in Meditation V',
        'Descartes deduces the existence of the evil demon from the ontological argument',
      ],
      correctIndex: 1,
      correctExplanation:
        'Arnauld points out in the Fourth Objections that Descartes seems to validate clear and distinct perception via God after proving God via clear and distinct perception. Descartes’s Replies (II & IV) distinguish momentary attention to a self-evident truth (immune while directly perceived) from lasting, memory-dependent scientific knowledge (scientia) secured by God’s non-deceiving nature.',
      distractorAnalysis: {
        0: {
          trapName: 'Meditation Sequence Error',
          whyTempting: 'Descartes does discuss the pineal gland later.',
          refutation: 'The Cogito is established in Meditation II long before any bodily anatomy is proved.',
        },
        2: {
          trapName: 'Spinozist Intrusion',
          whyTempting: 'Spinoza identifies God with extended substance.',
          refutation: 'Descartes rigorously denies that God is extended/corporeal.',
        },
        3: {
          trapName: 'Ontological Confusion',
          whyTempting: 'Meditation V features the ontological argument.',
          refutation: 'The ontological argument proves a supremely perfect God, never the evil demon.',
        },
      },
    },
    {
      id: 'schools-q43',
      number: 43,
      tier: 'Expert',
      topic: 'Empiricism: Locke on Real vs. Nominal Essence',
      sourceAnchor: 'Locke, Essay Concerning Human Understanding III.iii.15–18 & III.vi',
      stem: 'In Book III of Locke’s Essay, why do we classify species like gold or horses according to "nominal essences" rather than "real essences"?',
      options: [
        'Because the real essence (the insensible internal atomic/corpuscular constitution) is unknown to us, so our sortal boundaries are fixed by the abstract complex idea we attach to the general name',
        'Because physical objects possess no underlying micro-physical constitution whatsoever',
        'Because Aristotle’s substantial forms are directly visible to human sensation',
        'Because nominal essences are innate Platonic concepts implanted by God',
      ],
      correctIndex: 0,
      correctExplanation:
        'Locke (III.iii.15, III.vi.2–9) defines real essence as the unknown internal corpuscular constitution from which observable properties flow, and nominal essence as the abstract complex idea of observable qualities (e.g., yellow, malleable, fusible) that our language uses to sort substances into kinds.',
      distractorAnalysis: {
        1: {
          trapName: 'Anti-Corpuscularian Misreading',
          whyTempting: 'Locke rejects scholastic substantial forms.',
          refutation: 'Locke strongly endorses Boyle-style corpuscular micro-structure as the real essence—he only denies we have epistemic access to it.',
        },
        2: {
          trapName: 'Scholastic Reversal',
          whyTempting: 'Locke uses the traditional term "essence."',
          refutation: 'Locke systematically dismantles Aristotelian-Scholastic substantial forms throughout Book III.',
        },
        3: {
          trapName: 'Innatist Inversion',
          whyTempting: 'Nominal essences belong to the mind.',
          refutation: 'Nominal essences are conventional workmanship of the human understanding constructed from experience, never innate.',
        },
      },
    },
    {
      id: 'schools-q44',
      number: 44,
      tier: 'Expert',
      topic: 'Kantian Idealism: Refutation of Idealism',
      sourceAnchor: 'Kant, Critique of Pure Reason B274–279 ("Refutation of Idealism")',
      stem: 'In the B-edition "Refutation of Idealism," how does Kant argue against Descartes’s "problematic idealism" (doubt concerning the existence of external spatial objects)?',
      options: [
        'By arguing that even inner awareness of one’s own existence as determined in time presupposes something permanent in perception—which can only be an actual outer spatial object, not a mere inner representation',
        'By appealing to God’s benevolence to guarantee sensory reliability',
        'By adopting Berkeley’s thesis that external objects are bundles of divine ideas',
        'By claiming inner time-consciousness is impossible without biological brains',
      ],
      correctIndex: 0,
      correctExplanation:
        'Kant reverses Descartes’s priority of inner over outer: determining my own empirical mental states in time requires a permanent backdrop; since everything in inner sense constantly flows, permanence requires actual spatial things outside me (phenomenal outer objects).',
      distractorAnalysis: {
        1: {
          trapName: 'Cartesian Borrowing Trap',
          whyTempting: 'Descartes proves external bodies via divine benevolence in Meditation VI.',
          refutation: 'Kant prohibits dogmatic metaphysical proofs of God in theoretical reason and refutes Descartes on transcendental epistemic grounds.',
        },
        2: {
          trapName: 'Dogmatic Idealism Confusion',
          whyTempting: 'Kant is an "idealist" (transcendental idealist).',
          refutation: 'Kant explicitly targets Berkeley’s "dogmatic idealism" alongside Descartes’s "problematic idealism" in B274.',
        },
        3: {
          trapName: 'Empirical Neurophilosophy Anachronism',
          whyTempting: 'Brain permanence is empirical.',
          refutation: 'Kant’s argument is a priori transcendental, concerning conditions of temporal determination rather than neuroscience.',
        },
      },
    },
    {
      id: 'schools-q45',
      number: 45,
      tier: 'Expert',
      topic: 'Hegelian Idealism: Misreading of Dialectic',
      sourceAnchor: 'Hegel, Phenomenology of Spirit, Preface (§§48–50) & Introduction',
      stem: 'Why do contemporary Hegel scholars caution against summarizing Hegel’s dialectical method as an external formula of "thesis–antithesis–synthesis"?',
      options: [
        'Because Hegel denied that contradictions ever play any role in logic or history',
        'Because Hegel believed synthesis permanently erases all prior stages without preserving anything',
        'Because Hegel only used binary pairs and never analyzed triadic structures',
        'Because that terminology comes from Fichte and later popularizers (Chalybäus), whereas Hegel rejects external triadic schematism in favor of immanent self-negation and Aufhebung',
      ],
      correctIndex: 3,
      correctExplanation:
        'Hegel never employs "thesis-antithesis-synthesis" as his methodological slogan and explicitly mocks rigid external triplicity in the Preface to the Phenomenology (§50); his dialectic develops from within a concept’s own inadequacy through determinate negation and Aufhebung.',
      distractorAnalysis: {
        0: {
          trapName: 'Anti-Contradiction Misreading',
          whyTempting: 'Formal logicians reject contradiction.',
          refutation: 'Contradiction is central to Hegel’s Science of Logic and Phenomenology—just not via mechanical thesis/antithesis labels.',
        },
        2: {
          trapName: 'Anti-Triadic Overcorrection',
          whyTempting: 'Hegel does criticize mechanical triads.',
          refutation: 'Hegel’s mature Logic famously unfolds in triads (Being-Nothing-Becoming; Universal-Particular-Individual), though driven immanently rather than by an external template.',
        },
        1: {
          trapName: 'Pure Negation Trap',
          whyTempting: 'Negation sounds like total erasure.',
          refutation: 'Aufhebung explicitly preserves the rational truth of earlier stages while negating their one-sidedness.',
        },
      },
    },
    {
      id: 'schools-q46',
      number: 46,
      tier: 'Expert',
      topic: 'Pragmatism: Peirce on Abduction & Truth',
      sourceAnchor: 'Peirce, "How to Make Our Ideas Clear" (1878) & Harvard Lectures (1903)',
      stem: 'In Peirce’s mature theory of inquiry, what distinctive logical role does "abduction" (retroduction) play relative to deduction and induction?',
      options: [
        'Abduction deductively proves necessary mathematical theorems',
        'Abduction guarantees immediate certainty prior to all empirical testing',
        'Abduction is the sole inference mode that introduces a new explanatory hypothesis when confronting a surprising phenomenon; deduction traces its testable consequences and induction tests them against experience',
        'Abduction is a logical fallacy that Peirce warns scientists to eliminate',
      ],
      correctIndex: 2,
      correctExplanation:
        'Peirce maps scientific inquiry across three distinct inferences: abduction generates a plausible explanatory hypothesis from a surprising fact ("The surprising fact C is observed; if A were true, C would be a matter of course..."), deduction derives predictive consequences from A, and induction evaluates how well predictions hold.',
      distractorAnalysis: {
        0: {
          trapName: 'Syllogistic Conflation',
          whyTempting: 'All three are inference forms.',
          refutation: 'Necessity belongs to deduction; abduction is ampliative and conjectural.',
        },
        1: {
          trapName: 'Intuitionist Trap',
          whyTempting: 'Abduction involves creative insight.',
          refutation: 'Abductive hypotheses remain provisional guesses requiring deductive unpacking and inductive testing.',
        },
        3: {
          trapName: 'Affirming-the-Consequent Trap',
          whyTempting: 'Abduction resembles affirming the consequent if misread as deductive.',
          refutation: 'Peirce treats abduction as a legitimate, indispensable non-deductive logic of discovery rather than a fallacy.',
        },
      },
    },
    {
      id: 'schools-q47',
      number: 47,
      tier: 'Expert',
      topic: 'Existentialism: Kierkegaard’s "Truth is Subjectivity"',
      sourceAnchor: 'Kierkegaard, Concluding Unscientific Postscript (Johannes Climacus)',
      stem: 'When Johannes Climacus declares in Concluding Unscientific Postscript that "truth is subjectivity," what position is he defending—and what is he NOT claiming?',
      options: [
        'He claims objective historical and mathematical facts are mere private hallucinations',
        'He rejects Christianity as an objective illusion',
        'He argues that whatever a crowd votes for becomes subjective truth',
        'He defends existential appropriation—how an existing individual passionately lives and relates to an ethical-religious truth in uncertainty—without denying objective truth in mathematics or empirical inquiry',
      ],
      correctIndex: 3,
      correctExplanation:
        'Climacus contrasts objective reflection (what is said—appropriate to math/history, which remains approximate or indifferent to existence) with subjective truth: an objective uncertainty held fast in passionate inward appropriation, where the "how" of existing matters decisively.',
      distractorAnalysis: {
        0: {
          trapName: 'Post-Truth Relativism Trap',
          whyTempting: 'The slogan "truth is subjectivity" sounds like "anything I believe is true."',
          refutation: 'Climacus explicitly insists that subjective truth requires holding fast to an objective uncertainty with infinite passion—not believing arbitrary whims.',
        },
        2: {
          trapName: 'Crowd-Consensus Inversion',
          whyTempting: 'Subjective sounds collective when paired with culture.',
          refutation: 'Kierkegaard famously writes "the crowd is untruth"—existential subjectivity belongs strictly to "that single individual."',
        },
        1: {
          trapName: 'Secular Assimilation Trap',
          whyTempting: 'Later existentialists were mostly secular.',
          refutation: 'Kierkegaard’s Postscript culminates specifically in Christian Paradox ("Religiousness B") as the highest inwardness.',
        },
      },
    },
    {
      id: 'schools-q48',
      number: 48,
      tier: 'Expert',
      topic: 'Existentialism: Sartre on Facticity vs. Transcendence',
      sourceAnchor: 'Sartre, Being and Nothingness, Part I, Ch. 2 & Part IV, Ch. 1',
      stem: 'Why does Sartre insist that bad faith can operate in TWO opposite directions using the duality of human "facticity" and "transcendence"?',
      options: [
        'Because humans alternate biologically between waking rationality and dreaming',
        'One can either collapse transcendence into facticity (claiming "I am just my past/role/nature") or collapse facticity into pure transcendence (pretending past deeds and concrete situations impose no reality upon me)',
        'Because humans must choose either pure determinism or pure biological instinct',
        'Because Sartre abandoned existentialism for structuralism halfway through the book',
      ],
      correctIndex: 1,
      correctExplanation:
        'Sartre illustrates both forms of bad faith in Part I Ch. 2: the "champion of sincerity" demands someone confess "I am a coward" as a fixed essence (collapsing transcendence into facticity), while the woman leaving her hand inertly in her suitor’s hand treats her body as a mere thing detached from her consenting transcendence.',
      distractorAnalysis: {
        0: {
          trapName: 'Sleep-Cycle Distractor',
          whyTempting: 'None beyond surface contrast.',
          refutation: 'Facticity and transcendence are simultaneous ontological structures of human reality, not circadian states.',
        },
        2: {
          trapName: 'False Dilemma Trap',
          whyTempting: 'Sartre opposes determinism.',
          refutation: 'Authenticity requires acknowledging both situated facticity and free transcendence without collapsing either into the other.',
        },
        3: {
          trapName: 'Biographical Anachronism',
          whyTempting: 'Sartre later wrote Critique of Dialectical Reason.',
          refutation: 'Both directions of bad faith appear explicitly in Being and Nothingness (1943).',
        },
      },
    },
    {
      id: 'schools-q49',
      number: 49,
      tier: 'Expert',
      topic: 'Post-Structuralism: Foucault on Biopower & Norm',
      sourceAnchor: 'Foucault, The History of Sexuality, Vol. 1, Part Five',
      stem: 'In Volume 1 of The History of Sexuality, how does Foucault distinguish "biopower" from classical sovereign power?',
      options: [
        'Sovereign power operates through medical clinics, whereas biopower uses medieval public executions',
        'Sovereign power governs non-human animals, whereas biopower governs only machines',
        'Biopower eliminates all laws and prisons in favor of laissez-faire anarchy',
        'Classical sovereign power exercises the right "to take life or let live," whereas modern biopower operates to "foster life or disallow it to the point of death" by regulating populations and individual bodies',
      ],
      correctIndex: 3,
      correctExplanation:
        'Foucault defines the shift at the threshold of modernity (Part V, "Right of Death and Power over Life"): sovereign power’s deductive right over life and death gives way to biopower—combining disciplinary anatomo-politics of the individual body with biopolitics of population health, birthrates, and norms.',
      distractorAnalysis: {
        0: {
          trapName: 'Chronological Inversion',
          whyTempting: 'Both terms describe historical modalities of power.',
          refutation: 'Public execution exemplifies sovereign power (Discipline and Punish Part I), whereas clinical/demographic regulation characterizes biopower.',
        },
        2: {
          trapName: 'Anti-Legal Overstatement',
          whyTempting: 'Foucault emphasizes the "norm" over the "law."',
          refutation: 'Foucault notes the law increasingly operates as a norm within judicial-medical institutions rather than disappearing.',
        },
        1: {
          trapName: 'Species Category Error',
          whyTempting: '"Bio-" refers to life.',
          refutation: 'Biopower addresses human biological life at individual and population levels.',
        },
      },
    },
    {
      id: 'schools-q50',
      number: 50,
      tier: 'Expert',
      topic: 'Post-Structuralism: Derrida’s "Il n’y a pas de hors-texte"',
      sourceAnchor: 'Derrida, Of Grammatology, Part II, Ch. 2 ("...That Dangerous Supplement...") & Limited Inc',
      stem: 'In Limited Inc and Of Grammatology, how does Derrida clarify his notorious statement "il n’y a pas de hors-texte" ("there is no outside-text")?',
      options: [
        'He confirms that wars, bodies, and physical rocks are literally ink marks on paper',
        'He retracts deconstruction and endorses logical positivism',
        'He clarifies that it means "there is nothing outside context"—no unmediated, self-present extra-textual anchor that escapes referral, trace, and interpretive context',
        'He asserts that only French literary novels possess genuine philosophical truth',
      ],
      correctIndex: 2,
      correctExplanation:
        'In the Afterword to Limited Inc, Derrida explicitly translates the claim as "there is nothing outside context": deconstruction never denies physical or historical reality, but rejects any metaphysical appeal to a pure, context-free "transcendental signified" immune to differential mediation.',
      distractorAnalysis: {
        0: {
          trapName: 'Linguistic Solipsism Trap',
          whyTempting: 'The standard English translation "there is nothing outside the text" invites literal mockery.',
          refutation: 'Derrida explicitly repudiates that literal reading as an elementary misreading of his critique of presence.',
        },
        1: {
          trapName: 'Recantation Fiction',
          whyTempting: 'Limited Inc includes sharp polemics with analytic philosophy.',
          refutation: 'Derrida defends and extends deconstruction in Limited Inc rather than retreating to logical positivism.',
        },
        3: {
          trapName: 'Literary Reductionism Trap',
          whyTempting: 'Deconstruction had huge influence in literature departments.',
          refutation: 'Derrida’s "text" denotes general differential structure and contextuality across law, politics, and philosophy—not merely fiction.',
        },
      },
    },
  ],
};

export default philosophicalSchoolsSuite;
