import type { PhilosophySuite } from '../../types/philosophy';

const suite: PhilosophySuite = {
  id: 'indian-philosophy',
  code: '07',
  title: 'Indian Philosophy',
  subtitle: 'Astika & Nastika Darshanas, Pramana & Moksha Dialectics',
  group: 'Traditions & Schools',
  guideWords: 'NYAYA — MADHYAMAKA',
  summary:
    'Classical Indian philosophy (darśana) comprises rigorous inter-school dialectics spanning Vedic-affirming (āstika) and non-Vedic (nāstika) traditions. Across Nyāya-Vaiśeṣika atomism and logic, Sāṃkhya-Yoga dualism, Pūrva Mīmāṃsā hermeneutics, the rival Vedānta schools (Advaita, Viśiṣṭādvaita, Dvaita), Cārvāka materialism, Jain anekāntavāda, and Buddhist Abhidharma, Madhyamaka, Yogācāra, and Pramāṇavāda, Indian thinkers systematically investigated valid cognition (pramāṇa), causation (satkārya vs. asatkārya), perceptual error (khyātivāda), language, and liberation (mokṣa/nirvāṇa).',
  primarySources: [
    'Bṛhadāraṇyaka, Chāndogya, Kaṭha & Māṇḍūkya Upaniṣads',
    'Bhagavad Gītā',
    'Gautama — Nyāya Sūtra (with Vātsyāyana’s Nyāya Bhāṣya)',
    'Kaṇāda — Vaiśeṣika Sūtra (with Praśastapāda’s Padārthadharmasaṃgraha)',
    'Īśvarakṛṣṇa — Sāṃkhya Kārikā',
    'Patañjali — Yoga Sūtra (with Vyāsa’s Yoga Bhāṣya)',
    'Jaimini — Mīmāṃsā Sūtra; Kumārila Bhaṭṭa — Ślokavārttika',
    'Śaṅkara — Brahmasūtrabhāṣya & Upadeśasāhasrī',
    'Rāmānuja — Śrībhāṣya',
    'Madhva — Brahmasūtrabhāṣya & Tattvasaṃkhyāna',
    'Nāgārjuna — Mūlamadhyamakakārikā (MMK) & Vigrahavyāvartanī',
    'Vasubandhu — Viṃśatikā & Triṃśikā',
    'Diṅnāga — Pramāṇasamuccaya; Dharmakīrti — Pramāṇavārttika & Nyāyabindu',
    'Umāsvāti — Tattvārtha Sūtra; Malliṣeṇa — Syādvādamañjarī',
    'Mādhavācārya — Sarvadarśanasaṃgraha (Cārvāka & Darśana Compendium)',
    'Gaṅgeśa — Tattvacintāmaṇi; Śrīharṣa — Khaṇḍanakhaṇḍakhādya',
  ],
  etymologyLexicon: [
    {
      term: 'Darśana',
      transliteration: 'दर्शन',
      tradition: 'Pan-Indian Philosophy',
      meaning:
        'Literally "seeing" or "vision"; denotes a systematic philosophical worldview aimed at direct transformative insight into reality and freedom from suffering.',
      source: 'Sarvadarśanasaṃgraha; Classical Darśana Literature',
    },
    {
      term: 'Pramāṇa',
      transliteration: 'प्रमाण',
      tradition: 'Indian Epistemology',
      meaning:
        'A reliable instrument or means of valid knowledge (pramā), distinct from the epistemic agent (pramātṛ) and known object (prameya).',
      source: 'Nyāya Sūtra 1.1.3; Pramāṇasamuccaya 1',
    },
    {
      term: 'Satkāryavāda',
      transliteration: 'सत्कार्यवाद',
      tradition: 'Sāṃkhya & Vedānta',
      meaning:
        'The doctrine that the effect pre-exists subtly in its material cause prior to manifestation (pariṇāma in Sāṃkhya, vivarta in Advaita), opposed to Nyāya asatkāryavāda.',
      source: 'Īśvarakṛṣṇa, Sāṃkhya Kārikā 9',
    },
    {
      term: 'Samavāya',
      transliteration: 'समवाय',
      tradition: 'Nyāya-Vaiśeṣika',
      meaning:
        'Inseparable, eternal inherence relation binding substance to its qualities, actions, universals, and composite whole to its parts—unlike separable conjunction (saṃyoga).',
      source: 'Vaiśeṣika Sūtra 7.2.26; Tarkasaṃgraha',
    },
    {
      term: 'Śūnyatā',
      transliteration: 'शून्यता',
      tradition: 'Madhyamaka Buddhism',
      meaning:
        'Emptiness of intrinsic, self-sufficient essence (niḥsvabhāvatā), explicitly equated by Nāgārjuna with dependent origination (pratītyasamutpāda)—not nihilistic non-existence.',
      source: 'Nāgārjuna, Mūlamadhyamakakārikā 24.18',
    },
    {
      term: 'Pratītyasamutpāda',
      transliteration: 'प्रतीत्यसमुत्पाद',
      tradition: 'Buddhism',
      meaning:
        'Dependent co-arising: every conditioned phenomenon arises strictly in dependence upon causes and conditions, lacking independent permanence.',
      source: 'Pāli Nikāyas; Nāgārjuna, MMK 1 & 24',
    },
    {
      term: 'Syādvāda / Anekāntavāda',
      transliteration: 'स्याद्वाद / अनेकान्तवाद',
      tradition: 'Jainism',
      meaning:
        'The ontology of manifoldness (anekāntavāda) paired with conditional sevenfold predication (syādvāda: "from a certain perspective, X is/is not...").',
      source: 'Umāsvāti, Tattvārtha Sūtra; Malliṣeṇa, Syādvādamañjarī',
    },
    {
      term: 'Adhyāsa',
      transliteration: 'अध्यास',
      tradition: 'Advaita Vedānta',
      meaning:
        'Mutual superimposition of the attributes of the non-Self (body-mind) onto the pure Witness-Self (Ātman) and vice versa, root of all empirical error (avidyā).',
      source: 'Śaṅkara, Brahmasūtrabhāṣya (Adhyāsabhāṣya)',
    },
  ],
  progressionLadder: [
    {
      tier: 'Basic',
      focus: 'Map of Āstika and Nāstika schools, basic pramāṇas, and core metaphysics.',
      competency:
        'Classify the six āstika and three nāstika schools by Vedic authority, list Nyāya’s four pramāṇas, Sāṃkhya’s Puruṣa-Prakṛti dualism, Vaiśeṣika padārthas, and the three major Vedānta positions.',
      diagnosticCheck:
        'Can you explain why Sāṃkhya and early Mīmāṃsā are āstika despite being non-theistic, and why Cārvāka admits only pratyakṣa?',
    },
    {
      tier: 'Intermediate',
      focus: 'Causation debates, inference structure, error theories, and Buddhist/Jain epistemologies.',
      competency:
        'Contrast satkāryavāda (pariṇāma vs. vivarta) with ārambhavāda, reconstruct Nyāya’s 5-step syllogism, compare Jain saptabhaṅgī with Buddhist momentariness and Diṅnāga’s svalakṣaṇa/sāmānyalakṣaṇa divide.',
      diagnosticCheck:
        'Can you differentiate Nyāya’s separable saṃyoga from inseparable samavāya, and svataḥ-prāmāṇya from parataḥ-prāmāṇya?',
    },
    {
      tier: 'Advanced',
      focus: 'Khyātivāda (theories of illusion), apoha semantics, catuṣkoṭi, and Vedānta polemics.',
      competency:
        'Distinguish the five classical khyātivāda error theories, analyze Prabhākara vs. Kumārila on sentence meaning, reconstruct Nāgārjuna’s catuṣkoṭi critique of svabhāva, and list Rāmānuja’s objections to Advaita avidyā.',
      diagnosticCheck:
        'Can you explain how Advaita anirvacanīyakhyāti ("indescribable as real or unreal") resolves the rope-snake illusion differently from Nyāya anyathākhyāti?',
    },
    {
      tier: 'Expert',
      focus: 'Navya-Nyāya formalism, Vigrahavyāvartanī regress, Prāsaṅgika vs. Svātantrika, and post-Śaṅkara schisms.',
      competency:
        'Evaluate Gaṅgeśa’s vyāptigraha and Navya-Nyāya absence notation (pratiyogī/anuyogī/avacchedaka), Śrīharṣa’s vitaṇḍā, Nāgārjuna’s critique of foundational pramāṇas, and the Bhāmatī-Vivaraṇa split.',
      diagnosticCheck:
        'Can you explain how Dharmakīrti proves momentariness (kṣaṇikatva) from causal efficacy (arthakriyākāritva), and why Candrakīrti rejects Bhāviveka’s autonomous syllogisms?',
    },
  ],
  coreConcepts: [
    {
      id: 'astika-nastika-pramana',
      name: 'Āstika vs. Nāstika & Pramāṇa Taxonomy',
      tier: 'Basic',
      definition:
        'Schools are classified as āstika or nāstika by acceptance or rejection of Vedic testimony (śabda-pramāṇa), not by belief in a creator God; each school fixes how many pramāṇas yield valid knowledge.',
      mechanism:
        'Cārvāka accepts 1 (pratyakṣa); Vaiśeṣika & Buddhism accept 2 (+ anumāna); Sāṃkhya, Yoga & Jainism accept 3 (+ śabda); Nyāya accepts 4 (+ upamāna); Prābhākara Mīmāṃsā accepts 5 (+ arthāpatti); Bhāṭṭa Mīmāṃsā & Advaita accept 6 (+ anupalabdhi).',
      primarySource: 'Sarvadarśanasaṃgraha; Nyāya Sūtra 1.1.3; Vedānta Paribhāṣā',
      recallAnchor: 'Cārvāka 1 -> Vaiśeṣika/Buddhist 2 -> Sāṃkhya/Jain 3 -> Nyāya 4 -> Prābhākara 5 -> Bhāṭṭa/Advaita 6.',
    },
    {
      id: 'causation-debates',
      name: 'Satkāryavāda vs. Asatkāryavāda (Ārambhavāda)',
      tier: 'Intermediate',
      definition:
        'Rival theories of whether an effect pre-exists in its material cause prior to causal production.',
      mechanism:
        'Nyāya-Vaiśeṣika defends asatkāryavāda (a pot is a brand-new composite whole created in threads/clay); Sāṃkhya defends pariṇāma-vāda (real transformation of pre-existing potential); Advaita defends vivarta-vāda (apparent superimposition without real modification of Brahman).',
      primarySource: 'Sāṃkhya Kārikā 9; Nyāya Bhāṣya; Brahmasūtrabhāṣya 2.1.14',
      recallAnchor: 'Asatkārya (new creation) vs. Pariṇāma (real milk->curd) vs. Vivarta (rope->snake).',
    },
    {
      id: 'khyativada-illusion',
      name: 'Khyātivāda (Five Theories of Perceptual Error)',
      tier: 'Advanced',
      definition:
        'Systematic Indian accounts of what appears in misperception (e.g., mistaking mother-of-pearl for silver or rope for snake).',
      mechanism:
        'Nyāya anyathākhyāti (misattributing real silver remembered elsewhere); Prābhākara akhyāti (non-discrimination between perception and memory); Yogācāra ātmakhyāti (mental form projected externally); Mādhyamika asatkhyāti (unreal appearing); Advaita anirvacanīyakhyāti (temporary appearance neither sat nor asat).',
      primarySource: 'Śaṅkara, Adhyāsabhāṣya; Jayanta Bhaṭṭa, Nyāyamañjarī',
      recallAnchor: 'Nyāya = elsewhere real; Prabhākara = non-discrimination; Advaita = anirvacanīya.',
    },
    {
      id: 'nagarjuna-sunyata',
      name: 'Nāgārjuna’s Śūnyatā & Two Truths',
      tier: 'Intermediate',
      definition:
        'All phenomena lack intrinsic self-existence (svabhāva) because they arise dependently, framed via conventional truth (saṃvṛti) and ultimate truth (paramārtha).',
      mechanism:
        'Using prasaṅga (reductio ad absurdum) and the fourfold negation (catuṣkoṭi), Nāgārjuna dismantles independent causation, motion, and selfhood without positing an underlying nihilistic void.',
      primarySource: 'Nāgārjuna, Mūlamadhyamakakārikā 1, 24.18–19',
      recallAnchor: 'Dependent origination = Emptiness = Middle Way; no svabhāva anywhere.',
    },
    {
      id: 'dinnaga-dharmakirti-pramana',
      name: 'Buddhist Pramāṇavāda: Svalakṣaṇa & Apoha',
      tier: 'Advanced',
      definition:
        'Diṅnāga and Dharmakīrti divide reality and cognition sharply between non-conceptual perception of momentary particulars and conceptual inference over constructed universals.',
      mechanism:
        'Perception (pratyakṣa) is strictly free of conceptual construction (kalpanāpoḍha) and grasps unique, causally efficacious particulars (svalakṣaṇa); words and concepts denote by double exclusion (apoha: "not non-cow") rather than real Nyāya universals.',
      primarySource: 'Diṅnāga, Pramāṇasamuccaya 1 & 5; Dharmakīrti, Nyāyabindu 1',
      recallAnchor: 'Pratyakṣa = svalakṣaṇa (bare particular); Anumāna/Word = sāmānya via apoha (exclusion).',
    },
    {
      id: 'vedanta-triad',
      name: 'Vedānta Triad: Advaita, Viśiṣṭādvaita & Dvaita',
      tier: 'Basic',
      definition:
        'Three competing interpretations of Upaniṣadic non-dual statements ("Tat tvam asi") on the relation among Brahman, jīva (individual self), and jagat (world).',
      mechanism:
        'Śaṅkara’s Advaita teaches non-dual identity (jīva = Brahman, world as vyāvahārika mithyā); Rāmānuja’s Viśiṣṭādvaita holds qualified non-dualism (cit and acit are real modes/body of Viṣṇu-Brahman); Madhva’s Dvaita asserts five eternal real differences (pañca-bheda).',
      primarySource: 'Brahmasūtrabhāṣyas of Śaṅkara, Rāmānuja (Śrībhāṣya), and Madhva',
      recallAnchor: 'Advaita = strict identity; Viśiṣṭādvaita = body-soul organic unity; Dvaita = 5 eternal differences.',
    },
    {
      id: 'jain-anekanta-syadvada',
      name: 'Jain Anekāntavāda, Nayavāda & Syādvāda',
      tier: 'Intermediate',
      definition:
        'Reality possesses infinite facets (anekānta), partially grasped by perspectival standpoints (nayas) and articulated via sevenfold conditional predication (saptabhaṅgī).',
      mechanism:
        'Prefixing "syāt" ("in a certain respect") prevents dogmatic one-sided absolutism (ekānta): a substance is eternal in substance-hood yet impermanent in changing modes.',
      primarySource: 'Umāsvāti, Tattvārtha Sūtra 5.30; Malliṣeṇa, Syādvādamañjarī',
      recallAnchor: 'Reality = many-sided (anekānta); Speech = qualified by "syāt" (7-fold logic).',
    },
  ],
  conceptualChains: [
    {
      id: 'chain-causation-ontology',
      title: 'The Indian Causation & Ontology Dialectic',
      arcSummary:
        'Follows how views on whether the effect pre-exists in the cause drive radical divergences in metaphysics from Nyāya realism to Advaita non-dualism.',
      steps: [
        {
          stepNumber: 1,
          label: 'New Origination (Ārambhavāda / Asatkāryavāda)',
          thinkerOrText: 'Nyāya-Vaiśeṣika (Kaṇāda & Gautama)',
          claim: 'An effect (pot/cloth) did not exist before production; it is a real new whole inhering (samavāya) in its constituent parts.',
          transitionWhy: 'Sāṃkhya objects that if the non-existent could arise, oil could be pressed from sand.',
        },
        {
          stepNumber: 2,
          label: 'Real Transformation (Pariṇāma-Satkāryavāda)',
          thinkerOrText: 'Īśvarakṛṣṇa, Sāṃkhya Kārikā 9',
          claim: 'The effect pre-exists potentially in the material cause (Prakṛti) and merely manifests via reorganization of the three guṇas.',
          transitionWhy: 'Advaitins object that a changeless, partless Ultimate (Brahman) cannot undergo real modification (pariṇāma).',
        },
        {
          stepNumber: 3,
          label: 'Apparent Manifestation (Vivartavāda)',
          thinkerOrText: 'Śaṅkara, Brahmasūtrabhāṣya 2.1.14',
          claim: 'Satkāryavāda holds strictly of the substratum: clay alone is real, while pot-forms are nominal appearances (vācārambhaṇa) superimposed by avidyā.',
          transitionWhy: 'Madhyamaka pushes even further, dismantling *any* intrinsic causal nature (svabhāva).',
        },
        {
          stepNumber: 4,
          label: 'Emptiness of Inherent Causation',
          thinkerOrText: 'Nāgārjuna, MMK 1.1',
          claim: 'Things arise neither from self (satkārya), other (asatkārya), both, nor without cause—exposing dependent origination (śūnyatā).',
          transitionWhy: 'Completes the dialectic from pluralist substance realism to anti-essentialist middle way.',
        },
      ],
    },
    {
      id: 'chain-buddhist-epistemology',
      title: 'From Abhidharma Atomism to Pramāṇavāda & Madhyamaka',
      arcSummary:
        'Traces the evolution of Buddhist metaphysics and logic from dharmas and mind-only to Dharmakīrti’s momentariness and Nāgārjuna’s anti-foundationalism.',
      steps: [
        {
          stepNumber: 1,
          label: 'No-Self & Momentary Dharmas',
          thinkerOrText: 'Early Buddhism & Abhidharma',
          claim: 'Persons reduce to five aggregates (pañcaskandha); composite wholes are conventional, while momentary dharmas are ultimately real.',
          transitionWhy: 'Mahāyāna critiques Abhidharma for retaining intrinsic essence (svabhāva) at the level of atomic dharmas.',
        },
        {
          stepNumber: 2,
          label: 'Universal Emptiness & No Foundational Pramāṇa',
          thinkerOrText: 'Nāgārjuna, MMK & Vigrahavyāvartanī',
          claim: 'Even dharmas and pramāṇas lack svabhāva; epistemic instruments and their objects co-depend like fire and light.',
          transitionWhy: 'Prompts later Yogācāra-Sautrāntika logicians to craft an anti-realist yet rigorous logic.',
        },
        {
          stepNumber: 3,
          label: 'Storehouse Consciousness & Mind-Only',
          thinkerOrText: 'Vasubandhu, Viṃśatikā & Triṃśikā',
          claim: 'External matter is incoherent; experience unfolds from ripening karmic seeds within ālayavijñāna without subject-object duality.',
          transitionWhy: 'Sets the stage for Diṅnāga’s systematic epistemology.',
        },
        {
          stepNumber: 4,
          label: 'Svalakṣaṇa, Causal Efficacy & Apoha',
          thinkerOrText: 'Diṅnāga & Dharmakīrti',
          claim: 'Only momentary particulars (svalakṣaṇa) possess causal efficacy (arthakriyā); conceptual universals are mental constructions operating via exclusion (apoha).',
          transitionWhy: 'Supplies Indian philosophy’s sharpest nominalist challenge to Nyāya-Mīmāṃsā realism.',
        },
      ],
    },
    {
      id: 'chain-vedanta-dialectics',
      title: 'The Vedānta Liberation Dialectic (Śaṅkara -> Rāmānuja -> Madhva)',
      arcSummary:
        'Follows how successive Vedānta ācāryas fought over the grammar of "Tat tvam asi," the ontological status of avidyā, and the meaning of bhakti and mokṣa.',
      steps: [
        {
          stepNumber: 1,
          label: 'Non-Dual Identity via Adhyāsa Critique',
          thinkerOrText: 'Śaṅkara, Brahmasūtrabhāṣya',
          claim: 'Brahman is nirguṇa, non-dual consciousness; plurality is empirical (vyāvahārika) superimposition dissolved solely by jñāna.',
          transitionWhy: 'Raises the sharp puzzle: where does cosmic ignorance (avidyā) reside if Brahman is pure light?',
        },
        {
          stepNumber: 2,
          label: 'Seven Objections & Qualified Non-Dualism',
          thinkerOrText: 'Rāmānuja, Śrībhāṣya (Saptavidha-anupapatti)',
          claim: 'Avidyā cannot reside in Brahman or illusory jīva without circularity; cit and acit form the real inseparable body (śarīra) of Saguṇa Brahman.',
          transitionWhy: 'Preserves devotion (bhakti) and real difference within organic unity, yet retains internal substance-attribute identity.',
        },
        {
          stepNumber: 3,
          label: 'Five Eternal Differences (Pañca-bheda)',
          thinkerOrText: 'Madhva, Tattvasaṃkhyāna & Nyāyāmṛta tradition',
          claim: 'Difference (bheda) is foundational to the very essence of things (svabhāva): God, souls, and matter remain eternally distinct even in mokṣa.',
          transitionWhy: 'Ignites centuries of dialectic culminating in Vyāsatīrtha’s Nyāyāmṛta and Madhusūdana Sarasvatī’s Advaitasiddhi.',
        },
      ],
    },
  ],
  argumentReconstructions: [
    {
      id: 'arg-samkhya-purusa',
      title: 'Sāṃkhya’s Composite-Teleology Proof for Puruṣa',
      proponent: 'Īśvarakṛṣṇa',
      sourceWork: 'Sāṃkhya Kārikā 17',
      premises: [
        'P1: Every composite physical/mental aggregate exists for the sake of another (saṅghātaparārthatvāt)—just as a bed or chair serves a sleeper/sitter.',
        'P2: The evolving mind-body complex (buddhi, ahaṃkāra, manas, sense organs, gross elements) is a composite aggregate of the three guṇas (triguṇātmaka).',
        'P3: To avoid infinite regress, that for whose sake the composite Prakṛti evolves and is experienced must itself be non-composite, non-guṇa, pure witnessing consciousness.',
      ],
      conclusion: 'Therefore, Puruṣa (pure witnessing spirit distinct from Prakṛti) exists.',
      classicObjection:
        'Cārvākas and Buddhists object that composite entities (like eyes or organic wholes) function for other bodily parts or biological survival without needing an immaterial witness.',
      counterReply:
        'Vācaspati Miśra (Sāṃkhyatattvakaumudī) replies that insentient guṇa-aggregates can never explain first-person intentional awareness ("for whom" pleasure/pain appears as unified experience).',
    },
    {
      id: 'arg-nagarjuna-causation',
      title: 'Nāgārjuna’s Catuṣkoṭi Critique of Inherent Causation',
      proponent: 'Nāgārjuna',
      sourceWork: 'Mūlamadhyamakakārikā 1.1–3',
      premises: [
        'P1: If any entity possessed intrinsic self-nature (svabhāva), its arising would occur in one of four ways: from itself (svataḥ), from another (parataḥ), from both, or without a cause.',
        'P2: Nothing can arise from itself (since what already exists need not arise, and self-production yields endless duplication).',
        'P3: Nothing with independent svabhāva can arise from something wholly other (since genuine causal relation presupposes mutual dependence, contradicting independent otherness).',
        'P4: Arising from both fails by combining both defects; arising without cause makes everything pop up anywhere anytime.',
      ],
      conclusion: 'Therefore, no phenomenon arises with intrinsic svabhāva; all causal production is empty (śūnya) and merely conventionally interdependent.',
      classicObjection:
        'Nyāya realists object that if emptiness itself undermines every proof, Nāgārjuna’s own argument lacks valid epistemic force.',
      counterReply:
        'Nāgārjuna replies (Vigrahavyāvartanī 29) that having no thesis of intrinsic essence (pratijñā) avoids self-refutation: his arguments operate conventionally like an illusion dispelling another illusion.',
    },
    {
      id: 'arg-dharmakirti-momentariness',
      title: 'Dharmakīrti’s Proof of Momentariness from Causal Efficacy',
      proponent: 'Dharmakīrti / Ratnakīrti',
      sourceWork: 'Pramāṇavārttika; Kṣaṇabhaṅgasiddhi',
      premises: [
        'P1: Whatever exists is causally efficacious (sat = arthakriyākāri); what cannot produce any effect (like a sky-flower) is unreal.',
        'P2: A supposedly permanent, unchanging entity E must produce its effect either all at once (simultaneously) or successively.',
        'P3: If E produces its effects all at once at t1, what does E do at t2? If powerless at t2, it lacks efficacy then (contradicting permanence); if still possessing identical potency, it must keep repeating t1’s effect endlessly.',
        'P4: If E waits for auxiliary conditions to act successively, then E+conditions differs from E alone, meaning E changed—contradicting its permanence.',
      ],
      conclusion: 'Therefore, every real existent is strictly momentary (kṣaṇika), perishing the instant after arising.',
      classicObjection:
        'Nyāya-Vaiśeṣika realists (Udayana) reply that permanent causes possess constant intrinsic potency that awaits external auxiliary causes (sahakāri-pratyaya) without undergoing internal essence-change.',
      counterReply:
        'Buddhists counter that an "unmodified" cause that makes zero difference until auxiliaries arrive adds nothing to the auxiliaries themselves—rendering enduring substance causally redundant.',
    },
    {
      id: 'arg-mimamsa-svatah',
      title: 'Mīmāṃsā’s Svataḥ-Prāmāṇya (Intrinsic Validity) Regress Argument',
      proponent: 'Kumārila Bhaṭṭa / Prabhākara',
      sourceWork: 'Ślokavārttika (Codanā Sūtra)',
      premises: [
        'P1: Nyāya claims every cognition needs external verification (parataḥ-prāmāṇya)—such as successful practical action (saṃvādi-pravṛtti)—to be known as valid.',
        'P2: But the verifying cognition ("this action succeeded") is itself just another cognition.',
        'P3: If *that* verifying cognition also requires a further external check, an infinite regress (anavasthā) ensues, rendering knowledge impossible.',
      ],
      conclusion: 'Therefore, all cognitions must be presumed intrinsically valid (svataḥ-prāmāṇya) by default, needing external evidence only for falsification (apramāṇya) when contradicted or defective.',
      classicObjection:
        'Nyāya (Udayana, Gaṅgeśa) replies that familiar cognitions (abhyāsadaśāpanna) don’t trigger infinite checking in practice, and intrinsic validity cannot explain why mere subjective certainty fails in optical illusions.',
      counterReply:
        'Mīmāṃsā maintains that error is explained externally by causal defects (doṣa) or sublating cognitions (bādhaka)—preserving default cognitive entitlement without foundational regress.',
    },
  ],
  operationalAnalysis: {
    title: 'Classical Indian Vāda (Dialectical Debate) & Darśana Audit Protocol',
    purpose:
      'A step-by-step method grounded in Nyāya and Buddhist Pramāṇavāda for evaluating any classical Indian philosophical thesis without conflating epistemic levels.',
    steps: [
      {
        phase: '1. Pramāṇa Eligibility Check',
        operation:
          'Identify which means of valid cognition (pratyakṣa, anumāna, upamāna, śabda, arthāpatti, anupalabdhi) the school admits and whether the thesis stays within its sanctioned epistemic scope.',
        edgeCaseFailure:
          'Invoking Vedic śabda against a Cārvāka or Buddhist opponent in debate—which commits an illicit appeal to an unaccepted pramāṇa.',
      },
      {
        phase: '2. Truth-Level & Perspective Stratification',
        operation:
          'Distinguish empirical/conventional discourse (vyāvahārika / saṃvṛti) from ultimate analysis (pāramārthika / paramārtha), or identify the relevant Jain standpoint (naya / syāt).',
        edgeCaseFailure:
          'Treating Śaṅkara’s empirical realism against Yogācāra (in BSBh 2.2.28) as contradicting his ultimate pāramārthika non-dualism.',
      },
      {
        phase: '3. Hetvābhāsa & Vyāpti Audit',
        operation:
          'Inspect any formal inference (pakṣa, sādhya, hetu, dṛṣṭānta) for invariable concomitance (vyāpti) and absence of fallacies (savyabhicāra, viruddha, asiddha, satpratipakṣa, bādhita).',
        edgeCaseFailure:
          'Offering a counter-example-ridden reason or relying on an unestablished locus (āśrayāsiddha, e.g., "sky-lotus is fragrant").',
      },
      {
        phase: '4. Ontological Category & Causation Alignment',
        operation:
          'Verify whether the argument presupposes substance-attribute realism (samavāya/dravyādi), momentary flux (kṣaṇikatva), or guṇa-evolution (satkāryavāda).',
        edgeCaseFailure:
          'Assuming "self" (ātman) means a composite ego-personality (ahaṃkāra) when analyzing Sāṃkhya Puruṣa or Advaita Sākṣin.',
      },
    ],
    workedCase: {
      scenario:
        'In a classical debate, a Nyāya scholar claims: "The world must have an intelligent creator (Īśvara) because it has the nature of an effect (kāryatva), like a clay pot." A Mīmāṃsaka and a Buddhist respond.',
      diagnosis:
        'Step 1 notes Nyāya uses anumāna rather than mere scripture. Step 3 audits the hetu "kāryatva": the Buddhist flags āśrayāsiddha/vyāptiasiddha—pots are produced by embodied agents with physical limbs, whereas an unembodied Īśvara violates the concomitance observed in the dṛṣṭānta (unless Īśvara’s causality is shown differently), and the Mīmāṃsaka adds that mountains lack the specific "artifact-arrangement" (saṃniveśa-viśeṣa) seen in pots.',
    },
  },
  wisdomOutline: [
    'Āstika vs. Nāstika tracks allegiance to Vedic testimony (śabda), NOT belief in a personal creator God (Sāṃkhya and early Mīmāṃsā are āstika yet non-theistic).',
    'Nyāya-Vaiśeṣika builds a pluralist world of 7 padārthas glued by samavāya (inherence) and defends asatkāryavāda (new creation of wholes).',
    'Sāṃkhya separates silent, unchanging witness-consciousness (Puruṣa) from active, unconscious three-guṇa matter-mind (Prakṛti).',
    'Pūrva Mīmāṃsā defends intrinsic validity of cognition (svataḥ-prāmāṇya) and the authorless eternality of the Veda (apauruṣeyatva).',
    'Advaita, Viśiṣṭādvaita, and Dvaita represent strict non-dualism (mithyā world), organic body-soul qualified non-dualism, and fivefold eternal dualism.',
    'Nāgārjuna equates dependent origination (pratītyasamutpāda) with emptiness (śūnyatā), dismantling svabhāva via catuṣkoṭi without embracing nihilism.',
    'Diṅnāga & Dharmakīrti split cognition cleanly: perception grasps non-conceptual momentary particulars (svalakṣaṇa), while language/inference trades in exclusion-built universals (apoha).',
  ],
  connectionsAndPatterns: {
    recurringPatterns: [
      {
        name: 'Epistemology Dictating Ontology',
        mechanics:
          'Across Indian schools, accepting or restricting pramāṇas directly shapes metaphysics: Cārvāka admits only pratyakṣa -> materialism; Diṅnāga restricts pratyakṣa to bare particulars -> nominalism/momentariness; Nyāya admits perceptual universals -> realist padārthas.',
      },
      {
        name: 'Two-Tiered Truth Stratification',
        mechanics:
          'Both Madhyamaka (saṃvṛti vs. paramārtha) and Advaita (vyāvahārika vs. pāramārthika) preserve everyday logic, science, and moral agency at the empirical level while asserting radical deconstruction or non-duality at the ultimate level.',
      },
      {
        name: 'Self-Luminosity vs. Other-Luminosity of Cognition (Svaprakāśa vs. Paraprakāśa)',
        mechanics:
          'Advaita, Prabhākara, and Yogācāra hold cognition illuminates itself simultaneously with its object (like a lamp), whereas Nyāya and Bhāṭṭa Mīmāṃsā hold cognition is known only via a subsequent cognition (anuvyavasāya) or inference (jñātatā).',
      },
    ],
    crossConnections: [
      {
        targetSuiteId: 'logic',
        targetSuiteTitle: 'Logic & Hetuvidya',
        bridgeConcept: 'Pañcāvayava, Vyāpti & Trairūpya',
        structuralParallel:
          'Nyāya’s 5-membered inference, Navya-Nyāya’s limitor formalism, and Dharmakīrti’s three-condition hetu (trairūpya) constitute the formal logical core of classical Indian debate.',
      },
      {
        targetSuiteId: 'epistemology',
        targetSuiteTitle: 'Epistemology',
        bridgeConcept: 'Svataḥ-prāmāṇya vs. Parataḥ-prāmāṇya & Foundational Regress',
        structuralParallel:
          'Mīmāṃsā vs. Nyāya on intrinsic vs. extrinsic justification directly parallels contemporary phenomenal conservatism / dogmatism vs. externalist reliabilism.',
      },
      {
        targetSuiteId: 'aesthetics',
        targetSuiteTitle: 'Aesthetics',
        bridgeConcept: 'Śabda-Śakti, Dhvani & Kashmir Śaiva Rasa',
        structuralParallel:
          'Abhinavagupta’s aesthetic theory of rasāsvāda and Ānandavardhana’s vyañjanā grow directly out of Indian debates over śabda-pramāṇa and Advaita/Śaiva consciousness.',
      },
      {
        targetSuiteId: 'metaphysics',
        targetSuiteTitle: 'Metaphysics',
        bridgeConcept: 'Universals, Mereology & Persistence',
        structuralParallel:
          'Nyāya’s whole-part ontology (avayavin) vs. Buddhist reductionism and apoha parallels Western debates over mereological realism, nominalism, and perdurantism.',
      },
    ],
  },
  keyDistractors: [
    {
      id: 'dist-astika-theism',
      trapName: 'Āstika = Theistic Confusion',
      confusedPair: 'Āstika (Vedic authority) vs. Āstika as "belief in a creator God (Īśvara)"',
      whySmartLearnersFallForIt:
        'In modern Hindi and vernacular usage, "āstika" means a believer in God and "nāstika" means an atheist.',
      exactDistinction:
        'In classical Indian doxography (e.g., Manu, Mādhava), āstika means accepting the epistemic authority of the Vedas—which includes non-theistic classical Sāṃkhya and atheistic Pūrva Mīmāṃsā, while excluding Buddhists and Jains.',
    },
    {
      id: 'dist-sunyata-nihilism',
      trapName: 'Śūnyatā as Nothingness',
      confusedPair: 'Madhyamaka śūnyatā (emptiness of intrinsic essence) vs. sheer non-existence (abhāva/ucchedavāda)',
      whySmartLearnersFallForIt:
        'The Sanskrit word śūnya also denotes zero or empty space, tempting readers to read Nāgārjuna as a metaphysical nihilist.',
      exactDistinction:
        'Nāgārjuna explicitly warns (MMK 24.18) that emptiness means dependent origination (pratītyasamutpāda) and rejects nihilism (ucchedavāda) just as fiercely as eternalism (śāśvatavāda).',
    },
    {
      id: 'dist-advaita-solipsism',
      trapName: 'Advaita Mithyā as Non-Existence',
      confusedPair: 'Advaita mithyātva (dependent/sublatable appearance) vs. utter non-existence (asat / tuccha)',
      whySmartLearnersFallForIt:
        'Popular summaries translate "jagan mithyā" as "the world is an illusion / does not exist."',
      exactDistinction:
        'Śaṅkara carefully separates the unreal (asat, like a rabbit’s horn), empirical reality (vyāvahārika, pragmatically coherent until Brahman-knowledge), and ultimate reality (pāramārthika).',
    },
    {
      id: 'dist-samkhya-purusa-mind',
      trapName: 'Puruṣa Conflated with Buddhi/Mind',
      confusedPair: 'Sāṃkhya Puruṣa (non-active witness) vs. Buddhi/Manas (evolving Prakṛti)',
      whySmartLearnersFallForIt:
        'Western Cartesian dualism places thinking, willing, and feeling inside immaterial mind.',
      exactDistinction:
        'In Sāṃkhya, intellect (buddhi), ego (ahaṃkāra), and mind (manas) all belong to material Prakṛti; Puruṣa is pure contentless witnessing consciousness that does not act or evolve.',
    },
    {
      id: 'dist-jain-relativism',
      trapName: 'Syādvāda as Anything-Goes Skepticism',
      confusedPair: 'Jain Syādvāda ("conditional upon perspective") vs. Protagorean relativism or agnostic doubt',
      whySmartLearnersFallForIt:
        '"Syāt" resembles "perhaps/maybe" (saṃśaya) in ordinary Sanskrit.',
      exactDistinction:
        'Jain logicians explicitly distinguish syāt (determinate assertion relative to a specified substance, place, time, and mode) from skeptical doubt; every standpoint yields objective, falsifiable truth within its parameter.',
    },
  ],
  questions: [
    // ================= BASIC (Q1 - Q12) =================
    {
      id: 'ind-q01',
      number: 1,
      tier: 'Basic',
      topic: 'Āstika vs. Nāstika Classification',
      sourceAnchor: 'Mādhavācārya, Sarvadarśanasaṃgraha; Classical Darśana Taxonomy',
      stem: 'What criterion classically divides Indian philosophical schools into āstika ("orthodox") and nāstika ("heterodox")?',
      options: [
        'Acceptance or rejection of the epistemic authority of the Vedas (śabda-pramāṇa)',
        'Belief in a personal creator deity (Īśvara)',
        'Practice of vegetarianism and non-violence (ahiṃsā)',
        'Use of Sanskrit rather than Pāli or Prākrit',
      ],
      correctIndex: 0,
      correctExplanation:
        'In classical Indian doxography, the six āstika schools (Nyāya, Vaiśeṣika, Sāṃkhya, Yoga, Mīmāṃsā, Vedānta) accept the authority of the Vedas—even though classical Sāṃkhya and early Mīmāṃsā are non-theistic—whereas Cārvāka, Jainism, and Buddhism reject Vedic authority.',
      distractorAnalysis: {
        1: {
          trapName: 'Modern Vernacular Shift',
          whyTempting: 'In modern Indian languages, āstika means "theist."',
          refutation: 'Classical Sāṃkhya (nirīśvara) and Pūrva Mīmāṃsā reject a creator God yet remain unambiguously āstika.',
        },
        2: {
          trapName: 'Ethical Practice Confusion',
          whyTempting: 'Jainism and Buddhism emphasize ahiṃsā strongly.',
          refutation: 'Ahiṃsā is shared across both āstika (Yoga, Vedānta) and nāstika (Jain, Buddhist) schools.',
        },
        3: {
          trapName: 'Linguistic Myth',
          whyTempting: 'Early Buddhist and Jain canons used Pāli and Prākrit.',
          refutation: 'Major nāstika masters (Nāgārjuna, Diṅnāga, Dharmakīrti, Umāsvāti) wrote towering classics in Sanskrit.',
        },
      },
    },
    {
      id: 'ind-q02',
      number: 2,
      tier: 'Basic',
      topic: 'Cārvāka Epistemology & Materialism',
      sourceAnchor: 'Mādhavācārya, Sarvadarśanasaṃgraha (Ch. 1: Cārvāka)',
      stem: 'Which single pramāṇa (means of valid knowledge) does the Cārvāka / Lokāyata materialist school accept, and which classical element does it reject?',
      options: [
        'Direct perception (pratyakṣa) only; rejects ether/space (ākāśa) as imperceptible, admitting four elements (earth, water, fire, air)',
        'Inference (anumāna) only; rejects earth (pṛthivī)',
        'Verbal testimony (śabda) only; rejects fire (tejas)',
        'Perception and comparison; rejects water (ap)',
      ],
      correctIndex: 0,
      correctExplanation:
        'Cārvāka accepts pratyakṣa (perception) alone, rejecting anumāna (due to the problem of establishing universal concomitance vyāpti) and śabda; accordingly, it admits only the four perceptible mahābhūtas (earth, water, fire, air), excluding invisible ākāśa.',
      distractorAnalysis: {
        1: {
          trapName: 'Epistemic Inversion',
          whyTempting: 'Cārvāka famously debates inference.',
          refutation: 'Cārvāka *criticizes* inference because unperceived universal concomitance cannot be guaranteed.',
        },
        2: {
          trapName: 'Scriptural Irony',
          whyTempting: 'Bṛhaspati sūtras are cited as foundational.',
          refutation: 'Cārvāka notoriously ridicules Vedic testimony as priestcraft.',
        },
        3: {
          trapName: 'Nyāya Hybrid Error',
          whyTempting: 'Upamāna is a distinct Nyāya pramāṇa.',
          refutation: 'Cārvāka strictly restricts valid pramāṇa to pratyakṣa.',
        },
      },
    },
    {
      id: 'ind-q03',
      number: 3,
      tier: 'Basic',
      topic: 'Nyāya’s Four Pramāṇas',
      sourceAnchor: 'Gautama, Nyāya Sūtra 1.1.3',
      stem: 'Which four means of valid knowledge (pramāṇas) are recognized in classical Nyāya?',
      options: [
        'Perception (pratyakṣa), inference (anumāna), comparison/analogy (upamāna), and verbal testimony (śabda)',
        'Perception, postulation (arthāpatti), non-apprehension (anupalabdhi), and intuition',
        'Sense-data, memory (smṛti), dream, and doubt',
        'Inference, revelation, logic, and meditation',
      ],
      correctIndex: 0,
      correctExplanation:
        'Nyāya Sūtra 1.1.3 explicitly enumerates four pramāṇas: pratyakṣa (perception), anumāna (inference), upamāna (comparison, e.g., identifying a gavaya wild ox from similarity to a cow), and śabda (trustworthy testimony).',
      distractorAnalysis: {
        1: {
          trapName: 'Bhāṭṭa Mīmāṃsā Addition',
          whyTempting: 'Arthāpatti and anupalabdhi are genuine pramāṇas in Advaita and Bhāṭṭa Mīmāṃsā.',
          refutation: 'Nyāya reduces arthāpatti to inference and anupalabdhi to perception of absence, admitting only four pramāṇas.',
        },
        2: {
          trapName: 'Non-Pramāṇa Cognitive States',
          whyTempting: 'Memory and doubt appear in Nyāya psychology.',
          refutation: 'Nyāya expressly excludes smṛti (memory) and saṃśaya (doubt) from pramāṇas.',
        },
        3: {
          trapName: 'Informal Western List',
          whyTempting: 'Meditation is central to Yoga.',
          refutation: 'These are not the canonical Sanskrit technical quartet of Nyāya Sūtra 1.1.3.',
        },
      },
    },
    {
      id: 'ind-q04',
      number: 4,
      tier: 'Basic',
      topic: 'Vaiśeṣika Categories (Padārthas)',
      sourceAnchor: 'Kaṇāda, Vaiśeṣika Sūtra 1.1.4; Tarkasaṃgraha',
      stem: 'Which list accurately gives the seven ontological categories (padārthas) of later Vaiśeṣika realism?',
      options: [
        'Puruṣa, Prakṛti, Buddhi, Ahaṃkāra, Manas, Indriya, Tanmātra',
        'Form, feeling, perception, volition, consciousness, space, nirvāṇa',
        'Substance (dravya), quality (guṇa), action (karma), universal (sāmānya), particularity (viśeṣa), inherence (samavāya), and absence (abhāva)',
        'Brahman, Īśvara, Jīva, Māyā, Avidyā, Karma, Mokṣa',
      ],
      correctIndex: 2,
      correctExplanation:
        'Kaṇāda identified six positive categories (dravya, guṇa, karma, sāmānya, viśeṣa, samavāya), to which later Vaiśeṣika-Nyāya commentators formally added the seventh category, non-existence/absence (abhāva).',
      distractorAnalysis: {
        0: {
          trapName: 'Sāṃkhya Tattvas Swap',
          whyTempting: 'Sāṃkhya’s 25 tattvas are another major ontological catalog.',
          refutation: 'Those belong to Sāṃkhya evolution, not Vaiśeṣika padārthas.',
        },
        1: {
          trapName: 'Buddhist Skandhas Mix-up',
          whyTempting: 'Those are the five Buddhist aggregates plus unconditioned dharmas.',
          refutation: 'Buddhism rejects enduring substances and universals, opposing Vaiśeṣika.',
        },
        3: {
          trapName: 'Vedānta Terminology Trap',
          whyTempting: 'Those are central Vedāntic terms.',
          refutation: 'Vaiśeṣika classifies the plural physical and mental cosmos into the seven padārthas.',
        },
      },
    },
    {
      id: 'ind-q05',
      number: 5,
      tier: 'Basic',
      topic: 'Sāṃkhya Dualism & Three Guṇas',
      sourceAnchor: 'Īśvarakṛṣṇa, Sāṃkhya Kārikā 3, 12–13',
      stem: 'In classical Sāṃkhya metaphysics, how do Puruṣa and Prakṛti interact to generate empirical experience?',
      options: [
        'Puruṣa physically transforms itself into rocks, trees, and brains.',
        'Puruṣa is created by Prakṛti once meditation stops.',
        'Prakṛti (composed of sattva, rajas, and tamas) evolves in the proximity of inactive witnessing Puruṣa—illustrated by the cooperation of a blind person and a lame person.',
        'Both Puruṣa and Prakṛti are illusions produced by Brahman.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Sāṃkhya Kārikā 21 uses the blind-and-lame analogy: Prakṛti is active yet unconscious (blind), while Puruṣa is conscious yet inactive (lame); their mere proximity disturbs guṇa equilibrium and sets evolution in motion for Puruṣa’s experience and liberation.',
      distractorAnalysis: {
        0: {
          trapName: 'Vedāntic Pariṇāma Confusion',
          whyTempting: 'Some Upaniṣadic schools treat the Self as material cause.',
          refutation: 'Sāṃkhya insists Puruṣa is strictly immutable (apariṇāmin); only Prakṛti transforms.',
        },
        1: {
          trapName: 'Emergent Materialism Error',
          whyTempting: 'In Cārvāka, consciousness emerges from matter.',
          refutation: 'Sāṃkhya holds Puruṣa is eternal, uncreated, and ontologically distinct from Prakṛti.',
        },
        3: {
          trapName: 'Advaita Assimilation',
          whyTempting: 'Advaita absorbs some Sāṃkhya vocabulary.',
          refutation: 'Classical Sāṃkhya is staunchly realist and pluralist (many Puruṣas, one real Prakṛti).',
        },
      },
    },
    {
      id: 'ind-q06',
      number: 6,
      tier: 'Basic',
      topic: 'Patañjali’s Yoga Definition',
      sourceAnchor: 'Patañjali, Yoga Sūtra 1.2–3',
      stem: 'How does Patañjali define Yoga in Yoga Sūtra 1.2, and what follows in 1.3 once that state is achieved?',
      options: [
        'Yoga is the cessation of the fluctuations of the mind-field (yogaś citta-vṛtti-nirodhaḥ); then the seer (draṣṭṛ) abides in its own true nature (svarūpa).',
        'Yoga is physical flexibility; the body becomes immortal.',
        'Yoga is union with physical breath; the soul dissolves into emptiness.',
        'Yoga is ritual fire sacrifice; karma increases infinitely.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Yoga Sūtra 1.2–3 defines yoga as citta-vṛtti-nirodha (quieting the mental modifications) so that the seer (Puruṣa) ceases to misidentify with mental fluctuations and rests in its authentic nature (tadā draṣṭuḥ svarūpe ’vasthānam).',
      distractorAnalysis: {
        1: {
          trapName: 'Modern Posture Reduction',
          whyTempting: 'Contemporary yoga emphasizes āsana.',
          refutation: 'In Patañjali’s Aṣṭāṅga Yoga, āsana is only the third of eight limbs supporting mental stillness.',
        },
        2: {
          trapName: 'Buddhist/Monist Conflation',
          whyTempting: 'Prāṇāyāma is the fourth limb.',
          refutation: 'Classical Yoga follows Sāṃkhya metaphysics: Puruṣa realizes its distinct isolation (kaivalya), not dissolution into void.',
        },
        3: {
          trapName: 'Pūrva Mīmāṃsā Swap',
          whyTempting: 'Vedic ritual uses the word karma-yoga in later texts.',
          refutation: 'Yoga Sūtra centers on meditative samādhi, not Vedic ritual sacrifice.',
        },
      },
    },
    {
      id: 'ind-q07',
      number: 7,
      tier: 'Basic',
      topic: 'Advaita Vedānta Core Thesis',
      sourceAnchor: 'Śaṅkara, Brahmasūtrabhāṣya & Vivekacūḍāmaṇi / Brahmajñānāvalīmālā',
      stem: 'What does Śaṅkara’s Advaita Vedānta assert in the famous summary formula "Brahma satyam, jagan mithyā, jīvo brahmaiva nāparaḥ"?',
      options: [
        'God, souls, and matter are three eternally separate substances.',
        'Only material atoms are real; Brahman is a poetic metaphor.',
        'Brahman alone is ultimately real; the world of plurality is mithyā (dependent, sublatable empirical appearance); and the individual self in its true essence is non-different from Brahman.',
        'The world is completely non-existent like the son of a barren woman.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Advaita teaches non-dualism: Nirguṇa Brahman is absolute reality (pāramārthika sat), the empirical cosmos is mithyā (neither absolutely real nor utterly non-existent, sad-asad-vilakṣaṇa), and Ātman = Brahman.',
      distractorAnalysis: {
        0: {
          trapName: 'Dvaita Substitution',
          whyTempting: 'Three-entity realism is a classic Vedānta rival.',
          refutation: 'Eternal separation of God, souls, and matter is Madhva’s Dvaita, the direct antithesis of Advaita.',
        },
        1: {
          trapName: 'Cārvāka/Vaiśeṣika Inversion',
          whyTempting: 'Atomism is realist.',
          refutation: 'Advaita explicitly refutes Vaiśeṣika atomism in Brahmasūtrabhāṣya 2.2.',
        },
        3: {
          trapName: 'Tuccha/Asat Error',
          whyTempting: '"Mithyā" gets mistranslated as "non-existent."',
          refutation: 'Advaita carefully distinguishes mithyā (empirically experienced, pragmatically effective yet sublatable) from utterly non-existent impossibilities (asat, like a square circle).',
        },
      },
    },
    {
      id: 'ind-q08',
      number: 8,
      tier: 'Basic',
      topic: 'Rāmānuja’s Viśiṣṭādvaita',
      sourceAnchor: 'Rāmānuja, Śrībhāṣya 1.1.1 & Vedārthasaṃgraha',
      stem: 'Why is Rāmānuja’s Vedānta system called Viśiṣṭādvaita ("qualified non-dualism")?',
      options: [
        'Because he holds that Brahman is non-dual as a single organic whole qualified (viśiṣṭa) by real conscious souls (cit) and non-conscious matter (acit) as His attributes/body (śarīra).',
        'Because he denied the Upaniṣads are valid scripture.',
        'Because he allowed only Brahmin priests to attain liberation.',
        'Because he regarded Brahman as completely devoid of all qualities (nirguṇa).',
      ],
      correctIndex: 0,
      correctExplanation:
        'Rāmānuja interprets Upaniṣadic non-duality organically: just as a soul and body form one living person without erasing the difference between them, cit (souls) and acit (matter) are real internal attributes/body of Saguṇa Brahman (Nārāyaṇa).',
      distractorAnalysis: {
        1: {
          trapName: 'Nāstika Mislabeling',
          whyTempting: 'Rāmānuja critiques Śaṅkara’s reading of scripture.',
          refutation: 'Rāmānuja is an orthodox āstika Vedāntin defending the harmony of all Upaniṣads.',
        },
        2: {
          trapName: 'Śrīvaiṣṇava Social Inversion',
          whyTempting: 'Caste rules existed in Smṛti texts.',
          refutation: 'Śrīvaiṣṇavism famously opened prapatti (loving surrender) to all people regardless of caste.',
        },
        3: {
          trapName: 'Advaita Attribution',
          whyTempting: 'Nirguṇa is a famous Vedānta term.',
          refutation: 'Rāmānuja fiercely rejects nirguṇa Brahman, interpreting "without qualities" as "free from *defective* qualities" while brimming with auspicious attributes.',
        },
      },
    },
    {
      id: 'ind-q09',
      number: 9,
      tier: 'Basic',
      topic: 'Madhva’s Dvaita & Pañca-bheda',
      sourceAnchor: 'Madhva, Tattvasaṃkhyāna & Viṣṇutattvanirṇaya',
      stem: 'In Madhva’s Dvaita Vedānta, what are the five eternal, real differences (pañca-bheda)?',
      options: [
        'Between God (Īśvara) and soul (jīva), God and matter (jaḍa), soul and matter, one soul and another soul, and one material thing and another',
        'Between the five sensory organs and five gross elements',
        'Between the five limbs of the Nyāya syllogism',
        'Between the five Buddhist aggregates',
      ],
      correctIndex: 0,
      correctExplanation:
        'Madhva champions uncompromising pluralistic realism grounded in pañca-bheda: the fivefold eternal distinction among the Independent Reality (Viṣṇu) and dependent entities (souls and matter, both inter-category and intra-category).',
      distractorAnalysis: {
        1: {
          trapName: 'Sāṃkhya Sensory Confusion',
          whyTempting: 'Five elements and five senses appear everywhere.',
          refutation: 'Pañca-bheda refers specifically to Madhva’s five relational distinctions among Īśvara, jīvas, and jaḍa.',
        },
        2: {
          trapName: 'Logic-Metaphysics Mix-up',
          whyTempting: 'Nyāya has five syllogism members.',
          refutation: 'Pañca-bheda is ontological difference, not inferential steps.',
        },
        3: {
          trapName: 'Buddhist Skandha Overlap',
          whyTempting: 'Both feature the number five.',
          refutation: 'Skandhas are impermanent Buddhist aggregates; Dvaita asserts eternal real selves and God.',
        },
      },
    },
    {
      id: 'ind-q10',
      number: 10,
      tier: 'Basic',
      topic: 'Jain Anekāntavāda & Ahimsa',
      sourceAnchor: 'Umāsvāti, Tattvārtha Sūtra 1.33, 5.30',
      stem: 'How does Jainism’s metaphysical doctrine of Anekāntavāda ("non-one-sidedness") connect to its ethical ideal of Ahiṃsā?',
      options: [
        'It holds that reality is so chaotic no statement can ever be true.',
        'It demands abandoning all speech permanently.',
        'It recognizes that reality is infinitely multi-faceted (combining permanence in substance with change in modes), fostering intellectual non-violence against dogmatic single-perspective absolutism (ekāntavāda).',
        'It asserts that only physical rocks possess souls.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Jain thinkers view anekāntavāda as intellectual ahiṃsā: because every real object (dravya) has countless attributes (guṇas) and changing modes (paryāyas), rival schools like Advaita (pure permanence) and Buddhism (pure flux) err only by mistaking one partial aspect for the whole truth.',
      distractorAnalysis: {
        0: {
          trapName: 'Skeptical Relativism Error',
          whyTempting: 'Multi-perspectivalism looks skeptical.',
          refutation: 'Jainism holds each perspective grasps real, objective aspects of substance.',
        },
        1: {
          trapName: 'Silence Distortion',
          whyTempting: 'Muni means silent ascetic.',
          refutation: 'Syādvāda provides a rigorous linguistic-logical method for speaking accurately via "syāt," not abandoning speech.',
        },
        3: {
          trapName: 'Jīva-Ajīva Inversion',
          whyTempting: 'Jainism teaches jīvas inhabit even microscopic earth/water bodies.',
          refutation: 'Jainism maintains a fundamental dualism between conscious jīvas and non-conscious ajīva (pudgala, dharma, adharma, ākāśa, kāla).',
        },
      },
    },
    {
      id: 'ind-q11',
      number: 11,
      tier: 'Basic',
      topic: 'Nāgārjuna on Pratītyasamutpāda and Śūnyatā',
      sourceAnchor: 'Nāgārjuna, Mūlamadhyamakakārikā 24.18',
      stem: 'In Mūlamadhyamakakārikā 24.18, what fundamental equivalence does Nāgārjuna declare?',
      options: [
        'That nirvāṇa is an eternal creator god.',
        'That emptiness proves causal laws do not work in everyday life.',
        'That whatever is dependent origination (pratītyasamutpāda) is itself emptiness (śūnyatā)—a dependent designation and the very Middle Way.',
        'That only permanent indivisible atoms exist ultimately.',
      ],
      correctIndex: 2,
      correctExplanation:
        'MMK 24.18 states: "yaḥ pratītyasamutpādaḥ śūnyatāṃ tāṃ pracakṣmahe" ("Whatever is dependent origination, that we call emptiness"). Far from negating causality, emptiness is precisely why causal interdependence works without rigid essences.',
      distractorAnalysis: {
        0: {
          trapName: 'Theistic Assimilation',
          whyTempting: 'Ultimate terms can sound divine.',
          refutation: 'Madhyamaka rigorously rejects any creator deity or unchanging cosmic substance.',
        },
        1: {
          trapName: 'Nihilistic Misreading',
          whyTempting: 'Opponents in MMK 24 accuse Nāgārjuna of destroying causality.',
          refutation: 'Nāgārjuna turns the tables in MMK 24: if things had fixed svabhāva, nothing could ever change or arise causally; only because things are empty is causality possible.',
        },
        3: {
          trapName: 'Sarvāstivāda/Vaiśeṣika Swap',
          whyTempting: 'Abhidharma posited irreducible atomic dharmas.',
          refutation: 'Nāgārjuna critiques Abhidharma svabhāva-realism directly.',
        },
      },
    },
    {
      id: 'ind-q12',
      number: 12,
      tier: 'Basic',
      topic: 'Buddhist Anātman & Five Aggregates',
      sourceAnchor: 'Samyutta Nikāya 22.59 (Anattalakkhaṇa Sutta); Milindapañha',
      stem: 'What does the Buddhist doctrine of Anātman (Pāli: Anattā) deny, and how does it account for personal continuity?',
      options: [
        'It denies all moral responsibility and rebirth.',
        'It claims humans are identical to unconscious stones.',
        'It denies an eternal, unchanging, independent substantial Self (ātman), analyzing the person as an ever-changing causal stream of five aggregates (skandhas: form, feeling, perception, volitional formations, consciousness).',
        'It affirms a permanent soul hidden behind the five aggregates.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Anātman rejects any permanent, self-identical metaphysical substance inside or behind experience; instead, empirical personhood is a causally conditioned continuity (santāna) of the five aggregates (pañcaskandha), as illustrated by the chariot analogy in the Milindapañha.',
      distractorAnalysis: {
        0: {
          trapName: 'Ucchedavāda (Annihilationism) Confusion',
          whyTempting: 'No permanent soul sounds like moral anarchy.',
          refutation: 'Buddhism affirms karma and rebirth via causal stream continuity without needing an unchanging substance.',
        },
        1: {
          trapName: 'Materialist Caricature',
          whyTempting: 'Denying ātman can look like denying consciousness.',
          refutation: 'Consciousness (vijñāna) is explicitly the fifth skandha.',
        },
        3: {
          trapName: 'Pudgalavāda / Ātmavāda Trap',
          whyTempting: 'The Upaniṣads place ātman behind mind and body.',
          refutation: 'Mainstream Buddhism defines itself in direct opposition to Upaniṣadic ātman.',
        },
      },
    },

    // ================= INTERMEDIATE (Q13 - Q25) =================
    {
      id: 'ind-q13',
      number: 13,
      tier: 'Intermediate',
      topic: 'Nyāya’s Five-Membered Syllogism (Pañcāvayava)',
      sourceAnchor: 'Gautama, Nyāya Sūtra 1.1.32–39',
      stem: 'What are the five members (avayava) of a formal Nyāya inference for others (parārthānumāna), in canonical order?',
      options: [
        'Major premise, minor premise, conclusion, corollary, axiom',
        'Perception, doubt, purpose, example, scripture',
        'Thesis (pratijñā), reason (hetu), exemplification with invariable rule (udāharaṇa), application (upanaya), and conclusion (nigamana)',
        'Thesis, antithesis, synthesis, negation, silence',
      ],
      correctIndex: 2,
      correctExplanation:
        'Nyāya’s classic demonstrative schema moves: (1) Pratijñā ("The hill has fire"), (2) Hetu ("Because it has smoke"), (3) Udāharaṇa ("Wherever there is smoke there is fire, as in a kitchen"), (4) Upanaya ("This hill has smoke so invariable"), (5) Nigamana ("Therefore the hill has fire").',
      distractorAnalysis: {
        0: {
          trapName: 'Aristotelian Syllogism Import',
          whyTempting: 'Logic often starts with Barbara.',
          refutation: 'Aristotle’s syllogism has three purely formal terms; Nyāya integrates induction/empirical example (udāharaṇa) directly into the five-step argument.',
        },
        1: {
          trapName: 'Nyāya Padārtha Scramble',
          whyTempting: 'Doubt (saṃśaya) and purpose (prayojana) are among Nyāya’s 16 categories.',
          refutation: 'Those are preconditions of inquiry, not the five members of anumāna.',
        },
        3: {
          trapName: 'Hegelian-Mādhyamika Hybrid',
          whyTempting: 'Dialectics use negation.',
          refutation: 'Neither Hegel nor Nāgārjuna defines Nyāya’s 5-step syllogism.',
        },
      },
    },
    {
      id: 'ind-q14',
      number: 14,
      tier: 'Intermediate',
      topic: 'Samavāya vs. Saṃyoga in Nyāya-Vaiśeṣika',
      sourceAnchor: 'Praśastapāda, Padārthadharmasaṃgraha; Tarkasaṃgraha',
      stem: 'In Nyāya-Vaiśeṣika ontology, how does inherence (samavāya) differ from contact/conjunction (saṃyoga)?',
      options: [
        'Saṃyoga is eternal; samavāya lasts only five seconds.',
        'Saṃyoga is a separable, contingent quality joining two independently existing substances (e.g., book and table), whereas samavāya is an eternal, inseparable relation linking whole to parts, substance to qualities/actions, and particulars to universals.',
        'Samavāya links only mental thoughts; saṃyoga links only atoms.',
        'There is no distinction; both are types of absence.',
      ],
      correctIndex: 1,
      correctExplanation:
        'In Nyāya-Vaiśeṣika, two things in saṃyoga (book on table) can exist apart; things in samavāya (ayutasiddha: e.g., red color and rose, cloth and its threads, cowness and a cow) cannot exist independently while the relation holds, and samavāya is one eternal category rather than a quality.',
      distractorAnalysis: {
        0: {
          trapName: 'Duration Inversion',
          whyTempting: 'Contact ends when objects part.',
          refutation: 'It is samavāya that is eternal (nitya) in Vaiśeṣika, while saṃyoga is temporary.',
        },
        2: {
          trapName: 'Mind-Matter Partition Error',
          whyTempting: 'Yoga uses samyoga-type vocabulary for soul-matter.',
          refutation: 'Both saṃyoga and samavāya operate across physical and psychological realities in Nyāya-Vaiśeṣika.',
        },
        3: {
          trapName: 'Abhāva Conflation',
          whyTempting: 'Abhāva is the seventh padārtha.',
          refutation: 'Samavāya is the sixth positive category; saṃyoga is one of the 24 guṇas.',
        },
      },
    },
    {
      id: 'ind-q15',
      number: 15,
      tier: 'Intermediate',
      topic: 'Kumārila’s Anupalabdhi vs. Nyāya Pratyakṣa of Absence',
      sourceAnchor: 'Kumārila Bhaṭṭa, Ślokavārttika (Abhāva-pariccheda); Nyāyamañjarī',
      stem: 'How do Bhāṭṭa Mīmāṃsā (and Advaita) differ from Nyāya on how we come to know an absence—such as "There is no jar on this table"?',
      options: [
        'Nyāya denies absences exist; Bhāṭṭa Mīmāṃsā affirms them.',
        'Both schools hold absences are known solely by Vedic revelation.',
        'Bhāṭṭa Mīmāṃsā posits a sixth independent pramāṇa, non-apprehension (anupalabdhi), whereas Nyāya holds we perceive absence directly through a special sense-object contact (viśeṣaṇa-viśeṣya-bhāva).',
        'Bhāṭṭa Mīmāṃsā treats absence as pure hallucination.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Both Nyāya and Bhāṭṭa Mīmāṃsā are realists about absence (abhāva), but disagree epistemologically: Nyāya sees the table-qualified-by-jar-absence directly via perception, whereas Kumārila argues sense organs cannot contact a non-entity, requiring anupalabdhi ("if a perceptible jar were here, I would see it; I don’t; hence it is absent").',
      distractorAnalysis: {
        0: {
          trapName: 'Prābhākara Attribution Error',
          whyTempting: 'Prābhākara Mīmāṃsā *does* deny abhāva as an independent ontological category.',
          refutation: 'Bhāṭṭa Mīmāṃsā and Nyāya *both* accept real abhāva; only Prābhākara collapses absence into the bare locus.',
        },
        1: {
          trapName: 'Śabda Overreach',
          whyTempting: 'Mīmāṃsā centers on Vedic śabda.',
          refutation: 'Everyday absences like missing jars are worldly cognitions, not Vedic injunctions.',
        },
        3: {
          trapName: 'Anti-Realist Misreading',
          whyTempting: 'Non-apprehension sounds negative.',
          refutation: 'Kumārila treats abhāva as an objective feature of reality cognized via anupalabdhi.',
        },
      },
    },
    {
      id: 'ind-q16',
      number: 16,
      tier: 'Intermediate',
      topic: 'Rāmānuja’s Aprthak-siddhi',
      sourceAnchor: 'Rāmānuja, Śrībhāṣya 1.1.1 & 2.2',
      stem: 'What conceptual relation does Rāmānuja propose as an alternative to both Advaita absolute identity and Nyāya external inherence (samavāya) to relate Brahman, souls, and matter?',
      options: [
        'Total spatial separation',
        'Pure linguistic illusion',
        'Momentary causal destruction',
        'Aprthak-siddhi (inseparable dependence): attributes/modes (prakāra) cannot exist or be known apart from their substance (prakārin), just as body depends on soul',
      ],
      correctIndex: 3,
      correctExplanation:
        'Rāmānuja’s aprthak-siddhi ("inseparability") binds qualities to substances, bodies to souls, and the cosmos of cit/acit to Viṣṇu-Brahman: distinct in essence yet organically inseparable without needing Nyāya’s extra reified glue (samavāya).',
      distractorAnalysis: {
        0: {
          trapName: 'Deistic Separation',
          whyTempting: 'Distinguishing God from world suggests distance.',
          refutation: 'Rāmānuja stresses God’s immanent indwelling (antaryāmin) within every soul and atom.',
        },
        1: {
          trapName: 'Advaita Relapse',
          whyTempting: 'Non-dualism sounds illusionistic.',
          refutation: 'Rāmānuja insists cit, acit, and their relation to Brahman are completely real (satkhyāti).',
        },
        2: {
          trapName: 'Buddhist Kṣaṇikatva Import',
          whyTempting: 'Modes change over time.',
          refutation: 'Rāmānuja explicitly refutes Buddhist momentariness.',
        },
      },
    },
    {
      id: 'ind-q17',
      number: 17,
      tier: 'Intermediate',
      topic: 'Madhva’s Sākṣī & Epistemology',
      sourceAnchor: 'Madhva, Pramāṇalakṣaṇa; Vyāsatīrtha, Pramāṇacandrikā',
      stem: 'In Madhva’s Dvaita epistemology, what ultimate role does the "Sākṣī" (the self’s intrinsic witnessing faculty) play?',
      options: [
        'It deceives the soul into believing in multiplicity.',
        'It exists only in God and never in human souls.',
        'It provides infallible, self-validating direct intuition of one’s own self, time, space, pleasure/pain, and the validity (prāmāṇya) of ordinary pramāṇas—halting epistemic regress.',
        'It replaces perception of external pots and trees.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Madhva distinguishes sensory mind-organs (which can err) from the Sākṣī—the soul’s own innate conscious witness—which directly and infallibly apprehends self-existence, inner feelings, time/space, and validates ordinary perceptions.',
      distractorAnalysis: {
        0: {
          trapName: 'Māyā/Avidyā Confusion',
          whyTempting: 'Advaita also uses the word sākṣin.',
          refutation: 'In Advaita, Sākṣin transcends individual jīvahood; in Madhva, each real jīva possesses its own infallible Sākṣī validating plural reality.',
        },
        1: {
          trapName: 'Divine-Only Misreading',
          whyTempting: 'God is supreme witness.',
          refutation: 'Madhva makes the individual jīva’s Sākṣī the cornerstone of human epistemic certainty.',
        },
        3: {
          trapName: 'Idealistic Overreach',
          whyTempting: 'Infallible inner witness sounds Cartesian.',
          refutation: 'External objects are known through sensory indriyas (kevala-pramāṇa / anu-pramāṇa), with Sākṣī certifying the cognition’s validity.',
        },
      },
    },
    {
      id: 'ind-q18',
      number: 18,
      tier: 'Intermediate',
      topic: 'Jain Saptabhaṅgī (Sevenfold Predication)',
      sourceAnchor: 'Malliṣeṇa, Syādvādamañjarī; Vidyānanda',
      stem: 'In Jain Syādvāda’s sevenfold predication (saptabhaṅgī), what does the fourth predicate "syād avaktavyaḥ" ("from a certain standpoint, it is inexpressible") signify?',
      options: [
        'That reality is mystical nonsense beyond all logic.',
        'That when attempting to affirm both "is" (from one standpoint) and "is not" (from another) *simultaneously* in a single word/utterance, language cannot express both co-presently, rendering the object avaktavya.',
        'That Jains forbid speaking about physical substances.',
        'That existence and non-existence are literally identical in the exact same respect.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Saptabhaṅgī combines three basic values—asti (is), nāsti (is not), and avaktavya (inexpressible simultaneously)—into seven non-contradictory conditional predicates: (1) syād asti, (2) syān nāsti, (3) syād asti ca nāsti ca (successively), (4) syād avaktavyaḥ (simultaneously), plus 5–7 combining avaktavya with 1–3.',
      distractorAnalysis: {
        0: {
          trapName: 'Mystical Irrationalism Trap',
          whyTempting: '"Inexpressible" sounds mystical.',
          refutation: 'Jain logicians derive avaktavya strictly from temporal-linguistic limits of simultaneous utterance, not anti-rational mysticism.',
        },
        2: {
          trapName: 'Ascetic Silence Error',
          whyTempting: 'Muni vows involve silence.',
          refutation: 'Predicates 1–3 and 5–7 are explicit linguistic assertions.',
        },
        3: {
          trapName: 'Dialetheic Contradiction Charge',
          whyTempting: 'Śaṅkara and Kumārila attacked Jainism for violating non-contradiction.',
          refutation: 'Jains insist "is" and "is not" apply under *different* standpoints (dravya vs. paryāya, self-nature vs. other-nature), never in the identical respect.',
        },
      },
    },
    {
      id: 'ind-q19',
      number: 19,
      tier: 'Intermediate',
      topic: 'Diṅnāga’s Two Objects & Two Pramāṇas',
      sourceAnchor: 'Diṅnāga, Pramāṇasamuccaya 1.2–3',
      stem: 'In Diṅnāga’s Pramāṇasamuccaya, why are there strictly *only two* pramāṇas (perception and inference)?',
      options: [
        'Because Buddhists forbid listening to teachers (śabda).',
        'Because Diṅnāga lost the remaining chapters of his treatise.',
        'Because there are strictly two types of knowable objects: unique momentary particulars (svalakṣaṇa, grasped by perception) and constructed universals (sāmānyalakṣaṇa, grasped by inference).',
        'Because only two sensory organs exist.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Diṅnāga establishes a strict 1-to-1 correspondence (pramāṇa-vyavasthā): reality presents either bare, ineffable momentary particulars (svalakṣaṇa -> pratyakṣa) or conceptually generalized properties (sāmānyalakṣaṇa -> anumāna); śabda and upamāna reduce to inference.',
      distractorAnalysis: {
        0: {
          trapName: 'Anti-Pedagogical Misreading',
          whyTempting: 'Rejecting independent śabda-pramāṇa sounds anti-scriptural.',
          refutation: 'Diṅnāga classifies reliable testimony (including Buddha’s words on empirical/inferable matters) as a species of *anumāna* (inferring speaker reliability), not a separate pramāṇa.',
        },
        1: {
          trapName: 'Textual Fabrication',
          whyTempting: 'Pramāṇasamuccaya survives largely in Tibetan.',
          refutation: 'Chapter 1 explicitly argues why *prameya-dvaividhya* (twofoldness of objects) entails exactly two pramāṇas.',
        },
        3: {
          trapName: 'Sensory Absurdity',
          whyTempting: 'Pratyakṣa involves senses.',
          refutation: 'Buddhism recognizes six āyatanas (five senses + manas).',
        },
      },
    },
    {
      id: 'ind-q20',
      number: 20,
      tier: 'Intermediate',
      topic: 'Vasubandhu’s Viṃśatikā & Dream Argument',
      sourceAnchor: 'Vasubandhu, Viṃśatikā (Twenty Verses), vv. 1–4',
      stem: 'In the Viṃśatikā, how does Vasubandhu defend Vijñaptimātratā (Representation-Only / Idealism) against the realist objection that dreams lack spatial-temporal regularity and shared intersubjectivity?',
      options: [
        'By pointing out that dreams *do* exhibit fixed place/time illusions within the dream, shared hallucinations occur in hungry ghosts (pretas) seeing a river of pus due to shared karma, and dream wet-emissions/fears produce real bodily/causal effects.',
        'By conceding dreams prove external atoms exist.',
        'By claiming nobody ever sleeps.',
        'By appealing to a Cartesian benevolent God guaranteeing external matter.',
      ],
      correctIndex: 0,
      correctExplanation:
        'In verses 2–4, Vasubandhu answers all four realist objections: (1) dream-objects appear in specific places/times; (2) intersubjective agreement parallels pretas sharing a karma-induced vision of a pus-river or hell-guards; (3) dream actions produce real causal efficacy (svapnopaghāta).',
      distractorAnalysis: {
        1: {
          trapName: 'Realist Inversion',
          whyTempting: 'Realists raise the four objections.',
          refutation: 'Vasubandhu systematically refutes those four realist objections.',
        },
        2: {
          trapName: 'Absurdity',
          whyTempting: 'Dreaming is the central topic.',
          refutation: 'Vasubandhu relies directly on ordinary dream phenomenology.',
        },
        3: {
          trapName: 'Cartesian Crossover Error',
          whyTempting: 'Both Descartes and Vasubandhu use dream arguments.',
          refutation: 'Descartes escapes the dream via a benevolent God proving external matter; Vasubandhu embraces non-external representation-only driven by karmic seeds.',
        },
      },
    },
    {
      id: 'ind-q21',
      number: 21,
      tier: 'Intermediate',
      topic: 'Mīmāṃsā Apauruṣeyatva of the Veda',
      sourceAnchor: 'Jaimini, Mīmāṃsā Sūtra 1.1.5; Śabara Bhāṣya; Ślokavārttika',
      stem: 'Why does Pūrva Mīmāṃsā insist that the Vedas are apauruṣeya (authorless, neither human nor divinely authored)?',
      options: [
        'Because Mīmāṃsakas believed no human knew how to write.',
        'Because any personal author (even a divine one) introduces the possibility of fallibility, bias, or error, whereas authorless, eternal Vedic words guarantee infallible authority regarding dharma (trans-empirical duty).',
        'Because Mīmāṃsā worshipped Īśvara as the physical scribe of the Veda.',
        'Because apauruṣeyatva means every Sanskrit poem is eternal.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Pūrva Mīmāṃsā rejects Nyāya’s view that God authored the Vedas: if authored by any person (pauruṣeya), its validity would depend on trusting the author’s veracity (introducing fallibility). Only an eternal, authorless Veda (whose words/relations are eternal) possesses intrinsic authority about dharma.',
      distractorAnalysis: {
        0: {
          trapName: 'Historical Literacy Myth',
          whyTempting: 'Vedas were transmitted orally.',
          refutation: 'Apauruṣeyatva is an epistemic-theological thesis about authorlessness, not lack of writing.',
        },
        2: {
          trapName: 'Nyāya Position Swap',
          whyTempting: 'Nyāya defends Vedic authority too.',
          refutation: 'Nyāya claims the Vedas are *pauruṣeya*—authored by an omniscient trustworthy God (āpta-vākya)—which Mīmāṃsā fiercely rejects.',
        },
        3: {
          trapName: 'Overgeneralization Error',
          whyTempting: 'Mīmāṃsā holds phonemes/word-meaning relations are eternal.',
          refutation: 'Ordinary human sentences and poems are *pauruṣeya* arrangements and can be false; only the unauthored Vedic text-sequence is apauruṣeya.',
        },
      },
    },
    {
      id: 'ind-q22',
      number: 22,
      tier: 'Intermediate',
      topic: 'Bhagavad Gītā on Niṣkāma Karma',
      sourceAnchor: 'Bhagavad Gītā 2.47–48, 3.19',
      stem: 'What ethical-soteriological stance does Kṛṣṇa articulate in Bhagavad Gītā 2.47 ("karmaṇy evādhikāras te mā phaleṣu kadācana")?',
      options: [
        'Total physical inactivity and abandonment of all social duty.',
        'Rejection of all Dharma in favor of Cārvāka pleasure.',
        'Hedonistic maximization of future heavenly rewards.',
        'Action performed strictly out of duty without egoistic attachment to or anxiety over fruits/outcomes (niṣkāma karma), uniting action with inner equanimity (samatva).',
      ],
      correctIndex: 3,
      correctExplanation:
        'Against both selfish desire-driven ritualism and premature ascetic inaction, the Gītā teaches karma-yoga: acting wholeheartedly in one’s dharma while relinquishing possessive attachment to results, thereby preventing karmic bondage.',
      distractorAnalysis: {
        0: {
          trapName: 'Arjuna’s Initial Despondency',
          whyTempting: 'Gītā Ch. 1–2 begins with Arjuna dropping his bow.',
          refutation: 'Kṛṣṇa explicitly refutes passive renunciation of action (naiṣkarmya as mere inaction) in Ch. 3.',
        },
        1: {
          trapName: 'Nāstika Misreading',
          whyTempting: 'Relinquishing fruits sounds detached.',
          refutation: 'The Gītā reaffirms dharma and devotion, utterly rejecting Cārvāka hedonism.',
        },
        2: {
          trapName: 'Kāmya-Karma Confusion',
          whyTempting: 'Vedic rituals often promised heaven (svarga).',
          refutation: 'Gītā 2.42–45 criticizes desire-driven Vedic ritualists seeking heaven and fruits.',
        },
      },
    },
    {
      id: 'ind-q23',
      number: 23,
      tier: 'Intermediate',
      topic: 'Cārvāka Critique of Vyāpti',
      sourceAnchor: 'Sarvadarśanasaṃgraha Ch. 1; Jayarāśi Bhaṭṭa, Tattvopaplavasiṃha',
      stem: 'How does the Cārvāka skeptic attack the validity of inference (anumāna) regarding invariable concomitance (vyāpti)?',
      options: [
        'By claiming smoke never comes from fire anywhere.',
        'By accepting inference for afterlife while rejecting it for cooking.',
        'By arguing that a universal concomitance ("wherever there is smoke, there is fire") covering all past, present, and future cases cannot be established by finite perception, nor by another inference (infinite regress), nor by testimony.',
        'By proving logic violates the Vedas.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Anticipating Hume’s Problem of Induction, Cārvāka asks *how* vyāpti (universal exceptionless correlation across all unobserved cases) can be known: perception sees only finite particulars, inference presupposes another vyāpti (regress), and testimony reduces to inference—leaving inference without non-circular foundation.',
      distractorAnalysis: {
        0: {
          trapName: 'Empirical Denial Strawman',
          whyTempting: 'Denying smoke-fire correlation sounds bold.',
          refutation: 'Cārvāka grants habitual expectation/probability in daily life (and Jayarāśi dissolves even perception as pramāṇa), while denying *certain* universal vyāpti.',
        },
        1: {
          trapName: 'Afterlife Inversion',
          whyTempting: 'Inference debates target unseen things.',
          refutation: 'Cārvāka accepts visible worldly conventions pragmatically while specifically demolishing unseen inference (heaven, karma, soul).',
        },
        3: {
          trapName: 'Orthodox Error',
          whyTempting: 'Vedas are debated alongside logic.',
          refutation: 'Cārvāka rejects the Vedas altogether.',
        },
      },
    },
    {
      id: 'ind-q24',
      number: 24,
      tier: 'Intermediate',
      topic: 'Nyāya-Vaiśeṣika Atomism (Paramāṇuvāda)',
      sourceAnchor: 'Vaiśeṣika Sūtra 4.1; Nyāya Sūtra 4.2.16–25',
      stem: 'Why does Nyāya-Vaiśeṣika postulate eternal, partless, spherical atoms (paramāṇus) of earth, water, fire, and air rather than infinite divisibility of matter?',
      options: [
        'Because Buddhists forced them to abandon whole objects.',
        'Because atoms were visible under ancient brass microscopes.',
        'Because atoms are made of pure consciousness.',
        'Because if matter were infinitely divisible, a mustard seed and Mount Meru would each contain infinite parts and thus would have to be the exact same size.',
      ],
      correctIndex: 3,
      correctExplanation:
        'Nyāya-Vaiśeṣika argues (cf. Nyāya Sūtra commentary) that division must terminate at partless minimums (paramāṇu); otherwise every macro-object (a mustard seed and Mount Meru) would consist of infinitely many parts, erasing finite magnitude differences. Two atoms form a dyad (dvyaṇuka), and three dyads form a perceptible triad (trasareṇu).',
      distractorAnalysis: {
        0: {
          trapName: 'Buddhist Origin Error',
          whyTempting: 'Sarvāstivāda/Sautrāntika also had momentary atomism.',
          refutation: 'Vaiśeṣika’s eternal atoms *oppose* Buddhist impermanence and *defend* real macro-wholes (avayavin).',
        },
        1: {
          trapName: 'Anachronistic Instrumentation',
          whyTempting: 'Atomism is scientific.',
          refutation: 'Vaiśeṣika atoms are strictly supersensible (atīndriya), known by inference.',
        },
        2: {
          trapName: 'Panpsychist Misattribution',
          whyTempting: 'Sāṃkhya/Advaita discuss consciousness.',
          refutation: 'Paramāṇus are strictly non-conscious material substances (jaḍa).',
        },
      },
    },
    {
      id: 'ind-q25',
      number: 25,
      tier: 'Intermediate',
      topic: 'Śaṅkara’s Nirguṇa vs. Saguṇa Brahman',
      sourceAnchor: 'Śaṅkara, Brahmasūtrabhāṣya 1.1.11–12 & 3.2.11–21',
      stem: 'How does Śaṅkara reconcile scriptural passages describing Brahman as an omniscient Creator/Lord (Īśvara) with passages denying all attributes ("neti neti")?',
      options: [
        'He distinguishes Brahman viewed through the adjunct of Māyā (Saguṇa Brahman / Īśvara, supreme at the empirical vyāvahārika level for meditation and creation) from Brahman in its intrinsic non-relational reality (Nirguṇa Brahman, pāramārthika).',
        'He declares the Creator passages forged.',
        'He assigns Saguṇa Brahman to śūdras and Nirguṇa Brahman to kings only.',
        'He treats Īśvara as an evil demon obstructing liberation.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Śaṅkara preserves both sets of Upaniṣadic texts via two standpoints: Saguṇa Brahman (Īśvara) is Brahman associated with cosmic Māyā (relevant to worship, karma, and empirical cosmology), whereas Nirguṇa Brahman is absolute reality beyond subject-object duality.',
      distractorAnalysis: {
        1: {
          trapName: 'Textual Rejection Error',
          whyTempting: 'Both scripture sets seem contradictory.',
          refutation: 'As an āstika exegete, Śaṅkara accepts every Vedic sentence as authoritative within its domain.',
        },
        2: {
          trapName: 'Sociological Caricature',
          whyTempting: 'Traditionalism restricted Vedic study by varṇa.',
          refutation: 'The Saguṇa/Nirguṇa distinction is metaphysical-epistemic (upāsanā vs. jñāna), not political class.',
        },
        3: {
          trapName: 'Gnostic Demiurge Confusion',
          whyTempting: 'Māyā can sound deceptive.',
          refutation: 'In Advaita, Īśvara is auspicious, omniscient master of Māyā (not deluded by it) whose grace prepares minds for liberation.',
        },
      },
    },

    // ================= ADVANCED (Q26 - Q38) =================
    {
      id: 'ind-q26',
      number: 26,
      tier: 'Advanced',
      topic: 'Prabhākara’s Akhyāti vs. Advaita Anirvacanīyakhyāti',
      sourceAnchor: 'Prabhākara, Bṛhatī; Śaṅkara, Adhyāsabhāṣya; Vācaspati Miśra, Bhāmatī',
      stem: 'In explaining the "rope-snake" or "shell-silver" illusion, how does Prābhākara Mīmāṃsā’s Akhyāti-vāda differ from Advaita’s Anirvacanīyakhyāti?',
      options: [
        'Prabhākara claims the illusory silver is a temporary indescribable object created by ignorance; Advaita claims all cognitions are valid.',
        'Prabhākara holds there is *no* positive false cognition—only a failure to discriminate (aviveka) between a valid perception ("this") and an unacknowledged memory of real silver—whereas Advaita holds a real-seeming, indescribable (anirvacanīya) silver is temporarily projected by avidyā.',
        'Prabhākara claims silver exists physically inside the seashell.',
        'Advaita claims the snake was remembered from yesterday.',
      ],
      correctIndex: 1,
      correctExplanation:
        'To protect intrinsic validity (svataḥ-prāmāṇya), Prabhākara denies positive error altogether (akhyāti = non-apprehension of difference between perceived glitter and remembered silver). Advaita counters that fear and reaching prove a unified positive appearance occurs—an appearance neither real (sublated later) nor unreal (actually experienced), hence anirvacanīya.',
      distractorAnalysis: {
        0: {
          trapName: 'Exact Attribution Inversion',
          whyTempting: 'Both theories explain shell-silver.',
          refutation: 'This reverses Prabhākara (who insists no false object appears) and Advaita (who posits anirvacanīya object).',
        },
        2: {
          trapName: 'Rāmānuja Satkhyāti Swap',
          whyTempting: 'Rāmānuja actually holds *satkhyāti* (trace particles of silver exist in nacre via pañcīkaraṇa!).',
          refutation: 'Literal silver-particles in shell belongs to Rāmānuja’s Viśiṣṭādvaita, not Prabhākara.',
        },
        3: {
          trapName: 'Nyāya Anyathākhyāti Confusion',
          whyTempting: 'Nyāya explains illusion via remembered snake/silver.',
          refutation: 'Nyāya says we *mis-synthesize* ("this IS silver" via jñānalakṣaṇa perception); Advaita says avidyā generates a phenomenal anirvacanīya snake.',
        },
      },
    },
    {
      id: 'ind-q27',
      number: 27,
      tier: 'Advanced',
      topic: 'Nyāya Hetvābhāsas (Fallacies of Inference)',
      sourceAnchor: 'Gautama, Nyāya Sūtra 1.2.4–9; Tarkasaṃgraha',
      stem: 'In Nyāya logic, which fallacy (hetvābhāsa) occurs in "Fire is cold because it is a substance (dravya)"?',
      options: [
        'Savyabhicāra (erratic/irregular middle term)',
        'Asiddha (unestablished reason)',
        'Viruddha (contradictory reason proving the opposite)',
        'Bādhita (stultified/contradicted by a stronger pramāṇa, namely direct tactile perception)',
      ],
      correctIndex: 3,
      correctExplanation:
        'In Nyāya, bādhita ("sublated/contradicted") occurs when the thesis (pakṣa having sādhya: "fire is cold") is directly contradicted by a stronger valid cognition (direct tactile perception of fire’s heat). Note: "because it is a substance" also deviates across substances, making bādhita the textbook primary illustration of this specific stock example in Tarkasaṃgraha ("vahnir anuṣṇo dravyatvāt").',
      distractorAnalysis: {
        0: {
          trapName: 'Sādhāraṇa Drift',
          whyTempting: 'Substance occurs in both hot and cold things.',
          refutation: 'In Annambhaṭṭa’s Tarkasaṃgraha, "vahnir anuṣṇo dravyatvāt" is specifically the canonical textbook example of *bādhita* (contradiction of the thesis by perception).',
        },
        1: {
          trapName: 'Asiddha Confusion',
          whyTempting: 'A flawed proof feels unestablished.',
          refutation: 'Fire genuinely *is* a substance (so the hetu is not svarūpāsiddha or āśrayāsiddha).',
        },
        2: {
          trapName: 'Viruddha Distinction Error',
          whyTempting: 'Coldness contradicts heat.',
          refutation: 'Viruddha means the *hetu itself* is invariably concomitant with the *absence* of the sādhya (e.g., "sound is eternal because it is produced"—being produced entails non-eternality).',
        },
      },
    },
    {
      id: 'ind-q28',
      number: 28,
      tier: 'Advanced',
      topic: 'Prābhākara vs. Bhāṭṭa Sentence Meaning',
      sourceAnchor: 'Śālikanātha, Prakaraṇapañcikā; Kumārila, Tantravārttika',
      stem: 'What distinguishes Prabhākara’s Anvitābhidhānavāda from Kumārila’s Abhihitānvayavāda in Sanskrit philosophy of language?',
      options: [
        'Prabhākara holds words directly convey meanings already syntactically connected within a sentence/injunction (anvitābhidhāna), whereas Kumārila holds words first express isolated meanings that are subsequently construed together into sentence-meaning (abhihitānvaya).',
        'Prabhākara holds words first denote isolated unrelated meanings that then combine via syntactic expectancy; Kumārila holds words already carry interrelated sentential meanings.',
        'Prabhākara denies sentences have meaning; Kumārila endorses Bhartṛhari’s indivisible sphoṭa.',
        'Both hold only nouns have meaning and verbs are meaningless.',
      ],
      correctIndex: 0,
      correctExplanation:
        'In semantic holism vs. atomism: Prabhākara’s anvitābhidhāna ("expression of the already-connected") argues children learn words inside action-sentences, so words directly signify connected meanings; Kumārila’s abhihitānvaya ("connection of the expressed") holds words first denote isolated word-meanings (padārtha), which then combine via ākāṅkṣā, yogyatā, and sannidhi.',
      distractorAnalysis: {
        1: {
          trapName: 'Theory Swap',
          whyTempting: 'The compound names sound almost identical.',
          refutation: 'Anvita-abhidhāna = expression of the connected (Prabhākara); Abhihita-anvaya = connection of the expressed (Kumārila).',
        },
        2: {
          trapName: 'Sphoṭa Misattribution',
          whyTempting: 'Holism resembles Bhartṛhari’s sphoṭa.',
          refutation: 'Kumārila famously *attacked* Bhartṛhari’s sphoṭa theory in Ślokavārttika, defending real phonemes combining step-by-step.',
        },
        3: {
          trapName: 'Anti-Verb Error',
          whyTempting: 'Nyāya prioritizes nominative subject.',
          refutation: 'Mīmāṃsā actually gives *verbs/injunctions* (bhāvanā / vidhi) central primacy in sentence structure.',
        },
      },
    },
    {
      id: 'ind-q29',
      number: 29,
      tier: 'Advanced',
      topic: 'Bhartṛhari’s Sphoṭa Theory',
      sourceAnchor: 'Bhartṛhari, Vākyapadīya, Brahmakāṇḍa (Kāṇḍa I)',
      stem: 'Why does the grammarian-philosopher Bhartṛhari posit "sphoṭa" in the Vākyapadīya?',
      options: [
        'To argue that Sanskrit grammar was invented by Roman merchants.',
        'To explain how transient, sequential audible syllables (dhvani) can instantaneously manifest a single, partless, unified linguistic meaning in the listener’s mind.',
        'To prove that silence conveys no meaning.',
        'To deny any connection between language and consciousness (Śabda-Brahman).',
      ],
      correctIndex: 1,
      correctExplanation:
        'Since individual phonemes perish as soon as spoken and never co-exist simultaneously in air, Bhartṛhari argues a unified, partless meaning-bearing entity (sphoṭa—especially vākya-sphoṭa, sentence-sphoṭa) flashes forth (pratibhā) once sequential sounds (dhvanis) manifest it.',
      distractorAnalysis: {
        0: {
          trapName: 'Historical Absurdity',
          whyTempting: 'None.',
          refutation: 'Bhartṛhari belongs to the Pāṇinian/Patañjali Sanskrit grammatical tradition (Śabda-Advaita).',
        },
        2: {
          trapName: 'Irrelevant Negation',
          whyTempting: 'Sphoṭa involves bursting forth of sound.',
          refutation: 'Bhartṛhari focuses on the non-sequential unity of meaning behind sequential speech.',
        },
        3: {
          trapName: 'Anti-Advaita Inversion',
          whyTempting: 'Nyāya separates language from Brahman.',
          refutation: 'Bhartṛhari explicitly opens Vākyapadīya 1.1 by identifying the beginningless, endless Śabda-tattva (Śabda-Brahman) as the source of the cosmos.',
        },
      },
    },
    {
      id: 'ind-q30',
      number: 30,
      tier: 'Advanced',
      topic: 'Rāmānuja’s Seven Objections (Saptavidha-anupapatti)',
      sourceAnchor: 'Rāmānuja, Śrībhāṣya 1.1.1 (Mahāpūrvapakṣa & Mahāsiddhānta)',
      stem: 'Which dilemma forms the centerpiece of Rāmānuja’s famous "Seven Objections" (saptavidha-anupapatti) against Advaita Vedānta’s doctrine of cosmic Avidyā/Māyā?',
      options: [
        'The Locus Problem (āśrayānupapatti): avidyā cannot reside in pure self-luminous Brahman (contradiction), nor in the individual jīva (since jīva itself is allegedly produced by avidyā, creating circularity).',
        'That Brahman has too many names in the Rigveda.',
        'That Advaita endorses Cārvāka hedonism.',
        'That Śaṅkara never commented on the Bhagavad Gītā.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Rāmānuja’s seven objections attack Advaita avidyā on seven fronts: (1) locus (āśraya), (2) concealment of self-luminous Brahman (tirodhāna), (3) nature (svarūpa), (4) indeterminacy (anirvacanīyatva), (5) lack of pramāṇa, (6) impossibility of removal (nivartaka), and (7) impossibility of cessation (nivṛtti).',
      distractorAnalysis: {
        1: {
          trapName: 'Exegetical Triviality',
          whyTempting: 'Vedic hermeneutics debates divine names.',
          refutation: 'Rāmānuja’s critique is strictly logical-metaphysical.',
        },
        2: {
          trapName: 'Moral Caricature',
          whyTempting: 'Rival schools sometimes caricature non-dualism.',
          refutation: 'Rāmānuja engages Advaita’s highest metaphysical arguments seriously, not via crude hedonist smears.',
        },
        3: {
          trapName: 'Factual Error',
          whyTempting: 'Rāmānuja wrote his own Gītābhāṣya.',
          refutation: 'Śaṅkara’s Gītābhāṣya is one of his canonical foundational commentaries.',
        },
      },
    },
    {
      id: 'ind-q31',
      number: 31,
      tier: 'Advanced',
      topic: 'Diṅnāga’s Apoha Semantics',
      sourceAnchor: 'Diṅnāga, Pramāṇasamuccaya Ch. 5; Dharmakīrti, Pramāṇavārttika 1',
      stem: 'How does Diṅnāga’s theory of "anyāpoha" (exclusion of the other) allow general words like "cow" to function without committing to real Nyāya universals (sāmānya)?',
      options: [
        'By claiming "cow" points to a single eternal Platonic Cow-Form.',
        'By analyzing "cow" negatively as excluding everything that is *not-a-cow* (atad-vyāvṛtti), grouping distinct momentary particulars via shared practical exclusion.',
        'By restricting language exclusively to proper names of gods.',
        'By denying humans can ever communicate about classes of things.',
      ],
      correctIndex: 1,
      correctExplanation:
        'To uphold Buddhist nominalism (only unique particulars svalakṣaṇas exist), Diṅnāga proposes that a general term "cow" has no positive real universal referent; instead it performs anyāpoha ("exclusion of others"), delineating things by negating "non-cow" based on pragmatic causal similarity.',
      distractorAnalysis: {
        0: {
          trapName: 'Nyāya-Vaiśeṣika Realism Swap',
          whyTempting: 'Eternal gotva (cowness) is the Nyāya view.',
          refutation: 'Apoha was specifically invented to *destroy* Nyāya-Mīmāṃsā universal realism.',
        },
        2: {
          trapName: 'Theological Narrowing',
          whyTempting: 'Some texts discuss divine names.',
          refutation: 'Apoha applies to every common noun and predicate ("blue," "tree," "pot").',
        },
        3: {
          trapName: 'Linguistic Nihilism',
          whyTempting: 'Rejecting positive universals looks skeptical.',
          refutation: 'Apoha explains *how* everyday linguistic communication works reliably without real universals.',
        },
      },
    },
    {
      id: 'ind-q32',
      number: 32,
      tier: 'Advanced',
      topic: 'Gauḍapāda’s Ajātivāda',
      sourceAnchor: 'Gauḍapāda, Māṇḍūkya Kārikā (Āgamaśāstra), Ch. 3–4',
      stem: 'What radical thesis does Gauḍapāda defend under the name "Ajātivāda" in his Māṇḍūkya Kārikā?',
      options: [
        'That the universe was born out of cosmic water.',
        'That caste status determines rebirth.',
        'That souls are born anew every millisecond.',
        'The doctrine of non-origination: nothing is ever truly born, produced, or destroyed at the ultimate level; apparent creation is dreamlike appearance of non-dual consciousness.',
      ],
      correctIndex: 3,
      correctExplanation:
        'In Chapter 4 (Alātaśānti-prakaraṇa, "Quenching the Firebrand"), Gauḍapāda argues neither the existent nor the non-existent can come into being; hence ultimate reality is unborn (ajāti), and multiplicity is like the continuous circle traced by a whirling firebrand.',
      distractorAnalysis: {
        0: {
          trapName: 'Rigvedic Cosmology Confusion',
          whyTempting: 'Nāsadīya Sūkta mentions primal waters.',
          refutation: 'Gauḍapāda systematically deconstructs all cosmological birth theories.',
        },
        1: {
          trapName: 'Dharmaśāstra pun ("jāti")',
          whyTempting: '"Jāti" also means birth-group/caste.',
          refutation: 'In Māṇḍūkya Kārikā, jāti strictly means metaphysical origination/birth of entities.',
        },
        2: {
          trapName: 'Buddhist Momentariness Trap',
          whyTempting: 'Gauḍapāda uses Madhyamaka/Yogācāra dialectical vocabulary.',
          refutation: 'Momentary arising-and-perishing is precisely what Ajātivāda denies ultimately.',
        },
      },
    },
    {
      id: 'ind-q33',
      number: 33,
      tier: 'Advanced',
      topic: 'Advaita Three Levels of Reality (Sattā-traya)',
      sourceAnchor: 'Śaṅkara; Dharmarāja Adhvarīndra, Vedānta Paribhāṣā',
      stem: 'Which triad correctly orders Advaita Vedānta’s three tiers of apparent existence (sattā-traya) alongside their sublating (bādhaka) conditions?',
      options: [
        'Asat (square circle), Sat (pots), Nitya (atoms).',
        'Vyāvahārika (highest), Pāramārthika (dream), Prātibhāsika (non-existent).',
        'Tamas (lowest), Rajas (middle), Sattva (highest) as three Brahmans.',
        'Prātibhāsika (illusory, e.g., dream/rope-snake, sublated by waking perception); Vyāvahārika (empirical world, sublated only by Brahman-knowledge); Pāramārthika (Brahman, never sublated).',
      ],
      correctIndex: 3,
      correctExplanation:
        'Advaita stratifies reality by resistance to sublation (abādhyatva): prātibhāsika (rope-snake, dreams—sublated by ordinary waking experience), vyāvahārika (mountains, karma, scripture—sublated only upon mokṣa/brahmajñāna), and pāramārthika (non-dual Brahman—unsublatable in all three times).',
      distractorAnalysis: {
        0: {
          trapName: 'Nyāya-Mixed Taxonomy',
          whyTempting: 'Square circles are used as contrast (tuccha).',
          refutation: 'Tuccha/asat stands *outside* all three levels of sattā because it never appears at all.',
        },
        1: {
          trapName: 'Tier Scramble',
          whyTempting: 'All three Sanskrit labels are authentic.',
          refutation: 'Pāramārthika is strictly the supreme unsublatable reality, never dreams.',
        },
        2: {
          trapName: 'Sāṃkhya Guṇa Import',
          whyTempting: 'Three guṇas also form a triad.',
          refutation: 'Guṇas belong to Prakṛti/Māyā, not the three Advaita ontological grades.',
        },
      },
    },
    {
      id: 'ind-q34',
      number: 34,
      tier: 'Advanced',
      topic: 'Nāgārjuna on Saṃsāra and Nirvāṇa',
      sourceAnchor: 'Nāgārjuna, Mūlamadhyamakakārikā 25.19–20',
      stem: 'What startling claim does Nāgārjuna make in MMK 25.19–20 regarding the ultimate boundary between saṃsāra and nirvāṇa?',
      options: [
        'That saṃsāra is located on earth and nirvāṇa is a distant physical planet.',
        'That there is not the slightest difference between saṃsāra and nirvāṇa: the limit (koṭi) of nirvāṇa is the limit of saṃsāra, because both share the exact same empty, unarisen nature (non-intrinsic existence).',
        'That bodhisattvas must destroy the physical universe to enter nirvāṇa.',
        'That saṃsāra is eternal and liberation is impossible.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Nāgārjuna refuses to reify nirvāṇa into an ontological realm separate from the conditioned world: nirvāṇa is not getting somewhere else, but the cessation of conceptual proliferation (prapañca) and clinging regarding the very conditioned world (saṃsāra) that has always been empty of svabhāva.',
      distractorAnalysis: {
        0: {
          trapName: 'Spatial Cosmology Literalism',
          whyTempting: 'Buddhist cosmology describes various realms.',
          refutation: 'MMK 25 explicitly dismantles spatial/reified dualism between saṃsāra and nirvāṇa.',
        },
        2: {
          trapName: 'Annihilationist Distortion',
          whyTempting: 'Early critics equated nirvāṇa with extinction of cosmos.',
          refutation: 'MMK 25 rejects both existence and non-existence of the Tathāgata/nirvāṇa as dualistic extremes.',
        },
        3: {
          trapName: 'Fatalist Misreading',
          whyTempting: 'No difference sounds like no escape.',
          refutation: 'Madhyamaka vigorously affirms the path of liberation by seeing saṃsāra’s emptiness clearly.',
        },
      },
    },
    {
      id: 'ind-q35',
      number: 35,
      tier: 'Advanced',
      topic: 'Nyāya Nirvikalpaka vs. Savikalpaka Perception',
      sourceAnchor: 'Vācaspati Miśra, Nyāyavārttikatātparyaṭīkā; Gaṅgeśa; Viśvanātha',
      stem: 'How does Nyāya’s two-stage theory of perception (nirvikalpaka followed by savikalpaka) both resemble and crucially differ from Diṅnāga’s theory of perception?',
      options: [
        'Nyāya rejects savikalpaka entirely as false.',
        'Both accept an initial non-conceptual perception (nirvikalpaka), yet Nyāya insists that *determinate conceptual perception* (savikalpaka: "this is a cow") is also genuine direct perception grasping real universals—whereas Diṅnāga excludes all conceptualization from perception.',
        'Diṅnāga accepts real universals in perception; Nyāya denies them.',
        'Both restrict perception to auditory sounds.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Under Buddhist pressure, later Nyāya posited an initial unverbalized, non-relational perceptual stage (nirvikalpaka) prior to determinate qualificative perception (savikalpaka: "this is a pot"). Crucially, against Diṅnāga, Nyāya affirms savikalpaka is *still* true perception because universals and qualifiers genuinely exist in objects.',
      distractorAnalysis: {
        0: {
          trapName: 'Diṅnāga Attribution Swap',
          whyTempting: 'Rejecting savikalpaka as false/inferential is famous.',
          refutation: 'It is Diṅnāga/Dharmakīrti—not Nyāya—who excludes conceptual savikalpaka from perception.',
        },
        2: {
          trapName: 'Exact Inversion',
          whyTempting: 'Both terms ("universal," "perception") appear in both.',
          refutation: 'Nyāya is realist about universals (sāmānya); Diṅnāga is nominalist.',
        },
        3: {
          trapName: 'Sensory Narrowing',
          whyTempting: 'Mīmāṃsā debates eternal sound.',
          refutation: 'Perception spans all five external senses plus internal manas.',
        },
      },
    },
    {
      id: 'ind-q36',
      number: 36,
      tier: 'Advanced',
      topic: 'Svaprakāśa vs. Paraprakāśa (Self-Luminosity of Consciousness)',
      sourceAnchor: 'Śaṅkara; Prabhākara; Kumārila (Jñātatā); Nyāya (Anuvyavasāya)',
      stem: 'How does Nyāya explain how we know that we are currently perceiving a pot (e.g., "I know that I see a pot"), in opposition to Advaita and Prabhākara’s svaprakāśa (self-luminosity)?',
      options: [
        'By claiming consciousness illuminates itself simultaneously without any second mental act.',
        'By denying humans can ever know they are conscious.',
        'By inferring consciousness solely from written textbooks.',
        'By positing anuvyavasāya (reflective after-cognition): the primary cognition ("this is a pot") is not self-aware; it becomes the object of an immediate subsequent mental perception ("I am aware of pot-cognition").',
      ],
      correctIndex: 3,
      correctExplanation:
        'Nyāya defends paraprakāśatva ("other-luminosity"): like a knife that cannot cut itself or an eye that cannot see itself directly, a first-order cognition (vyavasāya) reveals the pot and is then apprehended by a second-order inner perception (anuvyavasāya). Advaita and Yogācāra counter with svaprakāśa (like a lamp illuminating both the room and itself) to avoid infinite regress.',
      distractorAnalysis: {
        0: {
          trapName: 'Advaita/Yogācāra Attribution',
          whyTempting: 'Self-luminosity is intuitive.',
          refutation: 'Self-luminosity is the exact *opponent* view that Nyāya’s anuvyavasāya rejects.',
        },
        1: {
          trapName: 'Illusionist Overreach',
          whyTempting: 'Paraprakāśa denies immediate self-luminosity.',
          refutation: 'Nyāya strongly affirms introspective self-knowledge via anuvyavasāya.',
        },
        2: {
          trapName: 'Absurdity',
          whyTempting: 'Śabda is a pramāṇa.',
          refutation: 'Anuvyavasāya is direct inner mental perception (mānasa-pratyakṣa), not book learning.',
        },
      },
    },
    {
      id: 'ind-q37',
      number: 37,
      tier: 'Advanced',
      topic: 'Jīvanmukti (Liberation While Living)',
      sourceAnchor: 'Śaṅkara, Brahmasūtrabhāṣya 4.1.15; Sāṃkhya Kārikā 67 vs. Rāmānuja Śrībhāṣya',
      stem: 'How does Advaita Vedānta (and Sāṃkhya) differ from Viśiṣṭādvaita and Nyāya on the possibility of Jīvanmukti (complete liberation while still embodied)?',
      options: [
        'Advaita and Sāṃkhya affirm jīvanmukti (the sage’s body persists only briefly via momentum of already-initiated prārabdha karma, like a potter’s wheel still spinning), whereas Rāmānuja and Nyāya accept liberation only upon death (videhamukti).',
        'Advaita and Sāṃkhya reject jīvanmukti; Rāmānuja affirms it.',
        'All Indian schools hold liberation requires physical immortality.',
        'Jīvanmukti means accumulating maximum ritual merit.',
      ],
      correctIndex: 0,
      correctExplanation:
        'In Advaita and Sāṃkhya Kārikā 67, direct liberating knowledge burns up stored karma (sañcita) and prevents future karma (āgāmi), while the body remains temporarily under prārabdha-karma momentum like a spinning potter’s wheel after the stick is removed. Rāmānuja (and Madhva/Nyāya) hold full mukti occurs only after shedding the physical body (videhamukti).',
      distractorAnalysis: {
        1: {
          trapName: 'Polarity Reversal',
          whyTempting: 'Both traditions debate mokṣa extensively.',
          refutation: 'Advaita/Sāṃkhya are the champions of jīvanmukti; Viśiṣṭādvaita rejects jīvanmukti strictly.',
        },
        2: {
          trapName: 'Siddha/Alchemical Confusion',
          whyTempting: 'Some Rasaśāstra/Haṭha traditions sought bodily longevity.',
          refutation: 'Mainstream Vedānta and Sāṃkhya explicitly expect the sage’s physical body to drop away upon prārabdha exhaustion.',
        },
        3: {
          trapName: 'Karma-Kāṇḍa Reduction',
          whyTempting: 'Mīmāṃsā stresses ritual merit.',
          refutation: 'Jīvanmukti is freedom *from* karmic bondage via jñāna, not merit hoarding.',
        },
      },
    },
    {
      id: 'ind-q38',
      number: 38,
      tier: 'Advanced',
      topic: 'Patañjali’s Īśvara vs. Nyāya Creator Īśvara',
      sourceAnchor: 'Patañjali, Yoga Sūtra 1.23–26; Gautama/Udayana',
      stem: 'How does Patañjali’s concept of Īśvara in the Yoga Sūtra differ fundamentally from Nyāya’s Īśvara?',
      options: [
        'Patañjali’s Īśvara creates atoms out of nothing; Nyāya’s Īśvara does not.',
        'Patañjali’s Īśvara is a *special untouched Puruṣa* (puruṣa-viśeṣa) who serves as an omniscient teacher and object of contemplative devotion (īśvara-praṇidhāna)—not the creator/designer of Prakṛti—whereas Nyāya’s Īśvara efficiently arranges eternal atoms and karmic adṛṣṭa.',
        'Patañjali’s Īśvara is entirely unconscious matter.',
        'Both agree Īśvara has a physical body and lives on Mount Kailāsa.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Following Sāṃkhya, Patañjali posits Prakṛti as self-evolving; Yoga’s Īśvara (YS 1.24) is an eternally unbound puruṣa-viśeṣa untouched by kleśas and karma, functioning as primal guru and meditative focus. Nyāya (Udayana) casts Īśvara as cosmic efficient architect combining eternal atoms.',
      distractorAnalysis: {
        0: {
          trapName: 'Creation Inversion',
          whyTempting: 'Yoga is often called "Seśvara Sāṃkhya" (theistic Sāṃkhya).',
          refutation: 'Even Nyāya denies creation *ex nihilo* (atoms are eternal), and Patañjali assigns *no* world-creation role to Īśvara.',
        },
        2: {
          trapName: 'Prakṛti Confusion',
          whyTempting: 'Prakṛti is unconscious.',
          refutation: 'Patañjali explicitly defines Īśvara as the seed of unsurpassed omniscience (sarvajña-bīja), pure Puruṣa.',
        },
        3: {
          trapName: 'Purāṇic Literalism',
          whyTempting: 'Popular mythology depicts Śiva on Kailāsa.',
          refutation: 'Both Yoga Sūtra and Nyāya reject a corporeal bound body for Īśvara.',
        },
      },
    },

    // ================= EXPERT (Q39 - Q50) =================
    {
      id: 'ind-q39',
      number: 39,
      tier: 'Expert',
      topic: 'Nāgārjuna’s Vigrahavyāvartanī Critique of Pramāṇas',
      sourceAnchor: 'Nāgārjuna, Vigrahavyāvartanī vv. 30–51',
      stem: 'In the Vigrahavyāvartanī, how does Nāgārjuna dismantle the Nyāya realist’s demand that Madhyamaka justify its emptiness thesis via independent, self-grounded pramāṇas?',
      options: [
        'He presents a destructive dilemma: if pramāṇas are established by other pramāṇas, infinite regress results; if pramāṇas establish themselves like fire illuminating itself, fire does not illuminate darkness where it isn’t—concluding pramāṇa and prameya are mutually interdependent without svabhāva.',
        'He concedes that pramāṇas illuminate themselves like an independent lamp without any relation to objects.',
        'He endorses Cārvāka perception as the sole infallible foundation.',
        'He claims logic belongs solely to gods.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Against Nyāya foundationalism (which claims pramāṇas establish prameyas while themselves needing either other pramāṇas or self-illumination like fire), Nāgārjuna shows self-illumination fails (fire doesn’t exist in darkness to dispel it, and would burn itself) and regress fails—leaving epistemic instruments and objects mutually dependent (like father and son).',
      distractorAnalysis: {
        1: {
          trapName: 'Opponent’s Lamp-Analogy Error',
          whyTempting: 'The fire/lamp analogy appears prominently in Vigrahavyāvartanī 33–39.',
          refutation: 'The *realist opponent* introduces the fire-illuminating-itself analogy, and Nāgārjuna thoroughly refutes it.',
        },
        2: {
          trapName: 'Empiricist Capitulation',
          whyTempting: 'Attacking foundational pramāṇas looks skeptical.',
          refutation: 'Nāgārjuna equally deconstructs Cārvāka intrinsic perception.',
        },
        3: {
          trapName: 'Fideist Trap',
          whyTempting: 'Anti-foundationalism can sound religious.',
          refutation: 'Vigrahavyāvartanī is a purely dialectical-epistemological treatise.',
        },
      },
    },
    {
      id: 'ind-q40',
      number: 40,
      tier: 'Expert',
      topic: 'Candrakīrti’s Prāsaṅgika Critique of Bhāviveka',
      sourceAnchor: 'Candrakīrti, Prasannapadā Ch. 1 (critiquing Bhāviveka’s Prajñāpradīpa)',
      stem: 'Why does Candrakīrti (Prāsaṅgika Madhyamaka) reject Bhāviveka’s Svātantrika method of formulating autonomous syllogisms (svatantrānumāna) using Diṅnāga’s logic?',
      options: [
        'Because Candrakīrti did not understand Sanskrit grammar.',
        'Because Bhāviveka denied the Buddha existed.',
        'Because Candrakīrti preferred Nyāya’s 5-step syllogism unchanged.',
        'Because constructing an autonomous syllogism requires a shared, mutually established subject (pakṣa/dharmin) accepted with intrinsic reality by both Buddhist and realist—which a Mādhyamika cannot endorse without compromising emptiness; hence only prasaṅga (reductio from the opponent’s own premises) is valid.',
      ],
      correctIndex: 3,
      correctExplanation:
        'In Diṅnāga’s logic, a valid autonomous inference requires both debaters to agree on the subject (āśraya-siddha, e.g., "the eye"). Candrakīrti argues in Prasannapadā that a realist means an intrinsically existing eye while the Mādhyamika means an empty conventional eye—so no common neutral svabhāva-locus exists, leaving prasaṅga (immanent critique) as the sole consistent method.',
      distractorAnalysis: {
        0: {
          trapName: 'Ad Hominem Absurdity',
          whyTempting: 'None.',
          refutation: 'Prasannapadā is a masterpiece of Sanskrit logical and grammatical commentary.',
        },
        1: {
          trapName: 'Doctrinal Fabrication',
          whyTempting: 'Madhyamaka deconstructs Buddha’s svabhāva.',
          refutation: 'Both Bhāviveka and Candrakīrti are devout Mahāyāna Mādhyamikas.',
        },
        2: {
          trapName: 'Nyāya Hybrid Error',
          whyTempting: 'Prāsaṅgikas sometimes use opponent-relative rules.',
          refutation: 'Candrakīrti rejects committing to *any* intrinsic foundational epistemology, Nyāya or Diṅnāgean.',
        },
      },
    },
    {
      id: 'ind-q41',
      number: 41,
      tier: 'Expert',
      topic: 'Navya-Nyāya Analysis of Absence (Pratiyogī, Anuyogī, Avacchedaka)',
      sourceAnchor: 'Gaṅgeśa, Tattvacintāmaṇi; Viśvanātha, Bhāṣāpariccheda',
      stem: 'In Navya-Nyāya formal notation for "There is no pot on the floor by contact," what are the counterpositive (pratiyogī), locus (anuyogī), and limitor of counterpositiveness (pratiyogitāvacchedaka)?',
      options: [
        'Pratiyogī: pot; Anuyogī: floor; Pratiyogitāvacchedaka-dharma: potness (ghaṭatva) and relation-limitor: contact (saṃyoga).',
        'Pratiyogī: floor; Anuyogī: pot; Avacchedaka: darkness.',
        'Pratiyogī: absence; Anuyogī: space; Avacchedaka: time.',
        'Pratiyogī: observer; Anuyogī: eye; Avacchedaka: light.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Navya-Nyāya eliminates ambiguity in negative assertions by specifying: the absentee/counterpositive (pratiyogī = pot), its substrate/locus (anuyogī = floor), the property delimiting *what* is absent (potness = ghaṭatva, distinguishing absence of *a* pot from absence of *red* pot), and the relation-limitor (saṃyoga, distinguishing "absent by contact" from "absent by inherence").',
      distractorAnalysis: {
        1: {
          trapName: 'Relational Inversion',
          whyTempting: 'Pratiyogī and anuyogī are easy to flip.',
          refutation: 'Pratiyogī is the entity *whose absence* is stated (pot); anuyogī is the *locus* where it is absent (floor).',
        },
        2: {
          trapName: 'Category Collapse',
          whyTempting: 'Space and time frame absences.',
          refutation: 'Absence itself is the relation-bearer (abhāva), not the pratiyogī.',
        },
        3: {
          trapName: 'Epistemic Substitution',
          whyTempting: 'Perceiving absence involves eye and light.',
          refutation: 'Navya-Nyāya’s pratiyogī-anuyogī apparatus analyzes the *ontological structure* of the absent state of affairs.',
        },
      },
    },
    {
      id: 'ind-q42',
      number: 42,
      tier: 'Expert',
      topic: 'Gaṅgeśa on Vyāptigraha & Tarka',
      sourceAnchor: 'Gaṅgeśa, Tattvacintāmaṇi (Anumānakhaṇḍa: Vyāptigrahopāya)',
      stem: 'How does Gaṅgeśa in the Tattvacintāmaṇi explain our ability to grasp universal concomitance (vyāpti) across all unobserved cases without falling into infinite regress?',
      options: [
        'By rejecting all universal concomitance as illusion like Cārvāka.',
        'By combining repeated observation without counter-instance (bhūyodarśana / avyabhicāragraha) with counterfactual reductio reasoning (tarka) and—for later/some Naiyāyikas—supernormal perception via universals (sāmānyalakṣaṇa-pratyāsatti).',
        'By claiming smoke particles whisper their fiery origin directly.',
        'By relying strictly on astrological tables.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Gaṅgeśa answers Cārvāka skepticism in Vyāptigrahopāya: observing co-presence and absence of counter-examples (sahacāradarśana + vyabhicārādarśana) aided by tarka (reductio showing doubting fire-from-smoke would paralyze lighting fires for smoke!) halts practical regress, supplemented by sāmānyalakṣaṇa perception of all smoke-tokens via smokeness.',
      distractorAnalysis: {
        0: {
          trapName: 'Skeptical Capitulation',
          whyTempting: 'Gaṅgeśa lays out Cārvāka’s regress objection forcefully.',
          refutation: 'Gaṅgeśa is Navya-Nyāya’s master realist defender of inference.',
        },
        2: {
          trapName: 'Animistic Nonsense',
          whyTempting: 'None.',
          refutation: 'Gaṅgeśa develops formal epistemology (tarka, upādhi-nirāsa, sāmānyalakṣaṇa).',
        },
        3: {
          trapName: 'Divinatory Distortion',
          whyTempting: 'None.',
          refutation: 'Navya-Nyāya is rigorous formal logic and epistemology.',
        },
      },
    },
    {
      id: 'ind-q43',
      number: 43,
      tier: 'Expert',
      topic: 'Śrīharṣa’s Khaṇḍanakhaṇḍakhādya (Vitaṇḍā)',
      sourceAnchor: 'Śrīharṣa, Khaṇḍanakhaṇḍakhādya (Ch. 1)',
      stem: 'What philosophical strategy does the Advaitin Śrīharṣa deploy in the Khaṇḍanakhaṇḍakhādya against Nyāya-Vaiśeṣika realists?',
      options: [
        'Constructive compilation of empirical physics experiments.',
        'A defense of Vaiśeṣika atomism against Buddhism.',
        'Methodical vitaṇḍā (refutative dialectic without defending a counter-definition): using Nyāya’s own rules of definition (lakṣaṇa) and pramāṇa to prove every finite realist category (pramā, cause, difference, substance) is logically self-contradictory and thus anirvacanīya.',
        'Reduction of Advaita to Cārvāka hedonism.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Often compared to Nāgārjuna and Sextus Empiricus, Śrīharṣa defends the legitimacy of vitaṇḍā (critique without establishing an alternative realist ontology): by systematically exploding every Nyāya definition (beginning with pramā and pramāṇa), he shows empirical categories cannot withstand ultimate scrutiny, clearing the ground for self-luminous Advaita.',
      distractorAnalysis: {
        0: {
          trapName: 'Scientific Empiricism Trap',
          whyTempting: 'Nyāya engages empirical examples.',
          refutation: 'Śrīharṣa’s treatise is an uncompromising dialectical demolition of realist metaphysics.',
        },
        1: {
          trapName: 'Ally/Enemy Reversal',
          whyTempting: 'Both are Sanskrit classics.',
          refutation: 'Udayana was Śrīharṣa’s prime *target* (specifically Udayana’s Ātmatattvaviveka and Nyāyakusumāñjali).',
        },
        3: {
          trapName: 'Nihilistic Mislabeling',
          whyTempting: 'Critiquing pramāṇas resembles Cārvāka or Jayarāśi.',
          refutation: 'Unlike Jayarāśi’s total skepticism, Śrīharṣa explicitly exempts non-dual self-luminous awareness (svaprakāśa Brahman) from dialectical ruin.',
        },
      },
    },
    {
      id: 'ind-q44',
      number: 44,
      tier: 'Expert',
      topic: 'Dharmakīrti’s Three Types of Valid Hetu',
      sourceAnchor: 'Dharmakīrti, Nyāyabindu Ch. 2 (Svārthānumāna)',
      stem: 'According to Dharmakīrti, why can valid inferential concomitance (vyāpti) hold strictly ONLY under three exhaustively classified logical grounds (hetus)?',
      options: [
        'Because inference works only by similarity, metaphor, and testimony.',
        'Because necessary connection (avina-bhāva) can be grounded solely in essential identity (svabhāva-hetu, e.g., "śiṃśapā -> tree"), causal production (kārya-hetu, e.g., "smoke -> fire"), or non-apprehension of a perceptible object (anupalabdhi-hetu, e.g., "no jar perceived -> no jar").',
        'Because there are three Vedic hymns.',
        'Because three planets govern inference.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Whereas Nyāya grounds vyāpti empirically in repeated observation, Dharmakīrti grounds strict necessity in two positive relations—tādātmya (identity of nature: svabhāva-hetu) and tadutpatti (causal origin: kārya-hetu)—plus non-apprehension (anupalabdhi) for negative conclusions.',
      distractorAnalysis: {
        0: {
          trapName: 'Rhetorical Substitution',
          whyTempting: 'Analogy and testimony are pramāṇas elsewhere.',
          refutation: 'Dharmakīrti excludes arbitrary analogies from strict inferential necessity.',
        },
        2: {
          trapName: 'Vedic Confusion',
          whyTempting: 'Three Vedas (Trayī) exist.',
          refutation: 'Dharmakīrti is a Buddhist logician rejecting Vedic authority.',
        },
        3: {
          trapName: 'Astrological Nonsense',
          whyTempting: 'None.',
          refutation: 'Nyāyabindu 2 is pure epistemic logic.',
        },
      },
    },
    {
      id: 'ind-q45',
      number: 45,
      tier: 'Expert',
      topic: 'Bhāmatī vs. Vivaraṇa Split in Post-Śaṅkara Advaita',
      sourceAnchor: 'Vācaspati Miśra (Bhāmatī) vs. Padmapāda/Prakāśātman (Pañcapādikā-Vivaraṇa)',
      stem: 'What central doctrinal disagreement divides the Bhāmatī school (Vācaspati Miśra) from the Vivaraṇa school (Padmapāda/Prakāśātman) within Advaita Vedānta?',
      options: [
        'Whether Viṣṇu or Śiva is supreme.',
        'Over the locus of avidyā and the proximate cause of liberation: Bhāmatī holds the jīva is the locus (āśraya) of multiple avidyās and meditation (prasaṃkhyāna) ripens scriptural hearing into realization; Vivaraṇa holds Brahman itself is both locus and object of a single cosmic avidyā and direct śravaṇa (hearing Upaniṣadic mahāvākyas) produces immediate realization.',
        'Whether Vedas are valid.',
        'Whether the world is eternally dual.',
      ],
      correctIndex: 1,
      correctExplanation:
        'The Bhāmatī-Vivaraṇa divergence shaped centuries of Advaita: Vācaspati locates avidyā in the jīva (avacchedavāda, avoiding tainting Brahman, though facing circularity) and requires contemplative meditation after hearing scripture; Vivaraṇa locates primal avidyā in Brahman (pratibimbavāda) and holds śravaṇa itself directly yields aparokṣa-jñāna.',
      distractorAnalysis: {
        0: {
          trapName: 'Sectarian Reduction',
          whyTempting: 'Vaiṣṇava vs. Śaiva debates are prominent in India.',
          refutation: 'Both Bhāmatī and Vivaraṇa are strictly non-sectarian Advaita commentaries on Śaṅkara’s Brahmasūtrabhāṣya.',
        },
        2: {
          trapName: 'Nāstika Drift',
          whyTempting: 'They argue over scripture’s role.',
          refutation: 'Both accept Vedic śruti unconditionally; they dispute *how* śravaṇa vs. nididhyāsana triggers immediate insight.',
        },
        3: {
          trapName: 'Dvaita Confusion',
          whyTempting: 'Avidyā plurality sounds pluralistic.',
          refutation: 'Both affirm strict pāramārthika non-dualism.',
        },
      },
    },
    {
      id: 'ind-q46',
      number: 46,
      tier: 'Expert',
      topic: 'Madhusūdana Sarasvatī’s Advaitasiddhi vs. Vyāsatīrtha’s Nyāyāmṛta',
      sourceAnchor: 'Vyāsatīrtha, Nyāyāmṛta; Madhusūdana Sarasvatī, Advaitasiddhi',
      stem: 'In the culminating Navya-Nyāya-inflected polemic between Dvaita and Advaita, what monumental challenge did Vyāsatīrtha’s Nyāyāmṛta pose that Madhusūdana Sarasvatī’s Advaitasiddhi systematically answered?',
      options: [
        'Whether yoga postures cure bodily disease.',
        'A rigorous formal dismantling of Advaita’s five definitions of falsity (mithyātva) and non-duality using Navya-Nyāya logical precision—which Madhusūdana rebutted by refining mithyātva (e.g., "different from both sat and asat," or "sublatable by knowledge") within the exact same Navya-Nyāya technical framework.',
        'Whether Buddhism should be adopted by Vijayanagara.',
        'Whether Sanskrit poetry needs meter.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Vyāsatīrtha’s Nyāyāmṛta (16th c.) weaponized Navya-Nyāya logic against Advaita’s concept of mithyātva (pañca-mithyātva), arguing it collapses into incoherence or real non-existence. Madhusūdana Sarasvatī’s Advaitasiddhi replied point-for-point using Navya-Nyāya limitors and absence-logic to prove mithyātva coherent.',
      distractorAnalysis: {
        0: {
          trapName: 'Āyurveda/Yoga Misplacement',
          whyTempting: 'None.',
          refutation: 'Nyāyāmṛta and Advaitasiddhi represent the zenith of abstract Indian metaphysical logic.',
        },
        2: {
          trapName: 'Historical Error',
          whyTempting: 'Vyāsatīrtha was indeed prominent in the Vijayanagara court.',
          refutation: 'His philosophical opponent in Nyāyāmṛta is Advaita Vedānta, not Buddhism.',
        },
        3: {
          trapName: 'Alaṅkāraśāstra Confusion',
          whyTempting: 'Madhusūdana also wrote on bhakti-rasa.',
          refutation: 'Advaitasiddhi strictly addresses ontological mithyātva and Advaita dialectics.',
        },
      },
    },
    {
      id: 'ind-q47',
      number: 47,
      tier: 'Expert',
      topic: 'Udayana’s Proofs for Īśvara in Nyāyakusumāñjali',
      sourceAnchor: 'Udayana, Nyāyakusumāñjali (Ch. 5: Kāryāt, Āyojanāt...)',
      stem: 'Which classic inference stands first in Udayana’s celebrated list of arguments for the existence of Īśvara in the fifth chapter of Nyāyakusumāñjali?',
      options: [
        'The Ontological Argument from the concept of a maximally great being.',
        'A syllogism from Buddhist emptiness.',
        'The Moral Postulate of practical reason.',
        'Kāryāt ("from being an effect"): composite worldly things like earth and bodies are effects (kārya), and every effect (like a pot) presupposes an intelligent agent possessing direct knowledge of its material causes—namely Īśvara.',
      ],
      correctIndex: 3,
      correctExplanation:
        'Udayana opens Nyāyakusumāñjali 5.1 with "kāryāyojanadhṛtyādeḥ..."—leading with kāryāt (since earth/sprouts are composite products, they require an intelligent maker, just as pots require a potter) alongside āyojana (combining motionless atoms at cosmic creation) and dhṛti (sustaining heavenly bodies).',
      distractorAnalysis: {
        0: {
          trapName: 'Anselmian Import',
          whyTempting: 'Ontological arguments are famous in Western philosophy of religion.',
          refutation: 'Indian Nyāya theism avoids pure a priori conceptual ontological proofs, relying instead on causal-teleological inference (kāryānumāna).',
        },
        1: {
          trapName: 'Doctrinal Contradiction',
          whyTempting: 'None.',
          refutation: 'Udayana devoted Ātmatattvaviveka to *refuting* Buddhist emptiness and momentariness.',
        },
        2: {
          trapName: 'Kantian Import',
          whyTempting: 'Nyāya links God to karmic distribution (adṛṣṭa).',
          refutation: 'Udayana treats karmic superintendence as an empirical-causal inference, not a Kantian practical postulate.',
        },
      },
    },
    {
      id: 'ind-q48',
      number: 48,
      tier: 'Expert',
      topic: 'Abhinavagupta’s Kashmir Śaiva Pratyabhijñā vs. Advaita',
      sourceAnchor: 'Utpaladeva, Īśvarapratyabhijñākārikā; Abhinavagupta, Īśvarapratyabhijñāvimarśinī',
      stem: 'How does the non-dual Kashmir Śaivism (Trika/Pratyabhijñā) of Utpaladeva and Abhinavagupta diverge sharply from Śaṅkara’s Advaita Vedānta on the status of the cosmos and Divine Consciousness?',
      options: [
        'Kashmir Śaivism treats the world as sheer illusion caused by a separate external Māyā; Advaita makes the world real.',
        'Kashmir Śaivism endorses Cārvāka materialism.',
        'Kashmir Śaivism denies consciousness exists.',
        'Whereas Advaita views Brahman as passive, static consciousness (śānta) and plurality as mithyā rooted in indefinable avidyā, Pratyabhijñā views Ultimate Consciousness (Paramaśiva) as dynamic, self-reflective freedom (vimarśa / svātantrya-śakti) that playfully manifests the real universe within itself (ābhāsavāda).',
      ],
      correctIndex: 3,
      correctExplanation:
        'Pratyabhijñā ("Recognition") critiques Advaita’s passive prakāśa-only Brahman: if consciousness lacked dynamic self-awareness and creative freedom (vimarśa/svātantrya), it would be inert like a crystal. Thus Śiva’s Śakti manifests the cosmos *as real expressions* (ābhāsas) within cosmic awareness—unifying absolute non-duality with dynamic affirmation of world and aesthetic rasa.',
      distractorAnalysis: {
        0: {
          trapName: 'Exact Reversal',
          whyTempting: 'Both are non-dualisms.',
          refutation: 'It is Advaita that invokes indefinable avidyā/mithyā, while Kashmir Śaivism affirms the universe as real manifestation (ābhāsa) of Śiva’s freedom.',
        },
        1: {
          trapName: 'Nāstika Confusion',
          whyTempting: 'Both celebrate embodied sensory experience.',
          refutation: 'Tantric/Trika affirmation of sensory beauty is rooted in divine Śakti, the polar opposite of Cārvāka materialism.',
        },
        2: {
          trapName: 'Materialist Mislabeling',
          whyTempting: 'None.',
          refutation: 'Pratyabhijñā is radical absolute idealism/panentheism of Cit-Śakti.',
        },
      },
    },
    {
      id: 'ind-q49',
      number: 49,
      tier: 'Expert',
      topic: 'Tattvopaplavasiṃha (Jayarāśi Bhaṭṭa’s Radical Skepticism)',
      sourceAnchor: 'Jayarāśi Bhaṭṭa, Tattvopaplavasiṃha (c. 8th c. CE)',
      stem: 'How does Jayarāśi Bhaṭṭa’s Tattvopaplavasiṃha ("The Lion of the Destruction of All Categories") radicalize traditional Cārvāka epistemology?',
      options: [
        'By adding Vedic testimony as a second pramāṇa.',
        'By defending Nyāya’s definition of inference.',
        'By proving Vaiśeṣika universals exist.',
        'By demolishing even *perception* (pratyakṣa) and the four elements as valid pramāṇas or ultimate principles—leaving a thoroughgoing anti-epistemological skepticism that retains everyday worldly practice (laukika-vyavahāra) without foundationalist theories.',
      ],
      correctIndex: 3,
      correctExplanation:
        'Unlike standard Cārvākas who defend perception and four material elements, Jayarāśi turns destructive dialectic against *every* school’s definition of pratyakṣa, anumāna, and reality—concluding that philosophical "principles" (tattvas) collapse, leaving ordinary practical life unbothered by theory (resembling Pyrrhonian skepticism).',
      distractorAnalysis: {
        0: {
          trapName: 'Orthodox Assimilation',
          whyTempting: 'None.',
          refutation: 'Jayarāśi mocks Vedic authority alongside every other pramāṇa.',
        },
        1: {
          trapName: 'Nyāya Ally Myth',
          whyTempting: 'None.',
          refutation: 'Jayarāśi’s critique of inference is famously relentless.',
        },
        2: {
          trapName: 'Realist Inversion',
          whyTempting: 'He engages Vaiśeṣika definitions closely.',
          refutation: 'He engages them strictly to pulverize them.',
        },
      },
    },
    {
      id: 'ind-q50',
      number: 50,
      tier: 'Expert',
      topic: 'Sāṃkhya vs. Yoga on Prakṛti & Liberation Mechanism',
      sourceAnchor: 'Sāṃkhya Kārikā 59–68; Yoga Sūtra 2.22 & 4.32–34',
      stem: 'What structural nuance links liberation (kaivalya) to Prakṛti’s evolution across Sāṃkhya Kārikā 59–68 and Patañjali’s Yoga Sūtra?',
      options: [
        'Once one Puruṣa attains liberation, the entire physical universe vanishes for all other Puruṣas too.',
        'Prakṛti attains liberation while Puruṣa remains bound.',
        'Liberation merges all individual Puruṣas into one cosmic Puruṣa.',
        'Because Prakṛti is single and Puruṣas are many, when discriminative discernment (viveka-khyāti) arises for one Puruṣa, Prakṛti ceases evolving *for that liberated Puruṣa* (like a dancer retiring after being seen) while continuing to operate for all remaining bound Puruṣas.',
      ],
      correctIndex: 3,
      correctExplanation:
        'Both Sāṃkhya Kārikā (59, 66) and Yoga Sūtra 2.22 ("kṛtārthaṃ prati naṣṭam apy anaṣṭaṃ tad-anya-sādhāraṇatvāt") explicitly resolve the puzzle of one Prakṛti + many Puruṣas: once liberated Puruṣa sees Prakṛti’s non-selfhood, Prakṛti’s spectacle ceases *for him*, yet persists untouched for the countless other unliberated Puruṣas.',
      distractorAnalysis: {
        0: {
          trapName: 'Ekajīvavāda (Single-Soul Advaita) Import',
          whyTempting: 'Extreme Advaita ekajīvavāda holds the whole dream ends on awakening.',
          refutation: 'Sāṃkhya-Yoga explicitly rejects single-soul solipsism, preserving real plural Puruṣas.',
        },
        1: {
          trapName: 'Subject-Object Inversion',
          whyTempting: 'Sāṃkhya Kārikā 62 playfully says "Prakṛti alone is bound and liberated!"',
          refutation: 'Kārikā 62 uses that paradox rhetorically to emphasize Puruṣa was never genuinely bound; Prakṛti itself is insentient and does not experience conscious mokṣa.',
        },
        2: {
          trapName: 'Advaita Fusion Error',
          whyTempting: 'Kaivalya sounds like merging into One.',
          refutation: 'Kaivalya means "aloneness/isolation" of each individual Puruṣa from Prakṛti, preserving Puruṣa-plurality eternally.',
        },
      },
    },
  ],
};

export default suite;
