import type { PhilosophySuite } from '../../types/philosophy';

const phenomenologySuite: PhilosophySuite = {
  id: 'phenomenology',
  code: '12',
  title: 'Phenomenology',
  subtitle: 'Epoché, Noesis-Noema, Dasein & Embodied Perception',
  group: 'Mind, Brain & Phenomenology',
  guideWords: 'EPOCHĒ — LEBENSWELT',
  summary:
    'A primary-source-grounded architecture of the phenomenological movement—tracing Husserl’s anti-psychologism, epoché, noesis-noema correlation, internal time-consciousness, and Crisis of the Lifeworld; Heidegger’s existential-hermeneutic turn to Dasein, readiness-to-hand, and Being-toward-death; Sartre’s non-egological pre-reflective cogito; Merleau-Ponty’s embodied body-subject and motor intentionality; and Dan Zahavi’s contemporary synthesis of minimal selfhood and cognitive science.',
  primarySources: [
    'Edmund Husserl, Logical Investigations (1900–1901)',
    'Edmund Husserl, Ideas Pertaining to a Pure Phenomenology and to a Phenomenological Philosophy, First Book (Ideas I, 1913)',
    'Edmund Husserl, On the Phenomenology of the Consciousness of Internal Time (1928)',
    'Edmund Husserl, Cartesian Meditations (1931, Meditation V)',
    'Edmund Husserl, The Crisis of European Sciences and Transcendental Phenomenology (1936/1954)',
    'Martin Heidegger, Being and Time (Sein und Zeit, 1927)',
    'Jean-Paul Sartre, The Transcendence of the Ego (1936) & Being and Nothingness (1943)',
    'Maurice Merleau-Ponty, Phenomenology of Perception (1945) & The Visible and the Invisible (1964)',
    'Dan Zahavi, Husserl’s Phenomenology (2003) & Subjectivity and Selfhood (2005)',
    'Shaun Gallagher & Dan Zahavi, The Phenomenological Mind (2008)',
  ],
  etymologyLexicon: [
    {
      term: 'Epoché',
      transliteration: 'ἐποχή (Einklammerung / bracketing)',
      tradition: 'Transcendental Phenomenology (Husserl)',
      meaning:
        'Methodological suspension or "bracketing" of the natural attitude’s naive existential positings (assuming objects exist independently out there) in order to examine how phenomena are given and constituted in consciousness.',
      source: 'Edmund Husserl, Ideas I (1913), §§31–32',
    },
    {
      term: 'Noesis & Noema',
      transliteration: 'νόησις / νόημα',
      tradition: 'Constitutive Phenomenology (Husserl)',
      meaning:
        'The two inseparable poles of every intentional experience: noesis is the experiencing act-side (perceiving, judging, remembering), and noema is the object-as-intended or experiential sense (the perceived tree qua perceived).',
      source: 'Edmund Husserl, Ideas I (1913), §§88–98',
    },
    {
      term: 'Lebenswelt',
      transliteration: 'Lebenswelt (lifeworld)',
      tradition: 'Late Husserlian Phenomenology',
      meaning:
        'The pre-scientific, intersubjectively lived world of everyday perceptual experience and practical familiarity that remains the forgotten ground of all abstract mathematical-scientific idealizations.',
      source: 'Edmund Husserl, The Crisis of European Sciences (1936/1954), §§9, 33–38',
    },
    {
      term: 'Dasein',
      transliteration: 'Dasein ("being-there")',
      tradition: 'Hermeneutic Phenomenology (Heidegger)',
      meaning:
        'Heidegger’s term for the human entity whose own Being is an issue for it—characterized fundamentally by Being-in-the-world and Care (Sorge) rather than as an isolated Cartesian subject.',
      source: 'Martin Heidegger, Being and Time (1927), §§4, 9, 12',
    },
    {
      term: 'Zuhandenheit vs. Vorhandenheit',
      transliteration: 'readiness-to-hand vs. presence-at-hand',
      tradition: 'Fundamental Ontology (Heidegger)',
      meaning:
        'Zuhandenheit is our primary practical encounter with equipment (e.g., a hammer disappearing into fluent hammering); Vorhandenheit is the derivative detached stance of staring at an object’s bare properties when tools break down or become theoretical objects.',
      source: 'Martin Heidegger, Being and Time (1927), §§15–16',
    },
    {
      term: 'Corps Propre',
      transliteration: 'corps propre / Leib (lived body)',
      tradition: 'Embodied Phenomenology (Husserl, Merleau-Ponty)',
      meaning:
        'The lived, experiencing body-subject ("I am my body") understood from within as the zero-point of orientation and motor intentionality ("I can"), contrasted with the physiological corpse/object-body (Körper).',
      source: 'Maurice Merleau-Ponty, Phenomenology of Perception (1945), Part I',
    },
    {
      term: 'Pre-Reflective Self-Awareness',
      transliteration: 'conscience (de) soi / minimal "for-me-ness"',
      tradition: 'Existential & Contemporary Phenomenology (Sartre, Zahavi)',
      meaning:
        'The non-objectifying, non-observational acquaintance consciousness already has with itself while experiencing objects—prior to turning inward in explicit reflection.',
      source: 'Sartre, Being and Nothingness Intro; Dan Zahavi, Subjectivity and Selfhood (2005)',
    },
  ],
  progressionLadder: [
    {
      tier: 'Basic',
      focus: 'Intentionality, Natural Attitude, Epoché & Dasein',
      competency:
        'Explain "to the things themselves," contrast Husserl’s natural attitude with phenomenological epoché, and distinguish Heidegger’s Dasein and Zuhandenheit from Cartesian detached subjects.',
      diagnosticCheck:
        'Can explain why Husserlian epoché is NOT Pyrrhonian denial of the external world and why hammers are first "ready-to-hand" rather than "present-at-hand."',
    },
    {
      tier: 'Intermediate',
      focus: 'Noesis-Noema, Time-Consciousness, Embodied Schema & Non-Egological Self',
      competency:
        'Analyze Husserl’s noesis-noema correlation and retention-primal impression-protention, Sartre’s critique of the transcendental ego, and Merleau-Ponty’s body-subject vs. empiricism/intellectualism.',
      diagnosticCheck:
        'Can distinguish retention from explicit recollection and explain Merleau-Ponty’s "intentional arc" via the blind man’s cane or Schneider.',
    },
    {
      tier: 'Advanced',
      focus: 'Eidetic Variation, Crisis of Science, Angst & Intersubjectivity',
      competency:
        'Trace Husserl’s Galilean "garb of ideas" critique in Crisis, Heidegger’s Angst and Being-toward-death, Sartre’s nihilation (Pierre’s absence), and Husserl’s Fifth Meditation empathy (Einfühlung).',
      diagnosticCheck:
        'Can reconstruct how Husserl avoids solipsism via apperceptive pairing and how Heidegger contrasts fear of an entity with Angst before Being-in-the-world.',
    },
    {
      tier: 'Expert',
      focus: 'Noema Debates, Minimal Selfhood & Naturalizing Phenomenology',
      competency:
        'Evaluate West Coast (Føllesdal/Dreyfus Fregean-sense) vs. East Coast (Sokolowski/Drummond) interpretations of Husserl’s noema, Zahavi’s critique of Higher-Order Thought theories, and front-loaded phenomenology.',
      diagnosticCheck:
        'Can adjudicate disputes between transcendental phenomenology and naturalized cognitive science without collapsing transcendental constitution into empirical psychology.',
    },
  ],
  coreConcepts: [
    {
      id: 'husserl-anti-psychologism',
      name: 'Anti-Psychologism & Intentional Fulfillment',
      tier: 'Basic',
      definition:
        'Husserl’s refutation in Logical Investigations of reducing ideal logical laws to empirical psychological habits, paired with his analysis of empty (signitive) intentions finding fulfillment in intuition.',
      mechanism:
        'If logic were mere empirical brain psychology, logical necessity (e.g., non-contradiction) would collapse into species-relative contingent habits and skeptical relativism; instead, ideal meanings are grasped through intentional acts.',
      primarySource: 'Husserl, Logical Investigations (1900–01), Prolegomena & Investigation VI',
      recallAnchor: 'Logical laws are ideal norms, not brain-habit statistics.',
    },
    {
      id: 'epoche-and-reductions',
      name: 'The Natural Attitude, Epoché & Transcendental/Eidetic Reductions',
      tier: 'Basic',
      definition:
        'Bracketing (epoché) suspends the natural attitude’s tacit assumption of mind-independent existence, opening access to transcendental constitution (how objects show up) and eidetic invariants (essences via imaginative variation).',
      mechanism:
        'We do not doubt or destroy the world; we put its existence-claim "out of action" to examine the correlation between constituting consciousness and constituted meaning.',
      primarySource: 'Husserl, Ideas I (1913), §§27–34, 56–60',
      recallAnchor: 'Suspend existential thesis -> inspect how appearance is structured.',
    },
    {
      id: 'noesis-noema-correlation',
      name: 'Noesis, Noema & Horizons of Perception',
      tier: 'Intermediate',
      definition:
        'Every intentional act comprises a real subjective process (noesis) correlated with an ideal intentional sense or object-as-intended (noema), surrounded by co-intended unseen horizons (e.g., the back side of a cube).',
      mechanism:
        'You never see all six sides of a die simultaneously, yet you perceive a 3D cube rather than a flat facade because empty protentive/spatial horizons co-intend the hidden faces.',
      primarySource: 'Husserl, Ideas I, §§88–98; Cartesian Meditations §19',
      recallAnchor: 'Noesis = act of intending; Noema = intended sense; Horizons fill out 3D profiles.',
    },
    {
      id: 'internal-time-consciousness',
      name: 'Internal Time-Consciousness (Retention–Primal Impression–Protention)',
      tier: 'Intermediate',
      definition:
        'Husserl’s tripartite structure of the living present explaining how we hear a unified melody rather than isolated frozen instants.',
      mechanism:
        'Each now-phase (Urimpression) drags behind it a sinking tail of just-elapsed notes (retention) and opens toward imminent notes (protention)—passively, prior to active memory recall.',
      primarySource: 'Husserl, On the Phenomenology of the Consciousness of Internal Time (1928)',
      recallAnchor: 'Melody requires retention (just-past) + primal impression (now) + protention (about-to-be).',
    },
    {
      id: 'crisis-lebenswelt',
      name: 'Galilean Mathematization & the Lifeworld (Lebenswelt)',
      tier: 'Advanced',
      definition:
        'Husserl’s diagnosis of modern European scientific crisis: substituting idealized geometric models ("the garb of ideas") for the concrete, pre-scientific lifeworld of lived experience.',
      mechanism:
        'Objective mathematical physics remains valid methodologically, yet forgets that its measuring instruments, observations, and evidence derive their meaning from the shared perceptual lifeworld.',
      primarySource: 'Husserl, The Crisis of European Sciences (1936), §§9, 33–38',
      recallAnchor: 'Idealized physics forgets its own foundation in the lived Lebenswelt.',
    },
    {
      id: 'heidegger-dasein-tools',
      name: 'Dasein, Being-in-the-World & Readiness-to-Hand',
      tier: 'Basic',
      definition:
        'Heidegger’s anti-Cartesian analysis of human existence (Dasein) as always already immersed in meaningful practical contexts, encountering things first as useful equipment (Zuhandenheit) rather than detached objects (Vorhandenheit).',
      mechanism:
        'Only when the hammer breaks or goes missing (unready-to-hand) does the holistic equipmental web light up and invite detached theoretical inspection.',
      primarySource: 'Heidegger, Being and Time (1927), §§12–18',
      recallAnchor: 'Before staring at an object, Dasein copes practically inside a web of tools.',
    },
    {
      id: 'merleau-ponty-embodiment',
      name: 'Body-Subject (Corps Propre) & Motor Intentionality',
      tier: 'Intermediate',
      definition:
        'Merleau-Ponty’s synthesis showing perception is not inner mental representation of outer stimuli, but an active bodily dialogue ("I can") mediated by the pre-reflective body schema.',
      mechanism:
        'Neither empiricism (blind causal reflexes) nor intellectualism (disembodied judgment) captures how a blind person feels directly at the tip of the cane or how phantom limbs persist via habitual bodily worlds.',
      primarySource: 'Merleau-Ponty, Phenomenology of Perception (1945), Part I, Ch. 3',
      recallAnchor: 'Consciousness is fundamentally an embodied "I can," not an intellectual "I think."',
    },
    {
      id: 'zahavi-minimal-self',
      name: 'Pre-Reflective Self-Awareness & Minimal Selfhood (Sartre / Zahavi)',
      tier: 'Expert',
      definition:
        'The phenomenological thesis that every conscious experience inherently involves an immediate, non-objectifying "for-me-ness" (minimal self) prior to reflective introspection or biographical narrative.',
      mechanism:
        'Against Higher-Order Thought theories that risk infinite regress, Sartre and Zahavi show consciousness does not need a second mental state watching it to be conscious; awareness is inherently self-manifesting.',
      primarySource: 'Sartre, Transcendence of the Ego (1936); Dan Zahavi, Subjectivity and Selfhood (2005)',
      recallAnchor: 'Every experience already has pre-reflective "for-me-ness" without a meta-observer.',
    },
  ],
  conceptualChains: [
    {
      id: 'chain-husserl-trajectory',
      title: 'Anti-Psychologism → Epoché & Noema → Transcendental Intersubjectivity → Lebenswelt',
      arcSummary:
        'The internal evolution of Edmund Husserl’s phenomenology from logic’s foundations through transcendental idealism to historical-cultural lifeworld grounding.',
      steps: [
        {
          stepNumber: 1,
          label: 'Ideal Meaning Above Psychology',
          thinkerOrText: 'Husserl, Logical Investigations (1900–01)',
          claim: 'Logical truth cannot be reduced to empirical brain/mental associations; consciousness intends ideal meanings.',
          transitionWhy: 'Raises the question of how subjective acts can reach objective idealities without slipping back into psychologism.',
        },
        {
          stepNumber: 2,
          label: 'Epoché & Noetic-Noematic Correlation',
          thinkerOrText: 'Husserl, Ideas I (1913)',
          claim: 'Suspending the natural attitude reveals the transcendental correlation between constituting acts (noesis) and intended senses (noema).',
          transitionWhy: 'Risks looking like solitary Cartesian subjectivism ("what about other subjects?").',
        },
        {
          stepNumber: 3,
          label: 'Intersubjective Constitution',
          thinkerOrText: 'Husserl, Cartesian Meditations V (1931)',
          claim: 'Objectivity itself requires empathy (Einfühlung) and apperceptive pairing with other embodied egos sharing the world.',
          transitionWhy: 'Leads directly to asking what pre-theoretical shared world underwrites modern science itself.',
        },
        {
          stepNumber: 4,
          label: 'Crisis & Lifeworld Foundation',
          thinkerOrText: 'Husserl, Crisis of European Sciences (1936)',
          claim: 'Mathematical physics presupposes the shared everyday perceptual Lebenswelt as its forgotten ground of sense.',
          transitionWhy: 'Bridges Husserlian phenomenology directly toward Heidegger’s Being-in-the-world and Merleau-Ponty’s primacy of perception.',
        },
      ],
    },
    {
      id: 'chain-heidegger-hermeneutic-turn',
      title: 'Bracketing → Being-in-the-World → Breakdown & Angst → Care & Temporality',
      arcSummary:
        'How Martin Heidegger transforms Husserl’s reflective phenomenology of consciousness into an existential hermeneutic of Dasein.',
      steps: [
        {
          stepNumber: 1,
          label: 'Rejecting the Detached Spectator',
          thinkerOrText: 'Heidegger, Being and Time §§9–15',
          claim: 'Husserl’s detached theoretical epoché misses our primary mode of existence: Dasein already immersed practically in a meaningful world.',
          transitionWhy: 'If we are absorbed in "the They" and tools, how can philosophy uncover the whole structure of Being-in-the-world?',
        },
        {
          stepNumber: 2,
          label: 'Breakdown & Angst',
          thinkerOrText: 'Heidegger, Being and Time §§16, 40',
          claim: 'Broken tools reveal worldhood (Zuhandenheit -> Vorhandenheit), while existential Angst strips away everyday tranquilization ("the They"), exposing Dasein’s uncanniness (Unheimlichkeit).',
          transitionWhy: 'Angst individualizes Dasein so its unified ontological structure becomes visible.',
        },
        {
          stepNumber: 3,
          label: 'Care (Sorge) & Ecstatic Temporality',
          thinkerOrText: 'Heidegger, Being and Time §§41, 65',
          claim: 'Dasein’s Being is Care—ahead-of-itself (future), already-in-a-world (past), alongside entities (present)—grounded in finite Being-toward-death.',
          transitionWhy: 'Replaces static Cartesian timeless consciousness with finite historical temporality.',
        },
      ],
    },
    {
      id: 'chain-embodiment-to-cognitive-science',
      title: 'Non-Egological Consciousness → Corps Propre → Minimal Self & 4E Dialogue',
      arcSummary:
        'How Sartre, Merleau-Ponty, and Dan Zahavi liberate phenomenology from disembodied inner theaters and connect directly with contemporary consciousness science.',
      steps: [
        {
          stepNumber: 1,
          label: 'Expelling the Inner Ego',
          thinkerOrText: 'Sartre, The Transcendence of the Ego (1936)',
          claim: 'Unreflective consciousness contains no little transcendental "I" steering from behind; it is pure world-directed openness with pre-reflective self-awareness.',
          transitionWhy: 'If consciousness is not an enclosed inner substance, what anchors perspective and agency?',
        },
        {
          stepNumber: 2,
          label: 'The Lived Body as Anchor',
          thinkerOrText: 'Merleau-Ponty, Phenomenology of Perception (1945)',
          claim: 'Perception and agency live in the corps propre—our pre-reflective body schema attuned dynamically to worldly affordances.',
          transitionWhy: 'Directly informs contemporary embodied, enactive (4E) cognitive science and neuropsychology.',
        },
        {
          stepNumber: 3,
          label: 'Front-Loaded Phenomenology & Minimal Self',
          thinkerOrText: 'Dan Zahavi (2005) & Shaun Gallagher (2008)',
          claim: 'Pre-reflective "for-me-ness" defines minimal selfhood (distinct from narrative self), offering rigorous conceptual categories ("front-loaded") for empirical neuroscience.',
          transitionWhy: 'Demonstrates phenomenology as an active analytical partner—not a mere historical relic—in contemporary mind science.',
        },
      ],
    },
  ],
  argumentReconstructions: [
    {
      id: 'arg-husserl-antipsychologism',
      title: 'Husserl’s Refutation of Logical Psychologism',
      proponent: 'Edmund Husserl',
      sourceWork: 'Logical Investigations, Vol. 1: Prolegomena to Pure Logic (1900), §§17–39',
      premises: [
        '1. Psychological laws describing how humans actually think are inductive, empirical, contingent, and approximate (varying across brain states or species).',
        '2. Logical laws (such as the Principle of Non-Contradiction or Modus Ponens) are exact, strictly universal, a priori, and normative—truth would not cease to hold if human brains evolved differently.',
        '3. Deriving exact necessary laws from approximate contingent empirical generalizations commits a category confusion (specific relativism/anthropologism, which is self-refuting because claiming "all truth is relative to human brain chemistry" purports to be non-relatively true).',
      ],
      conclusion: 'Therefore, pure logic cannot be reduced to empirical psychology; ideal meanings and logical validity have autonomous ideal status.',
      classicObjection:
        'Naturalistic empiricists (echoing Mill and later Quine) object that we can explain our *epistemic grasp* of logic only via evolved human cognitive capacities without needing Platonic "ideal" entities.',
      counterReply:
        'Husserl distinguishes the real psychological *act* of judging (which occurs in time inside empirical minds) from the ideal *content/proposition* judged (which is non-temporal and identically repeatable across thinkers).',
    },
    {
      id: 'arg-sartre-non-egological',
      title: 'Sartre’s Argument Against Husserl’s Transcendental Ego',
      proponent: 'Jean-Paul Sartre',
      sourceWork: 'The Transcendence of the Ego (1936)',
      premises: [
        '1. By Husserl’s own principle of intentionality, consciousness is defined as pure translucent directedness toward objects outside itself ("all consciousness is consciousness of something").',
        '2. Phenomenological inspection of unreflective absorbed experiences (like running to catch a streetcar or reading a gripping novel) reveals "streetcar-to-be-caught," NOT an "I" standing behind consciousness.',
        '3. Introducing a permanent transcendental "I" inside unreflective consciousness would turn consciousness into an opaque weighted thing (violating its translucency) and is redundant—since unity across time comes from intentional objects and pre-reflective self-awareness.',
      ],
      conclusion: 'Therefore, the Ego is not an inhabitant *inside* consciousness; the "I" is a transcendent object *for* reflective consciousness, constituted after the fact.',
      classicObjection:
        'Husserlian defenders (and later Dan Zahavi) object that even if no explicit reflective "I" appears while catching a streetcar, there must still be an implicit subjective "mineness" (for-me-ness) distinguishing my stream of experience from someone else’s.',
      counterReply:
        'Sartre agrees pre-reflective consciousness has non-thetic self-awareness (*conscience (de) soi*)—he denies only an *egological pole* (a substantive Ego-center) inside pre-reflective experience.',
    },
    {
      id: 'arg-merleau-ponty-anti-intellectualism',
      title: 'Merleau-Ponty Against Both Empiricism and Intellectualism',
      proponent: 'Maurice Merleau-Ponty',
      sourceWork: 'Phenomenology of Perception (1945), Introduction & Part I',
      premises: [
        '1. Empiricism reduces perception to passive mosaic atoms of sensation triggered mechanically by stimuli—failing to explain gestalt figure-ground organization, perceptual constancies, or meaningful context.',
        '2. Intellectualism (Descartes, Kant) corrects empiricism by introducing active mental judgment/synthesis, yet treats perception as detached intellectual interpretation by a disembodied mind—failing to explain why optical illusions like Müller-Lyer persist even when our intellect knows the lines are equal.',
        '3. Both views share the "constancy hypothesis" / "prejudice of the objective world," overlooking pre-reflective bodily-perceptual meaning.',
      ],
      conclusion: 'Therefore, perception is rooted neither in blind stimulus-mechanics nor in detached judgment, but in pre-objective embodied dialogue between the body-subject and its world.',
      classicObjection:
        'Cognitive computationalists object that subpersonal Bayesian visual inference explains the Müller-Lyer persistence (encapsulated perceptual modules) without requiring Merleau-Ponty’s existential body-subject.',
      counterReply:
        'Enactivists and Merleau-Ponty scholars reply that subpersonal Bayesian priors themselves presuppose an agent’s sensorimotor coupling and bodily skill-history in an environment ("optimal grip").',
    },
    {
      id: 'arg-zahavi-anti-hot',
      title: 'Zahavi’s Phenomenological Critique of Higher-Order Theories',
      proponent: 'Dan Zahavi',
      sourceWork: 'Subjectivity and Selfhood (2005), Ch. 1–2; Gallagher & Zahavi (2008)',
      premises: [
        '1. Higher-Order Thought (HOT) theory claims a first-order perception becomes conscious only when targeted by a separate unconscious second-order thought ("I am seeing X").',
        '2. Adding an unconscious meta-state about an unconscious target state cannot intelligibly generate subjective first-person "what-it-is-likeness" (unless the meta-state itself is conscious—launching an infinite regress).',
        '3. Furthermore, HOT models self-awareness on subject-object reflection, distorting our pre-reflective lived experience where seeing an apple already feels *mine* immediately without requiring a separate reflective judgment.',
      ],
      conclusion: 'Therefore, minimal self-awareness ("for-me-ness") is an intrinsic one-level structure of consciousness itself, not an extrinsic higher-order reflection.',
      classicObjection:
        'Rosenthal and HOT defenders object that "intrinsic self-awareness" merely relabels the mystery of consciousness without offering a reductive mechanism.',
      counterReply:
        'Zahavi replies that phenomenology’s job is precisely to describe experiential structure faithfully rather than force it into a distorting reflective object-model.',
    },
  ],
  operationalAnalysis: {
    title: 'Phenomenological Analysis & Reduction Protocol',
    purpose:
      'A 4-step operational workflow showing how to perform a genuine phenomenological investigation—distinguishing Husserlian, Heideggerian, and Merleau-Pontian analyses from mere subjective introspection.',
    steps: [
      {
        phase: '1. Execute Epoché (Suspend Naturalistic Assumptions)',
        operation:
          'Refrain from explaining the experience via unobserved brain physics, cultural theories, or folk assumptions about mind-independent objects; attend strictly to how the phenomenon presents itself in lived experience.',
        edgeCaseFailure:
          'Confusing epoché with introspective "navel-gazing" inside a closed skull (phenomenology inspects the world-as-experienced, not isolated inner pixels).',
      },
      {
        phase: '2. Map the Intentional Correlation (Noesis–Noema & Horizons)',
        operation:
          'Identify the mode of givenness (perceiving vs. remembering vs. imagining), the noematic sense, and the implicit spatial/temporal horizons (retention, protention, unseen back faces).',
        edgeCaseFailure:
          'Treating a perceptual cube as if experience literally consisted only of flat 2D retinal patches.',
      },
      {
        phase: '3. Conduct Eidetic Variation & Check Practical Context',
        operation:
          'Vary features in imagination to isolate invariant essential structures (Wesensschau), then test Heideggerian/Merleau-Pontian embeddedness: does the phenomenon first appear in absorbed practical coping (Zuhandenheit) and bodily motor readiness?',
        edgeCaseFailure:
          'Analyzing tools or bodies strictly as detached theoretical objects (Vorhandenheit / Körper) while missing practical/bodily intentionality.',
      },
      {
        phase: '4. Audit Pre-Reflective vs. Reflective & Intersubjective Layers',
        operation:
          'Separate pre-reflective "for-me-ness" from explicit thematic reflection, and check how other subjects (Einfühlung, Mitsein) co-constitute shared objectivity and the Lebenswelt.',
        edgeCaseFailure:
          'Projecting retrospective reflective judgments (e.g., an explicit "I"-narrator) onto absorbed pre-reflective experience.',
      },
    ],
    workedCase: {
      scenario:
        'A cognitive scientist claims: "Phenomenology is just unreliable 19th-century introspectionism—asking subjects to look inside their private mental box and report raw sense-data, which Husserl’s epoché isolates from the external world."',
      diagnosis:
        'This diagnosis catches four standard distortions of phenomenology: (1) Husserl, Heidegger, and Merleau-Ponty explicitly *reject* inner-box introspectionism (Wundt/Titchener) because intentional consciousness is fundamentally world-directed, not trapped inside a private mental container; (2) Epoché does not cut us off from the external world—it brackets unexamined ontological assumptions precisely so the world-as-it-appears (noema, horizons, Lebenswelt) comes into clear focus; (3) Phenomenology does not seek raw atomistic "sense-data"—Merleau-Ponty’s anti-empiricism and Husserl’s horizontal analysis prove we perceive meaningful whole objects and affordances directly; (4) Through eidetic variation and intersubjective triangulation, phenomenology seeks structural invariants rather than idiosyncratic private diaries.',
    },
  },
  wisdomOutline: [
    'Husserl’s Logical Investigations defeats psychologism: ideal logical meanings are irreducible to contingent psychological brain habits.',
    'Epoché brackets the natural attitude’s naive existence-posit to expose the transcendental correlation between act (noesis) and intended sense (noema), enriched by spatial horizons and retention/protention time-consciousness.',
    'Husserl’s Crisis warns that mathematized physics mistakes its idealized "garb of ideas" for ultimate reality, forgetting its dependence on the shared perceptual Lebenswelt.',
    'Heidegger shifts phenomenology from reflective consciousness to Dasein’s Being-in-the-world: practical coping (Zuhandenheit) precedes detached staring (Vorhandenheit), while Angst reveals Dasein as Care (Sorge) and finite Being-toward-death.',
    'Sartre expels the Ego from pre-reflective consciousness (The Transcendence of the Ego) and locates human freedom in consciousness’s nihilating gap (pour-soi) and pre-reflective self-awareness.',
    'Merleau-Ponty grounds perception in the lived body-subject (corps propre) and motor intentionality ("I can"), dissolving both empiricist stimulus-mechanics and intellectualist judgment.',
    'Dan Zahavi and Shaun Gallagher link phenomenology to cognitive science, arguing pre-reflective "for-me-ness" (minimal self) refutes Higher-Order Thought regresses and supports "front-loaded" experimental design.',
  ],
  connectionsAndPatterns: {
    recurringPatterns: [
      {
        name: 'Critique of the Detached Theoretical Spectator',
        mechanics:
          'Husserl’s Lebenswelt (forgetting lived ground of physics), Heidegger’s Vorhandenheit (derivative breakdown of Zuhandenheit), and Merleau-Ponty’s intellectualism critique all expose how Western philosophy falsely mistakes late theoretical detachment for primary experience.',
      },
      {
        name: 'Pre-Reflective vs. Reflective Split',
        mechanics:
          'Whether in Husserl’s passive retention vs. active recollection, Heidegger’s absorbed hammering vs. thematic assertion, Sartre’s non-thetic conscience (de) soi vs. reflective Ego, or Zahavi’s minimal vs. narrative self, phenomenology systematically guards pre-reflective immediacy against retrospective intellectualization.',
      },
      {
        name: 'World-Involving Transcendence Over Inner Theater',
        mechanics:
          'From Husserlian intentionality to Heideggerian Being-in-the-world and Merleau-Ponty’s body schema, phenomenology rejects Cartesian "mental contents inside a box" in favor of structural openness to a shared world.',
      },
    ],
    crossConnections: [
      {
        targetSuiteId: 'consciousness-studies',
        targetSuiteTitle: 'Consciousness Studies',
        bridgeConcept: 'Minimal Selfhood & Anti-HOT Critique',
        structuralParallel:
          'Zahavi and Kriegel bring Sartrean/Husserlian pre-reflective self-awareness directly into analytic debates against Rosenthal’s Higher-Order Thought theory and Dennett’s Illusionism.',
      },
      {
        targetSuiteId: 'cognitive-science',
        targetSuiteTitle: 'Cognitive Science',
        bridgeConcept: '4E Embodied & Enactive Cognition',
        structuralParallel:
          'Varela, Thompson, Noë, and Gallagher draw explicitly on Husserl’s time-consciousness and Merleau-Ponty’s Phenomenology of Perception to build embodied/enactive alternatives to classical symbolic AI.',
      },
      {
        targetSuiteId: 'philosophical-schools',
        targetSuiteTitle: 'Philosophical Schools',
        bridgeConcept: 'Existentialism, Epoche & Deconstruction',
        structuralParallel:
          'Sartrean and Beauvoirian existentialism grows directly out of Husserlian-Heideggerian phenomenology, while Derrida launches deconstruction through a close reading of Husserl’s Logical Investigations and Origin of Geometry.',
      },
      {
        targetSuiteId: 'philosophy-of-technology',
        targetSuiteTitle: 'Philosophy of Technology',
        bridgeConcept: 'Hammer Breakdown & Postphenomenology',
        structuralParallel:
          'Heidegger’s Zuhandenheit and Merleau-Ponty’s blind man’s cane directly inspire Don Ihde and Peter-Paul Verbeek’s postphenomenological "embodiment relations" with technological artifacts.',
      },
    ],
  },
  keyDistractors: [
    {
      id: 'trap-epoche-cartesian-doubt',
      trapName: 'The World-Denial Epoché Trap',
      confusedPair: 'Husserlian epoché (bracketing) vs. Cartesian doubt ("maybe the world doesn’t exist")',
      whySmartLearnersFallForIt:
        'Husserl explicitly wrote Cartesian Meditations and called his method neo-Cartesian.',
      exactDistinction:
        'Cartesian doubt negates or provisionally treats the external world as doubtful/false to deduce a metaphysical foundation; Husserlian epoché leaves worldly belief intact in everyday life while merely suspending our theoretical use of its existence-posit so we can inspect how appearance works.',
    },
    {
      id: 'trap-phenomenology-introspection',
      trapName: 'The Inner-Box Introspection Trap',
      confusedPair: 'Phenomenology vs. 19th-century empirical introspectionism (Wundt/Titchener)',
      whySmartLearnersFallForIt:
        'Both emphasize first-person experience carefully described.',
      exactDistinction:
        'Introspectionism tries to turn inward away from the world to catalog private mental atoms; phenomenology insists consciousness is intentional (outward-directed toward worldly objects) and seeks universal eidetic structures, not private empirical brain events.',
    },
    {
      id: 'trap-dasein-human-biology',
      trapName: 'The Anthropological Dasein Trap',
      confusedPair: 'Heidegger’s Dasein vs. biological Homo sapiens or Cartesian ego',
      whySmartLearnersFallForIt:
        'Human beings are the primary examples of Dasein in Being and Time.',
      exactDistinction:
        'Heidegger avoids "man" or "ego" deliberately: Dasein is defined ontologically as the clearing/entity for whom its own Being is an issue—never an organism studied by empirical anthropology or a substance with properties.',
    },
    {
      id: 'trap-zuhanden-vs-mental',
      trapName: 'The Subjective-Tools Trap',
      confusedPair: 'Heidegger’s readiness-to-hand (Zuhandenheit) vs. subjective feelings projected onto dead matter',
      whySmartLearnersFallForIt:
        'Modern readers assume objective physics (Vorhandenheit) comes first and practical "value" is painted on afterward.',
      exactDistinction:
        'Heidegger reverses that priority completely: meaningful practical equipmentality (Zuhandenheit) is ontologically *primary*, whereas bare neutral "present-at-hand" matter is a derivative abstraction achieved only when practical involvement breaks down.',
    },
    {
      id: 'trap-retention-memory',
      trapName: 'The Explicit-Memory Retention Trap',
      confusedPair: 'Husserlian retention vs. active recollection (secondary memory)',
      whySmartLearnersFallForIt:
        'Both concern the past.',
      exactDistinction:
        'Recollection (Wiedererinnerung) is a voluntary, reproductive act bringing back a finished past event ("remembering yesterday’s lunch"); retention is the involuntary, continuous comet-tail holding the just-elapsed note *inside* the living present so a melody can even be heard.',
    },
    {
      id: 'trap-body-image-vs-schema',
      trapName: 'The Body-Image Confusion',
      confusedPair: 'Merleau-Ponty’s body schema (schéma corporel) vs. conscious visual body image',
      whySmartLearnersFallForIt:
        'Both concern how we relate to our own bodies.',
      exactDistinction:
        'As Gallagher and Zahavi emphasize, body image is a conceptual/perceptual belief or attitude *about* one’s body (e.g., thinking one’s nose is too long), whereas body schema is a pre-reflective, automatic sensorimotor system governing posture, balance, and movement without conscious monitoring.',
    },
  ],
  questions: [
    // BASIC (Q1–Q12)
    {
      id: 'phen-q01',
      number: 1,
      tier: 'Basic',
      topic: 'Phenomenological Battle Cry',
      sourceAnchor: 'Edmund Husserl, Logical Investigations (1900–01), Vol. II, Intro',
      stem: 'What does Edmund Husserl’s famous phenomenological maxim "Back to the things themselves!" (Zu den Sachen selbst!) demand?',
      options: [
        'Returning to naive materialist atomism of rocks and billiard balls',
        'Accepting uncritically whatever everyday prejudices say',
        'Abandoning philosophy in favor of pure archaeology',
        'Turning away from speculative, ungrounded theories and second-hand abstractions to inspect how phenomena actually present themselves directly in originary intuition',
      ],
      correctIndex: 3,
      correctExplanation:
        '"Die Sachen selbst" in German means "the matters at issue / phenomena as given"—Husserl demands grounding philosophical claims in direct intuitive evidence rather than empty verbal constructions or unexamined naturalistic dogma.',
      distractorAnalysis: {
        0: {
          trapName: 'Physicalist Literalism',
          whyTempting: 'English "things" suggests physical objects.',
          refutation: 'Sachen refers to given phenomena/matters of inquiry, including numbers, values, and meanings.',
        },
        2: {
          trapName: 'Disciplinary Misreading',
          whyTempting: 'None.',
          refutation: 'Husserl aims to establish philosophy as a rigorous science (strenge Wissenschaft).',
        },
        1: {
          trapName: 'Natural Attitude Trap',
          whyTempting: 'Everyday life feels direct.',
          refutation: 'Husserl explicitly requires the epoché to step outside unexamined everyday natural-attitude assumptions.',
        },
      },
    },
    {
      id: 'phen-q02',
      number: 2,
      tier: 'Basic',
      topic: 'Husserl: The Natural Attitude',
      sourceAnchor: 'Husserl, Ideas I (1913), §§27–30',
      stem: 'In Husserl’s Ideas I, what characterizes the "natural attitude" (natürliche Einstellung) that phenomenology seeks to suspend?',
      options: [
        'Being an outdoor naturalist studying botany',
        'Believing only mathematical equations exist',
        'Radical skepticism denying all reality',
        'Our pervasive, tacit, pre-theoretical assumption that the spatio-temporal world and its objects simply exist out there independently of consciousness',
      ],
      correctIndex: 3,
      correctExplanation:
        'In everyday life and empirical science alike, we operate within the "general thesis of the natural attitude"—simply taking for granted the factual being-there of an external objective world without asking how consciousness constitutes its sense.',
      distractorAnalysis: {
        0: {
          trapName: 'Dictionary Pun',
          whyTempting: '"Natural" evokes nature.',
          refutation: 'Natural attitude encompasses mathematics, social institutions, and everyday objects—not just forests.',
        },
        2: {
          trapName: 'Skeptical Inversion',
          whyTempting: 'Suspending it sounds like skepticism.',
          refutation: 'The natural attitude is naive realist belief, the exact opposite of skepticism.',
        },
        1: {
          trapName: 'Pythagorean Distractor',
          whyTempting: 'Crisis discusses math.',
          refutation: 'The natural attitude characterizes ordinary everyday living before scientific abstraction.',
        },
      },
    },
    {
      id: 'phen-q03',
      number: 3,
      tier: 'Basic',
      topic: 'Husserl: Epoché (Bracketing)',
      sourceAnchor: 'Husserl, Ideas I (1913), §§31–32',
      stem: 'When a phenomenologist performs the "epoché" (bracketing), what happens to the perceived world (for example, a blooming apple tree)?',
      options: [
        'The phenomenologist denies the apple tree exists or hallucinates it away',
        'Visual perception ceases completely',
        'The apple tree turns into a Cartesian pineal image',
        'The naive belief in the tree’s mind-independent physical existence is put "out of action" (bracketed), leaving the *perceived tree as perceived* intact for structural description',
      ],
      correctIndex: 3,
      correctExplanation:
        'Husserl stresses (Ideas I §88) that bracketing the real tree does not annihilate the phenomenon: the blooming tree *as meant/perceived*—its colors, meanings, beauty, and perceptual profiles—remains fully present as the noema.',
      distractorAnalysis: {
        0: {
          trapName: 'World-Denial Trap',
          whyTempting: 'Bracketing echoes Cartesian doubt.',
          refutation: 'Husserl explicitly distinguishes epoché from doubting or negating existence.',
        },
        2: {
          trapName: 'Physiological Reduction',
          whyTempting: 'Descartes enters the narrative.',
          refutation: 'Husserl never reduces the tree to brain images.',
        },
        1: {
          trapName: 'Sensory Deprivation Error',
          whyTempting: 'None.',
          refutation: 'You continue seeing the tree vividly while reflecting phenomenologically on its mode of givenness.',
        },
      },
    },
    {
      id: 'phen-q04',
      number: 4,
      tier: 'Basic',
      topic: 'Husserl: Intentionality ("Consciousness Of")',
      sourceAnchor: 'Husserl, Logical Investigations V; Ideas I §84',
      stem: 'How does Husserl summarize the fundamental structure of consciousness borrowed and transformed from Franz Brentano?',
      options: [
        'Consciousness is a dark sealed cabinet containing mental snapshots',
        'Every conscious experience is essentially intentional—"consciousness of" something—correlating an experiencing act with an intended object',
        'Consciousness occurs only during verbal speech',
        'Consciousness is identical to blood pressure',
      ],
      correctIndex: 1,
      correctExplanation:
        'For Husserl, consciousness is never an empty box; perceiving is perceiving-something, fearing is fearing-something, imagining is imagining-something.',
      distractorAnalysis: {
        0: {
          trapName: 'Lockean Cabinet Trap',
          whyTempting: 'Locke compared mind to a dark closet.',
          refutation: 'Husserl explicitly rejects representational "picture-in-a-box" theories of mind.',
        },
        2: {
          trapName: 'Linguistic Reduction',
          whyTempting: 'Logical Investigations studies language.',
          refutation: 'Pre-linguistic perception and bodily sensation are thoroughly intentional for Husserl.',
        },
        3: {
          trapName: 'Crude Physicalism',
          whyTempting: 'None.',
          refutation: 'Husserl rejects reductive naturalism.',
        },
      },
    },
    {
      id: 'phen-q05',
      number: 5,
      tier: 'Basic',
      topic: 'Heidegger: Dasein Defined',
      sourceAnchor: 'Martin Heidegger, Being and Time (1927), §4, §9',
      stem: 'Why does Martin Heidegger name the human entity "Dasein" ("Being-there") in Being and Time?',
      options: [
        'Because humans are purely spatial coordinates on a map',
        'Because Heidegger wanted to avoid German grammar',
        'Because Dasein is the distinctive entity whose own Being is an issue for it—standing open to the understanding of Being rather than being a fixed static thing',
        'Because Dasein refers exclusively to non-living rocks',
      ],
      correctIndex: 2,
      correctExplanation:
        'Heidegger defines Dasein ontically and ontologically in §4 as that entity which in its very Being comports itself toward its Being—avoiding traditional "rational animal" or "Cartesian subject" assumptions.',
      distractorAnalysis: {
        0: {
          trapName: 'Spatial Literalism',
          whyTempting: 'German "da" literally means "there."',
          refutation: 'Heidegger insists Dasein’s "there" is existential disclosedness (Erschlossenheit), not geometric coordinates.',
        },
        1: {
          trapName: 'Linguistic Distractor',
          whyTempting: 'Heidegger coins dense terminology.',
          refutation: 'Dasein is a standard German word ("existence") repurposed systematically for ontological precision.',
        },
        3: {
          trapName: 'Ontic Category Error',
          whyTempting: 'Rocks are "there" physically.',
          refutation: 'Rocks are present-at-hand entities, never Dasein.',
        },
      },
    },
    {
      id: 'phen-q06',
      number: 6,
      tier: 'Basic',
      topic: 'Heidegger: Ready-to-Hand vs. Present-at-Hand',
      sourceAnchor: 'Heidegger, Being and Time (1927), §15',
      stem: 'According to Heidegger’s famous hammer analysis in Being and Time, how do we primarily encounter a hammer when skillfully hammering nails?',
      options: [
        'As an abstract geometric mass of wood and iron weighing 500 grams (present-at-hand / vorhanden)',
        'As "ready-to-hand" (zuhanden)—equipment withdrawing transparently into our absorbed practical task within an interconnected workshop',
        'As an immaterial Platonic Form',
        'As a private mental sensation inside the carpenter’s skull',
      ],
      correctIndex: 1,
      correctExplanation:
        'While hammering, the carpenter does not stare at the hammer’s chemical or geometric properties; the hammer vanishes into the activity ("ready-to-hand" / Zuhandenheit), becoming conspicuous as a bare object only if it breaks or is missing.',
      distractorAnalysis: {
        0: {
          trapName: 'Present-at-Hand Inversion',
          whyTempting: 'Science describes objects by weight and shape.',
          refutation: 'Heidegger argues detached Vorhandenheit is derivative from broken or decontextualized equipment, never primary.',
        },
        2: {
          trapName: 'Platonist Distractor',
          whyTempting: 'None.',
          refutation: 'Tools belong to concrete historical worlds, not timeless Forms.',
        },
        3: {
          trapName: 'Cartesian Subjectivism',
          whyTempting: 'None.',
          refutation: 'Heidegger rejects mental-box representations completely.',
        },
      },
    },
    {
      id: 'phen-q07',
      number: 7,
      tier: 'Basic',
      topic: 'Heidegger: The Ontological Difference',
      sourceAnchor: 'Heidegger, Being and Time (1927), §§1–2',
      stem: 'What does Heidegger call the "ontological difference" at the heart of Being and Time?',
      options: [
        'The fundamental distinction between *Being* (Sein—that by virtue of which entities are intelligible as entities) and *beings* (Seiendes—individual things that exist)',
        'The difference between left-handed and right-handed people',
        'The difference between rich and poor citizens',
        'The distinction between empirical biology and chemistry',
      ],
      correctIndex: 0,
      correctExplanation:
        'Heidegger charges traditional Western metaphysics with "forgetfulness of Being" (Seinsvergessenheit): treating Being itself as just another supreme entity (God, Substance, Form) instead of asking how entities show up as meaningful in the first place.',
      distractorAnalysis: {
        1: {
          trapName: 'Trivial Distractor',
          whyTempting: 'None.',
          refutation: 'Ontological difference is the foundational distinction of Heidegger’s entire corpus.',
        },
        2: {
          trapName: 'Socio-Political Drift',
          whyTempting: 'None.',
          refutation: 'Heidegger is doing fundamental ontology, not economics.',
        },
        3: {
          trapName: 'Regional Science Mix-Up',
          whyTempting: 'Heidegger discusses regional ontologies.',
          refutation: 'Biology and chemistry study different domains of *beings* (ontic sciences), not Being itself.',
        },
      },
    },
    {
      id: 'phen-q08',
      number: 8,
      tier: 'Basic',
      topic: 'Merleau-Ponty: The Lived Body',
      sourceAnchor: 'Maurice Merleau-Ponty, Phenomenology of Perception (1945), Part I',
      stem: 'How does Maurice Merleau-Ponty describe our primary relationship to our own bodies ("corps propre")?',
      options: [
        'I am a disembodied pilot steering a mechanical corpse from inside the brain',
        'The human body is an illusion generated by language',
        'I do not merely *have* a body as an external object; I *am* my lived body—my fundamental anchorage in and opening onto the perceived world',
        'Bodily movements are purely blind reflex arcs devoid of meaning',
      ],
      correctIndex: 2,
      correctExplanation:
        'Following Marcel and Husserl’s Leib/Körper distinction, Merleau-Ponty rejects the Cartesian "pilot in a ship" model: the body-subject is our lived medium of perceiving, orienting, and inhabiting space.',
      distractorAnalysis: {
        0: {
          trapName: 'Cartesian Pilot Trap',
          whyTempting: 'Descartes actually used and qualified the pilot-in-a-ship metaphor in Meditation VI.',
          refutation: 'Merleau-Ponty makes overcoming dualist object-body models his central thesis.',
        },
        1: {
          trapName: 'Linguistic Idealism Trap',
          whyTempting: 'Later post-structuralists emphasize discourse.',
          refutation: 'Merleau-Ponty prioritizes pre-linguistic bodily perception.',
        },
        3: {
          trapName: 'Mechanistic Empiricism Trap',
          whyTempting: 'Behaviorism reduced movement to reflexes.',
          refutation: 'Merleau-Ponty explicitly refutes reflex-arc empiricism in The Structure of Behavior and Phenomenology of Perception.',
        },
      },
    },
    {
      id: 'phen-q09',
      number: 9,
      tier: 'Basic',
      topic: 'Husserl: Lebenswelt (Lifeworld)',
      sourceAnchor: 'Husserl, Crisis of European Sciences (1936), §§9, 33–34',
      stem: 'What is Husserl’s "Lifeworld" (Lebenswelt) in The Crisis of European Sciences?',
      options: [
        'A purely subatomic realm of quarks and equations',
        'An afterlife realm visited only after death',
        'The concrete, pre-scientific world of everyday sensory experience and shared practical life that serves as the taken-for-granted ground of scientific theorizing',
        'A biological classification of rainforest biomes',
      ],
      correctIndex: 2,
      correctExplanation:
        'Husserl introduces Lebenswelt as the pre-given, directly intuited world of everyday life—streets, sunsets, other people, tools—upon which idealized geometric science depends for its evidence and meaning.',
      distractorAnalysis: {
        0: {
          trapName: 'Scientistic Inversion',
          whyTempting: 'Crisis discusses Galilean physics extensively.',
          refutation: 'Subatomic equations belong to idealized mathematical science, explicitly contrasted with the concrete Lebenswelt.',
        },
        1: {
          trapName: 'Theological Confusion',
          whyTempting: 'None.',
          refutation: 'Lebenswelt is this shared earthly everyday world.',
        },
        3: {
          trapName: 'Ecological Literalism',
          whyTempting: '"Life-world" sounds biological.',
          refutation: 'Lebenswelt is a transcendental-phenomenological concept of meaningful lived experience.',
        },
      },
    },
    {
      id: 'phen-q10',
      number: 10,
      tier: 'Basic',
      topic: 'Sartre: Pre-Reflective Consciousness',
      sourceAnchor: 'Sartre, The Transcendence of the Ego (1936); Being and Nothingness Intro',
      stem: 'According to Jean-Paul Sartre in The Transcendence of the Ego, when you are completely absorbed in reading a thrilling book, where is your "I" (Ego)?',
      options: [
        'Absent as an explicit object inside unreflective reading consciousness—the "I" appears only afterward when you step back and reflect ("*I* was reading")',
        'Explicitly governing every sentence from behind as a felt transcendental ruler',
        'Located inside the ink on the paper',
        'Completely unconscious like deep dreamless sleep',
      ],
      correctIndex: 0,
      correctExplanation:
        'Sartre argues unreflective consciousness is pure non-egological openness to the story (though still pre-reflectively aware of itself reading); the Ego ("I") emerges only in reflective acts turning back onto past consciousness.',
      distractorAnalysis: {
        1: {
          trapName: 'Husserlian Ego Position',
          whyTempting: 'Husserl posited a transcendental Ego in Ideas I.',
          refutation: 'Sartre wrote Transcendence of the Ego explicitly to *reject* Husserl’s internal transcendental Ego.',
        },
        2: {
          trapName: 'Physical Confusion',
          whyTempting: 'Sartre says the Ego is "outside, in the world."',
          refutation: 'By "in the world" (transcendent), Sartre means an object for reflective consciousness like a personality portrait—not literal ink molecules.',
        },
        3: {
          trapName: 'Unconscious Error',
          whyTempting: 'Lack of an "I" sounds unconscious.',
          refutation: 'Absorbed reading is vividly conscious and pre-reflectively self-aware.',
        },
      },
    },
    {
      id: 'phen-q11',
      number: 11,
      tier: 'Basic',
      topic: 'Heidegger: Das Man ("The They")',
      sourceAnchor: 'Heidegger, Being and Time (1927), §27',
      stem: 'What does Heidegger mean by "das Man" ("the They" or "the Anyone") in Being and Time?',
      options: [
        'A secret political conspiracy running European governments',
        'The anonymous, everyday average public way of thinking, talking, and acting ("one says," "they do it this way") into which Dasein initially disperses, evading ownmost responsibility',
        'Biological heredity stored in DNA',
        'An ideal rational utopia',
      ],
      correctIndex: 1,
      correctExplanation:
        'Das Man is an existential-ontological structure of everydayness: we read, judge, and enjoy as "one" reads and enjoys—leveling down possibilities and relieving Dasein of choosing authentically for itself.',
      distractorAnalysis: {
        0: {
          trapName: 'Conspiracy Literalism',
          whyTempting: '"The They" sounds ominous.',
          refutation: 'Das Man is no specific group of villains; it is every one of us insofar as we conform anonymously.',
        },
        2: {
          trapName: 'Genetic Reduction',
          whyTempting: 'None.',
          refutation: 'Das Man is a socio-existential hermeneutic structure, not biology.',
        },
        3: {
          trapName: 'Normative Inversion',
          whyTempting: 'Public norms coordinate life.',
          refutation: 'While das Man enables shared social intelligibility, uncritical immersion in it constitutes *inauthenticity* (Uneigentlichkeit).',
        },
      },
    },
    {
      id: 'phen-q12',
      number: 12,
      tier: 'Basic',
      topic: 'Husserl: Principle of All Principles',
      sourceAnchor: 'Husserl, Ideas I (1913), §24',
      stem: 'In Ideas I §24, what does Husserl’s "Principle of All Principles" establish as the ultimate court of appeal in phenomenology?',
      options: [
        'Every originary presentive intuition is a legitimizing source of cognition, to be accepted simply as what it gives itself as being, strictly within the limits in which it gives itself',
        'Unquestioned deference to Aristotle’s Metaphysics',
        'Only quantitative laboratory statistics count as knowledge',
        'Deduction from Descartes’s ontological proof of God',
      ],
      correctIndex: 0,
      correctExplanation:
        'Husserl’s Principle of All Principles anchors phenomenology in direct, originary givenness (Anschauung)—accepting whatever presents itself intuitively exactly as and only as far as it is given, without speculative additions.',
      distractorAnalysis: {
        1: {
          trapName: 'Scholastic Dogmatism',
          whyTempting: 'Husserl respects Aristotle’s intentionality roots.',
          refutation: 'Phenomenology refuses all external textual authority over direct intuitive evidence.',
        },
        2: {
          trapName: 'Positivist Reduction',
          whyTempting: 'Husserl valued scientific rigor.',
          refutation: 'Husserl attacks narrow positivism for restricting "intuition" solely to physical sense-data and ignoring eidetic/categorial intuition.',
        },
        3: {
          trapName: 'Rationalist Theology Trap',
          whyTempting: 'Husserl wrote Cartesian Meditations.',
          refutation: 'Husserl explicitly rejects Descartes’s deductive reliance on divine veracity.',
        },
      },
    },

    // INTERMEDIATE (Q13–Q25)
    {
      id: 'phen-q13',
      number: 13,
      tier: 'Intermediate',
      topic: 'Husserl: Anti-Psychologism',
      sourceAnchor: 'Husserl, Logical Investigations, Prolegomena (1900)',
      stem: 'Why does Husserl argue in the Prolegomena to Logical Investigations that reducing logical laws (like the Law of Non-Contradiction) to empirical laws of human psychology leads to self-refuting relativism?',
      options: [
        'Because psychologists refuse to study logic',
        'Because logic exists inside the spinal cord rather than the cortex',
        'Because empirical psychological laws are contingent and species-relative; if logical validity depended on human brain wiring, "nothing is both P and ~P" would only mean "humans currently happen to think so," making truth itself incoherent',
        'Because all mathematical proofs are empirical illusions',
      ],
      correctIndex: 2,
      correctExplanation:
        'Psychologism treats logic as a branch of empirical psychology. Husserl proves this conflates real causal mental events (temporal, fallible, probable) with ideal logical truths (exact, necessary, non-temporal)—and turns into self-defeating anthropologism.',
      distractorAnalysis: {
        0: {
          trapName: 'Sociological Distractor',
          whyTempting: 'None.',
          refutation: 'Psychologism was championed *by* 19th-century psychologists and logicians like Mill and Sigwart.',
        },
        1: {
          trapName: 'Anatomical Absurdity',
          whyTempting: 'None.',
          refutation: 'Husserl denies logic reduces to *any* biological organ.',
        },
        3: {
          trapName: 'Skeptical Inversion',
          whyTempting: 'Critiquing empiricism sounds skeptical.',
          refutation: 'Husserl defends objective mathematical and logical truth.',
        },
      },
    },
    {
      id: 'phen-q14',
      number: 14,
      tier: 'Intermediate',
      topic: 'Husserl: Noesis vs. Noema',
      sourceAnchor: 'Husserl, Ideas I (1913), §§88–98',
      stem: 'Suppose you see a cherry tree in bloom, then remember that same tree, then doubt whether it’s really blooming. In Husserl’s terminology, how do noesis and noema change across these acts?',
      options: [
        'Noesis stays identical while the physical tree teleports',
        'Noema refers to neurons firing and noesis refers to bark cellulose',
        'Neither noesis nor noema changes at all',
        'The noetic act-character changes (perceiving -> remembering -> doubting), and the noematic correlate changes accordingly in its mode of givenness ("perceived-as-actual" -> "remembered-as-past" -> "doubted"), even though the intended object-pole remains the cherry tree',
      ],
      correctIndex: 3,
      correctExplanation:
        'Husserl uses the noetic-noematic correlation to track both what remains identical (the intended X: cherry tree) and how the intentional sense varies across modalities (present perceptual certainty vs. remembered vs. doubted).',
      distractorAnalysis: {
        0: {
          trapName: 'Static Act Error',
          whyTempting: 'The same tree is involved.',
          refutation: 'Seeing and doubting are manifestly distinct noetic acts.',
        },
        2: {
          trapName: 'Blind Identity Error',
          whyTempting: 'The physical tree is unchanged.',
          refutation: 'Phenomenology tracks changes in *how* the object is given in consciousness.',
        },
        1: {
          trapName: 'Physicalist Misplacement',
          whyTempting: 'None.',
          refutation: 'Both noesis and noema belong strictly to intentional phenomenological correlation.',
        },
      },
    },
    {
      id: 'phen-q15',
      number: 15,
      tier: 'Intermediate',
      topic: 'Husserl: Time-Consciousness',
      sourceAnchor: 'Husserl, Phenomenology of the Consciousness of Internal Time (1928), §§7–16',
      stem: 'In Husserl’s analysis of listening to a melody (e.g., C–D–E), why is "retention" crucially different from active "recollection" (memory)?',
      options: [
        'Retention occurs only years later, whereas recollection is instantaneous',
        'Recollection is unconscious, whereas retention is linguistic',
        'Retention erases all previous notes completely',
        'Retention is a passive, primary intentionality holding the just-past note C directly within the living present as sinking backward—making the *experience of succession* possible without recalling C as a separate past event',
      ],
      correctIndex: 3,
      correctExplanation:
        'If hearing note E merely caused an explicit reflective memory of note C, you would hear E plus a static snapshot of C—not a continuous melody in motion. Passive retention keeps the just-elapsed profile alive inside the expanded living present alongside primal impression and forward protention.',
      distractorAnalysis: {
        0: {
          trapName: 'Temporal Reversal',
          whyTempting: 'Both involve the past.',
          refutation: 'Retention operates continuously inside the immediate living present; recollection re-presents a finished past.',
        },
        2: {
          trapName: 'Amnesia Inversion',
          whyTempting: 'None.',
          refutation: 'Retention specifically *preserves* the immediate past edge.',
        },
        1: {
          trapName: 'Linguistic Misattribution',
          whyTempting: 'None.',
          refutation: 'Retention is pre-reflective sensory-temporal synthesis, completely non-linguistic.',
        },
      },
    },
    {
      id: 'phen-q16',
      number: 16,
      tier: 'Intermediate',
      topic: 'Husserl: Eidetic Reduction & Imaginative Variation',
      sourceAnchor: 'Husserl, Ideas I §§3–4, 70; Experience and Judgment §87',
      stem: 'How does Husserl’s "eidetic reduction" (using free imaginative variation) uncover the essential structure (eidos) of a phenomenon like a spatial object or triangle?',
      options: [
        'By surveying one million empirical questionnaires',
        'By consulting a dictionary etymology',
        'By freely varying accidental features in imagination (color, size, material) until discovering the invariant boundary beyond which the phenomenon ceases to be that kind of thing (e.g., a spatial object cannot appear without adumbrations/profiles)',
        'By performing chemical spectroscopy',
      ],
      correctIndex: 2,
      correctExplanation:
        'Imaginative variation varies a concrete example wildly across color, scale, and context to isolate the necessary invariant structure (e.g., every perceived spatial body must present itself one-sidedly through Abschattungen/profiles, never from all sides simultaneously).',
      distractorAnalysis: {
        0: {
          trapName: 'Inductive Empiricism Trap',
          whyTempting: 'Generalizations often use large samples.',
          refutation: 'Empirical induction yields probable facts; eidetic variation aims at a priori essential necessities.',
        },
        1: {
          trapName: 'Nominalist Dictionary Trap',
          whyTempting: 'Conceptual analysis inspects word usage.',
          refutation: 'Husserl insists eidetic insight grasps structural invariants of phenomena themselves, not mere verbal definitions.',
        },
        3: {
          trapName: 'Natural-Science Substitution',
          whyTempting: 'None.',
          refutation: 'Spectroscopy studies contingent empirical matter.',
        },
      },
    },
    {
      id: 'phen-q17',
      number: 17,
      tier: 'Intermediate',
      topic: 'Heidegger: Breakdown & Unreadiness-to-Hand',
      sourceAnchor: 'Heidegger, Being and Time (1927), §16',
      stem: 'According to Heidegger, why do equipmental breakdowns (a broken hammer, a missing key, a jammed door) hold immense phenomenological significance?',
      options: [
        'They prove physical objects do not exist',
        'They demonstrate Cartesian dualism',
        'They force Dasein to abandon language permanently',
        'They disrupt absorbed coping and suddenly make visible the normally backgrounded "referential totality" of the workshop and worldhood that smooth function conceals',
      ],
      correctIndex: 3,
      correctExplanation:
        'When tools work smoothly, both the tool and the surrounding practical context disappear into transparent use. Breakdown ("conspicuousness," "obtrusiveness," "obstinacy") lights up the whole in-order-to / for-the-sake-of-which web of worldhood.',
      distractorAnalysis: {
        0: {
          trapName: 'Skeptical Projection',
          whyTempting: 'None.',
          refutation: 'Breakdown reveals worldly involvement more vividly, never refuting reality.',
        },
        2: {
          trapName: 'Anti-Discourse Error',
          whyTempting: 'None.',
          refutation: 'Breakdown often prompts explicit thematic assertions ("this hammer is too heavy").',
        },
        1: {
          trapName: 'Cartesian Inversion',
          whyTempting: 'Breakdown reveals Vorhandenheit (object-staring).',
          refutation: 'Heidegger uses breakdown precisely to explain how the *illusion* of primary Cartesian subject-object detachment arises secondarily.',
        },
      },
    },
    {
      id: 'phen-q18',
      number: 18,
      tier: 'Intermediate',
      topic: 'Heidegger: Befindlichkeit & Angst',
      sourceAnchor: 'Heidegger, Being and Time (1927), §§29–30, 40',
      stem: 'In Being and Time, how does Heidegger distinguish existential "Angst" (anxiety) from ordinary "Furcht" (fear)?',
      options: [
        'Fear is irrational, whereas Angst is medical panic disorder',
        'Fear is always directed at a specific, threatening entity *within* the world (e.g., a charging bear), whereas Angst has no determinate inner-worldly object—its "that-in-the-face-of-which" is Being-in-the-world itself, collapsing everyday significance',
        'Angst occurs only in animals; fear occurs only in philosophers',
        'Fear reveals Being-toward-death, whereas Angst reveals tools',
      ],
      correctIndex: 1,
      correctExplanation:
        'Fear comes from something threatening inside the world. In Angst, inner-worldly tools and social roles lose their familiar grip ("uncanniness" / Unheimlichkeit), confronting Dasein starkly with its own bare freedom and Being-in-the-world as such.',
      distractorAnalysis: {
        0: {
          trapName: 'Clinical Psychopathology Trap',
          whyTempting: 'English translates Angst as "anxiety."',
          refutation: 'Heidegger treats Angst as an ontological attunement disclosing Dasein’s existential structure, not a clinical DSM symptom.',
        },
        2: {
          trapName: 'Species Split Fabrication',
          whyTempting: 'None.',
          refutation: 'Both fear and Angst belong to Dasein’s attunement (Befindlichkeit).',
        },
        3: {
          trapName: 'Role Reversal',
          whyTempting: 'Both are existential phenomena in Being and Time.',
          refutation: 'It is Angst—not fear—that directly illuminates Dasein’s individualized Being-toward-death.',
        },
      },
    },
    {
      id: 'phen-q19',
      number: 19,
      tier: 'Intermediate',
      topic: 'Merleau-Ponty: Blind Man’s Cane & Body Schema',
      sourceAnchor: 'Merleau-Ponty, Phenomenology of Perception (1945), Part I, Ch. 3',
      stem: 'What does Merleau-Ponty’s famous example of the blind man’s walking cane illustrate about the body schema?',
      options: [
        'That habitual tools become incorporated directly into the lived body’s perceptual-motor boundary—so the blind man feels the sidewalk directly at the *tip* of the cane rather than calculating pressure on his palm',
        'That wood conducts visual light rays into the optic nerve',
        'That blind people lack spatial intentionality',
        'That physical objects have conscious minds',
      ],
      correctIndex: 0,
      correctExplanation:
        'Once mastered through habit, the cane ceases to be an external object of touch in the hand and becomes an embodied sensory organ extending the body schema’s zone of sensitivity directly out into the world.',
      distractorAnalysis: {
        1: {
          trapName: 'Optical Absurdity',
          whyTempting: 'None.',
          refutation: 'The cane operates via tactile-kinesthetic motor exploration.',
        },
        2: {
          trapName: 'Deficit Caricature',
          whyTempting: 'None.',
          refutation: 'Merleau-Ponty uses the example to show rich spatial mastery via non-visual embodiment.',
        },
        3: {
          trapName: 'Panpsychist Misreading',
          whyTempting: 'Feeling "at the tip" sounds like the cane feels.',
          refutation: 'The *person’s* embodied intentionality extends to the tip; the cane remains a non-conscious artifact.',
        },
      },
    },
    {
      id: 'phen-q20',
      number: 20,
      tier: 'Intermediate',
      topic: 'Merleau-Ponty: Phantom Limb & Two-Layer Body',
      sourceAnchor: 'Merleau-Ponty, Phenomenology of Perception (1945), Part I, Ch. 1',
      stem: 'How does Merleau-Ponty explain the "phantom limb" phenomenon without reducing it solely to peripheral nerve-stump physiology OR purely to conscious psychological denial?',
      options: [
        'By claiming amputees grow invisible ectoplasmic arms',
        'By distinguishing the *habitual body* (geared practically toward familiar affordances and past projects) from the *actual present body*—meaning the amputee still projects toward a manipulable world that no longer matches present limb capacity',
        'By asserting phantom limbs are purely deliberate lies',
        'By adopting Cartesian pineal interaction',
      ],
      correctIndex: 1,
      correctExplanation:
        'Purely physiological or purely intellectualist accounts fail to explain why severing nerves or knowing intellectually the limb is gone doesn’t abolish the phantom—yet emotional triggers or habit-context do; Merleau-Ponty locates the phantom in the ambiguous tension between the sedimented *habitual body* and the *present body*.',
      distractorAnalysis: {
        0: {
          trapName: 'Ectoplasm Distractor',
          whyTempting: '"Phantom" sounds spectral.',
          refutation: 'Merleau-Ponty offers a wholly embodied existential-phenomenological account.',
        },
        2: {
          trapName: 'Denial Strawman',
          whyTempting: 'Psychological theories mention repression.',
          refutation: 'Phantom sensations are genuine lived phenomena, not conscious lies.',
        },
        3: {
          trapName: 'Cartesian Intrusion',
          whyTempting: 'Descartes actually discussed phantom-limb pain in Principles IV.196 to show brain-nerve deception.',
          refutation: 'Merleau-Ponty uses phantom limb specifically to *overthrow* Descartes’s dualist mechanistic reading.',
        },
      },
    },
    {
      id: 'phen-q21',
      number: 21,
      tier: 'Intermediate',
      topic: 'Sartre: Absence & Nihilation (Pierre in the Café)',
      sourceAnchor: 'Jean-Paul Sartre, Being and Nothingness (1943), Part I, Ch. 1',
      stem: 'In Sartre’s famous café scene ("Pierre is not here"), what does Pierre’s felt absence demonstrate phenomenologically?',
      options: [
        'That "nothingness" (non-being) is not merely a late abstract logical negation judgment—consciousness actively nihilates the whole café ground against an expectation, making Pierre’s *absence* appear perceptually as a positive haunting lack',
        'That Pierre never existed at all',
        'That visual perception cannot detect empty chairs',
        'That Pierre is hiding inside the café owner’s mind',
      ],
      correctIndex: 0,
      correctExplanation:
        'Expecting to meet Pierre at 4 PM, the entire café (tables, smoke, chatter) recedes into an indifferent background on which Pierre’s concrete absence stands out as an experienced phenomenon—showing human consciousness introduces "nothingness" into the plenitude of being-in-itself.',
      distractorAnalysis: {
        1: {
          trapName: 'Biographical Literalism',
          whyTempting: 'None.',
          refutation: 'Pierre is simply late or elsewhere; his *absence* is real relative to expectation.',
        },
        2: {
          trapName: 'Sensory Literalism',
          whyTempting: 'Empiricists note you only literally see present chairs.',
          refutation: 'Sartre uses Pierre’s absence specifically against flat empiricism: you don’t notice Wellington’s or Paul Valéry’s absence the same way—only Pierre’s absence structures the perception.',
        },
        3: {
          trapName: 'Idealistic Confusion',
          whyTempting: 'None.',
          refutation: 'The absence is experienced across the concrete café environment.',
        },
      },
    },
    {
      id: 'phen-q22',
      number: 22,
      tier: 'Intermediate',
      topic: 'Husserl: Galilean Mathematization in Crisis',
      sourceAnchor: 'Husserl, The Crisis of European Sciences (1936), §9h',
      stem: 'What mistake does Husserl attribute to Galileo and modern mathematical physics in §9 of The Crisis of European Sciences?',
      options: [
        'Getting arithmetic calculations wrong',
        'Taking the ideal mathematical "garb of ideas" (Ideenkleid)—smooth geometric shapes and algebraic formulas constructed as *methods* for prediction—to be the true underlying concrete reality, while dismissing qualitative lived experience as mere subjective appearance',
        'Using telescopes to observe Jupiter’s moons',
        'Rejecting Greek geometry',
      ],
      correctIndex: 1,
      correctExplanation:
        'Husserl admires Galileo’s mathematical genius as a methodological triumph, yet diagnoses a fatal philosophical confusion: forgetting that mathematical idealities are abstractions drawn from the qualitative lifeworld, treating the abstract map as true Being and the lived territory as illusion.',
      distractorAnalysis: {
        0: {
          trapName: 'Arithmetic Error Trap',
          whyTempting: 'None.',
          refutation: 'Husserl was himself trained as a mathematician (PhD under Weierstrass) and respects physics’ formal accuracy.',
        },
        2: {
          trapName: 'Anti-Empiricism Caricature',
          whyTempting: 'Galileo famously used telescopes.',
          refutation: 'Husserl critiques metaphysical *objectivism* / scientism, not empirical observation.',
        },
        3: {
          trapName: 'Historical Error',
          whyTempting: 'None.',
          refutation: 'Galileo built directly on Euclidean geometry.',
        },
      },
    },
    {
      id: 'phen-q23',
      number: 23,
      tier: 'Intermediate',
      topic: 'Zahavi: Minimal Self vs. Narrative Self',
      sourceAnchor: 'Dan Zahavi, Subjectivity and Selfhood (2005); Shaun Gallagher (2000)',
      stem: 'In Dan Zahavi’s phenomenological account of selfhood, how does the "minimal (experiential) self" differ from the "narrative self"?',
      options: [
        'Minimal self exists only in novels; narrative self is biological',
        'Only adult novelists possess a minimal self',
        'The minimal self is the immediate, invariant pre-reflective "for-me-ness" built into every conscious experience (even in infancy or amnesia), whereas the narrative self is a diachronic, socially constructed autobiographical identity built over time',
        'Zahavi argues neither minimal nor narrative self exists',
      ],
      correctIndex: 2,
      correctExplanation:
        'Zahavi defends a multi-layered self: prior to culturally mediated life-stories ("narrative self"), every conscious experience inherently manifests first-personal "mineness" / for-me-ness ("minimal self").',
      distractorAnalysis: {
        0: {
          trapName: 'Terminology Swap',
          whyTempting: 'Both terms belong to Gallagher/Zahavi.',
          refutation: 'Stories/autobiography belong to the *narrative* self; immediate experiential givenness belongs to the *minimal* self.',
        },
        1: {
          trapName: 'Over-Intellectualization',
          whyTempting: 'None.',
          refutation: 'Infants and amnesiacs retain minimal experiential selfhood even without rich autobiographical narratives.',
        },
        3: {
          trapName: 'No-Self Reduction Trap',
          whyTempting: 'Metzinger defends a "no-self" model.',
          refutation: 'Zahavi explicitly debates Metzinger by defending the irreducibility of minimal experiential selfhood.',
        },
      },
    },
    {
      id: 'phen-q24',
      number: 24,
      tier: 'Intermediate',
      topic: 'Heidegger: Hermeneutic Circle',
      sourceAnchor: 'Heidegger, Being and Time (1927), §§2, 32',
      stem: 'Why does Heidegger reject the charge that investigating Being via Dasein’s pre-ontological understanding of Being traps philosophy in a "vicious circle"?',
      options: [
        'Because he abandons understanding altogether',
        'Because circular proofs are valid in Euclidean geometry',
        'Because in existential interpretation, all explicit inquiry presupposes some preliminary pre-understanding ("fore-structure"); the goal is not to escape the hermeneutic circle but to enter it in the right way by laying bare and refining our tacit grasp of Being',
        'Because Dasein has no prior understanding of Being whatsoever',
      ],
      correctIndex: 2,
      correctExplanation:
        'In §§2 and 32, Heidegger distinguishes formal-logical circularity (deducing what you assumed) from existential-hermeneutic relatedness: you couldn’t even ask "What is Being?" without a vague average understanding of "is," which ontology articulates and deepens rather than proving from scratch.',
      distractorAnalysis: {
        0: {
          trapName: 'Irrationalist Misreading',
          whyTempting: 'None.',
          refutation: 'Heidegger makes *Verstehen* (understanding) and interpretation central pillars of Dasein.',
        },
        1: {
          trapName: 'Formal Logic Error',
          whyTempting: 'Heidegger discusses logic.',
          refutation: 'Heidegger concedes circular deduction is invalid in formal logic—arguing ontology operates hermeneutically rather than deductively.',
        },
        3: {
          trapName: 'Tabula Rasa Error',
          whyTempting: 'None.',
          refutation: 'Heidegger explicitly begins from the fact that Dasein always already possesses a vague average understanding of Being.',
        },
      },
    },
    {
      id: 'phen-q25',
      number: 25,
      tier: 'Intermediate',
      topic: 'Husserl: Categorial Intuition',
      sourceAnchor: 'Husserl, Logical Investigations, Investigation VI, §§40–52',
      stem: 'What problem does Husserl’s doctrine of "categorial intuition" in the Sixth Logical Investigation solve?',
      options: [
        'How relational and logical forms in truth-claims (such as "The paper *is* white" or "*All* swans") can be genuinely intuited and fulfilled in experience—rather than being merely added as subjective mental glue over raw sensory blobs',
        'How human retinas focus ultraviolet light',
        'How to classify library books by Dewey Decimal',
        'Why animals use human grammar',
      ],
      correctIndex: 0,
      correctExplanation:
        'While you sense "white" and "paper," there is no separate sensory impression for "is" or "and" or "being-white." Husserl argues higher-order *categorial intuition* (founded on sensory intuition) genuinely presents states of affairs (*Sachverhalte*), grounding truth directly in intuition rather than mere subjective convention.',
      distractorAnalysis: {
        1: {
          trapName: 'Physiological Reduction',
          whyTempting: 'None.',
          refutation: 'Categorial intuition is explicitly non-sensuous/founded intuition.',
        },
        2: {
          trapName: 'Colloquial Pun',
          whyTempting: '"Categorial" sounds like library categories.',
          refutation: 'Categorial refers to logical/ontological categories (being, unity, conjunction, plurality).',
        },
        3: {
          trapName: 'Linguistic Anthropomorphism',
          whyTempting: 'None.',
          refutation: 'Husserl analyzes pre-linguistic and linguistic fulfillment of logical forms in human cognition.',
        },
      },
    },

    // ADVANCED (Q26–Q38)
    {
      id: 'phen-q26',
      number: 26,
      tier: 'Advanced',
      topic: 'Husserl: Fifth Cartesian Meditation & Empathy',
      sourceAnchor: 'Husserl, Cartesian Meditations (1931), Meditation V (§§42–56)',
      stem: 'How does Husserl attempt in his Fifth Cartesian Meditation to avoid transcendental solipsism (without abandoning the transcendental reduction)?',
      options: [
        'By claiming other people are illusions constructed by my solitary brain',
        'By dropping the epoché completely and appealing to Descartes’s benevolent God',
        'By tracing how, through "apperceptive pairing" (Paarung) of my own lived body (Leib) with another expressive physical body appearing in my field, I empathetically apperceive another irreducible center of experience (alter ego) co-constituting a shared objective world',
        'By arguing telepathy directly merges two minds into one stream',
      ],
      correctIndex: 2,
      correctExplanation:
        'Within the "sphere of ownness," I encounter another human organism whose expressive gestures mirror my own lived body; via passive pairing (*Paarung*) and appresentation (*Appräsentation*—co-intending an interior subjectivity I can never live through firsthand), the Other is constituted as an irreducible co-subject.',
      distractorAnalysis: {
        0: {
          trapName: 'Solipsistic Surrender',
          whyTempting: 'Critics accuse Husserl of solipsism.',
          refutation: 'Meditation V is specifically Husserl’s sustained refutation of transcendental solipsism.',
        },
        1: {
          trapName: 'Cartesian Borrowing Trap',
          whyTempting: 'The book is titled Cartesian Meditations.',
          refutation: 'Husserl explicitly rejects Descartes’s theological shortcut.',
        },
        3: {
          trapName: 'Fusion Error',
          whyTempting: 'Empathy sounds like merging feelings.',
          refutation: 'Husserl insists the Other’s inner stream remains *in principle* inaccessible directly (only appresented)—which is precisely what makes the Other genuinely *other* rather than part of me.',
        },
      },
    },
    {
      id: 'phen-q27',
      number: 27,
      tier: 'Advanced',
      topic: 'Heidegger: Being-Toward-Death (Sein-zum-Tode)',
      sourceAnchor: 'Heidegger, Being and Time (1927), §§46–53',
      stem: 'In Being and Time, why does Heidegger insist that existential "Being-toward-death" is NOT morbidly brooding over the future biological event of dying (demise / Ableben)?',
      options: [
        'Because Heidegger believed human bodies are biologically immortal',
        'Because death as existential phenomenon is Dasein’s "ownmost, non-relational, non-outstrippable" possibility—the ever-present horizon of total impossibility that individualizes Dasein out of "the They" and opens authentic resolute projection',
        'Because demise happens only to animals, never humans',
        'Because Being-toward-death guarantees religious salvation after death',
      ],
      correctIndex: 1,
      correctExplanation:
        'Heidegger distinguishes *Ableben* (medical/biological demise as an objective end-point) from existential *Sterben* (living in relation to one’s own finitude). Nobody can die my death for me ("non-relational"), stripping away conformist distraction and disclosing whole life-possibilities authentically.',
      distractorAnalysis: {
        0: {
          trapName: 'Immortality Fabrication',
          whyTempting: 'None.',
          refutation: 'Dasein is fundamentally finite.',
        },
        2: {
          trapName: 'Terminology Mismatch',
          whyTempting: 'Heidegger uses *Verenden* (perishing) for animals and plants, *Ableben* (demise) for human biological death, and *Sterben* (dying) for Dasein’s existential confrontation with finitude.',
          refutation: 'Humans undergo biological demise (*Ableben*) too; the point is that existential *Sterben* is an ongoing way of *living* toward one’s finitude.',
        },
        3: {
          trapName: 'Afterlife Theology Trap',
          whyTempting: 'Death evokes religious eschatology.',
          refutation: 'Heidegger explicitly brackets ontic theological questions about what happens *after* biological death (§49).',
        },
      },
    },
    {
      id: 'phen-q28',
      number: 28,
      tier: 'Advanced',
      topic: 'Merleau-Ponty: The Schneider Case (Concrete vs. Abstract Movement)',
      sourceAnchor: 'Merleau-Ponty, Phenomenology of Perception (1945), Part I, Ch. 3',
      stem: 'What philosophical lesson does Merleau-Ponty draw from Adhémar Gelb and Kurt Goldstein’s brain-injured patient Schneider (who could easily scratch a mosquito bite or stitch leather in his workshop, yet could not point to his nose on verbal command with eyes closed)?',
      options: [
        'That Schneider was pretending to be sick',
        'That touching one’s nose requires higher IQ than leatherwork',
        'That bodily movement splits between concrete motor-intentional grasping/habit ("I can") and abstract detached spatial representation—showing normal human perception relies on an unbroken "intentional arc" uniting bodily motor power with intellectual projection',
        'That empiricist reflex theory explains all human behavior',
      ],
      correctIndex: 2,
      correctExplanation:
        'Schneider retains concrete motor routines triggered by immediate practical situations yet loses the "intentional arc" allowing virtual, imaginative projection ("pointing" to a location as an abstract coordinate without actually swatting an itch)—proving motor intentionality is distinct from both reflex and pure disembodied intellect.',
      distractorAnalysis: {
        0: {
          trapName: 'Malingering Distractor',
          whyTempting: 'His dissociation looks puzzling.',
          refutation: 'Schneider suffered documented occipital-lobe shrapnel injury in WWI.',
        },
        1: {
          trapName: 'IQ Misreading',
          whyTempting: 'None.',
          refutation: 'Schneider retained intact linguistic comprehension and logical reasoning.',
        },
        3: {
          trapName: 'Empiricist Inversion',
          whyTempting: 'Workshop habits look automatic.',
          refutation: 'Merleau-Ponty uses Schneider’s *breakdown* of the intentional arc to refute both mechanistic empiricism and detached intellectualism.',
        },
      },
    },
    {
      id: 'phen-q29',
      number: 29,
      tier: 'Advanced',
      topic: 'Merleau-Ponty: Late Ontology of "The Flesh" & Chiasm',
      sourceAnchor: 'Merleau-Ponty, The Visible and the Invisible (1964), Ch. 4 ("The Intertwining—The Chiasm")',
      stem: 'In Merleau-Ponty’s unfinished late work The Visible and the Invisible, what does his famous example of one hand touching the other hand reveal about "the Flesh" (la chair) and the "chiasm"?',
      options: [
        'That left hands have no sensory neurons',
        'That physical bodies are purely mathematical surfaces',
        'That vision and touch belong to two separate Cartesian souls',
        'That the touching body is simultaneously touchable-from-outside—exposing a reversible "chiasm" (intertwining) of perceiver and perceived that precedes any sharp subject/object dualism',
      ],
      correctIndex: 3,
      correctExplanation:
        'Building on Husserl’s Ideas II (§36), when my right hand touches my left hand while the left touches a table, the left hand hovers on the verge of flipping from *touched object* into *touching subject* (reversibility, never total coincidence)—revealing consciousness and world belong to one shared elemental fabric ("the Flesh").',
      distractorAnalysis: {
        0: {
          trapName: 'Anatomical Absurdity',
          whyTempting: 'None.',
          refutation: 'Both hands are equally sensate.',
        },
        2: {
          trapName: 'Dualist Regression',
          whyTempting: 'None.',
          refutation: 'The chiasm specifically dissolves subject/object and mind/body dualisms.',
        },
        1: {
          trapName: 'Galilean Error',
          whyTempting: 'None.',
          refutation: 'Merleau-Ponty opposes reducing lived flesh to geometric surfaces.',
        },
      },
    },
    {
      id: 'phen-q30',
      number: 30,
      tier: 'Advanced',
      topic: 'Sartre: Pre-Reflective vs. Reflective Self-Consciousness',
      sourceAnchor: 'Sartre, Being and Nothingness (1943), Introduction §III',
      stem: 'Why does Sartre place parentheses around "of" in "conscience (de) soi" (consciousness (of) self) in the Introduction to Being and Nothingness?',
      options: [
        'As a French typographical printer’s error',
        'To deny intentionality toward external tables and chairs',
        'To signal that self-awareness is optional and rare',
        'To indicate that pre-reflective self-awareness is NOT a subject-object positional relation (where consciousness observes itself like an external object), but an immediate, non-positional self-luminosity integral to every world-directed act',
      ],
      correctIndex: 3,
      correctExplanation:
        'Normally "consciousness *of* X" signifies positional object-directedness (subject gazing at object X). Putting "(of)" in parentheses marks that pre-reflective self-awareness is non-thetic and non-objectifying—avoiding the infinite regress of needing a reflective eye to make consciousness conscious.',
      distractorAnalysis: {
        0: {
          trapName: 'Typo Distractor',
          whyTempting: 'Unusual notation.',
          refutation: 'Sartre explicitly explains the parenthetical notation in Introduction §III.',
        },
        2: {
          trapName: 'Rarity Error',
          whyTempting: 'Explicit reflection is intermittent.',
          refutation: 'Sartre insists pre-reflective conscience (de) soi is *necessary* and universal for every conscious act.',
        },
        1: {
          trapName: 'Internalism Trap',
          whyTempting: 'Self-consciousness sounds inward.',
          refutation: 'Sartre argues positional consciousness is *always* directed outward at transcendent objects, while remaining non-positionally aware of itself.',
        },
      },
    },
    {
      id: 'phen-q31',
      number: 31,
      tier: 'Advanced',
      topic: 'Husserl: Horizon & Adumbrations (Abschattungen)',
      sourceAnchor: 'Husserl, Ideas I §§41–44; Cartesian Meditations §19',
      stem: 'Why does Husserl argue that physical spatial things—unlike immanent conscious experiences—can in principle only ever be given through "adumbrations" (Abschattungen / profiles), even to God?',
      options: [
        'Because human eyes need glasses',
        'Because physical objects are invisible illusions',
        'Because spatial transcendence *essentially* entails perspectival one-sidedness: seeing a physical cube *is* seeing one front face co-intending unseen sides along open perceptual horizons, whereas an immanent mental act does not present itself via spatial rear profiles',
        'Because God lacks spatial vision',
      ],
      correctIndex: 2,
      correctExplanation:
        'In Ideas I §§41–44, Husserl establishes an eidetic contrast: a spatial thing necessarily manifests itself perspectivally in infinitely open sequences of profiles (*Abschattungen*)—so much so that even an infinite intellect could not perceive a spatial body non-perspectivally without destroying what a spatial body is.',
      distractorAnalysis: {
        0: {
          trapName: 'Biological Limit Error',
          whyTempting: 'Perspective sounds like ocular anatomy.',
          refutation: 'Husserl treats perspectival adumbration as an *eidetic essence* of spatiality itself, not a biological flaw.',
        },
        1: {
          trapName: 'Phenomenalism/Illusion Trap',
          whyTempting: 'Seeing only one face sounds defective.',
          refutation: 'Husserl insists profiles *present the real thing itself*, never mere deceptive screens.',
        },
        3: {
          trapName: 'Theological Anthropomorphism',
          whyTempting: 'Ideas I §43 explicitly mentions God.',
          refutation: 'Husserl cites God specifically to underline that the necessity is *eidetic/conceptual*, not human weakness.',
        },
      },
    },
    {
      id: 'phen-q32',
      number: 32,
      tier: 'Advanced',
      topic: 'Heidegger: Care (Sorge) & Ecstatic Temporality',
      sourceAnchor: 'Heidegger, Being and Time (1927), §§41, 65',
      stem: 'How do the three structural moments of Heidegger’s "Care" (Sorge)—existentiality, facticity, and falling—correspond to the three "ecstases" of temporality?',
      options: [
        'As Newtonian clock ticks measured in seconds',
        'Ahead-of-itself (projection/future), already-in-a-world (thrownness/having-been), and alongside inner-worldly entities (absorption/present), forming a unified temporal horizon rather than a linear sequence of "now" points',
        'As past reincarnation, present karma, and future heaven',
        'As Husserlian retention only, excluding the future',
      ],
      correctIndex: 1,
      correctExplanation:
        'In §65, Heidegger shows temporality (*Zeitlichkeit*) is the ontological meaning of Care: Dasein "stands out" (ec-stasis) simultaneously toward future possibilities (projection), already-given thrown heritage (having-been), and present engagement with entities—prior to derivative clock-time.',
      distractorAnalysis: {
        0: {
          trapName: 'Vulgar Clock-Time Trap',
          whyTempting: 'Time usually means clock ticks.',
          refutation: 'Heidegger calls a succession of uniform present "now"-points the "vulgar conception of time," derivative from Dasein’s ecstatic temporality.',
        },
        2: {
          trapName: 'Eastern Karma Intrusion',
          whyTempting: 'None.',
          refutation: 'Heidegger’s existential analytic is wholly intra-finite.',
        },
        3: {
          trapName: 'Husserl Conflation',
          whyTempting: 'Heidegger edited Husserl’s 1928 time lectures.',
          refutation: 'Whereas Husserl prioritizes the living present (Urimpression), Heidegger gives existential priority to the *future* (projection toward possibilities and death).',
        },
      },
    },
    {
      id: 'phen-q33',
      number: 33,
      tier: 'Advanced',
      topic: 'Husserl: Hyletic Data vs. Intentional Form',
      sourceAnchor: 'Husserl, Ideas I (1913), §§85, 97',
      stem: 'In Husserl’s Ideas I, what role does "sensory hyle" (or hyletic data) play relative to "intentional morphe" (noetic animation)?',
      options: [
        'Hyletic data are fully formed independent physical tables',
        'Husserl holds hyle exists outside consciousness in physical atoms',
        'Hyle means logical syntax',
        'Hyletic data are non-intentional sensuous materials (bare color-feelings, pain-sensations) that are animated/interpreted by noetic intentional acts to constitute perception of worldly objects',
      ],
      correctIndex: 3,
      correctExplanation:
        'In Ideas I §85, Husserl distinguishes sensuous *hyle* (matter/stuff like raw visual color-sensations) from intentional *morphe* (noetic form that animates those sensations into perceiving *the red table*)—though later phenomenologists like Sartre and Merleau-Ponty criticized hyletic data as a lingering empiricist remnant.',
      distractorAnalysis: {
        0: {
          trapName: 'Object Confusion',
          whyTempting: 'Greek *hyle* means matter/wood.',
          refutation: 'Husserlian hyle is immanent sensuous stuff within experience, not physical wood.',
        },
        2: {
          trapName: 'Syntax Inversion',
          whyTempting: 'None.',
          refutation: 'Logical form belongs to noetic/categorial acts, not hyle.',
        },
        1: {
          trapName: 'Physicalist Trap',
          whyTempting: '"Material" sounds physical.',
          refutation: 'Hyle belongs strictly to the real (*reell*) immanent stream of consciousness.',
        },
      },
    },
    {
      id: 'phen-q34',
      number: 34,
      tier: 'Advanced',
      topic: 'Phenomenology & Cognitive Science: Front-Loaded Phenomenology',
      sourceAnchor: 'Shaun Gallagher, "Phenomenology and Experimental Design" (2003); Gallagher & Zahavi (2008)',
      stem: 'What does Shaun Gallagher mean by "front-loaded phenomenology" in contemporary cognitive neuroscience?',
      options: [
        'Using rigorous phenomenological distinctions (e.g., sense of agency vs. sense of ownership, minimal vs. narrative self) upfront to *design* empirical neuroimaging/behavioral experiments rather than merely adding post-hoc commentary',
        'Teaching neuroscience students German before lab work',
        'Replacing EEG and fMRI entirely with armchair reflection',
        'Scanning only the frontal lobes of the brain',
      ],
      correctIndex: 0,
      correctExplanation:
        'Unlike Francisco Varela’s "neurophenomenology" (which trains experimental subjects in epoché), Gallagher’s "front-loaded phenomenology" embeds already-validated phenomenological distinctions directly into experimental contrasts (e.g., separating involuntary passive hand-movement ownership from voluntary action agency).',
      distractorAnalysis: {
        1: {
          trapName: 'Linguistic Distractor',
          whyTempting: 'None.',
          refutation: 'It is a concrete experimental methodology.',
        },
        2: {
          trapName: 'Anti-Empirical Caricature',
          whyTempting: 'Traditional Husserl rejected naturalism.',
          refutation: 'Front-loaded phenomenology explicitly collaborates *with* fMRI, EEG, and psychopathology experiments.',
        },
        3: {
          trapName: 'Neuroanatomical Pun',
          whyTempting: '"Front-loaded" echoes "frontal lobes."',
          refutation: '"Front-loaded" means built into experimental design at the front end.',
        },
      },
    },
    {
      id: 'phen-q35',
      number: 35,
      tier: 'Advanced',
      topic: 'Heidegger: Critique of Husserl’s Theoretical Bias',
      sourceAnchor: 'Heidegger, History of the Concept of Time (1925) & Being and Time §13',
      stem: 'What foundational critique did Heidegger level against Husserl’s Ideas I inside the very heart of phenomenology?',
      options: [
        'That by centering pure consciousness through the epoché as an uninvolved onlooker, Husserl left the *Being* of the intentional subject unexamined and privileged detached theoretical knowing (*Vorhandenheit*) over lived Being-in-the-world',
        'That Husserl studied too many practical workshop tools',
        'That Husserl defended physicalist eliminativism',
        'That Husserl rejected intentionality altogether',
      ],
      correctIndex: 0,
      correctExplanation:
        'In his 1925 Marburg lectures and Being and Time, Heidegger praised Husserl’s Logical Investigations (especially categorial intuition) while charging Ideas I with slipping back into Descartes’s quest for an indubitable theoretical spectator without interrogating the *Being* of consciousness itself.',
      distractorAnalysis: {
        1: {
          trapName: 'Target Inversion',
          whyTempting: 'Tools belong to Being and Time.',
          refutation: 'Tools are Heidegger’s correction *against* Husserl’s theoretical bias.',
        },
        2: {
          trapName: 'Naturalist Misattribution',
          whyTempting: 'None.',
          refutation: 'Heidegger notes Husserl strongly opposed naturalism—just without questioning transcendental subjectivity’s own mode of Being.',
        },
        3: {
          trapName: 'Intentionality Denial Error',
          whyTempting: 'None.',
          refutation: 'Husserl made intentionality central; Heidegger reinterpreted intentionality on the deeper basis of Dasein’s transcendence.',
        },
      },
    },
    {
      id: 'phen-q36',
      number: 36,
      tier: 'Advanced',
      topic: 'Merleau-Ponty: Synesthesia & Inter-Sensory Unity',
      sourceAnchor: 'Merleau-Ponty, Phenomenology of Perception (1945), Part II, Ch. 1 ("Sense Experience")',
      stem: 'Why does Merleau-Ponty claim that "synesthesia is the rule" rather than a rare neurological anomaly?',
      options: [
        'Because prior to analytical abstraction into isolated five-sense channels, our lived bodily perception grasps qualities holistically across senses—we "see" the brittle hardness of glass, the coldness of steel, or the velvety warmth of wool directly',
        'Because everyone sees musical notes floating in bright neon pink',
        'Because optic nerves and auditory nerves are literally fused in every human',
        'Because empiricists proved senses never communicate',
      ],
      correctIndex: 0,
      correctExplanation:
        'Merleau-Ponty argues that carving perception into hermetically sealed "visual," "tactile," and "auditory" sense-data is an artificial laboratory abstraction; for the lived body, vision already vibrates with tactile weight, texture, and sound.',
      distractorAnalysis: {
        1: {
          trapName: 'Clinical Literalism',
          whyTempting: 'Clinical grapheme-color synesthesia is rare.',
          refutation: 'Merleau-Ponty points to everyday cross-modal unity (seeing crispness or softness), not clinical grapheme-color pairings.',
        },
        2: {
          trapName: 'Anatomical Fabrication',
          whyTempting: 'Cross-modal wiring theories exist for clinical synesthesia.',
          refutation: 'Merleau-Ponty’s point is phenomenological unity of the body-subject, not fused cranial nerves.',
        },
        3: {
          trapName: 'Empiricist Opposite',
          whyTempting: 'Locke/Berkeley debated Molyneux’s question about isolated senses.',
          refutation: 'Merleau-Ponty explicitly uses cross-sensory unity against classical empiricism’s fragmented sense-data.',
        },
      },
    },
    {
      id: 'phen-q37',
      number: 37,
      tier: 'Advanced',
      topic: 'Sartre: Body for Self vs. Body for Others',
      sourceAnchor: 'Sartre, Being and Nothingness (1943), Part III, Ch. 2 ("The Body")',
      stem: 'In Sartre’s three ontological dimensions of the body in Being and Nothingness, what characterizes the *first* dimension ("the body as being-for-itself")?',
      options: [
        'An anatomical corpse dissected on a medical table',
        'A Cartesian mechanical clock detached from consciousness',
        'My body as stared at and judged by a stranger',
        'The body lived tacitly and transparently as my contingent point of view and instrument of action in the world—surpassed toward tasks rather than noticed as an object (like my eyes seeing the page without seeing themselves)',
      ],
      correctIndex: 3,
      correctExplanation:
        'Sartre distinguishes: (1) body as lived transparently by me (facticity/contingency of my perspective: "consciousness exists its body"); (2) body-for-others (utilized/known as an anatomical object by the Other); and (3) my alienated experience of my body as known by the Other (e.g., embarrassment or medical patienthood).',
      distractorAnalysis: {
        0: {
          trapName: 'Corpse/Dimension-2 Trap',
          whyTempting: 'Anatomical bodies are concrete.',
          refutation: 'The anatomical object-body belongs to the *second* dimension (body-for-others), never my immediate lived first-person embodiment.',
        },
        2: {
          trapName: 'Dimension-3 Confusion',
          whyTempting: 'Sartre’s Look is famous.',
          refutation: 'Feeling judged/seen belongs to the *third* ontological dimension.',
        },
        1: {
          trapName: 'Cartesian Trap',
          whyTempting: 'None.',
          refutation: 'Sartre explicitly insists consciousness *exists* its body rather than piloting a separate machine.',
        },
      },
    },
    {
      id: 'phen-q38',
      number: 38,
      tier: 'Advanced',
      topic: 'Husserl: Passive Synthesis & Association',
      sourceAnchor: 'Husserl, Analyses Concerning Passive and Active Synthesis (1918–1926)',
      stem: 'What does Husserl’s "genetic phenomenology" uncover under the heading of "passive synthesis"?',
      options: [
        'Consciousness sleeping without brain waves',
        'Pre-reflective, automatic perceptual, temporal, and associative structuring (figure-ground grouping, temporal flow, bodily habits) that pre-configures coherent experience *before* active explicit judgment or egoic attention arrives',
        'Chemical photosynthesis inside plant leaves',
        'Deliberate deductive syllogism construction',
      ],
      correctIndex: 1,
      correctExplanation:
        'Moving beyond static structure to temporal genesis, Husserl shows that before the active Ego ever turns to judge "That bird is blue," passive syntheses of time-consciousness, kinesthesia, and sensory similarity have already pre-organized an alluring perceptual field.',
      distractorAnalysis: {
        0: {
          trapName: 'Unconscious Sleep Error',
          whyTempting: '"Passive" sounds inactive/asleep.',
          refutation: 'Passive synthesis is living intentional consciousness operating automatically prior to explicit egoic volition.',
        },
        2: {
          trapName: 'Botanical Wordplay',
          whyTempting: '"Synthesis" appears in photosynthesis.',
          refutation: 'Purely phenomenological meaning-constitution.',
        },
        3: {
          trapName: 'Active-Synthesis Reversal',
          whyTempting: 'Both appear in Husserl’s title.',
          refutation: 'Deliberate judging and predication constitute *active* synthesis, explicitly contrasted with *passive* synthesis.',
        },
      },
    },

    // EXPERT (Q39–Q50)
    {
      id: 'phen-q39',
      number: 39,
      tier: 'Expert',
      topic: 'Husserl’s Noema: West Coast vs. East Coast Interpretations',
      sourceAnchor: 'Dagfinn Føllesdal (1969) & Hubert Dreyfus vs. Robert Sokolowski & John Drummond (1990)',
      stem: 'What is the core interpretive clash between the "West Coast" (Føllesdal, Dreyfus, Smith & McIntyre) and "East Coast" (Sokolowski, Drummond, Zahavi) schools regarding Husserl’s *noema*?',
      options: [
        'West Coast treats the noema as an abstract Fregean *intensional sense/mediator* distinct from the physical object (like a Sinn pointing to referent), whereas East Coast insists the noema IS the transcendent object itself considered strictly in its manner of givenness—avoiding representationalist intermediaries',
        'Whether Husserl wrote in German or French',
        'West Coast argues Husserl was a behaviorist; East Coast argues he was a Cartesian',
        'Whether the noema is located inside the retina',
      ],
      correctIndex: 0,
      correctExplanation:
        'Føllesdal (1969) famously assimilated Husserl’s noema to a generalized Fregean *Sinn* (meaning-entity mediating act and object), inspiring Dreyfus’s cognitivist reading; Drummond and Sokolowski countered that treating the noema as a separate abstract entity re-introduces a representational veil, insisting instead the noema is simply the worldly object *precisely as intended* under epoché.',
      distractorAnalysis: {
        1: {
          trapName: 'Trivial Language Distractor',
          whyTempting: 'None.',
          refutation: 'Husserl wrote in German.',
        },
        2: {
          trapName: 'Mislabeling Error',
          whyTempting: 'Dreyfus critiques cognitivism via Heidegger.',
          refutation: 'Dreyfus actually argued Husserl’s noema-as-Sinn made Husserl a grandfather of representationalist GOFAI—which East Coast scholars reject as a misreading.',
        },
        3: {
          trapName: 'Physiological Reduction',
          whyTempting: 'None.',
          refutation: 'Both schools agree the noema is not a physiological retinal state.',
        },
      },
    },
    {
      id: 'phen-q40',
      number: 40,
      tier: 'Expert',
      topic: 'Derrida’s Early Critique of Husserl’s Voice & Presence',
      sourceAnchor: 'Jacques Derrida, Speech and Phenomena (La Voix et le phénomène, 1967)',
      stem: 'In Speech and Phenomena, how does Jacques Derrida deconstruct Husserl’s distinction in Logical Investigation I between "expression" (Ausdruck) and "indication" (Anzeichen) alongside Husserl’s internal time-consciousness?',
      options: [
        'By proving Husserl never studied time',
        'By claiming Husserl was a Cartesian substance dualist',
        'By adopting logical behaviorism',
        'By showing that Husserl’s pure solitary "living present" (hearing oneself speak in silent interiority) already depends on retention and non-presence—contaminating pure self-present expression with differential "indication" and trace',
      ],
      correctIndex: 3,
      correctExplanation:
        'Husserl tried to isolate pure meaningful "expression" in silent internal monologue from worldly empirical "indication" signs. Derrida shows that even internal self-presence requires *retention* of the just-past within the "now"—introducing non-presence, repeatability (iterability), and temporal deferral into the very heart of Husserl’s living present.',
      distractorAnalysis: {
        0: {
          trapName: 'Historical Error',
          whyTempting: 'None.',
          refutation: 'Derrida builds his critique directly *out of* Husserl’s own 1905–1910 time lectures.',
        },
        2: {
          trapName: 'Analytic Misattribution',
          whyTempting: 'None.',
          refutation: 'Derrida’s method is deconstruction, not behaviorism.',
        },
        1: {
          trapName: 'Cartesian Conflation',
          whyTempting: 'Derrida links Husserl to the metaphysics of presence.',
          refutation: 'Derrida reads Husserl rigorously on transcendental-phenomenological terms rather than crude dualism.',
        },
      },
    },
    {
      id: 'phen-q41',
      number: 41,
      tier: 'Expert',
      topic: 'Naturalizing Phenomenology Debate',
      sourceAnchor: 'Jean Petitot, Francisco Varela et al., Naturalizing Phenomenology (1999); Dan Zahavi (2004, 2013)',
      stem: 'Why do strict Husserlian scholars (like Dan Zahavi) warn that "naturalizing phenomenology" cannot simply mean reducing transcendental constitution to empirical brain-science?',
      options: [
        'Because phenomenologists oppose all scientific funding',
        'Because empirical neuroscience operates *within* the natural attitude, already presupposing an objective spatio-temporal world of brains and scanners—so treating empirical brain science as the ultimate explanation of transcendental constitution begs the very philosophical question phenomenology investigates',
        'Because brain scans show no relation to consciousness',
        'Because Husserl denied human beings have brains',
      ],
      correctIndex: 1,
      correctExplanation:
        'If transcendental phenomenology investigates how objectivity and scientific models themselves get constituted in experience, reducing transcendental subjectivity to an object inside the world (the brain) commits what Husserl called "transcendental psychologism"—leading Zahavi to advocate *mutual enlightenment* between phenomenology and science without reductive naturalism.',
      distractorAnalysis: {
        0: {
          trapName: 'Anti-Science Caricature',
          whyTempting: 'Critiquing naturalism sounds anti-science.',
          refutation: 'Zahavi co-authored The Phenomenological Mind with Gallagher and actively collaborates with neuroscientists and psychiatrists.',
        },
        2: {
          trapName: 'Empirical Denial Error',
          whyTempting: 'None.',
          refutation: 'Phenomenologists fully recognize empirical neural correlates and clinical lesions (e.g., Merleau-Ponty’s Schneider).',
        },
        3: {
          trapName: 'Biological Absurdity',
          whyTempting: 'None.',
          refutation: 'Husserl acknowledges the empirical brain within the natural attitude.',
        },
      },
    },
    {
      id: 'phen-q42',
      number: 42,
      tier: 'Expert',
      topic: 'Heidegger: Truth as Aletheia vs. Correspondence',
      sourceAnchor: 'Heidegger, Being and Time (1927), §44',
      stem: 'In §44 of Being and Time, why does Heidegger argue that propositional correspondence ("judgment matches the thing") cannot be the most primordial essence of truth?',
      options: [
        'Because all scientific statements are false',
        'Because Heidegger endorses coherentism of isolated sentences',
        'Because for an assertion to correspond or fail to correspond to an entity, that entity must already be *uncovered* (aletheia / unconcealment) within Dasein’s disclosed world-horizon—making Dasein’s disclosedness the ontological condition of propositional truth',
        'Because correspondence requires Cartesian pineal interaction',
      ],
      correctIndex: 2,
      correctExplanation:
        'Before I can verify whether "The picture on the wall hangs crookedly" agrees with the picture, the wall, picture, and space of orientation must already be uncovered/disclosed in Dasein’s Being-in-the-world. Hence *aletheia* (unconcealedness) founds correspondence truth rather than abolishing it.',
      distractorAnalysis: {
        0: {
          trapName: 'Relativist Misreading',
          whyTempting: 'Critiquing correspondence sounds like denying objective facts.',
          refutation: 'Heidegger affirms empirical assertions genuinely uncover entities as they are—he asks what deeper ontological openness makes agreement possible.',
        },
        1: {
          trapName: 'Sentence-Coherentism Trap',
          whyTempting: 'Holism enters Being and Time.',
          refutation: 'Heidegger’s truth-as-aletheia is ontological world-disclosure, not coherence among linguistic propositions.',
        },
        3: {
          trapName: 'Cartesian Distractor',
          whyTempting: 'None.',
          refutation: 'Heidegger rejects mental-representation correspondence models precisely to leave Cartesianism behind.',
        },
      },
    },
    {
      id: 'phen-q43',
      number: 43,
      tier: 'Expert',
      topic: 'Husserl: Paradox of Human Subjectivity (Crisis §53)',
      sourceAnchor: 'Husserl, The Crisis of European Sciences (1936), §53',
      stem: 'What is "The Paradox of Human Subjectivity" formulated by Husserl in §53 of The Crisis of European Sciences?',
      options: [
        'Humans enjoy paradoxes in formal logic',
        'Humanity appears simultaneously as *a subject for the world* (constituting all worldly sense transcendentally) AND as *an object in the world* (a fragile embodied creature among billions on Earth)—and how one and the same being can be both',
        'Why two people cannot share the same birthday',
        'Whether computers can pass the Turing Test',
      ],
      correctIndex: 1,
      correctExplanation:
        'Husserl confronts the seeming paradox: every worldly thing—including my own human body and psyche—is constituted by transcendental subjectivity, yet I am manifestly a finite mortal human animal inside that very world. He resolves it via §54 by distinguishing empirical mundane human ego from transcendental intersubjectivity self-objectifying as human.',
      distractorAnalysis: {
        0: {
          trapName: 'Trivialization Trap',
          whyTempting: 'None.',
          refutation: '§53 is a central metaphysical crisis of transcendental philosophy.',
        },
        2: {
          trapName: 'Probability Pun',
          whyTempting: 'None.',
          refutation: 'Unrelated.',
        },
        3: {
          trapName: 'AI Anachronism',
          whyTempting: 'None.',
          refutation: 'Turing’s paper appeared in 1950, after Husserl’s death (1938).',
        },
      },
    },
    {
      id: 'phen-q44',
      number: 44,
      tier: 'Expert',
      topic: 'Sartre vs. Merleau-Ponty on Radical Freedom',
      sourceAnchor: 'Merleau-Ponty, Phenomenology of Perception (1945), Part III, Ch. 3 ("Freedom")',
      stem: 'What crucial correction does Merleau-Ponty press against Sartre’s early existentialist claim in Being and Nothingness that human freedom is absolute and unconditioned by obstacles (since freedom chooses the meaning of the cliff)?',
      options: [
        'Merleau-Ponty argues freedom is always *situated* and sedimented in bodily habits, history, and social class—meaning an obstacle like fatigue or class oppression is not a pure blank canvas for arbitrary choice, because genuine freedom requires real worldly traction and Motives rather than omnipotent detachment',
        'Merleau-Ponty adopts strict Newtonian hard determinism',
        'Merleau-Ponty claims freedom exists only for wealthy citizens',
        'Merleau-Ponty denies consciousness exists',
      ],
      correctIndex: 0,
      correctExplanation:
        'In the final chapter of Phenomenology of Perception, Merleau-Ponty argues that if freedom makes every situation equally free (slave = master internally), freedom collapses into meaningless emptiness; real concrete freedom emerges out of sedimented bodily habits and historical fields ("gearing into" a world we did not create from zero).',
      distractorAnalysis: {
        1: {
          trapName: 'Determinist Overcorrection',
          whyTempting: 'Critiquing absolute freedom sounds determinist.',
          refutation: 'Merleau-Ponty affirms genuine situated freedom while rejecting both absolute voluntarism and causal determinism.',
        },
        2: {
          trapName: 'Class-Exclusive Error',
          whyTempting: 'He discusses working-class consciousness.',
          refutation: 'Merleau-Ponty analyzes concrete structural oppression to show *all* human freedom is bodily and historically situated.',
        },
        3: {
          trapName: 'Eliminativist Misreading',
          whyTempting: 'None.',
          refutation: 'Merleau-Ponty centers lived perceptual consciousness throughout.',
        },
      },
    },
    {
      id: 'phen-q45',
      number: 45,
      tier: 'Expert',
      topic: 'Phenomenology of Psychopathology: Schizophrenia & Ipseity',
      sourceAnchor: 'Josef Parnas, Louis Sass, Dan Zahavi & Shaun Gallagher (2003–2014)',
      stem: 'How have contemporary phenomenologists (Zahavi, Parnas, Sass) applied Husserl’s distinction between minimal self (ipseity) and narrative self to explain core anomalous self-experiences in schizophrenia spectrum disorders?',
      options: [
        'By diagnosing "ipseity disturbance" (diminished pre-reflective "for-me-ness" paired with hyper-reflexivity)—where thoughts or bodily sensations lose their tacit baseline mineness and appear alien ("thought insertion") before any cognitive delusion forms',
        'By claiming schizophrenia is merely forgetting one’s high-school biography',
        'By attributing delusions solely to bad moral faith',
        'By rejecting neurobiology completely',
      ],
      correctIndex: 0,
      correctExplanation:
        'Normally, pre-reflective mineness operates silently in the background. Sass, Parnas, and Zahavi show early schizophrenia involves a disturbance of this basic minimal-self / ipseity layer (EASE interview scale): thoughts feel subtly alien or objectified, triggering compensatory hyper-reflexivity and delusions of alien control.',
      distractorAnalysis: {
        1: {
          trapName: 'Narrative-Only Reduction',
          whyTempting: 'Patients sometimes have identity confusion.',
          refutation: 'Ipseity disturbance targets the *pre-reflective* minimal self layer below narrative autobiography.',
        },
        2: {
          trapName: 'Sartrean Moralizing Error',
          whyTempting: 'Bad faith is a Sartre topic.',
          refutation: 'Clinical psychopathology involves non-voluntary disruption of passive synthesis and ipseity, not moral bad faith.',
        },
        3: {
          trapName: 'Anti-Medical Strawman',
          whyTempting: 'None.',
          refutation: 'Parnas and Sass are leading psychiatric researchers integrating phenomenological interviews with neurocognition.',
        },
      },
    },
    {
      id: 'phen-q46',
      number: 46,
      tier: 'Expert',
      topic: 'Heidegger: Destruktion & Metaphysics of Presence',
      sourceAnchor: 'Heidegger, Being and Time (1927), §6',
      stem: 'What does Heidegger mean by calling for a "destruction" (*Destruktion*) of the history of ontology in §6 of Being and Time?',
      options: [
        'Burning ancient Greek and medieval manuscripts in libraries',
        'Replacing philosophy with mechanical engineering',
        'Proving Plato never existed',
        'Loosening up the hardened, sedimented conceptual tradition (Aristotle through Descartes and Kant) to trace hidden ontological concepts back to the primordial lived experiences out of which they originally arose—especially exposing how Greek *ousia* equated Being with constant *presence*',
      ],
      correctIndex: 3,
      correctExplanation:
        'Heidegger explicitly clarifies (§6) that *Destruktion* is *positive*, not negative demolition: it dismantles inherited layers of academic jargon to uncover the original Greek temporal bias—interpreting Being narrowly via one temporal mode (*ousia/parousia*, constant presence-at-hand)—which later inspired Derrida’s term "deconstruction."',
      distractorAnalysis: {
        0: {
          trapName: 'Vandalism Literalism',
          whyTempting: '"Destruction" sounds violent.',
          refutation: 'Heidegger explicitly states Destruktion aims to appropriate the living origin of tradition positively, not erase history.',
        },
        2: {
          trapName: 'Historical Absurdity',
          whyTempting: 'None.',
          refutation: 'Being and Time opens literally with a quotation from Plato’s Sophist.',
        },
        1: {
          trapName: 'Engineering Distractor',
          whyTempting: 'Heidegger later critiques technology.',
          refutation: 'Destruktion is an ontological-historical method.',
        },
      },
    },
    {
      id: 'phen-q47',
      number: 47,
      tier: 'Expert',
      topic: 'Husserl: Static vs. Genetic vs. Generative Phenomenology',
      sourceAnchor: 'Anthony Steinbock, Home and Beyond (1995); Edmund Husserl (Hua XI, XV)',
      stem: 'How do scholars distinguish Husserl’s "static," "genetic," and "generative" phenomenology?',
      options: [
        'Static studies rocks; genetic studies DNA; generative studies electricity',
        'Static rejects intentionality; genetic embraces behaviorism',
        'Static analyzes invariant act-object correlations at a cross-section (Ideas I); genetic traces the temporal development of passive synthesis, habit, and ego-history within an individual stream; generative examines intersubjective constitution across birth, death, language, and historical generations',
        'Generative phenomenology was invented by Noam Chomsky',
      ],
      correctIndex: 2,
      correctExplanation:
        'Following Steinbock’s classic reconstruction of Husserl’s manuscripts: static phenomenology maps essential structural correlations (e.g., noesis-noema), genetic phenomenology tracks temporal habituality and passive self-constitution within one subject, and generative phenomenology investigates homeworld/alienworld historical transmission across generations.',
      distractorAnalysis: {
        0: {
          trapName: 'Natural Science Wordplay',
          whyTempting: '"Static," "genetic," and "generative" appear in physics/biology.',
          refutation: 'All three denote methodological dimensions of transcendental phenomenological constitution.',
        },
        1: {
          trapName: 'Doctrine Inversion',
          whyTempting: 'None.',
          refutation: 'Intentionality anchors all three phases.',
        },
        3: {
          trapName: 'Chomsky Trap',
          whyTempting: 'Chomsky pioneered "generative grammar."',
          refutation: 'Husserlian generative phenomenology concerns historical-generational constitution (*Generativität*), unrelated to Chomskyan syntax.',
        },
      },
    },
    {
      id: 'phen-q48',
      number: 48,
      tier: 'Expert',
      topic: 'Zahavi & Gallagher: Sense of Agency vs. Sense of Ownership',
      sourceAnchor: 'Shaun Gallagher (2000); Gallagher & Zahavi, The Phenomenological Mind (2008)',
      stem: 'In Gallagher and Zahavi’s phenomenological analysis of bodily movement, what clinical or experimental contrast cleanly separates "sense of ownership" from "sense of agency"?',
      options: [
        'Buying a house versus renting an apartment',
        'Sense of ownership requires legal title deeds',
        'If someone pushes my arm unexpectedly, I experience a *sense of ownership* ("it is MY arm moving") without a *sense of agency* ("I did not initiate/cause the movement"); whereas in anarchic hand or delusions of control, agency and ownership dissociate sharply',
        'Agency and ownership are identical in all voluntary and involuntary actions',
      ],
      correctIndex: 2,
      correctExplanation:
        'Gallagher distinguishes the pre-reflective sense that *I am the one undergoing an experience/movement* (ownership—present even when passively pushed) from the pre-reflective sense that *I am the initiator/author of the action* (agency—present in voluntary action, absent in passive push or disrupted in schizophrenic delusions of alien control).',
      distractorAnalysis: {
        0: {
          trapName: 'Property-Law Literalism',
          whyTempting: '"Ownership" is a legal word.',
          refutation: 'Here ownership refers purely to minimal bodily phenomenology.',
        },
        1: {
          trapName: 'Legalism Trap',
          whyTempting: 'None.',
          refutation: 'Pre-reflective bodily awareness requires zero legal concepts.',
        },
        3: {
          trapName: 'Identity Collapse Trap',
          whyTempting: 'In normal voluntary action, both coincide seamlessly.',
          refutation: 'Passive pushes and clinical syndromes prove they are phenomenologically and neurally dissociable.',
        },
      },
    },
    {
      id: 'phen-q49',
      number: 49,
      tier: 'Expert',
      topic: 'Husserl vs. Heidegger on Intersubjectivity (Einfühlung vs. Mitsein)',
      sourceAnchor: 'Husserl, Cartesian Meditations V (1931) vs. Heidegger, Being and Time §26',
      stem: 'How does Heidegger’s account of *Mitsein* (Being-with) in Being and Time §26 critique the starting point of Husserl’s *Einfühlung* (empathy) in Cartesian Meditations V?',
      options: [
        'Heidegger denies other people exist',
        'Husserl never discussed intersubjectivity',
        'Heidegger claims empathy is purely chemical pheromones',
        'Heidegger argues that trying to bridge from an isolated "sphere of ownness" ego to another ego via analogical pairing/empathy presupposes an artificial solipsistic gap—whereas Dasein is *always already* ontologically Being-with others (even loneliness is a deficient mode of Mitsein)',
      ],
      correctIndex: 3,
      correctExplanation:
        'In §26, Heidegger contends that "empathy" does not first constitute Being-with; rather, empathy itself is only possible *on the basis* of Dasein’s primordial structural Mitsein—shared equipmental worlds already point to others before any solitary ego tries to infer another mind.',
      distractorAnalysis: {
        0: {
          trapName: 'Solipsistic Misattribution',
          whyTempting: 'None.',
          refutation: 'Heidegger affirms Mitsein is co-original with Being-in-the-world.',
        },
        2: {
          trapName: 'Biologism Trap',
          whyTempting: 'None.',
          refutation: 'Mitsein is an ontological existentiale, not olfactory chemistry.',
        },
        1: {
          trapName: 'Historical Error',
          whyTempting: 'Critics call Husserl Cartesian.',
          refutation: 'Husserl wrote three massive volumes (Hua XIII–XV) on intersubjectivity and devoted all of Meditation V to it.',
        },
      },
    },
    {
      id: 'phen-q50',
      number: 50,
      tier: 'Expert',
      topic: 'Zahavi on "For-Me-Ness" and Non-Egological Theories',
      sourceAnchor: 'Dan Zahavi, Subjectivity and Selfhood (2005) & Self and Other (2014)',
      stem: 'When critics like Jesse Prinz or Jay Garfield argue against Dan Zahavi that conscious experiences lack any extra "I-quale" or inner ego-feeling during absorbed flow, how does Zahavi clarify his notion of "for-me-ness"?',
      options: [
        'He concedes experiences have no first-person character',
        'He clarifies that "for-me-ness" is NOT an extra qualitative ingredient or tiny inner object alongside redness or pain (like an ego-quale); rather, it names the *how*—the constitutive first-personal mode of givenness in which experiences are lived rather than merely occurring third-personally',
        'He claims everyone consciously thinks their full name every millisecond',
        'He adopts Hume’s bundle theory eliminating subjectivity',
      ],
      correctIndex: 1,
      correctExplanation:
        'Zahavi stresses that looking for "me-ness" as one extra perceptual object inside experience commits a category error: "for-me-ness" is adverbial/dative—the irreducible first-personal *manifestation* ("how" redness is given to me rather than being an unowned floating fact), wholly consistent with lacking an explicit reflective ego-object.',
      distractorAnalysis: {
        0: {
          trapName: 'Surrender Myth',
          whyTempting: 'Flow states feel selfless.',
          refutation: 'Zahavi defends minimal for-me-ness even during deep absorption, because the experience is still lived first-personally.',
        },
        2: {
          trapName: 'Reflective Caricature',
          whyTempting: 'Critics attack an explicit "I"-thought.',
          refutation: 'Zahavi explicitly distinguishes pre-reflective for-me-ness from conceptual self-reference.',
        },
        3: {
          trapName: 'Humean Collapse',
          whyTempting: 'Both reject a Cartesian peg.',
          refutation: 'Zahavi criticizes Humean no-ownership bundle theories for overlooking the unified dative first-personal character of experience.',
        },
      },
    },
  ],
};

export default phenomenologySuite;
